// Read Frog review, added 2026-12-25. Facts and sources: docs/name-search-facts/read-frog.md. Not installed or tested by PromptQuorum.
import { authorPerson } from '@/lib/author'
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
    "originalSource": "https://www.readfrog.app",
    "nugget": {
      "angle": "fresh install starts on cloud AI",
      "fact": "A fresh install uses Read Frog’s cloud Built-in AI or a machine translation service; a local model has to be set up by the user.",
      "sourceUrl": "https://www.readfrog.app/en/docs/installation",
      "readDate": "2026-12-25"
    },
    "title": "Read Frog Starts on Cloud AI, Not on Your Local Model",
    "seoTitle": "Read Frog Starts on Cloud AI, Not on Your Local Model",
    "intro": "Read Frog is a GPL-3.0 browser extension for translating web pages, selections and video subtitles while learning a language. This review rests on the official website, documentation, pricing page, privacy policy and GitHub repository, read on 25 December 2026; PromptQuorum has not installed or tested it.",
    "metaDescription": "Read Frog translates web pages and subtitles. A fresh install uses cloud AI or machine translation; Ollama and LM Studio need to be set up by you.",
    "twitterDescription": "Read Frog translates web pages and subtitles. A fresh install uses cloud AI or machine translation; Ollama and LM Studio need to be set up by you.",
    "audience": "Language learners who want in-page translation and want to know what is sent online before they set up a local model.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "read frog review",
    "targetKeywords": [
      "read frog review",
      "read frog extension",
      "read frog ollama",
      "read frog privacy",
      "open source translation extension"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Read Frog is a browser extension that translates pages and subtitles for language learners.** **Out of the box it uses its cloud AI or online machine translation; a local model such as Ollama is something you configure yourself.**",
    "quickAnswerTop": {
      "en": {
        "question": "Is Read Frog a local translator after installing it?",
        "answer": "No. According to the documentation, a fresh install uses the cloud Built-in AI, which needs a sign-in, or Google or Microsoft translation. A local model has to be added by you.",
        "bullets": [
          "Translation with your own provider needs no Read Frog account.",
          "Product analytics is on by default in Chrome and Edge and off in Firefox, per the privacy policy.",
          "Paid plans are billed yearly in US dollars."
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
        "label": "What Is Read Frog?",
        "anchor": "what-is-read-frog"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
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
            "text": "Read Frog adds translations next to the original text on web pages and video subtitles and can use cloud or local language models."
          },
          {
            "type": "plain-terms",
            "text": "You read a foreign page, the extension puts your language beside it, and you can save words to study."
          }
        ],
        "items": [
          "Maintenance: version 1.71.1 was released on 24 December 2026, so no stale-project warning applies.",
          "Licence and browsers: GPL-3.0; Chrome, Edge and Firefox.",
          "Local option: Ollama or an OpenAI-compatible server such as LM Studio.",
          "Price: free plan, plus Pro and Ultra subscriptions."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the official website, documentation, privacy policy and repository, checked on 25 December 2026. PromptQuorum did not install Read Frog or inspect its network traffic."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Where text goes first.** The documentation says a fresh install uses the cloud Built-in AI or machine translation; the privacy policy says Built-in AI text goes to Read Frog’s servers and on to Microsoft Azure OpenAI.",
          "**Local setup.** The Ollama guide asks you to set OLLAMA_ORIGINS=*, which lets any web origin call your Ollama server; narrow it if you can.",
          "**Analytics.** Turn off “Help improve user experience” under Options, Preferences, User experience if you do not want usage events with site hostnames sent.",
          "**Custom actions and sync.** A custom AI action can send the page title, address and text if its prompt includes them; Google Drive sync may include API keys."
        ]
      },
      "overview": {
        "id": "what-is-read-frog",
        "title": "What Is Read Frog?",
        "content": [
          "**Read Frog is an extension for reading in a second language, with page, selection, input-box and subtitle translation on eight video sites.** It also offers flashcards with FSRS scheduling, custom AI actions, an EPUB reader, PDF translation on its website and an MCP interface.",
          "You can use its built-in cloud AI, machine translation, your own API key or a local server. Read Frog is operated by FEELIO TECHNOLOGIES LTD., which its About page describes as Canada-based."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**Install it from your browser’s add-on store.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Chrome",
            "How to get it": "[Chrome Web Store](https://chromewebstore.google.com/detail/read-frog/modkelfkcfjpgbfmnbnllalkiogfofhb)"
          },
          {
            "Option": "Edge",
            "How to get it": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/read-frog-open-source-a/cbcbomlgikfbdnoaohcjfledcoklcjbo)"
          },
          {
            "Option": "Firefox",
            "How to get it": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/read-frog-open-ai-translator)"
          },
          {
            "Option": "Price",
            "How to get it": "Free; Pro US$49, Ultra US$129 billed yearly"
          },
          {
            "Option": "Website",
            "How to get it": "[readfrog.app](https://www.readfrog.app)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[readfrog.app/en/privacy-policy](https://www.readfrog.app/en/privacy-policy)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/mengxi-ream/read-frog](https://github.com/mengxi-ream/read-frog)"
          }
        ],
        "note": "The pricing page lists Free at US$0, Pro at US$49 per year and Ultra at US$129 per year, with weekly AI token allowances."
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The privacy policy, updated 15 December 2026, says product analytics is on by default in Chrome and Edge and off in Firefox.** Events include the site hostname and a random install ID; paid plans also sync settings to the cloud by default.",
          "With a local provider, the model request goes to your own machine. Text-to-speech uses a Microsoft Edge speech service, so read-aloud is not local."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Language learners** who want translation inside the page with saved vocabulary.",
          "**Users with Ollama or LM Studio** willing to change the default provider and analytics switch.",
          "**Not for people who need an offline tool straight after installing.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Immersive Translate](/power-local-llm/immersive-translate-review)",
            "Platforms": "Chrome, Edge, Firefox, iOS, Android",
            "Price / license": "Freemium",
            "Key difference": "Broader app and extension across desktop and mobile; closed source"
          },
          {
            "App": "[Linguister](/power-local-llm/linguister-review)",
            "Platforms": "Chrome, Firefox",
            "Price / license": "Free / GPL-3.0, BSD-3",
            "Key difference": "Free open-source extension with online, built-in offline and local-server choices"
          },
          {
            "App": "[LibreTranslate](/power-local-llm/libretranslate-review)",
            "Platforms": "Linux, Docker, Windows, macOS",
            "Price / license": "Free / AGPL-3.0",
            "Key difference": "Self-hosted translation API rather than a browser learning tool"
          }
        ],
        "note": "Prices and features differ by plan; check each project. None was tested against Read Frog."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Do I need an account?",
            "a": "Only for the Built-in AI; translating with your own provider or machine translation does not require one."
          },
          {
            "q": "Can it translate fully with a local model?",
            "a": "Translation requests can go to Ollama or LM Studio once configured; other features such as read-aloud still use online services."
          },
          {
            "q": "Is it open source?",
            "a": "Yes, the extension code is published on GitHub under GPL-3.0."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Read Frog is a strong candidate for learners who like reading with translations in the page and are prepared to configure it. Do not assume it is local after installing: change the provider and check the analytics switch first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official site](https://www.readfrog.app)",
          "[Installation](https://www.readfrog.app/en/docs/installation)",
          "[Ollama](https://www.readfrog.app/en/docs/providers/ollama)",
          "[Pricing](https://www.readfrog.app/en/pricing)",
          "[Privacy policy](https://www.readfrog.app/en/privacy-policy)",
          "[About](https://www.readfrog.app/en/about)",
          "[GitHub repository](https://github.com/mengxi-ream/read-frog)",
          "[Release 1.71.1](https://github.com/mengxi-ream/read-frog/releases/tag/v1.71.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Immersive Translate Review](/power-local-llm/immersive-translate-review)",
          "[Linguister Review](/power-local-llm/linguister-review)",
          "[LibreTranslate Review](/power-local-llm/libretranslate-review)",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Read Frog Starts on Cloud AI, Not on Your Local Model",
      "description": "Read Frog translates web pages and subtitles. A fresh install uses cloud AI or machine translation; Ollama and LM Studio need to be set up by you.",
      "url": "https://www.promptquorum.com/power-local-llm/read-frog-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "Read Frog"
        },
        {
          "@type": "Thing",
          "name": "Browser translation extension for language learning"
        }
      ],
      "author": authorPerson(),
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/read-frog-review"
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
          "name": "Read Frog Review",
          "item": "https://www.promptquorum.com/power-local-llm/read-frog-review"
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
    "title": "Read Frog startet mit Cloud-KI statt lokalem Modell",
    "seoTitle": "Read Frog startet mit Cloud-KI statt lokalem Modell",
    "intro": "Read Frog ist eine Browser-Erweiterung unter GPL-3.0, die Webseiten, Markierungen und Videountertitel beim Sprachenlernen übersetzt. Diese Rezension stützt sich auf die offizielle Website, Dokumentation, Preisseite, Datenschutzerklärung und das GitHub-Repository, gelesen am 25. Dezember 2026; PromptQuorum hat die Erweiterung weder installiert noch getestet.",
    "metaDescription": "Read Frog übersetzt Webseiten und Untertitel. Nach der Installation nutzt es Cloud-KI oder maschinelle Übersetzung; Ollama richten Sie selbst ein.",
    "twitterDescription": "Read Frog übersetzt Webseiten und Untertitel. Nach der Installation nutzt es Cloud-KI oder maschinelle Übersetzung; Ollama richten Sie selbst ein.",
    "audience": "Sprachlernende, die im Browser übersetzen und vor dem Einrichten eines lokalen Modells wissen wollen, was online übertragen wird.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "read frog rezension",
    "targetKeywords": [
      "read frog rezension",
      "read frog erweiterung",
      "read frog ollama",
      "read frog datenschutz",
      "open source übersetzer erweiterung"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Read Frog ist eine Browser-Erweiterung, die Seiten und Untertitel für Sprachlernende übersetzt.** **Ab Werk nutzt sie ihre Cloud-KI oder maschinelle Online-Übersetzung; ein lokales Modell wie Ollama richten Sie selbst ein.**",
    "quickAnswerTop": {
      "de": {
        "question": "Übersetzt Read Frog nach der Installation lokal?",
        "answer": "Nein. Laut Dokumentation nutzt eine Neuinstallation die integrierte Cloud-KI mit Anmeldung oder die Übersetzung von Google bzw. Microsoft. Ein lokales Modell fügen Sie selbst hinzu.",
        "bullets": [
          "Mit eigenem Anbieter ist kein Read-Frog-Konto nötig.",
          "Produktanalyse ist laut Datenschutzerklärung in Chrome und Edge an, in Firefox aus.",
          "Die Abos werden jährlich in US-Dollar abgerechnet."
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
        "label": "Was ist Read Frog?",
        "anchor": "what-is-read-frog"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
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
            "text": "Read Frog setzt Übersetzungen neben den Originaltext auf Webseiten und in Untertiteln und kann Cloud- oder lokale Sprachmodelle nutzen."
          },
          {
            "type": "plain-terms",
            "text": "Sie lesen eine fremdsprachige Seite, die Erweiterung stellt Ihre Sprache daneben, und Wörter lassen sich zum Lernen speichern."
          }
        ],
        "items": [
          "Pflege: Version 1.71.1 erschien am 24. Dezember 2026; kein Warnhinweis nötig.",
          "Lizenz und Browser: GPL-3.0; Chrome, Edge und Firefox.",
          "Lokale Option: Ollama oder ein OpenAI-kompatibler Server wie LM Studio.",
          "Preis: kostenloser Tarif sowie Pro- und Ultra-Abo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Dokumentation, Datenschutzerklärung und Repository, geprüft am 25. Dezember 2026. PromptQuorum hat Read Frog nicht installiert und keinen Netzwerkverkehr untersucht."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Wohin Text zuerst geht.** Laut Dokumentation nutzt eine Neuinstallation die Cloud-KI oder maschinelle Übersetzung; laut Datenschutzerklärung geht Text der integrierten KI an die Read-Frog-Server und weiter an Microsoft Azure OpenAI.",
          "**Lokale Einrichtung.** Die Ollama-Anleitung verlangt OLLAMA_ORIGINS=*, womit jede Web-Herkunft Ihren Ollama-Server ansprechen darf; grenzen Sie das möglichst ein.",
          "**Analyse.** Deaktivieren Sie „Help improve user experience“ unter Options, Preferences, User experience, wenn keine Nutzungsereignisse mit Hostnamen gesendet werden sollen.",
          "**Eigene Aktionen und Sync.** Eine eigene KI-Aktion kann Seitentitel, Adresse und Text senden, wenn ihr Prompt das vorsieht; der Google-Drive-Sync kann API-Schlüssel enthalten."
        ]
      },
      "overview": {
        "id": "what-is-read-frog",
        "title": "Was ist Read Frog?",
        "content": [
          "**Read Frog ist eine Erweiterung zum Lesen in einer Fremdsprache mit Seiten-, Markierungs-, Eingabefeld- und Untertitelübersetzung auf acht Videoseiten.** Dazu kommen Karteikarten mit FSRS-Planung, eigene KI-Aktionen, ein EPUB-Reader, PDF-Übersetzung auf der Website und eine MCP-Schnittstelle.",
          "Nutzen lassen sich die integrierte Cloud-KI, maschinelle Übersetzung, ein eigener API-Schlüssel oder ein lokaler Server. Betreiber ist FEELIO TECHNOLOGIES LTD., laut About-Seite ein Unternehmen mit Sitz in Kanada."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Installieren Sie die Erweiterung aus dem Add-on-Store Ihres Browsers.**"
        ],
        "columns": [
          "Option",
          "So erhalten Sie es"
        ],
        "rows": [
          {
            "Option": "Chrome",
            "So erhalten Sie es": "[Chrome Web Store](https://chromewebstore.google.com/detail/read-frog/modkelfkcfjpgbfmnbnllalkiogfofhb)"
          },
          {
            "Option": "Edge",
            "So erhalten Sie es": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/read-frog-open-source-a/cbcbomlgikfbdnoaohcjfledcoklcjbo)"
          },
          {
            "Option": "Firefox",
            "So erhalten Sie es": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/read-frog-open-ai-translator)"
          },
          {
            "Option": "Preis",
            "So erhalten Sie es": "Kostenlos; Pro US$49, Ultra US$129 bei Jahresabrechnung"
          },
          {
            "Option": "Website",
            "So erhalten Sie es": "[readfrog.app](https://www.readfrog.app)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So erhalten Sie es": "[readfrog.app/en/privacy-policy](https://www.readfrog.app/en/privacy-policy)"
          },
          {
            "Option": "Quellcode",
            "So erhalten Sie es": "[github.com/mengxi-ream/read-frog](https://github.com/mengxi-ream/read-frog)"
          }
        ],
        "note": "Die Preisseite nennt Free für US$0, Pro für US$49 und Ultra für US$129 pro Jahr mit wöchentlichen KI-Token-Kontingenten. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Die Datenschutzerklärung vom 15. Dezember 2026 nennt Produktanalyse in Chrome und Edge standardmäßig aktiv, in Firefox aus.** Die Ereignisse enthalten den Hostnamen der Seite und eine zufällige Installations-ID; bezahlte Tarife synchronisieren Einstellungen standardmäßig in die Cloud.",
          "Mit lokalem Anbieter geht die Modellanfrage an Ihren eigenen Rechner. Die Sprachausgabe nutzt einen Sprachdienst von Microsoft Edge und ist nicht lokal."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Sprachlernende**, die Übersetzung direkt in der Seite und eine Wortliste wollen.",
          "**Nutzer von Ollama oder LM Studio**, die Anbieter und Analyse-Schalter anpassen.",
          "**Nicht für alle, die sofort nach der Installation offline arbeiten müssen.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Immersive Translate](/de/power-local-llm/immersive-translate-review)",
            "Plattformen": "Chrome, Edge, Firefox, iOS, Android",
            "Preis / Lizenz": "Freemium",
            "Wichtigster Unterschied": "Breitere App und Erweiterung für Desktop und Mobilgeräte; nicht quelloffen"
          },
          {
            "App": "[Linguister](/de/power-local-llm/linguister-review)",
            "Plattformen": "Chrome, Firefox",
            "Preis / Lizenz": "Kostenlos / GPL-3.0, BSD-3",
            "Wichtigster Unterschied": "Kostenlose quelloffene Erweiterung mit Online-, eingebauter Offline- und Lokalserver-Option"
          },
          {
            "App": "[LibreTranslate](/de/power-local-llm/libretranslate-review)",
            "Plattformen": "Linux, Docker, Windows, macOS",
            "Preis / Lizenz": "Kostenlos / AGPL-3.0",
            "Wichtigster Unterschied": "Selbst gehostete Übersetzungs-API statt Lernwerkzeug im Browser"
          }
        ],
        "note": "Preise und Funktionen unterscheiden sich je Tarif; siehe Projektseiten. Keine App wurde gegen Read Frog getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Brauche ich ein Konto?",
            "a": "Nur für die integrierte KI; mit eigenem Anbieter oder maschineller Übersetzung nicht."
          },
          {
            "q": "Kann sie vollständig mit lokalem Modell übersetzen?",
            "a": "Übersetzungsanfragen können nach der Einrichtung an Ollama oder LM Studio gehen; Funktionen wie das Vorlesen nutzen weiter Online-Dienste."
          },
          {
            "q": "Ist sie quelloffen?",
            "a": "Ja, der Code der Erweiterung steht unter GPL-3.0 auf GitHub."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Read Frog ist für Lernende interessant, die mit Übersetzungen in der Seite lesen und bereit sind, die Erweiterung einzurichten. Gehen Sie nicht davon aus, dass sie nach der Installation lokal arbeitet: erst Anbieter wechseln und den Analyse-Schalter prüfen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Offizielle Seite](https://www.readfrog.app)",
          "[Installation](https://www.readfrog.app/en/docs/installation)",
          "[Ollama](https://www.readfrog.app/en/docs/providers/ollama)",
          "[Pricing](https://www.readfrog.app/en/pricing)",
          "[Datenschutzerklärung](https://www.readfrog.app/en/privacy-policy)",
          "[About](https://www.readfrog.app/en/about)",
          "[GitHub-Repository](https://github.com/mengxi-ream/read-frog)",
          "[Release 1.71.1](https://github.com/mengxi-ream/read-frog/releases/tag/v1.71.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Immersive Translate-Rezension](/de/power-local-llm/immersive-translate-review)",
          "[Linguister-Rezension](/de/power-local-llm/linguister-review)",
          "[LibreTranslate-Rezension](/de/power-local-llm/libretranslate-review)",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "title": "Read Frog démarre sur une IA cloud, pas en local",
    "seoTitle": "Read Frog démarre sur une IA cloud, pas en local",
    "intro": "Read Frog est une extension de navigateur sous GPL-3.0 qui traduit pages web, sélections et sous-titres pour l’apprentissage des langues. Cette fiche s’appuie sur le site officiel, la documentation, la page tarifaire, la politique de confidentialité et le dépôt GitHub, consultés le 25 décembre 2026 ; PromptQuorum ne l’a ni installée ni testée.",
    "metaDescription": "Read Frog traduit pages et sous-titres. Après installation il utilise une IA cloud ou la traduction automatique ; Ollama reste à configurer.",
    "twitterDescription": "Read Frog traduit pages et sous-titres. Après installation il utilise une IA cloud ou la traduction automatique ; Ollama reste à configurer.",
    "audience": "Les apprenants en langues qui veulent traduire dans la page et savoir ce qui part en ligne avant de configurer un modèle local.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "read frog avis",
    "targetKeywords": [
      "read frog avis",
      "read frog extension",
      "read frog ollama",
      "read frog confidentialité",
      "extension de traduction open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Read Frog est une extension qui traduit pages et sous-titres pour les apprenants.** **D’origine elle utilise son IA cloud ou la traduction automatique en ligne ; un modèle local comme Ollama se configure à la main.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Read Frog traduit-il en local dès l’installation ?",
        "answer": "Non. Selon la documentation, une installation neuve utilise l’IA cloud intégrée, avec connexion, ou la traduction Google ou Microsoft. Le modèle local est à ajouter.",
        "bullets": [
          "Avec votre propre fournisseur, aucun compte Read Frog n’est nécessaire.",
          "Selon la politique, l’analyse d’usage est active dans Chrome et Edge, pas dans Firefox.",
          "Les abonnements sont facturés à l’année en dollars américains."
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
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Read Frog ?",
        "anchor": "what-is-read-frog"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui s’adresse l’application",
        "anchor": "who-should-use"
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
        "label": "Pour aller plus loin",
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
            "text": "Read Frog place les traductions à côté du texte d’origine sur les pages et les sous-titres, avec des modèles cloud ou locaux."
          },
          {
            "type": "plain-terms",
            "text": "Vous lisez une page étrangère, l’extension affiche votre langue à côté, et vous gardez des mots à réviser."
          }
        ],
        "items": [
          "Suivi : version 1.71.1 publiée le 24 décembre 2026, aucun avertissement requis.",
          "Licence et navigateurs : GPL-3.0 ; Chrome, Edge et Firefox.",
          "Option locale : Ollama ou un serveur compatible OpenAI comme LM Studio.",
          "Prix : formule gratuite, plus abonnements Pro et Ultra."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Fondé sur le site, la documentation, la politique de confidentialité et le dépôt, vérifiés le 25 décembre 2026. PromptQuorum n’a pas installé Read Frog ni analysé son trafic."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Où va d’abord le texte.** Selon la documentation, une installation neuve utilise l’IA cloud ou la traduction automatique ; selon la politique, le texte de l’IA intégrée passe par les serveurs de Read Frog puis Microsoft Azure OpenAI.",
          "**Configuration locale.** Le guide Ollama demande OLLAMA_ORIGINS=*, ce qui autorise toute origine web à appeler votre serveur Ollama ; restreignez si possible.",
          "**Analyse.** Désactivez « Help improve user experience » dans Options, Preferences, User experience pour ne pas envoyer d’événements avec le nom d’hôte.",
          "**Actions et synchronisation.** Une action IA personnalisée peut envoyer titre, adresse et texte de la page si son prompt les inclut ; la synchronisation Google Drive peut contenir des clés d’API."
        ]
      },
      "overview": {
        "id": "what-is-read-frog",
        "title": "Qu’est-ce que Read Frog ?",
        "content": [
          "**Read Frog est une extension pour lire dans une autre langue : traduction de pages, sélections, champs de saisie et sous-titres sur huit sites vidéo.** S’y ajoutent des cartes mémoire avec FSRS, des actions IA, un lecteur EPUB, la traduction de PDF sur le site et une interface MCP.",
          "On peut utiliser l’IA cloud intégrée, la traduction automatique, sa propre clé d’API ou un serveur local. L’éditeur est FEELIO TECHNOLOGIES LTD., présenté comme une société basée au Canada."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**Installez-la depuis la boutique d’extensions de votre navigateur.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Chrome",
            "Comment l’obtenir": "[Chrome Web Store](https://chromewebstore.google.com/detail/read-frog/modkelfkcfjpgbfmnbnllalkiogfofhb)"
          },
          {
            "Option": "Edge",
            "Comment l’obtenir": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/read-frog-open-source-a/cbcbomlgikfbdnoaohcjfledcoklcjbo)"
          },
          {
            "Option": "Firefox",
            "Comment l’obtenir": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/read-frog-open-ai-translator)"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Gratuit ; Pro US$49, Ultra US$129 par an"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[readfrog.app](https://www.readfrog.app)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "[readfrog.app/en/privacy-policy](https://www.readfrog.app/en/privacy-policy)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/mengxi-ream/read-frog](https://github.com/mengxi-ream/read-frog)"
          }
        ],
        "note": "La page tarifaire indique Free à US$0, Pro à US$49 et Ultra à US$129 par an, avec des quotas hebdomadaires de tokens. Prix en dollars US ; les prix en France peuvent varier."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La politique mise à jour le 15 décembre 2026 indique une analyse d’usage active par défaut dans Chrome et Edge, inactive dans Firefox.** Les événements comprennent le nom d’hôte et un identifiant d’installation aléatoire ; les formules payantes synchronisent aussi les réglages par défaut.",
          "Avec un fournisseur local, la requête va vers votre machine. La lecture vocale utilise un service de Microsoft Edge et n’est donc pas locale."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui s’adresse l’application",
        "items": [
          "**Les apprenants** qui veulent la traduction dans la page et un carnet de vocabulaire.",
          "**Les utilisateurs d’Ollama ou LM Studio** prêts à changer le fournisseur et l’analyse.",
          "**Pas pour qui veut un outil hors ligne dès l’installation.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Immersive Translate](/fr/power-local-llm/immersive-translate-review)",
            "Plateformes": "Chrome, Edge, Firefox, iOS, Android",
            "Prix / licence": "Freemium",
            "Différence principale": "Application et extension plus larges, bureau et mobile ; code fermé"
          },
          {
            "Application": "[Linguister](/fr/power-local-llm/linguister-review)",
            "Plateformes": "Chrome, Firefox",
            "Prix / licence": "Gratuit / GPL-3.0, BSD-3",
            "Différence principale": "Extension libre et gratuite avec choix en ligne, hors ligne intégré ou serveur local"
          },
          {
            "Application": "[LibreTranslate](/fr/power-local-llm/libretranslate-review)",
            "Plateformes": "Linux, Docker, Windows, macOS",
            "Prix / licence": "Gratuit / AGPL-3.0",
            "Différence principale": "API de traduction auto-hébergée plutôt qu’outil d’apprentissage"
          }
        ],
        "note": "Prix et fonctions varient selon la formule ; voyez chaque projet. Aucune n’a été testée face à Read Frog."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Faut-il un compte ?",
            "a": "Uniquement pour l’IA intégrée ; pas avec votre fournisseur ou la traduction automatique."
          },
          {
            "q": "Peut-il traduire avec un modèle local ?",
            "a": "Une fois configurées, les requêtes de traduction peuvent aller à Ollama ou LM Studio ; la lecture vocale reste en ligne."
          },
          {
            "q": "Est-il open source ?",
            "a": "Oui, le code de l’extension est publié sur GitHub sous GPL-3.0."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Read Frog intéresse les apprenants qui aiment lire avec la traduction dans la page et acceptent de le configurer. Ne le supposez pas local après installation : changez d’abord de fournisseur et vérifiez l’analyse d’usage."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site officiel](https://www.readfrog.app)",
          "[Installation](https://www.readfrog.app/en/docs/installation)",
          "[Ollama](https://www.readfrog.app/en/docs/providers/ollama)",
          "[Pricing](https://www.readfrog.app/en/pricing)",
          "[Politique de confidentialité](https://www.readfrog.app/en/privacy-policy)",
          "[About](https://www.readfrog.app/en/about)",
          "[Dépôt GitHub](https://github.com/mengxi-ream/read-frog)",
          "[Version 1.71.1](https://github.com/mengxi-ream/read-frog/releases/tag/v1.71.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Pour aller plus loin",
        "items": [
          "[Fiche Immersive Translate](/fr/power-local-llm/immersive-translate-review)",
          "[Fiche Linguister](/fr/power-local-llm/linguister-review)",
          "[Fiche LibreTranslate](/fr/power-local-llm/libretranslate-review)",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "title": "Read Frog arranca con IA en la nube, no en local",
    "seoTitle": "Read Frog arranca con IA en la nube, no en local",
    "intro": "Read Frog es una extensión de navegador con licencia GPL-3.0 que traduce páginas, selecciones y subtítulos para aprender idiomas. Esta reseña se basa en el sitio oficial, la documentación, la página de precios, la política de privacidad y el repositorio de GitHub, leídos el 25 de diciembre de 2026; PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "Read Frog traduce páginas y subtítulos. Recién instalada usa IA en la nube o traducción automática; Ollama y LM Studio los configuras tú mismo.",
    "twitterDescription": "Read Frog traduce páginas y subtítulos. Recién instalada usa IA en la nube o traducción automática; Ollama y LM Studio los configuras tú mismo.",
    "audience": "Estudiantes de idiomas que quieren traducir en la página y saber qué se envía antes de configurar un modelo local.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "read frog reseña",
    "targetKeywords": [
      "read frog reseña",
      "read frog extensión",
      "read frog ollama",
      "read frog privacidad",
      "extensión de traducción de código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Read Frog es una extensión que traduce páginas y subtítulos para quien aprende idiomas.** **De serie usa su IA en la nube o traducción automática en línea; un modelo local como Ollama lo configuras tú.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Traduce Read Frog en local nada más instalarlo?",
        "answer": "No. Según la documentación, una instalación nueva usa la IA integrada en la nube, con inicio de sesión, o la traducción de Google o Microsoft. El modelo local hay que añadirlo.",
        "bullets": [
          "Con tu propio proveedor no hace falta cuenta de Read Frog.",
          "Según la política, la analítica está activa en Chrome y Edge y desactivada en Firefox.",
          "Los planes de pago se facturan al año en dólares."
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
        "label": "¿Qué es Read Frog?",
        "anchor": "what-is-read-frog"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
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
            "text": "Read Frog pone las traducciones junto al texto original en webs y subtítulos, con modelos en la nube o locales."
          },
          {
            "type": "plain-terms",
            "text": "Lees una página en otro idioma, la extensión muestra el tuyo al lado y puedes guardar palabras para estudiar."
          }
        ],
        "items": [
          "Mantenimiento: la versión 1.71.1 salió el 24 de diciembre de 2026, sin aviso de proyecto parado.",
          "Licencia y navegadores: GPL-3.0; Chrome, Edge y Firefox.",
          "Opción local: Ollama o un servidor compatible con OpenAI como LM Studio.",
          "Precio: plan gratuito y suscripciones Pro y Ultra."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio, la documentación, la política de privacidad y el repositorio, revisados el 25 de diciembre de 2026. PromptQuorum no instaló Read Frog ni inspeccionó su tráfico."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**A dónde va el texto primero.** Según la documentación, una instalación nueva usa la IA en la nube o traducción automática; según la política, el texto de la IA integrada va a los servidores de Read Frog y después a Microsoft Azure OpenAI.",
          "**Configuración local.** La guía de Ollama pide OLLAMA_ORIGINS=*, lo que permite que cualquier origen web llame a tu servidor Ollama; restríngelo si puedes.",
          "**Analítica.** Desactiva “Help improve user experience” en Options, Preferences, User experience si no quieres enviar eventos con el nombre del sitio.",
          "**Acciones y sincronización.** Una acción de IA propia puede enviar título, dirección y texto de la página si su prompt los incluye; la sincronización con Google Drive puede incluir claves de API."
        ]
      },
      "overview": {
        "id": "what-is-read-frog",
        "title": "¿Qué es Read Frog?",
        "content": [
          "**Read Frog es una extensión para leer en un segundo idioma, con traducción de páginas, selecciones, campos de texto y subtítulos en ocho sitios de vídeo.** Añade tarjetas con FSRS, acciones de IA propias, lector EPUB, traducción de PDF en su web e interfaz MCP.",
          "Puedes usar la IA integrada en la nube, traducción automática, tu clave de API o un servidor local. La gestiona FEELIO TECHNOLOGIES LTD., que su página About describe como empresa con sede en Canadá."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**Instálala desde la tienda de extensiones de tu navegador.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Chrome",
            "Cómo obtenerlo": "[Chrome Web Store](https://chromewebstore.google.com/detail/read-frog/modkelfkcfjpgbfmnbnllalkiogfofhb)"
          },
          {
            "Opción": "Edge",
            "Cómo obtenerlo": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/read-frog-open-source-a/cbcbomlgikfbdnoaohcjfledcoklcjbo)"
          },
          {
            "Opción": "Firefox",
            "Cómo obtenerlo": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/read-frog-open-ai-translator)"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis; Pro US$49, Ultra US$129 al año"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[readfrog.app](https://www.readfrog.app)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[readfrog.app/en/privacy-policy](https://www.readfrog.app/en/privacy-policy)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/mengxi-ream/read-frog](https://github.com/mengxi-ream/read-frog)"
          }
        ],
        "note": "La página de precios indica Free a US$0, Pro a US$49 y Ultra a US$129 al año, con cupos semanales de tokens de IA. Los precios en tu país pueden variar según impuestos locales."
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La política actualizada el 15 de diciembre de 2026 dice que la analítica está activada por defecto en Chrome y Edge y desactivada en Firefox.** Los eventos incluyen el nombre del sitio y un identificador aleatorio de instalación; los planes de pago además sincronizan los ajustes por defecto.",
          "Con un proveedor local, la petición va a tu propio equipo. La lectura en voz alta usa un servicio de voz de Microsoft Edge, así que no es local."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Estudiantes de idiomas** que quieren traducción dentro de la página y vocabulario guardado.",
          "**Usuarios de Ollama o LM Studio** dispuestos a cambiar proveedor y analítica.",
          "**No es para quien necesite algo sin conexión desde el primer momento.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[Immersive Translate](/es/power-local-llm/immersive-translate-review)",
            "Plataformas": "Chrome, Edge, Firefox, iOS, Android",
            "Precio / licencia": "Freemium",
            "Diferencia clave": "App y extensión más amplias, en escritorio y móvil; código cerrado"
          },
          {
            "App": "[Linguister](/es/power-local-llm/linguister-review)",
            "Plataformas": "Chrome, Firefox",
            "Precio / licencia": "Gratis / GPL-3.0, BSD-3",
            "Diferencia clave": "Extensión gratuita y abierta con opciones en línea, sin conexión integrada o servidor local"
          },
          {
            "App": "[LibreTranslate](/es/power-local-llm/libretranslate-review)",
            "Plataformas": "Linux, Docker, Windows, macOS",
            "Precio / licencia": "Gratis / AGPL-3.0",
            "Diferencia clave": "API de traducción autoalojada, no una herramienta de estudio"
          }
        ],
        "note": "Precios y funciones varían según el plan; consulta cada proyecto. Ninguna se probó frente a Read Frog."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Necesito una cuenta?",
            "a": "Solo para la IA integrada; con tu proveedor o la traducción automática no."
          },
          {
            "q": "¿Puede traducir con un modelo local?",
            "a": "Una vez configurado, las peticiones de traducción pueden ir a Ollama o LM Studio; la lectura en voz alta sigue en línea."
          },
          {
            "q": "¿Es de código abierto?",
            "a": "Sí, el código de la extensión está en GitHub bajo GPL-3.0."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Read Frog es interesante para quien aprende idiomas leyendo con la traducción en la página y está dispuesto a configurarlo. No des por hecho que es local al instalarlo: cambia primero el proveedor y revisa la analítica."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio oficial](https://www.readfrog.app)",
          "[Installation](https://www.readfrog.app/en/docs/installation)",
          "[Ollama](https://www.readfrog.app/en/docs/providers/ollama)",
          "[Pricing](https://www.readfrog.app/en/pricing)",
          "[Política de privacidad](https://www.readfrog.app/en/privacy-policy)",
          "[About](https://www.readfrog.app/en/about)",
          "[Repositorio de GitHub](https://github.com/mengxi-ream/read-frog)",
          "[Versión 1.71.1](https://github.com/mengxi-ream/read-frog/releases/tag/v1.71.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Immersive Translate](/es/power-local-llm/immersive-translate-review)",
          "[Reseña de Linguister](/es/power-local-llm/linguister-review)",
          "[Reseña de LibreTranslate](/es/power-local-llm/libretranslate-review)",
          "[Directorio de software de LLM local](/es/directory): el catálogo completo de herramientas de IA local."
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
    "title": "Read Frog começa com IA na nuvem, não com a sua local",
    "seoTitle": "Read Frog começa com IA na nuvem, não com a sua local",
    "intro": "O Read Frog é uma extensão de navegador com licença GPL-3.0 que traduz páginas, seleções e legendas para quem aprende idiomas. Esta análise se baseia no site oficial, na documentação, na página de preços, na política de privacidade e no repositório do GitHub, lidos em 25 de dezembro de 2026; a PromptQuorum não a instalou nem testou.",
    "metaDescription": "O Read Frog traduz páginas e legendas. Recém-instalado usa IA na nuvem ou tradução automática; Ollama e LM Studio você configura por conta própria.",
    "twitterDescription": "O Read Frog traduz páginas e legendas. Recém-instalado usa IA na nuvem ou tradução automática; Ollama e LM Studio você configura por conta própria.",
    "audience": "Estudantes de idiomas que querem traduzir dentro da página e saber o que é enviado antes de configurar um modelo local.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "read frog análise",
    "targetKeywords": [
      "read frog análise",
      "read frog extensão",
      "read frog ollama",
      "read frog privacidade",
      "extensão de tradução código aberto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Read Frog é uma extensão que traduz páginas e legendas para quem aprende idiomas.** **De fábrica usa a própria IA na nuvem ou tradução automática online; um modelo local como o Ollama você configura.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Read Frog traduz localmente logo após instalar?",
        "answer": "Não. Segundo a documentação, uma instalação nova usa a IA integrada na nuvem, com login, ou a tradução do Google ou da Microsoft. O modelo local precisa ser adicionado.",
        "bullets": [
          "Com o seu próprio provedor não é preciso conta do Read Frog.",
          "Segundo a política, a análise de uso vem ativa no Chrome e no Edge e desligada no Firefox.",
          "Os planos pagos são cobrados por ano em dólares."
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
        "label": "O que é o Read Frog?",
        "anchor": "what-is-read-frog"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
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
            "text": "O Read Frog coloca traduções ao lado do texto original em sites e legendas, com modelos na nuvem ou locais."
          },
          {
            "type": "plain-terms",
            "text": "Você lê uma página em outro idioma, a extensão mostra o seu ao lado e você guarda palavras para estudar."
          }
        ],
        "items": [
          "Manutenção: a versão 1.71.1 saiu em 24 de dezembro de 2026, sem aviso de projeto parado.",
          "Licença e navegadores: GPL-3.0; Chrome, Edge e Firefox.",
          "Opção local: Ollama ou servidor compatível com OpenAI como o LM Studio.",
          "Preço: plano gratuito e assinaturas Pro e Ultra."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, na documentação, na política de privacidade e no repositório, conferidos em 25 de dezembro de 2026. A PromptQuorum não instalou o Read Frog nem inspecionou o tráfego."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Para onde o texto vai primeiro.** Segundo a documentação, uma instalação nova usa a IA na nuvem ou tradução automática; segundo a política, o texto da IA integrada vai aos servidores do Read Frog e depois ao Microsoft Azure OpenAI.",
          "**Configuração local.** O guia do Ollama pede OLLAMA_ORIGINS=*, o que permite que qualquer origem web chame seu servidor Ollama; restrinja se puder.",
          "**Análise de uso.** Desligue “Help improve user experience” em Options, Preferences, User experience se não quiser enviar eventos com o nome do site.",
          "**Ações e sincronização.** Uma ação de IA personalizada pode enviar título, endereço e texto da página se o prompt os incluir; a sincronização com o Google Drive pode incluir chaves de API."
        ]
      },
      "overview": {
        "id": "what-is-read-frog",
        "title": "O que é o Read Frog?",
        "content": [
          "**O Read Frog é uma extensão para ler em um segundo idioma, com tradução de páginas, seleções, campos de texto e legendas em oito sites de vídeo.** Traz ainda flashcards com FSRS, ações de IA próprias, leitor EPUB, tradução de PDF no site e interface MCP.",
          "Dá para usar a IA integrada na nuvem, tradução automática, sua chave de API ou um servidor local. A operadora é a FEELIO TECHNOLOGIES LTD., descrita na página About como empresa sediada no Canadá."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**Instale pela loja de extensões do seu navegador.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Chrome",
            "Como obter": "[Chrome Web Store](https://chromewebstore.google.com/detail/read-frog/modkelfkcfjpgbfmnbnllalkiogfofhb)"
          },
          {
            "Opção": "Edge",
            "Como obter": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/read-frog-open-source-a/cbcbomlgikfbdnoaohcjfledcoklcjbo)"
          },
          {
            "Opção": "Firefox",
            "Como obter": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/read-frog-open-ai-translator)"
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis; Pro US$49, Ultra US$129 por ano"
          },
          {
            "Opção": "Site",
            "Como obter": "[readfrog.app](https://www.readfrog.app)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[readfrog.app/en/privacy-policy](https://www.readfrog.app/en/privacy-policy)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/mengxi-ream/read-frog](https://github.com/mengxi-ream/read-frog)"
          }
        ],
        "note": "A página de preços lista Free por US$0, Pro por US$49 e Ultra por US$129 ao ano, com cotas semanais de tokens de IA. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A política atualizada em 15 de dezembro de 2026 diz que a análise de uso vem ativa no Chrome e no Edge e desligada no Firefox.** Os eventos incluem o nome do site e um ID aleatório de instalação; planos pagos também sincronizam as configurações por padrão.",
          "Com um provedor local, o pedido vai para o seu próprio computador. A leitura em voz alta usa um serviço de voz do Microsoft Edge, portanto não é local."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Estudantes de idiomas** que querem tradução dentro da página e vocabulário salvo.",
          "**Quem usa Ollama ou LM Studio** e aceita trocar o provedor e a análise de uso.",
          "**Não serve para quem precisa de algo offline logo de início.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Immersive Translate](/pt/power-local-llm/immersive-translate-review)",
            "Plataformas": "Chrome, Edge, Firefox, iOS, Android",
            "Preço / licença": "Freemium",
            "Principal diferença": "App e extensão mais amplos, em desktop e celular; código fechado"
          },
          {
            "App": "[Linguister](/pt/power-local-llm/linguister-review)",
            "Plataformas": "Chrome, Firefox",
            "Preço / licença": "Grátis / GPL-3.0, BSD-3",
            "Principal diferença": "Extensão grátis e aberta com opções online, offline embutida ou servidor local"
          },
          {
            "App": "[LibreTranslate](/pt/power-local-llm/libretranslate-review)",
            "Plataformas": "Linux, Docker, Windows, macOS",
            "Preço / licença": "Grátis / AGPL-3.0",
            "Principal diferença": "API de tradução auto-hospedada, não uma ferramenta de estudo"
          }
        ],
        "note": "Preços e recursos variam por plano; confira cada projeto. Nenhum foi testado contra o Read Frog."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Preciso de conta?",
            "a": "Só para a IA integrada; com o seu provedor ou a tradução automática não."
          },
          {
            "q": "Dá para traduzir com modelo local?",
            "a": "Depois de configurado, os pedidos de tradução podem ir ao Ollama ou LM Studio; a leitura em voz alta continua online."
          },
          {
            "q": "É de código aberto?",
            "a": "Sim, o código da extensão está no GitHub sob GPL-3.0."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Read Frog interessa a quem aprende idiomas lendo com a tradução na página e topa configurá-lo. Não presuma que ele é local após instalar: troque o provedor e confira a análise de uso antes."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site oficial](https://www.readfrog.app)",
          "[Installation](https://www.readfrog.app/en/docs/installation)",
          "[Ollama](https://www.readfrog.app/en/docs/providers/ollama)",
          "[Pricing](https://www.readfrog.app/en/pricing)",
          "[Política de privacidade](https://www.readfrog.app/en/privacy-policy)",
          "[About](https://www.readfrog.app/en/about)",
          "[Repositório no GitHub](https://github.com/mengxi-ream/read-frog)",
          "[Versão 1.71.1](https://github.com/mengxi-ream/read-frog/releases/tag/v1.71.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Immersive Translate](/pt/power-local-llm/immersive-translate-review)",
          "[Análise do Linguister](/pt/power-local-llm/linguister-review)",
          "[Análise do LibreTranslate](/pt/power-local-llm/libretranslate-review)",
          "[Diretório de software de LLM local](/pt/directory): o catálogo completo de ferramentas de IA local."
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
    "title": "Read Frogの初期設定はローカルではなくクラウドAI",
    "seoTitle": "Read Frogの初期設定はローカルではなくクラウドAI",
    "intro": "Read Frogは、語学学習をしながらWebページや選択範囲、動画の字幕を翻訳するGPL-3.0のブラウザー拡張です。本レビューは公式サイト、ドキュメント、料金ページ、プライバシーポリシー、GitHubリポジトリを2026年12月25日に閲覧した内容に基づきます。PromptQuorumは導入も動作確認もしていません。",
    "metaDescription": "Read FrogはWebページと字幕を翻訳する拡張機能です。導入直後はクラウドAIか機械翻訳を使い、OllamaやLM Studioは自分で設定が必要です。",
    "twitterDescription": "Read FrogはWebページと字幕を翻訳する拡張機能です。導入直後はクラウドAIか機械翻訳を使い、OllamaやLM Studioは自分で設定が必要です。",
    "audience": "ページ内翻訳を使いたい語学学習者で、ローカルモデルを設定する前に何が送信されるかを知りたい人向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Read Frog レビュー",
    "targetKeywords": [
      "Read Frog レビュー",
      "Read Frog 拡張機能",
      "Read Frog Ollama",
      "Read Frog プライバシー",
      "オープンソース 翻訳拡張"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Read Frogは、語学学習者向けにページと字幕を翻訳するブラウザー拡張です。** **初期状態では独自のクラウドAIかオンライン機械翻訳を使い、Ollamaなどのローカルモデルは自分で設定します。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Read Frogは導入すればローカルで翻訳しますか？",
        "answer": "いいえ。ドキュメントによると、新規導入時はサインインが必要な内蔵クラウドAIか、GoogleやMicrosoftの翻訳を使います。ローカルモデルは自分で追加します。",
        "bullets": [
          "自分の提供元を使う翻訳にはRead Frogのアカウントは不要です。",
          "ポリシーによると、利用分析はChromeとEdgeで初期有効、Firefoxで無効です。",
          "有料プランは米ドル建ての年払いです。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "Read Frogとは",
        "anchor": "what-is-read-frog"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "競合と代替アプリ",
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
            "text": "Read Frogは、Webページや動画字幕の原文の横に訳文を表示し、クラウドまたはローカルの言語モデルを使えます。"
          },
          {
            "type": "plain-terms",
            "text": "外国語のページを読むと母語の訳が横に並び、単語を保存して学習できます。"
          }
        ],
        "items": [
          "更新状況：バージョン1.71.1は2026年12月24日公開で、停滞の警告は不要です。",
          "ライセンスと対応ブラウザー：GPL-3.0、Chrome・Edge・Firefox。",
          "ローカルの選択肢：Ollama、またはLM StudioなどのOpenAI互換サーバー。",
          "料金：無料プランと、ProとUltraの定期購読。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、ドキュメント、プライバシーポリシー、リポジトリに基づき2026年12月25日に確認しました。PromptQuorumは導入も通信の調査もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "items": [
          "**最初の送信先。** ドキュメントによると新規導入時はクラウドAIか機械翻訳を使い、ポリシーによると内蔵AIの文章はRead Frogのサーバーを経てMicrosoft Azure OpenAIに送られます。",
          "**ローカル設定。** Ollamaの手順はOLLAMA_ORIGINS=*を指定します。どのWeb上の送信元からもOllamaを呼べるため、可能なら絞り込んでください。",
          "**利用分析。** サイト名を含む利用データを送りたくない場合は、Options、Preferences、User experienceで「Help improve user experience」をオフにします。",
          "**独自アクションと同期。** 独自AIアクションは、プロンプトに含めればページのタイトル、URL、本文を送れます。Googleドライブ同期にはAPIキーが含まれる場合があります。"
        ]
      },
      "overview": {
        "id": "what-is-read-frog",
        "title": "Read Frogとは",
        "content": [
          "**Read Frogは外国語を読むための拡張で、ページ、選択範囲、入力欄、8つの動画サイトの字幕を翻訳します。** FSRS方式の単語カード、独自AIアクション、EPUBリーダー、サイト上のPDF翻訳、MCPインターフェースもあります。",
          "内蔵クラウドAI、機械翻訳、自分のAPIキー、ローカルサーバーを選べます。運営はFEELIO TECHNOLOGIES LTD.で、Aboutページではカナダ拠点の会社とされています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**お使いのブラウザーのアドオンストアから追加します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Chrome",
            "入手方法": "[Chrome Web Store](https://chromewebstore.google.com/detail/read-frog/modkelfkcfjpgbfmnbnllalkiogfofhb)"
          },
          {
            "項目": "Edge",
            "入手方法": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/read-frog-open-source-a/cbcbomlgikfbdnoaohcjfledcoklcjbo)"
          },
          {
            "項目": "Firefox",
            "入手方法": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/read-frog-open-ai-translator)"
          },
          {
            "項目": "価格",
            "入手方法": "無料。Pro US$49, Ultra US$129（年払い）"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[readfrog.app](https://www.readfrog.app)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[readfrog.app/en/privacy-policy](https://www.readfrog.app/en/privacy-policy)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/mengxi-ream/read-frog](https://github.com/mengxi-ream/read-frog)"
          }
        ],
        "note": "料金ページではFreeがUS$0、Proが年US$49、UltraがUS$129で、週ごとのAIトークン枠があります。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**2026年12月15日更新のプライバシーポリシーは、利用分析がChromeとEdgeで初期有効、Firefoxで無効としています。** 送信内容にはサイトのホスト名とランダムな導入IDが含まれ、有料プランは設定のクラウド同期も初期有効です。",
          "ローカル提供元を使う場合、モデルへの要求は自分のPCに送られます。読み上げはMicrosoft Edgeの音声サービスを使うため、ローカルではありません。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**ページ内翻訳と単語保存を求める**語学学習者。",
          "**OllamaやLM Studioを使い**、提供元と分析設定を変更できる人。",
          "**導入直後からオフラインで使いたい人には向きません。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替アプリ",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Immersive Translate](/ja/power-local-llm/immersive-translate-review)",
            "対応OS": "Chrome, Edge, Firefox, iOS, Android",
            "価格／ライセンス": "Freemium",
            "主な違い": "PCとスマホに対応する幅広いアプリと拡張。非公開ソース"
          },
          {
            "アプリ": "[Linguister](/ja/power-local-llm/linguister-review)",
            "対応OS": "Chrome, Firefox",
            "価格／ライセンス": "無料 / GPL-3.0, BSD-3",
            "主な違い": "オンライン、内蔵オフライン、ローカルサーバーを選べる無料のオープンソース拡張"
          },
          {
            "アプリ": "[LibreTranslate](/ja/power-local-llm/libretranslate-review)",
            "対応OS": "Linux, Docker, Windows, macOS",
            "価格／ライセンス": "無料 / AGPL-3.0",
            "主な違い": "学習用ツールではなく自己ホスト型翻訳API"
          }
        ],
        "note": "料金や機能はプランで異なります。各プロジェクトで確認してください。Read Frogとの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "アカウントは必要ですか？",
            "a": "内蔵AIを使う場合のみです。自分の提供元や機械翻訳では不要です。"
          },
          {
            "q": "ローカルモデルで翻訳できますか？",
            "a": "設定すれば翻訳の要求はOllamaやLM Studioに送れます。読み上げはオンラインのままです。"
          },
          {
            "q": "オープンソースですか？",
            "a": "はい。拡張のコードはGitHubでGPL-3.0として公開されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Read Frogは、ページ内の訳文を読みながら学びたい人で、設定する手間を受け入れるなら有力です。導入しただけでローカルになるとは考えず、まず提供元を切り替え、利用分析の設定を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[公式サイト](https://www.readfrog.app)",
          "[Installation](https://www.readfrog.app/en/docs/installation)",
          "[Ollama](https://www.readfrog.app/en/docs/providers/ollama)",
          "[Pricing](https://www.readfrog.app/en/pricing)",
          "[プライバシーポリシー](https://www.readfrog.app/en/privacy-policy)",
          "[About](https://www.readfrog.app/en/about)",
          "[GitHubリポジトリ](https://github.com/mengxi-ream/read-frog)",
          "[リリース 1.71.1](https://github.com/mengxi-ream/read-frog/releases/tag/v1.71.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Immersive Translateレビュー](/ja/power-local-llm/immersive-translate-review)",
          "[Linguisterレビュー](/ja/power-local-llm/linguister-review)",
          "[LibreTranslateレビュー](/ja/power-local-llm/libretranslate-review)",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの全カタログ。"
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
    "title": "Read Frog默认用云端AI，并非安装后即本地翻译",
    "seoTitle": "Read Frog默认用云端AI，并非安装后即本地翻译",
    "intro": "Read Frog 是一款 GPL-3.0 浏览器扩展，在学习语言时翻译网页、选中文字和视频字幕。本评测依据官网、文档、价格页面、隐私政策和 GitHub 仓库（2026年12月25日阅读）；PromptQuorum 未安装或测试该扩展。",
    "metaDescription": "Read Frog 可翻译网页和字幕。新安装后默认使用云端 AI 或机器翻译，若想用 Ollama 或 LM Studio 等本地模型，需要自己动手配置。",
    "twitterDescription": "Read Frog 可翻译网页和字幕。新安装后默认使用云端 AI 或机器翻译，若想用 Ollama 或 LM Studio 等本地模型，需要自己动手配置。",
    "audience": "想在页面内对照翻译、并希望在配置本地模型之前先了解哪些内容会联网发送的语言学习者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Read Frog 评测",
    "targetKeywords": [
      "Read Frog 评测",
      "Read Frog 扩展",
      "Read Frog Ollama",
      "Read Frog 隐私",
      "开源翻译扩展"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Read Frog 是一款面向语言学习者的网页与字幕翻译扩展。** **开箱即用的是其云端 AI 或在线机器翻译；Ollama 等本地模型需要自行配置。**",
    "quickAnswerTop": {
      "zh": {
        "question": "装上 Read Frog 就是本地翻译吗？",
        "answer": "不是。文档称新安装时使用需登录的内置云端 AI，或谷歌、微软翻译。本地模型要自己添加。",
        "bullets": [
          "使用自己的服务商翻译无需 Read Frog 账号。",
          "按隐私政策，使用分析在 Chrome 和 Edge 中默认开启，Firefox 中默认关闭。",
          "付费方案按年以美元结算。"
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
        "label": "Read Frog 是什么？",
        "anchor": "what-is-read-frog"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合哪些人",
        "anchor": "who-should-use"
      },
      {
        "label": "同类应用与替代方案",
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
            "text": "Read Frog 在网页和视频字幕的原文旁显示译文，可使用云端或本地语言模型。"
          },
          {
            "type": "plain-terms",
            "text": "读外语网页时，扩展把你的语言放在旁边，还能保存生词复习。"
          }
        ],
        "items": [
          "维护情况：1.71.1 版发布于2026年12月24日，无需停更提示。",
          "许可与浏览器：GPL-3.0；Chrome、Edge 和 Firefox。",
          "本地选项：Ollama，或 LM Studio 等 OpenAI 兼容服务器。",
          "价格：免费方案，另有 Pro 和 Ultra 订阅。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官网、文档、隐私政策和仓库，于2026年12月25日核对。PromptQuorum 没有安装 Read Frog，也未检查其网络流量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**文字先发到哪里。** 文档称新安装使用云端 AI 或机器翻译；隐私政策称内置 AI 的文字先到 Read Frog 服务器，再到微软 Azure OpenAI。",
          "**本地配置。** Ollama 指南要求设置 OLLAMA_ORIGINS=*，这会允许任意网页来源调用你的 Ollama 服务，可以的话请收窄范围。",
          "**使用分析。** 如不想发送含网站主机名的事件，请在 Options、Preferences、User experience 中关闭“Help improve user experience”。",
          "**自定义操作与同步。** 自定义 AI 操作的提示词若包含页面标题、网址和正文，就会发送它们；Google Drive 同步可能包含 API 密钥。"
        ]
      },
      "overview": {
        "id": "what-is-read-frog",
        "title": "Read Frog 是什么？",
        "content": [
          "**Read Frog 是用于外语阅读的扩展，支持网页、划词、输入框和 8 个视频网站的字幕翻译。** 另有基于 FSRS 的生词卡、自定义 AI 操作、EPUB 阅读器、网站上的 PDF 翻译和 MCP 接口。",
          "可选内置云端 AI、机器翻译、自己的 API 密钥或本地服务器。运营方为 FEELIO TECHNOLOGIES LTD.，其 About 页面称是一家位于加拿大的公司。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**从浏览器的扩展商店安装。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Chrome",
            "获取方式": "[Chrome Web Store](https://chromewebstore.google.com/detail/read-frog/modkelfkcfjpgbfmnbnllalkiogfofhb)"
          },
          {
            "项目": "Edge",
            "获取方式": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/read-frog-open-source-a/cbcbomlgikfbdnoaohcjfledcoklcjbo)"
          },
          {
            "项目": "Firefox",
            "获取方式": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/read-frog-open-ai-translator)"
          },
          {
            "项目": "价格",
            "获取方式": "免费；Pro US$49, Ultra US$129（按年）"
          },
          {
            "项目": "官网",
            "获取方式": "[readfrog.app](https://www.readfrog.app)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "[readfrog.app/en/privacy-policy](https://www.readfrog.app/en/privacy-policy)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/mengxi-ream/read-frog](https://github.com/mengxi-ream/read-frog)"
          }
        ],
        "note": "价格页面列出 Free 为 US$0，Pro 每年 US$49，Ultra 每年 US$129，并设每周 AI token 额度。以上为美元价格。"
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**2026年12月15日更新的隐私政策称，使用分析在 Chrome 和 Edge 中默认开启，在 Firefox 中默认关闭。** 事件包含网站主机名和随机安装 ID；付费方案还默认把设置同步到云端。",
          "使用本地服务商时，模型请求发往你自己的电脑。朗读功能使用微软 Edge 语音服务，因此并非本地。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合哪些人",
        "items": [
          "**想要页面内翻译和生词本的**语言学习者。",
          "**使用 Ollama 或 LM Studio**、愿意改服务商和分析开关的人。",
          "**不适合装完就要离线使用的人。**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类应用与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Immersive Translate](/zh/power-local-llm/immersive-translate-review)",
            "平台": "Chrome, Edge, Firefox, iOS, Android",
            "价格／许可证": "Freemium",
            "主要区别": "覆盖桌面和手机的更广应用与扩展；闭源"
          },
          {
            "应用": "[Linguister](/zh/power-local-llm/linguister-review)",
            "平台": "Chrome, Firefox",
            "价格／许可证": "免费 / GPL-3.0, BSD-3",
            "主要区别": "免费开源扩展，可选在线、内置离线或本地服务器"
          },
          {
            "应用": "[LibreTranslate](/zh/power-local-llm/libretranslate-review)",
            "平台": "Linux, Docker, Windows, macOS",
            "价格／许可证": "免费 / AGPL-3.0",
            "主要区别": "自托管翻译 API，而非语言学习工具"
          }
        ],
        "note": "价格与功能因方案而异，请查看各项目。以上均未与 Read Frog 做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "需要账号吗？",
            "a": "只有内置 AI 需要；用自己的服务商或机器翻译不需要。"
          },
          {
            "q": "能用本地模型翻译吗？",
            "a": "配置后翻译请求可发给 Ollama 或 LM Studio；朗读等功能仍需联网。"
          },
          {
            "q": "开源吗？",
            "a": "是，扩展代码以 GPL-3.0 发布在 GitHub。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "对喜欢边读边看译文、并愿意动手配置的学习者，Read Frog 值得考虑。不要以为装上就是本地：先更换服务商，并检查使用分析开关。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[官方网站](https://www.readfrog.app)",
          "[Installation](https://www.readfrog.app/en/docs/installation)",
          "[Ollama](https://www.readfrog.app/en/docs/providers/ollama)",
          "[Pricing](https://www.readfrog.app/en/pricing)",
          "[隐私政策](https://www.readfrog.app/en/privacy-policy)",
          "[About](https://www.readfrog.app/en/about)",
          "[GitHub 仓库](https://github.com/mengxi-ream/read-frog)",
          "[1.71.1 版本发布](https://github.com/mengxi-ream/read-frog/releases/tag/v1.71.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Immersive Translate 评测](/zh/power-local-llm/immersive-translate-review)",
          "[Linguister 评测](/zh/power-local-llm/linguister-review)",
          "[LibreTranslate 评测](/zh/power-local-llm/libretranslate-review)",
          "[本地 LLM 软件目录](/zh/directory)——本地 AI 工具完整清单。"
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
    "title": "Read Frog يبدأ بذكاء اصطناعي سحابي لا بنموذجك المحلي",
    "seoTitle": "Read Frog يبدأ بذكاء اصطناعي سحابي لا بنموذجك المحلي",
    "intro": "Read Frog إضافة متصفح بترخيص GPL-3.0 تترجم صفحات الويب والنص المحدد وترجمات الفيديو أثناء تعلّم اللغات. تستند هذه المراجعة إلى الموقع الرسمي والتوثيق وصفحة الأسعار وسياسة الخصوصية ومستودع GitHub، المقروءة في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum الإضافة ولم تختبرها.",
    "metaDescription": "يترجم Read Frog الصفحات والترجمات. بعد التثبيت يستخدم ذكاءً سحابيًا أو ترجمة آلية، أما Ollama وLM Studio فتضبطهما بنفسك.",
    "twitterDescription": "يترجم Read Frog الصفحات والترجمات. بعد التثبيت يستخدم ذكاءً سحابيًا أو ترجمة آلية، أما Ollama وLM Studio فتضبطهما بنفسك.",
    "audience": "متعلمو اللغات الذين يريدون الترجمة داخل الصفحة ومعرفة ما يُرسل قبل إعداد نموذج محلي.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة read frog",
    "targetKeywords": [
      "مراجعة read frog",
      "إضافة read frog",
      "read frog ollama",
      "خصوصية read frog",
      "إضافة ترجمة مفتوحة المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Read Frog إضافة متصفح تترجم الصفحات والترجمات لمتعلمي اللغات.** **تستخدم افتراضيًا ذكاءها السحابي أو الترجمة الآلية عبر الإنترنت، أما النموذج المحلي مثل Ollama فتضبطه بنفسك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يترجم Read Frog محليًا فور تثبيته؟",
        "answer": "لا. وفق التوثيق يستخدم التثبيت الجديد الذكاء المدمج السحابي بعد تسجيل الدخول، أو ترجمة Google أو Microsoft. ويجب إضافة النموذج المحلي.",
        "bullets": [
          "لا يلزم حساب Read Frog عند الترجمة بمزوّدك الخاص.",
          "وفق السياسة تكون تحليلات الاستخدام مفعّلة في Chrome وEdge ومعطّلة في Firefox.",
          "تُفوتر الخطط المدفوعة سنويًا بالدولار الأمريكي."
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
        "label": "ما هو Read Frog؟",
        "anchor": "what-is-read-frog"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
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
            "text": "يضع Read Frog الترجمة بجانب النص الأصلي في صفحات الويب وترجمات الفيديو، بنماذج سحابية أو محلية."
          },
          {
            "type": "plain-terms",
            "text": "تقرأ صفحة بلغة أجنبية فتظهر لغتك بجانبها، ويمكنك حفظ الكلمات لمراجعتها."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 1.71.1 في 24 ديسمبر 2026، فلا حاجة إلى تحذير توقف.",
          "الترخيص والمتصفحات: GPL-3.0؛ Chrome وEdge وFirefox.",
          "الخيار المحلي: Ollama أو خادم متوافق مع OpenAI مثل LM Studio.",
          "السعر: خطة مجانية واشتراكا Pro وUltra."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الموقع والتوثيق وسياسة الخصوصية والمستودع بتاريخ 25 ديسمبر 2026. لم تثبّت PromptQuorum الإضافة ولم تفحص حركة شبكتها."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**أين يذهب النص أولًا.** وفق التوثيق يستخدم التثبيت الجديد الذكاء السحابي أو الترجمة الآلية؛ ووفق السياسة يمر نص الذكاء المدمج بخوادم Read Frog ثم Microsoft Azure OpenAI.",
          "**الإعداد المحلي.** يطلب دليل Ollama ضبط OLLAMA_ORIGINS=*، ما يسمح لأي أصل ويب بمخاطبة خادم Ollama لديك؛ ضيّقه إن أمكن.",
          "**التحليلات.** عطّل \"Help improve user experience\" من Options ثم Preferences ثم User experience إن لم ترد إرسال أحداث تتضمن اسم الموقع.",
          "**الإجراءات والمزامنة.** قد يرسل إجراء ذكاء مخصص عنوان الصفحة ورابطها ونصها إن تضمنها الموجّه؛ وقد تشمل مزامنة Google Drive مفاتيح API."
        ]
      },
      "overview": {
        "id": "what-is-read-frog",
        "title": "ما هو Read Frog؟",
        "content": [
          "**Read Frog إضافة للقراءة بلغة ثانية تترجم الصفحات والنص المحدد وحقول الإدخال وترجمات ثمانية مواقع فيديو.** وتضم بطاقات مراجعة بخوارزمية FSRS وإجراءات ذكاء مخصصة وقارئ EPUB وترجمة PDF على موقعها وواجهة MCP.",
          "يمكن استخدام الذكاء السحابي المدمج أو الترجمة الآلية أو مفتاح API خاص أو خادم محلي. تشغّلها FEELIO TECHNOLOGIES LTD. التي تصفها صفحة About بأنها شركة مقرها كندا."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**ثبّتها من متجر إضافات متصفحك.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Chrome",
            "طريقة الحصول": "[Chrome Web Store](https://chromewebstore.google.com/detail/read-frog/modkelfkcfjpgbfmnbnllalkiogfofhb)"
          },
          {
            "الخيار": "Edge",
            "طريقة الحصول": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/read-frog-open-source-a/cbcbomlgikfbdnoaohcjfledcoklcjbo)"
          },
          {
            "الخيار": "Firefox",
            "طريقة الحصول": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/read-frog-open-ai-translator)"
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني؛ Pro US$49, Ultra US$129 سنويًا"
          },
          {
            "الخيار": "الموقع الرسمي",
            "طريقة الحصول": "[readfrog.app](https://www.readfrog.app)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[readfrog.app/en/privacy-policy](https://www.readfrog.app/en/privacy-policy)"
          },
          {
            "الخيار": "الشفرة المصدرية",
            "طريقة الحصول": "[github.com/mengxi-ream/read-frog](https://github.com/mengxi-ream/read-frog)"
          }
        ],
        "note": "تعرض صفحة الأسعار خطة Free بسعر US$0 وPro بسعر US$49 وUltra بسعر US$129 سنويًا مع حصص أسبوعية من الرموز. الأسعار بالدولار الأمريكي."
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تفيد السياسة المحدّثة في 15 ديسمبر 2026 بأن تحليلات الاستخدام مفعّلة افتراضيًا في Chrome وEdge ومعطّلة في Firefox.** تتضمن الأحداث اسم مضيف الموقع ومعرّف تثبيت عشوائيًا، وتزامن الخطط المدفوعة الإعدادات سحابيًا افتراضيًا.",
          "مع مزوّد محلي يذهب طلب النموذج إلى جهازك. أما القراءة الصوتية فتستخدم خدمة صوت من Microsoft Edge ولذلك ليست محلية."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**متعلمو اللغات** الذين يريدون ترجمة داخل الصفحة مع حفظ المفردات.",
          "**مستخدمو Ollama أو LM Studio** المستعدون لتغيير المزوّد ومفتاح التحليلات.",
          "**لا يناسب من يحتاج أداة دون اتصال فور التثبيت.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Immersive Translate](/ar/power-local-llm/immersive-translate-review)",
            "المنصات": "Chrome, Edge, Firefox, iOS, Android",
            "السعر / الترخيص": "Freemium",
            "الفرق الأساسي": "تطبيق وإضافة أوسع للحاسوب والهاتف؛ مغلق المصدر"
          },
          {
            "التطبيق": "[Linguister](/ar/power-local-llm/linguister-review)",
            "المنصات": "Chrome, Firefox",
            "السعر / الترخيص": "مجاني / GPL-3.0, BSD-3",
            "الفرق الأساسي": "إضافة مجانية مفتوحة المصدر بخيارات عبر الإنترنت أو دون اتصال أو خادم محلي"
          },
          {
            "التطبيق": "[LibreTranslate](/ar/power-local-llm/libretranslate-review)",
            "المنصات": "Linux, Docker, Windows, macOS",
            "السعر / الترخيص": "مجاني / AGPL-3.0",
            "الفرق الأساسي": "واجهة ترجمة مستضافة ذاتيًا وليست أداة تعلّم"
          }
        ],
        "note": "تختلف الأسعار والميزات حسب الخطة؛ راجع كل مشروع. لم يُختبر أي منها مقابل Read Frog."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل أحتاج إلى حساب؟",
            "a": "للذكاء المدمج فقط؛ لا يلزم مع مزوّدك أو الترجمة الآلية."
          },
          {
            "q": "هل يترجم بنموذج محلي؟",
            "a": "بعد الإعداد يمكن إرسال طلبات الترجمة إلى Ollama أو LM Studio، وتبقى القراءة الصوتية عبر الإنترنت."
          },
          {
            "q": "هل هو مفتوح المصدر؟",
            "a": "نعم، شفرة الإضافة منشورة على GitHub برخصة GPL-3.0."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يستحق Read Frog النظر لمتعلمين يحبون القراءة مع الترجمة داخل الصفحة ومستعدين لضبطه. لا تفترض أنه محلي بعد التثبيت: غيّر المزوّد أولًا وتحقق من مفتاح التحليلات."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع الرسمي](https://www.readfrog.app)",
          "[Installation](https://www.readfrog.app/en/docs/installation)",
          "[Ollama](https://www.readfrog.app/en/docs/providers/ollama)",
          "[Pricing](https://www.readfrog.app/en/pricing)",
          "[سياسة الخصوصية](https://www.readfrog.app/en/privacy-policy)",
          "[About](https://www.readfrog.app/en/about)",
          "[مستودع GitHub](https://github.com/mengxi-ream/read-frog)",
          "[الإصدار 1.71.1](https://github.com/mengxi-ream/read-frog/releases/tag/v1.71.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Immersive Translate](/ar/power-local-llm/immersive-translate-review)",
          "[مراجعة Linguister](/ar/power-local-llm/linguister-review)",
          "[مراجعة LibreTranslate](/ar/power-local-llm/libretranslate-review)",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "Read Frog 기본값은 로컬이 아닌 클라우드 AI",
    "seoTitle": "Read Frog 기본값은 로컬이 아닌 클라우드 AI",
    "intro": "Read Frog는 언어를 배우면서 웹페이지, 선택 영역, 동영상 자막을 번역하는 GPL-3.0 브라우저 확장 프로그램입니다. 이 리뷰는 공식 웹사이트, 문서, 요금 페이지, 개인정보처리방침, GitHub 저장소를 2026년 12월 25일에 확인한 내용을 근거로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Read Frog는 웹페이지와 자막을 번역합니다. 설치 직후에는 클라우드 AI나 기계 번역을 사용하며, Ollama나 LM Studio는 직접 설정해야 합니다.",
    "twitterDescription": "Read Frog는 웹페이지와 자막을 번역합니다. 설치 직후에는 클라우드 AI나 기계 번역을 사용하며, Ollama나 LM Studio는 직접 설정해야 합니다.",
    "audience": "페이지 안 번역을 원하는 언어 학습자 중, 로컬 모델을 설정하기 전에 무엇이 전송되는지 알고 싶은 사람에게 맞습니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "Read Frog 리뷰",
    "targetKeywords": [
      "Read Frog 리뷰",
      "Read Frog 확장",
      "Read Frog Ollama",
      "Read Frog 개인정보",
      "오픈소스 번역 확장"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Read Frog는 언어 학습자를 위해 페이지와 자막을 번역하는 브라우저 확장입니다.** **기본 상태에서는 자체 클라우드 AI나 온라인 기계 번역을 쓰며, Ollama 같은 로컬 모델은 직접 설정합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Read Frog는 설치하면 바로 로컬로 번역합니까?",
        "answer": "아니요. 문서에 따르면 새로 설치하면 로그인이 필요한 내장 클라우드 AI나 Google·Microsoft 번역을 씁니다. 로컬 모델은 직접 추가해야 합니다.",
        "bullets": [
          "직접 연결한 제공업체로 번역하면 Read Frog 계정이 필요 없습니다.",
          "방침에 따르면 사용 분석은 Chrome과 Edge에서 기본 켜짐, Firefox에서 꺼짐입니다.",
          "유료 요금제는 미국 달러로 연 단위 청구됩니다."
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
        "label": "Read Frog란?",
        "anchor": "what-is-read-frog"
      },
      {
        "label": "다운로드 방법",
        "anchor": "get-it"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "추천 대상",
        "anchor": "who-should-use"
      },
      {
        "label": "경쟁 앱과 대안",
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
            "text": "Read Frog는 웹페이지와 동영상 자막의 원문 옆에 번역을 보여 주며 클라우드나 로컬 언어 모델을 쓸 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "외국어 페이지를 읽으면 옆에 모국어가 보이고 단어를 저장해 복습할 수 있습니다."
          }
        ],
        "items": [
          "유지 관리: 1.71.1 버전이 2026년 12월 24일에 출시되어 중단 경고가 필요 없습니다.",
          "라이선스와 브라우저: GPL-3.0, Chrome·Edge·Firefox.",
          "로컬 선택지: Ollama 또는 LM Studio 같은 OpenAI 호환 서버.",
          "가격: 무료 요금제와 Pro·Ultra 구독."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "웹사이트, 문서, 개인정보처리방침, 저장소를 2026년 12월 25일에 확인했습니다. PromptQuorum은 Read Frog를 설치하거나 통신을 검사하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "items": [
          "**글이 먼저 가는 곳.** 문서에 따르면 새 설치는 클라우드 AI나 기계 번역을 쓰고, 방침에 따르면 내장 AI의 글은 Read Frog 서버를 거쳐 Microsoft Azure OpenAI로 갑니다.",
          "**로컬 설정.** Ollama 안내는 OLLAMA_ORIGINS=* 설정을 요구합니다. 모든 웹 출처가 Ollama 서버를 호출할 수 있으니 가능하면 범위를 좁히십시오.",
          "**사용 분석.** 사이트 호스트 이름이 담긴 이벤트를 보내지 않으려면 Options, Preferences, User experience에서 \"Help improve user experience\"를 끄십시오.",
          "**사용자 지정 작업과 동기화.** 사용자 지정 AI 작업은 프롬프트에 포함하면 페이지 제목, 주소, 본문을 보낼 수 있고, Google Drive 동기화에는 API 키가 포함될 수 있습니다."
        ]
      },
      "overview": {
        "id": "what-is-read-frog",
        "title": "Read Frog란?",
        "content": [
          "**Read Frog는 외국어 읽기용 확장으로 페이지, 선택 영역, 입력창, 8개 동영상 사이트 자막을 번역합니다.** FSRS 단어 카드, 사용자 지정 AI 작업, EPUB 리더, 웹사이트의 PDF 번역, MCP 인터페이스도 있습니다.",
          "내장 클라우드 AI, 기계 번역, 자신의 API 키, 로컬 서버를 쓸 수 있습니다. 운영사는 FEELIO TECHNOLOGIES LTD.이며 About 페이지는 캐나다에 기반한 회사라고 소개합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "다운로드 방법",
        "content": [
          "**사용하는 브라우저의 확장 스토어에서 설치합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Chrome",
            "받는 방법": "[Chrome Web Store](https://chromewebstore.google.com/detail/read-frog/modkelfkcfjpgbfmnbnllalkiogfofhb)"
          },
          {
            "항목": "Edge",
            "받는 방법": "[Edge Add-ons](https://microsoftedge.microsoft.com/addons/detail/read-frog-open-source-a/cbcbomlgikfbdnoaohcjfledcoklcjbo)"
          },
          {
            "항목": "Firefox",
            "받는 방법": "[Firefox Add-ons](https://addons.mozilla.org/firefox/addon/read-frog-open-ai-translator)"
          },
          {
            "항목": "가격",
            "받는 방법": "무료. Pro US$49, Ultra US$129 (연간)"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[readfrog.app](https://www.readfrog.app)"
          },
          {
            "항목": "개인정보처리방침",
            "받는 방법": "[readfrog.app/en/privacy-policy](https://www.readfrog.app/en/privacy-policy)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/mengxi-ream/read-frog](https://github.com/mengxi-ream/read-frog)"
          }
        ],
        "note": "요금 페이지는 Free US$0, Pro 연 US$49, Ultra 연 US$129와 주간 AI 토큰 한도를 안내합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**2026년 12월 15일 갱신된 개인정보처리방침은 사용 분석이 Chrome과 Edge에서 기본 켜짐, Firefox에서 꺼짐이라고 밝힙니다.** 이벤트에는 사이트 호스트 이름과 무작위 설치 ID가 포함되며, 유료 요금제는 설정의 클라우드 동기화도 기본 켜짐입니다.",
          "로컬 제공업체를 쓰면 모델 요청은 내 컴퓨터로 갑니다. 읽어 주기 기능은 Microsoft Edge 음성 서비스를 사용하므로 로컬이 아닙니다."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "추천 대상",
        "items": [
          "**페이지 안 번역과 단어 저장을 원하는** 언어 학습자.",
          "**Ollama나 LM Studio를 쓰며** 제공업체와 분석 설정을 바꿀 수 있는 사람.",
          "**설치 직후부터 오프라인이 필요한 사람에게는 맞지 않습니다.**"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 앱과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Immersive Translate](/ko/power-local-llm/immersive-translate-review)",
            "플랫폼": "Chrome, Edge, Firefox, iOS, Android",
            "가격 / 라이선스": "Freemium",
            "주요 차이": "데스크톱과 모바일을 아우르는 더 넓은 앱·확장; 비공개 소스"
          },
          {
            "앱": "[Linguister](/ko/power-local-llm/linguister-review)",
            "플랫폼": "Chrome, Firefox",
            "가격 / 라이선스": "무료 / GPL-3.0, BSD-3",
            "주요 차이": "온라인, 내장 오프라인, 로컬 서버를 고를 수 있는 무료 오픈소스 확장"
          },
          {
            "앱": "[LibreTranslate](/ko/power-local-llm/libretranslate-review)",
            "플랫폼": "Linux, Docker, Windows, macOS",
            "가격 / 라이선스": "무료 / AGPL-3.0",
            "주요 차이": "학습 도구가 아닌 자체 호스팅 번역 API"
          }
        ],
        "note": "가격과 기능은 요금제마다 다르니 각 프로젝트를 확인하십시오. Read Frog와 비교 시험한 것은 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "계정이 필요합니까?",
            "a": "내장 AI를 쓸 때만 필요하며 자체 제공업체나 기계 번역에는 필요 없습니다."
          },
          {
            "q": "로컬 모델로 번역할 수 있습니까?",
            "a": "설정하면 번역 요청을 Ollama나 LM Studio로 보낼 수 있으며 읽어 주기는 여전히 온라인입니다."
          },
          {
            "q": "오픈소스입니까?",
            "a": "예, 확장 코드는 GPL-3.0으로 GitHub에 공개되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Read Frog는 페이지 안 번역으로 읽으며 배우고 직접 설정할 의향이 있는 학습자에게 고려할 만합니다. 설치만으로 로컬이라고 여기지 말고 먼저 제공업체를 바꾸고 분석 설정을 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[공식 사이트](https://www.readfrog.app)",
          "[Installation](https://www.readfrog.app/en/docs/installation)",
          "[Ollama](https://www.readfrog.app/en/docs/providers/ollama)",
          "[Pricing](https://www.readfrog.app/en/pricing)",
          "[개인정보처리방침](https://www.readfrog.app/en/privacy-policy)",
          "[About](https://www.readfrog.app/en/about)",
          "[GitHub 저장소](https://github.com/mengxi-ream/read-frog)",
          "[1.71.1 릴리스](https://github.com/mengxi-ream/read-frog/releases/tag/v1.71.1)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Immersive Translate 리뷰](/ko/power-local-llm/immersive-translate-review)",
          "[Linguister 리뷰](/ko/power-local-llm/linguister-review)",
          "[LibreTranslate 리뷰](/ko/power-local-llm/libretranslate-review)",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
