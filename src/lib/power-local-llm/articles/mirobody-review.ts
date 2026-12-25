// Mirobody Review: self-hosted health record with local model option (Theta Health)
// Slug: mirobody-review
// Sources (all read 2026-12-25, no hands-on testing): mirobody.ai, github.com/thetahealth/mirobody (README, LICENSE, docs/local-models.md,
// SECURITY.md, releases, commits), docs.mirobody.ai/en/self-host, thetahealth.ai privacy policy. Health topic: neutral wording, not medical advice.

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
    theme: 'Local AI Agents & Tool Use',
    originalSource: 'https://mirobody.ai',
    nugget: {
      angle: 'encryption at rest does not cover everything',
      fact: 'The self-host guide says encryption at rest covers chat, uploaded files, medication text and the profile, not yet readings or genotypes.',
      sourceUrl: 'https://docs.mirobody.ai/en/self-host',
      readDate: '2026-12-25',
    },
    title: 'Mirobody Review: What Its Self-Hosted Setup Leaves Unencrypted',
    seoTitle: 'Mirobody: What Its Self-Hosted Setup Does Not Encrypt',
    intro: 'Mirobody is an Apache 2.0 project from [Theta Health](https://thetahealth.ai) that collects lab reports, wearable data and genetic files into one record and lets an AI agent answer questions from it. It runs in Docker on your own machine. Version 1.6.6 was released on 17 December 2026 and the code was last updated on 25 December 2026. PromptQuorum has not installed or tested it, and nothing on this page is medical advice.',
    metaDescription: 'Mirobody is a self-hosted health record with a local model option. Its guide says readings and genotypes are not yet encrypted at rest. Requirements.',
    twitterDescription: 'Mirobody is a self-hosted health record with a local model option. Its guide says readings and genotypes are not yet encrypted at rest. Requirements.',
    audience: 'People who want to keep a personal or family health record on their own computer and can work with Docker.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mirobody review',
    targetKeywords: [
      'Mirobody review',
      'mirobody self-hosted',
      'mirobody local models',
      'local AI health record',
    ],
    current_models_mentioned: [
      'MiniCPM5',
      'Qwen',
      'GLM-OCR',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**Mirobody can run fully on your own machine with local models, but its default quick start sends documents and questions to a cloud model you pick.** **Its answers are not medical advice.**',
    quickAnswerTop: {
      en: {
        question: 'Does Mirobody keep health data local?',
        answer: 'The app and records run on your machine. With a cloud API key, the documents and questions a model must read go to that provider; with local models they stay.',
        bullets: [
          'The local option needs no model API key.',
          'The project says Mirobody sends no usage telemetry.',
          'Linking a Garmin, Oura or Whoop account exchanges data with that vendor.',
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
        label: 'Before You Install Mirobody',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Mirobody?',
        anchor: 'what-is-mirobody',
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
            text: 'Mirobody is a self-hosted health record that turns reports and device data into one searchable history.',
          },
          {
            type: 'plain-terms',
            text: 'You run it on your own computer, add your reports, and ask questions; it shows which file each number came from.',
          },
        ],
        items: [
          'Purpose: one record from lab reports, wearables, photos and genetic files.',
          'Local option: Docker plus llama.cpp with two models, 16 GB of memory for the small size.',
          'Licence: Apache 2.0, with a separate hosted product called Theta.',
          'Not a medical device: the project says it does not diagnose or prescribe.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Mirobody',
        content: '**Decide which setup you want before you upload real records.**',
        items: [
          'Not led with: encryption at rest covers chat, uploaded files, medication text and your profile, not yet readings or genotypes, per the [self-host guide](https://docs.mirobody.ai/en/self-host).',
          'Known limit: on a CPU an answer can take minutes, and Windows needs WSL 2.',
          'Be careful: the demo logins use the code 111111. The [security policy](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md) says to remove them and set production mode before anyone else can reach the server.',
          'Alternatives: see the comparison below.',
          'What this page adds: hardware sizes, data flow and limits in one place.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not installed or tested Mirobody.',
      },
      overview: {
        id: 'what-is-mirobody',
        title: 'What Is Mirobody?',
        content: [
          '**Mirobody is a health data engine with a web app, a command line and an MCP server.** It maps test names and units to public code systems (LOINC, UCUM, ICPC-3) before the agent queries them.',
          'Its maker, Theta Health, also offers Theta, a hosted app built on the same engine with its own indicator system. This review covers the open-source edition.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**You install Mirobody from its repository or Docker image; there is no desktop installer.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Mac',
            'How to get it': 'Git clone and `./deploy.sh` with Docker; on Apple Silicon run llama.cpp on the Mac itself',
          },
          {
            Option: 'Windows',
            'How to get it': 'Same commands inside a WSL 2 terminal',
          },
          {
            Option: 'Linux',
            'How to get it': 'Docker, or `scripts/install_native.sh` on Debian 13 or Ubuntu 24.04/26.04',
          },
          {
            Option: 'Website',
            'How to get it': '[mirobody.ai](https://mirobody.ai)',
          },
          {
            Option: 'Source code',
            'How to get it': '[github.com/thetahealth/mirobody](https://github.com/thetahealth/mirobody) (Apache 2.0)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[thetahealth.ai](https://thetahealth.ai/protocol-privacy.html)',
          },
          {
            Option: 'Version',
            'How to get it': '1.6.6 (17 December 2026)',
          },
        ],
        note: 'A terminal and Docker are required. The website also links to the hosted Theta app, which is a different way to use it.',
      },
      features: {
        id: 'key-features',
        title: 'Features in the Sources',
        content: [
          '**The features below are the project’s own descriptions, not tested by us.**',
        ],
        items: [
          'Imports PDFs, phone photos, spreadsheets and Apple Health exports.',
          'Links each reading back to the file it came from.',
          'Family sharing where each member decides who can view or edit.',
          'Connects to Claude Code, Codex or Cursor over MCP.',
          'Reads 23andMe, AncestryDNA, WeGene and VCF genetic files.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**With local models, the project says documents and questions stay on the machine, and model weights are downloaded once from Hugging Face.** The setup needs container images from Docker Hub or a mirror.',
          'If you paste a cloud key, that provider receives what its model must read, under its own terms. In the local setup the small size is the default: about 4.1 GB of model downloads, with larger sizes of about 10.6 GB and 31 GB for more memory or a stronger GPU.',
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
            App: '[OpenScribe](/power-local-llm/openscribe-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Records patient visits and drafts clinical notes, not a personal record.',
          },
          {
            App: '[Pajdo](/power-local-llm/pajdo-review)',
            Platforms: 'iPhone, iPad, Apple Watch',
            'Price / license': 'Freemium / closed',
            'Key difference': 'A companion for Apple Health sleep and heart data on Apple devices.',
          },
        ],
        note: 'These cover different health tasks and were not tested against each other.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Can it run without a GPU?',
            a: 'The project says the small local size runs on 16 GB of memory with no GPU, and that CPU answers can take minutes.',
          },
          {
            q: 'Is Mirobody a medical device?',
            a: 'The project says it does not diagnose or prescribe. Talk to a qualified professional about results.',
          },
          {
            q: 'Can my agent use it?',
            a: 'Yes. A running app gives an MCP link, and the offline code resolver also runs as an MCP server without a model or key.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Mirobody is an active, open-source option for keeping health records on your own hardware, if you can run Docker and check the settings. Choose the local profile if documents must not leave the machine, and protect the disk, since not all data is encrypted at rest. We did not test its accuracy.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Mirobody](https://mirobody.ai) — official website',
          '[GitHub](https://github.com/thetahealth/mirobody) — README, license and commit history',
          '[Releases](https://github.com/thetahealth/mirobody/releases) — releases, version and dates',
          '[Self-host](https://docs.mirobody.ai/en/self-host) — self-hosting guide, including what leaves the machine',
          '[Local models](https://github.com/thetahealth/mirobody/blob/main/docs/local-models.md) — local model setup and requirements',
          '[SECURITY.md](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md) — security policy',
          '[Theta Health](https://thetahealth.ai/protocol-privacy.html) — privacy policy',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[OpenScribe](/power-local-llm/openscribe-review)',
          '[Pajdo](/power-local-llm/pajdo-review)',
          '[Local AI Software Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Mirobody Review: What Its Self-Hosted Setup Leaves Unencrypted',
      description: 'Mirobody is a self-hosted health record with a local model option. Its guide says readings and genotypes are not yet encrypted at rest. Requirements.',
      url: 'https://www.promptquorum.com/power-local-llm/mirobody-review',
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
          name: 'Mirobody',
        },
        {
          '@type': 'Thing',
          name: 'Self-hosted health record',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
        {
          '@type': 'Thing',
          name: 'MCP',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/mirobody-review',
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
          name: 'Mirobody Review',
          item: 'https://www.promptquorum.com/power-local-llm/mirobody-review',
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
    title: 'Mirobody Test: Was die selbst gehostete Installation nicht verschlüsselt',
    seoTitle: 'Mirobody: Was beim Self-Hosting unverschlüsselt bleibt',
    intro: 'Mirobody ist ein Projekt unter Apache 2.0 von [Theta Health](https://thetahealth.ai). Es führt Laborberichte, Wearable-Daten und Gendateien in einer Akte zusammen, aus der ein KI-Agent Fragen beantwortet. Es läuft in Docker auf dem eigenen Rechner. Version 1.6.6 erschien am 17. Dezember 2026, der Code wurde zuletzt am 25. Dezember 2026 aktualisiert. PromptQuorum hat es weder installiert noch getestet, und diese Seite ist keine medizinische Beratung.',
    metaDescription: 'Mirobody ist eine selbst gehostete Gesundheitsakte mit lokalen Modellen. Laut Anleitung sind Messwerte und Genotypen noch nicht verschlüsselt.',
    twitterDescription: 'Mirobody ist eine selbst gehostete Gesundheitsakte mit lokalen Modellen. Laut Anleitung sind Messwerte und Genotypen noch nicht verschlüsselt.',
    audience: 'Menschen, die eine eigene oder familiäre Gesundheitsakte auf dem eigenen Rechner führen wollen und mit Docker zurechtkommen.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mirobody Test',
    targetKeywords: [
      'Mirobody Test',
      'Mirobody Self-Hosting',
      'Mirobody lokale Modelle',
      'Gesundheitsakte mit lokaler KI',
    ],
    current_models_mentioned: [
      'MiniCPM5',
      'Qwen',
      'GLM-OCR',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**Mirobody kann mit lokalen Modellen vollständig auf Ihrem Rechner laufen, der Standard-Schnellstart schickt Dokumente und Fragen jedoch an ein von Ihnen gewähltes Cloud-Modell.** **Die Antworten sind keine medizinische Beratung.**',
    quickAnswerTop: {
      de: {
        question: 'Bleiben Gesundheitsdaten bei Mirobody lokal?',
        answer: 'App und Akten laufen auf Ihrem Rechner. Mit einem Cloud-API-Schlüssel gehen die Dokumente und Fragen, die ein Modell lesen muss, an diesen Anbieter; mit lokalen Modellen bleiben sie bei Ihnen.',
        bullets: [
          'Die lokale Variante braucht keinen Modell-API-Schlüssel.',
          'Laut Projekt sendet Mirobody keine Nutzungsdaten.',
          'Wird ein Konto von Garmin, Oura oder Whoop verknüpft, fließen Daten zu diesem Anbieter.',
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
        label: 'Bevor Sie Mirobody installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Mirobody?',
        anchor: 'what-is-mirobody',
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
            text: 'Mirobody ist eine selbst gehostete Gesundheitsakte, die Berichte und Gerätedaten zu einer durchsuchbaren Historie verbindet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie betreiben es auf Ihrem Computer, laden Berichte hoch und stellen Fragen; zu jeder Zahl zeigt es die Quelldatei.',
          },
        ],
        items: [
          'Zweck: eine Akte aus Laborberichten, Wearables, Fotos und Gendateien.',
          'Lokale Variante: Docker und llama.cpp mit zwei Modellen, 16 GB Arbeitsspeicher für die kleine Größe.',
          'Lizenz: Apache 2.0; daneben gibt es das gehostete Produkt Theta.',
          'Kein Medizinprodukt: Laut Projekt stellt es keine Diagnosen und verschreibt nichts.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Mirobody installieren',
        content: '**Entscheiden Sie sich für eine Variante, bevor Sie echte Unterlagen hochladen.**',
        items: [
          'Nicht im Vordergrund: Die Verschlüsselung ruhender Daten umfasst laut [Self-Hosting-Anleitung](https://docs.mirobody.ai/en/self-host) Chats, hochgeladene Dateien, Medikationstext und Profil, noch nicht Messwerte und Genotypen.',
          'Bekannte Grenze: Auf der CPU kann eine Antwort Minuten dauern, unter Windows ist WSL 2 nötig.',
          'Vorsicht: Die Demo-Logins nutzen den Code 111111. Die [Sicherheitsrichtlinie](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md) verlangt, sie zu entfernen und den Produktionsmodus zu setzen, bevor andere den Server erreichen.',
          'Alternativen: siehe den Vergleich weiter unten.',
          'Was diese Seite ergänzt: Hardwaregrößen, Datenfluss und Grenzen an einer Stelle.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat Mirobody nicht installiert oder getestet.',
      },
      overview: {
        id: 'what-is-mirobody',
        title: 'Was ist Mirobody?',
        content: [
          '**Mirobody ist eine Engine für Gesundheitsdaten mit Web-App, Kommandozeile und MCP-Server.** Sie ordnet Testnamen und Einheiten öffentlichen Codesystemen (LOINC, UCUM, ICPC-3) zu, bevor der Agent sie abfragt.',
          'Der Hersteller Theta Health bietet außerdem Theta an, eine gehostete App auf derselben Engine mit eigenem Indikatorsystem. Diese Rezension betrifft die Open-Source-Ausgabe.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Mirobody wird aus dem Repository oder als Docker-Image installiert; einen Desktop-Installer gibt es nicht.**',
        ],
        columns: [
          'Option',
          'So bekommen Sie es',
        ],
        rows: [
          {
            Option: 'Mac',
            'So bekommen Sie es': 'Git-Clone und `./deploy.sh` mit Docker; auf Apple Silicon läuft llama.cpp direkt auf dem Mac',
          },
          {
            Option: 'Windows',
            'So bekommen Sie es': 'Dieselben Befehle in einem WSL-2-Terminal',
          },
          {
            Option: 'Linux',
            'So bekommen Sie es': 'Docker oder `scripts/install_native.sh` unter Debian 13 oder Ubuntu 24.04/26.04',
          },
          {
            Option: 'Website',
            'So bekommen Sie es': '[mirobody.ai](https://mirobody.ai)',
          },
          {
            Option: 'Quellcode',
            'So bekommen Sie es': '[github.com/thetahealth/mirobody](https://github.com/thetahealth/mirobody) (Apache 2.0)',
          },
          {
            Option: 'Datenschutzerklärung',
            'So bekommen Sie es': '[thetahealth.ai](https://thetahealth.ai/protocol-privacy.html)',
          },
          {
            Option: 'Version',
            'So bekommen Sie es': '1.6.6 (17. Dezember 2026)',
          },
        ],
        note: 'Terminal und Docker sind erforderlich. Die Website verlinkt außerdem die gehostete Theta-App, eine andere Art der Nutzung.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Die folgenden Funktionen sind Angaben des Projekts, von uns nicht getestet.**',
        ],
        items: [
          'Importiert PDFs, Handyfotos, Tabellen und Apple-Health-Exporte.',
          'Verknüpft jeden Wert mit der Datei, aus der er stammt.',
          'Familienfreigabe, bei der jedes Mitglied selbst entscheidet, wer sehen oder bearbeiten darf.',
          'Anbindung an Claude Code, Codex oder Cursor über MCP.',
          'Liest Gendateien von 23andMe, AncestryDNA, WeGene und VCF.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Mit lokalen Modellen bleiben Dokumente und Fragen laut Projekt auf dem Rechner; die Modellgewichte werden einmal von Hugging Face geladen.** Die Einrichtung braucht Container-Images von Docker Hub oder einem Spiegel.',
          'Wird ein Cloud-Schlüssel eingetragen, erhält dieser Anbieter, was sein Modell lesen muss, zu seinen Bedingungen. In der lokalen Variante ist die kleine Größe Standard: etwa 4,1 GB Modelldownload, größere Stufen mit etwa 10,6 GB und 31 GB für mehr Speicher oder eine stärkere GPU.',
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
            App: '[OpenScribe](/de/power-local-llm/openscribe-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Unterschied: 'Zeichnet Patientengespräche auf und entwirft Klinikdokumentation, keine persönliche Akte.',
          },
          {
            App: '[Pajdo](/de/power-local-llm/pajdo-review)',
            Plattformen: 'iPhone, iPad, Apple Watch',
            'Preis / Lizenz': 'Freemium / proprietär',
            Unterschied: 'Begleiter für Schlaf- und Herzdaten aus Apple Health auf Apple-Geräten.',
          },
        ],
        note: 'Diese Apps erfüllen unterschiedliche Gesundheitsaufgaben und wurden nicht gegeneinander getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Läuft es ohne GPU?',
            a: 'Laut Projekt läuft die kleine lokale Größe mit 16 GB Arbeitsspeicher ohne GPU; Antworten auf der CPU können Minuten dauern.',
          },
          {
            q: 'Ist Mirobody ein Medizinprodukt?',
            a: 'Laut Projekt stellt es keine Diagnosen und verschreibt nichts. Besprechen Sie Ergebnisse mit Fachpersonal.',
          },
          {
            q: 'Kann mein Agent es nutzen?',
            a: 'Ja. Die laufende App liefert einen MCP-Link, und der Offline-Code-Resolver läuft auch ohne Modell und Schlüssel als MCP-Server.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Mirobody ist eine aktive Open-Source-Option, um Gesundheitsakten auf eigener Hardware zu führen, sofern Sie Docker betreiben und die Einstellungen prüfen. Wählen Sie das lokale Profil, wenn Dokumente den Rechner nicht verlassen sollen, und schützen Sie die Festplatte, da nicht alle ruhenden Daten verschlüsselt sind. Die Genauigkeit haben wir nicht getestet.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Mirobody](https://mirobody.ai) — offizielle Website',
          '[GitHub](https://github.com/thetahealth/mirobody) — README, Lizenz und Commit-Verlauf',
          '[Releases](https://github.com/thetahealth/mirobody/releases) — Releases, Version und Daten',
          '[Self-host](https://docs.mirobody.ai/en/self-host) — Self-Hosting-Anleitung, inklusive Datenabfluss',
          '[Local models](https://github.com/thetahealth/mirobody/blob/main/docs/local-models.md) — Einrichtung lokaler Modelle und Anforderungen',
          '[SECURITY.md](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md) — Sicherheitsrichtlinie',
          '[Theta Health](https://thetahealth.ai/protocol-privacy.html) — Datenschutzerklärung',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterführende Artikel',
        items: [
          '[OpenScribe](/de/power-local-llm/openscribe-review)',
          '[Pajdo](/de/power-local-llm/pajdo-review)',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Mirobody : ce que l’installation auto-hébergée ne chiffre pas',
    seoTitle: 'Mirobody : ce que l’auto-hébergement ne chiffre pas',
    intro: 'Mirobody est un projet sous licence Apache 2.0 de [Theta Health](https://thetahealth.ai). Il réunit comptes rendus de laboratoire, données d’objets connectés et fichiers génétiques dans un dossier qu’un agent d’IA interroge. Il fonctionne sous Docker sur votre machine. La version 1.6.6 date du 17 décembre 2026 et le code a été mis à jour le 25 décembre 2026. PromptQuorum ne l’a ni installé ni testé, et cette page n’est pas un avis médical.',
    metaDescription: 'Mirobody est un dossier de santé auto-hébergé avec modèles locaux. Selon son guide, les mesures et génotypes ne sont pas encore chiffrés au repos.',
    twitterDescription: 'Mirobody est un dossier de santé auto-hébergé avec modèles locaux. Selon son guide, les mesures et génotypes ne sont pas encore chiffrés au repos.',
    audience: 'Les personnes qui veulent tenir un dossier de santé personnel ou familial sur leur ordinateur et savent utiliser Docker.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Mirobody',
    targetKeywords: [
      'avis Mirobody',
      'Mirobody auto-hébergé',
      'Mirobody modèles locaux',
      'dossier de santé IA locale',
    ],
    current_models_mentioned: [
      'MiniCPM5',
      'Qwen',
      'GLM-OCR',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**Mirobody peut fonctionner entièrement sur votre machine avec des modèles locaux, mais le démarrage rapide par défaut envoie documents et questions à un modèle cloud de votre choix.** **Ses réponses ne sont pas un avis médical.**',
    quickAnswerTop: {
      fr: {
        question: 'Les données de santé restent-elles en local avec Mirobody ?',
        answer: 'L’application et les dossiers tournent sur votre machine. Avec une clé d’API cloud, les documents et questions que le modèle doit lire partent chez ce fournisseur ; avec des modèles locaux, ils restent chez vous.',
        bullets: [
          'L’option locale ne demande aucune clé d’API de modèle.',
          'Le projet indique que Mirobody n’envoie aucune télémétrie d’usage.',
          'Lier un compte Garmin, Oura ou Whoop échange des données avec ce fournisseur.',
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
        label: 'Avant d’installer Mirobody',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Mirobody ?',
        anchor: 'what-is-mirobody',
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
            text: 'Mirobody est un dossier de santé auto-hébergé qui réunit comptes rendus et données d’appareils en un historique consultable.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’exécutez sur votre ordinateur, ajoutez vos comptes rendus et posez des questions ; chaque chiffre renvoie au fichier source.',
          },
        ],
        items: [
          'But : un seul dossier à partir d’analyses, d’objets connectés, de photos et de fichiers génétiques.',
          'Option locale : Docker et llama.cpp avec deux modèles, 16 Go de mémoire pour la petite taille.',
          'Licence : Apache 2.0, à côté d’un produit hébergé appelé Theta.',
          'Pas un dispositif médical : le projet dit ne ni diagnostiquer ni prescrire.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Mirobody',
        content: '**Choisissez votre configuration avant de téléverser de vrais dossiers.**',
        items: [
          'Peu mis en avant : selon le [guide d’auto-hébergement](https://docs.mirobody.ai/en/self-host), le chiffrement au repos couvre les discussions, fichiers, textes de médication et profil, pas encore les mesures ni les génotypes.',
          'Limite connue : sur CPU, une réponse peut prendre des minutes, et Windows exige WSL 2.',
          'Prudence : les comptes de démonstration utilisent le code 111111. La [politique de sécurité](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md) demande de les supprimer et d’activer le mode production avant tout accès par autrui.',
          'Alternatives : voir la comparaison plus bas.',
          'Ce que cette page ajoute : tailles matérielles, flux de données et limites au même endroit.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Mirobody.',
      },
      overview: {
        id: 'what-is-mirobody',
        title: 'Qu’est-ce que Mirobody ?',
        content: [
          '**Mirobody est un moteur de données de santé avec application web, ligne de commande et serveur MCP.** Il rattache noms d’examens et unités à des nomenclatures publiques (LOINC, UCUM, ICPC-3) avant que l’agent les interroge.',
          'Theta Health propose aussi Theta, application hébergée sur le même moteur avec son propre référentiel. Cet article porte sur l’édition open source.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Se procurer l’application',
        content: [
          '**Mirobody s’installe depuis son dépôt ou son image Docker ; il n’y a pas d’installateur de bureau.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Mac',
            'Comment l’obtenir': 'Clonage Git et `./deploy.sh` avec Docker ; sur Apple Silicon, llama.cpp tourne sur le Mac',
          },
          {
            Option: 'Windows',
            'Comment l’obtenir': 'Mêmes commandes dans un terminal WSL 2',
          },
          {
            Option: 'Linux',
            'Comment l’obtenir': 'Docker ou `scripts/install_native.sh` sur Debian 13 ou Ubuntu 24.04/26.04',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[mirobody.ai](https://mirobody.ai)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[github.com/thetahealth/mirobody](https://github.com/thetahealth/mirobody) (Apache 2.0)',
          },
          {
            Option: 'Politique de confidentialité',
            'Comment l’obtenir': '[thetahealth.ai](https://thetahealth.ai/protocol-privacy.html)',
          },
          {
            Option: 'Version',
            'Comment l’obtenir': '1.6.6 (17 décembre 2026)',
          },
        ],
        note: 'Un terminal et Docker sont nécessaires. Le site renvoie aussi vers l’application Theta hébergée, autre mode d’utilisation.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions décrites par les sources',
        content: [
          '**Les fonctions ci-dessous viennent du projet ; nous ne les avons pas testées.**',
        ],
        items: [
          'Importe PDF, photos de téléphone, tableurs et exports Apple Santé.',
          'Rattache chaque mesure au fichier d’origine.',
          'Partage familial : chaque membre décide qui peut voir ou modifier.',
          'Connexion à Claude Code, Codex ou Cursor par MCP.',
          'Lit les fichiers génétiques 23andMe, AncestryDNA, WeGene et VCF.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**Avec des modèles locaux, le projet indique que documents et questions restent sur la machine et que les poids sont téléchargés une fois depuis Hugging Face.** L’installation requiert des images de conteneur depuis Docker Hub ou un miroir.',
          'Si vous saisissez une clé cloud, ce fournisseur reçoit ce que son modèle doit lire, selon ses conditions. En local, la petite taille est la valeur par défaut : environ 4,1 Go de modèles, avec des tailles d’environ 10,6 Go et 31 Go pour plus de mémoire ou un GPU plus puissant.',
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
            Application: '[OpenScribe](/fr/power-local-llm/openscribe-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Enregistre des consultations et rédige des notes cliniques, pas un dossier personnel.',
          },
          {
            Application: '[Pajdo](/fr/power-local-llm/pajdo-review)',
            Plateformes: 'iPhone, iPad, Apple Watch',
            'Prix / licence': 'Freemium / propriétaire',
            'Différence clé': 'Compagnon pour le sommeil et le cœur d’Apple Santé sur les appareils Apple.',
          },
        ],
        note: 'Ces applications couvrent des tâches de santé différentes et n’ont pas été comparées par test.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Fonctionne-t-il sans GPU ?',
            a: 'Le projet indique que la petite taille locale tourne avec 16 Go de mémoire sans GPU, avec des réponses pouvant prendre des minutes sur CPU.',
          },
          {
            q: 'Mirobody est-il un dispositif médical ?',
            a: 'Le projet dit ne ni diagnostiquer ni prescrire. Parlez des résultats à un professionnel de santé.',
          },
          {
            q: 'Mon agent peut-il l’utiliser ?',
            a: 'Oui. L’application fournit un lien MCP, et le résolveur de codes hors ligne fonctionne aussi en serveur MCP sans modèle ni clé.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Mirobody est une option open source active pour garder ses dossiers de santé sur son matériel, si vous maîtrisez Docker et vérifiez les réglages. Choisissez le profil local si les documents ne doivent pas quitter la machine, et protégez le disque, car tout n’est pas chiffré au repos. Nous n’avons pas testé son exactitude.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Mirobody](https://mirobody.ai) — site officiel',
          '[GitHub](https://github.com/thetahealth/mirobody) — README, licence et historique des commits',
          '[Releases](https://github.com/thetahealth/mirobody/releases) — versions publiées et dates',
          '[Self-host](https://docs.mirobody.ai/en/self-host) — guide d’auto-hébergement, dont les données sortantes',
          '[Local models](https://github.com/thetahealth/mirobody/blob/main/docs/local-models.md) — configuration des modèles locaux et prérequis',
          '[SECURITY.md](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md) — politique de sécurité',
          '[Theta Health](https://thetahealth.ai/protocol-privacy.html) — politique de confidentialité',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[OpenScribe](/fr/power-local-llm/openscribe-review)',
          '[Pajdo](/fr/power-local-llm/pajdo-review)',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Mirobody: qué deja sin cifrar la instalación autoalojada',
    seoTitle: 'Mirobody: qué datos quedan sin cifrar al autoalojarlo',
    intro: 'Mirobody es un proyecto con licencia Apache 2.0 de [Theta Health](https://thetahealth.ai) que reúne analíticas, datos de wearables y archivos genéticos en un historial del que un agente de IA responde preguntas. Se ejecuta con Docker en tu propio equipo. La versión 1.6.6 salió el 17 de diciembre de 2026 y el código se actualizó el 25 de diciembre de 2026. PromptQuorum no lo ha instalado ni probado, y esta página no es consejo médico.',
    metaDescription: 'Mirobody es un historial de salud autoalojado con modelos locales. Su guía dice que las lecturas y los genotipos aún no se cifran en reposo.',
    twitterDescription: 'Mirobody es un historial de salud autoalojado con modelos locales. Su guía dice que las lecturas y los genotipos aún no se cifran en reposo.',
    audience: 'Personas que quieren llevar un historial de salud propio o familiar en su ordenador y manejan Docker.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de Mirobody',
    targetKeywords: [
      'reseña de Mirobody',
      'Mirobody autoalojado',
      'Mirobody modelos locales',
      'historial de salud con IA local',
    ],
    current_models_mentioned: [
      'MiniCPM5',
      'Qwen',
      'GLM-OCR',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**Mirobody puede funcionar por completo en tu equipo con modelos locales, pero el inicio rápido predeterminado envía documentos y preguntas a un modelo en la nube que tú eliges.** **Sus respuestas no son consejo médico.**',
    quickAnswerTop: {
      es: {
        question: '¿Se quedan en local los datos de salud en Mirobody?',
        answer: 'La app y los historiales se ejecutan en tu equipo. Con una clave de API en la nube, los documentos y preguntas que el modelo debe leer van a ese proveedor; con modelos locales se quedan contigo.',
        bullets: [
          'La opción local no necesita ninguna clave de API de modelo.',
          'El proyecto indica que Mirobody no envía telemetría de uso.',
          'Vincular una cuenta de Garmin, Oura o Whoop intercambia datos con ese proveedor.',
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
        label: 'Antes de instalar Mirobody',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Mirobody?',
        anchor: 'what-is-mirobody',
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
            text: 'Mirobody es un historial de salud autoalojado que convierte informes y datos de dispositivos en un único historial consultable.',
          },
          {
            type: 'plain-terms',
            text: 'Lo ejecutas en tu ordenador, añades tus informes y preguntas; cada cifra remite a su archivo de origen.',
          },
        ],
        items: [
          'Objetivo: un solo historial a partir de analíticas, wearables, fotos y archivos genéticos.',
          'Opción local: Docker y llama.cpp con dos modelos, 16 GB de memoria para el tamaño pequeño.',
          'Licencia: Apache 2.0, además de un producto alojado llamado Theta.',
          'No es un producto sanitario: el proyecto dice que no diagnostica ni receta.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Mirobody',
        content: '**Decide qué configuración quieres antes de subir documentos reales.**',
        items: [
          'Poco destacado: según la [guía de autoalojamiento](https://docs.mirobody.ai/en/self-host), el cifrado en reposo cubre chats, archivos subidos, texto de medicación y perfil, aún no las lecturas ni los genotipos.',
          'Límite conocido: en CPU una respuesta puede tardar minutos y en Windows se necesita WSL 2.',
          'Cuidado: las cuentas de demostración usan el código 111111. La [política de seguridad](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md) pide eliminarlas y activar el modo de producción antes de que otros accedan.',
          'Alternativas: consulta la comparación más abajo.',
          'Qué aporta esta página: tamaños de hardware, flujo de datos y límites en un solo sitio.',
        ],
        note: 'Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Mirobody.',
      },
      overview: {
        id: 'what-is-mirobody',
        title: '¿Qué es Mirobody?',
        content: [
          '**Mirobody es un motor de datos de salud con app web, línea de comandos y servidor MCP.** Asigna nombres de pruebas y unidades a códigos públicos (LOINC, UCUM, ICPC-3) antes de que el agente los consulte.',
          'Theta Health ofrece además Theta, una app alojada sobre el mismo motor con su propio sistema de indicadores. Esta reseña trata la edición de código abierto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Mirobody se instala desde su repositorio o imagen de Docker; no hay instalador de escritorio.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Mac',
            'Cómo conseguirlo': 'Git clone y `./deploy.sh` con Docker; en Apple Silicon, llama.cpp se ejecuta en el propio Mac',
          },
          {
            Opción: 'Windows',
            'Cómo conseguirlo': 'Los mismos comandos en una terminal WSL 2',
          },
          {
            Opción: 'Linux',
            'Cómo conseguirlo': 'Docker o `scripts/install_native.sh` en Debian 13 o Ubuntu 24.04/26.04',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[mirobody.ai](https://mirobody.ai)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[github.com/thetahealth/mirobody](https://github.com/thetahealth/mirobody) (Apache 2.0)',
          },
          {
            Opción: 'Política de privacidad',
            'Cómo conseguirlo': '[thetahealth.ai](https://thetahealth.ai/protocol-privacy.html)',
          },
          {
            Opción: 'Versión',
            'Cómo conseguirlo': '1.6.6 (17 de diciembre de 2026)',
          },
        ],
        note: 'Se necesitan terminal y Docker. La web también enlaza la app Theta alojada, que es otra forma de usarlo.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones según las fuentes',
        content: [
          '**Las funciones siguientes son descripciones del proyecto; no las hemos probado.**',
        ],
        items: [
          'Importa PDF, fotos del móvil, hojas de cálculo y exportaciones de Apple Salud.',
          'Vincula cada lectura con el archivo del que procede.',
          'Uso familiar: cada miembro decide quién puede ver o editar.',
          'Conexión con Claude Code, Codex o Cursor mediante MCP.',
          'Lee archivos genéticos de 23andMe, AncestryDNA, WeGene y VCF.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Con modelos locales, el proyecto indica que documentos y preguntas se quedan en el equipo y los pesos se descargan una vez desde Hugging Face.** La instalación requiere imágenes de contenedor de Docker Hub o de un espejo.',
          'Si pegas una clave en la nube, ese proveedor recibe lo que su modelo deba leer, según sus condiciones. En local, el tamaño pequeño es el predeterminado: unos 4,1 GB de modelos, con opciones de unos 10,6 GB y 31 GB para más memoria o una GPU mejor.',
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
            App: '[OpenScribe](/es/power-local-llm/openscribe-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Graba consultas y redacta notas clínicas; no es un historial personal.',
          },
          {
            App: '[Pajdo](/es/power-local-llm/pajdo-review)',
            Plataformas: 'iPhone, iPad, Apple Watch',
            'Precio / licencia': 'Freemium / cerrado',
            'Diferencia clave': 'Acompañante para datos de sueño y corazón de Apple Salud en dispositivos Apple.',
          },
        ],
        note: 'Cubren tareas de salud distintas y no se han probado entre sí.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Funciona sin GPU?',
            a: 'El proyecto dice que el tamaño local pequeño funciona con 16 GB de memoria sin GPU y que en CPU las respuestas pueden tardar minutos.',
          },
          {
            q: '¿Es Mirobody un producto sanitario?',
            a: 'El proyecto dice que no diagnostica ni receta. Comenta los resultados con un profesional sanitario.',
          },
          {
            q: '¿Puede usarlo mi agente?',
            a: 'Sí. La app en marcha da un enlace MCP y el resolutor de códigos sin conexión funciona también como servidor MCP sin modelo ni clave.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Mirobody es una opción activa de código abierto para guardar historiales de salud en tu propio hardware, si manejas Docker y revisas los ajustes. Elige el perfil local si los documentos no deben salir del equipo y protege el disco, porque no todo está cifrado en reposo. No hemos probado su exactitud.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Mirobody](https://mirobody.ai) — sitio oficial',
          '[GitHub](https://github.com/thetahealth/mirobody) — README, licencia e historial de commits',
          '[Releases](https://github.com/thetahealth/mirobody/releases) — versiones y fechas',
          '[Self-host](https://docs.mirobody.ai/en/self-host) — guía de autoalojamiento, incluido qué sale del equipo',
          '[Local models](https://github.com/thetahealth/mirobody/blob/main/docs/local-models.md) — modelos locales y requisitos',
          '[SECURITY.md](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md) — política de seguridad',
          '[Theta Health](https://thetahealth.ai/protocol-privacy.html) — política de privacidad',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[OpenScribe](/es/power-local-llm/openscribe-review)',
          '[Pajdo](/es/power-local-llm/pajdo-review)',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Mirobody: o que a instalação própria não criptografa',
    seoTitle: 'Mirobody: o que a instalação local não criptografa',
    intro: 'Mirobody é um projeto sob licença Apache 2.0 da [Theta Health](https://thetahealth.ai) que reúne exames, dados de wearables e arquivos genéticos em um registro que um agente de IA consulta para responder perguntas. Ele roda com Docker no seu computador. A versão 1.6.6 saiu em 17 de dezembro de 2026 e o código foi atualizado em 25 de dezembro de 2026. A PromptQuorum não o instalou nem testou, e esta página não é orientação médica.',
    metaDescription: 'Mirobody é um prontuário de saúde auto-hospedado com modelos locais. O guia diz que leituras e genótipos ainda não são criptografados em repouso.',
    twitterDescription: 'Mirobody é um prontuário de saúde auto-hospedado com modelos locais. O guia diz que leituras e genótipos ainda não são criptografados em repouso.',
    audience: 'Quem quer manter um registro de saúde pessoal ou da família no próprio computador e sabe usar Docker.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Mirobody',
    targetKeywords: [
      'análise do Mirobody',
      'Mirobody auto-hospedado',
      'Mirobody modelos locais',
      'registro de saúde com IA local',
    ],
    current_models_mentioned: [
      'MiniCPM5',
      'Qwen',
      'GLM-OCR',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**O Mirobody pode rodar inteiro no seu computador com modelos locais, mas o início rápido padrão envia documentos e perguntas a um modelo em nuvem que você escolhe.** **As respostas não são orientação médica.**',
    quickAnswerTop: {
      pt: {
        question: 'Os dados de saúde ficam locais no Mirobody?',
        answer: 'O app e os registros rodam na sua máquina. Com uma chave de API de nuvem, os documentos e perguntas que o modelo precisa ler vão para esse provedor; com modelos locais, ficam com você.',
        bullets: [
          'A opção local não precisa de chave de API de modelo.',
          'O projeto informa que o Mirobody não envia telemetria de uso.',
          'Vincular uma conta Garmin, Oura ou Whoop troca dados com esse fornecedor.',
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
        label: 'Antes de instalar o Mirobody',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Mirobody?',
        anchor: 'what-is-mirobody',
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
            text: 'O Mirobody é um registro de saúde auto-hospedado que transforma laudos e dados de dispositivos em um histórico pesquisável.',
          },
          {
            type: 'plain-terms',
            text: 'Você o executa no seu computador, envia os laudos e faz perguntas; cada número aponta para o arquivo de origem.',
          },
        ],
        items: [
          'Objetivo: um único registro a partir de exames, wearables, fotos e arquivos genéticos.',
          'Opção local: Docker e llama.cpp com dois modelos, 16 GB de memória no tamanho pequeno.',
          'Licença: Apache 2.0, ao lado de um produto hospedado chamado Theta.',
          'Não é dispositivo médico: o projeto diz que não diagnostica nem prescreve.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Mirobody',
        content: '**Decida qual configuração usar antes de enviar documentos reais.**',
        items: [
          'Pouco destacado: segundo o [guia de hospedagem própria](https://docs.mirobody.ai/en/self-host), a criptografia em repouso cobre conversas, arquivos enviados, texto de medicação e perfil, ainda não as leituras nem os genótipos.',
          'Limite conhecido: em CPU uma resposta pode levar minutos, e no Windows é preciso WSL 2.',
          'Atenção: os logins de demonstração usam o código 111111. A [política de segurança](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md) pede para removê-los e ativar o modo de produção antes que outras pessoas acessem o servidor.',
          'Alternativas: veja a comparação abaixo.',
          'O que esta página acrescenta: tamanhos de hardware, fluxo de dados e limites em um só lugar.',
        ],
        note: 'Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Mirobody.',
      },
      overview: {
        id: 'what-is-mirobody',
        title: 'O que é o Mirobody?',
        content: [
          '**O Mirobody é um motor de dados de saúde com app web, linha de comando e servidor MCP.** Ele liga nomes de exames e unidades a códigos públicos (LOINC, UCUM, ICPC-3) antes de o agente consultá-los.',
          'A Theta Health também oferece o Theta, um app hospedado sobre o mesmo motor com sistema próprio de indicadores. Esta análise cobre a edição de código aberto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O Mirobody é instalado pelo repositório ou imagem Docker; não há instalador de desktop.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Mac',
            'Como obter': 'Git clone e `./deploy.sh` com Docker; no Apple Silicon, o llama.cpp roda no próprio Mac',
          },
          {
            Opção: 'Windows',
            'Como obter': 'Os mesmos comandos em um terminal WSL 2',
          },
          {
            Opção: 'Linux',
            'Como obter': 'Docker ou `scripts/install_native.sh` no Debian 13 ou Ubuntu 24.04/26.04',
          },
          {
            Opção: 'Site',
            'Como obter': '[mirobody.ai](https://mirobody.ai)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[github.com/thetahealth/mirobody](https://github.com/thetahealth/mirobody) (Apache 2.0)',
          },
          {
            Opção: 'Política de privacidade',
            'Como obter': '[thetahealth.ai](https://thetahealth.ai/protocol-privacy.html)',
          },
          {
            Opção: 'Versão',
            'Como obter': '1.6.6 (17 de dezembro de 2026)',
          },
        ],
        note: 'São necessários terminal e Docker. O site também leva ao app Theta hospedado, que é outra forma de uso.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos segundo as fontes',
        content: [
          '**Os recursos abaixo são descrições do projeto; não os testamos.**',
        ],
        items: [
          'Importa PDFs, fotos de celular, planilhas e exportações do Apple Saúde.',
          'Liga cada leitura ao arquivo de origem.',
          'Uso em família: cada pessoa decide quem pode ver ou editar.',
          'Conexão com Claude Code, Codex ou Cursor via MCP.',
          'Lê arquivos genéticos da 23andMe, AncestryDNA, WeGene e VCF.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Com modelos locais, o projeto informa que documentos e perguntas ficam na máquina e os pesos são baixados uma vez do Hugging Face.** A instalação precisa de imagens de contêiner do Docker Hub ou de um espelho.',
          'Se você colar uma chave de nuvem, esse provedor recebe o que o modelo precisar ler, conforme os termos dele. No modo local, o tamanho pequeno é o padrão: cerca de 4,1 GB de modelos, com opções de cerca de 10,6 GB e 31 GB para mais memória ou uma GPU melhor.',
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
            App: '[OpenScribe](/pt/power-local-llm/openscribe-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Grava consultas e redige notas clínicas; não é um registro pessoal.',
          },
          {
            App: '[Pajdo](/pt/power-local-llm/pajdo-review)',
            Plataformas: 'iPhone, iPad, Apple Watch',
            'Preço / licença': 'Freemium / fechado',
            'Diferença principal': 'Companheiro para dados de sono e coração do Apple Saúde em aparelhos Apple.',
          },
        ],
        note: 'São tarefas de saúde diferentes e não foram testadas entre si.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'Funciona sem GPU?',
            a: 'O projeto diz que o tamanho local pequeno roda com 16 GB de memória sem GPU e que em CPU as respostas podem levar minutos.',
          },
          {
            q: 'O Mirobody é um dispositivo médico?',
            a: 'O projeto diz que não diagnostica nem prescreve. Converse sobre resultados com um profissional de saúde.',
          },
          {
            q: 'Meu agente pode usá-lo?',
            a: 'Sim. O app em execução fornece um link MCP, e o resolvedor de códigos offline também funciona como servidor MCP sem modelo nem chave.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Mirobody é uma opção ativa e de código aberto para manter registros de saúde no próprio hardware, se você usa Docker e confere as configurações. Escolha o perfil local se os documentos não podem sair da máquina e proteja o disco, pois nem tudo é criptografado em repouso. Não testamos a precisão.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Mirobody](https://mirobody.ai) — site oficial',
          '[GitHub](https://github.com/thetahealth/mirobody) — README, licença e histórico de commits',
          '[Releases](https://github.com/thetahealth/mirobody/releases) — versões e datas',
          '[Self-host](https://docs.mirobody.ai/en/self-host) — guia de hospedagem própria, incluindo o que sai da máquina',
          '[Local models](https://github.com/thetahealth/mirobody/blob/main/docs/local-models.md) — modelos locais e requisitos',
          '[SECURITY.md](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md) — política de segurança',
          '[Theta Health](https://thetahealth.ai/protocol-privacy.html) — política de privacidade',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leituras relacionadas',
        items: [
          '[OpenScribe](/pt/power-local-llm/openscribe-review)',
          '[Pajdo](/pt/power-local-llm/pajdo-review)',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Mirobodyレビュー：セルフホストで暗号化されないもの',
    seoTitle: 'Mirobody：セルフホストで暗号化されないデータとは',
    intro: 'Mirobodyは[Theta Health](https://thetahealth.ai)のApache 2.0プロジェクトで、検査結果、ウェアラブルのデータ、遺伝子ファイルを一つの記録にまとめ、AIエージェントが質問に答えます。自分のマシンでDockerを使って動かします。バージョン1.6.6は2026年12月17日公開、コードの最終更新は2026年12月25日です。PromptQuorumはインストールもテストもしておらず、本ページは医療上の助言ではありません。日本語のREADMEもリポジトリにあります。',
    metaDescription: 'Mirobodyはローカルモデルも使える自己ホスト型の健康記録です。公式手引きでは、測定値と遺伝子型は保存時にまだ暗号化されません。必要な環境も整理します。',
    twitterDescription: 'Mirobodyはローカルモデルも使える自己ホスト型の健康記録です。公式手引きでは、測定値と遺伝子型は保存時にまだ暗号化されません。必要な環境も整理します。',
    audience: '自分や家族の健康記録を手元のPCで管理したく、Dockerを扱える方。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mirobody レビュー',
    targetKeywords: [
      'Mirobody レビュー',
      'Mirobody セルフホスト',
      'Mirobody ローカルモデル',
      'ローカルAI 健康記録',
    ],
    current_models_mentioned: [
      'MiniCPM5',
      'Qwen',
      'GLM-OCR',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**Mirobodyはローカルモデルで完全に自分のマシン上で動かせますが、標準のクイックスタートでは文書と質問が選んだクラウドモデルに送られます。** **回答は医療上の助言ではありません。**',
    quickAnswerTop: {
      ja: {
        question: 'Mirobodyの健康データは手元に残りますか？',
        answer: 'アプリと記録は自分のマシンで動きます。クラウドのAPIキーを使うと、モデルが読む文書と質問はその事業者に送られます。ローカルモデルなら外に出ません。',
        bullets: [
          'ローカル構成にモデルのAPIキーは不要です。',
          'プロジェクトによると利用状況の送信はありません。',
          'Garmin・Oura・Whoopを連携すると、その事業者とデータをやり取りします。',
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
        label: 'Mirobodyを入れる前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Mirobodyとは',
        anchor: 'what-is-mirobody',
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
            text: 'Mirobodyは、検査報告や機器のデータを検索できる一つの履歴にまとめる自己ホスト型の健康記録です。',
          },
          {
            type: 'plain-terms',
            text: '自分のPCで動かし、報告書を追加して質問します。各数値は元のファイルを示します。',
          },
        ],
        items: [
          '目的：検査結果、ウェアラブル、写真、遺伝子ファイルから一つの記録を作る。',
          'ローカル構成：Dockerとllama.cppで2つのモデル。小サイズはメモリ16GB。',
          'ライセンス：Apache 2.0。別にホスト型製品Thetaがあります。',
          '医療機器ではありません。プロジェクトは診断も処方もしないとしています。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Mirobodyを入れる前に',
        content: '**実際の記録を入れる前に、どの構成にするか決めてください。**',
        items: [
          '目立たない点：[セルフホスト手引き](https://docs.mirobody.ai/en/self-host)によると、保存時の暗号化はチャット、アップロードファイル、服薬の記述、プロフィールが対象で、測定値と遺伝子型はまだ対象外です。',
          '既知の制限：CPUでは回答に数分かかることがあり、WindowsではWSL 2が必要です。',
          '注意：デモ用ログインのコードは111111です。[セキュリティ方針](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md)は、他の人が到達できるようにする前に削除し本番モードにするよう求めています。',
          '代替候補：下の比較をご覧ください。',
          '本ページの付加価値：必要な環境、データの流れ、制限を一か所にまとめました。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはMirobodyのインストールもテストもしていません。',
      },
      overview: {
        id: 'what-is-mirobody',
        title: 'Mirobodyとは',
        content: [
          '**Mirobodyは、Webアプリ、コマンドライン、MCPサーバーを持つ健康データエンジンです。** 検査名と単位を公開コード体系（LOINC、UCUM、ICPC-3）に対応付けてから、エージェントが問い合わせます。',
          '開発元のTheta Healthは、同じエンジンに独自の指標体系を加えたホスト型アプリThetaも提供しています。本記事はオープンソース版が対象です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Mirobodyはリポジトリかイメージから導入します。デスクトップ用インストーラーはありません。**',
        ],
        columns: [
          '項目',
          '入手方法',
        ],
        rows: [
          {
            '項目': 'Mac',
            '入手方法': 'git cloneと`./deploy.sh`（Docker）。Apple Siliconではllama.cppをMac本体で実行',
          },
          {
            '項目': 'Windows',
            '入手方法': 'WSL 2のターミナルで同じコマンド',
          },
          {
            '項目': 'Linux',
            '入手方法': 'Docker、またはDebian 13・Ubuntu 24.04/26.04の`scripts/install_native.sh`',
          },
          {
            '項目': '公式サイト',
            '入手方法': '[mirobody.ai](https://mirobody.ai)',
          },
          {
            '項目': 'ソースコード',
            '入手方法': '[github.com/thetahealth/mirobody](https://github.com/thetahealth/mirobody) (Apache 2.0)',
          },
          {
            '項目': 'プライバシーポリシー',
            '入手方法': '[thetahealth.ai](https://thetahealth.ai/protocol-privacy.html)',
          },
          {
            '項目': 'バージョン',
            '入手方法': '1.6.6（2026年12月17日）',
          },
        ],
        note: 'ターミナルとDockerが必要です。公式サイトからはホスト型のThetaにも進めますが、別の使い方です。',
      },
      features: {
        id: 'key-features',
        title: '公式資料にある機能',
        content: [
          '**以下はプロジェクトの説明で、当サイトは未検証です。**',
        ],
        items: [
          'PDF、スマホ写真、表計算、Apple Healthの書き出しを取り込む。',
          '各測定値を元ファイルにひも付ける。',
          '家族共有では、閲覧・編集できる人を各自が決める。',
          'MCPでClaude Code、Codex、Cursorに接続。',
          '23andMe、AncestryDNA、WeGene、VCFの遺伝子ファイルを読める。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**ローカルモデルなら文書と質問はマシン内に残り、重みはHugging Faceから一度だけ取得するとされています。** 導入にはDocker Hubかミラーのコンテナイメージが必要です。',
          'クラウドキーを登録すると、モデルが読む内容はその事業者の規約のもとで送られます。ローカルでは小サイズが標準で、モデルは約4.1GB。より大きい約10.6GBと31GBのサイズは、多いメモリや強いGPU向けです。',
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
            'アプリ': '[OpenScribe](/ja/power-local-llm/openscribe-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': '診察の会話を記録して診療メモを下書きするもので、個人の記録ではありません。',
          },
          {
            'アプリ': '[Pajdo](/ja/power-local-llm/pajdo-review)',
            '対応環境': 'iPhone, iPad, Apple Watch',
            '価格 / ライセンス': 'フリーミアム / 非公開',
            '主な違い': 'Apple端末でApple Healthの睡眠・心拍データを扱う相棒アプリです。',
          },
        ],
        note: '扱う健康上の用途が異なり、相互の比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'GPUなしで動きますか？',
            a: 'プロジェクトによると小サイズはメモリ16GB・GPUなしで動きますが、CPUでは回答に数分かかることがあります。',
          },
          {
            q: 'Mirobodyは医療機器ですか？',
            a: '診断も処方もしないとしています。結果は医療の専門家に相談してください。',
          },
          {
            q: 'エージェントから使えますか？',
            a: 'はい。起動中のアプリはMCPリンクを出し、オフラインのコード解決はモデルもキーも無しでMCPサーバーになります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '総評',
        content: 'Dockerを扱え、設定を確認できるなら、Mirobodyは手元の機器で健康記録を管理する活発なオープンソースの選択肢です。文書を外に出したくない場合はローカル構成を選び、保存時にすべてが暗号化されるわけではないのでディスクも保護してください。精度は検証していません。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[Mirobody](https://mirobody.ai) — 公式サイト',
          '[GitHub](https://github.com/thetahealth/mirobody) — README、ライセンス、コミット履歴',
          '[Releases](https://github.com/thetahealth/mirobody/releases) — リリース、バージョン、日付',
          '[Self-host](https://docs.mirobody.ai/en/self-host) — セルフホストの手引き（外部に送るデータを含む）',
          '[Local models](https://github.com/thetahealth/mirobody/blob/main/docs/local-models.md) — ローカルモデルの設定と要件',
          '[SECURITY.md](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md) — セキュリティ方針',
          '[Theta Health](https://thetahealth.ai/protocol-privacy.html) — プライバシーポリシー',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[OpenScribe](/ja/power-local-llm/openscribe-review)',
          '[Pajdo](/ja/power-local-llm/pajdo-review)',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Mirobody 评测：自托管部署有哪些数据未加密',
    seoTitle: 'Mirobody 评测：自托管部署时哪些健康数据未加密',
    intro: 'Mirobody 是 [Theta Health](https://thetahealth.ai) 采用 Apache 2.0 许可的项目，把化验报告、可穿戴设备数据和基因文件汇成一份记录，由 AI 代理据此回答问题，在自己的电脑上用 Docker 运行。1.6.6 版发布于2026年12月17日，代码最近更新于2026年12月25日。PromptQuorum 未安装也未测试，本页不构成医疗建议。',
    metaDescription: 'Mirobody 是可用本地模型的自托管健康档案工具。官方指南说明，测量读数与基因型目前尚未静态加密。本文整理运行硬件要求、数据流向、安装方式与已知局限。',
    twitterDescription: 'Mirobody 是可用本地模型的自托管健康档案工具。官方指南说明，测量读数与基因型目前尚未静态加密。本文整理运行硬件要求、数据流向、安装方式与已知局限。',
    audience: '希望在自己电脑上管理个人或家庭健康档案、并会使用 Docker 的用户。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mirobody 评测',
    targetKeywords: [
      'Mirobody 评测',
      'Mirobody 自托管',
      'Mirobody 本地模型',
      '本地 AI 健康档案',
    ],
    current_models_mentioned: [
      'MiniCPM5',
      'Qwen',
      'GLM-OCR',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**Mirobody 可以用本地模型完全在你的电脑上运行，但默认的快速启动会把文档和问题发送给你选择的云端模型。** **回答不构成医疗建议。**',
    quickAnswerTop: {
      zh: {
        question: 'Mirobody 的健康数据会留在本地吗？',
        answer: '应用和记录运行在你的电脑上。使用云端 API 密钥时，模型需要读取的文档和问题会发送给该服务商；使用本地模型则不外传。',
        bullets: [
          '本地方案不需要任何模型 API 密钥。',
          '项目称 Mirobody 不发送使用遥测。',
          '关联 Garmin、Oura 或 Whoop 账户会与该厂商交换数据。',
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
        label: '安装 Mirobody 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Mirobody 是什么',
        anchor: 'what-is-mirobody',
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
            text: 'Mirobody 是自托管健康档案工具，把报告和设备数据整理成可查询的一份历史记录。',
          },
          {
            type: 'plain-terms',
            text: '在自己电脑上运行，上传报告后提问，每个数字都能追溯到来源文件。',
          },
        ],
        items: [
          '用途：从化验单、可穿戴设备、照片和基因文件汇成一份记录。',
          '本地方案：Docker 加 llama.cpp 运行两个模型，小尺寸需 16 GB 内存。',
          '许可：Apache 2.0，另有托管产品 Theta。',
          '不是医疗器械：项目称不做诊断、不开处方。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Mirobody 之前',
        content: '**上传真实记录之前，先决定采用哪种方案。**',
        items: [
          '不显眼的一点：[自托管指南](https://docs.mirobody.ai/en/self-host)称，静态加密覆盖对话、上传文件、用药文字和个人资料，尚不包括测量读数与基因型。',
          '已知限制：仅用 CPU 时一次回答可能需要几分钟；Windows 需要 WSL 2。',
          '注意：演示账户的验证码是 111111。[安全政策](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md)要求在他人可访问之前删除这些账户并开启生产模式。',
          '替代方案：见下方对比。',
          '本页补充：把硬件规格、数据流向和局限集中在一处。',
        ],
        note: '2026年12月25日查阅；PromptQuorum 未安装也未测试 Mirobody。',
      },
      overview: {
        id: 'what-is-mirobody',
        title: 'Mirobody 是什么',
        content: [
          '**Mirobody 是带网页应用、命令行和 MCP 服务器的健康数据引擎。** 它先把检验项目名称和单位对应到公开编码体系（LOINC、UCUM、ICPC-3），再供代理查询。',
          '开发方 Theta Health 还提供基于同一引擎、带自有指标体系的托管应用 Theta。本文只讨论开源版。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Mirobody 通过仓库或 Docker 镜像安装，没有桌面安装包。**',
        ],
        columns: [
          '选项',
          '获取方式',
        ],
        rows: [
          {
            '选项': 'Mac',
            '获取方式': 'git clone 后运行 `./deploy.sh`（需 Docker）；Apple Silicon 上在本机运行 llama.cpp',
          },
          {
            '选项': 'Windows',
            '获取方式': '在 WSL 2 终端中执行相同命令',
          },
          {
            '选项': 'Linux',
            '获取方式': 'Docker，或在 Debian 13、Ubuntu 24.04/26.04 上运行 `scripts/install_native.sh`',
          },
          {
            '选项': '官网',
            '获取方式': '[mirobody.ai](https://mirobody.ai)',
          },
          {
            '选项': '源代码',
            '获取方式': '[github.com/thetahealth/mirobody](https://github.com/thetahealth/mirobody) (Apache 2.0)',
          },
          {
            '选项': '隐私政策',
            '获取方式': '[thetahealth.ai](https://thetahealth.ai/protocol-privacy.html)',
          },
          {
            '选项': '版本',
            '获取方式': '1.6.6（2026年12月17日）',
          },
        ],
        note: '需要终端和 Docker。官网还指向托管版 Theta，那是另一种使用方式。',
      },
      features: {
        id: 'key-features',
        title: '资料中列出的功能',
        content: [
          '**以下功能来自项目自述，我们未做测试。**',
        ],
        items: [
          '导入 PDF、手机照片、表格和 Apple 健康导出数据。',
          '每条读数都能链接到来源文件。',
          '家庭共享：每位成员自行决定谁可查看或编辑。',
          '通过 MCP 连接 Claude Code、Codex 或 Cursor。',
          '读取 23andMe、AncestryDNA、WeGene 和 VCF 基因文件。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**项目称，使用本地模型时文档和问题留在本机，模型权重从 Hugging Face 下载一次。** 安装还需要从 Docker Hub 或镜像站拉取容器镜像。',
          '填入云端密钥后，该服务商按其条款接收模型需要读取的内容。本地方案默认小尺寸，模型下载约 4.1 GB；另有约 10.6 GB 和 31 GB 的更大尺寸，需要更多内存或更强的 GPU。',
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
            '应用': '[OpenScribe](/zh/power-local-llm/openscribe-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可证': '免费 / MIT',
            '主要区别': '记录问诊并起草临床笔记，不是个人档案。',
          },
          {
            '应用': '[Pajdo](/zh/power-local-llm/pajdo-review)',
            '平台': 'iPhone, iPad, Apple Watch',
            '价格 / 许可证': '免费增值 / 闭源',
            '主要区别': '在 Apple 设备上查看 Apple 健康睡眠和心脏数据的伴侣应用。',
          },
        ],
        note: '它们面向不同的健康任务，未做相互测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '没有 GPU 能运行吗？',
            a: '项目称小尺寸本地方案用 16 GB 内存、无需 GPU 即可运行，但仅用 CPU 时回答可能需要几分钟。',
          },
          {
            q: 'Mirobody 是医疗器械吗？',
            a: '项目称不做诊断、不开处方。检查结果请咨询专业医务人员。',
          },
          {
            q: '我的代理可以使用它吗？',
            a: '可以。运行中的应用会提供 MCP 链接，离线编码解析器无需模型和密钥也能作为 MCP 服务器运行。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '如果你能运行 Docker 并仔细检查设置，Mirobody 是一个活跃的开源选择，可把健康记录留在自己的硬件上。若文档不能离开本机，请选本地配置，并保护好磁盘，因为并非所有静态数据都已加密。我们未测试其准确性。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[Mirobody](https://mirobody.ai) — 官方网站',
          '[GitHub](https://github.com/thetahealth/mirobody) — README、许可证和提交记录',
          '[Releases](https://github.com/thetahealth/mirobody/releases) — 发布版本与日期',
          '[Self-host](https://docs.mirobody.ai/en/self-host) — 自托管指南（含哪些数据会离开本机）',
          '[Local models](https://github.com/thetahealth/mirobody/blob/main/docs/local-models.md) — 本地模型设置与要求',
          '[SECURITY.md](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md) — 安全政策',
          '[Theta Health](https://thetahealth.ai/protocol-privacy.html) — 隐私政策',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[OpenScribe](/zh/power-local-llm/openscribe-review)',
          '[Pajdo](/zh/power-local-llm/pajdo-review)',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'مراجعة Mirobody: ما لا يشفّره الإعداد المستضاف ذاتيًا',
    seoTitle: 'مراجعة Mirobody: ما لا يشفّره الإعداد المستضاف ذاتيًا',
    intro: 'Mirobody مشروع برخصة Apache 2.0 من [Theta Health](https://thetahealth.ai) يجمع تقارير المختبر وبيانات الأجهزة القابلة للارتداء والملفات الجينية في سجل واحد يجيب منه وكيل ذكاء اصطناعي. يعمل عبر Docker على جهازك. صدر الإصدار 1.6.6 في 17 ديسمبر 2026 وآخر تحديث للشيفرة في 25 ديسمبر 2026. لم تثبّته PromptQuorum ولم تختبره، وهذه الصفحة ليست نصيحة طبية.',
    metaDescription: 'Mirobody سجل صحي تستضيفه بنفسك مع خيار النماذج المحلية. يقول دليله إن القراءات والأنماط الجينية غير مشفّرة بعد أثناء التخزين.',
    twitterDescription: 'Mirobody سجل صحي تستضيفه بنفسك مع خيار النماذج المحلية. يقول دليله إن القراءات والأنماط الجينية غير مشفّرة بعد أثناء التخزين.',
    audience: 'من يريد سجلًا صحيًا شخصيًا أو عائليًا على جهازه ويستطيع التعامل مع Docker.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Mirobody',
    targetKeywords: [
      'مراجعة Mirobody',
      'Mirobody استضافة ذاتية',
      'Mirobody نماذج محلية',
      'سجل صحي بالذكاء الاصطناعي المحلي',
    ],
    current_models_mentioned: [
      'MiniCPM5',
      'Qwen',
      'GLM-OCR',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**يمكن تشغيل Mirobody بالكامل على جهازك بنماذج محلية، لكن البدء السريع الافتراضي يرسل المستندات والأسئلة إلى نموذج سحابي تختاره.** **إجاباته ليست نصيحة طبية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل تبقى البيانات الصحية محلية في Mirobody؟',
        answer: 'يعمل التطبيق والسجلات على جهازك. مع مفتاح API سحابي تُرسل المستندات والأسئلة التي يجب أن يقرأها النموذج إلى ذلك المزوّد؛ ومع النماذج المحلية تبقى لديك.',
        bullets: [
          'الخيار المحلي لا يحتاج مفتاح API لأي نموذج.',
          'يقول المشروع إن Mirobody لا يرسل بيانات استخدام.',
          'ربط حساب Garmin أو Oura أو Whoop يتبادل البيانات مع ذلك المزوّد.',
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
        label: 'قبل تثبيت Mirobody',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Mirobody؟',
        anchor: 'what-is-mirobody',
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
            text: 'Mirobody سجل صحي تستضيفه بنفسك يحوّل التقارير وبيانات الأجهزة إلى تاريخ واحد قابل للبحث.',
          },
          {
            type: 'plain-terms',
            text: 'تشغّله على حاسوبك وتضيف تقاريرك وتسأل، ويشير كل رقم إلى الملف الذي جاء منه.',
          },
        ],
        items: [
          'الغرض: سجل واحد من تقارير المختبر والأجهزة والصور والملفات الجينية.',
          'الخيار المحلي: Docker مع llama.cpp ونموذجين، و16 GB من الذاكرة للحجم الصغير.',
          'الترخيص: Apache 2.0، مع منتج مستضاف منفصل اسمه Theta.',
          'ليس جهازًا طبيًا: يقول المشروع إنه لا يشخّص ولا يصف علاجًا.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Mirobody',
        content: '**قرّر أي إعداد تريد قبل رفع سجلات حقيقية.**',
        items: [
          'ما لا يتصدر العرض: وفق [دليل الاستضافة الذاتية](https://docs.mirobody.ai/en/self-host) يشمل التشفير أثناء التخزين المحادثات والملفات المرفوعة ونص الأدوية والملف الشخصي، ولا يشمل بعد القراءات ولا الأنماط الجينية.',
          'قيد معروف: قد تستغرق الإجابة دقائق على CPU، ويتطلب Windows بيئة WSL 2.',
          'انتبه: حسابات العرض التجريبي تستخدم الرمز 111111. تطلب [سياسة الأمان](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md) حذفها وتفعيل وضع الإنتاج قبل أن يصل إلى الخادم أي شخص آخر.',
          'البدائل: انظر المقارنة أدناه.',
          'ما تضيفه هذه الصفحة: أحجام العتاد وتدفق البيانات والقيود في مكان واحد.',
        ],
        note: 'قُرئت المصادر في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق Mirobody ولم تختبره.',
      },
      overview: {
        id: 'what-is-mirobody',
        title: 'ما هو Mirobody؟',
        content: [
          '**Mirobody محرك بيانات صحية بتطبيق ويب وسطر أوامر وخادم MCP.** يربط أسماء الفحوص ووحداتها بأنظمة ترميز عامة (LOINC وUCUM وICPC-3) قبل أن يستعلم عنها الوكيل.',
          'تقدّم الشركة المطوّرة Theta Health أيضًا تطبيق Theta المستضاف على المحرك نفسه مع نظام مؤشرات خاص. تتناول هذه المراجعة النسخة المفتوحة المصدر.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**تُثبَّت Mirobody من المستودع أو صورة Docker، ولا يوجد مثبّت لسطح المكتب.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول',
        ],
        rows: [
          {
            'الخيار': 'Mac',
            'طريقة الحصول': 'استنساخ المستودع ثم `./deploy.sh` مع Docker؛ وعلى Apple Silicon يعمل llama.cpp على الجهاز نفسه',
          },
          {
            'الخيار': 'Windows',
            'طريقة الحصول': 'الأوامر نفسها داخل طرفية WSL 2',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول': 'Docker أو `scripts/install_native.sh` على Debian 13 أو Ubuntu 24.04/26.04',
          },
          {
            'الخيار': 'الموقع الرسمي',
            'طريقة الحصول': '[mirobody.ai](https://mirobody.ai)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول': '[github.com/thetahealth/mirobody](https://github.com/thetahealth/mirobody) (Apache 2.0)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول': '[thetahealth.ai](https://thetahealth.ai/protocol-privacy.html)',
          },
          {
            'الخيار': 'الإصدار',
            'طريقة الحصول': '1.6.6 (17 ديسمبر 2026)',
          },
        ],
        note: 'يلزم طرفية وDocker. كما يحيل الموقع إلى تطبيق Theta المستضاف، وهو طريقة استخدام مختلفة.',
      },
      features: {
        id: 'key-features',
        title: 'الميزات الواردة في المصادر',
        content: [
          '**الميزات التالية وصف من المشروع، ولم نختبرها.**',
        ],
        items: [
          'يستورد ملفات PDF وصور الهاتف والجداول وتصدير Apple Health.',
          'يربط كل قراءة بالملف الذي جاءت منه.',
          'مشاركة عائلية يقرر فيها كل فرد من يستطيع العرض أو التعديل.',
          'يتصل بـ Claude Code وCodex وCursor عبر MCP.',
          'يقرأ ملفات 23andMe وAncestryDNA وWeGene وVCF الجينية.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: [
          '**مع النماذج المحلية، يقول المشروع إن المستندات والأسئلة تبقى على الجهاز وتُنزَّل أوزان النماذج مرة واحدة من Hugging Face.** ويتطلب الإعداد صور حاويات من Docker Hub أو من مرآة.',
          'إذا أدخلت مفتاحًا سحابيًا، يستلم ذلك المزوّد ما يجب أن يقرأه نموذجه وفق شروطه. في الإعداد المحلي الحجم الصغير هو الافتراضي: نحو 4.1 GB من النماذج، مع حجمين أكبر بنحو 10.6 GB و31 GB لذاكرة أكثر أو GPU أقوى.',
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
            'التطبيق': '[OpenScribe](/ar/power-local-llm/openscribe-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'يسجّل زيارات المرضى ويصوغ الملاحظات السريرية، وليس سجلًا شخصيًا.',
          },
          {
            'التطبيق': '[Pajdo](/ar/power-local-llm/pajdo-review)',
            'المنصات': 'iPhone, iPad, Apple Watch',
            'السعر / الترخيص': 'Freemium / مغلق المصدر',
            'الفرق الأساسي': 'رفيق لبيانات النوم والقلب من Apple Health على أجهزة Apple.',
          },
        ],
        note: 'تخدم هذه التطبيقات مهامًا صحية مختلفة ولم تُختبر في مقارنة مباشرة.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل بلا GPU؟',
            a: 'يقول المشروع إن الحجم المحلي الصغير يعمل بذاكرة 16 GB دون GPU، وإن الإجابات على CPU قد تستغرق دقائق.',
          },
          {
            q: 'هل Mirobody جهاز طبي؟',
            a: 'يقول المشروع إنه لا يشخّص ولا يصف علاجًا. ناقش النتائج مع مختص صحي.',
          },
          {
            q: 'هل يستطيع وكيلي استخدامه؟',
            a: 'نعم. يوفر التطبيق العامل رابط MCP، ويعمل محلّل الرموز دون اتصال كخادم MCP بلا نموذج ولا مفتاح.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Mirobody خيار مفتوح المصدر ونشط للاحتفاظ بالسجلات الصحية على عتادك إذا كنت تشغّل Docker وتراجع الإعدادات. اختر الملف المحلي إن كان يجب ألا تغادر المستندات جهازك، واحمِ القرص لأن ليس كل ما هو مخزّن مشفّرًا. لم نختبر دقته.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[Mirobody](https://mirobody.ai) — الموقع الرسمي',
          '[GitHub](https://github.com/thetahealth/mirobody) — ملف README والترخيص وسجل الإيداعات',
          '[Releases](https://github.com/thetahealth/mirobody/releases) — الإصدارات وتواريخها',
          '[Self-host](https://docs.mirobody.ai/en/self-host) — دليل الاستضافة الذاتية وما يغادر الجهاز',
          '[Local models](https://github.com/thetahealth/mirobody/blob/main/docs/local-models.md) — إعداد النماذج المحلية ومتطلباتها',
          '[SECURITY.md](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md) — سياسة الأمان',
          '[Theta Health](https://thetahealth.ai/protocol-privacy.html) — سياسة الخصوصية',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[OpenScribe](/ar/power-local-llm/openscribe-review)',
          '[Pajdo](/ar/power-local-llm/pajdo-review)',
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
    theme: 'Local AI Agents & Tool Use',
    title: 'Mirobody 리뷰: 셀프 호스팅에서 암호화되지 않는 것',
    seoTitle: 'Mirobody: 직접 설치 시 암호화되지 않는 데이터',
    intro: 'Mirobody는 [Theta Health](https://thetahealth.ai)의 Apache 2.0 프로젝트로, 검사 결과와 웨어러블 데이터, 유전자 파일을 하나의 기록으로 모아 AI 에이전트가 질문에 답하게 합니다. 자신의 컴퓨터에서 Docker로 실행합니다. 1.6.6 버전은 2026년 12월 17일에 나왔고 코드는 2026년 12월 25일에 마지막으로 갱신되었습니다. PromptQuorum은 설치하거나 테스트하지 않았으며 이 페이지는 의학적 조언이 아닙니다.',
    metaDescription: 'Mirobody는 로컬 모델을 쓸 수 있는 셀프 호스팅 건강 기록 도구입니다. 공식 안내상 측정값과 유전자형은 아직 저장 시 암호화되지 않습니다. 사양과 한계를 정리합니다.',
    twitterDescription: 'Mirobody는 로컬 모델을 쓸 수 있는 셀프 호스팅 건강 기록 도구입니다. 공식 안내상 측정값과 유전자형은 아직 저장 시 암호화되지 않습니다. 사양과 한계를 정리합니다.',
    audience: '본인이나 가족의 건강 기록을 자신의 PC에서 관리하고 Docker를 다룰 수 있는 사용자.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Mirobody 리뷰',
    targetKeywords: [
      'Mirobody 리뷰',
      'Mirobody 셀프 호스팅',
      'Mirobody 로컬 모델',
      '로컬 AI 건강 기록',
    ],
    current_models_mentioned: [
      'MiniCPM5',
      'Qwen',
      'GLM-OCR',
    ],
    current_hardware_mentioned: [
      'Apple Silicon',
      'NVIDIA GPU',
    ],
    leadAnswerBlock: '**Mirobody는 로컬 모델로 내 컴퓨터에서만 실행할 수 있지만, 기본 빠른 시작은 문서와 질문을 선택한 클라우드 모델로 보냅니다.** **답변은 의학적 조언이 아닙니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Mirobody의 건강 데이터는 로컬에 남습니까?',
        answer: '앱과 기록은 내 컴퓨터에서 실행됩니다. 클라우드 API 키를 쓰면 모델이 읽어야 하는 문서와 질문이 해당 업체로 전송되고, 로컬 모델이면 남습니다.',
        bullets: [
          '로컬 구성에는 모델 API 키가 필요 없습니다.',
          '프로젝트는 사용 통계를 보내지 않는다고 밝힙니다.',
          'Garmin, Oura, Whoop 계정을 연결하면 해당 업체와 데이터를 주고받습니다.',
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
        label: 'Mirobody 설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Mirobody란?',
        anchor: 'what-is-mirobody',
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
            text: 'Mirobody는 검사 보고서와 기기 데이터를 검색 가능한 하나의 이력으로 만드는 셀프 호스팅 건강 기록입니다.',
          },
          {
            type: 'plain-terms',
            text: '내 컴퓨터에서 실행해 보고서를 올리고 질문하면, 각 수치의 출처 파일을 보여 줍니다.',
          },
        ],
        items: [
          '목적: 검사 결과, 웨어러블, 사진, 유전자 파일을 하나의 기록으로 정리.',
          '로컬 구성: Docker와 llama.cpp로 두 모델 실행, 작은 크기는 메모리 16 GB.',
          '라이선스: Apache 2.0이며 별도의 호스팅 제품 Theta가 있습니다.',
          '의료기기가 아닙니다. 프로젝트는 진단이나 처방을 하지 않는다고 밝힙니다.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Mirobody 설치 전 확인',
        content: '**실제 기록을 올리기 전에 어떤 구성을 쓸지 정하십시오.**',
        items: [
          '눈에 띄지 않는 점: [셀프 호스팅 안내](https://docs.mirobody.ai/en/self-host)에 따르면 저장 시 암호화는 대화, 업로드 파일, 복약 텍스트, 프로필에 적용되며 측정값과 유전자형에는 아직 적용되지 않습니다.',
          '알려진 한계: CPU에서는 답변에 몇 분이 걸릴 수 있고 Windows에는 WSL 2가 필요합니다.',
          '주의: 데모 계정의 코드는 111111입니다. [보안 정책](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md)은 다른 사람이 접속하기 전에 삭제하고 운영 모드를 켜라고 안내합니다.',
          '대안: 아래 비교를 참고하십시오.',
          '이 페이지가 더하는 것: 하드웨어 크기, 데이터 흐름, 한계를 한곳에 정리.',
        ],
        note: '2026년 12월 25일에 확인했으며, PromptQuorum은 Mirobody을(를) 설치하거나 테스트하지 않았습니다.',
      },
      overview: {
        id: 'what-is-mirobody',
        title: 'Mirobody란?',
        content: [
          '**Mirobody는 웹 앱, 명령줄, MCP 서버를 갖춘 건강 데이터 엔진입니다.** 검사 이름과 단위를 공개 코드 체계(LOINC, UCUM, ICPC-3)에 연결한 뒤 에이전트가 조회합니다.',
          '개발사 Theta Health는 같은 엔진에 자체 지표 체계를 더한 호스팅 앱 Theta도 제공합니다. 이 리뷰는 오픈소스판을 다룹니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Mirobody는 저장소나 Docker 이미지로 설치하며 데스크톱 설치 파일은 없습니다.**',
        ],
        columns: [
          '항목',
          '받는 방법',
        ],
        rows: [
          {
            '항목': 'Mac',
            '받는 방법': 'git clone 후 `./deploy.sh`(Docker 필요), Apple Silicon에서는 llama.cpp를 Mac에서 직접 실행',
          },
          {
            '항목': 'Windows',
            '받는 방법': 'WSL 2 터미널에서 같은 명령',
          },
          {
            '항목': 'Linux',
            '받는 방법': 'Docker 또는 Debian 13, Ubuntu 24.04/26.04의 `scripts/install_native.sh`',
          },
          {
            '항목': '공식 웹사이트',
            '받는 방법': '[mirobody.ai](https://mirobody.ai)',
          },
          {
            '항목': '소스 코드',
            '받는 방법': '[github.com/thetahealth/mirobody](https://github.com/thetahealth/mirobody) (Apache 2.0)',
          },
          {
            '항목': '개인정보 처리방침',
            '받는 방법': '[thetahealth.ai](https://thetahealth.ai/protocol-privacy.html)',
          },
          {
            '항목': '버전',
            '받는 방법': '1.6.6 (2026년 12월 17일)',
          },
        ],
        note: '터미널과 Docker가 필요합니다. 웹사이트는 호스팅 앱 Theta도 안내하지만 이는 다른 이용 방식입니다.',
      },
      features: {
        id: 'key-features',
        title: '공식 자료에 나온 기능',
        content: [
          '**아래 기능은 프로젝트의 설명이며 저희는 테스트하지 않았습니다.**',
        ],
        items: [
          'PDF, 휴대폰 사진, 스프레드시트, Apple 건강 내보내기를 가져옵니다.',
          '각 수치를 출처 파일과 연결합니다.',
          '가족 공유에서 누가 보거나 수정할지 각자가 정합니다.',
          'MCP로 Claude Code, Codex, Cursor에 연결합니다.',
          '23andMe, AncestryDNA, WeGene, VCF 유전자 파일을 읽습니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**로컬 모델을 쓰면 문서와 질문이 컴퓨터에 남고 모델 가중치는 Hugging Face에서 한 번 내려받는다고 프로젝트는 설명합니다.** 설치에는 Docker Hub나 미러의 컨테이너 이미지가 필요합니다.',
          '클라우드 키를 넣으면 해당 업체가 모델이 읽어야 하는 내용을 자체 약관에 따라 받습니다. 로컬 구성의 기본은 작은 크기로 모델 다운로드가 약 4.1 GB이며, 메모리나 GPU가 넉넉하면 약 10.6 GB와 31 GB 크기를 쓸 수 있습니다.',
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
            '앱': '[OpenScribe](/ko/power-local-llm/openscribe-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '주요 차이': '진료 대화를 녹음해 임상 기록을 작성하는 도구로 개인 기록은 아닙니다.',
          },
          {
            '앱': '[Pajdo](/ko/power-local-llm/pajdo-review)',
            '플랫폼': 'iPhone, iPad, Apple Watch',
            '가격 / 라이선스': '부분 유료 / 비공개',
            '주요 차이': 'Apple 기기에서 Apple 건강의 수면·심장 데이터를 다루는 동반 앱입니다.',
          },
        ],
        note: '건강 관련 용도가 서로 다르며 상호 비교 테스트는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'GPU 없이 실행됩니까?',
            a: '프로젝트에 따르면 작은 로컬 크기는 메모리 16 GB, GPU 없이 동작하지만 CPU에서는 답변에 몇 분이 걸릴 수 있습니다.',
          },
          {
            q: 'Mirobody는 의료기기입니까?',
            a: '진단과 처방을 하지 않는다고 밝힙니다. 결과는 의료 전문가와 상의하십시오.',
          },
          {
            q: '내 에이전트가 사용할 수 있습니까?',
            a: '예. 실행 중인 앱이 MCP 링크를 주며, 오프라인 코드 해석기는 모델과 키 없이 MCP 서버로도 동작합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '총평',
        content: 'Docker를 다루고 설정을 점검할 수 있다면 Mirobody는 건강 기록을 자신의 하드웨어에 두는 활발한 오픈소스 선택지입니다. 문서가 밖으로 나가면 안 된다면 로컬 프로필을 쓰고, 저장 데이터가 모두 암호화되는 것은 아니므로 디스크도 보호하십시오. 정확도는 테스트하지 않았습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[Mirobody](https://mirobody.ai) — 공식 웹사이트',
          '[GitHub](https://github.com/thetahealth/mirobody) — README, 라이선스, 커밋 기록',
          '[Releases](https://github.com/thetahealth/mirobody/releases) — 릴리스, 버전, 날짜',
          '[Self-host](https://docs.mirobody.ai/en/self-host) — 셀프 호스팅 안내(외부로 나가는 데이터 포함)',
          '[Local models](https://github.com/thetahealth/mirobody/blob/main/docs/local-models.md) — 로컬 모델 설정과 요구 사양',
          '[SECURITY.md](https://github.com/thetahealth/mirobody/blob/main/SECURITY.md) — 보안 정책',
          '[Theta Health](https://thetahealth.ai/protocol-privacy.html) — 개인정보 처리방침',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[OpenScribe](/ko/power-local-llm/openscribe-review)',
          '[Pajdo](/ko/power-local-llm/pajdo-review)',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
