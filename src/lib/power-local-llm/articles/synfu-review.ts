// Synfu Review: closed-source, paid Windows app for character chat, roleplay and pictures on the user's own graphics card
// Slug: synfu-review
// Facts read 2026-12-23 from synfu.app (home, download, buy, privacy, terms, credits) and a maker email (speed figures, attributed in the text).
// Not hands-on tested, no network capture. Offline, privacy, speed and moderation statements are the maker's and are attributed.
// Currency: every dollar amount is billed in USD by the vendor (card and USDC); see scripts/local-currency-allowlist.json.
// Companion to: rin-chat-review, locally-uncensored-review, agnai-review, risuai-review

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/synfu-review-hero-en.webp",
    "title": "Synfu Review: Local Character Chat for Windows",
    "seoTitle": "Synfu Review: Character Chat on Your Own Graphics Card",
    "intro": "Synfu is a paid Windows app for character chat, roleplay and pictures that runs on your own graphics card. This review covers what the maker documents, what goes over the network, what it costs, its adults-only rules and how it compares.",
    "metaDescription": "Synfu review: a Windows app for character chat, roleplay and pictures on your own graphics card. Price, content rules, data flow, limits and alternatives.",
    "twitterDescription": "Synfu review: character chat and pictures on your own GPU, Windows only, adults only. Sources checked, not hands-on tested.",
    "audience": "Adult Windows users who want character chat, roleplay and pictures on their own graphics card without an account.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "synfu review",
    "targetKeywords": [
      "synfu review",
      "synfu",
      "local character chat",
      "offline ai roleplay windows",
      "ai companion app local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Synfu is a paid, closed-source Windows app for character chat, roleplay and pictures that runs its models on your own graphics card.** It is for adults only, and this review is based on the maker’s pages and an email from the maker, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Synfu need the cloud or an account?",
        "answer": "Not for chat or pictures, according to the maker: after setup it works with the Wi-Fi off and needs no account. The internet is still used to buy, to download models, to check the licence and, optionally, to check for updates.",
        "bullets": [
          "One-time price: $30 by card until January 10, then $50; no free trial.",
          "Windows 10 and 11 only; 8 GB of video memory or more works best.",
          "Closed source, unsigned installer, adults only."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Synfu",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Synfu Does",
        "anchor": "what-is-synfu"
      },
      {
        "label": "What Stays Local and What Does Not",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Content Rules and Availability",
        "anchor": "content-rules"
      },
      {
        "label": "Synfu vs. Alternatives",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Synfu is a Windows desktop app for talking to AI characters and drawing pictures on your own graphics card."
          },
          {
            "type": "plain-terms",
            "text": "According to the maker, you install it once, it downloads a chat model and a picture model that fit your graphics card, and after that chat and pictures run on your PC without an account."
          }
        ],
        "items": [
          "Covers chat, roleplay, still pictures, read-aloud voice, animated portraits and group chats; there is no video generation.",
          "The maker says setup picks a chat model that fits the graphics card; downloads total roughly 11 to 28 GB.",
          "The chat models are community roleplay models the maker calls uncensored, mostly under Apache 2.0 or MIT licences.",
          "Version 0.4.3; no release dates or changelog are published.",
          "The maker’s speed figures are not independent measurements."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Synfu",
        "content": [
          "**Download the installer from the Synfu website.** It is a 64-bit Windows 10 or 11 installer of about 213 MB that installs per user without admin rights; chat and picture models are downloaded after that."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[synfu.app](https://synfu.app)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[synfu.app/privacy](https://synfu.app/privacy/)"
          },
          {
            "Item": "Terms",
            "Link": "[synfu.app/terms](https://synfu.app/terms/)"
          },
          {
            "Item": "Windows",
            "Link": "[Synfu-Setup-0.4.3.exe](https://synfu.app/download/) (64-bit, unsigned)"
          },
          {
            "Item": "Licence",
            "Link": "[synfu.app/buy](https://synfu.app/buy/)"
          }
        ],
        "note": "Windows SmartScreen shows an “Unknown publisher” warning because the installer is not code-signed yet, and no checksum is published to check the download against. The site lists $30 by card ($25 in USDC) until January 10, then $50 ($40 in USDC), checked December 23, 2026. There is no free trial."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Synfu"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Synfu": "0.4.3"
          },
          {
            "Attribute": "Last updated",
            "Synfu": "No release dates published"
          },
          {
            "Attribute": "Licence",
            "Synfu": "Proprietary, closed source"
          },
          {
            "Attribute": "Platform",
            "Synfu": "Windows 10 / 11, 64-bit"
          },
          {
            "Attribute": "Models",
            "Synfu": "Downloaded by the app"
          },
          {
            "Attribute": "Group chats",
            "Synfu": "Yes"
          },
          {
            "Attribute": "Pictures",
            "Synfu": "Still images"
          },
          {
            "Attribute": "Video",
            "Synfu": "No"
          },
          {
            "Attribute": "Video memory",
            "Synfu": "8 GB or more is best"
          },
          {
            "Attribute": "RAM",
            "Synfu": "16 GB recommended"
          },
          {
            "Attribute": "Price",
            "Synfu": "One-time payment"
          },
          {
            "Attribute": "Age",
            "Synfu": "18 and older"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-synfu",
        "title": "What Synfu Does",
        "content": [
          "**Synfu is built for characters and companions: you chat or roleplay with AI characters, have them draw pictures, hear replies read aloud and run group chats.** The maker also lists animated “living portraits”. It has no coding tools and no video generation.",
          "The maker says setup picks a chat model that fits your graphics card and downloads it. A card with 8 to 12 GB of video memory runs 12B-parameter models and one with 16 GB or more runs 24B models. A 6 GB card runs a 12B model partly on the processor at about 7 tokens a second, and with 4 GB or no graphics card only small models are practical.",
          "NVIDIA GeForce cards use the CUDA engine with driver 528 or newer, and AMD and Intel Arc cards run through Vulkan. The site recommends 16 GB of RAM, and 32 GB for the largest 24B model.",
          "In an email to PromptQuorum the maker gives figures from an RTX 4060 Ti with 8 GB: the first words of a reply after about 3.5 seconds and a picture in a little over 3 minutes. The download page says a picture takes 3 to 4 minutes in all, including loading the picture model, on the maker’s own 8 GB PC. PromptQuorum has not measured any of this."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "What Stays Local and What Does Not",
        "content": [
          "**The maker says chat and pictures run on your PC and that nothing from them leaves it, apart from the items below.** PromptQuorum did not inspect the network traffic."
        ],
        "columns": [
          "Function",
          "Where it runs"
        ],
        "rows": [
          {
            "Function": "Chat and pictures",
            "Where it runs": "On your PC, offline after setup"
          },
          {
            "Function": "Model downloads",
            "Where it runs": "Hugging Face; engine from GitHub"
          },
          {
            "Function": "Update check",
            "Where it runs": "Synfu server; can be switched off"
          },
          {
            "Function": "Licence check",
            "Where it runs": "synfu.app about once a day, sends a key hash"
          },
          {
            "Function": "Buying",
            "Where it runs": "Railbed; may ask for ID verification"
          }
        ],
        "items": [
          "The terms say a refunded, charged-back or publicly shared key can be withdrawn, and writing and drawing then lock the next time the app checks in. “Offline” therefore describes chat and pictures, not the licence."
        ]
      },
      "contentRules": {
        "id": "content-rules",
        "title": "Content Rules and Availability",
        "content": [
          "**Synfu is adults only: the terms require users to be 18 or older, and checkout asks you to tick “I am 18 or older”.** The maker describes the chat models as uncensored."
        ],
        "items": [
          "The terms ban sexual or exploitative content involving anyone under 18, real or fictional, adult or defamatory content about real people, and uploading or editing photos of real people.",
          "They also say the app has always-on protections for these rules that cannot be switched off, described as a best effort. The home page says the only rules are the legal ones in the terms; the terms, as read on December 23, 2026, list the limits above.",
          "The terms say Synfu is not offered to residents of California or New York."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Synfu vs. Alternatives",
        "content": [
          "These roleplay and companion apps are also in the directory."
        ],
        "columns": [
          "App",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "App": "Synfu",
            "Pick it when": "You want a paid Windows app with chat and picture models set up for you",
            "Price": "Paid"
          },
          {
            "App": "[Rin Chat](/power-local-llm/rin-chat-review)",
            "Pick it when": "You want a free Windows or Linux app that opens SillyTavern character cards",
            "Price": "Free"
          },
          {
            "App": "[Locally Uncensored](/power-local-llm/locally-uncensored-review)",
            "Pick it when": "You want chat, code, images and video in one open-source app",
            "Price": "Freemium"
          },
          {
            "App": "[Agnai](/power-local-llm/agnai-review)",
            "Pick it when": "You want a free open-source web app with lorebooks and group chats",
            "Price": "Free"
          },
          {
            "App": "[RisuAI](/power-local-llm/risuai-review)",
            "Pick it when": "You want a free open-source client for web, desktop and phone",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I get a refund?",
            "a": "Yes, within 24 hours of purchase and for any reason, paid back within 10 business days. Card refunds go through the payment provider to a wallet or exchange, not back onto the card, and USDC network fees are not refunded. After 24 hours purchases are final, and the terms allow one refund per person."
          },
          {
            "q": "What does the licence cover?",
            "a": "One purchase, with every 1.x version included, the 0.x versions among them. The site says the price paid during the deal is the only one you pay."
          },
          {
            "q": "Which models does it download?",
            "a": "Community roleplay chat models from Hugging Face, mostly under Apache 2.0 or MIT, a few with no licence stated by their author and two 70B models under the Llama 3.3 Community License. The picture models are SDXL-based and carry OpenRAIL or Fair AI Public License use restrictions that the terms incorporate. The maker’s credits page lists each one."
          },
          {
            "q": "Does it run on AMD or Intel graphics?",
            "a": "The site says yes, through Vulkan, while NVIDIA cards with the CUDA engine are described as best. With no graphics card it runs on the processor, slowly."
          },
          {
            "q": "Is it safe to run an unsigned installer?",
            "a": "Windows shows an unknown-publisher warning, and no checksum is published to verify the file. The installer needs no admin rights. Download it only from the maker’s site and treat it like any unsigned program."
          },
          {
            "q": "Who makes Synfu?",
            "a": "The terms and privacy policy name Taleloft LLC, a North Carolina company in Raleigh. The maker signs emails as “Mr. E.” and no individual is named on the site."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Synfu’s case is narrowness: one Windows installer that sets up chat and picture models for characters and companions on your own graphics card, with no account.",
          "Weigh that against closed source, an unsigned installer, a paid licence with no trial, adults-only rules with an always-on filter, and a licence check that can lock the app. Check the deal date before buying.",
          "The offline, privacy and speed statements are the maker’s; PromptQuorum has not tested Synfu."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[synfu.app](https://synfu.app/): features, requirements and price.",
          "[Download](https://synfu.app/download/): version, installer and hardware tiers.",
          "[Buy](https://synfu.app/buy/): price and payment options.",
          "[Privacy](https://synfu.app/privacy/): network calls and data handling.",
          "[Terms](https://synfu.app/terms/): company, refunds, content rules and licence lock.",
          "[Credits](https://synfu.app/credits/): models, engines and licences.",
          "Email from the maker to PromptQuorum: speed figures on an RTX 4060 Ti."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local AI Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared)",
          "[Local AI App Directory](/directory)"
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/synfu-review-hero-de.webp",
    "title": "Synfu Test: Lokaler Charakter-Chat für Windows",
    "seoTitle": "Synfu Test: Charakter-Chat auf der eigenen Grafikkarte",
    "intro": "Synfu ist eine kostenpflichtige Windows-App für Charakter-Chat, Rollenspiel und Bilder, die auf der eigenen Grafikkarte läuft. Dieser Test zeigt, was der Hersteller dokumentiert, was über das Netz geht, was es kostet, welche Regeln für Erwachsene gelten und wie es sich einordnet.",
    "metaDescription": "Synfu Test: Windows-App für Charakter-Chat, Rollenspiel und Bilder auf der eigenen Grafikkarte. Preis, Inhaltsregeln, Datenfluss, Grenzen und Alternativen.",
    "twitterDescription": "Synfu Test: Charakter-Chat und Bilder auf der eigenen GPU, nur Windows, nur für Erwachsene. Quellen geprüft, nicht selbst getestet.",
    "audience": "Erwachsene Windows-Nutzer, die Charakter-Chat, Rollenspiel und Bilder auf der eigenen Grafikkarte und ohne Konto wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "synfu test",
    "targetKeywords": [
      "synfu test",
      "synfu",
      "lokaler charakter chat",
      "ki rollenspiel offline windows",
      "ki begleiter app lokal"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Synfu ist eine kostenpflichtige Windows-App mit geschlossenem Quellcode für Charakter-Chat, Rollenspiel und Bilder, deren Modelle auf der eigenen Grafikkarte laufen.** Sie ist nur für Erwachsene, und dieser Test beruht auf den Seiten und einer E-Mail des Herstellers, nicht auf eigenen Tests.",
    "quickAnswerTop": {
      "de": {
        "question": "Braucht Synfu die Cloud oder ein Konto?",
        "answer": "Für Chat und Bilder laut Hersteller nicht: Nach der Einrichtung funktioniert es mit ausgeschaltetem WLAN und braucht kein Konto. Das Internet wird dennoch zum Kauf, für Modell-Downloads, für die Lizenzprüfung und optional für die Update-Suche genutzt.",
        "bullets": [
          "Einmalpreis: 30 $ per Karte bis zum 10. Januar, danach 50 $; keine Testversion.",
          "Nur Windows 10 und 11; ab 8 GB Grafikspeicher läuft es am besten.",
          "Geschlossener Quellcode, nicht signierter Installer, nur für Erwachsene."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Synfu herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Synfu macht",
        "anchor": "what-is-synfu"
      },
      {
        "label": "Was lokal bleibt und was nicht",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Inhaltsregeln und Verfügbarkeit",
        "anchor": "content-rules"
      },
      {
        "label": "Synfu und Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Häufige Fragen",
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
            "text": "Synfu ist eine Windows-Desktop-App, mit der Sie auf der eigenen Grafikkarte mit KI-Charakteren sprechen und Bilder zeichnen lassen."
          },
          {
            "type": "plain-terms",
            "text": "Laut Hersteller installieren Sie es einmal, es lädt ein zur Grafikkarte passendes Chat- und Bildmodell herunter, und danach laufen Chat und Bilder ohne Konto auf Ihrem PC."
          }
        ],
        "items": [
          "Bietet Chat, Rollenspiel, Standbilder, Vorlesen, animierte Porträts und Gruppenchats; Videoerzeugung gibt es nicht.",
          "Laut Hersteller wählt die Einrichtung ein zur Grafikkarte passendes Chat-Modell; die Downloads umfassen etwa 11 bis 28 GB.",
          "Die Chat-Modelle sind Community-Rollenspielmodelle, die der Hersteller als unzensiert bezeichnet, überwiegend unter Apache 2.0 oder MIT.",
          "Version 0.4.3; Veröffentlichungsdaten oder ein Changelog gibt es nicht.",
          "Die Geschwindigkeitsangaben des Herstellers sind keine unabhängigen Messungen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Synfu herunterladen",
        "content": [
          "**Laden Sie den Installer von der Synfu-Website herunter.** Es ist ein 64-Bit-Installer für Windows 10 oder 11 mit etwa 213 MB, der pro Benutzer ohne Administratorrechte installiert; Chat- und Bildmodelle werden danach heruntergeladen."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[synfu.app](https://synfu.app)"
          },
          {
            "Eintrag": "Datenschutzerklärung",
            "Link": "[synfu.app/privacy](https://synfu.app/privacy/)"
          },
          {
            "Eintrag": "Nutzungsbedingungen",
            "Link": "[synfu.app/terms](https://synfu.app/terms/)"
          },
          {
            "Eintrag": "Windows",
            "Link": "[Synfu-Setup-0.4.3.exe](https://synfu.app/download/) (64-Bit, nicht signiert)"
          },
          {
            "Eintrag": "Lizenz",
            "Link": "[synfu.app/buy](https://synfu.app/buy/)"
          }
        ],
        "note": "Windows SmartScreen zeigt die Warnung „Unbekannter Herausgeber“, weil der Installer noch nicht per Code-Signatur signiert ist, und es wird keine Prüfsumme zum Abgleich des Downloads veröffentlicht. Die Website nennt 30 $ per Karte (25 $ in USDC) bis zum 10. Januar, danach 50 $ (40 $ in USDC), Stand 23. Dezember 2026. Eine Testversion gibt es nicht."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Synfu"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Synfu": "0.4.3"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Synfu": "Keine Veröffentlichungsdaten angegeben"
          },
          {
            "Merkmal": "Lizenz",
            "Synfu": "Proprietär, Quellcode geschlossen"
          },
          {
            "Merkmal": "Plattform",
            "Synfu": "Windows 10 / 11, 64-Bit"
          },
          {
            "Merkmal": "Modelle",
            "Synfu": "Von der App heruntergeladen"
          },
          {
            "Merkmal": "Gruppenchats",
            "Synfu": "Ja"
          },
          {
            "Merkmal": "Bilder",
            "Synfu": "Standbilder"
          },
          {
            "Merkmal": "Video",
            "Synfu": "Nein"
          },
          {
            "Merkmal": "Grafikspeicher",
            "Synfu": "Ab 8 GB am besten"
          },
          {
            "Merkmal": "Arbeitsspeicher",
            "Synfu": "16 GB empfohlen"
          },
          {
            "Merkmal": "Preis",
            "Synfu": "Einmalzahlung"
          },
          {
            "Merkmal": "Alter",
            "Synfu": "Ab 18 Jahren"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-synfu",
        "title": "Was Synfu macht",
        "content": [
          "**Synfu ist für Charaktere und Begleiter gebaut: Sie chatten oder spielen Rollenspiele mit KI-Charakteren, lassen sie Bilder zeichnen, hören Antworten vorgelesen und führen Gruppenchats.** Der Hersteller nennt außerdem animierte „Living Portraits“. Es gibt keine Programmierwerkzeuge und keine Videoerzeugung.",
          "Laut Hersteller wählt die Einrichtung ein zur Grafikkarte passendes Chat-Modell und lädt es herunter. Eine Karte mit 8 bis 12 GB Grafikspeicher betreibt Modelle mit 12 Milliarden Parametern, eine mit 16 GB oder mehr Modelle mit 24 Milliarden. Eine 6-GB-Karte lässt ein 12B-Modell teilweise auf dem Prozessor mit etwa 7 Token pro Sekunde laufen, und mit 4 GB oder ohne Grafikkarte sind nur kleine Modelle praktikabel.",
          "NVIDIA-GeForce-Karten nutzen die CUDA-Engine mit Treiber 528 oder neuer, AMD- und Intel-Arc-Karten laufen über Vulkan. Die Website empfiehlt 16 GB Arbeitsspeicher, für das größte 24B-Modell 32 GB.",
          "In einer E-Mail an PromptQuorum nennt der Hersteller Werte einer RTX 4060 Ti mit 8 GB: erste Worte einer Antwort nach etwa 3,5 Sekunden und ein Bild in etwas mehr als 3 Minuten. Laut Download-Seite dauert ein Bild insgesamt 3 bis 4 Minuten, einschließlich des Ladens des Bildmodells, auf dem eigenen 8-GB-PC des Herstellers. PromptQuorum hat nichts davon gemessen."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "Was lokal bleibt und was nicht",
        "content": [
          "**Laut Hersteller laufen Chat und Bilder auf Ihrem PC, und davon verlässt außer den unten genannten Punkten nichts den Rechner.** PromptQuorum hat den Netzwerkverkehr nicht geprüft."
        ],
        "columns": [
          "Funktion",
          "Wo sie läuft"
        ],
        "rows": [
          {
            "Funktion": "Chat und Bilder",
            "Wo sie läuft": "Auf Ihrem PC, nach Einrichtung offline"
          },
          {
            "Funktion": "Modell-Downloads",
            "Wo sie läuft": "Hugging Face; Engine von GitHub"
          },
          {
            "Funktion": "Update-Suche",
            "Wo sie läuft": "Synfu-Server; abschaltbar"
          },
          {
            "Funktion": "Lizenzprüfung",
            "Wo sie läuft": "synfu.app etwa täglich, sendet Schlüssel-Hash"
          },
          {
            "Funktion": "Kauf",
            "Wo sie läuft": "Railbed; ggf. Ausweisprüfung"
          }
        ],
        "items": [
          "Laut Nutzungsbedingungen kann ein erstatteter, rückbelasteter oder öffentlich geteilter Schlüssel gesperrt werden; Schreiben und Zeichnen sperren sich dann bei der nächsten Prüfung der App. „Offline“ beschreibt also Chat und Bilder, nicht die Lizenz."
        ]
      },
      "contentRules": {
        "id": "content-rules",
        "title": "Inhaltsregeln und Verfügbarkeit",
        "content": [
          "**Synfu ist nur für Erwachsene: Die Nutzungsbedingungen verlangen mindestens 18 Jahre, und beim Bezahlen muss „Ich bin 18 oder älter“ angehakt werden.** Der Hersteller bezeichnet die Chat-Modelle als unzensiert."
        ],
        "items": [
          "Die Bedingungen verbieten sexuelle oder ausbeuterische Inhalte mit Personen unter 18, ob real oder fiktiv, nicht jugendfreie oder rufschädigende Inhalte über reale Personen sowie das Hochladen oder Bearbeiten von Fotos realer Personen.",
          "Außerdem gebe es fest eingebaute Schutzmaßnahmen für diese Regeln, die sich nicht abschalten lassen und als bestmögliches Bemühen beschrieben werden. Die Startseite sagt, die einzigen Regeln seien die gesetzlichen in den Bedingungen; die Bedingungen nennen (Stand 23. Dezember 2026) die oben aufgeführten Grenzen.",
          "Laut Bedingungen wird Synfu nicht an Einwohner von Kalifornien oder New York angeboten."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Synfu und Alternativen",
        "content": [
          "Diese Rollenspiel- und Begleiter-Apps stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "App",
          "Passt, wenn",
          "Preis"
        ],
        "rows": [
          {
            "App": "Synfu",
            "Passt, wenn": "Sie eine kostenpflichtige Windows-App mit vorbereiteten Chat- und Bildmodellen wollen",
            "Preis": "Kostenpflichtig"
          },
          {
            "App": "[Rin Chat](/de/power-local-llm/rin-chat-review)",
            "Passt, wenn": "Sie eine kostenlose Windows- oder Linux-App wollen, die SillyTavern-Charakterkarten öffnet",
            "Preis": "Kostenlos"
          },
          {
            "App": "[Locally Uncensored](/de/power-local-llm/locally-uncensored-review)",
            "Passt, wenn": "Sie Chat, Code, Bilder und Video in einer Open-Source-App wollen",
            "Preis": "Freemium"
          },
          {
            "App": "[Agnai](/de/power-local-llm/agnai-review)",
            "Passt, wenn": "Sie eine kostenlose Open-Source-Web-App mit Lorebooks und Gruppenchats wollen",
            "Preis": "Kostenlos"
          },
          {
            "App": "[RisuAI](/de/power-local-llm/risuai-review)",
            "Passt, wenn": "Sie einen kostenlosen Open-Source-Client für Web, Desktop und Smartphone wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann ich Geld zurückbekommen?",
            "a": "Ja, innerhalb von 24 Stunden nach dem Kauf und ohne Begründung, ausgezahlt innerhalb von 10 Werktagen. Rückerstattungen per Karte laufen über den Zahlungsanbieter an eine Wallet oder Börse, nicht zurück auf die Karte, und USDC-Netzwerkgebühren werden nicht erstattet. Nach 24 Stunden sind Käufe endgültig, und laut Bedingungen gibt es eine Erstattung pro Person."
          },
          {
            "q": "Was deckt die Lizenz ab?",
            "a": "Ein Kauf mit allen 1.x-Versionen, die 0.x-Versionen eingeschlossen. Laut Website ist der während der Aktion gezahlte Preis der einzige, den Sie zahlen."
          },
          {
            "q": "Welche Modelle lädt es herunter?",
            "a": "Community-Rollenspiel-Chatmodelle von Hugging Face, überwiegend unter Apache 2.0 oder MIT, einige ohne vom Autor genannte Lizenz und zwei 70B-Modelle unter der Llama 3.3 Community License. Die Bildmodelle basieren auf SDXL und unterliegen OpenRAIL- oder Fair-AI-Public-License-Nutzungsbeschränkungen, die in die Bedingungen einbezogen sind. Die Credits-Seite des Herstellers listet jedes Modell auf."
          },
          {
            "q": "Läuft es auf AMD- oder Intel-Grafik?",
            "a": "Laut Website ja, über Vulkan; NVIDIA-Karten mit der CUDA-Engine gelten als am besten. Ohne Grafikkarte läuft es langsam auf dem Prozessor."
          },
          {
            "q": "Ist ein nicht signierter Installer sicher?",
            "a": "Windows zeigt eine Warnung zum unbekannten Herausgeber, und es gibt keine veröffentlichte Prüfsumme zur Kontrolle der Datei. Der Installer braucht keine Administratorrechte. Laden Sie ihn nur von der Website des Herstellers und behandeln Sie ihn wie jedes nicht signierte Programm."
          },
          {
            "q": "Wer steckt hinter Synfu?",
            "a": "Die Bedingungen und die Datenschutzerklärung nennen Taleloft LLC, ein Unternehmen aus North Carolina mit Sitz in Raleigh. Der Hersteller unterschreibt E-Mails mit „Mr. E.“, eine Einzelperson wird auf der Website nicht genannt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Synfus Stärke ist die Konzentration: ein Windows-Installer, der Chat- und Bildmodelle für Charaktere und Begleiter auf der eigenen Grafikkarte einrichtet, ohne Konto.",
          "Dagegen stehen geschlossener Quellcode, ein nicht signierter Installer, eine kostenpflichtige Lizenz ohne Testversion, Regeln nur für Erwachsene mit fest eingebautem Filter und eine Lizenzprüfung, die die App sperren kann. Prüfen Sie vor dem Kauf das Ende der Aktion.",
          "Die Aussagen zu Offline-Betrieb, Datenschutz und Geschwindigkeit stammen vom Hersteller; PromptQuorum hat Synfu nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[synfu.app](https://synfu.app/): Funktionen, Anforderungen und Preis.",
          "[Download](https://synfu.app/download/): Version, Installer und Hardwarestufen.",
          "[Buy](https://synfu.app/buy/): Preis und Zahlungsarten.",
          "[Privacy](https://synfu.app/privacy/): Netzwerkzugriffe und Datenverarbeitung.",
          "[Terms](https://synfu.app/terms/): Unternehmen, Erstattung, Inhaltsregeln und Lizenzsperre.",
          "[Credits](https://synfu.app/credits/): Modelle, Engines und Lizenzen.",
          "E-Mail des Herstellers an PromptQuorum: Geschwindigkeitsangaben auf einer RTX 4060 Ti."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale KI-Chat-Assistenten im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/synfu-review-hero-fr.webp",
    "title": "Test de Synfu : chat avec personnages en local sous Windows",
    "seoTitle": "Test Synfu : chat avec personnages sur votre GPU",
    "intro": "Synfu est une application Windows payante de chat avec personnages, de jeu de rôle et d’images, qui tourne sur votre propre carte graphique. Ce test décrit ce que l’éditeur documente, ce qui transite par le réseau, le prix, les règles réservées aux adultes et la comparaison avec d’autres applications.",
    "metaDescription": "Test de Synfu : application Windows de chat avec personnages, jeu de rôle et images sur votre carte graphique. Prix, règles de contenu, données, limites.",
    "twitterDescription": "Test de Synfu : chat avec personnages et images sur votre GPU, Windows uniquement, réservé aux adultes. Sources vérifiées, non testé en pratique.",
    "audience": "Adultes sous Windows qui veulent du chat avec personnages, du jeu de rôle et des images sur leur propre carte graphique, sans compte.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test synfu",
    "targetKeywords": [
      "test synfu",
      "synfu",
      "chat personnages local",
      "jeu de rôle ia hors ligne windows",
      "application compagnon ia locale"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Synfu est une application Windows payante et fermée pour le chat avec personnages, le jeu de rôle et les images, dont les modèles tournent sur votre propre carte graphique.** Elle est réservée aux adultes, et ce test repose sur les pages et un e-mail de l’éditeur, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Synfu a-t-il besoin du cloud ou d’un compte ?",
        "answer": "Pas pour le chat ni les images, selon l’éditeur : après l’installation, il fonctionne avec le Wi-Fi coupé et sans compte. Internet reste utilisé pour l’achat, le téléchargement des modèles, la vérification de la licence et, en option, la recherche de mises à jour.",
        "bullets": [
          "Prix unique : 30 $ par carte jusqu’au 10 janvier, puis 50 $ ; pas d’essai gratuit.",
          "Windows 10 et 11 uniquement ; 8 Go de mémoire vidéo ou plus donnent les meilleurs résultats.",
          "Code fermé, installeur non signé, réservé aux adultes."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Synfu",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Synfu",
        "anchor": "what-is-synfu"
      },
      {
        "label": "Ce qui reste en local et ce qui n’y reste pas",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Règles de contenu et disponibilité",
        "anchor": "content-rules"
      },
      {
        "label": "Synfu et ses alternatives",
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
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Synfu est une application de bureau Windows pour discuter avec des personnages IA et générer des images sur votre propre carte graphique."
          },
          {
            "type": "plain-terms",
            "text": "Selon l’éditeur, vous l’installez une fois, elle télécharge un modèle de chat et un modèle d’image adaptés à votre carte graphique, puis le chat et les images tournent sur votre PC sans compte."
          }
        ],
        "items": [
          "Propose chat, jeu de rôle, images fixes, lecture à voix haute, portraits animés et chats de groupe ; pas de génération vidéo.",
          "Selon l’éditeur, l’installation choisit un modèle de chat adapté à la carte graphique ; les téléchargements totalisent environ 11 à 28 Go.",
          "Les modèles de chat sont des modèles communautaires de jeu de rôle que l’éditeur qualifie de non censurés, surtout sous licence Apache 2.0 ou MIT.",
          "Version 0.4.3 ; aucune date de publication ni journal des modifications n’est publié.",
          "Les chiffres de vitesse de l’éditeur ne sont pas des mesures indépendantes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Synfu",
        "content": [
          "**Téléchargez l’installeur depuis le site de Synfu.** C’est un installeur Windows 10 ou 11 64 bits d’environ 213 Mo, qui s’installe par utilisateur sans droits d’administrateur ; les modèles de chat et d’image sont téléchargés ensuite."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[synfu.app](https://synfu.app)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[synfu.app/privacy](https://synfu.app/privacy/)"
          },
          {
            "Élément": "Conditions d’utilisation",
            "Lien": "[synfu.app/terms](https://synfu.app/terms/)"
          },
          {
            "Élément": "Windows",
            "Lien": "[Synfu-Setup-0.4.3.exe](https://synfu.app/download/) (64 bits, non signé)"
          },
          {
            "Élément": "Licence",
            "Lien": "[synfu.app/buy](https://synfu.app/buy/)"
          }
        ],
        "note": "Windows SmartScreen affiche l’avertissement « Éditeur inconnu », car l’installeur n’est pas encore signé, et aucune somme de contrôle n’est publiée pour vérifier le téléchargement. Le site indique 30 $ par carte (25 $ en USDC) jusqu’au 10 janvier, puis 50 $ (40 $ en USDC), relevé le 23 décembre 2026. Il n’y a pas d’essai gratuit."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Synfu"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Synfu": "0.4.3"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Synfu": "Aucune date de publication"
          },
          {
            "Attribut": "Licence",
            "Synfu": "Propriétaire, code fermé"
          },
          {
            "Attribut": "Plateforme",
            "Synfu": "Windows 10 / 11, 64 bits"
          },
          {
            "Attribut": "Modèles",
            "Synfu": "Téléchargés par l’application"
          },
          {
            "Attribut": "Chats de groupe",
            "Synfu": "Oui"
          },
          {
            "Attribut": "Images",
            "Synfu": "Images fixes"
          },
          {
            "Attribut": "Vidéo",
            "Synfu": "Non"
          },
          {
            "Attribut": "Mémoire vidéo",
            "Synfu": "8 Go ou plus recommandés"
          },
          {
            "Attribut": "RAM",
            "Synfu": "16 Go recommandés"
          },
          {
            "Attribut": "Prix",
            "Synfu": "Paiement unique"
          },
          {
            "Attribut": "Âge",
            "Synfu": "18 ans et plus"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-synfu",
        "title": "Ce que fait Synfu",
        "content": [
          "**Synfu est conçu pour les personnages et les compagnons : vous discutez ou jouez des rôles avec des personnages IA, vous leur faites dessiner des images, vous écoutez les réponses lues à voix haute et vous menez des chats de groupe.** L’éditeur cite aussi des « living portraits » animés. Il n’y a ni outils de programmation ni génération vidéo.",
          "Selon l’éditeur, l’installation choisit un modèle de chat adapté à votre carte graphique et le télécharge. Une carte de 8 à 12 Go de mémoire vidéo exécute des modèles de 12 milliards de paramètres, et une carte de 16 Go ou plus des modèles de 24 milliards. Une carte de 6 Go exécute un modèle 12B en partie sur le processeur, à environ 7 tokens par seconde ; avec 4 Go ou sans carte graphique, seuls de petits modèles sont praticables.",
          "Les cartes NVIDIA GeForce utilisent le moteur CUDA avec le pilote 528 ou plus récent, et les cartes AMD et Intel Arc passent par Vulkan. Le site recommande 16 Go de RAM, et 32 Go pour le plus grand modèle 24B.",
          "Dans un e-mail à PromptQuorum, l’éditeur donne des chiffres sur une RTX 4060 Ti de 8 Go : les premiers mots d’une réponse après environ 3,5 secondes et une image en un peu plus de 3 minutes. La page de téléchargement indique 3 à 4 minutes au total par image, chargement du modèle d’image compris, sur le PC 8 Go de l’éditeur. PromptQuorum n’a rien mesuré de tout cela."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "Ce qui reste en local et ce qui n’y reste pas",
        "content": [
          "**Selon l’éditeur, le chat et les images tournent sur votre PC et rien n’en sort, hormis les éléments ci-dessous.** PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "columns": [
          "Fonction",
          "Où elle s’exécute"
        ],
        "rows": [
          {
            "Fonction": "Chat et images",
            "Où elle s’exécute": "Sur votre PC, hors ligne après installation"
          },
          {
            "Fonction": "Téléchargement des modèles",
            "Où elle s’exécute": "Hugging Face ; moteur depuis GitHub"
          },
          {
            "Fonction": "Recherche de mises à jour",
            "Où elle s’exécute": "Serveur Synfu ; désactivable"
          },
          {
            "Fonction": "Vérification de licence",
            "Où elle s’exécute": "synfu.app env. 1 fois par jour, envoie un hash"
          },
          {
            "Fonction": "Achat",
            "Où elle s’exécute": "Railbed ; vérification d’identité possible"
          }
        ],
        "items": [
          "Selon les conditions, une clé remboursée, contestée ou partagée publiquement peut être retirée ; l’écriture et le dessin se verrouillent alors à la prochaine vérification de l’application. « Hors ligne » décrit donc le chat et les images, pas la licence."
        ]
      },
      "contentRules": {
        "id": "content-rules",
        "title": "Règles de contenu et disponibilité",
        "content": [
          "**Synfu est réservé aux adultes : les conditions exigent 18 ans ou plus, et le paiement demande de cocher « J’ai 18 ans ou plus ».** L’éditeur décrit les modèles de chat comme non censurés."
        ],
        "items": [
          "Les conditions interdisent le contenu sexuel ou d’exploitation impliquant une personne de moins de 18 ans, réelle ou fictive, le contenu pour adultes ou diffamatoire sur des personnes réelles, ainsi que l’envoi ou la modification de photos de personnes réelles.",
          "Elles indiquent aussi que l’application comporte des protections permanentes pour ces règles, qui ne peuvent pas être désactivées et sont décrites comme un effort raisonnable. La page d’accueil dit que les seules règles sont les règles légales des conditions ; les conditions, lues le 23 décembre 2026, énumèrent les limites ci-dessus.",
          "Les conditions précisent que Synfu n’est pas proposé aux résidents de Californie ou de New York."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Synfu et ses alternatives",
        "content": [
          "Ces applications de jeu de rôle et de compagnons figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Application",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Application": "Synfu",
            "À choisir si": "Vous voulez une application Windows payante avec modèles de chat et d’image préparés",
            "Prix": "Payant"
          },
          {
            "Application": "[Rin Chat](/fr/power-local-llm/rin-chat-review)",
            "À choisir si": "Vous voulez une application gratuite Windows ou Linux qui ouvre les cartes de personnage SillyTavern",
            "Prix": "Gratuit"
          },
          {
            "Application": "[Locally Uncensored](/fr/power-local-llm/locally-uncensored-review)",
            "À choisir si": "Vous voulez chat, code, images et vidéo dans une seule application open source",
            "Prix": "Freemium"
          },
          {
            "Application": "[Agnai](/fr/power-local-llm/agnai-review)",
            "À choisir si": "Vous voulez une application web open source gratuite avec lorebooks et chats de groupe",
            "Prix": "Gratuit"
          },
          {
            "Application": "[RisuAI](/fr/power-local-llm/risuai-review)",
            "À choisir si": "Vous voulez un client open source gratuit pour le web, le bureau et le téléphone",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je me faire rembourser ?",
            "a": "Oui, dans les 24 heures suivant l’achat et sans motif, avec remboursement sous 10 jours ouvrés. Les remboursements par carte passent par le prestataire de paiement vers un portefeuille ou une plateforme d’échange, pas sur la carte, et les frais de réseau USDC ne sont pas remboursés. Passé 24 heures, les achats sont définitifs, et les conditions prévoient un remboursement par personne."
          },
          {
            "q": "Que couvre la licence ?",
            "a": "Un seul achat, avec toutes les versions 1.x, y compris les versions 0.x. Selon le site, le prix payé pendant l’offre est le seul que vous paierez."
          },
          {
            "q": "Quels modèles télécharge-t-il ?",
            "a": "Des modèles de chat communautaires pour le jeu de rôle depuis Hugging Face, surtout sous Apache 2.0 ou MIT, certains sans licence indiquée par leur auteur et deux modèles 70B sous la Llama 3.3 Community License. Les modèles d’image reposent sur SDXL et portent des restrictions d’usage OpenRAIL ou Fair AI Public License intégrées aux conditions. La page des crédits de l’éditeur les liste tous."
          },
          {
            "q": "Fonctionne-t-il avec une carte AMD ou Intel ?",
            "a": "Selon le site, oui, via Vulkan, tandis que les cartes NVIDIA avec le moteur CUDA sont présentées comme les meilleures. Sans carte graphique, il tourne lentement sur le processeur."
          },
          {
            "q": "Un installeur non signé est-il sûr ?",
            "a": "Windows affiche un avertissement d’éditeur inconnu, et aucune somme de contrôle n’est publiée pour vérifier le fichier. L’installeur n’exige pas de droits d’administrateur. Téléchargez-le uniquement depuis le site de l’éditeur et traitez-le comme tout programme non signé."
          },
          {
            "q": "Qui édite Synfu ?",
            "a": "Les conditions et la politique de confidentialité nomment Taleloft LLC, une société de Caroline du Nord basée à Raleigh. L’éditeur signe ses e-mails « Mr. E. » et aucune personne n’est nommée sur le site."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "L’atout de Synfu est sa spécialisation : un installeur Windows qui prépare des modèles de chat et d’image pour les personnages et les compagnons sur votre propre carte graphique, sans compte.",
          "À mettre en balance : code fermé, installeur non signé, licence payante sans essai, règles réservées aux adultes avec un filtre permanent, et une vérification de licence qui peut verrouiller l’application. Vérifiez la date de fin de l’offre avant d’acheter.",
          "Les affirmations sur le mode hors ligne, la confidentialité et la vitesse sont celles de l’éditeur ; PromptQuorum n’a pas testé Synfu."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[synfu.app](https://synfu.app/) : fonctions, configuration requise et prix.",
          "[Download](https://synfu.app/download/) : version, installeur et paliers matériels.",
          "[Buy](https://synfu.app/buy/) : prix et moyens de paiement.",
          "[Privacy](https://synfu.app/privacy/) : appels réseau et traitement des données.",
          "[Terms](https://synfu.app/terms/) : société, remboursement, règles de contenu et verrouillage de licence.",
          "[Credits](https://synfu.app/credits/) : modèles, moteurs et licences.",
          "E-mail de l’éditeur à PromptQuorum : chiffres de vitesse sur une RTX 4060 Ti."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Assistants de chat IA locaux comparés](/fr/power-local-llm/local-llm-chat-assistants-compared)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/synfu-review-hero-es.webp",
    "title": "Reseña de Synfu: chat con personajes en local para Windows",
    "seoTitle": "Synfu: chat con personajes en tu propia tarjeta gráfica",
    "intro": "Synfu es una aplicación de pago para Windows de chat con personajes, juego de rol e imágenes que funciona en tu propia tarjeta gráfica. Esta reseña recoge lo que documenta el creador, qué pasa por la red, cuánto cuesta, sus reglas solo para adultos y cómo se compara.",
    "metaDescription": "Reseña de Synfu: app para Windows de chat con personajes, juego de rol e imágenes en tu tarjeta gráfica. Precio, reglas de contenido, datos y alternativas.",
    "twitterDescription": "Reseña de Synfu: chat con personajes e imágenes en tu GPU, solo Windows, solo adultos. Fuentes revisadas, sin pruebas propias.",
    "audience": "Adultos con Windows que quieren chat con personajes, juego de rol e imágenes en su propia tarjeta gráfica y sin cuenta.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña synfu",
    "targetKeywords": [
      "reseña synfu",
      "synfu",
      "chat con personajes local",
      "juego de rol ia sin conexión windows",
      "app compañero ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Synfu es una aplicación de pago y de código cerrado para Windows de chat con personajes, juego de rol e imágenes, cuyos modelos se ejecutan en tu propia tarjeta gráfica.** Es solo para adultos, y esta reseña se basa en las páginas del creador y en un correo suyo, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Synfu necesita la nube o una cuenta?",
        "answer": "Para el chat y las imágenes no, según el creador: tras la instalación funciona con el wifi apagado y sin cuenta. Internet se sigue usando para comprar, descargar modelos, comprobar la licencia y, de forma opcional, buscar actualizaciones.",
        "bullets": [
          "Precio único: 30 $ con tarjeta hasta el 10 de enero, después 50 $; sin prueba gratuita.",
          "Solo Windows 10 y 11; funciona mejor con 8 GB de memoria de vídeo o más.",
          "Código cerrado, instalador sin firmar, solo para adultos."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener Synfu",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Synfu",
        "anchor": "what-is-synfu"
      },
      {
        "label": "Qué se queda en local y qué no",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Reglas de contenido y disponibilidad",
        "anchor": "content-rules"
      },
      {
        "label": "Synfu frente a las alternativas",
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
        "label": "Sigue leyendo",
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
            "text": "Synfu es una aplicación de escritorio para Windows para hablar con personajes de IA y generar imágenes en tu propia tarjeta gráfica."
          },
          {
            "type": "plain-terms",
            "text": "Según el creador, la instalas una vez, descarga un modelo de chat y uno de imágenes que encajan con tu tarjeta gráfica, y después el chat y las imágenes funcionan en tu PC sin cuenta."
          }
        ],
        "items": [
          "Incluye chat, juego de rol, imágenes fijas, lectura en voz alta, retratos animados y chats de grupo; no genera vídeo.",
          "Según el creador, la instalación elige un modelo de chat que encaje con la tarjeta gráfica; las descargas suman de 11 a 28 GB aproximadamente.",
          "Los modelos de chat son modelos comunitarios de juego de rol que el creador llama sin censura, en su mayoría con licencia Apache 2.0 o MIT.",
          "Versión 0.4.3; no se publican fechas de lanzamiento ni registro de cambios.",
          "Las cifras de velocidad del creador no son mediciones independientes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Synfu",
        "content": [
          "**Descarga el instalador desde la web de Synfu.** Es un instalador de 64 bits para Windows 10 u 11 de unos 213 MB que se instala por usuario sin permisos de administrador; los modelos de chat e imágenes se descargan después."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[synfu.app](https://synfu.app)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[synfu.app/privacy](https://synfu.app/privacy/)"
          },
          {
            "Elemento": "Términos",
            "Enlace": "[synfu.app/terms](https://synfu.app/terms/)"
          },
          {
            "Elemento": "Windows",
            "Enlace": "[Synfu-Setup-0.4.3.exe](https://synfu.app/download/) (64 bits, sin firmar)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[synfu.app/buy](https://synfu.app/buy/)"
          }
        ],
        "note": "Windows SmartScreen muestra el aviso «Editor desconocido» porque el instalador aún no tiene firma de código, y no se publica ninguna suma de comprobación para verificar la descarga. La web indica 30 $ con tarjeta (25 $ en USDC) hasta el 10 de enero, después 50 $ (40 $ en USDC), consultado el 23 de diciembre de 2026. No hay prueba gratuita."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Synfu"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Synfu": "0.4.3"
          },
          {
            "Atributo": "Última actualización",
            "Synfu": "Sin fechas de lanzamiento publicadas"
          },
          {
            "Atributo": "Licencia",
            "Synfu": "Propietaria, código cerrado"
          },
          {
            "Atributo": "Plataforma",
            "Synfu": "Windows 10 / 11, 64 bits"
          },
          {
            "Atributo": "Modelos",
            "Synfu": "Los descarga la aplicación"
          },
          {
            "Atributo": "Chats de grupo",
            "Synfu": "Sí"
          },
          {
            "Atributo": "Imágenes",
            "Synfu": "Imágenes fijas"
          },
          {
            "Atributo": "Vídeo",
            "Synfu": "No"
          },
          {
            "Atributo": "Memoria de vídeo",
            "Synfu": "Mejor con 8 GB o más"
          },
          {
            "Atributo": "RAM",
            "Synfu": "16 GB recomendados"
          },
          {
            "Atributo": "Precio",
            "Synfu": "Pago único"
          },
          {
            "Atributo": "Edad",
            "Synfu": "Mayores de 18 años"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-synfu",
        "title": "Qué hace Synfu",
        "content": [
          "**Synfu está pensado para personajes y compañeros: chateas o juegas rol con personajes de IA, les pides que dibujen imágenes, escuchas las respuestas en voz alta y haces chats de grupo.** El creador menciona además «living portraits» animados. No tiene herramientas de programación ni generación de vídeo.",
          "Según el creador, la instalación elige un modelo de chat que encaje con tu tarjeta gráfica y lo descarga. Una tarjeta con 8 a 12 GB de memoria de vídeo ejecuta modelos de 12 000 millones de parámetros, y una con 16 GB o más, modelos de 24 000 millones. Una tarjeta de 6 GB ejecuta un modelo 12B en parte en el procesador, a unos 7 tokens por segundo, y con 4 GB o sin tarjeta gráfica solo son prácticos los modelos pequeños.",
          "Las tarjetas NVIDIA GeForce usan el motor CUDA con el controlador 528 o posterior, y las AMD e Intel Arc funcionan con Vulkan. La web recomienda 16 GB de RAM, y 32 GB para el modelo 24B más grande.",
          "En un correo a PromptQuorum, el creador da cifras de una RTX 4060 Ti de 8 GB: las primeras palabras de una respuesta en unos 3,5 segundos y una imagen en algo más de 3 minutos. La página de descarga dice que una imagen tarda de 3 a 4 minutos en total, incluida la carga del modelo de imágenes, en el PC de 8 GB del propio creador. PromptQuorum no ha medido nada de esto."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "Qué se queda en local y qué no",
        "content": [
          "**El creador afirma que el chat y las imágenes se ejecutan en tu PC y que nada de ello sale de él, salvo lo indicado abajo.** PromptQuorum no inspeccionó el tráfico de red."
        ],
        "columns": [
          "Función",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Función": "Chat e imágenes",
            "Dónde se ejecuta": "En tu PC, sin conexión tras la instalación"
          },
          {
            "Función": "Descarga de modelos",
            "Dónde se ejecuta": "Hugging Face; motor desde GitHub"
          },
          {
            "Función": "Búsqueda de actualizaciones",
            "Dónde se ejecuta": "Servidor de Synfu; se puede desactivar"
          },
          {
            "Función": "Comprobación de licencia",
            "Dónde se ejecuta": "synfu.app, una vez al día, envía un hash"
          },
          {
            "Función": "Compra",
            "Dónde se ejecuta": "Railbed; puede pedir verificar identidad"
          }
        ],
        "items": [
          "Los términos dicen que una clave reembolsada, con contracargo o compartida públicamente puede retirarse, y entonces escribir y dibujar se bloquean la próxima vez que la app se conecte. «Sin conexión» describe, por tanto, el chat y las imágenes, no la licencia."
        ]
      },
      "contentRules": {
        "id": "content-rules",
        "title": "Reglas de contenido y disponibilidad",
        "content": [
          "**Synfu es solo para adultos: los términos exigen tener 18 años o más, y al pagar hay que marcar «Tengo 18 años o más».** El creador describe los modelos de chat como sin censura."
        ],
        "items": [
          "Los términos prohíben el contenido sexual o de explotación que implique a menores de 18 años, reales o ficticios, el contenido para adultos o difamatorio sobre personas reales y subir o editar fotos de personas reales.",
          "Dicen también que la app tiene protecciones siempre activas para estas reglas, que no se pueden desactivar y que se describen como un esfuerzo razonable. La página de inicio dice que las únicas reglas son las legales de los términos; los términos, leídos el 23 de diciembre de 2026, enumeran los límites anteriores.",
          "Los términos indican que Synfu no se ofrece a residentes de California ni de Nueva York."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Synfu frente a las alternativas",
        "content": [
          "Estas aplicaciones de rol y compañeros también están en el directorio."
        ],
        "columns": [
          "App",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "App": "Synfu",
            "Elígela si": "Quieres una app de pago para Windows con modelos de chat e imágenes ya preparados",
            "Precio": "De pago"
          },
          {
            "App": "[Rin Chat](/es/power-local-llm/rin-chat-review)",
            "Elígela si": "Quieres una app gratuita para Windows o Linux que abra tarjetas de personaje de SillyTavern",
            "Precio": "Gratis"
          },
          {
            "App": "[Locally Uncensored](/es/power-local-llm/locally-uncensored-review)",
            "Elígela si": "Quieres chat, código, imágenes y vídeo en una sola app de código abierto",
            "Precio": "Freemium"
          },
          {
            "App": "[Agnai](/es/power-local-llm/agnai-review)",
            "Elígela si": "Quieres una app web gratuita de código abierto con lorebooks y chats de grupo",
            "Precio": "Gratis"
          },
          {
            "App": "[RisuAI](/es/power-local-llm/risuai-review)",
            "Elígela si": "Quieres un cliente gratuito de código abierto para web, escritorio y móvil",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo pedir un reembolso?",
            "a": "Sí, dentro de las 24 horas siguientes a la compra y por cualquier motivo, con pago en un plazo de 10 días hábiles. Los reembolsos con tarjeta pasan por el proveedor de pagos hacia una cartera o un exchange, no vuelven a la tarjeta, y las comisiones de red de USDC no se reembolsan. Pasadas 24 horas las compras son definitivas, y los términos permiten un reembolso por persona."
          },
          {
            "q": "¿Qué cubre la licencia?",
            "a": "Una sola compra, con todas las versiones 1.x, incluidas las 0.x. Según la web, el precio pagado durante la oferta es el único que pagas."
          },
          {
            "q": "¿Qué modelos descarga?",
            "a": "Modelos de chat comunitarios de juego de rol desde Hugging Face, en su mayoría con Apache 2.0 o MIT, algunos sin licencia indicada por su autor y dos modelos de 70B con la Llama 3.3 Community License. Los modelos de imágenes se basan en SDXL y llevan restricciones de uso OpenRAIL o Fair AI Public License que los términos incorporan. La página de créditos del creador los lista todos."
          },
          {
            "q": "¿Funciona con gráficos AMD o Intel?",
            "a": "Según la web, sí, mediante Vulkan, mientras que las tarjetas NVIDIA con el motor CUDA se describen como las mejores. Sin tarjeta gráfica funciona despacio en el procesador."
          },
          {
            "q": "¿Es seguro ejecutar un instalador sin firmar?",
            "a": "Windows muestra un aviso de editor desconocido y no se publica una suma de comprobación para verificar el archivo. El instalador no necesita permisos de administrador. Descárgalo solo desde la web del creador y trátalo como cualquier programa sin firmar."
          },
          {
            "q": "¿Quién hace Synfu?",
            "a": "Los términos y la política de privacidad nombran a Taleloft LLC, una empresa de Carolina del Norte con sede en Raleigh. El creador firma sus correos como «Mr. E.» y la web no nombra a ninguna persona."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "El argumento de Synfu es su especialización: un instalador para Windows que prepara modelos de chat e imágenes para personajes y compañeros en tu propia tarjeta gráfica, sin cuenta.",
          "Contra eso pesan el código cerrado, un instalador sin firmar, una licencia de pago sin prueba, reglas solo para adultos con un filtro siempre activo y una comprobación de licencia que puede bloquear la app. Revisa la fecha de la oferta antes de comprar.",
          "Las afirmaciones sobre el uso sin conexión, la privacidad y la velocidad son del creador; PromptQuorum no ha probado Synfu."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[synfu.app](https://synfu.app/): funciones, requisitos y precio.",
          "[Download](https://synfu.app/download/): versión, instalador y niveles de hardware.",
          "[Buy](https://synfu.app/buy/): precio y formas de pago.",
          "[Privacy](https://synfu.app/privacy/): llamadas de red y tratamiento de datos.",
          "[Terms](https://synfu.app/terms/): empresa, reembolsos, reglas de contenido y bloqueo de licencia.",
          "[Credits](https://synfu.app/credits/): modelos, motores y licencias.",
          "Correo del creador a PromptQuorum: cifras de velocidad en una RTX 4060 Ti."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Sigue leyendo",
        "items": [
          "[Asistentes de chat de IA local comparados](/es/power-local-llm/local-llm-chat-assistants-compared)",
          "[Directorio de apps de IA local](/es/directory)"
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/synfu-review-hero-ja.webp",
    "title": "Synfuレビュー：Windowsで動くローカルキャラクターチャット",
    "seoTitle": "Synfuレビュー：自分のGPUで動かすキャラクターチャット",
    "intro": "Synfuは、自分のグラフィックカード上で動く有料のWindowsアプリで、キャラクターとのチャット、ロールプレイ、画像生成に対応します。本記事では開発元が公開している内容、ネットワークに出るもの、料金、成人向けのルール、代替アプリを整理します。",
    "metaDescription": "Synfuレビュー。自分のグラフィックカードでキャラクターチャット、ロールプレイ、画像生成を行うWindowsアプリ。料金、コンテンツ規則、データの流れ、制限を解説します。",
    "twitterDescription": "Synfuレビュー：自分のGPUでキャラチャットと画像生成。Windows専用、成人向け。公開情報を確認、実機テストは未実施。",
    "audience": "アカウントなしで、自分のグラフィックカード上でキャラクターチャット、ロールプレイ、画像生成を使いたい成人のWindowsユーザー。",
    "readTime": "5分で読めます",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "synfu レビュー",
    "targetKeywords": [
      "synfu レビュー",
      "synfu",
      "ローカル キャラクターチャット",
      "AI ロールプレイ オフライン windows",
      "AIコンパニオン アプリ ローカル"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Synfuは、キャラクターチャット、ロールプレイ、画像生成のための有料・ソース非公開のWindowsアプリで、モデルは自分のグラフィックカード上で動きます。** 成人専用です。本記事は開発元のページとメールに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Synfuにはクラウドやアカウントが必要ですか？",
        "answer": "開発元によれば、チャットと画像生成には不要です。設定後はWi-Fiを切っても動作し、アカウントも要りません。ただし購入、モデルのダウンロード、ライセンス確認、任意のアップデート確認ではインターネットを使います。",
        "bullets": [
          "買い切り：カード払いで1月10日まで30ドル、その後50ドル。無料トライアルなし。",
          "Windows 10・11専用。ビデオメモリ8GB以上が最適。",
          "ソース非公開、署名なしのインストーラー、成人専用。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "ひとことで",
        "anchor": "quick-answer"
      },
      {
        "label": "Synfuを入手する",
        "anchor": "get-it"
      },
      {
        "label": "一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "Synfuでできること",
        "anchor": "what-is-synfu"
      },
      {
        "label": "ローカルに残るもの、残らないもの",
        "anchor": "local-or-cloud"
      },
      {
        "label": "コンテンツ規則と提供地域",
        "anchor": "content-rules"
      },
      {
        "label": "Synfuと代替アプリ",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Synfuは、自分のグラフィックカード上でAIキャラクターと会話し、画像を描かせるWindowsデスクトップアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "開発元によれば、一度インストールすると、グラフィックカードに合うチャットモデルと画像モデルがダウンロードされ、その後のチャットと画像生成はアカウントなしで自分のPC上で動きます。"
          }
        ],
        "items": [
          "チャット、ロールプレイ、静止画、読み上げ、動くポートレート、グループチャットに対応。動画生成はありません。",
          "開発元によれば、セットアップでグラフィックカードに合うチャットモデルが選ばれ、ダウンロード容量は合計およそ11〜28GBです。",
          "チャットモデルは開発元が無検閲と説明するコミュニティ製ロールプレイモデルで、多くはApache 2.0またはMITライセンスです。",
          "バージョンは0.4.3。リリース日や変更履歴は公開されていません。",
          "開発元が示す速度の数値は、第三者による測定ではありません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Synfuを入手する",
        "content": [
          "**インストーラーはSynfuの公式サイトからダウンロードします。** 約213MBの64ビット版Windows 10・11用インストーラーで、管理者権限なしでユーザー単位にインストールされ、チャットモデルと画像モデルはその後にダウンロードされます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[synfu.app](https://synfu.app)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[synfu.app/privacy](https://synfu.app/privacy/)"
          },
          {
            "項目": "利用規約",
            "リンク": "[synfu.app/terms](https://synfu.app/terms/)"
          },
          {
            "項目": "Windows",
            "リンク": "[Synfu-Setup-0.4.3.exe](https://synfu.app/download/) （64ビット、署名なし）"
          },
          {
            "項目": "ライセンス",
            "リンク": "[synfu.app/buy](https://synfu.app/buy/)"
          }
        ],
        "note": "インストーラーにコード署名がまだないため、Windows SmartScreenに「発行元不明」の警告が出ます。ダウンロードを照合するチェックサムも公開されていません。サイトの表示は、カード払い1月10日まで30ドル（USDCなら25ドル）、その後50ドル（USDCなら40ドル）で、2026年12月23日に確認しました。無料トライアルはありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一覧",
        "columns": [
          "項目",
          "Synfu"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Synfu": "0.4.3"
          },
          {
            "項目": "最終更新",
            "Synfu": "リリース日は非公開"
          },
          {
            "項目": "ライセンス",
            "Synfu": "プロプライエタリ（ソース非公開）"
          },
          {
            "項目": "対応環境",
            "Synfu": "Windows 10 / 11（64ビット）"
          },
          {
            "項目": "モデル",
            "Synfu": "アプリがダウンロード"
          },
          {
            "項目": "グループチャット",
            "Synfu": "対応"
          },
          {
            "項目": "画像",
            "Synfu": "静止画"
          },
          {
            "項目": "動画",
            "Synfu": "非対応"
          },
          {
            "項目": "ビデオメモリ",
            "Synfu": "8GB以上が最適"
          },
          {
            "項目": "メモリ",
            "Synfu": "16GB推奨"
          },
          {
            "項目": "料金",
            "Synfu": "買い切り"
          },
          {
            "項目": "年齢",
            "Synfu": "18歳以上"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-synfu",
        "title": "Synfuでできること",
        "content": [
          "**Synfuはキャラクターやコンパニオン向けに作られており、AIキャラクターとのチャットやロールプレイ、画像の描画、返信の読み上げ、グループチャットができます。** 開発元は動くポートレート（「living portraits」）も挙げています。コーディング用の機能と動画生成はありません。",
          "開発元によれば、セットアップがグラフィックカードに合うチャットモデルを選んでダウンロードします。ビデオメモリ8〜12GBのカードは120億パラメータのモデル、16GB以上は240億パラメータのモデルを動かせます。6GBのカードでは12Bモデルを一部CPUで動かし、毎秒約7トークンです。4GBまたはグラフィックカードなしでは、小さなモデルしか実用的ではありません。",
          "NVIDIA GeForceはドライバー528以降でCUDAエンジンを使い、AMDとIntel ArcはVulkanで動作します。サイトはRAM 16GBを推奨し、最大の24Bモデルには32GBを挙げています。",
          "開発元はPromptQuorum宛てのメールで、8GBのRTX 4060 Tiでの数値として、返信の最初の文字まで約3.5秒、画像は3分強と伝えています。ダウンロードページでは、開発元自身の8GB PCで画像1枚が画像モデルの読み込みを含め合計3〜4分とされています。PromptQuorumはこれらを測定していません。"
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "ローカルに残るもの、残らないもの",
        "content": [
          "**開発元によれば、チャットと画像生成は自分のPC上で動き、以下の項目を除いてPCの外には出ません。** PromptQuorumはネットワーク通信を調べていません。"
        ],
        "columns": [
          "機能",
          "処理の場所"
        ],
        "rows": [
          {
            "機能": "チャットと画像",
            "処理の場所": "自分のPC（設定後はオフライン）"
          },
          {
            "機能": "モデルのダウンロード",
            "処理の場所": "Hugging Face、エンジンはGitHub"
          },
          {
            "機能": "アップデート確認",
            "処理の場所": "Synfuのサーバー（オフにできる）"
          },
          {
            "機能": "ライセンス確認",
            "処理の場所": "synfu.appへ1日1回程度、キーのハッシュ送信"
          },
          {
            "機能": "購入",
            "処理の場所": "Railbed（本人確認を求める場合あり）"
          }
        ],
        "items": [
          "利用規約によれば、返金、チャージバック、公開共有されたキーは無効化されることがあり、その場合はアプリの次回確認時に執筆と描画がロックされます。そのため「オフライン」はチャットと画像生成のことで、ライセンスには当てはまりません。"
        ]
      },
      "contentRules": {
        "id": "content-rules",
        "title": "コンテンツ規則と提供地域",
        "content": [
          "**Synfuは成人専用です。利用規約は18歳以上を求め、決済時に「18歳以上です」へのチェックが必要です。** 開発元はチャットモデルを無検閲だと説明しています。"
        ],
        "items": [
          "規約は、実在か架空かを問わず18歳未満が関わる性的・搾取的な内容、実在の人物に関する成人向けまたは名誉毀損にあたる内容、実在の人物の写真のアップロードや編集を禁じています。",
          "また、これらの規則のために無効にできない常時有効の保護機能があり、最善の努力として説明されています。トップページは唯一のルールは規約にある法的なものだと述べていますが、2026年12月23日時点の規約には上記の制限が挙げられています。",
          "規約によれば、Synfuはカリフォルニア州とニューヨーク州の居住者には提供されません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Synfuと代替アプリ",
        "content": [
          "ロールプレイ・コンパニオン系の次のアプリもディレクトリに載っています。"
        ],
        "columns": [
          "アプリ",
          "向いている人",
          "料金"
        ],
        "rows": [
          {
            "アプリ": "Synfu",
            "向いている人": "チャットと画像のモデルが用意済みの有料Windowsアプリが欲しい",
            "料金": "有料"
          },
          {
            "アプリ": "[Rin Chat](/ja/power-local-llm/rin-chat-review)",
            "向いている人": "SillyTavernのキャラクターカードを開ける無料のWindows・Linuxアプリが欲しい",
            "料金": "無料"
          },
          {
            "アプリ": "[Locally Uncensored](/ja/power-local-llm/locally-uncensored-review)",
            "向いている人": "チャット、コード、画像、動画を1つのオープンソースアプリで使いたい",
            "料金": "フリーミアム"
          },
          {
            "アプリ": "[Agnai](/ja/power-local-llm/agnai-review)",
            "向いている人": "ロアブックとグループチャット付きの無料オープンソースWebアプリが欲しい",
            "料金": "無料"
          },
          {
            "アプリ": "[RisuAI](/ja/power-local-llm/risuai-review)",
            "向いている人": "Web、デスクトップ、スマホで使える無料オープンソースのクライアントが欲しい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "返金はできますか？",
            "a": "はい。購入から24時間以内なら理由を問わず、10営業日以内に返金されます。カードの返金は決済事業者を通じてウォレットまたは取引所に行われ、カードには戻りません。USDCのネットワーク手数料は返金されません。24時間を過ぎると購入は確定で、規約では返金は1人1回です。"
          },
          {
            "q": "ライセンスの範囲は？",
            "a": "1回の購入で、0.x版を含むすべての1.x版が対象です。サイトによれば、セール中に支払った価格がそのまま唯一の支払額になります。"
          },
          {
            "q": "どんなモデルをダウンロードしますか？",
            "a": "Hugging Faceのコミュニティ製ロールプレイ向けチャットモデルで、多くはApache 2.0またはMIT、作者がライセンスを示していないものも一部あり、Llama 3.3 Community Licenseの70Bモデルが2つあります。画像モデルはSDXLベースで、規約に組み込まれたOpenRAILまたはFair AI Public Licenseの利用制限があります。各モデルは開発元のクレジットページに一覧があります。"
          },
          {
            "q": "AMDやIntelのグラフィックでも動きますか？",
            "a": "サイトによれば、Vulkan経由で動きます。CUDAエンジンを使うNVIDIAカードが最適とされています。グラフィックカードがない場合はCPUで遅く動きます。"
          },
          {
            "q": "署名のないインストーラーは安全ですか？",
            "a": "Windowsは発行元不明の警告を表示し、ファイルを確認するためのチェックサムも公開されていません。インストールに管理者権限は不要です。開発元のサイトからだけダウンロードし、署名のない他のプログラムと同様に扱ってください。"
          },
          {
            "q": "Synfuを作っているのは誰ですか？",
            "a": "規約とプライバシーポリシーには、ノースカロライナ州ローリーの企業Taleloft LLCが記載されています。開発元はメールを「Mr. E.」と署名しており、サイトに個人名は出ていません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Synfuの強みは用途を絞っている点です。アカウントなしで、キャラクターやコンパニオン向けのチャットと画像のモデルを自分のグラフィックカードに合わせて用意するWindowsインストーラーです。",
          "一方で、ソース非公開、署名なしのインストーラー、無料トライアルのない有料ライセンス、常時有効のフィルターを伴う成人専用ルール、アプリをロックしうるライセンス確認があります。購入前にセール期間を確認してください。",
          "オフライン動作、プライバシー、速度に関する説明は開発元によるもので、PromptQuorumはSynfuをテストしていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[synfu.app](https://synfu.app/)：機能、要件、料金。",
          "[Download](https://synfu.app/download/)：バージョン、インストーラー、ハードウェア別の目安。",
          "[Buy](https://synfu.app/buy/)：料金と支払い方法。",
          "[Privacy](https://synfu.app/privacy/)：ネットワーク通信とデータの扱い。",
          "[Terms](https://synfu.app/terms/)：運営会社、返金、コンテンツ規則、ライセンスのロック。",
          "[Credits](https://synfu.app/credits/)：モデル、エンジン、ライセンス。",
          "開発元からPromptQuorumへのメール：RTX 4060 Tiでの速度の数値。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIチャットアシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared)",
          "[ローカルAIアプリ一覧](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/synfu-review-hero-zh.webp",
    "title": "Synfu 评测：Windows 上的本地角色聊天应用",
    "seoTitle": "Synfu 评测：在自己显卡上运行的本地角色聊天与图像生成应用",
    "intro": "Synfu 是一款付费的 Windows 应用，用于角色聊天、角色扮演和图像生成，全部在你自己的显卡上运行。本文整理开发者公开的信息、哪些数据会经过网络、价格、仅限成年人的规则以及与其他应用的对比。",
    "metaDescription": "Synfu 评测：在自己显卡上运行角色聊天、角色扮演和图像生成的 Windows 应用。价格、内容规则、数据流向、局限与替代应用一览，仅限成年人使用。",
    "twitterDescription": "Synfu 评测：在自己的 GPU 上进行角色聊天和图像生成，仅限 Windows 和成年人。已核对来源，未实际测试。",
    "audience": "希望在自己显卡上、无需账号即可使用角色聊天、角色扮演和图像生成的成年 Windows 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "synfu 评测",
    "targetKeywords": [
      "synfu 评测",
      "synfu",
      "本地角色聊天",
      "ai 角色扮演 离线 windows",
      "本地 ai 陪伴应用"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Synfu 是一款付费、闭源的 Windows 应用，用于角色聊天、角色扮演和图像生成，模型运行在你自己的显卡上。** 仅限成年人使用。本文依据开发者的网站页面和邮件，并非亲自测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Synfu 需要云端或账号吗？",
        "answer": "据开发者称，聊天和图像生成不需要：安装设置完成后，关闭 Wi-Fi 也能使用，也无需账号。购买、下载模型、验证许可证以及（可选的）检查更新仍会用到互联网。",
        "bullets": [
          "一次性付费：刷卡 1 月 10 日前 $30，之后 $50；没有免费试用。",
          "仅支持 Windows 10 和 11；显存 8 GB 或以上效果最好。",
          "闭源，安装程序未签名，仅限成年人。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Synfu",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Synfu 能做什么",
        "anchor": "what-is-synfu"
      },
      {
        "label": "哪些留在本地，哪些不是",
        "anchor": "local-or-cloud"
      },
      {
        "label": "内容规则与可用地区",
        "anchor": "content-rules"
      },
      {
        "label": "Synfu 与替代应用",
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
            "text": "Synfu 是一款 Windows 桌面应用，可在你自己的显卡上与 AI 角色对话并生成图片。"
          },
          {
            "type": "plain-terms",
            "text": "据开发者称，安装一次后，它会下载适合你显卡的聊天模型和图像模型，此后聊天和生成图片都在你的电脑上运行，无需账号。"
          }
        ],
        "items": [
          "支持聊天、角色扮演、静态图片、朗读、动态肖像和群聊；不支持视频生成。",
          "据开发者称，安装设置会选择适合显卡的聊天模型；下载总量约 11 至 28 GB。",
          "聊天模型是开发者称为无审查的社区角色扮演模型，多数采用 Apache 2.0 或 MIT 许可证。",
          "版本 0.4.3；未公布发布日期或更新日志。",
          "开发者给出的速度数据并非独立测量。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Synfu",
        "content": [
          "**从 Synfu 官网下载安装程序。** 这是约 213 MB 的 64 位 Windows 10/11 安装程序，按用户安装，无需管理员权限；聊天模型和图像模型在之后下载。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[synfu.app](https://synfu.app)"
          },
          {
            "项目": "隐私政策",
            "链接": "[synfu.app/privacy](https://synfu.app/privacy/)"
          },
          {
            "项目": "服务条款",
            "链接": "[synfu.app/terms](https://synfu.app/terms/)"
          },
          {
            "项目": "Windows",
            "链接": "[Synfu-Setup-0.4.3.exe](https://synfu.app/download/) （64 位，未签名）"
          },
          {
            "项目": "许可证",
            "链接": "[synfu.app/buy](https://synfu.app/buy/)"
          }
        ],
        "note": "由于安装程序尚未进行代码签名，Windows SmartScreen 会显示“未知发布者”警告，也没有公布可用于核对下载文件的校验值。网站标价：刷卡 1 月 10 日前 $30（USDC 为 $25），之后 $50（USDC 为 $40），2026 年 12 月 23 日查看。没有免费试用。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Synfu"
        ],
        "rows": [
          {
            "属性": "版本",
            "Synfu": "0.4.3"
          },
          {
            "属性": "最近更新",
            "Synfu": "未公布发布日期"
          },
          {
            "属性": "许可证",
            "Synfu": "专有，闭源"
          },
          {
            "属性": "平台",
            "Synfu": "Windows 10 / 11，64 位"
          },
          {
            "属性": "模型",
            "Synfu": "由应用下载"
          },
          {
            "属性": "群聊",
            "Synfu": "支持"
          },
          {
            "属性": "图片",
            "Synfu": "静态图片"
          },
          {
            "属性": "视频",
            "Synfu": "不支持"
          },
          {
            "属性": "显存",
            "Synfu": "8 GB 或以上最佳"
          },
          {
            "属性": "内存",
            "Synfu": "推荐 16 GB"
          },
          {
            "属性": "价格",
            "Synfu": "一次性付费"
          },
          {
            "属性": "年龄",
            "Synfu": "18 岁及以上"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-synfu",
        "title": "Synfu 能做什么",
        "content": [
          "**Synfu 专为角色和陪伴类场景打造：可以与 AI 角色聊天或角色扮演，让它们画图，听回复被朗读出来，并进行群聊。** 开发者还列出了动态“living portraits”。它没有编程工具，也不支持视频生成。",
          "据开发者称，安装设置会选择适合你显卡的聊天模型并下载。显存 8 至 12 GB 的显卡可运行 120 亿参数的模型，16 GB 或以上可运行 240 亿参数的模型。6 GB 显卡运行 12B 模型时部分在处理器上运行，约每秒 7 个 token；只有 4 GB 或没有显卡时，只适合小模型。",
          "NVIDIA GeForce 显卡搭配 528 或更新的驱动使用 CUDA 引擎，AMD 和 Intel Arc 显卡通过 Vulkan 运行。网站推荐 16 GB 内存，运行最大的 24B 模型则推荐 32 GB。",
          "开发者在发给 PromptQuorum 的邮件中给出了 8 GB 的 RTX 4060 Ti 上的数据：回复的头几个字约 3.5 秒出现，一张图片略多于 3 分钟。下载页面则称，在开发者自己的 8 GB 电脑上，一张图片含加载图像模型总共需要 3 至 4 分钟。PromptQuorum 未对这些进行测量。"
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "哪些留在本地，哪些不是",
        "content": [
          "**开发者称，聊天和图像生成在你的电脑上运行，除下列项目外，其内容不会离开电脑。** PromptQuorum 未检查网络流量。"
        ],
        "columns": [
          "功能",
          "运行位置"
        ],
        "rows": [
          {
            "功能": "聊天和图像",
            "运行位置": "在你的电脑上，设置后可离线"
          },
          {
            "功能": "模型下载",
            "运行位置": "Hugging Face；引擎来自 GitHub"
          },
          {
            "功能": "检查更新",
            "运行位置": "Synfu 服务器；可关闭"
          },
          {
            "功能": "许可证验证",
            "运行位置": "synfu.app，约每天一次，发送密钥哈希"
          },
          {
            "功能": "购买",
            "运行位置": "Railbed；可能要求身份验证"
          }
        ],
        "items": [
          "条款称，已退款、被拒付或被公开分享的密钥可能被撤销，之后写作和绘图功能会在应用下次联网检查时锁定。因此“离线”指的是聊天和图像生成，而不是许可证。"
        ]
      },
      "contentRules": {
        "id": "content-rules",
        "title": "内容规则与可用地区",
        "content": [
          "**Synfu 仅限成年人：条款要求年满 18 岁，结账时需勾选“我已年满 18 岁”。** 开发者称其聊天模型为无审查模型。"
        ],
        "items": [
          "条款禁止涉及 18 岁以下人员（无论真实还是虚构）的色情或剥削性内容，禁止关于真实人物的成人或诽谤性内容，也禁止上传或编辑真实人物的照片。",
          "条款还称应用内置了无法关闭的常驻保护措施，并描述为尽力而为。首页称唯一的规则是条款中的法律规定；而 2026 年 12 月 23 日查看的条款则列出了上述限制。",
          "条款称 Synfu 不向加利福尼亚州或纽约州居民提供。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Synfu 与替代应用",
        "content": [
          "以下角色扮演与陪伴类应用也收录在目录中。"
        ],
        "columns": [
          "应用",
          "适合你，如果",
          "价格"
        ],
        "rows": [
          {
            "应用": "Synfu",
            "适合你，如果": "你想要预先配好聊天和图像模型的付费 Windows 应用",
            "价格": "付费"
          },
          {
            "应用": "[Rin Chat](/zh/power-local-llm/rin-chat-review)",
            "适合你，如果": "你想要能打开 SillyTavern 角色卡的免费 Windows 或 Linux 应用",
            "价格": "免费"
          },
          {
            "应用": "[Locally Uncensored](/zh/power-local-llm/locally-uncensored-review)",
            "适合你，如果": "你想在一个开源应用里使用聊天、代码、图像和视频",
            "价格": "免费增值"
          },
          {
            "应用": "[Agnai](/zh/power-local-llm/agnai-review)",
            "适合你，如果": "你想要带世界书和群聊的免费开源网页应用",
            "价格": "免费"
          },
          {
            "应用": "[RisuAI](/zh/power-local-llm/risuai-review)",
            "适合你，如果": "你想要支持网页、桌面和手机的免费开源客户端",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "可以退款吗？",
            "a": "可以，购买后 24 小时内可无理由申请，并在 10 个工作日内退回。刷卡的退款会经支付服务商退到钱包或交易所，而不是退回银行卡；USDC 的网络手续费不退还。超过 24 小时后购买不可退款，条款规定每人限退一次。"
          },
          {
            "q": "许可证包含哪些内容？",
            "a": "一次购买，涵盖所有 1.x 版本，其中包括 0.x 版本。据网站称，活动期间支付的价格就是你唯一需要支付的价格。"
          },
          {
            "q": "它会下载哪些模型？",
            "a": "来自 Hugging Face 的社区角色扮演聊天模型，多数采用 Apache 2.0 或 MIT，少数作者未注明许可证，另有两个 70B 模型采用 Llama 3.3 Community License。图像模型基于 SDXL，带有条款中引用的 OpenRAIL 或 Fair AI Public License 使用限制。开发者的致谢页列出了每个模型。"
          },
          {
            "q": "能在 AMD 或 Intel 显卡上运行吗？",
            "a": "网站称可以，通过 Vulkan；使用 CUDA 引擎的 NVIDIA 显卡被描述为最佳。没有显卡时，会在处理器上缓慢运行。"
          },
          {
            "q": "运行未签名的安装程序安全吗？",
            "a": "Windows 会显示未知发布者警告，也没有公布可用于核对文件的校验值。安装不需要管理员权限。请只从开发者官网下载，并像对待其他未签名程序一样谨慎处理。"
          },
          {
            "q": "谁在开发 Synfu？",
            "a": "条款和隐私政策列出的是北卡罗来纳州罗利市的公司 Taleloft LLC。开发者在邮件中署名“Mr. E.”，网站上没有列出个人姓名。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Synfu 的优势在于专注：一个 Windows 安装程序，无需账号，就能在你自己的显卡上为角色和陪伴场景配置好聊天和图像模型。",
          "需要权衡的是：闭源、未签名的安装程序、没有试用的付费许可证、带常驻过滤的仅限成年人规则，以及可能锁定应用的许可证检查。购买前请确认优惠截止日期。",
          "关于离线运行、隐私和速度的说法均来自开发者；PromptQuorum 未测试过 Synfu。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[synfu.app](https://synfu.app/)：功能、要求和价格。",
          "[Download](https://synfu.app/download/)：版本、安装程序和硬件档位。",
          "[Buy](https://synfu.app/buy/)：价格和支付方式。",
          "[Privacy](https://synfu.app/privacy/)：网络请求和数据处理。",
          "[Terms](https://synfu.app/terms/)：公司、退款、内容规则和许可证锁定。",
          "[Credits](https://synfu.app/credits/)：模型、引擎和许可证。",
          "开发者发给 PromptQuorum 的邮件：RTX 4060 Ti 上的速度数据。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 聊天助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared)",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/synfu-review-hero-pt.webp",
    "title": "Análise do Synfu: chat com personagens local para Windows",
    "seoTitle": "Synfu: chat com personagens na sua própria placa de vídeo",
    "intro": "O Synfu é um aplicativo pago para Windows de chat com personagens, roleplay e imagens que roda na sua própria placa de vídeo. Esta análise reúne o que o desenvolvedor documenta, o que passa pela rede, quanto custa, as regras só para adultos e como ele se compara.",
    "metaDescription": "Análise do Synfu: app para Windows de chat com personagens, roleplay e imagens na sua placa de vídeo. Preço, regras de conteúdo, dados e alternativas.",
    "twitterDescription": "Análise do Synfu: chat com personagens e imagens na sua GPU, só Windows, só adultos. Fontes verificadas, sem teste próprio.",
    "audience": "Adultos com Windows que querem chat com personagens, roleplay e imagens na própria placa de vídeo e sem conta.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise synfu",
    "targetKeywords": [
      "análise synfu",
      "synfu",
      "chat com personagens local",
      "roleplay ia offline windows",
      "app companheiro ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Synfu é um aplicativo pago e de código fechado para Windows de chat com personagens, roleplay e imagens, cujos modelos rodam na sua própria placa de vídeo.** É só para adultos, e esta análise se baseia nas páginas e em um e-mail do desenvolvedor, não em testes próprios.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Synfu precisa de nuvem ou de uma conta?",
        "answer": "Para chat e imagens, não, segundo o desenvolvedor: depois da configuração ele funciona com o Wi-Fi desligado e sem conta. A internet continua sendo usada para comprar, baixar modelos, verificar a licença e, opcionalmente, procurar atualizações.",
        "bullets": [
          "Preço único: US$ 30 no cartão até 10 de janeiro, depois US$ 50; sem teste gratuito.",
          "Só Windows 10 e 11; funciona melhor com 8 GB ou mais de memória de vídeo.",
          "Código fechado, instalador sem assinatura, só para adultos."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Synfu",
        "anchor": "get-it"
      },
      {
        "label": "Resumo rápido",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Synfu faz",
        "anchor": "what-is-synfu"
      },
      {
        "label": "O que fica local e o que não fica",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Regras de conteúdo e disponibilidade",
        "anchor": "content-rules"
      },
      {
        "label": "Synfu e alternativas",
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
        "label": "Leia também",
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
            "text": "O Synfu é um aplicativo de desktop para Windows para conversar com personagens de IA e gerar imagens na sua própria placa de vídeo."
          },
          {
            "type": "plain-terms",
            "text": "Segundo o desenvolvedor, você o instala uma vez, ele baixa um modelo de chat e um de imagens que cabem na sua placa de vídeo, e depois o chat e as imagens rodam no seu PC sem conta."
          }
        ],
        "items": [
          "Inclui chat, roleplay, imagens estáticas, leitura em voz alta, retratos animados e chats em grupo; não gera vídeo.",
          "Segundo o desenvolvedor, a configuração escolhe um modelo de chat que cabe na placa de vídeo; os downloads somam cerca de 11 a 28 GB.",
          "Os modelos de chat são modelos comunitários de roleplay que o desenvolvedor chama de sem censura, em sua maioria sob licença Apache 2.0 ou MIT.",
          "Versão 0.4.3; não há datas de lançamento nem registro de alterações publicados.",
          "Os números de velocidade do desenvolvedor não são medições independentes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Synfu",
        "content": [
          "**Baixe o instalador no site do Synfu.** É um instalador de 64 bits para Windows 10 ou 11, com cerca de 213 MB, que instala por usuário sem direitos de administrador; os modelos de chat e de imagens são baixados depois."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[synfu.app](https://synfu.app)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[synfu.app/privacy](https://synfu.app/privacy/)"
          },
          {
            "Item": "Termos",
            "Link": "[synfu.app/terms](https://synfu.app/terms/)"
          },
          {
            "Item": "Windows",
            "Link": "[Synfu-Setup-0.4.3.exe](https://synfu.app/download/) (64 bits, sem assinatura)"
          },
          {
            "Item": "Licença",
            "Link": "[synfu.app/buy](https://synfu.app/buy/)"
          }
        ],
        "note": "O Windows SmartScreen mostra o aviso “Editor desconhecido” porque o instalador ainda não tem assinatura de código, e não há checksum publicado para conferir o download. O site indica US$ 30 no cartão (US$ 25 em USDC) até 10 de janeiro, depois US$ 50 (US$ 40 em USDC), consultado em 23 de dezembro de 2026. Não há teste gratuito."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Resumo rápido",
        "columns": [
          "Atributo",
          "Synfu"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Synfu": "0.4.3"
          },
          {
            "Atributo": "Última atualização",
            "Synfu": "Sem datas de lançamento publicadas"
          },
          {
            "Atributo": "Licença",
            "Synfu": "Proprietária, código fechado"
          },
          {
            "Atributo": "Plataforma",
            "Synfu": "Windows 10 / 11, 64 bits"
          },
          {
            "Atributo": "Modelos",
            "Synfu": "Baixados pelo aplicativo"
          },
          {
            "Atributo": "Chats em grupo",
            "Synfu": "Sim"
          },
          {
            "Atributo": "Imagens",
            "Synfu": "Imagens estáticas"
          },
          {
            "Atributo": "Vídeo",
            "Synfu": "Não"
          },
          {
            "Atributo": "Memória de vídeo",
            "Synfu": "Melhor com 8 GB ou mais"
          },
          {
            "Atributo": "RAM",
            "Synfu": "16 GB recomendados"
          },
          {
            "Atributo": "Preço",
            "Synfu": "Pagamento único"
          },
          {
            "Atributo": "Idade",
            "Synfu": "18 anos ou mais"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-synfu",
        "title": "O que o Synfu faz",
        "content": [
          "**O Synfu foi feito para personagens e companheiros: você conversa ou faz roleplay com personagens de IA, pede que desenhem imagens, ouve as respostas em voz alta e faz chats em grupo.** O desenvolvedor também cita “living portraits” animados. Não há ferramentas de programação nem geração de vídeo.",
          "Segundo o desenvolvedor, a configuração escolhe um modelo de chat que cabe na sua placa de vídeo e o baixa. Uma placa com 8 a 12 GB de memória de vídeo roda modelos de 12 bilhões de parâmetros, e uma com 16 GB ou mais roda modelos de 24 bilhões. Uma placa de 6 GB roda um modelo 12B em parte no processador, a cerca de 7 tokens por segundo, e com 4 GB ou sem placa de vídeo só modelos pequenos são práticos.",
          "Placas NVIDIA GeForce usam o motor CUDA com o driver 528 ou mais novo, e placas AMD e Intel Arc rodam via Vulkan. O site recomenda 16 GB de RAM, e 32 GB para o maior modelo 24B.",
          "Em um e-mail à PromptQuorum, o desenvolvedor dá números de uma RTX 4060 Ti de 8 GB: as primeiras palavras de uma resposta em cerca de 3,5 segundos e uma imagem em pouco mais de 3 minutos. A página de download diz que uma imagem leva de 3 a 4 minutos no total, incluindo o carregamento do modelo de imagens, no PC de 8 GB do próprio desenvolvedor. A PromptQuorum não mediu nada disso."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "O que fica local e o que não fica",
        "content": [
          "**O desenvolvedor afirma que o chat e as imagens rodam no seu PC e que nada deles sai de lá, além dos itens abaixo.** A PromptQuorum não inspecionou o tráfego de rede."
        ],
        "columns": [
          "Função",
          "Onde roda"
        ],
        "rows": [
          {
            "Função": "Chat e imagens",
            "Onde roda": "No seu PC, offline após a configuração"
          },
          {
            "Função": "Download de modelos",
            "Onde roda": "Hugging Face; motor do GitHub"
          },
          {
            "Função": "Busca de atualizações",
            "Onde roda": "Servidor do Synfu; pode ser desligada"
          },
          {
            "Função": "Verificação da licença",
            "Onde roda": "synfu.app, cerca de 1 vez por dia, envia hash"
          },
          {
            "Função": "Compra",
            "Onde roda": "Railbed; pode pedir verificação de identidade"
          }
        ],
        "items": [
          "Os termos dizem que uma chave reembolsada, contestada ou compartilhada publicamente pode ser retirada, e então escrever e desenhar travam na próxima verificação do aplicativo. “Offline” descreve, portanto, o chat e as imagens, não a licença."
        ]
      },
      "contentRules": {
        "id": "content-rules",
        "title": "Regras de conteúdo e disponibilidade",
        "content": [
          "**O Synfu é só para adultos: os termos exigem 18 anos ou mais, e no pagamento é preciso marcar “Tenho 18 anos ou mais”.** O desenvolvedor descreve os modelos de chat como sem censura."
        ],
        "items": [
          "Os termos proíbem conteúdo sexual ou de exploração envolvendo menores de 18 anos, reais ou fictícios, conteúdo adulto ou difamatório sobre pessoas reais e o envio ou a edição de fotos de pessoas reais.",
          "Dizem também que o aplicativo tem proteções sempre ativas para essas regras, que não podem ser desligadas e são descritas como melhor esforço. A página inicial diz que as únicas regras são as legais dos termos; os termos, lidos em 23 de dezembro de 2026, listam os limites acima.",
          "Os termos informam que o Synfu não é oferecido a residentes da Califórnia ou de Nova York."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Synfu e alternativas",
        "content": [
          "Estes aplicativos de roleplay e companheiros também estão no diretório."
        ],
        "columns": [
          "App",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "App": "Synfu",
            "Escolha se": "Você quer um app pago para Windows com modelos de chat e de imagens já preparados",
            "Preço": "Pago"
          },
          {
            "App": "[Rin Chat](/pt/power-local-llm/rin-chat-review)",
            "Escolha se": "Você quer um app gratuito para Windows ou Linux que abre cartões de personagem do SillyTavern",
            "Preço": "Grátis"
          },
          {
            "App": "[Locally Uncensored](/pt/power-local-llm/locally-uncensored-review)",
            "Escolha se": "Você quer chat, código, imagens e vídeo em um só app de código aberto",
            "Preço": "Freemium"
          },
          {
            "App": "[Agnai](/pt/power-local-llm/agnai-review)",
            "Escolha se": "Você quer um app web gratuito de código aberto com lorebooks e chats em grupo",
            "Preço": "Grátis"
          },
          {
            "App": "[RisuAI](/pt/power-local-llm/risuai-review)",
            "Escolha se": "Você quer um cliente gratuito de código aberto para web, desktop e celular",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso pedir reembolso?",
            "a": "Sim, em até 24 horas após a compra e por qualquer motivo, com pagamento em até 10 dias úteis. Reembolsos no cartão passam pelo provedor de pagamento para uma carteira ou corretora, não voltam ao cartão, e as taxas de rede do USDC não são reembolsadas. Após 24 horas as compras são definitivas, e os termos permitem um reembolso por pessoa."
          },
          {
            "q": "O que a licença cobre?",
            "a": "Uma única compra, com todas as versões 1.x, incluindo as 0.x. Segundo o site, o preço pago durante a promoção é o único que você paga."
          },
          {
            "q": "Quais modelos ele baixa?",
            "a": "Modelos de chat comunitários para roleplay do Hugging Face, em sua maioria sob Apache 2.0 ou MIT, alguns sem licença indicada pelo autor e dois modelos de 70B sob a Llama 3.3 Community License. Os modelos de imagens são baseados em SDXL e têm restrições de uso OpenRAIL ou Fair AI Public License incorporadas aos termos. A página de créditos do desenvolvedor lista cada um."
          },
          {
            "q": "Funciona com placas AMD ou Intel?",
            "a": "Segundo o site, sim, via Vulkan, enquanto as placas NVIDIA com o motor CUDA são descritas como as melhores. Sem placa de vídeo, ele roda devagar no processador."
          },
          {
            "q": "É seguro executar um instalador sem assinatura?",
            "a": "O Windows mostra um aviso de editor desconhecido, e não há checksum publicado para verificar o arquivo. O instalador não precisa de direitos de administrador. Baixe-o apenas do site do desenvolvedor e trate-o como qualquer programa sem assinatura."
          },
          {
            "q": "Quem faz o Synfu?",
            "a": "Os termos e a política de privacidade citam a Taleloft LLC, uma empresa da Carolina do Norte sediada em Raleigh. O desenvolvedor assina os e-mails como “Mr. E.” e nenhuma pessoa é nomeada no site."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O argumento do Synfu é a especialização: um instalador para Windows que prepara modelos de chat e de imagens para personagens e companheiros na sua própria placa de vídeo, sem conta.",
          "Em contrapartida, há código fechado, instalador sem assinatura, licença paga sem teste, regras só para adultos com filtro sempre ativo e uma verificação de licença que pode travar o aplicativo. Confira a data da promoção antes de comprar.",
          "As afirmações sobre uso offline, privacidade e velocidade são do desenvolvedor; a PromptQuorum não testou o Synfu."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[synfu.app](https://synfu.app/): recursos, requisitos e preço.",
          "[Download](https://synfu.app/download/): versão, instalador e faixas de hardware.",
          "[Buy](https://synfu.app/buy/): preço e formas de pagamento.",
          "[Privacy](https://synfu.app/privacy/): chamadas de rede e tratamento de dados.",
          "[Terms](https://synfu.app/terms/): empresa, reembolso, regras de conteúdo e bloqueio da licença.",
          "[Credits](https://synfu.app/credits/): modelos, motores e licenças.",
          "E-mail do desenvolvedor à PromptQuorum: números de velocidade em uma RTX 4060 Ti."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Assistentes de chat de IA local comparados](/pt/power-local-llm/local-llm-chat-assistants-compared)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/synfu-review-hero-ar.webp",
    "title": "مراجعة Synfu: دردشة محلية مع الشخصيات على Windows",
    "seoTitle": "مراجعة Synfu: دردشة مع الشخصيات على بطاقتك الرسومية",
    "intro": "Synfu تطبيق Windows مدفوع للدردشة مع الشخصيات ولعب الأدوار وإنشاء الصور، ويعمل على بطاقة الرسوميات الخاصة بك. تعرض هذه المراجعة ما يوثقه المطوّر، وما يمر عبر الشبكة، وتكلفته، وقواعده المخصصة للبالغين، ومقارنته بالبدائل.",
    "metaDescription": "مراجعة Synfu: تطبيق Windows للدردشة مع الشخصيات ولعب الأدوار وإنشاء الصور على بطاقتك الرسومية. السعر وقواعد المحتوى وتدفق البيانات والقيود والبدائل.",
    "twitterDescription": "مراجعة Synfu: دردشة مع الشخصيات وصور على GPU الخاص بك، لنظام Windows فقط وللبالغين فقط. تم التحقق من المصادر دون اختبار فعلي.",
    "audience": "مستخدمو Windows البالغون الذين يريدون الدردشة مع الشخصيات ولعب الأدوار وإنشاء الصور على بطاقتهم الرسومية دون حساب.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة synfu",
    "targetKeywords": [
      "مراجعة synfu",
      "synfu",
      "دردشة محلية مع الشخصيات",
      "لعب أدوار بالذكاء الاصطناعي دون اتصال windows",
      "تطبيق رفيق ذكاء اصطناعي محلي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Synfu تطبيق Windows مدفوع ومغلق المصدر للدردشة مع الشخصيات ولعب الأدوار وإنشاء الصور، وتعمل نماذجه على بطاقة الرسوميات الخاصة بك.** وهو للبالغين فقط، وتستند هذه المراجعة إلى صفحات المطوّر ورسالة بريد إلكتروني منه، لا إلى اختبار فعلي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يحتاج Synfu إلى السحابة أو إلى حساب؟",
        "answer": "ليس للدردشة ولا للصور، بحسب المطوّر: بعد الإعداد يعمل مع إيقاف Wi-Fi ولا يتطلب حسابًا. لكن الإنترنت يُستخدم للشراء وتنزيل النماذج والتحقق من الترخيص، واختياريًا للبحث عن تحديثات.",
        "bullets": [
          "سعر لمرة واحدة: $30 بالبطاقة حتى 10 يناير، ثم $50؛ لا توجد نسخة تجريبية مجانية.",
          "لنظام Windows 10 و11 فقط؛ ويعمل بأفضل شكل مع 8 GB من ذاكرة الفيديو أو أكثر.",
          "مغلق المصدر، ومثبّت غير موقّع، وللبالغين فقط."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Synfu",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل Synfu",
        "anchor": "what-is-synfu"
      },
      {
        "label": "ما يبقى محليًا وما لا يبقى",
        "anchor": "local-or-cloud"
      },
      {
        "label": "قواعد المحتوى والتوفر",
        "anchor": "content-rules"
      },
      {
        "label": "Synfu والبدائل",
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
            "text": "Synfu تطبيق سطح مكتب لنظام Windows للتحدث مع شخصيات الذكاء الاصطناعي ورسم الصور على بطاقة الرسوميات الخاصة بك."
          },
          {
            "type": "plain-terms",
            "text": "بحسب المطوّر، تثبّته مرة واحدة فينزّل نموذج دردشة ونموذج صور يناسبان بطاقة الرسوميات، وبعد ذلك تعمل الدردشة والصور على حاسوبك دون حساب."
          }
        ],
        "items": [
          "يشمل الدردشة ولعب الأدوار والصور الثابتة والقراءة بصوت عالٍ والصور الشخصية المتحركة والدردشات الجماعية؛ ولا يوجد إنشاء فيديو.",
          "بحسب المطوّر، يختار الإعداد نموذج دردشة يناسب بطاقة الرسوميات؛ وحجم التنزيلات نحو 11 إلى 28 GB.",
          "نماذج الدردشة نماذج مجتمعية للعب الأدوار يصفها المطوّر بأنها غير خاضعة للرقابة، ومعظمها بترخيص Apache 2.0 أو MIT.",
          "الإصدار 0.4.3؛ ولا تُنشر تواريخ إصدار ولا سجل تغييرات.",
          "أرقام السرعة التي يذكرها المطوّر ليست قياسات مستقلة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Synfu",
        "content": [
          "**نزّل المثبّت من موقع Synfu.** وهو مثبّت 64 بت لنظام Windows 10 أو 11 بحجم نحو 213 MB، يُثبَّت لكل مستخدم دون صلاحيات المسؤول؛ وتُنزَّل نماذج الدردشة والصور بعد ذلك."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[synfu.app](https://synfu.app)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[synfu.app/privacy](https://synfu.app/privacy/)"
          },
          {
            "العنصر": "الشروط",
            "الرابط": "[synfu.app/terms](https://synfu.app/terms/)"
          },
          {
            "العنصر": "Windows",
            "الرابط": "[Synfu-Setup-0.4.3.exe](https://synfu.app/download/) (64 بت، غير موقّع)"
          },
          {
            "العنصر": "الترخيص",
            "الرابط": "[synfu.app/buy](https://synfu.app/buy/)"
          }
        ],
        "note": "يعرض Windows SmartScreen تحذير «ناشر غير معروف» لأن المثبّت لم يُوقَّع رقميًا بعد، ولا يُنشر مجموع اختباري للتحقق من الملف. يذكر الموقع $30 بالبطاقة ($25 بعملة USDC) حتى 10 يناير، ثم $50 ($40 بعملة USDC)، بحسب الاطلاع في 23 ديسمبر 2026. لا توجد نسخة تجريبية مجانية."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Synfu"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Synfu": "0.4.3"
          },
          {
            "الخاصية": "آخر تحديث",
            "Synfu": "لا تُنشر تواريخ إصدار"
          },
          {
            "الخاصية": "الترخيص",
            "Synfu": "مملوك، مغلق المصدر"
          },
          {
            "الخاصية": "المنصة",
            "Synfu": "Windows 10 / 11، 64 بت"
          },
          {
            "الخاصية": "النماذج",
            "Synfu": "ينزّلها التطبيق"
          },
          {
            "الخاصية": "الدردشات الجماعية",
            "Synfu": "نعم"
          },
          {
            "الخاصية": "الصور",
            "Synfu": "صور ثابتة"
          },
          {
            "الخاصية": "الفيديو",
            "Synfu": "لا"
          },
          {
            "الخاصية": "ذاكرة الفيديو",
            "Synfu": "الأفضل 8 GB أو أكثر"
          },
          {
            "الخاصية": "الذاكرة RAM",
            "Synfu": "يوصى بـ 16 GB"
          },
          {
            "الخاصية": "السعر",
            "Synfu": "دفعة واحدة"
          },
          {
            "الخاصية": "العمر",
            "Synfu": "18 عامًا فأكثر"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-synfu",
        "title": "ماذا يفعل Synfu",
        "content": [
          "**صُمم Synfu للشخصيات والرفقاء: تدردش أو تلعب الأدوار مع شخصيات الذكاء الاصطناعي، وتجعلها ترسم الصور، وتسمع الردود بصوت عالٍ، وتُجري دردشات جماعية.** ويذكر المطوّر أيضًا «living portraits» المتحركة. ولا توجد أدوات برمجة ولا إنشاء فيديو.",
          "بحسب المطوّر، يختار الإعداد نموذج دردشة يناسب بطاقة الرسوميات وينزّله. تشغّل البطاقة ذات 8 إلى 12 GB من ذاكرة الفيديو نماذج بـ 12 مليار معامل، وتشغّل البطاقة ذات 16 GB أو أكثر نماذج بـ 24 مليار معامل. وتشغّل بطاقة 6 GB نموذج 12B جزئيًا على المعالج بنحو 7 رموز في الثانية، ومع 4 GB أو دون بطاقة رسوميات لا تناسب إلا النماذج الصغيرة.",
          "تستخدم بطاقات NVIDIA GeForce محرك CUDA مع برنامج التشغيل 528 أو أحدث، وتعمل بطاقات AMD وIntel Arc عبر Vulkan. ويوصي الموقع بذاكرة RAM بحجم 16 GB، و32 GB لأكبر نموذج 24B.",
          "في رسالة إلى PromptQuorum يذكر المطوّر أرقامًا من RTX 4060 Ti بذاكرة 8 GB: تظهر أولى كلمات الرد بعد نحو 3.5 ثانية وتُنجَز الصورة في أكثر من 3 دقائق بقليل. وتقول صفحة التنزيل إن الصورة تستغرق من 3 إلى 4 دقائق في المجموع، شاملة تحميل نموذج الصور، على حاسوب المطوّر ذي 8 GB. لم تقِس PromptQuorum أيًّا من ذلك."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "ما يبقى محليًا وما لا يبقى",
        "content": [
          "**يقول المطوّر إن الدردشة والصور تعمل على حاسوبك وإن شيئًا منها لا يغادره، باستثناء البنود أدناه.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "columns": [
          "الوظيفة",
          "أين تعمل"
        ],
        "rows": [
          {
            "الوظيفة": "الدردشة والصور",
            "أين تعمل": "على حاسوبك، دون اتصال بعد الإعداد"
          },
          {
            "الوظيفة": "تنزيل النماذج",
            "أين تعمل": "Hugging Face؛ والمحرك من GitHub"
          },
          {
            "الوظيفة": "البحث عن تحديثات",
            "أين تعمل": "خادم Synfu؛ ويمكن إيقافه"
          },
          {
            "الوظيفة": "التحقق من الترخيص",
            "أين تعمل": "synfu.app نحو مرة يوميًا، ويرسل hash للمفتاح"
          },
          {
            "الوظيفة": "الشراء",
            "أين تعمل": "Railbed؛ وقد تُطلب هوية"
          }
        ],
        "items": [
          "تقول الشروط إن المفتاح المُسترَد أو المعترَض عليه أو المنشور علنًا قد يُسحب، وعندها يُقفل الكتابة والرسم عند فحص التطبيق التالي. لذا فإن «دون اتصال» يصف الدردشة والصور، لا الترخيص."
        ]
      },
      "contentRules": {
        "id": "content-rules",
        "title": "قواعد المحتوى والتوفر",
        "content": [
          "**Synfu للبالغين فقط: تشترط الشروط بلوغ 18 عامًا أو أكثر، ويطلب الدفع تحديد خانة «عمري 18 عامًا أو أكثر».** ويصف المطوّر نماذج الدردشة بأنها غير خاضعة للرقابة."
        ],
        "items": [
          "تحظر الشروط المحتوى الجنسي أو الاستغلالي الذي يشمل أي شخص دون 18 عامًا، حقيقيًا كان أو خياليًا، والمحتوى الخاص بالبالغين أو التشهيري عن أشخاص حقيقيين، ورفع صور أشخاص حقيقيين أو تعديلها.",
          "وتذكر أيضًا أن للتطبيق حمايات دائمة التفعيل لهذه القواعد لا يمكن إيقافها، وتوصف بأنها بذل أفضل جهد. وتقول الصفحة الرئيسية إن القواعد الوحيدة هي القانونية الواردة في الشروط؛ أما الشروط، كما قُرئت في 23 ديسمبر 2026، فتسرد القيود المذكورة أعلاه.",
          "تذكر الشروط أن Synfu لا يُعرض على المقيمين في كاليفورنيا أو نيويورك."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Synfu والبدائل",
        "content": [
          "تطبيقات لعب الأدوار والرفقاء التالية موجودة أيضًا في الدليل."
        ],
        "columns": [
          "التطبيق",
          "اختره إذا",
          "السعر"
        ],
        "rows": [
          {
            "التطبيق": "Synfu",
            "اختره إذا": "تريد تطبيق Windows مدفوعًا بنماذج دردشة وصور جاهزة",
            "السعر": "مدفوع"
          },
          {
            "التطبيق": "[Rin Chat](/ar/power-local-llm/rin-chat-review)",
            "اختره إذا": "تريد تطبيقًا مجانيًا لـ Windows أو Linux يفتح بطاقات شخصيات SillyTavern",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[Locally Uncensored](/ar/power-local-llm/locally-uncensored-review)",
            "اختره إذا": "تريد الدردشة والبرمجة والصور والفيديو في تطبيق واحد مفتوح المصدر",
            "السعر": "مجاني جزئيًا"
          },
          {
            "التطبيق": "[Agnai](/ar/power-local-llm/agnai-review)",
            "اختره إذا": "تريد تطبيق ويب مجانيًا مفتوح المصدر مع lorebooks ودردشات جماعية",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[RisuAI](/ar/power-local-llm/risuai-review)",
            "اختره إذا": "تريد عميلًا مجانيًا مفتوح المصدر للويب وسطح المكتب والهاتف",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكنني استرداد المبلغ؟",
            "a": "نعم، خلال 24 ساعة من الشراء ولأي سبب، ويُردّ المبلغ خلال 10 أيام عمل. وتمر المبالغ المستردة بالبطاقة عبر مزوّد الدفع إلى محفظة أو منصة تداول لا إلى البطاقة نفسها، ولا تُسترد رسوم شبكة USDC. وبعد 24 ساعة تصبح المشتريات نهائية، وتسمح الشروط باسترداد واحد لكل شخص."
          },
          {
            "q": "ماذا يشمل الترخيص؟",
            "a": "عملية شراء واحدة تشمل كل إصدارات 1.x، ومنها إصدارات 0.x. ويقول الموقع إن السعر الذي تدفعه خلال العرض هو الوحيد الذي ستدفعه."
          },
          {
            "q": "ما النماذج التي ينزّلها؟",
            "a": "نماذج دردشة مجتمعية للعب الأدوار من Hugging Face، ومعظمها بترخيص Apache 2.0 أو MIT، وبعضها دون ترخيص يذكره مؤلفه، ونموذجان بحجم 70B بترخيص Llama 3.3 Community License. نماذج الصور مبنية على SDXL وتحمل قيود استخدام OpenRAIL أو Fair AI Public License المضمَّنة في الشروط. وتسرد صفحة الشكر والتقدير لدى المطوّر كل نموذج."
          },
          {
            "q": "هل يعمل على رسوميات AMD أو Intel؟",
            "a": "يقول الموقع نعم، عبر Vulkan، بينما توصف بطاقات NVIDIA مع محرك CUDA بأنها الأفضل. ومن دون بطاقة رسوميات يعمل ببطء على المعالج."
          },
          {
            "q": "هل تشغيل مثبّت غير موقّع آمن؟",
            "a": "يعرض Windows تحذير ناشر غير معروف، ولا يُنشر مجموع اختباري للتحقق من الملف. ولا يحتاج المثبّت إلى صلاحيات المسؤول. نزّله من موقع المطوّر فقط وتعامل معه كأي برنامج غير موقّع."
          },
          {
            "q": "من يصنع Synfu؟",
            "a": "تذكر الشروط وسياسة الخصوصية شركة Taleloft LLC، وهي شركة في ولاية نورث كارولاينا مقرها رالي. ويوقّع المطوّر رسائله باسم «Mr. E.» ولا يُذكر أي شخص باسمه على الموقع."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "حجة Synfu هي التخصص: مثبّت واحد لنظام Windows يجهّز نماذج الدردشة والصور للشخصيات والرفقاء على بطاقتك الرسومية، دون حساب.",
          "في المقابل: مصدر مغلق، ومثبّت غير موقّع، وترخيص مدفوع دون نسخة تجريبية، وقواعد للبالغين فقط مع مرشح دائم التفعيل، وفحص ترخيص قد يقفل التطبيق. تحقق من موعد انتهاء العرض قبل الشراء.",
          "العبارات عن العمل دون اتصال والخصوصية والسرعة هي من المطوّر؛ ولم تختبر PromptQuorum تطبيق Synfu."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[synfu.app](https://synfu.app/): الميزات والمتطلبات والسعر.",
          "[Download](https://synfu.app/download/): الإصدار والمثبّت ومستويات العتاد.",
          "[Buy](https://synfu.app/buy/): السعر وطرق الدفع.",
          "[Privacy](https://synfu.app/privacy/): اتصالات الشبكة ومعالجة البيانات.",
          "[Terms](https://synfu.app/terms/): الشركة والاسترداد وقواعد المحتوى وقفل الترخيص.",
          "[Credits](https://synfu.app/credits/): النماذج والمحركات والتراخيص.",
          "رسالة المطوّر إلى PromptQuorum: أرقام السرعة على RTX 4060 Ti."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة مساعدي الدردشة بالذكاء الاصطناعي المحلي](/ar/power-local-llm/local-llm-chat-assistants-compared)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/synfu-review-hero-ko.webp",
    "title": "Synfu 리뷰: Windows에서 쓰는 로컬 캐릭터 채팅",
    "seoTitle": "Synfu 리뷰: 내 그래픽카드로 하는 캐릭터 채팅",
    "intro": "Synfu는 내 그래픽카드에서 실행되는 유료 Windows 앱으로, 캐릭터 채팅, 롤플레이, 이미지 생성을 지원합니다. 개발사가 공개한 내용, 네트워크로 나가는 정보, 가격, 성인 전용 규칙, 대안 앱을 정리했습니다.",
    "metaDescription": "Synfu 리뷰: 내 그래픽카드에서 캐릭터 채팅, 롤플레이, 이미지 생성을 하는 Windows 앱입니다. 가격, 콘텐츠 규칙, 데이터 흐름, 한계, 대안을 정리합니다.",
    "twitterDescription": "Synfu 리뷰: 내 GPU에서 캐릭터 채팅과 이미지 생성. Windows 전용, 성인 전용. 공개 자료 확인, 직접 테스트는 하지 않았습니다.",
    "audience": "계정 없이 내 그래픽카드에서 캐릭터 채팅, 롤플레이, 이미지 생성을 쓰려는 성인 Windows 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "synfu 리뷰",
    "targetKeywords": [
      "synfu 리뷰",
      "synfu",
      "로컬 캐릭터 채팅",
      "ai 롤플레이 오프라인 windows",
      "로컬 ai 컴패니언 앱"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Synfu는 캐릭터 채팅, 롤플레이, 이미지 생성을 위한 유료 비공개 소스 Windows 앱으로, 모델이 내 그래픽카드에서 실행됩니다.** 성인 전용이며, 이 리뷰는 직접 테스트가 아닌 개발사 페이지와 개발사가 보낸 이메일을 바탕으로 합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Synfu에는 클라우드나 계정이 필요한가요?",
        "answer": "개발사에 따르면 채팅과 이미지 생성에는 필요하지 않습니다. 설정 후에는 Wi-Fi를 꺼도 작동하고 계정도 필요 없습니다. 다만 구매, 모델 다운로드, 라이선스 확인, 선택 사항인 업데이트 확인에는 인터넷을 사용합니다.",
        "bullets": [
          "일회성 결제: 카드 결제 시 1월 10일까지 30달러, 이후 50달러. 무료 체험은 없습니다.",
          "Windows 10·11 전용이며 비디오 메모리 8GB 이상에서 가장 좋습니다.",
          "소스 비공개, 서명되지 않은 설치 파일, 성인 전용입니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Synfu 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Synfu의 기능",
        "anchor": "what-is-synfu"
      },
      {
        "label": "로컬에 남는 것과 그렇지 않은 것",
        "anchor": "local-or-cloud"
      },
      {
        "label": "콘텐츠 규칙과 이용 가능 지역",
        "anchor": "content-rules"
      },
      {
        "label": "Synfu와 대안 앱",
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
        "label": "함께 읽기",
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
            "text": "Synfu는 내 그래픽카드에서 AI 캐릭터와 대화하고 이미지를 그리게 하는 Windows 데스크톱 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "개발사에 따르면 한 번 설치하면 그래픽카드에 맞는 채팅 모델과 이미지 모델을 내려받고, 이후 채팅과 이미지 생성은 계정 없이 내 PC에서 실행됩니다."
          }
        ],
        "items": [
          "채팅, 롤플레이, 정지 이미지, 음성 읽기, 움직이는 초상화, 그룹 채팅을 지원하며 동영상 생성은 없습니다.",
          "개발사에 따르면 설정 과정에서 그래픽카드에 맞는 채팅 모델이 선택되며, 내려받는 용량은 합계 약 11~28GB입니다.",
          "채팅 모델은 개발사가 무검열이라고 설명하는 커뮤니티 롤플레이 모델이며, 대부분 Apache 2.0 또는 MIT 라이선스입니다.",
          "버전은 0.4.3이며 릴리스 날짜나 변경 기록은 공개되어 있지 않습니다.",
          "개발사가 제시한 속도 수치는 독립적인 측정이 아닙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Synfu 받기",
        "content": [
          "**설치 파일은 Synfu 공식 사이트에서 내려받습니다.** 약 213MB의 64비트 Windows 10·11용 설치 파일이며 관리자 권한 없이 사용자별로 설치되고, 채팅 모델과 이미지 모델은 그 뒤에 내려받습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[synfu.app](https://synfu.app)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[synfu.app/privacy](https://synfu.app/privacy/)"
          },
          {
            "항목": "이용 약관",
            "링크": "[synfu.app/terms](https://synfu.app/terms/)"
          },
          {
            "항목": "Windows",
            "링크": "[Synfu-Setup-0.4.3.exe](https://synfu.app/download/) (64비트, 서명 없음)"
          },
          {
            "항목": "라이선스",
            "링크": "[synfu.app/buy](https://synfu.app/buy/)"
          }
        ],
        "note": "설치 파일에 아직 코드 서명이 없어 Windows SmartScreen이 \"알 수 없는 게시자\" 경고를 표시하며, 내려받은 파일을 대조할 체크섬도 공개되어 있지 않습니다. 사이트에는 카드 결제 1월 10일까지 30달러(USDC는 25달러), 이후 50달러(USDC는 40달러)로 표시되어 있으며 2026년 12월 23일에 확인했습니다. 무료 체험은 없습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Synfu"
        ],
        "rows": [
          {
            "항목": "버전",
            "Synfu": "0.4.3"
          },
          {
            "항목": "최근 업데이트",
            "Synfu": "릴리스 날짜 미공개"
          },
          {
            "항목": "라이선스",
            "Synfu": "독점, 소스 비공개"
          },
          {
            "항목": "플랫폼",
            "Synfu": "Windows 10 / 11 (64비트)"
          },
          {
            "항목": "모델",
            "Synfu": "앱이 내려받음"
          },
          {
            "항목": "그룹 채팅",
            "Synfu": "지원"
          },
          {
            "항목": "이미지",
            "Synfu": "정지 이미지"
          },
          {
            "항목": "동영상",
            "Synfu": "미지원"
          },
          {
            "항목": "비디오 메모리",
            "Synfu": "8GB 이상 권장"
          },
          {
            "항목": "RAM",
            "Synfu": "16GB 권장"
          },
          {
            "항목": "가격",
            "Synfu": "일회성 결제"
          },
          {
            "항목": "연령",
            "Synfu": "18세 이상"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-synfu",
        "title": "Synfu의 기능",
        "content": [
          "**Synfu는 캐릭터와 컴패니언을 위해 만들어졌습니다. AI 캐릭터와 채팅하거나 롤플레이를 하고, 이미지를 그리게 하고, 답변을 음성으로 듣고, 그룹 채팅을 할 수 있습니다.** 개발사는 움직이는 초상화(\"living portraits\")도 소개합니다. 코딩 도구와 동영상 생성은 없습니다.",
          "개발사에 따르면 설정 과정에서 그래픽카드에 맞는 채팅 모델을 골라 내려받습니다. 비디오 메모리 8~12GB 카드는 120억 파라미터 모델을, 16GB 이상은 240억 파라미터 모델을 실행합니다. 6GB 카드는 12B 모델을 일부 CPU로 돌려 초당 약 7토큰이며, 4GB이거나 그래픽카드가 없으면 작은 모델만 실용적입니다.",
          "NVIDIA GeForce는 드라이버 528 이상에서 CUDA 엔진을 쓰고, AMD와 Intel Arc는 Vulkan으로 실행됩니다. 사이트는 RAM 16GB를 권장하고, 가장 큰 24B 모델에는 32GB를 안내합니다.",
          "개발사는 PromptQuorum에 보낸 이메일에서 8GB RTX 4060 Ti 기준 수치로 답변의 첫 글자까지 약 3.5초, 이미지 한 장에 3분 조금 넘게 걸린다고 밝혔습니다. 다운로드 페이지에는 개발사 자체 8GB PC에서 이미지 모델 로딩을 포함해 이미지 한 장에 총 3~4분이 걸린다고 나와 있습니다. PromptQuorum은 이 수치를 측정하지 않았습니다."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "로컬에 남는 것과 그렇지 않은 것",
        "content": [
          "**개발사는 채팅과 이미지 생성이 내 PC에서 실행되며 아래 항목을 제외하고는 PC 밖으로 나가지 않는다고 설명합니다.** PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다."
        ],
        "columns": [
          "기능",
          "실행 위치"
        ],
        "rows": [
          {
            "기능": "채팅과 이미지",
            "실행 위치": "내 PC, 설정 후 오프라인"
          },
          {
            "기능": "모델 다운로드",
            "실행 위치": "Hugging Face, 엔진은 GitHub"
          },
          {
            "기능": "업데이트 확인",
            "실행 위치": "Synfu 서버(끌 수 있음)"
          },
          {
            "기능": "라이선스 확인",
            "실행 위치": "synfu.app, 하루 1회 안팎, 키 해시 전송"
          },
          {
            "기능": "구매",
            "실행 위치": "Railbed, 신원 확인을 요구할 수 있음"
          }
        ],
        "items": [
          "약관에 따르면 환불, 지급 취소 또는 공개 공유된 키는 철회될 수 있으며, 그러면 앱이 다음에 확인할 때 글쓰기와 그리기가 잠깁니다. 따라서 \"오프라인\"은 채팅과 이미지 생성에 해당하며 라이선스에는 해당하지 않습니다."
        ]
      },
      "contentRules": {
        "id": "content-rules",
        "title": "콘텐츠 규칙과 이용 가능 지역",
        "content": [
          "**Synfu는 성인 전용입니다. 약관은 만 18세 이상을 요구하며, 결제 시 \"만 18세 이상입니다\"에 체크해야 합니다.** 개발사는 채팅 모델을 무검열이라고 설명합니다."
        ],
        "items": [
          "약관은 실존 여부와 관계없이 18세 미만이 관련된 성적 또는 착취적 콘텐츠, 실존 인물에 대한 성인용 또는 명예훼손성 콘텐츠, 실존 인물 사진의 업로드와 편집을 금지합니다.",
          "또한 이 규칙을 위해 끌 수 없는 상시 보호 기능이 있으며 최선의 노력 수준으로 설명한다고 밝힙니다. 홈페이지는 유일한 규칙이 약관의 법적 규칙이라고 말하지만, 2026년 12월 23일에 확인한 약관에는 위의 제한이 나열되어 있습니다.",
          "약관에 따르면 Synfu는 캘리포니아주와 뉴욕주 거주자에게는 제공되지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Synfu와 대안 앱",
        "content": [
          "다음 롤플레이·컴패니언 앱도 디렉터리에 있습니다."
        ],
        "columns": [
          "앱",
          "이런 경우 선택",
          "가격"
        ],
        "rows": [
          {
            "앱": "Synfu",
            "이런 경우 선택": "채팅과 이미지 모델이 준비된 유료 Windows 앱을 원할 때",
            "가격": "유료"
          },
          {
            "앱": "[Rin Chat](/ko/power-local-llm/rin-chat-review)",
            "이런 경우 선택": "SillyTavern 캐릭터 카드를 여는 무료 Windows·Linux 앱을 원할 때",
            "가격": "무료"
          },
          {
            "앱": "[Locally Uncensored](/ko/power-local-llm/locally-uncensored-review)",
            "이런 경우 선택": "채팅, 코드, 이미지, 동영상을 하나의 오픈소스 앱에서 쓰고 싶을 때",
            "가격": "부분 유료"
          },
          {
            "앱": "[Agnai](/ko/power-local-llm/agnai-review)",
            "이런 경우 선택": "로어북과 그룹 채팅이 있는 무료 오픈소스 웹 앱을 원할 때",
            "가격": "무료"
          },
          {
            "앱": "[RisuAI](/ko/power-local-llm/risuai-review)",
            "이런 경우 선택": "웹, 데스크톱, 휴대폰에서 쓸 무료 오픈소스 클라이언트를 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "환불을 받을 수 있나요?",
            "a": "네, 구매 후 24시간 이내에 사유와 관계없이 요청할 수 있으며 영업일 10일 이내에 환불됩니다. 카드 환불은 결제 대행사를 통해 지갑이나 거래소로 나가며 카드로 돌아오지 않고, USDC 네트워크 수수료는 환불되지 않습니다. 24시간이 지나면 구매는 확정되며 약관상 환불은 1인당 1회입니다."
          },
          {
            "q": "라이선스는 무엇을 포함하나요?",
            "a": "한 번의 구매로 0.x 버전을 포함한 모든 1.x 버전을 쓸 수 있습니다. 사이트에 따르면 할인 기간에 낸 가격이 내야 하는 유일한 가격입니다."
          },
          {
            "q": "어떤 모델을 내려받나요?",
            "a": "Hugging Face의 커뮤니티 롤플레이용 채팅 모델이며 대부분 Apache 2.0 또는 MIT입니다. 일부는 작성자가 라이선스를 밝히지 않았고, 70B 모델 두 개는 Llama 3.3 Community License입니다. 이미지 모델은 SDXL 기반이며 약관에 포함된 OpenRAIL 또는 Fair AI Public License 사용 제한이 있습니다. 개발사의 크레딧 페이지에 모델별 목록이 있습니다."
          },
          {
            "q": "AMD나 Intel 그래픽에서도 작동하나요?",
            "a": "사이트에 따르면 Vulkan을 통해 작동하며, CUDA 엔진을 쓰는 NVIDIA 카드가 가장 좋다고 설명합니다. 그래픽카드가 없으면 CPU에서 느리게 실행됩니다."
          },
          {
            "q": "서명되지 않은 설치 파일을 실행해도 안전한가요?",
            "a": "Windows가 알 수 없는 게시자 경고를 표시하고, 파일을 확인할 체크섬도 공개되어 있지 않습니다. 설치에는 관리자 권한이 필요 없습니다. 개발사 사이트에서만 내려받고, 서명되지 않은 다른 프로그램과 같이 신중하게 다루십시오."
          },
          {
            "q": "Synfu는 누가 만드나요?",
            "a": "약관과 개인정보 처리방침에는 노스캐롤라이나주 롤리에 있는 Taleloft LLC가 명시되어 있습니다. 개발사는 이메일에 \"Mr. E.\"로 서명하며, 사이트에는 개인 이름이 나와 있지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Synfu의 강점은 용도를 좁혔다는 점입니다. 계정 없이 캐릭터와 컴패니언용 채팅·이미지 모델을 내 그래픽카드에 맞게 준비해 주는 Windows 설치 파일입니다.",
          "반면 소스 비공개, 서명되지 않은 설치 파일, 체험 없는 유료 라이선스, 상시 필터가 있는 성인 전용 규칙, 앱을 잠글 수 있는 라이선스 확인이 있습니다. 구매 전에 할인 기간을 확인하십시오.",
          "오프라인 동작, 개인정보, 속도에 관한 설명은 개발사의 주장이며, PromptQuorum은 Synfu를 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[synfu.app](https://synfu.app/): 기능, 요구 사항, 가격.",
          "[Download](https://synfu.app/download/): 버전, 설치 파일, 하드웨어 구간.",
          "[Buy](https://synfu.app/buy/): 가격과 결제 방법.",
          "[Privacy](https://synfu.app/privacy/): 네트워크 호출과 데이터 처리.",
          "[Terms](https://synfu.app/terms/): 운영사, 환불, 콘텐츠 규칙, 라이선스 잠금.",
          "[Credits](https://synfu.app/credits/): 모델, 엔진, 라이선스.",
          "개발사가 PromptQuorum에 보낸 이메일: RTX 4060 Ti 속도 수치."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[로컬 AI 채팅 어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
