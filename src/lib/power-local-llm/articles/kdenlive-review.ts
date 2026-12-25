// Kdenlive Review: KDE's open-source video editor with local speech-to-text and object masking
// Sources (all read 2026-12-25, no hands-on testing): kdenlive.org (home, download, 26.12.0 release notes), docs.kdenlive.org
// (installation, plugins, object mask), kde.org/privacypolicy-apps, github.com/KDE/kdenlive (mirror, GPL-3.0, commits up to 2026-12-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "originalSource": "https://kdenlive.org",
    "nugget": {
      "angle": "AI subtitles need extra downloads",
      "fact": "Speech-to-text and object masking need Python 3 and separately downloaded dependencies and models; the manual gives about 2 GB for the Whisper dependencies and about 10 GB for optional multilingual translation.",
      "sourceUrl": "https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html",
      "readDate": "2026-12-25"
    },
    "title": "Kdenlive Review: AI Subtitles Need Extra Downloads",
    "seoTitle": "Kdenlive Review: AI Subtitles Need Extra Downloads",
    "intro": "Kdenlive is KDE’s free, open-source video editor for Linux, Windows, macOS and BSD. It can create subtitles and object masks on your own computer. This review is based on the [Kdenlive website](https://kdenlive.org), its release notes and manual and KDE’s privacy policy, read on 25 December 2026. PromptQuorum has not installed or tested it.",
    "metaDescription": "Kdenlive review: free GPL video editor with local speech-to-text and object masks. Both need Python 3 and separate model downloads before first use.",
    "twitterDescription": "Kdenlive creates subtitles and object masks locally, but only after you set up Python and download models. What the manual says before you install.",
    "audience": "People looking for a free desktop video editor who want subtitles generated on their own computer.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kdenlive review",
    "targetKeywords": [
      "kdenlive review",
      "kdenlive speech to text",
      "kdenlive whisper",
      "kdenlive object mask",
      "free video editor local ai",
      "kdenlive system requirements",
      "kdenlive vs shotcut"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kdenlive is a free, open-source video editor from the KDE community with local AI subtitles and object masking.** **Neither works straight after installation: the manual says you need Python 3, extra dependencies and downloaded models first.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Kdenlive create subtitles offline?",
        "answer": "Yes, after setup. You choose the VOSK or Whisper engine, install its dependencies and download a speech model; recognition then runs on your computer.",
        "bullets": [
          "The manual gives about 2 GB for the Whisper dependencies.",
          "Multilingual translation through SeamlessM4T is an extra download of around 10 GB.",
          "GPU speech recognition needs a graphics card with CUDA support; CPU also works."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Kdenlive?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features the Sources Describe",
        "anchor": "key-features"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits and What We Could Not Verify",
        "anchor": "limits"
      },
      {
        "label": "Competitors and Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Frequently Asked Questions",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "Related Reading",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kdenlive is a timeline video editor with optional AI helpers that run on your own machine."
          },
          {
            "type": "plain-terms",
            "text": "You can cut video as in any editor, and after an extra setup step let your computer write subtitles or cut out an object."
          }
        ],
        "items": [
          "Current release: 26.12.0, announced on 15 December 2026; the last commit read was on 25 December 2026, so no stale-project warning applies.",
          "The release notes report two fixed security issues: opening a malicious project file could lead to data loss or code execution, so update older installs.",
          "Licence: GPL-3.0; the download is free and KDE accepts donations.",
          "Publisher: the KDE community, represented legally by KDE e.V. in Germany."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review rests on the project’s own pages and manual. PromptQuorum did not run Kdenlive, so performance and transcription quality are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "content": "**Check your operating system and disk space before you count on the AI features.**",
        "items": [
          "Hardware: the [manual](https://docs.kdenlive.org/en/getting_started/installation.html) lists at least 4 GB of RAM for SD video, 8 GB for HD and 16 GB for 4K.",
          "macOS: the [download page](https://kdenlive.org/download/) says 14.4 or newer, while the manual still lists 13; rely on the download page.",
          "Flatpak: the [manual](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) warns that installing speech models can fail in the sandbox.",
          "Data: KDE’s [privacy policy](https://kde.org/privacypolicy-apps/) says its software generally transmits nothing unless you act, such as when you download content."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "What Is Kdenlive?",
        "content": [
          "**Kdenlive is a non-linear editor with multiple tracks, proxies, nested sequences, multicam and colour tools.** It builds on the MLT framework and KDE Frameworks, and the project says releases come about every three months.",
          "Its AI parts are optional plugins: speech recognition with VOSK or Whisper, and object masking based on Meta’s SAM2 model."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Download the installer for your system from the official page; no account is mentioned.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Windows",
            "How to get it": "Installer or standalone version, Windows 10 or newer"
          },
          {
            "Option": "Linux",
            "How to get it": "AppImage or [Flathub](https://flathub.org/apps/org.kde.kdenlive) Flatpak"
          },
          {
            "Option": "macOS",
            "How to get it": "Separate Apple Silicon and Intel downloads, 14.4 or newer"
          },
          {
            "Option": "Website",
            "How to get it": "[kdenlive.org](https://kdenlive.org/download/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[KDE software privacy policy](https://kde.org/privacypolicy-apps/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[KDE GitHub mirror](https://github.com/KDE/kdenlive), GPL-3.0"
          }
        ],
        "note": "Version 26.12.0 was announced on 15 December 2026. The daily builds on the same page are meant for testing and can damage project files."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**Taken from the project’s pages and manual; none was tested.**"
        ],
        "items": [
          "**Editing:** multiple tracks, three-point editing, nested sequences, markers and automatic backups.",
          "**Subtitles:** automatic transcription with VOSK or Whisper, plus a speech editor that adds clips to the timeline from the transcript.",
          "**Object mask:** select an object in a clip and generate a mask, for example to remove a background.",
          "**Audio and colour:** mixers, voiceover recording, LUTs, waveform and vectorscope.",
          "**Audio ducking:** an initial version arrived in 26.12.0."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Creators who want no subscription** and a full desktop timeline.",
          "**People who need subtitles without uploading footage** and accept a setup step.",
          "**Linux users** who want an editor from the KDE project."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and What We Could Not Verify",
        "items": [
          "**Setup effort.** The AI features depend on Python and downloads; large models take time to fetch and unpack.",
          "**Choice of engine.** The manual calls Whisper more accurate than VOSK but slower on CPU.",
          "**GPU use.** Timeline playback uses the CPU, so a fast processor matters more than a graphics card.",
          "**Not verified:** transcription accuracy, mask quality and rendering speed."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Shotcut](/power-local-llm/shotcut-review)",
            "Platforms": "Windows, macOS, Linux",
            "License": "GPL-3.0, free",
            "Key difference": "Speech-to-text built in; text-to-speech needs Docker"
          },
          {
            "App": "[DaVinci Resolve Studio](/power-local-llm/davinci-resolve-studio-review)",
            "Platforms": "macOS, Windows, Linux",
            "License": "Proprietary, paid",
            "Key difference": "Commercial editor with colour and AI tools"
          },
          {
            "App": "[OpenChatCut](/power-local-llm/openchatcut-review)",
            "Platforms": "Windows, macOS, Linux",
            "License": "AGPL-3.0, freemium",
            "Key difference": "Editing driven by an AI chat or agent"
          },
          {
            "App": "[FableCut](/power-local-llm/fablecut-review)",
            "Platforms": "Web browser (local server)",
            "License": "MIT, free",
            "Key difference": "Browser-style editor built for agent control"
          }
        ],
        "note": "Kdenlive suits people who want a classic free editor. None of these was tested side by side; check current terms on each product’s page."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Kdenlive free for commercial work?",
            "a": "Kdenlive is released under the GPL-3.0 licence, which covers the software. Check the rights to the footage, music and models you use separately."
          },
          {
            "q": "Can I use my graphics card for transcription?",
            "a": "The manual says GPU speech recognition needs a card supporting CUDA; you can switch between CPU and GPU."
          },
          {
            "q": "Where do the speech models go?",
            "a": "By default into a Kdenlive folder in your user profile; you can set a custom models folder in the settings."
          },
          {
            "q": "Can it translate subtitles?",
            "a": "Whisper can translate to English. Other languages need the multilingual add-on, which the manual says works offline once downloaded."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Kdenlive is a mature free editor whose AI tools keep footage on your machine, at the price of a manual setup and several downloads. If you only need quick automatic captions, check the setup first. PromptQuorum has not tested it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Kdenlive downloads](https://kdenlive.org/download/) — versions and platforms.",
          "[Kdenlive 26.12.0 release notes](https://kdenlive.org/news/releases/26.12.0/) — current release and security fixes.",
          "[Manual: installation](https://docs.kdenlive.org/en/getting_started/installation.html) — system requirements.",
          "[Manual: plugins](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) — speech and object detection setup.",
          "[Manual: object mask](https://docs.kdenlive.org/en/effects_and_filters/video_effects/alpha_mask_keying/object_mask.html) — object mask based on SAM2.",
          "[KDE software privacy policy](https://kde.org/privacypolicy-apps/) — data handling in KDE software."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Shotcut](/power-local-llm/shotcut-review) — another free desktop editor with local speech-to-text.",
          "[DaVinci Resolve Studio](/power-local-llm/davinci-resolve-studio-review) — a commercial editor with AI functions.",
          "[OpenChatCut](/power-local-llm/openchatcut-review) — a video editor driven by AI agents.",
          "[FableCut](/power-local-llm/fablecut-review) — an editor designed for agent control.",
          "[Local LLM Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "Kdenlive Review: AI Subtitles Need Extra Downloads",
      "description": "Kdenlive review: free GPL video editor with local speech-to-text and object masks. Both need Python 3 and separate model downloads before first use.",
      "url": "https://www.promptquorum.com/power-local-llm/kdenlive-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who want a free desktop video editor with local subtitle generation"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Kdenlive"
        },
        {
          "@type": "Thing",
          "name": "Video editing software"
        },
        {
          "@type": "Thing",
          "name": "Speech to text"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/kdenlive-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Kdenlive Review",
          "item": "https://www.promptquorum.com/power-local-llm/kdenlive-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Kdenlive Review: KI-Untertitel brauchen Downloads",
    "seoTitle": "Kdenlive Review: KI-Untertitel brauchen Downloads",
    "intro": "Kdenlive ist der freie, quelloffene Videoeditor der KDE-Gemeinschaft für Linux, Windows, macOS und BSD. Er kann Untertitel und Objektmasken auf Ihrem eigenen Rechner erzeugen. Grundlage sind die [Kdenlive-Website](https://kdenlive.org), Versionshinweise, Handbuch und die KDE-Datenschutzerklärung, gelesen am 25. Dezember 2026. PromptQuorum hat die Software weder installiert noch getestet.",
    "metaDescription": "Kdenlive im Test: Freier GPL-Videoeditor mit lokaler Spracherkennung und Objektmasken. Beides braucht Python 3 und eigene Modell-Downloads vorab.",
    "twitterDescription": "Kdenlive erzeugt Untertitel und Objektmasken lokal, aber erst nach Python-Einrichtung und Modell-Downloads. Was das Handbuch vorab sagt.",
    "audience": "Alle, die einen kostenlosen Desktop-Videoeditor suchen und Untertitel auf dem eigenen Rechner erzeugen wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kdenlive test",
    "targetKeywords": [
      "kdenlive test",
      "kdenlive spracherkennung",
      "kdenlive whisper",
      "kdenlive objektmaske",
      "kostenloser videoschnitt lokale ki",
      "kdenlive systemanforderungen",
      "kdenlive oder shotcut"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kdenlive ist ein kostenloser, quelloffener Videoeditor der KDE-Gemeinschaft mit KI-Untertiteln und Objektmasken auf dem eigenen Rechner.** **Beides läuft nicht sofort nach der Installation: Laut Handbuch brauchen Sie zuerst Python 3, Zusatzpakete und heruntergeladene Modelle.**",
    "quickAnswerTop": {
      "de": {
        "question": "Erzeugt Kdenlive Untertitel offline?",
        "answer": "Ja, nach der Einrichtung. Sie wählen VOSK oder Whisper, installieren die Abhängigkeiten und laden ein Sprachmodell; die Erkennung läuft dann auf Ihrem Rechner.",
        "bullets": [
          "Das Handbuch nennt rund 2 GB für die Whisper-Abhängigkeiten.",
          "Die mehrsprachige Übersetzung mit SeamlessM4T ist ein weiterer Download von etwa 10 GB.",
          "Für die GPU-Erkennung ist eine Grafikkarte mit CUDA nötig; die CPU geht ebenfalls."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Kdenlive?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut den Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und Ungeprüftes",
        "anchor": "limits"
      },
      {
        "label": "Wettbewerber und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufig gestellte Fragen",
        "anchor": "faq"
      },
      {
        "label": "Fazit",
        "anchor": "verdict"
      },
      {
        "label": "Quellen",
        "anchor": "sources"
      },
      {
        "label": "Weiterführende Artikel",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kdenlive ist ein Videoeditor mit Zeitleiste und optionalen KI-Helfern, die auf dem eigenen Gerät laufen."
          },
          {
            "type": "plain-terms",
            "text": "Sie schneiden Videos wie in jedem Editor und lassen nach einer zusätzlichen Einrichtung den Rechner Untertitel schreiben oder ein Objekt freistellen."
          }
        ],
        "items": [
          "Aktuelle Version: 26.12.0, angekündigt am 15. Dezember 2026; der letzte gelesene Commit stammt vom 25. Dezember 2026, ein Veraltungshinweis entfällt.",
          "Die Versionshinweise nennen zwei behobene Sicherheitslücken: Eine manipulierte Projektdatei konnte zu Datenverlust oder Codeausführung führen; aktualisieren Sie ältere Installationen.",
          "Lizenz: GPL-3.0; der Download ist kostenlos, KDE nimmt Spenden an.",
          "Herausgeber: die KDE-Gemeinschaft, rechtlich vertreten durch den KDE e.V. in Deutschland."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf den Seiten und dem Handbuch des Projekts. PromptQuorum hat Kdenlive nicht ausgeführt; Leistung und Erkennungsqualität sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "content": "**Prüfen Sie Betriebssystem und Speicherplatz, bevor Sie mit den KI-Funktionen planen.**",
        "items": [
          "Hardware: Das [Handbuch](https://docs.kdenlive.org/en/getting_started/installation.html) nennt mindestens 4 GB RAM für SD-Video, 8 GB für HD und 16 GB für 4K.",
          "macOS: Die [Download-Seite](https://kdenlive.org/download/) verlangt 14.4 oder neuer, das Handbuch nennt noch 13; maßgeblich ist die Download-Seite.",
          "Flatpak: Das [Handbuch](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) warnt, dass die Modellinstallation in der Sandbox scheitern kann.",
          "Daten: Laut [KDE-Datenschutzerklärung](https://kde.org/privacypolicy-apps/) übertragen KDE-Programme in der Regel nur etwas nach einer Aktion von Ihnen, etwa beim Herunterladen von Inhalten."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist Kdenlive?",
        "content": [
          "**Kdenlive ist ein nichtlinearer Editor mit mehreren Spuren, Proxys, verschachtelten Sequenzen, Multicam und Farbwerkzeugen.** Er baut auf MLT und den KDE Frameworks auf; laut Projekt erscheinen Versionen etwa alle drei Monate.",
          "Die KI-Teile sind optionale Plug-ins: Spracherkennung mit VOSK oder Whisper und Objektmasken auf Basis des SAM2-Modells von Meta."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Laden Sie das passende Paket von der offiziellen Seite; ein Konto wird nicht erwähnt.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Bezug": "Installer oder Standalone-Version, ab Windows 10"
          },
          {
            "Option": "Linux",
            "Bezug": "AppImage oder Flatpak über [Flathub](https://flathub.org/apps/org.kde.kdenlive)"
          },
          {
            "Option": "macOS",
            "Bezug": "Getrennte Downloads für Apple Silicon und Intel, ab 14.4"
          },
          {
            "Option": "Website",
            "Bezug": "[kdenlive.org](https://kdenlive.org/download/)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "[KDE-Datenschutzerklärung für Software](https://kde.org/privacypolicy-apps/)"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[KDE-Spiegel auf GitHub](https://github.com/KDE/kdenlive), GPL-3.0"
          }
        ],
        "note": "Version 26.12.0 wurde am 15. Dezember 2026 angekündigt. Die täglichen Builds auf derselben Seite sind zum Testen gedacht und können Projektdateien beschädigen."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Aus den Projektseiten und dem Handbuch; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Schnitt:** mehrere Spuren, Drei-Punkt-Schnitt, verschachtelte Sequenzen, Marker und automatische Sicherungen.",
          "**Untertitel:** automatische Transkription mit VOSK oder Whisper sowie ein Spracheditor, der aus dem Transkript Clips auf die Zeitleiste setzt.",
          "**Objektmaske:** Objekt im Clip wählen und eine Maske erzeugen, etwa um den Hintergrund zu entfernen.",
          "**Ton und Farbe:** Mixer, Voiceover-Aufnahme, LUTs, Waveform und Vektorskop.",
          "**Audio-Ducking:** eine erste Version kam mit 26.12.0."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Kreative ohne Abo-Wunsch**, die eine vollständige Desktop-Zeitleiste wollen.",
          "**Alle, die Untertitel ohne Upload** brauchen und eine Einrichtung in Kauf nehmen.",
          "**Linux-Nutzer**, die einen Editor aus dem KDE-Projekt wollen."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und Ungeprüftes",
        "items": [
          "**Einrichtungsaufwand.** Die KI-Funktionen brauchen Python und Downloads; große Modelle brauchen Zeit zum Laden und Entpacken.",
          "**Wahl der Engine.** Laut Handbuch ist Whisper genauer als VOSK, auf der CPU aber langsamer.",
          "**GPU.** Die Wiedergabe der Zeitleiste nutzt die CPU; ein schneller Prozessor zählt mehr als die Grafikkarte.",
          "**Nicht geprüft:** Erkennungsgenauigkeit, Maskenqualität und Rendertempo."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Shotcut](/de/power-local-llm/shotcut-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Lizenz": "GPL-3.0, kostenlos",
            "Wichtigster Unterschied": "Spracherkennung eingebaut; Sprachausgabe braucht Docker"
          },
          {
            "App": "[DaVinci Resolve Studio](/de/power-local-llm/davinci-resolve-studio-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Lizenz": "Proprietär, kostenpflichtig",
            "Wichtigster Unterschied": "Kommerzieller Editor mit Farb- und KI-Werkzeugen"
          },
          {
            "App": "[OpenChatCut](/de/power-local-llm/openchatcut-review)",
            "Plattformen": "Windows, macOS, Linux",
            "Lizenz": "AGPL-3.0, Freemium",
            "Wichtigster Unterschied": "Schnitt per KI-Chat oder Agent"
          },
          {
            "App": "[FableCut](/de/power-local-llm/fablecut-review)",
            "Plattformen": "Browser (lokaler Server)",
            "Lizenz": "MIT, kostenlos",
            "Wichtigster Unterschied": "Editor im Browser-Stil für die Steuerung durch Agenten"
          }
        ],
        "note": "Kdenlive passt für alle, die einen klassischen freien Editor wollen. Keines wurde im direkten Vergleich getestet; prüfen Sie die Bedingungen auf der jeweiligen Produktseite."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Kdenlive für gewerbliche Arbeit kostenlos?",
            "a": "Kdenlive steht unter der GPL-3.0, die die Software betrifft. Rechte an Material, Musik und Modellen prüfen Sie gesondert."
          },
          {
            "q": "Kann die Grafikkarte transkribieren?",
            "a": "Laut Handbuch braucht die GPU-Erkennung eine Karte mit CUDA; Sie können zwischen CPU und GPU wechseln."
          },
          {
            "q": "Wo liegen die Sprachmodelle?",
            "a": "Standardmäßig in einem Kdenlive-Ordner im Benutzerprofil; in den Einstellungen lässt sich ein eigener Modellordner wählen."
          },
          {
            "q": "Kann es Untertitel übersetzen?",
            "a": "Whisper kann ins Englische übersetzen. Andere Sprachen brauchen das Mehrsprach-Paket, das laut Handbuch nach dem Download offline arbeitet."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Kdenlive ist ein ausgereifter freier Editor, dessen KI-Werkzeuge das Material auf dem Rechner lassen, dafür aber Einrichtung und mehrere Downloads verlangen. Wer nur schnell Untertitel braucht, sollte den Aufwand vorher prüfen. PromptQuorum hat ihn nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Kdenlive downloads](https://kdenlive.org/download/) — Versionen und Plattformen.",
          "[Kdenlive 26.12.0 release notes](https://kdenlive.org/news/releases/26.12.0/) — aktuelle Version und Sicherheitskorrekturen.",
          "[Manual: installation](https://docs.kdenlive.org/en/getting_started/installation.html) — Systemanforderungen.",
          "[Manual: plugins](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) — Einrichtung von Sprache und Objekterkennung.",
          "[Manual: object mask](https://docs.kdenlive.org/en/effects_and_filters/video_effects/alpha_mask_keying/object_mask.html) — Objektmaske auf Basis von SAM2.",
          "[KDE software privacy policy](https://kde.org/privacypolicy-apps/) — Umgang mit Daten in KDE-Software."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Shotcut](/de/power-local-llm/shotcut-review) — ein weiterer freier Desktop-Editor mit lokaler Spracherkennung.",
          "[DaVinci Resolve Studio](/de/power-local-llm/davinci-resolve-studio-review) — ein kommerzieller Editor mit KI-Funktionen.",
          "[OpenChatCut](/de/power-local-llm/openchatcut-review) — ein Videoeditor, den KI-Agenten steuern.",
          "[FableCut](/de/power-local-llm/fablecut-review) — ein Editor für die Agentensteuerung.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der Katalog für lokale KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Kdenlive : les sous-titres IA exigent des modèles",
    "seoTitle": "Test de Kdenlive : sous-titres IA après installation",
    "intro": "Kdenlive est l’éditeur vidéo libre et open source de la communauté KDE pour Linux, Windows, macOS et BSD. Il peut créer des sous-titres et des masques d’objet sur votre ordinateur. Cet article s’appuie sur le [site de Kdenlive](https://kdenlive.org), ses notes de version, son manuel et la politique de confidentialité de KDE, lus le 25 décembre 2026. PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "Test de Kdenlive : éditeur vidéo GPL gratuit avec transcription locale et masques d’objet. Les deux exigent Python 3 et des modèles à télécharger avant.",
    "twitterDescription": "Kdenlive crée sous-titres et masques en local, mais après installation de Python et de modèles. Ce que dit le manuel avant de commencer.",
    "audience": "Les personnes qui cherchent un éditeur vidéo gratuit et veulent des sous-titres générés sur leur machine.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kdenlive avis",
    "targetKeywords": [
      "kdenlive avis",
      "kdenlive reconnaissance vocale",
      "kdenlive whisper",
      "kdenlive masque objet",
      "montage vidéo gratuit ia locale",
      "kdenlive configuration requise",
      "kdenlive ou shotcut"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kdenlive est un éditeur vidéo gratuit et open source de la communauté KDE avec sous-titres et masquage d’objet par IA locale.** **Aucune de ces fonctions n’est prête après l’installation : selon le manuel, il faut d’abord Python 3, des dépendances et des modèles.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Kdenlive crée-t-il des sous-titres hors ligne ?",
        "answer": "Oui, après configuration. Vous choisissez VOSK ou Whisper, installez les dépendances et téléchargez un modèle ; la reconnaissance tourne alors sur votre ordinateur.",
        "bullets": [
          "Le manuel indique environ 2 Go pour les dépendances de Whisper.",
          "La traduction multilingue avec SeamlessM4T ajoute un téléchargement d’environ 10 Go.",
          "La reconnaissance sur GPU demande une carte compatible CUDA ; le processeur convient aussi."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d'installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que Kdenlive ?",
        "anchor": "what-is"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites par les sources",
        "anchor": "key-features"
      },
      {
        "label": "À qui l’application convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et points non vérifiés",
        "anchor": "limits"
      },
      {
        "label": "Concurrents et alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Questions fréquentes",
        "anchor": "faq"
      },
      {
        "label": "Verdict",
        "anchor": "verdict"
      },
      {
        "label": "Sources",
        "anchor": "sources"
      },
      {
        "label": "À lire aussi",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kdenlive est un éditeur vidéo à timeline avec des aides IA facultatives exécutées sur votre machine."
          },
          {
            "type": "plain-terms",
            "text": "Vous montez vos vidéos comme ailleurs et, après une étape en plus, l’ordinateur rédige les sous-titres ou détoure un objet."
          }
        ],
        "items": [
          "Version actuelle : 26.12.0, annoncée le 15 décembre 2026 ; dernier commit lu le 25 décembre 2026, aucun avertissement d’abandon.",
          "Les notes de version signalent deux failles corrigées : un fichier projet malveillant pouvait causer une perte de données ou exécuter du code ; mettez à jour.",
          "Licence : GPL-3.0 ; téléchargement gratuit, KDE accepte les dons.",
          "Éditeur : la communauté KDE, représentée juridiquement par KDE e.V. en Allemagne."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet article repose sur les pages et le manuel du projet. PromptQuorum n’a pas exécuté Kdenlive : performances et qualité de transcription ne sont pas évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer",
        "content": "**Vérifiez votre système et l’espace disque avant de compter sur les fonctions d’IA.**",
        "items": [
          "Matériel : le [manuel](https://docs.kdenlive.org/en/getting_started/installation.html) indique au moins 4 Go de RAM en SD, 8 Go en HD et 16 Go en 4K.",
          "macOS : la [page de téléchargement](https://kdenlive.org/download/) demande 14.4 ou plus récent, le manuel indique encore 13 ; suivez la page de téléchargement.",
          "Flatpak : le [manuel](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) signale que l’installation des modèles peut échouer dans le bac à sable.",
          "Données : selon la [politique de confidentialité de KDE](https://kde.org/privacypolicy-apps/), ses logiciels ne transmettent en général rien sans action de votre part, par exemple un téléchargement."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qu'est-ce que Kdenlive ?",
        "content": [
          "**Kdenlive est un éditeur non linéaire avec plusieurs pistes, proxys, séquences imbriquées, multicaméra et outils d’étalonnage.** Il s’appuie sur MLT et KDE Frameworks ; le projet annonce une version environ tous les trois mois.",
          "Les parties IA sont des modules facultatifs : reconnaissance vocale avec VOSK ou Whisper et masque d’objet fondé sur le modèle SAM2 de Meta."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Téléchargez le paquet pour votre système sur la page officielle ; aucun compte n’est mentionné.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Windows",
            "Comment l’obtenir": "Installateur ou version autonome, Windows 10 ou plus"
          },
          {
            "Option": "Linux",
            "Comment l’obtenir": "AppImage ou Flatpak sur [Flathub](https://flathub.org/apps/org.kde.kdenlive)"
          },
          {
            "Option": "macOS",
            "Comment l’obtenir": "Téléchargements Apple Silicon et Intel séparés, 14.4 ou plus"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[kdenlive.org](https://kdenlive.org/download/)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[Politique de confidentialité des logiciels KDE](https://kde.org/privacypolicy-apps/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[Miroir KDE sur GitHub](https://github.com/KDE/kdenlive), GPL-3.0"
          }
        ],
        "note": "La version 26.12.0 a été annoncée le 15 décembre 2026. Les versions quotidiennes de la même page servent aux tests et peuvent abîmer des projets."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Tiré des pages du projet et du manuel ; rien n’a été testé.**"
        ],
        "items": [
          "**Montage :** pistes multiples, montage trois points, séquences imbriquées, marqueurs et sauvegardes automatiques.",
          "**Sous-titres :** transcription automatique avec VOSK ou Whisper, et un éditeur de parole qui place des clips sur la timeline.",
          "**Masque d’objet :** choisissez un objet et générez un masque, par exemple pour retirer l’arrière-plan.",
          "**Audio et couleur :** mixeurs, enregistrement de voix off, LUT, forme d’onde et vectorscope.",
          "**Atténuation automatique :** une première version est arrivée avec 26.12.0."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui l’application convient",
        "items": [
          "**Créateurs sans abonnement** voulant une vraie timeline de bureau.",
          "**Personnes ayant besoin de sous-titres sans envoyer leurs vidéos** et acceptant une configuration.",
          "**Utilisateurs de Linux** qui veulent un éditeur du projet KDE."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et points non vérifiés",
        "items": [
          "**Effort de configuration.** Les fonctions d’IA demandent Python et des téléchargements ; les gros modèles prennent du temps.",
          "**Choix du moteur.** Le manuel juge Whisper plus précis que VOSK mais plus lent sur processeur.",
          "**GPU.** La lecture de la timeline utilise le processeur, qui compte donc plus que la carte graphique.",
          "**Non vérifié :** précision de la transcription, qualité des masques et vitesse de rendu."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Shotcut](/fr/power-local-llm/shotcut-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Licence": "GPL-3.0, gratuit",
            "Différence principale": "Transcription intégrée ; la synthèse vocale demande Docker"
          },
          {
            "Application": "[DaVinci Resolve Studio](/fr/power-local-llm/davinci-resolve-studio-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Licence": "Propriétaire, payant",
            "Différence principale": "Éditeur commercial avec étalonnage et IA"
          },
          {
            "Application": "[OpenChatCut](/fr/power-local-llm/openchatcut-review)",
            "Plateformes": "Windows, macOS, Linux",
            "Licence": "AGPL-3.0, freemium",
            "Différence principale": "Montage piloté par un chat ou un agent IA"
          },
          {
            "Application": "[FableCut](/fr/power-local-llm/fablecut-review)",
            "Plateformes": "Navigateur (serveur local)",
            "Licence": "MIT, gratuit",
            "Différence principale": "Éditeur de style navigateur conçu pour les agents"
          }
        ],
        "note": "Kdenlive convient à qui veut un éditeur libre classique. Aucun n’a été comparé par des essais ; vérifiez les conditions sur chaque page produit."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Kdenlive est-il gratuit pour un usage commercial ?",
            "a": "Kdenlive est publié sous GPL-3.0, qui concerne le logiciel. Vérifiez séparément les droits sur les images, la musique et les modèles."
          },
          {
            "q": "La carte graphique peut-elle transcrire ?",
            "a": "Selon le manuel, la reconnaissance sur GPU demande une carte compatible CUDA ; on peut passer du processeur au GPU."
          },
          {
            "q": "Où vont les modèles vocaux ?",
            "a": "Par défaut dans un dossier Kdenlive de votre profil ; un dossier personnalisé est possible dans les réglages."
          },
          {
            "q": "Peut-il traduire les sous-titres ?",
            "a": "Whisper peut traduire vers l’anglais. Les autres langues demandent le module multilingue, qui fonctionne hors ligne après téléchargement selon le manuel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Kdenlive est un éditeur libre abouti dont les outils d’IA gardent vos images sur la machine, au prix d’une configuration et de plusieurs téléchargements. Pour quelques sous-titres rapides, mesurez d’abord l’effort. PromptQuorum ne l’a pas testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Kdenlive downloads](https://kdenlive.org/download/) — versions et plateformes.",
          "[Kdenlive 26.12.0 release notes](https://kdenlive.org/news/releases/26.12.0/) — version actuelle et correctifs de sécurité.",
          "[Manual: installation](https://docs.kdenlive.org/en/getting_started/installation.html) — configuration requise.",
          "[Manual: plugins](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) — mise en place de la parole et de la détection.",
          "[Manual: object mask](https://docs.kdenlive.org/en/effects_and_filters/video_effects/alpha_mask_keying/object_mask.html) — masque d’objet fondé sur SAM2.",
          "[KDE software privacy policy](https://kde.org/privacypolicy-apps/) — traitement des données dans les logiciels KDE."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Shotcut](/fr/power-local-llm/shotcut-review) — un autre éditeur libre avec transcription locale.",
          "[DaVinci Resolve Studio](/fr/power-local-llm/davinci-resolve-studio-review) — un éditeur commercial avec fonctions d’IA.",
          "[OpenChatCut](/fr/power-local-llm/openchatcut-review) — un éditeur vidéo piloté par des agents.",
          "[FableCut](/fr/power-local-llm/fablecut-review) — un éditeur pensé pour les agents.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Kdenlive: los subtítulos IA piden descargas extra",
    "seoTitle": "Análisis de Kdenlive: subtítulos IA tras configurar",
    "intro": "Kdenlive es el editor de vídeo libre y de código abierto de la comunidad KDE para Linux, Windows, macOS y BSD. Puede crear subtítulos y máscaras de objetos en tu propio equipo. Este análisis se basa en la [web de Kdenlive](https://kdenlive.org), sus notas de versión, el manual y la política de privacidad de KDE, leídos el 25 de diciembre de 2026. PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Análisis de Kdenlive: editor de vídeo GPL gratis con transcripción local y máscaras de objetos. Ambas requieren Python 3 y descargar modelos antes.",
    "twitterDescription": "Kdenlive crea subtítulos y máscaras en local, pero tras configurar Python y descargar modelos. Qué dice el manual antes de instalar.",
    "audience": "Quienes buscan un editor de vídeo gratuito y quieren subtítulos generados en su propio equipo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kdenlive análisis",
    "targetKeywords": [
      "kdenlive análisis",
      "kdenlive voz a texto",
      "kdenlive whisper",
      "kdenlive máscara de objeto",
      "editor de vídeo gratis ia local",
      "kdenlive requisitos",
      "kdenlive o shotcut"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kdenlive es un editor de vídeo gratuito y de código abierto de la comunidad KDE con subtítulos y máscaras de objetos por IA local.** **Ninguna de las dos funciona nada más instalarlo: según el manual, primero necesitas Python 3, dependencias y modelos descargados.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Kdenlive crea subtítulos sin conexión?",
        "answer": "Sí, tras configurarlo. Eliges el motor VOSK o Whisper, instalas sus dependencias y descargas un modelo de voz; el reconocimiento se ejecuta en tu equipo.",
        "bullets": [
          "El manual indica unos 2 GB para las dependencias de Whisper.",
          "La traducción multilingüe con SeamlessM4T suma una descarga de unos 10 GB.",
          "El reconocimiento por GPU necesita una tarjeta con CUDA; la CPU también sirve."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Kdenlive?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones que describen las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y lo que no pudimos verificar",
        "anchor": "limits"
      },
      {
        "label": "Competidores y alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Preguntas frecuentes",
        "anchor": "faq"
      },
      {
        "label": "Veredicto",
        "anchor": "verdict"
      },
      {
        "label": "Fuentes",
        "anchor": "sources"
      },
      {
        "label": "Lecturas relacionadas",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kdenlive es un editor de vídeo con línea de tiempo y ayudas de IA opcionales que se ejecutan en tu equipo."
          },
          {
            "type": "plain-terms",
            "text": "Montas vídeo como en cualquier editor y, tras un paso extra, el ordenador escribe subtítulos o recorta un objeto."
          }
        ],
        "items": [
          "Versión actual: 26.12.0, anunciada el 15 de diciembre de 2026; el último commit leído es del 25 de diciembre de 2026, sin aviso de abandono.",
          "Las notas citan dos fallos de seguridad corregidos: un archivo de proyecto malicioso podía causar pérdida de datos o ejecutar código; actualiza instalaciones antiguas.",
          "Licencia: GPL-3.0; la descarga es gratuita y KDE acepta donaciones.",
          "Responsable: la comunidad KDE, representada legalmente por KDE e.V. en Alemania."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se apoya en las páginas y el manual del proyecto. PromptQuorum no ejecutó Kdenlive: no valora rendimiento ni calidad de transcripción."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Comprueba tu sistema y el espacio en disco antes de contar con las funciones de IA.**",
        "items": [
          "Hardware: el [manual](https://docs.kdenlive.org/en/getting_started/installation.html) indica al menos 4 GB de RAM para SD, 8 GB para HD y 16 GB para 4K.",
          "macOS: la [página de descargas](https://kdenlive.org/download/) pide 14.4 o posterior, mientras el manual aún dice 13; haz caso a la página de descargas.",
          "Flatpak: el [manual](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) advierte que instalar modelos puede fallar en el entorno aislado.",
          "Datos: según la [política de privacidad de KDE](https://kde.org/privacypolicy-apps/), su software en general no transmite nada sin una acción tuya, como descargar contenido."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es Kdenlive?",
        "content": [
          "**Kdenlive es un editor no lineal con varias pistas, proxys, secuencias anidadas, multicámara y herramientas de color.** Se basa en MLT y KDE Frameworks, y el proyecto habla de una versión cada tres meses aproximadamente.",
          "Las partes de IA son complementos opcionales: reconocimiento de voz con VOSK o Whisper y máscaras de objetos basadas en el modelo SAM2 de Meta."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Descarga el paquete de tu sistema en la página oficial; no se menciona ninguna cuenta.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Windows",
            "Cómo conseguirlo": "Instalador o versión portátil, Windows 10 o posterior"
          },
          {
            "Opción": "Linux",
            "Cómo conseguirlo": "AppImage o Flatpak en [Flathub](https://flathub.org/apps/org.kde.kdenlive)"
          },
          {
            "Opción": "macOS",
            "Cómo conseguirlo": "Descargas separadas para Apple Silicon e Intel, 14.4 o posterior"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[kdenlive.org](https://kdenlive.org/download/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "[Política de privacidad del software de KDE](https://kde.org/privacypolicy-apps/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[Espejo de KDE en GitHub](https://github.com/KDE/kdenlive), GPL-3.0"
          }
        ],
        "note": "La versión 26.12.0 se anunció el 15 de diciembre de 2026. Las compilaciones diarias de la misma página son para pruebas y pueden dañar proyectos."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describen las fuentes",
        "content": [
          "**Tomado de las páginas y el manual del proyecto; nada se ha probado.**"
        ],
        "items": [
          "**Edición:** varias pistas, edición a tres puntos, secuencias anidadas, marcadores y copias automáticas.",
          "**Subtítulos:** transcripción automática con VOSK o Whisper y un editor de voz que coloca clips en la línea de tiempo.",
          "**Máscara de objeto:** selecciona un objeto y genera una máscara, por ejemplo para quitar el fondo.",
          "**Audio y color:** mezcladores, grabación de voz en off, LUT, forma de onda y vectorscopio.",
          "**Atenuación automática:** una primera versión llegó con 26.12.0."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Creadores sin suscripciones** que quieren una línea de tiempo de escritorio completa.",
          "**Quien necesita subtítulos sin subir el material** y acepta configurarlo.",
          "**Usuarios de Linux** que quieren un editor del proyecto KDE."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y lo que no pudimos verificar",
        "items": [
          "**Esfuerzo de configuración.** Las funciones de IA requieren Python y descargas; los modelos grandes tardan.",
          "**Elección de motor.** El manual considera Whisper más preciso que VOSK pero más lento en CPU.",
          "**GPU.** La reproducción de la línea de tiempo usa la CPU, que pesa más que la tarjeta gráfica.",
          "**Sin verificar:** precisión de la transcripción, calidad de las máscaras y velocidad de renderizado."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Shotcut](/es/power-local-llm/shotcut-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licencia": "GPL-3.0, gratis",
            "Diferencia principal": "Transcripción integrada; la voz sintética requiere Docker"
          },
          {
            "Aplicación": "[DaVinci Resolve Studio](/es/power-local-llm/davinci-resolve-studio-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licencia": "Propietario, de pago",
            "Diferencia principal": "Editor comercial con color e IA"
          },
          {
            "Aplicación": "[OpenChatCut](/es/power-local-llm/openchatcut-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licencia": "AGPL-3.0, freemium",
            "Diferencia principal": "Edición guiada por un chat o agente de IA"
          },
          {
            "Aplicación": "[FableCut](/es/power-local-llm/fablecut-review)",
            "Plataformas": "Navegador (servidor local)",
            "Licencia": "MIT, gratis",
            "Diferencia principal": "Editor tipo navegador pensado para agentes"
          }
        ],
        "note": "Kdenlive encaja si quieres un editor libre clásico. No se han probado entre sí; consulta las condiciones en cada página de producto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis para trabajos comerciales?",
            "a": "Kdenlive se publica con GPL-3.0, que afecta al software. Revisa aparte los derechos del material, la música y los modelos."
          },
          {
            "q": "¿Puede transcribir con la tarjeta gráfica?",
            "a": "Según el manual, el reconocimiento por GPU necesita CUDA; puedes alternar entre CPU y GPU."
          },
          {
            "q": "¿Dónde se guardan los modelos de voz?",
            "a": "Por defecto en una carpeta de Kdenlive de tu perfil; en los ajustes puedes elegir otra."
          },
          {
            "q": "¿Puede traducir subtítulos?",
            "a": "Whisper puede traducir al inglés. Otros idiomas requieren el complemento multilingüe, que según el manual funciona sin conexión tras descargarlo."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Kdenlive es un editor libre maduro cuyas herramientas de IA dejan el material en tu equipo, a cambio de configurarlo y descargar varios componentes. Si solo quieres subtítulos rápidos, valora antes el esfuerzo. PromptQuorum no lo ha probado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Kdenlive downloads](https://kdenlive.org/download/) — versiones y plataformas.",
          "[Kdenlive 26.12.0 release notes](https://kdenlive.org/news/releases/26.12.0/) — versión actual y correcciones de seguridad.",
          "[Manual: installation](https://docs.kdenlive.org/en/getting_started/installation.html) — requisitos del sistema.",
          "[Manual: plugins](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) — configuración de voz y detección.",
          "[Manual: object mask](https://docs.kdenlive.org/en/effects_and_filters/video_effects/alpha_mask_keying/object_mask.html) — máscara de objetos basada en SAM2.",
          "[KDE software privacy policy](https://kde.org/privacypolicy-apps/) — tratamiento de datos en el software de KDE."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Shotcut](/es/power-local-llm/shotcut-review) — otro editor libre con transcripción local.",
          "[DaVinci Resolve Studio](/es/power-local-llm/davinci-resolve-studio-review) — un editor comercial con funciones de IA.",
          "[OpenChatCut](/es/power-local-llm/openchatcut-review) — un editor de vídeo guiado por agentes.",
          "[FableCut](/es/power-local-llm/fablecut-review) — un editor pensado para agentes.",
          "[Directorio de software LLM local](/es/directory) — el catálogo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Kdenlive: legendas com IA exigem downloads extras",
    "seoTitle": "Análise do Kdenlive: legendas com IA após ajustes",
    "intro": "O Kdenlive é o editor de vídeo livre e de código aberto da comunidade KDE para Linux, Windows, macOS e BSD. Ele cria legendas e máscaras de objetos no seu computador. Esta análise usa o [site do Kdenlive](https://kdenlive.org), as notas de versão, o manual e a política de privacidade do KDE, lidos em 25 de dezembro de 2026. A PromptQuorum não o instalou nem testou.",
    "metaDescription": "Análise do Kdenlive: editor de vídeo GPL gratuito com transcrição local e máscaras de objetos. As duas funções exigem Python 3 e baixar modelos antes.",
    "twitterDescription": "O Kdenlive cria legendas e máscaras localmente, mas só depois de configurar o Python e baixar modelos. O que o manual diz antes.",
    "audience": "Quem procura um editor de vídeo gratuito e quer legendas geradas no próprio computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kdenlive análise",
    "targetKeywords": [
      "kdenlive análise",
      "kdenlive fala para texto",
      "kdenlive whisper",
      "kdenlive máscara de objeto",
      "editor de vídeo grátis ia local",
      "kdenlive requisitos",
      "kdenlive ou shotcut"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Kdenlive é um editor de vídeo gratuito e de código aberto da comunidade KDE com legendas e máscaras de objetos por IA local.** **Nenhum dos dois funciona logo após instalar: segundo o manual, primeiro é preciso Python 3, dependências e modelos baixados.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Kdenlive cria legendas sem internet?",
        "answer": "Sim, depois de configurado. Você escolhe VOSK ou Whisper, instala as dependências e baixa um modelo de voz; o reconhecimento roda no seu computador.",
        "bullets": [
          "O manual cita cerca de 2 GB para as dependências do Whisper.",
          "A tradução multilíngue com SeamlessM4T é outro download de cerca de 10 GB.",
          "O reconhecimento por GPU exige placa de vídeo com CUDA; a CPU também funciona."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Kdenlive?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos descritos nas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e o que não verificamos",
        "anchor": "limits"
      },
      {
        "label": "Concorrentes e alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Perguntas frequentes",
        "anchor": "faq"
      },
      {
        "label": "Veredito",
        "anchor": "verdict"
      },
      {
        "label": "Fontes",
        "anchor": "sources"
      },
      {
        "label": "Leitura relacionada",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Kdenlive é um editor de vídeo com linha do tempo e recursos opcionais de IA que rodam no seu computador."
          },
          {
            "type": "plain-terms",
            "text": "Você edita vídeos como em qualquer editor e, após uma etapa extra, o computador escreve legendas ou recorta um objeto."
          }
        ],
        "items": [
          "Versão atual: 26.12.0, anunciada em 15 de dezembro de 2026; o último commit lido é de 25 de dezembro de 2026, sem aviso de abandono.",
          "As notas relatam duas falhas de segurança corrigidas: um arquivo de projeto malicioso podia causar perda de dados ou executar código; atualize instalações antigas.",
          "Licença: GPL-3.0; o download é gratuito e o KDE aceita doações.",
          "Responsável: a comunidade KDE, representada legalmente pela KDE e.V. na Alemanha."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia nas páginas e no manual do projeto. A PromptQuorum não executou o Kdenlive e não avalia desempenho nem qualidade da transcrição."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Confira seu sistema e o espaço em disco antes de contar com os recursos de IA.**",
        "items": [
          "Hardware: o [manual](https://docs.kdenlive.org/en/getting_started/installation.html) cita pelo menos 4 GB de RAM para SD, 8 GB para HD e 16 GB para 4K.",
          "macOS: a [página de download](https://kdenlive.org/download/) pede 14.4 ou mais recente, mas o manual ainda diz 13; siga a página de download.",
          "Flatpak: o [manual](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) avisa que instalar modelos pode falhar no ambiente isolado.",
          "Dados: segundo a [política de privacidade do KDE](https://kde.org/privacypolicy-apps/), seus programas em geral não transmitem nada sem uma ação sua, como baixar conteúdo."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o Kdenlive?",
        "content": [
          "**O Kdenlive é um editor não linear com várias trilhas, proxies, sequências aninhadas, multicâmera e ferramentas de cor.** Ele usa o MLT e o KDE Frameworks, e o projeto fala em uma versão a cada três meses, aproximadamente.",
          "As partes de IA são complementos opcionais: reconhecimento de fala com VOSK ou Whisper e máscara de objetos baseada no modelo SAM2 da Meta."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Baixe o pacote do seu sistema na página oficial; nenhuma conta é mencionada.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Windows",
            "Como obter": "Instalador ou versão portátil, Windows 10 ou mais recente"
          },
          {
            "Opção": "Linux",
            "Como obter": "AppImage ou Flatpak no [Flathub](https://flathub.org/apps/org.kde.kdenlive)"
          },
          {
            "Opção": "macOS",
            "Como obter": "Downloads separados para Apple Silicon e Intel, 14.4 ou mais recente"
          },
          {
            "Opção": "Site",
            "Como obter": "[kdenlive.org](https://kdenlive.org/download/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Política de privacidade dos programas KDE](https://kde.org/privacypolicy-apps/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[Espelho do KDE no GitHub](https://github.com/KDE/kdenlive), GPL-3.0"
          }
        ],
        "note": "A versão 26.12.0 foi anunciada em 15 de dezembro de 2026. As compilações diárias da mesma página servem para testes e podem danificar projetos."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos nas fontes",
        "content": [
          "**Retirado das páginas e do manual do projeto; nada foi testado.**"
        ],
        "items": [
          "**Edição:** várias trilhas, edição de três pontos, sequências aninhadas, marcadores e backups automáticos.",
          "**Legendas:** transcrição automática com VOSK ou Whisper e um editor de fala que coloca clipes na linha do tempo.",
          "**Máscara de objeto:** selecione um objeto e gere uma máscara, por exemplo para remover o fundo.",
          "**Áudio e cor:** mixers, gravação de narração, LUTs, forma de onda e vetorscópio.",
          "**Atenuação automática:** uma primeira versão chegou com a 26.12.0."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Criadores sem assinaturas** que querem uma linha do tempo completa no desktop.",
          "**Quem precisa de legendas sem enviar o material** e aceita configurar.",
          "**Usuários de Linux** que querem um editor do projeto KDE."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e o que não verificamos",
        "items": [
          "**Trabalho de configuração.** Os recursos de IA exigem Python e downloads; modelos grandes demoram.",
          "**Escolha do motor.** O manual considera o Whisper mais preciso que o VOSK, porém mais lento na CPU.",
          "**GPU.** A reprodução da linha do tempo usa a CPU, que pesa mais que a placa de vídeo.",
          "**Não verificado:** precisão da transcrição, qualidade das máscaras e velocidade de renderização."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Shotcut](/pt/power-local-llm/shotcut-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licença": "GPL-3.0, grátis",
            "Principal diferença": "Transcrição integrada; a voz sintética exige Docker"
          },
          {
            "Aplicativo": "[DaVinci Resolve Studio](/pt/power-local-llm/davinci-resolve-studio-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Licença": "Proprietário, pago",
            "Principal diferença": "Editor comercial com cor e IA"
          },
          {
            "Aplicativo": "[OpenChatCut](/pt/power-local-llm/openchatcut-review)",
            "Plataformas": "Windows, macOS, Linux",
            "Licença": "AGPL-3.0, freemium",
            "Principal diferença": "Edição guiada por chat ou agente de IA"
          },
          {
            "Aplicativo": "[FableCut](/pt/power-local-llm/fablecut-review)",
            "Plataformas": "Navegador (servidor local)",
            "Licença": "MIT, grátis",
            "Principal diferença": "Editor estilo navegador feito para agentes"
          }
        ],
        "note": "O Kdenlive serve para quem quer um editor livre clássico. Eles não foram testados lado a lado; confira os termos na página de cada produto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "É gratuito para trabalho comercial?",
            "a": "O Kdenlive é publicado sob a GPL-3.0, que trata do software. Confira à parte os direitos do material, das músicas e dos modelos."
          },
          {
            "q": "A placa de vídeo pode transcrever?",
            "a": "Segundo o manual, o reconhecimento por GPU exige CUDA; dá para alternar entre CPU e GPU."
          },
          {
            "q": "Onde ficam os modelos de voz?",
            "a": "Por padrão em uma pasta do Kdenlive no seu perfil; nas configurações é possível escolher outra."
          },
          {
            "q": "Ele traduz legendas?",
            "a": "O Whisper traduz para o inglês. Outros idiomas exigem o complemento multilíngue, que segundo o manual funciona offline depois de baixado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Kdenlive é um editor livre maduro cujas ferramentas de IA mantêm o material no seu computador, ao custo de configuração e vários downloads. Se você só quer legendas rápidas, avalie o esforço antes. A PromptQuorum não o testou."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Kdenlive downloads](https://kdenlive.org/download/) — versões e plataformas.",
          "[Kdenlive 26.12.0 release notes](https://kdenlive.org/news/releases/26.12.0/) — versão atual e correções de segurança.",
          "[Manual: installation](https://docs.kdenlive.org/en/getting_started/installation.html) — requisitos de sistema.",
          "[Manual: plugins](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) — configuração de fala e detecção.",
          "[Manual: object mask](https://docs.kdenlive.org/en/effects_and_filters/video_effects/alpha_mask_keying/object_mask.html) — máscara de objeto baseada no SAM2.",
          "[KDE software privacy policy](https://kde.org/privacypolicy-apps/) — tratamento de dados nos programas KDE."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Shotcut](/pt/power-local-llm/shotcut-review) — outro editor livre com transcrição local.",
          "[DaVinci Resolve Studio](/pt/power-local-llm/davinci-resolve-studio-review) — um editor comercial com recursos de IA.",
          "[OpenChatCut](/pt/power-local-llm/openchatcut-review) — um editor de vídeo guiado por agentes.",
          "[FableCut](/pt/power-local-llm/fablecut-review) — um editor pensado para agentes.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Kdenliveレビュー：AI字幕は追加導入が必要",
    "seoTitle": "Kdenliveレビュー：AI字幕は追加導入が必要",
    "intro": "Kdenliveは、KDEコミュニティが開発するLinux・Windows・macOS・BSD向けの無料オープンソース動画編集ソフトです。字幕やオブジェクトマスクを自分のPC上で作成できます。本記事は[Kdenlive公式サイト](https://kdenlive.org)、リリースノート、マニュアル、KDEのプライバシーポリシーを2026年12月25日に読んで作成しました。PromptQuorumは導入も検証もしていません。",
    "metaDescription": "Kdenliveレビュー。GPLの無料動画編集ソフトで、ローカルの音声認識とオブジェクトマスクに対応します。ただし利用前にPython 3と追加のモデルのダウンロードが必要です。",
    "twitterDescription": "Kdenliveは字幕とマスクをローカルで生成できますが、Pythonの準備とモデルの取得が先に必要です。導入前に確認すべき点をまとめました。",
    "audience": "無料のデスクトップ動画編集ソフトを探し、字幕を自分のPCで生成したい人。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kdenlive レビュー",
    "targetKeywords": [
      "kdenlive レビュー",
      "kdenlive 音声認識",
      "kdenlive whisper",
      "kdenlive オブジェクトマスク",
      "無料 動画編集 ローカルAI",
      "kdenlive 動作環境",
      "kdenlive shotcut 違い"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kdenliveは、ローカルAIの字幕作成とオブジェクトマスクを備えた、KDEコミュニティの無料オープンソース動画編集ソフトです。** **どちらもインストール直後には使えません。マニュアルによると、まずPython 3と依存関係、モデルの取得が必要です。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Kdenliveはオフラインで字幕を作れますか",
        "answer": "設定後は可能です。VOSKかWhisperを選び、依存関係を入れて音声モデルを取得すると、認識はPC上で実行されます。",
        "bullets": [
          "マニュアルではWhisperの依存関係は約2GBです。",
          "SeamlessM4Tによる多言語翻訳はさらに約10GBのダウンロードです。",
          "GPUでの認識にはCUDA対応カードが必要で、CPUでも動きます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Kdenliveとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源が示す機能",
        "anchor": "key-features"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "制約と未確認の点",
        "anchor": "limits"
      },
      {
        "label": "競合と代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "評価",
        "anchor": "verdict"
      },
      {
        "label": "情報源",
        "anchor": "sources"
      },
      {
        "label": "関連記事",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kdenliveはタイムライン型の動画編集ソフトで、任意のAI機能が自分のPCで動きます。"
          },
          {
            "type": "plain-terms",
            "text": "通常の編集に加え、追加の準備をすれば字幕の自動作成や被写体の切り抜きができます。"
          }
        ],
        "items": [
          "最新版は2026年12月15日発表の26.12.0で、確認した最後のコミットは2026年12月25日のため、更新停止の警告は対象外です。",
          "リリースノートによると、悪意あるプロジェクトファイルでデータ消失やコード実行が起き得る2件の脆弱性が修正されました。古い版は更新してください。",
          "ライセンスはGPL-3.0で無料です。KDEは寄付を受け付けています。",
          "提供元はKDEコミュニティで、法的にはドイツのKDE e.V.が代表します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事はプロジェクトのページとマニュアルに基づきます。PromptQuorumは実行していないため、性能と認識精度は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "content": "**AI機能を当てにする前に、OSと空き容量を確認してください。**",
        "items": [
          "ハードウェア：[マニュアル](https://docs.kdenlive.org/en/getting_started/installation.html)はSDで4GB、HDで8GB、4Kで16GB以上のRAMを挙げています。",
          "macOS：[ダウンロードページ](https://kdenlive.org/download/)は14.4以降としていますが、マニュアルには13とあります。ダウンロードページに従ってください。",
          "Flatpak：[マニュアル](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html)は、サンドボックス内でモデル導入に失敗する場合があると注意しています。",
          "データ：[KDEのプライバシーポリシー](https://kde.org/privacypolicy-apps/)は、ダウンロードなど利用者の操作がない限り、原則として情報を送信しないとしています。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Kdenliveとは",
        "content": [
          "**Kdenliveは、複数トラック、プロキシ、入れ子シーケンス、マルチカム、カラー機能を備えたノンリニア編集ソフトです。** MLTとKDE Frameworksを基盤とし、約3か月ごとにリリースされるとされます。",
          "AI部分は任意のプラグインで、VOSKまたはWhisperによる音声認識と、MetaのSAM2モデルによるオブジェクトマスクです。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**公式ページからOSに合うファイルを取得します。アカウント登録の記載はありません。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Windows",
            "入手方法": "インストーラー版またはスタンドアロン版、Windows 10以降"
          },
          {
            "項目": "Linux",
            "入手方法": "AppImageまたは[Flathub](https://flathub.org/apps/org.kde.kdenlive)のFlatpak"
          },
          {
            "項目": "macOS",
            "入手方法": "Apple SiliconとIntelで別々、14.4以降"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[kdenlive.org](https://kdenlive.org/download/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[KDEソフトウェアのプライバシーポリシー](https://kde.org/privacypolicy-apps/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHubのKDEミラー](https://github.com/KDE/kdenlive)、GPL-3.0"
          }
        ],
        "note": "26.12.0は2026年12月15日に発表されました。同じページの日次ビルドは検証用で、プロジェクトが壊れる恐れがあります。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源が示す機能",
        "content": [
          "**以下は公式ページとマニュアルの内容で、検証はしていません。**"
        ],
        "items": [
          "**編集**：複数トラック、3点編集、入れ子シーケンス、マーカー、自動バックアップ。",
          "**字幕**：VOSKまたはWhisperでの自動文字起こしと、書き起こしからクリップを配置する音声エディター。",
          "**オブジェクトマスク**：被写体を選んでマスクを生成し、背景の除去などに使います。",
          "**音声と色**：ミキサー、ナレーション録音、LUT、波形とベクトルスコープ。",
          "**オートダッキング**：26.12.0で初期版が追加されました。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**サブスクリプションを避けたい制作者**で、本格的なタイムラインが必要な人。",
          "**素材をアップロードせずに字幕が欲しい人**で、設定の手間を受け入れられる場合。",
          "**Linuxユーザー**でKDEの編集ソフトを使いたい人。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "制約と未確認の点",
        "items": [
          "**準備の手間**：AI機能はPythonと各種ダウンロードが必要で、大きなモデルは時間がかかります。",
          "**エンジンの選択**：マニュアルはWhisperをVOSKより高精度だがCPUでは遅いとしています。",
          "**GPU**：タイムライン再生はCPUを使うため、グラフィックボードよりCPU性能が重要です。",
          "**未確認**：認識精度、マスク品質、書き出し速度。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Shotcut](/ja/power-local-llm/shotcut-review)",
            "対応環境": "Windows、macOS、Linux",
            "ライセンス": "GPL-3.0・無料",
            "主な違い": "音声認識を内蔵。読み上げはDockerが必要"
          },
          {
            "アプリ": "[DaVinci Resolve Studio](/ja/power-local-llm/davinci-resolve-studio-review)",
            "対応環境": "macOS、Windows、Linux",
            "ライセンス": "独占的・有料",
            "主な違い": "カラーとAI機能を持つ商用編集ソフト"
          },
          {
            "アプリ": "[OpenChatCut](/ja/power-local-llm/openchatcut-review)",
            "対応環境": "Windows、macOS、Linux",
            "ライセンス": "AGPL-3.0・フリーミアム",
            "主な違い": "AIチャットやエージェントで編集"
          },
          {
            "アプリ": "[FableCut](/ja/power-local-llm/fablecut-review)",
            "対応環境": "ブラウザ（ローカルサーバー）",
            "ライセンス": "MIT・無料",
            "主な違い": "エージェント操作向けのブラウザ風エディター"
          }
        ],
        "note": "定番の無料編集ソフトが欲しい人にはKdenliveが向きます。相互比較の検証はしていないため、条件は各製品ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "商用利用も無料ですか",
            "a": "KdenliveはGPL-3.0で、これはソフトウェアに関する条件です。素材・音楽・モデルの権利は別途確認してください。"
          },
          {
            "q": "GPUで文字起こしできますか",
            "a": "マニュアルによるとGPU認識はCUDA対応が必要で、CPUとGPUを切り替えられます。"
          },
          {
            "q": "音声モデルはどこに保存されますか",
            "a": "初期設定ではユーザープロファイル内のKdenliveフォルダーで、設定から変更できます。"
          },
          {
            "q": "字幕の翻訳はできますか",
            "a": "Whisperは英語へ翻訳できます。他言語は多言語アドオンが必要で、取得後はオフラインで動くとされます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": "KdenliveはAI処理でも素材がPCに残る、成熟した無料編集ソフトです。代わりに準備と複数のダウンロードが必要です。手早く字幕だけ欲しい場合は、先に手間を確認してください。PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Kdenlive downloads](https://kdenlive.org/download/) — 版と対応OS。",
          "[Kdenlive 26.12.0 release notes](https://kdenlive.org/news/releases/26.12.0/) — 最新版とセキュリティ修正。",
          "[Manual: installation](https://docs.kdenlive.org/en/getting_started/installation.html) — システム要件。",
          "[Manual: plugins](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) — 音声認識と物体検出の設定。",
          "[Manual: object mask](https://docs.kdenlive.org/en/effects_and_filters/video_effects/alpha_mask_keying/object_mask.html) — SAM2によるオブジェクトマスク。",
          "[KDE software privacy policy](https://kde.org/privacypolicy-apps/) — KDEソフトウェアのデータの扱い。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Shotcut](/ja/power-local-llm/shotcut-review) — ローカル音声認識を備えた別の無料エディター。",
          "[DaVinci Resolve Studio](/ja/power-local-llm/davinci-resolve-studio-review) — AI機能を持つ商用エディター。",
          "[OpenChatCut](/ja/power-local-llm/openchatcut-review) — AIエージェントで操作する動画編集ソフト。",
          "[FableCut](/ja/power-local-llm/fablecut-review) — エージェント操作向けに設計されたエディター。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Kdenlive 评测：AI 字幕需额外下载模型",
    "seoTitle": "Kdenlive 评测：AI 字幕需额外下载模型",
    "intro": "Kdenlive 是 KDE 社区开发的免费开源视频剪辑软件，支持 Linux、Windows、macOS 和 BSD，可在您自己的电脑上生成字幕和物体蒙版。本文依据 [Kdenlive 官网](https://kdenlive.org)、发布说明、手册和 KDE 隐私政策撰写，均于 2026 年 12 月 25 日阅读。PromptQuorum 未安装或测试过它。",
    "metaDescription": "Kdenlive 评测：免费 GPL 视频剪辑软件，支持本地语音转文字和物体蒙版。两项功能都需要先安装 Python 3 并单独下载依赖和模型，安装后并不能立即使用，部分下载体积达数 GB。",
    "twitterDescription": "Kdenlive 能在本地生成字幕和蒙版，但要先配置 Python 并下载模型。安装前手册需要了解的要点。",
    "audience": "想找免费桌面剪辑软件、并希望在本机生成字幕的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kdenlive 评测",
    "targetKeywords": [
      "kdenlive 评测",
      "kdenlive 语音转文字",
      "kdenlive whisper",
      "kdenlive 物体蒙版",
      "免费视频剪辑 本地AI",
      "kdenlive 系统要求",
      "kdenlive 和 shotcut 区别"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kdenlive 是 KDE 社区的免费开源视频剪辑软件，带本地 AI 字幕和物体蒙版功能。** **两者安装后都不能直接使用：手册说明需要先装 Python 3、依赖包并下载模型。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Kdenlive 能离线生成字幕吗？",
        "answer": "可以，配置之后即可。选择 VOSK 或 Whisper，安装依赖并下载语音模型，识别便在您的电脑上运行。",
        "bullets": [
          "手册称 Whisper 依赖约需下载 2GB。",
          "SeamlessM4T 多语言翻译另需约 10GB。",
          "GPU 识别需要支持 CUDA 的显卡，CPU 也可使用。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 Kdenlive？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料中描述的功能",
        "anchor": "key-features"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "局限与未能核实的内容",
        "anchor": "limits"
      },
      {
        "label": "竞品与替代方案",
        "anchor": "vs-alternatives"
      },
      {
        "label": "常见问题",
        "anchor": "faq"
      },
      {
        "label": "结论",
        "anchor": "verdict"
      },
      {
        "label": "资料来源",
        "anchor": "sources"
      },
      {
        "label": "相关阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kdenlive 是带时间线的视频剪辑软件，可选的 AI 功能在本机运行。"
          },
          {
            "type": "plain-terms",
            "text": "像普通剪辑软件一样剪视频，多做一步配置后，电脑就能写字幕或抠出物体。"
          }
        ],
        "items": [
          "当前版本 26.12.0，2026 年 12 月 15 日发布；读到的最后一次提交在 2026 年 12 月 25 日，因此不适用停更警告。",
          "发布说明称修复了两个安全问题：打开恶意工程文件可能导致数据丢失或代码执行，请更新旧版本。",
          "许可证为 GPL-3.0，免费下载，KDE 接受捐助。",
          "发布方为 KDE 社区，法律上由德国的 KDE e.V. 代表。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文基于项目页面和手册。PromptQuorum 未运行 Kdenlive，因此不评价性能和识别质量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "content": "**指望 AI 功能之前，先确认系统版本和磁盘空间。**",
        "items": [
          "硬件：[手册](https://docs.kdenlive.org/en/getting_started/installation.html)列出标清至少 4GB 内存，高清 8GB，4K 16GB。",
          "macOS：[下载页](https://kdenlive.org/download/)要求 14.4 或更高，手册仍写 13；请以下载页为准。",
          "Flatpak：[手册](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html)提醒沙盒环境中安装模型可能失败。",
          "数据：[KDE 隐私政策](https://kde.org/privacypolicy-apps/)称其软件一般只在您操作时传输信息，例如下载内容。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "什么是 Kdenlive？",
        "content": [
          "**Kdenlive 是非线性剪辑软件，支持多轨道、代理文件、嵌套序列、多机位和调色工具。** 它基于 MLT 和 KDE Frameworks，项目称约每三个月发布一版。",
          "AI 部分是可选插件：VOSK 或 Whisper 语音识别，以及基于 Meta SAM2 模型的物体蒙版。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从官方页面下载对应系统的安装包，未提及需要账号。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Windows",
            "获取方式": "安装版或独立版，Windows 10 或更高"
          },
          {
            "项目": "Linux",
            "获取方式": "AppImage 或 [Flathub](https://flathub.org/apps/org.kde.kdenlive) 上的 Flatpak"
          },
          {
            "项目": "macOS",
            "获取方式": "Apple 芯片与 Intel 分别下载，14.4 或更高"
          },
          {
            "项目": "官网",
            "获取方式": "[kdenlive.org](https://kdenlive.org/download/)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[KDE 软件隐私政策](https://kde.org/privacypolicy-apps/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub 上的 KDE 镜像](https://github.com/KDE/kdenlive)，GPL-3.0"
          }
        ],
        "note": "26.12.0 于 2026 年 12 月 15 日发布。同一页面的每日构建仅供测试，可能损坏工程文件。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中描述的功能",
        "content": [
          "**以下来自项目页面和手册，均未测试。**"
        ],
        "items": [
          "**剪辑**：多轨道、三点剪辑、嵌套序列、标记和自动备份。",
          "**字幕**：用 VOSK 或 Whisper 自动转写，语音编辑器可按文字稿向时间线添加片段。",
          "**物体蒙版**：选中物体生成蒙版，可用于去除背景。",
          "**音频与色彩**：混音器、旁白录音、LUT、波形图和矢量示波器。",
          "**自动闪避**：26.12.0 加入了初步版本。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**不想订阅**、需要完整桌面时间线的创作者。",
          "**不想上传素材又需要字幕**、愿意做配置的用户。",
          "**想用 KDE 项目剪辑软件的 Linux 用户**。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "局限与未能核实的内容",
        "items": [
          "**配置成本**：AI 功能依赖 Python 和多次下载，大模型耗时较长。",
          "**引擎选择**：手册称 Whisper 比 VOSK 更准确，但在 CPU 上更慢。",
          "**显卡作用有限**：时间线回放使用 CPU，处理器性能更重要。",
          "**未核实**：识别准确率、蒙版质量和渲染速度。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Shotcut](/zh/power-local-llm/shotcut-review)",
            "平台": "Windows、macOS、Linux",
            "许可证": "GPL-3.0，免费",
            "主要区别": "内置语音转文字；语音合成需要 Docker"
          },
          {
            "应用": "[DaVinci Resolve Studio](/zh/power-local-llm/davinci-resolve-studio-review)",
            "平台": "macOS、Windows、Linux",
            "许可证": "专有，付费",
            "主要区别": "带调色和 AI 工具的商业软件"
          },
          {
            "应用": "[OpenChatCut](/zh/power-local-llm/openchatcut-review)",
            "平台": "Windows、macOS、Linux",
            "许可证": "AGPL-3.0，免费增值",
            "主要区别": "用 AI 对话或智能体剪辑"
          },
          {
            "应用": "[FableCut](/zh/power-local-llm/fablecut-review)",
            "平台": "浏览器（本地服务器）",
            "许可证": "MIT，免费",
            "主要区别": "面向智能体控制的浏览器风格编辑器"
          }
        ],
        "note": "想要传统免费剪辑软件时适合选 Kdenlive。以上产品未做对比测试，请在各产品页面核对条款。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "商用是否免费？",
            "a": "Kdenlive 以 GPL-3.0 发布，该许可针对软件本身。素材、音乐和模型的权利需另行确认。"
          },
          {
            "q": "能用显卡做转写吗？",
            "a": "手册称 GPU 识别需要支持 CUDA，可在 CPU 与 GPU 间切换。"
          },
          {
            "q": "语音模型存在哪里？",
            "a": "默认在用户目录下的 Kdenlive 文件夹，可在设置中指定其他位置。"
          },
          {
            "q": "能翻译字幕吗？",
            "a": "Whisper 可翻译成英语；其他语言需要多语言组件，手册称下载后可离线运行。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Kdenlive 是一款成熟的免费剪辑软件，AI 工具让素材留在本机，代价是需要配置和多次下载。如果只想快速加字幕，请先掂量配置工作。PromptQuorum 未测试过它。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Kdenlive downloads](https://kdenlive.org/download/) — 版本与平台。",
          "[Kdenlive 26.12.0 release notes](https://kdenlive.org/news/releases/26.12.0/) — 当前版本及安全修复。",
          "[Manual: installation](https://docs.kdenlive.org/en/getting_started/installation.html) — 系统要求。",
          "[Manual: plugins](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) — 语音与物体检测配置。",
          "[Manual: object mask](https://docs.kdenlive.org/en/effects_and_filters/video_effects/alpha_mask_keying/object_mask.html) — 基于 SAM2 的物体蒙版。",
          "[KDE software privacy policy](https://kde.org/privacypolicy-apps/) — KDE 软件的数据处理方式。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Shotcut](/zh/power-local-llm/shotcut-review) — 另一款带本地语音转文字的免费剪辑软件。",
          "[DaVinci Resolve Studio](/zh/power-local-llm/davinci-resolve-studio-review) — 带 AI 功能的商业剪辑软件。",
          "[OpenChatCut](/zh/power-local-llm/openchatcut-review) — 由智能体操控的视频编辑器。",
          "[FableCut](/zh/power-local-llm/fablecut-review) — 为智能体控制设计的编辑器。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具合集。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "مراجعة Kdenlive: ترجمات AI تحتاج تنزيلات إضافية",
    "seoTitle": "مراجعة Kdenlive: ترجمات AI تحتاج إلى تنزيلات إضافية",
    "intro": "Kdenlive محرر فيديو مجاني ومفتوح المصدر من مجتمع KDE لأنظمة Linux وWindows وmacOS وBSD، ويستطيع إنشاء الترجمات النصية وأقنعة الأجسام على حاسوبك. تستند المراجعة إلى [موقع Kdenlive](https://kdenlive.org) وملاحظات الإصدار والدليل وسياسة خصوصية KDE، وقد قُرئت في 25 ديسمبر 2026. لم تثبّته PromptQuorum ولم تختبره.",
    "metaDescription": "مراجعة Kdenlive: محرر فيديو GPL مجاني مع تحويل محلي للكلام إلى نص وأقنعة للأجسام. كلتاهما تحتاج Python 3 وتنزيل نماذج قبل الاستخدام.",
    "twitterDescription": "ينشئ Kdenlive الترجمات والأقنعة محلياً، لكن بعد إعداد Python وتنزيل النماذج. ما يقوله الدليل قبل التثبيت.",
    "audience": "من يبحث عن محرر فيديو مجاني ويريد توليد الترجمات على حاسوبه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة kdenlive",
    "targetKeywords": [
      "مراجعة kdenlive",
      "تحويل الكلام إلى نص kdenlive",
      "kdenlive whisper",
      "قناع الأجسام kdenlive",
      "محرر فيديو مجاني ذكاء محلي",
      "متطلبات kdenlive",
      "kdenlive مقابل shotcut"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kdenlive محرر فيديو مجاني ومفتوح المصدر من مجتمع KDE، فيه ترجمات وأقنعة أجسام بالذكاء الاصطناعي المحلي.** **لا تعمل أي منهما بعد التثبيت مباشرة: يقول الدليل إنك تحتاج أولاً إلى Python 3 وحزم إضافية ونماذج تنزّلها.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل ينشئ Kdenlive الترجمات دون اتصال؟",
        "answer": "نعم بعد الإعداد. تختار محرك VOSK أو Whisper وتثبّت متطلباته وتنزّل نموذجاً صوتياً، ثم يجري التعرف على حاسوبك.",
        "bullets": [
          "يذكر الدليل نحو 2 GB لمتطلبات Whisper.",
          "الترجمة متعددة اللغات عبر SeamlessM4T تنزيل إضافي بنحو 10 GB.",
          "التعرف عبر GPU يحتاج بطاقة تدعم CUDA، ويعمل المعالج أيضاً."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Kdenlive؟",
        "anchor": "what-is"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات كما تصفها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود وما لم نتمكن من التحقق منه",
        "anchor": "limits"
      },
      {
        "label": "المنافسون والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الخلاصة",
        "anchor": "verdict"
      },
      {
        "label": "المصادر",
        "anchor": "sources"
      },
      {
        "label": "قراءات ذات صلة",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kdenlive محرر فيديو بخط زمني مع أدوات ذكاء اصطناعي اختيارية تعمل على جهازك."
          },
          {
            "type": "plain-terms",
            "text": "تقص الفيديو كأي محرر، وبعد خطوة إعداد إضافية يكتب الحاسوب الترجمة أو يعزل جسماً."
          }
        ],
        "items": [
          "الإصدار الحالي 26.12.0 المعلن في 15 ديسمبر 2026، وآخر إيداع قُرئ في 25 ديسمبر 2026، فلا ينطبق تحذير التوقف.",
          "تذكر ملاحظات الإصدار إصلاح ثغرتين أمنيتين: كان ملف مشروع خبيث قد يسبب فقدان بيانات أو تشغيل شيفرة، فحدّث النسخ القديمة.",
          "الترخيص GPL-3.0 والتنزيل مجاني، ويقبل KDE التبرعات.",
          "الجهة: مجتمع KDE ويمثله قانونياً KDE e.V. في ألمانيا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد المراجعة على صفحات المشروع ودليله. لم تشغّل PromptQuorum البرنامج، فلا تقيّم الأداء ولا دقة التعرف."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "content": "**تحقق من نظام التشغيل والمساحة قبل الاعتماد على ميزات الذكاء الاصطناعي.**",
        "items": [
          "العتاد: يذكر [الدليل](https://docs.kdenlive.org/en/getting_started/installation.html) 4 GB ذاكرة على الأقل لدقة SD و8 GB لـ HD و16 GB لـ 4K.",
          "macOS: تطلب [صفحة التنزيل](https://kdenlive.org/download/) الإصدار 14.4 أو أحدث، بينما يذكر الدليل 13؛ اعتمد صفحة التنزيل.",
          "Flatpak: يحذّر [الدليل](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) من أن تثبيت النماذج قد يفشل داخل البيئة المعزولة.",
          "البيانات: تقول [سياسة خصوصية KDE](https://kde.org/privacypolicy-apps/) إن برامجها لا ترسل عادةً شيئاً إلا بفعل منك، كتنزيل محتوى."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو Kdenlive؟",
        "content": [
          "**Kdenlive محرر غير خطي يدعم عدة مسارات وملفات وكيلة وتسلسلات متداخلة وتعدد الكاميرات وأدوات الألوان.** يعتمد على MLT وKDE Frameworks، ويقول المشروع إن الإصدارات تصدر كل ثلاثة أشهر تقريباً.",
          "أجزاء الذكاء الاصطناعي إضافات اختيارية: التعرف على الكلام بمحرك VOSK أو Whisper، وقناع الأجسام المبني على نموذج SAM2 من Meta."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**نزّل الحزمة المناسبة لنظامك من الصفحة الرسمية؛ ولا يُذكر أي حساب.**"
        ],
        "columns": [
          "البند",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "البند": "Windows",
            "طريقة الحصول": "مثبّت أو نسخة مستقلة، Windows 10 أو أحدث"
          },
          {
            "البند": "Linux",
            "طريقة الحصول": "AppImage أو Flatpak من [Flathub](https://flathub.org/apps/org.kde.kdenlive)"
          },
          {
            "البند": "macOS",
            "طريقة الحصول": "تنزيلان منفصلان لـ Apple Silicon وIntel، الإصدار 14.4 أو أحدث"
          },
          {
            "البند": "الموقع",
            "طريقة الحصول": "[kdenlive.org](https://kdenlive.org/download/)"
          },
          {
            "البند": "سياسة الخصوصية",
            "طريقة الحصول": "[سياسة خصوصية برامج KDE](https://kde.org/privacypolicy-apps/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "طريقة الحصول": "[نسخة KDE على GitHub](https://github.com/KDE/kdenlive)، GPL-3.0"
          }
        ],
        "note": "أُعلن الإصدار 26.12.0 في 15 ديسمبر 2026. النسخ اليومية في الصفحة نفسها للاختبار وقد تتلف المشاريع."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما تصفها المصادر",
        "content": [
          "**من صفحات المشروع ودليله، ولم يُختبر أي منها.**"
        ],
        "items": [
          "**المونتاج:** عدة مسارات وتحرير ثلاثي النقاط وتسلسلات متداخلة وعلامات ونسخ احتياطية تلقائية.",
          "**الترجمات:** تفريغ تلقائي بـ VOSK أو Whisper ومحرر كلام يضيف المقاطع إلى الخط الزمني من النص.",
          "**قناع الأجسام:** اختر جسماً وأنشئ قناعاً، مثلاً لإزالة الخلفية.",
          "**الصوت واللون:** خلاطات وتسجيل تعليق صوتي وLUT ومخطط موجي ومخطط ألوان.",
          "**خفض الصوت التلقائي:** ظهرت نسخة أولى في 26.12.0."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**صنّاع المحتوى دون اشتراكات** الراغبون في خط زمني كامل على سطح المكتب.",
          "**من يحتاج ترجمات دون رفع مقاطعه** ويقبل خطوة الإعداد.",
          "**مستخدمو Linux** الراغبون في محرر من مشروع KDE."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود وما لم نتمكن من التحقق منه",
        "items": [
          "**جهد الإعداد.** تحتاج ميزات الذكاء الاصطناعي إلى Python وتنزيلات، والنماذج الكبيرة تستغرق وقتاً.",
          "**اختيار المحرك.** يصف الدليل Whisper بأنه أدق من VOSK لكنه أبطأ على المعالج.",
          "**بطاقة الرسوميات.** تشغيل الخط الزمني يعتمد على المعالج، فقوته أهم من البطاقة.",
          "**غير متحقق منه:** دقة التفريغ وجودة الأقنعة وسرعة التصدير."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Shotcut](/ar/power-local-llm/shotcut-review)",
            "المنصات": "Windows وmacOS وLinux",
            "الترخيص": "GPL-3.0، مجاني",
            "الفرق الأساسي": "تفريغ صوتي مدمج، وتحويل النص إلى كلام يحتاج Docker"
          },
          {
            "التطبيق": "[DaVinci Resolve Studio](/ar/power-local-llm/davinci-resolve-studio-review)",
            "المنصات": "macOS وWindows وLinux",
            "الترخيص": "مملوك، مدفوع",
            "الفرق الأساسي": "محرر تجاري بأدوات ألوان وذكاء اصطناعي"
          },
          {
            "التطبيق": "[OpenChatCut](/ar/power-local-llm/openchatcut-review)",
            "المنصات": "Windows وmacOS وLinux",
            "الترخيص": "AGPL-3.0، مجاني مع خطط مدفوعة",
            "الفرق الأساسي": "مونتاج عبر محادثة أو وكيل ذكي"
          },
          {
            "التطبيق": "[FableCut](/ar/power-local-llm/fablecut-review)",
            "المنصات": "المتصفح (خادم محلي)",
            "الترخيص": "MIT، مجاني",
            "الفرق الأساسي": "محرر بأسلوب المتصفح مصمم للوكلاء"
          }
        ],
        "note": "يناسب Kdenlive من يريد محرراً مجانياً تقليدياً. لم تُقارن هذه الأدوات باختبارات، فراجع الشروط في صفحة كل منتج."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل هو مجاني للعمل التجاري؟",
            "a": "يصدر Kdenlive برخصة GPL-3.0 وهي تخص البرنامج. تحقق بشكل منفصل من حقوق المقاطع والموسيقى والنماذج."
          },
          {
            "q": "هل تستطيع بطاقة الرسوميات التفريغ؟",
            "a": "يقول الدليل إن التعرف عبر GPU يحتاج دعم CUDA، ويمكن التبديل بين المعالج والبطاقة."
          },
          {
            "q": "أين تُحفظ النماذج الصوتية؟",
            "a": "افتراضياً في مجلد Kdenlive ضمن ملفك الشخصي، ويمكن تحديد مجلد آخر من الإعدادات."
          },
          {
            "q": "هل يترجم النصوص؟",
            "a": "يترجم Whisper إلى الإنجليزية، واللغات الأخرى تحتاج إضافة متعددة اللغات يقول الدليل إنها تعمل دون اتصال بعد تنزيلها."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "Kdenlive محرر مجاني ناضج تُبقي أدوات الذكاء الاصطناعي فيه مقاطعك على جهازك، مقابل إعداد وعدة تنزيلات. إن أردت ترجمات سريعة فقط فقدّر الجهد أولاً. لم تختبره PromptQuorum."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Kdenlive downloads](https://kdenlive.org/download/) — الإصدارات والمنصات.",
          "[Kdenlive 26.12.0 release notes](https://kdenlive.org/news/releases/26.12.0/) — الإصدار الحالي وإصلاحات الأمان.",
          "[Manual: installation](https://docs.kdenlive.org/en/getting_started/installation.html) — متطلبات النظام.",
          "[Manual: plugins](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) — إعداد الكلام واكتشاف الأجسام.",
          "[Manual: object mask](https://docs.kdenlive.org/en/effects_and_filters/video_effects/alpha_mask_keying/object_mask.html) — قناع الأجسام المبني على SAM2.",
          "[KDE software privacy policy](https://kde.org/privacypolicy-apps/) — التعامل مع البيانات في برامج KDE."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Shotcut](/ar/power-local-llm/shotcut-review) — محرر مجاني آخر بتفريغ صوتي محلي.",
          "[DaVinci Resolve Studio](/ar/power-local-llm/davinci-resolve-studio-review) — محرر تجاري بوظائف ذكاء اصطناعي.",
          "[OpenChatCut](/ar/power-local-llm/openchatcut-review) — محرر فيديو يقوده الوكلاء.",
          "[FableCut](/ar/power-local-llm/fablecut-review) — محرر مصمم لتحكم الوكلاء.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Kdenlive 리뷰: AI 자막은 추가 다운로드 필요",
    "seoTitle": "Kdenlive 리뷰: AI 자막은 추가 다운로드 필요",
    "intro": "Kdenlive는 KDE 커뮤니티가 만드는 Linux, Windows, macOS, BSD용 무료 오픈소스 영상 편집기입니다. 자막과 객체 마스크를 내 컴퓨터에서 만들 수 있습니다. 이 글은 [Kdenlive 공식 사이트](https://kdenlive.org), 릴리스 노트, 매뉴얼, KDE 개인정보 처리방침을 2026년 12월 25일에 읽고 작성했습니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Kdenlive 리뷰: 로컬 음성 인식과 객체 마스크를 갖춘 무료 GPL 영상 편집기입니다. 두 기능 모두 먼저 Python 3와 별도의 모델 다운로드가 필요합니다.",
    "twitterDescription": "Kdenlive는 자막과 마스크를 로컬에서 만들지만, Python 설정과 모델 다운로드가 먼저입니다. 설치 전에 확인할 점을 정리했습니다.",
    "audience": "무료 데스크톱 영상 편집기를 찾고 자막을 자기 컴퓨터에서 만들고 싶은 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "kdenlive 리뷰",
    "targetKeywords": [
      "kdenlive 리뷰",
      "kdenlive 음성 인식",
      "kdenlive whisper",
      "kdenlive 객체 마스크",
      "무료 영상편집 로컬 AI",
      "kdenlive 사양",
      "kdenlive shotcut 비교"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kdenlive는 로컬 AI 자막과 객체 마스크를 갖춘 KDE 커뮤니티의 무료 오픈소스 영상 편집기입니다.** **두 기능 모두 설치 직후에는 쓸 수 없습니다. 매뉴얼에 따르면 먼저 Python 3, 의존 패키지, 모델 다운로드가 필요합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Kdenlive는 오프라인에서 자막을 만듭니까?",
        "answer": "설정하면 가능합니다. VOSK 또는 Whisper 엔진을 선택하고 의존 패키지를 설치한 뒤 음성 모델을 내려받으면 인식이 컴퓨터에서 실행됩니다.",
        "bullets": [
          "매뉴얼은 Whisper 의존 패키지를 약 2GB로 안내합니다.",
          "SeamlessM4T 다국어 번역은 약 10GB를 추가로 내려받습니다.",
          "GPU 인식은 CUDA 지원 그래픽카드가 필요하며 CPU도 가능합니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "Kdenlive란?",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료에서 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 확인하지 못한 점",
        "anchor": "limits"
      },
      {
        "label": "경쟁 제품과 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "총평",
        "anchor": "verdict"
      },
      {
        "label": "출처",
        "anchor": "sources"
      },
      {
        "label": "관련 글",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kdenlive는 타임라인 영상 편집기이며 선택형 AI 기능이 내 컴퓨터에서 동작합니다."
          },
          {
            "type": "plain-terms",
            "text": "일반 편집기처럼 영상을 자르고, 추가 설정을 마치면 컴퓨터가 자막을 쓰거나 객체를 분리합니다."
          }
        ],
        "items": [
          "현재 버전은 2026년 12월 15일에 발표된 26.12.0이며, 확인한 마지막 커밋은 2026년 12월 25일이므로 업데이트 중단 경고 대상이 아닙니다.",
          "릴리스 노트에 따르면 악성 프로젝트 파일로 데이터 손실이나 코드 실행이 가능했던 보안 문제 두 건이 수정되었습니다. 이전 버전은 업데이트하십시오.",
          "라이선스는 GPL-3.0이며 무료이고 KDE는 후원을 받습니다.",
          "제공 주체는 KDE 커뮤니티이며 법적으로 독일의 KDE e.V.가 대표합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 프로젝트 페이지와 매뉴얼에 근거합니다. PromptQuorum은 실행하지 않았으므로 성능과 인식 품질은 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "content": "**AI 기능을 기대하기 전에 운영체제와 저장 공간을 확인하십시오.**",
        "items": [
          "하드웨어: [매뉴얼](https://docs.kdenlive.org/en/getting_started/installation.html)은 SD 4GB, HD 8GB, 4K 16GB 이상의 RAM을 안내합니다.",
          "macOS: [다운로드 페이지](https://kdenlive.org/download/)는 14.4 이상을 요구하지만 매뉴얼에는 13이라고 되어 있습니다. 다운로드 페이지를 따르십시오.",
          "Flatpak: [매뉴얼](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html)은 샌드박스에서 모델 설치가 실패할 수 있다고 알립니다.",
          "데이터: [KDE 개인정보 처리방침](https://kde.org/privacypolicy-apps/)은 콘텐츠 다운로드처럼 사용자가 동작할 때 외에는 일반적으로 전송하지 않는다고 설명합니다."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Kdenlive란?",
        "content": [
          "**Kdenlive는 다중 트랙, 프록시, 중첩 시퀀스, 멀티캠, 색 보정 도구를 갖춘 비선형 편집기입니다.** MLT와 KDE Frameworks를 기반으로 하며 약 3개월마다 릴리스된다고 합니다.",
          "AI 기능은 선택형 플러그인입니다. VOSK 또는 Whisper 음성 인식과 Meta의 SAM2 모델 기반 객체 마스크입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**공식 페이지에서 운영체제에 맞는 파일을 받습니다. 계정 요구는 언급되지 않습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Windows",
            "받는 방법": "설치판 또는 독립 실행판, Windows 10 이상"
          },
          {
            "항목": "Linux",
            "받는 방법": "AppImage 또는 [Flathub](https://flathub.org/apps/org.kde.kdenlive)의 Flatpak"
          },
          {
            "항목": "macOS",
            "받는 방법": "Apple Silicon과 Intel 별도 다운로드, 14.4 이상"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[kdenlive.org](https://kdenlive.org/download/)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[KDE 소프트웨어 개인정보 처리방침](https://kde.org/privacypolicy-apps/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub의 KDE 미러](https://github.com/KDE/kdenlive), GPL-3.0"
          }
        ],
        "note": "26.12.0은 2026년 12월 15일에 발표되었습니다. 같은 페이지의 일일 빌드는 시험용이며 프로젝트가 손상될 수 있습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에서 설명하는 기능",
        "content": [
          "**프로젝트 페이지와 매뉴얼의 내용이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**편집**: 다중 트랙, 3점 편집, 중첩 시퀀스, 마커, 자동 백업.",
          "**자막**: VOSK 또는 Whisper 자동 전사와, 전사문에서 클립을 타임라인에 넣는 음성 편집기.",
          "**객체 마스크**: 객체를 선택해 마스크를 만들고 배경 제거 등에 사용합니다.",
          "**오디오와 색상**: 믹서, 내레이션 녹음, LUT, 파형과 벡터스코프.",
          "**자동 덕킹**: 26.12.0에 초기 버전이 추가되었습니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**구독 없이** 본격적인 데스크톱 타임라인을 원하는 창작자.",
          "**영상을 업로드하지 않고 자막이 필요한** 사용자로 설정을 감수할 수 있는 경우.",
          "**KDE 프로젝트의 편집기를 원하는 Linux 사용자**."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 확인하지 못한 점",
        "items": [
          "**설정 부담**: AI 기능은 Python과 다운로드가 필요하며 큰 모델은 시간이 걸립니다.",
          "**엔진 선택**: 매뉴얼은 Whisper가 VOSK보다 정확하지만 CPU에서는 느리다고 설명합니다.",
          "**GPU**: 타임라인 재생은 CPU를 쓰므로 그래픽카드보다 프로세서가 중요합니다.",
          "**미확인**: 전사 정확도, 마스크 품질, 렌더링 속도."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Shotcut](/ko/power-local-llm/shotcut-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "GPL-3.0, 무료",
            "핵심 차이": "음성 인식 내장, 음성 합성은 Docker 필요"
          },
          {
            "앱": "[DaVinci Resolve Studio](/ko/power-local-llm/davinci-resolve-studio-review)",
            "플랫폼": "macOS, Windows, Linux",
            "라이선스": "독점, 유료",
            "핵심 차이": "색 보정과 AI 도구를 갖춘 상용 편집기"
          },
          {
            "앱": "[OpenChatCut](/ko/power-local-llm/openchatcut-review)",
            "플랫폼": "Windows, macOS, Linux",
            "라이선스": "AGPL-3.0, 부분 유료",
            "핵심 차이": "AI 채팅이나 에이전트로 편집"
          },
          {
            "앱": "[FableCut](/ko/power-local-llm/fablecut-review)",
            "플랫폼": "브라우저(로컬 서버)",
            "라이선스": "MIT, 무료",
            "핵심 차이": "에이전트 제어용 브라우저형 편집기"
          }
        ],
        "note": "전통적인 무료 편집기를 원하면 Kdenlive가 맞습니다. 서로 비교 테스트는 하지 않았으므로 각 제품 페이지에서 조건을 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "상업적 작업에도 무료입니까?",
            "a": "Kdenlive는 GPL-3.0으로 배포되며 이는 소프트웨어에 관한 조건입니다. 영상, 음악, 모델의 권리는 별도로 확인하십시오."
          },
          {
            "q": "그래픽카드로 전사할 수 있습니까?",
            "a": "매뉴얼에 따르면 GPU 인식은 CUDA 지원이 필요하며 CPU와 GPU를 전환할 수 있습니다."
          },
          {
            "q": "음성 모델은 어디에 저장됩니까?",
            "a": "기본값은 사용자 프로필의 Kdenlive 폴더이며 설정에서 다른 폴더를 지정할 수 있습니다."
          },
          {
            "q": "자막 번역이 됩니까?",
            "a": "Whisper는 영어로 번역합니다. 다른 언어는 다국어 추가 구성요소가 필요하며, 매뉴얼에 따르면 내려받은 뒤 오프라인으로 동작합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Kdenlive는 AI 처리에도 영상이 컴퓨터에 남는 성숙한 무료 편집기이지만, 설정과 여러 번의 다운로드가 필요합니다. 빠른 자막만 원하면 먼저 수고를 따져 보십시오. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Kdenlive downloads](https://kdenlive.org/download/) — 버전과 플랫폼.",
          "[Kdenlive 26.12.0 release notes](https://kdenlive.org/news/releases/26.12.0/) — 현재 버전과 보안 수정.",
          "[Manual: installation](https://docs.kdenlive.org/en/getting_started/installation.html) — 시스템 요구 사항.",
          "[Manual: plugins](https://docs.kdenlive.org/en/getting_started/configure_kdenlive/configuration_plugins.html) — 음성 및 객체 인식 설정.",
          "[Manual: object mask](https://docs.kdenlive.org/en/effects_and_filters/video_effects/alpha_mask_keying/object_mask.html) — SAM2 기반 객체 마스크.",
          "[KDE software privacy policy](https://kde.org/privacypolicy-apps/) — KDE 소프트웨어의 데이터 처리."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Shotcut](/ko/power-local-llm/shotcut-review) — 로컬 음성 인식을 갖춘 또 다른 무료 편집기.",
          "[DaVinci Resolve Studio](/ko/power-local-llm/davinci-resolve-studio-review) — AI 기능이 있는 상용 편집기.",
          "[OpenChatCut](/ko/power-local-llm/openchatcut-review) — AI 에이전트로 조작하는 영상 편집기.",
          "[FableCut](/ko/power-local-llm/fablecut-review) — 에이전트 제어용으로 설계된 편집기.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  },
}
