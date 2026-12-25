// DeepTutor Review (HKUDS)
// Slug: deeptutor-review
// Companion to: openmaic-review, open-notebook-review, surfsense-review, anythingllm-review
// Sources (all read 2026-12-25, no hands-on testing): deeptutor.info, GitHub README, apps/desktop/README.md, release notes v1.7.4 and v1.7.7,
// issue #431, deeptutor/services/provider_registry.py. No privacy-policy page on deeptutor.info (/privacy 404). No prices stated.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://deeptutor.info',
    nugget: {
      angle: 'the desktop app is a preview',
      fact: 'The README labels the desktop app a preview and says the Windows builds are unsigned and may trigger a SmartScreen warning.',
      sourceUrl: 'https://github.com/HKUDS/DeepTutor#readme',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    title: 'DeepTutor Desktop Is a Preview: Check Before Install',
    seoTitle: 'DeepTutor Desktop Is a Preview: Check Before Install',
    intro: 'DeepTutor is a free, Apache-2.0 licensed learning workspace from the HKUDS group that combines tutoring chat, quizzes, research, reading and study plans. This review is based on the [official website](https://deeptutor.info), the [repository](https://github.com/HKUDS/DeepTutor) and release notes, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'DeepTutor is an open-source AI tutoring workspace. Its desktop app is labelled a preview, and sign-in is off by default. Check both before installing.',
    twitterDescription: 'DeepTutor is an open-source AI tutor. The desktop app is a preview, Windows builds are unsigned and sign-in is off by default.',
    audience: 'Students, teachers and self-learners who want an AI tutor on their own machine and need to know which install route is finished, what it needs and where their material goes.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeepTutor review',
    targetKeywords: [
      'deeptutor review',
      'deeptutor ollama',
      'deeptutor download',
      'deeptutor desktop app',
      'is deeptutor safe',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DeepTutor runs on your own computer, but its desktop app is still labelled a preview, and per the [README](https://github.com/HKUDS/DeepTutor#readme) the Windows builds are unsigned and may trigger a SmartScreen warning.** **For a settled setup, the project also offers Docker and Python packages.**',
    quickAnswerTop: {
      en: {
        question: 'Can DeepTutor run with local models?',
        answer: 'Yes. It lists Ollama, LM Studio and vLLM among its providers. You choose the model in the settings, and cloud providers are also supported.',
        bullets: [
          'Latest release 1.7.7, dated 13 December 2026.',
          'Builds for Apple Silicon and Intel Macs, Windows and Linux are on the release page.',
          'Python route needs Python 3.11 to 3.14 and Node.js 20.9 or later.',
          'The maintainers state they have no paid online products.',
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
        label: 'Before You Install DeepTutor',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is DeepTutor?',
        anchor: 'what-is-deeptutor',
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
            text: 'DeepTutor is an open-source, self-hosted AI tutor that works from your own documents and notes.',
          },
          {
            type: 'plain-terms',
            text: 'You add books or notes, pick a language model, then chat, take quizzes and follow a study path that the app remembers.',
          },
        ],
        items: [
          'Maintenance: release 1.7.7 is dated 13 December 2026, so no stale-project warning applies.',
          'Install: Docker or Python are the established routes; the desktop app is a preview.',
          'Sharing: authentication is off by default, so the app is single-user until you turn it on.',
          'Models: you supply one, either local through Ollama or LM Studio, or from a cloud provider.',
          'Licence: Apache 2.0, maintained by the HKUDS group in Hong Kong.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the website, repository and release notes read on 25 December 2026. PromptQuorum has not run DeepTutor, so tutoring quality is not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install DeepTutor',
        content: '**Choose the install route and the model before adding study material.**',
        items: [
          'What the download buttons do not settle: the [README](https://github.com/HKUDS/DeepTutor#readme) calls the desktop app a preview, with unsigned Windows builds.',
          'Known history: the [1.7.4 release notes](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4) say desktop release credentials were exposed in GitHub Actions artifacts on 20 November, the artifacts were removed and the signing key replaced. Upgrade any older desktop install.',
          'Be careful with scans: the [1.7.7 notes](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7) say to run OCR on scanned files before importing them into the notebook.',
          'Alternatives: [OpenMAIC](/power-local-llm/openmaic-review) for AI-run class sessions, or [Open Notebook](/power-local-llm/open-notebook-review) for source-based notes.',
          'What this page adds: the install routes side by side, the preview status and the sign-in default.',
        ],
      },
      overview: {
        id: 'what-is-deeptutor',
        title: 'What Is DeepTutor?',
        content: [
          '**DeepTutor is a learning workspace with a web interface, a desktop app and a command line.** The project is led by Bingxi Zhao within the HKUDS group; code and releases are at [HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) and documentation at [deeptutor.info](https://deeptutor.info).',
          'Each subject gets a workspace holding chats, reading, practice questions, notes and a calendar. The maintainers describe it as built to be fully open source.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Three routes are documented: Docker, Python packages and the preview desktop app.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Docker',
            Details: 'One `docker run` command from the [README](https://github.com/HKUDS/DeepTutor#readme); opens on port 3782',
          },
          {
            Option: 'Python',
            Details: '`pip install -U "deeptutor[full]"`, then `deeptutor init` and `deeptutor start`',
          },
          {
            Option: 'Desktop (preview)',
            Details: 'Mac, Windows and Linux files on the [release page](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7)',
          },
          {
            Option: 'Website',
            Details: '[deeptutor.info](https://deeptutor.info)',
          },
          {
            Option: 'Source code',
            Details: '[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) (Apache 2.0)',
          },
          {
            Option: 'Privacy policy',
            Details: 'No page found on the website',
          },
        ],
        note: 'The README binds the Docker example to your own machine only. Terminal installs keep settings under `data/user/settings/` in the folder you start from.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**The functions below come from the project documentation.**',
        ],
        items: [
          '**Learning modes.** Chat, quiz, research, visualisation, problem solving, mastery path and guided reading share context.',
          '**Your own library.** Knowledge bases can be built with LlamaIndex, PageIndex, GraphRAG or LightRAG, with citations back to sources.',
          '**Visible memory.** Three layers of stored facts that you can inspect and edit.',
          '**Connected agents.** It can consult tools such as Claude Code or Codex if you have them.',
          '**Shared use.** Optional accounts give learners separate workspaces.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'Local Models and Data Flow',
        content: [
          '**Your files and history stay in the DeepTutor data folder, while model requests go wherever your provider is.** With Ollama, LM Studio or vLLM the model runs on hardware you control; with a cloud provider, prompts and retrieved passages are sent to it.',
          'Search, embedding and media services are configured separately, so check each one if you want everything local. Web search and video captions are online by nature. The PageIndex retrieval engine exists as a hosted or self-hosted service, so pick the default LlamaIndex or a self-hosted setup if documents must stay local.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'We found no privacy policy on the website, and PromptQuorum has not inspected network traffic. The points above rest on the documentation.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Self-learners** who want a tutor built around their own books and notes.',
          '**Teachers** who can host it and set up learner accounts.',
          '**Local-model users** comfortable with Docker or Python.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limits and Cautions',
        items: [
          '**Desktop builds are previews.** Expect rough edges and, on Windows, a warning about an unsigned app.',
          '**Sharing needs setup.** Turn authentication on before anyone else can reach it.',
          '**A model is required.** Answer quality depends on the one you choose.',
          '**Releases move fast.** Read the upgrade notes and back up your data first.',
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
            Tool: '[OpenMAIC](/power-local-llm/openmaic-review)',
            'What it is': 'Turns a topic into a class with AI teachers and classmates',
            'Choose it when': 'you want a lecture-style session',
          },
          {
            Tool: '[Open Notebook](/power-local-llm/open-notebook-review)',
            'What it is': 'Source-grounded notebook for research notes',
            'Choose it when': 'you mainly study from documents',
          },
          {
            Tool: '[SurfSense](/power-local-llm/surfsense-review)',
            'What it is': 'Desktop research workspace in the NotebookLM style',
            'Choose it when': 'you want search across your sources',
          },
          {
            Tool: '[AnythingLLM](/power-local-llm/anythingllm-review)',
            'What it is': 'General document chat app',
            'Choose it when': 'you only need to question files',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is DeepTutor free?',
            a: 'The code is free under Apache 2.0 and the maintainers say they sell no online product. A cloud model provider bills you separately.',
          },
          {
            q: 'Does it work in my language?',
            a: 'The website and README are offered in several languages, including French, Spanish, Japanese and Chinese. Check the [website](https://deeptutor.info) for the current list.',
          },
          {
            q: 'Can several people use it?',
            a: 'Yes, after enabling authentication; the first registered user becomes the administrator.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'DeepTutor is an actively developed tutor that keeps its data on your own machine and works with local models. The desktop app is the weak spot for now: it is a preview and unsigned on Windows. Use Docker or Python if you want the established route, turn on sign-in before sharing and keep a backup.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[deeptutor.info](https://deeptutor.info) — official website, read 25 December 2026.',
          '[Repository README](https://github.com/HKUDS/DeepTutor#readme) — install routes, preview label, sign-in default.',
          '[Release 1.7.7](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7) — 13 December 2026.',
          '[Release 1.7.4](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4) — desktop security update.',
          '[Desktop guide](https://github.com/HKUDS/DeepTutor/blob/main/apps/desktop/README.md) — data folders and signing.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenMAIC](/power-local-llm/openmaic-review) — Turns a topic into a class with AI teachers and classmates',
          '[Open Notebook](/power-local-llm/open-notebook-review) — Source-grounded notebook for research notes',
          '[SurfSense](/power-local-llm/surfsense-review) — Desktop research workspace in the NotebookLM style',
          '[AnythingLLM](/power-local-llm/anythingllm-review) — General document chat app',
          '[Local AI App Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'DeepTutor Desktop Is a Preview: Check Before Install',
      description: 'DeepTutor is an open-source AI tutoring workspace. Its desktop app is labelled a preview, and sign-in is off by default. Check both before installing.',
      url: 'https://www.promptquorum.com/power-local-llm/deeptutor-review',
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
      about: [
        {
          '@type': 'Thing',
          name: 'DeepTutor',
        },
        {
          '@type': 'Thing',
          name: 'AI tutoring',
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
        '@id': 'https://www.promptquorum.com/power-local-llm/deeptutor-review',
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
          name: 'DeepTutor Review',
          item: 'https://www.promptquorum.com/power-local-llm/deeptutor-review',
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
    title: 'DeepTutor: Desktop-App ist erst eine Vorschau',
    seoTitle: 'DeepTutor: Die Desktop-App ist erst eine Vorschau',
    intro: 'DeepTutor ist eine kostenlose Lernumgebung unter Apache-2.0-Lizenz von der HKUDS-Gruppe, die Tutor-Chat, Quiz, Recherche, Lesen und Lernpläne vereint. Grundlage sind die [offizielle Website](https://deeptutor.info), das [Repository](https://github.com/HKUDS/DeepTutor) und Release-Notizen, gelesen am 25. Dezember 2026; PromptQuorum hat die Software weder installiert noch getestet.',
    metaDescription: 'DeepTutor ist ein quelloffener KI-Tutor. Die Desktop-App gilt als Vorschau, und die Anmeldung ist ab Werk aus. Prüfen Sie beides vor der Installation.',
    twitterDescription: 'DeepTutor ist ein quelloffener KI-Tutor. Desktop-App als Vorschau, Windows-Build unsigniert, Anmeldung standardmäßig aus.',
    audience: 'Für Studierende, Lehrkräfte und Selbstlernende, die einen KI-Tutor auf eigener Hardware wollen und wissen müssen, welcher Installationsweg ausgereift ist, was er braucht und wohin ihr Material geht.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeepTutor review',
    targetKeywords: [
      'deeptutor deutsch',
      'deeptutor ollama',
      'deeptutor download',
      'deeptutor desktop app',
      'ist deeptutor sicher',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DeepTutor läuft auf Ihrem eigenen Rechner, doch die Desktop-App ist noch als Vorschau gekennzeichnet, und laut [README](https://github.com/HKUDS/DeepTutor#readme) sind die Windows-Builds unsigniert und können eine SmartScreen-Warnung auslösen.** **Als Alternative gibt es Docker und Python-Pakete.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft DeepTutor mit lokalen Modellen?',
        answer: 'Ja. Ollama, LM Studio und vLLM gehören zu den Anbietern. Das Modell wählen Sie in den Einstellungen; Cloud-Anbieter sind ebenfalls möglich.',
        bullets: [
          'Aktuelle Version 1.7.7 vom 13. Dezember 2026.',
          'Downloads für Macs mit Apple Silicon und Intel, Windows und Linux liegen auf der Release-Seite.',
          'Der Python-Weg braucht Python 3.11 bis 3.14 und Node.js ab 20.9.',
          'Die Maintainer erklären, keine kostenpflichtigen Online-Produkte anzubieten.',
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
        label: 'Vor der Installation von DeepTutor',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist DeepTutor?',
        anchor: 'what-is-deeptutor',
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
            text: 'DeepTutor ist ein quelloffener, selbst gehosteter KI-Tutor, der mit Ihren Dokumenten und Notizen arbeitet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie laden Bücher oder Notizen, wählen ein Sprachmodell, chatten, lösen Quizfragen und folgen einem Lernpfad, den die App sich merkt.',
          },
        ],
        items: [
          'Pflege: Version 1.7.7 ist vom 13. Dezember 2026; eine Warnung wegen Stillstands ist nicht nötig.',
          'Installation: Docker oder Python sind die etablierten Wege, die Desktop-App ist eine Vorschau.',
          'Freigabe: Die Anmeldung ist standardmäßig aus, also nur für eine Person, bis Sie sie einschalten.',
          'Modelle: Sie stellen eines bereit, lokal über Ollama oder LM Studio oder von einem Cloud-Anbieter.',
          'Lizenz: Apache 2.0, gepflegt von der HKUDS-Gruppe in Hongkong.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Website, Repository und Release-Notizen, gelesen am 25. Dezember 2026. PromptQuorum hat DeepTutor nicht ausgeführt; die Tutor-Qualität ist nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von DeepTutor',
        content: '**Legen Sie Installationsweg und Modell fest, bevor Sie Lernmaterial einspielen.**',
        items: [
          'Was die Download-Knöpfe nicht klären: Das [README](https://github.com/HKUDS/DeepTutor#readme) nennt die Desktop-App eine Vorschau mit unsignierten Windows-Builds.',
          'Bekannte Vorgeschichte: Laut [Release-Notizen 1.7.4](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4) lagen am 20. November Zugangsdaten für Desktop-Releases in GitHub-Actions-Artefakten offen; die Artefakte wurden entfernt und der Signaturschlüssel ersetzt. Aktualisieren Sie ältere Installationen.',
          'Vorsicht bei Scans: Laut [Notizen zu 1.7.7](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7) müssen gescannte Dateien vor dem Import ins Notizbuch per OCR erkannt werden.',
          'Alternativen: [OpenMAIC](/de/power-local-llm/openmaic-review) für KI-geführte Unterrichtsstunden oder [Open Notebook](/de/power-local-llm/open-notebook-review) für quellenbasierte Notizen.',
          'Was diese Seite ergänzt: die Installationswege nebeneinander, den Vorschau-Status und die Anmelde-Voreinstellung.',
        ],
      },
      overview: {
        id: 'what-is-deeptutor',
        title: 'Was ist DeepTutor?',
        content: [
          '**DeepTutor ist eine Lernumgebung mit Weboberfläche, Desktop-App und Kommandozeile.** Das Projekt leitet Bingxi Zhao innerhalb der HKUDS-Gruppe; Code und Releases liegen bei [HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor), die Dokumentation auf [deeptutor.info](https://deeptutor.info).',
          'Jedes Fach bekommt einen Arbeitsbereich mit Chats, Lesetexten, Übungsfragen, Notizen und Kalender. Die Maintainer beschreiben das Projekt als vollständig quelloffen.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Herunterladen und installieren',
        content: [
          '**Drei Wege sind dokumentiert: Docker, Python-Pakete und die Desktop-App als Vorschau.**',
        ],
        columns: [
          'Option',
          'Angaben',
        ],
        rows: [
          {
            Option: 'Docker',
            Angaben: 'Ein `docker run`-Befehl aus dem [README](https://github.com/HKUDS/DeepTutor#readme); erreichbar auf Port 3782',
          },
          {
            Option: 'Python',
            Angaben: '`pip install -U "deeptutor[full]"`, dann `deeptutor init` und `deeptutor start`',
          },
          {
            Option: 'Desktop (Vorschau)',
            Angaben: 'Dateien für Mac, Windows und Linux auf der [Release-Seite](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7)',
          },
          {
            Option: 'Website',
            Angaben: '[deeptutor.info](https://deeptutor.info)',
          },
          {
            Option: 'Quellcode',
            Angaben: '[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) (Apache 2.0)',
          },
          {
            Option: 'Datenschutzerklärung',
            Angaben: 'Keine Seite auf der Website gefunden',
          },
        ],
        note: 'Das Docker-Beispiel im README bindet nur an den eigenen Rechner. Terminal-Installationen speichern Einstellungen unter `data/user/settings/` im Startordner.',
      },
      features: {
        id: 'key-features',
        title: 'Was es kann',
        content: [
          '**Die folgenden Funktionen stammen aus der Projektdokumentation.**',
        ],
        items: [
          '**Lernmodi.** Chat, Quiz, Recherche, Visualisierung, Aufgabenlösen, Mastery-Pfad und geführtes Lesen teilen den Kontext.',
          '**Eigene Bibliothek.** Wissensbasen mit LlamaIndex, PageIndex, GraphRAG oder LightRAG, mit Belegen zu den Quellen.',
          '**Sichtbares Gedächtnis.** Drei Ebenen gespeicherter Fakten, die Sie einsehen und bearbeiten können.',
          '**Angebundene Agenten.** Werkzeuge wie Claude Code oder Codex lassen sich befragen, falls vorhanden.',
          '**Gemeinsame Nutzung.** Optionale Konten geben Lernenden eigene Arbeitsbereiche.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'Lokale Modelle und Datenfluss',
        content: [
          '**Dateien und Verlauf bleiben im DeepTutor-Datenordner, Modellanfragen gehen zum gewählten Anbieter.** Mit Ollama, LM Studio oder vLLM läuft das Modell auf Ihrer Hardware; bei Cloud-Anbietern werden Prompts und abgerufene Textstellen dorthin gesendet.',
          'Suche, Embedding und Mediendienste werden getrennt konfiguriert; prüfen Sie jeden, wenn alles lokal bleiben soll. Websuche und Video-Untertitel sind naturgemäß online. Die Retrieval-Engine PageIndex gibt es gehostet oder selbst betrieben; wählen Sie das voreingestellte LlamaIndex oder den Eigenbetrieb, wenn Dokumente lokal bleiben müssen.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Auf der Website fanden wir keine Datenschutzerklärung; PromptQuorum hat den Netzwerkverkehr nicht untersucht. Die Angaben stützen sich auf die Dokumentation.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Selbstlernende**, die einen Tutor rund um eigene Bücher und Notizen wollen.',
          '**Lehrkräfte**, die ihn hosten und Lernkonten einrichten können.',
          '**Nutzer lokaler Modelle**, die mit Docker oder Python zurechtkommen.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Grenzen und Vorsichtspunkte',
        items: [
          '**Desktop-Builds sind Vorschauen.** Rechnen Sie mit Kanten und unter Windows mit einer Warnung zur fehlenden Signatur.',
          '**Gemeinsame Nutzung braucht Einrichtung.** Aktivieren Sie die Anmeldung, bevor andere Zugriff erhalten.',
          '**Ein Modell ist nötig.** Die Antwortqualität hängt von Ihrer Wahl ab.',
          '**Schnelle Releases.** Lesen Sie die Upgrade-Hinweise und sichern Sie vorher Ihre Daten.',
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
            Tool: '[OpenMAIC](/de/power-local-llm/openmaic-review)',
            'Was es ist': 'Macht aus einem Thema eine Unterrichtsstunde mit KI-Lehrern und Mitschülern',
            'Sinnvoll, wenn': 'Sie Vorlesungsformat wollen',
          },
          {
            Tool: '[Open Notebook](/de/power-local-llm/open-notebook-review)',
            'Was es ist': 'Quellenbasiertes Notizbuch für Recherche',
            'Sinnvoll, wenn': 'Sie vor allem aus Dokumenten lernen',
          },
          {
            Tool: '[SurfSense](/de/power-local-llm/surfsense-review)',
            'Was es ist': 'Desktop-Recherchebereich im NotebookLM-Stil',
            'Sinnvoll, wenn': 'Sie über Quellen hinweg suchen wollen',
          },
          {
            Tool: '[AnythingLLM](/de/power-local-llm/anythingllm-review)',
            'Was es ist': 'Allgemeine Dokumenten-Chat-App',
            'Sinnvoll, wenn': 'Sie nur Fragen an Dateien stellen',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist DeepTutor kostenlos?',
            a: 'Der Code steht unter Apache 2.0 kostenlos bereit, und die Maintainer verkaufen nach eigenen Angaben kein Online-Produkt. Cloud-Modellanbieter rechnen separat ab.',
          },
          {
            q: 'Gibt es DeepTutor auf Deutsch?',
            a: 'Website und README gibt es in mehreren Sprachen wie Französisch, Spanisch, Japanisch und Chinesisch; eine deutsche Version der [Website](https://deeptutor.info) haben wir nicht gesehen.',
          },
          {
            q: 'Können mehrere Personen es nutzen?',
            a: 'Ja, nach Aktivierung der Anmeldung; das erste registrierte Konto wird Administrator.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'DeepTutor ist ein aktiv entwickelter Tutor, der Daten auf Ihrem Rechner hält und mit lokalen Modellen arbeitet. Die Schwachstelle ist derzeit die Desktop-App: eine Vorschau, unter Windows unsigniert. Nehmen Sie Docker oder Python, schalten Sie vor dem Teilen die Anmeldung ein und sichern Sie Ihre Daten.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[deeptutor.info](https://deeptutor.info) — offizielle Website, gelesen am 25. Dezember 2026.',
          '[README](https://github.com/HKUDS/DeepTutor#readme) — Installationswege, Vorschau-Kennzeichnung, Anmeldung.',
          '[Release 1.7.7](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7) — 13. Dezember 2026.',
          '[Release 1.7.4](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4) — Sicherheitsupdate der Desktop-App.',
          '[Desktop-Anleitung](https://github.com/HKUDS/DeepTutor/blob/main/apps/desktop/README.md) — Datenordner und Signierung.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[OpenMAIC](/de/power-local-llm/openmaic-review) — Macht aus einem Thema eine Unterrichtsstunde mit KI-Lehrern und Mitschülern',
          '[Open Notebook](/de/power-local-llm/open-notebook-review) — Quellenbasiertes Notizbuch für Recherche',
          '[SurfSense](/de/power-local-llm/surfsense-review) — Desktop-Recherchebereich im NotebookLM-Stil',
          '[AnythingLLM](/de/power-local-llm/anythingllm-review) — Allgemeine Dokumenten-Chat-App',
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
    title: 'DeepTutor : l’application de bureau reste un aperçu',
    seoTitle: 'DeepTutor : l’application de bureau reste un aperçu',
    intro: 'DeepTutor est un espace d’apprentissage gratuit sous licence Apache 2.0, issu du groupe HKUDS, qui réunit tutorat par chat, quiz, recherche, lecture et parcours d’étude. Cet avis s’appuie sur le [site officiel](https://deeptutor.info/fr/), le [dépôt](https://github.com/HKUDS/DeepTutor) et les notes de version lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'DeepTutor est un tuteur IA open source. Son application de bureau est un aperçu et la connexion est désactivée par défaut : vérifiez avant d’installer.',
    twitterDescription: 'DeepTutor est un tuteur IA open source : application de bureau en aperçu, version Windows non signée, connexion désactivée.',
    audience: 'Étudiants, enseignants et autodidactes qui veulent un tuteur IA sur leur machine et savoir quelle voie d’installation est mûre, ce qu’elle demande et où vont leurs documents.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeepTutor review',
    targetKeywords: [
      'deeptutor avis',
      'deeptutor ollama',
      'deeptutor télécharger',
      'application de bureau deeptutor',
      'deeptutor est-il sûr',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DeepTutor tourne sur votre ordinateur, mais l’application de bureau est encore un aperçu et, selon le [README](https://github.com/HKUDS/DeepTutor#readme), les versions Windows ne sont pas signées et peuvent déclencher un avertissement SmartScreen.** **Docker et des paquets Python sont aussi proposés.**',
    quickAnswerTop: {
      fr: {
        question: 'DeepTutor fonctionne-t-il avec des modèles locaux ?',
        answer: 'Oui. Ollama, LM Studio et vLLM font partie des fournisseurs. Vous choisissez le modèle dans les réglages ; les fournisseurs cloud sont aussi pris en charge.',
        bullets: [
          'Dernière version 1.7.7, datée du 13 décembre 2026.',
          'Des fichiers pour Mac Apple Silicon et Intel, Windows et Linux figurent sur la page de version.',
          'La voie Python exige Python 3.11 à 3.14 et Node.js 20.9 ou plus.',
          'Les mainteneurs déclarent ne vendre aucun produit en ligne.',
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
        label: 'Avant d’installer DeepTutor',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que DeepTutor ?',
        anchor: 'what-is-deeptutor',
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
            text: 'DeepTutor est un tuteur IA open source auto-hébergé qui travaille à partir de vos documents et notes.',
          },
          {
            type: 'plain-terms',
            text: 'Vous ajoutez des livres ou des notes, choisissez un modèle, discutez, répondez à des quiz et suivez un parcours que l’application mémorise.',
          },
        ],
        items: [
          'Entretien : la version 1.7.7 date du 13 décembre 2026 ; aucune alerte d’abandon.',
          'Installation : Docker ou Python sont les voies établies, l’application de bureau est un aperçu.',
          'Partage : l’authentification est désactivée par défaut, donc un seul utilisateur tant que vous ne l’activez pas.',
          'Modèles : vous en fournissez un, local via Ollama ou LM Studio, ou chez un fournisseur cloud.',
          'Licence : Apache 2.0, maintenu par le groupe HKUDS à Hong Kong.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Établi d’après le site, le dépôt et les notes de version lus le 25 décembre 2026. PromptQuorum n’a pas exécuté DeepTutor et n’évalue pas la qualité du tutorat.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer DeepTutor',
        content: '**Choisissez la voie d’installation et le modèle avant d’ajouter vos supports.**',
        items: [
          'Ce que les boutons de téléchargement ne disent pas : le [README](https://github.com/HKUDS/DeepTutor#readme) qualifie l’application de bureau d’aperçu, avec des versions Windows non signées.',
          'Antécédent connu : les [notes 1.7.4](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4) indiquent que des identifiants de publication du bureau ont été exposés dans des artefacts GitHub Actions le 20 novembre ; ils ont été retirés et la clé de signature remplacée. Mettez à jour les anciennes installations.',
          'Attention aux scans : les [notes 1.7.7](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7) demandent de passer l’OCR sur les documents numérisés avant de les importer dans le carnet.',
          'Alternatives : [OpenMAIC](/fr/power-local-llm/openmaic-review) pour des séances de cours animées par l’IA, ou [Open Notebook](/fr/power-local-llm/open-notebook-review) pour des notes fondées sur des sources.',
          'Ce que cette page ajoute : les voies d’installation côte à côte, le statut d’aperçu et le réglage de connexion.',
        ],
      },
      overview: {
        id: 'what-is-deeptutor',
        title: 'Qu’est-ce que DeepTutor ?',
        content: [
          '**DeepTutor est un espace d’apprentissage avec interface web, application de bureau et ligne de commande.** Le projet est dirigé par Bingxi Zhao au sein du groupe HKUDS ; le code est sur [HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) et la documentation sur [deeptutor.info](https://deeptutor.info/fr/).',
          'Chaque matière dispose d’un espace avec discussions, lectures, exercices, notes et calendrier. Les mainteneurs le présentent comme entièrement open source.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir',
        content: [
          '**Trois voies sont documentées : Docker, paquets Python et application de bureau en aperçu.**',
        ],
        columns: [
          'Option',
          'Détails',
        ],
        rows: [
          {
            Option: 'Docker',
            Détails: 'Une commande `docker run` du [README](https://github.com/HKUDS/DeepTutor#readme) ; accès sur le port 3782',
          },
          {
            Option: 'Python',
            Détails: '`pip install -U "deeptutor[full]"`, puis `deeptutor init` et `deeptutor start`',
          },
          {
            Option: 'Bureau (aperçu)',
            Détails: 'Fichiers Mac, Windows et Linux sur la [page de version](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7)',
          },
          {
            Option: 'Site web',
            Détails: '[deeptutor.info](https://deeptutor.info/fr/)',
          },
          {
            Option: 'Code source',
            Détails: '[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) (Apache 2.0)',
          },
          {
            Option: 'Politique de confidentialité',
            Détails: 'Aucune page trouvée sur le site',
          },
        ],
        note: 'L’exemple Docker du README n’écoute que sur votre machine. Les installations en terminal rangent les réglages dans `data/user/settings/` du dossier de démarrage.',
      },
      features: {
        id: 'key-features',
        title: 'Ce qu’il fait',
        content: [
          '**Les fonctions ci-dessous viennent de la documentation du projet.**',
        ],
        items: [
          '**Modes d’étude.** Chat, quiz, recherche, visualisation, résolution, parcours de maîtrise et lecture guidée partagent le contexte.',
          '**Votre bibliothèque.** Bases de connaissances avec LlamaIndex, PageIndex, GraphRAG ou LightRAG, avec citations.',
          '**Mémoire visible.** Trois niveaux de faits enregistrés, consultables et modifiables.',
          '**Agents reliés.** Il peut consulter des outils comme Claude Code ou Codex s’ils sont présents.',
          '**Usage partagé.** Des comptes facultatifs donnent à chacun son espace.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'Modèles locaux et flux de données',
        content: [
          '**Fichiers et historique restent dans le dossier de données, les requêtes vont vers le fournisseur choisi.** Avec Ollama, LM Studio ou vLLM, le modèle tourne sur votre matériel ; avec un fournisseur cloud, prompts et passages retrouvés lui sont envoyés.',
          'Recherche, embeddings et services multimédias se règlent à part ; vérifiez chacun pour rester en local. La recherche web et les sous-titres vidéo sont en ligne par nature. Le moteur PageIndex existe en version hébergée ou auto-hébergée ; gardez LlamaIndex par défaut ou l’auto-hébergement si les documents doivent rester en local.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Aucune politique de confidentialité trouvée sur le site ; PromptQuorum n’a pas inspecté le trafic réseau. Ces points reposent sur la documentation.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Les autodidactes** qui veulent un tuteur construit autour de leurs livres et notes.',
          '**Les enseignants** capables de l’héberger et de créer des comptes élèves.',
          '**Les utilisateurs de modèles locaux** à l’aise avec Docker ou Python.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limites et précautions',
        items: [
          '**Les versions de bureau sont des aperçus.** Attendez-vous à des défauts et, sous Windows, à une alerte d’application non signée.',
          '**Le partage se configure.** Activez l’authentification avant d’ouvrir l’accès.',
          '**Un modèle est indispensable.** La qualité dépend de votre choix.',
          '**Versions rapprochées.** Lisez les notes de mise à niveau et sauvegardez d’abord.',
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
            Outil: '[OpenMAIC](/fr/power-local-llm/openmaic-review)',
            'Ce que c’est': 'Transforme un sujet en cours avec professeurs et camarades IA',
            'À choisir si': 'vous voulez un format cours',
          },
          {
            Outil: '[Open Notebook](/fr/power-local-llm/open-notebook-review)',
            'Ce que c’est': 'Carnet de recherche fondé sur des sources',
            'À choisir si': 'vous étudiez surtout des documents',
          },
          {
            Outil: '[SurfSense](/fr/power-local-llm/surfsense-review)',
            'Ce que c’est': 'Espace de recherche de bureau dans l’esprit de NotebookLM',
            'À choisir si': 'vous voulez chercher dans vos sources',
          },
          {
            Outil: '[AnythingLLM](/fr/power-local-llm/anythingllm-review)',
            'Ce que c’est': 'Application générale de chat avec documents',
            'À choisir si': 'vous voulez seulement interroger des fichiers',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'DeepTutor est-il gratuit ?',
            a: 'Le code est gratuit sous Apache 2.0 et les mainteneurs disent ne vendre aucun produit en ligne. Un fournisseur de modèle cloud facture à part.',
          },
          {
            q: 'Existe-t-il en français ?',
            a: 'Le [site](https://deeptutor.info/fr/) a une version française et le dépôt un README en français.',
          },
          {
            q: 'Plusieurs personnes peuvent-elles l’utiliser ?',
            a: 'Oui, après activation de l’authentification ; le premier compte enregistré devient administrateur.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'DeepTutor est un tuteur activement développé qui garde ses données sur votre machine et accepte les modèles locaux. Son point faible actuel est l’application de bureau : un aperçu, non signé sous Windows. Préférez Docker ou Python, activez la connexion avant de partager et sauvegardez.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[deeptutor.info](https://deeptutor.info/fr/) — site officiel, lu le 25 décembre 2026.',
          '[README](https://github.com/HKUDS/DeepTutor#readme) — voies d’installation, statut d’aperçu, connexion.',
          '[Version 1.7.7](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7) — 13 décembre 2026.',
          '[Version 1.7.4](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4) — mise à jour de sécurité du bureau.',
          '[Guide bureau](https://github.com/HKUDS/DeepTutor/blob/main/apps/desktop/README.md) — dossiers de données et signature.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[OpenMAIC](/fr/power-local-llm/openmaic-review) — Transforme un sujet en cours avec professeurs et camarades IA',
          '[Open Notebook](/fr/power-local-llm/open-notebook-review) — Carnet de recherche fondé sur des sources',
          '[SurfSense](/fr/power-local-llm/surfsense-review) — Espace de recherche de bureau dans l’esprit de NotebookLM',
          '[AnythingLLM](/fr/power-local-llm/anythingllm-review) — Application générale de chat avec documents',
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
    title: 'DeepTutor: la app de escritorio aún es preliminar',
    seoTitle: 'DeepTutor: la app de escritorio aún es preliminar',
    intro: 'DeepTutor es un espacio de aprendizaje gratuito con licencia Apache 2.0, del grupo HKUDS, que reúne tutoría por chat, cuestionarios, investigación, lectura y planes de estudio. Esta reseña se basa en la [web oficial](https://deeptutor.info/es/), el [repositorio](https://github.com/HKUDS/DeepTutor) y las notas de versión leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'DeepTutor es un tutor de IA de código abierto. Su app de escritorio es preliminar y el inicio de sesión viene desactivado. Revísalo antes de instalar.',
    twitterDescription: 'DeepTutor es un tutor de IA abierto: app de escritorio preliminar, versión de Windows sin firma y sin inicio de sesión por defecto.',
    audience: 'Estudiantes, docentes y autodidactas que quieren un tutor de IA en su equipo y saber qué vía de instalación está madura, qué requiere y adónde van sus materiales.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeepTutor review',
    targetKeywords: [
      'deeptutor español',
      'deeptutor ollama',
      'deeptutor descargar',
      'app de escritorio deeptutor',
      'es seguro deeptutor',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DeepTutor se ejecuta en tu equipo, pero la app de escritorio todavía es preliminar y, según el [README](https://github.com/HKUDS/DeepTutor#readme), las versiones de Windows no están firmadas y pueden activar un aviso de SmartScreen.** **También hay Docker y paquetes de Python.**',
    quickAnswerTop: {
      es: {
        question: '¿DeepTutor funciona con modelos locales?',
        answer: 'Sí. Entre los proveedores figuran Ollama, LM Studio y vLLM. Eliges el modelo en los ajustes; también se admiten proveedores en la nube.',
        bullets: [
          'Última versión 1.7.7, del 13 de diciembre de 2026.',
          'En la página de la versión hay archivos para Mac Apple Silicon e Intel, Windows y Linux.',
          'La vía Python necesita Python 3.11 a 3.14 y Node.js 20.9 o posterior.',
          'Los responsables afirman no vender productos en línea.',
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
        label: 'Antes de instalar DeepTutor',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es DeepTutor?',
        anchor: 'what-is-deeptutor',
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
            text: 'DeepTutor es un tutor de IA de código abierto y autoalojado que trabaja con tus documentos y apuntes.',
          },
          {
            type: 'plain-terms',
            text: 'Añades libros o apuntes, eliges un modelo, conversas, haces cuestionarios y sigues una ruta de estudio que la app recuerda.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.7.7 es del 13 de diciembre de 2026; no hace falta aviso de abandono.',
          'Instalación: Docker o Python son las vías consolidadas; la app de escritorio es preliminar.',
          'Compartir: la autenticación está desactivada por defecto, así que es de un solo usuario hasta activarla.',
          'Modelos: tú aportas uno, local con Ollama o LM Studio, o de un proveedor en la nube.',
          'Licencia: Apache 2.0, mantenido por el grupo HKUDS en Hong Kong.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en la web, el repositorio y las notas de versión leídos el 25 de diciembre de 2026. PromptQuorum no ha ejecutado DeepTutor y no valora la calidad de la tutoría.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar DeepTutor',
        content: '**Decide la vía de instalación y el modelo antes de cargar tu material.**',
        items: [
          'Lo que los botones de descarga no aclaran: el [README](https://github.com/HKUDS/DeepTutor#readme) llama preliminar a la app de escritorio, con versiones de Windows sin firma.',
          'Antecedente conocido: las [notas de 1.7.4](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4) indican que el 20 de noviembre quedaron expuestas credenciales de publicación de escritorio en artefactos de GitHub Actions; se retiraron y se cambió la clave de firma. Actualiza instalaciones antiguas.',
          'Ojo con los escaneos: las [notas de 1.7.7](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7) piden pasar OCR a los archivos escaneados antes de importarlos al cuaderno.',
          'Alternativas: [OpenMAIC](/es/power-local-llm/openmaic-review) para clases dirigidas por IA u [Open Notebook](/es/power-local-llm/open-notebook-review) para notas basadas en fuentes.',
          'Lo que aporta esta página: las vías de instalación juntas, el estado preliminar y el valor por defecto del inicio de sesión.',
        ],
      },
      overview: {
        id: 'what-is-deeptutor',
        title: '¿Qué es DeepTutor?',
        content: [
          '**DeepTutor es un espacio de aprendizaje con interfaz web, app de escritorio y línea de comandos.** Dirige el proyecto Bingxi Zhao dentro del grupo HKUDS; el código está en [HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) y la documentación en [deeptutor.info](https://deeptutor.info/es/).',
          'Cada asignatura tiene un espacio con chats, lecturas, preguntas de práctica, notas y calendario. Los responsables lo describen como totalmente abierto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Hay tres vías documentadas: Docker, paquetes de Python y la app de escritorio preliminar.**',
        ],
        columns: [
          'Opción',
          'Detalles',
        ],
        rows: [
          {
            Opción: 'Docker',
            Detalles: 'Un comando `docker run` del [README](https://github.com/HKUDS/DeepTutor#readme); se abre en el puerto 3782',
          },
          {
            Opción: 'Python',
            Detalles: '`pip install -U "deeptutor[full]"`, después `deeptutor init` y `deeptutor start`',
          },
          {
            Opción: 'Escritorio (preliminar)',
            Detalles: 'Archivos para Mac, Windows y Linux en la [página de la versión](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7)',
          },
          {
            Opción: 'Sitio web',
            Detalles: '[deeptutor.info](https://deeptutor.info/es/)',
          },
          {
            Opción: 'Código fuente',
            Detalles: '[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) (Apache 2.0)',
          },
          {
            Opción: 'Política de privacidad',
            Detalles: 'No se encontró página en el sitio',
          },
        ],
        note: 'El ejemplo de Docker del README solo escucha en tu equipo. Las instalaciones por terminal guardan los ajustes en `data/user/settings/` de la carpeta de inicio.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**Las funciones siguientes proceden de la documentación del proyecto.**',
        ],
        items: [
          '**Modos de estudio.** Chat, cuestionario, investigación, visualización, resolución, ruta de dominio y lectura guiada comparten contexto.',
          '**Tu biblioteca.** Bases de conocimiento con LlamaIndex, PageIndex, GraphRAG o LightRAG, con citas a las fuentes.',
          '**Memoria visible.** Tres capas de datos guardados que puedes revisar y editar.',
          '**Agentes conectados.** Puede consultar herramientas como Claude Code o Codex si las tienes.',
          '**Uso compartido.** Cuentas opcionales dan a cada alumno su espacio.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'Modelos locales y flujo de datos',
        content: [
          '**Archivos e historial quedan en la carpeta de datos; las consultas van al proveedor elegido.** Con Ollama, LM Studio o vLLM el modelo corre en tu hardware; con un proveedor en la nube se le envían los prompts y fragmentos recuperados.',
          'La búsqueda, los embeddings y los servicios multimedia se configuran aparte; revisa cada uno si quieres todo local. La búsqueda web y los subtítulos de vídeo son en línea por naturaleza. El motor PageIndex existe alojado o autoalojado; usa LlamaIndex, el predeterminado, o el autoalojado si los documentos deben quedarse en local.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No hallamos política de privacidad en el sitio y PromptQuorum no ha analizado el tráfico. Estos puntos se basan en la documentación.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Autodidactas** que quieren un tutor basado en sus libros y apuntes.',
          '**Docentes** que puedan alojarlo y crear cuentas de alumnos.',
          '**Usuarios de modelos locales** cómodos con Docker o Python.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Límites y precauciones',
        items: [
          '**Las versiones de escritorio son preliminares.** Espera fallos y, en Windows, un aviso por falta de firma.',
          '**Compartir requiere configuración.** Activa la autenticación antes de abrir el acceso.',
          '**Hace falta un modelo.** La calidad depende del que elijas.',
          '**Versiones frecuentes.** Lee las notas de actualización y haz copia antes.',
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
            Herramienta: '[OpenMAIC](/es/power-local-llm/openmaic-review)',
            'Qué es': 'Convierte un tema en una clase con profesores y compañeros de IA',
            'Elígelo si': 'quieres formato de clase',
          },
          {
            Herramienta: '[Open Notebook](/es/power-local-llm/open-notebook-review)',
            'Qué es': 'Cuaderno de investigación basado en fuentes',
            'Elígelo si': 'estudias sobre todo documentos',
          },
          {
            Herramienta: '[SurfSense](/es/power-local-llm/surfsense-review)',
            'Qué es': 'Espacio de investigación de escritorio al estilo NotebookLM',
            'Elígelo si': 'quieres buscar en tus fuentes',
          },
          {
            Herramienta: '[AnythingLLM](/es/power-local-llm/anythingllm-review)',
            'Qué es': 'App general de chat con documentos',
            'Elígelo si': 'solo quieres preguntar a archivos',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿DeepTutor es gratis?',
            a: 'El código es gratuito bajo Apache 2.0 y sus responsables dicen no vender productos en línea. Un proveedor de modelos en la nube cobra aparte.',
          },
          {
            q: '¿Está en español?',
            a: 'La [web](https://deeptutor.info/es/) tiene versión en español y el repositorio incluye un README en español.',
          },
          {
            q: '¿Pueden usarlo varias personas?',
            a: 'Sí, activando la autenticación; la primera cuenta registrada es la de administrador.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'DeepTutor es un tutor en desarrollo activo que guarda los datos en tu equipo y admite modelos locales. Su punto débil por ahora es la app de escritorio: preliminar y sin firma en Windows. Usa Docker o Python, activa el inicio de sesión antes de compartir y haz copias.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[deeptutor.info](https://deeptutor.info/es/) — web oficial, leída el 25 de diciembre de 2026.',
          '[README](https://github.com/HKUDS/DeepTutor#readme) — vías de instalación, estado preliminar, sesión.',
          '[Versión 1.7.7](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7) — 13 de diciembre de 2026.',
          '[Versión 1.7.4](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4) — actualización de seguridad de escritorio.',
          '[Guía de escritorio](https://github.com/HKUDS/DeepTutor/blob/main/apps/desktop/README.md) — carpetas de datos y firma.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[OpenMAIC](/es/power-local-llm/openmaic-review) — Convierte un tema en una clase con profesores y compañeros de IA',
          '[Open Notebook](/es/power-local-llm/open-notebook-review) — Cuaderno de investigación basado en fuentes',
          '[SurfSense](/es/power-local-llm/surfsense-review) — Espacio de investigación de escritorio al estilo NotebookLM',
          '[AnythingLLM](/es/power-local-llm/anythingllm-review) — App general de chat con documentos',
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
    title: 'DeepTutor: o app de desktop ainda é uma prévia',
    seoTitle: 'DeepTutor: o app de desktop ainda é só uma prévia',
    intro: 'O DeepTutor é um ambiente de estudo gratuito sob licença Apache 2.0, do grupo HKUDS, que reúne tutoria por chat, quizzes, pesquisa, leitura e planos de estudo. Esta análise se baseia no [site oficial](https://deeptutor.info/pt/), no [repositório](https://github.com/HKUDS/DeepTutor) e nas notas de versão lidos em 25 de dezembro de 2026; a PromptQuorum não o instalou nem testou.',
    metaDescription: 'O DeepTutor é um tutor de IA de código aberto. O app de desktop é uma prévia e o login vem desativado. Confira esses pontos antes de instalar.',
    twitterDescription: 'DeepTutor é um tutor de IA aberto: desktop em prévia, versão para Windows sem assinatura e login desativado por padrão.',
    audience: 'Estudantes, professores e autodidatas que querem um tutor de IA no próprio computador e saber qual instalação está madura, o que exige e para onde vão os materiais.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeepTutor review',
    targetKeywords: [
      'deeptutor português',
      'deeptutor ollama',
      'deeptutor baixar',
      'app de desktop deeptutor',
      'deeptutor é seguro',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O DeepTutor roda no seu computador, mas o app de desktop ainda é uma prévia e, segundo o [README](https://github.com/HKUDS/DeepTutor#readme), as versões para Windows não são assinadas e podem disparar um alerta do SmartScreen.** **Há também Docker e pacotes Python.**',
    quickAnswerTop: {
      pt: {
        question: 'O DeepTutor funciona com modelos locais?',
        answer: 'Sim. Ollama, LM Studio e vLLM estão entre os provedores. Você escolhe o modelo nas configurações; provedores na nuvem também são aceitos.',
        bullets: [
          'Versão mais recente 1.7.7, de 13 de dezembro de 2026.',
          'A página da versão traz arquivos para Mac com Apple Silicon e Intel, Windows e Linux.',
          'O caminho Python exige Python 3.11 a 3.14 e Node.js 20.9 ou mais novo.',
          'Os mantenedores dizem não vender produtos online.',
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
        label: 'Antes de instalar o DeepTutor',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o DeepTutor?',
        anchor: 'what-is-deeptutor',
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
            text: 'O DeepTutor é um tutor de IA de código aberto e auto-hospedado que trabalha com seus documentos e anotações.',
          },
          {
            type: 'plain-terms',
            text: 'Você adiciona livros ou notas, escolhe um modelo, conversa, faz quizzes e segue uma trilha de estudo que o app memoriza.',
          },
        ],
        items: [
          'Manutenção: a versão 1.7.7 é de 13 de dezembro de 2026; não há alerta de abandono.',
          'Instalação: Docker ou Python são os caminhos consolidados; o app de desktop é uma prévia.',
          'Compartilhamento: a autenticação vem desligada, então é de um só usuário até você ativá-la.',
          'Modelos: você fornece um, local via Ollama ou LM Studio, ou de um provedor na nuvem.',
          'Licença: Apache 2.0, mantido pelo grupo HKUDS em Hong Kong.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no site, no repositório e nas notas de versão lidos em 25 de dezembro de 2026. A PromptQuorum não executou o DeepTutor e não avalia a qualidade da tutoria.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o DeepTutor',
        content: '**Escolha o caminho de instalação e o modelo antes de carregar seu material.**',
        items: [
          'O que os botões de download não dizem: o [README](https://github.com/HKUDS/DeepTutor#readme) chama o app de desktop de prévia, com versões para Windows sem assinatura.',
          'Histórico conhecido: as [notas da 1.7.4](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4) dizem que em 20 de novembro credenciais de publicação do desktop ficaram expostas em artefatos do GitHub Actions; foram removidas e a chave de assinatura trocada. Atualize instalações antigas.',
          'Atenção a digitalizações: as [notas da 1.7.7](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7) pedem OCR nos arquivos escaneados antes de importá-los para o caderno.',
          'Alternativas: [OpenMAIC](/pt/power-local-llm/openmaic-review) para aulas conduzidas por IA ou [Open Notebook](/pt/power-local-llm/open-notebook-review) para notas baseadas em fontes.',
          'O que esta página acrescenta: os caminhos de instalação lado a lado, o status de prévia e o padrão de login.',
        ],
      },
      overview: {
        id: 'what-is-deeptutor',
        title: 'O que é o DeepTutor?',
        content: [
          '**O DeepTutor é um ambiente de estudo com interface web, app de desktop e linha de comando.** O projeto é liderado por Bingxi Zhao no grupo HKUDS; o código está em [HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) e a documentação em [deeptutor.info](https://deeptutor.info/pt/).',
          'Cada matéria ganha um espaço com conversas, leituras, exercícios, notas e calendário. Os mantenedores o descrevem como totalmente aberto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Há três caminhos documentados: Docker, pacotes Python e o app de desktop em prévia.**',
        ],
        columns: [
          'Opção',
          'Detalhes',
        ],
        rows: [
          {
            Opção: 'Docker',
            Detalhes: 'Um comando `docker run` do [README](https://github.com/HKUDS/DeepTutor#readme); abre na porta 3782',
          },
          {
            Opção: 'Python',
            Detalhes: '`pip install -U "deeptutor[full]"`, depois `deeptutor init` e `deeptutor start`',
          },
          {
            Opção: 'Desktop (prévia)',
            Detalhes: 'Arquivos para Mac, Windows e Linux na [página da versão](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7)',
          },
          {
            Opção: 'Site',
            Detalhes: '[deeptutor.info](https://deeptutor.info/pt/)',
          },
          {
            Opção: 'Código-fonte',
            Detalhes: '[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) (Apache 2.0)',
          },
          {
            Opção: 'Política de privacidade',
            Detalhes: 'Nenhuma página encontrada no site',
          },
        ],
        note: 'O exemplo de Docker do README escuta apenas no seu computador. Instalações por terminal guardam os ajustes em `data/user/settings/` na pasta de início.',
      },
      features: {
        id: 'key-features',
        title: 'O que faz',
        content: [
          '**As funções abaixo vêm da documentação do projeto.**',
        ],
        items: [
          '**Modos de estudo.** Chat, quiz, pesquisa, visualização, resolução, trilha de domínio e leitura guiada compartilham contexto.',
          '**Sua biblioteca.** Bases de conhecimento com LlamaIndex, PageIndex, GraphRAG ou LightRAG, com citações.',
          '**Memória visível.** Três camadas de fatos salvos que você pode ver e editar.',
          '**Agentes conectados.** Pode consultar ferramentas como Claude Code ou Codex se existirem.',
          '**Uso compartilhado.** Contas opcionais dão a cada aluno um espaço próprio.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'Modelos locais e fluxo de dados',
        content: [
          '**Arquivos e histórico ficam na pasta de dados; as consultas vão ao provedor escolhido.** Com Ollama, LM Studio ou vLLM o modelo roda no seu hardware; com um provedor na nuvem, prompts e trechos recuperados são enviados a ele.',
          'Busca, embeddings e serviços de mídia são configurados à parte; confira cada um se quiser tudo local. Busca na web e legendas de vídeo são online por natureza. O motor PageIndex existe hospedado ou auto-hospedado; use o LlamaIndex padrão ou a versão própria se os documentos precisam ficar locais.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Não achamos política de privacidade no site e a PromptQuorum não inspecionou o tráfego. Esses pontos se apoiam na documentação.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Autodidatas** que querem um tutor construído sobre seus livros e notas.',
          '**Professores** capazes de hospedá-lo e criar contas de alunos.',
          '**Quem usa modelos locais** e se vira bem com Docker ou Python.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limites e cuidados',
        items: [
          '**As versões de desktop são prévias.** Espere arestas e, no Windows, um alerta de app sem assinatura.',
          '**Compartilhar exige configuração.** Ative a autenticação antes de liberar o acesso.',
          '**É preciso um modelo.** A qualidade depende da sua escolha.',
          '**Versões frequentes.** Leia as notas de atualização e faça backup antes.',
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
            Ferramenta: '[OpenMAIC](/pt/power-local-llm/openmaic-review)',
            'O que é': 'Transforma um tema em aula com professores e colegas de IA',
            'Escolha se': 'você quer formato de aula',
          },
          {
            Ferramenta: '[Open Notebook](/pt/power-local-llm/open-notebook-review)',
            'O que é': 'Caderno de pesquisa baseado em fontes',
            'Escolha se': 'você estuda principalmente documentos',
          },
          {
            Ferramenta: '[SurfSense](/pt/power-local-llm/surfsense-review)',
            'O que é': 'Espaço de pesquisa de desktop no estilo NotebookLM',
            'Escolha se': 'quer buscar nas suas fontes',
          },
          {
            Ferramenta: '[AnythingLLM](/pt/power-local-llm/anythingllm-review)',
            'O que é': 'App geral de chat com documentos',
            'Escolha se': 'quer apenas perguntar aos arquivos',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O DeepTutor é gratuito?',
            a: 'O código é gratuito sob Apache 2.0 e os mantenedores dizem não vender produto online. Um provedor de modelos na nuvem cobra à parte.',
          },
          {
            q: 'Existe em português?',
            a: 'O [site](https://deeptutor.info/pt/) tem versão em português e o repositório traz um README em português.',
          },
          {
            q: 'Várias pessoas podem usar?',
            a: 'Sim, após ativar a autenticação; a primeira conta registrada vira administradora.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O DeepTutor é um tutor em desenvolvimento ativo que guarda os dados no seu computador e aceita modelos locais. O ponto fraco hoje é o app de desktop: uma prévia, sem assinatura no Windows. Use Docker ou Python, ative o login antes de compartilhar e faça backup.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[deeptutor.info](https://deeptutor.info/pt/) — site oficial, lido em 25 de dezembro de 2026.',
          '[README](https://github.com/HKUDS/DeepTutor#readme) — instalação, status de prévia, login.',
          '[Versão 1.7.7](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7) — 13 de dezembro de 2026.',
          '[Versão 1.7.4](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4) — atualização de segurança do desktop.',
          '[Guia do desktop](https://github.com/HKUDS/DeepTutor/blob/main/apps/desktop/README.md) — pastas de dados e assinatura.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[OpenMAIC](/pt/power-local-llm/openmaic-review) — Transforma um tema em aula com professores e colegas de IA',
          '[Open Notebook](/pt/power-local-llm/open-notebook-review) — Caderno de pesquisa baseado em fontes',
          '[SurfSense](/pt/power-local-llm/surfsense-review) — Espaço de pesquisa de desktop no estilo NotebookLM',
          '[AnythingLLM](/pt/power-local-llm/anythingllm-review) — App geral de chat com documentos',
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
    title: 'DeepTutorのデスクトップ版はプレビュー段階',
    seoTitle: 'DeepTutorのデスクトップ版はプレビュー段階',
    intro: 'DeepTutorはHKUDSグループが公開するApache 2.0ライセンスの無料学習ワークスペースで、対話型の指導、クイズ、調査、読解、学習計画をまとめます。[公式サイト](https://deeptutor.info/ja/)と[リポジトリ](https://github.com/HKUDS/DeepTutor)、リリースノートを2026年12月25日に確認して書いています。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'DeepTutorはオープンソースのAI学習支援ツールです。デスクトップ版はプレビュー扱いで、認証は初期状態で無効です。導入前にこの2点と動作要件を確認してください。',
    twitterDescription: 'オープンソースのAIチューターDeepTutor。デスクトップ版はプレビュー、Windows版は未署名、認証は初期で無効です。',
    audience: '自分の端末でAIチューターを使いたい学生、教員、独学者のうち、どの導入方法が安定しているか、必要条件、教材の送り先を知りたい方向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeepTutor review',
    targetKeywords: [
      'deeptutor 使い方',
      'deeptutor ollama',
      'deeptutor ダウンロード',
      'deeptutor デスクトップ版',
      'deeptutor 安全',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DeepTutorは手元の端末で動きますが、デスクトップ版はまだプレビューで、[README](https://github.com/HKUDS/DeepTutor#readme)によるとWindows版は未署名のためSmartScreenの警告が出ることがあります。** **DockerとPythonパッケージも用意されています。**',
    quickAnswerTop: {
      ja: {
        question: 'ローカルモデルで使えますか？',
        answer: '使えます。対応プロバイダーにOllama、LM Studio、vLLMが含まれます。モデルは設定画面で選び、クラウド事業者も利用できます。',
        bullets: [
          '最新版は1.7.7（2026年12月13日）です。',
          'Apple SiliconとIntelのMac、Windows、Linux向けファイルがリリースページにあります。',
          'Python版はPython 3.11〜3.14とNode.js 20.9以降が必要です。',
          'メンテナーは有料のオンライン製品はないと述べています。',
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
        label: 'DeepTutorをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'DeepTutorとは',
        anchor: 'what-is-deeptutor',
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
            text: 'DeepTutorは自分の資料やノートをもとに指導する、セルフホスト型のオープンソースAIチューターです。',
          },
          {
            type: 'plain-terms',
            text: '本やノートを追加してモデルを選ぶと、対話やクイズができ、学習の進み具合をアプリが覚えます。',
          },
        ],
        items: [
          '保守状況：1.7.7は2026年12月13日公開で、停滞の警告は不要です。',
          '導入：安定した方法はDockerかPythonで、デスクトップ版はプレビューです。',
          '共有：認証は初期で無効のため、有効にするまで一人用です。',
          'モデル：OllamaやLM Studioのローカルモデルか、クラウド事業者を自分で用意します。',
          'ライセンス：Apache 2.0。香港のHKUDSグループが保守しています。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認した公式サイト、リポジトリ、リリースノートに基づきます。PromptQuorumは実行していないため、指導の質は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'DeepTutorをインストールする前に',
        content: '**教材を入れる前に、導入方法とモデルを決めてください。**',
        items: [
          'ダウンロードボタンだけでは分からない点：[README](https://github.com/HKUDS/DeepTutor#readme)はデスクトップ版をプレビューとし、Windows版は未署名です。',
          '過去の事例：[1.7.4のリリースノート](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4)によると、11月20日にデスクトップ配布用の認証情報がGitHub Actionsの成果物に露出し、削除して署名鍵を交換しました。古い版は更新してください。',
          'スキャン資料の注意：[1.7.7のノート](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7)は、ノートブックに取り込む前にOCRをかけるよう案内しています。',
          '代替：AIが授業を進める形式は[OpenMAIC](/ja/power-local-llm/openmaic-review)、資料ベースのノートは[Open Notebook](/ja/power-local-llm/open-notebook-review)。',
          'このページの役割：導入方法を並べ、プレビュー状態と認証の初期値をまとめています。',
        ],
      },
      overview: {
        id: 'what-is-deeptutor',
        title: 'DeepTutorとは',
        content: [
          '**DeepTutorはWeb画面、デスクトップアプリ、コマンドラインを備えた学習ワークスペースです。** HKUDSグループ内のBingxi Zhao氏が主導し、コードは[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor)、文書は[deeptutor.info](https://deeptutor.info/ja/)にあります。',
          '科目ごとのワークスペースに、対話、読解、練習問題、ノート、カレンダーがまとまります。完全なオープンソースとして開発すると説明されています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**導入方法はDocker、Pythonパッケージ、プレビュー版デスクトップアプリの3つです。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'Docker',
            '内容': '[README](https://github.com/HKUDS/DeepTutor#readme)の`docker run`1行。ポート3782で開きます',
          },
          {
            '項目': 'Python',
            '内容': '`pip install -U "deeptutor[full]"`の後、`deeptutor init`と`deeptutor start`',
          },
          {
            '項目': 'デスクトップ（プレビュー）',
            '内容': 'Mac、Windows、Linux用は[リリースページ](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7)',
          },
          {
            '項目': '公式サイト',
            '内容': '[deeptutor.info](https://deeptutor.info/ja/)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor)（Apache 2.0）',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': 'サイトに該当ページはありませんでした',
          },
        ],
        note: 'READMEのDocker例は自分の端末だけで待ち受けます。ターミナル版は起動フォルダの`data/user/settings/`に設定を保存します。',
      },
      features: {
        id: 'key-features',
        title: 'できること',
        content: [
          '**次の機能はプロジェクトの文書に記載されたものです。**',
        ],
        items: [
          '**学習モード。** 対話、クイズ、調査、可視化、問題解決、習熟パス、読解支援が文脈を共有します。',
          '**自分の資料庫。** LlamaIndex、PageIndex、GraphRAG、LightRAGで知識ベースを作り、出典を示します。',
          '**見える記憶。** 3層の記録を確認、編集できます。',
          '**エージェント連携。** Claude CodeやCodexがあれば相談できます。',
          '**共有利用。** 任意のアカウントで学習者ごとの領域を分けます。',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'ローカルモデルとデータの流れ',
        content: [
          '**ファイルと履歴はデータフォルダに残り、問い合わせは選んだ事業者に送られます。** Ollama、LM Studio、vLLMなら自分の機器で推論します。クラウドではプロンプトと検索した文章が送られます。',
          '検索、埋め込み、メディア処理は別々に設定します。すべてローカルにするには各項目を確認してください。Web検索や動画字幕は本質的にオンラインです。検索エンジンのPageIndexにはホスト版と自前版があります。文書を手元に残すなら、既定のLlamaIndexか自前版を選んでください。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式サイトにプライバシーポリシーは見つからず、通信内容も調べていません。上記は文書に基づきます。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**独学者**で、自分の本やノートを使うチューターが欲しい方。',
          '**教員**で、自分で設置して学習者アカウントを作れる方。',
          '**ローカルモデル利用者**で、DockerやPythonに慣れた方。',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '制限と注意点',
        items: [
          '**デスクトップ版はプレビューです。** 不具合や、Windowsでの未署名警告があり得ます。',
          '**共有には設定が必要です。** 他人が接続する前に認証を有効にしてください。',
          '**モデルは必須です。** 回答の質は選ぶモデル次第です。',
          '**更新が頻繁です。** 更新手順を読み、先にバックアップしてください。',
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
            'ツール': '[OpenMAIC](/ja/power-local-llm/openmaic-review)',
            '概要': 'テーマからAI教師と同級生の授業を作る',
            '選ぶ場面': '授業形式で学びたい',
          },
          {
            'ツール': '[Open Notebook](/ja/power-local-llm/open-notebook-review)',
            '概要': '出典に基づく調査ノート',
            '選ぶ場面': '資料中心で学ぶ',
          },
          {
            'ツール': '[SurfSense](/ja/power-local-llm/surfsense-review)',
            '概要': 'NotebookLM風のデスクトップ調査環境',
            '選ぶ場面': '資料を横断検索したい',
          },
          {
            'ツール': '[AnythingLLM](/ja/power-local-llm/anythingllm-review)',
            '概要': '汎用のドキュメント対話アプリ',
            '選ぶ場面': 'ファイルへの質問だけで足りる',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '無料ですか？',
            a: 'コードはApache 2.0で無料で、メンテナーはオンライン製品を販売していないとしています。クラウドのモデルは事業者が別途課金します。',
          },
          {
            q: '日本語で使えますか？',
            a: '[公式サイト](https://deeptutor.info/ja/)に日本語版があり、リポジトリには日本語のREADMEがあります。',
          },
          {
            q: '複数人で使えますか？',
            a: '認証を有効にすれば可能です。最初に登録した人が管理者になります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'DeepTutorは開発が活発で、データを手元に保ちローカルモデルにも対応するチューターです。現時点の弱点はプレビューのデスクトップ版で、Windowsでは未署名です。安定を望むならDockerかPythonを使い、共有前に認証を有効にし、バックアップを取ってください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[deeptutor.info](https://deeptutor.info/ja/)：公式サイト。2026年12月25日確認。',
          '[README](https://github.com/HKUDS/DeepTutor#readme)：導入方法、プレビュー表記、認証。',
          '[リリース1.7.7](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7)：2026年12月13日。',
          '[リリース1.7.4](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4)：デスクトップのセキュリティ更新。',
          '[デスクトップ手順](https://github.com/HKUDS/DeepTutor/blob/main/apps/desktop/README.md)：データ保存先と署名。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenMAIC](/ja/power-local-llm/openmaic-review) — テーマからAI教師と同級生の授業を作る',
          '[Open Notebook](/ja/power-local-llm/open-notebook-review) — 出典に基づく調査ノート',
          '[SurfSense](/ja/power-local-llm/surfsense-review) — NotebookLM風のデスクトップ調査環境',
          '[AnythingLLM](/ja/power-local-llm/anythingllm-review) — 汎用のドキュメント対話アプリ',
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
    title: 'DeepTutor桌面版仍是预览：安装前先看这些',
    seoTitle: 'DeepTutor桌面版仍是预览：安装前先看这些',
    intro: 'DeepTutor 是 HKUDS 团队发布的 Apache 2.0 许可免费学习工作区，整合对话辅导、测验、研究、阅读和学习路径。本评测依据 2026 年 12 月 25 日读取的[官方网站](https://deeptutor.info/zh-cn/)、[代码仓库](https://github.com/HKUDS/DeepTutor)和版本说明；PromptQuorum 未安装或测试该软件。',
    metaDescription: 'DeepTutor 是开源 AI 学习辅导工具。桌面版标注为预览版，身份验证默认关闭，Windows 版本未签名。安装前请了解各种安装方式、数据去向和可用的本地模型。',
    twitterDescription: '开源 AI 辅导工具 DeepTutor：桌面版为预览版，Windows 版本未签名，身份验证默认关闭。',
    audience: '想在自己电脑上使用 AI 辅导的学生、教师和自学者，并想弄清哪种安装方式成熟、有何要求、资料发往哪里。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeepTutor review',
    targetKeywords: [
      'deeptutor 教程',
      'deeptutor ollama',
      'deeptutor 下载',
      'deeptutor 桌面版',
      'deeptutor 安全吗',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DeepTutor 在你自己的电脑上运行，但桌面版仍标注为预览版；据 [README](https://github.com/HKUDS/DeepTutor#readme)，Windows 版本未签名，可能触发 SmartScreen 警告。** **项目也提供 Docker 和 Python 安装包。**',
    quickAnswerTop: {
      zh: {
        question: 'DeepTutor 能用本地模型吗？',
        answer: '可以。支持的服务商包括 Ollama、LM Studio 和 vLLM。在设置里选择模型，也支持云端服务商。',
        bullets: [
          '最新版本 1.7.7，发布于 2026 年 12 月 13 日。',
          '发布页提供 Apple 芯片与 Intel Mac、Windows 和 Linux 安装文件。',
          'Python 方式需要 Python 3.11 至 3.14 和 Node.js 20.9 及以上。',
          '维护者表示没有任何付费在线产品。',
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
        label: '安装 DeepTutor 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'DeepTutor 是什么？',
        anchor: 'what-is-deeptutor',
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
            text: 'DeepTutor 是基于你的文档和笔记进行辅导的开源自托管 AI 导师。',
          },
          {
            type: 'plain-terms',
            text: '加入书籍或笔记并选择模型后，即可对话、做测验，应用会记住学习进度。',
          },
        ],
        items: [
          '维护情况：1.7.7 于 2026 年 12 月 13 日发布，无需停更提示。',
          '安装：较成熟的方式是 Docker 或 Python，桌面版是预览版。',
          '共享：身份验证默认关闭，开启前只适合单人使用。',
          '模型：需自行提供，可用 Ollama 或 LM Studio 本地模型，或云端服务商。',
          '许可证：Apache 2.0，由香港的 HKUDS 团队维护。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026 年 12 月 25 日读取的官网、仓库和版本说明。PromptQuorum 未运行 DeepTutor，不评价辅导质量。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 DeepTutor 之前',
        content: '**导入学习资料前，先确定安装方式和模型。**',
        items: [
          '下载按钮没有说明的事：[README](https://github.com/HKUDS/DeepTutor#readme) 称桌面版为预览版，Windows 版本未签名。',
          '历史事件：[1.7.4 版本说明](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4)称 11 月 20 日桌面发布凭据在 GitHub Actions 产物中外泄，产物已删除并更换签名密钥。旧版本请升级。',
          '扫描件注意：[1.7.7 说明](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7)要求先对扫描文件做 OCR 再导入笔记本。',
          '替代选择：AI 授课形式可看[OpenMAIC](/zh/power-local-llm/openmaic-review)，基于资料的笔记可看[Open Notebook](/zh/power-local-llm/open-notebook-review)。',
          '本页补充：并列各安装方式，说明预览状态和认证默认值。',
        ],
      },
      overview: {
        id: 'what-is-deeptutor',
        title: 'DeepTutor 是什么？',
        content: [
          '**DeepTutor 是带网页界面、桌面应用和命令行的学习工作区。** 项目由 HKUDS 团队中的 Bingxi Zhao 主导，代码在[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor)，文档在[deeptutor.info](https://deeptutor.info/zh-cn/)。',
          '每个学科有一个工作区，包含对话、阅读、练习题、笔记和日历。维护者称其以完全开源方式迭代。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**官方记录了三种方式：Docker、Python 包和预览版桌面应用。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': 'Docker',
            '说明': '按[README](https://github.com/HKUDS/DeepTutor#readme)执行一条 `docker run`，端口 3782',
          },
          {
            '项目': 'Python',
            '说明': '`pip install -U "deeptutor[full]"`，再运行 `deeptutor init` 和 `deeptutor start`',
          },
          {
            '项目': '桌面版（预览）',
            '说明': 'Mac、Windows、Linux 文件见[发布页](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7)',
          },
          {
            '项目': '官网',
            '说明': '[deeptutor.info](https://deeptutor.info/zh-cn/)',
          },
          {
            '项目': '源代码',
            '说明': '[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor)（Apache 2.0）',
          },
          {
            '项目': '隐私政策',
            '说明': '官网未找到相应页面',
          },
        ],
        note: 'README 的 Docker 示例只监听本机。终端安装方式把设置保存在启动目录的 `data/user/settings/`。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下功能来自项目文档。**',
        ],
        items: [
          '**学习模式。** 对话、测验、研究、可视化、解题、掌握路径和伴读共享上下文。',
          '**自有资料库。** 可用 LlamaIndex、PageIndex、GraphRAG 或 LightRAG 建知识库，并给出引用。',
          '**可见记忆。** 三层记录可查看和编辑。',
          '**连接智能体。** 如已安装 Claude Code 或 Codex，可向其咨询。',
          '**多人使用。** 可选账号为学习者分配独立空间。',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: '本地模型与数据流向',
        content: [
          '**文件和历史保存在数据文件夹，模型请求发往所选服务商。** 使用 Ollama、LM Studio 或 vLLM 时模型在你控制的硬件上运行；使用云端服务商时，提示词和检索到的段落会发给它。',
          '搜索、嵌入和媒体服务需分别配置，想全部本地请逐项检查。网络搜索和视频字幕本身就是联网功能。检索引擎 PageIndex 有托管版和自托管版；若文档必须留在本地，请用默认的 LlamaIndex 或自托管版。',
        ],
        callouts: [
          {
            type: 'note',
            text: '官网未找到隐私政策，PromptQuorum 也未分析网络流量，以上依据文档。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁使用',
        items: [
          '**自学者**，想要围绕自己书籍和笔记的导师。',
          '**教师**，能自行部署并建立学生账号。',
          '**本地模型用户**，熟悉 Docker 或 Python。',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '限制与注意事项',
        items: [
          '**桌面版是预览版。** 可能有瑕疵，Windows 上还有未签名提示。',
          '**共享需配置。** 让他人访问前请开启身份验证。',
          '**必须有模型。** 回答质量取决于所选模型。',
          '**版本更新快。** 升级前阅读说明并备份数据。',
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
            '工具': '[OpenMAIC](/zh/power-local-llm/openmaic-review)',
            '定位': '把主题变成有 AI 教师和同学的课堂',
            '适用场景': '想要授课形式',
          },
          {
            '工具': '[Open Notebook](/zh/power-local-llm/open-notebook-review)',
            '定位': '基于来源的研究笔记本',
            '适用场景': '主要靠文档学习',
          },
          {
            '工具': '[SurfSense](/zh/power-local-llm/surfsense-review)',
            '定位': '类似 NotebookLM 的桌面研究空间',
            '适用场景': '想跨资料检索',
          },
          {
            '工具': '[AnythingLLM](/zh/power-local-llm/anythingllm-review)',
            '定位': '通用文档对话应用',
            '适用场景': '只需向文件提问',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'DeepTutor 免费吗？',
            a: '代码以 Apache 2.0 免费提供，维护者表示不销售在线产品；云端模型由服务商另行收费。',
          },
          {
            q: '有中文版吗？',
            a: '[官网](https://deeptutor.info/zh-cn/)有简体中文版本，仓库里也有中文 README。',
          },
          {
            q: '多人可以用吗？',
            a: '开启身份验证后可以，第一个注册用户成为管理员。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'DeepTutor 开发活跃，数据保存在本机并支持本地模型。目前短板是桌面版：仍为预览版，Windows 上未签名。求稳可用 Docker 或 Python，共享前开启登录并做好备份。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[deeptutor.info](https://deeptutor.info/zh-cn/)：官网，2026 年 12 月 25 日读取。',
          '[README](https://github.com/HKUDS/DeepTutor#readme)：安装方式、预览标注、认证。',
          '[1.7.7 版本](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7)：2026 年 12 月 13 日。',
          '[1.7.4 版本](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4)：桌面版安全更新。',
          '[桌面版指南](https://github.com/HKUDS/DeepTutor/blob/main/apps/desktop/README.md)：数据目录与签名。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[OpenMAIC](/zh/power-local-llm/openmaic-review) — 把主题变成有 AI 教师和同学的课堂',
          '[Open Notebook](/zh/power-local-llm/open-notebook-review) — 基于来源的研究笔记本',
          '[SurfSense](/zh/power-local-llm/surfsense-review) — 类似 NotebookLM 的桌面研究空间',
          '[AnythingLLM](/zh/power-local-llm/anythingllm-review) — 通用文档对话应用',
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
    title: 'DeepTutor: تطبيق سطح المكتب ما زال في مرحلة أولية',
    seoTitle: 'DeepTutor: تطبيق سطح المكتب ما زال في مرحلة أولية',
    intro: 'DeepTutor مساحة تعلّم مجانية برخصة Apache 2.0 من مجموعة HKUDS تجمع الدردشة التعليمية والاختبارات والبحث والقراءة ومسارات الدراسة. تستند المراجعة إلى [الموقع الرسمي](https://deeptutor.info/ar/) و[المستودع](https://github.com/HKUDS/DeepTutor) وملاحظات الإصدار المقروءة في 25 ديسمبر 2026، ولم تثبّت PromptQuorum البرنامج أو تختبره.',
    metaDescription: 'DeepTutor معلّم ذكي مفتوح المصدر. تطبيق سطح المكتب نسخة أولية وتسجيل الدخول معطّل افتراضيا، فتحقق منهما ومن متطلبات التشغيل قبل التثبيت.',
    twitterDescription: 'معلّم ذكي مفتوح المصدر: تطبيق سطح المكتب نسخة أولية ونسخ Windows غير موقعة وتسجيل الدخول معطّل.',
    audience: 'الطلاب والمعلمون والمتعلمون ذاتيا الراغبون في معلّم ذكي على أجهزتهم ومعرفة أي طريقة تثبيت ناضجة وما تتطلبه وأين تذهب موادهم.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeepTutor review',
    targetKeywords: [
      'مراجعة deeptutor',
      'deeptutor ollama',
      'تحميل deeptutor',
      'تطبيق deeptutor لسطح المكتب',
      'هل deeptutor آمن',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**يعمل DeepTutor على حاسوبك، لكن تطبيق سطح المكتب ما زال نسخة أولية، ووفق [README](https://github.com/HKUDS/DeepTutor#readme) فإن نسخ Windows غير موقعة وقد تظهر تحذير SmartScreen.** **يتوفر أيضا Docker وحزم Python.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل DeepTutor مع النماذج المحلية؟',
        answer: 'نعم. من المزودين Ollama وLM Studio وvLLM. تختار النموذج من الإعدادات، كما يدعم المزودين السحابيين.',
        bullets: [
          'أحدث إصدار 1.7.7 بتاريخ 13 ديسمبر 2026.',
          'صفحة الإصدار تضم ملفات لأجهزة Mac بشريحتي Apple Silicon وIntel وWindows وLinux.',
          'مسار Python يتطلب Python من 3.11 إلى 3.14 وNode.js 20.9 أو أحدث.',
          'يقول المشرفون إنهم لا يبيعون أي منتجات عبر الإنترنت.',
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
        label: 'قبل تثبيت DeepTutor',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو DeepTutor؟',
        anchor: 'what-is-deeptutor',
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
            text: 'DeepTutor معلّم ذكي مفتوح المصدر ذاتي الاستضافة يعمل على مستنداتك وملاحظاتك.',
          },
          {
            type: 'plain-terms',
            text: 'تضيف كتبا أو ملاحظات وتختار نموذجا ثم تتحاور وتجيب الاختبارات وتتبع مسار دراسة يتذكره التطبيق.',
          },
        ],
        items: [
          'الصيانة: الإصدار 1.7.7 مؤرخ في 13 ديسمبر 2026، فلا حاجة لتحذير التوقف.',
          'التثبيت: Docker أو Python هما الطريقان الراسخان، وتطبيق سطح المكتب نسخة أولية.',
          'المشاركة: المصادقة معطّلة افتراضيا، فهو لمستخدم واحد حتى تفعّلها.',
          'النماذج: توفر أنت النموذج، محليا عبر Ollama أو LM Studio أو من مزود سحابي.',
          'الرخصة: Apache 2.0 وتصونه مجموعة HKUDS في هونغ كونغ.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'اعتمادا على الموقع والمستودع وملاحظات الإصدار المقروءة في 25 ديسمبر 2026. لم تشغّل PromptQuorum البرنامج ولا تقيّم جودة التعليم.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت DeepTutor',
        content: '**حدّد طريقة التثبيت والنموذج قبل إضافة موادك.**',
        items: [
          'ما لا توضحه أزرار التنزيل: يصف [README](https://github.com/HKUDS/DeepTutor#readme) تطبيق سطح المكتب بأنه أولي ونسخ Windows غير موقعة.',
          'سابقة معروفة: تقول [ملاحظات 1.7.4](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4) إن بيانات اعتماد إصدارات سطح المكتب انكشفت في مخرجات GitHub Actions يوم 20 نوفمبر، ثم أزيلت واستبدل مفتاح التوقيع. حدّث التثبيتات القديمة.',
          'انتبه للمسح الضوئي: تطلب [ملاحظات 1.7.7](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7) تطبيق OCR على الملفات الممسوحة قبل استيرادها إلى الدفتر.',
          'البدائل: [OpenMAIC](/ar/power-local-llm/openmaic-review) لحصص يديرها الذكاء الاصطناعي، أو [Open Notebook](/ar/power-local-llm/open-notebook-review) لملاحظات مبنية على المصادر.',
          'ما تضيفه هذه الصفحة: طرق التثبيت جنبا إلى جنب وحالة النسخة الأولية وإعداد الدخول الافتراضي.',
        ],
      },
      overview: {
        id: 'what-is-deeptutor',
        title: 'ما هو DeepTutor؟',
        content: [
          '**DeepTutor مساحة تعلّم بواجهة ويب وتطبيق سطح مكتب وسطر أوامر.** يقود المشروع Bingxi Zhao ضمن مجموعة HKUDS، والكود في [HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) والوثائق في [deeptutor.info](https://deeptutor.info/ar/).',
          'لكل مادة مساحة عمل تضم المحادثات والقراءة وأسئلة التدريب والملاحظات والتقويم. ويصفه المشرفون بأنه مفتوح المصدر بالكامل.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**توثّق ثلاث طرق: Docker وحزم Python وتطبيق سطح المكتب الأولي.**',
        ],
        columns: [
          'الخيار',
          'التفاصيل',
        ],
        rows: [
          {
            'الخيار': 'Docker',
            'التفاصيل': 'أمر `docker run` واحد من [README](https://github.com/HKUDS/DeepTutor#readme) على المنفذ 3782',
          },
          {
            'الخيار': 'Python',
            'التفاصيل': '`pip install -U "deeptutor[full]"` ثم `deeptutor init` و`deeptutor start`',
          },
          {
            'الخيار': 'سطح المكتب (أولي)',
            'التفاصيل': 'ملفات Mac وWindows وLinux في [صفحة الإصدار](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7)',
          },
          {
            'الخيار': 'الموقع',
            'التفاصيل': '[deeptutor.info](https://deeptutor.info/ar/)',
          },
          {
            'الخيار': 'الكود المصدري',
            'التفاصيل': '[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) (Apache 2.0)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'التفاصيل': 'لم نجد صفحة على الموقع',
          },
        ],
        note: 'مثال Docker في README يستمع على جهازك فقط. تثبيتات الطرفية تحفظ الإعدادات في `data/user/settings/` داخل مجلد التشغيل.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**الوظائف التالية من وثائق المشروع.**',
        ],
        items: [
          '**أنماط الدراسة.** الدردشة والاختبار والبحث والتصور وحل المسائل ومسار الإتقان والقراءة الموجهة تتشارك السياق.',
          '**مكتبتك.** قواعد معرفة بـ LlamaIndex أو PageIndex أو GraphRAG أو LightRAG مع الاستشهادات.',
          '**ذاكرة ظاهرة.** ثلاث طبقات من المعلومات المحفوظة يمكنك فحصها وتعديلها.',
          '**وكلاء متصلون.** يمكنه استشارة أدوات مثل Claude Code أو Codex إن وجدت.',
          '**استخدام مشترك.** حسابات اختيارية تمنح كل متعلم مساحته.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'النماذج المحلية ومسار البيانات',
        content: [
          '**تبقى الملفات والسجل في مجلد البيانات، وتذهب الطلبات إلى المزود الذي تختاره.** مع Ollama أو LM Studio أو vLLM يعمل النموذج على عتادك، ومع مزود سحابي تُرسل إليه التعليمات والمقاطع المسترجعة.',
          'تُضبط خدمات البحث والتضمين والوسائط منفصلة، فتحقق من كل منها إن أردت العمل محليا. البحث في الويب وترجمات الفيديو متصلة بطبيعتها. ومحرك الاسترجاع PageIndex متاح مستضافا أو ذاتي الاستضافة، فاختر LlamaIndex الافتراضي أو الاستضافة الذاتية إن وجب بقاء المستندات محليا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم نجد سياسة خصوصية على الموقع ولم تفحص PromptQuorum حركة الشبكة، وهذه النقاط مستندة إلى الوثائق.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المتعلمون ذاتيا** الراغبون في معلّم مبني على كتبهم وملاحظاتهم.',
          '**المعلمون** القادرون على استضافته وإنشاء حسابات للمتعلمين.',
          '**مستخدمو النماذج المحلية** المرتاحون لـ Docker أو Python.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'القيود والتنبيهات',
        items: [
          '**نسخ سطح المكتب أولية.** توقع عيوبا وتحذير عدم التوقيع على Windows.',
          '**المشاركة تحتاج إعدادا.** فعّل المصادقة قبل إتاحة الوصول لغيرك.',
          '**النموذج ضروري.** جودة الإجابات تعتمد على اختيارك.',
          '**إصدارات متتابعة.** اقرأ ملاحظات الترقية وانسخ بياناتك احتياطيا أولا.',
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
            'الأداة': '[OpenMAIC](/ar/power-local-llm/openmaic-review)',
            'ما هي': 'يحوّل موضوعا إلى حصة بمعلمين وزملاء من الذكاء الاصطناعي',
            'اختره عندما': 'تريد صيغة المحاضرة',
          },
          {
            'الأداة': '[Open Notebook](/ar/power-local-llm/open-notebook-review)',
            'ما هي': 'دفتر بحث مبني على المصادر',
            'اختره عندما': 'تدرس أساسا من المستندات',
          },
          {
            'الأداة': '[SurfSense](/ar/power-local-llm/surfsense-review)',
            'ما هي': 'مساحة بحث لسطح المكتب على نمط NotebookLM',
            'اختره عندما': 'تريد البحث عبر مصادرك',
          },
          {
            'الأداة': '[AnythingLLM](/ar/power-local-llm/anythingllm-review)',
            'ما هي': 'تطبيق عام للدردشة مع المستندات',
            'اختره عندما': 'تريد فقط سؤال الملفات',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل DeepTutor مجاني؟',
            a: 'الكود مجاني بموجب Apache 2.0 ويقول المشرفون إنهم لا يبيعون منتجا عبر الإنترنت، ويحاسبك مزود النموذج السحابي على حدة.',
          },
          {
            q: 'هل يتوفر بالعربية؟',
            a: '[الموقع](https://deeptutor.info/ar/) له نسخة عربية وفي المستودع ملف README عربي.',
          },
          {
            q: 'هل يستخدمه عدة أشخاص؟',
            a: 'نعم بعد تفعيل المصادقة، ويصبح أول حساب مسجل هو المسؤول.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'DeepTutor معلّم قيد تطوير نشط يحفظ البيانات على جهازك ويدعم النماذج المحلية. نقطة ضعفه حاليا تطبيق سطح المكتب: أولي وغير موقع على Windows. استخدم Docker أو Python، وفعّل تسجيل الدخول قبل المشاركة، واحتفظ بنسخة احتياطية.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[deeptutor.info](https://deeptutor.info/ar/) — الموقع الرسمي، قُرئ في 25 ديسمبر 2026.',
          '[README](https://github.com/HKUDS/DeepTutor#readme) — طرق التثبيت وحالة النسخة الأولية والدخول.',
          '[الإصدار 1.7.7](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7) — 13 ديسمبر 2026.',
          '[الإصدار 1.7.4](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4) — تحديث أمني لسطح المكتب.',
          '[دليل سطح المكتب](https://github.com/HKUDS/DeepTutor/blob/main/apps/desktop/README.md) — مجلدات البيانات والتوقيع.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[OpenMAIC](/ar/power-local-llm/openmaic-review) — يحوّل موضوعا إلى حصة بمعلمين وزملاء من الذكاء الاصطناعي',
          '[Open Notebook](/ar/power-local-llm/open-notebook-review) — دفتر بحث مبني على المصادر',
          '[SurfSense](/ar/power-local-llm/surfsense-review) — مساحة بحث لسطح المكتب على نمط NotebookLM',
          '[AnythingLLM](/ar/power-local-llm/anythingllm-review) — تطبيق عام للدردشة مع المستندات',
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
    title: 'DeepTutor 데스크톱 앱은 아직 미리보기 버전',
    seoTitle: 'DeepTutor 데스크톱 앱은 아직 미리보기 버전',
    intro: 'DeepTutor는 HKUDS 그룹이 공개한 Apache 2.0 라이선스의 무료 학습 작업 공간으로 튜터 대화, 퀴즈, 조사, 읽기, 학습 경로를 묶었습니다. 이 글은 2026년 12월 25일에 읽은 [공식 웹사이트](https://deeptutor.info), [저장소](https://github.com/HKUDS/DeepTutor), 릴리스 노트를 근거로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'DeepTutor는 오픈소스 AI 튜터입니다. 데스크톱 앱은 미리보기이며 로그인 인증은 기본적으로 꺼져 있습니다. 설치 전에 두 가지와 요구 사양을 확인하십시오.',
    twitterDescription: '오픈소스 AI 튜터 DeepTutor. 데스크톱 앱은 미리보기, Windows 빌드는 미서명, 인증은 기본 비활성입니다.',
    audience: '내 컴퓨터에서 AI 튜터를 쓰려는 학생, 교사, 독학자 중 어떤 설치 방식이 안정적인지, 무엇이 필요한지, 자료가 어디로 가는지 알고 싶은 분을 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'DeepTutor review',
    targetKeywords: [
      'deeptutor 사용법',
      'deeptutor ollama',
      'deeptutor 다운로드',
      'deeptutor 데스크톱 앱',
      'deeptutor 안전',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**DeepTutor는 내 컴퓨터에서 실행되지만 데스크톱 앱은 아직 미리보기이며, [README](https://github.com/HKUDS/DeepTutor#readme)에 따르면 Windows 빌드는 서명되지 않아 SmartScreen 경고가 뜰 수 있습니다.** **Docker와 Python 패키지도 제공됩니다.**',
    quickAnswerTop: {
      ko: {
        question: '로컬 모델로 쓸 수 있습니까?',
        answer: '가능합니다. 지원 업체에 Ollama, LM Studio, vLLM이 포함됩니다. 설정에서 모델을 고르며 클라우드 업체도 지원합니다.',
        bullets: [
          '최신 버전은 2026년 12월 13일자 1.7.7입니다.',
          '릴리스 페이지에 Apple Silicon 및 Intel Mac, Windows, Linux용 파일이 있습니다.',
          'Python 방식은 Python 3.11~3.14와 Node.js 20.9 이상이 필요합니다.',
          '관리자는 유료 온라인 제품이 없다고 밝히고 있습니다.',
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
        label: 'DeepTutor 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'DeepTutor란 무엇입니까',
        anchor: 'what-is-deeptutor',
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
            text: 'DeepTutor는 내 문서와 노트를 바탕으로 가르치는 자체 호스팅 오픈소스 AI 튜터입니다.',
          },
          {
            type: 'plain-terms',
            text: '책이나 노트를 넣고 모델을 고르면 대화하고 퀴즈를 풀며, 앱이 학습 진도를 기억합니다.',
          },
        ],
        items: [
          '유지보수: 1.7.7은 2026년 12월 13일 공개되어 방치 경고가 필요 없습니다.',
          '설치: 안정적인 방식은 Docker나 Python이며 데스크톱 앱은 미리보기입니다.',
          '공유: 인증이 기본으로 꺼져 있어 켜기 전까지는 1인용입니다.',
          '모델: Ollama나 LM Studio의 로컬 모델 또는 클라우드 업체를 직접 준비해야 합니다.',
          '라이선스: Apache 2.0이며 홍콩의 HKUDS 그룹이 관리합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 웹사이트, 저장소, 릴리스 노트를 근거로 합니다. PromptQuorum은 실행하지 않았으므로 튜터 품질은 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'DeepTutor 설치 전 확인 사항',
        content: '**학습 자료를 넣기 전에 설치 방식과 모델을 정하십시오.**',
        items: [
          '다운로드 버튼이 알려 주지 않는 점: [README](https://github.com/HKUDS/DeepTutor#readme)는 데스크톱 앱을 미리보기라고 하며 Windows 빌드는 미서명입니다.',
          '알려진 이력: [1.7.4 릴리스 노트](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4)에 따르면 11월 20일 데스크톱 배포용 자격 증명이 GitHub Actions 산출물에 노출되어 삭제하고 서명 키를 교체했습니다. 이전 버전은 업데이트하십시오.',
          '스캔 자료 주의: [1.7.7 노트](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7)는 스캔 파일을 노트북에 가져오기 전에 OCR을 하라고 안내합니다.',
          '대안: AI가 수업을 진행하는 형식은 [OpenMAIC](/ko/power-local-llm/openmaic-review), 출처 기반 노트는 [Open Notebook](/ko/power-local-llm/open-notebook-review)입니다.',
          '이 페이지의 보탬: 설치 방식을 나란히 정리하고 미리보기 상태와 인증 기본값을 담았습니다.',
        ],
      },
      overview: {
        id: 'what-is-deeptutor',
        title: 'DeepTutor란 무엇입니까',
        content: [
          '**DeepTutor는 웹 화면, 데스크톱 앱, 명령줄을 갖춘 학습 작업 공간입니다.** HKUDS 그룹의 Bingxi Zhao가 이끌며 코드는 [HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor), 문서는 [deeptutor.info](https://deeptutor.info)에 있습니다.',
          '과목마다 대화, 읽기 자료, 연습 문제, 노트, 달력이 담긴 작업 공간을 둡니다. 관리자는 완전한 오픈소스로 개발한다고 설명합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**문서화된 방식은 Docker, Python 패키지, 미리보기 데스크톱 앱 세 가지입니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': 'Docker',
            '내용': '[README](https://github.com/HKUDS/DeepTutor#readme)의 `docker run` 명령 한 줄, 포트 3782',
          },
          {
            '항목': 'Python',
            '내용': '`pip install -U "deeptutor[full]"` 후 `deeptutor init`, `deeptutor start`',
          },
          {
            '항목': '데스크톱 (미리보기)',
            '내용': 'Mac, Windows, Linux 파일은 [릴리스 페이지](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7)',
          },
          {
            '항목': '웹사이트',
            '내용': '[deeptutor.info](https://deeptutor.info)',
          },
          {
            '항목': '소스 코드',
            '내용': '[HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) (Apache 2.0)',
          },
          {
            '항목': '개인정보 처리방침',
            '내용': '웹사이트에서 페이지를 찾지 못함',
          },
        ],
        note: 'README의 Docker 예시는 내 컴퓨터에서만 접속을 받습니다. 터미널 설치는 시작 폴더의 `data/user/settings/`에 설정을 저장합니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**다음 기능은 프로젝트 문서에 근거합니다.**',
        ],
        items: [
          '**학습 모드.** 대화, 퀴즈, 조사, 시각화, 문제 풀이, 숙달 경로, 읽기 지원이 맥락을 공유합니다.',
          '**내 자료실.** LlamaIndex, PageIndex, GraphRAG, LightRAG로 지식 베이스를 만들고 출처를 표시합니다.',
          '**보이는 기억.** 세 단계의 저장 정보를 확인하고 편집합니다.',
          '**에이전트 연결.** Claude Code나 Codex가 있으면 자문할 수 있습니다.',
          '**공동 사용.** 선택적 계정으로 학습자별 공간을 나눕니다.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: '로컬 모델과 데이터 흐름',
        content: [
          '**파일과 기록은 데이터 폴더에 남고 모델 요청은 선택한 업체로 갑니다.** Ollama, LM Studio, vLLM이면 내 하드웨어에서 실행되며, 클라우드 업체에는 프롬프트와 검색한 문단이 전달됩니다.',
          '검색, 임베딩, 미디어 서비스는 따로 설정하므로 모두 로컬로 두려면 하나씩 확인하십시오. 웹 검색과 영상 자막은 본질적으로 온라인입니다. 검색 엔진 PageIndex는 호스팅형과 자체 호스팅형이 있으므로 문서를 로컬에 둬야 하면 기본값인 LlamaIndex나 자체 호스팅을 선택하십시오.',
        ],
        callouts: [
          {
            type: 'note',
            text: '웹사이트에서 개인정보 처리방침을 찾지 못했고 네트워크 통신도 분석하지 않았으므로 문서에 근거한 설명입니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 맞습니다',
        items: [
          '**독학자**로 내 책과 노트를 중심으로 한 튜터를 원하는 분.',
          '**교사**로 직접 설치하고 학습자 계정을 만들 수 있는 분.',
          '**로컬 모델 사용자**로 Docker나 Python에 익숙한 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '한계와 주의 사항',
        items: [
          '**데스크톱 빌드는 미리보기입니다.** 거친 부분과 Windows의 미서명 경고를 예상하십시오.',
          '**공유에는 설정이 필요합니다.** 다른 사람이 접속하기 전에 인증을 켜십시오.',
          '**모델이 있어야 합니다.** 답변 품질은 선택한 모델에 달려 있습니다.',
          '**출시가 잦습니다.** 업그레이드 안내를 읽고 먼저 백업하십시오.',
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
            '도구': '[OpenMAIC](/ko/power-local-llm/openmaic-review)',
            '설명': '주제를 AI 교사와 학급 친구가 있는 수업으로 만듦',
            '이럴 때 선택': '강의 형식을 원할 때',
          },
          {
            '도구': '[Open Notebook](/ko/power-local-llm/open-notebook-review)',
            '설명': '출처 기반 연구 노트',
            '이럴 때 선택': '주로 문서로 공부할 때',
          },
          {
            '도구': '[SurfSense](/ko/power-local-llm/surfsense-review)',
            '설명': 'NotebookLM 방식의 데스크톱 연구 공간',
            '이럴 때 선택': '여러 자료를 검색할 때',
          },
          {
            '도구': '[AnythingLLM](/ko/power-local-llm/anythingllm-review)',
            '설명': '범용 문서 대화 앱',
            '이럴 때 선택': '파일에 질문만 하면 될 때',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '무료입니까?',
            a: '코드는 Apache 2.0으로 무료이며 관리자는 온라인 제품을 팔지 않는다고 밝힙니다. 클라우드 모델 업체는 별도로 청구합니다.',
          },
          {
            q: '한국어 문서가 있습니까?',
            a: '[웹사이트](https://deeptutor.info)와 저장소의 README에서 한국어판은 찾지 못했습니다. 영어, 일본어, 중국어 등이 제공됩니다. 앱에는 1.7.2 버전에서 한국어 인터페이스 미리보기가 추가되었습니다.',
          },
          {
            q: '여러 명이 쓸 수 있습니까?',
            a: '인증을 켜면 가능하며 처음 가입한 사람이 관리자가 됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'DeepTutor는 활발히 개발 중이며 데이터를 내 컴퓨터에 두고 로컬 모델도 지원하는 튜터입니다. 현재 약점은 미리보기 상태이고 Windows에서 서명되지 않은 데스크톱 앱입니다. 안정성을 원하면 Docker나 Python을 쓰고, 공유 전에 로그인을 켜고 백업하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[deeptutor.info](https://deeptutor.info) — 공식 웹사이트, 2026년 12월 25일 확인.',
          '[README](https://github.com/HKUDS/DeepTutor#readme) — 설치 방식, 미리보기 표시, 인증.',
          '[릴리스 1.7.7](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.7) — 2026년 12월 13일.',
          '[릴리스 1.7.4](https://github.com/HKUDS/DeepTutor/releases/tag/v1.7.4) — 데스크톱 보안 업데이트.',
          '[데스크톱 안내](https://github.com/HKUDS/DeepTutor/blob/main/apps/desktop/README.md) — 데이터 폴더와 서명.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OpenMAIC](/ko/power-local-llm/openmaic-review) — 주제를 AI 교사와 학급 친구가 있는 수업으로 만듦',
          '[Open Notebook](/ko/power-local-llm/open-notebook-review) — 출처 기반 연구 노트',
          '[SurfSense](/ko/power-local-llm/surfsense-review) — NotebookLM 방식의 데스크톱 연구 공간',
          '[AnythingLLM](/ko/power-local-llm/anythingllm-review) — 범용 문서 대화 앱',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
