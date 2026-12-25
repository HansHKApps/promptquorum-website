// Hollama Review — slug: hollama-review
// Sources read 2026-12-25, no hands-on testing: hollama.fernando.is (robots.txt allows the root only), github.com/fmaclen/hollama (README, SELF_HOSTING.md, releases, issues #147/#278, electron-builder.yml, src/lib/updates.ts). Version 0.39.0 (2026-11-20). Stale warning off.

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
    title: 'Hollama Review: Set OLLAMA_ORIGINS for the Web App',
    seoTitle: 'Hollama Review: Set OLLAMA_ORIGINS for the Web App',
    intro: 'Hollama is a free, MIT-licensed chat interface by Fernando Maclen for Ollama and OpenAI-compatible servers, usable in the browser, as a desktop app or in Docker. This review is based on the [hosted app](https://hollama.fernando.is), the repository, its releases and issue tracker, read on 25 December 2026; PromptQuorum has not installed or tested Hollama.',
    metaDescription: 'Hollama runs in your browser, but the hosted version needs OLLAMA_ORIGINS set before it can reach your Ollama. Downloads, limits and privacy points.',
    twitterDescription: 'Hollama review: what the web app needs to reach your local Ollama, where the desktop builds are and what it lacks.',
    audience: 'Ollama users who want a small chat interface without a heavy application and want to know the setup step and the limits first.',
    readTime: '6 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Hollama review',
    targetKeywords: [
      'hollama review',
      'hollama ollama',
      'hollama desktop app',
      'hollama docker',
      'ollama web ui',
      'hollama ollama_origins',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    originalSource: 'https://hollama.fernando.is',
    nugget: {
      angle: 'set OLLAMA_ORIGINS for the web app',
      fact: 'The hosted web version can only reach a local Ollama when Ollama is started with OLLAMA_ORIGINS listing hollama.fernando.is.',
      sourceUrl: 'https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md',
      readDate: '2026-12-25',
    },
    leadAnswerBlock: '**Hollama is a minimal chat interface that needs a model server: it does not run models itself.** **If you use the hosted web version with Ollama on your own computer, start Ollama with the site listed in OLLAMA_ORIGINS.**',
    quickAnswerTop: {
      en: {
        question: 'Why can Hollama\'s web version not reach my Ollama?',
        answer: 'Because Ollama only accepts browser requests from origins it has been told about. The [self-hosting guide](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md) gives the command OLLAMA_ORIGINS=https://hollama.fernando.is ollama serve for the public version.',
        bullets: [
          'The same variable is needed when a Docker server runs on a different device from Ollama.',
          'The desktop app and a local Docker container are the alternatives to the public site.',
          'No sign-up is required for the public version.',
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
        label: 'Before You Install Hollama',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Hollama?',
        anchor: 'what-is-hollama',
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
            text: 'Hollama is a simple web and desktop chat window for models served by Ollama or an OpenAI-compatible server.',
          },
          {
            type: 'plain-terms',
            text: 'You point it at your model server, then chat, attach images and keep your sessions in the browser.',
          },
        ],
        items: [
          'Current version: 0.39.0, released on 20 November 2026.',
          'Licence: MIT; maintainer: Fernando Maclen.',
          'Builds: macOS (Apple silicon and Intel), Windows, Linux archive and a Docker image.',
          'Servers: several Ollama or OpenAI-compatible connections side by side.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the repository and the hosted app\'s page; no hands-on test by PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Hollama',
        content: '**Check these points before you choose it.**',
        items: [
          'Setup: the web version needs the OLLAMA_ORIGINS setting described above.',
          'Windows: an [open issue](https://github.com/fmaclen/hollama/issues/147) tracks adding code signing to the Windows release.',
          'Documents: attaching documents for retrieval is an [open feature request](https://github.com/fmaclen/hollama/issues/278); attachments in the code are images.',
          'Public site: its page configuration includes a Plausible analytics script; we did not check the desktop builds for it.',
          'What this page adds: the origin setting, signing status and missing features in one place.',
        ],
      },
      overview: {
        id: 'what-is-hollama',
        title: 'What Is Hollama?',
        content: [
          '**Hollama\'s README describes it as a minimal LLM chat app that runs entirely in your browser.** It supports text and vision models, reasoning models, Markdown, maths notation and syntax highlighting.',
          'It also lets you pull Ollama models from the interface, edit and retry messages, set system prompts and Ollama parameters, and import or export your data.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Use the public web app, download a desktop build from GitHub, or run the Docker image.**',
        ],
        columns: ['Item', 'Details'],
        rows: [
          {
            Item: 'Website',
            Details: '[hollama.fernando.is](https://hollama.fernando.is)',
          },
          {
            Item: 'Web',
            Details: '[hollama.fernando.is](https://hollama.fernando.is), no sign-up',
          },
          {
            Item: 'Desktop',
            Details: '[GitHub releases](https://github.com/fmaclen/hollama/releases): .dmg, .exe, Linux .tar.gz',
          },
          {
            Item: 'Docker',
            Details: 'docker run --rm -d -p 4173:4173 --name hollama ghcr.io/fmaclen/hollama:latest',
          },
          {
            Item: 'Price',
            Details: 'Free; source under the MIT licence',
          },
        ],
        note: 'The Docker command and update steps are in the self-hosting guide.',
      },
      features: {
        id: 'key-features',
        title: 'Features Confirmed by the Sources',
        content: ['**The following comes from the README and repository; none of it was tested.**'],
        items: [
          'Multiple server connections with model filters and labels.',
          'A knowledge section for saved text that you can add to a session.',
          'Light and dark themes, a responsive layout and an interface in several languages.',
          'A reasoning-level control in the composer, added in version 0.38.0.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: '**Sessions, settings and server connections are stored in your browser, according to the project.** Prompts go to whichever server you configure: your own Ollama keeps them on your network, while a remote OpenAI-compatible service receives them. The source code contains an automatic check for new releases that can be switched off.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It and Who Should Not',
        items: [
          '**Good fit:** Ollama users who want a light interface for chats on one computer.',
          '**Good fit:** people who switch between a local server and an OpenAI-compatible one.',
          '**Poor fit:** if you need document search, built-in model execution or multiple user accounts.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competitors and Alternatives',
        itemHeadings: true,
        columns: ['App', 'Where it differs'],
        rows: [
          {
            App: '[Enchanted](/power-local-llm/enchanted-review)',
            'Where it differs': 'A native client for Ollama on macOS and iOS.',
          },
          {
            App: '[Msty](/power-local-llm/msty-review)',
            'Where it differs': 'A desktop app with several providers and local models, under a closed licence.',
          },
          {
            App: '[Jan](/power-local-llm/jan-review)',
            'Where it differs': 'A desktop app that runs models itself and works offline.',
          },
        ],
        note: 'Features and licences change; check each project. None was tested against Hollama.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does Hollama run models?',
            a: 'No. It sends requests to a server you provide, such as Ollama or llama.cpp with an OpenAI-compatible API.',
          },
          {
            q: 'Can I use it on a phone?',
            a: 'The layout is responsive, so a phone browser can open a server you host; there is no mobile app in the releases.',
          },
          {
            q: 'Where are my chats if I clear the browser?',
            a: 'The data lives in browser storage, so export it first; the interface has import and export functions.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Hollama is a small, readable front end for people who already run a model server. It is easiest with the desktop build or your own container; the public site works once Ollama allows its origin. If you want document chat or built-in inference, choose a larger app.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[hollama.fernando.is](https://hollama.fernando.is) — hosted app and page configuration, read 25 December 2026.',
          '[fmaclen/hollama](https://github.com/fmaclen/hollama) — features and download options.',
          '[Self-hosting guide](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md) — Docker setup and the OLLAMA_ORIGINS command.',
          '[Releases](https://github.com/fmaclen/hollama/releases) — builds of version 0.39.0, 20 November 2026.',
          '[Issue #147](https://github.com/fmaclen/hollama/issues/147) — open request for code signing on Windows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Enchanted](/power-local-llm/enchanted-review) — A native client for Ollama on macOS and iOS.',
          '[Msty](/power-local-llm/msty-review) — A desktop app with several providers and local models, under a closed licence.',
          '[Jan](/power-local-llm/jan-review) — A desktop app that runs models itself and works offline.',
          '[Local AI Software Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'Hollama Review: Set OLLAMA_ORIGINS for the Web App',
      description: 'Hollama runs in your browser, but the hosted version needs OLLAMA_ORIGINS set before it can reach your Ollama. Downloads, limits and privacy points.',
      url: 'https://www.promptquorum.com/power-local-llm/hollama-review',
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
        audienceType: 'Ollama users choosing a chat interface',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Hollama',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'Local AI chat interface',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/hollama-review',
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
          name: 'Hollama Review',
          item: 'https://www.promptquorum.com/power-local-llm/hollama-review',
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
    title: 'Hollama Review: OLLAMA_ORIGINS für die Web-App',
    seoTitle: 'Hollama Test: OLLAMA_ORIGINS für die Web-App setzen',
    intro: 'Hollama ist eine kostenlose Chat-Oberfläche unter MIT-Lizenz von Fernando Maclen für Ollama und OpenAI-kompatible Server, nutzbar im Browser, als Desktop-App oder in Docker. Diese Rezension stützt sich auf die [gehostete App](https://hollama.fernando.is), das Repository, die Releases und den Issue-Tracker, gelesen am 25. Dezember 2026; PromptQuorum hat Hollama weder installiert noch getestet.',
    metaDescription: 'Hollama läuft im Browser, doch die gehostete Version erreicht Ihr Ollama erst mit gesetztem OLLAMA_ORIGINS. Downloads, Grenzen und Datenschutzpunkte.',
    twitterDescription: 'Hollama-Rezension: was die Web-App braucht, um Ihr lokales Ollama zu erreichen, wo die Desktop-Builds liegen und was fehlt.',
    audience: 'Ollama-Nutzer, die eine kleine Chat-Oberfläche ohne schwere Anwendung suchen und Einrichtung und Grenzen vorab kennen möchten.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Hollama Test',
    targetKeywords: [
      'hollama test',
      'hollama ollama',
      'hollama desktop app',
      'hollama docker',
      'ollama web oberfläche',
      'hollama ollama_origins',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Hollama ist eine minimale Chat-Oberfläche, die einen Modellserver braucht: Modelle führt sie nicht selbst aus.** **Wenn Sie die gehostete Web-Version mit Ollama auf dem eigenen Rechner nutzen, starten Sie Ollama mit der Seite in OLLAMA_ORIGINS.**',
    quickAnswerTop: {
      de: {
        question: 'Warum erreicht die Web-Version von Hollama mein Ollama nicht?',
        answer: 'Weil Ollama Browser-Anfragen nur von bekannten Ursprüngen annimmt. Die [Anleitung zum Selbsthosten](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md) nennt für die öffentliche Version den Befehl OLLAMA_ORIGINS=https://hollama.fernando.is ollama serve.',
        bullets: [
          'Dieselbe Variable ist nötig, wenn ein Docker-Server auf einem anderen Gerät als Ollama läuft.',
          'Alternativen zur öffentlichen Seite sind die Desktop-App und ein lokaler Docker-Container.',
          'Die öffentliche Version braucht keine Anmeldung.',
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
        label: 'Bevor Sie Hollama installieren',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Hollama?',
        anchor: 'what-is-hollama',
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
            text: 'Hollama ist ein schlichtes Chatfenster im Web und am Desktop für Modelle von Ollama oder OpenAI-kompatiblen Servern.',
          },
          {
            type: 'plain-terms',
            text: 'Sie verbinden Ihren Modellserver, chatten, hängen Bilder an und behalten Ihre Sitzungen im Browser.',
          },
        ],
        items: [
          'Aktuelle Version: 0.39.0, veröffentlicht am 20. November 2026.',
          'Lizenz: MIT; Maintainer: Fernando Maclen.',
          'Builds: macOS (Apple Silicon und Intel), Windows, Linux-Archiv und Docker-Image.',
          'Server: mehrere Ollama- oder OpenAI-kompatible Verbindungen nebeneinander.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Repository und gehostete App; PromptQuorum hat nicht selbst getestet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Bevor Sie Hollama installieren',
        content: '**Prüfen Sie diese Punkte vor der Wahl.**',
        items: [
          'Einrichtung: Die Web-Version braucht die oben beschriebene OLLAMA_ORIGINS-Einstellung.',
          'Windows: Ein [offenes Issue](https://github.com/fmaclen/hollama/issues/147) verfolgt die Code-Signierung des Windows-Releases.',
          'Dokumente: Das Anhängen von Dokumenten zur Suche ist ein [offener Funktionswunsch](https://github.com/fmaclen/hollama/issues/278); Anhänge im Code sind Bilder.',
          'Öffentliche Seite: Ihre Seitenkonfiguration enthält ein Plausible-Analyseskript; die Desktop-Builds haben wir darauf nicht geprüft.',
          'Was diese Seite ergänzt: Ursprungseinstellung, Signaturstatus und fehlende Funktionen an einer Stelle.',
        ],
      },
      overview: {
        id: 'what-is-hollama',
        title: 'Was ist Hollama?',
        content: [
          '**Laut README ist Hollama eine minimale LLM-Chat-App, die vollständig im Browser läuft.** Sie unterstützt Text-, Bild- und Reasoning-Modelle, Markdown, Formelsatz und Syntaxhervorhebung.',
          'Außerdem lassen sich Ollama-Modelle aus der Oberfläche laden, Nachrichten bearbeiten und wiederholen, Systemprompts und Ollama-Parameter setzen und Daten im- oder exportieren.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezug und Installation',
        content: [
          '**Nutzen Sie die öffentliche Web-App, laden Sie einen Desktop-Build von GitHub oder starten Sie das Docker-Image.**',
        ],
        columns: ['Punkt', 'Angaben'],
        rows: [
          {
            Punkt: 'Website',
            Angaben: '[hollama.fernando.is](https://hollama.fernando.is)',
          },
          {
            Punkt: 'Web',
            Angaben: '[hollama.fernando.is](https://hollama.fernando.is), ohne Anmeldung',
          },
          {
            Punkt: 'Desktop',
            Angaben: '[GitHub-Releases](https://github.com/fmaclen/hollama/releases): .dmg, .exe, Linux .tar.gz',
          },
          {
            Punkt: 'Docker',
            Angaben: 'docker run --rm -d -p 4173:4173 --name hollama ghcr.io/fmaclen/hollama:latest',
          },
          {
            Punkt: 'Preis',
            Angaben: 'Kostenlos; Quellcode unter MIT-Lizenz',
          },
        ],
        note: 'Docker-Befehl und Update-Schritte stehen in der Anleitung zum Selbsthosten.',
      },
      features: {
        id: 'key-features',
        title: 'Funktionen laut Quellen',
        content: ['**Das Folgende stammt aus README und Repository; nichts davon wurde getestet.**'],
        items: [
          'Mehrere Serververbindungen mit Modellfiltern und Bezeichnungen.',
          'Ein Wissensbereich für gespeicherten Text, den Sie einer Sitzung hinzufügen können.',
          'Helles und dunkles Design, anpassungsfähiges Layout und mehrsprachige Oberfläche.',
          'Eine Auswahl der Reasoning-Stufe im Eingabefeld, neu in Version 0.38.0.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: '**Sitzungen, Einstellungen und Serververbindungen werden laut Projekt in Ihrem Browser gespeichert.** Prompts gehen an den konfigurierten Server: Beim eigenen Ollama bleiben sie in Ihrem Netz, ein entfernter OpenAI-kompatibler Dienst erhält sie. Der Quellcode enthält eine abschaltbare automatische Prüfung auf neue Releases.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es passt und für wen nicht',
        items: [
          '**Passt gut:** für Ollama-Nutzer, die eine leichte Oberfläche für Chats auf einem Rechner wollen.',
          '**Passt gut:** für alle, die zwischen lokalem und OpenAI-kompatiblem Server wechseln.',
          '**Passt schlecht:** wenn Sie Dokumentensuche, eigene Modellausführung oder mehrere Benutzerkonten brauchen.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Wettbewerber und Alternativen',
        itemHeadings: true,
        columns: ['App', 'Unterschied'],
        rows: [
          {
            App: '[Enchanted](/de/power-local-llm/enchanted-review)',
            Unterschied: 'Ein nativer Ollama-Client für macOS und iOS.',
          },
          {
            App: '[Msty](/de/power-local-llm/msty-review)',
            Unterschied: 'Eine Desktop-App mit mehreren Anbietern und lokalen Modellen, aber geschlossener Lizenz.',
          },
          {
            App: '[Jan](/de/power-local-llm/jan-review)',
            Unterschied: 'Eine Desktop-App, die Modelle selbst ausführt und offline arbeitet.',
          },
        ],
        note: 'Funktionen und Lizenzen ändern sich; prüfen Sie jedes Projekt. Keines wurde gegen Hollama getestet.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Führt Hollama Modelle selbst aus?',
            a: 'Nein. Es sendet Anfragen an einen Server, den Sie stellen, etwa Ollama oder llama.cpp mit OpenAI-kompatibler API.',
          },
          {
            q: 'Kann ich es auf dem Handy nutzen?',
            a: 'Das Layout passt sich an, ein Handy-Browser kann also einen selbst gehosteten Server öffnen; eine Mobil-App gibt es in den Releases nicht.',
          },
          {
            q: 'Was passiert mit den Chats, wenn ich den Browser leere?',
            a: 'Die Daten liegen im Browserspeicher; exportieren Sie sie vorher, die Oberfläche bietet Import und Export.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Hollama ist ein kleines, übersichtliches Frontend für alle, die schon einen Modellserver betreiben. Am einfachsten sind Desktop-Build oder eigener Container; die öffentliche Seite funktioniert, sobald Ollama ihren Ursprung zulässt. Wer Dokumentenchat oder eingebaute Inferenz braucht, nimmt eine größere App.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[hollama.fernando.is](https://hollama.fernando.is) — gehostete App und Seitenkonfiguration, gelesen am 25. Dezember 2026.',
          '[fmaclen/hollama](https://github.com/fmaclen/hollama) — Funktionen und Download-Möglichkeiten.',
          '[Self-hosting guide](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md) — Docker-Einrichtung und Befehl für OLLAMA_ORIGINS.',
          '[Releases](https://github.com/fmaclen/hollama/releases) — Builds der Version 0.39.0 vom 20. November 2026.',
          '[Issue #147](https://github.com/fmaclen/hollama/issues/147) — offener Wunsch nach Code-Signierung unter Windows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Enchanted](/de/power-local-llm/enchanted-review) — Ein nativer Ollama-Client für macOS und iOS.',
          '[Msty](/de/power-local-llm/msty-review) — Eine Desktop-App mit mehreren Anbietern und lokalen Modellen, aber geschlossener Lizenz.',
          '[Jan](/de/power-local-llm/jan-review) — Eine Desktop-App, die Modelle selbst ausführt und offline arbeitet.',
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
    title: 'Avis Hollama : OLLAMA_ORIGINS pour la version web',
    seoTitle: 'Avis Hollama : réglez OLLAMA_ORIGINS pour le web',
    intro: 'Hollama est une interface de discussion gratuite sous licence MIT, créée par Fernando Maclen pour Ollama et les serveurs compatibles OpenAI, utilisable dans le navigateur, en application de bureau ou avec Docker. Cet avis s’appuie sur l’[application hébergée](https://hollama.fernando.is), le dépôt, ses versions et son suivi d’incidents, consultés le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Hollama.',
    metaDescription: 'Hollama tourne dans le navigateur, mais la version hébergée ne joint votre Ollama qu’avec OLLAMA_ORIGINS. Téléchargements, limites et vie privée.',
    twitterDescription: 'Avis Hollama : ce qu’il faut pour que la version web atteigne votre Ollama local, les versions bureau et les manques.',
    audience: 'Les utilisateurs d’Ollama qui veulent une interface légère et connaître d’abord le réglage et les limites.',
    readTime: '6 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis Hollama',
    targetKeywords: [
      'hollama avis',
      'hollama ollama',
      'application hollama',
      'hollama docker',
      'interface web ollama',
      'hollama ollama_origins',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Hollama est une interface de discussion minimale qui a besoin d’un serveur de modèles : elle n’en exécute pas elle-même.** **Avec la version web hébergée et Ollama sur votre ordinateur, lancez Ollama en ajoutant le site dans OLLAMA_ORIGINS.**',
    quickAnswerTop: {
      fr: {
        question: 'Pourquoi la version web de Hollama n’atteint-elle pas mon Ollama ?',
        answer: 'Parce qu’Ollama n’accepte les requêtes du navigateur que depuis les origines autorisées. Le [guide d’auto-hébergement](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md) donne, pour la version publique, la commande OLLAMA_ORIGINS=https://hollama.fernando.is ollama serve.',
        bullets: [
          'La même variable est nécessaire si le serveur Docker tourne sur un autre appareil qu’Ollama.',
          'L’application de bureau et un conteneur Docker local remplacent le site public.',
          'La version publique ne demande aucune inscription.',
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
        label: 'Avant d’installer Hollama',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Hollama ?',
        anchor: 'what-is-hollama',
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
            text: 'Hollama est une fenêtre de discussion simple, web et bureau, pour des modèles servis par Ollama ou un serveur compatible OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Vous indiquez votre serveur, vous discutez, joignez des images et conservez vos sessions dans le navigateur.',
          },
        ],
        items: [
          'Version actuelle : 0.39.0, publiée le 20 novembre 2026.',
          'Licence : MIT ; mainteneur : Fernando Maclen.',
          'Versions : macOS (Apple Silicon et Intel), Windows, archive Linux et image Docker.',
          'Serveurs : plusieurs connexions Ollama ou compatibles OpenAI en parallèle.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur le dépôt et l’application hébergée ; aucun test par PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Hollama',
        content: '**Vérifiez ces points avant de choisir.**',
        items: [
          'Mise en route : la version web exige le réglage OLLAMA_ORIGINS décrit ci-dessus.',
          'Windows : un [ticket ouvert](https://github.com/fmaclen/hollama/issues/147) suit la signature du code de la version Windows.',
          'Documents : joindre des documents pour la recherche reste une [demande ouverte](https://github.com/fmaclen/hollama/issues/278) ; les pièces jointes du code sont des images.',
          'Site public : sa configuration contient un script de mesure d’audience Plausible ; nous ne l’avons pas vérifié dans les versions bureau.',
          'Ce que cette page apporte : le réglage d’origine, la signature et les manques réunis.',
        ],
      },
      overview: {
        id: 'what-is-hollama',
        title: 'Qu’est-ce que Hollama ?',
        content: [
          '**Le README présente Hollama comme une application de discussion LLM minimale qui fonctionne entièrement dans le navigateur.** Elle gère les modèles texte, vision et raisonnement, le Markdown, les formules et la coloration syntaxique.',
          'Elle permet aussi de télécharger des modèles Ollama depuis l’interface, de modifier et relancer des messages, de régler invites système et paramètres Ollama, et d’importer ou exporter les données.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir l’application',
        content: [
          '**Utilisez l’application web publique, téléchargez une version bureau sur GitHub ou lancez l’image Docker.**',
        ],
        columns: ['Élément', 'Détails'],
        rows: [
          {
            'Élément': 'Site web',
            Détails: '[hollama.fernando.is](https://hollama.fernando.is)',
          },
          {
            'Élément': 'Web',
            Détails: '[hollama.fernando.is](https://hollama.fernando.is), sans inscription',
          },
          {
            'Élément': 'Bureau',
            Détails: '[Versions GitHub](https://github.com/fmaclen/hollama/releases) : .dmg, .exe, .tar.gz Linux',
          },
          {
            'Élément': 'Docker',
            Détails: 'docker run --rm -d -p 4173:4173 --name hollama ghcr.io/fmaclen/hollama:latest',
          },
          {
            'Élément': 'Prix',
            Détails: 'Gratuit ; code sous licence MIT',
          },
        ],
        note: 'La commande Docker et la mise à jour figurent dans le guide d’auto-hébergement.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions confirmées par les sources',
        content: ['**Les éléments suivants viennent du README et du dépôt ; aucun n’a été testé.**'],
        items: [
          'Plusieurs connexions serveur avec filtres de modèles et étiquettes.',
          'Une rubrique connaissances pour des textes enregistrés, à ajouter à une session.',
          'Thèmes clair et sombre, mise en page adaptative et interface en plusieurs langues.',
          'Un choix du niveau de raisonnement dans la zone de saisie, ajouté en version 0.38.0.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Circulation des données et confidentialité',
        content: '**Selon le projet, sessions, réglages et connexions sont stockés dans votre navigateur.** Les invites partent vers le serveur configuré : avec votre Ollama elles restent sur votre réseau, un service distant compatible OpenAI les reçoit. Le code contient une vérification automatique des nouvelles versions, désactivable.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui non',
        items: [
          '**Adapté :** aux utilisateurs d’Ollama qui veulent une interface légère sur un ordinateur.',
          '**Adapté :** à qui alterne entre serveur local et serveur compatible OpenAI.',
          '**Peu adapté :** si vous avez besoin de recherche documentaire, d’exécution intégrée des modèles ou de comptes multiples.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concurrents et alternatives',
        itemHeadings: true,
        columns: ['Application', 'Différence'],
        rows: [
          {
            Application: '[Enchanted](/fr/power-local-llm/enchanted-review)',
            Différence: 'Un client Ollama natif pour macOS et iOS.',
          },
          {
            Application: '[Msty](/fr/power-local-llm/msty-review)',
            Différence: 'Une application de bureau multi-fournisseurs avec modèles locaux, sous licence fermée.',
          },
          {
            Application: '[Jan](/fr/power-local-llm/jan-review)',
            Différence: 'Une application de bureau qui exécute elle-même les modèles et fonctionne hors ligne.',
          },
        ],
        note: 'Fonctions et licences évoluent ; vérifiez chaque projet. Aucun n’a été testé face à Hollama.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Hollama exécute-t-il les modèles ?',
            a: 'Non. Il envoie les requêtes à un serveur que vous fournissez, comme Ollama ou llama.cpp avec une API compatible OpenAI.',
          },
          {
            q: 'Peut-on l’utiliser sur un téléphone ?',
            a: 'La mise en page s’adapte : un navigateur mobile peut ouvrir un serveur que vous hébergez ; aucune application mobile n’est publiée.',
          },
          {
            q: 'Que deviennent mes discussions si je vide le navigateur ?',
            a: 'Elles sont dans le stockage du navigateur ; exportez-les avant, l’interface propose import et export.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Hollama est une petite interface claire pour ceux qui ont déjà un serveur de modèles. La version bureau ou votre conteneur sont les plus simples ; le site public fonctionne une fois son origine autorisée par Ollama. Pour discuter avec des documents ou exécuter les modèles, choisissez une application plus complète.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[hollama.fernando.is](https://hollama.fernando.is) — application hébergée et configuration de page, consultées le 25 décembre 2026.',
          '[fmaclen/hollama](https://github.com/fmaclen/hollama) — fonctions et téléchargements.',
          '[Self-hosting guide](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md) — installation Docker et commande OLLAMA_ORIGINS.',
          '[Releases](https://github.com/fmaclen/hollama/releases) — fichiers de la version 0.39.0 du 20 novembre 2026.',
          '[Issue #147](https://github.com/fmaclen/hollama/issues/147) — demande ouverte de signature du code sous Windows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Enchanted](/fr/power-local-llm/enchanted-review) — Un client Ollama natif pour macOS et iOS.',
          '[Msty](/fr/power-local-llm/msty-review) — Une application de bureau multi-fournisseurs avec modèles locaux, sous licence fermée.',
          '[Jan](/fr/power-local-llm/jan-review) — Une application de bureau qui exécute elle-même les modèles et fonctionne hors ligne.',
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
    title: 'Análisis de Hollama: OLLAMA_ORIGINS en la web',
    seoTitle: 'Análisis de Hollama: activa OLLAMA_ORIGINS en la web',
    intro: 'Hollama es una interfaz de chat gratuita con licencia MIT, de Fernando Maclen, para Ollama y servidores compatibles con OpenAI, utilizable en el navegador, como app de escritorio o con Docker. Este análisis se basa en la [aplicación alojada](https://hollama.fernando.is), el repositorio, sus versiones y el registro de incidencias, consultados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Hollama.',
    metaDescription: 'Hollama funciona en el navegador, pero la versión alojada solo llega a tu Ollama con OLLAMA_ORIGINS. Descargas, límites y puntos de privacidad.',
    twitterDescription: 'Análisis de Hollama: qué necesita la versión web para llegar a tu Ollama local, las apps de escritorio y sus carencias.',
    audience: 'Usuarios de Ollama que buscan una interfaz ligera y quieren conocer antes el ajuste y los límites.',
    readTime: '6 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análisis de Hollama',
    targetKeywords: [
      'hollama análisis',
      'hollama ollama',
      'hollama app de escritorio',
      'hollama docker',
      'interfaz web ollama',
      'hollama ollama_origins',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Hollama es una interfaz de chat mínima que necesita un servidor de modelos: no los ejecuta por sí misma.** **Si usas la versión web alojada con Ollama en tu equipo, inicia Ollama indicando el sitio en OLLAMA_ORIGINS.**',
    quickAnswerTop: {
      es: {
        question: '¿Por qué la versión web de Hollama no llega a mi Ollama?',
        answer: 'Porque Ollama solo acepta peticiones del navegador desde orígenes autorizados. La [guía de autoalojamiento](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md) indica para la versión pública el comando OLLAMA_ORIGINS=https://hollama.fernando.is ollama serve.',
        bullets: [
          'La misma variable hace falta si el servidor Docker está en un dispositivo distinto de Ollama.',
          'La app de escritorio y un contenedor Docker local son alternativas al sitio público.',
          'La versión pública no exige registro.',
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
        label: 'Antes de instalar Hollama',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Hollama?',
        anchor: 'what-is-hollama',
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
            text: 'Hollama es una ventana de chat sencilla, web y de escritorio, para modelos servidos por Ollama o un servidor compatible con OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Indicas tu servidor de modelos, chateas, adjuntas imágenes y guardas las sesiones en el navegador.',
          },
        ],
        items: [
          'Versión actual: 0.39.0, publicada el 20 de noviembre de 2026.',
          'Licencia: MIT; responsable: Fernando Maclen.',
          'Versiones para macOS (Apple Silicon e Intel), Windows, archivo para Linux e imagen Docker.',
          'Servidores: varias conexiones de Ollama o compatibles con OpenAI a la vez.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en el repositorio y la aplicación alojada; PromptQuorum no lo ha probado.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Hollama',
        content: '**Revisa estos puntos antes de elegirlo.**',
        items: [
          'Puesta en marcha: la versión web necesita el ajuste OLLAMA_ORIGINS descrito arriba.',
          'Windows: una [incidencia abierta](https://github.com/fmaclen/hollama/issues/147) sigue la firma de código de la versión para Windows.',
          'Documentos: adjuntar documentos para buscarlos es una [petición abierta](https://github.com/fmaclen/hollama/issues/278); los adjuntos del código son imágenes.',
          'Sitio público: su configuración incluye un script de analítica Plausible; no hemos comprobado las apps de escritorio.',
          'Lo que añade esta página: el ajuste de origen, la firma y las carencias en un solo lugar.',
        ],
      },
      overview: {
        id: 'what-is-hollama',
        title: '¿Qué es Hollama?',
        content: [
          '**Según el README, Hollama es una app de chat LLM mínima que funciona por completo en el navegador.** Admite modelos de texto, visión y razonamiento, Markdown, notación matemática y resaltado de sintaxis.',
          'También permite descargar modelos de Ollama desde la interfaz, editar y repetir mensajes, fijar prompts de sistema y parámetros de Ollama, e importar o exportar los datos.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo obtenerlo',
        content: [
          '**Usa la web pública, descarga una app de escritorio en GitHub o ejecuta la imagen Docker.**',
        ],
        columns: ['Elemento', 'Detalles'],
        rows: [
          {
            Elemento: 'Sitio web',
            Detalles: '[hollama.fernando.is](https://hollama.fernando.is)',
          },
          {
            Elemento: 'Web',
            Detalles: '[hollama.fernando.is](https://hollama.fernando.is), sin registro',
          },
          {
            Elemento: 'Escritorio',
            Detalles: '[Versiones en GitHub](https://github.com/fmaclen/hollama/releases): .dmg, .exe, .tar.gz para Linux',
          },
          {
            Elemento: 'Docker',
            Detalles: 'docker run --rm -d -p 4173:4173 --name hollama ghcr.io/fmaclen/hollama:latest',
          },
          {
            Elemento: 'Precio',
            Detalles: 'Gratis; código con licencia MIT',
          },
        ],
        note: 'El comando de Docker y la actualización están en la guía de autoalojamiento.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones confirmadas por las fuentes',
        content: ['**Lo siguiente procede del README y del repositorio; nada se ha probado.**'],
        items: [
          'Varias conexiones a servidores con filtros de modelos y etiquetas.',
          'Un apartado de conocimiento con textos guardados que puedes añadir a una sesión.',
          'Temas claro y oscuro, diseño adaptable e interfaz en varios idiomas.',
          'Un selector del nivel de razonamiento en el editor, añadido en la versión 0.38.0.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: '**Según el proyecto, las sesiones, ajustes y conexiones se guardan en tu navegador.** Los prompts van al servidor que configures: con tu propio Ollama se quedan en tu red; un servicio remoto compatible con OpenAI los recibe. El código incluye una comprobación automática de versiones que puede desactivarse.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** con usuarios de Ollama que quieren una interfaz ligera en un equipo.',
          '**Encaja:** con quien alterna entre un servidor local y uno compatible con OpenAI.',
          '**No encaja:** si necesitas búsqueda en documentos, ejecutar modelos dentro de la app o varias cuentas de usuario.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Competidores y alternativas',
        itemHeadings: true,
        columns: ['Aplicación', 'En qué se diferencia'],
        rows: [
          {
            Aplicación: '[Enchanted](/es/power-local-llm/enchanted-review)',
            'En qué se diferencia': 'Un cliente nativo de Ollama para macOS e iOS.',
          },
          {
            Aplicación: '[Msty](/es/power-local-llm/msty-review)',
            'En qué se diferencia': 'Una app de escritorio con varios proveedores y modelos locales, de licencia cerrada.',
          },
          {
            Aplicación: '[Jan](/es/power-local-llm/jan-review)',
            'En qué se diferencia': 'Una app de escritorio que ejecuta los modelos y funciona sin conexión.',
          },
        ],
        note: 'Las funciones y licencias cambian; comprueba cada proyecto. Ninguno se ha probado frente a Hollama.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Hollama ejecuta modelos?',
            a: 'No. Envía las peticiones a un servidor que tú aportas, como Ollama o llama.cpp con API compatible con OpenAI.',
          },
          {
            q: '¿Puedo usarlo en el móvil?',
            a: 'El diseño se adapta, así que un navegador móvil puede abrir un servidor que alojes; no hay app móvil publicada.',
          },
          {
            q: '¿Qué pasa con mis chats si borro el navegador?',
            a: 'Están en el almacenamiento del navegador; expórtalos antes, la interfaz permite importar y exportar.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Hollama es una interfaz pequeña y clara para quien ya tiene un servidor de modelos. Lo más sencillo es la app de escritorio o tu propio contenedor; el sitio público funciona cuando Ollama autoriza su origen. Para chatear con documentos o ejecutar modelos, elige una app más completa.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[hollama.fernando.is](https://hollama.fernando.is) — aplicación alojada y configuración de la página, consultadas el 25 de diciembre de 2026.',
          '[fmaclen/hollama](https://github.com/fmaclen/hollama) — funciones y opciones de descarga.',
          '[Self-hosting guide](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md) — instalación con Docker y comando OLLAMA_ORIGINS.',
          '[Releases](https://github.com/fmaclen/hollama/releases) — archivos de la versión 0.39.0 del 20 de noviembre de 2026.',
          '[Issue #147](https://github.com/fmaclen/hollama/issues/147) — petición abierta de firma de código en Windows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Enchanted](/es/power-local-llm/enchanted-review) — Un cliente nativo de Ollama para macOS e iOS.',
          '[Msty](/es/power-local-llm/msty-review) — Una app de escritorio con varios proveedores y modelos locales, de licencia cerrada.',
          '[Jan](/es/power-local-llm/jan-review) — Una app de escritorio que ejecuta los modelos y funciona sin conexión.',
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
    title: 'Análise do Hollama: OLLAMA_ORIGINS na versão web',
    seoTitle: 'Análise do Hollama: ative OLLAMA_ORIGINS para a web',
    intro: 'O Hollama é uma interface de chat gratuita, com licença MIT, de Fernando Maclen, para o Ollama e servidores compatíveis com OpenAI, usável no navegador, como app de desktop ou com Docker. Esta análise se baseia no [app hospedado](https://hollama.fernando.is), no repositório, nas versões e nas issues, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Hollama.',
    metaDescription: 'O Hollama roda no navegador, mas a versão hospedada só alcança seu Ollama com OLLAMA_ORIGINS. Downloads, limites e os pontos de privacidade.',
    twitterDescription: 'Análise do Hollama: o que a versão web precisa para chegar ao seu Ollama local, os apps de desktop e o que falta.',
    audience: 'Usuários do Ollama que querem uma interface leve e desejam saber antes o ajuste e os limites.',
    readTime: '6 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do Hollama',
    targetKeywords: [
      'hollama análise',
      'hollama ollama',
      'hollama app desktop',
      'hollama docker',
      'interface web ollama',
      'hollama ollama_origins',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**O Hollama é uma interface de chat mínima que precisa de um servidor de modelos: ele não executa modelos.** **Se você usa a versão web hospedada com o Ollama no seu computador, inicie o Ollama com o site em OLLAMA_ORIGINS.**',
    quickAnswerTop: {
      pt: {
        question: 'Por que a versão web do Hollama não alcança meu Ollama?',
        answer: 'Porque o Ollama só aceita pedidos do navegador de origens autorizadas. O [guia de auto-hospedagem](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md) traz para a versão pública o comando OLLAMA_ORIGINS=https://hollama.fernando.is ollama serve.',
        bullets: [
          'A mesma variável é necessária quando o servidor Docker está em outro dispositivo.',
          'O app de desktop e um contêiner Docker local são alternativas ao site público.',
          'A versão pública não exige cadastro.',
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
        label: 'Antes de instalar o Hollama',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Hollama?',
        anchor: 'what-is-hollama',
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
            text: 'O Hollama é uma janela de chat simples, na web e no desktop, para modelos servidos pelo Ollama ou por um servidor compatível com OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'Você aponta o servidor de modelos, conversa, anexa imagens e guarda as sessões no navegador.',
          },
        ],
        items: [
          'Versão atual: 0.39.0, lançada em 20 de novembro de 2026.',
          'Licença: MIT; mantenedor: Fernando Maclen.',
          'Versões para macOS (Apple Silicon e Intel), Windows, arquivo para Linux e imagem Docker.',
          'Servidores: várias conexões Ollama ou compatíveis com OpenAI ao mesmo tempo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseada no repositório e no app hospedado; sem teste da PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Hollama',
        content: '**Confira estes pontos antes de escolher.**',
        items: [
          'Configuração: a versão web precisa do ajuste OLLAMA_ORIGINS descrito acima.',
          'Windows: uma [issue aberta](https://github.com/fmaclen/hollama/issues/147) acompanha a assinatura de código da versão para Windows.',
          'Documentos: anexar documentos para busca é um [pedido aberto](https://github.com/fmaclen/hollama/issues/278); os anexos no código são imagens.',
          'Site público: a configuração da página inclui um script de análise Plausible; não verificamos os apps de desktop.',
          'O que esta página acrescenta: o ajuste de origem, a assinatura e as faltas num só lugar.',
        ],
      },
      overview: {
        id: 'what-is-hollama',
        title: 'O que é o Hollama?',
        content: [
          '**Segundo o README, o Hollama é um app de chat LLM mínimo que roda inteiramente no navegador.** Ele aceita modelos de texto, visão e raciocínio, Markdown, notação matemática e destaque de sintaxe.',
          'Também permite baixar modelos do Ollama pela interface, editar e repetir mensagens, definir prompts de sistema e parâmetros do Ollama e importar ou exportar os dados.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: ['**Use a versão web pública, baixe um app de desktop no GitHub ou rode a imagem Docker.**'],
        columns: ['Item', 'Detalhes'],
        rows: [
          {
            Item: 'Site oficial',
            Detalhes: '[hollama.fernando.is](https://hollama.fernando.is)',
          },
          {
            Item: 'Web',
            Detalhes: '[hollama.fernando.is](https://hollama.fernando.is), sem cadastro',
          },
          {
            Item: 'Desktop',
            Detalhes: '[Releases no GitHub](https://github.com/fmaclen/hollama/releases): .dmg, .exe, .tar.gz para Linux',
          },
          {
            Item: 'Docker',
            Detalhes: 'docker run --rm -d -p 4173:4173 --name hollama ghcr.io/fmaclen/hollama:latest',
          },
          {
            Item: 'Preço',
            Detalhes: 'Grátis; código sob licença MIT',
          },
        ],
        note: 'O comando Docker e a atualização estão no guia de auto-hospedagem.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos confirmados pelas fontes',
        content: ['**O que segue vem do README e do repositório; nada foi testado.**'],
        items: [
          'Várias conexões de servidor com filtros de modelos e rótulos.',
          'Uma área de conhecimento com textos salvos que podem entrar numa sessão.',
          'Temas claro e escuro, layout responsivo e interface em vários idiomas.',
          'Um seletor de nível de raciocínio no campo de texto, incluído na versão 0.38.0.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: '**Segundo o projeto, sessões, ajustes e conexões ficam no seu navegador.** Os prompts vão para o servidor configurado: com o seu Ollama ficam na sua rede; um serviço remoto compatível com OpenAI os recebe. O código tem uma verificação automática de versões que pode ser desligada.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não serve',
        items: [
          '**Serve bem:** para usuários do Ollama que querem uma interface leve num computador.',
          '**Serve bem:** para quem alterna entre servidor local e compatível com OpenAI.',
          '**Não serve:** se você precisa de busca em documentos, execução de modelos no app ou várias contas de usuário.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'Concorrentes e alternativas',
        itemHeadings: true,
        columns: ['Aplicativo', 'No que difere'],
        rows: [
          {
            Aplicativo: '[Enchanted](/pt/power-local-llm/enchanted-review)',
            'No que difere': 'Um cliente nativo do Ollama para macOS e iOS.',
          },
          {
            Aplicativo: '[Msty](/pt/power-local-llm/msty-review)',
            'No que difere': 'Um app de desktop com vários provedores e modelos locais, de licença fechada.',
          },
          {
            Aplicativo: '[Jan](/pt/power-local-llm/jan-review)',
            'No que difere': 'Um app de desktop que executa os modelos e funciona offline.',
          },
        ],
        note: 'Recursos e licenças mudam; confira cada projeto. Nenhum foi testado contra o Hollama.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Hollama executa modelos?',
            a: 'Não. Ele envia pedidos a um servidor seu, como o Ollama ou o llama.cpp com API compatível com OpenAI.',
          },
          {
            q: 'Dá para usar no celular?',
            a: 'O layout se adapta, então o navegador do celular abre um servidor que você hospede; não há app móvel nas versões.',
          },
          {
            q: 'O que acontece com os chats se eu limpar o navegador?',
            a: 'Eles ficam no armazenamento do navegador; exporte antes, a interface tem importação e exportação.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O Hollama é uma interface pequena e clara para quem já tem um servidor de modelos. O mais simples é o app de desktop ou o seu contêiner; o site público funciona quando o Ollama libera a origem. Para conversar com documentos ou rodar modelos, escolha um app mais completo.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[hollama.fernando.is](https://hollama.fernando.is) — app hospedado e configuração da página, lidos em 25 de dezembro de 2026.',
          '[fmaclen/hollama](https://github.com/fmaclen/hollama) — recursos e formas de download.',
          '[Self-hosting guide](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md) — instalação com Docker e comando OLLAMA_ORIGINS.',
          '[Releases](https://github.com/fmaclen/hollama/releases) — arquivos da versão 0.39.0 de 20 de novembro de 2026.',
          '[Issue #147](https://github.com/fmaclen/hollama/issues/147) — pedido aberto de assinatura de código no Windows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Enchanted](/pt/power-local-llm/enchanted-review) — Um cliente nativo do Ollama para macOS e iOS.',
          '[Msty](/pt/power-local-llm/msty-review) — Um app de desktop com vários provedores e modelos locais, de licença fechada.',
          '[Jan](/pt/power-local-llm/jan-review) — Um app de desktop que executa os modelos e funciona offline.',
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
    title: 'Hollamaレビュー：Web版はOLLAMA_ORIGINSが必要',
    seoTitle: 'Hollamaレビュー：Web版はOLLAMA_ORIGINSが必要',
    intro: 'HollamaはFernando Maclen氏が公開するMITライセンスの無料チャット画面で、OllamaとOpenAI互換サーバーに接続します。ブラウザ、デスクトップアプリ、Dockerで利用できます。本記事は2026年12月25日に確認した[公開版アプリ](https://hollama.fernando.is)、リポジトリ、リリース、issueに基づきます。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'Hollamaはブラウザで動きますが、公開版から手元のOllamaに接続するにはOLLAMA_ORIGINSの設定が必要です。入手方法、足りない機能、プライバシーの注意点をまとめます。',
    twitterDescription: 'Hollamaレビュー：Web版で手元のOllamaに接続する条件、デスクトップ版、足りない機能。',
    audience: '軽いチャット画面を求めるOllama利用者で、必要な設定と制限を先に知りたい方。',
    readTime: '6分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Hollama レビュー',
    targetKeywords: [
      'hollama レビュー',
      'hollama ollama',
      'hollama デスクトップアプリ',
      'hollama docker',
      'ollama web ui',
      'hollama ollama_origins',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Hollamaはモデルサーバーに接続する最小限のチャット画面で、モデル自体は実行しません。** **公開版Webで手元のOllamaを使う場合は、OLLAMA_ORIGINSにこのサイトを指定してOllamaを起動します。**',
    quickAnswerTop: {
      ja: {
        question: 'HollamaのWeb版が手元のOllamaに接続できないのはなぜですか。',
        answer: 'Ollamaは許可されたオリジンからのブラウザ要求しか受け付けないためです。[セルフホストの手順](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md)は、公開版向けにOLLAMA_ORIGINS=https://hollama.fernando.is ollama serveを示しています。',
        bullets: ['Dockerサーバーが別の機器にある場合も同じ変数が必要です。', '公開サイトの代わりに、デスクトップアプリや手元のDockerコンテナも使えます。', '公開版に登録は不要です。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイック回答',
        anchor: 'quick-answer',
      },
      {
        label: 'Hollamaをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'Hollamaとは',
        anchor: 'what-is-hollama',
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
            text: 'Hollamaは、OllamaやOpenAI互換サーバーのモデルと話すためのシンプルなWeb・デスクトップ画面です。',
          },
          {
            type: 'plain-terms',
            text: '接続先を指定してチャットし、画像を添付できます。履歴はブラウザに残ります。',
          },
        ],
        items: [
          '現行版は0.39.0（2026年11月20日公開）。',
          'ライセンスはMIT。メンテナーはFernando Maclen氏。',
          'macOS（Apple SiliconとIntel）、Windows、Linux用アーカイブ、Dockerイメージを提供。',
          'OllamaまたはOpenAI互換の接続先を複数登録できます。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'リポジトリと公開版アプリに基づく記事で、PromptQuorumは検証していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Hollamaをインストールする前に',
        content: '**選ぶ前に次の点を確認してください。**',
        items: [
          '設定：Web版は上で述べたOLLAMA_ORIGINSが必要です。',
          'Windows：[未解決のissue](https://github.com/fmaclen/hollama/issues/147)でコード署名の追加が検討中です。',
          '文書：文書を添付して検索する機能は[要望として未解決](https://github.com/fmaclen/hollama/issues/278)です。コード上の添付は画像です。',
          '公開サイト：ページ設定にPlausibleの解析スクリプトがあります。デスクトップ版は確認していません。',
          '本記事の追加点：オリジン設定、署名の状況、不足機能を一か所にまとめました。',
        ],
      },
      overview: {
        id: 'what-is-hollama',
        title: 'Hollamaとは',
        content: [
          '**READMEはHollamaを、ブラウザ内だけで動く最小限のLLMチャットアプリと説明しています。** テキスト、画像、推論モデルに対応し、Markdown、数式、コード強調を表示します。',
          '画面からのOllamaモデル取得、メッセージの編集と再送、システムプロンプトやOllamaパラメータの指定、データの入出力もできます。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: ['**公開版Webを使うか、GitHubからデスクトップ版を入手するか、Dockerイメージを起動します。**'],
        columns: ['項目', '内容'],
        rows: [
          {
            '項目': '公式サイト',
            '内容': '[hollama.fernando.is](https://hollama.fernando.is)',
          },
          {
            '項目': 'Web',
            '内容': '[hollama.fernando.is](https://hollama.fernando.is)、登録不要',
          },
          {
            '項目': 'デスクトップ',
            '内容': '[GitHubリリース](https://github.com/fmaclen/hollama/releases)：.dmg、.exe、Linux用.tar.gz',
          },
          {
            '項目': 'Docker',
            '内容': 'docker run --rm -d -p 4173:4173 --name hollama ghcr.io/fmaclen/hollama:latest',
          },
          {
            '項目': '価格',
            '内容': '無料。ソースはMITライセンス',
          },
        ],
        note: 'Dockerのコマンドと更新手順はセルフホストの手順にあります。',
      },
      features: {
        id: 'key-features',
        title: '情報源で確認できる機能',
        content: ['**以下はREADMEとリポジトリの記載で、いずれも未検証です。**'],
        items: [
          'モデルの絞り込みとラベル付きで複数サーバーに接続。',
          '保存した文章を会話に追加できるナレッジ欄。',
          'ライト／ダークテーマ、可変レイアウト、多言語の画面。',
          '入力欄で推論レベルを選ぶ機能（0.38.0で追加）。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: '**プロジェクトによると、会話、設定、接続先はブラウザに保存されます。** プロンプトは設定したサーバーに送られます。自分のOllamaならネットワーク内にとどまり、外部のOpenAI互換サービスならそこに渡ります。ソースには新版の自動確認があり、無効にできます。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人・向いていない人',
        items: [
          '**向いている：**1台のパソコンで軽い画面を使いたいOllama利用者。',
          '**向いている：**ローカルサーバーとOpenAI互換サービスを切り替える人。',
          '**向いていない：**文書検索、アプリ内でのモデル実行、複数ユーザーが必要な人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '競合と代替ツール',
        itemHeadings: true,
        columns: ['アプリ', '違い'],
        rows: [
          {
            'アプリ': '[Enchanted](/ja/power-local-llm/enchanted-review)',
            '違い': 'macOSとiOS向けのネイティブOllamaクライアント。',
          },
          {
            'アプリ': '[Msty](/ja/power-local-llm/msty-review)',
            '違い': '複数プロバイダーとローカルモデルに対応するクローズドソースのデスクトップアプリ。',
          },
          {
            'アプリ': '[Jan](/ja/power-local-llm/jan-review)',
            '違い': 'モデルを自ら実行し、オフラインで使えるデスクトップアプリ。',
          },
        ],
        note: '機能やライセンスは変わるため各プロジェクトで確認してください。Hollamaとの比較テストは行っていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Hollamaはモデルを実行しますか。',
            a: 'しません。Ollamaや、OpenAI互換APIを持つllama.cppなど、用意したサーバーへ要求を送ります。',
          },
          {
            q: 'スマートフォンで使えますか。',
            a: '画面は可変なので、自分で立てたサーバーをスマホのブラウザで開けます。モバイルアプリはリリースにありません。',
          },
          {
            q: 'ブラウザを消去すると会話はどうなりますか。',
            a: 'データはブラウザの保存領域にあります。事前にエクスポートしてください。入出力機能があります。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'Hollamaは、すでにモデルサーバーを持つ人向けの小さく分かりやすい画面です。デスクトップ版か自分のコンテナが最も簡単で、公開サイトはOllama側でオリジンを許可すれば使えます。文書チャットや内蔵推論が必要なら、より大きなアプリを選んでください。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[hollama.fernando.is](https://hollama.fernando.is) — 公開版アプリとページ設定、2026年12月25日確認。',
          '[fmaclen/hollama](https://github.com/fmaclen/hollama) — 機能と入手方法。',
          '[Self-hosting guide](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md) — Dockerの設定とOLLAMA_ORIGINSのコマンド。',
          '[Releases](https://github.com/fmaclen/hollama/releases) — 2026年11月20日公開の0.39.0の配布ファイル。',
          '[Issue #147](https://github.com/fmaclen/hollama/issues/147) — Windowsのコード署名を求める未解決issue。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Enchanted](/ja/power-local-llm/enchanted-review) — macOSとiOS向けのネイティブOllamaクライアント。',
          '[Msty](/ja/power-local-llm/msty-review) — 複数プロバイダーとローカルモデルに対応するクローズドソースのデスクトップアプリ。',
          '[Jan](/ja/power-local-llm/jan-review) — モデルを自ら実行し、オフラインで使えるデスクトップアプリ。',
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
    title: 'Hollama评测：网页版需设置OLLAMA_ORIGINS',
    seoTitle: 'Hollama评测：网页版需要设置OLLAMA_ORIGINS',
    intro: 'Hollama是Fernando Maclen开发的MIT许可免费聊天界面，连接Ollama和OpenAI兼容服务，可在浏览器、桌面应用或Docker中使用。本文依据2026年12月25日查阅的[在线版应用](https://hollama.fernando.is)、代码仓库、发布版本和问题列表撰写；PromptQuorum未安装或测试过Hollama。',
    metaDescription: 'Hollama在浏览器中运行，但在线版必须先设置OLLAMA_ORIGINS才能访问本机Ollama。本文说明下载方式、功能缺口和隐私注意事项。',
    twitterDescription: 'Hollama评测：在线版访问本机Ollama的条件、桌面版下载和缺失功能。',
    audience: '想要轻量聊天界面的Ollama用户，希望先了解必需设置和限制。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Hollama 评测',
    targetKeywords: ['hollama 评测', 'hollama ollama', 'hollama 桌面应用', 'hollama docker', 'ollama 网页界面', 'hollama ollama_origins'],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Hollama是一个需要模型服务的极简聊天界面，本身不运行模型。** **如果用在线网页版连接本机Ollama，请在启动Ollama时把该网站写入OLLAMA_ORIGINS。**',
    quickAnswerTop: {
      zh: {
        question: '为什么Hollama网页版连不上我的Ollama？',
        answer: '因为Ollama只接受来自已授权来源的浏览器请求。[自托管说明](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md)给出的在线版命令是OLLAMA_ORIGINS=https://hollama.fernando.is ollama serve。',
        bullets: ['当Docker服务与Ollama不在同一设备时也需要该变量。', '桌面应用和本地Docker容器可以代替公共网站。', '在线版无需注册。'],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装Hollama之前',
        anchor: 'before-you-install',
      },
      {
        label: 'Hollama是什么？',
        anchor: 'what-is-hollama',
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
            text: 'Hollama是一个简单的网页与桌面聊天窗口，用于连接Ollama或OpenAI兼容服务上的模型。',
          },
          {
            type: 'plain-terms',
            text: '指定模型服务后即可对话、附加图片，会话保存在浏览器中。',
          },
        ],
        items: [
          '当前版本0.39.0，发布于2026年11月20日。',
          '许可证为MIT；维护者为Fernando Maclen。',
          '提供macOS（Apple芯片与Intel）、Windows、Linux压缩包和Docker镜像。',
          '可同时配置多个Ollama或OpenAI兼容连接。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据代码仓库和在线版应用撰写；PromptQuorum未实测。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装Hollama之前',
        content: '**选择之前请核对以下几点。**',
        items: [
          '设置：网页版需要上文所述的OLLAMA_ORIGINS。',
          'Windows：一个[未关闭的issue](https://github.com/fmaclen/hollama/issues/147)在跟踪为Windows版添加代码签名。',
          '文档：附加文档进行检索仍是[未解决的功能请求](https://github.com/fmaclen/hollama/issues/278)；代码中的附件是图片。',
          '公共网站：页面配置中包含Plausible统计脚本；桌面版未做检查。',
          '本页的补充：把来源设置、签名状态和缺失功能集中说明。',
        ],
      },
      overview: {
        id: 'what-is-hollama',
        title: 'Hollama是什么？',
        content: [
          '**README称Hollama是完全在浏览器中运行的极简大模型聊天应用。** 支持文本、视觉和推理模型，支持Markdown、数学公式和代码高亮。',
          '还可以在界面中下载Ollama模型、编辑并重试消息、设置系统提示词和Ollama参数，并导入导出数据。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: ['**可使用公共网页版、从GitHub下载桌面版，或运行Docker镜像。**'],
        columns: ['项目', '说明'],
        rows: [
          {
            '项目': '官方网站',
            '说明': '[hollama.fernando.is](https://hollama.fernando.is)',
          },
          {
            '项目': '网页',
            '说明': '[hollama.fernando.is](https://hollama.fernando.is)，无需注册',
          },
          {
            '项目': '桌面',
            '说明': '[GitHub发布页](https://github.com/fmaclen/hollama/releases)：.dmg、.exe、Linux .tar.gz',
          },
          {
            '项目': 'Docker',
            '说明': 'docker run --rm -d -p 4173:4173 --name hollama ghcr.io/fmaclen/hollama:latest',
          },
          {
            '项目': '价格',
            '说明': '免费；源代码为MIT许可',
          },
        ],
        note: 'Docker命令和升级步骤见自托管说明。',
      },
      features: {
        id: 'key-features',
        title: '来源可确认的功能',
        content: ['**以下内容来自README和代码仓库，均未实测。**'],
        items: ['支持多个服务连接，可筛选模型并添加标签。', '“知识”区域保存文本，可加入会话。', '浅色与深色主题、自适应布局和多语言界面。', '输入框中的推理强度控制，0.38.0版加入。'],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: '**项目说明会话、设置和服务连接保存在你的浏览器中。** 提示词发送到你配置的服务：自己的Ollama使数据留在本地网络，远程OpenAI兼容服务则会收到内容。源代码包含可关闭的新版本自动检查。',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合与不适合的人群',
        items: [
          '**适合：**在单台电脑上想用轻量界面的Ollama用户。',
          '**适合：**在本地服务和OpenAI兼容服务之间切换的人。',
          '**不适合：**需要文档检索、应用内运行模型或多用户账户的人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '竞品与替代方案',
        itemHeadings: true,
        columns: ['应用', '区别'],
        rows: [
          {
            '应用': '[Enchanted](/zh/power-local-llm/enchanted-review)',
            '区别': '面向macOS和iOS的原生Ollama客户端。',
          },
          {
            '应用': '[Msty](/zh/power-local-llm/msty-review)',
            '区别': '支持多家提供方和本地模型的闭源桌面应用。',
          },
          {
            '应用': '[Jan](/zh/power-local-llm/jan-review)',
            '区别': '自带推理、可离线使用的桌面应用。',
          },
        ],
        note: '功能和许可会变化，请查阅各项目。均未与Hollama做过对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Hollama会运行模型吗？',
            a: '不会。它把请求发送给你提供的服务，例如Ollama或带OpenAI兼容API的llama.cpp。',
          },
          {
            q: '手机上能用吗？',
            a: '界面自适应，手机浏览器可以打开你自己托管的服务；发布版本中没有手机应用。',
          },
          {
            q: '清除浏览器后聊天记录会怎样？',
            a: '数据保存在浏览器存储中，请先导出；界面提供导入和导出功能。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'Hollama适合已经有模型服务的人，是一个小而清晰的前端。用桌面版或自建容器最简单；公共网站在Ollama放行其来源后可用。需要文档对话或内置推理时，应选择功能更多的应用。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[hollama.fernando.is](https://hollama.fernando.is) — 在线版应用与页面配置，查阅于2026年12月25日。',
          '[fmaclen/hollama](https://github.com/fmaclen/hollama) — 功能与下载方式。',
          '[Self-hosting guide](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md) — Docker设置与OLLAMA_ORIGINS命令。',
          '[Releases](https://github.com/fmaclen/hollama/releases) — 2026年11月20日发布的0.39.0版安装文件。',
          '[Issue #147](https://github.com/fmaclen/hollama/issues/147) — 要求为Windows版添加代码签名的未关闭issue。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Enchanted](/zh/power-local-llm/enchanted-review) — 面向macOS和iOS的原生Ollama客户端。',
          '[Msty](/zh/power-local-llm/msty-review) — 支持多家提供方和本地模型的闭源桌面应用。',
          '[Jan](/zh/power-local-llm/jan-review) — 自带推理、可离线使用的桌面应用。',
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
    title: 'مراجعة Hollama: اضبط OLLAMA_ORIGINS لنسخة الويب',
    seoTitle: 'مراجعة Hollama: اضبط OLLAMA_ORIGINS قبل نسخة الويب',
    intro: 'Hollama واجهة محادثة مجانية برخصة MIT من Fernando Maclen لخوادم Ollama والخوادم المتوافقة مع OpenAI، تعمل في المتصفح أو كتطبيق مكتبي أو عبر Docker. تعتمد هذه المراجعة على [التطبيق المستضاف](https://hollama.fernando.is) والمستودع والإصدارات وقائمة المشكلات المقروءة في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيته أو اختباره.',
    metaDescription: 'يعمل Hollama في المتصفح، لكن النسخة المستضافة لا تصل إلى Ollama لديك إلا بضبط OLLAMA_ORIGINS. التنزيلات والحدود ونقاط الخصوصية.',
    twitterDescription: 'مراجعة Hollama: ما تحتاجه نسخة الويب للوصول إلى Ollama المحلي، ونسخ سطح المكتب، وما ينقصه.',
    audience: 'مستخدمو Ollama الذين يريدون واجهة خفيفة ومعرفة الإعداد والحدود أولًا.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Hollama',
    targetKeywords: [
      'مراجعة hollama',
      'hollama ollama',
      'تطبيق hollama المكتبي',
      'hollama docker',
      'واجهة ويب ollama',
      'hollama ollama_origins',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Hollama واجهة محادثة بسيطة تحتاج إلى خادم نماذج، فهي لا تشغّل النماذج بنفسها.** **عند استخدام نسخة الويب المستضافة مع Ollama على جهازك، شغّل Ollama مع إدراج الموقع في OLLAMA_ORIGINS.**',
    quickAnswerTop: {
      ar: {
        question: 'لماذا لا تصل نسخة الويب من Hollama إلى Ollama لديّ؟',
        answer: 'لأن Ollama لا يقبل طلبات المتصفح إلا من المصادر المسموح بها. ويذكر [دليل الاستضافة الذاتية](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md) للنسخة العامة الأمر OLLAMA_ORIGINS=https://hollama.fernando.is ollama serve.',
        bullets: [
          'يلزم المتغير نفسه إذا كان خادم Docker على جهاز غير جهاز Ollama.',
          'يمكن استخدام تطبيق سطح المكتب أو حاوية Docker محلية بدل الموقع العام.',
          'النسخة العامة لا تتطلب تسجيلًا.',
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
        label: 'قبل تثبيت Hollama',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Hollama؟',
        anchor: 'what-is-hollama',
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
            text: 'Hollama نافذة محادثة بسيطة على الويب وسطح المكتب لنماذج يقدمها Ollama أو خادم متوافق مع OpenAI.',
          },
          {
            type: 'plain-terms',
            text: 'تحدد خادم النماذج ثم تحادث وترفق الصور وتبقى جلساتك في المتصفح.',
          },
        ],
        items: [
          'الإصدار الحالي 0.39.0، صدر في 20 نوفمبر 2026.',
          'الرخصة MIT؛ والمشرف Fernando Maclen.',
          'نسخ لـ macOS (معالجات Apple وIntel) وWindows وأرشيف Linux وصورة Docker.',
          'يمكن ربط عدة خوادم Ollama أو متوافقة مع OpenAI معًا.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'مبنية على المستودع والتطبيق المستضاف دون اختبار من PromptQuorum.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Hollama',
        content: '**تحقق من هذه النقاط قبل الاختيار.**',
        items: [
          'الإعداد: تحتاج نسخة الويب إلى إعداد OLLAMA_ORIGINS المذكور أعلاه.',
          'Windows: توجد [مشكلة مفتوحة](https://github.com/fmaclen/hollama/issues/147) لإضافة التوقيع الرقمي لنسخة Windows.',
          'المستندات: إرفاق المستندات للبحث فيها [طلب ميزة مفتوح](https://github.com/fmaclen/hollama/issues/278)؛ والمرفقات في الشيفرة صور.',
          'الموقع العام: يتضمن إعداد صفحته برنامج تحليلات Plausible؛ ولم نفحص نسخ سطح المكتب.',
          'ما تضيفه هذه الصفحة: إعداد المصدر وحالة التوقيع والميزات الناقصة في مكان واحد.',
        ],
      },
      overview: {
        id: 'what-is-hollama',
        title: 'ما هو Hollama؟',
        content: [
          '**يصف ملف README تطبيق Hollama بأنه تطبيق محادثة صغير يعمل بالكامل في المتصفح.** يدعم النماذج النصية والمرئية ونماذج الاستدلال، وMarkdown والرموز الرياضية وتلوين الشيفرة.',
          'ويتيح تنزيل نماذج Ollama من الواجهة، وتعديل الرسائل وإعادة إرسالها، وضبط تعليمات النظام ومعاملات Ollama، واستيراد البيانات وتصديرها.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيفية الحصول عليه',
        content: ['**استخدم تطبيق الويب العام، أو نزّل نسخة سطح المكتب من GitHub، أو شغّل صورة Docker.**'],
        columns: ['البند', 'التفاصيل'],
        rows: [
          {
            'البند': 'الموقع الرسمي',
            'التفاصيل': '[hollama.fernando.is](https://hollama.fernando.is)',
          },
          {
            'البند': 'الويب',
            'التفاصيل': '[hollama.fernando.is](https://hollama.fernando.is) دون تسجيل',
          },
          {
            'البند': 'سطح المكتب',
            'التفاصيل': '[إصدارات GitHub](https://github.com/fmaclen/hollama/releases): ملفات dmg وexe وtar.gz لـ Linux',
          },
          {
            'البند': 'Docker',
            'التفاصيل': 'docker run --rm -d -p 4173:4173 --name hollama ghcr.io/fmaclen/hollama:latest',
          },
          {
            'البند': 'السعر',
            'التفاصيل': 'مجاني؛ الشيفرة برخصة MIT',
          },
        ],
        note: 'أمر Docker وخطوات التحديث في دليل الاستضافة الذاتية.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات تؤكدها المصادر',
        content: ['**ما يلي مأخوذ من README والمستودع ولم يُختبر.**'],
        items: [
          'عدة اتصالات بالخوادم مع ترشيح النماذج ووسمها.',
          'قسم معرفة لنصوص محفوظة يمكن إضافتها إلى الجلسة.',
          'مظهران فاتح وداكن وتخطيط متجاوب وواجهة بعدة لغات.',
          'خيار لمستوى الاستدلال في حقل الكتابة أضيف في الإصدار 0.38.0.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'تدفق البيانات والخصوصية',
        content: '**بحسب المشروع، تُخزن الجلسات والإعدادات واتصالات الخوادم في متصفحك.** وتذهب الطلبات إلى الخادم الذي تضبطه: مع Ollama الخاص بك تبقى في شبكتك، أما الخدمة البعيدة المتوافقة مع OpenAI فتستلمها. وتتضمن الشيفرة فحصًا تلقائيًا للإصدارات الجديدة يمكن إيقافه.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يصلح ولمن لا يصلح',
        items: [
          '**يناسب:** مستخدمي Ollama الذين يريدون واجهة خفيفة على جهاز واحد.',
          '**يناسب:** من يتنقل بين خادم محلي وخادم متوافق مع OpenAI.',
          '**لا يناسب:** من يحتاج بحثًا في المستندات أو تشغيل النماذج داخل التطبيق أو حسابات متعددة.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: 'المنافسون والبدائل',
        itemHeadings: true,
        columns: ['التطبيق', 'وجه الاختلاف'],
        rows: [
          {
            'التطبيق': '[Enchanted](/ar/power-local-llm/enchanted-review)',
            'وجه الاختلاف': 'عميل أصلي لـ Ollama على macOS وiOS.',
          },
          {
            'التطبيق': '[Msty](/ar/power-local-llm/msty-review)',
            'وجه الاختلاف': 'تطبيق مكتبي بعدة مزوّدين ونماذج محلية برخصة مغلقة.',
          },
          {
            'التطبيق': '[Jan](/ar/power-local-llm/jan-review)',
            'وجه الاختلاف': 'تطبيق مكتبي يشغّل النماذج بنفسه ويعمل دون اتصال.',
          },
        ],
        note: 'تتغير الميزات والرخص؛ تحقق من كل مشروع. ولم يُختبر أي منها مقابل Hollama.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يشغّل Hollama النماذج؟',
            a: 'لا. يرسل الطلبات إلى خادم توفره، مثل Ollama أو llama.cpp بواجهة متوافقة مع OpenAI.',
          },
          {
            q: 'هل يمكن استخدامه على الهاتف؟',
            a: 'التخطيط متجاوب، فيمكن لمتصفح الهاتف فتح خادم تستضيفه؛ ولا يوجد تطبيق للهاتف ضمن الإصدارات.',
          },
          {
            q: 'ماذا يحدث للمحادثات إذا مسحت بيانات المتصفح؟',
            a: 'البيانات في تخزين المتصفح، فصدّرها أولًا؛ الواجهة توفر الاستيراد والتصدير.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'Hollama واجهة صغيرة وواضحة لمن يملك خادم نماذج بالفعل. أسهل الطرق نسخة سطح المكتب أو حاويتك الخاصة؛ ويعمل الموقع العام بعد أن يسمح Ollama بمصدره. إن أردت محادثة المستندات أو الاستدلال المدمج فاختر تطبيقًا أكبر.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[hollama.fernando.is](https://hollama.fernando.is) — التطبيق المستضاف وإعداد الصفحة، قُرئا في 25 ديسمبر 2026.',
          '[fmaclen/hollama](https://github.com/fmaclen/hollama) — الميزات وطرق التنزيل.',
          '[Self-hosting guide](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md) — إعداد Docker وأمر OLLAMA_ORIGINS.',
          '[Releases](https://github.com/fmaclen/hollama/releases) — ملفات الإصدار 0.39.0 بتاريخ 20 نوفمبر 2026.',
          '[Issue #147](https://github.com/fmaclen/hollama/issues/147) — طلب مفتوح للتوقيع الرقمي على Windows.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Enchanted](/ar/power-local-llm/enchanted-review) — عميل أصلي لـ Ollama على macOS وiOS.',
          '[Msty](/ar/power-local-llm/msty-review) — تطبيق مكتبي بعدة مزوّدين ونماذج محلية برخصة مغلقة.',
          '[Jan](/ar/power-local-llm/jan-review) — تطبيق مكتبي يشغّل النماذج بنفسه ويعمل دون اتصال.',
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
    title: 'Hollama 리뷰: 웹 버전은 OLLAMA_ORIGINS 설정',
    seoTitle: 'Hollama 리뷰: 웹 버전은 OLLAMA_ORIGINS 설정 필요',
    intro: 'Hollama는 Fernando Maclen이 MIT 라이선스로 공개한 무료 채팅 화면으로, Ollama와 OpenAI 호환 서버에 연결합니다. 브라우저, 데스크톱 앱, Docker로 사용할 수 있습니다. 이 리뷰는 2026년 12월 25일에 확인한 [호스팅 앱](https://hollama.fernando.is), 저장소, 릴리스, 이슈를 바탕으로 합니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.',
    metaDescription: 'Hollama는 브라우저에서 실행되지만, 호스팅 버전이 내 Ollama에 접속하려면 OLLAMA_ORIGINS 설정이 필요합니다. 다운로드, 부족한 기능, 개인정보 관련 사항을 정리합니다.',
    twitterDescription: 'Hollama 리뷰: 웹 버전이 로컬 Ollama에 접속하는 조건, 데스크톱 빌드, 부족한 기능.',
    audience: '가벼운 채팅 화면을 원하는 Ollama 사용자 중 필수 설정과 제한을 먼저 알고 싶은 분.',
    readTime: '6분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'Hollama 리뷰',
    targetKeywords: ['hollama 리뷰', 'hollama ollama', 'hollama 데스크톱 앱', 'hollama docker', 'ollama 웹 UI', 'hollama ollama_origins'],
    current_models_mentioned: [],
    current_hardware_mentioned: ['Mac', 'Windows PC', 'Linux PC'],
    leadAnswerBlock: '**Hollama는 모델 서버가 필요한 최소한의 채팅 화면이며 모델을 직접 실행하지 않습니다.** **호스팅된 웹 버전을 내 컴퓨터의 Ollama와 쓰려면 OLLAMA_ORIGINS에 이 사이트를 지정해 Ollama를 실행합니다.**',
    quickAnswerTop: {
      ko: {
        question: 'Hollama 웹 버전이 내 Ollama에 접속하지 못하는 이유는 무엇입니까?',
        answer: 'Ollama는 허용된 출처의 브라우저 요청만 받기 때문입니다. [자체 호스팅 안내](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md)는 공개 버전용 명령으로 OLLAMA_ORIGINS=https://hollama.fernando.is ollama serve를 제시합니다.',
        bullets: [
          'Docker 서버가 Ollama와 다른 기기에 있을 때도 같은 변수가 필요합니다.',
          '공개 사이트 대신 데스크톱 앱이나 로컬 Docker 컨테이너를 쓸 수 있습니다.',
          '공개 버전은 가입이 필요 없습니다.',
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
        label: 'Hollama 설치 전에',
        anchor: 'before-you-install',
      },
      {
        label: 'Hollama란?',
        anchor: 'what-is-hollama',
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
            text: 'Hollama는 Ollama나 OpenAI 호환 서버의 모델과 대화하는 간단한 웹·데스크톱 창입니다.',
          },
          {
            type: 'plain-terms',
            text: '모델 서버를 지정해 대화하고 이미지를 첨부하며, 세션은 브라우저에 남습니다.',
          },
        ],
        items: [
          '최신 버전은 2026년 11월 20일에 출시된 0.39.0입니다.',
          '라이선스는 MIT이며 관리자는 Fernando Maclen입니다.',
          'macOS(Apple Silicon·Intel), Windows, Linux 압축 파일, Docker 이미지를 제공합니다.',
          'Ollama 또는 OpenAI 호환 연결을 여러 개 둘 수 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '저장소와 호스팅 앱을 바탕으로 했으며 PromptQuorum은 테스트하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Hollama 설치 전에',
        content: '**선택하기 전에 다음을 확인하십시오.**',
        items: [
          '설정: 웹 버전은 위에서 설명한 OLLAMA_ORIGINS가 필요합니다.',
          'Windows: [열린 이슈](https://github.com/fmaclen/hollama/issues/147)에서 코드 서명 추가를 다루고 있습니다.',
          '문서: 문서를 첨부해 검색하는 기능은 [미해결 요청](https://github.com/fmaclen/hollama/issues/278)이며, 코드상 첨부는 이미지입니다.',
          '공개 사이트: 페이지 설정에 Plausible 분석 스크립트가 있습니다. 데스크톱 빌드는 확인하지 않았습니다.',
          '이 페이지의 추가 내용: 출처 설정, 서명 상태, 없는 기능을 한곳에 모았습니다.',
        ],
      },
      overview: {
        id: 'what-is-hollama',
        title: 'Hollama란?',
        content: [
          '**README는 Hollama를 브라우저 안에서 완전히 동작하는 최소한의 LLM 채팅 앱으로 설명합니다.** 텍스트·비전·추론 모델, Markdown, 수식, 코드 강조를 지원합니다.',
          '화면에서 Ollama 모델 내려받기, 메시지 편집·재시도, 시스템 프롬프트와 Ollama 매개변수 설정, 데이터 가져오기·내보내기도 가능합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: ['**공개 웹 앱을 쓰거나 GitHub에서 데스크톱 빌드를 받거나 Docker 이미지를 실행합니다.**'],
        columns: ['항목', '내용'],
        rows: [
          {
            '항목': '공식 웹사이트',
            '내용': '[hollama.fernando.is](https://hollama.fernando.is)',
          },
          {
            '항목': '웹',
            '내용': '[hollama.fernando.is](https://hollama.fernando.is), 가입 불필요',
          },
          {
            '항목': '데스크톱',
            '내용': '[GitHub 릴리스](https://github.com/fmaclen/hollama/releases): .dmg, .exe, Linux .tar.gz',
          },
          {
            '항목': 'Docker',
            '내용': 'docker run --rm -d -p 4173:4173 --name hollama ghcr.io/fmaclen/hollama:latest',
          },
          {
            '항목': '가격',
            '내용': '무료이며 소스는 MIT 라이선스',
          },
        ],
        note: 'Docker 명령과 업데이트 방법은 자체 호스팅 안내에 있습니다.',
      },
      features: {
        id: 'key-features',
        title: '출처로 확인되는 기능',
        content: ['**아래 내용은 README와 저장소에서 가져왔으며 테스트하지 않았습니다.**'],
        items: [
          '모델 필터와 라벨이 있는 여러 서버 연결.',
          '저장한 글을 세션에 추가하는 지식 영역.',
          '밝은·어두운 테마, 반응형 배치, 다국어 화면.',
          '입력창의 추론 수준 선택(0.38.0에서 추가).',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: '**프로젝트에 따르면 세션, 설정, 서버 연결은 브라우저에 저장됩니다.** 프롬프트는 설정한 서버로 전송됩니다. 직접 운영하는 Ollama면 내 네트워크에 남고, 원격 OpenAI 호환 서비스면 그곳에 전달됩니다. 소스에는 끌 수 있는 새 버전 자동 확인 기능이 있습니다.',
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 부적합한 사용자',
        items: [
          '**적합:** 한 대의 컴퓨터에서 가벼운 화면을 원하는 Ollama 사용자.',
          '**적합:** 로컬 서버와 OpenAI 호환 서비스를 오가는 사용자.',
          '**부적합:** 문서 검색, 앱 내 모델 실행, 여러 사용자 계정이 필요한 경우.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        title: '경쟁 도구와 대안',
        itemHeadings: true,
        columns: ['앱', '차이점'],
        rows: [
          {
            '앱': '[Enchanted](/ko/power-local-llm/enchanted-review)',
            '차이점': 'macOS와 iOS용 네이티브 Ollama 클라이언트입니다.',
          },
          {
            '앱': '[Msty](/ko/power-local-llm/msty-review)',
            '차이점': '여러 제공자와 로컬 모델을 지원하는 비공개 소스 데스크톱 앱입니다.',
          },
          {
            '앱': '[Jan](/ko/power-local-llm/jan-review)',
            '차이점': '모델을 직접 실행하고 오프라인에서 쓰는 데스크톱 앱입니다.',
          },
        ],
        note: '기능과 라이선스는 바뀔 수 있으니 각 프로젝트에서 확인하십시오. Hollama와 비교 테스트는 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Hollama가 모델을 실행합니까?',
            a: '아닙니다. Ollama나 OpenAI 호환 API를 가진 llama.cpp처럼 직접 준비한 서버로 요청을 보냅니다.',
          },
          {
            q: '휴대폰에서 쓸 수 있습니까?',
            a: '화면이 반응형이라 직접 호스팅한 서버를 휴대폰 브라우저로 열 수 있습니다. 릴리스에 모바일 앱은 없습니다.',
          },
          {
            q: '브라우저를 지우면 대화는 어떻게 됩니까?',
            a: '데이터는 브라우저 저장소에 있으므로 먼저 내보내십시오. 가져오기·내보내기 기능이 있습니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'Hollama는 이미 모델 서버를 운영하는 사람을 위한 작고 명확한 화면입니다. 데스크톱 빌드나 직접 띄운 컨테이너가 가장 쉽고, 공개 사이트는 Ollama가 출처를 허용하면 동작합니다. 문서 대화나 내장 추론이 필요하면 더 큰 앱을 고르십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[hollama.fernando.is](https://hollama.fernando.is) — 호스팅 앱과 페이지 설정, 2026년 12월 25일 확인.',
          '[fmaclen/hollama](https://github.com/fmaclen/hollama) — 기능과 다운로드 방법.',
          '[Self-hosting guide](https://github.com/fmaclen/hollama/blob/main/SELF_HOSTING.md) — Docker 설정과 OLLAMA_ORIGINS 명령.',
          '[Releases](https://github.com/fmaclen/hollama/releases) — 2026년 11월 20일 자 0.39.0 배포 파일.',
          '[Issue #147](https://github.com/fmaclen/hollama/issues/147) — Windows 코드 서명을 요청하는 열린 이슈.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Enchanted](/ko/power-local-llm/enchanted-review) — macOS와 iOS용 네이티브 Ollama 클라이언트입니다.',
          '[Msty](/ko/power-local-llm/msty-review) — 여러 제공자와 로컬 모델을 지원하는 비공개 소스 데스크톱 앱입니다.',
          '[Jan](/ko/power-local-llm/jan-review) — 모델을 직접 실행하고 오프라인에서 쓰는 데스크톱 앱입니다.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
