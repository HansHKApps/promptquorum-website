// PI-Desktop (Pi Desktop) Review: open-source desktop workspace for AI agents (vastsa and contributors)
// Slug: pi-desktop-review
// Companion to: opencode-review, terax-review, codepilot-review
// Sources (all read 2026-12-25, no hands-on testing): docs.aiuo.net (home, guide, privacy policy effective 2026-10-16, plugin guide),
// aiuo.net, github.com/vastsa/PI-Desktop (README, releases, .github/workflows/release.yml, issue 2743). pi-docs.aiuo.net redirects
// to docs.aiuo.net. Free software, no prices. HQ country not stated in the privacy policy and no impressum page was found.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://docs.aiuo.net/',
    nugget: {"angle": "gives coding agents their own window for projects, sessions and reviews", "fact": "PI-Desktop is a free LGPL-3.0 app for macOS, Windows and Linux that gives coding agents their own window for projects, sessions and reviews, with models you connect yourself.", "sourceUrl": "https://github.com/vastsa/PI-Desktop", "readDate": "2026-12-25"},
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    heroImage: '/images/pi-desktop-review-hero-en.webp',
    title: 'PI-Desktop Review: A Window for Your Coding Agents',
    seoTitle: 'PI-Desktop Review: A Window for Your Coding Agents',
    intro: '[PI-Desktop](https://docs.aiuo.net/), also written Pi Desktop, is a free, open-source desktop workspace for AI coding agents that works with cloud or local models. This review is based on the project\'s documentation, privacy policy and GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'PI-Desktop is a free LGPL-3.0 app that gives coding agents their own window for projects, sessions and reviews, with local or cloud models you connect.',
    twitterDescription: 'PI-Desktop is a free LGPL-3.0 app that gives coding agents their own window for projects, sessions and reviews, with local or cloud models you connect.',
    audience: 'Developers who want a desktop agent workspace with their own models and need to know what plugins, remote access and installers can touch.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PI-Desktop review',
    targetKeywords: [
      'pi desktop',
      'pi-desktop review',
      'pi desktop ai agent',
      'pi desktop ollama',
      'pi desktop plugins',
      'aiuo pi desktop',
      'pi coding agent gui',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**PI-Desktop is a free LGPL-3.0 app that gives coding agents their own window for projects, sessions and reviews, with models you connect yourself.** **The point to weigh is its plugin system: the project states that plugin code runs with your operating-system privileges and is not fully sandboxed.**',
    quickAnswerTop: {
      en: {
        question: 'Can PI-Desktop run with a local model?',
        answer: 'Yes, according to the [README](https://github.com/vastsa/PI-Desktop), which lists Ollama, LM Studio and local models next to OpenAI, Anthropic and compatible gateways. It ships no model of its own, so you connect one before the first task.',
        bullets: [
          'Builds for macOS, Windows and Linux.',
          'No PI-Desktop account is required.',
          'The privacy policy says there is no telemetry pipeline.',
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
        label: 'Before You Install',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is PI-Desktop?',
        anchor: 'what-is-pi-desktop',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'What It Does',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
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
            text: 'PI-Desktop is a free desktop client that runs AI agents on your projects with a model provider you choose.',
          },
          {
            type: 'plain-terms',
            text: 'Picture a coding assistant with its own window: you pick the brain, it reads and changes your files when allowed.',
          },
        ],
        items: [
          'Version 0.25.1, released on 21 December 2026; the repository also had commits on 25 December.',
          'License: LGPL-3.0, with a public repository under the account vastsa.',
          'Price: free, while remote model providers bill you separately.',
          'Built on the [pi](https://github.com/badlogic/pi-mono) agent toolkit, which is a separate project.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Checked on 25 December 2026 against the project\'s own pages. PromptQuorum has not run PI-Desktop.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install PI-Desktop',
        content: '**Treat every plugin as a program you are installing, not as a harmless add-on.**',
        items: [
          'What the start page does not lead with: the [privacy policy](https://docs.aiuo.net/privacy-policy) and [plugin guide](https://docs.aiuo.net/plugin-development) say the permission model covers the host interface, not raw system access by a plugin process.',
          'Known problem: an [open user report](https://github.com/vastsa/PI-Desktop/issues/2743) about version 0.24.0 says Windows Smart App Control blocked an unsigned helper file, so the app could not start.',
          'Be careful: a plugin with clipboard permission can read a history of copied text that the app keeps in memory for up to 30 days, per the privacy policy.',
          'Alternatives: a terminal agent or a smaller desktop client can be enough if you do not need plugins; see the comparison below.',
          'What this page adds: sandbox, signing, secret storage and remote access facts side by side.',
        ],
        note: 'The issue is a user report that was open when read on 25 December 2026.',
      },
      overview: {
        id: 'what-is-pi-desktop',
        title: 'What Is PI-Desktop?',
        content: [
          '**PI-Desktop is a desktop app that keeps projects, agent sessions, diffs and previews in one window.** The [documentation](https://docs.aiuo.net/) describes an Electron interface, a Rust core that runs tools and asks for permission, and the pi agent runtime underneath. It is a different thing from the pi terminal agent itself.',
          'The developers list four modes: Agent for direct work, PTC to batch tool calls in a script, Plan to review an approach first and Goal for longer tasks. Subagents and worker sessions can split a job.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Installers are on the GitHub releases page and the project download page.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac (Apple Silicon, Intel)',
            'How to get it': '[.dmg or .zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            Option: 'Windows x64',
            'How to get it': '[Installer, portable or .zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            Option: 'Linux x64 / ARM64',
            'How to get it': '[AppImage, .deb, .rpm](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            Option: 'Download page',
            'How to get it': '[aiuo.net](https://www.aiuo.net/)',
          },
          {
            Option: 'Documentation',
            'How to get it': '[docs.aiuo.net](https://docs.aiuo.net/)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)',
          },
        ],
        note: 'Linux packages need glibc 2.35 or newer, per the README, which says macOS releases are signed and notarized. The [release workflow](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) we read sets up signing for macOS only, while the download page speaks of signed builds for all three systems. PromptQuorum inspected no file.',
      },
      features: {
        id: 'key-features',
        title: 'What PI-Desktop Does',
        content: [
          '**These functions come from the README and documentation; none was tested here.**',
        ],
        items: [
          '**Model choice.** Providers can be set per model, with context window, output limit, reasoning level and endpoint.',
          '**Permission layer.** Privileged actions are allowed, asked about or denied; you decide how much autonomy each session gets.',
          '**Delegation.** Background subagents and full worker sessions can work in parallel.',
          '**Plugins and MCP.** Extensions can add panels, tools, themes, services and MCP servers.',
          '**Session import.** Local sessions from Claude Code, Codex, OpenCode and pi can be imported.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Per the [privacy policy](https://docs.aiuo.net/privacy-policy), projects, sessions, settings and logs stay on your computer, and prompts and files go to the model provider, plugin or MCP server you choose.** With a remote provider, project excerpts and tool results leave the machine.',
          'The policy says credentials are kept in encrypted local files with a machine-local key, while the README and website mention the OS keychain. A download from the official plugin channel sends a hashed device identifier to plugins.aiuo.net.',
          'LAN access from a phone is off by default, uses plain HTTP and is meant for trusted networks. Public access goes through your own HTTPS proxy, and the README says to treat that password as access to your computer.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are the project\'s statements. PromptQuorum has not inspected network traffic or the code.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Windows signing.** The sources do not agree, and no installer was examined.',
          '**Telemetry.** The no-telemetry statement was not checked by monitoring traffic.',
          '**Maker.** No company, country or imprint is named on the pages we read.',
          '**Stability.** Releases and beta builds follow each other within days; no task was run here.',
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
            'Key difference': 'Terminal-first agent with many providers',
          },
          {
            App: '[Terax](/power-local-llm/terax-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Terminal workspace with editor and Git',
          },
          {
            App: '[CodePilot](/power-local-llm/codepilot-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free non-commercial / BSL',
            'Key difference': 'Client for many providers with memory',
          },
        ],
        note: 'PI-Desktop stands out for its plugin platform. None of the four was tested side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Pi Desktop the same as pi?',
            a: 'No. It is a desktop app that uses pi as its agent engine and adds sessions, permissions and plugins around it.',
          },
          {
            q: 'Can I use it at work with confidential code?',
            a: 'Ask your employer first. A remote provider receives the content of requests, and plugins run with your rights.',
          },
          {
            q: 'Is there an iPhone or Android app?',
            a: 'None is listed. A phone browser can connect to the running desktop app through the optional LAN WebUI.',
          },
          {
            q: 'Are betas published?',
            a: 'Yes, the [releases page](https://github.com/vastsa/PI-Desktop/releases) lists beta builds beside stable versions.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'PI-Desktop is worth a look for developers who want a free agent workspace, choose their own models and like to extend their tools. Install only plugins whose source you trust, leave web access off unless you need it, and check the Windows signing question before rolling it out. Teams that need a named vendor or a fully isolated plugin system should look elsewhere for now.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Documentation](https://docs.aiuo.net/), [privacy policy](https://docs.aiuo.net/privacy-policy) and [plugin guide](https://docs.aiuo.net/plugin-development), read 25 December 2026.',
          '[GitHub repository](https://github.com/vastsa/PI-Desktop) and [releases](https://github.com/vastsa/PI-Desktop/releases): README, license, version and dates.',
          '[Release workflow](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) and [issue 2743](https://github.com/vastsa/PI-Desktop/issues/2743).',
          '[Download page](https://www.aiuo.net/), read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenCode](/power-local-llm/opencode-review) — a terminal-first coding agent.',
          '[Terax](/power-local-llm/terax-review) — a terminal workspace that works with local models.',
          '[CodePilot](/power-local-llm/codepilot-review) — a desktop client for many providers.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'PI-Desktop Review: A Window for Your Coding Agents',
      description: 'PI-Desktop is a free LGPL-3.0 app that gives coding agents their own window for projects, sessions and reviews, with local or cloud models you connect.',
      url: 'https://www.promptquorum.com/power-local-llm/pi-desktop-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Expert',
      about: [
        {
          '@type': 'Thing',
          name: 'PI-Desktop',
        },
        {
          '@type': 'Thing',
          name: 'AI coding agents',
        },
        {
          '@type': 'Thing',
          name: 'Desktop application',
        },
        {
          '@type': 'Thing',
          name: 'Local LLM',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/pi-desktop-review',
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
          name: 'PI-Desktop Review',
          item: 'https://www.promptquorum.com/power-local-llm/pi-desktop-review',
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
    heroImage: '/images/pi-desktop-review-hero-de.webp',
    title: 'PI-Desktop im Check: Ein Fenster für Ihre Coding-Agenten',
    seoTitle: 'PI-Desktop im Check: Ein Fenster für Ihre Coding-Agenten',
    intro: '[PI-Desktop](https://docs.aiuo.net/), auch Pi Desktop geschrieben, ist ein kostenloser, quelloffener Desktop-Arbeitsplatz für KI-Coding-Agenten mit Cloud- oder lokalen Modellen. Diese Rezension stützt sich auf Dokumentation, Datenschutzerklärung und GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat die App weder installiert noch getestet.',
    metaDescription: 'PI-Desktop ist eine kostenlose LGPL-3.0-App, die Coding-Agenten ein eigenes Fenster für Projekte, Sitzungen und Reviews gibt, mit Ihren Modellen.',
    twitterDescription: 'PI-Desktop ist eine kostenlose LGPL-3.0-App, die Coding-Agenten ein eigenes Fenster für Projekte, Sitzungen und Reviews gibt, mit Ihren Modellen.',
    audience: 'Entwickler, die einen Desktop-Arbeitsplatz für Agenten mit eigenen Modellen suchen und wissen müssen, worauf Plugins, Fernzugriff und Installer zugreifen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PI-Desktop Review',
    targetKeywords: [
      'pi desktop',
      'pi-desktop erfahrungen',
      'pi desktop ki agent',
      'pi desktop ollama',
      'pi desktop plugins',
      'aiuo pi desktop',
      'pi coding agent oberfläche',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**PI-Desktop ist eine kostenlose App unter LGPL-3.0, die Coding-Agenten ein eigenes Fenster für Projekte, Sitzungen und Reviews gibt; die Modelle verbinden Sie selbst.** **Abzuwägen ist das Plugin-System: Laut Projekt läuft Plugin-Code mit Ihren Betriebssystemrechten und ist nicht vollständig abgeschottet.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft PI-Desktop mit einem lokalen Modell?',
        answer: 'Ja, laut [README](https://github.com/vastsa/PI-Desktop), das Ollama, LM Studio und lokale Modelle neben OpenAI, Anthropic und kompatiblen Gateways nennt. Ein eigenes Modell liefert die App nicht mit, Sie verbinden also vor der ersten Aufgabe eines.',
        bullets: [
          'Builds für macOS, Windows und Linux.',
          'Ein PI-Desktop-Konto ist nicht nötig.',
          'Laut Datenschutzerklärung gibt es keine Telemetrie-Pipeline.',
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
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist PI-Desktop?',
        anchor: 'what-is-pi-desktop',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativen',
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
            text: 'PI-Desktop ist ein kostenloser Desktop-Client, der KI-Agenten mit einem von Ihnen gewählten Modellanbieter auf Ihre Projekte ansetzt.',
          },
          {
            type: 'plain-terms',
            text: 'Ein Programmierassistent mit eigenem Fenster: Sie wählen das Gehirn, und er liest und ändert Dateien, wenn Sie es erlauben.',
          },
        ],
        items: [
          'Version 0.25.1 vom 21. Dezember 2026; im Repository gab es auch am 25. Dezember Commits.',
          'Lizenz: LGPL-3.0, öffentliches Repository unter dem Konto vastsa.',
          'Preis: kostenlos, entfernte Modellanbieter rechnen separat ab.',
          'Baut auf dem Agenten-Baukasten [pi](https://github.com/badlogic/pi-mono) auf, einem eigenständigen Projekt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Geprüft am 25. Dezember 2026 anhand der Projektseiten. PromptQuorum hat PI-Desktop nicht ausgeführt.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie PI-Desktop installieren',
        content: '**Behandeln Sie jedes Plugin wie ein Programm, das Sie installieren, nicht wie ein harmloses Extra.**',
        items: [
          'Was die Startseite nicht voranstellt: Laut [Datenschutzerklärung](https://docs.aiuo.net/privacy-policy) und [Plugin-Anleitung](https://docs.aiuo.net/plugin-development) deckt das Berechtigungsmodell die Host-Schnittstelle ab, nicht den direkten Systemzugriff eines Plugin-Prozesses.',
          'Bekanntes Problem: Eine [offene Nutzermeldung](https://github.com/vastsa/PI-Desktop/issues/2743) zu Version 0.24.0 besagt, Windows Smart App Control habe eine unsignierte Hilfsdatei blockiert, sodass die App nicht startete.',
          'Vorsicht: Laut Datenschutzerklärung kann ein Plugin mit Zwischenablage-Recht einen Verlauf kopierter Texte lesen, den die App bis zu 30 Tage im Speicher hält.',
          'Alternativen: Ohne Plugin-Bedarf kann ein Terminal-Agent oder ein kleinerer Desktop-Client genügen; der Vergleich steht unten.',
          'Was diese Seite ergänzt: Fakten zu Sandbox, Signatur, Schlüsselspeicher und Fernzugriff nebeneinander.',
        ],
        note: 'Bei der Meldung handelt es sich um eine Nutzeraussage, die beim Lesen am 25. Dezember 2026 offen war.',
      },
      overview: {
        id: 'what-is-pi-desktop',
        title: 'Was ist PI-Desktop?',
        content: [
          '**PI-Desktop ist eine Desktop-App, die Projekte, Agentensitzungen, Diffs und Vorschauen in einem Fenster hält.** Die [Dokumentation](https://docs.aiuo.net/) beschreibt eine Electron-Oberfläche, einen Rust-Kern, der Werkzeuge ausführt und um Erlaubnis fragt, und darunter die pi-Agentenlaufzeit. Mit dem Terminal-Agenten pi selbst ist die App nicht identisch.',
          'Die Entwickler nennen vier Modi: Agent für direkte Arbeit, PTC zum Bündeln von Werkzeugaufrufen in einem Skript, Plan zum vorherigen Prüfen und Goal für längere Aufgaben. Subagenten und Worker-Sitzungen können eine Aufgabe aufteilen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Installer gibt es auf der GitHub-Releases-Seite und der Download-Seite des Projekts.**',
        ],
        columns: [
          'Variante',
          'So geht es',
        ],
        rows: [
          {
            Variante: 'Mac (Apple Silicon, Intel)',
            'So geht es': '[.dmg oder .zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            Variante: 'Windows x64',
            'So geht es': '[Installer, portabel oder .zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            Variante: 'Linux x64 / ARM64',
            'So geht es': '[AppImage, .deb, .rpm](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            Variante: 'Download-Seite',
            'So geht es': '[aiuo.net](https://www.aiuo.net/)',
          },
          {
            Variante: 'Dokumentation',
            'So geht es': '[docs.aiuo.net](https://docs.aiuo.net/)',
          },
          {
            Variante: 'Datenschutz',
            'So geht es': '[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)',
          },
          {
            Variante: 'Quellcode',
            'So geht es': '[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)',
          },
        ],
        note: 'Linux-Pakete brauchen laut README mindestens glibc 2.35; dort heißt es auch, macOS-Releases seien signiert und notarisiert. Der von uns gelesene [Release-Workflow](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) richtet eine Signatur nur für macOS ein, während die Download-Seite von signierten Builds für alle drei Systeme spricht. PromptQuorum hat keine Datei untersucht.',
      },
      features: {
        id: 'key-features',
        title: 'Was PI-Desktop kann',
        content: [
          '**Diese Funktionen stammen aus README und Dokumentation; keine wurde hier getestet.**',
        ],
        items: [
          '**Modellwahl.** Anbieter lassen sich je Modell mit Kontextfenster, Ausgabelimit, Reasoning-Stufe und Endpunkt einstellen.',
          '**Berechtigungsschicht.** Heikle Aktionen werden erlaubt, erfragt oder abgelehnt; Sie legen fest, wie selbstständig jede Sitzung arbeitet.',
          '**Delegation.** Hintergrund-Subagenten und vollständige Worker-Sitzungen können parallel arbeiten.',
          '**Plugins und MCP.** Erweiterungen können Panels, Werkzeuge, Themes, Dienste und MCP-Server hinzufügen.',
          '**Sitzungsimport.** Lokale Sitzungen aus Claude Code, Codex, OpenCode und pi lassen sich übernehmen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut [Datenschutzerklärung](https://docs.aiuo.net/privacy-policy) bleiben Projekte, Sitzungen, Einstellungen und Protokolle auf Ihrem Rechner; Prompts und Dateien gehen an den Modellanbieter, das Plugin oder den MCP-Server Ihrer Wahl.** Bei einem entfernten Anbieter verlassen Projektausschnitte und Werkzeugergebnisse den Rechner.',
          'Zugangsdaten liegen laut Erklärung in verschlüsselten lokalen Dateien mit einem gerätegebundenen Schlüssel, während README und Website den Schlüsselbund des Betriebssystems nennen. Ein Download über den offiziellen Plugin-Kanal sendet eine gehashte Gerätekennung an plugins.aiuo.net.',
          'Der LAN-Zugriff vom Handy ist standardmäßig aus, nutzt unverschlüsseltes HTTP und ist für vertrauenswürdige Netze gedacht. Öffentlicher Zugriff läuft über Ihren eigenen HTTPS-Proxy; laut README ist das Passwort wie ein Zugang zu Ihrem Rechner zu behandeln.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Projekts. PromptQuorum hat weder Netzwerkverkehr noch Code untersucht.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Windows-Signatur.** Die Quellen widersprechen sich, und kein Installer wurde untersucht.',
          '**Telemetrie.** Die Aussage, es gebe keine, wurde nicht durch Verkehrsanalyse geprüft.',
          '**Anbieter.** Auf den gelesenen Seiten sind weder Firma noch Land noch Impressum genannt.',
          '**Stabilität.** Releases und Betas folgen im Abstand weniger Tage; hier wurde keine Aufgabe ausgeführt.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Unterschied',
        ],
        rows: [
          {
            App: '[OpenCode](/de/power-local-llm/opencode-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / MIT',
            Unterschied: 'Terminal-Agent mit vielen Anbietern',
          },
          {
            App: '[Terax](/de/power-local-llm/terax-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Gratis / Apache-2.0',
            Unterschied: 'Terminal-Umgebung mit Editor und Git',
          },
          {
            App: '[CodePilot](/de/power-local-llm/codepilot-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Privat gratis / BSL',
            Unterschied: 'Client für viele Anbieter mit Memory',
          },
        ],
        note: 'PI-Desktop hebt sich durch die Plugin-Plattform ab. Die vier wurden nicht direkt verglichen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Pi Desktop dasselbe wie pi?',
            a: 'Nein. Es ist eine Desktop-App, die pi als Agenten-Engine nutzt und Sitzungen, Berechtigungen und Plugins ergänzt.',
          },
          {
            q: 'Kann ich die App beruflich mit vertraulichem Code nutzen?',
            a: 'Fragen Sie zuerst Ihren Arbeitgeber. Ein entfernter Anbieter erhält die Inhalte der Anfragen, und Plugins laufen mit Ihren Rechten.',
          },
          {
            q: 'Gibt es eine App für iPhone oder Android?',
            a: 'Eine solche ist nicht aufgeführt. Ein Handy-Browser kann sich über die optionale LAN-WebUI mit der laufenden Desktop-App verbinden.',
          },
          {
            q: 'Werden Betas veröffentlicht?',
            a: 'Ja, die [Releases-Seite](https://github.com/vastsa/PI-Desktop/releases) führt Beta-Builds neben stabilen Versionen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'PI-Desktop lohnt einen Blick für Entwickler, die einen kostenlosen Agenten-Arbeitsplatz möchten, ihre Modelle selbst wählen und Werkzeuge gern erweitern. Installieren Sie nur Plugins, deren Quelle Sie vertrauen, lassen Sie den Webzugriff ohne Bedarf aus und klären Sie die Windows-Signatur vor einem breiten Einsatz. Teams, die einen benannten Anbieter oder vollständig isolierte Plugins brauchen, sollten vorerst anderswo suchen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Dokumentation](https://docs.aiuo.net/), [Datenschutzerklärung](https://docs.aiuo.net/privacy-policy) und [Plugin-Anleitung](https://docs.aiuo.net/plugin-development), gelesen am 25. Dezember 2026.',
          '[GitHub-Repository](https://github.com/vastsa/PI-Desktop) und [Releases](https://github.com/vastsa/PI-Desktop/releases): README, Lizenz, Version und Daten.',
          '[Release-Workflow](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) und [Issue 2743](https://github.com/vastsa/PI-Desktop/issues/2743).',
          '[Download-Seite](https://www.aiuo.net/), gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[OpenCode](/de/power-local-llm/opencode-review) — ein Coding-Agent mit Terminal-Fokus.',
          '[Terax](/de/power-local-llm/terax-review) — eine Terminal-Umgebung, die mit lokalen Modellen arbeitet.',
          '[CodePilot](/de/power-local-llm/codepilot-review) — ein Desktop-Client für viele Anbieter.',
          '[Local LLM Software Directory](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    heroImage: '/images/pi-desktop-review-hero-es.webp',
    title: 'PI-Desktop: una ventana para tus agentes de programación',
    seoTitle: 'PI-Desktop: una ventana para tus agentes de programación',
    intro: '[PI-Desktop](https://docs.aiuo.net/), también escrito Pi Desktop, es un espacio de trabajo de escritorio gratuito y de código abierto para agentes de programación con modelos locales o en la nube. Este análisis se basa en la documentación, la política de privacidad y el repositorio de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'PI-Desktop es una app gratuita LGPL-3.0 que da a los agentes de programación su propia ventana para proyectos, sesiones y revisiones. Con tus modelos.',
    twitterDescription: 'PI-Desktop es una app gratuita LGPL-3.0 que da a los agentes de programación su propia ventana para proyectos, sesiones y revisiones. Con tus modelos.',
    audience: 'Desarrolladores que quieren un escritorio para agentes con sus propios modelos y saber a qué acceden los plugins, el acceso remoto y los instaladores.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de PI-Desktop',
    targetKeywords: [
      'pi desktop',
      'pi-desktop análisis',
      'pi desktop agente ia',
      'pi desktop ollama',
      'pi desktop plugins',
      'aiuo pi desktop',
      'pi coding agent interfaz',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**PI-Desktop es una app gratuita con licencia LGPL-3.0 que da a los agentes de código una ventana propia para proyectos, sesiones y revisiones, con los modelos que tú conectes.** **Lo que hay que sopesar es su sistema de plugins: el proyecto indica que su código se ejecuta con tus permisos del sistema operativo y no está aislado del todo.**',
    quickAnswerTop: {
      es: {
        question: '¿PI-Desktop funciona con un modelo local?',
        answer: 'Sí, según el [README](https://github.com/vastsa/PI-Desktop), que cita Ollama, LM Studio y modelos locales junto a OpenAI, Anthropic y pasarelas compatibles. No trae modelo propio, así que conectas uno antes de la primera tarea.',
        bullets: [
          'Versiones para macOS, Windows y Linux.',
          'No hace falta cuenta de PI-Desktop.',
          'La política de privacidad dice que no hay sistema de telemetría.',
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
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es PI-Desktop?',
        anchor: 'what-is-pi-desktop',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Qué hace',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativas',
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
            text: 'PI-Desktop es un cliente de escritorio gratuito que pone agentes de IA a trabajar en tus proyectos con el proveedor de modelos que elijas.',
          },
          {
            type: 'plain-terms',
            text: 'Un asistente de programación con ventana propia: tú eliges el cerebro y él lee y cambia archivos cuando se lo permites.',
          },
        ],
        items: [
          'Versión 0.25.1, publicada el 21 de diciembre de 2026; el repositorio tenía commits también el 25 de diciembre.',
          'Licencia LGPL-3.0, con repositorio público en la cuenta vastsa.',
          'Precio: gratis; los proveedores remotos cobran aparte.',
          'Se basa en el kit de agentes [pi](https://github.com/badlogic/pi-mono), que es un proyecto aparte.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Comprobado el 25 de diciembre de 2026 en las páginas del proyecto. PromptQuorum no ha ejecutado PI-Desktop.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar PI-Desktop',
        content: '**Trata cada plugin como un programa que instalas, no como un añadido inofensivo.**',
        items: [
          'Lo que la portada no destaca: la [política de privacidad](https://docs.aiuo.net/privacy-policy) y la [guía de plugins](https://docs.aiuo.net/plugin-development) dicen que el modelo de permisos cubre la interfaz del anfitrión, no el acceso directo al sistema de un proceso de plugin.',
          'Problema conocido: un [informe de usuario abierto](https://github.com/vastsa/PI-Desktop/issues/2743) sobre la versión 0.24.0 dice que Smart App Control de Windows bloqueó un archivo auxiliar sin firma y la app no arrancaba.',
          'Precaución: según la política, un plugin con permiso de portapapeles puede leer un historial de textos copiados que la app conserva en memoria hasta 30 días.',
          'Alternativas: si no necesitas plugins, puede bastar un agente de terminal o un cliente más pequeño; la comparación está abajo.',
          'Lo que añade esta página: aislamiento, firma, guardado de claves y acceso remoto, uno junto a otro.',
        ],
        note: 'El informe es una afirmación de un usuario y seguía abierto al leerlo el 25 de diciembre de 2026.',
      },
      overview: {
        id: 'what-is-pi-desktop',
        title: '¿Qué es PI-Desktop?',
        content: [
          '**PI-Desktop es una app de escritorio que reúne proyectos, sesiones de agentes, diffs y vistas previas en una ventana.** La [documentación](https://docs.aiuo.net/) describe una interfaz Electron, un núcleo en Rust que ejecuta herramientas y pide permiso, y por debajo el motor de agentes pi. No es lo mismo que el agente de terminal pi.',
          'Sus desarrolladores citan cuatro modos: Agent para trabajar directamente, PTC para agrupar llamadas en un script, Plan para revisar antes el enfoque y Goal para tareas largas. Subagentes y sesiones de trabajo pueden repartir una tarea.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Los instaladores están en la página de releases de GitHub y en la web de descarga.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Mac (Apple Silicon, Intel)',
            'Cómo obtenerlo': '[.dmg o .zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            'Opción': 'Windows x64',
            'Cómo obtenerlo': '[Instalador, portable o .zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            'Opción': 'Linux x64 / ARM64',
            'Cómo obtenerlo': '[AppImage, .deb, .rpm](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            'Opción': 'Web de descarga',
            'Cómo obtenerlo': '[aiuo.net](https://www.aiuo.net/)',
          },
          {
            'Opción': 'Documentación',
            'Cómo obtenerlo': '[docs.aiuo.net](https://docs.aiuo.net/)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)',
          },
        ],
        note: 'Según el README, los paquetes Linux requieren glibc 2.35 o superior y las versiones de macOS están firmadas y notarizadas. El [flujo de publicación](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) que leímos configura la firma solo para macOS, mientras la web de descarga habla de versiones firmadas para los tres sistemas. PromptQuorum no inspeccionó ningún archivo.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace PI-Desktop',
        content: [
          '**Estas funciones salen del README y la documentación; ninguna se probó aquí.**',
        ],
        items: [
          '**Elección de modelo.** Cada modelo se configura con proveedor, ventana de contexto, límite de salida, nivel de razonamiento y endpoint.',
          '**Capa de permisos.** Las acciones sensibles se permiten, se consultan o se deniegan; tú decides cuánta autonomía tiene cada sesión.',
          '**Delegación.** Subagentes en segundo plano y sesiones de trabajo completas pueden actuar en paralelo.',
          '**Plugins y MCP.** Las extensiones añaden paneles, herramientas, temas, servicios y servidores MCP.',
          '**Importar sesiones.** Se pueden importar sesiones locales de Claude Code, Codex, OpenCode y pi.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según la [política de privacidad](https://docs.aiuo.net/privacy-policy), proyectos, sesiones, ajustes y registros quedan en tu equipo, y las instrucciones y archivos van al proveedor, plugin o servidor MCP que elijas.** Con un proveedor remoto, fragmentos del proyecto y resultados de herramientas salen de tu equipo.',
          'La política dice que las credenciales se guardan en archivos locales cifrados con una clave ligada al equipo, mientras el README y la web mencionan el llavero del sistema. Una descarga del canal oficial de plugins envía un identificador de dispositivo con hash a plugins.aiuo.net.',
          'El acceso desde el móvil por la red local está apagado por defecto, usa HTTP sin cifrar y está pensado para redes de confianza. El acceso público pasa por tu propio proxy HTTPS y el README pide tratar esa contraseña como acceso a tu ordenador.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del proyecto. PromptQuorum no inspeccionó el tráfico ni el código.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Firma en Windows.** Las fuentes no coinciden y no se examinó ningún instalador.',
          '**Telemetría.** La afirmación de que no existe no se comprobó vigilando el tráfico.',
          '**Responsable.** Las páginas leídas no nombran empresa, país ni aviso legal.',
          '**Estabilidad.** Versiones estables y beta se suceden en pocos días; aquí no se ejecutó ninguna tarea.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'App',
          'Plataformas',
          'Precio / licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[OpenCode](/es/power-local-llm/opencode-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia clave': 'Agente de terminal con muchos proveedores',
          },
          {
            App: '[Terax](/es/power-local-llm/terax-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia clave': 'Entorno de terminal con editor y Git',
          },
          {
            App: '[CodePilot](/es/power-local-llm/codepilot-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis no comercial / BSL',
            'Diferencia clave': 'Cliente multiproveedor con memoria',
          },
        ],
        note: 'PI-Desktop destaca por su plataforma de plugins. Las cuatro no se probaron en paralelo.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Pi Desktop es lo mismo que pi?',
            a: 'No. Es una app de escritorio que usa pi como motor y le añade sesiones, permisos y plugins.',
          },
          {
            q: '¿Puedo usarla en el trabajo con código confidencial?',
            a: 'Consulta antes a tu empresa. Un proveedor remoto recibe el contenido de las peticiones y los plugins corren con tus permisos.',
          },
          {
            q: '¿Hay app para iPhone o Android?',
            a: 'No figura ninguna. El navegador del móvil puede conectarse a la app de escritorio mediante la LAN WebUI opcional.',
          },
          {
            q: '¿Se publican betas?',
            a: 'Sí, la [página de releases](https://github.com/vastsa/PI-Desktop/releases) lista betas junto a las versiones estables.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'PI-Desktop merece una prueba para desarrolladores que quieren un espacio de agentes gratuito, eligen sus modelos y disfrutan ampliando herramientas. Instala solo plugins cuya fuente te inspire confianza, deja apagado el acceso web si no lo necesitas y aclara la firma en Windows antes de desplegarlo. Los equipos que exijan un proveedor identificado o plugins totalmente aislados deberían buscar otra opción por ahora.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Documentación](https://docs.aiuo.net/), [política de privacidad](https://docs.aiuo.net/privacy-policy) y [guía de plugins](https://docs.aiuo.net/plugin-development), leídas el 25 de diciembre de 2026.',
          '[Repositorio de GitHub](https://github.com/vastsa/PI-Desktop) y [releases](https://github.com/vastsa/PI-Desktop/releases): README, licencia, versión y fechas.',
          '[Flujo de publicación](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) e [incidencia 2743](https://github.com/vastsa/PI-Desktop/issues/2743).',
          '[Web de descarga](https://www.aiuo.net/), leída el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[OpenCode](/es/power-local-llm/opencode-review) — un agente de código centrado en la terminal.',
          '[Terax](/es/power-local-llm/terax-review) — un entorno de terminal que funciona con modelos locales.',
          '[CodePilot](/es/power-local-llm/codepilot-review) — un cliente de escritorio para muchos proveedores.',
          '[Local LLM Software Directory](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    heroImage: '/images/pi-desktop-review-hero-fr.webp',
    title: 'PI-Desktop : une fenêtre dédiée à vos agents de code',
    seoTitle: 'PI-Desktop : une fenêtre dédiée à vos agents de code',
    intro: '[PI-Desktop](https://docs.aiuo.net/), aussi écrit Pi Desktop, est un espace de travail de bureau gratuit et open source pour des agents de code avec modèles locaux ou cloud. Cette analyse repose sur la documentation, la politique de confidentialité et le dépôt GitHub, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'PI-Desktop est une appli gratuite LGPL-3.0 qui donne aux agents de code leur propre fenêtre pour projets, sessions et revues, avec vos modèles.',
    twitterDescription: 'PI-Desktop est une appli gratuite LGPL-3.0 qui donne aux agents de code leur propre fenêtre pour projets, sessions et revues, avec vos modèles.',
    audience: 'Développeurs qui veulent un bureau pour agents avec leurs propres modèles et savoir à quoi accèdent plugins, accès distant et installateurs.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis PI-Desktop',
    targetKeywords: [
      'pi desktop',
      'pi-desktop avis',
      'pi desktop agent ia',
      'pi desktop ollama',
      'pi desktop plugins',
      'aiuo pi desktop',
      'pi coding agent interface',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**PI-Desktop est une application gratuite sous LGPL-3.0 qui offre aux agents de code leur propre fenêtre pour projets, sessions et revues, avec les modèles que vous branchez.** **Le point à peser est son système de plugins : le projet indique que leur code s’exécute avec vos droits système et n’est pas totalement isolé.**',
    quickAnswerTop: {
      fr: {
        question: 'PI-Desktop fonctionne-t-il avec un modèle local ?',
        answer: 'Oui, selon le [README](https://github.com/vastsa/PI-Desktop), qui cite Ollama, LM Studio et des modèles locaux à côté d’OpenAI, d’Anthropic et de passerelles compatibles. Aucun modèle n’est fourni : vous en connectez un avant la première tâche.',
        bullets: [
          'Versions pour macOS, Windows et Linux.',
          'Aucun compte PI-Desktop n’est requis.',
          'La politique de confidentialité indique qu’il n’y a pas de télémétrie.',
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
        label: 'Avant d’installer',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que PI-Desktop ?',
        anchor: 'what-is-pi-desktop',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce qu’il fait',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternatives',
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
            text: 'PI-Desktop est un client de bureau gratuit qui fait travailler des agents IA sur vos projets avec le fournisseur de modèles de votre choix.',
          },
          {
            type: 'plain-terms',
            text: 'Un assistant de code avec sa propre fenêtre : vous choisissez le cerveau, il lit et modifie vos fichiers quand vous l’autorisez.',
          },
        ],
        items: [
          'Version 0.25.1, publiée le 21 décembre 2026 ; le dépôt comptait aussi des commits le 25 décembre.',
          'Licence LGPL-3.0, dépôt public sous le compte vastsa.',
          'Prix : gratuit ; les fournisseurs distants facturent à part.',
          'Repose sur la boîte à outils d’agents [pi](https://github.com/badlogic/pi-mono), un projet distinct.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Vérifié le 25 décembre 2026 sur les pages du projet. PromptQuorum n’a pas exécuté PI-Desktop.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer PI-Desktop',
        content: '**Considérez chaque plugin comme un programme que vous installez, pas comme un ajout anodin.**',
        items: [
          'Ce que l’accueil ne met pas en avant : la [politique de confidentialité](https://docs.aiuo.net/privacy-policy) et le [guide des plugins](https://docs.aiuo.net/plugin-development) précisent que les autorisations couvrent l’interface hôte, pas l’accès système direct d’un processus de plugin.',
          'Problème connu : un [signalement d’utilisateur ouvert](https://github.com/vastsa/PI-Desktop/issues/2743) sur la version 0.24.0 indique que Smart App Control de Windows a bloqué un fichier auxiliaire non signé et empêché le démarrage.',
          'Prudence : selon la politique, un plugin ayant accès au presse-papiers peut lire un historique de textes copiés conservé en mémoire jusqu’à 30 jours.',
          'Alternatives : sans besoin de plugins, un agent en terminal ou un client plus léger peut suffire ; la comparaison suit plus bas.',
          'Ce que cette page ajoute : isolation, signature, stockage des clés et accès distant réunis.',
        ],
        note: 'Le signalement est une affirmation d’utilisateur, ouverte lors de la lecture du 25 décembre 2026.',
      },
      overview: {
        id: 'what-is-pi-desktop',
        title: 'Qu’est-ce que PI-Desktop ?',
        content: [
          '**PI-Desktop est une application de bureau qui réunit projets, sessions d’agents, diffs et aperçus dans une fenêtre.** La [documentation](https://docs.aiuo.net/) décrit une interface Electron, un cœur en Rust qui exécute les outils et demande l’autorisation, et le moteur d’agents pi en dessous. Ce n’est pas l’agent en terminal pi lui-même.',
          'Les développeurs citent quatre modes : Agent pour agir directement, PTC pour regrouper des appels d’outils dans un script, Plan pour valider l’approche et Goal pour les tâches longues. Sous-agents et sessions de travail peuvent se partager un travail.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Les installateurs sont sur la page des releases GitHub et la page de téléchargement.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac (Apple Silicon, Intel)',
            'Comment l’obtenir': '[.dmg ou .zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            Option: 'Windows x64',
            'Comment l’obtenir': '[Installateur, portable ou .zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            Option: 'Linux x64 / ARM64',
            'Comment l’obtenir': '[AppImage, .deb, .rpm](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            Option: 'Téléchargement',
            'Comment l’obtenir': '[aiuo.net](https://www.aiuo.net/)',
          },
          {
            Option: 'Documentation',
            'Comment l’obtenir': '[docs.aiuo.net](https://docs.aiuo.net/)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)',
          },
        ],
        note: 'D’après le README, les paquets Linux exigent glibc 2.35 ou plus et les versions macOS sont signées et notarisées. Le [flux de publication](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) que nous avons lu ne configure la signature que pour macOS, alors que la page de téléchargement parle de versions signées pour les trois systèmes. PromptQuorum n’a inspecté aucun fichier.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que fait PI-Desktop',
        content: [
          '**Ces fonctions proviennent du README et de la documentation ; aucune n’a été testée ici.**',
        ],
        items: [
          '**Choix du modèle.** Chaque modèle se règle avec fournisseur, fenêtre de contexte, limite de sortie, niveau de raisonnement et point d’accès.',
          '**Couche d’autorisation.** Les actions sensibles sont permises, soumises à question ou refusées ; vous fixez l’autonomie de chaque session.',
          '**Délégation.** Des sous-agents en arrière-plan et des sessions de travail complètes peuvent œuvrer en parallèle.',
          '**Plugins et MCP.** Les extensions ajoutent panneaux, outils, thèmes, services et serveurs MCP.',
          '**Import de sessions.** Les sessions locales de Claude Code, Codex, OpenCode et pi peuvent être importées.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon la [politique de confidentialité](https://docs.aiuo.net/privacy-policy), projets, sessions, réglages et journaux restent sur votre machine, tandis que consignes et fichiers vont au fournisseur, au plugin ou au serveur MCP choisi.** Avec un fournisseur distant, des extraits du projet et des résultats d’outils quittent la machine.',
          'La politique indique que les identifiants sont conservés dans des fichiers locaux chiffrés avec une clé propre à la machine, alors que le README et le site évoquent le trousseau du système. Un téléchargement via le canal officiel de plugins envoie un identifiant d’appareil haché à plugins.aiuo.net.',
          'L’accès depuis un téléphone par le réseau local est désactivé par défaut, utilise HTTP non chiffré et vise les réseaux de confiance. L’accès public passe par votre propre proxy HTTPS et le README demande de traiter ce mot de passe comme un accès à votre ordinateur.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont les déclarations du projet. PromptQuorum n’a inspecté ni le trafic ni le code.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Signature Windows.** Les sources divergent et aucun installateur n’a été examiné.',
          '**Télémétrie.** Son absence annoncée n’a pas été contrôlée en surveillant le trafic.',
          '**Éditeur.** Les pages lues ne nomment ni société, ni pays, ni mentions légales.',
          '**Stabilité.** Versions stables et bêtas se suivent à quelques jours ; aucune tâche n’a été exécutée ici.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternatives',
        columns: [
          'App',
          'Plateformes',
          'Prix / licence',
          'Différence',
        ],
        rows: [
          {
            App: '[OpenCode](/fr/power-local-llm/opencode-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / MIT',
            'Différence': 'Agent en terminal, nombreux fournisseurs',
          },
          {
            App: '[Terax](/fr/power-local-llm/terax-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence': 'Espace terminal avec éditeur et Git',
          },
          {
            App: '[CodePilot](/fr/power-local-llm/codepilot-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit non commercial / BSL',
            'Différence': 'Client multi-fournisseurs avec mémoire',
          },
        ],
        note: 'PI-Desktop se distingue par sa plateforme de plugins. Les quatre n’ont pas été comparés en test.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Pi Desktop et pi, est-ce la même chose ?',
            a: 'Non. C’est une application de bureau qui utilise pi comme moteur et y ajoute sessions, autorisations et plugins.',
          },
          {
            q: 'Puis-je l’utiliser au travail avec du code confidentiel ?',
            a: 'Demandez d’abord à votre employeur. Un fournisseur distant reçoit le contenu des requêtes et les plugins ont vos droits.',
          },
          {
            q: 'Existe-t-il une application iPhone ou Android ?',
            a: 'Aucune n’est listée. Un navigateur mobile peut se connecter à l’application de bureau via la LAN WebUI optionnelle.',
          },
          {
            q: 'Des bêtas sont-elles publiées ?',
            a: 'Oui, la [page des releases](https://github.com/vastsa/PI-Desktop/releases) liste des bêtas à côté des versions stables.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'PI-Desktop mérite un essai pour les développeurs qui veulent un espace d’agents gratuit, choisissent leurs modèles et aiment étendre leurs outils. N’installez que des plugins dont la source vous inspire confiance, laissez l’accès web coupé sans besoin et éclaircissez la signature Windows avant un déploiement. Les équipes qui exigent un éditeur identifié ou des plugins totalement isolés devraient chercher ailleurs pour l’instant.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Documentation](https://docs.aiuo.net/), [politique de confidentialité](https://docs.aiuo.net/privacy-policy) et [guide des plugins](https://docs.aiuo.net/plugin-development), lus le 25 décembre 2026.',
          '[Dépôt GitHub](https://github.com/vastsa/PI-Desktop) et [releases](https://github.com/vastsa/PI-Desktop/releases) : README, licence, version et dates.',
          '[Flux de publication](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) et [ticket 2743](https://github.com/vastsa/PI-Desktop/issues/2743).',
          '[Page de téléchargement](https://www.aiuo.net/), lue le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[OpenCode](/fr/power-local-llm/opencode-review) — un agent de code pensé pour le terminal.',
          '[Terax](/fr/power-local-llm/terax-review) — un espace terminal compatible avec les modèles locaux.',
          '[CodePilot](/fr/power-local-llm/codepilot-review) — un client de bureau pour de nombreux fournisseurs.',
          '[Local LLM Software Directory](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    heroImage: '/images/pi-desktop-review-hero-ja.webp',
    title: 'PI-Desktop：コーディングエージェント専用ウィンドウ',
    seoTitle: 'PI-Desktop：コーディングエージェント専用ウィンドウ',
    intro: '[PI-Desktop](https://docs.aiuo.net/)（Pi Desktopとも表記）は、クラウドやローカルのモデルを使うコーディングエージェント向けの、無料でオープンソースのデスクトップ作業環境です。本レビューは2026年12月25日に確認したドキュメント、プライバシーポリシー、GitHubリポジトリに基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'PI-Desktopは無料のLGPL-3.0アプリで、コーディングエージェントにプロジェクト、セッション、レビュー用の専用ウィンドウを提供し、ローカル・クラウドのモデルに接続できます。',
    twitterDescription: 'PI-Desktopは無料のLGPL-3.0アプリで、コーディングエージェントにプロジェクト、セッション、レビュー用の専用ウィンドウを提供し、ローカル・クラウドのモデルに接続できます。',
    audience: '自分のモデルでエージェント用デスクトップ環境を使いたく、プラグイン、遠隔アクセス、インストーラーが何に触れるかを知りたい開発者。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PI-Desktop レビュー',
    targetKeywords: [
      'pi desktop',
      'pi-desktop レビュー',
      'pi desktop エージェント',
      'pi desktop ollama',
      'pi desktop プラグイン',
      'aiuo pi desktop',
      'pi coding agent gui',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**PI-DesktopはLGPL-3.0の無料アプリで、プロジェクト、セッション、レビュー用の専用画面をコーディングエージェントに提供し、モデルは自分で接続します。** **検討すべきはプラグインです。公式は、プラグインのコードがOSの利用者権限で動き、完全には隔離されないと明記しています。**',
    quickAnswerTop: {
      ja: {
        question: 'ローカルモデルで使えますか？',
        answer: '使えます。[README](https://github.com/vastsa/PI-Desktop)はOpenAI、Anthropic、互換ゲートウェイと並んでOllama、LM Studio、ローカルモデルを挙げています。モデルは同梱されないため、最初の作業の前に接続してください。',
        bullets: [
          'macOS、Windows、Linux版があります。',
          'PI-Desktopのアカウントは不要です。',
          'プライバシーポリシーは利用データ収集の仕組みがないとしています。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '簡単な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'PI-Desktopとは',
        anchor: 'what-is-pi-desktop',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'できること',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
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
            text: 'PI-Desktopは、選んだモデル提供元を使ってAIエージェントにプロジェクトを作業させる無料のデスクトップクライアントです。',
          },
          {
            type: 'plain-terms',
            text: '専用の画面を持つプログラミング助手です。頭脳は自分で選び、許可した範囲でファイルを読み書きします。',
          },
        ],
        items: [
          '最新版は2026年12月21日公開の0.25.1で、12月25日にもコミットがありました。',
          'ライセンスはLGPL-3.0で、vastsaアカウントに公開リポジトリがあります。',
          '価格は無料で、外部モデルの利用料は別途かかります。',
          '別プロジェクトのエージェント基盤[pi](https://github.com/badlogic/pi-mono)の上に作られています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日にプロジェクトのページで確認。PromptQuorumはPI-Desktopを実行していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'PI-Desktopをインストールする前に',
        content: '**プラグインは無害な追加機能ではなく、インストールするプログラムとして扱ってください。**',
        items: [
          'トップページで前面に出ていない点：[プライバシーポリシー](https://docs.aiuo.net/privacy-policy)と[プラグインガイド](https://docs.aiuo.net/plugin-development)によると、権限の仕組みはホスト側の窓口が対象で、プラグインのプロセスが直接行うシステム操作は対象外です。',
          '既知の問題：バージョン0.24.0について、Windowsのスマートアプリコントロールが未署名の補助ファイルをブロックし起動できないという[未解決の利用者報告](https://github.com/vastsa/PI-Desktop/issues/2743)があります。',
          '注意点：ポリシーによると、クリップボード権限を持つプラグインは、アプリがメモリに最長30日保持するコピー履歴を読めます。',
          '代替：プラグインが不要なら、ターミナル型エージェントや小型のクライアントで足りる場合があります。下で比較します。',
          '本ページの価値：隔離、署名、鍵の保存、遠隔アクセスをまとめて示します。',
        ],
        note: 'この報告は利用者の主張で、2026年12月25日の確認時点で未解決でした。',
      },
      overview: {
        id: 'what-is-pi-desktop',
        title: 'PI-Desktopとは',
        content: [
          '**PI-Desktopはプロジェクト、エージェントのセッション、差分、プレビューを1つの画面にまとめるデスクトップアプリです。**[ドキュメント](https://docs.aiuo.net/)は、Electronの画面、ツール実行と許可確認を担うRustのコア、その下のpiエージェント実行環境を説明しています。ターミナル型のpiそのものとは別物です。',
          '開発元は4つのモードを挙げています。直接作業するAgent、ツール呼び出しをスクリプトにまとめるPTC、先に方針を確認するPlan、長い作業向けのGoalです。サブエージェントやワーカーセッションで作業を分担できます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**インストーラーはGitHubのreleasesページと公式ダウンロードページにあります。**',
        ],
        columns: [
          '対象',
          '入手先',
        ],
        rows: [
          {
            '対象': 'Mac（Apple Silicon、Intel）',
            '入手先': '[.dmgまたは.zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            '対象': 'Windows x64',
            '入手先': '[インストーラー、ポータブル版、.zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            '対象': 'Linux x64 / ARM64',
            '入手先': '[AppImage、.deb、.rpm](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            '対象': 'ダウンロードページ',
            '入手先': '[aiuo.net](https://www.aiuo.net/)',
          },
          {
            '対象': 'ドキュメント',
            '入手先': '[docs.aiuo.net](https://docs.aiuo.net/)',
          },
          {
            '対象': 'プライバシー',
            '入手先': '[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)',
          },
          {
            '対象': 'ソースコード',
            '入手先': '[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)',
          },
        ],
        note: 'READMEによると、Linux版はglibc 2.35以上が必要で、macOS版は署名と公証がされています。当サイトが読んだ[リリースワークフロー](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml)で署名を設定しているのはmacOSだけですが、ダウンロードページは3つのOSすべてで署名済みと述べています。PromptQuorumはファイルを調べていません。',
      },
      features: {
        id: 'key-features',
        title: 'PI-Desktopにできること',
        content: [
          '**以下はREADMEとドキュメントの記載で、当サイトでは試していません。**',
        ],
        items: [
          '**モデル選択。** モデルごとに提供元、コンテキスト長、出力上限、推論レベル、接続先を設定できます。',
          '**権限レイヤー。** 重要な操作は許可、確認、拒否で扱い、セッションごとの自律度は自分で決めます。',
          '**委任。** バックグラウンドのサブエージェントと独立したワーカーセッションが並行して動けます。',
          '**プラグインとMCP。** 拡張でパネル、ツール、テーマ、サービス、MCPサーバーを追加できます。',
          '**セッション取り込み。** Claude Code、Codex、OpenCode、piのローカルセッションを読み込めます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**[プライバシーポリシー](https://docs.aiuo.net/privacy-policy)によると、プロジェクト、セッション、設定、ログはPC内に残り、指示やファイルは自分が選んだ提供元、プラグイン、MCPサーバーに送られます。** 外部の提供元を使う場合、プロジェクトの一部やツール結果はPCの外に出ます。',
          '認証情報についてポリシーは端末固有の鍵で暗号化したローカルファイルに保存するとし、READMEと公式サイトはOSのキーチェーンに触れています。公式プラグイン経路でのダウンロードでは、ハッシュ化した端末識別子がplugins.aiuo.netに送られます。',
          'スマホからのLAN接続は初期状態でオフで、暗号化なしのHTTPを使うため、信頼できるネットワーク向けです。公開アクセスは自分のHTTPSプロキシ経由で、READMEはそのパスワードをPCへのアクセス権と同じに扱うよう求めています。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはプロジェクト側の説明です。PromptQuorumは通信もコードも調査していません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかった点',
        items: [
          '**Windows署名。** 情報源が一致せず、インストーラーは調べていません。',
          '**利用データ送信。** 「なし」という説明は通信監視で確認していません。',
          '**提供元。** 読んだページには会社名、国、事業者情報の記載がありません。',
          '**安定性。** 安定版とベータ版が数日おきに出ており、当サイトでは作業を実行していません。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応環境',
          '価格／ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[OpenCode](/ja/power-local-llm/opencode-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '一部無料／MIT',
            '主な違い': '多くの提供元に対応する端末型',
          },
          {
            'アプリ': '[Terax](/ja/power-local-llm/terax-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '無料／Apache-2.0',
            '主な違い': 'エディタとGitを備えた端末環境',
          },
          {
            'アプリ': '[CodePilot](/ja/power-local-llm/codepilot-review)',
            '対応環境': 'Mac、Windows、Linux',
            '価格／ライセンス': '非商用無料／BSL',
            '主な違い': 'メモリ付き多提供元クライアント',
          },
        ],
        note: 'PI-Desktopの特徴はプラグイン基盤です。4つを並べて試してはいません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Pi Desktopとpiは同じですか？',
            a: 'いいえ。piをエージェントエンジンに使い、セッション、権限、プラグインを加えたデスクトップアプリです。',
          },
          {
            q: '仕事の機密コードで使えますか？',
            a: 'まず勤務先に確認してください。外部の提供元はリクエスト内容を受け取り、プラグインは自分の権限で動きます。',
          },
          {
            q: 'iPhoneやAndroidのアプリはありますか？',
            a: '掲載はありません。任意のLAN WebUIを使うと、スマホのブラウザから起動中のデスクトップアプリに接続できます。',
          },
          {
            q: 'ベータ版は公開されていますか？',
            a: 'はい。[releasesページ](https://github.com/vastsa/PI-Desktop/releases)に安定版と並んでベータ版があります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'PI-Desktopは、無料のエージェント環境を求め、モデルを自分で選び、道具を拡張したい開発者に試す価値があります。信頼できる提供元のプラグインだけを入れ、不要ならWebアクセスはオフにし、広く導入する前にWindowsの署名を確認してください。事業者が明示された製品や、完全に隔離されたプラグインが必要なチームは、当面は他を検討してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[ドキュメント](https://docs.aiuo.net/)、[プライバシーポリシー](https://docs.aiuo.net/privacy-policy)、[プラグインガイド](https://docs.aiuo.net/plugin-development)（2026年12月25日確認）。',
          '[GitHubリポジトリ](https://github.com/vastsa/PI-Desktop)と[releases](https://github.com/vastsa/PI-Desktop/releases)：README、ライセンス、版と日付。',
          '[リリースワークフロー](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml)と[issue 2743](https://github.com/vastsa/PI-Desktop/issues/2743)。',
          '[ダウンロードページ](https://www.aiuo.net/)（2026年12月25日確認）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenCode](/ja/power-local-llm/opencode-review) — ターミナル中心のコーディングエージェント。',
          '[Terax](/ja/power-local-llm/terax-review) — ローカルモデルに対応する端末型の作業環境。',
          '[CodePilot](/ja/power-local-llm/codepilot-review) — 多くの提供元に対応するデスクトップクライアント。',
          '[Local LLM Software Directory](/ja/directory) — ローカルAIツールの全一覧。',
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
    heroImage: '/images/pi-desktop-review-hero-pt.webp',
    title: 'PI-Desktop: uma janela para seus agentes de programação',
    seoTitle: 'PI-Desktop: uma janela para seus agentes de programação',
    intro: 'O [PI-Desktop](https://docs.aiuo.net/), também escrito Pi Desktop, é um ambiente de trabalho para desktop gratuito e de código aberto para agentes de código com modelos locais ou em nuvem. Esta análise se baseia na documentação, na política de privacidade e no repositório do GitHub, lidos em 25 de dezembro de 2026; o PromptQuorum não o instalou nem testou.',
    metaDescription: 'PI-Desktop é um app gratuito LGPL-3.0 que dá aos agentes de programação uma janela própria para projetos, sessões e revisões, com seus modelos.',
    twitterDescription: 'PI-Desktop é um app gratuito LGPL-3.0 que dá aos agentes de programação uma janela própria para projetos, sessões e revisões, com seus modelos.',
    audience: 'Desenvolvedores que querem um desktop de agentes com os próprios modelos e saber o que plugins, acesso remoto e instaladores conseguem acessar.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do PI-Desktop',
    targetKeywords: [
      'pi desktop',
      'pi-desktop análise',
      'pi desktop agente ia',
      'pi desktop ollama',
      'pi desktop plugins',
      'aiuo pi desktop',
      'pi coding agent interface',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**O PI-Desktop é um app gratuito sob LGPL-3.0 que dá aos agentes de código uma janela própria para projetos, sessões e revisões, com os modelos que você conectar.** **O ponto a avaliar é o sistema de plugins: o projeto informa que o código deles roda com as suas permissões do sistema e não é totalmente isolado.**',
    quickAnswerTop: {
      pt: {
        question: 'O PI-Desktop funciona com modelo local?',
        answer: 'Sim, segundo o [README](https://github.com/vastsa/PI-Desktop), que cita Ollama, LM Studio e modelos locais ao lado de OpenAI, Anthropic e gateways compatíveis. Ele não traz modelo próprio, então você conecta um antes da primeira tarefa.',
        bullets: [
          'Versões para macOS, Windows e Linux.',
          'Não exige conta do PI-Desktop.',
          'A política de privacidade diz que não há sistema de telemetria.',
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
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o PI-Desktop?',
        anchor: 'what-is-pi-desktop',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que ele faz',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativas',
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
            text: 'O PI-Desktop é um cliente de desktop gratuito que coloca agentes de IA para trabalhar nos seus projetos com o provedor de modelos que você escolher.',
          },
          {
            type: 'plain-terms',
            text: 'Um assistente de programação com janela própria: você escolhe o cérebro, e ele lê e altera arquivos quando você permite.',
          },
        ],
        items: [
          'Versão 0.25.1, lançada em 21 de dezembro de 2026; o repositório também teve commits em 25 de dezembro.',
          'Licença LGPL-3.0, com repositório público na conta vastsa.',
          'Preço: grátis; provedores remotos cobram à parte.',
          'É construído sobre o kit de agentes [pi](https://github.com/badlogic/pi-mono), um projeto separado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Conferido em 25 de dezembro de 2026 nas páginas do projeto. O PromptQuorum não executou o PI-Desktop.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o PI-Desktop',
        content: '**Trate cada plugin como um programa que você está instalando, não como um extra inofensivo.**',
        items: [
          'O que a página inicial não destaca: a [política de privacidade](https://docs.aiuo.net/privacy-policy) e o [guia de plugins](https://docs.aiuo.net/plugin-development) dizem que o modelo de permissões cobre a interface do host, não o acesso direto ao sistema por um processo de plugin.',
          'Problema conhecido: um [relato de usuário em aberto](https://github.com/vastsa/PI-Desktop/issues/2743) sobre a versão 0.24.0 diz que o Smart App Control do Windows bloqueou um arquivo auxiliar sem assinatura e o app não iniciava.',
          'Cuidado: segundo a política, um plugin com permissão de área de transferência pode ler um histórico de textos copiados que o app mantém na memória por até 30 dias.',
          'Alternativas: sem necessidade de plugins, um agente de terminal ou um cliente menor pode bastar; a comparação está abaixo.',
          'O que esta página acrescenta: isolamento, assinatura, guarda de chaves e acesso remoto lado a lado.',
        ],
        note: 'O relato é uma afirmação de usuário e estava em aberto na leitura de 25 de dezembro de 2026.',
      },
      overview: {
        id: 'what-is-pi-desktop',
        title: 'O que é o PI-Desktop?',
        content: [
          '**O PI-Desktop é um app de desktop que reúne projetos, sessões de agentes, diffs e prévias em uma janela.** A [documentação](https://docs.aiuo.net/) descreve uma interface Electron, um núcleo em Rust que executa ferramentas e pede permissão, e por baixo o motor de agentes pi. Ele não é o mesmo que o agente de terminal pi.',
          'Os desenvolvedores citam quatro modos: Agent para trabalho direto, PTC para agrupar chamadas em um script, Plan para revisar a abordagem antes e Goal para tarefas longas. Subagentes e sessões de trabalho podem dividir um serviço.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Os instaladores ficam na página de releases do GitHub e na página de download.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Mac (Apple Silicon, Intel)',
            'Como obter': '[.dmg ou .zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            'Opção': 'Windows x64',
            'Como obter': '[Instalador, portátil ou .zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            'Opção': 'Linux x64 / ARM64',
            'Como obter': '[AppImage, .deb, .rpm](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            'Opção': 'Página de download',
            'Como obter': '[aiuo.net](https://www.aiuo.net/)',
          },
          {
            'Opção': 'Documentação',
            'Como obter': '[docs.aiuo.net](https://docs.aiuo.net/)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)',
          },
        ],
        note: 'Segundo o README, os pacotes Linux exigem glibc 2.35 ou superior e as versões de macOS são assinadas e notarizadas. O [fluxo de publicação](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) que lemos configura assinatura só para macOS, enquanto a página de download fala em versões assinadas para os três sistemas. O PromptQuorum não inspecionou arquivos.',
      },
      features: {
        id: 'key-features',
        title: 'O que o PI-Desktop faz',
        content: [
          '**Estas funções vêm do README e da documentação; nenhuma foi testada aqui.**',
        ],
        items: [
          '**Escolha de modelo.** Cada modelo pode ter provedor, janela de contexto, limite de saída, nível de raciocínio e endpoint próprios.',
          '**Camada de permissão.** Ações sensíveis são permitidas, perguntadas ou negadas; você define a autonomia de cada sessão.',
          '**Delegação.** Subagentes em segundo plano e sessões de trabalho completas podem atuar em paralelo.',
          '**Plugins e MCP.** Extensões adicionam painéis, ferramentas, temas, serviços e servidores MCP.',
          '**Importação de sessões.** Dá para importar sessões locais do Claude Code, Codex, OpenCode e pi.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo a [política de privacidade](https://docs.aiuo.net/privacy-policy), projetos, sessões, configurações e logs ficam no seu computador, e prompts e arquivos vão para o provedor, plugin ou servidor MCP que você escolher.** Com um provedor remoto, trechos do projeto e resultados de ferramentas saem da máquina.',
          'A política diz que as credenciais ficam em arquivos locais criptografados com uma chave ligada à máquina, enquanto o README e o site citam o chaveiro do sistema. Um download pelo canal oficial de plugins envia um identificador do aparelho em hash para plugins.aiuo.net.',
          'O acesso pelo celular na rede local vem desligado, usa HTTP sem criptografia e se destina a redes confiáveis. O acesso público passa pelo seu próprio proxy HTTPS, e o README pede para tratar essa senha como acesso ao computador.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto. O PromptQuorum não inspecionou tráfego nem código.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Assinatura no Windows.** As fontes divergem e nenhum instalador foi examinado.',
          '**Telemetria.** A afirmação de que não há não foi conferida monitorando o tráfego.',
          '**Responsável.** As páginas lidas não citam empresa, país nem aviso legal.',
          '**Estabilidade.** Versões estáveis e betas saem com poucos dias de intervalo; nenhuma tarefa foi executada aqui.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativas',
        columns: [
          'App',
          'Plataformas',
          'Preço / licença',
          'Diferença',
        ],
        rows: [
          {
            App: '[OpenCode](/pt/power-local-llm/opencode-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / MIT',
            'Diferença': 'Agente de terminal com vários provedores',
          },
          {
            App: '[Terax](/pt/power-local-llm/terax-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Diferença': 'Ambiente de terminal com editor e Git',
          },
          {
            App: '[CodePilot](/pt/power-local-llm/codepilot-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis não comercial / BSL',
            'Diferença': 'Cliente multiprovedor com memória',
          },
        ],
        note: 'O PI-Desktop se destaca pela plataforma de plugins. Os quatro não foram testados lado a lado.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Pi Desktop é o mesmo que pi?',
            a: 'Não. É um app de desktop que usa o pi como motor e acrescenta sessões, permissões e plugins.',
          },
          {
            q: 'Posso usar no trabalho com código confidencial?',
            a: 'Consulte antes a empresa. Um provedor remoto recebe o conteúdo dos pedidos, e os plugins rodam com as suas permissões.',
          },
          {
            q: 'Existe app para iPhone ou Android?',
            a: 'Nenhum é listado. O navegador do celular pode se conectar ao app de desktop pela LAN WebUI opcional.',
          },
          {
            q: 'Há versões beta?',
            a: 'Sim, a [página de releases](https://github.com/vastsa/PI-Desktop/releases) lista betas ao lado das versões estáveis.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O PI-Desktop vale um teste para desenvolvedores que querem um ambiente de agentes gratuito, escolhem os próprios modelos e gostam de estender ferramentas. Instale só plugins de fonte confiável, deixe o acesso web desligado sem necessidade e esclareça a assinatura no Windows antes de adotá-lo em escala. Equipes que exigem um fornecedor identificado ou plugins totalmente isolados devem procurar outra opção por enquanto.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Documentação](https://docs.aiuo.net/), [política de privacidade](https://docs.aiuo.net/privacy-policy) e [guia de plugins](https://docs.aiuo.net/plugin-development), lidos em 25 de dezembro de 2026.',
          '[Repositório no GitHub](https://github.com/vastsa/PI-Desktop) e [releases](https://github.com/vastsa/PI-Desktop/releases): README, licença, versão e datas.',
          '[Fluxo de publicação](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) e [issue 2743](https://github.com/vastsa/PI-Desktop/issues/2743).',
          '[Página de download](https://www.aiuo.net/), lida em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[OpenCode](/pt/power-local-llm/opencode-review) — um agente de código focado no terminal.',
          '[Terax](/pt/power-local-llm/terax-review) — um ambiente de terminal que funciona com modelos locais.',
          '[CodePilot](/pt/power-local-llm/codepilot-review) — um cliente de desktop para vários provedores.',
          '[Local LLM Software Directory](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    heroImage: '/images/pi-desktop-review-hero-ar.webp',
    title: 'PI-Desktop: نافذة مخصصة لوكلاء البرمجة',
    seoTitle: 'PI-Desktop: نافذة مخصصة لوكلاء البرمجة',
    intro: '[PI-Desktop](https://docs.aiuo.net/)، ويُكتب أيضاً Pi Desktop، بيئة عمل مكتبية مجانية ومفتوحة المصدر لوكلاء البرمجة مع نماذج محلية أو سحابية. تستند هذه المراجعة إلى الوثائق وسياسة الخصوصية ومستودع GitHub، وقد قُرئت في 25 ديسمبر 2026؛ لم يثبّته PromptQuorum ولم يختبره.',
    metaDescription: 'PI-Desktop تطبيق مجاني بترخيص LGPL-3.0 يمنح وكلاء البرمجة نافذة خاصة للمشاريع والجلسات والمراجعات، مع نماذج محلية أو سحابية تربطها بنفسك.',
    twitterDescription: 'PI-Desktop تطبيق مجاني بترخيص LGPL-3.0 يمنح وكلاء البرمجة نافذة خاصة للمشاريع والجلسات والمراجعات، مع نماذج محلية أو سحابية تربطها بنفسك.',
    audience: 'المطورون الذين يريدون بيئة وكلاء مكتبية بنماذجهم الخاصة ومعرفة ما تصل إليه الإضافات والوصول البعيد والمثبّتات.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة PI-Desktop',
    targetKeywords: [
      'pi desktop',
      'مراجعة pi-desktop',
      'pi desktop وكيل ذكاء اصطناعي',
      'pi desktop ollama',
      'إضافات pi desktop',
      'aiuo pi desktop',
      'واجهة pi coding agent',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**PI-Desktop تطبيق مجاني برخصة LGPL-3.0 يمنح وكلاء البرمجة نافذة خاصة للمشاريع والجلسات والمراجعات، وأنت من يوصل النماذج.** **ما ينبغي وزنه هو نظام الإضافات: يذكر المشروع أن شيفرتها تعمل بصلاحيات نظام التشغيل الخاصة بك وليست معزولة بالكامل.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل PI-Desktop مع نموذج محلي؟',
        answer: 'نعم وفق [README](https://github.com/vastsa/PI-Desktop) الذي يذكر Ollama وLM Studio والنماذج المحلية إلى جانب OpenAI وAnthropic والبوابات المتوافقة. لا يأتي بنموذج خاص، فتوصل نموذجاً قبل أول مهمة.',
        bullets: [
          'إصدارات لأنظمة macOS وWindows وLinux.',
          'لا يلزم حساب في PI-Desktop.',
          'تقول سياسة الخصوصية إنه لا يوجد نظام قياس عن بعد.',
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
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو PI-Desktop؟',
        anchor: 'what-is-pi-desktop',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ماذا يفعل',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'who-should-not-use',
      },
      {
        label: 'البدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'أسئلة شائعة',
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
            text: 'PI-Desktop عميل مكتبي مجاني يشغّل وكلاء الذكاء الاصطناعي على مشاريعك بمزوّد النماذج الذي تختاره.',
          },
          {
            type: 'plain-terms',
            text: 'مساعد برمجة له نافذته الخاصة: أنت تختار العقل، وهو يقرأ الملفات ويعدّلها حين تسمح له.',
          },
        ],
        items: [
          'الإصدار 0.25.1 المنشور في 21 ديسمبر 2026، وفي المستودع تعديلات حتى 25 ديسمبر أيضاً.',
          'الرخصة LGPL-3.0 مع مستودع عام تحت الحساب vastsa.',
          'السعر: مجاني، ويحاسبك المزوّدون البعيدون على حدة.',
          'مبني على أدوات الوكلاء [pi](https://github.com/badlogic/pi-mono)، وهو مشروع مستقل.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'جرى التحقق في 25 ديسمبر 2026 من صفحات المشروع. لم يشغّل PromptQuorum تطبيق PI-Desktop.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت PI-Desktop',
        content: '**تعامل مع كل إضافة كبرنامج تثبّته، لا كملحق غير ضار.**',
        items: [
          'ما لا تُبرزه الصفحة الرئيسية: تقول [سياسة الخصوصية](https://docs.aiuo.net/privacy-policy) و[دليل الإضافات](https://docs.aiuo.net/plugin-development) إن نموذج الأذونات يغطي واجهة المضيف، لا الوصول المباشر إلى النظام من عملية الإضافة.',
          'مشكلة معروفة: يفيد [بلاغ مستخدم مفتوح](https://github.com/vastsa/PI-Desktop/issues/2743) عن الإصدار 0.24.0 بأن Smart App Control في Windows حجب ملفاً مساعداً غير موقّع فلم يبدأ التطبيق.',
          'توخَّ الحذر: وفق السياسة، تستطيع إضافة تملك إذن الحافظة قراءة سجل للنصوص المنسوخة يبقيه التطبيق في الذاكرة حتى 30 يوماً.',
          'البدائل: إن لم تحتج إلى إضافات فقد يكفي وكيل طرفية أو عميل أصغر، والمقارنة في الأسفل.',
          'ما تضيفه هذه الصفحة: العزل والتوقيع وحفظ المفاتيح والوصول البعيد معاً.',
        ],
        note: 'البلاغ قول مستخدم وكان مفتوحاً عند قراءته في 25 ديسمبر 2026.',
      },
      overview: {
        id: 'what-is-pi-desktop',
        title: 'ما هو PI-Desktop؟',
        content: [
          '**PI-Desktop تطبيق مكتبي يجمع المشاريع وجلسات الوكلاء والفروقات والمعاينات في نافذة واحدة.** تصف [الوثائق](https://docs.aiuo.net/) واجهة Electron ونواة Rust تنفذ الأدوات وتطلب الإذن، وتحتها محرك الوكلاء pi. وهو ليس وكيل الطرفية pi نفسه.',
          'يذكر المطورون أربعة أوضاع: Agent للعمل المباشر، وPTC لتجميع استدعاءات الأدوات في سكربت، وPlan لمراجعة النهج أولاً، وGoal للمهام الأطول. ويمكن للوكلاء الفرعيين وجلسات العمل تقاسم المهمة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**المثبّتات متاحة في صفحة الإصدارات على GitHub وصفحة التنزيل.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'Mac (Apple Silicon، Intel)',
            'طريقة الحصول': '[ملف dmg أو zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            'الخيار': 'Windows x64',
            'طريقة الحصول': '[مثبّت أو نسخة محمولة أو zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            'الخيار': 'Linux x64 / ARM64',
            'طريقة الحصول': '[AppImage وdeb وrpm](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            'الخيار': 'صفحة التنزيل',
            'طريقة الحصول': '[aiuo.net](https://www.aiuo.net/)',
          },
          {
            'الخيار': 'الوثائق',
            'طريقة الحصول': '[docs.aiuo.net](https://docs.aiuo.net/)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': '[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)',
          },
        ],
        note: 'وفق README تتطلب حزم Linux الإصدار glibc 2.35 أو أحدث، وإصدارات macOS موقّعة وموثّقة. أما [مسار النشر](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) الذي قرأناه فيعدّ التوقيع لنظام macOS فقط، بينما تتحدث صفحة التنزيل عن إصدارات موقّعة للأنظمة الثلاثة. لم يفحص PromptQuorum أي ملف.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل PI-Desktop',
        content: [
          '**هذه الوظائف من README والوثائق، ولم تُختبر أي منها هنا.**',
        ],
        items: [
          '**اختيار النموذج.** يُضبط لكل نموذج مزوّده ونافذة السياق وحد المخرجات ومستوى الاستدلال ونقطة الاتصال.',
          '**طبقة الأذونات.** تُسمح العمليات الحساسة أو يُسأل عنها أو تُرفض، وأنت تحدد مقدار استقلالية كل جلسة.',
          '**التفويض.** يمكن لوكلاء فرعيين في الخلفية وجلسات عمل كاملة العمل بالتوازي.',
          '**الإضافات وMCP.** تضيف الامتدادات لوحات وأدوات وسمات وخدمات وخوادم MCP.',
          '**استيراد الجلسات.** يمكن استيراد الجلسات المحلية من Claude Code وCodex وOpenCode وpi.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**وفق [سياسة الخصوصية](https://docs.aiuo.net/privacy-policy) تبقى المشاريع والجلسات والإعدادات والسجلات على جهازك، وتذهب التعليمات والملفات إلى المزوّد أو الإضافة أو خادم MCP الذي تختاره.** ومع مزوّد بعيد تغادر أجزاء من المشروع ونتائج الأدوات جهازك.',
          'تقول السياسة إن بيانات الاعتماد تُحفظ في ملفات محلية مشفرة بمفتاح خاص بالجهاز، بينما يذكر README والموقع سلسلة مفاتيح النظام. ويرسل التنزيل من قناة الإضافات الرسمية معرّف جهاز مجزّأ (hash) إلى plugins.aiuo.net.',
          'الوصول من الهاتف عبر الشبكة المحلية معطّل افتراضياً ويستخدم HTTP دون تشفير وهو للشبكات الموثوقة. أما الوصول العام فيمر عبر وكيل HTTPS خاص بك، ويطلب README التعامل مع كلمة المرور كأنها وصول إلى حاسوبك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه أقوال المشروع. لم يفحص PromptQuorum حركة الشبكة ولا الشيفرة.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**توقيع Windows.** المصادر غير متطابقة ولم نفحص أي مثبّت.',
          '**القياس عن بعد.** لم نتحقق من القول بعدم وجوده بمراقبة الشبكة.',
          '**الجهة المسؤولة.** لا تذكر الصفحات المقروءة شركة أو بلداً أو بيانات قانونية.',
          '**الاستقرار.** تتوالى الإصدارات المستقرة والتجريبية خلال أيام، ولم تُنفذ هنا أي مهمة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'البدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'السعر / الرخصة',
          'الفارق الأهم',
        ],
        rows: [
          {
            'التطبيق': '[OpenCode](/ar/power-local-llm/opencode-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الرخصة': 'مجاني جزئياً / MIT',
            'الفارق الأهم': 'وكيل طرفية بمزوّدين كثيرين',
          },
          {
            'التطبيق': '[Terax](/ar/power-local-llm/terax-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الرخصة': 'مجاني / Apache-2.0',
            'الفارق الأهم': 'بيئة طرفية مع محرر وGit',
          },
          {
            'التطبيق': '[CodePilot](/ar/power-local-llm/codepilot-review)',
            'المنصات': 'Mac وWindows وLinux',
            'السعر / الرخصة': 'مجاني غير تجاري / BSL',
            'الفارق الأهم': 'عميل متعدد المزوّدين مع ذاكرة',
          },
        ],
        note: 'يتميز PI-Desktop بمنصة الإضافات. لم تُختبر الأربعة جنباً إلى جنب.',
      },
      faq: {
        id: 'faq',
        title: 'أسئلة شائعة',
        faqs: [
          {
            q: 'هل Pi Desktop هو نفسه pi؟',
            a: 'لا. إنه تطبيق مكتبي يستخدم pi محركاً للوكيل ويضيف الجلسات والأذونات والإضافات.',
          },
          {
            q: 'هل أستخدمه في العمل مع شيفرة سرية؟',
            a: 'اسأل جهة عملك أولاً. يتلقى المزوّد البعيد محتوى الطلبات، وتعمل الإضافات بصلاحياتك.',
          },
          {
            q: 'هل يوجد تطبيق لـ iPhone أو Android؟',
            a: 'لا يُذكر أي منهما. يمكن لمتصفح الهاتف الاتصال بالتطبيق المكتبي عبر LAN WebUI الاختيارية.',
          },
          {
            q: 'هل تُنشر إصدارات تجريبية؟',
            a: 'نعم، تعرض [صفحة الإصدارات](https://github.com/vastsa/PI-Desktop/releases) نسخاً تجريبية إلى جانب المستقرة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق PI-Desktop التجربة من المطورين الذين يريدون بيئة وكلاء مجانية ويختارون نماذجهم ويحبون توسيع أدواتهم. ثبّت فقط الإضافات التي تثق بمصدرها، وأبقِ الوصول عبر الويب معطلاً ما لم تحتجه، واستوضح توقيع Windows قبل تعميمه. أما الفرق التي تحتاج إلى جهة مسمّاة أو إضافات معزولة تماماً فعليها البحث عن غيره حالياً.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[الوثائق](https://docs.aiuo.net/) و[سياسة الخصوصية](https://docs.aiuo.net/privacy-policy) و[دليل الإضافات](https://docs.aiuo.net/plugin-development)، قُرئت في 25 ديسمبر 2026.',
          '[مستودع GitHub](https://github.com/vastsa/PI-Desktop) و[الإصدارات](https://github.com/vastsa/PI-Desktop/releases): ملف README والرخصة والإصدار والتواريخ.',
          '[مسار النشر](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml) و[البلاغ 2743](https://github.com/vastsa/PI-Desktop/issues/2743).',
          '[صفحة التنزيل](https://www.aiuo.net/)، قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[OpenCode](/ar/power-local-llm/opencode-review) — وكيل برمجة يركز على الطرفية.',
          '[Terax](/ar/power-local-llm/terax-review) — بيئة طرفية تعمل مع النماذج المحلية.',
          '[CodePilot](/ar/power-local-llm/codepilot-review) — عميل مكتبي لمزوّدين كثيرين.',
          '[Local LLM Software Directory](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    heroImage: '/images/pi-desktop-review-hero-zh.webp',
    title: 'PI-Desktop：编程代理的专属窗口',
    seoTitle: 'PI-Desktop：编程代理的专属窗口',
    intro: '[PI-Desktop](https://docs.aiuo.net/)（也写作 Pi Desktop）是免费开源的桌面工作区，供编程智能体使用云端或本地模型。本评测依据 2026年12月25日查阅的文档、隐私政策和 GitHub 仓库；PromptQuorum 未安装也未测试。',
    metaDescription: 'PI-Desktop 是免费的 LGPL-3.0 应用，为编程代理提供项目、会话和评审的专属窗口，可连接本地或云端模型。',
    twitterDescription: 'PI-Desktop 是免费的 LGPL-3.0 应用，为编程代理提供项目、会话和评审的专属窗口，可连接本地或云端模型。',
    audience: '想用自己的模型搭建桌面智能体环境，并需要了解插件、远程访问和安装包能接触什么的开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PI-Desktop 评测',
    targetKeywords: [
      'pi desktop',
      'pi-desktop 评测',
      'pi desktop 智能体',
      'pi desktop ollama',
      'pi desktop 插件',
      'aiuo pi desktop',
      'pi coding agent 图形界面',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**PI-Desktop 是采用 LGPL-3.0 许可证的免费应用，为编程智能体提供独立窗口管理项目、会话和审查，模型由你自行接入。** **需要权衡的是插件系统：项目方明确指出，插件代码以你的操作系统权限运行，且没有完全沙箱隔离。**',
    quickAnswerTop: {
      zh: {
        question: 'PI-Desktop 能用本地模型吗？',
        answer: '可以。[README](https://github.com/vastsa/PI-Desktop) 在 OpenAI、Anthropic 和兼容网关之外列出了 Ollama、LM Studio 和本地模型。应用不自带模型，首次任务前需要先接入一个。',
        bullets: [
          '提供 macOS、Windows 和 Linux 版本。',
          '无需 PI-Desktop 账户。',
          '隐私政策称没有遥测上报系统。',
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
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: 'PI-Desktop 是什么',
        anchor: 'what-is-pi-desktop',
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
        label: '数据流向与隐私',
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
            text: 'PI-Desktop 是免费的桌面客户端，用你选择的模型服务商驱动 AI 智能体处理项目。',
          },
          {
            type: 'plain-terms',
            text: '可以把它看作拥有独立窗口的编程助手：大脑由你选，它在获准时读取和修改文件。',
          },
        ],
        items: [
          '最新版本 0.25.1 发布于 2026年12月21日，仓库在 12月25日仍有提交。',
          '许可证为 LGPL-3.0，公开仓库位于 vastsa 账号下。',
          '价格免费，远程模型服务商另行收费。',
          '基于独立项目 [pi](https://github.com/badlogic/pi-mono) 智能体工具包构建。',
        ],
        callouts: [
          {
            type: 'note',
            text: '于 2026年12月25日依据项目页面核对。PromptQuorum 未运行过 PI-Desktop。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 PI-Desktop 之前',
        content: '**请把每个插件当作你要安装的程序，而不是无害的小附件。**',
        items: [
          '首页没有突出的内容：[隐私政策](https://docs.aiuo.net/privacy-policy)和[插件指南](https://docs.aiuo.net/plugin-development)称，权限模型覆盖的是宿主接口，而非插件进程直接访问系统的行为。',
          '已知问题：一条针对 0.24.0 版的[未关闭用户反馈](https://github.com/vastsa/PI-Desktop/issues/2743)称，Windows 智能应用控制拦截了一个未签名的辅助文件，导致应用无法启动。',
          '需谨慎：按政策说明，拥有剪贴板权限的插件可读取应用在内存中保留最长 30 天的复制文本历史。',
          '替代选择：如果不需要插件，终端智能体或更小的客户端可能就够用，下文有比较。',
          '本页价值：把隔离、签名、密钥存储和远程访问的事实放在一起。',
        ],
        note: '该反馈是用户陈述，2026年12月25日查阅时仍未关闭。',
      },
      overview: {
        id: 'what-is-pi-desktop',
        title: 'PI-Desktop 是什么',
        content: [
          '**PI-Desktop 是把项目、智能体会话、差异对比和预览放在一个窗口里的桌面应用。**[文档](https://docs.aiuo.net/)描述了 Electron 界面、负责执行工具并请求许可的 Rust 核心，以及底层的 pi 智能体运行时。它并不等同于终端智能体 pi。',
          '开发者列出四种模式：直接干活的 Agent、用脚本批量调用工具的 PTC、先审方案的 Plan，以及用于长任务的 Goal。子智能体和工作会话可以分担任务。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**安装包在 GitHub releases 页面和项目下载页提供。**',
        ],
        columns: [
          '选项',
          '获取方法',
        ],
        rows: [
          {
            '选项': 'Mac（Apple Silicon、Intel）',
            '获取方法': '[.dmg 或 .zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            '选项': 'Windows x64',
            '获取方法': '[安装版、便携版或 .zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            '选项': 'Linux x64 / ARM64',
            '获取方法': '[AppImage、.deb、.rpm](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            '选项': '下载页',
            '获取方法': '[aiuo.net](https://www.aiuo.net/)',
          },
          {
            '选项': '文档',
            '获取方法': '[docs.aiuo.net](https://docs.aiuo.net/)',
          },
          {
            '选项': '隐私政策',
            '获取方法': '[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)',
          },
          {
            '选项': '源代码',
            '获取方法': '[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)',
          },
        ],
        note: 'README 称 Linux 包需要 glibc 2.35 或更高版本，macOS 版已签名并公证。我们查阅的[发布工作流](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml)只为 macOS 配置了签名，而下载页称三个系统均提供签名版本。PromptQuorum 未检查任何文件。',
      },
      features: {
        id: 'key-features',
        title: 'PI-Desktop 的功能',
        content: [
          '**以下功能来自 README 和文档，本站均未实测。**',
        ],
        items: [
          '**模型选择。** 每个模型可设置服务商、上下文长度、输出上限、推理级别和接口地址。',
          '**权限层。** 敏感操作会被允许、询问或拒绝；每个会话的自主程度由你决定。',
          '**任务委派。** 后台子智能体和完整的工作会话可以并行处理。',
          '**插件与 MCP。** 扩展可添加面板、工具、主题、服务和 MCP 服务器。',
          '**会话导入。** 可导入 Claude Code、Codex、OpenCode 和 pi 的本地会话。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**按[隐私政策](https://docs.aiuo.net/privacy-policy)，项目、会话、设置和日志保存在本机，提示和文件会发给你选择的模型服务商、插件或 MCP 服务器。** 使用远程服务商时，项目片段和工具结果会离开本机。',
          '政策称凭据保存在用本机密钥加密的本地文件中，而 README 和官网提到的是系统钥匙串。通过官方插件渠道下载时，会向 plugins.aiuo.net 发送经过哈希的设备标识。',
          '手机经局域网访问默认关闭，使用未加密的 HTTP，仅适用于可信网络。公网访问需经你自己的 HTTPS 代理，README 要求把该密码视同电脑的访问权限。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为项目方说法。PromptQuorum 未检查网络流量和代码。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**Windows 签名。** 各来源说法不一，我们未检查安装包。',
          '**遥测。** “没有遥测”的说法未通过监控流量验证。',
          '**运营方。** 查阅的页面未注明公司、国家或法律信息。',
          '**稳定性。** 稳定版与测试版几天内接连发布，本站未执行任何任务。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '价格／许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[OpenCode](/zh/power-local-llm/opencode-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费增值／MIT',
            '主要区别': '支持多服务商的终端智能体',
          },
          {
            '应用': '[Terax](/zh/power-local-llm/terax-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '免费／Apache-2.0',
            '主要区别': '带编辑器和 Git 的终端环境',
          },
          {
            '应用': '[CodePilot](/zh/power-local-llm/codepilot-review)',
            '平台': 'Mac、Windows、Linux',
            '价格／许可证': '非商业免费／BSL',
            '主要区别': '带记忆功能的多服务商客户端',
          },
        ],
        note: 'PI-Desktop 的特点在于插件平台。四款未做同台实测。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Pi Desktop 和 pi 是一回事吗？',
            a: '不是。它是以 pi 作为智能体引擎，并增加会话、权限和插件的桌面应用。',
          },
          {
            q: '能在工作中处理保密代码吗？',
            a: '请先询问雇主。远程服务商会收到请求内容，插件则以你的权限运行。',
          },
          {
            q: '有 iPhone 或 Android 应用吗？',
            a: '未见列出。开启可选的 LAN WebUI 后，手机浏览器可连接正在运行的桌面应用。',
          },
          {
            q: '会发布测试版吗？',
            a: '会，[releases 页面](https://github.com/vastsa/PI-Desktop/releases)在稳定版旁列出测试版。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'PI-Desktop 值得想要免费智能体工作区、自己选模型、喜欢扩展工具的开发者一试。只安装来源可信的插件，不需要时保持网页访问关闭，大范围推广前先弄清 Windows 签名问题。需要明确的供应商或完全隔离插件的团队，目前应另寻方案。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[文档](https://docs.aiuo.net/)、[隐私政策](https://docs.aiuo.net/privacy-policy)和[插件指南](https://docs.aiuo.net/plugin-development)，2026年12月25日查阅。',
          '[GitHub 仓库](https://github.com/vastsa/PI-Desktop)与 [releases](https://github.com/vastsa/PI-Desktop/releases)：README、许可证、版本和日期。',
          '[发布工作流](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml)与 [issue 2743](https://github.com/vastsa/PI-Desktop/issues/2743)。',
          '[下载页](https://www.aiuo.net/)，2026年12月25日查阅。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[OpenCode](/zh/power-local-llm/opencode-review) — 以终端为中心的编程智能体。',
          '[Terax](/zh/power-local-llm/terax-review) — 支持本地模型的终端工作环境。',
          '[CodePilot](/zh/power-local-llm/codepilot-review) — 支持多服务商的桌面客户端。',
          '[Local LLM Software Directory](/zh/directory) — 本地 AI 工具完整目录。',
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
    heroImage: '/images/pi-desktop-review-hero-ko.webp',
    title: 'PI-Desktop: 코딩 에이전트를 위한 전용 창',
    seoTitle: 'PI-Desktop: 코딩 에이전트를 위한 전용 창',
    intro: '[PI-Desktop](https://docs.aiuo.net/)(Pi Desktop으로도 표기)은 클라우드 또는 로컬 모델을 쓰는 코딩 에이전트용 무료 오픈 소스 데스크톱 작업 환경입니다. 이 리뷰는 2026년 12월 25일에 확인한 문서, 개인정보 처리방침, GitHub 저장소를 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'PI-Desktop은 코딩 에이전트에게 프로젝트, 세션, 리뷰용 전용 창을 주는 무료 LGPL-3.0 앱으로, 로컬 또는 클라우드 모델을 연결해 씁니다.',
    twitterDescription: 'PI-Desktop은 코딩 에이전트에게 프로젝트, 세션, 리뷰용 전용 창을 주는 무료 LGPL-3.0 앱으로, 로컬 또는 클라우드 모델을 연결해 씁니다.',
    audience: '자신의 모델로 에이전트용 데스크톱 환경을 쓰려 하며 플러그인, 원격 접속, 설치 파일이 무엇에 접근하는지 알아야 하는 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'PI-Desktop 리뷰',
    targetKeywords: [
      'pi desktop',
      'pi-desktop 리뷰',
      'pi desktop 에이전트',
      'pi desktop ollama',
      'pi desktop 플러그인',
      'aiuo pi desktop',
      'pi coding agent gui',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      'Apple Silicon',
      'Mac',
      'Windows',
      'Linux',
    ],
    leadAnswerBlock: '**PI-Desktop은 LGPL-3.0 라이선스의 무료 앱으로, 코딩 에이전트에 프로젝트, 세션, 검토용 전용 창을 제공하며 모델은 직접 연결합니다.** **따져 볼 점은 플러그인입니다. 프로젝트는 플러그인 코드가 운영체제의 사용자 권한으로 실행되며 완전히 격리되지 않는다고 밝힙니다.**',
    quickAnswerTop: {
      ko: {
        question: 'PI-Desktop은 로컬 모델로 쓸 수 있습니까?',
        answer: '가능합니다. [README](https://github.com/vastsa/PI-Desktop)는 OpenAI, Anthropic, 호환 게이트웨이와 함께 Ollama, LM Studio, 로컬 모델을 안내합니다. 자체 모델은 포함되지 않으므로 첫 작업 전에 하나를 연결해야 합니다.',
        bullets: [
          'macOS, Windows, Linux 버전이 있습니다.',
          'PI-Desktop 계정은 필요하지 않습니다.',
          '개인정보 처리방침은 텔레메트리 체계가 없다고 밝힙니다.',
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
        label: '설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'PI-Desktop이란?',
        anchor: 'what-is-pi-desktop',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '주요 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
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
            text: 'PI-Desktop은 선택한 모델 제공업체로 AI 에이전트가 프로젝트를 작업하게 하는 무료 데스크톱 클라이언트입니다.',
          },
          {
            type: 'plain-terms',
            text: '전용 창을 가진 코딩 도우미입니다. 두뇌는 직접 고르고, 허용하면 파일을 읽고 고칩니다.',
          },
        ],
        items: [
          '최신 버전 0.25.1은 2026년 12월 21일에 공개되었고 12월 25일에도 커밋이 있었습니다.',
          '라이선스는 LGPL-3.0이며 vastsa 계정에 공개 저장소가 있습니다.',
          '가격은 무료이고 원격 모델 제공업체 요금은 별도입니다.',
          '별도 프로젝트인 에이전트 도구 모음 [pi](https://github.com/badlogic/pi-mono) 위에 만들어졌습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 프로젝트 페이지로 확인했습니다. PromptQuorum은 PI-Desktop을 실행하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'PI-Desktop 설치 전에',
        content: '**모든 플러그인은 무해한 부가 기능이 아니라 설치하는 프로그램으로 여기십시오.**',
        items: [
          '첫 화면에서 앞세우지 않는 점: [개인정보 처리방침](https://docs.aiuo.net/privacy-policy)과 [플러그인 안내](https://docs.aiuo.net/plugin-development)에 따르면 권한 모델은 호스트 인터페이스를 다루며, 플러그인 프로세스의 직접적인 시스템 접근은 다루지 않습니다.',
          '알려진 문제: 버전 0.24.0에서 Windows 스마트 앱 컨트롤이 서명 없는 보조 파일을 차단해 앱이 시작되지 않았다는 [미해결 사용자 보고](https://github.com/vastsa/PI-Desktop/issues/2743)가 있습니다.',
          '주의: 방침에 따르면 클립보드 권한이 있는 플러그인은 앱이 메모리에 최대 30일간 보관하는 복사 기록을 읽을 수 있습니다.',
          '대안: 플러그인이 필요 없다면 터미널 에이전트나 더 작은 클라이언트로 충분할 수 있습니다. 아래에서 비교합니다.',
          '이 페이지가 더하는 것: 격리, 서명, 키 저장, 원격 접속 정보를 한데 모았습니다.',
        ],
        note: '이 보고는 사용자의 주장이며 2026년 12월 25일 확인 당시 미해결이었습니다.',
      },
      overview: {
        id: 'what-is-pi-desktop',
        title: 'PI-Desktop이란?',
        content: [
          '**PI-Desktop은 프로젝트, 에이전트 세션, 변경 비교, 미리보기를 한 창에 모은 데스크톱 앱입니다.** [문서](https://docs.aiuo.net/)는 Electron 화면, 도구를 실행하고 허가를 묻는 Rust 코어, 그 아래의 pi 에이전트 런타임을 설명합니다. 터미널 에이전트 pi 자체와는 다릅니다.',
          '개발자는 네 가지 모드를 안내합니다. 바로 작업하는 Agent, 도구 호출을 스크립트로 묶는 PTC, 접근 방식을 먼저 검토하는 Plan, 긴 작업용 Goal입니다. 하위 에이전트와 작업 세션이 일을 나눌 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**설치 파일은 GitHub releases 페이지와 다운로드 페이지에 있습니다.**',
        ],
        columns: [
          '대상',
          '받는 곳',
        ],
        rows: [
          {
            '대상': 'Mac(Apple Silicon, Intel)',
            '받는 곳': '[.dmg 또는 .zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            '대상': 'Windows x64',
            '받는 곳': '[설치본, 포터블, .zip](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            '대상': 'Linux x64 / ARM64',
            '받는 곳': '[AppImage, .deb, .rpm](https://github.com/vastsa/PI-Desktop/releases/latest)',
          },
          {
            '대상': '다운로드 페이지',
            '받는 곳': '[aiuo.net](https://www.aiuo.net/)',
          },
          {
            '대상': '문서',
            '받는 곳': '[docs.aiuo.net](https://docs.aiuo.net/)',
          },
          {
            '대상': '개인정보 처리방침',
            '받는 곳': '[docs.aiuo.net/privacy-policy](https://docs.aiuo.net/privacy-policy)',
          },
          {
            '대상': '소스 코드',
            '받는 곳': '[github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop)',
          },
        ],
        note: 'README에 따르면 Linux 패키지는 glibc 2.35 이상이 필요하고 macOS 버전은 서명 및 공증되었습니다. 우리가 읽은 [릴리스 워크플로](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml)는 macOS 서명만 설정하는 반면, 다운로드 페이지는 세 시스템 모두 서명된 빌드라고 말합니다. PromptQuorum은 파일을 검사하지 않았습니다.',
      },
      features: {
        id: 'key-features',
        title: 'PI-Desktop의 기능',
        content: [
          '**다음 기능은 README와 문서에 근거하며, 여기서 테스트하지 않았습니다.**',
        ],
        items: [
          '**모델 선택.** 모델별로 제공업체, 컨텍스트 길이, 출력 한도, 추론 수준, 엔드포인트를 설정합니다.',
          '**권한 계층.** 민감한 작업은 허용, 확인, 거부되며, 세션별 자율 수준은 직접 정합니다.',
          '**위임.** 백그라운드 하위 에이전트와 독립 작업 세션이 병렬로 일할 수 있습니다.',
          '**플러그인과 MCP.** 확장 기능으로 패널, 도구, 테마, 서비스, MCP 서버를 더합니다.',
          '**세션 가져오기.** Claude Code, Codex, OpenCode, pi의 로컬 세션을 가져올 수 있습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**[개인정보 처리방침](https://docs.aiuo.net/privacy-policy)에 따르면 프로젝트, 세션, 설정, 로그는 내 컴퓨터에 남고, 지시와 파일은 선택한 제공업체, 플러그인, MCP 서버로 전송됩니다.** 원격 제공업체를 쓰면 프로젝트 일부와 도구 결과가 컴퓨터 밖으로 나갑니다.',
          '방침은 자격 증명을 기기 고유 키로 암호화한 로컬 파일에 보관한다고 하는 반면, README와 웹사이트는 운영체제 키체인을 언급합니다. 공식 플러그인 채널에서 내려받으면 해시 처리한 기기 식별자가 plugins.aiuo.net으로 전송됩니다.',
          '휴대폰의 LAN 접속은 기본적으로 꺼져 있고 암호화되지 않은 HTTP를 사용하므로 신뢰하는 네트워크용입니다. 공개 접속은 자체 HTTPS 프록시를 거치며, README는 그 비밀번호를 컴퓨터 접근 권한처럼 다루라고 합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트 측 설명입니다. PromptQuorum은 트래픽이나 코드를 검사하지 않았습니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '**Windows 서명.** 출처의 설명이 서로 다르며 설치 파일은 검사하지 않았습니다.',
          '**텔레메트리.** 없다는 설명을 트래픽 감시로 확인하지 않았습니다.',
          '**운영 주체.** 확인한 페이지에는 회사, 국가, 사업자 정보가 없습니다.',
          '**안정성.** 정식판과 베타가 며칠 간격으로 나오며, 여기서는 작업을 실행하지 않았습니다.',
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
            '앱': '[OpenCode](/ko/power-local-llm/opencode-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / MIT',
            '핵심 차이': '여러 제공업체를 쓰는 터미널 에이전트',
          },
          {
            '앱': '[Terax](/ko/power-local-llm/terax-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '핵심 차이': '편집기와 Git을 갖춘 터미널 환경',
          },
          {
            '앱': '[CodePilot](/ko/power-local-llm/codepilot-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '비상업 무료 / BSL',
            '핵심 차이': '메모리를 갖춘 다중 제공업체 클라이언트',
          },
        ],
        note: 'PI-Desktop의 차별점은 플러그인 플랫폼입니다. 네 제품을 나란히 테스트하지는 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Pi Desktop과 pi는 같은 것입니까?',
            a: '아닙니다. pi를 에이전트 엔진으로 쓰고 세션, 권한, 플러그인을 더한 데스크톱 앱입니다.',
          },
          {
            q: '업무에서 기밀 코드에 써도 됩니까?',
            a: '먼저 회사에 확인하십시오. 원격 제공업체는 요청 내용을 받고, 플러그인은 내 권한으로 실행됩니다.',
          },
          {
            q: 'iPhone이나 Android 앱이 있습니까?',
            a: '안내된 것은 없습니다. 선택 기능인 LAN WebUI로 휴대폰 브라우저에서 실행 중인 데스크톱 앱에 접속할 수 있습니다.',
          },
          {
            q: '베타 버전도 공개됩니까?',
            a: '예, [releases 페이지](https://github.com/vastsa/PI-Desktop/releases)에 정식판과 함께 베타가 올라옵니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'PI-Desktop은 무료 에이전트 작업 환경을 원하고 모델을 직접 고르며 도구 확장을 즐기는 개발자에게 써 볼 만합니다. 출처를 신뢰하는 플러그인만 설치하고, 필요 없으면 웹 접속을 꺼 두며, 널리 도입하기 전에 Windows 서명 문제를 확인하십시오. 명확한 공급업체나 완전히 격리된 플러그인이 필요한 팀은 당분간 다른 대안을 찾는 편이 낫습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[문서](https://docs.aiuo.net/), [개인정보 처리방침](https://docs.aiuo.net/privacy-policy), [플러그인 안내](https://docs.aiuo.net/plugin-development), 2026년 12월 25일 확인.',
          '[GitHub 저장소](https://github.com/vastsa/PI-Desktop)와 [releases](https://github.com/vastsa/PI-Desktop/releases): README, 라이선스, 버전과 날짜.',
          '[릴리스 워크플로](https://github.com/vastsa/PI-Desktop/blob/main/.github/workflows/release.yml)와 [이슈 2743](https://github.com/vastsa/PI-Desktop/issues/2743).',
          '[다운로드 페이지](https://www.aiuo.net/), 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OpenCode](/ko/power-local-llm/opencode-review) — 터미널 중심의 코딩 에이전트.',
          '[Terax](/ko/power-local-llm/terax-review) — 로컬 모델을 지원하는 터미널 작업 환경.',
          '[CodePilot](/ko/power-local-llm/codepilot-review) — 여러 제공업체를 지원하는 데스크톱 클라이언트.',
          '[Local LLM Software Directory](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
