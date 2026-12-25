// Tomoru Review: live bilingual subtitles for computer audio (GPL-3.0)
// Slug: tomoru-review
// Sources (all read 2026-12-25, no hands-on testing): tomoru.acane.dev (home, help/install, help/offline),
// github.com/ACAne0320/Tomoru (README, docs/privacy.md, TRADEMARKS.md, release v0.3.2, commits, issues).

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
    originalSource: "https://tomoru.acane.dev/",
    nugget: {
      angle: "translation uses a free cloud service until you switch to a local model",
      fact: "The on-device models help page says translation uses the free Index-Translate cloud by default and that staying offline requires switching to a downloadable model.",
      sourceUrl: "https://tomoru.acane.dev/en/help/offline/",
      readDate: "2026-12-25",
    },
    title: "Tomoru Translates in the Cloud Until You Switch Engines",
    seoTitle: "Tomoru: Translation Uses the Cloud Until You Switch",
    intro: "Tomoru is a free, open-source desktop app that listens to what your computer plays and shows live bilingual subtitles in a floating window. It runs on macOS, Windows and Linux under GPL-3.0. This review is based on the [official site](https://tomoru.acane.dev/en/), its help pages and the GitHub repository, checked on 25 December 2026; PromptQuorum has not installed or tested it.",
    metaDescription: "Tomoru review: free live subtitles for computer audio. Translation starts in a free cloud service until you pick a local model. Requirements and limits.",
    twitterDescription: "Tomoru review: live bilingual subtitles for streams and calls. What stays on your computer, what goes to the cloud by default and what it needs.",
    audience: "Viewers of foreign streams, gamers and meeting participants who want live subtitles and care where the audio and text go.",
    readTime: "6 min read",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Tomoru review",
    targetKeywords: [
      "Tomoru review",
      "Tomoru app",
      "live subtitles computer audio",
      "real time translation app local",
      "offline live captions",
      "Tomoru privacy",
    ],
    current_models_mentioned: ["SenseVoice", "Qwen3-ASR", "Cohere Transcribe", "Index-Translate", "Hy-MT3"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA GPU", "CPU"],
    leadAnswerBlock: "**Tomoru captures system audio and shows live subtitles with translation, and both steps can run on your own computer.** **Out of the box, translation goes to a free cloud service, so switch engines first if the text must stay local.**",
    quickAnswerTop: {
      en: {
        question: "Does Tomoru work offline?",
        answer: "Yes, once you choose on-device engines for recognition and translation and the models have downloaded. Translation is cloud-based by default.",
        bullets: [
          "According to the maker, it records system sound only, not your microphone.",
          "macOS 26 or later needs Apple silicon; Windows 10/11 and Linux are also supported.",
          "The installers are not yet notarised by Apple or signed for Windows.",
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
        label: "Before You Install Tomoru",
        anchor: "before-you-install",
      },
      {
        label: "What Is Tomoru?",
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
            text: "Tomoru puts translated subtitles over anything your computer is playing.",
          },
          {
            type: "plain-terms",
            text: "You play a stream or join a call, and a small window shows what is said and what it means in your language.",
          },
        ],
        items: [
          "Latest release: v0.3.2 on 25 December 2026, so no stale-project warning applies.",
          "Recognition options: Apple Speech on macOS, or downloadable SenseVoice, Qwen3-ASR and Cohere Transcribe models.",
          "Translation options: the default cloud service, local Index-Translate or Hy-MT3 models, or your own API.",
          "Also translates text on screen and can label speakers, both covered in the privacy document.",
        ],
        callouts: [
          {
            type: "note",
            text: "Sources are the maker's site and repository. PromptQuorum has not run Tomoru, so subtitle accuracy and delay are not assessed.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Tomoru",
        content: "**Choose your engines deliberately before you rely on Tomoru for anything private.**",
        items: [
          "Not said on the download button: the [on-device models page](https://tomoru.acane.dev/en/help/offline/) states that translation uses the free Index-Translate cloud by default.",
          "Known limit: per the [install page](https://tomoru.acane.dev/en/help/install/), Intel Macs are unsupported and Linux cannot capture a single app.",
          "Be careful: the installer is unsigned or not notarised, so macOS and Windows warn on first launch.",
          "Alternatives: [Buzz](/power-local-llm/buzz-captions-review) for offline transcription of files, or [TranscriptionSuite](/power-local-llm/transcriptionsuite-review) for transcription with speaker diarisation.",
          "What this page adds: the default engine for each step and the memory each local model needs.",
        ],
        note: "Read on 25 December 2026.",
      },
      overview: {
        id: "what-is",
        title: "What Is Tomoru?",
        content: [
          "**Tomoru is a subtitle overlay for watching, built by the developer ACAne and published on GitHub.** It can listen to all system sound or, on macOS and Windows, to one application, and the window can be locked so clicks pass through.",
          "The [repository](https://github.com/ACAne0320/Tomoru) is GPL-3.0-or-later; the project name, icons and mascot are reserved trademarks. A glossary feature keeps names consistent across a show or game.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Download an installer from the site or GitHub, or use the one-line install script.**",
        ],
        columns: ["Option", "How to get it"],
        rows: [
          {
            Option: "macOS",
            "How to get it": "[Download](https://tomoru.acane.dev/en/) .dmg, macOS 26+ on Apple silicon",
          },
          {
            Option: "Windows",
            "How to get it": ".exe installer, Windows 10/11, x64 or arm64",
          },
          {
            Option: "Linux",
            "How to get it": "Script install; .deb does not self-update",
          },
          {
            Option: "Website",
            "How to get it": "[tomoru.acane.dev](https://tomoru.acane.dev/en/)",
          },
          {
            Option: "Source and releases",
            "How to get it": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)",
          },
        ],
        note: "The app is free. A cloud recognition service or your own chat API is billed by whoever runs it.",
      },
      features: {
        id: "key-features",
        title: "Features at a Glance",
        content: ["**Local model sizes and memory, per the help page:**"],
        items: [
          "**SenseVoice Small** (228 MB) recognises speech on the CPU.",
          "**Qwen3-ASR and Cohere Transcribe** need a GPU, from 1 to 4 GB depending on the model.",
          "**Index-Translate 2B** (1.6 GB) wants 8 GB of Mac memory or 4 GB of video memory; the 9B model 16 GB or 8 GB.",
          "**Extras** include draft translation before a sentence ends and a meeting panel that keeps every line.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**According to the [privacy document](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md), local engines keep audio and text on your computer, while cloud engines send data only to the service you select.** Subtitle history is off by default, and the site says there is no telemetry beyond update checks and model downloads.",
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker's statements. PromptQuorum has not inspected the source code or network traffic.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Who Should Look Elsewhere",
        items: [
          "**Intel Mac owners:** not supported.",
          "**Anyone who needs a finished subtitle file:** Tomoru is for live viewing, and the maker points to a separate tool for producing videos.",
          "**Older Macs or Macs on macOS 15 or earlier:** macOS 26 is the minimum.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: ["App", "Platforms", "License", "Key difference"],
        rows: [
          {
            App: "[Buzz](/power-local-llm/buzz-captions-review)",
            Platforms: "Windows, macOS, Linux",
            License: "MIT",
            "Key difference": "Transcribes and translates files offline with Whisper",
          },
          {
            App: "[WhisperStream](/power-local-llm/whisperstream-review)",
            Platforms: "Windows, macOS",
            License: "GPL-3.0",
            "Key difference": "Dictation and meeting notes with on-device recognition",
          },
          {
            App: "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review)",
            Platforms: "Windows, macOS, Linux",
            License: "GPL-3.0",
            "Key difference": "Live transcription, diarisation and an audio notebook",
          },
        ],
        note: "These do related jobs rather than the same floating overlay, and none was tested against Tomoru.",
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Which languages does it cover?",
            a: "The site lists 31 languages for translation. Each recognition model has its own set, from 5 languages for SenseVoice to 30 for Qwen3-ASR.",
          },
          {
            q: "Does cloud recognition cost money?",
            a: "The help page says cloud recognition uses your own API key, so the provider sets the price. Default cloud translation is described as free.",
          },
          {
            q: "Are there known bugs?",
            a: "An open user report from 24 December 2026 says starting just after a pause can cancel the last sentence's translation.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Tomoru is a fit for people who want live subtitles over streams, games or calls on a recent machine. Treat it as cloud-connected until you have selected local engines, and expect a first-launch warning. Accuracy and latency are untested here.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Tomoru website](https://tomoru.acane.dev/en/) — features and requirements, checked 25 December 2026.",
          "[On-device models](https://tomoru.acane.dev/en/help/offline/) and [install guide](https://tomoru.acane.dev/en/help/install/).",
          "[Privacy document](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) in the repository.",
          "[Release v0.3.2](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.2) — dated 25 December 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Buzz](/power-local-llm/buzz-captions-review) — Transcribes and translates files offline with Whisper",
          "[WhisperStream](/power-local-llm/whisperstream-review) — Dictation and meeting notes with on-device recognition",
          "[TranscriptionSuite](/power-local-llm/transcriptionsuite-review) — Live transcription, diarisation and an audio notebook",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      headline: "Tomoru Translates in the Cloud Until You Switch Engines",
      description: "Tomoru review: free live subtitles for computer audio. Translation starts in a free cloud service until you pick a local model. Requirements and limits.",
      url: "https://www.promptquorum.com/power-local-llm/tomoru-review",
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
        audienceType: "People who watch or join foreign-language audio on a computer",
      },
      about: [
        {
          "@type": "Thing",
          name: "Tomoru",
        },
        {
          "@type": "Thing",
          name: "Live subtitles",
        },
        {
          "@type": "Thing",
          name: "Speech recognition",
        },
        {
          "@type": "Thing",
          name: "Translation",
        },
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/tomoru-review",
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
          name: "Tomoru Review",
          item: "https://www.promptquorum.com/power-local-llm/tomoru-review",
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
    title: "Tomoru übersetzt in der Cloud, bis Sie die Engine wechseln",
    seoTitle: "Tomoru: Übersetzung läuft anfangs über die Cloud",
    intro: "Tomoru ist eine kostenlose Open-Source-App für den Desktop, die mithört, was der Computer abspielt, und live zweisprachige Untertitel in einem schwebenden Fenster zeigt. Sie läuft unter macOS, Windows und Linux (GPL-3.0). Grundlage sind die [offizielle Website](https://tomoru.acane.dev/en/), deren Hilfeseiten und das GitHub-Repository, geprüft am 25. Dezember 2026; PromptQuorum hat die App nicht installiert oder getestet.",
    metaDescription: "Tomoru: kostenlose Live-Untertitel für Computerton. Übersetzt wird zunächst über einen Cloud-Dienst, bis Sie ein lokales Modell wählen. Anforderungen.",
    twitterDescription: "Tomoru: zweisprachige Live-Untertitel für Streams und Anrufe. Was auf dem Rechner bleibt, was standardmäßig in die Cloud geht.",
    audience: "Zuschauer fremdsprachiger Streams, Spieler und Meeting-Teilnehmer, die Live-Untertitel wollen und wissen möchten, wohin Ton und Text gehen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Tomoru Test",
    targetKeywords: [
      "Tomoru Test",
      "Tomoru App",
      "Live-Untertitel Computerton",
      "lokale Echtzeit-Übersetzung",
      "Offline-Untertitel live",
      "Tomoru Datenschutz",
    ],
    current_models_mentioned: ["SenseVoice", "Qwen3-ASR", "Cohere Transcribe", "Index-Translate", "Hy-MT3"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA GPU", "CPU"],
    leadAnswerBlock: "**Tomoru erfasst den Systemton und zeigt Live-Untertitel mit Übersetzung, beide Schritte können auf dem eigenen Computer laufen.** **Ab Werk geht die Übersetzung jedoch an einen kostenlosen Cloud-Dienst; wechseln Sie zuerst die Engine, wenn der Text lokal bleiben muss.**",
    quickAnswerTop: {
      de: {
        question: "Funktioniert Tomoru offline?",
        answer: "Ja, sobald Sie für Erkennung und Übersetzung Engines auf dem Gerät wählen und die Modelle geladen sind. Die Übersetzung nutzt standardmäßig die Cloud.",
        bullets: [
          "Laut Hersteller wird nur der Systemton aufgenommen, nicht das Mikrofon.",
          "Auf dem Mac ab macOS 26 mit Apple Silicon; außerdem Windows 10/11 und Linux.",
          "Die Installer sind noch nicht von Apple notarisiert bzw. für Windows signiert.",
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
        label: "Bevor Sie Tomoru installieren",
        anchor: "before-you-install",
      },
      {
        label: "Was ist Tomoru?",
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
            text: "Tomoru legt übersetzte Untertitel über alles, was Ihr Computer abspielt.",
          },
          {
            type: "plain-terms",
            text: "Sie starten einen Stream oder Anruf, und ein kleines Fenster zeigt das Gesagte und seine Bedeutung in Ihrer Sprache.",
          },
        ],
        items: [
          "Neueste Version: v0.3.2 vom 25. Dezember 2026, daher keine Warnung wegen Inaktivität.",
          "Erkennung: Apple Speech unter macOS oder ladbare Modelle SenseVoice, Qwen3-ASR und Cohere Transcribe.",
          "Übersetzung: Cloud-Standard, lokale Modelle Index-Translate oder Hy-MT3, oder eigene API.",
          "Übersetzt auch Text am Bildschirm und kann Sprecher unterscheiden; beides steht im Datenschutzdokument.",
        ],
        callouts: [
          {
            type: "note",
            text: "Quellen sind Website und Repository des Herstellers. PromptQuorum hat Tomoru nicht ausgeführt; Genauigkeit und Verzögerung sind nicht bewertet.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Tomoru installieren",
        content: "**Wählen Sie die Engines bewusst, bevor Sie Tomoru für Vertrauliches nutzen.**",
        items: [
          "Nicht auf dem Download-Knopf: Die [Seite zu lokalen Modellen](https://tomoru.acane.dev/en/help/offline/) sagt, dass die Übersetzung standardmäßig die kostenlose Index-Translate-Cloud nutzt.",
          "Bekannte Grenze: Laut [Installationsseite](https://tomoru.acane.dev/en/help/install/) werden Intel-Macs nicht unterstützt, und unter Linux lässt sich keine einzelne App abgreifen.",
          "Vorsicht: Der Installer ist nicht signiert bzw. notarisiert, daher warnen macOS und Windows beim ersten Start.",
          "Alternativen: [Buzz](/de/power-local-llm/buzz-captions-review) zum Offline-Transkribieren von Dateien oder [TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review) mit Sprechertrennung.",
          "Was diese Seite ergänzt: die Standard-Engine je Schritt und den Speicherbedarf der lokalen Modelle.",
        ],
        note: "Gelesen am 25. Dezember 2026.",
      },
      overview: {
        id: "what-is",
        title: "Was ist Tomoru?",
        content: [
          "**Tomoru ist ein Untertitel-Overlay zum Zuschauen, entwickelt von ACAne und auf GitHub veröffentlicht.** Es hört den gesamten Systemton ab oder unter macOS und Windows eine einzelne Anwendung; das Fenster lässt sich so sperren, dass Klicks hindurchgehen.",
          "Das [Repository](https://github.com/ACAne0320/Tomoru) steht unter GPL-3.0-or-later; Name, Symbole und Maskottchen sind als Marken vorbehalten. Ein Glossar hält Namen in einer Serie oder einem Spiel einheitlich.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Laden Sie einen Installer von der Website oder GitHub, oder nutzen Sie das Ein-Zeilen-Skript.**",
        ],
        columns: ["Option", "So bekommen Sie es"],
        rows: [
          {
            Option: "macOS",
            "So bekommen Sie es": "[Download](https://tomoru.acane.dev/en/) .dmg, ab macOS 26, Apple Silicon",
          },
          {
            Option: "Windows",
            "So bekommen Sie es": ".exe-Installer, Windows 10/11, x64 oder arm64",
          },
          {
            Option: "Linux",
            "So bekommen Sie es": "Installation per Skript; .deb ohne Auto-Update",
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[tomoru.acane.dev](https://tomoru.acane.dev/en/)",
          },
          {
            Option: "Quellcode und Releases",
            "So bekommen Sie es": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)",
          },
        ],
        note: "Die App ist kostenlos. Ein Cloud-Erkennungsdienst oder eine eigene Chat-API wird vom jeweiligen Anbieter abgerechnet.",
      },
      features: {
        id: "key-features",
        title: "Funktionen im Überblick",
        content: ["**Größe und Speicherbedarf lokaler Modelle laut Hilfeseite:**"],
        items: [
          "**SenseVoice Small** (228 MB) erkennt Sprache auf der CPU.",
          "**Qwen3-ASR und Cohere Transcribe** brauchen eine GPU, je nach Modell 1 bis 4 GB.",
          "**Index-Translate 2B** (1,6 GB) benötigt 8 GB Mac-Speicher oder 4 GB Grafikspeicher, das 9B-Modell 16 GB bzw. 8 GB.",
          "**Extras** sind eine Vorab-Übersetzung vor Satzende und ein Meeting-Panel, das jede Zeile behält.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut [Datenschutzdokument](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) bleiben Ton und Text bei lokalen Engines auf dem Computer, Cloud-Engines senden nur an den gewählten Dienst.** Der Untertitelverlauf ist standardmäßig aus, und laut Website gibt es außer Update-Prüfungen und Modell-Downloads keine Telemetrie.",
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Herstellers. PromptQuorum hat weder Quellcode noch Netzwerkverkehr geprüft.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Für wen es nicht passt",
        items: [
          "**Besitzer von Intel-Macs:** nicht unterstützt.",
          "**Wer eine fertige Untertiteldatei braucht:** Tomoru ist fürs Live-Zuschauen; für Videos verweist der Entwickler auf ein anderes Tool.",
          "**Macs mit macOS 15 oder älter:** Mindestens macOS 26 ist nötig.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Konkurrenten und Alternativen",
        columns: ["App", "Plattformen", "Lizenz", "Hauptunterschied"],
        rows: [
          {
            App: "[Buzz](/de/power-local-llm/buzz-captions-review)",
            Plattformen: "Windows, macOS, Linux",
            Lizenz: "MIT",
            Hauptunterschied: "Transkribiert und übersetzt Dateien offline mit Whisper",
          },
          {
            App: "[WhisperStream](/de/power-local-llm/whisperstream-review)",
            Plattformen: "Windows, macOS",
            Lizenz: "GPL-3.0",
            Hauptunterschied: "Diktat und Meeting-Notizen mit Erkennung auf dem Gerät",
          },
          {
            App: "[TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review)",
            Plattformen: "Windows, macOS, Linux",
            Lizenz: "GPL-3.0",
            Hauptunterschied: "Live-Transkription, Sprechertrennung und Audio-Notizbuch",
          },
        ],
        note: "Diese Apps erledigen verwandte Aufgaben, nicht dasselbe schwebende Overlay; keine wurde gegen Tomoru getestet.",
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Welche Sprachen werden abgedeckt?",
            a: "Die Website nennt 31 Sprachen für die Übersetzung. Jedes Erkennungsmodell hat eigene Sprachen, von 5 bei SenseVoice bis 30 bei Qwen3-ASR.",
          },
          {
            q: "Kostet die Cloud-Erkennung Geld?",
            a: "Laut Hilfeseite nutzt sie Ihren eigenen API-Schlüssel, den Preis bestimmt also der Anbieter. Die Standard-Übersetzung in der Cloud wird als kostenlos beschrieben.",
          },
          {
            q: "Gibt es bekannte Fehler?",
            a: "Eine offene Nutzermeldung vom 24. Dezember 2026 beschreibt, dass ein Start direkt nach einer Pause die Übersetzung des letzten Satzes abbrechen kann.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Tomoru passt zu Menschen, die auf einem aktuellen Rechner Live-Untertitel für Streams, Spiele oder Anrufe wollen. Behandeln Sie die App als cloudverbunden, bis lokale Engines gewählt sind, und rechnen Sie mit einer Startwarnung. Genauigkeit und Verzögerung sind hier ungeprüft.",
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Tomoru-Website](https://tomoru.acane.dev/en/) — Funktionen und Anforderungen, geprüft am 25. Dezember 2026.",
          "[Lokale Modelle](https://tomoru.acane.dev/en/help/offline/) und [Installationsanleitung](https://tomoru.acane.dev/en/help/install/).",
          "[Datenschutzdokument](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) im Repository.",
          "[Release v0.3.2](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.2) — vom 25. Dezember 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Buzz](/de/power-local-llm/buzz-captions-review) — Transkribiert und übersetzt Dateien offline mit Whisper",
          "[WhisperStream](/de/power-local-llm/whisperstream-review) — Diktat und Meeting-Notizen mit Erkennung auf dem Gerät",
          "[TranscriptionSuite](/de/power-local-llm/transcriptionsuite-review) — Live-Transkription, Sprechertrennung und Audio-Notizbuch",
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
    title: "Tomoru traduce en la nube hasta que cambias de motor",
    seoTitle: "Tomoru: la traducción usa la nube hasta que la cambias",
    intro: "Tomoru es una aplicación de escritorio gratuita y de código abierto que escucha lo que reproduce tu ordenador y muestra subtítulos bilingües en directo en una ventana flotante. Funciona en macOS, Windows y Linux con licencia GPL-3.0. Esta reseña se basa en el [sitio oficial](https://tomoru.acane.dev/en/), sus páginas de ayuda y el repositorio de GitHub, revisados el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.",
    metaDescription: "Tomoru: subtítulos en directo gratis para el audio del PC. La traducción va primero a un servicio en la nube hasta que eliges un modelo local. Requisitos.",
    twitterDescription: "Tomoru: subtítulos bilingües en directo para streams y llamadas. Qué se queda en tu equipo y qué va a la nube por defecto.",
    audience: "Quien ve streams en otros idiomas, juega o asiste a reuniones y quiere subtítulos en directo sabiendo adónde van el audio y el texto.",
    readTime: "6 min de lectura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "reseña de Tomoru",
    targetKeywords: [
      "reseña de Tomoru",
      "app Tomoru",
      "subtítulos en directo audio del PC",
      "traducción en tiempo real local",
      "subtítulos sin conexión",
      "privacidad de Tomoru",
    ],
    current_models_mentioned: ["SenseVoice", "Qwen3-ASR", "Cohere Transcribe", "Index-Translate", "Hy-MT3"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA GPU", "CPU"],
    leadAnswerBlock: "**Tomoru captura el audio del sistema y muestra subtítulos traducidos en directo, y ambos pasos pueden ejecutarse en tu ordenador.** **De fábrica, la traducción va a un servicio gratuito en la nube, así que cambia de motor primero si el texto no debe salir.**",
    quickAnswerTop: {
      es: {
        question: "¿Tomoru funciona sin conexión?",
        answer: "Sí, cuando eliges motores en el dispositivo para reconocimiento y traducción y se han descargado los modelos. La traducción usa la nube por defecto.",
        bullets: [
          "Según el autor, solo capta el sonido del sistema, no el micrófono.",
          "En Mac requiere macOS 26 o posterior y Apple silicon; también hay Windows 10/11 y Linux.",
          "Los instaladores aún no están notarizados por Apple ni firmados para Windows.",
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
        label: "Antes de instalar Tomoru",
        anchor: "before-you-install",
      },
      {
        label: "¿Qué es Tomoru?",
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
            text: "Tomoru pone subtítulos traducidos sobre cualquier cosa que reproduzca tu ordenador.",
          },
          {
            type: "plain-terms",
            text: "Abres un stream o una llamada y una pequeña ventana muestra lo que se dice y lo que significa en tu idioma.",
          },
        ],
        items: [
          "Última versión: v0.3.2 del 25 de diciembre de 2026, así que no hay aviso de proyecto abandonado.",
          "Reconocimiento: Apple Speech en macOS o modelos descargables SenseVoice, Qwen3-ASR y Cohere Transcribe.",
          "Traducción: la nube por defecto, modelos locales Index-Translate o Hy-MT3, o tu propia API.",
          "También traduce texto en pantalla y puede distinguir hablantes; ambos se describen en el documento de privacidad.",
        ],
        callouts: [
          {
            type: "note",
            text: "Las fuentes son el sitio y el repositorio del autor. PromptQuorum no ha ejecutado Tomoru, así que no valora precisión ni retardo.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Tomoru",
        content: "**Elige los motores a conciencia antes de usar Tomoru con algo privado.**",
        items: [
          "Lo que no dice el botón de descarga: la [página de modelos locales](https://tomoru.acane.dev/en/help/offline/) indica que la traducción usa por defecto la nube gratuita de Index-Translate.",
          "Límite conocido: según la [página de instalación](https://tomoru.acane.dev/en/help/install/), los Mac con Intel no son compatibles y en Linux no se puede capturar una sola app.",
          "Precaución: el instalador no está firmado ni notarizado, por lo que macOS y Windows avisan en el primer arranque.",
          "Alternativas: [Buzz](/es/power-local-llm/buzz-captions-review) para transcribir archivos sin conexión o [TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review) con separación de hablantes.",
          "Lo que añade esta página: el motor predeterminado de cada paso y la memoria que pide cada modelo local.",
        ],
        note: "Leído el 25 de diciembre de 2026.",
      },
      overview: {
        id: "what-is",
        title: "¿Qué es Tomoru?",
        content: [
          "**Tomoru es una capa de subtítulos pensada para ver contenido, creada por ACAne y publicada en GitHub.** Puede escuchar todo el sonido del sistema o, en macOS y Windows, una sola aplicación, y la ventana se puede bloquear para que los clics la atraviesen.",
          "El [repositorio](https://github.com/ACAne0320/Tomoru) tiene licencia GPL-3.0-or-later; el nombre, los iconos y la mascota son marcas reservadas. Un glosario mantiene los nombres coherentes en una serie o juego.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Descarga un instalador desde el sitio o GitHub, o usa el script de una línea.**",
        ],
        columns: ["Opción", "Cómo obtenerlo"],
        rows: [
          {
            "Opción": "macOS",
            "Cómo obtenerlo": "[Descarga](https://tomoru.acane.dev/en/) .dmg, macOS 26+ con Apple silicon",
          },
          {
            "Opción": "Windows",
            "Cómo obtenerlo": "Instalador .exe, Windows 10/11, x64 o arm64",
          },
          {
            "Opción": "Linux",
            "Cómo obtenerlo": "Instalación por script; el .deb no se actualiza solo",
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[tomoru.acane.dev](https://tomoru.acane.dev/en/)",
          },
          {
            "Opción": "Código y versiones",
            "Cómo obtenerlo": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)",
          },
        ],
        note: "La app es gratuita. Un servicio de reconocimiento en la nube o tu propia API de chat los factura su proveedor.",
      },
      features: {
        id: "key-features",
        title: "Funciones de un vistazo",
        content: ["**Tamaño y memoria de los modelos locales, según la ayuda:**"],
        items: [
          "**SenseVoice Small** (228 MB) reconoce voz en la CPU.",
          "**Qwen3-ASR y Cohere Transcribe** necesitan GPU, de 1 a 4 GB según el modelo.",
          "**Index-Translate 2B** (1.6 GB) pide 8 GB de memoria en Mac o 4 GB de vídeo; el modelo 9B, 16 GB u 8 GB.",
          "**Extras:** traducción provisional antes de acabar la frase y un panel de reunión que guarda cada línea.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Según el [documento de privacidad](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md), con motores locales el audio y el texto se quedan en tu equipo, y los motores en la nube envían datos solo al servicio elegido.** El historial está desactivado por defecto y el sitio dice que no hay telemetría salvo la comprobación de actualizaciones y la descarga de modelos.",
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del autor. PromptQuorum no ha revisado el código ni el tráfico de red.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Para quién no es",
        items: [
          "**Dueños de Mac con Intel:** no es compatible.",
          "**Quien necesite un archivo de subtítulos final:** Tomoru es para ver en directo; el autor remite a otra herramienta para crear vídeos.",
          "**Mac con macOS 15 o anterior:** el mínimo es macOS 26.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: ["App", "Plataformas", "Licencia", "Diferencia clave"],
        rows: [
          {
            App: "[Buzz](/es/power-local-llm/buzz-captions-review)",
            Plataformas: "Windows, macOS, Linux",
            Licencia: "MIT",
            "Diferencia clave": "Transcribe y traduce archivos sin conexión con Whisper",
          },
          {
            App: "[WhisperStream](/es/power-local-llm/whisperstream-review)",
            Plataformas: "Windows, macOS",
            Licencia: "GPL-3.0",
            "Diferencia clave": "Dictado y notas de reunión con reconocimiento local",
          },
          {
            App: "[TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review)",
            Plataformas: "Windows, macOS, Linux",
            Licencia: "GPL-3.0",
            "Diferencia clave": "Transcripción en directo, separación de hablantes y cuaderno de audio",
          },
        ],
        note: "Hacen tareas afines, no la misma capa flotante, y ninguna se probó frente a Tomoru.",
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Qué idiomas cubre?",
            a: "El sitio indica 31 idiomas de traducción. Cada modelo de reconocimiento tiene los suyos, desde 5 en SenseVoice hasta 30 en Qwen3-ASR.",
          },
          {
            q: "¿Cuesta dinero el reconocimiento en la nube?",
            a: "La ayuda dice que usa tu propia clave de API, así que el precio lo fija el proveedor. La traducción en la nube por defecto se describe como gratuita.",
          },
          {
            q: "¿Hay errores conocidos?",
            a: "Un informe abierto de un usuario, del 24 de diciembre de 2026, dice que empezar justo tras una pausa puede cancelar la traducción de la última frase.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Tomoru encaja con quien quiera subtítulos en directo sobre streams, juegos o llamadas en un equipo reciente. Considéralo conectado a la nube hasta elegir motores locales y espera un aviso en el primer arranque. La precisión y la latencia no se han probado aquí.",
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio de Tomoru](https://tomoru.acane.dev/en/) — funciones y requisitos, revisado el 25 de diciembre de 2026.",
          "[Modelos locales](https://tomoru.acane.dev/en/help/offline/) y [guía de instalación](https://tomoru.acane.dev/en/help/install/).",
          "[Documento de privacidad](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) en el repositorio.",
          "[Versión v0.3.2](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.2) — del 25 de diciembre de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Buzz](/es/power-local-llm/buzz-captions-review) — Transcribe y traduce archivos sin conexión con Whisper",
          "[WhisperStream](/es/power-local-llm/whisperstream-review) — Dictado y notas de reunión con reconocimiento local",
          "[TranscriptionSuite](/es/power-local-llm/transcriptionsuite-review) — Transcripción en directo, separación de hablantes y cuaderno de audio",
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
    title: "Tomoru traduit dans le cloud tant que vous ne changez rien",
    seoTitle: "Tomoru : la traduction passe d’abord par le cloud",
    intro: "Tomoru est une application de bureau gratuite et open source qui écoute ce que joue votre ordinateur et affiche en direct des sous-titres bilingues dans une fenêtre flottante. Elle fonctionne sous macOS, Windows et Linux sous licence GPL-3.0. Cet article repose sur le [site officiel](https://tomoru.acane.dev/en/), ses pages d’aide et le dépôt GitHub, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.",
    metaDescription: "Tomoru : sous-titres en direct gratuits pour le son du PC. La traduction passe d’abord par un service cloud tant qu’aucun modèle local n’est choisi.",
    twitterDescription: "Tomoru : sous-titres bilingues en direct pour streams et appels. Ce qui reste sur votre machine et ce qui part par défaut.",
    audience: "Spectateurs de streams étrangers, joueurs et participants à des réunions qui veulent des sous-titres en direct et savoir où vont le son et le texte.",
    readTime: "6 min de lecture",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "test Tomoru",
    targetKeywords: [
      "test Tomoru",
      "application Tomoru",
      "sous-titres en direct son du PC",
      "traduction en temps réel locale",
      "sous-titres hors ligne",
      "confidentialité Tomoru",
    ],
    current_models_mentioned: ["SenseVoice", "Qwen3-ASR", "Cohere Transcribe", "Index-Translate", "Hy-MT3"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA GPU", "CPU"],
    leadAnswerBlock: "**Tomoru capte le son du système et affiche des sous-titres traduits en direct, les deux étapes pouvant tourner sur votre ordinateur.** **Par défaut, la traduction passe par un service cloud gratuit : changez d’abord de moteur si le texte doit rester chez vous.**",
    quickAnswerTop: {
      fr: {
        question: "Tomoru fonctionne-t-il hors ligne ?",
        answer: "Oui, dès que vous choisissez des moteurs embarqués pour la reconnaissance et la traduction et que les modèles sont téléchargés. La traduction utilise le cloud par défaut.",
        bullets: [
          "Selon l’auteur, seul le son du système est capté, pas le micro.",
          "Sur Mac, macOS 26 ou plus et Apple silicon ; Windows 10/11 et Linux sont aussi pris en charge.",
          "Les installateurs ne sont pas encore notarisés par Apple ni signés pour Windows.",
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
        label: "Avant d’installer Tomoru",
        anchor: "before-you-install",
      },
      {
        label: "Qu’est-ce que Tomoru ?",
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
            text: "Tomoru superpose des sous-titres traduits à tout ce que joue votre ordinateur.",
          },
          {
            type: "plain-terms",
            text: "Vous lancez un stream ou un appel, et une petite fenêtre montre ce qui est dit et ce que cela signifie dans votre langue.",
          },
        ],
        items: [
          "Dernière version : v0.3.2 du 25 décembre 2026, donc aucun avertissement d’inactivité.",
          "Reconnaissance : Apple Speech sous macOS ou modèles SenseVoice, Qwen3-ASR et Cohere Transcribe à télécharger.",
          "Traduction : le cloud par défaut, les modèles locaux Index-Translate ou Hy-MT3, ou votre API.",
          "Traduit aussi le texte à l’écran et peut distinguer les intervenants, deux points décrits dans le document de confidentialité.",
        ],
        callouts: [
          {
            type: "note",
            text: "Les sources sont le site et le dépôt de l’auteur. PromptQuorum n’a pas exécuté Tomoru et n’évalue ni la précision ni le délai.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Tomoru",
        content: "**Choisissez les moteurs en connaissance de cause avant de confier à Tomoru quoi que ce soit de privé.**",
        items: [
          "Ce que le bouton de téléchargement ne dit pas : la [page des modèles locaux](https://tomoru.acane.dev/en/help/offline/) indique que la traduction utilise par défaut le cloud gratuit d’Index-Translate.",
          "Limite connue : d’après la [page d’installation](https://tomoru.acane.dev/en/help/install/), les Mac Intel ne sont pas pris en charge et Linux ne peut pas capter une seule application.",
          "Prudence : l’installateur n’est ni signé ni notarisé, macOS et Windows affichent donc une alerte au premier lancement.",
          "Alternatives : [Buzz](/fr/power-local-llm/buzz-captions-review) pour transcrire des fichiers hors ligne ou [TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review) avec séparation des intervenants.",
          "Ce que cette page ajoute : le moteur par défaut de chaque étape et la mémoire requise par les modèles locaux.",
        ],
        note: "Lu le 25 décembre 2026.",
      },
      overview: {
        id: "what-is",
        title: "Qu’est-ce que Tomoru ?",
        content: [
          "**Tomoru est une surcouche de sous-titres pour le visionnage, développée par ACAne et publiée sur GitHub.** Elle écoute tout le son du système ou, sous macOS et Windows, une seule application, et la fenêtre peut être verrouillée pour laisser passer les clics.",
          "Le [dépôt](https://github.com/ACAne0320/Tomoru) est sous GPL-3.0-or-later ; le nom, les icônes et la mascotte sont des marques réservées. Un glossaire garde les noms cohérents d’une série ou d’un jeu.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Où le télécharger",
        content: [
          "**Téléchargez un installateur sur le site ou GitHub, ou utilisez le script d’une ligne.**",
        ],
        columns: ["Option", "Comment l’obtenir"],
        rows: [
          {
            Option: "macOS",
            "Comment l’obtenir": "[Téléchargement](https://tomoru.acane.dev/en/) .dmg, macOS 26+ Apple silicon",
          },
          {
            Option: "Windows",
            "Comment l’obtenir": "Installateur .exe, Windows 10/11, x64 ou arm64",
          },
          {
            Option: "Linux",
            "Comment l’obtenir": "Installation par script ; le .deb ne s’actualise pas",
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[tomoru.acane.dev](https://tomoru.acane.dev/en/)",
          },
          {
            Option: "Code et versions",
            "Comment l’obtenir": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)",
          },
        ],
        note: "L’application est gratuite. Un service de reconnaissance cloud ou votre propre API de chat est facturé par son fournisseur.",
      },
      features: {
        id: "key-features",
        title: "Fonctions en bref",
        content: ["**Taille et mémoire des modèles locaux, selon l’aide :**"],
        items: [
          "**SenseVoice Small** (228 Mo) reconnaît la parole sur le processeur.",
          "**Qwen3-ASR et Cohere Transcribe** exigent un GPU, de 1 à 4 Go selon le modèle.",
          "**Index-Translate 2B** (1.6 Go) demande 8 Go de mémoire sur Mac ou 4 Go de mémoire vidéo ; le 9B, 16 Go ou 8 Go.",
          "**En plus :** une traduction provisoire avant la fin de la phrase et un panneau de réunion qui conserve chaque ligne.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Selon le [document de confidentialité](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md), les moteurs locaux gardent son et texte sur votre ordinateur, et les moteurs cloud n’envoient les données qu’au service choisi.** L’historique est désactivé par défaut et le site dit ne faire aucune télémétrie hors vérification des mises à jour et téléchargement de modèles.",
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations de l’auteur. PromptQuorum n’a examiné ni le code ni le trafic réseau.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "À qui il ne convient pas",
        items: [
          "**Possesseurs de Mac Intel :** non pris en charge.",
          "**Ceux qui veulent un fichier de sous-titres final :** Tomoru sert au direct ; l’auteur renvoie vers un autre outil pour la vidéo.",
          "**Mac sous macOS 15 ou antérieur :** macOS 26 est le minimum.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: ["Application", "Plateformes", "Licence", "Différence clé"],
        rows: [
          {
            Application: "[Buzz](/fr/power-local-llm/buzz-captions-review)",
            Plateformes: "Windows, macOS, Linux",
            Licence: "MIT",
            "Différence clé": "Transcrit et traduit des fichiers hors ligne avec Whisper",
          },
          {
            Application: "[WhisperStream](/fr/power-local-llm/whisperstream-review)",
            Plateformes: "Windows, macOS",
            Licence: "GPL-3.0",
            "Différence clé": "Dictée et notes de réunion avec reconnaissance embarquée",
          },
          {
            Application: "[TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review)",
            Plateformes: "Windows, macOS, Linux",
            Licence: "GPL-3.0",
            "Différence clé": "Transcription en direct, diarisation et carnet audio",
          },
        ],
        note: "Ces outils font des tâches voisines, pas la même surcouche flottante, et aucun n’a été testé face à Tomoru.",
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Quelles langues sont couvertes ?",
            a: "Le site annonce 31 langues de traduction. Chaque modèle de reconnaissance a les siennes, de 5 pour SenseVoice à 30 pour Qwen3-ASR.",
          },
          {
            q: "La reconnaissance cloud est-elle payante ?",
            a: "L’aide indique qu’elle utilise votre propre clé API : le fournisseur fixe donc le prix. La traduction cloud par défaut est décrite comme gratuite.",
          },
          {
            q: "Y a-t-il des bugs connus ?",
            a: "Un signalement ouvert d’un utilisateur, daté du 24 décembre 2026, indique qu’un démarrage juste après une pause peut annuler la traduction de la dernière phrase.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Tomoru convient à qui veut des sous-titres en direct sur des streams, jeux ou appels avec une machine récente. Considérez-le relié au cloud tant que vous n’avez pas choisi de moteurs locaux, et attendez-vous à une alerte au premier lancement. Précision et latence n’ont pas été testées ici.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de Tomoru](https://tomoru.acane.dev/en/) — fonctions et prérequis, consulté le 25 décembre 2026.",
          "[Modèles locaux](https://tomoru.acane.dev/en/help/offline/) et [guide d’installation](https://tomoru.acane.dev/en/help/install/).",
          "[Document de confidentialité](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) dans le dépôt.",
          "[Version v0.3.2](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.2) — datée du 25 décembre 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Buzz](/fr/power-local-llm/buzz-captions-review) — Transcrit et traduit des fichiers hors ligne avec Whisper",
          "[WhisperStream](/fr/power-local-llm/whisperstream-review) — Dictée et notes de réunion avec reconnaissance embarquée",
          "[TranscriptionSuite](/fr/power-local-llm/transcriptionsuite-review) — Transcription en direct, diarisation et carnet audio",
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
    title: "Tomoruは切り替えるまで翻訳がクラウド経由",
    seoTitle: "Tomoru：切り替えるまで翻訳はクラウド経由です",
    intro: "Tomoruは、パソコンで再生している音声を聞き取り、フローティングウィンドウに二言語字幕をリアルタイム表示する、無料のオープンソースアプリです。macOS、Windows、Linuxで動き、ライセンスはGPL-3.0です。本記事は[公式サイト](https://tomoru.acane.dev/ja/)、ヘルプページ、GitHubリポジトリを2026年12月25日に確認した内容に基づきます。PromptQuorumはインストールもテストもしていません。",
    metaDescription: "Tomoru：パソコンの音声に無料でライブ字幕。ローカルモデルを選ぶまで翻訳はクラウドサービスを使います。必要な環境と主な制限をまとめます。",
    twitterDescription: "Tomoru：配信や通話の二言語ライブ字幕。端末に残るものと、初期設定でクラウドに送られるものを整理します。",
    audience: "外国語の配信を見る人、ゲームや会議をする人で、ライブ字幕が欲しく、音声とテキストの行き先を知りたい人向け。",
    readTime: "6分で読める",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Tomoru レビュー",
    targetKeywords: ["Tomoru レビュー", "Tomoru アプリ", "ライブ字幕 パソコン音声", "ローカル リアルタイム翻訳", "オフライン 字幕", "Tomoru プライバシー"],
    current_models_mentioned: ["SenseVoice", "Qwen3-ASR", "Cohere Transcribe", "Index-Translate", "Hy-MT3"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA GPU", "CPU"],
    leadAnswerBlock: "**Tomoruはシステム音声を取り込み、翻訳付きのライブ字幕を表示します。どちらの処理も自分のPCで実行できます。** **ただし初期状態の翻訳は無料のクラウドサービスなので、テキストを外に出したくないなら先にエンジンを切り替えてください。**",
    quickAnswerTop: {
      ja: {
        question: "Tomoruはオフラインで使えますか？",
        answer: "はい。認識と翻訳の両方で端末内エンジンを選び、モデルをダウンロードすれば使えます。翻訳の初期設定はクラウドです。",
        bullets: [
          "開発者によると、取り込むのはシステム音声だけで、マイクは使いません。",
          "MacはmacOS 26以降のAppleシリコンが必要です。Windows 10/11とLinuxにも対応します。",
          "インストーラーはAppleの公証もWindowsの署名もまだありません。",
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
        label: "Tomoruをインストールする前に",
        anchor: "before-you-install",
      },
      {
        label: "Tomoruとは",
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
            text: "Tomoruは、パソコンで再生中のあらゆる音に翻訳字幕を重ねます。",
          },
          {
            type: "plain-terms",
            text: "配信や通話を始めると、小さなウィンドウに話された内容と自分の言語での意味が表示されます。",
          },
        ],
        items: [
          "最新版は2026年12月25日のv0.3.2で、更新停止の警告はありません。",
          "認識：macOSのApple Speech、またはダウンロード式のSenseVoice、Qwen3-ASR、Cohere Transcribe。",
          "翻訳：既定のクラウド、ローカルのIndex-TranslateやHy-MT3、または自分のAPI。",
          "画面上の文字の翻訳や話者の区別もでき、どちらもプライバシー文書に記載があります。",
        ],
        callouts: [
          {
            type: "note",
            text: "情報源は開発者のサイトとリポジトリです。PromptQuorumはTomoruを実行しておらず、精度や遅延は評価していません。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Tomoruをインストールする前に",
        content: "**内密な内容に使う前に、エンジンを意識して選んでください。**",
        items: [
          "ダウンロードボタンには出ない点：[オフラインモデルのページ](https://tomoru.acane.dev/en/help/offline/)によると、翻訳の初期設定は無料のIndex-Translateクラウドです。",
          "既知の制限：[インストールページ](https://tomoru.acane.dev/en/help/install/)によるとIntel Macは非対応で、Linuxではアプリ単位の取り込みができません。",
          "注意：署名や公証がないため、初回起動時にmacOSとWindowsが警告を出します。",
          "代替：ファイルのオフライン文字起こしは[Buzz](/ja/power-local-llm/buzz-captions-review)、話者分離付きは[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review)。",
          "本記事の付加価値：各処理の既定エンジンと、ローカルモデルが必要とするメモリを示します。",
        ],
        note: "2026年12月25日に確認。",
      },
      overview: {
        id: "what-is",
        title: "Tomoruとは",
        content: [
          "**Tomoruは視聴向けの字幕オーバーレイで、開発者ACAne氏がGitHubで公開しています。** システム音声全体、またはmacOSとWindowsでは特定のアプリの音を聞き取り、ウィンドウはクリックを通すように固定できます。",
          "[リポジトリ](https://github.com/ACAne0320/Tomoru)はGPL-3.0-or-laterで、名称、アイコン、マスコットは商標として留保されています。用語集機能で作品やゲームの固有名詞を統一できます。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: ["**サイトかGitHubからインストーラーを取得するか、1行のインストールスクリプトを使います。**"],
        columns: ["項目", "入手先"],
        rows: [
          {
            "項目": "macOS",
            "入手先": "[ダウンロード](https://tomoru.acane.dev/ja/) .dmg、macOS 26以降・Appleシリコン",
          },
          {
            "項目": "Windows",
            "入手先": ".exeインストーラー、Windows 10/11、x64・arm64",
          },
          {
            "項目": "Linux",
            "入手先": "スクリプトで導入。.debは自動更新なし",
          },
          {
            "項目": "公式サイト",
            "入手先": "[tomoru.acane.dev](https://tomoru.acane.dev/ja/)",
          },
          {
            "項目": "ソースとリリース",
            "入手先": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)",
          },
        ],
        note: "アプリは無料です。クラウド認識や自分のチャットAPIの料金は提供元に支払います。",
      },
      features: {
        id: "key-features",
        title: "主な機能",
        content: ["**ヘルプページによるローカルモデルのサイズとメモリ：**"],
        items: [
          "**SenseVoice Small**（228MB）はCPUで音声認識します。",
          "**Qwen3-ASRとCohere Transcribe**はGPUが必要で、モデルにより1〜4GBです。",
          "**Index-Translate 2B**（1.6GB）はMacのメモリ8GBかVRAM 4GB、9Bは16GBか8GBが目安です。",
          "**その他**：文が終わる前の下訳表示と、すべての行を残す会議パネルがあります。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**[プライバシー文書](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)によると、ローカルエンジンなら音声とテキストは端末に残り、クラウドエンジンは選んだサービスにだけ送信します。** 字幕履歴は初期状態でオフで、サイトは更新確認とモデル取得以外のテレメトリはないとしています。",
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発者の説明です。PromptQuorumはソースコードも通信内容も確認していません。",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "向いていない人",
        items: [
          "**Intel Macの利用者**：非対応です。",
          "**完成した字幕ファイルが欲しい人**：Tomoruはライブ視聴向けで、動画制作には開発者が別のツールを案内しています。",
          "**macOS 15以前のMac**：macOS 26が最低条件です。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: ["アプリ", "対応OS", "ライセンス", "主な違い"],
        rows: [
          {
            "アプリ": "[Buzz](/ja/power-local-llm/buzz-captions-review)",
            "対応OS": "Windows, macOS, Linux",
            "ライセンス": "MIT",
            "主な違い": "Whisperでファイルをオフライン文字起こし・翻訳",
          },
          {
            "アプリ": "[WhisperStream](/ja/power-local-llm/whisperstream-review)",
            "対応OS": "Windows, macOS",
            "ライセンス": "GPL-3.0",
            "主な違い": "端末内認識の音声入力と会議メモ",
          },
          {
            "アプリ": "[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review)",
            "対応OS": "Windows, macOS, Linux",
            "ライセンス": "GPL-3.0",
            "主な違い": "ライブ文字起こし、話者分離、音声ノート",
          },
        ],
        note: "いずれも近い用途のツールで、同じフローティング表示ではありません。Tomoruとの比較テストもしていません。",
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "対応言語は？",
            a: "サイトは翻訳で31言語を挙げています。認識モデルごとに対応言語は異なり、SenseVoiceは5、Qwen3-ASRは30言語です。",
          },
          {
            q: "クラウド認識は有料ですか？",
            a: "ヘルプによると自分のAPIキーを使うため、料金は提供元次第です。既定のクラウド翻訳は無料とされています。",
          },
          {
            q: "既知の不具合は？",
            a: "2026年12月24日のユーザー報告では、一時停止直後の開始で直前の文の翻訳が取り消されることがあるとされ、未解決です。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "評価",
        content: "Tomoruは、新しめの端末で配信、ゲーム、通話にライブ字幕を付けたい人に向きます。ローカルエンジンを選ぶまではクラウド接続のアプリとして扱い、初回起動の警告も想定してください。精度と遅延は本記事では未検証です。",
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Tomoru公式サイト](https://tomoru.acane.dev/ja/) — 機能と必要環境（2026年12月25日確認）。",
          "[オフラインモデル](https://tomoru.acane.dev/en/help/offline/)と[インストールガイド](https://tomoru.acane.dev/en/help/install/)。",
          "リポジトリの[プライバシー文書](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)。",
          "[リリースv0.3.2](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.2) — 2026年12月25日付。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[Buzz](/ja/power-local-llm/buzz-captions-review) — Whisperでファイルをオフライン文字起こし・翻訳",
          "[WhisperStream](/ja/power-local-llm/whisperstream-review) — 端末内認識の音声入力と会議メモ",
          "[TranscriptionSuite](/ja/power-local-llm/transcriptionsuite-review) — ライブ文字起こし、話者分離、音声ノート",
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
    title: "O Tomoru traduz na nuvem até você trocar de motor",
    seoTitle: "Tomoru: a tradução usa a nuvem até você mudar isso",
    intro: "O Tomoru é um app de desktop gratuito e de código aberto que escuta o que o computador está tocando e mostra legendas bilíngues ao vivo em uma janela flutuante. Roda em macOS, Windows e Linux, sob GPL-3.0. Esta análise se baseia no [site oficial](https://tomoru.acane.dev/en/), nas páginas de ajuda e no repositório do GitHub, consultados em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o app.",
    metaDescription: "Tomoru: legendas ao vivo grátis para o áudio do PC. A tradução vai primeiro para um serviço na nuvem até você escolher um modelo local. Veja requisitos.",
    twitterDescription: "Tomoru: legendas bilíngues ao vivo para streams e chamadas. O que fica no seu computador e o que vai para a nuvem por padrão.",
    audience: "Quem assiste a streams em outros idiomas, joga ou participa de reuniões e quer legendas ao vivo sabendo para onde vão o áudio e o texto.",
    readTime: "6 min de leitura",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "análise do Tomoru",
    targetKeywords: [
      "análise do Tomoru",
      "app Tomoru",
      "legendas ao vivo áudio do PC",
      "tradução em tempo real local",
      "legendas offline",
      "privacidade do Tomoru",
    ],
    current_models_mentioned: ["SenseVoice", "Qwen3-ASR", "Cohere Transcribe", "Index-Translate", "Hy-MT3"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA GPU", "CPU"],
    leadAnswerBlock: "**O Tomoru captura o áudio do sistema e mostra legendas traduzidas ao vivo, e as duas etapas podem rodar no seu computador.** **De fábrica, a tradução vai para um serviço gratuito na nuvem, então troque o motor antes se o texto não puder sair.**",
    quickAnswerTop: {
      pt: {
        question: "O Tomoru funciona offline?",
        answer: "Sim, depois que você escolhe motores no dispositivo para reconhecimento e tradução e baixa os modelos. A tradução usa a nuvem por padrão.",
        bullets: [
          "Segundo o autor, ele capta só o som do sistema, não o microfone.",
          "No Mac exige macOS 26 ou mais novo com Apple silicon; há também Windows 10/11 e Linux.",
          "Os instaladores ainda não são autenticados pela Apple nem assinados para Windows.",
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
        label: "Antes de instalar o Tomoru",
        anchor: "before-you-install",
      },
      {
        label: "O que é o Tomoru?",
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
            text: "O Tomoru coloca legendas traduzidas sobre qualquer coisa que o computador esteja tocando.",
          },
          {
            type: "plain-terms",
            text: "Você abre um stream ou uma chamada, e uma janelinha mostra o que está sendo dito e o significado no seu idioma.",
          },
        ],
        items: [
          "Última versão: v0.3.2, de 25 de dezembro de 2026, então não há aviso de projeto parado.",
          "Reconhecimento: Apple Speech no macOS ou os modelos SenseVoice, Qwen3-ASR e Cohere Transcribe para baixar.",
          "Tradução: a nuvem por padrão, modelos locais Index-Translate ou Hy-MT3, ou sua própria API.",
          "Também traduz texto na tela e pode diferenciar quem fala; os dois pontos estão no documento de privacidade.",
        ],
        callouts: [
          {
            type: "note",
            text: "As fontes são o site e o repositório do autor. O PromptQuorum não executou o Tomoru e não avalia precisão nem atraso.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Tomoru",
        content: "**Escolha os motores com cuidado antes de usar o Tomoru com algo privado.**",
        items: [
          "O que o botão de download não diz: a [página de modelos locais](https://tomoru.acane.dev/en/help/offline/) informa que a tradução usa por padrão a nuvem gratuita do Index-Translate.",
          "Limite conhecido: segundo a [página de instalação](https://tomoru.acane.dev/en/help/install/), Macs com Intel não são compatíveis e o Linux não captura um app isolado.",
          "Atenção: o instalador não é assinado nem autenticado, então macOS e Windows alertam na primeira abertura.",
          "Alternativas: [Buzz](/pt/power-local-llm/buzz-captions-review) para transcrever arquivos offline ou [TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review) com separação de falantes.",
          "O que esta página acrescenta: o motor padrão de cada etapa e a memória que cada modelo local exige.",
        ],
        note: "Lido em 25 de dezembro de 2026.",
      },
      overview: {
        id: "what-is",
        title: "O que é o Tomoru?",
        content: [
          "**O Tomoru é uma sobreposição de legendas para assistir, criada por ACAne e publicada no GitHub.** Ele escuta todo o som do sistema ou, no macOS e no Windows, um único app, e a janela pode ser travada para os cliques passarem.",
          "O [repositório](https://github.com/ACAne0320/Tomoru) usa GPL-3.0-or-later; nome, ícones e mascote são marcas reservadas. Um glossário mantém os nomes consistentes em uma série ou jogo.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Onde baixar",
        content: ["**Baixe um instalador no site ou no GitHub, ou use o script de uma linha.**"],
        columns: ["Opção", "Como obter"],
        rows: [
          {
            "Opção": "macOS",
            "Como obter": "[Download](https://tomoru.acane.dev/en/) .dmg, macOS 26+ com Apple silicon",
          },
          {
            "Opção": "Windows",
            "Como obter": "Instalador .exe, Windows 10/11, x64 ou arm64",
          },
          {
            "Opção": "Linux",
            "Como obter": "Instalação por script; o .deb não se atualiza",
          },
          {
            "Opção": "Site",
            "Como obter": "[tomoru.acane.dev](https://tomoru.acane.dev/en/)",
          },
          {
            "Opção": "Código e versões",
            "Como obter": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)",
          },
        ],
        note: "O app é gratuito. Um serviço de reconhecimento na nuvem ou a sua própria API de chat é cobrado por quem o oferece.",
      },
      features: {
        id: "key-features",
        title: "Recursos em resumo",
        content: ["**Tamanho e memória dos modelos locais, segundo a ajuda:**"],
        items: [
          "**SenseVoice Small** (228 MB) reconhece fala na CPU.",
          "**Qwen3-ASR e Cohere Transcribe** precisam de GPU, de 1 a 4 GB conforme o modelo.",
          "**Index-Translate 2B** (1.6 GB) pede 8 GB de memória no Mac ou 4 GB de vídeo; o 9B, 16 GB ou 8 GB.",
          "**Extras:** tradução provisória antes do fim da frase e um painel de reunião que guarda cada linha.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Segundo o [documento de privacidade](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md), com motores locais áudio e texto ficam no computador, e motores na nuvem enviam dados só ao serviço escolhido.** O histórico vem desligado, e o site diz não haver telemetria além da checagem de atualizações e do download de modelos.",
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do autor. O PromptQuorum não examinou o código nem o tráfego de rede.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Para quem não serve",
        items: [
          "**Donos de Mac com Intel:** sem suporte.",
          "**Quem precisa do arquivo de legendas pronto:** o Tomoru é para assistir ao vivo; para vídeos, o autor indica outra ferramenta.",
          "**Macs com macOS 15 ou anterior:** o mínimo é o macOS 26.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: ["App", "Plataformas", "Licença", "Diferença principal"],
        rows: [
          {
            App: "[Buzz](/pt/power-local-llm/buzz-captions-review)",
            Plataformas: "Windows, macOS, Linux",
            "Licença": "MIT",
            "Diferença principal": "Transcreve e traduz arquivos offline com Whisper",
          },
          {
            App: "[WhisperStream](/pt/power-local-llm/whisperstream-review)",
            Plataformas: "Windows, macOS",
            "Licença": "GPL-3.0",
            "Diferença principal": "Ditado e notas de reunião com reconhecimento local",
          },
          {
            App: "[TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review)",
            Plataformas: "Windows, macOS, Linux",
            "Licença": "GPL-3.0",
            "Diferença principal": "Transcrição ao vivo, separação de falantes e caderno de áudio",
          },
        ],
        note: "São tarefas parecidas, não a mesma janela flutuante, e nenhuma foi testada contra o Tomoru.",
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Quais idiomas ele cobre?",
            a: "O site lista 31 idiomas de tradução. Cada modelo de reconhecimento tem os seus, de 5 no SenseVoice a 30 no Qwen3-ASR.",
          },
          {
            q: "O reconhecimento na nuvem é pago?",
            a: "A ajuda diz que ele usa a sua própria chave de API, então o preço é do provedor. A tradução padrão na nuvem é descrita como gratuita.",
          },
          {
            q: "Há bugs conhecidos?",
            a: "Um relato aberto de usuário, de 24 de dezembro de 2026, diz que começar logo após uma pausa pode cancelar a tradução da última frase.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Tomoru serve a quem quer legendas ao vivo em streams, jogos ou chamadas em uma máquina recente. Trate-o como conectado à nuvem até escolher motores locais e espere um alerta na primeira abertura. Precisão e latência não foram testadas aqui.",
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Tomoru](https://tomoru.acane.dev/en/) — recursos e requisitos, consultado em 25 de dezembro de 2026.",
          "[Modelos locais](https://tomoru.acane.dev/en/help/offline/) e [guia de instalação](https://tomoru.acane.dev/en/help/install/).",
          "[Documento de privacidade](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) no repositório.",
          "[Release v0.3.2](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.2) — de 25 de dezembro de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leia também",
        items: [
          "[Buzz](/pt/power-local-llm/buzz-captions-review) — Transcreve e traduz arquivos offline com Whisper",
          "[WhisperStream](/pt/power-local-llm/whisperstream-review) — Ditado e notas de reunião com reconhecimento local",
          "[TranscriptionSuite](/pt/power-local-llm/transcriptionsuite-review) — Transcrição ao vivo, separação de falantes e caderno de áudio",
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
    title: "Tomoru يترجم عبر السحابة إلى أن تغيّر المحرك",
    seoTitle: "Tomoru: الترجمة تمر بالسحابة إلى أن تغيّر المحرك",
    intro: "Tomoru تطبيق سطح مكتب مجاني ومفتوح المصدر يستمع إلى ما يشغّله حاسوبك ويعرض ترجمة حية بلغتين في نافذة عائمة. يعمل على macOS وWindows وLinux برخصة GPL-3.0. تستند المراجعة إلى [الموقع الرسمي](https://tomoru.acane.dev/en/) وصفحات المساعدة ومستودع GitHub، وقد فُحصت في 25 ديسمبر 2026؛ ولم يثبّت PromptQuorum التطبيق أو يختبره.",
    metaDescription: "Tomoru: ترجمة حية مجانية لصوت الحاسوب. تذهب الترجمة أولاً إلى خدمة سحابية إلى أن تختار نموذجاً محلياً، مع المتطلبات والقيود.",
    twitterDescription: "Tomoru: ترجمة حية بلغتين للبث والمكالمات. ما يبقى على جهازك وما يذهب إلى السحابة افتراضياً.",
    audience: "من يتابعون بثاً بلغات أجنبية أو يلعبون أو يحضرون اجتماعات ويريدون ترجمة حية ويهمهم أين يذهب الصوت والنص.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Tomoru",
    targetKeywords: [
      "مراجعة Tomoru",
      "تطبيق Tomoru",
      "ترجمة حية لصوت الحاسوب",
      "ترجمة فورية محلية",
      "ترجمة دون اتصال",
      "خصوصية Tomoru",
    ],
    current_models_mentioned: ["SenseVoice", "Qwen3-ASR", "Cohere Transcribe", "Index-Translate", "Hy-MT3"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA GPU", "CPU"],
    leadAnswerBlock: "**يلتقط Tomoru صوت النظام ويعرض ترجمة حية، ويمكن أن تعمل الخطوتان على حاسوبك.** **لكن الترجمة تذهب افتراضياً إلى خدمة سحابية مجانية، فبدّل المحرك أولاً إن كان يجب أن يبقى النص محلياً.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Tomoru دون اتصال؟",
        answer: "نعم، بعد اختيار محركات على الجهاز للتعرف والترجمة وتنزيل النماذج. الترجمة سحابية افتراضياً.",
        bullets: [
          "وفق المطوّر، يسجل صوت النظام فقط وليس الميكروفون.",
          "على Mac يلزم macOS 26 أو أحدث بشريحة Apple، ويدعم أيضاً Windows 10/11 وLinux.",
          "المثبتات غير موثقة من Apple وغير موقعة لنظام Windows بعد.",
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
        label: "قبل تثبيت Tomoru",
        anchor: "before-you-install",
      },
      {
        label: "ما هو Tomoru؟",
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
            text: "يضع Tomoru ترجمة فوق كل ما يشغّله حاسوبك.",
          },
          {
            type: "plain-terms",
            text: "تشغّل بثاً أو مكالمة، فتعرض نافذة صغيرة ما يُقال ومعناه بلغتك.",
          },
        ],
        items: [
          "أحدث إصدار: v0.3.2 بتاريخ 25 ديسمبر 2026، لذا لا ينطبق تحذير توقف المشروع.",
          "التعرف: Apple Speech على macOS أو نماذج SenseVoice وQwen3-ASR وCohere Transcribe القابلة للتنزيل.",
          "الترجمة: السحابة افتراضياً، أو نماذج Index-Translate وHy-MT3 المحلية، أو واجهتك البرمجية.",
          "يترجم أيضاً النص على الشاشة ويميّز المتحدثين، والأمران موضحان في وثيقة الخصوصية.",
        ],
        callouts: [
          {
            type: "note",
            text: "المصادر هي موقع المطوّر ومستودعه. لم يشغّل PromptQuorum التطبيق، ولا يقيّم الدقة أو التأخير.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Tomoru",
        content: "**اختر المحركات بوعي قبل استخدام Tomoru مع أي محتوى خاص.**",
        items: [
          "ما لا يقوله زر التنزيل: تذكر [صفحة النماذج المحلية](https://tomoru.acane.dev/en/help/offline/) أن الترجمة تستخدم افتراضياً سحابة Index-Translate المجانية.",
          "قيد معروف: وفق [صفحة التثبيت](https://tomoru.acane.dev/en/help/install/) لا تُدعم أجهزة Mac بمعالجات Intel، ولا يمكن على Linux التقاط تطبيق واحد.",
          "تنبيه: المثبّت غير موقّع ولا موثّق، لذا يحذّرك macOS وWindows عند أول تشغيل.",
          "البدائل: [Buzz](/ar/power-local-llm/buzz-captions-review) لتفريغ الملفات دون اتصال، أو [TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review) مع تمييز المتحدثين.",
          "ما تضيفه هذه الصفحة: المحرك الافتراضي لكل خطوة والذاكرة التي تحتاجها النماذج المحلية.",
        ],
        note: "قُرئ في 25 ديسمبر 2026.",
      },
      overview: {
        id: "what-is",
        title: "ما هو Tomoru؟",
        content: [
          "**Tomoru طبقة ترجمة عائمة للمشاهدة، طوّرها ACAne ونشرها على GitHub.** يستمع إلى كل صوت النظام أو، على macOS وWindows، إلى تطبيق واحد، ويمكن قفل النافذة لتمر النقرات من خلالها.",
          "[المستودع](https://github.com/ACAne0320/Tomoru) برخصة GPL-3.0-or-later، أما الاسم والأيقونات والتميمة فعلامات محفوظة. ويحافظ قاموس المصطلحات على اتساق الأسماء في مسلسل أو لعبة.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: ["**نزّل مثبّتاً من الموقع أو GitHub، أو استخدم برنامج التثبيت ذا السطر الواحد.**"],
        columns: ["الخيار", "طريقة الحصول"],
        rows: [
          {
            "الخيار": "macOS",
            "طريقة الحصول": "[تنزيل](https://tomoru.acane.dev/en/) ‎.dmg، ‏macOS 26+ بشريحة Apple",
          },
          {
            "الخيار": "Windows",
            "طريقة الحصول": "مثبّت ‎.exe، ‏Windows 10/11، x64 أو arm64",
          },
          {
            "الخيار": "Linux",
            "طريقة الحصول": "تثبيت بسكربت؛ حزمة ‎.deb لا تتحدّث ذاتياً",
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[tomoru.acane.dev](https://tomoru.acane.dev/en/)",
          },
          {
            "الخيار": "الشيفرة والإصدارات",
            "طريقة الحصول": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)",
          },
        ],
        note: "التطبيق مجاني. أما خدمة التعرف السحابية أو واجهة الدردشة الخاصة بك فيحاسبك عليها مزودها.",
      },
      features: {
        id: "key-features",
        title: "الميزات باختصار",
        content: ["**أحجام النماذج المحلية وذاكرتها وفق صفحة المساعدة:**"],
        items: [
          "**SenseVoice Small** ‏(228 MB) يتعرف على الكلام بالمعالج المركزي.",
          "**Qwen3-ASR وCohere Transcribe** يحتاجان معالج رسوميات، من 1 إلى 4 GB حسب النموذج.",
          "**Index-Translate 2B** ‏(1.6 GB) يحتاج 8 GB ذاكرة على Mac أو 4 GB ذاكرة فيديو، ونموذج 9B ‏16 GB أو 8 GB.",
          "**إضافات:** ترجمة أولية قبل انتهاء الجملة، ولوحة اجتماعات تحتفظ بكل سطر.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**وفق [وثيقة الخصوصية](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) تبقي المحركات المحلية الصوت والنص على حاسوبك، وترسل المحركات السحابية البيانات إلى الخدمة المختارة فقط.** سجل الترجمة معطّل افتراضياً، ويقول الموقع إنه لا توجد قياسات عن بُعد سوى فحص التحديثات وتنزيل النماذج.",
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال المطوّر. لم يفحص PromptQuorum الشيفرة أو حركة الشبكة.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "لمن لا يناسبه",
        items: [
          "**أصحاب Mac بمعالج Intel:** غير مدعوم.",
          "**من يحتاج ملف ترجمة نهائياً:** Tomoru للمشاهدة الحية، ويحيل المطوّر إلى أداة أخرى لإنتاج الفيديو.",
          "**أجهزة Mac بنظام macOS 15 أو أقدم:** الحد الأدنى macOS 26.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: ["التطبيق", "المنصات", "الترخيص", "الفرق الأساسي"],
        rows: [
          {
            "التطبيق": "[Buzz](/ar/power-local-llm/buzz-captions-review)",
            "المنصات": "Windows, macOS, Linux",
            "الترخيص": "MIT",
            "الفرق الأساسي": "يفرّغ الملفات ويترجمها دون اتصال عبر Whisper",
          },
          {
            "التطبيق": "[WhisperStream](/ar/power-local-llm/whisperstream-review)",
            "المنصات": "Windows, macOS",
            "الترخيص": "GPL-3.0",
            "الفرق الأساسي": "إملاء وملاحظات اجتماعات بتعرف على الجهاز",
          },
          {
            "التطبيق": "[TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review)",
            "المنصات": "Windows, macOS, Linux",
            "الترخيص": "GPL-3.0",
            "الفرق الأساسي": "تفريغ حي وتمييز المتحدثين ودفتر صوتي",
          },
        ],
        note: "تؤدي هذه التطبيقات مهام قريبة لا النافذة العائمة نفسها، ولم يُختبر أيٌّ منها مقابل Tomoru.",
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "ما اللغات المشمولة؟",
            a: "يذكر الموقع 31 لغة للترجمة. ولكل نموذج تعرف لغاته، من 5 في SenseVoice إلى 30 في Qwen3-ASR.",
          },
          {
            q: "هل التعرف السحابي مدفوع؟",
            a: "تقول المساعدة إنه يستخدم مفتاح الواجهة الخاص بك، فيحدد المزود السعر. أما الترجمة السحابية الافتراضية فتوصف بأنها مجانية.",
          },
          {
            q: "هل توجد أخطاء معروفة؟",
            a: "بلاغ مفتوح من مستخدم بتاريخ 24 ديسمبر 2026 يقول إن البدء بعد التوقف مباشرة قد يلغي ترجمة الجملة الأخيرة.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Tomoru من يريد ترجمة حية للبث أو الألعاب أو المكالمات على جهاز حديث. اعتبره متصلاً بالسحابة إلى أن تختار محركات محلية، وتوقع تحذيراً عند أول تشغيل. لم تُختبر الدقة والتأخير هنا.",
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Tomoru](https://tomoru.acane.dev/en/) — الميزات والمتطلبات، فُحص في 25 ديسمبر 2026.",
          "[النماذج المحلية](https://tomoru.acane.dev/en/help/offline/) و[دليل التثبيت](https://tomoru.acane.dev/en/help/install/).",
          "[وثيقة الخصوصية](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md) في المستودع.",
          "[الإصدار v0.3.2](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.2) — بتاريخ 25 ديسمبر 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[Buzz](/ar/power-local-llm/buzz-captions-review) — يفرّغ الملفات ويترجمها دون اتصال عبر Whisper",
          "[WhisperStream](/ar/power-local-llm/whisperstream-review) — إملاء وملاحظات اجتماعات بتعرف على الجهاز",
          "[TranscriptionSuite](/ar/power-local-llm/transcriptionsuite-review) — تفريغ حي وتمييز المتحدثين ودفتر صوتي",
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
    title: "Tomoru 不切换引擎时翻译走云端服务",
    seoTitle: "Tomoru：不切换引擎时，翻译默认走云端翻译服务",
    intro: "Tomoru 是一款免费的开源桌面应用，抓取电脑正在播放的声音，在悬浮窗里实时显示双语字幕。支持 macOS、Windows 和 Linux，采用 GPL-3.0 许可证。本文依据[官方网站](https://tomoru.acane.dev/)、帮助页面和 GitHub 仓库，于 2026年12月25日核对；PromptQuorum 未安装或测试过它。",
    metaDescription: "Tomoru：为电脑声音免费生成实时字幕。在选择本地模型之前，翻译默认交给云端服务处理。本文整理系统要求、本地模型所需内存、各项限制、已知问题与替代工具。",
    twitterDescription: "Tomoru：直播和通话的实时双语字幕。哪些内容留在本机，哪些默认发送到云端。",
    audience: "看外语直播、打游戏或参加会议，需要实时字幕并在意声音和文本去向的用户。",
    readTime: "阅读约6分钟",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Tomoru 评测",
    targetKeywords: ["Tomoru 评测", "Tomoru 应用", "电脑声音实时字幕", "本地实时翻译", "离线字幕", "Tomoru 隐私"],
    current_models_mentioned: ["SenseVoice", "Qwen3-ASR", "Cohere Transcribe", "Index-Translate", "Hy-MT3"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA GPU", "CPU"],
    leadAnswerBlock: "**Tomoru 采集系统声音并实时显示带翻译的字幕，识别和翻译都可以在自己的电脑上运行。** **但默认情况下翻译会发给免费的云端服务，若文本不能出机，请先切换引擎。**",
    quickAnswerTop: {
      zh: {
        question: "Tomoru 能离线使用吗？",
        answer: "可以。为识别和翻译都选择本地引擎并下载模型后即可离线。翻译默认使用云端。",
        bullets: [
          "据开发者说明，只采集系统声音，不使用麦克风。",
          "Mac 需要 macOS 26 或更新版本和 Apple 芯片；也支持 Windows 10/11 和 Linux。",
          "安装包尚未通过 Apple 公证，Windows 版也未签名。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer",
      },
      {
        label: "安装 Tomoru 之前",
        anchor: "before-you-install",
      },
      {
        label: "Tomoru 是什么？",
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
            text: "Tomoru 给电脑里播放的任何声音叠加翻译字幕。",
          },
          {
            type: "plain-terms",
            text: "打开直播或通话，小窗口会显示对方说了什么以及用你的语言是什么意思。",
          },
        ],
        items: [
          "最新版本：2026年12月25日的 v0.3.2，因此不适用停更提醒。",
          "识别：macOS 的 Apple Speech，或可下载的 SenseVoice、Qwen3-ASR、Cohere Transcribe。",
          "翻译：默认云端，也可用本地 Index-Translate 或 Hy-MT3，或自带 API。",
          "还能翻译屏幕文字并区分说话人，两项在隐私文档中都有说明。",
        ],
        callouts: [
          {
            type: "note",
            text: "资料来自开发者网站和仓库。PromptQuorum 未运行过 Tomoru，不评价准确率和延迟。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Tomoru 之前",
        content: "**处理私密内容前，请先认真选择引擎。**",
        items: [
          "下载按钮上没写的：[本机离线模型页面](https://tomoru.acane.dev/en/help/offline/)说明翻译默认使用免费的 Index-Translate 云端。",
          "已知限制：据[安装页面](https://tomoru.acane.dev/en/help/install/)，不支持 Intel Mac，Linux 也不能只采集单个应用。",
          "注意：安装包未签名或未公证，首次启动时 macOS 和 Windows 会弹出警告。",
          "替代选择：离线转写文件可用 [Buzz](/zh/power-local-llm/buzz-captions-review)，需要区分说话人可看 [TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review)。",
          "本页补充的内容：每一步的默认引擎，以及本地模型所需内存。",
        ],
        note: "于 2026年12月25日阅读。",
      },
      overview: {
        id: "what-is",
        title: "Tomoru 是什么？",
        content: [
          "**Tomoru 是为观看场景设计的字幕悬浮层，由开发者 ACAne 在 GitHub 发布。** 它可以监听全部系统声音，macOS 和 Windows 上还可只监听某个应用；字幕窗口可锁定，让鼠标穿透。",
          "[仓库](https://github.com/ACAne0320/Tomoru)采用 GPL-3.0-or-later；名称、图标和看板娘作为商标保留。术语表功能可让番剧或游戏中的专有名词保持一致。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: ["**从官网或 GitHub 下载安装包，或使用一行安装脚本。**"],
        columns: ["项目", "获取方式"],
        rows: [
          {
            "项目": "macOS",
            "获取方式": "[下载](https://tomoru.acane.dev/) .dmg，macOS 26+，Apple 芯片",
          },
          {
            "项目": "Windows",
            "获取方式": ".exe 安装包，Windows 10/11，x64 或 arm64",
          },
          {
            "项目": "Linux",
            "获取方式": "脚本安装；.deb 包不会自动更新",
          },
          {
            "项目": "官网",
            "获取方式": "[tomoru.acane.dev](https://tomoru.acane.dev/)",
          },
          {
            "项目": "源码与版本",
            "获取方式": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)",
          },
        ],
        note: "应用本身免费。云端识别或自带聊天 API 的费用由相应服务商收取。",
      },
      features: {
        id: "key-features",
        title: "功能一览",
        content: ["**帮助页面列出的本地模型大小与内存要求：**"],
        items: [
          "**SenseVoice Small**（228 MB）用 CPU 即可识别。",
          "**Qwen3-ASR 和 Cohere Transcribe** 需要 GPU，视模型需 1 到 4 GB。",
          "**Index-Translate 2B**（1.6 GB）需要 8 GB Mac 内存或 4 GB 显存；9B 需要 16 GB 或 8 GB。",
          "**其他：**句子说完前先给出初译，以及保留每一句的会议面板。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**据[隐私文档](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)，使用本地引擎时声音和文本不离开电脑，云端引擎只把数据发给你选择的服务。** 字幕记录默认关闭，官网称除检查更新和下载模型外没有遥测。",
        ],
        callouts: [
          {
            type: "note",
            text: "以上是开发者的说法。PromptQuorum 未检查源代码或网络流量。",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "不适合哪些人",
        items: [
          "**Intel Mac 用户**：不支持。",
          "**需要成品字幕文件的人**：Tomoru 用于实时观看，做视频时开发者推荐另一个工具。",
          "**macOS 15 及更早的 Mac**：最低要求 macOS 26。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类与替代方案",
        columns: ["应用", "平台", "许可证", "主要区别"],
        rows: [
          {
            "应用": "[Buzz](/zh/power-local-llm/buzz-captions-review)",
            "平台": "Windows, macOS, Linux",
            "许可证": "MIT",
            "主要区别": "用 Whisper 离线转写并翻译文件",
          },
          {
            "应用": "[WhisperStream](/zh/power-local-llm/whisperstream-review)",
            "平台": "Windows, macOS",
            "许可证": "GPL-3.0",
            "主要区别": "本地识别的听写与会议记录",
          },
          {
            "应用": "[TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review)",
            "平台": "Windows, macOS, Linux",
            "许可证": "GPL-3.0",
            "主要区别": "实时转写、说话人区分和音频笔记本",
          },
        ],
        note: "这些工具做的是相近任务，并非同样的悬浮字幕，也均未与 Tomoru 做对比测试。",
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "支持哪些语言？",
            a: "官网称翻译支持 31 种语言。各识别模型支持范围不同，SenseVoice 为 5 种，Qwen3-ASR 为 30 种。",
          },
          {
            q: "云端识别要付费吗？",
            a: "帮助页面说它使用你自己的 API 密钥，价格由服务商决定。默认云端翻译标注为免费。",
          },
          {
            q: "有已知问题吗？",
            a: "一条 2026年12月24日的未解决用户反馈称，暂停后立即开始可能取消上一句的翻译。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Tomoru 适合在较新的电脑上给直播、游戏或通话加实时字幕的人。在选好本地引擎之前请把它当作联网应用，并预期首次启动会有警告。本文未测试准确率和延迟。",
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[Tomoru 官网](https://tomoru.acane.dev/) — 功能与系统要求，2026年12月25日核对。",
          "[本机离线模型](https://tomoru.acane.dev/en/help/offline/)和[安装说明](https://tomoru.acane.dev/en/help/install/)。",
          "仓库中的[隐私文档](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)。",
          "[v0.3.2 版本](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.2) — 发布于 2026年12月25日。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[Buzz](/zh/power-local-llm/buzz-captions-review) — 用 Whisper 离线转写并翻译文件",
          "[WhisperStream](/zh/power-local-llm/whisperstream-review) — 本地识别的听写与会议记录",
          "[TranscriptionSuite](/zh/power-local-llm/transcriptionsuite-review) — 实时转写、说话人区分和音频笔记本",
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
    title: "Tomoru는 바꾸기 전까지 번역을 클라우드로 보냅니다",
    seoTitle: "Tomoru: 엔진을 바꾸기 전엔 번역이 클라우드로 갑니다",
    intro: "Tomoru는 컴퓨터에서 재생되는 소리를 듣고 떠 있는 창에 이중 언어 자막을 실시간으로 보여 주는 무료 오픈소스 데스크톱 앱입니다. macOS, Windows, Linux에서 GPL-3.0 라이선스로 제공됩니다. 이 글은 [공식 사이트](https://tomoru.acane.dev/ko/), 도움말, GitHub 저장소를 2026년 12월 25일에 확인해 작성했습니다. PromptQuorum은 설치하거나 시험하지 않았습니다.",
    metaDescription: "Tomoru: 컴퓨터 소리에 무료 실시간 자막. 로컬 모델을 고르기 전까지 번역은 클라우드 서비스를 사용합니다. 요구 사양과 한계를 정리합니다.",
    twitterDescription: "Tomoru: 방송과 통화를 위한 실시간 이중 자막. 기기에 남는 것과 기본적으로 클라우드로 가는 것.",
    audience: "외국어 방송을 보거나 게임·회의를 하며 실시간 자막이 필요하고 음성과 텍스트의 행선지를 알고 싶은 사용자.",
    readTime: "6분 읽기",
    educationalLevel: "Beginner",
    affiliateDisclosure: false,
    primaryTerm: "Tomoru 리뷰",
    targetKeywords: ["Tomoru 리뷰", "Tomoru 앱", "컴퓨터 소리 실시간 자막", "로컬 실시간 번역", "오프라인 자막", "Tomoru 개인정보"],
    current_models_mentioned: ["SenseVoice", "Qwen3-ASR", "Cohere Transcribe", "Index-Translate", "Hy-MT3"],
    current_hardware_mentioned: ["Apple Silicon", "NVIDIA GPU", "CPU"],
    leadAnswerBlock: "**Tomoru는 시스템 소리를 받아 번역 자막을 실시간으로 표시하며, 두 단계 모두 내 컴퓨터에서 실행할 수 있습니다.** **그러나 기본 번역은 무료 클라우드 서비스이므로, 텍스트가 밖으로 나가면 안 된다면 먼저 엔진을 바꾸세요.**",
    quickAnswerTop: {
      ko: {
        question: "Tomoru는 오프라인으로 작동하나요?",
        answer: "네, 인식과 번역 모두 기기 내 엔진을 선택하고 모델을 내려받으면 됩니다. 번역 기본값은 클라우드입니다.",
        bullets: [
          "개발자에 따르면 마이크가 아닌 시스템 소리만 받습니다.",
          "Mac은 macOS 26 이상의 Apple 실리콘이 필요하며 Windows 10/11과 Linux도 지원합니다.",
          "설치 파일은 아직 Apple 공증이나 Windows 서명이 없습니다.",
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
        label: "Tomoru 설치 전 확인",
        anchor: "before-you-install",
      },
      {
        label: "Tomoru란?",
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
            text: "Tomoru는 컴퓨터에서 나는 모든 소리에 번역 자막을 얹어 줍니다.",
          },
          {
            type: "plain-terms",
            text: "방송이나 통화를 켜면 작은 창에 말한 내용과 내 언어로의 뜻이 나옵니다.",
          },
        ],
        items: [
          "최신 릴리스는 2026년 12월 25일의 v0.3.2이므로 방치 경고는 해당되지 않습니다.",
          "인식: macOS의 Apple Speech 또는 내려받는 SenseVoice, Qwen3-ASR, Cohere Transcribe.",
          "번역: 기본 클라우드, 로컬 Index-Translate·Hy-MT3, 또는 내 API.",
          "화면 글자 번역과 화자 구분도 가능하며 개인정보 문서에 설명되어 있습니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "출처는 개발자의 사이트와 저장소입니다. PromptQuorum은 Tomoru를 실행하지 않아 정확도와 지연은 평가하지 않습니다.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Tomoru 설치 전 확인",
        content: "**사적인 내용에 쓰기 전에 엔진을 신중히 고르세요.**",
        items: [
          "다운로드 버튼에 없는 내용: [로컬 모델 페이지](https://tomoru.acane.dev/en/help/offline/)는 번역이 기본적으로 무료 Index-Translate 클라우드를 쓴다고 밝힙니다.",
          "알려진 한계: [설치 페이지](https://tomoru.acane.dev/en/help/install/)에 따르면 Intel Mac은 지원하지 않고 Linux는 앱 하나만 받을 수 없습니다.",
          "주의: 서명·공증이 없어 첫 실행 때 macOS와 Windows가 경고합니다.",
          "대안: 파일 오프라인 받아쓰기는 [Buzz](/ko/power-local-llm/buzz-captions-review), 화자 분리는 [TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review).",
          "이 페이지가 더하는 것: 단계별 기본 엔진과 로컬 모델의 메모리 요구량.",
        ],
        note: "2026년 12월 25일에 읽음.",
      },
      overview: {
        id: "what-is",
        title: "Tomoru란?",
        content: [
          "**Tomoru는 시청용 자막 오버레이로, 개발자 ACAne가 GitHub에 공개했습니다.** 시스템 소리 전체 또는 macOS·Windows에서는 앱 하나를 듣고, 창을 잠가 클릭이 통과하게 할 수 있습니다.",
          "[저장소](https://github.com/ACAne0320/Tomoru)는 GPL-3.0-or-later이며 이름, 아이콘, 마스코트는 상표로 보호됩니다. 용어집 기능으로 작품이나 게임의 고유명사를 통일할 수 있습니다.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "다운로드",
        content: ["**사이트나 GitHub에서 설치 파일을 받거나 한 줄 설치 스크립트를 사용합니다.**"],
        columns: ["항목", "받는 방법"],
        rows: [
          {
            "항목": "macOS",
            "받는 방법": "[다운로드](https://tomoru.acane.dev/ko/) .dmg, macOS 26 이상, Apple 실리콘",
          },
          {
            "항목": "Windows",
            "받는 방법": ".exe 설치 파일, Windows 10/11, x64 또는 arm64",
          },
          {
            "항목": "Linux",
            "받는 방법": "스크립트 설치; .deb는 자동 업데이트 없음",
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[tomoru.acane.dev](https://tomoru.acane.dev/ko/)",
          },
          {
            "항목": "소스와 릴리스",
            "받는 방법": "[GitHub](https://github.com/ACAne0320/Tomoru/releases)",
          },
        ],
        note: "앱은 무료입니다. 클라우드 인식이나 내 채팅 API 요금은 해당 제공업체가 청구합니다.",
      },
      features: {
        id: "key-features",
        title: "주요 기능",
        content: ["**도움말 기준 로컬 모델 크기와 메모리:**"],
        items: [
          "**SenseVoice Small**(228MB)은 CPU로 음성을 인식합니다.",
          "**Qwen3-ASR과 Cohere Transcribe**는 GPU가 필요하며 모델에 따라 1~4GB입니다.",
          "**Index-Translate 2B**(1.6GB)는 Mac 메모리 8GB 또는 VRAM 4GB, 9B는 16GB 또는 8GB가 필요합니다.",
          "**기타:** 문장이 끝나기 전 초벌 번역과 모든 줄을 남기는 회의 패널.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**[개인정보 문서](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md)에 따르면 로컬 엔진은 음성과 텍스트를 컴퓨터에 두고, 클라우드 엔진은 선택한 서비스에만 보냅니다.** 자막 기록은 기본적으로 꺼져 있고, 사이트는 업데이트 확인과 모델 다운로드 외의 원격 측정이 없다고 밝힙니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발자의 설명입니다. PromptQuorum은 소스 코드나 네트워크 통신을 검사하지 않았습니다.",
          },
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "맞지 않는 경우",
        items: [
          "**Intel Mac 사용자**: 지원하지 않습니다.",
          "**완성된 자막 파일이 필요한 사람**: Tomoru는 실시간 시청용이며 영상 제작에는 개발자가 다른 도구를 안내합니다.",
          "**macOS 15 이하 Mac**: 최소 macOS 26이 필요합니다.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: ["앱", "플랫폼", "라이선스", "핵심 차이"],
        rows: [
          {
            "앱": "[Buzz](/ko/power-local-llm/buzz-captions-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "MIT",
            "핵심 차이": "Whisper로 파일을 오프라인 받아쓰기·번역",
          },
          {
            "앱": "[WhisperStream](/ko/power-local-llm/whisperstream-review)",
            "플랫폼": "Windows, macOS",
            "라이선스": "GPL-3.0",
            "핵심 차이": "기기 내 인식 받아쓰기와 회의 메모",
          },
          {
            "앱": "[TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "GPL-3.0",
            "핵심 차이": "실시간 받아쓰기, 화자 분리, 오디오 노트",
          },
        ],
        note: "비슷한 작업을 하는 도구일 뿐 같은 오버레이는 아니며, Tomoru와 비교 시험하지 않았습니다.",
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "어떤 언어를 지원하나요?",
            a: "사이트는 번역 31개 언어를 제시합니다. 인식 모델마다 다르며 SenseVoice는 5개, Qwen3-ASR은 30개입니다.",
          },
          {
            q: "클라우드 인식은 유료인가요?",
            a: "도움말에 따르면 내 API 키를 쓰므로 가격은 제공업체가 정합니다. 기본 클라우드 번역은 무료로 설명됩니다.",
          },
          {
            q: "알려진 버그가 있나요?",
            a: "2026년 12월 24일의 미해결 사용자 보고에 따르면 일시정지 직후 시작하면 마지막 문장의 번역이 취소될 수 있습니다.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Tomoru는 최신 기기에서 방송, 게임, 통화에 실시간 자막을 원하는 사람에게 맞습니다. 로컬 엔진을 고르기 전에는 클라우드에 연결된 앱으로 여기고 첫 실행 경고를 예상하세요. 정확도와 지연은 시험하지 않았습니다.",
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Tomoru 웹사이트](https://tomoru.acane.dev/ko/) — 기능과 요구 사양, 2026년 12월 25일 확인.",
          "[로컬 모델](https://tomoru.acane.dev/en/help/offline/)과 [설치 안내](https://tomoru.acane.dev/en/help/install/).",
          "저장소의 [개인정보 문서](https://github.com/ACAne0320/Tomoru/blob/main/docs/privacy.md).",
          "[v0.3.2 릴리스](https://github.com/ACAne0320/Tomoru/releases/tag/v0.3.2) — 2026년 12월 25일.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[Buzz](/ko/power-local-llm/buzz-captions-review) — Whisper로 파일을 오프라인 받아쓰기·번역",
          "[WhisperStream](/ko/power-local-llm/whisperstream-review) — 기기 내 인식 받아쓰기와 회의 메모",
          "[TranscriptionSuite](/ko/power-local-llm/transcriptionsuite-review) — 실시간 받아쓰기, 화자 분리, 오디오 노트",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.",
        ],
      },
    },
  },
}
