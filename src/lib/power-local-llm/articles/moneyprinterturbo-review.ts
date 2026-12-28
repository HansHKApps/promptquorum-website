// MoneyPrinterTurbo Review
// Slug: moneyprinterturbo-review
// Companion to: short-video-factory-review, openshorts-review, openmontage-review, openchatcut-review
// Sources (all read 2026-12-25, no hands-on testing): GitHub README (EN/ZH/JA), desktop/README.md, config.example.toml,
// release v1.3.13 (2026-12-15), issues #1907 and #1874. No separate official website found (repository homepage field empty,
// no website link in the README), so there is no Website row. No privacy-policy page found. No prices are stated in any locale.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://github.com/harry0703/MoneyPrinterTurbo',
    nugget: {"angle": "short videos from a single topic, made on your own Windows, Mac or Linux computer", "fact": "MoneyPrinterTurbo automates short videos on your own Windows, Mac or Linux computer, with cloud or local services of your choice.", "sourceUrl": "https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md", "readDate": "2026-12-25"},
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Image & Video Generation',
    title: 'MoneyPrinterTurbo Review: Short Videos From a Single Topic',
    seoTitle: 'MoneyPrinterTurbo Review: Short Videos From a Single Topic',
    intro: 'MoneyPrinterTurbo is a free, MIT-licensed tool that builds a short video from a topic or keyword: script, voiceover, footage, subtitles and music. This review is based on the [project repository](https://github.com/harry0703/MoneyPrinterTurbo), its documentation and its issue tracker, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'MoneyPrinterTurbo turns a topic into a short video on your own Windows, Mac or Linux computer, with a choice of cloud or local services. Setup and music.',
    twitterDescription: 'MoneyPrinterTurbo turns a topic into a short video on your own Windows, Mac or Linux computer, with a choice of cloud or local services. Setup and music.',
    audience: 'Creators and developers who want to automate short videos and need to know which parts run on their own computer, what is sent to outside services and what to check before publishing.',
    readTime: '6 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MoneyPrinterTurbo review',
    targetKeywords: [
      'moneyprinterturbo review',
      'moneyprinterturbo ollama',
      'moneyprinterturbo download',
      'ai short video generator open source',
      'is moneyprinterturbo safe',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**MoneyPrinterTurbo automates short videos on your own Windows, Mac or Linux computer, but check the soundtrack first: its [README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) says the default background songs include music from YouTube videos.** **Delete or replace them if you lack the rights, because the background-music setting picks a random song by default.**',
    quickAnswerTop: {
      en: {
        question: 'Does MoneyPrinterTurbo run entirely on my computer?',
        answer: 'Not with every setting. The app and the rendering run on your machine, and it can use a model through Ollama, but stock footage, many language models and the free default voice are online services.',
        bullets: [
          'Desktop downloads for Apple Silicon Macs, Windows and Ubuntu.',
          'The project lists 4 CPU cores and 4 GB of RAM as the minimum, with no graphics card required.',
          'Version 1.3.13 is dated 15 December 2026.',
          'Most cloud providers need your own API key and may charge for use.',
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
        label: 'Before You Install MoneyPrinterTurbo',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is MoneyPrinterTurbo?',
        anchor: 'what-is-moneyprinterturbo',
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
            text: 'MoneyPrinterTurbo is an open-source app that assembles a narrated, subtitled short video from a topic.',
          },
          {
            type: 'plain-terms',
            text: 'You type a subject, the tool asks a language model for a script, fetches or reuses clips, adds a voice, captions and music, and saves a video file.',
          },
        ],
        items: [
          'Maintenance: version 1.3.13 was released on 15 December 2026 and the code changed on 25 December 2026, so no stale-project warning applies.',
          'Music: replace the bundled background songs before you publish anything.',
          'Privacy: a fully local setup needs you to change the defaults for the model, the voice and the footage.',
          'Security: an open issue lists six published CVEs for versions up to 1.2.6, so use a current release.',
          'Licence: MIT, according to the repository.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the repository, documentation and issue tracker read on 25 December 2026. PromptQuorum has not run MoneyPrinterTurbo, so video quality and speed are not assessed.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install MoneyPrinterTurbo',
        content: '**Settle these points before the first video, especially if you plan to publish.**',
        items: [
          'What the headline features do not say: the [README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) notes that some default songs come from YouTube videos.',
          'Known problems: [issue 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907) asks the project to publish advisories for six CVEs affecting versions up to 1.2.6; the maintainer replied that the fixed versions would be checked and documented.',
          'Be careful: keep the web interface and API on your own machine unless you have secured them; the project documents a setting that opens the web interface to your local network.',
          'Alternatives: [Short Video Factory](/power-local-llm/short-video-factory-review) to work from your own clips, or [OpenShorts](/power-local-llm/openshorts-review) to cut long videos into shorts.',
          'What this page adds: the local and online parts listed side by side, plus the music and security points.',
        ],
      },
      overview: {
        id: 'what-is-moneyprinterturbo',
        title: 'What Is MoneyPrinterTurbo?',
        content: [
          '**MoneyPrinterTurbo is a Python application with a web interface, a command line, an API and a desktop app.** It is published by the GitHub user harry0703 in the [MoneyPrinterTurbo repository](https://github.com/harry0703/MoneyPrinterTurbo), which is where the code, releases and issues live.',
          'It writes or accepts a script, adds narration, picks footage, burns in subtitles and mixes background music. Output formats are vertical 9:16, landscape 16:9 and square 1:1. The repository describes many paid AI services as optional sources, several of them from project sponsors.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**The easiest route is the desktop download from the GitHub release page; Python and Docker routes exist too.**',
        ],
        columns: [
          'Option',
          'Details',
        ],
        rows: [
          {
            Option: 'Mac',
            Details: 'Apple Silicon, macOS 14 or later: [ZIP from the release page](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            Option: 'Windows / Linux',
            Details: 'Windows x64 or Ubuntu 22.04 x64: [ZIP from the release page](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            Option: 'Python',
            Details: 'Python 3.11 or later, then `pip install mpt` and `mpt webui`',
          },
          {
            Option: 'Docker',
            Details: '`docker compose -f docker-compose.release.yml up` in a cloned folder',
          },
          {
            Option: 'Source code',
            Details: '[GitHub repository](https://github.com/harry0703/MoneyPrinterTurbo) (MIT)',
          },
          {
            Option: 'Privacy policy',
            Details: 'No separate page found',
          },
        ],
        note: 'Extract the whole ZIP before starting the app. The project says the PyPI package is `mpt`, and that the package named after the app on PyPI is run by a third party.',
      },
      features: {
        id: 'key-features',
        title: 'What It Does',
        content: [
          '**The functions below are taken from the project documentation.**',
        ],
        items: [
          '**Script to video.** A topic or your own script becomes a narrated video with subtitles.',
          '**Footage choices.** Use your own images and videos, stock libraries with an API key, or paid AI video services.',
          '**Voices.** Edge TTS is free without a key; other cloud voices and self-hosted Chatterbox or Kokoro are listed.',
          '**Subtitles.** Timed from the voice engine by default, or transcribed locally with faster-whisper after a model download.',
          '**Batch and publishing.** Several videos per run, and optional upload to TikTok, Instagram and YouTube Shorts through an outside upload service.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'Local Models and Data Flow',
        content: [
          '**Rendering happens on your computer, but several default inputs come from the internet.** A language model can run locally through Ollama; cloud providers receive your topic and prompts. Edge TTS is Microsoft\'s online voice service, and stock libraries receive your search terms.',
          'To keep content on your machine as far as possible, choose an Ollama model, your own footage, a self-hosted voice and local Whisper subtitles. The [example configuration](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml) lists the default model provider as a cloud one, and automatic uploading is switched off there.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'We found no privacy policy for the project. PromptQuorum has not inspected the app\'s network traffic, so the description above rests on the documentation.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Who Should Use It',
        items: [
          '**Creators who want drafts at volume** and will check facts, rights and music before posting.',
          '**Developers** who want an API or command line to script video production.',
          '**Local-model users** prepared to configure Ollama, a local voice and their own clips.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limits and Cautions',
        items: [
          '**Not an original-footage generator by default.** It assembles clips; generated footage needs extra services.',
          '**Rights are your job.** Music, stock clips and AI output each have their own terms.',
          '**Setup varies.** The desktop build for Mac is Apple Silicon only.',
          '**Sponsor links.** The README carries many sponsored provider offers; compare before paying.',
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
            Tool: '[Short Video Factory](/power-local-llm/short-video-factory-review)',
            'What it is': 'Desktop editor that builds clips from a prompt and your media',
            'Choose it when': 'you already have your own footage',
          },
          {
            Tool: '[OpenShorts](/power-local-llm/openshorts-review)',
            'What it is': 'Cuts long videos into captioned vertical shorts',
            'Choose it when': 'your source is a long recording',
          },
          {
            Tool: '[OpenMontage](/power-local-llm/openmontage-review)',
            'What it is': 'Agentic video production driven by a coding assistant',
            'Choose it when': 'you want an assistant to direct each step',
          },
          {
            Tool: '[OpenChatCut](/power-local-llm/openchatcut-review)',
            'What it is': 'AI video editor with a multitrack timeline',
            'Choose it when': 'you want to edit on a timeline',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is MoneyPrinterTurbo free?',
            a: 'The code is free under the MIT license. Paid language models, voices or video services that you connect are billed by those providers.',
          },
          {
            q: 'Do I need a graphics card?',
            a: 'No, per the README. A GPU is recommended if you want faster local transcription and video processing.',
          },
          {
            q: 'Can it post videos for me?',
            a: 'Optionally. It uses the Upload-Post service, which needs its own account and key, and you should review every video first.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'MoneyPrinterTurbo is an actively maintained way to automate narrated short videos, with desktop downloads that spare you a Python setup. Its weak point for publishers is that the defaults lean on online services and a music folder whose rights you have to check yourself. Use it if you are willing to swap the music, review each result and keep it updated.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Project README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) — features, requirements, music note, read 25 December 2026.',
          '[Release v1.3.13](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13) — downloads and changes, dated 15 December 2026.',
          '[Issue 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907) — published CVEs and the maintainer reply.',
          '[Example configuration](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml) — providers, upload and subtitle settings.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[Short Video Factory](/power-local-llm/short-video-factory-review) — Desktop editor that builds clips from a prompt and your media',
          '[OpenShorts](/power-local-llm/openshorts-review) — Cuts long videos into captioned vertical shorts',
          '[OpenMontage](/power-local-llm/openmontage-review) — Agentic video production driven by a coding assistant',
          '[OpenChatCut](/power-local-llm/openchatcut-review) — AI video editor with a multitrack timeline',
          '[Local AI App Directory](/directory) — the full catalogue of local AI tools.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'MoneyPrinterTurbo Review: Short Videos From a Single Topic',
      description: 'MoneyPrinterTurbo turns a topic into a short video on your own Windows, Mac or Linux computer, with a choice of cloud or local services. Setup and music.',
      url: 'https://www.promptquorum.com/power-local-llm/moneyprinterturbo-review',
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
          name: 'MoneyPrinterTurbo',
        },
        {
          '@type': 'Thing',
          name: 'Short video generation',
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
        '@id': 'https://www.promptquorum.com/power-local-llm/moneyprinterturbo-review',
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
          name: 'MoneyPrinterTurbo Review',
          item: 'https://www.promptquorum.com/power-local-llm/moneyprinterturbo-review',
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
    title: 'MoneyPrinterTurbo im Check: Kurzvideos aus einem Thema',
    seoTitle: 'MoneyPrinterTurbo im Check: Kurzvideos aus einem Thema',
    intro: 'MoneyPrinterTurbo ist ein kostenloses Werkzeug unter MIT-Lizenz, das aus einem Thema oder Stichwort ein Kurzvideo baut: Skript, Sprecher, Bildmaterial, Untertitel und Musik. Grundlage sind das [Projekt-Repository](https://github.com/harry0703/MoneyPrinterTurbo), die Dokumentation und der Issue-Tracker, gelesen am 25. Dezember 2026; PromptQuorum hat die Software weder installiert noch getestet.',
    metaDescription: 'MoneyPrinterTurbo macht aus einem Thema ein Kurzvideo auf Ihrem Windows-, Mac- oder Linux-Rechner, mit Cloud- oder lokalen Diensten. Setup und Musik.',
    twitterDescription: 'MoneyPrinterTurbo macht aus einem Thema ein Kurzvideo auf Ihrem Windows-, Mac- oder Linux-Rechner, mit Cloud- oder lokalen Diensten. Setup und Musik.',
    audience: 'Für Creator und Entwickler, die Kurzvideos automatisieren wollen und wissen müssen, was lokal läuft, was an externe Dienste geht und was vor der Veröffentlichung zu prüfen ist.',
    readTime: '6 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MoneyPrinterTurbo review',
    targetKeywords: [
      'moneyprinterturbo deutsch',
      'moneyprinterturbo ollama',
      'moneyprinterturbo download',
      'ki kurzvideo generator open source',
      'ist moneyprinterturbo sicher',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**MoneyPrinterTurbo automatisiert Kurzvideos auf Ihrem Windows-, Mac- oder Linux-Rechner, doch prüfen Sie zuerst die Tonspur: Laut [README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) enthalten die mitgelieferten Hintergrundsongs Musik aus YouTube-Videos.** **Löschen oder ersetzen Sie sie, wenn Ihnen die Rechte fehlen, denn standardmäßig wird ein zufälliger Song gewählt.**',
    quickAnswerTop: {
      de: {
        question: 'Läuft MoneyPrinterTurbo vollständig auf meinem Rechner?',
        answer: 'Nicht mit jeder Einstellung. App und Rendern laufen auf Ihrem Gerät, ein Modell lässt sich über Ollama nutzen, aber Stockmaterial, viele Sprachmodelle und die kostenlose Standardstimme sind Online-Dienste.',
        bullets: [
          'Desktop-Downloads für Macs mit Apple Silicon, Windows und Ubuntu.',
          'Das Projekt nennt mindestens 4 CPU-Kerne und 4 GB RAM; eine Grafikkarte ist nicht nötig.',
          'Version 1.3.13 ist auf den 15. Dezember 2026 datiert.',
          'Die meisten Cloud-Anbieter verlangen einen eigenen API-Schlüssel und können Kosten berechnen.',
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
        label: 'Vor der Installation von MoneyPrinterTurbo',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist MoneyPrinterTurbo?',
        anchor: 'what-is-moneyprinterturbo',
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
            text: 'MoneyPrinterTurbo ist eine Open-Source-App, die aus einem Thema ein vertontes, untertiteltes Kurzvideo zusammenstellt.',
          },
          {
            type: 'plain-terms',
            text: 'Sie geben ein Thema ein, ein Sprachmodell liefert das Skript, das Werkzeug holt oder nutzt Clips, ergänzt Stimme, Untertitel und Musik und speichert eine Videodatei.',
          },
        ],
        items: [
          'Pflege: Version 1.3.13 erschien am 15. Dezember 2026, der Code wurde am 25. Dezember 2026 geändert; eine Warnung wegen Stillstands ist nicht nötig.',
          'Musik: Ersetzen Sie die mitgelieferten Songs, bevor Sie etwas veröffentlichen.',
          'Datenschutz: Für eine vollständig lokale Nutzung müssen Sie die Vorgaben für Modell, Stimme und Bildmaterial ändern.',
          'Sicherheit: Ein offenes Issue führt sechs veröffentlichte CVEs für Versionen bis 1.2.6 auf; nutzen Sie eine aktuelle Version.',
          'Lizenz: MIT laut Repository.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Repository, Dokumentation und Issue-Tracker, gelesen am 25. Dezember 2026. PromptQuorum hat MoneyPrinterTurbo nicht ausgeführt; Videoqualität und Tempo sind nicht bewertet.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von MoneyPrinterTurbo',
        content: '**Klären Sie diese Punkte vor dem ersten Video, besonders wenn Sie veröffentlichen wollen.**',
        items: [
          'Was die Funktionsliste nicht betont: Das [README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) weist darauf hin, dass manche Standardsongs aus YouTube-Videos stammen.',
          'Bekannte Probleme: [Issue 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907) bittet um Sicherheitshinweise zu sechs CVEs, die Versionen bis 1.2.6 betreffen; laut Antwort des Maintainers sollen die korrigierten Versionen geprüft und dokumentiert werden.',
          'Vorsicht: Lassen Sie Weboberfläche und API auf dem eigenen Rechner, solange sie nicht abgesichert sind; das Projekt dokumentiert eine Einstellung, die die Oberfläche im lokalen Netz öffnet.',
          'Alternativen: [Short Video Factory](/de/power-local-llm/short-video-factory-review) für eigene Clips oder [OpenShorts](/de/power-local-llm/openshorts-review), um lange Videos zu schneiden.',
          'Was diese Seite ergänzt: lokale und Online-Teile nebeneinander sowie die Punkte zu Musik und Sicherheit.',
        ],
      },
      overview: {
        id: 'what-is-moneyprinterturbo',
        title: 'Was ist MoneyPrinterTurbo?',
        content: [
          '**MoneyPrinterTurbo ist eine Python-Anwendung mit Weboberfläche, Kommandozeile, API und Desktop-App.** Veröffentlicht wird sie vom GitHub-Nutzer harry0703 im [MoneyPrinterTurbo-Repository](https://github.com/harry0703/MoneyPrinterTurbo), wo Code, Releases und Issues liegen.',
          'Die App schreibt oder übernimmt ein Skript, ergänzt die Vertonung, wählt Material, brennt Untertitel ein und mischt Hintergrundmusik. Ausgegeben wird hochkant 9:16, quer 16:9 oder quadratisch 1:1. Viele kostenpflichtige KI-Dienste sind optionale Quellen, mehrere davon von Projektsponsoren.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Herunterladen und installieren',
        content: [
          '**Am einfachsten ist der Desktop-Download von der GitHub-Release-Seite; es gibt auch Wege über Python und Docker.**',
        ],
        columns: [
          'Option',
          'Angaben',
        ],
        rows: [
          {
            Option: 'Mac',
            Angaben: 'Apple Silicon, macOS 14 oder neuer: [ZIP auf der Release-Seite](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            Option: 'Windows / Linux',
            Angaben: 'Windows x64 oder Ubuntu 22.04 x64: [ZIP auf der Release-Seite](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            Option: 'Python',
            Angaben: 'Python 3.11 oder neuer, dann `pip install mpt` und `mpt webui`',
          },
          {
            Option: 'Docker',
            Angaben: '`docker compose -f docker-compose.release.yml up` im geklonten Ordner',
          },
          {
            Option: 'Quellcode',
            Angaben: '[GitHub-Repository](https://github.com/harry0703/MoneyPrinterTurbo) (MIT)',
          },
          {
            Option: 'Datenschutzerklärung',
            Angaben: 'Keine eigene Seite gefunden',
          },
        ],
        note: 'Entpacken Sie das ganze ZIP vor dem Start. Laut Projekt heißt das PyPI-Paket `mpt`; das nach der App benannte Paket auf PyPI pflegt ein Dritter.',
      },
      features: {
        id: 'key-features',
        title: 'Was es kann',
        content: [
          '**Die folgenden Funktionen stammen aus der Projektdokumentation.**',
        ],
        items: [
          '**Vom Skript zum Video.** Ein Thema oder eigenes Skript wird zum vertonten Video mit Untertiteln.',
          '**Bildmaterial.** Eigene Bilder und Videos, Stockarchive mit API-Schlüssel oder kostenpflichtige KI-Videodienste.',
          '**Stimmen.** Edge TTS ist ohne Schlüssel kostenlos; genannt werden auch Cloud-Stimmen sowie selbst gehostetes Chatterbox oder Kokoro.',
          '**Untertitel.** Standardmäßig nach den Zeitmarken der Stimme, alternativ lokal mit faster-whisper nach einem Modell-Download.',
          '**Stapel und Veröffentlichung.** Mehrere Videos pro Lauf und optionaler Upload zu TikTok, Instagram und YouTube Shorts über einen externen Dienst.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'Lokale Modelle und Datenfluss',
        content: [
          '**Das Rendern läuft auf Ihrem Rechner, mehrere Standardquellen kommen jedoch aus dem Internet.** Ein Sprachmodell kann lokal über Ollama laufen; Cloud-Anbieter erhalten Thema und Prompts. Edge TTS ist der Online-Sprachdienst von Microsoft, Stockarchive erhalten Ihre Suchbegriffe.',
          'Damit Inhalte möglichst lokal bleiben, wählen Sie ein Ollama-Modell, eigenes Material, eine selbst gehostete Stimme und lokale Whisper-Untertitel. Die [Beispielkonfiguration](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml) sieht als Standard-Modellanbieter einen Cloud-Dienst vor; der automatische Upload ist dort ausgeschaltet.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Wir haben keine Datenschutzerklärung des Projekts gefunden. PromptQuorum hat den Netzwerkverkehr nicht untersucht; die Darstellung stützt sich auf die Dokumentation.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Für wen es sich eignet',
        items: [
          '**Creator, die viele Entwürfe brauchen** und Fakten, Rechte und Musik vor dem Posten prüfen.',
          '**Entwickler**, die die Videoproduktion per API oder Kommandozeile skripten wollen.',
          '**Nutzer lokaler Modelle**, die Ollama, eine lokale Stimme und eigene Clips einrichten.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Grenzen und Vorsichtspunkte',
        items: [
          '**Kein Generator für eigenes Filmmaterial im Standard.** Die App montiert Clips; generiertes Material braucht zusätzliche Dienste.',
          '**Rechte sind Ihre Aufgabe.** Musik, Stockclips und KI-Ausgaben haben eigene Bedingungen.',
          '**Die Einrichtung variiert.** Die Mac-Desktopversion läuft nur auf Apple Silicon.',
          '**Sponsorenlinks.** Das README enthält viele gesponserte Anbieterangebote; vergleichen Sie vor dem Bezahlen.',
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
            Tool: '[Short Video Factory](/de/power-local-llm/short-video-factory-review)',
            'Was es ist': 'Desktop-Editor, der Clips aus Prompt und eigenem Material baut',
            'Sinnvoll, wenn': 'Sie eigenes Material haben',
          },
          {
            Tool: '[OpenShorts](/de/power-local-llm/openshorts-review)',
            'Was es ist': 'Schneidet lange Videos in untertitelte Hochkant-Shorts',
            'Sinnvoll, wenn': 'Ihre Quelle eine lange Aufnahme ist',
          },
          {
            Tool: '[OpenMontage](/de/power-local-llm/openmontage-review)',
            'Was es ist': 'Agentische Videoproduktion mit einem Coding-Assistenten',
            'Sinnvoll, wenn': 'ein Assistent jeden Schritt führen soll',
          },
          {
            Tool: '[OpenChatCut](/de/power-local-llm/openchatcut-review)',
            'Was es ist': 'KI-Videoeditor mit Mehrspur-Timeline',
            'Sinnvoll, wenn': 'Sie auf der Timeline arbeiten wollen',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist MoneyPrinterTurbo kostenlos?',
            a: 'Der Code steht kostenlos unter MIT-Lizenz. Angebundene kostenpflichtige Modelle, Stimmen oder Videodienste rechnen deren Anbieter ab.',
          },
          {
            q: 'Brauche ich eine Grafikkarte?',
            a: 'Laut README nein. Eine GPU wird empfohlen, wenn lokale Transkription und Videoverarbeitung schneller laufen sollen.',
          },
          {
            q: 'Kann es Videos für mich posten?',
            a: 'Optional. Dafür wird der Dienst Upload-Post mit eigenem Konto und Schlüssel genutzt; prüfen Sie vorher jedes Video.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'MoneyPrinterTurbo ist ein gut gepflegter Weg, vertonte Kurzvideos zu automatisieren, und die Desktop-Downloads ersparen die Python-Einrichtung. Die Schwachstelle für Veröffentlichende: Die Vorgaben stützen sich auf Online-Dienste und einen Musikordner, dessen Rechte Sie selbst prüfen müssen. Geeignet, wenn Sie die Musik austauschen, jedes Ergebnis prüfen und aktuell bleiben.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Projekt-README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) — Funktionen, Anforderungen, Musikhinweis, gelesen am 25. Dezember 2026.',
          '[Release v1.3.13](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13) — Downloads und Änderungen, datiert 15. Dezember 2026.',
          '[Issue 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907) — veröffentlichte CVEs und Antwort des Maintainers.',
          '[Beispielkonfiguration](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml) — Anbieter, Upload und Untertitel.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[Short Video Factory](/de/power-local-llm/short-video-factory-review) — Desktop-Editor, der Clips aus Prompt und eigenem Material baut',
          '[OpenShorts](/de/power-local-llm/openshorts-review) — Schneidet lange Videos in untertitelte Hochkant-Shorts',
          '[OpenMontage](/de/power-local-llm/openmontage-review) — Agentische Videoproduktion mit einem Coding-Assistenten',
          '[OpenChatCut](/de/power-local-llm/openchatcut-review) — KI-Videoeditor mit Mehrspur-Timeline',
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
    theme: 'Image & Video Generation',
    title: 'MoneyPrinterTurbo : des vidéos courtes à partir d’un sujet',
    seoTitle: 'MoneyPrinterTurbo : des vidéos courtes à partir d’un sujet',
    intro: 'MoneyPrinterTurbo est un outil gratuit sous licence MIT qui construit une vidéo courte à partir d’un thème ou d’un mot-clé : script, voix off, images, sous-titres et musique. Cet avis s’appuie sur le [dépôt du projet](https://github.com/harry0703/MoneyPrinterTurbo), sa documentation et son suivi des problèmes, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'MoneyPrinterTurbo transforme un sujet en vidéo courte sur votre ordinateur Windows, Mac ou Linux, avec services cloud ou locaux au choix.',
    twitterDescription: 'MoneyPrinterTurbo transforme un sujet en vidéo courte sur votre ordinateur Windows, Mac ou Linux, avec services cloud ou locaux au choix.',
    audience: 'Créateurs et développeurs qui veulent automatiser des vidéos courtes et savoir ce qui tourne sur leur machine, ce qui part vers des services externes et quoi vérifier avant de publier.',
    readTime: '6 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MoneyPrinterTurbo review',
    targetKeywords: [
      'moneyprinterturbo avis',
      'moneyprinterturbo ollama',
      'moneyprinterturbo télécharger',
      'générateur vidéo courte ia open source',
      'moneyprinterturbo est-il sûr',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**MoneyPrinterTurbo automatise des vidéos courtes sur votre ordinateur Windows, Mac ou Linux, mais vérifiez d’abord la bande son : selon le [README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md), les musiques de fond par défaut incluent des titres issus de vidéos YouTube.** **Supprimez-les ou remplacez-les sans les droits, car un morceau est choisi au hasard par défaut.**',
    quickAnswerTop: {
      fr: {
        question: 'MoneyPrinterTurbo fonctionne-t-il entièrement sur mon ordinateur ?',
        answer: 'Pas avec tous les réglages. L’application et le rendu tournent sur votre machine et un modèle peut passer par Ollama, mais les banques d’images, de nombreux modèles et la voix gratuite par défaut sont des services en ligne.',
        bullets: [
          'Téléchargements pour Mac Apple Silicon, Windows et Ubuntu.',
          'Le projet indique au minimum 4 cœurs et 4 Go de RAM, sans carte graphique obligatoire.',
          'La version 1.3.13 date du 15 décembre 2026.',
          'La plupart des fournisseurs cloud exigent votre clé API et peuvent facturer l’usage.',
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
        label: 'Avant d’installer MoneyPrinterTurbo',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que MoneyPrinterTurbo ?',
        anchor: 'what-is-moneyprinterturbo',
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
            text: 'MoneyPrinterTurbo est une application open source qui assemble une vidéo courte commentée et sous-titrée à partir d’un thème.',
          },
          {
            type: 'plain-terms',
            text: 'Vous saisissez un sujet, un modèle de langage écrit le script, l’outil récupère des clips, ajoute voix, sous-titres et musique, puis enregistre un fichier vidéo.',
          },
        ],
        items: [
          'Entretien : la version 1.3.13 est sortie le 15 décembre 2026 et le code a changé le 25 décembre 2026 ; aucune alerte d’abandon.',
          'Musique : remplacez les morceaux fournis avant toute publication.',
          'Confidentialité : un usage entièrement local impose de changer les réglages du modèle, de la voix et des images.',
          'Sécurité : un ticket ouvert recense six CVE publiées pour les versions jusqu’à la 1.2.6 ; utilisez une version récente.',
          'Licence : MIT selon le dépôt.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Établi d’après le dépôt, la documentation et le suivi des problèmes lus le 25 décembre 2026. PromptQuorum n’a pas exécuté MoneyPrinterTurbo ; la qualité vidéo et la vitesse ne sont pas évaluées.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer MoneyPrinterTurbo',
        content: '**Réglez ces points avant la première vidéo, surtout si vous comptez publier.**',
        items: [
          'Ce que la liste des fonctions ne met pas en avant : le [README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) signale que certains morceaux par défaut viennent de vidéos YouTube.',
          'Problèmes connus : le [ticket 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907) demande des avis de sécurité pour six CVE touchant les versions jusqu’à la 1.2.6 ; le mainteneur a répondu que les versions corrigées seraient vérifiées et documentées.',
          'Prudence : gardez l’interface web et l’API sur votre machine tant qu’elles ne sont pas protégées ; le projet documente un réglage qui ouvre l’interface au réseau local.',
          'Alternatives : [Short Video Factory](/fr/power-local-llm/short-video-factory-review) pour vos propres clips, ou [OpenShorts](/fr/power-local-llm/openshorts-review) pour découper de longues vidéos.',
          'Ce que cette page ajoute : les parties locales et en ligne côte à côte, plus les points musique et sécurité.',
        ],
      },
      overview: {
        id: 'what-is-moneyprinterturbo',
        title: 'Qu’est-ce que MoneyPrinterTurbo ?',
        content: [
          '**MoneyPrinterTurbo est une application Python avec interface web, ligne de commande, API et application de bureau.** Elle est publiée par l’utilisateur GitHub harry0703 dans le [dépôt MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo), où se trouvent le code, les versions et les tickets.',
          'Elle rédige ou reprend un script, ajoute la narration, choisit les images, incruste les sous-titres et mixe la musique. Les formats de sortie sont 9:16, 16:9 et 1:1. De nombreux services IA payants sont des sources facultatives, plusieurs venant des sponsors du projet.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Obtenir',
        content: [
          '**La voie la plus simple est le téléchargement depuis la page des versions GitHub ; Python et Docker sont aussi possibles.**',
        ],
        columns: [
          'Option',
          'Détails',
        ],
        rows: [
          {
            Option: 'Mac',
            Détails: 'Apple Silicon, macOS 14 ou plus : [ZIP sur la page de version](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            Option: 'Windows / Linux',
            Détails: 'Windows x64 ou Ubuntu 22.04 x64 : [ZIP sur la page de version](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            Option: 'Python',
            Détails: 'Python 3.11 ou plus, puis `pip install mpt` et `mpt webui`',
          },
          {
            Option: 'Docker',
            Détails: '`docker compose -f docker-compose.release.yml up` dans le dossier cloné',
          },
          {
            Option: 'Code source',
            Détails: '[Dépôt GitHub](https://github.com/harry0703/MoneyPrinterTurbo) (MIT)',
          },
          {
            Option: 'Politique de confidentialité',
            Détails: 'Aucune page dédiée trouvée',
          },
        ],
        note: 'Extrayez tout le ZIP avant de lancer l’application. Le projet précise que le paquet PyPI s’appelle `mpt` et que celui portant le nom de l’application est tenu par un tiers.',
      },
      features: {
        id: 'key-features',
        title: 'Ce qu’il fait',
        content: [
          '**Les fonctions ci-dessous viennent de la documentation du projet.**',
        ],
        items: [
          '**Du script à la vidéo.** Un thème ou votre script devient une vidéo commentée et sous-titrée.',
          '**Images.** Vos photos et vidéos, des banques d’images avec clé API ou des services vidéo IA payants.',
          '**Voix.** Edge TTS est gratuit sans clé ; des voix cloud et Chatterbox ou Kokoro auto-hébergés sont aussi cités.',
          '**Sous-titres.** Calés sur la voix par défaut, ou transcrits en local avec faster-whisper après téléchargement du modèle.',
          '**Lots et publication.** Plusieurs vidéos par exécution et envoi facultatif vers TikTok, Instagram et YouTube Shorts via un service tiers.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'Modèles locaux et flux de données',
        content: [
          '**Le rendu a lieu sur votre ordinateur, mais plusieurs sources par défaut viennent d’internet.** Un modèle de langage peut tourner en local avec Ollama ; les fournisseurs cloud reçoivent votre thème et vos prompts. Edge TTS est le service vocal en ligne de Microsoft, et les banques d’images reçoivent vos recherches.',
          'Pour garder autant que possible les contenus en local, choisissez un modèle Ollama, vos images, une voix auto-hébergée et les sous-titres Whisper locaux. La [configuration d’exemple](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml) désigne par défaut un fournisseur cloud ; l’envoi automatique y est désactivé.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Nous n’avons trouvé aucune politique de confidentialité du projet. PromptQuorum n’a pas inspecté le trafic réseau ; la description repose sur la documentation.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'À qui il convient',
        items: [
          '**Les créateurs qui veulent des brouillons en quantité** et vérifient faits, droits et musique avant de publier.',
          '**Les développeurs** qui veulent scripter la production par API ou ligne de commande.',
          '**Les utilisateurs de modèles locaux** prêts à configurer Ollama, une voix locale et leurs clips.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limites et précautions',
        items: [
          '**Pas un générateur d’images originales par défaut.** L’outil assemble des clips ; la génération demande d’autres services.',
          '**Les droits vous incombent.** Musique, clips et sorties d’IA ont leurs propres conditions.',
          '**L’installation varie.** La version Mac de bureau exige Apple Silicon.',
          '**Liens sponsorisés.** Le README contient de nombreuses offres ; comparez avant de payer.',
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
            Outil: '[Short Video Factory](/fr/power-local-llm/short-video-factory-review)',
            'Ce que c’est': 'Éditeur de bureau qui construit des clips à partir d’un prompt et de vos médias',
            'À choisir si': 'vous avez déjà vos images',
          },
          {
            Outil: '[OpenShorts](/fr/power-local-llm/openshorts-review)',
            'Ce que c’est': 'Découpe de longues vidéos en shorts verticaux sous-titrés',
            'À choisir si': 'votre source est un long enregistrement',
          },
          {
            Outil: '[OpenMontage](/fr/power-local-llm/openmontage-review)',
            'Ce que c’est': 'Production vidéo agentique pilotée par un assistant de code',
            'À choisir si': 'vous voulez qu’un assistant dirige chaque étape',
          },
          {
            Outil: '[OpenChatCut](/fr/power-local-llm/openchatcut-review)',
            'Ce que c’est': 'Éditeur vidéo IA avec montage multipiste',
            'À choisir si': 'vous voulez monter sur une timeline',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'MoneyPrinterTurbo est-il gratuit ?',
            a: 'Le code est gratuit sous licence MIT. Les modèles, voix ou services vidéo payants connectés sont facturés par leurs fournisseurs.',
          },
          {
            q: 'Faut-il une carte graphique ?',
            a: 'Non d’après le README. Un GPU est conseillé pour accélérer la transcription locale et le traitement vidéo.',
          },
          {
            q: 'Peut-il publier à ma place ?',
            a: 'En option. Il passe par le service Upload-Post, avec compte et clé distincts ; relisez chaque vidéo avant.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'MoneyPrinterTurbo est un moyen bien entretenu d’automatiser des vidéos courtes commentées, et les téléchargements de bureau évitent d’installer Python. Son point faible pour publier : les réglages par défaut s’appuient sur des services en ligne et un dossier musical dont il faut vérifier les droits vous-même. À choisir si vous changez la musique, relisez chaque résultat et mettez à jour.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[README du projet](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) — fonctions, prérequis, note sur la musique, lu le 25 décembre 2026.',
          '[Version 1.3.13](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13) — téléchargements et changements, datée du 15 décembre 2026.',
          '[Ticket 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907) — CVE publiées et réponse du mainteneur.',
          '[Configuration d’exemple](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml) — fournisseurs, envoi et sous-titres.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[Short Video Factory](/fr/power-local-llm/short-video-factory-review) — Éditeur de bureau qui construit des clips à partir d’un prompt et de vos médias',
          '[OpenShorts](/fr/power-local-llm/openshorts-review) — Découpe de longues vidéos en shorts verticaux sous-titrés',
          '[OpenMontage](/fr/power-local-llm/openmontage-review) — Production vidéo agentique pilotée par un assistant de code',
          '[OpenChatCut](/fr/power-local-llm/openchatcut-review) — Éditeur vidéo IA avec montage multipiste',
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
    theme: 'Image & Video Generation',
    title: 'MoneyPrinterTurbo: vídeos cortos a partir de un tema',
    seoTitle: 'MoneyPrinterTurbo: vídeos cortos a partir de un tema',
    intro: 'MoneyPrinterTurbo es una herramienta gratuita con licencia MIT que crea un vídeo corto a partir de un tema o palabra clave: guion, locución, imágenes, subtítulos y música. Esta reseña se basa en el [repositorio del proyecto](https://github.com/harry0703/MoneyPrinterTurbo), su documentación y sus incidencias, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'MoneyPrinterTurbo convierte un tema en un vídeo corto en tu equipo Windows, Mac o Linux, con servicios en la nube o locales a elección.',
    twitterDescription: 'MoneyPrinterTurbo convierte un tema en un vídeo corto en tu equipo Windows, Mac o Linux, con servicios en la nube o locales a elección.',
    audience: 'Creadores y desarrolladores que quieren automatizar vídeos cortos y saber qué se ejecuta en su equipo, qué se envía a servicios externos y qué revisar antes de publicar.',
    readTime: '6 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MoneyPrinterTurbo review',
    targetKeywords: [
      'moneyprinterturbo español',
      'moneyprinterturbo ollama',
      'moneyprinterturbo descargar',
      'generador de vídeos cortos ia open source',
      'es seguro moneyprinterturbo',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**MoneyPrinterTurbo automatiza vídeos cortos en tu equipo con Windows, Mac o Linux, pero revisa primero el audio: según su [README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md), las canciones de fondo incluidas contienen música de vídeos de YouTube.** **Bórralas o cámbialas si no tienes los derechos, porque por defecto se elige una canción al azar.**',
    quickAnswerTop: {
      es: {
        question: '¿MoneyPrinterTurbo funciona por completo en mi equipo?',
        answer: 'No con cualquier ajuste. La app y el renderizado se ejecutan en tu máquina y puedes usar un modelo con Ollama, pero el material de archivo, muchos modelos y la voz gratuita por defecto son servicios en línea.',
        bullets: [
          'Descargas de escritorio para Mac con Apple Silicon, Windows y Ubuntu.',
          'El proyecto indica como mínimo 4 núcleos y 4 GB de RAM, sin tarjeta gráfica obligatoria.',
          'La versión 1.3.13 es del 15 de diciembre de 2026.',
          'La mayoría de proveedores en la nube piden tu clave API y pueden cobrar.',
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
        label: 'Antes de instalar MoneyPrinterTurbo',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es MoneyPrinterTurbo?',
        anchor: 'what-is-moneyprinterturbo',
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
            text: 'MoneyPrinterTurbo es una app de código abierto que monta un vídeo corto narrado y subtitulado a partir de un tema.',
          },
          {
            type: 'plain-terms',
            text: 'Escribes un asunto, un modelo de lenguaje redacta el guion, la herramienta busca o reutiliza clips, añade voz, subtítulos y música y guarda un archivo de vídeo.',
          },
        ],
        items: [
          'Mantenimiento: la versión 1.3.13 salió el 15 de diciembre de 2026 y el código cambió el 25 de diciembre de 2026; no hace falta aviso de abandono.',
          'Música: sustituye las canciones incluidas antes de publicar.',
          'Privacidad: para trabajar todo en local hay que cambiar los valores del modelo, la voz y las imágenes.',
          'Seguridad: una incidencia abierta enumera seis CVE publicadas para versiones hasta la 1.2.6; usa una versión actual.',
          'Licencia: MIT según el repositorio.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en el repositorio, la documentación y las incidencias leídos el 25 de diciembre de 2026. PromptQuorum no ha ejecutado MoneyPrinterTurbo, así que no valora calidad ni velocidad.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar MoneyPrinterTurbo',
        content: '**Resuelve estos puntos antes del primer vídeo, sobre todo si vas a publicar.**',
        items: [
          'Lo que la lista de funciones no destaca: el [README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) advierte de que algunas canciones por defecto proceden de vídeos de YouTube.',
          'Problemas conocidos: la [incidencia 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907) pide avisos de seguridad para seis CVE que afectan hasta la versión 1.2.6; el responsable respondió que se comprobarán y documentarán las versiones corregidas.',
          'Precaución: mantén la interfaz web y la API en tu equipo mientras no estén protegidas; el proyecto documenta un ajuste que abre la interfaz a la red local.',
          'Alternativas: [Short Video Factory](/es/power-local-llm/short-video-factory-review) para tus propios clips u [OpenShorts](/es/power-local-llm/openshorts-review) para recortar vídeos largos.',
          'Lo que aporta esta página: las partes locales y en línea juntas, además de los puntos de música y seguridad.',
        ],
      },
      overview: {
        id: 'what-is-moneyprinterturbo',
        title: '¿Qué es MoneyPrinterTurbo?',
        content: [
          '**MoneyPrinterTurbo es una aplicación en Python con interfaz web, línea de comandos, API y app de escritorio.** La publica el usuario de GitHub harry0703 en el [repositorio de MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo), donde están el código, las versiones y las incidencias.',
          'Redacta o acepta un guion, añade narración, elige imágenes, incrusta subtítulos y mezcla música. Exporta en vertical 9:16, horizontal 16:9 o cuadrado 1:1. Muchos servicios de IA de pago son fuentes opcionales, varios de patrocinadores del proyecto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**La vía más sencilla es la descarga de escritorio desde las versiones de GitHub; también hay Python y Docker.**',
        ],
        columns: [
          'Opción',
          'Detalles',
        ],
        rows: [
          {
            Opción: 'Mac',
            Detalles: 'Apple Silicon, macOS 14 o posterior: [ZIP en la página de la versión](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            Opción: 'Windows / Linux',
            Detalles: 'Windows x64 o Ubuntu 22.04 x64: [ZIP en la página de la versión](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            Opción: 'Python',
            Detalles: 'Python 3.11 o posterior, después `pip install mpt` y `mpt webui`',
          },
          {
            Opción: 'Docker',
            Detalles: '`docker compose -f docker-compose.release.yml up` en la carpeta clonada',
          },
          {
            Opción: 'Código fuente',
            Detalles: '[Repositorio en GitHub](https://github.com/harry0703/MoneyPrinterTurbo) (MIT)',
          },
          {
            Opción: 'Política de privacidad',
            Detalles: 'No se encontró una página propia',
          },
        ],
        note: 'Extrae todo el ZIP antes de abrir la app. El proyecto indica que el paquete de PyPI es `mpt` y que el que lleva el nombre de la app lo mantiene un tercero.',
      },
      features: {
        id: 'key-features',
        title: 'Qué hace',
        content: [
          '**Las funciones siguientes proceden de la documentación del proyecto.**',
        ],
        items: [
          '**Del guion al vídeo.** Un tema o tu guion se convierte en un vídeo narrado con subtítulos.',
          '**Imágenes.** Tus fotos y vídeos, bancos de archivo con clave API o servicios de vídeo con IA de pago.',
          '**Voces.** Edge TTS es gratis sin clave; también figuran voces en la nube y Chatterbox o Kokoro autoalojados.',
          '**Subtítulos.** Sincronizados con la voz por defecto, o transcritos en local con faster-whisper tras descargar el modelo.',
          '**Lotes y publicación.** Varios vídeos por ejecución y subida opcional a TikTok, Instagram y YouTube Shorts con un servicio externo.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'Modelos locales y flujo de datos',
        content: [
          '**El renderizado ocurre en tu equipo, pero varias fuentes por defecto vienen de internet.** Un modelo puede ejecutarse en local con Ollama; los proveedores en la nube reciben tu tema y tus prompts. Edge TTS es el servicio de voz en línea de Microsoft y los bancos de imágenes reciben tus búsquedas.',
          'Para que el contenido quede en local en lo posible, elige un modelo de Ollama, tu propio material, una voz autoalojada y subtítulos con Whisper local. La [configuración de ejemplo](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml) usa por defecto un proveedor en la nube; la subida automática está desactivada.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'No encontramos política de privacidad del proyecto. PromptQuorum no ha analizado el tráfico de red; la descripción se basa en la documentación.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quién es',
        items: [
          '**Creadores que quieren muchos borradores** y revisan datos, derechos y música antes de publicar.',
          '**Desarrolladores** que quieren automatizar la producción por API o línea de comandos.',
          '**Usuarios de modelos locales** dispuestos a configurar Ollama, una voz local y sus clips.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Límites y precauciones',
        items: [
          '**No genera metraje propio por defecto.** Monta clips; generar material requiere otros servicios.',
          '**Los derechos son cosa tuya.** Música, clips y resultados de IA tienen sus condiciones.',
          '**La instalación varía.** La app de escritorio para Mac requiere Apple Silicon.',
          '**Enlaces patrocinados.** El README incluye muchas ofertas de proveedores; compara antes de pagar.',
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
            Herramienta: '[Short Video Factory](/es/power-local-llm/short-video-factory-review)',
            'Qué es': 'Editor de escritorio que crea clips con un prompt y tu material',
            'Elígelo si': 'ya tienes metraje propio',
          },
          {
            Herramienta: '[OpenShorts](/es/power-local-llm/openshorts-review)',
            'Qué es': 'Recorta vídeos largos en cortos verticales subtitulados',
            'Elígelo si': 'tu fuente es una grabación larga',
          },
          {
            Herramienta: '[OpenMontage](/es/power-local-llm/openmontage-review)',
            'Qué es': 'Producción de vídeo agéntica dirigida por un asistente de código',
            'Elígelo si': 'quieres que un asistente guíe cada paso',
          },
          {
            Herramienta: '[OpenChatCut](/es/power-local-llm/openchatcut-review)',
            'Qué es': 'Editor de vídeo con IA y línea de tiempo multipista',
            'Elígelo si': 'quieres editar en una línea de tiempo',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿MoneyPrinterTurbo es gratis?',
            a: 'El código es gratis bajo licencia MIT. Los modelos, voces o servicios de vídeo de pago que conectes los cobran sus proveedores.',
          },
          {
            q: '¿Necesito tarjeta gráfica?',
            a: 'Según el README, no. Se recomienda una GPU para acelerar la transcripción local y el procesado de vídeo.',
          },
          {
            q: '¿Puede publicar por mí?',
            a: 'De forma opcional, mediante el servicio Upload-Post, con cuenta y clave propias; revisa antes cada vídeo.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'MoneyPrinterTurbo es una forma bien mantenida de automatizar vídeos cortos narrados, y las descargas de escritorio evitan configurar Python. Su punto débil para publicar es que los valores por defecto dependen de servicios en línea y de una carpeta de música cuyos derechos debes comprobar tú. Úsalo si cambias la música, revisas cada resultado y lo mantienes actualizado.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[README del proyecto](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) — funciones, requisitos y aviso sobre la música, leído el 25 de diciembre de 2026.',
          '[Versión 1.3.13](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13) — descargas y cambios, del 15 de diciembre de 2026.',
          '[Incidencia 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907) — CVE publicadas y respuesta del responsable.',
          '[Configuración de ejemplo](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml) — proveedores, subida y subtítulos.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[Short Video Factory](/es/power-local-llm/short-video-factory-review) — Editor de escritorio que crea clips con un prompt y tu material',
          '[OpenShorts](/es/power-local-llm/openshorts-review) — Recorta vídeos largos en cortos verticales subtitulados',
          '[OpenMontage](/es/power-local-llm/openmontage-review) — Producción de vídeo agéntica dirigida por un asistente de código',
          '[OpenChatCut](/es/power-local-llm/openchatcut-review) — Editor de vídeo con IA y línea de tiempo multipista',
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
    theme: 'Image & Video Generation',
    title: 'MoneyPrinterTurbo: vídeos curtos a partir de um tema',
    seoTitle: 'MoneyPrinterTurbo: vídeos curtos a partir de um tema',
    intro: 'O MoneyPrinterTurbo é uma ferramenta gratuita sob licença MIT que monta um vídeo curto a partir de um tema ou palavra-chave: roteiro, narração, imagens, legendas e música. Esta análise se baseia no [repositório do projeto](https://github.com/harry0703/MoneyPrinterTurbo), na documentação e nas issues, lidos em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o programa.',
    metaDescription: 'MoneyPrinterTurbo transforma um tema em vídeo curto no seu computador Windows, Mac ou Linux, com serviços na nuvem ou locais à escolha.',
    twitterDescription: 'MoneyPrinterTurbo transforma um tema em vídeo curto no seu computador Windows, Mac ou Linux, com serviços na nuvem ou locais à escolha.',
    audience: 'Criadores e desenvolvedores que querem automatizar vídeos curtos e saber o que roda no próprio computador, o que vai para serviços externos e o que conferir antes de publicar.',
    readTime: '6 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MoneyPrinterTurbo review',
    targetKeywords: [
      'moneyprinterturbo português',
      'moneyprinterturbo ollama',
      'moneyprinterturbo baixar',
      'gerador de vídeos curtos ia open source',
      'moneyprinterturbo é seguro',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O MoneyPrinterTurbo automatiza vídeos curtos no seu computador com Windows, Mac ou Linux, mas confira antes a trilha: segundo o [README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md), as músicas de fundo incluídas contêm faixas de vídeos do YouTube.** **Apague ou troque se não tiver os direitos, pois por padrão uma música é escolhida ao acaso.**',
    quickAnswerTop: {
      pt: {
        question: 'O MoneyPrinterTurbo roda inteiramente no meu computador?',
        answer: 'Não com qualquer configuração. O app e a renderização rodam na sua máquina e dá para usar um modelo pelo Ollama, mas bancos de imagens, muitos modelos e a voz gratuita padrão são serviços online.',
        bullets: [
          'Downloads para Mac com Apple Silicon, Windows e Ubuntu.',
          'O projeto cita no mínimo 4 núcleos e 4 GB de RAM, sem exigir placa de vídeo.',
          'A versão 1.3.13 é de 15 de dezembro de 2026.',
          'A maioria dos provedores na nuvem exige sua chave de API e pode cobrar.',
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
        label: 'Antes de instalar o MoneyPrinterTurbo',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o MoneyPrinterTurbo?',
        anchor: 'what-is-moneyprinterturbo',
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
            text: 'O MoneyPrinterTurbo é um app de código aberto que monta um vídeo curto narrado e legendado a partir de um tema.',
          },
          {
            type: 'plain-terms',
            text: 'Você digita um assunto, um modelo de linguagem escreve o roteiro, a ferramenta busca clipes, adiciona voz, legendas e música e salva um arquivo de vídeo.',
          },
        ],
        items: [
          'Manutenção: a versão 1.3.13 saiu em 15 de dezembro de 2026 e o código mudou em 25 de dezembro de 2026; não há alerta de abandono.',
          'Música: troque as faixas incluídas antes de publicar.',
          'Privacidade: para ficar tudo local é preciso mudar os padrões de modelo, voz e imagens.',
          'Segurança: uma issue aberta lista seis CVEs publicadas para versões até a 1.2.6; use uma versão atual.',
          'Licença: MIT, segundo o repositório.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Baseado no repositório, na documentação e nas issues lidos em 25 de dezembro de 2026. A PromptQuorum não executou o MoneyPrinterTurbo, então não avalia qualidade nem velocidade.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o MoneyPrinterTurbo',
        content: '**Resolva estes pontos antes do primeiro vídeo, principalmente se for publicar.**',
        items: [
          'O que a lista de recursos não destaca: o [README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) avisa que algumas músicas padrão vêm de vídeos do YouTube.',
          'Problemas conhecidos: a [issue 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907) pede avisos de segurança para seis CVEs que atingem até a versão 1.2.6; o mantenedor respondeu que as versões corrigidas serão verificadas e documentadas.',
          'Cuidado: mantenha a interface web e a API no próprio computador enquanto não estiverem protegidas; o projeto documenta um ajuste que abre a interface na rede local.',
          'Alternativas: [Short Video Factory](/pt/power-local-llm/short-video-factory-review) para os seus clipes ou [OpenShorts](/pt/power-local-llm/openshorts-review) para cortar vídeos longos.',
          'O que esta página acrescenta: as partes locais e online lado a lado, além dos pontos de música e segurança.',
        ],
      },
      overview: {
        id: 'what-is-moneyprinterturbo',
        title: 'O que é o MoneyPrinterTurbo?',
        content: [
          '**O MoneyPrinterTurbo é um aplicativo em Python com interface web, linha de comando, API e app de desktop.** É publicado pelo usuário harry0703 no [repositório do MoneyPrinterTurbo](https://github.com/harry0703/MoneyPrinterTurbo), onde ficam o código, as versões e as issues.',
          'Ele escreve ou aceita um roteiro, adiciona narração, escolhe imagens, grava legendas e mistura a música. Exporta em 9:16, 16:9 ou 1:1. Muitos serviços de IA pagos são fontes opcionais, vários deles de patrocinadores do projeto.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**O caminho mais fácil é o download de desktop na página de versões do GitHub; há também Python e Docker.**',
        ],
        columns: [
          'Opção',
          'Detalhes',
        ],
        rows: [
          {
            Opção: 'Mac',
            Detalhes: 'Apple Silicon, macOS 14 ou mais novo: [ZIP na página da versão](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            Opção: 'Windows / Linux',
            Detalhes: 'Windows x64 ou Ubuntu 22.04 x64: [ZIP na página da versão](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            Opção: 'Python',
            Detalhes: 'Python 3.11 ou mais novo, depois `pip install mpt` e `mpt webui`',
          },
          {
            Opção: 'Docker',
            Detalhes: '`docker compose -f docker-compose.release.yml up` na pasta clonada',
          },
          {
            Opção: 'Código-fonte',
            Detalhes: '[Repositório no GitHub](https://github.com/harry0703/MoneyPrinterTurbo) (MIT)',
          },
          {
            Opção: 'Política de privacidade',
            Detalhes: 'Nenhuma página própria encontrada',
          },
        ],
        note: 'Extraia o ZIP inteiro antes de abrir o app. O projeto informa que o pacote no PyPI é `mpt` e que o pacote com o nome do app é mantido por terceiros.',
      },
      features: {
        id: 'key-features',
        title: 'O que faz',
        content: [
          '**As funções abaixo vêm da documentação do projeto.**',
        ],
        items: [
          '**Do roteiro ao vídeo.** Um tema ou o seu roteiro vira um vídeo narrado com legendas.',
          '**Imagens.** Suas fotos e vídeos, bancos de imagens com chave de API ou serviços pagos de vídeo com IA.',
          '**Vozes.** O Edge TTS é grátis sem chave; há também vozes na nuvem e Chatterbox ou Kokoro auto-hospedados.',
          '**Legendas.** Sincronizadas pela voz por padrão ou transcritas localmente com faster-whisper após baixar o modelo.',
          '**Lotes e publicação.** Vários vídeos por execução e envio opcional para TikTok, Instagram e YouTube Shorts por um serviço externo.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'Modelos locais e fluxo de dados',
        content: [
          '**A renderização acontece no seu computador, mas várias fontes padrão vêm da internet.** Um modelo pode rodar localmente pelo Ollama; provedores na nuvem recebem seu tema e seus prompts. O Edge TTS é o serviço de voz online da Microsoft, e os bancos de imagens recebem suas buscas.',
          'Para manter o conteúdo local tanto quanto possível, escolha um modelo do Ollama, seu próprio material, uma voz auto-hospedada e legendas com Whisper local. A [configuração de exemplo](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml) traz um provedor na nuvem como padrão; o envio automático vem desligado.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Não encontramos política de privacidade do projeto. A PromptQuorum não inspecionou o tráfego de rede; a descrição se apoia na documentação.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'Para quem é',
        items: [
          '**Criadores que querem muitos rascunhos** e conferem fatos, direitos e música antes de postar.',
          '**Desenvolvedores** que querem roteirizar a produção por API ou linha de comando.',
          '**Quem usa modelos locais** e aceita configurar Ollama, voz local e clipes próprios.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'Limites e cuidados',
        items: [
          '**Não gera filmagem própria por padrão.** Ele monta clipes; gerar material exige outros serviços.',
          '**Os direitos são com você.** Música, clipes e saídas de IA têm seus termos.',
          '**A instalação varia.** O app de desktop para Mac exige Apple Silicon.',
          '**Links patrocinados.** O README traz muitas ofertas de provedores; compare antes de pagar.',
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
            Ferramenta: '[Short Video Factory](/pt/power-local-llm/short-video-factory-review)',
            'O que é': 'Editor de desktop que monta clipes com um prompt e suas mídias',
            'Escolha se': 'você já tem filmagem própria',
          },
          {
            Ferramenta: '[OpenShorts](/pt/power-local-llm/openshorts-review)',
            'O que é': 'Corta vídeos longos em shorts verticais legendados',
            'Escolha se': 'sua fonte é uma gravação longa',
          },
          {
            Ferramenta: '[OpenMontage](/pt/power-local-llm/openmontage-review)',
            'O que é': 'Produção de vídeo agêntica guiada por um assistente de código',
            'Escolha se': 'quer que um assistente conduza cada etapa',
          },
          {
            Ferramenta: '[OpenChatCut](/pt/power-local-llm/openchatcut-review)',
            'O que é': 'Editor de vídeo com IA e linha do tempo multitrilha',
            'Escolha se': 'quer editar em uma timeline',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O MoneyPrinterTurbo é gratuito?',
            a: 'O código é gratuito sob licença MIT. Modelos, vozes ou serviços de vídeo pagos que você conectar são cobrados pelos provedores.',
          },
          {
            q: 'Preciso de placa de vídeo?',
            a: 'Segundo o README, não. Uma GPU é recomendada para acelerar a transcrição local e o processamento de vídeo.',
          },
          {
            q: 'Ele posta por mim?',
            a: 'Opcionalmente, pelo serviço Upload-Post, com conta e chave próprias; revise cada vídeo antes.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'O MoneyPrinterTurbo é um jeito bem mantido de automatizar vídeos curtos narrados, e os downloads de desktop dispensam configurar Python. O ponto fraco para quem publica: os padrões dependem de serviços online e de uma pasta de músicas cujos direitos você precisa conferir. Use se for trocar a música, revisar cada resultado e manter atualizado.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[README do projeto](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) — recursos, requisitos e aviso sobre a música, lido em 25 de dezembro de 2026.',
          '[Versão 1.3.13](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13) — downloads e mudanças, de 15 de dezembro de 2026.',
          '[Issue 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907) — CVEs publicadas e resposta do mantenedor.',
          '[Configuração de exemplo](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml) — provedores, envio e legendas.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[Short Video Factory](/pt/power-local-llm/short-video-factory-review) — Editor de desktop que monta clipes com um prompt e suas mídias',
          '[OpenShorts](/pt/power-local-llm/openshorts-review) — Corta vídeos longos em shorts verticais legendados',
          '[OpenMontage](/pt/power-local-llm/openmontage-review) — Produção de vídeo agêntica guiada por um assistente de código',
          '[OpenChatCut](/pt/power-local-llm/openchatcut-review) — Editor de vídeo com IA e linha do tempo multitrilha',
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
    theme: 'Image & Video Generation',
    title: 'MoneyPrinterTurbo：1つのテーマから短編動画',
    seoTitle: 'MoneyPrinterTurbo：1つのテーマから短編動画',
    intro: 'MoneyPrinterTurboは、テーマやキーワードから台本・ナレーション・映像素材・字幕・BGMを組み合わせて短尺動画を作る、MITライセンスの無料ツールです。[公式リポジトリ](https://github.com/harry0703/MoneyPrinterTurbo)と文書、Issueを2026年12月25日に確認して書いています。PromptQuorumはインストールも動作確認もしていません。',
    metaDescription: 'MoneyPrinterTurboは、テーマからショート動画をWindows、Mac、Linuxの自分のPCで作ります。クラウドかローカルのサービスを選べます。導入と音楽の扱いを解説します。',
    twitterDescription: 'MoneyPrinterTurboは、テーマからショート動画をWindows、Mac、Linuxの自分のPCで作ります。クラウドかローカルのサービスを選べます。導入と音楽の扱いを解説します。',
    audience: '短尺動画の自動化を検討し、手元で動く部分と外部に送られる内容、公開前の確認点を知りたいクリエイターと開発者向けです。',
    readTime: '6分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MoneyPrinterTurbo review',
    targetKeywords: [
      'moneyprinterturbo 使い方',
      'moneyprinterturbo ollama',
      'moneyprinterturbo ダウンロード',
      'ショート動画 自動生成 オープンソース',
      'moneyprinterturbo 安全',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**MoneyPrinterTurboはWindows、Mac、Linuxで短尺動画を自動作成できますが、まず音源を確認してください。[README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md)によると、標準のBGMにはYouTube動画の音楽が含まれます。** **初期設定では曲がランダムに選ばれるため、権利がなければ削除か差し替えが必要です。**',
    quickAnswerTop: {
      ja: {
        question: 'すべて自分のパソコン内で動きますか？',
        answer: '設定次第です。アプリと書き出しは手元で動き、Ollamaのモデルもつなげますが素材サイト、多くの言語モデル、標準の無料音声はオンラインサービスです。',
        bullets: [
          'Apple Silicon Mac、Windows、Ubuntu向けのデスクトップ版があります。',
          '最低要件は4コアのCPUと4GBのRAMで、GPUは必須ではありません。',
          'バージョン1.3.13は2026年12月15日付けです。',
          '多くのクラウド事業者は自分のAPIキーが必要で、利用料がかかる場合があります。',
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
        label: 'MoneyPrinterTurboをインストールする前に',
        anchor: 'before-you-install',
      },
      {
        label: 'MoneyPrinterTurboとは',
        anchor: 'what-is-moneyprinterturbo',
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
            text: 'MoneyPrinterTurboは、テーマからナレーションと字幕付きの短尺動画を組み立てるオープンソースアプリです。',
          },
          {
            type: 'plain-terms',
            text: 'テーマを入力すると言語モデルが台本を書き、素材を集め、音声と字幕とBGMを加えて動画ファイルを保存します。',
          },
        ],
        items: [
          '保守状況：1.3.13は2026年12月15日公開、コードは12月25日にも更新され、停滞の警告は不要です。',
          '音楽：公開前に同梱BGMを差し替えてください。',
          'プライバシー：完全にローカルで使うには、モデル・音声・素材の初期設定を変える必要があります。',
          'セキュリティ：1.2.6以前を対象とする公開CVE6件を挙げたIssueが未解決です。最新版を使ってください。',
          'ライセンス：リポジトリによるとMITです。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に確認したリポジトリ、文書、Issueに基づきます。PromptQuorumは実行していないため、画質や速度は評価していません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'MoneyPrinterTurboをインストールする前に',
        content: '**公開を予定するなら、最初の1本を作る前に次の点を確認してください。**',
        items: [
          '機能紹介では目立たない点：[README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md)は、標準の曲の一部がYouTube動画由来だと注記しています。',
          '既知の問題：[Issue 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907)は1.2.6以前に影響する6件のCVEの公表を求めています。メンテナーは修正版を確認して文書化すると回答しています。',
          '注意：保護していないWeb画面とAPIは手元の端末だけで使ってください。LANに公開する設定も文書に載っています。',
          '代替：自分の素材を使うなら[Short Video Factory](/ja/power-local-llm/short-video-factory-review)、長い動画を切り出すなら[OpenShorts](/ja/power-local-llm/openshorts-review)。',
          'このページの役割：ローカルとオンラインの部分を並べ、音楽と安全面の注意を加えています。',
        ],
      },
      overview: {
        id: 'what-is-moneyprinterturbo',
        title: 'MoneyPrinterTurboとは',
        content: [
          '**MoneyPrinterTurboは、Web画面、コマンドライン、API、デスクトップアプリを備えたPython製ツールです。** GitHubユーザーharry0703が[MoneyPrinterTurboリポジトリ](https://github.com/harry0703/MoneyPrinterTurbo)で公開し、コードとリリースとIssueが置かれています。',
          '台本を作成または受け取り、ナレーションを付け、素材を選び、字幕を焼き込み、BGMを重ねます。出力は縦9:16、横16:9、正方形1:1です。有料のAIサービスは任意で、その多くはスポンサー提供です。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**一番簡単なのはGitHubのリリースページからのデスクトップ版です。PythonとDockerの方法もあります。**',
        ],
        columns: [
          '項目',
          '内容',
        ],
        rows: [
          {
            '項目': 'Mac',
            '内容': 'Apple Silicon、macOS 14以降：[リリースページのZIP](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            '項目': 'Windows / Linux',
            '内容': 'Windows x64またはUbuntu 22.04 x64：[リリースページのZIP](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            '項目': 'Python',
            '内容': 'Python 3.11以降で `pip install mpt` の後に `mpt webui`',
          },
          {
            '項目': 'Docker',
            '内容': 'クローンしたフォルダで `docker compose -f docker-compose.release.yml up`',
          },
          {
            '項目': 'ソースコード',
            '内容': '[GitHubリポジトリ](https://github.com/harry0703/MoneyPrinterTurbo)（MIT）／[日本語README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-ja.md)',
          },
          {
            '項目': 'プライバシーポリシー',
            '内容': '専用ページは見つかりませんでした',
          },
        ],
        note: 'ZIPはすべて展開してから起動してください。PyPIの公式パッケージは `mpt` で、アプリ名のパッケージは第三者が管理しているとされています。',
      },
      features: {
        id: 'key-features',
        title: 'できること',
        content: [
          '**次の機能はプロジェクトの文書に記載されたものです。**',
        ],
        items: [
          '**台本から動画へ。** テーマや自分の台本が、字幕付きのナレーション動画になります。',
          '**素材。** 自分の画像や動画、APIキーを使う素材サイト、有料のAI動画サービスを選べます。',
          '**音声。** Edge TTSはキー不要で無料です。日本語の声（ja-JP-NanamiNeuralなど）も一覧にあります。',
          '**字幕。** 標準は音声の時間情報を利用し、モデルを取得すればfaster-whisperでローカル文字起こしもできます。',
          '**一括作成と投稿。** 複数本を作成でき、外部サービス経由でTikTok、Instagram、YouTube Shortsへ投稿できます（任意）。',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'ローカルモデルとデータの流れ',
        content: [
          '**書き出しは手元で行いますが、標準の入力にはインターネット経由のものがあります。** 言語モデルはOllamaでローカル実行でき、クラウド事業者にはテーマとプロンプトが送られます。Edge TTSはMicrosoftのオンライン音声サービスで、素材サイトには検索語が渡ります。',
          '内容をできるだけ手元にとどめるには、Ollamaのモデル、自分の素材、自前の音声サーバー、ローカルのWhisper字幕を選びます。[設定例](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml)の既定モデル事業者はクラウドで、自動投稿は無効です。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'このプロジェクトのプライバシーポリシーは見つかりませんでした。通信内容は調べておらず、説明は文書に基づきます。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '向いている人',
        items: [
          '**下書きを大量に作りたい人**で、事実と権利と音楽を確認してから公開できる方。',
          '**開発者**で、APIやコマンドラインから動画制作を自動化したい方。',
          '**ローカルモデルを使う人**で、Ollamaと音声と素材を自分で用意できる方。',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '制限と注意点',
        items: [
          '**標準では独自映像を生成しません。** 素材をつなぐツールで、生成には別のサービスが必要です。',
          '**権利確認は利用者の責任です。** 音楽、素材、AI出力にはそれぞれ条件があります。',
          '**環境で手順が異なります。** Macのデスクトップ版はApple Silicon専用です。',
          '**スポンサーリンク。** READMEには多くの宣伝があるため、支払う前に比較してください。',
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
            'ツール': '[Short Video Factory](/ja/power-local-llm/short-video-factory-review)',
            '概要': 'プロンプトと手持ち素材から動画を作るデスクトップ編集アプリ',
            '選ぶ場面': '自分の映像がある',
          },
          {
            'ツール': '[OpenShorts](/ja/power-local-llm/openshorts-review)',
            '概要': '長い動画を字幕付きの縦型ショートに切り出す',
            '選ぶ場面': '長時間の録画が素材',
          },
          {
            'ツール': '[OpenMontage](/ja/power-local-llm/openmontage-review)',
            '概要': 'コーディングアシスタントが動かすエージェント型の動画制作',
            '選ぶ場面': '工程を助手に任せたい',
          },
          {
            'ツール': '[OpenChatCut](/ja/power-local-llm/openchatcut-review)',
            '概要': 'マルチトラックのタイムラインを持つAI動画エディタ',
            '選ぶ場面': 'タイムラインで編集したい',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: '無料で使えますか？',
            a: 'コードはMITライセンスで無料です。接続する有料のモデル、音声、動画サービスは各事業者が課金します。',
          },
          {
            q: '日本語の台本や音声に使えますか？',
            a: '日本語の[README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-ja.md)があり、Edge TTSの音声一覧には日本語の声が含まれます。仕上がりはPromptQuorumでは確認していません。',
          },
          {
            q: '自動投稿はできますか？',
            a: '任意でUpload-Postという外部サービスを使います。別のアカウントとキーが必要で、投稿前に必ず確認してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '結論',
        content: 'MoneyPrinterTurboは、ナレーション付き短尺動画を自動化する手段として保守が続いており、デスクトップ版ならPythonの準備が不要です。公開する人にとっての弱点は、初期設定がオンラインサービスと権利を自分で確認する必要がある音楽フォルダに頼ることです。音楽を差し替え、毎回確認し、更新を続けられる人に向きます。',
      },
      sources: {
        id: 'sources',
        title: '情報源',
        items: [
          '[README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-ja.md)（日本語版）と[英語版](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md)：機能、要件、BGMの注記。2026年12月25日確認。',
          '[リリースv1.3.13](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)：ダウンロードと変更点、2026年12月15日付け。',
          '[Issue 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907)：公開済みCVEとメンテナーの回答。',
          '[設定例](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml)：事業者、投稿、字幕の設定。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[Short Video Factory](/ja/power-local-llm/short-video-factory-review) — プロンプトと手持ち素材から動画を作るデスクトップ編集アプリ',
          '[OpenShorts](/ja/power-local-llm/openshorts-review) — 長い動画を字幕付きの縦型ショートに切り出す',
          '[OpenMontage](/ja/power-local-llm/openmontage-review) — コーディングアシスタントが動かすエージェント型の動画制作',
          '[OpenChatCut](/ja/power-local-llm/openchatcut-review) — マルチトラックのタイムラインを持つAI動画エディタ',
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
    theme: 'Image & Video Generation',
    title: 'MoneyPrinterTurbo：由一个主题生成短视频',
    seoTitle: 'MoneyPrinterTurbo：由一个主题生成短视频',
    intro: 'MoneyPrinterTurbo 是采用 MIT 许可的免费工具，可按主题或关键词组合脚本、配音、素材、字幕和配乐生成短视频。本评测依据 2026 年 12 月 25 日读取的[项目仓库](https://github.com/harry0703/MoneyPrinterTurbo)、文档和问题追踪；PromptQuorum 未安装或测试该软件。',
    metaDescription: 'MoneyPrinterTurbo 可在你自己的 Windows、Mac 或 Linux 电脑上把一个主题变成短视频，云端或本地服务可自选。介绍部署与背景音乐。',
    twitterDescription: 'MoneyPrinterTurbo 可在你自己的 Windows、Mac 或 Linux 电脑上把一个主题变成短视频，云端或本地服务可自选。介绍部署与背景音乐。',
    audience: '适合想批量做短视频、并希望弄清哪些环节在本机运行、哪些内容会发往外部、发布前要查什么的创作者和开发者。',
    readTime: '阅读约6分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MoneyPrinterTurbo review',
    targetKeywords: [
      'moneyprinterturbo 教程',
      'moneyprinterturbo ollama',
      'moneyprinterturbo 下载',
      'ai短视频生成 开源',
      'moneyprinterturbo 安全吗',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**MoneyPrinterTurbo 可在 Windows、Mac 或 Linux 电脑上自动生成短视频，但请先检查音轨：据其 [README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README.md)，默认背景音乐包含来自 YouTube 视频的曲目。** **默认设置会随机选曲，没有授权就应删除或替换。**',
    quickAnswerTop: {
      zh: {
        question: '它能完全在我的电脑上运行吗？',
        answer: '取决于设置。应用和渲染在本机运行，也可接入 Ollama 模型，但素材库、许多大模型和默认的免费语音都是在线服务。',
        bullets: [
          '提供 Apple 芯片 Mac、Windows 和 Ubuntu 桌面版。',
          '项目称最低需要 4 核 CPU 和 4 GB 内存，不强制要求显卡。',
          '1.3.13 版发布于 2026 年 12 月 15 日。',
          '多数云服务商需要你自己的 API Key，可能收费。',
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
        label: '安装 MoneyPrinterTurbo 之前',
        anchor: 'before-you-install',
      },
      {
        label: 'MoneyPrinterTurbo 是什么？',
        anchor: 'what-is-moneyprinterturbo',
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
            text: 'MoneyPrinterTurbo 是按主题拼装带配音和字幕短视频的开源应用。',
          },
          {
            type: 'plain-terms',
            text: '输入主题后，大模型写脚本，工具获取素材，加入语音、字幕和音乐，最后保存视频文件。',
          },
        ],
        items: [
          '维护情况：1.3.13 版于 2026 年 12 月 15 日发布，代码在 12 月 25 日仍有改动，无需停更提示。',
          '音乐：发布任何内容前请替换内置曲目。',
          '隐私：要做到纯本地，需要修改模型、语音和素材的默认设置。',
          '安全：有一个未关闭的问题列出 6 个影响 1.2.6 及以下版本的公开 CVE，请使用新版本。',
          '许可证：据仓库为 MIT。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026 年 12 月 25 日读取的仓库、文档和问题追踪。PromptQuorum 未运行该软件，不评价画质与速度。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 MoneyPrinterTurbo 之前',
        content: '**如果打算公开发布，做第一条视频前先弄清以下几点。**',
        items: [
          '功能介绍里不突出的点：[README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README.md)注明部分默认歌曲来自 YouTube 视频。',
          '已知问题：[问题 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907)要求为影响 1.2.6 及以下版本的 6 个 CVE 发布安全公告；维护者回复称会核对并记录修复版本。',
          '注意：未做防护时，网页界面和 API 只在本机使用；项目文档中有向局域网开放界面的设置。',
          '替代选择：用自己的素材可看[Short Video Factory](/zh/power-local-llm/short-video-factory-review)，剪长视频可看[OpenShorts](/zh/power-local-llm/openshorts-review)。',
          '本页补充：把本地与联网环节并列说明，并提示音乐与安全问题。',
        ],
      },
      overview: {
        id: 'what-is-moneyprinterturbo',
        title: 'MoneyPrinterTurbo 是什么？',
        content: [
          '**MoneyPrinterTurbo 是一款 Python 应用，带网页界面、命令行、API 和桌面版。** 由 GitHub 用户 harry0703 在[项目仓库](https://github.com/harry0703/MoneyPrinterTurbo)发布，代码、版本和问题都在那里。',
          '它生成或接收脚本，配音、挑选素材、烧录字幕并混入背景音乐，支持竖屏 9:16、横屏 16:9 和方形 1:1。许多付费 AI 服务只是可选来源，其中不少来自项目赞助商。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**最省事的方式是从 GitHub 发布页下载桌面版，也可用 Python 或 Docker。**',
        ],
        columns: [
          '项目',
          '说明',
        ],
        rows: [
          {
            '项目': 'Mac',
            '说明': 'Apple 芯片，macOS 14 及以上：[发布页 ZIP](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            '项目': 'Windows / Linux',
            '说明': 'Windows x64 或 Ubuntu 22.04 x64：[发布页 ZIP](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            '项目': 'Python',
            '说明': 'Python 3.11 及以上，执行 `pip install mpt` 后运行 `mpt webui`',
          },
          {
            '项目': 'Docker',
            '说明': '在克隆目录运行 `docker compose -f docker-compose.release.yml up`',
          },
          {
            '项目': '源代码',
            '说明': '[GitHub 仓库](https://github.com/harry0703/MoneyPrinterTurbo)（MIT）／[中文 README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README.md)',
          },
          {
            '项目': '隐私政策',
            '说明': '未找到单独页面',
          },
        ],
        note: '请完整解压 ZIP 后再启动。项目说明 PyPI 官方包名为 `mpt`，与应用同名的包由第三方维护。',
      },
      features: {
        id: 'key-features',
        title: '主要功能',
        content: [
          '**以下功能来自项目文档。**',
        ],
        items: [
          '**脚本到视频。** 主题或自备脚本生成带字幕的配音视频。',
          '**素材。** 可用自己的图片和视频、需 API Key 的素材库，或付费 AI 视频服务。',
          '**语音。** Edge TTS 免费且无需 Key，另有云端语音和自托管的 Chatterbox、Kokoro。',
          '**字幕。** 默认按语音时间轴生成，也可下载模型后用 faster-whisper 本地转写。',
          '**批量与发布。** 一次生成多条，并可选通过外部服务上传到 TikTok、Instagram 和 YouTube Shorts。',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: '本地模型与数据流向',
        content: [
          '**渲染在你的电脑上完成，但若干默认来源来自网络。** 大模型可通过 Ollama 本地运行；云服务商会收到主题和提示词。Edge TTS 是微软的在线语音服务，素材库会收到你的搜索词。',
          '想尽量让内容留在本地，请选择 Ollama 模型、自有素材、自托管语音和本地 Whisper 字幕。[示例配置](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml)默认使用云端模型服务商，自动上传处于关闭状态。',
        ],
        callouts: [
          {
            type: 'note',
            text: '我们未找到该项目的隐私政策，也未分析网络流量，以上描述以文档为依据。',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '适合谁使用',
        items: [
          '**需要大量初稿的创作者**，并愿意在发布前核对事实、版权和音乐。',
          '**开发者**，想用 API 或命令行批量制作视频。',
          '**本地模型用户**，能自行配置 Ollama、本地语音和素材。',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '限制与注意事项',
        items: [
          '**默认并不生成原创画面。** 它拼接素材，生成画面需要额外服务。',
          '**版权由你负责。** 音乐、素材和 AI 产出各有条款。',
          '**安装方式因系统而异。** Mac 桌面版仅支持 Apple 芯片。',
          '**赞助链接。** README 中有大量服务商推广，付费前请比较。',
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
            '工具': '[Short Video Factory](/zh/power-local-llm/short-video-factory-review)',
            '定位': '用提示词和自有素材制作短视频的桌面应用',
            '适用场景': '你已有自己的画面',
          },
          {
            '工具': '[OpenShorts](/zh/power-local-llm/openshorts-review)',
            '定位': '把长视频切成带字幕的竖屏短片',
            '适用场景': '素材是长录像',
          },
          {
            '工具': '[OpenMontage](/zh/power-local-llm/openmontage-review)',
            '定位': '由编程助手驱动的智能体视频制作',
            '适用场景': '想让助手推进每一步',
          },
          {
            '工具': '[OpenChatCut](/zh/power-local-llm/openchatcut-review)',
            '定位': '带多轨时间线的 AI 视频编辑器',
            '适用场景': '想在时间线上精修',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'MoneyPrinterTurbo 免费吗？',
            a: '代码以 MIT 许可免费提供；接入的付费大模型、语音或视频服务由各服务商收费。',
          },
          {
            q: '需要显卡吗？',
            a: 'README 称不需要。如果想加快本地转写和视频处理，建议配 GPU。',
          },
          {
            q: '能自动发布吗？',
            a: '可选。它使用 Upload-Post 服务，需要单独账号和密钥，发布前请逐条检查。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: 'MoneyPrinterTurbo 是一款仍在持续维护的配音短视频自动化工具，桌面版省去了 Python 配置。对发布者来说，弱点在于默认设置依赖在线服务和需要自行核实版权的音乐文件夹。愿意换音乐、逐条审查并及时更新的人更适合使用。',
      },
      sources: {
        id: 'sources',
        title: '资料来源',
        items: [
          '[中文 README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README.md)与[英文版](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md)：功能、要求和音乐说明，2026 年 12 月 25 日读取。',
          '[v1.3.13 版本](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)：下载与改动，日期 2026 年 12 月 15 日。',
          '[问题 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907)：公开 CVE 与维护者回复。',
          '[示例配置](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml)：服务商、上传和字幕设置。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[Short Video Factory](/zh/power-local-llm/short-video-factory-review) — 用提示词和自有素材制作短视频的桌面应用',
          '[OpenShorts](/zh/power-local-llm/openshorts-review) — 把长视频切成带字幕的竖屏短片',
          '[OpenMontage](/zh/power-local-llm/openmontage-review) — 由编程助手驱动的智能体视频制作',
          '[OpenChatCut](/zh/power-local-llm/openchatcut-review) — 带多轨时间线的 AI 视频编辑器',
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
    theme: 'Image & Video Generation',
    title: 'MoneyPrinterTurbo: مقاطع قصيرة من موضوع واحد',
    seoTitle: 'MoneyPrinterTurbo: مقاطع قصيرة من موضوع واحد',
    intro: 'MoneyPrinterTurbo أداة مجانية برخصة MIT تصنع فيديو قصيرا من موضوع أو كلمة مفتاحية: نص وتعليق صوتي ولقطات وترجمة وموسيقى. تستند هذه المراجعة إلى [مستودع المشروع](https://github.com/harry0703/MoneyPrinterTurbo) ووثائقه وتذاكره كما قُرئت في 25 ديسمبر 2026، ولم تثبّت PromptQuorum البرنامج أو تختبره.',
    metaDescription: 'يحوّل MoneyPrinterTurbo موضوعًا إلى مقطع فيديو قصير على حاسوب ويندوز أو ماك أو لينكس، بخدمات سحابية أو محلية حسب اختيارك. الإعداد والموسيقى.',
    twitterDescription: 'يحوّل MoneyPrinterTurbo موضوعًا إلى مقطع فيديو قصير على حاسوب ويندوز أو ماك أو لينكس، بخدمات سحابية أو محلية حسب اختيارك. الإعداد والموسيقى.',
    audience: 'صنّاع المحتوى والمطورون الراغبون في أتمتة المقاطع القصيرة ومعرفة ما يعمل على أجهزتهم وما يُرسل إلى خدمات خارجية وما يجب فحصه قبل النشر.',
    readTime: '6 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MoneyPrinterTurbo review',
    targetKeywords: [
      'مراجعة moneyprinterturbo',
      'moneyprinterturbo ollama',
      'تحميل moneyprinterturbo',
      'مولد فيديو قصير مفتوح المصدر',
      'هل moneyprinterturbo آمن',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**يؤتمت MoneyPrinterTurbo المقاطع القصيرة على حاسوبك بنظام Windows أو Mac أو Linux، لكن افحص الصوت أولا: يقول [README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) إن أغاني الخلفية الافتراضية تتضمن موسيقى من مقاطع YouTube.** **احذفها أو استبدلها إن لم تملك الحقوق، لأن الأغنية تُختار عشوائيا افتراضيا.**',
    quickAnswerTop: {
      ar: {
        question: 'هل يعمل بالكامل على حاسوبي؟',
        answer: 'ليس بكل الإعدادات. التطبيق والتصيير يعملان على جهازك ويمكن استخدام نموذج عبر Ollama، لكن مكتبات اللقطات وكثير من النماذج والصوت المجاني الافتراضي خدمات عبر الإنترنت.',
        bullets: [
          'تنزيلات سطح مكتب لأجهزة Mac بشرائح Apple Silicon وWindows وUbuntu.',
          'يذكر المشروع حدا أدنى 4 أنوية و4 GB من RAM دون اشتراط بطاقة رسومية.',
          'الإصدار 1.3.13 مؤرخ في 15 ديسمبر 2026.',
          'معظم المزودين السحابيين يطلبون مفتاح API خاصا بك وقد يفرضون رسوما.',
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
        label: 'قبل تثبيت MoneyPrinterTurbo',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو MoneyPrinterTurbo؟',
        anchor: 'what-is-moneyprinterturbo',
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
            text: 'MoneyPrinterTurbo تطبيق مفتوح المصدر يركّب من موضوع فيديو قصيرا بتعليق صوتي وترجمة.',
          },
          {
            type: 'plain-terms',
            text: 'تكتب موضوعا فيصيغ نموذج لغوي النص، وتجلب الأداة اللقطات وتضيف الصوت والترجمة والموسيقى ثم تحفظ ملف فيديو.',
          },
        ],
        items: [
          'الصيانة: صدر 1.3.13 في 15 ديسمبر 2026 وتغيّر الكود في 25 ديسمبر 2026، فلا حاجة لتحذير التوقف.',
          'الموسيقى: استبدل الأغاني المرفقة قبل أي نشر.',
          'الخصوصية: العمل المحلي الكامل يتطلب تغيير الإعدادات الافتراضية للنموذج والصوت واللقطات.',
          'الأمان: تسرد تذكرة مفتوحة ست ثغرات CVE منشورة للإصدارات حتى 1.2.6، فاستخدم إصدارا حديثا.',
          'الرخصة: MIT بحسب المستودع.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'اعتمادا على المستودع والوثائق والتذاكر المقروءة في 25 ديسمبر 2026. لم تشغّل PromptQuorum البرنامج ولذلك لا تقيّم الجودة أو السرعة.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت MoneyPrinterTurbo',
        content: '**احسم هذه النقاط قبل أول فيديو، خصوصا إن كنت ستنشره.**',
        items: [
          'ما لا تبرزه قائمة الميزات: يشير [README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) إلى أن بعض الأغاني الافتراضية من مقاطع YouTube.',
          'مشكلات معروفة: تطلب [التذكرة 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907) نشر تنبيهات لست ثغرات CVE تصيب الإصدارات حتى 1.2.6، وردّ المشرف بأنه سيتحقق من الإصدارات المصلحة ويوثقها.',
          'احذر: أبقِ واجهة الويب وAPI على جهازك ما لم تؤمّنهما، فالمشروع يوثّق إعدادا يفتح الواجهة للشبكة المحلية.',
          'البدائل: [Short Video Factory](/ar/power-local-llm/short-video-factory-review) للعمل بلقطاتك، أو [OpenShorts](/ar/power-local-llm/openshorts-review) لتقطيع الفيديوهات الطويلة.',
          'ما تضيفه هذه الصفحة: الأجزاء المحلية والمتصلة جنبا إلى جنب مع نقطتي الموسيقى والأمان.',
        ],
      },
      overview: {
        id: 'what-is-moneyprinterturbo',
        title: 'ما هو MoneyPrinterTurbo؟',
        content: [
          '**MoneyPrinterTurbo تطبيق Python له واجهة ويب وسطر أوامر وAPI وتطبيق سطح مكتب.** ينشره مستخدم GitHub المسمى harry0703 في [مستودع المشروع](https://github.com/harry0703/MoneyPrinterTurbo) حيث الكود والإصدارات والتذاكر.',
          'يكتب النص أو يقبله، ويضيف التعليق الصوتي، ويختار اللقطات، ويدمج الترجمة والموسيقى. الإخراج عمودي 9:16 أو أفقي 16:9 أو مربع 1:1. خدمات AI المدفوعة مصادر اختيارية وكثير منها من رعاة المشروع.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'الحصول عليه',
        content: [
          '**أسهل طريق هو تنزيل سطح المكتب من صفحة إصدارات GitHub، وتتوفر أيضا طرق Python وDocker.**',
        ],
        columns: [
          'الخيار',
          'التفاصيل',
        ],
        rows: [
          {
            'الخيار': 'Mac',
            'التفاصيل': 'Apple Silicon، macOS 14 أو أحدث: [ملف ZIP في صفحة الإصدار](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            'الخيار': 'Windows / Linux',
            'التفاصيل': 'Windows x64 أو Ubuntu 22.04 x64: [ملف ZIP في صفحة الإصدار](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            'الخيار': 'Python',
            'التفاصيل': 'Python 3.11 أو أحدث ثم `pip install mpt` و`mpt webui`',
          },
          {
            'الخيار': 'Docker',
            'التفاصيل': '`docker compose -f docker-compose.release.yml up` داخل المجلد المنسوخ',
          },
          {
            'الخيار': 'الكود المصدري',
            'التفاصيل': '[مستودع GitHub](https://github.com/harry0703/MoneyPrinterTurbo) (MIT)',
          },
          {
            'الخيار': 'سياسة الخصوصية',
            'التفاصيل': 'لم نجد صفحة مستقلة',
          },
        ],
        note: 'فك ضغط ZIP كاملا قبل التشغيل. يقول المشروع إن حزمة PyPI الرسمية هي `mpt` وإن الحزمة التي تحمل اسم التطبيق يديرها طرف ثالث.',
      },
      features: {
        id: 'key-features',
        title: 'ماذا يفعل',
        content: [
          '**الوظائف التالية مأخوذة من وثائق المشروع.**',
        ],
        items: [
          '**من النص إلى الفيديو.** يتحول موضوع أو نصك إلى فيديو بتعليق صوتي وترجمة.',
          '**اللقطات.** صورك ومقاطعك، أو مكتبات بمفتاح API، أو خدمات فيديو AI مدفوعة.',
          '**الأصوات.** Edge TTS مجاني دون مفتاح، وتُذكر أصوات سحابية وChatterbox أو Kokoro ذاتية الاستضافة.',
          '**الترجمة.** توقيتها من محرك الصوت افتراضيا، أو تفريغ محلي بـ faster-whisper بعد تنزيل النموذج.',
          '**الدفعات والنشر.** عدة مقاطع في تشغيل واحد، ورفع اختياري إلى TikTok وInstagram وYouTube Shorts عبر خدمة خارجية.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: 'النماذج المحلية ومسار البيانات',
        content: [
          '**التصيير يجري على حاسوبك لكن عدة مصادر افتراضية تأتي من الإنترنت.** يمكن تشغيل النموذج محليا عبر Ollama، أما المزودون السحابيون فيستقبلون موضوعك وتعليماتك. Edge TTS خدمة صوت عبر الإنترنت من Microsoft، ومكتبات اللقطات تستقبل عبارات بحثك.',
          'لإبقاء المحتوى محليا قدر الإمكان اختر نموذج Ollama ولقطاتك وصوتا ذاتي الاستضافة وترجمة Whisper محلية. [ملف الإعداد النموذجي](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml) يجعل المزود الافتراضي سحابيا، والرفع التلقائي فيه معطّل.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'لم نجد سياسة خصوصية للمشروع، ولم تفحص PromptQuorum حركة الشبكة، فالوصف مستند إلى الوثائق.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: 'لمن يناسب',
        items: [
          '**صنّاع محتوى يريدون مسودات كثيرة** ويتحققون من الحقائق والحقوق والموسيقى قبل النشر.',
          '**المطورون** الراغبون في أتمتة الإنتاج عبر API أو سطر الأوامر.',
          '**مستخدمو النماذج المحلية** المستعدون لإعداد Ollama وصوت محلي ولقطاتهم.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: 'القيود والتنبيهات',
        items: [
          '**لا يولّد لقطات أصلية افتراضيا.** فهو يجمّع المقاطع، والتوليد يحتاج خدمات إضافية.',
          '**الحقوق مسؤوليتك.** للموسيقى واللقطات ومخرجات AI شروطها.',
          '**الإعداد يختلف.** نسخة Mac لسطح المكتب تتطلب Apple Silicon.',
          '**روابط الرعاة.** يتضمن README عروضا مدعومة كثيرة، فقارن قبل الدفع.',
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
            'الأداة': '[Short Video Factory](/ar/power-local-llm/short-video-factory-review)',
            'ما هي': 'محرر سطح مكتب يبني المقاطع من تعليمات ووسائطك',
            'اختره عندما': 'لديك لقطاتك الخاصة',
          },
          {
            'الأداة': '[OpenShorts](/ar/power-local-llm/openshorts-review)',
            'ما هي': 'يقطع الفيديوهات الطويلة إلى مقاطع عمودية مترجمة',
            'اختره عندما': 'مصدرك تسجيل طويل',
          },
          {
            'الأداة': '[OpenMontage](/ar/power-local-llm/openmontage-review)',
            'ما هي': 'إنتاج فيديو بالوكلاء يقوده مساعد برمجي',
            'اختره عندما': 'تريد مساعدا يقود كل خطوة',
          },
          {
            'الأداة': '[OpenChatCut](/ar/power-local-llm/openchatcut-review)',
            'ما هي': 'محرر فيديو بالذكاء الاصطناعي مع خط زمني متعدد المسارات',
            'اختره عندما': 'تريد التحرير على خط زمني',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل MoneyPrinterTurbo مجاني؟',
            a: 'الكود مجاني برخصة MIT، أما النماذج والأصوات وخدمات الفيديو المدفوعة التي توصلها فيحاسبك عليها مزودوها.',
          },
          {
            q: 'هل أحتاج إلى بطاقة رسومية؟',
            a: 'لا بحسب README، ويُنصح بـ GPU لتسريع التفريغ المحلي ومعالجة الفيديو.',
          },
          {
            q: 'هل ينشر المقاطع نيابة عني؟',
            a: 'اختياريا عبر خدمة Upload-Post التي تتطلب حسابا ومفتاحا، وراجع كل فيديو قبل نشره.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الخلاصة',
        content: 'MoneyPrinterTurbo طريقة مُعتنى بها لأتمتة المقاطع القصيرة المعلّقة صوتيا، وتنزيلات سطح المكتب تغنيك عن إعداد Python. نقطة ضعفه للناشرين أن إعداداته الافتراضية تعتمد على خدمات متصلة ومجلد موسيقى عليك التحقق من حقوقه بنفسك. يناسبك إن استبدلت الموسيقى وراجعت كل نتيجة وحدّثته.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[README المشروع](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) — الميزات والمتطلبات وملاحظة الموسيقى، قُرئ في 25 ديسمبر 2026.',
          '[الإصدار v1.3.13](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13) — التنزيلات والتغييرات، بتاريخ 15 ديسمبر 2026.',
          '[التذكرة 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907) — ثغرات CVE المنشورة ورد المشرف.',
          '[ملف الإعداد النموذجي](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml) — المزودون والرفع والترجمة.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءات ذات صلة',
        items: [
          '[Short Video Factory](/ar/power-local-llm/short-video-factory-review) — محرر سطح مكتب يبني المقاطع من تعليمات ووسائطك',
          '[OpenShorts](/ar/power-local-llm/openshorts-review) — يقطع الفيديوهات الطويلة إلى مقاطع عمودية مترجمة',
          '[OpenMontage](/ar/power-local-llm/openmontage-review) — إنتاج فيديو بالوكلاء يقوده مساعد برمجي',
          '[OpenChatCut](/ar/power-local-llm/openchatcut-review) — محرر فيديو بالذكاء الاصطناعي مع خط زمني متعدد المسارات',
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
    theme: 'Image & Video Generation',
    title: 'MoneyPrinterTurbo: 주제 하나로 짧은 영상 제작',
    seoTitle: 'MoneyPrinterTurbo: 주제 하나로 짧은 영상 제작',
    intro: 'MoneyPrinterTurbo는 주제나 키워드로 대본, 음성, 영상 소재, 자막, 음악을 조합해 짧은 영상을 만드는 MIT 라이선스의 무료 도구입니다. 이 글은 2026년 12월 25일에 읽은 [프로젝트 저장소](https://github.com/harry0703/MoneyPrinterTurbo), 문서, 이슈를 근거로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'MoneyPrinterTurbo는 Windows, Mac, Linux 컴퓨터에서 주제 하나를 짧은 영상으로 만들며 클라우드·로컬 서비스를 고를 수 있습니다. 설치와 음악 설정을 다룹니다.',
    twitterDescription: 'MoneyPrinterTurbo는 Windows, Mac, Linux 컴퓨터에서 주제 하나를 짧은 영상으로 만들며 클라우드·로컬 서비스를 고를 수 있습니다. 설치와 음악 설정을 다룹니다.',
    audience: '숏폼 영상을 자동화하려 하며 무엇이 내 컴퓨터에서 돌아가고 무엇이 외부로 나가며 게시 전에 무엇을 확인해야 하는지 알고 싶은 창작자와 개발자를 위한 글입니다.',
    readTime: '6분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'MoneyPrinterTurbo review',
    targetKeywords: [
      'moneyprinterturbo 사용법',
      'moneyprinterturbo ollama',
      'moneyprinterturbo 다운로드',
      '숏폼 자동 생성 오픈소스',
      'moneyprinterturbo 안전',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**MoneyPrinterTurbo는 Windows, Mac, Linux 컴퓨터에서 짧은 영상을 자동으로 만들지만 먼저 음원을 확인해야 합니다. [README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md)에 따르면 기본 배경음악에는 YouTube 영상의 음악이 포함됩니다.** **기본값은 곡을 무작위로 고르므로 권리가 없으면 삭제하거나 교체하십시오.**',
    quickAnswerTop: {
      ko: {
        question: '모든 작업이 내 컴퓨터에서 이뤄집니까?',
        answer: '설정에 따라 다릅니다. 앱과 렌더링은 내 기기에서 실행되고 Ollama 모델도 연결할 수 있지만, 소재 라이브러리, 많은 언어 모델, 기본 무료 음성은 온라인 서비스입니다.',
        bullets: [
          'Apple Silicon Mac, Windows, Ubuntu용 데스크톱 버전을 내려받을 수 있습니다.',
          '프로젝트가 밝힌 최소 사양은 CPU 4코어와 RAM 4GB이며 GPU는 필수가 아닙니다.',
          '버전 1.3.13은 2026년 12월 15일자입니다.',
          '대부분의 클라우드 업체는 본인의 API 키가 필요하며 요금이 발생할 수 있습니다.',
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
        label: 'MoneyPrinterTurbo 설치 전 확인 사항',
        anchor: 'before-you-install',
      },
      {
        label: 'MoneyPrinterTurbo란 무엇입니까',
        anchor: 'what-is-moneyprinterturbo',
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
            text: 'MoneyPrinterTurbo는 주제를 바탕으로 음성과 자막이 있는 짧은 영상을 조립하는 오픈소스 앱입니다.',
          },
          {
            type: 'plain-terms',
            text: '주제를 입력하면 언어 모델이 대본을 쓰고, 도구가 영상 소재를 가져와 음성, 자막, 음악을 더해 영상 파일로 저장합니다.',
          },
        ],
        items: [
          '유지보수: 1.3.13은 2026년 12월 15일에 나왔고 코드는 12월 25일에도 변경되어 방치 경고가 필요 없습니다.',
          '음악: 게시하기 전에 내장 곡을 교체하십시오.',
          '개인정보: 완전히 로컬로 쓰려면 모델, 음성, 소재의 기본값을 바꿔야 합니다.',
          '보안: 1.2.6 이하에 영향을 주는 공개 CVE 6건을 정리한 이슈가 열려 있으니 최신 버전을 쓰십시오.',
          '라이선스: 저장소 기준 MIT입니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 저장소, 문서, 이슈를 근거로 합니다. PromptQuorum은 실행하지 않았으므로 화질과 속도는 평가하지 않습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'MoneyPrinterTurbo 설치 전 확인 사항',
        content: '**공개할 계획이라면 첫 영상을 만들기 전에 다음을 확인하십시오.**',
        items: [
          '기능 소개에서 앞세우지 않는 점: [README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md)는 일부 기본 곡이 YouTube 영상에서 왔다고 적었습니다.',
          '알려진 문제: [이슈 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907)은 1.2.6 이하에 영향을 주는 CVE 6건의 보안 공지를 요청했고, 관리자는 수정 버전을 확인해 문서화하겠다고 답했습니다.',
          '주의: 보호하지 않은 웹 화면과 API는 내 컴퓨터에서만 사용하십시오. 로컬 네트워크에 여는 설정도 문서에 있습니다.',
          '대안: 직접 찍은 영상을 쓰려면 [Short Video Factory](/ko/power-local-llm/short-video-factory-review), 긴 영상을 자르려면 [OpenShorts](/ko/power-local-llm/openshorts-review)를 보십시오.',
          '이 페이지의 보탬: 로컬과 온라인 부분을 나란히 정리하고 음악과 보안 사항을 더했습니다.',
        ],
      },
      overview: {
        id: 'what-is-moneyprinterturbo',
        title: 'MoneyPrinterTurbo란 무엇입니까',
        content: [
          '**MoneyPrinterTurbo는 웹 화면, 명령줄, API, 데스크톱 앱을 갖춘 Python 애플리케이션입니다.** GitHub 사용자 harry0703이 [프로젝트 저장소](https://github.com/harry0703/MoneyPrinterTurbo)에서 공개하며 코드, 릴리스, 이슈가 그곳에 있습니다.',
          '대본을 만들거나 받아 음성을 입히고 소재를 골라 자막을 넣고 배경음악을 섞습니다. 세로 9:16, 가로 16:9, 정사각 1:1로 출력합니다. 유료 AI 서비스는 선택 사항이며 상당수가 후원사 제품입니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**가장 쉬운 방법은 GitHub 릴리스 페이지의 데스크톱 버전이며 Python과 Docker 방식도 있습니다.**',
        ],
        columns: [
          '항목',
          '내용',
        ],
        rows: [
          {
            '항목': 'Mac',
            '내용': 'Apple Silicon, macOS 14 이상: [릴리스 페이지의 ZIP](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            '항목': 'Windows / Linux',
            '내용': 'Windows x64 또는 Ubuntu 22.04 x64: [릴리스 페이지의 ZIP](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13)',
          },
          {
            '항목': 'Python',
            '내용': 'Python 3.11 이상에서 `pip install mpt` 후 `mpt webui`',
          },
          {
            '항목': 'Docker',
            '내용': '복제한 폴더에서 `docker compose -f docker-compose.release.yml up`',
          },
          {
            '항목': '소스 코드',
            '내용': '[GitHub 저장소](https://github.com/harry0703/MoneyPrinterTurbo) (MIT)',
          },
          {
            '항목': '개인정보 처리방침',
            '내용': '별도 페이지를 찾지 못함',
          },
        ],
        note: 'ZIP 전체를 압축 해제한 뒤 실행하십시오. 프로젝트는 PyPI 공식 패키지가 `mpt`이며 앱 이름의 패키지는 제3자가 관리한다고 안내합니다.',
      },
      features: {
        id: 'key-features',
        title: '주요 기능',
        content: [
          '**다음 기능은 프로젝트 문서에 근거합니다.**',
        ],
        items: [
          '**대본에서 영상으로.** 주제나 직접 쓴 대본이 자막이 있는 음성 영상이 됩니다.',
          '**소재.** 내 이미지와 영상, API 키가 필요한 스톡 라이브러리, 유료 AI 영상 서비스를 고릅니다.',
          '**음성.** Edge TTS는 키 없이 무료이며 ko-KR-SunHiNeural 같은 한국어 음성이 목록에 있습니다.',
          '**자막.** 기본은 음성 시간 정보를 쓰고, 모델을 받으면 faster-whisper로 로컬 전사도 가능합니다.',
          '**일괄 제작과 게시.** 한 번에 여러 편을 만들고 외부 서비스를 통해 TikTok, Instagram, YouTube Shorts에 선택적으로 올립니다.',
        ],
      },
      privacy: {
        id: 'local-and-data',
        title: '로컬 모델과 데이터 흐름',
        content: [
          '**렌더링은 내 컴퓨터에서 하지만 몇 가지 기본 입력은 인터넷에서 옵니다.** 언어 모델은 Ollama로 로컬 실행할 수 있고, 클라우드 업체에는 주제와 프롬프트가 전달됩니다. Edge TTS는 Microsoft의 온라인 음성 서비스이며 스톡 라이브러리에는 검색어가 전달됩니다.',
          '내용을 가능한 한 로컬에 두려면 Ollama 모델, 직접 만든 소재, 자체 호스팅 음성, 로컬 Whisper 자막을 선택하십시오. [설정 예시](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml)의 기본 모델 업체는 클라우드이며 자동 업로드는 꺼져 있습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '프로젝트의 개인정보 처리방침은 찾지 못했고 네트워크 통신도 분석하지 않았으므로 위 설명은 문서에 근거합니다.',
          },
        ],
      },
      whoShouldUse: {
        id: 'who-should-use',
        title: '이런 분께 맞습니다',
        items: [
          '**초안을 많이 만들어야 하는 창작자**로 게시 전에 사실, 권리, 음악을 확인하는 분.',
          '**개발자**로 API나 명령줄로 영상 제작을 자동화하려는 분.',
          '**로컬 모델 사용자**로 Ollama, 로컬 음성, 소재를 직접 준비할 수 있는 분.',
        ],
      },
      whoShouldNotUse: {
        id: 'limits',
        title: '한계와 주의 사항',
        items: [
          '**기본적으로 새 영상을 생성하지 않습니다.** 소재를 조립하며 생성에는 추가 서비스가 필요합니다.',
          '**저작권 확인은 사용자 책임입니다.** 음악, 소재, AI 결과물마다 조건이 있습니다.',
          '**설치 방식이 다릅니다.** Mac 데스크톱 버전은 Apple Silicon 전용입니다.',
          '**후원 링크.** README에 광고성 업체 제안이 많으니 결제 전에 비교하십시오.',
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
            '도구': '[Short Video Factory](/ko/power-local-llm/short-video-factory-review)',
            '설명': '프롬프트와 내 소재로 영상을 만드는 데스크톱 편집기',
            '이럴 때 선택': '직접 찍은 영상이 있을 때',
          },
          {
            '도구': '[OpenShorts](/ko/power-local-llm/openshorts-review)',
            '설명': '긴 영상을 자막 있는 세로 숏폼으로 자름',
            '이럴 때 선택': '원본이 긴 녹화일 때',
          },
          {
            '도구': '[OpenMontage](/ko/power-local-llm/openmontage-review)',
            '설명': '코딩 도우미가 진행하는 에이전트 방식 영상 제작',
            '이럴 때 선택': '단계를 도우미에게 맡길 때',
          },
          {
            '도구': '[OpenChatCut](/ko/power-local-llm/openchatcut-review)',
            '설명': '멀티트랙 타임라인이 있는 AI 영상 편집기',
            '이럴 때 선택': '타임라인에서 편집할 때',
          },
        ],
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: '무료입니까?',
            a: '코드는 MIT 라이선스로 무료이며, 연결하는 유료 모델, 음성, 영상 서비스는 각 업체가 청구합니다.',
          },
          {
            q: '한국어 음성을 쓸 수 있습니까?',
            a: '[음성 목록](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/docs/voice-list.txt)에 한국어 Edge TTS 음성이 있습니다. 결과 품질은 PromptQuorum이 확인하지 않았습니다.',
          },
          {
            q: '자동 게시가 됩니까?',
            a: '선택 사항이며 별도 계정과 키가 필요한 Upload-Post 서비스를 사용합니다. 게시 전에 영상을 확인하십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '결론',
        content: 'MoneyPrinterTurbo는 음성 해설이 있는 짧은 영상 자동화 도구로 꾸준히 관리되고 있으며 데스크톱 버전이면 Python 설정이 필요 없습니다. 게시하는 사람에게 약점은 기본값이 온라인 서비스와 권리를 직접 확인해야 하는 음악 폴더에 의존한다는 점입니다. 음악을 바꾸고 결과를 검토하며 업데이트할 수 있는 분께 맞습니다.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[프로젝트 README](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/README-en.md) — 기능, 요구 사양, 음악 안내, 2026년 12월 25일 확인.',
          '[릴리스 v1.3.13](https://github.com/harry0703/MoneyPrinterTurbo/releases/tag/v1.3.13) — 다운로드와 변경 사항, 2026년 12월 15일자.',
          '[이슈 1907](https://github.com/harry0703/MoneyPrinterTurbo/issues/1907) — 공개 CVE와 관리자 답변.',
          '[설정 예시](https://github.com/harry0703/MoneyPrinterTurbo/blob/main/config.example.toml) — 업체, 업로드, 자막 설정.',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[Short Video Factory](/ko/power-local-llm/short-video-factory-review) — 프롬프트와 내 소재로 영상을 만드는 데스크톱 편집기',
          '[OpenShorts](/ko/power-local-llm/openshorts-review) — 긴 영상을 자막 있는 세로 숏폼으로 자름',
          '[OpenMontage](/ko/power-local-llm/openmontage-review) — 코딩 도우미가 진행하는 에이전트 방식 영상 제작',
          '[OpenChatCut](/ko/power-local-llm/openchatcut-review) — 멀티트랙 타임라인이 있는 AI 영상 편집기',
          '[로컬 AI 앱 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록입니다.',
        ],
      },
    },
  },
}
