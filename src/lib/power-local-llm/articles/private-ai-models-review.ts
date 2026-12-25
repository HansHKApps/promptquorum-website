// Private AI Models (formerly Personal LLM) review — Chinese Powered Labs
// Slug: private-ai-models-review
// Sources (all read 2026-12-25, no hands-on testing): llm.chinesepowered.com (+ privacy.html, terms.html), App Store id6754661513
// (listing, version history, per-storefront in-app prices), Google Play com.chinesepowered.localllm. No founder badge.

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
    "theme": "Mobile & Edge LLMs",
    "title": "Private AI Models Review: Local Chat That Still Shows Ads",
    "seoTitle": "Private AI Models: Local Chat That Still Shows Ads",
    "intro": "Private AI Models, formerly Personal LLM, is a chat app for iPhone and Android that runs open models on the phone itself. Version 1.4.8 was released on 23 December 2026. This review is based on the official site, both store listings, the privacy policy and the terms; PromptQuorum has not installed or tested the app.",
    "metaDescription": "Private AI Models, formerly Personal LLM, runs open models on your phone. The free version shows ads and its store label lists data linked to you.",
    "twitterDescription": "Private AI Models review: local AI chat on iPhone and Android, the data the free version handles, Pro prices and limits.",
    "audience": "iPhone and Android owners who want offline chat and need to know what still leaves the phone.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "private ai models review",
    "targetKeywords": [
      "private ai models review",
      "personal llm app",
      "offline llm app iphone",
      "local ai chat android",
      "personal llm review"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Gemma 4",
      "GLM 4.6V",
      "Ministral 3"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android"
    ],
    "originalSource": "https://llm.chinesepowered.com/",
    "nugget": {
      "angle": "ads in a local chat app",
      "fact": "The free app shows ads through Google AdMob and sends anonymous usage counts; the developer-reported App Store privacy label lists coarse location, device ID and usage data as linked to the user.",
      "sourceUrl": "https://apps.apple.com/app/id6754661513",
      "readDate": "2026-12-25"
    },
    "leadAnswerBlock": "**Private AI Models is a free offline chat app for iPhone and Android that, according to its maker, computes answers on the phone.** **The catch: the free tier carries ads, so parts of the app do contact outside services.**",
    "quickAnswerTop": {
      "en": {
        "question": "Do my chats leave the phone?",
        "answer": "According to the privacy policy, conversations stay on the device and are not collected. The exception it names is an answer you choose to report.",
        "bullets": [
          "Models are downloaded once from Hugging Face or ModelScope, which see your IP address.",
          "Anonymous usage counts can be switched off in Settings.",
          "Purchases are handled through the store and RevenueCat."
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
        "label": "Before You Install Private AI Models",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Private AI Models?",
        "anchor": "what-is-private-ai-models"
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
            "text": "Private AI Models is a phone app that downloads an open language model and then chats with it without a server."
          },
          {
            "type": "plain-terms",
            "text": "You pick a model that fits your phone, download it once and, according to the store listing, can ask questions in airplane mode."
          }
        ],
        "items": [
          "Current version: 1.4.8, released 23 December 2026 on the App Store; Google Play shows the same update date.",
          "Former name: Personal LLM. The listings describe it as the same app.",
          "Models in the catalogue: Qwen 3.5, Gemma 4, GLM 4.6V Flash and Ministral 3, plus any GGUF file by URL.",
          "Source code: we found no public repository."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Private AI Models",
        "content": "**Check the ad and data terms and your phone’s memory before you download a model.**",
        "items": [
          "Ads and labels: Google AdMob serves ads in the free version, and the [App Store privacy label](https://apps.apple.com/app/id6754661513), filled in by the developer, lists coarse location, device ID and usage data as linked to you.",
          "Storage: each model is a 0.8–6 GB download on top of an app of about 86 MB; a badge in the app says whether a model fits your phone’s RAM.",
          "Answers: the [terms](https://llm.chinesepowered.com/terms.html) say output can be wrong or out of date and should not be used for medical, legal, financial or safety decisions.",
          "Operator: neither the privacy policy nor the terms name a company, address or governing law. Google Play lists Chinese Powered Labs with a United States address; the App Store lists Nelson Lai as seller.",
          "Mac: the App Store allows installation on Apple Silicon Macs but marks the app as not verified for macOS."
        ],
        "note": "Read on 25 December 2026; PromptQuorum has not installed or tested Private AI Models."
      },
      "overview": {
        "id": "what-is-private-ai-models",
        "title": "What Is Private AI Models?",
        "content": [
          "**Private AI Models is a closed-source mobile client built around the llama.cpp engine.** The developer says it uses Metal on iPhone, OpenCL on Snapdragon Adreno graphics and the processor elsewhere.",
          "The store listing says no account or server is needed. After the model download, chat works with the network off."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The app is free to install from both stores; Pro is an optional purchase.**"
        ],
        "columns": [
          "Option",
          "Details"
        ],
        "rows": [
          {
            "Option": "iPhone / iPad",
            "Details": "[App Store](https://apps.apple.com/app/id6754661513), iOS 16.4+"
          },
          {
            "Option": "Android",
            "Details": "[Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm), Android 7+"
          },
          {
            "Option": "Free tier",
            "Details": "All models and chat features, with ads"
          },
          {
            "Option": "Pro",
            "Details": "US App Store: $4.99 a month, $19.99 a year or $39.99 once"
          },
          {
            "Option": "Website",
            "Details": "[llm.chinesepowered.com](https://llm.chinesepowered.com/)"
          },
          {
            "Option": "Privacy policy",
            "Details": "[llm.chinesepowered.com/privacy.html](https://llm.chinesepowered.com/privacy.html)"
          },
          {
            "Option": "Source code",
            "Details": "No public repository found"
          }
        ],
        "note": "Pro removes ads and adds custom assistants and accent colours. Subscriptions renew unless cancelled at least 24 hours before the period ends."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "items": [
          "**Model choice.** Switch models during a conversation and load your own GGUF model from a URL.",
          "**Documents.** Attach PDF, text or Markdown files; the app searches them on the phone and shows the passages used.",
          "**Images.** An optional add-on file lets catalogue models read photos.",
          "**Assistants and thinking mode.** Eight preset roles, and a panel that shows a reasoning model’s steps.",
          "**Benchmark, speech and backup.** Built-in speed test, on-device read-aloud and export of chats to one JSON file."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The privacy policy says AI processing happens on the device, while several services handle other data.** RevenueCat receives an app-generated ID and purchase records. PostHog stores anonymous event counts and cleaned error messages in the United States and discards IP addresses, according to the policy.",
          "On iOS the app does not ask for tracking permission and requests non-personalised ads. The Google Play data safety section says location, app activity and two other data types may be shared, and states that data cannot be deleted; the policy says switching off usage counts deletes the install ID and unsent counts."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "These are the developer’s statements. PromptQuorum has not inspected the app’s network traffic."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / licence",
          "Why pick it"
        ],
        "rows": [
          {
            "App": "[PocketPal AI](/power-local-llm/pocketpal-ai-review)",
            "Platforms": "iOS, Android",
            "Price / licence": "Open-source code you can inspect on both phone systems",
            "Why pick it": "Free / MIT"
          },
          {
            "App": "[Layla](/power-local-llm/layla-review)",
            "Platforms": "iOS, Android",
            "Price / licence": "A companion-style assistant with a paid tier",
            "Why pick it": "Freemium / closed source"
          },
          {
            "App": "[Maid](/power-local-llm/maid-review)",
            "Platforms": "Android",
            "Price / licence": "An open-source Android client",
            "Why pick it": "Free / MIT"
          }
        ],
        "note": "Details come from each app’s own review on this site; none was compared by test."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Private AI Models the same as Personal LLM?",
            "a": "Yes. Both store listings say it is the same app under a new name."
          },
          {
            "q": "Can I remove the ads?",
            "a": "Yes, through Pro, as a subscription or a one-time purchase. The store listing also says no ads load while the phone is offline."
          },
          {
            "q": "Are the models covered by one licence?",
            "a": "No. Each model has its own terms; the app’s terms give Apache 2.0 for Qwen and the Gemma Terms of Use for Gemma as examples."
          },
          {
            "q": "Which languages does the interface offer?",
            "a": "The App Store lists English and nine others, including German, French, Japanese, Korean, Spanish, Portuguese and Chinese."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Private AI Models suits people who want to chat with a small open model on a phone and accept ads or pay to remove them. It does not suit readers who require an open-source client or a named legal operator; for open code PocketPal AI is the closer match. Speed and answer quality were not tested."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Official site](https://llm.chinesepowered.com/)",
          "[App Store listing and version history](https://apps.apple.com/app/id6754661513)",
          "[Google Play listing](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)",
          "[Privacy policy](https://llm.chinesepowered.com/privacy.html)",
          "[Terms of use](https://llm.chinesepowered.com/terms.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[PocketPal AI](/power-local-llm/pocketpal-ai-review) — open-source model chat for iOS and Android.",
          "[Layla](/power-local-llm/layla-review) — a local companion app for phones.",
          "[Maid](/power-local-llm/maid-review) — an open-source Android chat client.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "Private AI Models Review: Local Chat That Still Shows Ads",
      "description": "Private AI Models, formerly Personal LLM, runs open models on your phone. The free version shows ads and its store label lists data linked to you.",
      "url": "https://www.promptquorum.com/power-local-llm/private-ai-models-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Private AI Models",
          "operatingSystem": "iOS, Android",
          "softwareVersion": "1.4.8",
          "url": "https://llm.chinesepowered.com/"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/private-ai-models-review"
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
          "name": "Private AI Models Review",
          "item": "https://www.promptquorum.com/power-local-llm/private-ai-models-review"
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
    "theme": "Mobile & Edge LLMs",
    "title": "Private AI Models im Check: Lokaler Chat mit Werbung",
    "seoTitle": "Private AI Models: Lokaler KI-Chat, aber mit Werbung",
    "intro": "Private AI Models, früher Personal LLM, ist eine Chat-App für iPhone und Android, die offene Modelle direkt auf dem Smartphone ausführt. Version 1.4.8 erschien am 23. Dezember 2026. Grundlage sind die offizielle Website, beide Store-Einträge, die Datenschutzerklärung und die Nutzungsbedingungen; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "Private AI Models, früher Personal LLM, rechnet offene Modelle auf dem Handy. Gratis mit Werbung; das Store-Label nennt Daten, die Ihnen zugeordnet werden.",
    "twitterDescription": "Private AI Models im Check: lokale KI auf iPhone und Android, Umgang mit Daten in der Gratisversion, Pro-Preise und Grenzen.",
    "audience": "Besitzer von iPhones und Android-Geräten, die offline chatten wollen und wissen möchten, was trotzdem das Gerät verlässt.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "private ai models test",
    "targetKeywords": [
      "private ai models test",
      "personal llm app",
      "offline llm app iphone",
      "lokale ki chat android",
      "personal llm erfahrungen"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Gemma 4",
      "GLM 4.6V",
      "Ministral 3"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android"
    ],
    "leadAnswerBlock": "**Private AI Models ist eine kostenlose Offline-Chat-App für iPhone und Android, die laut Hersteller Antworten auf dem Gerät berechnet.** **Der Haken: Die Gratisversion zeigt Werbung, daher kontaktieren Teile der App externe Dienste.**",
    "quickAnswerTop": {
      "de": {
        "question": "Verlassen meine Chats das Handy?",
        "answer": "Laut Datenschutzerklärung bleiben Unterhaltungen auf dem Gerät und werden nicht erhoben. Als Ausnahme nennt sie eine Antwort, die Sie selbst melden.",
        "bullets": [
          "Modelle werden einmalig von Hugging Face oder ModelScope geladen; diese Dienste sehen Ihre IP-Adresse.",
          "Anonyme Nutzungszählungen lassen sich in den Einstellungen abschalten.",
          "Käufe laufen über den Store und RevenueCat."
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
        "label": "Bevor Sie Private AI Models installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Private AI Models?",
        "anchor": "what-is-private-ai-models"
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
            "text": "Private AI Models ist eine Smartphone-App, die ein offenes Sprachmodell lädt und danach ohne Server mit ihm chattet."
          },
          {
            "type": "plain-terms",
            "text": "Sie wählen ein Modell, das auf Ihr Gerät passt, laden es einmal und können laut Store-Eintrag auch im Flugmodus fragen."
          }
        ],
        "items": [
          "Aktuelle Version: 1.4.8, im App Store am 23. Dezember 2026 erschienen; Google Play nennt dasselbe Aktualisierungsdatum.",
          "Früherer Name: Personal LLM. Die Store-Einträge beschreiben sie als dieselbe App.",
          "Modelle im Katalog: Qwen 3.5, Gemma 4, GLM 4.6V Flash und Ministral 3, dazu jede GGUF-Datei per URL.",
          "Quellcode: Wir haben kein öffentliches Repository gefunden."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Private AI Models installieren",
        "content": "**Prüfen Sie Werbe- und Datenbedingungen und den Speicher Ihres Geräts, bevor Sie ein Modell laden.**",
        "items": [
          "Werbung und Label: In der Gratisversion liefert Google AdMob Anzeigen, und das vom Entwickler ausgefüllte [Datenschutz-Label im App Store](https://apps.apple.com/app/id6754661513) nennt ungefähren Standort, Geräte-ID und Nutzungsdaten als mit Ihnen verknüpft.",
          "Speicher: Jedes Modell ist ein Download von 0,8 bis 6 GB zusätzlich zur rund 86 MB großen App; ein Hinweis in der App zeigt, ob ein Modell in den Arbeitsspeicher passt.",
          "Antworten: Laut [Nutzungsbedingungen](https://llm.chinesepowered.com/terms.html) können sie falsch oder veraltet sein und sollen nicht für medizinische, rechtliche, finanzielle oder sicherheitsrelevante Entscheidungen dienen.",
          "Anbieter: Weder Datenschutzerklärung noch Bedingungen nennen Firma, Anschrift oder anwendbares Recht. Google Play führt Chinese Powered Labs mit US-Adresse, der App Store Nelson Lai als Verkäufer.",
          "Mac: Der App Store erlaubt die Installation auf Macs mit Apple Silicon, kennzeichnet die App aber als nicht für macOS verifiziert."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat Private AI Models weder installiert noch getestet."
      },
      "overview": {
        "id": "what-is-private-ai-models",
        "title": "Was ist Private AI Models?",
        "content": [
          "**Private AI Models ist eine Mobil-App ohne offenen Quellcode, die auf der Engine llama.cpp aufbaut.** Laut Entwickler nutzt sie Metal auf dem iPhone, OpenCL auf Snapdragon-Adreno-Grafik und sonst den Prozessor.",
          "Laut Store-Eintrag braucht es weder Konto noch Server. Nach dem Modell-Download funktioniert der Chat ohne Netz."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Die App ist in beiden Stores kostenlos; Pro ist ein optionaler Kauf.**"
        ],
        "columns": [
          "Angebot",
          "Details"
        ],
        "rows": [
          {
            "Angebot": "iPhone / iPad",
            "Details": "[App Store](https://apps.apple.com/app/id6754661513), iOS 16.4+"
          },
          {
            "Angebot": "Android",
            "Details": "[Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm), Android 7+"
          },
          {
            "Angebot": "Gratisversion",
            "Details": "Alle Modelle und Chatfunktionen, mit Werbung"
          },
          {
            "Angebot": "Pro",
            "Details": "Deutscher App Store: 5,99 € pro Monat, 22,99 € pro Jahr oder 44,99 € einmalig"
          },
          {
            "Angebot": "Website",
            "Details": "[llm.chinesepowered.com](https://llm.chinesepowered.com/)"
          },
          {
            "Angebot": "Datenschutz",
            "Details": "[Datenschutzerklärung (englisch)](https://llm.chinesepowered.com/privacy.html)"
          },
          {
            "Angebot": "Quellcode",
            "Details": "Kein öffentliches Repository gefunden"
          }
        ],
        "note": "Pro entfernt Werbung und ergänzt eigene Assistenten und Akzentfarben. Abos verlängern sich, wenn sie nicht mindestens 24 Stunden vor Ablauf gekündigt werden."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "items": [
          "**Modellwahl.** Modelle lassen sich mitten im Gespräch wechseln, eigene GGUF-Modelle per URL laden.",
          "**Dokumente.** PDF-, Text- und Markdown-Dateien anhängen; die App durchsucht sie auf dem Gerät und zeigt die genutzten Stellen.",
          "**Bilder.** Mit einer optionalen Zusatzdatei lesen die Katalogmodelle Fotos.",
          "**Assistenten und Denkmodus.** Acht vorgefertigte Rollen und ein Bereich, der die Schritte eines Reasoning-Modells zeigt.",
          "**Benchmark, Vorlesen, Sicherung.** Eingebauter Geschwindigkeitstest, Sprachausgabe auf dem Gerät und Export der Chats in eine JSON-Datei."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Datenschutzerklärung läuft die KI-Verarbeitung auf dem Gerät, während mehrere Dienste andere Daten verarbeiten.** RevenueCat erhält eine von der App erzeugte ID und Kaufdaten. PostHog speichert anonyme Ereigniszählungen und bereinigte Fehlermeldungen in den USA und verwirft laut Erklärung IP-Adressen.",
          "Unter iOS fragt die App keine Tracking-Erlaubnis ab und fordert nicht personalisierte Werbung an. Der Datensicherheitsbereich bei Google Play nennt Standort, App-Aktivität und zwei weitere Datenarten als möglicherweise geteilt und gibt an, Daten könnten nicht gelöscht werden; laut Erklärung löscht das Abschalten der Nutzungszählung die Installations-ID und nicht gesendete Zählungen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies sind Angaben des Entwicklers. PromptQuorum hat den Netzwerkverkehr der App nicht untersucht."
          }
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
          "Dafür spricht"
        ],
        "rows": [
          {
            "App": "[PocketPal AI](/de/power-local-llm/pocketpal-ai-review)",
            "Plattformen": "iOS, Android",
            "Preis / Lizenz": "Offener, prüfbarer Code auf beiden Handysystemen",
            "Dafür spricht": "Kostenlos / MIT"
          },
          {
            "App": "[Layla](/de/power-local-llm/layla-review)",
            "Plattformen": "iOS, Android",
            "Preis / Lizenz": "Begleiter-Assistent mit Bezahlstufe",
            "Dafür spricht": "Freemium / Closed Source"
          },
          {
            "App": "[Maid](/de/power-local-llm/maid-review)",
            "Plattformen": "Android",
            "Preis / Lizenz": "Quelloffener Android-Client",
            "Dafür spricht": "Kostenlos / MIT"
          }
        ],
        "note": "Die Angaben stammen aus den jeweiligen Beiträgen dieser Website; keine App wurde im Test verglichen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Private AI Models dasselbe wie Personal LLM?",
            "a": "Ja. Beide Store-Einträge sagen, es sei dieselbe App unter neuem Namen."
          },
          {
            "q": "Lässt sich die Werbung entfernen?",
            "a": "Ja, mit Pro als Abo oder Einmalkauf. Laut Store-Eintrag werden offline zudem keine Anzeigen geladen."
          },
          {
            "q": "Gilt für alle Modelle dieselbe Lizenz?",
            "a": "Nein. Jedes Modell hat eigene Bedingungen; als Beispiele nennen die App-Bedingungen Apache 2.0 für Qwen und die Gemma Terms of Use für Gemma."
          },
          {
            "q": "Welche Sprachen bietet die Oberfläche?",
            "a": "Der App Store listet Englisch und neun weitere, darunter Deutsch, Französisch, Japanisch, Koreanisch, Spanisch, Portugiesisch und Chinesisch."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Private AI Models passt zu Menschen, die auf dem Smartphone mit einem kleinen offenen Modell chatten wollen und Werbung hinnehmen oder für das Entfernen zahlen. Wer quelloffenen Code oder einen klar benannten Anbieter verlangt, ist hier nicht richtig; für offenen Code liegt PocketPal AI näher. Tempo und Antwortqualität wurden nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Offizielle Website](https://llm.chinesepowered.com/)",
          "[App-Store-Eintrag mit Versionsverlauf](https://apps.apple.com/app/id6754661513)",
          "[Google-Play-Eintrag](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)",
          "[Datenschutzerklärung](https://llm.chinesepowered.com/privacy.html)",
          "[Nutzungsbedingungen](https://llm.chinesepowered.com/terms.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[PocketPal AI](/de/power-local-llm/pocketpal-ai-review) — quelloffener Modell-Chat für iOS und Android.",
          "[Layla](/de/power-local-llm/layla-review) — lokale Begleiter-App für Smartphones.",
          "[Maid](/de/power-local-llm/maid-review) — quelloffener Android-Chat-Client.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Mobile & Edge LLMs",
    "title": "Private AI Models, análisis: chat local con anuncios",
    "seoTitle": "Private AI Models: chat de IA local, con anuncios",
    "intro": "Private AI Models, antes Personal LLM, es una app de chat para iPhone y Android que ejecuta modelos abiertos en el propio teléfono. La versión 1.4.8 salió el 23 de diciembre de 2026. Este análisis se basa en la web oficial, las dos fichas de tienda, la política de privacidad y las condiciones; PromptQuorum no ha instalado ni probado la app.",
    "metaDescription": "Private AI Models, antes Personal LLM, ejecuta modelos en tu móvil. La versión gratis muestra anuncios y la tienda cita datos vinculados a ti.",
    "twitterDescription": "Análisis de Private AI Models: IA local en iPhone y Android, qué datos maneja la versión gratis, precios Pro y límites.",
    "audience": "Usuarios de iPhone y Android que quieren chatear sin conexión y saber qué sale aun así del teléfono.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "private ai models análisis",
    "targetKeywords": [
      "private ai models análisis",
      "personal llm app",
      "app llm sin conexión iphone",
      "chat de ia local android",
      "personal llm opiniones"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Gemma 4",
      "GLM 4.6V",
      "Ministral 3"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android"
    ],
    "leadAnswerBlock": "**Private AI Models es una app gratuita de chat sin conexión para iPhone y Android que, según su desarrollador, calcula las respuestas en el teléfono.** **La pega: la versión gratis lleva anuncios, así que partes de la app sí contactan con servicios externos.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Salen mis chats del teléfono?",
        "answer": "Según la política de privacidad, las conversaciones se quedan en el dispositivo y no se recogen. La excepción que cita es una respuesta que tú decidas denunciar.",
        "bullets": [
          "Los modelos se descargan una vez de Hugging Face o ModelScope, que ven tu dirección IP.",
          "Los recuentos anónimos de uso se pueden desactivar en los ajustes.",
          "Las compras pasan por la tienda y RevenueCat."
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
        "label": "Antes de instalar Private AI Models",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Private AI Models?",
        "anchor": "what-is-private-ai-models"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones que describen las fuentes",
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
            "text": "Private AI Models es una app móvil que descarga un modelo de lenguaje abierto y luego chatea con él sin servidor."
          },
          {
            "type": "plain-terms",
            "text": "Eliges un modelo que quepa en tu teléfono, lo descargas una vez y, según la ficha de la tienda, puedes preguntar en modo avión."
          }
        ],
        "items": [
          "Versión actual: 1.4.8, publicada en la App Store el 23 de diciembre de 2026; Google Play muestra la misma fecha.",
          "Nombre anterior: Personal LLM. Las fichas la describen como la misma app.",
          "Modelos del catálogo: Qwen 3.5, Gemma 4, GLM 4.6V Flash y Ministral 3, además de cualquier archivo GGUF por URL.",
          "Código fuente: no hemos encontrado ningún repositorio público."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Private AI Models",
        "content": "**Revisa las condiciones de anuncios y datos y la memoria de tu teléfono antes de descargar un modelo.**",
        "items": [
          "Anuncios y etiqueta: Google AdMob sirve anuncios en la versión gratis, y la [etiqueta de privacidad de la App Store](https://apps.apple.com/app/id6754661513), rellenada por el desarrollador, indica ubicación aproximada, identificador del dispositivo y datos de uso vinculados a ti.",
          "Almacenamiento: cada modelo es una descarga de 0,8 a 6 GB, aparte de una app de unos 86 MB; un aviso en la app indica si el modelo cabe en la RAM.",
          "Respuestas: las [condiciones](https://llm.chinesepowered.com/terms.html) dicen que pueden ser erróneas o estar desfasadas y que no deben usarse para decisiones médicas, legales, financieras o de seguridad.",
          "Responsable: ni la política ni las condiciones nombran empresa, dirección o ley aplicable. Google Play lista a Chinese Powered Labs con una dirección en Estados Unidos; la App Store indica como vendedor a Nelson Lai.",
          "Mac: la App Store permite instalarla en Mac con Apple Silicon, pero la marca como no verificada para macOS."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Private AI Models."
      },
      "overview": {
        "id": "what-is-private-ai-models",
        "title": "¿Qué es Private AI Models?",
        "content": [
          "**Private AI Models es un cliente móvil de código cerrado basado en el motor llama.cpp.** El desarrollador afirma que usa Metal en iPhone, OpenCL en gráficos Snapdragon Adreno y el procesador en el resto.",
          "La ficha indica que no hace falta cuenta ni servidor. Tras descargar el modelo, el chat funciona sin red."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**La app se instala gratis desde ambas tiendas; Pro es una compra opcional.**"
        ],
        "columns": [
          "Opción",
          "Detalles"
        ],
        "rows": [
          {
            "Opción": "iPhone / iPad",
            "Detalles": "[App Store](https://apps.apple.com/app/id6754661513), iOS 16.4+"
          },
          {
            "Opción": "Android",
            "Detalles": "[Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm), Android 7+"
          },
          {
            "Opción": "Versión gratis",
            "Detalles": "Todos los modelos y funciones de chat, con anuncios"
          },
          {
            "Opción": "Pro",
            "Detalles": "App Store de España: 5,99 € al mes, 22,99 € al año o 44,99 € en un pago"
          },
          {
            "Opción": "Sitio web",
            "Detalles": "[llm.chinesepowered.com](https://llm.chinesepowered.com/)"
          },
          {
            "Opción": "Privacidad",
            "Detalles": "[Política de privacidad (en inglés)](https://llm.chinesepowered.com/privacy.html)"
          },
          {
            "Opción": "Código fuente",
            "Detalles": "No se ha encontrado repositorio público"
          }
        ],
        "note": "Pro quita los anuncios y añade asistentes propios y colores. Las suscripciones se renuevan si no se cancelan al menos 24 horas antes de que acabe el periodo."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describen las fuentes",
        "items": [
          "**Elección de modelo.** Puedes cambiar de modelo en plena conversación y cargar un GGUF propio desde una URL.",
          "**Documentos.** Adjunta PDF, texto o Markdown; la app los busca en el teléfono y muestra los fragmentos usados.",
          "**Imágenes.** Un archivo adicional opcional permite a los modelos del catálogo leer fotos.",
          "**Asistentes y modo de razonamiento.** Ocho roles predefinidos y un panel con los pasos del modelo razonador.",
          "**Prueba de velocidad, voz y copia.** Test integrado, lectura en voz alta en el dispositivo y exportación de chats a un archivo JSON."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**La política de privacidad afirma que el procesamiento de IA ocurre en el dispositivo, mientras varios servicios tratan otros datos.** RevenueCat recibe un identificador generado por la app y el registro de compra. PostHog guarda en Estados Unidos recuentos anónimos de eventos y errores depurados, y según la política descarta las direcciones IP.",
          "En iOS la app no pide permiso de seguimiento y solicita anuncios no personalizados. La sección de seguridad de datos de Google Play indica que pueden compartirse ubicación, actividad en la app y otros dos tipos, y que los datos no se pueden borrar; la política dice que al desactivar los recuentos se eliminan el identificador de instalación y los envíos pendientes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Son declaraciones del desarrollador. PromptQuorum no ha inspeccionado el tráfico de red de la app."
          }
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
          "Cuándo elegirla"
        ],
        "rows": [
          {
            "App": "[PocketPal AI](/es/power-local-llm/pocketpal-ai-review)",
            "Plataformas": "iOS, Android",
            "Precio / licencia": "Código abierto y revisable en ambos sistemas",
            "Cuándo elegirla": "Gratis / MIT"
          },
          {
            "App": "[Layla](/es/power-local-llm/layla-review)",
            "Plataformas": "iOS, Android",
            "Precio / licencia": "Asistente de compañía con plan de pago",
            "Cuándo elegirla": "Freemium / código cerrado"
          },
          {
            "App": "[Maid](/es/power-local-llm/maid-review)",
            "Plataformas": "Android",
            "Precio / licencia": "Cliente de código abierto para Android",
            "Cuándo elegirla": "Gratis / MIT"
          }
        ],
        "note": "Los datos proceden del análisis de cada app en este sitio; no se compararon con pruebas."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Private AI Models es lo mismo que Personal LLM?",
            "a": "Sí. Las dos fichas de tienda dicen que es la misma app con otro nombre."
          },
          {
            "q": "¿Se pueden quitar los anuncios?",
            "a": "Sí, con Pro, por suscripción o en un pago único. La ficha añade que sin conexión no se cargan anuncios."
          },
          {
            "q": "¿Todos los modelos tienen la misma licencia?",
            "a": "No. Cada modelo tiene sus condiciones; las de la app citan como ejemplo Apache 2.0 para Qwen y las condiciones de Gemma para Gemma."
          },
          {
            "q": "¿En qué idiomas está la interfaz?",
            "a": "La App Store enumera inglés y otros nueve, entre ellos español, alemán, francés, japonés, coreano, portugués y chino."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Private AI Models encaja con quien quiera chatear en el móvil con un modelo abierto pequeño y acepte anuncios o pague por quitarlos. No es para quien exija código abierto o un responsable legal identificado; para código abierto, PocketPal AI se acerca más. No se probaron la velocidad ni la calidad de las respuestas."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio oficial](https://llm.chinesepowered.com/)",
          "[Ficha e historial en App Store](https://apps.apple.com/app/id6754661513)",
          "[Ficha de Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)",
          "[Política de privacidad](https://llm.chinesepowered.com/privacy.html)",
          "[Condiciones de uso](https://llm.chinesepowered.com/terms.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[PocketPal AI](/es/power-local-llm/pocketpal-ai-review) — chat con modelos de código abierto para iOS y Android.",
          "[Layla](/es/power-local-llm/layla-review) — app local de compañía para el móvil.",
          "[Maid](/es/power-local-llm/maid-review) — cliente de chat de código abierto para Android.",
          "[Directorio de software de LLM locales](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Mobile & Edge LLMs",
    "title": "Private AI Models : un chat local avec publicité",
    "seoTitle": "Private AI Models : chat local, mais avec publicité",
    "intro": "Private AI Models, anciennement Personal LLM, est une application de discussion pour iPhone et Android qui exécute des modèles ouverts sur le téléphone. La version 1.4.8 est sortie le 23 décembre 2026. Cet article s’appuie sur le site officiel, les deux fiches de boutique, la politique de confidentialité et les conditions ; PromptQuorum n’a ni installé ni testé l’application.",
    "metaDescription": "Private AI Models, ex-Personal LLM, fait tourner des modèles sur votre mobile. La version gratuite a de la publicité et la fiche cite des données liées.",
    "twitterDescription": "Private AI Models : IA locale sur iPhone et Android, données traitées par la version gratuite, tarifs Pro et limites.",
    "audience": "Utilisateurs d’iPhone et d’Android qui veulent discuter hors ligne et savoir ce qui quitte malgré tout le téléphone.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "private ai models avis",
    "targetKeywords": [
      "private ai models avis",
      "application personal llm",
      "llm hors ligne iphone",
      "chat ia locale android",
      "personal llm avis"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Gemma 4",
      "GLM 4.6V",
      "Ministral 3"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android"
    ],
    "leadAnswerBlock": "**Private AI Models est une application gratuite de discussion hors ligne pour iPhone et Android qui, selon son développeur, calcule les réponses sur le téléphone.** **Le revers : l’offre gratuite affiche de la publicité, donc certaines parties de l’application contactent des services externes.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Mes discussions quittent-elles le téléphone ?",
        "answer": "D’après la politique de confidentialité, les conversations restent sur l’appareil et ne sont pas collectées. L’exception citée est une réponse que vous choisissez de signaler.",
        "bullets": [
          "Les modèles sont téléchargés une fois depuis Hugging Face ou ModelScope, qui voient votre adresse IP.",
          "Les comptages d’usage anonymes se désactivent dans les réglages.",
          "Les achats passent par la boutique et RevenueCat."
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
        "label": "Avant d’installer Private AI Models",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Private AI Models ?",
        "anchor": "what-is-private-ai-models"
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
        "label": "Lectures associées",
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
            "text": "Private AI Models est une application mobile qui télécharge un modèle de langage ouvert puis discute avec lui sans serveur."
          },
          {
            "type": "plain-terms",
            "text": "Vous choisissez un modèle adapté à votre téléphone, le téléchargez une fois et, selon la fiche de la boutique, pouvez l’interroger en mode avion."
          }
        ],
        "items": [
          "Version actuelle : 1.4.8, publiée sur l’App Store le 23 décembre 2026 ; Google Play affiche la même date.",
          "Ancien nom : Personal LLM. Les fiches la présentent comme la même application.",
          "Modèles du catalogue : Qwen 3.5, Gemma 4, GLM 4.6V Flash et Ministral 3, plus tout fichier GGUF via une URL.",
          "Code source : nous n’avons trouvé aucun dépôt public."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Private AI Models",
        "content": "**Vérifiez les conditions publicitaires, les données et la mémoire de votre téléphone avant de télécharger un modèle.**",
        "items": [
          "Publicité et étiquette : Google AdMob diffuse des annonces dans la version gratuite, et [l’étiquette de confidentialité de l’App Store](https://apps.apple.com/app/id6754661513), remplie par le développeur, mentionne la position approximative, l’identifiant de l’appareil et les données d’usage comme liés à vous.",
          "Stockage : chaque modèle pèse de 0,8 à 6 Go, en plus d’une application d’environ 86 Mo ; un badge indique si le modèle tient dans la RAM.",
          "Réponses : selon les [conditions](https://llm.chinesepowered.com/terms.html), elles peuvent être fausses ou périmées et ne doivent pas servir à des décisions médicales, juridiques, financières ou de sécurité.",
          "Éditeur : ni la politique ni les conditions ne nomment de société, d’adresse ou de droit applicable. Google Play indique Chinese Powered Labs avec une adresse aux États-Unis ; l’App Store désigne Nelson Lai comme vendeur.",
          "Mac : l’App Store permet l’installation sur les Mac Apple Silicon mais signale que l’application n’est pas vérifiée pour macOS."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Private AI Models."
      },
      "overview": {
        "id": "what-is-private-ai-models",
        "title": "Qu’est-ce que Private AI Models ?",
        "content": [
          "**Private AI Models est un client mobile au code fermé, construit sur le moteur llama.cpp.** Le développeur dit utiliser Metal sur iPhone, OpenCL sur les puces graphiques Snapdragon Adreno et le processeur ailleurs.",
          "La fiche précise qu’aucun compte ni serveur n’est requis. Une fois le modèle téléchargé, la discussion fonctionne sans réseau."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**L’application est gratuite dans les deux boutiques ; Pro est un achat facultatif.**"
        ],
        "columns": [
          "Offre",
          "Détails"
        ],
        "rows": [
          {
            "Offre": "iPhone / iPad",
            "Détails": "[App Store](https://apps.apple.com/app/id6754661513), iOS 16.4+"
          },
          {
            "Offre": "Android",
            "Détails": "[Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm), Android 7+"
          },
          {
            "Offre": "Version gratuite",
            "Détails": "Tous les modèles et fonctions de discussion, avec publicité"
          },
          {
            "Offre": "Pro",
            "Détails": "App Store français : 5,99 € par mois, 22,99 € par an ou 44,99 € en une fois"
          },
          {
            "Offre": "Site web",
            "Détails": "[llm.chinesepowered.com](https://llm.chinesepowered.com/)"
          },
          {
            "Offre": "Confidentialité",
            "Détails": "[Politique de confidentialité (en anglais)](https://llm.chinesepowered.com/privacy.html)"
          },
          {
            "Offre": "Code source",
            "Détails": "Aucun dépôt public trouvé"
          }
        ],
        "note": "Pro supprime la publicité et ajoute des assistants personnalisés et des couleurs. L’abonnement se renouvelle s’il n’est pas résilié au moins 24 heures avant l’échéance."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "items": [
          "**Choix du modèle.** Changez de modèle en cours de discussion et chargez votre propre GGUF depuis une URL.",
          "**Documents.** Joignez des PDF, textes ou fichiers Markdown ; la recherche se fait sur le téléphone et les passages utilisés sont indiqués.",
          "**Images.** Un fichier complémentaire facultatif permet aux modèles du catalogue de lire des photos.",
          "**Assistants et mode réflexion.** Huit rôles prêts à l’emploi et un panneau montrant les étapes d’un modèle de raisonnement.",
          "**Mesure, lecture vocale, sauvegarde.** Test de vitesse intégré, lecture à voix haute sur l’appareil et export des discussions en JSON."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**La politique de confidentialité affirme que le traitement de l’IA a lieu sur l’appareil, tandis que plusieurs services gèrent d’autres données.** RevenueCat reçoit un identifiant généré par l’application et l’historique d’achat. PostHog conserve aux États-Unis des comptages d’événements anonymes et des messages d’erreur nettoyés, et écarte les adresses IP selon la politique.",
          "Sur iOS, l’application ne demande pas l’autorisation de suivi et sollicite des publicités non personnalisées. La section sécurité des données de Google Play indique que la position, l’activité dans l’application et deux autres types peuvent être partagés et que les données ne peuvent pas être supprimées ; selon la politique, désactiver les comptages efface l’identifiant d’installation et les envois en attente."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Il s’agit des déclarations du développeur. PromptQuorum n’a pas inspecté le trafic réseau de l’application."
          }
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
          "Pourquoi la choisir"
        ],
        "rows": [
          {
            "Application": "[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review)",
            "Plateformes": "iOS, Android",
            "Prix / licence": "Code ouvert et vérifiable sur les deux systèmes",
            "Pourquoi la choisir": "Gratuit / MIT"
          },
          {
            "Application": "[Layla](/fr/power-local-llm/layla-review)",
            "Plateformes": "iOS, Android",
            "Prix / licence": "Assistant compagnon avec offre payante",
            "Pourquoi la choisir": "Freemium / code fermé"
          },
          {
            "Application": "[Maid](/fr/power-local-llm/maid-review)",
            "Plateformes": "Android",
            "Prix / licence": "Client Android open source",
            "Pourquoi la choisir": "Gratuit / MIT"
          }
        ],
        "note": "Ces informations viennent de l’article consacré à chaque application sur ce site ; aucune comparaison par test."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Private AI Models et Personal LLM, est-ce la même chose ?",
            "a": "Oui. Les deux fiches indiquent qu’il s’agit de la même application sous un nouveau nom."
          },
          {
            "q": "Peut-on supprimer la publicité ?",
            "a": "Oui, avec Pro, par abonnement ou achat unique. La fiche ajoute qu’aucune annonce ne se charge hors ligne."
          },
          {
            "q": "Les modèles ont-ils tous la même licence ?",
            "a": "Non. Chaque modèle a ses conditions ; celles de l’application citent Apache 2.0 pour Qwen et les conditions Gemma pour Gemma."
          },
          {
            "q": "Quelles langues propose l’interface ?",
            "a": "L’App Store cite l’anglais et neuf autres, dont le français, l’allemand, le japonais, le coréen, l’espagnol, le portugais et le chinois."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Private AI Models convient à qui veut discuter sur son téléphone avec un petit modèle ouvert et accepte la publicité ou paie pour la retirer. Il ne convient pas à qui exige un code ouvert ou un éditeur clairement identifié ; pour le code ouvert, PocketPal AI s’en approche davantage. Vitesse et qualité des réponses n’ont pas été testées."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site officiel](https://llm.chinesepowered.com/)",
          "[Fiche et historique App Store](https://apps.apple.com/app/id6754661513)",
          "[Fiche Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)",
          "[Politique de confidentialité](https://llm.chinesepowered.com/privacy.html)",
          "[Conditions d’utilisation](https://llm.chinesepowered.com/terms.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[PocketPal AI](/fr/power-local-llm/pocketpal-ai-review) — discussion avec des modèles, en open source, sur iOS et Android.",
          "[Layla](/fr/power-local-llm/layla-review) — application compagnon locale pour mobile.",
          "[Maid](/fr/power-local-llm/maid-review) — client de discussion Android open source.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Mobile & Edge LLMs",
    "title": "Private AI Models評価：広告ありのローカルAIチャット",
    "seoTitle": "Private AI Models評価：広告ありのローカルAI",
    "intro": "Private AI Models（旧名Personal LLM）は、公開モデルをスマートフォン本体で動かすiPhone・Android向けチャットアプリです。バージョン1.4.8は2026年12月23日に公開されました。公式サイト、両ストアの掲載情報、プライバシーポリシー、利用規約をもとにしています。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Private AI Models（旧Personal LLM）は公開モデルを端末内で実行するアプリです。無料版は広告付きで、ストアの表示には利用者に関連付けられるデータが挙げられています。",
    "twitterDescription": "Private AI Modelsの評価：iPhoneとAndroidのローカルAI、無料版が扱うデータ、Proの価格と注意点。",
    "audience": "オフラインで会話したく、それでも端末の外に出る情報を知りたいiPhone・Android利用者。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "private ai models 評価",
    "targetKeywords": [
      "private ai models 評価",
      "personal llm アプリ",
      "オフラインLLM iPhone",
      "ローカルAIチャット android",
      "personal llm レビュー"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Gemma 4",
      "GLM 4.6V",
      "Ministral 3"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android"
    ],
    "leadAnswerBlock": "**Private AI Modelsは、開発者によると回答を端末内で計算するiPhone・Android向けの無料オフラインチャットアプリです。** **ただし無料版には広告があるため、アプリの一部は外部サービスと通信します。**",
    "quickAnswerTop": {
      "ja": {
        "question": "会話は端末の外に送られますか？",
        "answer": "プライバシーポリシーによると、会話は端末内にとどまり収集されません。例外として挙げられているのは、利用者が自分で報告した回答です。",
        "bullets": [
          "モデルはHugging FaceまたはModelScopeから一度ダウンロードし、その際IPアドレスが相手に見えます。",
          "匿名の利用回数の送信は設定でオフにできます。",
          "購入はストアとRevenueCatを通じて処理されます。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡易回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Private AI Modelsをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Private AI Modelsとは",
        "anchor": "what-is-private-ai-models"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源が説明している機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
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
            "text": "Private AI Modelsは、公開されている言語モデルをダウンロードし、サーバーなしで会話するスマホアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "端末に合うモデルを選んで一度ダウンロードすれば、ストアの説明では機内モードでも質問できます。"
          }
        ],
        "items": [
          "最新版：1.4.8（App Storeで2026年12月23日公開、Google Playの更新日も同じ）。",
          "旧名称：Personal LLM。ストアでは同じアプリと説明されています。",
          "収録モデル：Qwen 3.5、Gemma 4、GLM 4.6V Flash、Ministral 3。URL指定で任意のGGUFも利用できます。",
          "ソースコード：公開リポジトリは見つかりませんでした。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Private AI Modelsをインストールする前に",
        "content": "**モデルを入れる前に、広告とデータの扱い、端末のメモリを確認してください。**",
        "items": [
          "広告と表示：無料版はGoogle AdMobの広告を表示します。開発者が記入した[App Storeのプライバシー表示](https://apps.apple.com/app/id6754661513)では、おおよその位置情報、デバイスID、利用状況データが利用者に関連付けられるとされています。",
          "容量：約86MBのアプリに加え、モデルは1つ0.8〜6GBです。RAMに収まるかどうかはアプリ内の表示で分かります。",
          "回答：[利用規約](https://llm.chinesepowered.com/terms.html)は、回答が誤りや古い内容を含む可能性があり、医療・法律・金融・安全に関する判断に使うべきでないとしています。",
          "運営者：ポリシーと規約には会社名、住所、準拠法の記載がありません。Google Playは米国の住所を持つChinese Powered Labs、App Storeは販売者としてNelson Laiを表示しています。",
          "Mac：Apple Silicon搭載Macにも導入できますが、App StoreにはmacOS向けに未検証と表示されています。"
        ],
        "note": "2026年12月25日に確認しました。PromptQuorumはPrivate AI Modelsをインストール・テストしていません。"
      },
      "overview": {
        "id": "what-is-private-ai-models",
        "title": "Private AI Modelsとは",
        "content": [
          "**Private AI Modelsは、llama.cppエンジンを使うソース非公開のモバイルアプリです。** 開発者によると、iPhoneではMetal、Snapdragon AdrenoのGPUではOpenCL、その他ではCPUで動作します。",
          "ストアの説明では、アカウントもサーバーも不要です。モデルを入れた後は通信なしで会話できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**アプリは両ストアで無料です。Proは任意の購入です。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "iPhone / iPad",
            "内容": "[App Store](https://apps.apple.com/app/id6754661513), iOS 16.4+"
          },
          {
            "項目": "Android",
            "内容": "[Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm), Android 7+"
          },
          {
            "項目": "無料版",
            "内容": "全モデルと会話機能（広告あり）"
          },
          {
            "項目": "Pro",
            "内容": "日本のApp Store：月額¥800、年額¥3,000、買い切り¥6,000"
          },
          {
            "項目": "公式サイト",
            "内容": "[llm.chinesepowered.com](https://llm.chinesepowered.com/)"
          },
          {
            "項目": "プライバシー",
            "内容": "[プライバシーポリシー（英語）](https://llm.chinesepowered.com/privacy.html)"
          },
          {
            "項目": "ソースコード",
            "内容": "公開リポジトリは確認できず"
          }
        ],
        "note": "Proは広告を消し、独自アシスタントとアクセントカラーを追加します。定期購入は期間終了の24時間前までに解約しないと自動更新されます。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源が説明している機能",
        "items": [
          "**モデル選択。** 会話の途中でモデルを切り替え、URLから独自のGGUFも読み込めます。",
          "**文書。** PDF・テキスト・Markdownを添付すると端末内で検索し、使った箇所を示します。",
          "**画像。** 任意の追加ファイルを入れると、収録モデルが写真を読み取れます。",
          "**アシスタントと思考モード。** 8種類の役割設定と、推論モデルの手順を示すパネルがあります。",
          "**計測・読み上げ・バックアップ。** 速度テスト、端末内の音声読み上げ、会話のJSON書き出しに対応します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**プライバシーポリシーはAIの処理が端末内で行われるとしつつ、他のデータは複数のサービスが扱うとしています。** RevenueCatはアプリが生成したIDと購入記録を受け取ります。PostHogは匿名の操作回数と整理済みのエラー内容を米国に保存し、ポリシーではIPアドレスは破棄されるとしています。",
          "iOS版はトラッキング許可を求めず、非パーソナライズ広告を要求します。Google Playのデータセーフティ欄は、位置情報、アプリの操作ほか2種類が共有される可能性があり、データは削除できないとしています。ポリシーでは、利用回数の送信をオフにするとインストールIDと未送信分が削除されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これらは開発者の説明です。PromptQuorumは通信内容を調べていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応OS",
          "価格・ライセンス",
          "選ぶ理由"
        ],
        "rows": [
          {
            "アプリ": "[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review)",
            "対応OS": "iOS, Android",
            "価格・ライセンス": "両OSで使えてコードを確認できる",
            "選ぶ理由": "無料 / MIT"
          },
          {
            "アプリ": "[Layla](/ja/power-local-llm/layla-review)",
            "対応OS": "iOS, Android",
            "価格・ライセンス": "有料枠のあるコンパニオン型",
            "選ぶ理由": "フリーミアム / 非公開"
          },
          {
            "アプリ": "[Maid](/ja/power-local-llm/maid-review)",
            "対応OS": "Android",
            "価格・ライセンス": "オープンソースのAndroidクライアント",
            "選ぶ理由": "無料 / MIT"
          }
        ],
        "note": "内容は当サイトの各アプリ記事によるもので、実機で比較したものではありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Personal LLMと同じアプリですか？",
            "a": "はい。両ストアとも、名称が変わった同じアプリと説明しています。"
          },
          {
            "q": "広告は消せますか？",
            "a": "Proを定期購入または買い切りすると消せます。ストアの説明では、オフライン中は広告も読み込まれません。"
          },
          {
            "q": "モデルのライセンスは共通ですか？",
            "a": "いいえ。モデルごとに条件があり、アプリの規約は例としてQwenのApache 2.0とGemmaの利用規約を挙げています。"
          },
          {
            "q": "画面の表示言語は？",
            "a": "App Storeには英語のほか、日本語を含む9言語が掲載されています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "Private AI Modelsは、小型の公開モデルとスマホで会話したく、広告を受け入れるか有料で外せる人に向きます。オープンソースや運営主体の明示を必須とする人には向きません。コードの公開を重視するならPocketPal AIが近い選択肢です。速度と回答品質は検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[公式サイト](https://llm.chinesepowered.com/)",
          "[App Storeの掲載と更新履歴](https://apps.apple.com/app/id6754661513)",
          "[Google Playの掲載](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)",
          "[プライバシーポリシー](https://llm.chinesepowered.com/privacy.html)",
          "[利用規約](https://llm.chinesepowered.com/terms.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[PocketPal AI](/ja/power-local-llm/pocketpal-ai-review) — iOS・Android向けのオープンソースのモデルチャット。",
          "[Layla](/ja/power-local-llm/layla-review) — スマホで動くコンパニオン型アプリ。",
          "[Maid](/ja/power-local-llm/maid-review) — オープンソースのAndroidチャットクライアント。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "theme": "Mobile & Edge LLMs",
    "title": "Private AI Models: chat local que exibe anúncios",
    "seoTitle": "Private AI Models: IA local no celular, com anúncios",
    "intro": "O Private AI Models, antes chamado Personal LLM, é um app de chat para iPhone e Android que executa modelos abertos no próprio aparelho. A versão 1.4.8 saiu em 23 de dezembro de 2026. Esta análise usa o site oficial, as duas páginas de loja, a política de privacidade e os termos; a PromptQuorum não instalou nem testou o app.",
    "metaDescription": "Private AI Models, antigo Personal LLM, roda modelos abertos no celular. A versão grátis tem anúncios e a loja cita dados vinculados a você.",
    "twitterDescription": "Análise do Private AI Models: IA local em iPhone e Android, dados tratados na versão grátis, preços do Pro e limites.",
    "audience": "Donos de iPhone e Android que querem conversar offline e saber o que ainda sai do aparelho.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "private ai models análise",
    "targetKeywords": [
      "private ai models análise",
      "app personal llm",
      "llm offline iphone",
      "chat de ia local android",
      "personal llm avaliação"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Gemma 4",
      "GLM 4.6V",
      "Ministral 3"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android"
    ],
    "leadAnswerBlock": "**O Private AI Models é um app gratuito de chat offline para iPhone e Android que, segundo o desenvolvedor, calcula as respostas no próprio celular.** **O porém: a versão grátis tem anúncios, então partes do app entram em contato com serviços externos.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Minhas conversas saem do celular?",
        "answer": "Segundo a política de privacidade, as conversas ficam no aparelho e não são coletadas. A exceção citada é uma resposta que você decidir denunciar.",
        "bullets": [
          "Os modelos são baixados uma vez do Hugging Face ou ModelScope, que veem seu endereço IP.",
          "A contagem anônima de uso pode ser desligada nas configurações.",
          "As compras passam pela loja e pela RevenueCat."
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
        "label": "Antes de instalar o Private AI Models",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Private AI Models?",
        "anchor": "what-is-private-ai-models"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos descritos pelas fontes",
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
        "label": "Veredicto",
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
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Private AI Models é um app de celular que baixa um modelo de linguagem aberto e depois conversa com ele sem servidor."
          },
          {
            "type": "plain-terms",
            "text": "Você escolhe um modelo que caiba no aparelho, baixa uma vez e, segundo a página da loja, pode perguntar até no modo avião."
          }
        ],
        "items": [
          "Versão atual: 1.4.8, publicada na App Store em 23 de dezembro de 2026; o Google Play mostra a mesma data.",
          "Nome anterior: Personal LLM. As lojas o descrevem como o mesmo app.",
          "Modelos do catálogo: Qwen 3.5, Gemma 4, GLM 4.6V Flash e Ministral 3, além de qualquer arquivo GGUF por URL.",
          "Código-fonte: não encontramos repositório público."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Private AI Models",
        "content": "**Confira as condições de anúncios e dados e a memória do celular antes de baixar um modelo.**",
        "items": [
          "Anúncios e rótulo: o Google AdMob exibe anúncios na versão grátis, e o [rótulo de privacidade da App Store](https://apps.apple.com/app/id6754661513), preenchido pelo desenvolvedor, lista localização aproximada, ID do aparelho e dados de uso como vinculados a você.",
          "Armazenamento: cada modelo é um download de 0,8 a 6 GB, além de um app de cerca de 86 MB; um selo no app indica se o modelo cabe na RAM.",
          "Respostas: os [termos](https://llm.chinesepowered.com/terms.html) dizem que podem estar erradas ou desatualizadas e não devem basear decisões médicas, jurídicas, financeiras ou de segurança.",
          "Responsável: nem a política nem os termos informam empresa, endereço ou lei aplicável. O Google Play lista a Chinese Powered Labs com endereço nos Estados Unidos; a App Store indica Nelson Lai como vendedor.",
          "Mac: a App Store permite instalar em Macs com Apple Silicon, mas marca o app como não verificado para macOS."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o Private AI Models."
      },
      "overview": {
        "id": "what-is-private-ai-models",
        "title": "O que é o Private AI Models?",
        "content": [
          "**O Private AI Models é um cliente móvel de código fechado baseado no motor llama.cpp.** O desenvolvedor diz usar Metal no iPhone, OpenCL nas GPUs Snapdragon Adreno e o processador nos demais.",
          "A página da loja afirma que não é preciso conta nem servidor. Depois de baixar o modelo, o chat funciona sem rede."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O app é gratuito nas duas lojas; o Pro é uma compra opcional.**"
        ],
        "columns": [
          "Opção",
          "Detalhes"
        ],
        "rows": [
          {
            "Opção": "iPhone / iPad",
            "Detalhes": "[App Store](https://apps.apple.com/app/id6754661513), iOS 16.4+"
          },
          {
            "Opção": "Android",
            "Detalhes": "[Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm), Android 7+"
          },
          {
            "Opção": "Versão grátis",
            "Detalhes": "Todos os modelos e recursos de chat, com anúncios"
          },
          {
            "Opção": "Pro",
            "Detalhes": "App Store do Brasil: R$ 29,90 por mês, R$ 129,90 por ano ou R$ 249,90 em pagamento único"
          },
          {
            "Opção": "Site",
            "Detalhes": "[llm.chinesepowered.com](https://llm.chinesepowered.com/)"
          },
          {
            "Opção": "Privacidade",
            "Detalhes": "[Política de privacidade (em inglês)](https://llm.chinesepowered.com/privacy.html)"
          },
          {
            "Opção": "Código-fonte",
            "Detalhes": "Nenhum repositório público encontrado"
          }
        ],
        "note": "O Pro remove os anúncios e adiciona assistentes próprios e cores. A assinatura se renova se não for cancelada pelo menos 24 horas antes do fim do período."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos pelas fontes",
        "items": [
          "**Escolha de modelo.** Troque de modelo no meio da conversa e carregue um GGUF seu por URL.",
          "**Documentos.** Anexe PDF, texto ou Markdown; o app pesquisa no aparelho e mostra os trechos usados.",
          "**Imagens.** Um arquivo adicional opcional permite que os modelos do catálogo leiam fotos.",
          "**Assistentes e modo de raciocínio.** Oito papéis prontos e um painel com os passos do modelo de raciocínio.",
          "**Teste, voz e backup.** Teste de velocidade embutido, leitura em voz alta no aparelho e exportação das conversas em JSON."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A política de privacidade afirma que o processamento de IA acontece no aparelho, enquanto vários serviços tratam outros dados.** A RevenueCat recebe um ID gerado pelo app e o registro de compra. A PostHog guarda nos Estados Unidos contagens anônimas de eventos e erros filtrados e, segundo a política, descarta endereços IP.",
          "No iOS o app não pede permissão de rastreamento e solicita anúncios não personalizados. A seção de segurança de dados do Google Play indica que localização, atividade no app e outros dois tipos podem ser compartilhados e que os dados não podem ser excluídos; pela política, desligar a contagem apaga o ID de instalação e os envios pendentes."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "São declarações do desenvolvedor. A PromptQuorum não inspecionou o tráfego de rede do app."
          }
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
          "Quando escolher"
        ],
        "rows": [
          {
            "App": "[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review)",
            "Plataformas": "iOS, Android",
            "Preço / licença": "Código aberto e auditável nos dois sistemas",
            "Quando escolher": "Grátis / MIT"
          },
          {
            "App": "[Layla](/pt/power-local-llm/layla-review)",
            "Plataformas": "iOS, Android",
            "Preço / licença": "Assistente de companhia com plano pago",
            "Quando escolher": "Freemium / código fechado"
          },
          {
            "App": "[Maid](/pt/power-local-llm/maid-review)",
            "Plataformas": "Android",
            "Preço / licença": "Cliente Android de código aberto",
            "Quando escolher": "Grátis / MIT"
          }
        ],
        "note": "As informações vêm da análise de cada app neste site; nenhum foi comparado por teste."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Private AI Models e Personal LLM são o mesmo app?",
            "a": "Sim. As duas lojas dizem que é o mesmo app com novo nome."
          },
          {
            "q": "Dá para remover os anúncios?",
            "a": "Sim, com o Pro, por assinatura ou compra única. A loja diz ainda que nenhum anúncio carrega offline."
          },
          {
            "q": "Os modelos têm a mesma licença?",
            "a": "Não. Cada modelo tem seus termos; os do app citam Apache 2.0 para Qwen e os termos do Gemma para o Gemma."
          },
          {
            "q": "Em quais idiomas está a interface?",
            "a": "A App Store lista inglês e outros nove, incluindo português, alemão, francês, japonês, coreano, espanhol e chinês."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O Private AI Models atende quem quer conversar no celular com um modelo aberto pequeno e aceita anúncios ou paga para tirá-los. Não serve para quem exige código aberto ou um responsável identificado; para código aberto, o PocketPal AI chega mais perto. Velocidade e qualidade das respostas não foram testadas."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site oficial](https://llm.chinesepowered.com/)",
          "[Página e histórico na App Store](https://apps.apple.com/app/id6754661513)",
          "[Página no Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)",
          "[Política de privacidade](https://llm.chinesepowered.com/privacy.html)",
          "[Termos de uso](https://llm.chinesepowered.com/terms.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[PocketPal AI](/pt/power-local-llm/pocketpal-ai-review) — chat com modelos, de código aberto, para iOS e Android.",
          "[Layla](/pt/power-local-llm/layla-review) — app local de companhia para celular.",
          "[Maid](/pt/power-local-llm/maid-review) — cliente de chat Android de código aberto.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Mobile & Edge LLMs",
    "title": "مراجعة Private AI Models: محادثة محلية تعرض إعلانات",
    "seoTitle": "Private AI Models: محادثة محلية على الهاتف بإعلانات",
    "intro": "تطبيق Private AI Models، واسمه السابق Personal LLM، تطبيق محادثة لهواتف iPhone وAndroid يشغّل النماذج المفتوحة على الهاتف نفسه. صدر الإصدار 1.4.8 في 23 ديسمبر 2026. تستند هذه المراجعة إلى الموقع الرسمي وصفحتي المتجرين وسياسة الخصوصية والشروط؛ ولم تقم PromptQuorum بتثبيت التطبيق أو اختباره.",
    "metaDescription": "تطبيق Private AI Models يشغّل نماذج مفتوحة على هاتفك. النسخة المجانية تعرض إعلانات، وبطاقة المتجر تذكر بيانات مرتبطة بك.",
    "twitterDescription": "مراجعة Private AI Models: ذكاء اصطناعي محلي على iPhone وAndroid، والبيانات في النسخة المجانية، وأسعار Pro والقيود.",
    "audience": "مستخدمو iPhone وAndroid الذين يريدون المحادثة دون اتصال ومعرفة ما يغادر الهاتف رغم ذلك.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة private ai models",
    "targetKeywords": [
      "مراجعة private ai models",
      "تطبيق personal llm",
      "نموذج لغوي دون اتصال iphone",
      "محادثة ذكاء اصطناعي محلي android",
      "personal llm مراجعة"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Gemma 4",
      "GLM 4.6V",
      "Ministral 3"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android"
    ],
    "leadAnswerBlock": "**Private AI Models تطبيق مجاني للمحادثة دون اتصال على iPhone وAndroid يحسب الإجابات على الهاتف بحسب مطوّره.** **الثمن: النسخة المجانية تعرض إعلانات، لذا تتصل أجزاء من التطبيق بخدمات خارجية.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل تغادر محادثاتي الهاتف؟",
        "answer": "وفق سياسة الخصوصية تبقى المحادثات على الجهاز ولا تُجمع. والاستثناء المذكور هو إجابة تختار أنت الإبلاغ عنها.",
        "bullets": [
          "تُنزَّل النماذج مرة واحدة من Hugging Face أو ModelScope، ويرى كل منهما عنوان IP الخاص بك.",
          "يمكن إيقاف عدّ الاستخدام المجهول من الإعدادات.",
          "تمر المشتريات عبر المتجر وخدمة RevenueCat."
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
        "label": "قبل تثبيت Private AI Models",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Private AI Models؟",
        "anchor": "what-is-private-ai-models"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات التي تصفها المصادر",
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
            "text": "Private AI Models تطبيق هاتف ينزّل نموذجًا لغويًا مفتوحًا ثم يحادثه دون خادم."
          },
          {
            "type": "plain-terms",
            "text": "تختار نموذجًا يناسب هاتفك وتنزّله مرة واحدة، ثم تسأله حتى في وضع الطيران بحسب صفحة المتجر."
          }
        ],
        "items": [
          "الإصدار الحالي: 1.4.8، صدر في App Store يوم 23 ديسمبر 2026، ويعرض Google Play تاريخ التحديث نفسه.",
          "الاسم السابق: Personal LLM، وتصفه صفحتا المتجرين بأنه التطبيق نفسه.",
          "نماذج الكتالوج: Qwen 3.5 وGemma 4 وGLM 4.6V Flash وMinistral 3، إضافة إلى أي ملف GGUF عبر رابط.",
          "الشيفرة المصدرية: لم نعثر على مستودع عام."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Private AI Models",
        "content": "**راجع شروط الإعلانات والبيانات وذاكرة هاتفك قبل تنزيل أي نموذج.**",
        "items": [
          "الإعلانات والبطاقة: تعرض النسخة المجانية إعلانات Google AdMob، وتذكر [بطاقة الخصوصية في App Store](https://apps.apple.com/app/id6754661513)، التي يملؤها المطوّر، أن الموقع التقريبي ومعرّف الجهاز وبيانات الاستخدام مرتبطة بك.",
          "التخزين: كل نموذج تنزيل بحجم 0.8 إلى 6 جيجابايت فوق تطبيق حجمه نحو 86 ميجابايت؛ وتبيّن علامة داخل التطبيق إن كان النموذج يلائم ذاكرة RAM.",
          "الإجابات: تقول [الشروط](https://llm.chinesepowered.com/terms.html) إنها قد تكون خاطئة أو قديمة ولا ينبغي الاعتماد عليها في قرارات طبية أو قانونية أو مالية أو تتعلق بالسلامة.",
          "المشغّل: لا تذكر سياسة الخصوصية ولا الشروط شركة أو عنوانًا أو قانونًا واجب التطبيق. يعرض Google Play اسم Chinese Powered Labs بعنوان في الولايات المتحدة، ويذكر App Store أن البائع Nelson Lai.",
          "أجهزة Mac: يسمح App Store بالتثبيت على أجهزة Mac بمعالج Apple Silicon لكنه يشير إلى أن التطبيق غير مُتحقَّق منه على macOS."
        ],
        "note": "اطّلعنا على المصادر في 25 ديسمبر 2026؛ ولم تقم PromptQuorum بتثبيت Private AI Models أو اختباره."
      },
      "overview": {
        "id": "what-is-private-ai-models",
        "title": "ما هو Private AI Models؟",
        "content": [
          "**Private AI Models عميل للهاتف مغلق المصدر مبني على محرك llama.cpp.** يقول المطوّر إنه يستخدم Metal على iPhone وOpenCL على رسوميات Snapdragon Adreno والمعالج في غيرها.",
          "تقول صفحة المتجر إنه لا يلزم حساب ولا خادم. وبعد تنزيل النموذج تعمل المحادثة دون شبكة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**التطبيق مجاني في المتجرين، وPro شراء اختياري.**"
        ],
        "columns": [
          "الخيار",
          "التفاصيل"
        ],
        "rows": [
          {
            "الخيار": "iPhone / iPad",
            "التفاصيل": "[App Store](https://apps.apple.com/app/id6754661513), iOS 16.4+"
          },
          {
            "الخيار": "Android",
            "التفاصيل": "[Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm), Android 7+"
          },
          {
            "الخيار": "النسخة المجانية",
            "التفاصيل": "كل النماذج وميزات المحادثة، مع إعلانات"
          },
          {
            "الخيار": "Pro",
            "التفاصيل": "متجر App Store الأمريكي: 4.99 دولار شهريًا أو 19.99 دولار سنويًا أو 39.99 دولار مرة واحدة"
          },
          {
            "الخيار": "الموقع",
            "التفاصيل": "[llm.chinesepowered.com](https://llm.chinesepowered.com/)"
          },
          {
            "الخيار": "الخصوصية",
            "التفاصيل": "[سياسة الخصوصية (بالإنجليزية)](https://llm.chinesepowered.com/privacy.html)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "التفاصيل": "لم يُعثر على مستودع عام"
          }
        ],
        "note": "يزيل Pro الإعلانات ويضيف مساعدين مخصصين وألوانًا. تتجدد الاشتراكات ما لم تُلغَ قبل 24 ساعة على الأقل من نهاية المدة."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات التي تصفها المصادر",
        "items": [
          "**اختيار النموذج.** بدّل النموذج أثناء المحادثة وحمّل ملف GGUF خاصًا بك من رابط.",
          "**المستندات.** أرفق ملفات PDF أو نصية أو Markdown؛ ويبحث التطبيق فيها على الهاتف ويعرض المقاطع المستخدمة.",
          "**الصور.** ملف إضافي اختياري يتيح لنماذج الكتالوج قراءة الصور.",
          "**المساعدون ووضع التفكير.** ثمانية أدوار جاهزة ولوحة تعرض خطوات نموذج الاستدلال.",
          "**القياس والقراءة والنسخ.** اختبار سرعة مدمج وقراءة صوتية على الجهاز وتصدير المحادثات إلى ملف JSON."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول سياسة الخصوصية إن معالجة الذكاء الاصطناعي تتم على الجهاز، بينما تعالج خدمات عدة بيانات أخرى.** تتلقى RevenueCat معرّفًا ينشئه التطبيق وسجل الشراء. وتخزّن PostHog في الولايات المتحدة أعدادًا مجهولة للأحداث ورسائل أخطاء منقّحة، وتتخلص من عناوين IP حسب السياسة.",
          "على iOS لا يطلب التطبيق إذن التتبع ويطلب إعلانات غير مخصصة. ويذكر قسم أمان البيانات في Google Play أن الموقع ونشاط التطبيق ونوعين آخرين قد تُشارك وأن البيانات لا يمكن حذفها؛ وتقول السياسة إن إيقاف عدّ الاستخدام يحذف معرّف التثبيت وما لم يُرسل."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذه تصريحات المطوّر. لم تفحص PromptQuorum حركة الشبكة الخاصة بالتطبيق."
          }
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
          "سبب اختياره"
        ],
        "rows": [
          {
            "التطبيق": "[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review)",
            "المنصات": "iOS, Android",
            "السعر / الترخيص": "شيفرة مفتوحة يمكن فحصها على النظامين",
            "سبب اختياره": "مجاني / MIT"
          },
          {
            "التطبيق": "[Layla](/ar/power-local-llm/layla-review)",
            "المنصات": "iOS, Android",
            "السعر / الترخيص": "مساعد رفيق مع خطة مدفوعة",
            "سبب اختياره": "مجاني جزئيًا / مغلق المصدر"
          },
          {
            "التطبيق": "[Maid](/ar/power-local-llm/maid-review)",
            "المنصات": "Android",
            "السعر / الترخيص": "عميل Android مفتوح المصدر",
            "سبب اختياره": "مجاني / MIT"
          }
        ],
        "note": "المعلومات مأخوذة من مراجعة كل تطبيق في هذا الموقع؛ ولم تُقارن بالاختبار."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Private AI Models هو نفسه Personal LLM؟",
            "a": "نعم. تقول صفحتا المتجرين إنه التطبيق نفسه باسم جديد."
          },
          {
            "q": "هل يمكن إزالة الإعلانات؟",
            "a": "نعم عبر Pro، باشتراك أو شراء لمرة واحدة. وتقول صفحة المتجر أيضًا إن الإعلانات لا تُحمَّل دون اتصال."
          },
          {
            "q": "هل للنماذج ترخيص واحد؟",
            "a": "لا. لكل نموذج شروطه؛ وتذكر شروط التطبيق مثالين: Apache 2.0 لنموذج Qwen وشروط Gemma لنموذج Gemma."
          },
          {
            "q": "ما لغات الواجهة؟",
            "a": "يذكر App Store الإنجليزية وتسع لغات أخرى منها الألمانية والفرنسية واليابانية والكورية والإسبانية والبرتغالية والصينية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Private AI Models من يريد محادثة نموذج مفتوح صغير على الهاتف ويقبل الإعلانات أو يدفع لإزالتها. ولا يناسب من يشترط شيفرة مفتوحة أو مشغّلًا قانونيًا معروفًا؛ ومن يريد شيفرة مفتوحة فالأقرب له PocketPal AI. لم تُختبر السرعة ولا جودة الإجابات."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الموقع الرسمي](https://llm.chinesepowered.com/)",
          "[صفحة App Store وسجل الإصدارات](https://apps.apple.com/app/id6754661513)",
          "[صفحة Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)",
          "[سياسة الخصوصية](https://llm.chinesepowered.com/privacy.html)",
          "[شروط الاستخدام](https://llm.chinesepowered.com/terms.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[PocketPal AI](/ar/power-local-llm/pocketpal-ai-review) — محادثة مفتوحة المصدر مع النماذج على iOS وAndroid.",
          "[Layla](/ar/power-local-llm/layla-review) — تطبيق رفيق محلي للهواتف.",
          "[Maid](/ar/power-local-llm/maid-review) — عميل محادثة مفتوح المصدر لنظام Android.",
          "[دليل برامج النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Mobile & Edge LLMs",
    "title": "Private AI Models 评测：带广告的本地AI聊天应用",
    "seoTitle": "Private AI Models评测：带广告的本地AI聊天",
    "intro": "Private AI Models（原名 Personal LLM）是一款在手机本机运行开放模型的 iPhone 与 Android 聊天应用。1.4.8 版本于2026年12月23日发布。本文依据官方网站、两个应用商店页面、隐私政策和使用条款撰写；PromptQuorum 未安装或测试该应用。",
    "metaDescription": "Private AI Models（原 Personal LLM）在手机本机运行开放模型。免费版带广告，应用商店的隐私标签还列出了与用户关联的数据类型，安装前值得先了解，再决定是否使用。",
    "twitterDescription": "Private AI Models 评测：iPhone 与 Android 上的本地AI、免费版处理哪些数据、Pro 价格与限制。",
    "audience": "希望离线聊天，同时想知道哪些内容仍会离开手机的 iPhone 和 Android 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "private ai models 评测",
    "targetKeywords": [
      "private ai models 评测",
      "personal llm 应用",
      "离线大模型 iphone",
      "本地AI聊天 安卓",
      "personal llm 评价"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Gemma 4",
      "GLM 4.6V",
      "Ministral 3"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android"
    ],
    "leadAnswerBlock": "**Private AI Models 是一款免费的离线聊天应用，支持 iPhone 和 Android，据开发者称回答在手机上生成。** **代价是：免费版带广告，因此应用的部分功能会连接外部服务。**",
    "quickAnswerTop": {
      "zh": {
        "question": "我的对话会离开手机吗？",
        "answer": "隐私政策称对话保存在设备上，不会被收集。其列出的例外是你主动举报的某条回答。",
        "bullets": [
          "模型从 Hugging Face 或 ModelScope 下载一次，对方能看到你的 IP 地址。",
          "匿名使用次数统计可在设置中关闭。",
          "购买通过应用商店和 RevenueCat 处理。"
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
        "label": "安装 Private AI Models 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Private AI Models 是什么？",
        "anchor": "what-is-private-ai-models"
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
            "text": "Private AI Models 是一款下载开放语言模型后无需服务器即可聊天的手机应用。"
          },
          {
            "type": "plain-terms",
            "text": "选一个手机装得下的模型，下载一次，据商店页面称飞行模式下也能提问。"
          }
        ],
        "items": [
          "当前版本：1.4.8，2026年12月23日在 App Store 发布，Google Play 显示同一更新日期。",
          "原名称：Personal LLM，商店页面称是同一款应用。",
          "内置目录模型：Qwen 3.5、Gemma 4、GLM 4.6V Flash、Ministral 3，也可通过网址加载任意 GGUF 文件。",
          "源代码：我们没有找到公开仓库。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Private AI Models 之前",
        "content": "**下载模型之前，请先看清广告与数据条款，并确认手机内存。**",
        "items": [
          "广告与标签：免费版通过 Google AdMob 展示广告，由开发者填写的 [App Store 隐私标签](https://apps.apple.com/app/id6754661513)把粗略位置、设备标识和使用数据列为与你关联。",
          "存储：应用本身约 86 MB，每个模型另需下载 0.8–6 GB；应用内标记会提示模型是否适合你的内存。",
          "回答：[使用条款](https://llm.chinesepowered.com/terms.html)称内容可能有误或过时，不应用于医疗、法律、金融或安全决策。",
          "运营方：隐私政策和条款均未写明公司、地址或适用法律。Google Play 显示开发者为 Chinese Powered Labs，地址在美国；App Store 显示卖家为 Nelson Lai。",
          "Mac：App Store 允许在 Apple Silicon Mac 上安装，但标注未针对 macOS 验证。"
        ],
        "note": "查阅日期：2026年12月25日；PromptQuorum 未安装或测试 Private AI Models。"
      },
      "overview": {
        "id": "what-is-private-ai-models",
        "title": "Private AI Models 是什么？",
        "content": [
          "**Private AI Models 是一款基于 llama.cpp 引擎的闭源手机客户端。** 开发者称它在 iPhone 上使用 Metal，在 Snapdragon Adreno 显卡上使用 OpenCL，其他设备使用处理器。",
          "商店页面称无需账号或服务器，模型下载完成后断网也能聊天。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**应用在两个商店均可免费安装，Pro 为可选购买。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "iPhone / iPad",
            "说明": "[App Store](https://apps.apple.com/app/id6754661513), iOS 16.4+"
          },
          {
            "项目": "Android",
            "说明": "[Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm), Android 7+"
          },
          {
            "项目": "免费版",
            "说明": "全部模型与聊天功能，带广告"
          },
          {
            "项目": "Pro",
            "说明": "美国区 App Store：每月 $4.99、每年 $19.99 或一次性 $39.99"
          },
          {
            "项目": "官网",
            "说明": "[llm.chinesepowered.com](https://llm.chinesepowered.com/)"
          },
          {
            "项目": "隐私政策",
            "说明": "[隐私政策（英文）](https://llm.chinesepowered.com/privacy.html)"
          },
          {
            "项目": "源代码",
            "说明": "未找到公开仓库"
          }
        ],
        "note": "Pro 去除广告并增加自定义助手和主题色。订阅若未在周期结束前至少24小时取消，将自动续费。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中描述的功能",
        "items": [
          "**模型选择。** 可在对话中途切换模型，并从网址加载自己的 GGUF 模型。",
          "**文档。** 可附加 PDF、文本或 Markdown 文件，应用在手机上检索并标出引用段落。",
          "**图片。** 安装可选附加文件后，目录内模型可读取照片。",
          "**助手与思考模式。** 提供八个预设角色，以及显示推理步骤的面板。",
          "**测速、朗读与备份。** 内置速度测试、本机朗读，并可将对话导出为 JSON 文件。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**隐私政策称 AI 处理在设备上完成，但其他数据由多项服务处理。** RevenueCat 会收到应用生成的标识和购买记录。据政策，PostHog 在美国保存匿名事件次数和清理后的错误信息，并丢弃 IP 地址。",
          "iOS 版不请求跟踪权限，只请求非个性化广告。Google Play 的数据安全部分称位置、应用活动及另外两类数据可能被共享，且数据无法删除；政策则称关闭使用统计会删除安装标识和未发送的统计。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者的说明。PromptQuorum 未检查该应用的网络流量。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "适合理由"
        ],
        "rows": [
          {
            "应用": "[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review)",
            "平台": "iOS, Android",
            "价格 / 许可": "两种手机系统均可用且代码可查",
            "适合理由": "免费 / MIT"
          },
          {
            "应用": "[Layla](/zh/power-local-llm/layla-review)",
            "平台": "iOS, Android",
            "价格 / 许可": "带付费档的陪伴型助手",
            "适合理由": "免费增值 / 闭源"
          },
          {
            "应用": "[Maid](/zh/power-local-llm/maid-review)",
            "平台": "Android",
            "价格 / 许可": "开源的 Android 客户端",
            "适合理由": "免费 / MIT"
          }
        ],
        "note": "信息来自本站对各应用的评测文章，并未做实测对比。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "它和 Personal LLM 是同一款应用吗？",
            "a": "是的。两个商店页面都称这是改名后的同一款应用。"
          },
          {
            "q": "可以去掉广告吗？",
            "a": "可以，订阅或一次性购买 Pro 即可。商店页面还称离线时不会加载广告。"
          },
          {
            "q": "所有模型适用同一许可吗？",
            "a": "不是。各模型条款不同；应用条款举例说 Qwen 为 Apache 2.0，Gemma 适用 Gemma 使用条款。"
          },
          {
            "q": "界面支持哪些语言？",
            "a": "App Store 列出英语及另外九种，包括中文、德语、法语、日语、韩语、西班牙语和葡萄牙语。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Private AI Models 适合想在手机上与小型开放模型聊天、能接受广告或愿意付费去除的人。它不适合要求开源代码或明确法律运营方的人；若看重代码公开，PocketPal AI 更接近这一需求。速度和回答质量未经测试。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[官方网站](https://llm.chinesepowered.com/)",
          "[App Store 页面与版本记录](https://apps.apple.com/app/id6754661513)",
          "[Google Play 页面](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)",
          "[隐私政策](https://llm.chinesepowered.com/privacy.html)",
          "[使用条款](https://llm.chinesepowered.com/terms.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[PocketPal AI](/zh/power-local-llm/pocketpal-ai-review) — 面向 iOS 和 Android 的开源模型聊天应用。",
          "[Layla](/zh/power-local-llm/layla-review) — 手机端本地陪伴型应用。",
          "[Maid](/zh/power-local-llm/maid-review) — 开源的 Android 聊天客户端。",
          "[本地 LLM 软件目录](/zh/directory) — 本地AI工具的完整目录。"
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
    "theme": "Mobile & Edge LLMs",
    "title": "Private AI Models 리뷰: 광고가 나오는 로컬 AI 채팅",
    "seoTitle": "Private AI Models 리뷰: 광고가 있는 로컬 AI",
    "intro": "Private AI Models(이전 이름 Personal LLM)는 공개 모델을 휴대폰에서 직접 실행하는 iPhone·Android용 채팅 앱입니다. 1.4.8 버전은 2026년 12월 23일에 나왔습니다. 공식 사이트, 두 스토어 페이지, 개인정보처리방침과 이용약관을 바탕으로 했으며, PromptQuorum은 앱을 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Private AI Models(구 Personal LLM)는 공개 모델을 휴대폰에서 실행합니다. 무료판에는 광고가 있고 스토어 표시에는 연결되는 데이터가 나옵니다.",
    "twitterDescription": "Private AI Models 리뷰: iPhone과 Android의 로컬 AI, 무료판이 다루는 데이터, Pro 가격과 한계.",
    "audience": "오프라인으로 대화하면서도 휴대폰 밖으로 나가는 정보를 알고 싶은 iPhone·Android 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "private ai models 리뷰",
    "targetKeywords": [
      "private ai models 리뷰",
      "personal llm 앱",
      "오프라인 llm 아이폰",
      "로컬 AI 채팅 안드로이드",
      "personal llm 후기"
    ],
    "current_models_mentioned": [
      "Qwen 3.5",
      "Gemma 4",
      "GLM 4.6V",
      "Ministral 3"
    ],
    "current_hardware_mentioned": [
      "iPhone",
      "Android"
    ],
    "leadAnswerBlock": "**Private AI Models는 개발자에 따르면 답변을 휴대폰에서 계산하는 iPhone·Android용 무료 오프라인 채팅 앱입니다.** **단, 무료판에는 광고가 있어 앱의 일부가 외부 서비스와 통신합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "대화 내용이 휴대폰 밖으로 나가나요?",
        "answer": "개인정보처리방침에 따르면 대화는 기기에 남고 수집되지 않습니다. 방침이 밝힌 예외는 사용자가 직접 신고한 답변입니다.",
        "bullets": [
          "모델은 Hugging Face나 ModelScope에서 한 번 내려받으며, 이때 IP 주소가 상대에게 보입니다.",
          "익명 사용 횟수 전송은 설정에서 끌 수 있습니다.",
          "구매는 스토어와 RevenueCat을 통해 처리됩니다."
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
        "label": "Private AI Models 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "Private AI Models란?",
        "anchor": "what-is-private-ai-models"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료에 나온 기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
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
            "text": "Private AI Models는 공개 언어 모델을 내려받아 서버 없이 대화하는 휴대폰 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "휴대폰에 맞는 모델을 골라 한 번 내려받으면, 스토어 설명에 따르면 비행기 모드에서도 질문할 수 있습니다."
          }
        ],
        "items": [
          "현재 버전: 1.4.8, App Store에서 2026년 12월 23일 출시되었고 Google Play의 업데이트 날짜도 같습니다.",
          "이전 이름: Personal LLM. 스토어에서는 같은 앱이라고 설명합니다.",
          "카탈로그 모델: Qwen 3.5, Gemma 4, GLM 4.6V Flash, Ministral 3, 그리고 URL로 불러오는 GGUF 파일.",
          "소스 코드: 공개 저장소를 찾지 못했습니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Private AI Models 설치 전에 확인할 점",
        "content": "**모델을 내려받기 전에 광고·데이터 조건과 휴대폰 메모리를 확인하세요.**",
        "items": [
          "광고와 표시: 무료판은 Google AdMob 광고를 보여 주며, 개발자가 작성한 [App Store 개인정보 표시](https://apps.apple.com/app/id6754661513)에는 대략적인 위치, 기기 ID, 사용 데이터가 사용자와 연결된다고 나와 있습니다.",
          "저장 공간: 약 86MB의 앱 외에 모델 하나당 0.8~6GB를 내려받습니다. RAM에 맞는지는 앱의 표시로 확인합니다.",
          "답변: [이용약관](https://llm.chinesepowered.com/terms.html)은 답이 틀리거나 오래된 내용일 수 있으며 의료·법률·금융·안전 결정에 쓰지 말라고 안내합니다.",
          "운영 주체: 방침과 약관에는 회사명, 주소, 준거법이 없습니다. Google Play는 미국 주소의 Chinese Powered Labs를, App Store는 판매자로 Nelson Lai를 표시합니다.",
          "Mac: Apple Silicon Mac에도 설치할 수 있으나 App Store에는 macOS에서 검증되지 않았다고 표시됩니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 Private AI Models을(를) 설치하거나 테스트하지 않았습니다."
      },
      "overview": {
        "id": "what-is-private-ai-models",
        "title": "Private AI Models란?",
        "content": [
          "**Private AI Models는 llama.cpp 엔진을 기반으로 한 비공개 소스 모바일 앱입니다.** 개발자에 따르면 iPhone에서는 Metal, Snapdragon Adreno 그래픽에서는 OpenCL, 그 밖에는 CPU를 사용합니다.",
          "스토어 설명상 계정이나 서버가 필요 없으며, 모델을 받은 뒤에는 네트워크 없이 대화할 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**두 스토어에서 무료로 설치하며 Pro는 선택 구매입니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "iPhone / iPad",
            "내용": "[App Store](https://apps.apple.com/app/id6754661513), iOS 16.4+"
          },
          {
            "항목": "Android",
            "내용": "[Google Play](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm), Android 7+"
          },
          {
            "항목": "무료판",
            "내용": "모든 모델과 채팅 기능, 광고 포함"
          },
          {
            "항목": "Pro",
            "내용": "한국 App Store: 월 ₩7,700, 연 ₩33,000 또는 평생 이용 ₩66,000"
          },
          {
            "항목": "웹사이트",
            "내용": "[llm.chinesepowered.com](https://llm.chinesepowered.com/)"
          },
          {
            "항목": "개인정보",
            "내용": "[개인정보처리방침(영어)](https://llm.chinesepowered.com/privacy.html)"
          },
          {
            "항목": "소스 코드",
            "내용": "공개 저장소 없음(확인 기준)"
          }
        ],
        "note": "Pro는 광고를 없애고 맞춤 도우미와 강조 색상을 더합니다. 구독은 기간 종료 24시간 전까지 해지하지 않으면 자동 갱신됩니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에 나온 기능",
        "items": [
          "**모델 선택.** 대화 중 모델을 바꾸고 URL에서 직접 GGUF 모델을 불러올 수 있습니다.",
          "**문서.** PDF·텍스트·Markdown 파일을 첨부하면 휴대폰에서 검색하고 사용한 구절을 보여 줍니다.",
          "**이미지.** 선택형 추가 파일을 설치하면 카탈로그 모델이 사진을 읽습니다.",
          "**도우미와 사고 모드.** 8가지 역할과 추론 과정을 보여 주는 패널이 있습니다.",
          "**속도 측정·읽어주기·백업.** 내장 벤치마크, 기기 내 음성 읽기, JSON 파일 내보내기를 지원합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개인정보처리방침은 AI 처리가 기기에서 이뤄지며, 그 밖의 데이터는 여러 서비스가 다룬다고 설명합니다.** RevenueCat은 앱이 만든 ID와 구매 기록을 받습니다. 방침에 따르면 PostHog는 익명 이벤트 횟수와 정리된 오류 메시지를 미국에 저장하고 IP 주소는 버립니다.",
          "iOS에서는 추적 권한을 요청하지 않고 비맞춤 광고를 요청합니다. Google Play 데이터 안전 항목은 위치, 앱 활동 등 4가지 유형이 공유될 수 있고 데이터를 삭제할 수 없다고 표시합니다. 방침은 사용 횟수 전송을 끄면 설치 ID와 미전송 기록이 삭제된다고 설명합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발자의 설명입니다. PromptQuorum은 앱의 네트워크 통신을 조사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "선택 이유"
        ],
        "rows": [
          {
            "앱": "[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review)",
            "플랫폼": "iOS, Android",
            "가격 / 라이선스": "두 시스템에서 쓸 수 있고 코드 확인 가능",
            "선택 이유": "무료 / MIT"
          },
          {
            "앱": "[Layla](/ko/power-local-llm/layla-review)",
            "플랫폼": "iOS, Android",
            "가격 / 라이선스": "유료 요금제가 있는 컴패니언형",
            "선택 이유": "부분 유료 / 비공개 소스"
          },
          {
            "앱": "[Maid](/ko/power-local-llm/maid-review)",
            "플랫폼": "Android",
            "가격 / 라이선스": "오픈소스 Android 클라이언트",
            "선택 이유": "무료 / MIT"
          }
        ],
        "note": "이 사이트의 각 앱 리뷰를 바탕으로 했으며 실측 비교는 아닙니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Personal LLM과 같은 앱인가요?",
            "a": "네. 두 스토어 모두 이름만 바뀐 같은 앱이라고 설명합니다."
          },
          {
            "q": "광고를 없앨 수 있나요?",
            "a": "Pro를 구독하거나 한 번 구매하면 됩니다. 스토어 설명에 따르면 오프라인에서는 광고가 로드되지 않습니다."
          },
          {
            "q": "모델 라이선스는 모두 같나요?",
            "a": "아니요. 모델마다 조건이 다르며, 앱 약관은 예로 Qwen의 Apache 2.0과 Gemma 이용약관을 듭니다."
          },
          {
            "q": "인터페이스 언어는 무엇인가요?",
            "a": "App Store에는 영어 외에 한국어를 포함한 9개 언어가 표시되어 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Private AI Models는 휴대폰에서 작은 공개 모델과 대화하고 싶고 광고를 받아들이거나 비용을 내고 없앨 사람에게 맞습니다. 오픈소스 코드나 명확한 운영 주체가 꼭 필요한 사람에게는 맞지 않으며, 코드 공개를 중시한다면 PocketPal AI가 더 가깝습니다. 속도와 답변 품질은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[공식 사이트](https://llm.chinesepowered.com/)",
          "[App Store 페이지와 버전 기록](https://apps.apple.com/app/id6754661513)",
          "[Google Play 페이지](https://play.google.com/store/apps/details?id=com.chinesepowered.localllm)",
          "[개인정보처리방침](https://llm.chinesepowered.com/privacy.html)",
          "[이용약관](https://llm.chinesepowered.com/terms.html)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[PocketPal AI](/ko/power-local-llm/pocketpal-ai-review) — iOS·Android용 오픈소스 모델 채팅 앱.",
          "[Layla](/ko/power-local-llm/layla-review) — 휴대폰용 로컬 컴패니언 앱.",
          "[Maid](/ko/power-local-llm/maid-review) — 오픈소스 Android 채팅 클라이언트.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  },
}
