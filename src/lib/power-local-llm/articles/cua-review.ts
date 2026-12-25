// Cua Review
// Slug: cua-review
// Sources read 2026-12-25, no hands-on testing: cua.ai (home, pricing, privacy-policy, docs: quickstart, permissions, operate, local models, platform support,
// telemetry), github.com/trycua/cua (README, releases cua-spaces-v0.45.8 and cua-driver-rs-v0.86.0, security advisories). trycua.com 301-redirects to cua.ai. Pricing is vendor-billed USD SaaS.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://cua.ai',
    nugget: {
      angle: 'acts without prompts by default',
      fact: 'The permissions guide says the default standard mode runs observation, input, isolated browsers, recording and validated file transfer without prompts.',
      sourceUrl: 'https://cua.ai/docs/cua-driver/guides/permissions',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Cua Review: Agents Click and Record Without Prompts',
    seoTitle: 'Cua Review: Agents Click and Record Without Prompts',
    intro: '[Cua](https://cua.ai) is an open-source toolkit from Cua AI, Inc. that lets AI agents operate desktop apps on macOS, Windows and Linux. Its core, Cua Driver, can be used with a local model through Ollama or llama.cpp. This review covers Cua Spaces 0.45.8 (25 December 2026) and Cua Driver 0.86.0 (24 December 2026, flagged as a pre-release on GitHub) and rests on the project’s docs and repository read on 25 December 2026; PromptQuorum has not installed or tested Cua.',
    metaDescription: 'Cua review: Cua Driver lets agents run your desktop apps, and its default mode clicks, types and records without asking. Telemetry is on by default.',
    twitterDescription: 'Cua review: open-source desktop control for AI agents. The default permission mode does not prompt, and telemetry is on by default.',
    audience: 'Developers who want a coding agent to operate desktop apps and want to know what it may do without asking.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'cua review',
    targetKeywords: [
      'cua review',
      'cua driver',
      'trycua cua',
      'computer use agent local',
      'cua driver ollama',
      'cua permissions',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Cua gives an AI agent tools to see and operate native desktop apps and browsers on your computer, through a command line, MCP or SDKs.** **Per its permission guide, the default mode lets the agent click, type and record without asking, so decide which mode to use first.**',
    quickAnswerTop: {
      en: {
        question: 'Can Cua run with a local model?',
        answer: 'Yes. The project has a guide for driving apps with a model on your own machine through Ollama or llama.cpp. It advises a context window of at least 64K and keeping the tool list small.',
        bullets: [
          'Cua Driver and Lume are MIT-licensed.',
          'Cua Spaces is source-available under FSL-1.1-MIT and in maintenance mode.',
          'macOS needs Accessibility and Screen Recording permission.',
          'Telemetry is on by default and can be disabled.',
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
        label: 'Before You Install Cua',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Cua?',
        anchor: 'what-is-cua',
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
            text: 'Cua is a set of open-source tools that lets AI agents use desktop apps and run tasks in local or cloud sandboxes.',
          },
          {
            type: 'plain-terms',
            text: 'You install a driver, connect your coding agent, and it can then operate programs on your screen.',
          },
        ],
        items: [
          'Core: Cua Driver runs on macOS, Windows and Linux.',
          'Default: the standard permission mode acts without prompts.',
          'Cost: the code is free; hosted relay plans and Cua Cloud are paid.',
          'Privacy: telemetry is on by default.',
          'Maintenance: releases dated 24 and 25 December 2026, so no stale-project warning applies.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on docs and the repository read on 25 December 2026. PromptQuorum has not run Cua, so reliability and safety in practice are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Cua',
        content: '**An agent with desktop access can do real things on your computer, so set the permission mode before the first task.**',
        items: [
          'Not said up front: in the default standard mode, input, recording and validated file transfer run [without prompts](https://cua.ai/docs/cua-driver/guides/permissions).',
          'Known limit: the [platform page](https://cua.ai/docs/cua-driver/concepts/platform-support) lists Linux Wayland gaps, and KDE and Hyprland support as experimental.',
          'Be careful: the README says the deprecated cuabot package has known security issues and tells users not to run it.',
          'Alternatives: [Browser Use](/power-local-llm/browser-use-review), [usecomputer](/power-local-llm/usecomputer-review) or [Open Interpreter](/power-local-llm/open-interpreter-review).',
          'What this page adds: permissions, telemetry, licences and advisories in one place.',
        ],
        note: 'Read on 25 December 2026; these are the maker’s statements, not test results.',
      },
      overview: {
        id: 'what-is-cua',
        title: 'What Is Cua?',
        content: [
          '**Cua is a repository of related tools: Cua Driver for operating the computer you are on, Lume for macOS and Linux virtual machines on Apple Silicon, and a Cua SDK and CLI for local sandboxes.** It also holds Cua Spaces, a desktop app for giving agents full desktops on machines you own, and Cua Bench for evaluating agents.',
          'The maker is Cua AI, Inc. The website at trycua.com now redirects to [cua.ai](https://cua.ai). The README says you bring your own agent and model; the code is at [trycua/cua](https://github.com/trycua/cua).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        itemHeadings: true,
        content: [
          '**Cua Driver installs with one script, and Cua Spaces has signed installers for macOS plus builds for Windows and Linux.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Driver (macOS, Linux)',
            'How to get it': '`/bin/bash -c "$(curl -fsSL https://cua.ai/driver/install.sh)"`',
          },
          {
            Option: 'Driver (Windows)',
            'How to get it': '`irm https://cua.ai/driver/install.ps1 | iex`',
          },
          {
            Option: 'Spaces installers',
            'How to get it': '[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)',
          },
          {
            Option: 'Website',
            'How to get it': '[cua.ai](https://cua.ai)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/trycua/cua](https://github.com/trycua/cua)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[cua.ai/privacy-policy](https://cua.ai/privacy-policy)',
          },
        ],
        note: 'Versions reviewed: Cua Spaces 0.45.8 of 25 December 2026 and Cua Driver 0.86.0 of 24 December 2026 (pre-release flag), per GitHub. Read an install script before you pipe it into a shell.',
      },
      requirements: {
        id: 'requirements',
        title: 'What You Need',
        itemHeadings: true,
        content: [
          '**Requirements depend on the part you use; the driver needs a desktop session and, on macOS, two system permissions.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Operating system',
            'What the sources say': 'macOS 14+, Windows 10/11 or 64-bit Linux with X11 or XWayland and AT-SPI 2',
          },
          {
            Item: 'macOS permissions',
            'What the sources say': 'Accessibility and Screen Recording',
          },
          {
            Item: 'Agent',
            'What the sources say': 'One that supports MCP or skills, such as Claude Code or Codex',
          },
          {
            Item: 'Local model',
            'What the sources say': 'Ollama or llama.cpp, at least 64K context',
          },
          {
            Item: 'macOS Spaces',
            'What the sources say': 'macOS 26 or later on Apple Silicon',
          },
          {
            Item: 'Price',
            'What the sources say': 'Free $0; Pro $18 per month, or $15 billed yearly; Teams $30 per seat, or $25 yearly',
          },
        ],
        note: 'The plans cover the hosted relay for reaching your computers from elsewhere. No RAM or graphics memory figure was found for running local models.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: [
          '**Each item comes from the docs or the README; none was tested.**',
        ],
        items: [
          '**Background control.** The driver can work without moving your pointer where the app and platform support it.',
          '**CLI, MCP and SDKs.** Python, TypeScript and Rust SDKs are listed.',
          '**Local sandboxes.** Containers and virtual machines can be created from the CLI or Python.',
          '**Text-only models.** A flag lets the agent work from the accessibility tree without screenshots.',
          '**Three permission modes.** Standard, bounded with a manifest, and unrestricted.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The driver works on your machine; what the model sees depends on the model you connect, so a cloud model receives screen content.** For the Spaces relay, the Cua website says the relay can read traffic as it passes, though it does not store it.',
          'Usage telemetry is on by default. The docs say it is content-free, without prompts, typed text, screenshots or file paths, and it goes to an EU endpoint of PostHog. Run `cua-driver telemetry disable` or set `DO_NOT_TRACK=1` to stop it.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'The [permission guide](https://cua.ai/docs/cua-driver/guides/permissions) states that the unrestricted mode gives no protection against prompt injection; use it only on disposable machines.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Developers** who want a coding agent to test or operate desktop apps.',
          '**Local-model users** who can manage context size and accept rougher results than with large cloud models.',
          '**Teams that can isolate the agent** in a virtual machine or a spare computer.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Safety in practice.** No test of what an agent does with these permissions was run.',
          '**Local-model reliability.** The maker’s token figures and demos were not checked.',
          '**Advisories.** The [security advisories](https://github.com/trycua/cua/security/advisories) include two high ones for the deprecated cua-agent package, fixed in 0.9.1.',
          '**Licences.** Parts are FSL-1.1-MIT and an optional perception extension includes an AGPL-3.0 model; check before redistributing.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: [
          'Tool',
          'License',
          'Key difference',
        ],
        rows: [
          {
            Tool: '[Browser Use](/power-local-llm/browser-use-review)',
            License: 'MIT',
            'Key difference': 'Browser automation for agents',
          },
          {
            Tool: '[usecomputer](/power-local-llm/usecomputer-review)',
            License: 'MIT',
            'Key difference': 'Screen and input control CLI',
          },
          {
            Tool: '[Open Interpreter](/power-local-llm/open-interpreter-review)',
            License: 'Apache 2.0',
            'Key difference': 'Runs code on your computer through a model',
          },
        ],
        note: 'Licences as listed in the directory; none of these was tested against Cua.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Cua free?',
            a: 'The driver, SDK and Lume are MIT-licensed. Cua Spaces is free on your own computers; hosted relay plans above the free limits and Cua Cloud cost money.',
          },
          {
            q: 'Is Cua Spaces still developed?',
            a: 'The README calls it maintenance mode, with no new features, although releases continue.',
          },
          {
            q: 'Which operating systems does it support?',
            a: 'macOS, Windows and Linux for the driver; Lume needs Apple Silicon.',
          },
          {
            q: 'Who makes Cua?',
            a: 'Cua AI, Inc., which gives an address in Dover, Delaware, in its privacy notice.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Cua suits developers who want agents to work in real desktop apps and are ready to set boundaries. Use the bounded mode or a separate virtual machine, switch off telemetry if you do not want it, and remember that a cloud model sees what the agent sees.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Cua website](https://cua.ai) — product pages.',
          '[Cua repository and README](https://github.com/trycua/cua#readme) — README with licences and deprecated packages.',
          '[Permission modes](https://cua.ai/docs/cua-driver/guides/permissions) — permission modes and their limits.',
          '[Operate Cua Driver](https://cua.ai/docs/cua-driver/guides/operate) — telemetry and daemon operation.',
          '[Local models guide](https://cua.ai/docs/cua-driver/guides/local-models) — Ollama and llama.cpp setup.',
          '[Pricing](https://cua.ai/pricing) — relay plans, read 25 December 2026.',
          '[Privacy policy](https://cua.ai/privacy-policy) — company name and address.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Browser Use](/power-local-llm/browser-use-review) — Browser automation for agents',
          '[usecomputer](/power-local-llm/usecomputer-review) — Screen and input control CLI',
          '[Open Interpreter](/power-local-llm/open-interpreter-review) — Runs code on your computer through a model',
          '[Local AI software directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Cua Review: Agents Click and Record Without Prompts',
      description: 'Cua review: Cua Driver lets agents run your desktop apps, and its default mode clicks, types and records without asking. Telemetry is on by default.',
      url: 'https://www.promptquorum.com/power-local-llm/cua-review',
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
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Cua',
          url: 'https://cua.ai',
          operatingSystem: 'macOS, Windows, Linux',
          license: 'MIT (parts FSL-1.1-MIT)',
          softwareVersion: '0.45.8',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/cua-review',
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
          name: 'Cua Review',
          item: 'https://www.promptquorum.com/power-local-llm/cua-review',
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
    title: 'Cua-Rezension: Agenten klicken ohne Rückfrage',
    seoTitle: 'Cua-Rezension: Agenten klicken und filmen ohne Rückfrage',
    intro: '[Cua](https://cua.ai) ist ein quelloffener Werkzeugkasten von Cua AI, Inc., mit dem KI-Agenten Desktop-Programme unter macOS, Windows und Linux bedienen. Der Kern, Cua Driver, funktioniert auch mit einem lokalen Modell über Ollama oder llama.cpp. Diese Rezension behandelt Cua Spaces 0.45.8 (25. Dezember 2026) und Cua Driver 0.86.0 (24. Dezember 2026, auf GitHub als Vorabversion markiert) und beruht auf Dokumentation und Repository vom 25. Dezember 2026; PromptQuorum hat Cua weder installiert noch getestet.',
    metaDescription: 'Cua-Rezension: Der Cua Driver lässt Agenten Desktop-Apps bedienen, und im Standardmodus klicken, tippen und filmen sie ohne Rückfrage. Telemetrie an.',
    twitterDescription: 'Cua-Rezension: quelloffene Desktop-Steuerung für KI-Agenten. Der Standardmodus fragt nicht nach, Telemetrie ist voreingestellt.',
    audience: 'Entwickler, die einen Coding-Agenten Desktop-Programme bedienen lassen und wissen wollen, was er ohne Rückfrage darf.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'cua rezension',
    targetKeywords: [
      'cua rezension',
      'cua driver',
      'trycua cua',
      'computer use agent lokal',
      'cua driver ollama',
      'cua berechtigungen',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Cua gibt einem KI-Agenten Werkzeuge, um native Desktop-Programme und Browser auf Ihrem Rechner zu sehen und zu bedienen, per Kommandozeile, MCP oder SDK.** **Laut Berechtigungsanleitung darf der Agent im voreingestellten Modus ohne Rückfrage klicken, tippen und aufzeichnen; wählen Sie zuerst den Modus.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert Cua mit einem lokalen Modell?',
        answer: 'Ja. Es gibt eine Anleitung, um Programme mit einem Modell auf dem eigenen Rechner über Ollama oder llama.cpp zu steuern. Empfohlen werden mindestens 64K Kontext und eine kleine Werkzeugliste.',
        bullets: [
          'Cua Driver und Lume stehen unter MIT-Lizenz.',
          'Cua Spaces ist unter FSL-1.1-MIT einsehbar und im Wartungsmodus.',
          'macOS braucht Bedienungshilfen und Bildschirmaufnahme.',
          'Telemetrie ist voreingestellt und abschaltbar.',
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
        label: 'Vor der Installation von Cua',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Cua?',
        anchor: 'what-is-cua',
      },
      {
        label: 'Bezug und Download',
        anchor: 'get-it',
      },
      {
        label: 'Voraussetzungen',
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
        label: 'Für wen es sich eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Konkurrenten und Alternativen',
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
            text: 'Cua ist eine Sammlung quelloffener Werkzeuge, mit denen KI-Agenten Desktop-Programme nutzen und Aufgaben in lokalen oder Cloud-Sandboxes ausführen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren einen Treiber, verbinden Ihren Coding-Agenten, und er kann Programme auf Ihrem Bildschirm bedienen.',
          },
        ],
        items: [
          'Kern: Cua Driver läuft unter macOS, Windows und Linux.',
          'Voreinstellung: Der Standardmodus handelt ohne Rückfragen.',
          'Kosten: Der Code ist kostenlos; gehostete Relay-Tarife und Cua Cloud kosten Geld.',
          'Datenschutz: Telemetrie ist voreingestellt.',
          'Pflege: Versionen vom 24. und 25. Dezember 2026, daher keine Warnung wegen eines veralteten Projekts.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Dokumentation und Repository vom 25. Dezember 2026. PromptQuorum hat Cua nicht ausgeführt; Zuverlässigkeit und Sicherheit im Betrieb sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Cua',
        content: '**Ein Agent mit Desktop-Zugriff kann auf Ihrem Rechner echte Dinge tun; legen Sie den Modus vor der ersten Aufgabe fest.**',
        items: [
          'Nicht vorab gesagt: Im Standardmodus laufen Eingaben, Aufzeichnung und geprüfte Dateiübertragung [ohne Rückfragen](https://cua.ai/docs/cua-driver/guides/permissions).',
          'Bekannte Grenze: Die [Plattformseite](https://cua.ai/docs/cua-driver/concepts/platform-support) nennt Lücken unter Linux Wayland und bezeichnet KDE- und Hyprland-Unterstützung als experimentell.',
          'Vorsicht: Laut README hat das eingestellte Paket cuabot bekannte Sicherheitsprobleme und soll nicht ausgeführt werden.',
          'Alternativen: [Browser Use](/de/power-local-llm/browser-use-review), [usecomputer](/de/power-local-llm/usecomputer-review) oder [Open Interpreter](/de/power-local-llm/open-interpreter-review).',
          'Was diese Seite ergänzt: Berechtigungen, Telemetrie, Lizenzen und Sicherheitshinweise an einem Ort.',
        ],
        note: 'Gelesen am 25. Dezember 2026; dies sind Herstellerangaben, keine Testergebnisse.',
      },
      overview: {
        id: 'what-is-cua',
        title: 'Was ist Cua?',
        content: [
          '**Cua ist ein Repository verwandter Werkzeuge: Cua Driver zum Bedienen des eigenen Rechners, Lume für macOS- und Linux-VMs auf Apple Silicon sowie Cua SDK und CLI für lokale Sandboxes.** Dazu kommen die Desktop-App Cua Spaces, die Agenten eigene Desktops auf Ihren Geräten gibt, und Cua Bench zur Bewertung von Agenten.',
          'Hersteller ist Cua AI, Inc. Die Adresse trycua.com leitet inzwischen auf [cua.ai](https://cua.ai) weiter. Agent und Modell bringen Sie laut README selbst mit; der Code liegt unter [trycua/cua](https://github.com/trycua/cua).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Download',
        itemHeadings: true,
        content: [
          '**Cua Driver wird mit einem Skript installiert, Cua Spaces hat signierte Installationsprogramme für macOS sowie Builds für Windows und Linux.**',
        ],
        columns: [
          'Weg',
          'So bekommst du es',
        ],
        rows: [
          {
            Weg: 'Driver (macOS, Linux)',
            'So bekommst du es': '`/bin/bash -c "$(curl -fsSL https://cua.ai/driver/install.sh)"`',
          },
          {
            Weg: 'Driver (Windows)',
            'So bekommst du es': '`irm https://cua.ai/driver/install.ps1 | iex`',
          },
          {
            Weg: 'Spaces-Installer',
            'So bekommst du es': '[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)',
          },
          {
            Weg: 'Website',
            'So bekommst du es': '[cua.ai](https://cua.ai)',
          },
          {
            Weg: 'Quellcode',
            'So bekommst du es': '[github.com/trycua/cua](https://github.com/trycua/cua)',
          },
          {
            Weg: 'Datenschutzerklärung',
            'So bekommst du es': '[cua.ai/privacy-policy](https://cua.ai/privacy-policy)',
          },
        ],
        note: 'Geprüfte Versionen: Cua Spaces 0.45.8 vom 25. Dezember 2026 und Cua Driver 0.86.0 vom 24. Dezember 2026 (Vorabversion-Kennzeichen), laut GitHub. Lesen Sie ein Installationsskript, bevor Sie es in die Shell leiten. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      requirements: {
        id: 'requirements',
        title: 'Voraussetzungen',
        itemHeadings: true,
        content: [
          '**Die Voraussetzungen hängen vom genutzten Teil ab; der Treiber braucht eine Desktop-Sitzung und unter macOS zwei Systemrechte.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Betriebssystem',
            'Laut Quellen': 'macOS 14+, Windows 10/11 oder 64-Bit-Linux mit X11/XWayland und AT-SPI 2',
          },
          {
            Punkt: 'macOS-Rechte',
            'Laut Quellen': 'Bedienungshilfen und Bildschirmaufnahme',
          },
          {
            Punkt: 'Agent',
            'Laut Quellen': 'Mit MCP- oder Skill-Unterstützung, etwa Claude Code oder Codex',
          },
          {
            Punkt: 'Lokales Modell',
            'Laut Quellen': 'Ollama oder llama.cpp, mindestens 64K Kontext',
          },
          {
            Punkt: 'macOS-Spaces',
            'Laut Quellen': 'macOS 26 oder neuer auf Apple Silicon',
          },
          {
            Punkt: 'Preis',
            'Laut Quellen': 'Gratis 0 $; Pro 18 $ im Monat, jährlich 15 $; Teams 30 $ je Platz, jährlich 25 $',
          },
        ],
        note: 'Die Tarife betreffen das gehostete Relay für den Zugriff von außen. Zum RAM- oder Grafikspeicherbedarf lokaler Modelle wurde nichts gefunden.',
      },
      features: {
        id: 'key-features',
        title: 'Von den Quellen bestätigte Funktionen',
        content: [
          '**Jeder Punkt stammt aus Dokumentation oder README; keiner wurde getestet.**',
        ],
        items: [
          '**Hintergrundsteuerung.** Der Treiber kann arbeiten, ohne Ihren Mauszeiger zu bewegen, sofern App und Plattform das erlauben.',
          '**CLI, MCP und SDKs.** Genannt werden SDKs für Python, TypeScript und Rust.',
          '**Lokale Sandboxes.** Container und VMs lassen sich per CLI oder Python anlegen.',
          '**Reine Textmodelle.** Eine Option lässt den Agenten mit dem Barrierefreiheitsbaum statt Screenshots arbeiten.',
          '**Drei Berechtigungsmodi.** Standard, bounded mit Manifest und unrestricted.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Der Treiber arbeitet auf Ihrem Rechner; was das Modell sieht, hängt vom angeschlossenen Modell ab, ein Cloud-Modell erhält also Bildschirminhalte.** Zum Spaces-Relay schreibt die Cua-Website, dass das Relay den Verkehr beim Durchleiten lesen kann, ihn aber nicht speichert.',
          'Die Nutzungstelemetrie ist voreingestellt. Laut Dokumentation enthält sie keine Inhalte, also keine Prompts, Eingaben, Screenshots oder Dateipfade, und geht an einen EU-Endpunkt von PostHog. `cua-driver telemetry disable` oder `DO_NOT_TRACK=1` schalten sie ab.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Die [Berechtigungsanleitung](https://cua.ai/docs/cua-driver/guides/permissions) stellt klar, dass der Modus unrestricted keinen Schutz vor Prompt-Injection bietet; nutzen Sie ihn nur auf Wegwerfsystemen.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Entwickler**, die einen Coding-Agenten Desktop-Programme prüfen oder bedienen lassen.',
          '**Nutzer lokaler Modelle**, die die Kontextgröße im Griff haben und schwächere Ergebnisse als mit großen Cloud-Modellen akzeptieren.',
          '**Teams, die den Agenten abschotten** können, etwa in einer VM oder auf einem Zweitrechner.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Sicherheit im Betrieb.** Nicht geprüft wurde, was ein Agent mit diesen Rechten tut.',
          '**Zuverlässigkeit lokaler Modelle.** Token-Zahlen und Demos des Herstellers wurden nicht geprüft.',
          '**Sicherheitshinweise.** Die [Advisories](https://github.com/trycua/cua/security/advisories) nennen zwei als hoch eingestufte Lücken im eingestellten Paket cua-agent, behoben in 0.9.1.',
          '**Lizenzen.** Teile stehen unter FSL-1.1-MIT, eine optionale Erkennungserweiterung enthält ein AGPL-3.0-Modell; vor Weitergabe prüfen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Konkurrenten und Alternativen',
        itemHeadings: true,
        columns: [
          'Tool',
          'Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            Tool: '[Browser Use](/de/power-local-llm/browser-use-review)',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Browser-Automatisierung für Agenten',
          },
          {
            Tool: '[usecomputer](/de/power-local-llm/usecomputer-review)',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'CLI zur Bildschirm- und Eingabesteuerung',
          },
          {
            Tool: '[Open Interpreter](/de/power-local-llm/open-interpreter-review)',
            Lizenz: 'Apache 2.0',
            'Wichtigster Unterschied': 'Führt per Modell Code auf Ihrem Rechner aus',
          },
        ],
        note: 'Lizenzen laut Verzeichnis; keines dieser Werkzeuge wurde gegen Cua getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Cua kostenlos?',
            a: 'Treiber, SDK und Lume stehen unter MIT-Lizenz. Cua Spaces ist auf eigenen Rechnern kostenlos; Relay-Tarife über dem Freikontingent und Cua Cloud kosten Geld.',
          },
          {
            q: 'Wird Cua Spaces noch entwickelt?',
            a: 'Die README spricht von Wartungsmodus ohne neue Funktionen, Versionen erscheinen aber weiterhin.',
          },
          {
            q: 'Welche Systeme werden unterstützt?',
            a: 'Der Treiber läuft unter macOS, Windows und Linux; Lume braucht Apple Silicon.',
          },
          {
            q: 'Wer entwickelt Cua?',
            a: 'Cua AI, Inc., das in seiner Datenschutzerklärung eine Anschrift in Dover, Delaware, angibt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Cua eignet sich für Entwickler, die Agenten in echten Desktop-Programmen arbeiten lassen und Grenzen setzen wollen. Nutzen Sie den Modus bounded oder eine eigene VM, schalten Sie bei Bedarf die Telemetrie ab und bedenken Sie, dass ein Cloud-Modell sieht, was der Agent sieht.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Cua-Website](https://cua.ai) — Produktseiten.',
          '[Cua-Repository und README](https://github.com/trycua/cua#readme) — README mit Lizenzen und eingestellten Paketen.',
          '[Berechtigungsmodi](https://cua.ai/docs/cua-driver/guides/permissions) — Berechtigungsmodi und Grenzen.',
          '[Cua Driver betreiben](https://cua.ai/docs/cua-driver/guides/operate) — Telemetrie und Betrieb des Dienstes.',
          '[Anleitung zu lokalen Modellen](https://cua.ai/docs/cua-driver/guides/local-models) — Einrichtung mit Ollama und llama.cpp.',
          '[Preise](https://cua.ai/pricing) — Relay-Tarife, gelesen am 25. Dezember 2026.',
          '[Datenschutzerklärung](https://cua.ai/privacy-policy) — Firmenname und Anschrift.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Browser Use](/de/power-local-llm/browser-use-review) — Browser-Automatisierung für Agenten',
          '[usecomputer](/de/power-local-llm/usecomputer-review) — CLI zur Bildschirm- und Eingabesteuerung',
          '[Open Interpreter](/de/power-local-llm/open-interpreter-review) — Führt per Modell Code auf Ihrem Rechner aus',
          '[Verzeichnis für Software für lokale KI](/de/directory) — der vollständige Katalog der Werkzeuge für lokale KI.',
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
    title: 'Avis Cua : les agents agissent sans confirmation',
    seoTitle: 'Avis Cua : les agents agissent sans confirmation',
    intro: '[Cua](https://cua.ai) est une boîte à outils open source de Cua AI, Inc. qui permet à des agents IA de piloter des applications de bureau sous macOS, Windows et Linux. Son cœur, Cua Driver, fonctionne aussi avec un modèle local via Ollama ou llama.cpp. Cet avis porte sur Cua Spaces 0.45.8 (25 décembre 2026) et Cua Driver 0.86.0 (24 décembre 2026, marquée préversion sur GitHub), d’après la documentation et le dépôt lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Cua.',
    metaDescription: 'Avis Cua : Cua Driver laisse les agents piloter vos applications, et le mode par défaut clique, saisit et enregistre sans demander. Télémétrie active.',
    twitterDescription: 'Avis Cua : contrôle de bureau open source pour agents IA. Le mode par défaut ne demande rien et la télémétrie est activée.',
    audience: 'Développeurs qui veulent qu’un agent de code pilote des applications de bureau et savoir ce qu’il peut faire sans demander.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis cua',
    targetKeywords: [
      'avis cua',
      'cua driver',
      'trycua cua',
      'agent computer use local',
      'cua driver ollama',
      'cua permissions',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Cua donne à un agent IA des outils pour voir et piloter les applications natives et les navigateurs de votre ordinateur, en ligne de commande, via MCP ou par SDK.** **Selon le guide des permissions, le mode par défaut laisse l’agent cliquer, saisir et enregistrer sans demander : choisissez d’abord le mode.**',
    quickAnswerTop: {
      fr: {
        question: 'Cua fonctionne-t-il avec un modèle local ?',
        answer: 'Oui. Un guide explique comment piloter des applications avec un modèle exécuté sur votre machine via Ollama ou llama.cpp. Il conseille un contexte d’au moins 64K et une liste d’outils réduite.',
        bullets: [
          'Cua Driver et Lume sont sous licence MIT.',
          'Cua Spaces est à code consultable sous FSL-1.1-MIT, en mode maintenance.',
          'macOS exige les autorisations Accessibilité et Enregistrement de l’écran.',
          'La télémétrie est activée par défaut et désactivable.',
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
        label: 'Avant d’installer Cua',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Cua ?',
        anchor: 'what-is-cua',
      },
      {
        label: 'Obtenir',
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
            text: 'Cua est un ensemble d’outils open source permettant à des agents IA d’utiliser des applications de bureau et d’exécuter des tâches dans des bacs à sable locaux ou cloud.',
          },
          {
            type: 'plain-terms',
            text: 'Vous installez un pilote, connectez votre agent de code, et il peut manipuler les programmes à l’écran.',
          },
        ],
        items: [
          'Cœur : Cua Driver tourne sous macOS, Windows et Linux.',
          'Par défaut : le mode standard agit sans confirmation.',
          'Coût : le code est gratuit ; les offres de relais hébergé et Cua Cloud sont payantes.',
          'Confidentialité : la télémétrie est activée par défaut.',
          'Maintenance : versions des 24 et 25 décembre 2026, donc pas d’alerte de projet abandonné.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur la documentation et le dépôt lus le 25 décembre 2026. PromptQuorum n’a pas exécuté Cua ; fiabilité et sécurité réelles ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Cua',
        content: '**Un agent ayant accès au bureau agit réellement sur votre ordinateur : fixez le mode de permission avant la première tâche.**',
        items: [
          'Non annoncé d’emblée : en mode standard, la saisie, l’enregistrement et le transfert de fichiers validé se font [sans confirmation](https://cua.ai/docs/cua-driver/guides/permissions).',
          'Limite connue : la [page des plateformes](https://cua.ai/docs/cua-driver/concepts/platform-support) signale des lacunes sous Linux Wayland et qualifie KDE et Hyprland d’expérimentaux.',
          'Prudence : le README indique que le paquet abandonné cuabot a des failles connues et demande de ne pas l’exécuter.',
          'Alternatives : [Browser Use](/fr/power-local-llm/browser-use-review), [usecomputer](/fr/power-local-llm/usecomputer-review) ou [Open Interpreter](/fr/power-local-llm/open-interpreter-review).',
          'Apport de cette page : permissions, télémétrie, licences et avis de sécurité réunis.',
        ],
        note: 'Lu le 25 décembre 2026 ; il s’agit d’affirmations de l’éditeur, pas de résultats de tests.',
      },
      overview: {
        id: 'what-is-cua',
        title: 'Qu’est-ce que Cua ?',
        content: [
          '**Cua est un dépôt d’outils liés : Cua Driver pour piloter votre propre ordinateur, Lume pour des machines virtuelles macOS et Linux sur Apple Silicon, et le SDK et la CLI Cua pour des bacs à sable locaux.** S’y ajoutent l’application Cua Spaces, qui donne aux agents des bureaux complets sur vos machines, et Cua Bench pour les évaluer.',
          'L’éditeur est Cua AI, Inc. L’adresse trycua.com redirige désormais vers [cua.ai](https://cua.ai). Selon le README, vous apportez agent et modèle ; le code est sur [trycua/cua](https://github.com/trycua/cua).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir',
        itemHeadings: true,
        content: [
          '**Cua Driver s’installe avec un script ; Cua Spaces propose des installateurs signés pour macOS et des versions Windows et Linux.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Driver (macOS, Linux)',
            'Comment l’obtenir': '`/bin/bash -c "$(curl -fsSL https://cua.ai/driver/install.sh)"`',
          },
          {
            Option: 'Driver (Windows)',
            'Comment l’obtenir': '`irm https://cua.ai/driver/install.ps1 | iex`',
          },
          {
            Option: 'Installateurs Spaces',
            'Comment l’obtenir': '[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[cua.ai](https://cua.ai)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/trycua/cua](https://github.com/trycua/cua)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[cua.ai/privacy-policy](https://cua.ai/privacy-policy)',
          },
        ],
        note: 'Versions examinées : Cua Spaces 0.45.8 du 25 décembre 2026 et Cua Driver 0.86.0 du 24 décembre 2026 (préversion), selon GitHub. Lisez un script d’installation avant de l’exécuter. Prix en dollars US ; les prix en France peuvent varier.',
      },
      requirements: {
        id: 'requirements',
        title: 'Configuration requise',
        itemHeadings: true,
        content: [
          '**Les exigences dépendent de la partie utilisée ; le pilote nécessite une session de bureau et, sous macOS, deux autorisations.**',
        ],
        columns: [
          'Élément',
          'Selon les sources',
        ],
        rows: [
          {
            'Élément': 'Système',
            'Selon les sources': 'macOS 14+, Windows 10/11 ou Linux 64 bits avec X11/XWayland et AT-SPI 2',
          },
          {
            'Élément': 'Autorisations macOS',
            'Selon les sources': 'Accessibilité et Enregistrement de l’écran',
          },
          {
            'Élément': 'Agent',
            'Selon les sources': 'Compatible MCP ou skills, comme Claude Code ou Codex',
          },
          {
            'Élément': 'Modèle local',
            'Selon les sources': 'Ollama ou llama.cpp, contexte d’au moins 64K',
          },
          {
            'Élément': 'Spaces macOS',
            'Selon les sources': 'macOS 26 ou plus sur Apple Silicon',
          },
          {
            'Élément': 'Prix',
            'Selon les sources': 'Gratuit 0 $ ; Pro 18 $/mois (15 $ à l’année) ; Teams 30 $/siège (25 $ à l’année)',
          },
        ],
        note: 'Les offres concernent le relais hébergé pour joindre vos ordinateurs à distance. Aucune exigence de RAM ou de mémoire graphique pour les modèles locaux n’a été trouvée.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Chaque point vient de la documentation ou du README ; aucun n’a été testé.**',
        ],
        items: [
          '**Contrôle en arrière-plan.** Le pilote peut agir sans déplacer votre pointeur quand l’application et la plateforme le permettent.',
          '**CLI, MCP et SDK.** Des SDK Python, TypeScript et Rust sont listés.',
          '**Bacs à sable locaux.** Conteneurs et VM se créent via la CLI ou Python.',
          '**Modèles texte seul.** Une option fait travailler l’agent sur l’arbre d’accessibilité, sans captures.',
          '**Trois modes de permission.** Standard, borné par manifeste, et sans restriction.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Le pilote travaille sur votre machine ; ce que le modèle voit dépend du modèle connecté, un modèle cloud reçoit donc le contenu de l’écran.** Pour le relais Spaces, le site de Cua indique que le relais peut lire le trafic au passage, sans le stocker.',
          'La télémétrie d’usage est activée par défaut. La documentation la dit sans contenu, sans prompts, texte saisi, captures ni chemins de fichiers, et envoyée à un point d’accès européen de PostHog. `cua-driver telemetry disable` ou `DO_NOT_TRACK=1` l’arrêtent.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Le [guide des permissions](https://cua.ai/docs/cua-driver/guides/permissions) précise que le mode sans restriction n’offre aucune protection contre l’injection de prompts ; réservez-le à des machines jetables.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Développeurs** voulant qu’un agent de code teste ou pilote des applications de bureau.',
          '**Utilisateurs de modèles locaux** sachant gérer la taille du contexte et acceptant des résultats moins bons qu’avec de grands modèles cloud.',
          '**Équipes capables d’isoler l’agent** dans une VM ou sur un ordinateur dédié.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Sécurité réelle.** Aucun test de ce que fait un agent avec ces droits.',
          '**Fiabilité des modèles locaux.** Les chiffres de tokens et les démos de l’éditeur n’ont pas été vérifiés.',
          '**Avis de sécurité.** Les [avis publiés](https://github.com/trycua/cua/security/advisories) comptent deux failles de gravité élevée dans le paquet abandonné cua-agent, corrigées en 0.9.1.',
          '**Licences.** Certaines parties sont sous FSL-1.1-MIT et une extension de perception facultative contient un modèle AGPL-3.0 ; vérifiez avant redistribution.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: [
          'Outil',
          'Licence',
          'Différence principale',
        ],
        rows: [
          {
            Outil: '[Browser Use](/fr/power-local-llm/browser-use-review)',
            Licence: 'MIT',
            'Différence principale': 'Automatisation de navigateur pour agents',
          },
          {
            Outil: '[usecomputer](/fr/power-local-llm/usecomputer-review)',
            Licence: 'MIT',
            'Différence principale': 'CLI de contrôle de l’écran et de la saisie',
          },
          {
            Outil: '[Open Interpreter](/fr/power-local-llm/open-interpreter-review)',
            Licence: 'Apache 2.0',
            'Différence principale': 'Exécute du code sur votre machine via un modèle',
          },
        ],
        note: 'Licences telles que listées dans l’annuaire ; aucun de ces outils n’a été testé face à Cua.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Cua est-il gratuit ?',
            a: 'Le pilote, le SDK et Lume sont sous MIT. Cua Spaces est gratuit sur vos ordinateurs ; les offres de relais au-delà du quota et Cua Cloud sont payantes.',
          },
          {
            q: 'Cua Spaces est-il encore développé ?',
            a: 'Le README parle de maintenance sans nouveautés, mais des versions continuent de paraître.',
          },
          {
            q: 'Quels systèmes sont pris en charge ?',
            a: 'macOS, Windows et Linux pour le pilote ; Lume exige Apple Silicon.',
          },
          {
            q: 'Qui édite Cua ?',
            a: 'Cua AI, Inc., dont la politique de confidentialité donne une adresse à Dover, dans le Delaware.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Cua convient aux développeurs qui veulent faire travailler des agents dans de vraies applications et savent poser des limites. Utilisez le mode borné ou une VM séparée, coupez la télémétrie si vous n’en voulez pas et gardez à l’esprit qu’un modèle cloud voit ce que voit l’agent.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Cua](https://cua.ai) — pages produit.',
          '[Dépôt et README de Cua](https://github.com/trycua/cua#readme) — README avec licences et paquets abandonnés.',
          '[Modes de permission](https://cua.ai/docs/cua-driver/guides/permissions) — modes de permission et limites.',
          '[Exploiter Cua Driver](https://cua.ai/docs/cua-driver/guides/operate) — télémétrie et fonctionnement du service.',
          '[Guide des modèles locaux](https://cua.ai/docs/cua-driver/guides/local-models) — configuration avec Ollama et llama.cpp.',
          '[Tarifs](https://cua.ai/pricing) — offres de relais, lues le 25 décembre 2026.',
          '[Politique de confidentialité](https://cua.ai/privacy-policy) — nom et adresse de la société.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Browser Use](/fr/power-local-llm/browser-use-review) — Automatisation de navigateur pour agents',
          '[usecomputer](/fr/power-local-llm/usecomputer-review) — CLI de contrôle de l’écran et de la saisie',
          '[Open Interpreter](/fr/power-local-llm/open-interpreter-review) — Exécute du code sur votre machine via un modèle',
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
    title: 'Cua: los agentes actúan sin pedir confirmación',
    seoTitle: 'Reseña de Cua: agentes que actúan sin pedir permiso',
    intro: '[Cua](https://cua.ai) es un conjunto de herramientas de código abierto de Cua AI, Inc. que permite a agentes de IA manejar aplicaciones de escritorio en macOS, Windows y Linux. Su núcleo, Cua Driver, también funciona con un modelo local mediante Ollama o llama.cpp. Esta reseña trata Cua Spaces 0.45.8 (25 de diciembre de 2026) y Cua Driver 0.86.0 (24 de diciembre de 2026, marcada como preversión en GitHub), según la documentación y el repositorio leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Cua.',
    metaDescription: 'Reseña de Cua: Cua Driver deja que los agentes usen tus apps, y el modo por defecto hace clic, escribe y graba sin preguntar. Telemetría activada.',
    twitterDescription: 'Reseña de Cua: control de escritorio de código abierto para agentes. El modo por defecto no pregunta y la telemetría está activada.',
    audience: 'Desarrolladores que quieren que un agente de código maneje aplicaciones de escritorio y saber qué puede hacer sin preguntar.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña cua',
    targetKeywords: [
      'reseña cua',
      'cua driver',
      'trycua cua',
      'agente computer use local',
      'cua driver ollama',
      'cua permisos',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Cua da a un agente de IA herramientas para ver y manejar aplicaciones nativas y navegadores de tu equipo, por línea de comandos, MCP o SDK.** **Según la guía de permisos, el modo por defecto deja al agente hacer clic, escribir y grabar sin preguntar, así que elige primero el modo.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Cua con un modelo local?',
        answer: 'Sí. Hay una guía para manejar aplicaciones con un modelo en tu propia máquina mediante Ollama o llama.cpp. Recomienda un contexto de al menos 64K y una lista de herramientas corta.',
        bullets: [
          'Cua Driver y Lume tienen licencia MIT.',
          'Cua Spaces tiene código disponible bajo FSL-1.1-MIT y está en mantenimiento.',
          'En macOS hacen falta Accesibilidad y Grabación de pantalla.',
          'La telemetría viene activada y se puede desactivar.',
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
        label: 'Antes de instalar Cua',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Cua?',
        anchor: 'what-is-cua',
      },
      {
        label: 'Cómo conseguirlo',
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
            text: 'Cua es un conjunto de herramientas de código abierto para que agentes de IA usen aplicaciones de escritorio y ejecuten tareas en entornos aislados locales o en la nube.',
          },
          {
            type: 'plain-terms',
            text: 'Instalas un controlador, conectas tu agente de código y este puede manejar los programas en pantalla.',
          },
        ],
        items: [
          'Núcleo: Cua Driver funciona en macOS, Windows y Linux.',
          'Por defecto: el modo estándar actúa sin preguntar.',
          'Coste: el código es gratis; los planes de relay alojado y Cua Cloud son de pago.',
          'Privacidad: la telemetría viene activada.',
          'Mantenimiento: versiones del 24 y 25 de diciembre de 2026, sin aviso de proyecto abandonado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la documentación y el repositorio leídos el 25 de diciembre de 2026. PromptQuorum no ha ejecutado Cua; no se valoran fiabilidad ni seguridad en la práctica.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Cua',
        content: '**Un agente con acceso al escritorio hace cosas reales en tu equipo, así que fija el modo de permisos antes de la primera tarea.**',
        items: [
          'No se dice de entrada: en el modo estándar, la entrada, la grabación y la transferencia de archivos validada ocurren [sin preguntar](https://cua.ai/docs/cua-driver/guides/permissions).',
          'Límite conocido: la [página de plataformas](https://cua.ai/docs/cua-driver/concepts/platform-support) señala carencias en Linux Wayland y califica KDE e Hyprland de experimentales.',
          'Cuidado: el README dice que el paquete abandonado cuabot tiene fallos de seguridad conocidos y pide no ejecutarlo.',
          'Alternativas: [Browser Use](/es/power-local-llm/browser-use-review), [usecomputer](/es/power-local-llm/usecomputer-review) u [Open Interpreter](/es/power-local-llm/open-interpreter-review).',
          'Lo que añade esta página: permisos, telemetría, licencias y avisos de seguridad en un solo sitio.',
        ],
        note: 'Leído el 25 de diciembre de 2026; son afirmaciones del fabricante, no resultados de pruebas.',
      },
      overview: {
        id: 'what-is-cua',
        title: '¿Qué es Cua?',
        content: [
          '**Cua es un repositorio de herramientas relacionadas: Cua Driver para manejar tu propio equipo, Lume para máquinas virtuales macOS y Linux en Apple Silicon, y el SDK y la CLI de Cua para entornos aislados locales.** Incluye además la app Cua Spaces, que da a los agentes escritorios completos en tus máquinas, y Cua Bench para evaluarlos.',
          'El fabricante es Cua AI, Inc. La dirección trycua.com redirige ahora a [cua.ai](https://cua.ai). Según el README, tú aportas el agente y el modelo; el código está en [trycua/cua](https://github.com/trycua/cua).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        itemHeadings: true,
        content: [
          '**Cua Driver se instala con un script; Cua Spaces tiene instaladores firmados para macOS y versiones para Windows y Linux.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Driver (macOS, Linux)',
            'Cómo conseguirlo': '`/bin/bash -c "$(curl -fsSL https://cua.ai/driver/install.sh)"`',
          },
          {
            'Opción': 'Driver (Windows)',
            'Cómo conseguirlo': '`irm https://cua.ai/driver/install.ps1 | iex`',
          },
          {
            'Opción': 'Instaladores de Spaces',
            'Cómo conseguirlo': '[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[cua.ai](https://cua.ai)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[github.com/trycua/cua](https://github.com/trycua/cua)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo conseguirlo': '[cua.ai/privacy-policy](https://cua.ai/privacy-policy)',
          },
        ],
        note: 'Versiones revisadas: Cua Spaces 0.45.8 del 25 de diciembre de 2026 y Cua Driver 0.86.0 del 24 de diciembre de 2026 (preversión), según GitHub. Lee un script de instalación antes de ejecutarlo. Los precios en tu país pueden variar según impuestos locales.',
      },
      requirements: {
        id: 'requirements',
        title: 'Qué necesitas',
        itemHeadings: true,
        content: [
          '**Los requisitos dependen de la parte que uses; el controlador necesita una sesión de escritorio y, en macOS, dos permisos.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'Sistema',
            'Según las fuentes': 'macOS 14+, Windows 10/11 o Linux de 64 bits con X11/XWayland y AT-SPI 2',
          },
          {
            Elemento: 'Permisos de macOS',
            'Según las fuentes': 'Accesibilidad y Grabación de pantalla',
          },
          {
            Elemento: 'Agente',
            'Según las fuentes': 'Compatible con MCP o skills, como Claude Code o Codex',
          },
          {
            Elemento: 'Modelo local',
            'Según las fuentes': 'Ollama o llama.cpp, contexto de al menos 64K',
          },
          {
            Elemento: 'Spaces de macOS',
            'Según las fuentes': 'macOS 26 o superior en Apple Silicon',
          },
          {
            Elemento: 'Precio',
            'Según las fuentes': 'Gratis 0 $; Pro 18 $/mes (15 $ anual); Teams 30 $ por puesto (25 $ anual)',
          },
        ],
        note: 'Los planes cubren el relay alojado para acceder a tus equipos desde fuera. No se encontraron requisitos de RAM o memoria gráfica para modelos locales.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: [
          '**Cada punto sale de la documentación o del README; ninguno se ha probado.**',
        ],
        items: [
          '**Control en segundo plano.** El controlador puede actuar sin mover tu puntero cuando la app y la plataforma lo permiten.',
          '**CLI, MCP y SDK.** Se listan SDK de Python, TypeScript y Rust.',
          '**Entornos aislados locales.** Contenedores y máquinas virtuales desde la CLI o Python.',
          '**Modelos solo de texto.** Una opción hace que el agente use el árbol de accesibilidad sin capturas.',
          '**Tres modos de permisos.** Estándar, acotado con manifiesto y sin restricciones.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**El controlador trabaja en tu equipo; lo que ve el modelo depende del que conectes, así que un modelo en la nube recibe el contenido de la pantalla.** Sobre el relay de Spaces, el sitio de Cua dice que puede leer el tráfico al pasar, aunque no lo almacena.',
          'La telemetría de uso viene activada. La documentación dice que no incluye contenido (prompts, texto escrito, capturas ni rutas) y que va a un punto europeo de PostHog. `cua-driver telemetry disable` o `DO_NOT_TRACK=1` la detienen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'La [guía de permisos](https://cua.ai/docs/cua-driver/guides/permissions) indica que el modo sin restricciones no ofrece protección contra la inyección de prompts; úsalo solo en máquinas desechables.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Desarrolladores** que quieren que un agente de código pruebe o maneje apps de escritorio.',
          '**Usuarios de modelos locales** que controlan el tamaño del contexto y aceptan peores resultados que con grandes modelos en la nube.',
          '**Equipos que pueden aislar al agente** en una máquina virtual o un equipo aparte.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Seguridad en la práctica.** No se probó qué hace un agente con estos permisos.',
          '**Fiabilidad con modelos locales.** No se verificaron las cifras de tokens ni las demos del fabricante.',
          '**Avisos de seguridad.** Los [avisos publicados](https://github.com/trycua/cua/security/advisories) incluyen dos de gravedad alta en el paquete abandonado cua-agent, corregidos en 0.9.1.',
          '**Licencias.** Hay partes bajo FSL-1.1-MIT y una extensión de percepción opcional incluye un modelo AGPL-3.0; revísalo antes de redistribuir.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: [
          'Herramienta',
          'Licencia',
          'Diferencia principal',
        ],
        rows: [
          {
            Herramienta: '[Browser Use](/es/power-local-llm/browser-use-review)',
            Licencia: 'MIT',
            'Diferencia principal': 'Automatización de navegador para agentes',
          },
          {
            Herramienta: '[usecomputer](/es/power-local-llm/usecomputer-review)',
            Licencia: 'MIT',
            'Diferencia principal': 'CLI de control de pantalla y entrada',
          },
          {
            Herramienta: '[Open Interpreter](/es/power-local-llm/open-interpreter-review)',
            Licencia: 'Apache 2.0',
            'Diferencia principal': 'Ejecuta código en tu equipo mediante un modelo',
          },
        ],
        note: 'Licencias según el directorio; ninguna de estas herramientas se probó frente a Cua.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Cua es gratis?',
            a: 'El controlador, el SDK y Lume tienen licencia MIT. Cua Spaces es gratis en tus equipos; los planes de relay por encima del límite y Cua Cloud son de pago.',
          },
          {
            q: '¿Se sigue desarrollando Cua Spaces?',
            a: 'El README habla de mantenimiento sin funciones nuevas, aunque siguen saliendo versiones.',
          },
          {
            q: '¿Qué sistemas admite?',
            a: 'El controlador funciona en macOS, Windows y Linux; Lume necesita Apple Silicon.',
          },
          {
            q: '¿Quién desarrolla Cua?',
            a: 'Cua AI, Inc., que indica en su política de privacidad una dirección en Dover, Delaware.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Cua encaja con desarrolladores que quieren agentes trabajando en aplicaciones reales y saben poner límites. Usa el modo acotado o una máquina virtual aparte, desactiva la telemetría si no la quieres y recuerda que un modelo en la nube ve lo que ve el agente.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de Cua](https://cua.ai) — páginas de producto.',
          '[Repositorio y README de Cua](https://github.com/trycua/cua#readme) — README con licencias y paquetes abandonados.',
          '[Modos de permisos](https://cua.ai/docs/cua-driver/guides/permissions) — modos de permisos y límites.',
          '[Operar Cua Driver](https://cua.ai/docs/cua-driver/guides/operate) — telemetría y funcionamiento del servicio.',
          '[Guía de modelos locales](https://cua.ai/docs/cua-driver/guides/local-models) — configuración con Ollama y llama.cpp.',
          '[Precios](https://cua.ai/pricing) — planes de relay, leídos el 25 de diciembre de 2026.',
          '[Política de privacidad](https://cua.ai/privacy-policy) — nombre y dirección de la empresa.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Browser Use](/es/power-local-llm/browser-use-review) — Automatización de navegador para agentes',
          '[usecomputer](/es/power-local-llm/usecomputer-review) — CLI de control de pantalla y entrada',
          '[Open Interpreter](/es/power-local-llm/open-interpreter-review) — Ejecuta código en tu equipo mediante un modelo',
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
    title: 'Cua: agentes agem sem pedir confirmação',
    seoTitle: 'Análise do Cua: agentes agem sem pedir confirmação',
    intro: '[Cua](https://cua.ai) é um conjunto de ferramentas de código aberto da Cua AI, Inc. que permite a agentes de IA operar aplicativos de desktop no macOS, Windows e Linux. O núcleo, o Cua Driver, também funciona com um modelo local via Ollama ou llama.cpp. Esta análise trata do Cua Spaces 0.45.8 (25 de dezembro de 2026) e do Cua Driver 0.86.0 (24 de dezembro de 2026, marcado como pré-lançamento no GitHub), com base na documentação e no repositório lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Cua.',
    metaDescription: 'Análise do Cua: o Cua Driver deixa agentes usarem seus apps, e o modo padrão clica, digita e grava sem perguntar. A telemetria já vem ativada.',
    twitterDescription: 'Análise do Cua: controle de desktop de código aberto para agentes. O modo padrão não pergunta e a telemetria vem ativada.',
    audience: 'Desenvolvedores que querem que um agente de código opere aplicativos de desktop e saber o que ele pode fazer sem perguntar.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise cua',
    targetKeywords: [
      'análise cua',
      'cua driver',
      'trycua cua',
      'agente computer use local',
      'cua driver ollama',
      'cua permissões',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**O Cua dá a um agente de IA ferramentas para ver e operar aplicativos nativos e navegadores no seu computador, por linha de comando, MCP ou SDK.** **Segundo o guia de permissões, o modo padrão deixa o agente clicar, digitar e gravar sem perguntar, então escolha o modo primeiro.**',
    quickAnswerTop: {
      pt: {
        question: 'O Cua funciona com um modelo local?',
        answer: 'Sim. Há um guia para operar aplicativos com um modelo na sua própria máquina via Ollama ou llama.cpp. Ele recomenda contexto de pelo menos 64K e uma lista curta de ferramentas.',
        bullets: [
          'Cua Driver e Lume têm licença MIT.',
          'Cua Spaces tem código disponível sob FSL-1.1-MIT e está em manutenção.',
          'No macOS são necessárias Acessibilidade e Gravação de Tela.',
          'A telemetria vem ativada e pode ser desligada.',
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
        label: 'Antes de instalar o Cua',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Cua?',
        anchor: 'what-is-cua',
      },
      {
        label: 'Como obter',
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
            text: 'O Cua é um conjunto de ferramentas de código aberto para agentes de IA usarem aplicativos de desktop e executarem tarefas em sandboxes locais ou na nuvem.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala um driver, conecta seu agente de código e ele passa a operar os programas na tela.',
          },
        ],
        items: [
          'Núcleo: o Cua Driver roda em macOS, Windows e Linux.',
          'Padrão: o modo standard age sem pedir confirmação.',
          'Custo: o código é grátis; planos de relay hospedado e o Cua Cloud são pagos.',
          'Privacidade: a telemetria vem ativada.',
          'Manutenção: versões de 24 e 25 de dezembro de 2026, sem aviso de projeto parado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado na documentação e no repositório lidos em 25 de dezembro de 2026. A PromptQuorum não executou o Cua; confiabilidade e segurança na prática não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Cua',
        content: '**Um agente com acesso ao desktop faz coisas reais no seu computador, então defina o modo de permissão antes da primeira tarefa.**',
        items: [
          'Não é dito logo de início: no modo padrão, entrada, gravação e transferência validada de arquivos acontecem [sem confirmação](https://cua.ai/docs/cua-driver/guides/permissions).',
          'Limite conhecido: a [página de plataformas](https://cua.ai/docs/cua-driver/concepts/platform-support) aponta lacunas no Linux Wayland e chama o suporte a KDE e Hyprland de experimental.',
          'Atenção: o README diz que o pacote descontinuado cuabot tem falhas de segurança conhecidas e pede para não executá-lo.',
          'Alternativas: [Browser Use](/pt/power-local-llm/browser-use-review), [usecomputer](/pt/power-local-llm/usecomputer-review) ou [Open Interpreter](/pt/power-local-llm/open-interpreter-review).',
          'O que esta página acrescenta: permissões, telemetria, licenças e alertas de segurança em um só lugar.',
        ],
        note: 'Lido em 25 de dezembro de 2026; são afirmações do fabricante, não resultados de testes.',
      },
      overview: {
        id: 'what-is-cua',
        title: 'O que é o Cua?',
        content: [
          '**O Cua é um repositório de ferramentas relacionadas: Cua Driver para operar o seu computador, Lume para máquinas virtuais macOS e Linux em Apple Silicon, e o SDK e a CLI do Cua para sandboxes locais.** Há ainda o app Cua Spaces, que dá aos agentes desktops completos nas suas máquinas, e o Cua Bench para avaliá-los.',
          'O fabricante é a Cua AI, Inc. O endereço trycua.com agora redireciona para [cua.ai](https://cua.ai). Segundo o README, você traz o agente e o modelo; o código está em [trycua/cua](https://github.com/trycua/cua).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        itemHeadings: true,
        content: [
          '**O Cua Driver é instalado por um script; o Cua Spaces tem instaladores assinados para macOS e versões para Windows e Linux.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Driver (macOS, Linux)',
            'Como obter': '`/bin/bash -c "$(curl -fsSL https://cua.ai/driver/install.sh)"`',
          },
          {
            'Opção': 'Driver (Windows)',
            'Como obter': '`irm https://cua.ai/driver/install.ps1 | iex`',
          },
          {
            'Opção': 'Instaladores do Spaces',
            'Como obter': '[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[cua.ai](https://cua.ai)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/trycua/cua](https://github.com/trycua/cua)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[cua.ai/privacy-policy](https://cua.ai/privacy-policy)',
          },
        ],
        note: 'Versões analisadas: Cua Spaces 0.45.8 de 25 de dezembro de 2026 e Cua Driver 0.86.0 de 24 de dezembro de 2026 (pré-lançamento), segundo o GitHub. Leia um script de instalação antes de executá-lo. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      requirements: {
        id: 'requirements',
        title: 'O que você precisa',
        itemHeadings: true,
        content: [
          '**Os requisitos dependem da parte usada; o driver precisa de uma sessão de desktop e, no macOS, de duas permissões.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'Sistema',
            'Segundo as fontes': 'macOS 14+, Windows 10/11 ou Linux 64 bits com X11/XWayland e AT-SPI 2',
          },
          {
            Item: 'Permissões no macOS',
            'Segundo as fontes': 'Acessibilidade e Gravação de Tela',
          },
          {
            Item: 'Agente',
            'Segundo as fontes': 'Compatível com MCP ou skills, como Claude Code ou Codex',
          },
          {
            Item: 'Modelo local',
            'Segundo as fontes': 'Ollama ou llama.cpp, contexto de pelo menos 64K',
          },
          {
            Item: 'Spaces no macOS',
            'Segundo as fontes': 'macOS 26 ou superior em Apple Silicon',
          },
          {
            Item: 'Preço',
            'Segundo as fontes': 'Grátis US$ 0; Pro US$ 18/mês (US$ 15 anual); Teams US$ 30 por assento (US$ 25 anual)',
          },
        ],
        note: 'Os planos cobrem o relay hospedado para acessar seus computadores de fora. Não encontramos requisitos de RAM ou memória de vídeo para modelos locais.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: [
          '**Cada item vem da documentação ou do README; nenhum foi testado.**',
        ],
        items: [
          '**Controle em segundo plano.** O driver pode agir sem mover o seu ponteiro quando o app e a plataforma permitem.',
          '**CLI, MCP e SDKs.** São listados SDKs para Python, TypeScript e Rust.',
          '**Sandboxes locais.** Contêineres e máquinas virtuais pela CLI ou por Python.',
          '**Modelos só de texto.** Uma opção faz o agente usar a árvore de acessibilidade sem capturas.',
          '**Três modos de permissão.** Padrão, limitado por manifesto e irrestrito.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O driver trabalha na sua máquina; o que o modelo vê depende do modelo conectado, então um modelo na nuvem recebe o conteúdo da tela.** Sobre o relay do Spaces, o site do Cua diz que ele pode ler o tráfego na passagem, sem armazená-lo.',
          'A telemetria de uso vem ativada. A documentação afirma que não inclui conteúdo (prompts, texto digitado, capturas ou caminhos) e vai para um endpoint europeu do PostHog. `cua-driver telemetry disable` ou `DO_NOT_TRACK=1` desligam.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'O [guia de permissões](https://cua.ai/docs/cua-driver/guides/permissions) informa que o modo irrestrito não protege contra injeção de prompts; use-o apenas em máquinas descartáveis.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Desenvolvedores** que querem um agente de código testando ou operando apps de desktop.',
          '**Usuários de modelos locais** que controlam o tamanho do contexto e aceitam resultados piores que os de grandes modelos na nuvem.',
          '**Equipes que conseguem isolar o agente** em uma máquina virtual ou outro computador.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Segurança na prática.** Não testamos o que um agente faz com essas permissões.',
          '**Confiabilidade com modelos locais.** Os números de tokens e as demos do fabricante não foram verificados.',
          '**Alertas de segurança.** Os [alertas publicados](https://github.com/trycua/cua/security/advisories) incluem dois de gravidade alta no pacote descontinuado cua-agent, corrigidos na 0.9.1.',
          '**Licenças.** Há partes sob FSL-1.1-MIT e uma extensão de percepção opcional inclui um modelo AGPL-3.0; confira antes de redistribuir.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: [
          'Ferramenta',
          'Licença',
          'Principal diferença',
        ],
        rows: [
          {
            Ferramenta: '[Browser Use](/pt/power-local-llm/browser-use-review)',
            'Licença': 'MIT',
            'Principal diferença': 'Automação de navegador para agentes',
          },
          {
            Ferramenta: '[usecomputer](/pt/power-local-llm/usecomputer-review)',
            'Licença': 'MIT',
            'Principal diferença': 'CLI de controle de tela e entrada',
          },
          {
            Ferramenta: '[Open Interpreter](/pt/power-local-llm/open-interpreter-review)',
            'Licença': 'Apache 2.0',
            'Principal diferença': 'Executa código no seu computador por meio de um modelo',
          },
        ],
        note: 'Licenças conforme o diretório; nenhuma dessas ferramentas foi testada contra o Cua.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Cua é grátis?',
            a: 'O driver, o SDK e o Lume têm licença MIT. O Cua Spaces é grátis nos seus computadores; planos de relay acima do limite e o Cua Cloud são pagos.',
          },
          {
            q: 'O Cua Spaces ainda é desenvolvido?',
            a: 'O README fala em manutenção sem novos recursos, mas novas versões continuam saindo.',
          },
          {
            q: 'Quais sistemas são suportados?',
            a: 'O driver roda em macOS, Windows e Linux; o Lume exige Apple Silicon.',
          },
          {
            q: 'Quem desenvolve o Cua?',
            a: 'A Cua AI, Inc., que informa na política de privacidade um endereço em Dover, Delaware.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Cua serve a desenvolvedores que querem agentes trabalhando em aplicativos reais e sabem impor limites. Use o modo limitado ou uma máquina virtual separada, desligue a telemetria se não a quiser e lembre que um modelo na nuvem vê o que o agente vê.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site do Cua](https://cua.ai) — páginas do produto.',
          '[Repositório e README do Cua](https://github.com/trycua/cua#readme) — README com licenças e pacotes descontinuados.',
          '[Modos de permissão](https://cua.ai/docs/cua-driver/guides/permissions) — modos de permissão e limites.',
          '[Operar o Cua Driver](https://cua.ai/docs/cua-driver/guides/operate) — telemetria e funcionamento do serviço.',
          '[Guia de modelos locais](https://cua.ai/docs/cua-driver/guides/local-models) — configuração com Ollama e llama.cpp.',
          '[Preços](https://cua.ai/pricing) — planos de relay, lidos em 25 de dezembro de 2026.',
          '[Política de privacidade](https://cua.ai/privacy-policy) — nome e endereço da empresa.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Browser Use](/pt/power-local-llm/browser-use-review) — Automação de navegador para agentes',
          '[usecomputer](/pt/power-local-llm/usecomputer-review) — CLI de controle de tela e entrada',
          '[Open Interpreter](/pt/power-local-llm/open-interpreter-review) — Executa código no seu computador por meio de um modelo',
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
    title: 'Cuaレビュー：確認なしで操作する初期設定に注意',
    seoTitle: 'Cuaレビュー：確認なしで操作する初期設定に注意',
    intro: '[Cua](https://cua.ai)は、Cua AI, Inc.が開発するオープンソースのツール群で、AIエージェントがmacOS、Windows、Linuxのデスクトップアプリを操作できるようにします。中核のCua Driverは、Ollamaやllama.cpp経由のローカルモデルでも使えます。本稿はCua Spaces 0.45.8（2026年12月25日）とCua Driver 0.86.0（2026年12月24日、GitHubではプレリリース表示）を対象に、2026年12月25日に読んだ文書とリポジトリに基づきます。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'Cuaレビュー：Cua Driverはエージェントにアプリを操作させます。初期の権限モードはクリック、入力、録画を確認なしで実行し、テレメトリも有効です。',
    twitterDescription: 'Cuaレビュー：AIエージェント向けのオープンソースなデスクトップ操作。初期モードは確認を出さず、テレメトリは有効です。',
    audience: 'コーディングエージェントにデスクトップアプリを操作させたい開発者で、確認なしに何ができるかを知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'cua レビュー',
    targetKeywords: [
      'cua レビュー',
      'cua driver',
      'trycua cua',
      'ローカル computer use',
      'cua driver ollama',
      'cua 権限',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Cuaは、AIエージェントがあなたのPCのネイティブアプリやブラウザーを見て操作するためのツールを、CLI、MCP、SDKで提供します。** **権限ガイドによると、初期の権限モードはクリック、入力、録画を確認なしで行うため、最初にモードを決めてください。**',
    quickAnswerTop: {
      ja: {
        question: 'ローカルモデルで使えますか？',
        answer: 'はい。Ollamaやllama.cppで自分のPC上のモデルにアプリを操作させるガイドがあります。コンテキストは64K以上、ツール一覧は少なめが推奨されています。',
        bullets: [
          'Cua DriverとLumeはMITライセンスです。',
          'Cua SpacesはFSL-1.1-MITでソース公開、保守モードです。',
          'macOSではアクセシビリティと画面収録の許可が必要です。',
          'テレメトリは初期状態で有効で、無効にできます。',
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
        label: 'Cuaをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Cuaとは',
        anchor: 'what-is-cua',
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
            text: 'Cuaは、AIエージェントがデスクトップアプリを使い、ローカルやクラウドのサンドボックスで作業するためのオープンソースツール群です。',
          },
          {
            type: 'plain-terms',
            text: 'ドライバーを入れてコーディングエージェントをつなぐと、画面上のプログラムを操作できるようになります。',
          },
        ],
        items: [
          '中核：Cua DriverはmacOS、Windows、Linuxで動きます。',
          '初期設定：standardモードは確認なしで実行します。',
          '費用：コードは無料で、ホスト型リレーのプランとCua Cloudは有料です。',
          'プライバシー：テレメトリは初期状態で有効です。',
          '保守状況：2026年12月24日と25日にリリースがあり、停滞の警告は不要です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に読んだ文書とリポジトリに基づきます。PromptQuorumはCuaを実行しておらず、実際の信頼性や安全性は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Cuaをインストールする前に',
        content: '**デスクトップを操作できるエージェントはPCに実際の変化を起こせるため、最初の作業の前に権限モードを決めてください。**',
        items: [
          '冒頭で目立たない点：standardモードでは入力、録画、検証済みのファイル転送が[確認なし](https://cua.ai/docs/cua-driver/guides/permissions)で実行されます。',
          '既知の制限：[対応環境のページ](https://cua.ai/docs/cua-driver/concepts/platform-support)は、Linux Waylandの制約を挙げ、KDEとHyprlandの対応を実験的としています。',
          '注意：READMEは、廃止されたcuabotパッケージに既知の脆弱性があり実行しないよう求めています。',
          '代替：[Browser Use](/ja/power-local-llm/browser-use-review)、[usecomputer](/ja/power-local-llm/usecomputer-review)、[Open Interpreter](/ja/power-local-llm/open-interpreter-review)。',
          'このページの役割：権限、テレメトリ、ライセンス、脆弱性情報をまとめています。',
        ],
        note: '2026年12月25日時点の情報です。開発元の説明であり、検証結果ではありません。',
      },
      overview: {
        id: 'what-is-cua',
        title: 'Cuaとは',
        content: [
          '**Cuaは関連ツールをまとめたリポジトリです。手元のPCを操作するCua Driver、Apple Silicon上でmacOSとLinuxの仮想マシンを作るLume、ローカルのサンドボックスを扱うCua SDKとCLIがあります。** 自分の機器上でエージェントに専用デスクトップを与えるCua Spacesと、評価用のCua Benchも含まれます。',
          '開発元はCua AI, Inc.です。trycua.comは現在[cua.ai](https://cua.ai)に転送されます。READMEによると、エージェントとモデルは利用者が用意します。コードは[trycua/cua](https://github.com/trycua/cua)にあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        itemHeadings: true,
        content: [
          '**Cua Driverはスクリプトで導入し、Cua SpacesはmacOS向けの署名付きインストーラーとWindows・Linux版があります。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Driver（macOS・Linux）',
            '入手方法': '`/bin/bash -c "$(curl -fsSL https://cua.ai/driver/install.sh)"`',
          },
          {
            '項目': 'Driver（Windows）',
            '入手方法': '`irm https://cua.ai/driver/install.ps1 | iex`',
          },
          {
            '項目': 'Spacesインストーラー',
            '入手方法': '[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[cua.ai](https://cua.ai)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/trycua/cua](https://github.com/trycua/cua)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[cua.ai/privacy-policy](https://cua.ai/privacy-policy)',
          },
        ],
        note: '確認した版はGitHubによるとCua Spaces 0.45.8（2026年12月25日）とCua Driver 0.86.0（2026年12月24日、プレリリース表示）です。スクリプトは実行前に中身を読んでください。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      requirements: {
        id: 'requirements',
        title: '必要な環境',
        itemHeadings: true,
        content: [
          '**必要条件は使う部分で異なります。ドライバーはデスクトップのセッションと、macOSでは二つの許可が必要です。**',
        ],
        columns: [
          '項目',
          '情報源の記載',
        ],
        rows: [
          {
            '項目': 'OS',
            '情報源の記載': 'macOS 14以上、Windows 10/11、X11/XWaylandとAT-SPI 2のある64bit Linux',
          },
          {
            '項目': 'macOSの許可',
            '情報源の記載': 'アクセシビリティと画面収録',
          },
          {
            '項目': 'エージェント',
            '情報源の記載': 'Claude CodeやCodexなどMCPやスキル対応のもの',
          },
          {
            '項目': 'ローカルモデル',
            '情報源の記載': 'Ollamaかllama.cpp、コンテキスト64K以上',
          },
          {
            '項目': 'macOSのSpaces',
            '情報源の記載': 'Apple Silicon上のmacOS 26以降',
          },
          {
            '項目': '料金',
            '情報源の記載': '無料0ドル、Proは月18ドル（年払い15ドル）、Teamsは1席30ドル（年払い25ドル）',
          },
        ],
        note: '料金プランは、外部から自分のPCに接続するホスト型リレーが対象です。ローカルモデルのRAMやVRAM要件は見つかりませんでした。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できた機能',
        content: [
          '**各項目は文書とREADMEが出典で、いずれも未検証です。**',
        ],
        items: [
          '**バックグラウンド操作。** アプリと環境が対応していれば、ポインターを動かさずに操作できます。',
          '**CLI、MCP、SDK。** Python、TypeScript、RustのSDKが挙げられています。',
          '**ローカルサンドボックス。** CLIやPythonからコンテナや仮想マシンを作れます。',
          '**テキスト専用モデル。** 画面画像を使わずアクセシビリティツリーで作業するオプションがあります。',
          '**三つの権限モード。** standard、マニフェストで範囲を限るbounded、unrestrictedです。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**ドライバーは手元のPCで動きますが、モデルが何を見るかは接続するモデル次第で、クラウドモデルには画面の内容が送られます。** Spacesのリレーについて、公式サイトは通過する通信を読み取れるが保存しないと述べています。',
          '利用状況のテレメトリは初期状態で有効です。文書ではプロンプト、入力文字、画像、ファイルパスなどの内容を含まず、PostHogのEUの受信先に送られるとしています。`cua-driver telemetry disable`か`DO_NOT_TRACK=1`で停止できます。',
        ],
        callouts: [
          {
            type: 'note',
            text: '[権限ガイド](https://cua.ai/docs/cua-driver/guides/permissions)は、unrestrictedモードではプロンプトインジェクションへの保護がないとしています。使い捨ての環境でのみ使ってください。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**コーディングエージェントにデスクトップアプリの確認や操作をさせたい開発者。**',
          '**コンテキスト量を管理でき、大型クラウドモデルより結果が劣ることを受け入れるローカルモデル利用者。**',
          '**仮想マシンや別のPCにエージェントを隔離できるチーム。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**実際の安全性。** この権限でエージェントが何をするかは試していません。',
          '**ローカルモデルの信頼性。** 開発元のトークン数やデモは確認していません。',
          '**脆弱性情報。** [公開情報](https://github.com/trycua/cua/security/advisories)には、廃止されたcua-agentの重大度「高」が2件あり、0.9.1で修正されています。',
          '**ライセンス。** 一部はFSL-1.1-MITで、任意の認識拡張にはAGPL-3.0のモデルが含まれます。再配布前に確認してください。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替',
        itemHeadings: true,
        columns: [
          'ツール',
          'ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'ツール': '[Browser Use](/ja/power-local-llm/browser-use-review)',
            'ライセンス': 'MIT',
            '主な違い': 'エージェント向けのブラウザー自動化',
          },
          {
            'ツール': '[usecomputer](/ja/power-local-llm/usecomputer-review)',
            'ライセンス': 'MIT',
            '主な違い': '画面と入力を操作するCLI',
          },
          {
            'ツール': '[Open Interpreter](/ja/power-local-llm/open-interpreter-review)',
            'ライセンス': 'Apache 2.0',
            '主な違い': 'モデル経由で手元のコードを実行',
          },
        ],
        note: 'ライセンスは一覧の記載に基づきます。いずれもCuaと比較検証はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Cuaは無料ですか？',
            a: 'ドライバー、SDK、LumeはMITライセンスです。Spacesは自分のPCでは無料で、枠を超えるリレープランとCua Cloudは有料です。',
          },
          {
            q: 'Cua Spacesは開発が続いていますか？',
            a: 'READMEは新機能を追加しない保守モードとしていますが、リリースは続いています。',
          },
          {
            q: '対応OSは何ですか？',
            a: 'ドライバーはmacOS、Windows、Linuxで、LumeはApple Siliconが必要です。',
          },
          {
            q: '開発元はどこですか？',
            a: 'Cua AI, Inc.で、プライバシーポリシーにはデラウェア州ドーバーの住所が記載されています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Cuaは、実際のデスクトップアプリでエージェントを働かせたい開発者で、範囲を決められる人に向きます。boundedモードか別の仮想マシンを使い、不要ならテレメトリを止め、クラウドモデルはエージェントと同じものを見ることを忘れないでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Cua公式サイト](https://cua.ai) — 製品ページ。',
          '[CuaのリポジトリとREADME](https://github.com/trycua/cua#readme) — ライセンスと廃止パッケージを含むREADME。',
          '[権限モード](https://cua.ai/docs/cua-driver/guides/permissions) — 権限モードとその制限。',
          '[Cua Driverの運用](https://cua.ai/docs/cua-driver/guides/operate) — テレメトリとサービス運用。',
          '[ローカルモデルのガイド](https://cua.ai/docs/cua-driver/guides/local-models) — Ollamaとllama.cppの設定。',
          '[料金](https://cua.ai/pricing) — リレープラン（2026年12月25日確認）。',
          '[プライバシーポリシー](https://cua.ai/privacy-policy) — 会社名と所在地。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Browser Use](/ja/power-local-llm/browser-use-review) — エージェント向けのブラウザー自動化',
          '[usecomputer](/ja/power-local-llm/usecomputer-review) — 画面と入力を操作するCLI',
          '[Open Interpreter](/ja/power-local-llm/open-interpreter-review) — モデル経由で手元のコードを実行',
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
    title: 'Cua 评测：默认权限下，智能体无需确认即可操作',
    seoTitle: 'Cua 评测：默认权限模式下，智能体无需确认即可操作',
    intro: '[Cua](https://cua.ai) 是 Cua AI, Inc. 的开源工具集，让 AI 智能体可以操作 macOS、Windows 和 Linux 上的桌面应用。核心组件 Cua Driver 也可配合 Ollama 或 llama.cpp 的本地模型使用。本文针对 Cua Spaces 0.45.8（2026年12月25日）和 Cua Driver 0.86.0（2026年12月24日，GitHub 标记为预发布），依据 2026年12月25日查阅的文档和仓库；PromptQuorum 未安装或测试过 Cua。',
    metaDescription: 'Cua 评测：Cua Driver 让智能体操作你的应用，默认权限模式下点击、输入和录屏均不再询问，且遥测默认开启。本文整理权限、费用、许可证与安全公告。',
    twitterDescription: 'Cua 评测：面向 AI 智能体的开源桌面控制。默认模式不弹确认，遥测默认开启。',
    audience: '想让编程智能体操作桌面应用、并想知道它无需询问能做什么的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'cua 评测',
    targetKeywords: [
      'cua 评测',
      'cua driver',
      'trycua cua',
      '本地 computer use',
      'cua driver ollama',
      'cua 权限',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Cua 为 AI 智能体提供通过命令行、MCP 或 SDK 查看并操作你电脑上原生应用和浏览器的工具。** **按权限指南，默认权限模式下，智能体无需询问即可点击、输入和录屏，请先选定权限模式。**',
    quickAnswerTop: {
      zh: {
        question: 'Cua 能配合本地模型使用吗？',
        answer: '可以。项目提供了用 Ollama 或 llama.cpp 让本机模型操作应用的指南，建议上下文不少于 64K，并保持工具列表精简。',
        bullets: [
          'Cua Driver 和 Lume 采用 MIT 许可证。',
          'Cua Spaces 按 FSL-1.1-MIT 开放源码，处于维护模式。',
          'macOS 需要辅助功能和屏幕录制权限。',
          '遥测默认开启，可以关闭。',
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
        label: '安装 Cua 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Cua 是什么？',
        anchor: 'what-is-cua',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '使用条件',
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
            text: 'Cua 是一组开源工具，让 AI 智能体使用桌面应用，并在本地或云端沙箱中执行任务。',
          },
          {
            type: 'plain-terms',
            text: '安装驱动并连接你的编程智能体后，它就能操作屏幕上的程序。',
          },
        ],
        items: [
          '核心：Cua Driver 支持 macOS、Windows 和 Linux。',
          '默认：standard 模式无需确认即执行。',
          '费用：代码免费；托管中继方案和 Cua Cloud 收费。',
          '隐私：遥测默认开启。',
          '维护：2026年12月24日和25日有版本发布，无需停更警告。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026年12月25日查阅的文档和仓库。PromptQuorum 未运行 Cua，不评价实际可靠性和安全性。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Cua 之前',
        content: '**能操作桌面的智能体会对电脑产生实际影响，请在第一个任务前设定权限模式。**',
        items: [
          '开头未突出说明：在 standard 模式下，输入、录屏和经过校验的文件传输[无需确认](https://cua.ai/docs/cua-driver/guides/permissions)。',
          '已知限制：[平台说明](https://cua.ai/docs/cua-driver/concepts/platform-support)列出了 Linux Wayland 的缺口，并称 KDE 和 Hyprland 支持为实验性。',
          '注意：README 称已弃用的 cuabot 软件包存在已知安全问题，要求不要运行。',
          '替代方案：[Browser Use](/zh/power-local-llm/browser-use-review)、[usecomputer](/zh/power-local-llm/usecomputer-review) 或 [Open Interpreter](/zh/power-local-llm/open-interpreter-review)。',
          '本页补充：权限、遥测、许可证和安全公告集中在一处。',
        ],
        note: '查阅日期为 2026年12月25日；内容为厂商说法，并非测试结果。',
      },
      overview: {
        id: 'what-is-cua',
        title: 'Cua 是什么？',
        content: [
          '**Cua 是一组相关工具的代码仓库：操作本机的 Cua Driver、在 Apple Silicon 上创建 macOS 与 Linux 虚拟机的 Lume，以及用于本地沙箱的 Cua SDK 和命令行工具。** 此外还有为智能体在你的设备上提供完整桌面的 Cua Spaces，以及用于评测的 Cua Bench。',
          '开发方是 Cua AI, Inc.。trycua.com 现在会跳转到 [cua.ai](https://cua.ai)。README 称智能体和模型由用户自备；代码位于 [trycua/cua](https://github.com/trycua/cua)。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        itemHeadings: true,
        content: [
          '**Cua Driver 用脚本安装；Cua Spaces 提供 macOS 签名安装包以及 Windows 和 Linux 版本。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': 'Driver（macOS、Linux）',
            '获取方法': '`/bin/bash -c "$(curl -fsSL https://cua.ai/driver/install.sh)"`',
          },
          {
            '项目': 'Driver（Windows）',
            '获取方法': '`irm https://cua.ai/driver/install.ps1 | iex`',
          },
          {
            '项目': 'Spaces 安装包',
            '获取方法': '[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)',
          },
          {
            '项目': '官网',
            '获取方法': '[cua.ai](https://cua.ai)',
          },
          {
            '项目': '源代码',
            '获取方法': '[github.com/trycua/cua](https://github.com/trycua/cua)',
          },
          {
            '项目': '隐私政策',
            '获取方法': '[cua.ai/privacy-policy](https://cua.ai/privacy-policy)',
          },
        ],
        note: '查阅版本：据 GitHub，Cua Spaces 0.45.8（2026年12月25日）和 Cua Driver 0.86.0（2026年12月24日，预发布标记）。执行安装脚本前请先阅读内容。',
      },
      requirements: {
        id: 'requirements',
        title: '使用条件',
        itemHeadings: true,
        content: [
          '**要求取决于使用哪一部分；驱动需要桌面会话，在 macOS 上还需两项系统权限。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': '操作系统',
            '来源说明': 'macOS 14+、Windows 10/11，或带 X11/XWayland 和 AT-SPI 2 的 64 位 Linux',
          },
          {
            '项目': 'macOS 权限',
            '来源说明': '辅助功能和屏幕录制',
          },
          {
            '项目': '智能体',
            '来源说明': '支持 MCP 或 skills，如 Claude Code、Codex',
          },
          {
            '项目': '本地模型',
            '来源说明': 'Ollama 或 llama.cpp，上下文至少 64K',
          },
          {
            '项目': 'macOS Spaces',
            '来源说明': 'Apple Silicon 上的 macOS 26 或更高',
          },
          {
            '项目': '价格',
            '来源说明': '免费 0 美元；Pro 每月 18 美元（年付 15）；Teams 每席位 30 美元（年付 25）',
          },
        ],
        note: '这些方案针对从外部访问自己电脑的托管中继。未找到本地模型所需内存或显存的数字。',
      },
      features: {
        id: 'key-features',
        title: '来源确认的功能',
        content: [
          '**以下内容来自文档和 README，均未经测试。**',
        ],
        items: [
          '**后台操作。** 应用和平台支持时，驱动可在不移动鼠标指针的情况下操作。',
          '**命令行、MCP 与 SDK。** 列出了 Python、TypeScript 和 Rust SDK。',
          '**本地沙箱。** 可通过命令行或 Python 创建容器和虚拟机。',
          '**纯文本模型。** 有选项让智能体只用无障碍树工作，不截图。',
          '**三种权限模式。** standard、按清单限定的 bounded，以及 unrestricted。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**驱动在你的电脑上运行；模型能看到什么取决于所连接的模型，因此云端模型会收到屏幕内容。** 关于 Spaces 中继，Cua 官网称中继在转发时可以读取流量，但不存储。',
          '使用遥测默认开启。文档称其不含内容（提示词、输入文字、截图、文件路径等），发送到 PostHog 的欧盟端点。运行 `cua-driver telemetry disable` 或设置 `DO_NOT_TRACK=1` 可关闭。',
        ],
        callouts: [
          {
            type: 'note',
            text: '[权限指南](https://cua.ai/docs/cua-driver/guides/permissions)指出 unrestricted 模式对提示词注入没有任何防护，仅应在可丢弃的环境中使用。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**想让编程智能体测试或操作桌面应用的开发者。**',
          '**能管理上下文大小、接受效果不及大型云端模型的本地模型用户。**',
          '**能把智能体隔离在虚拟机或备用电脑中的团队。**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: [
          '**实际安全性。** 未测试智能体在这些权限下会做什么。',
          '**本地模型可靠性。** 未核实厂商给出的 token 数据和演示。',
          '**安全公告。** [公告页面](https://github.com/trycua/cua/security/advisories)包含已弃用 cua-agent 的两项高危漏洞，已在 0.9.1 修复。',
          '**许可证。** 部分代码为 FSL-1.1-MIT，可选的感知扩展含 AGPL-3.0 模型，再分发前请核对。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: [
          '工具',
          '许可证',
          '主要区别',
        ],
        rows: [
          {
            '工具': '[Browser Use](/zh/power-local-llm/browser-use-review)',
            '许可证': 'MIT',
            '主要区别': '面向智能体的浏览器自动化',
          },
          {
            '工具': '[usecomputer](/zh/power-local-llm/usecomputer-review)',
            '许可证': 'MIT',
            '主要区别': '屏幕与输入控制命令行工具',
          },
          {
            '工具': '[Open Interpreter](/zh/power-local-llm/open-interpreter-review)',
            '许可证': 'Apache 2.0',
            '主要区别': '通过模型在本机运行代码',
          },
        ],
        note: '许可证依据目录记录；这些工具均未与 Cua 做对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Cua 免费吗？',
            a: '驱动、SDK 和 Lume 采用 MIT 许可证。Spaces 在自己的电脑上免费；超出免费额度的中继方案和 Cua Cloud 收费。',
          },
          {
            q: 'Cua Spaces 还在开发吗？',
            a: 'README 称其处于不再添加新功能的维护模式，但仍在发布版本。',
          },
          {
            q: '支持哪些系统？',
            a: '驱动支持 macOS、Windows 和 Linux；Lume 需要 Apple Silicon。',
          },
          {
            q: '谁开发 Cua？',
            a: 'Cua AI, Inc.，其隐私政策给出特拉华州多佛的地址。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Cua 适合想让智能体在真实桌面应用中工作、且愿意划定边界的开发者。建议使用 bounded 模式或单独的虚拟机，不需要时关闭遥测，并记住云端模型看到的就是智能体看到的。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Cua 官网](https://cua.ai) — 产品页面。',
          '[Cua 代码仓库与 README](https://github.com/trycua/cua#readme) — 含许可证与弃用软件包的 README。',
          '[权限模式](https://cua.ai/docs/cua-driver/guides/permissions) — 权限模式及其限制。',
          '[Cua Driver 运行说明](https://cua.ai/docs/cua-driver/guides/operate) — 遥测与服务运行。',
          '[本地模型指南](https://cua.ai/docs/cua-driver/guides/local-models) — Ollama 与 llama.cpp 配置。',
          '[价格](https://cua.ai/pricing) — 中继方案，2026年12月25日查阅。',
          '[隐私政策](https://cua.ai/privacy-policy) — 公司名称与地址。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Browser Use](/zh/power-local-llm/browser-use-review) — 面向智能体的浏览器自动化',
          '[usecomputer](/zh/power-local-llm/usecomputer-review) — 屏幕与输入控制命令行工具',
          '[Open Interpreter](/zh/power-local-llm/open-interpreter-review) — 通过模型在本机运行代码',
          '[本地 AI 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    title: 'مراجعة Cua: الوكيل يعمل دون طلب تأكيد افتراضياً',
    seoTitle: 'مراجعة Cua: الوكيل ينفذ دون تأكيد في الوضع الافتراضي',
    intro: '[Cua](https://cua.ai) حزمة أدوات مفتوحة المصدر من Cua AI, Inc. تتيح لوكلاء الذكاء الاصطناعي تشغيل تطبيقات سطح المكتب على macOS وWindows وLinux. ويعمل مكوّنها الأساسي Cua Driver أيضاً مع نموذج محلي عبر Ollama أو llama.cpp. تتناول هذه المراجعة Cua Spaces 0.45.8 (25 ديسمبر 2026) وCua Driver 0.86.0 (24 ديسمبر 2026، موسوم كإصدار أولي على GitHub)، استناداً إلى الوثائق والمستودع المقروءة في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum الأداة أو تختبرها.',
    metaDescription: 'مراجعة Cua: يتيح Cua Driver للوكلاء تشغيل تطبيقاتك، وفي الوضع الافتراضي ينقر ويكتب ويسجل دون سؤال، والقياس عن بعد مفعّل.',
    twitterDescription: 'مراجعة Cua: تحكم مفتوح المصدر بسطح المكتب للوكلاء. الوضع الافتراضي لا يسأل والقياس عن بعد مفعّل.',
    audience: 'المطورون الذين يريدون أن يشغّل وكيل البرمجة تطبيقات سطح المكتب ومعرفة ما يفعله دون سؤال.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة cua',
    targetKeywords: [
      'مراجعة cua',
      'cua driver',
      'trycua cua',
      'وكيل computer use محلي',
      'cua driver ollama',
      'صلاحيات cua',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**يمنح Cua وكيل الذكاء الاصطناعي أدوات لرؤية التطبيقات والمتصفحات على حاسوبك وتشغيلها عبر سطر الأوامر أو MCP أو حزم SDK.** **وفق دليل الصلاحيات، يتيح الوضع الافتراضي للوكيل النقر والكتابة والتسجيل دون سؤال، فاختر الوضع أولاً.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Cua مع نموذج محلي؟',
        answer: 'نعم. يوجد دليل لتشغيل التطبيقات بنموذج على جهازك عبر Ollama أو llama.cpp، وينصح بسياق لا يقل عن 64K وقائمة أدوات صغيرة.',
        bullets: [
          'Cua Driver وLume برخصة MIT.',
          'Cua Spaces متاح المصدر برخصة FSL-1.1-MIT وفي وضع الصيانة.',
          'يحتاج macOS إلى إذني إمكانية الوصول وتسجيل الشاشة.',
          'القياس عن بعد مفعّل افتراضياً ويمكن إيقافه.',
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
        label: 'قبل تثبيت Cua',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Cua؟',
        anchor: 'what-is-cua',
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
            text: 'Cua مجموعة أدوات مفتوحة المصدر تمكّن الوكلاء من استخدام تطبيقات سطح المكتب وتنفيذ المهام في بيئات معزولة محلية أو سحابية.',
          },
          {
            type: 'plain-terms',
            text: 'تثبّت برنامج التشغيل وتربط وكيل البرمجة، فيصبح قادراً على تشغيل البرامج على الشاشة.',
          },
        ],
        items: [
          'الأساس: يعمل Cua Driver على macOS وWindows وLinux.',
          'الافتراضي: وضع standard ينفذ دون تأكيد.',
          'التكلفة: الشيفرة مجانية، وخطط الترحيل المستضاف وCua Cloud مدفوعة.',
          'الخصوصية: القياس عن بعد مفعّل افتراضياً.',
          'الصيانة: إصدارات بتاريخ 24 و25 ديسمبر 2026، فلا ينطبق تحذير المشروع المتوقف.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'تعتمد على الوثائق والمستودع المقروءة في 25 ديسمبر 2026. لم تشغّل PromptQuorum أداة Cua، لذا لا تقييم للموثوقية أو الأمان عملياً.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Cua',
        content: '**وكيل لديه وصول إلى سطح المكتب يفعل أشياء حقيقية على حاسوبك، فحدد وضع الصلاحيات قبل أول مهمة.**',
        items: [
          'لا يُذكر في البداية: في وضع standard تُنفذ عمليات الإدخال والتسجيل ونقل الملفات المتحقق منه [دون تأكيد](https://cua.ai/docs/cua-driver/guides/permissions).',
          'قيد معروف: تذكر [صفحة المنصات](https://cua.ai/docs/cua-driver/concepts/platform-support) ثغرات في Linux Wayland وتصف دعم KDE وHyprland بأنه تجريبي.',
          'تنبيه: يقول ملف README إن حزمة cuabot المتوقفة بها مشكلات أمنية معروفة ويطلب عدم تشغيلها.',
          'البدائل: [Browser Use](/ar/power-local-llm/browser-use-review) أو [usecomputer](/ar/power-local-llm/usecomputer-review) أو [Open Interpreter](/ar/power-local-llm/open-interpreter-review).',
          'ما تضيفه هذه الصفحة: الصلاحيات والقياس عن بعد والتراخيص والتنبيهات الأمنية في مكان واحد.',
        ],
        note: 'قُرئت في 25 ديسمبر 2026؛ وهي أقوال الشركة لا نتائج اختبار.',
      },
      overview: {
        id: 'what-is-cua',
        title: 'ما هو Cua؟',
        content: [
          '**Cua مستودع أدوات مترابطة: Cua Driver لتشغيل حاسوبك، وLume لأجهزة افتراضية بنظامي macOS وLinux على Apple Silicon، وحزمة SDK وأداة سطر أوامر للبيئات المعزولة المحلية.** ويضم أيضاً تطبيق Cua Spaces الذي يمنح الوكلاء أسطح مكتب كاملة على أجهزتك، وCua Bench للتقييم.',
          'الشركة المطورة Cua AI, Inc. ويحوّل العنوان trycua.com الآن إلى [cua.ai](https://cua.ai). ووفق README فأنت تحضر الوكيل والنموذج؛ الشيفرة في [trycua/cua](https://github.com/trycua/cua).',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        itemHeadings: true,
        content: [
          '**يُثبّت Cua Driver ببرنامج نصي، ولـ Cua Spaces مثبّتات موقعة لنظام macOS ونسخ لـ Windows وLinux.**',
        ],
        columns: [
          'الخيار',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Driver (macOS وLinux)',
            'كيفية الحصول عليه': '`/bin/bash -c "$(curl -fsSL https://cua.ai/driver/install.sh)"`',
          },
          {
            'الخيار': 'Driver (Windows)',
            'كيفية الحصول عليه': '`irm https://cua.ai/driver/install.ps1 | iex`',
          },
          {
            'الخيار': 'مثبّتات Spaces',
            'كيفية الحصول عليه': '[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)',
          },
          {
            'الخيار': 'الموقع',
            'كيفية الحصول عليه': '[cua.ai](https://cua.ai)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[github.com/trycua/cua](https://github.com/trycua/cua)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'كيفية الحصول عليه': '[cua.ai/privacy-policy](https://cua.ai/privacy-policy)',
          },
        ],
        note: 'الإصداران المراجعان: Cua Spaces 0.45.8 بتاريخ 25 ديسمبر 2026 وCua Driver 0.86.0 بتاريخ 24 ديسمبر 2026 (موسوم كأولي) وفق GitHub. اقرأ البرنامج النصي قبل تنفيذه.',
      },
      requirements: {
        id: 'requirements',
        title: 'المتطلبات',
        itemHeadings: true,
        content: [
          '**تعتمد المتطلبات على الجزء المستخدم؛ يحتاج برنامج التشغيل إلى جلسة سطح مكتب، وعلى macOS إلى إذنين.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'نظام التشغيل',
            'ما تقوله المصادر': 'macOS 14+ أو Windows 10/11 أو Linux 64 بت مع X11/XWayland وAT-SPI 2',
          },
          {
            'البند': 'أذونات macOS',
            'ما تقوله المصادر': 'إمكانية الوصول وتسجيل الشاشة',
          },
          {
            'البند': 'الوكيل',
            'ما تقوله المصادر': 'يدعم MCP أو skills مثل Claude Code أو Codex',
          },
          {
            'البند': 'النموذج المحلي',
            'ما تقوله المصادر': 'Ollama أو llama.cpp وسياق 64K على الأقل',
          },
          {
            'البند': 'Spaces على macOS',
            'ما تقوله المصادر': 'macOS 26 أو أحدث على Apple Silicon',
          },
          {
            'البند': 'السعر',
            'ما تقوله المصادر': 'مجاني 0$؛ Pro بـ 18$ شهرياً (15$ سنوياً)؛ Teams بـ 30$ للمقعد (25$ سنوياً)',
          },
        ],
        note: 'تغطي الخطط خدمة الترحيل المستضافة للوصول إلى حواسيبك من الخارج. لم نجد متطلبات ذاكرة للنماذج المحلية.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: [
          '**كل بند مصدره الوثائق أو README، ولم يُختبر أي منها.**',
        ],
        items: [
          '**تحكم في الخلفية.** يعمل برنامج التشغيل دون تحريك المؤشر حين يدعم التطبيق والمنصة ذلك.',
          '**سطر أوامر وMCP وSDK.** تذكر حزم لـ Python وTypeScript وRust.',
          '**بيئات معزولة محلية.** حاويات وأجهزة افتراضية عبر سطر الأوامر أو Python.',
          '**نماذج نصية فقط.** خيار يجعل الوكيل يعمل بشجرة إمكانية الوصول دون لقطات.',
          '**ثلاثة أوضاع صلاحيات.** standard وbounded المقيد ببيان وunrestricted.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**يعمل برنامج التشغيل على جهازك؛ وما يراه النموذج يتوقف على النموذج المتصل، فالنموذج السحابي يستقبل محتوى الشاشة.** وعن خدمة ترحيل Spaces يقول موقع Cua إنها تستطيع قراءة البيانات أثناء مرورها دون تخزينها.',
          'القياس عن بعد مفعّل افتراضياً. تقول الوثائق إنه لا يحوي محتوى (أوامر أو نصاً مكتوباً أو لقطات أو مسارات) ويُرسل إلى نقطة أوروبية لدى PostHog. ويوقفه `cua-driver telemetry disable` أو `DO_NOT_TRACK=1`.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'يذكر [دليل الصلاحيات](https://cua.ai/docs/cua-driver/guides/permissions) أن وضع unrestricted لا يوفر حماية من حقن الأوامر؛ استخدمه فقط على أجهزة يمكن الاستغناء عنها.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المطورون** الذين يريدون أن يختبر وكيل البرمجة تطبيقات سطح المكتب أو يشغّلها.',
          '**مستخدمو النماذج المحلية** القادرون على إدارة حجم السياق ويقبلون نتائج أضعف من النماذج السحابية الكبيرة.',
          '**الفرق التي يمكنها عزل الوكيل** في جهاز افتراضي أو حاسوب منفصل.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**الأمان عملياً.** لم يُختبر ما يفعله الوكيل بهذه الصلاحيات.',
          '**موثوقية النماذج المحلية.** لم نتحقق من أرقام الرموز والعروض التي تقدمها الشركة.',
          '**التنبيهات الأمنية.** تشمل [التنبيهات المنشورة](https://github.com/trycua/cua/security/advisories) تنبيهين عاليي الخطورة في حزمة cua-agent المتوقفة، أُصلحا في 0.9.1.',
          '**التراخيص.** بعض الأجزاء برخصة FSL-1.1-MIT، وإضافة إدراك اختيارية تتضمن نموذجاً برخصة AGPL-3.0؛ تحقق قبل إعادة التوزيع.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: [
          'الأداة',
          'الترخيص',
          'الفرق الرئيسي',
        ],
        rows: [
          {
            'الأداة': '[Browser Use](/ar/power-local-llm/browser-use-review)',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'أتمتة المتصفح للوكلاء',
          },
          {
            'الأداة': '[usecomputer](/ar/power-local-llm/usecomputer-review)',
            'الترخيص': 'MIT',
            'الفرق الرئيسي': 'أداة سطر أوامر للتحكم بالشاشة والإدخال',
          },
          {
            'الأداة': '[Open Interpreter](/ar/power-local-llm/open-interpreter-review)',
            'الترخيص': 'Apache 2.0',
            'الفرق الرئيسي': 'ينفذ الشيفرة على جهازك عبر نموذج',
          },
        ],
        note: 'التراخيص كما في الدليل؛ لم يُختبر أي منها مقارنة بـ Cua.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Cua مجاني؟',
            a: 'برنامج التشغيل وSDK وLume برخصة MIT. وSpaces مجاني على حواسيبك؛ أما خطط الترحيل فوق الحد وCua Cloud فمدفوعة.',
          },
          {
            q: 'هل ما زال Cua Spaces يُطوَّر؟',
            a: 'يصفه README بأنه في وضع صيانة دون ميزات جديدة، مع استمرار الإصدارات.',
          },
          {
            q: 'ما الأنظمة المدعومة؟',
            a: 'برنامج التشغيل على macOS وWindows وLinux، ويحتاج Lume إلى Apple Silicon.',
          },
          {
            q: 'من يطور Cua؟',
            a: 'شركة Cua AI, Inc.، وتذكر في سياسة الخصوصية عنواناً في دوفر بولاية ديلاوير.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Cua المطورين الذين يريدون أن يعمل الوكلاء في تطبيقات حقيقية وهم مستعدون لوضع حدود. استخدم وضع bounded أو جهازاً افتراضياً منفصلاً، وأوقف القياس عن بعد إن لم ترده، وتذكر أن النموذج السحابي يرى ما يراه الوكيل.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Cua](https://cua.ai) — صفحات المنتج.',
          '[مستودع Cua وملف README](https://github.com/trycua/cua#readme) — ملف README مع التراخيص والحزم المتوقفة.',
          '[أوضاع الصلاحيات](https://cua.ai/docs/cua-driver/guides/permissions) — أوضاع الصلاحيات وحدودها.',
          '[تشغيل Cua Driver](https://cua.ai/docs/cua-driver/guides/operate) — القياس عن بعد وتشغيل الخدمة.',
          '[دليل النماذج المحلية](https://cua.ai/docs/cua-driver/guides/local-models) — إعداد Ollama وllama.cpp.',
          '[الأسعار](https://cua.ai/pricing) — خطط الترحيل، قُرئت في 25 ديسمبر 2026.',
          '[سياسة الخصوصية](https://cua.ai/privacy-policy) — اسم الشركة وعنوانها.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Browser Use](/ar/power-local-llm/browser-use-review) — أتمتة المتصفح للوكلاء',
          '[usecomputer](/ar/power-local-llm/usecomputer-review) — أداة سطر أوامر للتحكم بالشاشة والإدخال',
          '[Open Interpreter](/ar/power-local-llm/open-interpreter-review) — ينفذ الشيفرة على جهازك عبر نموذج',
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
    title: 'Cua 리뷰: 기본 설정은 확인 없이 클릭하고 녹화',
    seoTitle: 'Cua 리뷰: 기본 설정은 확인 없이 클릭하고 녹화',
    intro: '[Cua](https://cua.ai)는 Cua AI, Inc.의 오픈소스 도구 모음으로, AI 에이전트가 macOS, Windows, Linux의 데스크톱 앱을 조작하게 해 줍니다. 핵심인 Cua Driver는 Ollama나 llama.cpp의 로컬 모델로도 사용할 수 있습니다. 이 리뷰는 Cua Spaces 0.45.8(2026년 12월 25일)과 Cua Driver 0.86.0(2026년 12월 24일, GitHub에서 프리릴리스 표시)을 다루며 2026년 12월 25일에 확인한 문서와 저장소를 근거로 합니다. PromptQuorum은 Cua를 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Cua 리뷰: Cua Driver는 에이전트가 앱을 조작하게 합니다. 기본 권한 모드는 클릭, 입력, 녹화를 묻지 않고 실행하며 텔레메트리도 켜져 있습니다.',
    twitterDescription: 'Cua 리뷰: AI 에이전트용 오픈소스 데스크톱 제어. 기본 모드는 묻지 않고 텔레메트리는 켜져 있습니다.',
    audience: '코딩 에이전트가 데스크톱 앱을 조작하게 하려 하며, 묻지 않고 무엇을 할 수 있는지 알고 싶은 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'cua 리뷰',
    targetKeywords: [
      'cua 리뷰',
      'cua driver',
      'trycua cua',
      '로컬 computer use',
      'cua driver ollama',
      'cua 권한',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
    ],
    leadAnswerBlock: '**Cua는 AI 에이전트가 내 컴퓨터의 네이티브 앱과 브라우저를 보고 조작하도록 CLI, MCP, SDK 도구를 제공합니다.** **권한 가이드에 따르면 기본 권한 모드에서는 에이전트가 묻지 않고 클릭, 입력, 녹화를 하므로 먼저 모드를 정하십시오.**',
    quickAnswerTop: {
      ko: {
        question: '로컬 모델로 쓸 수 있습니까?',
        answer: '그렇습니다. Ollama나 llama.cpp로 내 컴퓨터의 모델이 앱을 조작하게 하는 가이드가 있습니다. 컨텍스트 64K 이상과 작은 도구 목록을 권합니다.',
        bullets: [
          'Cua Driver와 Lume는 MIT 라이선스입니다.',
          'Cua Spaces는 FSL-1.1-MIT 소스 공개이며 유지보수 모드입니다.',
          'macOS에는 손쉬운 사용과 화면 기록 권한이 필요합니다.',
          '텔레메트리는 기본으로 켜져 있고 끌 수 있습니다.',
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
        label: 'Cua 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Cua란?',
        anchor: 'what-is-cua',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '필요한 환경',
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
            text: 'Cua는 AI 에이전트가 데스크톱 앱을 사용하고 로컬 또는 클라우드 샌드박스에서 작업하게 하는 오픈소스 도구 모음입니다.',
          },
          {
            type: 'plain-terms',
            text: '드라이버를 설치하고 코딩 에이전트를 연결하면 화면의 프로그램을 조작할 수 있습니다.',
          },
        ],
        items: [
          '핵심: Cua Driver는 macOS, Windows, Linux에서 동작합니다.',
          '기본값: standard 모드는 확인 없이 실행합니다.',
          '비용: 코드는 무료이며 호스팅 릴레이 요금제와 Cua Cloud는 유료입니다.',
          '개인정보: 텔레메트리는 기본으로 켜져 있습니다.',
          '유지보수: 2026년 12월 24일과 25일에 버전이 나와 방치 경고 대상이 아닙니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 확인한 문서와 저장소를 근거로 합니다. PromptQuorum은 Cua를 실행하지 않아 실제 안정성과 안전성은 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Cua 설치 전에',
        content: '**데스크톱에 접근하는 에이전트는 실제 작업을 수행하므로 첫 작업 전에 권한 모드를 정하십시오.**',
        items: [
          '처음에 드러나지 않는 점: standard 모드에서는 입력, 녹화, 검증된 파일 전송이 [확인 없이](https://cua.ai/docs/cua-driver/guides/permissions) 실행됩니다.',
          '알려진 제한: [플랫폼 페이지](https://cua.ai/docs/cua-driver/concepts/platform-support)는 Linux Wayland의 빈틈을 적고 KDE와 Hyprland 지원을 실험적이라고 설명합니다.',
          '주의: README는 중단된 cuabot 패키지에 알려진 보안 문제가 있으니 실행하지 말라고 합니다.',
          '대안: [Browser Use](/ko/power-local-llm/browser-use-review), [usecomputer](/ko/power-local-llm/usecomputer-review), [Open Interpreter](/ko/power-local-llm/open-interpreter-review).',
          '이 페이지의 역할: 권한, 텔레메트리, 라이선스, 보안 권고를 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일 확인 기준이며, 개발사의 설명일 뿐 시험 결과가 아닙니다.',
      },
      overview: {
        id: 'what-is-cua',
        title: 'Cua란?',
        content: [
          '**Cua는 관련 도구를 모은 저장소입니다. 내 컴퓨터를 조작하는 Cua Driver, Apple Silicon에서 macOS·Linux 가상 머신을 만드는 Lume, 로컬 샌드박스를 다루는 Cua SDK와 CLI가 있습니다.** 내 기기에서 에이전트에게 전체 데스크톱을 주는 Cua Spaces와 평가용 Cua Bench도 포함됩니다.',
          '개발사는 Cua AI, Inc.입니다. trycua.com은 현재 [cua.ai](https://cua.ai)로 이동합니다. README에 따르면 에이전트와 모델은 사용자가 준비합니다. 코드는 [trycua/cua](https://github.com/trycua/cua)에 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        itemHeadings: true,
        content: [
          '**Cua Driver는 스크립트로 설치하며, Cua Spaces는 macOS 서명 설치 파일과 Windows·Linux 빌드가 있습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Driver (macOS, Linux)',
            '받는 방법': '`/bin/bash -c "$(curl -fsSL https://cua.ai/driver/install.sh)"`',
          },
          {
            '항목': 'Driver (Windows)',
            '받는 방법': '`irm https://cua.ai/driver/install.ps1 | iex`',
          },
          {
            '항목': 'Spaces 설치 파일',
            '받는 방법': '[Cua Spaces releases](https://github.com/trycua/cua/releases?q=cua-spaces-v)',
          },
          {
            '항목': '공식 사이트',
            '받는 방법': '[cua.ai](https://cua.ai)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/trycua/cua](https://github.com/trycua/cua)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '[cua.ai/privacy-policy](https://cua.ai/privacy-policy)',
          },
        ],
        note: '검토 버전은 GitHub 기준 Cua Spaces 0.45.8(2026년 12월 25일)과 Cua Driver 0.86.0(2026년 12월 24일, 프리릴리스 표시)입니다. 설치 스크립트는 실행 전에 읽어 보십시오. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      requirements: {
        id: 'requirements',
        title: '필요한 환경',
        itemHeadings: true,
        content: [
          '**요구 사항은 사용하는 부분에 따라 다르며, 드라이버는 데스크톱 세션과 macOS에서 두 가지 권한이 필요합니다.**',
        ],
        columns: [
          '항목',
          '출처 내용',
        ],
        rows: [
          {
            '항목': '운영체제',
            '출처 내용': 'macOS 14 이상, Windows 10/11, X11/XWayland와 AT-SPI 2가 있는 64비트 Linux',
          },
          {
            '항목': 'macOS 권한',
            '출처 내용': '손쉬운 사용, 화면 기록',
          },
          {
            '항목': '에이전트',
            '출처 내용': 'Claude Code, Codex 등 MCP나 스킬 지원',
          },
          {
            '항목': '로컬 모델',
            '출처 내용': 'Ollama 또는 llama.cpp, 컨텍스트 64K 이상',
          },
          {
            '항목': 'macOS Spaces',
            '출처 내용': 'Apple Silicon의 macOS 26 이상',
          },
          {
            '항목': '가격',
            '출처 내용': '무료 0달러, Pro 월 18달러(연간 15), Teams 좌석당 30달러(연간 25)',
          },
        ],
        note: '요금제는 외부에서 내 컴퓨터에 접속하는 호스팅 릴레이에 적용됩니다. 로컬 모델의 RAM·VRAM 요구치는 찾지 못했습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인된 기능',
        content: [
          '**각 항목은 문서와 README에서 가져왔으며 시험하지 않았습니다.**',
        ],
        items: [
          '**백그라운드 조작.** 앱과 플랫폼이 지원하면 포인터를 움직이지 않고 조작할 수 있습니다.',
          '**CLI, MCP, SDK.** Python, TypeScript, Rust SDK가 소개됩니다.',
          '**로컬 샌드박스.** CLI나 Python으로 컨테이너와 가상 머신을 만듭니다.',
          '**텍스트 전용 모델.** 스크린샷 없이 접근성 트리로 작업하는 옵션이 있습니다.',
          '**세 가지 권한 모드.** standard, 매니페스트로 제한하는 bounded, unrestricted입니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**드라이버는 내 컴퓨터에서 동작하지만 모델이 무엇을 보는지는 연결한 모델에 달려 있어, 클라우드 모델은 화면 내용을 받습니다.** Spaces 릴레이에 대해 공식 사이트는 통과하는 트래픽을 읽을 수 있으나 저장하지 않는다고 밝힙니다.',
          '사용 텔레메트리는 기본으로 켜져 있습니다. 문서에 따르면 프롬프트, 입력 텍스트, 스크린샷, 파일 경로 같은 내용은 포함하지 않으며 PostHog의 EU 엔드포인트로 갑니다. `cua-driver telemetry disable`이나 `DO_NOT_TRACK=1`로 끕니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '[권한 가이드](https://cua.ai/docs/cua-driver/guides/permissions)는 unrestricted 모드에 프롬프트 인젝션 방어가 없다고 명시합니다. 버려도 되는 환경에서만 쓰십시오.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '**코딩 에이전트가 데스크톱 앱을 시험하거나 조작하게 하려는 개발자.**',
          '**컨텍스트 크기를 관리할 수 있고 대형 클라우드 모델보다 결과가 떨어질 수 있음을 감수하는 로컬 모델 사용자.**',
          '**에이전트를 가상 머신이나 별도 컴퓨터에 격리할 수 있는 팀.**',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**실제 안전성.** 이 권한으로 에이전트가 무엇을 하는지는 시험하지 않았습니다.',
          '**로컬 모델 신뢰성.** 개발사의 토큰 수치와 데모는 확인하지 않았습니다.',
          '**보안 권고.** [공개 권고](https://github.com/trycua/cua/security/advisories)에는 중단된 cua-agent 패키지의 높음 등급 2건이 있으며 0.9.1에서 수정됐습니다.',
          '**라이선스.** 일부는 FSL-1.1-MIT이고 선택형 인식 확장에는 AGPL-3.0 모델이 있으니 재배포 전에 확인하십시오.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: [
          '도구',
          '라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '도구': '[Browser Use](/ko/power-local-llm/browser-use-review)',
            '라이선스': 'MIT',
            '주요 차이': '에이전트용 브라우저 자동화',
          },
          {
            '도구': '[usecomputer](/ko/power-local-llm/usecomputer-review)',
            '라이선스': 'MIT',
            '주요 차이': '화면·입력 제어 CLI',
          },
          {
            '도구': '[Open Interpreter](/ko/power-local-llm/open-interpreter-review)',
            '라이선스': 'Apache 2.0',
            '주요 차이': '모델을 통해 내 컴퓨터에서 코드 실행',
          },
        ],
        note: '라이선스는 디렉터리 기재 기준이며 Cua와 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Cua는 무료입니까?',
            a: '드라이버, SDK, Lume는 MIT 라이선스입니다. Spaces는 내 컴퓨터에서 무료이며, 한도를 넘는 릴레이 요금제와 Cua Cloud는 유료입니다.',
          },
          {
            q: 'Cua Spaces는 계속 개발됩니까?',
            a: 'README는 새 기능이 없는 유지보수 모드라고 하지만 버전은 계속 나옵니다.',
          },
          {
            q: '어떤 운영체제를 지원합니까?',
            a: '드라이버는 macOS, Windows, Linux이며 Lume는 Apple Silicon이 필요합니다.',
          },
          {
            q: '누가 만듭니까?',
            a: '개인정보 처리방침에 델라웨어주 도버 주소를 둔 Cua AI, Inc.입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Cua는 실제 데스크톱 앱에서 에이전트를 일하게 하고 경계를 정할 준비가 된 개발자에게 맞습니다. bounded 모드나 별도 가상 머신을 쓰고, 원치 않으면 텔레메트리를 끄며, 클라우드 모델은 에이전트가 보는 것을 본다는 점을 기억하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Cua 웹사이트](https://cua.ai) — 제품 페이지.',
          '[Cua 저장소와 README](https://github.com/trycua/cua#readme) — 라이선스와 중단 패키지가 담긴 README.',
          '[권한 모드](https://cua.ai/docs/cua-driver/guides/permissions) — 권한 모드와 제한.',
          '[Cua Driver 운영](https://cua.ai/docs/cua-driver/guides/operate) — 텔레메트리와 서비스 운영.',
          '[로컬 모델 가이드](https://cua.ai/docs/cua-driver/guides/local-models) — Ollama·llama.cpp 설정.',
          '[요금](https://cua.ai/pricing) — 릴레이 요금제, 2026년 12월 25일 확인.',
          '[개인정보 처리방침](https://cua.ai/privacy-policy) — 회사명과 주소.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Browser Use](/ko/power-local-llm/browser-use-review) — 에이전트용 브라우저 자동화',
          '[usecomputer](/ko/power-local-llm/usecomputer-review) — 화면·입력 제어 CLI',
          '[Open Interpreter](/ko/power-local-llm/open-interpreter-review) — 모델을 통해 내 컴퓨터에서 코드 실행',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
