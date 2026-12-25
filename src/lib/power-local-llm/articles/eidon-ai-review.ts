// Eidon AI Review: self-hosted chat and agent app (Quack6765/Eidon-AI)
// Slug: eidon-ai-review
// Sources (all read 2026-12-25, no hands-on testing): eidonai.app, GitHub README, docs/features.md, docs/configuration.md,
// docs/providers.md, release v5.1.6 (2026-11-10), commits (last 2026-11-13), issues #452 and #454 (user reports, open).
// No privacy policy or imprint found on eidonai.app (404). Free: no storefront prices. No founder badge. No HQ found. No hero image (owner rule 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://eidonai.app',
    nugget: {
      angle: 'shell commands in normal chats run unsandboxed',
      fact: 'The feature documentation says shells and Python in regular conversations never run sandboxed, so an approved command there can read the data directory and the vault.',
      sourceUrl: 'https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Eidon AI Review: Chat Shell Commands Run Unsandboxed',
    seoTitle: 'Eidon AI Review: Chat Shell Commands Run Unsandboxed',
    intro: 'Eidon AI is an open-source, self-hosted web app that combines an everyday chat with a team of AI agents, using model providers you connect. Its official site is [eidonai.app](https://eidonai.app). This review is based on that site, the repository, its documentation and issue tracker, read on 25 December 2026; PromptQuorum has not installed or tested Eidon AI.',
    metaDescription: 'Eidon AI review: self-hosted chat and agent app. Its docs say shell commands in normal chats are not sandboxed. Setup, local models and open issues.',
    twitterDescription: 'Eidon AI review: self-hosted chat and agent app. Its docs say shell commands in normal chats are not sandboxed. Setup, local models and open issues.',
    audience: 'People who consider hosting Eidon AI and want to know what its agents may run, where data goes and what it needs.',
    readTime: '7 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'eidon ai review',
    targetKeywords: [
      'eidon ai review',
      'eidon ai',
      'eidon self-hosted',
      'eidon ollama',
      'self-hosted ai agents',
      'eidon docker',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Eidon AI is a self-hosted chat and agent app whose documentation says shell and Python commands in regular conversations are never sandboxed.** It runs as one Docker image and needs a model provider that you add.',
    quickAnswerTop: {
      en: {
        question: 'Is Eidon AI safe to give shell access?',
        answer: 'Treat that access with care. The [feature documentation](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md) says an approved command or program in a regular conversation can read the data directory, and with it the stored secrets vault.',
        bullets: [
          'Agent (bot) shells are sandboxed only when the host kernel supports Landlock, or bubblewrap is allowed.',
          'Commands ask for approval first; you can allow once, always or never.',
          'The maker advises keeping shell and python3 approvals narrow if the vault holds anything sensitive.',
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
        label: 'Before You Install Eidon AI',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Eidon AI?',
        anchor: 'what-is-eidon-ai',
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
        label: 'Who Should Look Elsewhere',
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
            text: 'Eidon AI is one Docker container with a chat interface and up to 25 agents per user, each with its own browser, memory and files.',
          },
          {
            type: 'plain-terms',
            text: 'You run it on your own computer or server, add a model, then either chat or hand a task to an agent that browses and works for you.',
          },
        ],
        items: [
          'License: AGPL-3.0, free; you pay for your hardware and any paid model or search API.',
          'Version 5.1.6 was released on 10 November 2026 and the latest commit is dated 13 November 2026, so no stale-project warning applies.',
          'Models: OpenAI-compatible and Anthropic-compatible endpoints, GitHub Copilot or a ChatGPT subscription; Ollama and LM Studio are named as options.',
          'Maintainer: published under the GitHub account Quack6765.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Source-based review dated 25 December 2026. PromptQuorum has not installed or tested Eidon AI, so reliability, answer quality and sandbox strength are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Eidon AI',
        content: '**Decide what agents and chats may run, and on which kernel, before you install.**',
        items: [
          'What the landing page does not lead with: it says agents work in their own sandbox, while shells in regular conversations are not sandboxed.',
          'Kernel matters: per the [configuration guide](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md), the full bot sandbox needs Linux 6.7 or later with Landlock. With the status "Files only", bots can still open direct connections; with "Unavailable" they run without a sandbox.',
          'Known problem, as a user report: an [open issue](https://github.com/Quack6765/Eidon-AI/issues/454) from a scan of the v5.1.6 image lists outdated Chromium and Next.js packages. We did not verify the findings.',
          'Alternatives: [Open WebUI](/local-llms/open-webui-review) or [LibreChat](/power-local-llm/librechat-review) if you want team chat without autonomous agents as the focus.',
          'What this page adds: the sandbox conditions, the downloads and network calls, and the open reports in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Eidon AI.',
      },
      overview: {
        id: 'what-is-eidon-ai',
        title: 'What Is Eidon AI?',
        content: [
          '**Eidon AI offers two ways to work: a normal chat for single questions and a team of agents for tasks that run on their own.** A built-in Chief of Staff agent answers, delegates to other agents or creates new ones.',
          'According to the [README](https://github.com/Quack6765/Eidon-AI#readme), agents browse in their own browser, pause for you at logins or payments, and draft outgoing emails for review.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Eidon AI is installed with a Docker command or Compose file; there is no desktop installer, and the README says a native iOS app is coming.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Website',
            'How to get it': '[eidonai.app](https://eidonai.app)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/Quack6765/Eidon-AI](https://github.com/Quack6765/Eidon-AI)',
          },
          {
            Option: 'Container image',
            'How to get it': '`ghcr.io/quack6765/eidon-ai`',
          },
          {
            Option: 'Phone',
            'How to get it': 'Installable web app (PWA)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'None found on eidonai.app',
          },
        ],
        note: 'The README shows `docker run -d --name eidon -p 3000:3000 -v eidon-data:/app/data --shm-size=1g … ghcr.io/quack6765/eidon-ai` with three secrets and EIDON_BASE_URL, which production requires. Copy the full command from the [README](https://github.com/Quack6765/Eidon-AI#readme).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**You need a host that runs Docker; the project states no minimum RAM.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Runtime',
            'What the sources say': 'Docker image with one SQLite database file',
          },
          {
            Item: 'Shared memory',
            'What the sources say': '1 GB recommended for the built-in browser',
          },
          {
            Item: 'Browser memory',
            'What the sources say': 'About 500 MB per user, 120 MB per extra tab',
          },
          {
            Item: 'Model downloads',
            'What the sources say': 'About 690 MB from Hugging Face on first use',
          },
          {
            Item: 'Full bot sandbox',
            'What the sources say': 'Linux kernel 6.7+ with Landlock',
          },
        ],
        note: 'Figures from the [configuration guide](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md). The downloads cover semantic recall, conversation titles and offline speech-to-text; chat model hardware is separate.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**These features are described in the README and documentation; none was tested.**',
        ],
        items: [
          '**Agents.** Agents message each other and hand over work; you can watch and take over their browser.',
          '**Memory.** Proposed by the model and saved only after you approve it.',
          '**Research and search.** Deep research with an editable plan; search through Exa (default, no key), Tavily or your own SearXNG.',
          '**Automations.** Scheduled or one-time runs with history and phone alerts.',
          '**Voice.** Browser recognition, an offline model for English, French and Spanish, or external services.',
          '**Extensions.** MCP servers, reusable skills and personas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The documentation says Eidon makes no calls to an Eidon-run service; traffic goes to the providers, MCP servers, search and pages you use, plus Hugging Face downloads.** With the default Exa search, search queries go to Exa.',
          'Stored credentials are encrypted, but the [configuration guide](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md) says the database itself is not, so chats, memories and attachments are readable on the volume.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project\'s statements, not an audit. A share link gives anyone who has the URL read access to that conversation and its attachments.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Home-lab owners** who run Docker and want chat and agents in one container.',
          '**Households or small teams** that want separate accounts with private data.',
          '**Users of several providers** who switch models per chat or agent.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Who Should Look Elsewhere',
        items: [
          '**People who need agents to reach home-network services:** the active sandbox blocks the local network, and a [feature request](https://github.com/Quack6765/Eidon-AI/issues/452) for exceptions was open on the read date.',
          '**Anyone storing sensitive secrets** who plans to approve broad shell commands in chats.',
          '**Users who want a one-click desktop app** rather than a Docker setup.',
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
            App: '[Open WebUI](/local-llms/open-webui-review)',
            Platforms: 'Mac, Windows, Linux, Web',
            'Price / license': 'Free / Open WebUI License',
            'Key difference': 'Chat interface with built-in document search',
          },
          {
            App: '[LibreChat](/power-local-llm/librechat-review)',
            Platforms: 'Web',
            'Price / license': 'Free / MIT',
            'Key difference': 'Multi-model chat with team features',
          },
          {
            App: '[Odysseus](/power-local-llm/odysseus-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / AGPL-3.0',
            'Key difference': 'Workspace for chat, agents, research and documents',
          },
          {
            App: '[AnythingLLM](/power-local-llm/anythingllm-review)',
            Platforms: 'Mac, Windows, Linux, Web',
            'Price / license': 'Free / MIT',
            'Key difference': 'Document chat with a built-in vector store, desktop app',
          },
        ],
        note: 'Check current price, license and platforms on each app’s own page; PromptQuorum did not test these against Eidon AI.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can Eidon AI use a local model?',
            a: 'Yes, per the README, including Ollama or LM Studio on your own machine. The provider presets list Ollama Cloud but no local Ollama preset, so add it as an OpenAI-compatible profile with its base URL.',
          },
          {
            q: 'Does it work on Unraid?',
            a: 'The [configuration guide](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md) says Unraid kernels lack Landlock and needs two extra Docker security options for the bubblewrap fallback, which gives only file isolation. Those options switch off Docker’s system-call filter and /proc masking for the container, so read that section first.',
          },
          {
            q: 'Can I use a ChatGPT subscription instead of an API key?',
            a: 'The documentation offers it through an unofficial sign-in that OpenAI can change without notice, governed by your plan terms.',
          },
          {
            q: 'Is the offline dictation available in all languages?',
            a: 'No. The embedded offline model covers English, French and Spanish without auto-detection; other options depend on your browser or an external service.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Eidon AI packs chat, agents, browsing and automations into one self-hosted container, and its documentation states the sandbox limits openly. Those limits matter: regular-chat shells are unsandboxed, the bot sandbox depends on the kernel, and a user has reported outdated packages in the current image. PromptQuorum has not tested it.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[eidonai.app](https://eidonai.app), read 25 December 2026',
          '[README](https://github.com/Quack6765/Eidon-AI#readme), [features](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md), [configuration](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md) and [providers](https://github.com/Quack6765/Eidon-AI/blob/main/docs/providers.md), read 25 December 2026',
          '[Release v5.1.6](https://github.com/Quack6765/Eidon-AI/releases/tag/v5.1.6)',
          '[Issue 454](https://github.com/Quack6765/Eidon-AI/issues/454) and [issue 452](https://github.com/Quack6765/Eidon-AI/issues/452), read 25 December 2026',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Open WebUI](/local-llms/open-webui-review) — Chat interface with built-in document search',
          '[LibreChat](/power-local-llm/librechat-review) — Multi-model chat with team features',
          '[Odysseus](/power-local-llm/odysseus-review) — Workspace for chat, agents, research and documents',
          '[AnythingLLM](/power-local-llm/anythingllm-review) — Document chat with a built-in vector store, desktop app',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Eidon AI Review: Chat Shell Commands Run Unsandboxed',
      description: 'Eidon AI review: self-hosted chat and agent app. Its docs say shell commands in normal chats are not sandboxed. Setup, local models and open issues.',
      url: 'https://www.promptquorum.com/power-local-llm/eidon-ai-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Eidon AI',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosted AI agents',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
        {
          '@type': 'Thing',
          name: 'Docker',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/eidon-ai-review',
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
          name: 'Eidon AI Review',
          item: 'https://www.promptquorum.com/power-local-llm/eidon-ai-review',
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
    title: 'Eidon AI: Shell-Befehle im Chat laufen ohne Sandbox',
    seoTitle: 'Eidon AI Rezension: Shell im Chat läuft ohne Sandbox',
    intro: 'Eidon AI ist eine quelloffene, selbst gehostete Web-App, die einen Alltags-Chat mit einem Team von KI-Agenten verbindet und dafür Modellanbieter nutzt, die Sie anbinden. Die offizielle Website ist [eidonai.app](https://eidonai.app). Diese Rezension stützt sich auf die Seite, das Repository, die Dokumentation und den Issue-Tracker, gelesen am 25. Dezember 2026; PromptQuorum hat Eidon AI weder installiert noch getestet.',
    metaDescription: 'Eidon AI Rezension: selbst gehostete Chat- und Agenten-App. Laut Doku laufen Shell-Befehle in normalen Chats ohne Sandbox. Setup und offene Probleme.',
    twitterDescription: 'Eidon AI Rezension: selbst gehostete Chat- und Agenten-App. Laut Doku laufen Shell-Befehle in normalen Chats ohne Sandbox. Setup und offene Probleme.',
    audience: 'Alle, die Eidon AI selbst hosten wollen und wissen möchten, was Agenten ausführen dürfen, wohin Daten gehen und was nötig ist.',
    readTime: '7 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'eidon ai rezension',
    targetKeywords: [
      'eidon ai rezension',
      'eidon ai',
      'eidon selbst hosten',
      'eidon ollama',
      'selbst gehostete ki agenten',
      'eidon docker',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Eidon AI ist eine selbst gehostete Chat- und Agenten-App, deren Dokumentation sagt, dass Shell- und Python-Befehle in normalen Unterhaltungen nie in einer Sandbox laufen.** Sie läuft als ein Docker-Image und braucht einen Modellanbieter, den Sie eintragen.',
    quickAnswerTop: {
      de: {
        question: 'Kann man Eidon AI gefahrlos Shell-Zugriff geben?',
        answer: 'Gehen Sie vorsichtig damit um. Laut [Funktionsdokumentation](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md) kann ein bestätigter Befehl oder ein Programm in einer normalen Unterhaltung das Datenverzeichnis lesen und damit auch den Tresor mit den Zugangsdaten.',
        bullets: [
          'Die Shells der Agenten (Bots) laufen nur dann in einer Sandbox, wenn der Kernel Landlock unterstützt oder bubblewrap erlaubt ist.',
          'Befehle fragen vorher nach Freigabe: einmal, immer oder nie.',
          'Der Entwickler rät, Shell- und python3-Freigaben eng zu halten, wenn der Tresor Sensibles enthält.',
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
        label: 'Bevor Sie Eidon AI installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Eidon AI?',
        anchor: 'what-is-eidon-ai',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
        anchor: 'requirements',
      },
      {
        label: 'Funktionen laut den Quellen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen geeignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Für wen eher nicht',
        anchor: 'who-should-not-use',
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
            text: 'Eidon AI ist ein Docker-Container mit Chat-Oberfläche und bis zu 25 Agenten pro Nutzer, jeder mit eigenem Browser, Gedächtnis und Dateien.',
          },
          {
            type: 'plain-terms',
            text: 'Sie betreiben es auf eigenem Rechner oder Server, binden ein Modell an und chatten oder geben einem Agenten eine Aufgabe, die er selbst erledigt.',
          },
        ],
        items: [
          'Lizenz: AGPL-3.0, kostenlos; Sie bezahlen Hardware und gegebenenfalls ein Modell oder eine Such-API.',
          'Version 5.1.6 erschien am 10. November 2026, der letzte Commit ist vom 13. November 2026; eine Warnung wegen Inaktivität entfällt.',
          'Modelle: OpenAI- und Anthropic-kompatible Endpunkte, GitHub Copilot oder ein ChatGPT-Abo; Ollama und LM Studio werden genannt.',
          'Maintainer: veröffentlicht unter dem GitHub-Konto Quack6765.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Quellenbasierte Rezension vom 25. Dezember 2026. PromptQuorum hat Eidon AI nicht installiert oder getestet; Zuverlässigkeit, Antwortqualität und Stärke der Sandbox sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Eidon AI installieren',
        content: '**Entscheiden Sie vor der Installation, was Agenten und Chats ausführen dürfen und auf welchem Kernel.**',
        items: [
          'Was die Startseite nicht voranstellt: Sie nennt eine eigene Sandbox für Agenten, Shells in normalen Unterhaltungen laufen aber ohne.',
          'Der Kernel zählt: Laut [Konfigurationsanleitung](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md) braucht die volle Bot-Sandbox Linux 6.7 oder neuer mit Landlock. Beim Status „Files only“ können Bots weiter direkt ins Netz, bei „Unavailable“ laufen sie ohne Sandbox.',
          'Bekanntes Problem laut Nutzerbericht: Ein [offenes Issue](https://github.com/Quack6765/Eidon-AI/issues/454) nach einem Scan des Images v5.1.6 nennt veraltete Chromium- und Next.js-Pakete. Wir haben das nicht nachgeprüft.',
          'Alternativen: [Open WebUI](/de/local-llms/open-webui-review) oder [LibreChat](/de/power-local-llm/librechat-review), wenn Teamchat ohne autonome Agenten im Vordergrund steht.',
          'Was diese Seite ergänzt: Sandbox-Bedingungen, Downloads und Netzaufrufe sowie offene Meldungen an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Eidon AI nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-eidon-ai',
        title: 'Was ist Eidon AI?',
        content: [
          '**Eidon AI bietet zwei Arbeitsweisen: einen normalen Chat für einzelne Fragen und ein Agententeam für Aufgaben, die selbstständig laufen.** Ein eingebauter „Chief of Staff“ antwortet, delegiert an andere Agenten oder legt neue an.',
          'Laut [README](https://github.com/Quack6765/Eidon-AI#readme) surfen Agenten im eigenen Browser, halten bei Logins oder Zahlungen für Sie an und legen ausgehende E-Mails zur Prüfung vor.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Eidon AI installieren Sie per Docker-Befehl oder Compose-Datei; einen Desktop-Installer gibt es nicht, eine native iOS-App ist laut README angekündigt.**',
        ],
        columns: [
          'Option',
          'So kommen Sie daran',
        ],
        rows: [
          {
            Option: 'Website',
            'So kommen Sie daran': '[eidonai.app](https://eidonai.app)',
          },
          {
            Option: 'Quellcode',
            'So kommen Sie daran': '[github.com/Quack6765/Eidon-AI](https://github.com/Quack6765/Eidon-AI)',
          },
          {
            Option: 'Container-Image',
            'So kommen Sie daran': '`ghcr.io/quack6765/eidon-ai`',
          },
          {
            Option: 'Smartphone',
            'So kommen Sie daran': 'Installierbare Web-App (PWA)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So kommen Sie daran': 'Auf eidonai.app keine gefunden',
          },
        ],
        note: 'Das README zeigt `docker run -d --name eidon -p 3000:3000 -v eidon-data:/app/data --shm-size=1g … ghcr.io/quack6765/eidon-ai` mit drei Geheimnissen und EIDON_BASE_URL, die im Produktivbetrieb Pflicht ist. Den vollständigen Befehl finden Sie im [README](https://github.com/Quack6765/Eidon-AI#readme).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Voraussetzungen',
        content: [
          '**Nötig ist ein Rechner mit Docker; einen Mindest-RAM nennt das Projekt nicht.**',
        ],
        columns: [
          'Punkt',
          'Laut den Quellen',
        ],
        rows: [
          {
            Punkt: 'Laufzeit',
            'Laut den Quellen': 'Docker-Image mit einer SQLite-Datei',
          },
          {
            Punkt: 'Shared Memory',
            'Laut den Quellen': '1 GB empfohlen für den eingebauten Browser',
          },
          {
            Punkt: 'Browser-Speicher',
            'Laut den Quellen': 'Rund 500 MB je Nutzer, 120 MB je weiterem Tab',
          },
          {
            Punkt: 'Modell-Downloads',
            'Laut den Quellen': 'Rund 690 MB von Hugging Face beim ersten Mal',
          },
          {
            Punkt: 'Volle Bot-Sandbox',
            'Laut den Quellen': 'Linux-Kernel 6.7+ mit Landlock',
          },
        ],
        note: 'Angaben aus der [Konfigurationsanleitung](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md). Die Downloads betreffen semantisches Erinnern, Chat-Titel und Offline-Spracherkennung; Hardware für Chatmodelle kommt hinzu.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut den Quellen',
        content: [
          '**Diese Funktionen beschreiben README und Dokumentation; keine wurde getestet.**',
        ],
        items: [
          '**Agenten.** Agenten schreiben sich gegenseitig und geben Arbeit weiter; ihren Browser können Sie beobachten und übernehmen.',
          '**Gedächtnis.** Das Modell schlägt vor, gespeichert wird erst nach Ihrer Zustimmung.',
          '**Recherche und Suche.** Deep Research mit editierbarem Plan; Suche über Exa (Standard, ohne Schlüssel), Tavily oder eigenes SearXNG.',
          '**Automationen.** Geplante oder einmalige Läufe mit Verlauf und Handy-Benachrichtigung.',
          '**Sprache.** Browser-Erkennung, ein Offline-Modell für Englisch, Französisch und Spanisch oder externe Dienste.',
          '**Erweiterungen.** MCP-Server, wiederverwendbare Skills und Personas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Dokumentation ruft Eidon keinen eigenen Eidon-Dienst auf; der Verkehr geht an Ihre Anbieter, MCP-Server, die Suche und besuchte Seiten sowie an Hugging Face für Downloads.** Mit der Standardsuche Exa gehen Suchanfragen an Exa.',
          'Gespeicherte Zugangsdaten sind verschlüsselt, die Datenbank selbst laut [Konfigurationsanleitung](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md) nicht: Chats, Erinnerungen und Anhänge sind auf dem Volume lesbar.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies sind Aussagen des Projekts, keine Prüfung. Ein Freigabelink gibt jedem mit der URL Lesezugriff auf die Unterhaltung und ihre Anhänge.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet',
        items: [
          '**Homelab-Betreiber**, die Docker nutzen und Chat und Agenten in einem Container wollen.',
          '**Haushalte oder kleine Teams**, die getrennte Konten mit privaten Daten brauchen.',
          '**Nutzer mehrerer Anbieter**, die je Chat oder Agent das Modell wechseln.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Für wen eher nicht',
        items: [
          '**Wer Agenten auf Dienste im Heimnetz loslassen will:** Die aktive Sandbox sperrt das lokale Netz; ein [Funktionswunsch](https://github.com/Quack6765/Eidon-AI/issues/452) nach Ausnahmen war am Lesetag offen.',
          '**Wer sensible Geheimnisse speichert** und in Chats weitreichende Shell-Befehle freigeben will.',
          '**Wer eine Desktop-App per Klick** statt eines Docker-Setups erwartet.',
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
            App: '[Open WebUI](/de/local-llms/open-webui-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            'Preis / Lizenz': 'Gratis / Open WebUI License',
            'Wichtigster Unterschied': 'Chat-Oberfläche mit integrierter Dokumentsuche',
          },
          {
            App: '[LibreChat](/de/power-local-llm/librechat-review)',
            Plattformen: 'Web',
            'Preis / Lizenz': 'Gratis / MIT',
            'Wichtigster Unterschied': 'Multi-Modell-Chat mit Team-Funktionen',
          },
          {
            App: '[Odysseus](/de/power-local-llm/odysseus-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / AGPL-3.0',
            'Wichtigster Unterschied': 'Arbeitsplatz für Chat, Agenten, Recherche und Dokumente',
          },
          {
            App: '[AnythingLLM](/de/power-local-llm/anythingllm-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            'Preis / Lizenz': 'Gratis / MIT',
            'Wichtigster Unterschied': 'Dokumenten-Chat mit Vektorspeicher, auch als Desktop-App',
          },
        ],
        note: 'Prüfen Sie Preis, Lizenz und Plattformen auf den jeweiligen Seiten; PromptQuorum hat diese Apps nicht gegen Eidon AI getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann Eidon AI ein lokales Modell nutzen?',
            a: 'Laut README ja, etwa Ollama oder LM Studio auf dem eigenen Rechner. Unter den Voreinstellungen steht Ollama Cloud, aber kein lokales Ollama; legen Sie es als OpenAI-kompatibles Profil mit Basis-URL an.',
          },
          {
            q: 'Läuft es auf Unraid?',
            a: 'Laut [Konfigurationsanleitung](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md) fehlt Unraid-Kerneln Landlock; für den bubblewrap-Ersatz sind zwei zusätzliche Docker-Sicherheitsoptionen nötig, und er isoliert nur Dateien. Diese Optionen schalten Dockers Systemaufruf-Filter und die /proc-Maskierung für den Container ab; lesen Sie vorher den Abschnitt dazu.',
          },
          {
            q: 'Geht ein ChatGPT-Abo statt eines API-Schlüssels?',
            a: 'Die Dokumentation bietet dafür eine inoffizielle Anmeldung an, die OpenAI ohne Ankündigung ändern kann; es gelten die Bedingungen Ihres Tarifs.',
          },
          {
            q: 'Gibt es Offline-Diktat für Deutsch?',
            a: 'Nicht mit dem eingebauten Offline-Modell: Es deckt Englisch, Französisch und Spanisch ab. Für Deutsch bleiben die Browser-Erkennung oder ein externer Dienst.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Eidon AI bündelt Chat, Agenten, Browsen und Automationen in einem selbst gehosteten Container und benennt die Grenzen der Sandbox offen. Diese Grenzen sind wichtig: Shells in normalen Chats sind ungeschützt, die Bot-Sandbox hängt am Kernel, und ein Nutzer meldet veraltete Pakete im aktuellen Image. PromptQuorum hat die App nicht getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[eidonai.app](https://eidonai.app), gelesen am 25. Dezember 2026',
          '[README](https://github.com/Quack6765/Eidon-AI#readme), [Funktionen](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md), [Konfiguration](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md) und [Anbieter](https://github.com/Quack6765/Eidon-AI/blob/main/docs/providers.md), gelesen am 25. Dezember 2026',
          '[Release v5.1.6](https://github.com/Quack6765/Eidon-AI/releases/tag/v5.1.6)',
          '[Issue 454](https://github.com/Quack6765/Eidon-AI/issues/454) und [Issue 452](https://github.com/Quack6765/Eidon-AI/issues/452), gelesen am 25. Dezember 2026',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Open WebUI](/de/local-llms/open-webui-review) — Chat-Oberfläche mit integrierter Dokumentsuche',
          '[LibreChat](/de/power-local-llm/librechat-review) — Multi-Modell-Chat mit Team-Funktionen',
          '[Odysseus](/de/power-local-llm/odysseus-review) — Arbeitsplatz für Chat, Agenten, Recherche und Dokumente',
          '[AnythingLLM](/de/power-local-llm/anythingllm-review) — Dokumenten-Chat mit Vektorspeicher, auch als Desktop-App',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Eidon AI : le shell du chat n’est pas isolé en sandbox',
    seoTitle: 'Eidon AI, notre avis : le shell du chat sans sandbox',
    intro: 'Eidon AI est une application web open source et auto-hébergée qui réunit un chat du quotidien et une équipe d’agents IA, avec des fournisseurs de modèles que vous connectez. Son site officiel est [eidonai.app](https://eidonai.app). Cet avis s’appuie sur ce site, le dépôt, sa documentation et son suivi des tickets, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Eidon AI.',
    metaDescription: 'Eidon AI : chat et agents auto-hébergés. Selon la doc, les commandes shell des conversations normales ne sont pas isolées. Installation et tickets.',
    twitterDescription: 'Eidon AI : chat et agents auto-hébergés. Selon la doc, les commandes shell des conversations normales ne sont pas isolées. Installation et tickets.',
    audience: 'Les personnes qui envisagent d’héberger Eidon AI et veulent savoir ce que les agents peuvent exécuter, où vont les données et ce qu’il faut.',
    readTime: '7 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis eidon ai',
    targetKeywords: [
      'avis eidon ai',
      'eidon ai',
      'eidon auto-hébergé',
      'eidon ollama',
      'agents ia auto-hébergés',
      'eidon docker',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Eidon AI est une application de chat et d’agents auto-hébergée dont la documentation indique que les commandes shell et Python des conversations ordinaires ne sont jamais isolées en sandbox.** Elle tourne dans une seule image Docker et nécessite un fournisseur de modèle que vous ajoutez.',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on donner sans risque un accès shell à Eidon AI ?',
        answer: 'Accordez-le avec prudence. Selon la [documentation des fonctions](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md), une commande approuvée dans une conversation ordinaire peut lire le répertoire de données, donc aussi le coffre des identifiants.',
        bullets: [
          'Les shells des agents ne sont isolés que si le noyau prend en charge Landlock, ou si bubblewrap est autorisé.',
          'Les commandes demandent une approbation : une fois, toujours ou jamais.',
          'L’auteur conseille de limiter les approbations shell et python3 si le coffre contient des données sensibles.',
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
        label: 'Avant d’installer Eidon AI',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Eidon AI ?',
        anchor: 'what-is-eidon-ai',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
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
        label: 'À qui il convient',
        anchor: 'who-should-use',
      },
      {
        label: 'Qui devrait chercher ailleurs',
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
            text: 'Eidon AI est un conteneur Docker avec une interface de chat et jusqu’à 25 agents par utilisateur, chacun avec son navigateur, sa mémoire et ses fichiers.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’exécutez sur votre ordinateur ou serveur, ajoutez un modèle, puis vous discutez ou confiez une tâche à un agent qui navigue et travaille.',
          },
        ],
        items: [
          'Licence : AGPL-3.0, gratuit ; vous payez le matériel et l’éventuel modèle ou API de recherche.',
          'La version 5.1.6 date du 10 novembre 2026 et le dernier commit du 13 novembre 2026 : aucune alerte d’abandon.',
          'Modèles : points d’accès compatibles OpenAI ou Anthropic, GitHub Copilot ou abonnement ChatGPT ; Ollama et LM Studio sont cités.',
          'Mainteneur : publié sous le compte GitHub Quack6765.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Avis fondé sur des sources, daté du 25 décembre 2026. PromptQuorum n’a ni installé ni testé Eidon AI : fiabilité, qualité des réponses et solidité de la sandbox ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Eidon AI',
        content: '**Décidez avant d’installer ce que les agents et les chats pourront exécuter, et sur quel noyau.**',
        items: [
          'Ce que la page d’accueil ne met pas en avant : elle évoque une sandbox propre aux agents, mais les shells des conversations ordinaires n’en ont pas.',
          'Le noyau compte : selon le [guide de configuration](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md), la sandbox complète des agents exige Linux 6.7 ou plus avec Landlock. En « Files only », les agents gardent des connexions directes ; en « Unavailable », ils tournent sans sandbox.',
          'Problème connu, d’après un utilisateur : un [ticket ouvert](https://github.com/Quack6765/Eidon-AI/issues/454), après analyse de l’image v5.1.6, signale des paquets Chromium et Next.js obsolètes. Nous ne l’avons pas vérifié.',
          'Alternatives : [Open WebUI](/fr/local-llms/open-webui-review) ou [LibreChat](/fr/power-local-llm/librechat-review) si vous voulez surtout un chat d’équipe sans agents autonomes.',
          'Ce que cette page ajoute : les conditions de la sandbox, les téléchargements, les appels réseau et les tickets ouverts au même endroit.',
        ],
        note: 'Lu le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Eidon AI.',
      },
      overview: {
        id: 'what-is-eidon-ai',
        title: 'Qu’est-ce que Eidon AI ?',
        content: [
          '**Eidon AI propose deux modes : un chat classique pour les questions ponctuelles et une équipe d’agents pour les tâches autonomes.** Un « Chief of Staff » intégré répond, délègue à d’autres agents ou en crée.',
          'Selon le [README](https://github.com/Quack6765/Eidon-AI#readme), les agents naviguent dans leur propre navigateur, s’arrêtent pour vous aux connexions ou paiements et préparent les e-mails à valider.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Eidon AI s’installe avec une commande Docker ou un fichier Compose ; il n’y a pas d’installateur de bureau, et une application iOS native est annoncée dans le README.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Site web',
            'Comment l’obtenir': '[eidonai.app](https://eidonai.app)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/Quack6765/Eidon-AI](https://github.com/Quack6765/Eidon-AI)',
          },
          {
            Option: 'Image conteneur',
            'Comment l’obtenir': '`ghcr.io/quack6765/eidon-ai`',
          },
          {
            Option: 'Téléphone',
            'Comment l’obtenir': 'Application web installable (PWA)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Aucune politique trouvée sur eidonai.app',
          },
        ],
        note: 'Le README montre `docker run -d --name eidon -p 3000:3000 -v eidon-data:/app/data --shm-size=1g … ghcr.io/quack6765/eidon-ai` avec trois secrets et EIDON_BASE_URL, obligatoire en production. La commande complète est dans le [README](https://github.com/Quack6765/Eidon-AI#readme).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**Il faut une machine avec Docker ; le projet n’indique pas de RAM minimale.**',
        ],
        columns: [
          'Élément',
          'Ce que disent les sources',
        ],
        rows: [
          {
            'Élément': 'Exécution',
            'Ce que disent les sources': 'Image Docker avec un fichier SQLite',
          },
          {
            'Élément': 'Mémoire partagée',
            'Ce que disent les sources': '1 Go conseillé pour le navigateur intégré',
          },
          {
            'Élément': 'Mémoire navigateur',
            'Ce que disent les sources': 'Env. 500 Mo par utilisateur, 120 Mo par onglet',
          },
          {
            'Élément': 'Téléchargements',
            'Ce que disent les sources': 'Env. 690 Mo depuis Hugging Face au premier usage',
          },
          {
            'Élément': 'Sandbox complète',
            'Ce que disent les sources': 'Noyau Linux 6.7+ avec Landlock',
          },
        ],
        note: 'Chiffres du [guide de configuration](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md). Les téléchargements servent au rappel sémantique, aux titres et à la dictée hors ligne ; le matériel des modèles de chat s’ajoute.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Ces fonctions figurent dans le README et la documentation ; aucune n’a été testée.**',
        ],
        items: [
          '**Agents.** Ils s’écrivent et se passent le travail ; vous pouvez observer et reprendre leur navigateur.',
          '**Mémoire.** Proposée par le modèle, enregistrée seulement après votre accord.',
          '**Recherche.** Recherche approfondie avec plan modifiable ; moteur Exa (par défaut, sans clé), Tavily ou votre SearXNG.',
          '**Automatisations.** Exécutions planifiées ou uniques, avec historique et alertes sur téléphone.',
          '**Voix.** Reconnaissance du navigateur, modèle hors ligne pour l’anglais, le français et l’espagnol, ou services externes.',
          '**Extensions.** Serveurs MCP, skills réutilisables et personas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la documentation, Eidon n’appelle aucun service Eidon ; le trafic va aux fournisseurs, serveurs MCP, à la recherche et aux pages visitées, plus les téléchargements Hugging Face.** Avec la recherche Exa par défaut, les requêtes partent chez Exa.',
          'Les identifiants stockés sont chiffrés, mais selon le [guide de configuration](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md) la base ne l’est pas : discussions, souvenirs et pièces jointes sont lisibles sur le volume.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations du projet, pas un audit. Un lien de partage donne à toute personne ayant l’URL un accès en lecture à la conversation et à ses pièces jointes.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Amateurs de homelab** qui utilisent Docker et veulent chat et agents dans un conteneur.',
          '**Foyers ou petites équipes** voulant des comptes séparés aux données privées.',
          '**Utilisateurs de plusieurs fournisseurs** qui changent de modèle par chat ou agent.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Qui devrait chercher ailleurs',
        items: [
          '**Ceux qui veulent que les agents atteignent le réseau domestique :** la sandbox active le bloque, et une [demande d’exceptions](https://github.com/Quack6765/Eidon-AI/issues/452) était ouverte le jour de la lecture.',
          '**Ceux qui stockent des secrets sensibles** et comptent approuver des commandes shell larges.',
          '**Ceux qui attendent une application de bureau** en un clic plutôt qu’une installation Docker.',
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
            Application: '[Open WebUI](/fr/local-llms/open-webui-review)',
            Plateformes: 'Mac, Windows, Linux, Web',
            'Prix / licence': 'Gratuit / Open WebUI License',
            'Différence principale': 'Interface de chat avec recherche documentaire intégrée',
          },
          {
            Application: '[LibreChat](/fr/power-local-llm/librechat-review)',
            Plateformes: 'Web',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Chat multi-modèles avec fonctions d’équipe',
          },
          {
            Application: '[Odysseus](/fr/power-local-llm/odysseus-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / AGPL-3.0',
            'Différence principale': 'Espace pour chat, agents, recherche et documents',
          },
          {
            Application: '[AnythingLLM](/fr/power-local-llm/anythingllm-review)',
            Plateformes: 'Mac, Windows, Linux, Web',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Chat documentaire avec base vectorielle, app de bureau',
          },
        ],
        note: 'Vérifiez prix, licence et plateformes sur la page de chaque application ; PromptQuorum ne les a pas comparées à Eidon AI par des essais.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Eidon AI peut-il utiliser un modèle local ?',
            a: 'Oui selon le README, avec Ollama ou LM Studio sur votre machine. Les préréglages citent Ollama Cloud mais pas d’Ollama local ; ajoutez un profil compatible OpenAI avec son URL de base.',
          },
          {
            q: 'Fonctionne-t-il sur Unraid ?',
            a: 'Selon le [guide de configuration](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md), les noyaux Unraid n’ont pas Landlock ; le repli bubblewrap exige deux options de sécurité Docker et n’isole que les fichiers. Ces options désactivent le filtre d’appels système de Docker et le masquage de /proc pour le conteneur : lisez d’abord cette section.',
          },
          {
            q: 'Un abonnement ChatGPT remplace-t-il une clé API ?',
            a: 'La documentation propose une connexion non officielle qu’OpenAI peut modifier sans préavis, soumise aux conditions de votre offre.',
          },
          {
            q: 'La dictée hors ligne marche-t-elle en français ?',
            a: 'Oui, le modèle embarqué couvre l’anglais, le français et l’espagnol, sans détection automatique de la langue.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Eidon AI réunit chat, agents, navigation et automatisations dans un conteneur auto-hébergé, et annonce ouvertement les limites de la sandbox. Elles comptent : shells non isolés dans les chats ordinaires, sandbox des agents dépendante du noyau et paquets obsolètes signalés par un utilisateur sur l’image actuelle. PromptQuorum ne l’a pas testé.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[eidonai.app](https://eidonai.app), lu le 25 décembre 2026',
          '[README](https://github.com/Quack6765/Eidon-AI#readme), [fonctions](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md), [configuration](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md) et [fournisseurs](https://github.com/Quack6765/Eidon-AI/blob/main/docs/providers.md), lus le 25 décembre 2026',
          '[Version v5.1.6](https://github.com/Quack6765/Eidon-AI/releases/tag/v5.1.6)',
          '[Ticket 454](https://github.com/Quack6765/Eidon-AI/issues/454) et [ticket 452](https://github.com/Quack6765/Eidon-AI/issues/452), lus le 25 décembre 2026',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Open WebUI](/fr/local-llms/open-webui-review) — Interface de chat avec recherche documentaire intégrée',
          '[LibreChat](/fr/power-local-llm/librechat-review) — Chat multi-modèles avec fonctions d’équipe',
          '[Odysseus](/fr/power-local-llm/odysseus-review) — Espace pour chat, agents, recherche et documents',
          '[AnythingLLM](/fr/power-local-llm/anythingllm-review) — Chat documentaire avec base vectorielle, app de bureau',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Eidon AI: la shell del chat se ejecuta sin sandbox',
    seoTitle: 'Eidon AI a fondo: la shell del chat corre sin sandbox',
    intro: 'Eidon AI es una aplicación web de código abierto y autoalojada que combina un chat diario con un equipo de agentes de IA, usando proveedores de modelos que tú conectas. Su web oficial es [eidonai.app](https://eidonai.app). Esta reseña se basa en esa web, el repositorio, su documentación y sus incidencias, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Eidon AI.',
    metaDescription: 'Eidon AI: chat y agentes autoalojados. Según su documentación, la shell de los chats normales no va en sandbox. Instalación y problemas abiertos.',
    twitterDescription: 'Eidon AI: chat y agentes autoalojados. Según su documentación, la shell de los chats normales no va en sandbox. Instalación y problemas abiertos.',
    audience: 'Quien piense alojar Eidon AI y quiera saber qué pueden ejecutar los agentes, adónde van los datos y qué necesita.',
    readTime: '7 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña eidon ai',
    targetKeywords: [
      'reseña eidon ai',
      'eidon ai',
      'eidon autoalojado',
      'eidon ollama',
      'agentes de ia autoalojados',
      'eidon docker',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Eidon AI es una app autoalojada de chat y agentes cuya documentación dice que los comandos de shell y Python en conversaciones normales nunca se ejecutan en sandbox.** Funciona como una sola imagen Docker y necesita un proveedor de modelos que tú añades.',
    quickAnswerTop: {
      es: {
        question: '¿Es seguro dar acceso a la shell a Eidon AI?',
        answer: 'Concédelo con cuidado. Según la [documentación de funciones](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md), un comando aprobado en una conversación normal puede leer el directorio de datos y, con él, el almacén de credenciales.',
        bullets: [
          'Las shells de los agentes solo van en sandbox si el kernel admite Landlock o se permite bubblewrap.',
          'Los comandos piden aprobación: una vez, siempre o nunca.',
          'El autor aconseja limitar las aprobaciones de shell y python3 si el almacén guarda datos sensibles.',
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
        label: 'Antes de instalar Eidon AI',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Eidon AI?',
        anchor: 'what-is-eidon-ai',
      },
      {
        label: 'Dónde conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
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
        label: 'Quién debería buscar otra opción',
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
            text: 'Eidon AI es un contenedor Docker con interfaz de chat y hasta 25 agentes por usuario, cada uno con su navegador, memoria y archivos.',
          },
          {
            type: 'plain-terms',
            text: 'Lo ejecutas en tu ordenador o servidor, añades un modelo y chateas o entregas una tarea a un agente que navega y trabaja por ti.',
          },
        ],
        items: [
          'Licencia: AGPL-3.0, gratis; pagas tu hardware y, si los usas, el modelo o la API de búsqueda.',
          'La versión 5.1.6 salió el 10 de noviembre de 2026 y el último commit es del 13 de noviembre de 2026, así que no procede aviso de abandono.',
          'Modelos: endpoints compatibles con OpenAI o Anthropic, GitHub Copilot o una suscripción de ChatGPT; se citan Ollama y LM Studio.',
          'Mantenedor: publicado con la cuenta de GitHub Quack6765.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Reseña basada en fuentes, con fecha 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Eidon AI: no se evalúan la fiabilidad, la calidad de las respuestas ni la solidez del sandbox.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Eidon AI',
        content: '**Antes de instalar, decide qué podrán ejecutar los agentes y los chats y en qué kernel.**',
        items: [
          'Lo que la portada no destaca: habla de un sandbox propio para los agentes, pero las shells de las conversaciones normales no lo tienen.',
          'El kernel importa: según la [guía de configuración](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md), el sandbox completo de los agentes exige Linux 6.7 o posterior con Landlock. En «Files only» los agentes aún abren conexiones directas; en «Unavailable» corren sin sandbox.',
          'Problema conocido, según un usuario: una [incidencia abierta](https://github.com/Quack6765/Eidon-AI/issues/454) tras analizar la imagen v5.1.6 señala paquetes de Chromium y Next.js desactualizados. No lo hemos verificado.',
          'Alternativas: [Open WebUI](/es/local-llms/open-webui-review) o [LibreChat](/es/power-local-llm/librechat-review) si buscas sobre todo chat de equipo sin agentes autónomos.',
          'Lo que aporta esta página: las condiciones del sandbox, las descargas, las llamadas de red y las incidencias abiertas en un sitio.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Eidon AI.',
      },
      overview: {
        id: 'what-is-eidon-ai',
        title: '¿Qué es Eidon AI?',
        content: [
          '**Eidon AI ofrece dos formas de trabajar: un chat normal para preguntas sueltas y un equipo de agentes para tareas que corren solas.** Un «Chief of Staff» integrado responde, delega en otros agentes o crea nuevos.',
          'Según el [README](https://github.com/Quack6765/Eidon-AI#readme), los agentes navegan en su propio navegador, se detienen para que actúes en inicios de sesión o pagos y dejan los correos en borrador.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Eidon AI se instala con un comando de Docker o un archivo Compose; no hay instalador de escritorio, y el README anuncia una app nativa para iOS.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[eidonai.app](https://eidonai.app)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[github.com/Quack6765/Eidon-AI](https://github.com/Quack6765/Eidon-AI)',
          },
          {
            Opción: 'Imagen del contenedor',
            'Cómo conseguirlo': '`ghcr.io/quack6765/eidon-ai`',
          },
          {
            Opción: 'Móvil',
            'Cómo conseguirlo': 'Aplicación web instalable (PWA)',
          },
          {
            Opción: 'Privacidad',
            'Cómo conseguirlo': 'No se encontró política en eidonai.app',
          },
        ],
        note: 'El README muestra `docker run -d --name eidon -p 3000:3000 -v eidon-data:/app/data --shm-size=1g … ghcr.io/quack6765/eidon-ai` con tres secretos y EIDON_BASE_URL, obligatoria en producción. El comando completo está en el [README](https://github.com/Quack6765/Eidon-AI#readme).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**Necesitas una máquina con Docker; el proyecto no indica RAM mínima.**',
        ],
        columns: [
          'Punto',
          'Lo que dicen las fuentes',
        ],
        rows: [
          {
            Punto: 'Ejecución',
            'Lo que dicen las fuentes': 'Imagen Docker con un archivo SQLite',
          },
          {
            Punto: 'Memoria compartida',
            'Lo que dicen las fuentes': '1 GB recomendado para el navegador integrado',
          },
          {
            Punto: 'Memoria del navegador',
            'Lo que dicen las fuentes': 'Unos 500 MB por usuario, 120 MB por pestaña',
          },
          {
            Punto: 'Descargas de modelos',
            'Lo que dicen las fuentes': 'Unos 690 MB de Hugging Face la primera vez',
          },
          {
            Punto: 'Sandbox completo',
            'Lo que dicen las fuentes': 'Kernel Linux 6.7+ con Landlock',
          },
        ],
        note: 'Cifras de la [guía de configuración](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md). Las descargas cubren la memoria semántica, los títulos y el dictado sin conexión; el hardware del modelo de chat va aparte.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Estas funciones figuran en el README y la documentación; ninguna se ha probado.**',
        ],
        items: [
          '**Agentes.** Se escriben y se reparten el trabajo; puedes ver y tomar el control de su navegador.',
          '**Memoria.** El modelo la propone y solo se guarda si la apruebas.',
          '**Investigación y búsqueda.** Investigación profunda con plan editable; búsqueda con Exa (por defecto, sin clave), Tavily o tu SearXNG.',
          '**Automatizaciones.** Ejecuciones programadas o únicas con historial y avisos al móvil.',
          '**Voz.** Reconocimiento del navegador, modelo sin conexión para inglés, francés y español, o servicios externos.',
          '**Extensiones.** Servidores MCP, skills reutilizables y personajes.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la documentación, Eidon no llama a ningún servicio propio; el tráfico va a tus proveedores, servidores MCP, la búsqueda y las páginas que visites, además de las descargas de Hugging Face.** Con la búsqueda Exa por defecto, las consultas van a Exa.',
          'Las credenciales guardadas se cifran, pero según la [guía de configuración](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md) la base de datos no: chats, recuerdos y adjuntos se pueden leer en el volumen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del proyecto, no una auditoría. Un enlace para compartir da acceso de lectura a la conversación y sus adjuntos a cualquiera que tenga la URL.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Aficionados al homelab** que usan Docker y quieren chat y agentes en un contenedor.',
          '**Hogares o equipos pequeños** que necesitan cuentas separadas con datos privados.',
          '**Usuarios de varios proveedores** que cambian de modelo por chat o agente.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quién debería buscar otra opción',
        items: [
          '**Quien quiera que los agentes lleguen a la red doméstica:** el sandbox activo la bloquea, y una [petición de excepciones](https://github.com/Quack6765/Eidon-AI/issues/452) seguía abierta el día de la lectura.',
          '**Quien guarde secretos sensibles** y piense aprobar comandos de shell amplios.',
          '**Quien espere una app de escritorio** de un clic en lugar de Docker.',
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
            App: '[Open WebUI](/es/local-llms/open-webui-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            'Precio / licencia': 'Gratis / Open WebUI License',
            'Diferencia principal': 'Interfaz de chat con búsqueda documental integrada',
          },
          {
            App: '[LibreChat](/es/power-local-llm/librechat-review)',
            Plataformas: 'Web',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Chat multimodelo con funciones de equipo',
          },
          {
            App: '[Odysseus](/es/power-local-llm/odysseus-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / AGPL-3.0',
            'Diferencia principal': 'Espacio para chat, agentes, investigación y documentos',
          },
          {
            App: '[AnythingLLM](/es/power-local-llm/anythingllm-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia principal': 'Chat con documentos, base vectorial y app de escritorio',
          },
        ],
        note: 'Comprueba precio, licencia y plataformas en la página de cada app; PromptQuorum no las ha probado frente a Eidon AI.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede Eidon AI usar un modelo local?',
            a: 'Sí, según el README, con Ollama o LM Studio en tu equipo. Los preajustes incluyen Ollama Cloud pero no Ollama local; añade un perfil compatible con OpenAI con su URL base.',
          },
          {
            q: '¿Funciona en Unraid?',
            a: 'Según la [guía de configuración](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md), los kernels de Unraid no tienen Landlock; la alternativa bubblewrap requiere dos opciones de seguridad de Docker y solo aísla archivos. Esas opciones desactivan el filtro de llamadas al sistema de Docker y el enmascaramiento de /proc en el contenedor; lee antes esa sección.',
          },
          {
            q: '¿Vale una suscripción de ChatGPT en lugar de una clave API?',
            a: 'La documentación ofrece un inicio de sesión no oficial que OpenAI puede cambiar sin aviso, sujeto a las condiciones de tu plan.',
          },
          {
            q: '¿Hay dictado sin conexión en español?',
            a: 'Sí, el modelo integrado cubre inglés, francés y español, sin detección automática del idioma.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Eidon AI reúne chat, agentes, navegación y automatizaciones en un contenedor autoalojado y explica abiertamente los límites del sandbox. Importan: las shells de los chats normales no están aisladas, el sandbox de los agentes depende del kernel y un usuario informa de paquetes desactualizados en la imagen actual. PromptQuorum no lo ha probado.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[eidonai.app](https://eidonai.app), leído el 25 de diciembre de 2026',
          '[README](https://github.com/Quack6765/Eidon-AI#readme), [funciones](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md), [configuración](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md) y [proveedores](https://github.com/Quack6765/Eidon-AI/blob/main/docs/providers.md), leídos el 25 de diciembre de 2026',
          '[Versión v5.1.6](https://github.com/Quack6765/Eidon-AI/releases/tag/v5.1.6)',
          '[Incidencia 454](https://github.com/Quack6765/Eidon-AI/issues/454) e [incidencia 452](https://github.com/Quack6765/Eidon-AI/issues/452), leídas el 25 de diciembre de 2026',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Open WebUI](/es/local-llms/open-webui-review) — Interfaz de chat con búsqueda documental integrada',
          '[LibreChat](/es/power-local-llm/librechat-review) — Chat multimodelo con funciones de equipo',
          '[Odysseus](/es/power-local-llm/odysseus-review) — Espacio para chat, agentes, investigación y documentos',
          '[AnythingLLM](/es/power-local-llm/anythingllm-review) — Chat con documentos, base vectorial y app de escritorio',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Eidon AI: o shell do chat roda sem sandbox',
    seoTitle: 'Eidon AI em análise: o shell do chat roda sem sandbox',
    intro: 'O Eidon AI é um aplicativo web de código aberto e auto-hospedado que junta um chat do dia a dia a uma equipe de agentes de IA, usando provedores de modelos que você conecta. O site oficial é [eidonai.app](https://eidonai.app). Esta análise se baseia no site, no repositório, na documentação e nas issues, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Eidon AI.',
    metaDescription: 'Eidon AI: chat e agentes auto-hospedados. Segundo a documentação, o shell dos chats comuns não roda em sandbox. Instalação e problemas em aberto.',
    twitterDescription: 'Eidon AI: chat e agentes auto-hospedados. Segundo a documentação, o shell dos chats comuns não roda em sandbox. Instalação e problemas em aberto.',
    audience: 'Quem pensa em hospedar o Eidon AI e quer saber o que os agentes podem executar, para onde vão os dados e o que é preciso.',
    readTime: '7 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise eidon ai',
    targetKeywords: [
      'análise eidon ai',
      'eidon ai',
      'eidon auto-hospedado',
      'eidon ollama',
      'agentes de ia auto-hospedados',
      'eidon docker',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**O Eidon AI é um app auto-hospedado de chat e agentes cuja documentação diz que comandos de shell e Python em conversas comuns nunca rodam em sandbox.** Ele roda como uma única imagem Docker e precisa de um provedor de modelo que você adiciona.',
    quickAnswerTop: {
      pt: {
        question: 'É seguro dar acesso ao shell ao Eidon AI?',
        answer: 'Conceda com cautela. Segundo a [documentação de recursos](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md), um comando aprovado numa conversa comum pode ler o diretório de dados e, com ele, o cofre de credenciais.',
        bullets: [
          'Os shells dos agentes só ficam em sandbox se o kernel suportar Landlock ou se o bubblewrap for permitido.',
          'Os comandos pedem aprovação: uma vez, sempre ou nunca.',
          'O autor recomenda limitar as aprovações de shell e python3 se o cofre guardar algo sensível.',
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
        label: 'Antes de instalar o Eidon AI',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Eidon AI?',
        anchor: 'what-is-eidon-ai',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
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
        label: 'Quem deve procurar outra opção',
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
        label: 'Leia também',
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
            text: 'O Eidon AI é um contêiner Docker com interface de chat e até 25 agentes por usuário, cada um com navegador, memória e arquivos próprios.',
          },
          {
            type: 'plain-terms',
            text: 'Você o roda no seu computador ou servidor, adiciona um modelo e conversa ou entrega uma tarefa a um agente que navega e trabalha por você.',
          },
        ],
        items: [
          'Licença: AGPL-3.0, gratuito; você paga o hardware e, se usar, o modelo ou a API de busca.',
          'A versão 5.1.6 saiu em 10 de novembro de 2026 e o último commit é de 13 de novembro de 2026, então não cabe aviso de abandono.',
          'Modelos: endpoints compatíveis com OpenAI ou Anthropic, GitHub Copilot ou assinatura do ChatGPT; Ollama e LM Studio são citados.',
          'Mantenedor: publicado pela conta Quack6765 no GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Análise baseada em fontes, datada de 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Eidon AI: confiabilidade, qualidade das respostas e força do sandbox não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Eidon AI',
        content: '**Antes de instalar, decida o que agentes e chats poderão executar e em qual kernel.**',
        items: [
          'O que a página inicial não destaca: ela fala em sandbox próprio para os agentes, mas os shells das conversas comuns não têm um.',
          'O kernel importa: segundo o [guia de configuração](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md), o sandbox completo dos agentes exige Linux 6.7 ou mais novo com Landlock. Em “Files only” os agentes ainda abrem conexões diretas; em “Unavailable” rodam sem sandbox.',
          'Problema conhecido, segundo um usuário: uma [issue aberta](https://github.com/Quack6765/Eidon-AI/issues/454), após varredura da imagem v5.1.6, aponta pacotes Chromium e Next.js desatualizados. Não verificamos.',
          'Alternativas: [Open WebUI](/pt/local-llms/open-webui-review) ou [LibreChat](/pt/power-local-llm/librechat-review) se o foco é chat em equipe sem agentes autônomos.',
          'O que esta página acrescenta: as condições do sandbox, os downloads, as chamadas de rede e as issues abertas num só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Eidon AI.',
      },
      overview: {
        id: 'what-is-eidon-ai',
        title: 'O que é o Eidon AI?',
        content: [
          '**O Eidon AI oferece dois modos: um chat comum para perguntas pontuais e uma equipe de agentes para tarefas que rodam sozinhas.** Um “Chief of Staff” embutido responde, delega a outros agentes ou cria novos.',
          'Segundo o [README](https://github.com/Quack6765/Eidon-AI#readme), os agentes navegam no próprio navegador, param para você em logins ou pagamentos e deixam e-mails como rascunho.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**O Eidon AI é instalado com um comando Docker ou arquivo Compose; não há instalador para computador, e o README anuncia um app nativo para iOS.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Site',
            'Como obter': '[eidonai.app](https://eidonai.app)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[github.com/Quack6765/Eidon-AI](https://github.com/Quack6765/Eidon-AI)',
          },
          {
            Opção: 'Imagem do contêiner',
            'Como obter': '`ghcr.io/quack6765/eidon-ai`',
          },
          {
            Opção: 'Celular',
            'Como obter': 'Aplicativo web instalável (PWA)',
          },
          {
            Opção: 'Privacidade',
            'Como obter': 'Nenhuma política encontrada em eidonai.app',
          },
        ],
        note: 'O README mostra `docker run -d --name eidon -p 3000:3000 -v eidon-data:/app/data --shm-size=1g … ghcr.io/quack6765/eidon-ai` com três segredos e EIDON_BASE_URL, obrigatória em produção. O comando completo está no [README](https://github.com/Quack6765/Eidon-AI#readme).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**É preciso uma máquina com Docker; o projeto não informa RAM mínima.**',
        ],
        columns: [
          'Item',
          'O que dizem as fontes',
        ],
        rows: [
          {
            Item: 'Execução',
            'O que dizem as fontes': 'Imagem Docker com um arquivo SQLite',
          },
          {
            Item: 'Memória compartilhada',
            'O que dizem as fontes': '1 GB recomendado para o navegador embutido',
          },
          {
            Item: 'Memória do navegador',
            'O que dizem as fontes': 'Cerca de 500 MB por usuário, 120 MB por aba',
          },
          {
            Item: 'Downloads de modelos',
            'O que dizem as fontes': 'Cerca de 690 MB do Hugging Face no 1º uso',
          },
          {
            Item: 'Sandbox completo',
            'O que dizem as fontes': 'Kernel Linux 6.7+ com Landlock',
          },
        ],
        note: 'Números do [guia de configuração](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md). Os downloads cobrem memória semântica, títulos e ditado offline; o hardware do modelo de chat é à parte.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Estes recursos estão no README e na documentação; nenhum foi testado.**',
        ],
        items: [
          '**Agentes.** Trocam mensagens e repassam trabalho; você pode ver e assumir o navegador deles.',
          '**Memória.** Proposta pelo modelo e salva só com a sua aprovação.',
          '**Pesquisa e busca.** Pesquisa profunda com plano editável; busca via Exa (padrão, sem chave), Tavily ou seu SearXNG.',
          '**Automações.** Execuções agendadas ou únicas, com histórico e alertas no celular.',
          '**Voz.** Reconhecimento do navegador, modelo offline para inglês, francês e espanhol, ou serviços externos.',
          '**Extensões.** Servidores MCP, skills reutilizáveis e personas.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a documentação, o Eidon não chama nenhum serviço próprio; o tráfego vai aos seus provedores, servidores MCP, à busca e às páginas visitadas, além dos downloads do Hugging Face.** Com a busca Exa padrão, as consultas vão para a Exa.',
          'Credenciais salvas são criptografadas, mas, segundo o [guia de configuração](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md), o banco não: conversas, memórias e anexos ficam legíveis no volume.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto, não uma auditoria. Um link de compartilhamento dá leitura da conversa e dos anexos a qualquer pessoa com a URL.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Quem mantém um homelab** com Docker e quer chat e agentes num contêiner.',
          '**Famílias ou equipes pequenas** que precisam de contas separadas com dados privados.',
          '**Usuários de vários provedores** que trocam de modelo por chat ou agente.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Quem deve procurar outra opção',
        items: [
          '**Quem quer que os agentes acessem a rede de casa:** o sandbox ativo a bloqueia, e um [pedido de exceções](https://github.com/Quack6765/Eidon-AI/issues/452) estava aberto no dia da leitura.',
          '**Quem guarda segredos sensíveis** e pretende aprovar comandos de shell amplos.',
          '**Quem espera um app de computador** com um clique em vez de Docker.',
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
            App: '[Open WebUI](/pt/local-llms/open-webui-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            'Preço / licença': 'Grátis / Open WebUI License',
            'Principal diferença': 'Interface de chat com busca em documentos integrada',
          },
          {
            App: '[LibreChat](/pt/power-local-llm/librechat-review)',
            Plataformas: 'Web',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Chat multimodelo com recursos de equipe',
          },
          {
            App: '[Odysseus](/pt/power-local-llm/odysseus-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / AGPL-3.0',
            'Principal diferença': 'Espaço para chat, agentes, pesquisa e documentos',
          },
          {
            App: '[AnythingLLM](/pt/power-local-llm/anythingllm-review)',
            Plataformas: 'Mac, Windows, Linux, Web',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Chat com documentos, base vetorial e app desktop',
          },
        ],
        note: 'Confira preço, licença e plataformas na página de cada app; a PromptQuorum não as testou contra o Eidon AI.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Eidon AI pode usar um modelo local?',
            a: 'Sim, segundo o README, com Ollama ou LM Studio na sua máquina. Os presets trazem o Ollama Cloud, mas não o Ollama local; crie um perfil compatível com OpenAI com a URL base.',
          },
          {
            q: 'Funciona no Unraid?',
            a: 'Segundo o [guia de configuração](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md), os kernels do Unraid não têm Landlock; a alternativa bubblewrap exige duas opções de segurança do Docker e isola só arquivos. Essas opções desligam o filtro de chamadas de sistema do Docker e o mascaramento do /proc no contêiner; leia essa seção antes.',
          },
          {
            q: 'Posso usar a assinatura do ChatGPT em vez de chave de API?',
            a: 'A documentação oferece um login não oficial que a OpenAI pode mudar sem aviso, sujeito aos termos do seu plano.',
          },
          {
            q: 'Há ditado offline em português?',
            a: 'Não com o modelo embutido, que cobre inglês, francês e espanhol. Para português, restam o reconhecimento do navegador ou um serviço externo.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Eidon AI reúne chat, agentes, navegação e automações num contêiner auto-hospedado e explica abertamente os limites do sandbox. Eles pesam: shells de chats comuns sem isolamento, sandbox dos agentes dependente do kernel e pacotes desatualizados relatados por um usuário na imagem atual. A PromptQuorum não o testou.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[eidonai.app](https://eidonai.app), lido em 25 de dezembro de 2026',
          '[README](https://github.com/Quack6765/Eidon-AI#readme), [recursos](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md), [configuração](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md) e [provedores](https://github.com/Quack6765/Eidon-AI/blob/main/docs/providers.md), lidos em 25 de dezembro de 2026',
          '[Versão v5.1.6](https://github.com/Quack6765/Eidon-AI/releases/tag/v5.1.6)',
          '[Issue 454](https://github.com/Quack6765/Eidon-AI/issues/454) e [issue 452](https://github.com/Quack6765/Eidon-AI/issues/452), lidas em 25 de dezembro de 2026',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Open WebUI](/pt/local-llms/open-webui-review) — Interface de chat com busca em documentos integrada',
          '[LibreChat](/pt/power-local-llm/librechat-review) — Chat multimodelo com recursos de equipe',
          '[Odysseus](/pt/power-local-llm/odysseus-review) — Espaço para chat, agentes, pesquisa e documentos',
          '[AnythingLLM](/pt/power-local-llm/anythingllm-review) — Chat com documentos, base vetorial e app desktop',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Eidon AIレビュー：通常チャットのシェルは隔離されません',
    seoTitle: 'Eidon AIレビュー：通常チャットのシェルは隔離されません',
    intro: 'Eidon AIは、日常のチャットとAIエージェントのチームを組み合わせた、オープンソースのセルフホスト型Webアプリです。モデルの提供元は自分で接続します。公式サイトは[eidonai.app](https://eidonai.app)です。このレビューは公式サイト、リポジトリ、ドキュメント、Issue（2026年12月25日確認）に基づいており、PromptQuorumはEidon AIをインストールも検証もしていません。',
    metaDescription: 'Eidon AIレビュー：セルフホスト型のチャット兼エージェントアプリ。公式文書では、通常の会話のシェルコマンドはサンドボックス化されません。導入と未解決の課題を整理。',
    twitterDescription: 'Eidon AIレビュー：セルフホスト型のチャット兼エージェントアプリ。公式文書では、通常の会話のシェルコマンドはサンドボックス化されません。導入と未解決の課題を整理。',
    audience: 'Eidon AIを自分で運用する前に、エージェントが何を実行でき、データがどこへ送られ、何が必要かを知りたい人向けです。',
    readTime: '7分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Eidon AI レビュー',
    targetKeywords: [
      'Eidon AI レビュー',
      'Eidon AI',
      'Eidon セルフホスト',
      'Eidon Ollama',
      'セルフホスト AIエージェント',
      'Eidon Docker',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Eidon AIはセルフホスト型のチャット兼エージェントアプリで、公式文書によると通常の会話のシェルやPythonのコマンドはサンドボックスで実行されません。** 1つのDockerイメージで動き、自分で追加するモデル提供元が必要です。',
    quickAnswerTop: {
      ja: {
        question: 'Eidon AIにシェル権限を与えても安全ですか？',
        answer: '慎重に扱ってください。[機能の文書](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md)によると、通常の会話で承認したコマンドはデータディレクトリを読めるため、認証情報の保管庫も読めます。',
        bullets: [
          'エージェント（ボット）のシェルは、カーネルがLandlockに対応するか、bubblewrapが使える場合にのみ隔離されます。',
          'コマンドは事前に承認を求め、一度・常に・拒否から選べます。',
          '開発者は、保管庫に重要な情報がある場合はシェルとpython3の承認範囲を狭くするよう勧めています。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Eidon AIをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Eidon AIとは',
        anchor: 'what-is-eidon-ai',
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
        label: '情報源で確認できる機能',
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
        label: '他を検討したほうがよい人',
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
            text: 'Eidon AIは、チャット画面と利用者ごとに最大25のエージェント（それぞれ専用のブラウザー・記憶・ファイル）を備えた1つのDockerコンテナです。',
          },
          {
            type: 'plain-terms',
            text: '自分のPCやサーバーで動かしてモデルを追加し、会話するか、ブラウザー操作を含む作業をエージェントに任せます。',
          },
        ],
        items: [
          'ライセンスはAGPL-3.0で無料です。ハードウェアと、有料モデルや検索APIを使う場合の費用は自己負担です。',
          'バージョン5.1.6は2026年11月10日公開、最新コミットは2026年11月13日のため、更新停止の警告は不要です。',
          'モデル：OpenAI互換・Anthropic互換の接続先、GitHub Copilot、ChatGPTのサブスクリプション。OllamaとLM Studioも挙げられています。',
          'メンテナー：GitHubアカウントQuack6765で公開されています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日時点の情報源に基づくレビューです。PromptQuorumはEidon AIをインストールも検証もしていないため、安定性、回答品質、隔離の強さは評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Eidon AIをインストールする前に',
        content: '**インストール前に、エージェントとチャットに何を実行させるか、どのカーネルで動かすかを決めてください。**',
        items: [
          'トップページが強調していない点：エージェントは専用のサンドボックスを持つと説明していますが、通常の会話のシェルは隔離されません。',
          'カーネルが重要：[設定ガイド](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md)によると、完全なボット用サンドボックスにはLandlock対応のLinux 6.7以降が必要です。「Files only」ではボットが直接通信でき、「Unavailable」ではサンドボックスなしで動きます。',
          '利用者からの既知の報告：v5.1.6イメージのスキャン結果として、ChromiumとNext.jsの古いパッケージを指摘する[未解決のIssue](https://github.com/Quack6765/Eidon-AI/issues/454)があります。内容は検証していません。',
          '代替案：自律エージェントより複数人のチャットが目的なら、[Open WebUI](/ja/local-llms/open-webui-review)や[LibreChat](/ja/power-local-llm/librechat-review)。',
          'このページが加える点：サンドボックスの条件、ダウンロードと通信先、未解決の報告をまとめています。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはEidon AIをインストールも検証もしていません。',
      },
      overview: {
        id: 'what-is-eidon-ai',
        title: 'Eidon AIとは',
        content: [
          '**Eidon AIには、単発の質問向けの通常チャットと、自動で作業するエージェントチームの2つの使い方があります。** 内蔵の「Chief of Staff」が回答し、他のエージェントに任せたり新しく作ったりします。',
          '[README](https://github.com/Quack6765/Eidon-AI#readme)によると、エージェントは専用ブラウザーで閲覧し、ログインや支払いの場面では利用者に操作を求め、送信するメールは下書きで提示します。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Eidon AIはDockerコマンドかComposeファイルで導入します。デスクトップ用インストーラーはなく、READMEはネイティブのiOSアプリを予定としています。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': '公式サイト',
            '入手先': '[eidonai.app](https://eidonai.app)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[github.com/Quack6765/Eidon-AI](https://github.com/Quack6765/Eidon-AI)',
          },
          {
            '項目': 'コンテナイメージ',
            '入手先': '`ghcr.io/quack6765/eidon-ai`',
          },
          {
            '項目': 'スマートフォン',
            '入手先': 'インストール可能なWebアプリ（PWA）',
          },
          {
            '項目': 'プライバシー方針',
            '入手先': 'eidonai.appには見当たりません',
          },
        ],
        note: 'READMEは `docker run -d --name eidon -p 3000:3000 -v eidon-data:/app/data --shm-size=1g … ghcr.io/quack6765/eidon-ai` に3つのシークレットと、本番で必須のEIDON_BASE_URLを指定する例を示しています。完全なコマンドは[README](https://github.com/Quack6765/Eidon-AI#readme)を参照してください。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**Dockerが動くマシンが必要です。最低RAMは示されていません。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': '実行環境',
            '情報源の記載': 'Dockerイメージと1つのSQLiteファイル',
          },
          {
            '項目': '共有メモリ',
            '情報源の記載': '内蔵ブラウザー用に1 GBを推奨',
          },
          {
            '項目': 'ブラウザー用メモリ',
            '情報源の記載': '利用者ごとに約500 MB、追加タブは約120 MB',
          },
          {
            '項目': 'モデルの取得',
            '情報源の記載': '初回にHugging Faceから約690 MB',
          },
          {
            '項目': '完全な隔離',
            '情報源の記載': 'Landlock対応のLinuxカーネル6.7以上',
          },
        ],
        note: '数値は[設定ガイド](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md)によります。取得するのは意味検索、会話タイトル、オフライン音声認識用のモデルで、チャット用モデルのハードウェアは別です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: [
          '**以下はREADMEと文書の記載で、検証はしていません。**',
        ],
        items: [
          '**エージェント。** 互いに連絡して作業を引き継ぎ、ブラウザーは見守りや操作の引き取りができます。',
          '**記憶。** モデルが提案し、承認した内容だけが保存されます。',
          '**調査と検索。** 計画を編集できるディープリサーチ。検索はExa（既定、キー不要）、Tavily、自前のSearXNG。',
          '**自動化。** 予約実行や1回限りの実行、履歴とスマホ通知。',
          '**音声。** ブラウザー認識、英語・フランス語・スペイン語のオフラインモデル、または外部サービス。',
          '**拡張。** MCPサーバー、再利用できるスキル、ペルソナ。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**文書によると、EidonはEidon運営のサービスを呼び出さず、通信先は設定した提供元、MCPサーバー、検索、閲覧ページと、Hugging Faceからの取得です。** 既定のExa検索では検索語がExaに送られます。',
          '保存された認証情報は暗号化されますが、[設定ガイド](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md)によるとデータベース自体は暗号化されず、会話・記憶・添付はボリューム上で読めます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これはプロジェクトの記述で、監査結果ではありません。共有リンクは、URLを知る人なら誰でも会話と添付を閲覧できます。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**自宅サーバー利用者**で、チャットとエージェントを1つのコンテナにまとめたい人。',
          '**家族や小さなチーム**で、データを分けたアカウントが必要な場合。',
          '**複数の提供元**を会話やエージェントごとに使い分けたい人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '他を検討したほうがよい人',
        items: [
          '**エージェントに家庭内の機器へ接続させたい人**：有効なサンドボックスはローカルネットワークを遮断し、例外を求める[要望](https://github.com/Quack6765/Eidon-AI/issues/452)は確認日の時点で未解決でした。',
          '**重要な秘密情報を保存し**、チャットで広いシェル権限を承認する予定の人。',
          '**Dockerではなくワンクリックのデスクトップアプリ**を求める人。',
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
            'アプリ': '[Open WebUI](/ja/local-llms/open-webui-review)',
            '対応環境': 'Mac, Windows, Linux, Web',
            '価格 / ライセンス': '無料 / Open WebUI License',
            '主な違い': '文書検索を内蔵したチャットUI',
          },
          {
            'アプリ': '[LibreChat](/ja/power-local-llm/librechat-review)',
            '対応環境': 'Web',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'チーム機能を備えたマルチモデルチャット',
          },
          {
            'アプリ': '[Odysseus](/ja/power-local-llm/odysseus-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / AGPL-3.0',
            '主な違い': 'チャット・エージェント・調査・文書の作業環境',
          },
          {
            'アプリ': '[AnythingLLM](/ja/power-local-llm/anythingllm-review)',
            '対応環境': 'Mac, Windows, Linux, Web',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'ベクトルDB内蔵の文書チャット、デスクトップ版あり',
          },
        ],
        note: '価格・ライセンス・対応環境は各アプリの公式ページで確認してください。PromptQuorumはEidon AIとの比較テストをしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ローカルモデルは使えますか？',
            a: 'READMEによると、自分のマシンのOllamaやLM Studioを利用できます。プリセットはOllama Cloudのみでローカル用はないため、ベースURLを指定してOpenAI互換のプロファイルを追加してください。',
          },
          {
            q: 'Unraidで動きますか？',
            a: '[設定ガイド](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md)によると、UnraidのカーネルにはLandlockがなく、代替のbubblewrapにはDockerのセキュリティオプション2つが必要で、隔離はファイルのみです。これらのオプションはコンテナに対するDockerのシステムコールフィルターと/procの保護を無効にするため、先に該当の説明を読んでください。',
          },
          {
            q: 'APIキーの代わりにChatGPTの契約を使えますか？',
            a: '文書は非公式のサインイン方式を提供しています。OpenAIが予告なく変更する可能性があり、利用はプランの規約に従います。',
          },
          {
            q: '日本語のオフライン音声入力はできますか？',
            a: '内蔵のオフラインモデルは英語・フランス語・スペイン語のみです。日本語はブラウザーの認識か外部サービスを使うことになります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Eidon AIはチャット、エージェント、閲覧、自動化を1つのセルフホストコンテナにまとめ、サンドボックスの限界も文書で明示しています。通常チャットのシェルは隔離されず、ボットの隔離はカーネル次第で、現行イメージには古いパッケージの利用者報告があります。PromptQuorumは検証していません。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[eidonai.app](https://eidonai.app)、2026年12月25日確認',
          '[README](https://github.com/Quack6765/Eidon-AI#readme)、[機能](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md)、[設定](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md)、[提供元](https://github.com/Quack6765/Eidon-AI/blob/main/docs/providers.md)、2026年12月25日確認',
          '[リリースv5.1.6](https://github.com/Quack6765/Eidon-AI/releases/tag/v5.1.6)',
          '[Issue 454](https://github.com/Quack6765/Eidon-AI/issues/454)と[Issue 452](https://github.com/Quack6765/Eidon-AI/issues/452)、2026年12月25日確認',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Open WebUI](/ja/local-llms/open-webui-review) — 文書検索を内蔵したチャットUI',
          '[LibreChat](/ja/power-local-llm/librechat-review) — チーム機能を備えたマルチモデルチャット',
          '[Odysseus](/ja/power-local-llm/odysseus-review) — チャット・エージェント・調査・文書の作業環境',
          '[AnythingLLM](/ja/power-local-llm/anythingllm-review) — ベクトルDB内蔵の文書チャット、デスクトップ版あり',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Eidon AI 评测：普通对话中的命令不经沙箱',
    seoTitle: 'Eidon AI 评测：普通对话中的 Shell 命令不经沙箱',
    intro: 'Eidon AI 是一款开源的自托管网页应用，把日常聊天和一组 AI 智能体结合在一起，模型服务商由你自行接入。官网是 [eidonai.app](https://eidonai.app)。本文依据官网、代码仓库、文档和问题跟踪页（2026年12月25日阅读），PromptQuorum 未安装或测试过 Eidon AI。',
    metaDescription: 'Eidon AI 评测：自托管的聊天与智能体应用。官方文档称普通对话中的 Shell 命令不在沙箱中运行。本文整理安装要求、本地模型接入方法、数据流向和尚未解决的问题。',
    twitterDescription: 'Eidon AI 评测：自托管的聊天与智能体应用。官方文档称普通对话中的 Shell 命令不在沙箱中运行。本文整理安装要求、本地模型接入方法、数据流向和尚未解决的问题。',
    audience: '打算自行部署 Eidon AI，想了解智能体能执行什么、数据去向和所需条件的读者。',
    readTime: '阅读约7分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Eidon AI 评测',
    targetKeywords: [
      'Eidon AI 评测',
      'Eidon AI',
      'Eidon 自托管',
      'Eidon Ollama',
      '自托管 AI 智能体',
      'Eidon Docker',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Eidon AI 是一款自托管的聊天与智能体应用，其文档写明：普通对话中的 Shell 和 Python 命令从不在沙箱中运行。** 它以单个 Docker 镜像运行，需要你添加模型服务商。',
    quickAnswerTop: {
      zh: {
        question: '给 Eidon AI 开放 Shell 权限安全吗？',
        answer: '请谨慎授权。据[功能文档](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md)，在普通对话中批准的命令可以读取数据目录，也就能读到存放凭据的保险库。',
        bullets: [
          '智能体（机器人）的 Shell 只有在内核支持 Landlock 或允许 bubblewrap 时才被隔离。',
          '命令执行前会请求批准：仅一次、始终或拒绝。',
          '作者建议：若保险库存有敏感内容，应收紧 shell 和 python3 的批准范围。',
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
        label: '安装 Eidon AI 之前',
        anchor: 'before-you-install',
      },
      {
        label: '什么是 Eidon AI？',
        anchor: 'what-is-eidon-ai',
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
        label: '来源确认的功能',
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
        label: '哪些人应另选',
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
        label: '参考来源',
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
            text: 'Eidon AI 是一个 Docker 容器，提供聊天界面，每位用户最多 25 个智能体，各有独立的浏览器、记忆和文件。',
          },
          {
            type: 'plain-terms',
            text: '在自己的电脑或服务器上运行，添加模型后，可以直接聊天，或把任务交给会上网操作的智能体。',
          },
        ],
        items: [
          '许可证为 AGPL-3.0，免费；硬件以及付费模型或搜索 API 的费用由你承担。',
          '5.1.6 版于2026年11月10日发布，最近一次提交为2026年11月13日，因此无需停更提醒。',
          '模型：OpenAI 兼容或 Anthropic 兼容接口、GitHub Copilot 或 ChatGPT 订阅；文档提到 Ollama 和 LM Studio。',
          '维护者：以 GitHub 账号 Quack6765 发布。',
        ],
        callouts: [
          {
            type: 'note',
            text: '本文为2026年12月25日的资料型评测。PromptQuorum 未安装或测试 Eidon AI，因此不评价稳定性、回答质量和沙箱强度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Eidon AI 之前',
        content: '**安装前先决定允许智能体和对话执行什么，以及用什么内核。**',
        items: [
          '官网首页没有重点说明的一点：首页称智能体有各自的沙箱，但普通对话里的 Shell 并没有沙箱。',
          '内核很关键：据[配置指南](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md)，完整的机器人沙箱需要带 Landlock 的 Linux 6.7 或更高版本。状态为“Files only”时机器人仍可直接联网；为“Unavailable”时则无沙箱运行。',
          '用户报告的已知问题：一个[未关闭的 issue](https://github.com/Quack6765/Eidon-AI/issues/454)称，对 v5.1.6 镜像扫描发现 Chromium 和 Next.js 包过旧。我们未核实其结论。',
          '替代方案：如果主要需要团队聊天而非自主智能体，可看 [Open WebUI](/zh/local-llms/open-webui-review) 或 [LibreChat](/zh/power-local-llm/librechat-review)。',
          '本页补充的内容：集中说明沙箱条件、下载与网络请求以及未解决的报告。',
        ],
        note: '阅读日期为2026年12月25日；PromptQuorum 未安装或测试 Eidon AI。',
      },
      overview: {
        id: 'what-is-eidon-ai',
        title: '什么是 Eidon AI？',
        content: [
          '**Eidon AI 有两种用法：处理单个问题的普通聊天，以及自行完成任务的智能体团队。** 内置的 “Chief of Staff” 会直接回答、分派给其他智能体或新建智能体。',
          '据 [README](https://github.com/Quack6765/Eidon-AI#readme)，智能体使用自己的浏览器上网，遇到登录或付款时暂停让你操作，外发邮件先生成草稿。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Eidon AI 通过 Docker 命令或 Compose 文件安装；没有桌面安装包，README 称原生 iOS 应用即将推出。**',
        ],
        columns: [
          '项目',
          '获取方式',
        ],
        rows: [
          {
            '项目': '官网',
            '获取方式': '[eidonai.app](https://eidonai.app)',
          },
          {
            '项目': '源代码',
            '获取方式': '[github.com/Quack6765/Eidon-AI](https://github.com/Quack6765/Eidon-AI)',
          },
          {
            '项目': '容器镜像',
            '获取方式': '`ghcr.io/quack6765/eidon-ai`',
          },
          {
            '项目': '手机',
            '获取方式': '可安装的网页应用（PWA）',
          },
          {
            '项目': '隐私政策',
            '获取方式': 'eidonai.app 上未找到',
          },
        ],
        note: 'README 给出 `docker run -d --name eidon -p 3000:3000 -v eidon-data:/app/data --shm-size=1g … ghcr.io/quack6765/eidon-ai`，并需设置三个密钥和生产环境必填的 EIDON_BASE_URL。完整命令见 [README](https://github.com/Quack6765/Eidon-AI#readme)。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '系统要求',
        content: [
          '**需要一台能运行 Docker 的机器；项目未给出最低内存。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': '运行方式',
            '来源说明': 'Docker 镜像加单个 SQLite 文件',
          },
          {
            '项目': '共享内存',
            '来源说明': '内置浏览器建议 1 GB',
          },
          {
            '项目': '浏览器内存',
            '来源说明': '每用户约 500 MB，每多一个标签约 120 MB',
          },
          {
            '项目': '模型下载',
            '来源说明': '首次使用从 Hugging Face 下载约 690 MB',
          },
          {
            '项目': '完整沙箱',
            '来源说明': '带 Landlock 的 Linux 内核 6.7+',
          },
        ],
        note: '数据来自[配置指南](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md)。下载内容用于语义回忆、对话标题和离线语音识别；聊天模型所需硬件另算。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下功能出自 README 和文档，均未实测。**',
        ],
        items: [
          '**智能体。** 彼此发消息、交接工作；你可以观看并接管它们的浏览器。',
          '**记忆。** 由模型提议，经你同意后才保存。',
          '**研究与搜索。** 计划可编辑的深度研究；搜索使用 Exa（默认，无需密钥）、Tavily 或自建 SearXNG。',
          '**自动化。** 定时或一次性任务，带历史记录和手机提醒。',
          '**语音。** 浏览器识别、支持英法西三语的离线模型，或外部服务。',
          '**扩展。** MCP 服务器、可复用技能和角色设定。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据文档，Eidon 不调用任何自营服务；流量发往你配置的服务商、MCP 服务器、搜索和访问的网页，另有 Hugging Face 下载。** 使用默认的 Exa 搜索时，查询词会发给 Exa。',
          '保存的凭据经过加密，但[配置指南](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md)指出数据库本身未加密，聊天、记忆和附件在存储卷上可直接读取。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为项目方表述，并非审计结论。分享链接会让任何持有该网址的人读取对话及其附件。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合哪些人',
        items: [
          '**自建家庭服务器的用户**，想用一个容器同时获得聊天和智能体。',
          '**家庭或小团队**，需要数据彼此隔离的独立账号。',
          '**使用多家服务商的人**，按对话或智能体切换模型。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '哪些人应另选',
        items: [
          '**需要智能体访问家庭内网服务的人**：启用的沙箱会屏蔽局域网，要求增加例外的[功能请求](https://github.com/Quack6765/Eidon-AI/issues/452)在阅读当天仍未关闭。',
          '**保存敏感密钥**又打算在对话中批准大范围 Shell 命令的人。',
          '**想要一键桌面应用**而非 Docker 部署的人。',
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
            '应用': '[Open WebUI](/zh/local-llms/open-webui-review)',
            '平台': 'Mac, Windows, Linux, Web',
            '价格 / 许可证': '免费 / Open WebUI License',
            '主要区别': '内置文档检索的聊天界面',
          },
          {
            '应用': '[LibreChat](/zh/power-local-llm/librechat-review)',
            '平台': 'Web',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '带团队功能的多模型聊天',
          },
          {
            '应用': '[Odysseus](/zh/power-local-llm/odysseus-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / AGPL-3.0',
            '主要区别': '聊天、智能体、研究与文档工作区',
          },
          {
            '应用': '[AnythingLLM](/zh/power-local-llm/anythingllm-review)',
            '平台': 'Mac, Windows, Linux, Web',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '内置向量库的文档对话，有桌面版',
          },
        ],
        note: '请在各应用的官方页面核对价格、许可证和平台；PromptQuorum 未将它们与 Eidon AI 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '能使用本地模型吗？',
            a: '据 README 可以，例如本机的 Ollama 或 LM Studio。预设里只有 Ollama Cloud，没有本地 Ollama，需要用基础 URL 新建一个 OpenAI 兼容配置。',
          },
          {
            q: '能在 Unraid 上运行吗？',
            a: '据[配置指南](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md)，Unraid 内核缺少 Landlock；改用 bubblewrap 需要添加两个 Docker 安全选项，且只隔离文件。这两个选项会对该容器关闭 Docker 的系统调用过滤和 /proc 屏蔽，请先阅读相应章节。',
          },
          {
            q: '可以用 ChatGPT 订阅代替 API 密钥吗？',
            a: '文档提供一种非官方登录方式，OpenAI 可能随时更改，使用须遵守套餐条款。',
          },
          {
            q: '离线语音输入支持中文吗？',
            a: '内置离线模型只支持英语、法语和西班牙语；中文需使用浏览器识别或外部服务。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Eidon AI 把聊天、智能体、网页浏览和自动化装进一个自托管容器，并在文档中公开说明沙箱的限制。这些限制值得重视：普通对话的 Shell 无隔离，机器人沙箱取决于内核，且有用户报告当前镜像含过旧软件包。PromptQuorum 未做测试。',
      },
      sources: {
        id: 'sources',
        title: '参考来源',
        items: [
          '[eidonai.app](https://eidonai.app)，2026年12月25日阅读',
          '[README](https://github.com/Quack6765/Eidon-AI#readme)、[功能](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md)、[配置](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md)与[服务商](https://github.com/Quack6765/Eidon-AI/blob/main/docs/providers.md)文档，2026年12月25日阅读',
          '[v5.1.6 版本](https://github.com/Quack6765/Eidon-AI/releases/tag/v5.1.6)',
          '[Issue 454](https://github.com/Quack6765/Eidon-AI/issues/454) 与 [Issue 452](https://github.com/Quack6765/Eidon-AI/issues/452)，2026年12月25日阅读',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Open WebUI](/zh/local-llms/open-webui-review) — 内置文档检索的聊天界面',
          '[LibreChat](/zh/power-local-llm/librechat-review) — 带团队功能的多模型聊天',
          '[Odysseus](/zh/power-local-llm/odysseus-review) — 聊天、智能体、研究与文档工作区',
          '[AnythingLLM](/zh/power-local-llm/anythingllm-review) — 内置向量库的文档对话，有桌面版',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    title: 'مراجعة Eidon AI: أوامر الدردشة تعمل بلا عزل',
    seoTitle: 'مراجعة Eidon AI: أوامر Shell في الدردشة تعمل بلا عزل',
    intro: 'Eidon AI تطبيق ويب مفتوح المصدر ومستضاف ذاتياً يجمع بين دردشة يومية وفريق من وكلاء الذكاء الاصطناعي، بمزوّدي نماذج تربطهم بنفسك. موقعه الرسمي [eidonai.app](https://eidonai.app). تستند هذه المراجعة إلى الموقع والمستودع ووثائقه وسجل المشكلات، وقد قُرئت في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Eidon AI ولم تختبره.',
    metaDescription: 'مراجعة Eidon AI: تطبيق دردشة ووكلاء ذاتي الاستضافة. تقول وثائقه إن أوامر Shell في المحادثات العادية بلا عزل. التثبيت والمشكلات المفتوحة.',
    twitterDescription: 'مراجعة Eidon AI: تطبيق دردشة ووكلاء ذاتي الاستضافة. تقول وثائقه إن أوامر Shell في المحادثات العادية بلا عزل. التثبيت والمشكلات المفتوحة.',
    audience: 'لمن يفكر في استضافة Eidon AI ويريد معرفة ما يمكن للوكلاء تنفيذه وأين تذهب البيانات وما المطلوب.',
    readTime: '7 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Eidon AI',
    targetKeywords: [
      'مراجعة Eidon AI',
      'Eidon AI',
      'استضافة Eidon ذاتياً',
      'Eidon Ollama',
      'وكلاء ذكاء اصطناعي ذاتي الاستضافة',
      'Eidon Docker',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Eidon AI تطبيق دردشة ووكلاء مستضاف ذاتياً تقول وثائقه إن أوامر Shell وPython في المحادثات العادية لا تعمل أبداً داخل بيئة معزولة.** يعمل كصورة Docker واحدة ويحتاج إلى مزوّد نماذج تضيفه.',
    quickAnswerTop: {
      ar: {
        question: 'هل من الآمن منح Eidon AI صلاحية الطرفية؟',
        answer: 'امنحها بحذر. وفق [وثائق الميزات](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md)، يستطيع أمر وافقت عليه في محادثة عادية قراءة مجلد البيانات، ومعه خزنة بيانات الاعتماد.',
        bullets: [
          'لا تُعزل طرفيات الوكلاء إلا إذا دعمت النواة Landlock أو سُمح باستخدام bubblewrap.',
          'تطلب الأوامر الموافقة أولاً: مرة واحدة أو دائماً أو الرفض.',
          'ينصح المطوّر بتضييق الموافقات على shell وpython3 إذا كانت الخزنة تضم ما هو حساس.',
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
        label: 'قبل تثبيت Eidon AI',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Eidon AI؟',
        anchor: 'what-is-eidon-ai',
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
        label: 'ميزات تؤكدها المصادر',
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
        label: 'من ينبغي أن يبحث عن بديل',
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
            text: 'Eidon AI حاوية Docker واحدة بواجهة دردشة وحتى 25 وكيلاً لكل مستخدم، لكل منهم متصفح وذاكرة وملفات خاصة.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّله على حاسوبك أو خادمك وتضيف نموذجاً، ثم تدردش أو تسلّم مهمة لوكيل يتصفح ويعمل نيابة عنك.',
          },
        ],
        items: [
          'الترخيص AGPL-3.0 ومجاني؛ تدفع ثمن العتاد وأي نموذج أو واجهة بحث مدفوعة.',
          'صدر الإصدار 5.1.6 في 10 نوفمبر 2026 وآخر إيداع بتاريخ 13 نوفمبر 2026، لذلك لا ينطبق تحذير التوقف.',
          'النماذج: واجهات متوافقة مع OpenAI أو Anthropic، أو GitHub Copilot أو اشتراك ChatGPT؛ ويُذكر Ollama وLM Studio.',
          'المشرف: منشور تحت حساب Quack6765 على GitHub.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مراجعة مبنية على المصادر بتاريخ 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تختبره، فلا تقييم للموثوقية أو جودة الإجابات أو متانة العزل.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Eidon AI',
        content: '**قرّر قبل التثبيت ما يُسمح للوكلاء والمحادثات بتنفيذه وعلى أي نواة.**',
        items: [
          'ما لا تبرزه الصفحة الرئيسية: تذكر بيئة معزولة خاصة بالوكلاء، لكن طرفيات المحادثات العادية بلا عزل.',
          'النواة مهمة: وفق [دليل الإعداد](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md)، يتطلب العزل الكامل للوكلاء Linux 6.7 أو أحدث مع Landlock. في حالة «Files only» يبقى للوكلاء اتصال مباشر، وفي «Unavailable» يعملون بلا عزل.',
          'مشكلة أبلغ عنها مستخدم: [بلاغ مفتوح](https://github.com/Quack6765/Eidon-AI/issues/454) بعد فحص صورة v5.1.6 يشير إلى حزم Chromium وNext.js قديمة. لم نتحقق من النتائج.',
          'البدائل: [Open WebUI](/ar/local-llms/open-webui-review) أو [LibreChat](/ar/power-local-llm/librechat-review) إن كان همّك دردشة الفريق لا الوكلاء المستقلين.',
          'ما تضيفه هذه الصفحة: شروط العزل والتنزيلات واتصالات الشبكة والبلاغات المفتوحة في موضع واحد.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق Eidon AI ولم تختبره.',
      },
      overview: {
        id: 'what-is-eidon-ai',
        title: 'ما هو Eidon AI؟',
        content: [
          '**يقدّم Eidon AI طريقتين للعمل: دردشة عادية للأسئلة المفردة وفريق وكلاء للمهام التي تعمل من تلقاء نفسها.** ووكيل «Chief of Staff» المدمج يجيب أو يفوّض وكلاء آخرين أو ينشئ جدداً.',
          'وفق [README](https://github.com/Quack6765/Eidon-AI#readme)، يتصفح الوكلاء في متصفحهم الخاص، ويتوقفون لتتدخل عند تسجيل الدخول أو الدفع، ويعرضون رسائل البريد كمسودات.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**يُثبَّت Eidon AI بأمر Docker أو ملف Compose؛ لا يوجد مثبّت مكتبي، ويعلن README عن تطبيق iOS أصلي لاحقاً.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[eidonai.app](https://eidonai.app)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[github.com/Quack6765/Eidon-AI](https://github.com/Quack6765/Eidon-AI)',
          },
          {
            'الخيار': 'صورة الحاوية',
            'طريقة الحصول عليه': '`ghcr.io/quack6765/eidon-ai`',
          },
          {
            'الخيار': 'الهاتف',
            'طريقة الحصول عليه': 'تطبيق ويب قابل للتثبيت (PWA)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': 'لم نجد سياسة على eidonai.app',
          },
        ],
        note: 'يعرض README الأمر `docker run -d --name eidon -p 3000:3000 -v eidon-data:/app/data --shm-size=1g … ghcr.io/quack6765/eidon-ai` مع ثلاثة أسرار وEIDON_BASE_URL المطلوب في الإنتاج. الأمر الكامل في [README](https://github.com/Quack6765/Eidon-AI#readme).',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**تحتاج إلى جهاز يشغّل Docker؛ ولا يحدد المشروع حداً أدنى للذاكرة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'التشغيل',
            'ما تقوله المصادر': 'صورة Docker وملف SQLite واحد',
          },
          {
            'البند': 'الذاكرة المشتركة',
            'ما تقوله المصادر': 'يوصى بـ 1 GB للمتصفح المدمج',
          },
          {
            'البند': 'ذاكرة المتصفح',
            'ما تقوله المصادر': 'نحو 500 MB للمستخدم و120 MB لكل تبويب',
          },
          {
            'البند': 'تنزيل النماذج',
            'ما تقوله المصادر': 'نحو 690 MB من Hugging Face عند أول استخدام',
          },
          {
            'البند': 'العزل الكامل',
            'ما تقوله المصادر': 'نواة Linux 6.7+ مع Landlock',
          },
        ],
        note: 'الأرقام من [دليل الإعداد](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md). التنزيلات للاستدعاء الدلالي وعناوين المحادثات والتعرف على الكلام دون اتصال؛ وعتاد نموذج الدردشة منفصل.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**هذه الميزات واردة في README والوثائق؛ لم يُختبر أي منها.**',
        ],
        items: [
          '**الوكلاء.** يتراسلون ويتبادلون العمل، ويمكنك مشاهدة متصفحهم وتولي التحكم فيه.',
          '**الذاكرة.** يقترحها النموذج ولا تُحفظ إلا بموافقتك.',
          '**البحث.** بحث معمق بخطة قابلة للتعديل؛ عبر Exa (الافتراضي دون مفتاح) أو Tavily أو SearXNG الخاص بك.',
          '**الأتمتة.** تشغيل مجدول أو لمرة واحدة مع سجل وتنبيهات على الهاتف.',
          '**الصوت.** التعرف في المتصفح، أو نموذج دون اتصال للإنجليزية والفرنسية والإسبانية، أو خدمات خارجية.',
          '**الإضافات.** خوادم MCP ومهارات قابلة لإعادة الاستخدام وشخصيات.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**وفق الوثائق، لا يتصل Eidon بأي خدمة تابعة له؛ تذهب البيانات إلى مزوّديك وخوادم MCP والبحث والصفحات التي تزورها، إضافة إلى تنزيلات Hugging Face.** ومع بحث Exa الافتراضي تُرسل عبارات البحث إلى Exa.',
          'بيانات الاعتماد المحفوظة مشفّرة، لكن [دليل الإعداد](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md) يذكر أن قاعدة البيانات نفسها غير مشفّرة، فالمحادثات والذكريات والمرفقات قابلة للقراءة على وحدة التخزين.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المشروع وليست تدقيقاً. يمنح رابط المشاركة أي شخص يملكه حق قراءة المحادثة ومرفقاتها.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**أصحاب الخوادم المنزلية** الذين يستخدمون Docker ويريدون الدردشة والوكلاء في حاوية واحدة.',
          '**الأسر أو الفرق الصغيرة** التي تحتاج حسابات منفصلة ببيانات خاصة.',
          '**من يستخدم عدة مزوّدين** ويبدّل النموذج لكل محادثة أو وكيل.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'من ينبغي أن يبحث عن بديل',
        items: [
          '**من يريد أن يصل الوكلاء إلى خدمات شبكته المنزلية:** العزل المفعّل يحجب الشبكة المحلية، و[طلب إضافة استثناءات](https://github.com/Quack6765/Eidon-AI/issues/452) كان مفتوحاً يوم القراءة.',
          '**من يخزّن أسراراً حساسة** وينوي الموافقة على أوامر طرفية واسعة.',
          '**من ينتظر تطبيقاً مكتبياً** بنقرة واحدة بدلاً من Docker.',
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
            'التطبيق': '[Open WebUI](/ar/local-llms/open-webui-review)',
            'المنصات': 'Mac, Windows, Linux, Web',
            'السعر / الترخيص': 'مجاني / Open WebUI License',
            'الفرق الأساسي': 'واجهة دردشة مع بحث مدمج في المستندات',
          },
          {
            'التطبيق': '[LibreChat](/ar/power-local-llm/librechat-review)',
            'المنصات': 'Web',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'دردشة متعددة النماذج بميزات للفرق',
          },
          {
            'التطبيق': '[Odysseus](/ar/power-local-llm/odysseus-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / AGPL-3.0',
            'الفرق الأساسي': 'مساحة للدردشة والوكلاء والبحث والمستندات',
          },
          {
            'التطبيق': '[AnythingLLM](/ar/power-local-llm/anythingllm-review)',
            'المنصات': 'Mac, Windows, Linux, Web',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'دردشة مع المستندات بمخزن متجهات وتطبيق مكتبي',
          },
        ],
        note: 'تحقّق من السعر والترخيص والمنصات في صفحة كل تطبيق؛ لم تختبرها PromptQuorum في مقابل Eidon AI.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Eidon AI بنموذج محلي؟',
            a: 'نعم وفق README، مثل Ollama أو LM Studio على جهازك. الإعدادات المسبقة تضم Ollama Cloud لا Ollama المحلي، فأضف ملفاً متوافقاً مع OpenAI بعنوانه الأساسي.',
          },
          {
            q: 'هل يعمل على Unraid؟',
            a: 'وفق [دليل الإعداد](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md)، تفتقر نواة Unraid إلى Landlock، ويتطلب بديل bubblewrap خيارَي أمان إضافيين في Docker ولا يعزل سوى الملفات. ويعطّل هذان الخياران مرشّح استدعاءات النظام وإخفاء ملفات /proc في Docker لهذه الحاوية، فاقرأ ذلك القسم أولاً.',
          },
          {
            q: 'هل يمكن استخدام اشتراك ChatGPT بدل مفتاح API؟',
            a: 'تقدم الوثائق تسجيل دخول غير رسمي قد تغيّره OpenAI دون إشعار، وتسري عليه شروط خطتك.',
          },
          {
            q: 'هل يتوفر الإملاء دون اتصال بالعربية؟',
            a: 'ليس بالنموذج المدمج، فهو يغطي الإنجليزية والفرنسية والإسبانية. للعربية يبقى تعرّف المتصفح أو خدمة خارجية.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يجمع Eidon AI الدردشة والوكلاء والتصفح والأتمتة في حاوية ذاتية الاستضافة، ويوضح حدود العزل صراحة. وهذه الحدود مهمة: طرفيات المحادثات العادية بلا عزل، وعزل الوكلاء رهن النواة، وأبلغ مستخدم عن حزم قديمة في الصورة الحالية. لم تختبره PromptQuorum.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[eidonai.app](https://eidonai.app)، قُرئ في 25 ديسمبر 2026',
          '[README](https://github.com/Quack6765/Eidon-AI#readme) و[الميزات](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md) و[الإعداد](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md) و[المزوّدون](https://github.com/Quack6765/Eidon-AI/blob/main/docs/providers.md)، قُرئت في 25 ديسمبر 2026',
          '[الإصدار v5.1.6](https://github.com/Quack6765/Eidon-AI/releases/tag/v5.1.6)',
          '[البلاغ 454](https://github.com/Quack6765/Eidon-AI/issues/454) و[البلاغ 452](https://github.com/Quack6765/Eidon-AI/issues/452)، قُرئا في 25 ديسمبر 2026',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Open WebUI](/ar/local-llms/open-webui-review) — واجهة دردشة مع بحث مدمج في المستندات',
          '[LibreChat](/ar/power-local-llm/librechat-review) — دردشة متعددة النماذج بميزات للفرق',
          '[Odysseus](/ar/power-local-llm/odysseus-review) — مساحة للدردشة والوكلاء والبحث والمستندات',
          '[AnythingLLM](/ar/power-local-llm/anythingllm-review) — دردشة مع المستندات بمخزن متجهات وتطبيق مكتبي',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Eidon AI 리뷰: 일반 대화의 셸은 샌드박스가 없습니다',
    seoTitle: 'Eidon AI 리뷰: 일반 대화의 셸은 샌드박스가 없습니다',
    intro: 'Eidon AI는 일상 채팅과 AI 에이전트 팀을 결합한 오픈소스 자체 호스팅 웹 앱으로, 모델 제공업체는 직접 연결합니다. 공식 사이트는 [eidonai.app](https://eidonai.app)입니다. 이 리뷰는 공식 사이트, 저장소, 문서와 이슈 목록(2026년 12월 25일 확인)을 바탕으로 하며, PromptQuorum은 Eidon AI를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Eidon AI 리뷰: 자체 호스팅 채팅·에이전트 앱. 공식 문서에 따르면 일반 대화의 셸 명령은 샌드박스에서 실행되지 않습니다. 설치와 미해결 문제를 정리합니다.',
    twitterDescription: 'Eidon AI 리뷰: 자체 호스팅 채팅·에이전트 앱. 공식 문서에 따르면 일반 대화의 셸 명령은 샌드박스에서 실행되지 않습니다. 설치와 미해결 문제를 정리합니다.',
    audience: 'Eidon AI를 직접 운영하기 전에 에이전트가 무엇을 실행할 수 있고 데이터가 어디로 가며 무엇이 필요한지 알고 싶은 분을 위한 글입니다.',
    readTime: '7분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Eidon AI 리뷰',
    targetKeywords: [
      'Eidon AI 리뷰',
      'Eidon AI',
      'Eidon 셀프 호스팅',
      'Eidon Ollama',
      '자체 호스팅 AI 에이전트',
      'Eidon Docker',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Eidon AI는 자체 호스팅 채팅·에이전트 앱이며, 문서에 따르면 일반 대화의 셸과 Python 명령은 샌드박스에서 실행되지 않습니다.** 하나의 Docker 이미지로 동작하고 직접 추가한 모델 제공업체가 필요합니다.',
    quickAnswerTop: {
      ko: {
        question: 'Eidon AI에 셸 권한을 줘도 안전한가요?',
        answer: '신중하게 부여하세요. [기능 문서](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md)에 따르면 일반 대화에서 승인한 명령은 데이터 디렉터리를 읽을 수 있고, 따라서 자격 증명 보관함도 읽을 수 있습니다.',
        bullets: [
          '에이전트(봇)의 셸은 커널이 Landlock을 지원하거나 bubblewrap이 허용될 때만 격리됩니다.',
          '명령은 먼저 승인을 요청하며 한 번, 항상, 거부 중에서 고릅니다.',
          '개발자는 보관함에 민감한 정보가 있으면 shell과 python3 승인 범위를 좁게 유지하라고 권합니다.',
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
        label: 'Eidon AI 설치 전에 알아둘 점',
        anchor: 'before-you-install',
      },
      {
        label: 'Eidon AI란?',
        anchor: 'what-is-eidon-ai',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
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
        label: '추천 대상',
        anchor: 'who-should-use',
      },
      {
        label: '다른 도구가 나은 경우',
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
            text: 'Eidon AI는 채팅 화면과 사용자당 최대 25개의 에이전트(각자 브라우저, 기억, 파일 보유)를 갖춘 하나의 Docker 컨테이너입니다.',
          },
          {
            type: 'plain-terms',
            text: '내 컴퓨터나 서버에서 실행해 모델을 추가한 뒤, 대화하거나 웹을 다루는 작업을 에이전트에게 맡깁니다.',
          },
        ],
        items: [
          '라이선스는 AGPL-3.0이며 무료입니다. 하드웨어와 유료 모델 또는 검색 API 비용은 직접 부담합니다.',
          '5.1.6 버전은 2026년 11월 10일 출시, 최근 커밋은 2026년 11월 13일이므로 업데이트 중단 경고는 해당하지 않습니다.',
          '모델: OpenAI·Anthropic 호환 엔드포인트, GitHub Copilot, ChatGPT 구독. Ollama와 LM Studio가 언급됩니다.',
          '관리자: GitHub 계정 Quack6765로 공개되어 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일 기준 자료를 바탕으로 한 리뷰입니다. PromptQuorum은 Eidon AI를 설치하거나 시험하지 않았으므로 안정성, 답변 품질, 샌드박스 강도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Eidon AI 설치 전에 알아둘 점',
        content: '**설치 전에 에이전트와 대화에 무엇을 허용할지, 어떤 커널에서 돌릴지 정하세요.**',
        items: [
          '첫 화면이 강조하지 않는 점: 에이전트마다 샌드박스가 있다고 소개하지만 일반 대화의 셸은 격리되지 않습니다.',
          '커널이 중요합니다: [설정 안내서](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md)에 따르면 완전한 봇 샌드박스는 Landlock을 지원하는 Linux 6.7 이상이 필요합니다. "Files only" 상태에서는 봇이 직접 접속할 수 있고, "Unavailable"이면 샌드박스 없이 실행됩니다.',
          '사용자가 보고한 알려진 문제: v5.1.6 이미지를 스캔한 [미해결 이슈](https://github.com/Quack6765/Eidon-AI/issues/454)는 오래된 Chromium과 Next.js 패키지를 지적합니다. 결과는 검증하지 않았습니다.',
          '대안: 자율 에이전트보다 팀 채팅이 목적이라면 [Open WebUI](/ko/local-llms/open-webui-review)나 [LibreChat](/ko/power-local-llm/librechat-review).',
          '이 페이지의 추가 정보: 샌드박스 조건, 다운로드와 네트워크 요청, 미해결 보고를 한곳에 정리했습니다.',
        ],
        note: '2026년 12월 25일 확인. PromptQuorum은 Eidon AI를 설치하거나 시험하지 않았습니다.',
      },
      overview: {
        id: 'what-is-eidon-ai',
        title: 'Eidon AI란?',
        content: [
          '**Eidon AI는 두 가지 방식으로 씁니다. 단발성 질문을 위한 일반 채팅과, 스스로 작업하는 에이전트 팀입니다.** 내장된 "Chief of Staff"가 직접 답하거나 다른 에이전트에게 맡기거나 새로 만듭니다.',
          '[README](https://github.com/Quack6765/Eidon-AI#readme)에 따르면 에이전트는 자체 브라우저로 탐색하고, 로그인이나 결제에서는 멈춰 사용자에게 넘기며, 보낼 이메일은 초안으로 보여 줍니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Eidon AI는 Docker 명령이나 Compose 파일로 설치합니다. 데스크톱 설치 프로그램은 없으며 README는 네이티브 iOS 앱을 예정이라고 밝힙니다.**',
        ],
        columns: [
          '항목',
          '받는 곳',
        ],
        rows: [
          {
            '항목': '웹사이트',
            '받는 곳': '[eidonai.app](https://eidonai.app)',
          },
          {
            '항목': '소스 코드',
            '받는 곳': '[github.com/Quack6765/Eidon-AI](https://github.com/Quack6765/Eidon-AI)',
          },
          {
            '항목': '컨테이너 이미지',
            '받는 곳': '`ghcr.io/quack6765/eidon-ai`',
          },
          {
            '항목': '스마트폰',
            '받는 곳': '설치 가능한 웹 앱(PWA)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 곳': 'eidonai.app에서 찾지 못함',
          },
        ],
        note: 'README는 `docker run -d --name eidon -p 3000:3000 -v eidon-data:/app/data --shm-size=1g … ghcr.io/quack6765/eidon-ai`에 비밀값 3개와 운영 환경에서 필수인 EIDON_BASE_URL을 지정하는 예를 보여 줍니다. 전체 명령은 [README](https://github.com/Quack6765/Eidon-AI#readme)를 참고하세요.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**Docker를 실행할 수 있는 장비가 필요하며, 최소 RAM은 명시되어 있지 않습니다.**',
        ],
        columns: [
          '항목',
          '출처의 설명',
        ],
        rows: [
          {
            '항목': '실행 환경',
            '출처의 설명': 'Docker 이미지와 SQLite 파일 하나',
          },
          {
            '항목': '공유 메모리',
            '출처의 설명': '내장 브라우저용 1 GB 권장',
          },
          {
            '항목': '브라우저 메모리',
            '출처의 설명': '사용자당 약 500 MB, 추가 탭당 120 MB',
          },
          {
            '항목': '모델 다운로드',
            '출처의 설명': '첫 사용 시 Hugging Face에서 약 690 MB',
          },
          {
            '항목': '완전한 샌드박스',
            '출처의 설명': 'Landlock 지원 Linux 커널 6.7 이상',
          },
        ],
        note: '수치는 [설정 안내서](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md) 기준입니다. 다운로드는 의미 기반 회상, 대화 제목, 오프라인 음성 인식용이며 채팅 모델 하드웨어는 별도입니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**아래 기능은 README와 문서의 설명이며 시험하지 않았습니다.**',
        ],
        items: [
          '**에이전트.** 서로 메시지를 주고받아 일을 넘기며, 브라우저를 지켜보거나 직접 조작할 수 있습니다.',
          '**기억.** 모델이 제안하고 승인한 내용만 저장됩니다.',
          '**조사와 검색.** 계획을 수정할 수 있는 심층 조사. 검색은 Exa(기본, 키 불필요), Tavily, 자체 SearXNG.',
          '**자동화.** 예약 또는 일회성 실행, 기록과 휴대폰 알림.',
          '**음성.** 브라우저 인식, 영어·프랑스어·스페인어용 오프라인 모델, 또는 외부 서비스.',
          '**확장.** MCP 서버, 재사용 가능한 스킬, 페르소나.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**문서에 따르면 Eidon은 자체 운영 서비스를 호출하지 않으며, 트래픽은 설정한 제공업체, MCP 서버, 검색, 방문 페이지와 Hugging Face 다운로드로 향합니다.** 기본 Exa 검색을 쓰면 검색어가 Exa로 전송됩니다.',
          '저장된 자격 증명은 암호화되지만 [설정 안내서](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md)에 따르면 데이터베이스 자체는 암호화되지 않아 대화, 기억, 첨부 파일을 볼륨에서 읽을 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트의 설명이며 감사 결과가 아닙니다. 공유 링크를 가진 사람은 누구나 해당 대화와 첨부를 읽을 수 있습니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '추천 대상',
        items: [
          '**홈랩 운영자**로 Docker를 쓰며 채팅과 에이전트를 한 컨테이너에 담고 싶은 사람.',
          '**가정이나 소규모 팀**으로 데이터가 분리된 계정이 필요한 경우.',
          '**여러 제공업체**를 대화나 에이전트별로 바꿔 쓰려는 사람.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '다른 도구가 나은 경우',
        items: [
          '**에이전트가 집 안 네트워크 서비스에 접근해야 하는 경우:** 활성 샌드박스가 로컬 네트워크를 차단하며, 예외를 요청하는 [기능 요청](https://github.com/Quack6765/Eidon-AI/issues/452)은 확인일에 미해결이었습니다.',
          '**민감한 비밀값을 저장하면서** 대화에서 넓은 셸 명령을 승인하려는 사람.',
          '**Docker 대신 클릭 한 번의 데스크톱 앱**을 원하는 사람.',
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
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[Open WebUI](/ko/local-llms/open-webui-review)',
            '플랫폼': 'Mac, Windows, Linux, Web',
            '가격 / 라이선스': '무료 / Open WebUI License',
            '핵심 차이': '문서 검색이 내장된 채팅 UI',
          },
          {
            '앱': '[LibreChat](/ko/power-local-llm/librechat-review)',
            '플랫폼': 'Web',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '팀 기능을 갖춘 멀티 모델 채팅',
          },
          {
            '앱': '[Odysseus](/ko/power-local-llm/odysseus-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / AGPL-3.0',
            '핵심 차이': '채팅·에이전트·리서치·문서 작업 공간',
          },
          {
            '앱': '[AnythingLLM](/ko/power-local-llm/anythingllm-review)',
            '플랫폼': 'Mac, Windows, Linux, Web',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': '벡터 저장소 내장 문서 채팅, 데스크톱 앱 제공',
          },
        ],
        note: '가격, 라이선스, 플랫폼은 각 앱의 페이지에서 확인하세요. PromptQuorum은 이 앱들을 Eidon AI과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '로컬 모델을 쓸 수 있나요?',
            a: 'README에 따르면 내 컴퓨터의 Ollama나 LM Studio를 사용할 수 있습니다. 프리셋에는 Ollama Cloud만 있고 로컬 Ollama는 없으므로 기본 URL을 넣어 OpenAI 호환 프로필을 추가하세요.',
          },
          {
            q: 'Unraid에서 동작하나요?',
            a: '[설정 안내서](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md)에 따르면 Unraid 커널에는 Landlock이 없어 bubblewrap 대체 방식에 Docker 보안 옵션 두 개가 필요하며 파일만 격리합니다. 이 옵션은 해당 컨테이너의 Docker 시스템 콜 필터와 /proc 마스킹을 끄므로 해당 설명을 먼저 읽으세요.',
          },
          {
            q: 'API 키 대신 ChatGPT 구독을 쓸 수 있나요?',
            a: '문서는 비공식 로그인 방식을 제공합니다. OpenAI가 예고 없이 바꿀 수 있으며 이용은 요금제 약관을 따릅니다.',
          },
          {
            q: '한국어 오프라인 음성 입력이 되나요?',
            a: '내장 오프라인 모델은 영어, 프랑스어, 스페인어만 지원합니다. 한국어는 브라우저 인식이나 외부 서비스를 써야 합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Eidon AI는 채팅, 에이전트, 웹 탐색, 자동화를 하나의 자체 호스팅 컨테이너에 담고 샌드박스 한계를 문서로 분명히 밝힙니다. 일반 대화 셸은 격리되지 않고, 봇 샌드박스는 커널에 좌우되며, 현재 이미지에 오래된 패키지가 있다는 사용자 보고가 있습니다. PromptQuorum은 시험하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[eidonai.app](https://eidonai.app), 2026년 12월 25일 확인',
          '[README](https://github.com/Quack6765/Eidon-AI#readme), [기능](https://github.com/Quack6765/Eidon-AI/blob/main/docs/features.md), [설정](https://github.com/Quack6765/Eidon-AI/blob/main/docs/configuration.md), [제공업체](https://github.com/Quack6765/Eidon-AI/blob/main/docs/providers.md) 문서, 2026년 12월 25일 확인',
          '[v5.1.6 릴리스](https://github.com/Quack6765/Eidon-AI/releases/tag/v5.1.6)',
          '[이슈 454](https://github.com/Quack6765/Eidon-AI/issues/454) 및 [이슈 452](https://github.com/Quack6765/Eidon-AI/issues/452), 2026년 12월 25일 확인',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Open WebUI](/ko/local-llms/open-webui-review) — 문서 검색이 내장된 채팅 UI',
          '[LibreChat](/ko/power-local-llm/librechat-review) — 팀 기능을 갖춘 멀티 모델 채팅',
          '[Odysseus](/ko/power-local-llm/odysseus-review) — 채팅·에이전트·리서치·문서 작업 공간',
          '[AnythingLLM](/ko/power-local-llm/anythingllm-review) — 벡터 저장소 내장 문서 채팅, 데스크톱 앱 제공',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
