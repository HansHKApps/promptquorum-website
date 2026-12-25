// TTS WebUI Review: many speech and music models in one local web interface
// Slug: tts-webui-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/rsxdalv/TTS-WebUI (README, LICENSE, release core-v3.0.0,
// documentation/core-rewrite, documentation/issue-triage), core/internal/gpu/gpu.go, ttswebui.com (home, installation, models).
// Fact file: docs/name-search-facts/tts-webui.md. Free; no prices, so no currency localisation. No pictures. No founder badge.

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
    theme: 'Voice, Speech & Multimodal',
    originalSource: 'https://ttswebui.com/',
    nugget: {
      angle: 'MIT code, but some model weights are non-commercial',
      fact: 'The README lists MusicGen and AudioGen weights as CC BY-NC 4.0 and names non-permissive dependencies; the website home, installation and models pages we read do not mention model licences.',
      sourceUrl: 'https://github.com/rsxdalv/TTS-WebUI#license',
      readDate: '2026-12-25',
    },
    title: 'TTS WebUI: MIT Code, but Some Models Are Non-Commercial',
    seoTitle: 'TTS WebUI: MIT Code, but Some Models Are Non-Commercial',
    intro: '[TTS WebUI](https://ttswebui.com/) is a free web interface that installs and runs text-to-speech, music and voice-conversion models on your own computer. Its code is MIT-licensed; the model weights are not all free for commercial use. This review rests on the project repository and website, read on 25 December 2026.',
    metaDescription: 'TTS WebUI runs many speech and music models locally. The code is MIT, but MusicGen and AudioGen weights are non-commercial. Install limits inside.',
    twitterDescription: 'TTS WebUI: a free local interface for many speech and music models. Check each model licence before you use the audio commercially.',
    audience: 'People who want to run text-to-speech or music models at home and need to know the licence, hardware and install limits first.',
    readTime: '5 min read',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'TTS WebUI review',
    targetKeywords: [
      'tts webui',
      'tts webui review',
      'tts-webui install',
      'tts webui license',
      'rsxdalv tts webui',
      'local text to speech web ui',
      'tts webui docker',
    ],
    current_models_mentioned: [
      'MusicGen',
      'AudioGen',
      'Bark',
      'Tortoise',
      'Kokoro',
      'XTTSv2',
    ],
    current_hardware_mentioned: [
      'NVIDIA',
      'AMD',
      'Apple Silicon',
      'Intel',
    ],
    leadAnswerBlock: '**TTS WebUI is a free, MIT-licensed web interface that runs many speech and music models on your own computer.** **Before using the audio in paid work, check the licence of the model that made it: MIT covers the project code, not every model.**',
    quickAnswerTop: {
      en: {
        question: 'Can I use TTS WebUI audio commercially?',
        answer: 'It depends on the model you pick. The project tells users that model weights have different licences, so read the licence of each model before publishing or selling its output.',
        bullets: [
          'The MIT licence applies to the codebase itself.',
          'Installed dependencies bring their own licences.',
          'The README lists the Tortoise weight licence as unknown.',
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
        label: 'What Is TTS WebUI?',
        anchor: 'what-is-tts-webui',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features',
        anchor: 'key-features',
      },
      {
        label: 'Data Flow and Safety',
        anchor: 'data-flow',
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
            text: 'TTS WebUI is one interface from which you install and run separate speech, music and voice-conversion engines on your own machine.',
          },
          {
            type: 'plain-terms',
            text: 'Instead of setting up each audio model by hand, you start one launcher and add the engines you want from a list.',
          },
        ],
        items: [
          'Current release: version 3.0.0 of 9 December 2026; the code was last updated on 23 December 2026.',
          'Each engine installs into its own Python environment from the Extensions page.',
          'Price: free, with no paid tier listed.',
          'Runs on Windows, macOS and Linux, or in Docker.',
          'Maintainer: Roberts Slisans (GitHub account rsxdalv).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum has not installed or tested TTS WebUI. Voice quality and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install TTS WebUI',
        content: '**Check three things first: model licences, your graphics card and where the files will go.**',
        items: [
          '**Not said up front:** per the [README](https://github.com/rsxdalv/TTS-WebUI#license), MusicGen and AudioGen weights are CC BY-NC 4.0 (non-commercial), and some dependencies are not permissive. The website pages we read do not mention model licences.',
          '**Hardware limit:** the [GPU list in the code](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go) offers AMD through ROCm on Linux only, next to NVIDIA, Apple M series, Intel and CPU. We found no stated minimum RAM or VRAM.',
          '**Install caveat:** the project notes say version 3.0.0 installed through winget puts the whole app into winget\'s shared Links folder. Pass `--root` with your own folder, as the [README](https://github.com/rsxdalv/TTS-WebUI#installation) shows.',
          '**Port difference:** the [website install page](https://ttswebui.com/installation/) lists Docker ports 3000 and 7770, while the [README](https://github.com/rsxdalv/TTS-WebUI#docker-setup) describes one port, 7770. Follow the README.',
          '**Open work:** the maintainer\'s [status list of 22 December 2026](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md) counts 29 open issues and says several fixes are not in a release yet and were not run with a real model or GPU.',
        ],
        note: 'Read on 25 December 2026 from the sources listed below. Licence notes here are not legal advice.',
      },
      overview: {
        id: 'what-is-tts-webui',
        title: 'What Is TTS WebUI?',
        content: [
          '**TTS WebUI is a launcher and browser interface around many open audio models.** The project names more than 30, including Bark, Tortoise, XTTSv2, Kokoro, Chatterbox, StyleTTS2, F5-TTS, MusicGen, Stable Audio, RVC and Demucs. See the [model list](https://ttswebui.com/models/).',
          'Most models are extensions that you add only when you need them. The website labels the current launcher as beta. It replaces the earlier TTS WebUI Ignition installer.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**Download it from the [GitHub release](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0) or install it with winget on Windows.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Windows (winget)',
            'How to get it': '`winget install tts-webui`',
          },
          {
            Option: 'Windows / macOS (zip)',
            'How to get it': '[Download the zip](https://github.com/rsxdalv/TTS-WebUI/releases/download/v0.0.0/tts-webui-installer.zip), extract and start it',
          },
          {
            Option: 'Linux',
            'How to get it': '[Binary](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0); run `./tts-webui launch --start`',
          },
          {
            Option: 'Docker',
            'How to get it': '[Docker setup](https://github.com/rsxdalv/TTS-WebUI#docker-setup); no engine is preinstalled',
          },
          {
            Option: 'Website',
            'How to get it': '[ttswebui.com](https://ttswebui.com/)',
          },
          {
            Option: 'Source code',
            'How to get it': '[rsxdalv/TTS-WebUI](https://github.com/rsxdalv/TTS-WebUI), MIT',
          },
          {
            Option: 'Privacy policy',
            'How to get it': 'No page found on the website',
          },
        ],
        note: 'Per the README, each model needs 2 to 8 GB of disk space on top of the app.',
      },
      features: {
        id: 'key-features',
        title: 'Features Named by the Project',
        content: [
          '**These come from the README, the release notes and the project documents; none was tested.**',
        ],
        items: [
          '**Extensions page.** Install, update and remove engines from the interface.',
          '**Speech API.** A built-in OpenAI-compatible API serves installed engines to other programs ([details](https://github.com/rsxdalv/TTS-WebUI#integrations)).',
          '**Chains and editor.** Version 3.0.0 adds a node editor for chaining audio steps and a light multitrack editor.',
          '**MCP server.** `tts-webui mcp` lets an agent request speech; the [project spec](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/MCP.md) says it has not been run against a real engine.',
          '**Pause tags.** `[pause:500]` in the text adds silence with any model served by the API; the README lists it on the main branch.',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Data Flow and Safety',
        content: [
          '**Speech generation with installed engines runs on your computer, while installs and model downloads need the internet.** Without an API key the speech API listens on your computer only, per the [README](https://github.com/rsxdalv/TTS-WebUI#integrations).',
          'Two parts can send text elsewhere if you use them: the built-in MiniMax Cloud TTS, and the Assistant tab when it is pointed at a cloud language model. The Assistant can also use LM Studio or Ollama ([design note](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/ASSISTANT.md)).',
          'Treat extensions like any program you install: the [security notes](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md) say an installed extension is trusted code that runs with your rights. The control port has no password and can install and run code, so keep it closed to your network ([README](https://github.com/rsxdalv/TTS-WebUI#installing-engines-in-docker)).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'This comes from the project documents, not from an audit; PromptQuorum has not inspected the network traffic. Clone only voices you have permission to use; the project README rules out impersonation.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'License',
          'Pick it when',
        ],
        rows: [
          {
            App: '[Voicebox](/power-local-llm/voicebox-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'MIT',
            'Pick it when': 'You want a desktop voice studio',
          },
          {
            App: '[Coqui TTS](/power-local-llm/coqui-tts-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'MPL 2.0',
            'Pick it when': 'You want a Python library to script',
          },
          {
            App: '[Izwi](/power-local-llm/izwi-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'Apache-2.0',
            'Pick it when': 'You also need transcription',
          },
          {
            App: '[VoiceStudio](/power-local-llm/voicestudio-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'AGPL-3.0, paid Pro',
            'Pick it when': 'You want dubbing and voice design',
          },
        ],
        note: 'For more options see the [voice and audio comparison](/power-local-llm/local-llm-voice-audio-compared).',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Does TTS WebUI work without a graphics card?',
            a: 'The launcher lets you pick CPU as the hardware choice. Speed depends on the engine and was not tested; large music models may be impractical without a GPU.',
          },
          {
            q: 'How do I move from the old installer?',
            a: 'Extract the new zip into a fresh folder, install your engines again, then copy your outputs, favorites, voices, data and config files over while both are stopped.',
          },
          {
            q: 'Does Docker keep installed engines after an update?',
            a: 'Not by default. Recreating the container removes engines, extensions and the download cache unless you enable the named volumes in docker-compose.yml.',
          },
          {
            q: 'Can Open WebUI or SillyTavern use it?',
            a: 'Yes, per the README: start the speech API and point the client at `http://localhost:7778/v1/audio/speech`.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'TTS WebUI suits people who want to compare many local speech and music models without setting up each repository by hand. It asks for disk space, patience with engine-by-engine installs and attention to licences. If you want one finished voice app with less to decide, a focused tool from the table above is the simpler start.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[TTS WebUI README](https://github.com/rsxdalv/TTS-WebUI): install, integrations, licences; read 25 December 2026.',
          '[Release core-v3.0.0](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0): version and release date, 9 December 2026.',
          '[ttswebui.com](https://ttswebui.com/): home, installation and model pages, read 25 December 2026.',
          '[GPU choices](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go), [security notes](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md), [install layout](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/INSTALL-LAYOUT.md) and [issue status](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md) in the repository.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Voicebox Review](/power-local-llm/voicebox-review): a local voice studio with cloning.',
          '[Coqui TTS Review](/power-local-llm/coqui-tts-review): a Python speech library.',
          '[Voice and Audio Comparison](/power-local-llm/local-llm-voice-audio-compared): reviewed tools side by side.',
          '[Local LLM Software Directory](/directory): the catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      author: authorRef(),
      headline: 'TTS WebUI: MIT Code, but Some Models Are Non-Commercial',
      description: 'TTS WebUI runs many speech and music models locally. The code is MIT, but MusicGen and AudioGen weights are non-commercial. Install limits inside.',
      url: 'https://www.promptquorum.com/power-local-llm/tts-webui-review',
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
        audienceType: 'People comparing local text-to-speech tools',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'TTS WebUI',
        },
        {
          '@type': 'Thing',
          name: 'Text-to-speech',
        },
        {
          '@type': 'Thing',
          name: 'Local AI',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/tts-webui-review',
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
          name: 'TTS WebUI Review',
          item: 'https://www.promptquorum.com/power-local-llm/tts-webui-review',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'TTS WebUI: MIT-Code, aber manche Modelle nicht kommerziell',
    seoTitle: 'TTS WebUI: MIT-Code, manche Modelle nicht kommerziell',
    intro: '[TTS WebUI](https://ttswebui.com/) ist eine kostenlose Weboberfläche, die Modelle für Sprachausgabe, Musik und Stimmumwandlung auf Ihrem eigenen Rechner installiert und ausführt. Der Code steht unter MIT-Lizenz; die Modellgewichte sind nicht alle für kommerzielle Nutzung frei. Diese Rezension stützt sich auf das Repository und die Website des Projekts, gelesen am 25. Dezember 2026.',
    metaDescription: 'TTS WebUI führt viele Sprach- und Musikmodelle lokal aus. Der Code ist MIT, die Gewichte von MusicGen und AudioGen sind aber nicht kommerziell nutzbar.',
    twitterDescription: 'TTS WebUI: kostenlose lokale Oberfläche für viele Sprach- und Musikmodelle. Prüfen Sie vor kommerzieller Nutzung jede Modelllizenz.',
    audience: 'Alle, die Sprach- oder Musikmodelle zu Hause ausführen möchten und vorher Lizenz, Hardware und Installationsgrenzen kennen wollen.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'TTS WebUI Test',
    targetKeywords: [
      'tts webui',
      'tts webui rezension',
      'tts-webui installieren',
      'tts webui lizenz',
      'rsxdalv tts webui',
      'lokale sprachausgabe weboberfläche',
      'tts webui docker',
    ],
    current_models_mentioned: [
      'MusicGen',
      'AudioGen',
      'Bark',
      'Tortoise',
      'Kokoro',
      'XTTSv2',
    ],
    current_hardware_mentioned: [
      'NVIDIA',
      'AMD',
      'Apple Silicon',
      'Intel',
    ],
    leadAnswerBlock: '**TTS WebUI ist eine kostenlose Weboberfläche unter MIT-Lizenz, die viele Sprach- und Musikmodelle auf dem eigenen Rechner ausführt.** **Prüfen Sie vor bezahlter Verwendung die Lizenz des Modells, das die Audiodatei erzeugt hat: MIT gilt für den Projektcode, nicht für jedes Modell.**',
    quickAnswerTop: {
      de: {
        question: 'Darf ich Audio aus TTS WebUI kommerziell nutzen?',
        answer: 'Das hängt vom gewählten Modell ab. Das Projekt weist darauf hin, dass Modellgewichte unterschiedliche Lizenzen haben. Lesen Sie daher die Lizenz jedes Modells, bevor Sie dessen Ausgabe veröffentlichen oder verkaufen.',
        bullets: [
          'Die MIT-Lizenz gilt für den Code selbst.',
          'Installierte Abhängigkeiten bringen eigene Lizenzen mit.',
          'Die Lizenz der Tortoise-Gewichte führt das README als unbekannt.',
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
        label: 'Was ist TTS WebUI?',
        anchor: 'what-is-tts-webui',
      },
      {
        label: 'Bezugsquelle',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen',
        anchor: 'key-features',
      },
      {
        label: 'Datenfluss und Sicherheit',
        anchor: 'data-flow',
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
            text: 'TTS WebUI ist eine Oberfläche, aus der heraus Sie einzelne Engines für Sprache, Musik und Stimmumwandlung auf dem eigenen Rechner installieren und ausführen.',
          },
          {
            type: 'plain-terms',
            text: 'Statt jedes Audiomodell von Hand einzurichten, starten Sie einen Launcher und fügen die gewünschten Engines aus einer Liste hinzu.',
          },
        ],
        items: [
          'Aktuelle Version: 3.0.0 vom 9. Dezember 2026; der Code wurde zuletzt am 23. Dezember 2026 geändert.',
          'Jede Engine wird über die Seite Extensions in eine eigene Python-Umgebung installiert.',
          'Preis: kostenlos, ein Bezahltarif ist nicht aufgeführt.',
          'Läuft unter Windows, macOS und Linux oder in Docker.',
          'Betreut von Roberts Slisans (GitHub-Konto rsxdalv).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum hat TTS WebUI weder installiert noch getestet. Stimmqualität und Tempo sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von TTS WebUI',
        content: '**Prüfen Sie zuerst drei Dinge: Modelllizenzen, Grafikkarte und Speicherort der Dateien.**',
        items: [
          '**Nicht vorab gesagt:** Laut [README](https://github.com/rsxdalv/TTS-WebUI#license) stehen die Gewichte von MusicGen und AudioGen unter CC BY-NC 4.0 (nicht kommerziell), und einige Abhängigkeiten sind nicht permissiv lizenziert. Die gelesenen Website-Seiten erwähnen Modelllizenzen nicht.',
          '**Hardwaregrenze:** Die [GPU-Liste im Code](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go) bietet AMD über ROCm nur unter Linux an, neben NVIDIA, Apple M, Intel und CPU. Einen Mindestwert für RAM oder VRAM haben wir nicht gefunden.',
          '**Hinweis zur Installation:** Laut Projektnotizen legt Version 3.0.0 bei Installation über winget die gesamte App im gemeinsamen Links-Ordner von winget ab. Geben Sie mit `--root` einen eigenen Ordner an, wie im [README](https://github.com/rsxdalv/TTS-WebUI#installation) gezeigt.',
          '**Abweichende Ports:** Die [Installationsseite der Website](https://ttswebui.com/installation/) nennt für Docker die Ports 3000 und 7770, das [README](https://github.com/rsxdalv/TTS-WebUI#docker-setup) beschreibt einen Port, 7770. Halten Sie sich an das README.',
          '**Offene Punkte:** Die [Statusliste des Betreuers vom 22. Dezember 2026](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md) zählt 29 offene Issues und nennt mehrere Korrekturen, die noch in keinem Release stecken und nicht mit echtem Modell oder GPU ausgeführt wurden.',
        ],
        note: 'Gelesen am 25. Dezember 2026 in den unten genannten Quellen. Die Lizenzhinweise sind keine Rechtsberatung.',
      },
      overview: {
        id: 'what-is-tts-webui',
        title: 'Was ist TTS WebUI?',
        content: [
          '**TTS WebUI ist ein Launcher mit Browseroberfläche für viele offene Audiomodelle.** Das Projekt nennt mehr als 30, darunter Bark, Tortoise, XTTSv2, Kokoro, Chatterbox, StyleTTS2, F5-TTS, MusicGen, Stable Audio, RVC und Demucs. Siehe die [Modellliste](https://ttswebui.com/models/).',
          'Die meisten Modelle sind Erweiterungen, die Sie nur bei Bedarf hinzufügen. Die Website kennzeichnet den aktuellen Launcher als Beta. Er ersetzt den früheren Installer TTS WebUI Ignition.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquelle',
        content: [
          '**Laden Sie das Programm aus dem [GitHub-Release](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0) oder installieren Sie es unter Windows mit winget.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Windows (winget)',
            'So erhalten Sie es': '`winget install tts-webui`',
          },
          {
            Option: 'Windows / macOS (ZIP)',
            'So erhalten Sie es': '[ZIP laden](https://github.com/rsxdalv/TTS-WebUI/releases/download/v0.0.0/tts-webui-installer.zip), entpacken und starten',
          },
          {
            Option: 'Linux',
            'So erhalten Sie es': '[Binärdatei](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0); `./tts-webui launch --start`',
          },
          {
            Option: 'Docker',
            'So erhalten Sie es': '[Docker-Anleitung](https://github.com/rsxdalv/TTS-WebUI#docker-setup); ohne vorinstallierte Engine',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[ttswebui.com](https://ttswebui.com/)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[rsxdalv/TTS-WebUI](https://github.com/rsxdalv/TTS-WebUI), MIT',
          },
          {
            Option: 'Datenschutzerklärung',
            'So erhalten Sie es': 'Keine Seite auf der Website gefunden',
          },
        ],
        note: 'Laut README braucht jedes Modell zusätzlich zur App 2 bis 8 GB Speicherplatz.',
      },
      features: {
        id: 'key-features',
        title: 'Vom Projekt genannte Funktionen',
        content: [
          '**Die Angaben stammen aus README, Release-Notizen und Projektdokumenten; nichts davon wurde getestet.**',
        ],
        items: [
          '**Seite Extensions.** Engines direkt in der Oberfläche installieren, aktualisieren und entfernen.',
          '**Sprach-API.** Eine eingebaute OpenAI-kompatible API stellt installierte Engines anderen Programmen bereit ([Details](https://github.com/rsxdalv/TTS-WebUI#integrations)).',
          '**Chains und Editor.** Version 3.0.0 bringt einen Knoten-Editor zum Verketten von Audioschritten und einen schlanken Mehrspur-Editor.',
          '**MCP-Server.** Mit `tts-webui mcp` kann ein Agent Sprache anfordern; laut [Projektspezifikation](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/MCP.md) wurde er noch nicht mit einer echten Engine ausgeführt.',
          '**Pausen-Tags.** `[pause:500]` im Text fügt bei jedem über die API bedienten Modell Stille ein; das README führt dies für den Main-Branch auf.',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Datenfluss und Sicherheit',
        content: [
          '**Die Spracherzeugung mit installierten Engines läuft auf Ihrem Rechner, Installation und Modell-Downloads brauchen Internet.** Ohne API-Schlüssel lauscht die Sprach-API laut [README](https://github.com/rsxdalv/TTS-WebUI#integrations) nur auf Ihrem Rechner.',
          'Zwei Teile können Text nach außen senden, wenn Sie sie nutzen: das eingebaute MiniMax Cloud TTS und der Tab Assistant, wenn er auf ein Cloud-Sprachmodell zeigt. Der Assistant kann auch LM Studio oder Ollama verwenden ([Entwurfsnotiz](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/ASSISTANT.md)).',
          'Behandeln Sie Erweiterungen wie jedes andere Programm: Laut [Sicherheitsnotizen](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md) ist eine installierte Erweiterung vertrauenswürdiger Code, der mit Ihren Rechten läuft. Der Steuerport hat kein Passwort und kann Code installieren und ausführen; halten Sie ihn daher für das Netzwerk geschlossen ([README](https://github.com/rsxdalv/TTS-WebUI#installing-engines-in-docker)).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Dies stammt aus den Projektdokumenten, nicht aus einer Prüfung; PromptQuorum hat den Netzwerkverkehr nicht untersucht. Klonen Sie nur Stimmen, für die Sie eine Erlaubnis haben; das README des Projekts untersagt das Nachahmen anderer Personen.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Lizenz',
          'Wählen, wenn',
        ],
        rows: [
          {
            App: '[Voicebox](/de/power-local-llm/voicebox-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'MIT',
            'Wählen, wenn': 'Sie ein Desktop-Sprachstudio wollen',
          },
          {
            App: '[Coqui TTS](/de/power-local-llm/coqui-tts-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'MPL 2.0',
            'Wählen, wenn': 'Sie eine Python-Bibliothek wollen',
          },
          {
            App: '[Izwi](/de/power-local-llm/izwi-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'Apache-2.0',
            'Wählen, wenn': 'Sie auch Transkription brauchen',
          },
          {
            App: '[VoiceStudio](/de/power-local-llm/voicestudio-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'AGPL-3.0, Pro kostet',
            'Wählen, wenn': 'Sie Dubbing und Stimmdesign wollen',
          },
        ],
        note: 'Weitere Optionen im [Vergleich für Sprache und Audio](/de/power-local-llm/local-llm-voice-audio-compared).',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Läuft TTS WebUI ohne Grafikkarte?',
            a: 'Im Launcher können Sie CPU als Hardware wählen. Das Tempo hängt von der Engine ab und wurde nicht getestet; große Musikmodelle sind ohne GPU womöglich unpraktisch.',
          },
          {
            q: 'Wie wechsle ich vom alten Installer?',
            a: 'Entpacken Sie das neue ZIP in einen neuen Ordner, installieren Sie die Engines erneut und kopieren Sie dann bei beendeten Programmen Ausgaben, Favoriten, Stimmen, Daten und Konfigurationsdateien hinüber.',
          },
          {
            q: 'Bleiben Engines bei Docker nach einem Update erhalten?',
            a: 'Standardmäßig nicht. Beim Neuerstellen des Containers gehen Engines, Erweiterungen und Download-Cache verloren, sofern Sie die benannten Volumes in docker-compose.yml nicht aktivieren.',
          },
          {
            q: 'Können Open WebUI oder SillyTavern es nutzen?',
            a: 'Laut README ja: Starten Sie die Sprach-API und tragen Sie im Client `http://localhost:7778/v1/audio/speech` ein.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'TTS WebUI passt zu allen, die viele lokale Sprach- und Musikmodelle vergleichen möchten, ohne jedes Repository von Hand einzurichten. Es verlangt Speicherplatz, Geduld bei den einzelnen Engine-Installationen und Aufmerksamkeit für Lizenzen. Wer eine fertige Sprach-App mit weniger Entscheidungen will, beginnt einfacher mit einem spezialisierten Werkzeug aus der Tabelle.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[README von TTS WebUI](https://github.com/rsxdalv/TTS-WebUI): Installation, Integrationen, Lizenzen; gelesen am 25. Dezember 2026.',
          '[Release core-v3.0.0](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0): Version und Veröffentlichung am 9. Dezember 2026.',
          '[ttswebui.com](https://ttswebui.com/): Start-, Installations- und Modellseite, gelesen am 25. Dezember 2026.',
          '[GPU-Auswahl](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go), [Sicherheitsnotizen](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md), [Installationslayout](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/INSTALL-LAYOUT.md) und [Issue-Status](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md) im Repository.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Voicebox-Rezension](/de/power-local-llm/voicebox-review): lokales Sprachstudio mit Stimmklonen.',
          '[Coqui-TTS-Rezension](/de/power-local-llm/coqui-tts-review): eine Python-Sprachbibliothek.',
          '[Vergleich Sprache und Audio](/de/power-local-llm/local-llm-voice-audio-compared): die rezensierten Werkzeuge nebeneinander.',
          '[Verzeichnis lokaler KI-Software](/de/directory): der Katalog lokaler KI-Werkzeuge.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'TTS WebUI: código MIT, pero algunos modelos no comerciales',
    seoTitle: 'TTS WebUI: código MIT, algunos modelos no comerciales',
    intro: '[TTS WebUI](https://ttswebui.com/) es una interfaz web gratuita que instala y ejecuta en tu equipo modelos de texto a voz, música y conversión de voz. Su código tiene licencia MIT, pero no todos los pesos de los modelos permiten uso comercial. Esta reseña se basa en el repositorio y la web del proyecto, consultados el 25 de diciembre de 2026.',
    metaDescription: 'TTS WebUI ejecuta muchos modelos de voz y música en local. El código es MIT, pero los pesos de MusicGen y AudioGen no permiten uso comercial.',
    twitterDescription: 'TTS WebUI: interfaz local gratuita para muchos modelos de voz y música. Revisa cada licencia antes de usar el audio con fines comerciales.',
    audience: 'Quienes quieren ejecutar modelos de voz o música en casa y conocer antes la licencia, el hardware y los límites de instalación.',
    readTime: '5 min de lectura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'reseña de TTS WebUI',
    targetKeywords: [
      'tts webui',
      'reseña tts webui',
      'instalar tts-webui',
      'licencia tts webui',
      'rsxdalv tts webui',
      'texto a voz local interfaz web',
      'tts webui docker',
    ],
    current_models_mentioned: [
      'MusicGen',
      'AudioGen',
      'Bark',
      'Tortoise',
      'Kokoro',
      'XTTSv2',
    ],
    current_hardware_mentioned: [
      'NVIDIA',
      'AMD',
      'Apple Silicon',
      'Intel',
    ],
    leadAnswerBlock: '**TTS WebUI es una interfaz web gratuita con licencia MIT que ejecuta muchos modelos de voz y música en tu propio equipo.** **Antes de usar el audio en un trabajo de pago, revisa la licencia del modelo que lo generó: la licencia MIT cubre el código del proyecto, no todos los modelos.**',
    quickAnswerTop: {
      es: {
        question: '¿Puedo usar comercialmente el audio de TTS WebUI?',
        answer: 'Depende del modelo que elijas. El proyecto advierte que los pesos de los modelos tienen licencias distintas, así que lee la de cada uno antes de publicar o vender lo que genera.',
        bullets: [
          'La licencia MIT se aplica al propio código.',
          'Las dependencias instaladas traen sus propias licencias.',
          'El README indica como desconocida la licencia de los pesos de Tortoise.',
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
        label: '¿Qué es TTS WebUI?',
        anchor: 'what-is-tts-webui',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones',
        anchor: 'key-features',
      },
      {
        label: 'Flujo de datos y seguridad',
        anchor: 'data-flow',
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
            text: 'TTS WebUI es una sola interfaz desde la que instalas y ejecutas en tu equipo motores separados de voz, música y conversión de voz.',
          },
          {
            type: 'plain-terms',
            text: 'En lugar de configurar cada modelo de audio a mano, abres un único lanzador y añades desde una lista los motores que quieras.',
          },
        ],
        items: [
          'Versión actual: 3.0.0 del 9 de diciembre de 2026; el código se actualizó por última vez el 23 de diciembre de 2026.',
          'Cada motor se instala en su propio entorno de Python desde la página Extensions.',
          'Precio: gratis, sin plan de pago anunciado.',
          'Funciona en Windows, macOS y Linux, o en Docker.',
          'Responsable: Roberts Slisans (cuenta de GitHub rsxdalv).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum no ha instalado ni probado TTS WebUI. No se evalúan la calidad de las voces ni la velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar TTS WebUI',
        content: '**Comprueba primero tres cosas: las licencias de los modelos, tu tarjeta gráfica y dónde quedarán los archivos.**',
        items: [
          '**Lo que no se dice de entrada:** según el [README](https://github.com/rsxdalv/TTS-WebUI#license), los pesos de MusicGen y AudioGen son CC BY-NC 4.0 (no comercial) y algunas dependencias no son permisivas. Las páginas de la web que consultamos no mencionan las licencias de los modelos.',
          '**Límite de hardware:** la [lista de GPU del código](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go) ofrece AMD mediante ROCm solo en Linux, junto a NVIDIA, Apple serie M, Intel y CPU. No encontramos un mínimo de RAM o VRAM.',
          '**Aviso de instalación:** según las notas del proyecto, la versión 3.0.0 instalada con winget coloca toda la aplicación en la carpeta compartida Links de winget. Indica tu carpeta con `--root`, como muestra el [README](https://github.com/rsxdalv/TTS-WebUI#installation).',
          '**Puertos distintos:** la [página de instalación de la web](https://ttswebui.com/installation/) indica los puertos de Docker 3000 y 7770, mientras que el [README](https://github.com/rsxdalv/TTS-WebUI#docker-setup) describe un solo puerto, el 7770. Sigue el README.',
          '**Trabajo pendiente:** la [lista de estado del responsable del 22 de diciembre de 2026](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md) cuenta 29 incidencias abiertas e indica que varias correcciones aún no están en ninguna versión ni se ejecutaron con un modelo o GPU reales.',
        ],
        note: 'Consultado el 25 de diciembre de 2026 en las fuentes de abajo. Las notas sobre licencias no son asesoramiento jurídico.',
      },
      overview: {
        id: 'what-is-tts-webui',
        title: '¿Qué es TTS WebUI?',
        content: [
          '**TTS WebUI es un lanzador con interfaz en el navegador para muchos modelos de audio abiertos.** El proyecto cita más de 30, entre ellos Bark, Tortoise, XTTSv2, Kokoro, Chatterbox, StyleTTS2, F5-TTS, MusicGen, Stable Audio, RVC y Demucs. Consulta la [lista de modelos](https://ttswebui.com/models/).',
          'La mayoría de los modelos son extensiones que añades solo cuando las necesitas. La web marca el lanzador actual como beta. Sustituye al antiguo instalador TTS WebUI Ignition.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**Descárgalo desde la [versión de GitHub](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0) o instálalo con winget en Windows.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            Opción: 'Windows (winget)',
            'Cómo conseguirlo': '`winget install tts-webui`',
          },
          {
            Opción: 'Windows / macOS (zip)',
            'Cómo conseguirlo': '[Descargar zip](https://github.com/rsxdalv/TTS-WebUI/releases/download/v0.0.0/tts-webui-installer.zip), extraer y abrir',
          },
          {
            Opción: 'Linux',
            'Cómo conseguirlo': '[Binario](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0); `./tts-webui launch --start`',
          },
          {
            Opción: 'Docker',
            'Cómo conseguirlo': '[Guía de Docker](https://github.com/rsxdalv/TTS-WebUI#docker-setup); sin motores preinstalados',
          },
          {
            Opción: 'Sitio web',
            'Cómo conseguirlo': '[ttswebui.com](https://ttswebui.com/)',
          },
          {
            Opción: 'Código fuente',
            'Cómo conseguirlo': '[rsxdalv/TTS-WebUI](https://github.com/rsxdalv/TTS-WebUI), MIT',
          },
          {
            Opción: 'Política de privacidad',
            'Cómo conseguirlo': 'No se encontró ninguna en la web',
          },
        ],
        note: 'Según el README, cada modelo necesita de 2 a 8 GB de disco además de la aplicación.',
      },
      features: {
        id: 'key-features',
        title: 'Funciones que indica el proyecto',
        content: [
          '**Proceden del README, las notas de versión y los documentos del proyecto; no se ha probado ninguna.**',
        ],
        items: [
          '**Página Extensions.** Instala, actualiza y quita motores desde la interfaz.',
          '**API de voz.** Una API integrada compatible con OpenAI ofrece los motores instalados a otros programas ([detalles](https://github.com/rsxdalv/TTS-WebUI#integrations)).',
          '**Cadenas y editor.** La versión 3.0.0 añade un editor de nodos para encadenar pasos de audio y un editor multipista ligero.',
          '**Servidor MCP.** `tts-webui mcp` permite que un agente pida voz; la [especificación del proyecto](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/MCP.md) dice que no se ha ejecutado con un motor real.',
          '**Etiquetas de pausa.** `[pause:500]` en el texto añade silencio con cualquier modelo servido por la API; el README lo menciona en la rama principal.',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Flujo de datos y seguridad',
        content: [
          '**La generación con los motores instalados ocurre en tu equipo, pero instalar y descargar modelos requiere Internet.** Sin clave, la API de voz solo escucha en tu equipo, según el [README](https://github.com/rsxdalv/TTS-WebUI#integrations).',
          'Dos partes pueden enviar texto fuera si las usas: MiniMax Cloud TTS, incluido, y la pestaña Assistant cuando apunta a un modelo de lenguaje en la nube. El Assistant también puede usar LM Studio u Ollama ([nota de diseño](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/ASSISTANT.md)).',
          'Trata una extensión como cualquier programa que instalas: las [notas de seguridad](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md) dicen que es código de confianza que se ejecuta con tus permisos. El puerto de control no tiene contraseña y puede instalar y ejecutar código, así que no lo abras a la red ([README](https://github.com/rsxdalv/TTS-WebUI#installing-engines-in-docker)).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Procede de los documentos del proyecto, no de una auditoría; PromptQuorum no ha inspeccionado el tráfico de red. Clona solo voces para las que tengas permiso; el README del proyecto descarta la suplantación.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licencia',
          'Elígela si',
        ],
        rows: [
          {
            App: '[Voicebox](/es/power-local-llm/voicebox-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'MIT',
            'Elígela si': 'Quieres un estudio de voz de escritorio',
          },
          {
            App: '[Coqui TTS](/es/power-local-llm/coqui-tts-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'MPL 2.0',
            'Elígela si': 'Quieres una biblioteca de Python',
          },
          {
            App: '[Izwi](/es/power-local-llm/izwi-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'Apache-2.0',
            'Elígela si': 'También necesitas transcripción',
          },
          {
            App: '[VoiceStudio](/es/power-local-llm/voicestudio-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'AGPL-3.0, Pro de pago',
            'Elígela si': 'Quieres doblaje y diseño de voces',
          },
        ],
        note: 'Para más opciones, mira la [comparativa de voz y audio](/es/power-local-llm/local-llm-voice-audio-compared).',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿TTS WebUI funciona sin tarjeta gráfica?',
            a: 'El lanzador permite elegir CPU como hardware. La velocidad depende del motor y no se ha probado; los modelos musicales grandes pueden ser poco prácticos sin GPU.',
          },
          {
            q: '¿Cómo paso desde el instalador antiguo?',
            a: 'Extrae el zip nuevo en una carpeta limpia, instala otra vez tus motores y copia después las salidas, favoritos, voces, datos y archivos de configuración con ambos programas cerrados.',
          },
          {
            q: '¿Docker conserva los motores tras actualizar?',
            a: 'No de forma predeterminada. Al recrear el contenedor se pierden motores, extensiones y caché de descargas, salvo que actives los volúmenes con nombre en docker-compose.yml.',
          },
          {
            q: '¿Pueden usarlo Open WebUI o SillyTavern?',
            a: 'Sí, según el README: inicia la API de voz y configura el cliente con `http://localhost:7778/v1/audio/speech`.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'TTS WebUI es adecuado para quien quiere comparar muchos modelos locales de voz y música sin configurar cada repositorio a mano. Exige espacio en disco, paciencia para instalar motor a motor y atención a las licencias. Si prefieres una aplicación de voz acabada y con menos decisiones, una herramienta especializada de la tabla es un comienzo más sencillo.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README de TTS WebUI](https://github.com/rsxdalv/TTS-WebUI): instalación, integraciones y licencias; consultado el 25 de diciembre de 2026.',
          '[Versión core-v3.0.0](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0): número y fecha de publicación, 9 de diciembre de 2026.',
          '[ttswebui.com](https://ttswebui.com/): portada, instalación y modelos, consultados el 25 de diciembre de 2026.',
          '[Opciones de GPU](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go), [notas de seguridad](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md), [ubicación de instalación](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/INSTALL-LAYOUT.md) y [estado de incidencias](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md) en el repositorio.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Reseña de Voicebox](/es/power-local-llm/voicebox-review): un estudio de voz local con clonación.',
          '[Reseña de Coqui TTS](/es/power-local-llm/coqui-tts-review): una biblioteca de voz en Python.',
          '[Comparativa de voz y audio](/es/power-local-llm/local-llm-voice-audio-compared): las herramientas reseñadas, juntas.',
          '[Directorio de software de IA local](/es/directory): el catálogo de herramientas de IA local.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'TTS WebUI : code MIT, certains modèles non commerciaux',
    seoTitle: 'TTS WebUI : code MIT, certains modèles non commerciaux',
    intro: '[TTS WebUI](https://ttswebui.com/) est une interface web gratuite qui installe et exécute des modèles de synthèse vocale, de musique et de conversion de voix sur votre ordinateur. Son code est sous licence MIT, mais tous les poids de modèles ne sont pas libres pour un usage commercial. Cet avis repose sur le dépôt et le site du projet, lus le 25 décembre 2026.',
    metaDescription: 'TTS WebUI exécute de nombreux modèles vocaux en local. Code MIT, mais poids de MusicGen et AudioGen non commerciaux. Limites d\'installation incluses.',
    twitterDescription: 'TTS WebUI : interface locale gratuite pour de nombreux modèles de voix et de musique. Vérifiez chaque licence avant tout usage commercial.',
    audience: 'Les personnes qui veulent exécuter des modèles vocaux ou musicaux chez elles et connaître d\'abord licences, matériel et limites d\'installation.',
    readTime: '5 min de lecture',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'avis TTS WebUI',
    targetKeywords: [
      'tts webui',
      'avis tts webui',
      'installer tts-webui',
      'licence tts webui',
      'rsxdalv tts webui',
      'synthèse vocale locale interface web',
      'tts webui docker',
    ],
    current_models_mentioned: [
      'MusicGen',
      'AudioGen',
      'Bark',
      'Tortoise',
      'Kokoro',
      'XTTSv2',
    ],
    current_hardware_mentioned: [
      'NVIDIA',
      'AMD',
      'Apple Silicon',
      'Intel',
    ],
    leadAnswerBlock: '**TTS WebUI est une interface web gratuite sous licence MIT qui exécute de nombreux modèles vocaux et musicaux sur votre ordinateur.** **Avant un usage payant de l\'audio, vérifiez la licence du modèle qui l\'a produit : la licence MIT couvre le code du projet, pas chaque modèle.**',
    quickAnswerTop: {
      fr: {
        question: 'Puis-je utiliser commercialement l\'audio de TTS WebUI ?',
        answer: 'Cela dépend du modèle choisi. Le projet signale que les poids des modèles ont des licences différentes : lisez celle de chaque modèle avant de publier ou de vendre ce qu\'il produit.',
        bullets: [
          'La licence MIT s\'applique au code lui-même.',
          'Les dépendances installées ont leurs propres licences.',
          'Le README indique la licence des poids Tortoise comme inconnue.',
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
        label: 'Avant d\'installer',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu\'est-ce que TTS WebUI ?',
        anchor: 'what-is-tts-webui',
      },
      {
        label: 'Téléchargement',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions',
        anchor: 'key-features',
      },
      {
        label: 'Flux de données et sécurité',
        anchor: 'data-flow',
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
            text: 'TTS WebUI est une interface unique depuis laquelle vous installez et exécutez sur votre machine des moteurs distincts de voix, de musique et de conversion.',
          },
          {
            type: 'plain-terms',
            text: 'Au lieu de configurer chaque modèle audio à la main, vous lancez un seul programme et ajoutez les moteurs voulus depuis une liste.',
          },
        ],
        items: [
          'Version actuelle : 3.0.0 du 9 décembre 2026 ; dernière mise à jour du code le 23 décembre 2026.',
          'Chaque moteur s\'installe dans son propre environnement Python depuis la page Extensions.',
          'Prix : gratuit, aucune offre payante indiquée.',
          'Fonctionne sous Windows, macOS et Linux, ou dans Docker.',
          'Mainteneur : Roberts Slisans (compte GitHub rsxdalv).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum n\'a ni installé ni testé TTS WebUI. La qualité des voix et la vitesse ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d\'installer TTS WebUI',
        content: '**Vérifiez d\'abord trois points : les licences des modèles, votre carte graphique et l\'emplacement des fichiers.**',
        items: [
          '**Non annoncé d\'emblée :** selon le [README](https://github.com/rsxdalv/TTS-WebUI#license), les poids de MusicGen et AudioGen sont sous CC BY-NC 4.0 (non commercial) et certaines dépendances ne sont pas permissives. Les pages du site que nous avons lues ne parlent pas des licences de modèles.',
          '**Limite matérielle :** la [liste des GPU dans le code](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go) ne propose AMD via ROCm que sous Linux, à côté de NVIDIA, Apple série M, Intel et CPU. Nous n\'avons trouvé aucun minimum de RAM ou de VRAM.',
          '**Point d\'installation :** selon les notes du projet, la version 3.0.0 installée par winget place toute l\'application dans le dossier Links partagé de winget. Indiquez votre dossier avec `--root`, comme le montre le [README](https://github.com/rsxdalv/TTS-WebUI#installation).',
          '**Ports différents :** la [page d\'installation du site](https://ttswebui.com/installation/) indique les ports Docker 3000 et 7770, alors que le [README](https://github.com/rsxdalv/TTS-WebUI#docker-setup) décrit un seul port, 7770. Suivez le README.',
          '**Travail en cours :** la [liste d\'état du mainteneur du 22 décembre 2026](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md) compte 29 tickets ouverts et précise que plusieurs correctifs ne figurent dans aucune version et n\'ont pas été exécutés avec un vrai modèle ou GPU.',
        ],
        note: 'Lu le 25 décembre 2026 dans les sources indiquées plus bas. Ces indications sur les licences ne sont pas un avis juridique.',
      },
      overview: {
        id: 'what-is-tts-webui',
        title: 'Qu\'est-ce que TTS WebUI ?',
        content: [
          '**TTS WebUI est un lanceur avec interface dans le navigateur pour de nombreux modèles audio ouverts.** Le projet en cite plus de 30, dont Bark, Tortoise, XTTSv2, Kokoro, Chatterbox, StyleTTS2, F5-TTS, MusicGen, Stable Audio, RVC et Demucs. Voir la [liste des modèles](https://ttswebui.com/models/).',
          'La plupart des modèles sont des extensions ajoutées à la demande. Le site qualifie le lanceur actuel de bêta. Il remplace l\'ancien installateur TTS WebUI Ignition.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Téléchargement',
        content: [
          '**Téléchargez-le depuis la [version GitHub](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0) ou installez-le avec winget sous Windows.**',
        ],
        columns: [
          'Option',
          'Comment l\'obtenir',
        ],
        rows: [
          {
            Option: 'Windows (winget)',
            'Comment l\'obtenir': '`winget install tts-webui`',
          },
          {
            Option: 'Windows / macOS (zip)',
            'Comment l\'obtenir': '[Télécharger le zip](https://github.com/rsxdalv/TTS-WebUI/releases/download/v0.0.0/tts-webui-installer.zip), extraire, lancer',
          },
          {
            Option: 'Linux',
            'Comment l\'obtenir': '[Binaire](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0) ; `./tts-webui launch --start`',
          },
          {
            Option: 'Docker',
            'Comment l\'obtenir': '[Guide Docker](https://github.com/rsxdalv/TTS-WebUI#docker-setup) ; aucun moteur préinstallé',
          },
          {
            Option: 'Site web',
            'Comment l\'obtenir': '[ttswebui.com](https://ttswebui.com/)',
          },
          {
            Option: 'Code source',
            'Comment l\'obtenir': '[rsxdalv/TTS-WebUI](https://github.com/rsxdalv/TTS-WebUI), MIT',
          },
          {
            Option: 'Confidentialité',
            'Comment l\'obtenir': 'Aucune page trouvée sur le site',
          },
        ],
        note: 'Selon le README, chaque modèle demande 2 à 8 Go de disque en plus de l\'application.',
      },
      features: {
        id: 'key-features',
        title: 'Fonctions annoncées par le projet',
        content: [
          '**Ces points viennent du README, des notes de version et des documents du projet ; aucun n\'a été testé.**',
        ],
        items: [
          '**Page Extensions.** Installer, mettre à jour et supprimer des moteurs depuis l\'interface.',
          '**API vocale.** Une API intégrée compatible OpenAI met les moteurs installés à disposition d\'autres programmes ([détails](https://github.com/rsxdalv/TTS-WebUI#integrations)).',
          '**Chaînes et éditeur.** La version 3.0.0 ajoute un éditeur à nœuds pour enchaîner des étapes audio et un éditeur multipiste léger.',
          '**Serveur MCP.** `tts-webui mcp` permet à un agent de demander de la voix ; la [spécification du projet](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/MCP.md) indique qu\'il n\'a pas été exécuté avec un vrai moteur.',
          '**Balises de pause.** `[pause:500]` dans le texte ajoute un silence avec tout modèle servi par l\'API ; le README le signale sur la branche principale.',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Flux de données et sécurité',
        content: [
          '**La génération avec les moteurs installés se fait sur votre ordinateur, mais les installations et téléchargements de modèles exigent Internet.** Sans clé, l\'API vocale n\'écoute que sur votre machine, selon le [README](https://github.com/rsxdalv/TTS-WebUI#integrations).',
          'Deux éléments peuvent envoyer du texte ailleurs si vous les utilisez : MiniMax Cloud TTS, intégré, et l\'onglet Assistant lorsqu\'il vise un modèle de langage dans le cloud. L\'Assistant peut aussi utiliser LM Studio ou Ollama ([note de conception](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/ASSISTANT.md)).',
          'Traitez une extension comme tout programme installé : les [notes de sécurité](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md) indiquent qu\'elle est un code de confiance exécuté avec vos droits. Le port de contrôle n\'a pas de mot de passe et peut installer et exécuter du code : ne l\'ouvrez pas au réseau ([README](https://github.com/rsxdalv/TTS-WebUI#installing-engines-in-docker)).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ces informations viennent des documents du projet et non d\'un audit ; PromptQuorum n\'a pas inspecté le trafic réseau. Ne clonez que des voix pour lesquelles vous avez une autorisation ; le README du projet exclut l\'usurpation d\'identité.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'App',
          'Plateformes',
          'Licence',
          'À choisir si',
        ],
        rows: [
          {
            App: '[Voicebox](/fr/power-local-llm/voicebox-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'MIT',
            'À choisir si': 'Vous voulez un studio vocal de bureau',
          },
          {
            App: '[Coqui TTS](/fr/power-local-llm/coqui-tts-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'MPL 2.0',
            'À choisir si': 'Vous voulez une bibliothèque Python',
          },
          {
            App: '[Izwi](/fr/power-local-llm/izwi-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'Apache-2.0',
            'À choisir si': 'Il vous faut aussi la transcription',
          },
          {
            App: '[VoiceStudio](/fr/power-local-llm/voicestudio-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'AGPL-3.0, Pro payant',
            'À choisir si': 'Vous voulez doublage et design de voix',
          },
        ],
        note: 'Pour d\'autres options, voir le [comparatif voix et audio](/fr/power-local-llm/local-llm-voice-audio-compared).',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'TTS WebUI fonctionne-t-il sans carte graphique ?',
            a: 'Le lanceur permet de choisir le CPU comme matériel. La vitesse dépend du moteur et n\'a pas été testée ; les gros modèles musicaux peuvent être peu pratiques sans GPU.',
          },
          {
            q: 'Comment quitter l\'ancien installateur ?',
            a: 'Extrayez le nouveau zip dans un dossier vierge, réinstallez vos moteurs, puis copiez sorties, favoris, voix, données et fichiers de configuration, les deux programmes étant arrêtés.',
          },
          {
            q: 'Docker conserve-t-il les moteurs après une mise à jour ?',
            a: 'Pas par défaut. Recréer le conteneur supprime moteurs, extensions et cache de téléchargement, sauf si vous activez les volumes nommés dans docker-compose.yml.',
          },
          {
            q: 'Open WebUI ou SillyTavern peuvent-ils l\'utiliser ?',
            a: 'Oui, selon le README : démarrez l\'API vocale et indiquez au client `http://localhost:7778/v1/audio/speech`.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'TTS WebUI convient à qui veut comparer de nombreux modèles locaux de voix et de musique sans configurer chaque dépôt à la main. Il demande de l\'espace disque, de la patience pour installer moteur par moteur et de l\'attention aux licences. Pour une application vocale prête à l\'emploi avec moins de choix, un outil spécialisé du tableau est un départ plus simple.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README de TTS WebUI](https://github.com/rsxdalv/TTS-WebUI) : installation, intégrations, licences ; lu le 25 décembre 2026.',
          '[Version core-v3.0.0](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0) : numéro et date de sortie, 9 décembre 2026.',
          '[ttswebui.com](https://ttswebui.com/) : accueil, installation et modèles, lus le 25 décembre 2026.',
          '[Choix des GPU](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go), [notes de sécurité](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md), [emplacement d\'installation](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/INSTALL-LAYOUT.md) et [état des tickets](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md) dans le dépôt.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Avis Voicebox](/fr/power-local-llm/voicebox-review) : un studio vocal local avec clonage.',
          '[Avis Coqui TTS](/fr/power-local-llm/coqui-tts-review) : une bibliothèque vocale Python.',
          '[Comparatif voix et audio](/fr/power-local-llm/local-llm-voice-audio-compared) : les outils évalués côte à côte.',
          '[Annuaire des logiciels d\'IA locale](/fr/directory) : le catalogue des outils d\'IA locale.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'TTS WebUI:コードはMIT、一部モデルは非商用',
    seoTitle: 'TTS WebUI:コードはMITでも一部モデルは非商用利用のみ',
    intro: '[TTS WebUI](https://ttswebui.com/)は、音声合成・音楽生成・声質変換のモデルを自分のPCにインストールして実行する無料のWebインターフェースです。コードはMITライセンスですが、すべてのモデルの重みが商用利用できるわけではありません。本レビューはプロジェクトのリポジトリとWebサイトに基づきます(2026年12月25日に確認)。',
    metaDescription: 'TTS WebUIは多数の音声・音楽モデルをローカル実行できます。コードはMITですが、MusicGenとAudioGenの重みは非商用限定です。導入前の制限も解説。',
    twitterDescription: 'TTS WebUIは多数の音声・音楽モデルを扱う無料のローカルUIです。商用利用の前に各モデルのライセンスを確認してください。',
    audience: '自宅で音声や音楽のモデルを動かしたい方で、先にライセンス、ハードウェア、導入の制限を知りたい方。',
    readTime: '5分で読める',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'TTS WebUI レビュー',
    targetKeywords: [
      'tts webui',
      'tts webui レビュー',
      'tts-webui インストール',
      'tts webui ライセンス',
      'rsxdalv tts webui',
      'ローカル 音声合成 webui',
      'tts webui docker',
    ],
    current_models_mentioned: [
      'MusicGen',
      'AudioGen',
      'Bark',
      'Tortoise',
      'Kokoro',
      'XTTSv2',
    ],
    current_hardware_mentioned: [
      'NVIDIA',
      'AMD',
      'Apple Silicon',
      'Intel',
    ],
    leadAnswerBlock: '**TTS WebUIは、多数の音声・音楽モデルを自分のPCで実行する、MITライセンスの無料Webインターフェースです。** **有償の仕事で音声を使う前に、生成に使ったモデルのライセンスを確認してください。MITが対象とするのはプロジェクトのコードで、すべてのモデルではありません。**',
    quickAnswerTop: {
      ja: {
        question: 'TTS WebUIで作った音声は商用利用できますか?',
        answer: '使うモデルによります。プロジェクトは、モデルの重みごとにライセンスが異なると注意しています。出力を公開や販売する前に、各モデルのライセンスを読んでください。',
        bullets: [
          'MITライセンスはコードベース自体に適用されます。',
          'インストールされる依存ライブラリには個別のライセンスがあります。',
          'READMEはTortoiseの重みのライセンスを「不明」としています。',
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
        label: 'インストール前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'TTS WebUIとは',
        anchor: 'what-is-tts-webui',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '主な機能',
        anchor: 'key-features',
      },
      {
        label: 'データの流れと安全性',
        anchor: 'data-flow',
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
            text: 'TTS WebUIは、音声・音楽・声質変換の各エンジンを自分のPCにインストールして実行できる1つの画面です。',
          },
          {
            type: 'plain-terms',
            text: '音声モデルを1つずつ手作業で設定する代わりに、ランチャーを起動して一覧から必要なエンジンを追加します。',
          },
        ],
        items: [
          '最新版は2026年12月9日の3.0.0で、コードの最終更新は2026年12月23日です。',
          '各エンジンはExtensionsページから専用のPython環境にインストールします。',
          '価格は無料で、有料プランの記載はありません。',
          'Windows、macOS、Linux、またはDockerで動作します。',
          'メンテナーはRoberts Slisans氏(GitHubアカウント rsxdalv)です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorumはTTS WebUIをインストールもテストもしていません。音質と速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'TTS WebUIをインストールする前に',
        content: '**最初にモデルのライセンス、グラフィックカード、ファイルの保存先の3点を確認してください。**',
        items: [
          '**最初は示されない点:** [README](https://github.com/rsxdalv/TTS-WebUI#license)によると、MusicGenとAudioGenの重みはCC BY-NC 4.0(非商用)で、一部の依存ライブラリも寛容型ライセンスではありません。確認したWebサイトのページはモデルのライセンスに触れていません。',
          '**ハードウェアの制限:** [コード内のGPU一覧](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go)では、AMD(ROCm)はLinuxのみです。ほかにNVIDIA、Apple Mシリーズ、Intel、CPUを選べます。必要なRAMやVRAMの下限の記載は見つかりませんでした。',
          '**導入時の注意:** プロジェクトの記録では、3.0.0をwingetで入れると、アプリ全体がwinget共有のLinksフォルダーに置かれます。[README](https://github.com/rsxdalv/TTS-WebUI#installation)のとおり`--root`で保存先を指定してください。',
          '**ポートの違い:** [Webサイトのインストールページ](https://ttswebui.com/installation/)はDockerのポートを3000と7770としていますが、[README](https://github.com/rsxdalv/TTS-WebUI#docker-setup)は7770の1つと説明しています。READMEに従ってください。',
          '**未解決の作業:** [2026年12月22日付のメンテナーの状況一覧](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md)では未解決のIssueが29件で、いくつかの修正は未リリースかつ実際のモデルやGPUで未実行とされています。',
        ],
        note: '下記の出典を2026年12月25日に確認しました。ライセンスの説明は法的助言ではありません。',
      },
      overview: {
        id: 'what-is-tts-webui',
        title: 'TTS WebUIとは',
        content: [
          '**TTS WebUIは、多数のオープンな音声系モデルをブラウザーで扱うためのランチャー兼UIです。** プロジェクトはBark、Tortoise、XTTSv2、Kokoro、Chatterbox、StyleTTS2、F5-TTS、MusicGen、Stable Audio、RVC、Demucsなど30以上を挙げています([モデル一覧](https://ttswebui.com/models/))。',
          '多くのモデルは必要なときに追加する拡張機能です。Webサイトは現行ランチャーをベータ版としています。以前のインストーラーTTS WebUI Ignitionの後継です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**[GitHubのリリース](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0)から入手するか、Windowsではwingetでインストールします。**',
        ],
        columns: [
          '方法',
          '入手手順',
        ],
        rows: [
          {
            '方法': 'Windows(winget)',
            '入手手順': '`winget install tts-webui`',
          },
          {
            '方法': 'Windows / macOS(zip)',
            '入手手順': '[zipを取得](https://github.com/rsxdalv/TTS-WebUI/releases/download/v0.0.0/tts-webui-installer.zip)し、展開して起動',
          },
          {
            '方法': 'Linux',
            '入手手順': '[バイナリ](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0)で `./tts-webui launch --start`',
          },
          {
            '方法': 'Docker',
            '入手手順': '[Docker手順](https://github.com/rsxdalv/TTS-WebUI#docker-setup)。エンジンは未同梱',
          },
          {
            '方法': 'Webサイト',
            '入手手順': '[ttswebui.com](https://ttswebui.com/)',
          },
          {
            '方法': 'ソースコード',
            '入手手順': '[rsxdalv/TTS-WebUI](https://github.com/rsxdalv/TTS-WebUI)、MIT',
          },
          {
            '方法': 'プライバシーポリシー',
            '入手手順': 'Webサイトにページは見つからず',
          },
        ],
        note: 'READMEによると、アプリとは別に1モデルあたり2〜8 GBのディスク容量が必要です。',
      },
      features: {
        id: 'key-features',
        title: 'プロジェクトが挙げる機能',
        content: [
          '**README、リリースノート、プロジェクト文書に基づきます。いずれもテストしていません。**',
        ],
        items: [
          '**Extensionsページ。** 画面上でエンジンの追加、更新、削除ができます。',
          '**音声API。** OpenAI互換のAPIを内蔵し、インストール済みエンジンを他のソフトから使えます([詳細](https://github.com/rsxdalv/TTS-WebUI#integrations))。',
          '**チェーンとエディター。** 3.0.0では音声処理をつなぐノードエディターと軽量なマルチトラックエディターが加わりました。',
          '**MCPサーバー。** `tts-webui mcp`でエージェントが音声生成を依頼できます。[プロジェクトの仕様書](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/MCP.md)は実際のエンジンでは未実行としています。',
          '**ポーズタグ。** 文章に`[pause:500]`を入れると、API経由のどのモデルでも無音が入ります(READMEはmainブランチの機能として記載)。',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'データの流れと安全性',
        content: [
          '**インストール済みエンジンでの生成は自分のPCで行われますが、インストールとモデル取得にはインターネットが必要です。** [README](https://github.com/rsxdalv/TTS-WebUI#integrations)によると、APIキーがない場合、音声APIは自分のPCからの接続だけを受け付けます。',
          '使うと文章が外部に送られる可能性があるのは2つです。内蔵のMiniMax Cloud TTSと、クラウドの言語モデルを指定したAssistantタブです。AssistantはLM StudioやOllamaも利用できます([設計メモ](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/ASSISTANT.md))。',
          '拡張機能は通常のソフトと同じように扱ってください。[セキュリティメモ](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md)は、導入した拡張機能は利用者の権限で動く信頼済みコードだとしています。制御ポートにはパスワードがなく、コードの導入と実行が可能なため、ネットワークに公開しないでください([README](https://github.com/rsxdalv/TTS-WebUI#installing-engines-in-docker))。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これはプロジェクト文書の記載で、監査結果ではありません。PromptQuorumは通信内容を調べていません。声の複製は、許可を得た声に限ってください。READMEはなりすましを禁じています。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応OS',
          'ライセンス',
          '向いている用途',
        ],
        rows: [
          {
            'アプリ': '[Voicebox](/ja/power-local-llm/voicebox-review)',
            '対応OS': 'Mac、Windows、Linux',
            'ライセンス': 'MIT',
            '向いている用途': 'デスクトップ型の音声スタジオ',
          },
          {
            'アプリ': '[Coqui TTS](/ja/power-local-llm/coqui-tts-review)',
            '対応OS': 'Mac、Windows、Linux',
            'ライセンス': 'MPL 2.0',
            '向いている用途': 'Pythonライブラリとして使う',
          },
          {
            'アプリ': '[Izwi](/ja/power-local-llm/izwi-review)',
            '対応OS': 'Mac、Windows、Linux',
            'ライセンス': 'Apache-2.0',
            '向いている用途': '文字起こしも必要',
          },
          {
            'アプリ': '[VoiceStudio](/ja/power-local-llm/voicestudio-review)',
            '対応OS': 'Mac、Windows、Linux',
            'ライセンス': 'AGPL-3.0、Proは有料',
            '向いている用途': '吹き替えや声のデザイン',
          },
        ],
        note: 'ほかの選択肢は[音声・オーディオ比較](/ja/power-local-llm/local-llm-voice-audio-compared)をご覧ください。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'グラフィックカードなしでも使えますか?',
            a: 'ランチャーでハードウェアにCPUを選べます。速度はエンジン次第で、未テストです。大きな音楽モデルはGPUなしでは実用的でない可能性があります。日本語の場合、メンテナーは2026年12月22日に、Kokoro拡張が日本語の依存関係とUniDic辞書を自動で取得するようになったと[回答](https://github.com/rsxdalv/TTS-WebUI/issues/526)し、再インストールを案内しています。',
          },
          {
            q: '旧インストーラーから移行するには?',
            a: '新しいzipを空のフォルダーに展開してエンジンを入れ直し、両方を停止した状態で出力、お気に入り、声、データ、設定ファイルをコピーします。',
          },
          {
            q: 'Dockerでは更新後もエンジンが残りますか?',
            a: '標準では残りません。docker-compose.ymlの名前付きボリュームを有効にしない限り、コンテナーの再作成でエンジン、拡張機能、ダウンロードキャッシュが消えます。',
          },
          {
            q: 'Open WebUIやSillyTavernから使えますか?',
            a: 'READMEによると可能です。音声APIを起動し、クライアントに`http://localhost:7778/v1/audio/speech`を設定します。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'TTS WebUIは、リポジトリを1つずつ手作業で準備せずに、多くのローカル音声・音楽モデルを比べたい人に向いています。ディスク容量と、エンジンごとの導入の手間、ライセンスへの注意が必要です。選択肢の少ない完成した音声アプリがほしい場合は、表の専用ツールから始めるほうが簡単です。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[TTS WebUIのREADME](https://github.com/rsxdalv/TTS-WebUI):インストール、連携、ライセンス(2026年12月25日確認)。',
          '[リリース core-v3.0.0](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0):バージョンと公開日(2026年12月9日)。',
          '[ttswebui.com](https://ttswebui.com/):トップ、インストール、モデルの各ページ(2026年12月25日確認)。',
          'リポジトリ内の[GPU選択肢](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go)、[セキュリティメモ](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md)、[インストール配置](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/INSTALL-LAYOUT.md)、[Issueの状況](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Voiceboxレビュー](/ja/power-local-llm/voicebox-review):声の複製に対応するローカル音声スタジオ。',
          '[Coqui TTSレビュー](/ja/power-local-llm/coqui-tts-review):Pythonの音声ライブラリ。',
          '[音声・オーディオ比較](/ja/power-local-llm/local-llm-voice-audio-compared):レビュー済みツールの比較。',
          '[ローカルAIソフトウェアディレクトリ](/ja/directory):ローカルAIツールの一覧。',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'TTS WebUI: código MIT, mas alguns modelos não comerciais',
    seoTitle: 'TTS WebUI: código MIT, alguns modelos não comerciais',
    intro: '[TTS WebUI](https://ttswebui.com/) é uma interface web gratuita que instala e executa no seu computador modelos de texto para voz, música e conversão de voz. O código tem licença MIT, mas nem todos os pesos dos modelos permitem uso comercial. Esta análise se baseia no repositório e no site do projeto, lidos em 25 de dezembro de 2026.',
    metaDescription: 'O TTS WebUI roda muitos modelos de voz e música no seu computador. O código é MIT, mas os pesos de MusicGen e AudioGen não permitem uso comercial.',
    twitterDescription: 'TTS WebUI: interface local gratuita para muitos modelos de voz e música. Confira cada licença antes de usar o áudio comercialmente.',
    audience: 'Quem quer rodar modelos de voz ou música em casa e saber antes a licença, o hardware e os limites de instalação.',
    readTime: '5 min de leitura',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'análise do TTS WebUI',
    targetKeywords: [
      'tts webui',
      'análise tts webui',
      'instalar tts-webui',
      'licença tts webui',
      'rsxdalv tts webui',
      'texto para voz local interface web',
      'tts webui docker',
    ],
    current_models_mentioned: [
      'MusicGen',
      'AudioGen',
      'Bark',
      'Tortoise',
      'Kokoro',
      'XTTSv2',
    ],
    current_hardware_mentioned: [
      'NVIDIA',
      'AMD',
      'Apple Silicon',
      'Intel',
    ],
    leadAnswerBlock: '**O TTS WebUI é uma interface web gratuita sob licença MIT que executa muitos modelos de voz e música no seu próprio computador.** **Antes de usar o áudio em um trabalho pago, confira a licença do modelo que o gerou: a licença MIT cobre o código do projeto, não todos os modelos.**',
    quickAnswerTop: {
      pt: {
        question: 'Posso usar comercialmente o áudio do TTS WebUI?',
        answer: 'Depende do modelo escolhido. O projeto avisa que os pesos dos modelos têm licenças diferentes, então leia a licença de cada um antes de publicar ou vender o que ele gerar.',
        bullets: [
          'A licença MIT vale para o próprio código.',
          'As dependências instaladas trazem licenças próprias.',
          'O README lista como desconhecida a licença dos pesos do Tortoise.',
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
        label: 'O que é o TTS WebUI?',
        anchor: 'what-is-tts-webui',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos',
        anchor: 'key-features',
      },
      {
        label: 'Fluxo de dados e segurança',
        anchor: 'data-flow',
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
        label: 'Leia também',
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
            text: 'O TTS WebUI é uma única interface em que você instala e executa no seu computador motores separados de voz, música e conversão de voz.',
          },
          {
            type: 'plain-terms',
            text: 'Em vez de configurar cada modelo de áudio na mão, você abre um único lançador e adiciona de uma lista os motores que quiser.',
          },
        ],
        items: [
          'Versão atual: 3.0.0 de 9 de dezembro de 2026; o código foi atualizado pela última vez em 23 de dezembro de 2026.',
          'Cada motor é instalado em seu próprio ambiente Python pela página Extensions.',
          'Preço: gratuito, sem plano pago informado.',
          'Roda no Windows, macOS e Linux, ou no Docker.',
          'Mantenedor: Roberts Slisans (conta rsxdalv no GitHub).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'A PromptQuorum não instalou nem testou o TTS WebUI. Qualidade das vozes e velocidade não foram avaliadas.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o TTS WebUI',
        content: '**Confira primeiro três coisas: as licenças dos modelos, sua placa de vídeo e onde os arquivos vão ficar.**',
        items: [
          '**O que não é dito de cara:** segundo o [README](https://github.com/rsxdalv/TTS-WebUI#license), os pesos de MusicGen e AudioGen são CC BY-NC 4.0 (não comercial), e algumas dependências não são permissivas. As páginas do site que lemos não mencionam as licenças dos modelos.',
          '**Limite de hardware:** a [lista de GPUs no código](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go) oferece AMD via ROCm apenas no Linux, ao lado de NVIDIA, Apple série M, Intel e CPU. Não encontramos um mínimo de RAM ou VRAM.',
          '**Ponto de atenção:** segundo as notas do projeto, a versão 3.0.0 instalada pelo winget coloca o aplicativo inteiro na pasta compartilhada Links do winget. Informe sua pasta com `--root`, como mostra o [README](https://github.com/rsxdalv/TTS-WebUI#installation).',
          '**Portas diferentes:** a [página de instalação do site](https://ttswebui.com/installation/) lista as portas 3000 e 7770 para Docker, enquanto o [README](https://github.com/rsxdalv/TTS-WebUI#docker-setup) descreve uma só porta, a 7770. Siga o README.',
          '**Trabalho em aberto:** a [lista de status do mantenedor de 22 de dezembro de 2026](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md) conta 29 issues abertas e diz que várias correções ainda não estão em nenhuma versão e não foram executadas com modelo ou GPU reais.',
        ],
        note: 'Lido em 25 de dezembro de 2026 nas fontes abaixo. As notas sobre licenças não são aconselhamento jurídico.',
      },
      overview: {
        id: 'what-is-tts-webui',
        title: 'O que é o TTS WebUI?',
        content: [
          '**O TTS WebUI é um lançador com interface no navegador para muitos modelos de áudio abertos.** O projeto cita mais de 30, entre eles Bark, Tortoise, XTTSv2, Kokoro, Chatterbox, StyleTTS2, F5-TTS, MusicGen, Stable Audio, RVC e Demucs. Veja a [lista de modelos](https://ttswebui.com/models/).',
          'A maioria dos modelos são extensões que você adiciona só quando precisa. O site marca o lançador atual como beta. Ele substitui o antigo instalador TTS WebUI Ignition.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Baixe pela [versão no GitHub](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0) ou instale com o winget no Windows.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            Opção: 'Windows (winget)',
            'Como obter': '`winget install tts-webui`',
          },
          {
            Opção: 'Windows / macOS (zip)',
            'Como obter': '[Baixar o zip](https://github.com/rsxdalv/TTS-WebUI/releases/download/v0.0.0/tts-webui-installer.zip), extrair e abrir',
          },
          {
            Opção: 'Linux',
            'Como obter': '[Binário](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0); `./tts-webui launch --start`',
          },
          {
            Opção: 'Docker',
            'Como obter': '[Guia do Docker](https://github.com/rsxdalv/TTS-WebUI#docker-setup); sem motor pré-instalado',
          },
          {
            Opção: 'Site',
            'Como obter': '[ttswebui.com](https://ttswebui.com/)',
          },
          {
            Opção: 'Código-fonte',
            'Como obter': '[rsxdalv/TTS-WebUI](https://github.com/rsxdalv/TTS-WebUI), MIT',
          },
          {
            Opção: 'Política de privacidade',
            'Como obter': 'Nenhuma página encontrada no site',
          },
        ],
        note: 'Segundo o README, cada modelo precisa de 2 a 8 GB de disco além do aplicativo.',
      },
      features: {
        id: 'key-features',
        title: 'Recursos informados pelo projeto',
        content: [
          '**Vêm do README, das notas de versão e dos documentos do projeto; nenhum foi testado.**',
        ],
        items: [
          '**Página Extensions.** Instale, atualize e remova motores pela interface.',
          '**API de voz.** Uma API integrada compatível com OpenAI disponibiliza os motores instalados a outros programas ([detalhes](https://github.com/rsxdalv/TTS-WebUI#integrations)).',
          '**Cadeias e editor.** A versão 3.0.0 traz um editor de nós para encadear etapas de áudio e um editor multipista leve.',
          '**Servidor MCP.** `tts-webui mcp` permite que um agente peça voz; a [especificação do projeto](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/MCP.md) diz que ele não foi executado com um motor real.',
          '**Tags de pausa.** `[pause:500]` no texto adiciona silêncio em qualquer modelo servido pela API; o README lista o recurso na branch principal.',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'Fluxo de dados e segurança',
        content: [
          '**A geração com os motores instalados acontece no seu computador, mas instalar e baixar modelos exige Internet.** Sem chave, a API de voz escuta apenas no seu computador, segundo o [README](https://github.com/rsxdalv/TTS-WebUI#integrations).',
          'Duas partes podem enviar texto para fora se você as usar: o MiniMax Cloud TTS, já incluído, e a aba Assistant quando aponta para um modelo de linguagem na nuvem. O Assistant também pode usar LM Studio ou Ollama ([nota de projeto](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/ASSISTANT.md)).',
          'Trate uma extensão como qualquer programa instalado: as [notas de segurança](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md) dizem que ela é código confiável executado com as suas permissões. A porta de controle não tem senha e pode instalar e executar código, então não a abra para a rede ([README](https://github.com/rsxdalv/TTS-WebUI#installing-engines-in-docker)).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Isso vem dos documentos do projeto, não de uma auditoria; a PromptQuorum não inspecionou o tráfego de rede. Clone apenas vozes para as quais você tem permissão; o README do projeto proíbe se passar por outra pessoa.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licença',
          'Escolha se',
        ],
        rows: [
          {
            App: '[Voicebox](/pt/power-local-llm/voicebox-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licença: 'MIT',
            'Escolha se': 'Quer um estúdio de voz para desktop',
          },
          {
            App: '[Coqui TTS](/pt/power-local-llm/coqui-tts-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licença: 'MPL 2.0',
            'Escolha se': 'Quer uma biblioteca Python',
          },
          {
            App: '[Izwi](/pt/power-local-llm/izwi-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licença: 'Apache-2.0',
            'Escolha se': 'Também precisa de transcrição',
          },
          {
            App: '[VoiceStudio](/pt/power-local-llm/voicestudio-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licença: 'AGPL-3.0, Pro pago',
            'Escolha se': 'Quer dublagem e design de voz',
          },
        ],
        note: 'Para mais opções, veja o [comparativo de voz e áudio](/pt/power-local-llm/local-llm-voice-audio-compared).',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O TTS WebUI funciona sem placa de vídeo?',
            a: 'O lançador permite escolher CPU como hardware. A velocidade depende do motor e não foi testada; modelos musicais grandes podem ser pouco práticos sem GPU.',
          },
          {
            q: 'Como migrar do instalador antigo?',
            a: 'Extraia o novo zip em uma pasta nova, instale os motores de novo e depois copie saídas, favoritos, vozes, dados e arquivos de configuração com os dois programas fechados.',
          },
          {
            q: 'O Docker mantém os motores depois de uma atualização?',
            a: 'Não por padrão. Ao recriar o contêiner, motores, extensões e cache de downloads são removidos, a menos que você ative os volumes nomeados no docker-compose.yml.',
          },
          {
            q: 'Open WebUI ou SillyTavern podem usá-lo?',
            a: 'Sim, segundo o README: inicie a API de voz e configure o cliente com `http://localhost:7778/v1/audio/speech`.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O TTS WebUI serve para quem quer comparar muitos modelos locais de voz e música sem configurar cada repositório na mão. Ele exige espaço em disco, paciência para instalar motor por motor e atenção às licenças. Se você prefere um aplicativo de voz pronto e com menos decisões, uma ferramenta especializada da tabela é um começo mais simples.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README do TTS WebUI](https://github.com/rsxdalv/TTS-WebUI): instalação, integrações e licenças; lido em 25 de dezembro de 2026.',
          '[Versão core-v3.0.0](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0): número e data de lançamento, 9 de dezembro de 2026.',
          '[ttswebui.com](https://ttswebui.com/): página inicial, instalação e modelos, lidos em 25 de dezembro de 2026.',
          '[Opções de GPU](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go), [notas de segurança](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md), [local de instalação](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/INSTALL-LAYOUT.md) e [status das issues](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md) no repositório.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leia também',
        items: [
          '[Análise do Voicebox](/pt/power-local-llm/voicebox-review): um estúdio de voz local com clonagem.',
          '[Análise do Coqui TTS](/pt/power-local-llm/coqui-tts-review): uma biblioteca de voz em Python.',
          '[Comparativo de voz e áudio](/pt/power-local-llm/local-llm-voice-audio-compared): as ferramentas analisadas lado a lado.',
          '[Diretório de software de IA local](/pt/directory): o catálogo de ferramentas de IA local.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'TTS WebUI: الشيفرة برخصة MIT وبعض النماذج غير تجارية',
    seoTitle: 'TTS WebUI: رخصة MIT للشيفرة وبعض النماذج غير تجارية',
    intro: '[TTS WebUI](https://ttswebui.com/) واجهة ويب مجانية تثبّت على حاسوبك نماذج تحويل النص إلى كلام وتوليد الموسيقى وتحويل الصوت وتشغّلها. شيفرتها برخصة MIT، لكن أوزان النماذج ليست كلها متاحة للاستخدام التجاري. تستند هذه المراجعة إلى مستودع المشروع وموقعه، وقد قُرئا في 25 ديسمبر 2026.',
    metaDescription: 'يشغّل TTS WebUI نماذج صوت وموسيقى كثيرة محليًا. الشيفرة برخصة MIT، لكن أوزان MusicGen وAudioGen غير تجارية. اقرأ قيود التثبيت قبل البدء.',
    twitterDescription: 'TTS WebUI: واجهة محلية مجانية لنماذج صوت وموسيقى كثيرة. تحقّق من رخصة كل نموذج قبل الاستخدام التجاري.',
    audience: 'من يريد تشغيل نماذج الصوت أو الموسيقى في منزله ومعرفة الرخص والعتاد وقيود التثبيت أولًا.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة TTS WebUI',
    targetKeywords: [
      'tts webui',
      'مراجعة tts webui',
      'تثبيت tts-webui',
      'رخصة tts webui',
      'rsxdalv tts webui',
      'تحويل النص إلى كلام محليًا',
      'tts webui docker',
    ],
    current_models_mentioned: [
      'MusicGen',
      'AudioGen',
      'Bark',
      'Tortoise',
      'Kokoro',
      'XTTSv2',
    ],
    current_hardware_mentioned: [
      'NVIDIA',
      'AMD',
      'Apple Silicon',
      'Intel',
    ],
    leadAnswerBlock: '**TTS WebUI واجهة ويب مجانية برخصة MIT تشغّل نماذج صوت وموسيقى كثيرة على حاسوبك.** **قبل استخدام الصوت في عمل مدفوع، تحقّق من رخصة النموذج الذي أنتجه: رخصة MIT تشمل شيفرة المشروع لا كل نموذج.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يمكنني استخدام صوت TTS WebUI تجاريًا؟',
        answer: 'يعتمد ذلك على النموذج الذي تختاره. ينبّه المشروع إلى أن لأوزان النماذج رخصًا مختلفة، فاقرأ رخصة كل نموذج قبل نشر مخرجاته أو بيعها.',
        bullets: [
          'تنطبق رخصة MIT على الشيفرة نفسها.',
          'للاعتماديات المثبّتة رخصها الخاصة.',
          'يذكر ملف README أن رخصة أوزان Tortoise غير معروفة.',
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
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو TTS WebUI؟',
        anchor: 'what-is-tts-webui',
      },
      {
        label: 'كيف تحصل عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات',
        anchor: 'key-features',
      },
      {
        label: 'تدفق البيانات والأمان',
        anchor: 'data-flow',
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
            text: 'TTS WebUI واجهة واحدة تثبّت منها على جهازك محركات منفصلة للكلام والموسيقى وتحويل الصوت وتشغّلها.',
          },
          {
            type: 'plain-terms',
            text: 'بدل إعداد كل نموذج صوتي يدويًا، تشغّل أداة إطلاق واحدة وتضيف المحركات التي تريدها من قائمة.',
          },
        ],
        items: [
          'الإصدار الحالي 3.0.0 بتاريخ 9 ديسمبر 2026، وآخر تحديث للشيفرة في 23 ديسمبر 2026.',
          'يُثبَّت كل محرك من صفحة Extensions في بيئة Python خاصة به.',
          'السعر: مجاني ولا توجد خطة مدفوعة مذكورة.',
          'يعمل على Windows وmacOS وLinux أو داخل Docker.',
          'المشرف: Roberts Slisans (حساب GitHub باسم rsxdalv).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم تثبّت PromptQuorum أداة TTS WebUI ولم تختبرها، ولم تُقيَّم جودة الأصوات أو السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت TTS WebUI',
        content: '**تحقّق أولًا من ثلاثة أمور: رخص النماذج وبطاقة الرسوميات ومكان حفظ الملفات.**',
        items: [
          '**ما لا يُقال مسبقًا:** وفق [README](https://github.com/rsxdalv/TTS-WebUI#license) فإن أوزان MusicGen وAudioGen برخصة CC BY-NC 4.0 (غير تجارية)، وبعض الاعتماديات ليست برخص متساهلة. صفحات الموقع التي قرأناها لا تذكر رخص النماذج.',
          '**قيد العتاد:** تعرض [قائمة المعالجات الرسومية في الشيفرة](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go) دعم AMD عبر ROCm على Linux فقط، إلى جانب NVIDIA وApple من سلسلة M وIntel والمعالج CPU. لم نجد حدًا أدنى مذكورًا للذاكرة RAM أو VRAM.',
          '**تنبيه التثبيت:** تقول ملاحظات المشروع إن الإصدار 3.0.0 المثبّت عبر winget يضع التطبيق كله في مجلد Links المشترك لـ winget. حدّد مجلدك بالخيار `--root` كما يوضح [README](https://github.com/rsxdalv/TTS-WebUI#installation).',
          '**اختلاف المنافذ:** تذكر [صفحة التثبيت في الموقع](https://ttswebui.com/installation/) منفذي Docker‏ 3000 و7770، بينما يصف [README](https://github.com/rsxdalv/TTS-WebUI#docker-setup) منفذًا واحدًا هو 7770. اتبع README.',
          '**أعمال مفتوحة:** تحصي [قائمة الحالة لدى المشرف بتاريخ 22 ديسمبر 2026](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md) 29 مشكلة مفتوحة، وتذكر أن عدة إصلاحات لم تصدر بعد ولم تُشغَّل بنموذج أو معالج رسومي حقيقي.',
        ],
        note: 'قُرئت المصادر المذكورة أدناه في 25 ديسمبر 2026. ملاحظات الرخص هنا ليست استشارة قانونية.',
      },
      overview: {
        id: 'what-is-tts-webui',
        title: 'ما هو TTS WebUI؟',
        content: [
          '**TTS WebUI أداة إطلاق بواجهة في المتصفح لكثير من نماذج الصوت المفتوحة.** يذكر المشروع أكثر من 30 نموذجًا، منها Bark وTortoise وXTTSv2 وKokoro وChatterbox وStyleTTS2 وF5-TTS وMusicGen وStable Audio وRVC وDemucs. راجع [قائمة النماذج](https://ttswebui.com/models/).',
          'معظم النماذج إضافات تضيفها عند الحاجة فقط. ويصف الموقع أداة الإطلاق الحالية بأنها تجريبية (beta). وهي تحل محل المثبّت السابق TTS WebUI Ignition.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'كيف تحصل عليه',
        content: [
          '**نزّله من [إصدار GitHub](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0) أو ثبّته على Windows عبر winget.**',
        ],
        columns: [
          'الخيار',
          'طريقة الحصول عليه',
        ],
        rows: [
          {
            'الخيار': 'Windows (winget)',
            'طريقة الحصول عليه': '`winget install tts-webui`',
          },
          {
            'الخيار': 'Windows / macOS (zip)',
            'طريقة الحصول عليه': '[نزّل ملف zip](https://github.com/rsxdalv/TTS-WebUI/releases/download/v0.0.0/tts-webui-installer.zip) وفك الضغط وشغّله',
          },
          {
            'الخيار': 'Linux',
            'طريقة الحصول عليه': '[الملف التنفيذي](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0): `./tts-webui launch --start`',
          },
          {
            'الخيار': 'Docker',
            'طريقة الحصول عليه': '[دليل Docker](https://github.com/rsxdalv/TTS-WebUI#docker-setup)؛ بلا محرك مثبّت مسبقًا',
          },
          {
            'الخيار': 'الموقع',
            'طريقة الحصول عليه': '[ttswebui.com](https://ttswebui.com/)',
          },
          {
            'الخيار': 'الشيفرة المصدرية',
            'طريقة الحصول عليه': '[rsxdalv/TTS-WebUI](https://github.com/rsxdalv/TTS-WebUI)، MIT',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'طريقة الحصول عليه': 'لم نجد صفحة لها في الموقع',
          },
        ],
        note: 'وفق README يحتاج كل نموذج من 2 إلى 8 GB من مساحة القرص إضافة إلى التطبيق.',
      },
      features: {
        id: 'key-features',
        title: 'ميزات يذكرها المشروع',
        content: [
          '**مصدرها README وملاحظات الإصدار ووثائق المشروع، ولم يُختبر أي منها.**',
        ],
        items: [
          '**صفحة Extensions.** تثبيت المحركات وتحديثها وإزالتها من الواجهة.',
          '**واجهة API للكلام.** واجهة مدمجة متوافقة مع OpenAI تتيح المحركات المثبّتة لبرامج أخرى ([التفاصيل](https://github.com/rsxdalv/TTS-WebUI#integrations)).',
          '**السلاسل والمحرر.** يضيف الإصدار 3.0.0 محررًا بالعقد لربط خطوات الصوت ومحررًا خفيفًا متعدد المسارات.',
          '**خادم MCP.** يتيح `tts-webui mcp` لوكيل أن يطلب توليد الكلام، وتقول [مواصفات المشروع](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/MCP.md) إنه لم يُشغَّل مع محرك حقيقي.',
          '**وسوم التوقف.** إضافة `[pause:500]` إلى النص تُدرج صمتًا مع أي نموذج تخدمه الواجهة، ويذكرها README ضمن الفرع الرئيسي.',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: 'تدفق البيانات والأمان',
        content: [
          '**يجري التوليد بالمحركات المثبّتة على حاسوبك، لكن التثبيت وتنزيل النماذج يحتاجان إلى الإنترنت.** وفق [README](https://github.com/rsxdalv/TTS-WebUI#integrations) تستمع واجهة الكلام على حاسوبك فقط ما لم يُضبط مفتاح API.',
          'جزءان قد يرسلان النص إلى الخارج إن استخدمتهما: خدمة MiniMax Cloud TTS المدمجة، وتبويب Assistant عند توجيهه إلى نموذج لغوي سحابي. ويمكن لـ Assistant أيضًا استخدام LM Studio أو Ollama ([مذكرة التصميم](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/ASSISTANT.md)).',
          'تعامل مع الإضافة كأي برنامج تثبّته: تقول [ملاحظات الأمان](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md) إن الإضافة المثبّتة شيفرة موثوقة تعمل بصلاحياتك. منفذ التحكم بلا كلمة مرور ويستطيع تثبيت الشيفرة وتشغيلها، فلا تفتحه على الشبكة ([README](https://github.com/rsxdalv/TTS-WebUI#installing-engines-in-docker)).',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه معلومات من وثائق المشروع وليست نتيجة تدقيق، ولم تفحص PromptQuorum حركة الشبكة. لا تستنسخ إلا الأصوات التي لديك إذن باستخدامها، ويمنع README الخاص بالمشروع انتحال الشخصية.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'الرخصة',
          'اختره إذا',
        ],
        rows: [
          {
            'التطبيق': '[Voicebox](/ar/power-local-llm/voicebox-review)',
            'المنصات': 'Mac وWindows وLinux',
            'الرخصة': 'MIT',
            'اختره إذا': 'أردت استوديو صوت مكتبيًا',
          },
          {
            'التطبيق': '[Coqui TTS](/ar/power-local-llm/coqui-tts-review)',
            'المنصات': 'Mac وWindows وLinux',
            'الرخصة': 'MPL 2.0',
            'اختره إذا': 'أردت مكتبة Python للبرمجة',
          },
          {
            'التطبيق': '[Izwi](/ar/power-local-llm/izwi-review)',
            'المنصات': 'Mac وWindows وLinux',
            'الرخصة': 'Apache-2.0',
            'اختره إذا': 'احتجت التفريغ النصي أيضًا',
          },
          {
            'التطبيق': '[VoiceStudio](/ar/power-local-llm/voicestudio-review)',
            'المنصات': 'Mac وWindows وLinux',
            'الرخصة': 'AGPL-3.0 وPro مدفوع',
            'اختره إذا': 'أردت الدبلجة وتصميم الأصوات',
          },
        ],
        note: 'لمزيد من الخيارات راجع [مقارنة أدوات الصوت](/ar/power-local-llm/local-llm-voice-audio-compared).',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل يعمل TTS WebUI بلا بطاقة رسوميات؟',
            a: 'تتيح أداة الإطلاق اختيار CPU عتادًا. السرعة تعتمد على المحرك ولم تُختبر، وقد لا تكون نماذج الموسيقى الكبيرة عملية بلا GPU.',
          },
          {
            q: 'كيف أنتقل من المثبّت القديم؟',
            a: 'فك ملف zip الجديد في مجلد جديد وأعد تثبيت محركاتك، ثم انسخ المخرجات والمفضلة والأصوات والبيانات وملفات الإعداد والبرنامجان متوقفان.',
          },
          {
            q: 'هل يحتفظ Docker بالمحركات بعد التحديث؟',
            a: 'ليس افتراضيًا. إعادة إنشاء الحاوية تحذف المحركات والإضافات وذاكرة التنزيل المؤقتة ما لم تفعّل الأقراص المسماة في docker-compose.yml.',
          },
          {
            q: 'هل يمكن لـ Open WebUI أو SillyTavern استخدامه؟',
            a: 'نعم وفق README: شغّل واجهة الكلام ووجّه العميل إلى `http://localhost:7778/v1/audio/speech`.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'يناسب TTS WebUI من يريد مقارنة نماذج كثيرة محلية للكلام والموسيقى دون إعداد كل مستودع يدويًا. وهو يتطلب مساحة على القرص وصبرًا لتثبيت المحركات واحدًا واحدًا وانتباهًا للرخص. وإن أردت تطبيق صوت جاهزًا بقرارات أقل، فالبدء بأداة متخصصة من الجدول أبسط.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[ملف README لمشروع TTS WebUI](https://github.com/rsxdalv/TTS-WebUI): التثبيت والتكاملات والرخص، قُرئ في 25 ديسمبر 2026.',
          '[الإصدار core-v3.0.0](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0): رقم الإصدار وتاريخه 9 ديسمبر 2026.',
          '[ttswebui.com](https://ttswebui.com/): الصفحة الرئيسية وصفحتا التثبيت والنماذج، قُرئت في 25 ديسمبر 2026.',
          '[خيارات GPU](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go) و[ملاحظات الأمان](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md) و[مواقع التثبيت](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/INSTALL-LAYOUT.md) و[حالة المشكلات](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md) في المستودع.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[مراجعة Voicebox](/ar/power-local-llm/voicebox-review): استوديو صوت محلي يدعم استنساخ الصوت.',
          '[مراجعة Coqui TTS](/ar/power-local-llm/coqui-tts-review): مكتبة كلام بلغة Python.',
          '[مقارنة أدوات الصوت](/ar/power-local-llm/local-llm-voice-audio-compared): الأدوات المُراجَعة جنبًا إلى جنب.',
          '[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): قائمة أدوات الذكاء الاصطناعي المحلي.',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'TTS WebUI:代码采用 MIT,部分模型限非商用',
    seoTitle: 'TTS WebUI:代码是 MIT,但部分模型仅限非商用',
    intro: '[TTS WebUI](https://ttswebui.com/) 是一款免费的网页界面,可在你自己的电脑上安装并运行语音合成、音乐生成和声音转换模型。它的代码采用 MIT 许可,但并非所有模型权重都允许商用。本文依据该项目的代码仓库和官网,于 2026年12月25日查阅。',
    metaDescription: 'TTS WebUI 可在本地运行多种语音和音乐模型。代码采用 MIT 许可,但 MusicGen 与 AudioGen 的权重仅限非商用。本文还说明安装前需要注意的硬件与目录限制。',
    twitterDescription: 'TTS WebUI:免费的本地语音与音乐模型界面。商用前请逐一核对每个模型的许可。',
    audience: '想在家运行语音或音乐模型,并希望事先了解许可、硬件和安装限制的用户。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'TTS WebUI 评测',
    targetKeywords: [
      'tts webui',
      'tts webui 评测',
      'tts-webui 安装',
      'tts webui 许可证',
      'rsxdalv tts webui',
      '本地语音合成网页界面',
      'tts webui docker',
    ],
    current_models_mentioned: [
      'MusicGen',
      'AudioGen',
      'Bark',
      'Tortoise',
      'Kokoro',
      'XTTSv2',
    ],
    current_hardware_mentioned: [
      'NVIDIA',
      'AMD',
      'Apple Silicon',
      'Intel',
    ],
    leadAnswerBlock: '**TTS WebUI 是一款 MIT 许可的免费网页界面,可在你自己的电脑上运行多种语音和音乐模型。** **在付费项目中使用音频前,请核对生成它的模型的许可:MIT 只覆盖项目代码,并不覆盖每一个模型。**',
    quickAnswerTop: {
      zh: {
        question: 'TTS WebUI 生成的音频可以商用吗?',
        answer: '取决于你选择的模型。项目提醒用户,各模型权重的许可不同,因此发布或出售输出内容之前,请阅读对应模型的许可。',
        bullets: [
          'MIT 许可适用于代码库本身。',
          '安装的依赖项带有各自的许可。',
          'README 将 Tortoise 权重的许可列为“未知”。',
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
        label: '什么是 TTS WebUI',
        anchor: 'what-is-tts-webui',
      },
      {
        label: '如何获取',
        anchor: 'get-it',
      },
      {
        label: '主要功能',
        anchor: 'key-features',
      },
      {
        label: '数据流向与安全',
        anchor: 'data-flow',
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
        label: '资料来源',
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
            text: 'TTS WebUI 是一个统一界面,让你在自己的电脑上安装并运行彼此独立的语音、音乐和声音转换引擎。',
          },
          {
            type: 'plain-terms',
            text: '无需手动配置每个音频模型,只要启动一个启动器,再从列表里添加需要的引擎。',
          },
        ],
        items: [
          '当前版本为 2026年12月9日发布的 3.0.0;代码最近一次更新是 2026年12月23日。',
          '每个引擎都从 Extensions 页面安装到独立的 Python 环境中。',
          '价格:免费,未列出付费版本。',
          '支持 Windows、macOS、Linux,也可用 Docker 运行。',
          '维护者为 Roberts Slisans(GitHub 账号 rsxdalv)。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum 没有安装或测试过 TTS WebUI,未评估音质和速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 TTS WebUI 之前',
        content: '**请先确认三件事:模型许可、你的显卡,以及文件会存放在哪里。**',
        items: [
          '**没有事先说明的内容:** 根据 [README](https://github.com/rsxdalv/TTS-WebUI#license),MusicGen 和 AudioGen 的权重采用 CC BY-NC 4.0(非商用),部分依赖项也并非宽松许可。我们查阅的官网页面没有提及模型许可。',
          '**硬件限制:** [代码中的 GPU 列表](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go)显示,AMD(ROCm)仅支持 Linux;其他选项为 NVIDIA、Apple M 系列、Intel 和 CPU。我们未找到内存或显存的最低要求。',
          '**安装注意:** 项目记录指出,通过 winget 安装的 3.0.0 会把整个应用放进 winget 共享的 Links 文件夹。请像 [README](https://github.com/rsxdalv/TTS-WebUI#installation) 那样用 `--root` 指定目录。',
          '**端口说明不一致:** [官网安装页](https://ttswebui.com/installation/)列出的 Docker 端口是 3000 和 7770,而 [README](https://github.com/rsxdalv/TTS-WebUI#docker-setup) 描述的是单一端口 7770。请以 README 为准。',
          '**尚未完成:** [维护者 2026年12月22日的状态清单](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md)显示有 29 个未关闭的问题,且部分修复尚未进入任何版本,也未用真实模型或 GPU 运行过。',
        ],
        note: '以上内容于 2026年12月25日查阅自下列来源。有关许可的说明不构成法律意见。',
      },
      overview: {
        id: 'what-is-tts-webui',
        title: '什么是 TTS WebUI',
        content: [
          '**TTS WebUI 是一个带浏览器界面的启动器,用于运行多种开放的音频模型。** 项目列出 30 多个模型,包括 Bark、Tortoise、XTTSv2、Kokoro、Chatterbox、StyleTTS2、F5-TTS、MusicGen、Stable Audio、RVC 和 Demucs,详见[模型列表](https://ttswebui.com/models/)。',
          '大多数模型是按需添加的扩展。官网将当前启动器标注为测试版。它取代了此前的 TTS WebUI Ignition 安装器。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '如何获取',
        content: [
          '**从 [GitHub 发布页](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0)下载,或在 Windows 上用 winget 安装。**',
        ],
        columns: [
          '方式',
          '获取方法',
        ],
        rows: [
          {
            '方式': 'Windows(winget)',
            '获取方法': '`winget install tts-webui`',
          },
          {
            '方式': 'Windows / macOS(zip)',
            '获取方法': '[下载 zip](https://github.com/rsxdalv/TTS-WebUI/releases/download/v0.0.0/tts-webui-installer.zip),解压后启动',
          },
          {
            '方式': 'Linux',
            '获取方法': '[二进制文件](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0),运行 `./tts-webui launch --start`',
          },
          {
            '方式': 'Docker',
            '获取方法': '[Docker 说明](https://github.com/rsxdalv/TTS-WebUI#docker-setup);不预装引擎',
          },
          {
            '方式': '官网',
            '获取方法': '[ttswebui.com](https://ttswebui.com/)',
          },
          {
            '方式': '源代码',
            '获取方法': '[rsxdalv/TTS-WebUI](https://github.com/rsxdalv/TTS-WebUI),MIT',
          },
          {
            '方式': '隐私政策',
            '获取方法': '官网上未找到相应页面',
          },
        ],
        note: '根据 README,除应用本身外,每个模型还需要 2 到 8 GB 磁盘空间。',
      },
      features: {
        id: 'key-features',
        title: '项目列出的功能',
        content: [
          '**以下内容来自 README、版本说明和项目文档,均未经测试。**',
        ],
        items: [
          '**Extensions 页面。** 在界面中安装、更新和移除引擎。',
          '**语音 API。** 内置兼容 OpenAI 的 API,让其他程序调用已安装的引擎([详情](https://github.com/rsxdalv/TTS-WebUI#integrations))。',
          '**链式流程与编辑器。** 3.0.0 新增用于串联音频步骤的节点编辑器和轻量多轨编辑器。',
          '**MCP 服务器。** `tts-webui mcp` 可让智能体请求生成语音;[项目规格文档](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/MCP.md)称它尚未对接真实引擎运行过。',
          '**停顿标签。** 在文本中加入 `[pause:500]`,可让通过 API 提供的任何模型插入静音;README 将其列在 main 分支。',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: '数据流向与安全',
        content: [
          '**使用已安装引擎生成语音时在你的电脑上完成,但安装和下载模型需要联网。** 根据 [README](https://github.com/rsxdalv/TTS-WebUI#integrations),未设置 API 密钥时,语音 API 只监听本机。',
          '如果使用以下两项,文本可能发送到外部:内置的 MiniMax Cloud TTS,以及指向云端语言模型的 Assistant 标签页。Assistant 也可以使用 LM Studio 或 Ollama([设计说明](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/ASSISTANT.md))。',
          '请像对待任何安装程序一样对待扩展:[安全说明](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md)指出,已安装的扩展是以你的权限运行的受信代码。控制端口没有密码,并能安装和执行代码,请勿向网络开放([README](https://github.com/rsxdalv/TTS-WebUI#installing-engines-in-docker))。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上来自项目文档,并非审计结果;PromptQuorum 没有检查过网络流量。仅克隆你已获得授权的声音;项目 README 禁止冒充他人。',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '许可',
          '适合场景',
        ],
        rows: [
          {
            '应用': '[Voicebox](/zh/power-local-llm/voicebox-review)',
            '平台': 'Mac、Windows、Linux',
            '许可': 'MIT',
            '适合场景': '需要桌面版语音工作室',
          },
          {
            '应用': '[Coqui TTS](/zh/power-local-llm/coqui-tts-review)',
            '平台': 'Mac、Windows、Linux',
            '许可': 'MPL 2.0',
            '适合场景': '需要可编程的 Python 库',
          },
          {
            '应用': '[Izwi](/zh/power-local-llm/izwi-review)',
            '平台': 'Mac、Windows、Linux',
            '许可': 'Apache-2.0',
            '适合场景': '同时需要语音转写',
          },
          {
            '应用': '[VoiceStudio](/zh/power-local-llm/voicestudio-review)',
            '平台': 'Mac、Windows、Linux',
            '许可': 'AGPL-3.0,Pro 收费',
            '适合场景': '需要配音和声音设计',
          },
        ],
        note: '更多选择请看[语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared)。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: '没有独立显卡能用 TTS WebUI 吗?',
            a: '启动器允许选择 CPU 作为硬件。速度取决于引擎,未经测试;大型音乐模型在没有 GPU 时可能并不实用。',
          },
          {
            q: '如何从旧安装器迁移?',
            a: '将新的 zip 解压到全新文件夹,重新安装引擎,然后在两者都停止的情况下复制输出、收藏、声音、数据和配置文件。',
          },
          {
            q: 'Docker 更新后会保留已安装的引擎吗?',
            a: '默认不会。除非启用 docker-compose.yml 中的命名卷,否则重建容器会删除引擎、扩展和下载缓存。',
          },
          {
            q: 'Open WebUI 或 SillyTavern 能使用它吗?',
            a: '根据 README 可以:启动语音 API,并在客户端填写 `http://localhost:7778/v1/audio/speech`。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'TTS WebUI 适合想比较多种本地语音和音乐模型、又不想逐个配置代码仓库的人。它需要磁盘空间、逐个安装引擎的耐心,以及对许可的留意。如果你想要选择更少的成品语音应用,从上表中的专门工具入手更简单。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[TTS WebUI README](https://github.com/rsxdalv/TTS-WebUI):安装、集成与许可,2026年12月25日查阅。',
          '[发布版本 core-v3.0.0](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0):版本号与发布日期 2026年12月9日。',
          '[ttswebui.com](https://ttswebui.com/):首页、安装页和模型页,2026年12月25日查阅。',
          '仓库中的 [GPU 选项](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go)、[安全说明](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md)、[安装目录结构](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/INSTALL-LAYOUT.md)和[问题状态](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '相关阅读',
        items: [
          '[Voicebox 评测](/zh/power-local-llm/voicebox-review):支持声音克隆的本地语音工作室。',
          '[Coqui TTS 评测](/zh/power-local-llm/coqui-tts-review):Python 语音库。',
          '[语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared):已评测工具的横向比较。',
          '[本地 AI 软件目录](/zh/directory):本地 AI 工具清单。',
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
    theme: 'Voice, Speech & Multimodal',
    title: 'TTS WebUI: 코드는 MIT, 일부 모델은 비상업용',
    seoTitle: 'TTS WebUI: 코드는 MIT지만 일부 모델은 비상업용',
    intro: '[TTS WebUI](https://ttswebui.com/)는 음성 합성, 음악 생성, 음성 변환 모델을 내 컴퓨터에 설치해 실행하는 무료 웹 인터페이스입니다. 코드는 MIT 라이선스이지만 모든 모델 가중치를 상업적으로 쓸 수 있는 것은 아닙니다. 이 리뷰는 2026년 12월 25일에 확인한 프로젝트 저장소와 웹사이트를 바탕으로 합니다.',
    metaDescription: 'TTS WebUI는 여러 음성·음악 모델을 로컬에서 실행합니다. 코드는 MIT이지만 MusicGen과 AudioGen 가중치는 비상업용입니다. 설치 전 제한도 정리했습니다.',
    twitterDescription: 'TTS WebUI는 여러 음성·음악 모델을 다루는 무료 로컬 인터페이스입니다. 상업적으로 쓰기 전에 모델별 라이선스를 확인하십시오.',
    audience: '집에서 음성이나 음악 모델을 실행하려 하며 라이선스, 하드웨어, 설치 제한을 먼저 알고 싶은 분.',
    readTime: '5분 읽기',
    educationalLevel: 'Beginner',
    affiliateDisclosure: false,
    primaryTerm: 'TTS WebUI 리뷰',
    targetKeywords: [
      'tts webui',
      'tts webui 리뷰',
      'tts-webui 설치',
      'tts webui 라이선스',
      'rsxdalv tts webui',
      '로컬 음성 합성 웹 인터페이스',
      'tts webui docker',
    ],
    current_models_mentioned: [
      'MusicGen',
      'AudioGen',
      'Bark',
      'Tortoise',
      'Kokoro',
      'XTTSv2',
    ],
    current_hardware_mentioned: [
      'NVIDIA',
      'AMD',
      'Apple Silicon',
      'Intel',
    ],
    leadAnswerBlock: '**TTS WebUI는 여러 음성·음악 모델을 내 컴퓨터에서 실행하는 MIT 라이선스의 무료 웹 인터페이스입니다.** **유료 작업에 음성을 쓰기 전에 해당 음성을 만든 모델의 라이선스를 확인해야 합니다. MIT는 프로젝트 코드에 적용되며 모든 모델에 적용되지는 않습니다.**',
    quickAnswerTop: {
      ko: {
        question: 'TTS WebUI로 만든 음성을 상업적으로 사용할 수 있습니까?',
        answer: '선택한 모델에 따라 다릅니다. 프로젝트는 모델 가중치마다 라이선스가 다르다고 안내합니다. 결과물을 게시하거나 판매하기 전에 각 모델의 라이선스를 읽어야 합니다. 예를 들어 저장소의 [모델 목록](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/platform/audiocpp/models.generated.json)에는 한국어 모델 Phonon 40m Korean이 Noncommercial(비상업용)로 표시되어 있습니다.',
        bullets: [
          'MIT 라이선스는 코드베이스 자체에 적용됩니다.',
          '설치되는 의존성에는 각자의 라이선스가 있습니다.',
          'README는 Tortoise 가중치의 라이선스를 알 수 없음으로 표기합니다.',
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
        label: 'TTS WebUI란',
        anchor: 'what-is-tts-webui',
      },
      {
        label: '다운로드',
        anchor: 'get-it',
      },
      {
        label: '주요 기능',
        anchor: 'key-features',
      },
      {
        label: '데이터 흐름과 보안',
        anchor: 'data-flow',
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
            text: 'TTS WebUI는 음성, 음악, 음성 변환 엔진을 내 컴퓨터에 각각 설치해 실행하는 하나의 인터페이스입니다.',
          },
          {
            type: 'plain-terms',
            text: '오디오 모델을 하나씩 직접 설정하는 대신 런처를 실행하고 목록에서 원하는 엔진을 추가합니다.',
          },
        ],
        items: [
          '현재 버전은 2026년 12월 9일의 3.0.0이며 코드는 2026년 12월 23일에 마지막으로 갱신되었습니다.',
          '각 엔진은 Extensions 페이지에서 별도의 Python 환경에 설치됩니다.',
          '가격은 무료이며 유료 요금제는 표기되어 있지 않습니다.',
          'Windows, macOS, Linux 또는 Docker에서 실행됩니다.',
          '관리자는 Roberts Slisans(GitHub 계정 rsxdalv)입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'PromptQuorum은 TTS WebUI를 설치하거나 테스트하지 않았으며 음질과 속도는 평가하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'TTS WebUI 설치 전에',
        content: '**먼저 모델 라이선스, 그래픽 카드, 파일 저장 위치의 세 가지를 확인하십시오.**',
        items: [
          '**미리 알려 주지 않는 점:** [README](https://github.com/rsxdalv/TTS-WebUI#license)에 따르면 MusicGen과 AudioGen 가중치는 CC BY-NC 4.0(비상업용)이며 일부 의존성은 허용적 라이선스가 아닙니다. 확인한 웹사이트 페이지에는 모델 라이선스 언급이 없습니다.',
          '**하드웨어 제한:** [코드의 GPU 목록](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go)에서 AMD(ROCm)는 Linux에서만 제공됩니다. 그 밖에 NVIDIA, Apple M 시리즈, Intel, CPU를 선택할 수 있습니다. 최소 RAM이나 VRAM 기준은 찾지 못했습니다.',
          '**설치 주의점:** 프로젝트 기록에 따르면 winget으로 설치한 3.0.0은 앱 전체를 winget의 공용 Links 폴더에 둡니다. [README](https://github.com/rsxdalv/TTS-WebUI#installation)처럼 `--root`로 폴더를 지정하십시오.',
          '**포트 안내 차이:** [웹사이트 설치 페이지](https://ttswebui.com/installation/)는 Docker 포트를 3000과 7770으로 안내하지만 [README](https://github.com/rsxdalv/TTS-WebUI#docker-setup)는 7770 포트 하나를 설명합니다. README를 따르십시오.',
          '**남은 작업:** [2026년 12월 22일자 관리자 상태 목록](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md)은 미해결 이슈 29건을 집계하며, 여러 수정 사항이 아직 릴리스에 없고 실제 모델이나 GPU로 실행되지 않았다고 밝힙니다.',
        ],
        note: '아래 출처를 2026년 12월 25일에 확인했습니다. 라이선스 설명은 법률 자문이 아닙니다.',
      },
      overview: {
        id: 'what-is-tts-webui',
        title: 'TTS WebUI란',
        content: [
          '**TTS WebUI는 여러 공개 오디오 모델을 브라우저에서 다루는 런처 겸 인터페이스입니다.** 프로젝트는 Bark, Tortoise, XTTSv2, Kokoro, Chatterbox, StyleTTS2, F5-TTS, MusicGen, Stable Audio, RVC, Demucs 등 30개 이상을 제시합니다([모델 목록](https://ttswebui.com/models/)).',
          '대부분의 모델은 필요할 때 추가하는 확장 기능입니다. 웹사이트는 현재 런처를 베타로 표시합니다. 이전 설치 프로그램인 TTS WebUI Ignition을 대체합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '다운로드',
        content: [
          '**[GitHub 릴리스](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0)에서 내려받거나 Windows에서 winget으로 설치합니다.**',
        ],
        columns: [
          '방법',
          '받는 방법',
        ],
        rows: [
          {
            '방법': 'Windows (winget)',
            '받는 방법': '`winget install tts-webui`',
          },
          {
            '방법': 'Windows / macOS (zip)',
            '받는 방법': '[zip 내려받기](https://github.com/rsxdalv/TTS-WebUI/releases/download/v0.0.0/tts-webui-installer.zip) 후 압축 해제, 실행',
          },
          {
            '방법': 'Linux',
            '받는 방법': '[바이너리](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0)로 `./tts-webui launch --start`',
          },
          {
            '방법': 'Docker',
            '받는 방법': '[Docker 안내](https://github.com/rsxdalv/TTS-WebUI#docker-setup), 엔진은 미포함',
          },
          {
            '방법': '웹사이트',
            '받는 방법': '[ttswebui.com](https://ttswebui.com/)',
          },
          {
            '방법': '소스 코드',
            '받는 방법': '[rsxdalv/TTS-WebUI](https://github.com/rsxdalv/TTS-WebUI), MIT',
          },
          {
            '방법': '개인정보 처리방침',
            '받는 방법': '웹사이트에서 페이지를 찾지 못함',
          },
        ],
        note: 'README에 따르면 앱 외에 모델 하나당 2~8 GB의 디스크 공간이 필요합니다.',
      },
      features: {
        id: 'key-features',
        title: '프로젝트가 밝힌 기능',
        content: [
          '**README, 릴리스 노트, 프로젝트 문서에서 가져온 내용이며 테스트한 것은 없습니다.**',
        ],
        items: [
          '**Extensions 페이지.** 화면에서 엔진을 설치, 업데이트, 제거합니다.',
          '**음성 API.** 내장된 OpenAI 호환 API로 설치한 엔진을 다른 프로그램에서 사용합니다([자세히](https://github.com/rsxdalv/TTS-WebUI#integrations)).',
          '**체인과 편집기.** 3.0.0에는 오디오 단계를 연결하는 노드 편집기와 가벼운 멀티트랙 편집기가 추가되었습니다.',
          '**MCP 서버.** `tts-webui mcp`로 에이전트가 음성 생성을 요청할 수 있습니다. [프로젝트 명세](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/MCP.md)는 실제 엔진으로 실행한 적이 없다고 밝힙니다.',
          '**일시 정지 태그.** 본문에 `[pause:500]`을 넣으면 API로 제공되는 모든 모델에 무음이 추가됩니다. README는 main 브랜치 기능으로 안내합니다.',
        ],
      },
      privacy: {
        id: 'data-flow',
        title: '데이터 흐름과 보안',
        content: [
          '**설치한 엔진의 생성 작업은 내 컴퓨터에서 이루어지지만 설치와 모델 다운로드에는 인터넷이 필요합니다.** [README](https://github.com/rsxdalv/TTS-WebUI#integrations)에 따르면 API 키가 없으면 음성 API는 내 컴퓨터에서만 접속을 받습니다.',
          '사용할 경우 텍스트가 외부로 전송될 수 있는 부분은 두 가지입니다. 내장된 MiniMax Cloud TTS와 클라우드 언어 모델을 지정한 Assistant 탭입니다. Assistant는 LM Studio나 Ollama도 사용할 수 있습니다([설계 메모](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/ASSISTANT.md)).',
          '확장 기능은 설치하는 다른 프로그램처럼 다루십시오. [보안 메모](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md)는 설치된 확장이 사용자 권한으로 실행되는 신뢰 코드라고 설명합니다. 제어 포트는 비밀번호가 없고 코드를 설치·실행할 수 있으므로 네트워크에 열지 마십시오([README](https://github.com/rsxdalv/TTS-WebUI#installing-engines-in-docker)).',
        ],
        callouts: [
          {
            type: 'note',
            text: '프로젝트 문서의 내용이며 감사 결과가 아닙니다. PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다. 사용 허락을 받은 음성만 복제하십시오. 프로젝트 README는 타인 사칭을 금지합니다.',
          },
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '플랫폼',
          '라이선스',
          '선택 기준',
        ],
        rows: [
          {
            '앱': '[Voicebox](/ko/power-local-llm/voicebox-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'MIT',
            '선택 기준': '데스크톱 음성 스튜디오가 필요할 때',
          },
          {
            '앱': '[Coqui TTS](/ko/power-local-llm/coqui-tts-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'MPL 2.0',
            '선택 기준': 'Python 라이브러리가 필요할 때',
          },
          {
            '앱': '[Izwi](/ko/power-local-llm/izwi-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'Apache-2.0',
            '선택 기준': '받아쓰기도 필요할 때',
          },
          {
            '앱': '[VoiceStudio](/ko/power-local-llm/voicestudio-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'AGPL-3.0, Pro는 유료',
            '선택 기준': '더빙과 음성 디자인이 필요할 때',
          },
        ],
        note: '다른 선택지는 [음성·오디오 비교](/ko/power-local-llm/local-llm-voice-audio-compared)를 참고하십시오.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '그래픽 카드 없이도 TTS WebUI를 쓸 수 있습니까?',
            a: '런처에서 하드웨어로 CPU를 선택할 수 있습니다. 속도는 엔진에 따라 다르며 테스트하지 않았습니다. 큰 음악 모델은 GPU 없이는 실용적이지 않을 수 있습니다.',
          },
          {
            q: '이전 설치 프로그램에서 어떻게 옮깁니까?',
            a: '새 zip을 새 폴더에 풀고 엔진을 다시 설치한 뒤, 두 프로그램을 모두 종료한 상태에서 출력물, 즐겨찾기, 음성, 데이터, 설정 파일을 복사합니다.',
          },
          {
            q: 'Docker는 업데이트 후에도 엔진을 유지합니까?',
            a: '기본적으로는 유지하지 않습니다. docker-compose.yml의 named volume을 활성화하지 않으면 컨테이너를 다시 만들 때 엔진, 확장, 다운로드 캐시가 삭제됩니다.',
          },
          {
            q: 'Open WebUI나 SillyTavern에서 사용할 수 있습니까?',
            a: 'README에 따르면 가능합니다. 음성 API를 시작하고 클라이언트에 `http://localhost:7778/v1/audio/speech`를 지정합니다.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'TTS WebUI는 저장소를 하나씩 직접 설정하지 않고 여러 로컬 음성·음악 모델을 비교하려는 사람에게 맞습니다. 디스크 공간과 엔진별 설치에 드는 인내, 라이선스에 대한 주의가 필요합니다. 선택할 것이 적은 완성형 음성 앱을 원한다면 위 표의 전문 도구로 시작하는 편이 간단합니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[TTS WebUI README](https://github.com/rsxdalv/TTS-WebUI): 설치, 연동, 라이선스. 2026년 12월 25일 확인.',
          '[릴리스 core-v3.0.0](https://github.com/rsxdalv/TTS-WebUI/releases/tag/core-v3.0.0): 버전과 출시일 2026년 12월 9일.',
          '[ttswebui.com](https://ttswebui.com/): 첫 화면, 설치, 모델 페이지. 2026년 12월 25일 확인.',
          '저장소의 [GPU 선택 항목](https://github.com/rsxdalv/TTS-WebUI/blob/main/core/internal/gpu/gpu.go), [보안 메모](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/SECURITY-NOTES.md), [설치 구조](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/core-rewrite/INSTALL-LAYOUT.md), [이슈 상태](https://github.com/rsxdalv/TTS-WebUI/blob/main/documentation/issue-triage/STATUS-2026-12-22.md).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Voicebox 리뷰](/ko/power-local-llm/voicebox-review): 음성 복제를 지원하는 로컬 음성 스튜디오.',
          '[Coqui TTS 리뷰](/ko/power-local-llm/coqui-tts-review): Python 음성 라이브러리.',
          '[음성·오디오 비교](/ko/power-local-llm/local-llm-voice-audio-compared): 리뷰한 도구를 나란히 비교.',
          '[로컬 AI 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 목록.',
        ],
      },
    },
  },
}
