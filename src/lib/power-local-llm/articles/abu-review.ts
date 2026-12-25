// Abu review. Slug: abu-review
// Sources read 2026-12-25 (no hands-on testing): abuwork.com (home, enterprise), PM-Shawn/Abu-Cowork (README, DISCLAIMER, SECURITY, release v0.62.0).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://abuwork.com/',
    nugget: {
      angle: 'no OS sandbox for commands on Windows',
      fact: 'The README says Windows has no OS-enforced sandbox and Windows shell containment is advisory; the home page lists OS sandboxing without that limit.',
      sourceUrl: 'https://github.com/PM-Shawn/Abu-Cowork#readme',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    title: 'Abu Review: No OS Sandbox for Commands on Windows',
    seoTitle: 'Abu Review: No OS Sandbox for Commands on Windows',
    intro: 'Abu is a free, Apache-2.0 desktop agent for macOS and Windows that plans a task, reads files, runs commands and writes the result, using a model you connect. This review is based on the [Abu website](https://abuwork.com/), the README, disclaimer, security policy and releases on GitHub, read on 25 December 2026; PromptQuorum has not installed or tested Abu.',
    metaDescription: 'Abu review: on Windows, shell commands have no OS-enforced sandbox. Also what the free desktop agent does, its permission modes and model options.',
    twitterDescription: 'Abu review: a free desktop agent. The README says Windows has no OS-enforced sandbox for shell commands.',
    audience: 'People who want a desktop agent for office work and want to know how far it can reach on their computer.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'abu review',
    targetKeywords: [
      'abu review',
      'abu cowork',
      'abu ai agent',
      'abuwork desktop agent',
      'abu ollama',
      'abu cowork windows',
      'abu download',
    ],
    current_models_mentioned: [
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Abu is a free desktop AI agent for macOS and Windows that works with Ollama or cloud models.** **Its README states that Windows has no OS-enforced sandbox, so shell commands there are not technically confined to your chosen folder.**',
    quickAnswerTop: {
      en: {
        question: 'Is Abu safe to give your files to?',
        answer: 'That depends on your system and settings. macOS has a sandbox for shell commands; Windows does not.',
        bullets: [
          'The default permission mode asks before writing outside the workspace or running dangerous commands.',
          'Full Autonomy runs nearly everything without asking.',
          'Cloud models receive what you send them.',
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
        label: 'Before You Install Abu',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Abu?',
        anchor: 'what-is-abu',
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
            text: 'Abu is an open-source program that carries out multi-step computer tasks with a language model of your choice.',
          },
          {
            type: 'plain-terms',
            text: 'You describe the file or result you want in a sentence, approve risky steps, and the agent does the work in your folders.',
          },
        ],
        items: [
          'Price: the desktop app is free; a seat-licensed Enterprise edition is offered separately.',
          'Models: Ollama, 12 or more cloud providers, or a compatible custom endpoint.',
          'Abilities: files and commands, built-in and optional Chrome browsing, computer control, scheduled tasks and MCP.',
          'Maker: an individual developer, per the project disclaimer.',
          'Activity: version 0.62.0, released 29 November 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed, run or security-tested Abu. Behaviour is as the project documents it.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Abu',
        content: '**Decide which computer and permission mode you will use before pointing Abu at real files.**',
        items: [
          'What the home page does not spell out: it lists OS sandboxing among its protections, while the [README](https://github.com/PM-Shawn/Abu-Cowork#readme) says the OS sandbox exists on macOS only and Windows shell containment is advisory.',
          'Network limits are enforced through environment variables, not the operating system, and are off by default on Windows.',
          'The Windows installer is not code-signed; the macOS packages are signed and notarised, per the README.',
          'Back up first: the [disclaimer](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md) says commands can damage data and the user is responsible.',
          'Alternatives: [OpenWork](/power-local-llm/openwork-review), [Eigent](/power-local-llm/eigent-review) or [goose](/power-local-llm/goose-review).',
          'What this page adds: the per-system protection gap and the permission modes in one place.',
        ],
        note: 'Read on 25 December 2026. Protections can change between releases.',
      },
      overview: {
        id: 'what-is-abu',
        title: 'What Is Abu?',
        content: [
          '**Abu plans a job, shows the plan for risky steps and then works through it.** The website gives examples such as merging expense sheets, sorting contracts and turning a transcript into minutes.',
          'The README describes it as inspired by the Cowork mode of Claude Code. It also lists 29 built-in skills, up to five background agents and bots for chat platforms such as Slack and Lark.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Downloads come from GitHub Releases or the website.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'macOS',
            Details: '.dmg for Apple Silicon or Intel, signed and notarised',
          },
          {
            Option: 'Windows x64',
            Details: '.exe installer, not code-signed',
          },
          {
            Option: 'Linux',
            Details: 'No build listed',
          },
          {
            Option: 'Website',
            Details: '[abuwork.com](https://abuwork.com/)',
          },
          {
            Option: 'Download',
            Details: '[GitHub Releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest)',
          },
          {
            Option: 'Source code',
            Details: '[PM-Shawn/Abu-Cowork](https://github.com/PM-Shawn/Abu-Cowork)',
          },
          {
            Option: 'Enterprise',
            Details: '[abuwork.com/enterprise](https://abuwork.com/enterprise.html), seat licence',
          },
        ],
        note: 'Version reviewed: 0.62.0, released 29 November 2026, the latest upstream update checked, so no stale-project warning applies.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**From the README; none tested here.**',
        ],
        items: [
          '**Local models:** Ollama models are discovered automatically.',
          '**Permission modes:** Request Approval (default), Smart Review by an AI reviewer, or Full Autonomy.',
          '**Browser and computer control**, with blocked sensitive apps and a five-minute session timeout for computer use.',
          '**Automation:** scheduled tasks plus triggers from files, HTTP calls and chat messages.',
          '**Memory** kept as files on your computer.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Conversations, memory and settings are stored on your device.** The disclaimer says AI requests go directly to the model provider you choose, with your key, so a cloud model receives the text you send.',
          'Messages sent through chat-platform bots travel over that platform. The README says API keys are stored encrypted.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limits and Open Points',
        items: [
          '**Computer-use safeguards** do not limit the shell tool, according to the README.',
          '**Updates:** the security policy promises fixes only for the latest minor release line.',
          '**Status:** the disclaimer describes active development with possible breaking changes.',
          '**Not tested:** task quality, the sandbox and the safety scans.',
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
            App: '[OpenWork](/power-local-llm/openwork-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / MIT + EE',
            'Key difference': 'Desktop agent built on OpenCode, with Linux builds',
          },
          {
            App: '[Eigent](/power-local-llm/eigent-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / Apache-2.0',
            'Key difference': 'Agent workspace with browser and terminal; the desktop app asks for sign-in',
          },
          {
            App: '[goose](/power-local-llm/goose-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache-2.0',
            'Key difference': 'Agent for coding and automation under the Linux Foundation',
          },
        ],
        note: 'Check current terms on each project page; none was tested against Abu.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can Abu work with only local models?',
            a: 'The README offers Ollama without an API key. Search and chat integrations can still use online services.',
          },
          {
            q: 'Does Abu run on Linux?',
            a: 'No Linux download is listed in the README or on the website.',
          },
          {
            q: 'Do scheduled tasks run when the computer is off?',
            a: 'No. The website says Abu must be running and the computer awake.',
          },
          {
            q: 'Is Abu affiliated with Anthropic?',
            a: 'No such link is stated; the README only says it was inspired by Claude Code’s Cowork mode.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Abu offers a wide set of agent functions for free and documents its limits plainly in the README. On Windows, treat it as having your user account’s reach and keep it away from data you cannot lose.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Abu README](https://github.com/PM-Shawn/Abu-Cowork#readme) — features, security notes and downloads, read 25 December 2026.',
          '[Abu website](https://abuwork.com/) — product page, read 25 December 2026.',
          '[Abu disclaimer](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md) — risk and privacy statements.',
          '[Abu releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest) — version 0.62.0, released 29 November 2026.',
          '[Abu Enterprise](https://abuwork.com/enterprise.html) — Enterprise edition, read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenWork](/power-local-llm/openwork-review) — desktop agent with local or own-key models.',
          '[Eigent](/power-local-llm/eigent-review) — agent workspace with browser and terminal.',
          '[goose](/power-local-llm/goose-review) — open-source agent for code and automation.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Abu Review: No OS Sandbox for Commands on Windows',
      description: 'Abu review: on Windows, shell commands have no OS-enforced sandbox. Also what the free desktop agent does, its permission modes and model options.',
      url: 'https://www.promptquorum.com/power-local-llm/abu-review',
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
        audienceType: 'People evaluating a desktop AI agent',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Abu',
        },
        {
          '@type': 'Thing',
          name: 'AI agent',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'Model Context Protocol',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/abu-review',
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
          name: 'Abu Review',
          item: 'https://www.promptquorum.com/power-local-llm/abu-review',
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
    title: 'Abu im Review: unter Windows keine OS-Sandbox',
    seoTitle: 'Abu-Review: unter Windows keine OS-Sandbox für Befehle',
    intro: 'Abu ist ein kostenloser Desktop-Agent unter Apache 2.0 für macOS und Windows, der eine Aufgabe plant, Dateien liest, Befehle ausführt und das Ergebnis schreibt, mit einem von Ihnen verbundenen Modell. Grundlage sind die [Abu-Website](https://abuwork.com/), README, Haftungsausschluss, Sicherheitsrichtlinie und Releases auf GitHub, gelesen am 25. Dezember 2026; PromptQuorum hat Abu weder installiert noch getestet.',
    metaDescription: 'Abu-Review: Unter Windows haben Shell-Befehle keine vom System erzwungene Sandbox. Dazu Funktionen des Gratis-Agenten, Freigabemodi und Modelle.',
    twitterDescription: 'Abu-Review: kostenloser Desktop-Agent. Laut README gibt es unter Windows keine vom System erzwungene Sandbox.',
    audience: 'Für alle, die einen Desktop-Agenten für Büroarbeit suchen und wissen möchten, wie weit er auf dem Rechner reicht.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'abu review',
    targetKeywords: [
      'abu review',
      'abu cowork',
      'abu ki agent',
      'abuwork desktop agent',
      'abu ollama',
      'abu cowork windows',
      'abu download',
    ],
    current_models_mentioned: [
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Abu ist ein kostenloser KI-Agent für macOS und Windows, der mit Ollama oder Cloud-Modellen arbeitet.** **Laut README hat Windows keine vom Betriebssystem erzwungene Sandbox; Shell-Befehle sind dort technisch nicht auf Ihren gewählten Ordner begrenzt.**',
    quickAnswerTop: {
      de: {
        question: 'Kann man Abu seine Dateien anvertrauen?',
        answer: 'Das hängt von System und Einstellungen ab. macOS hat eine Sandbox für Shell-Befehle, Windows nicht.',
        bullets: [
          'Der Standardmodus fragt vor Schreibzugriffen außerhalb des Arbeitsordners und vor gefährlichen Befehlen.',
          'Full Autonomy führt fast alles ohne Rückfrage aus.',
          'Cloud-Modelle erhalten, was Sie ihnen senden.',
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
        label: 'Vor der Installation von Abu',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Abu?',
        anchor: 'what-is-abu',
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
            text: 'Abu ist ein quelloffenes Programm, das mehrstufige Aufgaben am Computer mit einem Sprachmodell Ihrer Wahl erledigt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie beschreiben das gewünschte Ergebnis in einem Satz, bestätigen riskante Schritte, und der Agent arbeitet in Ihren Ordnern.',
          },
        ],
        items: [
          'Preis: Die Desktop-App ist kostenlos; eine Enterprise-Ausgabe mit Lizenz je Arbeitsplatz wird separat angeboten.',
          'Modelle: Ollama, mindestens 12 Cloud-Anbieter oder ein eigener kompatibler Endpunkt.',
          'Fähigkeiten: Dateien und Befehle, eingebauter und optional Chrome-Browserzugriff, Computersteuerung, Zeitpläne und MCP.',
          'Entwickler: laut Haftungsausschluss eine Einzelperson.',
          'Aktivität: Version 0.62.0, veröffentlicht am 29. November 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat Abu weder installiert noch ausgeführt oder auf Sicherheit geprüft. Das Verhalten folgt der Projektdokumentation.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Abu',
        content: '**Legen Sie Rechner und Freigabemodus fest, bevor Sie Abu auf echte Dateien ansetzen.**',
        items: [
          'Was die Startseite nicht ausspricht: Sie nennt eine OS-Sandbox unter den Schutzfunktionen, laut [README](https://github.com/PM-Shawn/Abu-Cowork#readme) gibt es diese nur unter macOS, die Begrenzung unter Windows ist lediglich beratend.',
          'Netzwerkgrenzen werden über Umgebungsvariablen und nicht vom Betriebssystem durchgesetzt; unter Windows sind sie standardmäßig aus.',
          'Der Windows-Installer ist nicht code-signiert; die macOS-Pakete sind laut README signiert und notarisiert.',
          'Sichern Sie zuerst: Der [Haftungsausschluss](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md) sagt, Befehle könnten Daten beschädigen und die Verantwortung liege beim Nutzer.',
          'Alternativen: [OpenWork](/de/power-local-llm/openwork-review), [Eigent](/de/power-local-llm/eigent-review) oder [goose](/de/power-local-llm/goose-review).',
          'Was diese Seite ergänzt: die Schutzlücke je System und die Freigabemodi an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026. Schutzfunktionen können sich mit Releases ändern.',
      },
      overview: {
        id: 'what-is-abu',
        title: 'Was ist Abu?',
        content: [
          '**Abu plant eine Aufgabe, zeigt bei riskanten Schritten den Plan und arbeitet ihn dann ab.** Die Website nennt Beispiele wie das Zusammenführen von Spesenlisten, das Sortieren von Verträgen und Protokolle aus Transkripten.',
          'Laut README ist Abu vom Cowork-Modus von Claude Code inspiriert. Es nennt 29 eingebaute Skills, bis zu fünf Hintergrundagenten und Bots für Plattformen wie Slack und Lark.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Download',
        content: [
          '**Downloads gibt es auf GitHub Releases oder der Website.**',
        ],
        columns: [
          'Option',
          'Angaben',
        ],
        rows: [
          {
            Option: 'macOS',
            Angaben: '.dmg für Apple Silicon oder Intel, signiert und notarisiert',
          },
          {
            Option: 'Windows x64',
            Angaben: '.exe-Installer, nicht code-signiert',
          },
          {
            Option: 'Linux',
            Angaben: 'Kein Build angegeben',
          },
          {
            Option: 'Website',
            Angaben: '[abuwork.com](https://abuwork.com/)',
          },
          {
            Option: 'Download',
            Angaben: '[GitHub Releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest)',
          },
          {
            Option: 'Quellcode',
            Angaben: '[PM-Shawn/Abu-Cowork](https://github.com/PM-Shawn/Abu-Cowork)',
          },
          {
            Option: 'Enterprise',
            Angaben: '[abuwork.com/enterprise](https://abuwork.com/enterprise.html), Lizenz je Arbeitsplatz',
          },
        ],
        note: 'Geprüfte Version: 0.62.0 vom 29. November 2026, die letzte geprüfte Aktualisierung, daher kein Hinweis auf ein ruhendes Projekt.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen',
        content: [
          '**Aus der README; nichts davon getestet.**',
        ],
        items: [
          '**Lokale Modelle:** Ollama-Modelle werden automatisch erkannt.',
          '**Freigabemodi:** Request Approval (Standard), Smart Review durch eine KI-Prüfung oder Full Autonomy.',
          '**Browser- und Computersteuerung** mit gesperrten sensiblen Apps und fünf Minuten Zeitlimit für Computer Use.',
          '**Automatisierung:** Zeitpläne sowie Auslöser durch Dateien, HTTP-Aufrufe und Chatnachrichten.',
          '**Gedächtnis** als Dateien auf Ihrem Rechner.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Gespräche, Gedächtnis und Einstellungen liegen auf Ihrem Gerät.** Laut Haftungsausschluss gehen KI-Anfragen mit Ihrem Schlüssel direkt an den gewählten Anbieter; ein Cloud-Modell erhält also Ihren Text.',
          'Nachrichten über Chat-Bots laufen über die jeweilige Plattform. Laut README werden API-Schlüssel verschlüsselt gespeichert.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Grenzen und offene Punkte',
        items: [
          '**Computer-Use-Schutz** begrenzt laut README nicht das Shell-Werkzeug.',
          '**Updates:** Die Sicherheitsrichtlinie sagt Korrekturen nur für die neueste Nebenversionsreihe zu.',
          '**Status:** Der Haftungsausschluss beschreibt aktive Entwicklung mit möglichen Brüchen.',
          '**Nicht getestet:** Aufgabenqualität, Sandbox und Sicherheitsprüfungen.',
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
            App: '[OpenWork](/de/power-local-llm/openwork-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlosmium / MIT + EE',
            'Wichtigster Unterschied': 'Desktop-Agent auf Basis von OpenCode, auch für Linux',
          },
          {
            App: '[Eigent](/de/power-local-llm/eigent-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlosmium / Apache-2.0',
            'Wichtigster Unterschied': 'Agenten-Arbeitsplatz mit Browser und Terminal; die Desktop-App verlangt Anmeldung',
          },
          {
            App: '[goose](/de/power-local-llm/goose-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache-2.0',
            'Wichtigster Unterschied': 'Agent für Code und Automatisierung unter der Linux Foundation',
          },
        ],
        note: 'Aktuelle Bedingungen auf den Projektseiten prüfen; ein Test gegen Abu fand nicht statt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Kann Abu nur mit lokalen Modellen arbeiten?',
            a: 'Die README nennt Ollama ohne API-Schlüssel. Suche und Chat-Anbindungen können weiter Online-Dienste nutzen.',
          },
          {
            q: 'Läuft Abu unter Linux?',
            a: 'Weder README noch Website nennen einen Linux-Download.',
          },
          {
            q: 'Laufen geplante Aufgaben bei ausgeschaltetem Rechner?',
            a: 'Nein. Laut Website muss Abu laufen und der Rechner wach sein.',
          },
          {
            q: 'Gehört Abu zu Anthropic?',
            a: 'Eine solche Verbindung wird nicht genannt; die README sagt nur, es sei vom Cowork-Modus von Claude Code inspiriert.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Abu bietet viele Agentenfunktionen kostenlos und benennt seine Grenzen in der README offen. Unter Windows sollten Sie davon ausgehen, dass es so weit reicht wie Ihr Benutzerkonto, und unersetzliche Daten fernhalten.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Abu README](https://github.com/PM-Shawn/Abu-Cowork#readme) — Funktionen, Sicherheitshinweise und Downloads, gelesen am 25. Dezember 2026.',
          '[Abu website](https://abuwork.com/) — Produktseite, gelesen am 25. Dezember 2026.',
          '[Abu disclaimer](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md) — Angaben zu Risiken und Datenschutz.',
          '[Abu releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest) — Version 0.62.0 vom 29. November 2026.',
          '[Abu Enterprise](https://abuwork.com/enterprise.html) — Enterprise-Ausgabe, gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[OpenWork](/de/power-local-llm/openwork-review) — Desktop-Agent mit lokalen oder eigenen Modellen.',
          '[Eigent](/de/power-local-llm/eigent-review) — Agenten-Arbeitsplatz mit Browser und Terminal.',
          '[goose](/de/power-local-llm/goose-review) — quelloffener Agent für Code und Automatisierung.',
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
    title: 'Review de Abu: en Windows no hay sandbox del sistema',
    seoTitle: 'Review de Abu: en Windows sin sandbox del sistema',
    intro: 'Abu es un agente de escritorio gratuito con licencia Apache 2.0 para macOS y Windows que planifica una tarea, lee archivos, ejecuta comandos y escribe el resultado con el modelo que conectes. Se basa en la [web de Abu](https://abuwork.com/), el README, el aviso legal, la política de seguridad y las versiones de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Review de Abu: en Windows los comandos no tienen sandbox impuesta por el sistema. Qué hace este agente gratuito, sus permisos y los modelos.',
    twitterDescription: 'Review de Abu: agente de escritorio gratuito. Según el README, Windows no tiene sandbox impuesta por el sistema.',
    audience: 'Para quien busca un agente de escritorio para tareas de oficina y quiere saber hasta dónde llega en su equipo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'abu review',
    targetKeywords: [
      'abu review',
      'abu cowork',
      'agente de ia abu',
      'agente de escritorio abuwork',
      'abu ollama',
      'abu cowork windows',
      'descargar abu',
    ],
    current_models_mentioned: [
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Abu es un agente de IA de escritorio gratuito para macOS y Windows que funciona con Ollama o modelos en la nube.** **Su README indica que Windows no tiene sandbox impuesta por el sistema, así que allí los comandos no quedan confinados técnicamente a tu carpeta.**',
    quickAnswerTop: {
      es: {
        question: '¿Es seguro dar tus archivos a Abu?',
        answer: 'Depende del sistema y los ajustes. macOS tiene sandbox para los comandos; Windows no.',
        bullets: [
          'El modo por defecto pregunta antes de escribir fuera del espacio de trabajo o ejecutar comandos peligrosos.',
          'Full Autonomy ejecuta casi todo sin preguntar.',
          'Los modelos en la nube reciben lo que les envías.',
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
        label: 'Antes de instalar Abu',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Abu?',
        anchor: 'what-is-abu',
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
            text: 'Abu es un programa de código abierto que realiza tareas de varios pasos en el equipo con el modelo de lenguaje que elijas.',
          },
          {
            type: 'plain-terms',
            text: 'Describes el resultado en una frase, apruebas los pasos arriesgados y el agente trabaja en tus carpetas.',
          },
        ],
        items: [
          'Precio: la app de escritorio es gratuita; hay una edición Enterprise aparte con licencia por puesto.',
          'Modelos: Ollama, 12 o más proveedores en la nube o un endpoint compatible propio.',
          'Capacidades: archivos y comandos, navegación integrada y opcional en Chrome, control del equipo, tareas programadas y MCP.',
          'Autor: un desarrollador individual, según el aviso legal.',
          'Actividad: versión 0.62.0, publicada el 29 de noviembre de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado, ejecutado ni auditado Abu. El comportamiento es el que documenta el proyecto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Abu',
        content: '**Decide qué equipo y qué modo de permisos usarás antes de apuntar Abu a archivos reales.**',
        items: [
          'Lo que la portada no aclara: cita la sandbox del sistema entre sus protecciones, pero el [README](https://github.com/PM-Shawn/Abu-Cowork#readme) dice que solo existe en macOS y que en Windows la contención es orientativa.',
          'Los límites de red se aplican con variables de entorno, no por el sistema, y en Windows vienen desactivados.',
          'El instalador de Windows no está firmado; según el README, los paquetes de macOS están firmados y notarizados.',
          'Haz copia antes: el [aviso legal](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md) dice que los comandos pueden dañar datos y que el usuario es responsable.',
          'Alternativas: [OpenWork](/es/power-local-llm/openwork-review), [Eigent](/es/power-local-llm/eigent-review) o [goose](/es/power-local-llm/goose-review).',
          'Lo que añade esta página: la diferencia de protección por sistema y los modos de permisos juntos.',
        ],
        note: 'Leído el 25 de diciembre de 2026. Las protecciones pueden cambiar entre versiones.',
      },
      overview: {
        id: 'what-is-abu',
        title: '¿Qué es Abu?',
        content: [
          '**Abu planifica el trabajo, muestra el plan en los pasos arriesgados y lo ejecuta.** La web pone ejemplos como unir hojas de gastos, ordenar contratos o convertir una transcripción en acta.',
          'El README dice que se inspira en el modo Cowork de Claude Code. Cita 29 skills integradas, hasta cinco agentes en segundo plano y bots para plataformas como Slack y Lark.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Las descargas están en GitHub Releases o en la web.**',
        ],
        columns: [
          'Opción',
          'Detalles',
        ],
        rows: [
          {
            'Opción': 'macOS',
            Detalles: '.dmg para Apple Silicon o Intel, firmado y notarizado',
          },
          {
            'Opción': 'Windows x64',
            Detalles: 'instalador .exe sin firma de código',
          },
          {
            'Opción': 'Linux',
            Detalles: 'No se indica compilación',
          },
          {
            'Opción': 'Sitio web',
            Detalles: '[abuwork.com](https://abuwork.com/)',
          },
          {
            'Opción': 'Descarga',
            Detalles: '[GitHub Releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest)',
          },
          {
            'Opción': 'Código fuente',
            Detalles: '[PM-Shawn/Abu-Cowork](https://github.com/PM-Shawn/Abu-Cowork)',
          },
          {
            'Opción': 'Enterprise',
            Detalles: '[abuwork.com/enterprise](https://abuwork.com/enterprise.html), licencia por puesto',
          },
        ],
        note: 'Versión revisada: 0.62.0, del 29 de noviembre de 2026, la última actualización comprobada, por lo que no hay aviso de proyecto parado.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**Según el README; nada probado aquí.**',
        ],
        items: [
          '**Modelos locales:** los modelos de Ollama se detectan solos.',
          '**Modos de permiso:** Request Approval (por defecto), Smart Review con un revisor de IA o Full Autonomy.',
          '**Control de navegador y equipo**, con apps sensibles bloqueadas y límite de cinco minutos en el uso del equipo.',
          '**Automatización:** tareas programadas y disparadores por archivos, HTTP y mensajes de chat.',
          '**Memoria** guardada en archivos de tu equipo.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Conversaciones, memoria y ajustes se guardan en tu dispositivo.** El aviso legal dice que las peticiones van directas al proveedor elegido con tu clave, así que un modelo en la nube recibe tu texto.',
          'Los mensajes de los bots pasan por cada plataforma. Según el README, las claves API se guardan cifradas.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Límites y puntos abiertos',
        items: [
          '**Las salvaguardas de uso del equipo** no limitan la herramienta de comandos, según el README.',
          '**Actualizaciones:** la política de seguridad solo promete correcciones para la última línea menor.',
          '**Estado:** el aviso legal habla de desarrollo activo con posibles cambios incompatibles.',
          '**Sin probar:** calidad de las tareas, la sandbox y los análisis de seguridad.',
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
            App: '[OpenWork](/es/power-local-llm/openwork-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratismium / MIT + EE',
            'Diferencia principal': 'Agente de escritorio basado en OpenCode, también para Linux',
          },
          {
            App: '[Eigent](/es/power-local-llm/eigent-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratismium / Apache-2.0',
            'Diferencia principal': 'Espacio de agentes con navegador y terminal; la app de escritorio pide iniciar sesión',
          },
          {
            App: '[goose](/es/power-local-llm/goose-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache-2.0',
            'Diferencia principal': 'Agente para código y automatización de la Linux Foundation',
          },
        ],
        note: 'Revisa las condiciones actuales en cada proyecto; no se han probado frente a Abu.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Puede Abu usar solo modelos locales?',
            a: 'El README ofrece Ollama sin clave API. La búsqueda y los chats integrados pueden seguir usando servicios en línea.',
          },
          {
            q: '¿Funciona Abu en Linux?',
            a: 'Ni el README ni la web ofrecen descarga para Linux.',
          },
          {
            q: '¿Se ejecutan las tareas programadas con el equipo apagado?',
            a: 'No. La web dice que Abu debe estar abierto y el equipo activo.',
          },
          {
            q: '¿Abu pertenece a Anthropic?',
            a: 'No se indica tal relación; el README solo dice que se inspira en el modo Cowork de Claude Code.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Abu ofrece muchas funciones de agente gratis y explica con claridad sus límites en el README. En Windows, asume que llega tan lejos como tu cuenta de usuario y mantén fuera los datos que no puedas perder.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Abu README](https://github.com/PM-Shawn/Abu-Cowork#readme) — funciones, seguridad y descargas, leído el 25 de diciembre de 2026.',
          '[Abu website](https://abuwork.com/) — página del producto, leída el 25 de diciembre de 2026.',
          '[Abu disclaimer](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md) — riesgos y privacidad.',
          '[Abu releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest) — versión 0.62.0, del 29 de noviembre de 2026.',
          '[Abu Enterprise](https://abuwork.com/enterprise.html) — edición Enterprise, leída el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[OpenWork](/es/power-local-llm/openwork-review) — agente de escritorio con modelos locales o propios.',
          '[Eigent](/es/power-local-llm/eigent-review) — espacio de agentes con navegador y terminal.',
          '[goose](/es/power-local-llm/goose-review) — agente de código abierto para código y automatización.',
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
    title: 'Review Abu : sous Windows, pas de sandbox système',
    seoTitle: 'Review Abu : sous Windows, pas de sandbox système',
    intro: 'Abu est un agent de bureau gratuit sous licence Apache 2.0 pour macOS et Windows qui planifie une tâche, lit des fichiers, exécute des commandes et produit le résultat avec le modèle que vous branchez. Cette review s’appuie sur le [site d’Abu](https://abuwork.com/), le README, l’avertissement, la politique de sécurité et les versions GitHub, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Review Abu : sous Windows, les commandes n’ont pas de sandbox imposée par le système. Fonctions de cet agent gratuit, permissions et modèles.',
    twitterDescription: 'Review Abu : agent de bureau gratuit. Selon le README, Windows n’a pas de sandbox imposée par le système.',
    audience: 'Pour qui cherche un agent de bureau pour le travail administratif et veut connaître sa portée sur l’ordinateur.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'abu review',
    targetKeywords: [
      'abu review',
      'abu cowork',
      'agent ia abu',
      'agent de bureau abuwork',
      'abu ollama',
      'abu cowork windows',
      'télécharger abu',
    ],
    current_models_mentioned: [
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Abu est un agent IA de bureau gratuit pour macOS et Windows, compatible avec Ollama ou des modèles cloud.** **Son README indique que Windows n’a pas de sandbox imposée par le système : les commandes n’y sont pas techniquement confinées à votre dossier.**',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on confier ses fichiers à Abu ?',
        answer: 'Cela dépend du système et des réglages. macOS dispose d’une sandbox pour les commandes, pas Windows.',
        bullets: [
          'Le mode par défaut demande avant d’écrire hors de l’espace de travail ou d’exécuter des commandes dangereuses.',
          'Full Autonomy exécute presque tout sans demander.',
          'Les modèles cloud reçoivent ce que vous leur envoyez.',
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
        label: 'Avant d’installer Abu',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Abu ?',
        anchor: 'what-is-abu',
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
            text: 'Abu est un logiciel open source qui réalise des tâches en plusieurs étapes avec le modèle de langage de votre choix.',
          },
          {
            type: 'plain-terms',
            text: 'Vous décrivez le résultat en une phrase, approuvez les étapes risquées, et l’agent travaille dans vos dossiers.',
          },
        ],
        items: [
          'Prix : l’application de bureau est gratuite ; une édition Enterprise sous licence par poste est proposée à part.',
          'Modèles : Ollama, au moins 12 fournisseurs cloud ou un point d’accès compatible.',
          'Capacités : fichiers et commandes, navigation intégrée et Chrome en option, contrôle de l’ordinateur, tâches planifiées et MCP.',
          'Auteur : un développeur individuel, selon l’avertissement du projet.',
          'Activité : version 0.62.0, publiée le 29 novembre 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n’a ni installé, ni exécuté, ni audité Abu. Le fonctionnement est celui que documente le projet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Abu',
        content: '**Choisissez l’ordinateur et le mode de permission avant de confier de vrais fichiers à Abu.**',
        items: [
          'Ce que la page d’accueil ne précise pas : elle cite la sandbox système parmi ses protections, alors que le [README](https://github.com/PM-Shawn/Abu-Cowork#readme) indique qu’elle n’existe que sur macOS et que sous Windows le confinement est indicatif.',
          'Les limites réseau passent par des variables d’environnement, non par le système, et sont désactivées par défaut sous Windows.',
          'L’installateur Windows n’est pas signé ; selon le README, les paquets macOS sont signés et notariés.',
          'Sauvegardez d’abord : l’[avertissement](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md) indique que des commandes peuvent abîmer des données et que l’utilisateur en répond.',
          'Alternatives : [OpenWork](/fr/power-local-llm/openwork-review), [Eigent](/fr/power-local-llm/eigent-review) ou [goose](/fr/power-local-llm/goose-review).',
          'Ce que cette page ajoute : l’écart de protection selon le système et les modes de permission réunis.',
        ],
        note: 'Lu le 25 décembre 2026. Les protections peuvent changer d’une version à l’autre.',
      },
      overview: {
        id: 'what-is-abu',
        title: 'Qu’est-ce que Abu ?',
        content: [
          '**Abu planifie le travail, montre le plan pour les étapes risquées puis l’exécute.** Le site donne des exemples comme fusionner des notes de frais, trier des contrats ou tirer un compte rendu d’une transcription.',
          'Le README le dit inspiré du mode Cowork de Claude Code. Il cite 29 skills intégrées, jusqu’à cinq agents en arrière-plan et des bots pour des plateformes comme Slack et Lark.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement',
        content: [
          '**Les téléchargements se trouvent sur GitHub Releases ou le site.**',
        ],
        columns: [
          'Option',
          'Détails',
        ],
        rows: [
          {
            Option: 'macOS',
            'Détails': '.dmg pour Apple Silicon ou Intel, signé et notarié',
          },
          {
            Option: 'Windows x64',
            'Détails': 'installateur .exe non signé',
          },
          {
            Option: 'Linux',
            'Détails': 'Aucune version indiquée',
          },
          {
            Option: 'Site web',
            'Détails': '[abuwork.com](https://abuwork.com/)',
          },
          {
            Option: 'Téléchargement',
            'Détails': '[GitHub Releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest)',
          },
          {
            Option: 'Code source',
            'Détails': '[PM-Shawn/Abu-Cowork](https://github.com/PM-Shawn/Abu-Cowork)',
          },
          {
            Option: 'Enterprise',
            'Détails': '[abuwork.com/enterprise](https://abuwork.com/enterprise.html), licence par poste',
          },
        ],
        note: 'Version examinée : 0.62.0 du 29 novembre 2026, dernière mise à jour vérifiée : pas d’alerte de projet à l’arrêt.',
      },
      features: {
        id: 'key-features',
        title: 'Ce que fait l’application',
        content: [
          '**D’après le README ; rien n’a été testé ici.**',
        ],
        items: [
          '**Modèles locaux :** les modèles Ollama sont détectés automatiquement.',
          '**Modes de permission :** Request Approval (par défaut), Smart Review par un relecteur IA ou Full Autonomy.',
          '**Contrôle du navigateur et de l’ordinateur**, applications sensibles bloquées et limite de cinq minutes pour le contrôle de l’ordinateur.',
          '**Automatisation :** tâches planifiées et déclencheurs par fichiers, HTTP et messages.',
          '**Mémoire** conservée en fichiers sur votre ordinateur.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Conversations, mémoire et réglages restent sur votre appareil.** Selon l’avertissement, les requêtes vont directement au fournisseur choisi avec votre clé : un modèle cloud reçoit donc votre texte.',
          'Les messages des bots passent par chaque plateforme. Selon le README, les clés API sont chiffrées.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites et points ouverts',
        items: [
          '**Les garde-fous du contrôle de l’ordinateur** ne limitent pas l’outil de commandes, selon le README.',
          '**Mises à jour :** la politique de sécurité ne promet de correctifs que pour la dernière branche mineure.',
          '**État :** l’avertissement parle d’un développement actif avec ruptures possibles.',
          '**Non testé :** qualité des tâches, sandbox et analyses de sécurité.',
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
            Application: '[OpenWork](/fr/power-local-llm/openwork-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuitmium / MIT + EE',
            'Différence principale': 'Agent de bureau fondé sur OpenCode, aussi sous Linux',
          },
          {
            Application: '[Eigent](/fr/power-local-llm/eigent-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuitmium / Apache-2.0',
            'Différence principale': 'Espace d’agents avec navigateur et terminal ; l’application de bureau demande une connexion',
          },
          {
            Application: '[goose](/fr/power-local-llm/goose-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache-2.0',
            'Différence principale': 'Agent pour le code et l’automatisation sous la Linux Foundation',
          },
        ],
        note: 'Vérifiez les conditions sur chaque projet ; aucun n’a été testé face à Abu.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Abu peut-il n’utiliser que des modèles locaux ?',
            a: 'Le README propose Ollama sans clé API. La recherche et les messageries peuvent encore passer par des services en ligne.',
          },
          {
            q: 'Abu fonctionne-t-il sous Linux ?',
            a: 'Ni le README ni le site ne proposent de téléchargement Linux.',
          },
          {
            q: 'Les tâches planifiées tournent-elles ordinateur éteint ?',
            a: 'Non. Le site indique qu’Abu doit tourner et l’ordinateur être éveillé.',
          },
          {
            q: 'Abu est-il lié à Anthropic ?',
            a: 'Aucun lien n’est annoncé ; le README dit seulement qu’il s’inspire du mode Cowork de Claude Code.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Abu offre gratuitement de nombreuses fonctions d’agent et énonce clairement ses limites dans le README. Sous Windows, considérez qu’il porte aussi loin que votre compte utilisateur et tenez à l’écart les données irremplaçables.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Abu README](https://github.com/PM-Shawn/Abu-Cowork#readme) — fonctions, sécurité et téléchargements, lu le 25 décembre 2026.',
          '[Abu website](https://abuwork.com/) — page produit, lue le 25 décembre 2026.',
          '[Abu disclaimer](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md) — risques et confidentialité.',
          '[Abu releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest) — version 0.62.0 du 29 novembre 2026.',
          '[Abu Enterprise](https://abuwork.com/enterprise.html) — édition Enterprise, lue le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[OpenWork](/fr/power-local-llm/openwork-review) — agent de bureau avec modèles locaux ou personnels.',
          '[Eigent](/fr/power-local-llm/eigent-review) — espace d’agents avec navigateur et terminal.',
          '[goose](/fr/power-local-llm/goose-review) — agent open source pour le code et l’automatisation.',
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
    title: 'Abuレビュー：WindowsにはOSサンドボックスがない',
    seoTitle: 'Abuレビュー：WindowsにはOSサンドボックスがない',
    intro: 'AbuはmacOSとWindows向けのApache 2.0の無料デスクトップエージェントで、接続したモデルを使って作業を計画し、ファイルを読み、コマンドを実行して成果物を作ります。本記事は2026年12月25日に確認した[公式サイト](https://abuwork.com/)、GitHubのREADME、免責事項、セキュリティ方針、リリースに基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Abuレビュー：WindowsではシェルコマンドにOSが強制するサンドボックスがありません。無料エージェントの主な機能、権限モード、対応モデルも解説します。',
    twitterDescription: 'Abuレビュー：無料のデスクトップエージェント。READMEによるとWindowsにはOS強制のサンドボックスがありません。',
    audience: '事務作業向けのデスクトップエージェントを探し、PC上でどこまで操作できるかを知りたい方向けです。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'abu レビュー',
    targetKeywords: [
      'abu レビュー',
      'abu cowork',
      'abu aiエージェント',
      'abuwork デスクトップエージェント',
      'abu ollama',
      'abu cowork windows',
      'abu ダウンロード',
    ],
    current_models_mentioned: [
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**AbuはmacOSとWindows向けの無料デスクトップAIエージェントで、Ollamaやクラウドのモデルに対応します。** **READMEによるとWindowsにはOSが強制するサンドボックスがなく、シェルコマンドは指定フォルダー内に技術的には閉じ込められません。**',
    quickAnswerTop: {
      ja: {
        question: 'Abuにファイルを任せても安全ですか。',
        answer: 'OSと設定によります。macOSにはコマンド用のサンドボックスがあり、Windowsにはありません。',
        bullets: [
          '標準モードは、作業領域の外への書き込みや危険なコマンドの前に確認します。',
          'Full Autonomyではほぼすべてを確認なしで実行します。',
          'クラウドのモデルは送った内容を受け取ります。',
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
        label: 'Abuをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Abuとは',
        anchor: 'what-is-abu',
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
            text: 'Abuは選んだ言語モデルを使って、複数の手順があるPC作業を行うオープンソースのソフトです。',
          },
          {
            type: 'plain-terms',
            text: '欲しい成果を一文で伝え、危険な手順を承認すると、エージェントがフォルダー内で作業します。',
          },
        ],
        items: [
          '価格：デスクトップアプリは無料。席数ライセンスのEnterprise版が別にあります。',
          'モデル：Ollama、12以上のクラウド事業者、互換の独自エンドポイント。',
          'できること：ファイルとコマンド、内蔵ブラウザと任意のChrome操作、PC操作、定期実行、MCP。',
          '開発者：免責事項によると個人開発者です。',
          '開発状況：バージョン0.62.0（2026年11月29日公開）。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはAbuのインストール、実行、セキュリティ検証をしていません。動作はプロジェクトの文書に基づきます。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Abuをインストールする前に',
        content: '**実際のファイルを扱わせる前に、使うPCと権限モードを決めてください。**',
        items: [
          'トップページに明記されていない点：同ページは保護機能にOSサンドボックスを挙げていますが、[README](https://github.com/PM-Shawn/Abu-Cowork#readme)によるとmacOSのみで、Windowsのシェル制限は目安にすぎません。',
          '通信制限はOSではなく環境変数によるもので、Windowsでは初期状態でオフです。',
          'READMEによるとWindowsのインストーラーは未署名で、macOS版は署名と公証があります。',
          '先にバックアップを。[免責事項](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md)はコマンドでデータが壊れる可能性と利用者責任を述べています。',
          '代替候補：[OpenWork](/ja/power-local-llm/openwork-review)、[Eigent](/ja/power-local-llm/eigent-review)、[goose](/ja/power-local-llm/goose-review)。',
          '本ページの追加情報：OSごとの保護の差と権限モードをまとめています。',
        ],
        note: '2026年12月25日確認。保護機能はリリースで変わることがあります。',
      },
      overview: {
        id: 'what-is-abu',
        title: 'Abuとは',
        content: [
          '**Abuは作業を計画し、危険な手順は計画を示してから実行します。** 公式サイトは経費表の統合、契約書の整理、文字起こしから議事録を作る例を挙げています。',
          'READMEはClaude CodeのCoworkモードに着想を得たと説明し、29の内蔵スキル、最大5つのバックグラウンドエージェント、SlackやLarkなど向けのボットを挙げています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**ダウンロードはGitHub Releasesか公式サイトから行います。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'macOS',
            '内容': 'Apple SiliconまたはIntel向け.dmg（署名・公証済み）',
          },
          {
            '項目': 'Windows x64',
            '内容': '.exeインストーラー（コード署名なし）',
          },
          {
            '項目': 'Linux',
            '内容': 'ビルドの記載なし',
          },
          {
            '項目': '公式サイト',
            '内容': '[abuwork.com](https://abuwork.com/)',
          },
          {
            '項目': 'ダウンロード',
            '内容': '[GitHub Releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[PM-Shawn/Abu-Cowork](https://github.com/PM-Shawn/Abu-Cowork)',
          },
          {
            '項目': 'Enterprise',
            '内容': '[abuwork.com/enterprise](https://abuwork.com/enterprise.html), 席数ライセンス',
          },
        ],
        note: '確認したバージョン：0.62.0（2026年11月29日）。確認できた最新の更新のため、更新停止の警告はありません。',
      },
      features: {
        id: 'key-features',
        title: 'できること',
        content: [
          '**READMEの記載で、当サイトでは未検証です。**',
        ],
        items: [
          '**ローカルモデル：** Ollamaのモデルを自動検出します。',
          '**権限モード：** Request Approval（標準）、AIが審査するSmart Review、Full Autonomy。',
          '**ブラウザとPCの操作**：重要アプリの遮断と、PC操作の5分の時間制限があります。',
          '**自動化：** 定期実行と、ファイル、HTTP、チャットを起点にした実行。',
          '**記憶**はPC内のファイルに保存します。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**会話、記憶、設定は端末に保存されます。** 免責事項によるとAIへの要求は自分のキーで選んだ事業者へ直接送られるため、クラウドモデルは入力内容を受け取ります。',
          'チャットボット経由のメッセージは各サービスを通ります。READMEによるとAPIキーは暗号化して保存します。',
        ],
      },
      limits: {
        id: 'limits',
        title: '制限と未確認の点',
        items: [
          '**PC操作の保護機能**はシェルツールを制限しないと、READMEに書かれています。',
          '**更新：** セキュリティ方針が修正を約束するのは最新のマイナー系列だけです。',
          '**状態：** 免責事項は開発中で互換性のない変更があり得るとしています。',
          '**未検証：** 作業の品質、サンドボックス、安全スキャン。',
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
            'アプリ': '[OpenWork](/ja/power-local-llm/openwork-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料mium / MIT + EE',
            '主な違い': 'OpenCodeを基にしたLinux版もあるデスクトップエージェント',
          },
          {
            'アプリ': '[Eigent](/ja/power-local-llm/eigent-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料mium / Apache-2.0',
            '主な違い': 'ブラウザとターミナルを持つ作業環境。デスクトップ版はサインインが必要',
          },
          {
            'アプリ': '[goose](/ja/power-local-llm/goose-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / Apache-2.0',
            '主な違い': 'Linux Foundationの下で運営されるコードと自動化向けエージェント',
          },
        ],
        note: '最新の条件は各公式ページで確認してください。Abuとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ローカルモデルだけで使えますか。',
            a: 'READMEはAPIキー不要のOllamaを案内しています。検索やチャット連携はオンラインサービスを使う場合があります。',
          },
          {
            q: 'Linuxで動きますか。',
            a: 'READMEにも公式サイトにもLinux版の配布はありません。',
          },
          {
            q: 'PCの電源が切れていても定期実行されますか。',
            a: 'いいえ。公式サイトは、Abuが起動しPCがスリープしていないことが必要としています。',
          },
          {
            q: 'AbuはAnthropicの製品ですか。',
            a: 'そのような関係は示されていません。READMEはCoworkモードに着想を得たと述べるだけです。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'まとめ',
        content: 'Abuは多くのエージェント機能を無料で提供し、READMEで限界を示しています。Windowsではユーザーアカウントと同じ範囲に届くと考え、失えないデータは遠ざけてください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Abu README](https://github.com/PM-Shawn/Abu-Cowork#readme) — 機能、セキュリティ、ダウンロード。2026年12月25日確認。',
          '[Abu website](https://abuwork.com/) — 製品ページ。2026年12月25日確認。',
          '[Abu disclaimer](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md) — リスクとプライバシーの記載。',
          '[Abu releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest) — バージョン0.62.0（2026年11月29日）。',
          '[Abu Enterprise](https://abuwork.com/enterprise.html) — Enterprise版。2026年12月25日確認。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenWork](/ja/power-local-llm/openwork-review) — ローカルや自分のモデルを使うデスクトップエージェント。',
          '[Eigent](/ja/power-local-llm/eigent-review) — ブラウザとターミナルを持つ作業環境。',
          '[goose](/ja/power-local-llm/goose-review) — コードと自動化向けのオープンソースエージェント。',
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
    title: 'Review do Abu: no Windows não há sandbox do sistema',
    seoTitle: 'Review do Abu: no Windows sem sandbox do sistema',
    intro: 'O Abu é um agente de desktop gratuito, sob licença Apache 2.0, para macOS e Windows que planeja uma tarefa, lê arquivos, executa comandos e escreve o resultado com o modelo que você conectar. Este review se baseia no [site do Abu](https://abuwork.com/), no README, no aviso legal, na política de segurança e nas versões do GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'Review do Abu: no Windows os comandos não têm sandbox imposta pelo sistema. O que faz este agente gratuito, seus modos de permissão e modelos.',
    twitterDescription: 'Review do Abu: agente de desktop gratuito. Segundo o README, o Windows não tem sandbox imposta pelo sistema.',
    audience: 'Para quem procura um agente de desktop para tarefas de escritório e quer saber até onde ele chega no computador.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'abu review',
    targetKeywords: [
      'abu review',
      'abu cowork',
      'agente de ia abu',
      'agente de desktop abuwork',
      'abu ollama',
      'abu cowork windows',
      'baixar abu',
    ],
    current_models_mentioned: [
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O Abu é um agente de IA de desktop gratuito para macOS e Windows que funciona com Ollama ou modelos na nuvem.** **O README informa que o Windows não tem sandbox imposta pelo sistema, então os comandos ali não ficam tecnicamente presos à sua pasta.**',
    quickAnswerTop: {
      pt: {
        question: 'É seguro entregar seus arquivos ao Abu?',
        answer: 'Depende do sistema e dos ajustes. O macOS tem sandbox para comandos; o Windows não.',
        bullets: [
          'O modo padrão pergunta antes de gravar fora do espaço de trabalho ou executar comandos perigosos.',
          'Full Autonomy executa quase tudo sem perguntar.',
          'Modelos na nuvem recebem o que você envia.',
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
        label: 'Antes de instalar o Abu',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Abu?',
        anchor: 'what-is-abu',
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
            text: 'O Abu é um programa de código aberto que executa tarefas de várias etapas no computador com o modelo de linguagem escolhido.',
          },
          {
            type: 'plain-terms',
            text: 'Você descreve o resultado em uma frase, aprova os passos arriscados e o agente trabalha nas suas pastas.',
          },
        ],
        items: [
          'Preço: o app de desktop é gratuito; há uma edição Enterprise à parte com licença por usuário.',
          'Modelos: Ollama, 12 ou mais provedores na nuvem ou um endpoint compatível próprio.',
          'Capacidades: arquivos e comandos, navegação embutida e Chrome opcional, controle do computador, tarefas agendadas e MCP.',
          'Autor: um desenvolvedor individual, segundo o aviso legal.',
          'Atividade: versão 0.62.0, lançada em 29 de novembro de 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou, executou nem auditou o Abu. O funcionamento é o documentado pelo projeto.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Abu',
        content: '**Decida qual computador e qual modo de permissão usar antes de apontar o Abu para arquivos reais.**',
        items: [
          'O que a página inicial não deixa claro: ela cita sandbox do sistema entre as proteções, mas o [README](https://github.com/PM-Shawn/Abu-Cowork#readme) diz que ela só existe no macOS e que no Windows a contenção é apenas indicativa.',
          'Os limites de rede são aplicados por variáveis de ambiente, não pelo sistema, e vêm desligados no Windows.',
          'O instalador do Windows não é assinado; segundo o README, os pacotes do macOS são assinados e notarizados.',
          'Faça backup antes: o [aviso legal](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md) diz que comandos podem danificar dados e que o usuário é responsável.',
          'Alternativas: [OpenWork](/pt/power-local-llm/openwork-review), [Eigent](/pt/power-local-llm/eigent-review) ou [goose](/pt/power-local-llm/goose-review).',
          'O que esta página acrescenta: a diferença de proteção por sistema e os modos de permissão juntos.',
        ],
        note: 'Lido em 25 de dezembro de 2026. As proteções podem mudar entre versões.',
      },
      overview: {
        id: 'what-is-abu',
        title: 'O que é o Abu?',
        content: [
          '**O Abu planeja o trabalho, mostra o plano nos passos arriscados e executa.** O site dá exemplos como juntar planilhas de despesas, organizar contratos e transformar uma transcrição em ata.',
          'O README diz que ele se inspira no modo Cowork do Claude Code. Cita 29 skills embutidas, até cinco agentes em segundo plano e bots para plataformas como Slack e Lark.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde baixar',
        content: [
          '**Os downloads estão no GitHub Releases ou no site.**',
        ],
        columns: [
          'Opção',
          'Detalhes',
        ],
        rows: [
          {
            'Opção': 'macOS',
            Detalhes: '.dmg para Apple Silicon ou Intel, assinado e notarizado',
          },
          {
            'Opção': 'Windows x64',
            Detalhes: 'instalador .exe sem assinatura de código',
          },
          {
            'Opção': 'Linux',
            Detalhes: 'Nenhuma versão indicada',
          },
          {
            'Opção': 'Site',
            Detalhes: '[abuwork.com](https://abuwork.com/)',
          },
          {
            'Opção': 'Download',
            Detalhes: '[GitHub Releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest)',
          },
          {
            'Opção': 'Código-fonte',
            Detalhes: '[PM-Shawn/Abu-Cowork](https://github.com/PM-Shawn/Abu-Cowork)',
          },
          {
            'Opção': 'Enterprise',
            Detalhes: '[abuwork.com/enterprise](https://abuwork.com/enterprise.html), licença por usuário',
          },
        ],
        note: 'Versão analisada: 0.62.0, de 29 de novembro de 2026, a última atualização conferida, portanto sem alerta de projeto parado.',
      },
      features: {
        id: 'key-features',
        title: 'O que ele faz',
        content: [
          '**Conforme o README; nada testado aqui.**',
        ],
        items: [
          '**Modelos locais:** os modelos do Ollama são detectados automaticamente.',
          '**Modos de permissão:** Request Approval (padrão), Smart Review com revisor de IA ou Full Autonomy.',
          '**Controle de navegador e computador**, com apps sensíveis bloqueados e limite de cinco minutos no uso do computador.',
          '**Automação:** tarefas agendadas e gatilhos por arquivos, HTTP e mensagens.',
          '**Memória** guardada em arquivos no seu computador.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Conversas, memória e ajustes ficam no seu aparelho.** O aviso legal diz que os pedidos vão direto ao provedor escolhido com a sua chave, então um modelo na nuvem recebe o seu texto.',
          'Mensagens de bots passam por cada plataforma. Segundo o README, as chaves de API são criptografadas.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'Limites e pontos em aberto',
        items: [
          '**As proteções do uso do computador** não limitam a ferramenta de comandos, segundo o README.',
          '**Atualizações:** a política de segurança só promete correções para a última linha menor.',
          '**Estágio:** o aviso legal fala em desenvolvimento ativo com possíveis quebras.',
          '**Não testado:** qualidade das tarefas, a sandbox e as varreduras de segurança.',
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
            App: '[OpenWork](/pt/power-local-llm/openwork-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátismium / MIT + EE',
            'Principal diferença': 'Agente de desktop baseado no OpenCode, também para Linux',
          },
          {
            App: '[Eigent](/pt/power-local-llm/eigent-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátismium / Apache-2.0',
            'Principal diferença': 'Espaço de agentes com navegador e terminal; o app de desktop pede login',
          },
          {
            App: '[goose](/pt/power-local-llm/goose-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache-2.0',
            'Principal diferença': 'Agente de código e automação sob a Linux Foundation',
          },
        ],
        note: 'Confira as condições atuais em cada projeto; nenhum foi testado contra o Abu.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Abu pode usar só modelos locais?',
            a: 'O README oferece o Ollama sem chave de API. Busca e mensageiros ainda podem usar serviços on-line.',
          },
          {
            q: 'O Abu roda no Linux?',
            a: 'Nem o README nem o site oferecem download para Linux.',
          },
          {
            q: 'Tarefas agendadas rodam com o computador desligado?',
            a: 'Não. O site diz que o Abu precisa estar aberto e o computador ativo.',
          },
          {
            q: 'O Abu é da Anthropic?',
            a: 'Nenhuma ligação é informada; o README só diz que se inspira no modo Cowork do Claude Code.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Abu oferece muitas funções de agente de graça e descreve seus limites com clareza no README. No Windows, considere que ele alcança o mesmo que sua conta de usuário e mantenha longe os dados que não pode perder.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Abu README](https://github.com/PM-Shawn/Abu-Cowork#readme) — recursos, segurança e downloads, lido em 25 de dezembro de 2026.',
          '[Abu website](https://abuwork.com/) — página do produto, lida em 25 de dezembro de 2026.',
          '[Abu disclaimer](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md) — riscos e privacidade.',
          '[Abu releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest) — versão 0.62.0, de 29 de novembro de 2026.',
          '[Abu Enterprise](https://abuwork.com/enterprise.html) — edição Enterprise, lida em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[OpenWork](/pt/power-local-llm/openwork-review) — agente de desktop com modelos locais ou próprios.',
          '[Eigent](/pt/power-local-llm/eigent-review) — espaço de agentes com navegador e terminal.',
          '[goose](/pt/power-local-llm/goose-review) — agente de código aberto para código e automação.',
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
    title: 'مراجعة Abu: لا يوجد عزل من نظام التشغيل على Windows',
    seoTitle: 'مراجعة Abu: لا يوجد عزل من نظام التشغيل على Windows',
    intro: 'Abu وكيل لسطح المكتب مجاني بترخيص Apache 2.0 لنظامي macOS وWindows يخطط للمهمة ويقرأ الملفات وينفذ الأوامر ويكتب النتيجة بالنموذج الذي توصله. تعتمد هذه المراجعة على [موقع Abu](https://abuwork.com/) وملف README وإخلاء المسؤولية وسياسة الأمان والإصدارات على GitHub، وقد قُرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum التطبيق ولم تختبره.',
    metaDescription: 'مراجعة Abu: على Windows لا يوجد عزل يفرضه نظام التشغيل على أوامر الطرفية. وظائف الوكيل المجاني وأوضاع الأذونات والنماذج.',
    twitterDescription: 'مراجعة Abu: وكيل مجاني لسطح المكتب. يقول README إن Windows بلا عزل يفرضه النظام.',
    audience: 'لمن يبحث عن وكيل سطح مكتب للأعمال المكتبية ويريد معرفة مدى وصوله إلى جهازه.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'abu review',
    targetKeywords: [
      'abu review',
      'abu cowork',
      'وكيل ذكاء اصطناعي abu',
      'وكيل سطح المكتب abuwork',
      'abu مع ollama',
      'abu cowork على windows',
      'تنزيل abu',
    ],
    current_models_mentioned: [
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Abu وكيل ذكاء اصطناعي مجاني لسطح المكتب على macOS وWindows يعمل مع Ollama أو النماذج السحابية.** **ويذكر README أن Windows بلا عزل يفرضه نظام التشغيل، فلا تُحصر أوامر الطرفية تقنيًا في المجلد الذي اخترته.**',
    quickAnswerTop: {
      ar: {
        question: 'هل من الآمن تسليم ملفاتك إلى Abu؟',
        answer: 'يعتمد ذلك على النظام والإعدادات. يملك macOS عزلًا للأوامر، أما Windows فلا.',
        bullets: [
          'يسأل الوضع الافتراضي قبل الكتابة خارج مساحة العمل أو تنفيذ أوامر خطرة.',
          'ينفّذ وضع Full Autonomy كل شيء تقريبًا دون سؤال.',
          'تستقبل النماذج السحابية ما ترسله إليها.',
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
        label: 'قبل تثبيت Abu',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Abu؟',
        anchor: 'what-is-abu',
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
            text: 'Abu برنامج مفتوح المصدر ينفّذ مهامًا متعددة الخطوات على الحاسوب بالنموذج اللغوي الذي تختاره.',
          },
          {
            type: 'plain-terms',
            text: 'تصف النتيجة المطلوبة بجملة وتوافق على الخطوات الخطرة، فيعمل الوكيل داخل مجلداتك.',
          },
        ],
        items: [
          'السعر: تطبيق سطح المكتب مجاني، وتُعرض نسخة Enterprise منفصلة برخصة لكل مستخدم.',
          'النماذج: Ollama و12 مزودًا سحابيًا أو أكثر أو نقطة نهاية متوافقة.',
          'القدرات: الملفات والأوامر، وتصفح مدمج وChrome اختياري، والتحكم بالحاسوب، ومهام مجدولة، وMCP.',
          'المطوّر: فرد واحد بحسب إخلاء المسؤولية.',
          'النشاط: الإصدار 0.62.0 الصادر في 29 نوفمبر 2026.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum تطبيق Abu ولم تشغّله أو تدقق أمنه. سلوكه كما يوثقه المشروع.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Abu',
        content: '**حدد الحاسوب ووضع الأذونات قبل توجيه Abu إلى ملفات حقيقية.**',
        items: [
          'ما لا توضحه الصفحة الرئيسية: تذكر عزل نظام التشغيل ضمن وسائل الحماية، بينما يقول [README](https://github.com/PM-Shawn/Abu-Cowork#readme) إنه على macOS فقط وإن الاحتواء على Windows استرشادي.',
          'تُفرض قيود الشبكة عبر متغيرات البيئة لا عبر النظام، وهي معطلة افتراضيًا على Windows.',
          'مثبّت Windows غير موقّع، وحزم macOS موقّعة وموثّقة بحسب README.',
          'خذ نسخة احتياطية أولًا: يقول [إخلاء المسؤولية](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md) إن الأوامر قد تتلف البيانات وإن المسؤولية على المستخدم.',
          'البدائل: [OpenWork](/ar/power-local-llm/openwork-review) أو [Eigent](/ar/power-local-llm/eigent-review) أو [goose](/ar/power-local-llm/goose-review).',
          'ما تضيفه هذه الصفحة: فرق الحماية بين النظامين وأوضاع الأذونات في مكان واحد.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026. قد تتغير وسائل الحماية بين الإصدارات.',
      },
      overview: {
        id: 'what-is-abu',
        title: 'ما هو Abu؟',
        content: [
          '**يخطط Abu للعمل ويعرض الخطة في الخطوات الخطرة ثم ينفذها.** ويعطي الموقع أمثلة مثل دمج جداول المصروفات وترتيب العقود وتحويل تفريغ صوتي إلى محضر.',
          'يقول README إنه مستوحى من وضع Cowork في Claude Code، ويذكر 29 مهارة مدمجة وحتى خمسة وكلاء في الخلفية وروبوتات لمنصات مثل Slack وLark.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**التنزيلات متاحة في GitHub Releases أو الموقع.**',
        ],
        columns: [
          'الخيار',
          'التفاصيل',
        ],
        rows: [
          {
            'الخيار': 'macOS',
            'التفاصيل': 'ملف .dmg لـ Apple Silicon أو Intel، موقّع وموثّق',
          },
          {
            'الخيار': 'Windows x64',
            'التفاصيل': 'مثبّت .exe غير موقّع',
          },
          {
            'الخيار': 'Linux',
            'التفاصيل': 'لا توجد نسخة مذكورة',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'التفاصيل': '[abuwork.com](https://abuwork.com/)',
          },
          {
            'الخيار': 'التنزيل',
            'التفاصيل': '[GitHub Releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'التفاصيل': '[PM-Shawn/Abu-Cowork](https://github.com/PM-Shawn/Abu-Cowork)',
          },
          {
            'الخيار': 'Enterprise',
            'التفاصيل': '[abuwork.com/enterprise](https://abuwork.com/enterprise.html), رخصة لكل مستخدم',
          },
        ],
        note: 'الإصدار المُراجَع: 0.62.0 بتاريخ 29 نوفمبر 2026، وهو آخر تحديث جرى التحقق منه، لذا لا يوجد تحذير بتوقف المشروع.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**من README، ولم يُختبر شيء هنا.**',
        ],
        items: [
          '**النماذج المحلية:** تُكتشف نماذج Ollama تلقائيًا.',
          '**أوضاع الأذونات:** Request Approval (الافتراضي) وSmart Review بمراجع ذكاء اصطناعي وFull Autonomy.',
          '**التحكم بالمتصفح والحاسوب** مع حجب التطبيقات الحساسة ومهلة خمس دقائق لاستخدام الحاسوب.',
          '**الأتمتة:** مهام مجدولة ومشغّلات من الملفات وHTTP ورسائل المحادثة.',
          '**الذاكرة** محفوظة في ملفات على حاسوبك.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تُحفظ المحادثات والذاكرة والإعدادات على جهازك.** ويقول إخلاء المسؤولية إن الطلبات تذهب مباشرة إلى المزود الذي تختاره بمفتاحك، فيستقبل النموذج السحابي نصك.',
          'تمر رسائل الروبوتات عبر كل منصة. وبحسب README تُخزَّن مفاتيح API مشفّرة.',
        ],
      },
      limits: {
        id: 'limits',
        title: 'الحدود والنقاط المفتوحة',
        items: [
          '**وسائل حماية استخدام الحاسوب** لا تقيّد أداة الأوامر بحسب README.',
          '**التحديثات:** تعد سياسة الأمان بالإصلاحات لأحدث سلسلة فرعية فقط.',
          '**الحالة:** يصفه إخلاء المسؤولية بأنه قيد التطوير مع تغييرات قد تكسر التوافق.',
          '**لم يُختبر:** جودة المهام والعزل وفحوص الأمان.',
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
            'التطبيق': '[OpenWork](/ar/power-local-llm/openwork-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجانيmium / MIT + EE',
            'الفرق الرئيسي': 'وكيل سطح مكتب مبني على OpenCode ومتاح على Linux',
          },
          {
            'التطبيق': '[Eigent](/ar/power-local-llm/eigent-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجانيmium / Apache-2.0',
            'الفرق الرئيسي': 'مساحة وكلاء بمتصفح وطرفية، ويطلب تطبيقها تسجيل الدخول',
          },
          {
            'التطبيق': '[goose](/ar/power-local-llm/goose-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / Apache-2.0',
            'الفرق الرئيسي': 'وكيل للبرمجة والأتمتة تحت مظلة Linux Foundation',
          },
        ],
        note: 'تحقق من الشروط الحالية في صفحة كل مشروع، فلم يُختبر أي منها مقابل Abu.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل Abu بنماذج محلية فقط؟',
            a: 'يتيح README استخدام Ollama دون مفتاح API. وقد يستمر البحث وتطبيقات المحادثة في استخدام خدمات عبر الإنترنت.',
          },
          {
            q: 'هل يعمل Abu على Linux؟',
            a: 'لا يعرض README ولا الموقع تنزيلًا لـ Linux.',
          },
          {
            q: 'هل تعمل المهام المجدولة والحاسوب مطفأ؟',
            a: 'لا. يقول الموقع إن Abu يجب أن يكون قيد التشغيل والحاسوب مستيقظًا.',
          },
          {
            q: 'هل Abu تابع لشركة Anthropic؟',
            a: 'لا توجد صلة معلنة، ويذكر README أنه مستوحى من وضع Cowork فقط.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يقدّم Abu وظائف وكيل واسعة مجانًا ويصف حدوده في README بوضوح. على Windows اعتبر أنه يصل إلى ما يصل إليه حسابك، وأبعد البيانات التي لا يمكنك خسارتها.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Abu README](https://github.com/PM-Shawn/Abu-Cowork#readme) — الميزات والأمان والتنزيلات، قُرئ في 25 ديسمبر 2026.',
          '[Abu website](https://abuwork.com/) — صفحة المنتج، قُرئت في 25 ديسمبر 2026.',
          '[Abu disclaimer](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md) — المخاطر والخصوصية.',
          '[Abu releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest) — الإصدار 0.62.0 بتاريخ 29 نوفمبر 2026.',
          '[Abu Enterprise](https://abuwork.com/enterprise.html) — نسخة Enterprise، قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[OpenWork](/ar/power-local-llm/openwork-review) — وكيل سطح مكتب بنماذج محلية أو خاصة.',
          '[Eigent](/ar/power-local-llm/eigent-review) — مساحة وكلاء بمتصفح وطرفية.',
          '[goose](/ar/power-local-llm/goose-review) — وكيل مفتوح المصدر للبرمجة والأتمتة.',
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
    title: 'Abu 介绍：Windows 上没有系统级沙箱',
    seoTitle: 'Abu 介绍：Windows 上的命令没有系统级沙箱',
    intro: 'Abu 是一款适用于 macOS 和 Windows 的免费桌面智能体，采用 Apache 2.0 许可证，使用你连接的模型规划任务、读取文件、执行命令并生成结果。本文依据 2026年12月25日读取的[官网](https://abuwork.com/index.zh-CN.html)、GitHub 上的 README、免责声明、安全政策和发布记录编写；PromptQuorum 未安装或测试过。',
    metaDescription: 'Abu 介绍：在 Windows 上，shell 命令没有由操作系统强制执行的沙箱限制。另介绍这款免费桌面智能体的主要功能、三种权限模式、可用的本地与云端模型以及数据去向。',
    twitterDescription: 'Abu 介绍：免费桌面智能体。README 称 Windows 没有系统强制的沙箱。',
    audience: '想用桌面智能体处理办公事务，并希望了解它在电脑上权限范围的用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'abu 评测',
    targetKeywords: [
      'abu 评测',
      'abu cowork',
      'abu ai 智能体',
      'abuwork 桌面智能体',
      'abu ollama',
      'abu cowork windows',
      'abu 下载',
    ],
    current_models_mentioned: [
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Abu 是适用于 macOS 和 Windows 的免费桌面 AI 智能体，支持 Ollama 或云端模型。** **其 README 表明 Windows 没有由系统强制的沙箱，因此那里的 shell 命令在技术上不会被限制在你指定的文件夹内。**',
    quickAnswerTop: {
      zh: {
        question: '把文件交给 Abu 安全吗？',
        answer: '取决于系统和设置。macOS 对命令有沙箱，Windows 没有。',
        bullets: [
          '默认模式在写入工作区之外或执行危险命令前会询问。',
          'Full Autonomy 模式几乎所有操作都不再询问。',
          '云端模型会收到你发送的内容。',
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
        label: '安装 Abu 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Abu 是什么？',
        anchor: 'what-is-abu',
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
            text: 'Abu 是一款开源软件，用你选择的语言模型完成电脑上的多步骤任务。',
          },
          {
            type: 'plain-terms',
            text: '用一句话描述想要的结果，批准有风险的步骤，智能体就在你的文件夹里完成工作。',
          },
        ],
        items: [
          '价格：桌面应用免费；另有按席位授权的 Enterprise 版。',
          '模型：Ollama、12 家以上云服务商或兼容的自定义接口。',
          '能力：文件与命令、内置及可选的 Chrome 浏览、电脑控制、定时任务和 MCP。',
          '开发者：据免责声明为个人开发者。',
          '活跃度：版本 0.62.0，发布于 2026年11月29日。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 未安装、运行或做过安全测试。行为以项目文档为准。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Abu 之前',
        content: '**在让 Abu 处理真实文件之前，先决定用哪台电脑和哪种权限模式。**',
        items: [
          '首页没有讲明的一点：页面把操作系统沙箱列为防护手段，而[README](https://github.com/PM-Shawn/Abu-Cowork#readme)称它仅存在于 macOS，Windows 上的 shell 限制只是建议性的。',
          '网络限制依靠环境变量而非操作系统实现，在 Windows 上默认关闭。',
          '据 README，Windows 安装程序没有代码签名，macOS 安装包已签名并经公证。',
          '请先备份：[免责声明](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md)指出命令可能损坏数据，责任由用户承担。',
          '替代选择：[OpenWork](/zh/power-local-llm/openwork-review)、[Eigent](/zh/power-local-llm/eigent-review) 或 [goose](/zh/power-local-llm/goose-review)。',
          '本页补充：两种系统的防护差异和权限模式汇总。',
        ],
        note: '读取日期：2026年12月25日。防护措施可能随版本变化。',
      },
      overview: {
        id: 'what-is-abu',
        title: 'Abu 是什么？',
        content: [
          '**Abu 规划任务，对高风险步骤先展示计划，再逐步执行。** 官网示例包括合并报销表、整理合同、把会议转写整理成纪要。',
          'README 称其灵感来自 Claude Code 的 Cowork 模式，列出 29 个内置技能、最多 5 个后台智能体，以及用于 Slack、飞书等平台的机器人。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**可从 GitHub Releases 或官网下载。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': 'macOS',
            '说明': '适用于 Apple Silicon 或 Intel 的 .dmg，已签名并公证',
          },
          {
            '项目': 'Windows x64',
            '说明': '.exe 安装程序，无代码签名',
          },
          {
            '项目': 'Linux',
            '说明': '未列出版本',
          },
          {
            '项目': '官网',
            '说明': '[abuwork.com](https://abuwork.com/index.zh-CN.html)',
          },
          {
            '项目': '下载',
            '说明': '[GitHub Releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest)',
          },
          {
            '项目': '源代码',
            '说明': '[PM-Shawn/Abu-Cowork](https://github.com/PM-Shawn/Abu-Cowork)',
          },
          {
            '项目': 'Enterprise',
            '说明': '[abuwork.com/enterprise](https://abuwork.com/enterprise.html), 按席位授权',
          },
        ],
        note: '评测版本：0.62.0（2026年11月29日），为本次核实到的最新更新，因此不显示项目停更警告。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下来自 README，本站均未测试。**',
        ],
        items: [
          '**本地模型：**自动发现 Ollama 模型。',
          '**权限模式：**Request Approval（默认）、由 AI 审查的 Smart Review、Full Autonomy。',
          '**浏览器和电脑控制**，屏蔽敏感应用，电脑操作会话限时五分钟。',
          '**自动化：**定时任务，以及由文件、HTTP 请求和聊天消息触发。',
          '**记忆**以文件形式保存在本机。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**对话、记忆和设置保存在你的设备上。** 免责声明称 AI 请求用你的密钥直接发往所选服务商，因此云端模型会收到你的文本。',
          '经聊天平台机器人发送的消息会通过相应平台。README 称 API 密钥加密保存。',
        ],
      },
      limits: {
        id: 'limits',
        title: '限制与未确认事项',
        items: [
          '**电脑操作的防护**不限制 shell 工具，README 如此说明。',
          '**更新：**安全政策只承诺修复最新的次版本系列。',
          '**状态：**免责声明称仍在积极开发，可能出现不兼容改动。',
          '**未测试：**任务质量、沙箱和安全扫描。',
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
            '应用': '[OpenWork](/zh/power-local-llm/openwork-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费mium / MIT + EE',
            '主要区别': '基于 OpenCode 的桌面智能体，支持 Linux',
          },
          {
            '应用': '[Eigent](/zh/power-local-llm/eigent-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费mium / Apache-2.0',
            '主要区别': '带浏览器和终端的智能体工作区，桌面版要求登录',
          },
          {
            '应用': '[goose](/zh/power-local-llm/goose-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / Apache-2.0',
            '主要区别': 'Linux Foundation 旗下的编程与自动化智能体',
          },
        ],
        note: '请在各项目页面核实最新条款；本文未与 Abu 对比实测。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '能只用本地模型吗？',
            a: 'README 支持无需 API 密钥的 Ollama。搜索和聊天平台集成仍可能使用在线服务。',
          },
          {
            q: 'Abu 能在 Linux 上运行吗？',
            a: 'README 和官网都没有提供 Linux 下载。',
          },
          {
            q: '电脑关机时定时任务还会执行吗？',
            a: '不会。官网称 Abu 必须在运行且电脑处于唤醒状态。',
          },
          {
            q: 'Abu 是 Anthropic 的产品吗？',
            a: '未见此类关系说明，README 仅称灵感来自 Cowork 模式。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Abu 免费提供丰富的智能体功能，README 也写明了自身局限。在 Windows 上应认为它能触及你账户可访问的一切，请让不能丢失的数据远离它。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Abu README](https://github.com/PM-Shawn/Abu-Cowork#readme) — 功能、安全说明与下载，2026年12月25日读取。',
          '[Abu website](https://abuwork.com/) — 产品页面，2026年12月25日读取。',
          '[Abu disclaimer](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md) — 风险与隐私声明。',
          '[Abu releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest) — 版本 0.62.0，2026年11月29日。',
          '[Abu Enterprise](https://abuwork.com/enterprise.html) — Enterprise 版，2026年12月25日读取。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[OpenWork](/zh/power-local-llm/openwork-review) — 支持本地或自带模型的桌面智能体。',
          '[Eigent](/zh/power-local-llm/eigent-review) — 带浏览器和终端的智能体工作区。',
          '[goose](/zh/power-local-llm/goose-review) — 开源的编程与自动化智能体。',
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
    title: 'Abu 리뷰: Windows에는 OS 샌드박스가 없습니다',
    seoTitle: 'Abu 리뷰: Windows에는 OS 샌드박스가 없습니다',
    intro: 'Abu는 macOS와 Windows용 Apache 2.0 무료 데스크톱 에이전트로, 연결한 모델을 사용해 작업을 계획하고 파일을 읽고 명령을 실행해 결과를 만듭니다. 이 리뷰는 2026년 12월 25일에 확인한 [공식 사이트](https://abuwork.com/), GitHub의 README, 면책 조항, 보안 정책, 릴리스를 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Abu 리뷰: Windows에서는 셸 명령에 운영체제가 강제하는 샌드박스가 없습니다. 무료 에이전트의 기능, 권한 모드, 모델 선택을 정리합니다.',
    twitterDescription: 'Abu 리뷰: 무료 데스크톱 에이전트. README에 따르면 Windows에는 OS 강제 샌드박스가 없습니다.',
    audience: '사무 작업용 데스크톱 에이전트를 찾으며 컴퓨터에서 어디까지 접근하는지 알고 싶은 분을 위한 글입니다.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'abu 리뷰',
    targetKeywords: [
      'abu 리뷰',
      'abu cowork',
      'abu ai 에이전트',
      'abuwork 데스크톱 에이전트',
      'abu ollama',
      'abu cowork 윈도우',
      'abu 다운로드',
    ],
    current_models_mentioned: [
      'Ollama',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
    ],
    leadAnswerBlock: '**Abu는 Ollama나 클라우드 모델과 함께 쓰는 macOS·Windows용 무료 데스크톱 AI 에이전트입니다.** **README에 따르면 Windows에는 운영체제가 강제하는 샌드박스가 없어, 셸 명령이 지정한 폴더 안으로 기술적으로 제한되지 않습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Abu에 파일을 맡겨도 안전합니까?',
        answer: '운영체제와 설정에 따라 다릅니다. macOS에는 명령용 샌드박스가 있고 Windows에는 없습니다.',
        bullets: [
          '기본 모드는 작업 공간 밖에 쓰거나 위험한 명령을 실행하기 전에 묻습니다.',
          'Full Autonomy 모드는 거의 모든 작업을 묻지 않고 실행합니다.',
          '클라우드 모델은 보낸 내용을 받습니다.',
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
        label: 'Abu 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'Abu란?',
        anchor: 'what-is-abu',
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
            text: 'Abu는 선택한 언어 모델로 컴퓨터의 여러 단계 작업을 수행하는 오픈 소스 프로그램입니다.',
          },
          {
            type: 'plain-terms',
            text: '원하는 결과를 한 문장으로 말하고 위험한 단계를 승인하면 에이전트가 폴더에서 작업합니다.',
          },
        ],
        items: [
          '가격: 데스크톱 앱은 무료이며 좌석 라이선스 방식의 Enterprise 판이 따로 있습니다.',
          '모델: Ollama, 12곳 이상의 클라우드 제공사, 호환 사용자 지정 엔드포인트.',
          '기능: 파일과 명령, 내장 및 선택형 Chrome 브라우징, 컴퓨터 제어, 예약 작업, MCP.',
          '개발자: 면책 조항에 따르면 개인 개발자입니다.',
          '활동: 2026년 11월 29일 출시 버전 0.62.0.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 Abu를 설치, 실행하거나 보안 검증하지 않았습니다. 동작은 프로젝트 문서 기준입니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Abu 설치 전 확인 사항',
        content: '**실제 파일을 맡기기 전에 사용할 컴퓨터와 권한 모드를 정하십시오.**',
        items: [
          '첫 화면이 분명히 말하지 않는 점: 보호 수단에 OS 샌드박스를 들지만, [README](https://github.com/PM-Shawn/Abu-Cowork#readme)는 macOS에만 있으며 Windows의 셸 제한은 참고 수준이라고 밝힙니다.',
          '네트워크 제한은 운영체제가 아니라 환경 변수로 적용되며 Windows에서는 기본적으로 꺼져 있습니다.',
          'README에 따르면 Windows 설치 파일은 코드 서명이 없고 macOS 패키지는 서명·공증되어 있습니다.',
          '먼저 백업하십시오. [면책 조항](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md)은 명령이 데이터를 손상할 수 있으며 책임은 사용자에게 있다고 합니다.',
          '대안: [OpenWork](/ko/power-local-llm/openwork-review), [Eigent](/ko/power-local-llm/eigent-review), [goose](/ko/power-local-llm/goose-review).',
          '이 페이지의 추가 정보: 운영체제별 보호 차이와 권한 모드를 모았습니다.',
        ],
        note: '2026년 12월 25일 확인. 보호 기능은 릴리스마다 달라질 수 있습니다.',
      },
      overview: {
        id: 'what-is-abu',
        title: 'Abu란?',
        content: [
          '**Abu는 작업을 계획하고 위험한 단계는 계획을 보여 준 뒤 실행합니다.** 사이트는 경비 시트 합치기, 계약서 정리, 받아쓰기를 회의록으로 만들기 같은 예를 듭니다.',
          'README는 Claude Code의 Cowork 모드에서 영감을 받았다고 밝히며, 내장 스킬 29개, 최대 5개의 백그라운드 에이전트, Slack·Lark용 봇을 소개합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드',
        content: [
          '**GitHub Releases 또는 공식 사이트에서 내려받습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': 'macOS',
            '내용': 'Apple Silicon 또는 Intel용 .dmg, 서명·공증됨',
          },
          {
            '항목': 'Windows x64',
            '내용': '.exe 설치 파일, 코드 서명 없음',
          },
          {
            '항목': 'Linux',
            '내용': '표시된 빌드 없음',
          },
          {
            '항목': '웹사이트',
            '내용': '[abuwork.com](https://abuwork.com/)',
          },
          {
            '항목': '다운로드',
            '내용': '[GitHub Releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest)',
          },
          {
            '항목': '소스 코드',
            '내용': '[PM-Shawn/Abu-Cowork](https://github.com/PM-Shawn/Abu-Cowork)',
          },
          {
            '항목': 'Enterprise',
            '내용': '[abuwork.com/enterprise](https://abuwork.com/enterprise.html), 좌석 라이선스',
          },
        ],
        note: '검토 버전: 2026년 11월 29일의 0.62.0이며 확인한 최신 업데이트이므로 개발 중단 경고는 없습니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**README 내용이며 여기서 테스트한 것은 없습니다.**',
        ],
        items: [
          '**로컬 모델:** Ollama 모델을 자동으로 찾습니다.',
          '**권한 모드:** Request Approval(기본), AI가 검토하는 Smart Review, Full Autonomy.',
          '**브라우저·컴퓨터 제어:** 민감한 앱은 차단하고 컴퓨터 제어 세션은 5분으로 제한합니다.',
          '**자동화:** 예약 작업과 파일, HTTP 호출, 채팅 메시지 트리거.',
          '**메모리**는 내 컴퓨터의 파일로 저장합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**대화, 메모리, 설정은 기기에 저장됩니다.** 면책 조항에 따르면 AI 요청은 사용자의 키로 선택한 제공사에 직접 전송되므로 클라우드 모델은 입력 내용을 받습니다.',
          '채팅 플랫폼 봇의 메시지는 해당 플랫폼을 거칩니다. README는 API 키를 암호화해 저장한다고 합니다.',
        ],
      },
      limits: {
        id: 'limits',
        title: '한계와 미확인 사항',
        items: [
          '**컴퓨터 제어 보호 장치**는 셸 도구를 제한하지 않는다고 README에 적혀 있습니다.',
          '**업데이트:** 보안 정책은 최신 마이너 릴리스 계열만 수정을 약속합니다.',
          '**상태:** 면책 조항은 활발히 개발 중이며 호환성이 깨질 수 있다고 합니다.',
          '**미검증:** 작업 품질, 샌드박스, 안전 검사.',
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
            '앱': '[OpenWork](/ko/power-local-llm/openwork-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료mium / MIT + EE',
            '주요 차이': 'OpenCode 기반이며 Linux도 지원하는 데스크톱 에이전트',
          },
          {
            '앱': '[Eigent](/ko/power-local-llm/eigent-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료mium / Apache-2.0',
            '주요 차이': '브라우저와 터미널을 갖춘 작업 공간, 데스크톱 앱은 로그인 필요',
          },
          {
            '앱': '[goose](/ko/power-local-llm/goose-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache-2.0',
            '주요 차이': 'Linux Foundation 산하의 코딩·자동화 에이전트',
          },
        ],
        note: '최신 조건은 각 프로젝트 페이지에서 확인하십시오. Abu와의 비교 테스트는 없었습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '로컬 모델만으로 쓸 수 있습니까?',
            a: 'README는 API 키 없이 Ollama를 안내합니다. 검색과 채팅 연동은 온라인 서비스를 쓸 수 있습니다.',
          },
          {
            q: 'Linux에서 실행됩니까?',
            a: 'README와 사이트 모두 Linux 다운로드를 제공하지 않습니다.',
          },
          {
            q: '컴퓨터가 꺼져 있어도 예약 작업이 실행됩니까?',
            a: '아닙니다. 사이트에 따르면 Abu가 실행 중이고 컴퓨터가 깨어 있어야 합니다.',
          },
          {
            q: 'Abu는 Anthropic 제품입니까?',
            a: '그런 관계는 표시되어 있지 않으며 README는 Cowork 모드에서 영감을 받았다고만 합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Abu는 다양한 에이전트 기능을 무료로 제공하고 README에서 한계를 밝힙니다. Windows에서는 사용자 계정이 닿는 곳까지 접근한다고 보고, 잃으면 안 되는 데이터는 멀리하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Abu README](https://github.com/PM-Shawn/Abu-Cowork#readme) — 기능, 보안, 다운로드. 2026년 12월 25일 확인.',
          '[Abu website](https://abuwork.com/) — 제품 페이지. 2026년 12월 25일 확인.',
          '[Abu disclaimer](https://github.com/PM-Shawn/Abu-Cowork/blob/main/DISCLAIMER.md) — 위험과 개인정보 안내.',
          '[Abu releases](https://github.com/PM-Shawn/Abu-Cowork/releases/latest) — 버전 0.62.0, 2026년 11월 29일.',
          '[Abu Enterprise](https://abuwork.com/enterprise.html) — Enterprise 판. 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[OpenWork](/ko/power-local-llm/openwork-review) — 로컬 또는 자체 모델을 쓰는 데스크톱 에이전트.',
          '[Eigent](/ko/power-local-llm/eigent-review) — 브라우저와 터미널을 갖춘 작업 공간.',
          '[goose](/ko/power-local-llm/goose-review) — 코드와 자동화를 위한 오픈 소스 에이전트.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
