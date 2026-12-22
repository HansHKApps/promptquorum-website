// Brave Leo Review: browser AI assistant with an optional local model
// Slug: brave-leo-review
// Facts read 2026-12-22 from brave.com/leo, the Brave BYOM blog post, the Brave browser privacy policy and the brave-browser GitHub releases. Not hands-on tested, no network capture.
// Stale-project warning is OFF (Brave 1.101.68 released 2026-12-22).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/brave-leo-review-hero-en.webp",
    "title": "Brave Leo Review: Browser AI Assistant with Local Models",
    "seoTitle": "Brave Leo Review: Local AI via Ollama in the Browser",
    "intro": "Brave Leo is the AI assistant built into the Brave browser. It summarizes pages, translates and answers questions, and on desktop it can connect to a local model you run yourself, for example with Ollama. This review covers how to get it, the local setup, what goes to Brave and what to compare.",
    "metaDescription": "Brave Leo is the AI assistant in the Brave browser. Free tier, paid Premium, local models via Ollama on desktop, data handling and alternatives.",
    "twitterDescription": "Brave Leo review: a browser AI assistant with a local-model option. Sources checked, not hands-on tested.",
    "audience": "People who use or want to try the Brave browser and want a built-in AI assistant, optionally with a model on their own computer.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "brave leo review",
    "targetKeywords": [
      "brave leo review",
      "brave leo ollama",
      "brave leo local model",
      "brave bring your own model",
      "browser ai assistant"
    ],
    "current_models_mentioned": [
      "llama3"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Brave Leo is the AI assistant inside the Brave browser, free to use, with an option to connect your own local model on desktop.** Leo’s built-in models are served by Brave, so use the local route if page content must stay on your computer. This review is based on Brave’s own pages, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Can Brave Leo use a local model?",
        "answer": "Yes, on desktop. Bring Your Own Model lets you add a model served by Ollama or another compatible server, so requests go from your device to your own endpoint instead of to Brave.",
        "bullets": [
          "Leo is free to use; Leo Premium is a paid plan with more models and higher usage limits.",
          "Brave Browser runs on Windows, macOS, Linux, Android and iOS; Bring Your Own Model is documented for desktop.",
          "Brave says it does not retain prompts and does not use conversations for model training."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Brave Leo",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is"
      },
      {
        "label": "Local Model Setup",
        "anchor": "local-setup"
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
            "text": "Brave Leo is a built-in AI assistant in the Brave browser that can also talk to models you run yourself."
          },
          {
            "type": "plain-terms",
            "text": "You open the Leo panel, ask about the page you are on or about anything else, and pick a model: one of Brave’s or your own."
          }
        ],
        "items": [
          "Summarizes webpages, translates and analyzes text, and reads PDFs, Google Docs and Google Sheets.",
          "Uses Brave Search to add current information to its answers.",
          "Bring Your Own Model works with local servers such as Ollama and with remote APIs.",
          "Chat history is stored locally on your device and can be turned off.",
          "The current stable Brave release is 1.101.68, published on 22 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Brave Leo",
        "content": [
          "**Download Brave Browser, open the Leo panel, then add a local model under `Settings > Leo > Bring your own model`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[brave.com/leo](https://brave.com/leo/)"
          },
          {
            "Item": "Download (desktop)",
            "Link": "[Brave for Windows, macOS and Linux](https://brave.com/download/)"
          },
          {
            "Item": "App Store",
            "Link": "[Brave on the App Store](https://apps.apple.com/us/app/brave-private-web-browser-vpn/id1052879175)"
          },
          {
            "Item": "Google Play",
            "Link": "[Brave on Google Play](https://play.google.com/store/apps/details?id=com.brave.browser&hl=en)"
          },
          {
            "Item": "Source code",
            "Link": "[brave-browser on GitHub](https://github.com/brave/brave-browser)"
          },
          {
            "Item": "Local models",
            "Link": "[Bring Your Own Model announcement](https://brave.com/blog/byom-nightly/)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Brave browser privacy policy](https://brave.com/privacy/browser/)"
          }
        ],
        "note": "Bring Your Own Model needs Brave 1.69 or newer on desktop. Brave’s launch post suggests Llama 3 for laptops with at least 8 GB of RAM; a general hardware minimum for Leo itself was not found."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Brave Leo"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Brave Leo": "Brave 1.101.68"
          },
          {
            "Attribute": "Last updated",
            "Brave Leo": "22 December 2026"
          },
          {
            "Attribute": "Licence",
            "Brave Leo": "MPL-2.0 (browser source code)"
          },
          {
            "Attribute": "Platform",
            "Brave Leo": "Windows, macOS, Linux, Android, iOS"
          },
          {
            "Attribute": "Local models",
            "Brave Leo": "Ollama and other model servers via Bring Your Own Model (desktop)"
          },
          {
            "Attribute": "Price",
            "Brave Leo": "Leo free; Leo Premium paid (price not listed on the Leo page)"
          },
          {
            "Attribute": "Company",
            "Brave Leo": "Brave, USA"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Brave Leo Does",
        "content": [
          "**Leo answers questions about the page you are viewing and about anything else, inside the browser.** It can summarize webpages, generate content, translate and analyze text, and it can read PDFs, Google Docs and Google Sheets.",
          "Leo uses Brave Search for current information. It also offers temporary chats, chat history stored locally and tab organization.",
          "Free and Premium users get models from Mixtral, Anthropic (Claude) and Meta (Llama); Premium adds more models and higher usage limits. The Leo page says to open Leo to see which versions are currently available."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Local Model Setup with Ollama",
        "content": [
          "**Run a model in Ollama, then add it to Leo as a custom model.** Install Ollama, pull a model with a command such as `ollama pull llama3`, keep Ollama running and fill in the form below."
        ],
        "columns": [
          "Field",
          "Value"
        ],
        "rows": [
          {
            "Field": "Where",
            "Value": "`Settings > Leo > Bring your own model > Add new model`"
          },
          {
            "Field": "Label",
            "Value": "The name shown in Leo’s model menu"
          },
          {
            "Field": "Model request name",
            "Value": "The name your server uses, such as `llama3`"
          },
          {
            "Field": "Server endpoint",
            "Value": "`http://localhost:11434/v1/chat/completions`"
          },
          {
            "Field": "API key",
            "Value": "Optional; not needed for Ollama"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**With a local model, prompts go to your own server; with Leo’s built-in models they go to Brave.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "Brave’s launch post says requests with Bring Your Own Model go from your device straight to the model endpoint, and that with a local model conversations and webpages never leave the device.",
          "For built-in models, the privacy policy says Leo receives your prompt and conversation context, the page content when you ask about a page, and the titles and URLs of open non-private tabs for tab management.",
          "Brave says it does not store or retain prompts, responses or personal data on its servers, does not use conversations for model training and does not collect identifiers such as your IP address.",
          "Conversation history is stored locally and can be disabled or deleted at `brave://settings/leo-ai`; if Sync is on, history can be synced.",
          "The pages read document Bring Your Own Model for desktop and do not say whether Android or iOS support it."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Brave Leo vs. Alternatives",
        "content": [
          "These also put an AI assistant in the browser."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Brave Leo",
            "Pick it when": "You want a built-in assistant in a mainstream Chromium browser",
            "Price": "Free tier, paid Premium"
          },
          {
            "Tool": "[BrowserOS](/power-local-llm/browseros-review)",
            "Pick it when": "You want an open-source AI browser built around Ollama or LM Studio",
            "Price": "Free"
          },
          {
            "Tool": "[Nanobrowser](/power-local-llm/nanobrowser-review)",
            "Pick it when": "You want a free browser agent extension for Chrome and Edge",
            "Price": "Free"
          },
          {
            "Tool": "[NativeMind](/power-local-llm/nativemind-review)",
            "Pick it when": "You want an extension that chats about pages with Ollama models",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Brave Leo free?",
            "a": "Leo is free to use. Leo Premium is a paid plan with more models and higher usage limits."
          },
          {
            "q": "Does Leo need an account?",
            "a": "No account or login is required; Premium subscribers create an account only to verify premium access, according to Brave."
          },
          {
            "q": "Which models does Leo offer?",
            "a": "Brave lists models from Mixtral, Anthropic (Claude) and Meta (Llama) and says the current versions are shown inside Leo."
          },
          {
            "q": "Can Leo read a PDF?",
            "a": "Yes, Brave says Leo can analyze PDFs, Google Docs and Google Sheets."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Brave Leo suits people who already use Brave and want an assistant in the browser, with a documented way to point it at a local model on desktop.",
          "The reservations: the built-in models are served by Brave, local models are documented for desktop only, the Premium price is not listed on the Leo page and PromptQuorum did not test the feature hands-on."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Brave Leo](https://brave.com/leo/) — features, models, plans.",
          "[Bring Your Own Model](https://brave.com/blog/byom-nightly/) — local model setup and data flow.",
          "[Browser privacy policy](https://brave.com/privacy/browser/) — Leo data handling and company location.",
          "[brave-browser releases](https://github.com/brave/brave-browser/releases) — version 1.101.68.",
          "[brave-browser repository](https://github.com/brave/brave-browser) — licence."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Ollama Review](/power-local-llm/ollama-review) — the runtime used in the local setup.",
          "[BrowserOS Review](/power-local-llm/browseros-review) — an open-source AI browser.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/brave-leo-review-hero-de.webp",
    "title": "Brave Leo Test: Browser-KI mit lokalen Modellen",
    "seoTitle": "Brave Leo Test: Browser-KI lokal mit Ollama nutzen",
    "intro": "Brave Leo ist der KI-Assistent im Brave-Browser. Er fasst Seiten zusammen, übersetzt und beantwortet Fragen; auf dem Desktop lässt er sich mit einem lokalen Modell verbinden, das Sie selbst betreiben, etwa mit Ollama. Dieser Test zeigt Bezug, lokale Einrichtung, Datenfluss und Alternativen.",
    "metaDescription": "Brave Leo ist der KI-Assistent im Brave-Browser. Kostenlos, optional Premium, lokale Modelle mit Ollama auf dem Desktop, Datenverkehr und Alternativen.",
    "twitterDescription": "Brave Leo im Test: Browser-KI mit Option auf ein lokales Modell. Quellen geprüft, nicht selbst getestet.",
    "audience": "Menschen, die den Brave-Browser nutzen oder ausprobieren wollen und einen eingebauten KI-Assistenten suchen, optional mit einem Modell auf dem eigenen Rechner.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "brave leo review",
    "targetKeywords": [
      "brave leo test",
      "brave leo ollama",
      "brave leo lokales modell",
      "brave bring your own model",
      "browser ki assistent"
    ],
    "current_models_mentioned": [
      "llama3"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Brave Leo ist der KI-Assistent im Brave-Browser, kostenlos nutzbar, mit der Möglichkeit, auf dem Desktop ein eigenes lokales Modell anzubinden.** Die eingebauten Modelle von Leo laufen bei Brave; nutzen Sie den lokalen Weg, wenn Seiteninhalte auf Ihrem Rechner bleiben müssen. Dieser Test stützt sich auf Braves eigene Seiten, nicht auf eigene Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Brave Leo ein lokales Modell nutzen?",
        "answer": "Ja, auf dem Desktop. Mit Bring Your Own Model binden Sie ein Modell ein, das Ollama oder ein anderer kompatibler Server bereitstellt; Anfragen gehen dann von Ihrem Gerät an Ihren eigenen Endpunkt statt an Brave.",
        "bullets": [
          "Leo ist kostenlos; Leo Premium ist ein kostenpflichtiger Tarif mit mehr Modellen und höheren Nutzungsgrenzen.",
          "Brave läuft unter Windows, macOS, Linux, Android und iOS; Bring Your Own Model ist für den Desktop dokumentiert.",
          "Laut Brave werden Eingaben nicht gespeichert und Gespräche nicht zum Modelltraining verwendet."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Brave Leo holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is"
      },
      {
        "label": "Lokales Modell einrichten",
        "anchor": "local-setup"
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
            "text": "Brave Leo ist ein eingebauter KI-Assistent im Brave-Browser, der auch mit Modellen sprechen kann, die Sie selbst betreiben."
          },
          {
            "type": "plain-terms",
            "text": "Sie öffnen das Leo-Fenster, fragen zur aktuellen Seite oder zu etwas ganz anderem und wählen ein Modell: eines von Brave oder Ihr eigenes."
          }
        ],
        "items": [
          "Fasst Webseiten zusammen, übersetzt und analysiert Text und liest PDFs, Google Docs und Google Sheets.",
          "Nutzt Brave Search, um aktuelle Informationen in die Antworten einzubringen.",
          "Bring Your Own Model funktioniert mit lokalen Servern wie Ollama und mit Remote-APIs.",
          "Der Chatverlauf liegt lokal auf Ihrem Gerät und lässt sich abschalten.",
          "Die aktuelle stabile Brave-Version ist 1.101.68, veröffentlicht am 22. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Brave Leo herunterladen",
        "content": [
          "**Laden Sie den Brave-Browser herunter, öffnen Sie das Leo-Fenster und fügen Sie unter `Settings > Leo > Bring your own model` ein lokales Modell hinzu.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[brave.com/leo](https://brave.com/de/leo/)"
          },
          {
            "Angebot": "Download (Desktop)",
            "Link": "[Brave für Windows, macOS und Linux](https://brave.com/de/download/)"
          },
          {
            "Angebot": "App Store",
            "Link": "[Brave im App Store](https://apps.apple.com/de/app/brave-private-web-browser-vpn/id1052879175)"
          },
          {
            "Angebot": "Google Play",
            "Link": "[Brave bei Google Play](https://play.google.com/store/apps/details?id=com.brave.browser&hl=de)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[brave-browser auf GitHub](https://github.com/brave/brave-browser)"
          },
          {
            "Angebot": "Lokale Modelle",
            "Link": "[Ankündigung zu Bring Your Own Model](https://brave.com/blog/byom-nightly/)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung des Brave-Browsers](https://brave.com/privacy/browser/)"
          }
        ],
        "note": "Bring Your Own Model setzt auf dem Desktop Brave 1.69 oder neuer voraus. Braves Ankündigung empfiehlt Llama 3 für Laptops mit mindestens 8 GB RAM; eine allgemeine Hardware-Mindestanforderung für Leo selbst war nicht zu finden."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Brave Leo"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Brave Leo": "Brave 1.101.68"
          },
          {
            "Merkmal": "Letztes Update",
            "Brave Leo": "22. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Brave Leo": "MPL-2.0 (Quellcode des Browsers)"
          },
          {
            "Merkmal": "Plattform",
            "Brave Leo": "Windows, macOS, Linux, Android, iOS"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Brave Leo": "Ollama und weitere Modellserver über Bring Your Own Model (Desktop)"
          },
          {
            "Merkmal": "Preis",
            "Brave Leo": "Leo kostenlos; Leo Premium kostenpflichtig (Preis auf der Leo-Seite nicht genannt)"
          },
          {
            "Merkmal": "Firma",
            "Brave Leo": "Brave, USA"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Brave Leo macht",
        "content": [
          "**Leo beantwortet im Browser Fragen zur gerade geöffneten Seite und zu allem anderen.** Es kann Webseiten zusammenfassen, Inhalte erzeugen, Text übersetzen und analysieren und liest PDFs, Google Docs und Google Sheets.",
          "Für aktuelle Informationen nutzt Leo Brave Search. Dazu kommen temporäre Chats, ein lokal gespeicherter Chatverlauf und die Organisation von Tabs.",
          "Kostenlose und Premium-Nutzer erhalten Modelle von Mixtral, Anthropic (Claude) und Meta (Llama); Premium bringt mehr Modelle und höhere Nutzungsgrenzen. Laut Leo-Seite zeigt Leo selbst, welche Versionen gerade verfügbar sind."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Lokales Modell mit Ollama einrichten",
        "content": [
          "**Betreiben Sie ein Modell in Ollama und fügen Sie es Leo als eigenes Modell hinzu.** Installieren Sie Ollama, laden Sie ein Modell mit einem Befehl wie `ollama pull llama3`, lassen Sie Ollama laufen und füllen Sie das Formular aus."
        ],
        "columns": [
          "Feld",
          "Wert"
        ],
        "rows": [
          {
            "Feld": "Wo",
            "Wert": "`Settings > Leo > Bring your own model > Add new model`"
          },
          {
            "Feld": "Bezeichnung",
            "Wert": "Der Name im Modellmenü von Leo"
          },
          {
            "Feld": "Modellname der Anfrage",
            "Wert": "Der Name, den Ihr Server verwendet, etwa `llama3`"
          },
          {
            "Feld": "Server-Endpunkt",
            "Wert": "`http://localhost:11434/v1/chat/completions`"
          },
          {
            "Feld": "API-Schlüssel",
            "Wert": "Optional; für Ollama nicht nötig"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Mit einem lokalen Modell gehen Eingaben an Ihren eigenen Server, mit den eingebauten Modellen von Leo an Brave.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Laut Braves Ankündigung gehen Anfragen mit Bring Your Own Model direkt vom Gerät zum Modell-Endpunkt, und mit einem lokalen Modell verlassen Gespräche und Webseiten das Gerät nicht.",
          "Für die eingebauten Modelle nennt die Datenschutzerklärung: Leo erhält Ihre Eingabe samt Gesprächskontext, bei Fragen zu einer Seite deren Inhalt und für die Tab-Verwaltung Titel und URLs offener, nicht privater Tabs.",
          "Brave gibt an, Eingaben, Antworten oder personenbezogene Daten nicht auf seinen Servern zu speichern, Gespräche nicht für das Modelltraining zu nutzen und keine mit Ihnen verknüpfbaren Kennungen wie die IP-Adresse zu erfassen.",
          "Der Gesprächsverlauf liegt lokal und lässt sich unter `brave://settings/leo-ai` deaktivieren oder löschen; mit aktivierter Sync kann er synchronisiert werden.",
          "Die gelesenen Seiten dokumentieren Bring Your Own Model für den Desktop und sagen nicht, ob Android oder iOS es unterstützen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Brave Leo im Vergleich mit Alternativen",
        "content": [
          "Auch diese Werkzeuge bringen einen KI-Assistenten in den Browser."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Brave Leo",
            "Sinnvoll, wenn": "Sie einen eingebauten Assistenten in einem gängigen Chromium-Browser wollen",
            "Preis": "Gratis-Stufe, Premium kostenpflichtig"
          },
          {
            "Werkzeug": "[BrowserOS](/de/power-local-llm/browseros-review)",
            "Sinnvoll, wenn": "Sie einen quelloffenen KI-Browser rund um Ollama oder LM Studio wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Nanobrowser](/de/power-local-llm/nanobrowser-review)",
            "Sinnvoll, wenn": "Sie eine kostenlose Browser-Agent-Erweiterung für Chrome und Edge wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[NativeMind](/de/power-local-llm/nativemind-review)",
            "Sinnvoll, wenn": "Sie eine Erweiterung wollen, die mit Ollama-Modellen über Seiten chattet",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Brave Leo kostenlos?",
            "a": "Leo ist kostenlos nutzbar. Leo Premium ist ein kostenpflichtiger Tarif mit mehr Modellen und höheren Nutzungsgrenzen."
          },
          {
            "q": "Braucht Leo ein Konto?",
            "a": "Nach Angaben von Brave sind weder Konto noch Login nötig; Premium-Abonnenten legen ein Konto nur an, um den Premium-Zugang zu bestätigen."
          },
          {
            "q": "Welche Modelle bietet Leo?",
            "a": "Brave nennt Modelle von Mixtral, Anthropic (Claude) und Meta (Llama) und sagt, die aktuellen Versionen zeige Leo selbst an."
          },
          {
            "q": "Kann Leo PDFs lesen?",
            "a": "Ja, laut Brave kann Leo PDFs, Google Docs und Google Sheets analysieren."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Brave Leo passt zu Menschen, die ohnehin Brave nutzen und einen Assistenten im Browser möchten, mit einem dokumentierten Weg zu einem lokalen Modell auf dem Desktop.",
          "Die Vorbehalte: Die eingebauten Modelle laufen bei Brave, lokale Modelle sind nur für den Desktop dokumentiert, der Premium-Preis steht nicht auf der Leo-Seite und PromptQuorum hat die Funktion nicht selbst getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Brave Leo](https://brave.com/de/leo/) — Funktionen, Modelle, Tarife.",
          "[Bring Your Own Model](https://brave.com/blog/byom-nightly/) — Einrichtung lokaler Modelle und Datenfluss.",
          "[Datenschutzerklärung des Browsers](https://brave.com/privacy/browser/) — Datenverarbeitung von Leo und Firmensitz.",
          "[brave-browser Releases](https://github.com/brave/brave-browser/releases) — Version 1.101.68.",
          "[brave-browser Repository](https://github.com/brave/brave-browser) — Lizenz."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Ollama Test](/de/power-local-llm/ollama-review) — die Laufzeit der lokalen Einrichtung.",
          "[BrowserOS Test](/de/power-local-llm/browseros-review) — ein quelloffener KI-Browser.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/brave-leo-review-hero-es.webp",
    "title": "Reseña de Brave Leo: IA del navegador con modelos locales",
    "seoTitle": "Reseña de Brave Leo: IA local con Ollama en el navegador",
    "intro": "Brave Leo es el asistente de IA integrado en el navegador Brave. Resume páginas, traduce y responde preguntas, y en el escritorio puede conectarse a un modelo local que ejecutas tú mismo, por ejemplo con Ollama. Esta reseña cubre cómo obtenerlo, la configuración local, qué se envía a Brave y con qué compararlo.",
    "metaDescription": "Brave Leo es el asistente de IA del navegador Brave. Gratis, con Premium de pago, modelos locales con Ollama en escritorio, datos y alternativas.",
    "twitterDescription": "Reseña de Brave Leo: asistente de IA del navegador con opción de modelo local. Fuentes revisadas, sin pruebas propias.",
    "audience": "Personas que usan o quieren probar el navegador Brave y buscan un asistente de IA integrado, opcionalmente con un modelo en su propio equipo.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "brave leo review",
    "targetKeywords": [
      "reseña brave leo",
      "brave leo ollama",
      "brave leo modelo local",
      "brave bring your own model",
      "asistente ia navegador"
    ],
    "current_models_mentioned": [
      "llama3"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Brave Leo es el asistente de IA dentro del navegador Brave, gratuito, con la opción de conectar tu propio modelo local en el escritorio.** Los modelos integrados de Leo los sirve Brave, así que usa la vía local si el contenido de las páginas debe quedarse en tu equipo. Esta reseña se basa en las páginas de Brave, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Brave Leo usar un modelo local?",
        "answer": "Sí, en el escritorio. Con Bring Your Own Model añades un modelo servido por Ollama u otro servidor compatible, de modo que las solicitudes van de tu dispositivo a tu propio endpoint y no a Brave.",
        "bullets": [
          "Leo es gratuito; Leo Premium es un plan de pago con más modelos y límites de uso más altos.",
          "Brave funciona en Windows, macOS, Linux, Android e iOS; Bring Your Own Model está documentado para escritorio.",
          "Según Brave, no conserva las consultas ni usa las conversaciones para entrenar modelos."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener Brave Leo",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is"
      },
      {
        "label": "Modelo local",
        "anchor": "local-setup"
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
            "text": "Brave Leo es un asistente de IA integrado en el navegador Brave que también puede hablar con modelos que ejecutas tú."
          },
          {
            "type": "plain-terms",
            "text": "Abres el panel de Leo, preguntas sobre la página actual o sobre cualquier otra cosa y eliges un modelo: uno de Brave o el tuyo."
          }
        ],
        "items": [
          "Resume páginas web, traduce y analiza texto, y lee PDF, Google Docs y Google Sheets.",
          "Usa Brave Search para añadir información actual a las respuestas.",
          "Bring Your Own Model funciona con servidores locales como Ollama y con API remotas.",
          "El historial de chat se guarda en tu dispositivo y se puede desactivar.",
          "La versión estable actual de Brave es la 1.101.68, publicada el 22 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Brave Leo",
        "content": [
          "**Descarga el navegador Brave, abre el panel de Leo y añade un modelo local en `Settings > Leo > Bring your own model`.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[brave.com/leo](https://brave.com/es/leo/)"
          },
          {
            "Elemento": "Descarga (escritorio)",
            "Enlace": "[Brave para Windows, macOS y Linux](https://brave.com/es/download/)"
          },
          {
            "Elemento": "App Store",
            "Enlace": "[Brave en la App Store](https://apps.apple.com/es/app/brave-private-web-browser-vpn/id1052879175)"
          },
          {
            "Elemento": "Google Play",
            "Enlace": "[Brave en Google Play](https://play.google.com/store/apps/details?id=com.brave.browser&hl=es)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[brave-browser en GitHub](https://github.com/brave/brave-browser)"
          },
          {
            "Elemento": "Modelos locales",
            "Enlace": "[Anuncio de Bring Your Own Model](https://brave.com/blog/byom-nightly/)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad del navegador Brave](https://brave.com/privacy/browser/)"
          }
        ],
        "note": "Bring Your Own Model requiere Brave 1.69 o posterior en el escritorio. El anuncio de Brave sugiere Llama 3 para portátiles con al menos 8 GB de RAM; no encontramos un requisito mínimo general de hardware para Leo."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Brave Leo"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Brave Leo": "Brave 1.101.68"
          },
          {
            "Atributo": "Última actualización",
            "Brave Leo": "22 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Brave Leo": "MPL-2.0 (código fuente del navegador)"
          },
          {
            "Atributo": "Plataforma",
            "Brave Leo": "Windows, macOS, Linux, Android, iOS"
          },
          {
            "Atributo": "Modelos locales",
            "Brave Leo": "Ollama y otros servidores de modelos mediante Bring Your Own Model (escritorio)"
          },
          {
            "Atributo": "Precio",
            "Brave Leo": "Leo gratis; Leo Premium de pago (precio no indicado en la página de Leo)"
          },
          {
            "Atributo": "Empresa",
            "Brave Leo": "Brave, EE. UU."
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Brave Leo",
        "content": [
          "**Leo responde en el navegador preguntas sobre la página que ves y sobre cualquier otra cosa.** Puede resumir páginas web, generar contenido, traducir y analizar texto, y lee PDF, Google Docs y Google Sheets.",
          "Leo usa Brave Search para obtener información actual. También ofrece chats temporales, historial guardado en local y organización de pestañas.",
          "Los usuarios gratuitos y Premium reciben modelos de Mixtral, Anthropic (Claude) y Meta (Llama); Premium añade más modelos y límites más altos. La página de Leo indica que dentro de Leo se ven las versiones disponibles."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configurar un modelo local con Ollama",
        "content": [
          "**Ejecuta un modelo en Ollama y añádelo a Leo como modelo personalizado.** Instala Ollama, descarga un modelo con un comando como `ollama pull llama3`, deja Ollama en marcha y rellena el formulario."
        ],
        "columns": [
          "Campo",
          "Valor"
        ],
        "rows": [
          {
            "Campo": "Dónde",
            "Valor": "`Settings > Leo > Bring your own model > Add new model`"
          },
          {
            "Campo": "Etiqueta",
            "Valor": "El nombre que aparece en el menú de modelos de Leo"
          },
          {
            "Campo": "Nombre del modelo",
            "Valor": "El nombre que usa tu servidor, por ejemplo `llama3`"
          },
          {
            "Campo": "Endpoint del servidor",
            "Valor": "`http://localhost:11434/v1/chat/completions`"
          },
          {
            "Campo": "Clave de API",
            "Valor": "Opcional; no hace falta para Ollama"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Con un modelo local, las consultas van a tu propio servidor; con los modelos integrados de Leo, van a Brave.** PromptQuorum no inspeccionó el tráfico."
        ],
        "items": [
          "El anuncio de Brave dice que con Bring Your Own Model las solicitudes van del dispositivo directamente al endpoint del modelo y que, con un modelo local, las conversaciones y las páginas no salen del dispositivo.",
          "Para los modelos integrados, la política de privacidad indica que Leo recibe tu consulta y el contexto de la conversación, el contenido de la página cuando preguntas por ella y los títulos y URL de las pestañas abiertas no privadas para gestionarlas.",
          "Brave afirma que no almacena ni conserva consultas, respuestas ni datos personales en sus servidores, que no usa las conversaciones para entrenar modelos y que no recopila identificadores vinculables a ti, como la dirección IP.",
          "El historial de conversaciones se guarda en local y se puede desactivar o borrar en `brave://settings/leo-ai`; con Sync activado, el historial puede sincronizarse.",
          "Las páginas leídas documentan Bring Your Own Model para escritorio y no dicen si Android o iOS lo admiten."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Brave Leo frente a las alternativas",
        "content": [
          "Estas herramientas también llevan un asistente de IA al navegador."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Brave Leo",
            "Elígela si": "Quieres un asistente integrado en un navegador Chromium habitual",
            "Precio": "Nivel gratis, Premium de pago"
          },
          {
            "Herramienta": "[BrowserOS](/es/power-local-llm/browseros-review)",
            "Elígela si": "Quieres un navegador de IA de código abierto pensado para Ollama o LM Studio",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Nanobrowser](/es/power-local-llm/nanobrowser-review)",
            "Elígela si": "Quieres una extensión de agente de navegador gratuita para Chrome y Edge",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[NativeMind](/es/power-local-llm/nativemind-review)",
            "Elígela si": "Quieres una extensión que charle sobre páginas con modelos de Ollama",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Brave Leo?",
            "a": "Leo se puede usar gratis. Leo Premium es un plan de pago con más modelos y límites de uso más altos."
          },
          {
            "q": "¿Leo necesita una cuenta?",
            "a": "Según Brave, no hace falta cuenta ni inicio de sesión; los suscriptores Premium crean una cuenta solo para verificar el acceso premium."
          },
          {
            "q": "¿Qué modelos ofrece Leo?",
            "a": "Brave menciona modelos de Mixtral, Anthropic (Claude) y Meta (Llama) y dice que las versiones actuales se muestran dentro de Leo."
          },
          {
            "q": "¿Puede Leo leer un PDF?",
            "a": "Sí, Brave dice que Leo puede analizar PDF, Google Docs y Google Sheets."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Brave Leo encaja con quien ya usa Brave y quiere un asistente en el navegador, con una vía documentada para apuntarlo a un modelo local en el escritorio.",
          "Las reservas: los modelos integrados los sirve Brave, los modelos locales solo están documentados para escritorio, el precio de Premium no figura en la página de Leo y PromptQuorum no probó la función en la práctica."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Brave Leo](https://brave.com/es/leo/) — funciones, modelos, planes.",
          "[Bring Your Own Model](https://brave.com/blog/byom-nightly/) — modelo local y flujo de datos.",
          "[Política de privacidad del navegador](https://brave.com/privacy/browser/) — tratamiento de datos de Leo y ubicación de la empresa.",
          "[Versiones de brave-browser](https://github.com/brave/brave-browser/releases) — versión 1.101.68.",
          "[Repositorio brave-browser](https://github.com/brave/brave-browser) — licencia."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — el entorno de ejecución de la configuración local.",
          "[Reseña de BrowserOS](/es/power-local-llm/browseros-review) — un navegador de IA de código abierto.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/brave-leo-review-hero-fr.webp",
    "title": "Test de Brave Leo : l’IA du navigateur avec modèles locaux",
    "seoTitle": "Brave Leo : IA locale avec Ollama dans le navigateur",
    "intro": "Brave Leo est l’assistant d’IA intégré au navigateur Brave. Il résume des pages, traduit et répond aux questions ; sur ordinateur, il peut se connecter à un modèle local que vous exécutez vous-même, par exemple avec Ollama. Ce test couvre l’obtention, la configuration locale, ce qui part chez Brave et les alternatives.",
    "metaDescription": "Brave Leo est l’assistant d’IA du navigateur Brave. Gratuit, Premium payant, modèles locaux avec Ollama sur ordinateur, données et alternatives.",
    "twitterDescription": "Brave Leo en test : assistant d’IA du navigateur avec option de modèle local. Sources vérifiées, pas de test pratique.",
    "audience": "Personnes qui utilisent ou veulent essayer le navigateur Brave et cherchent un assistant d’IA intégré, si besoin avec un modèle sur leur propre ordinateur.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "brave leo review",
    "targetKeywords": [
      "test brave leo",
      "brave leo ollama",
      "brave leo modèle local",
      "brave bring your own model",
      "assistant ia navigateur"
    ],
    "current_models_mentioned": [
      "llama3"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Brave Leo est l’assistant d’IA du navigateur Brave, gratuit, avec la possibilité de connecter votre propre modèle local sur ordinateur.** Les modèles intégrés de Leo sont servis par Brave ; choisissez la voie locale si le contenu des pages doit rester sur votre machine. Ce test s’appuie sur les pages de Brave, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "Brave Leo peut-il utiliser un modèle local ?",
        "answer": "Oui, sur ordinateur. Avec Bring Your Own Model, vous ajoutez un modèle servi par Ollama ou un autre serveur compatible : les requêtes vont de votre appareil vers votre propre point d’accès, pas vers Brave.",
        "bullets": [
          "Leo est gratuit ; Leo Premium est un forfait payant avec plus de modèles et des limites d’usage plus élevées.",
          "Brave fonctionne sous Windows, macOS, Linux, Android et iOS ; Bring Your Own Model est documenté pour l’ordinateur.",
          "Selon Brave, les requêtes ne sont pas conservées et les conversations ne servent pas à entraîner des modèles."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Brave Leo",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is"
      },
      {
        "label": "Modèle local",
        "anchor": "local-setup"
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
        "label": "Lectures associées",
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
            "text": "Brave Leo est un assistant d’IA intégré au navigateur Brave, qui peut aussi dialoguer avec des modèles que vous exécutez vous-même."
          },
          {
            "type": "plain-terms",
            "text": "Vous ouvrez le panneau Leo, posez une question sur la page ou sur autre chose, puis choisissez un modèle : un modèle de Brave ou le vôtre."
          }
        ],
        "items": [
          "Résume les pages web, traduit et analyse du texte, et lit les PDF, Google Docs et Google Sheets.",
          "S’appuie sur Brave Search pour ajouter des informations récentes aux réponses.",
          "Bring Your Own Model fonctionne avec des serveurs locaux comme Ollama et avec des API distantes.",
          "L’historique des conversations est stocké localement sur votre appareil et peut être désactivé.",
          "La version stable actuelle de Brave est la 1.101.68, publiée le 22 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Brave Leo",
        "content": [
          "**Téléchargez le navigateur Brave, ouvrez le panneau Leo, puis ajoutez un modèle local dans `Settings > Leo > Bring your own model`.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[brave.com/leo](https://brave.com/fr/leo/)"
          },
          {
            "Élément": "Téléchargement (bureau)",
            "Lien": "[Brave pour Windows, macOS et Linux](https://brave.com/fr/download/)"
          },
          {
            "Élément": "App Store",
            "Lien": "[Brave sur l’App Store](https://apps.apple.com/fr/app/brave-private-web-browser-vpn/id1052879175)"
          },
          {
            "Élément": "Google Play",
            "Lien": "[Brave sur Google Play](https://play.google.com/store/apps/details?id=com.brave.browser&hl=fr)"
          },
          {
            "Élément": "Code source",
            "Lien": "[brave-browser sur GitHub](https://github.com/brave/brave-browser)"
          },
          {
            "Élément": "Modèles locaux",
            "Lien": "[Annonce de Bring Your Own Model](https://brave.com/blog/byom-nightly/)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité du navigateur Brave](https://brave.com/privacy/browser/)"
          }
        ],
        "note": "Bring Your Own Model exige Brave 1.69 ou plus récent sur ordinateur. L’annonce de Brave suggère Llama 3 pour les portables avec au moins 8 Go de RAM ; nous n’avons pas trouvé de configuration matérielle minimale générale pour Leo."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Brave Leo"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Brave Leo": "Brave 1.101.68"
          },
          {
            "Critère": "Dernière mise à jour",
            "Brave Leo": "22 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Brave Leo": "MPL-2.0 (code source du navigateur)"
          },
          {
            "Critère": "Plateforme",
            "Brave Leo": "Windows, macOS, Linux, Android, iOS"
          },
          {
            "Critère": "Modèles locaux",
            "Brave Leo": "Ollama et d’autres serveurs de modèles via Bring Your Own Model (ordinateur)"
          },
          {
            "Critère": "Prix",
            "Brave Leo": "Leo gratuit ; Leo Premium payant (prix non indiqué sur la page Leo)"
          },
          {
            "Critère": "Société",
            "Brave Leo": "Brave, États-Unis"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Brave Leo",
        "content": [
          "**Leo répond dans le navigateur aux questions sur la page affichée et sur tout autre sujet.** Il peut résumer des pages web, générer du contenu, traduire et analyser du texte, et lit les PDF, Google Docs et Google Sheets.",
          "Leo utilise Brave Search pour les informations récentes. Il propose aussi des conversations temporaires, un historique stocké en local et l’organisation des onglets.",
          "Les utilisateurs gratuits et Premium accèdent à des modèles de Mixtral, Anthropic (Claude) et Meta (Llama) ; Premium ajoute des modèles et des limites plus élevées. La page Leo précise que les versions disponibles s’affichent dans Leo."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configurer un modèle local avec Ollama",
        "content": [
          "**Exécutez un modèle dans Ollama, puis ajoutez-le à Leo comme modèle personnalisé.** Installez Ollama, téléchargez un modèle avec une commande comme `ollama pull llama3`, laissez Ollama tourner et remplissez le formulaire."
        ],
        "columns": [
          "Champ",
          "Valeur"
        ],
        "rows": [
          {
            "Champ": "Où",
            "Valeur": "`Settings > Leo > Bring your own model > Add new model`"
          },
          {
            "Champ": "Libellé",
            "Valeur": "Le nom affiché dans le menu des modèles de Leo"
          },
          {
            "Champ": "Nom du modèle",
            "Valeur": "Le nom utilisé par votre serveur, par exemple `llama3`"
          },
          {
            "Champ": "Point d’accès du serveur",
            "Valeur": "`http://localhost:11434/v1/chat/completions`"
          },
          {
            "Champ": "Clé d’API",
            "Valeur": "Facultative ; inutile pour Ollama"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Avec un modèle local, les requêtes vont à votre propre serveur ; avec les modèles intégrés de Leo, elles vont à Brave.** PromptQuorum n’a pas inspecté le trafic."
        ],
        "items": [
          "L’annonce de Brave indique qu’avec Bring Your Own Model, les requêtes partent de l’appareil directement vers le point d’accès du modèle et qu’avec un modèle local, conversations et pages web ne quittent pas l’appareil.",
          "Pour les modèles intégrés, la politique de confidentialité indique que Leo reçoit votre requête et le contexte de la conversation, le contenu de la page quand vous l’interrogez, ainsi que les titres et URL des onglets ouverts non privés pour la gestion des onglets.",
          "Brave affirme ne pas stocker ni conserver requêtes, réponses ou données personnelles sur ses serveurs, ne pas utiliser les conversations pour entraîner des modèles et ne pas collecter d’identifiants liables à vous, comme l’adresse IP.",
          "L’historique des conversations est stocké en local et peut être désactivé ou supprimé dans `brave://settings/leo-ai` ; avec Sync activé, il peut être synchronisé.",
          "Les pages lues documentent Bring Your Own Model pour l’ordinateur et ne disent pas si Android ou iOS le prennent en charge."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Brave Leo face aux alternatives",
        "content": [
          "Ces outils placent eux aussi un assistant d’IA dans le navigateur."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Brave Leo",
            "À choisir si": "Vous voulez un assistant intégré à un navigateur Chromium courant",
            "Prix": "Offre gratuite, Premium payant"
          },
          {
            "Outil": "[BrowserOS](/fr/power-local-llm/browseros-review)",
            "À choisir si": "Vous voulez un navigateur d’IA open source conçu autour d’Ollama ou de LM Studio",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Nanobrowser](/fr/power-local-llm/nanobrowser-review)",
            "À choisir si": "Vous voulez une extension d’agent de navigateur gratuite pour Chrome et Edge",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[NativeMind](/fr/power-local-llm/nativemind-review)",
            "À choisir si": "Vous voulez une extension qui dialogue sur les pages avec des modèles Ollama",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Brave Leo est-il gratuit ?",
            "a": "Leo est utilisable gratuitement. Leo Premium est un forfait payant avec plus de modèles et des limites d’usage plus élevées."
          },
          {
            "q": "Leo exige-t-il un compte ?",
            "a": "Selon Brave, ni compte ni connexion ne sont nécessaires ; les abonnés Premium créent un compte uniquement pour vérifier l’accès Premium."
          },
          {
            "q": "Quels modèles Leo propose-t-il ?",
            "a": "Brave cite des modèles de Mixtral, Anthropic (Claude) et Meta (Llama) et précise que les versions actuelles s’affichent dans Leo."
          },
          {
            "q": "Leo peut-il lire un PDF ?",
            "a": "Oui, selon Brave, Leo peut analyser des PDF, Google Docs et Google Sheets."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Brave Leo convient à ceux qui utilisent déjà Brave et veulent un assistant dans le navigateur, avec une voie documentée vers un modèle local sur ordinateur.",
          "Les réserves : les modèles intégrés sont servis par Brave, les modèles locaux ne sont documentés que sur ordinateur, le prix de Premium n’est pas indiqué sur la page Leo et PromptQuorum n’a pas testé la fonction en pratique."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Brave Leo](https://brave.com/fr/leo/) — fonctions, modèles, forfaits.",
          "[Bring Your Own Model](https://brave.com/blog/byom-nightly/) — modèle local et flux de données.",
          "[Politique de confidentialité du navigateur](https://brave.com/privacy/browser/) — traitement des données de Leo et localisation de l’entreprise.",
          "[Versions de brave-browser](https://github.com/brave/brave-browser/releases) — version 1.101.68.",
          "[Dépôt brave-browser](https://github.com/brave/brave-browser) — licence."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — l’environnement d’exécution de la configuration locale.",
          "[Test de BrowserOS](/fr/power-local-llm/browseros-review) — un navigateur d’IA open source.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/brave-leo-review-hero-ja.webp",
    "title": "Brave Leoレビュー：ローカルモデルも使えるブラウザAI",
    "seoTitle": "Brave Leoレビュー：OllamaでローカルAIを使う方法",
    "intro": "Brave Leoは、Braveブラウザに組み込まれたAIアシスタントです。ページの要約、翻訳、質問への回答ができ、デスクトップ版ではOllamaなどで自分が動かすローカルモデルにも接続できます。このレビューでは入手方法、ローカル設定、Braveに送られる内容、代替候補を扱います。",
    "metaDescription": "Brave LeoはBraveブラウザのAIアシスタントです。無料枠と有料Premium、デスクトップでOllamaのローカルモデル、データの扱い、代替候補を解説します。",
    "twitterDescription": "Brave Leoレビュー：ローカルモデルも使えるブラウザAI。資料を確認した内容で、実機テストはしていません。",
    "audience": "Braveブラウザを使っている、または試したく、組み込みのAIアシスタントがほしい人向けです。必要なら自分のPC上のモデルも使えます。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "brave leo review",
    "targetKeywords": [
      "brave leo レビュー",
      "brave leo ollama",
      "brave leo ローカルモデル",
      "brave bring your own model",
      "ブラウザ ai アシスタント"
    ],
    "current_models_mentioned": [
      "llama3"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Brave LeoはBraveブラウザに組み込まれた無料のAIアシスタントで、デスクトップ版では自分のローカルモデルをつなげられます。** Leo標準のモデルはBrave側で提供されるため、ページの内容をPCから出したくない場合はローカル経路を選んでください。このレビューはBraveの公開ページに基づき、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Brave Leoはローカルモデルを使えますか？",
        "answer": "はい、デスクトップ版で使えます。Bring Your Own ModelでOllamaなど互換サーバーのモデルを追加すると、リクエストはBraveではなく自分のエンドポイントに送られます。",
        "bullets": [
          "Leoは無料で使え、Leo Premiumはモデルが増え利用上限も高い有料プランです。",
          "BraveはWindows、macOS、Linux、Android、iOSで動き、Bring Your Own Modelはデスクトップ向けに文書化されています。",
          "Braveによると、プロンプトは保持されず、会話はモデルの学習に使われません。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Brave Leoの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is"
      },
      {
        "label": "ローカルモデル設定",
        "anchor": "local-setup"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "代替候補",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Brave LeoはBraveブラウザ内蔵のAIアシスタントで、自分で動かすモデルとも会話できます。"
          },
          {
            "type": "plain-terms",
            "text": "Leoのパネルを開き、表示中のページや他の質問を入力して、Braveのモデルか自分のモデルを選びます。"
          }
        ],
        "items": [
          "Webページの要約、翻訳、テキスト分析に加え、PDF、Googleドキュメント、Googleスプレッドシートも読み取れます。",
          "Brave Searchを使い、最新の情報を回答に加えます。",
          "Bring Your Own Modelは、OllamaなどのローカルサーバーやリモートのAPIに対応します。",
          "チャット履歴は端末内に保存され、オフにできます。",
          "現在の安定版Braveは1.101.68で、2026年12月22日に公開されました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Brave Leoの入手方法",
        "content": [
          "**Braveブラウザをダウンロードし、Leoのパネルを開いて、`Settings > Leo > Bring your own model` でローカルモデルを追加します。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[brave.com/leo](https://brave.com/ja/leo/)"
          },
          {
            "項目": "ダウンロード（デスクトップ）",
            "リンク": "[Windows・macOS・Linux版Brave](https://brave.com/ja/download/)"
          },
          {
            "項目": "App Store",
            "リンク": "[App StoreのBrave](https://apps.apple.com/jp/app/brave-private-web-browser-vpn/id1052879175)"
          },
          {
            "項目": "Google Play",
            "リンク": "[Google PlayのBrave](https://play.google.com/store/apps/details?id=com.brave.browser&hl=ja)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのbrave-browser](https://github.com/brave/brave-browser)"
          },
          {
            "項目": "ローカルモデル",
            "リンク": "[Bring Your Own Modelの発表記事](https://brave.com/blog/byom-nightly/)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Braveブラウザのプライバシーポリシー](https://brave.com/privacy/browser/)"
          }
        ],
        "note": "Bring Your Own Modelにはデスクトップ版のBrave 1.69以降が必要です。Braveの発表記事は、RAM 8 GB以上のノートPC向けにLlama 3を挙げています。Leo自体の一般的な最低ハードウェア要件は見当たりませんでした。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Brave Leo"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Brave Leo": "Brave 1.101.68"
          },
          {
            "項目": "最終更新",
            "Brave Leo": "2026年12月22日"
          },
          {
            "項目": "ライセンス",
            "Brave Leo": "MPL-2.0（ブラウザのソースコード）"
          },
          {
            "項目": "対応環境",
            "Brave Leo": "Windows、macOS、Linux、Android、iOS"
          },
          {
            "項目": "ローカルモデル",
            "Brave Leo": "Ollamaなどのモデルサーバー（Bring Your Own Model、デスクトップ）"
          },
          {
            "項目": "料金",
            "Brave Leo": "Leoは無料、Leo Premiumは有料（価格はLeoのページに記載なし）"
          },
          {
            "項目": "運営会社",
            "Brave Leo": "Brave（米国）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Brave Leoができること",
        "content": [
          "**Leoは、表示中のページについても、それ以外についても、ブラウザ内で質問に答えます。** Webページの要約、文章の生成、翻訳、テキスト分析ができ、PDF、Googleドキュメント、Googleスプレッドシートも読めます。",
          "最新情報にはBrave Searchを使います。一時チャット、端末内に保存されるチャット履歴、タブの整理も備えています。",
          "無料版とPremiumのどちらでも、Mixtral、Anthropic（Claude）、Meta（Llama）のモデルを利用できます。Premiumはモデルが増え、利用上限も高くなります。提供中のバージョンはLeoを開くと確認できる、とLeoのページは説明しています。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ollamaでローカルモデルを設定する",
        "content": [
          "**Ollamaでモデルを動かし、Leoにカスタムモデルとして追加します。** Ollamaをインストールし、`ollama pull llama3` などでモデルを取得して、Ollamaを起動したまま次のフォームを入力します。"
        ],
        "columns": [
          "項目",
          "値"
        ],
        "rows": [
          {
            "項目": "場所",
            "値": "`Settings > Leo > Bring your own model > Add new model`"
          },
          {
            "項目": "ラベル",
            "値": "Leoのモデルメニューに表示される名前"
          },
          {
            "項目": "モデルのリクエスト名",
            "値": "サーバーが使う名前（例：`llama3`）"
          },
          {
            "項目": "サーバーのエンドポイント",
            "値": "`http://localhost:11434/v1/chat/completions`"
          },
          {
            "項目": "APIキー",
            "値": "任意。Ollamaでは不要"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**ローカルモデルならプロンプトは自分のサーバーに、Leo標準のモデルならBraveに送られます。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "Braveの発表記事によると、Bring Your Own Modelのリクエストは端末からモデルのエンドポイントへ直接送られ、ローカルモデルなら会話もWebページも端末から出ません。",
          "標準モデルについて、プライバシーポリシーは、Leoがプロンプトと会話の文脈、ページについて質問したときはその内容、タブ管理のために非プライベートの開いているタブのタイトルとURLを受け取ると説明しています。",
          "Braveは、プロンプト、回答、個人データをサーバーに保存・保持せず、会話をモデルの学習に使わず、IPアドレスなど本人に結び付く識別子も収集しないとしています。",
          "会話履歴は端末内に保存され、`brave://settings/leo-ai` で無効化や削除ができます。Syncを有効にすると同期される場合があります。",
          "確認したページはBring Your Own Modelをデスクトップ向けとして説明しており、AndroidやiOSで使えるかは書かれていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Brave Leoと代替候補",
        "content": [
          "ブラウザにAIアシスタントを加える点では、次のツールも同じです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Brave Leo",
            "向いている場合": "主流のChromium系ブラウザに組み込みのアシスタントがほしい",
            "料金": "無料枠あり、Premiumは有料"
          },
          {
            "ツール": "[BrowserOS](/ja/power-local-llm/browseros-review)",
            "向いている場合": "OllamaやLM Studio向けのオープンソースAIブラウザがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Nanobrowser](/ja/power-local-llm/nanobrowser-review)",
            "向いている場合": "ChromeやEdge向けの無料のブラウザエージェント拡張がほしい",
            "料金": "無料"
          },
          {
            "ツール": "[NativeMind](/ja/power-local-llm/nativemind-review)",
            "向いている場合": "Ollamaのモデルでページについて対話できる拡張がほしい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Brave Leoは無料ですか？",
            "a": "Leoは無料で使えます。Leo Premiumはモデルが増え、利用上限も高い有料プランです。"
          },
          {
            "q": "Leoにアカウントは必要ですか？",
            "a": "Braveによると、アカウントもログインも不要です。Premiumの購読者は、権利の確認のためだけにアカウントを作成します。"
          },
          {
            "q": "Leoではどのモデルが使えますか？",
            "a": "Braveは、Mixtral、Anthropic（Claude）、Meta（Llama）のモデルを挙げ、現行バージョンはLeo内に表示されると説明しています。"
          },
          {
            "q": "LeoはPDFを読めますか？",
            "a": "はい。Braveによると、PDF、Googleドキュメント、Googleスプレッドシートを分析できます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Brave Leoは、すでにBraveを使っていて、ブラウザ内のアシスタントがほしい人に向いています。デスクトップ版ならローカルモデルへの接続方法も文書化されています。",
          "留意点：標準モデルはBrave側で提供されること、ローカルモデルはデスクトップ向けとしてのみ文書化されていること、Premiumの価格がLeoのページに載っていないこと、そしてPromptQuorumが実機テストをしていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Brave Leo](https://brave.com/ja/leo/) — 機能、モデル、プラン。",
          "[Bring Your Own Model](https://brave.com/blog/byom-nightly/) — ローカルモデル設定とデータの流れ。",
          "[ブラウザのプライバシーポリシー](https://brave.com/privacy/browser/) — Leoのデータの扱いと会社の所在地。",
          "[brave-browserのリリース](https://github.com/brave/brave-browser/releases) — バージョン1.101.68。",
          "[brave-browserリポジトリ](https://github.com/brave/brave-browser) — ライセンス。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — ローカル設定で使うランタイム。",
          "[BrowserOSレビュー](/ja/power-local-llm/browseros-review) — オープンソースのAIブラウザ。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/brave-leo-review-hero-zh.webp",
    "title": "Brave Leo 评测：支持本地模型的浏览器 AI 助手",
    "seoTitle": "Brave Leo 评测：浏览器里的本地 AI 与 Ollama 配置",
    "intro": "Brave Leo 是内置在 Brave 浏览器中的 AI 助手，可以总结网页、翻译并回答问题；在桌面版中，它还能连接你自己运行的本地模型，例如通过 Ollama。本文介绍获取方式、本地配置、哪些数据会发给 Brave，以及可对比的替代方案。",
    "metaDescription": "Brave Leo 是 Brave 浏览器内置的 AI 助手。提供免费版和付费 Premium，桌面版可通过 Ollama 使用本地模型。介绍数据处理与替代方案。",
    "twitterDescription": "Brave Leo 评测：可选本地模型的浏览器 AI 助手。已核对来源，未做实测。",
    "audience": "正在使用或想试用 Brave 浏览器、需要内置 AI 助手的用户，也可选择使用自己电脑上的模型。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "brave leo review",
    "targetKeywords": [
      "brave leo 评测",
      "brave leo ollama",
      "brave leo 本地模型",
      "brave bring your own model",
      "浏览器 ai 助手"
    ],
    "current_models_mentioned": [
      "llama3"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Brave Leo 是 Brave 浏览器内置的 AI 助手，可免费使用，桌面版还可接入你自己的本地模型。** Leo 内置模型由 Brave 提供服务，如果网页内容必须留在本机，请走本地模型路线。本文基于 Brave 自己的页面，未做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Brave Leo 能使用本地模型吗？",
        "answer": "可以，在桌面版中。通过 Bring Your Own Model，你可以添加由 Ollama 或其他兼容服务器提供的模型，请求会从你的设备发往你自己的端点，而不是发往 Brave。",
        "bullets": [
          "Leo 可免费使用；Leo Premium 是付费方案，模型更多、使用上限更高。",
          "Brave 可在 Windows、macOS、Linux、Android 和 iOS 上运行；Bring Your Own Model 的文档针对桌面版。",
          "Brave 表示不会保留提示内容，也不会用对话训练模型。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Brave Leo",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is"
      },
      {
        "label": "本地模型配置",
        "anchor": "local-setup"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "同类工具",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Brave Leo 是 Brave 浏览器内置的 AI 助手，也可以与你自己运行的模型对话。"
          },
          {
            "type": "plain-terms",
            "text": "打开 Leo 面板，询问当前页面或其他问题，再选一个模型：Brave 提供的，或你自己的。"
          }
        ],
        "items": [
          "可总结网页、翻译和分析文本，并能读取 PDF、Google 文档和 Google 表格。",
          "借助 Brave Search，为回答补充最新信息。",
          "Bring Your Own Model 支持 Ollama 等本地服务器，也支持远程 API。",
          "聊天记录保存在你的设备上，并且可以关闭。",
          "当前稳定版 Brave 为 1.101.68，发布于 2026年12月22日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取 Brave Leo",
        "content": [
          "**下载 Brave 浏览器，打开 Leo 面板，然后在 `Settings > Leo > Bring your own model` 中添加本地模型。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[brave.com/leo](https://brave.com/zh/leo/)"
          },
          {
            "项目": "下载（桌面版）",
            "链接": "[Windows、macOS 和 Linux 版 Brave](https://brave.com/zh/download/)"
          },
          {
            "项目": "App Store",
            "链接": "[App Store 上的 Brave](https://apps.apple.com/us/app/brave-private-web-browser-vpn/id1052879175)"
          },
          {
            "项目": "Google Play",
            "链接": "[Google Play 上的 Brave](https://play.google.com/store/apps/details?id=com.brave.browser&hl=zh-CN)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 brave-browser](https://github.com/brave/brave-browser)"
          },
          {
            "项目": "本地模型",
            "链接": "[Bring Your Own Model 发布文章](https://brave.com/blog/byom-nightly/)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Brave 浏览器隐私政策](https://brave.com/privacy/browser/)"
          }
        ],
        "note": "桌面版需要 Brave 1.69 或更高版本才能使用 Bring Your Own Model。Brave 的发布文章建议内存至少 8 GB 的笔记本使用 Llama 3；未找到 Leo 本身的通用最低硬件要求。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Brave Leo"
        ],
        "rows": [
          {
            "项目": "版本",
            "Brave Leo": "Brave 1.101.68"
          },
          {
            "项目": "最后更新",
            "Brave Leo": "2026年12月22日"
          },
          {
            "项目": "许可证",
            "Brave Leo": "MPL-2.0（浏览器源代码）"
          },
          {
            "项目": "平台",
            "Brave Leo": "Windows、macOS、Linux、Android、iOS"
          },
          {
            "项目": "本地模型",
            "Brave Leo": "通过 Bring Your Own Model 使用 Ollama 等模型服务器（桌面版）"
          },
          {
            "项目": "价格",
            "Brave Leo": "Leo 免费；Leo Premium 付费（Leo 页面未列出价格）"
          },
          {
            "项目": "公司",
            "Brave Leo": "Brave（美国）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Brave Leo 能做什么",
        "content": [
          "**Leo 在浏览器内回答关于当前页面以及其他任何内容的问题。** 它可以总结网页、生成内容、翻译和分析文本，也能读取 PDF、Google 文档和 Google 表格。",
          "Leo 使用 Brave Search 获取最新信息，还提供临时聊天、保存在本地的聊天记录以及标签页整理。",
          "免费和 Premium 用户都能使用 Mixtral、Anthropic（Claude）和 Meta（Llama）的模型；Premium 的模型更多、使用上限更高。Leo 页面说明，当前可用版本在 Leo 内查看。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "用 Ollama 配置本地模型",
        "content": [
          "**先在 Ollama 中运行模型，再把它作为自定义模型添加到 Leo。** 安装 Ollama，用 `ollama pull llama3` 之类的命令拉取模型，保持 Ollama 运行，然后填写下面的表单。"
        ],
        "columns": [
          "字段",
          "值"
        ],
        "rows": [
          {
            "字段": "位置",
            "值": "`Settings > Leo > Bring your own model > Add new model`"
          },
          {
            "字段": "标签",
            "值": "显示在 Leo 模型菜单中的名称"
          },
          {
            "字段": "模型请求名称",
            "值": "你的服务器使用的名称，例如 `llama3`"
          },
          {
            "字段": "服务器端点",
            "值": "`http://localhost:11434/v1/chat/completions`"
          },
          {
            "字段": "API 密钥",
            "值": "可选；Ollama 不需要"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**使用本地模型时，提示内容发往你自己的服务器；使用 Leo 内置模型时，则发往 Brave。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "Brave 的发布文章称，使用 Bring Your Own Model 时，请求从设备直接发往模型端点；使用本地模型时，对话和网页内容不会离开设备。",
          "对于内置模型，隐私政策说明 Leo 会收到你的提示内容和对话上下文，询问某个页面时还会收到该页面内容，并为标签页管理收到未处于隐私模式的已打开标签页的标题和网址。",
          "Brave 表示不会在服务器上存储或保留提示、回答或个人数据，不会用对话训练模型，也不会收集 IP 地址等可关联到你的标识符。",
          "对话历史保存在本地，可在 `brave://settings/leo-ai` 中停用或删除；开启 Sync 后，历史可以同步。",
          "已阅读的页面只说明了桌面版的 Bring Your Own Model，没有说明 Android 或 iOS 是否支持。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Brave Leo 与同类工具",
        "content": [
          "以下工具同样把 AI 助手放进浏览器。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Brave Leo",
            "适合场景": "想要主流 Chromium 浏览器里的内置助手",
            "价格": "有免费层，Premium 付费"
          },
          {
            "工具": "[BrowserOS](/zh/power-local-llm/browseros-review)",
            "适合场景": "想要围绕 Ollama 或 LM Studio 的开源 AI 浏览器",
            "价格": "免费"
          },
          {
            "工具": "[Nanobrowser](/zh/power-local-llm/nanobrowser-review)",
            "适合场景": "想要适用于 Chrome 和 Edge 的免费浏览器代理扩展",
            "价格": "免费"
          },
          {
            "工具": "[NativeMind](/zh/power-local-llm/nativemind-review)",
            "适合场景": "想要用 Ollama 模型就网页聊天的扩展",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Brave Leo 免费吗？",
            "a": "Leo 可免费使用。Leo Premium 是付费方案，模型更多、使用上限更高。"
          },
          {
            "q": "使用 Leo 需要账号吗？",
            "a": "据 Brave 称，无需账号或登录；Premium 订阅者创建账号只是为了验证 Premium 权益。"
          },
          {
            "q": "Leo 提供哪些模型？",
            "a": "Brave 列出了 Mixtral、Anthropic（Claude）和 Meta（Llama）的模型，并表示当前版本会在 Leo 内显示。"
          },
          {
            "q": "Leo 能读取 PDF 吗？",
            "a": "可以，Brave 称 Leo 能分析 PDF、Google 文档和 Google 表格。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Brave Leo 适合已经在用 Brave、想在浏览器里使用助手的人；桌面版还有文档说明如何接入本地模型。",
          "保留意见：内置模型由 Brave 提供，本地模型只在桌面版有文档，Premium 价格未在 Leo 页面列出，且 PromptQuorum 未做实际测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Brave Leo](https://brave.com/zh/leo/) — 功能、模型、方案。",
          "[Bring Your Own Model](https://brave.com/blog/byom-nightly/) — 本地模型配置与数据流向。",
          "[浏览器隐私政策](https://brave.com/privacy/browser/) — Leo 的数据处理与公司所在地。",
          "[brave-browser 发布页](https://github.com/brave/brave-browser/releases) — 版本 1.101.68。",
          "[brave-browser 代码仓库](https://github.com/brave/brave-browser) — 许可证。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 本地配置所用的运行时。",
          "[BrowserOS 评测](/zh/power-local-llm/browseros-review) — 开源 AI 浏览器。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/brave-leo-review-hero-pt.webp",
    "title": "Brave Leo: avaliação da IA do navegador com modelos locais",
    "seoTitle": "Avaliação do Brave Leo: IA local com Ollama no navegador",
    "intro": "O Brave Leo é o assistente de IA integrado ao navegador Brave. Ele resume páginas, traduz e responde perguntas; no desktop, pode se conectar a um modelo local que você mesmo executa, por exemplo com o Ollama. Esta avaliação cobre como obter, a configuração local, o que vai para a Brave e com o que comparar.",
    "metaDescription": "O Brave Leo é o assistente de IA do navegador Brave. Grátis, com Premium pago, modelos locais com Ollama no desktop, tratamento de dados e alternativas.",
    "twitterDescription": "Avaliação do Brave Leo: assistente de IA do navegador com opção de modelo local. Fontes verificadas, sem testes próprios.",
    "audience": "Pessoas que usam ou querem experimentar o navegador Brave e procuram um assistente de IA integrado, opcionalmente com um modelo no próprio computador.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "brave leo review",
    "targetKeywords": [
      "brave leo avaliação",
      "brave leo ollama",
      "brave leo modelo local",
      "brave bring your own model",
      "assistente de ia no navegador"
    ],
    "current_models_mentioned": [
      "llama3"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Brave Leo é o assistente de IA dentro do navegador Brave, gratuito, com a opção de conectar seu próprio modelo local no desktop.** Os modelos integrados do Leo são servidos pela Brave; use o caminho local se o conteúdo das páginas precisar ficar no seu computador. Esta avaliação se baseia nas páginas da Brave, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Brave Leo pode usar um modelo local?",
        "answer": "Sim, no desktop. Com o Bring Your Own Model, você adiciona um modelo servido pelo Ollama ou por outro servidor compatível, e as solicitações vão do seu dispositivo para o seu próprio endpoint, não para a Brave.",
        "bullets": [
          "O Leo é gratuito; o Leo Premium é um plano pago com mais modelos e limites de uso maiores.",
          "O Brave roda em Windows, macOS, Linux, Android e iOS; o Bring Your Own Model está documentado para desktop.",
          "Segundo a Brave, os prompts não são retidos e as conversas não são usadas para treinar modelos."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Brave Leo",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelo local",
        "anchor": "local-setup"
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
        "label": "Leituras relacionadas",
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
            "text": "O Brave Leo é um assistente de IA integrado ao navegador Brave que também pode conversar com modelos que você executa."
          },
          {
            "type": "plain-terms",
            "text": "Você abre o painel do Leo, pergunta sobre a página atual ou sobre qualquer outra coisa e escolhe um modelo: um da Brave ou o seu."
          }
        ],
        "items": [
          "Resume páginas da web, traduz e analisa texto e lê PDFs, Google Docs e Google Sheets.",
          "Usa o Brave Search para incluir informações atuais nas respostas.",
          "O Bring Your Own Model funciona com servidores locais como o Ollama e com APIs remotas.",
          "O histórico de chat fica no seu dispositivo e pode ser desativado.",
          "A versão estável atual do Brave é a 1.101.68, publicada em 22 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Brave Leo",
        "content": [
          "**Baixe o navegador Brave, abra o painel do Leo e adicione um modelo local em `Settings > Leo > Bring your own model`.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[brave.com/leo](https://brave.com/pt-br/leo/)"
          },
          {
            "Item": "Download (desktop)",
            "Link": "[Brave para Windows, macOS e Linux](https://brave.com/pt-br/download/)"
          },
          {
            "Item": "App Store",
            "Link": "[Brave na App Store](https://apps.apple.com/br/app/brave-private-web-browser-vpn/id1052879175)"
          },
          {
            "Item": "Google Play",
            "Link": "[Brave no Google Play](https://play.google.com/store/apps/details?id=com.brave.browser&hl=pt-BR)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[brave-browser no GitHub](https://github.com/brave/brave-browser)"
          },
          {
            "Item": "Modelos locais",
            "Link": "[Anúncio do Bring Your Own Model](https://brave.com/blog/byom-nightly/)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade do navegador Brave](https://brave.com/privacy/browser/)"
          }
        ],
        "note": "O Bring Your Own Model exige o Brave 1.69 ou mais novo no desktop. O anúncio da Brave sugere o Llama 3 para notebooks com pelo menos 8 GB de RAM; não encontramos um requisito mínimo geral de hardware para o Leo."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Brave Leo"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Brave Leo": "Brave 1.101.68"
          },
          {
            "Atributo": "Última atualização",
            "Brave Leo": "22 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Brave Leo": "MPL-2.0 (código-fonte do navegador)"
          },
          {
            "Atributo": "Plataforma",
            "Brave Leo": "Windows, macOS, Linux, Android, iOS"
          },
          {
            "Atributo": "Modelos locais",
            "Brave Leo": "Ollama e outros servidores de modelos via Bring Your Own Model (desktop)"
          },
          {
            "Atributo": "Preço",
            "Brave Leo": "Leo grátis; Leo Premium pago (preço não informado na página do Leo)"
          },
          {
            "Atributo": "Empresa",
            "Brave Leo": "Brave, EUA"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Brave Leo faz",
        "content": [
          "**O Leo responde, dentro do navegador, a perguntas sobre a página que você vê e sobre qualquer outro assunto.** Ele resume páginas da web, gera conteúdo, traduz e analisa texto, e lê PDFs, Google Docs e Google Sheets.",
          "O Leo usa o Brave Search para informações atuais. Também oferece chats temporários, histórico salvo localmente e organização de abas.",
          "Usuários gratuitos e Premium recebem modelos da Mixtral, da Anthropic (Claude) e da Meta (Llama); o Premium traz mais modelos e limites maiores. A página do Leo diz que as versões disponíveis aparecem dentro do próprio Leo."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Configurar um modelo local com Ollama",
        "content": [
          "**Execute um modelo no Ollama e adicione-o ao Leo como modelo personalizado.** Instale o Ollama, baixe um modelo com um comando como `ollama pull llama3`, deixe o Ollama em execução e preencha o formulário."
        ],
        "columns": [
          "Campo",
          "Valor"
        ],
        "rows": [
          {
            "Campo": "Onde",
            "Valor": "`Settings > Leo > Bring your own model > Add new model`"
          },
          {
            "Campo": "Rótulo",
            "Valor": "O nome exibido no menu de modelos do Leo"
          },
          {
            "Campo": "Nome do modelo",
            "Valor": "O nome que seu servidor usa, por exemplo `llama3`"
          },
          {
            "Campo": "Endpoint do servidor",
            "Valor": "`http://localhost:11434/v1/chat/completions`"
          },
          {
            "Campo": "Chave de API",
            "Valor": "Opcional; não é necessária para o Ollama"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Com um modelo local, os prompts vão para o seu próprio servidor; com os modelos integrados do Leo, vão para a Brave.** A PromptQuorum não inspecionou o tráfego."
        ],
        "items": [
          "O anúncio da Brave diz que, com o Bring Your Own Model, as solicitações vão do dispositivo direto para o endpoint do modelo e que, com um modelo local, conversas e páginas não saem do dispositivo.",
          "Para os modelos integrados, a política de privacidade diz que o Leo recebe seu prompt e o contexto da conversa, o conteúdo da página quando você pergunta sobre ela e os títulos e URLs das abas abertas não privadas para gerenciá-las.",
          "A Brave afirma que não armazena nem retém prompts, respostas ou dados pessoais em seus servidores, não usa conversas para treinar modelos e não coleta identificadores vinculáveis a você, como o endereço IP.",
          "O histórico de conversas fica no dispositivo e pode ser desativado ou apagado em `brave://settings/leo-ai`; com o Sync ativado, o histórico pode ser sincronizado.",
          "As páginas lidas documentam o Bring Your Own Model para desktop e não dizem se Android ou iOS o suportam."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Brave Leo e as alternativas",
        "content": [
          "Estas ferramentas também colocam um assistente de IA no navegador."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Brave Leo",
            "Escolha se": "Você quer um assistente integrado a um navegador Chromium comum",
            "Preço": "Nível grátis, Premium pago"
          },
          {
            "Ferramenta": "[BrowserOS](/pt/power-local-llm/browseros-review)",
            "Escolha se": "Você quer um navegador de IA de código aberto centrado em Ollama ou LM Studio",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Nanobrowser](/pt/power-local-llm/nanobrowser-review)",
            "Escolha se": "Você quer uma extensão de agente de navegador gratuita para Chrome e Edge",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[NativeMind](/pt/power-local-llm/nativemind-review)",
            "Escolha se": "Você quer uma extensão que conversa sobre páginas com modelos do Ollama",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Brave Leo é gratuito?",
            "a": "O Leo pode ser usado de graça. O Leo Premium é um plano pago com mais modelos e limites de uso maiores."
          },
          {
            "q": "O Leo exige uma conta?",
            "a": "Segundo a Brave, não é preciso conta nem login; assinantes Premium criam uma conta apenas para verificar o acesso Premium."
          },
          {
            "q": "Quais modelos o Leo oferece?",
            "a": "A Brave cita modelos da Mixtral, da Anthropic (Claude) e da Meta (Llama) e diz que as versões atuais aparecem dentro do Leo."
          },
          {
            "q": "O Leo lê PDFs?",
            "a": "Sim, a Brave diz que o Leo pode analisar PDFs, Google Docs e Google Sheets."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Brave Leo serve a quem já usa o Brave e quer um assistente no navegador, com um caminho documentado para um modelo local no desktop.",
          "As ressalvas: os modelos integrados são servidos pela Brave, os modelos locais só estão documentados para desktop, o preço do Premium não consta na página do Leo e a PromptQuorum não testou o recurso na prática."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Brave Leo](https://brave.com/pt-br/leo/) — recursos, modelos, planos.",
          "[Bring Your Own Model](https://brave.com/blog/byom-nightly/) — modelo local e fluxo de dados.",
          "[Política de privacidade do navegador](https://brave.com/privacy/browser/) — tratamento de dados do Leo e localização da empresa.",
          "[Versões do brave-browser](https://github.com/brave/brave-browser/releases) — versão 1.101.68.",
          "[Repositório brave-browser](https://github.com/brave/brave-browser) — licença."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Avaliação do Ollama](/pt/power-local-llm/ollama-review) — o runtime da configuração local.",
          "[Avaliação do BrowserOS](/pt/power-local-llm/browseros-review) — um navegador de IA de código aberto.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/brave-leo-review-hero-ar.webp",
    "title": "مراجعة Brave Leo: مساعد ذكاء اصطناعي في المتصفح مع نماذج محلية",
    "seoTitle": "مراجعة Brave Leo: ذكاء محلي عبر Ollama في المتصفح",
    "intro": "Brave Leo هو مساعد الذكاء الاصطناعي المدمج في متصفح Brave. يلخّص الصفحات ويترجم ويجيب عن الأسئلة، ويمكنه على سطح المكتب الاتصال بنموذج محلي تشغّله بنفسك، مثل Ollama. تغطي هذه المراجعة طريقة الحصول عليه والإعداد المحلي وما يُرسل إلى Brave وما يمكن مقارنته به.",
    "metaDescription": "Brave Leo مساعد ذكاء اصطناعي في متصفح Brave. مجاني مع باقة Premium مدفوعة، ونماذج محلية عبر Ollama على سطح المكتب، مع معالجة البيانات والبدائل.",
    "twitterDescription": "مراجعة Brave Leo: مساعد ذكاء اصطناعي في المتصفح مع خيار نموذج محلي. المصادر مفحوصة دون اختبار عملي.",
    "audience": "من يستخدم متصفح Brave أو يريد تجربته ويبحث عن مساعد ذكاء اصطناعي مدمج، مع إمكانية استخدام نموذج على جهازه.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "brave leo review",
    "targetKeywords": [
      "مراجعة brave leo",
      "brave leo ollama",
      "brave leo نموذج محلي",
      "brave bring your own model",
      "مساعد ذكاء اصطناعي للمتصفح"
    ],
    "current_models_mentioned": [
      "llama3"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Brave Leo هو مساعد الذكاء الاصطناعي داخل متصفح Brave، مجاني الاستخدام، مع إمكانية ربط نموذجك المحلي على سطح المكتب.** نماذج Leo المدمجة تقدّمها Brave، فاختر المسار المحلي إذا كان يجب أن يبقى محتوى الصفحات على جهازك. تعتمد هذه المراجعة على صفحات Brave نفسها، لا على اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع Brave Leo استخدام نموذج محلي؟",
        "answer": "نعم، على سطح المكتب. تتيح ميزة Bring Your Own Model إضافة نموذج يقدّمه Ollama أو خادم متوافق آخر، فتذهب الطلبات من جهازك إلى نقطة الاتصال الخاصة بك لا إلى Brave.",
        "bullets": [
          "Leo مجاني؛ أما Leo Premium فباقة مدفوعة بنماذج أكثر وحدود استخدام أعلى.",
          "يعمل Brave على Windows وmacOS وLinux وAndroid وiOS؛ وميزة Bring Your Own Model موثّقة لسطح المكتب.",
          "تقول Brave إنها لا تحتفظ بالمدخلات ولا تستخدم المحادثات لتدريب النماذج."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Brave Leo",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is"
      },
      {
        "label": "إعداد النموذج المحلي",
        "anchor": "local-setup"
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Brave Leo مساعد ذكاء اصطناعي مدمج في متصفح Brave، ويمكنه أيضاً التخاطب مع نماذج تشغّلها بنفسك."
          },
          {
            "type": "plain-terms",
            "text": "تفتح لوحة Leo وتسأل عن الصفحة الحالية أو عن أي شيء آخر، ثم تختار نموذجاً: أحد نماذج Brave أو نموذجك."
          }
        ],
        "items": [
          "يلخّص صفحات الويب ويترجم النصوص ويحللها، ويقرأ ملفات PDF وGoogle Docs وGoogle Sheets.",
          "يستخدم Brave Search لإضافة معلومات حديثة إلى الإجابات.",
          "تعمل ميزة Bring Your Own Model مع خوادم محلية مثل Ollama ومع واجهات برمجية بعيدة.",
          "يُحفظ سجل الدردشة محلياً على جهازك ويمكن إيقافه.",
          "أحدث إصدار مستقر من Brave هو 1.101.68، نُشر في 22 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Brave Leo",
        "content": [
          "**نزّل متصفح Brave، وافتح لوحة Leo، ثم أضف نموذجاً محلياً من `Settings > Leo > Bring your own model`.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[brave.com/leo](https://brave.com/leo/)"
          },
          {
            "البند": "التنزيل (سطح المكتب)",
            "الرابط": "[Brave لأنظمة Windows وmacOS وLinux](https://brave.com/download/)"
          },
          {
            "البند": "App Store",
            "الرابط": "[Brave على App Store](https://apps.apple.com/us/app/brave-private-web-browser-vpn/id1052879175)"
          },
          {
            "البند": "Google Play",
            "الرابط": "[Brave على Google Play](https://play.google.com/store/apps/details?id=com.brave.browser&hl=ar)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[brave-browser على GitHub](https://github.com/brave/brave-browser)"
          },
          {
            "البند": "النماذج المحلية",
            "الرابط": "[إعلان Bring Your Own Model](https://brave.com/blog/byom-nightly/)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية متصفح Brave](https://brave.com/privacy/browser/)"
          }
        ],
        "note": "تتطلب ميزة Bring Your Own Model إصدار Brave 1.69 أو أحدث على سطح المكتب. يقترح إعلان Brave نموذج Llama 3 للحواسيب المحمولة بذاكرة 8 غيغابايت على الأقل؛ ولم نجد حداً أدنى عاماً للعتاد لـ Leo نفسه."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Brave Leo"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Brave Leo": "Brave 1.101.68"
          },
          {
            "البند": "آخر تحديث",
            "Brave Leo": "22 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Brave Leo": "MPL-2.0 (الشيفرة المصدرية للمتصفح)"
          },
          {
            "البند": "المنصة",
            "Brave Leo": "Windows وmacOS وLinux وAndroid وiOS"
          },
          {
            "البند": "النماذج المحلية",
            "Brave Leo": "Ollama وخوادم نماذج أخرى عبر Bring Your Own Model (سطح المكتب)"
          },
          {
            "البند": "السعر",
            "Brave Leo": "Leo مجاني؛ Leo Premium مدفوع (السعر غير مذكور في صفحة Leo)"
          },
          {
            "البند": "الشركة",
            "Brave Leo": "Brave، الولايات المتحدة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ماذا يفعل Brave Leo",
        "content": [
          "**يجيب Leo داخل المتصفح عن أسئلة تتعلق بالصفحة التي تتصفحها وبأي موضوع آخر.** يستطيع تلخيص صفحات الويب وتوليد المحتوى وترجمة النصوص وتحليلها، ويقرأ ملفات PDF وGoogle Docs وGoogle Sheets.",
          "يستخدم Leo خدمة Brave Search للمعلومات الحديثة. ويوفّر أيضاً محادثات مؤقتة وسجل محادثات محفوظاً محلياً وتنظيماً لعلامات التبويب.",
          "يحصل المستخدمون المجانيون وPremium على نماذج من Mixtral وAnthropic (Claude) وMeta (Llama)؛ وتضيف Premium نماذج أكثر وحدود استخدام أعلى. وتذكر صفحة Leo أن الإصدارات المتاحة تظهر داخل Leo."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "إعداد نموذج محلي مع Ollama",
        "content": [
          "**شغّل نموذجاً في Ollama ثم أضفه إلى Leo بوصفه نموذجاً مخصصاً.** ثبّت Ollama، ونزّل نموذجاً بأمر مثل `ollama pull llama3`، وأبقِ Ollama قيد التشغيل، ثم املأ النموذج التالي."
        ],
        "columns": [
          "الحقل",
          "القيمة"
        ],
        "rows": [
          {
            "الحقل": "الموضع",
            "القيمة": "`Settings > Leo > Bring your own model > Add new model`"
          },
          {
            "الحقل": "التسمية",
            "القيمة": "الاسم الذي يظهر في قائمة نماذج Leo"
          },
          {
            "الحقل": "اسم النموذج في الطلب",
            "القيمة": "الاسم الذي يستخدمه خادمك، مثل `llama3`"
          },
          {
            "الحقل": "نقطة اتصال الخادم",
            "القيمة": "`http://localhost:11434/v1/chat/completions`"
          },
          {
            "الحقل": "مفتاح API",
            "القيمة": "اختياري؛ غير لازم مع Ollama"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**مع نموذج محلي تذهب المدخلات إلى خادمك أنت؛ ومع نماذج Leo المدمجة تذهب إلى Brave.** لم تفحص PromptQuorum حركة البيانات."
        ],
        "items": [
          "يقول إعلان Brave إن الطلبات مع Bring Your Own Model تنتقل من الجهاز مباشرة إلى نقطة اتصال النموذج، وإنه مع نموذج محلي لا تغادر المحادثات وصفحات الويب الجهاز.",
          "بالنسبة إلى النماذج المدمجة، تذكر سياسة الخصوصية أن Leo يتلقى مدخلاتك وسياق المحادثة، ومحتوى الصفحة عندما تسأل عنها، وعناوين وروابط علامات التبويب المفتوحة غير الخاصة لإدارتها.",
          "تؤكد Brave أنها لا تخزّن ولا تحتفظ بالمدخلات أو الإجابات أو البيانات الشخصية على خوادمها، ولا تستخدم المحادثات لتدريب النماذج، ولا تجمع معرّفات يمكن ربطها بك مثل عنوان IP.",
          "يُحفظ سجل المحادثات محلياً ويمكن تعطيله أو حذفه من `brave://settings/leo-ai`؛ وعند تفعيل Sync يمكن مزامنة السجل.",
          "توثّق الصفحات التي قرأناها ميزة Bring Your Own Model لسطح المكتب ولا تذكر هل يدعمها Android أو iOS."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Brave Leo مقارنة بالبدائل",
        "content": [
          "هذه الأدوات تضع مساعد ذكاء اصطناعي في المتصفح أيضاً."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Brave Leo",
            "اخترها إذا": "أردت مساعداً مدمجاً في متصفح Chromium شائع",
            "السعر": "مستوى مجاني وPremium مدفوع"
          },
          {
            "الأداة": "[BrowserOS](/ar/power-local-llm/browseros-review)",
            "اخترها إذا": "أردت متصفح ذكاء اصطناعي مفتوح المصدر مبنياً حول Ollama أو LM Studio",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Nanobrowser](/ar/power-local-llm/nanobrowser-review)",
            "اخترها إذا": "أردت إضافة وكيل متصفح مجانية لـ Chrome وEdge",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[NativeMind](/ar/power-local-llm/nativemind-review)",
            "اخترها إذا": "أردت إضافة تدردش عن الصفحات بنماذج Ollama",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Brave Leo مجاني؟",
            "a": "يمكن استخدام Leo مجاناً. أما Leo Premium فباقة مدفوعة بنماذج أكثر وحدود استخدام أعلى."
          },
          {
            "q": "هل يحتاج Leo إلى حساب؟",
            "a": "بحسب Brave لا حاجة إلى حساب أو تسجيل دخول؛ ويُنشئ مشتركو Premium حساباً فقط للتحقق من الاشتراك."
          },
          {
            "q": "ما النماذج التي يقدمها Leo؟",
            "a": "تذكر Brave نماذج من Mixtral وAnthropic (Claude) وMeta (Llama) وتقول إن الإصدارات الحالية تظهر داخل Leo."
          },
          {
            "q": "هل يقرأ Leo ملفات PDF؟",
            "a": "نعم، تقول Brave إن Leo يحلل ملفات PDF وGoogle Docs وGoogle Sheets."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Brave Leo من يستخدم Brave أصلاً ويريد مساعداً في المتصفح، مع طريقة موثّقة لربطه بنموذج محلي على سطح المكتب.",
          "التحفظات: النماذج المدمجة تقدّمها Brave، والنماذج المحلية موثّقة لسطح المكتب فقط، وسعر Premium غير مذكور في صفحة Leo، ولم تختبر PromptQuorum الميزة عملياً."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Brave Leo](https://brave.com/leo/) — الميزات والنماذج والباقات.",
          "[Bring Your Own Model](https://brave.com/blog/byom-nightly/) — إعداد النموذج المحلي وتدفق البيانات.",
          "[سياسة خصوصية المتصفح](https://brave.com/privacy/browser/) — معالجة بيانات Leo وموقع الشركة.",
          "[إصدارات brave-browser](https://github.com/brave/brave-browser/releases) — الإصدار 1.101.68.",
          "[مستودع brave-browser](https://github.com/brave/brave-browser) — الرخصة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة التشغيل المستخدمة في الإعداد المحلي.",
          "[مراجعة BrowserOS](/ar/power-local-llm/browseros-review) — متصفح ذكاء اصطناعي مفتوح المصدر.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/brave-leo-review-hero-ko.webp",
    "title": "Brave Leo 리뷰: 로컬 모델을 쓸 수 있는 브라우저 AI",
    "seoTitle": "Brave Leo 리뷰: 브라우저 속 로컬 AI와 Ollama 설정",
    "intro": "Brave Leo는 Brave 브라우저에 내장된 AI 어시스턴트입니다. 페이지를 요약하고 번역하며 질문에 답하고, 데스크톱에서는 Ollama 등으로 직접 실행하는 로컬 모델에도 연결할 수 있습니다. 이 리뷰는 입수 방법, 로컬 설정, Brave로 전송되는 데이터, 비교 대상을 다룹니다.",
    "metaDescription": "Brave Leo는 Brave 브라우저의 AI 어시스턴트입니다. 무료와 유료 Premium, 데스크톱의 Ollama 로컬 모델, 데이터 처리와 대안을 정리했습니다.",
    "twitterDescription": "Brave Leo 리뷰: 로컬 모델 옵션이 있는 브라우저 AI 어시스턴트. 자료를 확인했으며 직접 테스트하지는 않았습니다.",
    "audience": "Brave 브라우저를 쓰고 있거나 써 보려는 사람 중 내장 AI 어시스턴트를 원하고, 필요하면 자기 컴퓨터의 모델을 쓰고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "brave leo review",
    "targetKeywords": [
      "brave leo 리뷰",
      "brave leo ollama",
      "brave leo 로컬 모델",
      "brave bring your own model",
      "브라우저 ai 어시스턴트"
    ],
    "current_models_mentioned": [
      "llama3"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Brave Leo는 Brave 브라우저 안에서 무료로 쓰는 AI 어시스턴트이며, 데스크톱에서는 직접 운영하는 로컬 모델을 연결할 수 있습니다.** Leo의 내장 모델은 Brave가 제공하므로, 페이지 내용이 내 컴퓨터에 머물러야 한다면 로컬 경로를 쓰십시오. 이 리뷰는 Brave 공식 페이지를 바탕으로 했으며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Brave Leo는 로컬 모델을 쓸 수 있습니까?",
        "answer": "네, 데스크톱에서 가능합니다. Bring Your Own Model로 Ollama 등 호환 서버가 제공하는 모델을 추가하면 요청이 Brave가 아닌 내 엔드포인트로 전송됩니다.",
        "bullets": [
          "Leo는 무료이며, Leo Premium은 모델이 더 많고 사용 한도가 높은 유료 요금제입니다.",
          "Brave는 Windows, macOS, Linux, Android, iOS에서 실행되며, Bring Your Own Model은 데스크톱 기준으로 문서화되어 있습니다.",
          "Brave는 프롬프트를 보관하지 않고 대화를 모델 학습에 쓰지 않는다고 밝힙니다."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Brave Leo 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is"
      },
      {
        "label": "로컬 모델 설정",
        "anchor": "local-setup"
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Brave Leo는 Brave 브라우저에 내장된 AI 어시스턴트로, 직접 실행하는 모델과도 대화할 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "Leo 패널을 열어 보고 있는 페이지나 다른 내용을 묻고, Brave의 모델이나 내 모델 중에서 고릅니다."
          }
        ],
        "items": [
          "웹페이지 요약, 번역, 텍스트 분석을 하고 PDF, Google Docs, Google Sheets도 읽습니다.",
          "Brave Search로 최신 정보를 답변에 더합니다.",
          "Bring Your Own Model은 Ollama 같은 로컬 서버와 원격 API에서 작동합니다.",
          "채팅 기록은 기기에 저장되며 끌 수 있습니다.",
          "현재 안정 버전 Brave는 1.101.68이며 2026년 12월 22일에 공개되었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Brave Leo 받기",
        "content": [
          "**Brave 브라우저를 내려받아 Leo 패널을 열고, `Settings > Leo > Bring your own model`에서 로컬 모델을 추가합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[brave.com/leo](https://brave.com/ko/leo/)"
          },
          {
            "항목": "다운로드(데스크톱)",
            "링크": "[Windows·macOS·Linux용 Brave](https://brave.com/ko/download/)"
          },
          {
            "항목": "App Store",
            "링크": "[App Store의 Brave](https://apps.apple.com/kr/app/brave-private-web-browser-vpn/id1052879175)"
          },
          {
            "항목": "Google Play",
            "링크": "[Google Play의 Brave](https://play.google.com/store/apps/details?id=com.brave.browser&hl=ko)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 brave-browser](https://github.com/brave/brave-browser)"
          },
          {
            "항목": "로컬 모델",
            "링크": "[Bring Your Own Model 발표 글](https://brave.com/blog/byom-nightly/)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Brave 브라우저 개인정보 처리방침](https://brave.com/privacy/browser/)"
          }
        ],
        "note": "데스크톱에서 Bring Your Own Model을 쓰려면 Brave 1.69 이상이 필요합니다. Brave의 발표 글은 RAM 8 GB 이상의 노트북에 Llama 3를 제안합니다. Leo 자체의 일반적인 최소 하드웨어 사양은 찾지 못했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Brave Leo"
        ],
        "rows": [
          {
            "항목": "버전",
            "Brave Leo": "Brave 1.101.68"
          },
          {
            "항목": "최근 업데이트",
            "Brave Leo": "2026년 12월 22일"
          },
          {
            "항목": "라이선스",
            "Brave Leo": "MPL-2.0(브라우저 소스 코드)"
          },
          {
            "항목": "플랫폼",
            "Brave Leo": "Windows, macOS, Linux, Android, iOS"
          },
          {
            "항목": "로컬 모델",
            "Brave Leo": "Bring Your Own Model로 Ollama 등 모델 서버 연결(데스크톱)"
          },
          {
            "항목": "가격",
            "Brave Leo": "Leo 무료, Leo Premium 유료(Leo 페이지에 가격 없음)"
          },
          {
            "항목": "회사",
            "Brave Leo": "Brave(미국)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Brave Leo가 하는 일",
        "content": [
          "**Leo는 브라우저 안에서 보고 있는 페이지와 그 밖의 질문에 답합니다.** 웹페이지 요약, 콘텐츠 생성, 번역, 텍스트 분석을 하며 PDF, Google Docs, Google Sheets도 읽습니다.",
          "Leo는 최신 정보를 위해 Brave Search를 사용합니다. 임시 채팅, 기기에 저장되는 채팅 기록, 탭 정리도 제공합니다.",
          "무료와 Premium 사용자 모두 Mixtral, Anthropic(Claude), Meta(Llama)의 모델을 쓸 수 있으며, Premium은 모델이 더 많고 한도가 높습니다. 현재 제공 버전은 Leo를 열어 확인하라고 Leo 페이지가 안내합니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ollama로 로컬 모델 설정하기",
        "content": [
          "**Ollama에서 모델을 실행한 뒤 Leo에 사용자 지정 모델로 추가합니다.** Ollama를 설치하고 `ollama pull llama3` 같은 명령으로 모델을 받은 다음, Ollama를 켜 둔 채 아래 양식을 채웁니다."
        ],
        "columns": [
          "필드",
          "값"
        ],
        "rows": [
          {
            "필드": "위치",
            "값": "`Settings > Leo > Bring your own model > Add new model`"
          },
          {
            "필드": "레이블",
            "값": "Leo 모델 메뉴에 표시되는 이름"
          },
          {
            "필드": "모델 요청 이름",
            "값": "서버가 쓰는 이름(예: `llama3`)"
          },
          {
            "필드": "서버 엔드포인트",
            "값": "`http://localhost:11434/v1/chat/completions`"
          },
          {
            "필드": "API 키",
            "값": "선택 사항이며 Ollama에는 필요 없음"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**로컬 모델에서는 프롬프트가 내 서버로, Leo 내장 모델에서는 Brave로 전송됩니다.** PromptQuorum은 트래픽을 검사하지 않았습니다."
        ],
        "items": [
          "Brave 발표 글에 따르면 Bring Your Own Model의 요청은 기기에서 모델 엔드포인트로 바로 전송되며, 로컬 모델이라면 대화와 웹페이지가 기기를 벗어나지 않습니다.",
          "내장 모델에 대해 개인정보 처리방침은 Leo가 프롬프트와 대화 맥락, 페이지에 대해 물을 때는 그 내용, 탭 관리를 위해 비공개가 아닌 열린 탭의 제목과 URL을 받는다고 설명합니다.",
          "Brave는 프롬프트, 답변, 개인 데이터를 서버에 저장하거나 보관하지 않고, 대화를 모델 학습에 쓰지 않으며, IP 주소처럼 사용자와 연결되는 식별자도 수집하지 않는다고 밝힙니다.",
          "대화 기록은 기기에 저장되며 `brave://settings/leo-ai`에서 끄거나 삭제할 수 있습니다. Sync를 켜면 기록이 동기화될 수 있습니다.",
          "확인한 페이지는 Bring Your Own Model을 데스크톱 기준으로 설명하며, Android나 iOS에서 지원되는지는 적혀 있지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Brave Leo와 대안 비교",
        "content": [
          "브라우저에 AI 어시스턴트를 넣는다는 점에서는 아래 도구도 같습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Brave Leo",
            "이럴 때 선택": "주류 Chromium 브라우저에 내장된 어시스턴트를 원할 때",
            "가격": "무료 등급, Premium 유료"
          },
          {
            "도구": "[BrowserOS](/ko/power-local-llm/browseros-review)",
            "이럴 때 선택": "Ollama나 LM Studio 중심의 오픈소스 AI 브라우저를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Nanobrowser](/ko/power-local-llm/nanobrowser-review)",
            "이럴 때 선택": "Chrome과 Edge용 무료 브라우저 에이전트 확장을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[NativeMind](/ko/power-local-llm/nativemind-review)",
            "이럴 때 선택": "Ollama 모델로 페이지에 대해 대화하는 확장을 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Brave Leo는 무료입니까?",
            "a": "Leo는 무료로 쓸 수 있습니다. Leo Premium은 모델이 더 많고 사용 한도가 높은 유료 요금제입니다."
          },
          {
            "q": "Leo에 계정이 필요합니까?",
            "a": "Brave에 따르면 계정이나 로그인이 필요 없으며, Premium 구독자는 Premium 이용 자격을 확인하려고만 계정을 만듭니다."
          },
          {
            "q": "Leo는 어떤 모델을 제공합니까?",
            "a": "Brave는 Mixtral, Anthropic(Claude), Meta(Llama)의 모델을 들고, 현재 버전은 Leo 안에 표시된다고 설명합니다."
          },
          {
            "q": "Leo는 PDF를 읽을 수 있습니까?",
            "a": "네, Brave에 따르면 PDF, Google Docs, Google Sheets를 분석할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Brave Leo는 이미 Brave를 쓰고 있고 브라우저 안의 어시스턴트를 원하는 사람에게 맞으며, 데스크톱에서는 로컬 모델에 연결하는 방법도 문서화되어 있습니다.",
          "유의할 점: 내장 모델은 Brave가 제공하고, 로컬 모델은 데스크톱 기준으로만 문서화되어 있으며, Premium 가격이 Leo 페이지에 없고, PromptQuorum이 기능을 직접 테스트하지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Brave Leo](https://brave.com/ko/leo/) — 기능, 모델, 요금제.",
          "[Bring Your Own Model](https://brave.com/blog/byom-nightly/) — 로컬 모델 설정과 데이터 흐름.",
          "[브라우저 개인정보 처리방침](https://brave.com/privacy/browser/) — Leo의 데이터 처리와 회사 소재지.",
          "[brave-browser 릴리스](https://github.com/brave/brave-browser/releases) — 버전 1.101.68.",
          "[brave-browser 저장소](https://github.com/brave/brave-browser) — 라이선스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 로컬 설정에 쓰는 런타임.",
          "[BrowserOS 리뷰](/ko/power-local-llm/browseros-review) — 오픈소스 AI 브라우저.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
