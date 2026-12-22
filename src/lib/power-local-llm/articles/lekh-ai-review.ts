// Lekh AI Review: iPhone and iPad app with downloadable on-device chat, vision and image models, voice and a local API server
// Slug: lekh-ai-review
// Facts read 2026-12-22 from the App Store listing (iTunes lookup, id6757496953) and kailalabs.com (home, privacy policy updated 2025-10-28, terms updated 2025-02-04). Not hands-on tested, no network capture.
// Stale-project warning is OFF (version 8.2 on 2026-11-02). HQ flag left unset: privacy policy names Ontario, Canada; terms name California, United States.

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
    "heroImage": "/images/lekh-ai-review-hero-en.webp",
    "title": "Lekh AI Review: On-Device AI Chat, Image Tools and a Local API Server for iPhone and iPad",
    "seoTitle": "Lekh AI Review: Offline AI Chat for iPhone and iPad",
    "intro": "Lekh AI is an iPhone and iPad app from Kaila Consulting Inc. that runs downloadable language, vision and image models on the device. It is free to download with in-app purchases and closed source. This review covers models, requirements, pricing and privacy.",
    "metaDescription": "Lekh AI runs chat, vision and image models on iPhone and iPad, with voice, Siri and a local API server. Free with in-app purchases. Requirements, pricing and privacy checked.",
    "twitterDescription": "Lekh AI review: offline AI chat, image tools and a local API server on iPhone and iPad. Sources checked, not hands-on tested.",
    "audience": "iPhone and iPad owners who want AI chat, image tools and voice on the device without an account, and who want to know the requirements, the pricing wording and the privacy claims before installing.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lekh ai review",
    "targetKeywords": [
      "lekh ai review",
      "lekh ai iphone",
      "lekh ai offline",
      "lekh ai local ai studio",
      "lekh ai pricing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lekh AI is an iPhone and iPad app that runs AI chat, vision and image models on the device, and the vendor says it works offline after the model download.** The app is closed source and free to download with in-app purchases. This review is based on the App Store listing and the vendor's pages, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Lekh AI run AI models on my iPhone?",
        "answer": "According to the vendor, yes: the privacy policy says all AI processing happens on the device, with no cloud API calls for AI features. You download the models, which need 5 to 15 GB each, and the listing recommends an iPhone 13 or newer with 6 GB of RAM or more.",
        "bullets": [
          "Free to download; the App Store lists in-app purchases, including a Monthly Subscription at $0.99 and a Lifetime option.",
          "Needs iOS or iPadOS 18.0 or later; the app itself is about 1.7 GB before any model.",
          "Latest version read: 8.2, updated on 2 November 2026."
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
        "label": "Get Lekh AI",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-lekh-ai"
      },
      {
        "label": "AI and Limits",
        "anchor": "ai-and-limits"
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
            "text": "Lekh AI is an iPhone and iPad app that runs chat, vision and image models on the device and can also serve them to other devices on your network."
          },
          {
            "type": "plain-terms",
            "text": "You download a model such as Gemma, Qwen or Llama, then chat, attach images and documents, generate pictures or talk to it by voice. A local server mode lets other devices on your Wi-Fi call the models."
          }
        ],
        "items": [
          "Cost: free to download; the App Store lists in-app purchases (Monthly Subscription $0.99, Lifetime).",
          "Models: Gemma, Qwen, Llama and OpenELM downloads for chat, plus Stable Diffusion models for images, according to the listing.",
          "Requirements: iOS or iPadOS 18.0 or later; iPhone 13 or newer with 6 GB of RAM or more is recommended.",
          "Closed source: no repository was found and the listing names no licence.",
          "Latest version read: 8.2, updated on 2 November 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Lekh AI",
        "content": [
          "**Get Lekh AI from the App Store for iPhone and iPad.** No source repository, Android version or Mac App Store listing was found."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "App Store",
            "Link": "[Lekh AI on the App Store](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953)"
          },
          {
            "Item": "Website",
            "Link": "[kailalabs.com](https://kailalabs.com)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Kaila Labs privacy policy](https://kailalabs.com/privacy-policy/)"
          },
          {
            "Item": "Terms",
            "Link": "[Kaila Labs terms](https://kailalabs.com/terms/)"
          }
        ],
        "note": "The App Store lists the seller as Kaila Consulting Inc.; the developer website is Kaila Labs. The app is unrelated to the diagram app \"Lekh: Diagram & Flowchart App\"."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Lekh AI"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Lekh AI": "8.2"
          },
          {
            "Attribute": "Updated",
            "Lekh AI": "2 November 2026"
          },
          {
            "Attribute": "Licence",
            "Lekh AI": "Closed source"
          },
          {
            "Attribute": "Platform",
            "Lekh AI": "iPhone and iPad (iOS 18.0+)"
          },
          {
            "Attribute": "Price",
            "Lekh AI": "Free; in-app purchases"
          },
          {
            "Attribute": "Local models",
            "Lekh AI": "Downloaded inside the app"
          },
          {
            "Attribute": "Maker",
            "Lekh AI": "Kaila Consulting Inc. (Kaila Labs)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lekh-ai",
        "title": "What Lekh AI Does",
        "content": [
          "**Lekh AI is a chat app that downloads open models and runs them on the phone.** The listing names Gemma 3, Qwen, Llama 3.2 and OpenELM downloads, vision models for questions about images, and chat with attached documents and images.",
          "**Beyond chat, the listing describes image generation with Stable Diffusion models, photo editing tools, an ebook reader and voice chat.** The image tools include object removal, photo colorization and photo-to-3D; voice chat uses Kokoro text-to-speech, and Siri and Shortcuts actions are listed.",
          "According to the release notes, version 8.2 added a catalogue of larger mixture-of-experts models of up to 35 billion parameters, which load the parts they need from storage as they run, and support for the Apple Intelligence model on iOS 26 and later."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI and Limits",
        "content": [
          "**Lekh AI downloads its models into the app, and the listing says chat, image generation and vision all run on the device.** Larger models need more storage and memory than the recommended minimum."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Chat models",
            "What the project says": "Gemma 3, Qwen, Llama 3.2, OpenELM",
            "Limit": "5 to 15 GB storage per model"
          },
          {
            "Item": "Large models",
            "What the project says": "Mixture-of-experts models up to 35B (8.2)",
            "Limit": "Not tested by PromptQuorum"
          },
          {
            "Item": "Image tools",
            "What the project says": "Stable Diffusion 1.5 and SDXL, upscaling",
            "Limit": "Speed depends on the device"
          },
          {
            "Item": "Local API server",
            "What the project says": "REST API for devices on your network",
            "Limit": "Needs local network access"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The vendor says Lekh AI collects nothing and runs all AI processing on the device.** PromptQuorum read the privacy policy (last updated 28 October 2025) on 22 December 2026 and did not inspect network traffic."
        ],
        "items": [
          "The policy says: \"100% of AI processing occurs locally on your device\", with no cloud API calls for AI functionality, no analytics and no tracking.",
          "Optional iCloud sync stores conversations in your private iCloud account; the policy says the vendor has no access to it and that it can be turned off.",
          "Face ID or Touch ID can protect the app; camera, photo library, microphone, speech recognition, Siri and local network permissions are requested only for the matching features.",
          "The policy names Ontario, Canada as governing law, while the terms name California, United States."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lekh AI vs. Alternatives",
        "content": [
          "These iPhone apps are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Lekh AI",
            "Pick it when": "You want chat, image tools and a local server in one iPhone and iPad app",
            "Price": "Free; in-app purchases"
          },
          {
            "Tool": "[Locally AI](/power-local-llm/locally-ai-review)",
            "Pick it when": "You want a free on-device chat app that also runs on Mac",
            "Price": "Free"
          },
          {
            "Tool": "[PocketPal AI](/power-local-llm/pocketpal-ai-review)",
            "Pick it when": "You want a free local model client for iPhone and Android",
            "Price": "Free"
          },
          {
            "Tool": "[Private LLM](/power-local-llm/private-llm-review)",
            "Pick it when": "You want a paid local model app for iPhone and Mac",
            "Price": "Paid"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Lekh AI free?",
            "a": "The App Store lists Lekh AI as free to download, with in-app purchases that include a Monthly Subscription at $0.99 and a Lifetime option, as read on 22 December 2026. The listing text also says \"no subscriptions\" and the privacy policy calls the app a one-time purchase, so check the paywall inside the app before relying on either."
          },
          {
            "q": "Does Lekh AI work offline?",
            "a": "The vendor says it works completely offline after the initial model download. PromptQuorum did not test this."
          },
          {
            "q": "Is Lekh AI open source?",
            "a": "No source repository was found, and neither the App Store listing nor the vendor website names a licence."
          },
          {
            "q": "Is there a Mac or Android version?",
            "a": "The App Store listing covers iPhone and iPad. The privacy policy also describes a separate \"Lekh AI Mac\" app, which PromptQuorum did not find in a Mac App Store search on 22 December 2026. No Android version was found."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Lekh AI suits iPhone and iPad owners who want on-device chat, image tools and a local API server in one app and accept a closed-source app that is free to download with in-app purchases.",
          "The reservations: the models are large, the listing and the privacy policy word the pricing differently, the vendor documents name two governing laws, and PromptQuorum did not test any feature."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[App Store listing](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953) — version 8.2, price, in-app purchases, requirements and features.",
          "[Kaila Labs](https://kailalabs.com) — maker website.",
          "[Privacy policy](https://kailalabs.com/privacy-policy/) — data handling and on-device processing.",
          "[Terms](https://kailalabs.com/terms/) — terms of service and governing law."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Best Local AI Apps for iPhone](/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone apps side by side.",
          "[Local LLM Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — chat and assistant apps side by side.",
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
    "heroImage": "/images/lekh-ai-review-hero-de.webp",
    "title": "Lekh AI Test: KI-Chat, Bildwerkzeuge und lokaler API-Server auf iPhone und iPad",
    "seoTitle": "Lekh AI Test: Offline-KI-Chat für iPhone und iPad",
    "intro": "Lekh AI ist eine iPhone- und iPad-App von Kaila Consulting Inc., die herunterladbare Sprach-, Vision- und Bildmodelle auf dem Gerät ausführt. Sie ist kostenlos ladbar mit In-App-Käufen und nicht quelloffen. Der Test behandelt Modelle, Anforderungen, Preise und Datenschutz.",
    "metaDescription": "Lekh AI führt Chat-, Vision- und Bildmodelle auf iPhone und iPad aus, mit Sprache, Siri und lokalem API-Server. Kostenlos mit In-App-Käufen. Anforderungen, Preise und Datenschutz geprüft.",
    "twitterDescription": "Lekh AI im Test: Offline-KI-Chat, Bildwerkzeuge und lokaler API-Server auf iPhone und iPad. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Menschen mit iPhone oder iPad, die KI-Chat, Bildwerkzeuge und Sprache ohne Konto auf dem Gerät nutzen wollen und vor der Installation Anforderungen, Preisangaben und Datenschutzaussagen kennen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lekh ai review",
    "targetKeywords": [
      "lekh ai test",
      "lekh ai iphone",
      "lekh ai offline",
      "lekh ai local ai studio",
      "lekh ai preise"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lekh AI ist eine iPhone- und iPad-App, die KI-Chat-, Vision- und Bildmodelle auf dem Gerät ausführt, und laut Anbieter nach dem Modell-Download offline funktioniert.** Die App ist nicht quelloffen und kostenlos ladbar, mit In-App-Käufen. Der Test beruht auf dem App-Store-Eintrag und den Seiten des Anbieters, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt Lekh AI KI-Modelle auf meinem iPhone aus?",
        "answer": "Laut Anbieter ja: Die Datenschutzerklärung sagt, dass die gesamte KI-Verarbeitung auf dem Gerät stattfindet, ohne Cloud-API-Aufrufe für KI-Funktionen. Sie laden die Modelle herunter, die je 5 bis 15 GB brauchen; der Eintrag empfiehlt ein iPhone 13 oder neuer mit mindestens 6 GB RAM.",
        "bullets": [
          "Kostenlos ladbar; der App Store nennt In-App-Käufe, darunter ein Monatsabo für 0,99 $ und eine Lifetime-Option.",
          "Benötigt iOS oder iPadOS 18.0 oder neuer; die App selbst ist vor jedem Modell etwa 1,7 GB groß.",
          "Gelesene aktuelle Version: 8.2, aktualisiert am 2. November 2026."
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
        "label": "Lekh AI holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-lekh-ai"
      },
      {
        "label": "KI und Grenzen",
        "anchor": "ai-and-limits"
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
            "text": "Lekh AI ist eine iPhone- und iPad-App, die Chat-, Vision- und Bildmodelle auf dem Gerät ausführt und sie auch für andere Geräte im Netzwerk bereitstellen kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden ein Modell wie Gemma, Qwen oder Llama herunter, chatten, hängen Bilder und Dokumente an, erzeugen Bilder oder sprechen per Stimme damit. Ein lokaler Servermodus lässt andere Geräte in Ihrem WLAN die Modelle aufrufen."
          }
        ],
        "items": [
          "Kosten: kostenlos ladbar; der App Store nennt In-App-Käufe (Monatsabo 0,99 $, Lifetime).",
          "Modelle: Gemma-, Qwen-, Llama- und OpenELM-Downloads für den Chat sowie Stable-Diffusion-Modelle für Bilder, laut Eintrag.",
          "Anforderungen: iOS oder iPadOS 18.0 oder neuer; empfohlen ist ein iPhone 13 oder neuer mit mindestens 6 GB RAM.",
          "Nicht quelloffen: Es wurde kein Repository gefunden, und der Eintrag nennt keine Lizenz.",
          "Gelesene aktuelle Version: 8.2, aktualisiert am 2. November 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Lekh AI bekommen",
        "content": [
          "**Laden Sie Lekh AI aus dem App Store für iPhone und iPad.** Ein Quellcode-Repository, eine Android-Version oder ein Eintrag im Mac App Store wurde nicht gefunden."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "App Store",
            "Link": "[Lekh AI im App Store](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953)"
          },
          {
            "Angebot": "Website",
            "Link": "[kailalabs.com](https://kailalabs.com)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung von Kaila Labs](https://kailalabs.com/privacy-policy/)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen von Kaila Labs](https://kailalabs.com/terms/)"
          }
        ],
        "note": "Der App Store nennt als Verkäufer Kaila Consulting Inc.; die Entwickler-Website heißt Kaila Labs. Die App hat nichts mit der Diagramm-App „Lekh: Diagram & Flowchart App“ zu tun."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Lekh AI"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Lekh AI": "8.2"
          },
          {
            "Merkmal": "Aktualisiert",
            "Lekh AI": "2. November 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Lekh AI": "Nicht quelloffen"
          },
          {
            "Merkmal": "Plattform",
            "Lekh AI": "iPhone und iPad (iOS 18.0+)"
          },
          {
            "Merkmal": "Preis",
            "Lekh AI": "Kostenlos; In-App-Käufe"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Lekh AI": "In der App heruntergeladen"
          },
          {
            "Merkmal": "Hersteller",
            "Lekh AI": "Kaila Consulting Inc. (Kaila Labs)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lekh-ai",
        "title": "Was Lekh AI kann",
        "content": [
          "**Lekh AI ist eine Chat-App, die offene Modelle herunterlädt und auf dem Handy ausführt.** Der Eintrag nennt Downloads von Gemma 3, Qwen, Llama 3.2 und OpenELM, Vision-Modelle für Fragen zu Bildern sowie Chat mit angehängten Dokumenten und Bildern.",
          "**Über den Chat hinaus beschreibt der Eintrag Bilderzeugung mit Stable-Diffusion-Modellen, Foto-Werkzeuge, einen E-Book-Reader und Sprach-Chat.** Zu den Bildwerkzeugen gehören Objektentfernung, Foto-Kolorierung und Foto-zu-3D; der Sprach-Chat nutzt Kokoro-Sprachausgabe, und Siri- und Kurzbefehle-Aktionen sind aufgeführt.",
          "Laut den Versionshinweisen kam mit Version 8.2 ein Katalog größerer Mixture-of-Experts-Modelle mit bis zu 35 Milliarden Parametern hinzu, die benötigte Teile während des Laufs aus dem Speicher laden, sowie Unterstützung für das Apple-Intelligence-Modell ab iOS 26."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "KI und Grenzen",
        "content": [
          "**Lekh AI lädt seine Modelle in die App, und laut Eintrag laufen Chat, Bilderzeugung und Vision auf dem Gerät.** Größere Modelle brauchen mehr Speicher und Arbeitsspeicher als das empfohlene Minimum."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Chat-Modelle",
            "Laut Projekt": "Gemma 3, Qwen, Llama 3.2, OpenELM",
            "Grenze": "5 bis 15 GB Speicher pro Modell"
          },
          {
            "Punkt": "Große Modelle",
            "Laut Projekt": "Mixture-of-Experts-Modelle bis 35B (8.2)",
            "Grenze": "Von PromptQuorum nicht getestet"
          },
          {
            "Punkt": "Bildwerkzeuge",
            "Laut Projekt": "Stable Diffusion 1.5 und SDXL, Hochskalieren",
            "Grenze": "Tempo hängt vom Gerät ab"
          },
          {
            "Punkt": "Lokaler API-Server",
            "Laut Projekt": "REST-API für Geräte im Netzwerk",
            "Grenze": "Braucht Zugriff aufs lokale Netz"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Anbieter erhebt Lekh AI nichts und führt die gesamte KI-Verarbeitung auf dem Gerät aus.** PromptQuorum hat die Datenschutzerklärung (zuletzt aktualisiert am 28. Oktober 2025) am 22. Dezember 2026 gelesen und den Netzwerkverkehr nicht geprüft."
        ],
        "items": [
          "Die Erklärung sagt: „100% of AI processing occurs locally on your device“, ohne Cloud-API-Aufrufe für KI-Funktionen, ohne Analyse und ohne Tracking.",
          "Die optionale iCloud-Synchronisierung legt Unterhaltungen in Ihrem privaten iCloud-Konto ab; laut Erklärung hat der Anbieter darauf keinen Zugriff, und sie lässt sich abschalten.",
          "Face ID oder Touch ID können die App schützen; Berechtigungen für Kamera, Fotos, Mikrofon, Spracherkennung, Siri und lokales Netzwerk werden nur für die jeweilige Funktion angefragt.",
          "Die Erklärung nennt Ontario, Kanada als anwendbares Recht, die Nutzungsbedingungen dagegen Kalifornien, USA."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lekh AI im Vergleich",
        "content": [
          "Diese iPhone-Apps stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Lekh AI",
            "Wählen, wenn": "Sie wollen Chat, Bildwerkzeuge und lokalen Server in einer iPhone- und iPad-App",
            "Preis": "Kostenlos; In-App-Käufe"
          },
          {
            "Tool": "[Locally AI](/de/power-local-llm/locally-ai-review)",
            "Wählen, wenn": "Sie wollen eine kostenlose On-Device-Chat-App, die auch auf dem Mac läuft",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)",
            "Wählen, wenn": "Sie wollen einen kostenlosen Client für lokale Modelle auf iPhone und Android",
            "Preis": "Kostenlos"
          },
          {
            "Tool": "[Private LLM](/de/power-local-llm/private-llm-review)",
            "Wählen, wenn": "Sie wollen eine kostenpflichtige App für lokale Modelle auf iPhone und Mac",
            "Preis": "Kostenpflichtig"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Lekh AI kostenlos?",
            "a": "Der App Store führt Lekh AI als kostenlos ladbar, mit In-App-Käufen, darunter ein Monatsabo für 0,99 $ und eine Lifetime-Option (Stand 22. Dezember 2026). Der Eintragstext sagt zugleich „no subscriptions“, und die Datenschutzerklärung nennt die App einen Einmalkauf; prüfen Sie daher die Bezahlschranke in der App, bevor Sie sich auf eine Angabe verlassen. Preise in US-Dollar; die Preise in Deutschland können abweichen."
          },
          {
            "q": "Funktioniert Lekh AI offline?",
            "a": "Laut Anbieter funktioniert die App nach dem ersten Modell-Download vollständig offline. PromptQuorum hat das nicht getestet."
          },
          {
            "q": "Ist Lekh AI quelloffen?",
            "a": "Es wurde kein Repository gefunden, und weder der App-Store-Eintrag noch die Website des Anbieters nennt eine Lizenz."
          },
          {
            "q": "Gibt es eine Mac- oder Android-Version?",
            "a": "Der App-Store-Eintrag gilt für iPhone und iPad. Die Datenschutzerklärung beschreibt zusätzlich eine eigene App „Lekh AI Mac“, die PromptQuorum am 22. Dezember 2026 in einer Suche im Mac App Store nicht gefunden hat. Eine Android-Version wurde nicht gefunden."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Lekh AI passt zu Menschen mit iPhone oder iPad, die Chat auf dem Gerät, Bildwerkzeuge und einen lokalen API-Server in einer App wollen und eine nicht quelloffene App akzeptieren, die kostenlos ladbar ist und In-App-Käufe hat.",
          "Die Vorbehalte: Die Modelle sind groß, Eintrag und Datenschutzerklärung formulieren den Preis unterschiedlich, die Dokumente des Anbieters nennen zwei anwendbare Rechte, und PromptQuorum hat keine Funktion getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[App-Store-Eintrag](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953) — Version 8.2, Preis, In-App-Käufe, Anforderungen und Funktionen.",
          "[Kaila Labs](https://kailalabs.com) — Website des Herstellers.",
          "[Datenschutzerklärung](https://kailalabs.com/privacy-policy/) — Datenverarbeitung und Verarbeitung auf dem Gerät.",
          "[Nutzungsbedingungen](https://kailalabs.com/terms/) — Nutzungsbedingungen und anwendbares Recht."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Die besten lokalen KI-Apps für das iPhone](/de/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone-Apps nebeneinander.",
          "[Lokale KI-Chat-Assistenten im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — Chat- und Assistenten-Apps nebeneinander.",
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
    "heroImage": "/images/lekh-ai-review-hero-es.webp",
    "title": "Reseña de Lekh AI: chat de IA en el dispositivo, herramientas de imagen y servidor de API local para iPhone y iPad",
    "seoTitle": "Reseña de Lekh AI: chat de IA sin conexión en iPhone y iPad",
    "intro": "Lekh AI es una app para iPhone y iPad de Kaila Consulting Inc. que ejecuta en el dispositivo modelos de lenguaje, visión e imagen descargables. Se descarga gratis, con compras integradas, y es de código cerrado. Esta reseña cubre modelos, requisitos, precios y privacidad.",
    "metaDescription": "Lekh AI ejecuta modelos de chat, visión e imagen en iPhone y iPad, con voz, Siri y servidor de API local. Gratis con compras integradas. Requisitos, precios y privacidad revisados.",
    "twitterDescription": "Reseña de Lekh AI: chat de IA sin conexión, herramientas de imagen y servidor de API local en iPhone y iPad. Fuentes revisadas, sin prueba práctica.",
    "audience": "Personas con iPhone o iPad que quieren chat de IA, herramientas de imagen y voz en el dispositivo sin cuenta, y que quieren conocer los requisitos, la redacción del precio y las afirmaciones de privacidad antes de instalar.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lekh ai review",
    "targetKeywords": [
      "reseña lekh ai",
      "lekh ai iphone",
      "lekh ai sin conexión",
      "lekh ai local ai studio",
      "lekh ai precio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lekh AI es una app para iPhone y iPad que ejecuta modelos de chat, visión e imagen en el dispositivo, y según el proveedor funciona sin conexión tras descargar el modelo.** La app es de código cerrado y se descarga gratis, con compras integradas. Esta reseña se basa en la ficha de la App Store y en las páginas del proveedor, no en una prueba práctica.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Lekh AI ejecuta los modelos de IA en mi iPhone?",
        "answer": "Según el proveedor, sí: su política de privacidad dice que todo el procesamiento de IA ocurre en el dispositivo, sin llamadas a una API en la nube para las funciones de IA. Descargas los modelos, que ocupan de 5 a 15 GB cada uno, y la ficha recomienda un iPhone 13 o posterior con 6 GB de RAM o más.",
        "bullets": [
          "Descarga gratuita; la App Store lista compras integradas, entre ellas una suscripción mensual de 0,99 $ y una opción Lifetime.",
          "Requiere iOS o iPadOS 18.0 o posterior; la app ocupa unos 1,7 GB antes de cualquier modelo.",
          "Última versión leída: 8.2, actualizada el 2 de noviembre de 2026."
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
        "label": "Obtener Lekh AI",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-lekh-ai"
      },
      {
        "label": "IA y límites",
        "anchor": "ai-and-limits"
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
            "text": "Lekh AI es una app para iPhone y iPad que ejecuta modelos de chat, visión e imagen en el dispositivo y también puede ofrecerlos a otros dispositivos de tu red."
          },
          {
            "type": "plain-terms",
            "text": "Descargas un modelo como Gemma, Qwen o Llama y luego chateas, adjuntas imágenes y documentos, generas imágenes o hablas con él por voz. Un modo de servidor local permite que otros dispositivos de tu Wi-Fi llamen a los modelos."
          }
        ],
        "items": [
          "Coste: descarga gratuita; la App Store lista compras integradas (suscripción mensual de 0,99 $, Lifetime).",
          "Modelos: descargas de Gemma, Qwen, Llama y OpenELM para el chat, más modelos Stable Diffusion para imágenes, según la ficha.",
          "Requisitos: iOS o iPadOS 18.0 o posterior; se recomienda un iPhone 13 o posterior con 6 GB de RAM o más.",
          "Código cerrado: no se encontró ningún repositorio y la ficha no indica licencia.",
          "Última versión leída: 8.2, actualizada el 2 de noviembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Lekh AI",
        "content": [
          "**Consigue Lekh AI en la App Store para iPhone y iPad.** No se encontró repositorio de código, versión para Android ni ficha en la Mac App Store."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "App Store",
            "Enlace": "[Lekh AI en la App Store](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953)"
          },
          {
            "Elemento": "Sitio web",
            "Enlace": "[kailalabs.com](https://kailalabs.com)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de Kaila Labs](https://kailalabs.com/privacy-policy/)"
          },
          {
            "Elemento": "Términos",
            "Enlace": "[Términos de Kaila Labs](https://kailalabs.com/terms/)"
          }
        ],
        "note": "La App Store indica como vendedor a Kaila Consulting Inc.; el sitio del desarrollador es Kaila Labs. La app no tiene relación con la app de diagramas «Lekh: Diagram & Flowchart App»."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Lekh AI"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Lekh AI": "8.2"
          },
          {
            "Atributo": "Actualizada",
            "Lekh AI": "2 de noviembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Lekh AI": "Código cerrado"
          },
          {
            "Atributo": "Plataforma",
            "Lekh AI": "iPhone y iPad (iOS 18.0+)"
          },
          {
            "Atributo": "Precio",
            "Lekh AI": "Gratis; compras integradas"
          },
          {
            "Atributo": "Modelos locales",
            "Lekh AI": "Se descargan en la app"
          },
          {
            "Atributo": "Creador",
            "Lekh AI": "Kaila Consulting Inc. (Kaila Labs)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lekh-ai",
        "title": "Qué hace Lekh AI",
        "content": [
          "**Lekh AI es una app de chat que descarga modelos abiertos y los ejecuta en el móvil.** La ficha menciona descargas de Gemma 3, Qwen, Llama 3.2 y OpenELM, modelos de visión para preguntas sobre imágenes y chat con documentos e imágenes adjuntos.",
          "**Además del chat, la ficha describe generación de imágenes con modelos Stable Diffusion, herramientas de edición de fotos, un lector de libros electrónicos y chat de voz.** Las herramientas de imagen incluyen borrado de objetos, coloreado de fotos y foto a 3D; el chat de voz usa síntesis de voz Kokoro, y se listan acciones de Siri y Atajos.",
          "Según las notas de la versión, la 8.2 añadió un catálogo de modelos de mezcla de expertos más grandes, de hasta 35 000 millones de parámetros, que cargan desde el almacenamiento las partes que necesitan mientras se ejecutan, y compatibilidad con el modelo de Apple Intelligence en iOS 26 y posterior."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA y límites",
        "content": [
          "**Lekh AI descarga sus modelos en la app, y según la ficha el chat, la generación de imágenes y la visión se ejecutan en el dispositivo.** Los modelos más grandes necesitan más almacenamiento y memoria que el mínimo recomendado."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Modelos de chat",
            "Según el proyecto": "Gemma 3, Qwen, Llama 3.2, OpenELM",
            "Límite": "De 5 a 15 GB por modelo"
          },
          {
            "Elemento": "Modelos grandes",
            "Según el proyecto": "Mezcla de expertos de hasta 35B (8.2)",
            "Límite": "No probado por PromptQuorum"
          },
          {
            "Elemento": "Herramientas de imagen",
            "Según el proyecto": "Stable Diffusion 1.5 y SDXL, ampliación",
            "Límite": "La velocidad depende del equipo"
          },
          {
            "Elemento": "Servidor de API local",
            "Según el proyecto": "API REST para dispositivos de tu red",
            "Límite": "Requiere acceso a la red local"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proveedor, Lekh AI no recopila nada y ejecuta todo el procesamiento de IA en el dispositivo.** PromptQuorum leyó la política de privacidad (última actualización: 28 de octubre de 2025) el 22 de diciembre de 2026 y no inspeccionó el tráfico de red."
        ],
        "items": [
          "La política dice: «100% of AI processing occurs locally on your device», sin llamadas a una API en la nube para funciones de IA, sin analítica y sin seguimiento.",
          "La sincronización opcional con iCloud guarda las conversaciones en tu cuenta privada de iCloud; según la política, el proveedor no tiene acceso a ellas y puede desactivarse.",
          "Face ID o Touch ID pueden proteger la app; los permisos de cámara, fototeca, micrófono, reconocimiento de voz, Siri y red local se piden solo para la función correspondiente.",
          "La política indica Ontario, Canadá, como ley aplicable, mientras que los términos indican California, Estados Unidos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lekh AI frente a alternativas",
        "content": [
          "Estas apps de iPhone también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Lekh AI",
            "Elígela cuando": "Quieres chat, herramientas de imagen y servidor local en una app para iPhone y iPad",
            "Precio": "Gratis; compras integradas"
          },
          {
            "Herramienta": "[Locally AI](/es/power-local-llm/locally-ai-review)",
            "Elígela cuando": "Quieres una app de chat gratuita en el dispositivo que también funciona en Mac",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)",
            "Elígela cuando": "Quieres un cliente gratuito de modelos locales para iPhone y Android",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Private LLM](/es/power-local-llm/private-llm-review)",
            "Elígela cuando": "Quieres una app de pago de modelos locales para iPhone y Mac",
            "Precio": "De pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Lekh AI es gratis?",
            "a": "La App Store lista Lekh AI como descarga gratuita, con compras integradas que incluyen una suscripción mensual de 0,99 $ y una opción Lifetime, según lo leído el 22 de diciembre de 2026. El texto de la ficha dice además «no subscriptions» y la política de privacidad habla de una compra única, así que revisa la pantalla de pago dentro de la app antes de fiarte de cualquiera de los dos. Los precios en tu país pueden variar según impuestos locales."
          },
          {
            "q": "¿Lekh AI funciona sin conexión?",
            "a": "Según el proveedor, funciona totalmente sin conexión después de la descarga inicial del modelo. PromptQuorum no lo probó."
          },
          {
            "q": "¿Lekh AI es de código abierto?",
            "a": "No se encontró ningún repositorio, y ni la ficha de la App Store ni el sitio del proveedor indican una licencia."
          },
          {
            "q": "¿Hay versión para Mac o Android?",
            "a": "La ficha de la App Store cubre iPhone y iPad. La política de privacidad describe además una app aparte, «Lekh AI Mac», que PromptQuorum no encontró en una búsqueda en la Mac App Store el 22 de diciembre de 2026. No se encontró versión para Android."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Lekh AI encaja con quien tiene iPhone o iPad y quiere chat en el dispositivo, herramientas de imagen y un servidor de API local en una sola app, y acepta una app de código cerrado con descarga gratuita y compras integradas.",
          "Las reservas: los modelos son grandes, la ficha y la política de privacidad redactan el precio de forma distinta, los documentos del proveedor indican dos leyes aplicables y PromptQuorum no probó ninguna función."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Ficha de la App Store](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953) — versión 8.2, precio, compras integradas, requisitos y funciones.",
          "[Kaila Labs](https://kailalabs.com) — sitio del creador.",
          "[Política de privacidad](https://kailalabs.com/privacy-policy/) — tratamiento de datos y procesamiento en el dispositivo.",
          "[Términos](https://kailalabs.com/terms/) — condiciones de servicio y ley aplicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Las mejores apps de IA local para iPhone](/es/power-local-llm/best-local-llm-apps-iphone-2026) — apps de iPhone una al lado de otra.",
          "[Asistentes de chat de IA local comparados](/es/power-local-llm/local-llm-chat-assistants-compared) — apps de chat y asistentes una al lado de otra.",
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
    "heroImage": "/images/lekh-ai-review-hero-fr.webp",
    "title": "Test de Lekh AI : chat IA sur l’appareil, outils d’image et serveur d’API local pour iPhone et iPad",
    "seoTitle": "Test de Lekh AI : chat IA hors ligne sur iPhone et iPad",
    "intro": "Lekh AI est une application pour iPhone et iPad de Kaila Consulting Inc. qui exécute sur l’appareil des modèles de langage, de vision et d’image téléchargeables. Elle se télécharge gratuitement, avec des achats intégrés, et son code est fermé. Ce test couvre les modèles, la configuration requise, les prix et la confidentialité.",
    "metaDescription": "Lekh AI exécute des modèles de chat, de vision et d’image sur iPhone et iPad, avec voix, Siri et serveur d’API local. Gratuit avec achats intégrés. Configuration, prix et confidentialité vérifiés.",
    "twitterDescription": "Test de Lekh AI : chat IA hors ligne, outils d’image et serveur d’API local sur iPhone et iPad. Sources vérifiées, sans test pratique.",
    "audience": "Les personnes qui ont un iPhone ou un iPad, veulent un chat IA, des outils d’image et la voix sur l’appareil sans compte, et souhaitent connaître la configuration requise, la formulation des prix et les affirmations de confidentialité avant d’installer.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lekh ai review",
    "targetKeywords": [
      "test lekh ai",
      "lekh ai iphone",
      "lekh ai hors ligne",
      "lekh ai local ai studio",
      "lekh ai prix"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lekh AI est une application pour iPhone et iPad qui exécute des modèles de chat, de vision et d’image sur l’appareil et, selon l’éditeur, fonctionne hors ligne après le téléchargement du modèle.** L’application est à code fermé et se télécharge gratuitement, avec des achats intégrés. Ce test repose sur la fiche de l’App Store et les pages de l’éditeur, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Lekh AI exécute-t-elle les modèles d’IA sur mon iPhone ?",
        "answer": "Selon l’éditeur, oui : sa politique de confidentialité indique que tout le traitement IA se fait sur l’appareil, sans appel à une API cloud pour les fonctions d’IA. Vous téléchargez les modèles, qui occupent de 5 à 15 Go chacun, et la fiche recommande un iPhone 13 ou plus récent avec 6 Go de RAM ou plus.",
        "bullets": [
          "Téléchargement gratuit ; l’App Store liste des achats intégrés, dont un abonnement mensuel à 0,99 $ et une option Lifetime.",
          "Nécessite iOS ou iPadOS 18.0 ou ultérieur ; l’application pèse environ 1,7 Go avant tout modèle.",
          "Dernière version lue : 8.2, mise à jour le 2 novembre 2026."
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
        "label": "Obtenir Lekh AI",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-lekh-ai"
      },
      {
        "label": "IA et limites",
        "anchor": "ai-and-limits"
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
            "text": "Lekh AI est une application pour iPhone et iPad qui exécute des modèles de chat, de vision et d’image sur l’appareil et peut aussi les proposer à d’autres appareils de votre réseau."
          },
          {
            "type": "plain-terms",
            "text": "Vous téléchargez un modèle comme Gemma, Qwen ou Llama, puis vous discutez, joignez des images et des documents, générez des images ou parlez-lui à voix haute. Un mode serveur local permet à d’autres appareils de votre Wi-Fi d’appeler les modèles."
          }
        ],
        "items": [
          "Coût : téléchargement gratuit ; l’App Store liste des achats intégrés (abonnement mensuel 0,99 $, Lifetime).",
          "Modèles : téléchargements Gemma, Qwen, Llama et OpenELM pour le chat, plus des modèles Stable Diffusion pour les images, selon la fiche.",
          "Configuration : iOS ou iPadOS 18.0 ou ultérieur ; un iPhone 13 ou plus récent avec 6 Go de RAM ou plus est recommandé.",
          "Code fermé : aucun dépôt n’a été trouvé et la fiche n’indique pas de licence.",
          "Dernière version lue : 8.2, mise à jour le 2 novembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Lekh AI",
        "content": [
          "**Téléchargez Lekh AI depuis l’App Store pour iPhone et iPad.** Aucun dépôt de code, version Android ni fiche sur le Mac App Store n’a été trouvé."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "App Store",
            "Lien": "[Lekh AI sur l’App Store](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953)"
          },
          {
            "Élément": "Site web",
            "Lien": "[kailalabs.com](https://kailalabs.com)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité de Kaila Labs](https://kailalabs.com/privacy-policy/)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions de Kaila Labs](https://kailalabs.com/terms/)"
          }
        ],
        "note": "L’App Store indique Kaila Consulting Inc. comme vendeur ; le site du développeur est Kaila Labs. L’application n’a aucun rapport avec l’application de diagrammes « Lekh: Diagram & Flowchart App »."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Lekh AI"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Lekh AI": "8.2"
          },
          {
            "Critère": "Mise à jour",
            "Lekh AI": "2 novembre 2026"
          },
          {
            "Critère": "Licence",
            "Lekh AI": "Code fermé"
          },
          {
            "Critère": "Plateforme",
            "Lekh AI": "iPhone et iPad (iOS 18.0+)"
          },
          {
            "Critère": "Prix",
            "Lekh AI": "Gratuit ; achats intégrés"
          },
          {
            "Critère": "Modèles locaux",
            "Lekh AI": "Téléchargés dans l’application"
          },
          {
            "Critère": "Éditeur",
            "Lekh AI": "Kaila Consulting Inc. (Kaila Labs)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lekh-ai",
        "title": "Ce que fait Lekh AI",
        "content": [
          "**Lekh AI est une application de chat qui télécharge des modèles ouverts et les exécute sur le téléphone.** La fiche cite des téléchargements de Gemma 3, Qwen, Llama 3.2 et OpenELM, des modèles de vision pour poser des questions sur des images, et un chat avec documents et images joints.",
          "**Au-delà du chat, la fiche décrit la génération d’images avec des modèles Stable Diffusion, des outils de retouche photo, un lecteur de livres numériques et un chat vocal.** Les outils d’image comprennent la suppression d’objets, la colorisation de photos et la conversion photo vers 3D ; le chat vocal utilise la synthèse vocale Kokoro, et des actions Siri et Raccourcis sont listées.",
          "Selon les notes de version, la 8.2 a ajouté un catalogue de modèles à mélange d’experts plus grands, jusqu’à 35 milliards de paramètres, qui chargent depuis le stockage les parties dont ils ont besoin pendant l’exécution, ainsi que la prise en charge du modèle Apple Intelligence à partir d’iOS 26."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA et limites",
        "content": [
          "**Lekh AI télécharge ses modèles dans l’application, et selon la fiche, le chat, la génération d’images et la vision s’exécutent sur l’appareil.** Les modèles plus grands demandent plus de stockage et de mémoire que le minimum recommandé."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Modèles de chat",
            "Selon le projet": "Gemma 3, Qwen, Llama 3.2, OpenELM",
            "Limite": "5 à 15 Go par modèle"
          },
          {
            "Élément": "Grands modèles",
            "Selon le projet": "Mélange d’experts jusqu’à 35B (8.2)",
            "Limite": "Non testé par PromptQuorum"
          },
          {
            "Élément": "Outils d’image",
            "Selon le projet": "Stable Diffusion 1.5 et SDXL, agrandissement",
            "Limite": "Vitesse selon l’appareil"
          },
          {
            "Élément": "Serveur d’API local",
            "Selon le projet": "API REST pour les appareils du réseau",
            "Limite": "Accès au réseau local requis"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon l’éditeur, Lekh AI ne collecte rien et exécute tout le traitement IA sur l’appareil.** PromptQuorum a lu la politique de confidentialité (dernière mise à jour : 28 octobre 2025) le 22 décembre 2026 et n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "La politique indique : « 100% of AI processing occurs locally on your device », sans appel à une API cloud pour les fonctions d’IA, sans analyse et sans suivi.",
          "La synchronisation iCloud facultative stocke les conversations dans votre compte iCloud privé ; selon la politique, l’éditeur n’y a pas accès et elle peut être désactivée.",
          "Face ID ou Touch ID peuvent protéger l’application ; les autorisations pour l’appareil photo, la photothèque, le micro, la reconnaissance vocale, Siri et le réseau local ne sont demandées que pour la fonction concernée.",
          "La politique désigne l’Ontario, au Canada, comme droit applicable, tandis que les conditions désignent la Californie, aux États-Unis."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lekh AI face aux alternatives",
        "content": [
          "Ces applications pour iPhone figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Lekh AI",
            "À choisir si": "Vous voulez chat, outils d’image et serveur local dans une application iPhone et iPad",
            "Prix": "Gratuit ; achats intégrés"
          },
          {
            "Outil": "[Locally AI](/fr/power-local-llm/locally-ai-review)",
            "À choisir si": "Vous voulez une application de chat gratuite sur l’appareil, disponible aussi sur Mac",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)",
            "À choisir si": "Vous voulez un client gratuit de modèles locaux pour iPhone et Android",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Private LLM](/fr/power-local-llm/private-llm-review)",
            "À choisir si": "Vous voulez une application payante de modèles locaux pour iPhone et Mac",
            "Prix": "Payant"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Lekh AI est-elle gratuite ?",
            "a": "L’App Store présente Lekh AI comme gratuite au téléchargement, avec des achats intégrés dont un abonnement mensuel à 0,99 $ et une option Lifetime, d’après la lecture du 22 décembre 2026. Le texte de la fiche dit aussi « no subscriptions » et la politique de confidentialité parle d’un achat unique ; vérifiez donc l’écran de paiement dans l’application avant de vous fier à l’un ou à l’autre. Prix en dollars US ; les prix en France peuvent varier."
          },
          {
            "q": "Lekh AI fonctionne-t-elle hors ligne ?",
            "a": "Selon l’éditeur, elle fonctionne entièrement hors ligne après le premier téléchargement du modèle. PromptQuorum ne l’a pas testé."
          },
          {
            "q": "Lekh AI est-elle open source ?",
            "a": "Aucun dépôt n’a été trouvé, et ni la fiche de l’App Store ni le site de l’éditeur n’indiquent de licence."
          },
          {
            "q": "Existe-t-il une version Mac ou Android ?",
            "a": "La fiche de l’App Store couvre l’iPhone et l’iPad. La politique de confidentialité décrit aussi une application distincte, « Lekh AI Mac », que PromptQuorum n’a pas trouvée dans une recherche sur le Mac App Store le 22 décembre 2026. Aucune version Android n’a été trouvée."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Lekh AI convient aux personnes qui ont un iPhone ou un iPad et veulent chat sur l’appareil, outils d’image et serveur d’API local dans une seule application, et qui acceptent une application à code fermé, gratuite au téléchargement avec achats intégrés.",
          "Les réserves : les modèles sont volumineux, la fiche et la politique de confidentialité formulent le prix différemment, les documents de l’éditeur désignent deux droits applicables, et PromptQuorum n’a testé aucune fonction."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Fiche de l’App Store](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953) — version 8.2, prix, achats intégrés, configuration et fonctions.",
          "[Kaila Labs](https://kailalabs.com) — site de l’éditeur.",
          "[Politique de confidentialité](https://kailalabs.com/privacy-policy/) — traitement des données et traitement sur l’appareil.",
          "[Conditions](https://kailalabs.com/terms/) — conditions d’utilisation et droit applicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Meilleures applications d’IA locale pour iPhone](/fr/power-local-llm/best-local-llm-apps-iphone-2026) — applications iPhone côte à côte.",
          "[Assistants de chat IA locaux comparés](/fr/power-local-llm/local-llm-chat-assistants-compared) — applications de chat et d’assistants côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — plus d’outils d’IA locale."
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
    "heroImage": "/images/lekh-ai-review-hero-ja.webp",
    "title": "Lekh AIレビュー：iPhone・iPadで動くオンデバイスAIチャット、画像ツール、ローカルAPIサーバー",
    "seoTitle": "Lekh AIレビュー：iPhone・iPadのオフラインAIチャット",
    "intro": "Lekh AIは、Kaila Consulting Inc.が提供するiPhone・iPad向けアプリで、ダウンロードした言語・ビジョン・画像モデルを端末上で実行します。ダウンロードは無料でアプリ内課金があり、ソースコードは非公開です。本レビューでは、モデル、動作要件、価格、プライバシーを扱います。",
    "metaDescription": "Lekh AIはiPhone・iPad上でチャット、ビジョン、画像モデルを実行し、音声、Siri、ローカルAPIサーバーにも対応。無料（アプリ内課金あり）。動作要件、価格、プライバシーを確認しました。",
    "twitterDescription": "Lekh AIレビュー：iPhone・iPadで使えるオフラインAIチャット、画像ツール、ローカルAPIサーバー。情報源は確認済みですが、実機テストはしていません。",
    "audience": "アカウントなしで、AIチャット、画像ツール、音声を端末上で使いたいiPhone・iPadユーザーで、インストール前に動作要件、価格の表記、プライバシーに関する主張を知りたい方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lekh ai review",
    "targetKeywords": [
      "lekh ai レビュー",
      "lekh ai iphone",
      "lekh ai オフライン",
      "lekh ai local ai studio",
      "lekh ai 価格"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lekh AIは、チャット、ビジョン、画像のAIモデルを端末上で実行するiPhone・iPad向けアプリで、提供元によればモデルのダウンロード後はオフラインで動作します。**ソースコードは非公開で、ダウンロードは無料、アプリ内課金があります。本レビューはApp Storeの掲載情報と提供元のページに基づいており、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Lekh AIはiPhone上でAIモデルを実行しますか？",
        "answer": "提供元によれば、はい。プライバシーポリシーには、AI処理はすべて端末上で行われ、AI機能のためのクラウドAPI呼び出しはないと書かれています。モデルは1つあたり5〜15GBをダウンロードし、掲載情報ではiPhone 13以降でRAM 6GB以上が推奨されています。",
        "bullets": [
          "ダウンロードは無料で、App Storeには月額サブスクリプション0.99ドルとLifetimeを含むアプリ内課金が表示されています。",
          "iOSまたはiPadOS 18.0以降が必要で、アプリ本体はモデル追加前でも約1.7GBです。",
          "確認した最新バージョン：8.2（2026年11月2日更新）。"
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
        "label": "Lekh AIの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-lekh-ai"
      },
      {
        "label": "AIと制約",
        "anchor": "ai-and-limits"
      },
      {
        "label": "プライバシーと制約",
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
            "text": "Lekh AIは、チャット、ビジョン、画像のモデルを端末上で実行し、同じネットワーク上の他の端末にも提供できるiPhone・iPad向けアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "GemmaやQwen、Llamaなどのモデルをダウンロードし、チャット、画像や文書の添付、画像生成、音声での会話ができます。ローカルサーバーモードでは、同じWi-Fi上の他の端末からモデルを呼び出せます。"
          }
        ],
        "items": [
          "費用：ダウンロードは無料で、App Storeにはアプリ内課金（月額サブスクリプション0.99ドル、Lifetime）が表示されています。",
          "モデル：掲載情報によると、チャット用にGemma、Qwen、Llama、OpenELMをダウンロードでき、画像用にはStable Diffusionモデルがあります。",
          "動作要件：iOSまたはiPadOS 18.0以降。iPhone 13以降でRAM 6GB以上が推奨されています。",
          "ソースコード非公開：リポジトリは見つからず、掲載情報にもライセンスの記載はありません。",
          "確認した最新バージョン：8.2（2026年11月2日更新）。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Lekh AIを入手する",
        "content": [
          "**Lekh AIはiPhone・iPad向けのApp Storeから入手できます。**ソースコードのリポジトリ、Android版、Mac App Storeの掲載は見つかりませんでした。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "App Store",
            "リンク": "[App StoreのLekh AI](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953)"
          },
          {
            "項目": "公式サイト",
            "リンク": "[kailalabs.com](https://kailalabs.com)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Kaila Labsのプライバシーポリシー](https://kailalabs.com/privacy-policy/)"
          },
          {
            "項目": "利用規約",
            "リンク": "[Kaila Labsの利用規約](https://kailalabs.com/terms/)"
          }
        ],
        "note": "App Storeの販売元はKaila Consulting Inc.で、開発元のサイトはKaila Labsです。ダイアグラムアプリ「Lekh: Diagram & Flowchart App」とは無関係です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Lekh AI"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Lekh AI": "8.2"
          },
          {
            "項目": "更新日",
            "Lekh AI": "2026年11月2日"
          },
          {
            "項目": "ライセンス",
            "Lekh AI": "ソースコード非公開"
          },
          {
            "項目": "対応",
            "Lekh AI": "iPhone・iPad（iOS 18.0以降）"
          },
          {
            "項目": "料金",
            "Lekh AI": "無料（アプリ内課金あり）"
          },
          {
            "項目": "ローカルモデル",
            "Lekh AI": "アプリ内でダウンロード"
          },
          {
            "項目": "提供元",
            "Lekh AI": "Kaila Consulting Inc.（Kaila Labs）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lekh-ai",
        "title": "Lekh AIでできること",
        "content": [
          "**Lekh AIは、オープンなモデルをダウンロードしてスマートフォン上で実行するチャットアプリです。**掲載情報には、Gemma 3、Qwen、Llama 3.2、OpenELMのダウンロード、画像について質問できるビジョンモデル、画像や文書を添付したチャットが挙げられています。",
          "**チャットのほか、掲載情報はStable Diffusionモデルによる画像生成、写真編集ツール、電子書籍リーダー、音声チャットを紹介しています。**画像ツールにはオブジェクト除去、写真のカラー化、写真から3Dへの変換があり、音声チャットにはKokoroの音声合成を使用します。Siriとショートカットのアクションもあわせて記載されています。",
          "リリースノートによると、バージョン8.2では最大350億パラメータの大型Mixture-of-Expertsモデルのカタログが加わりました。これらは実行中に必要な部分をストレージから読み込みます。また、iOS 26以降ではApple Intelligenceのモデルにも対応しました。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AIと制約",
        "content": [
          "**Lekh AIはモデルをアプリ内にダウンロードし、掲載情報によればチャット、画像生成、ビジョンはすべて端末上で動作します。**大きなモデルには、推奨される最小構成より多くのストレージとメモリが必要です。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        "rows": [
          {
            "項目": "チャットモデル",
            "プロジェクトの説明": "Gemma 3、Qwen、Llama 3.2、OpenELM",
            "制約": "1モデルあたり5〜15GB"
          },
          {
            "項目": "大型モデル",
            "プロジェクトの説明": "最大350億のMixture-of-Experts（8.2）",
            "制約": "PromptQuorumは未検証"
          },
          {
            "項目": "画像ツール",
            "プロジェクトの説明": "Stable Diffusion 1.5・SDXL、拡大",
            "制約": "速度は端末次第"
          },
          {
            "項目": "ローカルAPIサーバー",
            "プロジェクトの説明": "同じネットワークの端末向けREST API",
            "制約": "ローカルネットワークへのアクセスが必要"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**提供元によれば、Lekh AIは何も収集せず、AI処理はすべて端末上で行います。**PromptQuorumは2026年12月22日にプライバシーポリシー（最終更新2025年10月28日）を読みましたが、ネットワーク通信は調べていません。"
        ],
        "items": [
          "ポリシーには「100% of AI processing occurs locally on your device」とあり、AI機能のためのクラウドAPI呼び出し、分析、トラッキングはないとされています。",
          "任意のiCloud同期では会話が自分のプライベートなiCloudアカウントに保存されます。ポリシーによれば提供元はそこにアクセスできず、同期はオフにできます。",
          "Face IDまたはTouch IDでアプリを保護できます。カメラ、写真ライブラリ、マイク、音声認識、Siri、ローカルネットワークの権限は、該当する機能でのみ求められます。",
          "準拠法について、ポリシーはカナダのオンタリオ州、利用規約は米国のカリフォルニア州としています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lekh AIと他のツールの比較",
        "content": [
          "これらのiPhoneアプリもディレクトリに掲載されています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Lekh AI",
            "こんなときに": "チャット、画像ツール、ローカルサーバーを1つのiPhone・iPadアプリで使いたい",
            "価格": "無料（アプリ内課金あり）"
          },
          {
            "ツール": "[Locally AI](/ja/power-local-llm/locally-ai-review)",
            "こんなときに": "Macでも使える無料のオンデバイスチャットアプリが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)",
            "こんなときに": "iPhoneとAndroid向けの無料のローカルモデルクライアントが欲しい",
            "価格": "無料"
          },
          {
            "ツール": "[Private LLM](/ja/power-local-llm/private-llm-review)",
            "こんなときに": "iPhoneとMac向けの有料ローカルモデルアプリが欲しい",
            "価格": "有料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Lekh AIは無料ですか？",
            "a": "App StoreではLekh AIはダウンロード無料で、月額サブスクリプション0.99ドルとLifetimeを含むアプリ内課金が表示されています（2026年12月22日確認）。一方、掲載文には「no subscriptions」とあり、プライバシーポリシーは買い切りと説明しているため、どちらかを信じる前にアプリ内の課金画面を確認してください。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
          },
          {
            "q": "Lekh AIはオフラインで使えますか？",
            "a": "提供元によれば、最初のモデルをダウンロードしたあとは完全にオフラインで動作します。PromptQuorumは検証していません。"
          },
          {
            "q": "Lekh AIはオープンソースですか？",
            "a": "リポジトリは見つからず、App Storeの掲載情報にも提供元のサイトにもライセンスの記載はありません。"
          },
          {
            "q": "MacやAndroid向けはありますか？",
            "a": "App Storeの掲載はiPhoneとiPad向けです。プライバシーポリシーには別アプリ「Lekh AI Mac」も書かれていますが、PromptQuorumが2026年12月22日にMac App Storeを検索した際には見つかりませんでした。Android版も見つかりませんでした。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Lekh AIは、端末上のチャット、画像ツール、ローカルAPIサーバーを1つのアプリで使いたいiPhone・iPadユーザーに向いています。ソースコード非公開で、ダウンロードは無料だがアプリ内課金がある点を許容できる方が対象です。",
          "留意点：モデルが大きいこと、掲載情報とプライバシーポリシーで価格の説明が異なること、提供元の文書が2つの準拠法を示していること、PromptQuorumがどの機能も検証していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[App Storeの掲載情報](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953) — バージョン8.2、価格、アプリ内課金、動作要件、機能。",
          "[Kaila Labs](https://kailalabs.com) — 提供元のサイト。",
          "[プライバシーポリシー](https://kailalabs.com/privacy-policy/) — データの扱いと端末上での処理。",
          "[利用規約](https://kailalabs.com/terms/) — 利用規約と準拠法。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[iPhoneで使えるローカルAIアプリ ベスト](/ja/power-local-llm/best-local-llm-apps-iphone-2026) — iPhoneアプリの比較。",
          "[ローカルAIチャットアシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — チャットとアシスタントのアプリを並べて比較。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — そのほかのローカルAIツール。"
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
    "heroImage": "/images/lekh-ai-review-hero-zh.webp",
    "title": "Lekh AI 评测：iPhone 和 iPad 上的设备端 AI 聊天、图像工具与本地 API 服务器",
    "seoTitle": "Lekh AI 评测：iPhone 和 iPad 上的离线 AI 聊天",
    "intro": "Lekh AI 是 Kaila Consulting Inc. 推出的 iPhone 和 iPad 应用，可在设备上运行可下载的语言、视觉和图像模型。应用可免费下载，含应用内购买，且为闭源。本评测涵盖模型、系统要求、价格和隐私。",
    "metaDescription": "Lekh AI 在 iPhone 和 iPad 上运行聊天、视觉和图像模型，支持语音、Siri 和本地 API 服务器。免费下载，含应用内购买。已核查系统要求、价格与隐私。",
    "twitterDescription": "Lekh AI 评测：iPhone 和 iPad 上的离线 AI 聊天、图像工具和本地 API 服务器。已核查来源，未做实机测试。",
    "audience": "想在设备上、无需账号就使用 AI 聊天、图像工具和语音的 iPhone 与 iPad 用户，以及想在安装前了解系统要求、价格表述和隐私说法的人。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lekh ai review",
    "targetKeywords": [
      "lekh ai 评测",
      "lekh ai iphone",
      "lekh ai 离线",
      "lekh ai local ai studio",
      "lekh ai 价格"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lekh AI 是一款在设备上运行 AI 聊天、视觉和图像模型的 iPhone 与 iPad 应用，据开发方称，模型下载完成后可离线使用。**应用为闭源，可免费下载，含应用内购买。本评测基于 App Store 页面和开发方的网页，没有做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Lekh AI 会在我的 iPhone 上运行 AI 模型吗？",
        "answer": "据开发方称会：其隐私政策说，所有 AI 处理都在设备上完成，AI 功能不调用云端 API。你需要下载模型，每个占用 5 至 15 GB，页面推荐使用 iPhone 13 或更新机型，且内存不少于 6 GB。",
        "bullets": [
          "可免费下载；App Store 列出应用内购买，包括 0.99 美元的月度订阅和 Lifetime 选项。",
          "需要 iOS 或 iPadOS 18.0 及以上；应用本身约 1.7 GB，尚不含任何模型。",
          "已读取的最新版本：8.2，更新于 2026年11月2日。"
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
        "label": "获取 Lekh AI",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-lekh-ai"
      },
      {
        "label": "AI 与限制",
        "anchor": "ai-and-limits"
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
            "text": "Lekh AI 是一款 iPhone 和 iPad 应用，在设备上运行聊天、视觉和图像模型，也可以把模型提供给同一网络中的其他设备。"
          },
          {
            "type": "plain-terms",
            "text": "你下载 Gemma、Qwen 或 Llama 等模型后，就可以聊天、附加图片和文档、生成图片，或用语音交谈。本地服务器模式让同一 Wi-Fi 中的其他设备也能调用这些模型。"
          }
        ],
        "items": [
          "费用：可免费下载；App Store 列出应用内购买（月度订阅 0.99 美元、Lifetime）。",
          "模型：据页面介绍，聊天可下载 Gemma、Qwen、Llama 和 OpenELM，图像则有 Stable Diffusion 模型。",
          "系统要求：iOS 或 iPadOS 18.0 及以上；推荐 iPhone 13 或更新机型，内存不少于 6 GB。",
          "闭源：未找到代码仓库，页面也未写明许可证。",
          "已读取的最新版本：8.2，更新于 2026年11月2日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Lekh AI",
        "content": [
          "**可从 App Store 获取适用于 iPhone 和 iPad 的 Lekh AI。**未找到源代码仓库、Android 版本或 Mac App Store 页面。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "App Store",
            "链接": "[App Store 上的 Lekh AI](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953)"
          },
          {
            "项目": "官网",
            "链接": "[kailalabs.com](https://kailalabs.com)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Kaila Labs 隐私政策](https://kailalabs.com/privacy-policy/)"
          },
          {
            "项目": "服务条款",
            "链接": "[Kaila Labs 服务条款](https://kailalabs.com/terms/)"
          }
        ],
        "note": "App Store 显示的销售方为 Kaila Consulting Inc.，开发方网站为 Kaila Labs。该应用与图表应用“Lekh: Diagram & Flowchart App”无关。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Lekh AI"
        ],
        "rows": [
          {
            "项目": "版本",
            "Lekh AI": "8.2"
          },
          {
            "项目": "更新日期",
            "Lekh AI": "2026年11月2日"
          },
          {
            "项目": "许可证",
            "Lekh AI": "闭源"
          },
          {
            "项目": "平台",
            "Lekh AI": "iPhone 和 iPad（iOS 18.0+）"
          },
          {
            "项目": "价格",
            "Lekh AI": "免费；含应用内购买"
          },
          {
            "项目": "本地模型",
            "Lekh AI": "在应用内下载"
          },
          {
            "项目": "开发方",
            "Lekh AI": "Kaila Consulting Inc.（Kaila Labs）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lekh-ai",
        "title": "Lekh AI 能做什么",
        "content": [
          "**Lekh AI 是一款聊天应用，下载开放模型并在手机上运行。**页面列出了 Gemma 3、Qwen、Llama 3.2 和 OpenELM 的下载，可就图片提问的视觉模型，以及附加文档和图片的聊天。",
          "**除聊天外，页面还介绍了用 Stable Diffusion 模型生成图像、照片编辑工具、电子书阅读器和语音聊天。**图像工具包括物体移除、照片上色和照片转 3D；语音聊天使用 Kokoro 语音合成，并列出了 Siri 和快捷指令操作。",
          "据更新说明，8.2 版新增了一批更大的混合专家模型，参数最多 350 亿，它们在运行时按需从存储中加载所需部分，还支持 iOS 26 及以上的 Apple Intelligence 模型。"
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 与限制",
        "content": [
          "**Lekh AI 把模型下载到应用内，据页面称，聊天、图像生成和视觉都在设备上运行。**更大的模型需要比推荐下限更多的存储和内存。"
        ],
        "columns": [
          "项目",
          "项目方说明",
          "限制"
        ],
        "rows": [
          {
            "项目": "聊天模型",
            "项目方说明": "Gemma 3、Qwen、Llama 3.2、OpenELM",
            "限制": "每个模型 5 至 15 GB"
          },
          {
            "项目": "大型模型",
            "项目方说明": "最多 35B 的混合专家模型（8.2）",
            "限制": "PromptQuorum 未测试"
          },
          {
            "项目": "图像工具",
            "项目方说明": "Stable Diffusion 1.5 和 SDXL、放大",
            "限制": "速度取决于设备"
          },
          {
            "项目": "本地 API 服务器",
            "项目方说明": "面向同网络设备的 REST API",
            "限制": "需要本地网络权限"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据开发方称，Lekh AI 不收集任何数据，所有 AI 处理都在设备上进行。**PromptQuorum 于 2026年12月22日 阅读了隐私政策（最后更新于 2025年10月28日），没有检查网络流量。"
        ],
        "items": [
          "政策写道：“100% of AI processing occurs locally on your device”，AI 功能不调用云端 API，也没有分析和跟踪。",
          "可选的 iCloud 同步把对话存放在你自己的私人 iCloud 账号中；政策称开发方无法访问，且可随时关闭。",
          "Face ID 或 Touch ID 可以保护应用；相机、照片库、麦克风、语音识别、Siri 和本地网络权限仅在对应功能用到时才会申请。",
          "政策把加拿大安大略省列为适用法律，而服务条款列的是美国加利福尼亚州。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lekh AI 与其他工具对比",
        "content": [
          "以下 iPhone 应用同样收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Lekh AI",
            "适合选它的情况": "想在一个 iPhone 和 iPad 应用里同时使用聊天、图像工具和本地服务器",
            "价格": "免费；含应用内购买"
          },
          {
            "工具": "[Locally AI](/zh/power-local-llm/locally-ai-review)",
            "适合选它的情况": "想要一款也能在 Mac 上用的免费设备端聊天应用",
            "价格": "免费"
          },
          {
            "工具": "[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)",
            "适合选它的情况": "想要一款面向 iPhone 和 Android 的免费本地模型客户端",
            "价格": "免费"
          },
          {
            "工具": "[Private LLM](/zh/power-local-llm/private-llm-review)",
            "适合选它的情况": "想要一款面向 iPhone 和 Mac 的付费本地模型应用",
            "价格": "付费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Lekh AI 免费吗？",
            "a": "App Store 显示 Lekh AI 可免费下载，含应用内购买，其中有 0.99 美元的月度订阅和 Lifetime 选项（2026年12月22日读取）。页面文字同时写着“no subscriptions”，而隐私政策称这是一次性购买，因此请先查看应用内的付费页面，再决定相信哪一种说法。"
          },
          {
            "q": "Lekh AI 可以离线使用吗？",
            "a": "据开发方称，首次下载模型之后可完全离线使用。PromptQuorum 没有测试这一点。"
          },
          {
            "q": "Lekh AI 是开源的吗？",
            "a": "未找到代码仓库，App Store 页面和开发方网站都没有写明许可证。"
          },
          {
            "q": "有 Mac 或 Android 版本吗？",
            "a": "App Store 页面针对 iPhone 和 iPad。隐私政策另外介绍了一款单独的“Lekh AI Mac”，PromptQuorum 在 2026年12月22日 搜索 Mac App Store 时没有找到它。也未找到 Android 版本。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Lekh AI 适合想在一个应用里使用设备端聊天、图像工具和本地 API 服务器的 iPhone 与 iPad 用户，前提是能接受它闭源、可免费下载但含应用内购买。",
          "保留意见：模型体积大；App Store 页面和隐私政策对价格的表述不同；开发方的文件列出了两种适用法律；PromptQuorum 没有测试任何功能。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[App Store 页面](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953) — 8.2 版、价格、应用内购买、系统要求和功能。",
          "[Kaila Labs](https://kailalabs.com) — 开发方网站。",
          "[隐私政策](https://kailalabs.com/privacy-policy/) — 数据处理与设备端处理。",
          "[服务条款](https://kailalabs.com/terms/) — 服务条款与适用法律。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[iPhone 最佳本地 AI 应用](/zh/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone 应用并排对比。",
          "[本地 AI 聊天助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 聊天和助手应用并排对比。",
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
    "heroImage": "/images/lekh-ai-review-hero-pt.webp",
    "title": "Análise do Lekh AI: chat de IA no dispositivo, ferramentas de imagem e servidor de API local para iPhone e iPad",
    "seoTitle": "Análise do Lekh AI: chat de IA offline no iPhone e iPad",
    "intro": "O Lekh AI é um app para iPhone e iPad da Kaila Consulting Inc. que executa no dispositivo modelos de linguagem, visão e imagem que você baixa. O download é gratuito, com compras no app, e o código é fechado. Esta análise cobre modelos, requisitos, preços e privacidade.",
    "metaDescription": "O Lekh AI executa modelos de chat, visão e imagem no iPhone e iPad, com voz, Siri e servidor de API local. Grátis com compras no app. Requisitos, preços e privacidade verificados.",
    "twitterDescription": "Análise do Lekh AI: chat de IA offline, ferramentas de imagem e servidor de API local no iPhone e iPad. Fontes verificadas, sem teste prático.",
    "audience": "Pessoas com iPhone ou iPad que querem chat de IA, ferramentas de imagem e voz no dispositivo, sem conta, e que querem conhecer os requisitos, a redação do preço e as afirmações de privacidade antes de instalar.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lekh ai review",
    "targetKeywords": [
      "análise lekh ai",
      "lekh ai iphone",
      "lekh ai offline",
      "lekh ai local ai studio",
      "lekh ai preço"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Lekh AI é um app para iPhone e iPad que executa modelos de chat, visão e imagem no dispositivo e, segundo o fornecedor, funciona offline depois do download do modelo.** O app é de código fechado e o download é gratuito, com compras no app. Esta análise se baseia na página da App Store e nas páginas do fornecedor, não em um teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Lekh AI executa modelos de IA no meu iPhone?",
        "answer": "Segundo o fornecedor, sim: a política de privacidade diz que todo o processamento de IA acontece no dispositivo, sem chamadas a APIs na nuvem para os recursos de IA. Você baixa os modelos, que ocupam de 5 a 15 GB cada, e a página recomenda um iPhone 13 ou mais novo com 6 GB de RAM ou mais.",
        "bullets": [
          "Download gratuito; a App Store lista compras no app, entre elas uma assinatura mensal de US$ 0,99 e uma opção Lifetime.",
          "Exige iOS ou iPadOS 18.0 ou superior; o app em si tem cerca de 1,7 GB antes de qualquer modelo.",
          "Última versão lida: 8.2, atualizada em 2 de novembro de 2026."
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
        "label": "Obter o Lekh AI",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-lekh-ai"
      },
      {
        "label": "IA e limites",
        "anchor": "ai-and-limits"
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
            "text": "O Lekh AI é um app para iPhone e iPad que executa modelos de chat, visão e imagem no dispositivo e também pode oferecê-los a outros dispositivos da sua rede."
          },
          {
            "type": "plain-terms",
            "text": "Você baixa um modelo como Gemma, Qwen ou Llama e depois conversa, anexa imagens e documentos, gera imagens ou fala com ele por voz. Um modo de servidor local deixa outros dispositivos do seu Wi-Fi chamarem os modelos."
          }
        ],
        "items": [
          "Custo: download gratuito; a App Store lista compras no app (assinatura mensal de US$ 0,99, Lifetime).",
          "Modelos: downloads de Gemma, Qwen, Llama e OpenELM para o chat, mais modelos Stable Diffusion para imagens, segundo a página.",
          "Requisitos: iOS ou iPadOS 18.0 ou superior; recomenda-se um iPhone 13 ou mais novo com 6 GB de RAM ou mais.",
          "Código fechado: nenhum repositório foi encontrado e a página não informa licença.",
          "Última versão lida: 8.2, atualizada em 2 de novembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Lekh AI",
        "content": [
          "**Baixe o Lekh AI na App Store para iPhone e iPad.** Não foi encontrado repositório de código, versão para Android nem página na Mac App Store."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "App Store",
            "Link": "[Lekh AI na App Store](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953)"
          },
          {
            "Item": "Site",
            "Link": "[kailalabs.com](https://kailalabs.com)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade da Kaila Labs](https://kailalabs.com/privacy-policy/)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos da Kaila Labs](https://kailalabs.com/terms/)"
          }
        ],
        "note": "A App Store indica Kaila Consulting Inc. como vendedora; o site do desenvolvedor é Kaila Labs. O app não tem relação com o app de diagramas «Lekh: Diagram & Flowchart App»."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Lekh AI"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Lekh AI": "8.2"
          },
          {
            "Atributo": "Atualizado",
            "Lekh AI": "2 de novembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Lekh AI": "Código fechado"
          },
          {
            "Atributo": "Plataforma",
            "Lekh AI": "iPhone e iPad (iOS 18.0+)"
          },
          {
            "Atributo": "Preço",
            "Lekh AI": "Grátis; compras no app"
          },
          {
            "Atributo": "Modelos locais",
            "Lekh AI": "Baixados dentro do app"
          },
          {
            "Atributo": "Criador",
            "Lekh AI": "Kaila Consulting Inc. (Kaila Labs)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lekh-ai",
        "title": "O que o Lekh AI faz",
        "content": [
          "**O Lekh AI é um app de chat que baixa modelos abertos e os executa no celular.** A página cita downloads de Gemma 3, Qwen, Llama 3.2 e OpenELM, modelos de visão para perguntas sobre imagens e chat com documentos e imagens anexados.",
          "**Além do chat, a página descreve geração de imagens com modelos Stable Diffusion, ferramentas de edição de fotos, um leitor de e-books e chat de voz.** As ferramentas de imagem incluem remoção de objetos, colorização de fotos e foto para 3D; o chat de voz usa a síntese de voz Kokoro, e ações da Siri e dos Atalhos estão listadas.",
          "Segundo as notas da versão, a 8.2 trouxe um catálogo de modelos de mistura de especialistas maiores, de até 35 bilhões de parâmetros, que carregam do armazenamento as partes de que precisam durante a execução, além de suporte ao modelo do Apple Intelligence a partir do iOS 26."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA e limites",
        "content": [
          "**O Lekh AI baixa seus modelos para dentro do app e, segundo a página, chat, geração de imagens e visão rodam no dispositivo.** Modelos maiores pedem mais armazenamento e memória do que o mínimo recomendado."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Modelos de chat",
            "Segundo o projeto": "Gemma 3, Qwen, Llama 3.2, OpenELM",
            "Limite": "De 5 a 15 GB por modelo"
          },
          {
            "Item": "Modelos grandes",
            "Segundo o projeto": "Mistura de especialistas de até 35B (8.2)",
            "Limite": "Não testado pela PromptQuorum"
          },
          {
            "Item": "Ferramentas de imagem",
            "Segundo o projeto": "Stable Diffusion 1.5 e SDXL, ampliação",
            "Limite": "Velocidade depende do aparelho"
          },
          {
            "Item": "Servidor de API local",
            "Segundo o projeto": "API REST para dispositivos da sua rede",
            "Limite": "Exige acesso à rede local"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o fornecedor, o Lekh AI não coleta nada e executa todo o processamento de IA no dispositivo.** A PromptQuorum leu a política de privacidade (última atualização: 28 de outubro de 2025) em 22 de dezembro de 2026 e não inspecionou o tráfego de rede."
        ],
        "items": [
          "A política diz: «100% of AI processing occurs locally on your device», sem chamadas a APIs na nuvem para recursos de IA, sem análise e sem rastreamento.",
          "A sincronização opcional com o iCloud guarda as conversas na sua conta privada do iCloud; segundo a política, o fornecedor não tem acesso a elas e a sincronização pode ser desativada.",
          "Face ID ou Touch ID podem proteger o app; as permissões de câmera, fotos, microfone, reconhecimento de voz, Siri e rede local só são pedidas para o recurso correspondente.",
          "A política indica Ontário, Canadá, como lei aplicável, enquanto os termos indicam a Califórnia, Estados Unidos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lekh AI x alternativas",
        "content": [
          "Estes apps de iPhone também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Lekh AI",
            "Escolha quando": "Você quer chat, ferramentas de imagem e servidor local em um só app para iPhone e iPad",
            "Preço": "Grátis; compras no app"
          },
          {
            "Ferramenta": "[Locally AI](/pt/power-local-llm/locally-ai-review)",
            "Escolha quando": "Você quer um app de chat gratuito no dispositivo que também roda no Mac",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)",
            "Escolha quando": "Você quer um cliente gratuito de modelos locais para iPhone e Android",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Private LLM](/pt/power-local-llm/private-llm-review)",
            "Escolha quando": "Você quer um app pago de modelos locais para iPhone e Mac",
            "Preço": "Pago"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Lekh AI é gratuito?",
            "a": "A App Store lista o Lekh AI como download gratuito, com compras no app que incluem uma assinatura mensal de US$ 0,99 e uma opção Lifetime, conforme lido em 22 de dezembro de 2026. O texto da página também diz «no subscriptions» e a política de privacidade fala em compra única; por isso, confira a tela de pagamento dentro do app antes de confiar em qualquer uma das duas. Os preços no Brasil podem variar bastante devido a impostos de importação."
          },
          {
            "q": "O Lekh AI funciona offline?",
            "a": "Segundo o fornecedor, funciona totalmente offline depois do download inicial do modelo. A PromptQuorum não testou isso."
          },
          {
            "q": "O Lekh AI é de código aberto?",
            "a": "Nenhum repositório foi encontrado, e nem a página da App Store nem o site do fornecedor informam uma licença."
          },
          {
            "q": "Existe versão para Mac ou Android?",
            "a": "A página da App Store cobre iPhone e iPad. A política de privacidade descreve também um app separado, «Lekh AI Mac», que a PromptQuorum não encontrou em uma busca na Mac App Store em 22 de dezembro de 2026. Nenhuma versão para Android foi encontrada."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Lekh AI combina com quem tem iPhone ou iPad e quer chat no dispositivo, ferramentas de imagem e um servidor de API local em um só app, e aceita um app de código fechado com download gratuito e compras no app.",
          "As ressalvas: os modelos são grandes, a página e a política de privacidade redigem o preço de formas diferentes, os documentos do fornecedor indicam duas leis aplicáveis e a PromptQuorum não testou nenhum recurso."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página da App Store](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953) — versão 8.2, preço, compras no app, requisitos e recursos.",
          "[Kaila Labs](https://kailalabs.com) — site do criador.",
          "[Política de privacidade](https://kailalabs.com/privacy-policy/) — tratamento de dados e processamento no dispositivo.",
          "[Termos](https://kailalabs.com/terms/) — termos de serviço e lei aplicável."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Melhores apps de IA local para iPhone](/pt/power-local-llm/best-local-llm-apps-iphone-2026) — apps de iPhone lado a lado.",
          "[Assistentes de chat de IA local comparados](/pt/power-local-llm/local-llm-chat-assistants-compared) — apps de chat e assistentes lado a lado.",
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
    "heroImage": "/images/lekh-ai-review-hero-ar.webp",
    "title": "مراجعة Lekh AI: دردشة ذكاء اصطناعي على الجهاز وأدوات صور وخادم API محلي لأجهزة iPhone وiPad",
    "seoTitle": "مراجعة Lekh AI: دردشة ذكاء اصطناعي دون اتصال على iPhone وiPad",
    "intro": "Lekh AI تطبيق لأجهزة iPhone وiPad من Kaila Consulting Inc. يشغّل على الجهاز نماذج لغوية ونماذج رؤية وصور قابلة للتنزيل. تنزيله مجاني مع عمليات شراء داخل التطبيق، وشيفرته مغلقة. تغطي هذه المراجعة النماذج والمتطلبات والأسعار والخصوصية.",
    "metaDescription": "يشغّل Lekh AI نماذج الدردشة والرؤية والصور على iPhone وiPad مع الصوت وSiri وخادم API محلي. مجاني مع عمليات شراء داخل التطبيق. تم التحقق من المتطلبات والأسعار والخصوصية.",
    "twitterDescription": "مراجعة Lekh AI: دردشة ذكاء اصطناعي دون اتصال وأدوات صور وخادم API محلي على iPhone وiPad. تم التحقق من المصادر دون اختبار عملي.",
    "audience": "أصحاب أجهزة iPhone وiPad الذين يريدون دردشة ذكاء اصطناعي وأدوات صور وصوتًا على الجهاز دون حساب، ويريدون معرفة المتطلبات وصياغة السعر وادعاءات الخصوصية قبل التثبيت.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lekh ai review",
    "targetKeywords": [
      "مراجعة lekh ai",
      "lekh ai iphone",
      "lekh ai دون اتصال",
      "lekh ai local ai studio",
      "سعر lekh ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lekh AI تطبيق لأجهزة iPhone وiPad يشغّل نماذج الدردشة والرؤية والصور على الجهاز، وتقول الجهة المطوّرة إنه يعمل دون اتصال بعد تنزيل النموذج.** التطبيق مغلق المصدر، وتنزيله مجاني مع عمليات شراء داخل التطبيق. تستند هذه المراجعة إلى صفحة App Store وصفحات الجهة المطوّرة، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Lekh AI نماذج الذكاء الاصطناعي على جهاز iPhone الخاص بي؟",
        "answer": "بحسب الجهة المطوّرة، نعم: تقول سياسة الخصوصية إن كل معالجة الذكاء الاصطناعي تتم على الجهاز دون استدعاء واجهات API سحابية لميزات الذكاء الاصطناعي. تنزّل النماذج التي يحتاج كل منها إلى 5 إلى 15 جيجابايت، وتوصي الصفحة بجهاز iPhone 13 أو أحدث بذاكرة 6 جيجابايت أو أكثر.",
        "bullets": [
          "التنزيل مجاني؛ ويعرض App Store عمليات شراء داخل التطبيق، منها اشتراك شهري بسعر 0.99 دولار وخيار Lifetime.",
          "يتطلب iOS أو iPadOS 18.0 أو أحدث؛ وحجم التطبيق نفسه نحو 1.7 جيجابايت قبل أي نموذج.",
          "آخر إصدار قُرئ: 8.2، حُدّث في 2 نوفمبر 2026."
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
        "label": "الحصول على Lekh AI",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-lekh-ai"
      },
      {
        "label": "الذكاء الاصطناعي والحدود",
        "anchor": "ai-and-limits"
      },
      {
        "label": "الخصوصية والحدود",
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
            "text": "Lekh AI تطبيق لأجهزة iPhone وiPad يشغّل نماذج الدردشة والرؤية والصور على الجهاز، ويمكنه أيضًا تقديمها لأجهزة أخرى على شبكتك."
          },
          {
            "type": "plain-terms",
            "text": "تنزّل نموذجًا مثل Gemma أو Qwen أو Llama، ثم تدردش وترفق الصور والمستندات وتولّد الصور أو تتحدث إليه بالصوت. ويتيح وضع الخادم المحلي لأجهزة أخرى على شبكة Wi-Fi لديك استدعاء النماذج."
          }
        ],
        "items": [
          "التكلفة: التنزيل مجاني؛ ويعرض App Store عمليات شراء داخل التطبيق (اشتراك شهري بسعر 0.99 دولار، وLifetime).",
          "النماذج: تنزيلات Gemma وQwen وLlama وOpenELM للدردشة، إضافةً إلى نماذج Stable Diffusion للصور، بحسب الصفحة.",
          "المتطلبات: iOS أو iPadOS 18.0 أو أحدث؛ ويوصى بجهاز iPhone 13 أو أحدث بذاكرة 6 جيجابايت أو أكثر.",
          "مغلق المصدر: لم يُعثر على مستودع، ولا تذكر الصفحة رخصة.",
          "آخر إصدار قُرئ: 8.2، حُدّث في 2 نوفمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Lekh AI",
        "content": [
          "**احصل على Lekh AI من App Store لأجهزة iPhone وiPad.** لم يُعثر على مستودع للشيفرة المصدرية أو نسخة لأجهزة Android أو صفحة في Mac App Store."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "App Store",
            "الرابط": "[Lekh AI على App Store](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953)"
          },
          {
            "البند": "الموقع",
            "الرابط": "[kailalabs.com](https://kailalabs.com)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية Kaila Labs](https://kailalabs.com/privacy-policy/)"
          },
          {
            "البند": "الشروط",
            "الرابط": "[شروط Kaila Labs](https://kailalabs.com/terms/)"
          }
        ],
        "note": "يذكر App Store أن البائع هو Kaila Consulting Inc.، وموقع المطوّر هو Kaila Labs. لا علاقة للتطبيق بتطبيق المخططات «Lekh: Diagram & Flowchart App»."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Lekh AI"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Lekh AI": "8.2"
          },
          {
            "البند": "تاريخ التحديث",
            "Lekh AI": "2 نوفمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Lekh AI": "مغلق المصدر"
          },
          {
            "البند": "المنصة",
            "Lekh AI": "iPhone وiPad (iOS 18.0+)"
          },
          {
            "البند": "السعر",
            "Lekh AI": "مجاني؛ عمليات شراء داخل التطبيق"
          },
          {
            "البند": "النماذج المحلية",
            "Lekh AI": "تُنزَّل داخل التطبيق"
          },
          {
            "البند": "الجهة المطوّرة",
            "Lekh AI": "Kaila Consulting Inc. (Kaila Labs)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lekh-ai",
        "title": "ما الذي يفعله Lekh AI",
        "content": [
          "**Lekh AI تطبيق دردشة ينزّل نماذج مفتوحة ويشغّلها على الهاتف.** تذكر الصفحة تنزيلات Gemma 3 وQwen وLlama 3.2 وOpenELM، ونماذج رؤية للأسئلة حول الصور، ودردشة مع مستندات وصور مرفقة.",
          "**إلى جانب الدردشة، تصف الصفحة توليد الصور بنماذج Stable Diffusion وأدوات تحرير الصور وقارئ كتب إلكترونية ودردشة صوتية.** تشمل أدوات الصور إزالة الكائنات وتلوين الصور وتحويل الصورة إلى 3D؛ وتستخدم الدردشة الصوتية تحويل النص إلى كلام Kokoro، كما تُدرج إجراءات Siri والاختصارات.",
          "بحسب ملاحظات الإصدار، أضاف الإصدار 8.2 فهرسًا لنماذج خليط الخبراء الأكبر حجمًا بما يصل إلى 35 مليار معامل، وهي تحمّل الأجزاء التي تحتاج إليها من التخزين أثناء التشغيل، ودعمًا لنموذج Apple Intelligence على iOS 26 وما بعده."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الذكاء الاصطناعي والحدود",
        "content": [
          "**ينزّل Lekh AI نماذجه داخل التطبيق، وبحسب الصفحة تعمل الدردشة وتوليد الصور والرؤية على الجهاز.** وتحتاج النماذج الأكبر إلى تخزين وذاكرة أكثر من الحد الأدنى الموصى به."
        ],
        "columns": [
          "البند",
          "ما يذكره المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "نماذج الدردشة",
            "ما يذكره المشروع": "Gemma 3 وQwen وLlama 3.2 وOpenELM",
            "الحد": "5 إلى 15 جيجابايت لكل نموذج"
          },
          {
            "البند": "النماذج الكبيرة",
            "ما يذكره المشروع": "خليط خبراء حتى 35B (8.2)",
            "الحد": "لم تختبره PromptQuorum"
          },
          {
            "البند": "أدوات الصور",
            "ما يذكره المشروع": "Stable Diffusion 1.5 وSDXL وتكبير الصور",
            "الحد": "تختلف السرعة بحسب الجهاز"
          },
          {
            "البند": "خادم API المحلي",
            "ما يذكره المشروع": "واجهة REST لأجهزة شبكتك",
            "الحد": "يحتاج إلى إذن الشبكة المحلية"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**تقول الجهة المطوّرة إن Lekh AI لا يجمع أي شيء وإن كل معالجة الذكاء الاصطناعي تتم على الجهاز.** قرأت PromptQuorum سياسة الخصوصية (آخر تحديث في 28 أكتوبر 2025) في 22 ديسمبر 2026 ولم تفحص حركة الشبكة."
        ],
        "items": [
          "تقول السياسة: «100% of AI processing occurs locally on your device»، دون استدعاءات لواجهات API سحابية لميزات الذكاء الاصطناعي ودون تحليلات أو تتبع.",
          "تحفظ مزامنة iCloud الاختيارية المحادثات في حساب iCloud الخاص بك؛ وتقول السياسة إن الجهة المطوّرة لا تصل إليها وإن المزامنة يمكن إيقافها.",
          "يمكن لـ Face ID أو Touch ID حماية التطبيق؛ ولا تُطلب أذونات الكاميرا ومكتبة الصور والميكروفون والتعرف على الكلام وSiri والشبكة المحلية إلا للميزة المعنية.",
          "تذكر السياسة أونتاريو في كندا قانونًا واجب التطبيق، بينما تذكر الشروط كاليفورنيا في الولايات المتحدة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lekh AI مقابل البدائل",
        "content": [
          "هذه تطبيقات iPhone مدرجة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Lekh AI",
            "اختَرها عندما": "تريد الدردشة وأدوات الصور والخادم المحلي في تطبيق واحد لأجهزة iPhone وiPad",
            "السعر": "مجاني؛ عمليات شراء داخل التطبيق"
          },
          {
            "الأداة": "[Locally AI](/ar/power-local-llm/locally-ai-review)",
            "اختَرها عندما": "تريد تطبيق دردشة مجانيًا على الجهاز يعمل أيضًا على Mac",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)",
            "اختَرها عندما": "تريد عميلًا مجانيًا للنماذج المحلية على iPhone وAndroid",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Private LLM](/ar/power-local-llm/private-llm-review)",
            "اختَرها عندما": "تريد تطبيقًا مدفوعًا للنماذج المحلية على iPhone وMac",
            "السعر": "مدفوع"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Lekh AI مجاني؟",
            "a": "يعرض App Store تطبيق Lekh AI بتنزيل مجاني مع عمليات شراء داخل التطبيق منها اشتراك شهري بسعر 0.99 دولار وخيار Lifetime، بحسب ما قُرئ في 22 ديسمبر 2026. ويقول نص الصفحة أيضًا «no subscriptions» وتصف سياسة الخصوصية التطبيق بأنه عملية شراء لمرة واحدة، لذا تحقق من شاشة الدفع داخل التطبيق قبل الاعتماد على أي منهما."
          },
          {
            "q": "هل يعمل Lekh AI دون اتصال؟",
            "a": "تقول الجهة المطوّرة إنه يعمل دون اتصال تمامًا بعد التنزيل الأول للنموذج. لم تختبر PromptQuorum ذلك."
          },
          {
            "q": "هل Lekh AI مفتوح المصدر؟",
            "a": "لم يُعثر على مستودع، ولا تذكر صفحة App Store ولا موقع الجهة المطوّرة رخصة."
          },
          {
            "q": "هل توجد نسخة لأجهزة Mac أو Android؟",
            "a": "تغطي صفحة App Store أجهزة iPhone وiPad. وتصف سياسة الخصوصية أيضًا تطبيقًا منفصلًا باسم «Lekh AI Mac» لم تجده PromptQuorum في بحث على Mac App Store في 22 ديسمبر 2026. ولم يُعثر على نسخة لأجهزة Android."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Lekh AI أصحاب أجهزة iPhone وiPad الذين يريدون دردشة على الجهاز وأدوات صور وخادم API محليًا في تطبيق واحد، ويقبلون تطبيقًا مغلق المصدر تنزيله مجاني مع عمليات شراء داخل التطبيق.",
          "التحفظات: النماذج كبيرة الحجم، وتصوغ الصفحة وسياسة الخصوصية السعر بشكل مختلف، وتذكر مستندات الجهة المطوّرة قانونين واجبي التطبيق، ولم تختبر PromptQuorum أي ميزة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة App Store](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953) — الإصدار 8.2 والسعر وعمليات الشراء داخل التطبيق والمتطلبات والميزات.",
          "[Kaila Labs](https://kailalabs.com) — موقع الجهة المطوّرة.",
          "[سياسة الخصوصية](https://kailalabs.com/privacy-policy/) — معالجة البيانات والمعالجة على الجهاز.",
          "[الشروط](https://kailalabs.com/terms/) — شروط الخدمة والقانون واجب التطبيق."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[أفضل تطبيقات الذكاء الاصطناعي المحلي لأجهزة iPhone](/ar/power-local-llm/best-local-llm-apps-iphone-2026) — تطبيقات iPhone جنبًا إلى جنب.",
          "[مقارنة مساعدات الدردشة بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-chat-assistants-compared) — تطبيقات الدردشة والمساعدات جنبًا إلى جنب.",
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
    "heroImage": "/images/lekh-ai-review-hero-ko.webp",
    "title": "Lekh AI 리뷰: iPhone·iPad에서 쓰는 온디바이스 AI 채팅, 이미지 도구, 로컬 API 서버",
    "seoTitle": "Lekh AI 리뷰: iPhone·iPad 오프라인 AI 채팅",
    "intro": "Lekh AI는 Kaila Consulting Inc.가 만든 iPhone·iPad용 앱으로, 내려받은 언어·비전·이미지 모델을 기기에서 실행합니다. 다운로드는 무료이며 앱 내 구매가 있고 소스 코드는 비공개입니다. 이 리뷰는 모델, 요구 사항, 가격, 개인정보를 다룹니다.",
    "metaDescription": "Lekh AI는 iPhone·iPad에서 채팅, 비전, 이미지 모델을 실행하며 음성, Siri, 로컬 API 서버를 지원합니다. 무료(앱 내 구매 있음). 요구 사항, 가격, 개인정보를 확인했습니다.",
    "twitterDescription": "Lekh AI 리뷰: iPhone·iPad의 오프라인 AI 채팅, 이미지 도구, 로컬 API 서버. 출처는 확인했지만 직접 테스트하지는 않았습니다.",
    "audience": "계정 없이 기기에서 AI 채팅, 이미지 도구, 음성을 쓰고 싶은 iPhone·iPad 사용자 중 설치 전에 요구 사항, 가격 표기, 개인정보 관련 주장을 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "lekh ai review",
    "targetKeywords": [
      "lekh ai 리뷰",
      "lekh ai iphone",
      "lekh ai 오프라인",
      "lekh ai local ai studio",
      "lekh ai 가격"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Lekh AI는 채팅, 비전, 이미지 AI 모델을 기기에서 실행하는 iPhone·iPad용 앱이며, 제공사에 따르면 모델을 내려받은 뒤에는 오프라인으로 작동합니다.** 소스 코드는 비공개이고 다운로드는 무료이며 앱 내 구매가 있습니다. 이 리뷰는 App Store 등록 정보와 제공사의 페이지를 바탕으로 했으며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Lekh AI는 내 iPhone에서 AI 모델을 실행합니까?",
        "answer": "제공사에 따르면 그렇습니다. 개인정보 처리방침은 모든 AI 처리가 기기에서 이루어지며 AI 기능에 클라우드 API 호출이 없다고 밝힙니다. 모델은 각각 5~15GB를 내려받아야 하며, 등록 정보는 RAM 6GB 이상의 iPhone 13 이후 기종을 권장합니다.",
        "bullets": [
          "다운로드는 무료이며 App Store에는 월 구독 0.99달러와 Lifetime을 포함한 앱 내 구매가 표시됩니다.",
          "iOS 또는 iPadOS 18.0 이상이 필요하며, 앱 자체는 모델을 받기 전에도 약 1.7GB입니다.",
          "확인한 최신 버전: 8.2(2026년 11월 2일 업데이트)."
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
        "label": "Lekh AI 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-lekh-ai"
      },
      {
        "label": "AI와 한계",
        "anchor": "ai-and-limits"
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
            "text": "Lekh AI는 채팅, 비전, 이미지 모델을 기기에서 실행하고 같은 네트워크의 다른 기기에도 제공할 수 있는 iPhone·iPad용 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "Gemma, Qwen, Llama 같은 모델을 내려받아 채팅하고, 이미지와 문서를 첨부하고, 이미지를 생성하거나 음성으로 대화할 수 있습니다. 로컬 서버 모드에서는 같은 Wi-Fi의 다른 기기가 모델을 호출할 수 있습니다."
          }
        ],
        "items": [
          "비용: 다운로드는 무료이며 App Store에 앱 내 구매(월 구독 0.99달러, Lifetime)가 표시됩니다.",
          "모델: 등록 정보에 따르면 채팅용으로 Gemma, Qwen, Llama, OpenELM을 내려받을 수 있고 이미지용으로는 Stable Diffusion 모델이 있습니다.",
          "요구 사항: iOS 또는 iPadOS 18.0 이상이며, RAM 6GB 이상의 iPhone 13 이후 기종을 권장합니다.",
          "소스 비공개: 저장소를 찾지 못했고 등록 정보에도 라이선스가 적혀 있지 않습니다.",
          "확인한 최신 버전: 8.2(2026년 11월 2일 업데이트)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Lekh AI 받기",
        "content": [
          "**Lekh AI는 iPhone·iPad용 App Store에서 받을 수 있습니다.** 소스 코드 저장소, Android 버전, Mac App Store 등록 정보는 찾지 못했습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "App Store",
            "링크": "[App Store의 Lekh AI](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953)"
          },
          {
            "항목": "웹사이트",
            "링크": "[kailalabs.com](https://kailalabs.com)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Kaila Labs 개인정보 처리방침](https://kailalabs.com/privacy-policy/)"
          },
          {
            "항목": "이용약관",
            "링크": "[Kaila Labs 이용약관](https://kailalabs.com/terms/)"
          }
        ],
        "note": "App Store에는 판매자가 Kaila Consulting Inc.로 표시되며 개발사 웹사이트는 Kaila Labs입니다. 다이어그램 앱 “Lekh: Diagram & Flowchart App”과는 관련이 없습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Lekh AI"
        ],
        "rows": [
          {
            "항목": "버전",
            "Lekh AI": "8.2"
          },
          {
            "항목": "업데이트",
            "Lekh AI": "2026년 11월 2일"
          },
          {
            "항목": "라이선스",
            "Lekh AI": "소스 비공개"
          },
          {
            "항목": "플랫폼",
            "Lekh AI": "iPhone·iPad(iOS 18.0 이상)"
          },
          {
            "항목": "가격",
            "Lekh AI": "무료, 앱 내 구매"
          },
          {
            "항목": "로컬 모델",
            "Lekh AI": "앱에서 내려받기"
          },
          {
            "항목": "제작사",
            "Lekh AI": "Kaila Consulting Inc.(Kaila Labs)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-lekh-ai",
        "title": "Lekh AI가 하는 일",
        "content": [
          "**Lekh AI는 오픈 모델을 내려받아 휴대폰에서 실행하는 채팅 앱입니다.** 등록 정보에는 Gemma 3, Qwen, Llama 3.2, OpenELM 다운로드, 이미지에 대해 질문할 수 있는 비전 모델, 문서와 이미지를 첨부한 채팅이 나와 있습니다.",
          "**채팅 외에도 등록 정보는 Stable Diffusion 모델을 이용한 이미지 생성, 사진 편집 도구, 전자책 리더, 음성 채팅을 소개합니다.** 이미지 도구에는 개체 제거, 사진 컬러화, 사진을 3D로 변환하는 기능이 있고, 음성 채팅에는 Kokoro 음성 합성을 사용하며, Siri와 단축어 동작도 나열되어 있습니다.",
          "릴리스 노트에 따르면 버전 8.2에서는 최대 350억 매개변수의 더 큰 Mixture-of-Experts 모델 목록이 추가되었습니다. 이 모델은 실행 중 필요한 부분을 저장 공간에서 불러옵니다. 또한 iOS 26 이상에서 Apple Intelligence 모델을 지원합니다."
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI와 한계",
        "content": [
          "**Lekh AI는 모델을 앱 안으로 내려받으며, 등록 정보에 따르면 채팅, 이미지 생성, 비전이 모두 기기에서 실행됩니다.** 더 큰 모델은 권장 최소 사양보다 많은 저장 공간과 메모리가 필요합니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "채팅 모델",
            "프로젝트 설명": "Gemma 3, Qwen, Llama 3.2, OpenELM",
            "한계": "모델당 5~15GB"
          },
          {
            "항목": "대형 모델",
            "프로젝트 설명": "최대 35B Mixture-of-Experts(8.2)",
            "한계": "PromptQuorum 미검증"
          },
          {
            "항목": "이미지 도구",
            "프로젝트 설명": "Stable Diffusion 1.5·SDXL, 확대",
            "한계": "속도는 기기에 따라 다름"
          },
          {
            "항목": "로컬 API 서버",
            "프로젝트 설명": "같은 네트워크 기기용 REST API",
            "한계": "로컬 네트워크 접근 필요"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**제공사에 따르면 Lekh AI는 아무것도 수집하지 않으며 모든 AI 처리를 기기에서 합니다.** PromptQuorum은 2026년 12월 22일에 개인정보 처리방침(최종 업데이트 2025년 10월 28일)을 읽었으며 네트워크 트래픽은 점검하지 않았습니다."
        ],
        "items": [
          "방침에는 “100% of AI processing occurs locally on your device”라고 적혀 있으며, AI 기능에 클라우드 API 호출, 분석, 추적이 없다고 합니다.",
          "선택 사항인 iCloud 동기화는 대화를 개인 iCloud 계정에 저장합니다. 방침에 따르면 제공사는 이를 볼 수 없고 동기화는 끌 수 있습니다.",
          "Face ID 또는 Touch ID로 앱을 보호할 수 있으며, 카메라, 사진 보관함, 마이크, 음성 인식, Siri, 로컬 네트워크 권한은 해당 기능에서만 요청합니다.",
          "준거법으로 방침은 캐나다 온타리오주를, 이용약관은 미국 캘리포니아주를 명시합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Lekh AI와 대안 비교",
        "content": [
          "다음 iPhone 앱도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Lekh AI",
            "이럴 때 선택": "채팅, 이미지 도구, 로컬 서버를 하나의 iPhone·iPad 앱에서 쓰고 싶을 때",
            "가격": "무료, 앱 내 구매"
          },
          {
            "도구": "[Locally AI](/ko/power-local-llm/locally-ai-review)",
            "이럴 때 선택": "Mac에서도 쓸 수 있는 무료 온디바이스 채팅 앱을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)",
            "이럴 때 선택": "iPhone과 Android용 무료 로컬 모델 클라이언트를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Private LLM](/ko/power-local-llm/private-llm-review)",
            "이럴 때 선택": "iPhone과 Mac용 유료 로컬 모델 앱을 원할 때",
            "가격": "유료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Lekh AI는 무료입니까?",
            "a": "App Store에는 Lekh AI가 무료 다운로드로 표시되며, 월 구독 0.99달러와 Lifetime을 포함한 앱 내 구매가 있습니다(2026년 12월 22일 확인). 그러나 등록 정보 본문에는 “no subscriptions”라고 적혀 있고 개인정보 처리방침은 일회성 구매라고 설명하므로, 어느 쪽을 믿기 전에 앱 안의 결제 화면을 확인하십시오. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          },
          {
            "q": "Lekh AI는 오프라인에서 작동합니까?",
            "a": "제공사에 따르면 처음 모델을 내려받은 뒤에는 완전히 오프라인으로 작동합니다. PromptQuorum은 이를 테스트하지 않았습니다."
          },
          {
            "q": "Lekh AI는 오픈소스입니까?",
            "a": "저장소를 찾지 못했으며, App Store 등록 정보와 제공사 웹사이트 모두 라이선스를 밝히지 않습니다."
          },
          {
            "q": "Mac이나 Android 버전이 있습니까?",
            "a": "App Store 등록 정보는 iPhone과 iPad를 대상으로 합니다. 개인정보 처리방침에는 별도 앱 “Lekh AI Mac”도 나오지만, PromptQuorum이 2026년 12월 22일에 Mac App Store를 검색했을 때는 찾지 못했습니다. Android 버전도 찾지 못했습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Lekh AI는 기기에서의 채팅, 이미지 도구, 로컬 API 서버를 하나의 앱에서 쓰고 싶고, 소스 비공개이며 무료 다운로드에 앱 내 구매가 있는 앱을 받아들일 수 있는 iPhone·iPad 사용자에게 맞습니다.",
          "유의할 점은 모델이 크다는 것, 등록 정보와 개인정보 처리방침이 가격을 다르게 설명한다는 것, 제공사 문서가 두 개의 준거법을 명시한다는 것, PromptQuorum이 어떤 기능도 테스트하지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[App Store 등록 정보](https://apps.apple.com/us/app/lekh-ai-local-ai-studio/id6757496953) — 버전 8.2, 가격, 앱 내 구매, 요구 사항, 기능.",
          "[Kaila Labs](https://kailalabs.com) — 제작사 웹사이트.",
          "[개인정보 처리방침](https://kailalabs.com/privacy-policy/) — 데이터 처리와 기기 내 처리.",
          "[이용약관](https://kailalabs.com/terms/) — 이용약관과 준거법."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[iPhone용 최고의 로컬 AI 앱](/ko/power-local-llm/best-local-llm-apps-iphone-2026) — iPhone 앱 비교.",
          "[로컬 AI 채팅 어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 채팅·어시스턴트 앱 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
