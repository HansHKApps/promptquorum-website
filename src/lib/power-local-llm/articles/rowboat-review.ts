// Rowboat Review: open-source AI coworker for email, meetings and projects; local-first (desktop assistant and Markdown knowledge graph on the user's machine), local or hosted model by choice, hosted Spaces for teams.
// Slug: rowboat-review
// Companion to: sentient-os-review, halo-review, screenpipe-review, dayflow-review
// Facts verified 2026-12-03 against github.com/rowboatlabs/rowboat (README, LICENSE, GitHub API, Releases v1.0.9 / v1.1.1) and the Rowboat Labs privacy policy (iubenda copy linked from rowboatlabs.com).
// Not hands-on tested. Stale-project warning is OFF (last push 2026-12-03).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-03',
    dateModified: '2026-12-03',
    next_refresh_due: '2027-06-03',
    theme: 'Overview & Reference',
    heroImage: '/images/rowboat-review-hero-en.webp',
    title: 'Rowboat Review: An AI Coworker With a Local Knowledge Graph',
    seoTitle: 'Rowboat Review: AI Coworker With a Local Knowledge Graph',
    intro: 'Rowboat is an open-source AI coworker for email, meetings and projects that keeps its knowledge as Markdown on your computer. This review covers how to get it, what stays local, where you can choose a local or hosted model and what to check first.',
    metaDescription: 'Rowboat review: open-source AI coworker for email and meetings. Its knowledge graph stays as local Markdown; models can be local or hosted. Not tested.',
    twitterDescription: 'Rowboat review: an open-source AI coworker whose knowledge graph lives as Markdown on your machine, with local or hosted models of your choice.',
    audience: 'People who want an AI assistant that learns from their email and meetings and keeps its notes in files they own.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Rowboat review',
    targetKeywords: [
      'rowboat review',
      'rowboat ai',
      'rowboat ai coworker',
      'rowboat knowledge graph',
      'local ai email assistant',
      'rowboat ollama',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rowboat is an open-source AI coworker that indexes your email, meetings and notes into a knowledge graph stored as plain Markdown on your computer, and you choose whether a local or a hosted model does the thinking.** We class it as hybrid, local first: the personal assistant runs on your machine, while the Spaces team feature uses hosted servers. This review covers version 1.0.9 and rests on the project’s public pages and repository, not on hands-on testing.',
    quickAnswerTop: {
      en: {
        question: 'Is Rowboat a local AI app?',
        answer: 'Largely, for the personal assistant: according to the README, the desktop app and its Markdown knowledge stay on your machine, and the model can be a local one. Shared Spaces run on a server.',
        bullets: [
          'Pick Ollama, LM Studio or Rapid-MLX for a local model, or bring a hosted provider’s API key.',
          'Gmail, Calendar and Drive connect through a Google setup guide.',
          'In the desktop app, the Local tab is your personal assistant and Spaces is for teamwork.',
        ],
        updatedDate: '2026-12-03',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Get Rowboat',
        anchor: 'get-it',
      },
      {
        label: 'At a Glance',
        anchor: 'at-a-glance',
      },
      {
        label: 'What Rowboat Is',
        anchor: 'what-is-rowboat',
      },
      {
        label: 'Local First',
        anchor: 'local-first',
      },
      {
        label: 'Local Model Setup',
        anchor: 'local-model-setup',
      },
      {
        label: 'Price',
        anchor: 'pricing',
      },
      {
        label: 'Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
        id: 'key-takeaways',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Rowboat reads your email and meetings, turns them into linked Markdown notes and uses that context to draft replies and run background tasks.',
          },
          {
            type: 'plain-terms',
            text: 'According to the README, your notes live in files on your computer, and you decide which AI model reads them.',
          },
        ],
        items: [
          'On your machine: the desktop app builds a knowledge graph from email and meetings.',
          'Your files: notes are plain Markdown you can read, edit and back up.',
          'Your model: local through Ollama, LM Studio or Rapid-MLX, or hosted with your own key.',
          'Cost: free and open source under Apache-2.0.',
          'Platforms: Mac, Windows and Linux desktop, plus iPhone and web for Spaces.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get Rowboat',
        content: [
          '**Download the desktop app from GitHub Releases or the Rowboat website; builds exist for Mac, Windows and Linux.**',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Desktop app',
            Link: '[GitHub Releases](https://github.com/rowboatlabs/rowboat/releases/latest)',
          },
          {
            Item: 'Website',
            Link: '[rowboatlabs.com](https://www.rowboatlabs.com)',
          },
          {
            Item: 'iPhone app (Spaces)',
            Link: '[App Store](https://apps.apple.com/us/app/rowboat-spaces/id6818016444)',
          },
          {
            Item: 'Web app (Spaces)',
            Link: '[spaces.rowboatlabs.com](https://spaces.rowboatlabs.com)',
          },
          {
            Item: 'Privacy policy',
            Link: '[Rowboat Labs privacy policy](https://www.iubenda.com/privacy-policy/45855939)',
          },
          {
            Item: 'Source code',
            Link: '[GitHub](https://github.com/rowboatlabs/rowboat)',
          },
        ],
        note: 'Version 1.0.9, the latest stable release, includes a .dmg for Intel and Apple silicon Macs, an installer for Windows and .deb, .rpm, .zip and Flatpak files for Linux. The newer 1.1.1 tag is marked a pre-release and lists no Mac file. The README gives no Homebrew or npm command; building from source needs Node 22 or 24.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'At a Glance',
        columns: [
          'Attribute',
          'Rowboat',
        ],
        rows: [
          {
            Attribute: 'Version',
            Rowboat: '1.0.9 stable, released 11 November 2026',
          },
          {
            Attribute: 'Last upstream update',
            Rowboat: '3 December 2026',
          },
          {
            Attribute: 'Type',
            Rowboat: 'Desktop app, plus web and iPhone Spaces',
          },
          {
            Attribute: 'Runs',
            Rowboat: 'Hybrid, local first',
          },
          {
            Attribute: 'Works with local LLMs',
            Rowboat: 'Yes, Ollama, LM Studio, Rapid-MLX',
          },
          {
            Attribute: 'Platform',
            Rowboat: 'Mac, Windows, Linux, iOS, web',
          },
          {
            Attribute: 'License',
            Rowboat: 'Apache-2.0',
          },
          {
            Attribute: 'Price',
            Rowboat: 'Free',
          },
        ],
      },
      whatIs: {
        id: 'what-is-rowboat',
        title: 'What Rowboat Is',
        content: [
          '**Rowboat keeps a long-lived knowledge graph of your email, meetings, Slack and assistant conversations as backlinked Markdown notes, then uses it to draft replies, take meeting notes and run background tasks.** It is made by Rowboat Labs Inc of San Francisco, according to its privacy policy, and the README shows a Y Combinator badge. The README now leads with “Rowboats”, a group chat where you and AI agents work together in shared Spaces; this review focuses on the personal assistant in the desktop app.',
          'Features the README lists include:',
        ],
        items: [
          'An email client that sorts important mail and drafts replies from your work context.',
          'A local meeting note-taker that writes a Markdown summary and updates the knowledge graph.',
          'Background agents that run on new email or on a schedule.',
          'A built-in browser kept apart from your main browser, plus Code mode that drives Claude Code or Codex.',
          'Spaces: shared rooms for people and agents, on the web, iPhone and desktop.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'Local First, Cloud Where You Choose It',
        content: [
          '**The personal assistant runs on your machine, and the README says all personal data is stored locally as plain Markdown that you can inspect, edit, back up or delete.** The knowledge graph, notes and meeting summaries live in that vault, so swapping models does not move your data.',
          'You choose the model: local ones through Ollama, LM Studio or Rapid-MLX, or hosted ones with your own API key or provider. The README shows Rapid-MLX on Apple silicon as one local setup. The model you pick decides where your text is processed, and the README notes that any tools you enable may contact their configured services.',
          'Some parts are hosted by design. Spaces, the team feature, runs on hosted servers once you sign in with a Google or Microsoft account, and the server code, called Harbor, is open source if you prefer to self-host. Voice input and output, web search and external tools are optional and need your own API keys. A release note lists an anonymous usage analytics toggle in Settings.',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: 'Use Rowboat With a Local Model',
        content: [
          '**Pointing Rowboat at a local model takes a model server and one provider setting.** These steps summarize the README’s Rapid-MLX example; we did not run them.',
        ],
        numberedItems: [
          'Install a local inference server such as Ollama, LM Studio or Rapid-MLX.',
          'For Rapid-MLX on Apple silicon, install it with `pip install rapid-mlx`.',
          'Start a tool-capable chat model, for example with `rapid-mlx serve qwen3.5-4b-4bit`.',
          'In Rowboat, connect the server through the OpenAI-Compatible provider.',
        ],
        note: 'The README says the chat model should be tool-capable. We found no stated RAM requirement; it depends on the model you run.',
      },
      pricing: {
        id: 'pricing',
        title: 'Price and License',
        content: [
          '**Rowboat is free and open source under the Apache-2.0 license.** The README says “Free. Bring your own agents or spin up hosted ones.” We found no pricing tiers, and any charges from a hosted model provider you connect are separate.',
          'To get a hosted Spaces server, the README says you sign in with a Rowboat account through Google or Microsoft.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Rowboat vs. Alternatives',
        content: [
          'These four directory entries are also desktop assistants that work with the context on your computer.',
        ],
        columns: [
          'App',
          'Form',
          'Price and license',
          'Key difference',
        ],
        rows: [
          {
            App: 'Rowboat',
            Form: 'Desktop app, Spaces on web and iPhone',
            'Price and license': 'Free, Apache-2.0',
            'Key difference': 'Knowledge graph from email and meetings',
          },
          {
            App: '[Sentient OS](/power-local-llm/sentient-os-review)',
            Form: 'Mac app',
            'Price and license': 'Free, AGPL-3.0',
            'Key difference': 'On-device reading, then your model',
          },
          {
            App: '[Halo](/power-local-llm/halo-review)',
            Form: 'Desktop app',
            'Price and license': 'Free, MIT',
            'Key difference': 'Chat, coding agents, AI browser',
          },
          {
            App: '[Screenpipe](/power-local-llm/screenpipe-review)',
            Form: 'Desktop app',
            'Price and license': 'Freemium, source-available',
            'Key difference': 'Searchable screen and audio history',
          },
          {
            App: '[Dayflow](/power-local-llm/dayflow-review)',
            Form: 'Mac app',
            'Price and license': 'Freemium, MIT',
            'Key difference': 'Timeline of your workday',
          },
        ],
        note: 'Details on the other tools come from our directory entries and their research and can change; check each project.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need a Rowboat account for the personal assistant?',
            a: 'The README names a Rowboat account, with Google or Microsoft sign-in, as the way to create a hosted Spaces server. It does not say the local assistant requires one, and we did not test it.',
          },
          {
            q: 'Does it work with Gmail and Outlook?',
            a: 'The README documents Gmail, Calendar and Drive through a Google setup guide, and the 1.0.9 release notes mention Outlook and Granola sync.',
          },
          {
            q: 'What are the Spaces and Local tabs?',
            a: 'According to the 1.0.9 release notes, the desktop app opens in Spaces for shared rooms with people and agents, and a Local tab holds your personal assistant.',
          },
          {
            q: 'Which coding agents can it drive?',
            a: 'The README says Code mode runs parallel coding agents with Claude Code or Codex, and Spaces can start Hermes or OpenClaw agents in a click.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Rowboat is worth trying if you want an assistant that builds a readable knowledge graph from your email and meetings and keeps it in Markdown files you own.',
          'Start with the local Markdown vault and a local model, add hosted pieces such as Spaces only where you want them, and check which release has the file for your system, since the newest tag has no Mac build. We have not tested the app ourselves.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Rowboat Labs website](https://www.rowboatlabs.com/) — product page.',
          '[Rowboat on GitHub](https://github.com/rowboatlabs/rowboat) — README, Apache-2.0 license, activity.',
          '[Release v1.0.9](https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9) — latest stable version, date, files, notes.',
          '[Release v1.1.1](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.1) — newest pre-release, files.',
          '[Rowboat Labs privacy policy](https://www.iubenda.com/privacy-policy/45855939) — data controller, analytics services.',
          '[Apache-2.0 license file](https://github.com/rowboatlabs/rowboat/blob/main/LICENSE) — license text.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Sentient OS Review](/power-local-llm/sentient-os-review) — an on-device Mac AI with your choice of model.',
          '[Halo Review](/power-local-llm/halo-review) — a desktop AI workstation with agents.',
          '[Screenpipe Review](/power-local-llm/screenpipe-review) — a searchable history of your screen and audio.',
          '[Local AI App Directory](/directory) — more local AI tools.',
        ],
      },
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-03',
    dateModified: '2026-12-03',
    next_refresh_due: '2027-06-03',
    theme: 'Overview & Reference',
    heroImage: '/images/rowboat-review-hero-de.webp',
    title: 'Rowboat Review: KI-Kollege mit lokalem Wissensgraphen',
    seoTitle: 'Rowboat Review: KI-Kollege mit lokalem Wissensgraphen',
    intro: 'Rowboat ist ein quelloffener KI-Kollege für E-Mails, Meetings und Projekte, der sein Wissen als Markdown auf Ihrem Computer ablegt. Diese Rezension zeigt, wie Sie die App erhalten, was lokal bleibt, wo Sie ein lokales oder gehostetes Modell wählen können und was Sie zuerst prüfen sollten.',
    metaDescription: 'Rowboat Review: quelloffener KI-Kollege für E-Mails und Meetings. Wissensgraph bleibt lokales Markdown; Modelle lokal oder gehostet. Nicht getestet.',
    twitterDescription: 'Rowboat Review: ein quelloffener KI-Kollege, dessen Wissensgraph als Markdown auf Ihrem Rechner liegt, mit lokalen oder gehosteten Modellen nach Wahl.',
    audience: 'Personen, die einen KI-Assistenten wollen, der aus ihren E-Mails und Meetings lernt und seine Notizen in eigenen Dateien ablegt.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Rowboat review',
    targetKeywords: [
      'rowboat test',
      'rowboat ki',
      'rowboat ki-kollege',
      'rowboat wissensgraph',
      'lokaler ki e-mail-assistent',
      'rowboat ollama',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rowboat ist ein quelloffener KI-Kollege, der Ihre E-Mails, Meetings und Notizen in einem als einfaches Markdown auf Ihrem Computer gespeicherten Wissensgraphen indiziert, und Sie wählen, ob ein lokales oder ein gehostetes Modell das Denken übernimmt.** Wir stufen ihn als hybrid mit Lokal-first-Ansatz ein: Der persönliche Assistent läuft auf Ihrem Rechner, die Teamfunktion Spaces nutzt gehostete Server. Diese Rezension bezieht sich auf Version 1.0.9 und stützt sich auf die öffentlichen Seiten und das Repository des Projekts, nicht auf einen Praxistest.',
    quickAnswerTop: {
      de: {
        question: 'Ist Rowboat eine App für lokale KI?',
        answer: 'Weitgehend, was den persönlichen Assistenten betrifft: Laut README bleiben die Desktop-App und ihr Markdown-Wissen auf Ihrem Rechner, und das Modell kann ein lokales sein. Gemeinsame Spaces laufen auf einem Server.',
        bullets: [
          'Wählen Sie Ollama, LM Studio oder Rapid-MLX für ein lokales Modell oder nutzen Sie den API-Schlüssel eines gehosteten Anbieters.',
          'Gmail, Kalender und Drive verbinden Sie über eine Anleitung zur Google-Einrichtung.',
          'In der Desktop-App ist der Tab „Local“ Ihr persönlicher Assistent und „Spaces“ für die Teamarbeit gedacht.',
        ],
        updatedDate: '2026-12-03',
      },
    },
    toc: [
      {
        label: 'Kurzantwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Rowboat installieren',
        anchor: 'get-it',
      },
      {
        label: 'Auf einen Blick',
        anchor: 'at-a-glance',
      },
      {
        label: 'Was Rowboat ist',
        anchor: 'what-is-rowboat',
      },
      {
        label: 'Lokal zuerst',
        anchor: 'local-first',
      },
      {
        label: 'Einrichtung mit lokalem Modell',
        anchor: 'local-model-setup',
      },
      {
        label: 'Preis',
        anchor: 'pricing',
      },
      {
        label: 'Alternativen',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
        id: 'key-takeaways',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Rowboat liest Ihre E-Mails und Meetings, macht daraus verknüpfte Markdown-Notizen und nutzt diesen Kontext, um Antworten zu entwerfen und Hintergrundaufgaben auszuführen.',
          },
          {
            type: 'plain-terms',
            text: 'Laut README liegen Ihre Notizen in Dateien auf Ihrem Computer, und Sie entscheiden, welches KI-Modell sie liest.',
          },
        ],
        items: [
          'Auf Ihrem Rechner: Die Desktop-App baut aus E-Mails und Meetings einen Wissensgraphen auf.',
          'Ihre Dateien: Notizen sind einfaches Markdown, das Sie lesen, bearbeiten und sichern können.',
          'Ihr Modell: lokal über Ollama, LM Studio oder Rapid-MLX, oder gehostet mit eigenem Schlüssel.',
          'Kosten: kostenlos und quelloffen unter Apache-2.0.',
          'Plattformen: Desktop für Mac, Windows und Linux, dazu iPhone und Web für Spaces.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Rowboat installieren',
        content: [
          '**Laden Sie die Desktop-App von GitHub Releases oder von der Rowboat-Website herunter; es gibt Builds für Mac, Windows und Linux.**',
        ],
        columns: [
          'Eintrag',
          'Link',
        ],
        rows: [
          {
            Eintrag: 'Desktop-App',
            Link: '[GitHub Releases](https://github.com/rowboatlabs/rowboat/releases/latest)',
          },
          {
            Eintrag: 'Website',
            Link: '[rowboatlabs.com](https://www.rowboatlabs.com)',
          },
          {
            Eintrag: 'iPhone-App (Spaces)',
            Link: '[App Store](https://apps.apple.com/us/app/rowboat-spaces/id6818016444)',
          },
          {
            Eintrag: 'Web-App (Spaces)',
            Link: '[spaces.rowboatlabs.com](https://spaces.rowboatlabs.com)',
          },
          {
            Eintrag: 'Datenschutzerklärung',
            Link: '[Datenschutzerklärung von Rowboat Labs](https://www.iubenda.com/privacy-policy/45855939)',
          },
          {
            Eintrag: 'Quellcode',
            Link: '[GitHub](https://github.com/rowboatlabs/rowboat)',
          },
        ],
        note: 'Version 1.0.9, das aktuelle stabile Release, enthält eine .dmg-Datei für Intel- und Apple-Silicon-Macs, ein Installationsprogramm für Windows sowie .deb-, .rpm-, .zip- und Flatpak-Dateien für Linux. Der neuere Tag 1.1.1 ist als Vorabversion markiert und führt keine Mac-Datei auf. Die README nennt keinen Homebrew- oder npm-Befehl; zum Bauen aus dem Quellcode wird Node 22 oder 24 benötigt.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Auf einen Blick',
        columns: [
          'Merkmal',
          'Rowboat',
        ],
        rows: [
          {
            Merkmal: 'Version',
            Rowboat: '1.0.9 stabil, veröffentlicht am 11. November 2026',
          },
          {
            Merkmal: 'Letztes Upstream-Update',
            Rowboat: '3. Dezember 2026',
          },
          {
            Merkmal: 'Typ',
            Rowboat: 'Desktop-App, dazu Web und iPhone für Spaces',
          },
          {
            Merkmal: 'Betrieb',
            Rowboat: 'Hybrid, lokal zuerst',
          },
          {
            Merkmal: 'Funktioniert mit lokalen LLMs',
            Rowboat: 'Ja, Ollama, LM Studio, Rapid-MLX',
          },
          {
            Merkmal: 'Plattform',
            Rowboat: 'Mac, Windows, Linux, iOS, Web',
          },
          {
            Merkmal: 'Lizenz',
            Rowboat: 'Apache-2.0',
          },
          {
            Merkmal: 'Preis',
            Rowboat: 'Kostenlos',
          },
        ],
      },
      whatIs: {
        id: 'what-is-rowboat',
        title: 'Was Rowboat ist',
        content: [
          '**Rowboat führt einen langlebigen Wissensgraphen aus Ihren E-Mails, Meetings, Slack- und Assistenten-Unterhaltungen als rückverlinkte Markdown-Notizen und nutzt ihn, um Antworten zu entwerfen, Meeting-Notizen zu erstellen und Hintergrundaufgaben auszuführen.** Laut Datenschutzerklärung stammt er von Rowboat Labs Inc aus San Francisco, und die README zeigt ein Y-Combinator-Abzeichen. Die README stellt inzwischen „Rowboats“ voran, einen Gruppenchat, in dem Sie und KI-Agenten in gemeinsamen Spaces zusammenarbeiten; diese Rezension konzentriert sich auf den persönlichen Assistenten in der Desktop-App.',
          'Zu den in der README aufgeführten Funktionen gehören:',
        ],
        items: [
          'Ein E-Mail-Client, der wichtige Mails sortiert und Antworten aus Ihrem Arbeitskontext entwirft.',
          'Ein lokaler Meeting-Notizenschreiber, der eine Markdown-Zusammenfassung erstellt und den Wissensgraphen aktualisiert.',
          'Hintergrund-Agenten, die bei neuen E-Mails oder nach Zeitplan laufen.',
          'Ein eingebauter Browser, getrennt von Ihrem Hauptbrowser, sowie ein Code-Modus, der Claude Code oder Codex steuert.',
          'Spaces: gemeinsame Räume für Menschen und Agenten, im Web, auf dem iPhone und am Desktop.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'Lokal zuerst, Cloud nach Ihrer Wahl',
        content: [
          '**Der persönliche Assistent läuft auf Ihrem Rechner, und laut README werden alle persönlichen Daten lokal als einfaches Markdown gespeichert, das Sie einsehen, bearbeiten, sichern oder löschen können.** Wissensgraph, Notizen und Meeting-Zusammenfassungen liegen in diesem Vault, ein Modellwechsel verschiebt Ihre Daten also nicht.',
          'Das Modell wählen Sie selbst: lokale über Ollama, LM Studio oder Rapid-MLX oder gehostete mit eigenem API-Schlüssel oder Anbieter. Die README zeigt Rapid-MLX auf Apple Silicon als ein lokales Setup. Das gewählte Modell bestimmt, wo Ihr Text verarbeitet wird, und die README weist darauf hin, dass aktivierte Tools ihre jeweiligen Dienste kontaktieren können.',
          'Einige Teile sind von vornherein gehostet. Spaces, die Teamfunktion, läuft nach der Anmeldung mit einem Google- oder Microsoft-Konto auf gehosteten Servern; der Servercode namens Harbor ist quelloffen, falls Sie lieber selbst hosten. Spracheingabe und -ausgabe, Websuche und externe Tools sind optional und brauchen eigene API-Schlüssel. Eine Release-Notiz nennt in den Einstellungen einen Schalter für anonyme Nutzungsanalysen.',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: 'Rowboat mit einem lokalen Modell nutzen',
        content: [
          '**Um Rowboat auf ein lokales Modell zu richten, brauchen Sie einen Modellserver und eine Anbieter-Einstellung.** Diese Schritte fassen das Rapid-MLX-Beispiel der README zusammen; wir haben sie nicht ausgeführt.',
        ],
        numberedItems: [
          'Installieren Sie einen lokalen Inferenzserver wie Ollama, LM Studio oder Rapid-MLX.',
          'Für Rapid-MLX auf Apple Silicon installieren Sie es mit `pip install rapid-mlx`.',
          'Starten Sie ein Chat-Modell mit Tool-Unterstützung, zum Beispiel mit `rapid-mlx serve qwen3.5-4b-4bit`.',
          'Verbinden Sie den Server in Rowboat über den Anbieter „OpenAI-Compatible“.',
        ],
        note: 'Laut README sollte das Chat-Modell Tools unterstützen. Eine RAM-Anforderung haben wir nicht gefunden; sie hängt vom ausgeführten Modell ab.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preis und Lizenz',
        content: [
          '**Rowboat ist kostenlos und quelloffen unter der Apache-2.0-Lizenz.** Die README sagt: „Free. Bring your own agents or spin up hosted ones.“ Preisstufen haben wir nicht gefunden, und Gebühren eines angebundenen gehosteten Modellanbieters kommen getrennt hinzu.',
          'Um einen gehosteten Spaces-Server zu erhalten, melden Sie sich laut README mit einem Rowboat-Konto über Google oder Microsoft an.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Rowboat im Vergleich zu Alternativen',
        content: [
          'Diese vier Verzeichniseinträge sind ebenfalls Desktop-Assistenten, die mit dem Kontext Ihres Computers arbeiten.',
        ],
        columns: [
          'App',
          'Form',
          'Preis und Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            App: 'Rowboat',
            Form: 'Desktop-App, Spaces im Web und auf iPhone',
            'Preis und Lizenz': 'Kostenlos, Apache-2.0',
            Hauptunterschied: 'Wissensgraph aus E-Mails und Meetings',
          },
          {
            App: '[Sentient OS](/de/power-local-llm/sentient-os-review)',
            Form: 'Mac-App',
            'Preis und Lizenz': 'Kostenlos, AGPL-3.0',
            Hauptunterschied: 'Lesen auf dem Gerät, dann Ihr Modell',
          },
          {
            App: '[Halo](/de/power-local-llm/halo-review)',
            Form: 'Desktop-App',
            'Preis und Lizenz': 'Kostenlos, MIT',
            Hauptunterschied: 'Chat, Coding-Agenten, KI-Browser',
          },
          {
            App: '[Screenpipe](/de/power-local-llm/screenpipe-review)',
            Form: 'Desktop-App',
            'Preis und Lizenz': 'Freemium, Quelltext einsehbar',
            Hauptunterschied: 'Durchsuchbarer Bildschirm- und Audioverlauf',
          },
          {
            App: '[Dayflow](/de/power-local-llm/dayflow-review)',
            Form: 'Mac-App',
            'Preis und Lizenz': 'Freemium, MIT',
            Hauptunterschied: 'Zeitleiste Ihres Arbeitstags',
          },
        ],
        note: 'Angaben zu den anderen Tools stammen aus unseren Verzeichniseinträgen und deren Recherche und können sich ändern; prüfen Sie jedes Projekt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Brauche ich für den persönlichen Assistenten ein Rowboat-Konto?',
            a: 'Die README nennt ein Rowboat-Konto mit Google- oder Microsoft-Anmeldung als Weg, einen gehosteten Spaces-Server anzulegen. Sie sagt nicht, dass der lokale Assistent eines verlangt, und wir haben es nicht getestet.',
          },
          {
            q: 'Funktioniert es mit Gmail und Outlook?',
            a: 'Die README dokumentiert Gmail, Kalender und Drive über eine Anleitung zur Google-Einrichtung, und die Release-Notizen zu 1.0.9 erwähnen die Synchronisierung mit Outlook und Granola.',
          },
          {
            q: 'Was sind die Tabs „Spaces“ und „Local“?',
            a: 'Laut den Release-Notizen zu 1.0.9 öffnet die Desktop-App in Spaces für gemeinsame Räume mit Menschen und Agenten, und ein Tab „Local“ enthält Ihren persönlichen Assistenten.',
          },
          {
            q: 'Welche Coding-Agenten kann es steuern?',
            a: 'Laut README führt der Code-Modus parallele Coding-Agenten mit Claude Code oder Codex aus, und in Spaces lassen sich Hermes- oder OpenClaw-Agenten mit einem Klick starten.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'Rowboat ist einen Versuch wert, wenn Sie einen Assistenten wollen, der aus Ihren E-Mails und Meetings einen lesbaren Wissensgraphen baut und ihn in Markdown-Dateien ablegt, die Ihnen gehören.',
          'Beginnen Sie mit dem lokalen Markdown-Vault und einem lokalen Modell, ergänzen Sie gehostete Teile wie Spaces nur dort, wo Sie sie wollen, und prüfen Sie, welches Release die Datei für Ihr System enthält, da der neueste Tag keinen Mac-Build hat. Wir haben die App nicht selbst getestet.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Website von Rowboat Labs](https://www.rowboatlabs.com/) — Produktseite.',
          '[Rowboat auf GitHub](https://github.com/rowboatlabs/rowboat) — README, Apache-2.0-Lizenz, Aktivität.',
          '[Release v1.0.9](https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9) — aktuelle stabile Version, Datum, Dateien, Notizen.',
          '[Release v1.1.1](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.1) — neueste Vorabversion, Dateien.',
          '[Datenschutzerklärung von Rowboat Labs](https://www.iubenda.com/privacy-policy/45855939) — Verantwortlicher, Analysedienste.',
          '[Apache-2.0-Lizenzdatei](https://github.com/rowboatlabs/rowboat/blob/main/LICENSE) — Lizenztext.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Sentient OS Review](/de/power-local-llm/sentient-os-review) — eine On-Device-KI für den Mac mit freier Modellwahl.',
          '[Halo Review](/de/power-local-llm/halo-review) — eine KI-Arbeitsstation für den Desktop mit Agenten.',
          '[Screenpipe Review](/de/power-local-llm/screenpipe-review) — ein durchsuchbarer Verlauf von Bildschirm und Audio.',
          '[Verzeichnis lokaler KI-Apps](/de/directory) — mehr Tools für lokale KI.',
        ],
      },
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-03',
    dateModified: '2026-12-03',
    next_refresh_due: '2027-06-03',
    theme: 'Overview & Reference',
    heroImage: '/images/rowboat-review-hero-es.webp',
    title: 'Reseña de Rowboat: un compañero de IA con grafo de conocimiento local',
    seoTitle: 'Reseña de Rowboat: compañero de IA con grafo local',
    intro: 'Rowboat es un compañero de IA de código abierto para correos, reuniones y proyectos que guarda su conocimiento como Markdown en tu ordenador. Esta reseña explica cómo conseguirlo, qué se queda en local, dónde puedes elegir un modelo local o alojado y qué revisar primero.',
    metaDescription: 'Reseña de Rowboat: compañero de IA abierto para correos y reuniones. Su grafo queda en Markdown local; modelo local o alojado. Sin prueba propia.',
    twitterDescription: 'Reseña de Rowboat: un compañero de IA de código abierto cuyo grafo de conocimiento vive como Markdown en tu equipo, con modelos locales o alojados a tu elección.',
    audience: 'Personas que quieren un asistente de IA que aprenda de sus correos y reuniones y guarde sus notas en archivos propios.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Rowboat review',
    targetKeywords: [
      'reseña rowboat',
      'rowboat ia',
      'rowboat compañero de ia',
      'rowboat grafo de conocimiento',
      'asistente de correo ia local',
      'rowboat ollama',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rowboat es un compañero de IA de código abierto que indexa tus correos, reuniones y notas en un grafo de conocimiento guardado como Markdown sencillo en tu ordenador, y tú eliges si piensa un modelo local o uno alojado.** Lo clasificamos como híbrido con prioridad local: el asistente personal funciona en tu equipo, mientras que la función de equipo Spaces usa servidores alojados. Esta reseña cubre la versión 1.0.9 y se basa en las páginas públicas y el repositorio del proyecto, no en una prueba práctica.',
    quickAnswerTop: {
      es: {
        question: '¿Es Rowboat una app de IA local?',
        answer: 'En gran medida, en el caso del asistente personal: según el README, la app de escritorio y su conocimiento en Markdown se quedan en tu equipo, y el modelo puede ser local. Los Spaces compartidos funcionan en un servidor.',
        bullets: [
          'Elige Ollama, LM Studio o Rapid-MLX para un modelo local, o aporta la clave de API de un proveedor alojado.',
          'Gmail, Calendar y Drive se conectan con una guía de configuración de Google.',
          'En la app de escritorio, la pestaña Local es tu asistente personal y Spaces es para el trabajo en equipo.',
        ],
        updatedDate: '2026-12-03',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Cómo conseguir Rowboat',
        anchor: 'get-it',
      },
      {
        label: 'De un vistazo',
        anchor: 'at-a-glance',
      },
      {
        label: 'Qué es Rowboat',
        anchor: 'what-is-rowboat',
      },
      {
        label: 'Primero en local',
        anchor: 'local-first',
      },
      {
        label: 'Configurar un modelo local',
        anchor: 'local-model-setup',
      },
      {
        label: 'Precio',
        anchor: 'pricing',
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
        id: 'key-takeaways',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Rowboat lee tus correos y reuniones, los convierte en notas Markdown enlazadas y usa ese contexto para redactar respuestas y ejecutar tareas en segundo plano.',
          },
          {
            type: 'plain-terms',
            text: 'Según el README, tus notas viven en archivos de tu ordenador, y tú decides qué modelo de IA los lee.',
          },
        ],
        items: [
          'En tu equipo: la app de escritorio construye un grafo de conocimiento a partir de correos y reuniones.',
          'Tus archivos: notas en Markdown sencillo que puedes leer, editar y respaldar.',
          'Tu modelo: local con Ollama, LM Studio o Rapid-MLX, o alojado con tu propia clave.',
          'Coste: gratis y de código abierto con Apache-2.0.',
          'Plataformas: escritorio Mac, Windows y Linux, más iPhone y web para Spaces.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguir Rowboat',
        content: [
          '**Descarga la app de escritorio desde GitHub Releases o el sitio de Rowboat; hay versiones para Mac, Windows y Linux.**',
        ],
        columns: [
          'Elemento',
          'Enlace',
        ],
        rows: [
          {
            Elemento: 'App de escritorio',
            Enlace: '[GitHub Releases](https://github.com/rowboatlabs/rowboat/releases/latest)',
          },
          {
            Elemento: 'Sitio web',
            Enlace: '[rowboatlabs.com](https://www.rowboatlabs.com)',
          },
          {
            Elemento: 'App para iPhone (Spaces)',
            Enlace: '[App Store](https://apps.apple.com/us/app/rowboat-spaces/id6818016444)',
          },
          {
            Elemento: 'App web (Spaces)',
            Enlace: '[spaces.rowboatlabs.com](https://spaces.rowboatlabs.com)',
          },
          {
            Elemento: 'Política de privacidad',
            Enlace: '[Política de privacidad de Rowboat Labs](https://www.iubenda.com/privacy-policy/45855939)',
          },
          {
            Elemento: 'Código fuente',
            Enlace: '[GitHub](https://github.com/rowboatlabs/rowboat)',
          },
        ],
        note: 'La versión 1.0.9, la última estable, incluye un .dmg para Mac con Intel y Apple silicon, un instalador para Windows y archivos .deb, .rpm, .zip y Flatpak para Linux. La etiqueta más reciente 1.1.1 está marcada como preversión y no lista ningún archivo para Mac. El README no da ningún comando de Homebrew ni de npm; compilar desde el código fuente requiere Node 22 o 24.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'De un vistazo',
        columns: [
          'Atributo',
          'Rowboat',
        ],
        rows: [
          {
            Atributo: 'Versión',
            Rowboat: '1.0.9 estable, publicada el 11 de noviembre de 2026',
          },
          {
            Atributo: 'Última actualización del proyecto',
            Rowboat: '3 de diciembre de 2026',
          },
          {
            Atributo: 'Tipo',
            Rowboat: 'App de escritorio, más web e iPhone para Spaces',
          },
          {
            Atributo: 'Ejecución',
            Rowboat: 'Híbrida, primero local',
          },
          {
            Atributo: 'Funciona con LLM locales',
            Rowboat: 'Sí, Ollama, LM Studio, Rapid-MLX',
          },
          {
            Atributo: 'Plataforma',
            Rowboat: 'Mac, Windows, Linux, iOS, web',
          },
          {
            Atributo: 'Licencia',
            Rowboat: 'Apache-2.0',
          },
          {
            Atributo: 'Precio',
            Rowboat: 'Gratis',
          },
        ],
      },
      whatIs: {
        id: 'what-is-rowboat',
        title: 'Qué es Rowboat',
        content: [
          '**Rowboat mantiene un grafo de conocimiento duradero de tus correos, reuniones, Slack y conversaciones con el asistente como notas Markdown enlazadas entre sí, y lo usa para redactar respuestas, tomar notas de reuniones y ejecutar tareas en segundo plano.** Según su política de privacidad, lo crea Rowboat Labs Inc, de San Francisco, y el README muestra una insignia de Y Combinator. El README ahora abre con «Rowboats», un chat de grupo donde tú y agentes de IA colaboráis en Spaces compartidos; esta reseña se centra en el asistente personal de la app de escritorio.',
          'Entre las funciones que lista el README:',
        ],
        items: [
          'Un cliente de correo que ordena los mensajes importantes y redacta respuestas a partir de tu contexto de trabajo.',
          'Un tomador de notas de reuniones local que escribe un resumen en Markdown y actualiza el grafo de conocimiento.',
          'Agentes en segundo plano que se ejecutan con un correo nuevo o según un horario.',
          'Un navegador integrado, separado de tu navegador principal, y un modo Code que maneja Claude Code o Codex.',
          'Spaces: salas compartidas para personas y agentes, en la web, el iPhone y el escritorio.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'Primero en local, nube donde tú la elijas',
        content: [
          '**El asistente personal funciona en tu equipo, y el README dice que todos los datos personales se guardan localmente como Markdown sencillo que puedes inspeccionar, editar, respaldar o borrar.** El grafo de conocimiento, las notas y los resúmenes de reuniones viven en ese repositorio, así que cambiar de modelo no mueve tus datos.',
          'Tú eliges el modelo: local con Ollama, LM Studio o Rapid-MLX, o alojado con tu propia clave de API o proveedor. El README muestra Rapid-MLX en Apple silicon como una configuración local. El modelo que elijas decide dónde se procesa tu texto, y el README advierte de que las herramientas que actives pueden contactar con sus servicios configurados.',
          'Algunas partes están alojadas por diseño. Spaces, la función de equipo, funciona en servidores alojados cuando inicias sesión con una cuenta de Google o Microsoft, y el código del servidor, llamado Harbor, es de código abierto si prefieres alojarlo tú. La entrada y salida de voz, la búsqueda web y las herramientas externas son opcionales y necesitan tus propias claves de API. Una nota de versión menciona un interruptor de analíticas de uso anónimas en Ajustes.',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: 'Usar Rowboat con un modelo local',
        content: [
          '**Dirigir Rowboat a un modelo local requiere un servidor de modelos y un ajuste de proveedor.** Estos pasos resumen el ejemplo de Rapid-MLX del README; no los hemos ejecutado.',
        ],
        numberedItems: [
          'Instala un servidor de inferencia local como Ollama, LM Studio o Rapid-MLX.',
          'Para Rapid-MLX en Apple silicon, instálalo con `pip install rapid-mlx`.',
          'Inicia un modelo de chat compatible con herramientas, por ejemplo con `rapid-mlx serve qwen3.5-4b-4bit`.',
          'En Rowboat, conecta el servidor mediante el proveedor OpenAI-Compatible.',
        ],
        note: 'El README indica que el modelo de chat debe admitir herramientas. No encontramos ningún requisito de RAM; depende del modelo que ejecutes.',
      },
      pricing: {
        id: 'pricing',
        title: 'Precio y licencia',
        content: [
          '**Rowboat es gratis y de código abierto con licencia Apache-2.0.** El README dice: «Free. Bring your own agents or spin up hosted ones.» No encontramos planes de precios, y los cargos de un proveedor de modelos alojado que conectes son aparte.',
          'Para obtener un servidor de Spaces alojado, el README indica que inicias sesión con una cuenta de Rowboat mediante Google o Microsoft.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Rowboat frente a las alternativas',
        content: [
          'Estas cuatro fichas del directorio también son asistentes de escritorio que trabajan con el contexto de tu ordenador.',
        ],
        columns: [
          'App',
          'Formato',
          'Precio y licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: 'Rowboat',
            Formato: 'App de escritorio, Spaces en web e iPhone',
            'Precio y licencia': 'Gratis, Apache-2.0',
            'Diferencia clave': 'Grafo de conocimiento de correos y reuniones',
          },
          {
            App: '[Sentient OS](/es/power-local-llm/sentient-os-review)',
            Formato: 'App para Mac',
            'Precio y licencia': 'Gratis, AGPL-3.0',
            'Diferencia clave': 'Lectura en el dispositivo y luego tu modelo',
          },
          {
            App: '[Halo](/es/power-local-llm/halo-review)',
            Formato: 'App de escritorio',
            'Precio y licencia': 'Gratis, MIT',
            'Diferencia clave': 'Chat, agentes de código, navegador con IA',
          },
          {
            App: '[Screenpipe](/es/power-local-llm/screenpipe-review)',
            Formato: 'App de escritorio',
            'Precio y licencia': 'Freemium, código disponible',
            'Diferencia clave': 'Historial de pantalla y audio con búsqueda',
          },
          {
            App: '[Dayflow](/es/power-local-llm/dayflow-review)',
            Formato: 'App para Mac',
            'Precio y licencia': 'Freemium, MIT',
            'Diferencia clave': 'Línea de tiempo de tu jornada',
          },
        ],
        note: 'Los detalles de las otras herramientas proceden de nuestras fichas del directorio y su investigación y pueden cambiar; revisa cada proyecto.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito una cuenta de Rowboat para el asistente personal?',
            a: 'El README cita una cuenta de Rowboat, con inicio de sesión de Google o Microsoft, como forma de crear un servidor de Spaces alojado. No dice que el asistente local la requiera, y no lo hemos probado.',
          },
          {
            q: '¿Funciona con Gmail y Outlook?',
            a: 'El README documenta Gmail, Calendar y Drive con una guía de configuración de Google, y las notas de la versión 1.0.9 mencionan la sincronización con Outlook y Granola.',
          },
          {
            q: '¿Qué son las pestañas Spaces y Local?',
            a: 'Según las notas de la versión 1.0.9, la app de escritorio se abre en Spaces, para salas compartidas con personas y agentes, y una pestaña Local contiene tu asistente personal.',
          },
          {
            q: '¿Qué agentes de código puede manejar?',
            a: 'El README dice que el modo Code ejecuta agentes de código en paralelo con Claude Code o Codex, y que en Spaces se pueden iniciar agentes Hermes u OpenClaw con un clic.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'Rowboat merece una prueba si quieres un asistente que construya un grafo de conocimiento legible a partir de tus correos y reuniones y lo guarde en archivos Markdown que son tuyos.',
          'Empieza con el repositorio Markdown local y un modelo local, añade las piezas alojadas como Spaces solo donde las quieras, y comprueba qué versión incluye el archivo para tu sistema, ya que la etiqueta más reciente no tiene compilación para Mac. No hemos probado la app nosotros mismos.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sitio de Rowboat Labs](https://www.rowboatlabs.com/) — página del producto.',
          '[Rowboat en GitHub](https://github.com/rowboatlabs/rowboat) — README, licencia Apache-2.0, actividad.',
          '[Versión v1.0.9](https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9) — última versión estable, fecha, archivos, notas.',
          '[Versión v1.1.1](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.1) — preversión más reciente, archivos.',
          '[Política de privacidad de Rowboat Labs](https://www.iubenda.com/privacy-policy/45855939) — responsable del tratamiento, servicios de analítica.',
          '[Archivo de licencia Apache-2.0](https://github.com/rowboatlabs/rowboat/blob/main/LICENSE) — texto de la licencia.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Sentient OS](/es/power-local-llm/sentient-os-review) — una IA para Mac en el dispositivo con el modelo que elijas.',
          '[Reseña de Halo](/es/power-local-llm/halo-review) — una estación de trabajo de IA de escritorio con agentes.',
          '[Reseña de Screenpipe](/es/power-local-llm/screenpipe-review) — un historial con búsqueda de tu pantalla y audio.',
          '[Directorio de apps de IA local](/es/directory) — más herramientas de IA local.',
        ],
      },
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-03',
    dateModified: '2026-12-03',
    next_refresh_due: '2027-06-03',
    theme: 'Overview & Reference',
    heroImage: '/images/rowboat-review-hero-fr.webp',
    title: 'Test de Rowboat : un collègue IA avec un graphe de connaissances local',
    seoTitle: 'Test Rowboat : collègue IA, graphe de connaissances local',
    intro: 'Rowboat est un collègue IA open source pour les e-mails, les réunions et les projets, qui conserve ses connaissances en Markdown sur votre ordinateur. Ce test explique comment l’obtenir, ce qui reste en local, où vous pouvez choisir un modèle local ou hébergé et ce qu’il faut vérifier d’abord.',
    metaDescription: 'Test de Rowboat : collègue IA open source pour e-mails et réunions. Son graphe reste en Markdown local ; modèle local ou hébergé. Non testé.',
    twitterDescription: 'Test de Rowboat : un collègue IA open source dont le graphe de connaissances vit en Markdown sur votre machine, avec modèles locaux ou hébergés au choix.',
    audience: 'Personnes qui veulent un assistant IA qui apprend de leurs e-mails et réunions et garde ses notes dans des fichiers qui leur appartiennent.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Rowboat review',
    targetKeywords: [
      'test rowboat',
      'rowboat ia',
      'rowboat collègue ia',
      'rowboat graphe de connaissances',
      'assistant e-mail ia local',
      'rowboat ollama',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rowboat est un collègue IA open source qui indexe vos e-mails, réunions et notes dans un graphe de connaissances stocké en Markdown simple sur votre ordinateur, et vous choisissez si c’est un modèle local ou hébergé qui réfléchit.** Nous le classons comme hybride, avec priorité au local : l’assistant personnel tourne sur votre machine, tandis que la fonction d’équipe Spaces utilise des serveurs hébergés. Ce test porte sur la version 1.0.9 et s’appuie sur les pages publiques et le dépôt du projet, pas sur un essai pratique.',
    quickAnswerTop: {
      fr: {
        question: 'Rowboat est-il une application d’IA locale ?',
        answer: 'En grande partie pour l’assistant personnel : d’après le README, l’application de bureau et ses connaissances en Markdown restent sur votre machine, et le modèle peut être local. Les Spaces partagés tournent sur un serveur.',
        bullets: [
          'Choisissez Ollama, LM Studio ou Rapid-MLX pour un modèle local, ou apportez la clé d’API d’un fournisseur hébergé.',
          'Gmail, Agenda et Drive se connectent via un guide de configuration Google.',
          'Dans l’application de bureau, l’onglet Local est votre assistant personnel et Spaces sert au travail d’équipe.',
        ],
        updatedDate: '2026-12-03',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Obtenir Rowboat',
        anchor: 'get-it',
      },
      {
        label: 'En bref',
        anchor: 'at-a-glance',
      },
      {
        label: 'Qu’est-ce que Rowboat',
        anchor: 'what-is-rowboat',
      },
      {
        label: 'Local d’abord',
        anchor: 'local-first',
      },
      {
        label: 'Configurer un modèle local',
        anchor: 'local-model-setup',
      },
      {
        label: 'Prix',
        anchor: 'pricing',
      },
      {
        label: 'Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'FAQ',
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
        id: 'key-takeaways',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Rowboat lit vos e-mails et réunions, en fait des notes Markdown reliées entre elles et s’en sert pour rédiger des réponses et exécuter des tâches d’arrière-plan.',
          },
          {
            type: 'plain-terms',
            text: 'Selon le README, vos notes vivent dans des fichiers sur votre ordinateur, et vous décidez quel modèle d’IA les lit.',
          },
        ],
        items: [
          'Sur votre machine : l’application de bureau construit un graphe de connaissances à partir des e-mails et réunions.',
          'Vos fichiers : des notes en Markdown simple que vous pouvez lire, modifier et sauvegarder.',
          'Votre modèle : local via Ollama, LM Studio ou Rapid-MLX, ou hébergé avec votre propre clé.',
          'Coût : gratuit et open source sous Apache-2.0.',
          'Plateformes : bureau Mac, Windows et Linux, plus iPhone et web pour Spaces.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir Rowboat',
        content: [
          '**Téléchargez l’application de bureau depuis GitHub Releases ou le site de Rowboat ; des versions existent pour Mac, Windows et Linux.**',
        ],
        columns: [
          'Élément',
          'Lien',
        ],
        rows: [
          {
            'Élément': 'Application de bureau',
            Lien: '[GitHub Releases](https://github.com/rowboatlabs/rowboat/releases/latest)',
          },
          {
            'Élément': 'Site web',
            Lien: '[rowboatlabs.com](https://www.rowboatlabs.com)',
          },
          {
            'Élément': 'Application iPhone (Spaces)',
            Lien: '[App Store](https://apps.apple.com/us/app/rowboat-spaces/id6818016444)',
          },
          {
            'Élément': 'Application web (Spaces)',
            Lien: '[spaces.rowboatlabs.com](https://spaces.rowboatlabs.com)',
          },
          {
            'Élément': 'Politique de confidentialité',
            Lien: '[Politique de confidentialité de Rowboat Labs](https://www.iubenda.com/privacy-policy/45855939)',
          },
          {
            'Élément': 'Code source',
            Lien: '[GitHub](https://github.com/rowboatlabs/rowboat)',
          },
        ],
        note: 'La version 1.0.9, dernière version stable, inclut un .dmg pour les Mac Intel et Apple silicon, un installateur pour Windows et des fichiers .deb, .rpm, .zip et Flatpak pour Linux. Le tag plus récent 1.1.1 est marqué comme préversion et ne liste aucun fichier Mac. Le README ne donne aucune commande Homebrew ou npm ; la compilation depuis les sources demande Node 22 ou 24.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'En bref',
        columns: [
          'Attribut',
          'Rowboat',
        ],
        rows: [
          {
            Attribut: 'Version',
            Rowboat: '1.0.9 stable, publiée le 11 novembre 2026',
          },
          {
            Attribut: 'Dernière mise à jour amont',
            Rowboat: '3 décembre 2026',
          },
          {
            Attribut: 'Type',
            Rowboat: 'Application de bureau, plus web et iPhone pour Spaces',
          },
          {
            Attribut: 'Exécution',
            Rowboat: 'Hybride, local d’abord',
          },
          {
            Attribut: 'Compatible LLM locaux',
            Rowboat: 'Oui, Ollama, LM Studio, Rapid-MLX',
          },
          {
            Attribut: 'Plateforme',
            Rowboat: 'Mac, Windows, Linux, iOS, web',
          },
          {
            Attribut: 'Licence',
            Rowboat: 'Apache-2.0',
          },
          {
            Attribut: 'Prix',
            Rowboat: 'Gratuit',
          },
        ],
      },
      whatIs: {
        id: 'what-is-rowboat',
        title: 'Qu’est-ce que Rowboat',
        content: [
          '**Rowboat entretient un graphe de connaissances durable de vos e-mails, réunions, conversations Slack et d’assistant sous forme de notes Markdown liées entre elles, puis s’en sert pour rédiger des réponses, prendre des notes de réunion et exécuter des tâches d’arrière-plan.** D’après sa politique de confidentialité, il est édité par Rowboat Labs Inc, à San Francisco, et le README affiche un badge Y Combinator. Le README met désormais en avant « Rowboats », une discussion de groupe où vous et des agents IA travaillez ensemble dans des Spaces partagés ; ce test se concentre sur l’assistant personnel de l’application de bureau.',
          'Parmi les fonctions listées dans le README :',
        ],
        items: [
          'Un client e-mail qui trie les messages importants et rédige des réponses à partir de votre contexte de travail.',
          'Un preneur de notes de réunion local qui écrit un résumé Markdown et met à jour le graphe de connaissances.',
          'Des agents d’arrière-plan qui s’exécutent à l’arrivée d’un e-mail ou selon un calendrier.',
          'Un navigateur intégré, séparé de votre navigateur principal, et un mode Code qui pilote Claude Code ou Codex.',
          'Spaces : des salons partagés pour personnes et agents, sur le web, l’iPhone et le bureau.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'Local d’abord, cloud là où vous le choisissez',
        content: [
          '**L’assistant personnel tourne sur votre machine, et le README indique que toutes les données personnelles sont stockées localement en Markdown simple, que vous pouvez inspecter, modifier, sauvegarder ou supprimer.** Le graphe de connaissances, les notes et les résumés de réunion vivent dans ce coffre ; changer de modèle ne déplace donc pas vos données.',
          'Vous choisissez le modèle : local via Ollama, LM Studio ou Rapid-MLX, ou hébergé avec votre propre clé d’API ou fournisseur. Le README présente Rapid-MLX sur Apple silicon comme une configuration locale. Le modèle choisi détermine où votre texte est traité, et le README précise que les outils que vous activez peuvent contacter leurs services configurés.',
          'Certaines parties sont hébergées par conception. Spaces, la fonction d’équipe, tourne sur des serveurs hébergés une fois connecté avec un compte Google ou Microsoft, et le code serveur, appelé Harbor, est open source si vous préférez l’héberger vous-même. L’entrée et la sortie vocales, la recherche web et les outils externes sont facultatifs et demandent vos propres clés d’API. Une note de version mentionne un interrupteur d’analyses d’usage anonymes dans les Réglages.',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: 'Utiliser Rowboat avec un modèle local',
        content: [
          '**Pour orienter Rowboat vers un modèle local, il faut un serveur de modèle et un réglage de fournisseur.** Ces étapes résument l’exemple Rapid-MLX du README ; nous ne les avons pas exécutées.',
        ],
        numberedItems: [
          'Installez un serveur d’inférence local comme Ollama, LM Studio ou Rapid-MLX.',
          'Pour Rapid-MLX sur Apple silicon, installez-le avec `pip install rapid-mlx`.',
          'Lancez un modèle de chat compatible avec les outils, par exemple avec `rapid-mlx serve qwen3.5-4b-4bit`.',
          'Dans Rowboat, connectez le serveur via le fournisseur OpenAI-Compatible.',
        ],
        note: 'Le README indique que le modèle de chat doit gérer les outils. Nous n’avons trouvé aucune exigence de RAM ; elle dépend du modèle que vous exécutez.',
      },
      pricing: {
        id: 'pricing',
        title: 'Prix et licence',
        content: [
          '**Rowboat est gratuit et open source sous licence Apache-2.0.** Le README dit : « Free. Bring your own agents or spin up hosted ones. » Nous n’avons trouvé aucune formule tarifaire, et les frais d’un fournisseur de modèle hébergé que vous connectez sont distincts.',
          'Pour obtenir un serveur Spaces hébergé, le README précise que vous vous connectez avec un compte Rowboat via Google ou Microsoft.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Rowboat face aux alternatives',
        content: [
          'Ces quatre fiches de l’annuaire sont aussi des assistants de bureau qui exploitent le contexte de votre ordinateur.',
        ],
        columns: [
          'Application',
          'Forme',
          'Prix et licence',
          'Différence clé',
        ],
        rows: [
          {
            Application: 'Rowboat',
            Forme: 'App de bureau, Spaces sur web et iPhone',
            'Prix et licence': 'Gratuit, Apache-2.0',
            'Différence clé': 'Graphe de connaissances issu des e-mails et réunions',
          },
          {
            Application: '[Sentient OS](/fr/power-local-llm/sentient-os-review)',
            Forme: 'App Mac',
            'Prix et licence': 'Gratuit, AGPL-3.0',
            'Différence clé': 'Lecture sur l’appareil, puis votre modèle',
          },
          {
            Application: '[Halo](/fr/power-local-llm/halo-review)',
            Forme: 'App de bureau',
            'Prix et licence': 'Gratuit, MIT',
            'Différence clé': 'Chat, agents de code, navigateur IA',
          },
          {
            Application: '[Screenpipe](/fr/power-local-llm/screenpipe-review)',
            Forme: 'App de bureau',
            'Prix et licence': 'Freemium, code consultable',
            'Différence clé': 'Historique d’écran et d’audio consultable',
          },
          {
            Application: '[Dayflow](/fr/power-local-llm/dayflow-review)',
            Forme: 'App Mac',
            'Prix et licence': 'Freemium, MIT',
            'Différence clé': 'Chronologie de votre journée de travail',
          },
        ],
        note: 'Les détails sur les autres outils viennent de nos fiches d’annuaire et de leurs recherches et peuvent changer ; vérifiez chaque projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il un compte Rowboat pour l’assistant personnel ?',
            a: 'Le README cite un compte Rowboat, avec connexion Google ou Microsoft, comme moyen de créer un serveur Spaces hébergé. Il ne dit pas que l’assistant local en exige un, et nous ne l’avons pas testé.',
          },
          {
            q: 'Fonctionne-t-il avec Gmail et Outlook ?',
            a: 'Le README documente Gmail, Agenda et Drive via un guide de configuration Google, et les notes de version 1.0.9 mentionnent la synchronisation Outlook et Granola.',
          },
          {
            q: 'Que sont les onglets Spaces et Local ?',
            a: 'D’après les notes de version 1.0.9, l’application de bureau s’ouvre sur Spaces pour les salons partagés avec personnes et agents, et un onglet Local contient votre assistant personnel.',
          },
          {
            q: 'Quels agents de code peut-il piloter ?',
            a: 'Le README indique que le mode Code exécute des agents de code en parallèle avec Claude Code ou Codex, et que Spaces peut lancer des agents Hermes ou OpenClaw en un clic.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Rowboat mérite d’être essayé si vous voulez un assistant qui construit un graphe de connaissances lisible à partir de vos e-mails et réunions et le garde dans des fichiers Markdown qui vous appartiennent.',
          'Commencez par le coffre Markdown local et un modèle local, n’ajoutez les éléments hébergés comme Spaces que là où vous le souhaitez, et vérifiez quelle version contient le fichier pour votre système, car le tag le plus récent n’a pas de build Mac. Nous n’avons pas testé l’application nous-mêmes.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Site de Rowboat Labs](https://www.rowboatlabs.com/) — page produit.',
          '[Rowboat sur GitHub](https://github.com/rowboatlabs/rowboat) — README, licence Apache-2.0, activité.',
          '[Version v1.0.9](https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9) — dernière version stable, date, fichiers, notes.',
          '[Version v1.1.1](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.1) — préversion la plus récente, fichiers.',
          '[Politique de confidentialité de Rowboat Labs](https://www.iubenda.com/privacy-policy/45855939) — responsable du traitement, services d’analyse.',
          '[Fichier de licence Apache-2.0](https://github.com/rowboatlabs/rowboat/blob/main/LICENSE) — texte de la licence.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Test de Sentient OS](/fr/power-local-llm/sentient-os-review) — une IA Mac sur l’appareil avec le modèle de votre choix.',
          '[Test de Halo](/fr/power-local-llm/halo-review) — un poste de travail IA de bureau avec agents.',
          '[Avis sur Screenpipe](/fr/power-local-llm/screenpipe-review) — un historique consultable de votre écran et de votre audio.',
          '[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale.',
        ],
      },
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-03',
    dateModified: '2026-12-03',
    next_refresh_due: '2027-06-03',
    theme: 'Overview & Reference',
    heroImage: '/images/rowboat-review-hero-ja.webp',
    title: 'Rowboatレビュー：ローカルのナレッジグラフを持つAI同僚',
    seoTitle: 'Rowboatレビュー：ローカルのナレッジグラフを持つAI同僚',
    intro: 'Rowboatは、メール・会議・プロジェクトを支援し、知識をMarkdownとしてお使いのコンピュータに保存するオープンソースのAI同僚です。このレビューでは、入手方法、ローカルに残るもの、ローカルまたはホスト型モデルを選べる箇所、最初に確認したい点を紹介します。',
    metaDescription: 'Rowboatのレビュー。メールと会議を扱うオープンソースのAI同僚で、ナレッジグラフはローカルのMarkdownとして保存され、モデルはローカルかホスト型を選べます。実機テストは未実施です。',
    twitterDescription: 'Rowboatレビュー：ナレッジグラフをMarkdownとして自分のマシンに保存し、ローカルまたはホスト型モデルを選べるオープンソースのAI同僚です。',
    audience: 'メールや会議から学び、メモを自分のファイルに残すAIアシスタントを求める人。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Rowboat review',
    targetKeywords: [
      'rowboat レビュー',
      'rowboat ai',
      'rowboat aiコワーカー',
      'rowboat ナレッジグラフ',
      'ローカルaiメールアシスタント',
      'rowboat ollama',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rowboatは、メール・会議・メモを、お使いのコンピュータ上にプレーンなMarkdownとして保存するナレッジグラフに取り込むオープンソースのAI同僚で、考える役をローカルモデルとホスト型モデルのどちらにするかは自分で選べます。** 当サイトでは「ハイブリッド（ローカル優先）」に分類します。個人アシスタントは自分のマシンで動き、チーム機能のSpacesはホスト型サーバーを使います。このレビューはバージョン1.0.9が対象で、プロジェクトの公開ページとリポジトリに基づいており、実機テストは行っていません。',
    quickAnswerTop: {
      ja: {
        question: 'Rowboatはローカルaiアプリですか？',
        answer: '個人アシスタントに関しては大部分がそうです。READMEによれば、デスクトップアプリとMarkdownの知識は自分のマシンに残り、モデルもローカルにできます。共有のSpacesはサーバー上で動きます。',
        bullets: [
          'ローカルモデルにはOllama、LM Studio、Rapid-MLXを選ぶか、ホスト型プロバイダのAPIキーを使います。',
          'Gmail、カレンダー、Driveは、Google設定ガイドに沿って接続します。',
          'デスクトップアプリでは、Localタブが個人アシスタント、Spacesがチームでの作業用です。',
        ],
        updatedDate: '2026-12-03',
      },
    },
    toc: [
      {
        label: '簡単な回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Rowboatの入手',
        anchor: 'get-it',
      },
      {
        label: '概要一覧',
        anchor: 'at-a-glance',
      },
      {
        label: 'Rowboatとは',
        anchor: 'what-is-rowboat',
      },
      {
        label: 'ローカル優先',
        anchor: 'local-first',
      },
      {
        label: 'ローカルモデルの設定',
        anchor: 'local-model-setup',
      },
      {
        label: '料金',
        anchor: 'pricing',
      },
      {
        label: '代替アプリ',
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
        id: 'key-takeaways',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Rowboatはメールと会議を読み取り、相互にリンクされたMarkdownのメモにして、その文脈で返信の下書きやバックグラウンド作業を行います。',
          },
          {
            type: 'plain-terms',
            text: 'READMEによれば、メモはお使いのコンピュータ上のファイルにあり、それを読むAIモデルは自分で決められます。',
          },
        ],
        items: [
          '自分のマシン上：デスクトップアプリがメールと会議からナレッジグラフを作ります。',
          '自分のファイル：メモは読み、編集し、バックアップできるプレーンなMarkdownです。',
          '自分のモデル：Ollama、LM Studio、Rapid-MLXでローカルに、または自分のキーでホスト型に。',
          '費用：Apache-2.0で無料のオープンソース。',
          '対応：Mac・Windows・Linuxのデスクトップ、Spaces用のiPhoneとWeb。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Rowboatの入手',
        content: [
          '**デスクトップアプリはGitHub ReleasesまたはRowboatのサイトからダウンロードします。Mac、Windows、Linux向けのビルドがあります。**',
        ],
        columns: [
          '項目',
          'リンク',
        ],
        rows: [
          {
            '項目': 'デスクトップアプリ',
            'リンク': '[GitHub Releases](https://github.com/rowboatlabs/rowboat/releases/latest)',
          },
          {
            '項目': '公式サイト',
            'リンク': '[rowboatlabs.com](https://www.rowboatlabs.com)',
          },
          {
            '項目': 'iPhoneアプリ（Spaces）',
            'リンク': '[App Store](https://apps.apple.com/us/app/rowboat-spaces/id6818016444)',
          },
          {
            '項目': 'Webアプリ（Spaces）',
            'リンク': '[spaces.rowboatlabs.com](https://spaces.rowboatlabs.com)',
          },
          {
            '項目': 'プライバシーポリシー',
            'リンク': '[Rowboat Labsのプライバシーポリシー](https://www.iubenda.com/privacy-policy/45855939)',
          },
          {
            '項目': 'ソースコード',
            'リンク': '[GitHub](https://github.com/rowboatlabs/rowboat)',
          },
        ],
        note: '最新の安定版であるバージョン1.0.9には、IntelおよびApple silicon用Macの.dmg、Windows用インストーラ、Linux用の.deb・.rpm・.zip・Flatpakファイルが含まれています。より新しい1.1.1タグはプレリリースとされ、Mac用ファイルは掲載されていません。READMEにHomebrewやnpmのコマンドはなく、ソースからのビルドにはNode 22または24が必要です。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '概要一覧',
        columns: [
          '項目',
          'Rowboat',
        ],
        rows: [
          {
            '項目': 'バージョン',
            Rowboat: '1.0.9（安定版、2026年11月11日リリース）',
          },
          {
            '項目': '最終アップデート',
            Rowboat: '2026年12月3日',
          },
          {
            '項目': '種類',
            Rowboat: 'デスクトップアプリ（Spaces用のWebとiPhoneあり）',
          },
          {
            '項目': '動作方式',
            Rowboat: 'ハイブリッド（ローカル優先）',
          },
          {
            '項目': 'ローカルLLM対応',
            Rowboat: '対応（Ollama、LM Studio、Rapid-MLX）',
          },
          {
            '項目': '対応環境',
            Rowboat: 'Mac、Windows、Linux、iOS、Web',
          },
          {
            '項目': 'ライセンス',
            Rowboat: 'Apache-2.0',
          },
          {
            '項目': '価格',
            Rowboat: '無料',
          },
        ],
      },
      whatIs: {
        id: 'what-is-rowboat',
        title: 'Rowboatとは',
        content: [
          '**Rowboatは、メール、会議、Slack、アシスタントとの会話を、相互リンクされたMarkdownのメモとして長期的なナレッジグラフにまとめ、返信の下書き、会議メモの作成、バックグラウンド作業に使います。** プライバシーポリシーによれば開発元はサンフランシスコのRowboat Labs Incで、READMEにはY Combinatorのバッジが表示されています。READMEは現在、AIエージェントと一緒に共有Spacesで作業するグループチャット「Rowboats」を前面に出していますが、このレビューではデスクトップアプリの個人アシスタントに焦点を当てます。',
          'READMEに挙げられている機能には次のものがあります。',
        ],
        items: [
          '重要なメールを仕分け、仕事の文脈から返信の下書きを作るメールクライアント。',
          'Markdownの要約を書き、ナレッジグラフを更新するローカルの会議ノートテイカー。',
          '新着メールやスケジュールで動くバックグラウンドエージェント。',
          'メインのブラウザーとは分離された内蔵ブラウザーと、Claude CodeやCodexを操作するCodeモード。',
          'Spaces：人とエージェントのための共有ルームで、Web、iPhone、デスクトップで使えます。',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'ローカル優先、クラウドは自分で選択',
        content: [
          '**個人アシスタントは自分のマシンで動き、READMEによれば個人データはすべて、確認・編集・バックアップ・削除できるプレーンなMarkdownとしてローカルに保存されます。** ナレッジグラフ、メモ、会議の要約はそのボールト内にあるため、モデルを切り替えてもデータは移動しません。',
          'モデルは自分で選べます。Ollama、LM Studio、Rapid-MLX経由のローカルモデルか、自分のAPIキーやプロバイダを使うホスト型モデルです。READMEでは、Apple silicon上のRapid-MLXがローカル構成の一例として示されています。選んだモデルによってテキストが処理される場所が決まり、READMEは、有効にしたツールが設定済みのサービスに接続する場合があると述べています。',
          '一部は設計上ホスト型です。チーム機能のSpacesは、GoogleまたはMicrosoftのアカウントでサインインするとホスト型サーバー上で動き、サーバーのコード「Harbor」はセルフホストしたい場合に向けてオープンソースです。音声入力・出力、Web検索、外部ツールは任意で、自分のAPIキーが必要です。リリースノートには、設定内の匿名の利用状況分析のスイッチが記載されています。',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: 'Rowboatでローカルモデルを使う',
        content: [
          '**Rowboatをローカルモデルに向けるには、モデルサーバーとプロバイダの設定が1つ必要です。** 以下の手順はREADMEのRapid-MLXの例を要約したもので、当サイトでは実行していません。',
        ],
        numberedItems: [
          'Ollama、LM Studio、Rapid-MLXなどのローカル推論サーバーをインストールします。',
          'Apple silicon上のRapid-MLXは、`pip install rapid-mlx`でインストールします。',
          'ツール対応のチャットモデルを、たとえば`rapid-mlx serve qwen3.5-4b-4bit`で起動します。',
          'Rowboatで、OpenAI-Compatibleプロバイダ経由でサーバーを接続します。',
        ],
        note: 'READMEは、チャットモデルがツールに対応している必要があるとしています。RAMの要件の記載は見つからず、実行するモデルによって異なります。',
      },
      pricing: {
        id: 'pricing',
        title: '料金とライセンス',
        content: [
          '**RowboatはApache-2.0ライセンスの無料オープンソースです。** READMEには「Free. Bring your own agents or spin up hosted ones.」とあります。料金プランは見つからず、接続するホスト型モデルプロバイダの料金は別途かかります。',
          'ホスト型のSpacesサーバーを得るには、READMEによればGoogleまたはMicrosoft経由でRowboatアカウントにサインインします。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Rowboatと代替アプリの比較',
        content: [
          'ディレクトリ内の次の4件も、コンピュータの文脈を扱うデスクトップ向けアシスタントです。',
        ],
        columns: [
          'アプリ',
          '形態',
          '価格とライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': 'Rowboat',
            '形態': 'デスクトップアプリ（SpacesはWebとiPhone）',
            '価格とライセンス': '無料、Apache-2.0',
            '主な違い': 'メールと会議からナレッジグラフ',
          },
          {
            'アプリ': '[Sentient OS](/ja/power-local-llm/sentient-os-review)',
            '形態': 'Macアプリ',
            '価格とライセンス': '無料、AGPL-3.0',
            '主な違い': '端末で読み取り、その後は選んだモデル',
          },
          {
            'アプリ': '[Halo](/ja/power-local-llm/halo-review)',
            '形態': 'デスクトップアプリ',
            '価格とライセンス': '無料、MIT',
            '主な違い': 'チャット、コーディング、AIブラウザ',
          },
          {
            'アプリ': '[Screenpipe](/ja/power-local-llm/screenpipe-review)',
            '形態': 'デスクトップアプリ',
            '価格とライセンス': 'フリーミアム、ソース公開',
            '主な違い': '画面と音声の履歴を検索',
          },
          {
            'アプリ': '[Dayflow](/ja/power-local-llm/dayflow-review)',
            '形態': 'Macアプリ',
            '価格とライセンス': 'フリーミアム、MIT',
            '主な違い': '仕事の一日をタイムライン化',
          },
        ],
        note: '他のツールの詳細は当サイトのディレクトリ項目とその調査に基づくもので、変更される場合があります。各プロジェクトでご確認ください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '個人アシスタントにRowboatアカウントは必要ですか？',
            a: 'READMEは、ホスト型Spacesサーバーを作る方法として、GoogleまたはMicrosoftでサインインするRowboatアカウントを挙げています。ローカルのアシスタントにそれが必要とは書かれておらず、当サイトでは試していません。',
          },
          {
            q: 'GmailやOutlookで使えますか？',
            a: 'READMEはGoogle設定ガイドでGmail、カレンダー、Driveの接続を説明しており、1.0.9のリリースノートにはOutlookとGranolaの同期への言及があります。',
          },
          {
            q: 'SpacesとLocalのタブとは何ですか？',
            a: '1.0.9のリリースノートによれば、デスクトップアプリは人とエージェントの共有ルームであるSpacesで開き、Localタブに個人アシスタントがあります。',
          },
          {
            q: 'どのコーディングエージェントを操作できますか？',
            a: 'READMEによれば、CodeモードはClaude CodeまたはCodexで複数のコーディングエージェントを並行して動かし、SpacesではHermesやOpenClawのエージェントをワンクリックで起動できます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          'メールと会議から読みやすいナレッジグラフを作り、自分のMarkdownファイルに保存するアシスタントを求めるなら、Rowboatは試す価値があります。',
          'まずローカルのMarkdownボールトとローカルモデルから始め、Spacesなどのホスト型の部分は必要なところだけ加えましょう。最新のタグにはMac用ビルドがないため、お使いのシステム用ファイルがあるリリースを確認してください。なお、当サイトではこのアプリを実際には試していません。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Rowboat Labsのサイト](https://www.rowboatlabs.com/) — 製品ページ。',
          '[GitHubのRowboat](https://github.com/rowboatlabs/rowboat) — README、Apache-2.0ライセンス、更新状況。',
          '[リリースv1.0.9](https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9) — 最新の安定版、日付、ファイル、ノート。',
          '[リリースv1.1.1](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.1) — 最新のプレリリース、ファイル。',
          '[Rowboat Labsのプライバシーポリシー](https://www.iubenda.com/privacy-policy/45855939) — データ管理者、分析サービス。',
          '[Apache-2.0ライセンスファイル](https://github.com/rowboatlabs/rowboat/blob/main/LICENSE) — ライセンス本文。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Sentient OSレビュー](/ja/power-local-llm/sentient-os-review) — モデルを選べるMac向けオンデバイスAI。',
          '[Haloレビュー](/ja/power-local-llm/halo-review) — エージェント付きのデスクトップAIワークステーション。',
          '[Screenpipeレビュー](/ja/power-local-llm/screenpipe-review) — 画面と音声の履歴を検索できるアプリ。',
          '[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。',
        ],
      },
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-03',
    dateModified: '2026-12-03',
    next_refresh_due: '2027-06-03',
    theme: 'Overview & Reference',
    heroImage: '/images/rowboat-review-hero-zh.webp',
    title: 'Rowboat 评测：拥有本地知识图谱的 AI 同事',
    seoTitle: 'Rowboat 评测：拥有本地知识图谱的 AI 同事，模型自选',
    intro: 'Rowboat 是一款开源的 AI 同事，协助处理邮件、会议和项目，并把知识以 Markdown 形式保存在你的电脑上。本评测介绍获取方式、哪些内容留在本地、哪些地方可以选择本地或托管模型，以及开始前先核对什么。',
    metaDescription: 'Rowboat 评测：协助处理邮件和会议的开源 AI 同事，知识图谱以本地 Markdown 保存，模型可选本地或托管，并介绍获取方式与需先核对的事项。未做实际测试。',
    twitterDescription: 'Rowboat 评测：开源 AI 同事，知识图谱以 Markdown 保存在你的电脑上，模型可自选本地或托管。',
    audience: '希望 AI 助手从自己的邮件和会议中学习，并把笔记保存在自己文件里的人。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Rowboat review',
    targetKeywords: [
      'rowboat 评测',
      'rowboat ai',
      'rowboat ai 同事',
      'rowboat 知识图谱',
      '本地 ai 邮件助手',
      'rowboat ollama',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rowboat 是一款开源的 AI 同事，把你的邮件、会议和笔记整理进以纯 Markdown 保存在你电脑上的知识图谱，由本地模型还是托管模型来思考，由你选择。** 我们将其归为混合型、本地优先：个人助手在你的机器上运行，团队功能 Spaces 则使用托管服务器。本评测针对 1.0.9 版，依据项目的公开页面和代码仓库，未做实际测试。',
    quickAnswerTop: {
      zh: {
        question: 'Rowboat 是本地 AI 应用吗？',
        answer: '就个人助手而言大体是：据 README，桌面应用及其 Markdown 知识留在你的机器上，模型也可以是本地的。共享的 Spaces 运行在服务器上。',
        bullets: [
          '本地模型可选 Ollama、LM Studio 或 Rapid-MLX，也可使用托管提供商的 API 密钥。',
          'Gmail、日历和云端硬盘通过 Google 设置指南连接。',
          '在桌面应用中，Local 标签页是你的个人助手，Spaces 用于团队协作。',
        ],
        updatedDate: '2026-12-03',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '获取Rowboat',
        anchor: 'get-it',
      },
      {
        label: '一览',
        anchor: 'at-a-glance',
      },
      {
        label: 'Rowboat是什么',
        anchor: 'what-is-rowboat',
      },
      {
        label: '本地优先',
        anchor: 'local-first',
      },
      {
        label: '本地模型设置',
        anchor: 'local-model-setup',
      },
      {
        label: '价格',
        anchor: 'pricing',
      },
      {
        label: '替代方案',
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
        id: 'key-takeaways',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Rowboat 读取你的邮件和会议，把它们整理成相互链接的 Markdown 笔记，并借助这些上下文起草回复、运行后台任务。',
          },
          {
            type: 'plain-terms',
            text: '据 README，你的笔记保存在电脑上的文件里，由哪个 AI 模型来读取，由你决定。',
          },
        ],
        items: [
          '在你的机器上：桌面应用根据邮件和会议构建知识图谱。',
          '你的文件：笔记是可阅读、可编辑、可备份的纯 Markdown。',
          '你的模型：通过 Ollama、LM Studio 或 Rapid-MLX 本地运行，或用自己的密钥使用托管模型。',
          '费用：免费，Apache-2.0 开源。',
          '平台：Mac、Windows、Linux 桌面端，Spaces 另有 iPhone 和网页版。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取Rowboat',
        content: [
          '**从 GitHub Releases 或 Rowboat 官网下载桌面应用；提供 Mac、Windows 和 Linux 版本。**',
        ],
        columns: [
          '项目',
          '链接',
        ],
        rows: [
          {
            '项目': '桌面应用',
            '链接': '[GitHub Releases](https://github.com/rowboatlabs/rowboat/releases/latest)',
          },
          {
            '项目': '官方网站',
            '链接': '[rowboatlabs.com](https://www.rowboatlabs.com)',
          },
          {
            '项目': 'iPhone 应用（Spaces）',
            '链接': '[App Store](https://apps.apple.com/us/app/rowboat-spaces/id6818016444)',
          },
          {
            '项目': '网页应用（Spaces）',
            '链接': '[spaces.rowboatlabs.com](https://spaces.rowboatlabs.com)',
          },
          {
            '项目': '隐私政策',
            '链接': '[Rowboat Labs 隐私政策](https://www.iubenda.com/privacy-policy/45855939)',
          },
          {
            '项目': '源代码',
            '链接': '[GitHub](https://github.com/rowboatlabs/rowboat)',
          },
        ],
        note: '最新稳定版 1.0.9 包含适用于 Intel 和 Apple 芯片 Mac 的 .dmg、Windows 安装程序，以及 Linux 的 .deb、.rpm、.zip 和 Flatpak 文件。更新的 1.1.1 标签标记为预发布版，未列出 Mac 文件。README 没有给出 Homebrew 或 npm 命令；从源码构建需要 Node 22 或 24。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '一览',
        columns: [
          '属性',
          'Rowboat',
        ],
        rows: [
          {
            '属性': '版本',
            Rowboat: '1.0.9 稳定版，2026年11月11日发布',
          },
          {
            '属性': '上游最近更新',
            Rowboat: '2026年12月3日',
          },
          {
            '属性': '类型',
            Rowboat: '桌面应用，Spaces 另有网页和 iPhone 版',
          },
          {
            '属性': '运行方式',
            Rowboat: '混合型，本地优先',
          },
          {
            '属性': '支持本地 LLM',
            Rowboat: '是，Ollama、LM Studio、Rapid-MLX',
          },
          {
            '属性': '平台',
            Rowboat: 'Mac、Windows、Linux、iOS、网页',
          },
          {
            '属性': '许可证',
            Rowboat: 'Apache-2.0',
          },
          {
            '属性': '价格',
            Rowboat: '免费',
          },
        ],
      },
      whatIs: {
        id: 'what-is-rowboat',
        title: 'Rowboat是什么',
        content: [
          '**Rowboat 把你的邮件、会议、Slack 和助手对话整理成相互反向链接的 Markdown 笔记，形成长期积累的知识图谱，并用它起草回复、记录会议笔记、运行后台任务。** 据其隐私政策，开发方是位于旧金山的 Rowboat Labs Inc，README 中带有 Y Combinator 徽章。README 现在以“Rowboats”开篇，这是一个让你与 AI 智能体在共享 Spaces 中协作的群聊；本评测聚焦桌面应用中的个人助手。',
          'README 列出的功能包括：',
        ],
        items: [
          '邮件客户端：整理重要邮件，并根据你的工作上下文起草回复。',
          '本地会议记录器：生成 Markdown 摘要并更新知识图谱。',
          '后台智能体：在收到新邮件或按计划时运行。',
          '与主浏览器隔离的内置浏览器，以及驱动 Claude Code 或 Codex 的 Code 模式。',
          'Spaces：供人和智能体使用的共享空间，支持网页、iPhone 和桌面端。',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: '本地优先，云端由你选择',
        content: [
          '**个人助手在你的机器上运行，README 称所有个人数据都以纯 Markdown 形式保存在本地，你可以查看、编辑、备份或删除。** 知识图谱、笔记和会议摘要都在这个资料库里，所以更换模型不会移动你的数据。',
          '模型由你选择：通过 Ollama、LM Studio 或 Rapid-MLX 使用本地模型，或使用自己的 API 密钥或提供商的托管模型。README 以 Apple 芯片上的 Rapid-MLX 作为一种本地配置示例。你选的模型决定文本在哪里处理，README 也提示，你启用的工具可能会联系其配置的服务。',
          '有些部分在设计上就是托管的。团队功能 Spaces 在你用 Google 或 Microsoft 账户登录后运行在托管服务器上，服务器代码名为 Harbor，若想自行托管也是开源的。语音输入输出、网页搜索和外部工具是可选项，需要你自己的 API 密钥。一份版本说明提到，设置中有匿名使用分析开关。',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: '用本地模型运行Rowboat',
        content: [
          '**让 Rowboat 使用本地模型，需要一个模型服务器和一项提供商设置。** 以下步骤概括了 README 中的 Rapid-MLX 示例，我们没有实际运行。',
        ],
        numberedItems: [
          '安装本地推理服务器，例如 Ollama、LM Studio 或 Rapid-MLX。',
          '在 Apple 芯片上使用 Rapid-MLX 时，用 `pip install rapid-mlx` 安装。',
          '启动支持工具调用的聊天模型，例如运行 `rapid-mlx serve qwen3.5-4b-4bit`。',
          '在 Rowboat 中通过 OpenAI-Compatible 提供商连接该服务器。',
        ],
        note: 'README 称聊天模型应支持工具调用。我们没有找到内存要求，具体取决于你运行的模型。',
      },
      pricing: {
        id: 'pricing',
        title: '价格与许可',
        content: [
          '**Rowboat 免费，以 Apache-2.0 许可证开源。** README 写道：“Free. Bring your own agents or spin up hosted ones.”我们没有找到定价档位，你所连接的托管模型提供商如有收费，另行计算。',
          '要获得托管的 Spaces 服务器，README 称需要通过 Google 或 Microsoft 登录 Rowboat 账户。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Rowboat 与替代方案对比',
        content: [
          '目录中的这四款也是利用电脑上下文工作的桌面助手。',
        ],
        columns: [
          '应用',
          '形态',
          '价格与许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': 'Rowboat',
            '形态': '桌面应用，Spaces 有网页和 iPhone 版',
            '价格与许可': '免费，Apache-2.0',
            '主要区别': '由邮件和会议生成知识图谱',
          },
          {
            '应用': '[Sentient OS](/zh/power-local-llm/sentient-os-review)',
            '形态': 'Mac 应用',
            '价格与许可': '免费，AGPL-3.0',
            '主要区别': '先在设备上阅读，再用你的模型',
          },
          {
            '应用': '[Halo](/zh/power-local-llm/halo-review)',
            '形态': '桌面应用',
            '价格与许可': '免费，MIT',
            '主要区别': '聊天、编程智能体、AI 浏览器',
          },
          {
            '应用': '[Screenpipe](/zh/power-local-llm/screenpipe-review)',
            '形态': '桌面应用',
            '价格与许可': '免费增值，源码可见',
            '主要区别': '可搜索的屏幕与音频历史',
          },
          {
            '应用': '[Dayflow](/zh/power-local-llm/dayflow-review)',
            '形态': 'Mac 应用',
            '价格与许可': '免费增值，MIT',
            '主要区别': '工作日时间线',
          },
        ],
        note: '其他工具的详情来自我们的目录条目及其调研，可能变化；请自行核对各项目。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '个人助手需要 Rowboat 账户吗？',
            a: 'README 把使用 Google 或 Microsoft 登录的 Rowboat 账户列为创建托管 Spaces 服务器的方式，并未说本地助手必须有账户，我们也没有测试。',
          },
          {
            q: '能配合 Gmail 和 Outlook 使用吗？',
            a: 'README 通过 Google 设置指南说明了 Gmail、日历和云端硬盘的连接，1.0.9 版本说明提到了 Outlook 和 Granola 同步。',
          },
          {
            q: 'Spaces 和 Local 标签页是什么？',
            a: '据 1.0.9 版本说明，桌面应用默认打开 Spaces（供人与智能体使用的共享空间），Local 标签页则是你的个人助手。',
          },
          {
            q: '它能驱动哪些编码智能体？',
            a: 'README 称 Code 模式可并行运行 Claude Code 或 Codex 编码智能体，Spaces 中还能一键启动 Hermes 或 OpenClaw 智能体。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '如果你想要一个能从邮件和会议中构建易读知识图谱，并把它保存在你自己 Markdown 文件里的助手，Rowboat 值得一试。',
          '先从本地 Markdown 资料库和本地模型开始，只在需要的地方加入 Spaces 等托管部分，并确认哪个版本带有适合你系统的文件，因为最新标签没有 Mac 构建。我们没有亲自测试过这款应用。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Rowboat Labs 官网](https://www.rowboatlabs.com/) — 产品页面。',
          '[GitHub 上的 Rowboat](https://github.com/rowboatlabs/rowboat) — README、Apache-2.0 许可证、活跃度。',
          '[v1.0.9 版本发布](https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9) — 最新稳定版、日期、文件、说明。',
          '[v1.1.1 版本发布](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.1) — 最新预发布版、文件。',
          '[Rowboat Labs 隐私政策](https://www.iubenda.com/privacy-policy/45855939) — 数据控制方、分析服务。',
          '[Apache-2.0 许可证文件](https://github.com/rowboatlabs/rowboat/blob/main/LICENSE) — 许可证文本。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Sentient OS 评测](/zh/power-local-llm/sentient-os-review) — 可自选模型的 Mac 端侧 AI。',
          '[Halo 评测](/zh/power-local-llm/halo-review) — 带智能体的桌面 AI 工作站。',
          '[Screenpipe 点评](/zh/power-local-llm/screenpipe-review) — 可搜索的屏幕与音频历史。',
          '[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。',
        ],
      },
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-03',
    dateModified: '2026-12-03',
    next_refresh_due: '2027-06-03',
    theme: 'Overview & Reference',
    heroImage: '/images/rowboat-review-hero-pt.webp',
    title: 'Análise do Rowboat: um colega de IA com grafo de conhecimento local',
    seoTitle: 'Análise do Rowboat: colega de IA com grafo local',
    intro: 'O Rowboat é um colega de IA de código aberto para e-mails, reuniões e projetos que guarda seu conhecimento como Markdown no seu computador. Esta análise mostra como obtê-lo, o que fica local, onde você pode escolher um modelo local ou hospedado e o que conferir primeiro.',
    metaDescription: 'Análise do Rowboat: colega de IA aberto para e-mails e reuniões. O grafo fica em Markdown local; modelo local ou hospedado à sua escolha. Não testado.',
    twitterDescription: 'Análise do Rowboat: um colega de IA de código aberto cujo grafo de conhecimento vive como Markdown na sua máquina, com modelos locais ou hospedados à sua escolha.',
    audience: 'Pessoas que querem um assistente de IA que aprenda com seus e-mails e reuniões e guarde as notas em arquivos que são delas.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Rowboat review',
    targetKeywords: [
      'análise rowboat',
      'rowboat ia',
      'rowboat colega de ia',
      'rowboat grafo de conhecimento',
      'assistente de e-mail ia local',
      'rowboat ollama',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Rowboat é um colega de IA de código aberto que indexa seus e-mails, reuniões e notas em um grafo de conhecimento guardado como Markdown simples no seu computador, e você escolhe se um modelo local ou um hospedado faz o raciocínio.** Nós o classificamos como híbrido com prioridade local: o assistente pessoal roda na sua máquina, enquanto o recurso de equipe Spaces usa servidores hospedados. Esta análise cobre a versão 1.0.9 e se baseia nas páginas públicas e no repositório do projeto, não em um teste prático.',
    quickAnswerTop: {
      pt: {
        question: 'O Rowboat é um app de IA local?',
        answer: 'Em grande parte, no caso do assistente pessoal: segundo o README, o app de desktop e seu conhecimento em Markdown ficam na sua máquina, e o modelo pode ser local. Os Spaces compartilhados rodam em um servidor.',
        bullets: [
          'Escolha Ollama, LM Studio ou Rapid-MLX para um modelo local, ou use a chave de API de um provedor hospedado.',
          'Gmail, Agenda e Drive se conectam por um guia de configuração do Google.',
          'No app de desktop, a aba Local é seu assistente pessoal e Spaces serve ao trabalho em equipe.',
        ],
        updatedDate: '2026-12-03',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Como obter o Rowboat',
        anchor: 'get-it',
      },
      {
        label: 'Visão geral',
        anchor: 'at-a-glance',
      },
      {
        label: 'O que é o Rowboat',
        anchor: 'what-is-rowboat',
      },
      {
        label: 'Local primeiro',
        anchor: 'local-first',
      },
      {
        label: 'Configurar um modelo local',
        anchor: 'local-model-setup',
      },
      {
        label: 'Preço',
        anchor: 'pricing',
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
        label: 'Leitura relacionada',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'key-takeaways',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Rowboat lê seus e-mails e reuniões, transforma-os em notas Markdown interligadas e usa esse contexto para redigir respostas e executar tarefas em segundo plano.',
          },
          {
            type: 'plain-terms',
            text: 'Segundo o README, suas notas ficam em arquivos no seu computador, e você decide qual modelo de IA as lê.',
          },
        ],
        items: [
          'Na sua máquina: o app de desktop constrói um grafo de conhecimento a partir de e-mails e reuniões.',
          'Seus arquivos: notas em Markdown simples que você pode ler, editar e fazer backup.',
          'Seu modelo: local via Ollama, LM Studio ou Rapid-MLX, ou hospedado com sua própria chave.',
          'Custo: grátis e de código aberto sob Apache-2.0.',
          'Plataformas: desktop para Mac, Windows e Linux, além de iPhone e web para Spaces.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter o Rowboat',
        content: [
          '**Baixe o app de desktop no GitHub Releases ou no site do Rowboat; há versões para Mac, Windows e Linux.**',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'App de desktop',
            Link: '[GitHub Releases](https://github.com/rowboatlabs/rowboat/releases/latest)',
          },
          {
            Item: 'Site',
            Link: '[rowboatlabs.com](https://www.rowboatlabs.com)',
          },
          {
            Item: 'App para iPhone (Spaces)',
            Link: '[App Store](https://apps.apple.com/us/app/rowboat-spaces/id6818016444)',
          },
          {
            Item: 'App web (Spaces)',
            Link: '[spaces.rowboatlabs.com](https://spaces.rowboatlabs.com)',
          },
          {
            Item: 'Política de privacidade',
            Link: '[Política de privacidade da Rowboat Labs](https://www.iubenda.com/privacy-policy/45855939)',
          },
          {
            Item: 'Código-fonte',
            Link: '[GitHub](https://github.com/rowboatlabs/rowboat)',
          },
        ],
        note: 'A versão 1.0.9, a mais recente estável, inclui um .dmg para Macs Intel e Apple silicon, um instalador para Windows e arquivos .deb, .rpm, .zip e Flatpak para Linux. A tag mais nova 1.1.1 está marcada como pré-lançamento e não lista arquivo para Mac. O README não traz comando do Homebrew nem do npm; compilar a partir do código-fonte exige Node 22 ou 24.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Visão geral',
        columns: [
          'Atributo',
          'Rowboat',
        ],
        rows: [
          {
            Atributo: 'Versão',
            Rowboat: '1.0.9 estável, lançada em 11 de novembro de 2026',
          },
          {
            Atributo: 'Última atualização do projeto',
            Rowboat: '3 de dezembro de 2026',
          },
          {
            Atributo: 'Tipo',
            Rowboat: 'App de desktop, além de web e iPhone para Spaces',
          },
          {
            Atributo: 'Execução',
            Rowboat: 'Híbrida, local primeiro',
          },
          {
            Atributo: 'Funciona com LLMs locais',
            Rowboat: 'Sim, Ollama, LM Studio, Rapid-MLX',
          },
          {
            Atributo: 'Plataforma',
            Rowboat: 'Mac, Windows, Linux, iOS, web',
          },
          {
            Atributo: 'Licença',
            Rowboat: 'Apache-2.0',
          },
          {
            Atributo: 'Preço',
            Rowboat: 'Grátis',
          },
        ],
      },
      whatIs: {
        id: 'what-is-rowboat',
        title: 'O que é o Rowboat',
        content: [
          '**O Rowboat mantém um grafo de conhecimento duradouro dos seus e-mails, reuniões, Slack e conversas com o assistente como notas Markdown interligadas, e o usa para redigir respostas, fazer notas de reunião e executar tarefas em segundo plano.** Segundo a política de privacidade, ele é feito pela Rowboat Labs Inc, de San Francisco, e o README exibe um selo do Y Combinator. O README agora abre com “Rowboats”, um chat em grupo em que você e agentes de IA trabalham juntos em Spaces compartilhados; esta análise foca o assistente pessoal do app de desktop.',
          'Entre os recursos listados no README:',
        ],
        items: [
          'Um cliente de e-mail que separa as mensagens importantes e redige respostas a partir do seu contexto de trabalho.',
          'Um anotador de reuniões local que escreve um resumo em Markdown e atualiza o grafo de conhecimento.',
          'Agentes em segundo plano que rodam com um novo e-mail ou em horários programados.',
          'Um navegador embutido, separado do seu navegador principal, e um modo Code que controla o Claude Code ou o Codex.',
          'Spaces: salas compartilhadas para pessoas e agentes, na web, no iPhone e no desktop.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'Local primeiro, nuvem onde você escolher',
        content: [
          '**O assistente pessoal roda na sua máquina, e o README diz que todos os dados pessoais são guardados localmente como Markdown simples que você pode inspecionar, editar, copiar ou apagar.** O grafo de conhecimento, as notas e os resumos de reuniões ficam nesse cofre, então trocar de modelo não move seus dados.',
          'Você escolhe o modelo: locais via Ollama, LM Studio ou Rapid-MLX, ou hospedados com sua própria chave de API ou provedor. O README mostra o Rapid-MLX em Apple silicon como uma configuração local. O modelo escolhido decide onde seu texto é processado, e o README observa que as ferramentas que você ativar podem contatar os serviços configurados delas.',
          'Algumas partes são hospedadas por projeto. O Spaces, o recurso de equipe, roda em servidores hospedados depois que você entra com uma conta Google ou Microsoft, e o código do servidor, chamado Harbor, é de código aberto se você preferir hospedar por conta própria. Entrada e saída de voz, busca na web e ferramentas externas são opcionais e exigem suas próprias chaves de API. Uma nota de versão cita uma opção de análises de uso anônimas em Ajustes.',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: 'Usar o Rowboat com um modelo local',
        content: [
          '**Apontar o Rowboat para um modelo local exige um servidor de modelos e uma configuração de provedor.** Estes passos resumem o exemplo do Rapid-MLX no README; não os executamos.',
        ],
        numberedItems: [
          'Instale um servidor de inferência local, como Ollama, LM Studio ou Rapid-MLX.',
          'Para o Rapid-MLX em Apple silicon, instale-o com `pip install rapid-mlx`.',
          'Inicie um modelo de chat compatível com ferramentas, por exemplo com `rapid-mlx serve qwen3.5-4b-4bit`.',
          'No Rowboat, conecte o servidor pelo provedor OpenAI-Compatible.',
        ],
        note: 'O README diz que o modelo de chat deve ter suporte a ferramentas. Não encontramos requisito de RAM; depende do modelo que você executar.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preço e licença',
        content: [
          '**O Rowboat é grátis e de código aberto sob a licença Apache-2.0.** O README diz: “Free. Bring your own agents or spin up hosted ones.” Não encontramos planos de preço, e cobranças de um provedor de modelos hospedado que você conectar são à parte.',
          'Para obter um servidor Spaces hospedado, o README diz que você entra com uma conta Rowboat pelo Google ou pela Microsoft.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Rowboat e as alternativas',
        content: [
          'Estas quatro entradas do diretório também são assistentes de desktop que trabalham com o contexto do seu computador.',
        ],
        columns: [
          'App',
          'Formato',
          'Preço e licença',
          'Diferença principal',
        ],
        rows: [
          {
            App: 'Rowboat',
            Formato: 'App de desktop, Spaces na web e no iPhone',
            'Preço e licença': 'Grátis, Apache-2.0',
            'Diferença principal': 'Grafo de conhecimento de e-mails e reuniões',
          },
          {
            App: '[Sentient OS](/pt/power-local-llm/sentient-os-review)',
            Formato: 'App para Mac',
            'Preço e licença': 'Grátis, AGPL-3.0',
            'Diferença principal': 'Leitura no dispositivo, depois seu modelo',
          },
          {
            App: '[Halo](/pt/power-local-llm/halo-review)',
            Formato: 'App de desktop',
            'Preço e licença': 'Grátis, MIT',
            'Diferença principal': 'Chat, agentes de código, navegador com IA',
          },
          {
            App: '[Screenpipe](/pt/power-local-llm/screenpipe-review)',
            Formato: 'App de desktop',
            'Preço e licença': 'Freemium, código disponível',
            'Diferença principal': 'Histórico de tela e áudio pesquisável',
          },
          {
            App: '[Dayflow](/pt/power-local-llm/dayflow-review)',
            Formato: 'App para Mac',
            'Preço e licença': 'Freemium, MIT',
            'Diferença principal': 'Linha do tempo do seu dia de trabalho',
          },
        ],
        note: 'Os detalhes das outras ferramentas vêm das nossas entradas do diretório e de sua pesquisa e podem mudar; confira cada projeto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso de uma conta Rowboat para o assistente pessoal?',
            a: 'O README cita uma conta Rowboat, com login do Google ou da Microsoft, como forma de criar um servidor Spaces hospedado. Ele não diz que o assistente local a exija, e não testamos.',
          },
          {
            q: 'Funciona com Gmail e Outlook?',
            a: 'O README documenta Gmail, Agenda e Drive por um guia de configuração do Google, e as notas da versão 1.0.9 mencionam a sincronização com Outlook e Granola.',
          },
          {
            q: 'O que são as abas Spaces e Local?',
            a: 'Segundo as notas da versão 1.0.9, o app de desktop abre em Spaces, para salas compartilhadas com pessoas e agentes, e uma aba Local guarda seu assistente pessoal.',
          },
          {
            q: 'Quais agentes de código ele consegue controlar?',
            a: 'O README diz que o modo Code executa agentes de código em paralelo com o Claude Code ou o Codex, e que no Spaces dá para iniciar agentes Hermes ou OpenClaw com um clique.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O Rowboat vale a pena ser testado se você quer um assistente que construa um grafo de conhecimento legível a partir dos seus e-mails e reuniões e o guarde em arquivos Markdown que são seus.',
          'Comece com o cofre Markdown local e um modelo local, adicione partes hospedadas como o Spaces só onde quiser, e confira qual versão traz o arquivo para o seu sistema, já que a tag mais nova não tem build para Mac. Nós mesmos não testamos o app.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Site da Rowboat Labs](https://www.rowboatlabs.com/) — página do produto.',
          '[Rowboat no GitHub](https://github.com/rowboatlabs/rowboat) — README, licença Apache-2.0, atividade.',
          '[Versão v1.0.9](https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9) — última versão estável, data, arquivos, notas.',
          '[Versão v1.1.1](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.1) — pré-lançamento mais recente, arquivos.',
          '[Política de privacidade da Rowboat Labs](https://www.iubenda.com/privacy-policy/45855939) — controlador dos dados, serviços de análise.',
          '[Arquivo de licença Apache-2.0](https://github.com/rowboatlabs/rowboat/blob/main/LICENSE) — texto da licença.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Sentient OS](/pt/power-local-llm/sentient-os-review) — uma IA para Mac no dispositivo com o modelo que você escolher.',
          '[Análise do Halo](/pt/power-local-llm/halo-review) — uma estação de trabalho de IA para desktop com agentes.',
          '[Análise do Screenpipe](/pt/power-local-llm/screenpipe-review) — um histórico pesquisável da sua tela e do seu áudio.',
          '[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local.',
        ],
      },
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-03',
    dateModified: '2026-12-03',
    next_refresh_due: '2027-06-03',
    theme: 'Overview & Reference',
    heroImage: '/images/rowboat-review-hero-ar.webp',
    title: 'مراجعة Rowboat: زميل ذكاء اصطناعي برسم معرفي محلي',
    seoTitle: 'مراجعة Rowboat: زميل ذكاء اصطناعي برسم معرفي محلي',
    intro: 'Rowboat زميل ذكاء اصطناعي مفتوح المصدر للبريد والاجتماعات والمشاريع، يحفظ معرفته بصيغة Markdown على حاسوبك. تعرض هذه المراجعة طريقة الحصول عليه، وما يبقى محليًا، وأين يمكنك اختيار نموذج محلي أو مستضاف، وما ينبغي التحقق منه أولًا.',
    metaDescription: 'مراجعة Rowboat: زميل ذكاء اصطناعي مفتوح المصدر للبريد والاجتماعات. يبقى رسمه المعرفي بصيغة Markdown محلية، والنماذج محلية أو مستضافة. لم نجربه عمليًا.',
    twitterDescription: 'مراجعة Rowboat: زميل ذكاء اصطناعي مفتوح المصدر يحفظ رسمه المعرفي بصيغة Markdown على جهازك، مع نماذج محلية أو مستضافة بحسب اختيارك.',
    audience: 'من يريدون مساعد ذكاء اصطناعي يتعلم من بريدهم واجتماعاتهم ويحفظ ملاحظاته في ملفات يملكونها.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Rowboat review',
    targetKeywords: [
      'مراجعة rowboat',
      'rowboat ذكاء اصطناعي',
      'rowboat زميل ذكاء اصطناعي',
      'rowboat رسم معرفي',
      'مساعد بريد بذكاء اصطناعي محلي',
      'rowboat ollama',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rowboat زميل ذكاء اصطناعي مفتوح المصدر يفهرس بريدك واجتماعاتك وملاحظاتك في رسم معرفي محفوظ بصيغة Markdown بسيطة على حاسوبك، وأنت تختار هل يتولى التفكير نموذج محلي أم مستضاف.** نصنّفه ضمن الأدوات الهجينة التي تبدأ محليًا: يعمل المساعد الشخصي على جهازك، بينما تستخدم ميزة الفرق Spaces خوادم مستضافة. تغطي هذه المراجعة الإصدار 1.0.9 وتعتمد على صفحات المشروع المنشورة ومستودعه، لا على تجربة عملية.',
    quickAnswerTop: {
      ar: {
        question: 'هل Rowboat تطبيق ذكاء اصطناعي محلي؟',
        answer: 'في معظمه بالنسبة إلى المساعد الشخصي: بحسب README يبقى تطبيق سطح المكتب ومعرفته بصيغة Markdown على جهازك، ويمكن أن يكون النموذج محليًا. أما مساحات Spaces المشتركة فتعمل على خادم.',
        bullets: [
          'اختر Ollama أو LM Studio أو Rapid-MLX لنموذج محلي، أو استخدم مفتاح API لمزوّد مستضاف.',
          'يُربط Gmail والتقويم وDrive عبر دليل إعداد Google.',
          'في تطبيق سطح المكتب، تبويب Local هو مساعدك الشخصي، وSpaces للعمل الجماعي.',
        ],
        updatedDate: '2026-12-03',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'الحصول على Rowboat',
        anchor: 'get-it',
      },
      {
        label: 'نظرة سريعة',
        anchor: 'at-a-glance',
      },
      {
        label: 'ما هو Rowboat',
        anchor: 'what-is-rowboat',
      },
      {
        label: 'محلي أولًا',
        anchor: 'local-first',
      },
      {
        label: 'إعداد نموذج محلي',
        anchor: 'local-model-setup',
      },
      {
        label: 'السعر',
        anchor: 'pricing',
      },
      {
        label: 'البدائل',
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
        id: 'key-takeaways',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'يقرأ Rowboat بريدك واجتماعاتك، ويحوّلها إلى ملاحظات Markdown مترابطة، ويستخدم هذا السياق لصياغة الردود وتشغيل المهام في الخلفية.',
          },
          {
            type: 'plain-terms',
            text: 'بحسب README، تبقى ملاحظاتك في ملفات على حاسوبك، وأنت تقرر أي نموذج ذكاء اصطناعي يقرؤها.',
          },
        ],
        items: [
          'على جهازك: يبني تطبيق سطح المكتب رسمًا معرفيًا من البريد والاجتماعات.',
          'ملفاتك: الملاحظات بصيغة Markdown بسيطة يمكنك قراءتها وتعديلها ونسخها احتياطيًا.',
          'نموذجك: محلي عبر Ollama أو LM Studio أو Rapid-MLX، أو مستضاف بمفتاحك الخاص.',
          'التكلفة: مجاني ومفتوح المصدر بترخيص Apache-2.0.',
          'المنصات: سطح مكتب لأنظمة Mac وWindows وLinux، إضافة إلى iPhone والويب لـ Spaces.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول على Rowboat',
        content: [
          '**نزّل تطبيق سطح المكتب من GitHub Releases أو من موقع Rowboat؛ تتوفر إصدارات لأنظمة Mac وWindows وLinux.**',
        ],
        columns: [
          'العنصر',
          'الرابط',
        ],
        rows: [
          {
            'العنصر': 'تطبيق سطح المكتب',
            'الرابط': '[GitHub Releases](https://github.com/rowboatlabs/rowboat/releases/latest)',
          },
          {
            'العنصر': 'الموقع الإلكتروني',
            'الرابط': '[rowboatlabs.com](https://www.rowboatlabs.com)',
          },
          {
            'العنصر': 'تطبيق iPhone (Spaces)',
            'الرابط': '[App Store](https://apps.apple.com/us/app/rowboat-spaces/id6818016444)',
          },
          {
            'العنصر': 'تطبيق الويب (Spaces)',
            'الرابط': '[spaces.rowboatlabs.com](https://spaces.rowboatlabs.com)',
          },
          {
            'العنصر': 'سياسة الخصوصية',
            'الرابط': '[سياسة خصوصية Rowboat Labs](https://www.iubenda.com/privacy-policy/45855939)',
          },
          {
            'العنصر': 'الشيفرة المصدرية',
            'الرابط': '[GitHub](https://github.com/rowboatlabs/rowboat)',
          },
        ],
        note: 'يتضمن الإصدار 1.0.9، وهو آخر إصدار مستقر، ملف .dmg لأجهزة Mac بمعالجات Intel وApple silicon، ومثبّتًا لنظام Windows، وملفات .deb و.rpm و.zip وFlatpak لنظام Linux. أما الوسم الأحدث 1.1.1 فمصنّف إصدارًا تجريبيًا ولا يعرض ملفًا لنظام Mac. لا يذكر README أمر Homebrew أو npm؛ ويتطلب البناء من الشيفرة المصدرية Node 22 أو 24.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'نظرة سريعة',
        columns: [
          'السمة',
          'Rowboat',
        ],
        rows: [
          {
            'السمة': 'الإصدار',
            Rowboat: '1.0.9 مستقر، صدر في 11 نوفمبر 2026',
          },
          {
            'السمة': 'آخر تحديث للمشروع',
            Rowboat: '3 ديسمبر 2026',
          },
          {
            'السمة': 'النوع',
            Rowboat: 'تطبيق سطح مكتب، مع الويب وiPhone لـ Spaces',
          },
          {
            'السمة': 'طريقة التشغيل',
            Rowboat: 'هجين، محلي أولًا',
          },
          {
            'السمة': 'يعمل مع نماذج LLM محلية',
            Rowboat: 'نعم، Ollama وLM Studio وRapid-MLX',
          },
          {
            'السمة': 'المنصة',
            Rowboat: 'Mac وWindows وLinux وiOS والويب',
          },
          {
            'السمة': 'الترخيص',
            Rowboat: 'Apache-2.0',
          },
          {
            'السمة': 'السعر',
            Rowboat: 'مجاني',
          },
        ],
      },
      whatIs: {
        id: 'what-is-rowboat',
        title: 'ما هو Rowboat',
        content: [
          '**يحتفظ Rowboat برسم معرفي طويل الأمد لبريدك واجتماعاتك وSlack ومحادثات المساعد على هيئة ملاحظات Markdown مترابطة بروابط خلفية، ثم يستخدمه لصياغة الردود وتدوين ملاحظات الاجتماعات وتشغيل المهام في الخلفية.** بحسب سياسة الخصوصية، تطوّره Rowboat Labs Inc في سان فرانسيسكو، ويعرض README شارة Y Combinator. يبدأ README الآن بـ«Rowboats»، وهي دردشة جماعية تعمل فيها مع وكلاء الذكاء الاصطناعي داخل مساحات Spaces مشتركة؛ وتركز هذه المراجعة على المساعد الشخصي في تطبيق سطح المكتب.',
          'من الميزات التي يسردها README:',
        ],
        items: [
          'عميل بريد يفرز الرسائل المهمة ويصوغ الردود من سياق عملك.',
          'مدوّن اجتماعات محلي يكتب ملخصًا بصيغة Markdown ويحدّث الرسم المعرفي.',
          'وكلاء في الخلفية يعملون عند وصول بريد جديد أو وفق جدول.',
          'متصفح مدمج معزول عن متصفحك الرئيسي، ووضع Code يقود Claude Code أو Codex.',
          'Spaces: غرف مشتركة للأشخاص والوكلاء، على الويب وiPhone وسطح المكتب.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'محلي أولًا، والسحابة حيث تختارها',
        content: [
          '**يعمل المساعد الشخصي على جهازك، ويقول README إن جميع البيانات الشخصية تُخزَّن محليًا بصيغة Markdown بسيطة يمكنك فحصها وتعديلها ونسخها احتياطيًا أو حذفها.** يقيم الرسم المعرفي والملاحظات وملخصات الاجتماعات في هذا المخزن، فتبديل النموذج لا ينقل بياناتك.',
          'أنت تختار النموذج: محليًا عبر Ollama أو LM Studio أو Rapid-MLX، أو مستضافًا بمفتاح API أو مزوّد من اختيارك. يعرض README نموذج Rapid-MLX على Apple silicon بوصفه إعدادًا محليًا. النموذج الذي تختاره يحدد أين يُعالَج نصك، وينبّه README إلى أن الأدوات التي تفعّلها قد تتصل بخدماتها المهيأة.',
          'بعض الأجزاء مستضافة بحكم تصميمها. تعمل ميزة الفرق Spaces على خوادم مستضافة بعد تسجيل الدخول بحساب Google أو Microsoft، وشيفرة الخادم المسماة Harbor مفتوحة المصدر إن فضّلت الاستضافة الذاتية. الإدخال والإخراج الصوتيان والبحث على الويب والأدوات الخارجية اختيارية وتحتاج إلى مفاتيح API خاصة بك. وتذكر إحدى ملاحظات الإصدار مفتاحًا في الإعدادات لتحليلات الاستخدام المجهولة.',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: 'استخدام Rowboat مع نموذج محلي',
        content: [
          '**توجيه Rowboat إلى نموذج محلي يتطلب خادم نماذج وإعدادًا واحدًا للمزوّد.** تلخّص هذه الخطوات مثال Rapid-MLX في README ولم ننفذها بأنفسنا.',
        ],
        numberedItems: [
          'ثبّت خادم استدلال محليًا مثل Ollama أو LM Studio أو Rapid-MLX.',
          'لاستخدام Rapid-MLX على Apple silicon، ثبّته بالأمر `pip install rapid-mlx`.',
          'شغّل نموذج دردشة يدعم الأدوات، مثلًا بالأمر `rapid-mlx serve qwen3.5-4b-4bit`.',
          'في Rowboat، اربط الخادم عبر مزوّد OpenAI-Compatible.',
        ],
        note: 'يقول README إن نموذج الدردشة ينبغي أن يدعم الأدوات. لم نجد متطلبًا لذاكرة RAM؛ فهو يعتمد على النموذج الذي تشغّله.',
      },
      pricing: {
        id: 'pricing',
        title: 'السعر والترخيص',
        content: [
          '**Rowboat مجاني ومفتوح المصدر بترخيص Apache-2.0.** يقول README: «Free. Bring your own agents or spin up hosted ones.» لم نجد باقات أسعار، وأي رسوم من مزوّد نماذج مستضاف تربطه منفصلة.',
          'للحصول على خادم Spaces مستضاف، يذكر README أنك تسجّل الدخول بحساب Rowboat عبر Google أو Microsoft.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Rowboat مقارنة بالبدائل',
        content: [
          'هذه الإدخالات الأربعة في الدليل هي أيضًا مساعدات لسطح المكتب تعمل بسياق حاسوبك.',
        ],
        columns: [
          'التطبيق',
          'الشكل',
          'السعر والترخيص',
          'الفرق الأبرز',
        ],
        rows: [
          {
            'التطبيق': 'Rowboat',
            'الشكل': 'تطبيق سطح مكتب، وSpaces على الويب وiPhone',
            'السعر والترخيص': 'مجاني، Apache-2.0',
            'الفرق الأبرز': 'رسم معرفي من البريد والاجتماعات',
          },
          {
            'التطبيق': '[Sentient OS](/ar/power-local-llm/sentient-os-review)',
            'الشكل': 'تطبيق Mac',
            'السعر والترخيص': 'مجاني، AGPL-3.0',
            'الفرق الأبرز': 'قراءة على الجهاز ثم نموذجك',
          },
          {
            'التطبيق': '[Halo](/ar/power-local-llm/halo-review)',
            'الشكل': 'تطبيق سطح مكتب',
            'السعر والترخيص': 'مجاني، MIT',
            'الفرق الأبرز': 'دردشة، وكلاء برمجة، متصفح ذكي',
          },
          {
            'التطبيق': '[Screenpipe](/ar/power-local-llm/screenpipe-review)',
            'الشكل': 'تطبيق سطح مكتب',
            'السعر والترخيص': 'مجاني جزئيًا، شيفرة متاحة',
            'الفرق الأبرز': 'سجل شاشة وصوت قابل للبحث',
          },
          {
            'التطبيق': '[Dayflow](/ar/power-local-llm/dayflow-review)',
            'الشكل': 'تطبيق Mac',
            'السعر والترخيص': 'مجاني جزئيًا، MIT',
            'الفرق الأبرز': 'خط زمني ليوم عملك',
          },
        ],
        note: 'تفاصيل الأدوات الأخرى مأخوذة من إدخالات الدليل وأبحاثها وقد تتغير؛ تحقق من كل مشروع.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى حساب Rowboat للمساعد الشخصي؟',
            a: 'يذكر README حساب Rowboat، بتسجيل دخول Google أو Microsoft، طريقةً لإنشاء خادم Spaces مستضاف. ولا يقول إن المساعد المحلي يتطلب حسابًا، ولم نجرّب ذلك.',
          },
          {
            q: 'هل يعمل مع Gmail وOutlook؟',
            a: 'يوثّق README ربط Gmail والتقويم وDrive عبر دليل إعداد Google، وتذكر ملاحظات الإصدار 1.0.9 مزامنة Outlook وGranola.',
          },
          {
            q: 'ما تبويبا Spaces وLocal؟',
            a: 'بحسب ملاحظات الإصدار 1.0.9، يفتح تطبيق سطح المكتب على Spaces للغرف المشتركة مع الأشخاص والوكلاء، ويضم تبويب Local مساعدك الشخصي.',
          },
          {
            q: 'أي وكلاء برمجة يستطيع تشغيلهم؟',
            a: 'يقول README إن وضع Code يشغّل وكلاء برمجة متوازين باستخدام Claude Code أو Codex، ويمكن في Spaces بدء وكلاء Hermes أو OpenClaw بنقرة واحدة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'يستحق Rowboat التجربة إن كنت تريد مساعدًا يبني رسمًا معرفيًا مقروءًا من بريدك واجتماعاتك ويحفظه في ملفات Markdown تملكها.',
          'ابدأ بمخزن Markdown المحلي ونموذج محلي، وأضف الأجزاء المستضافة مثل Spaces حيث تريدها فقط، وتحقق من الإصدار الذي يحتوي على ملف نظامك، لأن أحدث وسم لا يتضمن بناءً لنظام Mac. لم نجرّب التطبيق بأنفسنا.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[موقع Rowboat Labs](https://www.rowboatlabs.com/) — صفحة المنتج.',
          '[Rowboat على GitHub](https://github.com/rowboatlabs/rowboat) — README وترخيص Apache-2.0 والنشاط.',
          '[الإصدار v1.0.9](https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9) — آخر إصدار مستقر والتاريخ والملفات والملاحظات.',
          '[الإصدار v1.1.1](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.1) — أحدث إصدار تجريبي والملفات.',
          '[سياسة خصوصية Rowboat Labs](https://www.iubenda.com/privacy-policy/45855939) — المسؤول عن البيانات وخدمات التحليل.',
          '[ملف ترخيص Apache-2.0](https://github.com/rowboatlabs/rowboat/blob/main/LICENSE) — نص الترخيص.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Sentient OS](/ar/power-local-llm/sentient-os-review) — ذكاء اصطناعي على الجهاز لنظام Mac بنموذج من اختيارك.',
          '[مراجعة Halo](/ar/power-local-llm/halo-review) — محطة عمل ذكاء اصطناعي لسطح المكتب مع وكلاء.',
          '[مراجعة Screenpipe](/ar/power-local-llm/screenpipe-review) — سجل قابل للبحث لشاشتك وصوتك.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-03',
    dateModified: '2026-12-03',
    next_refresh_due: '2027-06-03',
    theme: 'Overview & Reference',
    heroImage: '/images/rowboat-review-hero-ko.webp',
    title: 'Rowboat 리뷰: 로컬 지식 그래프를 갖춘 AI 동료',
    seoTitle: 'Rowboat 리뷰: 로컬 지식 그래프의 AI 동료',
    intro: 'Rowboat는 이메일, 회의, 프로젝트를 돕고 지식을 Markdown으로 내 컴퓨터에 보관하는 오픈소스 AI 동료입니다. 이 리뷰에서는 설치 방법, 로컬에 남는 것, 로컬 또는 호스팅 모델을 고를 수 있는 곳, 먼저 확인할 점을 소개합니다.',
    metaDescription: 'Rowboat 리뷰: 이메일과 회의를 돕는 오픈소스 AI 동료입니다. 지식 그래프는 로컬 Markdown으로 남고 모델은 로컬 또는 호스팅을 고릅니다. 직접 테스트하지 않았습니다.',
    twitterDescription: 'Rowboat 리뷰: 지식 그래프를 Markdown으로 내 컴퓨터에 보관하고 로컬 또는 호스팅 모델을 고를 수 있는 오픈소스 AI 동료입니다.',
    audience: '이메일과 회의에서 배우고 메모를 자신의 파일에 남기는 AI 어시스턴트를 원하는 사람.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Rowboat review',
    targetKeywords: [
      'rowboat 리뷰',
      'rowboat ai',
      'rowboat ai 동료',
      'rowboat 지식 그래프',
      '로컬 ai 이메일 어시스턴트',
      'rowboat ollama',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Rowboat는 이메일, 회의, 메모를 내 컴퓨터에 순수 Markdown으로 저장되는 지식 그래프로 정리하는 오픈소스 AI 동료이며, 생각하는 역할을 로컬 모델에 맡길지 호스팅 모델에 맡길지는 직접 선택합니다.** 이 앱은 로컬 우선 하이브리드로 분류합니다. 개인 어시스턴트는 내 기기에서 실행되고, 팀 기능인 Spaces는 호스팅 서버를 사용합니다. 이 리뷰는 버전 1.0.9를 다루며, 프로젝트의 공개 페이지와 저장소에 근거하고 직접 테스트하지는 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Rowboat는 로컬 AI 앱인가요?',
        answer: '개인 어시스턴트에 관해서는 대부분 그렇습니다. README에 따르면 데스크톱 앱과 Markdown 지식은 내 기기에 남고, 모델도 로컬로 쓸 수 있습니다. 공유 Spaces는 서버에서 실행됩니다.',
        bullets: [
          '로컬 모델은 Ollama, LM Studio, Rapid-MLX 중에서 고르거나 호스팅 제공자의 API 키를 사용합니다.',
          'Gmail, 캘린더, 드라이브는 Google 설정 가이드에 따라 연결합니다.',
          '데스크톱 앱에서 Local 탭은 개인 어시스턴트이고, Spaces는 팀 작업용입니다.',
        ],
        updatedDate: '2026-12-03',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: 'Rowboat 받기',
        anchor: 'get-it',
      },
      {
        label: '한눈에 보기',
        anchor: 'at-a-glance',
      },
      {
        label: 'Rowboat란',
        anchor: 'what-is-rowboat',
      },
      {
        label: '로컬 우선',
        anchor: 'local-first',
      },
      {
        label: '로컬 모델 설정',
        anchor: 'local-model-setup',
      },
      {
        label: '가격',
        anchor: 'pricing',
      },
      {
        label: '대안',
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
        id: 'key-takeaways',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Rowboat는 이메일과 회의를 읽어 서로 연결된 Markdown 메모로 만들고, 그 맥락으로 답장 초안을 쓰거나 백그라운드 작업을 실행합니다.',
          },
          {
            type: 'plain-terms',
            text: 'README에 따르면 메모는 내 컴퓨터의 파일에 있으며, 어떤 AI 모델이 읽을지는 직접 정합니다.',
          },
        ],
        items: [
          '내 기기에서: 데스크톱 앱이 이메일과 회의로 지식 그래프를 만듭니다.',
          '내 파일: 메모는 읽고 편집하고 백업할 수 있는 순수 Markdown입니다.',
          '내 모델: Ollama, LM Studio, Rapid-MLX로 로컬 사용, 또는 내 키로 호스팅 사용.',
          '비용: Apache-2.0 오픈소스로 무료입니다.',
          '플랫폼: Mac, Windows, Linux 데스크톱과 Spaces용 iPhone·웹.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Rowboat 받기',
        content: [
          '**데스크톱 앱은 GitHub Releases 또는 Rowboat 웹사이트에서 내려받습니다. Mac, Windows, Linux용 빌드가 있습니다.**',
        ],
        columns: [
          '항목',
          '링크',
        ],
        rows: [
          {
            '항목': '데스크톱 앱',
            '링크': '[GitHub Releases](https://github.com/rowboatlabs/rowboat/releases/latest)',
          },
          {
            '항목': '웹사이트',
            '링크': '[rowboatlabs.com](https://www.rowboatlabs.com)',
          },
          {
            '항목': 'iPhone 앱(Spaces)',
            '링크': '[App Store](https://apps.apple.com/us/app/rowboat-spaces/id6818016444)',
          },
          {
            '항목': '웹 앱(Spaces)',
            '링크': '[spaces.rowboatlabs.com](https://spaces.rowboatlabs.com)',
          },
          {
            '항목': '개인정보 처리방침',
            '링크': '[Rowboat Labs 개인정보 처리방침](https://www.iubenda.com/privacy-policy/45855939)',
          },
          {
            '항목': '소스 코드',
            '링크': '[GitHub](https://github.com/rowboatlabs/rowboat)',
          },
        ],
        note: '최신 안정 릴리스인 버전 1.0.9에는 Intel 및 Apple 실리콘 Mac용 .dmg, Windows용 설치 프로그램, Linux용 .deb·.rpm·.zip·Flatpak 파일이 들어 있습니다. 더 새로운 1.1.1 태그는 프리릴리스로 표시되어 있고 Mac 파일이 나열되어 있지 않습니다. README에는 Homebrew나 npm 명령이 없으며, 소스에서 빌드하려면 Node 22 또는 24가 필요합니다.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '한눈에 보기',
        columns: [
          '항목',
          'Rowboat',
        ],
        rows: [
          {
            '항목': '버전',
            Rowboat: '1.0.9 안정판, 2026년 11월 11일 출시',
          },
          {
            '항목': '최근 업스트림 업데이트',
            Rowboat: '2026년 12월 3일',
          },
          {
            '항목': '유형',
            Rowboat: '데스크톱 앱(Spaces용 웹·iPhone 포함)',
          },
          {
            '항목': '실행 방식',
            Rowboat: '하이브리드, 로컬 우선',
          },
          {
            '항목': '로컬 LLM 지원',
            Rowboat: '예, Ollama, LM Studio, Rapid-MLX',
          },
          {
            '항목': '플랫폼',
            Rowboat: 'Mac, Windows, Linux, iOS, 웹',
          },
          {
            '항목': '라이선스',
            Rowboat: 'Apache-2.0',
          },
          {
            '항목': '가격',
            Rowboat: '무료',
          },
        ],
      },
      whatIs: {
        id: 'what-is-rowboat',
        title: 'Rowboat란',
        content: [
          '**Rowboat는 이메일, 회의, Slack, 어시스턴트 대화를 서로 역링크된 Markdown 메모로 정리해 장기적인 지식 그래프를 유지하고, 이를 답장 초안, 회의 메모 작성, 백그라운드 작업에 활용합니다.** 개인정보 처리방침에 따르면 개발사는 샌프란시스코의 Rowboat Labs Inc이며, README에는 Y Combinator 배지가 있습니다. README는 이제 사람과 AI 에이전트가 공유 Spaces에서 함께 일하는 그룹 채팅 “Rowboats”를 앞세우고 있으며, 이 리뷰는 데스크톱 앱의 개인 어시스턴트에 초점을 맞춥니다.',
          'README에 나열된 기능은 다음과 같습니다.',
        ],
        items: [
          '중요한 메일을 분류하고 업무 맥락으로 답장 초안을 쓰는 이메일 클라이언트.',
          'Markdown 요약을 쓰고 지식 그래프를 갱신하는 로컬 회의 노트 작성기.',
          '새 이메일이 오거나 일정에 따라 실행되는 백그라운드 에이전트.',
          '기본 브라우저와 분리된 내장 브라우저, 그리고 Claude Code나 Codex를 구동하는 Code 모드.',
          'Spaces: 사람과 에이전트를 위한 공유 공간으로, 웹, iPhone, 데스크톱에서 사용합니다.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: '로컬 우선, 클라우드는 직접 선택',
        content: [
          '**개인 어시스턴트는 내 기기에서 실행되며, README에 따르면 모든 개인 데이터는 확인·편집·백업·삭제할 수 있는 순수 Markdown으로 로컬에 저장됩니다.** 지식 그래프, 메모, 회의 요약이 그 보관함에 있으므로 모델을 바꿔도 데이터는 옮겨지지 않습니다.',
          '모델은 직접 고릅니다. Ollama, LM Studio, Rapid-MLX를 통한 로컬 모델이거나, 내 API 키나 제공자를 쓰는 호스팅 모델입니다. README는 Apple 실리콘의 Rapid-MLX를 로컬 구성의 한 예로 보여 줍니다. 어떤 모델을 고르느냐에 따라 텍스트가 처리되는 곳이 정해지며, README는 사용하도록 설정한 도구가 각자 구성된 서비스에 연결될 수 있다고 안내합니다.',
          '일부는 설계상 호스팅입니다. 팀 기능인 Spaces는 Google 또는 Microsoft 계정으로 로그인하면 호스팅 서버에서 실행되며, 서버 코드인 Harbor는 직접 호스팅하고 싶을 때를 위해 오픈소스로 공개되어 있습니다. 음성 입력·출력, 웹 검색, 외부 도구는 선택 사항이며 직접 발급한 API 키가 필요합니다. 한 릴리스 노트에는 설정의 익명 사용 분석 토글이 언급되어 있습니다.',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: 'Rowboat에서 로컬 모델 사용하기',
        content: [
          '**Rowboat를 로컬 모델에 연결하려면 모델 서버와 제공자 설정 한 가지가 필요합니다.** 아래 단계는 README의 Rapid-MLX 예시를 요약한 것이며 직접 실행해 보지는 않았습니다.',
        ],
        numberedItems: [
          'Ollama, LM Studio, Rapid-MLX 같은 로컬 추론 서버를 설치합니다.',
          'Apple 실리콘에서 Rapid-MLX를 쓰려면 `pip install rapid-mlx`로 설치합니다.',
          '도구를 지원하는 채팅 모델을 시작합니다. 예: `rapid-mlx serve qwen3.5-4b-4bit`.',
          'Rowboat에서 OpenAI-Compatible 제공자로 서버를 연결합니다.',
        ],
        note: 'README는 채팅 모델이 도구를 지원해야 한다고 안내합니다. RAM 요구 사항은 찾지 못했으며, 실행하는 모델에 따라 달라집니다.',
      },
      pricing: {
        id: 'pricing',
        title: '가격과 라이선스',
        content: [
          '**Rowboat는 Apache-2.0 라이선스의 무료 오픈소스입니다.** README에는 “Free. Bring your own agents or spin up hosted ones.”라고 되어 있습니다. 요금제는 찾지 못했으며, 연결하는 호스팅 모델 제공자의 요금이 있다면 별도입니다.',
          '호스팅 Spaces 서버를 받으려면 README에 따라 Google 또는 Microsoft로 Rowboat 계정에 로그인합니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Rowboat와 대안 비교',
        content: [
          '디렉터리의 다음 네 항목도 컴퓨터의 맥락을 활용하는 데스크톱 어시스턴트입니다.',
        ],
        columns: [
          '앱',
          '형태',
          '가격과 라이선스',
          '핵심 차이',
        ],
        rows: [
          {
            '앱': 'Rowboat',
            '형태': '데스크톱 앱, Spaces는 웹·iPhone',
            '가격과 라이선스': '무료, Apache-2.0',
            '핵심 차이': '이메일·회의로 지식 그래프 구성',
          },
          {
            '앱': '[Sentient OS](/ko/power-local-llm/sentient-os-review)',
            '형태': 'Mac 앱',
            '가격과 라이선스': '무료, AGPL-3.0',
            '핵심 차이': '기기에서 읽고 이후엔 내 모델',
          },
          {
            '앱': '[Halo](/ko/power-local-llm/halo-review)',
            '형태': '데스크톱 앱',
            '가격과 라이선스': '무료, MIT',
            '핵심 차이': '채팅, 코딩 에이전트, AI 브라우저',
          },
          {
            '앱': '[Screenpipe](/ko/power-local-llm/screenpipe-review)',
            '형태': '데스크톱 앱',
            '가격과 라이선스': '프리미엄, 소스 공개',
            '핵심 차이': '화면·오디오 기록 검색',
          },
          {
            '앱': '[Dayflow](/ko/power-local-llm/dayflow-review)',
            '형태': 'Mac 앱',
            '가격과 라이선스': '프리미엄, MIT',
            '핵심 차이': '업무일 타임라인',
          },
        ],
        note: '다른 도구의 세부 정보는 당사 디렉터리 항목과 그 조사에서 가져온 것으로 바뀔 수 있으니 각 프로젝트를 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '개인 어시스턴트에 Rowboat 계정이 필요한가요?',
            a: 'README는 호스팅 Spaces 서버를 만드는 방법으로 Google 또는 Microsoft 로그인을 쓰는 Rowboat 계정을 언급합니다. 로컬 어시스턴트에 계정이 필요하다고는 하지 않으며, 저희는 테스트하지 않았습니다.',
          },
          {
            q: 'Gmail과 Outlook에서 작동하나요?',
            a: 'README는 Google 설정 가이드로 Gmail, 캘린더, 드라이브 연결을 설명하며, 1.0.9 릴리스 노트에는 Outlook과 Granola 동기화가 언급되어 있습니다.',
          },
          {
            q: 'Spaces 탭과 Local 탭은 무엇인가요?',
            a: '1.0.9 릴리스 노트에 따르면 데스크톱 앱은 사람·에이전트와의 공유 공간인 Spaces로 열리고, Local 탭에 개인 어시스턴트가 있습니다.',
          },
          {
            q: '어떤 코딩 에이전트를 구동할 수 있나요?',
            a: 'README에 따르면 Code 모드는 Claude Code나 Codex로 코딩 에이전트를 병렬 실행하며, Spaces에서는 Hermes나 OpenClaw 에이전트를 한 번에 시작할 수 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          '이메일과 회의로 읽기 쉬운 지식 그래프를 만들고 이를 내 소유의 Markdown 파일에 보관하는 어시스턴트를 원한다면 Rowboat를 써 볼 만합니다.',
          '먼저 로컬 Markdown 보관함과 로컬 모델로 시작하고, Spaces 같은 호스팅 요소는 필요한 곳에만 더하십시오. 최신 태그에는 Mac 빌드가 없으므로 내 시스템용 파일이 있는 릴리스를 확인하시기 바랍니다. 저희가 이 앱을 직접 테스트하지 않았다는 점도 감안하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Rowboat Labs 웹사이트](https://www.rowboatlabs.com/) — 제품 페이지.',
          '[GitHub의 Rowboat](https://github.com/rowboatlabs/rowboat) — README, Apache-2.0 라이선스, 활동.',
          '[릴리스 v1.0.9](https://github.com/rowboatlabs/rowboat/releases/tag/v1.0.9) — 최신 안정 버전, 날짜, 파일, 노트.',
          '[릴리스 v1.1.1](https://github.com/rowboatlabs/rowboat/releases/tag/v1.1.1) — 최신 프리릴리스, 파일.',
          '[Rowboat Labs 개인정보 처리방침](https://www.iubenda.com/privacy-policy/45855939) — 데이터 관리자, 분석 서비스.',
          '[Apache-2.0 라이선스 파일](https://github.com/rowboatlabs/rowboat/blob/main/LICENSE) — 라이선스 본문.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Sentient OS 리뷰](/ko/power-local-llm/sentient-os-review) — 모델을 고를 수 있는 Mac용 온디바이스 AI.',
          '[Halo 리뷰](/ko/power-local-llm/halo-review) — 에이전트가 있는 데스크톱 AI 워크스테이션.',
          '[Screenpipe 리뷰](/ko/power-local-llm/screenpipe-review) — 화면과 오디오 기록을 검색하는 앱.',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
