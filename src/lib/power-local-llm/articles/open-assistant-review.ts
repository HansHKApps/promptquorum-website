// Open Assistant Review: self-hosted assistant for email, calendar, files and messaging
// Slug: open-assistant-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/open-assistant-org/open-assistant (README, LICENSE, install.sh, docker-compose.yml, docs, releases v1.8.2),
// docs.open-assistant.org, open-assistant.org (home, privacy-policy, tos). Not the LAION project Open-Assistant. Fact file: docs/name-search-facts/open-assistant.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Local AI Agents & Tool Use',
    originalSource: 'https://open-assistant.org',
    nugget: {"angle": "single-user, self-hosted agent that acts on your mail, calendar and files in one Docker container", "fact": "Open Assistant is a single-user, self-hosted agent that can act on your mail, calendar and files, running in one Docker container with local models.", "sourceUrl": "https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md", "readDate": "2026-12-25"},
    title: 'Open Assistant Review: Self-Hosted Agent for Mail, Files',
    seoTitle: 'Open Assistant Review: Self-Hosted Agent for Mail, Files',
    intro: 'Open Assistant is a self-hosted assistant that connects a language model to your email, calendar, files, notes and messaging. It runs as one Docker container; the latest release is [v1.8.2 of 24 December 2026](https://github.com/open-assistant-org/open-assistant/releases). This review is based on the repository, documentation and website, checked on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Open Assistant is a single-user, self-hosted agent that can act on your mail, calendar and files, running in one Docker container with local models.',
    twitterDescription: 'Open Assistant is a single-user, self-hosted agent that can act on your mail, calendar and files, running in one Docker container with local models.',
    audience: 'People who want a self-hosted assistant for email, calendar and files and need to know how to protect it, which models run locally and what the licence allows.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Open Assistant review',
    targetKeywords: [
      'open assistant review',
      'open assistant self hosted',
      'open-assistant github',
      'open assistant docker',
      'open assistant ollama',
      'open assistant license',
    ],
    current_models_mentioned: [
      'Llama 3.1',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Assistant is a single-user, self-hosted agent that can act on your mail, calendar and files.** **Its own documentation says the settings and browser APIs have no authentication, so it belongs behind a VPN, a reverse proxy with sign-in or single sign-on.**',
    quickAnswerTop: {
      en: {
        question: 'Can Open Assistant run with a local model?',
        answer: 'Yes. The [provider guide](https://docs.open-assistant.org/integrations/llm-providers/) covers Ollama and vLLM besides several cloud services. With a cloud provider, your requests and the content they carry go to that provider.',
        bullets: [
          'One Docker container with a web interface on port 8080.',
          'The maker lists 10 built-in agents and more than 165 tools.',
          'WhatsApp and Slack can be used to message the assistant.',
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
        label: 'What Is Open Assistant?',
        anchor: 'what-is-open-assistant',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features and Local Models',
        anchor: 'how-it-works',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who It Suits and Who Should Skip It',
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
            text: 'Open Assistant is a self-hosted program that lets a language model read and act in your email, calendar, files and notes.',
          },
          {
            type: 'plain-terms',
            text: 'You run it on your own machine or server, connect your accounts one by one and tell it in plain language what to do.',
          },
        ],
        items: [
          'Protection: add your own sign-in layer before the server is reachable by others.',
          'Licence: BUSL-1.1, free for personal non-commercial, research and educational use; it is not an open-source licence in the usual sense.',
          'Maturity: the package metadata labels the project alpha.',
          'Name: this is not the LAION project Open-Assistant.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the repository, documentation and website, checked on 25 December 2026. PromptQuorum has not installed, run or benchmarked Open Assistant.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Open Assistant',
        content: '**This program holds access to your accounts, so decide who can reach it first.**',
        items: [
          'The project states that [the settings and browser APIs have no authentication of their own](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) and says to keep the server off the open internet. The Docker Compose file publishes port 8080.',
          'The install script asks for OpenRouter, Anthropic, Groq, Mistral or a custom endpoint and requires an API key in every case, including the custom one. Ollama and vLLM are chosen later in Settings.',
          'Voice-note transcription uses the [Whisper API](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md), which needs an OpenAI key or another compatible endpoint.',
          'The [WhatsApp bridge is unofficial](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md); the guide warns that WhatsApp may block accounts that break its terms.',
          'Commercial use is ruled out by the [licence file](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE); the website says it needs a separate agreement.',
        ],
      },
      overview: {
        id: 'what-is-open-assistant',
        title: 'What Is Open Assistant?',
        content: [
          '**A coordinator agent reads your request and hands it to specialist agents for research, communication, writing, files, planning and browsing.** You can create your own agents, move tools between them by drag and drop and add remote MCP servers.',
          'The integrations named by the project include Gmail and Outlook, Google and Outlook calendars, OneDrive and Nextcloud, Notion and OneNote, Microsoft To Do, WhatsApp and Slack, Brave Search and a Playwright browser. It is written in Python with FastAPI and SQLite. A separate, older project by LAION is also called Open-Assistant; its [repository](https://github.com/LAION-AI/Open-Assistant) was last pushed to in August 2024.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**You need Docker; the maker offers an install script, a ready-made image and a source build.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Install script (Linux, macOS)',
            'How to get it': 'One command from the [README](https://github.com/open-assistant-org/open-assistant#-quick-start)',
          },
          {
            Option: 'Docker image',
            'How to get it': 'ghcr.io/open-assistant-org/open-assistant',
          },
          {
            Option: 'Source build',
            'How to get it': 'git clone, then docker-compose up',
          },
          {
            Option: 'Website',
            'How to get it': '[open-assistant.org](https://open-assistant.org)',
          },
          {
            Option: 'Documentation',
            'How to get it': '[docs.open-assistant.org](https://docs.open-assistant.org)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[Privacy policy](https://open-assistant.org/privacy-policy)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/open-assistant-org/open-assistant)',
          },
        ],
        note: 'On macOS the script stops if Docker is missing. The project needs a terminal; no desktop installer is offered. Windows is not mentioned by the install script.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Features and Local Models',
        content: [
          '**The feature list comes from the maker; none of it has been tested here.**',
        ],
        items: [
          '**Tool control.** Each tool can be assigned to an agent or removed from all of them.',
          '**Scheduled work.** One-off and recurring tasks run in the background, and a nightly job maintains the memory.',
          '**Artifacts.** Web pages, dashboards and documents are saved as HTML files you can reopen.',
          '**Local models.** The guide gives `http://localhost:11434/v1` for Ollama and `http://localhost:8000/v1` for vLLM. From inside a container, localhost usually means the container itself, so you may need the address of your host.',
          '**Extra model roles.** With Ollama or vLLM, the separate media, worker and writer model settings are ignored and the main model is used.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The [privacy policy](https://open-assistant.org/privacy-policy) says the software itself collects no data and sends no telemetry to the project.** It also says that data from connected Google services may be sent to the language model provider you choose.',
          'The README says credentials and tokens are encrypted at rest. Saved browser logins are stored encrypted and, according to the documentation, are never shown to the model.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These are statements by the project, not audit results. The README line “your data never leaves your machine” describes self-hosted storage; content you send to a cloud model or connected service does leave it.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Who It Suits and Who Should Skip It',
        items: [
          '**Suits:** one person who is comfortable with Docker and can put a sign-in layer in front of it.',
          '**Suits:** users who want the assistant to act in mail and calendar, and will test with limited accounts first.',
          '**Skip:** teams, because the README describes it as single-user by design.',
          '**Skip:** commercial use without a separate agreement.',
          '**Skip:** anyone who wants a double-click desktop app.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'License',
          'Choose it when',
        ],
        rows: [
          {
            App: '[Leon AI](/power-local-llm/leon-ai-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'MIT',
            'Choose it when': 'you want a permissive licence',
          },
          {
            App: '[Khoj](/power-local-llm/khoj-ai-second-brain-review)',
            Platforms: 'Mac, Windows, Linux, web',
            License: 'AGPL-3.0',
            'Choose it when': 'your notes and documents matter most',
          },
          {
            App: '[Odysseus](/power-local-llm/odysseus-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'AGPL-3.0',
            'Choose it when': 'you want a chat and research workspace',
          },
        ],
        note: 'Check licence and platforms on each project page; none was compared hands-on.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Open Assistant free?',
            a: 'The website states no platform fee for personal non-commercial use; a cloud model is billed by its provider.',
          },
          {
            q: 'Is it open source?',
            a: 'The code is public under BUSL-1.1. The licence file says it converts to GPL-3.0 or later after a change date of four years.',
          },
          {
            q: 'How do I update it?',
            a: 'The project ships update.sh, which pulls the new image and replaces the container while keeping the mounted data.',
          },
          {
            q: 'Is there a hosted version?',
            a: 'The terms mention managed instances run by the maintainers or partners; no price was found.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Open Assistant is an ambitious, fast-moving single-container assistant with local model support. Treat access protection as your job, start with test accounts and read the licence before any work use.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Repository and README](https://github.com/open-assistant-org/open-assistant), checked 25 December 2026.',
          '[Releases](https://github.com/open-assistant-org/open-assistant/releases) — v1.8.2 dated 24 December 2026.',
          '[Session security notes](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — authentication statement.',
          '[LLM provider guide](https://docs.open-assistant.org/integrations/llm-providers/).',
          '[Privacy policy](https://open-assistant.org/privacy-policy) and [licence](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Leon AI](/power-local-llm/leon-ai-review) — a permissively licensed personal assistant framework.',
          '[Khoj](/power-local-llm/khoj-ai-second-brain-review) — a second brain for notes and documents.',
          '[Odysseus](/power-local-llm/odysseus-review) — a self-hosted AI workspace.',
          '[Local AI Directory](/directory) — more local AI apps.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Open Assistant Review: Self-Hosted Agent for Mail, Files',
      description: 'Open Assistant is a single-user, self-hosted agent that can act on your mail, calendar and files, running in one Docker container with local models.',
      url: 'https://www.promptquorum.com/power-local-llm/open-assistant-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Expert',
      audience: {
        '@type': 'Audience',
        audienceType: 'People evaluating a self-hosted assistant that acts on email, calendar and files',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Open Assistant',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosted AI assistant',
        },
        {
          '@type': 'Thing',
          name: 'Docker',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/open-assistant-review',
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
          name: 'Open Assistant Review',
          item: 'https://www.promptquorum.com/power-local-llm/open-assistant-review',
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
    title: 'Open Assistant im Check: Eigener Agent für Mail, Dateien',
    seoTitle: 'Open Assistant im Check: Eigener Agent für Mail, Dateien',
    intro: 'Open Assistant ist ein selbst gehosteter Assistent, der ein Sprachmodell mit E-Mail, Kalender, Dateien, Notizen und Messaging verbindet. Er läuft in einem Docker-Container; die neueste Version ist [v1.8.2 vom 24. Dezember 2026](https://github.com/open-assistant-org/open-assistant/releases). Grundlage sind Repository, Dokumentation und Website, geprüft am 25. Dezember 2026; PromptQuorum hat nichts installiert oder getestet.',
    metaDescription: 'Open Assistant ist ein selbst gehosteter Einzelnutzer-Agent für Ihre Mails, Ihren Kalender und Ihre Dateien, in Docker, mit lokalen Modellen.',
    twitterDescription: 'Open Assistant ist ein selbst gehosteter Einzelnutzer-Agent für Ihre Mails, Ihren Kalender und Ihre Dateien, in Docker, mit lokalen Modellen.',
    audience: 'Wer einen selbst gehosteten Assistenten für E-Mail, Kalender und Dateien möchte und wissen muss, wie man ihn absichert und was die Lizenz erlaubt.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Open Assistant Test',
    targetKeywords: [
      'open assistant test',
      'open assistant selbst hosten',
      'open-assistant github',
      'open assistant docker',
      'open assistant ollama',
      'open assistant lizenz',
    ],
    current_models_mentioned: [
      'Llama 3.1',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Assistant ist ein selbst gehosteter Agent für eine Person, der in Ihren E-Mails, Terminen und Dateien handeln kann.** **Laut eigener Dokumentation haben die Settings- und Browser-API keine Authentifizierung; er gehört hinter VPN, Reverse Proxy mit Anmeldung oder SSO.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft Open Assistant mit einem lokalen Modell?',
        answer: 'Ja. Die [Anbieter-Anleitung](https://docs.open-assistant.org/integrations/llm-providers/) beschreibt neben mehreren Cloud-Diensten auch Ollama und vLLM. Bei einem Cloud-Anbieter gehen Ihre Anfragen samt Inhalt an diesen Anbieter.',
        bullets: [
          'Ein Docker-Container mit Weboberfläche auf Port 8080.',
          'Der Hersteller nennt 10 eingebaute Agenten und über 165 Werkzeuge.',
          'Der Assistent lässt sich auch per WhatsApp und Slack ansprechen.',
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
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Open Assistant?',
        anchor: 'what-is-open-assistant',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen und lokale Modelle',
        anchor: 'how-it-works',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen geeignet und für wen nicht',
        anchor: 'who-should-use',
      },
      {
        label: 'Alternativen im Vergleich',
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
            text: 'Open Assistant ist ein selbst gehostetes Programm, mit dem ein Sprachmodell in E-Mail, Kalender, Dateien und Notizen lesen und handeln kann.',
          },
          {
            type: 'plain-terms',
            text: 'Sie betreiben es auf eigenem Rechner oder Server, verbinden Konten einzeln und geben Aufträge in normaler Sprache.',
          },
        ],
        items: [
          'Schutz: Setzen Sie eine eigene Anmeldung davor, bevor andere den Server erreichen.',
          'Lizenz: BUSL-1.1, kostenlos für private nichtkommerzielle, Forschungs- und Bildungszwecke; keine Open-Source-Lizenz im üblichen Sinn.',
          'Reifegrad: Die Paket-Metadaten stufen das Projekt als Alpha ein.',
          'Name: Nicht das LAION-Projekt Open-Assistant.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basis sind Repository, Dokumentation und Website, Stand 25. Dezember 2026. PromptQuorum hat Open Assistant nicht installiert, ausgeführt oder gemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Open Assistant installieren',
        content: '**Das Programm hält Zugänge zu Ihren Konten; klären Sie zuerst, wer es erreichen kann.**',
        items: [
          'Das Projekt hält fest, dass [Settings- und Browser-API keine eigene Authentifizierung haben](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md), und rät, den Server nicht offen ins Internet zu stellen. Die Compose-Datei veröffentlicht Port 8080.',
          'Das Installationsskript fragt nach OpenRouter, Anthropic, Groq, Mistral oder einem eigenen Endpunkt und verlangt immer einen API-Schlüssel, auch beim eigenen. Ollama und vLLM wählen Sie danach in den Einstellungen.',
          'Sprachnotizen werden über die [Whisper-API](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md) transkribiert; dafür braucht es einen OpenAI-Schlüssel oder einen kompatiblen Endpunkt.',
          'Die [WhatsApp-Brücke ist inoffiziell](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md); die Anleitung warnt, dass WhatsApp Konten bei Verstößen gegen die Bedingungen sperren kann.',
          'Kommerzielle Nutzung schließt die [Lizenzdatei](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE) aus; laut Website ist dafür eine gesonderte Vereinbarung nötig.',
        ],
      },
      overview: {
        id: 'what-is-open-assistant',
        title: 'Was ist Open Assistant?',
        content: [
          '**Ein Koordinator-Agent verteilt Ihre Anfrage an Spezialagenten für Recherche, Kommunikation, Schreiben, Dateien, Planung und Browsen.** Eigene Agenten, Werkzeugzuordnung per Drag-and-drop und entfernte MCP-Server sind möglich.',
          'Genannt werden unter anderem Gmail und Outlook, Google- und Outlook-Kalender, OneDrive und Nextcloud, Notion und OneNote, Microsoft To Do, WhatsApp und Slack, Brave Search und ein Playwright-Browser. Technik: Python, FastAPI, SQLite. Ein älteres, anderes Projekt von LAION heißt ebenfalls Open-Assistant; in dessen [Repository](https://github.com/LAION-AI/Open-Assistant) wurde zuletzt im August 2024 gepusht.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Sie brauchen Docker; angeboten werden Installationsskript, fertiges Image und Selbstbau.**',
        ],
        columns: [
          'Weg',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Weg: 'Skript (Linux, macOS)',
            'So erhalten Sie es': 'Ein Befehl aus der [README](https://github.com/open-assistant-org/open-assistant#-quick-start)',
          },
          {
            Weg: 'Docker-Image',
            'So erhalten Sie es': 'ghcr.io/open-assistant-org/open-assistant',
          },
          {
            Weg: 'Selbstbau',
            'So erhalten Sie es': 'git clone, dann docker-compose up',
          },
          {
            Weg: 'Website',
            'So erhalten Sie es': '[open-assistant.org](https://open-assistant.org)',
          },
          {
            Weg: 'Dokumentation',
            'So erhalten Sie es': '[docs.open-assistant.org](https://docs.open-assistant.org)',
          },
          {
            Weg: 'Datenschutz',
            'So erhalten Sie es': '[Datenschutzerklärung](https://open-assistant.org/privacy-policy)',
          },
          {
            Weg: 'Quellcode',
            'So erhalten Sie es': '[GitHub](https://github.com/open-assistant-org/open-assistant)',
          },
        ],
        note: 'Unter macOS bricht das Skript ohne Docker ab. Ein Terminal ist nötig, einen Desktop-Installer gibt es nicht. Windows erwähnt das Skript nicht.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Funktionen und lokale Modelle',
        content: [
          '**Die Funktionsliste stammt vom Hersteller; nichts davon wurde hier getestet.**',
        ],
        items: [
          '**Werkzeugkontrolle.** Jedes Werkzeug lässt sich einem Agenten zuweisen oder allen entziehen.',
          '**Geplante Aufgaben.** Einmalige und wiederkehrende Aufgaben laufen im Hintergrund; ein nächtlicher Job pflegt das Gedächtnis.',
          '**Artefakte.** Webseiten, Dashboards und Dokumente werden als HTML-Dateien gespeichert.',
          '**Lokale Modelle.** Die Anleitung nennt `http://localhost:11434/v1` für Ollama und `http://localhost:8000/v1` für vLLM. Aus einem Container heraus meint localhost meist den Container selbst; eventuell brauchen Sie die Adresse des Hosts.',
          '**Zusatzmodelle.** Bei Ollama oder vLLM werden getrennte Medien-, Worker- und Schreibmodelle ignoriert.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut [Datenschutzerklärung](https://open-assistant.org/privacy-policy) erhebt die Software selbst keine Daten und sendet keine Telemetrie an das Projekt.** Dort steht auch, dass Daten aus verbundenen Google-Diensten an den gewählten Modellanbieter gehen können.',
          'Zugangsdaten und Tokens werden laut README verschlüsselt gespeichert. Gespeicherte Browser-Logins sieht das Modell laut Dokumentation nie.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Das sind Angaben des Projekts, kein Prüfergebnis. Der README-Satz, Daten verließen den Rechner nie, beschreibt die Speicherung im Eigenbetrieb; Inhalte an Cloud-Modelle oder verbundene Dienste verlassen ihn.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet und für wen nicht',
        items: [
          '**Geeignet:** eine Person mit Docker-Erfahrung, die eine Anmeldung davorschalten kann.',
          '**Geeignet:** wer den Assistenten in E-Mail und Kalender handeln lassen will und zuerst mit begrenzten Konten testet.',
          '**Nicht:** Teams, denn laut README ist er für eine Person gebaut.',
          '**Nicht:** kommerzielle Nutzung ohne Zusatzvereinbarung.',
          '**Nicht:** wer eine Desktop-App zum Doppelklicken sucht.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Lizenz',
          'Wählen, wenn',
        ],
        rows: [
          {
            App: '[Leon AI](/de/power-local-llm/leon-ai-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'MIT',
            'Wählen, wenn': 'eine freizügige Lizenz zählt',
          },
          {
            App: '[Khoj](/de/power-local-llm/khoj-ai-second-brain-review)',
            Plattformen: 'Mac, Windows, Linux, Web',
            Lizenz: 'AGPL-3.0',
            'Wählen, wenn': 'Notizen und Dokumente zählen',
          },
          {
            App: '[Odysseus](/de/power-local-llm/odysseus-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'AGPL-3.0',
            'Wählen, wenn': 'Chat- und Recherche-Workspace',
          },
        ],
        note: 'Lizenz und Plattformen auf den Projektseiten prüfen; kein praktischer Vergleich.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Open Assistant kostenlos?',
            a: 'Die Website nennt für private nichtkommerzielle Nutzung keine Plattformgebühr; ein Cloud-Modell rechnet sein Anbieter ab.',
          },
          {
            q: 'Ist es Open Source?',
            a: 'Der Code ist unter BUSL-1.1 öffentlich. Laut Lizenzdatei wird daraus nach einer Frist von vier Jahren GPL-3.0 oder neuer.',
          },
          {
            q: 'Wie aktualisiere ich?',
            a: 'Das Skript update.sh zieht das neue Image und ersetzt den Container; die eingebundenen Daten bleiben.',
          },
          {
            q: 'Gibt es eine gehostete Version?',
            a: 'Die Nutzungsbedingungen erwähnen betreute Instanzen der Betreuer oder Partner; ein Preis wurde nicht gefunden.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Open Assistant ist ein ehrgeiziger, schnell weiterentwickelter Assistent in einem Container mit Unterstützung lokaler Modelle. Den Zugriffsschutz müssen Sie selbst übernehmen; testen Sie mit Testkonten und lesen Sie vor beruflicher Nutzung die Lizenz.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Repository und README](https://github.com/open-assistant-org/open-assistant), geprüft am 25. Dezember 2026.',
          '[Releases](https://github.com/open-assistant-org/open-assistant/releases) — v1.8.2 vom 24. Dezember 2026.',
          '[Hinweise zur Sitzungssicherheit](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — Aussage zur Authentifizierung.',
          '[Anleitung zu Modellanbietern](https://docs.open-assistant.org/integrations/llm-providers/).',
          '[Datenschutzerklärung](https://open-assistant.org/privacy-policy) und [Lizenz](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Leon AI](/de/power-local-llm/leon-ai-review) — Assistenten-Framework mit freizügiger Lizenz.',
          '[Khoj](/de/power-local-llm/khoj-ai-second-brain-review) — Zweites Gehirn für Notizen und Dokumente.',
          '[Odysseus](/de/power-local-llm/odysseus-review) — selbst gehosteter KI-Workspace.',
          '[Local AI Directory](/de/directory) — weitere Apps für lokale KI.',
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
    title: 'Open Assistant: agente autoalojado para correo y archivos',
    seoTitle: 'Open Assistant: agente autoalojado para correo y archivos',
    intro: 'Open Assistant es un asistente autoalojado que conecta un modelo de lenguaje con tu correo, calendario, archivos, notas y mensajería. Funciona en un contenedor Docker; la última versión es la [v1.8.2 del 24 de diciembre de 2026](https://github.com/open-assistant-org/open-assistant/releases). Esta reseña se basa en el repositorio, la documentación y la web, revisados el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Open Assistant es un agente autoalojado de un solo usuario que actúa sobre tu correo, calendario y archivos, en un contenedor Docker, con modelos locales.',
    twitterDescription: 'Open Assistant es un agente autoalojado de un solo usuario que actúa sobre tu correo, calendario y archivos, en un contenedor Docker, con modelos locales.',
    audience: 'Quien quiere un asistente autoalojado para correo, calendario y archivos y necesita saber cómo protegerlo, qué modelos son locales y qué permite la licencia.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Open Assistant reseña',
    targetKeywords: [
      'open assistant reseña',
      'open assistant autoalojado',
      'open-assistant github',
      'open assistant docker',
      'open assistant ollama',
      'open assistant licencia',
    ],
    current_models_mentioned: [
      'Llama 3.1',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Assistant es un agente autoalojado para una sola persona que puede actuar en tu correo, agenda y archivos.** **Su propia documentación dice que las API de ajustes y del navegador no tienen autenticación; debe quedar detrás de una VPN, un proxy inverso con acceso o SSO.**',
    quickAnswerTop: {
      es: {
        question: '¿Open Assistant funciona con un modelo local?',
        answer: 'Sí. La [guía de proveedores](https://docs.open-assistant.org/integrations/llm-providers/) incluye Ollama y vLLM además de varios servicios en la nube. Con un proveedor en la nube, tus peticiones y su contenido van a ese proveedor.',
        bullets: [
          'Un contenedor Docker con interfaz web en el puerto 8080.',
          'El creador anuncia 10 agentes integrados y más de 165 herramientas.',
          'También se le puede escribir por WhatsApp y Slack.',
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
        label: '¿Qué es Open Assistant?',
        anchor: 'what-is-open-assistant',
      },
      {
        label: 'Dónde conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones y modelos locales',
        anchor: 'how-it-works',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién sí y para quién no',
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
            text: 'Open Assistant es un programa autoalojado que permite a un modelo de lenguaje leer y actuar en tu correo, calendario, archivos y notas.',
          },
          {
            type: 'plain-terms',
            text: 'Lo ejecutas en tu equipo o servidor, conectas tus cuentas una a una y le pides cosas en lenguaje normal.',
          },
        ],
        items: [
          'Protección: añade tu propio control de acceso antes de que otros puedan llegar al servidor.',
          'Licencia: BUSL-1.1, gratis para uso personal no comercial, investigación y educación; no es una licencia de código abierto en sentido habitual.',
          'Madurez: los metadatos del paquete lo califican de alfa.',
          'Nombre: no es el proyecto Open-Assistant de LAION.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en repositorio, documentación y web a 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido Open Assistant.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Open Assistant',
        content: '**Este programa guarda acceso a tus cuentas: decide primero quién puede llegar a él.**',
        items: [
          'El proyecto indica que [las API de ajustes y del navegador no tienen autenticación propia](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) y pide no exponer el servidor a internet. El archivo Compose publica el puerto 8080.',
          'El instalador pregunta por OpenRouter, Anthropic, Groq, Mistral o un punto de acceso propio y exige una clave API en todos los casos, también en el propio. Ollama y vLLM se eligen después en Ajustes.',
          'La transcripción de notas de voz usa la [API de Whisper](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md), que requiere una clave de OpenAI u otro punto compatible.',
          'El [puente de WhatsApp no es oficial](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md); la guía avisa de que WhatsApp puede bloquear cuentas que incumplan sus condiciones.',
          'El uso comercial queda excluido por el [archivo de licencia](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE); según la web, requiere un acuerdo aparte.',
        ],
      },
      overview: {
        id: 'what-is-open-assistant',
        title: '¿Qué es Open Assistant?',
        content: [
          '**Un agente coordinador reparte tu petición entre agentes especialistas de investigación, comunicación, redacción, archivos, planificación y navegación.** Puedes crear agentes, mover herramientas arrastrando y añadir servidores MCP remotos.',
          'Entre las integraciones figuran Gmail y Outlook, los calendarios de Google y Outlook, OneDrive y Nextcloud, Notion y OneNote, Microsoft To Do, WhatsApp y Slack, Brave Search y un navegador Playwright. Usa Python, FastAPI y SQLite. Existe un proyecto anterior y distinto de LAION con el mismo nombre; su [repositorio](https://github.com/LAION-AI/Open-Assistant) recibió su último envío en agosto de 2024.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Dónde conseguirlo',
        content: [
          '**Necesitas Docker; hay script de instalación, imagen lista y compilación desde el código.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Script (Linux, macOS)',
            'Cómo obtenerlo': 'Un comando del [README](https://github.com/open-assistant-org/open-assistant#-quick-start)',
          },
          {
            'Opción': 'Imagen Docker',
            'Cómo obtenerlo': 'ghcr.io/open-assistant-org/open-assistant',
          },
          {
            'Opción': 'Desde el código',
            'Cómo obtenerlo': 'git clone y docker-compose up',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[open-assistant.org](https://open-assistant.org)',
          },
          {
            'Opción': 'Documentación',
            'Cómo obtenerlo': '[docs.open-assistant.org](https://docs.open-assistant.org)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[Política de privacidad](https://open-assistant.org/privacy-policy)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[GitHub](https://github.com/open-assistant-org/open-assistant)',
          },
        ],
        note: 'En macOS el script se detiene si falta Docker. Requiere terminal y no hay instalador de escritorio. El script no menciona Windows.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Funciones y modelos locales',
        content: [
          '**La lista de funciones es del creador; aquí no se ha probado ninguna.**',
        ],
        items: [
          '**Control de herramientas.** Cada herramienta se asigna a un agente o se retira de todos.',
          '**Tareas programadas.** Tareas puntuales y periódicas en segundo plano; un proceso nocturno mantiene la memoria.',
          '**Artefactos.** Páginas, paneles y documentos se guardan como archivos HTML.',
          '**Modelos locales.** La guía da `http://localhost:11434/v1` para Ollama y `http://localhost:8000/v1` para vLLM. Desde un contenedor, localhost suele ser el propio contenedor; quizá necesites la dirección del anfitrión.',
          '**Modelos auxiliares.** Con Ollama o vLLM se ignoran los modelos separados de medios, tareas y redacción.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**La [política de privacidad](https://open-assistant.org/privacy-policy) dice que el programa no recoge datos ni envía telemetría al proyecto.** También señala que los datos de servicios de Google conectados pueden enviarse al proveedor de modelo que elijas.',
          'Según el README, credenciales y tokens se guardan cifrados. Según la documentación, los inicios de sesión guardados del navegador nunca se muestran al modelo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Son declaraciones del proyecto, no una auditoría. La frase del README de que tus datos nunca salen de tu equipo describe el almacenamiento propio; lo que envías a un modelo en la nube o a un servicio conectado sí sale.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Para quién sí y para quién no',
        items: [
          '**Sí:** una persona con soltura en Docker que pueda poner un acceso delante.',
          '**Sí:** quien quiera que actúe en correo y agenda y pruebe antes con cuentas limitadas.',
          '**No:** equipos, porque el README lo describe para un solo usuario.',
          '**No:** uso comercial sin acuerdo aparte.',
          '**No:** quien busque una app de escritorio de doble clic.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licencia',
          'Elígela si',
        ],
        rows: [
          {
            App: '[Leon AI](/es/power-local-llm/leon-ai-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'MIT',
            'Elígela si': 'quieres licencia permisiva',
          },
          {
            App: '[Khoj](/es/power-local-llm/khoj-ai-second-brain-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            Licencia: 'AGPL-3.0',
            'Elígela si': 'priman notas y documentos',
          },
          {
            App: '[Odysseus](/es/power-local-llm/odysseus-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'AGPL-3.0',
            'Elígela si': 'buscas chat e investigación',
          },
        ],
        note: 'Comprueba licencia y plataformas en cada proyecto; no hubo comparación práctica.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Open Assistant es gratis?',
            a: 'La web indica que no hay cuota de plataforma para uso personal no comercial; un modelo en la nube lo factura su proveedor.',
          },
          {
            q: '¿Es de código abierto?',
            a: 'El código es público bajo BUSL-1.1. La licencia dice que pasa a GPL-3.0 o posterior tras un plazo de cuatro años.',
          },
          {
            q: '¿Cómo se actualiza?',
            a: 'Con update.sh, que descarga la imagen nueva y sustituye el contenedor conservando los datos montados.',
          },
          {
            q: '¿Hay versión alojada?',
            a: 'Las condiciones mencionan instancias gestionadas por los responsables o socios; no se encontró precio.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Open Assistant es un asistente ambicioso, de desarrollo rápido, en un solo contenedor y compatible con modelos locales. La protección del acceso corre de tu cuenta: empieza con cuentas de prueba y lee la licencia antes de usarlo en el trabajo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio y README](https://github.com/open-assistant-org/open-assistant), revisado el 25 de diciembre de 2026.',
          '[Versiones](https://github.com/open-assistant-org/open-assistant/releases) — v1.8.2 del 24 de diciembre de 2026.',
          '[Notas de seguridad de sesiones](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — declaración sobre autenticación.',
          '[Guía de proveedores de modelos](https://docs.open-assistant.org/integrations/llm-providers/).',
          '[Política de privacidad](https://open-assistant.org/privacy-policy) y [licencia](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Leon AI](/es/power-local-llm/leon-ai-review) — marco de asistente con licencia permisiva.',
          '[Khoj](/es/power-local-llm/khoj-ai-second-brain-review) — segundo cerebro para notas y documentos.',
          '[Odysseus](/es/power-local-llm/odysseus-review) — espacio de IA autoalojado.',
          '[Local AI Directory](/es/directory) — más apps de IA local.',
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
    title: 'Open Assistant : agent auto-hébergé pour mails et fichiers',
    seoTitle: 'Open Assistant : agent auto-hébergé pour mails et fichiers',
    intro: 'Open Assistant est un assistant auto-hébergé qui relie un modèle de langage à vos e-mails, agenda, fichiers, notes et messageries. Il tourne dans un conteneur Docker ; la dernière version est la [v1.8.2 du 24 décembre 2026](https://github.com/open-assistant-org/open-assistant/releases). Cet avis repose sur le dépôt, la documentation et le site, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Open Assistant est un agent auto-hébergé mono-utilisateur qui agit sur vos mails, agenda et fichiers, dans un seul conteneur Docker, avec modèles locaux.',
    twitterDescription: 'Open Assistant est un agent auto-hébergé mono-utilisateur qui agit sur vos mails, agenda et fichiers, dans un seul conteneur Docker, avec modèles locaux.',
    audience: 'Ceux qui veulent un assistant auto-hébergé pour e-mails, agenda et fichiers et doivent savoir comment le protéger et ce que permet la licence.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Open Assistant avis',
    targetKeywords: [
      'open assistant avis',
      'open assistant auto-hébergé',
      'open-assistant github',
      'open assistant docker',
      'open assistant ollama',
      'open assistant licence',
    ],
    current_models_mentioned: [
      'Llama 3.1',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Assistant est un agent auto-hébergé pour un seul utilisateur, capable d’agir sur vos e-mails, rendez-vous et fichiers.** **Sa documentation indique que les API de réglages et de navigateur n’ont aucune authentification : placez-le derrière un VPN, un reverse proxy avec connexion ou un SSO.**',
    quickAnswerTop: {
      fr: {
        question: 'Open Assistant fonctionne-t-il avec un modèle local ?',
        answer: 'Oui. Le [guide des fournisseurs](https://docs.open-assistant.org/integrations/llm-providers/) couvre Ollama et vLLM en plus de plusieurs services cloud. Avec un fournisseur cloud, vos requêtes et leur contenu lui sont transmis.',
        bullets: [
          'Un conteneur Docker avec interface web sur le port 8080.',
          'L’éditeur annonce 10 agents intégrés et plus de 165 outils.',
          'On peut aussi lui écrire par WhatsApp et Slack.',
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
        label: 'Qu’est-ce qu’Open Assistant ?',
        anchor: 'what-is-open-assistant',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions et modèles locaux',
        anchor: 'how-it-works',
      },
      {
        label: 'Flux de données et confidentialité',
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
            text: 'Open Assistant est un programme auto-hébergé qui laisse un modèle de langage lire et agir dans vos e-mails, votre agenda, vos fichiers et vos notes.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’exécutez sur votre machine ou serveur, connectez vos comptes un par un et lui demandez en langage courant.',
          },
        ],
        items: [
          'Protection : ajoutez votre propre contrôle d’accès avant que d’autres puissent atteindre le serveur.',
          'Licence : BUSL-1.1, gratuit pour un usage personnel non commercial, la recherche et l’enseignement ; ce n’est pas une licence open source au sens habituel.',
          'Maturité : les métadonnées du paquet le classent en alpha.',
          'Nom : ce n’est pas le projet Open-Assistant de LAION.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le dépôt, la documentation et le site au 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré Open Assistant.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Open Assistant',
        content: '**Ce programme détient l’accès à vos comptes : décidez d’abord qui peut l’atteindre.**',
        items: [
          'Le projet précise que [les API de réglages et de navigateur n’ont pas d’authentification propre](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) et demande de ne pas exposer le serveur à internet. Le fichier Compose publie le port 8080.',
          'Le script d’installation propose OpenRouter, Anthropic, Groq, Mistral ou un point d’accès personnalisé et exige une clé API dans tous les cas, y compris personnalisé. Ollama et vLLM se choisissent ensuite dans les réglages.',
          'La transcription des messages vocaux passe par l’[API Whisper](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md), qui demande une clé OpenAI ou un autre point compatible.',
          'La [passerelle WhatsApp est non officielle](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md) ; le guide avertit que WhatsApp peut bloquer des comptes qui enfreignent ses conditions.',
          'L’usage commercial est exclu par le [fichier de licence](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE) ; le site indique qu’il faut un accord séparé.',
        ],
      },
      overview: {
        id: 'what-is-open-assistant',
        title: 'Qu’est-ce qu’Open Assistant ?',
        content: [
          '**Un agent coordinateur confie votre demande à des agents spécialisés : recherche, communication, rédaction, fichiers, planification et navigation.** Vous pouvez créer des agents, déplacer les outils par glisser-déposer et ajouter des serveurs MCP distants.',
          'Les intégrations citées : Gmail et Outlook, agendas Google et Outlook, OneDrive et Nextcloud, Notion et OneNote, Microsoft To Do, WhatsApp et Slack, Brave Search et un navigateur Playwright. Le tout en Python, FastAPI et SQLite. Un projet plus ancien et distinct de LAION porte le même nom ; son [dépôt](https://github.com/LAION-AI/Open-Assistant) a reçu son dernier envoi en août 2024.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Docker est nécessaire ; il existe un script, une image prête et une compilation depuis les sources.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Script (Linux, macOS)',
            'Comment l’obtenir': 'Une commande du [README](https://github.com/open-assistant-org/open-assistant#-quick-start)',
          },
          {
            Option: 'Image Docker',
            'Comment l’obtenir': 'ghcr.io/open-assistant-org/open-assistant',
          },
          {
            Option: 'Depuis les sources',
            'Comment l’obtenir': 'git clone puis docker-compose up',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[open-assistant.org](https://open-assistant.org)',
          },
          {
            Option: 'Documentation',
            'Comment l’obtenir': '[docs.open-assistant.org](https://docs.open-assistant.org)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[Politique de confidentialité](https://open-assistant.org/privacy-policy)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/open-assistant-org/open-assistant)',
          },
        ],
        note: 'Sous macOS, le script s’arrête sans Docker. Un terminal est requis, sans installateur de bureau. Le script ne mentionne pas Windows.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Fonctions et modèles locaux',
        content: [
          '**La liste des fonctions vient de l’éditeur ; aucune n’a été testée ici.**',
        ],
        items: [
          '**Contrôle des outils.** Chaque outil s’attribue à un agent ou se retire de tous.',
          '**Tâches planifiées.** Tâches ponctuelles et récurrentes en arrière-plan ; un traitement nocturne entretient la mémoire.',
          '**Artefacts.** Pages, tableaux de bord et documents enregistrés en fichiers HTML.',
          '**Modèles locaux.** Le guide donne `http://localhost:11434/v1` pour Ollama et `http://localhost:8000/v1` pour vLLM. Depuis un conteneur, localhost désigne généralement le conteneur ; il faut parfois l’adresse de l’hôte.',
          '**Modèles annexes.** Avec Ollama ou vLLM, les modèles séparés pour médias, tâches et rédaction sont ignorés.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La [politique de confidentialité](https://open-assistant.org/privacy-policy) indique que le logiciel ne collecte pas de données et n’envoie aucune télémétrie au projet.** Elle précise que les données des services Google connectés peuvent être envoyées au fournisseur de modèle choisi.',
          'Selon le README, identifiants et jetons sont chiffrés au repos. Selon la documentation, les connexions enregistrées du navigateur ne sont jamais montrées au modèle.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ce sont des déclarations du projet, pas un audit. La phrase du README selon laquelle vos données ne quittent jamais votre machine décrit le stockage auto-hébergé ; ce que vous envoyez à un modèle cloud ou à un service connecté en sort.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui non',
        items: [
          '**Oui :** une personne à l’aise avec Docker, capable de placer une connexion devant.',
          '**Oui :** ceux qui veulent le laisser agir sur e-mails et agenda après un essai avec des comptes limités.',
          '**Non :** les équipes, le README le décrivant pour un seul utilisateur.',
          '**Non :** un usage commercial sans accord séparé.',
          '**Non :** ceux qui cherchent une application de bureau en un double-clic.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'App',
          'Plateformes',
          'Licence',
          'À choisir si',
        ],
        rows: [
          {
            App: '[Leon AI](/fr/power-local-llm/leon-ai-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'MIT',
            'À choisir si': 'licence permissive voulue',
          },
          {
            App: '[Khoj](/fr/power-local-llm/khoj-ai-second-brain-review)',
            Plateformes: 'Mac, Windows, Linux, web',
            Licence: 'AGPL-3.0',
            'À choisir si': 'notes et documents d’abord',
          },
          {
            App: '[Odysseus](/fr/power-local-llm/odysseus-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'AGPL-3.0',
            'À choisir si': 'espace de chat et recherche',
          },
        ],
        note: 'Vérifiez licence et plateformes sur chaque projet ; aucune comparaison pratique.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Open Assistant est-il gratuit ?',
            a: 'Le site annonce zéro frais de plateforme en usage personnel non commercial ; un modèle cloud est facturé par son fournisseur.',
          },
          {
            q: 'Est-il open source ?',
            a: 'Le code est public sous BUSL-1.1. La licence prévoit un passage à GPL-3.0 ou ultérieure après un délai de quatre ans.',
          },
          {
            q: 'Comment le mettre à jour ?',
            a: 'Avec update.sh, qui récupère la nouvelle image et remplace le conteneur en gardant les données montées.',
          },
          {
            q: 'Existe-t-il une version hébergée ?',
            a: 'Les conditions évoquent des instances gérées par les mainteneurs ou des partenaires ; aucun prix trouvé.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Open Assistant est un assistant ambitieux, au développement rapide, en un seul conteneur et compatible avec des modèles locaux. La protection de l’accès vous revient : commencez avec des comptes de test et lisez la licence avant tout usage professionnel.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt et README](https://github.com/open-assistant-org/open-assistant), consultés le 25 décembre 2026.',
          '[Versions](https://github.com/open-assistant-org/open-assistant/releases) — v1.8.2 du 24 décembre 2026.',
          '[Notes de sécurité des sessions](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — déclaration sur l’authentification.',
          '[Guide des fournisseurs de modèles](https://docs.open-assistant.org/integrations/llm-providers/).',
          '[Politique de confidentialité](https://open-assistant.org/privacy-policy) et [licence](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Leon AI](/fr/power-local-llm/leon-ai-review) — framework d’assistant sous licence permissive.',
          '[Khoj](/fr/power-local-llm/khoj-ai-second-brain-review) — second cerveau pour notes et documents.',
          '[Odysseus](/fr/power-local-llm/odysseus-review) — espace d’IA auto-hébergé.',
          '[Local AI Directory](/fr/directory) — d’autres applications d’IA locale.',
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
    title: 'Open Assistant: agente auto-hospedado, e-mail e arquivos',
    seoTitle: 'Open Assistant: agente auto-hospedado, e-mail e arquivos',
    intro: 'O Open Assistant é um assistente auto-hospedado que liga um modelo de linguagem ao seu e-mail, agenda, arquivos, notas e mensagens. Roda em um contêiner Docker; a versão mais recente é a [v1.8.2 de 24 de dezembro de 2026](https://github.com/open-assistant-org/open-assistant/releases). Esta análise se baseia no repositório, na documentação e no site, consultados em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'Open Assistant é um agente auto-hospedado de usuário único que age sobre seu e-mail, agenda e arquivos, em um único contêiner Docker, com modelos locais.',
    twitterDescription: 'Open Assistant é um agente auto-hospedado de usuário único que age sobre seu e-mail, agenda e arquivos, em um único contêiner Docker, com modelos locais.',
    audience: 'Quem quer um assistente auto-hospedado para e-mail, agenda e arquivos e precisa saber como protegê-lo e o que a licença permite.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Open Assistant análise',
    targetKeywords: [
      'open assistant análise',
      'open assistant auto-hospedado',
      'open-assistant github',
      'open assistant docker',
      'open assistant ollama',
      'open assistant licença',
    ],
    current_models_mentioned: [
      'Llama 3.1',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Open Assistant é um agente auto-hospedado para uma pessoa que pode agir no seu e-mail, agenda e arquivos.** **A própria documentação diz que as APIs de ajustes e de navegador não têm autenticação; deixe-o atrás de uma VPN, de um proxy reverso com login ou de SSO.**',
    quickAnswerTop: {
      pt: {
        question: 'O Open Assistant funciona com um modelo local?',
        answer: 'Sim. O [guia de provedores](https://docs.open-assistant.org/integrations/llm-providers/) inclui Ollama e vLLM, além de vários serviços em nuvem. Com um provedor em nuvem, seus pedidos e o conteúdo vão para ele.',
        bullets: [
          'Um contêiner Docker com interface web na porta 8080.',
          'O criador informa 10 agentes internos e mais de 165 ferramentas.',
          'Também dá para conversar por WhatsApp e Slack.',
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
        label: 'O que é o Open Assistant?',
        anchor: 'what-is-open-assistant',
      },
      {
        label: 'Onde obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos e modelos locais',
        anchor: 'how-it-works',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve e para quem não',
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
            text: 'O Open Assistant é um programa auto-hospedado que permite a um modelo de linguagem ler e agir no seu e-mail, agenda, arquivos e notas.',
          },
          {
            type: 'plain-terms',
            text: 'Você o executa no seu computador ou servidor, conecta as contas uma a uma e pede em linguagem comum.',
          },
        ],
        items: [
          'Proteção: adicione seu próprio login antes que outras pessoas alcancem o servidor.',
          'Licença: BUSL-1.1, grátis para uso pessoal não comercial, pesquisa e ensino; não é uma licença de código aberto no sentido usual.',
          'Maturidade: os metadados do pacote o classificam como alfa.',
          'Nome: não é o projeto Open-Assistant da LAION.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no repositório, na documentação e no site em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o Open Assistant.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Open Assistant',
        content: '**Este programa guarda acesso às suas contas: decida primeiro quem pode alcançá-lo.**',
        items: [
          'O projeto informa que [as APIs de ajustes e de navegador não têm autenticação própria](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) e pede para não expor o servidor à internet. O arquivo Compose publica a porta 8080.',
          'O instalador pergunta por OpenRouter, Anthropic, Groq, Mistral ou um endpoint próprio e exige uma chave de API em todos os casos, inclusive no próprio. Ollama e vLLM são escolhidos depois nos Ajustes.',
          'A transcrição de áudios usa a [API Whisper](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md), que pede uma chave da OpenAI ou outro endpoint compatível.',
          'A [ponte do WhatsApp não é oficial](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md); o guia avisa que o WhatsApp pode bloquear contas que violem os termos.',
          'O uso comercial é vetado pelo [arquivo de licença](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE); segundo o site, exige acordo à parte.',
        ],
      },
      overview: {
        id: 'what-is-open-assistant',
        title: 'O que é o Open Assistant?',
        content: [
          '**Um agente coordenador distribui seu pedido entre agentes especialistas em pesquisa, comunicação, redação, arquivos, planejamento e navegação.** Dá para criar agentes, mover ferramentas arrastando e adicionar servidores MCP remotos.',
          'As integrações citadas incluem Gmail e Outlook, agendas do Google e do Outlook, OneDrive e Nextcloud, Notion e OneNote, Microsoft To Do, WhatsApp e Slack, Brave Search e um navegador Playwright. É feito em Python, FastAPI e SQLite. Há um projeto mais antigo e diferente da LAION com o mesmo nome; o [repositório](https://github.com/LAION-AI/Open-Assistant) dele recebeu o último envio em agosto de 2024.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Onde obter',
        content: [
          '**Você precisa de Docker; há script de instalação, imagem pronta e compilação do código.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Script (Linux, macOS)',
            'Como obter': 'Um comando do [README](https://github.com/open-assistant-org/open-assistant#-quick-start)',
          },
          {
            'Opção': 'Imagem Docker',
            'Como obter': 'ghcr.io/open-assistant-org/open-assistant',
          },
          {
            'Opção': 'Do código-fonte',
            'Como obter': 'git clone e docker-compose up',
          },
          {
            'Opção': 'Site',
            'Como obter': '[open-assistant.org](https://open-assistant.org)',
          },
          {
            'Opção': 'Documentação',
            'Como obter': '[docs.open-assistant.org](https://docs.open-assistant.org)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[Política de privacidade](https://open-assistant.org/privacy-policy)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/open-assistant-org/open-assistant)',
          },
        ],
        note: 'No macOS o script para se não houver Docker. É preciso usar o terminal e não há instalador de desktop. O script não cita o Windows.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Recursos e modelos locais',
        content: [
          '**A lista de recursos vem do criador; nenhum foi testado aqui.**',
        ],
        items: [
          '**Controle de ferramentas.** Cada ferramenta é atribuída a um agente ou retirada de todos.',
          '**Tarefas agendadas.** Tarefas únicas e recorrentes em segundo plano; uma rotina noturna cuida da memória.',
          '**Artefatos.** Páginas, painéis e documentos ficam salvos como arquivos HTML.',
          '**Modelos locais.** O guia indica `http://localhost:11434/v1` para o Ollama e `http://localhost:8000/v1` para o vLLM. De dentro de um contêiner, localhost costuma ser o próprio contêiner; talvez seja preciso o endereço do host.',
          '**Modelos auxiliares.** Com Ollama ou vLLM, os modelos separados de mídia, tarefas e redação são ignorados.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**A [política de privacidade](https://open-assistant.org/privacy-policy) diz que o software não coleta dados nem envia telemetria ao projeto.** Diz também que dados de serviços Google conectados podem ir ao provedor de modelo escolhido.',
          'Segundo o README, credenciais e tokens são criptografados em repouso. Segundo a documentação, os logins de navegador salvos nunca são mostrados ao modelo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'São declarações do projeto, não auditoria. A frase do README de que seus dados nunca saem da sua máquina descreve o armazenamento próprio; o que você envia a um modelo em nuvem ou a um serviço conectado sai dela.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não',
        items: [
          '**Serve:** uma pessoa à vontade com Docker que consiga colocar um login na frente.',
          '**Serve:** quem quer que ele aja em e-mail e agenda e testa antes com contas limitadas.',
          '**Não:** equipes, pois o README o descreve como de usuário único.',
          '**Não:** uso comercial sem acordo à parte.',
          '**Não:** quem procura um app de desktop de dois cliques.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licença',
          'Escolha se',
        ],
        rows: [
          {
            App: '[Leon AI](/pt/power-local-llm/leon-ai-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licença': 'MIT',
            'Escolha se': 'quer licença permissiva',
          },
          {
            App: '[Khoj](/pt/power-local-llm/khoj-ai-second-brain-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Licença': 'AGPL-3.0',
            'Escolha se': 'notas e documentos pesam',
          },
          {
            App: '[Odysseus](/pt/power-local-llm/odysseus-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licença': 'AGPL-3.0',
            'Escolha se': 'quer chat e pesquisa',
          },
        ],
        note: 'Confira licença e plataformas em cada projeto; não houve comparação prática.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Open Assistant é grátis?',
            a: 'O site informa zero taxa de plataforma no uso pessoal não comercial; um modelo em nuvem é cobrado pelo provedor.',
          },
          {
            q: 'É código aberto?',
            a: 'O código é público sob BUSL-1.1. A licença diz que passa a GPL-3.0 ou posterior após quatro anos.',
          },
          {
            q: 'Como atualizar?',
            a: 'Com update.sh, que baixa a nova imagem e troca o contêiner mantendo os dados montados.',
          },
          {
            q: 'Existe versão hospedada?',
            a: 'Os termos citam instâncias gerenciadas pelos mantenedores ou parceiros; não achamos preço.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Open Assistant é um assistente ambicioso, de desenvolvimento rápido, em um único contêiner e compatível com modelos locais. Proteger o acesso é tarefa sua: comece com contas de teste e leia a licença antes de usar no trabalho.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório e README](https://github.com/open-assistant-org/open-assistant), consultados em 25 de dezembro de 2026.',
          '[Versões](https://github.com/open-assistant-org/open-assistant/releases) — v1.8.2 de 24 de dezembro de 2026.',
          '[Notas de segurança de sessões](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — declaração sobre autenticação.',
          '[Guia de provedores de modelos](https://docs.open-assistant.org/integrations/llm-providers/).',
          '[Política de privacidade](https://open-assistant.org/privacy-policy) e [licença](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Leon AI](/pt/power-local-llm/leon-ai-review) — framework de assistente com licença permissiva.',
          '[Khoj](/pt/power-local-llm/khoj-ai-second-brain-review) — segundo cérebro para notas e documentos.',
          '[Odysseus](/pt/power-local-llm/odysseus-review) — workspace de IA auto-hospedado.',
          '[Local AI Directory](/pt/directory) — mais apps de IA local.',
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
    title: 'Open Assistant：メールとファイルの自前AI',
    seoTitle: 'Open Assistant：メールとファイルの自前AI',
    intro: 'Open Assistantは、言語モデルをメール、カレンダー、ファイル、ノート、メッセージにつなぐセルフホスト型アシスタントです。Dockerコンテナ1つで動き、最新版は[2026年12月24日公開のv1.8.2](https://github.com/open-assistant-org/open-assistant/releases)です。本記事は2026年12月25日に確認したリポジトリ、ドキュメント、公式サイトに基づきます。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Open Assistantは、メール、カレンダー、ファイルを扱える1ユーザー向けの自前運用エージェントで、1つのDockerコンテナで動き、ローカルモデルも使えます。',
    twitterDescription: 'Open Assistantは、メール、カレンダー、ファイルを扱える1ユーザー向けの自前運用エージェントで、1つのDockerコンテナで動き、ローカルモデルも使えます。',
    audience: 'メールや予定、ファイルを扱うセルフホスト型アシスタントを検討し、保護方法とライセンスを知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Open Assistant レビュー',
    targetKeywords: [
      'open assistant レビュー',
      'open assistant セルフホスト',
      'open-assistant github',
      'open assistant docker',
      'open assistant ollama',
      'open assistant ライセンス',
    ],
    current_models_mentioned: [
      'Llama 3.1',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Assistantは、メール、予定、ファイルを操作できる1人用のセルフホスト型エージェントです。** **公式ドキュメントは、設定APIとブラウザーAPIに認証がないと明記しています。VPN、認証付きリバースプロキシ、SSOの内側に置いてください。**',
    quickAnswerTop: {
      ja: {
        question: 'Open Assistantはローカルモデルで動きますか？',
        answer: 'はい。[プロバイダーガイド](https://docs.open-assistant.org/integrations/llm-providers/)には複数のクラウドサービスに加え、OllamaとvLLMが載っています。クラウドを使う場合、依頼とその内容は事業者に送られます。',
        bullets: [
          'ポート8080のWeb画面を持つDockerコンテナ1つ。',
          '開発側は内蔵エージェント10種と165超のツールを掲げています。',
          'WhatsAppやSlackからも話しかけられます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる答え',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Open Assistantとは',
        anchor: 'what-is-open-assistant',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '機能とローカルモデル',
        anchor: 'how-it-works',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人、向かない人',
        anchor: 'who-should-use',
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
            text: 'Open Assistantは、言語モデルがメール、カレンダー、ファイル、ノートを読み取り操作できるようにするセルフホスト型ソフトです。',
          },
          {
            type: 'plain-terms',
            text: '自分のPCかサーバーで動かし、アカウントを1つずつ接続して、普段の言葉で依頼します。',
          },
        ],
        items: [
          '保護：他人が届く場所に置く前に、自分で認証の層を追加してください。',
          'ライセンス：BUSL-1.1。個人の非商用、研究、教育は無料で、一般的な意味のオープンソースではありません。',
          '成熟度：パッケージ情報ではアルファ版の扱いです。',
          '名称：LAIONのOpen-Assistantとは別物です。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日時点のリポジトリ、ドキュメント、サイトに基づきます。PromptQuorumはOpen Assistantを導入、実行、計測していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前に確認すること',
        content: '**このソフトはアカウントへの権限を持ちます。まず誰がアクセスできるかを決めてください。**',
        items: [
          '開発側は[設定APIとブラウザーAPIに独自の認証がない](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md)と明記し、インターネットに公開しないよう求めています。Composeファイルはポート8080を公開します。',
          'インストールスクリプトはOpenRouter、Anthropic、Groq、Mistral、独自エンドポイントから選ばせ、独自の場合でもAPIキーを必須にします。OllamaとvLLMは導入後に設定画面で選びます。',
          '音声メモの文字起こしは[Whisper API](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md)を使い、OpenAIキーか互換エンドポイントが必要です。',
          '[WhatsApp連携は非公式](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md)です。規約違反でアカウントが停止される可能性があるとガイドが警告しています。',
          '商用利用は[ライセンス](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)で認められていません。サイトによると別契約が必要です。',
        ],
      },
      overview: {
        id: 'what-is-open-assistant',
        title: 'Open Assistantとは',
        content: [
          '**コーディネーターが依頼を、調査、連絡、執筆、ファイル、計画、ブラウジングの専門エージェントに振り分けます。** 独自エージェントの作成、ドラッグ操作でのツール割り当て、リモートMCPサーバーの追加ができます。',
          '連携先はGmailとOutlook、GoogleとOutlookの予定表、OneDriveとNextcloud、NotionとOneNote、Microsoft To Do、WhatsAppとSlack、Brave Search、Playwrightブラウザーなどです。Python、FastAPI、SQLiteで作られています。LAIONの同名プロジェクトは別物で、その[リポジトリ](https://github.com/LAION-AI/Open-Assistant)の最終プッシュは2024年8月です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Dockerが必要です。スクリプト、配布イメージ、ソースからの構築が選べます。**',
        ],
        columns: [
          '方法',
          '入手手順',
        ],
        rows: [
          {
            '方法': 'スクリプト(Linux/macOS)',
            '入手手順': '[README](https://github.com/open-assistant-org/open-assistant#-quick-start)の1コマンド',
          },
          {
            '方法': 'Dockerイメージ',
            '入手手順': 'ghcr.io/open-assistant-org/open-assistant',
          },
          {
            '方法': 'ソースから構築',
            '入手手順': 'git clone後にdocker-compose up',
          },
          {
            '方法': '公式サイト',
            '入手手順': '[open-assistant.org](https://open-assistant.org)',
          },
          {
            '方法': 'ドキュメント',
            '入手手順': '[docs.open-assistant.org](https://docs.open-assistant.org)',
          },
          {
            '方法': 'プライバシー',
            '入手手順': '[プライバシーポリシー](https://open-assistant.org/privacy-policy)',
          },
          {
            '方法': 'ソースコード',
            '入手手順': '[GitHub](https://github.com/open-assistant-org/open-assistant)',
          },
        ],
        note: 'macOSではDockerがないとスクリプトが停止します。ターミナル操作が必要で、デスクトップ用インストーラーはありません。スクリプトにWindowsの記載はありません。',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '機能とローカルモデル',
        content: [
          '**機能一覧は開発側の説明で、当サイトでは検証していません。**',
        ],
        items: [
          '**ツール管理。** ツールごとにエージェントへの割り当てや解除ができます。',
          '**予約タスク。** 単発と定期の作業が裏で動き、夜間処理が記憶を整えます。',
          '**成果物。** Webページ、ダッシュボード、文書をHTMLとして保存します。',
          '**ローカルモデル。** Ollamaは`http://localhost:11434/v1`、vLLMは`http://localhost:8000/v1`が案内されています。コンテナ内のlocalhostは通常コンテナ自身を指すため、ホストのアドレスが必要な場合があります。',
          '**補助モデル。** OllamaやvLLMでは、メディア・作業・執筆用の別モデル設定は無視されます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**[プライバシーポリシー](https://open-assistant.org/privacy-policy)は、ソフト自体はデータを収集せず、プロジェクトへのテレメトリもないとしています。** 一方、接続したGoogleサービスのデータは選んだモデル事業者へ送られる場合があると記しています。',
          'READMEによると認証情報とトークンは暗号化して保存されます。ドキュメントによると、保存したブラウザーのログイン情報はモデルに表示されません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これはプロジェクト側の説明で、監査結果ではありません。READMEの「データは端末から出ない」という表現は自前運用の保存先を指します。クラウドモデルや接続サービスに送る内容は端末の外に出ます。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '向いている人、向かない人',
        items: [
          '**向く：** Dockerに慣れていて、手前に認証を置ける個人。',
          '**向く：** 権限を絞ったアカウントで試してから、メールや予定を任せたい人。',
          '**向かない：** READMEが1人用と説明しているため、チーム利用。',
          '**向かない：** 別契約のない商用利用。',
          '**向かない：** ダブルクリックで使うデスクトップアプリを求める人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替',
        columns: [
          'アプリ',
          '対応環境',
          'ライセンス',
          '選ぶ場面',
        ],
        rows: [
          {
            'アプリ': '[Leon AI](/ja/power-local-llm/leon-ai-review)',
            '対応環境': 'Mac・Windows・Linux',
            'ライセンス': 'MIT',
            '選ぶ場面': '緩いライセンスが必要',
          },
          {
            'アプリ': '[Khoj](/ja/power-local-llm/khoj-ai-second-brain-review)',
            '対応環境': 'Mac・Windows・Linux・Web',
            'ライセンス': 'AGPL-3.0',
            '選ぶ場面': 'ノートと文書が中心',
          },
          {
            'アプリ': '[Odysseus](/ja/power-local-llm/odysseus-review)',
            '対応環境': 'Mac・Windows・Linux',
            'ライセンス': 'AGPL-3.0',
            '選ぶ場面': 'チャットと調査の場が必要',
          },
        ],
        note: 'ライセンスと対応環境は各プロジェクトで確認してください。実機比較はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Open Assistantは無料ですか？',
            a: 'サイトは個人の非商用利用にプラットフォーム料金はないとしています。クラウドモデルは事業者の請求です。',
          },
          {
            q: 'オープンソースですか？',
            a: 'コードはBUSL-1.1で公開されています。ライセンスは4年の期限後にGPL-3.0以降へ移ると定めています。',
          },
          {
            q: '更新方法は？',
            a: 'update.shが新しいイメージを取得してコンテナを入れ替え、マウントしたデータは残ります。',
          },
          {
            q: 'ホスティング版はありますか？',
            a: '利用規約は運営者や提携先による管理インスタンスに触れていますが、価格は見つかりませんでした。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Open Assistantは開発が速く、ローカルモデルにも対応する意欲的な1コンテナ型アシスタントです。アクセス保護は利用者の責任です。テスト用アカウントで始め、業務利用の前にライセンスを読んでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[リポジトリとREADME](https://github.com/open-assistant-org/open-assistant)（2026年12月25日確認）。',
          '[リリース](https://github.com/open-assistant-org/open-assistant/releases)：2026年12月24日のv1.8.2。',
          '[セッションのセキュリティ解説](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md)：認証に関する記述。',
          '[モデル提供元ガイド](https://docs.open-assistant.org/integrations/llm-providers/)。',
          '[プライバシーポリシー](https://open-assistant.org/privacy-policy)と[ライセンス](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Leon AI](/ja/power-local-llm/leon-ai-review) — 緩いライセンスのアシスタント基盤。',
          '[Khoj](/ja/power-local-llm/khoj-ai-second-brain-review) — ノートと文書の第二の脳。',
          '[Odysseus](/ja/power-local-llm/odysseus-review) — セルフホストのAIワークスペース。',
          '[Local AI Directory](/ja/directory) — ほかのローカルAIアプリ。',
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
    title: 'Open Assistant：处理邮件与文件的自托管代理',
    seoTitle: 'Open Assistant：处理邮件与文件的自托管代理',
    intro: 'Open Assistant 是一款自托管助手，把语言模型接到你的邮件、日历、文件、笔记和消息工具上。它以单个 Docker 容器运行，最新版本是 [2026 年 12 月 24 日发布的 v1.8.2](https://github.com/open-assistant-org/open-assistant/releases)。本文依据 2026 年 12 月 25 日查阅的代码仓库、文档和官网撰写，PromptQuorum 未安装或测试过它。',
    metaDescription: 'Open Assistant 是单用户自托管代理，可处理你的邮件、日历和文件，在一个 Docker 容器中运行，并可使用本地模型。',
    twitterDescription: 'Open Assistant 是单用户自托管代理，可处理你的邮件、日历和文件，在一个 Docker 容器中运行，并可使用本地模型。',
    audience: '想用自托管助手处理邮件、日历和文件，并需要了解如何加以保护、哪些模型可本地运行的用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Open Assistant 评测',
    targetKeywords: [
      'open assistant 评测',
      'open assistant 自托管',
      'open-assistant github',
      'open assistant docker',
      'open assistant ollama',
      'open assistant 许可证',
    ],
    current_models_mentioned: [
      'Llama 3.1',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Assistant 是单用户自托管代理，能在你的邮件、日程和文件中执行操作。** **官方文档写明设置接口和浏览器接口没有身份验证，因此应放在 VPN、带登录的反向代理或单点登录之后。**',
    quickAnswerTop: {
      zh: {
        question: 'Open Assistant 能用本地模型吗？',
        answer: '可以。[模型提供方指南](https://docs.open-assistant.org/integrations/llm-providers/)除多家云服务外还包括 Ollama 和 vLLM。使用云端提供方时，请求及其内容会发送给对方。',
        bullets: [
          '单个 Docker 容器，Web 界面在 8080 端口。',
          '开发方称内置 10 个代理、超过 165 个工具。',
          '也可以通过 WhatsApp 和 Slack 向它发消息。',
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
        label: 'Open Assistant 是什么？',
        anchor: 'what-is-open-assistant',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '功能与本地模型',
        anchor: 'how-it-works',
      },
      {
        label: '数据去向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合与不适合的人',
        anchor: 'who-should-use',
      },
      {
        label: '同类与替代',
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
            text: 'Open Assistant 是一款自托管程序，让语言模型读取并操作你的邮件、日历、文件和笔记。',
          },
          {
            type: 'plain-terms',
            text: '在自己的电脑或服务器上运行，逐个连接账号，用日常语言下达任务。',
          },
        ],
        items: [
          '防护：在他人能访问到服务器之前，自行加一层登录验证。',
          '许可：BUSL-1.1，个人非商业、研究和教育用途免费，并非通常意义上的开源许可。',
          '成熟度：软件包信息将项目标为 Alpha 阶段。',
          '名称：它与 LAION 的 Open-Assistant 不是同一项目。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026 年 12 月 25 日的仓库、文档与官网。PromptQuorum 未安装、运行或测量过 Open Assistant。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        content: '**这个程序掌握你账号的访问权限，先决定谁能连到它。**',
        items: [
          '项目写明[设置接口和浏览器接口没有自带身份验证](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md)，并要求不要把服务器暴露在公网。Compose 文件会发布 8080 端口。',
          '安装脚本让你选择 OpenRouter、Anthropic、Groq、Mistral 或自定义端点，任何一种都要求填写 API 密钥，自定义端点也不例外。Ollama 和 vLLM 需安装后在设置中选择。',
          '语音消息转写使用 [Whisper API](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md)，需要 OpenAI 密钥或兼容端点。',
          '[WhatsApp 桥接并非官方接口](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md)，指南提醒违反其条款的账号可能被封。',
          '[许可证文件](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)不允许商业使用；官网称商用需另行签约。',
        ],
      },
      overview: {
        id: 'what-is-open-assistant',
        title: 'Open Assistant 是什么？',
        content: [
          '**协调代理会把你的请求分派给研究、沟通、写作、文件、规划和浏览等专门代理。** 你可以创建代理、拖拽分配工具，并添加远程 MCP 服务器。',
          '项目列出的集成包括 Gmail 和 Outlook、Google 与 Outlook 日历、OneDrive 和 Nextcloud、Notion 和 OneNote、Microsoft To Do、WhatsApp 和 Slack、Brave Search 以及 Playwright 浏览器。技术栈为 Python、FastAPI 和 SQLite。LAION 另有一个更早的同名项目，其[仓库](https://github.com/LAION-AI/Open-Assistant)最后一次推送是在 2024 年 8 月。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**需要 Docker；提供安装脚本、现成镜像和源码构建三种方式。**',
        ],
        columns: [
          '方式',
          '获取方法',
        ],
        rows: [
          {
            '方式': '安装脚本(Linux/macOS)',
            '获取方法': '[README](https://github.com/open-assistant-org/open-assistant#-quick-start) 中的一条命令',
          },
          {
            '方式': 'Docker 镜像',
            '获取方法': 'ghcr.io/open-assistant-org/open-assistant',
          },
          {
            '方式': '源码构建',
            '获取方法': 'git clone 后执行 docker-compose up',
          },
          {
            '方式': '官网',
            '获取方法': '[open-assistant.org](https://open-assistant.org)',
          },
          {
            '方式': '文档',
            '获取方法': '[docs.open-assistant.org](https://docs.open-assistant.org)',
          },
          {
            '方式': '隐私政策',
            '获取方法': '[隐私政策](https://open-assistant.org/privacy-policy)',
          },
          {
            '方式': '源代码',
            '获取方法': '[GitHub](https://github.com/open-assistant-org/open-assistant)',
          },
        ],
        note: '在 macOS 上若没有 Docker，脚本会退出。需要使用终端，没有桌面安装包。脚本未提及 Windows。',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '功能与本地模型',
        content: [
          '**功能清单来自开发方，本站未做测试。**',
        ],
        items: [
          '**工具控制。** 每个工具可分配给某个代理，或从全部代理中移除。',
          '**定时任务。** 一次性和周期任务在后台运行，夜间任务维护记忆。',
          '**成果文件。** 网页、仪表盘和文档保存为 HTML 文件。',
          '**本地模型。** 指南给出 Ollama 的 `http://localhost:11434/v1` 和 vLLM 的 `http://localhost:8000/v1`。容器内的 localhost 通常指容器本身，可能需要填写宿主机地址。',
          '**辅助模型。** 使用 Ollama 或 vLLM 时，单独的媒体、后台和写作模型设置会被忽略。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据去向与隐私',
        content: [
          '**[隐私政策](https://open-assistant.org/privacy-policy)称软件本身不收集数据，也不向项目发送遥测。** 同时写明，已连接的 Google 服务数据可能发送给你选择的模型提供方。',
          'README 称凭据和令牌加密存储。文档称保存的浏览器登录信息不会展示给模型。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上为项目方声明，并非审计结论。README 中“数据从不离开你的机器”指的是自托管存储；发送给云端模型或已连接服务的内容会离开本机。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '适合与不适合的人',
        items: [
          '**适合：** 熟悉 Docker、能在前面加登录验证的个人。',
          '**适合：** 愿意先用权限受限的账号试用，再让它处理邮件和日程的人。',
          '**不适合：** 团队，README 说明它为单用户设计。',
          '**不适合：** 未另行签约的商业使用。',
          '**不适合：** 想要双击即用桌面应用的人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代',
        columns: [
          '应用',
          '平台',
          '许可证',
          '适用场景',
        ],
        rows: [
          {
            '应用': '[Leon AI](/zh/power-local-llm/leon-ai-review)',
            '平台': 'Mac、Windows、Linux',
            '许可证': 'MIT',
            '适用场景': '需要宽松许可',
          },
          {
            '应用': '[Khoj](/zh/power-local-llm/khoj-ai-second-brain-review)',
            '平台': 'Mac、Windows、Linux、网页',
            '许可证': 'AGPL-3.0',
            '适用场景': '以笔记和文档为主',
          },
          {
            '应用': '[Odysseus](/zh/power-local-llm/odysseus-review)',
            '平台': 'Mac、Windows、Linux',
            '许可证': 'AGPL-3.0',
            '适用场景': '需要聊天与研究空间',
          },
        ],
        note: '许可和平台请以各项目页面为准；未做实机对比。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Open Assistant 免费吗？',
            a: '官网称个人非商业使用不收平台费；云端模型费用由提供方收取。',
          },
          {
            q: '它是开源的吗？',
            a: '代码以 BUSL-1.1 公开。许可证规定四年期限后转为 GPL-3.0 或更高版本。',
          },
          {
            q: '如何更新？',
            a: '运行 update.sh，它会拉取新镜像并替换容器，挂载的数据保留。',
          },
          {
            q: '有托管版吗？',
            a: '服务条款提到由维护者或合作方运营的托管实例，但未找到价格。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Open Assistant 是一款开发节奏快、支持本地模型的单容器助手。访问防护要靠你自己：先用测试账号，工作中使用前务必阅读许可证。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[代码仓库与 README](https://github.com/open-assistant-org/open-assistant)，2026 年 12 月 25 日查阅。',
          '[版本发布](https://github.com/open-assistant-org/open-assistant/releases)：2026 年 12 月 24 日的 v1.8.2。',
          '[会话安全说明](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md)：关于身份验证的表述。',
          '[模型提供方指南](https://docs.open-assistant.org/integrations/llm-providers/)。',
          '[隐私政策](https://open-assistant.org/privacy-policy)与[许可证](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Leon AI](/zh/power-local-llm/leon-ai-review) — 宽松许可的助手框架。',
          '[Khoj](/zh/power-local-llm/khoj-ai-second-brain-review) — 面向笔记与文档的第二大脑。',
          '[Odysseus](/zh/power-local-llm/odysseus-review) — 自托管 AI 工作区。',
          '[Local AI Directory](/zh/directory) — 更多本地 AI 应用。',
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
    title: 'Open Assistant: وكيل ذاتي الاستضافة للبريد والملفات',
    seoTitle: 'Open Assistant: وكيل ذاتي الاستضافة للبريد والملفات',
    intro: 'Open Assistant مساعد ذاتي الاستضافة يربط نموذجًا لغويًا ببريدك وتقويمك وملفاتك وملاحظاتك ورسائلك. يعمل في حاوية Docker واحدة، وأحدث إصدار هو [v1.8.2 بتاريخ 24 ديسمبر 2026](https://github.com/open-assistant-org/open-assistant/releases). تستند هذه المراجعة إلى المستودع والوثائق والموقع كما اطلعنا عليها في 25 ديسمبر 2026، ولم تثبّته PromptQuorum أو تختبره.',
    metaDescription: 'Open Assistant وكيل ذاتي الاستضافة لمستخدم واحد يعمل على بريدك وتقويمك وملفاتك داخل حاوية Docker واحدة، ويدعم النماذج المحلية.',
    twitterDescription: 'Open Assistant وكيل ذاتي الاستضافة لمستخدم واحد يعمل على بريدك وتقويمك وملفاتك داخل حاوية Docker واحدة، ويدعم النماذج المحلية.',
    audience: 'من يريد مساعدًا ذاتي الاستضافة للبريد والتقويم والملفات ويحتاج إلى معرفة كيفية حمايته وما يسمح به الترخيص.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Open Assistant',
    targetKeywords: [
      'مراجعة open assistant',
      'open assistant استضافة ذاتية',
      'open-assistant github',
      'open assistant docker',
      'open assistant ollama',
      'ترخيص open assistant',
    ],
    current_models_mentioned: [
      'Llama 3.1',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Assistant وكيل ذاتي الاستضافة لمستخدم واحد يمكنه التصرف في بريدك ومواعيدك وملفاتك.** **تقول وثائقه إن واجهتي الإعدادات والمتصفح بلا مصادقة، لذا ضعه خلف VPN أو وكيل عكسي بتسجيل دخول أو SSO.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Open Assistant مع نموذج محلي؟',
        answer: 'نعم. يشمل [دليل مزودي النماذج](https://docs.open-assistant.org/integrations/llm-providers/) كلًا من Ollama وvLLM إضافة إلى عدة خدمات سحابية. مع مزود سحابي تُرسل طلباتك ومحتواها إليه.',
        bullets: [
          'حاوية Docker واحدة بواجهة ويب على المنفذ 8080.',
          'يذكر المطوّر 10 وكلاء مدمجين وأكثر من 165 أداة.',
          'يمكن مراسلته أيضًا عبر WhatsApp وSlack.',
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
        label: 'ما هو Open Assistant؟',
        anchor: 'what-is-open-assistant',
      },
      {
        label: 'طريقة الحصول',
        anchor: 'get-it',
      },
      {
        label: 'الميزات والنماذج المحلية',
        anchor: 'how-it-works',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب ولمن لا يناسب',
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
        label: 'الحكم',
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
            text: 'Open Assistant برنامج ذاتي الاستضافة يتيح لنموذج لغوي القراءة والتصرف في بريدك وتقويمك وملفاتك وملاحظاتك.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّله على جهازك أو خادمك، وتربط حساباتك واحدًا تلو الآخر، ثم تطلب منه بلغة عادية.',
          },
        ],
        items: [
          'الحماية: أضف طبقة تسجيل دخول خاصة بك قبل أن يصل غيرك إلى الخادم.',
          'الترخيص: BUSL-1.1، مجاني للاستخدام الشخصي غير التجاري والبحث والتعليم، وليس ترخيصًا مفتوح المصدر بالمعنى المعتاد.',
          'النضج: تصنّفه بيانات الحزمة كإصدار ألفا.',
          'الاسم: ليس مشروع Open-Assistant التابع لـ LAION.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى المستودع والوثائق والموقع بتاريخ 25 ديسمبر 2026. لم تثبّت PromptQuorum البرنامج ولم تشغّله ولم تقسه.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Open Assistant',
        content: '**يحتفظ هذا البرنامج بصلاحية الوصول إلى حساباتك، فقرّر أولًا من يستطيع الوصول إليه.**',
        items: [
          'يذكر المشروع أن [واجهتي الإعدادات والمتصفح بلا مصادقة خاصة](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) ويطلب عدم كشف الخادم للإنترنت. ينشر ملف Compose المنفذ 8080.',
          'يطلب سكربت التثبيت اختيار OpenRouter أو Anthropic أو Groq أو Mistral أو نقطة وصول مخصصة، ويشترط مفتاح API في كل الحالات حتى المخصصة. يُختار Ollama وvLLM لاحقًا من الإعدادات.',
          'يستخدم تحويل الرسائل الصوتية إلى نص [واجهة Whisper](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md) التي تتطلب مفتاح OpenAI أو نقطة وصول متوافقة.',
          '[جسر WhatsApp غير رسمي](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md)، ويحذّر الدليل من أن WhatsApp قد يحظر الحسابات المخالفة لشروطه.',
          'يستبعد [ملف الترخيص](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE) الاستخدام التجاري، ويقول الموقع إنه يتطلب اتفاقًا منفصلًا.',
        ],
      },
      overview: {
        id: 'what-is-open-assistant',
        title: 'ما هو Open Assistant؟',
        content: [
          '**يوزّع وكيل منسّق طلبك على وكلاء متخصصين في البحث والتواصل والكتابة والملفات والتخطيط والتصفح.** يمكنك إنشاء وكلاء ونقل الأدوات بالسحب والإفلات وإضافة خوادم MCP بعيدة.',
          'تشمل التكاملات المذكورة Gmail وOutlook وتقويمي Google وOutlook وOneDrive وNextcloud وNotion وOneNote وMicrosoft To Do وWhatsApp وSlack وBrave Search ومتصفح Playwright. مبني بلغة Python مع FastAPI وSQLite. ثمة مشروع أقدم ومختلف لـ LAION بالاسم نفسه، وكان آخر دفع إلى [مستودعه](https://github.com/LAION-AI/Open-Assistant) في أغسطس 2024.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول',
        content: [
          '**تحتاج إلى Docker، وتتوفر سكربت تثبيت وصورة جاهزة وبناء من المصدر.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'سكربت (Linux وmacOS)',
            'طريقة الحصول': 'أمر واحد من [README](https://github.com/open-assistant-org/open-assistant#-quick-start)',
          },
          {
            'الخيار': 'صورة Docker',
            'طريقة الحصول': 'ghcr.io/open-assistant-org/open-assistant',
          },
          {
            'الخيار': 'من المصدر',
            'طريقة الحصول': 'git clone ثم docker-compose up',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول': '[open-assistant.org](https://open-assistant.org)',
          },
          {
            'الخيار': 'الوثائق',
            'طريقة الحصول': '[docs.open-assistant.org](https://docs.open-assistant.org)',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': '[سياسة الخصوصية](https://open-assistant.org/privacy-policy)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub](https://github.com/open-assistant-org/open-assistant)',
          },
        ],
        note: 'يتوقف السكربت على macOS إن غاب Docker. يلزم استخدام الطرفية ولا يوجد مثبّت لسطح المكتب. لا يذكر السكربت Windows.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'الميزات والنماذج المحلية',
        content: [
          '**قائمة الميزات من المطوّر، ولم نختبر أيًا منها.**',
        ],
        items: [
          '**التحكم بالأدوات.** تُسنَد كل أداة إلى وكيل أو تُسحب من الجميع.',
          '**مهام مجدولة.** مهام لمرة واحدة ومتكررة في الخلفية، ومهمة ليلية تصون الذاكرة.',
          '**المخرجات.** تُحفظ صفحات الويب ولوحات المعلومات والمستندات كملفات HTML.',
          '**النماذج المحلية.** يعطي الدليل `http://localhost:11434/v1` لـ Ollama و`http://localhost:8000/v1` لـ vLLM. من داخل الحاوية يعني localhost عادة الحاوية نفسها، فقد تحتاج إلى عنوان المضيف.',
          '**النماذج المساعدة.** مع Ollama أو vLLM تُتجاهل إعدادات نماذج الوسائط والمهام والكتابة المنفصلة.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تقول [سياسة الخصوصية](https://open-assistant.org/privacy-policy) إن البرنامج نفسه لا يجمع بيانات ولا يرسل قياسات إلى المشروع.** وتذكر أيضًا أن بيانات خدمات Google المتصلة قد تُرسل إلى مزود النموذج الذي تختاره.',
          'وفق README تُخزَّن بيانات الاعتماد والرموز مشفّرة. ووفق الوثائق لا تُعرض بيانات تسجيل الدخول المحفوظة في المتصفح على النموذج.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه تصريحات المشروع وليست نتيجة تدقيق. عبارة README إن بياناتك لا تغادر جهازك تصف التخزين المستضاف ذاتيًا؛ أما ما ترسله إلى نموذج سحابي أو خدمة متصلة فيغادره.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'لمن يناسب ولمن لا يناسب',
        items: [
          '**يناسب:** شخصًا واحدًا متمكنًا من Docker ويستطيع وضع تسجيل دخول أمامه.',
          '**يناسب:** من يريد أن يتصرف في البريد والمواعيد بعد تجربته بحسابات محدودة.',
          '**لا يناسب:** الفرق، إذ يصفه README بأنه لمستخدم واحد.',
          '**لا يناسب:** الاستخدام التجاري دون اتفاق منفصل.',
          '**لا يناسب:** من يريد تطبيق سطح مكتب بنقرة مزدوجة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'الترخيص',
          'اختره إذا',
        ],
        rows: [
          {
            'التطبيق': '[Leon AI](/ar/power-local-llm/leon-ai-review)',
            'المنصات': 'Mac وWindows وLinux',
            'الترخيص': 'MIT',
            'اختره إذا': 'أردت ترخيصًا متساهلًا',
          },
          {
            'التطبيق': '[Khoj](/ar/power-local-llm/khoj-ai-second-brain-review)',
            'المنصات': 'Mac وWindows وLinux والويب',
            'الترخيص': 'AGPL-3.0',
            'اختره إذا': 'كانت الملاحظات أولويتك',
          },
          {
            'التطبيق': '[Odysseus](/ar/power-local-llm/odysseus-review)',
            'المنصات': 'Mac وWindows وLinux',
            'الترخيص': 'AGPL-3.0',
            'اختره إذا': 'أردت مساحة دردشة وبحث',
          },
        ],
        note: 'تحقق من الترخيص والمنصات في صفحة كل مشروع؛ لم نجرِ مقارنة عملية.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Open Assistant مجاني؟',
            a: 'يذكر الموقع أنه لا رسوم منصة للاستخدام الشخصي غير التجاري، ويُحاسب مزود النموذج السحابي على نموذجه.',
          },
          {
            q: 'هل هو مفتوح المصدر؟',
            a: 'الشيفرة منشورة بترخيص BUSL-1.1، وينص الترخيص على التحول إلى GPL-3.0 أو أحدث بعد أربع سنوات.',
          },
          {
            q: 'كيف أحدّثه؟',
            a: 'بواسطة update.sh الذي يسحب الصورة الجديدة ويستبدل الحاوية مع بقاء البيانات المثبتة.',
          },
          {
            q: 'هل توجد نسخة مستضافة؟',
            a: 'تشير شروط الاستخدام إلى نسخ يديرها القائمون على المشروع أو شركاء، ولم نجد سعرًا.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'Open Assistant مساعد طموح سريع التطور في حاوية واحدة ويدعم النماذج المحلية. حماية الوصول مسؤوليتك: ابدأ بحسابات تجريبية واقرأ الترخيص قبل أي استخدام في العمل.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[المستودع وملف README](https://github.com/open-assistant-org/open-assistant)، اطلعنا عليه في 25 ديسمبر 2026.',
          '[الإصدارات](https://github.com/open-assistant-org/open-assistant/releases) — v1.8.2 بتاريخ 24 ديسمبر 2026.',
          '[ملاحظات أمان الجلسات](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — نص المصادقة.',
          '[دليل مزودي النماذج](https://docs.open-assistant.org/integrations/llm-providers/).',
          '[سياسة الخصوصية](https://open-assistant.org/privacy-policy) و[الترخيص](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Leon AI](/ar/power-local-llm/leon-ai-review) — إطار مساعد شخصي بترخيص متساهل.',
          '[Khoj](/ar/power-local-llm/khoj-ai-second-brain-review) — دماغ ثانٍ للملاحظات والمستندات.',
          '[Odysseus](/ar/power-local-llm/odysseus-review) — مساحة عمل ذكاء اصطناعي ذاتية الاستضافة.',
          '[Local AI Directory](/ar/directory) — المزيد من تطبيقات الذكاء الاصطناعي المحلي.',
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
    title: 'Open Assistant: 메일·파일용 자체 호스팅 에이전트',
    seoTitle: 'Open Assistant: 메일·파일용 자체 호스팅 에이전트',
    intro: 'Open Assistant는 언어 모델을 이메일, 캘린더, 파일, 노트, 메신저에 연결하는 자체 호스팅 비서입니다. Docker 컨테이너 하나로 실행되며 최신 버전은 [2026년 12월 24일 공개된 v1.8.2](https://github.com/open-assistant-org/open-assistant/releases)입니다. 이 글은 2026년 12월 25일에 확인한 저장소, 문서, 공식 사이트를 바탕으로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Open Assistant는 메일, 캘린더, 파일을 다루는 1인용 자체 호스팅 에이전트로, Docker 컨테이너 하나에서 실행되며 로컬 모델을 쓸 수 있습니다.',
    twitterDescription: 'Open Assistant는 메일, 캘린더, 파일을 다루는 1인용 자체 호스팅 에이전트로, Docker 컨테이너 하나에서 실행되며 로컬 모델을 쓸 수 있습니다.',
    audience: '이메일, 일정, 파일을 다루는 자체 호스팅 비서를 검토하며 보호 방법과 라이선스를 알고 싶은 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Open Assistant 리뷰',
    targetKeywords: [
      'open assistant 리뷰',
      'open assistant 자체 호스팅',
      'open-assistant github',
      'open assistant docker',
      'open assistant ollama',
      'open assistant 라이선스',
    ],
    current_models_mentioned: [
      'Llama 3.1',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Open Assistant는 이메일, 일정, 파일에서 작업을 수행하는 1인용 자체 호스팅 에이전트입니다.** **공식 문서는 설정 API와 브라우저 API에 인증이 없다고 밝히므로 VPN, 로그인 기능이 있는 리버스 프록시, SSO 뒤에 두어야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Open Assistant를 로컬 모델로 쓸 수 있습니까?',
        answer: '가능합니다. [모델 제공자 안내](https://docs.open-assistant.org/integrations/llm-providers/)에는 여러 클라우드 서비스와 함께 Ollama와 vLLM이 있습니다. 클라우드 제공자를 쓰면 요청과 그 내용이 해당 업체로 전송됩니다.',
        bullets: [
          '8080 포트에서 웹 화면을 제공하는 Docker 컨테이너 하나입니다.',
          '개발 측은 기본 에이전트 10개와 165개 이상의 도구를 소개합니다.',
          'WhatsApp과 Slack으로도 말을 걸 수 있습니다.',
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
        label: 'Open Assistant란 무엇입니까?',
        anchor: 'what-is-open-assistant',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '기능과 로컬 모델',
        anchor: 'how-it-works',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사람과 그렇지 않은 사람',
        anchor: 'who-should-use',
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
            text: 'Open Assistant는 언어 모델이 이메일, 캘린더, 파일, 노트를 읽고 조작하도록 해 주는 자체 호스팅 프로그램입니다.',
          },
          {
            type: 'plain-terms',
            text: '내 PC나 서버에서 실행하고 계정을 하나씩 연결한 뒤 평소 말로 지시합니다.',
          },
        ],
        items: [
          '보호: 다른 사람이 접근하기 전에 별도의 로그인 계층을 추가하십시오.',
          '라이선스: BUSL-1.1. 개인 비상업, 연구, 교육 용도는 무료이며 일반적인 의미의 오픈소스는 아닙니다.',
          '성숙도: 패키지 정보상 알파 단계입니다.',
          '이름: LAION의 Open-Assistant와는 다른 프로젝트입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일 기준 저장소, 문서, 사이트를 바탕으로 합니다. PromptQuorum은 Open Assistant를 설치, 실행, 측정하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        content: '**이 프로그램은 계정 접근 권한을 보관하므로 누가 접속할 수 있는지부터 정하십시오.**',
        items: [
          '프로젝트는 [설정 API와 브라우저 API에 자체 인증이 없다](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md)고 밝히며 인터넷에 공개하지 말라고 안내합니다. Compose 파일은 8080 포트를 게시합니다.',
          '설치 스크립트는 OpenRouter, Anthropic, Groq, Mistral, 사용자 지정 엔드포인트 중에서 고르게 하며 사용자 지정도 API 키를 요구합니다. Ollama와 vLLM은 설치 후 설정에서 선택합니다.',
          '음성 메시지 전사는 [Whisper API](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whisper.md)를 사용하며 OpenAI 키나 호환 엔드포인트가 필요합니다.',
          '[WhatsApp 연동은 비공식](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/whatsapp.md)이며, 약관을 어기면 계정이 차단될 수 있다고 안내서가 경고합니다.',
          '상업적 이용은 [라이선스 파일](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE)에서 허용하지 않으며, 사이트는 별도 계약이 필요하다고 밝힙니다.',
        ],
      },
      overview: {
        id: 'what-is-open-assistant',
        title: 'Open Assistant란 무엇입니까?',
        content: [
          '**조정 에이전트가 요청을 조사, 연락, 글쓰기, 파일, 계획, 브라우징 담당 에이전트에게 나눕니다.** 에이전트를 만들고 도구를 끌어다 배정하며 원격 MCP 서버를 추가할 수 있습니다.',
          '연동 대상에는 Gmail과 Outlook, Google·Outlook 캘린더, OneDrive와 Nextcloud, Notion과 OneNote, Microsoft To Do, WhatsApp과 Slack, Brave Search, Playwright 브라우저가 있습니다. Python, FastAPI, SQLite로 만들었습니다. LAION의 동명 프로젝트는 별개이며 그 [저장소](https://github.com/LAION-AI/Open-Assistant)의 마지막 푸시는 2024년 8월입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Docker가 필요하며 설치 스크립트, 배포 이미지, 소스 빌드를 제공합니다.**',
        ],
        columns: [
          '방법',
          '받는 법',
        ],
        rows: [
          {
            '방법': '스크립트(Linux/macOS)',
            '받는 법': '[README](https://github.com/open-assistant-org/open-assistant#-quick-start)의 명령 한 줄',
          },
          {
            '방법': 'Docker 이미지',
            '받는 법': 'ghcr.io/open-assistant-org/open-assistant',
          },
          {
            '방법': '소스 빌드',
            '받는 법': 'git clone 후 docker-compose up',
          },
          {
            '방법': '웹사이트',
            '받는 법': '[open-assistant.org](https://open-assistant.org)',
          },
          {
            '방법': '문서',
            '받는 법': '[docs.open-assistant.org](https://docs.open-assistant.org)',
          },
          {
            '방법': '개인정보',
            '받는 법': '[개인정보 처리방침](https://open-assistant.org/privacy-policy)',
          },
          {
            '방법': '소스 코드',
            '받는 법': '[GitHub](https://github.com/open-assistant-org/open-assistant)',
          },
        ],
        note: 'macOS에서는 Docker가 없으면 스크립트가 중단됩니다. 터미널이 필요하며 데스크톱 설치 파일은 없습니다. 스크립트에 Windows 언급은 없습니다.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '기능과 로컬 모델',
        content: [
          '**기능 목록은 개발 측 설명이며 여기서 시험하지 않았습니다.**',
        ],
        items: [
          '**도구 관리.** 도구마다 에이전트에 배정하거나 모두에서 뺄 수 있습니다.',
          '**예약 작업.** 일회성·반복 작업이 뒤에서 실행되고 야간 작업이 기억을 정리합니다.',
          '**산출물.** 웹 페이지, 대시보드, 문서를 HTML 파일로 저장합니다.',
          '**로컬 모델.** 안내서는 Ollama에 `http://localhost:11434/v1`, vLLM에 `http://localhost:8000/v1`을 제시합니다. 컨테이너 안의 localhost는 보통 컨테이너 자신이므로 호스트 주소가 필요할 수 있습니다.',
          '**보조 모델.** Ollama나 vLLM에서는 별도의 미디어·작업·작성 모델 설정이 무시됩니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**[개인정보 처리방침](https://open-assistant.org/privacy-policy)은 소프트웨어 자체가 데이터를 수집하지 않고 프로젝트로 원격 측정을 보내지 않는다고 밝힙니다.** 연결한 Google 서비스의 데이터는 선택한 모델 업체로 전송될 수 있다고도 적습니다.',
          'README에 따르면 자격 증명과 토큰은 암호화해 저장합니다. 문서에 따르면 저장된 브라우저 로그인은 모델에 표시되지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이는 프로젝트의 설명이며 감사 결과가 아닙니다. README의 ‘데이터는 내 기기를 떠나지 않는다’는 표현은 자체 호스팅 저장을 가리킵니다. 클라우드 모델이나 연결 서비스로 보내는 내용은 기기를 벗어납니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '적합한 사람과 그렇지 않은 사람',
        items: [
          '**적합:** Docker에 익숙하고 앞단에 로그인을 둘 수 있는 개인.',
          '**적합:** 권한을 제한한 계정으로 먼저 시험한 뒤 메일과 일정을 맡기려는 사람.',
          '**부적합:** README가 1인용으로 설명하므로 팀 사용.',
          '**부적합:** 별도 계약 없는 상업적 이용.',
          '**부적합:** 두 번 클릭으로 쓰는 데스크톱 앱을 원하는 사람.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '플랫폼',
          '라이선스',
          '이럴 때 선택',
        ],
        rows: [
          {
            '앱': '[Leon AI](/ko/power-local-llm/leon-ai-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'MIT',
            '이럴 때 선택': '관대한 라이선스가 필요',
          },
          {
            '앱': '[Khoj](/ko/power-local-llm/khoj-ai-second-brain-review)',
            '플랫폼': 'Mac, Windows, Linux, 웹',
            '라이선스': 'AGPL-3.0',
            '이럴 때 선택': '노트와 문서가 중심',
          },
          {
            '앱': '[Odysseus](/ko/power-local-llm/odysseus-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'AGPL-3.0',
            '이럴 때 선택': '채팅·조사 공간이 필요',
          },
        ],
        note: '라이선스와 플랫폼은 각 프로젝트에서 확인하십시오. 실사용 비교는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Open Assistant는 무료입니까?',
            a: '사이트는 개인 비상업 용도에 플랫폼 요금이 없다고 밝힙니다. 클라우드 모델은 해당 업체가 청구합니다.',
          },
          {
            q: '오픈소스입니까?',
            a: '코드는 BUSL-1.1로 공개되어 있습니다. 라이선스는 4년 기한 뒤 GPL-3.0 이상으로 전환된다고 정합니다.',
          },
          {
            q: '업데이트는 어떻게 합니까?',
            a: 'update.sh가 새 이미지를 받아 컨테이너를 교체하며 마운트한 데이터는 남습니다.',
          },
          {
            q: '호스팅 버전이 있습니까?',
            a: '이용약관은 운영자나 협력사의 관리형 인스턴스를 언급하지만 가격은 찾지 못했습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Open Assistant는 개발 속도가 빠르고 로컬 모델을 지원하는 단일 컨테이너 비서입니다. 접근 보호는 사용자의 몫이므로 시험용 계정으로 시작하고 업무에 쓰기 전에 라이선스를 읽으십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[저장소와 README](https://github.com/open-assistant-org/open-assistant), 2026년 12월 25일 확인.',
          '[릴리스](https://github.com/open-assistant-org/open-assistant/releases) — 2026년 12월 24일의 v1.8.2.',
          '[세션 보안 안내](https://github.com/open-assistant-org/open-assistant/blob/main/docs/integrations/browser-sessions-security.md) — 인증 관련 문구.',
          '[모델 제공자 안내](https://docs.open-assistant.org/integrations/llm-providers/).',
          '[개인정보 처리방침](https://open-assistant.org/privacy-policy)과 [라이선스](https://github.com/open-assistant-org/open-assistant/blob/main/LICENSE).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '함께 읽기',
        items: [
          '[Leon AI](/ko/power-local-llm/leon-ai-review) — 라이선스가 관대한 비서 프레임워크.',
          '[Khoj](/ko/power-local-llm/khoj-ai-second-brain-review) — 노트와 문서를 위한 두 번째 두뇌.',
          '[Odysseus](/ko/power-local-llm/odysseus-review) — 자체 호스팅 AI 작업 공간.',
          '[Local AI Directory](/ko/directory) — 더 많은 로컬 AI 앱.',
        ],
      },
    },
  },
}
