// Sentient OS Review: open-source on-device personal AI for macOS; local-first (built-in on-device model reads the sources), cloud or larger local model is the user's choice for heavier work.
// Slug: sentient-os-review
// Companion to: screenpipe-review, halo-review, dayflow-review, local-operator-review
// Facts verified 2026-12-03 against sentient-os.ai (home, privacy, privacy-core, team), github.com/Sentient-OS-Labs/sentient-os (README, LICENSE, GitHub API, Releases 3.2.3)
// and the Y Combinator company page. Not hands-on tested. Stale-project warning is OFF (last push 2026-12-02, release 2026-11-27).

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
    heroImage: '/images/sentient-os-review-hero-en.webp',
    title: 'Sentient OS Review: Local-First Mac AI With Your Choice of Model',
    seoTitle: 'Sentient OS Review: Local-First Mac AI, Your Model',
    intro: 'Sentient OS is an open-source personal AI for the Mac that does its first reading on the device. This review covers how to get it, what runs locally, which parts you can point at a model of your choice and what to check first.',
    metaDescription: 'Sentient OS review: open-source Mac AI that reads your notes, mail and files on-device. You pick a local or hosted model for the rest. Not hands-on tested.',
    twitterDescription: 'Sentient OS review: a local-first Mac AI that does the high-volume reading on-device and lets you choose a local or hosted model for heavier work.',
    audience: 'Mac users who want an AI that knows their notes, mail and files and prefers to do the work on their own machine.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Sentient OS review',
    targetKeywords: [
      'sentient os review',
      'sentient os',
      'sentient os mac',
      'on-device ai mac',
      'local ai assistant mac',
      'sentient os lm studio',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Sentient OS is an open-source personal AI for the Mac that does what it can on the device: a built-in on-device model reads the sources you enable, and you choose which model handles the heavier work, including a larger local one.** We class it as hybrid, local first. This review covers version 3.2.3 and rests on the maker’s public pages and source repository, not on hands-on testing.',
    quickAnswerTop: {
      en: {
        question: 'Is Sentient OS a local AI app?',
        answer: 'Largely, by design: the first and biggest reading step happens on your Mac, and the heavier step is yours to place locally or with a hosted account.',
        bullets: [
          'A subscription is optional: a larger local model works too.',
          'Set the model for knowledge organization under Settings → AI Models & Accounts.',
          'Magic Reply has its own provider setting under Settings → Magic Reply.',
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
        label: 'Get Sentient OS',
        anchor: 'get-it',
      },
      {
        label: 'At a Glance',
        anchor: 'at-a-glance',
      },
      {
        label: 'What Sentient OS Is',
        anchor: 'what-is-sentient-os',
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
            text: 'Sentient OS reads your notes, mail and files overnight on your Mac and uses that knowledge to draft replies and take over small tasks.',
          },
          {
            type: 'plain-terms',
            text: 'According to the maker, most of the reading stays on your computer, and you decide whether the thinking on top of it uses a local model or an online account.',
          },
        ],
        items: [
          'On your Mac: a built-in model reads the sources you enable; 8 GB RAM is enough for it.',
          'Your choice: a ChatGPT or Claude account, OpenRouter, or a larger local model.',
          'Your knowledge: plain Markdown files in a folder on your Mac.',
          'Cost: free under AGPL-3.0; charges from your AI provider, if any, are separate.',
          'Platform: macOS only, Apple silicon, macOS 15.4 or later.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get Sentient OS',
        content: [
          '**Download the .dmg from GitHub Releases or install with Homebrew.**',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Mac installer (.dmg)',
            Link: '[GitHub Releases](https://github.com/Sentient-OS-Labs/sentient-os/releases/latest)',
          },
          {
            Item: 'Website',
            Link: '[sentient-os.ai](https://sentient-os.ai)',
          },
          {
            Item: 'Privacy policy',
            Link: '[Sentient OS privacy policy](https://sentient-os.ai/privacy)',
          },
          {
            Item: 'Source code',
            Link: '[GitHub](https://github.com/Sentient-OS-Labs/sentient-os)',
          },
        ],
        note: 'The README also gives a Homebrew command: `brew install --cask sentient-os-labs/tap/sentient-os`. About 10 GB of free space is suggested for the initial setup. The maker lists 8 GB RAM for the built-in model; a larger local model needs more.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'At a Glance',
        columns: [
          'Attribute',
          'Sentient OS',
        ],
        rows: [
          {
            Attribute: 'Version',
            'Sentient OS': '3.2.3, released 27 November 2026',
          },
          {
            Attribute: 'Last upstream update',
            'Sentient OS': '2 December 2026',
          },
          {
            Attribute: 'Type',
            'Sentient OS': 'Mac desktop app (menu bar, notch)',
          },
          {
            Attribute: 'Runs',
            'Sentient OS': 'Hybrid, local first',
          },
          {
            Attribute: 'Works with local LLMs',
            'Sentient OS': 'Yes, LM Studio or compatible servers',
          },
          {
            Attribute: 'Platform',
            'Sentient OS': 'macOS 15.4+, Apple silicon',
          },
          {
            Attribute: 'License',
            'Sentient OS': 'AGPL-3.0',
          },
          {
            Attribute: 'Price',
            'Sentient OS': 'Free',
          },
        ],
      },
      whatIs: {
        id: 'what-is-sentient-os',
        title: 'What Sentient OS Is',
        content: [
          '**Sentient OS builds a connected understanding of your files, saved screenshots, iMessage, WhatsApp, Apple Notes, Apple Mail and Apple Calendar overnight, then uses it to help during the day.** It is made by Sentient OS, Inc.; the Y Combinator company page lists the Fall 2026 batch and the founders Jesai Tarun and Aditya Vellanki.',
          'Features the maker describes include:',
        ],
        items: [
          'Sidekick: takes a task in your own apps with its own cursor, started from the notch or a key.',
          'Magic Reply: double-tap the right Command key to draft a reply in your voice; the draft stays unsent.',
          'Proactive suggestions: morning cards that you review before anything is done.',
          'A knowledge base of plain Markdown files in a folder on your Mac that you can read and edit.',
          'Optional encrypted sharing so other AI apps can read your knowledge through MCP.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'Local First, Your Choice for the Heavier Work',
        content: [
          '**A built-in model, Gemma 4 E4B through LiteRT-LM according to the README, does the high-volume reading on your Mac.** The README says selected sources are analyzed on the device without uploading each file or conversation for that first pass, and filters help discard irrelevant material and common sensitive identifiers before summaries move on.',
          'The summaries then go to the AI you choose: a ChatGPT or Claude account, OpenRouter or another compatible endpoint, or a larger local model in LM Studio or another supported local server. With a local model, the README says these workflows can run offline once the models are downloaded. A large vision model needs far more memory than the 8 GB baseline, which covers only the built-in model.',
          'A few features have their own routes, which the privacy policy and README describe. Magic Reply uses a covered OpenAI route with Zero Data Retention for early users by default and can be pointed at your own provider, including a local model. Summarize, Proofread and voice dictation use separate cloud services, and browsing or sending email needs internet. Crash reports and usage analytics are on by default in release builds and can be switched off in Settings → System; the policy says your knowledge base and task contents are never collected for analytics.',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: 'Use a Local Model for the Heavier Work',
        content: [
          '**Pointing Sentient OS at a local model takes a vision-capable model, a local server and two settings.** These steps summarize the README; we did not run them.',
        ],
        numberedItems: [
          'Run a compatible vision-capable model in LM Studio or another supported local server.',
          'Select it in Settings → AI Models & Accounts.',
          'Select a local drafting provider separately in Settings → Magic Reply; LM Studio and Ollama endpoints are supported there.',
          'Use local knowledge sources such as Apple Mail and Calendar, and leave optional cloud sharing off.',
        ],
        note: 'The main connection uses the Responses API and a vision check, and fit depends on quantization, context size and spare memory. We found no stated RAM figure for larger models.',
      },
      pricing: {
        id: 'pricing',
        title: 'Price and License',
        content: [
          '**Sentient OS is free, and the maker’s launch offer keeps the next 1,000 users free for life.** The source code is AGPL-3.0; according to its FAQ the maker’s business is enterprise (work integrations, commercial licensing and support). Charges from the AI provider you connect, if any, are separate.',
          'The covered Magic Reply route is a separate offer for early users. The README also says the first teams get everything free for a limited time.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Sentient OS vs. Alternatives',
        content: [
          'These four directory entries are also desktop assistants or agents that work with the context on your computer.',
        ],
        columns: [
          'App',
          'Form',
          'Price and license',
          'Key difference',
        ],
        rows: [
          {
            App: 'Sentient OS',
            Form: 'Mac app, menu bar and notch',
            'Price and license': 'Free, AGPL-3.0',
            'Key difference': 'On-device reading, then your model',
          },
          {
            App: '[Screenpipe](/power-local-llm/screenpipe-review)',
            Form: 'Desktop app',
            'Price and license': 'Freemium, source-available',
            'Key difference': 'Searchable screen and audio history',
          },
          {
            App: '[Halo](/power-local-llm/halo-review)',
            Form: 'Desktop app',
            'Price and license': 'Free, MIT',
            'Key difference': 'Chat, coding agents, AI browser',
          },
          {
            App: '[Dayflow](/power-local-llm/dayflow-review)',
            Form: 'Mac app',
            'Price and license': 'Freemium, MIT',
            'Key difference': 'Timeline of your workday',
          },
          {
            App: '[Local Operator](/power-local-llm/local-operator-review)',
            Form: 'Desktop app',
            'Price and license': 'Free, MIT',
            'Key difference': 'Agent that runs code on your computer',
          },
        ],
        note: 'Details on the other tools come from our directory entries and their research and can change; check each project.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Do I need a ChatGPT or Claude subscription?',
            a: 'No. The README says no separate Sentient account is needed, and you can choose a ChatGPT or Claude account, an API provider or a compatible local model. Apple Mail and Calendar work without a ChatGPT or Claude subscription.',
          },
          {
            q: 'Does it record my screen all the time?',
            a: 'No, according to the FAQ on the maker’s site. It learns from the sources you enable, and screenshots are captured when you invoke Sidekick, Magic Reply or Summarize.',
          },
          {
            q: 'Does Magic Reply send my messages?',
            a: 'According to the README, no: the draft stays unsent until you read it, edit it and send it yourself.',
          },
          {
            q: 'Does it run on an Intel Mac or on Windows?',
            a: 'The released app needs an Apple silicon Mac (M1 or newer) with macOS 15.4 or later. This review covers the Mac app only.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Sentient OS is worth trying if you want an assistant that knows your notes, mail and files and does the bulk of its reading on your own Mac.',
          'Choose the model for the heavier work first: a local one keeps more on the device, while a ChatGPT or Claude account gives more headroom on modest hardware. Check the Magic Reply and quick-action settings once, and note that we have not tested the app ourselves.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Sentient OS](https://sentient-os.ai/) — product summary and FAQ.',
          '[Privacy at the core](https://sentient-os.ai/privacy-core) — data flow and local setup.',
          '[Privacy policy](https://sentient-os.ai/privacy) — data handling, analytics, vendors.',
          '[Sentient OS on GitHub](https://github.com/Sentient-OS-Labs/sentient-os) — README, AGPL-3.0 license, activity.',
          '[Release 3.2.3](https://github.com/Sentient-OS-Labs/sentient-os/releases/tag/3.2.3) — version, date, .dmg file.',
          '[Y Combinator company page](https://www.ycombinator.com/companies/sentient-os) — batch, founders, location.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Screenpipe Review](/power-local-llm/screenpipe-review) — a searchable history of your screen and audio.',
          '[Halo Review](/power-local-llm/halo-review) — a desktop AI workstation with agents.',
          '[Dayflow Review](/power-local-llm/dayflow-review) — a Mac timeline of your workday.',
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
    heroImage: '/images/sentient-os-review-hero-de.webp',
    title: 'Sentient OS Review: Lokal-first-KI für den Mac mit freier Modellwahl',
    seoTitle: 'Sentient OS Review: Lokale Mac-KI, Modell frei wählbar',
    intro: 'Sentient OS ist eine quelloffene persönliche KI für den Mac, die ihren ersten Lesedurchgang direkt auf dem Gerät erledigt. Diese Rezension zeigt, wie Sie die App erhalten, was lokal läuft, welche Teile Sie auf ein Modell Ihrer Wahl richten können und was Sie zuerst prüfen sollten.',
    metaDescription: 'Sentient OS Review: Mac-KI, die Notizen, Mails und Dateien auf dem Gerät liest. Für den Rest wählen Sie ein lokales oder gehostetes Modell. Nicht getestet.',
    twitterDescription: 'Sentient OS Review: eine Lokal-first-KI für den Mac, die das umfangreiche Lesen auf dem Gerät erledigt und für schwerere Arbeit ein lokales oder gehostetes Modell zulässt.',
    audience: 'Mac-Nutzer, die eine KI wollen, die ihre Notizen, Mails und Dateien kennt und die Arbeit möglichst auf dem eigenen Rechner erledigt.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Sentient OS review',
    targetKeywords: [
      'sentient os test',
      'sentient os',
      'sentient os mac',
      'on-device ki mac',
      'lokaler ki-assistent mac',
      'sentient os lm studio',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Sentient OS ist eine quelloffene persönliche KI für den Mac, die erledigt, was sich auf dem Gerät erledigen lässt: Ein eingebautes On-Device-Modell liest die von Ihnen aktivierten Quellen, und Sie wählen, welches Modell die schwerere Arbeit übernimmt, auch ein größeres lokales.** Wir stufen sie als hybrid mit Lokal-first-Ansatz ein. Diese Rezension bezieht sich auf Version 3.2.3 und stützt sich auf die öffentlichen Seiten und das Quell-Repository des Herstellers, nicht auf einen Praxistest.',
    quickAnswerTop: {
      de: {
        question: 'Ist Sentient OS eine App für lokale KI?',
        answer: 'Weitgehend, und zwar von Grund auf: Der erste und umfangreichste Lesedurchgang läuft auf Ihrem Mac, den schwereren Schritt legen Sie selbst fest, lokal oder bei einem gehosteten Konto.',
        bullets: [
          'Ein Abonnement ist optional: Auch ein größeres lokales Modell funktioniert.',
          'Das Modell für die Wissensorganisation stellen Sie unter Einstellungen → AI Models & Accounts ein.',
          'Magic Reply hat eine eigene Anbieter-Einstellung unter Einstellungen → Magic Reply.',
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
        label: 'Sentient OS installieren',
        anchor: 'get-it',
      },
      {
        label: 'Auf einen Blick',
        anchor: 'at-a-glance',
      },
      {
        label: 'Was Sentient OS ist',
        anchor: 'what-is-sentient-os',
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
            text: 'Sentient OS liest Ihre Notizen, Mails und Dateien über Nacht auf Ihrem Mac und nutzt dieses Wissen, um Antworten zu entwerfen und kleine Aufgaben zu übernehmen.',
          },
          {
            type: 'plain-terms',
            text: 'Laut Hersteller bleibt der größte Teil des Lesens auf Ihrem Rechner, und Sie entscheiden, ob das darauf aufbauende Denken ein lokales Modell oder ein Online-Konto nutzt.',
          },
        ],
        items: [
          'Auf Ihrem Mac: Ein eingebautes Modell liest die aktivierten Quellen; dafür genügen 8 GB RAM.',
          'Ihre Wahl: ein ChatGPT- oder Claude-Konto, OpenRouter oder ein größeres lokales Modell.',
          'Ihr Wissen: einfache Markdown-Dateien in einem Ordner auf Ihrem Mac.',
          'Kosten: kostenlos unter AGPL-3.0; Gebühren Ihres KI-Anbieters, falls vorhanden, kommen getrennt hinzu.',
          'Plattform: nur macOS, Apple Silicon, macOS 15.4 oder neuer.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Sentient OS installieren',
        content: [
          '**Laden Sie die .dmg-Datei von GitHub Releases herunter oder installieren Sie per Homebrew.**',
        ],
        columns: [
          'Eintrag',
          'Link',
        ],
        rows: [
          {
            Eintrag: 'Mac-Installer (.dmg)',
            Link: '[GitHub Releases](https://github.com/Sentient-OS-Labs/sentient-os/releases/latest)',
          },
          {
            Eintrag: 'Website',
            Link: '[sentient-os.ai](https://sentient-os.ai)',
          },
          {
            Eintrag: 'Datenschutzerklärung',
            Link: '[Datenschutzerklärung von Sentient OS](https://sentient-os.ai/privacy)',
          },
          {
            Eintrag: 'Quellcode',
            Link: '[GitHub](https://github.com/Sentient-OS-Labs/sentient-os)',
          },
        ],
        note: 'Die README nennt auch einen Homebrew-Befehl: `brew install --cask sentient-os-labs/tap/sentient-os`. Für die Ersteinrichtung werden etwa 10 GB freier Speicher empfohlen. Der Hersteller nennt 8 GB RAM für das eingebaute Modell; ein größeres lokales Modell braucht mehr.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Auf einen Blick',
        columns: [
          'Merkmal',
          'Sentient OS',
        ],
        rows: [
          {
            Merkmal: 'Version',
            'Sentient OS': '3.2.3, veröffentlicht am 27. November 2026',
          },
          {
            Merkmal: 'Letztes Upstream-Update',
            'Sentient OS': '2. Dezember 2026',
          },
          {
            Merkmal: 'Typ',
            'Sentient OS': 'Mac-Desktop-App (Menüleiste, Notch)',
          },
          {
            Merkmal: 'Betrieb',
            'Sentient OS': 'Hybrid, lokal zuerst',
          },
          {
            Merkmal: 'Funktioniert mit lokalen LLMs',
            'Sentient OS': 'Ja, LM Studio oder kompatible Server',
          },
          {
            Merkmal: 'Plattform',
            'Sentient OS': 'macOS 15.4+, Apple Silicon',
          },
          {
            Merkmal: 'Lizenz',
            'Sentient OS': 'AGPL-3.0',
          },
          {
            Merkmal: 'Preis',
            'Sentient OS': 'Kostenlos',
          },
        ],
      },
      whatIs: {
        id: 'what-is-sentient-os',
        title: 'Was Sentient OS ist',
        content: [
          '**Sentient OS baut über Nacht ein verknüpftes Verständnis Ihrer Dateien, gespeicherten Screenshots, iMessage, WhatsApp, Apple Notes, Apple Mail und Apple Kalender auf und nutzt es tagsüber, um zu helfen.** Hersteller ist Sentient OS, Inc.; die Unternehmensseite von Y Combinator nennt den Jahrgang Fall 2026 und die Gründer Jesai Tarun und Aditya Vellanki.',
          'Zu den vom Hersteller beschriebenen Funktionen gehören:',
        ],
        items: [
          'Sidekick: übernimmt eine Aufgabe in Ihren eigenen Apps mit einem eigenen Mauszeiger, gestartet über die Notch oder eine Taste.',
          'Magic Reply: Doppeltippen auf die rechte Befehlstaste entwirft eine Antwort in Ihrem Stil; der Entwurf bleibt ungesendet.',
          'Proaktive Vorschläge: Morgenkarten, die Sie prüfen, bevor etwas ausgeführt wird.',
          'Eine Wissensbasis aus einfachen Markdown-Dateien in einem Ordner auf Ihrem Mac, die Sie lesen und bearbeiten können.',
          'Optionales verschlüsseltes Teilen, damit andere KI-Apps Ihr Wissen über MCP lesen können.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'Lokal zuerst, bei schwererer Arbeit Ihre Wahl',
        content: [
          '**Ein eingebautes Modell, laut README Gemma 4 E4B über LiteRT-LM, übernimmt das umfangreiche Lesen auf Ihrem Mac.** Laut README werden ausgewählte Quellen auf dem Gerät analysiert, ohne dass für diesen ersten Durchgang jede Datei oder Unterhaltung hochgeladen wird; Filter sortieren irrelevantes Material und gängige sensible Kennungen aus, bevor Zusammenfassungen weitergegeben werden.',
          'Die Zusammenfassungen gehen dann an die KI Ihrer Wahl: ein ChatGPT- oder Claude-Konto, OpenRouter oder ein anderer kompatibler Endpunkt oder ein größeres lokales Modell in LM Studio oder einem anderen unterstützten lokalen Server. Mit einem lokalen Modell können diese Abläufe laut README offline laufen, sobald die Modelle heruntergeladen sind. Ein großes Vision-Modell braucht deutlich mehr Speicher als die Basis von 8 GB, die nur das eingebaute Modell abdeckt.',
          'Einige Funktionen haben eigene Wege, die Datenschutzerklärung und README beschreiben. Magic Reply nutzt standardmäßig für frühe Nutzer eine abgedeckte OpenAI-Route mit Zero Data Retention und lässt sich auf Ihren eigenen Anbieter umstellen, auch auf ein lokales Modell. Zusammenfassen, Korrekturlesen und Sprachdiktat nutzen getrennte Cloud-Dienste, und Surfen oder E-Mail-Versand brauchen Internet. Absturzberichte und Nutzungsanalysen sind in Release-Builds standardmäßig aktiv und lassen sich unter Einstellungen → System ausschalten; laut Richtlinie werden Ihre Wissensbasis und Aufgabeninhalte nie für Analysen erhoben.',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: 'Ein lokales Modell für die schwerere Arbeit nutzen',
        content: [
          '**Um Sentient OS auf ein lokales Modell zu richten, brauchen Sie ein Modell mit Bildverständnis, einen lokalen Server und zwei Einstellungen.** Diese Schritte fassen die README zusammen; wir haben sie nicht ausgeführt.',
        ],
        numberedItems: [
          'Starten Sie ein kompatibles Modell mit Bildverständnis in LM Studio oder einem anderen unterstützten lokalen Server.',
          'Wählen Sie es unter Einstellungen → AI Models & Accounts aus.',
          'Wählen Sie unter Einstellungen → Magic Reply separat einen lokalen Anbieter für Entwürfe; dort werden Endpunkte von LM Studio und Ollama unterstützt.',
          'Nutzen Sie lokale Wissensquellen wie Apple Mail und Kalender und lassen Sie das optionale Cloud-Teilen aus.',
        ],
        note: 'Die Hauptverbindung nutzt die Responses API und eine Bildprüfung; ob ein Modell passt, hängt von Quantisierung, Kontextgröße und freiem Speicher ab. Eine RAM-Angabe für größere Modelle haben wir nicht gefunden.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preis und Lizenz',
        content: [
          '**Sentient OS ist kostenlos, und mit dem Einführungsangebot des Herstellers behalten die nächsten 1.000 Nutzer es lebenslang kostenlos.** Der Quellcode steht unter AGPL-3.0; laut FAQ ist das Geschäft des Herstellers im Unternehmensbereich angesiedelt (Arbeitsintegrationen, kommerzielle Lizenzierung und Support). Gebühren des angebundenen KI-Anbieters, falls vorhanden, kommen getrennt hinzu.',
          'Die abgedeckte Magic-Reply-Route ist ein separates Angebot für frühe Nutzer. Laut README erhalten die ersten Teams zudem für begrenzte Zeit alles kostenlos.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Sentient OS im Vergleich zu Alternativen',
        content: [
          'Diese vier Verzeichniseinträge sind ebenfalls Desktop-Assistenten oder Agenten, die mit dem Kontext Ihres Computers arbeiten.',
        ],
        columns: [
          'App',
          'Form',
          'Preis und Lizenz',
          'Hauptunterschied',
        ],
        rows: [
          {
            App: 'Sentient OS',
            Form: 'Mac-App, Menüleiste und Notch',
            'Preis und Lizenz': 'Kostenlos, AGPL-3.0',
            Hauptunterschied: 'Lesen auf dem Gerät, dann Ihr Modell',
          },
          {
            App: '[Screenpipe](/de/power-local-llm/screenpipe-review)',
            Form: 'Desktop-App',
            'Preis und Lizenz': 'Freemium, Quelltext einsehbar',
            Hauptunterschied: 'Durchsuchbarer Bildschirm- und Audioverlauf',
          },
          {
            App: '[Halo](/de/power-local-llm/halo-review)',
            Form: 'Desktop-App',
            'Preis und Lizenz': 'Kostenlos, MIT',
            Hauptunterschied: 'Chat, Coding-Agenten, KI-Browser',
          },
          {
            App: '[Dayflow](/de/power-local-llm/dayflow-review)',
            Form: 'Mac-App',
            'Preis und Lizenz': 'Freemium, MIT',
            Hauptunterschied: 'Zeitleiste Ihres Arbeitstags',
          },
          {
            App: '[Local Operator](/de/power-local-llm/local-operator-review)',
            Form: 'Desktop-App',
            'Preis und Lizenz': 'Kostenlos, MIT',
            Hauptunterschied: 'Agent, der Code auf Ihrem Rechner ausführt',
          },
        ],
        note: 'Angaben zu den anderen Tools stammen aus unseren Verzeichniseinträgen und deren Recherche und können sich ändern; prüfen Sie jedes Projekt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Brauche ich ein ChatGPT- oder Claude-Abonnement?',
            a: 'Nein. Laut README ist kein separates Sentient-Konto nötig, und Sie können ein ChatGPT- oder Claude-Konto, einen API-Anbieter oder ein kompatibles lokales Modell wählen. Apple Mail und Kalender funktionieren ohne ChatGPT- oder Claude-Abonnement.',
          },
          {
            q: 'Zeichnet die App ständig meinen Bildschirm auf?',
            a: 'Nein, laut FAQ auf der Herstellerseite. Sie lernt aus den von Ihnen aktivierten Quellen, und Screenshots entstehen, wenn Sie Sidekick, Magic Reply oder Zusammenfassen aufrufen.',
          },
          {
            q: 'Sendet Magic Reply meine Nachrichten?',
            a: 'Laut README nein: Der Entwurf bleibt ungesendet, bis Sie ihn gelesen, bearbeitet und selbst gesendet haben.',
          },
          {
            q: 'Läuft sie auf einem Intel-Mac oder unter Windows?',
            a: 'Die veröffentlichte App benötigt einen Mac mit Apple Silicon (M1 oder neuer) und macOS 15.4 oder neuer. Diese Rezension behandelt nur die Mac-App.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: [
          'Sentient OS ist einen Versuch wert, wenn Sie einen Assistenten wollen, der Ihre Notizen, Mails und Dateien kennt und den Großteil des Lesens auf Ihrem eigenen Mac erledigt.',
          'Wählen Sie zuerst das Modell für die schwerere Arbeit: Ein lokales behält mehr auf dem Gerät, ein ChatGPT- oder Claude-Konto bietet mehr Reserven bei bescheidener Hardware. Prüfen Sie die Einstellungen für Magic Reply und die Schnellaktionen einmal, und beachten Sie, dass wir die App nicht selbst getestet haben.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Sentient OS](https://sentient-os.ai/) — Produktübersicht und FAQ.',
          '[Privacy at the core](https://sentient-os.ai/privacy-core) — Datenfluss und lokale Einrichtung.',
          '[Datenschutzerklärung](https://sentient-os.ai/privacy) — Datenverarbeitung, Analysen, Dienstleister.',
          '[Sentient OS auf GitHub](https://github.com/Sentient-OS-Labs/sentient-os) — README, AGPL-3.0-Lizenz, Aktivität.',
          '[Release 3.2.3](https://github.com/Sentient-OS-Labs/sentient-os/releases/tag/3.2.3) — Version, Datum, .dmg-Datei.',
          '[Unternehmensseite bei Y Combinator](https://www.ycombinator.com/companies/sentient-os) — Jahrgang, Gründer, Standort.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Screenpipe Review](/de/power-local-llm/screenpipe-review) — ein durchsuchbarer Verlauf von Bildschirm und Audio.',
          '[Halo Review](/de/power-local-llm/halo-review) — eine KI-Arbeitsstation für den Desktop mit Agenten.',
          '[Dayflow Review](/de/power-local-llm/dayflow-review) — eine Mac-Zeitleiste Ihres Arbeitstags.',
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
    heroImage: '/images/sentient-os-review-hero-es.webp',
    title: 'Reseña de Sentient OS: IA para Mac con prioridad local y el modelo que elijas',
    seoTitle: 'Reseña de Sentient OS: IA local para Mac, tu modelo',
    intro: 'Sentient OS es una IA personal de código abierto para Mac que hace su primera lectura en el propio dispositivo. Esta reseña explica cómo conseguirla, qué se ejecuta en local, qué partes puedes dirigir a un modelo de tu elección y qué conviene revisar primero.',
    metaDescription: 'Reseña de Sentient OS: IA para Mac que lee tus notas, correos y archivos en el dispositivo. Para el resto eliges modelo local o alojado. Sin prueba propia.',
    twitterDescription: 'Reseña de Sentient OS: una IA para Mac con prioridad local que hace la lectura de gran volumen en el dispositivo y deja elegir un modelo local o alojado para el trabajo más pesado.',
    audience: 'Usuarios de Mac que quieren una IA que conozca sus notas, correos y archivos y prefiera trabajar en su propio equipo.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Sentient OS review',
    targetKeywords: [
      'reseña sentient os',
      'sentient os',
      'sentient os mac',
      'ia en el dispositivo mac',
      'asistente de ia local mac',
      'sentient os lm studio',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Sentient OS es una IA personal de código abierto para Mac que hace en el dispositivo lo que puede: un modelo integrado lee las fuentes que activas, y tú eliges qué modelo se ocupa del trabajo más pesado, incluido uno local más grande.** La clasificamos como híbrida con prioridad local. Esta reseña cubre la versión 3.2.3 y se basa en las páginas públicas y el repositorio de código del fabricante, no en una prueba práctica.',
    quickAnswerTop: {
      es: {
        question: '¿Es Sentient OS una app de IA local?',
        answer: 'En gran medida, por diseño: la primera lectura, la más voluminosa, ocurre en tu Mac, y el paso más pesado lo colocas tú en local o en una cuenta alojada.',
        bullets: [
          'Una suscripción es opcional: también funciona un modelo local más grande.',
          'Elige el modelo para organizar el conocimiento en Ajustes → AI Models & Accounts.',
          'Magic Reply tiene su propio ajuste de proveedor en Ajustes → Magic Reply.',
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
        label: 'Cómo conseguir Sentient OS',
        anchor: 'get-it',
      },
      {
        label: 'De un vistazo',
        anchor: 'at-a-glance',
      },
      {
        label: 'Qué es Sentient OS',
        anchor: 'what-is-sentient-os',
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
            text: 'Sentient OS lee tus notas, correos y archivos por la noche en tu Mac y usa ese conocimiento para redactar respuestas y encargarse de tareas pequeñas.',
          },
          {
            type: 'plain-terms',
            text: 'Según el fabricante, la mayor parte de la lectura se queda en tu ordenador, y tú decides si el razonamiento posterior usa un modelo local o una cuenta en línea.',
          },
        ],
        items: [
          'En tu Mac: un modelo integrado lee las fuentes activadas; le bastan 8 GB de RAM.',
          'Tu elección: una cuenta de ChatGPT o Claude, OpenRouter o un modelo local más grande.',
          'Tu conocimiento: archivos Markdown sencillos en una carpeta de tu Mac.',
          'Coste: gratis con AGPL-3.0; los cargos de tu proveedor de IA, si los hay, son aparte.',
          'Plataforma: solo macOS, Apple silicon, macOS 15.4 o posterior.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguir Sentient OS',
        content: [
          '**Descarga el .dmg desde GitHub Releases o instálala con Homebrew.**',
        ],
        columns: [
          'Elemento',
          'Enlace',
        ],
        rows: [
          {
            Elemento: 'Instalador para Mac (.dmg)',
            Enlace: '[GitHub Releases](https://github.com/Sentient-OS-Labs/sentient-os/releases/latest)',
          },
          {
            Elemento: 'Sitio web',
            Enlace: '[sentient-os.ai](https://sentient-os.ai)',
          },
          {
            Elemento: 'Política de privacidad',
            Enlace: '[Política de privacidad de Sentient OS](https://sentient-os.ai/privacy)',
          },
          {
            Elemento: 'Código fuente',
            Enlace: '[GitHub](https://github.com/Sentient-OS-Labs/sentient-os)',
          },
        ],
        note: 'El README también da un comando de Homebrew: `brew install --cask sentient-os-labs/tap/sentient-os`. Para la configuración inicial se sugieren unos 10 GB libres. El fabricante indica 8 GB de RAM para el modelo integrado; un modelo local más grande necesita más.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'De un vistazo',
        columns: [
          'Atributo',
          'Sentient OS',
        ],
        rows: [
          {
            Atributo: 'Versión',
            'Sentient OS': '3.2.3, publicada el 27 de noviembre de 2026',
          },
          {
            Atributo: 'Última actualización del proyecto',
            'Sentient OS': '2 de diciembre de 2026',
          },
          {
            Atributo: 'Tipo',
            'Sentient OS': 'App de escritorio para Mac (barra de menús, notch)',
          },
          {
            Atributo: 'Ejecución',
            'Sentient OS': 'Híbrida, primero local',
          },
          {
            Atributo: 'Funciona con LLM locales',
            'Sentient OS': 'Sí, LM Studio o servidores compatibles',
          },
          {
            Atributo: 'Plataforma',
            'Sentient OS': 'macOS 15.4+, Apple silicon',
          },
          {
            Atributo: 'Licencia',
            'Sentient OS': 'AGPL-3.0',
          },
          {
            Atributo: 'Precio',
            'Sentient OS': 'Gratis',
          },
        ],
      },
      whatIs: {
        id: 'what-is-sentient-os',
        title: 'Qué es Sentient OS',
        content: [
          '**Sentient OS construye por la noche una comprensión conectada de tus archivos, capturas guardadas, iMessage, WhatsApp, Notas, Mail y Calendario de Apple, y la usa durante el día para ayudarte.** La crea Sentient OS, Inc.; la página de la empresa en Y Combinator indica la promoción Fall 2026 y a los fundadores Jesai Tarun y Aditya Vellanki.',
          'Entre las funciones que describe el fabricante:',
        ],
        items: [
          'Sidekick: se encarga de una tarea en tus propias apps con su propio cursor, iniciada desde el notch o con una tecla.',
          'Magic Reply: pulsar dos veces la tecla Comando derecha redacta una respuesta con tu estilo; el borrador queda sin enviar.',
          'Sugerencias proactivas: tarjetas matutinas que revisas antes de que se haga nada.',
          'Una base de conocimiento de archivos Markdown sencillos en una carpeta de tu Mac que puedes leer y editar.',
          'Uso compartido cifrado opcional para que otras apps de IA lean tu conocimiento mediante MCP.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'Primero en local, tú eliges para el trabajo más pesado',
        content: [
          '**Un modelo integrado, Gemma 4 E4B mediante LiteRT-LM según el README, se encarga de la lectura de gran volumen en tu Mac.** Según el README, las fuentes seleccionadas se analizan en el dispositivo sin subir cada archivo o conversación en esa primera pasada, y unos filtros ayudan a descartar material irrelevante e identificadores sensibles habituales antes de que los resúmenes avancen.',
          'Los resúmenes pasan después a la IA que elijas: una cuenta de ChatGPT o Claude, OpenRouter u otro punto de acceso compatible, o un modelo local más grande en LM Studio u otro servidor local compatible. Con un modelo local, el README indica que estos flujos pueden funcionar sin conexión una vez descargados los modelos. Un modelo de visión grande necesita mucha más memoria que la base de 8 GB, que solo cubre el modelo integrado.',
          'Algunas funciones tienen sus propias rutas, que describen la política de privacidad y el README. Magic Reply usa por defecto, para los primeros usuarios, una ruta de OpenAI cubierta con Zero Data Retention y puede dirigirse a tu propio proveedor, incluido un modelo local. Resumir, Revisar y el dictado por voz usan servicios en la nube independientes, y navegar o enviar correo requiere internet. Los informes de fallos y las analíticas de uso están activados por defecto en las versiones finales y se pueden desactivar en Ajustes → Sistema; según la política, tu base de conocimiento y el contenido de las tareas nunca se recogen para analíticas.',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: 'Usar un modelo local para el trabajo más pesado',
        content: [
          '**Dirigir Sentient OS a un modelo local requiere un modelo con visión, un servidor local y dos ajustes.** Estos pasos resumen el README; no los hemos ejecutado.',
        ],
        numberedItems: [
          'Ejecuta un modelo compatible con visión en LM Studio u otro servidor local compatible.',
          'Selecciónalo en Ajustes → AI Models & Accounts.',
          'Elige por separado un proveedor local para los borradores en Ajustes → Magic Reply; allí se admiten puntos de acceso de LM Studio y Ollama.',
          'Usa fuentes de conocimiento locales como Mail y Calendario de Apple y deja desactivado el uso compartido en la nube opcional.',
        ],
        note: 'La conexión principal usa la API Responses y una comprobación de visión, y que encaje depende de la cuantización, el tamaño de contexto y la memoria libre. No encontramos una cifra de RAM para modelos más grandes.',
      },
      pricing: {
        id: 'pricing',
        title: 'Precio y licencia',
        content: [
          '**Sentient OS es gratis, y la oferta de lanzamiento del fabricante deja a los próximos 1000 usuarios conservarla gratis de por vida.** El código fuente es AGPL-3.0; según su FAQ, el negocio del fabricante es empresarial (integraciones de trabajo, licencias comerciales y soporte). Los cargos del proveedor de IA que conectes, si los hay, son aparte.',
          'La ruta cubierta de Magic Reply es una oferta aparte para los primeros usuarios. El README también dice que los primeros equipos lo reciben todo gratis durante un tiempo limitado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Sentient OS frente a las alternativas',
        content: [
          'Estas cuatro fichas del directorio también son asistentes o agentes de escritorio que trabajan con el contexto de tu ordenador.',
        ],
        columns: [
          'App',
          'Formato',
          'Precio y licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: 'Sentient OS',
            Formato: 'App para Mac, barra de menús y notch',
            'Precio y licencia': 'Gratis, AGPL-3.0',
            'Diferencia clave': 'Lectura en el dispositivo y luego tu modelo',
          },
          {
            App: '[Screenpipe](/es/power-local-llm/screenpipe-review)',
            Formato: 'App de escritorio',
            'Precio y licencia': 'Freemium, código disponible',
            'Diferencia clave': 'Historial de pantalla y audio con búsqueda',
          },
          {
            App: '[Halo](/es/power-local-llm/halo-review)',
            Formato: 'App de escritorio',
            'Precio y licencia': 'Gratis, MIT',
            'Diferencia clave': 'Chat, agentes de código, navegador con IA',
          },
          {
            App: '[Dayflow](/es/power-local-llm/dayflow-review)',
            Formato: 'App para Mac',
            'Precio y licencia': 'Freemium, MIT',
            'Diferencia clave': 'Línea de tiempo de tu jornada',
          },
          {
            App: '[Local Operator](/es/power-local-llm/local-operator-review)',
            Formato: 'App de escritorio',
            'Precio y licencia': 'Gratis, MIT',
            'Diferencia clave': 'Agente que ejecuta código en tu ordenador',
          },
        ],
        note: 'Los detalles de las otras herramientas proceden de nuestras fichas del directorio y su investigación y pueden cambiar; revisa cada proyecto.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesito una suscripción de ChatGPT o Claude?',
            a: 'No. El README dice que no hace falta una cuenta de Sentient aparte, y puedes elegir una cuenta de ChatGPT o Claude, un proveedor de API o un modelo local compatible. Mail y Calendario de Apple funcionan sin suscripción a ChatGPT o Claude.',
          },
          {
            q: '¿Graba mi pantalla todo el tiempo?',
            a: 'No, según la FAQ del sitio del fabricante. Aprende de las fuentes que activas, y se hacen capturas cuando invocas Sidekick, Magic Reply o Resumir.',
          },
          {
            q: '¿Magic Reply envía mis mensajes?',
            a: 'Según el README, no: el borrador queda sin enviar hasta que lo leas, lo edites y lo envíes tú.',
          },
          {
            q: '¿Funciona en un Mac con Intel o en Windows?',
            a: 'La app publicada necesita un Mac con Apple silicon (M1 o posterior) y macOS 15.4 o posterior. Esta reseña cubre solo la app para Mac.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: [
          'Sentient OS merece una prueba si quieres un asistente que conozca tus notas, correos y archivos y haga la mayor parte de su lectura en tu propio Mac.',
          'Elige primero el modelo para el trabajo más pesado: uno local mantiene más cosas en el dispositivo, mientras que una cuenta de ChatGPT o Claude da más margen en equipos modestos. Revisa una vez los ajustes de Magic Reply y de las acciones rápidas, y ten en cuenta que no hemos probado la app nosotros mismos.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Sentient OS](https://sentient-os.ai/) — resumen del producto y FAQ.',
          '[Privacy at the core](https://sentient-os.ai/privacy-core) — flujo de datos y configuración local.',
          '[Política de privacidad](https://sentient-os.ai/privacy) — tratamiento de datos, analíticas, proveedores.',
          '[Sentient OS en GitHub](https://github.com/Sentient-OS-Labs/sentient-os) — README, licencia AGPL-3.0, actividad.',
          '[Versión 3.2.3](https://github.com/Sentient-OS-Labs/sentient-os/releases/tag/3.2.3) — versión, fecha, archivo .dmg.',
          '[Página de la empresa en Y Combinator](https://www.ycombinator.com/companies/sentient-os) — promoción, fundadores, ubicación.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Screenpipe](/es/power-local-llm/screenpipe-review) — un historial con búsqueda de tu pantalla y audio.',
          '[Reseña de Halo](/es/power-local-llm/halo-review) — una estación de trabajo de IA de escritorio con agentes.',
          '[Reseña de Dayflow](/es/power-local-llm/dayflow-review) — una línea de tiempo en Mac de tu jornada.',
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
    heroImage: '/images/sentient-os-review-hero-fr.webp',
    title: 'Test de Sentient OS : une IA Mac locale d’abord, avec le modèle de votre choix',
    seoTitle: 'Sentient OS : IA Mac locale, modèle au choix – test',
    intro: 'Sentient OS est une IA personnelle open source pour Mac qui effectue sa première lecture sur l’appareil. Ce test explique comment l’obtenir, ce qui tourne en local, quelles parties vous pouvez confier au modèle de votre choix et ce qu’il faut vérifier d’abord.',
    metaDescription: 'Test de Sentient OS : IA Mac qui lit vos notes, e-mails et fichiers sur l’appareil. Pour le reste, modèle local ou hébergé au choix. Non testé nous-mêmes.',
    twitterDescription: 'Test de Sentient OS : une IA Mac locale d’abord qui fait le gros de la lecture sur l’appareil et laisse choisir un modèle local ou hébergé pour le travail plus lourd.',
    audience: 'Utilisateurs de Mac qui veulent une IA connaissant leurs notes, e-mails et fichiers et qui préfère travailler sur leur propre machine.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Sentient OS review',
    targetKeywords: [
      'test sentient os',
      'sentient os',
      'sentient os mac',
      'ia sur l’appareil mac',
      'assistant ia local mac',
      'sentient os lm studio',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Sentient OS est une IA personnelle open source pour Mac qui fait sur l’appareil tout ce qu’elle peut : un modèle intégré lit les sources que vous activez, et vous choisissez le modèle qui prend en charge le travail plus lourd, y compris un modèle local plus grand.** Nous la classons comme hybride, avec priorité au local. Ce test porte sur la version 3.2.3 et s’appuie sur les pages publiques et le dépôt source de l’éditeur, pas sur un essai pratique.',
    quickAnswerTop: {
      fr: {
        question: 'Sentient OS est-elle une application d’IA locale ?',
        answer: 'En grande partie, par conception : la première lecture, la plus volumineuse, se fait sur votre Mac, et l’étape plus lourde, vous la placez en local ou chez un compte hébergé.',
        bullets: [
          'Un abonnement est facultatif : un modèle local plus grand fonctionne aussi.',
          'Réglez le modèle d’organisation des connaissances dans Réglages → AI Models & Accounts.',
          'Magic Reply a son propre réglage de fournisseur dans Réglages → Magic Reply.',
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
        label: 'Obtenir Sentient OS',
        anchor: 'get-it',
      },
      {
        label: 'En bref',
        anchor: 'at-a-glance',
      },
      {
        label: 'Qu’est-ce que Sentient OS',
        anchor: 'what-is-sentient-os',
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
            text: 'Sentient OS lit vos notes, e-mails et fichiers pendant la nuit sur votre Mac et s’en sert pour rédiger des réponses et prendre en charge de petites tâches.',
          },
          {
            type: 'plain-terms',
            text: 'Selon l’éditeur, l’essentiel de la lecture reste sur votre ordinateur, et vous décidez si la réflexion qui s’y ajoute passe par un modèle local ou un compte en ligne.',
          },
        ],
        items: [
          'Sur votre Mac : un modèle intégré lit les sources activées ; 8 Go de RAM suffisent.',
          'Votre choix : un compte ChatGPT ou Claude, OpenRouter ou un modèle local plus grand.',
          'Vos connaissances : de simples fichiers Markdown dans un dossier sur votre Mac.',
          'Coût : gratuit sous AGPL-3.0 ; les frais de votre fournisseur d’IA, le cas échéant, sont distincts.',
          'Plateforme : macOS uniquement, Apple silicon, macOS 15.4 ou plus récent.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir Sentient OS',
        content: [
          '**Téléchargez le fichier .dmg depuis GitHub Releases ou installez avec Homebrew.**',
        ],
        columns: [
          'Élément',
          'Lien',
        ],
        rows: [
          {
            'Élément': 'Installateur Mac (.dmg)',
            Lien: '[GitHub Releases](https://github.com/Sentient-OS-Labs/sentient-os/releases/latest)',
          },
          {
            'Élément': 'Site web',
            Lien: '[sentient-os.ai](https://sentient-os.ai)',
          },
          {
            'Élément': 'Politique de confidentialité',
            Lien: '[Politique de confidentialité de Sentient OS](https://sentient-os.ai/privacy)',
          },
          {
            'Élément': 'Code source',
            Lien: '[GitHub](https://github.com/Sentient-OS-Labs/sentient-os)',
          },
        ],
        note: 'Le README donne aussi une commande Homebrew : `brew install --cask sentient-os-labs/tap/sentient-os`. Environ 10 Go d’espace libre sont conseillés pour la configuration initiale. L’éditeur indique 8 Go de RAM pour le modèle intégré ; un modèle local plus grand en demande davantage.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'En bref',
        columns: [
          'Attribut',
          'Sentient OS',
        ],
        rows: [
          {
            Attribut: 'Version',
            'Sentient OS': '3.2.3, publiée le 27 novembre 2026',
          },
          {
            Attribut: 'Dernière mise à jour amont',
            'Sentient OS': '2 décembre 2026',
          },
          {
            Attribut: 'Type',
            'Sentient OS': 'Application Mac (barre des menus, notch)',
          },
          {
            Attribut: 'Exécution',
            'Sentient OS': 'Hybride, local d’abord',
          },
          {
            Attribut: 'Compatible LLM locaux',
            'Sentient OS': 'Oui, LM Studio ou serveurs compatibles',
          },
          {
            Attribut: 'Plateforme',
            'Sentient OS': 'macOS 15.4+, Apple silicon',
          },
          {
            Attribut: 'Licence',
            'Sentient OS': 'AGPL-3.0',
          },
          {
            Attribut: 'Prix',
            'Sentient OS': 'Gratuit',
          },
        ],
      },
      whatIs: {
        id: 'what-is-sentient-os',
        title: 'Qu’est-ce que Sentient OS',
        content: [
          '**Sentient OS construit pendant la nuit une compréhension reliée de vos fichiers, captures d’écran enregistrées, iMessage, WhatsApp, Notes, Mail et Calendrier d’Apple, puis s’en sert pour vous aider dans la journée.** Elle est éditée par Sentient OS, Inc. ; la page de l’entreprise chez Y Combinator indique la promotion Fall 2026 et les fondateurs Jesai Tarun et Aditya Vellanki.',
          'Parmi les fonctions décrites par l’éditeur :',
        ],
        items: [
          'Sidekick : prend en charge une tâche dans vos propres applications avec son propre curseur, lancée depuis le notch ou une touche.',
          'Magic Reply : un double appui sur la touche Commande droite rédige une réponse dans votre style ; le brouillon reste non envoyé.',
          'Suggestions proactives : des cartes du matin que vous examinez avant toute action.',
          'Une base de connaissances en simples fichiers Markdown, dans un dossier sur votre Mac, que vous pouvez lire et modifier.',
          'Un partage chiffré facultatif pour que d’autres applications d’IA lisent vos connaissances via MCP.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'Local d’abord, votre choix pour le travail plus lourd',
        content: [
          '**Un modèle intégré, Gemma 4 E4B via LiteRT-LM selon le README, assure le gros de la lecture sur votre Mac.** Selon le README, les sources sélectionnées sont analysées sur l’appareil sans envoyer chaque fichier ou conversation pour ce premier passage, et des filtres écartent le contenu non pertinent et les identifiants sensibles courants avant que les résumés ne continuent.',
          'Les résumés vont ensuite à l’IA que vous choisissez : un compte ChatGPT ou Claude, OpenRouter ou un autre point d’accès compatible, ou un modèle local plus grand dans LM Studio ou un autre serveur local pris en charge. Avec un modèle local, le README indique que ces traitements peuvent fonctionner hors ligne une fois les modèles téléchargés. Un grand modèle de vision demande bien plus de mémoire que la base de 8 Go, qui ne couvre que le modèle intégré.',
          'Quelques fonctions ont leurs propres circuits, décrits par la politique de confidentialité et le README. Magic Reply utilise par défaut, pour les premiers utilisateurs, une route OpenAI prise en charge avec Zero Data Retention, et peut être orientée vers votre propre fournisseur, y compris un modèle local. Résumer, Relire et la dictée vocale passent par des services cloud distincts, et naviguer ou envoyer un e-mail demande Internet. Les rapports de plantage et les statistiques d’usage sont activés par défaut dans les versions finales et se désactivent dans Réglages → Système ; selon la politique, votre base de connaissances et le contenu des tâches ne sont jamais collectés à des fins d’analyse.',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: 'Utiliser un modèle local pour le travail plus lourd',
        content: [
          '**Pour orienter Sentient OS vers un modèle local, il faut un modèle capable de vision, un serveur local et deux réglages.** Ces étapes résument le README ; nous ne les avons pas exécutées.',
        ],
        numberedItems: [
          'Lancez un modèle compatible capable de vision dans LM Studio ou un autre serveur local pris en charge.',
          'Sélectionnez-le dans Réglages → AI Models & Accounts.',
          'Choisissez séparément un fournisseur local pour les brouillons dans Réglages → Magic Reply ; les points d’accès LM Studio et Ollama y sont pris en charge.',
          'Utilisez des sources de connaissances locales comme Mail et Calendrier d’Apple, et laissez le partage cloud facultatif désactivé.',
        ],
        note: 'La connexion principale utilise l’API Responses et un contrôle de vision, et l’adéquation dépend de la quantification, de la taille du contexte et de la mémoire disponible. Nous n’avons trouvé aucune indication de RAM pour les modèles plus grands.',
      },
      pricing: {
        id: 'pricing',
        title: 'Prix et licence',
        content: [
          '**Sentient OS est gratuit, et l’offre de lancement de l’éditeur laisse les 1 000 prochains utilisateurs le garder gratuit à vie.** Le code source est sous AGPL-3.0 ; d’après sa FAQ, l’activité de l’éditeur est tournée vers les entreprises (intégrations professionnelles, licences commerciales et support). Les frais du fournisseur d’IA que vous connectez, le cas échéant, sont distincts.',
          'La route Magic Reply prise en charge est une offre distincte pour les premiers utilisateurs. Le README précise aussi que les premières équipes ont tout gratuitement pour une durée limitée.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Sentient OS face aux alternatives',
        content: [
          'Ces quatre fiches de l’annuaire sont aussi des assistants ou agents de bureau qui exploitent le contexte de votre ordinateur.',
        ],
        columns: [
          'Application',
          'Forme',
          'Prix et licence',
          'Différence clé',
        ],
        rows: [
          {
            Application: 'Sentient OS',
            Forme: 'App Mac, barre des menus et notch',
            'Prix et licence': 'Gratuit, AGPL-3.0',
            'Différence clé': 'Lecture sur l’appareil, puis votre modèle',
          },
          {
            Application: '[Screenpipe](/fr/power-local-llm/screenpipe-review)',
            Forme: 'App de bureau',
            'Prix et licence': 'Freemium, code consultable',
            'Différence clé': 'Historique d’écran et d’audio consultable',
          },
          {
            Application: '[Halo](/fr/power-local-llm/halo-review)',
            Forme: 'App de bureau',
            'Prix et licence': 'Gratuit, MIT',
            'Différence clé': 'Chat, agents de code, navigateur IA',
          },
          {
            Application: '[Dayflow](/fr/power-local-llm/dayflow-review)',
            Forme: 'App Mac',
            'Prix et licence': 'Freemium, MIT',
            'Différence clé': 'Chronologie de votre journée de travail',
          },
          {
            Application: '[Local Operator](/fr/power-local-llm/local-operator-review)',
            Forme: 'App de bureau',
            'Prix et licence': 'Gratuit, MIT',
            'Différence clé': 'Agent qui exécute du code sur votre ordinateur',
          },
        ],
        note: 'Les détails sur les autres outils viennent de nos fiches d’annuaire et de leurs recherches et peuvent changer ; vérifiez chaque projet.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il un abonnement ChatGPT ou Claude ?',
            a: 'Non. Le README indique qu’aucun compte Sentient distinct n’est nécessaire, et vous pouvez choisir un compte ChatGPT ou Claude, un fournisseur d’API ou un modèle local compatible. Mail et Calendrier d’Apple fonctionnent sans abonnement ChatGPT ou Claude.',
          },
          {
            q: 'L’application enregistre-t-elle mon écran en permanence ?',
            a: 'Non, d’après la FAQ du site de l’éditeur. Elle apprend des sources que vous activez, et des captures d’écran sont faites quand vous lancez Sidekick, Magic Reply ou Résumer.',
          },
          {
            q: 'Magic Reply envoie-t-il mes messages ?',
            a: 'D’après le README, non : le brouillon reste non envoyé tant que vous ne l’avez pas lu, modifié et envoyé vous-même.',
          },
          {
            q: 'Fonctionne-t-elle sur un Mac Intel ou sous Windows ?',
            a: 'L’application publiée demande un Mac Apple silicon (M1 ou plus récent) avec macOS 15.4 ou plus récent. Ce test ne couvre que l’application Mac.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: [
          'Sentient OS mérite d’être essayée si vous voulez un assistant qui connaît vos notes, e-mails et fichiers et fait l’essentiel de sa lecture sur votre propre Mac.',
          'Choisissez d’abord le modèle du travail plus lourd : un modèle local garde davantage sur l’appareil, tandis qu’un compte ChatGPT ou Claude offre plus de marge sur un matériel modeste. Vérifiez une fois les réglages de Magic Reply et des actions rapides, et notez que nous n’avons pas testé l’application nous-mêmes.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Sentient OS](https://sentient-os.ai/) — présentation du produit et FAQ.',
          '[Privacy at the core](https://sentient-os.ai/privacy-core) — flux de données et configuration locale.',
          '[Politique de confidentialité](https://sentient-os.ai/privacy) — traitement des données, statistiques, prestataires.',
          '[Sentient OS sur GitHub](https://github.com/Sentient-OS-Labs/sentient-os) — README, licence AGPL-3.0, activité.',
          '[Version 3.2.3](https://github.com/Sentient-OS-Labs/sentient-os/releases/tag/3.2.3) — version, date, fichier .dmg.',
          '[Page de l’entreprise chez Y Combinator](https://www.ycombinator.com/companies/sentient-os) — promotion, fondateurs, lieu.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur Screenpipe](/fr/power-local-llm/screenpipe-review) — un historique consultable de votre écran et de votre audio.',
          '[Test de Halo](/fr/power-local-llm/halo-review) — un poste de travail IA de bureau avec agents.',
          '[Test de Dayflow](/fr/power-local-llm/dayflow-review) — une chronologie Mac de votre journée de travail.',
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
    heroImage: '/images/sentient-os-review-hero-ja.webp',
    title: 'Sentient OSレビュー：ローカル優先のMac向けAIと選べるモデル',
    seoTitle: 'Sentient OSレビュー：ローカル優先のMac向けAI',
    intro: 'Sentient OSは、最初の読み取りを端末上で行うオープンソースのMac向けパーソナルAIです。このレビューでは、入手方法、ローカルで動く部分、好きなモデルに切り替えられる部分、最初に確認したい点を紹介します。',
    metaDescription: 'Sentient OSのレビュー。メモ・メール・ファイルを端末上で読むオープンソースのMac向けAIで、残りの処理はローカルかホスト型のモデルを選べます。実機テストは未実施です。',
    twitterDescription: 'Sentient OSレビュー：大量の読み取りを端末上で行い、負荷の高い処理にはローカルまたはホスト型モデルを選べる、ローカル優先のMac向けAIです。',
    audience: 'メモ、メール、ファイルを把握し、できるだけ自分のMac上で作業するAIを求めるMacユーザー。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Sentient OS review',
    targetKeywords: [
      'sentient os レビュー',
      'sentient os',
      'sentient os mac',
      'オンデバイスai mac',
      'ローカルaiアシスタント mac',
      'sentient os lm studio',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Sentient OSは、端末でできることは端末で行うオープンソースのMac向けパーソナルAIです。内蔵のオンデバイスモデルが有効にしたソースを読み取り、負荷の高い処理を担うモデルは、大きめのローカルモデルを含めて自分で選べます。** 当サイトでは「ハイブリッド（ローカル優先）」に分類します。このレビューはバージョン3.2.3が対象で、開発元の公開ページとソースリポジトリに基づいており、実機テストは行っていません。',
    quickAnswerTop: {
      ja: {
        question: 'Sentient OSはローカルAIアプリですか？',
        answer: '設計上、大部分はそうです。最初の大量の読み取りはMac上で行われ、負荷の高い処理はローカルに置くかホスト型アカウントに任せるかを選べます。',
        bullets: [
          'サブスクリプションは必須ではなく、大きめのローカルモデルでも動作します。',
          '知識整理に使うモデルは「Settings → AI Models & Accounts」で設定します。',
          'Magic Replyには「Settings → Magic Reply」に独自のプロバイダ設定があります。',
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
        label: 'Sentient OSの入手',
        anchor: 'get-it',
      },
      {
        label: '概要一覧',
        anchor: 'at-a-glance',
      },
      {
        label: 'Sentient OSとは',
        anchor: 'what-is-sentient-os',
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
            text: 'Sentient OSは、メモ・メール・ファイルを夜間にMac上で読み取り、その知識で返信の下書きや小さな作業の代行を行います。',
          },
          {
            type: 'plain-terms',
            text: '開発元によると、読み取りの大部分はお使いのコンピュータ上で行われ、その上での判断にローカルモデルとオンラインのアカウントのどちらを使うかは自分で決められます。',
          },
        ],
        items: [
          'Mac上：内蔵モデルが有効にしたソースを読み、8 GBのRAMで動きます。',
          '選択肢：ChatGPTまたはClaudeのアカウント、OpenRouter、大きめのローカルモデル。',
          '知識：Mac上のフォルダにある通常のMarkdownファイル。',
          '費用：AGPL-3.0で無料。AIプロバイダの料金は、ある場合は別途かかります。',
          '対応：macOSのみ、Apple silicon、macOS 15.4以降。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Sentient OSの入手',
        content: [
          '**GitHub Releasesから.dmgをダウンロードするか、Homebrewでインストールします。**',
        ],
        columns: [
          '項目',
          'リンク',
        ],
        rows: [
          {
            '項目': 'Mac用インストーラ（.dmg）',
            'リンク': '[GitHub Releases](https://github.com/Sentient-OS-Labs/sentient-os/releases/latest)',
          },
          {
            '項目': '公式サイト',
            'リンク': '[sentient-os.ai](https://sentient-os.ai)',
          },
          {
            '項目': 'プライバシーポリシー',
            'リンク': '[Sentient OSのプライバシーポリシー](https://sentient-os.ai/privacy)',
          },
          {
            '項目': 'ソースコード',
            'リンク': '[GitHub](https://github.com/Sentient-OS-Labs/sentient-os)',
          },
        ],
        note: 'READMEにはHomebrewのコマンド `brew install --cask sentient-os-labs/tap/sentient-os` も記載されています。初期設定には約10 GBの空き容量が目安とされています。開発元は内蔵モデルに8 GBのRAMを挙げており、大きめのローカルモデルにはそれ以上が必要です。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '概要一覧',
        columns: [
          '項目',
          'Sentient OS',
        ],
        rows: [
          {
            '項目': 'バージョン',
            'Sentient OS': '3.2.3（2026年11月27日リリース）',
          },
          {
            '項目': '最終アップデート',
            'Sentient OS': '2026年12月2日',
          },
          {
            '項目': '種類',
            'Sentient OS': 'Macデスクトップアプリ（メニューバー、ノッチ）',
          },
          {
            '項目': '動作方式',
            'Sentient OS': 'ハイブリッド（ローカル優先）',
          },
          {
            '項目': 'ローカルLLM対応',
            'Sentient OS': '対応（LM Studioまたは互換サーバー）',
          },
          {
            '項目': '対応環境',
            'Sentient OS': 'macOS 15.4以降、Apple silicon',
          },
          {
            '項目': 'ライセンス',
            'Sentient OS': 'AGPL-3.0',
          },
          {
            '項目': '価格',
            'Sentient OS': '無料',
          },
        ],
      },
      whatIs: {
        id: 'what-is-sentient-os',
        title: 'Sentient OSとは',
        content: [
          '**Sentient OSは、ファイル、保存したスクリーンショット、iMessage、WhatsApp、Apple純正のメモ・メール・カレンダーを夜間に読み取ってつながりのある知識にまとめ、日中の作業支援に使います。** 開発元はSentient OS, Inc.で、Y Combinatorの企業ページには2026年秋のバッチと、創業者のJesai TarunさんとAditya Vellankiさんが記載されています。',
          '開発元が説明している機能には次のものがあります。',
        ],
        items: [
          'Sidekick：ノッチやキー操作で起動し、専用のカーソルで自分のアプリ上のタスクを代行します。',
          'Magic Reply：右Commandキーを2回タップすると、自分の文体で返信の下書きを作ります。下書きは未送信のままです。',
          'プロアクティブな提案：朝のカードを確認してから、実行するかどうかを決めます。',
          'Mac上のフォルダにある通常のMarkdownファイルによる知識ベース。自分で読んだり編集したりできます。',
          '任意の暗号化共有により、他のAIアプリがMCP経由で知識を読めます。',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'ローカル優先、負荷の高い処理は自分で選択',
        content: [
          '**READMEによると、Gemma 4 E4BをLiteRT-LM経由で使う内蔵モデルが、Mac上で大量の読み取りを担います。** READMEによれば、選択したソースは、最初の処理では個々のファイルや会話をアップロードせず端末上で分析され、要約が次へ進む前に、不要な内容や一般的な機微情報を除くフィルターが働きます。',
          '要約はその後、自分で選んだAIに渡されます。ChatGPTまたはClaudeのアカウント、OpenRouterなどの互換エンドポイント、あるいはLM Studioなど対応するローカルサーバー上の大きめのローカルモデルです。READMEによれば、ローカルモデルならモデルのダウンロード後はこれらの処理をオフラインで実行できます。大きなビジョンモデルには、内蔵モデルだけを想定した8 GBの基準よりはるかに多くのメモリが必要です。',
          '一部の機能には独自の経路があり、プライバシーポリシーとREADMEに説明されています。Magic Replyは初期ユーザー向けに、Zero Data Retentionが適用されたOpenAIの経路を既定で使い、ローカルモデルを含む自分のプロバイダに切り替えられます。要約、校正、音声ディクテーションは別々のクラウドサービスを使い、ブラウジングやメール送信にはインターネットが必要です。クラッシュレポートと利用状況の分析は正式版で既定で有効ですが、「Settings → System」で無効にできます。ポリシーによれば、知識ベースとタスクの内容が分析用に収集されることはありません。',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: '負荷の高い処理にローカルモデルを使う',
        content: [
          '**Sentient OSをローカルモデルに向けるには、ビジョン対応のモデル、ローカルサーバー、2つの設定が必要です。** 以下の手順はREADMEの要約で、当サイトでは実行していません。',
        ],
        numberedItems: [
          'LM Studioなど対応するローカルサーバーで、互換性のあるビジョン対応モデルを起動します。',
          '「Settings → AI Models & Accounts」でそのモデルを選びます。',
          '「Settings → Magic Reply」で、下書き用のローカルプロバイダを別に選びます。ここではLM StudioとOllamaのエンドポイントに対応しています。',
          'Apple純正のメールやカレンダーなどローカルの知識ソースを使い、任意のクラウド共有はオフのままにします。',
        ],
        note: 'メインの接続にはResponses APIとビジョンの確認が使われ、適合するかどうかは量子化、コンテキストサイズ、空きメモリによって決まります。大きなモデル向けのRAM量の記載は見つかりませんでした。',
      },
      pricing: {
        id: 'pricing',
        title: '料金とライセンス',
        content: [
          '**Sentient OSは無料で、開発元のローンチ特典により、次の1,000人は生涯無料のまま使えます。** ソースコードはAGPL-3.0で、FAQによれば開発元の事業は企業向け（業務連携、商用ライセンス、サポート）です。接続するAIプロバイダの料金は、ある場合は別途かかります。',
          '対象となるMagic Replyの経路は、初期ユーザー向けの別の特典です。READMEには、最初のチームは期間限定ですべて無料とも書かれています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Sentient OSと代替アプリの比較',
        content: [
          'ディレクトリ内の次の4件も、コンピュータの文脈を扱うデスクトップ向けのアシスタントまたはエージェントです。',
        ],
        columns: [
          'アプリ',
          '形態',
          '価格とライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': 'Sentient OS',
            '形態': 'Macアプリ（メニューバー、ノッチ）',
            '価格とライセンス': '無料、AGPL-3.0',
            '主な違い': '端末で読み取り、その後は選んだモデル',
          },
          {
            'アプリ': '[Screenpipe](/ja/power-local-llm/screenpipe-review)',
            '形態': 'デスクトップアプリ',
            '価格とライセンス': 'フリーミアム、ソース公開',
            '主な違い': '画面と音声の履歴を検索',
          },
          {
            'アプリ': '[Halo](/ja/power-local-llm/halo-review)',
            '形態': 'デスクトップアプリ',
            '価格とライセンス': '無料、MIT',
            '主な違い': 'チャット、コーディング、AIブラウザ',
          },
          {
            'アプリ': '[Dayflow](/ja/power-local-llm/dayflow-review)',
            '形態': 'Macアプリ',
            '価格とライセンス': 'フリーミアム、MIT',
            '主な違い': '仕事の一日をタイムライン化',
          },
          {
            'アプリ': '[Local Operator](/ja/power-local-llm/local-operator-review)',
            '形態': 'デスクトップアプリ',
            '価格とライセンス': '無料、MIT',
            '主な違い': 'PC上でコードを実行するエージェント',
          },
        ],
        note: '他のツールの詳細は当サイトのディレクトリ項目とその調査に基づくもので、変更される場合があります。各プロジェクトでご確認ください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'ChatGPTやClaudeの契約は必要ですか？',
            a: 'いいえ。READMEによれば、別途Sentientのアカウントは不要で、ChatGPTまたはClaudeのアカウント、APIプロバイダ、互換性のあるローカルモデルから選べます。Apple純正のメールとカレンダーは、ChatGPTやClaudeの契約なしで使えます。',
          },
          {
            q: '常に画面を録画しますか？',
            a: '開発元サイトのFAQによれば、いいえ。有効にしたソースから学習し、スクリーンショットはSidekick、Magic Reply、要約を呼び出したときに撮られます。',
          },
          {
            q: 'Magic Replyはメッセージを自動送信しますか？',
            a: 'READMEによれば、いいえ。下書きは、自分で読み、編集し、送信するまで未送信のままです。',
          },
          {
            q: 'IntelのMacやWindowsでも動きますか？',
            a: '公開されているアプリにはApple silicon（M1以降）のMacとmacOS 15.4以降が必要です。このレビューの対象はMacアプリのみです。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: [
          'メモ・メール・ファイルを把握し、読み取りの大部分を自分のMac上で行うアシスタントを求めるなら、Sentient OSは試す価値があります。',
          'まず、負荷の高い処理に使うモデルを決めましょう。ローカルモデルなら端末内に多くを留められ、ChatGPTやClaudeのアカウントなら控えめなハードウェアでも余裕が生まれます。Magic Replyとクイックアクションの設定は一度確認してください。なお、当サイトではこのアプリを実際には試していません。',
        ],
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Sentient OS](https://sentient-os.ai/) — 製品概要とFAQ。',
          '[Privacy at the core](https://sentient-os.ai/privacy-core) — データの流れとローカル設定。',
          '[プライバシーポリシー](https://sentient-os.ai/privacy) — データの扱い、分析、利用ベンダー。',
          '[GitHubのSentient OS](https://github.com/Sentient-OS-Labs/sentient-os) — README、AGPL-3.0ライセンス、更新状況。',
          '[リリース3.2.3](https://github.com/Sentient-OS-Labs/sentient-os/releases/tag/3.2.3) — バージョン、日付、.dmgファイル。',
          '[Y Combinatorの企業ページ](https://www.ycombinator.com/companies/sentient-os) — バッチ、創業者、所在地。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Screenpipeレビュー](/ja/power-local-llm/screenpipe-review) — 画面と音声の履歴を検索できるアプリ。',
          '[Haloレビュー](/ja/power-local-llm/halo-review) — エージェント付きのデスクトップAIワークステーション。',
          '[Dayflowレビュー](/ja/power-local-llm/dayflow-review) — 仕事の一日をタイムライン化するMacアプリ。',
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
    heroImage: '/images/sentient-os-review-hero-zh.webp',
    title: 'Sentient OS 评测：本地优先的 Mac AI，模型自选',
    seoTitle: 'Sentient OS 评测：本地优先的 Mac AI，模型自选',
    intro: 'Sentient OS 是一款开源的 Mac 个人 AI，首轮阅读在设备上完成。本评测介绍获取方式、哪些部分在本地运行、哪些部分可以改用你选择的模型，以及开始前先核对什么。',
    metaDescription: 'Sentient OS 评测：开源 Mac AI 在设备上读取你的笔记、邮件和文件，较重的工作可自选本地模型或托管模型，并介绍获取方式与需先核对的事项。未做实际测试。',
    twitterDescription: 'Sentient OS 评测：本地优先的 Mac AI，大量阅读在设备上完成，较重的工作可选本地或托管模型。',
    audience: '希望 AI 了解自己的笔记、邮件和文件，并尽量在自己电脑上完成工作的 Mac 用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Sentient OS review',
    targetKeywords: [
      'sentient os 评测',
      'sentient os',
      'sentient os mac',
      '端侧 ai mac',
      '本地 ai 助手 mac',
      'sentient os lm studio',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Sentient OS 是一款开源的 Mac 个人 AI，能在设备上完成的事就在设备上完成：内置端侧模型读取你启用的来源，较重的工作由哪个模型承担由你选择，包括更大的本地模型。** 我们将其归为混合型、本地优先。本评测针对 3.2.3 版，依据厂商的公开页面和源码仓库，未做实际测试。',
    quickAnswerTop: {
      zh: {
        question: 'Sentient OS 是本地 AI 应用吗？',
        answer: '从设计上看大体是：第一轮、也是最大量的阅读在你的 Mac 上完成，较重的一步由你决定放在本地还是托管账户。',
        bullets: [
          '订阅不是必需的：更大的本地模型同样可用。',
          '在“Settings → AI Models & Accounts”中设置用于整理知识的模型。',
          'Magic Reply 在“Settings → Magic Reply”中有独立的提供商设置。',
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
        label: '获取Sentient OS',
        anchor: 'get-it',
      },
      {
        label: '一览',
        anchor: 'at-a-glance',
      },
      {
        label: 'Sentient OS是什么',
        anchor: 'what-is-sentient-os',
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
            text: 'Sentient OS 在夜间于你的 Mac 上读取笔记、邮件和文件，并用这些知识起草回复、代办小任务。',
          },
          {
            type: 'plain-terms',
            text: '据厂商介绍，大部分阅读留在你的电脑上，之上的思考用本地模型还是在线账户，由你决定。',
          },
        ],
        items: [
          '在你的 Mac 上：内置模型读取启用的来源，8 GB 内存即可。',
          '你的选择：ChatGPT 或 Claude 账户、OpenRouter，或更大的本地模型。',
          '你的知识：Mac 上文件夹里的普通 Markdown 文件。',
          '费用：AGPL-3.0 许可，免费；所连接 AI 提供商如有收费，另行计算。',
          '平台：仅限 macOS、Apple 芯片、macOS 15.4 或更高版本。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取Sentient OS',
        content: [
          '**从 GitHub Releases 下载 .dmg，或用 Homebrew 安装。**',
        ],
        columns: [
          '项目',
          '链接',
        ],
        rows: [
          {
            '项目': 'Mac 安装包（.dmg）',
            '链接': '[GitHub Releases](https://github.com/Sentient-OS-Labs/sentient-os/releases/latest)',
          },
          {
            '项目': '官方网站',
            '链接': '[sentient-os.ai](https://sentient-os.ai)',
          },
          {
            '项目': '隐私政策',
            '链接': '[Sentient OS 隐私政策](https://sentient-os.ai/privacy)',
          },
          {
            '项目': '源代码',
            '链接': '[GitHub](https://github.com/Sentient-OS-Labs/sentient-os)',
          },
        ],
        note: 'README 还给出了 Homebrew 命令：`brew install --cask sentient-os-labs/tap/sentient-os`。初始设置建议预留约 10 GB 可用空间。厂商为内置模型标注 8 GB 内存；更大的本地模型需要更多。',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '一览',
        columns: [
          '属性',
          'Sentient OS',
        ],
        rows: [
          {
            '属性': '版本',
            'Sentient OS': '3.2.3，2026年11月27日发布',
          },
          {
            '属性': '上游最近更新',
            'Sentient OS': '2026年12月2日',
          },
          {
            '属性': '类型',
            'Sentient OS': 'Mac 桌面应用（菜单栏、刘海）',
          },
          {
            '属性': '运行方式',
            'Sentient OS': '混合型，本地优先',
          },
          {
            '属性': '支持本地 LLM',
            'Sentient OS': '是，LM Studio 或兼容服务器',
          },
          {
            '属性': '平台',
            'Sentient OS': 'macOS 15.4 及以上，Apple 芯片',
          },
          {
            '属性': '许可证',
            'Sentient OS': 'AGPL-3.0',
          },
          {
            '属性': '价格',
            'Sentient OS': '免费',
          },
        ],
      },
      whatIs: {
        id: 'what-is-sentient-os',
        title: 'Sentient OS是什么',
        content: [
          '**Sentient OS 在夜间把你的文件、保存的截图、iMessage、WhatsApp 以及苹果自带的备忘录、邮件和日历整理成相互关联的知识，白天用它来提供帮助。** 开发方是 Sentient OS, Inc.；Y Combinator 的公司页面列出了 2026 年秋季批次和创始人 Jesai Tarun、Aditya Vellanki。',
          '厂商介绍的功能包括：',
        ],
        items: [
          'Sidekick：从刘海或快捷键启动，用自己的光标在你的应用里代办任务。',
          'Magic Reply：双击右 Command 键，以你的口吻起草回复；草稿不会自动发送。',
          '主动建议：早上的卡片由你先审阅，再决定是否执行。',
          '知识库是 Mac 上文件夹里的普通 Markdown 文件，可自行阅读和编辑。',
          '可选的加密共享，让其他 AI 应用通过 MCP 读取你的知识。',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: '本地优先，较重的工作由你选择',
        content: [
          '**据 README，内置模型是通过 LiteRT-LM 运行的 Gemma 4 E4B，负责在你的 Mac 上完成大量阅读。** 据 README，所选来源在设备上分析，首轮处理无需上传每个文件或对话；摘要继续传递之前，过滤器会帮助剔除无关内容和常见敏感标识。',
          '摘要随后交给你选择的 AI：ChatGPT 或 Claude 账户、OpenRouter 等兼容端点，或 LM Studio 等受支持本地服务器上的更大本地模型。README 称，使用本地模型时，模型下载完成后这些流程可离线运行。大型视觉模型所需内存远高于仅覆盖内置模型的 8 GB 基线。',
          '少数功能有各自的通道，隐私政策和 README 对此有说明。Magic Reply 默认面向早期用户使用启用了 Zero Data Retention 的 OpenAI 通道，也可改用你自己的提供商，包括本地模型。摘要、校对和语音听写使用独立的云服务，浏览网页或发送邮件需要联网。崩溃报告和使用分析在正式版中默认开启，可在“Settings → System”关闭；政策称，你的知识库和任务内容不会被收集用于分析。',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: '用本地模型承担较重的工作',
        content: [
          '**让 Sentient OS 使用本地模型，需要一个支持视觉的模型、一个本地服务器和两项设置。** 以下步骤是对 README 的概括，我们没有实际运行。',
        ],
        numberedItems: [
          '在 LM Studio 或其他受支持的本地服务器中运行一个兼容的、支持视觉的模型。',
          '在“Settings → AI Models & Accounts”中选择它。',
          '在“Settings → Magic Reply”中单独选择用于起草的本地提供商；这里支持 LM Studio 和 Ollama 端点。',
          '使用苹果自带邮件和日历等本地知识来源，并保持可选的云共享关闭。',
        ],
        note: '主连接使用 Responses API 和视觉检查，能否适配取决于量化方式、上下文长度和空闲内存。我们没有找到更大模型的内存要求。',
      },
      pricing: {
        id: 'pricing',
        title: '价格与许可',
        content: [
          '**Sentient OS 免费，厂商的上线优惠让接下来的 1,000 名用户永久免费。** 源代码采用 AGPL-3.0；据其 FAQ，厂商的业务面向企业（工作集成、商业许可和支持）。你所连接的 AI 提供商如有收费，另行计算。',
          '受覆盖的 Magic Reply 通道是面向早期用户的另一项优惠。README 还提到，首批团队在限定时间内可免费使用全部功能。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Sentient OS 与替代方案对比',
        content: [
          '目录中的这四款也是利用电脑上下文工作的桌面助手或智能体。',
        ],
        columns: [
          '应用',
          '形态',
          '价格与许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': 'Sentient OS',
            '形态': 'Mac 应用，菜单栏与刘海',
            '价格与许可': '免费，AGPL-3.0',
            '主要区别': '先在设备上阅读，再用你的模型',
          },
          {
            '应用': '[Screenpipe](/zh/power-local-llm/screenpipe-review)',
            '形态': '桌面应用',
            '价格与许可': '免费增值，源码可见',
            '主要区别': '可搜索的屏幕与音频历史',
          },
          {
            '应用': '[Halo](/zh/power-local-llm/halo-review)',
            '形态': '桌面应用',
            '价格与许可': '免费，MIT',
            '主要区别': '聊天、编程智能体、AI 浏览器',
          },
          {
            '应用': '[Dayflow](/zh/power-local-llm/dayflow-review)',
            '形态': 'Mac 应用',
            '价格与许可': '免费增值，MIT',
            '主要区别': '工作日时间线',
          },
          {
            '应用': '[Local Operator](/zh/power-local-llm/local-operator-review)',
            '形态': '桌面应用',
            '价格与许可': '免费，MIT',
            '主要区别': '在电脑上运行代码的智能体',
          },
        ],
        note: '其他工具的详情来自我们的目录条目及其调研，可能变化；请自行核对各项目。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '需要 ChatGPT 或 Claude 订阅吗？',
            a: '不需要。README 称无需单独的 Sentient 账户，你可以选择 ChatGPT 或 Claude 账户、API 提供商或兼容的本地模型。苹果自带的邮件和日历无需 ChatGPT 或 Claude 订阅即可使用。',
          },
          {
            q: '它会一直录制我的屏幕吗？',
            a: '据厂商网站 FAQ，不会。它从你启用的来源学习，只有在你调用 Sidekick、Magic Reply 或摘要时才会截屏。',
          },
          {
            q: 'Magic Reply 会自动发送消息吗？',
            a: '据 README，不会：草稿保持未发送，直到你阅读、修改并亲自发送。',
          },
          {
            q: '能在 Intel Mac 或 Windows 上运行吗？',
            a: '已发布的应用需要搭载 Apple 芯片（M1 或更新）、运行 macOS 15.4 或更高版本的 Mac。本评测只涉及 Mac 应用。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: [
          '如果你想要一个了解自己笔记、邮件和文件，并且大部分阅读在自己 Mac 上完成的助手，Sentient OS 值得一试。',
          '先选好承担较重工作的模型：本地模型能让更多内容留在设备上，ChatGPT 或 Claude 账户则能在硬件一般时提供更多余量。请检查一次 Magic Reply 和快捷操作的设置，并请注意我们没有亲自测试过这款应用。',
        ],
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Sentient OS](https://sentient-os.ai/) — 产品概述和 FAQ。',
          '[Privacy at the core](https://sentient-os.ai/privacy-core) — 数据流向和本地设置。',
          '[隐私政策](https://sentient-os.ai/privacy) — 数据处理、分析、服务商。',
          '[GitHub 上的 Sentient OS](https://github.com/Sentient-OS-Labs/sentient-os) — README、AGPL-3.0 许可证、活跃度。',
          '[3.2.3 版发布](https://github.com/Sentient-OS-Labs/sentient-os/releases/tag/3.2.3) — 版本、日期、.dmg 文件。',
          '[Y Combinator 公司页面](https://www.ycombinator.com/companies/sentient-os) — 批次、创始人、所在地。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Screenpipe 点评](/zh/power-local-llm/screenpipe-review) — 可搜索的屏幕与音频历史。',
          '[Halo 评测](/zh/power-local-llm/halo-review) — 带智能体的桌面 AI 工作站。',
          '[Dayflow 评测](/zh/power-local-llm/dayflow-review) — 记录工作日的 Mac 时间线应用。',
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
    heroImage: '/images/sentient-os-review-hero-pt.webp',
    title: 'Análise do Sentient OS: IA para Mac com prioridade local e o modelo que você escolher',
    seoTitle: 'Análise do Sentient OS: IA local para Mac, seu modelo',
    intro: 'O Sentient OS é uma IA pessoal de código aberto para Mac que faz a primeira leitura no próprio dispositivo. Esta análise mostra como obtê-lo, o que roda localmente, quais partes você pode apontar para um modelo de sua escolha e o que conferir primeiro.',
    metaDescription: 'Análise do Sentient OS: IA para Mac que lê notas, e-mails e arquivos no dispositivo. Para o resto, modelo local ou hospedado à sua escolha. Não testado.',
    twitterDescription: 'Análise do Sentient OS: uma IA para Mac com prioridade local que faz a leitura de grande volume no dispositivo e deixa escolher um modelo local ou hospedado para o trabalho mais pesado.',
    audience: 'Usuários de Mac que querem uma IA que conheça suas notas, e-mails e arquivos e prefira trabalhar no próprio computador.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Sentient OS review',
    targetKeywords: [
      'análise sentient os',
      'sentient os',
      'sentient os mac',
      'ia no dispositivo mac',
      'assistente de ia local mac',
      'sentient os lm studio',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Sentient OS é uma IA pessoal de código aberto para Mac que faz no dispositivo o que for possível: um modelo embutido lê as fontes que você ativa, e você escolhe qual modelo cuida do trabalho mais pesado, inclusive um modelo local maior.** Nós o classificamos como híbrido com prioridade local. Esta análise cobre a versão 3.2.3 e se baseia nas páginas públicas e no repositório de código do fabricante, não em um teste prático.',
    quickAnswerTop: {
      pt: {
        question: 'O Sentient OS é um app de IA local?',
        answer: 'Em grande parte, por projeto: a primeira leitura, a maior, acontece no seu Mac, e a etapa mais pesada você coloca onde preferir, localmente ou em uma conta hospedada.',
        bullets: [
          'Uma assinatura é opcional: um modelo local maior também funciona.',
          'Defina o modelo de organização do conhecimento em Ajustes → AI Models & Accounts.',
          'O Magic Reply tem sua própria configuração de provedor em Ajustes → Magic Reply.',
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
        label: 'Como obter o Sentient OS',
        anchor: 'get-it',
      },
      {
        label: 'Visão geral',
        anchor: 'at-a-glance',
      },
      {
        label: 'O que é o Sentient OS',
        anchor: 'what-is-sentient-os',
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
            text: 'O Sentient OS lê suas notas, e-mails e arquivos durante a noite no seu Mac e usa esse conhecimento para redigir respostas e assumir pequenas tarefas.',
          },
          {
            type: 'plain-terms',
            text: 'Segundo o fabricante, a maior parte da leitura fica no seu computador, e você decide se o raciocínio em cima dela usa um modelo local ou uma conta online.',
          },
        ],
        items: [
          'No seu Mac: um modelo embutido lê as fontes ativadas; 8 GB de RAM bastam.',
          'Sua escolha: uma conta do ChatGPT ou Claude, o OpenRouter ou um modelo local maior.',
          'Seu conhecimento: arquivos Markdown simples em uma pasta no seu Mac.',
          'Custo: grátis sob AGPL-3.0; cobranças do seu provedor de IA, se houver, são à parte.',
          'Plataforma: somente macOS, Apple silicon, macOS 15.4 ou posterior.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter o Sentient OS',
        content: [
          '**Baixe o .dmg no GitHub Releases ou instale com o Homebrew.**',
        ],
        columns: [
          'Item',
          'Link',
        ],
        rows: [
          {
            Item: 'Instalador para Mac (.dmg)',
            Link: '[GitHub Releases](https://github.com/Sentient-OS-Labs/sentient-os/releases/latest)',
          },
          {
            Item: 'Site',
            Link: '[sentient-os.ai](https://sentient-os.ai)',
          },
          {
            Item: 'Política de privacidade',
            Link: '[Política de privacidade do Sentient OS](https://sentient-os.ai/privacy)',
          },
          {
            Item: 'Código-fonte',
            Link: '[GitHub](https://github.com/Sentient-OS-Labs/sentient-os)',
          },
        ],
        note: 'O README também traz um comando do Homebrew: `brew install --cask sentient-os-labs/tap/sentient-os`. Sugere-se cerca de 10 GB livres para a configuração inicial. O fabricante indica 8 GB de RAM para o modelo embutido; um modelo local maior exige mais.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'Visão geral',
        columns: [
          'Atributo',
          'Sentient OS',
        ],
        rows: [
          {
            Atributo: 'Versão',
            'Sentient OS': '3.2.3, lançada em 27 de novembro de 2026',
          },
          {
            Atributo: 'Última atualização do projeto',
            'Sentient OS': '2 de dezembro de 2026',
          },
          {
            Atributo: 'Tipo',
            'Sentient OS': 'App de desktop para Mac (barra de menus, notch)',
          },
          {
            Atributo: 'Execução',
            'Sentient OS': 'Híbrida, local primeiro',
          },
          {
            Atributo: 'Funciona com LLMs locais',
            'Sentient OS': 'Sim, LM Studio ou servidores compatíveis',
          },
          {
            Atributo: 'Plataforma',
            'Sentient OS': 'macOS 15.4+, Apple silicon',
          },
          {
            Atributo: 'Licença',
            'Sentient OS': 'AGPL-3.0',
          },
          {
            Atributo: 'Preço',
            'Sentient OS': 'Grátis',
          },
        ],
      },
      whatIs: {
        id: 'what-is-sentient-os',
        title: 'O que é o Sentient OS',
        content: [
          '**O Sentient OS constrói durante a noite uma compreensão conectada dos seus arquivos, capturas de tela salvas, iMessage, WhatsApp, Notas, Mail e Calendário da Apple e a usa durante o dia para ajudar.** Ele é feito pela Sentient OS, Inc.; a página da empresa no Y Combinator indica o lote Fall 2026 e os fundadores Jesai Tarun e Aditya Vellanki.',
          'Entre os recursos que o fabricante descreve:',
        ],
        items: [
          'Sidekick: assume uma tarefa nos seus próprios apps com seu próprio cursor, iniciada pelo notch ou por uma tecla.',
          'Magic Reply: tocar duas vezes na tecla Command direita redige uma resposta no seu estilo; o rascunho fica sem enviar.',
          'Sugestões proativas: cartões da manhã que você revisa antes de qualquer ação.',
          'Uma base de conhecimento de arquivos Markdown simples em uma pasta no seu Mac, que você pode ler e editar.',
          'Compartilhamento criptografado opcional para que outros apps de IA leiam seu conhecimento via MCP.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'Local primeiro, sua escolha para o trabalho mais pesado',
        content: [
          '**Um modelo embutido, o Gemma 4 E4B via LiteRT-LM segundo o README, faz a leitura de grande volume no seu Mac.** Segundo o README, as fontes selecionadas são analisadas no dispositivo sem enviar cada arquivo ou conversa nessa primeira passada, e filtros ajudam a descartar material irrelevante e identificadores sensíveis comuns antes de os resumos seguirem adiante.',
          'Os resumos vão então para a IA que você escolher: uma conta do ChatGPT ou Claude, o OpenRouter ou outro endpoint compatível, ou um modelo local maior no LM Studio ou em outro servidor local compatível. Com um modelo local, o README diz que esses fluxos podem rodar offline depois de baixados os modelos. Um modelo de visão grande exige muito mais memória do que a base de 8 GB, que cobre apenas o modelo embutido.',
          'Alguns recursos têm rotas próprias, descritas na política de privacidade e no README. O Magic Reply usa por padrão, para os primeiros usuários, uma rota coberta da OpenAI com Zero Data Retention e pode ser apontado para o seu próprio provedor, inclusive um modelo local. Resumir, Revisar e o ditado por voz usam serviços de nuvem separados, e navegar ou enviar e-mail exige internet. Relatórios de falhas e análises de uso vêm ativados por padrão nas versões finais e podem ser desligados em Ajustes → Sistema; segundo a política, sua base de conhecimento e o conteúdo das tarefas nunca são coletados para análises.',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: 'Usar um modelo local para o trabalho mais pesado',
        content: [
          '**Apontar o Sentient OS para um modelo local exige um modelo com visão, um servidor local e duas configurações.** Estes passos resumem o README; não os executamos.',
        ],
        numberedItems: [
          'Execute um modelo compatível com visão no LM Studio ou em outro servidor local compatível.',
          'Selecione-o em Ajustes → AI Models & Accounts.',
          'Escolha separadamente um provedor local para rascunhos em Ajustes → Magic Reply; ali há suporte a endpoints do LM Studio e do Ollama.',
          'Use fontes de conhecimento locais, como Mail e Calendário da Apple, e deixe o compartilhamento em nuvem opcional desligado.',
        ],
        note: 'A conexão principal usa a API Responses e uma verificação de visão, e a adequação depende da quantização, do tamanho do contexto e da memória livre. Não encontramos um valor de RAM para modelos maiores.',
      },
      pricing: {
        id: 'pricing',
        title: 'Preço e licença',
        content: [
          '**O Sentient OS é grátis, e a oferta de lançamento do fabricante mantém os próximos 1.000 usuários com ele grátis para sempre.** O código-fonte é AGPL-3.0; segundo o FAQ, o negócio do fabricante é corporativo (integrações de trabalho, licenciamento comercial e suporte). Cobranças do provedor de IA que você conectar, se houver, são à parte.',
          'A rota coberta do Magic Reply é uma oferta separada para os primeiros usuários. O README também diz que as primeiras equipes recebem tudo grátis por tempo limitado.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Sentient OS e as alternativas',
        content: [
          'Estas quatro entradas do diretório também são assistentes ou agentes de desktop que trabalham com o contexto do seu computador.',
        ],
        columns: [
          'App',
          'Formato',
          'Preço e licença',
          'Diferença principal',
        ],
        rows: [
          {
            App: 'Sentient OS',
            Formato: 'App para Mac, barra de menus e notch',
            'Preço e licença': 'Grátis, AGPL-3.0',
            'Diferença principal': 'Leitura no dispositivo, depois seu modelo',
          },
          {
            App: '[Screenpipe](/pt/power-local-llm/screenpipe-review)',
            Formato: 'App de desktop',
            'Preço e licença': 'Freemium, código disponível',
            'Diferença principal': 'Histórico de tela e áudio pesquisável',
          },
          {
            App: '[Halo](/pt/power-local-llm/halo-review)',
            Formato: 'App de desktop',
            'Preço e licença': 'Grátis, MIT',
            'Diferença principal': 'Chat, agentes de código, navegador com IA',
          },
          {
            App: '[Dayflow](/pt/power-local-llm/dayflow-review)',
            Formato: 'App para Mac',
            'Preço e licença': 'Freemium, MIT',
            'Diferença principal': 'Linha do tempo do seu dia de trabalho',
          },
          {
            App: '[Local Operator](/pt/power-local-llm/local-operator-review)',
            Formato: 'App de desktop',
            'Preço e licença': 'Grátis, MIT',
            'Diferença principal': 'Agente que executa código no seu computador',
          },
        ],
        note: 'Os detalhes das outras ferramentas vêm das nossas entradas do diretório e de sua pesquisa e podem mudar; confira cada projeto.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Preciso de uma assinatura do ChatGPT ou do Claude?',
            a: 'Não. O README diz que não é preciso uma conta Sentient separada, e você pode escolher uma conta do ChatGPT ou Claude, um provedor de API ou um modelo local compatível. Mail e Calendário da Apple funcionam sem assinatura do ChatGPT ou Claude.',
          },
          {
            q: 'Ele grava minha tela o tempo todo?',
            a: 'Não, segundo o FAQ no site do fabricante. Ele aprende com as fontes que você ativa, e capturas de tela são feitas quando você aciona o Sidekick, o Magic Reply ou o Resumir.',
          },
          {
            q: 'O Magic Reply envia minhas mensagens?',
            a: 'Segundo o README, não: o rascunho fica sem enviar até que você o leia, edite e envie por conta própria.',
          },
          {
            q: 'Roda em um Mac Intel ou no Windows?',
            a: 'O app publicado exige um Mac com Apple silicon (M1 ou posterior) e macOS 15.4 ou posterior. Esta análise cobre apenas o app para Mac.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: [
          'O Sentient OS vale a pena ser testado se você quer um assistente que conheça suas notas, e-mails e arquivos e faça a maior parte da leitura no seu próprio Mac.',
          'Escolha primeiro o modelo para o trabalho mais pesado: um local mantém mais coisas no dispositivo, enquanto uma conta do ChatGPT ou Claude dá mais folga em hardware modesto. Confira uma vez as configurações do Magic Reply e das ações rápidas, e lembre que nós mesmos não testamos o app.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Sentient OS](https://sentient-os.ai/) — resumo do produto e FAQ.',
          '[Privacy at the core](https://sentient-os.ai/privacy-core) — fluxo de dados e configuração local.',
          '[Política de privacidade](https://sentient-os.ai/privacy) — tratamento de dados, análises, fornecedores.',
          '[Sentient OS no GitHub](https://github.com/Sentient-OS-Labs/sentient-os) — README, licença AGPL-3.0, atividade.',
          '[Versão 3.2.3](https://github.com/Sentient-OS-Labs/sentient-os/releases/tag/3.2.3) — versão, data, arquivo .dmg.',
          '[Página da empresa no Y Combinator](https://www.ycombinator.com/companies/sentient-os) — lote, fundadores, localização.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do Screenpipe](/pt/power-local-llm/screenpipe-review) — um histórico pesquisável da sua tela e do seu áudio.',
          '[Análise do Halo](/pt/power-local-llm/halo-review) — uma estação de trabalho de IA para desktop com agentes.',
          '[Análise do Dayflow](/pt/power-local-llm/dayflow-review) — uma linha do tempo no Mac do seu dia de trabalho.',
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
    heroImage: '/images/sentient-os-review-hero-ar.webp',
    title: 'مراجعة Sentient OS: ذكاء اصطناعي لنظام Mac يبدأ محليًا وتختار نموذجه',
    seoTitle: 'مراجعة Sentient OS: ذكاء Mac محلي ونموذج من اختيارك',
    intro: 'Sentient OS ذكاء اصطناعي شخصي مفتوح المصدر لنظام Mac يجري قراءته الأولى على الجهاز نفسه. تعرض هذه المراجعة طريقة الحصول عليه، وما يعمل محليًا، وأي الأجزاء يمكنك توجيهها إلى نموذج من اختيارك، وما ينبغي التحقق منه أولًا.',
    metaDescription: 'مراجعة Sentient OS: ذكاء اصطناعي مفتوح المصدر لنظام Mac يقرأ ملاحظاتك وبريدك وملفاتك على الجهاز، وتختار للباقي نموذجًا محليًا أو مستضافًا. لم نجربه عمليًا.',
    twitterDescription: 'مراجعة Sentient OS: ذكاء Mac يبدأ محليًا، يجري القراءة الكثيفة على الجهاز، وتختار للأعمال الأثقل نموذجًا محليًا أو مستضافًا.',
    audience: 'مستخدمو Mac الذين يريدون ذكاءً اصطناعيًا يعرف ملاحظاتهم وبريدهم وملفاتهم ويفضّل إنجاز العمل على جهازهم.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Sentient OS review',
    targetKeywords: [
      'مراجعة sentient os',
      'sentient os',
      'sentient os mac',
      'ذكاء اصطناعي على الجهاز mac',
      'مساعد ذكاء اصطناعي محلي mac',
      'sentient os lm studio',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Sentient OS ذكاء اصطناعي شخصي مفتوح المصدر لنظام Mac ينجز على الجهاز ما يمكن إنجازه هناك: نموذج مدمج على الجهاز يقرأ المصادر التي تفعّلها، وأنت تختار النموذج الذي يتولى العمل الأثقل، بما في ذلك نموذج محلي أكبر.** نصنّفه ضمن الأدوات الهجينة التي تبدأ محليًا. تغطي هذه المراجعة الإصدار 3.2.3 وتعتمد على صفحات الشركة المنشورة ومستودع الشيفرة، لا على تجربة عملية.',
    quickAnswerTop: {
      ar: {
        question: 'هل Sentient OS تطبيق ذكاء اصطناعي محلي؟',
        answer: 'في معظمه، بحكم تصميمه: القراءة الأولى والأكبر تجري على جهاز Mac لديك، والخطوة الأثقل تضعها أنت محليًا أو في حساب مستضاف.',
        bullets: [
          'الاشتراك اختياري، ويعمل أيضًا نموذج محلي أكبر.',
          'اضبط نموذج تنظيم المعرفة من Settings → AI Models & Accounts.',
          'لدى Magic Reply إعداد مزوّد مستقل في Settings → Magic Reply.',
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
        label: 'الحصول على Sentient OS',
        anchor: 'get-it',
      },
      {
        label: 'نظرة سريعة',
        anchor: 'at-a-glance',
      },
      {
        label: 'ما هو Sentient OS',
        anchor: 'what-is-sentient-os',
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
            text: 'يقرأ Sentient OS ملاحظاتك وبريدك وملفاتك ليلًا على جهاز Mac ويستخدم هذه المعرفة لصياغة الردود وتولّي المهام الصغيرة.',
          },
          {
            type: 'plain-terms',
            text: 'بحسب الشركة، يبقى معظم القراءة على حاسوبك، وأنت تقرر هل يعتمد التفكير الذي يليه على نموذج محلي أم على حساب عبر الإنترنت.',
          },
        ],
        items: [
          'على جهازك: نموذج مدمج يقرأ المصادر المفعّلة، وتكفيه ذاكرة 8 GB RAM.',
          'اختيارك: حساب ChatGPT أو Claude، أو OpenRouter، أو نموذج محلي أكبر.',
          'معرفتك: ملفات Markdown عادية في مجلد على جهاز Mac.',
          'التكلفة: مجاني بترخيص AGPL-3.0، وأي رسوم من مزوّد الذكاء الاصطناعي لديك، إن وُجدت، منفصلة.',
          'المنصة: macOS فقط، معالج Apple silicon، ونظام macOS 15.4 أو أحدث.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول على Sentient OS',
        content: [
          '**نزّل ملف .dmg من GitHub Releases أو ثبّته عبر Homebrew.**',
        ],
        columns: [
          'العنصر',
          'الرابط',
        ],
        rows: [
          {
            'العنصر': 'مثبّت Mac (.dmg)',
            'الرابط': '[GitHub Releases](https://github.com/Sentient-OS-Labs/sentient-os/releases/latest)',
          },
          {
            'العنصر': 'الموقع الإلكتروني',
            'الرابط': '[sentient-os.ai](https://sentient-os.ai)',
          },
          {
            'العنصر': 'سياسة الخصوصية',
            'الرابط': '[سياسة خصوصية Sentient OS](https://sentient-os.ai/privacy)',
          },
          {
            'العنصر': 'الشيفرة المصدرية',
            'الرابط': '[GitHub](https://github.com/Sentient-OS-Labs/sentient-os)',
          },
        ],
        note: 'يذكر ملف README أيضًا أمر Homebrew: `brew install --cask sentient-os-labs/tap/sentient-os`. يُقترح توفير نحو 10 GB من المساحة الحرة للإعداد الأولي. تذكر الشركة 8 GB RAM للنموذج المدمج، ويحتاج النموذج المحلي الأكبر إلى أكثر من ذلك.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: 'نظرة سريعة',
        columns: [
          'السمة',
          'Sentient OS',
        ],
        rows: [
          {
            'السمة': 'الإصدار',
            'Sentient OS': '3.2.3، صدر في 27 نوفمبر 2026',
          },
          {
            'السمة': 'آخر تحديث للمشروع',
            'Sentient OS': '2 ديسمبر 2026',
          },
          {
            'السمة': 'النوع',
            'Sentient OS': 'تطبيق سطح مكتب لنظام Mac (شريط القوائم، الـ notch)',
          },
          {
            'السمة': 'طريقة التشغيل',
            'Sentient OS': 'هجين، محلي أولًا',
          },
          {
            'السمة': 'يعمل مع نماذج LLM محلية',
            'Sentient OS': 'نعم، عبر LM Studio أو خوادم متوافقة',
          },
          {
            'السمة': 'المنصة',
            'Sentient OS': 'macOS 15.4+، Apple silicon',
          },
          {
            'السمة': 'الترخيص',
            'Sentient OS': 'AGPL-3.0',
          },
          {
            'السمة': 'السعر',
            'Sentient OS': 'مجاني',
          },
        ],
      },
      whatIs: {
        id: 'what-is-sentient-os',
        title: 'ما هو Sentient OS',
        content: [
          '**يبني Sentient OS ليلًا فهمًا مترابطًا لملفاتك ولقطات الشاشة المحفوظة وiMessage وWhatsApp وتطبيقات Apple للملاحظات والبريد والتقويم، ثم يستخدمه نهارًا للمساعدة.** الشركة المطوّرة هي Sentient OS, Inc.؛ وتذكر صفحة الشركة في Y Combinator دفعة Fall 2026 والمؤسسَين Jesai Tarun وAditya Vellanki.',
          'من الميزات التي تصفها الشركة:',
        ],
        items: [
          'Sidekick: يتولى مهمة داخل تطبيقاتك بمؤشره الخاص، ويُشغَّل من الـ notch أو بمفتاح.',
          'Magic Reply: النقر مرتين على مفتاح Command الأيمن يصوغ ردًا بأسلوبك؛ ويبقى المسودة غير مرسلة.',
          'اقتراحات استباقية: بطاقات صباحية تراجعها قبل تنفيذ أي شيء.',
          'قاعدة معرفة من ملفات Markdown عادية في مجلد على جهاز Mac يمكنك قراءتها وتعديلها.',
          'مشاركة مشفّرة اختيارية تتيح لتطبيقات ذكاء اصطناعي أخرى قراءة معرفتك عبر MCP.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: 'محلي أولًا، والاختيار لك في العمل الأثقل',
        content: [
          '**نموذج مدمج، هو Gemma 4 E4B عبر LiteRT-LM بحسب ملف README، ينجز القراءة الكثيفة على جهاز Mac.** بحسب README، تُحلَّل المصادر المختارة على الجهاز دون رفع كل ملف أو محادثة في هذه الجولة الأولى، وتساعد المرشّحات على استبعاد المحتوى غير ذي الصلة والمعرّفات الحساسة الشائعة قبل انتقال الملخصات.',
          'تنتقل الملخصات بعد ذلك إلى الذكاء الاصطناعي الذي تختاره: حساب ChatGPT أو Claude، أو OpenRouter أو نقطة وصول متوافقة أخرى، أو نموذج محلي أكبر في LM Studio أو خادم محلي آخر مدعوم. ويقول README إن هذه العمليات يمكن أن تعمل دون اتصال مع نموذج محلي بعد تنزيل النماذج. ويحتاج نموذج الرؤية الكبير إلى ذاكرة تفوق كثيرًا خط الأساس البالغ 8 GB الذي يغطي النموذج المدمج وحده.',
          'لبعض الميزات مساراتها الخاصة، وتصفها سياسة الخصوصية وملف README. يستخدم Magic Reply افتراضيًا للمستخدمين الأوائل مسار OpenAI مغطى بسياسة Zero Data Retention، ويمكن توجيهه إلى مزوّدك الخاص، بما في ذلك نموذج محلي. أما التلخيص والتدقيق والإملاء الصوتي فتستخدم خدمات سحابية منفصلة، ويتطلب التصفح أو إرسال البريد اتصالًا بالإنترنت. تقارير الأعطال وتحليلات الاستخدام مفعّلة افتراضيًا في الإصدارات النهائية ويمكن إيقافها من Settings → System؛ وتقول السياسة إن قاعدة معرفتك ومحتوى مهامك لا يُجمعان أبدًا لأغراض التحليلات.',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: 'استخدام نموذج محلي للعمل الأثقل',
        content: [
          '**توجيه Sentient OS إلى نموذج محلي يتطلب نموذجًا يدعم الرؤية وخادمًا محليًا وإعدادين.** تلخّص هذه الخطوات ملف README ولم ننفذها بأنفسنا.',
        ],
        numberedItems: [
          'شغّل نموذجًا متوافقًا يدعم الرؤية في LM Studio أو في خادم محلي آخر مدعوم.',
          'اخترْه من Settings → AI Models & Accounts.',
          'اختر مزوّدًا محليًا للمسودات بشكل منفصل من Settings → Magic Reply؛ تُدعَم هناك نقاط وصول LM Studio وOllama.',
          'استخدم مصادر معرفة محلية مثل بريد Apple وتقويمها، وأبقِ المشاركة السحابية الاختيارية متوقفة.',
        ],
        note: 'يستخدم الاتصال الرئيسي واجهة Responses API وفحصًا للرؤية، ويعتمد الملاءمة على التكميم وحجم السياق والذاكرة الفارغة. لم نجد رقمًا لذاكرة RAM اللازمة للنماذج الأكبر.',
      },
      pricing: {
        id: 'pricing',
        title: 'السعر والترخيص',
        content: [
          '**Sentient OS مجاني، وبفضل عرض الإطلاق من الشركة يحتفظ به أول 1,000 مستخدم تاليين مجانًا مدى الحياة.** الشيفرة المصدرية بترخيص AGPL-3.0؛ وبحسب الأسئلة الشائعة فإن نشاط الشركة موجّه إلى المؤسسات (تكاملات العمل والترخيص التجاري والدعم). وأي رسوم يفرضها مزوّد الذكاء الاصطناعي الذي تربطه، إن وُجدت، منفصلة.',
          'مسار Magic Reply المغطى عرض منفصل للمستخدمين الأوائل. ويذكر README أيضًا أن الفرق الأولى تحصل على كل شيء مجانًا لفترة محدودة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Sentient OS مقارنة بالبدائل',
        content: [
          'هذه الإدخالات الأربعة في الدليل هي أيضًا مساعدات أو وكلاء لسطح المكتب تعمل بسياق حاسوبك.',
        ],
        columns: [
          'التطبيق',
          'الشكل',
          'السعر والترخيص',
          'الفرق الأبرز',
        ],
        rows: [
          {
            'التطبيق': 'Sentient OS',
            'الشكل': 'تطبيق Mac، شريط القوائم والـ notch',
            'السعر والترخيص': 'مجاني، AGPL-3.0',
            'الفرق الأبرز': 'قراءة على الجهاز ثم نموذجك',
          },
          {
            'التطبيق': '[Screenpipe](/ar/power-local-llm/screenpipe-review)',
            'الشكل': 'تطبيق سطح مكتب',
            'السعر والترخيص': 'مجاني جزئيًا، شيفرة متاحة',
            'الفرق الأبرز': 'سجل شاشة وصوت قابل للبحث',
          },
          {
            'التطبيق': '[Halo](/ar/power-local-llm/halo-review)',
            'الشكل': 'تطبيق سطح مكتب',
            'السعر والترخيص': 'مجاني، MIT',
            'الفرق الأبرز': 'دردشة، وكلاء برمجة، متصفح ذكي',
          },
          {
            'التطبيق': '[Dayflow](/ar/power-local-llm/dayflow-review)',
            'الشكل': 'تطبيق Mac',
            'السعر والترخيص': 'مجاني جزئيًا، MIT',
            'الفرق الأبرز': 'خط زمني ليوم عملك',
          },
          {
            'التطبيق': '[Local Operator](/ar/power-local-llm/local-operator-review)',
            'الشكل': 'تطبيق سطح مكتب',
            'السعر والترخيص': 'مجاني، MIT',
            'الفرق الأبرز': 'وكيل ينفّذ الشيفرة على حاسوبك',
          },
        ],
        note: 'تفاصيل الأدوات الأخرى مأخوذة من إدخالات الدليل وأبحاثها وقد تتغير؛ تحقق من كل مشروع.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل أحتاج إلى اشتراك ChatGPT أو Claude؟',
            a: 'لا. يذكر README أنه لا حاجة إلى حساب Sentient منفصل، ويمكنك اختيار حساب ChatGPT أو Claude أو مزوّد API أو نموذج محلي متوافق. ويعمل بريد Apple وتقويمها دون اشتراك في ChatGPT أو Claude.',
          },
          {
            q: 'هل يسجّل شاشتي طوال الوقت؟',
            a: 'لا، بحسب الأسئلة الشائعة في موقع الشركة. يتعلم من المصادر التي تفعّلها، وتُلتقط لقطات الشاشة عند تشغيل Sidekick أو Magic Reply أو التلخيص.',
          },
          {
            q: 'هل يرسل Magic Reply رسائلي؟',
            a: 'بحسب README، لا: تبقى المسودة غير مرسلة حتى تقرأها وتعدّلها وترسلها بنفسك.',
          },
          {
            q: 'هل يعمل على Mac بمعالج Intel أو على Windows؟',
            a: 'يتطلب التطبيق المنشور جهاز Mac بمعالج Apple silicon (M1 أو أحدث) ونظام macOS 15.4 أو أحدث. تغطي هذه المراجعة تطبيق Mac فقط.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: [
          'يستحق Sentient OS التجربة إن كنت تريد مساعدًا يعرف ملاحظاتك وبريدك وملفاتك وينجز معظم قراءته على جهاز Mac الخاص بك.',
          'اختر أولًا النموذج الذي سيتولى العمل الأثقل: النموذج المحلي يُبقي مزيدًا على الجهاز، بينما يمنحك حساب ChatGPT أو Claude هامشًا أوسع على العتاد المتواضع. راجع إعدادات Magic Reply والإجراءات السريعة مرة واحدة، وتذكّر أننا لم نجرّب التطبيق بأنفسنا.',
        ],
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Sentient OS](https://sentient-os.ai/) — ملخص المنتج والأسئلة الشائعة.',
          '[Privacy at the core](https://sentient-os.ai/privacy-core) — تدفق البيانات والإعداد المحلي.',
          '[سياسة الخصوصية](https://sentient-os.ai/privacy) — معالجة البيانات والتحليلات والمزوّدون.',
          '[Sentient OS على GitHub](https://github.com/Sentient-OS-Labs/sentient-os) — README وترخيص AGPL-3.0 والنشاط.',
          '[الإصدار 3.2.3](https://github.com/Sentient-OS-Labs/sentient-os/releases/tag/3.2.3) — الإصدار والتاريخ وملف .dmg.',
          '[صفحة الشركة في Y Combinator](https://www.ycombinator.com/companies/sentient-os) — الدفعة والمؤسسان والموقع.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Screenpipe](/ar/power-local-llm/screenpipe-review) — سجل قابل للبحث لشاشتك وصوتك.',
          '[مراجعة Halo](/ar/power-local-llm/halo-review) — محطة عمل ذكاء اصطناعي لسطح المكتب مع وكلاء.',
          '[مراجعة Dayflow](/ar/power-local-llm/dayflow-review) — خط زمني على Mac ليوم عملك.',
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
    heroImage: '/images/sentient-os-review-hero-ko.webp',
    title: 'Sentient OS 리뷰: 로컬 우선 Mac AI, 모델은 직접 선택',
    seoTitle: 'Sentient OS 리뷰: 로컬 우선 Mac AI',
    intro: 'Sentient OS는 첫 읽기 단계를 기기에서 처리하는 오픈소스 Mac용 개인 AI입니다. 이 리뷰에서는 설치 방법, 로컬로 동작하는 부분, 원하는 모델로 바꿀 수 있는 부분, 먼저 확인할 점을 소개합니다.',
    metaDescription: 'Sentient OS 리뷰: 메모·메일·파일을 기기에서 읽는 오픈소스 Mac AI입니다. 나머지 작업은 로컬 또는 호스팅 모델을 선택합니다. 직접 테스트하지 않았습니다.',
    twitterDescription: 'Sentient OS 리뷰: 대량 읽기는 기기에서 처리하고 무거운 작업에는 로컬 또는 호스팅 모델을 고르는 로컬 우선 Mac AI입니다.',
    audience: '자신의 메모, 메일, 파일을 아는 AI를 원하고 가능한 한 내 컴퓨터에서 작업을 처리하길 바라는 Mac 사용자.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Sentient OS review',
    targetKeywords: [
      'sentient os 리뷰',
      'sentient os',
      'sentient os mac',
      '온디바이스 ai mac',
      '로컬 ai 어시스턴트 mac',
      'sentient os lm studio',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Sentient OS는 기기에서 할 수 있는 일은 기기에서 처리하는 오픈소스 Mac용 개인 AI입니다. 내장 온디바이스 모델이 사용자가 켠 소스를 읽고, 더 무거운 작업을 맡을 모델은 더 큰 로컬 모델을 포함해 직접 고릅니다.** 이 앱은 로컬 우선 하이브리드로 분류합니다. 이 리뷰는 버전 3.2.3을 다루며, 개발사의 공개 페이지와 소스 저장소에 근거하고 직접 테스트하지는 않았습니다.',
    quickAnswerTop: {
      ko: {
        question: 'Sentient OS는 로컬 AI 앱인가요?',
        answer: '설계상 대부분 그렇습니다. 첫 번째이자 가장 큰 읽기 단계는 Mac에서 이루어지고, 더 무거운 단계는 로컬에 둘지 호스팅 계정에 맡길지 직접 정합니다.',
        bullets: [
          '구독은 필수가 아니며, 더 큰 로컬 모델로도 작동합니다.',
          '지식 정리에 쓸 모델은 Settings → AI Models & Accounts에서 설정합니다.',
          'Magic Reply에는 Settings → Magic Reply에 별도의 제공자 설정이 있습니다.',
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
        label: 'Sentient OS 받기',
        anchor: 'get-it',
      },
      {
        label: '한눈에 보기',
        anchor: 'at-a-glance',
      },
      {
        label: 'Sentient OS란',
        anchor: 'what-is-sentient-os',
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
            text: 'Sentient OS는 밤사이 Mac에서 메모, 메일, 파일을 읽고 그 지식으로 답장 초안을 쓰거나 작은 작업을 대신 처리합니다.',
          },
          {
            type: 'plain-terms',
            text: '개발사에 따르면 읽기의 대부분은 내 컴퓨터에 남고, 그 위에서 이루어지는 판단에 로컬 모델과 온라인 계정 중 무엇을 쓸지는 직접 결정합니다.',
          },
        ],
        items: [
          'Mac에서: 내장 모델이 켜 둔 소스를 읽으며 RAM 8 GB면 됩니다.',
          '선택지: ChatGPT 또는 Claude 계정, OpenRouter, 더 큰 로컬 모델.',
          '지식: Mac의 폴더에 담긴 일반 Markdown 파일.',
          '비용: AGPL-3.0으로 무료이며, AI 제공자의 요금이 있다면 별도입니다.',
          '플랫폼: macOS 전용, Apple 실리콘, macOS 15.4 이상.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Sentient OS 받기',
        content: [
          '**GitHub Releases에서 .dmg를 내려받거나 Homebrew로 설치합니다.**',
        ],
        columns: [
          '항목',
          '링크',
        ],
        rows: [
          {
            '항목': 'Mac 설치 파일(.dmg)',
            '링크': '[GitHub Releases](https://github.com/Sentient-OS-Labs/sentient-os/releases/latest)',
          },
          {
            '항목': '웹사이트',
            '링크': '[sentient-os.ai](https://sentient-os.ai)',
          },
          {
            '항목': '개인정보 처리방침',
            '링크': '[Sentient OS 개인정보 처리방침](https://sentient-os.ai/privacy)',
          },
          {
            '항목': '소스 코드',
            '링크': '[GitHub](https://github.com/Sentient-OS-Labs/sentient-os)',
          },
        ],
        note: 'README에는 Homebrew 명령 `brew install --cask sentient-os-labs/tap/sentient-os`도 나와 있습니다. 초기 설정에는 여유 공간 약 10 GB가 권장됩니다. 개발사는 내장 모델에 RAM 8 GB를 제시하며, 더 큰 로컬 모델에는 그 이상이 필요합니다.',
      },
      atAGlance: {
        id: 'at-a-glance',
        title: '한눈에 보기',
        columns: [
          '항목',
          'Sentient OS',
        ],
        rows: [
          {
            '항목': '버전',
            'Sentient OS': '3.2.3, 2026년 11월 27일 출시',
          },
          {
            '항목': '최근 업스트림 업데이트',
            'Sentient OS': '2026년 12월 2일',
          },
          {
            '항목': '유형',
            'Sentient OS': 'Mac 데스크톱 앱(메뉴 막대, 노치)',
          },
          {
            '항목': '실행 방식',
            'Sentient OS': '하이브리드, 로컬 우선',
          },
          {
            '항목': '로컬 LLM 지원',
            'Sentient OS': '예, LM Studio 또는 호환 서버',
          },
          {
            '항목': '플랫폼',
            'Sentient OS': 'macOS 15.4 이상, Apple 실리콘',
          },
          {
            '항목': '라이선스',
            'Sentient OS': 'AGPL-3.0',
          },
          {
            '항목': '가격',
            'Sentient OS': '무료',
          },
        ],
      },
      whatIs: {
        id: 'what-is-sentient-os',
        title: 'Sentient OS란',
        content: [
          '**Sentient OS는 파일, 저장한 스크린샷, iMessage, WhatsApp, Apple의 메모·메일·캘린더를 밤사이 읽어 서로 연결된 지식으로 정리하고, 낮에 작업을 돕는 데 사용합니다.** 개발사는 Sentient OS, Inc.이며, Y Combinator 회사 페이지에는 2026년 가을 배치와 공동 창업자 Jesai Tarun, Aditya Vellanki가 나와 있습니다.',
          '개발사가 설명하는 기능은 다음과 같습니다.',
        ],
        items: [
          'Sidekick: 노치나 단축키로 시작하며, 자체 커서로 내 앱에서 작업을 대신 처리합니다.',
          'Magic Reply: 오른쪽 Command 키를 두 번 누르면 내 말투로 답장 초안을 씁니다. 초안은 전송되지 않은 상태로 남습니다.',
          '선제적 제안: 아침 카드를 먼저 검토한 뒤에야 실행됩니다.',
          'Mac의 폴더에 담긴 일반 Markdown 파일로 이루어진 지식 베이스로, 직접 읽고 편집할 수 있습니다.',
          '선택형 암호화 공유로 다른 AI 앱이 MCP를 통해 지식을 읽을 수 있습니다.',
        ],
      },
      localCloud: {
        id: 'local-first',
        title: '로컬 우선, 무거운 작업은 직접 선택',
        content: [
          '**README에 따르면 LiteRT-LM으로 구동하는 Gemma 4 E4B 내장 모델이 Mac에서 대량 읽기를 담당합니다.** README에 따르면 선택한 소스는 첫 단계에서 파일이나 대화를 하나씩 업로드하지 않고 기기에서 분석되며, 요약이 다음 단계로 넘어가기 전에 관련 없는 내용과 일반적인 민감 식별자를 걸러내는 필터가 작동합니다.',
          '요약은 이후 직접 고른 AI로 전달됩니다. ChatGPT 또는 Claude 계정, OpenRouter 같은 호환 엔드포인트, 또는 LM Studio 등 지원되는 로컬 서버의 더 큰 로컬 모델입니다. README에 따르면 로컬 모델을 쓰면 모델을 내려받은 뒤 이러한 작업을 오프라인으로 실행할 수 있습니다. 큰 비전 모델에는 내장 모델만 다루는 8 GB 기준보다 훨씬 많은 메모리가 필요합니다.',
          '일부 기능에는 별도의 경로가 있으며 개인정보 처리방침과 README에 설명되어 있습니다. Magic Reply는 초기 사용자에게 Zero Data Retention이 적용된 OpenAI 경로를 기본으로 사용하며, 로컬 모델을 포함한 자신의 제공자로 바꿀 수 있습니다. 요약, 교정, 음성 받아쓰기는 별도의 클라우드 서비스를 사용하고, 웹 탐색이나 메일 전송에는 인터넷이 필요합니다. 크래시 보고서와 사용 분석은 정식 빌드에서 기본으로 켜져 있으며 Settings → System에서 끌 수 있습니다. 방침에 따르면 지식 베이스와 작업 내용은 분석 목적으로 수집되지 않습니다.',
        ],
      },
      setup: {
        id: 'local-model-setup',
        title: '무거운 작업에 로컬 모델 사용하기',
        content: [
          '**Sentient OS를 로컬 모델에 연결하려면 비전을 지원하는 모델, 로컬 서버, 두 가지 설정이 필요합니다.** 아래 단계는 README를 요약한 것이며 직접 실행해 보지는 않았습니다.',
        ],
        numberedItems: [
          'LM Studio 또는 지원되는 다른 로컬 서버에서 호환되는 비전 지원 모델을 실행합니다.',
          'Settings → AI Models & Accounts에서 그 모델을 선택합니다.',
          'Settings → Magic Reply에서 초안용 로컬 제공자를 따로 선택합니다. 이곳에서는 LM Studio와 Ollama 엔드포인트를 지원합니다.',
          'Apple 메일과 캘린더 같은 로컬 지식 소스를 사용하고, 선택형 클라우드 공유는 꺼 둡니다.',
        ],
        note: '메인 연결은 Responses API와 비전 확인을 사용하며, 적합 여부는 양자화, 컨텍스트 크기, 여유 메모리에 따라 달라집니다. 더 큰 모델에 대한 RAM 수치는 찾지 못했습니다.',
      },
      pricing: {
        id: 'pricing',
        title: '가격과 라이선스',
        content: [
          '**Sentient OS는 무료이며, 개발사의 출시 혜택으로 다음 1,000명은 평생 무료로 사용합니다.** 소스 코드는 AGPL-3.0이며, FAQ에 따르면 개발사의 사업은 기업용(업무 연동, 상용 라이선스, 지원)입니다. 연결하는 AI 제공자의 요금이 있다면 별도입니다.',
          '해당 Magic Reply 경로는 초기 사용자를 위한 별도 혜택입니다. README에는 첫 팀에게 한정 기간 동안 모든 기능을 무료로 제공한다는 내용도 있습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Sentient OS와 대안 비교',
        content: [
          '디렉터리의 다음 네 항목도 컴퓨터의 맥락을 활용하는 데스크톱 어시스턴트 또는 에이전트입니다.',
        ],
        columns: [
          '앱',
          '형태',
          '가격과 라이선스',
          '핵심 차이',
        ],
        rows: [
          {
            '앱': 'Sentient OS',
            '형태': 'Mac 앱, 메뉴 막대와 노치',
            '가격과 라이선스': '무료, AGPL-3.0',
            '핵심 차이': '기기에서 읽고 이후엔 내 모델',
          },
          {
            '앱': '[Screenpipe](/ko/power-local-llm/screenpipe-review)',
            '형태': '데스크톱 앱',
            '가격과 라이선스': '프리미엄, 소스 공개',
            '핵심 차이': '화면·오디오 기록 검색',
          },
          {
            '앱': '[Halo](/ko/power-local-llm/halo-review)',
            '형태': '데스크톱 앱',
            '가격과 라이선스': '무료, MIT',
            '핵심 차이': '채팅, 코딩 에이전트, AI 브라우저',
          },
          {
            '앱': '[Dayflow](/ko/power-local-llm/dayflow-review)',
            '형태': 'Mac 앱',
            '가격과 라이선스': '프리미엄, MIT',
            '핵심 차이': '업무일 타임라인',
          },
          {
            '앱': '[Local Operator](/ko/power-local-llm/local-operator-review)',
            '형태': '데스크톱 앱',
            '가격과 라이선스': '무료, MIT',
            '핵심 차이': '내 컴퓨터에서 코드를 실행하는 에이전트',
          },
        ],
        note: '다른 도구의 세부 정보는 당사 디렉터리 항목과 그 조사에서 가져온 것으로 바뀔 수 있으니 각 프로젝트를 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'ChatGPT나 Claude 구독이 필요한가요?',
            a: '아니요. README에 따르면 별도의 Sentient 계정이 필요 없고, ChatGPT 또는 Claude 계정, API 제공자, 호환되는 로컬 모델 중에서 고를 수 있습니다. Apple 메일과 캘린더는 ChatGPT나 Claude 구독 없이 사용할 수 있습니다.',
          },
          {
            q: '화면을 계속 녹화하나요?',
            a: '개발사 사이트의 FAQ에 따르면 아니요. 사용자가 켠 소스에서 학습하며, Sidekick, Magic Reply, 요약을 호출할 때 스크린샷을 찍습니다.',
          },
          {
            q: 'Magic Reply가 메시지를 보내나요?',
            a: 'README에 따르면 아니요. 초안은 사용자가 읽고 수정한 뒤 직접 보낼 때까지 전송되지 않은 상태로 남습니다.',
          },
          {
            q: 'Intel Mac이나 Windows에서도 실행되나요?',
            a: '공개된 앱에는 Apple 실리콘(M1 이상) Mac과 macOS 15.4 이상이 필요합니다. 이 리뷰는 Mac 앱만 다룹니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: [
          '메모, 메일, 파일을 알고 읽기의 대부분을 내 Mac에서 처리하는 어시스턴트를 원한다면 Sentient OS를 써 볼 만합니다.',
          '먼저 무거운 작업을 맡을 모델을 정하십시오. 로컬 모델은 더 많은 것을 기기 안에 두고, ChatGPT나 Claude 계정은 평범한 하드웨어에서 더 여유를 줍니다. Magic Reply와 빠른 실행 설정은 한 번 확인하시고, 저희가 이 앱을 직접 테스트하지 않았다는 점도 감안하십시오.',
        ],
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Sentient OS](https://sentient-os.ai/) — 제품 요약과 FAQ.',
          '[Privacy at the core](https://sentient-os.ai/privacy-core) — 데이터 흐름과 로컬 설정.',
          '[개인정보 처리방침](https://sentient-os.ai/privacy) — 데이터 처리, 분석, 외부 업체.',
          '[GitHub의 Sentient OS](https://github.com/Sentient-OS-Labs/sentient-os) — README, AGPL-3.0 라이선스, 활동.',
          '[릴리스 3.2.3](https://github.com/Sentient-OS-Labs/sentient-os/releases/tag/3.2.3) — 버전, 날짜, .dmg 파일.',
          '[Y Combinator 회사 페이지](https://www.ycombinator.com/companies/sentient-os) — 배치, 창업자, 위치.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Screenpipe 리뷰](/ko/power-local-llm/screenpipe-review) — 화면과 오디오 기록을 검색하는 앱.',
          '[Halo 리뷰](/ko/power-local-llm/halo-review) — 에이전트가 있는 데스크톱 AI 워크스테이션.',
          '[Dayflow 리뷰](/ko/power-local-llm/dayflow-review) — 업무일을 타임라인으로 보여 주는 Mac 앱.',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.',
        ],
      },
    },
  },
}
