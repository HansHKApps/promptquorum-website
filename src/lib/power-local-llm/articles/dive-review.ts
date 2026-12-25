// Dive review. Slug: dive-review
// Sources read 2026-12-25 (no hands-on testing): oaphub.ai (home, download, pricing, privacy, terms), README, releases, commits, security advisories.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://oaphub.ai/',
    nugget: {
      angle: 'security fixes not yet in the download',
      fact: 'Release 0.14.3 (2026-07-30) predates three commits of 2026-12-17 on the main branch that harden the local API, deep-link MCP installs, HTML previews and the fetch tool.',
      sourceUrl: 'https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Dive Review: Security Fixes Not Yet in the Download',
    seoTitle: 'Dive Review: Security Fixes Not Yet in the Download',
    intro: 'Dive is a free, MIT-licensed desktop app from [Open Agent Platform](https://oaphub.ai) that connects a language model, including a local one through Ollama, to MCP tools. This review is based on the project README, the GitHub releases, commits and security advisories and the OAPHub website, read on 25 December 2026; PromptQuorum has not installed or tested Dive.',
    metaDescription: 'Dive review: the 0.14.3 download predates security changes made in December. Also what the MCP desktop app does, its optional cloud plan and limits.',
    twitterDescription: 'Dive review: a free MCP desktop app. The newest download is older than the security hardening on its main branch.',
    audience: 'People who want an open-source desktop app that lets a local or cloud model use MCP tools and want to know what to check first.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dive review',
    targetKeywords: [
      'dive review',
      'dive mcp app',
      'dive ai agent',
      'openagentplatform dive',
      'mcp desktop client ollama',
      'dive ai download',
      'oaphub dive',
    ],
    current_models_mentioned: [
      'ChatGPT',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Dive is a free MCP desktop app for Windows, macOS and Linux that works with Ollama and cloud model APIs.** **Its newest release, 0.14.3 of 30 July 2026, does not include the security hardening committed on 17 December 2026.**',
    quickAnswerTop: {
      en: {
        question: 'Should you install the current Dive release?',
        answer: 'It can be installed, but read the gap first: the download is older than the latest security work in the repository.',
        bullets: [
          'Three security advisories are published for older versions, and each names a fixed version.',
          'Dive can run commands on your computer through a built-in Bash tool.',
          'A cloud service, OAPHub, is optional.',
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
        label: 'Before You Install Dive',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Dive?',
        anchor: 'what-is-dive',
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
        label: 'Limits and Open Points',
        anchor: 'limits',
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
            text: 'Dive is an open-source desktop program that lets an AI model call tools through the Model Context Protocol.',
          },
          {
            type: 'plain-terms',
            text: 'You pick a model, switch on tools such as web fetch or file access, and the model can then act on your computer, not only answer.',
          },
        ],
        items: [
          'Price: the app is free under the MIT License; OAPHub offers a free Base plan and a Pro plan at $20 per month.',
          'Models: ChatGPT, Anthropic, Ollama and OpenAI-compatible endpoints, per the README.',
          'Setup: on macOS and Linux you install Python and Node.js yourself.',
          'Maker: Open Agent Platform; its terms name the law of Taiwan.',
          'Activity: newest commits on the main branch are dated 17 December 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or security-tested Dive. Statements about its behaviour come from the project itself.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Dive',
        content: '**Check the release date against the commit history before you give Dive access to your files.**',
        items: [
          'What the download page does not say: three commits of 17 December 2026 [sit on the main branch after release 0.14.3](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main). Per their messages they require a per-launch token for the local API, ask for confirmation on every deep-link MCP install, sandbox HTML previews, block private addresses in the fetch tool and update dependencies.',
          'History: the project has published [three security advisories](https://github.com/OpenAgentPlatform/Dive/security/advisories), two rated critical and one high, covering remote code execution in versions up to 0.12.6. Each lists a fixed version.',
          'Be careful: the built-in tools include file read and write and command execution, so only connect MCP servers you trust.',
          'Alternatives: [5ire](/power-local-llm/5ire-review), [Jan](/power-local-llm/jan-review) or [DeepChat](/power-local-llm/deepchat-review).',
          'What this page adds: the release-versus-commit gap, the setup steps per system and the plan prices in one place.',
        ],
        note: 'Checked on 25 December 2026. A newer release may include these changes, so look at the Releases page first.',
      },
      overview: {
        id: 'what-is-dive',
        title: 'What Is Dive?',
        content: [
          '**Dive is what the Model Context Protocol calls a host: a chat window that hands tools to a model.** The README lists tool switches per MCP server, custom instructions, several API keys, chat history search, skills and slash commands.',
          'OAPHub is the same group’s hosted service for MCP tools and models. The README says it is additive and that local MCP and model settings keep working.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Installers for version 0.14.3 are on the OAPHub download page and on GitHub.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'macOS',
            Details: '.dmg for Apple Silicon and Intel; install Python and Node.js yourself',
          },
          {
            Option: 'Windows',
            Details: '.exe; the README recommends the smaller Tauri installer',
          },
          {
            Option: 'Linux',
            Details: 'AppImage, deb or rpm; install Python and Node.js yourself',
          },
          {
            Option: 'Website',
            Details: '[oaphub.ai](https://oaphub.ai)',
          },
          {
            Option: 'Download',
            Details: '[Releases](https://github.com/OpenAgentPlatform/Dive/releases/latest)',
          },
          {
            Option: 'Privacy policy',
            Details: '[oaphub.ai/privacy](https://oaphub.ai/privacy)',
          },
          {
            Option: 'Source code',
            Details: '[OpenAgentPlatform/Dive](https://github.com/OpenAgentPlatform/Dive)',
          },
        ],
        note: 'Version reviewed: 0.14.3, released 30 July 2026. Last upstream update: 17 December 2026 (commits on the main branch), so no stale-project warning applies.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**The README lists these features; none has been tested here.**',
        ],
        items: [
          '**MCP over stdio and SSE** with the option to enable or disable single tools.',
          '**Built-in tools** for web fetch, file management and Bash commands.',
          '**Server installer agent** that helps add and configure MCP servers.',
          '**Two builds:** an Electron version and a smaller Tauri version; the README marks Tauri for macOS as coming soon.',
          '**Updates:** the app checks for and installs new releases by itself.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**What stays local depends on your choices.** With Ollama the model runs on your own hardware. With a cloud model, your prompts go to that provider, and an MCP tool can send data wherever that tool connects.',
          'The [OAPHub privacy policy](https://oaphub.ai/privacy), dated 17 June 2025, says it applies to the platform and the Dive application. It names account data, IP address, device information and usage data, and says personal information is not sold.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limits and Open Points',
        items: [
          '**Not tested:** tool reliability, speed and the protections described in the December commits.',
          '**MCP sign-in:** the README calls MCP server authentication unstable.',
          '**Linux:** some Ubuntu and Debian setups need the `--no-sandbox` parameter or a system sandbox change, per the README. Weigh that before using it.',
          '**Cloud price:** OAPHub lists Pro at $20 per month or $192 per year.',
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
            App: '[5ire](/power-local-llm/5ire-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache 2.0 (modified)',
            'Key difference': 'An MCP client with a local knowledge base',
          },
          {
            App: '[Jan](/power-local-llm/jan-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache 2.0 (variant)',
            'Key difference': 'A privacy-focused local chat app',
          },
          {
            App: '[DeepChat](/power-local-llm/deepchat-review)',
            Platforms: 'Windows, Mac, Linux',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'A desktop chat client for several model providers',
          },
        ],
        note: 'Check current license, platforms and release date on each project page; none of these was compared by testing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need an OAPHub account to use Dive?',
            a: 'No. The pricing page says you can deploy other MCP servers in Dive and add your own model APIs.',
          },
          {
            q: 'Is there a Tauri build of Dive for Mac?',
            a: 'Not yet. The README marks it as coming soon; the Mac download is the Electron version.',
          },
          {
            q: 'Which languages does the interface support?',
            a: 'The README says more than 24, including English, German, French, Japanese, Korean and Chinese.',
          },
          {
            q: 'Where can security problems be checked?',
            a: 'The advisories page of the GitHub repository lists published issues and the versions that fix them.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Dive is a capable-looking open-source MCP host with installers for three systems. Because it can run commands and write files, wait for or check for a release newer than 0.14.3 before using it with sensitive data.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dive README](https://github.com/OpenAgentPlatform/Dive) — features, setup and platforms, read 25 December 2026.',
          '[Dive: main vs 0.14.3](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main) — commits after release 0.14.3, read 25 December 2026.',
          '[Dive security advisories](https://github.com/OpenAgentPlatform/Dive/security/advisories) — published advisories and fixed versions.',
          '[OAPHub](https://oaphub.ai) — download, pricing and terms pages, read 25 December 2026.',
          '[OAPHub privacy policy](https://oaphub.ai/privacy) — last updated 17 June 2025.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[5ire](/power-local-llm/5ire-review) — an MCP client with a local knowledge base.',
          '[Jan](/power-local-llm/jan-review) — a local-first chat app.',
          '[DeepChat](/power-local-llm/deepchat-review) — a desktop client for many model providers.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Dive Review: Security Fixes Not Yet in the Download',
      description: 'Dive review: the 0.14.3 download predates security changes made in December. Also what the MCP desktop app does, its optional cloud plan and limits.',
      url: 'https://www.promptquorum.com/power-local-llm/dive-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      audience: {
        '@type': 'Audience',
        audienceType: 'People evaluating an MCP desktop client',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Dive',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'Open Agent Platform',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/dive-review',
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
          name: 'Dive Review',
          item: 'https://www.promptquorum.com/power-local-llm/dive-review',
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
    title: 'Dive im Review: Sicherheitsfixes fehlen noch im Download',
    seoTitle: 'Dive-Review: Sicherheitsfixes fehlen noch im Download',
    intro: 'Dive ist eine kostenlose Desktop-App unter MIT-Lizenz von [Open Agent Platform](https://oaphub.ai), die ein Sprachmodell, auch ein lokales über Ollama, mit MCP-Werkzeugen verbindet. Grundlage dieses Reviews sind die README, die GitHub-Releases, Commits und Sicherheitshinweise sowie die Website OAPHub, gelesen am 25. Dezember 2026; PromptQuorum hat Dive weder installiert noch getestet.',
    metaDescription: 'Dive-Review: Der Download 0.14.3 ist älter als die Sicherheitsänderungen vom Dezember. Dazu Funktionen der MCP-App, optionaler Cloud-Tarif und Grenzen.',
    twitterDescription: 'Dive-Review: kostenlose MCP-Desktop-App. Der neueste Download ist älter als die Sicherheitsänderungen im Hauptzweig.',
    audience: 'Für alle, die ein lokales oder Cloud-Modell mit MCP-Werkzeugen nutzen wollen und wissen möchten, was vorher zu prüfen ist.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dive review',
    targetKeywords: [
      'dive review',
      'dive mcp app',
      'dive ki agent',
      'openagentplatform dive',
      'mcp desktop client ollama',
      'dive download',
      'oaphub dive',
    ],
    current_models_mentioned: [
      'ChatGPT',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Dive ist eine kostenlose MCP-Desktop-App für Windows, macOS und Linux, die mit Ollama und Cloud-APIs arbeitet.** **Das neueste Release 0.14.3 vom 30. Juli 2026 enthält die am 17. Dezember 2026 eingespielten Sicherheitsverschärfungen nicht.**',
    quickAnswerTop: {
      de: {
        question: 'Sollte man das aktuelle Dive-Release installieren?',
        answer: 'Das ist möglich, doch der Download ist älter als die letzte Sicherheitsarbeit im Repository.',
        bullets: [
          'Für ältere Versionen sind drei Sicherheitshinweise veröffentlicht, jeweils mit korrigierter Version.',
          'Über ein eingebautes Bash-Werkzeug kann Dive Befehle auf Ihrem Rechner ausführen.',
          'Der Cloud-Dienst OAPHub ist optional.',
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
        label: 'Vor der Installation von Dive',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Dive?',
        anchor: 'what-is-dive',
      },
      {
        label: 'Download',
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
        label: 'Grenzen und offene Punkte',
        anchor: 'limits',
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
            text: 'Dive ist ein quelloffenes Desktop-Programm, mit dem ein KI-Modell über das Model Context Protocol Werkzeuge aufruft.',
          },
          {
            type: 'plain-terms',
            text: 'Sie wählen ein Modell, schalten Werkzeuge wie Webabruf oder Dateizugriff ein, und das Modell kann dann auf Ihrem Rechner handeln, nicht nur antworten.',
          },
        ],
        items: [
          'Preis: Die App ist unter der MIT-Lizenz kostenlos; OAPHub bietet einen kostenlosen Base-Tarif und einen Pro-Tarif für $20 pro Monat.',
          'Modelle: laut README ChatGPT, Anthropic, Ollama und OpenAI-kompatible Endpunkte.',
          'Einrichtung: Unter macOS und Linux installieren Sie Python und Node.js selbst.',
          'Anbieter: Open Agent Platform; die Nutzungsbedingungen nennen das Recht Taiwans.',
          'Aktivität: Die neuesten Commits im Hauptzweig stammen vom 17. Dezember 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Dive weder installiert noch ausgeführt oder auf Sicherheit geprüft. Angaben zum Verhalten stammen vom Projekt selbst.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Dive',
        content: '**Vergleichen Sie das Release-Datum mit der Commit-Historie, bevor Sie Dive Zugriff auf Ihre Dateien geben.**',
        items: [
          'Was die Download-Seite nicht sagt: Drei Commits vom 17. Dezember 2026 [liegen im Hauptzweig hinter Release 0.14.3](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main). Laut ihren Beschreibungen verlangen sie ein Token pro Start für die lokale API, fragen bei jeder MCP-Installation per Deep Link nach, isolieren HTML-Vorschauen, sperren private Adressen im Abrufwerkzeug und aktualisieren Abhängigkeiten.',
          'Vorgeschichte: Das Projekt hat [drei Sicherheitshinweise](https://github.com/OpenAgentPlatform/Dive/security/advisories) veröffentlicht, zwei als kritisch und einen als hoch eingestuft, zu Codeausführung aus der Ferne in Versionen bis 0.12.6. Jeder nennt eine korrigierte Version.',
          'Vorsicht: Zu den eingebauten Werkzeugen gehören Lesen und Schreiben von Dateien und das Ausführen von Befehlen. Verbinden Sie nur MCP-Server, denen Sie vertrauen.',
          'Alternativen: [5ire](/de/power-local-llm/5ire-review), [Jan](/de/power-local-llm/jan-review) oder [DeepChat](/de/power-local-llm/deepchat-review).',
          'Was diese Seite ergänzt: die Lücke zwischen Release und Commits, die Schritte je System und die Tarifpreise an einer Stelle.',
        ],
        note: 'Geprüft am 25. Dezember 2026. Ein neueres Release kann die Änderungen enthalten, sehen Sie daher zuerst auf der Release-Seite nach.',
      },
      overview: {
        id: 'what-is-dive',
        title: 'Was ist Dive?',
        content: [
          '**Dive ist im Sinne des Model Context Protocol ein Host: ein Chatfenster, das einem Modell Werkzeuge gibt.** Die README nennt Schalter je MCP-Werkzeug, eigene Anweisungen, mehrere API-Schlüssel, Suche im Verlauf, Skills und Slash-Befehle.',
          'OAPHub ist der gehostete Dienst derselben Gruppe für MCP-Werkzeuge und Modelle. Laut README ist er eine Ergänzung; lokale MCP- und Modelleinstellungen funktionieren weiter.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download',
        content: [
          '**Installer für Version 0.14.3 gibt es auf der Download-Seite von OAPHub und auf GitHub.**',
        ],
        columns: [
          'Option',
          'Angaben',
        ],
        rows: [
          {
            Option: 'macOS',
            Angaben: '.dmg für Apple Silicon und Intel; Python und Node.js selbst installieren',
          },
          {
            Option: 'Windows',
            Angaben: '.exe; die README empfiehlt den kleineren Tauri-Installer',
          },
          {
            Option: 'Linux',
            Angaben: 'AppImage, deb oder rpm; Python und Node.js selbst installieren',
          },
          {
            Option: 'Website',
            Angaben: '[oaphub.ai](https://oaphub.ai)',
          },
          {
            Option: 'Download',
            Angaben: '[Releases](https://github.com/OpenAgentPlatform/Dive/releases/latest)',
          },
          {
            Option: 'Datenschutzerklärung',
            Angaben: '[oaphub.ai/privacy](https://oaphub.ai/privacy)',
          },
          {
            Option: 'Quellcode',
            Angaben: '[OpenAgentPlatform/Dive](https://github.com/OpenAgentPlatform/Dive)',
          },
        ],
        note: 'Geprüfte Version: 0.14.3, veröffentlicht am 30. Juli 2026. Letzte Aktualisierung: 17. Dezember 2026 (Commits im Hauptzweig), daher kein Hinweis auf ein ruhendes Projekt. Preise in US-Dollar; die Preise in Deutschland können abweichen.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Diese Funktionen nennt die README; keine wurde hier getestet.**',
        ],
        items: [
          '**MCP über stdio und SSE**, einzelne Werkzeuge lassen sich ein- und ausschalten.',
          '**Eingebaute Werkzeuge** für Webabruf, Dateiverwaltung und Bash-Befehle.',
          '**Installationsagent**, der beim Hinzufügen und Konfigurieren von MCP-Servern hilft.',
          '**Zwei Varianten:** eine Electron-Version und eine kleinere Tauri-Version; Tauri für macOS ist laut README noch angekündigt.',
          '**Updates:** Die App sucht und installiert neue Releases selbst.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Was lokal bleibt, hängt von Ihrer Auswahl ab.** Mit Ollama läuft das Modell auf eigener Hardware. Bei einem Cloud-Modell gehen Ihre Eingaben an den Anbieter, und ein MCP-Werkzeug kann Daten dorthin senden, wohin es sich verbindet.',
          'Die [Datenschutzerklärung von OAPHub](https://oaphub.ai/privacy) vom 17. Juni 2025 gilt laut eigener Angabe für die Plattform und die Anwendung Dive. Sie nennt Kontodaten, IP-Adresse, Geräteinformationen und Nutzungsdaten und erklärt, dass personenbezogene Daten nicht verkauft werden.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Grenzen und offene Punkte',
        items: [
          '**Nicht getestet:** Zuverlässigkeit der Werkzeuge, Tempo und die in den Dezember-Commits beschriebenen Schutzmaßnahmen.',
          '**MCP-Anmeldung:** Die README bezeichnet die Authentifizierung für MCP-Server als instabil.',
          '**Linux:** Manche Ubuntu- und Debian-Systeme brauchen laut README den Parameter `--no-sandbox` oder eine Änderung der System-Sandbox. Wägen Sie das vorher ab.',
          '**Cloud-Preis:** OAPHub nennt Pro für $20 pro Monat oder $192 pro Jahr.',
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
            App: '[5ire](/de/power-local-llm/5ire-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0 (modified)',
            'Wichtigster Unterschied': 'Ein MCP-Client mit lokaler Wissensbasis',
          },
          {
            App: '[Jan](/de/power-local-llm/jan-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0 (variant)',
            'Wichtigster Unterschied': 'Eine lokale Chat-App mit Fokus auf Datenschutz',
          },
          {
            App: '[DeepChat](/de/power-local-llm/deepchat-review)',
            Plattformen: 'Windows, Mac, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            'Wichtigster Unterschied': 'Ein Desktop-Chat-Client für mehrere Modellanbieter',
          },
        ],
        note: 'Prüfen Sie Lizenz, Plattformen und Release-Datum auf der jeweiligen Projektseite; ein Test im Vergleich fand nicht statt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Brauche ich für Dive ein OAPHub-Konto?',
            a: 'Nein. Laut Preisseite können Sie in Dive andere MCP-Server einsetzen und eigene Modell-APIs hinzufügen.',
          },
          {
            q: 'Gibt es eine Tauri-Version von Dive für den Mac?',
            a: 'Noch nicht. Die README kündigt sie an; der Mac-Download ist die Electron-Version.',
          },
          {
            q: 'Welche Sprachen unterstützt die Oberfläche?',
            a: 'Laut README mehr als 24, darunter Deutsch, Englisch, Französisch, Japanisch, Koreanisch und Chinesisch.',
          },
          {
            q: 'Wo kann man Sicherheitsprobleme nachsehen?',
            a: 'Die Seite mit den Sicherheitshinweisen im GitHub-Repository listet veröffentlichte Probleme und korrigierende Versionen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Dive ist ein quelloffener MCP-Host mit breitem Funktionsumfang und Installern für drei Systeme. Weil die App Befehle ausführen und Dateien schreiben kann, sollten Sie vor dem Einsatz mit sensiblen Daten prüfen, ob es ein Release nach 0.14.3 gibt.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Dive README](https://github.com/OpenAgentPlatform/Dive) — Funktionen, Einrichtung und Plattformen, gelesen am 25. Dezember 2026.',
          '[Dive: main vs 0.14.3](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main) — Commits nach Release 0.14.3, gelesen am 25. Dezember 2026.',
          '[Dive security advisories](https://github.com/OpenAgentPlatform/Dive/security/advisories) — veröffentlichte Hinweise und korrigierte Versionen.',
          '[OAPHub](https://oaphub.ai) — Download-, Preis- und Bedingungsseiten, gelesen am 25. Dezember 2026.',
          '[OAPHub privacy policy](https://oaphub.ai/privacy) — Stand 17. Juni 2025.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[5ire](/de/power-local-llm/5ire-review) — MCP-Client mit lokaler Wissensbasis.',
          '[Jan](/de/power-local-llm/jan-review) — lokale Chat-App.',
          '[DeepChat](/de/power-local-llm/deepchat-review) — Desktop-Client für viele Modellanbieter.',
          '[Verzeichnis für lokale LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    title: 'Review de Dive: la descarga aún no trae las mejoras',
    seoTitle: 'Review de Dive: la descarga no trae las últimas mejoras',
    intro: 'Dive es una app de escritorio gratuita con licencia MIT de [Open Agent Platform](https://oaphub.ai) que conecta un modelo de lenguaje, también uno local mediante Ollama, con herramientas MCP. Esta review se basa en el README, las versiones, commits y avisos de seguridad de GitHub y la web OAPHub, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Dive.',
    metaDescription: 'Review de Dive: la descarga 0.14.3 es anterior a los cambios de seguridad de diciembre. Qué hace esta app MCP, su plan en la nube opcional y sus límites.',
    twitterDescription: 'Review de Dive: app de escritorio MCP gratuita. La descarga más reciente es anterior a las mejoras de seguridad.',
    audience: 'Para quien quiere usar herramientas MCP con un modelo local o en la nube y saber qué revisar antes.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dive review',
    targetKeywords: [
      'dive review',
      'app mcp dive',
      'agente de ia dive',
      'openagentplatform dive',
      'cliente mcp escritorio ollama',
      'descargar dive',
      'oaphub dive',
    ],
    current_models_mentioned: [
      'ChatGPT',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Dive es una app MCP de escritorio gratuita para Windows, macOS y Linux que funciona con Ollama y APIs en la nube.** **Su versión más reciente, la 0.14.3 del 30 de julio de 2026, no incluye el refuerzo de seguridad enviado el 17 de diciembre de 2026.**',
    quickAnswerTop: {
      es: {
        question: '¿Conviene instalar la versión actual de Dive?',
        answer: 'Puedes instalarla, pero la descarga es anterior al último trabajo de seguridad del repositorio.',
        bullets: [
          'Hay tres avisos de seguridad publicados para versiones antiguas, cada uno con una versión corregida.',
          'Dive puede ejecutar comandos en tu equipo con una herramienta Bash integrada.',
          'El servicio en la nube OAPHub es opcional.',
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
        label: 'Antes de instalar Dive',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Dive?',
        anchor: 'what-is-dive',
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
        label: 'Límites y puntos abiertos',
        anchor: 'limits',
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
            text: 'Dive es un programa de escritorio de código abierto que permite a un modelo de IA usar herramientas mediante Model Context Protocol.',
          },
          {
            type: 'plain-terms',
            text: 'Eliges un modelo, activas herramientas como la consulta web o el acceso a archivos y el modelo puede actuar en tu equipo, no solo responder.',
          },
        ],
        items: [
          'Precio: la app es gratuita con licencia MIT; OAPHub ofrece un plan Base gratuito y un plan Pro de $20 al mes.',
          'Modelos: ChatGPT, Anthropic, Ollama y endpoints compatibles con OpenAI, según el README.',
          'Instalación: en macOS y Linux instalas tú Python y Node.js.',
          'Responsable: Open Agent Platform; sus condiciones citan la ley de Taiwán.',
          'Actividad: los commits más recientes de la rama principal son del 17 de diciembre de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni auditado Dive. Lo que se dice sobre su comportamiento procede del propio proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Dive',
        content: '**Compara la fecha de la versión con el historial de commits antes de dar a Dive acceso a tus archivos.**',
        items: [
          'Lo que la página de descarga no dice: tres commits del 17 de diciembre de 2026 [están en la rama principal después de la versión 0.14.3](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main). Según sus mensajes, exigen un token por arranque para la API local, piden confirmación en cada instalación MCP por enlace profundo, aíslan las vistas previas HTML, bloquean direcciones privadas en la herramienta de consulta y actualizan dependencias.',
          'Historial: el proyecto ha publicado [tres avisos de seguridad](https://github.com/OpenAgentPlatform/Dive/security/advisories), dos críticos y uno alto, sobre ejecución remota de código en versiones hasta la 0.12.6. Cada uno indica una versión corregida.',
          'Precaución: las herramientas integradas leen y escriben archivos y ejecutan comandos. Conecta solo servidores MCP en los que confíes.',
          'Alternativas: [5ire](/es/power-local-llm/5ire-review), [Jan](/es/power-local-llm/jan-review) o [DeepChat](/es/power-local-llm/deepchat-review).',
          'Lo que añade esta página: la distancia entre versión y commits, los pasos por sistema y los precios de los planes juntos.',
        ],
        note: 'Comprobado el 25 de diciembre de 2026. Una versión más nueva puede incluir los cambios, así que mira primero la página de versiones.',
      },
      overview: {
        id: 'what-is-dive',
        title: '¿Qué es Dive?',
        content: [
          '**Dive es un host de Model Context Protocol: una ventana de chat que entrega herramientas a un modelo.** El README cita interruptores por herramienta MCP, instrucciones propias, varias claves API, búsqueda en el historial, skills y comandos con barra.',
          'OAPHub es el servicio alojado del mismo grupo para herramientas y modelos MCP. Según el README, es un complemento y la configuración local sigue funcionando.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Los instaladores de la versión 0.14.3 están en la página de descarga de OAPHub y en GitHub.**',
        ],
        columns: [
          'Opción',
          'Detalles',
        ],
        rows: [
          {
            'Opción': 'macOS',
            Detalles: '.dmg para Apple Silicon e Intel; instalas tú Python y Node.js',
          },
          {
            'Opción': 'Windows',
            Detalles: '.exe; el README recomienda el instalador Tauri, más pequeño',
          },
          {
            'Opción': 'Linux',
            Detalles: 'AppImage, deb o rpm; instalas tú Python y Node.js',
          },
          {
            'Opción': 'Sitio web',
            Detalles: '[oaphub.ai](https://oaphub.ai)',
          },
          {
            'Opción': 'Descarga',
            Detalles: '[Releases](https://github.com/OpenAgentPlatform/Dive/releases/latest)',
          },
          {
            'Opción': 'Política de privacidad',
            Detalles: '[oaphub.ai/privacy](https://oaphub.ai/privacy)',
          },
          {
            'Opción': 'Código fuente',
            Detalles: '[OpenAgentPlatform/Dive](https://github.com/OpenAgentPlatform/Dive)',
          },
        ],
        note: 'Versión revisada: 0.14.3, publicada el 30 de julio de 2026. Última actualización: 17 de diciembre de 2026 (commits en la rama principal), por lo que no hay aviso de proyecto parado. Los precios en tu país pueden variar según impuestos locales.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**El README enumera estas funciones; ninguna se ha probado aquí.**',
        ],
        items: [
          '**MCP por stdio y SSE**, con la opción de activar o desactivar herramientas sueltas.',
          '**Herramientas integradas** de consulta web, gestión de archivos y comandos Bash.',
          '**Agente instalador** que ayuda a añadir y configurar servidores MCP.',
          '**Dos variantes:** una Electron y otra Tauri más pequeña; el README anuncia Tauri para macOS como pendiente.',
          '**Actualizaciones:** la app busca e instala las nuevas versiones.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Lo que se queda en tu equipo depende de tus elecciones.** Con Ollama el modelo corre en tu hardware. Con un modelo en la nube, tus mensajes van a ese proveedor, y una herramienta MCP puede enviar datos a donde se conecte.',
          'La [política de privacidad de OAPHub](https://oaphub.ai/privacy), del 17 de junio de 2025, dice aplicarse a la plataforma y a la aplicación Dive. Menciona datos de cuenta, dirección IP, información del dispositivo y de uso, y afirma que no vende datos personales.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Límites y puntos abiertos',
        items: [
          '**Sin probar:** fiabilidad de las herramientas, velocidad y las protecciones descritas en los commits de diciembre.',
          '**Inicio de sesión MCP:** el README califica de inestable la autenticación de servidores MCP.',
          '**Linux:** según el README, algunos Ubuntu y Debian necesitan el parámetro `--no-sandbox` o cambiar la sandbox del sistema. Valóralo antes.',
          '**Precio en la nube:** OAPHub indica Pro a $20 al mes o $192 al año.',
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
            App: '[5ire](/es/power-local-llm/5ire-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0 (modified)',
            'Diferencia principal': 'Un cliente MCP con base de conocimiento local',
          },
          {
            App: '[Jan](/es/power-local-llm/jan-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0 (variant)',
            'Diferencia principal': 'Una app de chat local centrada en la privacidad',
          },
          {
            App: '[DeepChat](/es/power-local-llm/deepchat-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia principal': 'Un cliente de chat de escritorio para varios proveedores',
          },
        ],
        note: 'Revisa licencia, plataformas y fecha de versión en cada proyecto; no se han comparado mediante pruebas.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito una cuenta de OAPHub para usar Dive?',
            a: 'No. La página de precios dice que puedes usar otros servidores MCP en Dive y añadir tus propias APIs de modelos.',
          },
          {
            q: '¿Hay una versión Tauri de Dive para Mac?',
            a: 'Todavía no. El README la anuncia; la descarga para Mac es la versión Electron.',
          },
          {
            q: '¿Qué idiomas admite la interfaz?',
            a: 'Según el README, más de 24, entre ellos español, inglés, alemán, japonés, coreano y chino.',
          },
          {
            q: '¿Dónde se consultan los problemas de seguridad?',
            a: 'La página de avisos del repositorio en GitHub lista los problemas publicados y las versiones que los corrigen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Dive es un host MCP de código abierto con muchas funciones e instaladores para tres sistemas. Como puede ejecutar comandos y escribir archivos, comprueba si hay una versión posterior a la 0.14.3 antes de usarlo con datos sensibles.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Dive README](https://github.com/OpenAgentPlatform/Dive) — funciones, instalación y plataformas, leído el 25 de diciembre de 2026.',
          '[Dive: main vs 0.14.3](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main) — commits posteriores a la versión 0.14.3, leídos el 25 de diciembre de 2026.',
          '[Dive security advisories](https://github.com/OpenAgentPlatform/Dive/security/advisories) — avisos publicados y versiones corregidas.',
          '[OAPHub](https://oaphub.ai) — páginas de descarga, precios y condiciones, leídas el 25 de diciembre de 2026.',
          '[OAPHub privacy policy](https://oaphub.ai/privacy) — actualizada el 17 de junio de 2025.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[5ire](/es/power-local-llm/5ire-review) — cliente MCP con base de conocimiento local.',
          '[Jan](/es/power-local-llm/jan-review) — app de chat local.',
          '[DeepChat](/es/power-local-llm/deepchat-review) — cliente de escritorio para muchos proveedores.',
          '[Directorio de software para LLM locales](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Review Dive : le téléchargement n’a pas les correctifs',
    seoTitle: 'Review Dive : des correctifs absents du téléchargement',
    intro: 'Dive est une application de bureau gratuite sous licence MIT d’[Open Agent Platform](https://oaphub.ai) qui relie un modèle de langage, y compris local via Ollama, à des outils MCP. Cette review s’appuie sur le README, les versions, commits et avis de sécurité GitHub et le site OAPHub, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Dive.',
    metaDescription: 'Review Dive : la version 0.14.3 précède les changements de sécurité de décembre. Ce que fait cette application MCP, son offre cloud et ses limites.',
    twitterDescription: 'Review Dive : application MCP gratuite. Le dernier téléchargement est antérieur aux renforcements de sécurité du dépôt.',
    audience: 'Pour qui veut utiliser des outils MCP avec un modèle local ou cloud et savoir quoi vérifier avant.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dive review',
    targetKeywords: [
      'dive review',
      'application mcp dive',
      'agent ia dive',
      'openagentplatform dive',
      'client mcp bureau ollama',
      'télécharger dive',
      'oaphub dive',
    ],
    current_models_mentioned: [
      'ChatGPT',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Dive est une application MCP de bureau gratuite pour Windows, macOS et Linux, compatible avec Ollama et des API cloud.** **Sa dernière version, 0.14.3 du 30 juillet 2026, n’inclut pas le renforcement de sécurité ajouté le 17 décembre 2026.**',
    quickAnswerTop: {
      fr: {
        question: 'Faut-il installer la version actuelle de Dive ?',
        answer: 'C’est possible, mais le téléchargement est antérieur aux derniers travaux de sécurité du dépôt.',
        bullets: [
          'Trois avis de sécurité concernent d’anciennes versions, chacun avec une version corrigée.',
          'Dive peut exécuter des commandes sur votre ordinateur grâce à un outil Bash intégré.',
          'Le service cloud OAPHub est facultatif.',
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
        label: 'Avant d’installer Dive',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Dive ?',
        anchor: 'what-is-dive',
      },
      {
        label: 'Téléchargement',
        anchor: 'get-it',
      },
      {
        label: 'Ce que fait l’application',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Limites et points ouverts',
        anchor: 'limits',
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
            text: 'Dive est un logiciel de bureau open source qui permet à un modèle d’IA d’appeler des outils via le Model Context Protocol.',
          },
          {
            type: 'plain-terms',
            text: 'Vous choisissez un modèle, activez des outils comme la lecture web ou l’accès aux fichiers, et le modèle peut agir sur votre ordinateur, pas seulement répondre.',
          },
        ],
        items: [
          'Prix : l’application est gratuite sous licence MIT ; OAPHub propose une formule Base gratuite et une formule Pro à $20 par mois.',
          'Modèles : ChatGPT, Anthropic, Ollama et points d’accès compatibles OpenAI, selon le README.',
          'Installation : sur macOS et Linux, vous installez vous-même Python et Node.js.',
          'Éditeur : Open Agent Platform ; ses conditions désignent le droit de Taïwan.',
          'Activité : les derniers commits de la branche principale datent du 17 décembre 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni audité Dive. Les descriptions de son comportement viennent du projet lui-même.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Dive',
        content: '**Comparez la date de la version à l’historique des commits avant de donner à Dive l’accès à vos fichiers.**',
        items: [
          'Ce que la page de téléchargement ne dit pas : trois commits du 17 décembre 2026 [se trouvent sur la branche principale après la version 0.14.3](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main). D’après leurs messages, ils exigent un jeton par lancement pour l’API locale, demandent confirmation à chaque installation MCP par lien profond, isolent les aperçus HTML, bloquent les adresses privées dans l’outil de récupération et mettent à jour des dépendances.',
          'Historique : le projet a publié [trois avis de sécurité](https://github.com/OpenAgentPlatform/Dive/security/advisories), deux critiques et un élevé, sur l’exécution de code à distance dans des versions jusqu’à 0.12.6. Chacun indique une version corrigée.',
          'Prudence : les outils intégrés lisent et écrivent des fichiers et exécutent des commandes. Ne branchez que des serveurs MCP de confiance.',
          'Alternatives : [5ire](/fr/power-local-llm/5ire-review), [Jan](/fr/power-local-llm/jan-review) ou [DeepChat](/fr/power-local-llm/deepchat-review).',
          'Ce que cette page ajoute : l’écart entre version et commits, les étapes par système et les tarifs réunis.',
        ],
        note: 'Vérifié le 25 décembre 2026. Une version plus récente peut contenir ces changements : consultez d’abord la page des versions.',
      },
      overview: {
        id: 'what-is-dive',
        title: 'Qu’est-ce que Dive ?',
        content: [
          '**Dive est un hôte au sens du Model Context Protocol : une fenêtre de discussion qui confie des outils à un modèle.** Le README cite des interrupteurs par outil MCP, des instructions personnalisées, plusieurs clés API, la recherche dans l’historique, des skills et des commandes slash.',
          'OAPHub est le service hébergé du même groupe pour les outils et modèles MCP. Selon le README, il s’ajoute aux réglages locaux, qui continuent de fonctionner.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement',
        content: [
          '**Les installateurs de la version 0.14.3 sont sur la page de téléchargement d’OAPHub et sur GitHub.**',
        ],
        columns: [
          'Option',
          'Détails',
        ],
        rows: [
          {
            Option: 'macOS',
            'Détails': '.dmg pour Apple Silicon et Intel ; Python et Node.js à installer vous-même',
          },
          {
            Option: 'Windows',
            'Détails': '.exe ; le README recommande l’installateur Tauri, plus léger',
          },
          {
            Option: 'Linux',
            'Détails': 'AppImage, deb ou rpm ; Python et Node.js à installer vous-même',
          },
          {
            Option: 'Site web',
            'Détails': '[oaphub.ai](https://oaphub.ai)',
          },
          {
            Option: 'Téléchargement',
            'Détails': '[Releases](https://github.com/OpenAgentPlatform/Dive/releases/latest)',
          },
          {
            Option: 'Politique de confidentialité',
            'Détails': '[oaphub.ai/privacy](https://oaphub.ai/privacy)',
          },
          {
            Option: 'Code source',
            'Détails': '[OpenAgentPlatform/Dive](https://github.com/OpenAgentPlatform/Dive)',
          },
        ],
        note: 'Version examinée : 0.14.3, publiée le 30 juillet 2026. Dernière mise à jour : 17 décembre 2026 (commits sur la branche principale), donc pas d’alerte de projet à l’arrêt. Prix en dollars US ; les prix en France peuvent varier.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que fait l’application',
        content: [
          '**Le README annonce ces fonctions ; aucune n’a été testée ici.**',
        ],
        items: [
          '**MCP via stdio et SSE**, avec activation outil par outil.',
          '**Outils intégrés** de récupération web, de gestion de fichiers et de commandes Bash.',
          '**Agent d’installation** qui aide à ajouter et configurer des serveurs MCP.',
          '**Deux variantes :** Electron et une version Tauri plus légère ; Tauri pour macOS est annoncée dans le README.',
          '**Mises à jour :** l’application recherche et installe les nouvelles versions.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Ce qui reste local dépend de vos choix.** Avec Ollama, le modèle tourne sur votre matériel. Avec un modèle cloud, vos messages partent chez ce fournisseur, et un outil MCP peut envoyer des données là où il se connecte.',
          'La [politique de confidentialité d’OAPHub](https://oaphub.ai/privacy) du 17 juin 2025 dit s’appliquer à la plateforme et à l’application Dive. Elle cite les données de compte, l’adresse IP, les informations d’appareil et d’usage, et indique ne pas vendre les données personnelles.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites et points ouverts',
        items: [
          '**Non testé :** fiabilité des outils, vitesse et protections décrites dans les commits de décembre.',
          '**Connexion MCP :** le README qualifie l’authentification des serveurs MCP d’instable.',
          '**Linux :** selon le README, certains Ubuntu et Debian exigent le paramètre `--no-sandbox` ou un changement de sandbox système. Pesez ce point.',
          '**Prix cloud :** OAPHub affiche Pro à $20 par mois ou $192 par an.',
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
            Application: '[5ire](/fr/power-local-llm/5ire-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0 (modified)',
            'Différence principale': 'Un client MCP avec base de connaissances locale',
          },
          {
            Application: '[Jan](/fr/power-local-llm/jan-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0 (variant)',
            'Différence principale': 'Une application de chat locale axée sur la confidentialité',
          },
          {
            Application: '[DeepChat](/fr/power-local-llm/deepchat-review)',
            Plateformes: 'Windows, Mac, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence principale': 'Un client de bureau pour plusieurs fournisseurs',
          },
        ],
        note: 'Vérifiez licence, plateformes et date de version sur chaque projet ; aucune comparaison par test n’a été faite.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il un compte OAPHub pour utiliser Dive ?',
            a: 'Non. La page tarifaire indique que vous pouvez déployer d’autres serveurs MCP dans Dive et ajouter vos propres API de modèles.',
          },
          {
            q: 'Existe-t-il une version Tauri de Dive pour Mac ?',
            a: 'Pas encore. Le README l’annonce ; le téléchargement Mac est la version Electron.',
          },
          {
            q: 'Quelles langues l’interface propose-t-elle ?',
            a: 'Plus de 24 selon le README, dont le français, l’anglais, l’allemand, le japonais, le coréen et le chinois.',
          },
          {
            q: 'Où consulter les problèmes de sécurité ?',
            a: 'La page des avis du dépôt GitHub liste les problèmes publiés et les versions qui les corrigent.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Dive est un hôte MCP open source riche en fonctions, avec des installateurs pour trois systèmes. Comme il peut exécuter des commandes et écrire des fichiers, vérifiez l’existence d’une version postérieure à 0.14.3 avant de l’utiliser avec des données sensibles.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dive README](https://github.com/OpenAgentPlatform/Dive) — fonctions, installation et plateformes, lu le 25 décembre 2026.',
          '[Dive: main vs 0.14.3](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main) — commits postérieurs à la version 0.14.3, lus le 25 décembre 2026.',
          '[Dive security advisories](https://github.com/OpenAgentPlatform/Dive/security/advisories) — avis publiés et versions corrigées.',
          '[OAPHub](https://oaphub.ai) — pages de téléchargement, tarifs et conditions, lues le 25 décembre 2026.',
          '[OAPHub privacy policy](https://oaphub.ai/privacy) — mise à jour le 17 juin 2025.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[5ire](/fr/power-local-llm/5ire-review) — client MCP avec base de connaissances locale.',
          '[Jan](/fr/power-local-llm/jan-review) — application de chat locale.',
          '[DeepChat](/fr/power-local-llm/deepchat-review) — client de bureau pour de nombreux fournisseurs.',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Diveレビュー：セキュリティ修正は配布版に未反映',
    seoTitle: 'Diveレビュー：セキュリティ修正は配布版に未反映',
    intro: 'Diveは[Open Agent Platform](https://oaphub.ai)が提供するMITライセンスの無料デスクトップアプリで、Ollama経由のローカルモデルを含む言語モデルをMCPツールにつなぎます。本記事は2026年12月25日に確認したREADME、GitHubのリリース・コミット・セキュリティ情報、OAPHubのサイトに基づきます。PromptQuorumはDiveをインストールもテストもしていません。',
    metaDescription: 'Diveレビュー：配布中の0.14.3は12月のセキュリティ変更より古い版です。MCPアプリの機能、任意のクラウドプラン、制限も解説します。',
    twitterDescription: 'Diveレビュー：無料のMCPデスクトップアプリ。最新の配布版はリポジトリのセキュリティ強化より前のものです。',
    audience: 'ローカルやクラウドのモデルでMCPツールを使いたい方で、事前に何を確認すべきか知りたい方向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dive レビュー',
    targetKeywords: [
      'dive レビュー',
      'dive mcp アプリ',
      'dive aiエージェント',
      'openagentplatform dive',
      'mcp クライアント ollama',
      'dive ダウンロード',
      'oaphub dive',
    ],
    current_models_mentioned: [
      'ChatGPT',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**DiveはWindows・macOS・Linux向けの無料MCPデスクトップアプリで、OllamaとクラウドAPIに対応します。** **最新リリース0.14.3（2026年7月30日）には、2026年12月17日に追加されたセキュリティ強化が含まれていません。**',
    quickAnswerTop: {
      ja: {
        question: '現行のDiveをインストールしてよいですか。',
        answer: 'インストールはできますが、配布版はリポジトリの最新のセキュリティ対応より古い版です。',
        bullets: [
          '旧バージョン向けに3件のセキュリティ勧告があり、それぞれ修正版が示されています。',
          '内蔵のBashツールで、お使いのPC上でコマンドを実行できます。',
          'クラウドサービスのOAPHubは任意です。',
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
        label: 'Diveをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Diveとは',
        anchor: 'what-is-dive',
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
        label: '制限と未確認の点',
        anchor: 'limits',
      },
      {
        label: '競合と代替アプリ',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: 'まとめ',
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
            text: 'Diveは、AIモデルがModel Context Protocolでツールを呼び出せるオープンソースのデスクトップソフトです。',
          },
          {
            type: 'plain-terms',
            text: 'モデルを選び、Web取得やファイル操作などのツールを有効にすると、モデルは回答だけでなくPC上の操作もできるようになります。',
          },
        ],
        items: [
          '価格：アプリはMITライセンスで無料です。OAPHubには無料のBaseプランと月額$20のProプランがあります。',
          'モデル：READMEによるとChatGPT、Anthropic、Ollama、OpenAI互換エンドポイントに対応します。',
          '導入：macOSとLinuxではPythonとNode.jsを自分で入れます。',
          '提供元：Open Agent Platform。利用規約は台湾の法律を準拠法としています。',
          '開発状況：mainブランチの最新コミットは2026年12月17日です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはDiveのインストール、実行、セキュリティ検証を行っていません。動作に関する記述はプロジェクト側の説明です。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Diveをインストールする前に',
        content: '**Diveにファイルへのアクセスを許可する前に、リリース日とコミット履歴を見比べてください。**',
        items: [
          'ダウンロードページに書かれていない点：2026年12月17日の3件のコミットは[リリース0.14.3より後のmainブランチにあります](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main)。コミットの説明によると、ローカルAPIに起動ごとのトークンを必須にし、ディープリンクによるMCP導入を毎回確認し、HTMLプレビューを隔離し、取得ツールでプライベートアドレスを拒否し、依存パッケージを更新しています。',
          '経緯：[3件のセキュリティ勧告](https://github.com/OpenAgentPlatform/Dive/security/advisories)が公開されています。重大2件、高1件で、0.12.6までの版の遠隔コード実行に関するものです。いずれも修正版が記載されています。',
          '注意：内蔵ツールはファイルの読み書きとコマンド実行ができます。信頼できるMCPサーバーだけを接続してください。',
          '代替候補：[5ire](/ja/power-local-llm/5ire-review)、[Jan](/ja/power-local-llm/jan-review)、[DeepChat](/ja/power-local-llm/deepchat-review)。',
          '本ページの追加情報：リリースとコミットの差、OSごとの手順、料金をまとめています。',
        ],
        note: '2026年12月25日に確認しました。新しいリリースには変更が含まれる可能性があるため、先にReleasesページをご覧ください。',
      },
      overview: {
        id: 'what-is-dive',
        title: 'Diveとは',
        content: [
          '**DiveはModel Context Protocolでいう「ホスト」で、モデルにツールを渡すチャット画面です。** READMEには、MCPツール単位の切り替え、独自の指示、複数のAPIキー、履歴検索、Skills、スラッシュコマンドが挙げられています。',
          'OAPHubは同じグループが提供するMCPツールとモデルのホスティングサービスです。READMEによると追加の選択肢で、ローカルの設定はそのまま使えます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**バージョン0.14.3のインストーラーはOAPHubのダウンロードページとGitHubにあります。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'macOS',
            '内容': 'Apple SiliconとIntel向けの.dmg。PythonとNode.jsは自分で導入',
          },
          {
            '項目': 'Windows',
            '内容': '.exe。READMEは小型のTauri版を推奨',
          },
          {
            '項目': 'Linux',
            '内容': 'AppImage、deb、rpm。PythonとNode.jsは自分で導入',
          },
          {
            '項目': '公式サイト',
            '内容': '[oaphub.ai](https://oaphub.ai)',
          },
          {
            '項目': 'ダウンロード',
            '内容': '[Releases](https://github.com/OpenAgentPlatform/Dive/releases/latest)',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '[oaphub.ai/privacy](https://oaphub.ai/privacy)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[OpenAgentPlatform/Dive](https://github.com/OpenAgentPlatform/Dive)',
          },
        ],
        note: '確認したバージョン：0.14.3（2026年7月30日公開）。最終更新：2026年12月17日（mainブランチのコミット）のため、更新停止の警告はありません。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。',
      },
      features: {
        id: 'key-features',
        title: 'できること',
        content: [
          '**以下はREADMEに記載された機能で、当サイトでは試していません。**',
        ],
        items: [
          '**stdioとSSEによるMCP**。ツールは1つずつ有効・無効にできます。',
          '**内蔵ツール**：Web取得、ファイル管理、Bashコマンド。',
          '**サーバー導入エージェント**がMCPサーバーの追加と設定を支援します。',
          '**2つの版**：Electron版と小型のTauri版。macOS向けTauri版はREADMEで「近日対応」とされています。',
          '**更新**：新しいリリースを自動で確認して導入します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**何がPC内に留まるかは選び方次第です。** Ollamaならモデルは手元で動きます。クラウドのモデルでは入力内容が提供会社に送られ、MCPツールは接続先にデータを送ることがあります。',
          '[OAPHubのプライバシーポリシー](https://oaphub.ai/privacy)（2025年6月17日付）は、プラットフォームとDiveアプリに適用されると記載しています。アカウント情報、IPアドレス、端末情報、利用データを挙げ、個人情報は販売しないとしています。',
        ],
      },
      limits: {
        id: 'limits',
        title: '制限と未確認の点',
        items: [
          '**未検証：** ツールの安定性、速度、12月のコミットに書かれた保護機能。',
          '**MCP認証：** READMEはMCPサーバー認証を不安定としています。',
          '**Linux：** READMEによると、一部のUbuntuやDebianでは`--no-sandbox`指定やシステムのサンドボックス設定変更が必要です。事前に検討してください。',
          '**クラウド料金：** OAPHubのProは月額$20または年額$192と表示されています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替アプリ',
        columns: [
          'アプリ',
          '対応環境',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[5ire](/ja/power-local-llm/5ire-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / Apache 2.0 (modified)',
            '主な違い': 'ローカルのナレッジベースを持つMCPクライアント',
          },
          {
            'アプリ': '[Jan](/ja/power-local-llm/jan-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / Apache 2.0 (variant)',
            '主な違い': 'プライバシー重視のローカルチャットアプリ',
          },
          {
            'アプリ': '[DeepChat](/ja/power-local-llm/deepchat-review)',
            '対応環境': 'Windows, Mac, Linux',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': '複数のモデル提供元に対応するデスクトップクライアント',
          },
        ],
        note: 'ライセンス、対応環境、リリース日は各公式ページで確認してください。実機比較はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Diveを使うにはOAPHubのアカウントが必要ですか。',
            a: 'いいえ。料金ページでは、他のMCPサーバーを導入し、自分のモデルAPIを追加できると説明されています。',
          },
          {
            q: 'Mac向けのTauri版はありますか。',
            a: 'まだありません。READMEでは近日対応とされ、Mac向けはElectron版です。',
          },
          {
            q: '画面は何語に対応していますか。',
            a: 'READMEによると日本語を含む24言語以上です。',
          },
          {
            q: 'セキュリティ問題はどこで確認できますか。',
            a: 'GitHubリポジトリのセキュリティ勧告ページに、公開済みの問題と修正版が掲載されています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: 'Diveは機能が豊富なオープンソースのMCPホストで、3つのOS向けに配布されています。コマンド実行とファイル書き込みができるため、機密データで使う前に0.14.3より新しいリリースがあるか確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Dive README](https://github.com/OpenAgentPlatform/Dive) — 機能、導入、対応環境。2026年12月25日確認。',
          '[Dive: main vs 0.14.3](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main) — リリース0.14.3以降のコミット。2026年12月25日確認。',
          '[Dive security advisories](https://github.com/OpenAgentPlatform/Dive/security/advisories) — 公開済みの勧告と修正版。',
          '[OAPHub](https://oaphub.ai) — ダウンロード・料金・規約のページ。2026年12月25日確認。',
          '[OAPHub privacy policy](https://oaphub.ai/privacy) — 2025年6月17日更新。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[5ire](/ja/power-local-llm/5ire-review) — ローカルのナレッジベースを持つMCPクライアント。',
          '[Jan](/ja/power-local-llm/jan-review) — ローカル重視のチャットアプリ。',
          '[DeepChat](/ja/power-local-llm/deepchat-review) — 多くの提供元に対応するデスクトップクライアント。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログです。',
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
    title: 'Review do Dive: o download ainda não tem as correções',
    seoTitle: 'Review do Dive: download sem as correções recentes',
    intro: 'O Dive é um app de desktop gratuito, sob licença MIT, da [Open Agent Platform](https://oaphub.ai), que conecta um modelo de linguagem, inclusive local pelo Ollama, a ferramentas MCP. Este review se baseia no README, nas versões, commits e avisos de segurança do GitHub e no site OAPHub, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Dive.',
    metaDescription: 'Review do Dive: o download 0.14.3 é anterior às mudanças de segurança de dezembro. O que faz este app MCP, o plano opcional na nuvem e os limites.',
    twitterDescription: 'Review do Dive: app MCP gratuito para desktop. O download mais recente é anterior aos reforços de segurança.',
    audience: 'Para quem quer usar ferramentas MCP com um modelo local ou na nuvem e saber o que conferir antes.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dive review',
    targetKeywords: [
      'dive review',
      'app mcp dive',
      'agente de ia dive',
      'openagentplatform dive',
      'cliente mcp desktop ollama',
      'baixar dive',
      'oaphub dive',
    ],
    current_models_mentioned: [
      'ChatGPT',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O Dive é um app MCP gratuito para Windows, macOS e Linux que funciona com Ollama e APIs na nuvem.** **A versão mais recente, 0.14.3 de 30 de julho de 2026, não inclui o reforço de segurança enviado em 17 de dezembro de 2026.**',
    quickAnswerTop: {
      pt: {
        question: 'Vale instalar a versão atual do Dive?',
        answer: 'Dá para instalar, mas o download é anterior ao último trabalho de segurança no repositório.',
        bullets: [
          'Há três avisos de segurança para versões antigas, cada um com uma versão corrigida.',
          'O Dive pode executar comandos no seu computador com uma ferramenta Bash integrada.',
          'O serviço na nuvem OAPHub é opcional.',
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
        label: 'Antes de instalar o Dive',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Dive?',
        anchor: 'what-is-dive',
      },
      {
        label: 'Onde baixar',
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
        label: 'Limites e pontos em aberto',
        anchor: 'limits',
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
            text: 'O Dive é um programa de desktop de código aberto que permite a um modelo de IA usar ferramentas pelo Model Context Protocol.',
          },
          {
            type: 'plain-terms',
            text: 'Você escolhe um modelo, ativa ferramentas como busca na web ou acesso a arquivos, e o modelo passa a agir no computador, não só responder.',
          },
        ],
        items: [
          'Preço: o app é gratuito sob a licença MIT; a OAPHub tem um plano Base gratuito e um plano Pro de $20 por mês.',
          'Modelos: ChatGPT, Anthropic, Ollama e endpoints compatíveis com OpenAI, segundo o README.',
          'Instalação: no macOS e no Linux, você mesmo instala Python e Node.js.',
          'Responsável: Open Agent Platform; os termos citam a lei de Taiwan.',
          'Atividade: os commits mais recentes da branch principal são de 17 de dezembro de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem auditou o Dive. As descrições de comportamento vêm do próprio projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Dive',
        content: '**Compare a data da versão com o histórico de commits antes de dar ao Dive acesso aos seus arquivos.**',
        items: [
          'O que a página de download não diz: três commits de 17 de dezembro de 2026 [estão na branch principal depois da versão 0.14.3](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main). Pelas mensagens, eles exigem um token por inicialização na API local, pedem confirmação em cada instalação MCP por deep link, isolam as prévias HTML, bloqueiam endereços privados na ferramenta de busca e atualizam dependências.',
          'Histórico: o projeto publicou [três avisos de segurança](https://github.com/OpenAgentPlatform/Dive/security/advisories), dois críticos e um alto, sobre execução remota de código em versões até a 0.12.6. Cada um indica uma versão corrigida.',
          'Cuidado: as ferramentas integradas leem e gravam arquivos e executam comandos. Conecte apenas servidores MCP de confiança.',
          'Alternativas: [5ire](/pt/power-local-llm/5ire-review), [Jan](/pt/power-local-llm/jan-review) ou [DeepChat](/pt/power-local-llm/deepchat-review).',
          'O que esta página acrescenta: a distância entre versão e commits, os passos por sistema e os preços dos planos juntos.',
        ],
        note: 'Conferido em 25 de dezembro de 2026. Uma versão mais nova pode trazer as mudanças, então veja antes a página de versões.',
      },
      overview: {
        id: 'what-is-dive',
        title: 'O que é o Dive?',
        content: [
          '**O Dive é um host no sentido do Model Context Protocol: uma janela de chat que entrega ferramentas a um modelo.** O README cita chaves por ferramenta MCP, instruções próprias, várias chaves de API, busca no histórico, skills e comandos com barra.',
          'A OAPHub é o serviço hospedado do mesmo grupo para ferramentas e modelos MCP. Segundo o README, é um complemento e as configurações locais continuam funcionando.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde baixar',
        content: [
          '**Os instaladores da versão 0.14.3 estão na página de download da OAPHub e no GitHub.**',
        ],
        columns: [
          'Opção',
          'Detalhes',
        ],
        rows: [
          {
            'Opção': 'macOS',
            Detalhes: '.dmg para Apple Silicon e Intel; instale você mesmo Python e Node.js',
          },
          {
            'Opção': 'Windows',
            Detalhes: '.exe; o README recomenda o instalador Tauri, menor',
          },
          {
            'Opção': 'Linux',
            Detalhes: 'AppImage, deb ou rpm; instale você mesmo Python e Node.js',
          },
          {
            'Opção': 'Site',
            Detalhes: '[oaphub.ai](https://oaphub.ai)',
          },
          {
            'Opção': 'Download',
            Detalhes: '[Releases](https://github.com/OpenAgentPlatform/Dive/releases/latest)',
          },
          {
            'Opção': 'Política de privacidade',
            Detalhes: '[oaphub.ai/privacy](https://oaphub.ai/privacy)',
          },
          {
            'Opção': 'Código-fonte',
            Detalhes: '[OpenAgentPlatform/Dive](https://github.com/OpenAgentPlatform/Dive)',
          },
        ],
        note: 'Versão analisada: 0.14.3, publicada em 30 de julho de 2026. Última atualização: 17 de dezembro de 2026 (commits na branch principal), portanto não há alerta de projeto parado. Os preços no Brasil podem variar bastante devido a impostos de importação.',
      },
      features: {
        id: 'key-features',
        title: 'O que ele faz',
        content: [
          '**O README lista estes recursos; nenhum foi testado aqui.**',
        ],
        items: [
          '**MCP via stdio e SSE**, com ativação ferramenta por ferramenta.',
          '**Ferramentas integradas** de busca na web, gerenciamento de arquivos e comandos Bash.',
          '**Agente instalador** que ajuda a adicionar e configurar servidores MCP.',
          '**Duas variantes:** uma Electron e uma Tauri menor; o README anuncia o Tauri para macOS como futuro.',
          '**Atualizações:** o app procura e instala novas versões.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**O que fica local depende das suas escolhas.** Com o Ollama o modelo roda no seu hardware. Com um modelo na nuvem, suas mensagens vão para o provedor, e uma ferramenta MCP pode enviar dados para onde se conecta.',
          'A [política de privacidade da OAPHub](https://oaphub.ai/privacy), de 17 de junho de 2025, diz valer para a plataforma e o aplicativo Dive. Ela cita dados de conta, endereço IP, informações do dispositivo e de uso, e afirma não vender dados pessoais.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites e pontos em aberto',
        items: [
          '**Não testado:** confiabilidade das ferramentas, velocidade e as proteções descritas nos commits de dezembro.',
          '**Login MCP:** o README chama a autenticação de servidores MCP de instável.',
          '**Linux:** segundo o README, alguns Ubuntu e Debian precisam do parâmetro `--no-sandbox` ou de mudança na sandbox do sistema. Pese isso antes.',
          '**Preço na nuvem:** a OAPHub informa Pro a $20 por mês ou $192 por ano.',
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
            App: '[5ire](/pt/power-local-llm/5ire-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0 (modified)',
            'Principal diferença': 'Um cliente MCP com base de conhecimento local',
          },
          {
            App: '[Jan](/pt/power-local-llm/jan-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0 (variant)',
            'Principal diferença': 'Um app de chat local focado em privacidade',
          },
          {
            App: '[DeepChat](/pt/power-local-llm/deepchat-review)',
            Plataformas: 'Windows, Mac, Linux',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Principal diferença': 'Um cliente de chat para vários provedores',
          },
        ],
        note: 'Confira licença, plataformas e data de versão em cada projeto; não houve comparação por testes.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso de conta na OAPHub para usar o Dive?',
            a: 'Não. A página de preços diz que você pode usar outros servidores MCP no Dive e adicionar suas próprias APIs de modelos.',
          },
          {
            q: 'Existe uma versão Tauri do Dive para Mac?',
            a: 'Ainda não. O README a anuncia; o download para Mac é a versão Electron.',
          },
          {
            q: 'Quais idiomas a interface oferece?',
            a: 'Segundo o README, mais de 24, incluindo português, inglês, alemão, japonês, coreano e chinês.',
          },
          {
            q: 'Onde ver problemas de segurança?',
            a: 'A página de avisos do repositório no GitHub lista os problemas publicados e as versões que os corrigem.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Dive é um host MCP de código aberto com muitos recursos e instaladores para três sistemas. Como pode executar comandos e gravar arquivos, verifique se há versão posterior à 0.14.3 antes de usá-lo com dados sensíveis.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Dive README](https://github.com/OpenAgentPlatform/Dive) — recursos, instalação e plataformas, lido em 25 de dezembro de 2026.',
          '[Dive: main vs 0.14.3](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main) — commits posteriores à versão 0.14.3, lidos em 25 de dezembro de 2026.',
          '[Dive security advisories](https://github.com/OpenAgentPlatform/Dive/security/advisories) — avisos publicados e versões corrigidas.',
          '[OAPHub](https://oaphub.ai) — páginas de download, preços e termos, lidas em 25 de dezembro de 2026.',
          '[OAPHub privacy policy](https://oaphub.ai/privacy) — atualizada em 17 de junho de 2025.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[5ire](/pt/power-local-llm/5ire-review) — cliente MCP com base de conhecimento local.',
          '[Jan](/pt/power-local-llm/jan-review) — app de chat local.',
          '[DeepChat](/pt/power-local-llm/deepchat-review) — cliente de desktop para muitos provedores.',
          '[Diretório de software para LLM locais](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'مراجعة Dive: إصلاحات أمنية لم تصل إلى التنزيل بعد',
    seoTitle: 'مراجعة Dive: إصلاحات أمنية لم تصل إلى ملف التنزيل',
    intro: 'Dive تطبيق سطح مكتب مجاني بترخيص MIT من [Open Agent Platform](https://oaphub.ai) يربط نموذجًا لغويًا، ومنه النماذج المحلية عبر Ollama، بأدوات MCP. تعتمد هذه المراجعة على ملف README وإصدارات GitHub وتعديلاته وتنبيهاته الأمنية وموقع OAPHub، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق Dive ولم تختبره.',
    metaDescription: 'مراجعة Dive: الإصدار 0.14.3 أقدم من تغييرات ديسمبر الأمنية. ما يفعله تطبيق MCP هذا، والخطة السحابية الاختيارية، وحدوده.',
    twitterDescription: 'مراجعة Dive: تطبيق MCP مجاني. أحدث تنزيل أقدم من تعزيزات الأمان في المستودع.',
    audience: 'لمن يريد استخدام أدوات MCP مع نموذج محلي أو سحابي ويريد معرفة ما يجب التحقق منه أولًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dive review',
    targetKeywords: [
      'dive review',
      'تطبيق dive mcp',
      'وكيل ذكاء اصطناعي dive',
      'openagentplatform dive',
      'عميل mcp مع ollama',
      'تنزيل dive',
      'oaphub dive',
    ],
    current_models_mentioned: [
      'ChatGPT',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Dive تطبيق MCP مجاني لأنظمة Windows وmacOS وLinux يعمل مع Ollama وواجهات API السحابية.** **أحدث إصدار له، 0.14.3 بتاريخ 30 يوليو 2026، لا يتضمن تعزيزات الأمان المضافة في 17 ديسمبر 2026.**',
    quickAnswerTop: {
      ar: {
        question: 'هل ينبغي تثبيت إصدار Dive الحالي؟',
        answer: 'يمكن تثبيته، لكن ملف التنزيل أقدم من أحدث العمل الأمني في المستودع.',
        bullets: [
          'نُشرت ثلاثة تنبيهات أمنية لإصدارات قديمة، وكل منها يذكر إصدارًا مصححًا.',
          'يستطيع Dive تنفيذ أوامر على حاسوبك عبر أداة Bash مدمجة.',
          'خدمة OAPHub السحابية اختيارية.',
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
        label: 'قبل تثبيت Dive',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Dive؟',
        anchor: 'what-is-dive',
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
        label: 'الحدود والنقاط المفتوحة',
        anchor: 'limits',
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
            text: 'Dive برنامج سطح مكتب مفتوح المصدر يتيح لنموذج ذكاء اصطناعي استدعاء الأدوات عبر Model Context Protocol.',
          },
          {
            type: 'plain-terms',
            text: 'تختار نموذجًا وتفعّل أدوات مثل جلب صفحات الويب أو الوصول إلى الملفات، فيصبح النموذج قادرًا على التنفيذ على حاسوبك لا الإجابة فقط.',
          },
        ],
        items: [
          'السعر: التطبيق مجاني بترخيص MIT، وتقدّم OAPHub خطة Base مجانية وخطة Pro بسعر $20 شهريًا.',
          'النماذج: ChatGPT وAnthropic وOllama ونقاط النهاية المتوافقة مع OpenAI، بحسب README.',
          'الإعداد: على macOS وLinux تثبّت Python وNode.js بنفسك.',
          'الجهة المطوِّرة: Open Agent Platform، وتنص شروطها على قانون تايوان.',
          'النشاط: أحدث التعديلات على الفرع الرئيسي بتاريخ 17 ديسمبر 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Dive ولم تشغّله أو تدقق أمنه. وصف سلوكه مأخوذ من المشروع نفسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Dive',
        content: '**قارن تاريخ الإصدار بسجل التعديلات قبل منح Dive الوصول إلى ملفاتك.**',
        items: [
          'ما لا تذكره صفحة التنزيل: ثلاثة تعديلات بتاريخ 17 ديسمبر 2026 [موجودة على الفرع الرئيسي بعد الإصدار 0.14.3](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main). وبحسب رسائلها، تشترط رمزًا جديدًا عند كل تشغيل للواجهة المحلية، وتطلب تأكيد كل تثبيت MCP عبر رابط عميق، وتعزل معاينات HTML، وتحجب العناوين الخاصة في أداة الجلب، وتحدّث الاعتماديات.',
          'السجل السابق: نشر المشروع [ثلاثة تنبيهات أمنية](https://github.com/OpenAgentPlatform/Dive/security/advisories)، اثنان حرجان وواحد مرتفع، عن تنفيذ شيفرة عن بُعد في إصدارات حتى 0.12.6. ويذكر كل منها إصدارًا مصححًا.',
          'احذر: الأدوات المدمجة تقرأ الملفات وتكتبها وتنفّذ الأوامر. لا توصل إلا خوادم MCP تثق بها.',
          'البدائل: [5ire](/ar/power-local-llm/5ire-review) أو [Jan](/ar/power-local-llm/jan-review) أو [DeepChat](/ar/power-local-llm/deepchat-review).',
          'ما تضيفه هذه الصفحة: الفجوة بين الإصدار والتعديلات، وخطوات كل نظام، وأسعار الخطط في مكان واحد.',
        ],
        note: 'جرى التحقق في 25 ديسمبر 2026. قد يتضمن إصدار أحدث هذه التغييرات، فراجع صفحة الإصدارات أولًا.',
      },
      overview: {
        id: 'what-is-dive',
        title: 'ما هو Dive؟',
        content: [
          '**Dive هو «مضيف» بمفهوم Model Context Protocol: نافذة محادثة تسلّم الأدوات إلى النموذج.** يذكر README تفعيل كل أداة MCP على حدة، وتعليمات مخصصة، وعدة مفاتيح API، والبحث في السجل، وSkills، وأوامر الشرطة المائلة.',
          'OAPHub خدمة مستضافة من المجموعة نفسها لأدوات MCP والنماذج. وبحسب README فهي إضافة، وتستمر الإعدادات المحلية في العمل.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**ملفات تثبيت الإصدار 0.14.3 متاحة في صفحة التنزيل بموقع OAPHub وعلى GitHub.**',
        ],
        columns: [
          'الخيار',
          'التفاصيل',
        ],
        rows: [
          {
            'الخيار': 'macOS',
            'التفاصيل': 'ملف .dmg لمعالجات Apple Silicon وIntel، مع تثبيت Python وNode.js بنفسك',
          },
          {
            'الخيار': 'Windows',
            'التفاصيل': 'ملف .exe، ويوصي README بمثبّت Tauri الأصغر',
          },
          {
            'الخيار': 'Linux',
            'التفاصيل': 'AppImage أو deb أو rpm، مع تثبيت Python وNode.js بنفسك',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'التفاصيل': '[oaphub.ai](https://oaphub.ai)',
          },
          {
            'الخيار': 'التنزيل',
            'التفاصيل': '[Releases](https://github.com/OpenAgentPlatform/Dive/releases/latest)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'التفاصيل': '[oaphub.ai/privacy](https://oaphub.ai/privacy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'التفاصيل': '[OpenAgentPlatform/Dive](https://github.com/OpenAgentPlatform/Dive)',
          },
        ],
        note: 'الإصدار المُراجَع: 0.14.3، صدر في 30 يوليو 2026. آخر تحديث: 17 ديسمبر 2026 (تعديلات على الفرع الرئيسي)، لذا لا يوجد تحذير بتوقف المشروع.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**يذكر README هذه الميزات، ولم تُختبر أي منها هنا.**',
        ],
        items: [
          '**MCP عبر stdio وSSE** مع إمكانية تعطيل أدوات منفردة.',
          '**أدوات مدمجة** لجلب الويب وإدارة الملفات وأوامر Bash.',
          '**وكيل تثبيت** يساعد على إضافة خوادم MCP وضبطها.',
          '**نسختان:** نسخة Electron ونسخة Tauri أصغر، ويشير README إلى أن Tauri لنظام macOS قادمة لاحقًا.',
          '**التحديثات:** يبحث التطبيق عن الإصدارات الجديدة ويثبتها.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**ما يبقى محليًا يعتمد على اختياراتك.** مع Ollama يعمل النموذج على جهازك. ومع نموذج سحابي تُرسل مدخلاتك إلى مزوده، وقد ترسل أداة MCP بيانات إلى حيث تتصل.',
          'تقول [سياسة خصوصية OAPHub](https://oaphub.ai/privacy) المؤرخة في 17 يونيو 2025 إنها تشمل المنصة وتطبيق Dive. وتذكر بيانات الحساب وعنوان IP ومعلومات الجهاز وبيانات الاستخدام، وتنص على عدم بيع المعلومات الشخصية.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'الحدود والنقاط المفتوحة',
        items: [
          '**لم يُختبر:** موثوقية الأدوات والسرعة وإجراءات الحماية الموصوفة في تعديلات ديسمبر.',
          '**تسجيل دخول MCP:** يصف README مصادقة خوادم MCP بأنها غير مستقرة.',
          '**Linux:** بحسب README تحتاج بعض أنظمة Ubuntu وDebian إلى المعامل `--no-sandbox` أو تعديل عزل النظام. قيّم ذلك قبل الاستخدام.',
          '**السعر السحابي:** تعرض OAPHub خطة Pro بسعر $20 شهريًا أو $192 سنويًا.',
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
            'التطبيق': '[5ire](/ar/power-local-llm/5ire-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / Apache 2.0 (modified)',
            'الفرق الرئيسي': 'عميل MCP مع قاعدة معرفة محلية',
          },
          {
            'التطبيق': '[Jan](/ar/power-local-llm/jan-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / Apache 2.0 (variant)',
            'الفرق الرئيسي': 'تطبيق محادثة محلي يركّز على الخصوصية',
          },
          {
            'التطبيق': '[DeepChat](/ar/power-local-llm/deepchat-review)',
            'المنصات': 'Windows, Mac, Linux',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الرئيسي': 'عميل محادثة لسطح المكتب يدعم عدة مزودين',
          },
        ],
        note: 'تحقق من الترخيص والمنصات وتاريخ الإصدار في صفحة كل مشروع، فلم تُجرَ مقارنة عملية.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى حساب OAPHub لاستخدام Dive؟',
            a: 'لا. تذكر صفحة الأسعار أنه يمكنك تشغيل خوادم MCP أخرى في Dive وإضافة واجهات API خاصة بك.',
          },
          {
            q: 'هل توجد نسخة Tauri من Dive لنظام Mac؟',
            a: 'ليس بعد. يذكر README أنها قادمة، وتنزيل Mac هو نسخة Electron.',
          },
          {
            q: 'ما اللغات التي تدعمها الواجهة؟',
            a: 'أكثر من 24 لغة بحسب README، منها الإنجليزية والألمانية والفرنسية واليابانية والكورية والصينية.',
          },
          {
            q: 'أين أتحقق من المشكلات الأمنية؟',
            a: 'تعرض صفحة التنبيهات في مستودع GitHub المشكلات المنشورة والإصدارات التي تعالجها.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Dive مضيف MCP مفتوح المصدر غني بالميزات مع ملفات تثبيت لثلاثة أنظمة. ولأنه ينفّذ الأوامر ويكتب الملفات، تحقق من وجود إصدار أحدث من 0.14.3 قبل استخدامه مع بيانات حساسة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Dive README](https://github.com/OpenAgentPlatform/Dive) — الميزات والإعداد والمنصات، قُرئت في 25 ديسمبر 2026.',
          '[Dive: main vs 0.14.3](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main) — التعديلات بعد الإصدار 0.14.3، قُرئت في 25 ديسمبر 2026.',
          '[Dive security advisories](https://github.com/OpenAgentPlatform/Dive/security/advisories) — التنبيهات المنشورة والإصدارات المصححة.',
          '[OAPHub](https://oaphub.ai) — صفحات التنزيل والأسعار والشروط، قُرئت في 25 ديسمبر 2026.',
          '[OAPHub privacy policy](https://oaphub.ai/privacy) — آخر تحديث 17 يونيو 2025.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[5ire](/ar/power-local-llm/5ire-review) — عميل MCP مع قاعدة معرفة محلية.',
          '[Jan](/ar/power-local-llm/jan-review) — تطبيق محادثة محلي.',
          '[DeepChat](/ar/power-local-llm/deepchat-review) — عميل سطح مكتب لمزودين كثيرين.',
          '[دليل برامج النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Dive 评测介绍：安全修复尚未进入下载版本',
    seoTitle: 'Dive 桌面应用介绍：安全修复尚未进入下载版本',
    intro: 'Dive 是 [Open Agent Platform](https://oaphub.ai) 推出的免费桌面应用，采用 MIT 许可证，可将语言模型（包括通过 Ollama 运行的本地模型）连接到 MCP 工具。本文依据 2026年12月25日读取的 README、GitHub 发布记录、提交与安全公告以及 OAPHub 网站编写；PromptQuorum 未安装或测试过 Dive。',
    metaDescription: 'Dive 介绍：当前下载的 0.14.3 早于 12 月的安全改动。了解这款 MCP 桌面应用的功能、可选的云端套餐、各系统安装要求与已知限制。',
    twitterDescription: 'Dive 介绍：免费的 MCP 桌面应用。最新下载版本早于代码库中的安全加固。',
    audience: '想让本地或云端模型使用 MCP 工具，并希望先了解需要核实事项的用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dive 评测',
    targetKeywords: [
      'dive 评测',
      'dive mcp 应用',
      'dive ai 智能体',
      'openagentplatform dive',
      'mcp 桌面客户端 ollama',
      'dive 下载',
      'oaphub dive',
    ],
    current_models_mentioned: [
      'ChatGPT',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Dive 是适用于 Windows、macOS 和 Linux 的免费 MCP 桌面应用，支持 Ollama 和云端 API。** **最新版本 0.14.3（2026年7月30日）不包含 2026年12月17日提交的安全加固。**',
    quickAnswerTop: {
      zh: {
        question: '现在应该安装当前版本的 Dive 吗？',
        answer: '可以安装，但要注意下载版本早于代码库中最新的安全工作。',
        bullets: [
          '针对旧版本已发布三则安全公告，每则都列出了修复版本。',
          'Dive 可通过内置 Bash 工具在你的电脑上执行命令。',
          '云服务 OAPHub 为可选项。',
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
        label: '安装 Dive 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Dive 是什么？',
        anchor: 'what-is-dive',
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
        label: '限制与未确认事项',
        anchor: 'limits',
      },
      {
        label: '同类应用与替代方案',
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
        label: '延伸阅读',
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
            text: 'Dive 是一款开源桌面软件，让 AI 模型通过 Model Context Protocol 调用工具。',
          },
          {
            type: 'plain-terms',
            text: '选好模型，开启网页抓取或文件访问等工具后，模型就不只是回答问题，还能在电脑上执行操作。',
          },
        ],
        items: [
          '价格：应用按 MIT 许可证免费；OAPHub 提供免费的 Base 套餐和每月 $20 的 Pro 套餐。',
          '模型：README 称支持 ChatGPT、Anthropic、Ollama 及 OpenAI 兼容接口。',
          '安装：macOS 和 Linux 需自行安装 Python 与 Node.js。',
          '开发方：Open Agent Platform；其服务条款适用台湾法律。',
          '活跃度：主分支最新提交日期为 2026年12月17日。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或做过安全测试。有关其行为的描述均来自项目方。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Dive 之前',
        content: '**在让 Dive 访问你的文件之前，请对照发布日期与提交历史。**',
        items: [
          '下载页面没有说明的一点：2026年12月17日的三个提交[位于主分支上、晚于 0.14.3 版本](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main)。据提交说明，它们要求本地 API 使用每次启动生成的令牌、每次通过深层链接安装 MCP 都需确认、将 HTML 预览放入沙箱、抓取工具拒绝内网地址并更新依赖。',
          '历史记录：项目已发布[三则安全公告](https://github.com/OpenAgentPlatform/Dive/security/advisories)，两则为严重、一则为高危，涉及 0.12.6 及更早版本的远程代码执行问题，每则均列出修复版本。',
          '注意：内置工具可读写文件并执行命令，只连接你信任的 MCP 服务器。',
          '替代选择：[5ire](/zh/power-local-llm/5ire-review)、[Jan](/zh/power-local-llm/jan-review) 或 [DeepChat](/zh/power-local-llm/deepchat-review)。',
          '本页补充：版本与提交之间的差距、各系统步骤和套餐价格汇总。',
        ],
        note: '核实日期：2026年12月25日。更新的版本可能已包含这些改动，请先查看 Releases 页面。',
      },
      overview: {
        id: 'what-is-dive',
        title: 'Dive 是什么？',
        content: [
          '**按 Model Context Protocol 的说法，Dive 是“宿主”应用：一个把工具交给模型使用的聊天窗口。** README 列出按工具开关、自定义指令、多组 API 密钥、历史搜索、Skills 和斜杠命令。',
          'OAPHub 是同一团队提供的 MCP 工具与模型托管服务。README 称其为附加选项，本地配置照常可用。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**0.14.3 版安装包可在 OAPHub 下载页面和 GitHub 获取。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': 'macOS',
            '说明': '适用于 Apple Silicon 和 Intel 的 .dmg；需自行安装 Python 和 Node.js',
          },
          {
            '项目': 'Windows',
            '说明': '.exe；README 推荐体积更小的 Tauri 版',
          },
          {
            '项目': 'Linux',
            '说明': 'AppImage、deb 或 rpm；需自行安装 Python 和 Node.js',
          },
          {
            '项目': '官网',
            '说明': '[oaphub.ai](https://oaphub.ai)',
          },
          {
            '项目': '下载',
            '说明': '[Releases](https://github.com/OpenAgentPlatform/Dive/releases/latest)',
          },
          {
            '项目': '隐私政策',
            '说明': '[oaphub.ai/privacy](https://oaphub.ai/privacy)',
          },
          {
            '项目': '源代码',
            '说明': '[OpenAgentPlatform/Dive](https://github.com/OpenAgentPlatform/Dive)',
          },
        ],
        note: '评测版本：0.14.3，发布于 2026年7月30日。最后更新：2026年12月17日（主分支提交），因此不显示项目停更警告。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下功能来自 README，本站均未测试。**',
        ],
        items: [
          '**支持 stdio 和 SSE 两种 MCP 方式**，可单独启用或停用某个工具。',
          '**内置工具**：网页抓取、文件管理和 Bash 命令。',
          '**服务器安装助手**协助添加和配置 MCP 服务器。',
          '**两种构建**：Electron 版和更小的 Tauri 版；README 标明 macOS 的 Tauri 版即将推出。',
          '**自动更新**：应用会检查并安装新版本。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**哪些数据留在本地取决于你的选择。** 使用 Ollama 时模型在本机运行；使用云端模型时，提示内容会发送给服务商，MCP 工具也可能向其连接目标发送数据。',
          '[OAPHub 隐私政策](https://oaphub.ai/privacy)（2025年6月17日）称其适用于平台和 Dive 应用，列出账户数据、IP 地址、设备信息和使用数据，并表示不出售个人信息。',
        ],
      },
      limits: {
        id: 'limits',
        title: '限制与未确认事项',
        items: [
          '**未测试：** 工具稳定性、速度以及 12 月提交中描述的防护措施。',
          '**MCP 认证：** README 称 MCP 服务器认证功能不稳定。',
          '**Linux：** README 称部分 Ubuntu 和 Debian 需要 `--no-sandbox` 参数或修改系统沙箱设置，使用前请权衡。',
          '**云端价格：** OAPHub 标示 Pro 为每月 $20 或每年 $192。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类应用与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[5ire](/zh/power-local-llm/5ire-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / Apache 2.0 (modified)',
            '主要区别': '带本地知识库的 MCP 客户端',
          },
          {
            '应用': '[Jan](/zh/power-local-llm/jan-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / Apache 2.0 (variant)',
            '主要区别': '注重隐私的本地聊天应用',
          },
          {
            '应用': '[DeepChat](/zh/power-local-llm/deepchat-review)',
            '平台': 'Windows, Mac, Linux',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '支持多家模型服务商的桌面客户端',
          },
        ],
        note: '请在各项目页面核实许可证、平台和发布日期；本文未做实测对比。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '使用 Dive 必须注册 OAPHub 账户吗？',
            a: '不必。价格页面称可以在 Dive 中部署其他 MCP 服务器并添加自己的模型 API。',
          },
          {
            q: 'Dive 有 Mac 版 Tauri 吗？',
            a: '暂时没有。README 标注即将推出，目前 Mac 下载为 Electron 版。',
          },
          {
            q: '界面支持哪些语言？',
            a: 'README 称超过 24 种，包括简体中文、繁体中文、英语、德语、日语和韩语。',
          },
          {
            q: '在哪里查看安全问题？',
            a: 'GitHub 仓库的安全公告页面列出已公开的问题及修复版本。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Dive 是功能丰富的开源 MCP 宿主应用，提供三大系统安装包。由于它能执行命令和写入文件，在处理敏感数据前，请先确认是否已有晚于 0.14.3 的版本。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Dive README](https://github.com/OpenAgentPlatform/Dive) — 功能、安装与平台，2026年12月25日读取。',
          '[Dive: main vs 0.14.3](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main) — 0.14.3 之后的提交，2026年12月25日读取。',
          '[Dive security advisories](https://github.com/OpenAgentPlatform/Dive/security/advisories) — 已发布的公告与修复版本。',
          '[OAPHub](https://oaphub.ai) — 下载、价格和条款页面，2026年12月25日读取。',
          '[OAPHub privacy policy](https://oaphub.ai/privacy) — 更新于 2025年6月17日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[5ire](/zh/power-local-llm/5ire-review) — 带本地知识库的 MCP 客户端。',
          '[Jan](/zh/power-local-llm/jan-review) — 本地优先的聊天应用。',
          '[DeepChat](/zh/power-local-llm/deepchat-review) — 支持多家服务商的桌面客户端。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。',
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
    title: 'Dive 리뷰: 보안 수정이 아직 다운로드에 없습니다',
    seoTitle: 'Dive 리뷰: 보안 수정이 아직 다운로드에 없음',
    intro: 'Dive는 [Open Agent Platform](https://oaphub.ai)이 MIT 라이선스로 제공하는 무료 데스크톱 앱으로, Ollama를 통한 로컬 모델을 포함해 언어 모델을 MCP 도구에 연결합니다. 이 리뷰는 2026년 12월 25일에 확인한 README, GitHub 릴리스·커밋·보안 권고와 OAPHub 웹사이트를 바탕으로 합니다. PromptQuorum은 Dive를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Dive 리뷰: 배포 중인 0.14.3은 12월 보안 변경보다 이전 버전입니다. MCP 데스크톱 앱의 기능, 선택형 클라우드 요금제와 한계를 정리합니다.',
    twitterDescription: 'Dive 리뷰: 무료 MCP 데스크톱 앱. 최신 다운로드는 저장소의 보안 강화보다 이전 버전입니다.',
    audience: '로컬 또는 클라우드 모델로 MCP 도구를 쓰려 하며 먼저 확인할 점을 알고 싶은 사용자를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'dive 리뷰',
    targetKeywords: [
      'dive 리뷰',
      'dive mcp 앱',
      'dive ai 에이전트',
      'openagentplatform dive',
      'mcp 데스크톱 클라이언트 ollama',
      'dive 다운로드',
      'oaphub dive',
    ],
    current_models_mentioned: [
      'ChatGPT',
      'Anthropic',
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Dive는 Windows, macOS, Linux용 무료 MCP 데스크톱 앱으로 Ollama와 클라우드 API를 지원합니다.** **최신 릴리스 0.14.3(2026년 7월 30일)에는 2026년 12월 17일에 커밋된 보안 강화가 포함되어 있지 않습니다.**',
    quickAnswerTop: {
      ko: {
        question: '지금 Dive 현재 버전을 설치해도 됩니까?',
        answer: '설치는 가능하지만 다운로드 파일은 저장소의 최신 보안 작업보다 이전 버전입니다.',
        bullets: [
          '이전 버전에 대한 보안 권고 3건이 공개되어 있으며 각각 수정 버전을 명시합니다.',
          '내장 Bash 도구로 사용자 컴퓨터에서 명령을 실행할 수 있습니다.',
          '클라우드 서비스 OAPHub는 선택 사항입니다.',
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
        label: 'Dive 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'Dive란?',
        anchor: 'what-is-dive',
      },
      {
        label: '다운로드',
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
        label: '한계와 미확인 사항',
        anchor: 'limits',
      },
      {
        label: '경쟁 앱과 대안',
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
            text: 'Dive는 AI 모델이 Model Context Protocol로 도구를 호출하게 해 주는 오픈 소스 데스크톱 프로그램입니다.',
          },
          {
            type: 'plain-terms',
            text: '모델을 고르고 웹 가져오기나 파일 접근 같은 도구를 켜면, 모델이 답변만 하는 것이 아니라 컴퓨터에서 작업도 할 수 있습니다.',
          },
        ],
        items: [
          '가격: 앱은 MIT 라이선스로 무료이며, OAPHub에는 무료 Base 요금제와 월 $20 Pro 요금제가 있습니다.',
          '모델: README에 따르면 ChatGPT, Anthropic, Ollama, OpenAI 호환 엔드포인트를 지원합니다.',
          '설치: macOS와 Linux에서는 Python과 Node.js를 직접 설치해야 합니다.',
          '개발 주체: Open Agent Platform이며 이용약관은 대만 법을 준거법으로 합니다.',
          '활동: 메인 브랜치의 최신 커밋은 2026년 12월 17일입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Dive를 설치, 실행하거나 보안 검증하지 않았습니다. 동작 설명은 프로젝트 측 자료입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Dive 설치 전 확인 사항',
        content: '**Dive에 파일 접근 권한을 주기 전에 릴리스 날짜와 커밋 기록을 비교하십시오.**',
        items: [
          '다운로드 페이지에 없는 내용: 2026년 12월 17일 커밋 3건은 [0.14.3 릴리스 이후의 메인 브랜치에 있습니다](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main). 커밋 설명에 따르면 로컬 API에 실행 시마다 토큰을 요구하고, 딥 링크 MCP 설치를 매번 확인하며, HTML 미리보기를 격리하고, 가져오기 도구의 사설 주소 접근을 차단하고, 종속성을 갱신합니다.',
          '이력: 프로젝트는 [보안 권고 3건](https://github.com/OpenAgentPlatform/Dive/security/advisories)을 공개했습니다. 심각 2건과 높음 1건으로, 0.12.6까지의 원격 코드 실행에 관한 것이며 각각 수정 버전이 있습니다.',
          '주의: 내장 도구는 파일 읽기·쓰기와 명령 실행이 가능하므로 신뢰하는 MCP 서버만 연결하십시오.',
          '대안: [5ire](/ko/power-local-llm/5ire-review), [Jan](/ko/power-local-llm/jan-review), [DeepChat](/ko/power-local-llm/deepchat-review).',
          '이 페이지의 추가 정보: 릴리스와 커밋의 차이, 운영체제별 절차, 요금제 가격을 한곳에 모았습니다.',
        ],
        note: '2026년 12월 25일에 확인했습니다. 더 새로운 릴리스에 변경이 포함될 수 있으니 먼저 Releases 페이지를 확인하십시오.',
      },
      overview: {
        id: 'what-is-dive',
        title: 'Dive란?',
        content: [
          '**Dive는 Model Context Protocol에서 말하는 호스트로, 모델에 도구를 건네는 채팅 창입니다.** README에는 MCP 도구별 켜기·끄기, 사용자 지시문, 여러 API 키, 기록 검색, Skills, 슬래시 명령이 소개되어 있습니다.',
          'OAPHub는 같은 그룹이 제공하는 MCP 도구·모델 호스팅 서비스입니다. README에 따르면 추가 기능이며 로컬 설정은 계속 작동합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드',
        content: [
          '**0.14.3 버전 설치 파일은 OAPHub 다운로드 페이지와 GitHub에 있습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': 'macOS',
            '내용': 'Apple Silicon 및 Intel용 .dmg, Python과 Node.js는 직접 설치',
          },
          {
            '항목': 'Windows',
            '내용': '.exe, README는 더 작은 Tauri 설치 파일을 권장',
          },
          {
            '항목': 'Linux',
            '내용': 'AppImage, deb 또는 rpm, Python과 Node.js는 직접 설치',
          },
          {
            '항목': '웹사이트',
            '내용': '[oaphub.ai](https://oaphub.ai)',
          },
          {
            '항목': '다운로드',
            '내용': '[Releases](https://github.com/OpenAgentPlatform/Dive/releases/latest)',
          },
          {
            '항목': '개인정보 처리방침',
            '내용': '[oaphub.ai/privacy](https://oaphub.ai/privacy)',
          },
          {
            '항목': '소스 코드',
            '내용': '[OpenAgentPlatform/Dive](https://github.com/OpenAgentPlatform/Dive)',
          },
        ],
        note: '검토 버전: 0.14.3, 2026년 7월 30일 공개. 마지막 업데이트: 2026년 12월 17일(메인 브랜치 커밋)이므로 개발 중단 경고는 없습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**README에 나온 기능이며 여기서 테스트한 것은 없습니다.**',
        ],
        items: [
          '**stdio 및 SSE 방식의 MCP**를 지원하며 도구를 하나씩 켜고 끌 수 있습니다.',
          '**내장 도구:** 웹 가져오기, 파일 관리, Bash 명령.',
          '**서버 설치 에이전트**가 MCP 서버 추가와 설정을 돕습니다.',
          '**두 가지 빌드:** Electron 버전과 더 작은 Tauri 버전. macOS용 Tauri는 README에 출시 예정으로 표시되어 있습니다.',
          '**업데이트:** 앱이 새 릴리스를 확인하고 설치합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**로컬에 남는 범위는 선택에 따라 다릅니다.** Ollama를 쓰면 모델이 내 하드웨어에서 실행됩니다. 클라우드 모델을 쓰면 입력 내용이 제공사로 전송되고, MCP 도구는 연결 대상에 데이터를 보낼 수 있습니다.',
          '[OAPHub 개인정보 처리방침](https://oaphub.ai/privacy)(2025년 6월 17일)은 플랫폼과 Dive 앱에 적용된다고 밝힙니다. 계정 정보, IP 주소, 기기 정보, 이용 데이터를 언급하며 개인정보를 판매하지 않는다고 합니다.',
        ],
      },
      limits: {
        id: 'limits',
        title: '한계와 미확인 사항',
        items: [
          '**미검증:** 도구 안정성, 속도, 12월 커밋에 설명된 보호 기능.',
          '**MCP 인증:** README는 MCP 서버 인증이 불안정하다고 안내합니다.',
          '**Linux:** README에 따르면 일부 Ubuntu·Debian은 `--no-sandbox` 옵션이나 시스템 샌드박스 변경이 필요합니다. 사용 전에 따져 보십시오.',
          '**클라우드 가격:** OAPHub는 Pro를 월 $20 또는 연 $192로 표시합니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 앱과 대안',
        columns: [
          '앱',
          '플랫폼',
          '가격 / 라이선스',
          '주요 차이',
        ],
        rows: [
          {
            '앱': '[5ire](/ko/power-local-llm/5ire-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0 (modified)',
            '주요 차이': '로컬 지식 베이스를 갖춘 MCP 클라이언트',
          },
          {
            '앱': '[Jan](/ko/power-local-llm/jan-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0 (variant)',
            '주요 차이': '개인정보를 중시하는 로컬 채팅 앱',
          },
          {
            '앱': '[DeepChat](/ko/power-local-llm/deepchat-review)',
            '플랫폼': 'Windows, Mac, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '주요 차이': '여러 모델 제공사를 지원하는 데스크톱 클라이언트',
          },
        ],
        note: '라이선스, 플랫폼, 릴리스 날짜는 각 프로젝트 페이지에서 확인하십시오. 실측 비교는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Dive를 쓰려면 OAPHub 계정이 필요합니까?',
            a: '아닙니다. 요금 페이지에 따르면 Dive에 다른 MCP 서버를 배치하고 자체 모델 API를 추가할 수 있습니다.',
          },
          {
            q: 'Mac용 Dive Tauri 버전이 있습니까?',
            a: '아직 없습니다. README에 출시 예정으로 되어 있으며 Mac 다운로드는 Electron 버전입니다.',
          },
          {
            q: '인터페이스는 어떤 언어를 지원합니까?',
            a: 'README에 따르면 한국어를 포함해 24개 이상의 언어를 지원합니다.',
          },
          {
            q: '보안 문제는 어디에서 확인합니까?',
            a: 'GitHub 저장소의 보안 권고 페이지에서 공개된 문제와 수정 버전을 볼 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Dive는 기능이 풍부한 오픈 소스 MCP 호스트이며 세 가지 운영체제용 설치 파일을 제공합니다. 명령 실행과 파일 쓰기가 가능하므로, 민감한 데이터에 쓰기 전에 0.14.3 이후 릴리스가 있는지 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Dive README](https://github.com/OpenAgentPlatform/Dive) — 기능, 설치, 플랫폼. 2026년 12월 25일 확인.',
          '[Dive: main vs 0.14.3](https://github.com/OpenAgentPlatform/Dive/compare/v0.14.3...main) — 0.14.3 릴리스 이후 커밋. 2026년 12월 25일 확인.',
          '[Dive security advisories](https://github.com/OpenAgentPlatform/Dive/security/advisories) — 공개된 권고와 수정 버전.',
          '[OAPHub](https://oaphub.ai) — 다운로드·요금·약관 페이지. 2026년 12월 25일 확인.',
          '[OAPHub privacy policy](https://oaphub.ai/privacy) — 2025년 6월 17일 갱신.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[5ire](/ko/power-local-llm/5ire-review) — 로컬 지식 베이스를 갖춘 MCP 클라이언트.',
          '[Jan](/ko/power-local-llm/jan-review) — 로컬 우선 채팅 앱.',
          '[DeepChat](/ko/power-local-llm/deepchat-review) — 여러 제공사를 지원하는 데스크톱 클라이언트.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
