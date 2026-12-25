// LTX Desktop Review
// Slug: ltx-desktop-review
// Companion to: comfyui-review, stableswarmui-review
// Sources read 2026-12-25 (no hands-on testing): repository, docs, licence, ltx.io, privacy policy.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Image & Video Generation',
    originalSource: 'https://ltx.io/ltx-desktop',
    nugget: {
      angle: 'check where your prompts are encoded',
      fact: 'Video generation needs text encoding configured: either the free LTX API, which the documentation recommends, or a separately downloaded local text encoder.',
      sourceUrl: 'https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md',
      readDate: '2026-12-25',
    },
    title: 'LTX Desktop Review: Check Where Your Prompts Are Sent',
    seoTitle: 'LTX Desktop Review: Check Where Your Prompts Are Sent',
    intro: '[LTX Desktop](https://ltx.io/ltx-desktop) is an open-source video generation app from Lightricks, the company behind the LTX models. This review covers version 1.3.5 and is based on the repository, the documentation and the website, read on 25 December 2026; PromptQuorum has not installed or tested LTX Desktop.',
    metaDescription: 'LTX Desktop review: local video generation with LTX models. Which settings send prompts to the cloud, what hardware it needs and the licence limits.',
    twitterDescription: 'LTX Desktop review: local video generation, the cloud options that send prompts out, and hardware needs.',
    audience: 'Video creators deciding whether their computer and privacy needs fit local video generation.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LTX Desktop review',
    targetKeywords: [
      'LTX Desktop review',
      'ltx desktop',
      'ltx desktop requirements',
      'ltx desktop mac',
      'ltx local video generation',
      'ltx desktop privacy',
    ],
    current_models_mentioned: [
      'LTX 2.5',
      'LTX 2.3',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**LTX Desktop generates video with LTX models on your own NVIDIA GPU or Apple Silicon Mac.** **Prompts stay on the machine only if you pick the local text encoder and no cloud features.**',
    quickAnswerTop: {
      en: {
        question: 'Does LTX Desktop send my prompts to the cloud?',
        answer: 'It can. Text encoding has to be set up either through the free LTX API or with a local encoder you download. The API route sends data to LTX.',
        bullets: [
          'Video generation itself runs locally.',
          'Gemini and fal features are optional.',
          'Anonymous analytics is on by default.',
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
        label: 'Before You Install LTX Desktop',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is LTX Desktop?',
        anchor: 'what-is-ltx-desktop',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Requirements',
        anchor: 'requirements',
      },
      {
        label: 'Features in the Sources',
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
            text: 'LTX Desktop is a free desktop app that creates and edits video from text, images or audio with LTX models.',
          },
          {
            type: 'plain-terms',
            text: 'You install it, download the models, type what you want to see, and your own graphics chip renders the clip.',
          },
        ],
        items: [
          'Maintenance: version 1.3.5 was released on 24 December 2026, so no stale-project warning applies.',
          'Status: the project calls it beta.',
          'Licence: the app is Apache 2.0; model weights have their own terms.',
          'Maker: Lightricks Ltd., Jerusalem.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install LTX Desktop',
        content: '**Set the privacy options and check your hardware before downloading models.**',
        items: [
          '**Text encoding.** The [setup guide](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md) offers the free LTX API, which it recommends, or a local text encoder. Choose the local one to keep prompts on your machine.',
          '**Cloud features.** The [privacy notes](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md) say prompts and media are sent to the service when you use an API-backed feature.',
          '**Analytics.** Anonymous usage data is collected by default; the [telemetry page](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md) explains how to turn it off.',
          '**Model licence.** The [LTX-2 licence](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) requires a paid licence from organisations with annual revenue of 10 million US dollars or more, and restricts use in competing products.',
          '**Alternatives.** For node-based workflows and other models, see the table below.',
        ],
        note: 'Read on 25 December 2026; PromptQuorum has not run LTX Desktop. This is not legal advice.',
      },
      overview: {
        id: 'what-is-ltx-desktop',
        title: 'What Is LTX Desktop?',
        content: [
          '**LTX Desktop offers text, image and audio to video, plus retake, extend and video-to-video tools.** Jobs run through a queue and results land in an asset library.',
          'An assistant can queue jobs for you with either the Gemini API or a local Qwen model, and a remote mode lets a phone on the same network use the app.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Installers are on GitHub for Windows, macOS and Linux.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Download',
            Details: '[Latest release](https://github.com/Lightricks/LTX-Desktop/releases)',
          },
          {
            Option: 'Price',
            Details: 'App free; LTX API video generation is paid',
          },
          {
            Option: 'Model access',
            Details: 'Hugging Face sign-in for the gated 2.5 weights',
          },
          {
            Option: 'Website',
            Details: '[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)',
          },
          {
            Option: 'Source code',
            Details: '[GitHub repository](https://github.com/Lightricks/LTX-Desktop)',
          },
          {
            Option: 'Privacy policy',
            Details: '[LTX privacy policy](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)',
          },
        ],
        note: 'Packaged installs check GitHub for updates automatically; this can be turned off.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requirements',
        content: [
          '**Local generation needs a strong GPU or a large-memory Mac, and at least 100 GB of free disk.**',
        ],
        columns: [
          'Item',
          'What the sources say',
        ],
        rows: [
          {
            Item: 'Windows',
            'What the sources say': 'NVIDIA GPU, 24 GB VRAM or more recommended, 64 GB RAM recommended',
          },
          {
            Item: 'Linux',
            'What the sources say': 'NVIDIA GPU, 24 GB VRAM or more recommended, 32 GB RAM',
          },
          {
            Item: 'Mac',
            'What the sources say': 'macOS 26, Apple Silicon; 32 GB advertised minimum, 48 GB for every job',
          },
          {
            Item: 'Disk',
            'What the sources say': '100 GB or more; up to 160 GB with add-ons',
          },
        ],
        note: 'Smaller cards can run some jobs in parts; the project does not recommend machines below its specs.',
      },
      features: {
        id: 'key-features',
        title: 'Features in the Sources',
        content: [
          '**Listed by the project; none has been tested.**',
        ],
        items: [
          '**Text, image and audio to video** with local models.',
          '**Retake and extend** for existing clips.',
          '**LoRA styles and video-to-video effects.**',
          '**Assistant** that queues jobs, with a local model option.',
          '**Remote access** from a browser on the local network.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Creators** with a high-end NVIDIA card who want video without a fee per render.',
          '**Mac users** with 32 GB of memory or more on macOS 26.',
          '**Not for** laptops with small graphics memory or for Intel Macs.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'What We Could Not Verify',
        items: [
          '**Speed and video quality.**',
          '**What leaves the computer in practice.** We did not monitor network traffic.',
          '**Security of remote access.** The [design documentation](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md) shows plain HTTP on the local network; use it only on a network you trust.',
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
            App: '[ComfyUI](/power-local-llm/comfyui-review)',
            Platforms: 'Mac, Windows, Linux',
            'Price / license': 'Free / GPL-3.0',
            'Key difference': 'Node-based workflows for many image and video models',
          },
          {
            App: '[SwarmUI](/power-local-llm/stableswarmui-review)',
            Platforms: 'Windows, Linux',
            'Price / license': 'Free / MIT',
            'Key difference': 'Web interface over ComfyUI with simpler controls',
          },
        ],
        note: 'Compare current terms on each project’s page; none was tested against LTX Desktop.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is LTX Desktop free?',
            a: 'The app is free and open source. Video generation through the LTX API is paid, and large organisations need a paid model licence.',
          },
          {
            q: 'Does it run on a Mac?',
            a: 'Local generation needs Apple Silicon and macOS 26. Macs with less memory and Intel Macs are limited to cloud features or cannot generate locally.',
          },
          {
            q: 'Is an API key required?',
            a: 'No. The documentation says an LTX API key is optional; without it, download the local text encoder.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LTX Desktop is worth a look if you have the hardware and want video generation in one app without setting up node graphs. Choose the local text encoder, switch off analytics if you prefer, and read the model licence before commercial work. With a small GPU, look at other options first.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[LTX Desktop repository](https://github.com/Lightricks/LTX-Desktop): README, setup, privacy and telemetry documents, read 25 December 2026.',
          '[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) and [releases](https://github.com/Lightricks/LTX-Desktop/releases), read 25 December 2026.',
          '[Product page](https://ltx.io/ltx-desktop) and [privacy policy](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf), read 25 December 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[ComfyUI Review](/power-local-llm/comfyui-review)',
          '[SwarmUI Review](/power-local-llm/stableswarmui-review)',
          '[Local LLM Software Directory](/directory)',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'LTX Desktop Review: Check Where Your Prompts Are Sent',
      description: 'LTX Desktop review: local video generation with LTX models. Which settings send prompts to the cloud, what hardware it needs and the licence limits.',
      url: 'https://www.promptquorum.com/power-local-llm/ltx-desktop-review',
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
        audienceType: 'Video creators evaluating local video generation',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'LTX Desktop',
        },
        {
          '@type': 'Thing',
          name: 'Local video generation',
        },
        {
          '@type': 'Thing',
          name: 'Lightricks',
        },
        {
          '@type': 'Thing',
          name: 'LTX models',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/ltx-desktop-review',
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
          name: 'LTX Desktop Review',
          item: 'https://www.promptquorum.com/power-local-llm/ltx-desktop-review',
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
    theme: 'Image & Video Generation',
    title: 'LTX Desktop Review: Prüfen, wohin Ihre Prompts gehen',
    seoTitle: 'LTX Desktop Review: Wohin gehen Ihre Prompts wirklich?',
    intro: '[LTX Desktop](https://ltx.io/ltx-desktop) ist eine quelloffene App zur Videoerzeugung von Lightricks, dem Unternehmen hinter den LTX-Modellen. Diese Übersicht behandelt Version 1.3.5 und stützt sich auf Repository, Dokumentation und Website, gelesen am 25. Dezember 2026; PromptQuorum hat LTX Desktop weder installiert noch getestet.',
    metaDescription: 'LTX Desktop Review: lokale Videoerzeugung mit LTX-Modellen. Welche Einstellungen Prompts in die Cloud senden, nötige Hardware und Lizenzgrenzen.',
    twitterDescription: 'LTX Desktop Review: lokale Videoerzeugung, Cloud-Optionen für Prompts und Hardwarebedarf.',
    audience: 'Videoschaffende, die prüfen, ob Rechner und Datenschutzbedarf zur lokalen Videoerzeugung passen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LTX Desktop Review',
    targetKeywords: [
      'LTX Desktop Review',
      'ltx desktop',
      'ltx desktop anforderungen',
      'ltx desktop mac',
      'ltx video lokal erzeugen',
      'ltx desktop datenschutz',
    ],
    current_models_mentioned: [
      'LTX 2.5',
      'LTX 2.3',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**LTX Desktop erzeugt Videos mit LTX-Modellen auf Ihrer eigenen NVIDIA-GPU oder einem Mac mit Apple Silicon.** **Prompts bleiben nur auf dem Rechner, wenn Sie den lokalen Text-Encoder wählen und keine Cloud-Funktionen nutzen.**',
    quickAnswerTop: {
      de: {
        question: 'Sendet LTX Desktop meine Prompts in die Cloud?',
        answer: 'Das kann passieren. Die Textkodierung wird entweder über die kostenlose LTX-API oder über einen herunterzuladenden lokalen Encoder eingerichtet. Der API-Weg sendet Daten an LTX.',
        bullets: [
          'Die Videoerzeugung selbst läuft lokal.',
          'Gemini- und fal-Funktionen sind optional.',
          'Anonyme Analysedaten sind standardmäßig an.',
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
        label: 'Bevor Sie LTX Desktop installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist LTX Desktop?',
        anchor: 'what-is-ltx-desktop',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Anforderungen',
        anchor: 'requirements',
      },
      {
        label: 'Funktionen laut Quellen',
        anchor: 'key-features',
      },
      {
        label: 'Für wen es passt',
        anchor: 'who-should-use',
      },
      {
        label: 'Was wir nicht prüfen konnten',
        anchor: 'who-should-not-use',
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
            text: 'LTX Desktop ist eine kostenlose Desktop-App, die mit LTX-Modellen Videos aus Text, Bildern oder Audio erstellt und bearbeitet.',
          },
          {
            type: 'plain-terms',
            text: 'Sie installieren sie, laden die Modelle, beschreiben die Szene, und Ihr eigener Grafikchip rechnet den Clip.',
          },
        ],
        items: [
          'Pflege: Version 1.3.5 erschien am 24. Dezember 2026; eine Veraltet-Warnung gilt nicht.',
          'Status: Das Projekt nennt sie Beta.',
          'Lizenz: Die App steht unter Apache 2.0; für die Modellgewichte gelten eigene Bedingungen.',
          'Hersteller: Lightricks Ltd., Jerusalem.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie LTX Desktop installieren',
        content: '**Stellen Sie den Datenschutz ein und prüfen Sie die Hardware, bevor Sie Modelle laden.**',
        items: [
          '**Textkodierung.** Die [Einrichtungsanleitung](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md) bietet die kostenlose LTX-API an, die sie empfiehlt, oder einen lokalen Encoder. Wählen Sie den lokalen, damit Prompts auf dem Rechner bleiben.',
          '**Cloud-Funktionen.** Laut [Datenschutzhinweisen](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md) werden Prompts und Medien an den Dienst gesendet, wenn Sie eine API-Funktion nutzen.',
          '**Analysedaten.** Anonyme Nutzungsdaten werden standardmäßig erhoben; die [Telemetrie-Seite](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md) erklärt das Abschalten.',
          '**Modelllizenz.** Die [LTX-2-Lizenz](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) verlangt von Organisationen mit mindestens 10 Millionen US-Dollar Jahresumsatz eine bezahlte Lizenz und beschränkt den Einsatz in konkurrierenden Produkten.',
          '**Alternativen.** Für Knoten-Workflows und andere Modelle siehe die Tabelle unten.',
        ],
        note: 'Gelesen am 25. Dezember 2026; PromptQuorum hat LTX Desktop nicht ausgeführt. Keine Rechtsberatung.',
      },
      overview: {
        id: 'what-is-ltx-desktop',
        title: 'Was ist LTX Desktop?',
        content: [
          '**LTX Desktop bietet Text, Bild und Audio zu Video sowie Retake, Verlängern und Video-zu-Video-Werkzeuge.** Aufträge laufen in einer Warteschlange, Ergebnisse landen in einer Mediathek.',
          'Ein Assistent kann Aufträge mit der Gemini-API oder einem lokalen Qwen-Modell einreihen; im Remote-Modus nutzt ein Smartphone im selben Netz die App.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Installationsdateien für Windows, macOS und Linux liegen auf GitHub.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Download',
            Details: '[Neuestes Release](https://github.com/Lightricks/LTX-Desktop/releases)',
          },
          {
            Option: 'Preis',
            Details: 'App kostenlos; Videoerzeugung über die LTX-API kostet Geld',
          },
          {
            Option: 'Modellzugang',
            Details: 'Hugging-Face-Anmeldung für die geschützten 2.5-Gewichte',
          },
          {
            Option: 'Website',
            Details: '[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)',
          },
          {
            Option: 'Quellcode',
            Details: '[GitHub-Repository](https://github.com/Lightricks/LTX-Desktop)',
          },
          {
            Option: 'Datenschutz',
            Details: '[LTX-Datenschutzerklärung](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)',
          },
        ],
        note: 'Installierte Versionen suchen automatisch auf GitHub nach Updates; das lässt sich abschalten.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Anforderungen',
        content: [
          '**Lokale Erzeugung braucht eine starke GPU oder einen Mac mit viel Speicher und mindestens 100 GB freien Platz.**',
        ],
        columns: [
          'Punkt',
          'Laut Quellen',
        ],
        rows: [
          {
            Punkt: 'Windows',
            'Laut Quellen': 'NVIDIA-GPU, empfohlen ab 24 GB VRAM und 64 GB RAM',
          },
          {
            Punkt: 'Linux',
            'Laut Quellen': 'NVIDIA-GPU, empfohlen ab 24 GB VRAM, 32 GB RAM',
          },
          {
            Punkt: 'Mac',
            'Laut Quellen': 'macOS 26, Apple Silicon; ab 32 GB beworben, 48 GB für alle Aufgaben',
          },
          {
            Punkt: 'Speicherplatz',
            'Laut Quellen': '100 GB oder mehr; mit Zusätzen bis 160 GB',
          },
        ],
        note: 'Kleinere Karten schaffen manche Aufgaben in Teilen; unterhalb seiner Vorgaben empfiehlt das Projekt keine Rechner.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: [
          '**Vom Projekt genannt; nichts davon wurde getestet.**',
        ],
        items: [
          '**Text, Bild und Audio zu Video** mit lokalen Modellen.',
          '**Retake und Verlängern** für vorhandene Clips.',
          '**LoRA-Stile und Video-zu-Video-Effekte.**',
          '**Assistent**, der Aufträge einreiht, auch mit lokalem Modell.',
          '**Fernzugriff** per Browser im lokalen Netz.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es passt',
        items: [
          '**Kreative** mit starker NVIDIA-Karte, die ohne Gebühr je Rendering arbeiten wollen.',
          '**Mac-Nutzer** ab 32 GB Speicher unter macOS 26.',
          '**Nicht geeignet** für Laptops mit wenig Grafikspeicher und für Intel-Macs.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Was wir nicht prüfen konnten',
        items: [
          '**Geschwindigkeit und Bildqualität.**',
          '**Was den Rechner tatsächlich verlässt.** Den Netzverkehr haben wir nicht überwacht.',
          '**Sicherheit des Fernzugriffs.** Die [Entwurfsdokumentation](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md) zeigt unverschlüsseltes HTTP im lokalen Netz; nutzen Sie ihn nur in vertrauenswürdigen Netzen.',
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
          'Hauptunterschied',
        ],
        rows: [
          {
            App: '[ComfyUI](/power-local-llm/comfyui-review)',
            Plattformen: 'Mac, Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / GPL-3.0',
            Hauptunterschied: 'Knotenbasierte Workflows für viele Bild- und Videomodelle',
          },
          {
            App: '[SwarmUI](/power-local-llm/stableswarmui-review)',
            Plattformen: 'Windows, Linux',
            'Preis / Lizenz': 'Kostenlos / MIT',
            Hauptunterschied: 'Weboberfläche über ComfyUI mit einfacheren Reglern',
          },
        ],
        note: 'Vergleichen Sie die Bedingungen auf den Projektseiten; keines wurde gegen LTX Desktop getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist LTX Desktop kostenlos?',
            a: 'Die App ist kostenlos und quelloffen. Videoerzeugung über die LTX-API kostet Geld, und große Organisationen brauchen eine bezahlte Modelllizenz.',
          },
          {
            q: 'Läuft es auf dem Mac?',
            a: 'Lokale Erzeugung braucht Apple Silicon und macOS 26. Macs mit wenig Speicher und Intel-Macs sind auf Cloud-Funktionen beschränkt oder können nicht lokal erzeugen.',
          },
          {
            q: 'Ist ein API-Schlüssel nötig?',
            a: 'Nein. Laut Dokumentation ist der LTX-Schlüssel optional; ohne ihn laden Sie den lokalen Text-Encoder.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'LTX Desktop lohnt einen Blick, wenn die Hardware passt und Sie Videoerzeugung in einer App ohne Knotengraphen wollen. Wählen Sie den lokalen Text-Encoder, schalten Sie bei Bedarf die Analysedaten ab und lesen Sie vor kommerzieller Arbeit die Modelllizenz. Mit kleiner GPU prüfen Sie besser zuerst andere Wege.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[LTX-Desktop-Repository](https://github.com/Lightricks/LTX-Desktop): README, Einrichtung, Datenschutz und Telemetrie, gelesen am 25. Dezember 2026.',
          '[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) und [Releases](https://github.com/Lightricks/LTX-Desktop/releases), gelesen am 25. Dezember 2026.',
          '[Produktseite](https://ltx.io/ltx-desktop) und [Datenschutzerklärung](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf), gelesen am 25. Dezember 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[ComfyUI Review](/de/power-local-llm/comfyui-review)',
          '[SwarmUI Review](/de/power-local-llm/stableswarmui-review)',
          '[Verzeichnis lokaler LLM-Software](/de/directory)',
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
    theme: 'Image & Video Generation',
    title: 'LTX Desktop : vérifiez où partent vos prompts',
    seoTitle: 'Avis LTX Desktop : vérifiez où partent vos prompts',
    intro: '[LTX Desktop](https://ltx.io/ltx-desktop) est une application open source de génération vidéo de Lightricks, l’entreprise derrière les modèles LTX. Cette présentation porte sur la version 1.3.5 et s’appuie sur le dépôt, la documentation et le site, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé LTX Desktop.',
    metaDescription: 'Avis LTX Desktop : génération vidéo locale avec les modèles LTX. Quels réglages envoient vos prompts au cloud, matériel requis et limites de licence.',
    twitterDescription: 'LTX Desktop : génération vidéo locale, options cloud pour les prompts et matériel requis.',
    audience: 'Créateurs vidéo qui vérifient si leur machine et leurs exigences de confidentialité conviennent à la génération locale.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis LTX Desktop',
    targetKeywords: [
      'avis LTX Desktop',
      'ltx desktop',
      'ltx desktop configuration',
      'ltx desktop mac',
      'génération vidéo locale ltx',
      'ltx desktop confidentialité',
    ],
    current_models_mentioned: [
      'LTX 2.5',
      'LTX 2.3',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**LTX Desktop génère des vidéos avec les modèles LTX sur votre GPU NVIDIA ou un Mac Apple Silicon.** **Les prompts restent sur la machine seulement avec l’encodeur de texte local et sans fonctions cloud.**',
    quickAnswerTop: {
      fr: {
        question: 'LTX Desktop envoie-t-il mes prompts au cloud ?',
        answer: 'C’est possible. L’encodage du texte se configure soit via l’API LTX gratuite, soit avec un encodeur local à télécharger. La voie API envoie des données à LTX.',
        bullets: [
          'La génération vidéo tourne en local.',
          'Les fonctions Gemini et fal sont facultatives.',
          'L’analyse anonyme est activée par défaut.',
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
        label: 'Avant d’installer LTX Desktop',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que LTX Desktop ?',
        anchor: 'what-is-ltx-desktop',
      },
      {
        label: 'Téléchargement',
        anchor: 'get-it',
      },
      {
        label: 'Configuration requise',
        anchor: 'requirements',
      },
      {
        label: 'Fonctions selon les sources',
        anchor: 'key-features',
      },
      {
        label: 'À qui il convient',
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
            text: 'LTX Desktop est une application gratuite qui crée et modifie des vidéos à partir de texte, d’images ou d’audio avec les modèles LTX.',
          },
          {
            type: 'plain-terms',
            text: 'Vous l’installez, téléchargez les modèles, décrivez la scène, et votre puce graphique calcule le clip.',
          },
        ],
        items: [
          'Maintenance : la version 1.3.5 date du 24 décembre 2026 ; aucun avertissement d’inactivité.',
          'Statut : le projet la dit en bêta.',
          'Licence : application sous Apache 2.0 ; les poids ont leurs propres conditions.',
          'Éditeur : Lightricks Ltd., Jérusalem.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer LTX Desktop',
        content: '**Réglez la confidentialité et vérifiez le matériel avant de télécharger les modèles.**',
        items: [
          '**Encodage du texte.** Le [guide d’installation](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md) propose l’API LTX gratuite, qu’il recommande, ou un encodeur local. Choisissez le local pour garder les prompts sur la machine.',
          '**Fonctions cloud.** Les [notes de confidentialité](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md) indiquent que prompts et médias sont envoyés au service pour toute fonction par API.',
          '**Analyse.** Des données d’usage anonymes sont collectées par défaut ; la [page télémétrie](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md) explique la désactivation.',
          '**Licence du modèle.** La [licence LTX-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) impose une licence payante aux organisations d’au moins 10 millions de dollars US de revenu annuel et limite l’usage dans des produits concurrents.',
          '**Alternatives.** Pour des flux en nœuds et d’autres modèles, voir le tableau.',
        ],
        note: 'Consulté le 25 décembre 2026 ; PromptQuorum n’a pas exécuté LTX Desktop. Ceci n’est pas un conseil juridique.',
      },
      overview: {
        id: 'what-is-ltx-desktop',
        title: 'Qu’est-ce que LTX Desktop ?',
        content: [
          '**LTX Desktop propose texte, image et audio vers vidéo, plus retake, extension et outils vidéo vers vidéo.** Les tâches passent par une file et les résultats vont dans une bibliothèque.',
          'Un assistant peut planifier les tâches avec l’API Gemini ou un modèle Qwen local, et un mode distant permet à un téléphone du même réseau d’utiliser l’application.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement',
        content: [
          '**Les installateurs Windows, macOS et Linux sont sur GitHub.**',
        ],
        columns: [
          'Option',
          'Détails',
        ],
        rows: [
          {
            Option: 'Téléchargement',
            Détails: '[Dernière version](https://github.com/Lightricks/LTX-Desktop/releases)',
          },
          {
            Option: 'Prix',
            Détails: 'Application gratuite ; génération via l’API LTX payante',
          },
          {
            Option: 'Accès aux modèles',
            Détails: 'Connexion Hugging Face pour les poids 2.5 à accès restreint',
          },
          {
            Option: 'Site',
            Détails: '[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)',
          },
          {
            Option: 'Code source',
            Détails: '[Dépôt GitHub](https://github.com/Lightricks/LTX-Desktop)',
          },
          {
            Option: 'Confidentialité',
            Détails: '[Politique de confidentialité LTX](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)',
          },
        ],
        note: 'Les versions installées cherchent les mises à jour sur GitHub ; c’est désactivable.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Configuration requise',
        content: [
          '**La génération locale exige un GPU puissant ou un Mac bien doté en mémoire, et au moins 100 Go libres.**',
        ],
        columns: [
          'Élément',
          'Selon les sources',
        ],
        rows: [
          {
            'Élément': 'Windows',
            'Selon les sources': 'GPU NVIDIA, 24 Go de VRAM ou plus recommandés, 64 Go de RAM',
          },
          {
            'Élément': 'Linux',
            'Selon les sources': 'GPU NVIDIA, 24 Go de VRAM ou plus recommandés, 32 Go de RAM',
          },
          {
            'Élément': 'Mac',
            'Selon les sources': 'macOS 26, Apple Silicon ; 32 Go annoncés, 48 Go pour tout faire',
          },
          {
            'Élément': 'Disque',
            'Selon les sources': '100 Go ou plus ; jusqu’à 160 Go avec les extensions',
          },
        ],
        note: 'De petites cartes traitent certaines tâches en plusieurs parties ; le projet déconseille les machines sous ses exigences.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions selon les sources',
        content: [
          '**Annoncé par le projet ; rien n’a été testé.**',
        ],
        items: [
          '**Texte, image et audio vers vidéo** avec des modèles locaux.',
          '**Retake et extension** de clips existants.',
          '**Styles LoRA et effets vidéo vers vidéo.**',
          '**Assistant** qui planifie les tâches, avec option locale.',
          '**Accès à distance** par navigateur sur le réseau local.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Créateurs** avec une carte NVIDIA haut de gamme voulant créer sans frais par rendu.',
          '**Utilisateurs de Mac** avec au moins 32 Go sous macOS 26.',
          '**Pas adapté** aux portables à faible mémoire graphique ni aux Mac Intel.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Ce que nous n’avons pas pu vérifier',
        items: [
          '**Vitesse et qualité vidéo.**',
          '**Ce qui quitte réellement l’ordinateur.** Nous n’avons pas surveillé le trafic réseau.',
          '**Sécurité de l’accès distant.** La [documentation de conception](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md) montre du HTTP simple sur le réseau local ; réservez-le à un réseau de confiance.',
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
            Application: '[ComfyUI](/power-local-llm/comfyui-review)',
            Plateformes: 'Mac, Windows, Linux',
            'Prix / licence': 'Gratuit / GPL-3.0',
            'Différence clé': 'Flux en nœuds pour de nombreux modèles image et vidéo',
          },
          {
            Application: '[SwarmUI](/power-local-llm/stableswarmui-review)',
            Plateformes: 'Windows, Linux',
            'Prix / licence': 'Gratuit / MIT',
            'Différence clé': 'Interface web sur ComfyUI avec réglages plus simples',
          },
        ],
        note: 'Comparez les conditions sur les pages des projets ; aucun n’a été testé face à LTX Desktop.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'LTX Desktop est-il gratuit ?',
            a: 'L’application est gratuite et open source. La génération via l’API LTX est payante, et les grandes organisations ont besoin d’une licence de modèle payante.',
          },
          {
            q: 'Fonctionne-t-il sur Mac ?',
            a: 'La génération locale exige Apple Silicon et macOS 26. Les Mac à faible mémoire et les Mac Intel se limitent au cloud ou ne génèrent pas en local.',
          },
          {
            q: 'Faut-il une clé API ?',
            a: 'Non. La documentation dit la clé LTX facultative ; sans elle, téléchargez l’encodeur de texte local.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'LTX Desktop mérite l’essai si votre matériel suit et si vous voulez la vidéo dans une seule application, sans graphes de nœuds. Choisissez l’encodeur local, coupez l’analyse si vous le souhaitez et lisez la licence du modèle avant tout usage commercial. Avec un petit GPU, regardez d’abord ailleurs.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt LTX Desktop](https://github.com/Lightricks/LTX-Desktop) : README, installation, confidentialité et télémétrie, consultés le 25 décembre 2026.',
          '[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) et [versions](https://github.com/Lightricks/LTX-Desktop/releases), consultées le 25 décembre 2026.',
          '[Page produit](https://ltx.io/ltx-desktop) et [politique de confidentialité](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf), consultées le 25 décembre 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[ComfyUI Review](/fr/power-local-llm/comfyui-review)',
          '[SwarmUI Review](/fr/power-local-llm/stableswarmui-review)',
          '[Répertoire des logiciels LLM locaux](/fr/directory)',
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
    theme: 'Image & Video Generation',
    title: 'LTX Desktop: comprueba a dónde van tus prompts',
    seoTitle: 'Análisis LTX Desktop: a dónde se envían tus prompts',
    intro: '[LTX Desktop](https://ltx.io/ltx-desktop) es una app de código abierto para generar vídeo de Lightricks, la empresa de los modelos LTX. Este análisis cubre la versión 1.3.5 y se basa en el repositorio, la documentación y la web, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado LTX Desktop.',
    metaDescription: 'Análisis de LTX Desktop: vídeo local con modelos LTX. Qué ajustes envían tus prompts a la nube, qué hardware requiere y los límites de licencia.',
    twitterDescription: 'LTX Desktop: vídeo local, opciones en la nube para los prompts y requisitos de hardware.',
    audience: 'Creadores de vídeo que valoran si su equipo y su privacidad encajan con la generación local.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análisis LTX Desktop',
    targetKeywords: [
      'análisis LTX Desktop',
      'ltx desktop',
      'ltx desktop requisitos',
      'ltx desktop mac',
      'generar vídeo local ltx',
      'ltx desktop privacidad',
    ],
    current_models_mentioned: [
      'LTX 2.5',
      'LTX 2.3',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**LTX Desktop genera vídeo con modelos LTX en tu GPU NVIDIA o en un Mac con Apple Silicon.** **Los prompts solo se quedan en el equipo si eliges el codificador de texto local y no usas funciones en la nube.**',
    quickAnswerTop: {
      es: {
        question: '¿LTX Desktop envía mis prompts a la nube?',
        answer: 'Puede hacerlo. La codificación de texto se configura con la API gratuita de LTX o con un codificador local que descargas. La vía API envía datos a LTX.',
        bullets: [
          'La generación de vídeo es local.',
          'Las funciones de Gemini y fal son opcionales.',
          'La analítica anónima viene activada.',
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
        label: 'Antes de instalar LTX Desktop',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es LTX Desktop?',
        anchor: 'what-is-ltx-desktop',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Funciones según las fuentes',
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
            text: 'LTX Desktop es una app gratuita que crea y edita vídeo a partir de texto, imágenes o audio con modelos LTX.',
          },
          {
            type: 'plain-terms',
            text: 'La instalas, descargas los modelos, describes la escena y tu propio chip gráfico genera el clip.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.3.5 salió el 24 de diciembre de 2026; no hay aviso de inactividad.',
          'Estado: el proyecto la considera beta.',
          'Licencia: la app es Apache 2.0; los pesos tienen condiciones propias.',
          'Fabricante: Lightricks Ltd., Jerusalén.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar LTX Desktop',
        content: '**Ajusta la privacidad y revisa tu hardware antes de descargar modelos.**',
        items: [
          '**Codificación de texto.** La [guía de instalación](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md) ofrece la API gratuita de LTX, que recomienda, o un codificador local. Elige el local para que los prompts no salgan.',
          '**Funciones en la nube.** Las [notas de privacidad](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md) indican que prompts y archivos se envían al servicio al usar una función por API.',
          '**Analítica.** Se recogen datos de uso anónimos por defecto; la [página de telemetría](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md) explica cómo desactivarlo.',
          '**Licencia del modelo.** La [licencia LTX-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) exige licencia de pago a organizaciones con ingresos anuales de 10 millones de dólares estadounidenses o más y limita su uso en productos competidores.',
          '**Alternativas.** Para flujos por nodos y otros modelos, mira la tabla.',
        ],
        note: 'Leído el 25 de diciembre de 2026; PromptQuorum no ha ejecutado LTX Desktop. No es asesoramiento legal.',
      },
      overview: {
        id: 'what-is-ltx-desktop',
        title: '¿Qué es LTX Desktop?',
        content: [
          '**LTX Desktop ofrece texto, imagen y audio a vídeo, además de retake, ampliación y herramientas vídeo a vídeo.** Las tareas van a una cola y los resultados a una biblioteca.',
          'Un asistente puede encolar tareas con la API de Gemini o un modelo Qwen local, y el modo remoto permite usar la app desde un móvil en la misma red.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Los instaladores para Windows, macOS y Linux están en GitHub.**',
        ],
        columns: [
          'Opción',
          'Detalles',
        ],
        rows: [
          {
            Opción: 'Descarga',
            Detalles: '[Última versión](https://github.com/Lightricks/LTX-Desktop/releases)',
          },
          {
            Opción: 'Precio',
            Detalles: 'App gratis; la generación por API de LTX es de pago',
          },
          {
            Opción: 'Acceso a modelos',
            Detalles: 'Sesión en Hugging Face para los pesos 2.5 restringidos',
          },
          {
            Opción: 'Web',
            Detalles: '[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)',
          },
          {
            Opción: 'Código fuente',
            Detalles: '[Repositorio en GitHub](https://github.com/Lightricks/LTX-Desktop)',
          },
          {
            Opción: 'Privacidad',
            Detalles: '[Política de privacidad de LTX](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)',
          },
        ],
        note: 'Las instalaciones buscan actualizaciones en GitHub automáticamente; se puede desactivar.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**La generación local requiere una GPU potente o un Mac con mucha memoria, y al menos 100 GB libres.**',
        ],
        columns: [
          'Elemento',
          'Según las fuentes',
        ],
        rows: [
          {
            Elemento: 'Windows',
            'Según las fuentes': 'GPU NVIDIA, recomendados 24 GB de VRAM o más y 64 GB de RAM',
          },
          {
            Elemento: 'Linux',
            'Según las fuentes': 'GPU NVIDIA, recomendados 24 GB de VRAM o más y 32 GB de RAM',
          },
          {
            Elemento: 'Mac',
            'Según las fuentes': 'macOS 26, Apple Silicon; 32 GB anunciados, 48 GB para todo',
          },
          {
            Elemento: 'Disco',
            'Según las fuentes': '100 GB o más; hasta 160 GB con complementos',
          },
        ],
        note: 'Las tarjetas pequeñas hacen algunas tareas por partes; el proyecto no recomienda equipos por debajo de sus requisitos.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones según las fuentes',
        content: [
          '**Anunciado por el proyecto; nada se ha probado.**',
        ],
        items: [
          '**Texto, imagen y audio a vídeo** con modelos locales.',
          '**Retake y ampliación** de clips existentes.',
          '**Estilos LoRA y efectos vídeo a vídeo.**',
          '**Asistente** que encola tareas, con opción local.',
          '**Acceso remoto** desde un navegador en la red local.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Creadores** con tarjeta NVIDIA de gama alta que quieren vídeo sin coste por render.',
          '**Usuarios de Mac** con 32 GB o más en macOS 26.',
          '**No es para** portátiles con poca memoria gráfica ni Mac con Intel.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'Lo que no pudimos verificar',
        items: [
          '**Velocidad y calidad del vídeo.**',
          '**Qué sale realmente del equipo.** No vigilamos el tráfico de red.',
          '**Seguridad del acceso remoto.** La [documentación de diseño](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md) muestra HTTP sin cifrar en la red local; úsalo solo en redes de confianza.',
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
            App: '[ComfyUI](/power-local-llm/comfyui-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Precio / licencia': 'Gratis / GPL-3.0',
            'Diferencia clave': 'Flujos por nodos para muchos modelos de imagen y vídeo',
          },
          {
            App: '[SwarmUI](/power-local-llm/stableswarmui-review)',
            Plataformas: 'Windows, Linux',
            'Precio / licencia': 'Gratis / MIT',
            'Diferencia clave': 'Interfaz web sobre ComfyUI con controles más sencillos',
          },
        ],
        note: 'Compara las condiciones en cada proyecto; ninguno se ha probado frente a LTX Desktop.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿LTX Desktop es gratis?',
            a: 'La app es gratuita y de código abierto. Generar con la API de LTX es de pago y las organizaciones grandes necesitan licencia de modelo de pago.',
          },
          {
            q: '¿Funciona en Mac?',
            a: 'La generación local requiere Apple Silicon y macOS 26. Los Mac con poca memoria y los Intel se limitan a la nube o no generan en local.',
          },
          {
            q: '¿Hace falta una clave de API?',
            a: 'No. La documentación dice que la clave de LTX es opcional; sin ella, descarga el codificador de texto local.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'LTX Desktop merece una mirada si tu hardware lo permite y quieres generar vídeo en una sola app sin grafos de nodos. Elige el codificador local, desactiva la analítica si quieres y lee la licencia del modelo antes de un uso comercial. Con una GPU pequeña, mira antes otras opciones.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio de LTX Desktop](https://github.com/Lightricks/LTX-Desktop): README, instalación, privacidad y telemetría, leídos el 25 de diciembre de 2026.',
          '[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) y [versiones](https://github.com/Lightricks/LTX-Desktop/releases), leídas el 25 de diciembre de 2026.',
          '[Página del producto](https://ltx.io/ltx-desktop) y [política de privacidad](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf), leídas el 25 de diciembre de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[ComfyUI Review](/es/power-local-llm/comfyui-review)',
          '[SwarmUI Review](/es/power-local-llm/stableswarmui-review)',
          '[Directorio de software LLM local](/es/directory)',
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
    theme: 'Image & Video Generation',
    title: 'LTX Desktop: veja para onde vão os seus prompts',
    seoTitle: 'Análise LTX Desktop: para onde vão os seus prompts',
    intro: '[LTX Desktop](https://ltx.io/ltx-desktop) é um app de código aberto para gerar vídeo da Lightricks, empresa dos modelos LTX. Esta análise cobre a versão 1.3.5 e se baseia no repositório, na documentação e no site, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o LTX Desktop.',
    metaDescription: 'Análise do LTX Desktop: vídeo local com modelos LTX. Quais ajustes enviam seus prompts à nuvem, qual hardware é exigido e os limites da licença.',
    twitterDescription: 'LTX Desktop: vídeo local, opções de nuvem para os prompts e requisitos de hardware.',
    audience: 'Criadores de vídeo avaliando se o computador e a privacidade combinam com a geração local.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise LTX Desktop',
    targetKeywords: [
      'análise LTX Desktop',
      'ltx desktop',
      'ltx desktop requisitos',
      'ltx desktop mac',
      'gerar vídeo local ltx',
      'ltx desktop privacidade',
    ],
    current_models_mentioned: [
      'LTX 2.5',
      'LTX 2.3',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**O LTX Desktop gera vídeo com modelos LTX na sua GPU NVIDIA ou em um Mac com Apple Silicon.** **Os prompts só ficam na máquina com o codificador de texto local e sem recursos de nuvem.**',
    quickAnswerTop: {
      pt: {
        question: 'O LTX Desktop envia meus prompts para a nuvem?',
        answer: 'Pode enviar. A codificação de texto é configurada pela API gratuita da LTX ou por um codificador local que você baixa. A rota por API envia dados à LTX.',
        bullets: [
          'A geração de vídeo é local.',
          'Os recursos Gemini e fal são opcionais.',
          'A análise anônima vem ligada.',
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
        label: 'Antes de instalar o LTX Desktop',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o LTX Desktop?',
        anchor: 'what-is-ltx-desktop',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Requisitos',
        anchor: 'requirements',
      },
      {
        label: 'Recursos segundo as fontes',
        anchor: 'key-features',
      },
      {
        label: 'Para quem serve',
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
        label: 'Veredicto',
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
            text: 'O LTX Desktop é um app gratuito que cria e edita vídeo a partir de texto, imagens ou áudio com modelos LTX.',
          },
          {
            type: 'plain-terms',
            text: 'Você instala, baixa os modelos, descreve a cena e a sua própria placa gráfica gera o clipe.',
          },
        ],
        items: [
          'Manutenção: a versão 1.3.5 saiu em 24 de dezembro de 2026; não há aviso de projeto parado.',
          'Estado: o projeto o chama de beta.',
          'Licença: o app é Apache 2.0; os pesos têm termos próprios.',
          'Fabricante: Lightricks Ltd., Jerusalém.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o LTX Desktop',
        content: '**Ajuste a privacidade e confira o hardware antes de baixar modelos.**',
        items: [
          '**Codificação de texto.** O [guia de instalação](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md) oferece a API gratuita da LTX, que ele recomenda, ou um codificador local. Escolha o local para manter os prompts na máquina.',
          '**Recursos de nuvem.** As [notas de privacidade](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md) dizem que prompts e mídias são enviados ao serviço quando um recurso usa API.',
          '**Análise.** Dados de uso anônimos são coletados por padrão; a [página de telemetria](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md) explica como desligar.',
          '**Licença do modelo.** A [licença LTX-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) exige licença paga de organizações com receita anual de 10 milhões de dólares ou mais e restringe o uso em produtos concorrentes.',
          '**Alternativas.** Para fluxos em nós e outros modelos, veja a tabela.',
        ],
        note: 'Lido em 25 de dezembro de 2026; o PromptQuorum não executou o LTX Desktop. Isto não é aconselhamento jurídico.',
      },
      overview: {
        id: 'what-is-ltx-desktop',
        title: 'O que é o LTX Desktop?',
        content: [
          '**O LTX Desktop oferece texto, imagem e áudio para vídeo, além de retake, extensão e ferramentas vídeo para vídeo.** As tarefas entram em uma fila e os resultados vão para uma biblioteca.',
          'Um assistente pode enfileirar tarefas com a API do Gemini ou um modelo Qwen local, e o modo remoto permite usar o app pelo celular na mesma rede.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Os instaladores para Windows, macOS e Linux estão no GitHub.**',
        ],
        columns: [
          'Opção',
          'Detalhes',
        ],
        rows: [
          {
            Opção: 'Download',
            Detalhes: '[Versão mais recente](https://github.com/Lightricks/LTX-Desktop/releases)',
          },
          {
            Opção: 'Preço',
            Detalhes: 'App grátis; geração pela API da LTX é paga',
          },
          {
            Opção: 'Acesso aos modelos',
            Detalhes: 'Login no Hugging Face para os pesos 2.5 restritos',
          },
          {
            Opção: 'Site',
            Detalhes: '[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)',
          },
          {
            Opção: 'Código-fonte',
            Detalhes: '[Repositório no GitHub](https://github.com/Lightricks/LTX-Desktop)',
          },
          {
            Opção: 'Privacidade',
            Detalhes: '[Política de privacidade da LTX](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)',
          },
        ],
        note: 'As instalações verificam atualizações no GitHub automaticamente; é possível desligar.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'Requisitos',
        content: [
          '**A geração local exige GPU forte ou Mac com muita memória e pelo menos 100 GB livres.**',
        ],
        columns: [
          'Item',
          'Segundo as fontes',
        ],
        rows: [
          {
            Item: 'Windows',
            'Segundo as fontes': 'GPU NVIDIA, recomendados 24 GB de VRAM ou mais e 64 GB de RAM',
          },
          {
            Item: 'Linux',
            'Segundo as fontes': 'GPU NVIDIA, recomendados 24 GB de VRAM ou mais e 32 GB de RAM',
          },
          {
            Item: 'Mac',
            'Segundo as fontes': 'macOS 26, Apple Silicon; 32 GB anunciados, 48 GB para tudo',
          },
          {
            Item: 'Disco',
            'Segundo as fontes': '100 GB ou mais; até 160 GB com complementos',
          },
        ],
        note: 'Placas menores fazem algumas tarefas em partes; o projeto não recomenda máquinas abaixo dos seus requisitos.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos segundo as fontes',
        content: [
          '**Anunciado pelo projeto; nada foi testado.**',
        ],
        items: [
          '**Texto, imagem e áudio para vídeo** com modelos locais.',
          '**Retake e extensão** de clipes existentes.',
          '**Estilos LoRA e efeitos vídeo para vídeo.**',
          '**Assistente** que enfileira tarefas, com opção local.',
          '**Acesso remoto** por navegador na rede local.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve',
        items: [
          '**Criadores** com placa NVIDIA topo de linha que querem vídeo sem custo por render.',
          '**Usuários de Mac** com 32 GB ou mais no macOS 26.',
          '**Não serve** para notebooks com pouca memória de vídeo nem Macs com Intel.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'O que não conseguimos verificar',
        items: [
          '**Velocidade e qualidade do vídeo.**',
          '**O que de fato sai do computador.** Não monitoramos o tráfego de rede.',
          '**Segurança do acesso remoto.** A [documentação de projeto](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md) mostra HTTP sem criptografia na rede local; use apenas em redes confiáveis.',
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
            App: '[ComfyUI](/power-local-llm/comfyui-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Preço / licença': 'Grátis / GPL-3.0',
            'Diferença principal': 'Fluxos em nós para muitos modelos de imagem e vídeo',
          },
          {
            App: '[SwarmUI](/power-local-llm/stableswarmui-review)',
            Plataformas: 'Windows, Linux',
            'Preço / licença': 'Grátis / MIT',
            'Diferença principal': 'Interface web sobre o ComfyUI com controles mais simples',
          },
        ],
        note: 'Compare as condições em cada projeto; nenhum foi testado contra o LTX Desktop.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O LTX Desktop é gratuito?',
            a: 'O app é gratuito e de código aberto. A geração pela API da LTX é paga, e organizações grandes precisam de licença paga do modelo.',
          },
          {
            q: 'Roda em Mac?',
            a: 'A geração local exige Apple Silicon e macOS 26. Macs com pouca memória e Macs Intel ficam limitados à nuvem ou não geram localmente.',
          },
          {
            q: 'É preciso chave de API?',
            a: 'Não. A documentação diz que a chave da LTX é opcional; sem ela, baixe o codificador de texto local.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'O LTX Desktop vale o olhar se o hardware der conta e você quiser gerar vídeo em um único app, sem grafos de nós. Escolha o codificador local, desligue a análise se preferir e leia a licença do modelo antes de uso comercial. Com GPU pequena, avalie antes outras opções.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório do LTX Desktop](https://github.com/Lightricks/LTX-Desktop): README, instalação, privacidade e telemetria, lidos em 25 de dezembro de 2026.',
          '[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) e [releases](https://github.com/Lightricks/LTX-Desktop/releases), lidos em 25 de dezembro de 2026.',
          '[Página do produto](https://ltx.io/ltx-desktop) e [política de privacidade](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf), lidas em 25 de dezembro de 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[ComfyUI Review](/pt/power-local-llm/comfyui-review)',
          '[SwarmUI Review](/pt/power-local-llm/stableswarmui-review)',
          '[Diretório de software de LLM local](/pt/directory)',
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
    theme: 'Image & Video Generation',
    title: 'LTX Desktopレビュー：プロンプトの送信先を確認',
    seoTitle: 'LTX Desktopレビュー：プロンプトの送信先を確認',
    intro: '[LTX Desktop](https://ltx.io/ltx-desktop)は、LTXモデルを開発するLightricksのオープンソース動画生成アプリです。本記事はバージョン1.3.5を対象に、2026年12月25日に確認したリポジトリ、ドキュメント、公式サイトに基づきます。PromptQuorumはLTX Desktopをインストールもテストもしていません。',
    metaDescription: 'LTX Desktopのレビュー。LTXモデルのローカル動画生成で、どの設定がプロンプトをクラウドへ送るか、必要な機材とライセンスの制限を公開資料から確認します。',
    twitterDescription: 'LTX Desktopレビュー。ローカル動画生成、プロンプトが外に出る設定、必要な機材。',
    audience: '自分の機材とプライバシー要件がローカル動画生成に合うか検討している動画制作者。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LTX Desktop レビュー',
    targetKeywords: [
      'LTX Desktop レビュー',
      'ltx desktop',
      'ltx desktop 必要スペック',
      'ltx desktop mac',
      'ltx ローカル 動画生成',
      'ltx desktop プライバシー',
    ],
    current_models_mentioned: [
      'LTX 2.5',
      'LTX 2.3',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**LTX DesktopはNVIDIA GPUかApple SiliconのMacで、LTXモデルを使って動画を生成します。** **プロンプトを端末内に留めるには、ローカルのテキストエンコーダーを選び、クラウド機能を使わないことが必要です。**',
    quickAnswerTop: {
      ja: {
        question: 'LTX Desktopはプロンプトをクラウドに送りますか？',
        answer: '送る場合があります。テキストエンコードは無料のLTX APIか、ダウンロードするローカルエンコーダーで設定します。APIを使うとデータがLTXに送られます。',
        bullets: [
          '動画生成自体はローカルで実行。',
          'GeminiとfalのAI機能は任意。',
          '匿名の利用分析は初期状態でオン。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'すぐわかる回答',
        anchor: 'quick-answer',
      },
      {
        label: 'LTX Desktopをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'LTX Desktopとは',
        anchor: 'what-is-ltx-desktop',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '動作要件',
        anchor: 'requirements',
      },
      {
        label: '情報源に記載された機能',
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
            text: 'LTX Desktopは、テキスト、画像、音声から動画を作成・編集する無料のデスクトップアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'インストールしてモデルを落とし、見たい場面を入力すると、自分のグラフィックチップが動画を作ります。',
          },
        ],
        items: [
          '保守状況：1.3.5は2026年12月24日公開で、停滞警告は該当しません。',
          '状態：開発側はベータ版としています。',
          'ライセンス：アプリはApache 2.0、モデルの重みは別の条件。',
          '開発元：エルサレムのLightricks Ltd.。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'LTX Desktopをインストールする前に',
        content: '**モデルを落とす前に、プライバシー設定と機材を確認してください。**',
        items: [
          '**テキストエンコード。** [セットアップ手順](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md)は無料のLTX API（推奨）かローカルエンコーダーを選ぶ方式です。端末内に留めるならローカルを選んでください。',
          '**クラウド機能。** [プライバシー資料](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md)によると、API機能ではプロンプトとメディアがサービスに送られます。',
          '**利用分析。** 匿名の利用データは初期状態で収集されます。[テレメトリ資料](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md)に停止方法があります。',
          '**モデルのライセンス。** [LTX-2ライセンス](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)は年間収益1,000万米ドル以上の組織に有料ライセンスを求め、競合製品での利用を制限します。',
          '**代替案。** ノード型の作業や他のモデルは下の表を参照。',
        ],
        note: '2026年12月25日に確認。PromptQuorumはLTX Desktopを実行していません。法的助言ではありません。',
      },
      overview: {
        id: 'what-is-ltx-desktop',
        title: 'LTX Desktopとは',
        content: [
          '**LTX Desktopはテキスト・画像・音声からの動画生成に加え、撮り直し、延長、動画変換ツールを備えます。** 処理はキューで実行され、結果はライブラリに保存されます。',
          'アシスタントはGemini APIかローカルのQwenで処理を登録でき、リモート機能では同じネットワークのスマートフォンから利用できます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**Windows、macOS、Linux用のインストーラーはGitHubにあります。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': '入手',
            '内容': '[最新リリース](https://github.com/Lightricks/LTX-Desktop/releases)',
          },
          {
            '項目': '料金',
            '内容': 'アプリは無料。LTX APIの動画生成は有料',
          },
          {
            '項目': 'モデル利用',
            '内容': '制限付き2.5の重みはHugging Faceへのログインが必要',
          },
          {
            '項目': '公式サイト',
            '内容': '[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)',
          },
          {
            '項目': 'ソースコード',
            '内容': '[GitHubリポジトリ](https://github.com/Lightricks/LTX-Desktop)',
          },
          {
            '項目': 'プライバシー',
            '内容': '[LTXプライバシーポリシー](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)',
          },
        ],
        note: 'インストール版はGitHubで自動的に更新を確認します。停止も可能です。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '動作要件',
        content: [
          '**ローカル生成には高性能GPUか大容量メモリーのMacと、100GB以上の空き容量が必要です。**',
        ],
        columns: [
          '要件',
          '情報源の記載',
        ],
        rows: [
          {
            '要件': 'Windows',
            '情報源の記載': 'NVIDIA GPU。VRAM24GB以上、RAM64GB推奨',
          },
          {
            '要件': 'Linux',
            '情報源の記載': 'NVIDIA GPU。VRAM24GB以上推奨、RAM32GB',
          },
          {
            '要件': 'Mac',
            '情報源の記載': 'macOS 26とApple Silicon。公称最低32GB、全機能は48GB',
          },
          {
            '要件': 'ディスク',
            '情報源の記載': '100GB以上。追加分を含め最大160GB',
          },
        ],
        note: '小さいカードでも分割処理できる場合がありますが、要件未満の機材は推奨されていません。',
      },
      features: {
        id: 'key-features',
        title: '情報源に記載された機能',
        content: [
          '**開発側の記載で、未検証です。**',
        ],
        items: [
          '**テキスト・画像・音声から動画**をローカルモデルで生成。',
          '**撮り直しと延長**を既存クリップに適用。',
          '**LoRAスタイルと動画変換効果。**',
          '**アシスタント**が処理を登録（ローカルモデルも選択可）。',
          '**リモート利用**：同じネットワークのブラウザーから操作。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**制作者**：高性能NVIDIAカードで、生成ごとの料金なしに使いたい方。',
          '**Macユーザー**：macOS 26で32GB以上。',
          '**不向き**：グラフィックメモリーの少ないノートやIntel Mac。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '確認できなかったこと',
        items: [
          '**速度と映像品質。**',
          '**実際に端末外へ出るデータ。** 通信は監視していません。',
          '**リモート利用の安全性。** [設計資料](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md)では同じネットワーク内が平文HTTPです。信頼できるネットワークでのみ使ってください。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          '価格 / ライセンス',
          '主な違い',
        ],
        rows: [
          {
            'アプリ': '[ComfyUI](/power-local-llm/comfyui-review)',
            '対応環境': 'Mac, Windows, Linux',
            '価格 / ライセンス': '無料 / GPL-3.0',
            '主な違い': '多くの画像・動画モデル向けのノード型ワークフロー',
          },
          {
            'アプリ': '[SwarmUI](/power-local-llm/stableswarmui-review)',
            '対応環境': 'Windows, Linux',
            '価格 / ライセンス': '無料 / MIT',
            '主な違い': 'ComfyUI上の、より簡単な操作のWeb画面',
          },
        ],
        note: '条件は各プロジェクトで確認してください。LTX Desktopとの比較テストはしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'LTX Desktopは無料ですか？',
            a: 'アプリは無料のオープンソースです。LTX APIでの生成は有料で、大規模な組織にはモデルの有料ライセンスが必要です。',
          },
          {
            q: 'Macで動きますか？',
            a: 'ローカル生成はApple SiliconとmacOS 26が必要です。メモリーの少ないMacやIntel Macはクラウド機能のみ、または生成できません。',
          },
          {
            q: 'APIキーは必要ですか？',
            a: 'いいえ。LTXのキーは任意とされ、使わない場合はローカルのテキストエンコーダーを落とします。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: '機材が足り、ノードを組まずに一つのアプリで動画を作りたい方には検討の価値があります。ローカルエンコーダーを選び、必要なら利用分析を切り、商用利用の前にモデルのライセンスを読んでください。GPUが小さい場合は、まず別の方法を検討しましょう。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[LTX Desktopリポジトリ](https://github.com/Lightricks/LTX-Desktop)：README、セットアップ、プライバシー、テレメトリ（2026年12月25日確認）。',
          '[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)と[リリース](https://github.com/Lightricks/LTX-Desktop/releases)（2026年12月25日確認）。',
          '[製品ページ](https://ltx.io/ltx-desktop)と[プライバシーポリシー](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)（2026年12月25日確認）。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[ComfyUI Review](/ja/power-local-llm/comfyui-review)',
          '[SwarmUI Review](/ja/power-local-llm/stableswarmui-review)',
          '[ローカルLLMソフトウェア一覧](/ja/directory)',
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
    theme: 'Image & Video Generation',
    title: 'LTX Desktop 评测：先确认提示词发往何处',
    seoTitle: 'LTX Desktop 评测：先确认提示词会发往何处',
    intro: '[LTX Desktop](https://ltx.io/ltx-desktop) 是 LTX 模型开发商 Lightricks 推出的开源视频生成应用。本文针对 1.3.5 版本，依据 2026年12月25日 查阅的代码仓库、文档和官网撰写；PromptQuorum 未安装或测试过 LTX Desktop。',
    metaDescription: 'LTX Desktop 评测：用 LTX 模型在本地生成视频。哪些设置会把提示词发到云端、需要什么硬件、模型许可有哪些限制，下载模型前请先逐项核对清楚。',
    twitterDescription: 'LTX Desktop 评测：本地视频生成、会把提示词外传的选项与硬件要求。',
    audience: '正在判断自己的电脑和隐私要求是否适合本地视频生成的创作者。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LTX Desktop 评测',
    targetKeywords: [
      'LTX Desktop 评测',
      'ltx desktop',
      'ltx desktop 配置要求',
      'ltx desktop mac',
      'ltx 本地视频生成',
      'ltx desktop 隐私',
    ],
    current_models_mentioned: [
      'LTX 2.5',
      'LTX 2.3',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**LTX Desktop 在你的 NVIDIA 显卡或 Apple Silicon Mac 上用 LTX 模型生成视频。** **只有选择本地文本编码器且不使用云功能，提示词才会留在本机。**',
    quickAnswerTop: {
      zh: {
        question: 'LTX Desktop 会把提示词发到云端吗？',
        answer: '可能会。文本编码需在免费的 LTX API 和需下载的本地编码器之间设置；走 API 会把数据发给 LTX。',
        bullets: [
          '视频生成本身在本地运行。',
          'Gemini 与 fal 功能为可选。',
          '匿名统计默认开启。',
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
        label: '安装 LTX Desktop 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'LTX Desktop 是什么？',
        anchor: 'what-is-ltx-desktop',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '运行要求',
        anchor: 'requirements',
      },
      {
        label: '来源中列出的功能',
        anchor: 'key-features',
      },
      {
        label: '适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '我们无法核实的内容',
        anchor: 'who-should-not-use',
      },
      {
        label: '同类与替代工具',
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
            text: 'LTX Desktop 是一款免费桌面应用，可用 LTX 模型从文字、图片或音频生成和编辑视频。',
          },
          {
            type: 'plain-terms',
            text: '安装后下载模型，描述想要的画面，由你自己的显卡渲染出片段。',
          },
        ],
        items: [
          '维护情况：1.3.5 版发布于 2026年12月24日，不适用停滞警告。',
          '状态：项目称其为测试版。',
          '许可证：应用为 Apache 2.0；模型权重另有条款。',
          '开发商：耶路撒冷的 Lightricks Ltd.。',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 LTX Desktop 之前',
        content: '**下载模型前，先设置隐私选项并核对硬件。**',
        items: [
          '**文本编码。** [安装指南](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md)提供其推荐的免费 LTX API，或本地文本编码器。要让提示词留在本机请选本地。',
          '**云功能。** [隐私说明](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md)称使用 API 功能时，提示词和媒体会发送给相应服务。',
          '**统计数据。** 默认收集匿名使用数据；[遥测说明](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md)介绍如何关闭。',
          '**模型许可。** [LTX-2 许可](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)要求年收入 1000 万美元及以上的组织购买付费许可，并限制用于竞争性产品。',
          '**替代方案。** 需要节点工作流和其他模型请看下表。',
        ],
        note: '查阅于 2026年12月25日；PromptQuorum 未运行过 LTX Desktop。本文不构成法律意见。',
      },
      overview: {
        id: 'what-is-ltx-desktop',
        title: 'LTX Desktop 是什么？',
        content: [
          '**LTX Desktop 提供文字、图片、音频生成视频，以及重拍、延长和视频转视频工具。** 任务进入队列执行，成品存入素材库。',
          '助手可借助 Gemini API 或本地 Qwen 模型排队任务；远程模式可让同一网络内的手机使用应用。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**Windows、macOS 和 Linux 安装包发布在 GitHub。**',
        ],
        columns: [
          '选项',
          '说明',
        ],
        rows: [
          {
            '选项': '下载',
            '说明': '[最新版本](https://github.com/Lightricks/LTX-Desktop/releases)',
          },
          {
            '选项': '价格',
            '说明': '应用免费；LTX API 生成视频需付费',
          },
          {
            '选项': '模型访问',
            '说明': '受限的 2.5 权重需登录 Hugging Face',
          },
          {
            '选项': '官网',
            '说明': '[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)',
          },
          {
            '选项': '源代码',
            '说明': '[GitHub 仓库](https://github.com/Lightricks/LTX-Desktop)',
          },
          {
            '选项': '隐私政策',
            '说明': '[LTX 隐私政策](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)',
          },
        ],
        note: '安装版会自动在 GitHub 检查更新，可关闭。',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '运行要求',
        content: [
          '**本地生成需要强力显卡或大内存 Mac，以及至少 100 GB 可用空间。**',
        ],
        columns: [
          '项目',
          '来源说明',
        ],
        rows: [
          {
            '项目': 'Windows',
            '来源说明': 'NVIDIA 显卡，建议 24 GB 显存以上、64 GB 内存',
          },
          {
            '项目': 'Linux',
            '来源说明': 'NVIDIA 显卡，建议 24 GB 显存以上、32 GB 内存',
          },
          {
            '项目': 'Mac',
            '来源说明': 'macOS 26 与 Apple Silicon；标称最低 32 GB，全功能需 48 GB',
          },
          {
            '项目': '磁盘',
            '来源说明': '100 GB 以上；含附加组件可达 160 GB',
          },
        ],
        note: '较小显卡可分段完成部分任务；项目不建议使用低于要求的机器。',
      },
      features: {
        id: 'key-features',
        title: '来源中列出的功能',
        content: [
          '**项目列出的功能，均未测试。**',
        ],
        items: [
          '**文字、图片、音频生成视频**，使用本地模型。',
          '**重拍与延长**现有片段。',
          '**LoRA 风格与视频转视频效果。**',
          '**助手**排队任务，可选本地模型。',
          '**远程访问**：局域网内用浏览器操作。',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁',
        items: [
          '**创作者**：拥有高端 NVIDIA 显卡、希望无按次费用生成。',
          '**Mac 用户**：macOS 26 且内存 32 GB 以上。',
          '**不适合**：显存小的笔记本和 Intel Mac。',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '我们无法核实的内容',
        items: [
          '**速度和画质。**',
          '**实际离开电脑的数据。** 我们没有监控网络流量。',
          '**远程访问安全性。** [设计文档](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md)显示局域网内使用明文 HTTP，请仅在可信网络中使用。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '同类与替代工具',
        columns: [
          '应用',
          '平台',
          '价格 / 许可',
          '主要区别',
        ],
        rows: [
          {
            '应用': '[ComfyUI](/power-local-llm/comfyui-review)',
            '平台': 'Mac, Windows, Linux',
            '价格 / 许可': '免费 / GPL-3.0',
            '主要区别': '面向多种图像和视频模型的节点工作流',
          },
          {
            '应用': '[SwarmUI](/power-local-llm/stableswarmui-review)',
            '平台': 'Windows, Linux',
            '价格 / 许可': '免费 / MIT',
            '主要区别': '基于 ComfyUI、控件更简单的网页界面',
          },
        ],
        note: '请在各项目页面核对条款；本文未与 LTX Desktop 对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'LTX Desktop 免费吗？',
            a: '应用免费开源。通过 LTX API 生成需付费，大型组织需要购买模型许可。',
          },
          {
            q: '能在 Mac 上运行吗？',
            a: '本地生成需要 Apple Silicon 和 macOS 26。小内存 Mac 和 Intel Mac 只能用云功能或无法本地生成。',
          },
          {
            q: '需要 API 密钥吗？',
            a: '不需要。文档称 LTX 密钥为可选；不用时请下载本地文本编码器。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '硬件足够、又想在一个应用里生成视频而不搭节点图的人值得一试。请选择本地文本编码器，按需关闭统计，商用前阅读模型许可。显卡较小的话，先看看其他方案。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[LTX Desktop 仓库](https://github.com/Lightricks/LTX-Desktop)：README、安装、隐私与遥测文档，查阅于 2026年12月25日。',
          '[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)和[发布记录](https://github.com/Lightricks/LTX-Desktop/releases)，查阅于 2026年12月25日。',
          '[产品页面](https://ltx.io/ltx-desktop)和[隐私政策](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)，查阅于 2026年12月25日。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[ComfyUI Review](/zh/power-local-llm/comfyui-review)',
          '[SwarmUI Review](/zh/power-local-llm/stableswarmui-review)',
          '[本地 LLM 软件目录](/zh/directory)',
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
    theme: 'Image & Video Generation',
    title: 'مراجعة LTX Desktop: تحقق من وجهة أوامرك النصية',
    seoTitle: 'مراجعة LTX Desktop: تحقق من وجهة أوامرك النصية أولاً',
    intro: '[LTX Desktop](https://ltx.io/ltx-desktop) تطبيق مفتوح المصدر لتوليد الفيديو من Lightricks، الشركة المطورة لنماذج LTX. تتناول هذه المراجعة الإصدار 1.3.5 وتستند إلى المستودع والوثائق والموقع كما قُرئت في 25 ديسمبر 2026؛ ولم يقم PromptQuorum بتثبيت LTX Desktop أو اختباره.',
    metaDescription: 'مراجعة LTX Desktop: توليد فيديو محلي بنماذج LTX. أي الإعدادات ترسل أوامرك إلى السحابة، وما العتاد المطلوب، وما قيود الترخيص.',
    twitterDescription: 'LTX Desktop: توليد فيديو محلي، وخيارات السحابة التي ترسل الأوامر، ومتطلبات العتاد.',
    audience: 'صناع الفيديو الذين يقيّمون مدى ملاءمة أجهزتهم وخصوصيتهم للتوليد المحلي.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة LTX Desktop',
    targetKeywords: [
      'مراجعة LTX Desktop',
      'ltx desktop',
      'متطلبات ltx desktop',
      'ltx desktop ماك',
      'توليد فيديو محلي ltx',
      'خصوصية ltx desktop',
    ],
    current_models_mentioned: [
      'LTX 2.5',
      'LTX 2.3',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**يولّد LTX Desktop الفيديو بنماذج LTX على بطاقة NVIDIA لديك أو على Mac بمعالج Apple Silicon.** **لا تبقى أوامرك على الجهاز إلا إذا اخترت مُرمِّز النص المحلي دون ميزات سحابية.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يرسل LTX Desktop أوامري إلى السحابة؟',
        answer: 'قد يفعل. يُضبط ترميز النص إما عبر واجهة LTX المجانية أو بمُرمِّز محلي تنزّله. ومسار الواجهة يرسل البيانات إلى LTX.',
        bullets: [
          'توليد الفيديو نفسه محلي.',
          'ميزات Gemini وfal اختيارية.',
          'التحليلات المجهولة مفعّلة افتراضياً.',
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
        label: 'قبل تثبيت LTX Desktop',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو LTX Desktop؟',
        anchor: 'what-is-ltx-desktop',
      },
      {
        label: 'طريقة الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'المتطلبات',
        anchor: 'requirements',
      },
      {
        label: 'المزايا الواردة في المصادر',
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
            text: 'LTX Desktop تطبيق مكتبي مجاني ينشئ الفيديو ويعدّله من النص أو الصور أو الصوت بنماذج LTX.',
          },
          {
            type: 'plain-terms',
            text: 'تثبته وتنزّل النماذج وتصف المشهد، فتنتج بطاقتك الرسومية المقطع.',
          },
        ],
        items: [
          'الصيانة: صدر الإصدار 1.3.5 في 24 ديسمبر 2026، فلا ينطبق تحذير التوقف.',
          'الحالة: يصفه المشروع بأنه تجريبي.',
          'الترخيص: التطبيق Apache 2.0 ولأوزان النماذج شروطها.',
          'الشركة: Lightricks Ltd. في القدس.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت LTX Desktop',
        content: '**اضبط الخصوصية وافحص عتادك قبل تنزيل النماذج.**',
        items: [
          '**ترميز النص.** يعرض [دليل الإعداد](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md) واجهة LTX المجانية التي يوصي بها أو مُرمِّزاً محلياً. اختر المحلي لتبقى أوامرك على جهازك.',
          '**الميزات السحابية.** تفيد [ملاحظات الخصوصية](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md) بأن الأوامر والوسائط تُرسل إلى الخدمة عند استخدام ميزة عبر واجهة برمجية.',
          '**التحليلات.** تُجمع بيانات استخدام مجهولة افتراضياً؛ وتشرح [صفحة القياس](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md) إيقافها.',
          '**ترخيص النموذج.** يشترط [ترخيص LTX-2](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) ترخيصاً مدفوعاً للمؤسسات التي يبلغ دخلها السنوي 10 ملايين دولار أمريكي أو أكثر ويقيّد استخدامه في منتجات منافسة.',
          '**البدائل.** لمسارات العمل بالعقد ونماذج أخرى انظر الجدول.',
        ],
        note: 'قُرئ في 25 ديسمبر 2026؛ ولم يشغّل PromptQuorum التطبيق. وهذا ليس مشورة قانونية.',
      },
      overview: {
        id: 'what-is-ltx-desktop',
        title: 'ما هو LTX Desktop؟',
        content: [
          '**يقدم LTX Desktop تحويل النص والصورة والصوت إلى فيديو، مع إعادة المقطع وتمديده وأدوات تحويل الفيديو.** تُنفَّذ المهام في طابور وتُحفظ النتائج في مكتبة.',
          'يستطيع مساعد إضافة المهام باستخدام واجهة Gemini أو نموذج Qwen محلي، ويتيح الوضع البعيد استخدام التطبيق من هاتف على الشبكة نفسها.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طريقة الحصول عليه',
        content: [
          '**ملفات التثبيت لأنظمة Windows وmacOS وLinux على GitHub.**',
        ],
        columns: [
          'الخيار',
          'التفاصيل',
        ],
        rows: [
          {
            'الخيار': 'التنزيل',
            'التفاصيل': '[أحدث إصدار](https://github.com/Lightricks/LTX-Desktop/releases)',
          },
          {
            'الخيار': 'السعر',
            'التفاصيل': 'التطبيق مجاني؛ والتوليد عبر واجهة LTX مدفوع',
          },
          {
            'الخيار': 'الوصول للنماذج',
            'التفاصيل': 'تسجيل دخول Hugging Face لأوزان 2.5 المقيّدة',
          },
          {
            'الخيار': 'الموقع',
            'التفاصيل': '[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)',
          },
          {
            'الخيار': 'الشيفرة',
            'التفاصيل': '[مستودع GitHub](https://github.com/Lightricks/LTX-Desktop)',
          },
          {
            'الخيار': 'الخصوصية',
            'التفاصيل': '[سياسة خصوصية LTX](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)',
          },
        ],
        note: 'تتحقق النسخ المثبتة من التحديثات على GitHub تلقائياً ويمكن إيقاف ذلك.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: 'المتطلبات',
        content: [
          '**يتطلب التوليد المحلي بطاقة قوية أو Mac بذاكرة كبيرة، و100 جيجابايت على الأقل من المساحة.**',
        ],
        columns: [
          'البند',
          'ما تقوله المصادر',
        ],
        rows: [
          {
            'البند': 'Windows',
            'ما تقوله المصادر': 'بطاقة NVIDIA، يوصى بـ24 جيجابايت VRAM و64 جيجابايت RAM',
          },
          {
            'البند': 'Linux',
            'ما تقوله المصادر': 'بطاقة NVIDIA، يوصى بـ24 جيجابايت VRAM و32 جيجابايت RAM',
          },
          {
            'البند': 'Mac',
            'ما تقوله المصادر': 'macOS 26 وApple Silicon؛ الحد المعلن 32 وللكل 48 جيجابايت',
          },
          {
            'البند': 'القرص',
            'ما تقوله المصادر': '100 جيجابايت أو أكثر؛ وحتى 160 مع الإضافات',
          },
        ],
        note: 'قد تنجز البطاقات الصغيرة بعض المهام على أجزاء، ولا يوصي المشروع بأجهزة دون متطلباته.',
      },
      features: {
        id: 'key-features',
        title: 'المزايا الواردة في المصادر',
        content: [
          '**يعلنها المشروع ولم يُختبر أي منها.**',
        ],
        items: [
          '**من النص والصورة والصوت إلى فيديو** بنماذج محلية.',
          '**إعادة وتمديد** مقاطع موجودة.',
          '**أنماط LoRA ومؤثرات تحويل الفيديو.**',
          '**مساعد** يضيف المهام مع خيار محلي.',
          '**وصول بعيد** عبر المتصفح على الشبكة المحلية.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**المبدعون** ببطاقة NVIDIA قوية الراغبون في التوليد دون رسوم لكل مقطع.',
          '**مستخدمو Mac** بذاكرة 32 جيجابايت أو أكثر على macOS 26.',
          '**لا يناسب** الحواسيب المحمولة قليلة ذاكرة الرسوم ولا أجهزة Intel Mac.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: 'ما لم نتمكن من التحقق منه',
        items: [
          '**السرعة وجودة الفيديو.**',
          '**ما يغادر الجهاز فعلياً.** لم نراقب حركة الشبكة.',
          '**أمان الوصول البعيد.** تُظهر [وثيقة التصميم](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md) اتصال HTTP غير مشفر على الشبكة المحلية، فاستخدمه في شبكة موثوقة فقط.',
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
            'التطبيق': '[ComfyUI](/power-local-llm/comfyui-review)',
            'المنصات': 'Mac, Windows, Linux',
            'السعر / الترخيص': 'مجاني / GPL-3.0',
            'الفرق الأساسي': 'مسارات عمل بالعقد لنماذج صور وفيديو كثيرة',
          },
          {
            'التطبيق': '[SwarmUI](/power-local-llm/stableswarmui-review)',
            'المنصات': 'Windows, Linux',
            'السعر / الترخيص': 'مجاني / MIT',
            'الفرق الأساسي': 'واجهة ويب فوق ComfyUI بأزرار أبسط',
          },
        ],
        note: 'قارن الشروط في صفحة كل مشروع؛ ولم يُختبر أي منها مقابل LTX Desktop.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل LTX Desktop مجاني؟',
            a: 'التطبيق مجاني ومفتوح المصدر. التوليد عبر واجهة LTX مدفوع، وتحتاج المؤسسات الكبيرة إلى ترخيص نموذج مدفوع.',
          },
          {
            q: 'هل يعمل على Mac؟',
            a: 'يتطلب التوليد المحلي Apple Silicon وmacOS 26. أما أجهزة Mac قليلة الذاكرة وأجهزة Intel فتقتصر على السحابة أو لا تولّد محلياً.',
          },
          {
            q: 'هل يلزم مفتاح API؟',
            a: 'لا. تقول الوثائق إن مفتاح LTX اختياري، ومن دونه نزّل مُرمِّز النص المحلي.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يستحق LTX Desktop النظر إذا كان عتادك كافياً وتريد توليد الفيديو في تطبيق واحد دون رسوم عقدية معقدة. اختر المُرمِّز المحلي وأوقف التحليلات إن شئت واقرأ ترخيص النموذج قبل أي عمل تجاري. ومع بطاقة صغيرة انظر في خيارات أخرى أولاً.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[مستودع LTX Desktop](https://github.com/Lightricks/LTX-Desktop): README والإعداد والخصوصية والقياس، قُرئت في 25 ديسمبر 2026.',
          '[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2) و[الإصدارات](https://github.com/Lightricks/LTX-Desktop/releases)، قُرئت في 25 ديسمبر 2026.',
          '[صفحة المنتج](https://ltx.io/ltx-desktop) و[سياسة الخصوصية](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)، قُرئتا في 25 ديسمبر 2026.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[ComfyUI Review](/ar/power-local-llm/comfyui-review)',
          '[SwarmUI Review](/ar/power-local-llm/stableswarmui-review)',
          '[دليل برامج LLM المحلية](/ar/directory)',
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
    theme: 'Image & Video Generation',
    title: 'LTX Desktop 리뷰: 프롬프트가 어디로 가는지 확인',
    seoTitle: 'LTX Desktop 리뷰: 프롬프트가 어디로 가는지 확인',
    intro: '[LTX Desktop](https://ltx.io/ltx-desktop)은 LTX 모델을 만드는 Lightricks의 오픈소스 영상 생성 앱입니다. 이 글은 버전 1.3.5를 대상으로 2026년 12월 25일에 확인한 저장소, 문서, 웹사이트를 바탕으로 하며, PromptQuorum은 LTX Desktop을 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'LTX Desktop 리뷰: LTX 모델을 쓰는 로컬 영상 생성. 어떤 설정이 프롬프트를 클라우드로 보내는지, 필요한 하드웨어와 라이선스 제한을 확인하세요.',
    twitterDescription: 'LTX Desktop 리뷰: 로컬 영상 생성, 프롬프트가 나가는 설정, 하드웨어 요구 사항.',
    audience: '자신의 컴퓨터와 개인정보 요건이 로컬 영상 생성에 맞는지 살피는 영상 제작자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'LTX Desktop 리뷰',
    targetKeywords: [
      'LTX Desktop 리뷰',
      'ltx desktop',
      'ltx desktop 사양',
      'ltx desktop mac',
      'ltx 로컬 영상 생성',
      'ltx desktop 개인정보',
    ],
    current_models_mentioned: [
      'LTX 2.5',
      'LTX 2.3',
    ],
    current_hardware_mentioned: [
      'NVIDIA GPU',
      'Apple Silicon',
    ],
    leadAnswerBlock: '**LTX Desktop은 NVIDIA GPU나 Apple Silicon Mac에서 LTX 모델로 영상을 생성합니다.** **프롬프트를 기기에 남기려면 로컬 텍스트 인코더를 고르고 클라우드 기능을 쓰지 않아야 합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'LTX Desktop은 프롬프트를 클라우드로 보냅니까?',
        answer: '그럴 수 있습니다. 텍스트 인코딩은 무료 LTX API나 내려받는 로컬 인코더 중에서 설정하며, API를 쓰면 데이터가 LTX로 전송됩니다.',
        bullets: [
          '영상 생성 자체는 로컬에서 실행.',
          'Gemini와 fal 기능은 선택 사항.',
          '익명 분석은 기본으로 켜짐.',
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
        label: 'LTX Desktop 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'LTX Desktop란?',
        anchor: 'what-is-ltx-desktop',
      },
      {
        label: '받는 방법',
        anchor: 'get-it',
      },
      {
        label: '요구 사항',
        anchor: 'requirements',
      },
      {
        label: '출처에 나온 기능',
        anchor: 'key-features',
      },
      {
        label: '적합한 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '확인하지 못한 것',
        anchor: 'who-should-not-use',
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
            text: 'LTX Desktop은 LTX 모델로 글, 이미지, 음성에서 영상을 만들고 편집하는 무료 데스크톱 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '설치하고 모델을 받은 뒤 원하는 장면을 적으면 내 그래픽 칩이 영상을 만듭니다.',
          },
        ],
        items: [
          '유지 관리: 1.3.5는 2026년 12월 24일에 출시되어 방치 경고 대상이 아닙니다.',
          '상태: 프로젝트는 베타라고 밝힙니다.',
          '라이선스: 앱은 Apache 2.0, 모델 가중치는 별도 조건.',
          '개발사: 예루살렘의 Lightricks Ltd.',
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'LTX Desktop 설치 전에',
        content: '**모델을 받기 전에 개인정보 설정과 하드웨어를 확인하십시오.**',
        items: [
          '**텍스트 인코딩.** [설치 안내](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/setup-and-settings.md)는 권장하는 무료 LTX API와 로컬 인코더 중에서 고르게 합니다. 프롬프트를 남기려면 로컬을 선택하십시오.',
          '**클라우드 기능.** [개인정보 문서](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/api-keys-and-privacy.md)에 따르면 API 기능을 쓰면 프롬프트와 미디어가 해당 서비스로 전송됩니다.',
          '**분석 데이터.** 익명 사용 데이터는 기본으로 수집되며 [텔레메트리 문서](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/TELEMETRY.md)에 끄는 방법이 있습니다.',
          '**모델 라이선스.** [LTX-2 라이선스](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)는 연 매출 1,000만 달러 이상 조직에 유료 라이선스를 요구하고 경쟁 제품 사용을 제한합니다.',
          '**대안.** 노드 방식 작업과 다른 모델은 아래 표를 참고하십시오.',
        ],
        note: '2026년 12월 25일 확인. PromptQuorum은 LTX Desktop을 실행하지 않았습니다. 법률 자문이 아닙니다.',
      },
      overview: {
        id: 'what-is-ltx-desktop',
        title: 'LTX Desktop란?',
        content: [
          '**LTX Desktop은 글, 이미지, 음성에서 영상 생성과 함께 리테이크, 연장, 영상 변환 도구를 제공합니다.** 작업은 대기열로 처리되고 결과는 라이브러리에 저장됩니다.',
          '도우미가 Gemini API나 로컬 Qwen 모델로 작업을 등록할 수 있고, 원격 모드로 같은 네트워크의 휴대전화에서 쓸 수 있습니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '받는 방법',
        content: [
          '**Windows, macOS, Linux 설치 파일은 GitHub에 있습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': '다운로드',
            '내용': '[최신 릴리스](https://github.com/Lightricks/LTX-Desktop/releases)',
          },
          {
            '항목': '가격',
            '내용': '앱은 무료. LTX API 영상 생성은 유료',
          },
          {
            '항목': '모델 접근',
            '내용': '제한된 2.5 가중치는 Hugging Face 로그인 필요',
          },
          {
            '항목': '웹사이트',
            '내용': '[ltx.io/ltx-desktop](https://ltx.io/ltx-desktop)',
          },
          {
            '항목': '소스 코드',
            '내용': '[GitHub 저장소](https://github.com/Lightricks/LTX-Desktop)',
          },
          {
            '항목': '개인정보',
            '내용': '[LTX 개인정보 처리방침](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf)',
          },
        ],
        note: '설치본은 GitHub에서 업데이트를 자동 확인하며 끌 수 있습니다.',
      },
      requirements: {
        id: 'requirements',
        itemHeadings: true,
        title: '요구 사항',
        content: [
          '**로컬 생성에는 고성능 GPU나 메모리가 큰 Mac, 그리고 100GB 이상의 여유 공간이 필요합니다.**',
        ],
        columns: [
          '요건',
          '출처 설명',
        ],
        rows: [
          {
            '요건': 'Windows',
            '출처 설명': 'NVIDIA GPU, VRAM 24GB 이상과 RAM 64GB 권장',
          },
          {
            '요건': 'Linux',
            '출처 설명': 'NVIDIA GPU, VRAM 24GB 이상 권장, RAM 32GB',
          },
          {
            '요건': 'Mac',
            '출처 설명': 'macOS 26, Apple Silicon. 최소 32GB, 전체 기능 48GB',
          },
          {
            '요건': '디스크',
            '출처 설명': '100GB 이상, 추가 구성 포함 최대 160GB',
          },
        ],
        note: '작은 카드는 일부 작업을 나눠 처리할 수 있으나, 요구 사양 미만은 권장되지 않습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처에 나온 기능',
        content: [
          '**프로젝트가 안내하는 기능이며 테스트하지 않았습니다.**',
        ],
        items: [
          '**글, 이미지, 음성에서 영상**을 로컬 모델로 생성.',
          '**리테이크와 연장**으로 기존 클립 수정.',
          '**LoRA 스타일과 영상 변환 효과.**',
          '**도우미**가 작업 등록(로컬 모델 선택 가능).',
          '**원격 접속**: 로컬 네트워크의 브라우저에서 사용.',
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자',
        items: [
          '**제작자**: 고급 NVIDIA 카드로 렌더당 요금 없이 만들려는 분.',
          '**Mac 사용자**: macOS 26과 32GB 이상.',
          '**부적합**: 그래픽 메모리가 작은 노트북과 Intel Mac.',
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-not-use',
        title: '확인하지 못한 것',
        items: [
          '**속도와 영상 품질.**',
          '**실제로 기기를 벗어나는 데이터.** 네트워크 트래픽은 관찰하지 않았습니다.',
          '**원격 접속 보안.** [설계 문서](https://github.com/Lightricks/LTX-Desktop/blob/main/docs/remote-lan.md)상 로컬 네트워크에서 암호화 없는 HTTP를 사용하므로 신뢰할 수 있는 네트워크에서만 쓰십시오.',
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
          '핵심 차이',
        ],
        rows: [
          {
            '앱': '[ComfyUI](/power-local-llm/comfyui-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '가격 / 라이선스': '무료 / GPL-3.0',
            '핵심 차이': '여러 이미지·영상 모델용 노드 기반 워크플로',
          },
          {
            '앱': '[SwarmUI](/power-local-llm/stableswarmui-review)',
            '플랫폼': 'Windows, Linux',
            '가격 / 라이선스': '무료 / MIT',
            '핵심 차이': 'ComfyUI 위의 더 간단한 웹 화면',
          },
        ],
        note: '조건은 각 프로젝트에서 확인하십시오. LTX Desktop과 비교 테스트하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'LTX Desktop은 무료입니까?',
            a: '앱은 무료 오픈소스입니다. LTX API 생성은 유료이며 대규모 조직은 유료 모델 라이선스가 필요합니다.',
          },
          {
            q: 'Mac에서 실행됩니까?',
            a: '로컬 생성에는 Apple Silicon과 macOS 26이 필요합니다. 메모리가 작은 Mac과 Intel Mac은 클라우드 기능만 쓰거나 로컬 생성이 안 됩니다.',
          },
          {
            q: 'API 키가 필요합니까?',
            a: '아닙니다. LTX 키는 선택 사항이며, 쓰지 않으면 로컬 텍스트 인코더를 내려받으십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: '하드웨어가 충분하고 노드 그래프 없이 한 앱에서 영상을 만들고 싶다면 살펴볼 만합니다. 로컬 인코더를 고르고, 원하면 분석을 끄고, 상업적 작업 전에 모델 라이선스를 읽으십시오. GPU가 작다면 다른 방법을 먼저 검토하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[LTX Desktop 저장소](https://github.com/Lightricks/LTX-Desktop): README, 설치, 개인정보, 텔레메트리 문서 (2026년 12월 25일 확인).',
          '[LTX-2 Community License](https://github.com/Lightricks/LTX-2/blob/main/LICENSE-2)와 [릴리스](https://github.com/Lightricks/LTX-Desktop/releases) (2026년 12월 25일 확인).',
          '[제품 페이지](https://ltx.io/ltx-desktop)와 [개인정보 처리방침](https://static.lightricks.com/legal/Privacy%20Policy%20-%20LTX%20Platform.pdf) (2026년 12월 25일 확인).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[ComfyUI Review](/ko/power-local-llm/comfyui-review)',
          '[SwarmUI Review](/ko/power-local-llm/stableswarmui-review)',
          '[로컬 LLM 소프트웨어 디렉터리](/ko/directory)',
        ],
      },
    },
  },
}
