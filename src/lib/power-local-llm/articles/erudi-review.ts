// Erudi Review — slug: erudi-review
// Sources read 2026-12-25, no hands-on testing: erudi.app (/open-source/desktop, docs/privacy, docs/guides/hardware, /legal, /privacy), github.com/erudi-app/erudi (README, releases, issue #708). Version 1.4.2 (2026-12-08), latest commit 2026-12-24. Stale warning off.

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
    theme: 'Easiest Desktop Apps',
    title: 'Erudi Review: Windows Installers Are Still Unsigned',
    seoTitle: 'Erudi Review: Windows Installers Are Still Unsigned',
    intro: 'Erudi is a free, MIT-licensed desktop app from the French company ERUDI SAS that downloads open models, runs them on your own computer and lets you chat with your documents. This review is based on the [Erudi website](https://www.erudi.app/open-source/desktop), its documentation, the repository and the issue tracker, read on 25 December 2026; PromptQuorum has not installed or tested Erudi.',
    metaDescription: 'Erudi runs open models and document chat on your computer, but its Windows and Linux installers are unsigned. Requirements, limits and data flow.',
    twitterDescription: 'Erudi review: what the unsigned Windows installer means, what hardware you need, what leaves your computer and how to get it.',
    audience: 'People who want local chat with their own documents without setting up a server, and want to know the install warnings and hardware limits first.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Erudi review',
    targetKeywords: ['erudi review', 'erudi desktop', 'erudi app', 'erudi local llm', 'erudi document chat', 'erudi windows'],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'Windows PC', 'Linux PC'],
    originalSource: 'https://www.erudi.app/open-source/desktop',
    nugget: {
      angle: 'Windows installers are unsigned',
      fact: 'The README says the macOS build is signed and notarized while Windows and Linux artifacts are currently unsigned, and an open issue reports Smart App Control blocking a new installer.',
      sourceUrl: 'https://github.com/erudi-app/erudi',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**Erudi is a desktop app that runs models itself: no server, Docker or terminal is needed.** **The Windows and Linux installers are unsigned, so expect an unknown-publisher warning or a block.**',
    quickAnswerTop: {
      en: {
        question: 'Why does Windows warn me about the Erudi installer?',
        answer: 'Because the file is not code-signed. The [README](https://github.com/erudi-app/erudi) says the macOS build is signed and notarized, while Windows and Linux artifacts are currently unsigned. An [open issue](https://github.com/erudi-app/erudi/issues/708) reports that Smart App Control can block a newly published installer without a Run anyway button.',
        bullets: [
          'Download only from the official website or the GitHub releases page.',
          'Do not switch off Windows protection just to install an app; decide whether the risk is acceptable for your machine.',
          'On a work computer, ask your administrator first.',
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
        label: 'Before You Install Erudi',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Erudi?',
        anchor: 'what-is-erudi',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features Confirmed by the Sources',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who Should Use It and Who Should Not',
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
            text: 'Erudi is an all-in-one app for running a language model on your own computer and asking it about your files.',
          },
          {
            type: 'plain-terms',
            text: 'You download a model inside the app, then chat or attach documents; answers cite the passage used.',
          },
        ],
        items: [
          'Current version: 1.4.2, released on 8 December 2026; latest commit seen: 24 December 2026.',
          'Licence: MIT; maker: ERUDI SAS, France.',
          'Platforms: macOS 14 or later on Apple Silicon, Windows 10/11 and Linux, both 64-bit.',
          'Hardware: 16 GB of memory on Mac; an NVIDIA GPU with 8 GB of VRAM or 16 GB of RAM elsewhere.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on official pages and the repository; no hands-on test by PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Erudi',
        content: '**Check these points before you install.**',
        items: [
          'Signing: Windows and Linux installers are unsigned, as described above.',
          'Linux: the README says the builds start in automated checks but have not yet had a full manual test on real hardware.',
          'Disk and memory: the project names 10 to 15 GB of free disk space; without a suitable GPU, answers are slower.',
          'Mac: Intel Macs are not supported.',
          'What this page adds: signing status, hardware floors and network requests in one place.',
        ],
      },
      overview: {
        id: 'what-is-erudi',
        title: 'What Is Erudi?',
        content: [
          '**Erudi downloads pre-built MLX or GGUF model files and picks the engine at launch:** MLX on Apple Silicon, llama.cpp with CUDA on NVIDIA cards, otherwise llama.cpp on the processor.',
          'Its model cards say whether a model fits your machine. It also has a knowledge base, a side-by-side arena and optional web search, which is off by default.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: ['**Download the installer for your system from the website or from GitHub releases.**'],
        columns: ['Item', 'Details'],
        rows: [
          {
            Item: 'Website',
            Details: '[erudi.app](https://www.erudi.app/open-source/desktop)',
          },
          {
            Item: 'Download',
            Details: '[Erudi download page](https://www.erudi.app/open-source/desktop/download) or [GitHub releases](https://github.com/erudi-app/erudi/releases)',
          },
          {
            Item: 'Installers',
            Details: '.dmg for macOS, Setup.exe for Windows, .AppImage for Linux',
          },
          {
            Item: 'CUDA build',
            Details: 'For NVIDIA cards; needs compute capability 5.0 or newer and a recent driver',
          },
          {
            Item: 'Price',
            Details: 'Free; source code under the MIT licence',
          },
          {
            Item: 'Privacy policy',
            Details: '[erudi.app/privacy](https://www.erudi.app/privacy)',
          },
        ],
        note: 'Windows and Linux offer a plain and a CUDA build; take the plain one without an NVIDIA GPU. Driver details are in the [hardware guide](https://www.erudi.app/open-source/desktop/docs/guides/hardware).',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: ['**The following comes from the README and documentation; none of it was tested.**'],
        items: [
          'Document chat with .pdf, .docx, .xlsx, .csv, .txt and .md files or a whole folder.',
          'A knowledge base that cites the excerpt it used and says when the documents do not cover a question.',
          'Visible reasoning and tool calls for models that produce them.',
          'Conversations stored on your computer and restored after restarts.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: '**The project says prompts, answers and documents are processed on your computer, with no account, telemetry or crash reporter.** By default the app checks GitHub for updates, which you can turn off, and it fetches a model\'s settings after you download it. Optional web search sends the model\'s search query to public search engines. Clicking a download link on the website sends technical data such as operating system and browser to a Google download counter, according to the [privacy policy](https://www.erudi.app/privacy). Details: [what leaves your machine](https://www.erudi.app/open-source/desktop/docs/privacy).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It and Who Should Not',
        items: [
          '**Good fit:** people who want local document chat on a Mac or a PC without any server setup.',
          '**Good fit:** users with an NVIDIA GPU or 16 GB of RAM who can live with slower answers on the processor.',
          '**Poor fit:** Intel Mac owners, machines where unsigned software is not allowed, and people who already run Ollama and want a front end for it.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: ['App', 'Where it differs'],
        rows: [
          {
            App: '[Jan](/power-local-llm/jan-review)',
            'Where it differs': 'An offline desktop app with an engine of its own.',
          },
          {
            App: '[AnythingLLM](/power-local-llm/anythingllm-review)',
            'Where it differs': 'A document chat app with many model providers and vector stores.',
          },
          {
            App: '[Msty](/power-local-llm/msty-review)',
            'Where it differs': 'A closed-source desktop app with local models and cloud providers.',
          },
        ],
        note: 'Features and licences change; check each project. None was tested against Erudi.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Erudi free?',
            a: 'Yes, the app is free and MIT-licensed; the company also offers consulting services.',
          },
          {
            q: 'Does Erudi work offline?',
            a: 'According to the project, yes, once a model is downloaded.',
          },
          {
            q: 'Do I need Ollama?',
            a: 'No. The inference engine is included in the installer.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Erudi is a clear choice to look at if you want documents and a model in one app with little setup. Before installing on Windows or Linux, accept that the installers are unsigned. Linux users should also note the missing manual tests.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[erudi.app](https://www.erudi.app/open-source/desktop) — product page, read 25 December 2026.',
          '[erudi-app/erudi](https://github.com/erudi-app/erudi) — features, requirements and signing status.',
          '[What leaves your machine](https://www.erudi.app/open-source/desktop/docs/privacy) — network requests and local data.',
          '[Hardware detection](https://www.erudi.app/open-source/desktop/docs/guides/hardware) — GPU and driver requirements.',
          '[Issue #708](https://github.com/erudi-app/erudi/issues/708) — open report on Windows Smart App Control.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Jan](/power-local-llm/jan-review) — An offline desktop app with an engine of its own.',
          '[AnythingLLM](/power-local-llm/anythingllm-review) — A document chat app with many model providers and vector stores.',
          '[Msty](/power-local-llm/msty-review) — A closed-source desktop app with local models and cloud providers.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Erudi Review: Windows Installers Are Still Unsigned',
      description: 'Erudi runs open models and document chat on your computer, but its Windows and Linux installers are unsigned. Requirements, limits and data flow.',
      url: 'https://www.promptquorum.com/power-local-llm/erudi-review',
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
        audienceType: 'People choosing a desktop app for local chat with documents',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Erudi',
        },
        {
          '@type': 'Thing',
          name: 'Local AI desktop app',
        },
        {
          '@type': 'Thing',
          name: 'Document chat',
        },
        {
          '@type': 'Thing',
          name: 'ERUDI SAS',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/erudi-review',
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
          name: 'Erudi Review',
          item: 'https://www.promptquorum.com/power-local-llm/erudi-review',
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
    theme: 'Easiest Desktop Apps',
    title: 'Erudi Review: Windows-Installer noch unsigniert',
    seoTitle: 'Erudi Test: Windows-Installer sind noch unsigniert',
    intro: 'Erudi ist eine kostenlose Desktop-App unter MIT-Lizenz des französischen Unternehmens ERUDI SAS, die offene Modelle herunterlädt, auf dem eigenen Rechner ausführt und Chats mit Ihren Dokumenten ermöglicht. Diese Rezension stützt sich auf die [Erudi-Website](https://www.erudi.app/open-source/desktop), die Dokumentation, das Repository und den Issue-Tracker, gelesen am 25. Dezember 2026; PromptQuorum hat Erudi weder installiert noch getestet.',
    metaDescription: 'Erudi führt offene Modelle und Dokumentenchat auf Ihrem Rechner aus, doch die Installer für Windows und Linux sind unsigniert. Anforderungen, Datenfluss.',
    twitterDescription: 'Erudi-Rezension: was der unsignierte Windows-Installer bedeutet, welche Hardware nötig ist und was den Rechner verlässt.',
    audience: 'Alle, die lokal mit eigenen Dokumenten chatten wollen, ohne einen Server einzurichten, und Warnungen und Hardwaregrenzen vorab kennen möchten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Erudi Test',
    targetKeywords: ['erudi test', 'erudi desktop', 'erudi app', 'erudi lokales llm', 'erudi dokumentenchat', 'erudi windows'],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Erudi ist eine Desktop-App, die Modelle selbst ausführt: Server, Docker oder Terminal sind nicht nötig.** **Die Installer für Windows und Linux sind unsigniert; rechnen Sie mit einer Warnung zum unbekannten Herausgeber oder einer Blockade.**',
    quickAnswerTop: {
      de: {
        question: 'Warum warnt Windows beim Erudi-Installer?',
        answer: 'Weil die Datei nicht code-signiert ist. Laut [README](https://github.com/erudi-app/erudi) ist der macOS-Build signiert und notarisiert, die Windows- und Linux-Artefakte sind derzeit unsigniert. Ein [offenes Issue](https://github.com/erudi-app/erudi/issues/708) berichtet, dass Smart App Control einen neu veröffentlichten Installer ohne Schaltfläche zum Trotzdem-Ausführen blockieren kann.',
        bullets: [
          'Laden Sie nur von der offiziellen Website oder den GitHub-Releases.',
          'Schalten Sie den Windows-Schutz nicht nur für eine Installation ab; entscheiden Sie, ob das Risiko für Ihren Rechner vertretbar ist.',
          'Auf einem Arbeitsrechner fragen Sie zuerst die Administration.',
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
        label: 'Bevor Sie Erudi installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Erudi?',
        anchor: 'what-is-erudi',
      },
      {
        label: 'Bezug und Installation',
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
        label: 'Für wen es passt und für wen nicht',
        anchor: 'who-should-use',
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
            text: 'Erudi ist eine All-in-one-App, um ein Sprachmodell auf dem eigenen Rechner zu betreiben und Fragen zu Ihren Dateien zu stellen.',
          },
          {
            type: 'plain-terms',
            text: 'Sie laden ein Modell in der App, chatten oder hängen Dokumente an; die Antworten nennen die verwendete Textstelle.',
          },
        ],
        items: [
          'Aktuelle Version: 1.4.2 vom 8. Dezember 2026; letzter gesehener Commit: 24. Dezember 2026.',
          'Lizenz: MIT; Hersteller: ERUDI SAS, Frankreich.',
          'Plattformen: macOS 14 oder neuer auf Apple Silicon, Windows 10/11 und Linux, jeweils 64-Bit.',
          'Hardware: 16 GB Speicher am Mac; sonst NVIDIA-GPU mit 8 GB VRAM oder 16 GB RAM.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind offizielle Seiten und Repository; PromptQuorum hat nicht selbst getestet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Erudi installieren',
        content: '**Prüfen Sie diese Punkte vor der Installation.**',
        items: [
          'Signatur: Die Installer für Windows und Linux sind, wie oben beschrieben, unsigniert.',
          'Linux: Laut README starten die Builds in automatisierten Prüfungen, wurden aber noch nicht vollständig manuell auf echter Hardware getestet.',
          'Speicher: Das Projekt nennt 10 bis 15 GB freien Plattenplatz; ohne passende GPU sind Antworten langsamer.',
          'Mac: Intel-Macs werden nicht unterstützt.',
          'Was diese Seite ergänzt: Signaturstatus, Hardwaregrenzen und Netzwerkanfragen an einer Stelle.',
        ],
      },
      overview: {
        id: 'what-is-erudi',
        title: 'Was ist Erudi?',
        content: [
          '**Erudi lädt fertige MLX- oder GGUF-Modelldateien und wählt beim Start die Engine:** MLX auf Apple Silicon, llama.cpp mit CUDA auf NVIDIA-Karten, sonst llama.cpp auf dem Prozessor.',
          'Die Modellkarten zeigen, ob ein Modell zum Rechner passt. Dazu kommen eine Wissensbasis, eine Vergleichsarena und eine optionale, standardmäßig ausgeschaltete Websuche.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Installation',
        content: ['**Laden Sie den Installer für Ihr System von der Website oder aus den GitHub-Releases.**'],
        columns: ['Punkt', 'Angaben'],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[erudi.app](https://www.erudi.app/open-source/desktop)',
          },
          {
            Punkt: 'Download',
            Angaben: '[Erudi-Downloadseite](https://www.erudi.app/open-source/desktop/download) oder [GitHub-Releases](https://github.com/erudi-app/erudi/releases)',
          },
          {
            Punkt: 'Installer',
            Angaben: '.dmg für macOS, Setup.exe für Windows, .AppImage für Linux',
          },
          {
            Punkt: 'CUDA-Build',
            Angaben: 'Für NVIDIA-Karten; braucht Compute Capability 5.0 oder höher und einen aktuellen Treiber',
          },
          {
            Punkt: 'Preis',
            Angaben: 'Kostenlos; Quellcode unter MIT-Lizenz',
          },
          {
            Punkt: 'Datenschutzerklärung',
            Angaben: '[erudi.app/privacy](https://www.erudi.app/privacy)',
          },
        ],
        note: 'Für Windows und Linux gibt es eine normale und eine CUDA-Variante; ohne NVIDIA-GPU nehmen Sie die normale. Treiberdetails stehen im [Hardware-Leitfaden](https://www.erudi.app/open-source/desktop/docs/guides/hardware).',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: ['**Das Folgende stammt aus README und Dokumentation; nichts davon wurde getestet.**'],
        items: [
          'Dokumentenchat mit .pdf-, .docx-, .xlsx-, .csv-, .txt- und .md-Dateien oder ganzen Ordnern.',
          'Eine Wissensbasis, die die genutzte Textstelle nennt und sagt, wenn die Dokumente eine Frage nicht abdecken.',
          'Sichtbares Reasoning und Werkzeugaufrufe bei Modellen, die diese erzeugen.',
          'Unterhaltungen, die auf dem Rechner liegen und nach Neustarts wiederhergestellt werden.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: '**Laut Projekt werden Prompts, Antworten und Dokumente auf Ihrem Rechner verarbeitet, ohne Konto, Telemetrie oder Absturzmeldungen.** Standardmäßig prüft die App GitHub auf Updates, was sich abschalten lässt, und lädt nach einem Modelldownload dessen Einstellungen. Die optionale Websuche sendet die Suchanfrage des Modells an öffentliche Suchmaschinen. Ein Klick auf einen Downloadlink der Website überträgt laut [Datenschutzerklärung](https://www.erudi.app/privacy) technische Daten wie Betriebssystem und Browser an einen Download-Zähler von Google. Details: [was den Rechner verlässt](https://www.erudi.app/open-source/desktop/docs/privacy).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es passt und für wen nicht',
        items: [
          '**Passt gut:** für lokalen Dokumentenchat auf Mac oder PC ganz ohne Servereinrichtung.',
          '**Passt gut:** für Nutzer mit NVIDIA-GPU oder 16 GB RAM, die auf dem Prozessor langsamere Antworten akzeptieren.',
          '**Passt schlecht:** für Intel-Macs, Rechner ohne erlaubte unsignierte Software und alle, die bereits Ollama nutzen und nur eine Oberfläche dafür suchen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Wettbewerber und Alternativen',
        itemHeadings: true,
        columns: ['App', 'Unterschied'],
        rows: [
          {
            App: '[Jan](/de/power-local-llm/jan-review)',
            Unterschied: 'Eine Offline-Desktop-App mit eigener Engine.',
          },
          {
            App: '[AnythingLLM](/de/power-local-llm/anythingllm-review)',
            Unterschied: 'Eine Dokumentenchat-App mit vielen Modellanbietern und Vektordatenbanken.',
          },
          {
            App: '[Msty](/de/power-local-llm/msty-review)',
            Unterschied: 'Eine Desktop-App mit lokalen Modellen und Cloud-Anbietern, Quellcode geschlossen.',
          },
        ],
        note: 'Funktionen und Lizenzen ändern sich; prüfen Sie jedes Projekt. Keines wurde gegen Erudi getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Erudi kostenlos?',
            a: 'Ja, die App ist kostenlos und steht unter MIT-Lizenz; das Unternehmen bietet außerdem Beratung an.',
          },
          {
            q: 'Funktioniert Erudi offline?',
            a: 'Laut Projekt ja, sobald ein Modell heruntergeladen ist.',
          },
          {
            q: 'Brauche ich Ollama?',
            a: 'Nein. Die Inferenz-Engine steckt im Installer.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Erudi lohnt einen Blick, wenn Sie Dokumente und Modell in einer App mit wenig Einrichtung wollen. Vor der Installation unter Windows oder Linux sollten Sie akzeptieren, dass die Installer unsigniert sind. Linux-Nutzer sollten auch die fehlenden manuellen Tests beachten.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[erudi.app](https://www.erudi.app/open-source/desktop) — Produktseite, gelesen am 25. Dezember 2026.',
          '[erudi-app/erudi](https://github.com/erudi-app/erudi) — Funktionen, Anforderungen und Signaturstatus.',
          '[What leaves your machine](https://www.erudi.app/open-source/desktop/docs/privacy) — Netzwerkanfragen und lokale Daten.',
          '[Hardware detection](https://www.erudi.app/open-source/desktop/docs/guides/hardware) — GPU- und Treiberanforderungen.',
          '[Issue #708](https://github.com/erudi-app/erudi/issues/708) — offene Meldung zu Windows Smart App Control.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Jan](/de/power-local-llm/jan-review) — Eine Offline-Desktop-App mit eigener Engine.',
          '[AnythingLLM](/de/power-local-llm/anythingllm-review) — Eine Dokumentenchat-App mit vielen Modellanbietern und Vektordatenbanken.',
          '[Msty](/de/power-local-llm/msty-review) — Eine Desktop-App mit lokalen Modellen und Cloud-Anbietern, Quellcode geschlossen.',
          '[Verzeichnis für lokale KI-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Easiest Desktop Apps',
    title: 'Avis Erudi : installateurs Windows toujours non signés',
    seoTitle: 'Avis Erudi : installateurs Windows encore non signés',
    intro: 'Erudi est une application de bureau gratuite sous licence MIT, éditée par la société française ERUDI SAS, qui télécharge des modèles ouverts, les exécute sur votre ordinateur et permet d’interroger vos documents. Cet avis s’appuie sur le [site d’Erudi](https://www.erudi.app/fr/open-source/desktop), sa documentation, son dépôt et ses tickets, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Erudi.',
    metaDescription: 'Erudi exécute des modèles et le chat documentaire sur votre ordinateur, mais ses installateurs Windows et Linux ne sont pas signés. Prérequis et données.',
    twitterDescription: 'Avis Erudi : ce qu’implique l’installateur Windows non signé, le matériel nécessaire et ce qui sort de votre ordinateur.',
    audience: 'Ceux qui veulent discuter avec leurs documents en local sans monter de serveur et connaître d’abord les alertes et limites matérielles.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Erudi',
    targetKeywords: ['erudi avis', 'erudi desktop', 'application erudi', 'erudi llm local', 'erudi documents', 'erudi windows'],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Erudi est une application de bureau qui exécute elle-même les modèles : ni serveur, ni Docker, ni terminal.** **Les installateurs Windows et Linux ne sont pas signés : attendez-vous à une alerte d’éditeur inconnu ou à un blocage.**',
    quickAnswerTop: {
      fr: {
        question: 'Pourquoi Windows m’alerte-t-il sur l’installateur d’Erudi ?',
        answer: 'Parce que le fichier n’est pas signé. Le [README](https://github.com/erudi-app/erudi) indique que la version macOS est signée et notariée, alors que les fichiers Windows et Linux ne sont pas signés à ce jour. Un [ticket ouvert](https://github.com/erudi-app/erudi/issues/708) signale que Smart App Control peut bloquer un installateur récent sans bouton « Exécuter quand même ».',
        bullets: [
          'Téléchargez uniquement depuis le site officiel ou les versions GitHub.',
          'Ne désactivez pas la protection de Windows pour une seule installation ; jugez si le risque est acceptable.',
          'Sur un ordinateur professionnel, demandez d’abord à l’administrateur.',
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
        label: 'Avant d’installer Erudi',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Erudi ?',
        anchor: 'what-is-erudi',
      },
      {
        label: 'Obtenir l’application',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions confirmées par les sources',
        anchor: 'key-features',
      },
      {
        label: 'Circulation des données et confidentialité',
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
            text: 'Erudi est une application tout-en-un pour faire tourner un modèle de langage sur votre ordinateur et l’interroger sur vos fichiers.',
          },
          {
            type: 'plain-terms',
            text: 'Vous téléchargez un modèle dans l’application, discutez ou joignez des documents ; les réponses citent le passage utilisé.',
          },
        ],
        items: [
          'Version actuelle : 1.4.2 du 8 décembre 2026 ; dernier commit observé : 24 décembre 2026.',
          'Licence : MIT ; éditeur : ERUDI SAS, France.',
          'Plateformes : macOS 14 ou plus sur Apple Silicon, Windows 10/11 et Linux en 64 bits.',
          'Matériel : 16 Go de mémoire sur Mac ; sinon GPU NVIDIA de 8 Go de VRAM ou 16 Go de RAM.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur les pages officielles et le dépôt ; aucun test par PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Erudi',
        content: '**Vérifiez ces points avant d’installer.**',
        items: [
          'Signature : les installateurs Windows et Linux ne sont pas signés, comme indiqué ci-dessus.',
          'Linux : selon le README, les versions démarrent dans les tests automatiques mais n’ont pas encore été testées manuellement sur du vrai matériel.',
          'Disque et mémoire : le projet indique 10 à 15 Go libres ; sans GPU adapté, les réponses sont plus lentes.',
          'Mac : les Mac Intel ne sont pas pris en charge.',
          'Ce que cette page apporte : signature, seuils matériels et requêtes réseau réunis.',
        ],
      },
      overview: {
        id: 'what-is-erudi',
        title: 'Qu’est-ce que Erudi ?',
        content: [
          '**Erudi télécharge des fichiers de modèles MLX ou GGUF déjà prêts et choisit le moteur au démarrage :** MLX sur Apple Silicon, llama.cpp avec CUDA sur cartes NVIDIA, sinon llama.cpp sur le processeur.',
          'Les fiches indiquent si un modèle convient à votre machine. S’ajoutent une base de connaissances, une arène de comparaison et une recherche web facultative, désactivée par défaut.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir l’application',
        content: ['**Téléchargez l’installateur de votre système depuis le site ou les versions GitHub.**'],
        columns: ['Élément', 'Détails'],
        rows: [
          {
            'Élément': 'Site web',
            Détails: '[erudi.app](https://www.erudi.app/fr/open-source/desktop)',
          },
          {
            'Élément': 'Téléchargement',
            Détails: '[Page de téléchargement d’Erudi](https://www.erudi.app/open-source/desktop/download) ou [versions GitHub](https://github.com/erudi-app/erudi/releases)',
          },
          {
            'Élément': 'Installateurs',
            Détails: '.dmg pour macOS, Setup.exe pour Windows, .AppImage pour Linux',
          },
          {
            'Élément': 'Version CUDA',
            Détails: 'Pour cartes NVIDIA ; compute capability 5.0 ou plus et pilote récent',
          },
          {
            'Élément': 'Prix',
            Détails: 'Gratuit ; code sous licence MIT',
          },
          {
            'Élément': 'Politique de confidentialité',
            Détails: '[erudi.app/fr/privacy](https://www.erudi.app/fr/privacy)',
          },
        ],
        note: 'Windows et Linux proposent une version simple et une version CUDA ; sans GPU NVIDIA, prenez la simple. Les pilotes sont détaillés dans le [guide matériel](https://www.erudi.app/open-source/desktop/docs/guides/hardware).',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: [
          '**Les éléments suivants viennent du README et de la documentation ; aucun n’a été testé.**',
        ],
        items: [
          'Chat sur des fichiers .pdf, .docx, .xlsx, .csv, .txt et .md ou un dossier entier.',
          'Une base de connaissances qui cite l’extrait utilisé et signale quand les documents ne répondent pas.',
          'Raisonnement et appels d’outils visibles pour les modèles qui les produisent.',
          'Conversations conservées sur l’ordinateur et restaurées après redémarrage.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: '**Selon le projet, invites, réponses et documents sont traités sur votre ordinateur, sans compte, télémétrie ni rapport de plantage.** Par défaut l’application vérifie les mises à jour sur GitHub, ce qui est désactivable, et récupère les réglages d’un modèle après son téléchargement. La recherche web facultative envoie la requête du modèle à des moteurs publics. Selon la [politique de confidentialité](https://www.erudi.app/fr/privacy), cliquer sur un lien de téléchargement du site transmet des données techniques à un compteur Google. Détails : [ce qui sort de votre machine](https://www.erudi.app/open-source/desktop/docs/privacy).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui non',
        items: [
          '**Adapté :** au chat documentaire local sur Mac ou PC sans installer de serveur.',
          '**Adapté :** aux utilisateurs avec GPU NVIDIA ou 16 Go de RAM acceptant des réponses plus lentes sur processeur.',
          '**Peu adapté :** aux Mac Intel, aux postes interdisant les logiciels non signés et à ceux qui utilisent déjà Ollama et cherchent seulement une interface.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: ['Application', 'Différence'],
        rows: [
          {
            Application: '[Jan](/fr/power-local-llm/jan-review)',
            Différence: 'Une application hors ligne avec son propre moteur.',
          },
          {
            Application: '[AnythingLLM](/fr/power-local-llm/anythingllm-review)',
            Différence: 'Une application de chat documentaire avec de nombreux fournisseurs et bases vectorielles.',
          },
          {
            Application: '[Msty](/fr/power-local-llm/msty-review)',
            Différence: 'Une application de bureau à code fermé avec modèles locaux et cloud.',
          },
        ],
        note: 'Fonctions et licences évoluent ; vérifiez chaque projet. Aucun n’a été testé face à Erudi.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Erudi est-il gratuit ?',
            a: 'Oui, l’application est gratuite et sous licence MIT ; la société propose aussi du conseil.',
          },
          {
            q: 'Erudi fonctionne-t-il hors ligne ?',
            a: 'Selon le projet, oui, une fois le modèle téléchargé.',
          },
          {
            q: 'Faut-il Ollama ?',
            a: 'Non. Le moteur d’inférence est inclus dans l’installateur.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Erudi mérite l’attention si vous voulez documents et modèle dans une seule application avec peu de réglages. Avant de l’installer sous Windows ou Linux, acceptez que les installateurs ne soient pas signés. Sous Linux, notez aussi l’absence de tests manuels.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[erudi.app](https://www.erudi.app/fr/open-source/desktop) — page produit, consultée le 25 décembre 2026.',
          '[erudi-app/erudi](https://github.com/erudi-app/erudi) — fonctions, prérequis et signature.',
          '[What leaves your machine](https://www.erudi.app/open-source/desktop/docs/privacy) — requêtes réseau et données locales.',
          '[Hardware detection](https://www.erudi.app/open-source/desktop/docs/guides/hardware) — exigences GPU et pilotes.',
          '[Issue #708](https://github.com/erudi-app/erudi/issues/708) — signalement ouvert sur Smart App Control.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Jan](/fr/power-local-llm/jan-review) — Une application hors ligne avec son propre moteur.',
          '[AnythingLLM](/fr/power-local-llm/anythingllm-review) — Une application de chat documentaire avec de nombreux fournisseurs et bases vectorielles.',
          '[Msty](/fr/power-local-llm/msty-review) — Une application de bureau à code fermé avec modèles locaux et cloud.',
          '[Annuaire des logiciels d’IA locale](/fr/directory) — le catalogue complet des outils d’IA locale.',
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
    theme: 'Easiest Desktop Apps',
    title: 'Análisis de Erudi: instaladores de Windows sin firma',
    seoTitle: 'Análisis de Erudi: instaladores de Windows sin firma',
    intro: 'Erudi es una aplicación de escritorio gratuita con licencia MIT, de la empresa francesa ERUDI SAS, que descarga modelos abiertos, los ejecuta en tu equipo y permite preguntar a tus documentos. Este análisis se basa en la [web de Erudi](https://www.erudi.app/open-source/desktop), su documentación, el repositorio y las incidencias, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Erudi.',
    metaDescription: 'Erudi ejecuta modelos y chat con documentos en tu equipo, pero sus instaladores de Windows y Linux no están firmados. Requisitos, límites y datos.',
    twitterDescription: 'Análisis de Erudi: qué implica el instalador de Windows sin firma, qué equipo necesitas y qué sale de tu ordenador.',
    audience: 'Quienes quieren chatear con sus documentos en local sin montar un servidor y conocer antes los avisos y límites de hardware.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Erudi',
    targetKeywords: ['erudi análisis', 'erudi desktop', 'erudi app', 'erudi llm local', 'erudi chat con documentos', 'erudi windows'],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Erudi es una app de escritorio que ejecuta los modelos por sí misma: sin servidor, Docker ni terminal.** **Los instaladores de Windows y Linux no están firmados; espera un aviso de editor desconocido o un bloqueo.**',
    quickAnswerTop: {
      es: {
        question: '¿Por qué Windows me avisa sobre el instalador de Erudi?',
        answer: 'Porque el archivo no está firmado. El [README](https://github.com/erudi-app/erudi) indica que la versión de macOS está firmada y notarizada, mientras que las de Windows y Linux no lo están por ahora. Una [incidencia abierta](https://github.com/erudi-app/erudi/issues/708) informa de que Smart App Control puede bloquear un instalador recién publicado sin el botón para ejecutarlo de todos modos.',
        bullets: [
          'Descarga solo desde la web oficial o las versiones de GitHub.',
          'No desactives la protección de Windows solo para instalar; valora si el riesgo es aceptable.',
          'En un equipo del trabajo, consulta antes al administrador.',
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
        label: 'Antes de instalar Erudi',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Erudi?',
        anchor: 'what-is-erudi',
      },
      {
        label: 'Cómo obtenerlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones confirmadas por las fuentes',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es y para quién no',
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
            text: 'Erudi es una app todo en uno para ejecutar un modelo de lenguaje en tu ordenador y preguntarle por tus archivos.',
          },
          {
            type: 'plain-terms',
            text: 'Descargas un modelo desde la app, chateas o adjuntas documentos; las respuestas citan el fragmento usado.',
          },
        ],
        items: [
          'Versión actual: 1.4.2 del 8 de diciembre de 2026; último commit visto: 24 de diciembre de 2026.',
          'Licencia: MIT; fabricante: ERUDI SAS, Francia.',
          'Plataformas: macOS 14 o posterior en Apple Silicon, Windows 10/11 y Linux de 64 bits.',
          'Hardware: 16 GB de memoria en Mac; en el resto, GPU NVIDIA con 8 GB de VRAM o 16 GB de RAM.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en páginas oficiales y el repositorio; PromptQuorum no lo ha probado.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Erudi',
        content: '**Revisa estos puntos antes de instalar.**',
        items: [
          'Firma: los instaladores de Windows y Linux no están firmados, como se indica arriba.',
          'Linux: según el README, las compilaciones arrancan en pruebas automáticas pero aún no se han probado a mano en hardware real.',
          'Disco y memoria: el proyecto indica 10 a 15 GB libres; sin una GPU adecuada las respuestas son más lentas.',
          'Mac: los Mac con Intel no son compatibles.',
          'Lo que añade esta página: firma, requisitos y conexiones de red en un solo lugar.',
        ],
      },
      overview: {
        id: 'what-is-erudi',
        title: '¿Qué es Erudi?',
        content: [
          '**Erudi descarga archivos de modelos MLX o GGUF ya preparados y elige el motor al arrancar:** MLX en Apple Silicon, llama.cpp con CUDA en tarjetas NVIDIA y, si no, llama.cpp en el procesador.',
          'Las fichas indican si un modelo cabe en tu equipo. Incluye además una base de conocimiento, una arena comparativa y búsqueda web opcional, desactivada por defecto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: ['**Descarga el instalador de tu sistema desde la web o las versiones de GitHub.**'],
        columns: ['Elemento', 'Detalles'],
        rows: [
          {
            Elemento: 'Sitio web',
            Detalles: '[erudi.app](https://www.erudi.app/open-source/desktop)',
          },
          {
            Elemento: 'Descarga',
            Detalles: '[Página de descarga de Erudi](https://www.erudi.app/open-source/desktop/download) o [versiones en GitHub](https://github.com/erudi-app/erudi/releases)',
          },
          {
            Elemento: 'Instaladores',
            Detalles: '.dmg para macOS, Setup.exe para Windows, .AppImage para Linux',
          },
          {
            Elemento: 'Versión CUDA',
            Detalles: 'Para tarjetas NVIDIA; requiere compute capability 5.0 o superior y un controlador reciente',
          },
          {
            Elemento: 'Precio',
            Detalles: 'Gratis; código con licencia MIT',
          },
          {
            Elemento: 'Política de privacidad',
            Detalles: '[erudi.app/privacy](https://www.erudi.app/privacy)',
          },
        ],
        note: 'Windows y Linux ofrecen una versión normal y otra CUDA; sin GPU NVIDIA usa la normal. Los controladores se detallan en la [guía de hardware](https://www.erudi.app/open-source/desktop/docs/guides/hardware).',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: ['**Lo siguiente procede del README y la documentación; nada se ha probado.**'],
        items: [
          'Chat con archivos .pdf, .docx, .xlsx, .csv, .txt y .md o una carpeta entera.',
          'Una base de conocimiento que cita el fragmento usado y avisa cuando los documentos no responden.',
          'Razonamiento y llamadas a herramientas visibles en los modelos que los generan.',
          'Conversaciones guardadas en el equipo y restauradas al reiniciar.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: '**Según el proyecto, los prompts, respuestas y documentos se procesan en tu equipo, sin cuenta, telemetría ni informes de fallos.** Por defecto la app busca actualizaciones en GitHub, algo que puedes desactivar, y descarga los ajustes de un modelo tras bajarlo. La búsqueda web opcional envía la consulta del modelo a buscadores públicos. Según la [política de privacidad](https://www.erudi.app/privacy), al pulsar un enlace de descarga de la web se envían datos técnicos a un contador de Google. Detalles: [qué sale de tu equipo](https://www.erudi.app/open-source/desktop/docs/privacy).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** con quien quiere chat local con documentos en Mac o PC sin montar servidores.',
          '**Encaja:** con usuarios con GPU NVIDIA o 16 GB de RAM que aceptan respuestas más lentas en el procesador.',
          '**No encaja:** con Mac Intel, equipos que no permiten software sin firma y quienes ya usan Ollama y solo buscan una interfaz.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: ['Aplicación', 'En qué se diferencia'],
        rows: [
          {
            Aplicación: '[Jan](/es/power-local-llm/jan-review)',
            'En qué se diferencia': 'Una app sin conexión con motor propio.',
          },
          {
            Aplicación: '[AnythingLLM](/es/power-local-llm/anythingllm-review)',
            'En qué se diferencia': 'Una app de chat con documentos con muchos proveedores y bases vectoriales.',
          },
          {
            Aplicación: '[Msty](/es/power-local-llm/msty-review)',
            'En qué se diferencia': 'Una app de escritorio de código cerrado con modelos locales y en la nube.',
          },
        ],
        note: 'Las funciones y licencias cambian; comprueba cada proyecto. Ninguno se ha probado frente a Erudi.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Es gratis Erudi?',
            a: 'Sí, la app es gratuita y con licencia MIT; la empresa también ofrece consultoría.',
          },
          {
            q: '¿Funciona sin conexión?',
            a: 'Según el proyecto, sí, una vez descargado el modelo.',
          },
          {
            q: '¿Necesito Ollama?',
            a: 'No. El motor de inferencia va incluido en el instalador.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Erudi merece atención si quieres documentos y modelo en una sola app con poca configuración. Antes de instalarlo en Windows o Linux, asume que los instaladores no están firmados. En Linux, ten en cuenta además que faltan pruebas manuales.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[erudi.app](https://www.erudi.app/open-source/desktop) — página del producto, consultada el 25 de diciembre de 2026.',
          '[erudi-app/erudi](https://github.com/erudi-app/erudi) — funciones, requisitos y firma.',
          '[What leaves your machine](https://www.erudi.app/open-source/desktop/docs/privacy) — conexiones de red y datos locales.',
          '[Hardware detection](https://www.erudi.app/open-source/desktop/docs/guides/hardware) — requisitos de GPU y controladores.',
          '[Issue #708](https://github.com/erudi-app/erudi/issues/708) — aviso abierto sobre Smart App Control.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Jan](/es/power-local-llm/jan-review) — Una app sin conexión con motor propio.',
          '[AnythingLLM](/es/power-local-llm/anythingllm-review) — Una app de chat con documentos con muchos proveedores y bases vectoriales.',
          '[Msty](/es/power-local-llm/msty-review) — Una app de escritorio de código cerrado con modelos locales y en la nube.',
          '[Directorio de software de IA local](/es/directory) — el catálogo completo de herramientas de IA local.',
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
    theme: 'Easiest Desktop Apps',
    title: 'Análise do Erudi: instaladores Windows sem assinatura',
    seoTitle: 'Análise do Erudi: instaladores Windows sem assinatura',
    intro: 'O Erudi é um aplicativo de desktop gratuito, com licença MIT, da empresa francesa ERUDI SAS, que baixa modelos abertos, executa-os no seu computador e permite perguntar aos seus documentos. Esta análise se baseia no [site do Erudi](https://www.erudi.app/open-source/desktop), na documentação, no repositório e nas issues, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Erudi.',
    metaDescription: 'O Erudi roda modelos e chat com documentos no seu computador, mas os instaladores de Windows e Linux não são assinados. Requisitos, limites e dados.',
    twitterDescription: 'Análise do Erudi: o que significa o instalador Windows sem assinatura, qual hardware é preciso e o que sai do computador.',
    audience: 'Quem quer conversar com documentos localmente sem montar um servidor e deseja conhecer antes os avisos e limites de hardware.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Erudi',
    targetKeywords: ['erudi análise', 'erudi desktop', 'erudi app', 'erudi llm local', 'erudi chat com documentos', 'erudi windows'],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**O Erudi é um app de desktop que executa os próprios modelos: sem servidor, Docker ou terminal.** **Os instaladores de Windows e Linux não são assinados; espere um aviso de editor desconhecido ou um bloqueio.**',
    quickAnswerTop: {
      pt: {
        question: 'Por que o Windows alerta sobre o instalador do Erudi?',
        answer: 'Porque o arquivo não é assinado. O [README](https://github.com/erudi-app/erudi) diz que a versão de macOS é assinada e notarizada, enquanto os arquivos de Windows e Linux ainda não são. Uma [issue aberta](https://github.com/erudi-app/erudi/issues/708) relata que o Smart App Control pode bloquear um instalador recém-publicado sem o botão para executar mesmo assim.',
        bullets: [
          'Baixe somente do site oficial ou das releases no GitHub.',
          'Não desligue a proteção do Windows só para instalar; avalie se o risco é aceitável.',
          'Em computador de trabalho, fale antes com o administrador.',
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
        label: 'Antes de instalar o Erudi',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Erudi?',
        anchor: 'what-is-erudi',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos confirmados pelas fontes',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve e para quem não serve',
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
            text: 'O Erudi é um app completo para rodar um modelo de linguagem no seu computador e perguntar sobre seus arquivos.',
          },
          {
            type: 'plain-terms',
            text: 'Você baixa um modelo no app, conversa ou anexa documentos; as respostas citam o trecho usado.',
          },
        ],
        items: [
          'Versão atual: 1.4.2, de 8 de dezembro de 2026; último commit visto: 24 de dezembro de 2026.',
          'Licença: MIT; fabricante: ERUDI SAS, França.',
          'Plataformas: macOS 14 ou mais novo em Apple Silicon, Windows 10/11 e Linux de 64 bits.',
          'Hardware: 16 GB de memória no Mac; nos demais, GPU NVIDIA com 8 GB de VRAM ou 16 GB de RAM.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseada em páginas oficiais e no repositório; sem teste da PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Erudi',
        content: '**Confira estes pontos antes de instalar.**',
        items: [
          'Assinatura: os instaladores de Windows e Linux não são assinados, como descrito acima.',
          'Linux: segundo o README, as compilações iniciam nos testes automáticos, mas ainda não passaram por teste manual em hardware real.',
          'Disco e memória: o projeto indica 10 a 15 GB livres; sem uma GPU adequada as respostas são mais lentas.',
          'Mac: Macs com Intel não são suportados.',
          'O que esta página acrescenta: assinatura, requisitos e conexões de rede num só lugar.',
        ],
      },
      overview: {
        id: 'what-is-erudi',
        title: 'O que é o Erudi?',
        content: [
          '**O Erudi baixa arquivos de modelos MLX ou GGUF prontos e escolhe o motor na inicialização:** MLX no Apple Silicon, llama.cpp com CUDA em placas NVIDIA e, caso contrário, llama.cpp no processador.',
          'Os cartões dizem se um modelo cabe na sua máquina. Há ainda uma base de conhecimento, uma arena de comparação e busca na web opcional, desligada por padrão.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: ['**Baixe o instalador do seu sistema pelo site ou pelas releases do GitHub.**'],
        columns: ['Item', 'Detalhes'],
        rows: [
          {
            Item: 'Site oficial',
            Detalhes: '[erudi.app](https://www.erudi.app/open-source/desktop)',
          },
          {
            Item: 'Download',
            Detalhes: '[Página de download do Erudi](https://www.erudi.app/open-source/desktop/download) ou [releases no GitHub](https://github.com/erudi-app/erudi/releases)',
          },
          {
            Item: 'Instaladores',
            Detalhes: '.dmg para macOS, Setup.exe para Windows, .AppImage para Linux',
          },
          {
            Item: 'Versão CUDA',
            Detalhes: 'Para placas NVIDIA; exige compute capability 5.0 ou superior e driver recente',
          },
          {
            Item: 'Preço',
            Detalhes: 'Grátis; código sob licença MIT',
          },
          {
            Item: 'Política de privacidade',
            Detalhes: '[erudi.app/privacy](https://www.erudi.app/privacy)',
          },
        ],
        note: 'Windows e Linux têm uma versão comum e uma CUDA; sem GPU NVIDIA use a comum. Os drivers estão detalhados no [guia de hardware](https://www.erudi.app/open-source/desktop/docs/guides/hardware).',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: ['**O que segue vem do README e da documentação; nada foi testado.**'],
        items: [
          'Chat com arquivos .pdf, .docx, .xlsx, .csv, .txt e .md ou uma pasta inteira.',
          'Uma base de conhecimento que cita o trecho usado e avisa quando os documentos não respondem.',
          'Raciocínio e chamadas de ferramentas visíveis nos modelos que os geram.',
          'Conversas guardadas no computador e restauradas após reiniciar.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: '**Segundo o projeto, prompts, respostas e documentos são processados no seu computador, sem conta, telemetria ou relatórios de falha.** Por padrão o app verifica atualizações no GitHub, o que pode ser desligado, e busca as configurações de um modelo depois de baixá-lo. A busca na web opcional envia a consulta do modelo a buscadores públicos. Segundo a [política de privacidade](https://www.erudi.app/privacy), clicar num link de download do site envia dados técnicos a um contador do Google. Detalhes: [o que sai da sua máquina](https://www.erudi.app/open-source/desktop/docs/privacy).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não serve',
        items: [
          '**Serve bem:** para chat local com documentos em Mac ou PC sem montar servidores.',
          '**Serve bem:** para quem tem GPU NVIDIA ou 16 GB de RAM e aceita respostas mais lentas no processador.',
          '**Não serve:** para Macs Intel, computadores que proíbem software sem assinatura e quem já usa Ollama e só quer uma interface.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: ['Aplicativo', 'No que difere'],
        rows: [
          {
            Aplicativo: '[Jan](/pt/power-local-llm/jan-review)',
            'No que difere': 'Um app offline com motor próprio.',
          },
          {
            Aplicativo: '[AnythingLLM](/pt/power-local-llm/anythingllm-review)',
            'No que difere': 'Um app de chat com documentos com muitos provedores e bancos vetoriais.',
          },
          {
            Aplicativo: '[Msty](/pt/power-local-llm/msty-review)',
            'No que difere': 'Um app de desktop de código fechado com modelos locais e na nuvem.',
          },
        ],
        note: 'Recursos e licenças mudam; confira cada projeto. Nenhum foi testado contra o Erudi.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Erudi é gratuito?',
            a: 'Sim, o app é gratuito e tem licença MIT; a empresa também oferece consultoria.',
          },
          {
            q: 'Funciona offline?',
            a: 'Segundo o projeto, sim, depois de baixar o modelo.',
          },
          {
            q: 'Preciso do Ollama?',
            a: 'Não. O motor de inferência vem no instalador.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Erudi merece atenção se você quer documentos e modelo num só app com pouca configuração. Antes de instalar no Windows ou Linux, aceite que os instaladores não são assinados. No Linux, note também que faltam testes manuais.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[erudi.app](https://www.erudi.app/open-source/desktop) — página do produto, lida em 25 de dezembro de 2026.',
          '[erudi-app/erudi](https://github.com/erudi-app/erudi) — recursos, requisitos e assinatura.',
          '[What leaves your machine](https://www.erudi.app/open-source/desktop/docs/privacy) — conexões de rede e dados locais.',
          '[Hardware detection](https://www.erudi.app/open-source/desktop/docs/guides/hardware) — requisitos de GPU e drivers.',
          '[Issue #708](https://github.com/erudi-app/erudi/issues/708) — relato aberto sobre o Smart App Control.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Jan](/pt/power-local-llm/jan-review) — Um app offline com motor próprio.',
          '[AnythingLLM](/pt/power-local-llm/anythingllm-review) — Um app de chat com documentos com muitos provedores e bancos vetoriais.',
          '[Msty](/pt/power-local-llm/msty-review) — Um app de desktop de código fechado com modelos locais e na nuvem.',
          '[Diretório de software de IA local](/pt/directory) — o catálogo completo de ferramentas de IA local.',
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
    theme: 'Easiest Desktop Apps',
    title: 'Erudiレビュー：Windows版インストーラーは未署名',
    seoTitle: 'Erudiレビュー：Windows版インストーラーは未署名',
    intro: 'ErudiはフランスのERUDI SASが公開するMITライセンスの無料デスクトップアプリで、オープンモデルをダウンロードして手元のパソコンで実行し、文書に質問できます。本記事は2026年12月25日に確認した[公式サイト](https://www.erudi.app/open-source/desktop)、ドキュメント、リポジトリ、issueに基づきます。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'Erudiはモデル実行と文書チャットを手元で行えますが、Windows版とLinux版のインストーラーは未署名です。必要な環境、制限、通信の内容をまとめます。',
    twitterDescription: 'Erudiレビュー：未署名インストーラーの意味、必要なハードウェア、外部に送られるもの。',
    audience: 'サーバーを構築せずに自分の文書とローカルで会話したい方で、警告とハードウェアの制限を先に知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Erudi レビュー',
    targetKeywords: ['erudi レビュー', 'erudi desktop', 'erudi アプリ', 'erudi ローカルLLM', 'erudi 文書チャット', 'erudi windows'],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Erudiはモデルを自ら実行するデスクトップアプリで、サーバー、Docker、ターミナルは不要です。** **WindowsとLinuxのインストーラーは未署名のため、発行元不明の警告やブロックを想定してください。**',
    quickAnswerTop: {
      ja: {
        question: 'ErudiのインストーラーにWindowsが警告するのはなぜですか。',
        answer: 'ファイルにコード署名がないためです。[README](https://github.com/erudi-app/erudi)によると、macOS版は署名と公証がされ、WindowsとLinuxの配布物は現時点で未署名です。[未解決のissue](https://github.com/erudi-app/erudi/issues/708)には、公開直後のインストーラーがSmart App Controlに「実行」ボタンなしで止められる場合があると報告されています。',
        bullets: [
          '公式サイトかGitHubのリリースからのみ入手してください。',
          'インストールのためだけにWindowsの保護を無効にせず、リスクを許容できるか判断してください。',
          '業務用パソコンでは先に管理者に相談してください。',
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
        label: 'Erudiをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Erudiとは',
        anchor: 'what-is-erudi',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '情報源で確認できる機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人・向いていない人',
        anchor: 'who-should-use',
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
            text: 'Erudiは、言語モデルを手元で動かし、自分のファイルについて質問できる一体型アプリです。',
          },
          {
            type: 'plain-terms',
            text: 'アプリ内でモデルを取得し、会話や文書の添付をします。回答には使った箇所が示されます。',
          },
        ],
        items: [
          '現行版は1.4.2（2026年12月8日）。確認した最新コミットは2026年12月24日。',
          'ライセンスはMIT。開発元はフランスのERUDI SAS。',
          '対応はApple SiliconのmacOS 14以降、64ビットのWindows 10/11とLinux。',
          'Macはメモリ16GB。その他はVRAM 8GBのNVIDIA GPU、またはRAM 16GB。',
        ],
        callouts: [
          {
            type: 'note',
            text: '公式ページとリポジトリに基づく記事で、PromptQuorumは検証していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Erudiをインストールする前に',
        content: '**インストール前に次の点を確認してください。**',
        items: [
          '署名：上記のとおり、WindowsとLinuxのインストーラーは未署名です。',
          'Linux：READMEによると自動テストで起動は確認されていますが、実機での手動テストはまだです。',
          '容量：プロジェクトは空き容量10～15GBを挙げています。適したGPUがないと回答は遅くなります。',
          'Mac：Intel Macは非対応です。',
          '本記事の追加点：署名の状況、必要な環境、通信内容をまとめました。',
        ],
      },
      overview: {
        id: 'what-is-erudi',
        title: 'Erudiとは',
        content: [
          '**Erudiは配布済みのMLXまたはGGUFモデルを取得し、起動時にエンジンを選びます。** Apple SiliconではMLX、NVIDIAカードではCUDA版llama.cpp、それ以外はCPUのllama.cppです。',
          'モデル一覧には自分のマシンで動くかが表示されます。ナレッジベース、比較用アリーナ、初期状態では無効のWeb検索もあります。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**公式サイトかGitHubのリリースから、OSに合うインストーラーを入手します。**'],
        columns: ['項目', '内容'],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[erudi.app](https://www.erudi.app/open-source/desktop)',
          },
          {
            '項目': 'ダウンロード',
            '内容': '[Erudiのダウンロードページ](https://www.erudi.app/open-source/desktop/download)または[GitHubリリース](https://github.com/erudi-app/erudi/releases)',
          },
          {
            '項目': 'インストーラー',
            '内容': 'macOSは.dmg、WindowsはSetup.exe、Linuxは.AppImage',
          },
          {
            '項目': 'CUDA版',
            '内容': 'NVIDIAカード向け。compute capability 5.0以上と新しいドライバーが必要',
          },
          {
            '項目': '価格',
            '内容': '無料。ソースはMITライセンス',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '[erudi.app/privacy](https://www.erudi.app/privacy)',
          },
        ],
        note: 'WindowsとLinuxには通常版とCUDA版があります。NVIDIA GPUがなければ通常版を選びます。ドライバーは[ハードウェアガイド](https://www.erudi.app/open-source/desktop/docs/guides/hardware)を参照してください。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: ['**以下はREADMEとドキュメントの記載で、いずれも未検証です。**'],
        items: [
          '.pdf、.docx、.xlsx、.csv、.txt、.mdやフォルダー全体を使った文書チャット。',
          '使った抜粋を示し、文書にない場合はそう伝えるナレッジベース。',
          '対応モデルでは推論やツール呼び出しが表示されます。',
          '会話はパソコンに保存され、再起動後も復元されます。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: '**プロジェクトによると、プロンプト、回答、文書は手元で処理され、アカウント、テレメトリ、クラッシュ報告はありません。** 標準ではGitHubで更新を確認し（無効化可能）、モデル取得後にその設定値を取得します。任意のWeb検索はモデルの検索語を公開の検索エンジンに送ります。[プライバシーポリシー](https://www.erudi.app/privacy)によると、サイトのダウンロードリンクを押すとOSやブラウザなどの技術情報がGoogleの計数機能に送られます。詳細：[外部に出るもの](https://www.erudi.app/open-source/desktop/docs/privacy)。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人・向いていない人',
        items: [
          '**向いている：**サーバーを立てずにMacやPCで文書チャットをしたい人。',
          '**向いている：**NVIDIA GPUか16GBのRAMがあり、CPUでの遅さを許容できる人。',
          '**向いていない：**Intel Mac、未署名ソフトが許されない端末、Ollama利用中で画面だけ欲しい人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替ツール',
        itemHeadings: true,
        columns: ['アプリ', '違い'],
        rows: [
          {
            'アプリ': '[Jan](/ja/power-local-llm/jan-review)',
            '違い': '独自エンジンでオフライン動作するデスクトップアプリ。',
          },
          {
            'アプリ': '[AnythingLLM](/ja/power-local-llm/anythingllm-review)',
            '違い': '多数のモデル提供元とベクトルストアに対応する文書チャットアプリ。',
          },
          {
            'アプリ': '[Msty](/ja/power-local-llm/msty-review)',
            '違い': 'ローカルとクラウドのモデルを扱うクローズドソースのデスクトップアプリ。',
          },
        ],
        note: '機能やライセンスは変わるため各プロジェクトで確認してください。Erudiとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Erudiは無料ですか。',
            a: 'はい。アプリは無料でMITライセンスです。会社はコンサルティングも提供しています。',
          },
          {
            q: 'オフラインで使えますか。',
            a: 'プロジェクトによると、モデルを取得した後は使えます。',
          },
          {
            q: 'Ollamaは必要ですか。',
            a: '不要です。推論エンジンはインストーラーに含まれます。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Erudiは、少ない設定で文書とモデルを一つのアプリにまとめたい人に検討の価値があります。WindowsやLinuxでは、未署名であることを受け入れられるか先に判断してください。Linuxは手動テストがまだ行われていない点にも注意が必要です。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[erudi.app](https://www.erudi.app/open-source/desktop) — 製品ページ、2026年12月25日確認。',
          '[erudi-app/erudi](https://github.com/erudi-app/erudi) — 機能、要件、署名の状況。',
          '[What leaves your machine](https://www.erudi.app/open-source/desktop/docs/privacy) — 通信内容と手元のデータ。',
          '[Hardware detection](https://www.erudi.app/open-source/desktop/docs/guides/hardware) — GPUとドライバーの要件。',
          '[Issue #708](https://github.com/erudi-app/erudi/issues/708) — Smart App Controlに関する未解決の報告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Jan](/ja/power-local-llm/jan-review) — 独自エンジンでオフライン動作するデスクトップアプリ。',
          '[AnythingLLM](/ja/power-local-llm/anythingllm-review) — 多数のモデル提供元とベクトルストアに対応する文書チャットアプリ。',
          '[Msty](/ja/power-local-llm/msty-review) — ローカルとクラウドのモデルを扱うクローズドソースのデスクトップアプリ。',
          '[ローカルAIソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログです。',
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
    theme: 'Easiest Desktop Apps',
    title: 'Erudi评测：Windows安装程序仍未签名',
    seoTitle: 'Erudi评测：Windows安装程序至今仍未签名',
    intro: 'Erudi是法国公司ERUDI SAS推出的MIT许可免费桌面应用，可下载开放模型、在自己的电脑上运行，并对文档提问。本文依据2026年12月25日查阅的[Erudi官网](https://www.erudi.app/open-source/desktop)、文档、代码仓库和问题列表撰写；PromptQuorum未安装或测试过Erudi。',
    metaDescription: 'Erudi可在本机运行模型并进行文档对话，但其Windows和Linux安装程序尚未签名。本文说明这意味着什么、所需硬件、主要限制以及哪些数据会离开你的电脑。',
    twitterDescription: 'Erudi评测：未签名安装程序意味着什么、需要什么硬件、哪些数据会离开电脑。',
    audience: '想在本地与自己的文档对话、无需搭建服务器，并希望先了解安装警告和硬件限制的用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Erudi 评测',
    targetKeywords: ['erudi 评测', 'erudi desktop', 'erudi 应用', 'erudi 本地大模型', 'erudi 文档对话', 'erudi windows'],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Erudi是自带推理的桌面应用，无需服务器、Docker或终端。** **Windows和Linux安装程序未签名，可能出现“未知发布者”警告或被拦截。**',
    quickAnswerTop: {
      zh: {
        question: '为什么Windows会对Erudi安装程序发出警告？',
        answer: '因为文件没有代码签名。[README](https://github.com/erudi-app/erudi)说明macOS版本已签名并公证，而Windows和Linux文件目前未签名。一个[未关闭的issue](https://github.com/erudi-app/erudi/issues/708)报告称，Smart App Control可能拦截刚发布的安装程序，且没有“仍要运行”按钮。',
        bullets: ['只从官网或GitHub发布页下载。', '不要只为安装而关闭Windows保护；请判断风险对你的电脑是否可接受。', '在工作电脑上请先询问管理员。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装Erudi之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Erudi是什么？',
        anchor: 'what-is-erudi',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '来源可确认的功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合与不适合的人群',
        anchor: 'who-should-use',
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
            text: 'Erudi是一体化应用，可在自己的电脑上运行语言模型，并就你的文件提问。',
          },
          {
            type: 'plain-terms',
            text: '在应用内下载模型后即可对话或附加文档，回答会注明所引用的段落。',
          },
        ],
        items: [
          '当前版本1.4.2（2026年12月8日）；所见最新提交为2026年12月24日。',
          '许可证为MIT；开发方为法国ERUDI SAS。',
          '支持Apple芯片上的macOS 14及以上、64位Windows 10/11和Linux。',
          'Mac需16GB内存；其他平台需8GB显存的NVIDIA显卡或16GB内存。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据官方页面和代码仓库撰写；PromptQuorum未实测。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装Erudi之前',
        content: '**安装前请核对以下几点。**',
        items: [
          '签名：如上所述，Windows和Linux安装程序未签名。',
          'Linux：README称构建版本能在自动化检查中启动，但尚未在真实硬件上做过完整的手动测试。',
          '磁盘与内存：项目要求10至15GB可用空间；没有合适显卡时回答较慢。',
          'Mac：不支持Intel芯片的Mac。',
          '本页的补充：签名状态、硬件门槛和网络请求集中说明。',
        ],
      },
      overview: {
        id: 'what-is-erudi',
        title: 'Erudi是什么？',
        content: [
          '**Erudi下载现成的MLX或GGUF模型文件，启动时自动选择引擎：** Apple芯片用MLX，NVIDIA显卡用带CUDA的llama.cpp，否则用CPU版llama.cpp。',
          '模型卡会标明是否适合你的电脑。另有知识库、对比竞技场和默认关闭的可选网页搜索。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**从官网或GitHub发布页下载适合你系统的安装程序。**'],
        columns: ['项目', '说明'],
        rows: [
          {
            '项目': '官方网站',
            '说明': '[erudi.app](https://www.erudi.app/open-source/desktop)',
          },
          {
            '项目': '下载',
            '说明': '[Erudi下载页](https://www.erudi.app/open-source/desktop/download)或[GitHub发布页](https://github.com/erudi-app/erudi/releases)',
          },
          {
            '项目': '安装文件',
            '说明': 'macOS为.dmg，Windows为Setup.exe，Linux为.AppImage',
          },
          {
            '项目': 'CUDA版本',
            '说明': '面向NVIDIA显卡；需compute capability 5.0及以上和较新的驱动',
          },
          {
            '项目': '价格',
            '说明': '免费；源代码为MIT许可',
          },
          {
            '项目': '隐私政策',
            '说明': '[erudi.app/privacy](https://www.erudi.app/privacy)',
          },
        ],
        note: 'Windows和Linux提供普通版和CUDA版；没有NVIDIA显卡请选普通版。驱动细节见[硬件指南](https://www.erudi.app/open-source/desktop/docs/guides/hardware)。',
      },
      features: {
        id: 'key-features',
        title: '来源可确认的功能',
        content: ['**以下内容来自README和文档，均未经实测。**'],
        items: [
          '支持.pdf、.docx、.xlsx、.csv、.txt、.md文件或整个文件夹的文档对话。',
          '知识库会引用所用段落，并在文档未涵盖问题时说明。',
          '支持的模型会显示推理过程和工具调用。',
          '对话保存在本机，重启后恢复。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: '**项目称提示词、回答和文档都在本机处理，没有账户、遥测或崩溃报告。** 默认会向GitHub检查更新（可关闭），下载模型后会获取其生成参数。可选的网页搜索会把模型的查询发送给公共搜索引擎。据[隐私政策](https://www.erudi.app/privacy)，在网站上点击下载链接会把操作系统、浏览器等技术信息发送给Google下载计数服务。详见：[哪些内容离开本机](https://www.erudi.app/open-source/desktop/docs/privacy)。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合与不适合的人群',
        items: [
          '**适合：**想在Mac或PC上做本地文档对话、不想搭服务器的人。',
          '**适合：**有NVIDIA显卡或16GB内存、能接受CPU回答较慢的用户。',
          '**不适合：**Intel Mac、禁止未签名软件的电脑，以及已在用Ollama只想要界面的人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: ['应用', '区别'],
        rows: [
          {
            '应用': '[Jan](/zh/power-local-llm/jan-review)',
            '区别': '自带引擎、可离线使用的桌面应用。',
          },
          {
            '应用': '[AnythingLLM](/zh/power-local-llm/anythingllm-review)',
            '区别': '支持多家模型提供方和向量库的文档对话应用。',
          },
          {
            '应用': '[Msty](/zh/power-local-llm/msty-review)',
            '区别': '支持本地与云端模型的闭源桌面应用。',
          },
        ],
        note: '功能和许可会变化，请查阅各项目。均未与Erudi做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Erudi免费吗？',
            a: '是的，应用免费并采用MIT许可；公司另提供咨询服务。',
          },
          {
            q: '能离线使用吗？',
            a: '据项目说明，下载模型后可以。',
          },
          {
            q: '需要Ollama吗？',
            a: '不需要。推理引擎包含在安装程序中。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你想用很少的设置把文档和模型放进一个应用，Erudi值得看看。在Windows或Linux上安装前，请先确认能否接受未签名的安装程序。Linux用户还应注意尚缺手动测试。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[erudi.app](https://www.erudi.app/open-source/desktop) — 产品页面，查阅于2026年12月25日。',
          '[erudi-app/erudi](https://github.com/erudi-app/erudi) — 功能、要求与签名状态。',
          '[What leaves your machine](https://www.erudi.app/open-source/desktop/docs/privacy) — 网络请求与本地数据。',
          '[Hardware detection](https://www.erudi.app/open-source/desktop/docs/guides/hardware) — 显卡与驱动要求。',
          '[Issue #708](https://github.com/erudi-app/erudi/issues/708) — 关于Smart App Control的未关闭报告。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Jan](/zh/power-local-llm/jan-review) — 自带引擎、可离线使用的桌面应用。',
          '[AnythingLLM](/zh/power-local-llm/anythingllm-review) — 支持多家模型提供方和向量库的文档对话应用。',
          '[Msty](/zh/power-local-llm/msty-review) — 支持本地与云端模型的闭源桌面应用。',
          '[本地AI软件目录](/zh/directory) — 本地AI工具的完整目录。',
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
    theme: 'Easiest Desktop Apps',
    title: 'مراجعة Erudi: مثبّتات Windows ما زالت غير موقّعة',
    seoTitle: 'مراجعة Erudi: مثبّتات Windows ما زالت غير موقّعة',
    intro: 'Erudi تطبيق مكتبي مجاني برخصة MIT من الشركة الفرنسية ERUDI SAS، ينزّل النماذج المفتوحة ويشغّلها على حاسوبك ويتيح سؤال مستنداتك. تعتمد هذه المراجعة على [موقع Erudi](https://www.erudi.app/open-source/desktop) ووثائقه ومستودعه وقائمة المشكلات المقروءة في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيته أو اختباره.',
    metaDescription: 'يشغّل Erudi النماذج ومحادثة المستندات على جهازك، لكن مثبّتي Windows وLinux غير موقّعين رقميًا. المتطلبات والحدود ومسار البيانات.',
    twitterDescription: 'مراجعة Erudi: ماذا يعني المثبّت غير الموقّع، وما العتاد المطلوب، وما الذي يغادر حاسوبك.',
    audience: 'من يريد محادثة مستنداته محليًا دون إعداد خادم، ومعرفة تحذيرات التثبيت وحدود العتاد أولًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Erudi',
    targetKeywords: ['مراجعة erudi', 'erudi desktop', 'تطبيق erudi', 'erudi نموذج محلي', 'erudi محادثة المستندات', 'erudi windows'],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Erudi تطبيق مكتبي يشغّل النماذج بنفسه دون خادم أو Docker أو طرفية.** **مثبّتا Windows وLinux غير موقّعين، فتوقّع تحذير ناشر غير معروف أو حظرًا.**',
    quickAnswerTop: {
      ar: {
        question: 'لماذا يحذّرني Windows من مثبّت Erudi؟',
        answer: 'لأن الملف غير موقّع رقميًا. يذكر [ملف README](https://github.com/erudi-app/erudi) أن نسخة macOS موقّعة وموثّقة لدى Apple، بينما ملفات Windows وLinux غير موقّعة حاليًا. وتفيد [مشكلة مفتوحة](https://github.com/erudi-app/erudi/issues/708) بأن Smart App Control قد يحظر مثبّتًا حديث النشر دون زر للتشغيل رغم ذلك.',
        bullets: [
          'نزّل من الموقع الرسمي أو إصدارات GitHub فقط.',
          'لا توقف حماية Windows من أجل تثبيت واحد؛ قرر إن كان الخطر مقبولًا لجهازك.',
          'على حاسوب العمل اسأل المسؤول التقني أولًا.',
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
        label: 'قبل تثبيت Erudi',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Erudi؟',
        anchor: 'what-is-erudi',
      },
      {
        label: 'كيفية الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'ميزات تؤكدها المصادر',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يصلح ولمن لا يصلح',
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
            text: 'Erudi تطبيق متكامل لتشغيل نموذج لغوي على حاسوبك وسؤاله عن ملفاتك.',
          },
          {
            type: 'plain-terms',
            text: 'تنزّل نموذجًا داخل التطبيق ثم تحادث أو ترفق مستندات، وتذكر الإجابات المقطع المستخدم.',
          },
        ],
        items: [
          'الإصدار الحالي 1.4.2 بتاريخ 8 ديسمبر 2026؛ وآخر تعديل مرصود 24 ديسمبر 2026.',
          'الرخصة MIT؛ والمطوّر ERUDI SAS من فرنسا.',
          'المنصات: macOS 14 أو أحدث على Apple Silicon وWindows 10/11 وLinux بنواة 64 بت.',
          'العتاد: 16 GB ذاكرة على Mac؛ وغيره معالج NVIDIA بذاكرة 8 GB أو ذاكرة 16 GB.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مبنية على الصفحات الرسمية والمستودع دون اختبار من PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Erudi',
        content: '**تحقق من هذه النقاط قبل التثبيت.**',
        items: [
          'التوقيع: مثبّتا Windows وLinux غير موقّعين كما ورد أعلاه.',
          'Linux: يذكر README أن النسخ تعمل في الفحوص الآلية لكنها لم تخضع بعد لاختبار يدوي على عتاد حقيقي.',
          'القرص والذاكرة: يذكر المشروع 10 إلى 15 GB مساحة حرة؛ ودون معالج رسوميات مناسب تكون الإجابات أبطأ.',
          'Mac: أجهزة Mac بمعالجات Intel غير مدعومة.',
          'ما تضيفه هذه الصفحة: حالة التوقيع وحدود العتاد وطلبات الشبكة معًا.',
        ],
      },
      overview: {
        id: 'what-is-erudi',
        title: 'ما هو Erudi؟',
        content: [
          '**ينزّل Erudi ملفات نماذج MLX أو GGUF جاهزة ويختار المحرك عند التشغيل:** MLX على Apple Silicon، وllama.cpp مع CUDA على بطاقات NVIDIA، وإلا llama.cpp على المعالج.',
          'تبيّن بطاقات النماذج إن كان النموذج يناسب جهازك. ويتضمن قاعدة معرفة وساحة مقارنة وبحثًا اختياريًا في الويب معطّلًا افتراضيًا.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: ['**نزّل مثبّت نظامك من الموقع أو من إصدارات GitHub.**'],
        columns: ['البند', 'التفاصيل'],
        rows: [
          {
            'البند': 'الموقع الرسمي',
            'التفاصيل': '[erudi.app](https://www.erudi.app/open-source/desktop)',
          },
          {
            'البند': 'التنزيل',
            'التفاصيل': '[صفحة تنزيل Erudi](https://www.erudi.app/open-source/desktop/download) أو [إصدارات GitHub](https://github.com/erudi-app/erudi/releases)',
          },
          {
            'البند': 'المثبّتات',
            'التفاصيل': 'ملف dmg لـ macOS وSetup.exe لـ Windows وAppImage لـ Linux',
          },
          {
            'البند': 'نسخة CUDA',
            'التفاصيل': 'لبطاقات NVIDIA؛ تتطلب compute capability 5.0 أو أحدث ومشغّلًا حديثًا',
          },
          {
            'البند': 'السعر',
            'التفاصيل': 'مجاني؛ الشيفرة برخصة MIT',
          },
          {
            'البند': 'سياسة الخصوصية',
            'التفاصيل': '[erudi.app/privacy](https://www.erudi.app/privacy)',
          },
        ],
        note: 'لـ Windows وLinux نسخة عادية وأخرى CUDA؛ دون معالج NVIDIA اختر العادية. وتفاصيل المشغّلات في [دليل العتاد](https://www.erudi.app/open-source/desktop/docs/guides/hardware).',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: ['**ما يلي مأخوذ من README والوثائق، ولم يُختبر أي منه.**'],
        items: [
          'محادثة ملفات pdf وdocx وxlsx وcsv وtxt وmd أو مجلد كامل.',
          'قاعدة معرفة تذكر المقطع المستخدم وتنبّه عندما لا تغطي المستندات السؤال.',
          'إظهار الاستدلال واستدعاءات الأدوات للنماذج التي تنتجها.',
          'محادثات محفوظة على الحاسوب وتُستعاد بعد إعادة التشغيل.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: '**بحسب المشروع تُعالج الطلبات والإجابات والمستندات على حاسوبك دون حساب أو قياس عن بُعد أو تقارير أعطال.** يفحص التطبيق افتراضيًا تحديثات GitHub ويمكن إيقاف ذلك، ويجلب إعدادات النموذج بعد تنزيله. ويرسل البحث الاختياري في الويب استعلام النموذج إلى محركات بحث عامة. وتذكر [سياسة الخصوصية](https://www.erudi.app/privacy) أن النقر على رابط تنزيل في الموقع يرسل بيانات تقنية إلى عدّاد لدى Google. التفاصيل: [ما الذي يغادر جهازك](https://www.erudi.app/open-source/desktop/docs/privacy).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يصلح ولمن لا يصلح',
        items: [
          '**يناسب:** من يريد محادثة المستندات محليًا على Mac أو حاسوب دون إعداد خوادم.',
          '**يناسب:** من لديه معالج NVIDIA أو 16 GB من الذاكرة ويقبل بطء المعالج.',
          '**لا يناسب:** أجهزة Intel Mac، والأجهزة التي تمنع البرامج غير الموقّعة، ومن يستخدم Ollama ويريد واجهة فقط.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: ['التطبيق', 'وجه الاختلاف'],
        rows: [
          {
            'التطبيق': '[Jan](/ar/power-local-llm/jan-review)',
            'وجه الاختلاف': 'تطبيق يعمل دون اتصال بمحرك خاص.',
          },
          {
            'التطبيق': '[AnythingLLM](/ar/power-local-llm/anythingllm-review)',
            'وجه الاختلاف': 'تطبيق لمحادثة المستندات مع مزوّدين كثيرين ومخازن متجهات.',
          },
          {
            'التطبيق': '[Msty](/ar/power-local-llm/msty-review)',
            'وجه الاختلاف': 'تطبيق مكتبي مغلق المصدر بنماذج محلية وسحابية.',
          },
        ],
        note: 'تتغير الميزات والرخص؛ تحقق من كل مشروع. ولم يُختبر أي منها مقابل Erudi.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Erudi مجاني؟',
            a: 'نعم، التطبيق مجاني برخصة MIT؛ وتقدم الشركة أيضًا خدمات استشارية.',
          },
          {
            q: 'هل يعمل دون اتصال؟',
            a: 'بحسب المشروع نعم، بعد تنزيل النموذج.',
          },
          {
            q: 'هل أحتاج Ollama؟',
            a: 'لا. محرك الاستدلال مضمّن في المثبّت.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق Erudi النظر إن أردت المستندات والنموذج في تطبيق واحد بإعداد قليل. وقبل تثبيته على Windows أو Linux اقبل أن المثبّتين غير موقّعين. ومستخدمو Linux ينتبهون أيضًا إلى غياب الاختبار اليدوي.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[erudi.app](https://www.erudi.app/open-source/desktop) — صفحة المنتج، قُرئت في 25 ديسمبر 2026.',
          '[erudi-app/erudi](https://github.com/erudi-app/erudi) — الميزات والمتطلبات وحالة التوقيع.',
          '[What leaves your machine](https://www.erudi.app/open-source/desktop/docs/privacy) — طلبات الشبكة والبيانات المحلية.',
          '[Hardware detection](https://www.erudi.app/open-source/desktop/docs/guides/hardware) — متطلبات معالج الرسوميات والمشغّلات.',
          '[Issue #708](https://github.com/erudi-app/erudi/issues/708) — بلاغ مفتوح حول Smart App Control.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Jan](/ar/power-local-llm/jan-review) — تطبيق يعمل دون اتصال بمحرك خاص.',
          '[AnythingLLM](/ar/power-local-llm/anythingllm-review) — تطبيق لمحادثة المستندات مع مزوّدين كثيرين ومخازن متجهات.',
          '[Msty](/ar/power-local-llm/msty-review) — تطبيق مكتبي مغلق المصدر بنماذج محلية وسحابية.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Easiest Desktop Apps',
    title: 'Erudi 리뷰: Windows 설치 파일은 아직 서명 없음',
    seoTitle: 'Erudi 리뷰: Windows 설치 파일은 아직 서명 없음',
    intro: 'Erudi는 프랑스 기업 ERUDI SAS가 MIT 라이선스로 공개한 무료 데스크톱 앱으로, 오픈 모델을 내려받아 내 컴퓨터에서 실행하고 문서에 질문할 수 있습니다. 이 리뷰는 2026년 12월 25일에 확인한 [Erudi 웹사이트](https://www.erudi.app/open-source/desktop), 문서, 저장소, 이슈를 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Erudi는 모델 실행과 문서 대화를 내 컴퓨터에서 처리하지만 Windows와 Linux 설치 파일에는 코드 서명이 없습니다. 요구 사양, 제한, 데이터 흐름을 정리합니다.',
    twitterDescription: 'Erudi 리뷰: 서명 없는 설치 파일의 의미, 필요한 하드웨어, 컴퓨터 밖으로 나가는 정보.',
    audience: '서버를 구축하지 않고 내 문서와 로컬에서 대화하려 하며 설치 경고와 하드웨어 한계를 먼저 알고 싶은 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Erudi 리뷰',
    targetKeywords: ['erudi 리뷰', 'erudi desktop', 'erudi 앱', 'erudi 로컬 LLM', 'erudi 문서 대화', 'erudi windows'],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Apple Silicon', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Erudi는 모델을 직접 실행하는 데스크톱 앱으로 서버, Docker, 터미널이 필요 없습니다.** **Windows와 Linux 설치 파일은 서명이 없어 알 수 없는 게시자 경고나 차단이 있을 수 있습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Windows가 Erudi 설치 파일을 경고하는 이유는 무엇입니까?',
        answer: '파일에 코드 서명이 없기 때문입니다. [README](https://github.com/erudi-app/erudi)에 따르면 macOS 빌드는 서명·공증되었고 Windows와 Linux 파일은 현재 서명이 없습니다. [열린 이슈](https://github.com/erudi-app/erudi/issues/708)에는 Smart App Control이 새로 게시된 설치 파일을 실행 버튼 없이 차단할 수 있다는 보고가 있습니다.',
        bullets: [
          '공식 웹사이트나 GitHub 릴리스에서만 내려받으십시오.',
          '설치만을 위해 Windows 보호 기능을 끄지 말고 위험을 감수할 수 있는지 판단하십시오.',
          '업무용 컴퓨터라면 먼저 관리자에게 문의하십시오.',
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
        label: 'Erudi 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Erudi란?',
        anchor: 'what-is-erudi',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '출처로 확인되는 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자와 부적합한 사용자',
        anchor: 'who-should-use',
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
            text: 'Erudi는 언어 모델을 내 컴퓨터에서 실행하고 파일에 대해 질문하는 올인원 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '앱에서 모델을 내려받아 대화하거나 문서를 첨부하면 답변에 사용한 구절이 표시됩니다.',
          },
        ],
        items: [
          '최신 버전은 2026년 12월 8일의 1.4.2이며, 확인한 최근 커밋은 2026년 12월 24일입니다.',
          '라이선스는 MIT이며 개발사는 프랑스의 ERUDI SAS입니다.',
          'Apple Silicon의 macOS 14 이상, 64비트 Windows 10/11과 Linux를 지원합니다.',
          'Mac은 메모리 16GB, 그 외는 VRAM 8GB NVIDIA GPU 또는 RAM 16GB가 필요합니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '공식 페이지와 저장소를 바탕으로 했으며 PromptQuorum은 테스트하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Erudi 설치 전에',
        content: '**설치하기 전에 다음을 확인하십시오.**',
        items: [
          '서명: 위에서 설명한 대로 Windows와 Linux 설치 파일은 서명이 없습니다.',
          'Linux: README에 따르면 자동 검사에서는 실행되지만 실제 하드웨어 수동 테스트는 아직 없습니다.',
          '디스크와 메모리: 프로젝트는 10~15GB 여유 공간을 제시하며, 적합한 GPU가 없으면 답변이 느립니다.',
          'Mac: Intel Mac은 지원하지 않습니다.',
          '이 페이지의 추가 내용: 서명 상태, 최소 사양, 네트워크 요청을 한곳에 모았습니다.',
        ],
      },
      overview: {
        id: 'what-is-erudi',
        title: 'Erudi란?',
        content: [
          '**Erudi는 미리 만들어진 MLX 또는 GGUF 모델 파일을 내려받고 시작할 때 엔진을 고릅니다.** Apple Silicon은 MLX, NVIDIA 카드는 CUDA 빌드 llama.cpp, 그 외는 CPU llama.cpp입니다.',
          '모델 카드는 내 컴퓨터에 맞는지 알려 줍니다. 지식 베이스, 비교 아레나, 기본적으로 꺼진 선택형 웹 검색도 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: ['**웹사이트나 GitHub 릴리스에서 운영체제에 맞는 설치 파일을 내려받습니다.**'],
        columns: ['항목', '내용'],
        rows: [
          {
            '항목': '공식 웹사이트',
            '내용': '[erudi.app](https://www.erudi.app/open-source/desktop)',
          },
          {
            '항목': '다운로드',
            '내용': '[Erudi 다운로드 페이지](https://www.erudi.app/open-source/desktop/download) 또는 [GitHub 릴리스](https://github.com/erudi-app/erudi/releases)',
          },
          {
            '항목': '설치 파일',
            '내용': 'macOS는 .dmg, Windows는 Setup.exe, Linux는 .AppImage',
          },
          {
            '항목': 'CUDA 빌드',
            '내용': 'NVIDIA 카드용. compute capability 5.0 이상과 최신 드라이버 필요',
          },
          {
            '항목': '가격',
            '내용': '무료. 소스는 MIT 라이선스',
          },
          {
            '항목': '개인정보 처리방침',
            '내용': '[erudi.app/privacy](https://www.erudi.app/privacy)',
          },
        ],
        note: 'Windows와 Linux에는 일반 빌드와 CUDA 빌드가 있습니다. NVIDIA GPU가 없으면 일반 빌드를 고르십시오. 드라이버는 [하드웨어 안내](https://www.erudi.app/open-source/desktop/docs/guides/hardware)를 참고하십시오.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: ['**아래 내용은 README와 문서에서 가져왔으며 테스트하지 않았습니다.**'],
        items: [
          '.pdf, .docx, .xlsx, .csv, .txt, .md 파일이나 폴더 전체를 사용한 문서 대화.',
          '사용한 발췌를 표시하고 문서에 없으면 알려 주는 지식 베이스.',
          '지원 모델은 추론과 도구 호출을 화면에 표시합니다.',
          '대화는 컴퓨터에 저장되고 재시작 후 복원됩니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: '**프로젝트에 따르면 프롬프트, 답변, 문서는 내 컴퓨터에서 처리되며 계정, 텔레메트리, 오류 보고가 없습니다.** 기본적으로 GitHub에서 업데이트를 확인하며(끌 수 있음) 모델을 받은 뒤 해당 설정값을 가져옵니다. 선택형 웹 검색은 모델의 검색어를 공개 검색 엔진에 보냅니다. [개인정보 처리방침](https://www.erudi.app/privacy)에 따르면 사이트의 다운로드 링크를 누르면 운영체제·브라우저 같은 기술 정보가 Google 다운로드 집계에 전송됩니다. 자세한 내용: [컴퓨터 밖으로 나가는 것](https://www.erudi.app/open-source/desktop/docs/privacy).',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 부적합한 사용자',
        items: [
          '**적합:** 서버 없이 Mac이나 PC에서 로컬 문서 대화를 원하는 사람.',
          '**적합:** NVIDIA GPU나 RAM 16GB가 있고 CPU의 느린 답변을 감수할 수 있는 사용자.',
          '**부적합:** Intel Mac, 서명 없는 소프트웨어가 금지된 컴퓨터, 이미 Ollama를 쓰며 화면만 원하는 경우.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: ['앱', '차이점'],
        rows: [
          {
            '앱': '[Jan](/ko/power-local-llm/jan-review)',
            '차이점': '자체 엔진으로 오프라인에서 동작하는 데스크톱 앱입니다.',
          },
          {
            '앱': '[AnythingLLM](/ko/power-local-llm/anythingllm-review)',
            '차이점': '여러 모델 제공자와 벡터 저장소를 지원하는 문서 대화 앱입니다.',
          },
          {
            '앱': '[Msty](/ko/power-local-llm/msty-review)',
            '차이점': '로컬·클라우드 모델을 쓰는 비공개 소스 데스크톱 앱입니다.',
          },
        ],
        note: '기능과 라이선스는 바뀔 수 있으니 각 프로젝트에서 확인하십시오. Erudi와 비교 테스트는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Erudi는 무료입니까?',
            a: '네, 앱은 무료이며 MIT 라이선스입니다. 회사는 컨설팅 서비스도 제공합니다.',
          },
          {
            q: '오프라인에서 쓸 수 있습니까?',
            a: '프로젝트에 따르면 모델을 내려받은 뒤에는 가능합니다.',
          },
          {
            q: 'Ollama가 필요합니까?',
            a: '필요 없습니다. 추론 엔진이 설치 파일에 포함됩니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Erudi는 적은 설정으로 문서와 모델을 한 앱에 담고 싶다면 살펴볼 만합니다. Windows나 Linux에 설치하기 전에 서명 없는 설치 파일을 받아들일 수 있는지 판단하십시오. Linux 사용자는 수동 테스트가 아직 없다는 점도 유의해야 합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[erudi.app](https://www.erudi.app/open-source/desktop) — 제품 페이지, 2026년 12월 25일 확인.',
          '[erudi-app/erudi](https://github.com/erudi-app/erudi) — 기능, 요구 사양, 서명 상태.',
          '[What leaves your machine](https://www.erudi.app/open-source/desktop/docs/privacy) — 네트워크 요청과 로컬 데이터.',
          '[Hardware detection](https://www.erudi.app/open-source/desktop/docs/guides/hardware) — GPU와 드라이버 요구 사항.',
          '[Issue #708](https://github.com/erudi-app/erudi/issues/708) — Smart App Control 관련 열린 보고.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Jan](/ko/power-local-llm/jan-review) — 자체 엔진으로 오프라인에서 동작하는 데스크톱 앱입니다.',
          '[AnythingLLM](/ko/power-local-llm/anythingllm-review) — 여러 모델 제공자와 벡터 저장소를 지원하는 문서 대화 앱입니다.',
          '[Msty](/ko/power-local-llm/msty-review) — 로컬·클라우드 모델을 쓰는 비공개 소스 데스크톱 앱입니다.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
