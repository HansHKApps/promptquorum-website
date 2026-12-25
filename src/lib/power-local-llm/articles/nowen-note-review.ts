// Nowen Note Review (self-hosted notes workspace with AI, RAG and MCP; Ollama support)
// Slug: nowen-note-review
// Sources read 2026-12-25 (no hands-on testing): https://nowen.cn/, https://github.com/cropflre/nowen-note/blob/main/README.en.md, https://github.com/cropflre/nowen-note/blob/main/docs/tutorials/ai-setup.md, https://github.com/cropflre/nowen-note/releases/latest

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
    theme: 'Productivity & Knowledge Tools',
    originalSource: 'https://nowen.cn',
    nugget: {
      angle: 'default password and unsigned builds',
      fact: 'A Docker install starts with the account admin / admin123, and the project README says the GitHub macOS packages are not signed or notarized and the Windows EXE downloads are unsigned.',
      sourceUrl: 'https://github.com/cropflre/nowen-note/blob/main/README.en.md',
      readDate: '2026-12-25',
    },
    title: 'Nowen Note Review: Change the Default Password First',
    seoTitle: 'Nowen Note Review: Change the Default Password First',
    intro: '[Nowen Note](https://nowen.cn/) is an open-source, self-hosted notes workspace with rich text, Markdown, Office files and an AI assistant that can use a local model through Ollama or LM Studio. This review is based on the project’s own pages and code repository, read on 25 December 2026. PromptQuorum has not installed or tested Nowen Note.',
    metaDescription: 'Nowen Note is a self-hosted notes workspace that works with Ollama. Per its README, it has a default login and unsigned desktop builds. Checks.',
    twitterDescription: 'Nowen Note is a self-hosted notes workspace that works with Ollama. Per its README, it has a default login and unsigned desktop builds. Checks.',
    audience: 'People who want notes and documents on their own server or NAS with optional local AI.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nowen Note Review',
    targetKeywords: [
      'nowen note review',
      'nowen note ollama',
      'nowen note local ai',
      'nowen note self hosted',
      'self hosted notes app with ollama',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Nowen Note keeps notes on your own server and can answer questions over them with a local model.** **According to the project README, a Docker install starts with the login admin / admin123, so change it first; the desktop builds are also unsigned on Windows and not notarized on macOS.**',
    quickAnswerTop: {
      en: {
        question: 'Does Nowen Note work with local AI?',
        answer: 'Yes, according to the project: Ollama and LM Studio are supported providers alongside cloud services.',
        bullets: [
          'You run the model server yourself and point Nowen Note at it.',
          'AI is optional; the notes work without it.',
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
        label: 'What Is Nowen Note?',
        anchor: 'what-is',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Limits to Know',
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
            text: 'Nowen Note is a self-hosted workspace for notes, Office documents, tasks, mind maps and journals with an AI assistant.',
          },
          {
            type: 'plain-terms',
            text: 'You run it on your own computer, server or NAS, open it in a browser or app, and can let a model on your own hardware answer questions about your notes.',
          },
        ],
        items: [
          'Version 1.6.6; last upstream update 19 December 2026, so no stale-project warning applies.',
          'Local AI: Ollama and LM Studio are supported; cloud providers are optional.',
          'Install: Docker Compose is the recommended route; desktop and Android downloads exist.',
          'License and cost: GPL-3.0 and free to self-host.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**What you need:** Docker with Compose v2 for the server, or a desktop build; for local AI a machine that can run your model in Ollama or LM Studio.',
          '**Known limits:** the experimental Cloudflare Workers edition has no AI, and no iOS package was published with 1.6.6.',
          '**Be careful with:** exposing the server to the internet; use HTTPS, change the password and keep a backup.',
          '**When another tool fits better:** a smaller notes app is easier if you do not need Office editing or a server (see the alternatives).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'What Is Nowen Note?',
        content: [
          '**Nowen Note puts rich text and Markdown notes, Word, Excel and PowerPoint files and mind maps into one knowledge tree.** It also includes tasks, journals and a finance and asset tracker.',
          'Its AI copilot continues, polishes, translates and summarizes with reviewable edits. Knowledge-base questions use retrieval: the app searches a local index and sends only matching snippets to the model. An MCP server lets clients such as Claude Code or Cursor work with notes within the token\'s permissions.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Run the server with Docker, or install a desktop or Android build from GitHub Releases.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Download',
            'How to get it': '`git clone` plus `docker compose up -d` (port 3001), or [latest release](https://github.com/cropflre/nowen-note/releases/latest) with Windows, macOS (12 or later), Linux AppImage/DEB and Android APK files',
          },
          {
            Option: 'Website',
            'How to get it': '[nowen.cn](https://nowen.cn/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub: cropflre/nowen-note](https://github.com/cropflre/nowen-note)',
          },
          {
            Option: 'Price',
            'How to get it': 'Free, GPL-3.0 license',
          },
          {
            Option: 'Privacy',
            'How to get it': 'No separate app privacy page; the README describes the AI data boundary',
          },
        ],
        note: 'A public [demo](https://note.nowen.cn/) is offered by the maker; do not put real data in it. The HarmonyOS version depends on Huawei store review.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Notes live in an SQLite database and attachments in the server\'s data folder.** With a local provider such as Ollama, the README says question-and-answer content can stay on your own device or server.',
          'If you choose an online model or online embeddings, the text needed for indexing or answering goes to that provider. The only privacy policy found in the repository covers the separate web clipper extension. PromptQuorum has not inspected the app\'s network traffic.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limits to Know',
        items: [
          '**AI agent tool calls** need an OpenAI-compatible protocol, according to the setup tutorial.',
          '**Rolling back** the program or Docker image does not roll back the database, so back up before upgrades.',
          '**Do not put the database folder** on NFS, SMB or cloud-sync drives; the README warns of corruption.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'License',
          'Key difference',
        ],
        rows: [
          {
            App: '[SiYuan](/power-local-llm/siyuan-review)',
            License: 'AGPL-3.0',
            'Key difference': 'Block-based knowledge workspace with desktop, web and mobile apps.',
          },
          {
            App: '[Trilium Notes](/power-local-llm/trilium-notes-review)',
            License: 'AGPL-3.0',
            'Key difference': 'Hierarchical knowledge base for desktop or your own server.',
          },
          {
            App: '[Blinko](/power-local-llm/blinko-review)',
            License: 'GPL-3.0',
            'Key difference': 'Self-hosted quick notes whose AI stays off until you configure a provider.',
          },
        ],
        note: 'Check each project’s current license and platforms on its own page; none of these was tested side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Which interface languages are there?',
            a: 'Release 1.6.6 added Traditional Chinese, Japanese and Korean; the project README is in Chinese and English.',
          },
          {
            q: 'Can I import from other note apps?',
            a: 'The README lists imports for Markdown, Word, web pages and Notion, SiYuan, Obsidian, Logseq and Xiaomi Notes.',
          },
          {
            q: 'Does it run on a NAS?',
            a: 'Yes, the maker lists Docker deployments and packages for fnOS and UGREEN; version 1.6.6 shipped only a Docker-based fnOS package, so check the release you pick.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Nowen Note is a broad self-hosted workspace with a clear local AI path. It fits users who are comfortable running a server and want Office files next to their notes. Change the default login before anything else, and decide whether unsigned desktop builds are acceptable to you.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[nowen.cn](https://nowen.cn/) — official website, read 25 December 2026.',
          '[README (English)](https://github.com/cropflre/nowen-note/blob/main/README.en.md) — README with features and install options, read 25 December 2026.',
          '[AI setup tutorial](https://github.com/cropflre/nowen-note/blob/main/docs/tutorials/ai-setup.md) — documentation on model providers, read 25 December 2026.',
          '[Releases](https://github.com/cropflre/nowen-note/releases/latest) — release list with version and date, read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[SiYuan Review](/power-local-llm/siyuan-review) — Block-based knowledge workspace with desktop, web and mobile apps.',
          '[Trilium Notes Review](/power-local-llm/trilium-notes-review) — Hierarchical knowledge base for desktop or your own server.',
          '[Blinko Review](/power-local-llm/blinko-review) — Self-hosted quick notes whose AI stays off until you configure a provider.',
          '[Local AI App Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Nowen Note Review: Change the Default Password First',
      description: 'Nowen Note is a self-hosted notes workspace that works with Ollama. Per its README, it has a default login and unsigned desktop builds. Checks.',
      url: 'https://www.promptquorum.com/power-local-llm/nowen-note-review',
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
      proficiencyLevel: 'Intermediate',
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Nowen Note',
          url: 'https://nowen.cn',
          softwareVersion: '1.6.6',
          operatingSystem: 'Windows, macOS, Linux, Android',
          license: 'GPL-3.0',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/nowen-note-review',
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
          name: 'Nowen Note Review',
          item: 'https://www.promptquorum.com/power-local-llm/nowen-note-review',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Nowen Note im Test: Zuerst das Standardpasswort ändern',
    seoTitle: 'Nowen Note im Test: Erst das Standardpasswort ändern',
    intro: '[Nowen Note](https://nowen.cn/) ist ein quelloffener, selbst gehosteter Notizbereich mit Rich Text, Markdown, Office-Dateien und einem KI-Assistenten, der über Ollama oder LM Studio ein lokales Modell nutzen kann. Dieser Test stützt sich auf die Seiten und das Code-Repository des Projekts, gelesen am 25. Dezember 2026. PromptQuorum hat Nowen Note nicht installiert oder getestet.',
    metaDescription: 'Nowen Note ist ein selbst gehosteter Notizbereich mit Ollama. Laut README gibt es ein Standard-Login und unsignierte Desktop-Builds. Was zu prüfen ist.',
    twitterDescription: 'Nowen Note ist ein selbst gehosteter Notizbereich mit Ollama. Laut README gibt es ein Standard-Login und unsignierte Desktop-Builds. Was zu prüfen ist.',
    audience: 'Alle, die Notizen und Dokumente auf eigenem Server oder NAS mit optionaler lokaler KI wollen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nowen Note im Test',
    targetKeywords: [
      'nowen note review',
      'Nowen Note im Test',
      'Nowen Note Ollama',
      'Nowen Note lokale KI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Nowen Note hält Notizen auf Ihrem eigenen Server und beantwortet Fragen dazu mit einem lokalen Modell.** **Laut README des Projekts startet eine Docker-Installation mit dem Login admin / admin123, also zuerst ändern; außerdem sind die Desktop-Pakete unter Windows unsigniert und unter macOS nicht notarisiert.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert Nowen Note mit lokaler KI?',
        answer: 'Laut Projekt ja: Ollama und LM Studio werden neben Cloud-Diensten unterstützt.',
        bullets: [
          'Den Modellserver betreiben Sie selbst und tragen ihn in Nowen Note ein.',
          'KI ist optional; die Notizen funktionieren auch ohne.',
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
        label: 'Was ist Nowen Note?',
        anchor: 'what-is',
      },
      {
        label: 'Herunterladen und installieren',
        anchor: 'get-it',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Einschränkungen',
        anchor: 'limits',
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
            text: 'Nowen Note ist ein selbst gehosteter Arbeitsbereich für Notizen, Office-Dokumente, Aufgaben, Mindmaps und Tagebuch mit KI-Assistent.',
          },
          {
            type: 'plain-terms',
            text: 'Sie betreiben ihn auf Rechner, Server oder NAS, öffnen ihn im Browser oder in der App und können ein Modell auf eigener Hardware Fragen zu Ihren Notizen beantworten lassen.',
          },
        ],
        items: [
          'Version 1.6.6; letztes Update des Projekts am 19. Dezember 2026, daher keine Warnung wegen Inaktivität.',
          'Lokale KI: Ollama und LM Studio werden unterstützt; Cloud-Anbieter sind optional.',
          'Installation: empfohlen per Docker Compose; Desktop- und Android-Downloads gibt es auch.',
          'Lizenz und Kosten: GPL-3.0, Selbsthosting kostenlos.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Voraussetzungen:** Docker mit Compose v2 für den Server oder ein Desktop-Build; für lokale KI ein Rechner, der Ihr Modell in Ollama oder LM Studio ausführt.',
          '**Bekannte Grenzen:** Die experimentelle Cloudflare-Workers-Variante hat keine KI, und zu 1.6.6 wurde kein iOS-Paket veröffentlicht.',
          '**Vorsicht bei:** Freigabe ins Internet; HTTPS nutzen, Passwort ändern und sichern.',
          '**Wann ein anderes Tool besser passt:** Eine kleinere Notiz-App ist einfacher, wenn Sie weder Office-Bearbeitung noch Server brauchen (siehe Alternativen).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Was ist Nowen Note?',
        content: [
          '**Nowen Note vereint Rich-Text- und Markdown-Notizen, Word-, Excel- und PowerPoint-Dateien und Mindmaps in einem Wissensbaum.** Dazu kommen Aufgaben, Tagebuch und eine Finanz- und Inventarverwaltung.',
          'Der KI-Copilot schreibt fort, poliert, übersetzt und fasst zusammen, mit prüfbaren Änderungen. Fragen an die Wissensbasis nutzen Retrieval: Die App durchsucht einen lokalen Index und schickt nur passende Ausschnitte ans Modell. Ein MCP-Server lässt Clients wie Claude Code oder Cursor im Rahmen der Token-Rechte mit Notizen arbeiten.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Herunterladen und installieren',
        content: [
          '**Betreiben Sie den Server mit Docker oder installieren Sie einen Desktop- oder Android-Build von GitHub Releases.**',
        ],
        columns: [
          'Option',
          'So geht es',
        ],
        rows: [
          {
            Option: 'Download',
            'So geht es': '`git clone` plus `docker compose up -d` (Port 3001) oder [neueste Version](https://github.com/cropflre/nowen-note/releases/latest) mit Dateien für Windows, macOS (ab 12), Linux (AppImage/DEB) und Android (APK)',
          },
          {
            Option: 'Website',
            'So geht es': '[nowen.cn](https://nowen.cn/)',
          },
          {
            Option: 'Quellcode',
            'So geht es': '[GitHub: cropflre/nowen-note](https://github.com/cropflre/nowen-note)',
          },
          {
            Option: 'Preis',
            'So geht es': 'Kostenlos, Lizenz GPL-3.0',
          },
          {
            Option: 'Datenschutz',
            'So geht es': 'Keine eigene Datenschutzseite zur App; die README beschreibt die Datengrenze der KI',
          },
        ],
        note: 'Der Hersteller bietet eine öffentliche [Demo](https://note.nowen.cn/) an; geben Sie dort keine echten Daten ein. Die HarmonyOS-Version hängt von der Prüfung im Huawei-Store ab.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Notizen liegen in einer SQLite-Datenbank, Anhänge im Datenordner des Servers.** Mit einem lokalen Anbieter wie Ollama können laut README Frage- und Antwortinhalte auf Ihrem Gerät oder Server bleiben.',
          'Wählen Sie ein Online-Modell oder Online-Embeddings, geht der für Indexierung oder Antwort nötige Text an diesen Anbieter. Die einzige gefundene Datenschutzerklärung im Repository betrifft die separate Web-Clipper-Erweiterung. PromptQuorum hat den Netzwerkverkehr nicht geprüft.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Einschränkungen',
        items: [
          '**Tool-Aufrufe des KI-Agenten** benötigen laut Anleitung ein OpenAI-kompatibles Protokoll.',
          '**Ein Rollback** von Programm oder Docker-Image setzt die Datenbank nicht zurück, also vor Updates sichern.',
          '**Den Datenbankordner** nicht auf NFS-, SMB- oder Cloud-Sync-Laufwerke legen; die README warnt vor Beschädigung.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Lizenz',
          'Wichtigster Unterschied',
        ],
        rows: [
          {
            App: '[SiYuan](/de/power-local-llm/siyuan-review)',
            Lizenz: 'AGPL-3.0',
            'Wichtigster Unterschied': 'Blockbasierter Wissensbereich mit Desktop-, Web- und Mobil-Apps.',
          },
          {
            App: '[Trilium Notes](/de/power-local-llm/trilium-notes-review)',
            Lizenz: 'AGPL-3.0',
            'Wichtigster Unterschied': 'Hierarchische Wissensbasis für Desktop oder eigenen Server.',
          },
          {
            App: '[Blinko](/de/power-local-llm/blinko-review)',
            Lizenz: 'GPL-3.0',
            'Wichtigster Unterschied': 'Selbst gehostete Kurznotizen, deren KI bis zur Konfiguration ausgeschaltet bleibt.',
          },
        ],
        note: 'Prüfen Sie Lizenz und Plattformen auf der jeweiligen Projektseite; die Tools wurden nicht nebeneinander getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Welche Oberflächensprachen gibt es?',
            a: 'Version 1.6.6 ergänzte traditionelles Chinesisch, Japanisch und Koreanisch; die README liegt auf Chinesisch und Englisch vor.',
          },
          {
            q: 'Kann ich aus anderen Apps importieren?',
            a: 'Die README nennt Importe für Markdown, Word, Webseiten sowie Notion, SiYuan, Obsidian, Logseq und Xiaomi Notes.',
          },
          {
            q: 'Läuft es auf einem NAS?',
            a: 'Ja, genannt werden Docker und Pakete für fnOS und UGREEN; zu 1.6.6 gab es für fnOS nur ein Docker-basiertes Paket, prüfen Sie also die gewählte Version.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Nowen Note ist ein breit angelegter Selbsthosting-Arbeitsbereich mit klarem Weg zu lokaler KI. Er passt zu Nutzern, die einen Server betreiben können und Office-Dateien neben Notizen wollen. Ändern Sie zuerst das Standard-Login und entscheiden Sie, ob unsignierte Desktop-Pakete für Sie in Ordnung sind.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[nowen.cn](https://nowen.cn/) — offizielle Website, gelesen am 25. Dezember 2026.',
          '[README (English)](https://github.com/cropflre/nowen-note/blob/main/README.en.md) — README mit Funktionen und Installationswegen, gelesen am 25. Dezember 2026.',
          '[AI setup tutorial](https://github.com/cropflre/nowen-note/blob/main/docs/tutorials/ai-setup.md) — Dokumentation zu Modellanbietern, gelesen am 25. Dezember 2026.',
          '[Releases](https://github.com/cropflre/nowen-note/releases/latest) — Release-Liste mit Version und Datum, gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[SiYuan im Test](/de/power-local-llm/siyuan-review) — Blockbasierter Wissensbereich mit Desktop-, Web- und Mobil-Apps.',
          '[Trilium Notes im Test](/de/power-local-llm/trilium-notes-review) — Hierarchische Wissensbasis für Desktop oder eigenen Server.',
          '[Blinko im Test](/de/power-local-llm/blinko-review) — Selbst gehostete Kurznotizen, deren KI bis zur Konfiguration ausgeschaltet bleibt.',
          '[Verzeichnis lokaler KI-Apps](/de/directory) — der vollständige Katalog lokaler KI-Tools.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Avis Nowen Note : changez d’abord le mot de passe',
    seoTitle: 'Avis Nowen Note : changez d’abord le mot de passe',
    intro: '[Nowen Note](https://nowen.cn/) est un espace de notes open source et auto-hébergé, avec texte enrichi, Markdown, fichiers Office et un assistant IA pouvant utiliser un modèle local via Ollama ou LM Studio. Cet avis repose sur les pages et le dépôt de code du projet, consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Nowen Note.',
    metaDescription: 'Nowen Note est un espace de notes auto-hébergé avec Ollama. Selon son README : identifiant par défaut et versions de bureau non signées. À vérifier.',
    twitterDescription: 'Nowen Note est un espace de notes auto-hébergé avec Ollama. Selon son README : identifiant par défaut et versions de bureau non signées. À vérifier.',
    audience: 'Ceux qui veulent notes et documents sur leur serveur ou NAS, avec une IA locale facultative.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Avis sur Nowen Note',
    targetKeywords: [
      'nowen note review',
      'Avis sur Nowen Note',
      'Nowen Note Ollama',
      'Nowen Note IA locale',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Nowen Note garde les notes sur votre serveur et peut y répondre avec un modèle local.** **Selon le README du projet, une installation Docker démarre avec admin / admin123, à changer en premier ; les versions de bureau ne sont par ailleurs ni signées sous Windows ni notarisées sous macOS.**',
    quickAnswerTop: {
      fr: {
        question: 'Nowen Note fonctionne-t-il avec une IA locale ?',
        answer: 'Oui, selon le projet : Ollama et LM Studio sont pris en charge, à côté des services cloud.',
        bullets: [
          'Vous exploitez le serveur de modèles et l’indiquez dans Nowen Note.',
          'L’IA est facultative ; les notes fonctionnent sans elle.',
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
        label: 'Qu’est-ce que Nowen Note ?',
        anchor: 'what-is',
      },
      {
        label: 'Se le procurer',
        anchor: 'get-it',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Limites à connaître',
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
            text: 'Nowen Note est un espace auto-hébergé pour notes, documents Office, tâches, cartes mentales et journal, avec assistant IA.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’exécutez sur votre ordinateur, serveur ou NAS, l’ouvrez dans un navigateur ou une application, et pouvez confier vos questions sur vos notes à un modèle local.',
          },
        ],
        items: [
          'Version 1.6.6 ; dernière mise à jour du projet le 19 décembre 2026, donc aucune alerte d’inactivité.',
          'IA locale : Ollama et LM Studio pris en charge ; les fournisseurs cloud sont facultatifs.',
          'Installation : Docker Compose recommandé ; des versions de bureau et Android existent.',
          'Licence et coût : GPL-3.0, auto-hébergement gratuit.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Ce qu’il faut :** Docker avec Compose v2 pour le serveur, ou une version de bureau ; pour l’IA locale, une machine qui fait tourner votre modèle dans Ollama ou LM Studio.',
          '**Limites connues :** l’édition expérimentale Cloudflare Workers n’a pas d’IA, et aucun paquet iOS n’a été publié avec la 1.6.6.',
          '**Prudence :** si vous l’exposez sur Internet, utilisez HTTPS, changez le mot de passe et sauvegardez.',
          '**Quand préférer un autre outil :** une application plus légère suffit si vous n’avez besoin ni d’Office ni d’un serveur (voir les alternatives).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que Nowen Note ?',
        content: [
          '**Nowen Note réunit notes en texte enrichi et Markdown, fichiers Word, Excel et PowerPoint et cartes mentales dans un seul arbre de connaissances.** S’y ajoutent tâches, journal et suivi des finances et des biens.',
          'Le copilote IA continue, polit, traduit et résume avec des modifications relisibles. Les questions sur la base utilisent la recherche : l’application interroge un index local et n’envoie au modèle que les extraits pertinents. Un serveur MCP permet à des clients comme Claude Code ou Cursor d’agir sur les notes dans les limites du jeton.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**Lancez le serveur avec Docker, ou installez une version de bureau ou Android depuis GitHub Releases.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Téléchargement',
            'Comment l’obtenir': '`git clone` puis `docker compose up -d` (port 3001), ou la [dernière version](https://github.com/cropflre/nowen-note/releases/latest) avec fichiers Windows, macOS (12 ou plus), Linux AppImage/DEB et APK Android',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[nowen.cn](https://nowen.cn/)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub: cropflre/nowen-note](https://github.com/cropflre/nowen-note)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit, licence GPL-3.0',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': 'Pas de page de confidentialité dédiée à l’application ; le README décrit la frontière des données d’IA',
          },
        ],
        note: 'Le développeur propose une [démo](https://note.nowen.cn/) publique ; n’y saisissez pas de vraies données. La version HarmonyOS dépend de la validation de la boutique Huawei.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Les notes sont stockées dans une base SQLite et les pièces jointes dans le dossier de données du serveur.** Avec un fournisseur local comme Ollama, le README indique que questions et réponses peuvent rester sur votre appareil ou serveur.',
          'Avec un modèle ou des embeddings en ligne, le texte nécessaire part chez ce fournisseur. La seule politique de confidentialité trouvée dans le dépôt concerne l’extension Web Clipper distincte. PromptQuorum n’a pas inspecté le trafic réseau.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limites à connaître',
        items: [
          '**Les appels d’outils de l’agent IA** exigent un protocole compatible OpenAI, selon le guide.',
          '**Revenir en arrière** sur le programme ou l’image Docker ne restaure pas la base : sauvegardez avant toute mise à jour.',
          '**Ne placez pas le dossier de la base** sur un partage NFS, SMB ou un disque synchronisé ; le README signale un risque de corruption.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Licence',
          'Différence principale',
        ],
        rows: [
          {
            Application: '[SiYuan](/fr/power-local-llm/siyuan-review)',
            Licence: 'AGPL-3.0',
            'Différence principale': 'Espace de connaissances à blocs, sur bureau, web et mobile.',
          },
          {
            Application: '[Trilium Notes](/fr/power-local-llm/trilium-notes-review)',
            Licence: 'AGPL-3.0',
            'Différence principale': 'Base de connaissances hiérarchique, sur ordinateur ou votre serveur.',
          },
          {
            Application: '[Blinko](/fr/power-local-llm/blinko-review)',
            Licence: 'GPL-3.0',
            'Différence principale': 'Notes rapides auto-hébergées, avec une IA désactivée tant que vous ne la configurez pas.',
          },
        ],
        note: 'Vérifiez la licence et les plateformes sur la page de chaque projet ; aucun de ces outils n’a été testé côte à côte.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Quelles langues d’interface ?',
            a: 'La version 1.6.6 a ajouté le chinois traditionnel, le japonais et le coréen ; le README existe en chinois et en anglais.',
          },
          {
            q: 'Peut-on importer d’autres applications ?',
            a: 'Le README cite Markdown, Word, pages web, Notion, SiYuan, Obsidian, Logseq et Xiaomi Notes.',
          },
          {
            q: 'Fonctionne-t-il sur un NAS ?',
            a: 'Oui, via Docker et des paquets pour fnOS et UGREEN ; la 1.6.6 n’a livré pour fnOS qu’un paquet Docker, vérifiez la version choisie.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Nowen Note est un vaste espace auto-hébergé avec une voie claire vers l’IA locale. Il convient à ceux qui savent exploiter un serveur et veulent des fichiers Office à côté de leurs notes. Changez d’abord l’identifiant par défaut et décidez si des versions non signées vous conviennent.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[nowen.cn](https://nowen.cn/) — site officiel, consulté le 25 décembre 2026.',
          '[README (English)](https://github.com/cropflre/nowen-note/blob/main/README.en.md) — README : fonctions et installation, consulté le 25 décembre 2026.',
          '[AI setup tutorial](https://github.com/cropflre/nowen-note/blob/main/docs/tutorials/ai-setup.md) — documentation sur les fournisseurs de modèles, consulté le 25 décembre 2026.',
          '[Releases](https://github.com/cropflre/nowen-note/releases/latest) — liste des versions avec dates, consulté le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur SiYuan](/fr/power-local-llm/siyuan-review) — Espace de connaissances à blocs, sur bureau, web et mobile.',
          '[Avis sur Trilium Notes](/fr/power-local-llm/trilium-notes-review) — Base de connaissances hiérarchique, sur ordinateur ou votre serveur.',
          '[Avis sur Blinko](/fr/power-local-llm/blinko-review) — Notes rapides auto-hébergées, avec une IA désactivée tant que vous ne la configurez pas.',
          '[Annuaire des applications d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Reseña de Nowen Note: cambia antes la contraseña',
    seoTitle: 'Reseña de Nowen Note: cambia primero la contraseña',
    intro: '[Nowen Note](https://nowen.cn/) es un espacio de notas de código abierto y autoalojado con texto enriquecido, Markdown, archivos Office y un asistente de IA que puede usar un modelo local mediante Ollama o LM Studio. Esta reseña se basa en las páginas y el repositorio del proyecto, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Nowen Note.',
    metaDescription: 'Nowen Note es un espacio de notas autoalojado con Ollama. Según su README, trae acceso por defecto y versiones de escritorio sin firmar. Qué revisar.',
    twitterDescription: 'Nowen Note es un espacio de notas autoalojado con Ollama. Según su README, trae acceso por defecto y versiones de escritorio sin firmar. Qué revisar.',
    audience: 'Quien quiere notas y documentos en su servidor o NAS con IA local opcional.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Reseña de Nowen Note',
    targetKeywords: [
      'nowen note review',
      'Reseña de Nowen Note',
      'Nowen Note Ollama',
      'Nowen Note IA local',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Nowen Note guarda las notas en tu servidor y puede responder sobre ellas con un modelo local.** **Según el README del proyecto, una instalación con Docker empieza con admin / admin123, así que cámbialo primero; además, las versiones de escritorio no van firmadas en Windows ni notarizadas en macOS.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Nowen Note con IA local?',
        answer: 'Sí, según el proyecto: admite Ollama y LM Studio además de servicios en la nube.',
        bullets: [
          'El servidor de modelos lo gestionas tú y lo configuras en Nowen Note.',
          'La IA es opcional; las notas funcionan sin ella.',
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
        label: '¿Qué es Nowen Note?',
        anchor: 'what-is',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Limitaciones',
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
            text: 'Nowen Note es un espacio autoalojado para notas, documentos Office, tareas, mapas mentales y diario, con asistente de IA.',
          },
          {
            type: 'plain-terms',
            text: 'Lo ejecutas en tu equipo, servidor o NAS, lo abres en el navegador o en la app y puedes dejar que un modelo propio responda sobre tus notas.',
          },
        ],
        items: [
          'Versión 1.6.6; última actualización del proyecto el 19 de diciembre de 2026, por lo que no hay aviso de inactividad.',
          'IA local: admite Ollama y LM Studio; los proveedores en la nube son opcionales.',
          'Instalación: se recomienda Docker Compose; hay descargas de escritorio y Android.',
          'Licencia y coste: GPL-3.0, autoalojarlo es gratis.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Qué necesitas:** Docker con Compose v2 para el servidor, o una versión de escritorio; para IA local, un equipo que ejecute tu modelo en Ollama o LM Studio.',
          '**Límites conocidos:** la edición experimental en Cloudflare Workers no tiene IA y con la 1.6.6 no se publicó paquete para iOS.',
          '**Ten cuidado con:** exponerlo a internet; usa HTTPS, cambia la contraseña y haz copias.',
          '**Cuándo conviene otra herramienta:** una app más ligera basta si no necesitas editar Office ni un servidor (ver alternativas).',
        ],
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es Nowen Note?',
        content: [
          '**Nowen Note reúne notas en texto enriquecido y Markdown, archivos Word, Excel y PowerPoint y mapas mentales en un solo árbol de conocimiento.** Añade tareas, diario y control de finanzas y bienes.',
          'El copiloto de IA continúa, pule, traduce y resume con cambios revisables. Las preguntas a la base usan recuperación: la app busca en un índice local y envía al modelo solo los fragmentos relevantes. Un servidor MCP permite que clientes como Claude Code o Cursor trabajen con las notas dentro de los permisos del token.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Ejecuta el servidor con Docker o instala una versión de escritorio o Android desde GitHub Releases.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Descarga',
            'Cómo obtenerlo': '`git clone` y `docker compose up -d` (puerto 3001), o la [última versión](https://github.com/cropflre/nowen-note/releases/latest) con archivos para Windows, macOS (12 o posterior), Linux AppImage/DEB y APK de Android',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[nowen.cn](https://nowen.cn/)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[GitHub: cropflre/nowen-note](https://github.com/cropflre/nowen-note)',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis, licencia GPL-3.0',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': 'No hay página de privacidad propia de la app; el README describe el límite de datos de la IA',
          },
        ],
        note: 'El autor ofrece una [demo](https://note.nowen.cn/) pública; no introduzcas datos reales. La versión HarmonyOS depende de la revisión de la tienda de Huawei.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Las notas se guardan en una base SQLite y los adjuntos en la carpeta de datos del servidor.** Con un proveedor local como Ollama, el README dice que preguntas y respuestas pueden quedarse en tu equipo o servidor.',
          'Si eliges un modelo o embeddings en línea, el texto necesario va a ese proveedor. La única política de privacidad hallada en el repositorio cubre la extensión Web Clipper, aparte. PromptQuorum no ha inspeccionado el tráfico de red.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limitaciones',
        items: [
          '**Las llamadas a herramientas del agente** requieren un protocolo compatible con OpenAI, según la guía.',
          '**Volver atrás** en el programa o la imagen Docker no revierte la base de datos; haz copia antes de actualizar.',
          '**No pongas la carpeta de la base** en NFS, SMB o discos sincronizados; el README advierte de corrupción.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Licencia',
          'Diferencia clave',
        ],
        rows: [
          {
            App: '[SiYuan](/es/power-local-llm/siyuan-review)',
            Licencia: 'AGPL-3.0',
            'Diferencia clave': 'Espacio de conocimiento por bloques para escritorio, web y móvil.',
          },
          {
            App: '[Trilium Notes](/es/power-local-llm/trilium-notes-review)',
            Licencia: 'AGPL-3.0',
            'Diferencia clave': 'Base de conocimiento jerárquica para escritorio o tu servidor.',
          },
          {
            App: '[Blinko](/es/power-local-llm/blinko-review)',
            Licencia: 'GPL-3.0',
            'Diferencia clave': 'Notas rápidas autoalojadas con la IA apagada hasta que configures un proveedor.',
          },
        ],
        note: 'Comprueba la licencia y las plataformas en la página de cada proyecto; no se probaron en paralelo.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Qué idiomas de interfaz hay?',
            a: 'La versión 1.6.6 añadió chino tradicional, japonés y coreano; el README está en chino e inglés.',
          },
          {
            q: '¿Importa desde otras apps?',
            a: 'El README cita Markdown, Word, páginas web, Notion, SiYuan, Obsidian, Logseq y Xiaomi Notes.',
          },
          {
            q: '¿Funciona en un NAS?',
            a: 'Sí, con Docker y paquetes para fnOS y UGREEN; la 1.6.6 solo trajo para fnOS un paquete basado en Docker, así que revisa la versión que elijas.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Nowen Note es un espacio autoalojado muy amplio con una vía clara hacia la IA local. Encaja con quien sabe mantener un servidor y quiere archivos Office junto a sus notas. Cambia primero el acceso por defecto y decide si aceptas versiones sin firmar.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[nowen.cn](https://nowen.cn/) — sitio oficial, leído el 25 de diciembre de 2026.',
          '[README (English)](https://github.com/cropflre/nowen-note/blob/main/README.en.md) — README con funciones e instalación, leído el 25 de diciembre de 2026.',
          '[AI setup tutorial](https://github.com/cropflre/nowen-note/blob/main/docs/tutorials/ai-setup.md) — documentación de proveedores de modelos, leído el 25 de diciembre de 2026.',
          '[Releases](https://github.com/cropflre/nowen-note/releases/latest) — lista de versiones con fechas, leído el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de SiYuan](/es/power-local-llm/siyuan-review) — Espacio de conocimiento por bloques para escritorio, web y móvil.',
          '[Reseña de Trilium Notes](/es/power-local-llm/trilium-notes-review) — Base de conocimiento jerárquica para escritorio o tu servidor.',
          '[Reseña de Blinko](/es/power-local-llm/blinko-review) — Notas rápidas autoalojadas con la IA apagada hasta que configures un proveedor.',
          '[Directorio de apps de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Análise do Nowen Note: troque a senha padrão primeiro',
    seoTitle: 'Análise do Nowen Note: troque a senha padrão antes',
    intro: 'O [Nowen Note](https://nowen.cn/) é um espaço de notas de código aberto e auto-hospedado com rich text, Markdown, arquivos do Office e um assistente de IA que pode usar um modelo local via Ollama ou LM Studio. Esta análise se baseia nas páginas e no repositório do projeto, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o Nowen Note.',
    metaDescription: 'O Nowen Note é um espaço de notas auto-hospedado com Ollama. Segundo o README, há login padrão e builds de desktop sem assinatura. O que conferir.',
    twitterDescription: 'O Nowen Note é um espaço de notas auto-hospedado com Ollama. Segundo o README, há login padrão e builds de desktop sem assinatura. O que conferir.',
    audience: 'Quem quer notas e documentos no próprio servidor ou NAS, com IA local opcional.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Análise do Nowen Note',
    targetKeywords: [
      'nowen note review',
      'Análise do Nowen Note',
      'Nowen Note Ollama',
      'Nowen Note IA local',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**O Nowen Note guarda as notas no seu servidor e responde sobre elas com um modelo local.** **Segundo o README do projeto, a instalação com Docker começa com admin / admin123, então troque primeiro; além disso, os builds de desktop não são assinados no Windows nem notarizados no macOS.**',
    quickAnswerTop: {
      pt: {
        question: 'O Nowen Note funciona com IA local?',
        answer: 'Sim, segundo o projeto: Ollama e LM Studio são suportados ao lado de serviços na nuvem.',
        bullets: [
          'Você roda o servidor de modelos e o configura no Nowen Note.',
          'A IA é opcional; as notas funcionam sem ela.',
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
        label: 'O que é o Nowen Note?',
        anchor: 'what-is',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Limitações',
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
            text: 'O Nowen Note é um espaço auto-hospedado para notas, documentos do Office, tarefas, mapas mentais e diário, com assistente de IA.',
          },
          {
            type: 'plain-terms',
            text: 'Você o executa no computador, servidor ou NAS, abre no navegador ou no app e pode deixar um modelo próprio responder sobre suas notas.',
          },
        ],
        items: [
          'Versão 1.6.6; última atualização do projeto em 19 de dezembro de 2026, portanto sem alerta de inatividade.',
          'IA local: Ollama e LM Studio suportados; provedores na nuvem são opcionais.',
          'Instalação: Docker Compose é o caminho recomendado; há downloads para desktop e Android.',
          'Licença e custo: GPL-3.0, auto-hospedagem gratuita.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Do que você precisa:** Docker com Compose v2 para o servidor, ou um build de desktop; para IA local, uma máquina que rode seu modelo no Ollama ou LM Studio.',
          '**Limites conhecidos:** a edição experimental no Cloudflare Workers não tem IA, e a 1.6.6 não trouxe pacote para iOS.',
          '**Cuidado com:** expor o servidor na internet; use HTTPS, troque a senha e faça backup.',
          '**Quando outra ferramenta serve melhor:** um app mais leve basta se você não precisa de Office nem de servidor (veja as alternativas).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'O que é o Nowen Note?',
        content: [
          '**O Nowen Note reúne notas em rich text e Markdown, arquivos Word, Excel e PowerPoint e mapas mentais em uma só árvore de conhecimento.** Há também tarefas, diário e controle financeiro e de bens.',
          'O copiloto de IA continua, lapida, traduz e resume com alterações revisáveis. Perguntas à base usam recuperação: o app busca em um índice local e envia ao modelo só os trechos relevantes. Um servidor MCP permite que clientes como Claude Code ou Cursor trabalhem com as notas dentro das permissões do token.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Rode o servidor com Docker ou instale um build de desktop ou Android pelo GitHub Releases.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Download',
            'Como obter': '`git clone` e `docker compose up -d` (porta 3001), ou a [versão mais recente](https://github.com/cropflre/nowen-note/releases/latest) com arquivos para Windows, macOS (12 ou mais novo), Linux AppImage/DEB e APK para Android',
          },
          {
            'Opção': 'Site',
            'Como obter': '[nowen.cn](https://nowen.cn/)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub: cropflre/nowen-note](https://github.com/cropflre/nowen-note)',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito, licença GPL-3.0',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': 'Sem página de privacidade própria do app; o README descreve o limite de dados da IA',
          },
        ],
        note: 'O autor oferece uma [demo](https://note.nowen.cn/) pública; não coloque dados reais nela. A versão HarmonyOS depende da análise da loja da Huawei.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**As notas ficam em um banco SQLite e os anexos na pasta de dados do servidor.** Com um provedor local como o Ollama, o README diz que perguntas e respostas podem ficar no seu equipamento ou servidor.',
          'Se você escolher um modelo ou embeddings online, o texto necessário vai para esse provedor. A única política de privacidade encontrada no repositório cobre a extensão Web Clipper, separada. O PromptQuorum não inspecionou o tráfego de rede.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limitações',
        items: [
          '**Chamadas de ferramentas do agente** exigem protocolo compatível com OpenAI, segundo o tutorial.',
          '**Voltar** o programa ou a imagem Docker não reverte o banco de dados; faça backup antes de atualizar.',
          '**Não coloque a pasta do banco** em NFS, SMB ou discos sincronizados; o README alerta para corrupção.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Licença',
          'Principal diferença',
        ],
        rows: [
          {
            App: '[SiYuan](/pt/power-local-llm/siyuan-review)',
            'Licença': 'AGPL-3.0',
            'Principal diferença': 'Espaço de conhecimento em blocos para desktop, web e celular.',
          },
          {
            App: '[Trilium Notes](/pt/power-local-llm/trilium-notes-review)',
            'Licença': 'AGPL-3.0',
            'Principal diferença': 'Base de conhecimento hierárquica para desktop ou seu servidor.',
          },
          {
            App: '[Blinko](/pt/power-local-llm/blinko-review)',
            'Licença': 'GPL-3.0',
            'Principal diferença': 'Notas rápidas auto-hospedadas, com a IA desligada até você configurar um provedor.',
          },
        ],
        note: 'Confira a licença e as plataformas na página de cada projeto; nenhum deles foi testado lado a lado.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Quais idiomas de interface existem?',
            a: 'A versão 1.6.6 acrescentou chinês tradicional, japonês e coreano; o README está em chinês e inglês.',
          },
          {
            q: 'Dá para importar de outros apps?',
            a: 'O README cita Markdown, Word, páginas web, Notion, SiYuan, Obsidian, Logseq e Xiaomi Notes.',
          },
          {
            q: 'Roda em NAS?',
            a: 'Sim, via Docker e pacotes para fnOS e UGREEN; na 1.6.6 só saiu para fnOS um pacote baseado em Docker, então confira a versão escolhida.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Nowen Note é um espaço auto-hospedado amplo, com um caminho claro para a IA local. Serve a quem sabe manter um servidor e quer arquivos do Office ao lado das notas. Troque primeiro o login padrão e decida se builds sem assinatura são aceitáveis para você.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[nowen.cn](https://nowen.cn/) — site oficial, lido em 25 de dezembro de 2026.',
          '[README (English)](https://github.com/cropflre/nowen-note/blob/main/README.en.md) — README com recursos e instalação, lido em 25 de dezembro de 2026.',
          '[AI setup tutorial](https://github.com/cropflre/nowen-note/blob/main/docs/tutorials/ai-setup.md) — documentação sobre provedores de modelos, lido em 25 de dezembro de 2026.',
          '[Releases](https://github.com/cropflre/nowen-note/releases/latest) — lista de versões com datas, lido em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do SiYuan](/pt/power-local-llm/siyuan-review) — Espaço de conhecimento em blocos para desktop, web e celular.',
          '[Análise do Trilium Notes](/pt/power-local-llm/trilium-notes-review) — Base de conhecimento hierárquica para desktop ou seu servidor.',
          '[Análise do Blinko](/pt/power-local-llm/blinko-review) — Notas rápidas auto-hospedadas, com a IA desligada até você configurar um provedor.',
          '[Diretório de apps de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Nowen Noteレビュー：まず初期パスワードを変更',
    seoTitle: 'Nowen Noteレビュー：まず初期パスワードを変更する',
    intro: '[Nowen Note](https://nowen.cn/)はリッチテキスト、Markdown、Officeファイルを扱えるオープンソースのセルフホスト型ノート環境で、AIアシスタントはOllamaやLM Studio経由のローカルモデルを利用できます。 本レビューは2026年12月25日に確認したプロジェクトの公式ページとリポジトリに基づきます。PromptQuorumはNowen Noteをインストールもテストもしていません。',
    metaDescription: 'Nowen NoteはOllamaを使えるセルフホスト型ノート環境です。READMEによると初期ログインがあり、デスクトップ版は未署名です。導入前の確認点をまとめました。',
    twitterDescription: 'Nowen NoteはOllamaを使えるセルフホスト型ノート環境です。READMEによると初期ログインがあり、デスクトップ版は未署名です。導入前の確認点をまとめました。',
    audience: '自分のサーバーやNASにノートと文書を置き、必要ならローカルAIも使いたい人向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nowen Noteレビュー',
    targetKeywords: [
      'nowen note review',
      'Nowen Noteレビュー',
      'Nowen Note Ollama',
      'Nowen Note ローカルAI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Nowen Noteはノートを自分のサーバーに保存し、ローカルモデルで内容に関する質問に答えられます。** **プロジェクトのREADMEによると、Docker版の初期ログインはadmin / admin123なので最初に変更してください。デスクトップ版はWindowsが未署名、macOSは公証されていません。**',
    quickAnswerTop: {
      ja: {
        question: 'Nowen NoteはローカルAIに対応していますか？',
        answer: 'プロジェクトによれば対応しています。クラウドサービスに加え、OllamaとLM Studioを選べます。',
        bullets: [
          'モデルサーバーは自分で用意し、Nowen Noteに設定します。',
          'AIは任意で、なくてもノートは使えます。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'Nowen Noteとは',
        anchor: 'what-is',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '知っておきたい制限',
        anchor: 'limits',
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
            text: 'Nowen Noteは、ノート、Office文書、タスク、マインドマップ、日記を扱うAIアシスタント付きのセルフホスト型ワークスペースです。',
          },
          {
            type: 'plain-terms',
            text: 'PC、サーバー、NASで動かしてブラウザやアプリから使い、手元のモデルにノートについて質問できます。',
          },
        ],
        items: [
          'バージョン1.6.6。プロジェクトの最終更新は2026年12月19日のため、更新停止の警告はありません。',
          'ローカルAI：OllamaとLM Studioに対応。クラウドは任意です。',
          '導入：Docker Composeが推奨。デスクトップ版とAndroid版もあります。',
          'ライセンスと料金：GPL-3.0で、セルフホストは無料です。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        items: [
          '**必要なもの：** サーバーにはDockerとCompose v2、またはデスクトップ版。ローカルAIにはOllamaかLM Studioでモデルを動かせるマシンが必要です。',
          '**既知の制限：** 実験的なCloudflare Workers版にはAIがありません。1.6.6ではiOS版パッケージは公開されていません。',
          '**注意点：** インターネットに公開するならHTTPSを使い、パスワードを変え、バックアップを取ってください。',
          '**他が向く場合：** Office編集もサーバーも不要なら、軽いノートアプリのほうが簡単です（下の代替ツール参照）。',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Nowen Noteとは',
        content: [
          '**Nowen Noteはリッチテキストとマークダウンのノート、Word・Excel・PowerPoint、マインドマップを一つの知識ツリーにまとめます。** タスク、日記、家計と資産の管理も備えます。',
          'AIコパイロットは続き・推敲・翻訳・要約を確認可能な変更として行います。ナレッジ質問は検索拡張で、ローカル索引から該当部分だけをモデルに送ります。MCPサーバーを使うとClaude CodeやCursorがトークンの権限内でノートを操作できます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Dockerでサーバーを動かすか、GitHub Releasesからデスクトップ版やAndroid版を導入します。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': 'ダウンロード',
            '入手先': '`git clone`と`docker compose up -d`（ポート3001）、または[最新版](https://github.com/cropflre/nowen-note/releases/latest)のWindows、macOS（12以降）、Linux（AppImage/DEB）、Android（APK）向けファイル',
          },
          {
            '項目': '公式サイト',
            '入手先': '[nowen.cn](https://nowen.cn/)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[GitHub: cropflre/nowen-note](https://github.com/cropflre/nowen-note)',
          },
          {
            '項目': '料金',
            '入手先': '無料、GPL-3.0ライセンス',
          },
          {
            '項目': 'プライバシー',
            '入手先': 'アプリ専用のプライバシーページはなく、AIのデータ範囲はREADMEに記載',
          },
        ],
        note: '作者が公開[デモ](https://note.nowen.cn/)を提供していますが、実データは入力しないでください。HarmonyOS版はHuaweiストアの審査次第です。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**ノートはSQLiteデータベースに、添付はサーバーのデータフォルダに保存されます。** READMEによれば、Ollamaのようなローカル環境では質問と回答の内容を自分の端末やサーバー内にとどめられます。',
          'オンラインのモデルや埋め込みを選ぶと、索引作成や回答に必要な文章がその提供元へ送られます。リポジトリで確認できたプライバシーポリシーは別のWeb Clipper拡張機能のものだけです。PromptQuorumは通信内容を調べていません。',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '知っておきたい制限',
        items: [
          '**AIエージェントのツール呼び出し**には、設定手順によればOpenAI互換プロトコルが必要です。',
          '**アプリやDockerイメージを戻しても**データベースは戻らないため、更新前にバックアップしてください。',
          '**データベースのフォルダ**をNFS、SMB、クラウド同期ドライブに置かないでください。READMEは破損の恐れを警告しています。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          'ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[SiYuan](/ja/power-local-llm/siyuan-review)',
            'ライセンス': 'AGPL-3.0',
            '主な違い': 'デスクトップ、Web、モバイル対応のブロック型ナレッジ環境。',
          },
          {
            'アプリ': '[Trilium Notes](/ja/power-local-llm/trilium-notes-review)',
            'ライセンス': 'AGPL-3.0',
            '主な違い': 'デスクトップや自前サーバーで使う階層型ナレッジベース。',
          },
          {
            'アプリ': '[Blinko](/ja/power-local-llm/blinko-review)',
            'ライセンス': 'GPL-3.0',
            '主な違い': '設定するまでAIがオフのセルフホスト型クイックメモ。',
          },
        ],
        note: 'ライセンスと対応OSは各プロジェクトのページで確認してください。並べて比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '画面の言語は日本語に対応していますか？',
            a: '1.6.6で繁体字中国語、日本語、韓国語が追加されました。READMEは中国語と英語です。',
          },
          {
            q: '他のアプリから取り込めますか？',
            a: 'READMEはMarkdown、Word、Webページ、Notion、SiYuan、Obsidian、Logseq、Xiaomiノートを挙げています。',
          },
          {
            q: 'NASで動きますか？',
            a: 'DockerのほかfnOSとUGREEN向けパッケージがあります。1.6.6のfnOS向けはDocker版のみなので、使う版を確認してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Nowen Noteは幅広い機能を持つセルフホスト環境で、ローカルAIへの道筋がはっきりしています。サーバー運用に慣れ、ノートの横にOfficeファイルを置きたい人に向きます。まず初期ログインを変え、未署名のデスクトップ版を許容するか判断してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[nowen.cn](https://nowen.cn/) — 公式サイト, 2026年12月25日確認.',
          '[README (English)](https://github.com/cropflre/nowen-note/blob/main/README.en.md) — 機能とインストール方法を記載したREADME, 2026年12月25日確認.',
          '[AI setup tutorial](https://github.com/cropflre/nowen-note/blob/main/docs/tutorials/ai-setup.md) — モデルプロバイダーのドキュメント, 2026年12月25日確認.',
          '[Releases](https://github.com/cropflre/nowen-note/releases/latest) — バージョンと日付を示すリリース一覧, 2026年12月25日確認.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[SiYuanレビュー](/ja/power-local-llm/siyuan-review) — デスクトップ、Web、モバイル対応のブロック型ナレッジ環境。',
          '[Trilium Notesレビュー](/ja/power-local-llm/trilium-notes-review) — デスクトップや自前サーバーで使う階層型ナレッジベース。',
          '[Blinkoレビュー](/ja/power-local-llm/blinko-review) — 設定するまでAIがオフのセルフホスト型クイックメモ。',
          '[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの全カタログ.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Nowen Note 评测：安装后请先修改默认密码',
    seoTitle: 'Nowen Note 评测：安装后请先修改默认管理员密码',
    intro: '[Nowen Note](https://nowen.cn/) 是开源的自托管笔记工作台，支持富文本、Markdown 和 Office 文件，AI 助手可通过 Ollama 或 LM Studio 使用本地模型。 本文依据2026年12月25日查阅的项目官方页面和代码仓库撰写。PromptQuorum 没有安装或测试过 Nowen Note。',
    metaDescription: 'Nowen Note 是支持 Ollama 的自托管笔记工作台。据其 README，它带有默认账号密码，桌面安装包未签名。本文列出安装前需确认的事项、数据流向与限制。',
    twitterDescription: 'Nowen Note 是支持 Ollama 的自托管笔记工作台。据其 README，它带有默认账号密码，桌面安装包未签名。本文列出安装前需确认的事项、数据流向与限制。',
    audience: '想把笔记和文档放在自己服务器或 NAS 上、并可选用本地 AI 的人。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nowen Note 评测',
    targetKeywords: [
      'nowen note review',
      'Nowen Note 评测',
      'Nowen Note Ollama',
      'Nowen Note 本地 AI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Nowen Note 把笔记保存在你自己的服务器上，并可用本地模型回答相关问题。** **据项目 README，Docker 安装的默认登录是 admin / admin123，请先修改；另外桌面版在 Windows 上未签名、在 macOS 上未经公证。**',
    quickAnswerTop: {
      zh: {
        question: 'Nowen Note 能用本地 AI 吗？',
        answer: '按项目说明可以：除云服务外，还支持 Ollama 和 LM Studio。',
        bullets: [
          '模型服务由你自己运行，并在 Nowen Note 中配置。',
          'AI 是可选功能，不用也能记笔记。',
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
        label: 'Nowen Note 是什么？',
        anchor: 'what-is',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '需要了解的限制',
        anchor: 'limits',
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
            text: 'Nowen Note 是带 AI 助手的自托管工作台，管理笔记、Office 文档、任务、思维导图和日记。',
          },
          {
            type: 'plain-terms',
            text: '把它跑在电脑、服务器或 NAS 上，用浏览器或应用访问，可让本机模型回答关于笔记的问题。',
          },
        ],
        items: [
          '版本 1.6.6；项目最近更新于2026年12月19日，因此没有停更警告。',
          '本地 AI：支持 Ollama 和 LM Studio，云端提供方为可选。',
          '安装：推荐 Docker Compose，另有桌面和 Android 下载。',
          '许可与费用：GPL-3.0，自托管免费。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**需要什么：** 服务器端需要 Docker 与 Compose v2，或使用桌面版；本地 AI 需要能在 Ollama 或 LM Studio 中运行模型的机器。',
          '**已知限制：** 实验性的 Cloudflare Workers 版没有 AI；1.6.6 版没有发布 iOS 安装包。',
          '**需要留意：** 如暴露到公网，请启用 HTTPS、改密码并做好备份。',
          '**何时换别的工具：** 若不需要 Office 编辑和服务器，轻量笔记应用更省事（见下面的替代方案）。',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Nowen Note 是什么？',
        content: [
          '**Nowen Note 把富文本与 Markdown 笔记、Word、Excel、PowerPoint 文件和思维导图放进同一棵知识树。** 另有任务、日记以及记账和资产管理。',
          'AI 副驾可续写、润色、翻译和总结，修改可审阅。知识库提问采用检索增强：应用在本地索引中查找，只把匹配片段发给模型。MCP 服务器让 Claude Code 或 Cursor 等客户端在令牌权限内操作笔记。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**用 Docker 运行服务端，或从 GitHub Releases 安装桌面版或 Android 版。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': '下载',
            '获取方法': '`git clone` 后执行 `docker compose up -d`（端口 3001），或下载[最新版本](https://github.com/cropflre/nowen-note/releases/latest)的 Windows、macOS（12 及以上）、Linux AppImage/DEB 和 Android APK',
          },
          {
            '项目': '官网',
            '获取方法': '[nowen.cn](https://nowen.cn/)',
          },
          {
            '项目': '源代码',
            '获取方法': '[GitHub: cropflre/nowen-note](https://github.com/cropflre/nowen-note)',
          },
          {
            '项目': '价格',
            '获取方法': '免费，GPL-3.0 许可证',
          },
          {
            '项目': '隐私',
            '获取方法': '应用没有单独的隐私页面；README 说明了 AI 的数据边界',
          },
        ],
        note: '作者提供公开[演示站](https://note.nowen.cn/)，请勿录入真实数据。鸿蒙版以华为应用市场审核上架为准。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**笔记存放在 SQLite 数据库中，附件存放在服务器的数据目录。** README 称使用 Ollama 等本地服务时，问答内容可留在你自己的设备或服务器上。',
          '若选用在线模型或在线向量服务，建立索引或回答所需文本会发送给该提供方。仓库中找到的唯一隐私政策针对单独的网页剪藏扩展。PromptQuorum 没有检查过网络流量。',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '需要了解的限制',
        items: [
          '**AI 智能体的工具调用**按配置教程需要 OpenAI 兼容协议。',
          '**回滚程序或 Docker 镜像**不会回滚数据库，升级前请备份。',
          '**不要把数据库目录**放在 NFS、SMB 或网盘同步目录上，README 提示可能损坏数据。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '许可证',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[SiYuan](/zh/power-local-llm/siyuan-review)',
            '许可证': 'AGPL-3.0',
            '主要区别': '支持桌面、网页和移动端的块级知识工作台。',
          },
          {
            '应用': '[Trilium Notes](/zh/power-local-llm/trilium-notes-review)',
            '许可证': 'AGPL-3.0',
            '主要区别': '可在桌面或自有服务器上使用的层级式知识库。',
          },
          {
            '应用': '[Blinko](/zh/power-local-llm/blinko-review)',
            '许可证': 'GPL-3.0',
            '主要区别': '配置提供方之前 AI 默认关闭的自托管速记工具。',
          },
        ],
        note: '请在各项目页面核对许可证和平台；我们没有对它们做并排测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '界面支持哪些语言？',
            a: '1.6.6 版新增繁体中文、日语和韩语；README 提供中文和英文版本。',
          },
          {
            q: '能从其他笔记应用导入吗？',
            a: 'README 列出 Markdown、Word、网页以及 Notion、思源、Obsidian、Logseq、小米笔记的导入。',
          },
          {
            q: '能装在 NAS 上吗？',
            a: '可以，支持 Docker 以及飞牛和绿联的安装包；1.6.6 版飞牛只提供 Docker 版安装包，请核对所选版本。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Nowen Note 功能面很广，本地 AI 的接入路径清楚，适合会维护服务器、又想让 Office 文件和笔记放在一起的用户。先改默认账号密码，再决定是否接受未签名的桌面安装包。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[nowen.cn](https://nowen.cn/) — 官方网站, 2026年12月25日查阅.',
          '[README (English)](https://github.com/cropflre/nowen-note/blob/main/README.en.md) — 包含功能和安装方式的 README, 2026年12月25日查阅.',
          '[AI setup tutorial](https://github.com/cropflre/nowen-note/blob/main/docs/tutorials/ai-setup.md) — 模型提供方文档, 2026年12月25日查阅.',
          '[Releases](https://github.com/cropflre/nowen-note/releases/latest) — 含版本号和日期的发布列表, 2026年12月25日查阅.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[SiYuan 评测](/zh/power-local-llm/siyuan-review) — 支持桌面、网页和移动端的块级知识工作台。',
          '[Trilium Notes 评测](/zh/power-local-llm/trilium-notes-review) — 可在桌面或自有服务器上使用的层级式知识库。',
          '[Blinko 评测](/zh/power-local-llm/blinko-review) — 配置提供方之前 AI 默认关闭的自托管速记工具。',
          '[本地 AI 应用目录](/zh/directory) — 完整的本地 AI 工具目录.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'مراجعة Nowen Note: غيّر كلمة المرور الافتراضية أولًا',
    seoTitle: 'مراجعة Nowen Note: غيّر كلمة المرور الافتراضية أولًا',
    intro: '[Nowen Note](https://nowen.cn/) مساحة ملاحظات مفتوحة المصدر تستضيفها بنفسك، تدعم النص المنسق وMarkdown وملفات Office، ومساعد ذكاء اصطناعي يمكنه استخدام نموذج محلي عبر Ollama أو LM Studio. تستند هذه المراجعة إلى صفحات المشروع ومستودع شيفرته كما قُرئت في 25 ديسمبر 2026. لم يقم PromptQuorum بتثبيت Nowen Note أو اختباره.',
    metaDescription: 'Nowen Note مساحة ملاحظات تستضيفها بنفسك مع Ollama. وفق README فيها حساب افتراضي وتطبيقات سطح مكتب غير موقّعة. ما يجب فحصه قبل التثبيت.',
    twitterDescription: 'Nowen Note مساحة ملاحظات تستضيفها بنفسك مع Ollama. وفق README فيها حساب افتراضي وتطبيقات سطح مكتب غير موقّعة. ما يجب فحصه قبل التثبيت.',
    audience: 'من يريد ملاحظاته ومستنداته على خادمه أو NAS مع ذكاء اصطناعي محلي اختياري.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Nowen Note',
    targetKeywords: [
      'nowen note review',
      'مراجعة Nowen Note',
      'Nowen Note Ollama',
      'Nowen Note الذكاء الاصطناعي المحلي',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**يحفظ Nowen Note الملاحظات على خادمك ويمكنه الإجابة عن أسئلتها بنموذج محلي.** **وفق ملف README للمشروع، يبدأ تثبيت Docker بالحساب admin / admin123 فغيّره أولًا، كما أن تطبيقات سطح المكتب غير موقّعة على Windows وغير موثّقة لدى Apple على macOS.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Nowen Note مع الذكاء الاصطناعي المحلي؟',
        answer: 'نعم بحسب المشروع: يدعم Ollama وLM Studio إلى جانب الخدمات السحابية.',
        bullets: [
          'تشغّل خادم النماذج بنفسك وتضبطه في Nowen Note.',
          'الذكاء الاصطناعي اختياري، والملاحظات تعمل من دونه.',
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
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Nowen Note؟',
        anchor: 'what-is',
      },
      {
        label: 'الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'قيود ينبغي معرفتها',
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
        label: 'قراءة ذات صلة',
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
            text: 'Nowen Note مساحة مستضافة ذاتيًا للملاحظات ومستندات Office والمهام والخرائط الذهنية واليوميات مع مساعد ذكاء اصطناعي.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّله على حاسوبك أو خادمك أو NAS، وتفتحه من المتصفح أو التطبيق، ويمكن لنموذج على عتادك أن يجيب عن ملاحظاتك.',
          },
        ],
        items: [
          'الإصدار 1.6.6؛ آخر تحديث للمشروع في 19 ديسمبر 2026، لذا لا ينطبق تحذير التوقف.',
          'الذكاء المحلي: يدعم Ollama وLM Studio، والمزوّدون السحابيون اختياريون.',
          'التثبيت: Docker Compose هو المسار الموصى به، وتتوفر تنزيلات لسطح المكتب وAndroid.',
          'الرخصة والتكلفة: GPL-3.0 والاستضافة الذاتية مجانية.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**ما تحتاجه:** Docker مع Compose v2 للخادم أو تطبيق سطح المكتب؛ وللذكاء المحلي جهاز يشغّل نموذجك في Ollama أو LM Studio.',
          '**قيود معروفة:** نسخة Cloudflare Workers التجريبية بلا ذكاء اصطناعي، ولم تُنشر حزمة iOS مع 1.6.6.',
          '**انتبه إلى:** إتاحة الخادم على الإنترنت؛ استخدم HTTPS وغيّر كلمة المرور وخذ نسخة احتياطية.',
          '**متى تناسبك أداة أخرى:** يكفي تطبيق ملاحظات أخف إن لم تحتج تحرير Office ولا خادمًا (انظر البدائل).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'ما هو Nowen Note؟',
        content: [
          '**يجمع Nowen Note ملاحظات النص المنسق وMarkdown وملفات Word وExcel وPowerPoint والخرائط الذهنية في شجرة معرفة واحدة.** ومعها المهام واليوميات ومتابعة المال والأصول.',
          'يكمل مساعد الذكاء الاصطناعي النص ويصقله ويترجمه ويلخصه بتعديلات قابلة للمراجعة. تعتمد أسئلة قاعدة المعرفة على الاسترجاع: يبحث التطبيق في فهرس محلي ولا يرسل إلى النموذج إلا المقاطع المطابقة. ويتيح خادم MCP لعملاء مثل Claude Code وCursor العمل على الملاحظات ضمن صلاحيات الرمز.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**شغّل الخادم عبر Docker أو ثبّت نسخة سطح المكتب أو Android من GitHub Releases.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'التنزيل',
            'طريقة الحصول': '`git clone` ثم `docker compose up -d` (المنفذ 3001)، أو [أحدث إصدار](https://github.com/cropflre/nowen-note/releases/latest) بملفات Windows وmacOS (12 فأحدث) وLinux AppImage/DEB وملف APK لنظام Android',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول': '[nowen.cn](https://nowen.cn/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub: cropflre/nowen-note](https://github.com/cropflre/nowen-note)',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'مجاني، رخصة GPL-3.0',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': 'لا صفحة خصوصية مستقلة للتطبيق؛ يشرح README حدود بيانات الذكاء الاصطناعي',
          },
        ],
        note: 'يقدّم المطوّر [نسخة تجريبية](https://note.nowen.cn/) عامة؛ لا تُدخل فيها بيانات حقيقية. تتوقف نسخة HarmonyOS على مراجعة متجر Huawei.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**تُحفظ الملاحظات في قاعدة SQLite والمرفقات في مجلد بيانات الخادم.** ويقول README إنه مع مزوّد محلي مثل Ollama يمكن أن يبقى محتوى السؤال والجواب على جهازك أو خادمك.',
          'إن اخترت نموذجًا أو تضمينات عبر الإنترنت فالنص اللازم للفهرسة أو الإجابة يذهب إلى ذلك المزوّد. سياسة الخصوصية الوحيدة التي وُجدت في المستودع تخص إضافة Web Clipper المنفصلة. لم يفحص PromptQuorum حركة الشبكة.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'قيود ينبغي معرفتها',
        items: [
          '**استدعاء الأدوات من الوكيل** يتطلب بروتوكولًا متوافقًا مع OpenAI وفق دليل الإعداد.',
          '**التراجع** عن البرنامج أو صورة Docker لا يعيد قاعدة البيانات، فخذ نسخة قبل الترقية.',
          '**لا تضع مجلد القاعدة** على NFS أو SMB أو أقراص المزامنة السحابية؛ يحذّر README من تلفها.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'الرخصة',
          'الفرق الأساسي',
        ],
        rows: [
          {
            'التطبيق': '[SiYuan](/ar/power-local-llm/siyuan-review)',
            'الرخصة': 'AGPL-3.0',
            'الفرق الأساسي': 'مساحة معرفة قائمة على الكتل لسطح المكتب والويب والجوال.',
          },
          {
            'التطبيق': '[Trilium Notes](/ar/power-local-llm/trilium-notes-review)',
            'الرخصة': 'AGPL-3.0',
            'الفرق الأساسي': 'قاعدة معرفة هرمية على سطح المكتب أو خادمك.',
          },
          {
            'التطبيق': '[Blinko](/ar/power-local-llm/blinko-review)',
            'الرخصة': 'GPL-3.0',
            'الفرق الأساسي': 'ملاحظات سريعة مستضافة ذاتيًا يبقى فيها الذكاء الاصطناعي مغلقًا حتى تضبط مزوّدًا.',
          },
        ],
        note: 'تحقّق من الرخصة والمنصات في صفحة كل مشروع؛ لم تُختبر هذه الأدوات جنبًا إلى جنب.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'ما لغات الواجهة؟',
            a: 'أضاف الإصدار 1.6.6 الصينية التقليدية واليابانية والكورية، ويتوفر README بالصينية والإنجليزية.',
          },
          {
            q: 'هل يستورد من تطبيقات أخرى؟',
            a: 'يذكر README الاستيراد من Markdown وWord وصفحات الويب وNotion وSiYuan وObsidian وLogseq وملاحظات Xiaomi.',
          },
          {
            q: 'هل يعمل على NAS؟',
            a: 'نعم عبر Docker وحزم لـ fnOS وUGREEN؛ ولم يصدر مع 1.6.6 لـ fnOS سوى حزمة قائمة على Docker، فتحقّق من الإصدار الذي تختاره.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Nowen Note مساحة واسعة مستضافة ذاتيًا بطريق واضح إلى الذكاء المحلي. يناسب من يجيد إدارة خادم ويريد ملفات Office بجانب ملاحظاته. غيّر الحساب الافتراضي أولًا، ثم قرّر إن كنت تقبل تطبيقات غير موقّعة.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[nowen.cn](https://nowen.cn/) — الموقع الرسمي, قُرئت في 25 ديسمبر 2026.',
          '[README (English)](https://github.com/cropflre/nowen-note/blob/main/README.en.md) — ملف README للميزات وطرق التثبيت, قُرئت في 25 ديسمبر 2026.',
          '[AI setup tutorial](https://github.com/cropflre/nowen-note/blob/main/docs/tutorials/ai-setup.md) — توثيق مزوّدي النماذج, قُرئت في 25 ديسمبر 2026.',
          '[Releases](https://github.com/cropflre/nowen-note/releases/latest) — قائمة الإصدارات بأرقامها وتواريخها, قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[مراجعة SiYuan](/ar/power-local-llm/siyuan-review) — مساحة معرفة قائمة على الكتل لسطح المكتب والويب والجوال.',
          '[مراجعة Trilium Notes](/ar/power-local-llm/trilium-notes-review) — قاعدة معرفة هرمية على سطح المكتب أو خادمك.',
          '[مراجعة Blinko](/ar/power-local-llm/blinko-review) — ملاحظات سريعة مستضافة ذاتيًا يبقى فيها الذكاء الاصطناعي مغلقًا حتى تضبط مزوّدًا.',
          '[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Nowen Note 리뷰: 기본 비밀번호부터 바꾸십시오',
    seoTitle: 'Nowen Note 리뷰: 설치 후 기본 비밀번호부터 바꾸세요',
    intro: '[Nowen Note](https://nowen.cn/)는 리치 텍스트, Markdown, Office 파일을 다루는 오픈소스 셀프 호스팅 노트 공간이며, AI 도우미는 Ollama나 LM Studio를 통해 로컬 모델을 쓸 수 있습니다. 이 리뷰는 2026년 12월 25일에 확인한 프로젝트 공식 페이지와 코드 저장소를 바탕으로 합니다. PromptQuorum은 Nowen Note를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Nowen Note는 Ollama를 지원하는 셀프 호스팅 노트 공간입니다. README에 따르면 기본 로그인이 있고 데스크톱 빌드는 서명이 없습니다. 설치 전 확인 사항을 정리했습니다.',
    twitterDescription: 'Nowen Note는 Ollama를 지원하는 셀프 호스팅 노트 공간입니다. README에 따르면 기본 로그인이 있고 데스크톱 빌드는 서명이 없습니다. 설치 전 확인 사항을 정리했습니다.',
    audience: '자신의 서버나 NAS에 노트와 문서를 두고 필요하면 로컬 AI도 쓰려는 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Nowen Note 리뷰',
    targetKeywords: [
      'nowen note review',
      'Nowen Note 리뷰',
      'Nowen Note Ollama',
      'Nowen Note 로컬 AI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Nowen Note는 노트를 자신의 서버에 저장하고 로컬 모델로 관련 질문에 답할 수 있습니다.** **프로젝트 README에 따르면 Docker 설치의 기본 로그인은 admin / admin123이므로 먼저 바꾸십시오. 데스크톱 빌드는 Windows에서 서명이 없고 macOS에서 공증되지 않았습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Nowen Note는 로컬 AI를 지원합니까?',
        answer: '프로젝트 설명에 따르면 지원합니다. 클라우드 서비스와 함께 Ollama와 LM Studio를 선택할 수 있습니다.',
        bullets: [
          '모델 서버는 직접 운영하고 Nowen Note에 설정합니다.',
          'AI는 선택 기능이며 없어도 노트를 쓸 수 있습니다.',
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
        label: 'Nowen Note란?',
        anchor: 'what-is',
      },
      {
        label: '다운로드 및 설치',
        anchor: 'get-it',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '알아 둘 제한 사항',
        anchor: 'limits',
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
            text: 'Nowen Note는 노트, Office 문서, 할 일, 마인드맵, 일기를 AI 도우미와 함께 관리하는 셀프 호스팅 작업 공간입니다.',
          },
          {
            type: 'plain-terms',
            text: 'PC, 서버, NAS에서 실행해 브라우저나 앱으로 열고, 자신의 모델에게 노트에 대해 물을 수 있습니다.',
          },
        ],
        items: [
          '버전 1.6.6. 프로젝트의 마지막 업데이트는 2026년 12월 19일이므로 업데이트 중단 경고는 없습니다.',
          '로컬 AI: Ollama와 LM Studio를 지원하며 클라우드 제공자는 선택입니다.',
          '설치: Docker Compose가 권장되며 데스크톱과 Android 다운로드도 있습니다.',
          '라이선스와 비용: GPL-3.0, 셀프 호스팅은 무료입니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**필요한 것:** 서버에는 Docker와 Compose v2, 또는 데스크톱 빌드. 로컬 AI에는 Ollama나 LM Studio에서 모델을 돌릴 수 있는 장비가 필요합니다.',
          '**알려진 제한:** 실험적인 Cloudflare Workers 버전에는 AI가 없고, 1.6.6에는 iOS 패키지가 공개되지 않았습니다.',
          '**주의할 점:** 인터넷에 공개한다면 HTTPS를 쓰고 비밀번호를 바꾸고 백업하십시오.',
          '**다른 도구가 나은 경우:** Office 편집과 서버가 필요 없다면 가벼운 노트 앱이 더 간단합니다(아래 대안 참조).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Nowen Note란?',
        content: [
          '**Nowen Note는 리치 텍스트와 Markdown 노트, Word·Excel·PowerPoint 파일, 마인드맵을 하나의 지식 트리에 담습니다.** 할 일, 일기, 가계부와 자산 관리도 있습니다.',
          'AI 코파일럿은 이어 쓰기, 다듬기, 번역, 요약을 검토 가능한 수정으로 제공합니다. 지식 베이스 질문은 검색 증강 방식으로, 로컬 색인에서 찾은 관련 조각만 모델에 보냅니다. MCP 서버를 쓰면 Claude Code나 Cursor 같은 클라이언트가 토큰 권한 안에서 노트를 다룹니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드 및 설치',
        content: [
          '**Docker로 서버를 실행하거나 GitHub Releases에서 데스크톱 또는 Android 빌드를 설치하십시오.**',
        ],
        columns: [
          '항목',
          '얻는 방법',
        ],
        rows: [
          {
            '항목': '다운로드',
            '얻는 방법': '`git clone` 후 `docker compose up -d`(포트 3001), 또는 [최신 릴리스](https://github.com/cropflre/nowen-note/releases/latest)의 Windows, macOS(12 이상), Linux AppImage/DEB, Android APK 파일',
          },
          {
            '항목': '공식 웹사이트',
            '얻는 방법': '[nowen.cn](https://nowen.cn/)',
          },
          {
            '항목': '소스 코드',
            '얻는 방법': '[GitHub: cropflre/nowen-note](https://github.com/cropflre/nowen-note)',
          },
          {
            '항목': '가격',
            '얻는 방법': '무료, GPL-3.0 라이선스',
          },
          {
            '항목': '개인정보',
            '얻는 방법': '앱 전용 개인정보 페이지는 없으며 AI 데이터 경계는 README에 설명되어 있습니다',
          },
        ],
        note: '제작자가 공개 [데모](https://note.nowen.cn/)를 제공하지만 실제 데이터는 넣지 마십시오. HarmonyOS 버전은 Huawei 스토어 심사에 따릅니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**노트는 SQLite 데이터베이스에, 첨부 파일은 서버의 데이터 폴더에 저장됩니다.** README에 따르면 Ollama 같은 로컬 제공자를 쓰면 질문과 답변 내용이 자신의 기기나 서버에 남을 수 있습니다.',
          '온라인 모델이나 온라인 임베딩을 선택하면 색인이나 답변에 필요한 텍스트가 해당 제공자에게 전송됩니다. 저장소에서 확인한 개인정보 처리방침은 별도의 Web Clipper 확장에 관한 것뿐입니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '알아 둘 제한 사항',
        items: [
          '**AI 에이전트의 도구 호출**에는 설정 안내에 따라 OpenAI 호환 프로토콜이 필요합니다.',
          '**프로그램이나 Docker 이미지를 되돌려도** 데이터베이스는 되돌아가지 않으므로 업그레이드 전에 백업하십시오.',
          '**데이터베이스 폴더**를 NFS, SMB, 클라우드 동기화 드라이브에 두지 마십시오. README는 손상 위험을 경고합니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 제품과 대안',
        columns: [
          '앱',
          '라이선스',
          '주요 차이점',
        ],
        rows: [
          {
            '앱': '[SiYuan](/ko/power-local-llm/siyuan-review)',
            '라이선스': 'AGPL-3.0',
            '주요 차이점': '데스크톱, 웹, 모바일을 지원하는 블록형 지식 작업 공간.',
          },
          {
            '앱': '[Trilium Notes](/ko/power-local-llm/trilium-notes-review)',
            '라이선스': 'AGPL-3.0',
            '주요 차이점': '데스크톱이나 자체 서버에서 쓰는 계층형 지식 베이스.',
          },
          {
            '앱': '[Blinko](/ko/power-local-llm/blinko-review)',
            '라이선스': 'GPL-3.0',
            '주요 차이점': '제공자를 설정하기 전까지 AI가 꺼져 있는 셀프 호스팅 빠른 메모.',
          },
        ],
        note: '라이선스와 지원 플랫폼은 각 프로젝트 페이지에서 확인하세요. 나란히 비교 테스트한 것은 아닙니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '한국어 화면을 지원합니까?',
            a: '1.6.6 버전에서 번체 중국어, 일본어, 한국어가 추가되었습니다. README는 중국어와 영어로 제공됩니다.',
          },
          {
            q: '다른 노트 앱에서 가져올 수 있습니까?',
            a: 'README는 Markdown, Word, 웹 페이지와 Notion, SiYuan, Obsidian, Logseq, Xiaomi 노트 가져오기를 안내합니다.',
          },
          {
            q: 'NAS에서 실행됩니까?',
            a: 'Docker와 fnOS, UGREEN용 패키지를 안내합니다. 1.6.6의 fnOS용은 Docker 기반 패키지뿐이므로 선택한 버전을 확인하십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Nowen Note는 범위가 넓은 셀프 호스팅 작업 공간이며 로컬 AI로 가는 길이 분명합니다. 서버를 운영할 수 있고 노트 옆에 Office 파일을 두려는 분에게 맞습니다. 먼저 기본 로그인을 바꾸고, 서명 없는 데스크톱 빌드를 받아들일지 판단하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[nowen.cn](https://nowen.cn/) — 공식 웹사이트, 2026년 12월 25일 확인.',
          '[README (English)](https://github.com/cropflre/nowen-note/blob/main/README.en.md) — 기능과 설치 방법이 담긴 README, 2026년 12월 25일 확인.',
          '[AI setup tutorial](https://github.com/cropflre/nowen-note/blob/main/docs/tutorials/ai-setup.md) — 모델 제공자 문서, 2026년 12월 25일 확인.',
          '[Releases](https://github.com/cropflre/nowen-note/releases/latest) — 버전과 날짜가 있는 릴리스 목록, 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[SiYuan 리뷰](/ko/power-local-llm/siyuan-review) — 데스크톱, 웹, 모바일을 지원하는 블록형 지식 작업 공간.',
          '[Trilium Notes 리뷰](/ko/power-local-llm/trilium-notes-review) — 데스크톱이나 자체 서버에서 쓰는 계층형 지식 베이스.',
          '[Blinko 리뷰](/ko/power-local-llm/blinko-review) — 제공자를 설정하기 전까지 AI가 꺼져 있는 셀프 호스팅 빠른 메모.',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
