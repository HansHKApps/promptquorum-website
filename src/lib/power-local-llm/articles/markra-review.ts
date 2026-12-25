// Markra Review (WYSIWYG Markdown editor with AI, Ollama support)
// Slug: markra-review
// Sources read 2026-12-25 (no hands-on testing): https://markra.app, https://github.com/markrahq/markra#readme, https://github.com/markrahq/markra/blob/main/docs/privacy.md, https://github.com/markrahq/markra/releases/latest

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
    originalSource: 'https://markra.app',
    nugget: {
      angle: 'usage statistics are on by default',
      fact: 'Markra desktop release builds share usage statistics with analytics.trackdock.dev by default, starting with the first launch; the switch is under Settings, General, Privacy.',
      sourceUrl: 'https://github.com/markrahq/markra/blob/main/docs/privacy.md',
      readDate: '2026-12-25',
    },
    title: 'Markra Review: Usage Statistics Are On by Default',
    seoTitle: 'Markra Review: Turn Off Usage Stats Before You Write',
    intro: '[Markra](https://markra.app) is a free, open-source Markdown editor with built-in AI editing for macOS, Windows and Linux, which can use a local Ollama model or a cloud provider. This review is based on the project’s own pages and code repository, read on 25 December 2026. PromptQuorum has not installed or tested Markra.',
    metaDescription: 'Markra is a free Markdown editor that works with Ollama. Per its privacy document, desktop builds share usage statistics until you switch that off.',
    twitterDescription: 'Markra is a free Markdown editor that works with Ollama. Per its privacy document, desktop builds share usage statistics until you switch that off.',
    audience: 'Writers who want a Markdown editor with AI that can run on a local model and want to know what the app sends out.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Markra Review',
    targetKeywords: [
      'markra review',
      'markra ollama',
      'markra local ai',
      'markra markdown editor',
      'markdown editor with local ai',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Markra edits plain Markdown files on your disk and can run its AI features through Ollama.** **According to the project’s privacy document, the desktop app also sends usage statistics by default from the first launch; switch it off under Settings → General → Privacy → Share usage statistics.**',
    quickAnswerTop: {
      en: {
        question: 'Can Markra be used with local AI only?',
        answer: 'Yes, by its documentation: AI requests go only to the provider you configure, and Ollama is one of the built-in providers.',
        bullets: [
          'You install and run Ollama and its models yourself; Markra does not ship a model.',
          'Editing local files works without an account.',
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
        label: 'What Is Markra?',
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
            text: 'Markra is a WYSIWYG and source-mode Markdown editor that can polish, rewrite and continue text with a model you choose.',
          },
          {
            type: 'plain-terms',
            text: 'You write in normal Markdown files, and every AI change is shown as a preview that you accept or reject.',
          },
        ],
        items: [
          'Version 2.14.15; last upstream update 25 December 2026, so no stale-project warning applies.',
          'AI: built-in providers include Ollama, several cloud services and OpenAI-compatible endpoints.',
          'Analytics: on by default in desktop release builds; the web editor does not include it.',
          'License and cost: AGPL-3.0, free to use.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install',
        items: [
          '**What you need:** a desktop system, or the web editor; for local AI also a running Ollama with a model your machine can handle.',
          '**Known limits:** the web editor has no spellcheck, and cloud or local providers must allow browser requests (CORS).',
          '**Be careful with:** provider API keys, which are stored in local settings; the project does not claim they are separately encrypted.',
          '**When another tool fits better:** pick a notes app with a vault and search if you need more than a writing editor (see the alternatives below).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'What Is Markra?',
        content: [
          '**Markra is a local-first Markdown editor with AI actions inside the document and in a side panel.** It offers inline commands such as polish, rewrite, continue, summarize and translate, and shows each edit before it is applied.',
          'The side-panel agent reads layered `AGENTS.md` files and repo Agent Skills, and supports the Agent Client Protocol for compatible local agents. Folders, tabs, outline, workspace search, export to HTML or PDF and optional WebDAV sync round it off.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Download a desktop installer from GitHub Releases, or open the web editor in a browser.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Download',
            'How to get it': '[Latest release](https://github.com/markrahq/markra/releases/latest): macOS DMG (Apple Silicon and Intel), Windows installer or portable, Linux AppImage, DEB, RPM or Arch package; macOS also via Homebrew; [web editor](https://editor.markra.app/)',
          },
          {
            Option: 'Website',
            'How to get it': '[markra.app](https://markra.app)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub: markrahq/markra](https://github.com/markrahq/markra)',
          },
          {
            Option: 'Price',
            'How to get it': 'Free, AGPL-3.0 license',
          },
          {
            Option: 'Privacy',
            'How to get it': '[Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md) in the repository',
          },
        ],
        note: 'No iOS or Android build is listed. Desktop PDF export needs Chromium, Chrome or Edge.',
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**According to the project\'s privacy document, Markdown files stay as ordinary files, and AI, web search, image upload, backup and sync run only when you configure or trigger them.** An AI request can include the selected text or document context, chat history, applicable `AGENTS.md` instructions and tool results.',
          'The statistics go to analytics.trackdock.dev and, the document says, exclude file names, document contents, prompts, replies, model names and credentials. They do carry a random installation ID, timestamps and the app version, and the service can see your IP address. The analytics integration and its switch arrived in version 2.14.15. PromptQuorum has not inspected the network traffic.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limits to Know',
        items: [
          '**Cloud providers change the picture.** With a hosted model the text sent for an edit leaves your computer under that provider\'s policy.',
          '**Sensitive settings backups** are stored unencrypted if you choose to include keys in them.',
          '**Web search** is optional and sends queries to the search provider you pick.',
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
            App: '[SoloMD](/power-local-llm/solomd-review)',
            License: 'MIT',
            'Key difference': 'Markdown notes app with chat over a vault and local-model detection.',
          },
          {
            App: '[Tolaria](/power-local-llm/tolaria-review)',
            License: 'AGPL-3.0',
            'Key difference': 'Desktop notes vault that connects coding agents and local model providers.',
          },
          {
            App: '[Trilium Notes](/power-local-llm/trilium-notes-review)',
            License: 'AGPL-3.0',
            'Key difference': 'Hierarchical knowledge base for desktop or your own server.',
          },
        ],
        note: 'Check each project’s current license and platforms on its own page; none of these was tested side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does turning statistics off delete what was already sent?',
            a: 'No. The privacy document says it stops new reports and removes the local ID and queue, but cannot retract requests already sent.',
          },
          {
            q: 'Do I need an account?',
            a: 'No account or Markra-hosted document storage is part of the product.',
          },
          {
            q: 'Can I keep Markra on a USB drive?',
            a: 'The desktop app accepts a custom user data directory, which the README documents for a Windows portable setup.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Markra suits writers who want a free Markdown editor with AI edits they approve one by one, and who can point it at Ollama. The catch to fix on day one is the statistics switch, which is on by default. It is a writing editor, not a note database, and the local model is your job to install.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[markra.app](https://markra.app) — official website, read 25 December 2026.',
          '[README](https://github.com/markrahq/markra#readme) — README with features and install options, read 25 December 2026.',
          '[Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md) — privacy and data-flow document, read 25 December 2026.',
          '[Releases](https://github.com/markrahq/markra/releases/latest) — release list with version and date, read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[SoloMD Review](/power-local-llm/solomd-review) — Markdown notes app with chat over a vault and local-model detection.',
          '[Tolaria Review](/power-local-llm/tolaria-review) — Desktop notes vault that connects coding agents and local model providers.',
          '[Trilium Notes Review](/power-local-llm/trilium-notes-review) — Hierarchical knowledge base for desktop or your own server.',
          '[Local AI App Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Markra Review: Usage Statistics Are On by Default',
      description: 'Markra is a free Markdown editor that works with Ollama. Per its privacy document, desktop builds share usage statistics until you switch that off.',
      url: 'https://www.promptquorum.com/power-local-llm/markra-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorRef(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Beginner',
      proficiencyLevel: 'Beginner',
      about: [
        {
          '@type': 'SoftwareApplication',
          name: 'Markra',
          url: 'https://markra.app',
          softwareVersion: '2.14.15',
          operatingSystem: 'Windows, macOS, Linux',
          license: 'AGPL-3.0',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/markra-review',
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
          name: 'Markra Review',
          item: 'https://www.promptquorum.com/power-local-llm/markra-review',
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
    title: 'Markra im Test: Nutzungsstatistik ist ab Werk aktiv',
    seoTitle: 'Markra im Test: Nutzungsstatistik vorab abschalten',
    intro: '[Markra](https://markra.app) ist ein kostenloser Open-Source-Markdown-Editor mit eingebauter KI-Bearbeitung für macOS, Windows und Linux, der ein lokales Ollama-Modell oder einen Cloud-Anbieter nutzen kann. Dieser Test stützt sich auf die Seiten und das Code-Repository des Projekts, gelesen am 25. Dezember 2026. PromptQuorum hat Markra nicht installiert oder getestet.',
    metaDescription: 'Markra ist ein kostenloser Markdown-Editor mit Ollama. Laut Datenschutzdokument teilt die Desktop-App Nutzungsdaten, bis Sie das abschalten.',
    twitterDescription: 'Markra ist ein kostenloser Markdown-Editor mit Ollama. Laut Datenschutzdokument teilt die Desktop-App Nutzungsdaten, bis Sie das abschalten.',
    audience: 'Schreibende, die einen Markdown-Editor mit KI auf lokalen Modellen suchen und wissen möchten, was die App versendet.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Markra im Test',
    targetKeywords: [
      'markra review',
      'Markra im Test',
      'Markra Ollama',
      'Markra lokale KI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Markra bearbeitet normale Markdown-Dateien auf Ihrer Festplatte und kann seine KI-Funktionen über Ollama ausführen.** **Laut Datenschutzdokument des Projekts sendet die Desktop-App aber ab dem ersten Start standardmäßig Nutzungsstatistiken; abschalten unter Settings → General → Privacy → Share usage statistics.**',
    quickAnswerTop: {
      de: {
        question: 'Lässt sich Markra ausschließlich mit lokaler KI nutzen?',
        answer: 'Laut Dokumentation ja: KI-Anfragen gehen nur an den Anbieter, den Sie einrichten, und Ollama ist einer der eingebauten Anbieter.',
        bullets: [
          'Ollama und die Modelle installieren Sie selbst; Markra liefert kein Modell mit.',
          'Lokale Dateien lassen sich ohne Konto bearbeiten.',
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
        label: 'Was ist Markra?',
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
            text: 'Markra ist ein Markdown-Editor mit WYSIWYG- und Quelltextmodus, der Texte mit einem Modell Ihrer Wahl überarbeiten, umschreiben und fortsetzen kann.',
          },
          {
            type: 'plain-terms',
            text: 'Sie schreiben in normalen Markdown-Dateien, und jede KI-Änderung erscheint zuerst als Vorschau, die Sie annehmen oder ablehnen.',
          },
        ],
        items: [
          'Version 2.14.15; letztes Update des Projekts am 25. Dezember 2026, daher keine Warnung wegen Inaktivität.',
          'KI: Zu den eingebauten Anbietern zählen Ollama, mehrere Cloud-Dienste und OpenAI-kompatible Endpunkte.',
          'Statistik: in den Desktop-Versionen ab Werk aktiv; der Web-Editor enthält sie nicht.',
          'Lizenz und Kosten: AGPL-3.0, kostenlos nutzbar.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation',
        items: [
          '**Voraussetzungen:** ein Desktop-System oder der Web-Editor; für lokale KI zusätzlich ein laufendes Ollama mit einem Modell, das Ihr Rechner bewältigt.',
          '**Bekannte Grenzen:** Der Web-Editor hat keine Rechtschreibprüfung, und Anbieter müssen Browser-Anfragen erlauben (CORS).',
          '**Vorsicht bei:** API-Schlüsseln, die in lokalen Einstellungen liegen; das Projekt sagt keine separate Verschlüsselung zu.',
          '**Wann ein anderes Tool besser passt:** Wenn Sie mehr als einen Schreibeditor brauchen, etwa einen Notiz-Tresor mit Suche (siehe Alternativen).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Was ist Markra?',
        content: [
          '**Markra ist ein lokal ausgerichteter Markdown-Editor mit KI-Aktionen im Dokument und in einer Seitenleiste.** Befehle wie Überarbeiten, Umschreiben, Fortsetzen, Zusammenfassen und Übersetzen zeigen jede Änderung vor dem Übernehmen.',
          'Der Agent in der Seitenleiste liest gestaffelte `AGENTS.md`-Dateien und Agent Skills des Repositorys und unterstützt das Agent Client Protocol für lokale Agenten. Ordner, Tabs, Gliederung, Suche, Export als HTML oder PDF und optionaler WebDAV-Abgleich kommen dazu.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Herunterladen und installieren',
        content: [
          '**Laden Sie ein Desktop-Paket von GitHub Releases oder öffnen Sie den Web-Editor im Browser.**',
        ],
        columns: [
          'Option',
          'So geht es',
        ],
        rows: [
          {
            Option: 'Download',
            'So geht es': '[Neueste Version](https://github.com/markrahq/markra/releases/latest): DMG für macOS (Apple Silicon und Intel), Windows-Installer oder portable Version, AppImage, DEB, RPM oder Arch-Paket für Linux; unter macOS auch per Homebrew; [Web-Editor](https://editor.markra.app/)',
          },
          {
            Option: 'Website',
            'So geht es': '[markra.app](https://markra.app)',
          },
          {
            Option: 'Quellcode',
            'So geht es': '[GitHub: markrahq/markra](https://github.com/markrahq/markra)',
          },
          {
            Option: 'Preis',
            'So geht es': 'Kostenlos, Lizenz AGPL-3.0',
          },
          {
            Option: 'Datenschutz',
            'So geht es': '[Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md) im Repository',
          },
        ],
        note: 'Eine iOS- oder Android-Version ist nicht aufgeführt. Der PDF-Export am Desktop benötigt Chromium, Chrome oder Edge.',
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut Datenschutzdokument des Projekts bleiben Markdown-Dateien gewöhnliche Dateien, und KI, Websuche, Bild-Upload, Backup und Sync laufen nur, wenn Sie sie einrichten oder auslösen.** Eine KI-Anfrage kann markierten Text oder Dokumentkontext, Chatverlauf, passende `AGENTS.md`-Anweisungen und Tool-Ergebnisse enthalten.',
          'Die Statistik geht an analytics.trackdock.dev und enthält laut Dokument keine Dateinamen, Inhalte, Prompts, Antworten, Modellnamen oder Zugangsdaten. Mitgesendet werden aber eine zufällige Installations-ID, Zeitstempel und App-Version, und der Dienst sieht Ihre IP-Adresse. Statistik und Schalter kamen mit Version 2.14.15. PromptQuorum hat den Netzwerkverkehr nicht geprüft.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Einschränkungen',
        items: [
          '**Cloud-Anbieter ändern das Bild.** Bei einem gehosteten Modell verlässt der gesendete Text Ihren Rechner und unterliegt dessen Richtlinie.',
          '**Sicherungen der Einstellungen** mit Schlüsseln werden unverschlüsselt gespeichert, wenn Sie diese einschließen.',
          '**Die Websuche** ist optional und sendet Anfragen an den gewählten Suchanbieter.',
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
            App: '[SoloMD](/de/power-local-llm/solomd-review)',
            Lizenz: 'MIT',
            'Wichtigster Unterschied': 'Markdown-Notiz-App mit Chat über den Tresor und Erkennung lokaler Modelle.',
          },
          {
            App: '[Tolaria](/de/power-local-llm/tolaria-review)',
            Lizenz: 'AGPL-3.0',
            'Wichtigster Unterschied': 'Desktop-Notiztresor, der Coding-Agenten und lokale Modellanbieter anbindet.',
          },
          {
            App: '[Trilium Notes](/de/power-local-llm/trilium-notes-review)',
            Lizenz: 'AGPL-3.0',
            'Wichtigster Unterschied': 'Hierarchische Wissensbasis für Desktop oder eigenen Server.',
          },
        ],
        note: 'Prüfen Sie Lizenz und Plattformen auf der jeweiligen Projektseite; die Tools wurden nicht nebeneinander getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Löscht das Abschalten bereits gesendete Daten?',
            a: 'Nein. Laut Datenschutzdokument stoppt es neue Meldungen und entfernt lokale ID und Warteschlange, bereits Gesendetes lässt sich nicht zurückholen.',
          },
          {
            q: 'Brauche ich ein Konto?',
            a: 'Weder ein Konto noch ein von Markra gehosteter Dokumentenspeicher gehören zum Produkt.',
          },
          {
            q: 'Läuft Markra vom USB-Stick?',
            a: 'Die Desktop-App akzeptiert ein eigenes Benutzerdatenverzeichnis; die README beschreibt damit eine portable Windows-Einrichtung.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Markra passt zu Schreibenden, die einen kostenlosen Markdown-Editor mit einzeln freizugebenden KI-Änderungen suchen und ihn mit Ollama verbinden können. Am ersten Tag sollten Sie die voreingestellte Statistik prüfen. Es ist ein Schreibeditor, keine Notizdatenbank, und das lokale Modell installieren Sie selbst.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[markra.app](https://markra.app) — offizielle Website, gelesen am 25. Dezember 2026.',
          '[README](https://github.com/markrahq/markra#readme) — README mit Funktionen und Installationswegen, gelesen am 25. Dezember 2026.',
          '[Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md) — Dokument zu Datenschutz und Datenfluss, gelesen am 25. Dezember 2026.',
          '[Releases](https://github.com/markrahq/markra/releases/latest) — Release-Liste mit Version und Datum, gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[SoloMD im Test](/de/power-local-llm/solomd-review) — Markdown-Notiz-App mit Chat über den Tresor und Erkennung lokaler Modelle.',
          '[Tolaria im Test](/de/power-local-llm/tolaria-review) — Desktop-Notiztresor, der Coding-Agenten und lokale Modellanbieter anbindet.',
          '[Trilium Notes im Test](/de/power-local-llm/trilium-notes-review) — Hierarchische Wissensbasis für Desktop oder eigenen Server.',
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
    title: 'Avis Markra : les statistiques d’usage sont activées',
    seoTitle: 'Avis Markra : coupez les statistiques avant d’écrire',
    intro: '[Markra](https://markra.app) est un éditeur Markdown gratuit et open source avec édition assistée par IA pour macOS, Windows et Linux, utilisable avec un modèle local Ollama ou un fournisseur cloud. Cet avis repose sur les pages et le dépôt de code du projet, consultés le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Markra.',
    metaDescription: 'Markra est un éditeur Markdown gratuit avec Ollama. Selon sa notice de confidentialité, le bureau envoie des statistiques sauf désactivation.',
    twitterDescription: 'Markra est un éditeur Markdown gratuit avec Ollama. Selon sa notice de confidentialité, le bureau envoie des statistiques sauf désactivation.',
    audience: 'Rédacteurs qui veulent un éditeur Markdown avec IA sur modèle local et savoir ce que l’application envoie.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Avis sur Markra',
    targetKeywords: [
      'markra review',
      'Avis sur Markra',
      'Markra Ollama',
      'Markra IA locale',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Markra modifie de simples fichiers Markdown sur votre disque et peut exécuter ses fonctions d’IA via Ollama.** **D’après le document de confidentialité du projet, l’application de bureau envoie aussi des statistiques d’usage par défaut dès le premier lancement ; désactivez-les dans Settings → General → Privacy → Share usage statistics.**',
    quickAnswerTop: {
      fr: {
        question: 'Peut-on utiliser Markra avec une IA uniquement locale ?',
        answer: 'Oui, selon sa documentation : les requêtes d’IA ne vont qu’au fournisseur configuré, et Ollama fait partie des fournisseurs intégrés.',
        bullets: [
          'Vous installez Ollama et ses modèles vous-même ; Markra n’embarque aucun modèle.',
          'L’édition de fichiers locaux ne demande pas de compte.',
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
        label: 'Qu’est-ce que Markra ?',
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
            text: 'Markra est un éditeur Markdown en mode WYSIWYG ou source, capable de polir, réécrire et poursuivre un texte avec le modèle de votre choix.',
          },
          {
            type: 'plain-terms',
            text: 'Vous écrivez dans des fichiers Markdown ordinaires, et chaque modification de l’IA s’affiche en aperçu avant acceptation.',
          },
        ],
        items: [
          'Version 2.14.15 ; dernière mise à jour du projet le 25 décembre 2026, donc aucune alerte d’inactivité.',
          'IA : les fournisseurs intégrés comprennent Ollama, plusieurs services cloud et des points d’accès compatibles OpenAI.',
          'Statistiques : activées par défaut dans les versions de bureau ; l’éditeur web ne les inclut pas.',
          'Licence et coût : AGPL-3.0, gratuit.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer',
        items: [
          '**Ce qu’il faut :** un système de bureau ou l’éditeur web ; pour l’IA locale, un Ollama actif avec un modèle adapté à votre machine.',
          '**Limites connues :** pas de correction orthographique dans l’éditeur web, et les fournisseurs doivent autoriser les requêtes du navigateur (CORS).',
          '**Prudence :** les clés d’API sont stockées dans les réglages locaux ; le projet n’annonce pas de chiffrement distinct.',
          '**Quand préférer un autre outil :** si vous cherchez plus qu’un éditeur, par exemple un coffre de notes avec recherche (voir les alternatives).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Qu’est-ce que Markra ?',
        content: [
          '**Markra est un éditeur Markdown centré sur le local, avec des actions d’IA dans le document et dans un panneau latéral.** Polir, réécrire, continuer, résumer ou traduire : chaque changement est montré avant application.',
          'L’agent du panneau lit les fichiers `AGENTS.md` en cascade et les Agent Skills du dépôt, et prend en charge l’Agent Client Protocol pour des agents locaux. Dossiers, onglets, plan, recherche, export HTML ou PDF et synchronisation WebDAV facultative complètent l’ensemble.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se le procurer',
        content: [
          '**Téléchargez une version de bureau depuis GitHub Releases, ou ouvrez l’éditeur web dans le navigateur.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Téléchargement',
            'Comment l’obtenir': '[Dernière version](https://github.com/markrahq/markra/releases/latest) : DMG macOS (Apple Silicon et Intel), installateur ou version portable Windows, AppImage, DEB, RPM ou paquet Arch pour Linux ; Homebrew aussi sur macOS ; [éditeur web](https://editor.markra.app/)',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[markra.app](https://markra.app)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub: markrahq/markra](https://github.com/markrahq/markra)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit, licence AGPL-3.0',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md) dans le dépôt',
          },
        ],
        note: 'Aucune version iOS ou Android n’est listée. L’export PDF sur ordinateur exige Chromium, Chrome ou Edge.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**D’après le document de confidentialité du projet, les fichiers Markdown restent des fichiers ordinaires, et l’IA, la recherche web, l’envoi d’images, la sauvegarde et la synchronisation ne s’exécutent que si vous les configurez ou les déclenchez.** Une requête d’IA peut contenir le texte sélectionné ou le contexte du document, l’historique, les consignes `AGENTS.md` applicables et des résultats d’outils.',
          'Les statistiques partent vers analytics.trackdock.dev et, selon le document, excluent noms de fichiers, contenus, prompts, réponses, noms de modèles et identifiants de connexion. Elles contiennent un identifiant d’installation aléatoire, des horodatages et la version, et le service voit votre adresse IP. Mesure et interrupteur sont arrivés avec la version 2.14.15. PromptQuorum n’a pas inspecté le trafic réseau.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limites à connaître',
        items: [
          '**Un fournisseur cloud change la donne.** Avec un modèle hébergé, le texte envoyé quitte votre ordinateur et relève de sa politique.',
          '**Les sauvegardes de réglages** contenant des clés sont stockées non chiffrées si vous choisissez de les inclure.',
          '**La recherche web** est facultative et envoie vos requêtes au service choisi.',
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
            Application: '[SoloMD](/fr/power-local-llm/solomd-review)',
            Licence: 'MIT',
            'Différence principale': 'Application de notes Markdown avec discussion sur le coffre et détection des modèles locaux.',
          },
          {
            Application: '[Tolaria](/fr/power-local-llm/tolaria-review)',
            Licence: 'AGPL-3.0',
            'Différence principale': 'Coffre de notes de bureau qui relie des agents de code et des fournisseurs de modèles locaux.',
          },
          {
            Application: '[Trilium Notes](/fr/power-local-llm/trilium-notes-review)',
            Licence: 'AGPL-3.0',
            'Différence principale': 'Base de connaissances hiérarchique, sur ordinateur ou votre serveur.',
          },
        ],
        note: 'Vérifiez la licence et les plateformes sur la page de chaque projet ; aucun de ces outils n’a été testé côte à côte.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'La désactivation efface-t-elle ce qui a déjà été envoyé ?',
            a: 'Non. Selon le document, elle arrête les nouveaux envois et supprime l’identifiant et la file locale, sans rappeler les requêtes parties.',
          },
          {
            q: 'Faut-il un compte ?',
            a: 'Le produit ne comprend ni compte ni stockage de documents hébergé par Markra.',
          },
          {
            q: 'Peut-on l’emporter sur une clé USB ?',
            a: 'L’application de bureau accepte un dossier de données personnalisé ; le README décrit ainsi une installation portable sous Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Markra convient aux rédacteurs qui veulent un éditeur Markdown gratuit, avec des modifications d’IA validées une à une, relié à Ollama. Le point à régler dès le premier jour : les statistiques activées par défaut. C’est un éditeur, pas une base de notes, et le modèle local reste à votre charge.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[markra.app](https://markra.app) — site officiel, consulté le 25 décembre 2026.',
          '[README](https://github.com/markrahq/markra#readme) — README : fonctions et installation, consulté le 25 décembre 2026.',
          '[Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md) — document sur la confidentialité et les flux de données, consulté le 25 décembre 2026.',
          '[Releases](https://github.com/markrahq/markra/releases/latest) — liste des versions avec dates, consulté le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis sur SoloMD](/fr/power-local-llm/solomd-review) — Application de notes Markdown avec discussion sur le coffre et détection des modèles locaux.',
          '[Avis sur Tolaria](/fr/power-local-llm/tolaria-review) — Coffre de notes de bureau qui relie des agents de code et des fournisseurs de modèles locaux.',
          '[Avis sur Trilium Notes](/fr/power-local-llm/trilium-notes-review) — Base de connaissances hiérarchique, sur ordinateur ou votre serveur.',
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
    title: 'Reseña de Markra: las estadísticas vienen activadas',
    seoTitle: 'Reseña de Markra: apaga las estadísticas al instalar',
    intro: '[Markra](https://markra.app) es un editor Markdown gratuito y de código abierto con edición por IA para macOS, Windows y Linux, que puede usar un modelo local de Ollama o un proveedor en la nube. Esta reseña se basa en las páginas y el repositorio del proyecto, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Markra.',
    metaDescription: 'Markra es un editor Markdown gratuito con Ollama. Según su documento de privacidad, el escritorio comparte estadísticas hasta que lo desactivas.',
    twitterDescription: 'Markra es un editor Markdown gratuito con Ollama. Según su documento de privacidad, el escritorio comparte estadísticas hasta que lo desactivas.',
    audience: 'Quien quiere un editor Markdown con IA sobre modelos locales y saber qué envía la app.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Reseña de Markra',
    targetKeywords: [
      'markra review',
      'Reseña de Markra',
      'Markra Ollama',
      'Markra IA local',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Markra edita archivos Markdown normales en tu disco y puede ejecutar sus funciones de IA mediante Ollama.** **Según el documento de privacidad del proyecto, la app de escritorio también envía estadísticas de uso por defecto desde el primer arranque; desactívalas en Settings → General → Privacy → Share usage statistics.**',
    quickAnswerTop: {
      es: {
        question: '¿Se puede usar Markra solo con IA local?',
        answer: 'Sí, según su documentación: las peticiones de IA van solo al proveedor que configures, y Ollama es uno de los integrados.',
        bullets: [
          'Ollama y sus modelos los instalas tú; Markra no incluye ningún modelo.',
          'Editar archivos locales no exige cuenta.',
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
        label: '¿Qué es Markra?',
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
            text: 'Markra es un editor Markdown en modo WYSIWYG o fuente que puede pulir, reescribir y continuar textos con el modelo que elijas.',
          },
          {
            type: 'plain-terms',
            text: 'Escribes en archivos Markdown normales y cada cambio de la IA aparece como vista previa que aceptas o rechazas.',
          },
        ],
        items: [
          'Versión 2.14.15; última actualización del proyecto el 25 de diciembre de 2026, por lo que no hay aviso de inactividad.',
          'IA: entre los proveedores integrados están Ollama, varios servicios en la nube y endpoints compatibles con OpenAI.',
          'Estadísticas: activadas por defecto en las versiones de escritorio; el editor web no las incluye.',
          'Licencia y coste: AGPL-3.0, gratis.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Qué necesitas:** un equipo de escritorio o el editor web; para IA local, además Ollama en marcha con un modelo que tu equipo soporte.',
          '**Límites conocidos:** el editor web no tiene corrector ortográfico y los proveedores deben permitir peticiones del navegador (CORS).',
          '**Ten cuidado con:** las claves de API, guardadas en la configuración local; el proyecto no afirma que se cifren aparte.',
          '**Cuándo conviene otra herramienta:** si buscas algo más que un editor, como una bóveda de notas con búsqueda (ver alternativas).',
        ],
      },
      overview: {
        id: 'what-is',
        title: '¿Qué es Markra?',
        content: [
          '**Markra es un editor Markdown orientado a lo local, con acciones de IA en el documento y en un panel lateral.** Pulir, reescribir, continuar, resumir o traducir: cada cambio se muestra antes de aplicarse.',
          'El agente del panel lee archivos `AGENTS.md` por niveles y Agent Skills del repositorio, y admite Agent Client Protocol para agentes locales. Lo completan carpetas, pestañas, esquema, búsqueda, exportación a HTML o PDF y sincronización WebDAV opcional.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Descarga un instalador de escritorio desde GitHub Releases o abre el editor web en el navegador.**',
        ],
        columns: [
          'Opción',
          'Cómo obtenerlo',
        ],
        rows: [
          {
            'Opción': 'Descarga',
            'Cómo obtenerlo': '[Última versión](https://github.com/markrahq/markra/releases/latest): DMG para macOS (Apple Silicon e Intel), instalador o portable para Windows, AppImage, DEB, RPM o paquete Arch para Linux; en macOS también con Homebrew; [editor web](https://editor.markra.app/)',
          },
          {
            'Opción': 'Sitio web',
            'Cómo obtenerlo': '[markra.app](https://markra.app)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo obtenerlo': '[GitHub: markrahq/markra](https://github.com/markrahq/markra)',
          },
          {
            'Opción': 'Precio',
            'Cómo obtenerlo': 'Gratis, licencia AGPL-3.0',
          },
          {
            'Opción': 'Privacidad',
            'Cómo obtenerlo': '[Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md) en el repositorio',
          },
        ],
        note: 'No se anuncia versión para iOS ni Android. La exportación a PDF en escritorio requiere Chromium, Chrome o Edge.',
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el documento de privacidad del proyecto, los archivos Markdown siguen siendo archivos normales, y la IA, la búsqueda web, la subida de imágenes, las copias y la sincronización solo se ejecutan si las configuras o activas.** Una petición de IA puede incluir texto seleccionado o contexto del documento, historial, instrucciones `AGENTS.md` aplicables y resultados de herramientas.',
          'Las estadísticas van a analytics.trackdock.dev y, según el documento, excluyen nombres de archivo, contenidos, prompts, respuestas, nombres de modelos y credenciales. Sí llevan un ID de instalación aleatorio, marcas de tiempo y versión, y el servicio ve tu dirección IP. La medición y su interruptor llegaron con la versión 2.14.15. PromptQuorum no ha inspeccionado el tráfico de red.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limitaciones',
        items: [
          '**Un proveedor en la nube cambia el panorama.** Con un modelo alojado, el texto enviado sale de tu equipo bajo la política de ese proveedor.',
          '**Las copias de configuración** con claves se guardan sin cifrar si decides incluirlas.',
          '**La búsqueda web** es opcional y envía las consultas al buscador que elijas.',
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
            App: '[SoloMD](/es/power-local-llm/solomd-review)',
            Licencia: 'MIT',
            'Diferencia clave': 'App de notas Markdown con chat sobre la bóveda y detección de modelos locales.',
          },
          {
            App: '[Tolaria](/es/power-local-llm/tolaria-review)',
            Licencia: 'AGPL-3.0',
            'Diferencia clave': 'Bóveda de notas de escritorio que conecta agentes de código y proveedores de modelos locales.',
          },
          {
            App: '[Trilium Notes](/es/power-local-llm/trilium-notes-review)',
            Licencia: 'AGPL-3.0',
            'Diferencia clave': 'Base de conocimiento jerárquica para escritorio o tu propio servidor.',
          },
        ],
        note: 'Comprueba la licencia y las plataformas en la página de cada proyecto; no se probaron en paralelo.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Desactivarlas borra lo ya enviado?',
            a: 'No. Según el documento, detiene nuevos envíos y elimina el ID y la cola local, pero no recupera lo que ya salió.',
          },
          {
            q: '¿Necesito una cuenta?',
            a: 'El producto no incluye cuenta ni almacenamiento de documentos alojado por Markra.',
          },
          {
            q: '¿Puedo llevarlo en una memoria USB?',
            a: 'La app de escritorio admite un directorio de datos propio, que el README usa para una instalación portable en Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Markra encaja con quien quiere un editor Markdown gratuito con cambios de IA aprobados uno a uno y conectado a Ollama. Revisa el primer día las estadísticas, activadas por defecto. Es un editor de escritura, no una base de notas, y el modelo local lo instalas tú.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[markra.app](https://markra.app) — sitio oficial, leído el 25 de diciembre de 2026.',
          '[README](https://github.com/markrahq/markra#readme) — README con funciones e instalación, leído el 25 de diciembre de 2026.',
          '[Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md) — documento de privacidad y flujo de datos, leído el 25 de diciembre de 2026.',
          '[Releases](https://github.com/markrahq/markra/releases/latest) — lista de versiones con fechas, leído el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de SoloMD](/es/power-local-llm/solomd-review) — App de notas Markdown con chat sobre la bóveda y detección de modelos locales.',
          '[Reseña de Tolaria](/es/power-local-llm/tolaria-review) — Bóveda de notas de escritorio que conecta agentes de código y proveedores de modelos locales.',
          '[Reseña de Trilium Notes](/es/power-local-llm/trilium-notes-review) — Base de conocimiento jerárquica para escritorio o tu propio servidor.',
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
    title: 'Análise do Markra: estatísticas vêm ativadas',
    seoTitle: 'Análise do Markra: desligue as estatísticas primeiro',
    intro: 'O [Markra](https://markra.app) é um editor Markdown gratuito e de código aberto com edição por IA para macOS, Windows e Linux, que pode usar um modelo local do Ollama ou um provedor na nuvem. Esta análise se baseia nas páginas e no repositório do projeto, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou nem testou o Markra.',
    metaDescription: 'O Markra é um editor Markdown gratuito com Ollama. Segundo o documento de privacidade, o desktop compartilha estatísticas até você desativar.',
    twitterDescription: 'O Markra é um editor Markdown gratuito com Ollama. Segundo o documento de privacidade, o desktop compartilha estatísticas até você desativar.',
    audience: 'Quem quer um editor Markdown com IA em modelos locais e saber o que o app envia.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Análise do Markra',
    targetKeywords: [
      'markra review',
      'Análise do Markra',
      'Markra Ollama',
      'Markra IA local',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**O Markra edita arquivos Markdown comuns no seu disco e pode rodar os recursos de IA pelo Ollama.** **Segundo o documento de privacidade do projeto, o app de desktop também envia estatísticas de uso por padrão desde a primeira abertura; desative em Settings → General → Privacy → Share usage statistics.**',
    quickAnswerTop: {
      pt: {
        question: 'Dá para usar o Markra só com IA local?',
        answer: 'Sim, segundo a documentação: as requisições de IA vão apenas ao provedor que você configurar, e o Ollama é um dos integrados.',
        bullets: [
          'Você instala o Ollama e os modelos; o Markra não traz nenhum modelo.',
          'Editar arquivos locais não exige conta.',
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
        label: 'O que é o Markra?',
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
            text: 'O Markra é um editor Markdown em modo WYSIWYG ou código-fonte que lapida, reescreve e continua textos com o modelo que você escolher.',
          },
          {
            type: 'plain-terms',
            text: 'Você escreve em arquivos Markdown comuns, e cada mudança da IA aparece como prévia para aceitar ou recusar.',
          },
        ],
        items: [
          'Versão 2.14.15; última atualização do projeto em 25 de dezembro de 2026, portanto sem alerta de inatividade.',
          'IA: os provedores integrados incluem Ollama, vários serviços na nuvem e endpoints compatíveis com OpenAI.',
          'Estatísticas: ativadas por padrão nas versões de desktop; o editor web não as inclui.',
          'Licença e custo: AGPL-3.0, gratuito.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar',
        items: [
          '**Do que você precisa:** um computador ou o editor web; para IA local, também o Ollama rodando com um modelo que sua máquina aguente.',
          '**Limites conhecidos:** o editor web não tem corretor ortográfico, e os provedores precisam permitir requisições do navegador (CORS).',
          '**Cuidado com:** chaves de API, guardadas nas configurações locais; o projeto não afirma que sejam criptografadas à parte.',
          '**Quando outra ferramenta serve melhor:** se você precisa de mais que um editor, como um cofre de notas com busca (veja as alternativas).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'O que é o Markra?',
        content: [
          '**O Markra é um editor Markdown voltado ao uso local, com ações de IA no documento e em um painel lateral.** Lapidar, reescrever, continuar, resumir ou traduzir: cada alteração aparece antes de ser aplicada.',
          'O agente do painel lê arquivos `AGENTS.md` em camadas e Agent Skills do repositório, e suporta o Agent Client Protocol para agentes locais. Pastas, abas, estrutura, busca, exportação para HTML ou PDF e sincronização WebDAV opcional completam o conjunto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Baixe um instalador de desktop no GitHub Releases ou abra o editor web no navegador.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Download',
            'Como obter': '[Versão mais recente](https://github.com/markrahq/markra/releases/latest): DMG para macOS (Apple Silicon e Intel), instalador ou versão portátil para Windows, AppImage, DEB, RPM ou pacote Arch para Linux; no macOS também pelo Homebrew; [editor web](https://editor.markra.app/)',
          },
          {
            'Opção': 'Site',
            'Como obter': '[markra.app](https://markra.app)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub: markrahq/markra](https://github.com/markrahq/markra)',
          },
          {
            'Opção': 'Preço',
            'Como obter': 'Gratuito, licença AGPL-3.0',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md) no repositório',
          },
        ],
        note: 'Não há versão para iOS ou Android listada. A exportação para PDF no desktop exige Chromium, Chrome ou Edge.',
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o documento de privacidade do projeto, os arquivos Markdown continuam sendo arquivos comuns, e IA, busca na web, envio de imagens, backup e sincronização só rodam quando você configura ou aciona.** Uma requisição de IA pode incluir o texto selecionado ou o contexto do documento, o histórico, instruções `AGENTS.md` aplicáveis e resultados de ferramentas.',
          'As estatísticas vão para analytics.trackdock.dev e, diz o documento, não levam nomes de arquivos, conteúdos, prompts, respostas, nomes de modelos nem credenciais. Levam um ID de instalação aleatório, horários e versão, e o serviço vê seu endereço IP. A medição e o botão chegaram na versão 2.14.15. O PromptQuorum não inspecionou o tráfego de rede.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limitações',
        items: [
          '**Um provedor na nuvem muda o cenário.** Com um modelo hospedado, o texto enviado sai do seu computador sob a política do provedor.',
          '**Backups de configurações** com chaves são salvos sem criptografia se você optar por incluí-las.',
          '**A busca na web** é opcional e envia consultas ao buscador escolhido.',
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
            App: '[SoloMD](/pt/power-local-llm/solomd-review)',
            'Licença': 'MIT',
            'Principal diferença': 'App de notas Markdown com chat sobre o cofre e detecção de modelos locais.',
          },
          {
            App: '[Tolaria](/pt/power-local-llm/tolaria-review)',
            'Licença': 'AGPL-3.0',
            'Principal diferença': 'Cofre de notas de desktop que conecta agentes de código e provedores de modelos locais.',
          },
          {
            App: '[Trilium Notes](/pt/power-local-llm/trilium-notes-review)',
            'Licença': 'AGPL-3.0',
            'Principal diferença': 'Base de conhecimento hierárquica para desktop ou seu próprio servidor.',
          },
        ],
        note: 'Confira a licença e as plataformas na página de cada projeto; nenhum deles foi testado lado a lado.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Desativar apaga o que já foi enviado?',
            a: 'Não. Segundo o documento, interrompe novos envios e remove o ID e a fila local, mas não recupera o que já saiu.',
          },
          {
            q: 'Preciso de conta?',
            a: 'O produto não inclui conta nem armazenamento de documentos hospedado pelo Markra.',
          },
          {
            q: 'Posso levar em um pen drive?',
            a: 'O app de desktop aceita um diretório de dados próprio, que o README usa em uma instalação portátil no Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Markra serve a quem quer um editor Markdown gratuito, com mudanças de IA aprovadas uma a uma, ligado ao Ollama. No primeiro dia, revise as estatísticas, ativadas por padrão. É um editor de escrita, não um banco de notas, e o modelo local fica por sua conta.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[markra.app](https://markra.app) — site oficial, lido em 25 de dezembro de 2026.',
          '[README](https://github.com/markrahq/markra#readme) — README com recursos e instalação, lido em 25 de dezembro de 2026.',
          '[Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md) — documento de privacidade e fluxo de dados, lido em 25 de dezembro de 2026.',
          '[Releases](https://github.com/markrahq/markra/releases/latest) — lista de versões com datas, lido em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Análise do SoloMD](/pt/power-local-llm/solomd-review) — App de notas Markdown com chat sobre o cofre e detecção de modelos locais.',
          '[Análise do Tolaria](/pt/power-local-llm/tolaria-review) — Cofre de notas de desktop que conecta agentes de código e provedores de modelos locais.',
          '[Análise do Trilium Notes](/pt/power-local-llm/trilium-notes-review) — Base de conhecimento hierárquica para desktop ou seu próprio servidor.',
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
    title: 'Markraレビュー：利用統計は初期設定でオンです',
    seoTitle: 'Markraレビュー：書き始める前に利用統計の送信を確認',
    intro: '[Markra](https://markra.app)はmacOS、Windows、Linux向けの無料・オープンソースのMarkdownエディタで、AI編集にローカルのOllamaモデルもクラウドのサービスも使えます。 本レビューは2026年12月25日に確認したプロジェクトの公式ページとリポジトリに基づきます。PromptQuorumはMarkraをインストールもテストもしていません。',
    metaDescription: 'MarkraはOllamaを使える無料のMarkdownエディタです。プライバシー文書によるとデスクトップ版は利用統計を既定で送信します。オフにする方法と制限を整理しました。',
    twitterDescription: 'MarkraはOllamaを使える無料のMarkdownエディタです。プライバシー文書によるとデスクトップ版は利用統計を既定で送信します。オフにする方法と制限を整理しました。',
    audience: 'ローカルモデルでAI編集できるMarkdownエディタを探し、何が外部に送られるかを知りたい人向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Markraレビュー',
    targetKeywords: [
      'markra review',
      'Markraレビュー',
      'Markra Ollama',
      'Markra ローカルAI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Markraはディスク上の普通のMarkdownファイルを編集し、AI機能をOllamaで動かせます。** **ただしプロジェクトのプライバシー文書によると、デスクトップ版は初回起動から利用統計を既定で送信します。Settings → General → Privacy → Share usage statisticsでオフにできます。**',
    quickAnswerTop: {
      ja: {
        question: 'MarkraはローカルAIだけで使えますか？',
        answer: 'ドキュメントによれば可能です。AIのリクエストは設定したプロバイダーにのみ送られ、Ollamaは内蔵の選択肢の一つです。',
        bullets: [
          'Ollamaとモデルは自分で導入します。Markraはモデルを同梱しません。',
          'ローカルファイルの編集にアカウントは不要です。',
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
        label: 'Markraとは',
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
            text: 'Markraは、選んだモデルで文章の推敲・書き直し・続きの作成ができる、WYSIWYGとソース両対応のMarkdownエディタです。',
          },
          {
            type: 'plain-terms',
            text: '普通のMarkdownファイルに書き、AIの変更はプレビューで確認してから採用か却下を選びます。',
          },
        ],
        items: [
          'バージョン2.14.15。プロジェクトの最終更新は2026年12月25日のため、更新停止の警告はありません。',
          'AI：内蔵プロバイダーはOllama、複数のクラウドサービス、OpenAI互換エンドポイントなどです。',
          '利用統計：デスクトップ版は既定でオン。Web版エディタには含まれません。',
          'ライセンスと料金：AGPL-3.0で無料です。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'インストール前の確認',
        items: [
          '**必要なもの：** デスクトップ環境かWeb版。ローカルAIには、PCで動くモデルを入れたOllamaも必要です。',
          '**既知の制限：** Web版にはスペルチェックがなく、プロバイダー側がブラウザからのアクセス（CORS）を許可する必要があります。',
          '**注意点：** APIキーはローカル設定に保存されます。別途の暗号化はうたわれていません。',
          '**他が向く場合：** エディタ以上のもの、たとえば検索できるノート保管庫が欲しい場合は下の代替ツールを検討してください。',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Markraとは',
        content: [
          '**Markraは、文書内とサイドパネルからAI操作ができるローカル重視のMarkdownエディタです。** 推敲、書き直し、続き、要約、翻訳の各変更は、適用前に表示されます。',
          'サイドパネルのエージェントは階層化された`AGENTS.md`とリポジトリのAgent Skillsを読み、ローカルエージェント向けのAgent Client Protocolにも対応します。フォルダ、タブ、アウトライン、検索、HTML/PDF出力、任意のWebDAV同期もあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**GitHub Releasesからデスクトップ版を入手するか、ブラウザでWeb版を開きます。**',
        ],
        columns: [
          '項目',
          '入手先',
        ],
        rows: [
          {
            '項目': 'ダウンロード',
            '入手先': '[最新版](https://github.com/markrahq/markra/releases/latest)：macOS用DMG（Apple Silicon・Intel）、Windowsのインストーラーとポータブル版、LinuxのAppImage・DEB・RPM・Arch。macOSはHomebrewも可。[Web版エディタ](https://editor.markra.app/)',
          },
          {
            '項目': '公式サイト',
            '入手先': '[markra.app](https://markra.app)',
          },
          {
            '項目': 'ソースコード',
            '入手先': '[GitHub: markrahq/markra](https://github.com/markrahq/markra)',
          },
          {
            '項目': '料金',
            '入手先': '無料、AGPL-3.0ライセンス',
          },
          {
            '項目': 'プライバシー',
            '入手先': 'リポジトリ内の[Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md)',
          },
        ],
        note: 'iOS版やAndroid版の記載はありません。デスクトップのPDF出力にはChromium、Chrome、Edgeのいずれかが必要です。',
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロジェクトのプライバシー文書によると、Markdownは通常のファイルのままで、AI、Web検索、画像アップロード、バックアップ、同期は設定または実行した場合だけ動きます。** AIリクエストには選択テキストや文書の文脈、会話履歴、該当する`AGENTS.md`の指示、ツール結果が含まれることがあります。',
          '統計の送信先はanalytics.trackdock.devで、ファイル名、本文、プロンプト、応答、モデル名、認証情報は含まないとされます。一方でランダムなインストールID、時刻、バージョンは送られ、サービス側はIPアドレスを確認できます。統計機能と切り替えはバージョン2.14.15で追加されました。PromptQuorumは通信内容を調べていません。',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '知っておきたい制限',
        items: [
          '**クラウドを使うと事情が変わります。** ホスト型モデルでは送った文章がPCの外に出て、提供元の方針が適用されます。',
          '**設定のバックアップ**にキーを含めると、暗号化されずに保存されます。',
          '**Web検索**は任意で、検索語は選んだ検索サービスに送られます。',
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
            'アプリ': '[SoloMD](/ja/power-local-llm/solomd-review)',
            'ライセンス': 'MIT',
            '主な違い': '保管庫とのチャットとローカルモデル検出を備えたMarkdownノートアプリ。',
          },
          {
            'アプリ': '[Tolaria](/ja/power-local-llm/tolaria-review)',
            'ライセンス': 'AGPL-3.0',
            '主な違い': 'コーディングエージェントやローカルモデルを接続できるデスクトップのノート保管庫。',
          },
          {
            'アプリ': '[Trilium Notes](/ja/power-local-llm/trilium-notes-review)',
            'ライセンス': 'AGPL-3.0',
            '主な違い': 'デスクトップや自前サーバーで使う階層型ナレッジベース。',
          },
        ],
        note: 'ライセンスと対応OSは各プロジェクトのページで確認してください。並べて比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'オフにすると送信済みデータは消えますか？',
            a: 'いいえ。文書によれば新規送信を止め、ローカルのIDと送信待ちを削除しますが、送信済みの分は取り消せません。',
          },
          {
            q: 'アカウントは必要ですか？',
            a: 'アカウントもMarkraが運営する文書保存も製品には含まれません。',
          },
          {
            q: 'USBメモリで持ち運べますか？',
            a: 'デスクトップ版はユーザーデータの保存先を指定でき、READMEはWindowsでのポータブル構成を説明しています。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Markraは、AIの変更を一つずつ承認でき、Ollamaにつなげる無料のMarkdownエディタが欲しい人に向きます。初日に確認したいのは既定でオンの利用統計です。ノートのデータベースではなく執筆用エディタで、ローカルモデルの用意は利用者の役目です。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[markra.app](https://markra.app) — 公式サイト, 2026年12月25日確認.',
          '[README](https://github.com/markrahq/markra#readme) — 機能とインストール方法を記載したREADME, 2026年12月25日確認.',
          '[Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md) — プライバシーとデータの流れの文書, 2026年12月25日確認.',
          '[Releases](https://github.com/markrahq/markra/releases/latest) — バージョンと日付を示すリリース一覧, 2026年12月25日確認.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[SoloMDレビュー](/ja/power-local-llm/solomd-review) — 保管庫とのチャットとローカルモデル検出を備えたMarkdownノートアプリ。',
          '[Tolariaレビュー](/ja/power-local-llm/tolaria-review) — コーディングエージェントやローカルモデルを接続できるデスクトップのノート保管庫。',
          '[Trilium Notesレビュー](/ja/power-local-llm/trilium-notes-review) — デスクトップや自前サーバーで使う階層型ナレッジベース。',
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
    title: 'Markra 评测：使用统计默认开启',
    seoTitle: 'Markra 评测：动笔之前请先关闭默认的使用统计',
    intro: '[Markra](https://markra.app) 是一款面向 macOS、Windows 和 Linux 的免费开源 Markdown 编辑器，内置 AI 编辑，可使用本地 Ollama 模型或云端服务。 本文依据2026年12月25日查阅的项目官方页面和代码仓库撰写。PromptQuorum 没有安装或测试过 Markra。',
    metaDescription: 'Markra 是支持 Ollama 的免费 Markdown 编辑器。据其隐私文档，桌面版默认发送使用统计。本文说明关闭方法、数据流向、密钥保存方式和主要限制。',
    twitterDescription: 'Markra 是支持 Ollama 的免费 Markdown 编辑器。据其隐私文档，桌面版默认发送使用统计。本文说明关闭方法、数据流向、密钥保存方式和主要限制。',
    audience: '想用本地模型做 AI 编辑、又想知道应用会发送什么的写作者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Markra 评测',
    targetKeywords: [
      'markra review',
      'Markra 评测',
      'Markra Ollama',
      'Markra 本地 AI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Markra 编辑的是你磁盘上的普通 Markdown 文件，AI 功能可以通过 Ollama 运行。** **但据项目的隐私文档，桌面版从首次启动起默认发送使用统计，可在 Settings → General → Privacy → Share usage statistics 中关闭。**',
    quickAnswerTop: {
      zh: {
        question: 'Markra 能只用本地 AI 吗？',
        answer: '按其文档可以：AI 请求只发往你配置的提供方，Ollama 是内置选项之一。',
        bullets: [
          'Ollama 和模型需要自行安装，Markra 不附带模型。',
          '编辑本地文件无需账号。',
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
        label: 'Markra 是什么？',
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
            text: 'Markra 是支持所见即所得和源码两种模式的 Markdown 编辑器，可用你选择的模型润色、改写和续写。',
          },
          {
            type: 'plain-terms',
            text: '你在普通 Markdown 文件里写作，AI 的每处修改都先预览，由你接受或拒绝。',
          },
        ],
        items: [
          '版本 2.14.15；项目最近更新于2026年12月25日，因此没有停更警告。',
          'AI：内置提供方包括 Ollama、多家云服务以及 OpenAI 兼容端点。',
          '使用统计：桌面版默认开启，网页版编辑器不包含。',
          '许可与费用：AGPL-3.0，免费使用。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装前须知',
        items: [
          '**需要什么：** 桌面系统或网页版；本地 AI 还需运行中的 Ollama，以及本机带得动的模型。',
          '**已知限制：** 网页版没有拼写检查，模型提供方还需允许浏览器请求（CORS）。',
          '**需要留意：** API 密钥保存在本地设置中，项目没有声明会单独加密。',
          '**何时换别的工具：** 如果你需要的不只是编辑器，例如带搜索的笔记库，请看下面的替代方案。',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Markra 是什么？',
        content: [
          '**Markra 是以本地优先为理念的 Markdown 编辑器，可在文档内和侧边栏调用 AI。** 润色、改写、续写、总结、翻译的每一处改动都会先显示再应用。',
          '侧边栏智能体会读取分层的 `AGENTS.md` 和仓库内的 Agent Skills，并支持用于本地智能体的 Agent Client Protocol。此外还有文件夹、标签页、大纲、搜索、HTML/PDF 导出和可选的 WebDAV 同步。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**从 GitHub Releases 下载桌面版，或直接在浏览器中打开网页版。**',
        ],
        columns: [
          '项目',
          '获取方法',
        ],
        rows: [
          {
            '项目': '下载',
            '获取方法': '[最新版本](https://github.com/markrahq/markra/releases/latest)：macOS DMG（Apple Silicon 与 Intel）、Windows 安装版或便携版、Linux AppImage、DEB、RPM 或 Arch 包；macOS 也可用 Homebrew；[网页版编辑器](https://editor.markra.app/)',
          },
          {
            '项目': '官网',
            '获取方法': '[markra.app](https://markra.app)',
          },
          {
            '项目': '源代码',
            '获取方法': '[GitHub: markrahq/markra](https://github.com/markrahq/markra)',
          },
          {
            '项目': '价格',
            '获取方法': '免费，AGPL-3.0 许可证',
          },
          {
            '项目': '隐私',
            '获取方法': '仓库中的 [Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md)',
          },
        ],
        note: '没有列出 iOS 或 Android 版本。桌面版导出 PDF 需要 Chromium、Chrome 或 Edge。',
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**据项目的隐私文档，Markdown 文件仍是普通文件，AI、网页搜索、图片上传、备份和同步只有在你配置或触发时才运行。** 一次 AI 请求可能包含选中文本或文档上下文、对话历史、适用的 `AGENTS.md` 指令和工具结果。',
          '统计数据发往 analytics.trackdock.dev，文档称不包含文件名、文档内容、提示词、回复、模型名称和凭据；但会带有随机安装 ID、时间戳和应用版本，服务端能看到你的 IP 地址。该统计和开关随 2.14.15 版加入。PromptQuorum 没有检查过网络流量。',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '需要了解的限制',
        items: [
          '**使用云端会改变情况。** 用托管模型时，发送的文本会离开你的电脑，适用该提供方的政策。',
          '**设置备份**如果选择包含密钥，会以未加密形式保存。',
          '**网页搜索**为可选功能，查询会发送给你选择的搜索服务。',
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
            '应用': '[SoloMD](/zh/power-local-llm/solomd-review)',
            '许可证': 'MIT',
            '主要区别': '支持与笔记库对话、自动发现本地模型的 Markdown 笔记应用。',
          },
          {
            '应用': '[Tolaria](/zh/power-local-llm/tolaria-review)',
            '许可证': 'AGPL-3.0',
            '主要区别': '可连接编程智能体和本地模型提供方的桌面笔记库。',
          },
          {
            '应用': '[Trilium Notes](/zh/power-local-llm/trilium-notes-review)',
            '许可证': 'AGPL-3.0',
            '主要区别': '可在桌面或自有服务器上使用的层级式知识库。',
          },
        ],
        note: '请在各项目页面核对许可证和平台；我们没有对它们做并排测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '关闭后会删除已发送的数据吗？',
            a: '不会。文档称关闭后停止上报并删除本地 ID 和队列，但已发出的请求无法撤回。',
          },
          {
            q: '需要账号吗？',
            a: '产品不包含账号，也没有 Markra 托管的文档存储。',
          },
          {
            q: '可以放在 U 盘里用吗？',
            a: '桌面版支持自定义用户数据目录，README 以此说明了 Windows 便携用法。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Markra 适合想要免费 Markdown 编辑器、逐条确认 AI 修改并接入 Ollama 的写作者。上手第一天应检查默认开启的使用统计。它是写作编辑器而非笔记数据库，本地模型需要你自己安装。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[markra.app](https://markra.app) — 官方网站, 2026年12月25日查阅.',
          '[README](https://github.com/markrahq/markra#readme) — 包含功能和安装方式的 README, 2026年12月25日查阅.',
          '[Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md) — 隐私与数据流向说明, 2026年12月25日查阅.',
          '[Releases](https://github.com/markrahq/markra/releases/latest) — 含版本号和日期的发布列表, 2026年12月25日查阅.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[SoloMD 评测](/zh/power-local-llm/solomd-review) — 支持与笔记库对话、自动发现本地模型的 Markdown 笔记应用。',
          '[Tolaria 评测](/zh/power-local-llm/tolaria-review) — 可连接编程智能体和本地模型提供方的桌面笔记库。',
          '[Trilium Notes 评测](/zh/power-local-llm/trilium-notes-review) — 可在桌面或自有服务器上使用的层级式知识库。',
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
    title: 'مراجعة Markra: إحصاءات الاستخدام مفعّلة افتراضيًا',
    seoTitle: 'مراجعة Markra: أوقف إحصاءات الاستخدام قبل الكتابة',
    intro: '[Markra](https://markra.app) محرّر Markdown مجاني ومفتوح المصدر مع تحرير بالذكاء الاصطناعي لأنظمة macOS وWindows وLinux، ويمكنه استخدام نموذج Ollama محلي أو مزوّد سحابي. تستند هذه المراجعة إلى صفحات المشروع ومستودع شيفرته كما قُرئت في 25 ديسمبر 2026. لم يقم PromptQuorum بتثبيت Markra أو اختباره.',
    metaDescription: 'Markra محرّر Markdown مجاني يعمل مع Ollama. وفق وثيقة الخصوصية، يشارك تطبيق سطح المكتب إحصاءات الاستخدام ما لم توقفها. تدفق البيانات والقيود.',
    twitterDescription: 'Markra محرّر Markdown مجاني يعمل مع Ollama. وفق وثيقة الخصوصية، يشارك تطبيق سطح المكتب إحصاءات الاستخدام ما لم توقفها. تدفق البيانات والقيود.',
    audience: 'الكتّاب الذين يريدون محرّر Markdown يعمل بنموذج محلي ويريدون معرفة ما يرسله التطبيق.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Markra',
    targetKeywords: [
      'markra review',
      'مراجعة Markra',
      'Markra Ollama',
      'Markra الذكاء الاصطناعي المحلي',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**يحرّر Markra ملفات Markdown عادية على قرصك ويمكنه تشغيل ميزات الذكاء الاصطناعي عبر Ollama.** **لكن وفق وثيقة الخصوصية للمشروع، يرسل تطبيق سطح المكتب إحصاءات الاستخدام افتراضيًا منذ أول تشغيل؛ أوقفها من Settings → General → Privacy → Share usage statistics.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكن استخدام Markra مع الذكاء الاصطناعي المحلي وحده؟',
        answer: 'نعم بحسب توثيقه: تذهب طلبات الذكاء الاصطناعي إلى المزوّد الذي تضبطه فقط، وOllama أحد المزوّدين المدمجين.',
        bullets: [
          'تثبّت Ollama ونماذجه بنفسك؛ لا يأتي Markra بأي نموذج.',
          'تحرير الملفات المحلية لا يتطلب حسابًا.',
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
        label: 'ما هو Markra؟',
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
            text: 'Markra محرّر Markdown بوضعَي المعاينة الحية والنص المصدري، يصقل النص ويعيد صياغته ويكمله بالنموذج الذي تختاره.',
          },
          {
            type: 'plain-terms',
            text: 'تكتب في ملفات Markdown عادية، ويظهر كل تعديل للذكاء الاصطناعي كمعاينة تقبلها أو ترفضها.',
          },
        ],
        items: [
          'الإصدار 2.14.15؛ آخر تحديث للمشروع في 25 ديسمبر 2026، لذا لا ينطبق تحذير التوقف.',
          'الذكاء الاصطناعي: من المزوّدين المدمجين Ollama وعدة خدمات سحابية ونقاط متوافقة مع OpenAI.',
          'الإحصاءات: مفعّلة افتراضيًا في إصدارات سطح المكتب، وغير مضمّنة في المحرّر على الويب.',
          'الرخصة والتكلفة: AGPL-3.0 ومجاني الاستخدام.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل التثبيت',
        items: [
          '**ما تحتاجه:** نظام سطح مكتب أو محرّر الويب؛ وللذكاء المحلي أيضًا Ollama مشغّلًا بنموذج يحتمله جهازك.',
          '**قيود معروفة:** لا تدقيق إملائيًا في محرّر الويب، ويجب أن يسمح المزوّد بطلبات المتصفح (CORS).',
          '**انتبه إلى:** مفاتيح API المحفوظة في الإعدادات المحلية؛ لا يذكر المشروع تشفيرها بشكل منفصل.',
          '**متى تناسبك أداة أخرى:** إن احتجت أكثر من محرّر، كخزنة ملاحظات مع بحث (انظر البدائل أدناه).',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'ما هو Markra؟',
        content: [
          '**Markra محرّر Markdown يضع الملفات المحلية أولًا، مع أوامر ذكاء اصطناعي داخل المستند وفي لوحة جانبية.** الصقل وإعادة الصياغة والإكمال والتلخيص والترجمة: يظهر كل تغيير قبل تطبيقه.',
          'يقرأ وكيل اللوحة الجانبية ملفات `AGENTS.md` المتدرجة ومهارات الوكيل في المستودع، ويدعم Agent Client Protocol للوكلاء المحليين. كما يوفر المجلدات والألسنة والمخطط والبحث والتصدير إلى HTML أو PDF ومزامنة WebDAV اختيارية.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**نزّل نسخة سطح المكتب من GitHub Releases أو افتح محرّر الويب في المتصفح.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'التنزيل',
            'طريقة الحصول': '[أحدث إصدار](https://github.com/markrahq/markra/releases/latest): ملف DMG لـ macOS (Apple Silicon وIntel)، ومثبّت أو نسخة محمولة لـ Windows، وAppImage أو DEB أو RPM أو حزمة Arch لـ Linux؛ وعلى macOS أيضًا عبر Homebrew؛ [محرّر الويب](https://editor.markra.app/)',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول': '[markra.app](https://markra.app)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[GitHub: markrahq/markra](https://github.com/markrahq/markra)',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'مجاني، رخصة AGPL-3.0',
          },
          {
            'الخيار': 'الخصوصية',
            'طريقة الحصول': 'وثيقة [Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md) في المستودع',
          },
        ],
        note: 'لا توجد نسخة مذكورة لنظام iOS أو Android. تصدير PDF على سطح المكتب يتطلب Chromium أو Chrome أو Edge.',
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**وفق وثيقة الخصوصية للمشروع، تبقى ملفات Markdown ملفات عادية، ولا يعمل الذكاء الاصطناعي والبحث في الويب ورفع الصور والنسخ الاحتياطي والمزامنة إلا حين تضبطها أو تشغّلها.** قد يتضمن طلب الذكاء الاصطناعي النص المحدد أو سياق المستند وسجل المحادثة وتعليمات `AGENTS.md` المنطبقة ونتائج الأدوات.',
          'تُرسل الإحصاءات إلى analytics.trackdock.dev، وتقول الوثيقة إنها لا تشمل أسماء الملفات أو محتواها أو المطالبات أو الردود أو أسماء النماذج أو بيانات الاعتماد. لكنها تحمل معرّف تثبيت عشوائيًا وطوابع زمنية ورقم الإصدار، وترى الخدمة عنوان IP. أُضيفت الإحصاءات ومفتاحها في الإصدار 2.14.15. لم يفحص PromptQuorum حركة الشبكة.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'قيود ينبغي معرفتها',
        items: [
          '**المزوّد السحابي يغيّر الصورة.** مع نموذج مستضاف يغادر النص المرسل حاسوبك ويخضع لسياسة ذلك المزوّد.',
          '**نسخ الإعدادات الاحتياطية** التي تتضمن المفاتيح تُحفظ دون تشفير إن اخترت تضمينها.',
          '**البحث في الويب** اختياري ويرسل استعلاماتك إلى خدمة البحث التي تختارها.',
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
            'التطبيق': '[SoloMD](/ar/power-local-llm/solomd-review)',
            'الرخصة': 'MIT',
            'الفرق الأساسي': 'تطبيق ملاحظات Markdown مع دردشة مع خزنة الملاحظات واكتشاف النماذج المحلية.',
          },
          {
            'التطبيق': '[Tolaria](/ar/power-local-llm/tolaria-review)',
            'الرخصة': 'AGPL-3.0',
            'الفرق الأساسي': 'خزنة ملاحظات مكتبية تربط وكلاء البرمجة ومزوّدي النماذج المحلية.',
          },
          {
            'التطبيق': '[Trilium Notes](/ar/power-local-llm/trilium-notes-review)',
            'الرخصة': 'AGPL-3.0',
            'الفرق الأساسي': 'قاعدة معرفة هرمية على سطح المكتب أو خادمك.',
          },
        ],
        note: 'تحقّق من الرخصة والمنصات في صفحة كل مشروع؛ لم تُختبر هذه الأدوات جنبًا إلى جنب.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يحذف الإيقاف ما أُرسل سابقًا؟',
            a: 'لا. تقول الوثيقة إنه يوقف التقارير الجديدة ويزيل المعرّف والطابور المحليين، ولا يسترجع ما أُرسل.',
          },
          {
            q: 'هل أحتاج إلى حساب؟',
            a: 'لا يتضمن المنتج حسابًا ولا تخزين مستندات يستضيفه Markra.',
          },
          {
            q: 'هل أشغّله من ذاكرة USB؟',
            a: 'يقبل تطبيق سطح المكتب مجلد بيانات مخصصًا، ويشرح README بذلك إعدادًا محمولًا على Windows.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Markra من يريد محرّر Markdown مجانيًا يوافق فيه على تعديلات الذكاء الاصطناعي واحدًا واحدًا ويربطه بـ Ollama. راجع في اليوم الأول إحصاءات الاستخدام المفعّلة افتراضيًا. هو محرّر كتابة لا قاعدة ملاحظات، وتثبيت النموذج المحلي مسؤوليتك.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[markra.app](https://markra.app) — الموقع الرسمي, قُرئت في 25 ديسمبر 2026.',
          '[README](https://github.com/markrahq/markra#readme) — ملف README للميزات وطرق التثبيت, قُرئت في 25 ديسمبر 2026.',
          '[Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md) — وثيقة الخصوصية وتدفق البيانات, قُرئت في 25 ديسمبر 2026.',
          '[Releases](https://github.com/markrahq/markra/releases/latest) — قائمة الإصدارات بأرقامها وتواريخها, قُرئت في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[مراجعة SoloMD](/ar/power-local-llm/solomd-review) — تطبيق ملاحظات Markdown مع دردشة مع خزنة الملاحظات واكتشاف النماذج المحلية.',
          '[مراجعة Tolaria](/ar/power-local-llm/tolaria-review) — خزنة ملاحظات مكتبية تربط وكلاء البرمجة ومزوّدي النماذج المحلية.',
          '[مراجعة Trilium Notes](/ar/power-local-llm/trilium-notes-review) — قاعدة معرفة هرمية على سطح المكتب أو خادمك.',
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
    title: 'Markra 리뷰: 사용 통계가 기본으로 켜져 있습니다',
    seoTitle: 'Markra 리뷰: 글쓰기 전에 사용 통계를 끄세요',
    intro: '[Markra](https://markra.app)는 macOS, Windows, Linux용 무료 오픈소스 Markdown 편집기로, AI 편집에 로컬 Ollama 모델이나 클라우드 서비스를 쓸 수 있습니다. 이 리뷰는 2026년 12월 25일에 확인한 프로젝트 공식 페이지와 코드 저장소를 바탕으로 합니다. PromptQuorum은 Markra를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Markra는 Ollama를 지원하는 무료 Markdown 편집기입니다. 개인정보 문서에 따르면 데스크톱 앱은 기본으로 사용 통계를 보냅니다. 끄는 방법과 제한을 정리했습니다.',
    twitterDescription: 'Markra는 Ollama를 지원하는 무료 Markdown 편집기입니다. 개인정보 문서에 따르면 데스크톱 앱은 기본으로 사용 통계를 보냅니다. 끄는 방법과 제한을 정리했습니다.',
    audience: '로컬 모델로 AI 편집이 되는 Markdown 편집기를 찾고 앱이 무엇을 보내는지 알고 싶은 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Markra 리뷰',
    targetKeywords: [
      'markra review',
      'Markra 리뷰',
      'Markra Ollama',
      'Markra 로컬 AI',
    ],
    current_models_mentioned: [
    ],
    current_hardware_mentioned: [
    ],
    leadAnswerBlock: '**Markra는 디스크의 일반 Markdown 파일을 편집하며 AI 기능을 Ollama로 실행할 수 있습니다.** **다만 프로젝트의 개인정보 문서에 따르면 데스크톱 앱은 첫 실행부터 사용 통계를 기본으로 전송합니다. Settings → General → Privacy → Share usage statistics에서 끌 수 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Markra를 로컬 AI만으로 쓸 수 있습니까?',
        answer: '문서에 따르면 가능합니다. AI 요청은 설정한 제공자에게만 전달되며 Ollama가 내장 제공자 중 하나입니다.',
        bullets: [
          'Ollama와 모델은 직접 설치해야 하며 Markra에는 모델이 포함되지 않습니다.',
          '로컬 파일 편집에는 계정이 필요 없습니다.',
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
        label: 'Markra란?',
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
            text: 'Markra는 WYSIWYG와 소스 모드를 지원하며 선택한 모델로 글을 다듬고 고쳐 쓰고 이어 쓰는 Markdown 편집기입니다.',
          },
          {
            type: 'plain-terms',
            text: '일반 Markdown 파일에 글을 쓰고, AI의 모든 수정은 미리보기로 확인한 뒤 수락하거나 거절합니다.',
          },
        ],
        items: [
          '버전 2.14.15. 프로젝트의 마지막 업데이트는 2026년 12월 25일이므로 업데이트 중단 경고는 없습니다.',
          'AI: 내장 제공자에는 Ollama, 여러 클라우드 서비스, OpenAI 호환 엔드포인트가 있습니다.',
          '사용 통계: 데스크톱 배포판은 기본으로 켜져 있고 웹 편집기에는 없습니다.',
          '라이선스와 비용: AGPL-3.0, 무료입니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '설치 전 확인',
        items: [
          '**필요한 것:** 데스크톱 환경 또는 웹 편집기. 로컬 AI에는 PC가 감당할 모델을 올린 Ollama도 필요합니다.',
          '**알려진 제한:** 웹 편집기에는 맞춤법 검사가 없고, 제공자가 브라우저 요청(CORS)을 허용해야 합니다.',
          '**주의할 점:** API 키는 로컬 설정에 저장되며 별도 암호화는 명시되어 있지 않습니다.',
          '**다른 도구가 나은 경우:** 편집기 이상의 기능, 예를 들어 검색되는 노트 보관함이 필요하면 아래 대안을 보세요.',
        ],
      },
      overview: {
        id: 'what-is',
        title: 'Markra란?',
        content: [
          '**Markra는 문서 안과 사이드 패널에서 AI를 쓰는 로컬 우선 Markdown 편집기입니다.** 다듬기, 고쳐 쓰기, 이어 쓰기, 요약, 번역의 변경 사항은 적용 전에 보여 줍니다.',
          '사이드 패널 에이전트는 계층형 `AGENTS.md` 파일과 저장소의 Agent Skills를 읽고 로컬 에이전트용 Agent Client Protocol을 지원합니다. 폴더, 탭, 개요, 검색, HTML/PDF 내보내기, 선택형 WebDAV 동기화도 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드 및 설치',
        content: [
          '**GitHub Releases에서 데스크톱 설치 파일을 받거나 브라우저에서 웹 편집기를 여십시오.**',
        ],
        columns: [
          '항목',
          '얻는 방법',
        ],
        rows: [
          {
            '항목': '다운로드',
            '얻는 방법': '[최신 릴리스](https://github.com/markrahq/markra/releases/latest): macOS DMG(Apple Silicon·Intel), Windows 설치판 또는 포터블, Linux AppImage·DEB·RPM·Arch 패키지. macOS는 Homebrew도 가능. [웹 편집기](https://editor.markra.app/)',
          },
          {
            '항목': '공식 웹사이트',
            '얻는 방법': '[markra.app](https://markra.app)',
          },
          {
            '항목': '소스 코드',
            '얻는 방법': '[GitHub: markrahq/markra](https://github.com/markrahq/markra)',
          },
          {
            '항목': '가격',
            '얻는 방법': '무료, AGPL-3.0 라이선스',
          },
          {
            '항목': '개인정보',
            '얻는 방법': '저장소의 [Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md)',
          },
        ],
        note: 'iOS나 Android 버전은 안내되어 있지 않습니다. 데스크톱 PDF 내보내기에는 Chromium, Chrome, Edge 중 하나가 필요합니다.',
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프로젝트의 개인정보 문서에 따르면 Markdown 파일은 일반 파일로 남고, AI, 웹 검색, 이미지 업로드, 백업, 동기화는 설정하거나 실행할 때만 동작합니다.** AI 요청에는 선택한 텍스트나 문서 맥락, 대화 기록, 해당 `AGENTS.md` 지침, 도구 결과가 포함될 수 있습니다.',
          '통계는 analytics.trackdock.dev로 전송되며 파일 이름, 문서 내용, 프롬프트, 응답, 모델 이름, 자격 증명은 제외한다고 합니다. 다만 임의의 설치 ID, 시각, 앱 버전이 담기고 서비스는 IP 주소를 볼 수 있습니다. 통계와 끄기 스위치는 2.14.15 버전에 추가되었습니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '알아 둘 제한 사항',
        items: [
          '**클라우드를 쓰면 상황이 달라집니다.** 호스팅 모델을 쓰면 보낸 글이 PC를 벗어나 해당 제공자의 정책을 따릅니다.',
          '**설정 백업**에 키를 포함하면 암호화되지 않은 상태로 저장됩니다.',
          '**웹 검색**은 선택 사항이며 검색어가 선택한 검색 서비스로 전송됩니다.',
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
            '앱': '[SoloMD](/ko/power-local-llm/solomd-review)',
            '라이선스': 'MIT',
            '주요 차이점': '보관함과 대화하고 로컬 모델을 감지하는 Markdown 노트 앱.',
          },
          {
            '앱': '[Tolaria](/ko/power-local-llm/tolaria-review)',
            '라이선스': 'AGPL-3.0',
            '주요 차이점': '코딩 에이전트와 로컬 모델 제공자를 연결하는 데스크톱 노트 보관함.',
          },
          {
            '앱': '[Trilium Notes](/ko/power-local-llm/trilium-notes-review)',
            '라이선스': 'AGPL-3.0',
            '주요 차이점': '데스크톱이나 자체 서버에서 쓰는 계층형 지식 베이스.',
          },
        ],
        note: '라이선스와 지원 플랫폼은 각 프로젝트 페이지에서 확인하세요. 나란히 비교 테스트한 것은 아닙니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '끄면 이미 보낸 데이터도 삭제됩니까?',
            a: '아닙니다. 문서에 따르면 새 보고를 멈추고 로컬 ID와 대기열을 지우지만 이미 보낸 요청은 되돌릴 수 없습니다.',
          },
          {
            q: '계정이 필요합니까?',
            a: '계정이나 Markra가 호스팅하는 문서 저장소는 제품에 없습니다.',
          },
          {
            q: 'USB 메모리에 담아 쓸 수 있습니까?',
            a: '데스크톱 앱은 사용자 데이터 디렉터리를 지정할 수 있으며 README가 Windows 포터블 구성을 설명합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Markra는 AI 수정을 하나씩 승인하고 Ollama에 연결할 수 있는 무료 Markdown 편집기를 원하는 분에게 맞습니다. 첫날 기본으로 켜진 사용 통계를 확인하십시오. 노트 데이터베이스가 아니라 글쓰기 편집기이며 로컬 모델 설치는 사용자 몫입니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[markra.app](https://markra.app) — 공식 웹사이트, 2026년 12월 25일 확인.',
          '[README](https://github.com/markrahq/markra#readme) — 기능과 설치 방법이 담긴 README, 2026년 12월 25일 확인.',
          '[Privacy And Data Flow](https://github.com/markrahq/markra/blob/main/docs/privacy.md) — 개인정보 및 데이터 흐름 문서, 2026년 12월 25일 확인.',
          '[Releases](https://github.com/markrahq/markra/releases/latest) — 버전과 날짜가 있는 릴리스 목록, 2026년 12월 25일 확인.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[SoloMD 리뷰](/ko/power-local-llm/solomd-review) — 보관함과 대화하고 로컬 모델을 감지하는 Markdown 노트 앱.',
          '[Tolaria 리뷰](/ko/power-local-llm/tolaria-review) — 코딩 에이전트와 로컬 모델 제공자를 연결하는 데스크톱 노트 보관함.',
          '[Trilium Notes 리뷰](/ko/power-local-llm/trilium-notes-review) — 데스크톱이나 자체 서버에서 쓰는 계층형 지식 베이스.',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
