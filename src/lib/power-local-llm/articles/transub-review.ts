// Transub Review: local subtitle workbench for Windows with a paid Pro tier
// Slug: transub-review
// Sources (all read 2026-12-25, no hands-on testing): transub.cc (home, en/transub, en/player, en/editor, docs/, docs/pro.html),
// github.com/dlsandy/Transub (README, LICENSE, LICENSE-PRO, NOTICE, release v3.3.8 notes), github.com/dlsandy/Transub-Player README.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    originalSource: "https://transub.cc/",
    nugget: {
      angle: "Pro license works on one PC and is not refundable once activated",
      fact: "The Pro documentation says a licence covers one device at a time, two successful device moves must be at least 7 days apart, and there is no refund after activation.",
      sourceUrl: "https://transub.cc/docs/pro.html",
      readDate: "2026-12-25",
    },
    title: "Transub Review: Pro Is One PC, No Refund Once Activated",
    seoTitle: "Transub: Pro Is One PC, No Refund After Activation",
    intro: "Transub is a Windows subtitle workbench that transcribes, translates, checks, edits and burns in subtitles, with speech recognition able to run on your own graphics card. The core is MIT-licensed and an optional Pro tier is closed source. This review rests on the [official site](https://transub.cc/), its documentation and the GitHub repository, checked on 25 December 2026; PromptQuorum has not installed or tested it.",
    metaDescription: "Transub review: local subtitle tool for Windows. Free core, paid Pro that covers one PC and has no refund after activation. Requirements and limits.",
    twitterDescription: "Transub review: batch subtitles on your own Windows PC. What the free version does, what Pro locks to one machine, and what is unverified.",
    audience: "Fansubbers, creators and viewers who want subtitles for their own video files on a Windows PC and want to know what is free before paying.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Transub review",
    targetKeywords: [
      "Transub review",
      "Transub subtitle",
      "Transub Pro",
      "local subtitle generator Windows",
      "offline subtitle translation",
      "batch transcription subtitles",
    ],
    current_models_mentioned: ["Whisper", "Sakura", "Cohere Transcribe"],
    current_hardware_mentioned: ["NVIDIA", "AMD", "Intel Arc"],
    leadAnswerBlock: "**Transub turns video or audio files into subtitles on a Windows 10 or 11 PC, and the free version covers the basic pipeline.** **Before paying for Pro, note that the licence is tied to one device at a time and cannot be refunded once activated.**",
    quickAnswerTop: {
      en: {
        question: "Is Transub free and does it run offline?",
        answer: "The standard version is free and, according to the project, can run transcription and translation on your own GPU. External translation services are optional, and Pro needs periodic online re-checks.",
        bullets: [
          "Windows 10 or 11 on x64 for the subtitle factory.",
          "Models are downloaded separately and can take several to tens of GB.",
          "The documentation is in Chinese only.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer",
      },
      {
        label: "Before You Install Transub",
        anchor: "before-you-install",
      },
      {
        label: "What Is Transub?",
        anchor: "what-is",
      },
      {
        label: "Get It",
        anchor: "get-it",
      },
      {
        label: "Features at a Glance",
        anchor: "key-features",
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy",
      },
      {
        label: "Who Should Look Elsewhere",
        anchor: "who-should-not-use",
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "Related Reading",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Transub is a desktop app that produces translated subtitle files from your own media.",
          },
          {
            type: "plain-terms",
            text: "You drop in videos, it writes down the speech, translates it and lets you fix the lines before saving or burning them in.",
          },
        ],
        items: [
          "Latest release: v3.3.8 on 24 December 2026, so no stale-project warning applies.",
          "Free: batch speech recognition, specialised and bring-your-own-key translation, the editor and rule-based checks.",
          "Paid Pro: hybrid and smart translation, vocal isolation and smart repair of flagged lines.",
          "Companion apps: Transub Player for live subtitles and Transub Editor, currently a beta.",
        ],
        callouts: [
          {
            type: "note",
            text: "Sources are the maker's own pages and repository. PromptQuorum has not run Transub, so subtitle quality and speed are not assessed.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Transub",
        content: "**Check the licence terms of Pro and your hardware before you download.**",
        items: [
          "Not said up front: per the [Pro documentation](https://transub.cc/docs/pro.html), one key covers one device at a time, moves must be at least 7 days apart and activated purchases are not refunded.",
          "Known limit: Pro is bought per major version, so the next major version is a separate purchase.",
          "Be careful: choosing DeepL or another external translator sends the subtitle text to that service, as the [3.3.8 release notes](https://github.com/dlsandy/Transub/releases/tag/v3.3.8) state for DeepL.",
          "Alternatives: [Subtitle Edit](/power-local-llm/subtitle-edit-review) or [SmartSub](/power-local-llm/smartsub-review), which also run on macOS and Linux.",
          "What this page adds: the free and paid split, the activation rules and the model licence caveat in one place.",
        ],
        note: "Read on 25 December 2026; no privacy-policy page was found on the site.",
      },
      overview: {
        id: "what-is",
        title: "What Is Transub?",
        content: [
          "**Transub is a Windows desktop app for producing subtitles in batches, published on GitHub by the account dlsandy.** The interface is offered in English, Japanese, Korean and Chinese, and the project says it has tuned Japanese recognition and translation in particular.",
          "The code is split in two: the shell, editor and free engine path are MIT-licensed, while the Pro algorithms ship as a closed module. The [repository](https://github.com/dlsandy/Transub) documents both licences.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**The subtitle factory is a ZIP download of roughly 665 MB: unzip it and run transub.exe.**",
        ],
        columns: ["Option", "How to get it"],
        rows: [
          {
            Option: "Download",
            "How to get it": "[GitHub releases](https://github.com/dlsandy/Transub/releases) (v3.3.8), Windows",
          },
          {
            Option: "Mirror",
            "How to get it": "[GitCode](https://gitcode.com/AndyDai/Transub)",
          },
          {
            Option: "Website",
            "How to get it": "[transub.cc](https://transub.cc/)",
          },
          {
            Option: "Live player",
            "How to get it": "[Transub Player](https://transub.cc/en/player.html): Windows, Apple silicon Mac",
          },
          {
            Option: "Pro licence",
            "How to get it": "Sold through [Afdian](https://afdian.com/a/transub)",
          },
        ],
        note: "The documentation says no setup installer has been offered since version 3.0.3. The site lists a Mac version of the factory as coming soon.",
      },
      features: {
        id: "key-features",
        title: "Features at a Glance",
        content: ["**At a glance, based on the README and documentation:**"],
        items: [
          "**Speech recognition** runs on NVIDIA CUDA, AMD ROCm or Intel Arc, and on the CPU more slowly.",
          "**Translation** uses downloadable local models or an OpenAI-compatible key of your own.",
          "**Batch work** covers queues, folder watching and actions such as shutting down when done.",
          "**Editing and export** include SRT, VTT and ASS, timing checks and burn-in.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The project says media does not need to be uploaded, because recognition and inference translation can run on your GPU.** Optional external translation and cloud language models are the exceptions, and Pro activation checks an order online and re-verifies the licence from time to time.",
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker's statements. PromptQuorum has not inspected network traffic, and the site has no privacy policy we could find.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Who Should Look Elsewhere",
        items: [
          "**Mac or Linux users** who need the batch factory: it is Windows only.",
          "**Readers who need English documentation:** the manual pages are in Chinese.",
          "**Commercial users of Sakura models:** the project notes these weights typically carry a non-commercial licence, so read the model card.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: ["App", "Platforms", "License", "Key difference"],
        rows: [
          {
            App: "[Subtitle Edit](/power-local-llm/subtitle-edit-review)",
            Platforms: "Windows, macOS, Linux",
            License: "MIT",
            "Key difference": "Subtitle editor with optional local transcription",
          },
          {
            App: "[MioSub](/power-local-llm/miosub-review)",
            Platforms: "Windows, macOS, Linux",
            License: "AGPL-3.0",
            "Key difference": "Translates with Gemini, local Whisper optional",
          },
          {
            App: "[SmartSub](/power-local-llm/smartsub-review)",
            Platforms: "Windows, macOS, Linux",
            License: "MIT",
            "Key difference": "Transcription, translation and dubbing in one app",
          },
          {
            App: "[pyVideoTrans](/power-local-llm/pyvideotrans-review)",
            Platforms: "Windows, macOS, Linux",
            License: "GPL-3.0",
            "Key difference": "Full video translation with local or cloud engines",
          },
        ],
        note: "None of these was tested against Transub; check each app's current licence and platforms.",
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Do I need a powerful graphics card?",
            a: "No for basic use: the README says a PC without a dedicated GPU can run on the CPU, only slower. For local large models the site recommends 16 GB of RAM and 8 GB of graphics memory.",
          },
          {
            q: "Is the Editor part of the free download?",
            a: "The factory package includes an editor shortcut. A separate Transub Editor is also free and was a public beta, 2.0.0-beta.1, when checked.",
          },
          {
            q: "Are the player subtitles as good as the factory output?",
            a: "No. The maker says live subtitles in the player are considerably weaker and are meant for following a plot.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Transub suits Windows users who want a local batch pipeline and can work with Chinese documentation. The free version is a real workflow on its own; buy Pro only after checking that one-device activation and no refund are acceptable. Quality and speed remain untested here.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Transub website](https://transub.cc/) — product, player and editor pages, checked 25 December 2026.",
          "[Pro documentation](https://transub.cc/docs/pro.html) — activation rules and hardware tiers.",
          "[GitHub repository](https://github.com/dlsandy/Transub) — README, MIT licence, Pro licence and notice.",
          "[Release v3.3.8](https://github.com/dlsandy/Transub/releases/tag/v3.3.8) — dated 24 December 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Subtitle Edit](/power-local-llm/subtitle-edit-review) — Subtitle editor with optional local transcription",
          "[MioSub](/power-local-llm/miosub-review) — Translates with Gemini, local Whisper optional",
          "[SmartSub](/power-local-llm/smartsub-review) — Transcription, translation and dubbing in one app",
          "[pyVideoTrans](/power-local-llm/pyvideotrans-review) — Full video translation with local or cloud engines",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      headline: "Transub Review: Pro Is One PC, No Refund Once Activated",
      description: "Transub review: local subtitle tool for Windows. Free core, paid Pro that covers one PC and has no refund after activation. Requirements and limits.",
      url: "https://www.promptquorum.com/power-local-llm/transub-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      educationalLevel: "Beginner",
      proficiencyLevel: "Beginner",
      audience: {
        "@type": "Audience",
        audienceType: "Windows users who want to generate and translate subtitles on their own computer",
      },
      about: [
        {
          "@type": "Thing",
          name: "Transub",
        },
        {
          "@type": "Thing",
          name: "Subtitle generation",
        },
        {
          "@type": "Thing",
          name: "Speech recognition",
        },
        {
          "@type": "Thing",
          name: "Windows",
        },
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/transub-review",
      },
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Transub Review",
          item: "https://www.promptquorum.com/power-local-llm/transub-review",
        },
      ],
    },
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Transub im Check: Pro aktiviert nicht mehr erstattbar",
    seoTitle: "Transub: Pro für 1 PC, aktiviert nicht erstattbar",
    intro: "Transub ist eine Untertitel-Werkbank für Windows, die transkribiert, übersetzt, prüft, bearbeitet und Untertitel einbrennt; die Spracherkennung kann auf der eigenen Grafikkarte laufen. Der Kern steht unter MIT-Lizenz, die optionale Pro-Stufe ist nicht quelloffen. Grundlage sind die [offizielle Website](https://transub.cc/), die Dokumentation und das GitHub-Repository, geprüft am 25. Dezember 2026; PromptQuorum hat die App nicht installiert oder getestet.",
    metaDescription: "Transub: lokale Untertitel unter Windows. Kostenloser Kern, Pro-Lizenz für nur einen PC und ohne Erstattung nach Aktivierung. Anforderungen und Grenzen.",
    twitterDescription: "Transub: Untertitel im Stapel auf dem eigenen Windows-PC. Was gratis ist, was Pro an ein Gerät bindet und was ungeprüft bleibt.",
    audience: "Fansubber, Kreative und Zuschauer, die Untertitel für eigene Videodateien unter Windows wollen und vor dem Kauf wissen möchten, was kostenlos ist.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Transub Test",
    targetKeywords: [
      "Transub Test",
      "Transub Untertitel",
      "Transub Pro",
      "lokale Untertitel erstellen Windows",
      "Untertitel offline übersetzen",
      "Stapeltranskription Untertitel",
    ],
    current_models_mentioned: ["Whisper", "Sakura", "Cohere Transcribe"],
    current_hardware_mentioned: ["NVIDIA", "AMD", "Intel Arc"],
    leadAnswerBlock: "**Transub macht auf einem PC mit Windows 10 oder 11 aus Video- oder Audiodateien Untertitel, und die Gratisversion deckt den Grundablauf ab.** **Vor einem Pro-Kauf wichtig: Die Lizenz gilt für jeweils ein Gerät und wird nach der Aktivierung nicht erstattet.**",
    quickAnswerTop: {
      de: {
        question: "Ist Transub kostenlos und läuft es offline?",
        answer: "Die Standardversion ist kostenlos und kann laut Projekt Transkription und Übersetzung auf der eigenen GPU ausführen. Externe Übersetzungsdienste sind optional, Pro verlangt gelegentliche Online-Prüfungen.",
        bullets: [
          "Windows 10 oder 11 (x64) für die Untertitel-Fabrik.",
          "Modelle werden separat geladen und belegen einige bis Dutzende GB.",
          "Die Dokumentation gibt es nur auf Chinesisch.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer",
      },
      {
        label: "Bevor Sie Transub installieren",
        anchor: "before-you-install",
      },
      {
        label: "Was ist Transub?",
        anchor: "what-is",
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it",
      },
      {
        label: "Funktionen im Überblick",
        anchor: "key-features",
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy",
      },
      {
        label: "Für wen es nicht passt",
        anchor: "who-should-not-use",
      },
      {
        label: "Konkurrenten und Alternativen",
        anchor: "vs-alternatives",
      },
      {
        label: "Häufige Fragen",
        anchor: "faq",
      },
      {
        label: "Fazit",
        anchor: "verdict",
      },
      {
        label: "Quellen",
        anchor: "sources",
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Transub ist eine Desktop-App, die aus eigenen Medien übersetzte Untertiteldateien erzeugt.",
          },
          {
            type: "plain-terms",
            text: "Sie ziehen Videos hinein, die App schreibt das Gesprochene mit, übersetzt es und lässt Sie die Zeilen vor dem Speichern oder Einbrennen korrigieren.",
          },
        ],
        items: [
          "Neueste Version: v3.3.8 vom 24. Dezember 2026, daher keine Warnung wegen Inaktivität.",
          "Kostenlos: Spracherkennung im Stapel, spezialisierte Übersetzung und eigener API-Schlüssel, Editor und Regelprüfungen.",
          "Kostenpflichtiges Pro: Hybrid- und Smart-Übersetzung, Stimmentrennung und intelligente Reparatur markierter Zeilen.",
          "Begleit-Apps: Transub Player für Live-Untertitel und Transub Editor, derzeit als Beta.",
        ],
        callouts: [
          {
            type: "note",
            text: "Quellen sind Seiten und Repository des Herstellers. PromptQuorum hat Transub nicht ausgeführt; Qualität und Tempo sind nicht bewertet.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Transub installieren",
        content: "**Prüfen Sie vor dem Download die Pro-Lizenzbedingungen und Ihre Hardware.**",
        items: [
          "Nicht vorne gesagt: Laut [Pro-Dokumentation](https://transub.cc/docs/pro.html) gilt ein Schlüssel für jeweils ein Gerät, zwischen Gerätewechseln liegen mindestens 7 Tage, und aktivierte Käufe werden nicht erstattet.",
          "Bekannte Grenze: Pro wird je Hauptversion gekauft; die nächste Hauptversion kostet erneut.",
          "Vorsicht: Mit DeepL oder einem anderen externen Übersetzer geht der Untertiteltext an diesen Dienst, was die [Versionshinweise 3.3.8](https://github.com/dlsandy/Transub/releases/tag/v3.3.8) für DeepL festhalten.",
          "Alternativen: [Subtitle Edit](/de/power-local-llm/subtitle-edit-review) oder [SmartSub](/de/power-local-llm/smartsub-review), die auch unter macOS und Linux laufen.",
          "Was diese Seite ergänzt: Gratis- und Bezahlumfang, Aktivierungsregeln und den Lizenzhinweis zu Modellen an einer Stelle.",
        ],
        note: "Gelesen am 25. Dezember 2026; auf der Website wurde keine Datenschutzerklärung gefunden.",
      },
      overview: {
        id: "what-is",
        title: "Was ist Transub?",
        content: [
          "**Transub ist eine Windows-Desktop-App zum Erstellen von Untertiteln im Stapel, veröffentlicht auf GitHub vom Konto dlsandy.** Die Oberfläche gibt es auf Englisch, Japanisch, Koreanisch und Chinesisch; Japanisch wurde laut Projekt besonders optimiert.",
          "Der Code ist zweigeteilt: Oberfläche, Editor und kostenloser Engine-Pfad stehen unter MIT-Lizenz, die Pro-Algorithmen kommen als geschlossenes Modul. Das [Repository](https://github.com/dlsandy/Transub) dokumentiert beide Lizenzen.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Die Untertitel-Fabrik ist ein ZIP-Download von rund 665 MB: entpacken und transub.exe starten.**",
        ],
        columns: ["Option", "So bekommen Sie es"],
        rows: [
          {
            Option: "Download",
            "So bekommen Sie es": "[GitHub-Releases](https://github.com/dlsandy/Transub/releases) (v3.3.8), Windows",
          },
          {
            Option: "Spiegel",
            "So bekommen Sie es": "[GitCode](https://gitcode.com/AndyDai/Transub)",
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[transub.cc](https://transub.cc/)",
          },
          {
            Option: "Live-Player",
            "So bekommen Sie es": "[Transub Player](https://transub.cc/en/player.html): Windows, Mac mit Apple Silicon",
          },
          {
            Option: "Pro-Lizenz",
            "So bekommen Sie es": "Verkauf über [Afdian](https://afdian.com/a/transub)",
          },
        ],
        note: "Laut Dokumentation gibt es seit Version 3.0.3 kein Setup-Programm mehr. Eine Mac-Version der Fabrik wird auf der Website als demnächst angekündigt.",
      },
      features: {
        id: "key-features",
        title: "Funktionen im Überblick",
        content: ["**Überblick nach README und Dokumentation:**"],
        items: [
          "**Spracherkennung** läuft auf NVIDIA CUDA, AMD ROCm oder Intel Arc, langsamer auch auf der CPU.",
          "**Übersetzung** nutzt herunterladbare lokale Modelle oder einen eigenen OpenAI-kompatiblen Schlüssel.",
          "**Stapelbetrieb** umfasst Warteschlangen, Ordnerüberwachung und Aktionen wie Herunterfahren am Ende.",
          "**Bearbeiten und Export** mit SRT, VTT und ASS, Zeitprüfungen und Einbrennen.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Projekt müssen Medien nicht hochgeladen werden, weil Erkennung und Übersetzung auf Ihrer GPU laufen können.** Ausnahmen sind optionale externe Übersetzer und Cloud-Sprachmodelle; die Pro-Aktivierung prüft die Bestellung online und verifiziert die Lizenz gelegentlich erneut.",
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Herstellers. PromptQuorum hat den Netzwerkverkehr nicht untersucht, und eine Datenschutzerklärung war nicht auffindbar.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Für wen es nicht passt",
        items: [
          "**Mac- oder Linux-Nutzer**, die die Stapel-Fabrik brauchen: Sie läuft nur unter Windows.",
          "**Wer englische Dokumentation braucht:** Die Handbuchseiten sind auf Chinesisch.",
          "**Gewerbliche Nutzer der Sakura-Modelle:** Laut Projekt tragen diese Gewichte meist eine nichtkommerzielle Lizenz; lesen Sie die Modellkarte.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: ["App", "Plattformen", "Lizenz", "Hauptunterschied"],
        rows: [
          {
            App: "[Subtitle Edit](/de/power-local-llm/subtitle-edit-review)",
            Plattformen: "Windows, macOS, Linux",
            Lizenz: "MIT",
            Hauptunterschied: "Untertitel-Editor mit optionaler lokaler Transkription",
          },
          {
            App: "[MioSub](/de/power-local-llm/miosub-review)",
            Plattformen: "Windows, macOS, Linux",
            Lizenz: "AGPL-3.0",
            Hauptunterschied: "Übersetzt mit Gemini, lokales Whisper optional",
          },
          {
            App: "[SmartSub](/de/power-local-llm/smartsub-review)",
            Plattformen: "Windows, macOS, Linux",
            Lizenz: "MIT",
            Hauptunterschied: "Transkription, Übersetzung und Synchronisation in einer App",
          },
          {
            App: "[pyVideoTrans](/de/power-local-llm/pyvideotrans-review)",
            Plattformen: "Windows, macOS, Linux",
            Lizenz: "GPL-3.0",
            Hauptunterschied: "Komplette Videoübersetzung mit lokalen oder Cloud-Engines",
          },
        ],
        note: "Keine dieser Apps wurde gegen Transub getestet; prüfen Sie Lizenz und Plattformen jeweils aktuell.",
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Brauche ich eine starke Grafikkarte?",
            a: "Für den Grundbetrieb nicht: Laut README läuft ein PC ohne eigene GPU auf der CPU, nur langsamer. Für große lokale Modelle empfiehlt die Website 16 GB RAM und 8 GB Grafikspeicher.",
          },
          {
            q: "Gehört der Editor zum kostenlosen Download?",
            a: "Das Fabrik-Paket enthält eine Editor-Verknüpfung. Ein eigenständiger Transub Editor ist ebenfalls kostenlos und war bei der Prüfung eine öffentliche Beta, 2.0.0-beta.1.",
          },
          {
            q: "Sind die Player-Untertitel so gut wie die der Fabrik?",
            a: "Nein. Laut Hersteller sind die Live-Untertitel im Player deutlich schwächer und dienen dazu, der Handlung zu folgen.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Transub passt zu Windows-Nutzern, die einen lokalen Stapelablauf wollen und mit chinesischer Dokumentation zurechtkommen. Die Gratisversion ist für sich nutzbar; kaufen Sie Pro erst, wenn Ein-Gerät-Aktivierung und fehlende Erstattung für Sie passen. Qualität und Tempo sind hier ungeprüft.",
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Transub-Website](https://transub.cc/) — Produkt-, Player- und Editor-Seiten, geprüft am 25. Dezember 2026.",
          "[Pro-Dokumentation](https://transub.cc/docs/pro.html) — Aktivierungsregeln und Hardware-Stufen.",
          "[GitHub-Repository](https://github.com/dlsandy/Transub) — README, MIT-Lizenz, Pro-Lizenz und Hinweis.",
          "[Release v3.3.8](https://github.com/dlsandy/Transub/releases/tag/v3.3.8) — vom 24. Dezember 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Subtitle Edit](/de/power-local-llm/subtitle-edit-review) — Untertitel-Editor mit optionaler lokaler Transkription",
          "[MioSub](/de/power-local-llm/miosub-review) — Übersetzt mit Gemini, lokales Whisper optional",
          "[SmartSub](/de/power-local-llm/smartsub-review) — Transkription, Übersetzung und Synchronisation in einer App",
          "[pyVideoTrans](/de/power-local-llm/pyvideotrans-review) — Komplette Videoübersetzung mit lokalen oder Cloud-Engines",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der Gesamtkatalog lokaler KI-Tools.",
        ],
      },
    },
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Reseña de Transub: Pro activado ya no se reembolsa",
    seoTitle: "Transub: Pro es para un PC, activado no se reembolsa",
    intro: "Transub es un banco de trabajo de subtítulos para Windows que transcribe, traduce, revisa, edita e incrusta subtítulos, con reconocimiento de voz que puede ejecutarse en tu propia tarjeta gráfica. El núcleo tiene licencia MIT y el nivel Pro opcional es de código cerrado. Esta reseña se basa en el [sitio oficial](https://transub.cc/), su documentación y el repositorio de GitHub, revisados el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.",
    metaDescription: "Reseña de Transub: subtítulos locales en Windows. Núcleo gratis y Pro de pago para un solo PC, sin reembolso tras la activación. Requisitos y límites.",
    twitterDescription: "Reseña de Transub: subtítulos por lotes en tu PC con Windows. Qué es gratis, qué ata Pro a un equipo y qué no está verificado.",
    audience: "Subtituladores aficionados, creadores y espectadores que quieren subtítulos para sus propios videos en Windows y saber qué es gratis antes de pagar.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Transub",
    targetKeywords: [
      "reseña de Transub",
      "Transub subtítulos",
      "Transub Pro",
      "generar subtítulos en local Windows",
      "traducir subtítulos sin conexión",
      "transcripción por lotes",
    ],
    current_models_mentioned: ["Whisper", "Sakura", "Cohere Transcribe"],
    current_hardware_mentioned: ["NVIDIA", "AMD", "Intel Arc"],
    leadAnswerBlock: "**Transub convierte archivos de video o audio en subtítulos en un PC con Windows 10 u 11, y la versión gratuita cubre el flujo básico.** **Antes de pagar Pro, ten en cuenta que la licencia vale para un dispositivo a la vez y no se reembolsa una vez activada.**",
    quickAnswerTop: {
      es: {
        question: "¿Transub es gratis y funciona sin conexión?",
        answer: "La versión estándar es gratuita y, según el proyecto, puede transcribir y traducir en tu propia GPU. Los traductores externos son opcionales y Pro exige comprobaciones en línea periódicas.",
        bullets: [
          "Windows 10 u 11 de 64 bits para la fábrica de subtítulos.",
          "Los modelos se descargan aparte y pueden ocupar de unos a decenas de GB.",
          "La documentación solo está en chino.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar Transub",
        anchor: "before-you-install",
      },
      {
        label: "¿Qué es Transub?",
        anchor: "what-is",
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it",
      },
      {
        label: "Funciones de un vistazo",
        anchor: "key-features",
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy",
      },
      {
        label: "Para quién no es",
        anchor: "who-should-not-use",
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq",
      },
      {
        label: "Veredicto",
        anchor: "verdict",
      },
      {
        label: "Fuentes",
        anchor: "sources",
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Transub es una aplicación de escritorio que genera subtítulos traducidos a partir de tus propios archivos.",
          },
          {
            type: "plain-terms",
            text: "Arrastras videos, la app escribe lo que se dice, lo traduce y te deja corregir las líneas antes de guardarlas o incrustarlas.",
          },
        ],
        items: [
          "Última versión: v3.3.8 del 24 de diciembre de 2026, así que no hay aviso de proyecto abandonado.",
          "Gratis: reconocimiento por lotes, traducción especializada o con tu propia clave, editor y comprobaciones por reglas.",
          "Pro de pago: traducción híbrida e inteligente, separación de voces y reparación inteligente de líneas marcadas.",
          "Apps complementarias: Transub Player para subtítulos en directo y Transub Editor, ahora en beta.",
        ],
        callouts: [
          {
            type: "note",
            text: "Las fuentes son las páginas y el repositorio del autor. PromptQuorum no ha ejecutado Transub, por lo que no valora calidad ni velocidad.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Transub",
        content: "**Revisa las condiciones de la licencia Pro y tu hardware antes de descargar.**",
        items: [
          "Lo que no se dice de entrada: según la [documentación Pro](https://transub.cc/docs/pro.html), una clave vale para un dispositivo a la vez, entre cambios de equipo deben pasar al menos 7 días y las compras activadas no se reembolsan.",
          "Límite conocido: Pro se compra por versión principal; la siguiente se paga aparte.",
          "Precaución: si eliges DeepL u otro traductor externo, el texto de los subtítulos se envía a ese servicio, como indican las [notas de la 3.3.8](https://github.com/dlsandy/Transub/releases/tag/v3.3.8) para DeepL.",
          "Alternativas: [Subtitle Edit](/es/power-local-llm/subtitle-edit-review) o [SmartSub](/es/power-local-llm/smartsub-review), que también funcionan en macOS y Linux.",
          "Lo que añade esta página: el reparto entre gratis y pago, las reglas de activación y la advertencia sobre la licencia de los modelos en un solo lugar.",
        ],
        note: "Leído el 25 de diciembre de 2026; no se encontró política de privacidad en el sitio.",
      },
      overview: {
        id: "what-is",
        title: "¿Qué es Transub?",
        content: [
          "**Transub es una aplicación de escritorio para Windows que crea subtítulos por lotes, publicada en GitHub por la cuenta dlsandy.** La interfaz está en inglés, japonés, coreano y chino, y el proyecto dice haber afinado en especial el japonés.",
          "El código se divide en dos: la interfaz, el editor y la ruta gratuita del motor tienen licencia MIT, y los algoritmos Pro van en un módulo cerrado. El [repositorio](https://github.com/dlsandy/Transub) documenta ambas licencias.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**La fábrica de subtítulos es un ZIP de unos 665 MB: descomprímelo y ejecuta transub.exe.**",
        ],
        columns: ["Opción", "Cómo obtenerlo"],
        rows: [
          {
            "Opción": "Descarga",
            "Cómo obtenerlo": "[Versiones en GitHub](https://github.com/dlsandy/Transub/releases) (v3.3.8), Windows",
          },
          {
            "Opción": "Espejo",
            "Cómo obtenerlo": "[GitCode](https://gitcode.com/AndyDai/Transub)",
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[transub.cc](https://transub.cc/)",
          },
          {
            "Opción": "Reproductor en directo",
            "Cómo obtenerlo": "[Transub Player](https://transub.cc/en/player.html): Windows, Mac con Apple silicon",
          },
          {
            "Opción": "Licencia Pro",
            "Cómo obtenerlo": "Se vende en [Afdian](https://afdian.com/a/transub)",
          },
        ],
        note: "La documentación indica que desde la versión 3.0.3 ya no hay instalador. El sitio anuncia para pronto una versión Mac de la fábrica.",
      },
      features: {
        id: "key-features",
        title: "Funciones de un vistazo",
        content: ["**De un vistazo, según el README y la documentación:**"],
        items: [
          "**Reconocimiento de voz** con NVIDIA CUDA, AMD ROCm o Intel Arc, y más lento en la CPU.",
          "**Traducción** con modelos locales descargables o con tu propia clave compatible con OpenAI.",
          "**Trabajo por lotes** con colas, vigilancia de carpetas y acciones como apagar al terminar.",
          "**Edición y exportación** en SRT, VTT y ASS, controles de tiempos e incrustado.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El proyecto afirma que no hace falta subir los archivos, porque el reconocimiento y la traducción por inferencia pueden ejecutarse en tu GPU.** Las excepciones son los traductores externos y los modelos en la nube opcionales; la activación Pro comprueba el pedido en línea y revalida la licencia de vez en cuando.",
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del autor. PromptQuorum no ha analizado el tráfico de red y no encontró política de privacidad.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Para quién no es",
        items: [
          "**Usuarios de Mac o Linux** que necesiten la fábrica por lotes: solo existe para Windows.",
          "**Quien necesite documentación en inglés:** el manual está en chino.",
          "**Usuarios comerciales de los modelos Sakura:** el proyecto advierte que esos pesos suelen tener licencia no comercial; lee la ficha del modelo.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: ["App", "Plataformas", "Licencia", "Diferencia clave"],
        rows: [
          {
            App: "[Subtitle Edit](/es/power-local-llm/subtitle-edit-review)",
            Plataformas: "Windows, macOS, Linux",
            Licencia: "MIT",
            "Diferencia clave": "Editor de subtítulos con transcripción local opcional",
          },
          {
            App: "[MioSub](/es/power-local-llm/miosub-review)",
            Plataformas: "Windows, macOS, Linux",
            Licencia: "AGPL-3.0",
            "Diferencia clave": "Traduce con Gemini, Whisper local opcional",
          },
          {
            App: "[SmartSub](/es/power-local-llm/smartsub-review)",
            Plataformas: "Windows, macOS, Linux",
            Licencia: "MIT",
            "Diferencia clave": "Transcripción, traducción y doblaje en una sola app",
          },
          {
            App: "[pyVideoTrans](/es/power-local-llm/pyvideotrans-review)",
            Plataformas: "Windows, macOS, Linux",
            Licencia: "GPL-3.0",
            "Diferencia clave": "Traducción completa de video con motores locales o en la nube",
          },
        ],
        note: "Ninguna se probó frente a Transub; revisa la licencia y las plataformas vigentes de cada una.",
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Necesito una tarjeta gráfica potente?",
            a: "Para lo básico no: el README dice que un PC sin GPU dedicada funciona con la CPU, pero más despacio. Para grandes modelos locales el sitio recomienda 16 GB de RAM y 8 GB de memoria de vídeo.",
          },
          {
            q: "¿El editor viene en la descarga gratuita?",
            a: "El paquete de la fábrica incluye un acceso directo al editor. Existe además un Transub Editor independiente, gratuito, que era una beta pública (2.0.0-beta.1) al revisarlo.",
          },
          {
            q: "¿Los subtítulos del reproductor igualan a los de la fábrica?",
            a: "No. El autor dice que los subtítulos en directo son bastante más flojos y sirven para seguir la trama.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Transub conviene a usuarios de Windows que quieran un flujo local por lotes y se manejen con documentación en chino. La versión gratuita funciona por sí sola; compra Pro solo si aceptas la activación en un único equipo y la falta de reembolso. La calidad y la velocidad no se han probado aquí.",
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de Transub](https://transub.cc/) — páginas de producto, reproductor y editor, revisadas el 25 de diciembre de 2026.",
          "[Documentación Pro](https://transub.cc/docs/pro.html) — reglas de activación y niveles de hardware.",
          "[Repositorio en GitHub](https://github.com/dlsandy/Transub) — README, licencia MIT, licencia Pro y aviso.",
          "[Versión v3.3.8](https://github.com/dlsandy/Transub/releases/tag/v3.3.8) — del 24 de diciembre de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Subtitle Edit](/es/power-local-llm/subtitle-edit-review) — Editor de subtítulos con transcripción local opcional",
          "[MioSub](/es/power-local-llm/miosub-review) — Traduce con Gemini, Whisper local opcional",
          "[SmartSub](/es/power-local-llm/smartsub-review) — Transcripción, traducción y doblaje en una sola app",
          "[pyVideoTrans](/es/power-local-llm/pyvideotrans-review) — Traducción completa de video con motores locales o en la nube",
          "[Directorio de software de LLM local](/es/directory) — el catálogo completo de herramientas de IA local.",
        ],
      },
    },
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Test de Transub : Pro activé n’est plus remboursable",
    seoTitle: "Transub : la licence Pro activée n’est pas remboursable",
    intro: "Transub est un atelier de sous-titrage pour Windows qui transcrit, traduit, contrôle, édite et incruste des sous-titres, avec une reconnaissance vocale capable de tourner sur votre carte graphique. Le cœur est sous licence MIT et l’offre Pro, facultative, est à code fermé. Cet article s’appuie sur le [site officiel](https://transub.cc/), sa documentation et le dépôt GitHub, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.",
    metaDescription: "Transub : sous-titres en local sous Windows. Cœur gratuit, licence Pro pour un seul PC et sans remboursement après activation. Prérequis et limites.",
    twitterDescription: "Transub : sous-titrage par lots sur votre PC Windows. Ce qui est gratuit, ce que Pro lie à une machine et ce qui reste non vérifié.",
    audience: "Fansubbeurs, créateurs et spectateurs qui veulent sous-titrer leurs propres vidéos sous Windows et savoir ce qui est gratuit avant de payer.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "test Transub",
    targetKeywords: [
      "test Transub",
      "Transub sous-titres",
      "Transub Pro",
      "générer des sous-titres en local Windows",
      "traduction de sous-titres hors ligne",
      "transcription par lots",
    ],
    current_models_mentioned: ["Whisper", "Sakura", "Cohere Transcribe"],
    current_hardware_mentioned: ["NVIDIA", "AMD", "Intel Arc"],
    leadAnswerBlock: "**Transub transforme des fichiers vidéo ou audio en sous-titres sur un PC sous Windows 10 ou 11, et la version gratuite couvre la chaîne de base.** **Avant de payer Pro, sachez que la licence vaut pour un appareil à la fois et n’est pas remboursable une fois activée.**",
    quickAnswerTop: {
      fr: {
        question: "Transub est-il gratuit et fonctionne-t-il hors ligne ?",
        answer: "La version standard est gratuite et, selon le projet, peut transcrire et traduire sur votre propre GPU. Les traducteurs externes sont facultatifs et Pro impose des vérifications en ligne périodiques.",
        bullets: [
          "Windows 10 ou 11 en x64 pour l’usine à sous-titres.",
          "Les modèles se téléchargent à part et pèsent de quelques à des dizaines de Go.",
          "La documentation n’existe qu’en chinois.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer",
      },
      {
        label: "Avant d’installer Transub",
        anchor: "before-you-install",
      },
      {
        label: "Qu’est-ce que Transub ?",
        anchor: "what-is",
      },
      {
        label: "Où le télécharger",
        anchor: "get-it",
      },
      {
        label: "Fonctions en bref",
        anchor: "key-features",
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy",
      },
      {
        label: "À qui il ne convient pas",
        anchor: "who-should-not-use",
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Questions fréquentes",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "À lire aussi",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Transub est une application de bureau qui produit des sous-titres traduits à partir de vos propres médias.",
          },
          {
            type: "plain-terms",
            text: "Vous déposez des vidéos, l’application transcrit la parole, la traduit et vous laisse corriger les lignes avant de les enregistrer ou de les incruster.",
          },
        ],
        items: [
          "Dernière version : v3.3.8 du 24 décembre 2026, donc aucun avertissement d’inactivité.",
          "Gratuit : reconnaissance par lots, traduction spécialisée ou avec votre clé, éditeur et contrôles par règles.",
          "Pro payant : traduction hybride et intelligente, isolation des voix et réparation intelligente des lignes signalées.",
          "Applications associées : Transub Player pour les sous-titres en direct et Transub Editor, actuellement en bêta.",
        ],
        callouts: [
          {
            type: "note",
            text: "Les sources sont les pages et le dépôt de l’auteur. PromptQuorum n’a pas exécuté Transub et n’évalue ni la qualité ni la vitesse.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Transub",
        content: "**Vérifiez les conditions de la licence Pro et votre matériel avant de télécharger.**",
        items: [
          "Ce qui n’est pas dit d’emblée : selon la [documentation Pro](https://transub.cc/docs/pro.html), une clé vaut pour un appareil à la fois, deux changements d’appareil doivent être espacés d’au moins 7 jours et un achat activé n’est pas remboursé.",
          "Limite connue : Pro s’achète par version majeure ; la suivante se paie à part.",
          "Prudence : avec DeepL ou un autre traducteur externe, le texte des sous-titres part vers ce service, ce que les [notes de la 3.3.8](https://github.com/dlsandy/Transub/releases/tag/v3.3.8) précisent pour DeepL.",
          "Alternatives : [Subtitle Edit](/fr/power-local-llm/subtitle-edit-review) ou [SmartSub](/fr/power-local-llm/smartsub-review), qui tournent aussi sous macOS et Linux.",
          "Ce que cette page ajoute : la répartition gratuit/payant, les règles d’activation et la réserve sur la licence des modèles au même endroit.",
        ],
        note: "Lu le 25 décembre 2026 ; aucune politique de confidentialité trouvée sur le site.",
      },
      overview: {
        id: "what-is",
        title: "Qu’est-ce que Transub ?",
        content: [
          "**Transub est une application de bureau Windows de sous-titrage par lots, publiée sur GitHub par le compte dlsandy.** L’interface existe en anglais, japonais, coréen et chinois, et le projet dit avoir particulièrement soigné le japonais.",
          "Le code est en deux parties : l’interface, l’éditeur et la voie gratuite du moteur sont sous MIT, les algorithmes Pro forment un module fermé. Le [dépôt](https://github.com/dlsandy/Transub) documente les deux licences.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Où le télécharger",
        content: [
          "**L’usine à sous-titres est une archive ZIP d’environ 665 Mo : décompressez-la et lancez transub.exe.**",
        ],
        columns: ["Option", "Comment l’obtenir"],
        rows: [
          {
            Option: "Téléchargement",
            "Comment l’obtenir": "[Versions GitHub](https://github.com/dlsandy/Transub/releases) (v3.3.8), Windows",
          },
          {
            Option: "Miroir",
            "Comment l’obtenir": "[GitCode](https://gitcode.com/AndyDai/Transub)",
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[transub.cc](https://transub.cc/)",
          },
          {
            Option: "Lecteur en direct",
            "Comment l’obtenir": "[Transub Player](https://transub.cc/en/player.html) : Windows, Mac Apple silicon",
          },
          {
            Option: "Licence Pro",
            "Comment l’obtenir": "Vendue sur [Afdian](https://afdian.com/a/transub)",
          },
        ],
        note: "La documentation indique qu’aucun installateur n’est proposé depuis la version 3.0.3. Le site annonce prochainement une version Mac de l’usine.",
      },
      features: {
        id: "key-features",
        title: "Fonctions en bref",
        content: ["**En bref, d’après le README et la documentation :**"],
        items: [
          "**Reconnaissance vocale** sur NVIDIA CUDA, AMD ROCm ou Intel Arc, plus lente sur le processeur.",
          "**Traduction** avec des modèles locaux à télécharger ou votre propre clé compatible OpenAI.",
          "**Traitement par lots** : files d’attente, surveillance de dossiers, extinction en fin de tâche.",
          "**Édition et export** en SRT, VTT et ASS, contrôles de calage et incrustation.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon le projet, il n’est pas nécessaire d’envoyer les fichiers, la reconnaissance et la traduction pouvant tourner sur votre GPU.** Les traducteurs externes et les modèles cloud facultatifs font exception ; l’activation Pro vérifie la commande en ligne et revalide la licence de temps à autre.",
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations de l’auteur. PromptQuorum n’a pas analysé le trafic réseau et n’a pas trouvé de politique de confidentialité.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "À qui il ne convient pas",
        items: [
          "**Utilisateurs de Mac ou Linux** ayant besoin du traitement par lots : il n’existe que sous Windows.",
          "**Ceux qui veulent une documentation en anglais :** le manuel est en chinois.",
          "**Usage commercial des modèles Sakura :** le projet signale que ces poids ont généralement une licence non commerciale ; lisez la fiche du modèle.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: ["Application", "Plateformes", "Licence", "Différence clé"],
        rows: [
          {
            Application: "[Subtitle Edit](/fr/power-local-llm/subtitle-edit-review)",
            Plateformes: "Windows, macOS, Linux",
            Licence: "MIT",
            "Différence clé": "Éditeur de sous-titres avec transcription locale facultative",
          },
          {
            Application: "[MioSub](/fr/power-local-llm/miosub-review)",
            Plateformes: "Windows, macOS, Linux",
            Licence: "AGPL-3.0",
            "Différence clé": "Traduit avec Gemini, Whisper local facultatif",
          },
          {
            Application: "[SmartSub](/fr/power-local-llm/smartsub-review)",
            Plateformes: "Windows, macOS, Linux",
            Licence: "MIT",
            "Différence clé": "Transcription, traduction et doublage dans une seule application",
          },
          {
            Application: "[pyVideoTrans](/fr/power-local-llm/pyvideotrans-review)",
            Plateformes: "Windows, macOS, Linux",
            Licence: "GPL-3.0",
            "Différence clé": "Traduction vidéo complète avec moteurs locaux ou cloud",
          },
        ],
        note: "Aucune n’a été testée face à Transub ; vérifiez la licence et les plateformes actuelles de chacune.",
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Faut-il une carte graphique puissante ?",
            a: "Pas pour l’usage de base : d’après le README, un PC sans GPU dédié fonctionne sur le processeur, mais plus lentement. Pour les grands modèles locaux, le site recommande 16 Go de RAM et 8 Go de mémoire vidéo.",
          },
          {
            q: "L’éditeur fait-il partie du téléchargement gratuit ?",
            a: "Le paquet de l’usine contient un raccourci vers l’éditeur. Un Transub Editor autonome, gratuit, existe aussi ; c’était une bêta publique (2.0.0-beta.1) lors de la consultation.",
          },
          {
            q: "Les sous-titres du lecteur valent-ils ceux de l’usine ?",
            a: "Non. L’auteur dit que les sous-titres en direct sont nettement moins bons et servent à suivre l’intrigue.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Transub convient aux utilisateurs de Windows qui veulent une chaîne locale par lots et s’accommodent d’une documentation en chinois. La version gratuite se suffit à elle-même ; n’achetez Pro que si l’activation sur un seul appareil et l’absence de remboursement vous conviennent. La qualité et la vitesse n’ont pas été testées ici.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Transub](https://transub.cc/) — pages produit, lecteur et éditeur, consultées le 25 décembre 2026.",
          "[Documentation Pro](https://transub.cc/docs/pro.html) — règles d’activation et paliers matériels.",
          "[Dépôt GitHub](https://github.com/dlsandy/Transub) — README, licence MIT, licence Pro et notice.",
          "[Version v3.3.8](https://github.com/dlsandy/Transub/releases/tag/v3.3.8) — datée du 24 décembre 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Subtitle Edit](/fr/power-local-llm/subtitle-edit-review) — Éditeur de sous-titres avec transcription locale facultative",
          "[MioSub](/fr/power-local-llm/miosub-review) — Traduit avec Gemini, Whisper local facultatif",
          "[SmartSub](/fr/power-local-llm/smartsub-review) — Transcription, traduction et doublage dans une seule application",
          "[pyVideoTrans](/fr/power-local-llm/pyvideotrans-review) — Traduction vidéo complète avec moteurs locaux ou cloud",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.",
        ],
      },
    },
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Transubレビュー：Proは1台限定、有効化後は返金不可",
    seoTitle: "Transubレビュー：Proは有効化後に返金不可",
    intro: "Transubは、文字起こし、翻訳、チェック、編集、字幕の焼き込みまでを行うWindows向けの字幕作業ツールで、音声認識は自分のGPUで実行できます。コア部分はMITライセンス、任意のProはソース非公開です。本記事は[公式サイト](https://transub.cc/)、ドキュメント、GitHubリポジトリを2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールもテストもしていません。",
    metaDescription: "Transubレビュー：Windowsで字幕をローカル生成。無料のコアに対し、有料Proは1台限定で、有効化後は返金されません。必要な環境と制限をまとめます。",
    twitterDescription: "Transubレビュー：自分のWindows PCで字幕を一括生成。無料の範囲、Proの1台制限、未確認の点を整理します。",
    audience: "自分の動画にWindowsで字幕を付けたい人で、購入前に無料でできる範囲を知りたい人向け。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Transub レビュー",
    targetKeywords: ["Transub レビュー", "Transub 字幕", "Transub Pro", "字幕 ローカル生成 Windows", "字幕翻訳 オフライン", "文字起こし 一括処理"],
    current_models_mentioned: ["Whisper", "Sakura", "Cohere Transcribe"],
    current_hardware_mentioned: ["NVIDIA", "AMD", "Intel Arc"],
    leadAnswerBlock: "**Transubは、Windows 10・11のPCで動画や音声から字幕を作るツールで、基本の流れは無料版でまかなえます。** **Proを買う前に、ライセンスが同時に1台のみで、有効化後は返金されない点を確認してください。**",
    quickAnswerTop: {
      ja: {
        question: "Transubは無料で、オフラインで使えますか？",
        answer: "標準版は無料で、開発元によれば文字起こしと翻訳を自分のGPUで実行できます。外部の翻訳サービスは任意で、Proは定期的なオンライン確認が必要です。",
        bullets: ["字幕ファクトリーはWindows 10・11（x64）向けです。", "モデルは別途ダウンロードで、数GBから数十GBになります。", "ドキュメントは中国語のみです。"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "クイック回答",
        anchor: "quick-answer",
      },
      {
        label: "Transubをインストールする前に",
        anchor: "before-you-install",
      },
      {
        label: "Transubとは",
        anchor: "what-is",
      },
      {
        label: "入手方法",
        anchor: "get-it",
      },
      {
        label: "主な機能",
        anchor: "key-features",
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy",
      },
      {
        label: "向いていない人",
        anchor: "who-should-not-use",
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives",
      },
      {
        label: "よくある質問",
        anchor: "faq",
      },
      {
        label: "評価",
        anchor: "verdict",
      },
      {
        label: "出典",
        anchor: "sources",
      },
      {
        label: "関連記事",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Transubは、手元のメディアから翻訳済みの字幕ファイルを作るデスクトップアプリです。",
          },
          {
            type: "plain-terms",
            text: "動画を入れると音声を書き起こして翻訳し、保存や焼き込みの前に行を直せます。",
          },
        ],
        items: [
          "最新版は2026年12月24日のv3.3.8で、更新停止の警告はありません。",
          "無料：一括の音声認識、専用翻訳や自分のAPIキーによる翻訳、エディター、ルールによるチェック。",
          "有料Pro：ハイブリッド翻訳とスマート翻訳、音声分離、指摘行の自動修正。",
          "関連アプリ：ライブ字幕のTransub Playerと、現在ベータのTransub Editor。",
        ],
        callouts: [
          {
            type: "note",
            text: "情報源は開発者のページとリポジトリです。PromptQuorumはTransubを実行しておらず、字幕の品質や速度は評価していません。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Transubをインストールする前に",
        content: "**ダウンロード前に、Proのライセンス条件と手元のハードウェアを確認してください。**",
        items: [
          "最初に目立たない点：[Proのドキュメント](https://transub.cc/docs/pro.html)によると、キーは同時に1台のみ、端末の移行は7日以上あける必要があり、有効化後は返金されません。",
          "既知の制限：Proはメジャーバージョン単位の購入で、次の版は別料金です。",
          "注意：DeepLなどの外部翻訳を選ぶと、字幕テキストはそのサービスに送られます（DeepLについては[3.3.8のリリースノート](https://github.com/dlsandy/Transub/releases/tag/v3.3.8)に明記）。",
          "代替：macOSやLinuxでも動く[Subtitle Edit](/ja/power-local-llm/subtitle-edit-review)や[SmartSub](/ja/power-local-llm/smartsub-review)。",
          "本記事の付加価値：無料と有料の範囲、認証ルール、モデルのライセンス注意を一か所にまとめています。",
        ],
        note: "2026年12月25日に確認。サイト上にプライバシーポリシーは見つかりませんでした。",
      },
      overview: {
        id: "what-is",
        title: "Transubとは",
        content: [
          "**Transubは、字幕をまとめて作るWindowsデスクトップアプリで、GitHubのdlsandyアカウントが公開しています。** 画面表示は英語、日本語、韓国語、中国語に対応し、開発元は日本語の認識と翻訳を特に調整したとしています。",
          "コードは二層構成で、UI、エディター、無料のエンジン経路はMIT、Proのアルゴリズムは非公開モジュールです。両方のライセンスは[リポジトリ](https://github.com/dlsandy/Transub)に記載されています。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: ["**字幕ファクトリーは約665MBのZIPです。展開してtransub.exeを起動します。**"],
        columns: ["項目", "入手先"],
        rows: [
          {
            "項目": "ダウンロード",
            "入手先": "[GitHubリリース](https://github.com/dlsandy/Transub/releases)（v3.3.8）、Windows",
          },
          {
            "項目": "ミラー",
            "入手先": "[GitCode](https://gitcode.com/AndyDai/Transub)",
          },
          {
            "項目": "公式サイト",
            "入手先": "[transub.cc](https://transub.cc/)",
          },
          {
            "項目": "ライブプレーヤー",
            "入手先": "[Transub Player](https://transub.cc/en/player.html)：Windows、Appleシリコン搭載Mac",
          },
          {
            "項目": "Proライセンス",
            "入手先": "[Afdian](https://afdian.com/a/transub)で販売",
          },
        ],
        note: "ドキュメントによると、3.0.3以降はインストーラーが提供されていません。ファクトリーのMac版はサイト上で「近日公開」とされています。",
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: ["**READMEとドキュメントによる概要：**"],
        items: [
          "**音声認識**はNVIDIA CUDA、AMD ROCm、Intel Arcに対応し、CPUでも低速ながら動きます。",
          "**翻訳**はダウンロードするローカルモデルか、自分のOpenAI互換キーを使います。",
          "**一括処理**はキュー、フォルダ監視、完了後のシャットダウンなどに対応します。",
          "**編集と書き出し**はSRT、VTT、ASS、タイミング確認、焼き込みに対応します。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**開発元は、認識と推論翻訳をGPUで実行できるため、素材をアップロードする必要はないとしています。** 任意の外部翻訳やクラウドのLLMは例外で、Proの認証は注文をオンラインで確認し、ときどきライセンスを再確認します。",
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発者の説明です。PromptQuorumは通信内容を調べておらず、プライバシーポリシーも見つかりませんでした。",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "向いていない人",
        items: [
          "**MacやLinuxで一括処理をしたい人**：ファクトリーはWindows専用です。",
          "**英語の説明書が必要な人**：マニュアルは中国語です。",
          "**Sakuraモデルを商用利用したい人**：開発元によると重みは通常非商用ライセンスのため、モデルカードを確認してください。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: ["アプリ", "対応OS", "ライセンス", "主な違い"],
        rows: [
          {
            "アプリ": "[Subtitle Edit](/ja/power-local-llm/subtitle-edit-review)",
            "対応OS": "Windows, macOS, Linux",
            "ライセンス": "MIT",
            "主な違い": "ローカル文字起こしを任意で使える字幕エディター",
          },
          {
            "アプリ": "[MioSub](/ja/power-local-llm/miosub-review)",
            "対応OS": "Windows, macOS, Linux",
            "ライセンス": "AGPL-3.0",
            "主な違い": "Geminiで翻訳し、ローカルWhisperも選択可",
          },
          {
            "アプリ": "[SmartSub](/ja/power-local-llm/smartsub-review)",
            "対応OS": "Windows, macOS, Linux",
            "ライセンス": "MIT",
            "主な違い": "文字起こし・翻訳・吹き替えを一つのアプリで実行",
          },
          {
            "アプリ": "[pyVideoTrans](/ja/power-local-llm/pyvideotrans-review)",
            "対応OS": "Windows, macOS, Linux",
            "ライセンス": "GPL-3.0",
            "主な違い": "ローカルまたはクラウドのエンジンで動画全体を翻訳",
          },
        ],
        note: "いずれもTransubと比較テストしていません。最新のライセンスと対応OSは各アプリで確認してください。",
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "高性能なGPUは必要ですか？",
            a: "基本利用には不要です。READMEによると、専用GPUがないPCでもCPUで動きますが遅くなります。大きなローカルモデルには、サイトがRAM 16GBとVRAM 8GBを推奨しています。",
          },
          {
            q: "エディターは無料ダウンロードに含まれますか？",
            a: "ファクトリーのパッケージにはエディターのショートカットがあります。別配布のTransub Editorも無料で、確認時点では公開ベータ2.0.0-beta.1でした。",
          },
          {
            q: "プレーヤーの字幕はファクトリー並みですか？",
            a: "いいえ。開発者は、ライブ字幕の品質はかなり低く、内容を追うためのものだと説明しています。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "評価",
        content: "Transubは、ローカルで一括処理をしたいWindowsユーザーで、中国語のドキュメントに抵抗がない人に向きます。無料版だけでも作業は完結します。Proは1台限定と返金不可を受け入れられる場合に購入してください。品質と速度は本記事では未検証です。",
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Transub公式サイト](https://transub.cc/) — 製品・プレーヤー・エディターのページ（2026年12月25日確認）。",
          "[Proドキュメント](https://transub.cc/docs/pro.html) — 認証ルールと推奨ハードウェア。",
          "[GitHubリポジトリ](https://github.com/dlsandy/Transub) — README、MITライセンス、Proライセンス、NOTICE。",
          "[リリースv3.3.8](https://github.com/dlsandy/Transub/releases/tag/v3.3.8) — 2026年12月24日付。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Subtitle Edit](/ja/power-local-llm/subtitle-edit-review) — ローカル文字起こしを任意で使える字幕エディター",
          "[MioSub](/ja/power-local-llm/miosub-review) — Geminiで翻訳し、ローカルWhisperも選択可",
          "[SmartSub](/ja/power-local-llm/smartsub-review) — 文字起こし・翻訳・吹き替えを一つのアプリで実行",
          "[pyVideoTrans](/ja/power-local-llm/pyvideotrans-review) — ローカルまたはクラウドのエンジンで動画全体を翻訳",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。",
        ],
      },
    },
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Análise do Transub: Pro ativado não tem reembolso",
    seoTitle: "Transub: depois de ativado, o Pro não tem reembolso",
    intro: "O Transub é uma bancada de legendas para Windows que transcreve, traduz, revisa, edita e grava legendas, com reconhecimento de fala que pode rodar na sua própria placa de vídeo. O núcleo tem licença MIT e o plano Pro, opcional, é de código fechado. Esta análise se baseia no [site oficial](https://transub.cc/), na documentação e no repositório do GitHub, consultados em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o app.",
    metaDescription: "Transub: legendas locais no Windows. Núcleo grátis e Pro pago para um único PC, sem reembolso depois da ativação. Veja requisitos, limites e alternativas.",
    twitterDescription: "Transub: legendas em lote no seu PC com Windows. O que é grátis, o que o Pro prende a uma máquina e o que não foi verificado.",
    audience: "Fansubbers, criadores e espectadores que querem legendar os próprios vídeos no Windows e saber o que é grátis antes de pagar.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise do Transub",
    targetKeywords: [
      "análise do Transub",
      "Transub legendas",
      "Transub Pro",
      "gerar legendas localmente no Windows",
      "traduzir legendas offline",
      "transcrição em lote",
    ],
    current_models_mentioned: ["Whisper", "Sakura", "Cohere Transcribe"],
    current_hardware_mentioned: ["NVIDIA", "AMD", "Intel Arc"],
    leadAnswerBlock: "**O Transub transforma arquivos de vídeo ou áudio em legendas em um PC com Windows 10 ou 11, e a versão grátis cobre o fluxo básico.** **Antes de pagar pelo Pro, saiba que a licença vale para um aparelho por vez e não é reembolsável depois de ativada.**",
    quickAnswerTop: {
      pt: {
        question: "O Transub é grátis e funciona offline?",
        answer: "A versão padrão é gratuita e, segundo o projeto, pode transcrever e traduzir na sua própria GPU. Tradutores externos são opcionais, e o Pro exige verificações online periódicas.",
        bullets: [
          "Windows 10 ou 11 x64 para a fábrica de legendas.",
          "Os modelos são baixados à parte e podem ocupar de alguns a dezenas de GB.",
          "A documentação existe só em chinês.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar o Transub",
        anchor: "before-you-install",
      },
      {
        label: "O que é o Transub?",
        anchor: "what-is",
      },
      {
        label: "Onde baixar",
        anchor: "get-it",
      },
      {
        label: "Recursos em resumo",
        anchor: "key-features",
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy",
      },
      {
        label: "Para quem não serve",
        anchor: "who-should-not-use",
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq",
      },
      {
        label: "Veredito",
        anchor: "verdict",
      },
      {
        label: "Fontes",
        anchor: "sources",
      },
      {
        label: "Leia também",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Transub é um app de desktop que gera legendas traduzidas a partir dos seus próprios arquivos.",
          },
          {
            type: "plain-terms",
            text: "Você arrasta vídeos, o app transcreve a fala, traduz e deixa você corrigir as linhas antes de salvar ou gravar no vídeo.",
          },
        ],
        items: [
          "Última versão: v3.3.8, de 24 de dezembro de 2026, por isso não há aviso de projeto parado.",
          "Grátis: reconhecimento em lote, tradução especializada ou com sua própria chave, editor e verificações por regras.",
          "Pro pago: tradução híbrida e inteligente, separação de voz e reparo inteligente de linhas marcadas.",
          "Apps complementares: Transub Player, para legendas ao vivo, e Transub Editor, hoje em beta.",
        ],
        callouts: [
          {
            type: "note",
            text: "As fontes são as páginas e o repositório do autor. O PromptQuorum não executou o Transub e não avalia qualidade nem velocidade.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Transub",
        content: "**Confira as condições da licença Pro e o seu hardware antes de baixar.**",
        items: [
          "O que não aparece de cara: segundo a [documentação Pro](https://transub.cc/docs/pro.html), uma chave vale para um aparelho por vez, trocas de aparelho precisam de pelo menos 7 dias de intervalo e compras ativadas não são reembolsadas.",
          "Limite conhecido: o Pro é comprado por versão principal; a próxima é paga à parte.",
          "Atenção: ao escolher DeepL ou outro tradutor externo, o texto das legendas vai para esse serviço, como dizem as [notas da 3.3.8](https://github.com/dlsandy/Transub/releases/tag/v3.3.8) sobre o DeepL.",
          "Alternativas: [Subtitle Edit](/pt/power-local-llm/subtitle-edit-review) ou [SmartSub](/pt/power-local-llm/smartsub-review), que também rodam no macOS e no Linux.",
          "O que esta página acrescenta: a divisão entre grátis e pago, as regras de ativação e o alerta sobre a licença dos modelos em um só lugar.",
        ],
        note: "Lido em 25 de dezembro de 2026; não encontramos política de privacidade no site.",
      },
      overview: {
        id: "what-is",
        title: "O que é o Transub?",
        content: [
          "**O Transub é um app de desktop para Windows que produz legendas em lote, publicado no GitHub pela conta dlsandy.** A interface está em inglês, japonês, coreano e chinês, e o projeto diz ter ajustado especialmente o japonês.",
          "O código se divide em duas partes: a interface, o editor e o caminho grátis do motor usam licença MIT, e os algoritmos Pro vêm em um módulo fechado. O [repositório](https://github.com/dlsandy/Transub) documenta as duas licenças.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Onde baixar",
        content: [
          "**A fábrica de legendas é um ZIP de cerca de 665 MB: descompacte e execute transub.exe.**",
        ],
        columns: ["Opção", "Como obter"],
        rows: [
          {
            "Opção": "Download",
            "Como obter": "[Releases no GitHub](https://github.com/dlsandy/Transub/releases) (v3.3.8), Windows",
          },
          {
            "Opção": "Espelho",
            "Como obter": "[GitCode](https://gitcode.com/AndyDai/Transub)",
          },
          {
            "Opção": "Site",
            "Como obter": "[transub.cc](https://transub.cc/)",
          },
          {
            "Opção": "Player ao vivo",
            "Como obter": "[Transub Player](https://transub.cc/en/player.html): Windows, Mac com Apple silicon",
          },
          {
            "Opção": "Licença Pro",
            "Como obter": "Vendida no [Afdian](https://afdian.com/a/transub)",
          },
        ],
        note: "A documentação diz que desde a versão 3.0.3 não há instalador. O site anuncia para breve uma versão Mac da fábrica.",
      },
      features: {
        id: "key-features",
        title: "Recursos em resumo",
        content: ["**Em resumo, pelo README e pela documentação:**"],
        items: [
          "**Reconhecimento de fala** com NVIDIA CUDA, AMD ROCm ou Intel Arc, e mais lento na CPU.",
          "**Tradução** com modelos locais para baixar ou com sua própria chave compatível com OpenAI.",
          "**Trabalho em lote** com filas, monitoramento de pastas e ações como desligar ao terminar.",
          "**Edição e exportação** em SRT, VTT e ASS, checagem de tempos e gravação no vídeo.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O projeto afirma que não é preciso enviar os arquivos, pois o reconhecimento e a tradução por inferência podem rodar na sua GPU.** Tradutores externos e modelos na nuvem, opcionais, são exceções; a ativação Pro confere o pedido online e revalida a licença de tempos em tempos.",
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do autor. O PromptQuorum não analisou o tráfego de rede e não achou política de privacidade.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Para quem não serve",
        items: [
          "**Usuários de Mac ou Linux** que precisam da fábrica em lote: ela só existe para Windows.",
          "**Quem precisa de documentação em inglês:** o manual é em chinês.",
          "**Uso comercial dos modelos Sakura:** o projeto avisa que esses pesos costumam ter licença não comercial; leia o cartão do modelo.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: ["App", "Plataformas", "Licença", "Diferença principal"],
        rows: [
          {
            App: "[Subtitle Edit](/pt/power-local-llm/subtitle-edit-review)",
            Plataformas: "Windows, macOS, Linux",
            "Licença": "MIT",
            "Diferença principal": "Editor de legendas com transcrição local opcional",
          },
          {
            App: "[MioSub](/pt/power-local-llm/miosub-review)",
            Plataformas: "Windows, macOS, Linux",
            "Licença": "AGPL-3.0",
            "Diferença principal": "Traduz com o Gemini, Whisper local opcional",
          },
          {
            App: "[SmartSub](/pt/power-local-llm/smartsub-review)",
            Plataformas: "Windows, macOS, Linux",
            "Licença": "MIT",
            "Diferença principal": "Transcrição, tradução e dublagem em um só app",
          },
          {
            App: "[pyVideoTrans](/pt/power-local-llm/pyvideotrans-review)",
            Plataformas: "Windows, macOS, Linux",
            "Licença": "GPL-3.0",
            "Diferença principal": "Tradução completa de vídeo com motores locais ou na nuvem",
          },
        ],
        note: "Nenhum foi testado contra o Transub; confira a licença e as plataformas atuais de cada um.",
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Preciso de uma placa de vídeo forte?",
            a: "Não para o básico: o README diz que um PC sem GPU dedicada roda na CPU, só que mais devagar. Para grandes modelos locais, o site recomenda 16 GB de RAM e 8 GB de memória de vídeo.",
          },
          {
            q: "O editor vem no download gratuito?",
            a: "O pacote da fábrica inclui um atalho do editor. Há também um Transub Editor separado e gratuito, que era um beta público (2.0.0-beta.1) na consulta.",
          },
          {
            q: "As legendas do player são tão boas quanto as da fábrica?",
            a: "Não. O autor diz que as legendas ao vivo são bem mais fracas e servem para acompanhar a história.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Transub serve a quem usa Windows, quer um fluxo local em lote e se vira com documentação em chinês. A versão grátis funciona sozinha; só compre o Pro se aceitar a ativação em um único aparelho e a falta de reembolso. Qualidade e velocidade não foram testadas aqui.",
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Transub](https://transub.cc/) — páginas do produto, player e editor, consultadas em 25 de dezembro de 2026.",
          "[Documentação Pro](https://transub.cc/docs/pro.html) — regras de ativação e níveis de hardware.",
          "[Repositório no GitHub](https://github.com/dlsandy/Transub) — README, licença MIT, licença Pro e aviso.",
          "[Release v3.3.8](https://github.com/dlsandy/Transub/releases/tag/v3.3.8) — de 24 de dezembro de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Subtitle Edit](/pt/power-local-llm/subtitle-edit-review) — Editor de legendas com transcrição local opcional",
          "[MioSub](/pt/power-local-llm/miosub-review) — Traduz com o Gemini, Whisper local opcional",
          "[SmartSub](/pt/power-local-llm/smartsub-review) — Transcrição, tradução e dublagem em um só app",
          "[pyVideoTrans](/pt/power-local-llm/pyvideotrans-review) — Tradução completa de vídeo com motores locais ou na nuvem",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.",
        ],
      },
    },
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "مراجعة Transub: لا تُسترد قيمة رخصة Pro بعد تفعيلها",
    seoTitle: "مراجعة Transub: لا تُسترد قيمة رخصة Pro بعد تفعيلها",
    intro: "Transub ورشة ترجمة نصية لنظام Windows تقوم بتفريغ الكلام وترجمته وفحصه وتحريره ودمج النصوص في الفيديو، ويمكن أن يعمل التعرف على الكلام على بطاقة الرسوميات لديك. النواة مرخصة برخصة MIT، وطبقة Pro الاختيارية مغلقة المصدر. تستند المراجعة إلى [الموقع الرسمي](https://transub.cc/) ووثائقه ومستودع GitHub، وقد فُحصت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum التطبيق أو يختبره.",
    metaDescription: "مراجعة Transub: ترجمات نصية محلية على Windows. نواة مجانية ورخصة Pro مدفوعة لجهاز واحد دون استرداد بعد التفعيل، مع المتطلبات والقيود.",
    twitterDescription: "مراجعة Transub: ترجمات نصية دفعة واحدة على حاسوبك. ما هو مجاني وما تقيّده رخصة Pro بجهاز واحد وما لم يُتحقق منه.",
    audience: "من يريدون ترجمات نصية لملفاتهم المرئية على Windows ويرغبون في معرفة ما هو مجاني قبل الدفع.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Transub",
    targetKeywords: [
      "مراجعة Transub",
      "ترجمة Transub",
      "Transub Pro",
      "إنشاء ترجمات محلياً على Windows",
      "ترجمة الترجمات دون اتصال",
      "تفريغ صوتي دفعي",
    ],
    current_models_mentioned: ["Whisper", "Sakura", "Cohere Transcribe"],
    current_hardware_mentioned: ["NVIDIA", "AMD", "Intel Arc"],
    leadAnswerBlock: "**يحوّل Transub ملفات الفيديو أو الصوت إلى ترجمات نصية على حاسوب يعمل بنظام Windows 10 أو 11، وتغطي النسخة المجانية المسار الأساسي.** **قبل دفع ثمن Pro، تنبّه إلى أن الرخصة تخص جهازاً واحداً في كل مرة ولا تُسترد قيمتها بعد التفعيل.**",
    quickAnswerTop: {
      ar: {
        question: "هل Transub مجاني ويعمل دون اتصال؟",
        answer: "النسخة القياسية مجانية، ووفق المشروع يمكنها التفريغ والترجمة على معالج الرسوميات لديك. خدمات الترجمة الخارجية اختيارية، ويتطلب Pro تحققاً دورياً عبر الإنترنت.",
        bullets: [
          "يعمل مصنع الترجمات على Windows 10 أو 11 بمعمارية x64.",
          "تُنزَّل النماذج منفصلة وقد تشغل من بضعة إلى عشرات الغيغابايت.",
          "الوثائق متاحة بالصينية فقط.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer",
      },
      {
        label: "قبل تثبيت Transub",
        anchor: "before-you-install",
      },
      {
        label: "ما هو Transub؟",
        anchor: "what-is",
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it",
      },
      {
        label: "الميزات باختصار",
        anchor: "key-features",
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy",
      },
      {
        label: "لمن لا يناسبه",
        anchor: "who-should-not-use",
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives",
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq",
      },
      {
        label: "الخلاصة",
        anchor: "verdict",
      },
      {
        label: "المصادر",
        anchor: "sources",
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Transub تطبيق سطح مكتب يُنتج ملفات ترجمة مترجمة من وسائطك الخاصة.",
          },
          {
            type: "plain-terms",
            text: "تسحب مقاطع الفيديو إليه فيكتب الكلام ويترجمه، ثم تصحح الأسطر قبل حفظها أو دمجها في الصورة.",
          },
        ],
        items: [
          "أحدث إصدار: v3.3.8 بتاريخ 24 ديسمبر 2026، لذا لا ينطبق تحذير توقف المشروع.",
          "مجاناً: التعرف على الكلام دفعة واحدة، والترجمة المتخصصة أو بمفتاحك الخاص، والمحرر، والفحوص بالقواعد.",
          "Pro المدفوعة: الترجمة الهجينة والذكية، وعزل الأصوات، والإصلاح الذكي للأسطر المعلّمة.",
          "تطبيقات مرافقة: Transub Player للترجمة الحية، وTransub Editor وهو حالياً إصدار تجريبي.",
        ],
        callouts: [
          {
            type: "note",
            text: "المصادر هي صفحات المطوّر ومستودعه. لم يشغّل PromptQuorum التطبيق، ولذلك لا يقيّم الجودة أو السرعة.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Transub",
        content: "**راجع شروط رخصة Pro وعتاد جهازك قبل التنزيل.**",
        items: [
          "ما لا يُذكر في المقدمة: وفق [وثائق Pro](https://transub.cc/docs/pro.html) يخص المفتاح جهازاً واحداً في كل مرة، ويجب أن يفصل بين نقلتين بين الأجهزة 7 أيام على الأقل، ولا تُسترد المشتريات المفعّلة.",
          "قيد معروف: تُشترى Pro لكل إصدار رئيسي، والإصدار التالي يُدفع على حدة.",
          "تنبيه: اختيار DeepL أو مترجم خارجي آخر يرسل نص الترجمة إلى تلك الخدمة، كما تذكر [ملاحظات الإصدار 3.3.8](https://github.com/dlsandy/Transub/releases/tag/v3.3.8) بشأن DeepL.",
          "البدائل: [Subtitle Edit](/ar/power-local-llm/subtitle-edit-review) أو [SmartSub](/ar/power-local-llm/smartsub-review)، ويعملان أيضاً على macOS وLinux.",
          "ما تضيفه هذه الصفحة: الفرق بين المجاني والمدفوع، وقواعد التفعيل، وتنبيه رخصة النماذج في مكان واحد.",
        ],
        note: "قُرئ في 25 ديسمبر 2026؛ ولم نعثر على سياسة خصوصية في الموقع.",
      },
      overview: {
        id: "what-is",
        title: "ما هو Transub؟",
        content: [
          "**Transub تطبيق سطح مكتب لنظام Windows لإنتاج الترجمات على دفعات، ينشره حساب dlsandy على GitHub.** الواجهة متاحة بالإنجليزية واليابانية والكورية والصينية، ويقول المشروع إنه حسّن اليابانية تحسيناً خاصاً.",
          "الشيفرة قسمان: الواجهة والمحرر ومسار المحرك المجاني برخصة MIT، وخوارزميات Pro وحدة مغلقة. ويوثّق [المستودع](https://github.com/dlsandy/Transub) الرخصتين.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: ["**مصنع الترجمات ملف ZIP بحجم نحو 665 MB: فك الضغط وشغّل transub.exe.**"],
        columns: ["الخيار", "طريقة الحصول"],
        rows: [
          {
            "الخيار": "التنزيل",
            "طريقة الحصول": "[إصدارات GitHub](https://github.com/dlsandy/Transub/releases) (v3.3.8)، Windows",
          },
          {
            "الخيار": "مرآة",
            "طريقة الحصول": "[GitCode](https://gitcode.com/AndyDai/Transub)",
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[transub.cc](https://transub.cc/)",
          },
          {
            "الخيار": "المشغّل الحي",
            "طريقة الحصول": "[Transub Player](https://transub.cc/en/player.html): Windows وMac بشرائح Apple",
          },
          {
            "الخيار": "رخصة Pro",
            "طريقة الحصول": "تُباع عبر [Afdian](https://afdian.com/a/transub)",
          },
        ],
        note: "تقول الوثائق إنه لا يوجد مثبّت منذ الإصدار 3.0.3. ويعلن الموقع أن نسخة Mac من المصنع قادمة قريباً.",
      },
      features: {
        id: "key-features",
        title: "الميزات باختصار",
        content: ["**نظرة سريعة وفق ملف README والوثائق:**"],
        items: [
          "**التعرف على الكلام** على NVIDIA CUDA أو AMD ROCm أو Intel Arc، وأبطأ على المعالج المركزي.",
          "**الترجمة** بنماذج محلية قابلة للتنزيل أو بمفتاحك الخاص المتوافق مع OpenAI.",
          "**العمل على دفعات** مع طوابير ومراقبة مجلدات وإجراءات مثل إيقاف التشغيل عند الانتهاء.",
          "**التحرير والتصدير** بصيغ SRT وVTT وASS، مع فحص التوقيت والدمج في الفيديو.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يقول المشروع إن رفع الملفات غير ضروري لأن التعرف والترجمة بالاستدلال يمكن أن يعملا على معالج الرسوميات لديك.** الاستثناءات هي المترجمات الخارجية والنماذج السحابية الاختيارية، ويتحقق تفعيل Pro من الطلب عبر الإنترنت ثم يعيد التحقق من الرخصة من حين لآخر.",
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال المطوّر. لم يفحص PromptQuorum حركة الشبكة، ولم يعثر على سياسة خصوصية.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "لمن لا يناسبه",
        items: [
          "**مستخدمو Mac أو Linux** المحتاجون إلى المصنع الدفعي: فهو لنظام Windows فقط.",
          "**من يحتاج إلى وثائق بالإنجليزية:** الدليل بالصينية.",
          "**الاستخدام التجاري لنماذج Sakura:** يشير المشروع إلى أن هذه الأوزان غالباً برخصة غير تجارية، فاقرأ بطاقة النموذج.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: ["التطبيق", "المنصات", "الترخيص", "الفرق الأساسي"],
        rows: [
          {
            "التطبيق": "[Subtitle Edit](/ar/power-local-llm/subtitle-edit-review)",
            "المنصات": "Windows, macOS, Linux",
            "الترخيص": "MIT",
            "الفرق الأساسي": "محرر ترجمات مع تفريغ محلي اختياري",
          },
          {
            "التطبيق": "[MioSub](/ar/power-local-llm/miosub-review)",
            "المنصات": "Windows, macOS, Linux",
            "الترخيص": "AGPL-3.0",
            "الفرق الأساسي": "يترجم عبر Gemini مع Whisper محلي اختياري",
          },
          {
            "التطبيق": "[SmartSub](/ar/power-local-llm/smartsub-review)",
            "المنصات": "Windows, macOS, Linux",
            "الترخيص": "MIT",
            "الفرق الأساسي": "تفريغ وترجمة ودبلجة في تطبيق واحد",
          },
          {
            "التطبيق": "[pyVideoTrans](/ar/power-local-llm/pyvideotrans-review)",
            "المنصات": "Windows, macOS, Linux",
            "الترخيص": "GPL-3.0",
            "الفرق الأساسي": "ترجمة الفيديو كاملاً بمحركات محلية أو سحابية",
          },
        ],
        note: "لم يُختبر أيٌّ منها مقابل Transub؛ راجع رخصة كل تطبيق ومنصاته الحالية.",
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل أحتاج إلى بطاقة رسوميات قوية؟",
            a: "ليس للاستخدام الأساسي: يقول ملف README إن حاسوباً دون معالج رسوميات مخصص يعمل على المعالج المركزي لكن أبطأ. وللنماذج المحلية الكبيرة يوصي الموقع بذاكرة 16 GB وذاكرة رسوميات 8 GB.",
          },
          {
            q: "هل المحرر ضمن التنزيل المجاني؟",
            a: "تتضمن حزمة المصنع اختصاراً للمحرر. ويوجد أيضاً Transub Editor مستقل ومجاني كان إصداراً تجريبياً عاماً (2.0.0-beta.1) وقت الفحص.",
          },
          {
            q: "هل ترجمات المشغّل بجودة المصنع؟",
            a: "لا. يقول المطوّر إن الترجمات الحية أضعف بكثير وغايتها متابعة أحداث العمل.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Transub مستخدمي Windows الراغبين في مسار دفعي محلي والقادرين على التعامل مع وثائق صينية. النسخة المجانية تكفي وحدها؛ ولا تشترِ Pro إلا إذا قبلت التفعيل على جهاز واحد وعدم الاسترداد. لم تُختبر الجودة والسرعة هنا.",
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Transub](https://transub.cc/) — صفحات المنتج والمشغّل والمحرر، فُحصت في 25 ديسمبر 2026.",
          "[وثائق Pro](https://transub.cc/docs/pro.html) — قواعد التفعيل ومستويات العتاد.",
          "[مستودع GitHub](https://github.com/dlsandy/Transub) — README ورخصة MIT ورخصة Pro والإشعار.",
          "[الإصدار v3.3.8](https://github.com/dlsandy/Transub/releases/tag/v3.3.8) — بتاريخ 24 ديسمبر 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Subtitle Edit](/ar/power-local-llm/subtitle-edit-review) — محرر ترجمات مع تفريغ محلي اختياري",
          "[MioSub](/ar/power-local-llm/miosub-review) — يترجم عبر Gemini مع Whisper محلي اختياري",
          "[SmartSub](/ar/power-local-llm/smartsub-review) — تفريغ وترجمة ودبلجة في تطبيق واحد",
          "[pyVideoTrans](/ar/power-local-llm/pyvideotrans-review) — ترجمة الفيديو كاملاً بمحركات محلية أو سحابية",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الدليل الكامل لأدوات الذكاء الاصطناعي المحلي.",
        ],
      },
    },
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Transub 评测：Pro 授权仅限一台电脑且激活后不退款",
    seoTitle: "Transub 评测：Pro 仅限一台电脑，激活后不退款",
    intro: "Transub 是一款 Windows 字幕工作台，可完成听写、翻译、质检、编辑和字幕烧录，语音识别可以在你自己的显卡上运行。核心部分采用 MIT 许可证，可选的 Pro 版本不开源。本文依据[官方网站](https://transub.cc/)、使用文档和 GitHub 仓库，于 2026年12月25日核对；PromptQuorum 未安装或测试过它。",
    metaDescription: "Transub 评测：Windows 本地生成字幕。基础功能免费，付费的 Pro 授权同时只能用于一台电脑，激活后不予退款。本文整理硬件要求、功能限制与替代工具。",
    twitterDescription: "Transub 评测：在自己的 Windows 电脑上批量做字幕。哪些免费、Pro 如何绑定单机、哪些尚未核实。",
    audience: "想在 Windows 上给自己的视频做字幕、付费前想弄清免费范围的字幕组、创作者和观众。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Transub 评测",
    targetKeywords: ["Transub 评测", "Transub 字幕工厂", "Transub Pro", "Windows 本地生成字幕", "离线字幕翻译", "批量听写字幕"],
    current_models_mentioned: ["Whisper", "Sakura", "Cohere Transcribe"],
    current_hardware_mentioned: ["NVIDIA", "AMD", "Intel Arc"],
    leadAnswerBlock: "**Transub 可在 Windows 10 或 11 电脑上把视频、音频变成字幕，免费版已能走完基本流程。** **购买 Pro 前请注意：授权同时只能用于一台设备，激活后不退款。**",
    quickAnswerTop: {
      zh: {
        question: "Transub 免费吗？能离线用吗？",
        answer: "标准版免费，项目称听写和翻译可以在自己的显卡上运行。外部翻译服务为可选项，Pro 需要定期联网复核。",
        bullets: ["字幕工厂支持 Windows 10 或 11（x64）。", "模型需另行下载，占用从数 GB 到数十 GB。", "使用文档只有中文。"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer",
      },
      {
        label: "安装 Transub 之前",
        anchor: "before-you-install",
      },
      {
        label: "Transub 是什么？",
        anchor: "what-is",
      },
      {
        label: "获取方式",
        anchor: "get-it",
      },
      {
        label: "功能一览",
        anchor: "key-features",
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy",
      },
      {
        label: "不适合哪些人",
        anchor: "who-should-not-use",
      },
      {
        label: "同类与替代方案",
        anchor: "vs-alternatives",
      },
      {
        label: "常见问题",
        anchor: "faq",
      },
      {
        label: "结论",
        anchor: "verdict",
      },
      {
        label: "来源",
        anchor: "sources",
      },
      {
        label: "延伸阅读",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Transub 是一款桌面软件，用你自己的媒体文件生成翻译好的字幕。",
          },
          {
            type: "plain-terms",
            text: "把视频拖进去，它写下对白、完成翻译，保存或烧录之前你还能逐行修改。",
          },
        ],
        items: [
          "最新版本：2026年12月24日的 v3.3.8，因此不适用停更提醒。",
          "免费：批量语音识别、专用翻译或自带密钥翻译、编辑器和规则质检。",
          "付费 Pro：混合与智能翻译、人声分离，以及对问题行的智能修复。",
          "配套应用：实时字幕的 Transub Player，以及目前为测试版的 Transub Editor。",
        ],
        callouts: [
          {
            type: "note",
            text: "资料来自开发者的页面和仓库。PromptQuorum 未运行过 Transub，不评价字幕质量和速度。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Transub 之前",
        content: "**下载前先看清 Pro 授权条款，并核对你的硬件。**",
        items: [
          "页面首屏没说的：据 [Pro 文档](https://transub.cc/docs/pro.html)，一个密钥同时只绑定一台设备，两次换机至少间隔 7 天，已开通的购买不予退款。",
          "已知限制：Pro 按大版本买断，下一个大版本需另行购买。",
          "注意：选用 DeepL 等外部翻译时，字幕文本会发送给该服务（[3.3.8 更新说明](https://github.com/dlsandy/Transub/releases/tag/v3.3.8)对 DeepL 有明确说明）。",
          "替代选择：同样支持 macOS 和 Linux 的 [Subtitle Edit](/zh/power-local-llm/subtitle-edit-review) 或 [SmartSub](/zh/power-local-llm/smartsub-review)。",
          "本页补充的内容：把免费与付费范围、激活规则和模型许可注意事项集中在一处。",
        ],
        note: "于 2026年12月25日阅读；网站上未找到隐私政策。",
      },
      overview: {
        id: "what-is",
        title: "Transub 是什么？",
        content: [
          "**Transub 是批量制作字幕的 Windows 桌面软件，由 GitHub 账号 dlsandy 发布。** 界面支持英文、日文、韩文和中文，项目称对日语识别与翻译做了专门优化。",
          "代码分两部分：界面、编辑器和免费引擎路径为 MIT 许可，Pro 算法是闭源模块。[仓库](https://github.com/dlsandy/Transub)中写明了两种许可。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: ["**字幕工厂是约 665 MB 的 ZIP 包：解压后运行 transub.exe。**"],
        columns: ["项目", "获取方式"],
        rows: [
          {
            "项目": "下载",
            "获取方式": "[GitHub Releases](https://github.com/dlsandy/Transub/releases)（v3.3.8），Windows",
          },
          {
            "项目": "镜像",
            "获取方式": "[GitCode](https://gitcode.com/AndyDai/Transub)",
          },
          {
            "项目": "官网",
            "获取方式": "[transub.cc](https://transub.cc/)",
          },
          {
            "项目": "实时播放器",
            "获取方式": "[Transub Player](https://transub.cc/en/player.html)：Windows、Apple 芯片 Mac",
          },
          {
            "项目": "Pro 授权",
            "获取方式": "通过[爱发电](https://afdian.com/a/transub)购买",
          },
        ],
        note: "文档称自 3.0.3 起不再提供安装程序。官网把字幕工厂的 Mac 版标为即将发布。",
      },
      features: {
        id: "key-features",
        title: "功能一览",
        content: ["**依据 README 和文档的功能速览：**"],
        items: [
          "**语音识别**支持 NVIDIA CUDA、AMD ROCm 或 Intel Arc，也可用 CPU 运行但较慢。",
          "**翻译**使用可下载的本地模型，或你自己的 OpenAI 兼容密钥。",
          "**批量处理**支持队列、目录监听，以及完成后关机等动作。",
          "**编辑与导出**支持 SRT、VTT、ASS、时间轴检查和烧录。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: ["**项目称素材无需上传，因为识别和推理翻译可以在本机显卡上运行。** 可选的外部翻译和云端大模型属于例外；Pro 激活需在线核对订单，并不定期复核授权。"],
        callouts: [
          {
            type: "note",
            text: "以上是开发者的说法。PromptQuorum 未检查网络流量，也没有找到隐私政策。",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "不适合哪些人",
        items: [
          "**需要批量工厂的 Mac 或 Linux 用户**：它只支持 Windows。",
          "**需要英文文档的人**：使用手册是中文。",
          "**想商用 Sakura 模型的人**：项目提示这类权重通常为非商业许可，请阅读模型卡。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类与替代方案",
        columns: ["应用", "平台", "许可证", "主要区别"],
        rows: [
          {
            "应用": "[Subtitle Edit](/zh/power-local-llm/subtitle-edit-review)",
            "平台": "Windows, macOS, Linux",
            "许可证": "MIT",
            "主要区别": "字幕编辑器，可选本地听写",
          },
          {
            "应用": "[MioSub](/zh/power-local-llm/miosub-review)",
            "平台": "Windows, macOS, Linux",
            "许可证": "AGPL-3.0",
            "主要区别": "用 Gemini 翻译，可选本地 Whisper",
          },
          {
            "应用": "[SmartSub](/zh/power-local-llm/smartsub-review)",
            "平台": "Windows, macOS, Linux",
            "许可证": "MIT",
            "主要区别": "听写、翻译、配音集成在一个应用",
          },
          {
            "应用": "[pyVideoTrans](/zh/power-local-llm/pyvideotrans-review)",
            "平台": "Windows, macOS, Linux",
            "许可证": "GPL-3.0",
            "主要区别": "用本地或云端引擎完成整段视频翻译",
          },
        ],
        note: "以上工具均未与 Transub 做对比测试；请以各自当前的许可和平台说明为准。",
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "需要高性能显卡吗？",
            a: "基本使用不需要：README 称没有独立显卡也能用 CPU 运行，只是更慢。运行本地大模型时，官网建议 16 GB 内存和 8 GB 显存。",
          },
          {
            q: "编辑器包含在免费下载里吗？",
            a: "工厂安装包带有编辑器快捷方式。另有独立且免费的 Transub Editor，核对时为公开测试版 2.0.0-beta.1。",
          },
          {
            q: "播放器字幕和工厂输出一样好吗？",
            a: "不一样。开发者说实时字幕质量差得多，主要用于看懂剧情。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Transub 适合想在 Windows 上做本地批量字幕、且能看中文文档的用户。免费版本身就能完成流程；只有接受单设备激活和不退款时再买 Pro。本文未测试质量和速度。",
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Transub 官网](https://transub.cc/) — 产品、播放器和编辑器页面，2026年12月25日核对。",
          "[Pro 文档](https://transub.cc/docs/pro.html) — 激活规则和硬件分档。",
          "[GitHub 仓库](https://github.com/dlsandy/Transub) — README、MIT 许可证、Pro 许可证和声明。",
          "[v3.3.8 版本](https://github.com/dlsandy/Transub/releases/tag/v3.3.8) — 发布于 2026年12月24日。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Subtitle Edit](/zh/power-local-llm/subtitle-edit-review) — 字幕编辑器，可选本地听写",
          "[MioSub](/zh/power-local-llm/miosub-review) — 用 Gemini 翻译，可选本地 Whisper",
          "[SmartSub](/zh/power-local-llm/smartsub-review) — 听写、翻译、配音集成在一个应用",
          "[pyVideoTrans](/zh/power-local-llm/pyvideotrans-review) — 用本地或云端引擎完成整段视频翻译",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。",
        ],
      },
    },
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Voice, Speech & Multimodal",
    title: "Transub 리뷰: Pro는 PC 1대 전용, 활성화 후 환불 불가",
    seoTitle: "Transub 리뷰: Pro는 PC 1대 전용, 활성화 후 환불 불가",
    intro: "Transub는 받아쓰기, 번역, 검수, 편집, 자막 입히기까지 처리하는 Windows용 자막 작업 도구이며, 음성 인식은 자신의 그래픽카드에서 실행할 수 있습니다. 코어는 MIT 라이선스이고 선택형 Pro는 비공개 소스입니다. 이 글은 [공식 사이트](https://transub.cc/), 문서, GitHub 저장소를 2026년 12월 25일에 확인해 작성했습니다. PromptQuorum은 설치하거나 시험하지 않았습니다.",
    metaDescription: "Transub 리뷰: Windows에서 로컬로 자막 생성. 무료 코어와 PC 1대에만 쓰는 유료 Pro는 활성화 후 환불되지 않습니다. 필요 사양과 한계를 정리합니다.",
    twitterDescription: "Transub 리뷰: 내 Windows PC에서 자막 일괄 생성. 무료 범위, Pro의 기기 제한, 미확인 사항을 정리합니다.",
    audience: "내 영상 파일에 Windows에서 자막을 만들고 싶고 결제 전에 무료 범위를 알고 싶은 사용자.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Transub 리뷰",
    targetKeywords: ["Transub 리뷰", "Transub 자막", "Transub Pro", "Windows 로컬 자막 생성", "오프라인 자막 번역", "일괄 받아쓰기 자막"],
    current_models_mentioned: ["Whisper", "Sakura", "Cohere Transcribe"],
    current_hardware_mentioned: ["NVIDIA", "AMD", "Intel Arc"],
    leadAnswerBlock: "**Transub는 Windows 10 또는 11 PC에서 영상·음성 파일을 자막으로 만들며, 무료 버전만으로도 기본 흐름을 처리합니다.** **Pro를 결제하기 전에 라이선스가 한 번에 기기 한 대에만 적용되고 활성화 후 환불되지 않는 점을 확인하세요.**",
    quickAnswerTop: {
      ko: {
        question: "Transub는 무료이며 오프라인으로 되나요?",
        answer: "표준 버전은 무료이고, 프로젝트에 따르면 받아쓰기와 번역을 자신의 GPU에서 실행할 수 있습니다. 외부 번역 서비스는 선택 사항이며 Pro는 주기적인 온라인 확인이 필요합니다.",
        bullets: [
          "자막 팩토리는 Windows 10·11(x64)용입니다.",
          "모델은 따로 내려받으며 수 GB에서 수십 GB를 차지합니다.",
          "문서는 중국어로만 제공됩니다.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer",
      },
      {
        label: "Transub 설치 전 확인",
        anchor: "before-you-install",
      },
      {
        label: "Transub란?",
        anchor: "what-is",
      },
      {
        label: "다운로드",
        anchor: "get-it",
      },
      {
        label: "주요 기능",
        anchor: "key-features",
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy",
      },
      {
        label: "맞지 않는 경우",
        anchor: "who-should-not-use",
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives",
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq",
      },
      {
        label: "결론",
        anchor: "verdict",
      },
      {
        label: "출처",
        anchor: "sources",
      },
      {
        label: "관련 글",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Transub는 내 미디어에서 번역된 자막 파일을 만드는 데스크톱 앱입니다.",
          },
          {
            type: "plain-terms",
            text: "영상을 끌어다 놓으면 대사를 받아쓰고 번역하며, 저장하거나 입히기 전에 줄을 고칠 수 있습니다.",
          },
        ],
        items: [
          "최신 릴리스는 2026년 12월 24일의 v3.3.8이므로 방치 경고는 해당되지 않습니다.",
          "무료: 일괄 음성 인식, 전용 번역 또는 내 API 키 번역, 편집기, 규칙 검사.",
          "유료 Pro: 하이브리드·스마트 번역, 음성 분리, 표시된 줄의 지능형 수정.",
          "함께 쓰는 앱: 실시간 자막용 Transub Player와 현재 베타인 Transub Editor.",
        ],
        callouts: [
          {
            type: "note",
            text: "출처는 개발자의 페이지와 저장소입니다. PromptQuorum은 Transub를 실행하지 않았으므로 품질과 속도는 평가하지 않습니다.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Transub 설치 전 확인",
        content: "**내려받기 전에 Pro 라이선스 조건과 내 하드웨어를 확인하세요.**",
        items: [
          "첫 화면에 없는 내용: [Pro 문서](https://transub.cc/docs/pro.html)에 따르면 키 하나는 한 번에 기기 한 대에만 쓰이고, 기기 이전은 7일 이상 간격이 필요하며, 활성화한 구매는 환불되지 않습니다.",
          "알려진 한계: Pro는 메이저 버전 단위로 구매하며 다음 버전은 별도 결제입니다.",
          "주의: DeepL 같은 외부 번역을 선택하면 자막 텍스트가 해당 서비스로 전송됩니다(DeepL은 [3.3.8 릴리스 노트](https://github.com/dlsandy/Transub/releases/tag/v3.3.8)에 명시).",
          "대안: macOS와 Linux에서도 쓰는 [Subtitle Edit](/ko/power-local-llm/subtitle-edit-review) 또는 [SmartSub](/ko/power-local-llm/smartsub-review).",
          "이 페이지가 더하는 것: 무료·유료 범위, 활성화 규칙, 모델 라이선스 주의점을 한곳에 모았습니다.",
        ],
        note: "2026년 12월 25일에 읽음. 사이트에서 개인정보 처리방침은 찾지 못했습니다.",
      },
      overview: {
        id: "what-is",
        title: "Transub란?",
        content: [
          "**Transub는 자막을 일괄 제작하는 Windows 데스크톱 앱으로, GitHub 계정 dlsandy가 공개합니다.** 화면은 영어, 일본어, 한국어, 중국어를 지원하며 프로젝트는 일본어 인식과 번역을 특히 다듬었다고 밝힙니다.",
          "코드는 두 부분입니다. UI, 편집기, 무료 엔진 경로는 MIT이고 Pro 알고리즘은 비공개 모듈입니다. 두 라이선스는 [저장소](https://github.com/dlsandy/Transub)에 정리되어 있습니다.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "다운로드",
        content: ["**자막 팩토리는 약 665MB ZIP 파일이며, 압축을 풀고 transub.exe를 실행합니다.**"],
        columns: ["항목", "받는 방법"],
        rows: [
          {
            "항목": "다운로드",
            "받는 방법": "[GitHub 릴리스](https://github.com/dlsandy/Transub/releases)(v3.3.8), Windows",
          },
          {
            "항목": "미러",
            "받는 방법": "[GitCode](https://gitcode.com/AndyDai/Transub)",
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[transub.cc](https://transub.cc/)",
          },
          {
            "항목": "실시간 플레이어",
            "받는 방법": "[Transub Player](https://transub.cc/en/player.html): Windows, Apple 실리콘 Mac",
          },
          {
            "항목": "Pro 라이선스",
            "받는 방법": "[Afdian](https://afdian.com/a/transub)에서 판매",
          },
        ],
        note: "문서에 따르면 3.0.3부터 설치 프로그램이 없습니다. 팩토리의 Mac 버전은 사이트에서 곧 출시한다고 안내합니다.",
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: ["**README와 문서 기준 요약:**"],
        items: [
          "**음성 인식**은 NVIDIA CUDA, AMD ROCm, Intel Arc를 지원하며 CPU에서는 더 느립니다.",
          "**번역**은 내려받는 로컬 모델이나 내 OpenAI 호환 키를 사용합니다.",
          "**일괄 작업**은 대기열, 폴더 감시, 완료 후 종료 등을 지원합니다.",
          "**편집과 내보내기**는 SRT, VTT, ASS, 타이밍 검사, 자막 입히기를 지원합니다.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**프로젝트는 인식과 추론 번역을 GPU에서 돌릴 수 있어 파일을 업로드할 필요가 없다고 말합니다.** 선택형 외부 번역기와 클라우드 모델은 예외이며, Pro 활성화는 주문을 온라인으로 확인하고 라이선스를 가끔 다시 검증합니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발자의 설명입니다. PromptQuorum은 네트워크 통신을 검사하지 않았고 개인정보 처리방침도 찾지 못했습니다.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "맞지 않는 경우",
        items: [
          "**일괄 팩토리가 필요한 Mac·Linux 사용자**: Windows 전용입니다.",
          "**영어 문서가 필요한 사용자**: 설명서는 중국어입니다.",
          "**Sakura 모델의 상업적 이용**: 프로젝트는 이 가중치가 대체로 비상업 라이선스라고 안내하므로 모델 카드를 확인하세요.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: ["앱", "플랫폼", "라이선스", "핵심 차이"],
        rows: [
          {
            "앱": "[Subtitle Edit](/ko/power-local-llm/subtitle-edit-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "MIT",
            "핵심 차이": "로컬 받아쓰기를 선택할 수 있는 자막 편집기",
          },
          {
            "앱": "[MioSub](/ko/power-local-llm/miosub-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "AGPL-3.0",
            "핵심 차이": "Gemini로 번역, 로컬 Whisper 선택 가능",
          },
          {
            "앱": "[SmartSub](/ko/power-local-llm/smartsub-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "MIT",
            "핵심 차이": "받아쓰기, 번역, 더빙을 한 앱에서",
          },
          {
            "앱": "[pyVideoTrans](/ko/power-local-llm/pyvideotrans-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "GPL-3.0",
            "핵심 차이": "로컬 또는 클라우드 엔진으로 영상 전체 번역",
          },
        ],
        note: "Transub와 비교 시험한 앱은 없습니다. 각 앱의 최신 라이선스와 플랫폼을 확인하세요.",
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "고성능 그래픽카드가 필요한가요?",
            a: "기본 사용에는 필요 없습니다. README에 따르면 외장 GPU가 없어도 CPU로 실행되지만 느립니다. 대형 로컬 모델에는 사이트가 RAM 16GB와 VRAM 8GB를 권장합니다.",
          },
          {
            q: "편집기가 무료 다운로드에 포함되나요?",
            a: "팩토리 패키지에는 편집기 바로가기가 있습니다. 별도의 Transub Editor도 무료이며, 확인 시점에는 공개 베타 2.0.0-beta.1이었습니다.",
          },
          {
            q: "플레이어 자막이 팩토리만큼 좋은가요?",
            a: "아니요. 개발자는 실시간 자막의 품질이 훨씬 낮으며 줄거리를 따라가기 위한 것이라고 설명합니다.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Transub는 로컬 일괄 처리를 원하고 중국어 문서를 감당할 수 있는 Windows 사용자에게 맞습니다. 무료 버전만으로도 작업이 가능하며, 기기 한 대 활성화와 환불 불가를 받아들일 때만 Pro를 구매하세요. 품질과 속도는 시험하지 않았습니다.",
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Transub 웹사이트](https://transub.cc/) — 제품, 플레이어, 편집기 페이지, 2026년 12월 25일 확인.",
          "[Pro 문서](https://transub.cc/docs/pro.html) — 활성화 규칙과 하드웨어 등급.",
          "[GitHub 저장소](https://github.com/dlsandy/Transub) — README, MIT 라이선스, Pro 라이선스, 고지.",
          "[v3.3.8 릴리스](https://github.com/dlsandy/Transub/releases/tag/v3.3.8) — 2026년 12월 24일.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Subtitle Edit](/ko/power-local-llm/subtitle-edit-review) — 로컬 받아쓰기를 선택할 수 있는 자막 편집기",
          "[MioSub](/ko/power-local-llm/miosub-review) — Gemini로 번역, 로컬 Whisper 선택 가능",
          "[SmartSub](/ko/power-local-llm/smartsub-review) — 받아쓰기, 번역, 더빙을 한 앱에서",
          "[pyVideoTrans](/ko/power-local-llm/pyvideotrans-review) — 로컬 또는 클라우드 엔진으로 영상 전체 번역",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.",
        ],
      },
    },
  },
}
