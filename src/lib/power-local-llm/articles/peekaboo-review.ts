// Peekaboo Review: macOS screen capture and UI automation CLI, app and MCP server (OpenClaw)
// Slug: peekaboo-review
// Sources (all read 2026-12-25, no hands-on testing): peekaboo.sh (home, install, permissions, platform-support, providers, configuration, MCP,
// quickstart), github.com/openclaw/Peekaboo (README, LICENSE, docs/commands/agent.md, docs/providers/ollama.md, docs/security.md, releases, issues).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    originalSource: 'https://peekaboo.sh',
    nugget: {
      angle: 'agent defaults point to hosted models',
      fact: 'The provider docs say new generated configurations select GPT-5.6 and Opus 5; on-device use needs an explicit Ollama or LM Studio model.',
      sourceUrl: 'https://peekaboo.sh/providers.html',
      readDate: '2026-12-25',
    },
    title: 'Peekaboo Review: Its Agent Defaults to Cloud Models, Set Up Ollama First',
    seoTitle: 'Peekaboo Defaults to Cloud Models: Set Up Ollama',
    intro: 'Peekaboo is an MIT-licensed macOS command line tool, menu-bar app and MCP server that captures the screen, reads the accessibility tree and clicks and types for you. Version 4.11.1 was released on 23 December 2026 and the code was last updated on 25 December 2026. PromptQuorum has not installed or tested it.',
    metaDescription: 'Peekaboo is a free macOS tool that lets agents see and click apps. New setups select hosted models, so choose Ollama to keep inference on the Mac.',
    twitterDescription: 'Peekaboo is a free macOS tool that lets agents see and click apps. New setups select hosted models, so choose Ollama to keep inference on the Mac.',
    audience: 'Mac users and developers who want an AI agent or script to operate desktop apps.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Peekaboo review',
    targetKeywords: [
      'Peekaboo review',
      'Peekaboo macOS automation',
      'Peekaboo Ollama',
      'Peekaboo MCP',
    ],
    current_models_mentioned: [
      'llama3.1',
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**Peekaboo lets scripts and AI agents see and operate Mac apps, often without bringing them to the front.** **Capture and clicks run locally, but its built-in agent needs a model, and new setups select hosted ones.**',
    quickAnswerTop: {
      en: {
        question: 'Can Peekaboo run with local AI only?',
        answer: 'Yes, per the project: pick a tool-capable Ollama or LM Studio model. With Ollama, disable its cloud features for strictly on-device inference.',
        bullets: [
          'Requires macOS 15 or later.',
          'Needs Screen Recording and Accessibility permission.',
          'Works as a CLI, a menu-bar app and an MCP server.',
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
        label: 'Before You Install Peekaboo',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Peekaboo?',
        anchor: 'what-is-peekaboo',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features in the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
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
            text: 'Peekaboo is a macOS automation tool that numbers on-screen elements so a script or agent can click and type them.',
          },
          {
            type: 'plain-terms',
            text: 'It looks at an app window, finds the buttons and fields, and uses them when you or your agent ask.',
          },
        ],
        items: [
          'Platform: macOS 15 or later only; rewrites for Windows and Linux are separate community projects.',
          'Licence: MIT; releases are signed by the OpenClaw Foundation developer ID.',
          'Local models: Ollama and LM Studio are listed providers.',
          'Risk: it can control your desktop, so review what you allow.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Peekaboo',
        content: '**Check the model setting and the permissions before the first agent run.**',
        items: [
          'Not led with: new generated configurations select GPT-5.6 and Opus 5, per the [provider docs](https://peekaboo.sh/providers.html); name an Ollama model to stay on device.',
          'Reported problem: an [open issue](https://github.com/openclaw/Peekaboo/issues/1332) says Launch at Login can leave the app without a menu bar icon.',
          'Be careful: agent runs read the front window, running apps and a clipboard preview by default ([agent docs](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)); --no-desktop-context skips this.',
          'Alternatives: see the comparison below.',
          'What this page adds: the local-model setup and privacy settings in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Peekaboo.',
      },
      overview: {
        id: 'what-is-peekaboo',
        title: 'What Is Peekaboo?',
        content: [
          '**Peekaboo works through observe-then-act commands: capture a window, choose a numbered element, click or type.** The same tools are available to a built-in agent and to MCP clients such as Codex, Claude Code and Cursor.',
          'The code is maintained under the OpenClaw organization on GitHub; the site names @steipete as author.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Download the app as a signed DMG or install the command line with Homebrew or npm.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac',
            'How to get it': 'Signed DMG from the [latest release](https://github.com/openclaw/Peekaboo/releases/latest), macOS 15 or later',
          },
          {
            Option: 'Command line',
            'How to get it': '`brew install openclaw/tap/peekaboo`',
          },
          {
            Option: 'Server install',
            'How to get it': '`npx -y @steipete/peekaboo` for MCP, Node.js 22 or later',
          },
          {
            Option: 'Website',
            'How to get it': '[peekaboo.sh](https://peekaboo.sh)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)',
          },
          {
            Option: 'Price',
            'How to get it': 'Free; hosted model providers bill separately',
          },
          {
            Option: 'Version',
            'How to get it': '4.11.1 (23 December 2026)',
          },
        ],
        note: 'The app does not put the command on your PATH; install the CLI separately if you need it. Homebrew core’s source-built formula lacks release signing, so the docs recommend the openclaw tap or npm.',
      },
      features: {
        id: 'key-features',
        title: 'Features in the Sources',
        content: [
          '**The features below are described in the project docs and not tested by us.**',
        ],
        items: [
          'Window, screen and menu-bar capture with annotated element maps.',
          'Click, type, scroll, drag, menus and dialogs, often in the background.',
          'A natural-language agent with resumable sessions.',
          'An MCP server over stdio, or opt-in local HTTP with a bearer token.',
          'Allow and deny lists for individual tools.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**With a local Ollama model, prompts and screenshots sent to the model are processed on the Mac.** The docs warn that Ollama cloud-model tags can be offloaded by the local daemon unless cloud features are disabled.',
          'With a hosted provider, that provider receives the requests. New agent sessions are background-only unless you pass --allow-foreground, and the docs say the agent does not get a shell tool.',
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
            App: '[Browser Use](/power-local-llm/browser-use-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Drives a web browser rather than whole macOS apps.',
          },
          {
            App: '[Open Interpreter](/power-local-llm/open-interpreter-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Runs code and controls the computer from a chat.',
          },
          {
            App: '[localdive](/power-local-llm/localdive-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache 2.0',
            'Key difference': 'Cross-platform assistant that looks at the screen and acts with Ollama.',
          },
          {
            App: '[OpenAdapt](/power-local-llm/openadapt-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / MIT',
            'Key difference': 'Records a task once and replays it as a checked program.',
          },
        ],
        note: 'None of these was tested against Peekaboo.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does it work on Windows or Linux?',
            a: 'Not this project. The README links community rewrites called PeekabooWin and PeekabooX.',
          },
          {
            q: 'Do I need an API key?',
            a: 'Not for capture and automation commands, and Ollama needs no key. Hosted providers need their own credentials.',
          },
          {
            q: 'Which local model works?',
            a: 'The agent needs a tool-calling model, so check that the model supports tools. Image analysis needs a vision model.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Peekaboo is an active, free option for Mac users who want agents to operate desktop apps and are ready to manage permissions. Set a local tool-capable model before using it on sensitive screens, and start with background-only runs. We did not test reliability.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Peekaboo](https://peekaboo.sh) — official website',
          '[GitHub](https://github.com/openclaw/Peekaboo) — README, license and commit history',
          '[Releases](https://github.com/openclaw/Peekaboo/releases) — releases, version and dates',
          '[Providers](https://peekaboo.sh/providers.html) — AI providers and local mode',
          '[Permissions](https://peekaboo.sh/permissions.html) — permissions and system requirements',
          '[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — local model setup and requirements',
          '[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — agent and tool safety limits',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Browser Use](/power-local-llm/browser-use-review)',
          '[Open Interpreter](/power-local-llm/open-interpreter-review)',
          '[localdive](/power-local-llm/localdive-review)',
          '[OpenAdapt](/power-local-llm/openadapt-review)',
          '[Local AI Software Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Peekaboo Review: Its Agent Defaults to Cloud Models, Set Up Ollama First',
      description: 'Peekaboo is a free macOS tool that lets agents see and click apps. New setups select hosted models, so choose Ollama to keep inference on the Mac.',
      url: 'https://www.promptquorum.com/power-local-llm/peekaboo-review',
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
          name: 'Peekaboo',
        },
        {
          '@type': 'Thing',
          name: 'macOS automation',
        },
        {
          '@type': 'Thing',
          name: 'MCP server',
        },
        {
          '@type': 'Thing',
          name: 'Local AI agent',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/peekaboo-review',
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
          name: 'Peekaboo Review',
          item: 'https://www.promptquorum.com/power-local-llm/peekaboo-review',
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
    title: 'Peekaboo Test: Der Agent nutzt standardmäßig Cloud-Modelle, erst Ollama einrichten',
    seoTitle: 'Peekaboo nutzt Cloud-Modelle: Erst Ollama einrichten',
    intro: 'Peekaboo ist ein macOS-Werkzeug unter MIT-Lizenz: Kommandozeile, Menüleisten-App und MCP-Server. Es nimmt den Bildschirm auf, liest den Accessibility-Baum und klickt und tippt für Sie. Version 4.11.1 erschien am 23. Dezember 2026, der Code wurde zuletzt am 25. Dezember 2026 aktualisiert. PromptQuorum hat es weder installiert noch getestet.',
    metaDescription: 'Peekaboo ist ein kostenloses macOS-Werkzeug, mit dem Agenten Apps sehen und bedienen. Neue Setups wählen Cloud-Modelle; lokal geht es mit Ollama.',
    twitterDescription: 'Peekaboo ist ein kostenloses macOS-Werkzeug, mit dem Agenten Apps sehen und bedienen. Neue Setups wählen Cloud-Modelle; lokal geht es mit Ollama.',
    audience: 'Mac-Nutzer und Entwickler, die einen KI-Agenten oder Skripte Desktop-Apps bedienen lassen wollen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Peekaboo Test',
    targetKeywords: [
      'Peekaboo Test',
      'Peekaboo macOS Automatisierung',
      'Peekaboo Ollama',
      'Peekaboo MCP',
    ],
    current_models_mentioned: [
      'llama3.1',
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**Peekaboo lässt Skripte und KI-Agenten Mac-Apps sehen und bedienen, oft ohne sie in den Vordergrund zu holen.** **Aufnahme und Klicks laufen lokal, der eingebaute Agent braucht jedoch ein Modell, und neue Setups wählen gehostete.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Peekaboo ausschließlich mit lokaler KI?',
        answer: 'Laut Projekt ja: Wählen Sie ein werkzeugfähiges Ollama- oder LM-Studio-Modell. Bei Ollama sollten Sie die Cloud-Funktionen abschalten, damit die Inferenz strikt auf dem Gerät bleibt.',
        bullets: [
          'Erfordert macOS 15 oder neuer.',
          'Braucht die Rechte Bildschirmaufnahme und Bedienungshilfen.',
          'Nutzbar als CLI, Menüleisten-App und MCP-Server.',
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
        label: 'Bevor Sie Peekaboo installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Peekaboo?',
        anchor: 'what-is-peekaboo',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen laut Quellen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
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
            text: 'Peekaboo ist ein Automatisierungswerkzeug für macOS, das Bildschirmelemente nummeriert, damit Skript oder Agent sie anklicken und beschriften können.',
          },
          {
            type: 'plain-terms',
            text: 'Es betrachtet ein App-Fenster, findet Schaltflächen und Felder und bedient sie, wenn Sie oder Ihr Agent es verlangen.',
          },
        ],
        items: [
          'Plattform: nur macOS ab 15; Neufassungen für Windows und Linux sind eigene Community-Projekte.',
          'Lizenz: MIT; Releases sind mit der Developer-ID der OpenClaw Foundation signiert.',
          'Lokale Modelle: Ollama und LM Studio gehören zu den Anbietern.',
          'Risiko: Es kann Ihren Desktop steuern, prüfen Sie also die Freigaben.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Peekaboo installieren',
        content: '**Prüfen Sie Modelleinstellung und Rechte vor dem ersten Agentenlauf.**',
        items: [
          'Nicht im Vordergrund: Neu erzeugte Konfigurationen wählen laut [Anbieter-Doku](https://peekaboo.sh/providers.html) GPT-5.6 und Opus 5; nennen Sie ein Ollama-Modell, um lokal zu bleiben.',
          'Gemeldetes Problem: Laut einem [offenen Issue](https://github.com/openclaw/Peekaboo/issues/1332) kann „Beim Anmelden starten“ die App ohne Menüleisten-Symbol zurücklassen.',
          'Vorsicht: Agentenläufe lesen standardmäßig das vordere Fenster, laufende Apps und eine Vorschau der Zwischenablage ([Agent-Doku](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)); --no-desktop-context überspringt das.',
          'Alternativen: siehe den Vergleich weiter unten.',
          'Was diese Seite ergänzt: Einrichtung lokaler Modelle und Datenschutzeinstellungen an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Peekaboo nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-peekaboo',
        title: 'Was ist Peekaboo?',
        content: [
          '**Peekaboo arbeitet nach dem Muster Beobachten und Handeln: Fenster aufnehmen, ein nummeriertes Element wählen, klicken oder tippen.** Dieselben Werkzeuge stehen einem eingebauten Agenten und MCP-Clients wie Codex, Claude Code und Cursor zur Verfügung.',
          'Der Code wird in der GitHub-Organisation OpenClaw gepflegt; die Website nennt @steipete als Autor.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Die App gibt es als signiertes DMG, die Kommandozeile über Homebrew oder npm.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie es',
        ],
        rows: [
          {
            Option: 'Mac',
            'So bekommen Sie es': 'Signiertes DMG aus dem [neuesten Release](https://github.com/openclaw/Peekaboo/releases/latest), ab macOS 15',
          },
          {
            Option: 'Kommandozeile',
            'So bekommen Sie es': '`brew install openclaw/tap/peekaboo`',
          },
          {
            Option: 'Server-Installation',
            'So bekommen Sie es': '`npx -y @steipete/peekaboo` für MCP, ab Node.js 22',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[peekaboo.sh](https://peekaboo.sh)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)',
          },
          {
            Option: 'Preis',
            'So bekommen Sie es': 'Kostenlos; gehostete Modellanbieter rechnen separat ab',
          },
          {
            Option: 'Version',
            'So bekommen Sie es': '4.11.1 (23. Dezember 2026)',
          },
        ],
        note: 'Die App legt den Befehl nicht in den PATH; die CLI wird bei Bedarf separat installiert. Der aus Quellcode gebauten Formel in Homebrew core fehlt die Release-Signatur, daher empfiehlt die Doku den openclaw-Tap oder npm.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Die folgenden Funktionen stammen aus der Projektdokumentation und wurden von uns nicht getestet.**',
        ],
        items: [
          'Aufnahme von Fenstern, Bildschirm und Menüleiste mit annotierten Elementkarten.',
          'Klicken, Tippen, Scrollen, Ziehen, Menüs und Dialoge, oft im Hintergrund.',
          'Ein Agent in natürlicher Sprache mit fortsetzbaren Sitzungen.',
          'Ein MCP-Server über stdio oder optional über lokales HTTP mit Bearer-Token.',
          'Erlaubnis- und Sperrlisten für einzelne Werkzeuge.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Mit einem lokalen Ollama-Modell werden die an das Modell gesendeten Prompts und Screenshots auf dem Mac verarbeitet.** Die Doku warnt, dass Ollama-Cloud-Tags über den lokalen Dienst ausgelagert werden können, solange die Cloud-Funktionen aktiv sind.',
          'Bei einem gehosteten Anbieter erhält dieser die Anfragen. Neue Agentensitzungen arbeiten nur im Hintergrund, sofern Sie nicht --allow-foreground angeben, und laut Doku bekommt der Agent kein Shell-Werkzeug.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Konkurrenten und Alternativen',
        columns: [
          'App',
          'Plattformen',
          'Preis / Lizenz',
          'Unterschied',
        ],
        rows: [
          {
            App: '[Browser Use](/de/power-local-llm/browser-use-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / MIT',
            Unterschied: 'Steuert einen Webbrowser statt ganzer macOS-Apps.',
          },
          {
            App: '[Open Interpreter](/de/power-local-llm/open-interpreter-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            Unterschied: 'Führt Code aus und bedient den Computer aus einem Chat heraus.',
          },
          {
            App: '[localdive](/de/power-local-llm/localdive-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0',
            Unterschied: 'Plattformübergreifender Assistent, der den Bildschirm betrachtet und mit Ollama handelt.',
          },
          {
            App: '[OpenAdapt](/de/power-local-llm/openadapt-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / MIT',
            Unterschied: 'Zeichnet eine Aufgabe einmal auf und spielt sie als geprüftes Programm ab.',
          },
        ],
        note: 'Keine davon wurde gegen Peekaboo getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Läuft es unter Windows oder Linux?',
            a: 'Nicht dieses Projekt. Die README verlinkt die Community-Neufassungen PeekabooWin und PeekabooX.',
          },
          {
            q: 'Brauche ich einen API-Schlüssel?',
            a: 'Für Aufnahme- und Steuerbefehle nicht, und Ollama braucht keinen. Gehostete Anbieter verlangen eigene Zugangsdaten.',
          },
          {
            q: 'Welches lokale Modell passt?',
            a: 'Der Agent braucht ein Modell mit Tool Calling; prüfen Sie diese Unterstützung. Für Bildanalyse ist ein Vision-Modell nötig.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Peekaboo ist eine aktive, kostenlose Option für Mac-Nutzer, die Agenten Desktop-Apps bedienen lassen wollen und die Rechte verwalten. Stellen Sie vor sensiblen Bildschirmen ein lokales, werkzeugfähiges Modell ein und beginnen Sie im Hintergrundmodus. Die Zuverlässigkeit haben wir nicht getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Peekaboo](https://peekaboo.sh) — offizielle Website',
          '[GitHub](https://github.com/openclaw/Peekaboo) — README, Lizenz und Commit-Verlauf',
          '[Releases](https://github.com/openclaw/Peekaboo/releases) — Releases, Version und Daten',
          '[Providers](https://peekaboo.sh/providers.html) — KI-Anbieter und lokaler Modus',
          '[Permissions](https://peekaboo.sh/permissions.html) — Berechtigungen und Systemanforderungen',
          '[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — Einrichtung lokaler Modelle und Anforderungen',
          '[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — Grenzen für Agent und Werkzeuge',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Browser Use](/de/power-local-llm/browser-use-review)',
          '[Open Interpreter](/de/power-local-llm/open-interpreter-review)',
          '[localdive](/de/power-local-llm/localdive-review)',
          '[OpenAdapt](/de/power-local-llm/openadapt-review)',
          '[Verzeichnis für Software für lokale KI](/de/directory)',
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
    title: 'Peekaboo : l’agent vise des modèles cloud par défaut, configurez d’abord Ollama',
    seoTitle: 'Peekaboo vise le cloud : configurez d’abord Ollama',
    intro: 'Peekaboo est un outil macOS sous licence MIT : ligne de commande, application de barre des menus et serveur MCP. Il capture l’écran, lit l’arbre d’accessibilité, clique et saisit à votre place. La version 4.11.1 date du 23 décembre 2026 et le code a été mis à jour le 25 décembre 2026. PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Peekaboo, outil macOS gratuit, laisse les agents voir et piloter les apps. Les nouveaux réglages visent des modèles hébergés : choisissez Ollama.',
    twitterDescription: 'Peekaboo, outil macOS gratuit, laisse les agents voir et piloter les apps. Les nouveaux réglages visent des modèles hébergés : choisissez Ollama.',
    audience: 'Utilisateurs de Mac et développeurs qui veulent qu’un agent d’IA ou un script manipule des applications de bureau.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Peekaboo',
    targetKeywords: [
      'avis Peekaboo',
      'Peekaboo automatisation macOS',
      'Peekaboo Ollama',
      'Peekaboo MCP',
    ],
    current_models_mentioned: [
      'llama3.1',
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**Peekaboo permet aux scripts et agents d’IA de voir et piloter les apps Mac, souvent sans les mettre au premier plan.** **Capture et clics restent locaux, mais l’agent intégré exige un modèle et les nouveaux réglages en choisissent d’hébergés.**',
    quickAnswerTop: {
      fr: {
        question: 'Peekaboo peut-il fonctionner uniquement avec une IA locale ?',
        answer: 'Oui selon le projet : choisissez un modèle Ollama ou LM Studio compatible avec les outils. Avec Ollama, désactivez les fonctions cloud pour une inférence strictement sur l’appareil.',
        bullets: [
          'Nécessite macOS 15 ou plus récent.',
          'Demande les autorisations Enregistrement de l’écran et Accessibilité.',
          'S’utilise en CLI, en app de barre des menus et en serveur MCP.',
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
        label: 'Avant d’installer Peekaboo',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Peekaboo ?',
        anchor: 'what-is-peekaboo',
      },
      {
        label: 'Se procurer l’application',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions décrites par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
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
            text: 'Peekaboo est un outil d’automatisation macOS qui numérote les éléments à l’écran pour qu’un script ou un agent les actionne.',
          },
          {
            type: 'plain-terms',
            text: 'Il regarde une fenêtre, repère boutons et champs, puis les utilise quand vous ou votre agent le demandez.',
          },
        ],
        items: [
          'Plateforme : macOS 15 ou plus uniquement ; les versions Windows et Linux sont des projets communautaires distincts.',
          'Licence : MIT ; les versions sont signées avec l’identifiant développeur de l’OpenClaw Foundation.',
          'Modèles locaux : Ollama et LM Studio figurent parmi les fournisseurs.',
          'Risque : il peut piloter votre bureau, vérifiez donc les autorisations.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Peekaboo',
        content: '**Vérifiez le modèle configuré et les autorisations avant le premier lancement de l’agent.**',
        items: [
          'Peu mis en avant : selon la [documentation des fournisseurs](https://peekaboo.sh/providers.html), les nouvelles configurations choisissent GPT-5.6 et Opus 5 ; indiquez un modèle Ollama pour rester en local.',
          'Problème signalé : un [ticket ouvert](https://github.com/openclaw/Peekaboo/issues/1332) indique que le lancement à l’ouverture de session peut laisser l’app sans icône de menu.',
          'Prudence : par défaut, l’agent lit la fenêtre active, les apps ouvertes et un aperçu du presse-papiers ([documentation](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)) ; --no-desktop-context évite cela.',
          'Alternatives : voir la comparaison plus bas.',
          'Ce que cette page ajoute : configuration locale et réglages de confidentialité au même endroit.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Peekaboo.',
      },
      overview: {
        id: 'what-is-peekaboo',
        title: 'Qu’est-ce que Peekaboo ?',
        content: [
          '**Peekaboo suit le principe observer puis agir : capturer une fenêtre, choisir un élément numéroté, cliquer ou saisir.** Les mêmes outils servent à un agent intégré et aux clients MCP comme Codex, Claude Code et Cursor.',
          'Le code est maintenu dans l’organisation OpenClaw sur GitHub ; le site nomme @steipete comme auteur.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se procurer l’application',
        content: [
          '**Téléchargez l’app en DMG signé ou installez la ligne de commande avec Homebrew ou npm.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac',
            'Comment l’obtenir': 'DMG signé depuis la [dernière version](https://github.com/openclaw/Peekaboo/releases/latest), macOS 15 ou plus',
          },
          {
            Option: 'Ligne de commande',
            'Comment l’obtenir': '`brew install openclaw/tap/peekaboo`',
          },
          {
            Option: 'Installation serveur',
            'Comment l’obtenir': '`npx -y @steipete/peekaboo` pour MCP, Node.js 22 ou plus',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[peekaboo.sh](https://peekaboo.sh)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit ; les fournisseurs hébergés facturent à part',
          },
          {
            Option: 'Version',
            'Comment l’obtenir': '4.11.1 (23 décembre 2026)',
          },
        ],
        note: 'L’app n’ajoute pas la commande au PATH ; installez la CLI à part si besoin. La formule Homebrew core compilée depuis les sources n’a pas la signature de version, d’où la recommandation du tap openclaw ou de npm.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions décrites par les sources',
        content: [
          '**Les fonctions ci-dessous viennent de la documentation du projet et ne sont pas testées par nous.**',
        ],
        items: [
          'Capture de fenêtres, d’écran et de barre des menus avec cartes d’éléments annotées.',
          'Clic, saisie, défilement, glisser, menus et dialogues, souvent en arrière-plan.',
          'Un agent en langage naturel avec sessions reprenables.',
          'Un serveur MCP en stdio, ou en HTTP local facultatif avec jeton.',
          'Listes d’autorisation et d’interdiction par outil.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Avec un modèle Ollama local, les prompts et captures envoyés au modèle sont traités sur le Mac.** La documentation prévient que les étiquettes cloud d’Ollama peuvent être déportées par le service local tant que le cloud reste activé.',
          'Avec un fournisseur hébergé, c’est lui qui reçoit les requêtes. Les nouvelles sessions restent en arrière-plan sauf avec --allow-foreground, et la documentation indique que l’agent n’a pas d’outil shell.',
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
          'Différence clé',
        ],
        rows: [
          {
            Application: '[Browser Use](/fr/power-local-llm/browser-use-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / MIT',
            'Différence clé': 'Pilote un navigateur web plutôt que des apps macOS entières.',
          },
          {
            Application: '[Open Interpreter](/fr/power-local-llm/open-interpreter-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence clé': 'Exécute du code et contrôle l’ordinateur depuis une discussion.',
          },
          {
            Application: '[localdive](/fr/power-local-llm/localdive-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0',
            'Différence clé': 'Assistant multiplateforme qui regarde l’écran et agit avec Ollama.',
          },
          {
            Application: '[OpenAdapt](/fr/power-local-llm/openadapt-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / MIT',
            'Différence clé': 'Enregistre une tâche puis la rejoue en programme vérifié.',
          },
        ],
        note: 'Aucune n’a été testée face à Peekaboo.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Fonctionne-t-il sous Windows ou Linux ?',
            a: 'Pas ce projet. Le README renvoie vers les réécritures communautaires PeekabooWin et PeekabooX.',
          },
          {
            q: 'Faut-il une clé d’API ?',
            a: 'Pas pour les commandes de capture et d’automatisation, et Ollama n’en demande pas. Les fournisseurs hébergés exigent leurs identifiants.',
          },
          {
            q: 'Quel modèle local convient ?',
            a: 'L’agent a besoin d’un modèle gérant les appels d’outils ; vérifiez ce point. L’analyse d’image demande un modèle de vision.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Peekaboo est une option gratuite et active pour les utilisateurs de Mac qui veulent confier des apps de bureau à un agent et gérer les autorisations. Réglez un modèle local compatible outils avant tout écran sensible et commencez en arrière-plan. Nous n’avons pas testé sa fiabilité.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Peekaboo](https://peekaboo.sh) — site officiel',
          '[GitHub](https://github.com/openclaw/Peekaboo) — README, licence et historique des commits',
          '[Releases](https://github.com/openclaw/Peekaboo/releases) — versions publiées et dates',
          '[Providers](https://peekaboo.sh/providers.html) — fournisseurs d’IA et mode local',
          '[Permissions](https://peekaboo.sh/permissions.html) — autorisations et configuration requise',
          '[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — configuration des modèles locaux et prérequis',
          '[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — limites de sécurité de l’agent et des outils',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Browser Use](/fr/power-local-llm/browser-use-review)',
          '[Open Interpreter](/fr/power-local-llm/open-interpreter-review)',
          '[localdive](/fr/power-local-llm/localdive-review)',
          '[OpenAdapt](/fr/power-local-llm/openadapt-review)',
          '[Annuaire des logiciels d’IA locale](/fr/directory)',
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
    title: 'Peekaboo: su agente apunta a modelos en la nube, configura antes Ollama',
    seoTitle: 'Peekaboo apunta a la nube: configura antes Ollama',
    intro: 'Peekaboo es una herramienta de macOS con licencia MIT: línea de comandos, app de barra de menús y servidor MCP. Captura la pantalla, lee el árbol de accesibilidad y hace clic y escribe por ti. La versión 4.11.1 salió el 23 de diciembre de 2026 y el código se actualizó el 25 de diciembre de 2026. PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'Peekaboo es una herramienta gratuita de macOS para que agentes vean y manejen apps. La configuración nueva elige modelos en la nube; usa Ollama.',
    twitterDescription: 'Peekaboo es una herramienta gratuita de macOS para que agentes vean y manejen apps. La configuración nueva elige modelos en la nube; usa Ollama.',
    audience: 'Usuarios de Mac y desarrolladores que quieren que un agente de IA o un script maneje apps de escritorio.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Peekaboo',
    targetKeywords: [
      'reseña de Peekaboo',
      'Peekaboo automatización macOS',
      'Peekaboo Ollama',
      'Peekaboo MCP',
    ],
    current_models_mentioned: [
      'llama3.1',
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**Peekaboo permite que scripts y agentes de IA vean y manejen apps de Mac, a menudo sin traerlas al frente.** **La captura y los clics son locales, pero su agente integrado necesita un modelo y las configuraciones nuevas eligen modelos alojados.**',
    quickAnswerTop: {
      es: {
        question: '¿Puede Peekaboo funcionar solo con IA local?',
        answer: 'Según el proyecto, sí: elige un modelo de Ollama o LM Studio con uso de herramientas. Con Ollama, desactiva sus funciones en la nube para que la inferencia quede en el equipo.',
        bullets: [
          'Requiere macOS 15 o posterior.',
          'Necesita permisos de grabación de pantalla y accesibilidad.',
          'Funciona como CLI, app de barra de menús y servidor MCP.',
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
        label: 'Antes de instalar Peekaboo',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Peekaboo?',
        anchor: 'what-is-peekaboo',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones según las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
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
            text: 'Peekaboo es una herramienta de automatización para macOS que numera los elementos en pantalla para que un script o agente los pulse o escriba.',
          },
          {
            type: 'plain-terms',
            text: 'Mira la ventana de una app, encuentra botones y campos y los usa cuando tú o tu agente lo pedís.',
          },
        ],
        items: [
          'Plataforma: solo macOS 15 o posterior; las versiones para Windows y Linux son proyectos comunitarios aparte.',
          'Licencia: MIT; las versiones se firman con el identificador de desarrollador de OpenClaw Foundation.',
          'Modelos locales: Ollama y LM Studio figuran entre los proveedores.',
          'Riesgo: puede controlar tu escritorio, así que revisa lo que permites.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Peekaboo',
        content: '**Revisa el modelo configurado y los permisos antes de la primera ejecución del agente.**',
        items: [
          'Poco destacado: según la [documentación de proveedores](https://peekaboo.sh/providers.html), las configuraciones nuevas eligen GPT-5.6 y Opus 5; indica un modelo de Ollama para quedarte en local.',
          'Problema notificado: una [incidencia abierta](https://github.com/openclaw/Peekaboo/issues/1332) dice que el inicio al entrar en la sesión puede dejar la app sin icono en la barra.',
          'Cuidado: por defecto el agente lee la ventana activa, las apps abiertas y una vista previa del portapapeles ([documentación](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)); --no-desktop-context lo omite.',
          'Alternativas: consulta la comparación más abajo.',
          'Qué aporta esta página: la configuración local y los ajustes de privacidad en un solo sitio.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Peekaboo.',
      },
      overview: {
        id: 'what-is-peekaboo',
        title: '¿Qué es Peekaboo?',
        content: [
          '**Peekaboo sigue el patrón observar y actuar: capturar una ventana, elegir un elemento numerado, hacer clic o escribir.** Las mismas herramientas están disponibles para un agente integrado y para clientes MCP como Codex, Claude Code y Cursor.',
          'El código se mantiene en la organización OpenClaw de GitHub; el sitio nombra a @steipete como autor.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Descarga la app como DMG firmado o instala la línea de comandos con Homebrew o npm.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Mac',
            'Cómo conseguirlo': 'DMG firmado de la [última versión](https://github.com/openclaw/Peekaboo/releases/latest), macOS 15 o posterior',
          },
          {
            Opción: 'Línea de comandos',
            'Cómo conseguirlo': '`brew install openclaw/tap/peekaboo`',
          },
          {
            Opción: 'Instalación de servidor',
            'Cómo conseguirlo': '`npx -y @steipete/peekaboo` para MCP, Node.js 22 o posterior',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[peekaboo.sh](https://peekaboo.sh)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)',
          },
          {
            Opción: 'Precio',
            'Cómo conseguirlo': 'Gratis; los proveedores en la nube cobran aparte',
          },
          {
            Opción: 'Versión',
            'Cómo conseguirlo': '4.11.1 (23 de diciembre de 2026)',
          },
        ],
        note: 'La app no añade el comando al PATH; instala la CLI aparte si la necesitas. La fórmula de Homebrew core compilada desde el código no lleva la firma de versión, por eso la documentación recomienda el tap de openclaw o npm.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones según las fuentes',
        content: [
          '**Las funciones siguientes aparecen en la documentación del proyecto y no las hemos probado.**',
        ],
        items: [
          'Captura de ventanas, pantalla y barra de menús con mapas de elementos anotados.',
          'Clic, escritura, desplazamiento, arrastre, menús y diálogos, a menudo en segundo plano.',
          'Un agente en lenguaje natural con sesiones reanudables.',
          'Servidor MCP por stdio, o HTTP local opcional con token.',
          'Listas de permitidos y bloqueados por herramienta.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Con un modelo local de Ollama, los prompts y capturas enviados al modelo se procesan en el Mac.** La documentación advierte que las etiquetas en la nube de Ollama pueden derivarse desde el servicio local si la nube sigue activa.',
          'Con un proveedor alojado, este recibe las peticiones. Las sesiones nuevas son solo en segundo plano salvo que uses --allow-foreground, y según la documentación el agente no tiene herramienta de shell.',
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
            App: '[Browser Use](/es/power-local-llm/browser-use-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia clave': 'Controla un navegador web en lugar de apps completas de macOS.',
          },
          {
            App: '[Open Interpreter](/es/power-local-llm/open-interpreter-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Ejecuta código y controla el equipo desde un chat.',
          },
          {
            App: '[localdive](/es/power-local-llm/localdive-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0',
            'Diferencia clave': 'Asistente multiplataforma que mira la pantalla y actúa con Ollama.',
          },
          {
            App: '[OpenAdapt](/es/power-local-llm/openadapt-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / MIT',
            'Diferencia clave': 'Graba una tarea y la reproduce como programa verificado.',
          },
        ],
        note: 'Ninguna se ha probado frente a Peekaboo.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona en Windows o Linux?',
            a: 'Este proyecto no. El README enlaza las reescrituras comunitarias PeekabooWin y PeekabooX.',
          },
          {
            q: '¿Necesito una clave de API?',
            a: 'No para los comandos de captura y automatización, y Ollama no la pide. Los proveedores alojados requieren sus credenciales.',
          },
          {
            q: '¿Qué modelo local sirve?',
            a: 'El agente necesita un modelo con llamadas a herramientas; compruébalo. El análisis de imágenes requiere un modelo de visión.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Peekaboo es una opción gratuita y activa para usuarios de Mac que quieren que un agente maneje apps de escritorio y están dispuestos a gestionar permisos. Elige un modelo local con herramientas antes de pantallas sensibles y empieza en segundo plano. No hemos probado su fiabilidad.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Peekaboo](https://peekaboo.sh) — sitio oficial',
          '[GitHub](https://github.com/openclaw/Peekaboo) — README, licencia e historial de commits',
          '[Releases](https://github.com/openclaw/Peekaboo/releases) — versiones y fechas',
          '[Providers](https://peekaboo.sh/providers.html) — proveedores de IA y modo local',
          '[Permissions](https://peekaboo.sh/permissions.html) — permisos y requisitos',
          '[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — modelos locales y requisitos',
          '[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — límites de seguridad del agente',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Browser Use](/es/power-local-llm/browser-use-review)',
          '[Open Interpreter](/es/power-local-llm/open-interpreter-review)',
          '[localdive](/es/power-local-llm/localdive-review)',
          '[OpenAdapt](/es/power-local-llm/openadapt-review)',
          '[Directorio de software de IA local](/es/directory)',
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
    title: 'Peekaboo: o agente usa modelos na nuvem por padrão, configure o Ollama antes',
    seoTitle: 'Peekaboo mira a nuvem: configure o Ollama primeiro',
    intro: 'Peekaboo é uma ferramenta de macOS sob licença MIT: linha de comando, app de barra de menus e servidor MCP. Ela captura a tela, lê a árvore de acessibilidade, clica e digita por você. A versão 4.11.1 saiu em 23 de dezembro de 2026 e o código foi atualizado em 25 de dezembro de 2026. A PromptQuorum não a instalou nem testou.',
    metaDescription: 'Peekaboo é uma ferramenta gratuita de macOS para agentes verem e operarem apps. Configurações novas escolhem a nuvem; para uso local, use Ollama.',
    twitterDescription: 'Peekaboo é uma ferramenta gratuita de macOS para agentes verem e operarem apps. Configurações novas escolhem a nuvem; para uso local, use Ollama.',
    audience: 'Usuários de Mac e desenvolvedores que querem que um agente de IA ou script opere apps de desktop.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Peekaboo',
    targetKeywords: [
      'análise do Peekaboo',
      'Peekaboo automação macOS',
      'Peekaboo Ollama',
      'Peekaboo MCP',
    ],
    current_models_mentioned: [
      'llama3.1',
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**O Peekaboo permite que scripts e agentes de IA vejam e operem apps do Mac, muitas vezes sem trazê-los para frente.** **Captura e cliques são locais, mas o agente embutido precisa de um modelo, e configurações novas escolhem modelos hospedados.**',
    quickAnswerTop: {
      pt: {
        question: 'O Peekaboo funciona só com IA local?',
        answer: 'Segundo o projeto, sim: escolha um modelo do Ollama ou LM Studio com suporte a ferramentas. No Ollama, desative os recursos de nuvem para manter a inferência no aparelho.',
        bullets: [
          'Exige macOS 15 ou superior.',
          'Precisa das permissões de Gravação de Tela e Acessibilidade.',
          'Funciona como CLI, app de barra de menus e servidor MCP.',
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
        label: 'Antes de instalar o Peekaboo',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Peekaboo?',
        anchor: 'what-is-peekaboo',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos segundo as fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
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
            text: 'O Peekaboo é uma ferramenta de automação do macOS que numera elementos na tela para um script ou agente clicar e digitar neles.',
          },
          {
            type: 'plain-terms',
            text: 'Ele olha a janela de um app, encontra botões e campos e os usa quando você ou seu agente pedem.',
          },
        ],
        items: [
          'Plataforma: apenas macOS 15 ou superior; as versões para Windows e Linux são projetos comunitários separados.',
          'Licença: MIT; as versões são assinadas com o ID de desenvolvedor da OpenClaw Foundation.',
          'Modelos locais: Ollama e LM Studio estão entre os provedores.',
          'Risco: ele pode controlar sua área de trabalho, então revise o que permite.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Peekaboo',
        content: '**Confira o modelo configurado e as permissões antes da primeira execução do agente.**',
        items: [
          'Pouco destacado: segundo a [documentação de provedores](https://peekaboo.sh/providers.html), configurações novas escolhem GPT-5.6 e Opus 5; indique um modelo do Ollama para ficar local.',
          'Problema relatado: uma [issue aberta](https://github.com/openclaw/Peekaboo/issues/1332) diz que o início no login pode deixar o app sem ícone na barra de menus.',
          'Atenção: por padrão o agente lê a janela ativa, os apps abertos e uma prévia da área de transferência ([documentação](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)); --no-desktop-context evita isso.',
          'Alternativas: veja a comparação abaixo.',
          'O que esta página acrescenta: a configuração local e os ajustes de privacidade em um só lugar.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Peekaboo.',
      },
      overview: {
        id: 'what-is-peekaboo',
        title: 'O que é o Peekaboo?',
        content: [
          '**O Peekaboo segue o padrão observar e agir: capturar uma janela, escolher um elemento numerado, clicar ou digitar.** As mesmas ferramentas servem a um agente embutido e a clientes MCP como Codex, Claude Code e Cursor.',
          'O código é mantido na organização OpenClaw no GitHub; o site cita @steipete como autor.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Baixe o app como DMG assinado ou instale a linha de comando com Homebrew ou npm.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Mac',
            'Como obter': 'DMG assinado da [versão mais recente](https://github.com/openclaw/Peekaboo/releases/latest), macOS 15 ou superior',
          },
          {
            Opção: 'Linha de comando',
            'Como obter': '`brew install openclaw/tap/peekaboo`',
          },
          {
            Opção: 'Instalação de servidor',
            'Como obter': '`npx -y @steipete/peekaboo` para MCP, Node.js 22 ou superior',
          },
          {
            Opção: 'Site',
            'Como obter': '[peekaboo.sh](https://peekaboo.sh)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)',
          },
          {
            Opção: 'Preço',
            'Como obter': 'Grátis; provedores em nuvem cobram à parte',
          },
          {
            Opção: 'Versão',
            'Como obter': '4.11.1 (23 de dezembro de 2026)',
          },
        ],
        note: 'O app não coloca o comando no PATH; instale a CLI separadamente se precisar. A fórmula do Homebrew core compilada do código não tem a assinatura de versão, por isso a documentação recomenda o tap openclaw ou o npm.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos segundo as fontes',
        content: [
          '**Os recursos abaixo estão na documentação do projeto e não foram testados por nós.**',
        ],
        items: [
          'Captura de janelas, tela e barra de menus com mapas de elementos anotados.',
          'Clicar, digitar, rolar, arrastar, menus e diálogos, muitas vezes em segundo plano.',
          'Um agente em linguagem natural com sessões retomáveis.',
          'Servidor MCP por stdio, ou HTTP local opcional com token.',
          'Listas de permissão e bloqueio por ferramenta.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Com um modelo local do Ollama, os prompts e capturas enviados ao modelo são processados no Mac.** A documentação alerta que as tags de nuvem do Ollama podem ser encaminhadas pelo serviço local enquanto a nuvem estiver ativa.',
          'Com um provedor hospedado, é ele que recebe os pedidos. Novas sessões ficam só em segundo plano, a menos que você use --allow-foreground, e a documentação diz que o agente não recebe ferramenta de shell.',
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
            App: '[Browser Use](/pt/power-local-llm/browser-use-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / MIT',
            'Diferença principal': 'Controla um navegador web em vez de apps inteiros do macOS.',
          },
          {
            App: '[Open Interpreter](/pt/power-local-llm/open-interpreter-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença principal': 'Executa código e controla o computador a partir de um chat.',
          },
          {
            App: '[localdive](/pt/power-local-llm/localdive-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0',
            'Diferença principal': 'Assistente multiplataforma que olha a tela e age com o Ollama.',
          },
          {
            App: '[OpenAdapt](/pt/power-local-llm/openadapt-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / MIT',
            'Diferença principal': 'Grava uma tarefa e a repete como programa verificado.',
          },
        ],
        note: 'Nenhuma foi testada contra o Peekaboo.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Funciona no Windows ou Linux?',
            a: 'Este projeto não. O README aponta para as reescritas comunitárias PeekabooWin e PeekabooX.',
          },
          {
            q: 'Preciso de chave de API?',
            a: 'Não para os comandos de captura e automação, e o Ollama não pede. Provedores hospedados exigem as próprias credenciais.',
          },
          {
            q: 'Qual modelo local serve?',
            a: 'O agente precisa de um modelo com chamada de ferramentas; verifique isso. A análise de imagem pede um modelo de visão.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Peekaboo é uma opção gratuita e ativa para usuários de Mac que querem um agente operando apps de desktop e estão dispostos a gerenciar permissões. Configure um modelo local com ferramentas antes de telas sensíveis e comece em segundo plano. Não testamos a confiabilidade.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Peekaboo](https://peekaboo.sh) — site oficial',
          '[GitHub](https://github.com/openclaw/Peekaboo) — README, licença e histórico de commits',
          '[Releases](https://github.com/openclaw/Peekaboo/releases) — versões e datas',
          '[Providers](https://peekaboo.sh/providers.html) — provedores de IA e modo local',
          '[Permissions](https://peekaboo.sh/permissions.html) — permissões e requisitos',
          '[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — modelos locais e requisitos',
          '[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — limites de segurança do agente',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Browser Use](/pt/power-local-llm/browser-use-review)',
          '[Open Interpreter](/pt/power-local-llm/open-interpreter-review)',
          '[localdive](/pt/power-local-llm/localdive-review)',
          '[OpenAdapt](/pt/power-local-llm/openadapt-review)',
          '[Diretório de software de IA local](/pt/directory)',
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
    title: 'Peekabooレビュー：標準はクラウドモデル、まずOllamaを設定',
    seoTitle: 'Peekabooは標準がクラウド：先にOllamaを設定',
    intro: 'PeekabooはMITライセンスのmacOSツールで、コマンドライン、メニューバーアプリ、MCPサーバーがあります。画面を取得し、アクセシビリティツリーを読み、クリックや入力を代行します。バージョン4.11.1は2026年12月23日公開、コードの最終更新は2026年12月25日です。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Peekabooは、エージェントがMacアプリを見て操作できる無料ツールです。新規設定はクラウドモデルを選ぶため、端末内で推論するにはOllamaの指定が必要です。',
    twitterDescription: 'Peekabooは、エージェントがMacアプリを見て操作できる無料ツールです。新規設定はクラウドモデルを選ぶため、端末内で推論するにはOllamaの指定が必要です。',
    audience: 'AIエージェントやスクリプトにデスクトップアプリを操作させたいMacユーザーと開発者。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Peekaboo レビュー',
    targetKeywords: [
      'Peekaboo レビュー',
      'Peekaboo macOS 自動化',
      'Peekaboo Ollama',
      'Peekaboo MCP',
    ],
    current_models_mentioned: [
      'llama3.1',
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**Peekabooは、スクリプトやAIエージェントがMacアプリを見て操作できるツールで、多くは前面に出さずに実行します。** **画面取得とクリックはローカルですが、内蔵エージェントにはモデルが必要で、新規設定ではクラウド型が選ばれます。**',
    quickAnswerTop: {
      ja: {
        question: 'PeekabooはローカルAIだけで使えますか？',
        answer: 'プロジェクトによれば可能です。ツール呼び出しに対応したOllamaかLM Studioのモデルを指定します。Ollamaではクラウド機能を切ると端末内の推論に限定できます。',
        bullets: [
          'macOS 15以降が必要です。',
          '画面収録とアクセシビリティの許可が必要です。',
          'CLI、メニューバーアプリ、MCPサーバーとして使えます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '結論',
        anchor: 'quick-answer',
      },
      {
        label: 'Peekabooを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Peekabooとは',
        anchor: 'what-is-peekaboo',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '公式資料にある機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '競合と代替候補',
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
            text: 'Peekabooは画面上の要素に番号を付け、スクリプトやエージェントがクリックや入力をできるmacOS自動化ツールです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリの画面を見てボタンや入力欄を見つけ、指示に応じて操作します。',
          },
        ],
        items: [
          '対応：macOS 15以降のみ。Windows・Linux版は別のコミュニティ製です。',
          'ライセンス：MIT。リリースはOpenClaw Foundationの開発者IDで署名。',
          'ローカルモデル：OllamaとLM Studioが利用できます。',
          '注意点：デスクトップを操作できるため、許可の範囲を確認してください。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Peekabooを入れる前に',
        content: '**最初のエージェント実行の前に、モデル設定と権限を確認してください。**',
        items: [
          '目立たない点：[プロバイダー文書](https://peekaboo.sh/providers.html)によると、新しく生成される設定はGPT-5.6とOpus 5を選びます。端末内にとどめるにはOllamaのモデルを指定します。',
          '報告されている問題：[未解決のIssue](https://github.com/openclaw/Peekaboo/issues/1332)では、ログイン時起動でアプリのメニューバーアイコンが出ない場合があるとされています。',
          '注意：エージェントは標準で前面ウィンドウ、起動中のアプリ、クリップボードのプレビューを読みます（[文書](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)）。--no-desktop-contextで省けます。',
          '代替候補：下の比較をご覧ください。',
          '本ページの付加価値：ローカル設定とプライバシー設定を一か所にまとめました。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはPeekabooのインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-peekaboo',
        title: 'Peekabooとは',
        content: [
          '**Peekabooは「観察してから操作」する流れで、ウィンドウを取得し、番号の付いた要素を選んでクリックや入力をします。** 同じツールは内蔵エージェントと、Codex、Claude Code、CursorなどのMCPクライアントから使えます。',
          'コードはGitHubのOpenClaw組織で管理され、サイトは作者を@steipeteとしています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**アプリは署名済みDMG、コマンドラインはHomebrewかnpmで導入します。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Mac',
            '入手方法': '[最新リリース](https://github.com/openclaw/Peekaboo/releases/latest)の署名済みDMG。macOS 15以降',
          },
          {
            '項目': 'コマンドライン',
            '入手方法': '`brew install openclaw/tap/peekaboo`',
          },
          {
            '項目': 'サーバー導入',
            '入手方法': 'MCPは`npx -y @steipete/peekaboo`。Node.js 22以降',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[peekaboo.sh](https://peekaboo.sh)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)',
          },
          {
            '項目': '価格',
            '入手方法': '無料。クラウドのモデル料金は別途',
          },
          {
            '項目': 'バージョン',
            '入手方法': '4.11.1（2026年12月23日）',
          },
        ],
        note: 'アプリはコマンドをPATHに追加しないため、必要ならCLIを別途入れます。Homebrew coreのソースビルド版はリリース署名がないため、文書はopenclawのtapかnpmを勧めています。',
      },
      features: {
        id: 'key-features',
        title: '公式資料にある機能',
        content: [
          '**以下はプロジェクト文書の記載で、当サイトは未検証です。**',
        ],
        items: [
          'ウィンドウ、画面、メニューバーを注釈付きの要素マップで取得。',
          'クリック、入力、スクロール、ドラッグ、メニューやダイアログを多くは裏で操作。',
          '再開できるセッションを持つ自然言語エージェント。',
          'stdioのMCPサーバー、または任意でトークン付きローカルHTTP。',
          'ツールごとの許可・拒否リスト。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**ローカルのOllamaモデルなら、モデルに送るプロンプトとスクリーンショットはMac上で処理されます。** クラウド機能が有効なままだと、Ollamaのクラウドタグは常駐サービス経由で外部処理される場合があると文書は注意しています。',
          'クラウドの提供元を使うと、リクエストはそこへ送られます。新しいセッションは--allow-foregroundを付けない限りバックグラウンド限定で、エージェントにシェルツールは与えられないとされています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替候補',
        columns: [
          'アプリ',
          '対応環境',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[Browser Use](/ja/power-local-llm/browser-use-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': 'フリーミアム / MIT',
            '主な違い': 'macOS全体ではなくWebブラウザを操作します。',
          },
          {
            'アプリ': '[Open Interpreter](/ja/power-local-llm/open-interpreter-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': 'チャットからコードを実行してPCを操作します。',
          },
          {
            'アプリ': '[localdive](/ja/power-local-llm/localdive-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / Apache 2.0',
            '主な違い': '画面を見てOllamaで操作するクロスプラットフォームの助手です。',
          },
          {
            'アプリ': '[OpenAdapt](/ja/power-local-llm/openadapt-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': 'フリーミアム / MIT',
            '主な違い': '作業を一度記録し、検証付きプログラムとして再生します。',
          },
        ],
        note: 'いずれもPeekabooと比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'WindowsやLinuxで動きますか？',
            a: 'このプロジェクトは動きません。READMEはコミュニティ製のPeekabooWinとPeekabooXを紹介しています。',
          },
          {
            q: 'APIキーは必要ですか？',
            a: '画面取得や操作のコマンドには不要で、Ollamaもキーは不要です。クラウドの提供元には認証情報が必要です。',
          },
          {
            q: 'どのローカルモデルが使えますか？',
            a: 'エージェントにはツール呼び出し対応モデルが必要です。画像解析にはビジョンモデルが必要です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: '権限を管理できるMacユーザーにとって、Peekabooはエージェントにデスクトップアプリを操作させる活発で無料の選択肢です。機密画面で使う前にツール対応のローカルモデルを指定し、バックグラウンド実行から始めてください。信頼性は検証していません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Peekaboo](https://peekaboo.sh) — 公式サイト',
          '[GitHub](https://github.com/openclaw/Peekaboo) — README、ライセンス、コミット履歴',
          '[Releases](https://github.com/openclaw/Peekaboo/releases) — リリース、バージョン、日付',
          '[Providers](https://peekaboo.sh/providers.html) — AIプロバイダーとローカル利用',
          '[Permissions](https://peekaboo.sh/permissions.html) — 権限と動作要件',
          '[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — ローカルモデルの設定と要件',
          '[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — エージェントとツールの安全上の制限',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Browser Use](/ja/power-local-llm/browser-use-review)',
          '[Open Interpreter](/ja/power-local-llm/open-interpreter-review)',
          '[localdive](/ja/power-local-llm/localdive-review)',
          '[OpenAdapt](/ja/power-local-llm/openadapt-review)',
          '[ローカルAIソフトウェア一覧](/ja/directory)',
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
    title: 'Peekaboo 评测：代理默认使用云端模型，请先配置 Ollama',
    seoTitle: 'Peekaboo 默认走云端：使用前先配置 Ollama',
    intro: 'Peekaboo 是采用 MIT 许可的 macOS 工具，包含命令行、菜单栏应用和 MCP 服务器，可截取屏幕、读取辅助功能树，并代你点击和输入。4.11.1 版发布于2026年12月23日，代码最近更新于2026年12月25日。PromptQuorum 未安装也未测试。',
    metaDescription: 'Peekaboo 是让代理查看并操作 Mac 应用的免费工具。新生成的配置会选择云端模型，若要本机推理需指定 Ollama。本文整理权限要求、安装方式与已知问题。',
    twitterDescription: 'Peekaboo 是让代理查看并操作 Mac 应用的免费工具。新生成的配置会选择云端模型，若要本机推理需指定 Ollama。本文整理权限要求、安装方式与已知问题。',
    audience: '希望让 AI 代理或脚本操作桌面应用的 Mac 用户和开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Peekaboo 评测',
    targetKeywords: [
      'Peekaboo 评测',
      'Peekaboo macOS 自动化',
      'Peekaboo Ollama',
      'Peekaboo MCP',
    ],
    current_models_mentioned: [
      'llama3.1',
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**Peekaboo 让脚本和 AI 代理查看并操作 Mac 应用，很多时候无需把应用调到前台。** **截图和点击在本机完成，但内置代理需要模型，新配置默认选云端模型。**',
    quickAnswerTop: {
      zh: {
        question: 'Peekaboo 能只用本地 AI 吗？',
        answer: '项目称可以：指定支持工具调用的 Ollama 或 LM Studio 模型。使用 Ollama 时关闭其云端功能，推理才严格留在本机。',
        bullets: [
          '需要 macOS 15 或更高版本。',
          '需要屏幕录制和辅助功能权限。',
          '可作为命令行、菜单栏应用和 MCP 服务器使用。',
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
        label: '安装 Peekaboo 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Peekaboo 是什么',
        anchor: 'what-is-peekaboo',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '资料中列出的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '同类与替代方案',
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
            text: 'Peekaboo 是 macOS 自动化工具，为屏幕元素编号，让脚本或代理点击和输入。',
          },
          {
            type: 'plain-terms',
            text: '它查看应用窗口，找到按钮和输入框，按你或代理的要求进行操作。',
          },
        ],
        items: [
          '平台：仅支持 macOS 15 及以上；Windows、Linux 版本是独立的社区项目。',
          '许可：MIT；发布版本以 OpenClaw Foundation 的开发者 ID 签名。',
          '本地模型：Ollama 和 LM Studio 在支持的提供商之列。',
          '风险：它可以控制你的桌面，请核对所授权限。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Peekaboo 之前',
        content: '**首次运行代理前，请检查模型设置和权限。**',
        items: [
          '不显眼的一点：[提供商文档](https://peekaboo.sh/providers.html)称新生成的配置会选择 GPT-5.6 和 Opus 5；要留在本机需指定 Ollama 模型。',
          '已报告的问题：一个[未解决的 issue](https://github.com/openclaw/Peekaboo/issues/1332) 称开机自启动可能导致应用没有菜单栏图标。',
          '注意：代理默认会读取前台窗口、正在运行的应用和剪贴板预览（[文档](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)），可用 --no-desktop-context 关闭。',
          '替代方案：见下方对比。',
          '本页补充：把本地模型配置和隐私设置集中在一处。',
        ],
        note: '2026年12月25日查阅；PromptQuorum 未安装也未测试 Peekaboo。',
      },
      overview: {
        id: 'what-is-peekaboo',
        title: 'Peekaboo 是什么',
        content: [
          '**Peekaboo 采用先观察后操作的方式：截取窗口、选择带编号的元素，再点击或输入。** 同一套工具既供内置代理使用，也供 Codex、Claude Code、Cursor 等 MCP 客户端使用。',
          '代码在 GitHub 的 OpenClaw 组织下维护，官网署名作者为 @steipete。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**应用以签名 DMG 下载，命令行可用 Homebrew 或 npm 安装。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Mac',
            '获取方式': '从[最新发布页](https://github.com/openclaw/Peekaboo/releases/latest)下载签名 DMG，需 macOS 15 或更高',
          },
          {
            '选项': '命令行',
            '获取方式': '`brew install openclaw/tap/peekaboo`',
          },
          {
            '选项': '服务器安装',
            '获取方式': 'MCP 用 `npx -y @steipete/peekaboo`，需 Node.js 22 或更高',
          },
          {
            '选项': '官网',
            '获取方式': '[peekaboo.sh](https://peekaboo.sh)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)',
          },
          {
            '选项': '价格',
            '获取方式': '免费；云端模型另行计费',
          },
          {
            '选项': '版本',
            '获取方式': '4.11.1（2026年12月23日）',
          },
        ],
        note: '应用不会把命令加入 PATH，需要时请单独安装命令行。Homebrew core 的源码编译版本没有发布签名，因此文档建议使用 openclaw tap 或 npm。',
      },
      features: {
        id: 'key-features',
        title: '资料中列出的功能',
        content: [
          '**以下功能来自项目文档，我们未做测试。**',
        ],
        items: [
          '截取窗口、屏幕和菜单栏，并生成带标注的元素图。',
          '点击、输入、滚动、拖拽、菜单与对话框操作，常可在后台进行。',
          '支持可续会话的自然语言代理。',
          '通过 stdio 提供 MCP 服务器，也可选启用带令牌的本地 HTTP。',
          '按工具设置允许和禁止列表。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**使用本地 Ollama 模型时，发送给模型的提示和截图在 Mac 上处理。** 文档提醒，云端功能未关闭时，Ollama 的云模型标签可能经本地服务转到云端。',
          '使用托管提供商时，请求会发给该提供商。除非传入 --allow-foreground，新代理会话只在后台运行；文档称代理不提供 shell 工具。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代方案',
        columns: [
          '应用',
          '平台',
          '价格 / 许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[Browser Use](/zh/power-local-llm/browser-use-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费增值 / MIT',
            '主要区别': '控制的是网页浏览器，而不是整个 macOS 应用。',
          },
          {
            '应用': '[Open Interpreter](/zh/power-local-llm/open-interpreter-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '在对话中运行代码并控制电脑。',
          },
          {
            '应用': '[localdive](/zh/power-local-llm/localdive-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / Apache 2.0',
            '主要区别': '跨平台助手，用 Ollama 观察屏幕并操作。',
          },
          {
            '应用': '[OpenAdapt](/zh/power-local-llm/openadapt-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费增值 / MIT',
            '主要区别': '录制一次任务，再作为经过校验的程序回放。',
          },
        ],
        note: '它们未与 Peekaboo 做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '支持 Windows 或 Linux 吗？',
            a: '本项目不支持。README 链接了社区重写版 PeekabooWin 和 PeekabooX。',
          },
          {
            q: '需要 API 密钥吗？',
            a: '截图和自动化命令不需要，Ollama 也不需要密钥；托管提供商需要自己的凭据。',
          },
          {
            q: '哪些本地模型可用？',
            a: '代理需要支持工具调用的模型，请先确认；图像分析需要视觉模型。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '对愿意管理权限的 Mac 用户，Peekaboo 是让代理操作桌面应用的活跃免费选择。在处理敏感画面前请指定支持工具的本地模型，并从后台模式开始。我们未测试其可靠性。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Peekaboo](https://peekaboo.sh) — 官方网站',
          '[GitHub](https://github.com/openclaw/Peekaboo) — README、许可证和提交记录',
          '[Releases](https://github.com/openclaw/Peekaboo/releases) — 发布版本与日期',
          '[Providers](https://peekaboo.sh/providers.html) — AI 提供商与本地模式',
          '[Permissions](https://peekaboo.sh/permissions.html) — 权限与系统要求',
          '[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — 本地模型设置与要求',
          '[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — 代理与工具的安全限制',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Browser Use](/zh/power-local-llm/browser-use-review)',
          '[Open Interpreter](/zh/power-local-llm/open-interpreter-review)',
          '[localdive](/zh/power-local-llm/localdive-review)',
          '[OpenAdapt](/zh/power-local-llm/openadapt-review)',
          '[本地 AI 软件目录](/zh/directory)',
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
    title: 'مراجعة Peekaboo: الوكيل يختار نماذج سحابية افتراضيًا، جهّز Ollama أولًا',
    seoTitle: 'Peekaboo يختار السحابة افتراضيًا: جهّز Ollama أولًا',
    intro: 'Peekaboo أداة لنظام macOS برخصة MIT: سطر أوامر وتطبيق في شريط القوائم وخادم MCP. تلتقط الشاشة وتقرأ شجرة إمكانية الوصول وتنقر وتكتب نيابة عنك. صدر الإصدار 4.11.1 في 23 ديسمبر 2026 وآخر تحديث للشيفرة في 25 ديسمبر 2026. لم تثبّتها PromptQuorum ولم تختبرها.',
    metaDescription: 'Peekaboo أداة مجانية لنظام macOS تتيح للوكلاء رؤية التطبيقات وتشغيلها. الإعدادات الجديدة تختار نماذج سحابية، وللتشغيل المحلي استخدم Ollama.',
    twitterDescription: 'Peekaboo أداة مجانية لنظام macOS تتيح للوكلاء رؤية التطبيقات وتشغيلها. الإعدادات الجديدة تختار نماذج سحابية، وللتشغيل المحلي استخدم Ollama.',
    audience: 'مستخدمو Mac والمطورون الذين يريدون لوكيل ذكاء اصطناعي أو سكربت تشغيل تطبيقات سطح المكتب.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Peekaboo',
    targetKeywords: [
      'مراجعة Peekaboo',
      'Peekaboo أتمتة macOS',
      'Peekaboo Ollama',
      'Peekaboo MCP',
    ],
    current_models_mentioned: [
      'llama3.1',
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**يتيح Peekaboo للسكربتات ووكلاء الذكاء الاصطناعي رؤية تطبيقات Mac وتشغيلها، غالبًا دون إحضارها إلى الواجهة.** **الالتقاط والنقر محليان، لكن الوكيل المدمج يحتاج إلى نموذج والإعدادات الجديدة تختار نماذج مستضافة.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Peekaboo بذكاء اصطناعي محلي فقط؟',
        answer: 'نعم وفق المشروع: اختر نموذج Ollama أو LM Studio يدعم استدعاء الأدوات. ومع Ollama عطّل ميزاته السحابية ليبقى الاستدلال على الجهاز.',
        bullets: [
          'يتطلب macOS 15 أو أحدث.',
          'يحتاج إذني تسجيل الشاشة وإمكانية الوصول.',
          'يعمل كسطر أوامر وتطبيق شريط قوائم وخادم MCP.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'الإجابة السريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل تثبيت Peekaboo',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Peekaboo؟',
        anchor: 'what-is-peekaboo',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات الواردة في المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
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
            text: 'Peekaboo أداة أتمتة لنظام macOS ترقّم عناصر الشاشة ليتمكن سكربت أو وكيل من النقر والكتابة فيها.',
          },
          {
            type: 'plain-terms',
            text: 'ينظر إلى نافذة التطبيق ويجد الأزرار والحقول ثم يستخدمها عندما تطلب أنت أو وكيلك.',
          },
        ],
        items: [
          'المنصة: macOS 15 أو أحدث فقط؛ نسخ Windows وLinux مشاريع مجتمعية منفصلة.',
          'الترخيص: MIT؛ والإصدارات موقّعة بمعرّف مطوّر OpenClaw Foundation.',
          'النماذج المحلية: Ollama وLM Studio ضمن المزوّدين المدعومين.',
          'الخطر: يستطيع التحكم بسطح مكتبك فراجع ما تسمح به.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Peekaboo',
        content: '**راجع إعداد النموذج والأذونات قبل أول تشغيل للوكيل.**',
        items: [
          'ما لا يتصدر العرض: وفق [توثيق المزوّدين](https://peekaboo.sh/providers.html) تختار الإعدادات المُنشأة حديثًا GPT-5.6 وOpus 5؛ حدّد نموذج Ollama لتبقى محليًا.',
          'مشكلة مُبلّغ عنها: تقول [مشكلة مفتوحة](https://github.com/openclaw/Peekaboo/issues/1332) إن التشغيل عند تسجيل الدخول قد يترك التطبيق بلا أيقونة في شريط القوائم.',
          'انتبه: يقرأ الوكيل افتراضيًا النافذة الأمامية والتطبيقات العاملة ومعاينة الحافظة ([التوثيق](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md))؛ ويتجاوز ذلك الخيار --no-desktop-context.',
          'البدائل: انظر المقارنة أدناه.',
          'ما تضيفه هذه الصفحة: إعداد النماذج المحلية وإعدادات الخصوصية في مكان واحد.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Peekaboo ولم تختبره.',
      },
      overview: {
        id: 'what-is-peekaboo',
        title: 'ما هو Peekaboo؟',
        content: [
          '**يعمل Peekaboo بنمط المراقبة ثم التنفيذ: التقاط نافذة واختيار عنصر مرقّم ثم النقر أو الكتابة.** الأدوات نفسها متاحة لوكيل مدمج ولعملاء MCP مثل Codex وClaude Code وCursor.',
          'تُصان الشيفرة ضمن منظمة OpenClaw على GitHub، ويذكر الموقع @steipete مؤلفًا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**نزّل التطبيق كملف DMG موقّع أو ثبّت سطر الأوامر عبر Homebrew أو npm.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'Mac',
            'طريقة الحصول': 'ملف DMG موقّع من [أحدث إصدار](https://github.com/openclaw/Peekaboo/releases/latest)، macOS 15 أو أحدث',
          },
          {
            'الخيار': 'سطر الأوامر',
            'طريقة الحصول': '`brew install openclaw/tap/peekaboo`',
          },
          {
            'الخيار': 'تثبيت الخادم',
            'طريقة الحصول': '`npx -y @steipete/peekaboo` لخادم MCP، مع Node.js 22 أو أحدث',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول': '[peekaboo.sh](https://peekaboo.sh)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'مجاني؛ ويحاسب مزوّدو النماذج السحابية بشكل منفصل',
          },
          {
            'الخيار': 'الإصدار',
            'طريقة الحصول': '4.11.1 (23 ديسمبر 2026)',
          },
        ],
        note: 'لا يضيف التطبيق الأمر إلى PATH فثبّت سطر الأوامر على حدة إن احتجته. صيغة Homebrew core المبنية من المصدر تفتقر إلى توقيع الإصدار، لذا يوصي التوثيق بمستودع openclaw أو npm.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات الواردة في المصادر',
        content: [
          '**الميزات التالية واردة في توثيق المشروع ولم نختبرها.**',
        ],
        items: [
          'التقاط النوافذ والشاشة وشريط القوائم مع خرائط عناصر موسومة.',
          'النقر والكتابة والتمرير والسحب والقوائم والحوارات، غالبًا في الخلفية.',
          'وكيل باللغة الطبيعية بجلسات قابلة للاستئناف.',
          'خادم MCP عبر stdio أو HTTP محلي اختياري برمز وصول.',
          'قوائم سماح ومنع لكل أداة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**مع نموذج Ollama محلي تُعالَج الموجّهات ولقطات الشاشة المرسلة إلى النموذج على Mac.** ويحذّر التوثيق من أن وسوم Ollama السحابية قد تُحوَّل عبر الخدمة المحلية ما دامت السحابة مفعّلة.',
          'مع مزوّد مستضاف يستلم هو الطلبات. والجلسات الجديدة تعمل في الخلفية فقط ما لم تمرّر --allow-foreground، ووفق التوثيق لا يحصل الوكيل على أداة shell.',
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
            'التطبيق': '[Browser Use](/ar/power-local-llm/browser-use-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'Freemium / MIT',
            'الفرق الأساسي': 'يقود متصفح ويب لا تطبيقات macOS كاملة.',
          },
          {
            'التطبيق': '[Open Interpreter](/ar/power-local-llm/open-interpreter-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الأساسي': 'ينفّذ الشيفرة ويتحكم بالحاسوب من محادثة.',
          },
          {
            'التطبيق': '[localdive](/ar/power-local-llm/localdive-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / Apache 2.0',
            'الفرق الأساسي': 'مساعد متعدد المنصات ينظر إلى الشاشة وينفّذ مع Ollama.',
          },
          {
            'التطبيق': '[OpenAdapt](/ar/power-local-llm/openadapt-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'Freemium / MIT',
            'الفرق الأساسي': 'يسجّل مهمة مرة ثم يعيد تشغيلها كبرنامج مُتحقَّق منه.',
          },
        ],
        note: 'لم يُختبر أي منها في مقارنة مع Peekaboo.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل على Windows أو Linux؟',
            a: 'ليس هذا المشروع. يشير ملف README إلى نسخ مجتمعية باسم PeekabooWin وPeekabooX.',
          },
          {
            q: 'هل أحتاج مفتاح API؟',
            a: 'ليس لأوامر الالتقاط والأتمتة، ولا يحتاجه Ollama. أما المزوّدون المستضافون فيطلبون بيانات اعتمادهم.',
          },
          {
            q: 'أي نموذج محلي يصلح؟',
            a: 'يحتاج الوكيل نموذجًا يدعم استدعاء الأدوات فتحقق من ذلك. ويتطلب تحليل الصور نموذج رؤية.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Peekaboo خيار مجاني ونشط لمستخدمي Mac الذين يريدون وكيلًا يشغّل تطبيقات سطح المكتب ومستعدين لإدارة الأذونات. اضبط نموذجًا محليًا يدعم الأدوات قبل الشاشات الحساسة وابدأ بالوضع الخلفي. لم نختبر موثوقيته.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Peekaboo](https://peekaboo.sh) — الموقع الرسمي',
          '[GitHub](https://github.com/openclaw/Peekaboo) — ملف README والترخيص وسجل الإيداعات',
          '[Releases](https://github.com/openclaw/Peekaboo/releases) — الإصدارات وتواريخها',
          '[Providers](https://peekaboo.sh/providers.html) — مزوّدو الذكاء الاصطناعي والوضع المحلي',
          '[Permissions](https://peekaboo.sh/permissions.html) — الأذونات ومتطلبات النظام',
          '[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — إعداد النماذج المحلية ومتطلباتها',
          '[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — قيود أمان الوكيل والأدوات',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Browser Use](/ar/power-local-llm/browser-use-review)',
          '[Open Interpreter](/ar/power-local-llm/open-interpreter-review)',
          '[localdive](/ar/power-local-llm/localdive-review)',
          '[OpenAdapt](/ar/power-local-llm/openadapt-review)',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory)',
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
    title: 'Peekaboo 리뷰: 에이전트 기본값은 클라우드 모델, Ollama부터 설정',
    seoTitle: 'Peekaboo 기본값은 클라우드: Ollama 먼저 설정',
    intro: 'Peekaboo는 MIT 라이선스의 macOS 도구로 명령줄, 메뉴 막대 앱, MCP 서버를 제공합니다. 화면을 캡처하고 접근성 트리를 읽어 대신 클릭하고 입력합니다. 4.11.1 버전은 2026년 12월 23일에 나왔고 코드는 2026년 12월 25일에 마지막으로 갱신되었습니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Peekaboo는 에이전트가 Mac 앱을 보고 조작하게 해 주는 무료 도구입니다. 새 설정은 클라우드 모델을 고르므로 기기 내 추론은 Ollama를 지정해야 합니다.',
    twitterDescription: 'Peekaboo는 에이전트가 Mac 앱을 보고 조작하게 해 주는 무료 도구입니다. 새 설정은 클라우드 모델을 고르므로 기기 내 추론은 Ollama를 지정해야 합니다.',
    audience: 'AI 에이전트나 스크립트로 데스크톱 앱을 조작하려는 Mac 사용자와 개발자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Peekaboo 리뷰',
    targetKeywords: [
      'Peekaboo 리뷰',
      'Peekaboo macOS 자동화',
      'Peekaboo Ollama',
      'Peekaboo MCP',
    ],
    current_models_mentioned: [
      'llama3.1',
    ],
    current_hardware_mentioned: [
      'Mac',
    ],
    leadAnswerBlock: '**Peekaboo는 스크립트와 AI 에이전트가 Mac 앱을 보고 조작하게 하며, 앱을 앞으로 꺼내지 않는 경우가 많습니다.** **캡처와 클릭은 로컬이지만 내장 에이전트에는 모델이 필요하고 새 설정은 호스팅 모델을 고릅니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Peekaboo를 로컬 AI만으로 쓸 수 있습니까?',
        answer: '프로젝트에 따르면 가능합니다. 도구 호출을 지원하는 Ollama 또는 LM Studio 모델을 지정하고, Ollama의 클라우드 기능을 끄면 기기 내 추론으로 한정됩니다.',
        bullets: [
          'macOS 15 이상이 필요합니다.',
          '화면 기록과 손쉬운 사용 권한이 필요합니다.',
          'CLI, 메뉴 막대 앱, MCP 서버로 사용합니다.',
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
        label: 'Peekaboo 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Peekaboo란?',
        anchor: 'what-is-peekaboo',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '공식 자료에 나온 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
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
            text: 'Peekaboo는 화면 요소에 번호를 붙여 스크립트나 에이전트가 클릭하고 입력하게 하는 macOS 자동화 도구입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱 창을 보고 버튼과 입력란을 찾아 사용자나 에이전트의 요청대로 조작합니다.',
          },
        ],
        items: [
          '플랫폼: macOS 15 이상만 지원하며 Windows·Linux판은 별도의 커뮤니티 프로젝트입니다.',
          '라이선스: MIT이며 릴리스는 OpenClaw Foundation 개발자 ID로 서명됩니다.',
          '로컬 모델: Ollama와 LM Studio가 지원 제공자에 포함됩니다.',
          '위험: 데스크톱을 제어할 수 있으므로 허용 범위를 확인하십시오.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Peekaboo 설치 전 확인',
        content: '**에이전트를 처음 실행하기 전에 모델 설정과 권한을 확인하십시오.**',
        items: [
          '눈에 띄지 않는 점: [제공자 문서](https://peekaboo.sh/providers.html)에 따르면 새로 생성되는 설정은 GPT-5.6과 Opus 5를 선택합니다. 기기 내에 두려면 Ollama 모델을 지정하십시오.',
          '보고된 문제: [열린 이슈](https://github.com/openclaw/Peekaboo/issues/1332)에는 로그인 시 실행 후 메뉴 막대 아이콘이 없는 상태가 될 수 있다고 적혀 있습니다.',
          '주의: 에이전트는 기본적으로 앞 창, 실행 중인 앱, 클립보드 미리보기를 읽습니다([문서](https://github.com/openclaw/Peekaboo/blob/main/docs/commands/agent.md)). --no-desktop-context로 건너뜁니다.',
          '대안: 아래 비교를 참고하십시오.',
          '이 페이지가 더하는 것: 로컬 모델 설정과 개인정보 설정을 한곳에 정리.',
        ],
        note: '2026년 12월 25일에 확인했으며, PromptQuorum은 Peekaboo을(를) 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-peekaboo',
        title: 'Peekaboo란?',
        content: [
          '**Peekaboo는 관찰 후 실행 방식으로, 창을 캡처하고 번호가 붙은 요소를 골라 클릭하거나 입력합니다.** 같은 도구를 내장 에이전트와 Codex, Claude Code, Cursor 같은 MCP 클라이언트가 씁니다.',
          '코드는 GitHub의 OpenClaw 조직에서 관리되며 사이트는 작성자를 @steipete로 표기합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**앱은 서명된 DMG로 받고, 명령줄은 Homebrew나 npm으로 설치합니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Mac',
            '받는 방법': '[최신 릴리스](https://github.com/openclaw/Peekaboo/releases/latest)의 서명된 DMG, macOS 15 이상',
          },
          {
            '항목': '명령줄',
            '받는 방법': '`brew install openclaw/tap/peekaboo`',
          },
          {
            '항목': '서버 설치',
            '받는 방법': 'MCP는 `npx -y @steipete/peekaboo`, Node.js 22 이상',
          },
          {
            '항목': '공식 웹사이트',
            '받는 방법': '[peekaboo.sh](https://peekaboo.sh)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/openclaw/Peekaboo](https://github.com/openclaw/Peekaboo) (MIT)',
          },
          {
            '항목': '가격',
            '받는 방법': '무료. 클라우드 모델 요금은 별도',
          },
          {
            '항목': '버전',
            '받는 방법': '4.11.1 (2026년 12월 23일)',
          },
        ],
        note: '앱은 명령을 PATH에 추가하지 않으므로 필요하면 CLI를 따로 설치합니다. Homebrew core의 소스 빌드 공식에는 릴리스 서명이 없어 문서는 openclaw tap이나 npm을 권합니다.',
      },
      features: {
        id: 'key-features',
        title: '공식 자료에 나온 기능',
        content: [
          '**아래 기능은 프로젝트 문서의 설명이며 저희는 테스트하지 않았습니다.**',
        ],
        items: [
          '창, 화면, 메뉴 막대를 주석 달린 요소 지도와 함께 캡처.',
          '클릭, 입력, 스크롤, 드래그, 메뉴와 대화상자를 주로 백그라운드에서 조작.',
          '이어서 실행할 수 있는 자연어 에이전트.',
          'stdio MCP 서버, 선택적으로 토큰이 있는 로컬 HTTP.',
          '도구별 허용·차단 목록.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**로컬 Ollama 모델을 쓰면 모델에 보내는 프롬프트와 스크린샷이 Mac에서 처리됩니다.** 클라우드 기능을 끄지 않으면 Ollama 클라우드 태그가 로컬 데몬을 거쳐 외부에서 처리될 수 있다고 문서가 경고합니다.',
          '호스팅 제공자를 쓰면 해당 제공자가 요청을 받습니다. --allow-foreground를 주지 않으면 새 세션은 백그라운드 전용이며 문서에 따르면 에이전트는 셸 도구를 받지 않습니다.',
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
            '앱': '[Browser Use](/ko/power-local-llm/browser-use-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / MIT',
            '주요 차이': 'macOS 앱 전체가 아니라 웹 브라우저를 조작합니다.',
          },
          {
            '앱': '[Open Interpreter](/ko/power-local-llm/open-interpreter-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '주요 차이': '채팅에서 코드를 실행해 컴퓨터를 제어합니다.',
          },
          {
            '앱': '[localdive](/ko/power-local-llm/localdive-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0',
            '주요 차이': '화면을 보고 Ollama로 동작하는 크로스 플랫폼 도우미입니다.',
          },
          {
            '앱': '[OpenAdapt](/ko/power-local-llm/openadapt-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / MIT',
            '주요 차이': '작업을 한 번 기록해 검증된 프로그램으로 재생합니다.',
          },
        ],
        note: 'Peekaboo와 비교 테스트한 것은 없습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Windows나 Linux에서 됩니까?',
            a: '이 프로젝트는 아닙니다. README는 커뮤니티 재작성판 PeekabooWin과 PeekabooX를 안내합니다.',
          },
          {
            q: 'API 키가 필요합니까?',
            a: '캡처와 자동화 명령에는 필요 없고 Ollama도 키가 없습니다. 호스팅 제공자는 자체 인증 정보가 필요합니다.',
          },
          {
            q: '어떤 로컬 모델이 됩니까?',
            a: '에이전트에는 도구 호출을 지원하는 모델이 필요하며, 이미지 분석에는 비전 모델이 필요합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: '권한을 관리할 수 있는 Mac 사용자에게 Peekaboo는 에이전트가 데스크톱 앱을 조작하게 하는 활발한 무료 선택지입니다. 민감한 화면에서 쓰기 전에 도구를 지원하는 로컬 모델을 지정하고 백그라운드 모드로 시작하십시오. 신뢰성은 테스트하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Peekaboo](https://peekaboo.sh) — 공식 웹사이트',
          '[GitHub](https://github.com/openclaw/Peekaboo) — README, 라이선스, 커밋 기록',
          '[Releases](https://github.com/openclaw/Peekaboo/releases) — 릴리스, 버전, 날짜',
          '[Providers](https://peekaboo.sh/providers.html) — AI 제공자와 로컬 모드',
          '[Permissions](https://peekaboo.sh/permissions.html) — 권한과 시스템 요구 사항',
          '[Ollama](https://github.com/openclaw/Peekaboo/blob/main/docs/providers/ollama.md) — 로컬 모델 설정과 요구 사양',
          '[Security](https://github.com/openclaw/Peekaboo/blob/main/docs/security.md) — 에이전트와 도구의 안전 제한',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Browser Use](/ko/power-local-llm/browser-use-review)',
          '[Open Interpreter](/ko/power-local-llm/open-interpreter-review)',
          '[localdive](/ko/power-local-llm/localdive-review)',
          '[OpenAdapt](/ko/power-local-llm/openadapt-review)',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
