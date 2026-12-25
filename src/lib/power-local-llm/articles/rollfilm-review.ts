// Rollfilm Review: desktop photo manager and RAW editor with local photo search (MIT)
// Slug: rollfilm-review
// Sources (all read 2026-12-25, no hands-on testing): rollfilm.org (home, llms.txt, changelog, impressum, datenschutz),
// github.com/pasqualkreher/Rollfilm (README, LICENSE, release v0.2.6, commits).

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
    theme: "Image & Video Generation",
    originalSource: "https://rollfilm.org/",
    nugget: {
      angle: "the maker says Windows and Linux see less day-to-day use than macOS",
      fact: "The README states that the interface is only really exercised on macOS and that Windows and Linux get less day-to-day use.",
      sourceUrl: "https://github.com/pasqualkreher/Rollfilm#readme",
      readDate: "2026-12-25",
    },
    title: "Rollfilm Review: Windows and Linux See Less Use, Dev Says",
    seoTitle: "Rollfilm: Maker Says Windows and Linux Get Less Use",
    intro: "Rollfilm is a free desktop app that imports, sorts, searches, edits and lays out a photo library kept on your own computer. It is MIT-licensed, made by one developer, and runs on macOS, Windows and Linux. This review is based on the [official site](https://rollfilm.org/) and the GitHub repository, checked on 25 December 2026; PromptQuorum has not installed or tested it.",
    metaDescription: "Rollfilm review: free photo manager and RAW editor with local search by description. The maker says Windows and Linux get less use than macOS.",
    twitterDescription: "Rollfilm review: cull, search and edit photos on your own computer, with optional Immich sync. What to know before installing.",
    audience: "Photographers who want to cull, search and edit a local library without an account or subscription.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Rollfilm review",
    targetKeywords: [
      "Rollfilm review",
      "Rollfilm app",
      "local photo manager",
      "offline photo search by description",
      "free RAW editor",
      "Immich desktop sync",
    ],
    current_models_mentioned: ["CLIP", "SegFormer"],
    current_hardware_mentioned: ["Apple Silicon", "x86-64 PC"],
    leadAnswerBlock: "**Rollfilm combines photo culling, search by description and RAW editing in one desktop app, with the library stored on your computer.** **The maker says the interface is mainly exercised on macOS, so Windows and Linux users should expect less real-world polish.**",
    quickAnswerTop: {
      en: {
        question: "Does Rollfilm need a cloud account?",
        answer: "No. The project says there is no account or cloud service; the search model is downloaded once on first start, and Immich sync is optional.",
        bullets: [
          "macOS builds are for Apple silicon only.",
          "Installers are not code-signed, so macOS and Windows warn at first launch.",
          "Immich sync also passes deletions on to the server.",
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
        label: "Before You Install Rollfilm",
        anchor: "before-you-install",
      },
      {
        label: "What Is Rollfilm?",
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
            text: "Rollfilm is a photo library, culling tool and RAW editor in one app.",
          },
          {
            type: "plain-terms",
            text: "You point it at a memory card or folder, pick the good shots, find them again by describing them and edit them without changing the originals.",
          },
        ],
        items: [
          "Latest release: v0.2.6 on 17 November 2026, so no stale-project warning applies.",
          "Search by description uses a CLIP model that runs locally after a one-time download.",
          "Editing includes masks, lens correction, noise reduction and 132 film looks.",
          "Optional sync mirrors the library to a self-hosted Immich server.",
        ],
        callouts: [
          {
            type: "note",
            text: "Sources are the maker's site and repository. PromptQuorum has not run Rollfilm, so image quality and search accuracy are not assessed.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Rollfilm",
        content: "**Read the platform notes and the Immich sync rules before you move a real library in.**",
        items: [
          "Not said on the download button: the [README](https://github.com/pasqualkreher/Rollfilm#readme) says the interface is only really exercised on macOS and Windows and Linux get less day-to-day use.",
          "Known limit: it is single-user, with no web interface or mobile app, and macOS needs Apple silicon.",
          "Be careful: the Immich sync carries deletions across, so choose the sync mode deliberately and keep a backup.",
          "Alternatives: [digiKam](/power-local-llm/digikam-review) for a long-established desktop manager, or [Immich](/power-local-llm/immich-review) for a server with phone apps.",
          "What this page adds: the platform caveat, first-launch warnings and sync behaviour in one place.",
        ],
        note: "Read on 25 December 2026.",
      },
      overview: {
        id: "what-is",
        title: "What Is Rollfilm?",
        content: [
          "**Rollfilm is a one-person project by developer Pasqual Kreher that covers the path from memory card to finished picture.** Imports are staged on a light table, the project says originals are never modified, and edits, ratings and tags are stored in a database beside the files.",
          "Ratings, keywords and captions written by Lightroom, Bridge, darktable or digiKam are read on import, according to the [repository](https://github.com/pasqualkreher/Rollfilm), and optional XMP sidecars carry them out again.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: ["**Download the installer for your system from GitHub Releases.**"],
        columns: ["Option", "How to get it"],
        rows: [
          {
            Option: "macOS",
            "How to get it": "[.dmg for Apple silicon](https://github.com/pasqualkreher/Rollfilm/releases/latest)",
          },
          {
            Option: "Windows",
            "How to get it": "Setup .exe; SmartScreen: More info, Run anyway",
          },
          {
            Option: "Linux",
            "How to get it": "AppImage; mark it executable and run",
          },
          {
            Option: "Website",
            "How to get it": "[rollfilm.org](https://rollfilm.org/)",
          },
          {
            Option: "Privacy policy",
            "How to get it": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) (in German)",
          },
          {
            Option: "Source and releases",
            "How to get it": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)",
          },
        ],
        note: "The app is free, with optional donations. On a Mac you approve it under System Settings, Privacy and Security, or remove the quarantine flag with the command in the README. Do either only for a download from the official release page. The website listed version 0.2.4 when GitHub already had 0.2.6.",
      },
      features: {
        id: "key-features",
        title: "Features at a Glance",
        content: ["**At a glance, based on the README and site:**"],
        items: [
          "**Search by description** with a local CLIP model, plus find-similar, map and timeline views.",
          "**Non-destructive editor** with masks that can select sky, water, greenery, people, buildings or ground.",
          "**RAW support** for common camera formats, with 20 Fujifilm simulations and 112 film stocks.",
          "**Canvas** for photo book pages, posters and contact sheets with PDF export.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The maker says there is no account, cloud service, telemetry or analytics.** The app goes online to fetch the search model, to update itself and to reach your own Immich server if you set one up.",
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker's statements. PromptQuorum has not inspected network traffic.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Who Should Look Elsewhere",
        items: [
          "**Intel Mac owners:** only an Apple silicon build is offered.",
          "**Teams or families sharing one library:** there are no user accounts or server mode.",
          "**Anyone who requires signed, commercially supported software:** the installers are unsigned.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: ["App", "Platforms", "License", "Key difference"],
        rows: [
          {
            App: "[digiKam](/power-local-llm/digikam-review)",
            Platforms: "Windows, macOS, Linux",
            License: "GPL-2.0-or-later",
            "Key difference": "Long-established desktop manager with local face recognition and auto-tags",
          },
          {
            App: "[Immich](/power-local-llm/immich-review)",
            Platforms: "Docker server, iOS, Android, web",
            License: "AGPL-3.0",
            "Key difference": "Self-hosted server with phone apps, smart search and face recognition",
          },
        ],
        note: "Neither was tested against Rollfilm. Immich is also a sync target for Rollfilm, not only an alternative.",
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Rollfilm work offline?",
            a: "According to the README it does, once the search model has been downloaded on first start.",
          },
          {
            q: "Does it change my original photos?",
            a: "The project says originals are never modified; edits and tags are kept in its own database.",
          },
          {
            q: "Do I have to run Immich?",
            a: "No. Sync is optional, and the app works as a standalone library without it.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Rollfilm suits photographers on Apple silicon who want culling, description search and RAW editing in one free app. On Windows or Linux, try it with a copy of your photos first, given the maker's own note. Image quality and search accuracy are untested here.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Rollfilm website](https://rollfilm.org/) — features and impressum, checked 25 December 2026.",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — platforms, installation, Immich sync and limits.",
          "[MIT licence](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE) in the repository.",
          "[Release v0.2.6](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — dated 17 November 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[digiKam](/power-local-llm/digikam-review) — Long-established desktop manager with local face recognition and auto-tags",
          "[Immich](/power-local-llm/immich-review) — Self-hosted server with phone apps, smart search and face recognition",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      headline: "Rollfilm Review: Windows and Linux See Less Use, Dev Says",
      description: "Rollfilm review: free photo manager and RAW editor with local search by description. The maker says Windows and Linux get less use than macOS.",
      url: "https://www.promptquorum.com/power-local-llm/rollfilm-review",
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
        audienceType: "Photographers who keep their photo library on their own computer",
      },
      about: [
        {
          "@type": "Thing",
          name: "Rollfilm",
        },
        {
          "@type": "Thing",
          name: "Photo management",
        },
        {
          "@type": "Thing",
          name: "RAW editing",
        },
        {
          "@type": "Thing",
          name: "Semantic search",
        },
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/rollfilm-review",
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
          name: "Rollfilm Review",
          item: "https://www.promptquorum.com/power-local-llm/rollfilm-review",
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
    theme: "Image & Video Generation",
    title: "Rollfilm im Check: Windows und Linux laut Entwickler seltener",
    seoTitle: "Rollfilm: Laut Entwickler Windows/Linux seltener genutzt",
    intro: "Rollfilm ist eine kostenlose Desktop-App, die eine auf dem eigenen Rechner liegende Fotosammlung importiert, sortiert, durchsucht, bearbeitet und auf Seiten anordnet. Sie steht unter MIT-Lizenz, stammt von einem Einzelentwickler und läuft unter macOS, Windows und Linux. Grundlage sind die [offizielle Website](https://rollfilm.org/) und das GitHub-Repository, geprüft am 25. Dezember 2026; PromptQuorum hat die App nicht installiert oder getestet.",
    metaDescription: "Rollfilm: kostenlose Fotoverwaltung und RAW-Editor mit lokaler Suche nach Beschreibung. Laut Entwickler werden Windows und Linux weniger genutzt.",
    twitterDescription: "Rollfilm: Fotos auf dem eigenen Rechner sichten, suchen und bearbeiten, optional mit Immich-Sync. Was man vorher wissen sollte.",
    audience: "Fotografierende, die eine lokale Sammlung ohne Konto und Abo sichten, durchsuchen und bearbeiten wollen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Rollfilm Test",
    targetKeywords: [
      "Rollfilm Test",
      "Rollfilm App",
      "lokale Fotoverwaltung",
      "Fotosuche offline per Beschreibung",
      "kostenloser RAW-Editor",
      "Immich Desktop-Sync",
    ],
    current_models_mentioned: ["CLIP", "SegFormer"],
    current_hardware_mentioned: ["Apple Silicon", "x86-64 PC"],
    leadAnswerBlock: "**Rollfilm vereint Sichten, Suche per Beschreibung und RAW-Bearbeitung in einer Desktop-App; die Sammlung liegt auf Ihrem Rechner.** **Laut Entwickler wird die Oberfläche vor allem unter macOS genutzt, unter Windows und Linux ist also weniger Praxisschliff zu erwarten.**",
    quickAnswerTop: {
      de: {
        question: "Braucht Rollfilm ein Cloud-Konto?",
        answer: "Nein. Laut Projekt gibt es weder Konto noch Cloud-Dienst; das Suchmodell wird beim ersten Start einmal geladen, der Immich-Sync ist optional.",
        bullets: [
          "Die macOS-Version gibt es nur für Apple Silicon.",
          "Die Installer sind nicht code-signiert, daher warnen macOS und Windows beim ersten Start.",
          "Der Immich-Sync gibt auch Löschungen an den Server weiter.",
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
        label: "Bevor Sie Rollfilm installieren",
        anchor: "before-you-install",
      },
      {
        label: "Was ist Rollfilm?",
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
            text: "Rollfilm ist Fotosammlung, Sichtungswerkzeug und RAW-Editor in einer App.",
          },
          {
            type: "plain-terms",
            text: "Sie wählen eine Speicherkarte oder einen Ordner, suchen die guten Aufnahmen aus, finden sie per Beschreibung wieder und bearbeiten sie, ohne die Originale zu ändern.",
          },
        ],
        items: [
          "Neueste Version: v0.2.6 vom 17. November 2026, daher keine Warnung wegen Inaktivität.",
          "Die Suche per Beschreibung nutzt ein CLIP-Modell, das nach einmaligem Download lokal läuft.",
          "Zur Bearbeitung gehören Masken, Objektivkorrektur, Rauschminderung und 132 Filmlooks.",
          "Optional spiegelt ein Sync die Sammlung auf einen eigenen Immich-Server.",
        ],
        callouts: [
          {
            type: "note",
            text: "Quellen sind Website und Repository des Entwicklers. PromptQuorum hat Rollfilm nicht ausgeführt; Bildqualität und Treffergenauigkeit sind nicht bewertet.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Rollfilm installieren",
        content: "**Lesen Sie die Plattformhinweise und die Immich-Regeln, bevor Sie eine echte Sammlung übernehmen.**",
        items: [
          "Nicht auf dem Download-Knopf: Laut [README](https://github.com/pasqualkreher/Rollfilm#readme) wird die Oberfläche nur unter macOS wirklich genutzt, Windows und Linux seltener.",
          "Bekannte Grenze: ein Benutzer, keine Weboberfläche, keine Handy-App; auf dem Mac ist Apple Silicon nötig.",
          "Vorsicht: Der Immich-Sync überträgt Löschungen, wählen Sie den Modus bewusst und halten Sie ein Backup.",
          "Alternativen: [digiKam](/de/power-local-llm/digikam-review) als lange etablierte Desktop-Verwaltung oder [Immich](/de/power-local-llm/immich-review) als Server mit Handy-Apps.",
          "Was diese Seite ergänzt: Plattformhinweis, Startwarnungen und Sync-Verhalten an einer Stelle.",
        ],
        note: "Gelesen am 25. Dezember 2026.",
      },
      overview: {
        id: "what-is",
        title: "Was ist Rollfilm?",
        content: [
          "**Rollfilm ist ein Ein-Personen-Projekt des Entwicklers Pasqual Kreher, das den Weg von der Speicherkarte bis zum fertigen Bild abdeckt.** Importe landen zuerst auf einem Leuchttisch, Originale werden laut Projekt nicht verändert, Bearbeitungen, Bewertungen und Tags stehen in einer Datenbank neben den Dateien.",
          "Bewertungen, Stichwörter und Bildunterschriften aus Lightroom, Bridge, darktable oder digiKam werden laut [Repository](https://github.com/pasqualkreher/Rollfilm) beim Import gelesen; optionale XMP-Dateien geben sie wieder aus.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: ["**Laden Sie den Installer für Ihr System von den GitHub-Releases.**"],
        columns: ["Option", "So bekommen Sie es"],
        rows: [
          {
            Option: "macOS",
            "So bekommen Sie es": "[.dmg für Apple Silicon](https://github.com/pasqualkreher/Rollfilm/releases/latest)",
          },
          {
            Option: "Windows",
            "So bekommen Sie es": "Setup-.exe; SmartScreen: Weitere Infos, Ausführen",
          },
          {
            Option: "Linux",
            "So bekommen Sie es": "AppImage ausführbar machen und starten",
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[rollfilm.org](https://rollfilm.org/)",
          },
          {
            Option: "Datenschutzerklärung",
            "So bekommen Sie es": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) (auf Deutsch)",
          },
          {
            Option: "Quellcode und Releases",
            "So bekommen Sie es": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)",
          },
        ],
        note: "Die App ist kostenlos, Spenden sind freiwillig. Auf dem Mac erlauben Sie sie unter Systemeinstellungen, Datenschutz und Sicherheit, oder entfernen das Quarantäne-Attribut mit dem Befehl aus dem README. Tun Sie beides nur bei einem Download von der offiziellen Release-Seite. Die Website nannte noch Version 0.2.4, als GitHub bereits 0.2.6 hatte.",
      },
      features: {
        id: "key-features",
        title: "Funktionen im Überblick",
        content: ["**Überblick nach README und Website:**"],
        items: [
          "**Suche per Beschreibung** mit lokalem CLIP-Modell, dazu Ähnlichkeitssuche, Karte und Zeitleiste.",
          "**Nicht-destruktiver Editor** mit Masken für Himmel, Wasser, Grün, Menschen, Gebäude oder Boden.",
          "**RAW-Unterstützung** für gängige Kameraformate, dazu 20 Fujifilm-Simulationen und 112 Filmtypen.",
          "**Canvas** für Fotobuchseiten, Poster und Kontaktbögen mit PDF-Export.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut Entwickler gibt es kein Konto, keinen Cloud-Dienst, keine Telemetrie und keine Analyse.** Online geht die App für das Suchmodell, für Updates und zu Ihrem eigenen Immich-Server, falls eingerichtet.",
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Entwicklers. PromptQuorum hat den Netzwerkverkehr nicht untersucht.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Für wen es nicht passt",
        items: [
          "**Besitzer von Intel-Macs:** Es gibt nur eine Version für Apple Silicon.",
          "**Teams oder Familien mit gemeinsamer Sammlung:** keine Benutzerkonten, kein Servermodus.",
          "**Wer signierte Software mit kommerziellem Support braucht:** Die Installer sind unsigniert.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: ["App", "Plattformen", "Lizenz", "Hauptunterschied"],
        rows: [
          {
            App: "[digiKam](/de/power-local-llm/digikam-review)",
            Plattformen: "Windows, macOS, Linux",
            Lizenz: "GPL-2.0-or-later",
            Hauptunterschied: "Lange etablierte Desktop-Verwaltung mit lokaler Gesichtserkennung und Auto-Tags",
          },
          {
            App: "[Immich](/de/power-local-llm/immich-review)",
            Plattformen: "Docker server, iOS, Android, web",
            Lizenz: "AGPL-3.0",
            Hauptunterschied: "Selbst gehosteter Server mit Handy-Apps, Smart-Suche und Gesichtserkennung",
          },
        ],
        note: "Keines wurde gegen Rollfilm getestet. Immich ist zudem ein Sync-Ziel, nicht nur eine Alternative.",
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Funktioniert Rollfilm offline?",
            a: "Laut README ja, sobald das Suchmodell beim ersten Start geladen wurde.",
          },
          {
            q: "Werden meine Originalfotos verändert?",
            a: "Laut Projekt nie; Bearbeitungen und Tags liegen in der eigenen Datenbank.",
          },
          {
            q: "Muss ich Immich betreiben?",
            a: "Nein. Der Sync ist optional, die App funktioniert auch allein.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Rollfilm passt zu Fotografierenden mit Apple Silicon, die Sichten, Beschreibungssuche und RAW-Bearbeitung in einer kostenlosen App wollen. Unter Windows oder Linux testen Sie wegen des Entwicklerhinweises zuerst mit einer Kopie. Bildqualität und Suchgenauigkeit sind hier ungeprüft.",
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Rollfilm-Website](https://rollfilm.org/) — Funktionen und Impressum, geprüft am 25. Dezember 2026.",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — Plattformen, Installation, Immich-Sync und Grenzen.",
          "[MIT-Lizenz](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE) im Repository.",
          "[Release v0.2.6](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — vom 17. November 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[digiKam](/de/power-local-llm/digikam-review) — Lange etablierte Desktop-Verwaltung mit lokaler Gesichtserkennung und Auto-Tags",
          "[Immich](/de/power-local-llm/immich-review) — Selbst gehosteter Server mit Handy-Apps, Smart-Suche und Gesichtserkennung",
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
    theme: "Image & Video Generation",
    title: "Reseña de Rollfilm: Windows y Linux se usan menos, dice su autor",
    seoTitle: "Rollfilm: según su autor, Windows y Linux se usan menos",
    intro: "Rollfilm es una aplicación de escritorio gratuita que importa, ordena, busca, edita y maqueta una fototeca guardada en tu propio ordenador. Tiene licencia MIT, la desarrolla una sola persona y funciona en macOS, Windows y Linux. Esta reseña se basa en el [sitio oficial](https://rollfilm.org/) y el repositorio de GitHub, revisados el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.",
    metaDescription: "Rollfilm: gestor de fotos y editor RAW gratis con búsqueda local por descripción. Según su autor, Windows y Linux se usan menos que macOS. Límites.",
    twitterDescription: "Rollfilm: clasifica, busca y edita fotos en tu ordenador, con sincronización Immich opcional. Lo que conviene saber antes.",
    audience: "Fotógrafos que quieren clasificar, buscar y editar una fototeca local sin cuenta ni suscripción.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Rollfilm",
    targetKeywords: [
      "reseña de Rollfilm",
      "app Rollfilm",
      "gestor de fotos local",
      "buscar fotos por descripción sin conexión",
      "editor RAW gratis",
      "sincronizar con Immich",
    ],
    current_models_mentioned: ["CLIP", "SegFormer"],
    current_hardware_mentioned: ["Apple Silicon", "x86-64 PC"],
    leadAnswerBlock: "**Rollfilm reúne selección, búsqueda por descripción y edición RAW en una app de escritorio, con la fototeca en tu ordenador.** **El autor dice que la interfaz se usa sobre todo en macOS, así que en Windows y Linux cabe esperar menos rodaje.**",
    quickAnswerTop: {
      es: {
        question: "¿Rollfilm necesita una cuenta en la nube?",
        answer: "No. El proyecto dice que no hay cuenta ni servicio en la nube; el modelo de búsqueda se descarga una vez al primer arranque y la sincronización con Immich es opcional.",
        bullets: [
          "La versión para Mac es solo para Apple silicon.",
          "Los instaladores no están firmados, por lo que macOS y Windows avisan al primer arranque.",
          "La sincronización con Immich también propaga los borrados.",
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
        label: "Antes de instalar Rollfilm",
        anchor: "before-you-install",
      },
      {
        label: "¿Qué es Rollfilm?",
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
            text: "Rollfilm es fototeca, herramienta de selección y editor RAW en una sola app.",
          },
          {
            type: "plain-terms",
            text: "Eliges una tarjeta o carpeta, seleccionas las buenas, las encuentras describiéndolas y las editas sin tocar los originales.",
          },
        ],
        items: [
          "Última versión: v0.2.6 del 17 de noviembre de 2026, así que no hay aviso de proyecto abandonado.",
          "La búsqueda por descripción usa un modelo CLIP que funciona en local tras una descarga única.",
          "La edición incluye máscaras, corrección de objetivo, reducción de ruido y 132 estilos de película.",
          "Una sincronización opcional replica la fototeca en tu servidor Immich.",
        ],
        callouts: [
          {
            type: "note",
            text: "Las fuentes son el sitio y el repositorio del autor. PromptQuorum no ha ejecutado Rollfilm y no valora calidad de imagen ni precisión de búsqueda.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Rollfilm",
        content: "**Lee las notas de plataforma y las reglas de Immich antes de meter una fototeca real.**",
        items: [
          "Lo que no dice el botón de descarga: según el [README](https://github.com/pasqualkreher/Rollfilm#readme), la interfaz solo se ejercita de verdad en macOS; Windows y Linux se usan menos.",
          "Límite conocido: un solo usuario, sin interfaz web ni app móvil, y en Mac exige Apple silicon.",
          "Precaución: la sincronización con Immich traslada los borrados, así que elige el modo con cuidado y ten copia de seguridad.",
          "Alternativas: [digiKam](/es/power-local-llm/digikam-review) como gestor de escritorio consolidado o [Immich](/es/power-local-llm/immich-review) como servidor con apps móviles.",
          "Lo que añade esta página: la advertencia de plataforma, los avisos de arranque y la sincronización en un solo sitio.",
        ],
        note: "Leído el 25 de diciembre de 2026.",
      },
      overview: {
        id: "what-is",
        title: "¿Qué es Rollfilm?",
        content: [
          "**Rollfilm es un proyecto unipersonal del desarrollador Pasqual Kreher que cubre el camino de la tarjeta a la foto terminada.** Las importaciones pasan por una mesa de luz, según el proyecto los originales no se modifican, y las ediciones, valoraciones y etiquetas van en una base de datos junto a los archivos.",
          "Según el [repositorio](https://github.com/pasqualkreher/Rollfilm), al importar se leen valoraciones, palabras clave y pies de Lightroom, Bridge, darktable o digiKam, y unos archivos XMP opcionales las devuelven.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: ["**Descarga el instalador de tu sistema desde las versiones de GitHub.**"],
        columns: ["Opción", "Cómo obtenerlo"],
        rows: [
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "[.dmg para Apple silicon](https://github.com/pasqualkreher/Rollfilm/releases/latest)",
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "Setup .exe; SmartScreen: Más información",
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "AppImage: hazlo ejecutable y ábrelo",
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[rollfilm.org](https://rollfilm.org/)",
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) (en alemán)",
          },
          {
            "Opción": "Código y versiones",
            "Cómo obtenerlo": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)",
          },
        ],
        note: "La app es gratuita, con donaciones opcionales. En Mac se autoriza en Ajustes del Sistema, Privacidad y seguridad, o quitando la marca de cuarentena con el comando del README. Haz cualquiera de las dos solo con una descarga de la página oficial de versiones. El sitio aún indicaba la versión 0.2.4 cuando GitHub ya tenía la 0.2.6.",
      },
      features: {
        id: "key-features",
        title: "Funciones de un vistazo",
        content: ["**De un vistazo, según el README y el sitio:**"],
        items: [
          "**Búsqueda por descripción** con un modelo CLIP local, además de similares, mapa y cronología.",
          "**Editor no destructivo** con máscaras para cielo, agua, vegetación, personas, edificios o suelo.",
          "**RAW** de los formatos de cámara habituales, con 20 simulaciones Fujifilm y 112 películas.",
          "**Lienzo** para páginas de fotolibro, pósteres y hojas de contacto con exportación PDF.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El autor afirma que no hay cuenta, servicio en la nube, telemetría ni analítica.** La app se conecta para bajar el modelo de búsqueda, para actualizarse y para hablar con tu servidor Immich si lo configuras.",
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del autor. PromptQuorum no ha analizado el tráfico de red.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Para quién no es",
        items: [
          "**Dueños de Mac con Intel:** solo hay versión para Apple silicon.",
          "**Equipos o familias con una fototeca compartida:** no hay cuentas de usuario ni modo servidor.",
          "**Quien exija software firmado y con soporte comercial:** los instaladores no están firmados.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: ["App", "Plataformas", "Licencia", "Diferencia clave"],
        rows: [
          {
            App: "[digiKam](/es/power-local-llm/digikam-review)",
            Plataformas: "Windows, macOS, Linux",
            Licencia: "GPL-2.0-or-later",
            "Diferencia clave": "Gestor de escritorio consolidado con reconocimiento facial local y etiquetas automáticas",
          },
          {
            App: "[Immich](/es/power-local-llm/immich-review)",
            Plataformas: "Docker server, iOS, Android, web",
            Licencia: "AGPL-3.0",
            "Diferencia clave": "Servidor autoalojado con apps móviles, búsqueda inteligente y rostros",
          },
        ],
        note: "Ninguna se probó frente a Rollfilm. Immich además es destino de sincronización, no solo alternativa.",
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Rollfilm funciona sin conexión?",
            a: "Según el README sí, una vez descargado el modelo de búsqueda en el primer arranque.",
          },
          {
            q: "¿Modifica mis fotos originales?",
            a: "El proyecto dice que nunca; ediciones y etiquetas van en su propia base de datos.",
          },
          {
            q: "¿Tengo que usar Immich?",
            a: "No. La sincronización es opcional y la app funciona sola como fototeca.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Rollfilm encaja con fotógrafos con Apple silicon que quieran selección, búsqueda descriptiva y edición RAW en una app gratuita. En Windows o Linux, pruébala antes con una copia, dada la nota del autor. La calidad de imagen y la precisión no se han probado aquí.",
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de Rollfilm](https://rollfilm.org/) — funciones y aviso legal, revisado el 25 de diciembre de 2026.",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — plataformas, instalación, Immich y límites.",
          "[Licencia MIT](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE) en el repositorio.",
          "[Versión v0.2.6](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — del 17 de noviembre de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[digiKam](/es/power-local-llm/digikam-review) — Gestor de escritorio consolidado con reconocimiento facial local y etiquetas automáticas",
          "[Immich](/es/power-local-llm/immich-review) — Servidor autoalojado con apps móviles, búsqueda inteligente y rostros",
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
    theme: "Image & Video Generation",
    title: "Test de Rollfilm : Windows et Linux moins utilisés, dit l’auteur",
    seoTitle: "Rollfilm : selon l’auteur, Windows et Linux moins utilisés",
    intro: "Rollfilm est une application de bureau gratuite qui importe, trie, recherche, retouche et met en page une photothèque conservée sur votre ordinateur. Sous licence MIT, développée par une seule personne, elle fonctionne sous macOS, Windows et Linux. Cet article s’appuie sur le [site officiel](https://rollfilm.org/) et le dépôt GitHub, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.",
    metaDescription: "Rollfilm : gestionnaire de photos et éditeur RAW gratuit avec recherche locale par description. Selon l’auteur, Windows et Linux sont moins utilisés.",
    twitterDescription: "Rollfilm : triez, cherchez et retouchez vos photos sur votre ordinateur, synchro Immich en option. À savoir avant.",
    audience: "Photographes qui veulent trier, chercher et retoucher une photothèque locale sans compte ni abonnement.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "test Rollfilm",
    targetKeywords: [
      "test Rollfilm",
      "application Rollfilm",
      "gestionnaire de photos local",
      "recherche de photos par description hors ligne",
      "éditeur RAW gratuit",
      "synchronisation Immich",
    ],
    current_models_mentioned: ["CLIP", "SegFormer"],
    current_hardware_mentioned: ["Apple Silicon", "x86-64 PC"],
    leadAnswerBlock: "**Rollfilm réunit tri, recherche par description et retouche RAW dans une application de bureau, la photothèque restant sur votre ordinateur.** **L’auteur indique que l’interface est surtout éprouvée sous macOS : attendez-vous à moins de rodage sous Windows et Linux.**",
    quickAnswerTop: {
      fr: {
        question: "Rollfilm exige-t-il un compte cloud ?",
        answer: "Non. Le projet indique qu’il n’y a ni compte ni service cloud ; le modèle de recherche se télécharge une fois au premier lancement et la synchro Immich est facultative.",
        bullets: [
          "La version Mac est réservée à Apple silicon.",
          "Les installateurs ne sont pas signés : macOS et Windows alertent au premier lancement.",
          "La synchro Immich propage aussi les suppressions.",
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
        label: "Avant d’installer Rollfilm",
        anchor: "before-you-install",
      },
      {
        label: "Qu’est-ce que Rollfilm ?",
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
            text: "Rollfilm est à la fois photothèque, outil de tri et éditeur RAW.",
          },
          {
            type: "plain-terms",
            text: "Vous désignez une carte ou un dossier, choisissez les bonnes images, les retrouvez en les décrivant et les retouchez sans toucher aux originaux.",
          },
        ],
        items: [
          "Dernière version : v0.2.6 du 17 novembre 2026, donc aucun avertissement d’inactivité.",
          "La recherche par description utilise un modèle CLIP qui tourne en local après un téléchargement unique.",
          "La retouche comprend masques, correction d’objectif, réduction du bruit et 132 rendus argentiques.",
          "Une synchro facultative réplique la photothèque sur votre serveur Immich.",
        ],
        callouts: [
          {
            type: "note",
            text: "Les sources sont le site et le dépôt de l’auteur. PromptQuorum n’a pas exécuté Rollfilm et n’évalue ni la qualité d’image ni la précision.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Rollfilm",
        content: "**Lisez les notes sur les plateformes et les règles Immich avant d’y confier une vraie photothèque.**",
        items: [
          "Ce que le bouton de téléchargement ne dit pas : selon le [README](https://github.com/pasqualkreher/Rollfilm#readme), l’interface n’est vraiment éprouvée que sous macOS, Windows et Linux étant moins utilisés.",
          "Limite connue : un seul utilisateur, ni interface web ni application mobile, et Apple silicon obligatoire sur Mac.",
          "Prudence : la synchro Immich transmet les suppressions ; choisissez le mode avec soin et gardez une sauvegarde.",
          "Alternatives : [digiKam](/fr/power-local-llm/digikam-review), gestionnaire de bureau bien établi, ou [Immich](/fr/power-local-llm/immich-review), serveur avec applications mobiles.",
          "Ce que cette page ajoute : la réserve sur les plateformes, les alertes au lancement et la synchro au même endroit.",
        ],
        note: "Lu le 25 décembre 2026.",
      },
      overview: {
        id: "what-is",
        title: "Qu’est-ce que Rollfilm ?",
        content: [
          "**Rollfilm est le projet d’une seule personne, le développeur Pasqual Kreher, qui couvre le trajet de la carte mémoire à l’image finie.** Les importations passent par une table lumineuse, selon le projet les originaux ne sont pas modifiés, et retouches, notes et mots-clés sont stockés dans une base à côté des fichiers.",
          "Selon le [dépôt](https://github.com/pasqualkreher/Rollfilm), les notes, mots-clés et légendes de Lightroom, Bridge, darktable ou digiKam sont lus à l’import, et des fichiers XMP facultatifs les réexportent.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Où le télécharger",
        content: ["**Téléchargez l’installateur de votre système depuis les versions GitHub.**"],
        columns: ["Option", "Comment l’obtenir"],
        rows: [
          {
            Option: "macOS",
            "Comment l’obtenir": "[.dmg pour Apple silicon](https://github.com/pasqualkreher/Rollfilm/releases/latest)",
          },
          {
            Option: "Windows",
            "Comment l’obtenir": "Setup .exe ; SmartScreen : Informations",
          },
          {
            Option: "Linux",
            "Comment l’obtenir": "AppImage : rendez-le exécutable et lancez-le",
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[rollfilm.org](https://rollfilm.org/)",
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) (en allemand)",
          },
          {
            Option: "Code et versions",
            "Comment l’obtenir": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)",
          },
        ],
        note: "L’application est gratuite, les dons facultatifs. Sur Mac, autorisez-la dans Réglages Système, Confidentialité et sécurité, ou retirez l’attribut de quarantaine avec la commande du README. Ne le faites que pour un fichier téléchargé depuis la page officielle des versions. Le site affichait encore la version 0.2.4 alors que GitHub avait la 0.2.6.",
      },
      features: {
        id: "key-features",
        title: "Fonctions en bref",
        content: ["**En bref, d’après le README et le site :**"],
        items: [
          "**Recherche par description** avec un modèle CLIP local, plus images similaires, carte et frise.",
          "**Éditeur non destructif** avec masques pour ciel, eau, végétation, personnes, bâtiments ou sol.",
          "**Prise en charge RAW** des formats courants, avec 20 simulations Fujifilm et 112 pellicules.",
          "**Canevas** pour pages de livre photo, affiches et planches-contacts avec export PDF.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**L’auteur affirme qu’il n’y a ni compte, ni service cloud, ni télémétrie, ni analyse d’audience.** L’application se connecte pour récupérer le modèle de recherche, se mettre à jour et joindre votre serveur Immich s’il est configuré.",
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations de l’auteur. PromptQuorum n’a pas analysé le trafic réseau.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "À qui il ne convient pas",
        items: [
          "**Possesseurs de Mac Intel :** seule une version Apple silicon existe.",
          "**Équipes ou familles partageant une photothèque :** ni comptes utilisateur ni mode serveur.",
          "**Ceux qui exigent un logiciel signé avec support commercial :** les installateurs ne sont pas signés.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: ["Application", "Plateformes", "Licence", "Différence clé"],
        rows: [
          {
            Application: "[digiKam](/fr/power-local-llm/digikam-review)",
            Plateformes: "Windows, macOS, Linux",
            Licence: "GPL-2.0-or-later",
            "Différence clé": "Gestionnaire de bureau bien établi avec reconnaissance faciale locale et mots-clés auto",
          },
          {
            Application: "[Immich](/fr/power-local-llm/immich-review)",
            Plateformes: "Docker server, iOS, Android, web",
            Licence: "AGPL-3.0",
            "Différence clé": "Serveur auto-hébergé avec applications mobiles, recherche intelligente et visages",
          },
        ],
        note: "Aucun n’a été testé face à Rollfilm. Immich est aussi une destination de synchro, pas seulement une alternative.",
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Rollfilm fonctionne-t-il hors ligne ?",
            a: "Selon le README, oui, une fois le modèle de recherche téléchargé au premier lancement.",
          },
          {
            q: "Modifie-t-il mes photos originales ?",
            a: "Le projet dit que non ; retouches et mots-clés restent dans sa propre base.",
          },
          {
            q: "Faut-il utiliser Immich ?",
            a: "Non. La synchro est facultative et l’application fonctionne seule.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Rollfilm convient aux photographes sur Apple silicon qui veulent tri, recherche descriptive et retouche RAW dans une application gratuite. Sous Windows ou Linux, essayez d’abord sur une copie, vu la remarque de l’auteur. Qualité d’image et précision non testées ici.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Rollfilm](https://rollfilm.org/) — fonctions et mentions légales, consulté le 25 décembre 2026.",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — plateformes, installation, Immich et limites.",
          "[Licence MIT](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE) dans le dépôt.",
          "[Version v0.2.6](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — datée du 17 novembre 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[digiKam](/fr/power-local-llm/digikam-review) — Gestionnaire de bureau bien établi avec reconnaissance faciale locale et mots-clés auto",
          "[Immich](/fr/power-local-llm/immich-review) — Serveur auto-hébergé avec applications mobiles, recherche intelligente et visages",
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
    theme: "Image & Video Generation",
    title: "Rollfilmレビュー：WindowsとLinux版は利用が少なめと開発者",
    seoTitle: "Rollfilm：WindowsとLinux版は利用が少なめと開発者",
    intro: "Rollfilmは、自分のパソコンに置いた写真ライブラリの取り込み、選別、検索、編集、レイアウトを行う無料のデスクトップアプリです。MITライセンスで、一人の開発者が作り、macOS、Windows、Linuxで動きます。本記事は[公式サイト](https://rollfilm.org/)とGitHubリポジトリを2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールもテストもしていません。",
    metaDescription: "Rollfilm：説明文で写真を探せるローカル検索つきの無料写真管理・RAW現像アプリ。開発者によるとWindowsとLinuxはmacOSより使用が少なめです。",
    twitterDescription: "Rollfilm：自分のPCで写真を選別・検索・編集。Immich同期は任意。導入前の注意点を整理します。",
    audience: "アカウントや定額課金なしで、手元の写真ライブラリを選別・検索・編集したい人向け。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Rollfilm レビュー",
    targetKeywords: ["Rollfilm レビュー", "Rollfilm アプリ", "ローカル 写真管理", "写真 説明文 検索 オフライン", "無料 RAW現像", "Immich 同期"],
    current_models_mentioned: ["CLIP", "SegFormer"],
    current_hardware_mentioned: ["Apple Silicon", "x86-64 PC"],
    leadAnswerBlock: "**Rollfilmは写真の選別、説明文での検索、RAW編集を一つのアプリにまとめ、ライブラリは自分のPCに置きます。** **開発者はUIを主にmacOSで使っていると述べているため、WindowsとLinuxでは実使用での磨き込みが少ないと考えてください。**",
    quickAnswerTop: {
      ja: {
        question: "Rollfilmにクラウドのアカウントは必要ですか？",
        answer: "不要です。アカウントもクラウドサービスもないとされ、検索モデルは初回起動時に一度だけ取得します。Immich同期は任意です。",
        bullets: [
          "macOS版はAppleシリコン専用です。",
          "インストーラーはコード署名がなく、初回起動でmacOSとWindowsが警告します。",
          "Immich同期は削除もサーバーに反映します。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "クイック回答",
        anchor: "quick-answer",
      },
      {
        label: "Rollfilmをインストールする前に",
        anchor: "before-you-install",
      },
      {
        label: "Rollfilmとは",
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
            text: "Rollfilmは写真ライブラリ、選別ツール、RAWエディターを兼ねたアプリです。",
          },
          {
            type: "plain-terms",
            text: "メモリーカードやフォルダを指定して良い写真を選び、言葉で探し、元データを変えずに編集します。",
          },
        ],
        items: [
          "最新版は2026年11月17日のv0.2.6で、更新停止の警告はありません。",
          "説明文検索はCLIPモデルを使い、一度のダウンロード後はローカルで動きます。",
          "編集はマスク、レンズ補正、ノイズ低減、132種のフィルムルックに対応します。",
          "任意の同期で自分のImmichサーバーにライブラリを複製できます。",
        ],
        callouts: [
          {
            type: "note",
            text: "情報源は開発者のサイトとリポジトリです。PromptQuorumは実行しておらず、画質や検索精度は評価していません。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Rollfilmをインストールする前に",
        content: "**大事なライブラリを入れる前に、対応OSの注意とImmichの仕様を読んでください。**",
        items: [
          "ダウンロードボタンには出ない点：[README](https://github.com/pasqualkreher/Rollfilm#readme)は、UIを実際に使っているのは主にmacOSで、WindowsとLinuxは少ないと述べています。",
          "既知の制限：利用者は一人で、Web画面もスマホアプリもありません。MacはAppleシリコンが必要です。",
          "注意：Immich同期は削除を反映するため、モードを選んでバックアップを取ってください。",
          "代替：定番のデスクトップ管理なら[digiKam](/ja/power-local-llm/digikam-review)、スマホアプリつきのサーバーなら[Immich](/ja/power-local-llm/immich-review)。",
          "本記事の付加価値：対応OSの注意、起動時の警告、同期の挙動を一か所にまとめています。",
        ],
        note: "2026年12月25日に確認。",
      },
      overview: {
        id: "what-is",
        title: "Rollfilmとは",
        content: [
          "**Rollfilmは開発者Pasqual Kreher氏の個人プロジェクトで、メモリーカードから仕上げまでを扱います。** 取り込みはライトテーブルで確認し、開発元によれば元の写真は変更せず、編集内容や評価、タグはファイルと並ぶデータベースに保存します。",
          "[リポジトリ](https://github.com/pasqualkreher/Rollfilm)によると、Lightroom、Bridge、darktable、digiKamの評価やキーワード、キャプションを取り込み時に読み、任意のXMPで書き戻せます。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: ["**GitHubリリースからOSに合ったインストーラーを取得します。**"],
        columns: ["項目", "入手先"],
        rows: [
          {
            "項目": "macOS",
            "入手先": "[Appleシリコン用.dmg](https://github.com/pasqualkreher/Rollfilm/releases/latest)",
          },
          {
            "項目": "Windows",
            "入手先": "Setup .exe。SmartScreenは「詳細情報」から実行",
          },
          {
            "項目": "Linux",
            "入手先": "AppImageに実行権限を付けて起動",
          },
          {
            "項目": "公式サイト",
            "入手先": "[rollfilm.org](https://rollfilm.org/)",
          },
          {
            "項目": "プライバシーポリシー",
            "入手先": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) （ドイツ語）",
          },
          {
            "項目": "ソースとリリース",
            "入手先": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)",
          },
        ],
        note: "アプリは無料で寄付は任意です。Macでは「システム設定」の「プライバシーとセキュリティ」で許可するか、READMEのコマンドで隔離属性を外します。どちらも公式リリースページから入手した場合に限ってください。確認時、サイトは0.2.4、GitHubは0.2.6でした。",
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: ["**READMEとサイトによる概要：**"],
        items: [
          "**説明文検索**はローカルのCLIPモデルで行い、類似検索、地図、タイムラインもあります。",
          "**非破壊編集**では空、水、緑、人物、建物、地面をマスクで選べます。",
          "**RAW対応**は主要なカメラ形式で、富士フイルム風20種と112のフィルムを収録します。",
          "**キャンバス**でフォトブックやポスター、コンタクトシートを作りPDFに書き出せます。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**開発者はアカウント、クラウドサービス、テレメトリ、解析はないとしています。** 通信するのは検索モデルの取得、アプリの更新、設定した場合の自分のImmichサーバーです。",
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発者の説明です。PromptQuorumは通信内容を調べていません。",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "向いていない人",
        items: [
          "**Intel Macの利用者**：Appleシリコン版のみです。",
          "**ライブラリを共有するチームや家族**：ユーザーアカウントもサーバーモードもありません。",
          "**署名済みで商用サポートが必要な人**：インストーラーは未署名です。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: ["アプリ", "対応OS", "ライセンス", "主な違い"],
        rows: [
          {
            "アプリ": "[digiKam](/ja/power-local-llm/digikam-review)",
            "対応OS": "Windows, macOS, Linux",
            "ライセンス": "GPL-2.0-or-later",
            "主な違い": "ローカル顔認識と自動タグを備えた定番のデスクトップ管理ソフト",
          },
          {
            "アプリ": "[Immich](/ja/power-local-llm/immich-review)",
            "対応OS": "Docker server, iOS, Android, web",
            "ライセンス": "AGPL-3.0",
            "主な違い": "スマホアプリ、スマート検索、顔認識を備えた自己ホスト型サーバー",
          },
        ],
        note: "いずれもRollfilmと比較テストしていません。Immichは代替であると同時に同期先でもあります。",
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "オフラインで使えますか？",
            a: "READMEによると、初回に検索モデルを取得した後はオフラインで動きます。",
          },
          {
            q: "元の写真は変更されますか？",
            a: "開発元は変更しないとしています。編集やタグは独自のデータベースに保存されます。",
          },
          {
            q: "Immichは必須ですか？",
            a: "いいえ。同期は任意で、単体でも写真ライブラリとして使えます。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "評価",
        content: "Rollfilmは、Appleシリコン機で選別、説明文検索、RAW編集を無料の一つのアプリで行いたい人に向きます。WindowsやLinuxでは開発者の注記を踏まえ、まず写真のコピーで試してください。画質と検索精度は本記事では未検証です。",
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Rollfilm公式サイト](https://rollfilm.org/) — 機能と運営者情報（2026年12月25日確認）。",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — 対応OS、導入、Immich同期、制限。",
          "リポジトリの[MITライセンス](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE)。",
          "[リリースv0.2.6](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — 2026年11月17日付。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[digiKam](/ja/power-local-llm/digikam-review) — ローカル顔認識と自動タグを備えた定番のデスクトップ管理ソフト",
          "[Immich](/ja/power-local-llm/immich-review) — スマホアプリ、スマート検索、顔認識を備えた自己ホスト型サーバー",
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
    theme: "Image & Video Generation",
    title: "Análise do Rollfilm: Windows e Linux são menos usados, diz o autor",
    seoTitle: "Rollfilm: autor diz que Windows e Linux são menos usados",
    intro: "O Rollfilm é um app de desktop gratuito que importa, organiza, pesquisa, edita e diagrama uma biblioteca de fotos guardada no seu computador. Tem licença MIT, é feito por um único desenvolvedor e roda em macOS, Windows e Linux. Esta análise se baseia no [site oficial](https://rollfilm.org/) e no repositório do GitHub, consultados em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o app.",
    metaDescription: "Rollfilm: gerenciador de fotos e editor RAW grátis com busca local por descrição. Segundo o autor, Windows e Linux são menos usados que o macOS.",
    twitterDescription: "Rollfilm: selecione, pesquise e edite fotos no seu computador, com sincronização Immich opcional. O que saber antes.",
    audience: "Fotógrafos que querem selecionar, pesquisar e editar uma biblioteca local sem conta nem assinatura.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise do Rollfilm",
    targetKeywords: [
      "análise do Rollfilm",
      "app Rollfilm",
      "gerenciador de fotos local",
      "buscar fotos por descrição offline",
      "editor RAW grátis",
      "sincronizar com Immich",
    ],
    current_models_mentioned: ["CLIP", "SegFormer"],
    current_hardware_mentioned: ["Apple Silicon", "x86-64 PC"],
    leadAnswerBlock: "**O Rollfilm reúne seleção, busca por descrição e edição RAW em um app de desktop, com a biblioteca no seu computador.** **O autor diz que a interface é exercitada principalmente no macOS; no Windows e no Linux espere menos polimento de uso real.**",
    quickAnswerTop: {
      pt: {
        question: "O Rollfilm precisa de conta na nuvem?",
        answer: "Não. O projeto diz que não há conta nem serviço na nuvem; o modelo de busca é baixado uma vez na primeira abertura, e a sincronização com o Immich é opcional.",
        bullets: [
          "A versão para Mac é só para Apple silicon.",
          "Os instaladores não são assinados, então macOS e Windows alertam na primeira abertura.",
          "A sincronização com o Immich também repassa exclusões.",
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
        label: "Antes de instalar o Rollfilm",
        anchor: "before-you-install",
      },
      {
        label: "O que é o Rollfilm?",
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
            text: "O Rollfilm é biblioteca de fotos, ferramenta de seleção e editor RAW em um só app.",
          },
          {
            type: "plain-terms",
            text: "Você aponta um cartão ou pasta, escolhe as boas, encontra-as descrevendo e edita sem mexer nos originais.",
          },
        ],
        items: [
          "Última versão: v0.2.6, de 17 de novembro de 2026, então não há aviso de projeto parado.",
          "A busca por descrição usa um modelo CLIP que roda localmente após um único download.",
          "A edição inclui máscaras, correção de lente, redução de ruído e 132 visuais de filme.",
          "Uma sincronização opcional espelha a biblioteca no seu servidor Immich.",
        ],
        callouts: [
          {
            type: "note",
            text: "As fontes são o site e o repositório do autor. O PromptQuorum não executou o Rollfilm e não avalia qualidade de imagem nem precisão da busca.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Rollfilm",
        content: "**Leia as notas de plataforma e as regras do Immich antes de colocar uma biblioteca de verdade.**",
        items: [
          "O que o botão de download não diz: segundo o [README](https://github.com/pasqualkreher/Rollfilm#readme), a interface só é realmente exercitada no macOS; Windows e Linux têm menos uso.",
          "Limite conhecido: um usuário, sem interface web nem app móvel, e no Mac exige Apple silicon.",
          "Atenção: a sincronização com o Immich leva as exclusões junto; escolha o modo com cuidado e tenha backup.",
          "Alternativas: [digiKam](/pt/power-local-llm/digikam-review), gerenciador de desktop consolidado, ou [Immich](/pt/power-local-llm/immich-review), servidor com apps de celular.",
          "O que esta página acrescenta: o alerta de plataforma, os avisos na abertura e a sincronização em um só lugar.",
        ],
        note: "Lido em 25 de dezembro de 2026.",
      },
      overview: {
        id: "what-is",
        title: "O que é o Rollfilm?",
        content: [
          "**O Rollfilm é um projeto de uma pessoa só, o desenvolvedor Pasqual Kreher, que cobre o caminho do cartão até a foto pronta.** As importações passam por uma mesa de luz, segundo o projeto os originais não são alterados, e edições, notas e tags ficam em um banco de dados ao lado dos arquivos.",
          "Segundo o [repositório](https://github.com/pasqualkreher/Rollfilm), notas, palavras-chave e legendas do Lightroom, Bridge, darktable ou digiKam são lidas na importação, e arquivos XMP opcionais as devolvem.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Onde baixar",
        content: ["**Baixe o instalador do seu sistema nas releases do GitHub.**"],
        columns: ["Opção", "Como obter"],
        rows: [
          {
            "Opção": "macOS",
            "Como obter": "[.dmg para Apple silicon](https://github.com/pasqualkreher/Rollfilm/releases/latest)",
          },
          {
            "Opção": "Windows",
            "Como obter": "Setup .exe; SmartScreen: Mais informações",
          },
          {
            "Opção": "Linux",
            "Como obter": "AppImage: torne executável e abra",
          },
          {
            "Opção": "Site",
            "Como obter": "[rollfilm.org](https://rollfilm.org/)",
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) (em alemão)",
          },
          {
            "Opção": "Código e versões",
            "Como obter": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)",
          },
        ],
        note: "O app é gratuito, com doações opcionais. No Mac, libere em Ajustes do Sistema, Privacidade e Segurança, ou remova a marca de quarentena com o comando do README. Faça isso apenas com um download da página oficial de releases. O site ainda citava a 0.2.4 quando o GitHub já tinha a 0.2.6.",
      },
      features: {
        id: "key-features",
        title: "Recursos em resumo",
        content: ["**Em resumo, pelo README e pelo site:**"],
        items: [
          "**Busca por descrição** com modelo CLIP local, além de fotos similares, mapa e linha do tempo.",
          "**Editor não destrutivo** com máscaras para céu, água, vegetação, pessoas, prédios ou chão.",
          "**RAW** dos formatos comuns de câmera, com 20 simulações Fujifilm e 112 filmes.",
          "**Tela** para páginas de fotolivro, pôsteres e folhas de contato com exportação em PDF.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O autor afirma que não há conta, serviço na nuvem, telemetria nem análise de uso.** O app se conecta para baixar o modelo de busca, se atualizar e falar com o seu servidor Immich, se configurado.",
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do autor. O PromptQuorum não analisou o tráfego de rede.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Para quem não serve",
        items: [
          "**Donos de Mac com Intel:** só há versão para Apple silicon.",
          "**Equipes ou famílias com biblioteca compartilhada:** não há contas de usuário nem modo servidor.",
          "**Quem exige software assinado com suporte comercial:** os instaladores não são assinados.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: ["App", "Plataformas", "Licença", "Diferença principal"],
        rows: [
          {
            App: "[digiKam](/pt/power-local-llm/digikam-review)",
            Plataformas: "Windows, macOS, Linux",
            "Licença": "GPL-2.0-or-later",
            "Diferença principal": "Gerenciador de desktop consolidado com reconhecimento facial local e tags automáticas",
          },
          {
            App: "[Immich](/pt/power-local-llm/immich-review)",
            Plataformas: "Docker server, iOS, Android, web",
            "Licença": "AGPL-3.0",
            "Diferença principal": "Servidor auto-hospedado com apps de celular, busca inteligente e rostos",
          },
        ],
        note: "Nenhum foi testado contra o Rollfilm. O Immich também é destino de sincronização, não só alternativa.",
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Rollfilm funciona offline?",
            a: "Segundo o README, sim, depois que o modelo de busca é baixado na primeira abertura.",
          },
          {
            q: "Ele altera minhas fotos originais?",
            a: "O projeto diz que nunca; edições e tags ficam no banco de dados próprio.",
          },
          {
            q: "Preciso usar o Immich?",
            a: "Não. A sincronização é opcional e o app funciona sozinho.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Rollfilm serve a fotógrafos com Apple silicon que querem seleção, busca por descrição e edição RAW em um app grátis. No Windows ou no Linux, teste antes com uma cópia, dada a ressalva do autor. Qualidade de imagem e precisão não foram testadas aqui.",
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Rollfilm](https://rollfilm.org/) — recursos e expediente, consultado em 25 de dezembro de 2026.",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — plataformas, instalação, Immich e limites.",
          "[Licença MIT](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE) no repositório.",
          "[Release v0.2.6](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — de 17 de novembro de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[digiKam](/pt/power-local-llm/digikam-review) — Gerenciador de desktop consolidado com reconhecimento facial local e tags automáticas",
          "[Immich](/pt/power-local-llm/immich-review) — Servidor auto-hospedado com apps de celular, busca inteligente e rostos",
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
    theme: "Image & Video Generation",
    title: "مراجعة Rollfilm: المطوّر يقول إن Windows وLinux أقل استخداماً",
    seoTitle: "مراجعة Rollfilm: Windows وLinux أقل استخداماً وفق المطوّر",
    intro: "Rollfilm تطبيق سطح مكتب مجاني يستورد مكتبة صور محفوظة على حاسوبك ويفرزها ويبحث فيها ويحررها ويرتبها في صفحات. رخصته MIT، ويطوّره شخص واحد، ويعمل على macOS وWindows وLinux. تستند المراجعة إلى [الموقع الرسمي](https://rollfilm.org/) ومستودع GitHub، وقد فُحصا في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum التطبيق أو يختبره.",
    metaDescription: "Rollfilm: مدير صور ومحرر RAW مجاني مع بحث محلي بالوصف. يقول المطوّر إن Windows وLinux أقل استخداماً من macOS، مع القيود.",
    twitterDescription: "Rollfilm: افرز صورك وابحث فيها وحررها على حاسوبك مع مزامنة Immich اختيارية. ما ينبغي معرفته أولاً.",
    audience: "المصورون الذين يريدون فرز مكتبة محلية والبحث فيها وتحريرها بلا حساب ولا اشتراك.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Rollfilm",
    targetKeywords: [
      "مراجعة Rollfilm",
      "تطبيق Rollfilm",
      "مدير صور محلي",
      "البحث في الصور بالوصف دون اتصال",
      "محرر RAW مجاني",
      "مزامنة Immich",
    ],
    current_models_mentioned: ["CLIP", "SegFormer"],
    current_hardware_mentioned: ["Apple Silicon", "x86-64 PC"],
    leadAnswerBlock: "**يجمع Rollfilm فرز الصور والبحث بالوصف وتحرير RAW في تطبيق واحد، وتبقى المكتبة على حاسوبك.** **يقول المطوّر إن الواجهة تُستخدم أساساً على macOS، لذا توقّع صقلاً أقل على Windows وLinux.**",
    quickAnswerTop: {
      ar: {
        question: "هل يحتاج Rollfilm إلى حساب سحابي؟",
        answer: "لا. يقول المشروع إنه لا حساب ولا خدمة سحابية؛ يُنزَّل نموذج البحث مرة واحدة عند أول تشغيل، ومزامنة Immich اختيارية.",
        bullets: [
          "إصدار macOS مخصص لشرائح Apple فقط.",
          "المثبتات غير موقّعة برمجياً، لذا يحذّر macOS وWindows عند أول تشغيل.",
          "مزامنة Immich تنقل عمليات الحذف أيضاً إلى الخادم.",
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
        label: "قبل تثبيت Rollfilm",
        anchor: "before-you-install",
      },
      {
        label: "ما هو Rollfilm؟",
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
            text: "Rollfilm مكتبة صور وأداة فرز ومحرر RAW في تطبيق واحد.",
          },
          {
            type: "plain-terms",
            text: "تختار بطاقة ذاكرة أو مجلداً، وتنتقي الصور الجيدة، وتعثر عليها بوصفها، وتحررها دون المساس بالأصل.",
          },
        ],
        items: [
          "أحدث إصدار: v0.2.6 بتاريخ 17 نوفمبر 2026، لذا لا ينطبق تحذير توقف المشروع.",
          "البحث بالوصف يستخدم نموذج CLIP يعمل محلياً بعد تنزيل لمرة واحدة.",
          "يشمل التحرير الأقنعة وتصحيح العدسة وتقليل الضجيج و132 مظهراً سينمائياً.",
          "مزامنة اختيارية تنسخ المكتبة إلى خادم Immich الخاص بك.",
        ],
        callouts: [
          {
            type: "note",
            text: "المصادر هي موقع المطوّر ومستودعه. لم يشغّل PromptQuorum التطبيق، ولا يقيّم جودة الصورة أو دقة البحث.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Rollfilm",
        content: "**اقرأ ملاحظات المنصات وقواعد Immich قبل نقل مكتبة حقيقية.**",
        items: [
          "ما لا يقوله زر التنزيل: يذكر [ملف README](https://github.com/pasqualkreher/Rollfilm#readme) أن الواجهة تُختبر فعلياً على macOS، ويقل استخدام Windows وLinux.",
          "قيد معروف: مستخدم واحد، بلا واجهة ويب أو تطبيق هاتف، ويلزم على Mac شريحة Apple.",
          "تنبيه: مزامنة Immich تنقل الحذف، فاختر وضعها بعناية واحتفظ بنسخة احتياطية.",
          "البدائل: [digiKam](/ar/power-local-llm/digikam-review) مدير سطح مكتب راسخ، أو [Immich](/ar/power-local-llm/immich-review) خادم مع تطبيقات للهاتف.",
          "ما تضيفه هذه الصفحة: تنبيه المنصات وتحذيرات أول تشغيل وسلوك المزامنة في مكان واحد.",
        ],
        note: "قُرئ في 25 ديسمبر 2026.",
      },
      overview: {
        id: "what-is",
        title: "ما هو Rollfilm؟",
        content: [
          "**Rollfilm مشروع فردي للمطوّر Pasqual Kreher يغطي الطريق من بطاقة الذاكرة إلى الصورة النهائية.** تمر عمليات الاستيراد على طاولة ضوئية، ويقول المشروع إن الأصول لا تُعدَّل، وتُحفظ التعديلات والتقييمات والوسوم في قاعدة بيانات بجوار الملفات.",
          "وفق [المستودع](https://github.com/pasqualkreher/Rollfilm) تُقرأ عند الاستيراد تقييمات وكلمات مفتاحية وتعليقات من Lightroom وBridge وdarktable وdigiKam، وتعيدها ملفات XMP اختيارية.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: ["**نزّل مثبّت نظامك من إصدارات GitHub.**"],
        columns: ["الخيار", "طريقة الحصول"],
        rows: [
          {
            "الخيار": "macOS",
            "طريقة الحصول": "[‎.dmg لشرائح Apple](https://github.com/pasqualkreher/Rollfilm/releases/latest)",
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "مثبّت ‎.exe؛ في SmartScreen اختر المزيد",
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "اجعل AppImage قابلاً للتنفيذ وشغّله",
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[rollfilm.org](https://rollfilm.org/)",
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) (بالألمانية)",
          },
          {
            "الخيار": "الشيفرة والإصدارات",
            "طريقة الحصول": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)",
          },
        ],
        note: "التطبيق مجاني والتبرع اختياري. على Mac اسمح له من إعدادات النظام، الخصوصية والأمن، أو أزل سمة العزل بالأمر الوارد في README. لا تفعل أياً منهما إلا لملف نُزّل من صفحة الإصدارات الرسمية. كان الموقع يذكر الإصدار 0.2.4 بينما على GitHub ‏0.2.6.",
      },
      features: {
        id: "key-features",
        title: "الميزات باختصار",
        content: ["**نظرة سريعة وفق README والموقع:**"],
        items: [
          "**البحث بالوصف** بنموذج CLIP محلي، مع البحث عن المتشابه وخريطة وخط زمني.",
          "**محرر غير متلف** بأقنعة للسماء والماء والنبات والأشخاص والمباني والأرض.",
          "**دعم RAW** لصيغ الكاميرات الشائعة، مع 20 محاكاة Fujifilm و112 نوع فيلم.",
          "**لوحة** لصفحات كتب الصور والملصقات وأوراق التلامس مع تصدير PDF.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يقول المطوّر إنه لا حساب ولا خدمة سحابية ولا قياسات عن بُعد ولا تحليلات.** يتصل التطبيق لجلب نموذج البحث ولتحديث نفسه وللوصول إلى خادم Immich الخاص بك إن أعددته.",
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال المطوّر. لم يفحص PromptQuorum حركة الشبكة.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "لمن لا يناسبه",
        items: [
          "**أصحاب Mac بمعالج Intel:** لا يتوفر إلا إصدار شرائح Apple.",
          "**الفرق أو العائلات التي تتشارك مكتبة:** لا حسابات مستخدمين ولا وضع خادم.",
          "**من يشترط برنامجاً موقّعاً بدعم تجاري:** المثبتات غير موقّعة.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: ["التطبيق", "المنصات", "الترخيص", "الفرق الأساسي"],
        rows: [
          {
            "التطبيق": "[digiKam](/ar/power-local-llm/digikam-review)",
            "المنصات": "Windows, macOS, Linux",
            "الترخيص": "GPL-2.0-or-later",
            "الفرق الأساسي": "مدير سطح مكتب راسخ مع تعرف محلي على الوجوه ووسوم تلقائية",
          },
          {
            "التطبيق": "[Immich](/ar/power-local-llm/immich-review)",
            "المنصات": "Docker server, iOS, Android, web",
            "الترخيص": "AGPL-3.0",
            "الفرق الأساسي": "خادم ذاتي الاستضافة بتطبيقات هاتف وبحث ذكي وتعرف على الوجوه",
          },
        ],
        note: "لم يُختبر أيٌّ منهما مقابل Rollfilm. وImmich وجهة مزامنة أيضاً لا بديلاً فقط.",
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل Rollfilm دون اتصال؟",
            a: "وفق README نعم، بعد تنزيل نموذج البحث عند أول تشغيل.",
          },
          {
            q: "هل يغيّر صوري الأصلية؟",
            a: "يقول المشروع إنه لا يغيّرها أبداً؛ التعديلات والوسوم في قاعدة بياناته.",
          },
          {
            q: "هل يجب استخدام Immich؟",
            a: "لا. المزامنة اختيارية والتطبيق يعمل وحده.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Rollfilm المصورين على أجهزة بشرائح Apple الذين يريدون الفرز والبحث بالوصف وتحرير RAW في تطبيق مجاني. على Windows أو Linux جرّبه أولاً على نسخة من صورك نظراً لملاحظة المطوّر. لم تُختبر جودة الصورة ودقة البحث هنا.",
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Rollfilm](https://rollfilm.org/) — الميزات وبيانات الناشر، فُحص في 25 ديسمبر 2026.",
          "[ملف README](https://github.com/pasqualkreher/Rollfilm#readme) — المنصات والتثبيت ومزامنة Immich والقيود.",
          "[رخصة MIT](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE) في المستودع.",
          "[الإصدار v0.2.6](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — بتاريخ 17 نوفمبر 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[digiKam](/ar/power-local-llm/digikam-review) — مدير سطح مكتب راسخ مع تعرف محلي على الوجوه ووسوم تلقائية",
          "[Immich](/ar/power-local-llm/immich-review) — خادم ذاتي الاستضافة بتطبيقات هاتف وبحث ذكي وتعرف على الوجوه",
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
    theme: "Image & Video Generation",
    title: "Rollfilm 评测：开发者称 Windows 与 Linux 版使用较少",
    seoTitle: "Rollfilm：开发者称 Windows、Linux 版较少用",
    intro: "Rollfilm 是一款免费的桌面应用，用于导入、筛选、搜索、编辑和排版保存在自己电脑上的照片库。采用 MIT 许可证，由一名开发者制作，支持 macOS、Windows 和 Linux。本文依据[官方网站](https://rollfilm.org/)和 GitHub 仓库，于 2026年12月25日核对；PromptQuorum 未安装或测试过它。",
    metaDescription: "Rollfilm：免费照片管理与 RAW 编辑器，支持本地按描述搜索。开发者称界面主要在 macOS 上使用，Windows 与 Linux 版用得较少。本文整理限制与替代工具。",
    twitterDescription: "Rollfilm：在自己电脑上筛选、搜索、编辑照片，可选同步到 Immich。安装前须知。",
    audience: "想在不注册账号、不订阅的情况下，对本地照片库进行筛选、搜索和编辑的摄影者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Rollfilm 评测",
    targetKeywords: ["Rollfilm 评测", "Rollfilm 应用", "本地照片管理", "离线按描述搜索照片", "免费 RAW 编辑器", "Immich 同步"],
    current_models_mentioned: ["CLIP", "SegFormer"],
    current_hardware_mentioned: ["Apple Silicon", "x86-64 PC"],
    leadAnswerBlock: "**Rollfilm 把选片、按描述搜索和 RAW 编辑放在一个桌面应用里，照片库保存在你的电脑上。** **开发者称界面主要在 macOS 上使用，因此 Windows 和 Linux 版的实战打磨可能较少。**",
    quickAnswerTop: {
      zh: {
        question: "Rollfilm 需要云账号吗？",
        answer: "不需要。项目称没有账号和云服务；搜索模型在首次启动时下载一次，Immich 同步为可选项。",
        bullets: ["macOS 版仅支持 Apple 芯片。", "安装包没有代码签名，首次启动时 macOS 和 Windows 会提示。", "Immich 同步也会把删除操作传到服务器。"],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer",
      },
      {
        label: "安装 Rollfilm 之前",
        anchor: "before-you-install",
      },
      {
        label: "Rollfilm 是什么？",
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
            text: "Rollfilm 把照片库、选片工具和 RAW 编辑器合在一个应用里。",
          },
          {
            type: "plain-terms",
            text: "指定存储卡或文件夹，挑出好照片，用文字描述把它们找回来，并在不改动原片的情况下编辑。",
          },
        ],
        items: [
          "最新版本：2026年11月17日的 v0.2.6，因此不适用停更提醒。",
          "按描述搜索使用 CLIP 模型，下载一次后在本地运行。",
          "编辑功能包括蒙版、镜头校正、降噪和 132 种胶片风格。",
          "可选同步功能把照片库镜像到自建的 Immich 服务器。",
        ],
        callouts: [
          {
            type: "note",
            text: "资料来自开发者的网站和仓库。PromptQuorum 未运行过 Rollfilm，不评价画质和搜索准确度。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Rollfilm 之前",
        content: "**导入重要照片库之前，先看平台说明和 Immich 同步规则。**",
        items: [
          "下载按钮上没写的：[README](https://github.com/pasqualkreher/Rollfilm#readme) 称界面实际主要在 macOS 上使用，Windows 和 Linux 使用较少。",
          "已知限制：单用户，没有网页界面和手机应用；Mac 需要 Apple 芯片。",
          "注意：Immich 同步会传递删除操作，请谨慎选择同步模式并保留备份。",
          "替代选择：老牌桌面管理工具 [digiKam](/zh/power-local-llm/digikam-review)，或带手机应用的服务器 [Immich](/zh/power-local-llm/immich-review)。",
          "本页补充的内容：平台注意事项、首次启动警告和同步行为集中说明。",
        ],
        note: "于 2026年12月25日阅读。",
      },
      overview: {
        id: "what-is",
        title: "Rollfilm 是什么？",
        content: [
          "**Rollfilm 是开发者 Pasqual Kreher 的个人项目，覆盖从存储卡到成片的整个流程。** 导入的照片先在看片台上筛选，项目称原片不做改动，编辑、评分和标签保存在文件旁的数据库中。",
          "据[仓库](https://github.com/pasqualkreher/Rollfilm)说明，导入时会读取 Lightroom、Bridge、darktable 或 digiKam 写入的评分、关键词和说明，可选的 XMP 边车文件可再写出。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: ["**从 GitHub Releases 下载对应系统的安装包。**"],
        columns: ["项目", "获取方式"],
        rows: [
          {
            "项目": "macOS",
            "获取方式": "[Apple 芯片版 .dmg](https://github.com/pasqualkreher/Rollfilm/releases/latest)",
          },
          {
            "项目": "Windows",
            "获取方式": "Setup .exe；SmartScreen 选“更多信息”",
          },
          {
            "项目": "Linux",
            "获取方式": "给 AppImage 加执行权限后运行",
          },
          {
            "项目": "官网",
            "获取方式": "[rollfilm.org](https://rollfilm.org/)",
          },
          {
            "项目": "隐私政策",
            "获取方式": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) （德语）",
          },
          {
            "项目": "源码与版本",
            "获取方式": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)",
          },
        ],
        note: "应用免费，捐赠自愿。Mac 上可在“系统设置 - 隐私与安全性”中放行，或按 README 的命令去除隔离属性。仅对从官方发布页下载的文件这样做。核对时官网仍写 0.2.4，GitHub 已是 0.2.6。",
      },
      features: {
        id: "key-features",
        title: "功能一览",
        content: ["**依据 README 和官网的功能速览：**"],
        items: [
          "**按描述搜索**使用本地 CLIP 模型，另有相似照片、地图和时间线。",
          "**非破坏性编辑**，蒙版可选取天空、水面、植物、人物、建筑或地面。",
          "**支持 RAW** 常见相机格式，含 20 种富士胶片模拟和 112 种胶卷。",
          "**画布**用于相册页、海报和缩略样张，可导出 PDF。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: ["**开发者称没有账号、云服务、遥测和分析。** 应用联网用于下载搜索模型、自我更新，以及连接你自行配置的 Immich 服务器。"],
        callouts: [
          {
            type: "note",
            text: "以上是开发者的说法。PromptQuorum 未检查网络流量。",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "不适合哪些人",
        items: [
          "**Intel Mac 用户**：只提供 Apple 芯片版本。",
          "**需要共享照片库的团队或家庭**：没有用户账号和服务器模式。",
          "**要求签名软件和商业支持的人**：安装包未签名。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类与替代方案",
        columns: ["应用", "平台", "许可证", "主要区别"],
        rows: [
          {
            "应用": "[digiKam](/zh/power-local-llm/digikam-review)",
            "平台": "Windows, macOS, Linux",
            "许可证": "GPL-2.0-or-later",
            "主要区别": "老牌桌面照片管理工具，带本地人脸识别和自动标签",
          },
          {
            "应用": "[Immich](/zh/power-local-llm/immich-review)",
            "平台": "Docker server, iOS, Android, web",
            "许可证": "AGPL-3.0",
            "主要区别": "自托管服务器，带手机应用、智能搜索和人脸识别",
          },
        ],
        note: "二者均未与 Rollfilm 做对比测试。Immich 同时也是同步目标，而不只是替代品。",
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Rollfilm 能离线使用吗？",
            a: "据 README，首次启动下载搜索模型后即可离线。",
          },
          {
            q: "会改动我的原片吗？",
            a: "项目称从不改动；编辑和标签保存在它自己的数据库里。",
          },
          {
            q: "必须使用 Immich 吗？",
            a: "不必。同步是可选的，应用单独使用也可以。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Rollfilm 适合用 Apple 芯片电脑、想在一款免费应用里完成选片、描述搜索和 RAW 编辑的摄影者。鉴于开发者自己的说明，Windows 或 Linux 用户请先用照片副本试用。本文未测试画质和搜索准确度。",
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Rollfilm 官网](https://rollfilm.org/) — 功能与运营者信息，2026年12月25日核对。",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — 平台、安装、Immich 同步与限制。",
          "仓库中的 [MIT 许可证](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE)。",
          "[v0.2.6 版本](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — 发布于 2026年11月17日。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[digiKam](/zh/power-local-llm/digikam-review) — 老牌桌面照片管理工具，带本地人脸识别和自动标签",
          "[Immich](/zh/power-local-llm/immich-review) — 自托管服务器，带手机应用、智能搜索和人脸识别",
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
    theme: "Image & Video Generation",
    title: "Rollfilm 리뷰: 개발자 말로는 Windows·Linux 사용이 적음",
    seoTitle: "Rollfilm: 개발자 말로는 Windows·Linux 사용이 적음",
    intro: "Rollfilm은 내 컴퓨터에 보관한 사진 보관함을 가져오고, 고르고, 검색하고, 편집하고, 배치하는 무료 데스크톱 앱입니다. MIT 라이선스이며 개발자 한 명이 만들고 macOS, Windows, Linux에서 실행됩니다. 이 글은 [공식 사이트](https://rollfilm.org/)와 GitHub 저장소를 2026년 12월 25일에 확인해 작성했습니다. PromptQuorum은 설치하거나 시험하지 않았습니다.",
    metaDescription: "Rollfilm: 설명으로 사진을 찾는 로컬 검색을 갖춘 무료 사진 관리·RAW 편집기. 개발자에 따르면 Windows와 Linux는 macOS보다 사용이 적습니다.",
    twitterDescription: "Rollfilm: 내 컴퓨터에서 사진을 고르고 검색하고 편집. Immich 동기화는 선택. 설치 전 알아둘 점.",
    audience: "계정이나 구독 없이 로컬 사진 보관함을 고르고 검색하고 편집하려는 사진가.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Rollfilm 리뷰",
    targetKeywords: ["Rollfilm 리뷰", "Rollfilm 앱", "로컬 사진 관리", "설명으로 사진 검색 오프라인", "무료 RAW 편집기", "Immich 동기화"],
    current_models_mentioned: ["CLIP", "SegFormer"],
    current_hardware_mentioned: ["Apple Silicon", "x86-64 PC"],
    leadAnswerBlock: "**Rollfilm은 사진 고르기, 설명 검색, RAW 편집을 한 앱에 담고 보관함은 내 컴퓨터에 둡니다.** **개발자는 인터페이스를 주로 macOS에서 사용한다고 밝히므로 Windows와 Linux는 실사용 다듬기가 덜할 수 있습니다.**",
    quickAnswerTop: {
      ko: {
        question: "Rollfilm은 클라우드 계정이 필요한가요?",
        answer: "아니요. 프로젝트는 계정과 클라우드 서비스가 없다고 밝힙니다. 검색 모델은 첫 실행 때 한 번 내려받으며 Immich 동기화는 선택 사항입니다.",
        bullets: [
          "macOS 버전은 Apple 실리콘 전용입니다.",
          "설치 파일에 코드 서명이 없어 첫 실행 때 macOS와 Windows가 경고합니다.",
          "Immich 동기화는 삭제도 서버에 반영합니다.",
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
        label: "Rollfilm 설치 전 확인",
        anchor: "before-you-install",
      },
      {
        label: "Rollfilm란?",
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
            text: "Rollfilm은 사진 보관함, 셀렉 도구, RAW 편집기를 합친 앱입니다.",
          },
          {
            type: "plain-terms",
            text: "메모리 카드나 폴더를 지정해 좋은 사진을 고르고, 말로 설명해 다시 찾고, 원본을 바꾸지 않고 편집합니다.",
          },
        ],
        items: [
          "최신 릴리스는 2026년 11월 17일의 v0.2.6이므로 방치 경고는 해당되지 않습니다.",
          "설명 검색은 CLIP 모델을 사용하며 한 번 내려받으면 로컬에서 작동합니다.",
          "편집에는 마스크, 렌즈 보정, 노이즈 감소, 132가지 필름 룩이 있습니다.",
          "선택형 동기화로 내 Immich 서버에 보관함을 복제합니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "출처는 개발자의 사이트와 저장소입니다. PromptQuorum은 실행하지 않았으므로 화질과 검색 정확도는 평가하지 않습니다.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Rollfilm 설치 전 확인",
        content: "**실제 보관함을 옮기기 전에 플랫폼 주의사항과 Immich 규칙을 읽으세요.**",
        items: [
          "다운로드 버튼에 없는 내용: [README](https://github.com/pasqualkreher/Rollfilm#readme)는 인터페이스가 실제로는 주로 macOS에서 쓰이고 Windows와 Linux는 덜 쓰인다고 밝힙니다.",
          "알려진 한계: 1인용이며 웹 화면과 휴대폰 앱이 없고, Mac은 Apple 실리콘이 필요합니다.",
          "주의: Immich 동기화는 삭제를 전달하므로 모드를 신중히 고르고 백업해 두세요.",
          "대안: 오래 쓰인 데스크톱 관리 도구 [digiKam](/ko/power-local-llm/digikam-review), 휴대폰 앱이 있는 서버 [Immich](/ko/power-local-llm/immich-review).",
          "이 페이지가 더하는 것: 플랫폼 주의, 첫 실행 경고, 동기화 동작을 한곳에 모았습니다.",
        ],
        note: "2026년 12월 25일에 읽음.",
      },
      overview: {
        id: "what-is",
        title: "Rollfilm란?",
        content: [
          "**Rollfilm은 개발자 Pasqual Kreher의 1인 프로젝트로 메모리 카드부터 완성 사진까지를 다룹니다.** 가져온 사진은 라이트 테이블에서 검토하고, 프로젝트에 따르면 원본은 수정하지 않으며, 편집·평점·태그는 파일 옆 데이터베이스에 저장합니다.",
          "[저장소](https://github.com/pasqualkreher/Rollfilm)에 따르면 Lightroom, Bridge, darktable, digiKam이 기록한 평점, 키워드, 설명을 가져올 때 읽고 선택형 XMP로 다시 내보냅니다.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "다운로드",
        content: ["**GitHub 릴리스에서 내 시스템용 설치 파일을 받습니다.**"],
        columns: ["항목", "받는 방법"],
        rows: [
          {
            "항목": "macOS",
            "받는 방법": "[Apple 실리콘용 .dmg](https://github.com/pasqualkreher/Rollfilm/releases/latest)",
          },
          {
            "항목": "Windows",
            "받는 방법": "Setup .exe; SmartScreen에서 추가 정보 선택",
          },
          {
            "항목": "Linux",
            "받는 방법": "AppImage에 실행 권한을 주고 실행",
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[rollfilm.org](https://rollfilm.org/)",
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[rollfilm.org/datenschutz](https://rollfilm.org/datenschutz.html) (독일어)",
          },
          {
            "항목": "소스와 릴리스",
            "받는 방법": "[GitHub](https://github.com/pasqualkreher/Rollfilm/releases)",
          },
        ],
        note: "앱은 무료이며 후원은 선택입니다. Mac에서는 시스템 설정의 개인정보 보호 및 보안에서 허용하거나 README의 명령으로 격리 속성을 제거합니다. 두 방법 모두 공식 릴리스 페이지에서 받은 파일에만 사용하세요. 확인 당시 사이트는 0.2.4, GitHub는 0.2.6이었습니다.",
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: ["**README와 사이트 기준 요약:**"],
        items: [
          "**설명 검색**은 로컬 CLIP 모델로 하며 비슷한 사진, 지도, 타임라인도 있습니다.",
          "**비파괴 편집기**는 하늘, 물, 초목, 사람, 건물, 지면을 고르는 마스크를 제공합니다.",
          "**RAW 지원**: 일반적인 카메라 형식, 후지필름 시뮬레이션 20종과 필름 112종.",
          "**캔버스**로 포토북 페이지, 포스터, 밀착 인화를 만들고 PDF로 내보냅니다.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**개발자는 계정, 클라우드 서비스, 원격 측정, 분석이 없다고 밝힙니다.** 앱은 검색 모델 다운로드, 자체 업데이트, 설정한 경우 내 Immich 서버 접속에 네트워크를 씁니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발자의 설명입니다. PromptQuorum은 네트워크 통신을 검사하지 않았습니다.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "맞지 않는 경우",
        items: [
          "**Intel Mac 사용자**: Apple 실리콘 버전만 있습니다.",
          "**보관함을 함께 쓰는 팀이나 가족**: 사용자 계정과 서버 모드가 없습니다.",
          "**서명된 상용 지원 소프트웨어가 필요한 사람**: 설치 파일은 서명되지 않았습니다.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: ["앱", "플랫폼", "라이선스", "핵심 차이"],
        rows: [
          {
            "앱": "[digiKam](/ko/power-local-llm/digikam-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "GPL-2.0-or-later",
            "핵심 차이": "로컬 얼굴 인식과 자동 태그를 갖춘 오래 쓰인 데스크톱 관리 도구",
          },
          {
            "앱": "[Immich](/ko/power-local-llm/immich-review)",
            "플랫폼": "Docker server, iOS, Android, web",
            "라이선스": "AGPL-3.0",
            "핵심 차이": "휴대폰 앱, 스마트 검색, 얼굴 인식을 갖춘 자체 호스팅 서버",
          },
        ],
        note: "둘 다 Rollfilm과 비교 시험하지 않았습니다. Immich는 대안일 뿐 아니라 동기화 대상이기도 합니다.",
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Rollfilm은 오프라인으로 되나요?",
            a: "README에 따르면 첫 실행 때 검색 모델을 받은 뒤에는 됩니다.",
          },
          {
            q: "원본 사진을 바꾸나요?",
            a: "프로젝트는 바꾸지 않는다고 밝힙니다. 편집과 태그는 자체 데이터베이스에 저장됩니다.",
          },
          {
            q: "Immich를 꼭 써야 하나요?",
            a: "아니요. 동기화는 선택이며 앱 단독으로도 작동합니다.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Rollfilm은 Apple 실리콘 Mac에서 고르기, 설명 검색, RAW 편집을 무료 앱 하나로 하려는 사진가에게 맞습니다. Windows나 Linux에서는 개발자의 설명을 고려해 사본으로 먼저 써 보세요. 화질과 검색 정확도는 시험하지 않았습니다.",
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Rollfilm 웹사이트](https://rollfilm.org/) — 기능과 운영자 정보, 2026년 12월 25일 확인.",
          "[README](https://github.com/pasqualkreher/Rollfilm#readme) — 플랫폼, 설치, Immich 동기화, 한계.",
          "저장소의 [MIT 라이선스](https://github.com/pasqualkreher/Rollfilm/blob/main/LICENSE).",
          "[v0.2.6 릴리스](https://github.com/pasqualkreher/Rollfilm/releases/tag/v0.2.6) — 2026년 11월 17일.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[digiKam](/ko/power-local-llm/digikam-review) — 로컬 얼굴 인식과 자동 태그를 갖춘 오래 쓰인 데스크톱 관리 도구",
          "[Immich](/ko/power-local-llm/immich-review) — 휴대폰 앱, 스마트 검색, 얼굴 인식을 갖춘 자체 호스팅 서버",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.",
        ],
      },
    },
  },
}
