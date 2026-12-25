// gptme Review — slug: gptme-review
// Sources read 2026-12-25, no hands-on testing: gptme.org (+ /downloads, docs providers-custom, security, app, getting-started), gptme.ai/privacy, github.com/gptme/gptme (README, v0.40.0/0.40.1 release notes). Version 0.40.1 (2026-12-25). Stale warning off.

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
    theme: 'Coding Assistants',
    title: 'gptme Review: Raise Ollama\'s Context Window First',
    seoTitle: 'gptme Review: Raise Ollama\'s Context Window First',
    intro: 'gptme is a free, MIT-licensed AI agent from Superuser Labs that runs in your terminal or as a desktop app, with cloud models or local ones. This review is based on the [gptme website](https://gptme.org), its documentation, the repository and the release notes, read on 25 December 2026; PromptQuorum has not installed or tested gptme.',
    metaDescription: 'gptme with Ollama can silently lose part of its instructions at the default context window. What to set, what the agent may run and where to get it.',
    twitterDescription: 'gptme review: the Ollama setting to change first, when the agent runs commands without asking, and the desktop and terminal install options.',
    audience: 'People who want an agent that edits files and runs commands on their own machine, and who want to use it with a local model.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'gptme review',
    targetKeywords: [
      'gptme review',
      'gptme ollama',
      'gptme local llm',
      'gptme desktop app',
      'gptme context window',
      'gptme terminal agent',
    ],
    current_models_mentioned: ['llama3.1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    originalSource: 'https://gptme.org',
    nugget: {
      angle: 'raise Ollama\'s context window first',
      fact: 'Ollama gives a model 4,096 tokens on machines with less than 24 GB of VRAM while gptme\'s instructions and tools take about 11,000, and what does not fit is cut off without an error.',
      sourceUrl: 'https://gptme.org/docs/providers-custom.html',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**gptme is an open-source agent that writes code, runs shell commands and edits files with your permissions.** **With Ollama, raise the context window before the first chat, or the model may never see all of gptme\'s instructions.**',
    quickAnswerTop: {
      en: {
        question: 'Why does gptme misbehave with a local Ollama model?',
        answer: 'One likely cause is a window that is too small. The [custom providers guide](https://gptme.org/docs/providers-custom.html) says Ollama gives a model 4,096 tokens on machines with less than 24 GB of VRAM, while gptme\'s instructions and tools take about 11,000. Ollama drops what does not fit, from the start and without an error.',
        bullets: [
          'Start the server with OLLAMA_CONTEXT_LENGTH=32768 ollama serve, or change the setting in the Ollama app.',
          'ollama ps shows the window in use.',
          'The guide advises models of 7B or larger, for example llama3.1:8b, for agent work.',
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
        label: 'Before You Install gptme',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is gptme?',
        anchor: 'what-is-gptme',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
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
        label: 'Who Should Use It and Who Should Not',
        anchor: 'who-should-use',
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
            text: 'gptme is a free agent for the terminal and desktop that can use a model running on your own computer.',
          },
          {
            type: 'plain-terms',
            text: 'You describe a task, and the agent reads files, runs commands and edits code to carry it out, asking first in its default mode.',
          },
        ],
        items: [
          'Current version: 0.40.1, released on 25 December 2026.',
          'Licence: MIT; made by Superuser Labs, a company in Sweden.',
          'Builds: desktop installers for Apple silicon Macs, 64-bit Windows and x86-64 Linux.',
          'Models: local servers such as Ollama, or cloud providers with your own key or subscription.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the official documentation; no hands-on test by PromptQuorum, so speed and answer quality are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install gptme',
        content: '**Three things the home page does not lead with decide how well and how safely gptme runs.**',
        items: [
          'Context window: see the Quick Answer above. Version 0.40.0 added a warning when a model server cuts off the instructions, per its [release notes](https://github.com/gptme/gptme/releases/tag/v0.40.0).',
          'Approval: the [security page](https://gptme.org/docs/security.html) says non-interactive runs have no confirmations, so every tool runs without asking.',
          'Windows: the documentation sends command-line users to WSL or Docker; the desktop app has its own .exe installer.',
          'Android: the APK cannot run a local server; per the [app documentation](https://gptme.org/docs/app.html) it connects to gptme.ai or your own gptme-server.',
          'What this page adds: the Ollama setting, the approval rules and the platform limits in one place.',
        ],
      },
      overview: {
        id: 'what-is-gptme',
        title: 'What Is gptme?',
        content: [
          '**gptme is a general agent that works in your real shell, Python environment and file system.** The first commit dates from spring 2023.',
          'Beyond one-off tasks, the project offers persistent agents with a task list, a memory kept in git and a schedule, set up with the gptme-agent command.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Install the desktop app from the download page, or the command-line tool with pipx or uv.**',
        ],
        columns: ['Item', 'Details'],
        rows: [
          {
            Item: 'Website',
            Details: '[gptme.org](https://gptme.org)',
          },
          {
            Item: 'Desktop app',
            Details: '[gptme downloads](https://gptme.org/downloads/): .dmg (Apple silicon), .exe (Windows 64-bit), AppImage, .deb, .rpm',
          },
          {
            Item: 'Terminal',
            Details: 'pipx install gptme, or uv tool install gptme',
          },
          {
            Item: 'Price',
            Details: 'Free and open source; gptme.ai is a separate managed service',
          },
          {
            Item: 'Source code',
            Details: '[gptme/gptme](https://github.com/gptme/gptme), MIT',
          },
          {
            Item: 'Privacy policy',
            Details: '[gptme.ai/privacy](https://gptme.ai/privacy) (gptme.ai)',
          },
        ],
        note: 'The desktop app bundles its server, so Python is not needed. The pip package requires Python 3.11.5 or later.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: ['**The following comes from the README and documentation; none of it was tested.**'],
        items: [
          'Shell and Python tools that keep state between commands, plus file patching.',
          'A browser tool based on Playwright, image input and desktop control.',
          'MCP servers as additional tools, and a REST server with a web interface.',
          'Lessons and skills that are added to the context when they match the task.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: '**The agent reads whatever your user account can read, and what it reads goes to the model you chose.** With a local server the model runs on your machine; with a cloud provider the content is sent to that provider. The security page advises a local model for data that must not leave your computer. Web tools can still contact outside sites. The managed gptme.ai service has its own [privacy policy](https://gptme.ai/privacy).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It and Who Should Not',
        items: [
          '**Good fit:** developers who work in a terminal and are comfortable reviewing commands before they run.',
          '**Good fit:** people who want scheduled or long-running agents on their own server.',
          '**Poor fit:** anyone who wants a simple chat window for a small local model, or who cannot accept an agent with their user rights. A container or virtual machine limits the damage.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: ['App', 'Where it differs'],
        rows: [
          {
            App: '[Aider](/power-local-llm/aider-review)',
            'Where it differs': 'A terminal pair programmer focused on git-based edits across several files.',
          },
          {
            App: '[opencode](/power-local-llm/opencode-review)',
            'Where it differs': 'A terminal-first coding agent that supports many model providers, including local ones.',
          },
          {
            App: '[Goose](/power-local-llm/goose-review)',
            'Where it differs': 'An agent with desktop and command-line versions for coding and automation.',
          },
        ],
        note: 'Licences and features change; check each project before choosing. None was tested against gptme.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does gptme work without a cloud API key?',
            a: 'Yes, by pointing it at a local OpenAI-compatible server such as Ollama or LM Studio; the local/ model prefix uses that server.',
          },
          {
            q: 'Can I make gptme ask before every action?',
            a: 'In the server and web interface, setting GPTME_TOOL_AUTO_APPROVE to off asks about every call, per the security page.',
          },
          {
            q: 'Is there a sandbox?',
            a: 'There is an opt-in sandbox for the shell and Python tools (GPTME_SANDBOX); the documentation calls it not widely used yet.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'gptme suits people who want a scriptable agent on their own machine and will set it up with care. The local route works, but it needs a larger context window than Ollama sets on many computers and a model able to follow tool calls. Treat non-interactive runs as unsupervised and give them a container.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[gptme.org](https://gptme.org) — website with features and download links, read 25 December 2026.',
          '[Custom and local providers](https://gptme.org/docs/providers-custom.html) — context window and model size advice.',
          '[Security](https://gptme.org/docs/security.html) — approval modes, data flow and sandbox.',
          '[App documentation](https://gptme.org/docs/app.html) — desktop and Android app behaviour.',
          '[gptme/gptme](https://github.com/gptme/gptme) — repository, licence and release notes; version 0.40.1 of 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Aider](/power-local-llm/aider-review) — A terminal pair programmer focused on git-based edits across several files.',
          '[opencode](/power-local-llm/opencode-review) — A terminal-first coding agent that supports many model providers, including local ones.',
          '[Goose](/power-local-llm/goose-review) — An agent with desktop and command-line versions for coding and automation.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'gptme Review: Raise Ollama\'s Context Window First',
      description: 'gptme with Ollama can silently lose part of its instructions at the default context window. What to set, what the agent may run and where to get it.',
      url: 'https://www.promptquorum.com/power-local-llm/gptme-review',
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
        audienceType: 'Developers running a terminal agent with local models',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'gptme',
        },
        {
          '@type': 'Thing',
          name: 'Local AI agent',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'Superuser Labs',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/gptme-review',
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
          name: 'gptme Review',
          item: 'https://www.promptquorum.com/power-local-llm/gptme-review',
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
    theme: 'Coding Assistants',
    title: 'gptme Review: Ollama-Kontextfenster zuerst vergrößern',
    seoTitle: 'gptme Test: Ollama-Kontextfenster zuerst vergrößern',
    intro: 'gptme ist ein kostenloser, MIT-lizenzierter KI-Agent von Superuser Labs, der im Terminal oder als Desktop-App mit Cloud-Modellen oder lokalen Modellen läuft. Diese Rezension stützt sich auf die [gptme-Website](https://gptme.org), die Dokumentation, das Repository und die Release Notes, gelesen am 25. Dezember 2026; PromptQuorum hat gptme weder installiert noch getestet.',
    metaDescription: 'gptme mit Ollama kann beim Standard-Kontextfenster unbemerkt Teile seiner Anweisungen verlieren. Was Sie einstellen und was der Agent ausführen darf.',
    twitterDescription: 'gptme-Rezension: die Ollama-Einstellung, die Sie zuerst ändern, wann der Agent ohne Rückfrage handelt und wie die Installation läuft.',
    audience: 'Alle, die einen Agenten suchen, der auf dem eigenen Rechner Dateien bearbeitet und Befehle ausführt, und ihn mit einem lokalen Modell nutzen möchten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'gptme Test',
    targetKeywords: [
      'gptme test',
      'gptme ollama',
      'gptme lokales llm',
      'gptme desktop app',
      'gptme kontextfenster',
      'gptme terminal agent',
    ],
    current_models_mentioned: ['llama3.1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**gptme ist ein quelloffener Agent, der mit Ihren Rechten Code schreibt, Shell-Befehle ausführt und Dateien bearbeitet.** **Mit Ollama sollten Sie vor dem ersten Chat das Kontextfenster vergrößern, sonst sieht das Modell womöglich nicht alle Anweisungen von gptme.**',
    quickAnswerTop: {
      de: {
        question: 'Warum verhält sich gptme mit einem lokalen Ollama-Modell seltsam?',
        answer: 'Eine wahrscheinliche Ursache ist ein zu kleines Fenster. Laut der [Anleitung für eigene Anbieter](https://gptme.org/docs/providers-custom.html) gibt Ollama einem Modell auf Rechnern mit weniger als 24 GB VRAM 4.096 Token, während Anweisungen und Werkzeuge von gptme etwa 11.000 belegen. Was nicht passt, verwirft Ollama vom Anfang her und ohne Fehlermeldung.',
        bullets: [
          'Starten Sie den Server mit OLLAMA_CONTEXT_LENGTH=32768 ollama serve oder ändern Sie die Einstellung in der Ollama-App.',
          'ollama ps zeigt das verwendete Fenster.',
          'Die Anleitung rät für Agentenaufgaben zu Modellen ab 7B, etwa llama3.1:8b.',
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
        label: 'Bevor Sie gptme installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist gptme?',
        anchor: 'what-is-gptme',
      },
      {
        label: 'Bezug und Installation',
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
        label: 'Für wen es passt und für wen nicht',
        anchor: 'who-should-use',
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
            text: 'gptme ist ein kostenloser Agent für Terminal und Desktop, der ein Modell auf Ihrem eigenen Rechner nutzen kann.',
          },
          {
            type: 'plain-terms',
            text: 'Sie beschreiben eine Aufgabe, und der Agent liest Dateien, führt Befehle aus und ändert Code; im Standardmodus fragt er vorher.',
          },
        ],
        items: [
          'Aktuelle Version: 0.40.1, veröffentlicht am 25. Dezember 2026.',
          'Lizenz: MIT; Hersteller ist Superuser Labs, ein Unternehmen aus Schweden.',
          'Builds: Desktop-Installer für Macs mit Apple Silicon, Windows 64-Bit und Linux x86-64.',
          'Modelle: lokale Server wie Ollama oder Cloud-Anbieter mit eigenem Schlüssel oder Abo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage ist die offizielle Dokumentation; PromptQuorum hat nicht selbst getestet, Tempo und Antwortqualität sind daher nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie gptme installieren',
        content: '**Drei Punkte, die die Startseite nicht voranstellt, entscheiden darüber, wie gut und wie sicher gptme läuft.**',
        items: [
          'Kontextfenster: siehe die kurze Antwort oben. Version 0.40.0 warnt laut [Release Notes](https://github.com/gptme/gptme/releases/tag/v0.40.0), wenn ein Modellserver die Anweisungen abschneidet.',
          'Freigaben: Laut [Sicherheitsseite](https://gptme.org/docs/security.html) gibt es in nicht interaktiven Läufen keine Bestätigungen, jedes Werkzeug läuft ohne Rückfrage.',
          'Windows: Für die Kommandozeile verweist die Dokumentation auf WSL oder Docker; die Desktop-App hat einen eigenen .exe-Installer.',
          'Android: Die APK kann keinen lokalen Server betreiben; laut [App-Dokumentation](https://gptme.org/docs/app.html) verbindet sie sich mit gptme.ai oder Ihrem eigenen gptme-server.',
          'Was diese Seite ergänzt: Ollama-Einstellung, Freigaberegeln und Plattformgrenzen an einer Stelle.',
        ],
      },
      overview: {
        id: 'what-is-gptme',
        title: 'Was ist gptme?',
        content: [
          '**gptme ist ein allgemeiner Agent, der in Ihrer echten Shell, Ihrer Python-Umgebung und Ihrem Dateisystem arbeitet.** Der erste Commit stammt aus dem Frühjahr 2023.',
          'Neben Einzelaufgaben bietet das Projekt dauerhafte Agenten mit Aufgabenliste, in git gespeichertem Gedächtnis und Zeitplan, eingerichtet mit dem Befehl gptme-agent.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Installation',
        content: [
          '**Installieren Sie die Desktop-App von der Downloadseite oder das Kommandozeilenwerkzeug mit pipx oder uv.**',
        ],
        columns: ['Punkt', 'Angaben'],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[gptme.org](https://gptme.org)',
          },
          {
            Punkt: 'Desktop-App',
            Angaben: '[gptme-Downloads](https://gptme.org/downloads/): .dmg (Apple Silicon), .exe (Windows 64-Bit), AppImage, .deb, .rpm',
          },
          {
            Punkt: 'Terminal',
            Angaben: 'pipx install gptme oder uv tool install gptme',
          },
          {
            Punkt: 'Preis',
            Angaben: 'Kostenlos und quelloffen; gptme.ai ist ein separater verwalteter Dienst',
          },
          {
            Punkt: 'Quellcode',
            Angaben: '[gptme/gptme](https://github.com/gptme/gptme), MIT',
          },
          {
            Punkt: 'Datenschutzerklärung',
            Angaben: '[gptme.ai/privacy](https://gptme.ai/privacy) (gptme.ai)',
          },
        ],
        note: 'Die Desktop-App bringt ihren Server mit, Python ist nicht nötig. Das pip-Paket verlangt Python 3.11.5 oder neuer.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: ['**Das Folgende stammt aus README und Dokumentation; nichts davon wurde getestet.**'],
        items: [
          'Shell- und Python-Werkzeuge, die ihren Zustand zwischen Befehlen behalten, sowie das Patchen von Dateien.',
          'Ein Browser-Werkzeug auf Basis von Playwright, Bildeingabe und Desktop-Steuerung.',
          'MCP-Server als zusätzliche Werkzeuge und ein REST-Server mit Weboberfläche.',
          'Lessons und Skills, die in den Kontext geladen werden, wenn sie zur Aufgabe passen.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: '**Der Agent liest alles, was Ihr Benutzerkonto lesen kann, und das Gelesene geht an das gewählte Modell.** Mit einem lokalen Server läuft das Modell auf Ihrem Rechner; bei einem Cloud-Anbieter werden die Inhalte dorthin gesendet. Die Sicherheitsseite rät zu einem lokalen Modell für Daten, die den Rechner nicht verlassen dürfen. Web-Werkzeuge können trotzdem externe Seiten kontaktieren. Für den verwalteten Dienst gptme.ai gilt eine eigene [Datenschutzerklärung](https://gptme.ai/privacy).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es passt und für wen nicht',
        items: [
          '**Passt gut:** für Entwickler, die im Terminal arbeiten und Befehle vor der Ausführung prüfen.',
          '**Passt gut:** für alle, die geplante oder lang laufende Agenten auf dem eigenen Server wollen.',
          '**Passt schlecht:** wenn Sie nur ein einfaches Chatfenster für ein kleines lokales Modell suchen oder keinem Agenten Ihre Benutzerrechte geben möchten. Ein Container oder eine virtuelle Maschine begrenzt den Schaden.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Wettbewerber und Alternativen',
        itemHeadings: true,
        columns: ['App', 'Unterschied'],
        rows: [
          {
            App: '[Aider](/de/power-local-llm/aider-review)',
            Unterschied: 'Ein Pair-Programmer im Terminal mit Fokus auf Git-basierte Änderungen über mehrere Dateien.',
          },
          {
            App: '[opencode](/de/power-local-llm/opencode-review)',
            Unterschied: 'Ein terminalorientierter Coding-Agent mit vielen Modellanbietern, auch lokalen.',
          },
          {
            App: '[Goose](/de/power-local-llm/goose-review)',
            Unterschied: 'Ein Agent mit Desktop- und Kommandozeilenversion für Programmierung und Automatisierung.',
          },
        ],
        note: 'Lizenzen und Funktionen ändern sich; prüfen Sie jedes Projekt vor der Wahl. Keines wurde gegen gptme getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Funktioniert gptme ohne Cloud-API-Schlüssel?',
            a: 'Ja, wenn Sie einen lokalen OpenAI-kompatiblen Server wie Ollama oder LM Studio angeben; das Modellpräfix local/ nutzt diesen Server.',
          },
          {
            q: 'Kann gptme vor jeder Aktion fragen?',
            a: 'Im Server und in der Weboberfläche führt GPTME_TOOL_AUTO_APPROVE=off laut Sicherheitsseite dazu, dass bei jedem Aufruf gefragt wird.',
          },
          {
            q: 'Gibt es eine Sandbox?',
            a: 'Es gibt eine optionale Sandbox für Shell- und Python-Werkzeuge (GPTME_SANDBOX); laut Dokumentation wird sie noch wenig genutzt.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'gptme passt zu allen, die einen skriptfähigen Agenten auf dem eigenen Rechner wollen und ihn sorgfältig einrichten. Der lokale Weg funktioniert, braucht aber ein größeres Kontextfenster, als Ollama auf vielen Rechnern setzt, und ein Modell, das Werkzeugaufrufe beherrscht. Behandeln Sie nicht interaktive Läufe als unbeaufsichtigt und sperren Sie sie in einen Container.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[gptme.org](https://gptme.org) — Website mit Funktionen und Downloadlinks, gelesen am 25. Dezember 2026.',
          '[Custom and local providers](https://gptme.org/docs/providers-custom.html) — Hinweise zu Kontextfenster und Modellgröße.',
          '[Security](https://gptme.org/docs/security.html) — Freigabemodi, Datenfluss und Sandbox.',
          '[App documentation](https://gptme.org/docs/app.html) — Verhalten der Desktop- und Android-App.',
          '[gptme/gptme](https://github.com/gptme/gptme) — Repository, Lizenz und Release Notes; Version 0.40.1 vom 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Aider](/de/power-local-llm/aider-review) — Ein Pair-Programmer im Terminal mit Fokus auf Git-basierte Änderungen über mehrere Dateien.',
          '[opencode](/de/power-local-llm/opencode-review) — Ein terminalorientierter Coding-Agent mit vielen Modellanbietern, auch lokalen.',
          '[Goose](/de/power-local-llm/goose-review) — Ein Agent mit Desktop- und Kommandozeilenversion für Programmierung und Automatisierung.',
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
    theme: 'Coding Assistants',
    title: 'Avis gptme : agrandissez d’abord le contexte d’Ollama',
    seoTitle: 'Avis gptme : agrandissez d’abord le contexte d’Ollama',
    intro: 'gptme est un agent d’IA gratuit sous licence MIT, développé par Superuser Labs, qui s’exécute dans le terminal ou en application de bureau, avec des modèles cloud ou locaux. Cet avis s’appuie sur le [site de gptme](https://gptme.org), sa documentation, son dépôt et ses notes de version, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé gptme.',
    metaDescription: 'Avec Ollama, gptme peut perdre sans message une partie de ses instructions au contexte par défaut. Quoi régler et ce que l’agent peut exécuter.',
    twitterDescription: 'Avis gptme : le réglage Ollama à changer d’abord, quand l’agent agit sans demander et comment l’installer.',
    audience: 'Toute personne qui veut un agent capable de modifier des fichiers et de lancer des commandes sur sa machine, avec un modèle local.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis gptme',
    targetKeywords: [
      'gptme avis',
      'gptme ollama',
      'gptme llm local',
      'application gptme',
      'gptme fenêtre de contexte',
      'agent terminal gptme',
    ],
    current_models_mentioned: ['llama3.1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**gptme est un agent open source qui écrit du code, lance des commandes shell et modifie des fichiers avec vos droits.** **Avec Ollama, agrandissez la fenêtre de contexte avant la première discussion, sinon le modèle risque de ne pas voir toutes les instructions de gptme.**',
    quickAnswerTop: {
      fr: {
        question: 'Pourquoi gptme se comporte-t-il mal avec un modèle Ollama local ?',
        answer: 'Une cause probable est une fenêtre trop petite. Selon le [guide des fournisseurs personnalisés](https://gptme.org/docs/providers-custom.html), Ollama accorde 4 096 tokens à un modèle sur les machines de moins de 24 Go de VRAM, alors que les instructions et outils de gptme en occupent environ 11 000. Ollama supprime ce qui dépasse, depuis le début et sans erreur.',
        bullets: [
          'Lancez le serveur avec OLLAMA_CONTEXT_LENGTH=32768 ollama serve, ou changez le réglage dans l’application Ollama.',
          'ollama ps indique la fenêtre utilisée.',
          'Pour un travail d’agent, le guide conseille des modèles d’au moins 7B, par exemple llama3.1:8b.',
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
        label: 'Avant d’installer gptme',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que gptme ?',
        anchor: 'what-is-gptme',
      },
      {
        label: 'Obtenir l’application',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Circulation des données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui, et pour qui non',
        anchor: 'who-should-use',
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
            text: 'gptme est un agent gratuit pour terminal et bureau, capable d’utiliser un modèle exécuté sur votre ordinateur.',
          },
          {
            type: 'plain-terms',
            text: 'Vous décrivez une tâche, l’agent lit les fichiers, lance les commandes et modifie le code ; dans le mode par défaut il demande d’abord.',
          },
        ],
        items: [
          'Version actuelle : 0.40.1, publiée le 25 décembre 2026.',
          'Licence : MIT ; éditeur : Superuser Labs, une société suédoise.',
          'Versions de bureau : Mac Apple Silicon, Windows 64 bits et Linux x86-64.',
          'Modèles : serveurs locaux comme Ollama, ou fournisseurs cloud avec votre clé ou votre abonnement.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur la documentation officielle ; sans test par PromptQuorum, la vitesse et la qualité ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer gptme',
        content: '**Trois points que la page d’accueil ne met pas en avant déterminent le bon fonctionnement et la sécurité de gptme.**',
        items: [
          'Fenêtre de contexte : voir la réponse rapide ci-dessus. La version 0.40.0 avertit quand un serveur de modèles tronque les instructions, d’après ses [notes de version](https://github.com/gptme/gptme/releases/tag/v0.40.0).',
          'Validation : la [page sécurité](https://gptme.org/docs/security.html) précise que les exécutions non interactives n’ont aucune confirmation ; chaque outil s’exécute sans demander.',
          'Windows : pour la ligne de commande, la documentation renvoie vers WSL ou Docker ; l’application de bureau a son propre installateur .exe.',
          'Android : l’APK ne peut pas lancer de serveur local ; selon la [documentation de l’application](https://gptme.org/docs/app.html), elle se connecte à gptme.ai ou à votre gptme-server.',
          'Ce que cette page apporte : le réglage Ollama, les règles de validation et les limites par plateforme réunis.',
        ],
      },
      overview: {
        id: 'what-is-gptme',
        title: 'Qu’est-ce que gptme ?',
        content: [
          '**gptme est un agent généraliste qui travaille dans votre véritable shell, votre environnement Python et vos fichiers.** Le premier commit date du printemps 2023.',
          'Outre les tâches ponctuelles, le projet propose des agents persistants avec liste de tâches, mémoire conservée dans git et planification, créés avec la commande gptme-agent.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir l’application',
        content: [
          '**Installez l’application de bureau depuis la page de téléchargement, ou l’outil en ligne de commande avec pipx ou uv.**',
        ],
        columns: ['Élément', 'Détails'],
        rows: [
          {
            'Élément': 'Site web',
            Détails: '[gptme.org](https://gptme.org)',
          },
          {
            'Élément': 'Application de bureau',
            Détails: '[Téléchargements gptme](https://gptme.org/downloads/) : .dmg (Apple Silicon), .exe (Windows 64 bits), AppImage, .deb, .rpm',
          },
          {
            'Élément': 'Terminal',
            Détails: 'pipx install gptme ou uv tool install gptme',
          },
          {
            'Élément': 'Prix',
            Détails: 'Gratuit et open source ; gptme.ai est un service géré distinct',
          },
          {
            'Élément': 'Code source',
            Détails: '[gptme/gptme](https://github.com/gptme/gptme), MIT',
          },
          {
            'Élément': 'Politique de confidentialité',
            Détails: '[gptme.ai/privacy](https://gptme.ai/privacy) (gptme.ai)',
          },
        ],
        note: 'L’application embarque son serveur, Python n’est donc pas nécessaire. Le paquet pip exige Python 3.11.5 ou plus récent.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Les éléments suivants viennent du README et de la documentation ; aucun n’a été testé.**',
        ],
        items: [
          'Des outils shell et Python qui conservent leur état entre les commandes, et l’application de correctifs aux fichiers.',
          'Un outil navigateur basé sur Playwright, la lecture d’images et le contrôle du bureau.',
          'Des serveurs MCP comme outils supplémentaires et un serveur REST avec interface web.',
          'Des leçons et des compétences ajoutées au contexte lorsqu’elles correspondent à la tâche.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: '**L’agent lit tout ce que votre compte utilisateur peut lire, et ce qu’il lit est transmis au modèle choisi.** Avec un serveur local, le modèle tourne sur votre machine ; avec un fournisseur cloud, le contenu lui est envoyé. La page sécurité conseille un modèle local pour les données qui ne doivent pas quitter l’ordinateur. Les outils web peuvent malgré tout contacter des sites externes. Le service géré gptme.ai a sa propre [politique de confidentialité](https://gptme.ai/privacy).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui non',
        items: [
          '**Adapté :** aux développeurs qui travaillent en terminal et relisent les commandes avant exécution.',
          '**Adapté :** à qui veut des agents planifiés ou de longue durée sur son propre serveur.',
          '**Peu adapté :** si vous voulez seulement une fenêtre de discussion pour un petit modèle local, ou si vous refusez de donner vos droits à un agent. Un conteneur ou une machine virtuelle limite les dégâts.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: ['Application', 'Différence'],
        rows: [
          {
            Application: '[Aider](/fr/power-local-llm/aider-review)',
            Différence: 'Un binôme de programmation en terminal axé sur des modifications git sur plusieurs fichiers.',
          },
          {
            Application: '[opencode](/fr/power-local-llm/opencode-review)',
            Différence: 'Un agent de code orienté terminal compatible avec de nombreux fournisseurs, dont des modèles locaux.',
          },
          {
            Application: '[Goose](/fr/power-local-llm/goose-review)',
            Différence: 'Un agent avec versions bureau et ligne de commande pour le code et l’automatisation.',
          },
        ],
        note: 'Les licences et les fonctions évoluent ; vérifiez chaque projet avant de choisir. Aucun n’a été testé face à gptme.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'gptme fonctionne-t-il sans clé API cloud ?',
            a: 'Oui, en le pointant vers un serveur local compatible OpenAI comme Ollama ou LM Studio ; le préfixe de modèle local/ utilise ce serveur.',
          },
          {
            q: 'Peut-on obliger gptme à demander avant chaque action ?',
            a: 'Dans le serveur et l’interface web, GPTME_TOOL_AUTO_APPROVE=off fait demander à chaque appel, selon la page sécurité.',
          },
          {
            q: 'Existe-t-il un bac à sable ?',
            a: 'Un bac à sable facultatif existe pour les outils shell et Python (GPTME_SANDBOX) ; la documentation indique qu’il est encore peu utilisé.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'gptme convient à qui veut un agent scriptable sur sa machine et prend le temps de le configurer. La voie locale fonctionne, mais exige une fenêtre de contexte plus grande que celle qu’Ollama attribue sur beaucoup d’ordinateurs et un modèle capable d’appeler des outils. Considérez les exécutions non interactives comme non surveillées et isolez-les dans un conteneur.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[gptme.org](https://gptme.org) — site avec fonctions et liens de téléchargement, consulté le 25 décembre 2026.',
          '[Custom and local providers](https://gptme.org/docs/providers-custom.html) — conseils sur la fenêtre de contexte et la taille des modèles.',
          '[Security](https://gptme.org/docs/security.html) — modes de validation, circulation des données et bac à sable.',
          '[App documentation](https://gptme.org/docs/app.html) — fonctionnement des applications de bureau et Android.',
          '[gptme/gptme](https://github.com/gptme/gptme) — dépôt, licence et notes de version ; version 0.40.1 du 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Aider](/fr/power-local-llm/aider-review) — Un binôme de programmation en terminal axé sur des modifications git sur plusieurs fichiers.',
          '[opencode](/fr/power-local-llm/opencode-review) — Un agent de code orienté terminal compatible avec de nombreux fournisseurs, dont des modèles locaux.',
          '[Goose](/fr/power-local-llm/goose-review) — Un agent avec versions bureau et ligne de commande pour le code et l’automatisation.',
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
    theme: 'Coding Assistants',
    title: 'Análisis de gptme: amplía antes el contexto de Ollama',
    seoTitle: 'Análisis de gptme: amplía antes el contexto de Ollama',
    intro: 'gptme es un agente de IA gratuito con licencia MIT, de Superuser Labs, que funciona en la terminal o como aplicación de escritorio, con modelos en la nube o locales. Este análisis se basa en la [web de gptme](https://gptme.org), su documentación, el repositorio y las notas de versión, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado gptme.',
    metaDescription: 'Con Ollama, gptme puede perder sin aviso parte de sus instrucciones con el contexto por defecto. Qué ajustar y qué puede ejecutar el agente.',
    twitterDescription: 'Análisis de gptme: el ajuste de Ollama que conviene cambiar primero, cuándo actúa sin preguntar y cómo se instala.',
    audience: 'Quienes buscan un agente que edite archivos y ejecute órdenes en su propio equipo, usando un modelo local.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de gptme',
    targetKeywords: [
      'gptme análisis',
      'gptme ollama',
      'gptme llm local',
      'gptme aplicación de escritorio',
      'gptme ventana de contexto',
      'agente de terminal gptme',
    ],
    current_models_mentioned: ['llama3.1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**gptme es un agente de código abierto que escribe código, ejecuta órdenes de shell y edita archivos con tus permisos.** **Con Ollama, amplía la ventana de contexto antes del primer chat; de lo contrario el modelo quizá no vea todas las instrucciones de gptme.**',
    quickAnswerTop: {
      es: {
        question: '¿Por qué gptme falla con un modelo local de Ollama?',
        answer: 'Una causa probable es una ventana demasiado pequeña. Según la [guía de proveedores propios](https://gptme.org/docs/providers-custom.html), Ollama da 4.096 tokens a un modelo en equipos con menos de 24 GB de VRAM, mientras que las instrucciones y herramientas de gptme ocupan unos 11.000. Ollama descarta lo que no cabe, desde el principio y sin error.',
        bullets: [
          'Inicia el servidor con OLLAMA_CONTEXT_LENGTH=32768 ollama serve o cambia el ajuste en la app de Ollama.',
          'ollama ps muestra la ventana en uso.',
          'Para tareas de agente, la guía recomienda modelos de 7B o más, por ejemplo llama3.1:8b.',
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
        label: 'Antes de instalar gptme',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es gptme?',
        anchor: 'what-is-gptme',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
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
        label: 'Para quién es y para quién no',
        anchor: 'who-should-use',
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
            text: 'gptme es un agente gratuito para terminal y escritorio que puede usar un modelo que se ejecuta en tu propio ordenador.',
          },
          {
            type: 'plain-terms',
            text: 'Describes una tarea y el agente lee archivos, ejecuta órdenes y modifica código; en el modo por defecto pregunta antes.',
          },
        ],
        items: [
          'Versión actual: 0.40.1, publicada el 25 de diciembre de 2026.',
          'Licencia: MIT; lo desarrolla Superuser Labs, una empresa de Suecia.',
          'Versiones de escritorio para Mac con Apple Silicon, Windows de 64 bits y Linux x86-64.',
          'Modelos: servidores locales como Ollama o proveedores en la nube con tu clave o suscripción.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la documentación oficial; PromptQuorum no lo ha probado, así que no valora velocidad ni calidad de las respuestas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar gptme',
        content: '**Tres cuestiones que la portada no destaca determinan lo bien y lo seguro que funciona gptme.**',
        items: [
          'Ventana de contexto: consulta la respuesta rápida de arriba. La versión 0.40.0 avisa cuando un servidor de modelos recorta las instrucciones, según sus [notas de versión](https://github.com/gptme/gptme/releases/tag/v0.40.0).',
          'Aprobación: la [página de seguridad](https://gptme.org/docs/security.html) indica que las ejecuciones no interactivas carecen de confirmaciones y cada herramienta se ejecuta sin preguntar.',
          'Windows: para la línea de órdenes la documentación remite a WSL o Docker; la app de escritorio tiene su propio instalador .exe.',
          'Android: el APK no puede ejecutar un servidor local; según la [documentación de la app](https://gptme.org/docs/app.html), se conecta a gptme.ai o a tu gptme-server.',
          'Lo que añade esta página: el ajuste de Ollama, las reglas de aprobación y los límites por plataforma en un solo lugar.',
        ],
      },
      overview: {
        id: 'what-is-gptme',
        title: '¿Qué es gptme?',
        content: [
          '**gptme es un agente de uso general que trabaja en tu shell real, tu entorno de Python y tu sistema de archivos.** El primer commit es de la primavera de 2023.',
          'Además de tareas puntuales, el proyecto ofrece agentes persistentes con lista de tareas, memoria guardada en git y programación horaria, creados con la orden gptme-agent.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Instala la app de escritorio desde la página de descargas, o la herramienta de línea de órdenes con pipx o uv.**',
        ],
        columns: ['Elemento', 'Detalles'],
        rows: [
          {
            Elemento: 'Sitio web',
            Detalles: '[gptme.org](https://gptme.org)',
          },
          {
            Elemento: 'App de escritorio',
            Detalles: '[Descargas de gptme](https://gptme.org/downloads/): .dmg (Apple Silicon), .exe (Windows 64 bits), AppImage, .deb, .rpm',
          },
          {
            Elemento: 'Terminal',
            Detalles: 'pipx install gptme o uv tool install gptme',
          },
          {
            Elemento: 'Precio',
            Detalles: 'Gratis y de código abierto; gptme.ai es un servicio gestionado aparte',
          },
          {
            Elemento: 'Código fuente',
            Detalles: '[gptme/gptme](https://github.com/gptme/gptme), MIT',
          },
          {
            Elemento: 'Política de privacidad',
            Detalles: '[gptme.ai/privacy](https://gptme.ai/privacy) (gptme.ai)',
          },
        ],
        note: 'La app de escritorio incluye su servidor, así que no hace falta Python. El paquete pip requiere Python 3.11.5 o posterior.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: ['**Lo siguiente procede del README y la documentación; nada se ha probado.**'],
        items: [
          'Herramientas de shell y Python que conservan el estado entre órdenes, y parches sobre archivos.',
          'Una herramienta de navegador basada en Playwright, lectura de imágenes y control del escritorio.',
          'Servidores MCP como herramientas adicionales y un servidor REST con interfaz web.',
          'Lecciones y habilidades que se añaden al contexto cuando encajan con la tarea.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: '**El agente lee todo lo que puede leer tu cuenta de usuario, y lo leído se envía al modelo elegido.** Con un servidor local el modelo se ejecuta en tu equipo; con un proveedor en la nube, el contenido se le envía. La página de seguridad aconseja un modelo local para datos que no deban salir del ordenador. Las herramientas web pueden aun así contactar con sitios externos. El servicio gestionado gptme.ai tiene su propia [política de privacidad](https://gptme.ai/privacy).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** con desarrolladores que trabajan en terminal y revisan las órdenes antes de ejecutarlas.',
          '**Encaja:** con quien quiera agentes programados o de larga duración en su propio servidor.',
          '**No encaja:** si solo quieres una ventana de chat para un modelo local pequeño o no aceptas dar tus permisos a un agente. Un contenedor o una máquina virtual limita los daños.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: ['Aplicación', 'En qué se diferencia'],
        rows: [
          {
            Aplicación: '[Aider](/es/power-local-llm/aider-review)',
            'En qué se diferencia': 'Un compañero de programación en terminal centrado en cambios con git en varios archivos.',
          },
          {
            Aplicación: '[opencode](/es/power-local-llm/opencode-review)',
            'En qué se diferencia': 'Un agente de código para terminal compatible con muchos proveedores, incluidos modelos locales.',
          },
          {
            Aplicación: '[Goose](/es/power-local-llm/goose-review)',
            'En qué se diferencia': 'Un agente con versiones de escritorio y línea de órdenes para programar y automatizar.',
          },
        ],
        note: 'Las licencias y funciones cambian; comprueba cada proyecto antes de elegir. Ninguno se ha probado frente a gptme.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona gptme sin clave de API en la nube?',
            a: 'Sí, apuntándolo a un servidor local compatible con OpenAI como Ollama o LM Studio; el prefijo de modelo local/ usa ese servidor.',
          },
          {
            q: '¿Puede preguntar antes de cada acción?',
            a: 'En el servidor y la interfaz web, GPTME_TOOL_AUTO_APPROVE=off hace que pregunte en cada llamada, según la página de seguridad.',
          },
          {
            q: '¿Hay un entorno aislado?',
            a: 'Existe un aislamiento opcional para las herramientas de shell y Python (GPTME_SANDBOX); la documentación dice que aún se usa poco.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'gptme es adecuado para quien quiera un agente programable en su equipo y lo configure con cuidado. La vía local funciona, pero necesita una ventana de contexto mayor que la que Ollama fija en muchos ordenadores y un modelo capaz de llamar herramientas. Trata las ejecuciones no interactivas como sin supervisión y aíslalas en un contenedor.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[gptme.org](https://gptme.org) — web con funciones y enlaces de descarga, consultada el 25 de diciembre de 2026.',
          '[Custom and local providers](https://gptme.org/docs/providers-custom.html) — consejos sobre ventana de contexto y tamaño de modelo.',
          '[Security](https://gptme.org/docs/security.html) — modos de aprobación, flujo de datos y aislamiento.',
          '[App documentation](https://gptme.org/docs/app.html) — funcionamiento de las apps de escritorio y Android.',
          '[gptme/gptme](https://github.com/gptme/gptme) — repositorio, licencia y notas de versión; versión 0.40.1 del 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Aider](/es/power-local-llm/aider-review) — Un compañero de programación en terminal centrado en cambios con git en varios archivos.',
          '[opencode](/es/power-local-llm/opencode-review) — Un agente de código para terminal compatible con muchos proveedores, incluidos modelos locales.',
          '[Goose](/es/power-local-llm/goose-review) — Un agente con versiones de escritorio y línea de órdenes para programar y automatizar.',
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
    theme: 'Coding Assistants',
    title: 'Análise do gptme: amplie antes o contexto do Ollama',
    seoTitle: 'Análise do gptme: amplie antes o contexto do Ollama',
    intro: 'O gptme é um agente de IA gratuito, com licença MIT, da Superuser Labs, que roda no terminal ou como aplicativo de desktop, com modelos na nuvem ou locais. Esta análise se baseia no [site do gptme](https://gptme.org), na documentação, no repositório e nas notas de versão, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o gptme.',
    metaDescription: 'Com o Ollama, o gptme pode perder sem aviso parte das instruções no contexto padrão. Veja o que ajustar, o que o agente executa e como instalar.',
    twitterDescription: 'Análise do gptme: o ajuste do Ollama que vem primeiro, quando o agente age sem perguntar e como instalar.',
    audience: 'Quem procura um agente que edite arquivos e execute comandos no próprio computador, usando um modelo local.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do gptme',
    targetKeywords: [
      'gptme análise',
      'gptme ollama',
      'gptme llm local',
      'gptme aplicativo desktop',
      'gptme janela de contexto',
      'agente de terminal gptme',
    ],
    current_models_mentioned: ['llama3.1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**O gptme é um agente de código aberto que escreve código, executa comandos de shell e edita arquivos com as suas permissões.** **Com o Ollama, aumente a janela de contexto antes da primeira conversa, ou o modelo talvez não veja todas as instruções do gptme.**',
    quickAnswerTop: {
      pt: {
        question: 'Por que o gptme se comporta mal com um modelo local do Ollama?',
        answer: 'Uma causa provável é uma janela pequena demais. Segundo o [guia de provedores personalizados](https://gptme.org/docs/providers-custom.html), o Ollama dá 4.096 tokens a um modelo em máquinas com menos de 24 GB de VRAM, enquanto as instruções e ferramentas do gptme ocupam cerca de 11.000. O Ollama descarta o que não cabe, desde o início e sem erro.',
        bullets: [
          'Inicie o servidor com OLLAMA_CONTEXT_LENGTH=32768 ollama serve ou mude o ajuste no app do Ollama.',
          'ollama ps mostra a janela em uso.',
          'Para tarefas de agente, o guia recomenda modelos de 7B ou mais, como llama3.1:8b.',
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
        label: 'Antes de instalar o gptme',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o gptme?',
        anchor: 'what-is-gptme',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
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
        label: 'Para quem serve e para quem não serve',
        anchor: 'who-should-use',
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
            text: 'O gptme é um agente gratuito para terminal e desktop que pode usar um modelo rodando no seu próprio computador.',
          },
          {
            type: 'plain-terms',
            text: 'Você descreve uma tarefa, e o agente lê arquivos, executa comandos e altera código; no modo padrão ele pergunta antes.',
          },
        ],
        items: [
          'Versão atual: 0.40.1, lançada em 25 de dezembro de 2026.',
          'Licença: MIT; desenvolvido pela Superuser Labs, uma empresa da Suécia.',
          'Versões de desktop para Mac com Apple Silicon, Windows 64 bits e Linux x86-64.',
          'Modelos: servidores locais como o Ollama ou provedores de nuvem com sua chave ou assinatura.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseada na documentação oficial; sem teste da PromptQuorum, velocidade e qualidade das respostas não são avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o gptme',
        content: '**Três pontos que a página inicial não destaca definem se o gptme funciona bem e com segurança.**',
        items: [
          'Janela de contexto: veja a resposta rápida acima. A versão 0.40.0 avisa quando um servidor de modelos corta as instruções, segundo as [notas de versão](https://github.com/gptme/gptme/releases/tag/v0.40.0).',
          'Aprovação: a [página de segurança](https://gptme.org/docs/security.html) diz que execuções não interativas não têm confirmações, e toda ferramenta roda sem perguntar.',
          'Windows: para a linha de comando, a documentação indica WSL ou Docker; o app de desktop tem instalador .exe próprio.',
          'Android: o APK não roda um servidor local; segundo a [documentação do app](https://gptme.org/docs/app.html), ele se conecta à gptme.ai ou ao seu gptme-server.',
          'O que esta página acrescenta: o ajuste do Ollama, as regras de aprovação e os limites por plataforma num só lugar.',
        ],
      },
      overview: {
        id: 'what-is-gptme',
        title: 'O que é o gptme?',
        content: [
          '**O gptme é um agente de uso geral que trabalha no seu shell real, no ambiente Python e no sistema de arquivos.** O primeiro commit é da primavera de 2023.',
          'Além de tarefas avulsas, o projeto oferece agentes persistentes com lista de tarefas, memória guardada no git e agendamento, criados com o comando gptme-agent.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Instale o app de desktop pela página de downloads ou a ferramenta de linha de comando com pipx ou uv.**',
        ],
        columns: ['Item', 'Detalhes'],
        rows: [
          {
            Item: 'Site oficial',
            Detalhes: '[gptme.org](https://gptme.org)',
          },
          {
            Item: 'App de desktop',
            Detalhes: '[Downloads do gptme](https://gptme.org/downloads/): .dmg (Apple Silicon), .exe (Windows 64 bits), AppImage, .deb, .rpm',
          },
          {
            Item: 'Terminal',
            Detalhes: 'pipx install gptme ou uv tool install gptme',
          },
          {
            Item: 'Preço',
            Detalhes: 'Grátis e de código aberto; gptme.ai é um serviço gerenciado separado',
          },
          {
            Item: 'Código-fonte',
            Detalhes: '[gptme/gptme](https://github.com/gptme/gptme), MIT',
          },
          {
            Item: 'Política de privacidade',
            Detalhes: '[gptme.ai/privacy](https://gptme.ai/privacy) (gptme.ai)',
          },
        ],
        note: 'O app de desktop traz o próprio servidor, então não precisa de Python. O pacote pip exige Python 3.11.5 ou mais novo.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: ['**O que segue vem do README e da documentação; nada foi testado.**'],
        items: [
          'Ferramentas de shell e Python que mantêm o estado entre comandos, além de patches em arquivos.',
          'Uma ferramenta de navegador baseada em Playwright, leitura de imagens e controle da área de trabalho.',
          'Servidores MCP como ferramentas extras e um servidor REST com interface web.',
          'Lições e habilidades adicionadas ao contexto quando combinam com a tarefa.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: '**O agente lê tudo o que a sua conta de usuário pode ler, e o que ele lê vai para o modelo escolhido.** Com um servidor local, o modelo roda na sua máquina; com um provedor de nuvem, o conteúdo é enviado a ele. A página de segurança recomenda um modelo local para dados que não podem sair do computador. Ferramentas web ainda podem acessar sites externos. O serviço gerenciado gptme.ai tem sua própria [política de privacidade](https://gptme.ai/privacy).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não serve',
        items: [
          '**Serve bem:** para desenvolvedores que trabalham no terminal e revisam comandos antes de rodar.',
          '**Serve bem:** para quem quer agentes agendados ou de longa duração no próprio servidor.',
          '**Não serve:** se você só quer uma janela de chat para um modelo local pequeno ou não aceita dar suas permissões a um agente. Um contêiner ou máquina virtual limita os danos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: ['Aplicativo', 'No que difere'],
        rows: [
          {
            Aplicativo: '[Aider](/pt/power-local-llm/aider-review)',
            'No que difere': 'Um parceiro de programação no terminal focado em alterações com git em vários arquivos.',
          },
          {
            Aplicativo: '[opencode](/pt/power-local-llm/opencode-review)',
            'No que difere': 'Um agente de código para terminal compatível com muitos provedores, inclusive modelos locais.',
          },
          {
            Aplicativo: '[Goose](/pt/power-local-llm/goose-review)',
            'No que difere': 'Um agente com versões de desktop e linha de comando para programar e automatizar.',
          },
        ],
        note: 'Licenças e recursos mudam; confira cada projeto antes de escolher. Nenhum foi testado contra o gptme.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O gptme funciona sem chave de API na nuvem?',
            a: 'Sim, apontando para um servidor local compatível com OpenAI, como Ollama ou LM Studio; o prefixo de modelo local/ usa esse servidor.',
          },
          {
            q: 'Dá para exigir pergunta antes de cada ação?',
            a: 'No servidor e na interface web, GPTME_TOOL_AUTO_APPROVE=off faz o agente perguntar em toda chamada, segundo a página de segurança.',
          },
          {
            q: 'Existe um sandbox?',
            a: 'Há um sandbox opcional para as ferramentas de shell e Python (GPTME_SANDBOX); a documentação diz que ainda é pouco usado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O gptme serve a quem quer um agente programável no próprio computador e o configura com cuidado. O caminho local funciona, mas exige uma janela de contexto maior que a definida pelo Ollama em muitas máquinas e um modelo que saiba chamar ferramentas. Trate execuções não interativas como sem supervisão e isole-as num contêiner.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[gptme.org](https://gptme.org) — site com recursos e links de download, lido em 25 de dezembro de 2026.',
          '[Custom and local providers](https://gptme.org/docs/providers-custom.html) — orientações sobre janela de contexto e tamanho de modelo.',
          '[Security](https://gptme.org/docs/security.html) — modos de aprovação, fluxo de dados e sandbox.',
          '[App documentation](https://gptme.org/docs/app.html) — funcionamento dos apps de desktop e Android.',
          '[gptme/gptme](https://github.com/gptme/gptme) — repositório, licença e notas de versão; versão 0.40.1 de 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Aider](/pt/power-local-llm/aider-review) — Um parceiro de programação no terminal focado em alterações com git em vários arquivos.',
          '[opencode](/pt/power-local-llm/opencode-review) — Um agente de código para terminal compatível com muitos provedores, inclusive modelos locais.',
          '[Goose](/pt/power-local-llm/goose-review) — Um agente com versões de desktop e linha de comando para programar e automatizar.',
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
    theme: 'Coding Assistants',
    title: 'gptmeレビュー：まずOllamaのコンテキスト長を広げる',
    seoTitle: 'gptmeレビュー：まずOllamaのコンテキスト長を広げる',
    intro: 'gptmeはSuperuser Labsが開発するMITライセンスの無料AIエージェントで、ターミナルまたはデスクトップアプリで動き、クラウドのモデルもローカルのモデルも使えます。本記事は2026年12月25日に確認した[公式サイト](https://gptme.org)、ドキュメント、リポジトリ、リリースノートに基づきます。PromptQuorumはインストールも動作検証もしていません。',
    metaDescription: 'gptmeをOllamaで使うと、初期設定のコンテキスト長では指示の一部がエラーなく失われることがあります。設定すべき値、確認なしで実行される条件、入手方法をまとめます。',
    twitterDescription: 'gptmeレビュー：最初に変えるOllamaの設定、確認なしで実行される条件、インストール方法。',
    audience: '自分のパソコンでファイル編集やコマンド実行ができるエージェントを、ローカルモデルで使いたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'gptme レビュー',
    targetKeywords: ['gptme レビュー', 'gptme ollama', 'gptme ローカルLLM', 'gptme デスクトップアプリ', 'gptme コンテキスト長', 'gptme ターミナル エージェント'],
    current_models_mentioned: ['llama3.1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**gptmeは、利用者の権限でコードを書き、シェルコマンドを実行し、ファイルを編集するオープンソースのエージェントです。** **Ollamaと組み合わせる場合は、最初の会話の前にコンテキスト長を広げないと、モデルがgptmeの指示をすべて読めないおそれがあります。**',
    quickAnswerTop: {
      ja: {
        question: 'ローカルのOllamaモデルでgptmeの挙動がおかしいのはなぜですか。',
        answer: '原因の一つとして考えられるのはコンテキスト長の不足です。[カスタムプロバイダーの案内](https://gptme.org/docs/providers-custom.html)によると、VRAMが24GB未満のマシンではOllamaがモデルに4,096トークンしか割り当てない一方、gptmeの指示とツール定義は約11,000トークンあります。収まらない分は先頭から、エラーなしで切り捨てられます。',
        bullets: [
          'OLLAMA_CONTEXT_LENGTH=32768 ollama serveで起動するか、Ollamaアプリの設定を変更します。',
          '使用中の値はollama psで確認できます。',
          '同じ案内では、エージェント用途に7B以上（例：llama3.1:8b）が勧められています。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイック回答',
        anchor: 'quick-answer',
      },
      {
        label: 'gptmeをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'gptmeとは',
        anchor: 'what-is-gptme',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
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
        label: '向いている人・向いていない人',
        anchor: 'who-should-use',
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
            text: 'gptmeは、手元のパソコンで動くモデルを使える、ターミナルとデスクトップ向けの無料エージェントです。',
          },
          {
            type: 'plain-terms',
            text: '作業内容を伝えると、ファイルを読み、コマンドを実行してコードを直します。標準設定では事前に確認を求めます。',
          },
        ],
        items: [
          '現行版は0.40.1（2026年12月25日公開）。',
          'ライセンスはMIT。開発元はスウェーデンの企業Superuser Labs。',
          'デスクトップ版はApple Silicon搭載Mac、64ビットWindows、x86-64 Linux向け。',
          'モデルはOllamaなどのローカルサーバー、または自分のキーや契約で使うクラウド事業者。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式ドキュメントに基づく記事です。PromptQuorumは検証していないため、速度や回答品質は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'gptmeをインストールする前に',
        content: '**公式トップページが前面に出していない3点が、使い勝手と安全性を左右します。**',
        items: [
          'コンテキスト長：上のクイック回答を参照してください。[リリースノート](https://github.com/gptme/gptme/releases/tag/v0.40.0)によると、0.40.0からはモデルサーバーが指示を切り詰めると警告します。',
          '承認：[セキュリティのページ](https://gptme.org/docs/security.html)によると、非対話実行では確認がなく、すべてのツールが確認なしで実行されます。',
          'Windows：コマンドライン版はWSLまたはDockerが案内されています。デスクトップアプリには専用の.exeがあります。',
          'Android：APKはローカルサーバーを動かせず、[アプリの説明](https://gptme.org/docs/app.html)ではgptme.aiか自分のgptme-serverに接続します。',
          '本記事の追加点：Ollamaの設定、承認ルール、プラットフォーム上の制約を一か所にまとめました。',
        ],
      },
      overview: {
        id: 'what-is-gptme',
        title: 'gptmeとは',
        content: [
          '**gptmeは、実際のシェル、Python環境、ファイルシステムで作業する汎用エージェントです。** 最初のコミットは2023年春です。',
          '単発の作業のほか、タスク一覧、gitで管理する記憶、定期実行を備えた常駐エージェントをgptme-agentコマンドで作成できます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**デスクトップアプリはダウンロードページから、コマンドライン版はpipxかuvで導入します。**'],
        columns: ['項目', '内容'],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[gptme.org](https://gptme.org)',
          },
          {
            '項目': 'デスクトップアプリ',
            '内容': '[gptmeのダウンロード](https://gptme.org/downloads/)：.dmg（Apple Silicon）、.exe（Windows 64ビット）、AppImage、.deb、.rpm',
          },
          {
            '項目': 'ターミナル',
            '内容': 'pipx install gptme または uv tool install gptme',
          },
          {
            '項目': '価格',
            '内容': '無料のオープンソース。gptme.aiは別の運用サービス',
          },
          {
            '項目': 'ソースコード',
            '内容': '[gptme/gptme](https://github.com/gptme/gptme)、MIT',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '[gptme.ai/privacy](https://gptme.ai/privacy) (gptme.ai)',
          },
        ],
        note: 'デスクトップアプリはサーバー同梱のためPythonは不要です。pip版はPython 3.11.5以降が必要です。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: ['**以下はREADMEとドキュメントの記載で、いずれも未検証です。**'],
        items: [
          '状態を保持するシェルとPythonのツール、ファイルへのパッチ適用。',
          'Playwrightを使うブラウザツール、画像入力、デスクトップ操作。',
          'MCPサーバーによるツール追加と、Web画面付きのRESTサーバー。',
          '作業内容に合致すると文脈に追加されるレッスンとスキル。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: '**エージェントは利用者アカウントで読める内容をすべて読め、読んだ内容は選んだモデルに渡されます。** ローカルサーバーならモデルは手元で動き、クラウド事業者なら内容がその事業者へ送られます。セキュリティのページは、外に出せないデータにはローカルモデルを勧めています。Web系ツールは外部サイトに接続することがあります。運用サービスのgptme.aiには独自の[プライバシーポリシー](https://gptme.ai/privacy)があります。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人・向いていない人',
        items: [
          '**向いている：**ターミナルで作業し、実行前にコマンドを確認できる開発者。',
          '**向いている：**自分のサーバーで定期実行や長時間のエージェントを動かしたい人。',
          '**向いていない：**小さなローカルモデル用の単純なチャット画面が欲しい人や、エージェントに自分の権限を与えられない人。コンテナや仮想マシンを使えば被害を限定できます。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替ツール',
        itemHeadings: true,
        columns: ['アプリ', '違い'],
        rows: [
          {
            'アプリ': '[Aider](/ja/power-local-llm/aider-review)',
            '違い': '複数ファイルのgit単位の編集を重視するターミナル型ペアプログラマー。',
          },
          {
            'アプリ': '[opencode](/ja/power-local-llm/opencode-review)',
            '違い': 'ローカルを含む多くのプロバイダーに対応する、ターミナル中心のコーディングエージェント。',
          },
          {
            'アプリ': '[Goose](/ja/power-local-llm/goose-review)',
            '違い': 'デスクトップ版とCLI版があり、開発と自動化に使うエージェント。',
          },
        ],
        note: 'ライセンスや機能は変わるため、選ぶ前に各プロジェクトで確認してください。gptmeとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'クラウドのAPIキーなしで使えますか。',
            a: 'OllamaやLM StudioなどOpenAI互換のローカルサーバーを指定すれば使えます。モデル名のlocal/接頭辞がそのサーバーを使います。',
          },
          {
            q: 'すべての操作で確認させられますか。',
            a: 'セキュリティのページによると、サーバーとWeb画面ではGPTME_TOOL_AUTO_APPROVE=offで毎回確認されます。',
          },
          {
            q: 'サンドボックスはありますか。',
            a: 'シェルとPython用の任意のサンドボックス（GPTME_SANDBOX）があります。ドキュメントはまだ利用が少ないとしています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'gptmeは、自分の環境でスクリプトから扱えるエージェントを丁寧に設定して使いたい人に向きます。ローカル運用は可能ですが、多くのパソコンでOllamaが設定する値より大きいコンテキスト長と、ツール呼び出しに対応できるモデルが必要です。非対話実行は監視のない状態とみなし、コンテナ内で動かしてください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[gptme.org](https://gptme.org) — 機能とダウンロードの公式サイト、2026年12月25日確認。',
          '[Custom and local providers](https://gptme.org/docs/providers-custom.html) — コンテキスト長とモデルサイズの案内。',
          '[Security](https://gptme.org/docs/security.html) — 承認モード、データの流れ、サンドボックス。',
          '[App documentation](https://gptme.org/docs/app.html) — デスクトップ版とAndroid版の動作。',
          '[gptme/gptme](https://github.com/gptme/gptme) — リポジトリ、ライセンス、リリースノート。2026年12月25日公開の0.40.1。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Aider](/ja/power-local-llm/aider-review) — 複数ファイルのgit単位の編集を重視するターミナル型ペアプログラマー。',
          '[opencode](/ja/power-local-llm/opencode-review) — ローカルを含む多くのプロバイダーに対応する、ターミナル中心のコーディングエージェント。',
          '[Goose](/ja/power-local-llm/goose-review) — デスクトップ版とCLI版があり、開発と自動化に使うエージェント。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログです。',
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
    theme: 'Coding Assistants',
    title: 'gptme评测：先调大Ollama的上下文窗口',
    seoTitle: 'gptme评测：使用前请先调大Ollama的上下文窗口',
    intro: 'gptme是Superuser Labs开发的MIT许可免费AI智能体，可在终端或桌面应用中运行，支持云端模型和本地模型。本文依据2026年12月25日查阅的[gptme官网](https://gptme.org)、文档、代码仓库和发布说明撰写；PromptQuorum未安装或测试过gptme。',
    metaDescription: 'gptme搭配Ollama时，默认上下文窗口可能让部分指令在无任何报错的情况下丢失。本文说明该改什么设置、何时会不经确认执行命令以及如何安装。',
    twitterDescription: 'gptme评测：最先要改的Ollama设置、何时不经确认执行操作，以及安装方式。',
    audience: '希望用本地模型驱动、能在自己电脑上改文件和执行命令的智能体的用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'gptme 评测',
    targetKeywords: ['gptme 评测', 'gptme ollama', 'gptme 本地大模型', 'gptme 桌面应用', 'gptme 上下文窗口', 'gptme 终端智能体'],
    current_models_mentioned: ['llama3.1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**gptme是开源智能体，会以你的权限编写代码、执行Shell命令并修改文件。** **搭配Ollama使用时，请在第一次对话前调大上下文窗口，否则模型可能看不到gptme的全部指令。**',
    quickAnswerTop: {
      zh: {
        question: '为什么gptme配合本地Ollama模型时表现异常？',
        answer: '一个可能的原因是窗口太小。[自定义提供方指南](https://gptme.org/docs/providers-custom.html)指出，在显存低于24GB的机器上Ollama只给模型4,096个token，而gptme的指令和工具说明约占11,000个。放不下的部分会从开头被丢弃，且不报错。',
        bullets: [
          '用OLLAMA_CONTEXT_LENGTH=32768 ollama serve启动服务，或在Ollama应用中修改设置。',
          'ollama ps可查看当前实际窗口。',
          '该指南建议智能体任务使用7B及以上模型，例如llama3.1:8b。',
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
        label: '安装gptme之前',
        anchor: 'before-you-install',
      },
      {
        label: 'gptme是什么？',
        anchor: 'what-is-gptme',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '来源可确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合与不适合的人群',
        anchor: 'who-should-use',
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
            text: 'gptme是一款免费的终端与桌面智能体，可使用在你自己电脑上运行的模型。',
          },
          {
            type: 'plain-terms',
            text: '你描述任务，它读取文件、执行命令并修改代码；默认模式下会先征得同意。',
          },
        ],
        items: [
          '当前版本0.40.1，发布于2026年12月25日。',
          '许可证为MIT；开发方Superuser Labs是一家瑞典公司。',
          '桌面版支持Apple芯片Mac、64位Windows和x86-64 Linux。',
          '模型可用Ollama等本地服务，或用自己的密钥、订阅连接云端提供方。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据官方文档撰写；PromptQuorum未实测，因此不评价速度和回答质量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装gptme之前',
        content: '**官网首页没有重点说明的三件事，决定了gptme好不好用、安不安全。**',
        items: [
          '上下文窗口：见上方快速回答。据[发布说明](https://github.com/gptme/gptme/releases/tag/v0.40.0)，0.40.0起当模型服务截断指令时会给出警告。',
          '审批：[安全页面](https://gptme.org/docs/security.html)指出，非交互运行没有任何确认，所有工具直接执行。',
          'Windows：命令行版本文档建议使用WSL或Docker；桌面应用有单独的.exe安装程序。',
          'Android：APK无法运行本地服务端，[应用文档](https://gptme.org/docs/app.html)说明它连接gptme.ai或你自己的gptme-server。',
          '本页的补充：把Ollama设置、审批规则和平台限制集中说明。',
        ],
      },
      overview: {
        id: 'what-is-gptme',
        title: 'gptme是什么？',
        content: [
          '**gptme是通用智能体，直接在你的真实Shell、Python环境和文件系统中工作。** 首次提交时间为2023年春季。',
          '除一次性任务外，项目还提供常驻智能体，带任务清单、用git保存的记忆和定时运行，用gptme-agent命令创建。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**桌面应用从下载页安装，命令行工具用pipx或uv安装。**'],
        columns: ['项目', '说明'],
        rows: [
          {
            '项目': '官方网站',
            '说明': '[gptme.org](https://gptme.org)',
          },
          {
            '项目': '桌面应用',
            '说明': '[gptme下载页](https://gptme.org/downloads/)：.dmg（Apple芯片）、.exe（Windows 64位）、AppImage、.deb、.rpm',
          },
          {
            '项目': '终端',
            '说明': 'pipx install gptme 或 uv tool install gptme',
          },
          {
            '项目': '价格',
            '说明': '免费开源；gptme.ai是另一项托管服务',
          },
          {
            '项目': '源代码',
            '说明': '[gptme/gptme](https://github.com/gptme/gptme)，MIT',
          },
          {
            '项目': '隐私政策',
            '说明': '[gptme.ai/privacy](https://gptme.ai/privacy) (gptme.ai)',
          },
        ],
        note: '桌面应用自带服务端，无需安装Python。pip包要求Python 3.11.5或更高版本。',
      },
      features: {
        id: 'key-features',
        title: '来源可确认的功能',
        content: ['**以下内容来自README和文档，均未经实测。**'],
        items: [
          '在命令之间保留状态的Shell与Python工具，以及文件补丁。',
          '基于Playwright的浏览器工具、图像输入和桌面控制。',
          '通过MCP服务器扩展工具，并提供带网页界面的REST服务。',
          '与任务匹配时自动加入上下文的经验条目和技能。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: '**智能体能读取你的用户账户可读的一切内容，读到的内容会发给所选模型。** 使用本地服务时模型在本机运行；使用云端提供方时内容会发送给该提供方。安全页面建议，不能离开本机的数据应使用本地模型。网页类工具仍可能访问外部网站。托管服务gptme.ai有单独的[隐私政策](https://gptme.ai/privacy)。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合与不适合的人群',
        items: [
          '**适合：**习惯在终端工作、能在执行前检查命令的开发者。',
          '**适合：**希望在自己的服务器上运行定时或长时间智能体的人。',
          '**不适合：**只想给小型本地模型配一个简单聊天窗口，或不愿让智能体拥有自己账户权限的人。使用容器或虚拟机可限制损害。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: ['应用', '区别'],
        rows: [
          {
            '应用': '[Aider](/zh/power-local-llm/aider-review)',
            '区别': '终端结对编程工具，侧重基于git的多文件修改。',
          },
          {
            '应用': '[opencode](/zh/power-local-llm/opencode-review)',
            '区别': '以终端为主的编程智能体，支持多种提供方，包括本地模型。',
          },
          {
            '应用': '[Goose](/zh/power-local-llm/goose-review)',
            '区别': '提供桌面和命令行版本的智能体，用于编程和自动化。',
          },
        ],
        note: '许可和功能会变化，选择前请查阅各项目。均未与gptme做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '没有云端API密钥能用gptme吗？',
            a: '可以，指向Ollama或LM Studio等OpenAI兼容的本地服务即可；local/模型前缀会使用该服务。',
          },
          {
            q: '能让gptme每次操作前都询问吗？',
            a: '安全页面说明，在服务端和网页界面中设置GPTME_TOOL_AUTO_APPROVE=off会对每次调用询问。',
          },
          {
            q: '有沙箱吗？',
            a: 'Shell和Python工具有可选沙箱（GPTME_SANDBOX）；文档称其使用者尚不多。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'gptme适合想在自己机器上使用可脚本化智能体、并愿意认真配置的人。本地方案可行，但需要比许多电脑上Ollama默认值更大的上下文窗口，以及能正确调用工具的模型。请把非交互运行视为无人监督，并放在容器中。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[gptme.org](https://gptme.org) — 官网功能与下载链接，查阅于2026年12月25日。',
          '[Custom and local providers](https://gptme.org/docs/providers-custom.html) — 上下文窗口与模型大小建议。',
          '[Security](https://gptme.org/docs/security.html) — 审批模式、数据流向与沙箱。',
          '[App documentation](https://gptme.org/docs/app.html) — 桌面版与Android版的工作方式。',
          '[gptme/gptme](https://github.com/gptme/gptme) — 代码仓库、许可证与发布说明；2026年12月25日的0.40.1版。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Aider](/zh/power-local-llm/aider-review) — 终端结对编程工具，侧重基于git的多文件修改。',
          '[opencode](/zh/power-local-llm/opencode-review) — 以终端为主的编程智能体，支持多种提供方，包括本地模型。',
          '[Goose](/zh/power-local-llm/goose-review) — 提供桌面和命令行版本的智能体，用于编程和自动化。',
          '[本地AI软件目录](/zh/directory) — 本地AI工具的完整目录。',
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
    theme: 'Coding Assistants',
    title: 'مراجعة gptme: وسّع سياق Ollama قبل أي شيء',
    seoTitle: 'مراجعة gptme: وسّع نافذة سياق Ollama قبل أول محادثة',
    intro: 'gptme وكيل ذكاء اصطناعي مجاني برخصة MIT من Superuser Labs، يعمل في الطرفية أو كتطبيق مكتبي مع نماذج سحابية أو محلية. تعتمد هذه المراجعة على [موقع gptme](https://gptme.org) ووثائقه ومستودعه وملاحظات الإصدار المقروءة في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيته أو اختباره.',
    metaDescription: 'قد يفقد gptme مع Ollama جزءًا من تعليماته دون أي خطأ عند السياق الافتراضي. إليك ما يجب ضبطه، ومتى ينفّذ الوكيل دون سؤال، وكيف تحصل عليه.',
    twitterDescription: 'مراجعة gptme: إعداد Ollama الذي تغيّره أولًا، ومتى ينفّذ الوكيل الأوامر دون سؤال، وطرق التثبيت.',
    audience: 'من يريد وكيلًا يعدّل الملفات وينفّذ الأوامر على جهازه باستخدام نموذج محلي.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة gptme',
    targetKeywords: [
      'مراجعة gptme',
      'gptme ollama',
      'gptme نموذج محلي',
      'تطبيق gptme المكتبي',
      'نافذة السياق gptme',
      'وكيل الطرفية gptme',
    ],
    current_models_mentioned: ['llama3.1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**gptme وكيل مفتوح المصدر يكتب الشيفرة وينفّذ أوامر الصدفة ويعدّل الملفات بصلاحياتك.** **مع Ollama، وسّع نافذة السياق قبل أول محادثة، وإلا فقد لا يرى النموذج كل تعليمات gptme.**',
    quickAnswerTop: {
      ar: {
        question: 'لماذا يتصرف gptme بشكل سيئ مع نموذج Ollama محلي؟',
        answer: 'من الأسباب المحتملة أن النافذة صغيرة. يذكر [دليل المزوّدين المخصصين](https://gptme.org/docs/providers-custom.html) أن Ollama يمنح النموذج 4096 رمزًا على الأجهزة التي تقل ذاكرة الرسوميات فيها عن 24 GB، بينما تشغل تعليمات gptme وأدواته نحو 11000. ويحذف Ollama ما لا يتسع من البداية ودون خطأ.',
        bullets: [
          'شغّل الخادم بالأمر OLLAMA_CONTEXT_LENGTH=32768 ollama serve أو غيّر الإعداد في تطبيق Ollama.',
          'يعرض الأمر ollama ps النافذة المستخدمة.',
          'ينصح الدليل لمهام الوكيل بنماذج من 7B فأكبر، مثل llama3.1:8b.',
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
        label: 'قبل تثبيت gptme',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو gptme؟',
        anchor: 'what-is-gptme',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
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
        label: 'لمن يصلح ولمن لا يصلح',
        anchor: 'who-should-use',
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
            text: 'gptme وكيل مجاني للطرفية وسطح المكتب يمكنه استخدام نموذج يعمل على حاسوبك.',
          },
          {
            type: 'plain-terms',
            text: 'تصف المهمة فيقرأ الملفات وينفّذ الأوامر ويعدّل الشيفرة، ويستأذن أولًا في الوضع الافتراضي.',
          },
        ],
        items: [
          'الإصدار الحالي 0.40.1، صدر في 25 ديسمبر 2026.',
          'الرخصة MIT؛ والمطوّر Superuser Labs، شركة من السويد.',
          'نسخ سطح المكتب لأجهزة Mac بمعالجات Apple وWindows بنواة 64 بت وLinux ‏x86-64.',
          'النماذج: خوادم محلية مثل Ollama أو مزوّدون سحابيون بمفتاحك أو اشتراكك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'المراجعة مبنية على الوثائق الرسمية دون اختبار من PromptQuorum، لذا لا تقييم للسرعة أو جودة الإجابات.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت gptme',
        content: '**ثلاث نقاط لا تبرزها الصفحة الرئيسية تحدد جودة عمل gptme وأمانه.**',
        items: [
          'نافذة السياق: راجع الإجابة السريعة أعلاه. وحسب [ملاحظات الإصدار](https://github.com/gptme/gptme/releases/tag/v0.40.0) يحذّر الإصدار 0.40.0 عندما يقتطع خادم النموذج التعليمات.',
          'الموافقة: تذكر [صفحة الأمان](https://gptme.org/docs/security.html) أن التشغيل غير التفاعلي بلا تأكيدات، فتعمل كل أداة دون سؤال.',
          'Windows: تحيل الوثائق مستخدمي سطر الأوامر إلى WSL أو Docker؛ ولتطبيق سطح المكتب مثبّت exe. خاص.',
          'Android: لا يستطيع ملف APK تشغيل خادم محلي؛ وحسب [وثائق التطبيق](https://gptme.org/docs/app.html) يتصل بـ gptme.ai أو بخادم gptme-server الخاص بك.',
          'ما تضيفه هذه الصفحة: إعداد Ollama وقواعد الموافقة وحدود المنصات في مكان واحد.',
        ],
      },
      overview: {
        id: 'what-is-gptme',
        title: 'ما هو gptme؟',
        content: [
          '**gptme وكيل عام يعمل داخل صدفتك الفعلية وبيئة Python ونظام ملفاتك.** ويعود أول تعديل في المستودع إلى ربيع 2023.',
          'وإضافة إلى المهام المنفردة، يوفر المشروع وكلاء دائمين بقائمة مهام وذاكرة محفوظة في git وجدولة، يُنشأون بالأمر gptme-agent.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: ['**ثبّت تطبيق سطح المكتب من صفحة التنزيل، أو أداة سطر الأوامر عبر pipx أو uv.**'],
        columns: ['البند', 'التفاصيل'],
        rows: [
          {
            'البند': 'الموقع الرسمي',
            'التفاصيل': '[gptme.org](https://gptme.org)',
          },
          {
            'البند': 'تطبيق سطح المكتب',
            'التفاصيل': '[تنزيلات gptme](https://gptme.org/downloads/): ملفات dmg وexe وAppImage وdeb وrpm',
          },
          {
            'البند': 'الطرفية',
            'التفاصيل': 'pipx install gptme أو uv tool install gptme',
          },
          {
            'البند': 'السعر',
            'التفاصيل': 'مجاني ومفتوح المصدر؛ وgptme.ai خدمة مُدارة منفصلة',
          },
          {
            'البند': 'الشيفرة المصدرية',
            'التفاصيل': '[gptme/gptme](https://github.com/gptme/gptme)، MIT',
          },
          {
            'البند': 'سياسة الخصوصية',
            'التفاصيل': '[gptme.ai/privacy](https://gptme.ai/privacy) (gptme.ai)',
          },
        ],
        note: 'يضم تطبيق سطح المكتب خادمه فلا حاجة إلى Python. أما حزمة pip فتتطلب Python 3.11.5 أو أحدث.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: ['**ما يلي مأخوذ من README والوثائق، ولم يُختبر أي منه.**'],
        items: [
          'أدوات الصدفة وPython تحتفظ بحالتها بين الأوامر، مع تعديل الملفات بالرقع.',
          'أداة متصفح مبنية على Playwright، وإدخال الصور، والتحكم بسطح المكتب.',
          'خوادم MCP كأدوات إضافية، وخادم REST بواجهة ويب.',
          'دروس ومهارات تضاف إلى السياق عندما تطابق المهمة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: '**يقرأ الوكيل كل ما يستطيع حسابك قراءته، ويُرسل ما يقرؤه إلى النموذج المختار.** مع خادم محلي يعمل النموذج على جهازك، ومع مزوّد سحابي يُرسل المحتوى إليه. وتنصح صفحة الأمان بنموذج محلي للبيانات التي يجب ألا تغادر حاسوبك. وقد تتصل أدوات الويب بمواقع خارجية. وللخدمة المُدارة gptme.ai [سياسة خصوصية](https://gptme.ai/privacy) خاصة بها.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يصلح ولمن لا يصلح',
        items: [
          '**يناسب:** المطورين الذين يعملون في الطرفية ويراجعون الأوامر قبل تنفيذها.',
          '**يناسب:** من يريد وكلاء مجدولين أو طويلي التشغيل على خادمه.',
          '**لا يناسب:** من يريد نافذة محادثة بسيطة لنموذج محلي صغير، أو لا يقبل منح وكيل صلاحياته. وتحدّ الحاوية أو الآلة الافتراضية من الضرر.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: ['التطبيق', 'وجه الاختلاف'],
        rows: [
          {
            'التطبيق': '[Aider](/ar/power-local-llm/aider-review)',
            'وجه الاختلاف': 'مساعد برمجة في الطرفية يركز على تعديلات git عبر عدة ملفات.',
          },
          {
            'التطبيق': '[opencode](/ar/power-local-llm/opencode-review)',
            'وجه الاختلاف': 'وكيل برمجة يعمل أساسًا في الطرفية ويدعم مزوّدين كثيرين منهم النماذج المحلية.',
          },
          {
            'التطبيق': '[Goose](/ar/power-local-llm/goose-review)',
            'وجه الاختلاف': 'وكيل بنسختي سطح مكتب وسطر أوامر للبرمجة والأتمتة.',
          },
        ],
        note: 'تتغير الرخص والميزات؛ تحقق من كل مشروع قبل الاختيار. ولم يُختبر أي منها مقابل gptme.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل gptme دون مفتاح API سحابي؟',
            a: 'نعم، بتوجيهه إلى خادم محلي متوافق مع OpenAI مثل Ollama أو LM Studio؛ وتستخدم البادئة local/ ذلك الخادم.',
          },
          {
            q: 'هل يمكن أن يسأل قبل كل إجراء؟',
            a: 'تذكر صفحة الأمان أن ضبط GPTME_TOOL_AUTO_APPROVE=off في الخادم وواجهة الويب يجعله يسأل عند كل استدعاء.',
          },
          {
            q: 'هل توجد بيئة معزولة؟',
            a: 'توجد بيئة عزل اختيارية لأدوات الصدفة وPython (GPTME_SANDBOX)، وتقول الوثائق إن استخدامها لا يزال محدودًا.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب gptme من يريد وكيلًا قابلًا للبرمجة النصية على جهازه ويعدّه بعناية. الطريق المحلي ممكن، لكنه يحتاج نافذة سياق أكبر مما يضبطه Ollama على كثير من الأجهزة ونموذجًا يجيد استدعاء الأدوات. عامل التشغيل غير التفاعلي على أنه بلا رقابة وضعه داخل حاوية.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[gptme.org](https://gptme.org) — الموقع مع الميزات وروابط التنزيل، قُرئ في 25 ديسمبر 2026.',
          '[Custom and local providers](https://gptme.org/docs/providers-custom.html) — إرشادات نافذة السياق وحجم النموذج.',
          '[Security](https://gptme.org/docs/security.html) — أوضاع الموافقة وتدفق البيانات والعزل.',
          '[App documentation](https://gptme.org/docs/app.html) — سلوك تطبيقي سطح المكتب وAndroid.',
          '[gptme/gptme](https://github.com/gptme/gptme) — المستودع والرخصة وملاحظات الإصدار؛ الإصدار 0.40.1 بتاريخ 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Aider](/ar/power-local-llm/aider-review) — مساعد برمجة في الطرفية يركز على تعديلات git عبر عدة ملفات.',
          '[opencode](/ar/power-local-llm/opencode-review) — وكيل برمجة يعمل أساسًا في الطرفية ويدعم مزوّدين كثيرين منهم النماذج المحلية.',
          '[Goose](/ar/power-local-llm/goose-review) — وكيل بنسختي سطح مكتب وسطر أوامر للبرمجة والأتمتة.',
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
    theme: 'Coding Assistants',
    title: 'gptme 리뷰: Ollama 컨텍스트 창부터 늘리세요',
    seoTitle: 'gptme 리뷰: Ollama 컨텍스트 창부터 늘리세요',
    intro: 'gptme는 Superuser Labs가 개발한 MIT 라이선스의 무료 AI 에이전트로, 터미널이나 데스크톱 앱에서 클라우드 모델과 로컬 모델을 모두 사용할 수 있습니다. 이 리뷰는 2026년 12월 25일에 확인한 [gptme 웹사이트](https://gptme.org), 문서, 저장소, 릴리스 노트를 바탕으로 합니다. PromptQuorum은 gptme를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'gptme를 Ollama와 쓰면 기본 컨텍스트 창에서 지시문 일부가 오류 없이 사라질 수 있습니다. 바꿔야 할 설정과 확인 없이 실행되는 조건, 설치 방법을 정리합니다.',
    twitterDescription: 'gptme 리뷰: 가장 먼저 바꿀 Ollama 설정, 확인 없이 실행되는 경우, 설치 방법.',
    audience: '자신의 컴퓨터에서 파일을 고치고 명령을 실행하는 에이전트를 로컬 모델로 쓰려는 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'gptme 리뷰',
    targetKeywords: ['gptme 리뷰', 'gptme ollama', 'gptme 로컬 LLM', 'gptme 데스크톱 앱', 'gptme 컨텍스트 창', 'gptme 터미널 에이전트'],
    current_models_mentioned: ['llama3.1'],
    current_hardware_mentioned: ['Apple Silicon', 'Mac', 'Windows PC'],
    leadAnswerBlock: '**gptme는 사용자 권한으로 코드를 작성하고 셸 명령을 실행하며 파일을 수정하는 오픈 소스 에이전트입니다.** **Ollama와 함께 쓴다면 첫 대화 전에 컨텍스트 창을 늘려야 모델이 gptme의 지시문을 모두 읽을 수 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: '로컬 Ollama 모델에서 gptme가 이상하게 동작하는 이유는 무엇입니까?',
        answer: '창이 너무 작은 것이 원인일 수 있습니다. [사용자 지정 제공자 안내](https://gptme.org/docs/providers-custom.html)에 따르면 VRAM이 24GB 미만인 컴퓨터에서 Ollama는 모델에 4,096토큰만 주는데, gptme의 지시문과 도구 설명은 약 11,000토큰입니다. 넘치는 부분은 앞에서부터 오류 없이 버려집니다.',
        bullets: [
          'OLLAMA_CONTEXT_LENGTH=32768 ollama serve로 서버를 시작하거나 Ollama 앱에서 설정을 바꿉니다.',
          '현재 창 크기는 ollama ps로 확인합니다.',
          '안내 문서는 에이전트 작업에 7B 이상 모델(예: llama3.1:8b)을 권합니다.',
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
        label: 'gptme 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'gptme란?',
        anchor: 'what-is-gptme',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '출처로 확인되는 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자와 부적합한 사용자',
        anchor: 'who-should-use',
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
            text: 'gptme는 내 컴퓨터에서 실행되는 모델을 쓸 수 있는 무료 터미널·데스크톱 에이전트입니다.',
          },
          {
            type: 'plain-terms',
            text: '작업을 설명하면 파일을 읽고 명령을 실행해 코드를 고치며, 기본 모드에서는 먼저 확인을 요청합니다.',
          },
        ],
        items: [
          '최신 버전은 2026년 12월 25일에 출시된 0.40.1입니다.',
          '라이선스는 MIT이며, 개발사 Superuser Labs는 스웨덴 회사입니다.',
          '데스크톱 빌드는 Apple Silicon Mac, 64비트 Windows, x86-64 Linux용입니다.',
          '모델은 Ollama 같은 로컬 서버나 본인 키·구독으로 쓰는 클라우드 제공자를 사용합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공식 문서를 바탕으로 작성했으며 PromptQuorum이 직접 테스트하지 않았으므로 속도와 답변 품질은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'gptme 설치 전에',
        content: '**첫 화면에서 강조하지 않는 세 가지가 gptme의 동작과 안전성을 좌우합니다.**',
        items: [
          '컨텍스트 창: 위의 빠른 답변을 참고하십시오. [릴리스 노트](https://github.com/gptme/gptme/releases/tag/v0.40.0)에 따르면 0.40.0부터 모델 서버가 지시문을 자르면 경고합니다.',
          '승인: [보안 문서](https://gptme.org/docs/security.html)에 따르면 비대화형 실행에는 확인 절차가 없어 모든 도구가 바로 실행됩니다.',
          'Windows: 명령줄 사용은 WSL이나 Docker를 안내하며, 데스크톱 앱에는 별도 .exe 설치 파일이 있습니다.',
          'Android: APK는 로컬 서버를 실행할 수 없고, [앱 문서](https://gptme.org/docs/app.html)에 따라 gptme.ai 또는 직접 운영하는 gptme-server에 연결합니다.',
          '이 페이지의 추가 내용: Ollama 설정, 승인 규칙, 플랫폼 제약을 한곳에 모았습니다.',
        ],
      },
      overview: {
        id: 'what-is-gptme',
        title: 'gptme란?',
        content: [
          '**gptme는 실제 셸, Python 환경, 파일 시스템에서 작업하는 범용 에이전트입니다.** 첫 커밋은 2023년 봄입니다.',
          '일회성 작업 외에 작업 목록, git에 저장하는 기억, 예약 실행을 갖춘 상시 에이전트를 gptme-agent 명령으로 만들 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: ['**데스크톱 앱은 다운로드 페이지에서, 명령줄 도구는 pipx나 uv로 설치합니다.**'],
        columns: ['항목', '내용'],
        rows: [
          {
            '항목': '공식 웹사이트',
            '내용': '[gptme.org](https://gptme.org)',
          },
          {
            '항목': '데스크톱 앱',
            '내용': '[gptme 다운로드](https://gptme.org/downloads/): .dmg(Apple Silicon), .exe(Windows 64비트), AppImage, .deb, .rpm',
          },
          {
            '항목': '터미널',
            '내용': 'pipx install gptme 또는 uv tool install gptme',
          },
          {
            '항목': '가격',
            '내용': '무료 오픈 소스이며 gptme.ai는 별도의 관리형 서비스',
          },
          {
            '항목': '소스 코드',
            '내용': '[gptme/gptme](https://github.com/gptme/gptme), MIT',
          },
          {
            '항목': '개인정보 처리방침',
            '내용': '[gptme.ai/privacy](https://gptme.ai/privacy) (gptme.ai)',
          },
        ],
        note: '데스크톱 앱은 서버를 포함하므로 Python이 필요 없습니다. pip 패키지는 Python 3.11.5 이상이 필요합니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: ['**아래 내용은 README와 문서에서 가져왔으며 테스트하지 않았습니다.**'],
        items: [
          '명령 사이에 상태를 유지하는 셸·Python 도구와 파일 패치.',
          'Playwright 기반 브라우저 도구, 이미지 입력, 데스크톱 제어.',
          'MCP 서버로 도구 추가, 웹 화면이 있는 REST 서버.',
          '작업과 일치하면 컨텍스트에 추가되는 lessons와 skills.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: '**에이전트는 사용자 계정이 읽을 수 있는 모든 것을 읽으며, 읽은 내용은 선택한 모델에 전달됩니다.** 로컬 서버를 쓰면 모델이 내 컴퓨터에서 실행되고, 클라우드 제공자를 쓰면 내용이 해당 업체로 전송됩니다. 보안 문서는 외부로 나가면 안 되는 데이터에는 로컬 모델을 권합니다. 웹 도구는 외부 사이트에 접속할 수 있습니다. 관리형 서비스 gptme.ai에는 별도의 [개인정보 처리방침](https://gptme.ai/privacy)이 있습니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 부적합한 사용자',
        items: [
          '**적합:** 터미널에서 일하며 실행 전에 명령을 검토하는 개발자.',
          '**적합:** 자신의 서버에서 예약·장시간 에이전트를 돌리려는 사용자.',
          '**부적합:** 작은 로컬 모델용 간단한 채팅 창만 원하거나 에이전트에 자기 권한을 줄 수 없는 경우. 컨테이너나 가상 머신을 쓰면 피해를 줄일 수 있습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: ['앱', '차이점'],
        rows: [
          {
            '앱': '[Aider](/ko/power-local-llm/aider-review)',
            '차이점': '여러 파일의 git 기반 수정에 초점을 둔 터미널 페어 프로그래머입니다.',
          },
          {
            '앱': '[opencode](/ko/power-local-llm/opencode-review)',
            '차이점': '로컬 모델을 포함해 여러 제공자를 지원하는 터미널 중심 코딩 에이전트입니다.',
          },
          {
            '앱': '[Goose](/ko/power-local-llm/goose-review)',
            '차이점': '개발과 자동화에 쓰는 데스크톱·명령줄 에이전트입니다.',
          },
        ],
        note: '라이선스와 기능은 바뀔 수 있으니 각 프로젝트에서 확인하십시오. gptme와 비교 테스트는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '클라우드 API 키 없이도 쓸 수 있습니까?',
            a: 'Ollama나 LM Studio 같은 OpenAI 호환 로컬 서버를 지정하면 됩니다. local/ 모델 접두어가 해당 서버를 사용합니다.',
          },
          {
            q: '모든 동작 전에 묻게 할 수 있습니까?',
            a: '보안 문서에 따르면 서버와 웹 화면에서 GPTME_TOOL_AUTO_APPROVE=off로 설정하면 호출마다 묻습니다.',
          },
          {
            q: '샌드박스가 있습니까?',
            a: '셸·Python 도구용 선택형 샌드박스(GPTME_SANDBOX)가 있으며, 문서는 아직 널리 쓰이지 않는다고 설명합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'gptme는 내 컴퓨터에서 스크립트로 다룰 수 있는 에이전트를 원하고 신중하게 설정할 사용자에게 맞습니다. 로컬 구성도 가능하지만, 많은 컴퓨터에서 Ollama가 설정하는 값보다 큰 컨텍스트 창과 도구 호출이 가능한 모델이 필요합니다. 비대화형 실행은 감독 없는 실행으로 보고 컨테이너에 격리하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[gptme.org](https://gptme.org) — 기능과 다운로드 링크가 있는 웹사이트, 2026년 12월 25일 확인.',
          '[Custom and local providers](https://gptme.org/docs/providers-custom.html) — 컨텍스트 창과 모델 크기 안내.',
          '[Security](https://gptme.org/docs/security.html) — 승인 모드, 데이터 흐름, 샌드박스.',
          '[App documentation](https://gptme.org/docs/app.html) — 데스크톱·Android 앱 동작 방식.',
          '[gptme/gptme](https://github.com/gptme/gptme) — 저장소, 라이선스, 릴리스 노트. 2026년 12월 25일자 0.40.1.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Aider](/ko/power-local-llm/aider-review) — 여러 파일의 git 기반 수정에 초점을 둔 터미널 페어 프로그래머입니다.',
          '[opencode](/ko/power-local-llm/opencode-review) — 로컬 모델을 포함해 여러 제공자를 지원하는 터미널 중심 코딩 에이전트입니다.',
          '[Goose](/ko/power-local-llm/goose-review) — 개발과 자동화에 쓰는 데스크톱·명령줄 에이전트입니다.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
