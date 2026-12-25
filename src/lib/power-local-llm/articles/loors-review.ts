// Loors Review: What to Check Before You Install This Alpha (Ion Alfaro)
// Slug: loors-review
// Companion to: opencode-review, n8n-review, flowise-ai-visual-workflow-builder-review, langflow-visual-ai-orchestration-review
// Sources (all read 2026-12-25, no hands-on testing): loors.dev and loors.dev/docs, github.com/IonAlfaro/loors (README, LICENSE, CHANGELOG,
// manual chapters 03, 06, 12), the v0.3.2 release (published 2026-12-24).
// Prices: none stated (free, source-available FSL-1.1-MIT), so no currency note. No star counts typed. No founder badge. No hqCountry (no policy/impressum naming a country).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://loors.dev',
    nugget: {
      angle: 'unsigned builds, macOS untested on real hardware',
      fact: 'The project docs say the macOS and Windows builds are not signed, macOS is Apple Silicon only and untested on real hardware, and the self-hosted server has had no security audit.',
      sourceUrl: 'https://loors.dev/docs/',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Loors Review: What to Check Before You Install This Alpha',
    seoTitle: 'Before You Install Loors: Unsigned Builds, macOS Untested',
    intro: 'Loors 0.3.2 is a desktop app, command line and self-hosted web panel by Ion Alfaro for building AI agents and visual workflows that run local GGUF models through llama.cpp or connect to cloud providers. This review reflects the [official site](https://loors.dev), the [GitHub repository](https://github.com/IonAlfaro/loors) and its v0.3.2 release, read on 25 December 2026; PromptQuorum has not installed or tested Loors.',
    metaDescription: 'Loors is alpha: its Windows and macOS builds are unsigned, macOS is untested on real hardware, and the license is source-available (FSL-1.1-MIT).',
    twitterDescription: 'Loors is alpha: its Windows and macOS builds are unsigned, macOS is untested on real hardware, and the license is source-available (FSL-1.1-MIT).',
    audience: 'Developers and tinkerers who want to know what Loors needs, how it installs, what its alpha status and unsigned builds mean in practice and which of its claims the sources leave unconfirmed.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Loors review',
    targetKeywords: [
      'loors review',
      'loors ai agent',
      'loors workflow studio',
      'loors vs opencode',
      'local ai agent llama.cpp',
      'ion alfaro loors',
      'loors unsigned',
    ],
    current_models_mentioned: [
      'GGUF models',
      'OpenAI',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Loors (version 0.3.2, released 24 December 2026) is a free, source-available desktop app and command line for building AI agents and visual workflows on local or cloud models.** **Its maker calls it alpha software, the Windows and macOS builds are unsigned and macOS is untested on real hardware, so treat it as an experiment rather than a tool for critical work.**',
    quickAnswerTop: {
      en: {
        question: 'What should I know before installing Loors?',
        answer: 'The maker labels Loors alpha, says its Windows and macOS builds are not signed, so your system may warn you, and says macOS has not been tested on real hardware. Per the docs, Agent Mode asks before every edit or command by default, and commands run in a sandbox on Linux and macOS.',
        bullets: [
          'Runs on Linux (x86_64), macOS (Apple Silicon) and Windows 10 or 11 (x64).',
          'Free to use; source-available under FSL-1.1-MIT, which bars competing use.',
          'Runs local GGUF models on llama.cpp or connects to providers such as OpenAI, Anthropic and Ollama.',
          'One maintainer, and the self-hosted server has had no security audit, per the site.',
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
        label: 'Before You Install Loors',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Loors?',
        anchor: 'what-is-loors',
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
            text: 'Loors is a source-available desktop app and command-line tool for building AI agents and repeatable workflows that run on local models or cloud providers.',
          },
          {
            type: 'plain-terms',
            text: 'You pick a model, give an agent a project folder and a task, and Loors lets it edit and test while you watch the changes, or you draw the same steps as a workflow and run it again later.',
          },
        ],
        items: [
          'Maintenance: v0.3.2 was released on 24 December 2026, after v0.3.0 on 22 December, so no stale-project warning applies.',
          'License: FSL-1.1-MIT; each version becomes MIT two years after its release.',
          'Models: local GGUF files on an embedded llama.cpp, or cloud and local API providers; one local model at a time.',
          'Install: a one-line script on Linux and macOS, a setup program on Windows.',
          'Maker: Ion Alfaro, named in the license file; the site says the project has a single maintainer.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This review is based on the official site, the documentation, the README, the license and the v0.3.2 release, read on 25 December 2026. No hands-on test was made, so reliability and answer quality are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Loors',
        content: '**Loors is alpha software with unsigned Windows and macOS builds, so expect system warnings and check the permission level before you let an agent change files.**',
        items: [
          'What a quick install does not show: per the [documentation](https://loors.dev/docs/), the macOS and Windows builds are not signed, macOS is Apple Silicon only and untested on real hardware, and Linux is x86_64 only.',
          'Known limit: the [site](https://loors.dev) says the self-hosted server has had no security audit and should not be exposed to the internet; the site still shows version 0.2 while the latest release is 0.3.2.',
          'Be careful: agents can edit files and run commands; the [manual](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md) lists four permission levels, and Turbo runs edits and commands immediately.',
          'Alternatives: [OpenCode](/power-local-llm/opencode-review), [n8n](/power-local-llm/n8n-review), [Flowise](/power-local-llm/flowise-ai-visual-workflow-builder-review) or [Langflow](/power-local-llm/langflow-visual-ai-orchestration-review).',
          'What this page adds: the unsigned-build and testing limits in one place, the license terms in plain words and the unverified claims in one list.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Loors.',
      },
      overview: {
        id: 'what-is-loors',
        title: 'What Is Loors?',
        content: [
          '**Loors is a desktop app, command-line tool and self-hosted web panel for building AI agents that edit and test your work and for turning them into repeatable workflows.** Per the [official site](https://loors.dev), Agent Mode reads, edits and tests a project while you watch the Git diff, Workflow Studio draws the steps as a graph with loops, retry limits, shell commands, LLM judges and human approval, and the Workflow Designer builds a graph from a plain-language description.',
          'The [README](https://github.com/IonAlfaro/loors) says Loors runs GGUF models on an embedded llama.cpp (CUDA, Vulkan, Metal or CPU) and can start workflows from a schedule, a webhook, Telegram, Slack or e-mail. The [license file](https://github.com/IonAlfaro/loors/blob/main/LICENSE) names Ion Alfaro as the licensor.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Loors installs with a one-line script on Linux and macOS or a setup program on Windows; the Windows and macOS builds are unsigned.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Linux (x86_64) and macOS (Apple Silicon)',
            'How to get it': '[One-line install script](https://loors.dev), no root needed, checks the release checksums',
          },
          {
            Option: 'Windows 10 and 11 (x64)',
            'How to get it': '[Setup program (.exe)](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2), unsigned',
          },
          {
            Option: 'Price',
            'How to get it': 'Free; source-available under FSL-1.1-MIT',
          },
          {
            Option: 'Website',
            'How to get it': '[loors.dev](https://loors.dev)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/IonAlfaro/loors](https://github.com/IonAlfaro/loors), FSL-1.1-MIT',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'No separate page found; the [documentation](https://loors.dev/docs/) has a short privacy note',
          },
        ],
        note: 'The v0.3.2 release lists a Windows setup of about 17 MB, a Linux AppImage of about 107 MB and a macOS app archive of about 25 MB. Linux also needs bubblewrap, libsecret, python3, util-linux and FUSE; the script names what is missing.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Loors needs no graphics card, but local models run much faster on one, and Linux needs a few system packages.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'Linux x86_64, macOS on Apple Silicon, Windows 10 or 11 (x64)',
          },
          {
            Item: 'GPU',
            'What the sources say': 'Optional: llama.cpp runs on the CPU; CUDA, Vulkan or Metal is much faster',
          },
          {
            Item: 'Memory',
            'What the sources say': 'The models you can run depend on your memory; no fixed figure is stated',
          },
          {
            Item: 'Linux extras',
            'What the sources say': 'bubblewrap, libsecret, python3, util-linux and FUSE',
          },
          {
            Item: 'Internet',
            'What the sources say': 'Needed to download models and for cloud providers and web tools',
          },
          {
            Item: 'Local models',
            'What the sources say': 'One local model at a time',
          },
        ],
        note: 'The sources give no memory or disk figures; how much a model needs depends on the GGUF file you choose.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**With a local model, inference stays on your machine, according to the site; cloud providers and tools that browse or call services receive what you send them.** Downloading models needs a connection. The [manual](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md) says secrets belong in environment variables or the system credential store, that personal data can be tokenized, masked or blocked before it reaches cloud models, and that the self-hosted server expects a trusted internal network.',
          'The same manual lists known gaps of the server, for example that its address checks do not pin the resolved IP and that refresh tokens for connected services live only in memory on Linux without a keyring.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project\'s statements, not audit results. PromptQuorum did not inspect Loors\'s network traffic and found no telemetry setting in the sources read, which is not proof that none exists.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers who want a supervised coding agent** with a live diff and permission levels and who accept alpha software.',
          '**People who build repeatable agent workflows**, such as loops that run until tests pass, and want to run them from a terminal or CI.',
          '**Users of local GGUF models** who want an app that sets up llama.cpp for them and can also call cloud providers.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Reliability.** The docs say results depend heavily on the model; PromptQuorum ran no tasks.',
          '**Mac and Linux builds.** The docs say macOS is untested on real hardware; how the Linux AppImage behaves on your distribution is unconfirmed.',
          '**Server security.** The site says the self-hosted server has had no security audit; PromptQuorum did not review it.',
          '**ChatGPT plan sign-in.** The [manual](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md) says Loors can use a ChatGPT Plus or Pro plan through OpenAI\'s Sign in with ChatGPT; the limits and terms are OpenAI\'s and were not checked here.',
          '**Version on the site.** The site and docs show version 0.2 while the latest release is 0.3.2; the README and changelog are the more current sources.',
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
            App: '[OpenCode](/power-local-llm/opencode-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Coding agent for the terminal',
          },
          {
            App: '[n8n](/power-local-llm/n8n-review)',
            Platforms: 'Web, Linux, Mac, Windows',
            'Price / license': 'Freemium / Sustainable Use License',
            'Key difference': 'Visual workflow automation platform',
          },
          {
            App: '[Flowise](/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            Platforms: 'Web',
            'Price / license': 'Freemium / Apache-2.0',
            'Key difference': 'Visual builder for RAG and agent flows',
          },
          {
            App: '[Langflow](/power-local-llm/langflow-visual-ai-orchestration-review)',
            Platforms: 'Web',
            'Price / license': 'Free / MIT',
            'Key difference': 'Visual builder for agent and RAG workflows',
          },
        ],
        note: 'Compare each project\'s current license and platforms on its own page before choosing; none of these was tested against Loors.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Loors work with Ollama or LM Studio?',
            a: 'Yes, the site lists both as supported providers, along with any OpenAI- or Anthropic-compatible endpoint.',
          },
          {
            q: 'Can I run Loors in CI or without the desktop app?',
            a: 'The same loors command runs workflows headless from a terminal, cron or CI with clean exit codes, per the site; the README also lists a serve command for an HTTP API.',
          },
          {
            q: 'Where do I report a problem?',
            a: 'The site links a [GitHub issue form](https://github.com/IonAlfaro/loors/issues/new/choose) and an e-mail address, and asks you not to send confidential data.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Loors is an active, free-to-use project that combines a supervised coding agent, a visual workflow builder and a headless command line around local llama.cpp models and cloud providers, with documented permission levels and sandboxing. Against that, it is alpha software from one maintainer, the Windows and macOS builds are unsigned, macOS is untested on real hardware, the server has had no security audit and none of its reliability claims was tested here. It suits developers who want to experiment with supervised agents and workflows on non-critical work; anyone who needs a signed, audited or stable tool should wait or look at the alternatives.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Loors site](https://loors.dev) and [documentation](https://loors.dev/docs/) — features, install commands, known limitations and FAQ, checked 25 December 2026.',
          '[Loors on GitHub](https://github.com/IonAlfaro/loors) — README, install and safety notes.',
          '[License file](https://github.com/IonAlfaro/loors/blob/main/LICENSE) — FSL-1.1-MIT terms.',
          '[v0.3.2 release](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2) and [changelog](https://github.com/IonAlfaro/loors/blob/main/docs/CHANGELOG.md) — release date and assets.',
          '[Agent mode](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md), [models and providers](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md) and [security and privacy](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md) manual chapters.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenCode Review](/power-local-llm/opencode-review) — an open-source coding agent for the terminal.',
          '[n8n Review](/power-local-llm/n8n-review) — a visual workflow automation platform.',
          '[Flowise Review](/power-local-llm/flowise-ai-visual-workflow-builder-review) — a visual builder for RAG and agent flows.',
          '[Langflow Review](/power-local-llm/langflow-visual-ai-orchestration-review) — a visual builder for agent workflows.',
          '[Local LLM Code Development Compared](/power-local-llm/local-llm-code-development-compared) — the category comparison for coding tools and agents.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Loors Review: What to Check Before You Install This Alpha',
      description: 'Loors review: an alpha desktop app and command line for AI agents and visual workflows on local or cloud models. Unsigned builds, untested macOS, source-available license and what the sources leave unconfirmed.',
      url: 'https://www.promptquorum.com/power-local-llm/loors-review',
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
        audienceType: 'Developers evaluating a local AI agent and workflow app in alpha',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Loors',
        },
        {
          '@type': 'Thing',
          name: 'AI agents',
        },
        {
          '@type': 'Thing',
          name: 'Visual workflows',
        },
        {
          '@type': 'Thing',
          name: 'llama.cpp',
        },
        {
          '@type': 'Thing',
          name: 'FSL-1.1-MIT',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/loors-review',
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
          name: 'Loors Review',
          item: 'https://www.promptquorum.com/power-local-llm/loors-review',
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
    title: 'Loors-Rezension: Was Sie vor der Installation dieser Alpha prüfen sollten',
    seoTitle: 'Vor Loors installieren: unsigniert, macOS ungetestet',
    intro: 'Loors 0.3.2 ist eine Desktop-App, ein Kommandozeilenwerkzeug und ein selbst gehostetes Web-Panel von Ion Alfaro, mit dem Sie KI-Agenten und visuelle Workflows bauen, die lokale GGUF-Modelle über llama.cpp ausführen oder Cloud-Anbieter anbinden. Diese Rezension stützt sich auf die [offizielle Website](https://loors.dev), das [GitHub-Repository](https://github.com/IonAlfaro/loors) und das Release v0.3.2, gelesen am 25. Dezember 2026; PromptQuorum hat Loors weder installiert noch getestet.',
    metaDescription: 'Loors ist Alpha: Die Windows- und macOS-Builds sind unsigniert, macOS ist auf echter Hardware ungetestet, die Lizenz ist source-available (FSL-1.1-MIT).',
    twitterDescription: 'Loors ist Alpha: Die Windows- und macOS-Builds sind unsigniert, macOS ist auf echter Hardware ungetestet, die Lizenz ist source-available (FSL-1.1-MIT).',
    audience: 'Entwickler und Tüftler, die wissen möchten, was Loors braucht, wie es sich installiert, was Alpha-Status und unsignierte Builds in der Praxis bedeuten und welche Aussagen die Quellen offenlassen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Loors Rezension',
    targetKeywords: [
      'loors rezension',
      'loors ki-agent',
      'loors workflow studio',
      'loors vs opencode',
      'lokaler ki-agent llama.cpp',
      'ion alfaro loors',
      'loors unsigniert',
    ],
    current_models_mentioned: [
      'GGUF models',
      'OpenAI',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Loors (Version 0.3.2, veröffentlicht am 24. Dezember 2026) ist eine kostenlose, source-available Desktop-App und Kommandozeile zum Bauen von KI-Agenten und visuellen Workflows auf lokalen oder Cloud-Modellen.** **Der Hersteller nennt es Alpha-Software, die Windows- und macOS-Builds sind unsigniert und macOS ist auf echter Hardware ungetestet; behandeln Sie es als Experiment, nicht als Werkzeug für kritische Arbeit.**',
    quickAnswerTop: {
      de: {
        question: 'Was sollte ich vor der Installation von Loors wissen?',
        answer: 'Der Hersteller bezeichnet Loors als Alpha, sagt, die Windows- und macOS-Builds seien nicht signiert, sodass Ihr System warnen kann, und dass macOS auf echter Hardware nicht getestet wurde. Laut Dokumentation fragt der Agent-Modus standardmäßig vor jeder Änderung und jedem Befehl nach, und Befehle laufen unter Linux und macOS in einer Sandbox.',
        bullets: [
          'Läuft unter Linux (x86_64), macOS (Apple Silicon) und Windows 10 oder 11 (x64).',
          'Kostenlos nutzbar; source-available unter FSL-1.1-MIT, das konkurrierende Nutzung ausschließt.',
          'Führt lokale GGUF-Modelle über llama.cpp aus oder bindet Anbieter wie OpenAI, Anthropic und Ollama an.',
          'Ein einzelner Betreuer, und der selbst gehostete Server wurde laut Website nie sicherheitsgeprüft.',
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
        label: 'Bevor Sie Loors installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Loors?',
        anchor: 'what-is-loors',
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
        label: 'Für wen sich Loors eignet',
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
            text: 'Loors ist eine source-available Desktop-App und ein Kommandozeilenwerkzeug zum Bauen von KI-Agenten und wiederholbaren Workflows, die auf lokalen Modellen oder bei Cloud-Anbietern laufen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie wählen ein Modell, geben einem Agenten einen Projektordner und eine Aufgabe, und Loors lässt ihn bearbeiten und testen, während Sie die Änderungen verfolgen, oder Sie zeichnen dieselben Schritte als Workflow und führen ihn später erneut aus.',
          },
        ],
        items: [
          'Pflege: v0.3.2 erschien am 24. Dezember 2026, nach v0.3.0 am 22. Dezember; eine Warnung vor einem veralteten Projekt entfällt.',
          'Lizenz: FSL-1.1-MIT; jede Version wird zwei Jahre nach ihrer Veröffentlichung zu MIT.',
          'Modelle: lokale GGUF-Dateien auf einem eingebetteten llama.cpp oder Cloud- und lokale API-Anbieter; ein lokales Modell zur Zeit.',
          'Installation: ein einzeiliges Skript unter Linux und macOS, ein Setup-Programm unter Windows.',
          'Hersteller: Ion Alfaro, in der Lizenzdatei genannt; laut Website gibt es einen einzelnen Betreuer.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Rezension stützt sich auf die offizielle Website, die Dokumentation, die README, die Lizenz und das Release v0.3.2, gelesen am 25. Dezember 2026. Es gab keinen eigenen Test; Zuverlässigkeit und Antwortqualität sind daher nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Loors installieren',
        content: '**Loors ist Alpha-Software mit unsignierten Windows- und macOS-Builds; rechnen Sie mit Systemwarnungen und prüfen Sie die Berechtigungsstufe, bevor ein Agent Dateien ändern darf.**',
        items: [
          'Was die schnelle Installation nicht zeigt: Laut [Dokumentation](https://loors.dev/docs/) sind die macOS- und Windows-Builds nicht signiert, macOS gibt es nur für Apple Silicon und es ist auf echter Hardware ungetestet, und Linux nur als x86_64.',
          'Bekannte Grenze: Laut [Website](https://loors.dev) wurde der selbst gehostete Server nie sicherheitsgeprüft und sollte nicht ins Internet gestellt werden; die Website zeigt noch Version 0.2, während das neueste Release 0.3.2 ist.',
          'Vorsicht: Agenten können Dateien ändern und Befehle ausführen; das [Handbuch](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md) nennt vier Berechtigungsstufen, und Turbo führt Änderungen und Befehle sofort aus.',
          'Alternativen: [OpenCode](/de/power-local-llm/opencode-review), [n8n](/de/power-local-llm/n8n-review), [Flowise](/de/power-local-llm/flowise-ai-visual-workflow-builder-review) oder [Langflow](/de/power-local-llm/langflow-visual-ai-orchestration-review).',
          'Was diese Seite ergänzt: die Grenzen durch unsignierte Builds und fehlende Tests an einer Stelle, die Lizenzbedingungen in einfachen Worten und die ungeprüften Angaben in einer Liste.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Loors nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-loors',
        title: 'Was ist Loors?',
        content: [
          '**Loors ist eine Desktop-App, ein Kommandozeilenwerkzeug und ein selbst gehostetes Web-Panel zum Bauen von KI-Agenten, die Ihre Arbeit bearbeiten und testen, und zum Umwandeln in wiederholbare Workflows.** Laut [offizieller Website](https://loors.dev) liest, bearbeitet und testet der Agent-Modus ein Projekt, während Sie das Git-Diff verfolgen; Workflow Studio zeichnet die Schritte als Graph mit Schleifen, Wiederholungslimits, Shell-Befehlen, LLM-Prüfern und menschlicher Freigabe, und der Workflow Designer erstellt aus einer Beschreibung in einfacher Sprache einen Graphen.',
          'Laut [README](https://github.com/IonAlfaro/loors) führt Loors GGUF-Modelle auf einem eingebetteten llama.cpp (CUDA, Vulkan, Metal oder CPU) aus und kann Workflows per Zeitplan, Webhook, Telegram, Slack oder E-Mail starten. Die [Lizenzdatei](https://github.com/IonAlfaro/loors/blob/main/LICENSE) nennt Ion Alfaro als Lizenzgeber.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Loors wird unter Linux und macOS mit einem einzeiligen Skript und unter Windows mit einem Setup-Programm installiert; die Windows- und macOS-Builds sind unsigniert.**',
        ],
        columns: [
          'Option',
          'Bezug',
        ],
        rows: [
          {
            Option: 'Linux (x86_64) und macOS (Apple Silicon)',
            Bezug: '[Einzeiliges Installationsskript](https://loors.dev), ohne Root-Rechte, prüft die Release-Prüfsummen',
          },
          {
            Option: 'Windows 10 und 11 (x64)',
            Bezug: '[Setup-Programm (.exe)](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2), unsigniert',
          },
          {
            Option: 'Preis',
            Bezug: 'Kostenlos; source-available unter FSL-1.1-MIT',
          },
          {
            Option: 'Website',
            Bezug: '[loors.dev](https://loors.dev)',
          },
          {
            Option: 'Quellcode',
            Bezug: '[github.com/IonAlfaro/loors](https://github.com/IonAlfaro/loors), FSL-1.1-MIT',
          },
          {
            Option: 'Datenschutzerklärung',
            Bezug: 'Keine eigene Seite gefunden; die [Dokumentation](https://loors.dev/docs/) enthält einen kurzen Datenschutzhinweis',
          },
        ],
        note: 'Das Release v0.3.2 führt ein Windows-Setup von etwa 17 MB, ein Linux-AppImage von etwa 107 MB und ein macOS-App-Archiv von etwa 25 MB auf. Unter Linux werden zudem bubblewrap, libsecret, python3, util-linux und FUSE benötigt; das Skript nennt, was fehlt.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Loors braucht keine Grafikkarte, lokale Modelle laufen darauf aber deutlich schneller, und unter Linux werden einige Systempakete benötigt.**',
        ],
        columns: [
          'Punkt',
          'Was die Quellen sagen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Was die Quellen sagen': 'Linux x86_64, macOS auf Apple Silicon, Windows 10 oder 11 (x64)',
          },
          {
            Punkt: 'GPU',
            'Was die Quellen sagen': 'Optional: llama.cpp läuft auf der CPU; CUDA, Vulkan oder Metal ist deutlich schneller',
          },
          {
            Punkt: 'Speicher',
            'Was die Quellen sagen': 'Welche Modelle laufen, hängt vom Speicher ab; eine feste Zahl wird nicht genannt',
          },
          {
            Punkt: 'Linux-Zusätze',
            'Was die Quellen sagen': 'bubblewrap, libsecret, python3, util-linux und FUSE',
          },
          {
            Punkt: 'Internet',
            'Was die Quellen sagen': 'Nötig zum Herunterladen von Modellen sowie für Cloud-Anbieter und Web-Werkzeuge',
          },
          {
            Punkt: 'Lokale Modelle',
            'Was die Quellen sagen': 'Ein lokales Modell zur Zeit',
          },
        ],
        note: 'Die Quellen nennen weder Speicher- noch Plattenbedarf; wie viel ein Modell braucht, hängt von der gewählten GGUF-Datei ab.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Mit einem lokalen Modell bleibt die Inferenz laut Website auf Ihrem Rechner; Cloud-Anbieter und Werkzeuge, die browsen oder Dienste aufrufen, erhalten, was Sie ihnen senden.** Das Herunterladen von Modellen braucht eine Verbindung. Laut [Handbuch](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md) gehören Geheimnisse in Umgebungsvariablen oder den System-Credential-Store, personenbezogene Daten können vor dem Weg zu Cloud-Modellen tokenisiert, maskiert oder blockiert werden, und der selbst gehostete Server setzt ein vertrauenswürdiges internes Netz voraus.',
          'Dasselbe Handbuch nennt bekannte Lücken des Servers, etwa dass seine Adressprüfungen die aufgelöste IP nicht festschreiben und dass Refresh-Tokens für verbundene Dienste unter Linux ohne Schlüsselbund nur im Arbeitsspeicher liegen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Aussagen des Projekts, keine Prüfergebnisse. PromptQuorum hat den Netzwerkverkehr von Loors nicht untersucht und in den gelesenen Quellen keine Telemetrie-Einstellung gefunden, was kein Beweis dafür ist, dass es keine gibt.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen sich Loors eignet',
        items: [
          '**Entwickler, die einen beaufsichtigten Coding-Agenten wollen**, mit Live-Diff und Berechtigungsstufen, und Alpha-Software akzeptieren.',
          '**Menschen, die wiederholbare Agenten-Workflows bauen**, etwa Schleifen, die bis zu bestandenen Tests laufen, und diese im Terminal oder in CI ausführen möchten.',
          '**Nutzer lokaler GGUF-Modelle**, die eine App wollen, die llama.cpp für sie einrichtet und auch Cloud-Anbieter aufrufen kann.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht überprüfen konnten',
        items: [
          '**Zuverlässigkeit.** Laut Dokumentation hängen die Ergebnisse stark vom Modell ab; PromptQuorum hat keine Aufgaben ausgeführt.',
          '**Mac- und Linux-Builds.** Laut Dokumentation ist macOS auf echter Hardware ungetestet; wie sich das Linux-AppImage auf Ihrer Distribution verhält, ist unbestätigt.',
          '**Server-Sicherheit.** Laut Website wurde der selbst gehostete Server nie sicherheitsgeprüft; PromptQuorum hat ihn nicht untersucht.',
          '**Anmeldung mit ChatGPT-Abo.** Laut [Handbuch](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md) kann Loors ein ChatGPT-Plus- oder -Pro-Abo über „Sign in with ChatGPT“ von OpenAI nutzen; Limits und Bedingungen sind die von OpenAI und wurden hier nicht geprüft.',
          '**Version auf der Website.** Website und Dokumentation zeigen Version 0.2, das neueste Release ist 0.3.2; README und Changelog sind die aktuelleren Quellen.',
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
            App: '[OpenCode](/de/power-local-llm/opencode-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / MIT',
            'Wesentlicher Unterschied': 'Coding-Agent für das Terminal',
          },
          {
            App: '[n8n](/de/power-local-llm/n8n-review)',
            Plattformen: 'Web, Linux, Mac, Windows',
            'Preis / Lizenz': 'Freemium / Sustainable Use License',
            'Wesentlicher Unterschied': 'Visuelle Plattform für Workflow-Automatisierung',
          },
          {
            App: '[Flowise](/de/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            Plattformen: 'Web',
            'Preis / Lizenz': 'Freemium / Apache-2.0',
            'Wesentlicher Unterschied': 'Visueller Baukasten für RAG- und Agenten-Abläufe',
          },
          {
            App: '[Langflow](/de/power-local-llm/langflow-visual-ai-orchestration-review)',
            Plattformen: 'Web',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wesentlicher Unterschied': 'Visueller Baukasten für Agenten- und RAG-Workflows',
          },
        ],
        note: 'Vergleichen Sie vor der Wahl Lizenz und Plattformen auf der jeweiligen Projektseite; keine dieser Apps wurde gegen Loors getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Funktioniert Loors mit Ollama oder LM Studio?',
            a: 'Ja, die Website nennt beide als unterstützte Anbieter, dazu jeden OpenAI- oder Anthropic-kompatiblen Endpunkt.',
          },
          {
            q: 'Kann ich Loors in CI oder ohne die Desktop-App ausführen?',
            a: 'Laut Website führt derselbe Befehl loors Workflows ohne Oberfläche im Terminal, per Cron oder in CI mit sauberen Exit-Codes aus; die README nennt außerdem einen serve-Befehl für eine HTTP-API.',
          },
          {
            q: 'Wo melde ich ein Problem?',
            a: 'Die Website verlinkt ein [GitHub-Issue-Formular](https://github.com/IonAlfaro/loors/issues/new/choose) und eine E-Mail-Adresse und bittet, keine vertraulichen Daten zu senden.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Loors ist ein aktives, kostenlos nutzbares Projekt, das einen beaufsichtigten Coding-Agenten, einen visuellen Workflow-Builder und eine Kommandozeile ohne Oberfläche rund um lokale llama.cpp-Modelle und Cloud-Anbieter vereint, mit dokumentierten Berechtigungsstufen und Sandboxing. Dagegen ist es Alpha-Software eines einzelnen Betreuers, die Windows- und macOS-Builds sind unsigniert, macOS ist auf echter Hardware ungetestet, der Server wurde nie sicherheitsgeprüft, und keine Zuverlässigkeitsangabe wurde hier getestet. Es eignet sich für Entwickler, die mit beaufsichtigten Agenten und Workflows bei unkritischer Arbeit experimentieren möchten; wer ein signiertes, geprüftes oder stabiles Werkzeug braucht, sollte warten oder die Alternativen ansehen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Loors-Website](https://loors.dev) und [Dokumentation](https://loors.dev/docs/) — Funktionen, Installationsbefehle, bekannte Einschränkungen und FAQ, geprüft am 25. Dezember 2026.',
          '[Loors auf GitHub](https://github.com/IonAlfaro/loors) — README, Installations- und Sicherheitshinweise.',
          '[Lizenzdatei](https://github.com/IonAlfaro/loors/blob/main/LICENSE) — Bedingungen der FSL-1.1-MIT.',
          '[Release v0.3.2](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2) und [Changelog](https://github.com/IonAlfaro/loors/blob/main/docs/CHANGELOG.md) — Veröffentlichungsdatum und Dateien.',
          'Handbuchkapitel [Agent-Modus](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md), [Modelle und Anbieter](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md) sowie [Sicherheit und Datenschutz](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Lektüre',
        items: [
          '[OpenCode-Rezension](/de/power-local-llm/opencode-review) — ein Open-Source-Coding-Agent für das Terminal.',
          '[n8n-Rezension](/de/power-local-llm/n8n-review) — eine visuelle Plattform für Workflow-Automatisierung.',
          '[Flowise-Rezension](/de/power-local-llm/flowise-ai-visual-workflow-builder-review) — ein visueller Baukasten für RAG- und Agenten-Abläufe.',
          '[Langflow-Rezension](/de/power-local-llm/langflow-visual-ai-orchestration-review) — ein visueller Baukasten für Agenten-Workflows.',
          '[Lokale LLMs für die Softwareentwicklung im Vergleich](/de/power-local-llm/local-llm-code-development-compared) — der Kategorievergleich für Coding-Werkzeuge und Agenten.',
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
    title: 'Reseña de Loors: qué revisar antes de instalar esta versión alfa',
    seoTitle: 'Antes de instalar Loors: sin firmar y macOS sin probar',
    intro: 'Loors 0.3.2 es una app de escritorio, una herramienta de línea de comandos y un panel web autoalojado de Ion Alfaro para crear agentes de IA y flujos de trabajo visuales que ejecutan modelos GGUF locales con llama.cpp o se conectan a proveedores en la nube. Esta reseña se basa en el [sitio oficial](https://loors.dev), el [repositorio de GitHub](https://github.com/IonAlfaro/loors) y su versión v0.3.2, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Loors.',
    metaDescription: 'Loors está en alfa: compilaciones de Windows y macOS sin firmar, macOS sin probar en hardware real y licencia source-available (FSL-1.1-MIT).',
    twitterDescription: 'Loors está en alfa: compilaciones de Windows y macOS sin firmar, macOS sin probar en hardware real y licencia source-available (FSL-1.1-MIT).',
    audience: 'Desarrolladores y aficionados que quieren saber qué necesita Loors, cómo se instala, qué implican en la práctica su estado alfa y sus compilaciones sin firmar y qué afirmaciones dejan sin confirmar las fuentes.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Loors',
    targetKeywords: [
      'reseña loors',
      'loors agente de ia',
      'loors workflow studio',
      'loors vs opencode',
      'agente de ia local llama.cpp',
      'ion alfaro loors',
      'loors sin firmar',
    ],
    current_models_mentioned: [
      'GGUF models',
      'OpenAI',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Loors (versión 0.3.2, publicada el 24 de diciembre de 2026) es una app de escritorio y una línea de comandos gratuitas y de código disponible (source-available) para crear agentes de IA y flujos de trabajo visuales con modelos locales o en la nube.** **Su autor la llama software alfa, las compilaciones de Windows y macOS no están firmadas y macOS no se ha probado en hardware real; trátala como un experimento, no como una herramienta para trabajo crítico.**',
    quickAnswerTop: {
      es: {
        question: '¿Qué debo saber antes de instalar Loors?',
        answer: 'El autor etiqueta Loors como alfa, dice que sus compilaciones de Windows y macOS no están firmadas, por lo que tu sistema puede avisarte, y que macOS no se ha probado en hardware real. Según la documentación, el modo Agente pregunta antes de cada edición o comando por defecto, y los comandos se ejecutan en un sandbox en Linux y macOS.',
        bullets: [
          'Funciona en Linux (x86_64), macOS (Apple Silicon) y Windows 10 u 11 (x64).',
          'Gratis; código disponible bajo FSL-1.1-MIT, que prohíbe el uso competidor.',
          'Ejecuta modelos GGUF locales con llama.cpp o se conecta a proveedores como OpenAI, Anthropic y Ollama.',
          'Un solo mantenedor, y el servidor autoalojado no ha tenido auditoría de seguridad, según el sitio.',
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
        label: 'Antes de instalar Loors',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Loors?',
        anchor: 'what-is-loors',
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
            text: 'Loors es una app de escritorio y una herramienta de línea de comandos de código disponible para crear agentes de IA y flujos de trabajo repetibles que se ejecutan con modelos locales o proveedores en la nube.',
          },
          {
            type: 'plain-terms',
            text: 'Eliges un modelo, das a un agente una carpeta de proyecto y una tarea, y Loors le deja editar y probar mientras ves los cambios, o dibujas esos mismos pasos como un flujo de trabajo y lo ejecutas de nuevo más tarde.',
          },
        ],
        items: [
          'Mantenimiento: la v0.3.2 se publicó el 24 de diciembre de 2026, después de la v0.3.0 del 22 de diciembre, así que no se aplica la advertencia de proyecto abandonado.',
          'Licencia: FSL-1.1-MIT; cada versión pasa a ser MIT dos años después de su publicación.',
          'Modelos: archivos GGUF locales sobre un llama.cpp integrado, o proveedores de API en la nube y locales; un modelo local a la vez.',
          'Instalación: un script de una línea en Linux y macOS, un programa de instalación en Windows.',
          'Autor: Ion Alfaro, citado en el archivo de licencia; el sitio dice que el proyecto tiene un único mantenedor.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta reseña se basa en el sitio oficial, la documentación, el README, la licencia y la versión v0.3.2, consultados el 25 de diciembre de 2026. No hubo prueba propia, por lo que no se evalúan la fiabilidad ni la calidad de las respuestas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Loors',
        content: '**Loors es software alfa con compilaciones de Windows y macOS sin firmar; espera avisos del sistema y revisa el nivel de permisos antes de dejar que un agente cambie archivos.**',
        items: [
          'Lo que no muestra una instalación rápida: según la [documentación](https://loors.dev/docs/), las compilaciones de macOS y Windows no están firmadas, macOS es solo para Apple Silicon y no se ha probado en hardware real, y Linux es solo x86_64.',
          'Límite conocido: el [sitio](https://loors.dev) dice que el servidor autoalojado no ha tenido auditoría de seguridad y que no debe exponerse a internet; el sitio aún muestra la versión 0.2 mientras que la última versión es la 0.3.2.',
          'Cuidado: los agentes pueden editar archivos y ejecutar comandos; el [manual](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md) enumera cuatro niveles de permisos, y Turbo ejecuta ediciones y comandos de inmediato.',
          'Alternativas: [OpenCode](/es/power-local-llm/opencode-review), [n8n](/es/power-local-llm/n8n-review), [Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review) o [Langflow](/es/power-local-llm/langflow-visual-ai-orchestration-review).',
          'Lo que añade esta página: los límites de las compilaciones sin firmar y de las pruebas en un solo lugar, los términos de la licencia en palabras sencillas y lo no verificado en una lista.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Loors.',
      },
      overview: {
        id: 'what-is-loors',
        title: '¿Qué es Loors?',
        content: [
          '**Loors es una app de escritorio, una herramienta de línea de comandos y un panel web autoalojado para crear agentes de IA que editan y prueban tu trabajo y convertirlos en flujos de trabajo repetibles.** Según el [sitio oficial](https://loors.dev), el modo Agente lee, edita y prueba un proyecto mientras ves el diff de Git; Workflow Studio dibuja los pasos como un grafo con bucles, límites de reintentos, comandos de shell, jueces LLM y aprobación humana, y el Workflow Designer crea un grafo a partir de una descripción en lenguaje sencillo.',
          'El [README](https://github.com/IonAlfaro/loors) dice que Loors ejecuta modelos GGUF sobre un llama.cpp integrado (CUDA, Vulkan, Metal o CPU) y puede iniciar flujos desde una programación, un webhook, Telegram, Slack o correo. El [archivo de licencia](https://github.com/IonAlfaro/loors/blob/main/LICENSE) nombra a Ion Alfaro como licenciante.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Loors se instala con un script de una línea en Linux y macOS o con un programa de instalación en Windows; las compilaciones de Windows y macOS no están firmadas.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Linux (x86_64) y macOS (Apple Silicon)',
            'Cómo obtenerlo': '[Script de instalación de una línea](https://loors.dev), sin permisos de root, comprueba las sumas de verificación de la versión',
          },
          {
            'Opción': 'Windows 10 y 11 (x64)',
            'Cómo obtenerlo': '[Programa de instalación (.exe)](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2), sin firmar',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis; código disponible bajo FSL-1.1-MIT',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[loors.dev](https://loors.dev)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/IonAlfaro/loors](https://github.com/IonAlfaro/loors), FSL-1.1-MIT',
          },
          {
            'Opción': 'Política de privacidad',
            'Cómo obtenerlo': 'No se encontró una página aparte; la [documentación](https://loors.dev/docs/) incluye una breve nota de privacidad',
          },
        ],
        note: 'La versión v0.3.2 lista un instalador de Windows de unos 17 MB, un AppImage de Linux de unos 107 MB y un archivo de app de macOS de unos 25 MB. Linux también necesita bubblewrap, libsecret, python3, util-linux y FUSE; el script indica lo que falta.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Loors no necesita tarjeta gráfica, pero los modelos locales van mucho más rápido con una, y Linux requiere algunos paquetes del sistema.**',
        ],
        columns: [
          'Elemento',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema operativo',
            'Lo que dicen las fuentes': 'Linux x86_64, macOS en Apple Silicon, Windows 10 u 11 (x64)',
          },
          {
            Elemento: 'GPU',
            'Lo que dicen las fuentes': 'Opcional: llama.cpp funciona con la CPU; CUDA, Vulkan o Metal es mucho más rápido',
          },
          {
            Elemento: 'Memoria',
            'Lo que dicen las fuentes': 'Los modelos que puedes ejecutar dependen de tu memoria; no se indica una cifra fija',
          },
          {
            Elemento: 'Extras de Linux',
            'Lo que dicen las fuentes': 'bubblewrap, libsecret, python3, util-linux y FUSE',
          },
          {
            Elemento: 'Internet',
            'Lo que dicen las fuentes': 'Necesario para descargar modelos y para proveedores en la nube y herramientas web',
          },
          {
            Elemento: 'Modelos locales',
            'Lo que dicen las fuentes': 'Un modelo local a la vez',
          },
        ],
        note: 'Las fuentes no dan cifras de memoria ni de disco; lo que necesita un modelo depende del archivo GGUF que elijas.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Con un modelo local, la inferencia se queda en tu equipo, según el sitio; los proveedores en la nube y las herramientas que navegan o llaman a servicios reciben lo que les envías.** Descargar modelos requiere conexión. Según el [manual](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md), los secretos van en variables de entorno o en el almacén de credenciales del sistema, los datos personales pueden tokenizarse, enmascararse o bloquearse antes de llegar a los modelos en la nube, y el servidor autoalojado espera una red interna de confianza.',
          'El mismo manual enumera carencias conocidas del servidor, por ejemplo que sus comprobaciones de direcciones no fijan la IP resuelta y que los tokens de refresco de los servicios conectados viven solo en memoria en Linux sin llavero.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son afirmaciones del proyecto, no resultados de una auditoría. PromptQuorum no inspeccionó el tráfico de red de Loors y no encontró ningún ajuste de telemetría en las fuentes leídas, lo que no prueba que no exista.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores que quieren un agente de programación supervisado**, con diff en vivo y niveles de permisos, y aceptan software alfa.',
          '**Personas que crean flujos de trabajo de agentes repetibles**, como bucles que se ejecutan hasta que pasan las pruebas, y quieren lanzarlos desde la terminal o CI.',
          '**Usuarios de modelos GGUF locales** que quieren una app que configure llama.cpp por ellos y que también pueda llamar a proveedores en la nube.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Fiabilidad.** Según la documentación, los resultados dependen mucho del modelo; PromptQuorum no ejecutó ninguna tarea.',
          '**Compilaciones de Mac y Linux.** Según la documentación, macOS no se ha probado en hardware real; cómo se comporta el AppImage de Linux en tu distribución no está confirmado.',
          '**Seguridad del servidor.** Según el sitio, el servidor autoalojado no ha tenido auditoría de seguridad; PromptQuorum no lo revisó.',
          '**Inicio de sesión con el plan de ChatGPT.** Según el [manual](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md), Loors puede usar un plan ChatGPT Plus o Pro mediante «Sign in with ChatGPT» de OpenAI; los límites y condiciones son los de OpenAI y no se comprobaron aquí.',
          '**Versión en el sitio.** El sitio y la documentación muestran la versión 0.2 mientras la última versión es la 0.3.2; el README y el registro de cambios son las fuentes más actuales.',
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
            App: '[OpenCode](/es/power-local-llm/opencode-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia principal': 'Agente de programación para la terminal',
          },
          {
            App: '[n8n](/es/power-local-llm/n8n-review)',
            Plataformas: 'Web, Linux, Mac, Windows',
            'Precio / licencia': 'Freemium / Sustainable Use License',
            'Diferencia principal': 'Plataforma visual de automatización de flujos',
          },
          {
            App: '[Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            Plataformas: 'Web',
            'Precio / licencia': 'Freemium / Apache-2.0',
            'Diferencia principal': 'Constructor visual para flujos RAG y de agentes',
          },
          {
            App: '[Langflow](/es/power-local-llm/langflow-visual-ai-orchestration-review)',
            Plataformas: 'Web',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Constructor visual para flujos de agentes y RAG',
          },
        ],
        note: 'Compara la licencia y las plataformas actuales en la página de cada proyecto antes de elegir; ninguna de estas apps se probó frente a Loors.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Loors funciona con Ollama o LM Studio?',
            a: 'Sí, el sitio menciona ambos como proveedores compatibles, además de cualquier endpoint compatible con OpenAI o Anthropic.',
          },
          {
            q: '¿Puedo ejecutar Loors en CI o sin la app de escritorio?',
            a: 'Según el sitio, el mismo comando loors ejecuta flujos sin interfaz desde la terminal, cron o CI con códigos de salida limpios; el README también menciona un comando serve para una API HTTP.',
          },
          {
            q: '¿Dónde informo de un problema?',
            a: 'El sitio enlaza un [formulario de incidencias de GitHub](https://github.com/IonAlfaro/loors/issues/new/choose) y una dirección de correo, y pide no enviar datos confidenciales.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Loors es un proyecto activo y gratuito que reúne un agente de programación supervisado, un constructor visual de flujos y una línea de comandos sin interfaz en torno a modelos locales con llama.cpp y proveedores en la nube, con niveles de permisos documentados y sandbox. En contra, es software alfa de un único mantenedor, las compilaciones de Windows y macOS no están firmadas, macOS no se ha probado en hardware real, el servidor no ha tenido auditoría de seguridad y ninguna de sus afirmaciones de fiabilidad se probó aquí. Encaja con desarrolladores que quieran experimentar con agentes y flujos supervisados en trabajo no crítico; quien necesite una herramienta firmada, auditada o estable debería esperar o mirar las alternativas.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de Loors](https://loors.dev) y [documentación](https://loors.dev/docs/) — funciones, comandos de instalación, limitaciones conocidas y preguntas frecuentes, consultados el 25 de diciembre de 2026.',
          '[Loors en GitHub](https://github.com/IonAlfaro/loors) — README, notas de instalación y seguridad.',
          '[Archivo de licencia](https://github.com/IonAlfaro/loors/blob/main/LICENSE) — términos de la FSL-1.1-MIT.',
          '[Versión v0.3.2](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2) y [registro de cambios](https://github.com/IonAlfaro/loors/blob/main/docs/CHANGELOG.md) — fecha de publicación y archivos.',
          'Capítulos del manual: [modo Agente](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md), [modelos y proveedores](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md) y [seguridad y privacidad](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de OpenCode](/es/power-local-llm/opencode-review) — un agente de programación de código abierto para la terminal.',
          '[Reseña de n8n](/es/power-local-llm/n8n-review) — una plataforma visual de automatización de flujos.',
          '[Reseña de Flowise](/es/power-local-llm/flowise-ai-visual-workflow-builder-review) — un constructor visual para flujos RAG y de agentes.',
          '[Reseña de Langflow](/es/power-local-llm/langflow-visual-ai-orchestration-review) — un constructor visual para flujos de agentes.',
          '[Desarrollo de código con LLM locales: comparativa](/es/power-local-llm/local-llm-code-development-compared) — la comparativa de la categoría de herramientas y agentes de programación.',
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
    title: 'Test de Loors : ce qu’il faut vérifier avant d’installer cette alpha',
    seoTitle: 'Avant d’installer Loors : non signé, macOS non testé',
    intro: 'Loors 0.3.2 est une application de bureau, un outil en ligne de commande et un panneau web auto-hébergé d’Ion Alfaro pour créer des agents d’IA et des workflows visuels qui exécutent des modèles GGUF locaux via llama.cpp ou se connectent à des fournisseurs cloud. Cet article s’appuie sur le [site officiel](https://loors.dev), le [dépôt GitHub](https://github.com/IonAlfaro/loors) et sa version v0.3.2, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Loors.',
    metaDescription: 'Loors est en alpha : versions Windows et macOS non signées, macOS non testé sur du vrai matériel, licence source-available (FSL-1.1-MIT). À vérifier.',
    twitterDescription: 'Loors est en alpha : versions Windows et macOS non signées, macOS non testé sur du vrai matériel, licence source-available (FSL-1.1-MIT). À vérifier.',
    audience: 'Les développeurs et bricoleurs qui veulent savoir ce que demande Loors, comment l’installer, ce que signifient en pratique son statut alpha et ses versions non signées, et quelles affirmations les sources laissent sans confirmation.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'test Loors',
    targetKeywords: [
      'test loors',
      'loors agent ia',
      'loors workflow studio',
      'loors vs opencode',
      'agent ia local llama.cpp',
      'ion alfaro loors',
      'loors non signé',
    ],
    current_models_mentioned: [
      'GGUF models',
      'OpenAI',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Loors (version 0.3.2, publiée le 24 décembre 2026) est une application de bureau et une ligne de commande gratuites, au code source disponible (source-available), pour créer des agents d’IA et des workflows visuels sur des modèles locaux ou cloud.** **Son auteur la qualifie de logiciel alpha, les versions Windows et macOS ne sont pas signées et macOS n’est pas testé sur du vrai matériel ; voyez-la comme une expérience, pas comme un outil pour un travail critique.**',
    quickAnswerTop: {
      fr: {
        question: 'Que faut-il savoir avant d’installer Loors ?',
        answer: 'L’auteur qualifie Loors d’alpha, indique que ses versions Windows et macOS ne sont pas signées, de sorte que votre système peut vous avertir, et que macOS n’a pas été testé sur du vrai matériel. Selon la documentation, le mode Agent demande confirmation avant chaque modification ou commande par défaut, et les commandes s’exécutent dans un bac à sable sous Linux et macOS.',
        bullets: [
          'Fonctionne sous Linux (x86_64), macOS (Apple Silicon) et Windows 10 ou 11 (x64).',
          'Gratuit ; code source disponible sous FSL-1.1-MIT, qui interdit l’usage concurrent.',
          'Exécute des modèles GGUF locaux avec llama.cpp ou se connecte à des fournisseurs comme OpenAI, Anthropic et Ollama.',
          'Un seul mainteneur, et le serveur auto-hébergé n’a fait l’objet d’aucun audit de sécurité, selon le site.',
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
        label: 'Avant d’installer Loors',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Loors ?',
        anchor: 'what-is-loors',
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
            text: 'Loors est une application de bureau et un outil en ligne de commande, au code source disponible, pour créer des agents d’IA et des workflows reproductibles qui s’exécutent sur des modèles locaux ou chez des fournisseurs cloud.',
          },
          {
            type: 'plain-terms',
            text: 'Vous choisissez un modèle, donnez à un agent un dossier de projet et une tâche, et Loors le laisse modifier et tester pendant que vous suivez les changements, ou vous dessinez les mêmes étapes sous forme de workflow et le relancez plus tard.',
          },
        ],
        items: [
          'Maintenance : la v0.3.2 est sortie le 24 décembre 2026, après la v0.3.0 du 22 décembre ; aucun avertissement de projet abandonné ne s’applique.',
          'Licence : FSL-1.1-MIT ; chaque version passe sous MIT deux ans après sa publication.',
          'Modèles : fichiers GGUF locaux sur un llama.cpp intégré, ou fournisseurs d’API cloud et locaux ; un seul modèle local à la fois.',
          'Installation : un script d’une ligne sous Linux et macOS, un programme d’installation sous Windows.',
          'Auteur : Ion Alfaro, nommé dans le fichier de licence ; le site indique un seul mainteneur.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Cet article s’appuie sur le site officiel, la documentation, le README, la licence et la version v0.3.2, consultés le 25 décembre 2026. Aucun test n’a été réalisé : la fiabilité et la qualité des réponses ne sont donc pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Loors',
        content: '**Loors est un logiciel alpha dont les versions Windows et macOS ne sont pas signées : attendez-vous à des avertissements du système et vérifiez le niveau d’autorisation avant de laisser un agent modifier des fichiers.**',
        items: [
          'Ce que l’installation rapide ne montre pas : selon la [documentation](https://loors.dev/docs/), les versions macOS et Windows ne sont pas signées, macOS n’existe que pour Apple Silicon et n’est pas testé sur du vrai matériel, et Linux seulement en x86_64.',
          'Limite connue : le [site](https://loors.dev) indique que le serveur auto-hébergé n’a fait l’objet d’aucun audit de sécurité et ne doit pas être exposé à Internet ; le site affiche encore la version 0.2 alors que la dernière version est la 0.3.2.',
          'Prudence : les agents peuvent modifier des fichiers et exécuter des commandes ; le [manuel](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md) liste quatre niveaux d’autorisation, et Turbo exécute modifications et commandes immédiatement.',
          'Alternatives : [OpenCode](/fr/power-local-llm/opencode-review), [n8n](/fr/power-local-llm/n8n-review), [Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review) ou [Langflow](/fr/power-local-llm/langflow-visual-ai-orchestration-review).',
          'Ce que cette page apporte : les limites des versions non signées et des tests au même endroit, les termes de la licence en mots simples et les points non vérifiés dans une liste.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Loors.',
      },
      overview: {
        id: 'what-is-loors',
        title: 'Qu’est-ce que Loors ?',
        content: [
          '**Loors est une application de bureau, un outil en ligne de commande et un panneau web auto-hébergé pour créer des agents d’IA qui modifient et testent votre travail, puis les transformer en workflows reproductibles.** Selon le [site officiel](https://loors.dev), le mode Agent lit, modifie et teste un projet pendant que vous suivez le diff Git ; Workflow Studio dessine les étapes sous forme de graphe avec boucles, limites de nouvelles tentatives, commandes shell, juges LLM et validation humaine, et le Workflow Designer construit un graphe à partir d’une description en langage courant.',
          'Le [README](https://github.com/IonAlfaro/loors) indique que Loors exécute des modèles GGUF sur un llama.cpp intégré (CUDA, Vulkan, Metal ou CPU) et peut lancer des workflows depuis un calendrier, un webhook, Telegram, Slack ou l’e-mail. Le [fichier de licence](https://github.com/IonAlfaro/loors/blob/main/LICENSE) nomme Ion Alfaro comme concédant.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Loors s’installe avec un script d’une ligne sous Linux et macOS ou avec un programme d’installation sous Windows ; les versions Windows et macOS ne sont pas signées.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Linux (x86_64) et macOS (Apple Silicon)',
            'Comment l’obtenir': '[Script d’installation d’une ligne](https://loors.dev), sans droits root, vérifie les sommes de contrôle de la version',
          },
          {
            Option: 'Windows 10 et 11 (x64)',
            'Comment l’obtenir': '[Programme d’installation (.exe)](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2), non signé',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit ; code source disponible sous FSL-1.1-MIT',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[loors.dev](https://loors.dev)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/IonAlfaro/loors](https://github.com/IonAlfaro/loors), FSL-1.1-MIT',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': 'Aucune page distincte trouvée ; la [documentation](https://loors.dev/docs/) contient une courte note de confidentialité',
          },
        ],
        note: 'La version v0.3.2 liste un programme d’installation Windows d’environ 17 Mo, un AppImage Linux d’environ 107 Mo et une archive d’application macOS d’environ 25 Mo. Linux demande aussi bubblewrap, libsecret, python3, util-linux et FUSE ; le script indique ce qui manque.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Prérequis',
        content: [
          '**Loors n’exige pas de carte graphique, mais les modèles locaux y tournent bien plus vite, et Linux demande quelques paquets système.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Système d’exploitation',
            'Ce que disent les sources': 'Linux x86_64, macOS sur Apple Silicon, Windows 10 ou 11 (x64)',
          },
          {
            'Élément': 'GPU',
            'Ce que disent les sources': 'Facultatif : llama.cpp tourne sur le CPU ; CUDA, Vulkan ou Metal est bien plus rapide',
          },
          {
            'Élément': 'Mémoire',
            'Ce que disent les sources': 'Les modèles utilisables dépendent de votre mémoire ; aucun chiffre fixe n’est indiqué',
          },
          {
            'Élément': 'Compléments Linux',
            'Ce que disent les sources': 'bubblewrap, libsecret, python3, util-linux et FUSE',
          },
          {
            'Élément': 'Internet',
            'Ce que disent les sources': 'Nécessaire pour télécharger des modèles, et pour les fournisseurs cloud et les outils web',
          },
          {
            'Élément': 'Modèles locaux',
            'Ce que disent les sources': 'Un seul modèle local à la fois',
          },
        ],
        note: 'Les sources ne donnent ni chiffre de mémoire ni d’espace disque ; ce qu’il faut dépend du fichier GGUF choisi.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Avec un modèle local, l’inférence reste sur votre machine, selon le site ; les fournisseurs cloud et les outils qui naviguent ou appellent des services reçoivent ce que vous leur envoyez.** Télécharger des modèles demande une connexion. Selon le [manuel](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md), les secrets vont dans des variables d’environnement ou dans le magasin d’identifiants du système, les données personnelles peuvent être tokenisées, masquées ou bloquées avant d’atteindre les modèles cloud, et le serveur auto-hébergé suppose un réseau interne de confiance.',
          'Le même manuel liste des lacunes connues du serveur, par exemple que ses contrôles d’adresse ne figent pas l’IP résolue et que les jetons de rafraîchissement des services connectés ne vivent qu’en mémoire sous Linux sans trousseau.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations du projet, pas des résultats d’audit. PromptQuorum n’a pas inspecté le trafic réseau de Loors et n’a trouvé aucun réglage de télémétrie dans les sources lues, ce qui ne prouve pas qu’il n’y en a pas.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il s’adresse',
        items: [
          '**Les développeurs qui veulent un agent de code supervisé**, avec diff en direct et niveaux d’autorisation, et acceptent un logiciel alpha.',
          '**Les personnes qui créent des workflows d’agents reproductibles**, comme des boucles qui tournent jusqu’à ce que les tests passent, et veulent les lancer depuis un terminal ou la CI.',
          '**Les utilisateurs de modèles GGUF locaux** qui veulent une application qui installe llama.cpp pour eux et peut aussi appeler des fournisseurs cloud.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Fiabilité.** Selon la documentation, les résultats dépendent fortement du modèle ; PromptQuorum n’a exécuté aucune tâche.',
          '**Versions Mac et Linux.** Selon la documentation, macOS n’est pas testé sur du vrai matériel ; le comportement de l’AppImage Linux sur votre distribution n’est pas confirmé.',
          '**Sécurité du serveur.** Selon le site, le serveur auto-hébergé n’a fait l’objet d’aucun audit de sécurité ; PromptQuorum ne l’a pas examiné.',
          '**Connexion avec un abonnement ChatGPT.** Selon le [manuel](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md), Loors peut utiliser un abonnement ChatGPT Plus ou Pro via « Sign in with ChatGPT » d’OpenAI ; les limites et conditions sont celles d’OpenAI et n’ont pas été vérifiées ici.',
          '**Version sur le site.** Le site et la documentation affichent la version 0.2 alors que la dernière version est la 0.3.2 ; le README et le journal des modifications sont les sources les plus récentes.',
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
            Appli: '[OpenCode](/fr/power-local-llm/opencode-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / MIT',
            'Différence principale': 'Agent de code pour le terminal',
          },
          {
            Appli: '[n8n](/fr/power-local-llm/n8n-review)',
            Plateformes: 'Web, Linux, Mac, Windows',
            'Prix / licence': 'Freemium / Sustainable Use License',
            'Différence principale': 'Plateforme visuelle d’automatisation de workflows',
          },
          {
            Appli: '[Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            Plateformes: 'Web',
            'Prix / licence': 'Freemium / Apache-2.0',
            'Différence principale': 'Constructeur visuel pour flux RAG et d’agents',
          },
          {
            Appli: '[Langflow](/fr/power-local-llm/langflow-visual-ai-orchestration-review)',
            Plateformes: 'Web',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Constructeur visuel pour workflows d’agents et RAG',
          },
        ],
        note: 'Comparez la licence et les plateformes actuelles sur la page de chaque projet avant de choisir ; aucune de ces applications n’a été testée face à Loors.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Loors fonctionne-t-il avec Ollama ou LM Studio ?',
            a: 'Oui, le site cite les deux comme fournisseurs pris en charge, ainsi que tout point d’accès compatible OpenAI ou Anthropic.',
          },
          {
            q: 'Puis-je lancer Loors en CI ou sans l’application de bureau ?',
            a: 'Selon le site, la même commande loors exécute des workflows sans interface depuis un terminal, cron ou la CI avec des codes de sortie propres ; le README mentionne aussi une commande serve pour une API HTTP.',
          },
          {
            q: 'Où signaler un problème ?',
            a: 'Le site renvoie vers un [formulaire de ticket GitHub](https://github.com/IonAlfaro/loors/issues/new/choose) et une adresse e-mail, et demande de ne pas envoyer de données confidentielles.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Loors est un projet actif et gratuit qui réunit un agent de code supervisé, un constructeur visuel de workflows et une ligne de commande sans interface autour de modèles llama.cpp locaux et de fournisseurs cloud, avec des niveaux d’autorisation documentés et un bac à sable. En revanche, c’est un logiciel alpha d’un seul mainteneur, les versions Windows et macOS ne sont pas signées, macOS n’est pas testé sur du vrai matériel, le serveur n’a fait l’objet d’aucun audit de sécurité et aucune de ses affirmations de fiabilité n’a été testée ici. Il convient aux développeurs qui veulent expérimenter des agents et workflows supervisés sur un travail non critique ; qui a besoin d’un outil signé, audité ou stable devrait attendre ou regarder les alternatives.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Loors](https://loors.dev) et [documentation](https://loors.dev/docs/) — fonctions, commandes d’installation, limites connues et FAQ, consultés le 25 décembre 2026.',
          '[Loors sur GitHub](https://github.com/IonAlfaro/loors) — README, notes d’installation et de sécurité.',
          '[Fichier de licence](https://github.com/IonAlfaro/loors/blob/main/LICENSE) — conditions de la FSL-1.1-MIT.',
          '[Version v0.3.2](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2) et [journal des modifications](https://github.com/IonAlfaro/loors/blob/main/docs/CHANGELOG.md) — date de publication et fichiers.',
          'Chapitres du manuel : [mode Agent](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md), [modèles et fournisseurs](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md) et [sécurité et confidentialité](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lectures associées',
        items: [
          '[Test d’OpenCode](/fr/power-local-llm/opencode-review) — un agent de code open source pour le terminal.',
          '[Test de n8n](/fr/power-local-llm/n8n-review) — une plateforme visuelle d’automatisation de workflows.',
          '[Test de Flowise](/fr/power-local-llm/flowise-ai-visual-workflow-builder-review) — un constructeur visuel pour flux RAG et d’agents.',
          '[Test de Langflow](/fr/power-local-llm/langflow-visual-ai-orchestration-review) — un constructeur visuel pour workflows d’agents.',
          '[LLM locaux pour le développement : comparatif](/fr/power-local-llm/local-llm-code-development-compared) — le comparatif de la catégorie outils et agents de code.',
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
    title: 'Loorsレビュー：このアルファ版を入れる前に確認すべきこと',
    seoTitle: 'Loors導入前の確認：署名なし・macOS未検証',
    intro: 'Loors 0.3.2は、Ion Alfaro氏によるデスクトップアプリ、コマンドラインツール、セルフホスト型Webパネルで、llama.cpp経由のローカルGGUFモデルやクラウドプロバイダーを使うAIエージェントとビジュアルワークフローを作れます。このレビューは[公式サイト](https://loors.dev)、[GitHubリポジトリ](https://github.com/IonAlfaro/loors)、リリースv0.3.2を2026年12月25日に確認した内容に基づいており、PromptQuorumはLoorsをインストールも検証もしていません。',
    metaDescription: 'Loorsはアルファ版です。WindowsとmacOS版は署名がなく、macOSは実機で未検証、ライセンスはソース公開型のFSL-1.1-MITです。導入前の確認点を整理しました。',
    twitterDescription: 'Loorsはアルファ版です。WindowsとmacOS版は署名がなく、macOSは実機で未検証、ライセンスはソース公開型のFSL-1.1-MITです。導入前の確認点を整理しました。',
    audience: 'Loorsに何が必要か、どうインストールするか、アルファ版と署名なしビルドが実際に何を意味するか、そして情報源が確認していない主張は何かを知りたい開発者や愛好家。',
    readTime: '約6分',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Loors レビュー',
    targetKeywords: [
      'loors レビュー',
      'loors aiエージェント',
      'loors workflow studio',
      'loors opencode 比較',
      'ローカルaiエージェント llama.cpp',
      'ion alfaro loors',
      'loors 署名なし',
    ],
    current_models_mentioned: [
      'GGUF models',
      'OpenAI',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Loors（バージョン0.3.2、2026年12月24日公開）は、ローカルまたはクラウドのモデルでAIエージェントとビジュアルワークフローを作る、無料でソース公開型のデスクトップアプリ兼コマンドラインです。** **開発者はアルファ版と位置づけており、WindowsとmacOS版は署名がなく、macOSは実機で未検証です。重要な作業ではなく、実験用として扱ってください。**',
    quickAnswerTop: {
      ja: {
        question: 'Loorsをインストールする前に何を知っておくべきですか？',
        answer: '開発者はLoorsをアルファ版としており、WindowsとmacOS版は署名がないためシステムが警告する可能性があり、macOSは実機で検証されていないと述べています。ドキュメントによると、エージェントモードは既定で編集やコマンドの前に確認し、コマンドはLinuxとmacOSではサンドボックス内で実行されます。',
        bullets: [
          'Linux（x86_64）、macOS（Apple Silicon）、Windows 10または11（x64）で動作します。',
          '無料で利用でき、競合利用を禁じるFSL-1.1-MITのソース公開型です。',
          'llama.cpp上のローカルGGUFモデル、またはOpenAI、Anthropic、Ollamaなどのプロバイダーに接続します。',
          'メンテナーは1人で、サイトによればセルフホストサーバーはセキュリティ監査を受けていません。',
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
        label: 'Loorsをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Loorsとは？',
        anchor: 'what-is-loors',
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
            text: 'Loorsは、ローカルモデルやクラウドプロバイダー上で動くAIエージェントと再実行可能なワークフローを作る、ソース公開型のデスクトップアプリ兼コマンドラインツールです。',
          },
          {
            type: 'plain-terms',
            text: 'モデルを選び、エージェントにプロジェクトフォルダーと作業を渡すと、変更を見守りながら編集とテストを任せられます。同じ手順をワークフローとして描き、後で再実行することもできます。',
          },
        ],
        items: [
          'メンテナンス：v0.3.2は2026年12月24日に公開され、その前のv0.3.0は12月22日でした。更新停止の警告は該当しません。',
          'ライセンス：FSL-1.1-MIT。各バージョンは公開から2年後にMITになります。',
          'モデル：組み込みllama.cpp上のローカルGGUFファイル、またはクラウドとローカルのAPIプロバイダー。ローカルモデルは同時に1つです。',
          'インストール：LinuxとmacOSは1行のスクリプト、Windowsはセットアップ用プログラムです。',
          '開発者：ライセンスファイルにIon Alfaro氏の名があり、サイトではメンテナーは1人とされています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このレビューは公式サイト、ドキュメント、README、ライセンス、リリースv0.3.2を2026年12月25日に確認した内容に基づきます。実機での検証は行っておらず、信頼性や回答品質は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Loorsをインストールする前に',
        content: '**Loorsは署名のないWindowsとmacOS版を持つアルファ版ソフトウェアです。システムの警告を想定し、エージェントにファイル変更を許す前に権限レベルを確認してください。**',
        items: [
          '簡単なインストールでは分からない点：[ドキュメント](https://loors.dev/docs/)によると、macOSとWindows版は署名がなく、macOSはApple Siliconのみで実機未検証、Linuxはx86_64のみです。',
          '既知の制限：[サイト](https://loors.dev)によれば、セルフホストサーバーはセキュリティ監査を受けておらず、インターネットに公開すべきではありません。サイトはまだバージョン0.2を表示していますが、最新リリースは0.3.2です。',
          '注意：エージェントはファイルを編集しコマンドを実行できます。[マニュアル](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md)には4つの権限レベルがあり、Turboは編集とコマンドを即座に実行します。',
          '代替：[OpenCode](/ja/power-local-llm/opencode-review)、[n8n](/ja/power-local-llm/n8n-review)、[Flowise](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review)、[Langflow](/ja/power-local-llm/langflow-visual-ai-orchestration-review)。',
          'このページが加えるもの：署名なしビルドと未検証の範囲を一か所に、ライセンス条件を平易な言葉で、未確認事項を一覧で示します。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはLoorsをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-loors',
        title: 'Loorsとは？',
        content: [
          '**Loorsは、作業を編集しテストするAIエージェントを作り、再実行可能なワークフローに変えるための、デスクトップアプリ、コマンドラインツール、セルフホスト型Webパネルです。** [公式サイト](https://loors.dev)によると、エージェントモードはGitの差分を見せながらプロジェクトを読み、編集し、テストします。Workflow Studioは手順をループ、再試行上限、シェルコマンド、LLM審査、人による承認を備えたグラフとして描き、Workflow Designerは平易な文章の説明からグラフを作ります。',
          '[README](https://github.com/IonAlfaro/loors)によると、Loorsは組み込みllama.cpp（CUDA、Vulkan、Metal、CPU）でGGUFモデルを実行し、スケジュール、Webhook、Telegram、Slack、メールからワークフローを起動できます。[ライセンスファイル](https://github.com/IonAlfaro/loors/blob/main/LICENSE)にはライセンサーとしてIon Alfaro氏の名があります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**LoorsはLinuxとmacOSでは1行のスクリプト、Windowsではセットアップ用プログラムでインストールします。WindowsとmacOS版は署名がありません。**',
        ],
        columns: [
          '選択肢',
          '入手方法',
        ],
        rows: [
          {
            '選択肢': 'Linux（x86_64）とmacOS（Apple Silicon）',
            '入手方法': '[1行のインストールスクリプト](https://loors.dev)。root不要でリリースのチェックサムを確認',
          },
          {
            '選択肢': 'Windows 10と11（x64）',
            '入手方法': '[セットアップ（.exe）](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2)。署名なし',
          },
          {
            '選択肢': '価格',
            '入手方法': '無料。FSL-1.1-MITのソース公開型',
          },
          {
            '選択肢': 'Webサイト',
            '入手方法': '[loors.dev](https://loors.dev)',
          },
          {
            '選択肢': 'ソースコード',
            '入手方法': '[github.com/IonAlfaro/loors](https://github.com/IonAlfaro/loors)、FSL-1.1-MIT',
          },
          {
            '選択肢': 'プライバシーポリシー',
            '入手方法': '独立したページは見つからず、[ドキュメント](https://loors.dev/docs/)に短いプライバシーの注記があります',
          },
        ],
        note: 'リリースv0.3.2には、約17 MBのWindowsセットアップ、約107 MBのLinux AppImage、約25 MBのmacOSアプリアーカイブが載っています。Linuxではbubblewrap、libsecret、python3、util-linux、FUSEも必要で、不足分はスクリプトが知らせます。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**LoorsにGPUは必須ではありませんが、ローカルモデルはGPUがあるとかなり速くなります。Linuxではいくつかのシステムパッケージが必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'Linux x86_64、Apple SiliconのmacOS、Windows 10または11（x64）',
          },
          {
            '項目': 'GPU',
            '情報源の記載': '任意。llama.cppはCPUでも動作し、CUDA、Vulkan、Metalのほうが大幅に速い',
          },
          {
            '項目': 'メモリ',
            '情報源の記載': '動かせるモデルはメモリ次第。固定の数値は示されていません',
          },
          {
            '項目': 'Linuxの追加要件',
            '情報源の記載': 'bubblewrap、libsecret、python3、util-linux、FUSE',
          },
          {
            '項目': 'インターネット',
            '情報源の記載': 'モデルのダウンロード、クラウドプロバイダー、Webツールに必要',
          },
          {
            '項目': 'ローカルモデル',
            '情報源の記載': '同時に1つ',
          },
        ],
        note: '情報源にはメモリやディスクの数値がなく、必要量は選んだGGUFファイルによって変わります。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**サイトによれば、ローカルモデルを使うと推論は自分のマシン内で完結します。クラウドプロバイダーや、閲覧やサービス呼び出しを行うツールには、送ったデータが渡ります。** モデルのダウンロードには接続が必要です。[マニュアル](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md)によると、秘密情報は環境変数かOSの資格情報ストアに置き、個人データはクラウドモデルに届く前にトークン化、マスク、またはブロックでき、セルフホストサーバーは信頼できる内部ネットワークを前提とします。',
          '同じマニュアルにはサーバーの既知の不足点も載っており、たとえばアドレス検査が解決後のIPを固定しないこと、キーリングのないLinuxでは接続サービスの更新トークンがメモリ上にしかないことが挙げられています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプロジェクト側の記述であり、監査結果ではありません。PromptQuorumはLoorsのネットワーク通信を調べておらず、確認した情報源にテレメトリ設定は見つかりませんでしたが、存在しないという証明にはなりません。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**監督付きのコーディングエージェントを求める開発者。** ライブ差分と権限レベルがあり、アルファ版を許容できる人。',
          '**再実行可能なエージェントワークフローを作る人。** テストが通るまで回るループなどを、ターミナルやCIで動かしたい人。',
          '**ローカルGGUFモデルを使う人。** llama.cppを代わりに設定してくれ、クラウドプロバイダーも呼べるアプリがほしい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**信頼性。** ドキュメントによると結果はモデルに大きく左右されます。PromptQuorumは作業を実行していません。',
          '**MacとLinuxのビルド。** ドキュメントによるとmacOSは実機で未検証です。お使いのディストリビューションでLinux AppImageがどう動くかは未確認です。',
          '**サーバーのセキュリティ。** サイトによればセルフホストサーバーはセキュリティ監査を受けていません。PromptQuorumも調べていません。',
          '**ChatGPTプランでのサインイン。** [マニュアル](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md)によると、LoorsはOpenAIの「Sign in with ChatGPT」でChatGPT PlusまたはProのプランを使えます。上限と条件はOpenAI側のものであり、ここでは確認していません。',
          '**サイトのバージョン表示。** サイトとドキュメントはバージョン0.2を表示していますが、最新リリースは0.3.2です。READMEと変更履歴のほうが新しい情報源です。',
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
            'アプリ': '[OpenCode](/ja/power-local-llm/opencode-review)',
            'プラットフォーム': 'Mac, Windows, Linux',
            '価格 / ライセンス': 'フリーミアム / MIT',
            '主な違い': 'ターミナル向けコーディングエージェント',
          },
          {
            'アプリ': '[n8n](/ja/power-local-llm/n8n-review)',
            'プラットフォーム': 'Web, Linux, Mac, Windows',
            '価格 / ライセンス': 'フリーミアム / Sustainable Use License',
            '主な違い': 'ビジュアルなワークフロー自動化基盤',
          },
          {
            'アプリ': '[Flowise](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            'プラットフォーム': 'Web',
            '価格 / ライセンス': 'フリーミアム / Apache-2.0',
            '主な違い': 'RAGとエージェントのビジュアルビルダー',
          },
          {
            'アプリ': '[Langflow](/ja/power-local-llm/langflow-visual-ai-orchestration-review)',
            'プラットフォーム': 'Web',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'エージェントとRAGのビジュアルビルダー',
          },
        ],
        note: '選ぶ前に、各プロジェクトのページで最新のライセンスとプラットフォームを確認してください。これらのアプリをLoorsと比較検証してはいません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LoorsはOllamaやLM Studioで使えますか？',
            a: 'はい。サイトは両方を対応プロバイダーとして挙げており、OpenAIまたはAnthropic互換のエンドポイントも使えます。',
          },
          {
            q: 'デスクトップアプリなしでCIから実行できますか？',
            a: 'サイトによると、同じloorsコマンドでターミナル、cron、CIからUIなしでワークフローを実行し、きれいな終了コードを返します。READMEにはHTTP API用のserveコマンドも記載されています。',
          },
          {
            q: '問題はどこに報告できますか？',
            a: 'サイトには[GitHubのIssueフォーム](https://github.com/IonAlfaro/loors/issues/new/choose)とメールアドレスへのリンクがあり、機密データを送らないよう求めています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Loorsは活発に更新されている無料のプロジェクトで、監督付きのコーディングエージェント、ビジュアルなワークフロービルダー、UIなしのコマンドラインを、ローカルのllama.cppモデルとクラウドプロバイダーの周りにまとめ、権限レベルとサンドボックスを文書化しています。一方で、メンテナー1人のアルファ版であり、WindowsとmacOS版は署名がなく、macOSは実機で未検証、サーバーはセキュリティ監査を受けておらず、信頼性に関する主張はここでは検証していません。重要でない作業で監督付きのエージェントやワークフローを試したい開発者に向いています。署名済みで監査され安定したツールが必要な方は、待つか代替を検討してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[Loorsのサイト](https://loors.dev)と[ドキュメント](https://loors.dev/docs/)：機能、インストールコマンド、既知の制限、FAQ。2026年12月25日に確認。',
          '[GitHubのLoors](https://github.com/IonAlfaro/loors)：README、インストールとセキュリティの注記。',
          '[ライセンスファイル](https://github.com/IonAlfaro/loors/blob/main/LICENSE)：FSL-1.1-MITの条件。',
          '[リリースv0.3.2](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2)と[変更履歴](https://github.com/IonAlfaro/loors/blob/main/docs/CHANGELOG.md)：公開日とファイル。',
          'マニュアルの章：[エージェントモード](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md)、[モデルとプロバイダー](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md)、[セキュリティとプライバシー](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenCodeレビュー](/ja/power-local-llm/opencode-review) — ターミナル向けのオープンソースのコーディングエージェント。',
          '[n8nレビュー](/ja/power-local-llm/n8n-review) — ビジュアルなワークフロー自動化基盤。',
          '[Flowiseレビュー](/ja/power-local-llm/flowise-ai-visual-workflow-builder-review) — RAGとエージェントのビジュアルビルダー。',
          '[Langflowレビュー](/ja/power-local-llm/langflow-visual-ai-orchestration-review) — エージェントワークフローのビジュアルビルダー。',
          '[ソフトウェア開発向けローカルLLM比較](/ja/power-local-llm/local-llm-code-development-compared) — コーディングツールとエージェントのカテゴリ比較。',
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
    title: 'Análise do Loors: o que verificar antes de instalar esta versão alfa',
    seoTitle: 'Antes de instalar o Loors: sem assinatura, macOS sem teste',
    intro: 'O Loors 0.3.2 é um app de desktop, uma ferramenta de linha de comando e um painel web auto-hospedado de Ion Alfaro para criar agentes de IA e fluxos de trabalho visuais que executam modelos GGUF locais com llama.cpp ou se conectam a provedores na nuvem. Esta análise se baseia no [site oficial](https://loors.dev), no [repositório do GitHub](https://github.com/IonAlfaro/loors) e na versão v0.3.2, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Loors.',
    metaDescription: 'O Loors está em alfa: versões Windows e macOS sem assinatura, macOS sem teste em hardware real e licença source-available (FSL-1.1-MIT). Veja o que checar.',
    twitterDescription: 'O Loors está em alfa: versões Windows e macOS sem assinatura, macOS sem teste em hardware real e licença source-available (FSL-1.1-MIT). Veja o que checar.',
    audience: 'Desenvolvedores e entusiastas que querem saber o que o Loors exige, como se instala, o que seu estado alfa e suas versões sem assinatura significam na prática e quais afirmações as fontes deixam sem confirmação.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Loors',
    targetKeywords: [
      'análise loors',
      'loors agente de ia',
      'loors workflow studio',
      'loors vs opencode',
      'agente de ia local llama.cpp',
      'ion alfaro loors',
      'loors sem assinatura',
    ],
    current_models_mentioned: [
      'GGUF models',
      'OpenAI',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**O Loors (versão 0.3.2, lançada em 24 de dezembro de 2026) é um app de desktop e uma linha de comando gratuitos e de código disponível (source-available) para criar agentes de IA e fluxos de trabalho visuais com modelos locais ou na nuvem.** **O autor o chama de software alfa, as versões para Windows e macOS não têm assinatura e o macOS não foi testado em hardware real; trate-o como um experimento, não como uma ferramenta para trabalho crítico.**',
    quickAnswerTop: {
      pt: {
        question: 'O que devo saber antes de instalar o Loors?',
        answer: 'O autor classifica o Loors como alfa, diz que as versões para Windows e macOS não têm assinatura, então seu sistema pode emitir avisos, e que o macOS não foi testado em hardware real. Segundo a documentação, o modo Agente pergunta antes de cada edição ou comando por padrão, e os comandos rodam em um sandbox no Linux e no macOS.',
        bullets: [
          'Roda em Linux (x86_64), macOS (Apple Silicon) e Windows 10 ou 11 (x64).',
          'Uso gratuito; código disponível sob FSL-1.1-MIT, que proíbe o uso concorrente.',
          'Executa modelos GGUF locais com llama.cpp ou se conecta a provedores como OpenAI, Anthropic e Ollama.',
          'Um único mantenedor, e o servidor auto-hospedado não passou por auditoria de segurança, segundo o site.',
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
        label: 'Antes de instalar o Loors',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Loors?',
        anchor: 'what-is-loors',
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
            text: 'O Loors é um app de desktop e uma ferramenta de linha de comando de código disponível para criar agentes de IA e fluxos de trabalho repetíveis que rodam em modelos locais ou em provedores na nuvem.',
          },
          {
            type: 'plain-terms',
            text: 'Você escolhe um modelo, dá a um agente uma pasta de projeto e uma tarefa, e o Loors o deixa editar e testar enquanto você acompanha as mudanças, ou você desenha esses mesmos passos como um fluxo de trabalho e o executa de novo depois.',
          },
        ],
        items: [
          'Manutenção: a v0.3.2 saiu em 24 de dezembro de 2026, depois da v0.3.0 de 22 de dezembro, portanto não se aplica o aviso de projeto parado.',
          'Licença: FSL-1.1-MIT; cada versão vira MIT dois anos após o lançamento.',
          'Modelos: arquivos GGUF locais em um llama.cpp embutido, ou provedores de API na nuvem e locais; um modelo local por vez.',
          'Instalação: um script de uma linha no Linux e no macOS, um instalador no Windows.',
          'Autor: Ion Alfaro, citado no arquivo de licença; o site diz que o projeto tem um único mantenedor.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Esta análise se baseia no site oficial, na documentação, no README, na licença e na versão v0.3.2, consultados em 25 de dezembro de 2026. Não houve teste próprio, portanto confiabilidade e qualidade das respostas não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Loors',
        content: '**O Loors é software alfa com versões para Windows e macOS sem assinatura; espere avisos do sistema e confira o nível de permissão antes de deixar um agente alterar arquivos.**',
        items: [
          'O que a instalação rápida não mostra: segundo a [documentação](https://loors.dev/docs/), as versões para macOS e Windows não têm assinatura, o macOS é só para Apple Silicon e não foi testado em hardware real, e o Linux é só x86_64.',
          'Limite conhecido: o [site](https://loors.dev) diz que o servidor auto-hospedado não passou por auditoria de segurança e não deve ser exposto à internet; o site ainda mostra a versão 0.2, enquanto a última versão é a 0.3.2.',
          'Cuidado: agentes podem editar arquivos e executar comandos; o [manual](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md) lista quatro níveis de permissão, e o Turbo executa edições e comandos imediatamente.',
          'Alternativas: [OpenCode](/pt/power-local-llm/opencode-review), [n8n](/pt/power-local-llm/n8n-review), [Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review) ou [Langflow](/pt/power-local-llm/langflow-visual-ai-orchestration-review).',
          'O que esta página acrescenta: os limites das versões sem assinatura e dos testes em um só lugar, os termos da licença em palavras simples e o que não foi verificado em uma lista.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Loors.',
      },
      overview: {
        id: 'what-is-loors',
        title: 'O que é o Loors?',
        content: [
          '**O Loors é um app de desktop, uma ferramenta de linha de comando e um painel web auto-hospedado para criar agentes de IA que editam e testam seu trabalho e transformá-los em fluxos de trabalho repetíveis.** Segundo o [site oficial](https://loors.dev), o modo Agente lê, edita e testa um projeto enquanto você acompanha o diff do Git; o Workflow Studio desenha os passos como um grafo com laços, limites de tentativas, comandos de shell, juízes LLM e aprovação humana, e o Workflow Designer cria um grafo a partir de uma descrição em linguagem simples.',
          'O [README](https://github.com/IonAlfaro/loors) diz que o Loors executa modelos GGUF em um llama.cpp embutido (CUDA, Vulkan, Metal ou CPU) e pode iniciar fluxos por agenda, webhook, Telegram, Slack ou e-mail. O [arquivo de licença](https://github.com/IonAlfaro/loors/blob/main/LICENSE) cita Ion Alfaro como licenciante.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Loors se instala com um script de uma linha no Linux e no macOS ou com um instalador no Windows; as versões para Windows e macOS não têm assinatura.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Linux (x86_64) e macOS (Apple Silicon)',
            'Como obter': '[Script de instalação de uma linha](https://loors.dev), sem root, confere as somas de verificação da versão',
          },
          {
            'Opção': 'Windows 10 e 11 (x64)',
            'Como obter': '[Instalador (.exe)](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2), sem assinatura',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito; código disponível sob FSL-1.1-MIT',
          },
          {
            'Opção': 'Site',
            'Como obter': '[loors.dev](https://loors.dev)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/IonAlfaro/loors](https://github.com/IonAlfaro/loors), FSL-1.1-MIT',
          },
          {
            'Opção': 'Política de privacidade',
            'Como obter': 'Nenhuma página própria encontrada; a [documentação](https://loors.dev/docs/) traz uma breve nota de privacidade',
          },
        ],
        note: 'A versão v0.3.2 lista um instalador de Windows de cerca de 17 MB, um AppImage de Linux de cerca de 107 MB e um arquivo de app do macOS de cerca de 25 MB. O Linux também precisa de bubblewrap, libsecret, python3, util-linux e FUSE; o script informa o que falta.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**O Loors não exige placa de vídeo, mas os modelos locais rodam bem mais rápido com uma, e o Linux requer alguns pacotes do sistema.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Sistema operacional',
            'O que dizem as fontes': 'Linux x86_64, macOS em Apple Silicon, Windows 10 ou 11 (x64)',
          },
          {
            Item: 'GPU',
            'O que dizem as fontes': 'Opcional: o llama.cpp roda na CPU; CUDA, Vulkan ou Metal é bem mais rápido',
          },
          {
            Item: 'Memória',
            'O que dizem as fontes': 'Os modelos que você roda dependem da memória; não há um valor fixo',
          },
          {
            Item: 'Extras no Linux',
            'O que dizem as fontes': 'bubblewrap, libsecret, python3, util-linux e FUSE',
          },
          {
            Item: 'Internet',
            'O que dizem as fontes': 'Necessária para baixar modelos, provedores na nuvem e ferramentas web',
          },
          {
            Item: 'Modelos locais',
            'O que dizem as fontes': 'Um modelo local por vez',
          },
        ],
        note: 'As fontes não informam números de memória nem de disco; o necessário depende do arquivo GGUF escolhido.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Com um modelo local, a inferência fica no seu computador, segundo o site; provedores na nuvem e ferramentas que navegam ou chamam serviços recebem o que você enviar.** Baixar modelos exige conexão. Segundo o [manual](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md), segredos vão em variáveis de ambiente ou no cofre de credenciais do sistema, dados pessoais podem ser tokenizados, mascarados ou bloqueados antes de chegar aos modelos na nuvem, e o servidor auto-hospedado pressupõe uma rede interna confiável.',
          'O mesmo manual lista lacunas conhecidas do servidor, por exemplo que suas verificações de endereço não fixam o IP resolvido e que os tokens de atualização de serviços conectados ficam só na memória no Linux sem chaveiro.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São afirmações do projeto, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede do Loors e não encontrou nenhuma configuração de telemetria nas fontes lidas, o que não prova que ela não exista.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Desenvolvedores que querem um agente de programação supervisionado**, com diff ao vivo e níveis de permissão, e aceitam software alfa.',
          '**Pessoas que criam fluxos de trabalho de agentes repetíveis**, como laços que rodam até os testes passarem, e querem executá-los pelo terminal ou CI.',
          '**Usuários de modelos GGUF locais** que querem um app que configure o llama.cpp por eles e também chame provedores na nuvem.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Confiabilidade.** Segundo a documentação, os resultados dependem muito do modelo; a PromptQuorum não executou nenhuma tarefa.',
          '**Versões para Mac e Linux.** Segundo a documentação, o macOS não foi testado em hardware real; como o AppImage do Linux se comporta na sua distribuição não está confirmado.',
          '**Segurança do servidor.** Segundo o site, o servidor auto-hospedado não passou por auditoria de segurança; a PromptQuorum não o examinou.',
          '**Login com o plano do ChatGPT.** Segundo o [manual](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md), o Loors pode usar um plano ChatGPT Plus ou Pro por meio do «Sign in with ChatGPT» da OpenAI; limites e condições são os da OpenAI e não foram verificados aqui.',
          '**Versão no site.** O site e a documentação mostram a versão 0.2, enquanto a última versão é a 0.3.2; o README e o registro de mudanças são as fontes mais atuais.',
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
            App: '[OpenCode](/pt/power-local-llm/opencode-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / MIT',
            'Diferença principal': 'Agente de programação para o terminal',
          },
          {
            App: '[n8n](/pt/power-local-llm/n8n-review)',
            Plataformas: 'Web, Linux, Mac, Windows',
            'Preço / licença': 'Freemium / Sustainable Use License',
            'Diferença principal': 'Plataforma visual de automação de fluxos',
          },
          {
            App: '[Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            Plataformas: 'Web',
            'Preço / licença': 'Freemium / Apache-2.0',
            'Diferença principal': 'Construtor visual para fluxos RAG e de agentes',
          },
          {
            App: '[Langflow](/pt/power-local-llm/langflow-visual-ai-orchestration-review)',
            Plataformas: 'Web',
            'Preço / licença': 'Gratuito / MIT',
            'Diferença principal': 'Construtor visual para fluxos de agentes e RAG',
          },
        ],
        note: 'Compare a licença e as plataformas atuais na página de cada projeto antes de escolher; nenhum desses apps foi testado frente ao Loors.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Loors funciona com Ollama ou LM Studio?',
            a: 'Sim, o site cita ambos como provedores compatíveis, além de qualquer endpoint compatível com OpenAI ou Anthropic.',
          },
          {
            q: 'Posso rodar o Loors em CI ou sem o app de desktop?',
            a: 'Segundo o site, o mesmo comando loors executa fluxos sem interface pelo terminal, cron ou CI com códigos de saída limpos; o README também cita um comando serve para uma API HTTP.',
          },
          {
            q: 'Onde relato um problema?',
            a: 'O site aponta para um [formulário de issues do GitHub](https://github.com/IonAlfaro/loors/issues/new/choose) e um endereço de e-mail, e pede que não se enviem dados confidenciais.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O Loors é um projeto ativo e gratuito que reúne um agente de programação supervisionado, um construtor visual de fluxos e uma linha de comando sem interface em torno de modelos llama.cpp locais e provedores na nuvem, com níveis de permissão documentados e sandbox. Em contrapartida, é software alfa de um único mantenedor, as versões para Windows e macOS não têm assinatura, o macOS não foi testado em hardware real, o servidor não passou por auditoria de segurança e nenhuma afirmação de confiabilidade foi testada aqui. Serve para desenvolvedores que queiram experimentar agentes e fluxos supervisionados em trabalho não crítico; quem precisa de uma ferramenta assinada, auditada ou estável deve esperar ou olhar as alternativas.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Loors](https://loors.dev) e [documentação](https://loors.dev/docs/) — funções, comandos de instalação, limitações conhecidas e perguntas frequentes, consultados em 25 de dezembro de 2026.',
          '[Loors no GitHub](https://github.com/IonAlfaro/loors) — README, notas de instalação e segurança.',
          '[Arquivo de licença](https://github.com/IonAlfaro/loors/blob/main/LICENSE) — termos da FSL-1.1-MIT.',
          '[Versão v0.3.2](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2) e [registro de mudanças](https://github.com/IonAlfaro/loors/blob/main/docs/CHANGELOG.md) — data de lançamento e arquivos.',
          'Capítulos do manual: [modo Agente](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md), [modelos e provedores](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md) e [segurança e privacidade](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Análise do OpenCode](/pt/power-local-llm/opencode-review) — um agente de programação de código aberto para o terminal.',
          '[Análise do n8n](/pt/power-local-llm/n8n-review) — uma plataforma visual de automação de fluxos.',
          '[Análise do Flowise](/pt/power-local-llm/flowise-ai-visual-workflow-builder-review) — um construtor visual para fluxos RAG e de agentes.',
          '[Análise do Langflow](/pt/power-local-llm/langflow-visual-ai-orchestration-review) — um construtor visual para fluxos de agentes.',
          '[LLMs locais para desenvolvimento: comparativo](/pt/power-local-llm/local-llm-code-development-compared) — o comparativo da categoria de ferramentas e agentes de programação.',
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
    title: 'مراجعة Loors: ما يجب التحقق منه قبل تثبيت هذه النسخة التجريبية',
    seoTitle: 'قبل تثبيت Loors: نسخ غير موقعة وmacOS دون اختبار',
    intro: 'Loors 0.3.2 تطبيق سطح مكتب وأداة سطر أوامر ولوحة ويب مستضافة ذاتيًا من Ion Alfaro لبناء وكلاء ذكاء اصطناعي وسير عمل مرئية تشغّل نماذج GGUF محلية عبر llama.cpp أو تتصل بمزوّدين سحابيين. تستند هذه المراجعة إلى [الموقع الرسمي](https://loors.dev) و[مستودع GitHub](https://github.com/IonAlfaro/loors) والإصدار v0.3.2 كما قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum أداة Loors ولم تختبرها.',
    metaDescription: 'Loors في مرحلة ألفا: نسختا Windows وmacOS غير موقّعتين، وmacOS لم يُختبر على أجهزة حقيقية، والترخيص مفتوح المصدر جزئيًا (FSL-1.1-MIT).',
    twitterDescription: 'Loors في مرحلة ألفا: نسختا Windows وmacOS غير موقّعتين، وmacOS لم يُختبر على أجهزة حقيقية، والترخيص مفتوح المصدر جزئيًا (FSL-1.1-MIT).',
    audience: 'المطورون والهواة الذين يريدون معرفة ما يحتاجه Loors وكيف يُثبَّت وماذا تعني حالة ألفا والنسخ غير الموقعة عمليًا وأي ادعاءات لم تؤكدها المصادر.',
    readTime: 'قراءة في 6 دقائق',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Loors',
    targetKeywords: [
      'مراجعة loors',
      'وكيل ذكاء اصطناعي loors',
      'loors workflow studio',
      'loors مقابل opencode',
      'وكيل ذكاء اصطناعي محلي llama.cpp',
      'ion alfaro loors',
      'loors غير موقع',
    ],
    current_models_mentioned: [
      'GGUF models',
      'OpenAI',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Loors (الإصدار 0.3.2، صدر في 24 ديسمبر 2026) تطبيق سطح مكتب وأداة سطر أوامر مجانيان ومتاحا المصدر (source-available) لبناء وكلاء ذكاء اصطناعي وسير عمل مرئية على نماذج محلية أو سحابية.** **يصفه صانعه بأنه برنامج ألفا، ونسختا Windows وmacOS غير موقّعتين، ولم يُختبر macOS على أجهزة حقيقية؛ تعامل معه كتجربة لا كأداة للعمل الحرج.**',
    quickAnswerTop: {
      ar: {
        question: 'ماذا يجب أن أعرف قبل تثبيت Loors؟',
        answer: 'يصنّف صانع Loors الأداة كنسخة ألفا، ويقول إن نسختي Windows وmacOS غير موقّعتين فقد يحذّرك نظامك، وإن macOS لم يُختبر على أجهزة حقيقية. وبحسب التوثيق، يسأل وضع الوكيل قبل كل تعديل أو أمر افتراضيًا، وتعمل الأوامر داخل صندوق حماية على Linux وmacOS.',
        bullets: [
          'يعمل على Linux (x86_64) وmacOS (Apple Silicon) وWindows 10 أو 11 (x64).',
          'مجاني الاستخدام؛ متاح المصدر بترخيص FSL-1.1-MIT الذي يمنع الاستخدام المنافس.',
          'يشغّل نماذج GGUF محلية عبر llama.cpp أو يتصل بمزوّدين مثل OpenAI وAnthropic وOllama.',
          'مشرف واحد، والخادم المستضاف ذاتيًا لم يخضع لتدقيق أمني بحسب الموقع.',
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
        label: 'قبل تثبيت Loors',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Loors؟',
        anchor: 'what-is-loors',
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
            text: 'Loors تطبيق سطح مكتب وأداة سطر أوامر متاحا المصدر لبناء وكلاء ذكاء اصطناعي وسير عمل قابلة للتكرار تعمل على نماذج محلية أو مزوّدين سحابيين.',
          },
          {
            type: 'plain-terms',
            text: 'تختار نموذجًا وتعطي الوكيل مجلد مشروع ومهمة، فيتيح لك Loors أن يعدّل ويختبر بينما تراقب التغييرات، أو ترسم الخطوات نفسها كسير عمل وتشغّلها لاحقًا.',
          },
        ],
        items: [
          'الصيانة: صدر v0.3.2 في 24 ديسمبر 2026 بعد v0.3.0 في 22 ديسمبر، لذا لا ينطبق تحذير المشروع المتوقف.',
          'الترخيص: FSL-1.1-MIT؛ يتحول كل إصدار إلى MIT بعد سنتين من صدوره.',
          'النماذج: ملفات GGUF محلية على llama.cpp مدمج، أو مزوّدو واجهات سحابية ومحلية؛ نموذج محلي واحد في كل مرة.',
          'التثبيت: سكربت من سطر واحد على Linux وmacOS، وبرنامج تثبيت على Windows.',
          'الصانع: Ion Alfaro المذكور في ملف الترخيص؛ ويقول الموقع إن للمشروع مشرفًا واحدًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تستند هذه المراجعة إلى الموقع الرسمي والتوثيق وملف README والترخيص والإصدار v0.3.2 كما قُرئت في 25 ديسمبر 2026. لم تُجرَ تجربة عملية، لذا لا يُقيَّم الاعتمادية ولا جودة الإجابات.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Loors',
        content: '**Loors برنامج ألفا بنسختين غير موقّعتين لـ Windows وmacOS؛ توقّع تحذيرات من النظام وتحقق من مستوى الأذونات قبل السماح لوكيل بتعديل الملفات.**',
        items: [
          'ما لا يظهره التثبيت السريع: بحسب [التوثيق](https://loors.dev/docs/)، نسختا macOS وWindows غير موقّعتين، وmacOS لـ Apple Silicon فقط ولم يُختبر على أجهزة حقيقية، وLinux بمعمارية x86_64 فقط.',
          'حد معروف: يقول [الموقع](https://loors.dev) إن الخادم المستضاف ذاتيًا لم يخضع لتدقيق أمني ولا يجب كشفه على الإنترنت؛ ما زال الموقع يعرض الإصدار 0.2 بينما أحدث إصدار هو 0.3.2.',
          'احذر: يمكن للوكلاء تعديل الملفات وتشغيل الأوامر؛ يسرد [الدليل](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md) أربعة مستويات أذونات، ويُنفّذ Turbo التعديلات والأوامر فورًا.',
          'البدائل: [OpenCode](/ar/power-local-llm/opencode-review) أو [n8n](/ar/power-local-llm/n8n-review) أو [Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review) أو [Langflow](/ar/power-local-llm/langflow-visual-ai-orchestration-review).',
          'ما تضيفه هذه الصفحة: حدود النسخ غير الموقعة وغياب الاختبار في مكان واحد، وشروط الترخيص بكلمات بسيطة، وما لم يُتحقق منه في قائمة.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum أداة Loors ولم تختبرها.',
      },
      overview: {
        id: 'what-is-loors',
        title: 'ما هو Loors؟',
        content: [
          '**Loors تطبيق سطح مكتب وأداة سطر أوامر ولوحة ويب مستضافة ذاتيًا لبناء وكلاء ذكاء اصطناعي يعدّلون عملك ويختبرونه، وتحويلهم إلى سير عمل قابلة للتكرار.** بحسب [الموقع الرسمي](https://loors.dev)، يقرأ وضع الوكيل المشروع ويعدّله ويختبره بينما ترى فروقات Git؛ ويرسم Workflow Studio الخطوات كرسم بياني مع حلقات وحدود لإعادة المحاولة وأوامر shell وقضاة LLM وموافقة بشرية، وينشئ Workflow Designer رسمًا بيانيًا من وصف بلغة بسيطة.',
          'يقول [README](https://github.com/IonAlfaro/loors) إن Loors يشغّل نماذج GGUF على llama.cpp مدمج (CUDA أو Vulkan أو Metal أو المعالج) ويمكنه بدء سير العمل من جدول زمني أو Webhook أو Telegram أو Slack أو البريد. ويسمّي [ملف الترخيص](https://github.com/IonAlfaro/loors/blob/main/LICENSE) Ion Alfaro مانحًا للترخيص.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Loors بسكربت من سطر واحد على Linux وmacOS أو ببرنامج تثبيت على Windows؛ نسختا Windows وmacOS غير موقّعتين.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Linux (x86_64) وmacOS (Apple Silicon)',
            'طريقة الحصول عليه': '[سكربت تثبيت من سطر واحد](https://loors.dev)، بلا صلاحيات root، ويتحقق من المجاميع الاختبارية للإصدار',
          },
          {
            'الخيار': 'Windows 10 و11 (x64)',
            'طريقة الحصول عليه': '[برنامج التثبيت (.exe)](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2)، غير موقّع',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول عليه': 'مجاني؛ متاح المصدر بترخيص FSL-1.1-MIT',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[loors.dev](https://loors.dev)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[github.com/IonAlfaro/loors](https://github.com/IonAlfaro/loors)، FSL-1.1-MIT',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': 'لم نجد صفحة مستقلة؛ يتضمن [التوثيق](https://loors.dev/docs/) ملاحظة خصوصية قصيرة',
          },
        ],
        note: 'يسرد الإصدار v0.3.2 برنامج تثبيت لـ Windows بحجم نحو 17 ميغابايت وAppImage لـ Linux بنحو 107 ميغابايت وأرشيف تطبيق macOS بنحو 25 ميغابايت. ويحتاج Linux أيضًا إلى bubblewrap وlibsecret وpython3 وutil-linux وFUSE؛ ويخبرك السكربت بما ينقص.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**لا يشترط Loors بطاقة رسوميات، لكن النماذج المحلية أسرع بكثير معها، ويحتاج Linux إلى بعض حزم النظام.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'Linux x86_64 وmacOS على Apple Silicon وWindows 10 أو 11 (x64)',
          },
          {
            'البند': 'وحدة الرسوميات',
            'ما تقوله المصادر': 'اختيارية: يعمل llama.cpp على المعالج؛ وCUDA أو Vulkan أو Metal أسرع بكثير',
          },
          {
            'البند': 'الذاكرة',
            'ما تقوله المصادر': 'النماذج التي يمكنك تشغيلها تعتمد على الذاكرة؛ لا يُذكر رقم ثابت',
          },
          {
            'البند': 'إضافات Linux',
            'ما تقوله المصادر': 'bubblewrap وlibsecret وpython3 وutil-linux وFUSE',
          },
          {
            'البند': 'الإنترنت',
            'ما تقوله المصادر': 'مطلوب لتنزيل النماذج وللمزوّدين السحابيين وأدوات الويب',
          },
          {
            'البند': 'النماذج المحلية',
            'ما تقوله المصادر': 'نموذج محلي واحد في كل مرة',
          },
        ],
        note: 'لا تذكر المصادر أرقامًا للذاكرة أو القرص؛ فالمطلوب يعتمد على ملف GGUF الذي تختاره.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**مع نموذج محلي يبقى الاستدلال على جهازك بحسب الموقع؛ أما المزوّدون السحابيون والأدوات التي تتصفح أو تستدعي خدمات فتتلقى ما ترسله إليها.** يحتاج تنزيل النماذج إلى اتصال. بحسب [الدليل](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md)، تُحفظ الأسرار في متغيرات البيئة أو مخزن بيانات الاعتماد في النظام، ويمكن ترميز البيانات الشخصية أو إخفاؤها أو حجبها قبل وصولها إلى النماذج السحابية، ويفترض الخادم المستضاف ذاتيًا شبكة داخلية موثوقة.',
          'ويسرد الدليل نفسه ثغرات معروفة في الخادم، منها أن فحوص العناوين لا تثبّت عنوان IP بعد حله، وأن رموز التحديث للخدمات المتصلة تبقى في الذاكرة فقط على Linux بلا حلقة مفاتيح.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه ادعاءات من المشروع لا نتائج تدقيق. لم تفحص PromptQuorum حركة شبكة Loors ولم تجد إعداد قياس عن بُعد في المصادر المقروءة، وهذا لا يثبت عدم وجوده.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المطورون الذين يريدون وكيل برمجة تحت الإشراف**، مع فروقات مباشرة ومستويات أذونات، ويقبلون برنامج ألفا.',
          '**من يبنون سير عمل وكلاء قابلة للتكرار**، مثل حلقات تعمل حتى تنجح الاختبارات، ويريدون تشغيلها من الطرفية أو CI.',
          '**مستخدمو نماذج GGUF المحلية** الذين يريدون تطبيقًا يعدّ llama.cpp عنهم ويستطيع أيضًا استدعاء مزوّدين سحابيين.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الاعتمادية.** بحسب التوثيق، تعتمد النتائج كثيرًا على النموذج؛ ولم تشغّل PromptQuorum أي مهمة.',
          '**نسخ Mac وLinux.** بحسب التوثيق، لم يُختبر macOS على أجهزة حقيقية؛ وسلوك AppImage على توزيعتك غير مؤكد.',
          '**أمان الخادم.** بحسب الموقع، لم يخضع الخادم المستضاف ذاتيًا لتدقيق أمني؛ ولم تفحصه PromptQuorum.',
          '**تسجيل الدخول بخطة ChatGPT.** بحسب [الدليل](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md)، يمكن لـ Loors استخدام خطة ChatGPT Plus أو Pro عبر «Sign in with ChatGPT» من OpenAI؛ والحدود والشروط هي شروط OpenAI ولم تُراجَع هنا.',
          '**الإصدار المعروض في الموقع.** يعرض الموقع والتوثيق الإصدار 0.2 بينما أحدث إصدار هو 0.3.2؛ وREADME وسجل التغييرات هما المصدران الأحدث.',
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
            'التطبيق': '[OpenCode](/ar/power-local-llm/opencode-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الترخيص': 'مجاني جزئيًا / MIT',
            'الفرق الرئيسي': 'وكيل برمجة للطرفية',
          },
          {
            'التطبيق': '[n8n](/ar/power-local-llm/n8n-review)',
            'المنصات': 'ويب وLinux وMac وWindows',
            'السعر / الترخيص': 'مجاني جزئيًا / Sustainable Use License',
            'الفرق الرئيسي': 'منصة مرئية لأتمتة سير العمل',
          },
          {
            'التطبيق': '[Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            'المنصات': 'ويب',
            'السعر / الترخيص': 'مجاني جزئيًا / Apache-2.0',
            'الفرق الرئيسي': 'منشئ مرئي لتدفقات RAG والوكلاء',
          },
          {
            'التطبيق': '[Langflow](/ar/power-local-llm/langflow-visual-ai-orchestration-review)',
            'المنصات': 'ويب',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الرئيسي': 'منشئ مرئي لسير عمل الوكلاء وRAG',
          },
        ],
        note: 'قارن الترخيص والمنصات الحالية في صفحة كل مشروع قبل الاختيار؛ لم يُختبر أي من هذه التطبيقات مقابل Loors.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Loors مع Ollama أو LM Studio؟',
            a: 'نعم، يذكر الموقع كليهما كمزوّدين مدعومين، إضافةً إلى أي نقطة وصول متوافقة مع OpenAI أو Anthropic.',
          },
          {
            q: 'هل يمكنني تشغيل Loors في CI أو دون تطبيق سطح المكتب؟',
            a: 'بحسب الموقع، ينفّذ الأمر loors نفسه سير العمل دون واجهة من الطرفية أو cron أو CI مع رموز خروج واضحة؛ ويذكر README أيضًا أمر serve لواجهة HTTP.',
          },
          {
            q: 'أين أبلّغ عن مشكلة؟',
            a: 'يربط الموقع بـ[نموذج بلاغات على GitHub](https://github.com/IonAlfaro/loors/issues/new/choose) وعنوان بريد إلكتروني، ويطلب عدم إرسال بيانات سرية.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Loors مشروع نشط ومجاني يجمع وكيل برمجة تحت الإشراف ومنشئ سير عمل مرئيًا وسطر أوامر دون واجهة حول نماذج llama.cpp المحلية والمزوّدين السحابيين، مع مستويات أذونات وصندوق حماية موثّقة. في المقابل هو برنامج ألفا بمشرف واحد، ونسختا Windows وmacOS غير موقّعتين، ولم يُختبر macOS على أجهزة حقيقية، ولم يخضع الخادم لتدقيق أمني، ولم يُختبر هنا أي ادعاء عن الاعتمادية. يناسب المطورين الذين يريدون تجربة وكلاء وسير عمل تحت الإشراف في أعمال غير حرجة؛ ومن يحتاج أداة موقّعة أو مدققة أو مستقرة فعليه الانتظار أو النظر في البدائل.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Loors](https://loors.dev) و[التوثيق](https://loors.dev/docs/) — الميزات وأوامر التثبيت والقيود المعروفة والأسئلة الشائعة، قُرئت في 25 ديسمبر 2026.',
          '[Loors على GitHub](https://github.com/IonAlfaro/loors) — README وملاحظات التثبيت والأمان.',
          '[ملف الترخيص](https://github.com/IonAlfaro/loors/blob/main/LICENSE) — شروط FSL-1.1-MIT.',
          '[الإصدار v0.3.2](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2) و[سجل التغييرات](https://github.com/IonAlfaro/loors/blob/main/docs/CHANGELOG.md) — تاريخ الصدور والملفات.',
          'فصول الدليل: [وضع الوكيل](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md) و[النماذج والمزوّدون](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md) و[الأمان والخصوصية](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة OpenCode](/ar/power-local-llm/opencode-review) — وكيل برمجة مفتوح المصدر للطرفية.',
          '[مراجعة n8n](/ar/power-local-llm/n8n-review) — منصة مرئية لأتمتة سير العمل.',
          '[مراجعة Flowise](/ar/power-local-llm/flowise-ai-visual-workflow-builder-review) — منشئ مرئي لتدفقات RAG والوكلاء.',
          '[مراجعة Langflow](/ar/power-local-llm/langflow-visual-ai-orchestration-review) — منشئ مرئي لسير عمل الوكلاء.',
          '[مقارنة النماذج المحلية لتطوير البرمجيات](/ar/power-local-llm/local-llm-code-development-compared) — مقارنة فئة أدوات البرمجة والوكلاء.',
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
    title: 'Loors 评测：安装这个 Alpha 版本之前要先确认什么',
    seoTitle: '安装 Loors 之前：未签名构建，macOS 未经实机测试',
    intro: 'Loors 0.3.2 是 Ion Alfaro 开发的桌面应用、命令行工具和自托管网页面板，用来构建 AI 智能体和可视化工作流，既可通过 llama.cpp 运行本地 GGUF 模型，也可连接云端服务商。本评测依据[官方网站](https://loors.dev)、[GitHub 仓库](https://github.com/IonAlfaro/loors)和 v0.3.2 版本，阅读日期为 2026 年 12 月 25 日；PromptQuorum 没有安装或实测 Loors。',
    metaDescription: 'Loors 处于 Alpha 阶段：Windows 和 macOS 构建未签名，macOS 未经实机测试，许可证为源码可见的 FSL-1.1-MIT。安装前先看这几点。',
    twitterDescription: 'Loors 处于 Alpha 阶段：Windows 和 macOS 构建未签名，macOS 未经实机测试，许可证为源码可见的 FSL-1.1-MIT。安装前先看这几点。',
    audience: '想了解 Loors 需要什么、如何安装、Alpha 状态和未签名构建在实际中意味着什么，以及哪些说法来源并未证实的开发者和爱好者。',
    readTime: '阅读约 6 分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Loors 评测',
    targetKeywords: [
      'loors 评测',
      'loors ai 智能体',
      'loors workflow studio',
      'loors 对比 opencode',
      '本地 ai 智能体 llama.cpp',
      'ion alfaro loors',
      'loors 未签名',
    ],
    current_models_mentioned: [
      'GGUF models',
      'OpenAI',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Loors（版本 0.3.2，2026 年 12 月 24 日发布）是一款免费、源码可见（source-available）的桌面应用和命令行工具，用于在本地或云端模型上构建 AI 智能体和可视化工作流。** **开发者称其为 Alpha 软件，Windows 和 macOS 构建未签名，macOS 也没有在真实硬件上测试过；请把它当作实验，而不是用于关键工作的工具。**',
    quickAnswerTop: {
      zh: {
        question: '安装 Loors 之前我应该知道什么？',
        answer: '开发者把 Loors 标为 Alpha，称其 Windows 和 macOS 构建未签名，因此系统可能发出警告，并称 macOS 未在真实硬件上测试。文档称，智能体模式默认在每次编辑或执行命令前先询问，命令在 Linux 和 macOS 上于沙箱中运行。',
        bullets: [
          '可在 Linux（x86_64）、macOS（Apple Silicon）和 Windows 10 或 11（x64）上运行。',
          '可免费使用；源码可见，采用禁止竞争性使用的 FSL-1.1-MIT。',
          '通过 llama.cpp 运行本地 GGUF 模型，或连接 OpenAI、Anthropic、Ollama 等服务商。',
          '仅一名维护者，据网站称自托管服务器没有经过安全审计。',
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
        label: '安装 Loors 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Loors 是什么？',
        anchor: 'what-is-loors',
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
            text: 'Loors 是一款源码可见的桌面应用和命令行工具，用于构建在本地模型或云端服务商上运行的 AI 智能体和可重复的工作流。',
          },
          {
            type: 'plain-terms',
            text: '你选择一个模型，给智能体一个项目文件夹和一项任务，Loors 让它在你查看改动的同时编辑和测试；你也可以把相同的步骤画成工作流，之后再次运行。',
          },
        ],
        items: [
          '维护：v0.3.2 于 2026 年 12 月 24 日发布，此前 v0.3.0 发布于 12 月 22 日，因此不适用停更警告。',
          '许可证：FSL-1.1-MIT；每个版本在发布两年后转为 MIT。',
          '模型：内置 llama.cpp 上的本地 GGUF 文件，或云端和本地 API 服务商；一次只能运行一个本地模型。',
          '安装：Linux 和 macOS 用一行脚本，Windows 用安装程序。',
          '开发者：许可证文件署名 Ion Alfaro；网站称项目只有一名维护者。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本评测依据官方网站、文档、README、许可证和 v0.3.2 版本，阅读日期为 2026 年 12 月 25 日。我们没有亲自测试，因此不评估可靠性和回答质量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Loors 之前',
        content: '**Loors 是 Alpha 软件，Windows 和 macOS 构建未签名；请预期系统警告，并在让智能体修改文件之前先检查权限级别。**',
        items: [
          '快速安装看不到的内容：据[文档](https://loors.dev/docs/)，macOS 和 Windows 构建未签名，macOS 仅支持 Apple Silicon 且未在真实硬件上测试，Linux 仅支持 x86_64。',
          '已知限制：据[网站](https://loors.dev)，自托管服务器没有经过安全审计，不应暴露到互联网；网站仍显示版本 0.2，而最新版本是 0.3.2。',
          '注意：智能体可以编辑文件并执行命令；[手册](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md)列出四个权限级别，Turbo 会立即执行编辑和命令。',
          '替代方案：[OpenCode](/zh/power-local-llm/opencode-review)、[n8n](/zh/power-local-llm/n8n-review)、[Flowise](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review)或[Langflow](/zh/power-local-llm/langflow-visual-ai-orchestration-review)。',
          '本页补充的内容：把未签名构建和未测试的范围集中在一处，用通俗的话说明许可证条款，并把未核实的事项列成清单。',
        ],
        note: '阅读日期为 2026 年 12 月 25 日；PromptQuorum 没有安装或实测 Loors。',
      },
      overview: {
        id: 'what-is-loors',
        title: 'Loors 是什么？',
        content: [
          '**Loors 是桌面应用、命令行工具和自托管网页面板，用来构建能编辑并测试你的工作的 AI 智能体，并把它们变成可重复的工作流。** 据[官方网站](https://loors.dev)，智能体模式会读取、编辑并测试项目，同时让你查看 Git 差异；Workflow Studio 把步骤画成带循环、重试上限、Shell 命令、LLM 评审和人工审批的图，Workflow Designer 则能根据一段通俗描述生成图。',
          '据 [README](https://github.com/IonAlfaro/loors)，Loors 在内置的 llama.cpp 上运行 GGUF 模型（CUDA、Vulkan、Metal 或 CPU），并可通过定时、Webhook、Telegram、Slack 或邮件触发工作流。[许可证文件](https://github.com/IonAlfaro/loors/blob/main/LICENSE)署名 Ion Alfaro 为许可方。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Loors 在 Linux 和 macOS 上用一行脚本安装，在 Windows 上用安装程序；Windows 和 macOS 构建未签名。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Linux（x86_64）和 macOS（Apple Silicon）',
            '获取方式': '[一行安装脚本](https://loors.dev)，无需 root，会校验发布版本的校验和',
          },
          {
            '选项': 'Windows 10 和 11（x64）',
            '获取方式': '[安装程序（.exe）](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2)，未签名',
          },
          {
            '选项': '价格',
            '获取方式': '免费；源码可见，采用 FSL-1.1-MIT',
          },
          {
            '选项': '网站',
            '获取方式': '[loors.dev](https://loors.dev)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/IonAlfaro/loors](https://github.com/IonAlfaro/loors)，FSL-1.1-MIT',
          },
          {
            '选项': '隐私政策',
            '获取方式': '未找到单独页面；[文档](https://loors.dev/docs/)中有一段简短的隐私说明',
          },
        ],
        note: 'v0.3.2 版本列出约 17 MB 的 Windows 安装程序、约 107 MB 的 Linux AppImage 和约 25 MB 的 macOS 应用压缩包。Linux 还需要 bubblewrap、libsecret、python3、util-linux 和 FUSE；缺少什么，脚本会提示。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**Loors 不要求显卡，但本地模型有显卡时快得多，Linux 还需要一些系统软件包。**',
        ],
        columns: [
          '项目',
          '来源的说法',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源的说法': 'Linux x86_64、Apple Silicon 上的 macOS、Windows 10 或 11（x64）',
          },
          {
            '项目': 'GPU',
            '来源的说法': '可选：llama.cpp 可在 CPU 上运行；CUDA、Vulkan 或 Metal 快得多',
          },
          {
            '项目': '内存',
            '来源的说法': '能运行的模型取决于内存；未给出固定数值',
          },
          {
            '项目': 'Linux 额外依赖',
            '来源的说法': 'bubblewrap、libsecret、python3、util-linux 和 FUSE',
          },
          {
            '项目': '互联网',
            '来源的说法': '下载模型、使用云端服务商和网页工具时需要',
          },
          {
            '项目': '本地模型',
            '来源的说法': '一次一个本地模型',
          },
        ],
        note: '来源没有给出内存或磁盘数值；所需大小取决于你选择的 GGUF 文件。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据网站称，使用本地模型时推理留在你的机器上；云端服务商以及会浏览网页或调用服务的工具，会收到你发给它们的内容。** 下载模型需要联网。据[手册](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md)，机密信息应放在环境变量或系统凭据库中，个人数据在到达云端模型之前可以被令牌化、遮盖或拦截，自托管服务器假定处于可信的内部网络。',
          '同一份手册列出了服务器的已知缺口，例如其地址检查没有固定解析后的 IP，以及在没有密钥环的 Linux 上，已连接服务的刷新令牌只保存在内存中。',
        ],
        callouts: [
          {
            type: 'note',
            text: '这些是项目方的说法，不是审计结果。PromptQuorum 没有检查 Loors 的网络流量，在阅读的来源中也没有找到遥测设置，但这并不证明不存在。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**想要受监督的编程智能体的开发者**，有实时差异和权限级别，并能接受 Alpha 软件。',
          '**构建可重复智能体工作流的人**，例如循环运行直到测试通过，并希望在终端或 CI 中运行。',
          '**使用本地 GGUF 模型的用户**，想要一个替自己配置 llama.cpp 并且也能调用云端服务商的应用。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**可靠性。** 据文档，结果在很大程度上取决于模型；PromptQuorum 没有运行任何任务。',
          '**Mac 和 Linux 构建。** 据文档，macOS 未在真实硬件上测试；Linux AppImage 在你的发行版上表现如何尚未确认。',
          '**服务器安全。** 据网站，自托管服务器没有经过安全审计；PromptQuorum 没有检查它。',
          '**使用 ChatGPT 订阅登录。** 据[手册](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md)，Loors 可通过 OpenAI 的“Sign in with ChatGPT”使用 ChatGPT Plus 或 Pro 订阅；额度和条款以 OpenAI 为准，此处未核实。',
          '**网站上的版本号。** 网站和文档显示版本 0.2，而最新版本是 0.3.2；README 和更新日志是更新的来源。',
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
            '应用': '[OpenCode](/zh/power-local-llm/opencode-review)',
            '平台': 'Mac、Windows、Linux',
            '价格 / 许可证': '免费增值 / MIT',
            '主要区别': '终端编程智能体',
          },
          {
            '应用': '[n8n](/zh/power-local-llm/n8n-review)',
            '平台': 'Web、Linux、Mac、Windows',
            '价格 / 许可证': '免费增值 / Sustainable Use License',
            '主要区别': '可视化工作流自动化平台',
          },
          {
            '应用': '[Flowise](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            '平台': 'Web',
            '价格 / 许可证': '免费增值 / Apache-2.0',
            '主要区别': 'RAG 与智能体可视化构建器',
          },
          {
            '应用': '[Langflow](/zh/power-local-llm/langflow-visual-ai-orchestration-review)',
            '平台': 'Web',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '智能体与 RAG 可视化构建器',
          },
        ],
        note: '选择前请在各项目页面核对当前的许可证和平台；这些应用都没有与 Loors 对比测试过。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Loors 能配合 Ollama 或 LM Studio 使用吗？',
            a: '可以，网站把两者都列为支持的服务商，另外还支持任何兼容 OpenAI 或 Anthropic 的端点。',
          },
          {
            q: '我能在 CI 中或不用桌面应用运行 Loors 吗？',
            a: '据网站，同一个 loors 命令可在终端、cron 或 CI 中无界面运行工作流，并返回清晰的退出码；README 还提到用于 HTTP API 的 serve 命令。',
          },
          {
            q: '在哪里报告问题？',
            a: '网站链接了一个 [GitHub 问题表单](https://github.com/IonAlfaro/loors/issues/new/choose)和一个邮箱地址，并请求不要发送机密数据。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Loors 是一个活跃且免费的项目，把受监督的编程智能体、可视化工作流构建器和无界面命令行整合在本地 llama.cpp 模型和云端服务商周围，并记录了权限级别和沙箱。另一方面，它是只有一名维护者的 Alpha 软件，Windows 和 macOS 构建未签名，macOS 未经实机测试，服务器没有经过安全审计，其可靠性方面的说法在这里也没有经过测试。它适合想在非关键工作中尝试受监督智能体和工作流的开发者；需要已签名、经过审计或稳定工具的人应当等待，或者看看替代方案。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[Loors 网站](https://loors.dev)和[文档](https://loors.dev/docs/)：功能、安装命令、已知限制和常见问题，阅读日期为 2026 年 12 月 25 日。',
          '[GitHub 上的 Loors](https://github.com/IonAlfaro/loors)：README、安装和安全说明。',
          '[许可证文件](https://github.com/IonAlfaro/loors/blob/main/LICENSE)：FSL-1.1-MIT 的条款。',
          '[v0.3.2 版本](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2)和[更新日志](https://github.com/IonAlfaro/loors/blob/main/docs/CHANGELOG.md)：发布日期和文件。',
          '手册章节：[智能体模式](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md)、[模型与服务商](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md)、[安全与隐私](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[OpenCode 评测](/zh/power-local-llm/opencode-review) — 面向终端的开源编程智能体。',
          '[n8n 评测](/zh/power-local-llm/n8n-review) — 可视化工作流自动化平台。',
          '[Flowise 评测](/zh/power-local-llm/flowise-ai-visual-workflow-builder-review) — RAG 与智能体可视化构建器。',
          '[Langflow 评测](/zh/power-local-llm/langflow-visual-ai-orchestration-review) — 智能体工作流可视化构建器。',
          '[用于软件开发的本地大模型对比](/zh/power-local-llm/local-llm-code-development-compared) — 编程工具与智能体类别的对比。',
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
    title: 'Loors 리뷰: 이 알파 버전을 설치하기 전에 확인할 것',
    seoTitle: 'Loors 설치 전 확인: 서명 없음, macOS 미검증',
    intro: 'Loors 0.3.2는 Ion Alfaro가 만든 데스크톱 앱, 명령줄 도구, 자체 호스팅 웹 패널로, llama.cpp로 로컬 GGUF 모델을 실행하거나 클라우드 제공업체에 연결하는 AI 에이전트와 시각적 워크플로를 만듭니다. 이 리뷰는 [공식 사이트](https://loors.dev), [GitHub 저장소](https://github.com/IonAlfaro/loors), v0.3.2 릴리스를 2026년 12월 25일에 확인한 내용을 바탕으로 하며, PromptQuorum은 Loors를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Loors는 알파 단계입니다. Windows와 macOS 빌드는 서명이 없고 macOS는 실제 하드웨어에서 검증되지 않았으며 라이선스는 소스 공개형 FSL-1.1-MIT입니다.',
    twitterDescription: 'Loors는 알파 단계입니다. Windows와 macOS 빌드는 서명이 없고 macOS는 실제 하드웨어에서 검증되지 않았으며 라이선스는 소스 공개형 FSL-1.1-MIT입니다.',
    audience: 'Loors에 무엇이 필요한지, 어떻게 설치하는지, 알파 상태와 서명 없는 빌드가 실제로 무엇을 뜻하는지, 출처가 확인하지 않은 주장이 무엇인지 알고 싶은 개발자와 애호가.',
    readTime: '읽는 시간 약 6분',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Loors 리뷰',
    targetKeywords: [
      'loors 리뷰',
      'loors ai 에이전트',
      'loors workflow studio',
      'loors opencode 비교',
      '로컬 ai 에이전트 llama.cpp',
      'ion alfaro loors',
      'loors 서명 없음',
    ],
    current_models_mentioned: [
      'GGUF models',
      'OpenAI',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
      'CPU',
    ],
    leadAnswerBlock: '**Loors(버전 0.3.2, 2026년 12월 24일 출시)는 로컬 또는 클라우드 모델로 AI 에이전트와 시각적 워크플로를 만드는 무료 소스 공개형(source-available) 데스크톱 앱이자 명령줄 도구입니다.** **개발자는 알파 소프트웨어라고 하며, Windows와 macOS 빌드는 서명이 없고 macOS는 실제 하드웨어에서 테스트되지 않았습니다. 중요한 작업용 도구가 아니라 실험으로 다루세요.**',
    quickAnswerTop: {
      ko: {
        question: 'Loors를 설치하기 전에 무엇을 알아야 하나요?',
        answer: '개발자는 Loors를 알파로 표시하고, Windows와 macOS 빌드에 서명이 없어 시스템이 경고할 수 있으며, macOS는 실제 하드웨어에서 테스트되지 않았다고 말합니다. 문서에 따르면 에이전트 모드는 기본적으로 모든 편집이나 명령 전에 묻고, 명령은 Linux와 macOS에서 샌드박스 안에서 실행됩니다.',
        bullets: [
          'Linux(x86_64), macOS(Apple Silicon), Windows 10 또는 11(x64)에서 실행됩니다.',
          '무료로 사용할 수 있으며 경쟁적 사용을 금지하는 FSL-1.1-MIT 소스 공개형입니다.',
          'llama.cpp로 로컬 GGUF 모델을 실행하거나 OpenAI, Anthropic, Ollama 같은 제공업체에 연결합니다.',
          '유지관리자는 한 명이며 사이트에 따르면 자체 호스팅 서버는 보안 감사를 받지 않았습니다.',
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
        label: 'Loors 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Loors란?',
        anchor: 'what-is-loors',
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
            text: 'Loors는 로컬 모델이나 클라우드 제공업체에서 실행되는 AI 에이전트와 반복 가능한 워크플로를 만드는 소스 공개형 데스크톱 앱이자 명령줄 도구입니다.',
          },
          {
            type: 'plain-terms',
            text: '모델을 고르고 에이전트에 프로젝트 폴더와 작업을 주면, 변경 사항을 지켜보는 동안 Loors가 편집하고 테스트하게 해 줍니다. 같은 단계를 워크플로로 그려 두었다가 나중에 다시 실행할 수도 있습니다.',
          },
        ],
        items: [
          '유지관리: v0.3.2는 2026년 12월 24일에 나왔고 그 전 v0.3.0은 12월 22일이어서 중단 프로젝트 경고는 해당하지 않습니다.',
          '라이선스: FSL-1.1-MIT이며 각 버전은 출시 2년 후 MIT가 됩니다.',
          '모델: 내장 llama.cpp 위의 로컬 GGUF 파일, 또는 클라우드와 로컬 API 제공업체이며 로컬 모델은 한 번에 하나입니다.',
          '설치: Linux와 macOS는 한 줄 스크립트, Windows는 설치 프로그램입니다.',
          '개발자: 라이선스 파일에 Ion Alfaro가 명시되어 있고 사이트는 유지관리자가 한 명이라고 합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 리뷰는 공식 사이트, 문서, README, 라이선스, v0.3.2 릴리스를 2026년 12월 25일에 확인한 내용을 바탕으로 합니다. 직접 테스트하지 않았으므로 안정성과 답변 품질은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Loors 설치 전에',
        content: '**Loors는 서명 없는 Windows와 macOS 빌드를 가진 알파 소프트웨어입니다. 시스템 경고를 예상하고, 에이전트가 파일을 바꾸게 하기 전에 권한 수준을 확인하세요.**',
        items: [
          '간단한 설치에서는 보이지 않는 점: [문서](https://loors.dev/docs/)에 따르면 macOS와 Windows 빌드는 서명이 없고, macOS는 Apple Silicon 전용이며 실제 하드웨어에서 테스트되지 않았고, Linux는 x86_64 전용입니다.',
          '알려진 한계: [사이트](https://loors.dev)에 따르면 자체 호스팅 서버는 보안 감사를 받지 않았으므로 인터넷에 노출하면 안 됩니다. 사이트는 아직 버전 0.2를 표시하지만 최신 릴리스는 0.3.2입니다.',
          '주의: 에이전트는 파일을 편집하고 명령을 실행할 수 있습니다. [매뉴얼](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md)에는 권한 수준이 네 가지 있고, Turbo는 편집과 명령을 즉시 실행합니다.',
          '대안: [OpenCode](/ko/power-local-llm/opencode-review), [n8n](/ko/power-local-llm/n8n-review), [Flowise](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review), [Langflow](/ko/power-local-llm/langflow-visual-ai-orchestration-review).',
          '이 페이지가 더하는 것: 서명 없는 빌드와 미검증 범위를 한곳에, 라이선스 조건을 쉬운 말로, 확인하지 못한 사항을 목록으로 보여 줍니다.',
        ],
        note: '2026년 12월 25일에 확인했으며 PromptQuorum은 Loors를 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-loors',
        title: 'Loors란?',
        content: [
          '**Loors는 작업을 편집하고 테스트하는 AI 에이전트를 만들고 이를 반복 가능한 워크플로로 바꾸는 데스크톱 앱, 명령줄 도구, 자체 호스팅 웹 패널입니다.** [공식 사이트](https://loors.dev)에 따르면 에이전트 모드는 Git 차이를 보여 주면서 프로젝트를 읽고 편집하고 테스트합니다. Workflow Studio는 단계를 반복, 재시도 한도, 셸 명령, LLM 심사, 사람 승인이 있는 그래프로 그리고, Workflow Designer는 쉬운 말로 쓴 설명에서 그래프를 만듭니다.',
          '[README](https://github.com/IonAlfaro/loors)에 따르면 Loors는 내장 llama.cpp(CUDA, Vulkan, Metal 또는 CPU)로 GGUF 모델을 실행하고, 일정, 웹훅, Telegram, Slack, 이메일로 워크플로를 시작할 수 있습니다. [라이선스 파일](https://github.com/IonAlfaro/loors/blob/main/LICENSE)에는 Ion Alfaro가 라이선서로 적혀 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '구하는 방법',
        content: [
          '**Loors는 Linux와 macOS에서는 한 줄 스크립트로, Windows에서는 설치 프로그램으로 설치합니다. Windows와 macOS 빌드는 서명이 없습니다.**',
        ],
        columns: [
          '옵션',
          '구하는 방법',
        ],
        rows: [
          {
            '옵션': 'Linux(x86_64)와 macOS(Apple Silicon)',
            '구하는 방법': '[한 줄 설치 스크립트](https://loors.dev), root 불필요, 릴리스 체크섬 확인',
          },
          {
            '옵션': 'Windows 10과 11(x64)',
            '구하는 방법': '[설치 프로그램(.exe)](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2), 서명 없음',
          },
          {
            '옵션': '가격',
            '구하는 방법': '무료, FSL-1.1-MIT 소스 공개형',
          },
          {
            '옵션': '웹사이트',
            '구하는 방법': '[loors.dev](https://loors.dev)',
          },
          {
            '옵션': '소스 코드',
            '구하는 방법': '[github.com/IonAlfaro/loors](https://github.com/IonAlfaro/loors), FSL-1.1-MIT',
          },
          {
            '옵션': '개인정보 처리방침',
            '구하는 방법': '별도 페이지는 찾지 못했으며 [문서](https://loors.dev/docs/)에 짧은 개인정보 안내가 있습니다',
          },
        ],
        note: 'v0.3.2 릴리스에는 약 17 MB의 Windows 설치 프로그램, 약 107 MB의 Linux AppImage, 약 25 MB의 macOS 앱 아카이브가 올라와 있습니다. Linux는 bubblewrap, libsecret, python3, util-linux, FUSE도 필요하며, 부족한 것은 스크립트가 알려 줍니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**Loors는 그래픽카드를 요구하지 않지만 로컬 모델은 그래픽카드가 있으면 훨씬 빠르고, Linux에는 몇 가지 시스템 패키지가 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처의 설명': 'Linux x86_64, Apple Silicon의 macOS, Windows 10 또는 11(x64)',
          },
          {
            '항목': 'GPU',
            '출처의 설명': '선택: llama.cpp는 CPU에서도 실행되며 CUDA, Vulkan, Metal이 훨씬 빠름',
          },
          {
            '항목': '메모리',
            '출처의 설명': '실행 가능한 모델은 메모리에 달려 있으며 고정 수치는 없음',
          },
          {
            '항목': 'Linux 추가 항목',
            '출처의 설명': 'bubblewrap, libsecret, python3, util-linux, FUSE',
          },
          {
            '항목': '인터넷',
            '출처의 설명': '모델 다운로드, 클라우드 제공업체, 웹 도구에 필요',
          },
          {
            '항목': '로컬 모델',
            '출처의 설명': '한 번에 하나',
          },
        ],
        note: '출처에는 메모리나 디스크 수치가 없으며, 필요한 양은 선택한 GGUF 파일에 따라 다릅니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**사이트에 따르면 로컬 모델을 쓰면 추론은 내 컴퓨터에 머뭅니다. 클라우드 제공업체와 웹을 탐색하거나 서비스를 호출하는 도구는 사용자가 보낸 내용을 받습니다.** 모델을 내려받으려면 연결이 필요합니다. [매뉴얼](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md)에 따르면 비밀 값은 환경 변수나 운영체제의 자격 증명 저장소에 두고, 개인 데이터는 클라우드 모델에 닿기 전에 토큰화, 마스킹 또는 차단할 수 있으며, 자체 호스팅 서버는 신뢰할 수 있는 내부 네트워크를 전제로 합니다.',
          '같은 매뉴얼에는 서버의 알려진 공백도 적혀 있습니다. 예를 들어 주소 검사가 확인된 IP를 고정하지 않으며, 키링이 없는 Linux에서는 연결된 서비스의 갱신 토큰이 메모리에만 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트 측의 주장이며 감사 결과가 아닙니다. PromptQuorum은 Loors의 네트워크 트래픽을 확인하지 않았고, 읽은 출처에서 텔레메트리 설정을 찾지 못했지만 그것이 없다는 증거는 아닙니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '**감독 가능한 코딩 에이전트를 원하는 개발자.** 실시간 차이와 권한 수준이 있고 알파 소프트웨어를 감수할 수 있는 사람.',
          '**반복 가능한 에이전트 워크플로를 만드는 사람.** 테스트가 통과할 때까지 도는 반복 같은 것을 터미널이나 CI에서 실행하려는 사람.',
          '**로컬 GGUF 모델 사용자.** llama.cpp를 대신 설정해 주고 클라우드 제공업체도 호출할 수 있는 앱을 원하는 사람.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 것',
        items: [
          '**안정성.** 문서에 따르면 결과는 모델에 크게 좌우됩니다. PromptQuorum은 작업을 실행하지 않았습니다.',
          '**Mac과 Linux 빌드.** 문서에 따르면 macOS는 실제 하드웨어에서 테스트되지 않았습니다. 사용 중인 배포판에서 Linux AppImage가 어떻게 동작하는지는 확인되지 않았습니다.',
          '**서버 보안.** 사이트에 따르면 자체 호스팅 서버는 보안 감사를 받지 않았습니다. PromptQuorum도 살펴보지 않았습니다.',
          '**ChatGPT 요금제로 로그인.** [매뉴얼](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md)에 따르면 Loors는 OpenAI의 \'Sign in with ChatGPT\'로 ChatGPT Plus 또는 Pro 요금제를 쓸 수 있습니다. 한도와 약관은 OpenAI의 것이며 여기서는 확인하지 않았습니다.',
          '**사이트의 버전 표기.** 사이트와 문서는 버전 0.2를 표시하지만 최신 릴리스는 0.3.2입니다. README와 변경 기록이 더 최신 출처입니다.',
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
            '앱': '[OpenCode](/ko/power-local-llm/opencode-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '프리미엄 / MIT',
            '주요 차이': '터미널용 코딩 에이전트',
          },
          {
            '앱': '[n8n](/ko/power-local-llm/n8n-review)',
            '플랫폼': 'Web, Linux, Mac, Windows',
            '가격 / 라이선스': '프리미엄 / Sustainable Use License',
            '주요 차이': '시각적 워크플로 자동화 플랫폼',
          },
          {
            '앱': '[Flowise](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review)',
            '플랫폼': 'Web',
            '가격 / 라이선스': '프리미엄 / Apache-2.0',
            '주요 차이': 'RAG와 에이전트용 시각적 빌더',
          },
          {
            '앱': '[Langflow](/ko/power-local-llm/langflow-visual-ai-orchestration-review)',
            '플랫폼': 'Web',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '에이전트와 RAG용 시각적 빌더',
          },
        ],
        note: '선택하기 전에 각 프로젝트 페이지에서 최신 라이선스와 플랫폼을 확인하세요. 이 앱들을 Loors와 비교 테스트하지는 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Loors는 Ollama나 LM Studio와 함께 쓸 수 있나요?',
            a: '네. 사이트는 둘 다 지원 제공업체로 들고 있으며 OpenAI 또는 Anthropic 호환 엔드포인트도 쓸 수 있습니다.',
          },
          {
            q: '데스크톱 앱 없이 CI에서 실행할 수 있나요?',
            a: '사이트에 따르면 같은 loors 명령으로 터미널, cron, CI에서 UI 없이 워크플로를 실행하고 깔끔한 종료 코드를 돌려줍니다. README는 HTTP API용 serve 명령도 언급합니다.',
          },
          {
            q: '문제는 어디에 신고하나요?',
            a: '사이트에는 [GitHub 이슈 양식](https://github.com/IonAlfaro/loors/issues/new/choose)과 이메일 주소 링크가 있으며 기밀 데이터를 보내지 말라고 요청합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Loors는 활발히 개발되는 무료 프로젝트로, 감독형 코딩 에이전트, 시각적 워크플로 빌더, UI 없는 명령줄을 로컬 llama.cpp 모델과 클라우드 제공업체 주위에 묶고 권한 수준과 샌드박스를 문서화합니다. 반면 유지관리자 한 명의 알파 소프트웨어이고, Windows와 macOS 빌드는 서명이 없으며, macOS는 실제 하드웨어에서 검증되지 않았고, 서버는 보안 감사를 받지 않았으며, 안정성에 관한 주장은 여기서 테스트하지 않았습니다. 중요하지 않은 작업에서 감독형 에이전트와 워크플로를 실험하려는 개발자에게 맞습니다. 서명되고 감사받았으며 안정적인 도구가 필요하다면 기다리거나 대안을 살펴보세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Loors 사이트](https://loors.dev)와 [문서](https://loors.dev/docs/): 기능, 설치 명령, 알려진 제한, FAQ. 2026년 12월 25일 확인.',
          '[GitHub의 Loors](https://github.com/IonAlfaro/loors): README, 설치 및 보안 안내.',
          '[라이선스 파일](https://github.com/IonAlfaro/loors/blob/main/LICENSE): FSL-1.1-MIT 조건.',
          '[릴리스 v0.3.2](https://github.com/IonAlfaro/loors/releases/tag/v0.3.2)와 [변경 기록](https://github.com/IonAlfaro/loors/blob/main/docs/CHANGELOG.md): 출시일과 파일.',
          '매뉴얼 장: [에이전트 모드](https://github.com/IonAlfaro/loors/blob/main/docs/manual/03-agent-mode.md), [모델과 제공업체](https://github.com/IonAlfaro/loors/blob/main/docs/manual/06-models-and-providers.md), [보안과 개인정보](https://github.com/IonAlfaro/loors/blob/main/docs/manual/12-security-and-privacy.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OpenCode 리뷰](/ko/power-local-llm/opencode-review) — 터미널용 오픈소스 코딩 에이전트.',
          '[n8n 리뷰](/ko/power-local-llm/n8n-review) — 시각적 워크플로 자동화 플랫폼.',
          '[Flowise 리뷰](/ko/power-local-llm/flowise-ai-visual-workflow-builder-review) — RAG와 에이전트용 시각적 빌더.',
          '[Langflow 리뷰](/ko/power-local-llm/langflow-visual-ai-orchestration-review) — 에이전트 워크플로용 시각적 빌더.',
          '[소프트웨어 개발용 로컬 LLM 비교](/ko/power-local-llm/local-llm-code-development-compared) — 코딩 도구와 에이전트 카테고리 비교.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.',
        ],
      },
    },
  },
}
