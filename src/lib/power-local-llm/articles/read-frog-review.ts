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
      "angle": "translations beside the original, with saved words as flashcards",
      "fact": "The documentation says translations appear under each paragraph, and the README says saved words can be reviewed as flashcards on an FSRS schedule.",
      "sourceUrl": "https://github.com/mengxi-ream/read-frog#readme",
      "readDate": "2027-01-01"
    },
    "title": "Read Frog Review: Translate Pages and Learn the Words",
    "seoTitle": "Read Frog Review: Translate Pages and Learn the Words",
    "intro": "Read Frog is a GPL-3.0 browser extension for translating web pages, selections and video subtitles while learning a language. This review is based on the official website, documentation, pricing page, privacy policy and GitHub repository.",
    "metaDescription": "Read Frog review: open-source extension that translates pages and subtitles beside the original and saves words as flashcards. Ollama and LM Studio setup.",
    "twitterDescription": "Read Frog review: open-source extension that translates pages and subtitles beside the original and saves words as flashcards. Ollama and LM Studio setup.",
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
    "leadAnswerBlock": "**Read Frog is an open-source browser extension that puts translations beside the original text on web pages and video subtitles and turns words you save into flashcards, with Ollama or LM Studio as local options you set up.** A fresh install starts on its cloud AI or online machine translation, so change the provider for local use.",
    "quickAnswerTop": {
      "en": {
        "question": "What makes Read Frog worth trying?",
        "answer": "According to the documentation, translations appear under each paragraph so you read both languages, and saved words become flashcards with FSRS scheduling. You can assign Ollama or LM Studio as the provider.",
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
        "label": "How to Set Up Read Frog",
        "anchor": "setup"
      },
      {
        "label": "Read Frog Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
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
          "Maintenance: version 1.72.3 was released on 31 December 2026, so no stale-project warning applies.",
          "Licence and browsers: GPL-3.0; Chrome, Edge and Firefox.",
          "Local option: Ollama or an OpenAI-compatible server such as LM Studio.",
          "Price: free plan, plus Pro and Ultra subscriptions."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review rests on the website, documentation, privacy policy and repository."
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
      "setup": {
        "id": "setup",
        "title": "How to Set Up Read Frog",
        "content": [
          "**The steps follow the [installation guide](https://www.readfrog.app/en/docs/installation).**"
        ],
        "numberedItems": [
          "Install Read Frog from the Chrome Web Store, Edge Add-ons or Firefox Add-ons.",
          "Pin it to the toolbar and set your target language in the popup.",
          "Open Options and add a provider under API Providers.",
          "For local use choose Ollama or an OpenAI-compatible server such as LM Studio, then press Test connection.",
          "Assign the provider to page translation and the other features you use.",
          "Open a page and press Alt + E, or Translate in the popup."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Read Frog Hardware Requirements",
        "content": [
          "**Read Frog runs inside the browser; a local model adds its own memory needs.**"
        ],
        "items": [
          "**Browsers:** Chrome and other Chromium browsers, Edge and Firefox.",
          "**Local model:** the LM Studio guide says to pick one that fits your hardware; a smaller, faster model is usually better for translation.",
          "**Cloud path:** Built-in AI and machine translation need no local model."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "content": [
          "**Both local routes are documented.**"
        ],
        "columns": [
          "Topic",
          "Detail"
        ],
        "rows": [
          {
            "Topic": "Ollama",
            "Detail": "Set `OLLAMA_ORIGINS`, pull a model; the default address is http://127.0.0.1:11434 ([guide](https://www.readfrog.app/en/docs/providers/ollama))."
          },
          {
            "Topic": "LM Studio",
            "Detail": "Start the local server with CORS on; default base URL http://localhost:1234/v1, and the guide recommends an API token ([guide](https://www.readfrog.app/en/docs/providers/lm-studio))."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Reading a foreign article.** Translations sit under each paragraph; the same shortcut returns the original.",
          "**Watching videos.** Bilingual subtitles on sites such as YouTube and Netflix.",
          "**Keeping vocabulary.** Save words and review them as flashcards."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Assuming it is local after install.** Change the provider first.",
          "**403 from Ollama on Windows.** The guide links it to an administrator PowerShell; restart ollama serve in a normal window.",
          "**LM Studio not reachable.** Check that CORS is on, the port matches and the base URL ends in /v1.",
          "**Thinking mode in LM Studio.** Reasoning output can interfere with Read Frog’s structured output; the guide shows how to turn it off."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The privacy policy, updated 31 December 2026, says product analytics is on by default in Chrome and Edge and off in Firefox.** Events include the site hostname and a random install ID; paid plans also sync settings to the cloud by default.",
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
        "note": "Prices and features differ by plan; check each project."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Read Frog a local translator after installing it?",
            "a": "Not yet: according to the documentation, a fresh install uses the cloud Built-in AI, which needs a sign-in, or Google or Microsoft translation. Add Ollama or LM Studio to keep translation requests on your own machine."
          },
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
          "[Release 1.72.3](https://github.com/mengxi-ream/read-frog/releases/tag/v1.72.3)"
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
      "headline": "Read Frog Review: Translate Pages and Learn the Words",
      "description": "Read Frog review: open-source extension that translates pages and subtitles beside the original and saves words as flashcards. Ollama and LM Studio setup.",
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
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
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
    "title": "Read Frog Rezension: Seiten übersetzen und Wörter lernen",
    "seoTitle": "Read Frog Rezension: Seiten übersetzen und Wörter lernen",
    "intro": "Read Frog ist eine Browsererweiterung unter GPL-3.0, die Webseiten, Markierungen und Videountertitel beim Sprachenlernen übersetzt. Diese Rezension stützt sich auf Website, Dokumentation, Preisseite, Datenschutzerklärung und GitHub-Repository.",
    "metaDescription": "Read-Frog-Rezension: Open-Source-Erweiterung, die Seiten und Untertitel neben dem Original übersetzt und Wörter als Lernkarten speichert. Mit Ollama.",
    "twitterDescription": "Read-Frog-Rezension: Open-Source-Erweiterung, die Seiten und Untertitel neben dem Original übersetzt und Wörter als Lernkarten speichert. Mit Ollama.",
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
    "leadAnswerBlock": "**Read Frog ist eine Open-Source-Browsererweiterung, die Übersetzungen neben den Originaltext von Webseiten und Videountertiteln stellt und gespeicherte Wörter zu Lernkarten macht; Ollama oder LM Studio richten Sie als lokale Option selbst ein.** Nach der Installation arbeitet sie mit Cloud-KI oder Online-Übersetzung, wechseln Sie für lokalen Betrieb also den Anbieter.",
    "quickAnswerTop": {
      "de": {
        "question": "Warum lohnt sich ein Blick auf Read Frog?",
        "answer": "Laut Dokumentation stehen Übersetzungen unter jedem Absatz, sodass Sie beide Sprachen lesen, und gespeicherte Wörter werden zu Lernkarten mit FSRS-Planung. Als Anbieter können Sie Ollama oder LM Studio zuweisen.",
        "bullets": [
          "Übersetzen mit eigenem Anbieter braucht kein Read-Frog-Konto.",
          "Laut Datenschutzerklärung ist die Nutzungsanalyse in Chrome und Edge standardmäßig an, in Firefox aus.",
          "Bezahlpläne werden jährlich in US-Dollar abgerechnet."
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
        "label": "Read Frog einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen für Read Frog",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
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
          "Pflege: Version 1.72.3 erschien am 31. Dezember 2026, ein Veraltungshinweis entfällt daher.",
          "Lizenz und Browser: GPL-3.0; Chrome, Edge und Firefox.",
          "Lokale Option: Ollama oder ein OpenAI-kompatibler Server wie LM Studio.",
          "Preis: kostenloser Tarif sowie Pro- und Ultra-Abo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst ausprobiert: Diese Rezension stützt sich auf Website, Dokumentation, Datenschutzerklärung und Repository."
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
      "setup": {
        "id": "setup",
        "title": "Read Frog einrichten",
        "content": [
          "**Die Schritte folgen der [Installationsanleitung](https://www.readfrog.app/en/docs/installation).**"
        ],
        "numberedItems": [
          "Installieren Sie Read Frog aus dem Chrome Web Store, von Edge Add-ons oder Firefox Add-ons.",
          "Heften Sie es an die Symbolleiste und wählen Sie im Popup die Zielsprache.",
          "Öffnen Sie die Optionen und fügen Sie unter API Providers einen Anbieter hinzu.",
          "Für lokalen Betrieb wählen Sie Ollama oder einen OpenAI-kompatiblen Server wie LM Studio und klicken auf Test connection.",
          "Weisen Sie den Anbieter der Seitenübersetzung und weiteren Funktionen zu.",
          "Öffnen Sie eine Seite und drücken Sie Alt + E oder Translate im Popup."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen für Read Frog",
        "content": [
          "**Read Frog läuft im Browser; ein lokales Modell braucht zusätzlichen Speicher.**"
        ],
        "items": [
          "**Browser:** Chrome und andere Chromium-Browser, Edge und Firefox.",
          "**Lokales Modell:** Laut LM-Studio-Anleitung eines wählen, das zur Hardware passt; fürs Übersetzen ist ein kleineres, schnelleres Modell meist besser.",
          "**Cloud-Weg:** Built-in AI und maschinelle Übersetzung brauchen kein lokales Modell."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "content": [
          "**Beide lokalen Wege sind dokumentiert.**"
        ],
        "columns": [
          "Punkt",
          "Angabe"
        ],
        "rows": [
          {
            "Punkt": "Ollama",
            "Angabe": "`OLLAMA_ORIGINS` setzen, Modell laden; Standardadresse http://127.0.0.1:11434 ([Anleitung](https://www.readfrog.app/en/docs/providers/ollama))."
          },
          {
            "Punkt": "LM Studio",
            "Angabe": "Lokalen Server mit CORS starten; Basis-URL standardmäßig http://localhost:1234/v1, ein API-Token wird empfohlen ([Anleitung](https://www.readfrog.app/en/docs/providers/lm-studio))."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Fremdsprachige Artikel lesen.** Die Übersetzung steht unter jedem Absatz; derselbe Kurzbefehl zeigt wieder das Original.",
          "**Videos schauen.** Zweisprachige Untertitel auf Seiten wie YouTube und Netflix.",
          "**Wortschatz behalten.** Wörter speichern und als Lernkarten wiederholen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Nach der Installation von lokalem Betrieb ausgehen.** Zuerst den Anbieter ändern.",
          "**403 von Ollama unter Windows.** Die Anleitung verbindet das mit einer PowerShell als Administrator; ollama serve in einem normalen Fenster neu starten.",
          "**LM Studio nicht erreichbar.** CORS aktivieren, Port prüfen, Basis-URL muss auf /v1 enden.",
          "**Thinking-Modus in LM Studio.** Reasoning-Ausgaben können die strukturierte Ausgabe stören; die Anleitung zeigt das Abschalten."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzerklärung vom 31. Dezember 2026 ist die Produktanalyse in Chrome und Edge standardmäßig an und in Firefox aus.** Ereignisse enthalten den Hostnamen der Website und eine zufällige Installations-ID; Bezahlpläne synchronisieren Einstellungen zudem standardmäßig in die Cloud.",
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
        "note": "Preise und Funktionen unterscheiden sich je nach Plan; prüfen Sie jedes Projekt."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Read Frog nach der Installation ein lokaler Übersetzer?",
            "a": "Noch nicht: Laut Dokumentation nutzt eine frische Installation die Cloud-KI Built-in AI mit Anmeldung oder Google- bzw. Microsoft-Übersetzung. Mit Ollama oder LM Studio bleiben Übersetzungsanfragen auf Ihrem Rechner."
          },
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
          "[Release 1.72.3](https://github.com/mengxi-ream/read-frog/releases/tag/v1.72.3)"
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
    "title": "Avis Read Frog : traduire des pages et retenir les mots",
    "seoTitle": "Avis Read Frog : traduire des pages et retenir les mots",
    "intro": "Read Frog est une extension sous GPL-3.0 qui traduit pages web, sélections et sous-titres pendant l’apprentissage d’une langue. Cet avis s’appuie sur le site officiel, la documentation, la page tarifaire, la politique de confidentialité et le dépôt GitHub.",
    "metaDescription": "Avis sur Read Frog : extension open source qui traduit pages et sous-titres à côté de l’original et enregistre les mots en cartes. Avec Ollama.",
    "twitterDescription": "Avis sur Read Frog : extension open source qui traduit pages et sous-titres à côté de l’original et enregistre les mots en cartes. Avec Ollama.",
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
    "leadAnswerBlock": "**Read Frog est une extension de navigateur open source qui place la traduction à côté du texte d’origine sur les pages et les sous-titres et transforme les mots enregistrés en cartes, avec Ollama ou LM Studio en options locales à configurer.** À l’installation, elle utilise son IA cloud ou une traduction en ligne : changez de fournisseur pour un usage local.",
    "quickAnswerTop": {
      "fr": {
        "question": "Pourquoi essayer Read Frog ?",
        "answer": "Selon la documentation, la traduction s’affiche sous chaque paragraphe pour lire les deux langues, et les mots enregistrés deviennent des cartes planifiées par FSRS. Vous pouvez choisir Ollama ou LM Studio comme fournisseur.",
        "bullets": [
          "Traduire avec votre propre fournisseur ne demande pas de compte Read Frog.",
          "Selon la politique de confidentialité, l’analyse d’usage est activée dans Chrome et Edge et désactivée dans Firefox.",
          "Les offres payantes sont facturées à l’année en dollars."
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
        "label": "Configurer Read Frog",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle pour Read Frog",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
          "Maintenance : la version 1.72.3 est sortie le 31 décembre 2026, aucun avertissement d’abandon ne s’applique.",
          "Licence et navigateurs : GPL-3.0 ; Chrome, Edge et Firefox.",
          "Option locale : Ollama ou un serveur compatible OpenAI comme LM Studio.",
          "Prix : formule gratuite, plus abonnements Pro et Ultra."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non essayé par nos soins : cet avis repose sur le site, la documentation, la politique de confidentialité et le dépôt."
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
      "setup": {
        "id": "setup",
        "title": "Configurer Read Frog",
        "content": [
          "**Les étapes suivent le [guide d’installation](https://www.readfrog.app/en/docs/installation).**"
        ],
        "numberedItems": [
          "Installez Read Frog depuis le Chrome Web Store, Edge Add-ons ou Firefox Add-ons.",
          "Épinglez-la et choisissez la langue cible dans la fenêtre de l’extension.",
          "Ouvrez les options et ajoutez un fournisseur sous API Providers.",
          "Pour un usage local, choisissez Ollama ou un serveur compatible OpenAI comme LM Studio, puis Test connection.",
          "Attribuez le fournisseur à la traduction de pages et aux autres fonctions.",
          "Ouvrez une page et pressez Alt + E ou Translate."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle pour Read Frog",
        "content": [
          "**Read Frog fonctionne dans le navigateur ; un modèle local ajoute ses besoins en mémoire.**"
        ],
        "items": [
          "**Navigateurs :** Chrome et autres Chromium, Edge et Firefox.",
          "**Modèle local :** le guide LM Studio conseille d’en prendre un adapté au matériel ; pour traduire, un petit modèle rapide convient souvent mieux.",
          "**Voie cloud :** Built-in AI et la traduction automatique ne demandent aucun modèle local."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux",
        "content": [
          "**Les deux voies locales sont documentées.**"
        ],
        "columns": [
          "Point",
          "Détail"
        ],
        "rows": [
          {
            "Point": "Ollama",
            "Détail": "Définissez `OLLAMA_ORIGINS` et téléchargez un modèle ; adresse par défaut http://127.0.0.1:11434 ([guide](https://www.readfrog.app/en/docs/providers/ollama))."
          },
          {
            "Point": "LM Studio",
            "Détail": "Démarrez le serveur local avec CORS ; URL de base http://localhost:1234/v1, un jeton est recommandé ([guide](https://www.readfrog.app/en/docs/providers/lm-studio))."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Lire un article étranger.** La traduction se place sous chaque paragraphe ; le même raccourci rétablit l’original.",
          "**Regarder des vidéos.** Sous-titres bilingues sur des sites comme YouTube et Netflix.",
          "**Garder le vocabulaire.** Enregistrez des mots et révisez-les en cartes."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Croire que tout est local à l’installation.** Changez d’abord de fournisseur.",
          "**Erreur 403 d’Ollama sous Windows.** Le guide la relie à un PowerShell administrateur ; relancez ollama serve dans une fenêtre normale.",
          "**LM Studio injoignable.** Activez CORS, vérifiez le port et que l’URL de base finit par /v1.",
          "**Mode réflexion dans LM Studio.** Il peut gêner la sortie structurée ; le guide explique comment le couper."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La politique de confidentialité, mise à jour le 31 décembre 2026, indique que l’analyse produit est activée par défaut dans Chrome et Edge et désactivée dans Firefox.** Les événements contiennent le nom d’hôte du site et un identifiant d’installation aléatoire ; les offres payantes synchronisent aussi les réglages dans le cloud par défaut.",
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
        "note": "Les prix et fonctions varient selon l’offre ; vérifiez chaque projet."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Read Frog traduit-il en local dès l’installation ?",
            "a": "Pas encore : selon la documentation, une installation neuve utilise l’IA cloud Built-in AI, avec connexion, ou la traduction Google ou Microsoft. Ajoutez Ollama ou LM Studio pour que les requêtes restent sur votre machine."
          },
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
          "[Release 1.72.3](https://github.com/mengxi-ream/read-frog/releases/tag/v1.72.3)"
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
    "title": "Reseña de Read Frog: traduce páginas y aprende palabras",
    "seoTitle": "Reseña de Read Frog: traduce páginas y aprende palabras",
    "intro": "Read Frog es una extensión GPL-3.0 para traducir páginas web, selecciones y subtítulos mientras aprendes un idioma. Esta reseña se basa en la web oficial, la documentación, los precios, la política de privacidad y el repositorio de GitHub.",
    "metaDescription": "Reseña de Read Frog: extensión de código abierto que traduce páginas y subtítulos junto al original y guarda palabras como tarjetas. Con Ollama.",
    "twitterDescription": "Reseña de Read Frog: extensión de código abierto que traduce páginas y subtítulos junto al original y guarda palabras como tarjetas. Con Ollama.",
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
    "leadAnswerBlock": "**Read Frog es una extensión de navegador de código abierto que coloca la traducción junto al texto original en páginas web y subtítulos y convierte las palabras guardadas en tarjetas, con Ollama o LM Studio como opciones locales que configuras tú.** Recién instalada usa su IA en la nube o traducción automática en línea, así que cambia el proveedor para el uso local.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Por qué merece la pena probar Read Frog?",
        "answer": "Según la documentación, la traducción aparece bajo cada párrafo para leer ambos idiomas y las palabras guardadas se convierten en tarjetas con planificación FSRS. Puedes asignar Ollama o LM Studio como proveedor.",
        "bullets": [
          "Traducir con tu propio proveedor no requiere cuenta de Read Frog.",
          "Según la política de privacidad, la analítica está activada en Chrome y Edge y desactivada en Firefox.",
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
        "label": "Cómo configurar Read Frog",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware de Read Frog",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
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
          "Mantenimiento: la versión 1.72.3 se publicó el 31 de diciembre de 2026, así que no hay aviso de proyecto abandonado.",
          "Licencia y navegadores: GPL-3.0; Chrome, Edge y Firefox.",
          "Opción local: Ollama o un servidor compatible con OpenAI como LM Studio.",
          "Precio: plan gratuito y suscripciones Pro y Ultra."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No lo hemos probado en persona: esta reseña se basa en la web, la documentación, la política de privacidad y el repositorio."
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
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Read Frog",
        "content": [
          "**Los pasos siguen la [guía de instalación](https://www.readfrog.app/en/docs/installation).**"
        ],
        "numberedItems": [
          "Instala Read Frog desde Chrome Web Store, Edge Add-ons o Firefox Add-ons.",
          "Fíjala en la barra y elige el idioma de destino en el menú emergente.",
          "Abre Opciones y añade un proveedor en API Providers.",
          "Para uso local elige Ollama o un servidor compatible con OpenAI como LM Studio y pulsa Test connection.",
          "Asigna el proveedor a la traducción de páginas y a las demás funciones.",
          "Abre una página y pulsa Alt + E o Translate."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware de Read Frog",
        "content": [
          "**Read Frog funciona en el navegador; un modelo local añade su propia memoria.**"
        ],
        "items": [
          "**Navegadores:** Chrome y otros basados en Chromium, Edge y Firefox.",
          "**Modelo local:** la guía de LM Studio pide elegir uno acorde a tu hardware; para traducir suele convenir uno pequeño y rápido.",
          "**Vía en la nube:** Built-in AI y la traducción automática no necesitan modelo local."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales",
        "content": [
          "**Las dos vías locales están documentadas.**"
        ],
        "columns": [
          "Aspecto",
          "Detalle"
        ],
        "rows": [
          {
            "Aspecto": "Ollama",
            "Detalle": "Define `OLLAMA_ORIGINS` y descarga un modelo; dirección por defecto http://127.0.0.1:11434 ([guía](https://www.readfrog.app/en/docs/providers/ollama))."
          },
          {
            "Aspecto": "LM Studio",
            "Detalle": "Arranca el servidor local con CORS; URL base por defecto http://localhost:1234/v1 y se recomienda un token ([guía](https://www.readfrog.app/en/docs/providers/lm-studio))."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Leer un artículo extranjero.** La traducción queda bajo cada párrafo; el mismo atajo recupera el original.",
          "**Ver vídeos.** Subtítulos bilingües en sitios como YouTube y Netflix.",
          "**Guardar vocabulario.** Guarda palabras y repásalas como tarjetas."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "items": [
          "**Dar por hecho que es local al instalar.** Cambia antes el proveedor.",
          "**403 de Ollama en Windows.** La guía lo relaciona con PowerShell como administrador; reinicia ollama serve en una ventana normal.",
          "**LM Studio no responde.** Activa CORS, revisa el puerto y que la URL base acabe en /v1.",
          "**Modo de razonamiento en LM Studio.** Puede interferir con la salida estructurada; la guía explica cómo desactivarlo."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La política de privacidad, actualizada el 31 de diciembre de 2026, dice que la analítica de producto está activada por defecto en Chrome y Edge y desactivada en Firefox.** Los eventos incluyen el nombre de host del sitio y un ID de instalación aleatorio; los planes de pago además sincronizan los ajustes en la nube por defecto.",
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
        "note": "Los precios y funciones varían según el plan; revisa cada proyecto."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Read Frog traduce en local nada más instalarlo?",
            "a": "Todavía no: según la documentación, una instalación nueva usa la IA en la nube Built-in AI, con inicio de sesión, o la traducción de Google o Microsoft. Añade Ollama o LM Studio para que las solicitudes se queden en tu equipo."
          },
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
          "[Release 1.72.3](https://github.com/mengxi-ream/read-frog/releases/tag/v1.72.3)"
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
    "title": "Análise do Read Frog: traduza páginas e aprenda palavras",
    "seoTitle": "Análise do Read Frog: traduza páginas e aprenda palavras",
    "intro": "O Read Frog é uma extensão GPL-3.0 para traduzir páginas, trechos e legendas enquanto você aprende um idioma. Esta análise se baseia no site oficial, na documentação, na página de preços, na política de privacidade e no repositório do GitHub.",
    "metaDescription": "Análise do Read Frog: extensão de código aberto que traduz páginas e legendas ao lado do original e salva palavras como flashcards. Com Ollama.",
    "twitterDescription": "Análise do Read Frog: extensão de código aberto que traduz páginas e legendas ao lado do original e salva palavras como flashcards. Com Ollama.",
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
    "leadAnswerBlock": "**O Read Frog é uma extensão de navegador de código aberto que coloca a tradução ao lado do texto original em páginas e legendas e transforma palavras salvas em flashcards, com Ollama ou LM Studio como opções locais que você configura.** Recém-instalada, ela usa a IA na nuvem ou tradução automática online, então troque o provedor para uso local.",
    "quickAnswerTop": {
      "pt": {
        "question": "Por que vale a pena testar o Read Frog?",
        "answer": "Segundo a documentação, a tradução aparece sob cada parágrafo para ler os dois idiomas, e palavras salvas viram flashcards com agendamento FSRS. Você pode definir Ollama ou LM Studio como provedor.",
        "bullets": [
          "Traduzir com seu próprio provedor não exige conta Read Frog.",
          "Segundo a política de privacidade, a análise de uso vem ligada no Chrome e Edge e desligada no Firefox.",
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
        "label": "Como configurar o Read Frog",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware do Read Frog",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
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
          "Manutenção: a versão 1.72.3 saiu em 31 de dezembro de 2026, então não há aviso de projeto parado.",
          "Licença e navegadores: GPL-3.0; Chrome, Edge e Firefox.",
          "Opção local: Ollama ou servidor compatível com OpenAI como o LM Studio.",
          "Preço: plano gratuito e assinaturas Pro e Ultra."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não testado na prática: esta análise se baseia no site, na documentação, na política de privacidade e no repositório."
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
      "setup": {
        "id": "setup",
        "title": "Como configurar o Read Frog",
        "content": [
          "**Os passos seguem o [guia de instalação](https://www.readfrog.app/en/docs/installation).**"
        ],
        "numberedItems": [
          "Instale o Read Frog pela Chrome Web Store, Edge Add-ons ou Firefox Add-ons.",
          "Fixe na barra e escolha o idioma de destino no pop-up.",
          "Abra as opções e adicione um provedor em API Providers.",
          "Para uso local escolha Ollama ou um servidor compatível com OpenAI, como o LM Studio, e clique em Test connection.",
          "Atribua o provedor à tradução de páginas e aos demais recursos.",
          "Abra uma página e pressione Alt + E ou Translate."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware do Read Frog",
        "content": [
          "**O Read Frog roda no navegador; um modelo local exige memória própria.**"
        ],
        "items": [
          "**Navegadores:** Chrome e outros baseados em Chromium, Edge e Firefox.",
          "**Modelo local:** o guia do LM Studio manda escolher um compatível com o hardware; para traduzir, um menor e mais rápido costuma ser melhor.",
          "**Caminho na nuvem:** Built-in AI e tradução automática dispensam modelo local."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais",
        "content": [
          "**Os dois caminhos locais estão documentados.**"
        ],
        "columns": [
          "Item",
          "Detalhe"
        ],
        "rows": [
          {
            "Item": "Ollama",
            "Detalhe": "Defina `OLLAMA_ORIGINS` e baixe um modelo; endereço padrão http://127.0.0.1:11434 ([guia](https://www.readfrog.app/en/docs/providers/ollama))."
          },
          {
            "Item": "LM Studio",
            "Detalhe": "Inicie o servidor local com CORS; URL base padrão http://localhost:1234/v1, com token recomendado ([guia](https://www.readfrog.app/en/docs/providers/lm-studio))."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Ler um artigo estrangeiro.** A tradução fica sob cada parágrafo; o mesmo atalho volta ao original.",
          "**Ver vídeos.** Legendas bilíngues em sites como YouTube e Netflix.",
          "**Guardar vocabulário.** Salve palavras e revise como flashcards."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Achar que já é local ao instalar.** Troque o provedor primeiro.",
          "**403 do Ollama no Windows.** O guia relaciona ao PowerShell como administrador; reinicie o ollama serve numa janela comum.",
          "**LM Studio inacessível.** Ative o CORS, confira a porta e se a URL base termina em /v1.",
          "**Modo de raciocínio no LM Studio.** Pode atrapalhar a saída estruturada; o guia mostra como desligar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A política de privacidade, atualizada em 31 de dezembro de 2026, diz que a análise de produto vem ligada por padrão no Chrome e no Edge e desligada no Firefox.** Os eventos incluem o nome do host do site e um ID de instalação aleatório; os planos pagos também sincronizam configurações na nuvem por padrão.",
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
        "note": "Preços e recursos variam por plano; confira cada projeto."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Read Frog traduz localmente logo após instalar?",
            "a": "Ainda não: segundo a documentação, uma instalação nova usa a IA na nuvem Built-in AI, com login, ou a tradução do Google ou da Microsoft. Adicione Ollama ou LM Studio para que os pedidos fiquem no seu computador."
          },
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
          "[Release 1.72.3](https://github.com/mengxi-ream/read-frog/releases/tag/v1.72.3)"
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
    "title": "Read Frogレビュー：翻訳しながら単語学習",
    "seoTitle": "Read Frogレビュー：翻訳しながら単語学習",
    "intro": "Read Frogは、語学学習をしながらページ、選択範囲、動画字幕を翻訳できるGPL-3.0のブラウザー拡張機能です。本レビューは公式サイト、ドキュメント、料金ページ、プライバシーポリシー、GitHubリポジトリに基づきます。",
    "metaDescription": "Read Frogレビュー：ページや字幕の原文の横に訳を表示し、単語をカード化するオープンソース拡張機能。OllamaとLM Studioの設定も解説。",
    "twitterDescription": "Read Frogレビュー：ページや字幕の原文の横に訳を表示し、単語をカード化するオープンソース拡張機能。OllamaとLM Studioの設定も解説。",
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
    "leadAnswerBlock": "**Read Frogは、ウェブページや動画字幕の原文の横に訳を表示し、保存した単語を単語カードにするオープンソースのブラウザー拡張機能です。OllamaやLM Studioはローカルの選択肢として自分で設定します。** 導入直後はクラウドAIまたはオンラインの機械翻訳を使うため、ローカルで使うにはプロバイダーを変更してください。",
    "quickAnswerTop": {
      "ja": {
        "question": "Read Frogを試す価値はどこにありますか？",
        "answer": "ドキュメントによると、各段落の下に訳が出て両方の言語を読め、保存した単語はFSRSで復習日を決める単語カードになります。プロバイダーにOllamaやLM Studioを指定できます。",
        "bullets": [
          "自分のプロバイダーで翻訳する場合、アカウントは不要です。",
          "プライバシーポリシーによると、利用分析はChromeとEdgeで初期オン、Firefoxで初期オフです。",
          "有料プランは米ドルの年払いです。"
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
        "label": "Read Frogの設定手順",
        "anchor": "setup"
      },
      {
        "label": "Read Frogの動作要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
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
          "保守状況：バージョン1.72.3は2026年12月31日に公開され、開発停滞の警告は不要です。",
          "ライセンスと対応ブラウザー：GPL-3.0、Chrome・Edge・Firefox。",
          "ローカルの選択肢：Ollama、またはLM StudioなどのOpenAI互換サーバー。",
          "料金：無料プランと、ProとUltraの定期購読。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機では試していません。本レビューは公式サイト、ドキュメント、プライバシーポリシー、リポジトリに基づきます。"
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
      "setup": {
        "id": "setup",
        "title": "Read Frogの設定手順",
        "content": [
          "**手順は[インストール案内](https://www.readfrog.app/en/docs/installation)に沿っています。**"
        ],
        "numberedItems": [
          "Chrome ウェブストア、Edge Add-ons、Firefox Add-onsから導入します。",
          "ツールバーに固定し、ポップアップで翻訳先の言語を選びます。",
          "OptionsのAPI Providersでプロバイダーを追加します。",
          "ローカルで使うならOllamaか、LM StudioなどのOpenAI互換サーバーを選び、Test connectionを押します。",
          "ページ翻訳などの機能にプロバイダーを割り当てます。",
          "ページを開き、Alt + EかTranslateを押します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Read Frogの動作要件",
        "content": [
          "**Read Frogはブラウザー内で動き、ローカルモデルには別途メモリが必要です。**"
        ],
        "items": [
          "**対応ブラウザー：**ChromeなどのChromium系、Edge、Firefox。",
          "**ローカルモデル：**LM Studioの案内はハードウェアに合うモデルを勧め、翻訳には小さく速いモデルが向くことが多いとしています。",
          "**クラウド利用：**Built-in AIと機械翻訳はローカルモデル不要です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "content": [
          "**ローカルの2つの方法が案内されています。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Ollama",
            "内容": "`OLLAMA_ORIGINS`を設定しモデルを取得。既定アドレスはhttp://127.0.0.1:11434（[案内](https://www.readfrog.app/en/docs/providers/ollama)）。"
          },
          {
            "項目": "LM Studio",
            "内容": "CORSを有効にしてローカルサーバーを起動。既定のベースURLはhttp://localhost:1234/v1で、APIトークンを推奨（[案内](https://www.readfrog.app/en/docs/providers/lm-studio)）。"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**外国語の記事を読む。**各段落の下に訳が出て、同じショートカットで原文に戻ります。",
          "**動画を見る。**YouTubeやNetflixなどで二言語字幕。",
          "**語彙を残す。**単語を保存してカードで復習します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**導入すればローカルだと思い込む。**先にプロバイダーを変更します。",
          "**WindowsでOllamaが403。**案内は管理者PowerShellが原因の場合を挙げています。通常のウィンドウでollama serveを再起動します。",
          "**LM Studioにつながらない。**CORS、ポート番号、ベースURL末尾の/v1を確認します。",
          "**LM Studioの思考モード。**構造化出力を妨げることがあり、案内に無効化の方法があります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**2026年12月31日更新のプライバシーポリシーによると、製品分析はChromeとEdgeで初期オン、Firefoxで初期オフです。** イベントにはサイトのホスト名とランダムなインストールIDが含まれ、有料プランは設定のクラウド同期も初期オンです。",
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
        "note": "料金と機能はプランで異なります。各プロジェクトで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Read Frogは導入直後からローカル翻訳ですか？",
            "a": "まだ違います。ドキュメントによると、導入直後はサインインが必要なクラウドのBuilt-in AIか、GoogleやMicrosoftの翻訳を使います。OllamaやLM Studioを追加すると翻訳リクエストは自分のPC内に留まります。"
          },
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
          "[Release 1.72.3](https://github.com/mengxi-ream/read-frog/releases/tag/v1.72.3)"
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
    "title": "Read Frog 评测：翻译网页顺便记单词",
    "seoTitle": "Read Frog 评测：翻译网页顺便记单词",
    "intro": "Read Frog 是 GPL-3.0 浏览器扩展，可在学习语言时翻译网页、划选文字和视频字幕。本评测依据官网、文档、价格页、隐私政策和 GitHub 仓库。",
    "metaDescription": "Read Frog 评测：开源浏览器扩展，在网页和字幕原文旁显示译文，并把单词做成记忆卡片。含 Ollama 与 LM Studio 设置方法。",
    "twitterDescription": "Read Frog 评测：开源浏览器扩展，在网页和字幕原文旁显示译文，并把单词做成记忆卡片。含 Ollama 与 LM Studio 设置方法。",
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
    "leadAnswerBlock": "**Read Frog 是开源浏览器扩展，在网页和视频字幕原文旁显示译文，并把保存的单词做成记忆卡片；Ollama 或 LM Studio 作为本地选项由你自行配置。** 刚安装时它使用云端 AI 或在线机器翻译，本地使用需更换提供方。",
    "quickAnswerTop": {
      "zh": {
        "question": "Read Frog 值得一试的理由是什么？",
        "answer": "文档称，译文显示在每个段落下方，便于对照两种语言；保存的单词会变成按 FSRS 安排复习的卡片。提供方可指定为 Ollama 或 LM Studio。",
        "bullets": [
          "用自己的提供方翻译无需 Read Frog 账户。",
          "据隐私政策，使用分析在 Chrome 和 Edge 默认开启，在 Firefox 默认关闭。",
          "付费方案按年以美元计费。"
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
        "label": "如何设置 Read Frog",
        "anchor": "setup"
      },
      {
        "label": "Read Frog 硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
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
          "维护状况：1.72.3 版本发布于 2026 年 12 月 31 日，因此不适用停更警告。",
          "许可与浏览器：GPL-3.0；Chrome、Edge 和 Firefox。",
          "本地选项：Ollama，或 LM Studio 等 OpenAI 兼容服务器。",
          "价格：免费方案，另有 Pro 和 Ultra 订阅。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未做上手测试：本评测依据官网、文档、隐私政策和代码仓库。"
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
      "setup": {
        "id": "setup",
        "title": "如何设置 Read Frog",
        "content": [
          "**步骤依照[安装指南](https://www.readfrog.app/en/docs/installation)。**"
        ],
        "numberedItems": [
          "从 Chrome 应用商店、Edge 加载项或 Firefox 附加组件安装。",
          "固定到工具栏，在弹窗中选择目标语言。",
          "打开 Options，在 API Providers 下添加提供方。",
          "本地使用请选 Ollama 或 LM Studio 等 OpenAI 兼容服务，并点击 Test connection。",
          "把提供方分配给网页翻译及其他功能。",
          "打开网页，按 Alt + E 或点击 Translate。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Read Frog 硬件要求",
        "content": [
          "**Read Frog 运行在浏览器中，本地模型另需内存。**"
        ],
        "items": [
          "**浏览器：**Chrome 等 Chromium 浏览器、Edge 和 Firefox。",
          "**本地模型：**LM Studio 指南建议按硬件选择，翻译通常适合更小更快的模型。",
          "**云端方式：**Built-in AI 和机器翻译无需本地模型。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "content": [
          "**两种本地方式均有文档。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "Ollama",
            "说明": "设置 `OLLAMA_ORIGINS` 并下载模型；默认地址 http://127.0.0.1:11434（[指南](https://www.readfrog.app/en/docs/providers/ollama)）。"
          },
          {
            "项目": "LM Studio",
            "说明": "开启 CORS 启动本地服务；默认 Base URL 为 http://localhost:1234/v1，建议使用 API 令牌（[指南](https://www.readfrog.app/en/docs/providers/lm-studio)）。"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**阅读外文文章。**译文位于每段下方，同一快捷键可恢复原文。",
          "**看视频。**在 YouTube、Netflix 等网站显示双语字幕。",
          "**积累词汇。**保存单词，用卡片复习。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**以为装好即本地。**请先更换提供方。",
          "**Windows 上 Ollama 返回 403。**指南认为可能与管理员 PowerShell 有关，请在普通窗口重启 ollama serve。",
          "**连不上 LM Studio。**检查 CORS、端口，以及 Base URL 是否以 /v1 结尾。",
          "**LM Studio 的思考模式。**可能干扰结构化输出，指南说明了关闭方法。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**2026 年 12 月 31 日更新的隐私政策称，产品分析在 Chrome 和 Edge 默认开启，在 Firefox 默认关闭。** 事件包含网站主机名和随机安装 ID；付费方案还默认将设置同步到云端。",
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
        "note": "价格和功能因方案而异，请查看各项目。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Read Frog 安装后就是本地翻译吗？",
            "a": "还不是。文档称，新安装默认使用需登录的云端 Built-in AI，或 Google、Microsoft 翻译。添加 Ollama 或 LM Studio 后，翻译请求留在本机。"
          },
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
          "[Release 1.72.3](https://github.com/mengxi-ream/read-frog/releases/tag/v1.72.3)"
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
    "title": "مراجعة Read Frog: ترجم الصفحات وتعلّم الكلمات",
    "seoTitle": "مراجعة Read Frog: ترجم الصفحات وتعلّم الكلمات",
    "intro": "Read Frog إضافة برخصة GPL-3.0 لترجمة صفحات الويب والنصوص المحددة وترجمات الفيديو أثناء تعلّم لغة. تستند هذه المراجعة إلى الموقع الرسمي والوثائق وصفحة الأسعار وسياسة الخصوصية ومستودع GitHub.",
    "metaDescription": "مراجعة Read Frog: إضافة مفتوحة المصدر تترجم الصفحات والترجمات المرئية بجانب الأصل وتحفظ الكلمات كبطاقات. مع إعداد Ollama وLM Studio.",
    "twitterDescription": "مراجعة Read Frog: إضافة مفتوحة المصدر تترجم الصفحات والترجمات المرئية بجانب الأصل وتحفظ الكلمات كبطاقات. مع إعداد Ollama وLM Studio.",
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
    "leadAnswerBlock": "**Read Frog إضافة متصفح مفتوحة المصدر تضع الترجمة بجانب النص الأصلي في صفحات الويب وترجمات الفيديو وتحوّل الكلمات المحفوظة إلى بطاقات، مع Ollama أو LM Studio كخيارين محليين تضبطهما بنفسك.** بعد التثبيت تستخدم الذكاء السحابي أو الترجمة الآلية عبر الإنترنت، فغيّر المزوّد للاستخدام المحلي.",
    "quickAnswerTop": {
      "ar": {
        "question": "ما الذي يجعل Read Frog جديرًا بالتجربة؟",
        "answer": "وفق الوثائق تظهر الترجمة تحت كل فقرة لتقرأ اللغتين، وتصبح الكلمات المحفوظة بطاقات بجدولة FSRS. ويمكنك تعيين Ollama أو LM Studio مزوّدًا.",
        "bullets": [
          "الترجمة بمزوّدك الخاص لا تحتاج حساب Read Frog.",
          "وفق سياسة الخصوصية، التحليلات مفعّلة افتراضيًا في Chrome وEdge ومعطّلة في Firefox.",
          "الخطط المدفوعة تُحصَّل سنويًا بالدولار."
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
        "label": "طريقة إعداد Read Frog",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد لتشغيل Read Frog",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
          "الصيانة: صدر الإصدار 1.72.3 في 31 ديسمبر 2026، لذلك لا ينطبق تحذير توقف المشروع.",
          "الترخيص والمتصفحات: GPL-3.0؛ Chrome وEdge وFirefox.",
          "الخيار المحلي: Ollama أو خادم متوافق مع OpenAI مثل LM Studio.",
          "السعر: خطة مجانية واشتراكا Pro وUltra."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نجرّبه عمليًا: تستند هذه المراجعة إلى الموقع والوثائق وسياسة الخصوصية والمستودع."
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
      "setup": {
        "id": "setup",
        "title": "طريقة إعداد Read Frog",
        "content": [
          "**الخطوات مأخوذة من [دليل التثبيت](https://www.readfrog.app/en/docs/installation).**"
        ],
        "numberedItems": [
          "ثبّت Read Frog من Chrome Web Store أو Edge Add-ons أو Firefox Add-ons.",
          "ثبّته في الشريط واختر لغة الهدف من النافذة المنبثقة.",
          "افتح Options وأضف مزوّدًا تحت API Providers.",
          "للاستخدام المحلي اختر Ollama أو خادمًا متوافقًا مع OpenAI مثل LM Studio ثم اضغط Test connection.",
          "عيّن المزوّد لترجمة الصفحات والميزات الأخرى.",
          "افتح صفحة واضغط Alt + E أو Translate."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد لتشغيل Read Frog",
        "content": [
          "**يعمل Read Frog داخل المتصفح، والنموذج المحلي يحتاج ذاكرة إضافية.**"
        ],
        "items": [
          "**المتصفحات:** Chrome ومتصفحات Chromium وEdge وFirefox.",
          "**النموذج المحلي:** ينصح دليل LM Studio باختيار ما يناسب عتادك، وغالبًا يكون النموذج الأصغر والأسرع أفضل للترجمة.",
          "**المسار السحابي:** لا يحتاج Built-in AI ولا الترجمة الآلية نموذجًا محليًا."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "content": [
          "**المساران المحليان موثّقان.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "Ollama",
            "التفاصيل": "اضبط `OLLAMA_ORIGINS` ونزّل نموذجًا؛ العنوان الافتراضي http://127.0.0.1:11434 ([الدليل](https://www.readfrog.app/en/docs/providers/ollama))."
          },
          {
            "البند": "LM Studio",
            "التفاصيل": "شغّل الخادم المحلي مع CORS؛ عنوان الأساس الافتراضي http://localhost:1234/v1 ويُنصح برمز API ([الدليل](https://www.readfrog.app/en/docs/providers/lm-studio))."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**قراءة مقال أجنبي.** تظهر الترجمة تحت كل فقرة، ويعيد الاختصار نفسه النص الأصلي.",
          "**مشاهدة الفيديو.** ترجمة بلغتين في مواقع مثل YouTube وNetflix.",
          "**حفظ المفردات.** احفظ الكلمات وراجعها كبطاقات."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**افتراض أنه محلي بعد التثبيت.** غيّر المزوّد أولًا.",
          "**خطأ 403 من Ollama على Windows.** يربطه الدليل بتشغيل PowerShell كمسؤول؛ أعد تشغيل ollama serve في نافذة عادية.",
          "**تعذّر الوصول إلى LM Studio.** فعّل CORS وتحقق من المنفذ ومن انتهاء العنوان بـ /v1.",
          "**وضع التفكير في LM Studio.** قد يعطل الإخراج المنظّم، ويشرح الدليل كيفية إيقافه."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول سياسة الخصوصية المحدّثة في 31 ديسمبر 2026 إن تحليلات المنتج مفعّلة افتراضيًا في Chrome وEdge ومعطّلة في Firefox.** تتضمن الأحداث اسم مضيف الموقع ومعرّف تثبيت عشوائيًا؛ كما تزامن الخطط المدفوعة الإعدادات سحابيًا افتراضيًا.",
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
        "note": "تختلف الأسعار والميزات حسب الخطة، فراجع كل مشروع."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يترجم Read Frog محليًا فور التثبيت؟",
            "a": "ليس بعد: وفق الوثائق يستخدم التثبيت الجديد الذكاء السحابي Built-in AI مع تسجيل الدخول، أو ترجمة Google أو Microsoft. أضف Ollama أو LM Studio لتبقى طلبات الترجمة على جهازك."
          },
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
          "[Release 1.72.3](https://github.com/mengxi-ream/read-frog/releases/tag/v1.72.3)"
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
    "title": "Read Frog 리뷰: 페이지를 번역하며 단어 학습",
    "seoTitle": "Read Frog 리뷰: 페이지를 번역하며 단어 학습",
    "intro": "Read Frog은 언어를 배우며 웹페이지, 선택 영역, 영상 자막을 번역하는 GPL-3.0 브라우저 확장입니다. 이 리뷰는 공식 사이트, 문서, 가격 페이지, 개인정보처리방침, GitHub 저장소를 바탕으로 합니다.",
    "metaDescription": "Read Frog 리뷰: 웹페이지와 자막 원문 옆에 번역을 보여 주고 단어를 암기 카드로 저장하는 오픈소스 확장. Ollama, LM Studio 설정.",
    "twitterDescription": "Read Frog 리뷰: 웹페이지와 자막 원문 옆에 번역을 보여 주고 단어를 암기 카드로 저장하는 오픈소스 확장. Ollama, LM Studio 설정.",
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
    "leadAnswerBlock": "**Read Frog은 웹페이지와 영상 자막 원문 옆에 번역을 표시하고 저장한 단어를 암기 카드로 만드는 오픈소스 브라우저 확장입니다. Ollama나 LM Studio는 로컬 옵션으로 직접 설정합니다.** 설치 직후에는 클라우드 AI나 온라인 기계 번역을 쓰므로, 로컬로 쓰려면 제공자를 바꾸십시오.",
    "quickAnswerTop": {
      "ko": {
        "question": "Read Frog을 써 볼 만한 이유는 무엇인가요?",
        "answer": "문서에 따르면 각 문단 아래에 번역이 나와 두 언어를 함께 읽고, 저장한 단어는 FSRS 일정의 암기 카드가 됩니다. 제공자로 Ollama나 LM Studio를 지정할 수 있습니다.",
        "bullets": [
          "자신의 제공자로 번역하면 Read Frog 계정이 필요 없습니다.",
          "개인정보처리방침상 사용 분석은 Chrome·Edge에서 기본 켜짐, Firefox에서 기본 꺼짐입니다.",
          "유료 플랜은 미국 달러로 연간 결제합니다."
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
        "label": "Read Frog 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "Read Frog 하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
          "유지 관리: 버전 1.72.3이 2026년 12월 31일에 공개되어 업데이트 중단 경고 대상이 아닙니다.",
          "라이선스와 브라우저: GPL-3.0, Chrome·Edge·Firefox.",
          "로컬 선택지: Ollama 또는 LM Studio 같은 OpenAI 호환 서버.",
          "가격: 무료 요금제와 Pro·Ultra 구독."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 사용해 보지 않았습니다. 이 리뷰는 웹사이트, 문서, 개인정보처리방침, 저장소를 바탕으로 합니다."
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
      "setup": {
        "id": "setup",
        "title": "Read Frog 설정 방법",
        "content": [
          "**단계는 [설치 안내](https://www.readfrog.app/en/docs/installation)를 따릅니다.**"
        ],
        "numberedItems": [
          "Chrome 웹 스토어, Edge Add-ons 또는 Firefox Add-ons에서 설치합니다.",
          "도구 모음에 고정하고 팝업에서 대상 언어를 고릅니다.",
          "Options의 API Providers에서 제공자를 추가합니다.",
          "로컬로 쓰려면 Ollama 또는 LM Studio 같은 OpenAI 호환 서버를 고르고 Test connection을 누릅니다.",
          "페이지 번역 등 기능에 제공자를 지정합니다.",
          "페이지를 열고 Alt + E 또는 Translate를 누릅니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Read Frog 하드웨어 요구 사항",
        "content": [
          "**Read Frog은 브라우저에서 동작하며 로컬 모델에는 별도 메모리가 필요합니다.**"
        ],
        "items": [
          "**브라우저:** Chrome 등 Chromium 계열, Edge, Firefox.",
          "**로컬 모델:** LM Studio 안내는 하드웨어에 맞는 모델을 고르라 하며, 번역에는 작고 빠른 모델이 대체로 낫다고 합니다.",
          "**클라우드 방식:** Built-in AI와 기계 번역은 로컬 모델이 필요 없습니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "content": [
          "**두 가지 로컬 방법이 문서화되어 있습니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Ollama",
            "내용": "`OLLAMA_ORIGINS`를 설정하고 모델을 받습니다. 기본 주소 http://127.0.0.1:11434([안내](https://www.readfrog.app/en/docs/providers/ollama))."
          },
          {
            "항목": "LM Studio",
            "내용": "CORS를 켜고 로컬 서버를 시작합니다. 기본 Base URL은 http://localhost:1234/v1이며 API 토큰을 권장합니다([안내](https://www.readfrog.app/en/docs/providers/lm-studio))."
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**외국어 기사 읽기.** 문단 아래에 번역이 나오고 같은 단축키로 원문을 되돌립니다.",
          "**영상 보기.** YouTube, Netflix 같은 사이트의 이중 자막.",
          "**어휘 쌓기.** 단어를 저장해 카드로 복습합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**설치만으로 로컬이라 생각하기.** 먼저 제공자를 바꾸십시오.",
          "**Windows에서 Ollama 403.** 안내는 관리자 PowerShell을 원인으로 듭니다. 일반 창에서 ollama serve를 다시 시작하세요.",
          "**LM Studio에 연결 안 됨.** CORS, 포트, /v1로 끝나는 Base URL을 확인하세요.",
          "**LM Studio의 생각 모드.** 구조화 출력을 방해할 수 있으며 안내에 끄는 방법이 있습니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**2026년 12월 31일 개정된 개인정보처리방침에 따르면 제품 분석은 Chrome과 Edge에서 기본 켜짐, Firefox에서 기본 꺼짐입니다.** 이벤트에는 사이트 호스트 이름과 임의의 설치 ID가 포함되며, 유료 플랜은 설정의 클라우드 동기화도 기본으로 켜집니다.",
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
        "note": "가격과 기능은 플랜에 따라 다르므로 각 프로젝트를 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Read Frog은 설치하면 바로 로컬 번역인가요?",
            "a": "아직 아닙니다. 문서에 따르면 새 설치는 로그인이 필요한 클라우드 Built-in AI 또는 Google·Microsoft 번역을 씁니다. Ollama나 LM Studio를 추가하면 번역 요청이 내 컴퓨터에 머뭅니다."
          },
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
          "[Release 1.72.3](https://github.com/mengxi-ream/read-frog/releases/tag/v1.72.3)"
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
