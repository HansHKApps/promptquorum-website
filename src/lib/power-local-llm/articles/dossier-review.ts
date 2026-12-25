// Dossier Review — self-hosted job search and resume app (dossier.aien.me)
// Slug: dossier-review
// Companion to: reactive-resume-review, thunderai-review
// Sources (read 2026-12-25, no hands-on testing): dossier.aien.me, GitHub README, releases, PRIVACY.md, SECURITY.md,
// wiki (AI provider, desktop app, job sources), issue 196, GitHub API.

import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://dossier.aien.me',
    nugget: {
      angle: 'resume import sends the whole file to the chosen model',
      fact: 'PRIVACY.md says that importing a resume sends the whole text of the file, contact details and references included, to a hosted AI provider, while the writing tasks send the profile without contact details.',
      sourceUrl: 'https://github.com/AienTech/dossier/blob/main/PRIVACY.md',
      readDate: '2026-12-25',
    },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Productivity & Knowledge Tools',
    title: 'Dossier Review: Resume Import Sends the Whole File',
    seoTitle: 'Dossier Review: Resume Import Sends the Whole File',
    intro: 'Dossier is a free, AGPL-licensed app that keeps your career history in one profile, drafts a resume and cover letter for each job and tracks the applications. It runs as a desktop app on Windows and Linux or on your own server, with a model you choose. This review uses the [project site](https://dossier.aien.me), the repository, its privacy file and its wiki. PromptQuorum has not installed or tested Dossier.',
    metaDescription: 'Dossier review: AGPL job search app for tailored resumes and tracking. With a hosted model, resume import sends the full file, contacts included.',
    twitterDescription: 'Dossier writes tailored resumes on your own machine or server. Importing a resume sends the whole file text to the model you chose.',
    audience: 'Job seekers who want tailored application documents and tracking on their own machine and need to know what a model receives.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dossier review',
    targetKeywords: [
      'dossier job search app',
      'dossier review',
      'self hosted resume builder',
      'dossier ollama',
      'job application tracker open source',
      'local ai cover letter',
      'AienTech dossier',
    ],
    current_models_mentioned: ['qwen2.5:7b'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Dossier is a free job search app that writes a tailored resume and cover letter from your profile and tracks each application.** **According to the project, a local model keeps your documents on your hardware; with a hosted one, importing a resume sends the whole file text to that provider.**',
    quickAnswerTop: {
      en: {
        question: 'Can Dossier work with a local model?',
        answer: 'Yes. The documentation covers Ollama and LM Studio, and says that with a local model your profile, postings and documents never leave your server.',
        bullets: [
          'Desktop app for Windows and Linux, none for macOS yet.',
          'Drafts use only facts from your profile, according to the maker.',
          'Single user, desktop browser only, English interface.',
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
        label: 'Before You Install Dossier',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Dossier?',
        anchor: 'what-is-dossier',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features and Local Models',
        anchor: 'key-features',
      },
      {
        label: 'Who Should Use It',
        anchor: 'who-should-use',
      },
      {
        label: 'What We Could Not Verify',
        anchor: 'who-should-not-use',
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
            text: 'Dossier is a self-hosted job search app that turns one career profile into tailored resumes and cover letters and tracks the applications.',
          },
          {
            type: 'plain-terms',
            text: 'You paste a job ad, it shows which requirements your profile covers, and an AI model drafts the documents for you to edit.',
          },
        ],
        items: [
          'Sixteen resume themes and PDF output, according to the project.',
          'Optional job search through portals you switch on, some of which need their own key.',
          'Gmail, Calendar and MCP connections are optional.',
          'It drafts; it does not send applications without your confirmation.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the project’s own pages and one public issue, read on 25 December 2026. PromptQuorum has not installed or tested Dossier.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Dossier',
        content: '**Check five things first: the model, resume import, background requests, the job sources and the limits of the desktop app.**',
        items: [
          'Model: the desktop app includes no model. You connect Ollama, LM Studio or a hosted API; per the [provider guide](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider), ChatGPT Plus or Claude Pro subscriptions do not include API use.',
          'Resume import: [PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) says the whole file text goes to the model, contact details and references included.',
          'Background requests: the same file lists a daily update check (on by default), requests for project notices and the portal catalog, and a usage ping only if you agree.',
          'Job sources: the [job source page](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) says the optional German federal job board source is used without that agency’s permission; it stays off until you accept a note.',
          'Open report: a user says in [issue 196](https://github.com/AienTech/dossier/issues/196) that importing a long resume failed with a cut-off answer on a hosted model.',
          'Alternatives: [Reactive Resume](/power-local-llm/reactive-resume-review) if you mainly want a resume builder that can also be used in the browser.',
        ],
        note: 'The first four points are the project’s own statements; the fifth is a user report that we did not reproduce.',
      },
      overview: {
        id: 'what-is-dossier',
        title: 'What Is Dossier?',
        content: [
          '**Dossier is for one person: one password, your own database and a model of your choice.** You write your profile once or start it from a PDF, Word or Markdown resume.',
          'For each posting it lists the requirements, marks what your profile covers, shows gaps instead of filling them, and drafts documents you can refine in a chat.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: ['**Download the desktop app, or run the container if you want a server.**'],
        columns: ['Option', 'Details'],
        rows: [
          {
            Option: 'Desktop app',
            Details: '[GitHub Releases](https://github.com/AienTech/dossier/releases/latest)',
          },
          {
            Option: 'Server or macOS',
            Details: 'Docker or Node.js; Docker also on macOS',
          },
          {
            Option: 'Memory',
            Details: 'About 2 GB free for the Docker setup, plus what a local model needs',
          },
          {
            Option: 'Price',
            Details: 'Free; hosted models and some job portals are billed by their providers',
          },
          {
            Option: 'Website',
            Details: '[dossier.aien.me](https://dossier.aien.me)',
          },
          {
            Option: 'Privacy',
            Details: '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) (self-hosted app)',
          },
          {
            Option: 'Source code',
            Details: '[GitHub](https://github.com/AienTech/dossier), AGPL-3.0',
          },
        ],
        note: 'The latest release read for this review was 1.16.0, published on 13 December 2026, which was also the date of the newest commit read. The [desktop page](https://github.com/AienTech/dossier/wiki/Desktop-app) says the Windows installer is not signed, so SmartScreen may warn.',
      },
      features: {
        id: 'key-features',
        title: 'Features and Local Models',
        content: ['**These items come from the README and wiki; none was tested.**'],
        items: [
          '**Match view.** Shows which requirements of a posting your profile covers and which it does not.',
          '**Documents.** Tailored resume, cover letter and application email, with earlier versions kept.',
          '**Tracking.** A board, a table and a calendar for applications.',
          '**Local models.** The [provider guide](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider) suggests `qwen2.5:7b`, about 6 GB of memory, and calls its suggestions not yet benchmarked. On a CPU a whole application can take several minutes.',
          '**MCP connector.** Off by default; what a connected assistant reads goes to that assistant’s provider.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          'Job seekers who apply to many postings and want one profile behind every document.',
          'People who want application data in their own database.',
          'Users with a computer that can run a local model, or who accept what a hosted one receives.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          'How good the drafts are, with local or hosted models.',
          'Whether the facts-only rule holds in practice.',
          'Speed and memory use on a home computer with a local model.',
          'The user-reported import failure in issue 196.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: ['App', 'Platforms', 'Price / license', 'Key difference'],
        rows: [
          {
            App: '[Reactive Resume](/power-local-llm/reactive-resume-review)',
            Platforms: 'Web, iOS, Android, self-hosted',
            'Price / license': 'Free / MIT',
            'Key difference': 'Resume and cover letter builder with application tracking and an optional assistant',
          },
          {
            App: '[ThunderAI](/power-local-llm/thunderai-review)',
            Platforms: 'Mac, Windows, Linux (Thunderbird)',
            'Price / license': 'Free / GPL-3.0',
            'Key difference': 'Works on email inside Thunderbird rather than on resumes',
          },
        ],
        note: 'Check each project’s current documentation; PromptQuorum has not run them side by side.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Dossier send applications by itself?',
            a: 'No. The maker says nothing is sent or applied for without your confirmation, and the job agent only prepares drafts.',
          },
          {
            q: 'Is there a macOS app?',
            a: 'Not yet, according to the desktop page. Docker or Node.js can run it instead.',
          },
          {
            q: 'Is the interface available in other languages?',
            a: 'The interface is in English. The maker says documents can be written in other languages, with 21 built in.',
          },
          {
            q: 'Can several people share one installation?',
            a: 'No. It has one password and one profile.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Dossier is a sensible candidate for a single job seeker who wants tailored documents and application tracking on their own hardware, and its privacy file is detailed about what leaves it. Use a local model if your resume should not reach a provider, and read every draft before you send it.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[dossier.aien.me](https://dossier.aien.me) — product claims, read 25 December 2026',
          '[GitHub: AienTech/dossier](https://github.com/AienTech/dossier) — README and releases, read 25 December 2026',
          '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) — what is stored and what leaves your server',
          '[Wiki: AI provider](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider), [desktop app](https://github.com/AienTech/dossier/wiki/Desktop-app), [job sources](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) — models, desktop app and job portals',
          '[Issue 196 (user report, open when read)](https://github.com/AienTech/dossier/issues/196)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Reactive Resume](/power-local-llm/reactive-resume-review) — an open-source resume and cover letter builder.',
          '[ThunderAI](/power-local-llm/thunderai-review) — an AI add-on for email in Thunderbird.',
          '[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Dossier Review: Resume Import Sends the Whole File',
      description: 'Dossier review: AGPL job search app for tailored resumes and tracking. With a hosted model, resume import sends the full file, contacts included.',
      url: 'https://www.promptquorum.com/power-local-llm/dossier-review',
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
      proficiencyLevel: 'Intermediate',
      audience: {
        '@type': 'Audience',
        audienceType: 'Job seekers who want to self-host their application documents',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Dossier',
        },
        {
          '@type': 'Thing',
          name: 'Resume builder',
        },
        {
          '@type': 'Thing',
          name: 'Job application tracking',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/dossier-review',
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
          name: 'Dossier Review',
          item: 'https://www.promptquorum.com/power-local-llm/dossier-review',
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
    title: 'Dossier: Lebenslauf-Import sendet die ganze Datei',
    seoTitle: 'Dossier: Lebenslauf-Import sendet die ganze Datei',
    intro: 'Dossier ist eine kostenlose App unter AGPL, die Ihren Werdegang in einem Profil hält, für jede Stelle Lebenslauf und Anschreiben entwirft und Bewerbungen verfolgt. Sie läuft als Desktop-App unter Windows und Linux oder auf Ihrem eigenen Server, mit einem Modell Ihrer Wahl. Grundlage sind die [Projektseite](https://dossier.aien.me), das Repository, die Datenschutzdatei und das Wiki. PromptQuorum hat Dossier weder installiert noch getestet.',
    metaDescription: 'Dossier Review: AGPL-App für angepasste Lebensläufe und Bewerbungen. Bei gehostetem Modell sendet der Import die ganze Datei samt Kontaktdaten.',
    twitterDescription: 'Dossier erstellt angepasste Lebensläufe auf eigenem Rechner oder Server. Der Import sendet den ganzen Dateitext an das gewählte Modell.',
    audience: 'Bewerber, die angepasste Unterlagen und Nachverfolgung auf dem eigenen Rechner wollen und wissen müssen, was ein Modell erhält.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dossier Review',
    targetKeywords: [
      'dossier bewerbungs app',
      'dossier review',
      'lebenslauf generator selbst hosten',
      'dossier ollama',
      'bewerbungen verwalten open source',
      'anschreiben lokale ki',
      'AienTech dossier',
    ],
    current_models_mentioned: ['qwen2.5:7b'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Dossier ist eine kostenlose Bewerbungs-App, die aus Ihrem Profil Lebenslauf und Anschreiben entwirft und jede Bewerbung verfolgt.** **Laut Projekt bleiben die Unterlagen mit lokalem Modell auf Ihrer Hardware; bei einem gehosteten geht beim Import der ganze Dateitext an diesen Anbieter.**',
    quickAnswerTop: {
      de: {
        question: 'Funktioniert Dossier mit einem lokalen Modell?',
        answer: 'Ja. Die Dokumentation beschreibt Ollama und LM Studio und sagt, dass Profil, Anzeigen und Unterlagen dann Ihren Server nie verlassen.',
        bullets: [
          'Desktop-App für Windows und Linux, noch keine für macOS.',
          'Entwürfe nutzen laut Anbieter nur Fakten aus Ihrem Profil.',
          'Ein Nutzer, nur Desktop-Browser, englische Oberfläche.',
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
        label: 'Bevor Sie Dossier installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Dossier?',
        anchor: 'what-is-dossier',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen und lokale Modelle',
        anchor: 'key-features',
      },
      {
        label: 'Für wen es geeignet ist',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
      },
      {
        label: 'Alternativen und Konkurrenten',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufig gestellte Fragen',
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
            text: 'Dossier ist eine selbst gehostete Bewerbungs-App, die aus einem Profil angepasste Lebensläufe und Anschreiben macht und Bewerbungen verfolgt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie fügen eine Stellenanzeige ein, sehen, welche Anforderungen Ihr Profil abdeckt, und ein KI-Modell entwirft die Unterlagen zum Bearbeiten.',
          },
        ],
        items: [
          'Sechzehn Lebenslauf-Designs und PDF-Ausgabe laut Projekt.',
          'Optionale Jobsuche über Portale, die Sie einschalten; manche brauchen einen eigenen Schlüssel.',
          'Gmail-, Kalender- und MCP-Anbindung sind optional.',
          'Es entwirft; ohne Ihre Bestätigung wird keine Bewerbung verschickt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Stand der Projektseiten und eines öffentlichen Issues am 25. Dezember 2026. PromptQuorum hat Dossier weder installiert noch getestet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Dossier installieren',
        content: '**Vorab fünf Punkte prüfen: Modell, Lebenslauf-Import, Hintergrundanfragen, Jobquellen und Grenzen der Desktop-App.**',
        items: [
          'Modell: Die Desktop-App bringt keines mit. Sie verbinden Ollama, LM Studio oder eine gehostete API; laut [Anbieter-Anleitung](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider) enthalten Abos wie ChatGPT Plus oder Claude Pro keine API-Nutzung.',
          'Lebenslauf-Import: Laut [PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) geht der ganze Dateitext an das Modell, Kontaktdaten und Referenzen eingeschlossen.',
          'Hintergrundanfragen: Dieselbe Datei nennt eine tägliche Update-Prüfung (standardmäßig an), Abrufe von Projektmeldungen und Portalkatalog und einen Nutzungsping nur mit Zustimmung.',
          'Jobquellen: Laut [Seite zu den Jobquellen](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) wird die optionale Quelle der Bundesagentur für Arbeit ohne deren Erlaubnis genutzt; sie bleibt aus, bis Sie einen Hinweis bestätigen.',
          'Offener Bericht: Ein Nutzer schildert in [Issue 196](https://github.com/AienTech/dossier/issues/196), dass der Import eines langen Lebenslaufs mit einem gehosteten Modell an einer abgeschnittenen Antwort scheiterte.',
          'Alternative: [Reactive Resume](/de/power-local-llm/reactive-resume-review), wenn Sie vor allem einen Lebenslauf-Baukasten wollen, der auch im Browser läuft.',
        ],
        note: 'Die ersten vier Punkte sind Angaben des Projekts; der fünfte ist ein Nutzerbericht, den wir nicht nachgestellt haben.',
      },
      overview: {
        id: 'what-is-dossier',
        title: 'Was ist Dossier?',
        content: [
          '**Dossier ist für eine Person: ein Passwort, Ihre eigene Datenbank und ein Modell Ihrer Wahl.** Das Profil schreiben Sie einmal oder starten es aus einem Lebenslauf als PDF, Word oder Markdown.',
          'Zu jeder Anzeige listet es die Anforderungen, markiert, was Ihr Profil abdeckt, zeigt Lücken statt sie zu füllen und entwirft Unterlagen, die Sie im Chat verfeinern.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: ['**Desktop-App herunterladen oder für einen Server den Container starten.**'],
        columns: ['Option', 'Details'],
        rows: [
          {
            Option: 'Desktop-App',
            Details: '[GitHub Releases](https://github.com/AienTech/dossier/releases/latest)',
          },
          {
            Option: 'Server oder macOS',
            Details: 'Docker oder Node.js; Docker auch auf macOS',
          },
          {
            Option: 'Arbeitsspeicher',
            Details: 'Etwa 2 GB frei für das Docker-Setup, plus Bedarf eines lokalen Modells',
          },
          {
            Option: 'Preis',
            Details: 'Kostenlos; gehostete Modelle und manche Jobportale rechnen selbst ab',
          },
          {
            Option: 'Website',
            Details: '[dossier.aien.me](https://dossier.aien.me)',
          },
          {
            Option: 'Datenschutz',
            Details: '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) (selbst gehostete App)',
          },
          {
            Option: 'Quellcode',
            Details: '[GitHub](https://github.com/AienTech/dossier), AGPL-3.0',
          },
        ],
        note: 'Die neueste gelesene Version ist 1.16.0 vom 13. Dezember 2026, zugleich das Datum des neuesten gelesenen Commits. Laut [Desktop-Seite](https://github.com/AienTech/dossier/wiki/Desktop-app) ist der Windows-Installer nicht signiert, SmartScreen kann daher warnen.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen und lokale Modelle',
        content: ['**Die Punkte stammen aus README und Wiki; keiner wurde getestet.**'],
        items: [
          '**Abgleich.** Zeigt, welche Anforderungen einer Anzeige Ihr Profil abdeckt und welche nicht.',
          '**Unterlagen.** Angepasster Lebenslauf, Anschreiben und Bewerbungsmail, mit früheren Fassungen.',
          '**Nachverfolgung.** Board, Tabelle und Kalender für Bewerbungen.',
          '**Lokale Modelle.** Die [Anbieter-Anleitung](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider) schlägt `qwen2.5:7b` mit etwa 6 GB Speicherbedarf vor und nennt ihre Vorschläge noch nicht gemessen. Auf einer CPU kann eine ganze Bewerbung mehrere Minuten dauern.',
          '**MCP-Connector.** Standardmäßig aus; was ein verbundener Assistent liest, geht an dessen Anbieter.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es geeignet ist',
        items: [
          'Bewerber, die viele Stellen anschreiben und ein Profil hinter allen Unterlagen wollen.',
          'Menschen, die Bewerbungsdaten in der eigenen Datenbank halten möchten.',
          'Nutzer mit einem Rechner für lokale Modelle, oder die akzeptieren, was ein gehostetes erhält.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          'Wie gut die Entwürfe mit lokalen oder gehosteten Modellen sind.',
          'Ob die Nur-Fakten-Regel in der Praxis hält.',
          'Tempo und Speicherbedarf auf einem Heimrechner mit lokalem Modell.',
          'Der gemeldete Importfehler aus Issue 196.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen und Konkurrenten',
        columns: ['App', 'Plattformen', 'Preis / Lizenz', 'Wichtigster Unterschied'],
        rows: [
          {
            App: '[Reactive Resume](/de/power-local-llm/reactive-resume-review)',
            Plattformen: 'Web, iOS, Android, selbst gehostet',
            'Preis / Lizenz': 'Kostenlos / MIT',
            'Wichtigster Unterschied': 'Lebenslauf- und Anschreiben-Baukasten mit Bewerbungsverwaltung und optionalem Assistenten',
          },
          {
            App: '[ThunderAI](/de/power-local-llm/thunderai-review)',
            Plattformen: 'Mac, Windows, Linux (Thunderbird)',
            'Preis / Lizenz': 'Kostenlos / GPL-3.0',
            'Wichtigster Unterschied': 'Arbeitet an E-Mails in Thunderbird statt an Lebensläufen',
          },
        ],
        note: 'Prüfen Sie die aktuelle Dokumentation; PromptQuorum hat die Werkzeuge nicht nebeneinander ausgeführt.',
      },
      faq: {
        id: 'faq',
        title: 'Häufig gestellte Fragen',
        faqs: [
          {
            q: 'Verschickt Dossier selbst Bewerbungen?',
            a: 'Nein. Laut Anbieter wird ohne Ihre Bestätigung nichts verschickt, und der Job-Agent bereitet nur Entwürfe vor.',
          },
          {
            q: 'Gibt es eine macOS-App?',
            a: 'Laut Desktop-Seite noch nicht. Stattdessen läuft es über Docker oder Node.js.',
          },
          {
            q: 'Gibt es die Oberfläche auf Deutsch?',
            a: 'Die Oberfläche ist englisch. Laut Anbieter lassen sich Unterlagen in anderen Sprachen schreiben, 21 sind eingebaut.',
          },
          {
            q: 'Können mehrere Personen eine Installation nutzen?',
            a: 'Nein. Es gibt ein Passwort und ein Profil.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Dossier ist ein vernünftiger Kandidat für einzelne Bewerber, die angepasste Unterlagen und Nachverfolgung auf eigener Hardware wollen, und die Datenschutzdatei beschreibt genau, was sie verlässt. Nutzen Sie ein lokales Modell, wenn Ihr Lebenslauf keinen Anbieter erreichen soll, und lesen Sie jeden Entwurf vor dem Versand.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[dossier.aien.me](https://dossier.aien.me) — Produktaussagen, gelesen am 25. Dezember 2026',
          '[GitHub: AienTech/dossier](https://github.com/AienTech/dossier) — README und Releases, gelesen am 25. Dezember 2026',
          '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) — was gespeichert wird und was den Server verlässt',
          '[Wiki: AI provider](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider), [desktop app](https://github.com/AienTech/dossier/wiki/Desktop-app), [job sources](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) — Modelle, Desktop-App und Jobportale',
          '[Issue 196 (Nutzerbericht, beim Lesen offen)](https://github.com/AienTech/dossier/issues/196)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[Reactive Resume](/de/power-local-llm/reactive-resume-review) — quelloffener Baukasten für Lebenslauf und Anschreiben.',
          '[ThunderAI](/de/power-local-llm/thunderai-review) — KI-Add-on für E-Mails in Thunderbird.',
          '[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog für lokale KI.',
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
    title: 'Dossier: al importar el CV se envía todo el archivo',
    seoTitle: 'Dossier: al importar el CV se envía todo el archivo',
    intro: 'Dossier es una app gratuita con licencia AGPL que guarda tu trayectoria en un perfil, redacta un CV y una carta para cada puesto y sigue las candidaturas. Funciona como app de escritorio en Windows y Linux o en tu propio servidor, con el modelo que elijas. Esta reseña usa la [web del proyecto](https://dossier.aien.me), el repositorio, su archivo de privacidad y la wiki. PromptQuorum no ha instalado ni probado Dossier.',
    metaDescription: 'Dossier a examen: app AGPL para CV a medida y seguimiento. Con un modelo alojado, importar el CV envía el archivo entero, datos de contacto incluidos.',
    twitterDescription: 'Dossier redacta CV a medida en tu equipo o servidor. Al importar un CV, envía todo el texto del archivo al modelo elegido.',
    audience: 'Personas que buscan empleo, quieren documentos a medida y seguimiento en su equipo y necesitan saber qué recibe un modelo.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dossier reseña',
    targetKeywords: [
      'dossier app empleo',
      'dossier reseña',
      'creador de cv autoalojado',
      'dossier ollama',
      'seguimiento de candidaturas código abierto',
      'carta de presentación ia local',
      'AienTech dossier',
    ],
    current_models_mentioned: ['qwen2.5:7b'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Dossier es una app gratuita de búsqueda de empleo que redacta un CV y una carta a partir de tu perfil y sigue cada candidatura.** **Según el proyecto, con un modelo local tus documentos se quedan en tu hardware; con uno alojado, importar un CV envía todo el texto del archivo a ese proveedor.**',
    quickAnswerTop: {
      es: {
        question: '¿Funciona Dossier con un modelo local?',
        answer: 'Sí. La documentación cubre Ollama y LM Studio y afirma que así tu perfil, las ofertas y los documentos nunca salen de tu servidor.',
        bullets: [
          'App de escritorio para Windows y Linux; aún no para macOS.',
          'Según el proyecto, los borradores usan solo datos de tu perfil.',
          'Un solo usuario, navegador de escritorio e interfaz en inglés.',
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
        label: 'Antes de instalar Dossier',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Dossier?',
        anchor: 'what-is-dossier',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones y modelos locales',
        anchor: 'key-features',
      },
      {
        label: 'Para quién es',
        anchor: 'who-should-use',
      },
      {
        label: 'Lo que no pudimos verificar',
        anchor: 'who-should-not-use',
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
            text: 'Dossier es una app autoalojada que convierte un perfil profesional en CV y cartas a medida y hace seguimiento de las candidaturas.',
          },
          {
            type: 'plain-terms',
            text: 'Pegas una oferta, ves qué requisitos cubre tu perfil y un modelo de IA redacta los documentos para que los edites.',
          },
        ],
        items: [
          'Dieciséis diseños de CV y salida en PDF, según el proyecto.',
          'Búsqueda de empleo opcional en los portales que actives; algunos piden su propia clave.',
          'Las conexiones con Gmail, Calendar y MCP son opcionales.',
          'Redacta borradores; no envía candidaturas sin tu confirmación.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en las páginas del proyecto y una incidencia pública, leídas el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Dossier.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Dossier',
        content: '**Comprueba antes cinco cosas: el modelo, la importación del CV, las peticiones en segundo plano, las fuentes de empleo y los límites de la app.**',
        items: [
          'Modelo: la app de escritorio no incluye ninguno. Conectas Ollama, LM Studio o una API alojada; según la [guía de proveedores](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider), suscripciones como ChatGPT Plus o Claude Pro no incluyen la API.',
          'Importación del CV: [PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) dice que todo el texto del archivo va al modelo, incluidos contactos y referencias.',
          'Peticiones en segundo plano: el mismo archivo cita una comprobación diaria de versiones (activada por defecto), descargas de avisos y del catálogo de portales, y un ping de uso solo si aceptas.',
          'Fuentes de empleo: la [página de fuentes](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) indica que la fuente opcional de la agencia federal alemana de empleo se usa sin su permiso; sigue apagada hasta que aceptes un aviso.',
          'Informe abierto: un usuario cuenta en la [incidencia 196](https://github.com/AienTech/dossier/issues/196) que importar un CV largo falló por una respuesta cortada en un modelo alojado.',
          'Alternativa: [Reactive Resume](/es/power-local-llm/reactive-resume-review), si buscas sobre todo un creador de CV que también se use en el navegador.',
        ],
        note: 'Los cuatro primeros puntos son afirmaciones del proyecto; el quinto es un informe de un usuario que no hemos reproducido.',
      },
      overview: {
        id: 'what-is-dossier',
        title: '¿Qué es Dossier?',
        content: [
          '**Dossier es para una persona: una contraseña, tu propia base de datos y el modelo que elijas.** Escribes el perfil una vez o lo creas desde un CV en PDF, Word o Markdown.',
          'Para cada oferta enumera los requisitos, marca los que cubre tu perfil, muestra las carencias en vez de rellenarlas y redacta documentos que puedes afinar en un chat.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Descarga la app de escritorio o ejecuta el contenedor si quieres un servidor.**',
        ],
        columns: ['Opción', 'Detalles'],
        rows: [
          {
            Opción: 'App de escritorio',
            Detalles: '[GitHub Releases](https://github.com/AienTech/dossier/releases/latest)',
          },
          {
            Opción: 'Servidor o macOS',
            Detalles: 'Docker o Node.js; Docker también en macOS',
          },
          {
            Opción: 'Memoria',
            Detalles: 'Unos 2 GB libres para la instalación con Docker, más lo que pida un modelo local',
          },
          {
            Opción: 'Precio',
            Detalles: 'Gratis; los modelos alojados y algunos portales cobran aparte',
          },
          {
            Opción: 'Web',
            Detalles: '[dossier.aien.me](https://dossier.aien.me)',
          },
          {
            Opción: 'Privacidad',
            Detalles: '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) (app autoalojada)',
          },
          {
            Opción: 'Código fuente',
            Detalles: '[GitHub](https://github.com/AienTech/dossier), AGPL-3.0',
          },
        ],
        note: 'La última versión leída es la 1.16.0, publicada el 13 de diciembre de 2026, fecha también del commit más reciente leído. La [página de escritorio](https://github.com/AienTech/dossier/wiki/Desktop-app) avisa de que el instalador de Windows no está firmado y SmartScreen puede alertar.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones y modelos locales',
        content: ['**Estos puntos proceden del README y la wiki; no se ha probado ninguno.**'],
        items: [
          '**Comparación.** Muestra qué requisitos de una oferta cubre tu perfil y cuáles no.',
          '**Documentos.** CV a medida, carta y correo de candidatura, con versiones anteriores.',
          '**Seguimiento.** Tablero, tabla y calendario de candidaturas.',
          '**Modelos locales.** La [guía de proveedores](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider) propone `qwen2.5:7b`, unos 6 GB de memoria, y dice que sus sugerencias aún no están medidas. En CPU, una candidatura completa puede tardar varios minutos.',
          '**Conector MCP.** Desactivado por defecto; lo que lea un asistente conectado va a su proveedor.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          'Quien envía muchas candidaturas y quiere un solo perfil detrás de cada documento.',
          'Personas que quieren sus datos de candidatura en su propia base de datos.',
          'Usuarios con un equipo capaz de ejecutar un modelo local, o que aceptan lo que recibe uno alojado.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          'La calidad de los borradores con modelos locales o alojados.',
          'Si la regla de usar solo hechos se cumple en la práctica.',
          'Velocidad y memoria en un equipo doméstico con modelo local.',
          'El fallo de importación descrito en la incidencia 196.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: ['App', 'Plataformas', 'Precio / licencia', 'Diferencia clave'],
        rows: [
          {
            App: '[Reactive Resume](/es/power-local-llm/reactive-resume-review)',
            Plataformas: 'Web, iOS, Android, autoalojado',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Creador de CV y cartas con seguimiento de candidaturas y asistente opcional',
          },
          {
            App: '[ThunderAI](/es/power-local-llm/thunderai-review)',
            Plataformas: 'Mac, Windows, Linux (Thunderbird)',
            'Precio / licencia': 'Gratis / GPL-3.0',
            'Diferencia clave': 'Trabaja con el correo en Thunderbird, no con el CV',
          },
        ],
        note: 'Consulta la documentación actual de cada proyecto; PromptQuorum no los ha comparado en funcionamiento.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Dossier envía candidaturas por su cuenta?',
            a: 'No. Según el proyecto, nada se envía sin tu confirmación y el agente de empleo solo prepara borradores.',
          },
          {
            q: '¿Hay app para macOS?',
            a: 'Todavía no, según la página de escritorio. Se puede usar con Docker o Node.js.',
          },
          {
            q: '¿La interfaz está en español?',
            a: 'La interfaz está en inglés. Según el proyecto, los documentos pueden escribirse en otros idiomas, con 21 incluidos.',
          },
          {
            q: '¿Pueden usar varias personas una instalación?',
            a: 'No. Tiene una contraseña y un perfil.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Dossier es una opción razonable para quien busca empleo por su cuenta y quiere documentos a medida y seguimiento en su propio hardware, y su archivo de privacidad detalla qué sale de él. Usa un modelo local si tu CV no debe llegar a un proveedor y lee cada borrador antes de enviarlo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[dossier.aien.me](https://dossier.aien.me) — afirmaciones del producto, leídas el 25 de diciembre de 2026',
          '[GitHub: AienTech/dossier](https://github.com/AienTech/dossier) — README y versiones, leídos el 25 de diciembre de 2026',
          '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) — qué se guarda y qué sale de tu servidor',
          '[Wiki: AI provider](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider), [desktop app](https://github.com/AienTech/dossier/wiki/Desktop-app), [job sources](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) — modelos, app de escritorio y portales de empleo',
          '[Incidencia 196 (informe de usuario, abierta al leerla)](https://github.com/AienTech/dossier/issues/196)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reactive Resume](/es/power-local-llm/reactive-resume-review) — creador de CV y cartas de código abierto.',
          '[ThunderAI](/es/power-local-llm/thunderai-review) — complemento de IA para el correo en Thunderbird.',
          '[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    title: 'Dossier : l’import de CV envoie le fichier en entier',
    seoTitle: 'Dossier : l’import de CV envoie le fichier en entier',
    intro: 'Dossier est une application gratuite sous licence AGPL qui réunit votre parcours dans un profil, rédige un CV et une lettre pour chaque poste et suit les candidatures. Elle fonctionne en application de bureau sous Windows et Linux ou sur votre serveur, avec le modèle de votre choix. Cet avis s’appuie sur le [site du projet](https://dossier.aien.me), le dépôt, le fichier de confidentialité et le wiki. PromptQuorum n’a ni installé ni testé Dossier.',
    metaDescription: 'Avis Dossier : application AGPL pour CV ciblés et suivi. Avec un modèle hébergé, l’import du CV envoie le fichier entier, coordonnées comprises.',
    twitterDescription: 'Dossier rédige des CV ciblés sur votre machine ou serveur. L’import d’un CV envoie tout le texte du fichier au modèle choisi.',
    audience: 'Candidats qui veulent des documents ciblés et un suivi sur leur machine et doivent savoir ce que reçoit un modèle.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dossier avis',
    targetKeywords: [
      'dossier application emploi',
      'dossier avis',
      'générateur de cv auto-hébergé',
      'dossier ollama',
      'suivi de candidatures open source',
      'lettre de motivation ia locale',
      'AienTech dossier',
    ],
    current_models_mentioned: ['qwen2.5:7b'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Dossier est une application gratuite de recherche d’emploi qui rédige un CV et une lettre à partir de votre profil et suit chaque candidature.** **Selon le projet, avec un modèle local vos documents restent sur votre matériel ; avec un modèle hébergé, l’import d’un CV envoie tout le texte du fichier à ce fournisseur.**',
    quickAnswerTop: {
      fr: {
        question: 'Dossier fonctionne-t-il avec un modèle local ?',
        answer: 'Oui. La documentation couvre Ollama et LM Studio et indique qu’alors profil, annonces et documents ne quittent jamais votre serveur.',
        bullets: [
          'Application de bureau pour Windows et Linux, pas encore pour macOS.',
          'Selon le projet, les brouillons n’utilisent que les faits de votre profil.',
          'Un seul utilisateur, navigateur de bureau, interface en anglais.',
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
        label: 'Avant d’installer Dossier',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Dossier ?',
        anchor: 'what-is-dossier',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions et modèles locaux',
        anchor: 'key-features',
      },
      {
        label: 'Pour qui',
        anchor: 'who-should-use',
      },
      {
        label: 'Ce que nous n’avons pas pu vérifier',
        anchor: 'who-should-not-use',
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
            text: 'Dossier est une application auto-hébergée qui transforme un profil en CV et lettres ciblés et suit les candidatures.',
          },
          {
            type: 'plain-terms',
            text: 'Vous collez une annonce, voyez quelles exigences votre profil couvre, et un modèle d’IA rédige les documents que vous corrigez.',
          },
        ],
        items: [
          'Seize thèmes de CV et export PDF, selon le projet.',
          'Recherche d’offres optionnelle sur les portails que vous activez ; certains demandent une clé.',
          'Les liaisons Gmail, Agenda et MCP sont facultatives.',
          'Il prépare des brouillons et n’envoie rien sans votre confirmation.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'D’après les pages du projet et un ticket public, lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Dossier.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Dossier',
        content: '**Vérifiez d’abord cinq points : le modèle, l’import du CV, les requêtes en arrière-plan, les sources d’offres et les limites de l’application.**',
        items: [
          'Modèle : l’application n’en contient aucun. Vous reliez Ollama, LM Studio ou une API hébergée ; selon le [guide des fournisseurs](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider), les abonnements ChatGPT Plus ou Claude Pro n’incluent pas l’API.',
          'Import du CV : [PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) indique que tout le texte du fichier part au modèle, coordonnées et références comprises.',
          'Requêtes en arrière-plan : ce même fichier cite une vérification de mise à jour quotidienne (activée par défaut), la récupération d’avis et du catalogue de portails, et un signal d’usage seulement avec votre accord.',
          'Sources d’offres : la [page dédiée](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) précise que la source facultative de l’agence fédérale allemande pour l’emploi est utilisée sans son autorisation ; elle reste coupée tant que vous n’acceptez pas un avertissement.',
          'Signalement ouvert : un utilisateur rapporte dans le [ticket 196](https://github.com/AienTech/dossier/issues/196) que l’import d’un long CV a échoué sur une réponse tronquée avec un modèle hébergé.',
          'Alternative : [Reactive Resume](/fr/power-local-llm/reactive-resume-review) si vous voulez surtout un créateur de CV utilisable aussi dans le navigateur.',
        ],
        note: 'Les quatre premiers points sont des déclarations du projet ; le cinquième est un signalement d’utilisateur que nous n’avons pas reproduit.',
      },
      overview: {
        id: 'what-is-dossier',
        title: 'Qu’est-ce que Dossier ?',
        content: [
          '**Dossier vise une seule personne : un mot de passe, votre propre base et le modèle de votre choix.** Vous saisissez le profil une fois ou le créez à partir d’un CV PDF, Word ou Markdown.',
          'Pour chaque annonce, il liste les exigences, marque ce que couvre votre profil, signale les manques sans les combler et rédige des documents à affiner dans une conversation.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: ['**Téléchargez l’application de bureau ou lancez le conteneur pour un serveur.**'],
        columns: ['Option', 'Détails'],
        rows: [
          {
            Option: 'Application de bureau',
            Détails: '[GitHub Releases](https://github.com/AienTech/dossier/releases/latest)',
          },
          {
            Option: 'Serveur ou macOS',
            Détails: 'Docker ou Node.js ; Docker aussi sous macOS',
          },
          {
            Option: 'Mémoire',
            Détails: 'Environ 2 Go libres pour l’installation Docker, plus les besoins d’un modèle local',
          },
          {
            Option: 'Prix',
            Détails: 'Gratuit ; modèles hébergés et certains portails facturés à part',
          },
          {
            Option: 'Site',
            Détails: '[dossier.aien.me](https://dossier.aien.me)',
          },
          {
            Option: 'Confidentialité',
            Détails: '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) (application auto-hébergée)',
          },
          {
            Option: 'Code source',
            Détails: '[GitHub](https://github.com/AienTech/dossier), AGPL-3.0',
          },
        ],
        note: 'La dernière version consultée est la 1.16.0, publiée le 13 décembre 2026, date aussi du commit le plus récent consulté. La [page bureau](https://github.com/AienTech/dossier/wiki/Desktop-app) précise que l’installateur Windows n’est pas signé et que SmartScreen peut alerter.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions et modèles locaux',
        content: ['**Ces éléments viennent du README et du wiki ; aucun n’a été testé.**'],
        items: [
          '**Comparaison.** Montre quelles exigences d’une annonce votre profil couvre ou non.',
          '**Documents.** CV ciblé, lettre et e-mail de candidature, avec les versions précédentes.',
          '**Suivi.** Tableau, liste et calendrier des candidatures.',
          '**Modèles locaux.** Le [guide des fournisseurs](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider) propose `qwen2.5:7b`, environ 6 Go de mémoire, et dit ses suggestions non encore mesurées. Sur processeur, une candidature complète peut prendre plusieurs minutes.',
          '**Connecteur MCP.** Coupé par défaut ; ce qu’un assistant relié lit part chez son fournisseur.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui',
        items: [
          'Candidats qui répondent à de nombreuses annonces et veulent un profil unique derrière chaque document.',
          'Personnes qui souhaitent garder leurs données de candidature dans leur propre base.',
          'Utilisateurs dont la machine peut faire tourner un modèle local, ou qui acceptent ce que reçoit un modèle hébergé.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          'La qualité des brouillons, avec un modèle local ou hébergé.',
          'Si la règle des seuls faits tient en pratique.',
          'La vitesse et la mémoire sur un ordinateur personnel avec modèle local.',
          'L’échec d’import décrit dans le ticket 196.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: ['Application', 'Plateformes', 'Prix / licence', 'Différence principale'],
        rows: [
          {
            Application: '[Reactive Resume](/fr/power-local-llm/reactive-resume-review)',
            Plateformes: 'Web, iOS, Android, auto-hébergé',
            'Prix / licence': 'Gratuit / MIT',
            'Différence principale': 'Créateur de CV et de lettres avec suivi des candidatures et assistant facultatif',
          },
          {
            Application: '[ThunderAI](/fr/power-local-llm/thunderai-review)',
            Plateformes: 'Mac, Windows, Linux (Thunderbird)',
            'Prix / licence': 'Gratuit / GPL-3.0',
            'Différence principale': 'Travaille sur les e-mails dans Thunderbird, pas sur le CV',
          },
        ],
        note: 'Consultez la documentation actuelle de chaque projet ; PromptQuorum ne les a pas comparés en conditions réelles.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Dossier envoie-t-il des candidatures tout seul ?',
            a: 'Non. Selon le projet, rien n’est envoyé sans votre confirmation et l’agent d’offres ne fait que préparer des brouillons.',
          },
          {
            q: 'Existe-t-il une application macOS ?',
            a: 'Pas encore, selon la page bureau. Docker ou Node.js permettent de l’utiliser.',
          },
          {
            q: 'L’interface est-elle en français ?',
            a: 'L’interface est en anglais. Selon le projet, les documents peuvent être rédigés dans d’autres langues, dont 21 intégrées.',
          },
          {
            q: 'Plusieurs personnes peuvent-elles partager une installation ?',
            a: 'Non. Il y a un mot de passe et un profil.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Dossier est un choix raisonnable pour un candidat seul qui veut des documents ciblés et un suivi sur son propre matériel, et son fichier de confidentialité détaille ce qui en sort. Prenez un modèle local si votre CV ne doit atteindre aucun fournisseur, et relisez chaque brouillon avant envoi.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[dossier.aien.me](https://dossier.aien.me) — déclarations sur le produit, lues le 25 décembre 2026',
          '[GitHub: AienTech/dossier](https://github.com/AienTech/dossier) — README et versions, lus le 25 décembre 2026',
          '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) — ce qui est conservé et ce qui quitte votre serveur',
          '[Wiki: AI provider](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider), [desktop app](https://github.com/AienTech/dossier/wiki/Desktop-app), [job sources](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) — modèles, application de bureau et portails d’offres',
          '[Ticket 196 (signalement d’utilisateur, ouvert à la lecture)](https://github.com/AienTech/dossier/issues/196)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Reactive Resume](/fr/power-local-llm/reactive-resume-review) — créateur de CV et de lettres open source.',
          '[ThunderAI](/fr/power-local-llm/thunderai-review) — module d’IA pour les e-mails dans Thunderbird.',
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
    theme: 'Productivity & Knowledge Tools',
    title: 'Dossier レビュー：履歴書の取込は全文を送信',
    seoTitle: 'Dossier レビュー：履歴書の取込は全文を送信',
    intro: 'Dossierは、職歴を1つのプロフィールにまとめ、求人ごとに履歴書とカバーレターを下書きし、応募状況を管理するAGPLの無料アプリです。WindowsとLinuxのデスクトップアプリ、または自分のサーバーで動き、モデルは自分で選びます。本レビューは[公式サイト](https://dossier.aien.me)、リポジトリ、プライバシー文書、Wikiに基づきます。PromptQuorumはDossierを導入も検証もしていません。',
    metaDescription: 'Dossierレビュー：求人ごとの履歴書作成と応募管理ができるAGPLアプリ。外部モデルでは、履歴書の取込時に連絡先を含むファイル全文が送られます。',
    twitterDescription: 'Dossierは自分のPCやサーバーで履歴書を作成します。履歴書を取り込むと、ファイル全文が選んだモデルに送られます。',
    audience: '応募書類の作成と管理を手元で行いたく、モデルに何が渡るかを知りたい求職者向け。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dossier レビュー',
    targetKeywords: [
      'dossier 求職アプリ',
      'dossier レビュー',
      '履歴書 作成 セルフホスト',
      'dossier ollama',
      '応募管理 オープンソース',
      'カバーレター ローカルAI',
      'AienTech dossier',
    ],
    current_models_mentioned: ['qwen2.5:7b'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Dossierは、プロフィールから履歴書とカバーレターを下書きし、応募を1件ずつ管理する無料の求職アプリです。** **開発元によるとローカルモデルなら書類は手元のハードウェアに残りますが、外部モデルでは履歴書の取込時にファイル全文がその事業者へ送られます。**',
    quickAnswerTop: {
      ja: {
        question: 'Dossierはローカルモデルで使えますか？',
        answer: 'はい。ドキュメントはOllamaとLM Studioを説明し、その場合プロフィール、求人、書類はサーバーの外に出ないとしています。',
        bullets: [
          'デスクトップ版はWindowsとLinux向けで、macOS版は未提供です。',
          '下書きはプロフィールの事実だけを使う、と開発元は述べています。',
          '利用者は1人、PCブラウザ向けで、画面は英語です。',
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
        label: 'Dossierをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Dossierとは',
        anchor: 'what-is-dossier',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '機能とローカルモデル',
        anchor: 'key-features',
      },
      {
        label: '向いている人',
        anchor: 'who-should-use',
      },
      {
        label: '確認できなかったこと',
        anchor: 'who-should-not-use',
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
            text: 'Dossierは、1つのプロフィールから求人に合わせた履歴書とカバーレターを作り、応募を管理するセルフホスト型アプリです。',
          },
          {
            type: 'plain-terms',
            text: '求人票を貼ると、どの要件を満たすかが表示され、AIモデルが書類を下書きします。内容は自分で直せます。',
          },
        ],
        items: [
          '履歴書テーマは16種類で、PDF出力に対応すると説明されています。',
          '有効にしたポータルから求人検索ができ、一部は専用キーが必要です。',
          'Gmail、カレンダー、MCPの接続は任意です。',
          '下書きまでを行い、確認なしに応募を送ることはありません。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認した公式ページと公開Issueに基づきます。PromptQuorumはDossierを導入も検証もしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Dossierをインストールする前に',
        content: '**導入前に5点を確認してください。モデル、履歴書の取込、裏で行う通信、求人の取得元、デスクトップ版の制限です。**',
        items: [
          'モデル：デスクトップ版にモデルは含まれません。Ollama、LM Studio、または外部APIに接続します。[プロバイダー案内](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider)によると、ChatGPT PlusやClaude ProなどのサブスクにAPI利用は含まれません。',
          '履歴書の取込：[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md)によると、連絡先や推薦者を含むファイル全文がモデルに送られます。',
          '裏で行う通信：同じ文書には、毎日の更新確認（初期設定でオン）、お知らせとポータル一覧の取得、同意した場合のみの利用状況の送信が挙げられています。',
          '求人の取得元：[取得元の説明](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source)によると、任意で使えるドイツ連邦雇用庁の取得元は同庁の許可を得ていません。注意書きに同意するまで無効です。',
          '未解決の報告：[Issue 196](https://github.com/AienTech/dossier/issues/196)で利用者が、長い履歴書の取込が外部モデルの回答切れで失敗したと述べています。',
          '代替案：ブラウザでも使える履歴書作成ツールが目的なら[Reactive Resume](/ja/power-local-llm/reactive-resume-review)。',
        ],
        note: '最初の4点はプロジェクト自身の説明で、5点目は利用者の報告です。当サイトでは再現していません。',
      },
      overview: {
        id: 'what-is-dossier',
        title: 'Dossierとは',
        content: [
          '**Dossierは1人用です。パスワードは1つ、データベースは自分のもの、モデルは自分で選びます。** プロフィールは一度入力するか、PDF、Word、Markdownの履歴書から作成します。',
          '求人ごとに要件を一覧にし、満たしている項目に印を付け、不足は埋めずに示し、チャットで直せる書類を下書きします。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**デスクトップ版をダウンロードするか、サーバーで使う場合はコンテナを起動します。**'],
        columns: ['項目', '内容'],
        rows: [
          {
            '項目': 'デスクトップ版',
            '内容': '[GitHub Releases](https://github.com/AienTech/dossier/releases/latest)',
          },
          {
            '項目': 'サーバーまたはmacOS',
            '内容': 'DockerまたはNode.js。macOSはDockerでも可',
          },
          {
            '項目': 'メモリ',
            '内容': 'Docker構成で空き約2GB。ローカルモデル分は別途',
          },
          {
            '項目': '価格',
            '内容': '無料。外部モデルや一部の求人ポータルは各社の料金',
          },
          {
            '項目': '公式サイト',
            '内容': '[dossier.aien.me](https://dossier.aien.me)',
          },
          {
            '項目': 'プライバシー',
            '内容': '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) （セルフホスト型）',
          },
          {
            '項目': 'ソースコード',
            '内容': '[GitHub](https://github.com/AienTech/dossier), AGPL-3.0',
          },
        ],
        note: '確認した最新版は2026年12月13日公開の1.16.0で、確認した最新コミットも同日です。[デスクトップ版の説明](https://github.com/AienTech/dossier/wiki/Desktop-app)によると、Windows版インストーラーは未署名で、SmartScreenの警告が出る場合があります。',
      },
      features: {
        id: 'key-features',
        title: '機能とローカルモデル',
        content: ['**以下はREADMEとWikiの記載で、いずれも検証していません。**'],
        items: [
          '**照合表示。** 求人の要件のうち、プロフィールで満たす項目と満たさない項目を示します。',
          '**書類。** 調整した履歴書、カバーレター、応募メールを作り、過去の版も残します。',
          '**応募管理。** ボード、表、カレンダーで管理します。',
          '**ローカルモデル。** [プロバイダー案内](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider)は約6GBのメモリを要する`qwen2.5:7b`を挙げ、推奨は未計測としています。CPUでは応募1件分に数分かかる場合があります。',
          '**MCPコネクター。** 初期設定はオフです。接続したアシスタントが読む内容は、その事業者に渡ります。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '多くの求人に応募し、1つのプロフィールから書類を作りたい人。',
          '応募データを自分のデータベースに置きたい人。',
          'ローカルモデルを動かせるPCがある人、または外部モデルに渡る内容を許容できる人。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          'ローカルモデルや外部モデルでの下書きの品質。',
          '事実のみを使うというルールが実際に守られるか。',
          '家庭用PCでローカルモデルを使う場合の速度とメモリ。',
          'Issue 196で報告された取込の失敗。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: ['アプリ', '対応環境', '価格 / ライセンス', '主な違い'],
        rows: [
          {
            'アプリ': '[Reactive Resume](/ja/power-local-llm/reactive-resume-review)',
            '対応環境': 'Web、iOS、Android、セルフホスト',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '応募管理と任意のアシスタントを備えた履歴書・カバーレター作成ツール',
          },
          {
            'アプリ': '[ThunderAI](/ja/power-local-llm/thunderai-review)',
            '対応環境': 'Mac、Windows、Linux（Thunderbird）',
            '価格 / ライセンス': '無料 / GPL-3.0',
            '主な違い': '履歴書ではなくThunderbird内のメールを扱う',
          },
        ],
        note: '各プロジェクトの最新ドキュメントを確認してください。当サイトは並べて実行していません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Dossierは自動で応募を送りますか？',
            a: 'いいえ。開発元によると確認なしに送信されることはなく、求人エージェントは下書きを用意するだけです。',
          },
          {
            q: 'macOS版はありますか？',
            a: 'デスクトップ版の説明では未提供です。DockerまたはNode.jsで利用できます。',
          },
          {
            q: '画面は日本語に対応していますか？',
            a: '画面は英語です。開発元によると書類は他の言語でも作成でき、21言語が内蔵されています。',
          },
          {
            q: '1つの環境を複数人で使えますか？',
            a: 'いいえ。パスワードもプロフィールも1つです。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: '手元のハードウェアで応募書類の調整と管理をしたい個人の求職者には、Dossierは検討に値します。何が外に出るかはプライバシー文書に詳しく書かれています。履歴書を事業者に渡したくない場合はローカルモデルを使い、送る前に下書きを必ず読んでください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[dossier.aien.me](https://dossier.aien.me) — 製品の説明、2026年12月25日確認',
          '[GitHub: AienTech/dossier](https://github.com/AienTech/dossier) — READMEとリリース、2026年12月25日確認',
          '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) — 保存される情報とサーバーから出る情報',
          '[Wiki: AI provider](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider), [desktop app](https://github.com/AienTech/dossier/wiki/Desktop-app), [job sources](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) — モデル、デスクトップ版、求人ポータル',
          '[Issue 196（利用者の報告、確認時点で未解決）](https://github.com/AienTech/dossier/issues/196)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Reactive Resume](/ja/power-local-llm/reactive-resume-review) — オープンソースの履歴書・カバーレター作成ツール。',
          '[ThunderAI](/ja/power-local-llm/thunderai-review) — Thunderbirdのメール向けAIアドオン。',
          '[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。',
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
    title: 'Dossier: importar o currículo envia o arquivo todo',
    seoTitle: 'Dossier: importar o currículo envia o arquivo todo',
    intro: 'O Dossier é um app gratuito sob licença AGPL que guarda sua trajetória em um perfil, redige currículo e carta para cada vaga e acompanha as candidaturas. Roda como app de desktop no Windows e no Linux ou no seu servidor, com o modelo que você escolher. Esta análise usa o [site do projeto](https://dossier.aien.me), o repositório, o arquivo de privacidade e a wiki. A PromptQuorum não instalou nem testou o Dossier.',
    metaDescription: 'Análise do Dossier: app AGPL de currículos sob medida e acompanhamento. Com modelo hospedado, importar o currículo envia o arquivo todo com contatos.',
    twitterDescription: 'O Dossier redige currículos sob medida no seu computador ou servidor. Importar um currículo envia todo o texto ao modelo escolhido.',
    audience: 'Quem procura emprego, quer documentos sob medida e acompanhamento no próprio computador e precisa saber o que o modelo recebe.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dossier análise',
    targetKeywords: [
      'dossier app de emprego',
      'dossier análise',
      'gerador de currículo auto-hospedado',
      'dossier ollama',
      'controle de candidaturas código aberto',
      'carta de apresentação ia local',
      'AienTech dossier',
    ],
    current_models_mentioned: ['qwen2.5:7b'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Dossier é um app gratuito de busca de emprego que redige currículo e carta a partir do seu perfil e acompanha cada candidatura.** **Segundo o projeto, com um modelo local os documentos ficam no seu hardware; com um hospedado, importar um currículo envia todo o texto do arquivo a esse provedor.**',
    quickAnswerTop: {
      pt: {
        question: 'O Dossier funciona com um modelo local?',
        answer: 'Sim. A documentação cobre Ollama e LM Studio e diz que assim o perfil, as vagas e os documentos nunca saem do seu servidor.',
        bullets: [
          'App de desktop para Windows e Linux; ainda não há para macOS.',
          'Segundo o projeto, os rascunhos usam apenas fatos do seu perfil.',
          'Um usuário, navegador de desktop e interface em inglês.',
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
        label: 'Antes de instalar o Dossier',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Dossier?',
        anchor: 'what-is-dossier',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos e modelos locais',
        anchor: 'key-features',
      },
      {
        label: 'Para quem é',
        anchor: 'who-should-use',
      },
      {
        label: 'O que não conseguimos verificar',
        anchor: 'who-should-not-use',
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
            text: 'O Dossier é um app auto-hospedado que transforma um perfil em currículos e cartas sob medida e acompanha as candidaturas.',
          },
          {
            type: 'plain-terms',
            text: 'Você cola uma vaga, vê quais requisitos seu perfil cobre e um modelo de IA redige os documentos para você editar.',
          },
        ],
        items: [
          'Dezesseis temas de currículo e saída em PDF, segundo o projeto.',
          'Busca de vagas opcional nos portais que você ativar; alguns pedem chave própria.',
          'As conexões com Gmail, Agenda e MCP são opcionais.',
          'Ele redige; nada é enviado sem a sua confirmação.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base nas páginas do projeto e em uma issue pública, lidas em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Dossier.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Dossier',
        content: '**Confira antes cinco pontos: o modelo, a importação do currículo, as requisições em segundo plano, as fontes de vagas e os limites do app.**',
        items: [
          'Modelo: o app de desktop não traz nenhum. Você conecta Ollama, LM Studio ou uma API hospedada; segundo o [guia de provedores](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider), assinaturas como ChatGPT Plus ou Claude Pro não incluem API.',
          'Importação do currículo: o [PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) diz que todo o texto do arquivo vai para o modelo, incluindo contatos e referências.',
          'Requisições em segundo plano: o mesmo arquivo cita uma checagem diária de atualização (ativada por padrão), busca de avisos e do catálogo de portais, e um ping de uso só se você concordar.',
          'Fontes de vagas: a [página de fontes](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) informa que a fonte opcional da agência federal de emprego alemã é usada sem permissão dela; fica desligada até você aceitar um aviso.',
          'Relato aberto: um usuário conta na [issue 196](https://github.com/AienTech/dossier/issues/196) que importar um currículo longo falhou por resposta cortada em um modelo hospedado.',
          'Alternativa: [Reactive Resume](/pt/power-local-llm/reactive-resume-review), se você quer principalmente um criador de currículos que também funcione no navegador.',
        ],
        note: 'Os quatro primeiros pontos são declarações do projeto; o quinto é um relato de usuário que não reproduzimos.',
      },
      overview: {
        id: 'what-is-dossier',
        title: 'O que é o Dossier?',
        content: [
          '**O Dossier é para uma pessoa: uma senha, seu próprio banco de dados e o modelo que você escolher.** Você escreve o perfil uma vez ou o cria a partir de um currículo em PDF, Word ou Markdown.',
          'Para cada vaga ele lista os requisitos, marca o que o seu perfil cobre, mostra lacunas em vez de preenchê-las e redige documentos que você ajusta em um chat.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: ['**Baixe o app de desktop ou rode o contêiner se quiser um servidor.**'],
        columns: ['Opção', 'Detalhes'],
        rows: [
          {
            Opção: 'App de desktop',
            Detalhes: '[GitHub Releases](https://github.com/AienTech/dossier/releases/latest)',
          },
          {
            Opção: 'Servidor ou macOS',
            Detalhes: 'Docker ou Node.js; Docker também no macOS',
          },
          {
            Opção: 'Memória',
            Detalhes: 'Cerca de 2 GB livres na instalação com Docker, mais o que um modelo local exigir',
          },
          {
            Opção: 'Preço',
            Detalhes: 'Grátis; modelos hospedados e alguns portais cobram à parte',
          },
          {
            Opção: 'Site',
            Detalhes: '[dossier.aien.me](https://dossier.aien.me)',
          },
          {
            Opção: 'Privacidade',
            Detalhes: '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) (app auto-hospedado)',
          },
          {
            Opção: 'Código-fonte',
            Detalhes: '[GitHub](https://github.com/AienTech/dossier), AGPL-3.0',
          },
        ],
        note: 'A versão mais recente lida é a 1.16.0, publicada em 13 de dezembro de 2026, mesma data do commit mais novo lido. A [página do desktop](https://github.com/AienTech/dossier/wiki/Desktop-app) diz que o instalador do Windows não é assinado e o SmartScreen pode alertar.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos e modelos locais',
        content: ['**Estes itens vêm do README e da wiki; nenhum foi testado.**'],
        items: [
          '**Comparação.** Mostra quais requisitos de uma vaga o seu perfil cobre e quais não.',
          '**Documentos.** Currículo sob medida, carta e e-mail de candidatura, com versões anteriores.',
          '**Acompanhamento.** Quadro, tabela e calendário de candidaturas.',
          '**Modelos locais.** O [guia de provedores](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider) sugere `qwen2.5:7b`, cerca de 6 GB de memória, e diz que as sugestões ainda não foram medidas. Em CPU, uma candidatura inteira pode levar vários minutos.',
          '**Conector MCP.** Desligado por padrão; o que um assistente conectado lê vai para o provedor dele.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          'Quem se candidata a muitas vagas e quer um único perfil por trás de cada documento.',
          'Pessoas que querem os dados de candidatura no próprio banco de dados.',
          'Usuários com um computador que roda um modelo local, ou que aceitam o que um hospedado recebe.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          'A qualidade dos rascunhos com modelos locais ou hospedados.',
          'Se a regra de usar só fatos se mantém na prática.',
          'Velocidade e memória em um computador doméstico com modelo local.',
          'A falha de importação relatada na issue 196.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: ['App', 'Plataformas', 'Preço / licença', 'Principal diferença'],
        rows: [
          {
            App: '[Reactive Resume](/pt/power-local-llm/reactive-resume-review)',
            Plataformas: 'Web, iOS, Android, auto-hospedado',
            'Preço / licença': 'Grátis / MIT',
            'Principal diferença': 'Criador de currículos e cartas com acompanhamento de candidaturas e assistente opcional',
          },
          {
            App: '[ThunderAI](/pt/power-local-llm/thunderai-review)',
            Plataformas: 'Mac, Windows, Linux (Thunderbird)',
            'Preço / licença': 'Grátis / GPL-3.0',
            'Principal diferença': 'Trabalha com e-mail no Thunderbird, não com currículos',
          },
        ],
        note: 'Consulte a documentação atual de cada projeto; a PromptQuorum não os executou lado a lado.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Dossier envia candidaturas sozinho?',
            a: 'Não. Segundo o projeto, nada é enviado sem a sua confirmação, e o agente de vagas só prepara rascunhos.',
          },
          {
            q: 'Existe app para macOS?',
            a: 'Ainda não, segundo a página do desktop. Dá para usar com Docker ou Node.js.',
          },
          {
            q: 'A interface está em português?',
            a: 'A interface é em inglês. Segundo o projeto, os documentos podem ser escritos em outros idiomas, com 21 incluídos.',
          },
          {
            q: 'Várias pessoas podem usar uma instalação?',
            a: 'Não. Há uma senha e um perfil.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Dossier é uma boa candidata para quem busca emprego sozinho e quer documentos sob medida e acompanhamento no próprio hardware, e o arquivo de privacidade detalha o que sai dele. Use um modelo local se o currículo não deve chegar a um provedor e leia cada rascunho antes de enviar.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[dossier.aien.me](https://dossier.aien.me) — declarações sobre o produto, lidas em 25 de dezembro de 2026',
          '[GitHub: AienTech/dossier](https://github.com/AienTech/dossier) — README e versões, lidos em 25 de dezembro de 2026',
          '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) — o que é guardado e o que sai do seu servidor',
          '[Wiki: AI provider](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider), [desktop app](https://github.com/AienTech/dossier/wiki/Desktop-app), [job sources](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) — modelos, app de desktop e portais de vagas',
          '[Issue 196 (relato de usuário, aberta na leitura)](https://github.com/AienTech/dossier/issues/196)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Reactive Resume](/pt/power-local-llm/reactive-resume-review) — criador de currículos e cartas de código aberto.',
          '[ThunderAI](/pt/power-local-llm/thunderai-review) — complemento de IA para e-mail no Thunderbird.',
          '[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    title: 'Dossier: استيراد السيرة الذاتية يرسل الملف كاملاً',
    seoTitle: 'Dossier: استيراد السيرة الذاتية يرسل الملف كاملاً',
    intro: 'Dossier تطبيق مجاني برخصة AGPL يحفظ مسيرتك المهنية في ملف تعريفي واحد، ويصوغ سيرة ذاتية ورسالة تقديم لكل وظيفة، ويتتبّع طلباتك. يعمل تطبيقًا مكتبيًا على Windows وLinux أو على خادمك، بالنموذج الذي تختاره. تعتمد هذه المراجعة على [موقع المشروع](https://dossier.aien.me) والمستودع وملف الخصوصية والويكي. لم تقم PromptQuorum بتثبيت Dossier أو اختباره.',
    metaDescription: 'مراجعة Dossier: تطبيق AGPL لسير ذاتية مخصصة وتتبّع الطلبات. مع نموذج مستضاف، يرسل الاستيراد الملف كاملاً ببيانات الاتصال.',
    twitterDescription: 'يصوغ Dossier سيرًا ذاتية مخصصة على جهازك أو خادمك. وعند استيراد سيرة يرسل نص الملف كله إلى النموذج المختار.',
    audience: 'باحثون عن عمل يريدون مستندات مخصصة وتتبّعًا على أجهزتهم ويحتاجون إلى معرفة ما يصل إلى النموذج.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Dossier',
    targetKeywords: [
      'dossier تطبيق البحث عن عمل',
      'مراجعة dossier',
      'منشئ سيرة ذاتية ذاتي الاستضافة',
      'dossier ollama',
      'تتبع طلبات التوظيف مفتوح المصدر',
      'رسالة تقديم بالذكاء الاصطناعي المحلي',
      'AienTech dossier',
    ],
    current_models_mentioned: ['qwen2.5:7b'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Dossier تطبيق مجاني للبحث عن عمل يصوغ سيرة ذاتية ورسالة تقديم من ملفك التعريفي ويتتبّع كل طلب.** **بحسب المشروع، مع نموذج محلي تبقى مستنداتك على عتادك، أما مع نموذج مستضاف فيُرسَل نص الملف كاملاً إلى ذلك المزوّد عند استيراد السيرة.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل Dossier مع نموذج محلي؟',
        answer: 'نعم. تغطي الوثائق Ollama وLM Studio، وتقول إن ملفك والإعلانات والمستندات لا تغادر خادمك حينها.',
        bullets: [
          'تطبيق مكتبي لنظامي Windows وLinux، ولا يوجد بعد لنظام macOS.',
          'تقول الجهة المطوّرة إن المسودات تستخدم حقائق ملفك فقط.',
          'مستخدم واحد، ومتصفح مكتبي، وواجهة بالإنجليزية.',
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
        label: 'قبل تثبيت Dossier',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Dossier؟',
        anchor: 'what-is-dossier',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات والنماذج المحلية',
        anchor: 'key-features',
      },
      {
        label: 'لمن يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'ما لم نتمكن من التحقق منه',
        anchor: 'who-should-not-use',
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
            text: 'Dossier تطبيق ذاتي الاستضافة يحوّل ملفًا مهنيًا واحدًا إلى سير ذاتية ورسائل مخصصة ويتتبّع الطلبات.',
          },
          {
            type: 'plain-terms',
            text: 'تلصق إعلان وظيفة فترى المتطلبات التي يغطيها ملفك، ثم يصوغ نموذج ذكاء اصطناعي المستندات لتعدّلها.',
          },
        ],
        items: [
          'ستة عشر قالبًا للسيرة الذاتية وإخراج PDF، بحسب المشروع.',
          'بحث اختياري عن وظائف عبر البوابات التي تفعّلها، وبعضها يتطلب مفتاحًا خاصًا.',
          'ربط Gmail والتقويم وMCP اختياري.',
          'يعدّ المسودات ولا يرسل أي طلب دون تأكيدك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'استنادًا إلى صفحات المشروع وبلاغ عام واحد، قُرئت في 25 ديسمبر 2026. لم تقم PromptQuorum بتثبيت Dossier أو اختباره.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Dossier',
        content: '**تحقّق أولًا من خمسة أمور: النموذج، واستيراد السيرة، والطلبات في الخلفية، ومصادر الوظائف، وحدود التطبيق المكتبي.**',
        items: [
          'النموذج: لا يتضمن التطبيق المكتبي أي نموذج. تربطه بـ Ollama أو LM Studio أو واجهة مستضافة، ووفق [دليل المزوّدين](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider) لا تشمل اشتراكات مثل ChatGPT Plus أو Claude Pro استخدام الواجهة البرمجية.',
          'استيراد السيرة: يذكر [PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) أن نص الملف كله يُرسَل إلى النموذج، بما فيه بيانات الاتصال والمراجع.',
          'طلبات في الخلفية: يذكر الملف نفسه فحصًا يوميًا للتحديثات (مفعّل افتراضيًا)، وجلب إشعارات المشروع ودليل البوابات، وإشارة استخدام بموافقتك فقط.',
          'مصادر الوظائف: توضح [صفحة المصادر](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) أن المصدر الاختياري لوكالة العمل الاتحادية الألمانية يُستخدم دون إذنها، ويظل متوقفًا حتى تقرّ بتنبيه.',
          'بلاغ مفتوح: يذكر مستخدم في [البلاغ 196](https://github.com/AienTech/dossier/issues/196) أن استيراد سيرة طويلة فشل بسبب رد مبتور مع نموذج مستضاف.',
          'بديل: [Reactive Resume](/ar/power-local-llm/reactive-resume-review) إن كنت تريد أساسًا منشئ سير ذاتية يعمل في المتصفح أيضًا.',
        ],
        note: 'النقاط الأربع الأولى أقوال المشروع نفسه، أما الخامسة فبلاغ مستخدم لم نعد إنتاجه.',
      },
      overview: {
        id: 'what-is-dossier',
        title: 'ما هو Dossier؟',
        content: [
          '**Dossier مصمم لشخص واحد: كلمة مرور واحدة، وقاعدة بياناتك، ونموذج تختاره.** تكتب ملفك مرة واحدة أو تنشئه من سيرة بصيغة PDF أو Word أو Markdown.',
          'لكل إعلان يسرد المتطلبات، ويعلّم ما يغطيه ملفك، ويعرض النواقص بدل ملئها، ويصوغ مستندات يمكنك تنقيحها في محادثة.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: ['**نزّل التطبيق المكتبي، أو شغّل الحاوية إن أردت خادمًا.**'],
        columns: ['الخيار', 'التفاصيل'],
        rows: [
          {
            'الخيار': 'التطبيق المكتبي',
            'التفاصيل': '[GitHub Releases](https://github.com/AienTech/dossier/releases/latest)',
          },
          {
            'الخيار': 'الخادم أو macOS',
            'التفاصيل': 'Docker أو Node.js، ويعمل Docker على macOS أيضًا',
          },
          {
            'الخيار': 'الذاكرة',
            'التفاصيل': 'نحو 2 غيغابايت متاحة لإعداد Docker، إضافة إلى ما يحتاجه النموذج المحلي',
          },
          {
            'الخيار': 'السعر',
            'التفاصيل': 'مجاني، وتُحاسب النماذج المستضافة وبعض البوابات من مزوّديها',
          },
          {
            'الخيار': 'الموقع',
            'التفاصيل': '[dossier.aien.me](https://dossier.aien.me)',
          },
          {
            'الخيار': 'الخصوصية',
            'التفاصيل': '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) (تطبيق ذاتي الاستضافة)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'التفاصيل': '[GitHub](https://github.com/AienTech/dossier), AGPL-3.0',
          },
        ],
        note: 'أحدث إصدار قُرئ هو 1.16.0 المنشور في 13 ديسمبر 2026، وهو تاريخ أحدث التزام قُرئ أيضًا. وتذكر [صفحة التطبيق المكتبي](https://github.com/AienTech/dossier/wiki/Desktop-app) أن مثبّت Windows غير موقّع وقد يحذّرك SmartScreen.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات والنماذج المحلية',
        content: ['**هذه البنود مأخوذة من README والويكي، ولم يُختبر أي منها.**'],
        items: [
          '**المطابقة.** تعرض متطلبات الإعلان التي يغطيها ملفك والتي لا يغطيها.',
          '**المستندات.** سيرة مخصصة ورسالة تقديم وبريد للطلب، مع حفظ النسخ السابقة.',
          '**التتبّع.** لوحة وجدول وتقويم للطلبات.',
          '**النماذج المحلية.** يقترح [دليل المزوّدين](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider) `qwen2.5:7b` بنحو 6 غيغابايت من الذاكرة، ويقول إن اقتراحاته لم تُقَس بعد. وعلى المعالج قد يستغرق الطلب الكامل عدة دقائق.',
          '**موصل MCP.** متوقف افتراضيًا، وما يقرؤه المساعد المرتبط يذهب إلى مزوّده.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          'من يتقدم لوظائف كثيرة ويريد ملفًا واحدًا خلف كل مستند.',
          'من يريد بقاء بيانات طلباته في قاعدة بياناته.',
          'من يملك جهازًا يشغّل نموذجًا محليًا، أو يقبل ما يصل إلى النموذج المستضاف.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          'جودة المسودات مع النماذج المحلية أو المستضافة.',
          'هل تصمد قاعدة الحقائق فقط عمليًا.',
          'السرعة والذاكرة على جهاز منزلي بنموذج محلي.',
          'فشل الاستيراد المذكور في البلاغ 196.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: ['التطبيق', 'المنصات', 'السعر / الترخيص', 'الفرق الأساسي'],
        rows: [
          {
            'التطبيق': '[Reactive Resume](/ar/power-local-llm/reactive-resume-review)',
            'المنصات': 'الويب، iOS، Android، استضافة ذاتية',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'منشئ سير ورسائل تقديم مع تتبّع الطلبات ومساعد اختياري',
          },
          {
            'التطبيق': '[ThunderAI](/ar/power-local-llm/thunderai-review)',
            'المنصات': 'Mac، Windows، Linux (Thunderbird)',
            'السعر / الترخيص': 'مجاني / GPL-3.0',
            'الفرق الأساسي': 'يعمل على البريد داخل Thunderbird لا على السيرة الذاتية',
          },
        ],
        note: 'راجع الوثائق الحالية لكل مشروع، فلم تشغّلها PromptQuorum جنبًا إلى جنب.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يرسل Dossier الطلبات من تلقاء نفسه؟',
            a: 'لا. تقول الجهة المطوّرة إن شيئًا لا يُرسل دون تأكيدك، ووكيل الوظائف يعدّ مسودات فقط.',
          },
          {
            q: 'هل يوجد تطبيق لنظام macOS؟',
            a: 'ليس بعد وفق صفحة التطبيق المكتبي، ويمكن تشغيله عبر Docker أو Node.js.',
          },
          {
            q: 'هل الواجهة متاحة بالعربية؟',
            a: 'الواجهة بالإنجليزية. وتقول الجهة المطوّرة إن المستندات يمكن كتابتها بلغات أخرى، منها 21 مدمجة.',
          },
          {
            q: 'هل يمكن لعدة أشخاص استخدام تثبيت واحد؟',
            a: 'لا. له كلمة مرور واحدة وملف تعريفي واحد.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'Dossier خيار معقول لباحث عن عمل يريد مستندات مخصصة وتتبّعًا على عتاده، وملف الخصوصية فيه يفصّل ما يغادره. استخدم نموذجًا محليًا إن كنت لا تريد وصول سيرتك إلى مزوّد، واقرأ كل مسودة قبل إرسالها.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[dossier.aien.me](https://dossier.aien.me) — أقوال المنتج، قُرئت في 25 ديسمبر 2026',
          '[GitHub: AienTech/dossier](https://github.com/AienTech/dossier) — README والإصدارات، قُرئت في 25 ديسمبر 2026',
          '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) — ما يُحفظ وما يغادر خادمك',
          '[Wiki: AI provider](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider), [desktop app](https://github.com/AienTech/dossier/wiki/Desktop-app), [job sources](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) — النماذج والتطبيق المكتبي وبوابات الوظائف',
          '[البلاغ 196 (بلاغ مستخدم، مفتوح عند القراءة)](https://github.com/AienTech/dossier/issues/196)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Reactive Resume](/ar/power-local-llm/reactive-resume-review) — منشئ سير ذاتية ورسائل تقديم مفتوح المصدر.',
          '[ThunderAI](/ar/power-local-llm/thunderai-review) — إضافة ذكاء اصطناعي للبريد في Thunderbird.',
          '[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    title: 'Dossier 评测：导入简历会发送整份文件内容',
    seoTitle: 'Dossier 评测：导入简历会发送整份文件内容',
    intro: 'Dossier 是一款 AGPL 许可的免费应用：把职业经历存进一份档案，为每个职位起草简历和求职信，并跟踪申请进度。它可作为 Windows 和 Linux 桌面应用运行，也可部署在自己的服务器上，模型由你选择。本文依据[项目网站](https://dossier.aien.me)、代码仓库、隐私文件和 Wiki。PromptQuorum 未安装也未测试 Dossier。',
    metaDescription: 'Dossier 评测：一款 AGPL 许可的免费求职应用，可按职位定制简历和求职信并跟踪申请进度。若使用云端模型，导入简历时整份文件（含联系方式）会发送给服务商。',
    twitterDescription: 'Dossier 在你的电脑或服务器上起草定制简历。导入简历时，文件全文会发送给所选模型。',
    audience: '希望在自己设备上制作并跟踪求职材料、且需要了解模型会收到什么的求职者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dossier 评测',
    targetKeywords: ['dossier 求职应用', 'dossier 评测', '自托管简历生成器', 'dossier ollama', '开源求职申请跟踪', '本地 AI 求职信', 'AienTech dossier'],
    current_models_mentioned: ['qwen2.5:7b'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Dossier 是一款免费求职应用，根据你的档案起草简历和求职信，并逐一跟踪申请。** **据项目说明，使用本地模型时材料留在你的硬件上；使用云端模型时，导入简历会把文件全文发送给该服务商。**',
    quickAnswerTop: {
      zh: {
        question: 'Dossier 能用本地模型吗？',
        answer: '可以。文档介绍了 Ollama 和 LM Studio，并称此时档案、招聘信息和文档不会离开你的服务器。',
        bullets: ['提供 Windows 和 Linux 桌面版，尚无 macOS 版。', '开发方称草稿只使用档案中的事实。', '单用户、面向电脑浏览器、界面为英文。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装 Dossier 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Dossier 是什么？',
        anchor: 'what-is-dossier',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '功能与本地模型',
        anchor: 'key-features',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '我们未能核实的内容',
        anchor: 'who-should-not-use',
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
            text: 'Dossier 是一款自托管应用，用一份职业档案生成针对职位的简历和求职信，并跟踪申请。',
          },
          {
            type: 'plain-terms',
            text: '粘贴招聘信息，查看档案覆盖了哪些要求，再由 AI 模型起草材料供你修改。',
          },
        ],
        items: [
          '项目称提供 16 种简历主题并可导出 PDF。',
          '可选通过你启用的招聘平台搜索职位，部分平台需要单独的密钥。',
          'Gmail、日历和 MCP 连接均为可选。',
          '它只起草，未经你确认不会投递。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026 年 12 月 25 日读取的项目页面和一个公开 issue。PromptQuorum 未安装也未测试 Dossier。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Dossier 之前',
        content: '**安装前先确认五点：模型、简历导入、后台请求、职位来源和桌面版的限制。**',
        items: [
          '模型：桌面版不附带模型，需要连接 Ollama、LM Studio 或云端 API；据[服务商说明](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider)，ChatGPT Plus、Claude Pro 等订阅不包含 API 用量。',
          '简历导入：[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) 称文件全文会发给模型，包括联系方式和推荐人信息。',
          '后台请求：同一文件列出每日更新检查（默认开启）、获取项目通知和平台目录，以及仅在你同意后发送的使用统计。',
          '职位来源：[职位来源页面](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) 说明，可选的德国联邦就业局来源未获该机构许可；在你确认提示前保持关闭。',
          '未解决的报告：有用户在 [issue 196](https://github.com/AienTech/dossier/issues/196) 中称，使用云端模型导入长简历时因回答被截断而失败。',
          '替代方案：如果主要想要一个也能在浏览器中使用的简历工具，可看 [Reactive Resume](/zh/power-local-llm/reactive-resume-review)。',
        ],
        note: '前四点是项目自己的说明；第五点是用户报告，我们未复现。',
      },
      overview: {
        id: 'what-is-dossier',
        title: 'Dossier 是什么？',
        content: [
          '**Dossier 面向单人使用：一个密码、自己的数据库和自选模型。** 档案只需填写一次，也可从 PDF、Word 或 Markdown 简历生成。',
          '针对每条招聘信息，它列出要求、标记档案已覆盖的部分、如实显示缺口，并起草可在对话中修改的文档。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**下载桌面版；若需要服务器部署，则运行容器。**'],
        columns: ['项目', '详情'],
        rows: [
          {
            '项目': '桌面版',
            '详情': '[GitHub Releases](https://github.com/AienTech/dossier/releases/latest)',
          },
          {
            '项目': '服务器或 macOS',
            '详情': 'Docker 或 Node.js；macOS 也可用 Docker',
          },
          {
            '项目': '内存',
            '详情': 'Docker 部署约需 2 GB 可用内存，本地模型另计',
          },
          {
            '项目': '价格',
            '详情': '免费；云端模型和部分招聘平台由各自收费',
          },
          {
            '项目': '官网',
            '详情': '[dossier.aien.me](https://dossier.aien.me)',
          },
          {
            '项目': '隐私',
            '详情': '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) （自托管应用）',
          },
          {
            '项目': '源代码',
            '详情': '[GitHub](https://github.com/AienTech/dossier), AGPL-3.0',
          },
        ],
        note: '本文读取的最新版本为 2026 年 12 月 13 日发布的 1.16.0，读取到的最新提交也在当天。[桌面版页面](https://github.com/AienTech/dossier/wiki/Desktop-app) 称 Windows 安装包未签名，SmartScreen 可能提示警告。',
      },
      features: {
        id: 'key-features',
        title: '功能与本地模型',
        content: ['**以下内容来自 README 和 Wiki，均未经测试。**'],
        items: [
          '**匹配视图。** 显示招聘要求中哪些已被档案覆盖、哪些没有。',
          '**文档。** 定制简历、求职信和投递邮件，并保留历史版本。',
          '**进度跟踪。** 看板、表格和日历。',
          '**本地模型。** [服务商说明](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider) 建议约需 6 GB 内存的 `qwen2.5:7b`，并称这些建议尚未做基准测试。仅用 CPU 时，完整生成一份申请可能要几分钟。',
          '**MCP 连接器。** 默认关闭；已连接的助手读取的内容会交给其服务商。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: ['投递职位较多、希望用一份档案支撑全部材料的求职者。', '希望把求职数据保存在自己数据库里的人。', '有能运行本地模型的电脑，或能接受云端模型收到相关内容的用户。'],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们未能核实的内容',
        items: ['本地或云端模型生成草稿的质量。', '只使用事实的规则在实际中是否成立。', '家用电脑运行本地模型时的速度和内存占用。', 'issue 196 中用户报告的导入失败。'],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: ['应用', '平台', '价格 / 许可证', '主要区别'],
        rows: [
          {
            '应用': '[Reactive Resume](/zh/power-local-llm/reactive-resume-review)',
            '平台': 'Web、iOS、Android、自托管',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '简历与求职信制作工具，带申请跟踪和可选助手',
          },
          {
            '应用': '[ThunderAI](/zh/power-local-llm/thunderai-review)',
            '平台': 'Mac、Windows、Linux（Thunderbird）',
            '价格 / 许可证': '免费 / GPL-3.0',
            '主要区别': '处理 Thunderbird 中的邮件，而非简历',
          },
        ],
        note: '请查看各项目的最新文档；PromptQuorum 未做并排运行。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Dossier 会自动投递吗？',
            a: '不会。开发方称未经确认不会发送任何内容，职位代理只准备草稿。',
          },
          {
            q: '有 macOS 版吗？',
            a: '桌面版页面称暂时没有，可用 Docker 或 Node.js 运行。',
          },
          {
            q: '界面支持中文吗？',
            a: '界面为英文。开发方称文档可用其他语言撰写，内置 21 种。',
          },
          {
            q: '多人能共用一套安装吗？',
            a: '不能。只有一个密码和一份档案。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '对于想在自己硬件上定制材料并跟踪申请的个人求职者，Dossier 值得考虑，其隐私文件详细说明了哪些数据会外传。如果不希望简历到达任何服务商，请使用本地模型，并在投递前通读每份草稿。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[dossier.aien.me](https://dossier.aien.me) — 产品说明，2026 年 12 月 25 日读取',
          '[GitHub: AienTech/dossier](https://github.com/AienTech/dossier) — README 与版本发布，2026 年 12 月 25 日读取',
          '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) — 保存哪些数据、哪些数据离开服务器',
          '[Wiki: AI provider](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider), [desktop app](https://github.com/AienTech/dossier/wiki/Desktop-app), [job sources](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) — 模型、桌面版与招聘平台',
          '[Issue 196（用户报告，读取时未关闭）](https://github.com/AienTech/dossier/issues/196)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Reactive Resume](/zh/power-local-llm/reactive-resume-review) — 开源的简历与求职信制作工具。',
          '[ThunderAI](/zh/power-local-llm/thunderai-review) — Thunderbird 邮件 AI 插件。',
          '[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。',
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
    title: 'Dossier 리뷰: 이력서 가져오기는 파일 전체를 전송',
    seoTitle: 'Dossier 리뷰: 이력서 가져오기는 파일 전체를 전송',
    intro: 'Dossier는 경력을 하나의 프로필에 담고, 공고마다 이력서와 자기소개서를 초안으로 작성하며, 지원 현황을 관리하는 AGPL 무료 앱입니다. Windows와 Linux 데스크톱 앱이나 직접 운영하는 서버에서 실행되며 모델은 직접 고릅니다. 이 리뷰는 [프로젝트 사이트](https://dossier.aien.me), 저장소, 개인정보 문서, 위키를 바탕으로 합니다. PromptQuorum은 Dossier를 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Dossier 리뷰: 맞춤 이력서 작성과 지원 관리를 하는 AGPL 앱입니다. 외부 모델을 쓰면 이력서를 가져올 때 연락처를 포함한 파일 전체가 전송됩니다.',
    twitterDescription: 'Dossier는 내 PC나 서버에서 맞춤 이력서를 작성합니다. 이력서를 가져오면 파일 전체 텍스트가 선택한 모델로 전송됩니다.',
    audience: '지원 서류를 자신의 기기에서 만들고 관리하며, 모델이 무엇을 받는지 알아야 하는 구직자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Dossier 리뷰',
    targetKeywords: [
      'dossier 구직 앱',
      'dossier 리뷰',
      '셀프 호스팅 이력서 생성기',
      'dossier ollama',
      '오픈소스 지원 현황 관리',
      '로컬 AI 자기소개서',
      'AienTech dossier',
    ],
    current_models_mentioned: ['qwen2.5:7b'],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Dossier는 프로필을 바탕으로 이력서와 자기소개서를 작성하고 지원 건마다 관리하는 무료 구직 앱입니다.** **프로젝트 설명에 따르면 로컬 모델을 쓰면 서류가 내 하드웨어에 남지만, 외부 모델을 쓰면 이력서를 가져올 때 파일 전체 텍스트가 해당 업체로 전송됩니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Dossier는 로컬 모델로 사용할 수 있나요?',
        answer: '네. 문서는 Ollama와 LM Studio를 안내하며, 이 경우 프로필, 공고, 서류가 서버 밖으로 나가지 않는다고 설명합니다.',
        bullets: [
          'Windows와 Linux용 데스크톱 앱이 있고 macOS용은 아직 없습니다.',
          '개발 측은 초안에 프로필의 사실만 쓴다고 밝힙니다.',
          '사용자 1명, PC 브라우저 전용, 영어 인터페이스입니다.',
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
        label: 'Dossier 설치 전에 확인할 것',
        anchor: 'before-you-install',
      },
      {
        label: 'Dossier란?',
        anchor: 'what-is-dossier',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '기능과 로컬 모델',
        anchor: 'key-features',
      },
      {
        label: '누구에게 적합한가',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 사항',
        anchor: 'who-should-not-use',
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
            text: 'Dossier는 하나의 경력 프로필로 공고 맞춤 이력서와 자기소개서를 만들고 지원을 관리하는 셀프 호스팅 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '채용 공고를 붙여 넣으면 프로필이 충족하는 요건을 보여 주고, AI 모델이 서류 초안을 만들어 직접 고칠 수 있습니다.',
          },
        ],
        items: [
          '프로젝트에 따르면 이력서 테마 16종과 PDF 출력을 지원합니다.',
          '직접 켠 채용 포털에서 공고를 검색할 수 있으며 일부는 별도 키가 필요합니다.',
          'Gmail, 캘린더, MCP 연결은 선택 사항입니다.',
          '초안까지 만들며, 확인 없이 지원서를 보내지 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 프로젝트 페이지와 공개 이슈 1건을 바탕으로 합니다. PromptQuorum은 Dossier를 설치하거나 테스트하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Dossier 설치 전에 확인할 것',
        content: '**설치 전에 다섯 가지를 확인하세요. 모델, 이력서 가져오기, 백그라운드 요청, 공고 출처, 데스크톱 앱의 한계입니다.**',
        items: [
          '모델: 데스크톱 앱에는 모델이 없습니다. Ollama, LM Studio 또는 외부 API를 연결해야 하며, [제공업체 안내](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider)에 따르면 ChatGPT Plus나 Claude Pro 같은 구독에는 API 사용이 포함되지 않습니다.',
          '이력서 가져오기: [PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md)에 따르면 연락처와 추천인을 포함한 파일 전체 텍스트가 모델로 전달됩니다.',
          '백그라운드 요청: 같은 문서는 매일의 업데이트 확인(기본 켜짐), 프로젝트 공지와 포털 목록 요청, 동의한 경우에만 보내는 사용 신호를 명시합니다.',
          '공고 출처: [공고 출처 페이지](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source)에 따르면 선택형 독일 연방고용청 출처는 해당 기관의 허락 없이 사용되며, 안내에 동의하기 전까지 꺼져 있습니다.',
          '미해결 보고: 한 사용자가 [이슈 196](https://github.com/AienTech/dossier/issues/196)에서 외부 모델로 긴 이력서를 가져올 때 답변이 잘려 실패했다고 밝혔습니다.',
          '대안: 브라우저에서도 쓸 수 있는 이력서 제작 도구가 주목적이라면 [Reactive Resume](/ko/power-local-llm/reactive-resume-review)를 보세요.',
        ],
        note: '앞의 네 항목은 프로젝트 자체 설명이며, 다섯 번째는 저희가 재현하지 않은 사용자 보고입니다.',
      },
      overview: {
        id: 'what-is-dossier',
        title: 'Dossier란?',
        content: [
          '**Dossier는 1인용입니다. 비밀번호 하나, 자신의 데이터베이스, 직접 고른 모델을 사용합니다.** 프로필은 한 번 작성하거나 PDF, Word, Markdown 이력서에서 만듭니다.',
          '공고마다 요건을 나열하고 프로필이 충족하는 항목을 표시하며, 부족한 부분은 채우지 않고 보여 주고, 채팅으로 다듬을 수 있는 서류를 작성합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: ['**데스크톱 앱을 내려받거나, 서버가 필요하면 컨테이너를 실행하세요.**'],
        columns: ['항목', '내용'],
        rows: [
          {
            '항목': '데스크톱 앱',
            '내용': '[GitHub Releases](https://github.com/AienTech/dossier/releases/latest)',
          },
          {
            '항목': '서버 또는 macOS',
            '내용': 'Docker 또는 Node.js, macOS에서도 Docker 사용 가능',
          },
          {
            '항목': '메모리',
            '내용': 'Docker 구성에 약 2GB 여유 메모리, 로컬 모델 요구량은 별도',
          },
          {
            '항목': '가격',
            '내용': '무료. 외부 모델과 일부 채용 포털은 각 업체 요금',
          },
          {
            '항목': '웹사이트',
            '내용': '[dossier.aien.me](https://dossier.aien.me)',
          },
          {
            '항목': '개인정보',
            '내용': '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) (셀프 호스팅 앱)',
          },
          {
            '항목': '소스 코드',
            '내용': '[GitHub](https://github.com/AienTech/dossier), AGPL-3.0',
          },
        ],
        note: '읽은 최신 버전은 2026년 12월 13일 공개된 1.16.0이며, 확인한 최신 커밋도 같은 날입니다. [데스크톱 페이지](https://github.com/AienTech/dossier/wiki/Desktop-app)는 Windows 설치 파일이 서명되지 않아 SmartScreen 경고가 뜰 수 있다고 안내합니다.',
      },
      features: {
        id: 'key-features',
        title: '기능과 로컬 모델',
        content: ['**아래 항목은 README와 위키의 내용이며 테스트하지 않았습니다.**'],
        items: [
          '**요건 비교.** 공고 요건 중 프로필이 충족하는 것과 아닌 것을 보여 줍니다.',
          '**서류.** 맞춤 이력서, 자기소개서, 지원 메일을 만들고 이전 버전을 보관합니다.',
          '**지원 관리.** 보드, 표, 캘린더를 제공합니다.',
          '**로컬 모델.** [제공업체 안내](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider)는 약 6GB 메모리가 필요한 `qwen2.5:7b`를 제안하며 아직 벤치마크하지 않았다고 밝힙니다. CPU에서는 지원서 한 건에 몇 분이 걸릴 수 있습니다.',
          '**MCP 커넥터.** 기본값은 꺼짐이며, 연결된 어시스턴트가 읽는 내용은 해당 업체로 전달됩니다.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '누구에게 적합한가',
        items: [
          '여러 공고에 지원하며 하나의 프로필로 모든 서류를 만들고 싶은 구직자.',
          '지원 데이터를 자신의 데이터베이스에 두려는 사람.',
          '로컬 모델을 돌릴 컴퓨터가 있거나 외부 모델이 받는 내용을 수용하는 사용자.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 사항',
        items: [
          '로컬 또는 외부 모델이 만드는 초안의 품질.',
          '사실만 사용한다는 규칙이 실제로 지켜지는지.',
          '가정용 PC에서 로컬 모델을 쓸 때의 속도와 메모리.',
          '이슈 196에 보고된 가져오기 실패.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: ['앱', '플랫폼', '가격 / 라이선스', '주요 차이'],
        rows: [
          {
            '앱': '[Reactive Resume](/ko/power-local-llm/reactive-resume-review)',
            '플랫폼': '웹, iOS, Android, 셀프 호스팅',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '지원 관리와 선택형 어시스턴트를 갖춘 이력서·자기소개서 제작 도구',
          },
          {
            '앱': '[ThunderAI](/ko/power-local-llm/thunderai-review)',
            '플랫폼': 'Mac, Windows, Linux (Thunderbird)',
            '가격 / 라이선스': '무료 / GPL-3.0',
            '주요 차이': '이력서가 아니라 Thunderbird의 이메일을 다룸',
          },
        ],
        note: '각 프로젝트의 최신 문서를 확인하세요. PromptQuorum은 나란히 실행해 보지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Dossier가 알아서 지원서를 보내나요?',
            a: '아니요. 개발 측은 확인 없이 아무것도 보내지 않으며 채용 에이전트는 초안만 준비한다고 밝힙니다.',
          },
          {
            q: 'macOS 앱이 있나요?',
            a: '데스크톱 페이지에 따르면 아직 없습니다. Docker나 Node.js로 실행할 수 있습니다.',
          },
          {
            q: '인터페이스가 한국어를 지원하나요?',
            a: '인터페이스는 영어입니다. 개발 측은 서류를 다른 언어로도 작성할 수 있고 21개 언어가 내장되어 있다고 밝힙니다.',
          },
          {
            q: '여러 명이 한 설치를 함께 쓸 수 있나요?',
            a: '아니요. 비밀번호와 프로필이 하나입니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Dossier는 자신의 하드웨어에서 맞춤 서류와 지원 관리를 원하는 개인 구직자에게 검토할 만한 선택이며, 개인정보 문서가 외부로 나가는 내용을 자세히 설명합니다. 이력서가 업체에 전달되면 안 된다면 로컬 모델을 쓰고, 보내기 전에 모든 초안을 읽으세요.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[dossier.aien.me](https://dossier.aien.me) — 제품 설명, 2026년 12월 25일 확인',
          '[GitHub: AienTech/dossier](https://github.com/AienTech/dossier) — README와 릴리스, 2026년 12월 25일 확인',
          '[PRIVACY.md](https://github.com/AienTech/dossier/blob/main/PRIVACY.md) — 저장 항목과 서버 밖으로 나가는 항목',
          '[Wiki: AI provider](https://github.com/AienTech/dossier/wiki/Choosing-an-AI-provider), [desktop app](https://github.com/AienTech/dossier/wiki/Desktop-app), [job sources](https://github.com/AienTech/dossier/wiki/Choosing-a-job-source) — 모델, 데스크톱 앱, 채용 포털',
          '[이슈 196 (사용자 보고, 확인 시점에 미해결)](https://github.com/AienTech/dossier/issues/196)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Reactive Resume](/ko/power-local-llm/reactive-resume-review) — 오픈소스 이력서·자기소개서 제작 도구.',
          '[ThunderAI](/ko/power-local-llm/thunderai-review) — Thunderbird 이메일용 AI 애드온.',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.',
        ],
      },
    },
  },
}
