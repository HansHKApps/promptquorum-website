// Oh My PPT Review: open-source desktop AI slide workbench with Ollama support (arcsin1)
// Slug: oh-my-ppt-review
// Sources (all read 2026-12-25, no hands-on testing): www.ohmyppt.xyz (Chinese), github.com/arcsin1/oh-my-ppt (README, README_EN, LICENSE,
// CHANGELOG, releases, commits, GitHub API). No privacy policy or imprint found.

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
    originalSource: 'https://www.ohmyppt.xyz',
    nugget: {
      angle: 'possibly unsigned builds and text-only Ollama setup',
      fact: 'The README says release builds may not be code-signed and that the Ollama setup covers text only, so image generation needs a separate provider.',
      sourceUrl: 'https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md',
      readDate: '2026-12-25',
    },
    title: 'Oh My PPT Review: Installer Warnings and What Ollama Covers',
    seoTitle: 'Oh My PPT: Installer Warnings and What Ollama Covers',
    intro: 'Oh My PPT is an Apache 2.0 desktop app that turns a topic or document into editable HTML slides and exports them to PowerPoint and other formats. It can use a local Ollama model for text. Version 3.2.0 was released on 19 December 2026, the latest update we found. PromptQuorum has not installed or tested it.',
    metaDescription: 'Oh My PPT is a free open-source desktop app for AI slides. Builds may be unsigned, and local Ollama handles text only, not image generation.',
    twitterDescription: 'Oh My PPT is a free open-source desktop app for AI slides. Builds may be unsigned, and local Ollama handles text only, not image generation.',
    audience: 'People who make presentations and want a desktop tool that works with their own AI model.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Oh My PPT review',
    targetKeywords: [
      'Oh My PPT review',
      'Oh My PPT Ollama',
      'open source AI PPT generator',
      'local AI presentation tool',
    ],
    current_models_mentioned: [
      'qwen2.5-coder:14b',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Oh My PPT is a desktop workbench for AI-made slides that keeps sessions and files on your computer.** **The models are yours to configure, local Ollama or a cloud provider.**',
    quickAnswerTop: {
      en: {
        question: 'Does Oh My PPT work with local AI?',
        answer: 'Yes for text: the README documents an OpenAI-compatible Ollama endpoint. Image generation needs a separate image-capable provider.',
        bullets: [
          'No Oh My PPT account is required, per the README.',
          'Requests go to whichever AI or image service you configure.',
          'Builds are available for Mac, Windows and Linux.',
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
        label: 'Before You Install Oh My PPT',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Oh My PPT?',
        anchor: 'what-is-oh-my-ppt',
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
            text: 'Oh My PPT creates and edits slide decks on your computer using an AI model you connect.',
          },
          {
            type: 'plain-terms',
            text: 'You describe a topic or add a document, check the outline, and the app builds slides you can edit and export.',
          },
        ],
        items: [
          'Output: editable PPTX, image PPTX, PDF, PNG and MP4.',
          'Input: text, Word, PDF, Excel and existing PPTX files.',
          'Local text model: Ollama through an OpenAI-compatible address.',
          'Licence: Apache 2.0.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Oh My PPT',
        content: '**Plan your models and expect a security prompt at first launch.**',
        items: [
          'Not led with: release builds may not be code-signed yet, so macOS or Windows can warn on first start, per the [README](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md). Download from the official Releases page.',
          'Known limit: the Ollama setup handles text, document parsing and chat editing; images need a separately configured provider.',
          'Be careful: what you send to a cloud provider leaves your computer under its privacy terms. No privacy policy of the app was found.',
          'Alternatives: see the comparison below.',
          'What this page adds: the local setup and these limits in English; the project website is in Chinese.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Oh My PPT.',
      },
      overview: {
        id: 'what-is-oh-my-ppt',
        title: 'What Is Oh My PPT?',
        content: [
          '**Oh My PPT is an Electron desktop app for creating, editing and presenting AI-made slides.** It builds pages in HTML, then exports to common formats.',
          'It is developed on GitHub by arcsin1, with contributions from others.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Download an installer for your system from the GitHub Releases page.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac',
            'How to get it': 'DMG for Apple Silicon or Intel from [Releases](https://github.com/arcsin1/oh-my-ppt/releases)',
          },
          {
            Option: 'Windows',
            'How to get it': '`.exe` installer from [Releases](https://github.com/arcsin1/oh-my-ppt/releases)',
          },
          {
            Option: 'Linux',
            'How to get it': 'AppImage for x86_64 and arm64',
          },
          {
            Option: 'Website',
            'How to get it': '[ohmyppt.xyz](https://www.ohmyppt.xyz) (in Chinese)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/arcsin1/oh-my-ppt](https://github.com/arcsin1/oh-my-ppt) (Apache 2.0)',
          },
          {
            Option: 'Price',
            'How to get it': 'Free; your model providers bill separately',
          },
          {
            Option: 'Version',
            'How to get it': '3.2.0 (19 December 2026)',
          },
        ],
        note: 'Version 3.2.0 installer files are named 3.2.1. Unsigned builds can trigger a system warning, and the README explains how to open them; do that only for a file from the official Releases page.',
      },
      features: {
        id: 'key-features',
        title: 'Features in the Sources',
        content: [
          '**The features below are the README’s descriptions, not tested by us.**',
        ],
        items: [
          'Outline-first generation with layouts and more than 100 built-in styles, per the project.',
          'Visual editor with drag, resize and chat edits on selected elements.',
          'Import of existing PPTX files for further editing.',
          'Speaker-note generation, transitions, element animations and LaTeX formulas.',
          'Version history and session export as ZIP.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**The README says sessions, source documents, assets and results stay on your computer, with no platform cloud.** Requests made to your configured AI or image service go to that provider.',
          'For Ollama, add an OpenAI-compatible endpoint with base URL http://127.0.0.1:11434/v1, type your model name and any non-empty key. The project recommends a 14B or larger model, or a strong cloud model.',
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
            App: '[Presenton](/power-local-llm/presenton-review)',
            Platforms: 'Mac, Windows, Linux, web',
            'Price / license': 'Freemium / Apache 2.0',
            'Key difference': 'Self-hostable presentation generator that also works with Ollama or LM Studio.',
          },
          {
            App: '[GenOffice](/power-local-llm/genoffice-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / Apache 2.0, ee/ excepted',
            'Key difference': 'Office suite with a built-in agent for Word, Excel and PowerPoint files.',
          },
          {
            App: '[OpenDesign](/power-local-llm/open-design-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Freemium / Apache 2.0',
            'Key difference': 'Design agent workspace that can also make presentations.',
          },
        ],
        note: 'None was tested against Oh My PPT; check each app’s page before choosing.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does it need an internet connection?',
            a: 'Not stated for every function. With a local Ollama model, text generation runs on your machine; cloud models and online image services need internet.',
          },
          {
            q: 'Which model size should I pick?',
            a: 'The project recommends 14B or larger for stable results. Whether your hardware runs one well depends on RAM or VRAM.',
          },
          {
            q: 'Can I open the deck in PowerPoint?',
            a: 'The project says it exports an editable PPTX. Complex charts, shapes and animations are still being improved, so check the result.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Oh My PPT suits people who want slide generation on their own computer with a model they choose and can accept that builds may be unsigned. Plan a second provider if you want pictures, and proofread exports. We did not test output quality.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Oh My PPT](https://www.ohmyppt.xyz) — official website',
          '[GitHub](https://github.com/arcsin1/oh-my-ppt) — README, license and commit history',
          '[README (EN)](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md) — local model setup and requirements',
          '[Releases](https://github.com/arcsin1/oh-my-ppt/releases) — releases, version and dates',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Presenton](/power-local-llm/presenton-review)',
          '[GenOffice](/power-local-llm/genoffice-review)',
          '[OpenDesign](/power-local-llm/open-design-review)',
          '[Local AI Software Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Oh My PPT Review: Installer Warnings and What Ollama Covers',
      description: 'Oh My PPT is a free open-source desktop app for AI slides. Builds may be unsigned, and local Ollama handles text only, not image generation.',
      url: 'https://www.promptquorum.com/power-local-llm/oh-my-ppt-review',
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
          name: 'Oh My PPT',
        },
        {
          '@type': 'Thing',
          name: 'AI presentation generator',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'PowerPoint export',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/oh-my-ppt-review',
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
          name: 'Oh My PPT Review',
          item: 'https://www.promptquorum.com/power-local-llm/oh-my-ppt-review',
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
    title: 'Oh My PPT Test: Installer-Warnungen und was Ollama abdeckt',
    seoTitle: 'Oh My PPT: Installer-Warnungen und Grenzen von Ollama',
    intro: 'Oh My PPT ist eine Desktop-App unter Apache 2.0, die aus einem Thema oder Dokument bearbeitbare HTML-Folien macht und sie nach PowerPoint und in andere Formate exportiert. Für Text kann sie ein lokales Ollama-Modell nutzen. Version 3.2.0 erschien am 19. Dezember 2026, das ist das neueste Update, das wir gefunden haben. PromptQuorum hat sie weder installiert noch getestet.',
    metaDescription: 'Oh My PPT ist eine kostenlose Open-Source-App für KI-Folien. Builds sind womöglich unsigniert, und lokales Ollama deckt nur Text ab, keine Bilderzeugung.',
    twitterDescription: 'Oh My PPT ist eine kostenlose Open-Source-App für KI-Folien. Builds sind womöglich unsigniert, und lokales Ollama deckt nur Text ab, keine Bilderzeugung.',
    audience: 'Menschen, die Präsentationen erstellen und ein Desktop-Werkzeug mit eigenem KI-Modell wollen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Oh My PPT Test',
    targetKeywords: [
      'Oh My PPT Test',
      'Oh My PPT Ollama',
      'Open-Source KI PPT Generator',
      'Präsentationen mit lokaler KI',
    ],
    current_models_mentioned: [
      'qwen2.5-coder:14b',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Oh My PPT ist eine Desktop-Werkbank für KI-Folien, die Sitzungen und Dateien auf Ihrem Rechner behält.** **Die Modelle richten Sie selbst ein, lokales Ollama oder einen Cloud-Anbieter.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert Oh My PPT mit lokaler KI?',
        answer: 'Für Text ja: Die README dokumentiert einen OpenAI-kompatiblen Ollama-Endpunkt. Für Bilderzeugung ist ein separater bildfähiger Anbieter nötig.',
        bullets: [
          'Laut README ist kein Konto bei Oh My PPT erforderlich.',
          'Anfragen gehen an den von Ihnen eingerichteten KI- oder Bilddienst.',
          'Builds gibt es für Mac, Windows und Linux.',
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
        label: 'Bevor Sie Oh My PPT installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Oh My PPT?',
        anchor: 'what-is-oh-my-ppt',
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
            text: 'Oh My PPT erstellt und bearbeitet Folien auf Ihrem Rechner mit einem KI-Modell, das Sie anschließen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie beschreiben ein Thema oder laden ein Dokument, prüfen die Gliederung, und die App baut Folien, die Sie bearbeiten und exportieren.',
          },
        ],
        items: [
          'Ausgabe: bearbeitbares PPTX, Bild-PPTX, PDF, PNG und MP4.',
          'Eingabe: Text, Word, PDF, Excel und vorhandene PPTX-Dateien.',
          'Lokales Textmodell: Ollama über eine OpenAI-kompatible Adresse.',
          'Lizenz: Apache 2.0.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Oh My PPT installieren',
        content: '**Planen Sie Ihre Modelle und rechnen Sie beim ersten Start mit einer Sicherheitsabfrage.**',
        items: [
          'Nicht im Vordergrund: Release-Builds sind laut [README](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md) möglicherweise noch nicht code-signiert, macOS oder Windows können beim ersten Start warnen. Laden Sie nur von der offiziellen Releases-Seite.',
          'Bekannte Grenze: Die Ollama-Einrichtung deckt Text, Dokumentanalyse und Chat-Bearbeitung ab; Bilder brauchen einen eigenen Anbieter.',
          'Vorsicht: Was Sie an einen Cloud-Anbieter senden, verlässt Ihren Rechner nach dessen Datenschutzregeln. Eine Datenschutzerklärung der App haben wir nicht gefunden.',
          'Alternativen: siehe den Vergleich weiter unten.',
          'Was diese Seite ergänzt: lokale Einrichtung und Grenzen auf Deutsch; die Projektwebsite ist chinesisch.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Oh My PPT nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-oh-my-ppt',
        title: 'Was ist Oh My PPT?',
        content: [
          '**Oh My PPT ist eine Electron-Desktop-App zum Erstellen, Bearbeiten und Vorführen von KI-Folien.** Sie baut Seiten in HTML und exportiert sie in gängige Formate.',
          'Entwickelt wird sie auf GitHub von arcsin1 mit Beiträgen weiterer Personen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Laden Sie den Installer für Ihr System von der GitHub-Releases-Seite.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie es',
        ],
        rows: [
          {
            Option: 'Mac',
            'So bekommen Sie es': 'DMG für Apple Silicon oder Intel auf der [Releases-Seite](https://github.com/arcsin1/oh-my-ppt/releases)',
          },
          {
            Option: 'Windows',
            'So bekommen Sie es': '`.exe`-Installer auf der [Releases-Seite](https://github.com/arcsin1/oh-my-ppt/releases)',
          },
          {
            Option: 'Linux',
            'So bekommen Sie es': 'AppImage für x86_64 und arm64',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[ohmyppt.xyz](https://www.ohmyppt.xyz) (auf Chinesisch)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[github.com/arcsin1/oh-my-ppt](https://github.com/arcsin1/oh-my-ppt) (Apache 2.0)',
          },
          {
            Option: 'Preis',
            'So bekommen Sie es': 'Kostenlos; Modellanbieter rechnen separat ab',
          },
          {
            Option: 'Version',
            'So bekommen Sie es': '3.2.0 (19. Dezember 2026)',
          },
        ],
        note: 'Die Installer von Version 3.2.0 tragen die Nummer 3.2.1. Unsignierte Builds können eine Systemwarnung auslösen; die README erklärt das Öffnen. Tun Sie das nur bei einer Datei von der offiziellen Releases-Seite.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Die folgenden Funktionen stammen aus der README und wurden von uns nicht getestet.**',
        ],
        items: [
          'Erzeugung ausgehend von der Gliederung mit Layouts und laut Projekt mehr als 100 Stilen.',
          'Visueller Editor mit Ziehen, Größenändern und Chat-Änderungen an ausgewählten Elementen.',
          'Import vorhandener PPTX-Dateien zur Weiterbearbeitung.',
          'Sprechernotizen, Folienübergänge, Elementanimationen und LaTeX-Formeln.',
          'Versionsverlauf und Export von Sitzungen als ZIP.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Laut README bleiben Sitzungen, Quelldokumente, Medien und Ergebnisse auf Ihrem Rechner, ohne Plattform-Cloud.** Anfragen an den eingerichteten KI- oder Bilddienst gehen an diesen Anbieter.',
          'Für Ollama legen Sie einen OpenAI-kompatiblen Endpunkt mit der Basis-URL http://127.0.0.1:11434/v1 an, tragen Ihren Modellnamen und einen beliebigen, nicht leeren Schlüssel ein. Das Projekt empfiehlt ein Modell ab 14B oder ein starkes Cloud-Modell.',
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
            App: '[Presenton](/de/power-local-llm/presenton-review)',
            Plattformen: 'Mac, Windows, Linux, web',
            'Preis / Lizenz': 'Freemium / Apache 2.0',
            Unterschied: 'Selbst hostbarer Präsentationsgenerator, ebenfalls mit Ollama oder LM Studio.',
          },
          {
            App: '[GenOffice](/de/power-local-llm/genoffice-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / Apache 2.0, außer ee/',
            Unterschied: 'Office-Suite mit eingebautem Agenten für Word-, Excel- und PowerPoint-Dateien.',
          },
          {
            App: '[OpenDesign](/de/power-local-llm/open-design-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Freemium / Apache 2.0',
            Unterschied: 'Design-Agent, der auch Präsentationen erstellt.',
          },
        ],
        note: 'Keine wurde gegen Oh My PPT getestet; prüfen Sie vor der Wahl die jeweilige Seite.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Braucht die App Internet?',
            a: 'Nicht für jede Funktion angegeben. Mit lokalem Ollama-Modell läuft die Texterzeugung auf dem Rechner; Cloud-Modelle und Online-Bilddienste brauchen Internet.',
          },
          {
            q: 'Welche Modellgröße sollte ich wählen?',
            a: 'Für stabile Ergebnisse empfiehlt das Projekt 14B oder größer. Ob Ihre Hardware das gut schafft, hängt von RAM oder VRAM ab.',
          },
          {
            q: 'Lässt sich die Präsentation in PowerPoint öffnen?',
            a: 'Laut Projekt exportiert die App ein bearbeitbares PPTX. An komplexen Diagrammen, Formen und Animationen wird noch gearbeitet, prüfen Sie das Ergebnis.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Oh My PPT passt zu Menschen, die Folien auf dem eigenen Rechner mit selbst gewähltem Modell erzeugen wollen und damit leben können, dass Builds unsigniert sein können. Für Bilder brauchen Sie einen zweiten Anbieter, und Exporte sollten Sie prüfen. Die Ergebnisqualität haben wir nicht getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Oh My PPT](https://www.ohmyppt.xyz) — offizielle Website',
          '[GitHub](https://github.com/arcsin1/oh-my-ppt) — README, Lizenz und Commit-Verlauf',
          '[README (EN)](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md) — Einrichtung lokaler Modelle und Anforderungen',
          '[Releases](https://github.com/arcsin1/oh-my-ppt/releases) — Releases, Version und Daten',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Presenton](/de/power-local-llm/presenton-review)',
          '[GenOffice](/de/power-local-llm/genoffice-review)',
          '[OpenDesign](/de/power-local-llm/open-design-review)',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Oh My PPT : alertes à l’installation et rôle d’Ollama',
    seoTitle: 'Oh My PPT : alertes à l’installation et rôle d’Ollama',
    intro: 'Oh My PPT est une application de bureau sous Apache 2.0 qui transforme un sujet ou un document en diapositives HTML modifiables, puis les exporte vers PowerPoint et d’autres formats. Elle peut utiliser un modèle Ollama local pour le texte. La version 3.2.0 date du 19 décembre 2026, dernière mise à jour trouvée. PromptQuorum ne l’a ni installée ni testée.',
    metaDescription: 'Oh My PPT est une app open source gratuite de diapos par IA. Les installateurs peuvent ne pas être signés et Ollama local ne gère que le texte.',
    twitterDescription: 'Oh My PPT est une app open source gratuite de diapos par IA. Les installateurs peuvent ne pas être signés et Ollama local ne gère que le texte.',
    audience: 'Les personnes qui font des présentations et veulent un outil de bureau avec leur propre modèle d’IA.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Oh My PPT',
    targetKeywords: [
      'avis Oh My PPT',
      'Oh My PPT Ollama',
      'générateur PPT IA open source',
      'présentation avec IA locale',
    ],
    current_models_mentioned: [
      'qwen2.5-coder:14b',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Oh My PPT est un atelier de bureau pour diapositives générées par IA qui garde sessions et fichiers sur votre ordinateur.** **Les modèles, Ollama local ou fournisseur cloud, sont à configurer.**',
    quickAnswerTop: {
      fr: {
        question: 'Oh My PPT fonctionne-t-il avec une IA locale ?',
        answer: 'Oui pour le texte : le README documente un point d’accès Ollama compatible OpenAI. La génération d’images demande un fournisseur séparé capable d’images.',
        bullets: [
          'Selon le README, aucun compte Oh My PPT n’est nécessaire.',
          'Les requêtes partent vers le service d’IA ou d’images que vous configurez.',
          'Des versions existent pour Mac, Windows et Linux.',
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
        label: 'Avant d’installer Oh My PPT',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Oh My PPT ?',
        anchor: 'what-is-oh-my-ppt',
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
            text: 'Oh My PPT crée et modifie des diaporamas sur votre ordinateur avec un modèle d’IA que vous connectez.',
          },
          {
            type: 'plain-terms',
            text: 'Vous décrivez un sujet ou ajoutez un document, validez le plan, et l’application construit des diapositives modifiables et exportables.',
          },
        ],
        items: [
          'Sorties : PPTX modifiable, PPTX image, PDF, PNG et MP4.',
          'Entrées : texte, Word, PDF, Excel et fichiers PPTX existants.',
          'Modèle de texte local : Ollama via une adresse compatible OpenAI.',
          'Licence : Apache 2.0.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Oh My PPT',
        content: '**Préparez vos modèles et attendez-vous à une alerte de sécurité au premier lancement.**',
        items: [
          'Peu mis en avant : selon le [README](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md), les versions publiées ne sont peut-être pas encore signées ; macOS ou Windows peuvent avertir au premier démarrage. Téléchargez depuis la page Releases officielle.',
          'Limite connue : la configuration Ollama gère texte, analyse de documents et retouches par chat ; les images exigent un autre fournisseur.',
          'Prudence : ce que vous envoyez à un fournisseur cloud quitte votre ordinateur selon ses règles. Aucune politique de confidentialité de l’app n’a été trouvée.',
          'Alternatives : voir la comparaison plus bas.',
          'Ce que cette page ajoute : la configuration locale et ses limites en français ; le site du projet est en chinois.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Oh My PPT.',
      },
      overview: {
        id: 'what-is-oh-my-ppt',
        title: 'Qu’est-ce que Oh My PPT ?',
        content: [
          '**Oh My PPT est une application Electron pour créer, modifier et présenter des diapositives générées par IA.** Les pages sont construites en HTML puis exportées dans des formats courants.',
          'Elle est développée sur GitHub par arcsin1, avec d’autres contributeurs.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se procurer l’application',
        content: [
          '**Téléchargez l’installateur de votre système depuis la page Releases de GitHub.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac',
            'Comment l’obtenir': 'DMG Apple Silicon ou Intel depuis [Releases](https://github.com/arcsin1/oh-my-ppt/releases)',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': 'Installateur `.exe` depuis [Releases](https://github.com/arcsin1/oh-my-ppt/releases)',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': 'AppImage pour x86_64 et arm64',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[ohmyppt.xyz](https://www.ohmyppt.xyz) (en chinois)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/arcsin1/oh-my-ppt](https://github.com/arcsin1/oh-my-ppt) (Apache 2.0)',
          },
          {
            Option: 'Prix',
            'Comment l’obtenir': 'Gratuit ; vos fournisseurs de modèles facturent à part',
          },
          {
            Option: 'Version',
            'Comment l’obtenir': '3.2.0 (19 décembre 2026)',
          },
        ],
        note: 'Les fichiers de la version 3.2.0 portent le numéro 3.2.1. Un build non signé peut déclencher une alerte système ; le README explique comment l’ouvrir. Ne le faites que pour un fichier de la page Releases officielle.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions décrites par les sources',
        content: [
          '**Les fonctions ci-dessous viennent du README ; nous ne les avons pas testées.**',
        ],
        items: [
          'Génération à partir d’un plan, avec mises en page et, selon le projet, plus de 100 styles.',
          'Éditeur visuel : déplacement, redimensionnement et retouches par chat.',
          'Import de fichiers PPTX existants pour les modifier.',
          'Notes d’orateur, transitions, animations d’éléments et formules LaTeX.',
          'Historique des versions et export de session en ZIP.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Selon le README, sessions, documents sources, médias et résultats restent sur votre ordinateur, sans cloud de plateforme.** Les requêtes vers le service d’IA ou d’images configuré partent chez ce fournisseur.',
          'Pour Ollama, ajoutez un point d’accès compatible OpenAI avec l’URL http://127.0.0.1:11434/v1, saisissez le nom du modèle et une clé quelconque non vide. Le projet conseille un modèle de 14B ou plus, ou un modèle cloud puissant.',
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
            Application: '[Presenton](/fr/power-local-llm/presenton-review)',
            Plateformes: 'Mac, Windows, Linux, web',
            'Prix / licence': 'Freemium / Apache 2.0',
            'Différence clé': 'Générateur de présentations auto-hébergeable, compatible Ollama ou LM Studio.',
          },
          {
            Application: '[GenOffice](/fr/power-local-llm/genoffice-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / Apache 2.0, sauf ee/',
            'Différence clé': 'Suite bureautique avec agent intégré pour Word, Excel et PowerPoint.',
          },
          {
            Application: '[OpenDesign](/fr/power-local-llm/open-design-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Freemium / Apache 2.0',
            'Différence clé': 'Atelier de design par agent qui produit aussi des présentations.',
          },
        ],
        note: 'Aucune n’a été testée face à Oh My PPT ; consultez chaque fiche avant de choisir.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Faut-il une connexion Internet ?',
            a: 'Ce n’est pas précisé pour toutes les fonctions. Avec Ollama local, le texte est généré sur la machine ; les modèles cloud et services d’images en ligne demandent Internet.',
          },
          {
            q: 'Quelle taille de modèle choisir ?',
            a: 'Le projet conseille 14B ou plus pour des résultats stables. La capacité de votre matériel dépend de la RAM ou de la VRAM.',
          },
          {
            q: 'Peut-on ouvrir le fichier dans PowerPoint ?',
            a: 'Le projet indique exporter un PPTX modifiable. Graphiques, formes et animations complexes sont encore en amélioration : vérifiez le résultat.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Oh My PPT convient à qui veut générer des diapositives sur son ordinateur avec le modèle de son choix et accepte que les installateurs puissent ne pas être signés. Prévoyez un second fournisseur pour les images et relisez les exports. Nous n’avons pas testé la qualité.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Oh My PPT](https://www.ohmyppt.xyz) — site officiel',
          '[GitHub](https://github.com/arcsin1/oh-my-ppt) — README, licence et historique des commits',
          '[README (EN)](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md) — configuration des modèles locaux et prérequis',
          '[Releases](https://github.com/arcsin1/oh-my-ppt/releases) — versions publiées et dates',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Presenton](/fr/power-local-llm/presenton-review)',
          '[GenOffice](/fr/power-local-llm/genoffice-review)',
          '[OpenDesign](/fr/power-local-llm/open-design-review)',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Oh My PPT: avisos al instalar y lo que cubre Ollama',
    seoTitle: 'Oh My PPT: avisos al instalar y lo que cubre Ollama',
    intro: 'Oh My PPT es una app de escritorio con licencia Apache 2.0 que convierte un tema o documento en diapositivas HTML editables y las exporta a PowerPoint y otros formatos. Puede usar un modelo local de Ollama para el texto. La versión 3.2.0 salió el 19 de diciembre de 2026, la última actualización que encontramos. PromptQuorum no la ha instalado ni probado.',
    metaDescription: 'Oh My PPT es una app gratuita y de código abierto para diapositivas con IA. Puede venir sin firmar y Ollama local solo cubre texto, no imágenes.',
    twitterDescription: 'Oh My PPT es una app gratuita y de código abierto para diapositivas con IA. Puede venir sin firmar y Ollama local solo cubre texto, no imágenes.',
    audience: 'Personas que preparan presentaciones y quieren una herramienta de escritorio con su propio modelo de IA.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Oh My PPT',
    targetKeywords: [
      'reseña de Oh My PPT',
      'Oh My PPT Ollama',
      'generador de PPT con IA de código abierto',
      'presentaciones con IA local',
    ],
    current_models_mentioned: [
      'qwen2.5-coder:14b',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Oh My PPT es un taller de escritorio para diapositivas creadas con IA que guarda sesiones y archivos en tu ordenador.** **Los modelos los configuras tú, Ollama local o un proveedor en la nube.**',
    quickAnswerTop: {
      es: {
        question: '¿Oh My PPT funciona con IA local?',
        answer: 'Para texto, sí: el README documenta un endpoint de Ollama compatible con OpenAI. Generar imágenes requiere otro proveedor con capacidad de imagen.',
        bullets: [
          'Según el README no hace falta cuenta de Oh My PPT.',
          'Las peticiones van al servicio de IA o de imágenes que configures.',
          'Hay versiones para Mac, Windows y Linux.',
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
        label: 'Antes de instalar Oh My PPT',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Oh My PPT?',
        anchor: 'what-is-oh-my-ppt',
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
            text: 'Oh My PPT crea y edita presentaciones en tu ordenador con un modelo de IA que conectas.',
          },
          {
            type: 'plain-terms',
            text: 'Describes un tema o añades un documento, revisas el esquema y la app monta diapositivas que puedes editar y exportar.',
          },
        ],
        items: [
          'Salida: PPTX editable, PPTX de imagen, PDF, PNG y MP4.',
          'Entrada: texto, Word, PDF, Excel y archivos PPTX existentes.',
          'Modelo de texto local: Ollama mediante una dirección compatible con OpenAI.',
          'Licencia: Apache 2.0.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Oh My PPT',
        content: '**Prepara tus modelos y espera un aviso de seguridad en el primer arranque.**',
        items: [
          'Poco destacado: según el [README](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md), las versiones publicadas quizá aún no estén firmadas, así que macOS o Windows pueden avisar al abrirlas. Descarga desde la página oficial de Releases.',
          'Límite conocido: la configuración de Ollama cubre texto, análisis de documentos y edición por chat; las imágenes necesitan otro proveedor.',
          'Cuidado: lo que envíes a un proveedor en la nube sale de tu ordenador según sus condiciones. No encontramos política de privacidad de la app.',
          'Alternativas: consulta la comparación más abajo.',
          'Qué aporta esta página: la configuración local y estos límites en español; la web del proyecto está en chino.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Oh My PPT.',
      },
      overview: {
        id: 'what-is-oh-my-ppt',
        title: '¿Qué es Oh My PPT?',
        content: [
          '**Oh My PPT es una app de escritorio Electron para crear, editar y presentar diapositivas hechas con IA.** Construye las páginas en HTML y las exporta a formatos habituales.',
          'La desarrolla arcsin1 en GitHub, con aportaciones de otras personas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Descarga el instalador de tu sistema desde la página Releases de GitHub.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Mac',
            'Cómo conseguirlo': 'DMG para Apple Silicon o Intel en [Releases](https://github.com/arcsin1/oh-my-ppt/releases)',
          },
          {
            Opción: 'Windows',
            'Cómo conseguirlo': 'Instalador `.exe` en [Releases](https://github.com/arcsin1/oh-my-ppt/releases)',
          },
          {
            Opción: 'Linux',
            'Cómo conseguirlo': 'AppImage para x86_64 y arm64',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[ohmyppt.xyz](https://www.ohmyppt.xyz) (en chino)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[github.com/arcsin1/oh-my-ppt](https://github.com/arcsin1/oh-my-ppt) (Apache 2.0)',
          },
          {
            Opción: 'Precio',
            'Cómo conseguirlo': 'Gratis; tus proveedores de modelos cobran aparte',
          },
          {
            Opción: 'Versión',
            'Cómo conseguirlo': '3.2.0 (19 de diciembre de 2026)',
          },
        ],
        note: 'Los instaladores de la versión 3.2.0 llevan el número 3.2.1. Una compilación sin firmar puede activar un aviso del sistema; el README explica cómo abrirla. Hazlo solo con un archivo de la página Releases oficial.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones según las fuentes',
        content: [
          '**Las funciones siguientes son descripciones del README; no las hemos probado.**',
        ],
        items: [
          'Generación a partir del esquema, con diseños y, según el proyecto, más de 100 estilos.',
          'Editor visual con arrastrar, redimensionar y cambios por chat.',
          'Importa archivos PPTX existentes para seguir editando.',
          'Notas del orador, transiciones, animaciones y fórmulas LaTeX.',
          'Historial de versiones y exportación de sesiones en ZIP.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Según el README, sesiones, documentos, recursos y resultados permanecen en tu ordenador, sin nube de plataforma.** Las peticiones al servicio de IA o imágenes configurado van a ese proveedor.',
          'Para Ollama, añade un endpoint compatible con OpenAI con la URL base http://127.0.0.1:11434/v1, escribe el nombre del modelo y cualquier clave no vacía. El proyecto recomienda un modelo de 14B o mayor, o uno potente en la nube.',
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
            App: '[Presenton](/es/power-local-llm/presenton-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Precio / licencia': 'Freemium / Apache 2.0',
            'Diferencia clave': 'Generador de presentaciones autoalojable que también admite Ollama o LM Studio.',
          },
          {
            App: '[GenOffice](/es/power-local-llm/genoffice-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / Apache 2.0, salvo ee/',
            'Diferencia clave': 'Suite ofimática con agente integrado para Word, Excel y PowerPoint.',
          },
          {
            App: '[OpenDesign](/es/power-local-llm/open-design-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Freemium / Apache 2.0',
            'Diferencia clave': 'Espacio de diseño con agente que también crea presentaciones.',
          },
        ],
        note: 'Ninguna se ha probado frente a Oh My PPT; revisa cada ficha antes de elegir.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Necesita Internet?',
            a: 'No se indica para todas las funciones. Con Ollama local el texto se genera en tu equipo; los modelos en la nube y servicios de imagen en línea requieren Internet.',
          },
          {
            q: '¿Qué tamaño de modelo elijo?',
            a: 'El proyecto recomienda 14B o más para resultados estables. Que tu equipo lo mueva bien depende de la RAM o VRAM.',
          },
          {
            q: '¿Se abre en PowerPoint?',
            a: 'El proyecto dice exportar un PPTX editable. Gráficos, formas y animaciones complejas siguen mejorándose, así que revisa el resultado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Oh My PPT encaja si quieres generar diapositivas en tu ordenador con el modelo que elijas y aceptas que los instaladores puedan venir sin firmar. Prevé un segundo proveedor para imágenes y revisa las exportaciones. No hemos probado la calidad.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Oh My PPT](https://www.ohmyppt.xyz) — sitio oficial',
          '[GitHub](https://github.com/arcsin1/oh-my-ppt) — README, licencia e historial de commits',
          '[README (EN)](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md) — modelos locales y requisitos',
          '[Releases](https://github.com/arcsin1/oh-my-ppt/releases) — versiones y fechas',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Presenton](/es/power-local-llm/presenton-review)',
          '[GenOffice](/es/power-local-llm/genoffice-review)',
          '[OpenDesign](/es/power-local-llm/open-design-review)',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Oh My PPT: alertas na instalação e o que o Ollama cobre',
    seoTitle: 'Oh My PPT: alertas na instalação e o que o Ollama cobre',
    intro: 'Oh My PPT é um app de desktop sob Apache 2.0 que transforma um tema ou documento em slides HTML editáveis e os exporta para PowerPoint e outros formatos. Ele pode usar um modelo local do Ollama para texto. A versão 3.2.0 saiu em 19 de dezembro de 2026, a atualização mais recente que encontramos. A PromptQuorum não o instalou nem testou.',
    metaDescription: 'Oh My PPT é um app gratuito e aberto para slides com IA. As versões podem não ser assinadas, e o Ollama local cobre só texto, não a geração de imagens.',
    twitterDescription: 'Oh My PPT é um app gratuito e aberto para slides com IA. As versões podem não ser assinadas, e o Ollama local cobre só texto, não a geração de imagens.',
    audience: 'Quem faz apresentações e quer uma ferramenta de desktop com o próprio modelo de IA.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Oh My PPT',
    targetKeywords: [
      'análise do Oh My PPT',
      'Oh My PPT Ollama',
      'gerador de PPT com IA open source',
      'apresentações com IA local',
    ],
    current_models_mentioned: [
      'qwen2.5-coder:14b',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Oh My PPT é uma bancada de desktop para slides feitos com IA que mantém sessões e arquivos no seu computador.** **Os modelos você configura, Ollama local ou um provedor em nuvem.**',
    quickAnswerTop: {
      pt: {
        question: 'O Oh My PPT funciona com IA local?',
        answer: 'Para texto, sim: o README documenta um endpoint do Ollama compatível com OpenAI. Gerar imagens exige outro provedor com suporte a imagem.',
        bullets: [
          'Segundo o README, não é preciso conta do Oh My PPT.',
          'Os pedidos vão para o serviço de IA ou de imagem que você configurar.',
          'Há versões para Mac, Windows e Linux.',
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
        label: 'Antes de instalar o Oh My PPT',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Oh My PPT?',
        anchor: 'what-is-oh-my-ppt',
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
            text: 'O Oh My PPT cria e edita apresentações no seu computador com um modelo de IA que você conecta.',
          },
          {
            type: 'plain-terms',
            text: 'Você descreve um tema ou envia um documento, confere o roteiro e o app monta slides para editar e exportar.',
          },
        ],
        items: [
          'Saída: PPTX editável, PPTX de imagem, PDF, PNG e MP4.',
          'Entrada: texto, Word, PDF, Excel e arquivos PPTX existentes.',
          'Modelo de texto local: Ollama por um endereço compatível com OpenAI.',
          'Licença: Apache 2.0.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Oh My PPT',
        content: '**Planeje os modelos e conte com um aviso de segurança na primeira abertura.**',
        items: [
          'Pouco destacado: segundo o [README](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md), as versões publicadas talvez ainda não sejam assinadas, e o macOS ou o Windows podem alertar na primeira abertura. Baixe pela página oficial de Releases.',
          'Limite conhecido: a configuração com Ollama cobre texto, leitura de documentos e edição por chat; imagens precisam de outro provedor.',
          'Atenção: o que você enviar a um provedor em nuvem sai do computador conforme as regras dele. Não encontramos política de privacidade do app.',
          'Alternativas: veja a comparação abaixo.',
          'O que esta página acrescenta: a configuração local e esses limites em português; o site do projeto é em chinês.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Oh My PPT.',
      },
      overview: {
        id: 'what-is-oh-my-ppt',
        title: 'O que é o Oh My PPT?',
        content: [
          '**O Oh My PPT é um app de desktop em Electron para criar, editar e apresentar slides feitos com IA.** As páginas são montadas em HTML e exportadas para formatos comuns.',
          'É desenvolvido no GitHub por arcsin1, com contribuições de outras pessoas.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Baixe o instalador do seu sistema na página de Releases do GitHub.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Mac',
            'Como obter': 'DMG para Apple Silicon ou Intel em [Releases](https://github.com/arcsin1/oh-my-ppt/releases)',
          },
          {
            Opção: 'Windows',
            'Como obter': 'Instalador `.exe` em [Releases](https://github.com/arcsin1/oh-my-ppt/releases)',
          },
          {
            Opção: 'Linux',
            'Como obter': 'AppImage para x86_64 e arm64',
          },
          {
            Opção: 'Site',
            'Como obter': '[ohmyppt.xyz](https://www.ohmyppt.xyz) (em chinês)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[github.com/arcsin1/oh-my-ppt](https://github.com/arcsin1/oh-my-ppt) (Apache 2.0)',
          },
          {
            Opção: 'Preço',
            'Como obter': 'Grátis; seus provedores de modelos cobram à parte',
          },
          {
            Opção: 'Versão',
            'Como obter': '3.2.0 (19 de dezembro de 2026)',
          },
        ],
        note: 'Os instaladores da versão 3.2.0 trazem o número 3.2.1. Uma versão sem assinatura pode gerar um alerta do sistema; o README explica como abri-la. Faça isso só com um arquivo da página oficial de Releases.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos segundo as fontes',
        content: [
          '**Os recursos abaixo são descrições do README; não os testamos.**',
        ],
        items: [
          'Geração a partir do roteiro, com layouts e, segundo o projeto, mais de 100 estilos.',
          'Editor visual com arrastar, redimensionar e ajustes por chat.',
          'Importa arquivos PPTX existentes para continuar editando.',
          'Notas do apresentador, transições, animações e fórmulas LaTeX.',
          'Histórico de versões e exportação da sessão em ZIP.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Segundo o README, sessões, documentos, recursos e resultados ficam no seu computador, sem nuvem de plataforma.** Pedidos ao serviço de IA ou imagem configurado vão para esse provedor.',
          'Para o Ollama, adicione um endpoint compatível com OpenAI com a URL http://127.0.0.1:11434/v1, informe o nome do modelo e qualquer chave não vazia. O projeto recomenda um modelo de 14B ou maior, ou um modelo forte em nuvem.',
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
            App: '[Presenton](/pt/power-local-llm/presenton-review)',
            Plataformas: 'Mac, Windows, Linux, web',
            'Preço / licença': 'Freemium / Apache 2.0',
            'Diferença principal': 'Gerador de apresentações para hospedagem própria, também com Ollama ou LM Studio.',
          },
          {
            App: '[GenOffice](/pt/power-local-llm/genoffice-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / Apache 2.0, exceto ee/',
            'Diferença principal': 'Pacote de escritório com agente embutido para Word, Excel e PowerPoint.',
          },
          {
            App: '[OpenDesign](/pt/power-local-llm/open-design-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Freemium / Apache 2.0',
            'Diferença principal': 'Ambiente de design com agente que também cria apresentações.',
          },
        ],
        note: 'Nenhuma foi testada contra o Oh My PPT; confira cada página antes de escolher.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Precisa de internet?',
            a: 'Não é informado para todas as funções. Com o Ollama local, o texto é gerado na máquina; modelos em nuvem e serviços de imagem online precisam de internet.',
          },
          {
            q: 'Qual tamanho de modelo usar?',
            a: 'O projeto recomenda 14B ou maior para resultados estáveis. Se o seu hardware dá conta depende da RAM ou VRAM.',
          },
          {
            q: 'O arquivo abre no PowerPoint?',
            a: 'O projeto diz exportar PPTX editável. Gráficos, formas e animações complexas ainda estão sendo melhorados, então confira o resultado.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Oh My PPT serve a quem quer gerar slides no próprio computador com o modelo que escolher e aceita que os instaladores possam não ser assinados. Preveja um segundo provedor para imagens e revise as exportações. Não testamos a qualidade.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Oh My PPT](https://www.ohmyppt.xyz) — site oficial',
          '[GitHub](https://github.com/arcsin1/oh-my-ppt) — README, licença e histórico de commits',
          '[README (EN)](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md) — modelos locais e requisitos',
          '[Releases](https://github.com/arcsin1/oh-my-ppt/releases) — versões e datas',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[Presenton](/pt/power-local-llm/presenton-review)',
          '[GenOffice](/pt/power-local-llm/genoffice-review)',
          '[OpenDesign](/pt/power-local-llm/open-design-review)',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Oh My PPTレビュー：インストール警告とOllamaの範囲',
    seoTitle: 'Oh My PPT：インストール警告とOllamaの範囲',
    intro: 'Oh My PPTはApache 2.0のデスクトップアプリで、テーマや文書から編集できるHTMLスライドを作り、PowerPointなどに書き出します。文章生成にはローカルのOllamaモデルも使えます。バージョン3.2.0は2026年12月19日公開で、確認できた最新の更新です。PromptQuorumはインストールもテストもしていません。',
    metaDescription: 'Oh My PPTはAIでスライドを作る無料のオープンソースアプリです。配布物が未署名の場合があり、ローカルのOllamaが担うのは文章のみで画像生成は別途必要です。',
    twitterDescription: 'Oh My PPTはAIでスライドを作る無料のオープンソースアプリです。配布物が未署名の場合があり、ローカルのOllamaが担うのは文章のみで画像生成は別途必要です。',
    audience: '自分のAIモデルを使えるデスクトップ型の資料作成ツールを探している方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Oh My PPT レビュー',
    targetKeywords: [
      'Oh My PPT レビュー',
      'Oh My PPT Ollama',
      'オープンソース AI PPT生成',
      'ローカルAI プレゼン作成',
    ],
    current_models_mentioned: [
      'qwen2.5-coder:14b',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Oh My PPTはAIでスライドを作るデスクトップ向けの作業台で、セッションとファイルは手元のPCに残ります。** **モデルはローカルのOllamaかクラウドを自分で設定します。**',
    quickAnswerTop: {
      ja: {
        question: 'Oh My PPTはローカルAIで使えますか？',
        answer: '文章は使えます。READMEがOpenAI互換のOllama接続を説明しています。画像生成には画像対応の別の提供元が必要です。',
        bullets: [
          'READMEによるとOh My PPTのアカウントは不要です。',
          'リクエストは設定したAIや画像サービスに送られます。',
          'Mac、Windows、Linux向けがあります。',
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
        label: 'Oh My PPTを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Oh My PPTとは',
        anchor: 'what-is-oh-my-ppt',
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
            text: 'Oh My PPTは接続したAIモデルで、手元のPCでスライドを作成・編集します。',
          },
          {
            type: 'plain-terms',
            text: 'テーマを伝えるか文書を入れ、構成を確認すると、編集と書き出しができるスライドが作られます。',
          },
        ],
        items: [
          '出力：編集できるPPTX、画像PPTX、PDF、PNG、MP4。',
          '入力：テキスト、Word、PDF、Excel、既存のPPTX。',
          'ローカルの文章モデル：OpenAI互換アドレス経由のOllama。',
          'ライセンス：Apache 2.0。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Oh My PPTを入れる前に',
        content: '**使うモデルを決め、初回起動で警告が出る可能性を想定してください。**',
        items: [
          '目立たない点：[README](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md)によると配布版はまだコード署名されていない場合があり、初回起動でmacOSやWindowsが警告することがあります。公式のReleasesから入手してください。',
          '既知の制限：Ollama設定が対象とするのは文章、文書解析、チャット編集で、画像には別の提供元が必要です。',
          '注意：クラウドに送る内容は、その事業者の規約のもとでPC外に出ます。アプリのプライバシーポリシーは見つかりませんでした。',
          '代替候補：下の比較をご覧ください。',
          '本ページの付加価値：ローカル設定と制限を日本語で整理。公式サイトは中国語です。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはOh My PPTのインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-oh-my-ppt',
        title: 'Oh My PPTとは',
        content: [
          '**Oh My PPTはAIスライドの作成・編集・発表を行うElectron製デスクトップアプリです。** ページをHTMLで組み立て、一般的な形式に書き出します。',
          'GitHubでarcsin1が開発し、他の協力者も参加しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**お使いのOS向けインストーラーをGitHubのReleasesから入手します。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Mac',
            '入手方法': '[Releases](https://github.com/arcsin1/oh-my-ppt/releases)のDMG（Apple Silicon版とIntel版）',
          },
          {
            '項目': 'Windows',
            '入手方法': '[Releases](https://github.com/arcsin1/oh-my-ppt/releases)の`.exe`インストーラー',
          },
          {
            '項目': 'Linux',
            '入手方法': 'x86_64とarm64向けAppImage',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[ohmyppt.xyz](https://www.ohmyppt.xyz)（中国語）',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/arcsin1/oh-my-ppt](https://github.com/arcsin1/oh-my-ppt) (Apache 2.0)',
          },
          {
            '項目': '価格',
            '入手方法': '無料。モデル提供元の料金は別途',
          },
          {
            '項目': 'バージョン',
            '入手方法': '3.2.0（2026年12月19日）',
          },
        ],
        note: '3.2.0のインストーラーのファイル名は3.2.1です。未署名のビルドではシステムの警告が出る場合があり、開き方はREADMEに記載されています。公式のReleasesから入手したファイルに限ってください。',
      },
      features: {
        id: 'key-features',
        title: '公式資料にある機能',
        content: [
          '**以下はREADMEの説明で、当サイトは未検証です。**',
        ],
        items: [
          '構成案からの生成、レイアウトと100以上とされるスタイル。',
          'ドラッグや拡大縮小、選択要素へのチャット指示ができる視覚エディタ。',
          '既存のPPTXを取り込んで編集。',
          '発表原稿の生成、切り替え効果、要素アニメーション、LaTeX数式。',
          '版の履歴とセッションのZIP書き出し。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**READMEによると、セッション、元文書、素材、生成結果はPCに残り、専用クラウドはありません。** 設定したAIや画像サービスへのリクエストはその事業者に送られます。',
          'Ollamaは、ベースURL http://127.0.0.1:11434/v1 のOpenAI互換の接続を追加し、モデル名と空でない任意のキーを入力します。プロジェクトは14B以上、または高性能なクラウドモデルを勧めています。',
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
            'アプリ': '[Presenton](/ja/power-local-llm/presenton-review)',
            '対応環境': 'Mac, Windows, Linux, web',
            '価格 / ライセンス': 'フリーミアム / Apache 2.0',
            '主な違い': '自己ホストできるプレゼン生成ツールで、OllamaやLM Studioにも対応。',
          },
          {
            'アプリ': '[GenOffice](/ja/power-local-llm/genoffice-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / Apache 2.0（ee/除く）',
            '主な違い': 'Word・Excel・PowerPointを扱う内蔵エージェント付きオフィスソフト。',
          },
          {
            'アプリ': '[OpenDesign](/ja/power-local-llm/open-design-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': 'フリーミアム / Apache 2.0',
            '主な違い': 'プレゼンも作れるデザイン用エージェント環境。',
          },
        ],
        note: 'いずれもOh My PPTと比較テストはしていません。選ぶ前に各ページを確認してください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'インターネットは必要ですか？',
            a: '全機能については記載がありません。ローカルのOllamaなら文章生成はPC内で行われ、クラウドモデルやオンラインの画像サービスには接続が必要です。',
          },
          {
            q: 'どの大きさのモデルがよいですか？',
            a: '安定した結果には14B以上が推奨されています。快適に動くかはRAMやVRAMによります。',
          },
          {
            q: 'PowerPointで開けますか？',
            a: '編集できるPPTXを書き出すとされています。複雑なグラフ、図形、アニメーションは改良中のため確認が必要です。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: '自分で選んだモデルで手元のPCでスライドを作りたく、インストーラーが未署名の可能性を許容できる方に向きます。画像には別の提供元を用意し、書き出した資料は見直してください。品質は検証していません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Oh My PPT](https://www.ohmyppt.xyz) — 公式サイト',
          '[GitHub](https://github.com/arcsin1/oh-my-ppt) — README、ライセンス、コミット履歴',
          '[README (EN)](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md) — ローカルモデルの設定と要件',
          '[Releases](https://github.com/arcsin1/oh-my-ppt/releases) — リリース、バージョン、日付',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Presenton](/ja/power-local-llm/presenton-review)',
          '[GenOffice](/ja/power-local-llm/genoffice-review)',
          '[OpenDesign](/ja/power-local-llm/open-design-review)',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Oh My PPT 评测：安装安全提示与 Ollama 的适用范围',
    seoTitle: 'Oh My PPT：安装安全提示与 Ollama 适用范围',
    intro: 'Oh My PPT 是采用 Apache 2.0 许可的桌面应用，可把主题或文档生成为可编辑的 HTML 幻灯片，并导出为 PowerPoint 等格式，文本生成可使用本地 Ollama 模型。3.2.0 版发布于2026年12月19日，是我们查到的最近一次更新。PromptQuorum 未安装也未测试。',
    metaDescription: 'Oh My PPT 是免费开源的 AI 幻灯片桌面应用。安装包可能未做代码签名，本地 Ollama 只负责文本，图像生成需另配服务商。本文整理安装、设置与局限。',
    twitterDescription: 'Oh My PPT 是免费开源的 AI 幻灯片桌面应用。安装包可能未做代码签名，本地 Ollama 只负责文本，图像生成需另配服务商。本文整理安装、设置与局限。',
    audience: '需要制作演示文稿、并希望在桌面工具中使用自己的 AI 模型的用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Oh My PPT 评测',
    targetKeywords: [
      'Oh My PPT 评测',
      'Oh My PPT Ollama',
      '开源 AI PPT 生成器',
      '本地 AI 演示文稿',
    ],
    current_models_mentioned: [
      'qwen2.5-coder:14b',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Oh My PPT 是 AI 幻灯片桌面工作台，会话和文件保存在你的电脑上。** **模型由你自行配置，可用本地 Ollama 或云端服务商。**',
    quickAnswerTop: {
      zh: {
        question: 'Oh My PPT 能用本地 AI 吗？',
        answer: '文本方面可以：README 说明了兼容 OpenAI 的 Ollama 接口。图像生成需要另配支持图像的服务商。',
        bullets: [
          'README 称无需注册 Oh My PPT 账户。',
          '请求会发送给你配置的 AI 或图像服务。',
          '提供 Mac、Windows 和 Linux 版本。',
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
        label: '安装 Oh My PPT 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Oh My PPT 是什么',
        anchor: 'what-is-oh-my-ppt',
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
            text: 'Oh My PPT 用你接入的 AI 模型在本机制作和编辑幻灯片。',
          },
          {
            type: 'plain-terms',
            text: '描述主题或导入文档，确认大纲后，应用生成可编辑并导出的幻灯片。',
          },
        ],
        items: [
          '输出：可编辑 PPTX、图片版 PPTX、PDF、PNG 和 MP4。',
          '输入：文本、Word、PDF、Excel 和已有 PPTX。',
          '本地文本模型：通过兼容 OpenAI 的地址接入 Ollama。',
          '许可：Apache 2.0。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Oh My PPT 之前',
        content: '**先规划好模型，并预期首次启动会出现安全提示。**',
        items: [
          '不显眼的一点：[README](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md) 称发布包可能尚未代码签名，macOS 或 Windows 首次打开时可能警告。请从官方 Releases 页面下载。',
          '已知限制：Ollama 配置用于文本、文档解析和对话编辑，图像需要另配服务商。',
          '注意：发给云端服务商的内容会按其条款离开你的电脑；我们未找到应用的隐私政策。',
          '替代方案：见下方对比。',
          '本页补充：用中文汇总本地配置与上述限制。',
        ],
        note: '2026年12月25日查阅；PromptQuorum 未安装也未测试 Oh My PPT。',
      },
      overview: {
        id: 'what-is-oh-my-ppt',
        title: 'Oh My PPT 是什么',
        content: [
          '**Oh My PPT 是用于制作、编辑和放映 AI 幻灯片的 Electron 桌面应用。** 它以 HTML 生成页面，再导出常见格式。',
          '由 arcsin1 在 GitHub 上开发，另有其他贡献者。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**从 GitHub Releases 页面下载对应系统的安装包。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Mac',
            '获取方式': '从[发布页](https://github.com/arcsin1/oh-my-ppt/releases)下载 DMG（Apple Silicon 或 Intel）',
          },
          {
            '选项': 'Windows',
            '获取方式': '[发布页](https://github.com/arcsin1/oh-my-ppt/releases)的 `.exe` 安装包',
          },
          {
            '选项': 'Linux',
            '获取方式': 'x86_64 与 arm64 的 AppImage',
          },
          {
            '选项': '官网',
            '获取方式': '[ohmyppt.xyz](https://www.ohmyppt.xyz)（中文）',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/arcsin1/oh-my-ppt](https://github.com/arcsin1/oh-my-ppt) (Apache 2.0)',
          },
          {
            '选项': '价格',
            '获取方式': '免费；模型服务商另行计费',
          },
          {
            '选项': '版本',
            '获取方式': '3.2.0（2026年12月19日）',
          },
        ],
        note: '3.2.0 版的安装包文件名标为 3.2.1。未签名的版本可能触发系统安全提示，README 说明了打开方法；仅对从官方发布页下载的文件这样做。',
      },
      features: {
        id: 'key-features',
        title: '资料中列出的功能',
        content: [
          '**以下功能来自 README，我们未做测试。**',
        ],
        items: [
          '先出大纲再生成，含版式和项目称超过 100 种内置风格。',
          '可视化编辑器支持拖拽、缩放，并对选中元素用对话修改。',
          '导入已有 PPTX 继续编辑。',
          '生成演讲稿，支持切页动画、元素动画和 LaTeX 公式。',
          '历史版本回退与会话 ZIP 导出。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**README 称会话、源文档、素材和结果保存在你的电脑上，不需要平台云端。** 发给所配置 AI 或图像服务的请求会到达该服务商。',
          '接入 Ollama 时，添加兼容 OpenAI 的接口，base_url 为 http://127.0.0.1:11434/v1，填入模型名和任意非空密钥。项目建议使用 14B 以上模型或性能强的云端模型。',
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
            '应用': '[Presenton](/zh/power-local-llm/presenton-review)',
            '平台': 'Mac, Windows, Linux, web',
            '价格 / 许可证': '免费增值 / Apache 2.0',
            '主要区别': '可自托管的演示生成器，同样支持 Ollama 或 LM Studio。',
          },
          {
            '应用': '[GenOffice](/zh/power-local-llm/genoffice-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / Apache 2.0（ee/ 除外）',
            '主要区别': '内置代理的办公套件，处理 Word、Excel 和 PowerPoint 文件。',
          },
          {
            '应用': '[OpenDesign](/zh/power-local-llm/open-design-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费增值 / Apache 2.0',
            '主要区别': '也能制作演示文稿的设计代理工作区。',
          },
        ],
        note: '它们未与 Oh My PPT 做过对比测试，选择前请查看各自页面。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '需要联网吗？',
            a: '并非每项功能都有说明。使用本地 Ollama 时文本在本机生成；云端模型和在线图像服务需要联网。',
          },
          {
            q: '选多大的模型？',
            a: '项目建议 14B 及以上以获得稳定结果。能否流畅运行取决于内存或显存。',
          },
          {
            q: '能在 PowerPoint 中打开吗？',
            a: '项目称可导出可编辑 PPTX。复杂图表、形状和动画仍在优化，请自行检查结果。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Oh My PPT 适合想在自己电脑上、用自选模型生成幻灯片并能接受安装包可能未签名的用户。需要配图请另备服务商，导出后请校对。我们未测试生成质量。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Oh My PPT](https://www.ohmyppt.xyz) — 官方网站',
          '[GitHub](https://github.com/arcsin1/oh-my-ppt) — README、许可证和提交记录',
          '[README (EN)](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md) — 本地模型设置与要求',
          '[Releases](https://github.com/arcsin1/oh-my-ppt/releases) — 发布版本与日期',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Presenton](/zh/power-local-llm/presenton-review)',
          '[GenOffice](/zh/power-local-llm/genoffice-review)',
          '[OpenDesign](/zh/power-local-llm/open-design-review)',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'مراجعة Oh My PPT: تحذيرات عند التثبيت وحدود Ollama',
    seoTitle: 'مراجعة Oh My PPT: تحذيرات عند التثبيت وحدود Ollama',
    intro: 'Oh My PPT تطبيق سطح مكتب برخصة Apache 2.0 يحوّل موضوعًا أو مستندًا إلى شرائح HTML قابلة للتعديل ويصدّرها إلى PowerPoint وصيغ أخرى. يمكنه استخدام نموذج Ollama محلي للنص. صدر الإصدار 3.2.0 في 19 ديسمبر 2026 وهو أحدث تحديث وجدناه. لم تثبّته PromptQuorum ولم تختبره.',
    metaDescription: 'Oh My PPT تطبيق مجاني مفتوح المصدر للشرائح بالذكاء الاصطناعي. قد تكون إصداراته غير موقّعة، وOllama المحلي يغطي النص دون توليد الصور.',
    twitterDescription: 'Oh My PPT تطبيق مجاني مفتوح المصدر للشرائح بالذكاء الاصطناعي. قد تكون إصداراته غير موقّعة، وOllama المحلي يغطي النص دون توليد الصور.',
    audience: 'من يعدّ العروض التقديمية ويريد أداة سطح مكتب تعمل بنموذجه الخاص.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Oh My PPT',
    targetKeywords: [
      'مراجعة Oh My PPT',
      'Oh My PPT Ollama',
      'مولّد PPT مفتوح المصدر',
      'عروض تقديمية بالذكاء الاصطناعي المحلي',
    ],
    current_models_mentioned: [
      'qwen2.5-coder:14b',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Oh My PPT ورشة سطح مكتب لشرائح يصنعها الذكاء الاصطناعي وتبقى جلساتها وملفاتها على حاسوبك.** **أنت من يضبط النماذج: Ollama محلي أو مزوّد سحابي.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Oh My PPT بذكاء اصطناعي محلي؟',
        answer: 'نعم للنص: يوثّق ملف README نقطة اتصال Ollama متوافقة مع OpenAI. أما توليد الصور فيتطلب مزوّدًا منفصلًا يدعم الصور.',
        bullets: [
          'وفق README لا يلزم حساب لدى Oh My PPT.',
          'تُرسل الطلبات إلى خدمة الذكاء الاصطناعي أو الصور التي تضبطها.',
          'تتوفر إصدارات لأنظمة Mac وWindows وLinux.',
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
        label: 'قبل تثبيت Oh My PPT',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Oh My PPT؟',
        anchor: 'what-is-oh-my-ppt',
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
            text: 'ينشئ Oh My PPT الشرائح ويعدّلها على حاسوبك باستخدام نموذج ذكاء اصطناعي تربطه به.',
          },
          {
            type: 'plain-terms',
            text: 'تصف موضوعًا أو تضيف مستندًا وتراجع المخطط، فيبني التطبيق شرائح تعدّلها وتصدّرها.',
          },
        ],
        items: [
          'المخرجات: PPTX قابل للتعديل وPPTX صور وPDF وPNG وMP4.',
          'المدخلات: نص وWord وPDF وExcel وملفات PPTX موجودة.',
          'نموذج النص المحلي: Ollama عبر عنوان متوافق مع OpenAI.',
          'الترخيص: Apache 2.0.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Oh My PPT',
        content: '**حدّد نماذجك وتوقّع تنبيهًا أمنيًا عند أول تشغيل.**',
        items: [
          'ما لا يتصدر العرض: وفق [README](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md) قد لا تكون الإصدارات موقّعة بعد، فقد ينبهك macOS أو Windows عند أول تشغيل. نزّلها من صفحة الإصدارات الرسمية.',
          'قيد معروف: إعداد Ollama يغطي النص وتحليل المستندات والتعديل بالمحادثة، أما الصور فتحتاج مزوّدًا آخر.',
          'انتبه: ما ترسله إلى مزوّد سحابي يغادر حاسوبك وفق شروطه. لم نجد سياسة خصوصية للتطبيق.',
          'البدائل: انظر المقارنة أدناه.',
          'ما تضيفه هذه الصفحة: الإعداد المحلي وهذه القيود بالعربية، فموقع المشروع بالصينية.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Oh My PPT ولم تختبره.',
      },
      overview: {
        id: 'what-is-oh-my-ppt',
        title: 'ما هو Oh My PPT؟',
        content: [
          '**Oh My PPT تطبيق Electron لإنشاء الشرائح المولّدة بالذكاء الاصطناعي وتعديلها وعرضها.** يبني الصفحات بصيغة HTML ثم يصدّرها إلى صيغ شائعة.',
          'يطوّره arcsin1 على GitHub بمساهمات آخرين.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**نزّل مثبّت نظامك من صفحة الإصدارات على GitHub.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'Mac',
            'طريقة الحصول': 'ملف DMG لأجهزة Apple Silicon أو Intel من [صفحة الإصدارات](https://github.com/arcsin1/oh-my-ppt/releases)',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول': 'مثبّت `.exe` من [صفحة الإصدارات](https://github.com/arcsin1/oh-my-ppt/releases)',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول': 'ملفات AppImage لمعماريتي x86_64 وarm64',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول': '[ohmyppt.xyz](https://www.ohmyppt.xyz) (بالصينية)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/arcsin1/oh-my-ppt](https://github.com/arcsin1/oh-my-ppt) (Apache 2.0)',
          },
          {
            'الخيار': 'السعر',
            'طريقة الحصول': 'مجاني؛ ومزوّدو النماذج يحاسبون بشكل منفصل',
          },
          {
            'الخيار': 'الإصدار',
            'طريقة الحصول': '3.2.0 (19 ديسمبر 2026)',
          },
        ],
        note: 'ملفات الإصدار 3.2.0 مسمّاة 3.2.1. قد تُظهر الإصدارات غير الموقّعة تحذيرًا من النظام، ويشرح ملف README طريقة فتحها؛ لا تفعل ذلك إلا بملف من صفحة الإصدارات الرسمية.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات الواردة في المصادر',
        content: [
          '**الميزات التالية وصف من ملف README ولم نختبرها.**',
        ],
        items: [
          'توليد يبدأ بالمخطط مع تخطيطات وأكثر من 100 نمط حسب المشروع.',
          'محرر مرئي بالسحب وتغيير الحجم وتعديلات بالمحادثة على العناصر المحددة.',
          'استيراد ملفات PPTX موجودة لمتابعة تحريرها.',
          'ملاحظات المتحدث وانتقالات وحركات العناصر ومعادلات LaTeX.',
          'سجل الإصدارات وتصدير الجلسة بصيغة ZIP.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**وفق README تبقى الجلسات والمستندات والملفات والنتائج على حاسوبك دون سحابة تابعة للمنصة.** والطلبات إلى خدمة الذكاء الاصطناعي أو الصور المضبوطة تذهب إلى ذلك المزوّد.',
          'لـ Ollama أضف نقطة اتصال متوافقة مع OpenAI بالعنوان http://127.0.0.1:11434/v1، واكتب اسم النموذج وأي مفتاح غير فارغ. يوصي المشروع بنموذج 14B أو أكبر، أو نموذج سحابي قوي.',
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
            'التطبيق': '[Presenton](/ar/power-local-llm/presenton-review)',
            'المنصات': 'Mac, Windows, Linux, web',
            'السعر / الترخيص': 'Freemium / Apache 2.0',
            'الفرق الأساسي': 'مولّد عروض يمكن استضافته ذاتيًا ويدعم أيضًا Ollama أو LM Studio.',
          },
          {
            'التطبيق': '[GenOffice](/ar/power-local-llm/genoffice-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / Apache 2.0 باستثناء ee/',
            'الفرق الأساسي': 'حزمة مكتبية بوكيل مدمج لملفات Word وExcel وPowerPoint.',
          },
          {
            'التطبيق': '[OpenDesign](/ar/power-local-llm/open-design-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'Freemium / Apache 2.0',
            'الفرق الأساسي': 'بيئة تصميم بوكيل تنتج العروض التقديمية أيضًا.',
          },
        ],
        note: 'لم يُختبر أي منها في مقارنة مع Oh My PPT؛ راجع صفحة كل منها قبل الاختيار.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يحتاج إلى الإنترنت؟',
            a: 'لا يُذكر ذلك لكل وظيفة. مع Ollama المحلي يُولَّد النص على جهازك، أما النماذج السحابية وخدمات الصور عبر الشبكة فتحتاج اتصالًا.',
          },
          {
            q: 'أي حجم نموذج أختار؟',
            a: 'يوصي المشروع بـ14B أو أكبر لنتائج مستقرة، وقدرة جهازك تعتمد على RAM أو VRAM.',
          },
          {
            q: 'هل يُفتح الملف في PowerPoint؟',
            a: 'يقول المشروع إنه يصدّر PPTX قابلًا للتعديل، وما زالت الرسوم والأشكال والحركات المعقدة قيد التحسين فتحقق من النتيجة.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب Oh My PPT من يريد توليد الشرائح على حاسوبه بنموذج يختاره ويقبل احتمال أن تكون المثبّتات غير موقّعة. جهّز مزوّدًا ثانيًا للصور ودقّق الملفات المصدَّرة. لم نختبر جودة النتائج.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Oh My PPT](https://www.ohmyppt.xyz) — الموقع الرسمي',
          '[GitHub](https://github.com/arcsin1/oh-my-ppt) — ملف README والترخيص وسجل الإيداعات',
          '[README (EN)](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md) — إعداد النماذج المحلية ومتطلباتها',
          '[Releases](https://github.com/arcsin1/oh-my-ppt/releases) — الإصدارات وتواريخها',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Presenton](/ar/power-local-llm/presenton-review)',
          '[GenOffice](/ar/power-local-llm/genoffice-review)',
          '[OpenDesign](/ar/power-local-llm/open-design-review)',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Oh My PPT 리뷰: 설치 경고와 Ollama의 지원 범위',
    seoTitle: 'Oh My PPT: 설치 경고와 Ollama의 지원 범위',
    intro: 'Oh My PPT는 Apache 2.0 라이선스의 데스크톱 앱으로, 주제나 문서를 편집 가능한 HTML 슬라이드로 만들고 PowerPoint 등으로 내보냅니다. 텍스트에는 로컬 Ollama 모델을 쓸 수 있습니다. 3.2.0 버전은 2026년 12월 19일에 나왔으며 확인한 최신 업데이트입니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Oh My PPT는 AI로 슬라이드를 만드는 무료 오픈소스 앱입니다. 설치 파일이 서명되지 않을 수 있고 로컬 Ollama는 텍스트만 담당하며 이미지 생성은 별도입니다.',
    twitterDescription: 'Oh My PPT는 AI로 슬라이드를 만드는 무료 오픈소스 앱입니다. 설치 파일이 서명되지 않을 수 있고 로컬 Ollama는 텍스트만 담당하며 이미지 생성은 별도입니다.',
    audience: '발표 자료를 만들며 자신의 AI 모델로 동작하는 데스크톱 도구를 찾는 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Oh My PPT 리뷰',
    targetKeywords: [
      'Oh My PPT 리뷰',
      'Oh My PPT Ollama',
      '오픈소스 AI PPT 생성기',
      '로컬 AI 발표 자료',
    ],
    current_models_mentioned: [
      'qwen2.5-coder:14b',
    ],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Oh My PPT는 AI 슬라이드용 데스크톱 작업 도구로 세션과 파일을 내 컴퓨터에 보관합니다.** **모델은 로컬 Ollama나 클라우드 제공업체를 직접 설정합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Oh My PPT는 로컬 AI로 사용할 수 있습니까?',
        answer: '텍스트는 가능합니다. README가 OpenAI 호환 Ollama 연결을 설명합니다. 이미지 생성에는 이미지를 지원하는 별도 제공업체가 필요합니다.',
        bullets: [
          'README에 따르면 Oh My PPT 계정이 필요 없습니다.',
          '요청은 설정한 AI 또는 이미지 서비스로 전송됩니다.',
          'Mac, Windows, Linux용이 제공됩니다.',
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
        label: 'Oh My PPT 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Oh My PPT란?',
        anchor: 'what-is-oh-my-ppt',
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
            text: 'Oh My PPT는 연결한 AI 모델로 내 컴퓨터에서 슬라이드를 만들고 편집합니다.',
          },
          {
            type: 'plain-terms',
            text: '주제를 설명하거나 문서를 넣고 개요를 확인하면, 편집과 내보내기가 가능한 슬라이드를 만듭니다.',
          },
        ],
        items: [
          '출력: 편집 가능한 PPTX, 이미지 PPTX, PDF, PNG, MP4.',
          '입력: 텍스트, Word, PDF, Excel, 기존 PPTX.',
          '로컬 텍스트 모델: OpenAI 호환 주소를 통한 Ollama.',
          '라이선스: Apache 2.0.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Oh My PPT 설치 전 확인',
        content: '**사용할 모델을 정하고 첫 실행 때 보안 경고가 뜰 수 있음을 예상하십시오.**',
        items: [
          '눈에 띄지 않는 점: [README](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md)에 따르면 배포판이 아직 코드 서명되지 않았을 수 있어 첫 실행 때 macOS나 Windows가 경고할 수 있습니다. 공식 Releases에서 받으십시오.',
          '알려진 한계: Ollama 설정은 텍스트, 문서 분석, 채팅 편집용이며 이미지는 별도 제공업체가 필요합니다.',
          '주의: 클라우드에 보내는 내용은 해당 업체의 약관에 따라 컴퓨터를 벗어납니다. 앱의 개인정보 처리방침은 찾지 못했습니다.',
          '대안: 아래 비교를 참고하십시오.',
          '이 페이지가 더하는 것: 로컬 설정과 한계를 한국어로 정리했습니다. 공식 사이트는 중국어입니다.',
        ],
        note: '2026년 12월 25일에 확인했으며, PromptQuorum은 Oh My PPT을(를) 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-oh-my-ppt',
        title: 'Oh My PPT란?',
        content: [
          '**Oh My PPT는 AI 슬라이드를 만들고 편집하고 발표하는 Electron 데스크톱 앱입니다.** 페이지를 HTML로 구성한 뒤 일반 형식으로 내보냅니다.',
          'GitHub에서 arcsin1이 개발하며 다른 기여자도 참여합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**운영체제에 맞는 설치 파일을 GitHub Releases에서 내려받습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Mac',
            '받는 방법': '[Releases](https://github.com/arcsin1/oh-my-ppt/releases)의 DMG(Apple Silicon 또는 Intel)',
          },
          {
            '항목': 'Windows',
            '받는 방법': '[Releases](https://github.com/arcsin1/oh-my-ppt/releases)의 `.exe` 설치 파일',
          },
          {
            '항목': 'Linux',
            '받는 방법': 'x86_64 및 arm64용 AppImage',
          },
          {
            '항목': '공식 웹사이트',
            '받는 방법': '[ohmyppt.xyz](https://www.ohmyppt.xyz) (중국어)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/arcsin1/oh-my-ppt](https://github.com/arcsin1/oh-my-ppt) (Apache 2.0)',
          },
          {
            '항목': '가격',
            '받는 방법': '무료. 모델 제공업체 요금은 별도',
          },
          {
            '항목': '버전',
            '받는 방법': '3.2.0 (2026년 12월 19일)',
          },
        ],
        note: '3.2.0 설치 파일 이름에는 3.2.1이 붙어 있습니다. 서명되지 않은 빌드는 시스템 경고가 뜰 수 있으며 여는 방법은 README에 있습니다. 공식 Releases 페이지에서 받은 파일에만 적용하십시오.',
      },
      features: {
        id: 'key-features',
        title: '공식 자료에 나온 기능',
        content: [
          '**아래 기능은 README의 설명이며 저희는 테스트하지 않았습니다.**',
        ],
        items: [
          '개요 기반 생성, 레이아웃과 프로젝트 기준 100종 이상의 스타일.',
          '끌기, 크기 조절, 선택 요소 채팅 수정이 가능한 시각 편집기.',
          '기존 PPTX를 가져와 계속 편집.',
          '발표 원고 생성, 전환 효과, 요소 애니메이션, LaTeX 수식.',
          '버전 기록과 세션 ZIP 내보내기.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**README에 따르면 세션, 원본 문서, 소재, 결과물은 내 컴퓨터에 남고 플랫폼 클라우드가 없습니다.** 설정한 AI나 이미지 서비스에 보내는 요청은 해당 업체로 갑니다.',
          'Ollama는 기본 URL http://127.0.0.1:11434/v1 의 OpenAI 호환 연결을 추가하고 모델 이름과 비어 있지 않은 임의의 키를 입력합니다. 프로젝트는 14B 이상 모델이나 강력한 클라우드 모델을 권장합니다.',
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
            '앱': '[Presenton](/ko/power-local-llm/presenton-review)',
            '플랫폼': 'Mac, Windows, Linux, web',
            '가격 / 라이선스': '부분 유료 / Apache 2.0',
            '주요 차이': '셀프 호스팅 가능한 발표 자료 생성기로 Ollama나 LM Studio도 지원합니다.',
          },
          {
            '앱': '[GenOffice](/ko/power-local-llm/genoffice-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / Apache 2.0(ee/ 제외)',
            '주요 차이': 'Word, Excel, PowerPoint 파일용 에이전트가 내장된 오피스 제품입니다.',
          },
          {
            '앱': '[OpenDesign](/ko/power-local-llm/open-design-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '부분 유료 / Apache 2.0',
            '주요 차이': '발표 자료도 만드는 디자인 에이전트 작업 공간입니다.',
          },
        ],
        note: 'Oh My PPT와 비교 테스트한 것은 없으니 선택 전에 각 페이지를 확인하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '인터넷이 필요합니까?',
            a: '모든 기능에 대한 안내는 없습니다. 로컬 Ollama면 텍스트는 컴퓨터에서 생성되고, 클라우드 모델과 온라인 이미지 서비스는 연결이 필요합니다.',
          },
          {
            q: '어느 크기의 모델을 골라야 합니까?',
            a: '안정적인 결과를 위해 14B 이상을 권장합니다. 잘 동작할지는 RAM이나 VRAM에 달려 있습니다.',
          },
          {
            q: 'PowerPoint에서 열 수 있습니까?',
            a: '편집 가능한 PPTX를 내보낸다고 밝힙니다. 복잡한 차트, 도형, 애니메이션은 개선 중이므로 결과를 확인하십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: '원하는 모델로 내 컴퓨터에서 슬라이드를 만들고 설치 파일이 서명되지 않았을 수 있다는 점을 받아들일 수 있다면 적합합니다. 그림이 필요하면 두 번째 제공업체를 준비하고 내보낸 파일을 검토하십시오. 결과 품질은 테스트하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Oh My PPT](https://www.ohmyppt.xyz) — 공식 웹사이트',
          '[GitHub](https://github.com/arcsin1/oh-my-ppt) — README, 라이선스, 커밋 기록',
          '[README (EN)](https://github.com/arcsin1/oh-my-ppt/blob/main/README_EN.md) — 로컬 모델 설정과 요구 사양',
          '[Releases](https://github.com/arcsin1/oh-my-ppt/releases) — 릴리스, 버전, 날짜',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Presenton](/ko/power-local-llm/presenton-review)',
          '[GenOffice](/ko/power-local-llm/genoffice-review)',
          '[OpenDesign](/ko/power-local-llm/open-design-review)',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
