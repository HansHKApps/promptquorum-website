// Cotabby Review: open-source AI autocomplete for macOS (FuJacob/cotabby)
// Slug: cotabby-review. Companion to: pretype-review, kerlig-review, gptlocalhost-review
// Sources (read 2026-12-25, no hands-on testing): cotabby.app (home, privacy, terms, security, release notes, compatibility, Cotypist comparison),
// GitHub FuJacob/cotabby (README, FAQ.md, releases, commits, issues). Free app; no storefront prices. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://cotabby.app",
    "nugget": {
      "angle": "optional endpoint engine can send text to a server you configure",
      "fact": "The website says nothing leaves the Mac; the README documents an optional OpenAI-compatible engine that sends the request to whatever endpoint you configure, including a public HTTPS service. The default engines run on the Mac.",
      "sourceUrl": "https://github.com/FuJacob/cotabby/blob/main/README.md",
      "readDate": "2026-12-25"
    },
    "title": "Cotabby: One Engine Setting Can Send Text Off Your Mac",
    "seoTitle": "Cotabby: One Engine Setting Can Send Text Off Your Mac",
    "intro": "Cotabby is a free, open-source menu bar app for macOS that suggests text as you type in other apps and lets you accept it with the Tab key. Its default engines run on your Mac.",
    "metaDescription": "Cotabby review: free AGPL autocomplete for macOS with local engines by default. An optional server engine, permissions and limits to check first.",
    "twitterDescription": "Cotabby review: free AGPL autocomplete for macOS with local engines by default. An optional server engine, permissions and limits to check first.",
    "audience": "Mac users who want inline AI autocomplete without a subscription and want to know what it can read and where text can go.",
    "readTime": "4 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cotabby review",
    "targetKeywords": [
      "cotabby review",
      "cotabby mac",
      "local ai autocomplete mac",
      "cotypist alternative",
      "cotabby privacy"
    ],
    "current_models_mentioned": [
      "Apple Intelligence",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cotabby adds Tab-to-accept AI autocomplete to most text fields on a Mac, using Apple Intelligence or a downloaded model.** **The website says text never leaves your Mac; that holds for the default engines, not if you point the optional server engine at a remote address.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Cotabby keep your text on your Mac?",
        "answer": "With the Apple Intelligence and Open Source engines, yes, according to the maintainers. The optional OpenAI-compatible engine sends each request to the endpoint you set, which can be on your Mac, on your network or a public HTTPS service.",
        "bullets": [
          "Version 0.7.0-beta, released 23 November 2026.",
          "Needs macOS 14 or later; Apple Intelligence needs macOS 26 or later.",
          "Free under the AGPL-3.0 licence."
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
        "label": "Before You Install Cotabby",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Cotabby?",
        "anchor": "what-is-cotabby"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features Confirmed by the Sources",
        "anchor": "key-features"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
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
            "text": "Cotabby is a free, open-source autocomplete app for macOS that runs a model on your Mac and suggests the next words where your cursor is."
          },
          {
            "type": "plain-terms",
            "text": "You keep typing in Mail, Notes or a browser, grey text appears, and Tab accepts it."
          }
        ],
        "items": [
          "Maintenance: version 0.7.0-beta was released on 23 November 2026 and the main branch had commits on 12 December 2026, so no stale-project warning applies.",
          "Engines: Apple Intelligence, a downloaded GGUF model, or an OpenAI-compatible endpoint.",
          "Status: the maintainers call it a beta.",
          "Maintainers: the README says two students maintain it."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the website, repository and policies, read on 25 December 2026. PromptQuorum has not installed or tested Cotabby."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Cotabby",
        "content": "**Decide which engine you will use and which permissions you will grant.**",
        "items": [
          "Server engine: it can send your typed text, and a limited excerpt of screen text if screen context is on, to the address you configure, the [FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md) says. A provider may charge for it.",
          "Older wording: the [privacy policy](https://cotabby.app/privacy), dated 20 May 2026, lists only update checks and model downloads as network requests; the README also describes the server engine.",
          "Permissions: Accessibility is required and Screen Recording is optional. Since 0.7.0-beta Input Monitoring is no longer requested, although some website pages still list it.",
          "Known problem: an open user report says the engine got no suggestions from the official OpenAI API with a model that rejects the `max_tokens` parameter.",
          "Alternative: [Pretype](/power-local-llm/pretype-review) is another open-source Mac autocomplete; it needs macOS 26 and Apple Silicon."
        ],
        "note": "Every statement above comes from the pages listed under Sources."
      },
      "overview": {
        "id": "what-is-cotabby",
        "title": "What Is Cotabby?",
        "content": [
          "**Cotabby is a macOS menu bar app that shows ghost text at the cursor in other apps.** It also completes emoji from a colon, expands slash macros for quick math, units and dates, and offers a one-key typo fix.",
          "The maintainers say it stays out of password fields and terminal apps. Rich web editors can expose less to macOS, so results vary by app."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Get It",
        "content": [
          "**Download the disk image or install with Homebrew from the project’s own tap.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Disk image",
            "Details": "[Cotabby.dmg](https://github.com/FuJacob/cotabby/releases/latest/download/Cotabby.dmg), then drag it into Applications"
          },
          {
            "Option": "Homebrew",
            "Details": "`brew tap FuJacob/cotabby` then `brew install --cask cotabby`"
          },
          {
            "Option": "Price",
            "Details": "Free, no account and no paid tier"
          },
          {
            "Option": "Website",
            "Details": "[cotabby.app](https://cotabby.app)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[cotabby.app/privacy](https://cotabby.app/privacy)"
          },
          {
            "Option": "Source",
            "Details": "[GitHub](https://github.com/FuJacob/cotabby)"
          }
        ],
        "note": "Homebrew 6 asks you to trust a third-party cask first; the README shows the command. The website FAQ gives the install command without the tap step."
      },
      "features": {
        "id": "key-features",
        "title": "Features Confirmed by the Sources",
        "content": [
          "**These come from the README and release notes; none was run here.**"
        ],
        "items": [
          "**Model choice.** Built-in downloads from about 0.8 GB to 5 GB, or your own GGUF file.",
          "**Accept by word.** Tab takes the next word, the backtick key takes the whole suggestion, and keys can be changed.",
          "**Per-app control.** You can switch Cotabby off for chosen apps.",
          "**Typing history.** An opt-in, encrypted on-device history adapts suggestions to your writing and can import Cotypist history.",
          "**Screen context.** Text near the cursor can be read on the Mac with Apple’s text recognition."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The maintainers say there is no analytics, telemetry or crash reporting.** The app contacts the network for update checks and for model downloads from Hugging Face.",
          "Clipboard text and nearby screen text can be used as context for a suggestion. With the server engine, what goes into the request leaves the app for the server you chose."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the maintainers’ statements; PromptQuorum has not inspected network traffic or the code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "Tool",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "Tool": "[Pretype](/power-local-llm/pretype-review)",
            "Platforms": "macOS",
            "License": "MIT",
            "Key difference": "Local MLX model or Apple Intelligence; keeps a typing journal that is on by default"
          },
          {
            "Tool": "[Kerlig](/power-local-llm/kerlig-review)",
            "Platforms": "macOS",
            "License": "Proprietary",
            "Key difference": "Paid one-time licence; hotkey writing and chat app with your own API keys or local models"
          },
          {
            "Tool": "[GPTLocalhost](/power-local-llm/gptlocalhost-review)",
            "Platforms": "macOS, Windows",
            "License": "Closed source",
            "Key difference": "Word add-in that connects to your own local model server"
          }
        ],
        "note": "None of these was tested against Cotabby."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Cotabby free?",
            "a": "Yes. The app and source are free under AGPL-3.0; a third-party server you connect may charge."
          },
          {
            "q": "Does it work offline?",
            "a": "The maintainers say the Apple Intelligence and downloaded-model engines work offline after setup."
          },
          {
            "q": "Can I use it on an Intel Mac or Windows?",
            "a": "It is for macOS only. The FAQ strongly recommends Apple Silicon for local models."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Cotabby suits Mac users who want free, inspectable autocomplete and can live with beta software. Stay on the Apple Intelligence or downloaded-model engine if text must not leave the Mac, leave screen context off if you do not need it, and expect uneven results in some web editors."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Cotabby website](https://cotabby.app) — features, requirements, comparison",
          "[README](https://github.com/FuJacob/cotabby/blob/main/README.md) — engines, install, privacy, maintainers",
          "[FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md) — network behaviour and permissions",
          "[Privacy policy](https://cotabby.app/privacy) — local data and network requests",
          "[Release notes](https://cotabby.app/release-notes) — version 0.7.0-beta",
          "[GitHub releases](https://github.com/FuJacob/cotabby/releases) — release files",
          "[Issue 983](https://github.com/FuJacob/cotabby/issues/983) — open user report"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Pretype](/power-local-llm/pretype-review) — another local Mac autocomplete.",
          "[Kerlig](/power-local-llm/kerlig-review) — hotkey writing app for Mac.",
          "[Local AI Software Directory](/directory) — more local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Cotabby: One Engine Setting Can Send Text Off Your Mac",
      "description": "Cotabby review: free AGPL autocomplete for macOS with local engines by default. An optional server engine, permissions and limits to check first.",
      "url": "https://www.promptquorum.com/power-local-llm/cotabby-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "about": [
        {
          "@type": "Thing",
          "name": "Cotabby"
        },
        {
          "@type": "Thing",
          "name": "AI autocomplete"
        },
        {
          "@type": "Thing",
          "name": "macOS"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/cotabby-review"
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
          "name": "Cotabby Review",
          "item": "https://www.promptquorum.com/power-local-llm/cotabby-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Cotabby: Eine Engine-Option kann Text an Server senden",
    "seoTitle": "Cotabby: Eine Engine-Option kann Text an Server senden",
    "intro": "Cotabby ist eine kostenlose, quelloffene Menüleisten-App für macOS, die beim Tippen in anderen Apps Text vorschlägt, den Sie mit der Tab-Taste übernehmen. Die Standard-Engines laufen auf Ihrem Mac.",
    "metaDescription": "Cotabby geprüft: freie AGPL-Autovervollständigung für macOS mit lokalen Engines ab Werk. Optionale Server-Engine, Rechte und Grenzen vorab prüfen.",
    "twitterDescription": "Cotabby geprüft: freie AGPL-Autovervollständigung für macOS mit lokalen Engines ab Werk. Optionale Server-Engine, Rechte und Grenzen vorab prüfen.",
    "audience": "Mac-Nutzer, die Autovervollständigung mit lokaler KI ohne Abo wollen und wissen möchten, was die App lesen kann und wohin Text gelangen kann.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cotabby test",
    "targetKeywords": [
      "cotabby test",
      "cotabby mac",
      "lokale ki autovervollständigung mac",
      "cotypist alternative",
      "cotabby datenschutz"
    ],
    "current_models_mentioned": [
      "Apple Intelligence",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cotabby bringt in die meisten Textfelder am Mac eine KI-Autovervollständigung per Tab, mit Apple Intelligence oder einem heruntergeladenen Modell.** **Laut Website verlässt Text den Mac nie; das gilt für die Standard-Engines, nicht wenn Sie die optionale Server-Engine auf eine entfernte Adresse richten.**",
    "quickAnswerTop": {
      "de": {
        "question": "Bleibt Ihr Text bei Cotabby auf dem Mac?",
        "answer": "Mit den Engines Apple Intelligence und Open Source laut den Maintainern ja. Die optionale OpenAI-kompatible Engine sendet jede Anfrage an den von Ihnen eingetragenen Endpunkt, der auf dem Mac, im Netzwerk oder ein öffentlicher HTTPS-Dienst sein kann.",
        "bullets": [
          "Version 0.7.0-beta, veröffentlicht am 23. November 2026.",
          "Benötigt macOS 14 oder neuer; Apple Intelligence braucht macOS 26 oder neuer.",
          "Kostenlos unter der Lizenz AGPL-3.0."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von Cotabby",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Cotabby?",
        "anchor": "what-is-cotabby"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Durch Quellen belegte Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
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
        "label": "Weiterlesen",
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
            "text": "Cotabby ist eine kostenlose, quelloffene Autovervollständigung für macOS, die ein Modell auf dem Mac ausführt und am Cursor die nächsten Wörter vorschlägt."
          },
          {
            "type": "plain-terms",
            "text": "Sie tippen wie gewohnt in Mail, Notizen oder im Browser, grauer Text erscheint, und Tab übernimmt ihn."
          }
        ],
        "items": [
          "Pflege: Version 0.7.0-beta erschien am 23. November 2026, und der Hauptzweig erhielt am 12. Dezember 2026 Commits, daher gilt keine Warnung wegen Stillstand.",
          "Engines: Apple Intelligence, ein heruntergeladenes GGUF-Modell oder ein OpenAI-kompatibler Endpunkt.",
          "Status: Die Maintainer bezeichnen die App als Beta.",
          "Maintainer: Laut README pflegen zwei Studierende das Projekt."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dieser Test beruht auf Website, Repository und Richtlinien, gelesen am 25. Dezember 2026. PromptQuorum hat Cotabby weder installiert noch getestet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Cotabby",
        "content": "**Legen Sie fest, welche Engine Sie nutzen und welche Berechtigungen Sie erteilen.**",
        "items": [
          "Server-Engine: Sie kann Ihren getippten Text und, bei aktiviertem Bildschirmkontext, einen begrenzten Ausschnitt von Bildschirmtext an die eingetragene Adresse senden, so die [FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md). Ein Anbieter kann dafür Geld verlangen.",
          "Ältere Fassung: Die [Datenschutzerklärung](https://cotabby.app/privacy) vom 20. Mai 2026 nennt als Netzwerkzugriffe nur Update-Prüfungen und Modell-Downloads; das README beschreibt auch die Server-Engine.",
          "Berechtigungen: Bedienungshilfen sind erforderlich, Bildschirmaufnahme ist optional. Seit 0.7.0-beta wird die Eingabeüberwachung nicht mehr verlangt, obwohl einige Seiten der Website sie noch nennen.",
          "Bekanntes Problem: Laut einem offenen Nutzerbericht lieferte die offizielle OpenAI-API bei einem Modell, das den Parameter `max_tokens` ablehnt, keine Vorschläge.",
          "Alternative: [Pretype](/de/power-local-llm/pretype-review) ist eine weitere quelloffene Autovervollständigung für den Mac; sie braucht macOS 26 und Apple Silicon."
        ],
        "note": "Alle Angaben oben stammen von den unter Quellen genannten Seiten."
      },
      "overview": {
        "id": "what-is-cotabby",
        "title": "Was ist Cotabby?",
        "content": [
          "**Cotabby ist eine macOS-Menüleisten-App, die am Cursor anderer Apps Vorschlagstext anzeigt.** Außerdem vervollständigt sie Emojis nach einem Doppelpunkt, führt Schrägstrich-Makros für Rechnungen, Einheiten und Daten aus und korrigiert Tippfehler per Taste.",
          "Laut den Maintainern bleibt sie aus Passwortfeldern und Terminal-Apps heraus. Aufwendige Web-Editoren geben macOS weniger preis, daher schwankt das Ergebnis je nach App."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Bezugsquelle",
        "content": [
          "**Laden Sie das Disk-Image oder installieren Sie per Homebrew aus dem Tap des Projekts.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "Disk-Image",
            "Details": "[Cotabby.dmg](https://github.com/FuJacob/cotabby/releases/latest/download/Cotabby.dmg), dann in Programme ziehen"
          },
          {
            "Option": "Homebrew",
            "Details": "`brew tap FuJacob/cotabby`, dann `brew install --cask cotabby`"
          },
          {
            "Option": "Preis",
            "Details": "Kostenlos, ohne Konto und ohne Bezahlstufe"
          },
          {
            "Option": "Website",
            "Details": "[cotabby.app](https://cotabby.app)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Details": "[cotabby.app/privacy](https://cotabby.app/privacy)"
          },
          {
            "Option": "Quellcode",
            "Details": "[GitHub](https://github.com/FuJacob/cotabby)"
          }
        ],
        "note": "Homebrew 6 verlangt für fremde Casks zuerst eine Vertrauensfreigabe; das README zeigt den Befehl. Die Website-FAQ nennt den Installationsbefehl ohne den Tap-Schritt."
      },
      "features": {
        "id": "key-features",
        "title": "Durch Quellen belegte Funktionen",
        "content": [
          "**Diese Punkte stammen aus README und Versionshinweisen; keiner wurde hier ausgeführt.**"
        ],
        "items": [
          "**Modellwahl.** Mitgelieferte Downloads von etwa 0,8 GB bis 5 GB oder eine eigene GGUF-Datei.",
          "**Wortweise übernehmen.** Tab nimmt das nächste Wort, die Backtick-Taste den ganzen Vorschlag; die Tasten sind änderbar.",
          "**Je App steuerbar.** Sie können Cotabby für einzelne Apps abschalten.",
          "**Tippverlauf.** Ein optionaler, verschlüsselter Verlauf auf dem Gerät passt Vorschläge an Ihren Stil an und kann den Verlauf von Cotypist importieren.",
          "**Bildschirmkontext.** Text in Cursornähe kann mit Apples Texterkennung auf dem Mac gelesen werden."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut den Maintainern gibt es keine Analyse, Telemetrie oder Absturzberichte.** Ins Netz geht die App für Update-Prüfungen und Modell-Downloads von Hugging Face.",
          "Zwischenablage und Bildschirmtext in der Nähe können als Kontext dienen. Bei der Server-Engine verlässt der Inhalt der Anfrage die App in Richtung des gewählten Servers."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das sind Angaben der Maintainer; PromptQuorum hat weder Datenverkehr noch Code geprüft."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "Tool",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "Tool": "[Pretype](/de/power-local-llm/pretype-review)",
            "Plattformen": "macOS",
            "Lizenz": "MIT",
            "Wichtigster Unterschied": "Lokales MLX-Modell oder Apple Intelligence; führt ab Werk ein Tipp-Journal"
          },
          {
            "Tool": "[Kerlig](/de/power-local-llm/kerlig-review)",
            "Plattformen": "macOS",
            "Lizenz": "Proprietary",
            "Wichtigster Unterschied": "Kostenpflichtige Einmallizenz; Schreib- und Chat-App per Tastenkürzel mit eigenen API-Schlüsseln oder lokalen Modellen"
          },
          {
            "Tool": "[GPTLocalhost](/de/power-local-llm/gptlocalhost-review)",
            "Plattformen": "macOS, Windows",
            "Lizenz": "Closed source",
            "Wichtigster Unterschied": "Word-Add-in, das sich mit Ihrem eigenen lokalen Modellserver verbindet"
          }
        ],
        "note": "Keines davon wurde gegen Cotabby getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Cotabby kostenlos?",
            "a": "Ja. App und Quellcode sind unter AGPL-3.0 frei; ein angebundener Drittserver kann Geld verlangen."
          },
          {
            "q": "Funktioniert die App offline?",
            "a": "Laut den Maintainern arbeiten die Engines mit Apple Intelligence und heruntergeladenem Modell nach der Einrichtung offline."
          },
          {
            "q": "Läuft sie auf Intel-Macs oder Windows?",
            "a": "Sie ist nur für macOS gedacht. Die FAQ empfiehlt für lokale Modelle nachdrücklich Apple Silicon."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Cotabby passt zu Mac-Nutzern, die eine kostenlose, überprüfbare Autovervollständigung wollen und mit Beta-Software leben können. Bleiben Sie bei Apple Intelligence oder heruntergeladenem Modell, wenn Text den Mac nicht verlassen darf, lassen Sie den Bildschirmkontext aus, wenn Sie ihn nicht brauchen, und rechnen Sie in manchen Web-Editoren mit schwankenden Ergebnissen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Cotabby website](https://cotabby.app) — Funktionen, Anforderungen, Vergleich",
          "[README](https://github.com/FuJacob/cotabby/blob/main/README.md) — Engines, Installation, Datenschutz, Maintainer",
          "[FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md) — Netzwerkverhalten und Berechtigungen",
          "[Privacy policy](https://cotabby.app/privacy) — lokale Daten und Netzwerkzugriffe",
          "[Release notes](https://cotabby.app/release-notes) — Version 0.7.0-beta",
          "[GitHub releases](https://github.com/FuJacob/cotabby/releases) — Release-Dateien",
          "[Issue 983](https://github.com/FuJacob/cotabby/issues/983) — offener Nutzerbericht"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Pretype](/de/power-local-llm/pretype-review) — weitere lokale Autovervollständigung für den Mac.",
          "[Kerlig](/de/power-local-llm/kerlig-review) — Schreib-App per Tastenkürzel für den Mac.",
          "[Verzeichnis für lokale-KI-Software](/de/directory) — weitere Tools für lokale KI."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Cotabby : une option peut envoyer votre texte ailleurs",
    "seoTitle": "Cotabby : une option peut envoyer votre texte ailleurs",
    "intro": "Cotabby est une application macOS gratuite et open source, logée dans la barre des menus, qui propose du texte pendant que vous tapez dans d’autres applications ; la touche Tab l’accepte. Ses moteurs par défaut tournent sur votre Mac.",
    "metaDescription": "Avis Cotabby : autocomplétion AGPL gratuite pour macOS, moteurs locaux par défaut. Moteur serveur optionnel, autorisations et limites à vérifier.",
    "twitterDescription": "Avis Cotabby : autocomplétion AGPL gratuite pour macOS, moteurs locaux par défaut. Moteur serveur optionnel, autorisations et limites à vérifier.",
    "audience": "Utilisateurs de Mac qui veulent une autocomplétion par IA locale sans abonnement et savoir ce que l’application lit et où le texte peut aller.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cotabby avis",
    "targetKeywords": [
      "cotabby avis",
      "cotabby mac",
      "autocomplétion ia locale mac",
      "alternative cotypist",
      "cotabby confidentialité"
    ],
    "current_models_mentioned": [
      "Apple Intelligence",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cotabby ajoute dans la plupart des champs de saisie du Mac une autocomplétion par IA validée avec Tab, via Apple Intelligence ou un modèle téléchargé.** **Le site affirme que le texte ne quitte jamais le Mac ; cela vaut pour les moteurs par défaut, pas si vous pointez le moteur serveur optionnel vers une adresse distante.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Cotabby garde-t-il votre texte sur votre Mac ?",
        "answer": "Avec les moteurs Apple Intelligence et Open Source, oui, selon les mainteneurs. Le moteur optionnel compatible OpenAI envoie chaque requête à l’adresse que vous indiquez : sur le Mac, sur votre réseau ou un service HTTPS public.",
        "bullets": [
          "Version 0.7.0-beta, publiée le 23 novembre 2026.",
          "Exige macOS 14 ou plus récent ; Apple Intelligence exige macOS 26 ou plus récent.",
          "Gratuit sous licence AGPL-3.0."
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
        "label": "Avant d’installer Cotabby",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Cotabby ?",
        "anchor": "what-is-cotabby"
      },
      {
        "label": "Obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions confirmées par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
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
            "text": "Cotabby est une autocomplétion gratuite et open source pour macOS qui exécute un modèle sur le Mac et propose les mots suivants à l’endroit du curseur."
          },
          {
            "type": "plain-terms",
            "text": "Vous tapez normalement dans Mail, Notes ou un navigateur, un texte gris apparaît et Tab le valide."
          }
        ],
        "items": [
          "Maintenance : la version 0.7.0-beta est sortie le 23 novembre 2026 et la branche principale a reçu des commits le 12 décembre 2026 ; aucun avertissement d’abandon ne s’applique.",
          "Moteurs : Apple Intelligence, un modèle GGUF téléchargé ou un point d’accès compatible OpenAI.",
          "Statut : les mainteneurs parlent d’une bêta.",
          "Mainteneurs : d’après le README, deux étudiants s’en occupent."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet avis repose sur le site, le dépôt et les politiques lus le 25 décembre 2026. PromptQuorum n’a ni installé ni testé Cotabby."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Cotabby",
        "content": "**Choisissez d’abord le moteur à utiliser et les autorisations à accorder.**",
        "items": [
          "Moteur serveur : il peut envoyer à l’adresse configurée le texte saisi et, si le contexte d’écran est activé, un extrait limité du texte à l’écran, selon la [FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md). Un fournisseur peut le facturer.",
          "Formulation plus ancienne : la [politique de confidentialité](https://cotabby.app/privacy), datée du 20 mai 2026, ne cite comme accès réseau que les vérifications de mise à jour et les téléchargements de modèles ; le README décrit aussi le moteur serveur.",
          "Autorisations : l’accessibilité est obligatoire, l’enregistrement de l’écran est facultatif. Depuis la 0.7.0-beta, la surveillance de la saisie n’est plus demandée, même si certaines pages du site la mentionnent encore.",
          "Problème connu : d’après un signalement d’utilisateur toujours ouvert, l’API officielle d’OpenAI n’a donné aucune suggestion avec un modèle refusant le paramètre `max_tokens`.",
          "Alternative : [Pretype](/fr/power-local-llm/pretype-review) est une autre autocomplétion open source pour Mac ; elle exige macOS 26 et Apple Silicon."
        ],
        "note": "Toutes les affirmations ci-dessus viennent des pages citées dans les Sources."
      },
      "overview": {
        "id": "what-is-cotabby",
        "title": "Qu’est-ce que Cotabby ?",
        "content": [
          "**Cotabby est une application de la barre des menus qui affiche un texte fantôme au curseur dans les autres applications.** Elle complète aussi les émojis après deux-points, lance des macros avec la barre oblique pour calculs, unités et dates, et corrige une faute d’une touche.",
          "Selon les mainteneurs, elle reste hors des champs de mot de passe et des terminaux. Les éditeurs web complexes exposent moins d’informations à macOS : le résultat varie selon l’application."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Obtenir",
        "content": [
          "**Téléchargez l’image disque ou installez via Homebrew depuis le tap du projet.**"
        ],
        "columns": [
          "Option",
          "Détails"
        ],
        "rows": [
          {
            "Option": "Image disque",
            "Détails": "[Cotabby.dmg](https://github.com/FuJacob/cotabby/releases/latest/download/Cotabby.dmg), puis glissez-la dans Applications"
          },
          {
            "Option": "Homebrew",
            "Détails": "`brew tap FuJacob/cotabby` puis `brew install --cask cotabby`"
          },
          {
            "Option": "Prix",
            "Détails": "Gratuit, sans compte ni offre payante"
          },
          {
            "Option": "Site web",
            "Détails": "[cotabby.app](https://cotabby.app)"
          },
          {
            "Option": "Confidentialité",
            "Détails": "[cotabby.app/privacy](https://cotabby.app/privacy)"
          },
          {
            "Option": "Code source",
            "Détails": "[GitHub](https://github.com/FuJacob/cotabby)"
          }
        ],
        "note": "Homebrew 6 demande d’abord d’approuver un cask tiers ; le README donne la commande. La FAQ du site indique la commande sans l’étape du tap."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions confirmées par les sources",
        "content": [
          "**Ces points viennent du README et des notes de version ; aucun n’a été exécuté ici.**"
        ],
        "items": [
          "**Choix du modèle.** Téléchargements intégrés d’environ 0,8 à 5 Go, ou votre propre fichier GGUF.",
          "**Validation mot à mot.** Tab prend le mot suivant, l’accent grave toute la suggestion ; les touches se modifient.",
          "**Réglage par application.** Vous pouvez désactiver Cotabby pour certaines applications.",
          "**Historique de frappe.** Un historique facultatif, chiffré et local adapte les suggestions et peut importer celui de Cotypist.",
          "**Contexte d’écran.** Le texte proche du curseur peut être lu sur le Mac avec la reconnaissance de texte d’Apple."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Les mainteneurs indiquent qu’il n’y a ni analyse, ni télémétrie, ni rapport de plantage.** L’application se connecte pour vérifier les mises à jour et télécharger des modèles depuis Hugging Face.",
          "Le presse-papiers et le texte voisin à l’écran peuvent servir de contexte. Avec le moteur serveur, le contenu de la requête part vers le serveur choisi."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ce sont les déclarations des mainteneurs ; PromptQuorum n’a inspecté ni le trafic réseau ni le code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Outil",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Outil": "[Pretype](/fr/power-local-llm/pretype-review)",
            "Plateformes": "macOS",
            "Licence": "MIT",
            "Différence principale": "Modèle MLX local ou Apple Intelligence ; tient un journal de frappe activé par défaut"
          },
          {
            "Outil": "[Kerlig](/fr/power-local-llm/kerlig-review)",
            "Plateformes": "macOS",
            "Licence": "Proprietary",
            "Différence principale": "Licence payante unique ; application d’écriture et de chat par raccourci, avec vos clés API ou des modèles locaux"
          },
          {
            "Outil": "[GPTLocalhost](/fr/power-local-llm/gptlocalhost-review)",
            "Plateformes": "macOS, Windows",
            "Licence": "Closed source",
            "Différence principale": "Complément Word relié à votre propre serveur de modèle local"
          }
        ],
        "note": "Aucun n’a été comparé à Cotabby par un test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Cotabby est-il gratuit ?",
            "a": "Oui. L’application et le code sont libres sous AGPL-3.0 ; un serveur tiers connecté peut être payant."
          },
          {
            "q": "Fonctionne-t-il hors ligne ?",
            "a": "Selon les mainteneurs, les moteurs Apple Intelligence et modèle téléchargé fonctionnent hors ligne après la configuration."
          },
          {
            "q": "Sur un Mac Intel ou Windows ?",
            "a": "L’application est réservée à macOS. La FAQ recommande fortement Apple Silicon pour les modèles locaux."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Cotabby convient aux utilisateurs de Mac qui veulent une autocomplétion gratuite et vérifiable et acceptent un logiciel en bêta. Restez sur Apple Intelligence ou un modèle téléchargé si le texte ne doit pas quitter le Mac, laissez le contexte d’écran désactivé s’il ne vous sert pas, et attendez-vous à des résultats inégaux dans certains éditeurs web."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Cotabby website](https://cotabby.app) — fonctions, prérequis, comparatif",
          "[README](https://github.com/FuJacob/cotabby/blob/main/README.md) — moteurs, installation, confidentialité, mainteneurs",
          "[FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md) — comportement réseau et autorisations",
          "[Privacy policy](https://cotabby.app/privacy) — données locales et accès réseau",
          "[Release notes](https://cotabby.app/release-notes) — version 0.7.0-beta",
          "[GitHub releases](https://github.com/FuJacob/cotabby/releases) — fichiers publiés",
          "[Issue 983](https://github.com/FuJacob/cotabby/issues/983) — signalement ouvert"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Pretype](/fr/power-local-llm/pretype-review) — autre autocomplétion locale pour Mac.",
          "[Kerlig](/fr/power-local-llm/kerlig-review) — application d’écriture par raccourci pour Mac.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Cotabby: una opción puede sacar tu texto del Mac",
    "seoTitle": "Cotabby: una opción puede sacar tu texto del Mac",
    "intro": "Cotabby es una app gratuita y de código abierto para la barra de menús de macOS que sugiere texto mientras escribes en otras apps; la tecla Tab lo acepta. Sus motores por defecto se ejecutan en tu Mac.",
    "metaDescription": "Análisis de Cotabby: autocompletado AGPL gratis para macOS con motores locales. Revisa antes el motor de servidor opcional, permisos y límites.",
    "twitterDescription": "Análisis de Cotabby: autocompletado AGPL gratis para macOS con motores locales. Revisa antes el motor de servidor opcional, permisos y límites.",
    "audience": "Usuarios de Mac que quieren autocompletado con IA local sin suscripción y saber qué puede leer la app y adónde puede ir el texto.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cotabby análisis",
    "targetKeywords": [
      "cotabby análisis",
      "cotabby mac",
      "autocompletado ia local mac",
      "alternativa a cotypist",
      "cotabby privacidad"
    ],
    "current_models_mentioned": [
      "Apple Intelligence",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cotabby añade a la mayoría de campos de texto del Mac un autocompletado con IA que aceptas con Tab, con Apple Intelligence o un modelo descargado.** **La web dice que el texto nunca sale del Mac; eso vale para los motores por defecto, no si apuntas el motor de servidor opcional a una dirección remota.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Cotabby deja tu texto en el Mac?",
        "answer": "Con los motores Apple Intelligence y Open Source, sí, según sus mantenedores. El motor opcional compatible con OpenAI envía cada petición a la dirección que configures: en tu Mac, en tu red o un servicio HTTPS público.",
        "bullets": [
          "Versión 0.7.0-beta, publicada el 23 de noviembre de 2026.",
          "Requiere macOS 14 o posterior; Apple Intelligence requiere macOS 26 o posterior.",
          "Gratis con licencia AGPL-3.0."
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
        "label": "Antes de instalar Cotabby",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Cotabby?",
        "anchor": "what-is-cotabby"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones confirmadas por las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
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
            "text": "Cotabby es un autocompletado gratuito y de código abierto para macOS que ejecuta un modelo en el Mac y sugiere las siguientes palabras junto al cursor."
          },
          {
            "type": "plain-terms",
            "text": "Escribes en Mail, Notas o el navegador, aparece un texto gris y Tab lo acepta."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.7.0-beta salió el 23 de noviembre de 2026 y la rama principal tuvo commits el 12 de diciembre de 2026, así que no hay aviso de proyecto parado.",
          "Motores: Apple Intelligence, un modelo GGUF descargado o un endpoint compatible con OpenAI.",
          "Estado: los mantenedores la llaman beta.",
          "Mantenedores: según el README, la mantienen dos estudiantes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en la web, el repositorio y las políticas, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado ni probado Cotabby."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Cotabby",
        "content": "**Decide qué motor vas a usar y qué permisos vas a conceder.**",
        "items": [
          "Motor de servidor: puede enviar a la dirección configurada el texto que escribes y, si el contexto de pantalla está activo, un fragmento limitado del texto en pantalla, según la [FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md). Un proveedor puede cobrar por ello.",
          "Texto más antiguo: la [política de privacidad](https://cotabby.app/privacy), fechada el 20 de mayo de 2026, solo menciona como accesos a la red las comprobaciones de actualización y las descargas de modelos; el README describe además el motor de servidor.",
          "Permisos: Accesibilidad es obligatorio y Grabación de pantalla es opcional. Desde la 0.7.0-beta ya no pide Monitorización de entrada, aunque algunas páginas de la web aún la citan.",
          "Problema conocido: según un informe de usuario aún abierto, la API oficial de OpenAI no dio sugerencias con un modelo que rechaza el parámetro `max_tokens`.",
          "Alternativa: [Pretype](/es/power-local-llm/pretype-review) es otro autocompletado de código abierto para Mac; requiere macOS 26 y Apple Silicon."
        ],
        "note": "Todo lo anterior procede de las páginas citadas en Fuentes."
      },
      "overview": {
        "id": "what-is-cotabby",
        "title": "¿Qué es Cotabby?",
        "content": [
          "**Cotabby es una app de la barra de menús que muestra texto fantasma junto al cursor en otras apps.** También completa emojis tras dos puntos, ejecuta macros con barra para cálculos, unidades y fechas, y corrige una errata con una tecla.",
          "Según los mantenedores, no actúa en campos de contraseña ni en terminales. Los editores web complejos exponen menos a macOS, así que el resultado varía según la app."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Cómo obtenerlo",
        "content": [
          "**Descarga la imagen de disco o instálalo con Homebrew desde el tap del proyecto.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "Imagen de disco",
            "Detalles": "[Cotabby.dmg](https://github.com/FuJacob/cotabby/releases/latest/download/Cotabby.dmg) y arrástralo a Aplicaciones"
          },
          {
            "Opción": "Homebrew",
            "Detalles": "`brew tap FuJacob/cotabby` y después `brew install --cask cotabby`"
          },
          {
            "Opción": "Precio",
            "Detalles": "Gratis, sin cuenta ni plan de pago"
          },
          {
            "Opción": "Sitio web",
            "Detalles": "[cotabby.app](https://cotabby.app)"
          },
          {
            "Opción": "Política de privacidad",
            "Detalles": "[cotabby.app/privacy](https://cotabby.app/privacy)"
          },
          {
            "Opción": "Código fuente",
            "Detalles": "[GitHub](https://github.com/FuJacob/cotabby)"
          }
        ],
        "note": "Homebrew 6 pide confiar antes en un cask de terceros; el README muestra el comando. La FAQ de la web da el comando de instalación sin el paso del tap."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones confirmadas por las fuentes",
        "content": [
          "**Salen del README y las notas de versión; ninguno se ha ejecutado aquí.**"
        ],
        "items": [
          "**Elección de modelo.** Descargas integradas de unos 0.8 a 5 GB o tu propio archivo GGUF.",
          "**Aceptar por palabras.** Tab toma la siguiente palabra y el acento grave toda la sugerencia; las teclas se pueden cambiar.",
          "**Control por app.** Puedes desactivar Cotabby en las apps que elijas.",
          "**Historial de escritura.** Un historial opcional, cifrado y local adapta las sugerencias y puede importar el de Cotypist.",
          "**Contexto de pantalla.** El texto cercano al cursor puede leerse en el Mac con el reconocimiento de texto de Apple."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Los mantenedores dicen que no hay analítica, telemetría ni informes de fallos.** La app usa la red para comprobar actualizaciones y descargar modelos de Hugging Face.",
          "El portapapeles y el texto cercano en pantalla pueden servir de contexto. Con el motor de servidor, el contenido de la petición va al servidor que elijas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones de los mantenedores; PromptQuorum no ha inspeccionado el tráfico de red ni el código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Herramienta",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Herramienta": "[Pretype](/es/power-local-llm/pretype-review)",
            "Plataformas": "macOS",
            "Licencia": "MIT",
            "Diferencia principal": "Modelo MLX local o Apple Intelligence; guarda un diario de escritura activado por defecto"
          },
          {
            "Herramienta": "[Kerlig](/es/power-local-llm/kerlig-review)",
            "Plataformas": "macOS",
            "Licencia": "Proprietary",
            "Diferencia principal": "Licencia de pago único; app de escritura y chat por atajo con tus claves API o modelos locales"
          },
          {
            "Herramienta": "[GPTLocalhost](/es/power-local-llm/gptlocalhost-review)",
            "Plataformas": "macOS, Windows",
            "Licencia": "Closed source",
            "Diferencia principal": "Complemento de Word conectado a tu propio servidor de modelos local"
          }
        ],
        "note": "Ninguno se ha probado frente a Cotabby."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Cotabby es gratis?",
            "a": "Sí. La app y el código son libres con AGPL-3.0; un servidor de terceros que conectes puede cobrar."
          },
          {
            "q": "¿Funciona sin conexión?",
            "a": "Según los mantenedores, los motores de Apple Intelligence y de modelo descargado funcionan sin conexión tras la configuración."
          },
          {
            "q": "¿Sirve en un Mac Intel o en Windows?",
            "a": "Es solo para macOS. La FAQ recomienda con insistencia Apple Silicon para los modelos locales."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Cotabby encaja con usuarios de Mac que quieren un autocompletado gratuito y verificable y aceptan software en beta. Quédate con Apple Intelligence o un modelo descargado si el texto no puede salir del Mac, deja desactivado el contexto de pantalla si no lo necesitas y cuenta con resultados desiguales en algunos editores web."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Cotabby website](https://cotabby.app) — funciones, requisitos, comparativa",
          "[README](https://github.com/FuJacob/cotabby/blob/main/README.md) — motores, instalación, privacidad, mantenedores",
          "[FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md) — uso de red y permisos",
          "[Privacy policy](https://cotabby.app/privacy) — datos locales y accesos a la red",
          "[Release notes](https://cotabby.app/release-notes) — versión 0.7.0-beta",
          "[GitHub releases](https://github.com/FuJacob/cotabby/releases) — archivos publicados",
          "[Issue 983](https://github.com/FuJacob/cotabby/issues/983) — informe abierto"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Pretype](/es/power-local-llm/pretype-review) — otro autocompletado local para Mac.",
          "[Kerlig](/es/power-local-llm/kerlig-review) — app de escritura por atajo para Mac.",
          "[Directorio de software de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Cotabby: uma opção pode enviar seu texto para fora",
    "seoTitle": "Cotabby: uma opção pode enviar seu texto para fora",
    "intro": "O Cotabby é um app gratuito e de código aberto da barra de menus do macOS que sugere texto enquanto você digita em outros apps; a tecla Tab aceita. Os motores padrão rodam no seu Mac.",
    "metaDescription": "Análise do Cotabby: autocompletar AGPL grátis para macOS com motores locais. Confira o motor de servidor opcional, as permissões e os limites.",
    "twitterDescription": "Análise do Cotabby: autocompletar AGPL grátis para macOS com motores locais. Confira o motor de servidor opcional, as permissões e os limites.",
    "audience": "Usuários de Mac que querem autocompletar com IA local sem assinatura e saber o que o app pode ler e para onde o texto pode ir.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cotabby análise",
    "targetKeywords": [
      "cotabby análise",
      "cotabby mac",
      "autocompletar ia local mac",
      "alternativa ao cotypist",
      "cotabby privacidade"
    ],
    "current_models_mentioned": [
      "Apple Intelligence",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**O Cotabby leva à maioria dos campos de texto do Mac um autocompletar com IA aceito com Tab, usando o Apple Intelligence ou um modelo baixado.** **O site diz que o texto nunca sai do Mac; isso vale para os motores padrão, não se você apontar o motor de servidor opcional para um endereço remoto.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Cotabby mantém seu texto no Mac?",
        "answer": "Com os motores Apple Intelligence e Open Source, sim, segundo os mantenedores. O motor opcional compatível com a OpenAI envia cada requisição ao endereço que você definir: no Mac, na sua rede ou um serviço HTTPS público.",
        "bullets": [
          "Versão 0.7.0-beta, lançada em 23 de novembro de 2026.",
          "Exige macOS 14 ou posterior; o Apple Intelligence exige macOS 26 ou posterior.",
          "Grátis sob a licença AGPL-3.0."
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
        "label": "Antes de instalar o Cotabby",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Cotabby?",
        "anchor": "what-is-cotabby"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos confirmados pelas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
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
            "text": "O Cotabby é um autocompletar gratuito e de código aberto para macOS que roda um modelo no Mac e sugere as próximas palavras onde está o cursor."
          },
          {
            "type": "plain-terms",
            "text": "Você digita no Mail, no Notas ou no navegador, aparece um texto cinza e o Tab aceita."
          }
        ],
        "items": [
          "Manutenção: a versão 0.7.0-beta saiu em 23 de novembro de 2026 e o ramo principal recebeu commits em 12 de dezembro de 2026, então não há alerta de projeto parado.",
          "Motores: Apple Intelligence, um modelo GGUF baixado ou um endpoint compatível com a OpenAI.",
          "Status: os mantenedores chamam o app de beta.",
          "Mantenedores: segundo o README, dois estudantes cuidam do projeto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no site, no repositório e nas políticas, lidos em 25 de dezembro de 2026. A PromptQuorum não instalou nem testou o Cotabby."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Cotabby",
        "content": "**Decida qual motor usar e quais permissões conceder.**",
        "items": [
          "Motor de servidor: ele pode enviar ao endereço configurado o texto digitado e, com o contexto de tela ativo, um trecho limitado do texto na tela, segundo a [FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md). Um provedor pode cobrar por isso.",
          "Texto mais antigo: a [política de privacidade](https://cotabby.app/privacy), datada de 20 de maio de 2026, cita como acessos à rede apenas a busca de atualizações e o download de modelos; o README também descreve o motor de servidor.",
          "Permissões: Acessibilidade é obrigatória e Gravação de Tela é opcional. Desde a 0.7.0-beta o app não pede mais Monitoramento de Entrada, embora algumas páginas do site ainda o citem.",
          "Problema conhecido: segundo um relato de usuário ainda aberto, a API oficial da OpenAI não gerou sugestões com um modelo que rejeita o parâmetro `max_tokens`.",
          "Alternativa: o [Pretype](/pt/power-local-llm/pretype-review) é outro autocompletar de código aberto para Mac; exige macOS 26 e Apple Silicon."
        ],
        "note": "Tudo acima vem das páginas listadas em Fontes."
      },
      "overview": {
        "id": "what-is-cotabby",
        "title": "O que é o Cotabby?",
        "content": [
          "**O Cotabby é um app da barra de menus que mostra texto fantasma no cursor de outros apps.** Ele também completa emojis depois de dois-pontos, executa macros com barra para contas, unidades e datas e corrige um erro de digitação com uma tecla.",
          "Segundo os mantenedores, ele não atua em campos de senha nem em terminais. Editores web complexos expõem menos ao macOS, então o resultado varia conforme o app."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "Como obter",
        "content": [
          "**Baixe a imagem de disco ou instale pelo Homebrew a partir do tap do projeto.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "Imagem de disco",
            "Detalhes": "[Cotabby.dmg](https://github.com/FuJacob/cotabby/releases/latest/download/Cotabby.dmg) e arraste para Aplicativos"
          },
          {
            "Opção": "Homebrew",
            "Detalhes": "`brew tap FuJacob/cotabby` e depois `brew install --cask cotabby`"
          },
          {
            "Opção": "Preço",
            "Detalhes": "Grátis, sem conta e sem plano pago"
          },
          {
            "Opção": "Site",
            "Detalhes": "[cotabby.app](https://cotabby.app)"
          },
          {
            "Opção": "Política de privacidade",
            "Detalhes": "[cotabby.app/privacy](https://cotabby.app/privacy)"
          },
          {
            "Opção": "Código-fonte",
            "Detalhes": "[GitHub](https://github.com/FuJacob/cotabby)"
          }
        ],
        "note": "O Homebrew 6 pede que você confie antes em um cask de terceiros; o README mostra o comando. A FAQ do site informa o comando de instalação sem a etapa do tap."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos confirmados pelas fontes",
        "content": [
          "**Vêm do README e das notas de versão; nada foi executado aqui.**"
        ],
        "items": [
          "**Escolha de modelo.** Downloads prontos de cerca de 0.8 a 5 GB ou o seu próprio arquivo GGUF.",
          "**Aceitar por palavra.** Tab pega a próxima palavra e a crase a sugestão inteira; as teclas podem ser trocadas.",
          "**Controle por app.** Você pode desligar o Cotabby em apps escolhidos.",
          "**Histórico de digitação.** Um histórico opcional, criptografado e local ajusta as sugestões e pode importar o do Cotypist.",
          "**Contexto de tela.** O texto perto do cursor pode ser lido no Mac com o reconhecimento de texto da Apple."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Os mantenedores dizem que não há análise de uso, telemetria nem relatórios de falha.** O app usa a rede para buscar atualizações e baixar modelos do Hugging Face.",
          "A área de transferência e o texto próximo na tela podem servir de contexto. Com o motor de servidor, o conteúdo da requisição vai para o servidor escolhido."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações dos mantenedores; a PromptQuorum não inspecionou o tráfego de rede nem o código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Ferramenta",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Ferramenta": "[Pretype](/pt/power-local-llm/pretype-review)",
            "Plataformas": "macOS",
            "Licença": "MIT",
            "Principal diferença": "Modelo MLX local ou Apple Intelligence; mantém um diário de digitação ativado por padrão"
          },
          {
            "Ferramenta": "[Kerlig](/pt/power-local-llm/kerlig-review)",
            "Plataformas": "macOS",
            "Licença": "Proprietary",
            "Principal diferença": "Licença paga única; app de escrita e chat por atalho com suas chaves de API ou modelos locais"
          },
          {
            "Ferramenta": "[GPTLocalhost](/pt/power-local-llm/gptlocalhost-review)",
            "Plataformas": "macOS, Windows",
            "Licença": "Closed source",
            "Principal diferença": "Suplemento do Word ligado ao seu próprio servidor de modelos local"
          }
        ],
        "note": "Nenhum foi testado contra o Cotabby."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Cotabby é gratuito?",
            "a": "Sim. O app e o código são livres sob AGPL-3.0; um servidor de terceiros conectado pode cobrar."
          },
          {
            "q": "Funciona offline?",
            "a": "Segundo os mantenedores, os motores Apple Intelligence e de modelo baixado funcionam offline após a configuração."
          },
          {
            "q": "Roda em Mac Intel ou Windows?",
            "a": "É apenas para macOS. A FAQ recomenda fortemente Apple Silicon para modelos locais."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Cotabby serve a quem usa Mac, quer um autocompletar gratuito e auditável e aceita software em beta. Fique no Apple Intelligence ou no modelo baixado se o texto não pode sair do Mac, deixe o contexto de tela desligado se não precisar dele e espere resultados irregulares em alguns editores web."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Cotabby website](https://cotabby.app) — recursos, requisitos, comparação",
          "[README](https://github.com/FuJacob/cotabby/blob/main/README.md) — motores, instalação, privacidade, mantenedores",
          "[FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md) — uso de rede e permissões",
          "[Privacy policy](https://cotabby.app/privacy) — dados locais e acessos à rede",
          "[Release notes](https://cotabby.app/release-notes) — versão 0.7.0-beta",
          "[GitHub releases](https://github.com/FuJacob/cotabby/releases) — arquivos publicados",
          "[Issue 983](https://github.com/FuJacob/cotabby/issues/983) — relato aberto"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Pretype](/pt/power-local-llm/pretype-review) — outro autocompletar local para Mac.",
          "[Kerlig](/pt/power-local-llm/kerlig-review) — app de escrita por atalho para Mac.",
          "[Diretório de software de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Cotabby：設定次第で文章が外部サーバーへ送られる",
    "seoTitle": "Cotabby：設定次第で文章が外部サーバーへ送られる",
    "intro": "Cotabbyは、他のアプリで入力中に続きの文章を提案し、Tabキーで確定できるmacOS用の無料オープンソースのメニューバーアプリです。標準のエンジンはMac上で動作します。",
    "metaDescription": "Cotabbyレビュー：標準ではMac内で動く無料のAGPL製入力補完。任意のサーバー接続エンジン、必要な権限と制限をインストール前に確認。",
    "twitterDescription": "Cotabbyレビュー：標準ではMac内で動く無料のAGPL製入力補完。任意のサーバー接続エンジン、必要な権限と制限をインストール前に確認。",
    "audience": "月額料金なしでローカルAIの入力補完を使いたく、アプリが何を読み、文章がどこへ送られうるかを知りたいMacユーザー。",
    "readTime": "4分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cotabby レビュー",
    "targetKeywords": [
      "cotabby レビュー",
      "cotabby mac",
      "ローカルai 入力補完 mac",
      "cotypist 代替",
      "cotabby プライバシー"
    ],
    "current_models_mentioned": [
      "Apple Intelligence",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cotabbyは、Apple Intelligenceかダウンロードしたモデルを使い、Macのほとんどの入力欄にTabで確定できるAI入力補完を加えます。** **公式サイトは文章がMacの外に出ないとしていますが、これは標準エンジンの話で、任意のサーバー接続エンジンを遠隔アドレスに向ければ当てはまりません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Cotabbyの文章はMac内にとどまりますか？",
        "answer": "開発者によると、Apple IntelligenceとOpen Sourceのエンジンではとどまります。任意のOpenAI互換エンジンは、指定したエンドポイントに毎回リクエストを送ります。接続先はMac内、社内ネットワーク、公開HTTPSサービスのいずれも可能です。",
        "bullets": [
          "バージョン0.7.0-beta、2026年11月23日公開。",
          "macOS 14以降が必要で、Apple IntelligenceにはmacOS 26以降が必要。",
          "AGPL-3.0ライセンスで無料。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイック回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Cotabbyをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Cotabbyとは",
        "anchor": "what-is-cotabby"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "資料で確認できた機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合・代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "結論",
        "anchor": "verdict"
      },
      {
        "label": "出典",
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
            "text": "Cotabbyは、Mac上でモデルを動かし、カーソル位置に続きの語を提案する無料のオープンソース入力補完アプリです。"
          },
          {
            "type": "plain-terms",
            "text": "メールやメモ、ブラウザでいつも通り入力すると灰色の文字が現れ、Tabで確定します。"
          }
        ],
        "items": [
          "保守状況：0.7.0-betaは2026年11月23日に公開され、メインブランチは2026年12月12日にも更新されたため、停滞の警告は付きません。",
          "エンジン：Apple Intelligence、ダウンロードするGGUFモデル、OpenAI互換エンドポイント。",
          "状態：開発者はベータ版としています。",
          "開発体制：READMEによると学生2人が保守しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "このレビューは2026年12月25日に読んだ公式サイト、リポジトリ、各ポリシーに基づきます。PromptQuorumはCotabbyをインストールも検証もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Cotabbyをインストールする前に",
        "content": "**使うエンジンと、許可する権限を先に決めてください。**",
        "items": [
          "サーバー接続エンジン：[FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md)によると、入力した文章と、画面コンテキストが有効な場合は画面上の文字の一部が、設定したアドレスに送られることがあります。接続先の事業者が料金を請求する場合もあります。",
          "記載が古い箇所：2026年5月20日付の[プライバシーポリシー](https://cotabby.app/privacy)が挙げる通信は更新確認とモデルのダウンロードのみで、READMEはサーバー接続エンジンも説明しています。",
          "権限：アクセシビリティは必須、画面収録は任意です。0.7.0-beta以降は入力監視を要求しませんが、公式サイトの一部にはまだ記載があります。",
          "既知の問題：`max_tokens`パラメータを受け付けないモデルでは公式OpenAI APIから候補が出なかったという利用者の報告が未解決です。",
          "代替案：[Pretype](/ja/power-local-llm/pretype-review)もMac用のオープンソース入力補完で、macOS 26とApple Siliconが必要です。"
        ],
        "note": "上の記述はすべて「出典」に挙げたページに基づきます。"
      },
      "overview": {
        "id": "what-is-cotabby",
        "title": "Cotabbyとは",
        "content": [
          "**Cotabbyは、他のアプリのカーソル位置に薄い候補文字を表示するmacOSのメニューバーアプリです。** コロン入力からの絵文字補完、スラッシュで呼び出す計算・単位・日付のマクロ、ワンキーの誤字修正も備えます。",
          "開発者によると、パスワード欄やターミナルでは動作しません。複雑なWebエディタはmacOSに渡す情報が少ないため、使い勝手はアプリによって変わります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "入手方法",
        "content": [
          "**ディスクイメージをダウンロードするか、プロジェクトのtapからHomebrewで導入します。**"
        ],
        "columns": [
          "項目",
          "詳細"
        ],
        "rows": [
          {
            "項目": "ディスクイメージ",
            "詳細": "[Cotabby.dmg](https://github.com/FuJacob/cotabby/releases/latest/download/Cotabby.dmg)を取得しアプリケーションへ移動"
          },
          {
            "項目": "Homebrew",
            "詳細": "`brew tap FuJacob/cotabby`の後に`brew install --cask cotabby`"
          },
          {
            "項目": "価格",
            "詳細": "無料。アカウントも有料プランもなし"
          },
          {
            "項目": "公式サイト",
            "詳細": "[cotabby.app](https://cotabby.app)"
          },
          {
            "項目": "プライバシーポリシー",
            "詳細": "[cotabby.app/privacy](https://cotabby.app/privacy)"
          },
          {
            "項目": "ソースコード",
            "詳細": "[GitHub](https://github.com/FuJacob/cotabby)"
          }
        ],
        "note": "Homebrew 6では、サードパーティのcaskを先に信頼する操作が必要で、コマンドはREADMEにあります。公式サイトのFAQはtapの手順なしで導入コマンドを示しています。"
      },
      "features": {
        "id": "key-features",
        "title": "資料で確認できた機能",
        "content": [
          "**以下はREADMEとリリースノートに基づくもので、ここでは実行していません。**"
        ],
        "items": [
          "**モデル選択。** 約0.8GBから5GBの同梱ダウンロード、または自分のGGUFファイル。",
          "**単語単位の確定。** Tabで次の単語、バッククォートキーで全文を確定。キーは変更可能。",
          "**アプリ別の制御。** 指定したアプリではCotabbyを無効にできます。",
          "**入力履歴。** 任意で有効にする端末内の暗号化履歴が提案を書き方に合わせ、Cotypistの履歴も取り込めます。",
          "**画面コンテキスト。** カーソル周辺の文字をAppleの文字認識でMac上で読み取れます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発者は、解析、テレメトリ、クラッシュ報告はないとしています。** 通信するのは更新確認と、Hugging Faceからのモデル取得です。",
          "クリップボードや周辺の画面文字が文脈として使われることがあります。サーバー接続エンジンでは、リクエストの内容が指定したサーバーへ送られます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これは開発者の説明であり、PromptQuorumは通信やコードを調べていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合・代替ツール",
        "columns": [
          "ツール",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "ツール": "[Pretype](/ja/power-local-llm/pretype-review)",
            "対応環境": "macOS",
            "ライセンス": "MIT",
            "主な違い": "ローカルのMLXモデルかApple Intelligence。入力の記録が初期設定で有効"
          },
          {
            "ツール": "[Kerlig](/ja/power-local-llm/kerlig-review)",
            "対応環境": "macOS",
            "ライセンス": "Proprietary",
            "主な違い": "買い切りの有料ライセンス。ショートカットで呼ぶ文章・チャットアプリで、自分のAPIキーかローカルモデルを使う"
          },
          {
            "ツール": "[GPTLocalhost](/ja/power-local-llm/gptlocalhost-review)",
            "対応環境": "macOS, Windows",
            "ライセンス": "Closed source",
            "主な違い": "自分のローカルモデルサーバーに接続するWordアドイン"
          }
        ],
        "note": "いずれもCotabbyと比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Cotabbyは無料ですか？",
            "a": "はい。アプリとソースはAGPL-3.0で無料です。接続する外部サーバーは有料の場合があります。"
          },
          {
            "q": "オフラインで使えますか？",
            "a": "開発者によると、Apple Intelligenceとダウンロードモデルのエンジンは、設定後はオフラインで動きます。"
          },
          {
            "q": "Intel MacやWindowsで使えますか？",
            "a": "macOS専用です。FAQはローカルモデルにはApple Siliconを強く推奨しています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Cotabbyは、無料で中身を確認できる入力補完を求め、ベータ版を受け入れられるMacユーザーに向きます。文章をMacから出せない場合はApple Intelligenceかダウンロードモデルを使い、不要なら画面コンテキストを切り、一部のWebエディタでは出来にばらつきがあると考えてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Cotabby website](https://cotabby.app) — 機能、要件、比較",
          "[README](https://github.com/FuJacob/cotabby/blob/main/README.md) — エンジン、導入、プライバシー、開発者",
          "[FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md) — 通信の挙動と権限",
          "[Privacy policy](https://cotabby.app/privacy) — 端末内データと通信",
          "[Release notes](https://cotabby.app/release-notes) — バージョン0.7.0-beta",
          "[GitHub releases](https://github.com/FuJacob/cotabby/releases) — リリースファイル",
          "[Issue 983](https://github.com/FuJacob/cotabby/issues/983) — 未解決の利用者報告"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Pretype](/ja/power-local-llm/pretype-review) — Mac用の別のローカル入力補完。",
          "[Kerlig](/ja/power-local-llm/kerlig-review) — ショートカットで使うMacの文章アプリ。",
          "[ローカルAIソフトウェア一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Cotabby：某个引擎设置可能把文字发出 Mac",
    "seoTitle": "Cotabby：某个引擎设置可能把文字发出 Mac",
    "intro": "Cotabby 是一款免费开源的 macOS 菜单栏应用，当你在其他应用里打字时给出后续文字建议，按 Tab 键即可接受。它的默认引擎在你的 Mac 上运行。",
    "metaDescription": "Cotabby 评测：免费的 AGPL 开源 macOS 自动补全，默认引擎在本机运行。安装前请先了解可选的服务器引擎、所需权限和已知限制。",
    "twitterDescription": "Cotabby 评测：免费的 AGPL 开源 macOS 自动补全，默认引擎在本机运行。安装前请先了解可选的服务器引擎、所需权限和已知限制。",
    "audience": "想不付订阅费使用本地 AI 自动补全，并想弄清应用能读取什么、文字可能发往何处的 Mac 用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cotabby 评测",
    "targetKeywords": [
      "cotabby 评测",
      "cotabby mac",
      "mac 本地ai 自动补全",
      "cotypist 替代",
      "cotabby 隐私"
    ],
    "current_models_mentioned": [
      "Apple Intelligence",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cotabby 借助 Apple Intelligence 或下载的模型，为 Mac 上大多数输入框提供按 Tab 接受的 AI 自动补全。** **官网称文字绝不离开你的 Mac；这只适用于默认引擎，如果把可选的服务器引擎指向远程地址，就不再成立。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Cotabby 会把你的文字留在 Mac 上吗？",
        "answer": "维护者称，使用 Apple Intelligence 和 Open Source 引擎时会。可选的 OpenAI 兼容引擎会把每个请求发到你设置的地址，可以是本机、局域网或公开的 HTTPS 服务。",
        "bullets": [
          "版本 0.7.0-beta，发布于 2026 年 11 月 23 日。",
          "需要 macOS 14 或更高版本；Apple Intelligence 需要 macOS 26 或更高版本。",
          "以 AGPL-3.0 许可证免费提供。"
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
        "label": "安装 Cotabby 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Cotabby 是什么？",
        "anchor": "what-is-cotabby"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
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
        "label": "来源",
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
            "text": "Cotabby 是一款免费开源的 macOS 自动补全应用，在本机运行模型，并在光标处建议接下来的词。"
          },
          {
            "type": "plain-terms",
            "text": "你照常在邮件、备忘录或浏览器里打字，出现灰色文字后按 Tab 即可接受。"
          }
        ],
        "items": [
          "维护情况：0.7.0-beta 于 2026 年 11 月 23 日发布，主分支在 2026 年 12 月 12 日仍有提交，因此不适用停更警告。",
          "引擎：Apple Intelligence、下载的 GGUF 模型，或 OpenAI 兼容接口。",
          "状态：维护者将其标为测试版。",
          "维护者：README 称由两名学生维护。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本评测依据 2026 年 12 月 25 日读取的官网、代码仓库和政策页面。PromptQuorum 没有安装或测试过 Cotabby。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Cotabby 之前",
        "content": "**先决定使用哪个引擎、授予哪些权限。**",
        "items": [
          "服务器引擎：据 [FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md)，它可能把你输入的文字发送到所设地址，开启屏幕上下文时还包括一段有限的屏幕文字。服务商可能收费。",
          "较旧的表述：日期为 2026 年 5 月 20 日的[隐私政策](https://cotabby.app/privacy)只列出更新检查和模型下载两类网络请求；README 还描述了服务器引擎。",
          "权限：辅助功能为必需，屏幕录制为可选。从 0.7.0-beta 起不再请求输入监控，但官网部分页面仍列出它。",
          "已知问题：一则尚未关闭的用户报告称，当模型不接受 `max_tokens` 参数时，OpenAI 官方 API 没有返回任何建议。",
          "替代选择：[Pretype](/zh/power-local-llm/pretype-review) 是另一款开源 Mac 自动补全，需要 macOS 26 和 Apple Silicon。"
        ],
        "note": "以上内容均来自“来源”中列出的页面。"
      },
      "overview": {
        "id": "what-is-cotabby",
        "title": "Cotabby 是什么？",
        "content": [
          "**Cotabby 是一款 macOS 菜单栏应用，在其他应用的光标处显示灰色的建议文字。** 它还能在输入冒号后补全表情、用斜杠宏做简单计算、单位换算和日期，并一键修正错别字。",
          "维护者称它不会在密码框和终端中工作。复杂的网页编辑器向 macOS 暴露的信息较少，因此效果因应用而异。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "获取方式",
        "content": [
          "**下载磁盘映像，或从项目自己的 tap 用 Homebrew 安装。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "磁盘映像",
            "说明": "下载 [Cotabby.dmg](https://github.com/FuJacob/cotabby/releases/latest/download/Cotabby.dmg) 并拖入“应用程序”"
          },
          {
            "项目": "Homebrew",
            "说明": "先 `brew tap FuJacob/cotabby`，再 `brew install --cask cotabby`"
          },
          {
            "项目": "价格",
            "说明": "免费，无需账号，没有付费档"
          },
          {
            "项目": "官网",
            "说明": "[cotabby.app](https://cotabby.app)"
          },
          {
            "项目": "隐私政策",
            "说明": "[cotabby.app/privacy](https://cotabby.app/privacy)"
          },
          {
            "项目": "源代码",
            "说明": "[GitHub](https://github.com/FuJacob/cotabby)"
          }
        ],
        "note": "Homebrew 6 要求先信任第三方 cask，命令见 README。官网 FAQ 给出的安装命令没有 tap 这一步。"
      },
      "features": {
        "id": "key-features",
        "title": "资料确认的功能",
        "content": [
          "**以下内容来自 README 和版本说明，本站均未实际运行。**"
        ],
        "items": [
          "**模型可选。** 内置下载约 0.8 GB 到 5 GB，也可用自己的 GGUF 文件。",
          "**逐词接受。** Tab 接受下一个词，反引号键接受整条建议，按键可改。",
          "**按应用控制。** 可以为指定应用关闭 Cotabby。",
          "**输入历史。** 可选开启的本机加密历史让建议贴近你的写法，并可导入 Cotypist 历史。",
          "**屏幕上下文。** 光标附近的文字可在 Mac 上用苹果的文字识别读取。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**维护者称应用没有分析、遥测或崩溃上报。** 联网用于检查更新和从 Hugging Face 下载模型。",
          "剪贴板内容和附近的屏幕文字可能作为上下文使用。使用服务器引擎时，请求内容会发往你选择的服务器。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "这些是维护者的说法，PromptQuorum 没有检查网络流量或代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "工具",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "工具": "[Pretype](/zh/power-local-llm/pretype-review)",
            "平台": "macOS",
            "许可证": "MIT",
            "主要区别": "本地 MLX 模型或 Apple Intelligence；输入日志默认开启"
          },
          {
            "工具": "[Kerlig](/zh/power-local-llm/kerlig-review)",
            "平台": "macOS",
            "许可证": "Proprietary",
            "主要区别": "一次性付费授权；快捷键唤起的写作与聊天应用，使用自己的 API 密钥或本地模型"
          },
          {
            "工具": "[GPTLocalhost](/zh/power-local-llm/gptlocalhost-review)",
            "平台": "macOS, Windows",
            "许可证": "Closed source",
            "主要区别": "连接你自己本地模型服务器的 Word 插件"
          }
        ],
        "note": "这些工具都没有与 Cotabby 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Cotabby 免费吗？",
            "a": "免费。应用和源代码以 AGPL-3.0 发布；你连接的第三方服务器可能收费。"
          },
          {
            "q": "可以离线使用吗？",
            "a": "维护者称，Apple Intelligence 和下载模型引擎在设置完成后可离线工作。"
          },
          {
            "q": "支持 Intel Mac 或 Windows 吗？",
            "a": "它只面向 macOS。FAQ 强烈建议本地模型使用 Apple Silicon。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Cotabby 适合想要免费、可查验的自动补全、并能接受测试版软件的 Mac 用户。如果文字不能离开 Mac，请使用 Apple Intelligence 或下载的模型；不需要时关闭屏幕上下文；在部分网页编辑器里效果可能不稳定。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Cotabby website](https://cotabby.app) — 功能、要求、对比",
          "[README](https://github.com/FuJacob/cotabby/blob/main/README.md) — 引擎、安装、隐私、维护者",
          "[FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md) — 联网行为与权限",
          "[Privacy policy](https://cotabby.app/privacy) — 本地数据与网络请求",
          "[Release notes](https://cotabby.app/release-notes) — 版本 0.7.0-beta",
          "[GitHub releases](https://github.com/FuJacob/cotabby/releases) — 发布文件",
          "[Issue 983](https://github.com/FuJacob/cotabby/issues/983) — 未关闭的用户报告"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Pretype](/zh/power-local-llm/pretype-review) — 另一款 Mac 本地自动补全。",
          "[Kerlig](/zh/power-local-llm/kerlig-review) — 用快捷键唤起的 Mac 写作应用。",
          "[本地 AI 软件目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Cotabby: خيار محرك واحد قد يرسل نصك إلى خارج جهازك",
    "seoTitle": "Cotabby: خيار محرك واحد قد يرسل نصك إلى خارج جهازك",
    "intro": "Cotabby تطبيق مجاني مفتوح المصدر في شريط قوائم macOS يقترح النص أثناء الكتابة في التطبيقات الأخرى، وتقبله بمفتاح Tab. محركاته الافتراضية تعمل على جهاز Mac نفسه.",
    "metaDescription": "مراجعة Cotabby: إكمال تلقائي مجاني مفتوح المصدر لنظام macOS بمحركات محلية. راجع محرك الخادم الاختياري والأذونات والقيود قبل التثبيت.",
    "twitterDescription": "مراجعة Cotabby: إكمال تلقائي مجاني مفتوح المصدر لنظام macOS بمحركات محلية. راجع محرك الخادم الاختياري والأذونات والقيود قبل التثبيت.",
    "audience": "مستخدمو Mac الذين يريدون إكمالًا تلقائيًا بالذكاء الاصطناعي المحلي دون اشتراك، ويريدون معرفة ما يقرؤه التطبيق وأين قد يذهب النص.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة cotabby",
    "targetKeywords": [
      "مراجعة cotabby",
      "cotabby mac",
      "إكمال تلقائي بالذكاء الاصطناعي المحلي",
      "بديل cotypist",
      "خصوصية cotabby"
    ],
    "current_models_mentioned": [
      "Apple Intelligence",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**يضيف Cotabby إلى معظم حقول النص على Mac إكمالًا تلقائيًا تقبله بمفتاح Tab، باستخدام Apple Intelligence أو نموذج تنزّله.** **يقول الموقع إن النص لا يغادر جهازك أبدًا؛ وهذا يصح للمحركات الافتراضية، لا إذا وجّهت محرك الخادم الاختياري إلى عنوان بعيد.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي Cotabby نصك على جهاز Mac؟",
        "answer": "مع محرّكي Apple Intelligence وOpen Source نعم، بحسب القائمين عليه. أما المحرك الاختياري المتوافق مع OpenAI فيرسل كل طلب إلى العنوان الذي تحدده، سواء على الجهاز أو على شبكتك أو خدمة HTTPS عامة.",
        "bullets": [
          "الإصدار 0.7.0-beta، صدر في 23 نوفمبر 2026.",
          "يتطلب macOS 14 أو أحدث؛ ويتطلب Apple Intelligence إصدار macOS 26 أو أحدث.",
          "مجاني بترخيص AGPL-3.0."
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
        "label": "قبل تثبيت Cotabby",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Cotabby؟",
        "anchor": "what-is-cotabby"
      },
      {
        "label": "الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "ميزات تؤكدها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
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
            "text": "Cotabby أداة إكمال تلقائي مجانية مفتوحة المصدر لنظام macOS تشغّل نموذجًا على الجهاز وتقترح الكلمات التالية عند المؤشر."
          },
          {
            "type": "plain-terms",
            "text": "تكتب كالمعتاد في البريد أو الملاحظات أو المتصفح، فيظهر نص رمادي تقبله بمفتاح Tab."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.7.0-beta في 23 نوفمبر 2026، وشهد الفرع الرئيسي تعديلات في 12 ديسمبر 2026، لذا لا ينطبق تحذير توقف المشروع.",
          "المحركات: Apple Intelligence أو نموذج GGUF منزّل أو نقطة اتصال متوافقة مع OpenAI.",
          "الحالة: يصفه القائمون عليه بأنه إصدار تجريبي.",
          "القائمون عليه: يذكر ملف README أن طالبين يتوليان صيانته."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى الموقع والمستودع والسياسات التي قرئت في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق Cotabby ولم تختبره."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Cotabby",
        "content": "**حدّد أولًا المحرك الذي ستستخدمه والأذونات التي ستمنحها.**",
        "items": [
          "محرك الخادم: قد يرسل إلى العنوان المضبوط ما تكتبه، ومقطعًا محدودًا من نص الشاشة إذا كان سياق الشاشة مفعّلًا، بحسب [صفحة الأسئلة](https://github.com/FuJacob/cotabby/blob/main/FAQ.md). وقد يتقاضى المزوّد رسومًا.",
          "صياغة أقدم: [سياسة الخصوصية](https://cotabby.app/privacy) المؤرخة في 20 مايو 2026 لا تذكر من الاتصالات سوى فحص التحديثات وتنزيل النماذج؛ بينما يصف README محرك الخادم أيضًا.",
          "الأذونات: إذن إمكانية الوصول إلزامي، وتسجيل الشاشة اختياري. ومنذ 0.7.0-beta لم يعد يطلب مراقبة الإدخال، رغم أن بعض صفحات الموقع ما زالت تذكره.",
          "مشكلة معروفة: يفيد بلاغ مستخدم ما زال مفتوحًا بأن واجهة OpenAI الرسمية لم تعط اقتراحات مع نموذج يرفض المعامل `max_tokens`.",
          "بديل: [Pretype](/ar/power-local-llm/pretype-review) أداة إكمال أخرى مفتوحة المصدر لنظام Mac، وتتطلب macOS 26 ومعالج Apple Silicon."
        ],
        "note": "كل ما سبق مأخوذ من الصفحات المذكورة ضمن المصادر."
      },
      "overview": {
        "id": "what-is-cotabby",
        "title": "ما هو Cotabby؟",
        "content": [
          "**Cotabby تطبيق في شريط قوائم macOS يعرض نصًا باهتًا عند المؤشر داخل التطبيقات الأخرى.** كما يكمل الرموز التعبيرية بعد النقطتين، وينفّذ اختصارات تبدأ بشرطة مائلة للحساب والوحدات والتواريخ، ويصحح خطأ الطباعة بمفتاح واحد.",
          "يقول القائمون عليه إنه لا يعمل في حقول كلمات المرور ولا في تطبيقات الطرفية. ومحررات الويب المعقدة تتيح لنظام macOS معلومات أقل، لذا تختلف النتيجة من تطبيق إلى آخر."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "الحصول عليه",
        "content": [
          "**نزّل صورة القرص أو ثبّته عبر Homebrew من مستودع tap الخاص بالمشروع.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "صورة القرص",
            "التفاصيل": "[Cotabby.dmg](https://github.com/FuJacob/cotabby/releases/latest/download/Cotabby.dmg) ثم اسحبه إلى التطبيقات"
          },
          {
            "الخيار": "Homebrew",
            "التفاصيل": "`brew tap FuJacob/cotabby` ثم `brew install --cask cotabby`"
          },
          {
            "الخيار": "السعر",
            "التفاصيل": "مجاني، دون حساب أو خطة مدفوعة"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[cotabby.app](https://cotabby.app)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "التفاصيل": "[cotabby.app/privacy](https://cotabby.app/privacy)"
          },
          {
            "الخيار": "الشفرة المصدرية",
            "التفاصيل": "[GitHub](https://github.com/FuJacob/cotabby)"
          }
        ],
        "note": "يطلب Homebrew 6 الوثوق بالحزمة الخارجية أولًا، والأمر موجود في README. أما أسئلة الموقع فتذكر أمر التثبيت دون خطوة tap."
      },
      "features": {
        "id": "key-features",
        "title": "ميزات تؤكدها المصادر",
        "content": [
          "**هذه النقاط مأخوذة من README وملاحظات الإصدار، ولم يُشغَّل أي منها هنا.**"
        ],
        "items": [
          "**اختيار النموذج.** تنزيلات جاهزة من نحو 0.8 إلى 5 غيغابايت، أو ملف GGUF خاص بك.",
          "**القبول كلمة بكلمة.** يأخذ Tab الكلمة التالية ويأخذ مفتاح ` الاقتراح كله، ويمكن تغيير المفاتيح.",
          "**تحكم لكل تطبيق.** يمكنك إيقاف Cotabby في تطبيقات تختارها.",
          "**سجل الكتابة.** سجل اختياري مشفّر على الجهاز يقرّب الاقتراحات من أسلوبك ويمكنه استيراد سجل Cotypist.",
          "**سياق الشاشة.** يمكن قراءة النص القريب من المؤشر على الجهاز بتقنية التعرف على النص من Apple."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**يقول القائمون عليه إنه لا توجد تحليلات أو قياس عن بعد أو تقارير أعطال.** يتصل التطبيق بالشبكة لفحص التحديثات وتنزيل النماذج من Hugging Face.",
          "قد تُستخدم الحافظة والنص المجاور على الشاشة سياقًا للاقتراح. ومع محرك الخادم ينتقل محتوى الطلب إلى الخادم الذي اخترته."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه أقوال القائمين على المشروع؛ لم تفحص PromptQuorum حركة الشبكة ولا الشفرة."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "الأداة",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "الأداة": "[Pretype](/ar/power-local-llm/pretype-review)",
            "المنصات": "macOS",
            "الترخيص": "MIT",
            "الفرق الأساسي": "نموذج MLX محلي أو Apple Intelligence؛ يحتفظ بسجل كتابة مفعّل افتراضيًا"
          },
          {
            "الأداة": "[Kerlig](/ar/power-local-llm/kerlig-review)",
            "المنصات": "macOS",
            "الترخيص": "Proprietary",
            "الفرق الأساسي": "ترخيص مدفوع لمرة واحدة؛ تطبيق كتابة ودردشة باختصار لوحة المفاتيح بمفاتيح API خاصة أو نماذج محلية"
          },
          {
            "الأداة": "[GPTLocalhost](/ar/power-local-llm/gptlocalhost-review)",
            "المنصات": "macOS, Windows",
            "الترخيص": "Closed source",
            "الفرق الأساسي": "إضافة لبرنامج Word تتصل بخادم النماذج المحلي لديك"
          }
        ],
        "note": "لم يُختبر أي منها مقابل Cotabby."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Cotabby مجاني؟",
            "a": "نعم. التطبيق وشفرته مجانيان بترخيص AGPL-3.0؛ وقد يتقاضى خادم خارجي تربطه رسومًا."
          },
          {
            "q": "هل يعمل دون اتصال؟",
            "a": "بحسب القائمين عليه، يعمل محرك Apple Intelligence ومحرك النموذج المنزّل دون اتصال بعد الإعداد."
          },
          {
            "q": "هل يعمل على Mac بمعالج Intel أو على Windows؟",
            "a": "هو لنظام macOS فقط، وتوصي صفحة الأسئلة بشدة بمعالج Apple Silicon للنماذج المحلية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Cotabby مستخدمي Mac الذين يريدون إكمالًا تلقائيًا مجانيًا يمكن فحصه ويقبلون ببرنامج تجريبي. ابقَ على Apple Intelligence أو النموذج المنزّل إن كان يجب ألا يغادر النص جهازك، وأوقف سياق الشاشة إن لم تحتجه، وتوقع نتائج متفاوتة في بعض محررات الويب."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Cotabby website](https://cotabby.app) — الميزات والمتطلبات والمقارنة",
          "[README](https://github.com/FuJacob/cotabby/blob/main/README.md) — المحركات والتثبيت والخصوصية والقائمون عليه",
          "[FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md) — سلوك الشبكة والأذونات",
          "[Privacy policy](https://cotabby.app/privacy) — البيانات المحلية وطلبات الشبكة",
          "[Release notes](https://cotabby.app/release-notes) — الإصدار 0.7.0-beta",
          "[GitHub releases](https://github.com/FuJacob/cotabby/releases) — ملفات الإصدار",
          "[Issue 983](https://github.com/FuJacob/cotabby/issues/983) — بلاغ مستخدم مفتوح"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Pretype](/ar/power-local-llm/pretype-review) — أداة إكمال محلية أخرى لنظام Mac.",
          "[Kerlig](/ar/power-local-llm/kerlig-review) — تطبيق كتابة باختصار لوحة المفاتيح لنظام Mac.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Cotabby: 설정 하나로 글이 외부로 나갈 수 있습니다",
    "seoTitle": "Cotabby: 설정 하나로 글이 외부로 나갈 수 있습니다",
    "intro": "Cotabby는 다른 앱에서 입력할 때 이어질 문장을 제안하고 Tab 키로 수락하는 macOS용 무료 오픈소스 메뉴 막대 앱입니다. 기본 엔진은 Mac에서 실행됩니다.",
    "metaDescription": "Cotabby 리뷰: 기본 엔진이 Mac에서 동작하는 무료 AGPL 자동 완성 앱입니다. 선택형 서버 엔진, 필요한 권한과 한계를 설치 전에 확인하십시오.",
    "twitterDescription": "Cotabby 리뷰: 기본 엔진이 Mac에서 동작하는 무료 AGPL 자동 완성 앱입니다. 선택형 서버 엔진, 필요한 권한과 한계를 설치 전에 확인하십시오.",
    "audience": "구독 없이 로컬 AI 자동 완성을 쓰면서 앱이 무엇을 읽고 글이 어디로 갈 수 있는지 알고 싶은 Mac 사용자입니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "cotabby 리뷰",
    "targetKeywords": [
      "cotabby 리뷰",
      "cotabby mac",
      "맥 로컬 ai 자동완성",
      "cotypist 대안",
      "cotabby 개인정보"
    ],
    "current_models_mentioned": [
      "Apple Intelligence",
      "Qwen",
      "Gemma"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac"
    ],
    "leadAnswerBlock": "**Cotabby는 Apple Intelligence나 내려받은 모델을 사용해 Mac의 대부분 입력란에 Tab으로 수락하는 AI 자동 완성을 더합니다.** **웹사이트는 글이 Mac을 벗어나지 않는다고 하지만, 이는 기본 엔진에만 해당하며 선택형 서버 엔진을 원격 주소로 설정하면 달라집니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Cotabby는 입력한 글을 Mac에만 둡니까?",
        "answer": "관리자에 따르면 Apple Intelligence와 Open Source 엔진은 그렇습니다. 선택형 OpenAI 호환 엔진은 설정한 주소로 요청을 보내며, 그 주소는 Mac 자체, 사내 네트워크, 공개 HTTPS 서비스일 수 있습니다.",
        "bullets": [
          "버전 0.7.0-beta, 2026년 11월 23일 공개.",
          "macOS 14 이상이 필요하며 Apple Intelligence는 macOS 26 이상이 필요합니다.",
          "AGPL-3.0 라이선스로 무료입니다."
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
        "label": "Cotabby 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Cotabby란?",
        "anchor": "what-is-cotabby"
      },
      {
        "label": "다운로드 및 설치",
        "anchor": "get-it"
      },
      {
        "label": "자료로 확인한 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 도구와 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "결론",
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
            "text": "Cotabby는 Mac에서 모델을 실행해 커서 위치에 다음 단어를 제안하는 무료 오픈소스 자동 완성 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "메일, 메모, 브라우저에서 평소처럼 입력하면 회색 글자가 나타나고 Tab으로 수락합니다."
          }
        ],
        "items": [
          "유지보수: 0.7.0-beta가 2026년 11월 23일 공개되었고 기본 브랜치에 2026년 12월 12일 커밋이 있어 중단 경고 대상이 아닙니다.",
          "엔진: Apple Intelligence, 내려받는 GGUF 모델, OpenAI 호환 엔드포인트.",
          "상태: 관리자는 베타라고 밝힙니다.",
          "관리자: README에 따르면 학생 두 명이 유지합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 2026년 12월 25일에 읽은 웹사이트, 저장소, 정책을 바탕으로 합니다. PromptQuorum은 Cotabby를 설치하거나 시험하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Cotabby 설치 전에",
        "content": "**어떤 엔진을 쓰고 어떤 권한을 줄지 먼저 정하십시오.**",
        "items": [
          "서버 엔진: [FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md)에 따르면 입력한 글과, 화면 맥락을 켠 경우 화면 글자 일부가 설정한 주소로 전송될 수 있습니다. 제공업체가 요금을 부과할 수 있습니다.",
          "이전 서술: 2026년 5월 20일 자 [개인정보 처리방침](https://cotabby.app/privacy)은 네트워크 요청으로 업데이트 확인과 모델 내려받기만 적었지만, README는 서버 엔진도 설명합니다.",
          "권한: 손쉬운 사용은 필수이고 화면 기록은 선택입니다. 0.7.0-beta부터 입력 모니터링을 요청하지 않지만 웹사이트 일부에는 아직 적혀 있습니다.",
          "알려진 문제: `max_tokens` 매개변수를 거부하는 모델에서는 공식 OpenAI API가 제안을 주지 않았다는 사용자 보고가 아직 열려 있습니다.",
          "대안: [Pretype](/ko/power-local-llm/pretype-review)은 Mac용 또 다른 오픈소스 자동 완성 앱이며 macOS 26과 Apple Silicon이 필요합니다."
        ],
        "note": "위 내용은 모두 출처에 적은 페이지에서 가져왔습니다."
      },
      "overview": {
        "id": "what-is-cotabby",
        "title": "Cotabby란?",
        "content": [
          "**Cotabby는 다른 앱의 커서 위치에 흐린 제안 글자를 보여 주는 macOS 메뉴 막대 앱입니다.** 콜론 뒤 이모지 완성, 슬래시 매크로를 통한 계산·단위·날짜 입력, 키 하나로 오타를 고치는 기능도 있습니다.",
          "관리자에 따르면 비밀번호 입력란과 터미널 앱에서는 동작하지 않습니다. 복잡한 웹 편집기는 macOS에 정보를 덜 노출해 앱마다 결과가 다릅니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "itemHeadings": true,
        "title": "다운로드 및 설치",
        "content": [
          "**디스크 이미지를 내려받거나 프로젝트의 tap에서 Homebrew로 설치합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "디스크 이미지",
            "내용": "[Cotabby.dmg](https://github.com/FuJacob/cotabby/releases/latest/download/Cotabby.dmg)를 받아 응용 프로그램으로 이동"
          },
          {
            "항목": "Homebrew",
            "내용": "`brew tap FuJacob/cotabby` 후 `brew install --cask cotabby`"
          },
          {
            "항목": "가격",
            "내용": "무료, 계정과 유료 요금제 없음"
          },
          {
            "항목": "웹사이트",
            "내용": "[cotabby.app](https://cotabby.app)"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[cotabby.app/privacy](https://cotabby.app/privacy)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub](https://github.com/FuJacob/cotabby)"
          }
        ],
        "note": "Homebrew 6에서는 외부 cask를 먼저 신뢰해야 하며 명령은 README에 있습니다. 웹사이트 FAQ의 설치 명령에는 tap 단계가 없습니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인한 기능",
        "content": [
          "**아래 내용은 README와 릴리스 노트에서 확인한 것이며 여기서 실행하지 않았습니다.**"
        ],
        "items": [
          "**모델 선택.** 약 0.8GB부터 5GB까지의 기본 내려받기 또는 직접 준비한 GGUF 파일.",
          "**단어 단위 수락.** Tab은 다음 단어, 백틱 키는 전체 제안을 수락하며 키는 바꿀 수 있습니다.",
          "**앱별 제어.** 원하는 앱에서 Cotabby를 끌 수 있습니다.",
          "**입력 기록.** 선택해서 켜는 기기 내 암호화 기록이 문체에 맞춰 주며 Cotypist 기록도 가져옵니다.",
          "**화면 맥락.** 커서 주변 글자를 Apple의 문자 인식으로 Mac에서 읽을 수 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**관리자는 분석, 원격 측정, 충돌 보고가 없다고 밝힙니다.** 네트워크는 업데이트 확인과 Hugging Face 모델 내려받기에 씁니다.",
          "클립보드와 주변 화면 글자가 맥락으로 쓰일 수 있습니다. 서버 엔진을 쓰면 요청 내용이 선택한 서버로 전달됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 관리자의 설명이며 PromptQuorum은 네트워크 트래픽이나 코드를 점검하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "도구",
          "플랫폼",
          "라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "도구": "[Pretype](/ko/power-local-llm/pretype-review)",
            "플랫폼": "macOS",
            "라이선스": "MIT",
            "주요 차이": "로컬 MLX 모델 또는 Apple Intelligence. 입력 일지가 기본으로 켜짐"
          },
          {
            "도구": "[Kerlig](/ko/power-local-llm/kerlig-review)",
            "플랫폼": "macOS",
            "라이선스": "Proprietary",
            "주요 차이": "1회 결제 유료 라이선스. 단축키로 여는 글쓰기·채팅 앱으로 자신의 API 키나 로컬 모델 사용"
          },
          {
            "도구": "[GPTLocalhost](/ko/power-local-llm/gptlocalhost-review)",
            "플랫폼": "macOS, Windows",
            "라이선스": "Closed source",
            "주요 차이": "자신의 로컬 모델 서버에 연결하는 Word 추가 기능"
          }
        ],
        "note": "어느 것도 Cotabby와 비교 시험하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Cotabby는 무료입니까?",
            "a": "네. 앱과 소스는 AGPL-3.0으로 무료이며, 연결한 외부 서버는 요금을 받을 수 있습니다."
          },
          {
            "q": "오프라인에서 쓸 수 있습니까?",
            "a": "관리자에 따르면 Apple Intelligence 엔진과 내려받은 모델 엔진은 설정 후 오프라인에서 동작합니다."
          },
          {
            "q": "Intel Mac이나 Windows에서 됩니까?",
            "a": "macOS 전용입니다. FAQ는 로컬 모델에 Apple Silicon을 강력히 권장합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Cotabby는 무료이고 코드를 확인할 수 있는 자동 완성을 원하며 베타 소프트웨어를 감수할 수 있는 Mac 사용자에게 맞습니다. 글이 Mac을 벗어나면 안 되면 Apple Intelligence나 내려받은 모델 엔진을 쓰고, 필요 없으면 화면 맥락을 끄십시오. 일부 웹 편집기에서는 결과가 고르지 않을 수 있습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Cotabby website](https://cotabby.app) — 기능, 요구 사항, 비교",
          "[README](https://github.com/FuJacob/cotabby/blob/main/README.md) — 엔진, 설치, 개인정보, 관리자",
          "[FAQ](https://github.com/FuJacob/cotabby/blob/main/FAQ.md) — 네트워크 동작과 권한",
          "[Privacy policy](https://cotabby.app/privacy) — 로컬 데이터와 네트워크 요청",
          "[Release notes](https://cotabby.app/release-notes) — 버전 0.7.0-beta",
          "[GitHub releases](https://github.com/FuJacob/cotabby/releases) — 릴리스 파일",
          "[Issue 983](https://github.com/FuJacob/cotabby/issues/983) — 열린 사용자 보고"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Pretype](/ko/power-local-llm/pretype-review) — 또 다른 Mac 로컬 자동 완성.",
          "[Kerlig](/ko/power-local-llm/kerlig-review) — 단축키로 쓰는 Mac 글쓰기 앱.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
