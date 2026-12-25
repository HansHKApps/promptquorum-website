// Kaman AI Translator Review (slug: kaman-ai-translator-review). Facts read 2026-12-25: mhkaman.com project page and developer article, GitHub README, releases and commits of Mohammad-Hasan-Kaman/kaman-ai-translator. Not hands-on tested. No pictures (owner rule 2026-12-25).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://mhkaman.com/en/projects/kaman-ai-translator/",
    "nugget": {
      "angle": "local server option documented in the README but not on the project page",
      "fact": "The GitHub README says an Ollama or LM Studio server keeps translation fully on your own machine. The project page on mhkaman.com lists Gemini and OpenAI-compatible APIs and does not mention a local server.",
      "sourceUrl": "https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator",
      "readDate": "2026-12-25"
    },
    "title": "Kaman AI Translator Review: The Local Option Is in the README",
    "seoTitle": "Kaman AI Translator: Local Option Only in the README",
    "intro": "[Kaman AI Translator](https://mhkaman.com/en/projects/kaman-ai-translator/) is a free, open-source Windows app that translates whole PDF and EPUB books between Persian, English, Arabic and French. Its GitHub README says it can use a local Ollama or LM Studio server, which the project page on the developer's site does not mention. This review rests on that page, the README and the GitHub releases, read on 25 December 2026; PromptQuorum has not installed or tested the app.",
    "metaDescription": "Kaman AI Translator is a free Windows book translator for PDF and EPUB. Its README adds local Ollama or LM Studio; requirements and limits checked.",
    "twitterDescription": "Kaman AI Translator review: a free Windows book translator. The local Ollama option is in the README, not on the project page. Sources read, not tested.",
    "audience": "Windows users who translate books or long documents between Persian, English, Arabic and French and want to know what the app needs, where text is sent and whether a local model is possible.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "kaman ai translator review",
    "targetKeywords": [
      "kaman ai translator",
      "kaman ai translator review",
      "translate pdf book persian",
      "epub translator windows",
      "translator ollama lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kaman AI Translator is a free, open-source Windows app that translates whole PDF and EPUB books between Persian, English, Arabic and French.** **According to its README, it can send text to a local Ollama or LM Studio server instead of a cloud provider.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Kaman AI Translator translate with a local model?",
        "answer": "According to the README, yes: it works with OpenAI-compatible servers, and it names Ollama and LM Studio as examples that keep translation on your own machine. Cloud providers (Google Gemini, Anthropic Claude and OpenAI-compatible APIs) are the other route.",
        "bullets": [
          "Windows 10 or 11, 64-bit only; the installer is about 165 MB.",
          "GPL-3.0; releases up to v3.3.0 were MIT, per the README.",
          "Latest release read: v3.6.18, published on 15 December 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Kaman AI Translator",
        "anchor": "before-you-install"
      },
      {
        "label": "Get Kaman AI Translator",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Kaman AI Translator Does",
        "anchor": "what-is"
      },
      {
        "label": "Models and Local Use",
        "anchor": "models-and-local-use"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kaman AI Translator is a Windows desktop app that translates whole PDF and EPUB books section by section with a model you connect."
          },
          {
            "type": "plain-terms",
            "text": "You open a book, pick a provider or a local server and let the app translate it, according to the project. The README says text goes only to the provider you choose."
          }
        ],
        "items": [
          "Free and open source (GPL-3.0); Windows 10 or 11 only.",
          "Twelve translation directions across Persian, English, Arabic and French.",
          "Providers: Google Gemini, Anthropic Claude or any OpenAI-compatible server, including local Ollama and LM Studio per the README.",
          "Per the README, the installer is not code-signed, so Windows SmartScreen may warn."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Kaman AI Translator",
        "content": "**Check where the text goes and which provider you connect before translating a book.**",
        "items": [
          "Local option: the [README](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) names Ollama and LM Studio as local servers; the [project page](https://mhkaman.com/en/projects/kaman-ai-translator/) lists Gemini and OpenAI-compatible APIs and does not mention a local server.",
          "Scanned pages: the developer says text-only local models cannot read scanned pages, because that path needs a vision-capable model.",
          "Secure connection: an optional built-in connection carries the app's own provider requests, key-page access, connectivity checks and update downloads; the README says book text and keys are not part of the checks or downloads.",
          "Cloud costs: the app is free, but provider fees are separate; the README says the app warns with a cost estimate for the paid Claude API.",
          "Not the same product: the developer's site also lists Kamand, a separate media downloader."
        ],
        "note": "Read on 25 December 2026. The project page and the README can differ; check the releases page for the current version."
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Kaman AI Translator",
        "content": [
          "**Download the setup .exe from the GitHub release page; the README calls it the only file you need, and Python is not required.** A source build with Python 3.11 or newer is also described."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://mhkaman.com/en/projects/kaman-ai-translator/)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases)"
          }
        ],
        "note": "No separate privacy policy or terms page was found on the developer's site; the README covers privacy. Hardware needs for a local model depend on the model you run."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Kaman AI Translator"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Kaman AI Translator": "v3.6.18"
          },
          {
            "Attribute": "Last updated",
            "Kaman AI Translator": "15 December 2026 (release v3.6.18)"
          },
          {
            "Attribute": "Licence",
            "Kaman AI Translator": "GPL-3.0"
          },
          {
            "Attribute": "Platforms",
            "Kaman AI Translator": "Windows 10 or 11, 64-bit"
          },
          {
            "Attribute": "Price",
            "Kaman AI Translator": "Free app; provider fees are separate"
          },
          {
            "Attribute": "Maker",
            "Kaman AI Translator": "Mohammad Hasan Kaman (individual developer)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Kaman AI Translator Does",
        "content": [
          "**Kaman AI Translator is a Windows desktop app that translates whole PDF and EPUB books with an AI model you connect.** The README says it extracts the book's structure, translates section by section, keeps a book-wide glossary and saves each finished page.",
          "It translates between Persian, English, Arabic and French in twelve directions and has a Persian, English or Arabic interface. In maximum-quality mode the README says it sends only flagged sections to a review pass."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Models and Local Use",
        "content": [
          "**Kaman AI Translator is hybrid: you choose whether a cloud provider or a local server does the translating.**"
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Local models",
            "What the project says": "Ollama, LM Studio (OpenAI-compatible servers)"
          },
          {
            "Item": "Cloud models",
            "What the project says": "Google Gemini, Anthropic Claude, OpenAI-compatible APIs"
          },
          {
            "Item": "Quality modes",
            "What the project says": "Fast mode (about one request per section) and a maximum-quality mode with a review pass"
          },
          {
            "Item": "Input formats",
            "What the project says": "PDF and EPUB"
          },
          {
            "Item": "Minimum PC",
            "What the project says": "Core i3 4th generation or equivalent, 2 GB RAM (4 GB recommended), about 500 MB disk, internet for provider requests"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the README, the app has no account system, no server of its own and no telemetry; book text goes from your computer only to the provider you choose.** API keys are encrypted with Windows DPAPI and stored locally. With a local server, requests stay on your machine. We did not inspect network traffic."
        ],
        "items": [
          "The README says the installer is not code-signed, so Windows may show a SmartScreen warning.",
          "The licence changed: releases up to v3.3.0 were MIT, later ones are GPL-3.0; the README also lists bundled components under AGPL-3.0 and GPL-3.0.",
          "The developer's own article says QC passes roughly double the cost, and that scanned pages skip QC because there is no source text to compare.",
          "PDF output with right-to-left layout is only on the roadmap in that article; the HTML export is the current route."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kaman AI Translator vs. Alternatives",
        "content": [
          "These translation tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Kaman AI Translator",
            "Pick it when": "You translate whole PDF or EPUB books between Persian, English, Arabic and French on Windows",
            "Price": "Free app; provider fees separate"
          },
          {
            "Tool": "[Argos Translate](/power-local-llm/argos-translate-review)",
            "Pick it when": "You want an offline translation library for Python or the command line",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[LibreTranslate](/power-local-llm/libretranslate-review)",
            "Pick it when": "You want to host a translation API and web interface yourself",
            "Price": "Free software; AGPL-3.0; paid hosted API optional"
          },
          {
            "Tool": "[Immersive Translate](/power-local-llm/immersive-translate-review)",
            "Pick it when": "You translate web pages, PDFs and subtitles in the browser or on a phone",
            "Price": "Freemium; closed source"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Kaman AI Translator free?",
            "a": "The app is free and open source under GPL-3.0. Cloud providers bill you separately, and the project page does not list a price for the app."
          },
          {
            "q": "Does it run on Mac or Linux?",
            "a": "The README says \"Windows only\" and requires 64-bit Windows 10 or 11. A source build with Python exists, but other systems are not documented."
          },
          {
            "q": "Does my book leave my computer?",
            "a": "With a cloud provider, the text goes to that provider. With a local Ollama or LM Studio server, the README says translation stays on your machine; we did not verify this with network tests."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Kaman AI Translator suits Windows users who need whole-book translation between Persian, English, Arabic and French and want to choose between cloud providers and a local server.",
          "Before you rely on it, read the README for the local option, remember that, per the README, the installer is not code-signed and that translation quality was not tested here."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Project page on mhkaman.com](https://mhkaman.com/en/projects/kaman-ai-translator/) — version, requirements and providers",
          "[GitHub README](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) — local servers, privacy, licence, install",
          "[Release v3.6.18](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18) — release date 15 December 2026",
          "[Developer article](https://mhkaman.com/en/articles/building-a-persian-first-desktop-translator-for-pdf-and-epub-books/) — design notes, local-model caveats, QC cost"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Argos Translate](/power-local-llm/argos-translate-review) — offline translation library.",
          "[LibreTranslate](/power-local-llm/libretranslate-review) — self-hosted translation API.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Productivity & Knowledge Tools",
    "title": "Kaman AI Translator Test: Lokale Option steht nur im README",
    "seoTitle": "Kaman AI Translator: Lokale Option nur im README",
    "intro": "[Kaman AI Translator](https://mhkaman.com/en/projects/kaman-ai-translator/) ist eine kostenlose Open-Source-App für Windows, die ganze PDF- und EPUB-Bücher zwischen Persisch, Englisch, Arabisch und Französisch übersetzt. Laut README auf GitHub kann sie einen lokalen Ollama- oder LM-Studio-Server nutzen; die Projektseite des Entwicklers erwähnt das nicht. Dieser Test stützt sich auf diese Seite, das README und die GitHub-Releases (gelesen am 25. Dezember 2026); PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "Kaman AI Translator übersetzt PDF- und EPUB-Bücher kostenlos unter Windows. Laut README auch mit lokalem Ollama; Anforderungen und Grenzen geprüft.",
    "twitterDescription": "Kaman AI Translator: kostenloser Buchübersetzer für Windows. Die lokale Ollama-Option steht im README, nicht auf der Projektseite. Quellen gelesen, nicht getestet.",
    "audience": "Windows-Nutzer, die Bücher oder lange Dokumente zwischen Persisch, Englisch, Arabisch und Französisch übersetzen und wissen wollen, was die App braucht, wohin der Text geht und ob ein lokales Modell möglich ist.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "kaman ai translator review",
    "targetKeywords": [
      "kaman ai translator",
      "kaman ai translator review",
      "translate pdf book persian",
      "epub translator windows",
      "translator ollama lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kaman AI Translator ist eine kostenlose Open-Source-App für Windows, die ganze PDF- und EPUB-Bücher zwischen Persisch, Englisch, Arabisch und Französisch übersetzt.** **Laut README kann sie Text an einen lokalen Ollama- oder LM-Studio-Server statt an einen Cloud-Anbieter senden.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Kaman AI Translator mit einem lokalen Modell übersetzen?",
        "answer": "Laut README ja: Die App arbeitet mit OpenAI-kompatiblen Servern und nennt Ollama und LM Studio als Beispiele, bei denen die Übersetzung auf dem eigenen Rechner bleibt. Die andere Möglichkeit sind Cloud-Anbieter (Google Gemini, Anthropic Claude und OpenAI-kompatible APIs).",
        "bullets": [
          "Nur Windows 10 oder 11 (64 Bit); das Installationsprogramm ist etwa 165 MB groß.",
          "GPL-3.0; Versionen bis v3.3.0 standen laut README unter MIT.",
          "Zuletzt gelesenes Release: v3.6.18, veröffentlicht am 15. Dezember 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Kaman AI Translator installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Kaman AI Translator bekommen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Kaman AI Translator macht",
        "anchor": "what-is"
      },
      {
        "label": "Modelle und lokale Nutzung",
        "anchor": "models-and-local-use"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kaman AI Translator ist eine Windows-Desktop-App, die ganze PDF- und EPUB-Bücher abschnittsweise mit einem von Ihnen angebundenen Modell übersetzt."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen ein Buch, wählen einen Anbieter oder einen lokalen Server und lassen die App übersetzen. Laut Projekt geht der Text nur an den gewählten Anbieter."
          }
        ],
        "items": [
          "Kostenlos und Open Source (GPL-3.0); nur Windows 10 oder 11.",
          "Zwölf Übersetzungsrichtungen zwischen Persisch, Englisch, Arabisch und Französisch.",
          "Anbieter: Google Gemini, Anthropic Claude oder jeder OpenAI-kompatible Server, laut README auch lokales Ollama und LM Studio.",
          "Laut README ist das Installationsprogramm nicht code-signiert; Windows SmartScreen kann warnen."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Kaman AI Translator installieren",
        "content": "**Prüfen Sie vor dem Übersetzen eines Buchs, wohin der Text geht und welchen Anbieter Sie anbinden.**",
        "items": [
          "Lokale Option: Das [README](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) nennt Ollama und LM Studio als lokale Server; die [Projektseite](https://mhkaman.com/en/projects/kaman-ai-translator/) führt Gemini und OpenAI-kompatible APIs auf und erwähnt keinen lokalen Server.",
          "Gescannte Seiten: Laut Entwickler können reine Textmodelle gescannte Seiten nicht lesen, weil dafür ein Modell mit Bildverständnis nötig ist.",
          "Sichere Verbindung: Eine optionale integrierte Verbindung übernimmt die Anbieteranfragen der App, den Zugriff auf Schlüsselseiten, Verbindungsprüfungen und Update-Downloads; laut README gehören Buchtext und Schlüssel nicht zu den Prüfungen oder Downloads.",
          "Cloud-Kosten: Die App ist kostenlos, Anbietergebühren kommen aber hinzu; laut README warnt die App bei der kostenpflichtigen Claude-API mit einer Kostenschätzung.",
          "Nicht dasselbe Produkt: Auf der Website des Entwicklers steht auch Kamand, ein separater Medien-Downloader."
        ],
        "note": "Gelesen am 25. Dezember 2026. Projektseite und README können voneinander abweichen; die aktuelle Version steht auf der Releases-Seite."
      },
      "getIt": {
        "id": "get-it",
        "title": "Kaman AI Translator bekommen",
        "content": [
          "**Laden Sie die Setup-.exe von der GitHub-Release-Seite herunter; laut README ist sie die einzige benötigte Datei, Python ist nicht nötig.** Ein Build aus dem Quellcode mit Python 3.11 oder neuer wird ebenfalls beschrieben."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[Website](https://mhkaman.com/en/projects/kaman-ai-translator/)"
          },
          {
            "Angebot": "Download",
            "Link": "[Download](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Quellcode](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Releases](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases)"
          }
        ],
        "note": "Auf der Website des Entwicklers wurde keine eigene Datenschutz- oder Nutzungsbedingungsseite gefunden; das README behandelt den Datenschutz. Die Hardware-Anforderungen für ein lokales Modell hängen vom gewählten Modell ab."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Kaman AI Translator"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Kaman AI Translator": "v3.6.18"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Kaman AI Translator": "15. Dezember 2026 (Release v3.6.18)"
          },
          {
            "Merkmal": "Lizenz",
            "Kaman AI Translator": "GPL-3.0"
          },
          {
            "Merkmal": "Plattformen",
            "Kaman AI Translator": "Windows 10 oder 11 (64 Bit)"
          },
          {
            "Merkmal": "Preis",
            "Kaman AI Translator": "Kostenlose App; Anbietergebühren kommen hinzu"
          },
          {
            "Merkmal": "Entwickler",
            "Kaman AI Translator": "Mohammad Hasan Kaman (Einzelentwickler)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Kaman AI Translator macht",
        "content": [
          "**Kaman AI Translator ist eine Windows-Desktop-App, die ganze PDF- und EPUB-Bücher mit einem von Ihnen angebundenen KI-Modell übersetzt.** Laut README liest sie die Buchstruktur aus, übersetzt abschnittsweise, führt ein buchweites Glossar und speichert jede fertige Seite.",
          "Es übersetzt in zwölf Richtungen zwischen Persisch, Englisch, Arabisch und Französisch und hat eine persische, englische oder arabische Oberfläche. Im Modus maximaler Qualität sendet es laut README nur markierte Abschnitte an einen Prüfdurchlauf."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelle und lokale Nutzung",
        "content": [
          "**Kaman AI Translator ist hybrid: Sie wählen, ob ein Cloud-Anbieter oder ein lokaler Server übersetzt.**"
        ],
        "columns": [
          "Angebot",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Angebot": "Lokale Modelle",
            "Laut Projekt": "Ollama, LM Studio (OpenAI-kompatible Server)"
          },
          {
            "Angebot": "Cloud-Modelle",
            "Laut Projekt": "Google Gemini, Anthropic Claude, OpenAI-kompatible APIs"
          },
          {
            "Angebot": "Qualitätsmodi",
            "Laut Projekt": "Schnellmodus (etwa eine Anfrage pro Abschnitt) und Modus maximaler Qualität mit Prüfdurchlauf"
          },
          {
            "Angebot": "Eingabeformate",
            "Laut Projekt": "PDF und EPUB"
          },
          {
            "Angebot": "Mindest-PC",
            "Laut Projekt": "Core i3 der 4. Generation oder gleichwertig, 2 GB RAM (4 GB empfohlen), etwa 500 MB Speicher, Internet für Anbieteranfragen"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut README hat die App kein Kontosystem, keinen eigenen Server und keine Telemetrie; der Buchtext geht von Ihrem Rechner nur an den gewählten Anbieter.** API-Schlüssel werden mit Windows DPAPI verschlüsselt und lokal gespeichert. Bei einem lokalen Server bleiben die Anfragen auf Ihrem Rechner. Den Netzwerkverkehr haben wir nicht geprüft."
        ],
        "items": [
          "Laut README ist das Installationsprogramm nicht code-signiert, daher kann Windows eine SmartScreen-Warnung zeigen.",
          "Die Lizenz hat sich geändert: Releases bis v3.3.0 standen unter MIT, spätere unter GPL-3.0; das README nennt außerdem mitgelieferte Komponenten unter AGPL-3.0 und GPL-3.0.",
          "Laut dem eigenen Artikel des Entwicklers verdoppeln QC-Durchläufe die Kosten ungefähr, und gescannte Seiten überspringen QC, weil kein Quelltext zum Vergleich vorliegt.",
          "Direkte PDF-Ausgabe mit Rechts-nach-links-Layout steht in diesem Artikel nur auf der Roadmap; der HTML-Export ist der aktuelle Weg."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kaman AI Translator im Vergleich mit Alternativen",
        "content": [
          "Diese Übersetzungswerkzeuge stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Kaman AI Translator",
            "Wählen, wenn": "Sie ganze PDF- oder EPUB-Bücher unter Windows zwischen Persisch, Englisch, Arabisch und Französisch übersetzen",
            "Preis": "Kostenlose App; Anbietergebühren extra"
          },
          {
            "Werkzeug": "[Argos Translate](/de/power-local-llm/argos-translate-review)",
            "Wählen, wenn": "Sie eine Offline-Übersetzungsbibliothek für Python oder die Kommandozeile suchen",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            "Wählen, wenn": "Sie eine Übersetzungs-API samt Weboberfläche selbst betreiben wollen",
            "Preis": "Freie Software; AGPL-3.0; bezahlte gehostete API optional"
          },
          {
            "Werkzeug": "[Immersive Translate](/de/power-local-llm/immersive-translate-review)",
            "Wählen, wenn": "Sie Webseiten, PDFs und Untertitel im Browser oder auf dem Smartphone übersetzen",
            "Preis": "Freemium; Closed Source"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Kaman AI Translator kostenlos?",
            "a": "Die App ist kostenlos und quelloffen unter GPL-3.0. Cloud-Anbieter berechnen separat, und die Projektseite nennt keinen Preis für die App."
          },
          {
            "q": "Läuft es unter macOS oder Linux?",
            "a": "Laut README nur Windows, und zwar 64-Bit-Windows 10 oder 11. Ein Build aus dem Quellcode mit Python existiert, andere Systeme sind aber nicht dokumentiert."
          },
          {
            "q": "Verlässt mein Buch meinen Rechner?",
            "a": "Bei einem Cloud-Anbieter geht der Text an diesen Anbieter. Bei einem lokalen Ollama- oder LM-Studio-Server bleibt die Übersetzung laut README auf Ihrem Rechner; mit Netzwerktests haben wir das nicht überprüft."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Kaman AI Translator passt zu Windows-Nutzern, die ganze Bücher zwischen Persisch, Englisch, Arabisch und Französisch übersetzen und zwischen Cloud-Anbietern und einem lokalen Server wählen möchten.",
          "Lesen Sie vor dem Einsatz das README zur lokalen Option, beachten Sie, dass das Installationsprogramm laut README nicht signiert ist und dass die Übersetzungsqualität hier nicht getestet wurde."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Projektseite auf mhkaman.com](https://mhkaman.com/en/projects/kaman-ai-translator/) — Version, Anforderungen und Anbieter",
          "[GitHub-README](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) — lokale Server, Datenschutz, Lizenz, Installation",
          "[Release v3.6.18](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18) — Veröffentlichung am 15. Dezember 2026",
          "[Artikel des Entwicklers](https://mhkaman.com/en/articles/building-a-persian-first-desktop-translator-for-pdf-and-epub-books/) — Designhinweise, Vorbehalte zu lokalen Modellen, QC-Kosten"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Argos Translate](/de/power-local-llm/argos-translate-review) — Offline-Übersetzungsbibliothek.",
          "[LibreTranslate](/de/power-local-llm/libretranslate-review) — selbst gehostete Übersetzungs-API.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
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
    "title": "Kaman AI Translator: la opción local solo aparece en el README",
    "seoTitle": "Kaman AI Translator: opción local solo en el README",
    "intro": "[Kaman AI Translator](https://mhkaman.com/en/projects/kaman-ai-translator/) es una app gratuita y de código abierto para Windows que traduce libros enteros en PDF y EPUB entre persa, inglés, árabe y francés. Según su README en GitHub, puede usar un servidor local de Ollama o LM Studio; la página del proyecto en el sitio del desarrollador no lo menciona. Esta reseña se basa en esa página, el README y las versiones de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado la app.",
    "metaDescription": "Kaman AI Translator traduce libros PDF y EPUB gratis en Windows. El README cita Ollama o LM Studio en local; requisitos, privacidad y límites revisados.",
    "twitterDescription": "Kaman AI Translator: traductor de libros gratis para Windows. La opción local con Ollama está en el README, no en la página del proyecto. Fuentes leídas, sin pruebas.",
    "audience": "Usuarios de Windows que traducen libros o documentos largos entre persa, inglés, árabe y francés y quieren saber qué necesita la app, adónde se envía el texto y si es posible un modelo local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "kaman ai translator review",
    "targetKeywords": [
      "kaman ai translator",
      "kaman ai translator review",
      "translate pdf book persian",
      "epub translator windows",
      "translator ollama lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kaman AI Translator es una app gratuita y de código abierto para Windows que traduce libros enteros en PDF y EPUB entre persa, inglés, árabe y francés.** **Según su README, puede enviar el texto a un servidor local de Ollama o LM Studio en lugar de a un proveedor en la nube.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Kaman AI Translator traducir con un modelo local?",
        "answer": "Según el README, sí: funciona con servidores compatibles con OpenAI y cita Ollama y LM Studio como ejemplos que mantienen la traducción en tu equipo. La otra vía son los proveedores en la nube (Google Gemini, Anthropic Claude y API compatibles con OpenAI).",
        "bullets": [
          "Solo Windows 10 u 11 de 64 bits; el instalador pesa unos 165 MB.",
          "GPL-3.0; las versiones hasta v3.3.0 eran MIT, según el README.",
          "Última versión leída: v3.6.18, publicada el 15 de diciembre de 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Kaman AI Translator",
        "anchor": "before-you-install"
      },
      {
        "label": "Conseguir Kaman AI Translator",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Kaman AI Translator",
        "anchor": "what-is"
      },
      {
        "label": "Modelos y uso local",
        "anchor": "models-and-local-use"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kaman AI Translator es una app de escritorio para Windows que traduce libros enteros en PDF y EPUB sección por sección con un modelo que tú conectas."
          },
          {
            "type": "plain-terms",
            "text": "Abres un libro, eliges un proveedor o un servidor local y dejas que la app traduzca. Según el proyecto, el texto solo va al proveedor que elijas."
          }
        ],
        "items": [
          "Gratis y de código abierto (GPL-3.0); solo Windows 10 u 11.",
          "Doce direcciones de traducción entre persa, inglés, árabe y francés.",
          "Proveedores: Google Gemini, Anthropic Claude o cualquier servidor compatible con OpenAI, incluidos Ollama y LM Studio locales según el README.",
          "Según el README, el instalador no está firmado, así que Windows SmartScreen puede avisar."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Kaman AI Translator",
        "content": "**Antes de traducir un libro, comprueba adónde va el texto y qué proveedor conectas.**",
        "items": [
          "Opción local: el [README](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) cita Ollama y LM Studio como servidores locales; la [página del proyecto](https://mhkaman.com/en/projects/kaman-ai-translator/) enumera Gemini y API compatibles con OpenAI y no menciona un servidor local.",
          "Páginas escaneadas: según el desarrollador, los modelos locales de solo texto no leen páginas escaneadas, porque hace falta un modelo con visión.",
          "Conexión segura: una conexión integrada opcional transporta las solicitudes de la app a los proveedores, el acceso a las páginas de claves, las comprobaciones de conectividad y las descargas de actualizaciones; según el README, el texto del libro y las claves no forman parte de esas comprobaciones ni descargas.",
          "Costes en la nube: la app es gratis, pero las tarifas de los proveedores van aparte; según el README, la app avisa con una estimación de coste para la API de pago de Claude.",
          "No es el mismo producto: el sitio del desarrollador también muestra Kamand, un descargador de medios aparte."
        ],
        "note": "Leído el 25 de diciembre de 2026. La página del proyecto y el README pueden diferir; consulta la página de versiones para la versión actual."
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Kaman AI Translator",
        "content": [
          "**Descarga el .exe de instalación desde la página de versiones de GitHub; según el README es el único archivo necesario y no hace falta Python.** También se describe una compilación desde el código fuente con Python 3.11 o superior."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://mhkaman.com/en/projects/kaman-ai-translator/)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Descarga](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[Versiones](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases)"
          }
        ],
        "note": "No se encontró una página aparte de privacidad ni de términos en el sitio del desarrollador; el README trata la privacidad. Los requisitos de hardware de un modelo local dependen del modelo que uses."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Kaman AI Translator"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Kaman AI Translator": "v3.6.18"
          },
          {
            "Atributo": "Última actualización",
            "Kaman AI Translator": "15 de diciembre de 2026 (versión v3.6.18)"
          },
          {
            "Atributo": "Licencia",
            "Kaman AI Translator": "GPL-3.0"
          },
          {
            "Atributo": "Plataformas",
            "Kaman AI Translator": "Windows 10 u 11 (64 bits)"
          },
          {
            "Atributo": "Precio",
            "Kaman AI Translator": "App gratuita; las tarifas de los proveedores van aparte"
          },
          {
            "Atributo": "Desarrollador",
            "Kaman AI Translator": "Mohammad Hasan Kaman (desarrollador individual)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Kaman AI Translator",
        "content": [
          "**Kaman AI Translator es una app de escritorio para Windows que traduce libros enteros en PDF y EPUB con un modelo de IA que tú conectas.** Según el README, extrae la estructura del libro, traduce sección por sección, mantiene un glosario de todo el libro y guarda cada página terminada.",
          "Traduce en doce direcciones entre persa, inglés, árabe y francés y ofrece interfaz en persa, inglés o árabe. En el modo de máxima calidad, el README indica que solo envía las secciones marcadas a una pasada de revisión."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos y uso local",
        "content": [
          "**Kaman AI Translator es híbrido: tú eliges si traduce un proveedor en la nube o un servidor local.**"
        ],
        "columns": [
          "Elemento",
          "Según el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Modelos locales",
            "Según el proyecto": "Ollama, LM Studio (servidores compatibles con OpenAI)"
          },
          {
            "Elemento": "Modelos en la nube",
            "Según el proyecto": "Google Gemini, Anthropic Claude, API compatibles con OpenAI"
          },
          {
            "Elemento": "Modos de calidad",
            "Según el proyecto": "Modo rápido (aproximadamente una solicitud por sección) y modo de máxima calidad con revisión"
          },
          {
            "Elemento": "Formatos de entrada",
            "Según el proyecto": "PDF y EPUB"
          },
          {
            "Elemento": "PC mínimo",
            "Según el proyecto": "Core i3 de 4.ª generación o equivalente, 2 GB de RAM (4 GB recomendados), unos 500 MB de disco, internet para las solicitudes a proveedores"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el README, la app no tiene sistema de cuentas, servidor propio ni telemetría; el texto del libro va de tu equipo solo al proveedor que elijas.** Las claves de API se cifran con Windows DPAPI y se guardan en local. Con un servidor local, las solicitudes se quedan en tu equipo. No inspeccionamos el tráfico de red."
        ],
        "items": [
          "Según el README, el instalador no está firmado, por lo que Windows puede mostrar un aviso de SmartScreen.",
          "La licencia cambió: las versiones hasta v3.3.0 eran MIT y las posteriores son GPL-3.0; el README también menciona componentes incluidos bajo AGPL-3.0 y GPL-3.0.",
          "Según el propio artículo del desarrollador, las pasadas de control de calidad duplican aproximadamente el coste, y las páginas escaneadas las omiten porque no hay texto fuente que comparar.",
          "La salida directa en PDF con diseño de derecha a izquierda solo figura en la hoja de ruta de ese artículo; la exportación HTML es la vía actual."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kaman AI Translator frente a las alternativas",
        "content": [
          "Estas herramientas de traducción también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Kaman AI Translator",
            "Elígela si": "Traduces libros enteros en PDF o EPUB entre persa, inglés, árabe y francés en Windows",
            "Precio": "App gratuita; tarifas de proveedores aparte"
          },
          {
            "Herramienta": "[Argos Translate](/es/power-local-llm/argos-translate-review)",
            "Elígela si": "Quieres una biblioteca de traducción sin conexión para Python o la línea de comandos",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            "Elígela si": "Quieres alojar tú mismo una API de traducción con interfaz web",
            "Precio": "Software libre; AGPL-3.0; API alojada de pago opcional"
          },
          {
            "Herramienta": "[Immersive Translate](/es/power-local-llm/immersive-translate-review)",
            "Elígela si": "Traduces páginas web, PDF y subtítulos en el navegador o en el móvil",
            "Precio": "Freemium; código cerrado"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Kaman AI Translator es gratis?",
            "a": "La app es gratuita y de código abierto bajo GPL-3.0. Los proveedores en la nube cobran aparte, y la página del proyecto no indica precio para la app."
          },
          {
            "q": "¿Funciona en Mac o Linux?",
            "a": "El README dice «solo Windows» y exige Windows 10 u 11 de 64 bits. Existe una compilación desde el código fuente con Python, pero otros sistemas no están documentados."
          },
          {
            "q": "¿Sale mi libro de mi equipo?",
            "a": "Con un proveedor en la nube, el texto va a ese proveedor. Con un servidor local de Ollama o LM Studio, el README dice que la traducción se queda en tu equipo; no lo verificamos con pruebas de red."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Kaman AI Translator encaja con usuarios de Windows que necesitan traducir libros enteros entre persa, inglés, árabe y francés y quieren elegir entre proveedores en la nube y un servidor local.",
          "Antes de confiar en ella, lee el README sobre la opción local, ten presente que, según el README, el instalador no está firmado y que aquí no se probó la calidad de la traducción."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página del proyecto en mhkaman.com](https://mhkaman.com/en/projects/kaman-ai-translator/) — versión, requisitos y proveedores",
          "[README de GitHub](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) — servidores locales, privacidad, licencia, instalación",
          "[Versión v3.6.18](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18) — publicada el 15 de diciembre de 2026",
          "[Artículo del desarrollador](https://mhkaman.com/en/articles/building-a-persian-first-desktop-translator-for-pdf-and-epub-books/) — notas de diseño, salvedades de modelos locales, coste del control"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Argos Translate](/es/power-local-llm/argos-translate-review) — biblioteca de traducción sin conexión.",
          "[LibreTranslate](/es/power-local-llm/libretranslate-review) — API de traducción autoalojada.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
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
    "title": "Avis Kaman AI Translator : l’option locale est dans le README",
    "seoTitle": "Kaman AI Translator : option locale dans le README",
    "intro": "[Kaman AI Translator](https://mhkaman.com/en/projects/kaman-ai-translator/) est une application Windows gratuite et open source qui traduit des livres entiers au format PDF et EPUB entre le persan, l’anglais, l’arabe et le français. Selon son README sur GitHub, elle peut utiliser un serveur local Ollama ou LM Studio ; la page du projet sur le site du développeur ne le mentionne pas. Cet avis s’appuie sur cette page, le README et les versions GitHub, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé l’application.",
    "metaDescription": "Kaman AI Translator traduit des livres PDF et EPUB sous Windows, gratuit. Le README cite Ollama ou LM Studio en local ; prérequis et limites vérifiés.",
    "twitterDescription": "Kaman AI Translator : traducteur de livres gratuit pour Windows. L’option locale Ollama est dans le README, pas sur la page du projet. Sources lues, non testé.",
    "audience": "Utilisateurs Windows qui traduisent des livres ou de longs documents entre persan, anglais, arabe et français et veulent savoir ce que l’application exige, où part le texte et si un modèle local est possible.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "kaman ai translator review",
    "targetKeywords": [
      "kaman ai translator",
      "kaman ai translator review",
      "translate pdf book persian",
      "epub translator windows",
      "translator ollama lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kaman AI Translator est une application Windows gratuite et open source qui traduit des livres PDF et EPUB entiers entre persan, anglais, arabe et français.** **Selon son README, elle peut envoyer le texte à un serveur local Ollama ou LM Studio plutôt qu’à un fournisseur cloud.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Kaman AI Translator peut-il traduire avec un modèle local ?",
        "answer": "Selon le README, oui : l’application fonctionne avec des serveurs compatibles OpenAI et cite Ollama et LM Studio comme exemples qui gardent la traduction sur votre machine. L’autre voie passe par des fournisseurs cloud (Google Gemini, Anthropic Claude et API compatibles OpenAI).",
        "bullets": [
          "Windows 10 ou 11 en 64 bits uniquement ; le programme d’installation pèse environ 165 Mo.",
          "GPL-3.0 ; les versions jusqu’à v3.3.0 étaient sous MIT, selon le README.",
          "Dernière version lue : v3.6.18, publiée le 15 décembre 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Kaman AI Translator",
        "anchor": "before-you-install"
      },
      {
        "label": "Obtenir Kaman AI Translator",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Kaman AI Translator",
        "anchor": "what-is"
      },
      {
        "label": "Modèles et usage local",
        "anchor": "models-and-local-use"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kaman AI Translator est une application de bureau Windows qui traduit des livres PDF et EPUB entiers, section par section, avec un modèle que vous connectez."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez un livre, choisissez un fournisseur ou un serveur local et laissez l’application traduire. Selon le projet, le texte ne part que chez le fournisseur choisi."
          }
        ],
        "items": [
          "Gratuit et open source (GPL-3.0) ; Windows 10 ou 11 uniquement.",
          "Douze sens de traduction entre persan, anglais, arabe et français.",
          "Fournisseurs : Google Gemini, Anthropic Claude ou tout serveur compatible OpenAI, y compris Ollama et LM Studio en local selon le README.",
          "Selon le README, le programme d’installation n’est pas signé ; Windows SmartScreen peut avertir."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Kaman AI Translator",
        "content": "**Avant de traduire un livre, vérifiez où part le texte et quel fournisseur vous connectez.**",
        "items": [
          "Option locale : le [README](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) cite Ollama et LM Studio comme serveurs locaux ; la [page du projet](https://mhkaman.com/en/projects/kaman-ai-translator/) liste Gemini et des API compatibles OpenAI et ne mentionne pas de serveur local.",
          "Pages numérisées : selon le développeur, les modèles locaux texte seul ne lisent pas les pages numérisées, car il faut un modèle capable de vision.",
          "Connexion sécurisée : une connexion intégrée facultative transporte les requêtes de l’application vers les fournisseurs, l’accès aux pages de clés, les tests de connectivité et les mises à jour ; selon le README, le texte du livre et les clés n’en font pas partie.",
          "Coûts cloud : l’application est gratuite, mais les frais des fournisseurs s’y ajoutent ; selon le README, elle affiche une estimation de coût pour l’API Claude payante.",
          "Pas le même produit : le site du développeur présente aussi Kamand, un téléchargeur de médias distinct."
        ],
        "note": "Lu le 25 décembre 2026. La page du projet et le README peuvent différer ; consultez la page des versions pour la version actuelle."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Kaman AI Translator",
        "content": [
          "**Téléchargez le .exe d’installation sur la page de version GitHub ; selon le README, c’est le seul fichier nécessaire, Python n’est pas requis.** Une compilation depuis les sources avec Python 3.11 ou plus récent est aussi décrite."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://mhkaman.com/en/projects/kaman-ai-translator/)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Téléchargement](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator)"
          },
          {
            "Élément": "Versions",
            "Lien": "[Versions](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases)"
          }
        ],
        "note": "Aucune page distincte de confidentialité ou de conditions n’a été trouvée sur le site du développeur ; le README traite la confidentialité. Les besoins matériels pour un modèle local dépendent du modèle utilisé."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Critère",
          "Kaman AI Translator"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Kaman AI Translator": "v3.6.18"
          },
          {
            "Critère": "Dernière mise à jour",
            "Kaman AI Translator": "15 décembre 2026 (version v3.6.18)"
          },
          {
            "Critère": "Licence",
            "Kaman AI Translator": "GPL-3.0"
          },
          {
            "Critère": "Plateformes",
            "Kaman AI Translator": "Windows 10 ou 11 (64 bits)"
          },
          {
            "Critère": "Prix",
            "Kaman AI Translator": "Application gratuite ; frais des fournisseurs en sus"
          },
          {
            "Critère": "Éditeur",
            "Kaman AI Translator": "Mohammad Hasan Kaman (développeur indépendant)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Kaman AI Translator",
        "content": [
          "**Kaman AI Translator est une application de bureau Windows qui traduit des livres PDF et EPUB entiers avec un modèle d’IA que vous connectez.** Selon le README, elle extrait la structure du livre, traduit section par section, tient un glossaire valable pour tout le livre et enregistre chaque page terminée.",
          "Elle traduit dans douze sens entre persan, anglais, arabe et français et propose une interface en persan, anglais ou arabe. En mode qualité maximale, le README indique qu’elle n’envoie que les sections signalées à une passe de relecture."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modèles et usage local",
        "content": [
          "**Kaman AI Translator est hybride : vous choisissez si la traduction est faite par un fournisseur cloud ou un serveur local.**"
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Modèles locaux",
            "Selon le projet": "Ollama, LM Studio (serveurs compatibles OpenAI)"
          },
          {
            "Élément": "Modèles cloud",
            "Selon le projet": "Google Gemini, Anthropic Claude, API compatibles OpenAI"
          },
          {
            "Élément": "Modes de qualité",
            "Selon le projet": "Mode rapide (environ une requête par section) et mode qualité maximale avec relecture"
          },
          {
            "Élément": "Formats d’entrée",
            "Selon le projet": "PDF et EPUB"
          },
          {
            "Élément": "PC minimum",
            "Selon le projet": "Core i3 4e génération ou équivalent, 2 Go de RAM (4 Go conseillés), environ 500 Mo de disque, internet pour les requêtes aux fournisseurs"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon le README, l’application n’a ni système de comptes, ni serveur propre, ni télémétrie ; le texte du livre part de votre ordinateur uniquement vers le fournisseur choisi.** Les clés API sont chiffrées avec Windows DPAPI et stockées localement. Avec un serveur local, les requêtes restent sur votre machine. Nous n’avons pas inspecté le trafic réseau."
        ],
        "items": [
          "Selon le README, le programme d’installation n’est pas signé ; Windows peut afficher un avertissement SmartScreen.",
          "La licence a changé : les versions jusqu’à v3.3.0 étaient sous MIT, les suivantes sous GPL-3.0 ; le README cite aussi des composants fournis sous AGPL-3.0 et GPL-3.0.",
          "Selon l’article du développeur, les passes de contrôle qualité doublent à peu près le coût, et les pages numérisées les sautent faute de texte source à comparer.",
          "La sortie PDF directe avec mise en page de droite à gauche n’est qu’à l’état de feuille de route dans cet article ; l’export HTML est la voie actuelle."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kaman AI Translator face aux alternatives",
        "content": [
          "Ces outils de traduction figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Kaman AI Translator",
            "À choisir si": "Vous traduisez des livres PDF ou EPUB entiers entre persan, anglais, arabe et français sous Windows",
            "Prix": "Application gratuite ; frais des fournisseurs en sus"
          },
          {
            "Outil": "[Argos Translate](/fr/power-local-llm/argos-translate-review)",
            "À choisir si": "Vous voulez une bibliothèque de traduction hors ligne pour Python ou la ligne de commande",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            "À choisir si": "Vous voulez héberger vous-même une API de traduction avec interface web",
            "Prix": "Logiciel libre ; AGPL-3.0 ; API hébergée payante en option"
          },
          {
            "Outil": "[Immersive Translate](/fr/power-local-llm/immersive-translate-review)",
            "À choisir si": "Vous traduisez des pages web, des PDF et des sous-titres dans le navigateur ou sur mobile",
            "Prix": "Freemium ; code fermé"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Kaman AI Translator est-il gratuit ?",
            "a": "L’application est gratuite et open source sous GPL-3.0. Les fournisseurs cloud facturent séparément, et la page du projet n’indique aucun prix pour l’application."
          },
          {
            "q": "Fonctionne-t-il sous macOS ou Linux ?",
            "a": "Le README indique « Windows only » et exige Windows 10 ou 11 en 64 bits. Une compilation depuis les sources avec Python existe, mais les autres systèmes ne sont pas documentés."
          },
          {
            "q": "Mon livre quitte-t-il mon ordinateur ?",
            "a": "Avec un fournisseur cloud, le texte part chez lui. Avec un serveur local Ollama ou LM Studio, le README indique que la traduction reste sur votre machine ; nous ne l’avons pas vérifié par des tests réseau."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Kaman AI Translator convient aux utilisateurs Windows qui traduisent des livres entiers entre persan, anglais, arabe et français et veulent choisir entre fournisseurs cloud et serveur local.",
          "Avant de vous y fier, lisez le README pour l’option locale, rappelez-vous que, selon le README, le programme d’installation n’est pas signé et que la qualité de traduction n’a pas été testée ici."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page du projet sur mhkaman.com](https://mhkaman.com/en/projects/kaman-ai-translator/) — version, prérequis et fournisseurs",
          "[README GitHub](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) — serveurs locaux, confidentialité, licence, installation",
          "[Version v3.6.18](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18) — publiée le 15 décembre 2026",
          "[Article du développeur](https://mhkaman.com/en/articles/building-a-persian-first-desktop-translator-for-pdf-and-epub-books/) — notes de conception, réserves sur les modèles locaux, coût du contrôle"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Argos Translate](/fr/power-local-llm/argos-translate-review) — bibliothèque de traduction hors ligne.",
          "[LibreTranslate](/fr/power-local-llm/libretranslate-review) — API de traduction auto-hébergée.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "title": "Kaman AI Translator レビュー：ローカル利用はREADMEにだけ記載",
    "seoTitle": "Kaman AI Translator：ローカル利用はREADMEのみ",
    "intro": "[Kaman AI Translator](https://mhkaman.com/en/projects/kaman-ai-translator/)は、PDFとEPUBの書籍をまるごとペルシア語・英語・アラビア語・フランス語の間で翻訳する、無料のオープンソースWindowsアプリです。GitHubのREADMEによると、ローカルのOllamaまたはLM Studioサーバーも使えますが、開発者サイトのプロジェクトページにはその記載がありません。本レビューはそのページ、README、GitHubのリリースを2026年12月25日に確認した内容に基づいており、PromptQuorumはアプリをインストールもテストもしていません。",
    "metaDescription": "PDF・EPUB書籍を翻訳する無料のWindowsアプリKaman AI Translator。READMEにローカルのOllama・LM Studio対応あり。動作環境、プライバシー、制限を確認。",
    "twitterDescription": "Kaman AI Translator：無料のWindows向け書籍翻訳アプリ。ローカルのOllama対応はREADMEにあり、プロジェクトページにはありません。情報源の確認のみで未テストです。",
    "audience": "ペルシア語・英語・アラビア語・フランス語の間で書籍や長文を翻訳するWindowsユーザーで、必要な環境、テキストの送信先、ローカルモデルが使えるかを知りたい方。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "kaman ai translator review",
    "targetKeywords": [
      "kaman ai translator",
      "kaman ai translator review",
      "translate pdf book persian",
      "epub translator windows",
      "translator ollama lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kaman AI Translatorは、PDFとEPUBの書籍をまるごとペルシア語・英語・アラビア語・フランス語の間で翻訳する、無料のオープンソースWindowsアプリです。** **READMEによると、クラウド事業者の代わりにローカルのOllamaまたはLM Studioサーバーへテキストを送れます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Kaman AI Translatorはローカルモデルで翻訳できますか？",
        "answer": "READMEによると可能です。OpenAI互換サーバーに対応し、翻訳を自分のPC内にとどめる例としてOllamaとLM Studioを挙げています。もう一つの方法はクラウド事業者（Google Gemini、Anthropic Claude、OpenAI互換API）です。",
        "bullets": [
          "Windows 10/11の64ビットのみ。インストーラーは約165 MBです。",
          "GPL-3.0。READMEによるとv3.3.0までのリリースはMITでした。",
          "確認した最新リリース：v3.6.18（2026年12月15日公開）。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Kaman AI Translatorをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Kaman AI Translatorの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Kaman AI Translatorでできること",
        "anchor": "what-is"
      },
      {
        "label": "モデルとローカル利用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "評価",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kaman AI Translatorは、接続したモデルでPDFとEPUBの書籍をセクションごとに翻訳するWindowsデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "書籍を開き、事業者かローカルサーバーを選んで翻訳させます。プロジェクトによると、テキストは選んだ事業者以外には送られません。"
          }
        ],
        "items": [
          "無料のオープンソース（GPL-3.0）。Windows 10/11のみ。",
          "ペルシア語・英語・アラビア語・フランス語の間で12の翻訳方向に対応。",
          "事業者：Google Gemini、Anthropic Claude、またはOpenAI互換サーバー（READMEではローカルのOllamaとLM Studioも可）。",
          "READMEによると、インストーラーはコード署名されていないため、Windows SmartScreenが警告する場合があります。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Kaman AI Translatorをインストールする前に",
        "content": "**書籍を翻訳する前に、テキストの送信先と接続する事業者を確認してください。**",
        "items": [
          "ローカル利用：[README](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator)はOllamaとLM Studioをローカルサーバーとして挙げていますが、[プロジェクトページ](https://mhkaman.com/en/projects/kaman-ai-translator/)はGeminiとOpenAI互換APIを挙げるだけで、ローカルサーバーには触れていません。",
          "スキャンしたページ：開発者によると、テキスト専用のローカルモデルではスキャンページを読めず、画像対応モデルが必要です。",
          "セキュア接続：任意の内蔵接続が、アプリ自身の事業者向けリクエスト、キー取得ページへのアクセス、接続確認、更新ダウンロードを運びます。READMEによると、書籍テキストとキーは確認や更新に含まれません。",
          "クラウド費用：アプリは無料ですが事業者の料金は別で、READMEによると有料のClaude APIでは費用の見積もりを表示して警告します。",
          "別製品に注意：開発者のサイトにはメディアダウンローダーのKamandも掲載されていますが、別のアプリです。"
        ],
        "note": "2026年12月25日に確認。プロジェクトページとREADMEは内容が異なる場合があります。最新版はリリースページで確認してください。"
      },
      "getIt": {
        "id": "get-it",
        "title": "Kaman AI Translatorの入手方法",
        "content": [
          "**GitHubのリリースページからセットアップ用の.exeをダウンロードします。READMEによると必要なファイルはこれだけで、Pythonは不要です。** Python 3.11以降でのソースからのビルドも説明されています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://mhkaman.com/en/projects/kaman-ai-translator/)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[ダウンロード](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator)"
          },
          {
            "項目": "リリース",
            "リンク": "[リリース](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases)"
          }
        ],
        "note": "開発者サイトに独立したプライバシーポリシーや利用規約のページは見つかりませんでした。プライバシーについてはREADMEに記載があります。ローカルモデルに必要なハードウェアは使うモデルによります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Kaman AI Translator"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Kaman AI Translator": "v3.6.18"
          },
          {
            "項目": "最終更新",
            "Kaman AI Translator": "2026年12月15日（リリースv3.6.18）"
          },
          {
            "項目": "ライセンス",
            "Kaman AI Translator": "GPL-3.0"
          },
          {
            "項目": "対応環境",
            "Kaman AI Translator": "Windows 10/11（64ビット）"
          },
          {
            "項目": "価格",
            "Kaman AI Translator": "アプリは無料、事業者の料金は別"
          },
          {
            "項目": "開発元",
            "Kaman AI Translator": "Mohammad Hasan Kaman（個人開発者）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Kaman AI Translatorでできること",
        "content": [
          "**Kaman AI Translatorは、接続したAIモデルでPDFとEPUBの書籍をまるごと翻訳するWindowsデスクトップアプリです。** READMEによると、書籍の構造を抽出してセクションごとに翻訳し、書籍全体の用語集を保持し、完成したページごとに保存します。",
          "ペルシア語・英語・アラビア語・フランス語の間で12方向の翻訳に対応し、画面はペルシア語・英語・アラビア語から選べます。READMEによると、最高品質モードでは、チェックで引っかかったセクションだけを校閲パスに送ります。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "モデルとローカル利用",
        "content": [
          "**Kaman AI Translatorはハイブリッド型で、翻訳をクラウド事業者とローカルサーバーのどちらに任せるかを選べます。**"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "ローカルモデル",
            "プロジェクトの説明": "Ollama、LM Studio（OpenAI互換サーバー）"
          },
          {
            "項目": "クラウドモデル",
            "プロジェクトの説明": "Google Gemini、Anthropic Claude、OpenAI互換API"
          },
          {
            "項目": "品質モード",
            "プロジェクトの説明": "高速モード（セクションごとに約1リクエスト）と、校閲パスを含む最高品質モード"
          },
          {
            "項目": "入力形式",
            "プロジェクトの説明": "PDFとEPUB"
          },
          {
            "項目": "最小構成",
            "プロジェクトの説明": "第4世代Core i3相当、RAM 2 GB（4 GB推奨）、ディスク約500 MB、事業者へのリクエスト用にインターネット接続"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**READMEによると、アプリにアカウント機能も独自サーバーもテレメトリもなく、書籍テキストは選んだ事業者にのみ送られます。** APIキーはWindows DPAPIで暗号化されてローカルに保存されます。ローカルサーバーを使う場合、リクエストは自分のPC内にとどまります。ネットワーク通信は確認していません。"
        ],
        "items": [
          "READMEによるとインストーラーはコード署名されていないため、WindowsがSmartScreenの警告を表示することがあります。",
          "ライセンスは変更されています。v3.3.0までのリリースはMIT、それ以降はGPL-3.0で、READMEは同梱コンポーネントのAGPL-3.0とGPL-3.0にも触れています。",
          "開発者自身の記事によると、品質チェックのパスで費用はおよそ2倍になり、スキャンページは比較できる元テキストがないためチェックが省かれます。",
          "その記事では、右から左へのレイアウトでのPDF直接出力は今後の計画にとどまり、現在はHTMLエクスポートを使います。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kaman AI Translatorと代替ツール",
        "content": [
          "次の翻訳ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Kaman AI Translator",
            "向いている場合": "Windowsでペルシア語・英語・アラビア語・フランス語のPDF／EPUB書籍を丸ごと翻訳したい",
            "価格": "アプリは無料、事業者の料金は別"
          },
          {
            "ツール": "[Argos Translate](/ja/power-local-llm/argos-translate-review)",
            "向いている場合": "Pythonやコマンドラインのオフライン翻訳ライブラリが欲しい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[LibreTranslate](/ja/power-local-llm/libretranslate-review)",
            "向いている場合": "翻訳APIとWebインターフェースを自分でホストしたい",
            "価格": "無料ソフト、AGPL-3.0、有料のホスト型APIは任意"
          },
          {
            "ツール": "[Immersive Translate](/ja/power-local-llm/immersive-translate-review)",
            "向いている場合": "ブラウザやスマートフォンでWebページ、PDF、字幕を翻訳したい",
            "価格": "フリーミアム、クローズドソース"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Kaman AI Translatorは無料ですか？",
            "a": "アプリは無料で、GPL-3.0のオープンソースです。クラウド事業者の料金は別で、プロジェクトページにはアプリの価格の記載がありません。"
          },
          {
            "q": "MacやLinuxで動きますか？",
            "a": "READMEには「Windows only」とあり、64ビットのWindows 10/11が必要です。Pythonでのソースビルドはありますが、他のOSは文書化されていません。"
          },
          {
            "q": "書籍のテキストはPCの外に出ますか？",
            "a": "クラウド事業者を使うとテキストはその事業者に送られます。ローカルのOllamaまたはLM Studioサーバーでは、READMEによると翻訳は自分のPC内にとどまりますが、ネットワークテストでは確認していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": [
          "Kaman AI Translatorは、Windowsでペルシア語・英語・アラビア語・フランス語の書籍を丸ごと翻訳し、クラウド事業者とローカルサーバーを選びたい人に向いています。",
          "利用前にローカル利用についてREADMEを読み、READMEによるとインストーラーが未署名であること、翻訳品質は今回テストしていないことに留意してください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[mhkaman.comのプロジェクトページ](https://mhkaman.com/en/projects/kaman-ai-translator/) — バージョン、要件、事業者",
          "[GitHubのREADME](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) — ローカルサーバー、プライバシー、ライセンス、インストール",
          "[リリースv3.6.18](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18) — 2026年12月15日公開",
          "[開発者の記事](https://mhkaman.com/en/articles/building-a-persian-first-desktop-translator-for-pdf-and-epub-books/) — 設計メモ、ローカルモデルの注意点、チェックの費用"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Argos Translate](/ja/power-local-llm/argos-translate-review) — オフライン翻訳ライブラリ。",
          "[LibreTranslate](/ja/power-local-llm/libretranslate-review) — セルフホスト型の翻訳API。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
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
    "title": "Kaman AI Translator: a opção local está só no README",
    "seoTitle": "Kaman AI Translator: opção local só no README do projeto",
    "intro": "[Kaman AI Translator](https://mhkaman.com/en/projects/kaman-ai-translator/) é um app gratuito e de código aberto para Windows que traduz livros inteiros em PDF e EPUB entre persa, inglês, árabe e francês. Segundo o README no GitHub, ele pode usar um servidor local do Ollama ou do LM Studio; a página do projeto no site do desenvolvedor não menciona isso. Esta análise se baseia nessa página, no README e nas versões do GitHub, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o app.",
    "metaDescription": "Kaman AI Translator traduz livros PDF e EPUB de graça no Windows. O README cita Ollama ou LM Studio locais; requisitos e limites conferidos.",
    "twitterDescription": "Kaman AI Translator: tradutor de livros gratuito para Windows. A opção local com Ollama está no README, não na página do projeto. Fontes lidas, sem testes.",
    "audience": "Usuários de Windows que traduzem livros ou documentos longos entre persa, inglês, árabe e francês e querem saber o que o app exige, para onde o texto é enviado e se um modelo local é possível.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "kaman ai translator review",
    "targetKeywords": [
      "kaman ai translator",
      "kaman ai translator review",
      "translate pdf book persian",
      "epub translator windows",
      "translator ollama lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Kaman AI Translator é um app gratuito e de código aberto para Windows que traduz livros inteiros em PDF e EPUB entre persa, inglês, árabe e francês.** **Segundo o README, ele pode enviar o texto a um servidor local do Ollama ou do LM Studio em vez de a um provedor na nuvem.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Kaman AI Translator consegue traduzir com um modelo local?",
        "answer": "Segundo o README, sim: funciona com servidores compatíveis com a OpenAI e cita Ollama e LM Studio como exemplos que mantêm a tradução no seu computador. O outro caminho são provedores na nuvem (Google Gemini, Anthropic Claude e APIs compatíveis com a OpenAI).",
        "bullets": [
          "Somente Windows 10 ou 11 de 64 bits; o instalador tem cerca de 165 MB.",
          "GPL-3.0; as versões até a v3.3.0 eram MIT, segundo o README.",
          "Última versão lida: v3.6.18, publicada em 15 de dezembro de 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Kaman AI Translator",
        "anchor": "before-you-install"
      },
      {
        "label": "Obter o Kaman AI Translator",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Kaman AI Translator faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelos e uso local",
        "anchor": "models-and-local-use"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Kaman AI Translator é um app de desktop para Windows que traduz livros inteiros em PDF e EPUB, seção por seção, com um modelo que você conecta."
          },
          {
            "type": "plain-terms",
            "text": "Você abre um livro, escolhe um provedor ou um servidor local e deixa o app traduzir. Segundo o projeto, o texto vai apenas ao provedor escolhido."
          }
        ],
        "items": [
          "Gratuito e de código aberto (GPL-3.0); somente Windows 10 ou 11.",
          "Doze direções de tradução entre persa, inglês, árabe e francês.",
          "Provedores: Google Gemini, Anthropic Claude ou qualquer servidor compatível com a OpenAI, incluindo Ollama e LM Studio locais segundo o README.",
          "Segundo o README, o instalador não é assinado digitalmente, então o Windows SmartScreen pode avisar."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Kaman AI Translator",
        "content": "**Antes de traduzir um livro, confira para onde o texto vai e qual provedor você conecta.**",
        "items": [
          "Opção local: o [README](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) cita Ollama e LM Studio como servidores locais; a [página do projeto](https://mhkaman.com/en/projects/kaman-ai-translator/) lista Gemini e APIs compatíveis com a OpenAI e não menciona servidor local.",
          "Páginas digitalizadas: segundo o desenvolvedor, modelos locais só de texto não leem páginas digitalizadas, pois é preciso um modelo com visão.",
          "Conexão segura: uma conexão integrada opcional leva as requisições do app aos provedores, o acesso às páginas de chaves, as verificações de conectividade e os downloads de atualização; segundo o README, o texto do livro e as chaves não fazem parte dessas verificações nem downloads.",
          "Custos na nuvem: o app é gratuito, mas as tarifas dos provedores são separadas; segundo o README, o app avisa com uma estimativa de custo para a API paga do Claude.",
          "Não é o mesmo produto: o site do desenvolvedor também lista o Kamand, um downloader de mídia separado."
        ],
        "note": "Lido em 25 de dezembro de 2026. A página do projeto e o README podem divergir; consulte a página de versões para a atual."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Kaman AI Translator",
        "content": [
          "**Baixe o .exe de instalação na página de versões do GitHub; segundo o README, é o único arquivo necessário e o Python não é exigido.** Uma compilação a partir do código-fonte com Python 3.11 ou superior também é descrita."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://mhkaman.com/en/projects/kaman-ai-translator/)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator)"
          },
          {
            "Item": "Versões",
            "Link": "[Versões](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases)"
          }
        ],
        "note": "Não foi encontrada uma página separada de privacidade ou de termos no site do desenvolvedor; o README trata da privacidade. Os requisitos de hardware de um modelo local dependem do modelo usado."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Kaman AI Translator"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Kaman AI Translator": "v3.6.18"
          },
          {
            "Atributo": "Última atualização",
            "Kaman AI Translator": "15 de dezembro de 2026 (versão v3.6.18)"
          },
          {
            "Atributo": "Licença",
            "Kaman AI Translator": "GPL-3.0"
          },
          {
            "Atributo": "Plataformas",
            "Kaman AI Translator": "Windows 10 ou 11 (64 bits)"
          },
          {
            "Atributo": "Preço",
            "Kaman AI Translator": "App gratuito; tarifas dos provedores à parte"
          },
          {
            "Atributo": "Desenvolvedor",
            "Kaman AI Translator": "Mohammad Hasan Kaman (desenvolvedor individual)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Kaman AI Translator faz",
        "content": [
          "**O Kaman AI Translator é um app de desktop para Windows que traduz livros inteiros em PDF e EPUB com um modelo de IA que você conecta.** Segundo o README, ele extrai a estrutura do livro, traduz seção por seção, mantém um glossário do livro todo e salva cada página concluída.",
          "Traduz em doze direções entre persa, inglês, árabe e francês e tem interface em persa, inglês ou árabe. No modo de qualidade máxima, o README diz que envia apenas as seções sinalizadas a uma passagem de revisão."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos e uso local",
        "content": [
          "**O Kaman AI Translator é híbrido: você escolhe se um provedor na nuvem ou um servidor local faz a tradução.**"
        ],
        "columns": [
          "Item",
          "Segundo o projeto"
        ],
        "rows": [
          {
            "Item": "Modelos locais",
            "Segundo o projeto": "Ollama, LM Studio (servidores compatíveis com a OpenAI)"
          },
          {
            "Item": "Modelos na nuvem",
            "Segundo o projeto": "Google Gemini, Anthropic Claude, APIs compatíveis com a OpenAI"
          },
          {
            "Item": "Modos de qualidade",
            "Segundo o projeto": "Modo rápido (cerca de uma requisição por seção) e modo de qualidade máxima com revisão"
          },
          {
            "Item": "Formatos de entrada",
            "Segundo o projeto": "PDF e EPUB"
          },
          {
            "Item": "PC mínimo",
            "Segundo o projeto": "Core i3 de 4ª geração ou equivalente, 2 GB de RAM (4 GB recomendados), cerca de 500 MB de disco, internet para as requisições aos provedores"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o README, o app não tem sistema de contas, servidor próprio nem telemetria; o texto do livro sai do seu computador apenas para o provedor escolhido.** As chaves de API são criptografadas com o Windows DPAPI e guardadas localmente. Com um servidor local, as requisições ficam no seu computador. Não inspecionamos o tráfego de rede."
        ],
        "items": [
          "Segundo o README, o instalador não é assinado digitalmente, então o Windows pode exibir um aviso do SmartScreen.",
          "A licença mudou: as versões até a v3.3.0 eram MIT e as posteriores são GPL-3.0; o README também cita componentes incluídos sob AGPL-3.0 e GPL-3.0.",
          "Segundo o artigo do próprio desenvolvedor, as passagens de controle de qualidade dobram aproximadamente o custo, e as páginas digitalizadas as pulam por não haver texto-fonte para comparar.",
          "A saída direta em PDF com layout da direita para a esquerda está apenas no roadmap desse artigo; a exportação em HTML é o caminho atual."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kaman AI Translator x alternativas",
        "content": [
          "Estas ferramentas de tradução também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Kaman AI Translator",
            "Escolha quando": "Você traduz livros inteiros em PDF ou EPUB entre persa, inglês, árabe e francês no Windows",
            "Preço": "App gratuito; tarifas de provedores à parte"
          },
          {
            "Ferramenta": "[Argos Translate](/pt/power-local-llm/argos-translate-review)",
            "Escolha quando": "Você quer uma biblioteca de tradução offline para Python ou linha de comando",
            "Preço": "Gratuito; MIT"
          },
          {
            "Ferramenta": "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            "Escolha quando": "Você quer hospedar por conta própria uma API de tradução com interface web",
            "Preço": "Software livre; AGPL-3.0; API hospedada paga opcional"
          },
          {
            "Ferramenta": "[Immersive Translate](/pt/power-local-llm/immersive-translate-review)",
            "Escolha quando": "Você traduz páginas da web, PDFs e legendas no navegador ou no celular",
            "Preço": "Freemium; código fechado"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Kaman AI Translator é gratuito?",
            "a": "O app é gratuito e de código aberto sob GPL-3.0. Os provedores na nuvem cobram à parte, e a página do projeto não informa preço para o app."
          },
          {
            "q": "Funciona no Mac ou no Linux?",
            "a": "O README diz «somente Windows» e exige Windows 10 ou 11 de 64 bits. Existe uma compilação a partir do código-fonte com Python, mas outros sistemas não estão documentados."
          },
          {
            "q": "Meu livro sai do meu computador?",
            "a": "Com um provedor na nuvem, o texto vai para ele. Com um servidor local do Ollama ou do LM Studio, o README diz que a tradução fica no seu computador; não verificamos isso com testes de rede."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Kaman AI Translator serve a usuários de Windows que precisam traduzir livros inteiros entre persa, inglês, árabe e francês e querem escolher entre provedores na nuvem e um servidor local.",
          "Antes de confiar nele, leia o README sobre a opção local, lembre que, segundo o README, o instalador não é assinado e que a qualidade da tradução não foi testada aqui."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do projeto em mhkaman.com](https://mhkaman.com/en/projects/kaman-ai-translator/) — versão, requisitos e provedores",
          "[README no GitHub](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) — servidores locais, privacidade, licença, instalação",
          "[Versão v3.6.18](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18) — publicada em 15 de dezembro de 2026",
          "[Artigo do desenvolvedor](https://mhkaman.com/en/articles/building-a-persian-first-desktop-translator-for-pdf-and-epub-books/) — notas de design, ressalvas sobre modelos locais, custo do controle"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Argos Translate](/pt/power-local-llm/argos-translate-review) — biblioteca de tradução offline.",
          "[LibreTranslate](/pt/power-local-llm/libretranslate-review) — API de tradução auto-hospedada.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "title": "مراجعة Kaman AI Translator: الخيار المحلي مذكور في README فقط",
    "seoTitle": "Kaman AI Translator: الخيار المحلي في README فقط",
    "intro": "[Kaman AI Translator](https://mhkaman.com/en/projects/kaman-ai-translator/) تطبيق ويندوز مجاني ومفتوح المصدر يترجم كتبًا كاملة بصيغتي PDF وEPUB بين الفارسية والإنجليزية والعربية والفرنسية. يذكر ملف README على GitHub أنه يستطيع استخدام خادم Ollama أو LM Studio محلي، بينما لا تذكر صفحة المشروع على موقع المطوّر ذلك. تعتمد هذه المراجعة على تلك الصفحة وعلى README وإصدارات GitHub التي قُرئت في 25 ديسمبر 2026، ولم يثبّت PromptQuorum التطبيق ولم يختبره.",
    "metaDescription": "يترجم Kaman AI Translator كتب PDF وEPUB مجانًا على ويندوز. يذكر README خادم Ollama أو LM Studio محليًا؛ راجعنا المتطلبات والخصوصية والقيود.",
    "twitterDescription": "Kaman AI Translator: مترجم كتب مجاني لويندوز. خيار Ollama المحلي مذكور في README لا في صفحة المشروع. قرأنا المصادر ولم نختبر.",
    "audience": "مستخدمو ويندوز الذين يترجمون كتبًا أو مستندات طويلة بين الفارسية والإنجليزية والعربية والفرنسية ويريدون معرفة متطلبات التطبيق ووجهة النص وإمكانية استخدام نموذج محلي.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "kaman ai translator review",
    "targetKeywords": [
      "kaman ai translator",
      "kaman ai translator review",
      "translate pdf book persian",
      "epub translator windows",
      "translator ollama lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kaman AI Translator تطبيق ويندوز مجاني ومفتوح المصدر يترجم كتبًا كاملة بصيغتي PDF وEPUB بين الفارسية والإنجليزية والعربية والفرنسية.** **وفق README، يمكنه إرسال النص إلى خادم Ollama أو LM Studio محلي بدلًا من مزوّد سحابي.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Kaman AI Translator الترجمة بنموذج محلي؟",
        "answer": "وفق README نعم: يعمل التطبيق مع الخوادم المتوافقة مع OpenAI ويذكر Ollama وLM Studio مثالين يُبقيان الترجمة على جهازك. والطريق الآخر هو المزوّدون السحابيون (Google Gemini وAnthropic Claude وواجهات متوافقة مع OpenAI).",
        "bullets": [
          "ويندوز 10 أو 11 بنظام 64 بت فقط؛ حجم المثبّت نحو 165 MB.",
          "الرخصة GPL-3.0؛ وكانت الإصدارات حتى v3.3.0 بموجب MIT وفق README.",
          "آخر إصدار قُرئ: v3.6.18 نُشر في 15 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Kaman AI Translator",
        "anchor": "before-you-install"
      },
      {
        "label": "الحصول على Kaman AI Translator",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل Kaman AI Translator",
        "anchor": "what-is"
      },
      {
        "label": "النماذج والاستخدام المحلي",
        "anchor": "models-and-local-use"
      },
      {
        "label": "الخصوصية والقيود",
        "anchor": "privacy"
      },
      {
        "label": "البدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الحكم",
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kaman AI Translator تطبيق سطح مكتب لويندوز يترجم كتب PDF وEPUB كاملة قسمًا بعد قسم بنموذج تربطه أنت."
          },
          {
            "type": "plain-terms",
            "text": "تفتح كتابًا وتختار مزوّدًا أو خادمًا محليًا ويترجمه التطبيق. وفق المشروع لا يذهب النص إلا إلى المزوّد الذي تختاره."
          }
        ],
        "items": [
          "مجاني ومفتوح المصدر (GPL-3.0)؛ ويندوز 10 أو 11 فقط.",
          "اثنا عشر اتجاه ترجمة بين الفارسية والإنجليزية والعربية والفرنسية.",
          "المزوّدون: Google Gemini وAnthropic Claude أو أي خادم متوافق مع OpenAI، ويشمل وفق README خادمي Ollama وLM Studio المحليين.",
          "وفق README المثبّت غير موقّع رقميًا، لذا قد يحذّر Windows SmartScreen."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Kaman AI Translator",
        "content": "**قبل ترجمة كتاب، تحقّق من وجهة النص ومن المزوّد الذي تربطه.**",
        "items": [
          "الخيار المحلي: يذكر [README](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) خادمي Ollama وLM Studio المحليين، بينما تعدّد [صفحة المشروع](https://mhkaman.com/en/projects/kaman-ai-translator/) Gemini والواجهات المتوافقة مع OpenAI ولا تذكر خادمًا محليًا.",
          "الصفحات الممسوحة: يقول المطوّر إن النماذج المحلية النصية فقط لا تقرأ الصفحات الممسوحة لأن ذلك يتطلب نموذجًا يفهم الصور.",
          "الاتصال الآمن: يحمل اتصال مدمج اختياري طلبات التطبيق إلى المزوّدين والوصول إلى صفحات المفاتيح وفحوص الاتصال وتنزيلات التحديث؛ وفق README لا يشمل ذلك نص الكتاب ولا المفاتيح.",
          "تكاليف السحابة: التطبيق مجاني لكن رسوم المزوّدين منفصلة؛ وفق README يحذّر التطبيق بتقدير للتكلفة عند استخدام واجهة Claude المدفوعة.",
          "ليس المنتج نفسه: يعرض موقع المطوّر أيضًا Kamand وهو منزّل وسائط منفصل."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. قد تختلف صفحة المشروع عن README؛ راجع صفحة الإصدارات للنسخة الحالية."
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Kaman AI Translator",
        "content": [
          "**نزّل ملف الإعداد .exe من صفحة إصدارات GitHub؛ يصفه README بأنه الملف الوحيد المطلوب ولا يحتاج إلى Python.** كما يُشرح البناء من المصدر بإصدار Python 3.11 أو أحدث."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[الموقع الرسمي](https://mhkaman.com/en/projects/kaman-ai-translator/)"
          },
          {
            "العنصر": "التنزيل",
            "الرابط": "[التنزيل](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18)"
          },
          {
            "العنصر": "الشفرة المصدرية",
            "الرابط": "[الشفرة المصدرية](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator)"
          },
          {
            "العنصر": "الإصدارات",
            "الرابط": "[الإصدارات](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases)"
          }
        ],
        "note": "لم نجد صفحة منفصلة لسياسة الخصوصية أو الشروط على موقع المطوّر؛ ويتناول README موضوع الخصوصية. تعتمد متطلبات العتاد لنموذج محلي على النموذج الذي تشغّله."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Kaman AI Translator"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Kaman AI Translator": "v3.6.18"
          },
          {
            "الخاصية": "آخر تحديث",
            "Kaman AI Translator": "15 ديسمبر 2026 (الإصدار v3.6.18)"
          },
          {
            "الخاصية": "الرخصة",
            "Kaman AI Translator": "GPL-3.0"
          },
          {
            "الخاصية": "المنصات",
            "Kaman AI Translator": "ويندوز 10 أو 11 (64 بت)"
          },
          {
            "الخاصية": "السعر",
            "Kaman AI Translator": "التطبيق مجاني؛ رسوم المزوّدين منفصلة"
          },
          {
            "الخاصية": "المطوّر",
            "Kaman AI Translator": "Mohammad Hasan Kaman (مطوّر فرد)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ماذا يفعل Kaman AI Translator",
        "content": [
          "**Kaman AI Translator تطبيق سطح مكتب لويندوز يترجم كتب PDF وEPUB كاملة بنموذج ذكاء اصطناعي تربطه أنت.** وفق README يستخرج بنية الكتاب ويترجم قسمًا بعد قسم ويحتفظ بمسرد مصطلحات للكتاب كله ويحفظ كل صفحة منتهية.",
          "تترجم في اثني عشر اتجاهًا بين الفارسية والإنجليزية والعربية والفرنسية وتتوفر واجهتها بالفارسية أو الإنجليزية أو العربية. وفق README ترسل في وضع أعلى جودة الأقسام المعلّمة فقط إلى مرحلة مراجعة."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "النماذج والاستخدام المحلي",
        "content": [
          "**Kaman AI Translator هجين: أنت تختار هل يترجم مزوّد سحابي أم خادم محلي.**"
        ],
        "columns": [
          "العنصر",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "العنصر": "النماذج المحلية",
            "ما يقوله المشروع": "Ollama وLM Studio (خوادم متوافقة مع OpenAI)"
          },
          {
            "العنصر": "النماذج السحابية",
            "ما يقوله المشروع": "Google Gemini وAnthropic Claude وواجهات متوافقة مع OpenAI"
          },
          {
            "العنصر": "أوضاع الجودة",
            "ما يقوله المشروع": "وضع سريع (طلب واحد تقريبًا لكل قسم) ووضع أعلى جودة مع مرحلة مراجعة"
          },
          {
            "العنصر": "صيغ الإدخال",
            "ما يقوله المشروع": "PDF وEPUB"
          },
          {
            "العنصر": "الحد الأدنى للجهاز",
            "ما يقوله المشروع": "معالج Core i3 الجيل الرابع أو ما يعادله وذاكرة 2 GB (يُنصح بـ 4 GB) ونحو 500 MB من القرص واتصال بالإنترنت لطلبات المزوّدين"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**وفق README لا يملك التطبيق نظام حسابات ولا خادمًا خاصًا به ولا قياسًا عن بُعد؛ ينتقل نص الكتاب من جهازك إلى المزوّد الذي تختاره فقط.** تُشفَّر مفاتيح API بواسطة Windows DPAPI وتُحفظ محليًا. مع خادم محلي تبقى الطلبات على جهازك. لم نفحص حركة الشبكة."
        ],
        "items": [
          "يذكر README أن المثبّت غير موقّع رقميًا، لذا قد يعرض ويندوز تحذير SmartScreen.",
          "تغيّرت الرخصة: كانت الإصدارات حتى v3.3.0 بموجب MIT وما بعدها بموجب GPL-3.0؛ ويذكر README أيضًا مكوّنات مرفقة بموجب AGPL-3.0 وGPL-3.0.",
          "يقول مقال المطوّر نفسه إن مراحل ضبط الجودة تضاعف التكلفة تقريبًا، وإن الصفحات الممسوحة تتخطاها لعدم وجود نص مصدر للمقارنة.",
          "يذكر المقال أن إخراج PDF مباشرة بتخطيط من اليمين إلى اليسار لا يزال في خارطة الطريق، وأن تصدير HTML هو الطريق الحالي."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kaman AI Translator مقارنةً بالبدائل",
        "content": [
          "أدوات الترجمة التالية موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Kaman AI Translator",
            "اختره عندما": "تترجم كتب PDF أو EPUB كاملة بين الفارسية والإنجليزية والعربية والفرنسية على ويندوز",
            "السعر": "التطبيق مجاني؛ رسوم المزوّدين منفصلة"
          },
          {
            "الأداة": "[Argos Translate](/ar/power-local-llm/argos-translate-review)",
            "اختره عندما": "تريد مكتبة ترجمة دون اتصال لبايثون أو سطر الأوامر",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[LibreTranslate](/ar/power-local-llm/libretranslate-review)",
            "اختره عندما": "تريد استضافة واجهة ترجمة برمجية وواجهة ويب بنفسك",
            "السعر": "برنامج حر؛ AGPL-3.0؛ واجهة مستضافة مدفوعة اختيارية"
          },
          {
            "الأداة": "[Immersive Translate](/ar/power-local-llm/immersive-translate-review)",
            "اختره عندما": "تترجم صفحات الويب وملفات PDF والترجمات النصية في المتصفح أو الهاتف",
            "السعر": "مجاني جزئيًا؛ مغلق المصدر"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Kaman AI Translator مجاني؟",
            "a": "التطبيق مجاني ومفتوح المصدر بموجب GPL-3.0. يحاسبك المزوّدون السحابيون على حدة، ولا تذكر صفحة المشروع سعرًا للتطبيق."
          },
          {
            "q": "هل يعمل على ماك أو لينكس؟",
            "a": "يذكر README «ويندوز فقط» ويتطلب ويندوز 10 أو 11 بنظام 64 بت. يوجد بناء من المصدر بواسطة Python لكن الأنظمة الأخرى غير موثّقة."
          },
          {
            "q": "هل يغادر كتابي جهازي؟",
            "a": "مع مزوّد سحابي يذهب النص إلى ذلك المزوّد. ومع خادم Ollama أو LM Studio محلي يقول README إن الترجمة تبقى على جهازك؛ لم نتحقق من ذلك باختبارات الشبكة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب Kaman AI Translator مستخدمي ويندوز الذين يحتاجون إلى ترجمة كتب كاملة بين الفارسية والإنجليزية والعربية والفرنسية ويريدون الاختيار بين المزوّدين السحابيين وخادم محلي.",
          "قبل الاعتماد عليه اقرأ README بخصوص الخيار المحلي، وتذكّر أن المثبّت غير موقّع وفق README وأن جودة الترجمة لم تُختبر هنا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة المشروع على mhkaman.com](https://mhkaman.com/en/projects/kaman-ai-translator/) — الإصدار والمتطلبات والمزوّدون",
          "[README على GitHub](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) — الخوادم المحلية والخصوصية والرخصة والتثبيت",
          "[الإصدار v3.6.18](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18) — نُشر في 15 ديسمبر 2026",
          "[مقال المطوّر](https://mhkaman.com/en/articles/building-a-persian-first-desktop-translator-for-pdf-and-epub-books/) — ملاحظات التصميم وتحفظات النماذج المحلية وتكلفة الضبط"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Argos Translate](/ar/power-local-llm/argos-translate-review) — مكتبة ترجمة دون اتصال.",
          "[LibreTranslate](/ar/power-local-llm/libretranslate-review) — واجهة ترجمة تستضيفها بنفسك.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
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
    "title": "Kaman AI Translator 评测：本地选项只写在 README 里",
    "seoTitle": "Kaman AI Translator：本地选项见 README",
    "intro": "[Kaman AI Translator](https://mhkaman.com/en/projects/kaman-ai-translator/) 是一款免费开源的 Windows 应用，可在波斯语、英语、阿拉伯语和法语之间翻译整本 PDF 和 EPUB 图书。GitHub 上的 README 称它可以使用本地的 Ollama 或 LM Studio 服务器，而开发者网站上的项目页面没有提到这一点。本评测基于该页面、README 和 GitHub 发布记录（2026年12月25日查阅）；PromptQuorum 没有安装或测试该应用。",
    "metaDescription": "Kaman AI Translator 是免费的 Windows PDF/EPUB 图书翻译应用。README 提到可用本地 Ollama 或 LM Studio；已核对系统要求、隐私和限制。",
    "twitterDescription": "Kaman AI Translator：免费的 Windows 图书翻译应用。本地 Ollama 选项只在 README 中，项目页面没有。已阅读来源，未做测试。",
    "audience": "在波斯语、英语、阿拉伯语和法语之间翻译图书或长文档的 Windows 用户，想了解应用的要求、文本发送到哪里以及能否使用本地模型。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "kaman ai translator review",
    "targetKeywords": [
      "kaman ai translator",
      "kaman ai translator review",
      "translate pdf book persian",
      "epub translator windows",
      "translator ollama lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kaman AI Translator 是一款免费开源的 Windows 应用，可在波斯语、英语、阿拉伯语和法语之间翻译整本 PDF 和 EPUB 图书。** **据其 README，文本可以发送到本地的 Ollama 或 LM Studio 服务器，而不是云端服务商。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Kaman AI Translator 能用本地模型翻译吗？",
        "answer": "据 README，可以：应用支持 OpenAI 兼容服务器，并以 Ollama 和 LM Studio 为例，称翻译可完全留在本机。另一条路径是云端服务商（Google Gemini、Anthropic Claude 和 OpenAI 兼容 API）。",
        "bullets": [
          "仅支持 64 位 Windows 10 或 11；安装程序约 165 MB。",
          "GPL-3.0；据 README，v3.3.0 及之前的版本为 MIT。",
          "查阅到的最新版本：v3.6.18，发布于 2026年12月15日。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Kaman AI Translator 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "获取 Kaman AI Translator",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Kaman AI Translator 能做什么",
        "anchor": "what-is"
      },
      {
        "label": "模型与本地使用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代工具",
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
        "label": "延伸阅读",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kaman AI Translator 是一款 Windows 桌面应用，用你接入的模型按章节翻译整本 PDF 和 EPUB 图书。"
          },
          {
            "type": "plain-terms",
            "text": "打开一本书，选择服务商或本地服务器，让应用翻译。据项目说明，文本只会发送给你选择的服务商。"
          }
        ],
        "items": [
          "免费开源（GPL-3.0）；仅支持 Windows 10 或 11。",
          "在波斯语、英语、阿拉伯语和法语之间共 12 个翻译方向。",
          "服务商：Google Gemini、Anthropic Claude 或任何 OpenAI 兼容服务器，据 README 也包括本地 Ollama 和 LM Studio。",
          "据 README，安装程序没有代码签名，Windows SmartScreen 可能会提示警告。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Kaman AI Translator 之前",
        "content": "**翻译整本书之前，请确认文本发送到哪里以及接入哪个服务商。**",
        "items": [
          "本地选项：[README](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) 提到 Ollama 和 LM Studio 可作为本地服务器；[项目页面](https://mhkaman.com/en/projects/kaman-ai-translator/) 只列出 Gemini 和 OpenAI 兼容 API，没有提到本地服务器。",
          "扫描页：开发者称纯文本本地模型无法读取扫描页，这一路径需要支持图像的模型。",
          "安全连接：可选的内置连接承载应用自身对服务商的请求、密钥页面访问、连通性检查和更新下载；据 README，书籍文本和密钥不包含在检查或下载中。",
          "云端费用：应用免费，但服务商费用另计；据 README，使用付费的 Claude API 时应用会给出费用估算提示。",
          "不是同一产品：开发者网站还列出了 Kamand，那是另一个独立的媒体下载器。"
        ],
        "note": "2026年12月25日查阅。项目页面和 README 可能不一致；当前版本请查看发布页面。"
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Kaman AI Translator",
        "content": [
          "**从 GitHub 发布页面下载安装用 .exe；README 称这是唯一需要的文件，无需 Python。** 文档也介绍了用 Python 3.11 或更高版本从源码构建。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[官网](https://mhkaman.com/en/projects/kaman-ai-translator/)"
          },
          {
            "项目": "下载",
            "链接": "[下载](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator)"
          },
          {
            "项目": "版本发布",
            "链接": "[版本发布](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases)"
          }
        ],
        "note": "在开发者网站上没有找到单独的隐私政策或条款页面；隐私说明在 README 中。本地模型的硬件需求取决于所运行的模型。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Kaman AI Translator"
        ],
        "rows": [
          {
            "属性": "版本",
            "Kaman AI Translator": "v3.6.18"
          },
          {
            "属性": "最后更新",
            "Kaman AI Translator": "2026年12月15日（版本 v3.6.18）"
          },
          {
            "属性": "许可证",
            "Kaman AI Translator": "GPL-3.0"
          },
          {
            "属性": "平台",
            "Kaman AI Translator": "Windows 10 或 11（64 位）"
          },
          {
            "属性": "价格",
            "Kaman AI Translator": "应用免费；服务商费用另计"
          },
          {
            "属性": "开发者",
            "Kaman AI Translator": "Mohammad Hasan Kaman（个人开发者）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Kaman AI Translator 能做什么",
        "content": [
          "**Kaman AI Translator 是一款 Windows 桌面应用，用你接入的 AI 模型翻译整本 PDF 和 EPUB 图书。** 据 README，它会提取图书结构、按章节翻译、维护全书术语表，并在每页完成后保存。",
          "支持波斯语、英语、阿拉伯语和法语之间的 12 个翻译方向，界面可选波斯语、英语或阿拉伯语。据 README，在最高质量模式下，只有被标记的章节才会进入复审环节。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "模型与本地使用",
        "content": [
          "**Kaman AI Translator 是混合式：由你选择用云端服务商还是本地服务器来翻译。**"
        ],
        "columns": [
          "项目",
          "项目说明"
        ],
        "rows": [
          {
            "项目": "本地模型",
            "项目说明": "Ollama、LM Studio（OpenAI 兼容服务器）"
          },
          {
            "项目": "云端模型",
            "项目说明": "Google Gemini、Anthropic Claude、OpenAI 兼容 API"
          },
          {
            "项目": "质量模式",
            "项目说明": "快速模式（每章节约一次请求）和带复审环节的最高质量模式"
          },
          {
            "项目": "输入格式",
            "项目说明": "PDF 和 EPUB"
          },
          {
            "项目": "最低配置",
            "项目说明": "第四代 Core i3 或同等、2 GB 内存（建议 4 GB）、约 500 MB 磁盘、向服务商请求时需联网"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据 README，应用没有账号系统、没有自己的服务器、也没有遥测；书籍文本只会从你的电脑发送给你所选的服务商。** API 密钥用 Windows DPAPI 加密并保存在本地。使用本地服务器时，请求留在本机。我们没有检查网络流量。"
        ],
        "items": [
          "据 README，安装程序没有代码签名，因此 Windows 可能显示 SmartScreen 警告。",
          "许可证有变化：v3.3.0 及之前为 MIT，之后为 GPL-3.0；README 还列出了随附的 AGPL-3.0 和 GPL-3.0 组件。",
          "据开发者自己的文章，质检环节大约会使成本翻倍，扫描页因没有可比对的源文本而跳过质检。",
          "该文章称，直接输出从右到左排版的 PDF 仍在路线图中，目前的途径是 HTML 导出。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kaman AI Translator 与替代工具",
        "content": [
          "以下翻译工具同样收录于目录。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Kaman AI Translator",
            "适合场景": "要在 Windows 上翻译波斯语、英语、阿拉伯语和法语的整本 PDF 或 EPUB",
            "价格": "应用免费；服务商费用另计"
          },
          {
            "工具": "[Argos Translate](/zh/power-local-llm/argos-translate-review)",
            "适合场景": "需要用于 Python 或命令行的离线翻译库",
            "价格": "免费；MIT"
          },
          {
            "工具": "[LibreTranslate](/zh/power-local-llm/libretranslate-review)",
            "适合场景": "想自建翻译 API 和网页界面",
            "价格": "免费软件；AGPL-3.0；付费托管 API 可选"
          },
          {
            "工具": "[Immersive Translate](/zh/power-local-llm/immersive-translate-review)",
            "适合场景": "要在浏览器或手机上翻译网页、PDF 和字幕",
            "价格": "免费增值；闭源"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Kaman AI Translator 免费吗？",
            "a": "应用免费，以 GPL-3.0 开源。云端服务商另行收费，项目页面没有给出应用的价格。"
          },
          {
            "q": "能在 Mac 或 Linux 上运行吗？",
            "a": "README 写明「仅限 Windows」，需要 64 位 Windows 10 或 11。有 Python 源码构建方式，但其他系统没有文档说明。"
          },
          {
            "q": "我的书会离开我的电脑吗？",
            "a": "使用云端服务商时，文本会发送给该服务商。使用本地 Ollama 或 LM Studio 服务器时，据 README 翻译留在本机；我们没有通过网络测试验证。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Kaman AI Translator 适合需要在波斯语、英语、阿拉伯语和法语之间翻译整本书、并希望在云端服务商与本地服务器之间选择的 Windows 用户。",
          "使用前请阅读 README 中关于本地选项的说明，注意据 README 安装程序未签名，且我们没有测试翻译质量。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[mhkaman.com 项目页面](https://mhkaman.com/en/projects/kaman-ai-translator/) — 版本、要求和服务商",
          "[GitHub README](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) — 本地服务器、隐私、许可证、安装",
          "[版本 v3.6.18](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18) — 发布于 2026年12月15日",
          "[开发者文章](https://mhkaman.com/en/articles/building-a-persian-first-desktop-translator-for-pdf-and-epub-books/) — 设计说明、本地模型注意事项、质检成本"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Argos Translate](/zh/power-local-llm/argos-translate-review) — 离线翻译库。",
          "[LibreTranslate](/zh/power-local-llm/libretranslate-review) — 自托管翻译 API。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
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
    "title": "Kaman AI Translator 리뷰: 로컬 옵션은 README에만 있습니다",
    "seoTitle": "Kaman AI Translator: 로컬 옵션은 README에만",
    "intro": "[Kaman AI Translator](https://mhkaman.com/en/projects/kaman-ai-translator/)는 PDF와 EPUB 도서 전체를 페르시아어, 영어, 아랍어, 프랑스어 사이에서 번역하는 무료 오픈소스 Windows 앱입니다. GitHub README에 따르면 로컬 Ollama 또는 LM Studio 서버도 사용할 수 있지만, 개발자 사이트의 프로젝트 페이지에는 이 내용이 없습니다. 이 리뷰는 해당 페이지, README, GitHub 릴리스를 2026년 12월 25일에 확인한 내용에 근거하며, PromptQuorum은 앱을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "무료 Windows 앱 Kaman AI Translator는 PDF·EPUB 도서를 번역합니다. README에 로컬 Ollama 언급이 있고 요구 사항과 한계를 확인했습니다.",
    "twitterDescription": "Kaman AI Translator: 무료 Windows 도서 번역 앱. 로컬 Ollama 옵션은 프로젝트 페이지가 아닌 README에 있습니다. 출처만 확인했고 테스트하지 않았습니다.",
    "audience": "페르시아어, 영어, 아랍어, 프랑스어 사이에서 책이나 긴 문서를 번역하며 앱의 요구 사항, 텍스트 전송처, 로컬 모델 사용 가능 여부를 알고 싶은 Windows 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "kaman ai translator review",
    "targetKeywords": [
      "kaman ai translator",
      "kaman ai translator review",
      "translate pdf book persian",
      "epub translator windows",
      "translator ollama lm studio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Kaman AI Translator는 PDF와 EPUB 도서 전체를 페르시아어, 영어, 아랍어, 프랑스어 사이에서 번역하는 무료 오픈소스 Windows 앱입니다.** **README에 따르면 클라우드 제공업체 대신 로컬 Ollama 또는 LM Studio 서버로 텍스트를 보낼 수 있습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Kaman AI Translator는 로컬 모델로 번역할 수 있습니까?",
        "answer": "README에 따르면 가능합니다. OpenAI 호환 서버와 함께 작동하며, 번역을 내 컴퓨터 안에 두는 예로 Ollama와 LM Studio를 듭니다. 다른 방법은 클라우드 제공업체(Google Gemini, Anthropic Claude, OpenAI 호환 API)입니다.",
        "bullets": [
          "64비트 Windows 10 또는 11만 지원하며 설치 파일은 약 165 MB입니다.",
          "GPL-3.0이며 README에 따르면 v3.3.0까지의 릴리스는 MIT였습니다.",
          "확인한 최신 릴리스: v3.6.18 (2026년 12월 15일 게시)."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Kaman AI Translator 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Kaman AI Translator 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Kaman AI Translator의 기능",
        "anchor": "what-is"
      },
      {
        "label": "모델과 로컬 사용",
        "anchor": "models-and-local-use"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Kaman AI Translator는 연결한 모델로 PDF와 EPUB 도서를 섹션별로 번역하는 Windows 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "책을 열고 제공업체나 로컬 서버를 선택하면 앱이 번역합니다. 프로젝트에 따르면 텍스트는 선택한 제공업체 외에는 전송되지 않습니다."
          }
        ],
        "items": [
          "무료 오픈소스(GPL-3.0)이며 Windows 10 또는 11 전용입니다.",
          "페르시아어, 영어, 아랍어, 프랑스어 간 12개 번역 방향을 지원합니다.",
          "제공업체: Google Gemini, Anthropic Claude 또는 OpenAI 호환 서버이며, README에 따르면 로컬 Ollama와 LM Studio도 포함됩니다.",
          "README에 따르면 설치 파일에 코드 서명이 없어 Windows SmartScreen이 경고할 수 있습니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Kaman AI Translator 설치 전에",
        "content": "**책을 번역하기 전에 텍스트가 어디로 가는지, 어떤 제공업체를 연결하는지 확인하십시오.**",
        "items": [
          "로컬 옵션: [README](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator)는 Ollama와 LM Studio를 로컬 서버로 언급하지만, [프로젝트 페이지](https://mhkaman.com/en/projects/kaman-ai-translator/)는 Gemini와 OpenAI 호환 API만 나열하고 로컬 서버는 언급하지 않습니다.",
          "스캔 페이지: 개발자에 따르면 텍스트 전용 로컬 모델은 스캔 페이지를 읽을 수 없으며 이미지를 이해하는 모델이 필요합니다.",
          "보안 연결: 선택형 내장 연결이 앱 자체의 제공업체 요청, 키 페이지 접속, 연결 확인, 업데이트 다운로드를 전달하며, README에 따르면 도서 텍스트와 키는 확인이나 다운로드에 포함되지 않습니다.",
          "클라우드 비용: 앱은 무료이지만 제공업체 요금은 별도이며, README에 따르면 유료 Claude API 사용 시 비용 추정치로 경고합니다.",
          "다른 제품입니다: 개발자 사이트에는 별도의 미디어 다운로더 Kamand도 소개되어 있습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. 프로젝트 페이지와 README가 다를 수 있으니 현재 버전은 릴리스 페이지에서 확인하십시오."
      },
      "getIt": {
        "id": "get-it",
        "title": "Kaman AI Translator 받기",
        "content": [
          "**GitHub 릴리스 페이지에서 설치용 .exe를 내려받습니다. README는 이 파일 하나면 되고 Python은 필요 없다고 합니다.** Python 3.11 이상으로 소스에서 빌드하는 방법도 설명되어 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://mhkaman.com/en/projects/kaman-ai-translator/)"
          },
          {
            "항목": "다운로드",
            "링크": "[다운로드](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator)"
          },
          {
            "항목": "릴리스",
            "링크": "[릴리스](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases)"
          }
        ],
        "note": "개발자 사이트에서 별도의 개인정보 처리방침이나 약관 페이지는 찾지 못했으며 개인정보는 README에서 다룹니다. 로컬 모델에 필요한 하드웨어는 실행하는 모델에 따라 다릅니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Kaman AI Translator"
        ],
        "rows": [
          {
            "속성": "버전",
            "Kaman AI Translator": "v3.6.18"
          },
          {
            "속성": "마지막 업데이트",
            "Kaman AI Translator": "2026년 12월 15일 (릴리스 v3.6.18)"
          },
          {
            "속성": "라이선스",
            "Kaman AI Translator": "GPL-3.0"
          },
          {
            "속성": "플랫폼",
            "Kaman AI Translator": "Windows 10 또는 11 (64비트)"
          },
          {
            "속성": "가격",
            "Kaman AI Translator": "앱은 무료, 제공업체 요금은 별도"
          },
          {
            "속성": "개발사",
            "Kaman AI Translator": "Mohammad Hasan Kaman (개인 개발자)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Kaman AI Translator의 기능",
        "content": [
          "**Kaman AI Translator는 연결한 AI 모델로 PDF와 EPUB 도서 전체를 번역하는 Windows 데스크톱 앱입니다.** README에 따르면 책의 구조를 추출해 섹션별로 번역하고, 책 전체 용어집을 유지하며, 완성된 페이지마다 저장합니다.",
          "페르시아어, 영어, 아랍어, 프랑스어 간 12개 방향을 번역하며 화면은 페르시아어, 영어, 아랍어 중에서 고를 수 있습니다. README에 따르면 최고 품질 모드에서는 표시된 섹션만 검토 단계로 보냅니다."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "모델과 로컬 사용",
        "content": [
          "**Kaman AI Translator는 하이브리드입니다. 클라우드 제공업체와 로컬 서버 중 무엇으로 번역할지 직접 선택합니다.**"
        ],
        "columns": [
          "항목",
          "프로젝트 설명"
        ],
        "rows": [
          {
            "항목": "로컬 모델",
            "프로젝트 설명": "Ollama, LM Studio (OpenAI 호환 서버)"
          },
          {
            "항목": "클라우드 모델",
            "프로젝트 설명": "Google Gemini, Anthropic Claude, OpenAI 호환 API"
          },
          {
            "항목": "품질 모드",
            "프로젝트 설명": "빠른 모드(섹션당 약 1회 요청)와 검토 단계가 있는 최고 품질 모드"
          },
          {
            "항목": "입력 형식",
            "프로젝트 설명": "PDF 및 EPUB"
          },
          {
            "항목": "최소 사양",
            "프로젝트 설명": "4세대 Core i3 상당, RAM 2 GB(4 GB 권장), 디스크 약 500 MB, 제공업체 요청용 인터넷 연결"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**README에 따르면 앱에는 계정 시스템도, 자체 서버도, 텔레메트리도 없으며 도서 텍스트는 내 컴퓨터에서 선택한 제공업체로만 전송됩니다.** API 키는 Windows DPAPI로 암호화되어 로컬에 저장됩니다. 로컬 서버를 쓰면 요청은 내 컴퓨터 안에 머뭅니다. 네트워크 트래픽은 점검하지 않았습니다."
        ],
        "items": [
          "README에 따르면 설치 파일에 코드 서명이 없어 Windows가 SmartScreen 경고를 표시할 수 있습니다.",
          "라이선스가 바뀌었습니다. v3.3.0까지는 MIT, 이후는 GPL-3.0이며 README는 AGPL-3.0과 GPL-3.0의 번들 구성요소도 언급합니다.",
          "개발자 본인의 글에 따르면 품질 검사 단계는 비용을 대략 두 배로 늘리고, 스캔 페이지는 비교할 원문 텍스트가 없어 검사를 건너뜁니다.",
          "해당 글에서 오른쪽에서 왼쪽 레이아웃의 PDF 직접 출력은 로드맵 단계이며 현재는 HTML 내보내기를 사용합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Kaman AI Translator와 대안 비교",
        "content": [
          "다음 번역 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Kaman AI Translator",
            "이럴 때 선택": "Windows에서 페르시아어·영어·아랍어·프랑스어 PDF/EPUB 도서를 통째로 번역할 때",
            "가격": "앱 무료, 제공업체 요금 별도"
          },
          {
            "도구": "[Argos Translate](/ko/power-local-llm/argos-translate-review)",
            "이럴 때 선택": "Python이나 명령줄용 오프라인 번역 라이브러리가 필요할 때",
            "가격": "무료; MIT"
          },
          {
            "도구": "[LibreTranslate](/ko/power-local-llm/libretranslate-review)",
            "이럴 때 선택": "번역 API와 웹 인터페이스를 직접 호스팅하려 할 때",
            "가격": "무료 소프트웨어; AGPL-3.0; 유료 호스팅 API 선택"
          },
          {
            "도구": "[Immersive Translate](/ko/power-local-llm/immersive-translate-review)",
            "이럴 때 선택": "브라우저나 휴대폰에서 웹페이지, PDF, 자막을 번역할 때",
            "가격": "프리미엄; 비공개 소스"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Kaman AI Translator는 무료입니까?",
            "a": "앱은 무료이며 GPL-3.0 오픈소스입니다. 클라우드 제공업체는 별도로 요금을 청구하며 프로젝트 페이지에는 앱 가격이 없습니다."
          },
          {
            "q": "Mac이나 Linux에서 실행됩니까?",
            "a": "README는 「Windows only」라고 밝히며 64비트 Windows 10 또는 11이 필요합니다. Python 소스 빌드는 있지만 다른 운영체제는 문서화되어 있지 않습니다."
          },
          {
            "q": "내 책이 컴퓨터 밖으로 나갑니까?",
            "a": "클라우드 제공업체를 쓰면 텍스트가 해당 업체로 전송됩니다. 로컬 Ollama 또는 LM Studio 서버에서는 README에 따라 번역이 내 컴퓨터에 머물지만 네트워크 테스트로 확인하지는 않았습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Kaman AI Translator는 Windows에서 페르시아어, 영어, 아랍어, 프랑스어 도서를 통째로 번역하며 클라우드 제공업체와 로컬 서버 중에서 고르고 싶은 사용자에게 맞습니다.",
          "의존하기 전에 로컬 옵션에 대한 README를 읽고, README에 따르면 설치 파일에 서명이 없다는 점과 번역 품질은 여기서 테스트하지 않았다는 점을 유념하십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[mhkaman.com 프로젝트 페이지](https://mhkaman.com/en/projects/kaman-ai-translator/) — 버전, 요구 사항, 제공업체",
          "[GitHub README](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator) — 로컬 서버, 개인정보, 라이선스, 설치",
          "[릴리스 v3.6.18](https://github.com/Mohammad-Hasan-Kaman/kaman-ai-translator/releases/tag/v3.6.18) — 2026년 12월 15일 게시",
          "[개발자 글](https://mhkaman.com/en/articles/building-a-persian-first-desktop-translator-for-pdf-and-epub-books/) — 설계 메모, 로컬 모델 주의점, 검사 비용"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Argos Translate](/ko/power-local-llm/argos-translate-review) — 오프라인 번역 라이브러리.",
          "[LibreTranslate](/ko/power-local-llm/libretranslate-review) — 자체 호스팅 번역 API.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
