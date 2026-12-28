// OpenMAIC Review (THU-MAIC, Tsinghua)
// Slug: openmaic-review
// Companion to: deeptutor-review, open-notebook-review, surfsense-review, presenton-review
// Sources (all read 2026-12-25, no hands-on testing): open.maic.chat, GitHub README (EN/ZH), release v1.7.1 (2026-12-22),
// repository security advisories. No privacy-policy page on open.maic.chat (/privacy 404). No prices stated.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://github.com/THU-MAIC/OpenMAIC',
    nugget: {"angle": "turns a topic or document into an AI-taught class with a library you can host yourself", "fact": "OpenMAIC turns a topic or document into an AI-taught class, with a shared library you can host yourself.", "sourceUrl": "https://github.com/THU-MAIC/OpenMAIC#readme", "readDate": "2026-12-25"},
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    title: 'OpenMAIC Review: Turn a Topic Into an AI-Taught Class',
    seoTitle: 'OpenMAIC Review: Turn a Topic Into an AI-Taught Class',
    intro: 'OpenMAIC is an open-source, MIT-licensed platform from a team at Tsinghua University that turns a topic or document into an interactive class with AI teachers and classmates. This review is based on the [project website](https://open.maic.chat), the [repository](https://github.com/THU-MAIC/OpenMAIC), release notes and security advisories, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'OpenMAIC turns a topic or document into an AI-taught class with a shared library you can host yourself. Setup, access code and models.',
    twitterDescription: 'OpenMAIC turns a topic or document into an AI-taught class with a shared library you can host yourself. Setup, access code and models.',
    audience: 'Teachers, trainers and developers who want to host an AI classroom themselves and need to know the setup effort, which parts stay local and how to protect it.',
    readTime: '6 min read',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'OpenMAIC review',
    targetKeywords: [
      'openmaic review',
      'openmaic ollama',
      'openmaic install',
      'ai classroom open source',
      'is openmaic safe',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**OpenMAIC can be hosted on your own computer, but protect it before others can reach it: the [README](https://github.com/THU-MAIC/OpenMAIC#readme) says that without an access code anyone who can reach the port owns, edits and can delete the whole library.** **The Docker setup listens only on your own machine by default.**',
    quickAnswerTop: {
      en: {
        question: 'Can OpenMAIC run with local models?',
        answer: 'Yes. It lists Ollama, Lemonade for local language, speech and image models, and FunASR for local speech recognition. Cloud providers are also supported.',
        bullets: [
          'Latest release 1.7.1, dated 22 December 2026.',
          'Source setup needs Node.js 24 or newer and pnpm 10 or newer, or Docker.',
          'A hosted version runs at open.maic.chat.',
          'Exports lessons as PowerPoint, a single offline web page or a ZIP.',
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
        label: 'Before You Install OpenMAIC',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is OpenMAIC?',
        anchor: 'what-is-openmaic',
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
        label: 'Local Models and Data Flow',
        anchor: 'local-and-data',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'Limits and Cautions',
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
            text: 'OpenMAIC is a self-hostable app where several AI agents teach a lesson you generate from a topic or document.',
          },
          {
            type: 'plain-terms',
            text: 'You type a topic or upload a file; it builds slides, quizzes and simulations and AI characters present and discuss them.',
          },
        ],
        items: [
          'Maintenance: release 1.7.1 is dated 22 December 2026, so no stale-project warning applies.',
          'Sharing: set a long random access code before other people can reach your server.',
          'Updates: the repository lists published security advisories, so run the newest release.',
          'Setup: a developer-style installation with Node.js or Docker, not a one-click installer.',
          'Licence: MIT, with one bundled package under LGPL.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the website, repository, release notes and advisories read on 25 December 2026. PromptQuorum has not run OpenMAIC, so lesson quality is not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install OpenMAIC',
        content: '**Decide where it runs and who may reach it before you generate courses.**',
        items: [
          'What the demo does not show: the [README](https://github.com/THU-MAIC/OpenMAIC#readme) warns that an unprotected shared server lets visitors delete the library.',
          'Security history: the project has published [security advisories](https://github.com/THU-MAIC/OpenMAIC/security/advisories), some rated high or critical, each with a patched version. The [1.7.1 release](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1) says every deployment should upgrade.',
          'The hosted site is a separate service: your topics and files go to it, and we found no privacy-policy page there.',
          'Alternatives: [DeepTutor](/power-local-llm/deeptutor-review) for one-to-one tutoring or [Open Notebook](/power-local-llm/open-notebook-review) for notes from your sources.',
          'What this page adds: access protection, update advice and the local model options together.',
        ],
      },
      overview: {
        id: 'what-is-openmaic',
        title: 'What Is OpenMAIC?',
        content: [
          '**OpenMAIC, short for Open Multi-Agent Interactive Classroom, is a web application.** Code and releases are in the [THU-MAIC/OpenMAIC repository](https://github.com/THU-MAIC/OpenMAIC), and a hosted version runs at [open.maic.chat](https://open.maic.chat).',
          'It generates scenes such as slides, quizzes, simulations and project tasks, with AI teachers who speak and draw on a whiteboard. It can also be driven from agent tools through its own skill.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Self-hosting means Node.js from source or Docker Compose.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Hosted',
            Details: '[open.maic.chat](https://open.maic.chat)',
          },
          {
            Option: 'From source',
            Details: '`pnpm install`, copy `.env.example` to `.env.local`, `pnpm dev`',
          },
          {
            Option: 'Docker',
            Details: '`docker compose up --build` (app and PostgreSQL)',
          },
          {
            Option: 'Mac / Windows / Linux',
            Details: 'Through the source or Docker route',
          },
          {
            Option: 'Website',
            Details: '[open.maic.chat](https://open.maic.chat)',
          },
          {
            Option: 'Source code',
            Details: '[GitHub repository](https://github.com/THU-MAIC/OpenMAIC) (MIT)',
          },
          {
            Option: 'Privacy policy',
            Details: 'No page found on the website',
          },
        ],
        note: 'The Compose setup is a single-user installation on `127.0.0.1:3000`. To serve others, set `ACCESS_CODE` first; the README suggests at least 16 random characters.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**The functions below come from the project documentation.**',
        ],
        items: [
          '**Class generation.** A topic or document becomes slides, quizzes and interactive scenes.',
          '**AI teachers and classmates.** They talk, draw and discuss with the learner.',
          '**Exports.** PowerPoint, one offline HTML file or a classroom ZIP.',
          '**Video export.** MP4 through an extra render container.',
          '**Document parsing.** Optional MinerU, in the cloud or self-hosted.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'Local Models and Data Flow',
        content: [
          '**On your own server the data stays with you, but model calls go to whichever provider you configure.** With Ollama or Lemonade, text generation runs on your hardware; a cloud provider receives your prompts and material.',
          'Speech, images, video and document parsing are configured separately. Check each one if you want everything local.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'We found no privacy policy, and PromptQuorum has not inspected network traffic. The points above rest on the documentation.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Teachers and trainers** who want to prototype lessons on a topic.',
          '**Developers** comfortable with Node.js or Docker.',
          '**Local-model users** ready to set up Ollama or Lemonade.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limits and Cautions',
        items: [
          '**Technical setup.** There is no desktop installer.',
          '**Protection is on you.** Set an access code and limit network exposure.',
          '**Fast releases.** Upgrade notes include breaking changes.',
          '**Check the content.** Generated lessons can contain errors.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'Tool',
          'What it is',
          'Choose it when',
        ],
        rows: [
          {
            Tool: '[DeepTutor](/power-local-llm/deeptutor-review)',
            'What it is': 'One-to-one tutoring over your own material',
            'Choose it when': 'you want study plans rather than a class',
          },
          {
            Tool: '[Open Notebook](/power-local-llm/open-notebook-review)',
            'What it is': 'Source-based notebook',
            'Choose it when': 'you mainly take notes from documents',
          },
          {
            Tool: '[SurfSense](/power-local-llm/surfsense-review)',
            'What it is': 'Research workspace over your files',
            'Choose it when': 'you want search with citations',
          },
          {
            Tool: '[Presenton](/power-local-llm/presenton-review)',
            'What it is': 'Generates presentation decks',
            'Choose it when': 'you only need slides',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is OpenMAIC free?',
            a: 'The code is MIT licensed and free. A cloud model provider bills separately, and one bundled package is LGPL-licensed.',
          },
          {
            q: 'Does the interface support my language?',
            a: 'The repository includes interface translations such as Japanese, Korean, Arabic, Spanish, French, Portuguese and Chinese; we did not see German.',
          },
          {
            q: 'Is a GPU required?',
            a: 'Not by the app itself. Local models bring their own hardware needs.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'OpenMAIC is an ambitious, actively developed classroom generator that you can host yourself with local models. It asks more of you than a desktop app: a Node.js or Docker setup, an access code for any shared use and prompt upgrades given its advisory history. Review generated lessons before teaching with them.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[open.maic.chat](https://open.maic.chat) — project website, read 25 December 2026.',
          '[Repository README](https://github.com/THU-MAIC/OpenMAIC#readme) — setup, providers, access code.',
          '[Release 1.7.1](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1) — 22 December 2026.',
          '[Security advisories](https://github.com/THU-MAIC/OpenMAIC/security/advisories) — published issues and fixed versions.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[DeepTutor](/power-local-llm/deeptutor-review) — One-to-one tutoring over your own material',
          '[Open Notebook](/power-local-llm/open-notebook-review) — Source-based notebook',
          '[SurfSense](/power-local-llm/surfsense-review) — Research workspace over your files',
          '[Presenton](/power-local-llm/presenton-review) — Generates presentation decks',
          '[Local AI App Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'OpenMAIC Review: Turn a Topic Into an AI-Taught Class',
      description: 'OpenMAIC turns a topic or document into an AI-taught class with a shared library you can host yourself. Setup, access code and models.',
      url: 'https://www.promptquorum.com/power-local-llm/openmaic-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Advanced',
      about: [
        {
          '@type': 'Thing',
          name: 'OpenMAIC',
        },
        {
          '@type': 'Thing',
          name: 'AI classroom',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
      ],
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: [
          '.article-intro',
          '.key-takeaways',
        ],
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/openmaic-review',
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
          name: 'OpenMAIC Review',
          item: 'https://www.promptquorum.com/power-local-llm/openmaic-review',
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
    title: 'OpenMAIC im Check: Aus einem Thema wird eine KI-Klasse',
    seoTitle: 'OpenMAIC im Check: Aus einem Thema wird eine KI-Klasse',
    intro: 'OpenMAIC ist eine quelloffene Plattform unter MIT-Lizenz von einem Team der Tsinghua-Universität, die aus einem Thema oder Dokument eine interaktive Unterrichtsstunde mit KI-Lehrern und Mitschülern macht. Grundlage sind die [Projektwebsite](https://open.maic.chat), das [Repository](https://github.com/THU-MAIC/OpenMAIC), Release-Notizen und Sicherheitshinweise, gelesen am 25. Dezember 2026; PromptQuorum hat die Software weder installiert noch getestet.',
    metaDescription: 'OpenMAIC macht aus einem Thema oder Dokument eine von KI unterrichtete Klasse mit gemeinsamer Bibliothek zum Selbsthosten. Setup, Zugangscode und Modelle.',
    twitterDescription: 'OpenMAIC macht aus einem Thema oder Dokument eine von KI unterrichtete Klasse mit gemeinsamer Bibliothek zum Selbsthosten. Setup, Zugangscode und Modelle.',
    audience: 'Für Lehrkräfte, Trainer und Entwickler, die einen KI-Unterrichtsraum selbst hosten wollen und Aufwand, lokale Teile und Absicherung kennen müssen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'OpenMAIC review',
    targetKeywords: [
      'openmaic deutsch',
      'openmaic ollama',
      'openmaic installieren',
      'ki klassenzimmer open source',
      'ist openmaic sicher',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**OpenMAIC lässt sich auf dem eigenen Rechner hosten, doch sichern Sie es, bevor andere darauf zugreifen: Laut [README](https://github.com/THU-MAIC/OpenMAIC#readme) kann ohne Zugangscode jeder, der den Port erreicht, die ganze Bibliothek bearbeiten und löschen.** **Das Docker-Setup hört standardmäßig nur auf dem eigenen Gerät.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft OpenMAIC mit lokalen Modellen?',
        answer: 'Ja. Genannt werden Ollama, Lemonade für lokale Text-, Sprach- und Bildmodelle sowie FunASR für lokale Spracherkennung. Cloud-Anbieter sind ebenfalls möglich.',
        bullets: [
          'Aktuelle Version 1.7.1 vom 22. Dezember 2026.',
          'Aus dem Quellcode: Node.js ab 24 und pnpm ab 10, oder Docker.',
          'Eine gehostete Version läuft unter open.maic.chat.',
          'Export als PowerPoint, einzelne Offline-Webseite oder ZIP.',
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
        label: 'Vor der Installation von OpenMAIC',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist OpenMAIC?',
        anchor: 'what-is-openmaic',
      },
      {
        label: 'Herunterladen und installieren',
        anchor: 'get-it',
      },
      {
        label: 'Was es kann',
        anchor: 'key-features',
      },
      {
        label: 'Lokale Modelle und Datenfluss',
        anchor: 'local-and-data',
      },
      {
        label: 'Für wen es sich eignet',
        anchor: 'who-should-use',
      },
      {
        label: 'Grenzen und Vorsichtspunkte',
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
            text: 'OpenMAIC ist eine selbst hostbare App, in der mehrere KI-Agenten eine aus Thema oder Dokument erzeugte Lektion unterrichten.',
          },
          {
            type: 'plain-terms',
            text: 'Sie geben ein Thema ein oder laden eine Datei; die App baut Folien, Quiz und Simulationen, und KI-Figuren tragen sie vor.',
          },
        ],
        items: [
          'Pflege: Version 1.7.1 ist vom 22. Dezember 2026; eine Warnung wegen Stillstands ist nicht nötig.',
          'Teilen: Setzen Sie einen langen zufälligen Zugangscode, bevor andere Ihren Server erreichen.',
          'Updates: Das Repository listet veröffentlichte Sicherheitshinweise; nutzen Sie die neueste Version.',
          'Einrichtung: Installation mit Node.js oder Docker, kein Ein-Klick-Installer.',
          'Lizenz: MIT, ein mitgeliefertes Paket steht unter LGPL.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, Repository, Release-Notizen und Sicherheitshinweise, gelesen am 25. Dezember 2026. PromptQuorum hat OpenMAIC nicht ausgeführt; die Unterrichtsqualität ist nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von OpenMAIC',
        content: '**Legen Sie vor dem Erzeugen von Kursen fest, wo es läuft und wer zugreifen darf.**',
        items: [
          'Was die Demo nicht zeigt: Das [README](https://github.com/THU-MAIC/OpenMAIC#readme) warnt, dass auf einem ungeschützten Server Besucher die Bibliothek löschen können.',
          'Sicherheitshistorie: Das Projekt hat [Sicherheitshinweise](https://github.com/THU-MAIC/OpenMAIC/security/advisories) veröffentlicht, teils hoch oder kritisch eingestuft, jeweils mit korrigierter Version. Laut [Release 1.7.1](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1) sollte jede Installation aktualisieren.',
          'Die gehostete Seite ist ein eigener Dienst: Themen und Dateien gehen dorthin, und wir fanden dort keine Datenschutzerklärung.',
          'Alternativen: [DeepTutor](/de/power-local-llm/deeptutor-review) für Einzelbetreuung oder [Open Notebook](/de/power-local-llm/open-notebook-review) für Notizen aus Quellen.',
          'Was diese Seite ergänzt: Zugangsschutz, Update-Rat und lokale Modelle an einem Ort.',
        ],
      },
      overview: {
        id: 'what-is-openmaic',
        title: 'Was ist OpenMAIC?',
        content: [
          '**OpenMAIC, kurz für Open Multi-Agent Interactive Classroom, ist eine Webanwendung.** Code und Releases liegen im [Repository THU-MAIC/OpenMAIC](https://github.com/THU-MAIC/OpenMAIC), eine gehostete Version läuft unter [open.maic.chat](https://open.maic.chat).',
          'Sie erzeugt Szenen wie Folien, Quiz, Simulationen und Projektaufgaben mit KI-Lehrern, die sprechen und am Whiteboard zeichnen. Über einen eigenen Skill lässt sie sich auch aus Agenten-Werkzeugen steuern.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Herunterladen und installieren',
        content: [
          '**Selbst hosten heißt: Node.js aus dem Quellcode oder Docker Compose.**',
        ],
        columns: [
          'Option',
          'Angaben',
        ],
        rows: [
          {
            Option: 'Gehostet',
            Angaben: '[open.maic.chat](https://open.maic.chat)',
          },
          {
            Option: 'Aus Quellcode',
            Angaben: '`pnpm install`, `.env.example` nach `.env.local` kopieren, `pnpm dev`',
          },
          {
            Option: 'Docker',
            Angaben: '`docker compose up --build` (App und PostgreSQL)',
          },
          {
            Option: 'Mac / Windows / Linux',
            Angaben: 'Über Quellcode oder Docker',
          },
          {
            Option: 'Website',
            Angaben: '[open.maic.chat](https://open.maic.chat)',
          },
          {
            Option: 'Quellcode',
            Angaben: '[GitHub-Repository](https://github.com/THU-MAIC/OpenMAIC) (MIT)',
          },
          {
            Option: 'Datenschutzerklärung',
            Angaben: 'Keine Seite auf der Website gefunden',
          },
        ],
        note: 'Das Compose-Setup ist eine Einzelnutzer-Installation auf `127.0.0.1:3000`. Vor dem Öffnen für andere zuerst `ACCESS_CODE` setzen; das README rät zu mindestens 16 Zufallszeichen.',
      },
      features: {
        id: 'key-features',
        title: 'Was es kann',
        content: [
          '**Die folgenden Funktionen stammen aus der Projektdokumentation.**',
        ],
        items: [
          '**Unterricht erzeugen.** Aus Thema oder Dokument entstehen Folien, Quiz und interaktive Szenen.',
          '**KI-Lehrer und Mitschüler.** Sie sprechen, zeichnen und diskutieren mit.',
          '**Export.** PowerPoint, eine Offline-HTML-Datei oder ein Kurs-ZIP.',
          '**Videoexport.** MP4 über einen zusätzlichen Render-Container.',
          '**Dokumentanalyse.** Optional MinerU, in der Cloud oder selbst gehostet.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'Lokale Modelle und Datenfluss',
        content: [
          '**Auf eigenem Server bleiben die Daten bei Ihnen, Modellanfragen gehen aber zum eingestellten Anbieter.** Mit Ollama oder Lemonade läuft die Texterzeugung auf Ihrer Hardware; Cloud-Anbieter erhalten Prompts und Material.',
          'Sprache, Bilder, Video und Dokumentanalyse werden getrennt konfiguriert. Prüfen Sie jedes, wenn alles lokal bleiben soll.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Wir fanden keine Datenschutzerklärung; PromptQuorum hat den Netzwerkverkehr nicht untersucht. Die Angaben stützen sich auf die Dokumentation.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Lehrkräfte und Trainer**, die Lektionen zu Themen erproben wollen.',
          '**Entwickler**, die mit Node.js oder Docker zurechtkommen.',
          '**Nutzer lokaler Modelle**, die Ollama oder Lemonade einrichten.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Grenzen und Vorsichtspunkte',
        items: [
          '**Technische Einrichtung.** Kein Desktop-Installer.',
          '**Schutz ist Ihre Aufgabe.** Zugangscode setzen und Netzfreigabe begrenzen.',
          '**Schnelle Releases.** Upgrade-Hinweise nennen inkompatible Änderungen.',
          '**Inhalte prüfen.** Erzeugte Lektionen können Fehler enthalten.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Wettbewerber und Alternativen',
        columns: [
          'Tool',
          'Was es ist',
          'Sinnvoll, wenn',
        ],
        rows: [
          {
            Tool: '[DeepTutor](/de/power-local-llm/deeptutor-review)',
            'Was es ist': 'Einzeltutor über Ihr Material',
            'Sinnvoll, wenn': 'Sie Lernpläne statt Unterricht wollen',
          },
          {
            Tool: '[Open Notebook](/de/power-local-llm/open-notebook-review)',
            'Was es ist': 'Quellenbasiertes Notizbuch',
            'Sinnvoll, wenn': 'Sie vor allem aus Dokumenten notieren',
          },
          {
            Tool: '[SurfSense](/de/power-local-llm/surfsense-review)',
            'Was es ist': 'Recherchebereich über Ihre Dateien',
            'Sinnvoll, wenn': 'Sie Suche mit Belegen wollen',
          },
          {
            Tool: '[Presenton](/de/power-local-llm/presenton-review)',
            'Was es ist': 'Erzeugt Präsentationsfolien',
            'Sinnvoll, wenn': 'Sie nur Folien brauchen',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist OpenMAIC kostenlos?',
            a: 'Der Code ist unter MIT kostenlos. Cloud-Modellanbieter rechnen separat ab; ein mitgeliefertes Paket steht unter LGPL.',
          },
          {
            q: 'Gibt es eine deutsche Oberfläche?',
            a: 'Im Repository liegen Übersetzungen unter anderem für Japanisch, Koreanisch, Arabisch, Spanisch, Französisch, Portugiesisch und Chinesisch; Deutsch haben wir nicht gesehen.',
          },
          {
            q: 'Braucht man eine GPU?',
            a: 'Die App selbst nicht. Lokale Modelle haben eigene Hardwareanforderungen.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'OpenMAIC ist ein ehrgeiziger, aktiv entwickelter Unterrichtsgenerator, den Sie mit lokalen Modellen selbst hosten können. Er verlangt mehr als eine Desktop-App: Node.js- oder Docker-Setup, Zugangscode bei gemeinsamer Nutzung und zügige Updates angesichts der Sicherheitshinweise. Prüfen Sie erzeugte Lektionen vor dem Unterricht.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[open.maic.chat](https://open.maic.chat) — Projektwebsite, gelesen am 25. Dezember 2026.',
          '[README](https://github.com/THU-MAIC/OpenMAIC#readme) — Einrichtung, Anbieter, Zugangscode.',
          '[Release 1.7.1](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1) — 22. Dezember 2026.',
          '[Sicherheitshinweise](https://github.com/THU-MAIC/OpenMAIC/security/advisories) — veröffentlichte Lücken und Versionen.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[DeepTutor](/de/power-local-llm/deeptutor-review) — Einzeltutor über Ihr Material',
          '[Open Notebook](/de/power-local-llm/open-notebook-review) — Quellenbasiertes Notizbuch',
          '[SurfSense](/de/power-local-llm/surfsense-review) — Recherchebereich über Ihre Dateien',
          '[Presenton](/de/power-local-llm/presenton-review) — Erzeugt Präsentationsfolien',
          '[Verzeichnis lokaler KI-Apps](/de/directory) — der gesamte Katalog lokaler KI-Werkzeuge.',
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
    title: 'OpenMAIC : un sujet devient un cours donné par l’IA',
    seoTitle: 'OpenMAIC : un sujet devient un cours donné par l’IA',
    intro: 'OpenMAIC est une plateforme open source sous licence MIT, créée par une équipe de l’université Tsinghua, qui transforme un thème ou un document en cours interactif avec professeurs et camarades IA. Cet avis s’appuie sur le [site du projet](https://open.maic.chat), le [dépôt](https://github.com/THU-MAIC/OpenMAIC), les notes de version et les avis de sécurité lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'OpenMAIC transforme un sujet ou un document en cours enseigné par l’IA, avec une bibliothèque partagée auto-hébergeable.',
    twitterDescription: 'OpenMAIC transforme un sujet ou un document en cours enseigné par l’IA, avec une bibliothèque partagée auto-hébergeable.',
    audience: 'Enseignants, formateurs et développeurs qui veulent héberger une classe IA et connaître l’effort, ce qui reste local et comment la protéger.',
    readTime: '6 min de lecture',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'OpenMAIC review',
    targetKeywords: [
      'openmaic avis',
      'openmaic ollama',
      'installer openmaic',
      'classe ia open source',
      'openmaic est-il sûr',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**OpenMAIC s’héberge sur votre ordinateur, mais protégez-le avant d’ouvrir l’accès : selon le [README](https://github.com/THU-MAIC/OpenMAIC#readme), sans code d’accès toute personne qui atteint le port peut modifier et supprimer toute la bibliothèque.** **L’installation Docker n’écoute par défaut que sur votre machine.**',
    quickAnswerTop: {
      fr: {
        question: 'OpenMAIC fonctionne-t-il avec des modèles locaux ?',
        answer: 'Oui. La documentation cite Ollama, Lemonade pour le texte, la voix et l’image en local, et FunASR pour la reconnaissance vocale. Le cloud est aussi possible.',
        bullets: [
          'Dernière version 1.7.1, datée du 22 décembre 2026.',
          'Depuis les sources : Node.js 24 ou plus et pnpm 10 ou plus, ou Docker.',
          'Une version hébergée tourne sur open.maic.chat.',
          'Exporte en PowerPoint, page web hors ligne ou ZIP.',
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
        label: 'Avant d’installer OpenMAIC',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que OpenMAIC ?',
        anchor: 'what-is-openmaic',
      },
      {
        label: 'Obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Ce qu’il fait',
        anchor: 'key-features',
      },
      {
        label: 'Modèles locaux et flux de données',
        anchor: 'local-and-data',
      },
      {
        label: 'À qui il convient',
        anchor: 'who-should-use',
      },
      {
        label: 'Limites et précautions',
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
            text: 'OpenMAIC est une application auto-hébergeable où des agents IA enseignent une leçon créée à partir d’un thème ou document.',
          },
          {
            type: 'plain-terms',
            text: 'Vous saisissez un sujet ou déposez un fichier ; l’application crée diapos, quiz et simulations que des personnages IA présentent.',
          },
        ],
        items: [
          'Entretien : la version 1.7.1 date du 22 décembre 2026 ; aucune alerte d’abandon.',
          'Partage : définissez un long code aléatoire avant d’exposer le serveur.',
          'Mises à jour : le dépôt publie des avis de sécurité, utilisez la dernière version.',
          'Installation : Node.js ou Docker, pas d’installateur en un clic.',
          'Licence : MIT, avec un paquet inclus sous LGPL.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après le site, le dépôt, les notes de version et les avis lus le 25 décembre 2026. PromptQuorum n’a pas exécuté OpenMAIC et ne juge pas la qualité des cours.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer OpenMAIC',
        content: '**Décidez où il tourne et qui y accède avant de créer des cours.**',
        items: [
          'Ce que la démo ne montre pas : le [README](https://github.com/THU-MAIC/OpenMAIC#readme) avertit qu’un serveur partagé non protégé permet de supprimer la bibliothèque.',
          'Historique de sécurité : le projet a publié des [avis](https://github.com/THU-MAIC/OpenMAIC/security/advisories), certains élevés ou critiques, chacun avec une version corrigée. La [version 1.7.1](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1) demande à toute installation de se mettre à jour.',
          'Le site hébergé est un service distinct : vos sujets et fichiers y sont envoyés, et nous n’y avons trouvé aucune politique de confidentialité.',
          'Alternatives : [DeepTutor](/fr/power-local-llm/deeptutor-review) pour un tutorat individuel ou [Open Notebook](/fr/power-local-llm/open-notebook-review) pour des notes sur sources.',
          'Ce que cette page ajoute : protection, mises à jour et modèles locaux réunis.',
        ],
      },
      overview: {
        id: 'what-is-openmaic',
        title: 'Qu’est-ce que OpenMAIC ?',
        content: [
          '**OpenMAIC, pour Open Multi-Agent Interactive Classroom, est une application web.** Code et versions sont dans le [dépôt THU-MAIC/OpenMAIC](https://github.com/THU-MAIC/OpenMAIC), une version hébergée sur [open.maic.chat](https://open.maic.chat).',
          'Elle génère diapos, quiz, simulations et projets avec des professeurs IA qui parlent et dessinent au tableau. Une compétence dédiée permet aussi de la piloter depuis des agents.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir',
        content: [
          '**S’auto-héberger passe par Node.js depuis les sources ou Docker Compose.**',
        ],
        columns: [
          'Option',
          'Détails',
        ],
        rows: [
          {
            Option: 'Hébergé',
            Détails: '[open.maic.chat](https://open.maic.chat)',
          },
          {
            Option: 'Sources',
            Détails: '`pnpm install`, copier `.env.example` en `.env.local`, `pnpm dev`',
          },
          {
            Option: 'Docker',
            Détails: '`docker compose up --build` (application et PostgreSQL)',
          },
          {
            Option: 'Mac / Windows / Linux',
            Détails: 'Par les sources ou Docker',
          },
          {
            Option: 'Site web',
            Détails: '[open.maic.chat](https://open.maic.chat)',
          },
          {
            Option: 'Code source',
            Détails: '[dépôt GitHub](https://github.com/THU-MAIC/OpenMAIC) (MIT)',
          },
          {
            Option: 'Politique de confidentialité',
            Détails: 'Aucune page trouvée sur le site',
          },
        ],
        note: 'La configuration Compose est mono-utilisateur sur `127.0.0.1:3000`. Avant d’ouvrir à d’autres, définissez `ACCESS_CODE` ; le README conseille au moins 16 caractères aléatoires.',
      },
      features: {
        id: 'key-features',
        title: 'Ce qu’il fait',
        content: [
          '**Les fonctions ci-dessous viennent de la documentation.**',
        ],
        items: [
          '**Génération de cours.** Un thème ou document devient diapos, quiz et scènes interactives.',
          '**Professeurs et camarades IA.** Ils parlent, dessinent et discutent.',
          '**Exports.** PowerPoint, un fichier HTML hors ligne ou un ZIP de classe.',
          '**Vidéo.** MP4 via un conteneur de rendu supplémentaire.',
          '**Analyse de documents.** MinerU facultatif, dans le cloud ou auto-hébergé.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'Modèles locaux et flux de données',
        content: [
          '**Sur votre serveur, les données restent chez vous, mais les requêtes vont au fournisseur configuré.** Avec Ollama ou Lemonade, le texte est généré sur votre matériel ; un fournisseur cloud reçoit prompts et documents.',
          'Voix, images, vidéo et analyse de documents se configurent séparément. Vérifiez chacun pour rester en local.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Aucune politique de confidentialité trouvée ; PromptQuorum n’a pas inspecté le trafic. Ces points reposent sur la documentation.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Enseignants et formateurs** qui veulent prototyper des leçons.',
          '**Développeurs** à l’aise avec Node.js ou Docker.',
          '**Utilisateurs de modèles locaux** prêts à configurer Ollama ou Lemonade.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limites et précautions',
        items: [
          '**Installation technique.** Pas d’installateur de bureau.',
          '**La protection vous revient.** Code d’accès et exposition réseau limitée.',
          '**Versions rapprochées.** Les notes signalent des changements incompatibles.',
          '**Vérifiez le contenu.** Les cours générés peuvent contenir des erreurs.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Outil',
          'Ce que c’est',
          'À choisir si',
        ],
        rows: [
          {
            Outil: '[DeepTutor](/fr/power-local-llm/deeptutor-review)',
            'Ce que c’est': 'Tutorat individuel sur vos documents',
            'À choisir si': 'vous voulez des parcours plutôt qu’un cours',
          },
          {
            Outil: '[Open Notebook](/fr/power-local-llm/open-notebook-review)',
            'Ce que c’est': 'Carnet fondé sur des sources',
            'À choisir si': 'vous prenez surtout des notes',
          },
          {
            Outil: '[SurfSense](/fr/power-local-llm/surfsense-review)',
            'Ce que c’est': 'Espace de recherche sur vos fichiers',
            'À choisir si': 'vous voulez des citations',
          },
          {
            Outil: '[Presenton](/fr/power-local-llm/presenton-review)',
            'Ce que c’est': 'Génère des présentations',
            'À choisir si': 'vous n’avez besoin que de diapos',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'OpenMAIC est-il gratuit ?',
            a: 'Le code est gratuit sous MIT. Un fournisseur cloud facture à part ; un paquet inclus est sous LGPL.',
          },
          {
            q: 'L’interface existe-t-elle en français ?',
            a: 'Le dépôt contient des traductions dont le français, le japonais, le coréen, l’arabe, l’espagnol, le portugais et le chinois ; pas d’allemand vu.',
          },
          {
            q: 'Faut-il une carte graphique ?',
            a: 'Pas pour l’application elle-même. Les modèles locaux ont leurs propres besoins.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'OpenMAIC est un générateur de cours ambitieux et activement développé, auto-hébergeable avec des modèles locaux. Il demande plus qu’une application de bureau : Node.js ou Docker, un code d’accès pour tout partage et des mises à jour rapides vu les avis de sécurité. Relisez les leçons avant de les utiliser.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[open.maic.chat](https://open.maic.chat) — site du projet, lu le 25 décembre 2026.',
          '[README](https://github.com/THU-MAIC/OpenMAIC#readme) — installation, fournisseurs, code d’accès.',
          '[Version 1.7.1](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1) — 22 décembre 2026.',
          '[Avis de sécurité](https://github.com/THU-MAIC/OpenMAIC/security/advisories) — failles publiées et versions corrigées.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[DeepTutor](/fr/power-local-llm/deeptutor-review) — Tutorat individuel sur vos documents',
          '[Open Notebook](/fr/power-local-llm/open-notebook-review) — Carnet fondé sur des sources',
          '[SurfSense](/fr/power-local-llm/surfsense-review) — Espace de recherche sur vos fichiers',
          '[Presenton](/fr/power-local-llm/presenton-review) — Génère des présentations',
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
    title: 'OpenMAIC: un tema se convierte en una clase de IA',
    seoTitle: 'OpenMAIC: un tema se convierte en una clase de IA',
    intro: 'OpenMAIC es una plataforma de código abierto con licencia MIT, de un equipo de la Universidad Tsinghua, que convierte un tema o documento en una clase interactiva con profesores y compañeros de IA. Esta reseña se basa en la [web del proyecto](https://open.maic.chat), el [repositorio](https://github.com/THU-MAIC/OpenMAIC), las notas de versión y los avisos de seguridad leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'OpenMAIC convierte un tema o documento en una clase impartida por IA, con una biblioteca compartida que puedes alojar tú.',
    twitterDescription: 'OpenMAIC convierte un tema o documento en una clase impartida por IA, con una biblioteca compartida que puedes alojar tú.',
    audience: 'Docentes, formadores y desarrolladores que quieren alojar un aula de IA y conocer el esfuerzo, qué queda en local y cómo protegerla.',
    readTime: '6 min de lectura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'OpenMAIC review',
    targetKeywords: [
      'openmaic español',
      'openmaic ollama',
      'instalar openmaic',
      'aula ia código abierto',
      'es seguro openmaic',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**OpenMAIC puede alojarse en tu equipo, pero protégelo antes de que otros accedan: según el [README](https://github.com/THU-MAIC/OpenMAIC#readme), sin código de acceso cualquiera que llegue al puerto puede editar y borrar toda la biblioteca.** **La instalación Docker solo escucha en tu equipo por defecto.**',
    quickAnswerTop: {
      es: {
        question: '¿OpenMAIC funciona con modelos locales?',
        answer: 'Sí. La documentación cita Ollama, Lemonade para texto, voz e imagen en local y FunASR para reconocimiento de voz. También admite la nube.',
        bullets: [
          'Última versión 1.7.1, del 22 de diciembre de 2026.',
          'Desde el código: Node.js 24 o superior y pnpm 10 o superior, o Docker.',
          'Hay una versión alojada en open.maic.chat.',
          'Exporta a PowerPoint, una página web sin conexión o ZIP.',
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
        label: 'Antes de instalar OpenMAIC',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es OpenMAIC?',
        anchor: 'what-is-openmaic',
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
        label: 'Modelos locales y flujo de datos',
        anchor: 'local-and-data',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
      },
      {
        label: 'Límites y precauciones',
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
            text: 'OpenMAIC es una app autoalojable en la que agentes de IA imparten una lección creada a partir de un tema o documento.',
          },
          {
            type: 'plain-terms',
            text: 'Escribes un tema o subes un archivo; crea diapositivas, cuestionarios y simulaciones que personajes de IA presentan.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.7.1 es del 22 de diciembre de 2026; no hace falta aviso de abandono.',
          'Compartir: define un código largo y aleatorio antes de exponer el servidor.',
          'Actualizaciones: el repositorio publica avisos de seguridad, usa la última versión.',
          'Instalación: Node.js o Docker, sin instalador de un clic.',
          'Licencia: MIT, con un paquete incluido bajo LGPL.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la web, el repositorio, las notas de versión y los avisos leídos el 25 de diciembre de 2026. PromptQuorum no lo ha ejecutado y no valora la calidad de las clases.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar OpenMAIC',
        content: '**Decide dónde se ejecuta y quién accede antes de generar cursos.**',
        items: [
          'Lo que la demo no muestra: el [README](https://github.com/THU-MAIC/OpenMAIC#readme) advierte que un servidor compartido sin protección permite borrar la biblioteca.',
          'Historial de seguridad: el proyecto ha publicado [avisos](https://github.com/THU-MAIC/OpenMAIC/security/advisories), algunos altos o críticos, cada uno con versión corregida. La [versión 1.7.1](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1) pide actualizar a toda instalación.',
          'El sitio alojado es un servicio aparte: tus temas y archivos se envían allí y no hallamos política de privacidad.',
          'Alternativas: [DeepTutor](/es/power-local-llm/deeptutor-review) para tutoría individual u [Open Notebook](/es/power-local-llm/open-notebook-review) para notas sobre fuentes.',
          'Lo que aporta esta página: protección, actualizaciones y modelos locales juntos.',
        ],
      },
      overview: {
        id: 'what-is-openmaic',
        title: '¿Qué es OpenMAIC?',
        content: [
          '**OpenMAIC, de Open Multi-Agent Interactive Classroom, es una aplicación web.** El código está en el [repositorio THU-MAIC/OpenMAIC](https://github.com/THU-MAIC/OpenMAIC) y hay una versión alojada en [open.maic.chat](https://open.maic.chat).',
          'Genera diapositivas, cuestionarios, simulaciones y proyectos con profesores de IA que hablan y dibujan en la pizarra. Una habilidad propia permite manejarlo desde agentes.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Autoalojarlo requiere Node.js desde el código o Docker Compose.**',
        ],
        columns: [
          'Opción',
          'Detalles',
        ],
        rows: [
          {
            Opción: 'Alojado',
            Detalles: '[open.maic.chat](https://open.maic.chat)',
          },
          {
            Opción: 'Desde código',
            Detalles: '`pnpm install`, copiar `.env.example` a `.env.local`, `pnpm dev`',
          },
          {
            Opción: 'Docker',
            Detalles: '`docker compose up --build` (app y PostgreSQL)',
          },
          {
            Opción: 'Mac / Windows / Linux',
            Detalles: 'Por código o Docker',
          },
          {
            Opción: 'Sitio web',
            Detalles: '[open.maic.chat](https://open.maic.chat)',
          },
          {
            Opción: 'Código fuente',
            Detalles: '[repositorio en GitHub](https://github.com/THU-MAIC/OpenMAIC) (MIT)',
          },
          {
            Opción: 'Política de privacidad',
            Detalles: 'No se encontró página en el sitio',
          },
        ],
        note: 'La configuración Compose es de un solo usuario en `127.0.0.1:3000`. Antes de abrirla a otros define `ACCESS_CODE`; el README aconseja al menos 16 caracteres aleatorios.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**Las funciones siguientes proceden de la documentación.**',
        ],
        items: [
          '**Generación de clases.** Un tema o documento se convierte en diapositivas, cuestionarios y escenas.',
          '**Profesores y compañeros de IA.** Hablan, dibujan y debaten.',
          '**Exportación.** PowerPoint, un HTML sin conexión o un ZIP de clase.',
          '**Vídeo.** MP4 mediante un contenedor de render adicional.',
          '**Análisis de documentos.** MinerU opcional, en la nube o autoalojado.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'Modelos locales y flujo de datos',
        content: [
          '**En tu servidor los datos quedan contigo, pero las llamadas van al proveedor configurado.** Con Ollama o Lemonade el texto se genera en tu hardware; un proveedor en la nube recibe tus prompts y material.',
          'Voz, imágenes, vídeo y análisis se configuran aparte. Revísalos si quieres todo en local.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No hallamos política de privacidad y PromptQuorum no ha analizado el tráfico. Estos puntos se basan en la documentación.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Docentes y formadores** que quieren probar lecciones.',
          '**Desarrolladores** cómodos con Node.js o Docker.',
          '**Usuarios de modelos locales** dispuestos a configurar Ollama o Lemonade.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Límites y precauciones',
        items: [
          '**Instalación técnica.** Sin instalador de escritorio.',
          '**La protección es tuya.** Código de acceso y red limitada.',
          '**Versiones frecuentes.** Las notas incluyen cambios incompatibles.',
          '**Revisa el contenido.** Las lecciones pueden contener errores.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'Herramienta',
          'Qué es',
          'Elígelo si',
        ],
        rows: [
          {
            Herramienta: '[DeepTutor](/es/power-local-llm/deeptutor-review)',
            'Qué es': 'Tutoría individual sobre tus materiales',
            'Elígelo si': 'quieres planes de estudio en vez de clases',
          },
          {
            Herramienta: '[Open Notebook](/es/power-local-llm/open-notebook-review)',
            'Qué es': 'Cuaderno basado en fuentes',
            'Elígelo si': 'sobre todo tomas notas',
          },
          {
            Herramienta: '[SurfSense](/es/power-local-llm/surfsense-review)',
            'Qué es': 'Espacio de investigación sobre tus archivos',
            'Elígelo si': 'quieres búsqueda con citas',
          },
          {
            Herramienta: '[Presenton](/es/power-local-llm/presenton-review)',
            'Qué es': 'Genera presentaciones',
            'Elígelo si': 'solo necesitas diapositivas',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿OpenMAIC es gratis?',
            a: 'El código es gratuito bajo MIT. Los proveedores en la nube cobran aparte; un paquete incluido es LGPL.',
          },
          {
            q: '¿La interfaz está en español?',
            a: 'El repositorio incluye traducciones como español, japonés, coreano, árabe, francés, portugués y chino; no vimos alemán.',
          },
          {
            q: '¿Hace falta una GPU?',
            a: 'La app en sí no. Los modelos locales tienen sus requisitos.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'OpenMAIC es un generador de clases ambicioso y en desarrollo activo que puedes alojar con modelos locales. Exige más que una app de escritorio: Node.js o Docker, código de acceso para compartir y actualizaciones rápidas dado su historial de avisos. Revisa las lecciones antes de usarlas.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[open.maic.chat](https://open.maic.chat) — web del proyecto, leída el 25 de diciembre de 2026.',
          '[README](https://github.com/THU-MAIC/OpenMAIC#readme) — instalación, proveedores, acceso.',
          '[Versión 1.7.1](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1) — 22 de diciembre de 2026.',
          '[Avisos de seguridad](https://github.com/THU-MAIC/OpenMAIC/security/advisories) — fallos publicados y versiones.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[DeepTutor](/es/power-local-llm/deeptutor-review) — Tutoría individual sobre tus materiales',
          '[Open Notebook](/es/power-local-llm/open-notebook-review) — Cuaderno basado en fuentes',
          '[SurfSense](/es/power-local-llm/surfsense-review) — Espacio de investigación sobre tus archivos',
          '[Presenton](/es/power-local-llm/presenton-review) — Genera presentaciones',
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
    title: 'OpenMAIC: um tema vira uma aula dada por IA',
    seoTitle: 'OpenMAIC: um tema vira uma aula dada por IA',
    intro: 'O OpenMAIC é uma plataforma de código aberto sob licença MIT, de uma equipe da Universidade Tsinghua, que transforma um tema ou documento em aula interativa com professores e colegas de IA. Esta análise se baseia no [site do projeto](https://open.maic.chat), no [repositório](https://github.com/THU-MAIC/OpenMAIC), nas notas de versão e nos avisos de segurança lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'OpenMAIC transforma um tema ou documento em uma aula ensinada por IA, com biblioteca compartilhada que você pode hospedar.',
    twitterDescription: 'OpenMAIC transforma um tema ou documento em uma aula ensinada por IA, com biblioteca compartilhada que você pode hospedar.',
    audience: 'Professores, instrutores e desenvolvedores que querem hospedar uma sala de aula com IA e entender o esforço, o que fica local e como protegê-la.',
    readTime: '6 min de leitura',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'OpenMAIC review',
    targetKeywords: [
      'openmaic português',
      'openmaic ollama',
      'instalar openmaic',
      'sala de aula ia código aberto',
      'openmaic é seguro',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O OpenMAIC pode ser hospedado no seu computador, mas proteja-o antes que outros acessem: segundo o [README](https://github.com/THU-MAIC/OpenMAIC#readme), sem código de acesso qualquer pessoa que alcance a porta pode editar e apagar toda a biblioteca.** **A instalação Docker escuta só na sua máquina por padrão.**',
    quickAnswerTop: {
      pt: {
        question: 'O OpenMAIC funciona com modelos locais?',
        answer: 'Sim. A documentação cita Ollama, Lemonade para texto, voz e imagem locais e FunASR para reconhecimento de fala. A nuvem também é aceita.',
        bullets: [
          'Versão mais recente 1.7.1, de 22 de dezembro de 2026.',
          'Pelo código: Node.js 24 ou superior e pnpm 10 ou superior, ou Docker.',
          'Há uma versão hospedada em open.maic.chat.',
          'Exporta para PowerPoint, página web offline ou ZIP.',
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
        label: 'Antes de instalar o OpenMAIC',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o OpenMAIC?',
        anchor: 'what-is-openmaic',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'O que faz',
        anchor: 'key-features',
      },
      {
        label: 'Modelos locais e fluxo de dados',
        anchor: 'local-and-data',
      },
      {
        label: 'Para quem é',
        anchor: 'who-should-use',
      },
      {
        label: 'Limites e cuidados',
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
            text: 'O OpenMAIC é um app auto-hospedável em que agentes de IA dão uma aula criada a partir de um tema ou documento.',
          },
          {
            type: 'plain-terms',
            text: 'Você digita um tema ou envia um arquivo; ele cria slides, quizzes e simulações apresentados por personagens de IA.',
          },
        ],
        items: [
          'Manutenção: a versão 1.7.1 é de 22 de dezembro de 2026; não há alerta de abandono.',
          'Compartilhamento: defina um código longo e aleatório antes de expor o servidor.',
          'Atualizações: o repositório publica avisos de segurança, use a versão mais nova.',
          'Instalação: Node.js ou Docker, sem instalador de um clique.',
          'Licença: MIT, com um pacote incluído sob LGPL.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no site, no repositório, nas notas de versão e nos avisos lidos em 25 de dezembro de 2026. A PromptQuorum não o executou e não avalia a qualidade das aulas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o OpenMAIC',
        content: '**Decida onde ele roda e quem acessa antes de gerar cursos.**',
        items: [
          'O que a demonstração não mostra: o [README](https://github.com/THU-MAIC/OpenMAIC#readme) avisa que um servidor compartilhado sem proteção permite apagar a biblioteca.',
          'Histórico de segurança: o projeto publicou [avisos](https://github.com/THU-MAIC/OpenMAIC/security/advisories), alguns altos ou críticos, cada um com versão corrigida. A [versão 1.7.1](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1) pede que toda instalação atualize.',
          'O site hospedado é um serviço à parte: seus temas e arquivos vão para lá e não achamos política de privacidade.',
          'Alternativas: [DeepTutor](/pt/power-local-llm/deeptutor-review) para tutoria individual ou [Open Notebook](/pt/power-local-llm/open-notebook-review) para notas sobre fontes.',
          'O que esta página acrescenta: proteção, atualizações e modelos locais juntos.',
        ],
      },
      overview: {
        id: 'what-is-openmaic',
        title: 'O que é o OpenMAIC?',
        content: [
          '**OpenMAIC, de Open Multi-Agent Interactive Classroom, é uma aplicação web.** O código está no [repositório THU-MAIC/OpenMAIC](https://github.com/THU-MAIC/OpenMAIC) e há uma versão hospedada em [open.maic.chat](https://open.maic.chat).',
          'Gera slides, quizzes, simulações e projetos com professores de IA que falam e desenham no quadro. Uma skill própria permite usá-lo a partir de agentes.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Auto-hospedar exige Node.js a partir do código ou Docker Compose.**',
        ],
        columns: [
          'Opção',
          'Detalhes',
        ],
        rows: [
          {
            Opção: 'Hospedado',
            Detalhes: '[open.maic.chat](https://open.maic.chat)',
          },
          {
            Opção: 'Pelo código',
            Detalhes: '`pnpm install`, copiar `.env.example` para `.env.local`, `pnpm dev`',
          },
          {
            Opção: 'Docker',
            Detalhes: '`docker compose up --build` (app e PostgreSQL)',
          },
          {
            Opção: 'Mac / Windows / Linux',
            Detalhes: 'Pelo código ou Docker',
          },
          {
            Opção: 'Site',
            Detalhes: '[open.maic.chat](https://open.maic.chat)',
          },
          {
            Opção: 'Código-fonte',
            Detalhes: '[repositório no GitHub](https://github.com/THU-MAIC/OpenMAIC) (MIT)',
          },
          {
            Opção: 'Política de privacidade',
            Detalhes: 'Nenhuma página encontrada no site',
          },
        ],
        note: 'A configuração Compose é de um só usuário em `127.0.0.1:3000`. Antes de abrir para outros, defina `ACCESS_CODE`; o README sugere pelo menos 16 caracteres aleatórios.',
      },
      features: {
        id: 'key-features',
        title: 'O que faz',
        content: [
          '**As funções abaixo vêm da documentação.**',
        ],
        items: [
          '**Geração de aulas.** Um tema ou documento vira slides, quizzes e cenas interativas.',
          '**Professores e colegas de IA.** Falam, desenham e debatem.',
          '**Exportação.** PowerPoint, um HTML offline ou um ZIP da turma.',
          '**Vídeo.** MP4 por um contêiner de renderização extra.',
          '**Análise de documentos.** MinerU opcional, na nuvem ou auto-hospedado.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'Modelos locais e fluxo de dados',
        content: [
          '**No seu servidor os dados ficam com você, mas as chamadas vão ao provedor configurado.** Com Ollama ou Lemonade o texto é gerado no seu hardware; um provedor na nuvem recebe prompts e material.',
          'Voz, imagens, vídeo e análise são configurados à parte. Confira cada um para manter tudo local.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Não achamos política de privacidade e a PromptQuorum não inspecionou o tráfego. Esses pontos vêm da documentação.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Professores e instrutores** que querem testar aulas.',
          '**Desenvolvedores** à vontade com Node.js ou Docker.',
          '**Quem usa modelos locais** e configura Ollama ou Lemonade.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limites e cuidados',
        items: [
          '**Instalação técnica.** Sem instalador de desktop.',
          '**A proteção é sua.** Código de acesso e rede limitada.',
          '**Versões frequentes.** As notas trazem mudanças incompatíveis.',
          '**Revise o conteúdo.** As aulas podem ter erros.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'Ferramenta',
          'O que é',
          'Escolha se',
        ],
        rows: [
          {
            Ferramenta: '[DeepTutor](/pt/power-local-llm/deeptutor-review)',
            'O que é': 'Tutoria individual sobre seu material',
            'Escolha se': 'quer planos de estudo em vez de aula',
          },
          {
            Ferramenta: '[Open Notebook](/pt/power-local-llm/open-notebook-review)',
            'O que é': 'Caderno baseado em fontes',
            'Escolha se': 'você mais anota',
          },
          {
            Ferramenta: '[SurfSense](/pt/power-local-llm/surfsense-review)',
            'O que é': 'Espaço de pesquisa sobre arquivos',
            'Escolha se': 'quer busca com citações',
          },
          {
            Ferramenta: '[Presenton](/pt/power-local-llm/presenton-review)',
            'O que é': 'Gera apresentações',
            'Escolha se': 'precisa só de slides',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O OpenMAIC é gratuito?',
            a: 'O código é gratuito sob MIT. Provedores na nuvem cobram à parte; um pacote incluído é LGPL.',
          },
          {
            q: 'A interface existe em português?',
            a: 'O repositório traz traduções como português, japonês, coreano, árabe, espanhol, francês e chinês; não vimos alemão.',
          },
          {
            q: 'Precisa de GPU?',
            a: 'O app em si não. Modelos locais têm seus requisitos.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O OpenMAIC é um gerador de aulas ambicioso e em desenvolvimento ativo que você pode hospedar com modelos locais. Exige mais que um app de desktop: Node.js ou Docker, código de acesso para compartilhar e atualizações rápidas diante dos avisos. Revise as aulas antes de usar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[open.maic.chat](https://open.maic.chat) — site do projeto, lido em 25 de dezembro de 2026.',
          '[README](https://github.com/THU-MAIC/OpenMAIC#readme) — instalação, provedores, acesso.',
          '[Versão 1.7.1](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1) — 22 de dezembro de 2026.',
          '[Avisos de segurança](https://github.com/THU-MAIC/OpenMAIC/security/advisories) — falhas publicadas e versões.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[DeepTutor](/pt/power-local-llm/deeptutor-review) — Tutoria individual sobre seu material',
          '[Open Notebook](/pt/power-local-llm/open-notebook-review) — Caderno baseado em fontes',
          '[SurfSense](/pt/power-local-llm/surfsense-review) — Espaço de pesquisa sobre arquivos',
          '[Presenton](/pt/power-local-llm/presenton-review) — Gera apresentações',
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
    title: 'OpenMAIC：テーマからAIが教える授業を作成',
    seoTitle: 'OpenMAIC：テーマからAIが教える授業を作成',
    intro: 'OpenMAICは清華大学のチームによるMITライセンスのオープンソース基盤で、テーマや資料からAIの先生と同級生が登場する対話型の授業を作ります。[公式サイト](https://open.maic.chat)、[リポジトリ](https://github.com/THU-MAIC/OpenMAIC)、リリースノート、セキュリティ勧告を2026年12月25日に確認して書いています。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'OpenMAICは、テーマや文書をAIが教える授業に変え、自前で運用できる共有ライブラリを備えます。セットアップ、アクセスコード、モデルを解説します。',
    twitterDescription: 'OpenMAICは、テーマや文書をAIが教える授業に変え、自前で運用できる共有ライブラリを備えます。セットアップ、アクセスコード、モデルを解説します。',
    audience: 'AI授業を自分で設置したい教員、研修担当者、開発者で、手間、ローカルで済む部分、守り方を知りたい方向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'OpenMAIC review',
    targetKeywords: [
      'openmaic 使い方',
      'openmaic ollama',
      'openmaic インストール',
      'ai 授業 オープンソース',
      'openmaic 安全',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**OpenMAICは手元の端末に設置できますが、他人が接続する前に保護してください。[README](https://github.com/THU-MAIC/OpenMAIC#readme)によると、アクセスコードがなければポートに到達できる人は誰でも全教材を編集、削除できます。** **Docker構成は初期状態で自分の端末だけで待ち受けます。**',
    quickAnswerTop: {
      ja: {
        question: 'ローカルモデルで使えますか？',
        answer: '使えます。Ollama、テキスト・音声・画像をローカルで扱うLemonade、音声認識のFunASRが挙げられています。クラウドも利用できます。',
        bullets: [
          '最新版は1.7.1（2026年12月22日）です。',
          'ソースからはNode.js 24以降とpnpm 10以降、またはDockerが必要です。',
          'open.maic.chatでホスト版も公開されています。',
          'PowerPoint、オフラインのWebページ、ZIPに書き出せます。',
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
        label: 'OpenMAICをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'OpenMAICとは',
        anchor: 'what-is-openmaic',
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
        label: 'ローカルモデルとデータの流れ',
        anchor: 'local-and-data',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '制限と注意点',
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
            text: 'OpenMAICはテーマや資料から作った授業を複数のAIが教える、自分で設置できるアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'テーマを入力するかファイルを渡すと、スライド、クイズ、シミュレーションが作られ、AIキャラクターが解説します。',
          },
        ],
        items: [
          '保守状況：1.7.1は2026年12月22日公開で、停滞の警告は不要です。',
          '共有：他人が接続する前に長いランダムなアクセスコードを設定してください。',
          '更新：公開済みのセキュリティ勧告があるため、最新版を使ってください。',
          '導入：Node.jsかDockerを使う方式で、ワンクリックのインストーラーはありません。',
          'ライセンス：MIT。同梱パッケージの1つはLGPLです。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認したサイト、リポジトリ、リリースノート、勧告に基づきます。PromptQuorumは実行しておらず、授業の質は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'OpenMAICをインストールする前に',
        content: '**授業を作る前に、どこで動かし誰が接続できるかを決めてください。**',
        items: [
          'デモでは分からない点：[README](https://github.com/THU-MAIC/OpenMAIC#readme)は、保護のない共有サーバーでは教材を削除される恐れがあると警告しています。',
          'セキュリティの経緯：公開済みの[勧告](https://github.com/THU-MAIC/OpenMAIC/security/advisories)には深刻度が高いものや緊急のものがあり、それぞれ修正版があります。[1.7.1](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1)は全環境の更新を求めています。',
          'ホスト版は別サービスです。テーマやファイルは送信され、プライバシーポリシーのページは見つかりませんでした。',
          '代替：一対一の学習支援は[DeepTutor](/ja/power-local-llm/deeptutor-review)、資料ベースのノートは[Open Notebook](/ja/power-local-llm/open-notebook-review)。',
          'このページの役割：保護、更新、ローカルモデルをまとめています。',
        ],
      },
      overview: {
        id: 'what-is-openmaic',
        title: 'OpenMAICとは',
        content: [
          '**OpenMAIC（Open Multi-Agent Interactive Classroom）はWebアプリです。** コードとリリースは[THU-MAIC/OpenMAICリポジトリ](https://github.com/THU-MAIC/OpenMAIC)にあり、ホスト版は[open.maic.chat](https://open.maic.chat)です。',
          'スライド、クイズ、シミュレーション、課題を生成し、AIの先生が話しながらホワイトボードに描きます。専用スキルでエージェントからも操作できます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**自分で設置するにはソースからのNode.js版かDocker Composeを使います。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'ホスト版',
            '内容': '[open.maic.chat](https://open.maic.chat)',
          },
          {
            '項目': 'ソースから',
            '内容': '`pnpm install`、`.env.example`を`.env.local`にコピー、`pnpm dev`',
          },
          {
            '項目': 'Docker',
            '内容': '`docker compose up --build`（アプリとPostgreSQL）',
          },
          {
            '項目': 'Mac・Windows・Linux',
            '内容': 'ソースかDockerで利用',
          },
          {
            '項目': '公式サイト',
            '内容': '[open.maic.chat](https://open.maic.chat)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[GitHubリポジトリ](https://github.com/THU-MAIC/OpenMAIC)（MIT）',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': 'サイトに該当ページはありませんでした',
          },
        ],
        note: 'Compose構成は`127.0.0.1:3000`の一人用です。他人に公開する前に`ACCESS_CODE`を設定します。READMEは16文字以上のランダム値を勧めています。',
      },
      features: {
        id: 'key-features',
        title: 'できること',
        content: [
          '**次の機能はプロジェクトの文書に記載されたものです。**',
        ],
        items: [
          '**授業生成。** テーマや資料からスライド、クイズ、対話型の場面を作ります。',
          '**AIの先生と同級生。** 話し、描き、議論します。',
          '**書き出し。** PowerPoint、オフラインHTML、授業ZIP。',
          '**動画。** 追加のレンダー用コンテナでMP4にします。',
          '**資料解析。** 任意のMinerU（クラウドか自前）。',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'ローカルモデルとデータの流れ',
        content: [
          '**自分のサーバーならデータは手元ですが、問い合わせは設定した事業者に送られます。** OllamaやLemonadeなら自分の機器で生成し、クラウドにはプロンプトと資料が送られます。',
          '音声、画像、動画、資料解析は別々に設定します。すべてローカルにするには各項目を確認してください。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'プライバシーポリシーは見つからず、通信内容も調べていません。上記は文書に基づきます。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**授業を試作したい教員や研修担当者。**',
          '**Node.jsやDockerに慣れた開発者。**',
          '**OllamaやLemonadeを設定できる方。**',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '制限と注意点',
        items: [
          '**技術的な設置が必要です。** デスクトップ版はありません。',
          '**保護は利用者の責任です。** アクセスコードと公開範囲を管理します。',
          '**更新が頻繁です。** 互換性のない変更が告知されます。',
          '**内容を確認してください。** 生成した授業には誤りがあり得ます。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'ツール',
          '概要',
          '選ぶ場面',
        ],
        rows: [
          {
            'ツール': '[DeepTutor](/ja/power-local-llm/deeptutor-review)',
            '概要': '自分の資料で一対一の指導',
            '選ぶ場面': '授業より学習計画が欲しい',
          },
          {
            'ツール': '[Open Notebook](/ja/power-local-llm/open-notebook-review)',
            '概要': '出典に基づくノート',
            '選ぶ場面': '資料からのメモが中心',
          },
          {
            'ツール': '[SurfSense](/ja/power-local-llm/surfsense-review)',
            '概要': 'ファイル横断の調査環境',
            '選ぶ場面': '引用付き検索が欲しい',
          },
          {
            'ツール': '[Presenton](/ja/power-local-llm/presenton-review)',
            '概要': 'プレゼン資料を生成',
            '選ぶ場面': 'スライドだけ必要',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '無料ですか？',
            a: 'コードはMITで無料です。クラウド事業者は別途課金し、同梱パッケージの1つはLGPLです。',
          },
          {
            q: '日本語の画面はありますか？',
            a: 'リポジトリには日本語、韓国語、アラビア語、スペイン語、フランス語、ポルトガル語、中国語などの翻訳があります。ドイツ語は見当たりません。',
          },
          {
            q: 'GPUは必要ですか？',
            a: 'アプリ自体には不要です。ローカルモデルには別の要件があります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'OpenMAICは開発が活発な意欲的な授業生成ツールで、ローカルモデルで自分で運用できます。ただしデスクトップアプリより手間がかかり、Node.jsかDocker、共有時のアクセスコード、勧告を踏まえた早めの更新が必要です。授業は使う前に確認してください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[open.maic.chat](https://open.maic.chat)：公式サイト。2026年12月25日確認。',
          '[README](https://github.com/THU-MAIC/OpenMAIC#readme)：導入、事業者、アクセスコード。',
          '[リリース1.7.1](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1)：2026年12月22日。',
          '[セキュリティ勧告](https://github.com/THU-MAIC/OpenMAIC/security/advisories)：公開された問題と修正版。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[DeepTutor](/ja/power-local-llm/deeptutor-review) — 自分の資料で一対一の指導',
          '[Open Notebook](/ja/power-local-llm/open-notebook-review) — 出典に基づくノート',
          '[SurfSense](/ja/power-local-llm/surfsense-review) — ファイル横断の調査環境',
          '[Presenton](/ja/power-local-llm/presenton-review) — プレゼン資料を生成',
          '[ローカルAIアプリ一覧](/ja/directory) — ローカルAIツールの全カタログ。',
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
    title: 'OpenMAIC：把主题变成 AI 授课的课堂',
    seoTitle: 'OpenMAIC：把主题变成 AI 授课的课堂',
    intro: 'OpenMAIC 是清华大学团队推出的 MIT 许可开源平台，可把主题或文档变成由 AI 教师和同学参与的互动课堂。本评测依据 2026 年 12 月 25 日读取的[项目网站](https://open.maic.chat)、[代码仓库](https://github.com/THU-MAIC/OpenMAIC)、版本说明和安全公告；PromptQuorum 未安装或测试该软件。',
    metaDescription: 'OpenMAIC 可把主题或文档变成由 AI 授课的课堂，并带有可自行托管的共享资料库。介绍设置、访问码与模型。',
    twitterDescription: 'OpenMAIC 可把主题或文档变成由 AI 授课的课堂，并带有可自行托管的共享资料库。介绍设置、访问码与模型。',
    audience: '想自行部署 AI 课堂，并想了解部署难度、哪些部分在本地以及如何防护的教师、培训师和开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'OpenMAIC review',
    targetKeywords: [
      'openmaic 教程',
      'openmaic ollama',
      'openmaic 安装',
      'ai 课堂 开源',
      'openmaic 安全吗',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**OpenMAIC 可以部署在自己的电脑上，但在别人能访问之前要先做防护：据 [README](https://github.com/THU-MAIC/OpenMAIC/blob/main/README-zh.md)，没有访问码时，任何能访问端口的人都能编辑和删除全部课程。** **Docker 部署默认只监听本机。**',
    quickAnswerTop: {
      zh: {
        question: 'OpenMAIC 能用本地模型吗？',
        answer: '可以。文档列出 Ollama、用于本地文本、语音和图像的 Lemonade，以及用于语音识别的 FunASR，也支持云端。',
        bullets: [
          '最新版本 1.7.1，发布于 2026 年 12 月 22 日。',
          '源码部署需 Node.js 24 及以上和 pnpm 10 及以上，或使用 Docker。',
          'open.maic.chat 提供在线版本。',
          '可导出 PowerPoint、离线网页或 ZIP。',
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
        label: '安装 OpenMAIC 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'OpenMAIC 是什么？',
        anchor: 'what-is-openmaic',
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
        label: '本地模型与数据流向',
        anchor: 'local-and-data',
      },
      {
        label: '适合谁使用',
        anchor: 'who-should-use',
      },
      {
        label: '限制与注意事项',
        anchor: 'limits',
      },
      {
        label: '同类产品与替代方案',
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
        label: '资料来源',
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
            text: 'OpenMAIC 是可自托管的应用，由多个 AI 智能体讲授根据主题或文档生成的课程。',
          },
          {
            type: 'plain-terms',
            text: '输入主题或上传文件，它会生成幻灯片、测验和模拟，再由 AI 角色讲解和讨论。',
          },
        ],
        items: [
          '维护情况：1.7.1 于 2026 年 12 月 22 日发布，无需停更提示。',
          '共享：让他人访问服务器前，设置足够长的随机访问码。',
          '更新：仓库公布过安全公告，请使用最新版本。',
          '安装：需要 Node.js 或 Docker，没有一键安装包。',
          '许可证：MIT，一个内置包采用 LGPL。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026 年 12 月 25 日读取的网站、仓库、版本说明和公告。PromptQuorum 未运行该软件，不评价课程质量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 OpenMAIC 之前',
        content: '**生成课程之前，先确定部署位置和可访问的人。**',
        items: [
          '演示版看不出的事：[README](https://github.com/THU-MAIC/OpenMAIC/blob/main/README-zh.md) 提醒，未加防护的共享服务器会让访问者删除课程库。',
          '安全记录：项目公布过多条[安全公告](https://github.com/THU-MAIC/OpenMAIC/security/advisories)，有高危和严重级别，均给出修复版本。[1.7.1 版本](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1)要求所有部署升级。',
          '在线版是单独的服务：主题和文件会发送过去，我们未找到隐私政策页面。',
          '替代选择：一对一辅导可看 [DeepTutor](/zh/power-local-llm/deeptutor-review)，基于资料的笔记可看 [Open Notebook](/zh/power-local-llm/open-notebook-review)。',
          '本页补充：把访问防护、升级建议和本地模型放在一起。',
        ],
      },
      overview: {
        id: 'what-is-openmaic',
        title: 'OpenMAIC 是什么？',
        content: [
          '**OpenMAIC 全称 Open Multi-Agent Interactive Classroom，是一款网页应用。** 代码和版本在 [THU-MAIC/OpenMAIC 仓库](https://github.com/THU-MAIC/OpenMAIC)，在线版本在 [open.maic.chat](https://open.maic.chat)。',
          '可生成幻灯片、测验、模拟和项目任务，AI 教师会讲解并在白板上作画；还可通过专属技能从智能体工具调用。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**自托管方式是源码运行（Node.js）或 Docker Compose。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': '在线版',
            '说明': '[open.maic.chat](https://open.maic.chat)',
          },
          {
            '项目': '源码',
            '说明': '`pnpm install`，把 `.env.example` 复制为 `.env.local`，再运行 `pnpm dev`',
          },
          {
            '项目': 'Docker',
            '说明': '`docker compose up --build`（应用与 PostgreSQL）',
          },
          {
            '项目': 'Mac / Windows / Linux',
            '说明': '通过源码或 Docker',
          },
          {
            '项目': '官网',
            '说明': '[open.maic.chat](https://open.maic.chat)',
          },
          {
            '项目': '源代码',
            '说明': '[GitHub 仓库](https://github.com/THU-MAIC/OpenMAIC)（MIT）',
          },
          {
            '项目': '隐私政策',
            '说明': '官网未找到相应页面',
          },
        ],
        note: 'Compose 配置是监听 `127.0.0.1:3000` 的单用户安装。对外开放前先设 `ACCESS_CODE`，README 建议至少 16 位随机字符。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下功能来自项目文档。**',
        ],
        items: [
          '**课堂生成。** 主题或文档变成幻灯片、测验和互动场景。',
          '**AI 教师与同学。** 会讲解、画图和讨论。',
          '**导出。** PowerPoint、离线 HTML 或课堂 ZIP。',
          '**视频。** 借助额外的渲染容器导出 MP4。',
          '**文档解析。** 可选 MinerU，云端或自托管。',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: '本地模型与数据流向',
        content: [
          '**自建服务器时数据在自己手里，但模型请求发往所配置的服务商。** 使用 Ollama 或 Lemonade 时文本在本机生成；云端服务商会收到提示词和资料。',
          '语音、图像、视频和文档解析需分别配置，想全部本地请逐项检查。',
        ],
        callouts: [
          {
            type: 'note',
            text: '未找到隐私政策，PromptQuorum 也未分析网络流量，以上依据文档。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁使用',
        items: [
          '**想试做课程的教师和培训师。**',
          '**熟悉 Node.js 或 Docker 的开发者。**',
          '**能配置 Ollama 或 Lemonade 的本地模型用户。**',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '限制与注意事项',
        items: [
          '**部署偏技术化。** 没有桌面安装包。',
          '**防护靠自己。** 设置访问码并限制网络暴露。',
          '**版本更新快。** 升级说明含不兼容变更。',
          '**内容要核对。** 生成课程可能有错误。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类产品与替代方案',
        columns: [
          '工具',
          '定位',
          '适用场景',
        ],
        rows: [
          {
            '工具': '[DeepTutor](/zh/power-local-llm/deeptutor-review)',
            '定位': '基于自有资料的一对一辅导',
            '适用场景': '想要学习计划而非课堂',
          },
          {
            '工具': '[Open Notebook](/zh/power-local-llm/open-notebook-review)',
            '定位': '基于来源的笔记本',
            '适用场景': '主要做资料笔记',
          },
          {
            '工具': '[SurfSense](/zh/power-local-llm/surfsense-review)',
            '定位': '跨文件研究空间',
            '适用场景': '需要带引用的检索',
          },
          {
            '工具': '[Presenton](/zh/power-local-llm/presenton-review)',
            '定位': '生成演示文稿',
            '适用场景': '只需幻灯片',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'OpenMAIC 免费吗？',
            a: '代码以 MIT 免费提供，云端服务商另行收费，一个内置包采用 LGPL。',
          },
          {
            q: '有中文界面吗？',
            a: '有。仓库包含中文、日语、韩语、阿拉伯语、西班牙语、法语、葡萄牙语等界面翻译，未见德语。',
          },
          {
            q: '需要显卡吗？',
            a: '应用本身不需要，本地模型另有硬件要求。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'OpenMAIC 是开发活跃、目标远大的课堂生成工具，可用本地模型自行部署。它比桌面应用要求更多：Node.js 或 Docker、共享时的访问码，以及鉴于安全公告的及时升级。生成的课程请审核后再使用。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[open.maic.chat](https://open.maic.chat)：项目网站，2026 年 12 月 25 日读取。',
          '[README](https://github.com/THU-MAIC/OpenMAIC/blob/main/README-zh.md)：部署、服务商、访问码。',
          '[1.7.1 版本](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1)：2026 年 12 月 22 日。',
          '[安全公告](https://github.com/THU-MAIC/OpenMAIC/security/advisories)：已公布问题与修复版本。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[DeepTutor](/zh/power-local-llm/deeptutor-review) — 基于自有资料的一对一辅导',
          '[Open Notebook](/zh/power-local-llm/open-notebook-review) — 基于来源的笔记本',
          '[SurfSense](/zh/power-local-llm/surfsense-review) — 跨文件研究空间',
          '[Presenton](/zh/power-local-llm/presenton-review) — 生成演示文稿',
          '[本地 AI 应用目录](/zh/directory)——本地 AI 工具完整清单。',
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
    title: 'OpenMAIC: حوّل موضوعًا إلى حصة يدرّسها الذكاء الاصطناعي',
    seoTitle: 'OpenMAIC: حوّل موضوعًا إلى حصة يدرّسها الذكاء الاصطناعي',
    intro: 'OpenMAIC منصة مفتوحة المصدر برخصة MIT من فريق في جامعة Tsinghua تحوّل موضوعا أو مستندا إلى حصة تفاعلية بمعلمين وزملاء من الذكاء الاصطناعي. تستند المراجعة إلى [موقع المشروع](https://open.maic.chat) و[المستودع](https://github.com/THU-MAIC/OpenMAIC) وملاحظات الإصدار وتنبيهات الأمان المقروءة في 25 ديسمبر 2026، ولم تثبّت PromptQuorum البرنامج أو تختبره.',
    metaDescription: 'يحوّل OpenMAIC موضوعًا أو مستندًا إلى حصة يدرّسها الذكاء الاصطناعي مع مكتبة مشتركة يمكنك استضافتها. الإعداد ورمز الوصول والنماذج.',
    twitterDescription: 'يحوّل OpenMAIC موضوعًا أو مستندًا إلى حصة يدرّسها الذكاء الاصطناعي مع مكتبة مشتركة يمكنك استضافتها. الإعداد ورمز الوصول والنماذج.',
    audience: 'للمعلمين والمدربين والمطورين الراغبين في استضافة فصل ذكي ومعرفة الجهد وما يبقى محليا وكيفية حمايته.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'OpenMAIC review',
    targetKeywords: [
      'مراجعة openmaic',
      'openmaic ollama',
      'تثبيت openmaic',
      'فصل دراسي ai مفتوح المصدر',
      'هل openmaic آمن',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**يمكن استضافة OpenMAIC على حاسوبك، لكن احمه قبل أن يصل إليه غيرك: وفق [README](https://github.com/THU-MAIC/OpenMAIC#readme)، دون رمز وصول يستطيع كل من يبلغ المنفذ تعديل المكتبة كلها وحذفها.** **إعداد Docker يستمع على جهازك فقط افتراضيا.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل OpenMAIC مع النماذج المحلية؟',
        answer: 'نعم. يذكر Ollama وLemonade للنص والصوت والصورة محليا وFunASR للتعرف على الكلام، كما يدعم السحابة.',
        bullets: [
          'أحدث إصدار 1.7.1 بتاريخ 22 ديسمبر 2026.',
          'من المصدر: Node.js 24 أو أحدث وpnpm 10 أو أحدث، أو Docker.',
          'توجد نسخة مستضافة على open.maic.chat.',
          'يصدّر PowerPoint أو صفحة ويب دون اتصال أو ZIP.',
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
        label: 'قبل تثبيت OpenMAIC',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو OpenMAIC؟',
        anchor: 'what-is-openmaic',
      },
      {
        label: 'الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ماذا يفعل',
        anchor: 'key-features',
      },
      {
        label: 'النماذج المحلية ومسار البيانات',
        anchor: 'local-and-data',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'القيود والتنبيهات',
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
            text: 'OpenMAIC تطبيق قابل للاستضافة الذاتية تدرّس فيه وكلاء ذكاء اصطناعي درسا مولّدا من موضوع أو مستند.',
          },
          {
            type: 'plain-terms',
            text: 'تكتب موضوعا أو ترفع ملفا فينشئ شرائح واختبارات ومحاكاة تقدمها شخصيات ذكاء اصطناعي.',
          },
        ],
        items: [
          'الصيانة: الإصدار 1.7.1 مؤرخ في 22 ديسمبر 2026، فلا حاجة لتحذير التوقف.',
          'المشاركة: اضبط رمزا طويلا عشوائيا قبل أن يصل غيرك إلى الخادم.',
          'التحديث: في المستودع تنبيهات أمنية منشورة، فاستخدم أحدث إصدار.',
          'التثبيت: Node.js أو Docker دون مثبّت بنقرة واحدة.',
          'الرخصة: MIT مع حزمة مضمّنة برخصة LGPL.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'اعتمادا على الموقع والمستودع وملاحظات الإصدار والتنبيهات المقروءة في 25 ديسمبر 2026. لم تشغّل PromptQuorum البرنامج ولا تقيّم جودة الدروس.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت OpenMAIC',
        content: '**حدّد أين يعمل ومن يصل إليه قبل توليد الدروس.**',
        items: [
          'ما لا يظهره العرض التجريبي: يحذّر [README](https://github.com/THU-MAIC/OpenMAIC#readme) من أن الخادم المشترك غير المحمي يتيح للزوار حذف المكتبة.',
          'السجل الأمني: نشر المشروع [تنبيهات](https://github.com/THU-MAIC/OpenMAIC/security/advisories) بعضها عالي الخطورة أو حرج، ولكل منها إصدار مصحح. ويطلب [الإصدار 1.7.1](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1) من كل تثبيت الترقية.',
          'الموقع المستضاف خدمة منفصلة: تُرسل إليه موضوعاتك وملفاتك ولم نجد فيه سياسة خصوصية.',
          'البدائل: [DeepTutor](/ar/power-local-llm/deeptutor-review) للتعليم الفردي أو [Open Notebook](/ar/power-local-llm/open-notebook-review) لملاحظات المصادر.',
          'ما تضيفه هذه الصفحة: الحماية والتحديث والنماذج المحلية معا.',
        ],
      },
      overview: {
        id: 'what-is-openmaic',
        title: 'ما هو OpenMAIC؟',
        content: [
          '**OpenMAIC، اختصار Open Multi-Agent Interactive Classroom، تطبيق ويب.** الكود في [مستودع THU-MAIC/OpenMAIC](https://github.com/THU-MAIC/OpenMAIC) وتوجد نسخة مستضافة على [open.maic.chat](https://open.maic.chat).',
          'يولّد شرائح واختبارات ومحاكاة ومشاريع مع معلمين يتحدثون ويرسمون على السبورة، ويمكن تشغيله من أدوات الوكلاء بمهارة خاصة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**الاستضافة الذاتية عبر Node.js من المصدر أو Docker Compose.**',
        ],
        columns: [
          'الخيار',
          'التفاصيل',
        ],
        rows: [
          {
            'الخيار': 'مستضاف',
            'التفاصيل': '[open.maic.chat](https://open.maic.chat)',
          },
          {
            'الخيار': 'من المصدر',
            'التفاصيل': '`pnpm install` ثم نسخ `.env.example` إلى `.env.local` ثم `pnpm dev`',
          },
          {
            'الخيار': 'Docker',
            'التفاصيل': '`docker compose up --build` (التطبيق وPostgreSQL)',
          },
          {
            'الخيار': 'Mac وWindows وLinux',
            'التفاصيل': 'عبر المصدر أو Docker',
          },
          {
            'الخيار': 'الموقع',
            'التفاصيل': '[open.maic.chat](https://open.maic.chat)',
          },
          {
            'الخيار': 'الكود المصدري',
            'التفاصيل': '[مستودع GitHub](https://github.com/THU-MAIC/OpenMAIC) (MIT)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'التفاصيل': 'لم نجد صفحة على الموقع',
          },
        ],
        note: 'إعداد Compose لمستخدم واحد على `127.0.0.1:3000`. قبل إتاحته لغيرك اضبط `ACCESS_CODE`، وينصح README بما لا يقل عن 16 حرفا عشوائيا.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**الوظائف التالية من وثائق المشروع.**',
        ],
        items: [
          '**توليد الدروس.** موضوع أو مستند يصبح شرائح واختبارات ومشاهد تفاعلية.',
          '**معلمون وزملاء AI.** يتحدثون ويرسمون ويناقشون.',
          '**التصدير.** PowerPoint أو ملف HTML دون اتصال أو ZIP للفصل.',
          '**الفيديو.** MP4 عبر حاوية معالجة إضافية.',
          '**تحليل المستندات.** MinerU اختياري سحابيا أو ذاتي الاستضافة.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'النماذج المحلية ومسار البيانات',
        content: [
          '**على خادمك تبقى البيانات لديك، لكن الطلبات تذهب إلى المزود المضبوط.** مع Ollama أو Lemonade يولَّد النص على عتادك، ويتلقى المزود السحابي التعليمات والمواد.',
          'تضبط الصوت والصور والفيديو وتحليل المستندات منفصلة، فتحقق من كل منها للعمل محليا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم نجد سياسة خصوصية ولم تفحص PromptQuorum حركة الشبكة، وهذه النقاط من الوثائق.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المعلمون والمدربون** الراغبون في تجربة دروس.',
          '**المطورون** المرتاحون لـ Node.js أو Docker.',
          '**مستخدمو النماذج المحلية** المستعدون لضبط Ollama أو Lemonade.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'القيود والتنبيهات',
        items: [
          '**إعداد تقني.** لا مثبّت لسطح المكتب.',
          '**الحماية عليك.** اضبط رمزا وقيّد التعرض للشبكة.',
          '**إصدارات متتابعة.** ملاحظات الترقية تتضمن تغييرات غير متوافقة.',
          '**راجع المحتوى.** قد تتضمن الدروس أخطاء.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'الأداة',
          'ما هي',
          'اختره عندما',
        ],
        rows: [
          {
            'الأداة': '[DeepTutor](/ar/power-local-llm/deeptutor-review)',
            'ما هي': 'تعليم فردي على موادك',
            'اختره عندما': 'تريد خطط دراسة لا حصة',
          },
          {
            'الأداة': '[Open Notebook](/ar/power-local-llm/open-notebook-review)',
            'ما هي': 'دفتر مبني على المصادر',
            'اختره عندما': 'تكتب ملاحظات من المستندات',
          },
          {
            'الأداة': '[SurfSense](/ar/power-local-llm/surfsense-review)',
            'ما هي': 'مساحة بحث في ملفاتك',
            'اختره عندما': 'تريد بحثا باستشهادات',
          },
          {
            'الأداة': '[Presenton](/ar/power-local-llm/presenton-review)',
            'ما هي': 'يولّد عروضا تقديمية',
            'اختره عندما': 'تحتاج شرائح فقط',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل OpenMAIC مجاني؟',
            a: 'الكود مجاني برخصة MIT، ويحاسب المزود السحابي منفصلا، وإحدى الحزم المضمّنة برخصة LGPL.',
          },
          {
            q: 'هل الواجهة بالعربية؟',
            a: 'يتضمن المستودع ترجمات منها العربية واليابانية والكورية والإسبانية والفرنسية والبرتغالية والصينية، ولم نر الألمانية.',
          },
          {
            q: 'هل تلزم بطاقة رسومية؟',
            a: 'ليس للتطبيق نفسه، وللنماذج المحلية متطلباتها.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'OpenMAIC مولّد حصص طموح قيد تطوير نشط يمكنك استضافته بنماذج محلية. يتطلب أكثر من تطبيق سطح مكتب: Node.js أو Docker ورمز وصول عند المشاركة وترقية سريعة في ضوء التنبيهات. راجع الدروس قبل استخدامها.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[open.maic.chat](https://open.maic.chat) — موقع المشروع، قُرئ في 25 ديسمبر 2026.',
          '[README](https://github.com/THU-MAIC/OpenMAIC#readme) — التثبيت والمزودون ورمز الوصول.',
          '[الإصدار 1.7.1](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1) — 22 ديسمبر 2026.',
          '[تنبيهات الأمان](https://github.com/THU-MAIC/OpenMAIC/security/advisories) — المشكلات المنشورة والإصدارات المصححة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[DeepTutor](/ar/power-local-llm/deeptutor-review) — تعليم فردي على موادك',
          '[Open Notebook](/ar/power-local-llm/open-notebook-review) — دفتر مبني على المصادر',
          '[SurfSense](/ar/power-local-llm/surfsense-review) — مساحة بحث في ملفاتك',
          '[Presenton](/ar/power-local-llm/presenton-review) — يولّد عروضا تقديمية',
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
    title: 'OpenMAIC: 주제를 AI가 가르치는 수업으로',
    seoTitle: 'OpenMAIC: 주제를 AI가 가르치는 수업으로',
    intro: 'OpenMAIC은 칭화대학교 팀이 만든 MIT 라이선스 오픈소스 플랫폼으로, 주제나 문서를 AI 교사와 학급 친구가 참여하는 대화형 수업으로 만듭니다. 이 글은 2026년 12월 25일에 읽은 [프로젝트 웹사이트](https://open.maic.chat), [저장소](https://github.com/THU-MAIC/OpenMAIC), 릴리스 노트, 보안 권고를 근거로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'OpenMAIC는 주제나 문서를 AI가 가르치는 수업으로 바꾸며 직접 호스팅할 수 있는 공유 라이브러리를 제공합니다. 설정, 접근 코드, 모델을 다룹니다.',
    twitterDescription: 'OpenMAIC는 주제나 문서를 AI가 가르치는 수업으로 바꾸며 직접 호스팅할 수 있는 공유 라이브러리를 제공합니다. 설정, 접근 코드, 모델을 다룹니다.',
    audience: 'AI 교실을 직접 호스팅하려는 교사, 강사, 개발자로 설치 부담, 로컬에 남는 부분, 보호 방법을 알고 싶은 분을 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Advanced',
    affiliateDisclosure: false,
    primaryTerm: 'OpenMAIC review',
    targetKeywords: [
      'openmaic 사용법',
      'openmaic ollama',
      'openmaic 설치',
      'ai 교실 오픈소스',
      'openmaic 안전',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**OpenMAIC은 내 컴퓨터에 설치할 수 있지만 다른 사람이 접속하기 전에 보호해야 합니다. [README](https://github.com/THU-MAIC/OpenMAIC#readme)에 따르면 접근 코드가 없으면 포트에 도달하는 누구나 전체 자료실을 편집하고 삭제할 수 있습니다.** **Docker 설정은 기본적으로 내 컴퓨터에서만 접속을 받습니다.**',
    quickAnswerTop: {
      ko: {
        question: '로컬 모델로 쓸 수 있습니까?',
        answer: '가능합니다. Ollama, 텍스트·음성·이미지를 로컬에서 처리하는 Lemonade, 음성 인식용 FunASR가 언급되며 클라우드도 지원합니다.',
        bullets: [
          '최신 버전은 2026년 12월 22일자 1.7.1입니다.',
          '소스 설치는 Node.js 24 이상과 pnpm 10 이상, 또는 Docker가 필요합니다.',
          'open.maic.chat에서 호스팅 버전이 운영됩니다.',
          'PowerPoint, 오프라인 웹페이지, ZIP으로 내보냅니다.',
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
        label: 'OpenMAIC 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'OpenMAIC란 무엇입니까',
        anchor: 'what-is-openmaic',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '주요 기능',
        anchor: 'key-features',
      },
      {
        label: '로컬 모델과 데이터 흐름',
        anchor: 'local-and-data',
      },
      {
        label: '이런 분께 맞습니다',
        anchor: 'who-should-use',
      },
      {
        label: '한계와 주의 사항',
        anchor: 'limits',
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
            text: 'OpenMAIC은 주제나 문서로 만든 수업을 여러 AI가 가르치는 자체 호스팅 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '주제를 입력하거나 파일을 올리면 슬라이드, 퀴즈, 시뮬레이션을 만들고 AI 캐릭터가 설명합니다.',
          },
        ],
        items: [
          '유지보수: 1.7.1은 2026년 12월 22일 공개되어 방치 경고가 필요 없습니다.',
          '공유: 다른 사람이 접속하기 전에 길고 무작위인 접근 코드를 설정하십시오.',
          '업데이트: 공개된 보안 권고가 있으므로 최신 버전을 쓰십시오.',
          '설치: Node.js 또는 Docker 방식이며 원클릭 설치 파일은 없습니다.',
          '라이선스: MIT이며 포함된 패키지 하나는 LGPL입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 웹사이트, 저장소, 릴리스 노트, 권고를 근거로 합니다. PromptQuorum은 실행하지 않았으므로 수업 품질은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'OpenMAIC 설치 전 확인 사항',
        content: '**강좌를 만들기 전에 어디서 실행하고 누가 접속할지 정하십시오.**',
        items: [
          '데모에서 보이지 않는 점: [README](https://github.com/THU-MAIC/OpenMAIC#readme)는 보호되지 않은 공유 서버에서는 방문자가 자료실을 삭제할 수 있다고 경고합니다.',
          '보안 이력: 프로젝트가 공개한 [권고](https://github.com/THU-MAIC/OpenMAIC/security/advisories) 중에는 높음 또는 심각 등급이 있으며 각각 수정 버전이 있습니다. [1.7.1 릴리스](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1)는 모든 설치의 업그레이드를 권합니다.',
          '호스팅 사이트는 별도 서비스입니다. 주제와 파일이 전송되며 개인정보 처리방침 페이지는 찾지 못했습니다.',
          '대안: 일대일 학습 지원은 [DeepTutor](/ko/power-local-llm/deeptutor-review), 출처 기반 노트는 [Open Notebook](/ko/power-local-llm/open-notebook-review)입니다.',
          '이 페이지의 보탬: 보호, 업데이트, 로컬 모델 정보를 함께 정리했습니다.',
        ],
      },
      overview: {
        id: 'what-is-openmaic',
        title: 'OpenMAIC란 무엇입니까',
        content: [
          '**OpenMAIC(Open Multi-Agent Interactive Classroom)은 웹 애플리케이션입니다.** 코드와 릴리스는 [THU-MAIC/OpenMAIC 저장소](https://github.com/THU-MAIC/OpenMAIC)에 있고 호스팅 버전은 [open.maic.chat](https://open.maic.chat)입니다.',
          '슬라이드, 퀴즈, 시뮬레이션, 프로젝트 과제를 만들고 AI 교사가 말하며 화이트보드에 그립니다. 전용 스킬로 에이전트 도구에서도 다룹니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**직접 호스팅은 소스의 Node.js 방식이나 Docker Compose를 씁니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '호스팅',
            '내용': '[open.maic.chat](https://open.maic.chat)',
          },
          {
            '항목': '소스 설치',
            '내용': '`pnpm install`, `.env.example`을 `.env.local`로 복사, `pnpm dev`',
          },
          {
            '항목': 'Docker',
            '내용': '`docker compose up --build` (앱과 PostgreSQL)',
          },
          {
            '항목': 'Mac / Windows / Linux',
            '내용': '소스 또는 Docker로 이용',
          },
          {
            '항목': '웹사이트',
            '내용': '[open.maic.chat](https://open.maic.chat)',
          },
          {
            '항목': '소스 코드',
            '내용': '[GitHub 저장소](https://github.com/THU-MAIC/OpenMAIC) (MIT)',
          },
          {
            '항목': '개인정보 처리방침',
            '내용': '웹사이트에서 페이지를 찾지 못함',
          },
        ],
        note: 'Compose 설정은 `127.0.0.1:3000`의 1인용 설치입니다. 다른 사람에게 열기 전에 `ACCESS_CODE`를 설정하며 README는 16자 이상 무작위 값을 권합니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**다음 기능은 프로젝트 문서에 근거합니다.**',
        ],
        items: [
          '**수업 생성.** 주제나 문서를 슬라이드, 퀴즈, 대화형 장면으로 만듭니다.',
          '**AI 교사와 학급 친구.** 말하고 그리고 토론합니다.',
          '**내보내기.** PowerPoint, 오프라인 HTML, 교실 ZIP.',
          '**영상.** 추가 렌더링 컨테이너로 MP4를 만듭니다.',
          '**문서 분석.** 선택적으로 MinerU(클라우드 또는 자체 호스팅).',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: '로컬 모델과 데이터 흐름',
        content: [
          '**내 서버에서는 데이터가 남지만 모델 요청은 설정한 업체로 갑니다.** Ollama나 Lemonade면 내 하드웨어에서 생성하고, 클라우드 업체에는 프롬프트와 자료가 전달됩니다.',
          '음성, 이미지, 영상, 문서 분석은 따로 설정하므로 모두 로컬로 두려면 하나씩 확인하십시오.',
        ],
        callouts: [
          {
            type: 'note',
            text: '개인정보 처리방침을 찾지 못했고 네트워크 통신도 분석하지 않았으므로 문서에 근거한 설명입니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 맞습니다',
        items: [
          '**수업을 시험해 보려는 교사와 강사.**',
          '**Node.js나 Docker에 익숙한 개발자.**',
          '**Ollama나 Lemonade를 설정할 수 있는 분.**',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '한계와 주의 사항',
        items: [
          '**기술적인 설치.** 데스크톱 설치 파일이 없습니다.',
          '**보호는 직접 해야 합니다.** 접근 코드와 네트워크 노출을 관리하십시오.',
          '**출시가 잦습니다.** 호환되지 않는 변경이 안내됩니다.',
          '**내용을 검토하십시오.** 생성된 수업에 오류가 있을 수 있습니다.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '도구',
          '설명',
          '이럴 때 선택',
        ],
        rows: [
          {
            '도구': '[DeepTutor](/ko/power-local-llm/deeptutor-review)',
            '설명': '내 자료로 일대일 지도',
            '이럴 때 선택': '수업보다 학습 계획을 원할 때',
          },
          {
            '도구': '[Open Notebook](/ko/power-local-llm/open-notebook-review)',
            '설명': '출처 기반 노트',
            '이럴 때 선택': '주로 문서 메모를 할 때',
          },
          {
            '도구': '[SurfSense](/ko/power-local-llm/surfsense-review)',
            '설명': '파일 전반의 연구 공간',
            '이럴 때 선택': '인용 있는 검색이 필요할 때',
          },
          {
            '도구': '[Presenton](/ko/power-local-llm/presenton-review)',
            '설명': '발표 자료 생성',
            '이럴 때 선택': '슬라이드만 필요할 때',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '무료입니까?',
            a: '코드는 MIT로 무료이며 클라우드 업체는 별도로 청구하고, 포함된 패키지 하나는 LGPL입니다.',
          },
          {
            q: '한국어 화면이 있습니까?',
            a: '저장소에는 한국어, 일본어, 아랍어, 스페인어, 프랑스어, 포르투갈어, 중국어 등의 번역이 있습니다. 독일어는 확인하지 못했습니다.',
          },
          {
            q: 'GPU가 필요합니까?',
            a: '앱 자체에는 필요 없으며 로컬 모델은 별도 요구 사항이 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'OpenMAIC은 활발히 개발되는 야심찬 수업 생성 도구로 로컬 모델과 함께 직접 운영할 수 있습니다. 데스크톱 앱보다 손이 많이 갑니다. Node.js나 Docker, 공유 시 접근 코드, 보안 권고를 감안한 빠른 업그레이드가 필요합니다. 생성된 수업은 검토 후 사용하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[open.maic.chat](https://open.maic.chat) — 프로젝트 웹사이트, 2026년 12월 25일 확인.',
          '[README](https://github.com/THU-MAIC/OpenMAIC#readme) — 설치, 업체, 접근 코드.',
          '[릴리스 1.7.1](https://github.com/THU-MAIC/OpenMAIC/releases/tag/v1.7.1) — 2026년 12월 22일.',
          '[보안 권고](https://github.com/THU-MAIC/OpenMAIC/security/advisories) — 공개된 문제와 수정 버전.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[DeepTutor](/ko/power-local-llm/deeptutor-review) — 내 자료로 일대일 지도',
          '[Open Notebook](/ko/power-local-llm/open-notebook-review) — 출처 기반 노트',
          '[SurfSense](/ko/power-local-llm/surfsense-review) — 파일 전반의 연구 공간',
          '[Presenton](/ko/power-local-llm/presenton-review) — 발표 자료 생성',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
