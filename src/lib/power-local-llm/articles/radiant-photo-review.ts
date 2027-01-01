// Radiant Photo review (version 2.5, successor of Radiant Photo 2) — Radiant Imaging Labs LP
// Slug: radiant-photo-review
// Sources (all read 2026-12-25, no hands-on testing): radiantimaginglabs.com product, pricing, blog (2.5.5), docs (how we use AI,
// activation, system requirements, PRISM, updates, SmartScreen), privacy policy, impressum, EULA. Prices are USD on every language version.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Image & Video Generation",
    "title": "Radiant Photo 2.5 Review: Local AI, Price and Download",
    "seoTitle": "Radiant Photo 2.5 Review: Local AI, Price and Download",
    "intro": "Radiant Photo is an AI-assisted photo editor for Mac and Windows from Radiant Imaging Labs, a United States company. Version 2.5 replaces Radiant Photo 2; the latest release, 2.5.5, is dated 19 December 2026. This review draws on the maker’s product, pricing, documentation and legal pages.",
    "metaDescription": "Radiant Photo 2.5 review: AI photo editing on your own Mac or PC, as app or Lightroom plug-in. $159 one-time or $99 a year, with a 30-day trial.",
    "twitterDescription": "Radiant Photo 2.5 review: AI corrections on your own computer, standalone or as a plug-in, with a 30-day trial.",
    "audience": "Photographers who want automatic corrections on their own computer and need to know what the price includes.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "radiant photo 2 review",
    "targetKeywords": [
      "radiant photo 2 review",
      "radiant photo 2.5",
      "radiant photo price",
      "local ai photo editor",
      "radiant photo lightroom plugin"
    ],
    "current_models_mentioned": [
      "PRISM"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "originalSource": "https://radiantimaginglabs.com/en/products/radiant-photo",
    "nugget": {
      "angle": "Local AI",
      "fact": "Radiant says its AI models run on your computer and analyzing a photo does not upload it; the app also works as a plug-in for Lightroom Classic, Photoshop, Capture One and others.",
      "sourceUrl": "https://radiantimaginglabs.com/en/docs/radiant-photo/how-we-use-ai",
      "readDate": "2027-01-01"
    },
    "leadAnswerBlock": "**Radiant Photo applies AI corrections on your own Mac or PC, and the maker says analyzing a photo does not upload it.** It runs on its own or as a plug-in for editors such as Lightroom Classic, Photoshop and Capture One. The $159 one-time purchase includes six months of updates, and there is a 30-day trial without a card.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Radiant Photo send my photos to the cloud?",
        "answer": "Radiant says the models run on your computer and that analyzing a photo does not upload it.",
        "bullets": [
          "The app goes online to check the licence, look for updates and open the Store.",
          "The PRISM scoring model, about 360 MB, downloads once in the background.",
          "Maps and place search are off by default and use outside services when switched on."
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
        "label": "Before You Install Radiant Photo",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Radiant Photo?",
        "anchor": "what-is-radiant-photo"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Radiant Photo",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local AI Models",
        "anchor": "local-models"
      },
      {
        "label": "Features the Sources Describe",
        "anchor": "key-features"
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
            "text": "Radiant Photo is desktop software that recognizes what a photo shows and applies an adjustable set of corrections."
          },
          {
            "type": "plain-terms",
            "text": "Open a picture, accept or tune the automatic result, and keep the original file unchanged."
          }
        ],
        "items": [
          "Current version: 2.5.5, announced on 19 December 2026 as a free update for 2.5.",
          "Upgraders: a Radiant Photo 2 keycode does not activate version 2.5.",
          "Editing: non-destructive, with changes saved beside the photo.",
          "Generative AI: Radiant states the app has none."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review rests on Radiant Imaging Labs’ own product, pricing, documentation and legal pages."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Radiant Photo",
        "content": "**Read the update, activation and system rules before you pay.**",
        "items": [
          "Price terms: the [$159 licence includes 6 months of updates](https://radiantimaginglabs.com/en/pricing). Afterwards you keep your version or add Radiant Toolkit at $50 a year, free in the first year for new members and renewing automatically.",
          "Activation: the licence works without internet but the app must [reach the activation server from time to time](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate), and warns you to connect within five days when it has not.",
          "Computers: one licence covers two computers, per the [licence agreement](https://radiantimaginglabs.com/en/company/eula).",
          "Windows codecs: HEIC, AVIF and JPEG XL need [Microsoft image extensions](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements), and HEIC also needs a paid HEVC extension.",
          "Known limits of 2.5.5: some raw formats need Adobe’s free DNG Converter, and on macOS 14 HDR photos edited through Apple Photos are saved as SDR."
        ]
      },
      "overview": {
        "id": "what-is-radiant-photo",
        "title": "What Is Radiant Photo?",
        "content": [
          "**Radiant Photo is a closed-source editor that Radiant Imaging Labs sells on its own and as a plug-in for other photo programs.** The maker lists plug-ins for Lightroom Classic, Photoshop, Capture One, Apple Photos, Mylio Photos and others.",
          "It sits next to two sister apps, Radiant Flow for culling and Radiant Raw for raw development."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The trial starts inside the app; purchases go through the maker’s website.**"
        ],
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Mac",
            "Details": "macOS 14 or later, Apple silicon or Intel"
          },
          {
            "Item": "Windows",
            "Details": "Windows 10 22H2 or Windows 11, 64-bit"
          },
          {
            "Item": "One-time",
            "Details": "$159, includes Radiant Flow and 6 months of updates"
          },
          {
            "Item": "Subscription",
            "Details": "$99 a year for Radiant Photo and Radiant Flow"
          },
          {
            "Item": "All Access",
            "Details": "$149 for the first year, then $199: all three apps and Marketplace packs"
          },
          {
            "Item": "Radiant Toolkit",
            "Details": "$50 a year, keeps one-time purchases updated"
          },
          {
            "Item": "Trial",
            "Details": "[30-day free trial, no card](https://radiantimaginglabs.com/en/trial)"
          },
          {
            "Item": "Website",
            "Details": "[radiantimaginglabs.com](https://radiantimaginglabs.com/en/products/radiant-photo)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[Privacy policy](https://radiantimaginglabs.com/en/company/privacy)"
          },
          {
            "Item": "EULA",
            "Details": "[Licence agreement](https://radiantimaginglabs.com/en/company/eula)"
          }
        ],
        "note": "First purchases have a 30-day money-back guarantee; renewals are not refunded. A subscription licence is deactivated when the subscription ends. Holiday bundle offers were listed until 10 January."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Radiant Photo",
        "content": [
          "**The steps follow Radiant’s [installation](https://radiantimaginglabs.com/en/docs/radiant-photo/installing) and [quick start](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start) guides.**"
        ],
        "numberedItems": [
          "Update your operating system and close other photo editors.",
          "Download the installer from your purchase email or the Downloads page in Support, and run it while online.",
          "Start the app and choose the 30-day trial, or enter your keycode.",
          "Click Open Photos or drag pictures into the window.",
          "Adjust the Develop slider (100 is the starting point), add a Look if wanted, then click Save."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**Radiant names processors and system versions, but no RAM, graphics card or disk minimum.**"
        ],
        "items": [
          "**Mac:** Apple silicon or Intel, macOS 14 or later.",
          "**Windows:** 64-bit PC with Windows 10 22H2 or Windows 11; ARM PCs need Windows 11 and run it through emulation.",
          "**Plug-ins:** Lightroom Classic 10 or later, Photoshop 23.3 or later, Photoshop Elements 2022 to 2027; the maker reports testing with Capture One 16.9."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local AI Models",
        "content": [
          "**Radiant’s models are installed with the app and run on your computer.**"
        ],
        "items": [
          "**What they do:** recognize scenes and faces, detect skin type, suggest a noise method and crops, and find the sky on request.",
          "**One extra download:** PRISM Photo Score and Auto Crop fetch a scoring model of about 360 MB once, in the background."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Key Features",
        "items": [
          "**Scene-aware recipe.** The app recognizes faces, skin, skies and subjects, and a Develop slider sets how strongly the correction applies.",
          "**Tone and colour.** Levels, curves, colour wheels, selective colour and a graduated filter.",
          "**Portrait and retouch.** Skin smoothing, blemish removal, eyes, face light, makeup and spot removal by heal or clone from the photo’s own pixels.",
          "**Framing.** Auto crop, perspective correction and auto level.",
          "**Rating and batch.** PRISM Photo Score suggests star ratings; suggested Looks and keywords also need Radiant Flow. Selected photos can be exported together."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**A folder of event shots:** let the Develop correction run, copy settings between photos and batch export.",
          "**A portrait:** use the skin, eyes and blemish tools on top of the automatic result.",
          "**From Lightroom Classic:** send a photo to the Radiant Photo plug-in and return to your catalog."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Using a version 2 keycode.** It does not activate 2.5.",
          "**Installing on an older Mac.** The [installation guide](https://radiantimaginglabs.com/en/docs/radiant-photo/installing) says the installer needs macOS 14 or later.",
          "**Missing HEIC support on Windows.** Install Microsoft’s image extensions; HEIC also needs the paid HEVC extension.",
          "**Plug-in host missing from Mac privacy settings.** The guide says to add Radiant Photo Host from the Helpers folder inside the app."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Radiant says photos and photo data are not sent to its servers.** Update checks send technical details such as IP address and app version, and activation sends the licence email address.",
          "Anonymised usage statistics are collected only with consent, according to the privacy policy. PRISM detects faces to judge eyes, focus and exposure and, per the documentation, does not identify anyone."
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
            "App": "[Luminar Neo](/power-local-llm/luminar-neo-review)",
            "Platforms": "Mac, Windows",
            "Price / licence": "Paid / closed source",
            "Why pick it": "Broader editor, with cloud-based generative features"
          },
          {
            "App": "[Topaz Photo](/power-local-llm/topaz-photo-review)",
            "Platforms": "Mac, Windows",
            "Price / licence": "Subscription / closed source",
            "Why pick it": "Specialised in noise, sharpening and upscaling"
          },
          {
            "App": "[Pixelmator Pro](/power-local-llm/pixelmator-pro-review)",
            "Platforms": "Mac, iPad",
            "Price / licence": "Paid / closed source",
            "Why pick it": "Layer-based editor in Apple’s ecosystem"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Radiant Photo 2 still the current version?",
            "a": "No. Radiant’s documentation now covers 2.5, and a version 2 keycode does not activate it."
          },
          {
            "q": "Does Radiant Photo generate new image content?",
            "a": "The maker says no: spot removal repairs from pixels in your own photo."
          },
          {
            "q": "Why might Windows warn about the installer?",
            "a": "Radiant says SmartScreen can flag new installers that few people have downloaded; the publisher shown should be Radiant Imaging Labs."
          },
          {
            "q": "Is there a Linux version?",
            "a": "The system requirements name only Macs and Windows PCs."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Radiant Photo suits photographers who want fast, adjustable corrections on their own Mac or PC, including inside an editor they already use. It does not suit people who expect lifelong updates from one payment, need Linux, or want generative editing."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Product page](https://radiantimaginglabs.com/en/products/radiant-photo)",
          "[Pricing](https://radiantimaginglabs.com/en/pricing)",
          "[What’s new in 2.5.5](https://radiantimaginglabs.com/en/blog/whats-new-in-radiant-photo-2-5-5)",
          "[How we use AI](https://radiantimaginglabs.com/en/docs/radiant-photo/how-we-use-ai)",
          "[Activation](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate)",
          "[System requirements](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements)",
          "[Privacy policy](https://radiantimaginglabs.com/en/company/privacy)",
          "[Quick start](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start)",
          "[Installing](https://radiantimaginglabs.com/en/docs/radiant-photo/installing)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Luminar Neo](/power-local-llm/luminar-neo-review) — AI photo editor with optional cloud generation.",
          "[Topaz Photo](/power-local-llm/topaz-photo-review) — AI sharpening, noise reduction and upscaling.",
          "[Pixelmator Pro](/power-local-llm/pixelmator-pro-review) — layer-based editor for Mac and iPad.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "Radiant Photo 2.5 Review: Local AI, Price and Download",
      "description": "Radiant Photo 2.5 review: AI photo editing on your own Mac or PC, as app or Lightroom plug-in. $159 one-time or $99 a year, with a 30-day trial.",
      "url": "https://www.promptquorum.com/power-local-llm/radiant-photo-review",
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
          "name": "Radiant Photo",
          "operatingSystem": "macOS 14, Windows 10, Windows 11",
          "softwareVersion": "2.5.5",
          "url": "https://radiantimaginglabs.com/en/products/radiant-photo"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/radiant-photo-review"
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
          "name": "Radiant Photo Review",
          "item": "https://www.promptquorum.com/power-local-llm/radiant-photo-review"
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
    "theme": "Image & Video Generation",
    "title": "Radiant Photo 2.5 Review: Lokale KI, Preis und Download",
    "seoTitle": "Radiant Photo 2.5 Review: Lokale KI, Preis und Download",
    "intro": "Radiant Photo ist ein KI-gestützter Fotoeditor für Mac und Windows von Radiant Imaging Labs, einem US-Unternehmen. Version 2.5 ersetzt Radiant Photo 2; die neueste Ausgabe 2.5.5 stammt vom 19. Dezember 2026. Diese Rezension stützt sich auf die Produkt-, Preis-, Dokumentations- und Rechtsseiten des Herstellers.",
    "metaDescription": "Radiant-Photo-2.5-Review: KI-Fotobearbeitung auf dem eigenen Mac oder PC, als App oder Lightroom-Plug-in. 159 $ einmalig, 30 Tage testen.",
    "twitterDescription": "Radiant Photo 2.5: KI-Korrekturen auf dem eigenen Rechner, einzeln oder als Plug-in, mit 30-Tage-Testversion.",
    "audience": "Fotografen, die automatische Korrekturen auf dem eigenen Rechner wollen und wissen müssen, was der Preis umfasst.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "radiant photo 2 test",
    "targetKeywords": [
      "radiant photo 2 test",
      "radiant photo 2.5",
      "radiant photo preis",
      "lokale ki fotobearbeitung",
      "radiant photo lightroom plugin"
    ],
    "current_models_mentioned": [
      "PRISM"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Radiant Photo korrigiert Fotos per KI auf Ihrem eigenen Mac oder PC, und laut Hersteller lädt die Bildanalyse kein Foto hoch.** Es läuft einzeln oder als Plug-in für Programme wie Lightroom Classic, Photoshop und Capture One. Der Einmalkauf für 159 $ enthält sechs Monate Updates; 30 Tage lässt es sich ohne Kreditkarte ausprobieren.",
    "quickAnswerTop": {
      "de": {
        "question": "Schickt Radiant Photo meine Fotos in die Cloud?",
        "answer": "Laut Radiant laufen die Modelle auf Ihrem Rechner, und das Analysieren lädt ein Foto nicht hoch.",
        "bullets": [
          "Online geht die App, um die Lizenz zu prüfen, Updates zu suchen und den Store zu öffnen.",
          "Das PRISM-Bewertungsmodell, rund 360 MB, wird einmalig im Hintergrund geladen.",
          "Karten und Ortssuche sind standardmäßig aus und nutzen eingeschaltet externe Dienste."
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
        "label": "Bevor Sie Radiant Photo installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Radiant Photo?",
        "anchor": "what-is-radiant-photo"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Radiant Photo einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Lokale KI-Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Funktionen laut den Quellen",
        "anchor": "key-features"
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
            "text": "Radiant Photo ist Desktop-Software, die den Bildinhalt erkennt und anpassbare Korrekturen anwendet."
          },
          {
            "type": "plain-terms",
            "text": "Bild öffnen, Automatik übernehmen oder nachregeln, die Originaldatei bleibt unverändert."
          }
        ],
        "items": [
          "Aktuelle Version: 2.5.5, am 19. Dezember 2026 als kostenloses Update für 2.5 angekündigt.",
          "Umsteiger: Ein Schlüssel von Radiant Photo 2 aktiviert Version 2.5 nicht.",
          "Bearbeitung: zerstörungsfrei, Änderungen liegen neben dem Foto.",
          "Generative KI: Laut Radiant enthält die App keine."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst getestet: Diese Rezension beruht auf den Produkt-, Preis-, Dokumentations- und Rechtsseiten von Radiant Imaging Labs."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Radiant Photo installieren",
        "content": "**Lesen Sie vor dem Kauf die Regeln zu Updates, Aktivierung und System.**",
        "items": [
          "Preisbedingungen: Die [Lizenz für 159 $ enthält 6 Monate Updates](https://radiantimaginglabs.com/en/pricing). Danach behalten Sie Ihre Version oder buchen Radiant Toolkit für 50 $ pro Jahr, für neue Mitglieder im ersten Jahr gratis und automatisch verlängernd.",
          "Aktivierung: Die Lizenz funktioniert ohne Internet, die App muss aber [gelegentlich den Aktivierungsserver erreichen](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate) und fordert sonst auf, sich innerhalb von fünf Tagen zu verbinden.",
          "Rechner: Laut [Lizenzvertrag](https://radiantimaginglabs.com/en/company/eula) gilt eine Lizenz für zwei Computer.",
          "Windows-Codecs: HEIC, AVIF und JPEG XL brauchen [Microsofts Bilderweiterungen](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements), HEIC zusätzlich eine kostenpflichtige HEVC-Erweiterung.",
          "Bekannte Grenzen von 2.5.5: Manche RAW-Formate benötigen Adobes kostenlosen DNG Converter, und unter macOS 14 werden über Apple Fotos bearbeitete HDR-Bilder als SDR gespeichert."
        ]
      },
      "overview": {
        "id": "what-is-radiant-photo",
        "title": "Was ist Radiant Photo?",
        "content": [
          "**Radiant Photo ist ein Editor ohne offenen Quellcode, den Radiant Imaging Labs einzeln und als Plug-in für andere Fotoprogramme verkauft.** Der Hersteller nennt Plug-ins für Lightroom Classic, Photoshop, Capture One, Apple Fotos, Mylio Photos und weitere.",
          "Daneben stehen zwei Schwester-Apps: Radiant Flow zum Aussortieren und Radiant Raw zur RAW-Entwicklung."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Der Test startet in der App; gekauft wird auf der Website des Herstellers.**"
        ],
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Mac",
            "Details": "macOS 14 oder neuer, Apple Silicon oder Intel"
          },
          {
            "Punkt": "Windows",
            "Details": "Windows 10 22H2 oder Windows 11, 64 Bit"
          },
          {
            "Punkt": "Einmalkauf",
            "Details": "159 $, inklusive Radiant Flow und 6 Monate Updates"
          },
          {
            "Punkt": "Abo",
            "Details": "99 $ pro Jahr für Radiant Photo und Radiant Flow"
          },
          {
            "Punkt": "All Access",
            "Details": "149 $ im ersten Jahr, danach 199 $: alle drei Apps und Marketplace-Pakete"
          },
          {
            "Punkt": "Radiant Toolkit",
            "Details": "50 $ pro Jahr, hält Einmalkäufe aktuell"
          },
          {
            "Punkt": "Test",
            "Details": "[30 Tage kostenlos, ohne Karte](https://radiantimaginglabs.com/en/trial)"
          },
          {
            "Punkt": "Website",
            "Details": "[radiantimaginglabs.com](https://radiantimaginglabs.com/en/products/radiant-photo)"
          },
          {
            "Punkt": "Datenschutz",
            "Details": "[Datenschutzerklärung](https://radiantimaginglabs.com/en/company/privacy)"
          },
          {
            "Punkt": "EULA",
            "Details": "[Lizenzvertrag](https://radiantimaginglabs.com/en/company/eula)"
          }
        ],
        "note": "Preise in US-Dollar; die Preise in Deutschland können abweichen. Erstkäufe haben 30 Tage Geld-zurück; Verlängerungen werden nicht erstattet. Eine Abo-Lizenz wird mit Ende des Abos deaktiviert. Feiertags-Bundles waren bis 10. Januar ausgewiesen."
      },
      "setup": {
        "id": "setup",
        "title": "Radiant Photo einrichten",
        "content": [
          "**Die Schritte folgen der [Installationsanleitung](https://radiantimaginglabs.com/en/docs/radiant-photo/installing) und dem [Schnellstart](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start).**"
        ],
        "numberedItems": [
          "Betriebssystem aktualisieren und andere Fotoprogramme schließen.",
          "Installationsdatei aus der Kauf-E-Mail oder von der Downloads-Seite im Support laden und online ausführen.",
          "App starten und die 30-Tage-Testversion wählen oder den Keycode eingeben.",
          "Auf Open Photos klicken oder Bilder ins Fenster ziehen.",
          "Den Develop-Regler einstellen (100 ist der Ausgangswert), bei Bedarf einen Look wählen und auf Save klicken."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Radiant nennt Prozessoren und Systemversionen, aber keine Mindestwerte für RAM, Grafikkarte oder Speicherplatz.**"
        ],
        "items": [
          "**Mac:** Apple Silicon oder Intel, macOS 14 oder neuer.",
          "**Windows:** 64-Bit-PC mit Windows 10 22H2 oder Windows 11; ARM-PCs brauchen Windows 11 und nutzen die Emulation.",
          "**Plug-ins:** Lightroom Classic ab 10, Photoshop ab 23.3, Photoshop Elements 2022 bis 2027; laut Hersteller mit Capture One 16.9 getestet."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale KI-Modelle",
        "content": [
          "**Radiants Modelle werden mit der App installiert und laufen auf Ihrem Rechner.**"
        ],
        "items": [
          "**Aufgaben:** Szenen und Gesichter erkennen, Hauttyp bestimmen, Rauschverfahren und Zuschnitt vorschlagen, auf Wunsch den Himmel finden.",
          "**Ein Zusatz-Download:** PRISM Photo Score und Auto Crop laden einmalig im Hintergrund ein Bewertungsmodell von etwa 360 MB."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Wichtige Funktionen",
        "items": [
          "**Motivbezogenes Rezept.** Die App erkennt Gesichter, Haut, Himmel und Motive; der Regler Develop bestimmt die Stärke der Korrektur.",
          "**Ton und Farbe.** Tonwerte, Kurven, Farbräder, selektive Farbe und Verlaufsfilter.",
          "**Porträt und Retusche.** Hautglättung, Entfernen von Unreinheiten, Augen, Gesichtslicht, Make-up sowie Flecken entfernen durch Reparieren oder Klonen aus dem eigenen Bild.",
          "**Ausschnitt.** Automatischer Zuschnitt, Perspektivkorrektur und automatisches Ausrichten.",
          "**Bewertung und Stapel.** PRISM Photo Score schlägt Sterne vor; vorgeschlagene Looks und Stichwörter benötigen zusätzlich Radiant Flow. Ausgewählte Fotos lassen sich gemeinsam exportieren."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Ein Ordner Eventfotos:** Develop-Korrektur anwenden, Einstellungen übertragen und im Stapel exportieren.",
          "**Ein Porträt:** Haut-, Augen- und Makelwerkzeuge auf das automatische Ergebnis anwenden.",
          "**Aus Lightroom Classic:** Foto an das Radiant-Photo-Plug-in senden und in den Katalog zurückkehren."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Keycode von Version 2 verwenden.** Er aktiviert 2.5 nicht.",
          "**Installation auf älterem Mac.** Laut [Installationsanleitung](https://radiantimaginglabs.com/en/docs/radiant-photo/installing) braucht das Programm macOS 14 oder neuer.",
          "**Fehlende HEIC-Unterstützung unter Windows.** Microsofts Bilderweiterungen installieren; für HEIC ist zusätzlich die kostenpflichtige HEVC-Erweiterung nötig.",
          "**Plug-in-Host fehlt in den Mac-Datenschutzeinstellungen.** Laut Anleitung Radiant Photo Host aus dem Ordner Helpers der App hinzufügen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut Radiant werden Fotos und Fotodaten nicht an seine Server gesendet.** Updateprüfungen übertragen technische Angaben wie IP-Adresse und App-Version, die Aktivierung die Lizenz-E-Mail-Adresse.",
          "Anonymisierte Nutzungsstatistiken werden laut Datenschutzerklärung nur mit Einwilligung erhoben. PRISM erkennt Gesichter, um Augen, Schärfe und Belichtung zu beurteilen, und identifiziert laut Dokumentation niemanden."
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
            "App": "[Luminar Neo](/de/power-local-llm/luminar-neo-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Kostenpflichtig / Closed Source",
            "Dafür spricht": "Breiterer Editor mit cloudbasierten generativen Funktionen"
          },
          {
            "App": "[Topaz Photo](/de/power-local-llm/topaz-photo-review)",
            "Plattformen": "Mac, Windows",
            "Preis / Lizenz": "Abo / Closed Source",
            "Dafür spricht": "Spezialisiert auf Rauschen, Schärfe und Hochskalieren"
          },
          {
            "App": "[Pixelmator Pro](/de/power-local-llm/pixelmator-pro-review)",
            "Plattformen": "Mac, iPad",
            "Preis / Lizenz": "Kostenpflichtig / Closed Source",
            "Dafür spricht": "Ebenenbasierter Editor im Apple-Umfeld"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Radiant Photo 2 noch aktuell?",
            "a": "Nein. Die Dokumentation behandelt inzwischen 2.5, und ein Schlüssel der Version 2 aktiviert sie nicht."
          },
          {
            "q": "Erzeugt Radiant Photo neue Bildinhalte?",
            "a": "Laut Hersteller nicht: Die Fleckentfernung repariert aus Pixeln Ihres eigenen Fotos."
          },
          {
            "q": "Warum warnt Windows eventuell vor dem Installer?",
            "a": "Radiant erklärt, SmartScreen könne neue, selten geladene Installer melden; als Herausgeber sollte Radiant Imaging Labs erscheinen."
          },
          {
            "q": "Gibt es eine Linux-Version?",
            "a": "Die Systemanforderungen nennen nur Macs und Windows-PCs."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Radiant Photo passt zu Fotografen, die schnelle, einstellbare Korrekturen auf dem eigenen Mac oder PC wollen, auch innerhalb eines schon genutzten Editors. Es passt nicht, wenn Sie aus einer Zahlung lebenslange Updates erwarten, Linux brauchen oder generative Bearbeitung wünschen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Produktseite](https://radiantimaginglabs.com/en/products/radiant-photo)",
          "[Preise](https://radiantimaginglabs.com/en/pricing)",
          "[Neues in 2.5.5](https://radiantimaginglabs.com/en/blog/whats-new-in-radiant-photo-2-5-5)",
          "[Umgang mit KI](https://radiantimaginglabs.com/en/docs/radiant-photo/how-we-use-ai)",
          "[Aktivierung](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate)",
          "[Systemanforderungen](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements)",
          "[Datenschutzerklärung](https://radiantimaginglabs.com/en/company/privacy)",
          "[Quick start](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start)",
          "[Installing](https://radiantimaginglabs.com/en/docs/radiant-photo/installing)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Luminar Neo](/de/power-local-llm/luminar-neo-review) — KI-Fotoeditor mit optionaler Cloud-Generierung.",
          "[Topaz Photo](/de/power-local-llm/topaz-photo-review) — KI-Schärfen, Entrauschen und Hochskalieren.",
          "[Pixelmator Pro](/de/power-local-llm/pixelmator-pro-review) — ebenenbasierter Editor für Mac und iPad.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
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
    "theme": "Image & Video Generation",
    "title": "Radiant Photo 2.5 Review: IA local, precio y descarga",
    "seoTitle": "Radiant Photo 2.5 Review: IA local, precio y descarga",
    "intro": "Radiant Photo es un editor de fotos con IA para Mac y Windows de Radiant Imaging Labs, una empresa de Estados Unidos. La versión 2.5 sustituye a Radiant Photo 2; la más reciente, 2.5.5, es del 19 de diciembre de 2026. Esta reseña se basa en las páginas de producto, precios, documentación y legales del fabricante.",
    "metaDescription": "Reseña de Radiant Photo 2.5: edición con IA en tu Mac o PC, como app o complemento de Lightroom. 159 $ en pago único y prueba de 30 días.",
    "twitterDescription": "Radiant Photo 2.5: correcciones con IA en tu equipo, solo o como complemento, con prueba de 30 días.",
    "audience": "Fotógrafos que quieren correcciones automáticas en su propio equipo y necesitan saber qué incluye el precio.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "radiant photo 2 análisis",
    "targetKeywords": [
      "radiant photo 2 análisis",
      "radiant photo 2.5",
      "radiant photo precio",
      "editor de fotos ia local",
      "radiant photo plugin lightroom"
    ],
    "current_models_mentioned": [
      "PRISM"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Radiant Photo aplica correcciones con IA en tu propio Mac o PC, y el fabricante dice que analizar una foto no la sube.** Funciona solo o como complemento de programas como Lightroom Classic, Photoshop y Capture One. El pago único de 159 $ incluye seis meses de actualizaciones y hay una prueba de 30 días sin tarjeta.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Envía Radiant Photo mis fotos a la nube?",
        "answer": "Radiant afirma que los modelos se ejecutan en tu equipo y que analizar una foto no la sube.",
        "bullets": [
          "La app se conecta para comprobar la licencia, buscar actualizaciones y abrir la tienda.",
          "El modelo de puntuación PRISM, de unos 360 MB, se descarga una vez en segundo plano.",
          "Mapas y búsqueda de lugares vienen desactivados y, si se activan, usan servicios externos."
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
        "label": "Antes de instalar Radiant Photo",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Radiant Photo?",
        "anchor": "what-is-radiant-photo"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Radiant Photo",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos de IA locales",
        "anchor": "local-models"
      },
      {
        "label": "Funciones que describen las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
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
            "text": "Radiant Photo es un programa de escritorio que reconoce el contenido de la foto y aplica correcciones ajustables."
          },
          {
            "type": "plain-terms",
            "text": "Abres la imagen, aceptas o retocas el resultado automático y el original no cambia."
          }
        ],
        "items": [
          "Versión actual: 2.5.5, anunciada el 19 de diciembre de 2026 como actualización gratuita de la 2.5.",
          "Si vienes de la 2: la clave de Radiant Photo 2 no activa la versión 2.5.",
          "Edición: no destructiva, con los cambios guardados junto a la foto.",
          "IA generativa: según Radiant, la app no la tiene."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No probado de forma práctica: esta reseña se basa en las páginas de producto, precios, documentación y legales de Radiant Imaging Labs."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Radiant Photo",
        "content": "**Lee las reglas de actualizaciones, activación y sistema antes de pagar.**",
        "items": [
          "Condiciones: la [licencia de 159 $ incluye 6 meses de actualizaciones](https://radiantimaginglabs.com/en/pricing). Después conservas tu versión o añades Radiant Toolkit por 50 $ al año, gratis el primer año para nuevos miembros y con renovación automática.",
          "Activación: la licencia funciona sin internet, pero la app debe [contactar de vez en cuando con el servidor de activación](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate) y, si no, avisa de que te conectes en cinco días.",
          "Equipos: según el [contrato de licencia](https://radiantimaginglabs.com/en/company/eula), una licencia cubre dos ordenadores.",
          "Códecs en Windows: HEIC, AVIF y JPEG XL requieren las [extensiones de imagen de Microsoft](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements), y HEIC además una extensión HEVC de pago.",
          "Límites conocidos de la 2.5.5: algunos formatos RAW necesitan el DNG Converter gratuito de Adobe y en macOS 14 las fotos HDR editadas desde Fotos de Apple se guardan en SDR."
        ]
      },
      "overview": {
        "id": "what-is-radiant-photo",
        "title": "¿Qué es Radiant Photo?",
        "content": [
          "**Radiant Photo es un editor de código cerrado que Radiant Imaging Labs vende por separado y como complemento de otros programas.** El fabricante cita complementos para Lightroom Classic, Photoshop, Capture One, Fotos de Apple, Mylio Photos y otros.",
          "Tiene dos aplicaciones hermanas: Radiant Flow para seleccionar y Radiant Raw para revelar RAW."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": [
          "**La prueba se inicia dentro de la app; la compra se hace en la web del fabricante.**"
        ],
        "columns": [
          "Concepto",
          "Detalles"
        ],
        "rows": [
          {
            "Concepto": "Mac",
            "Detalles": "macOS 14 o posterior, Apple silicon o Intel"
          },
          {
            "Concepto": "Windows",
            "Detalles": "Windows 10 22H2 o Windows 11, 64 bits"
          },
          {
            "Concepto": "Pago único",
            "Detalles": "159 $, incluye Radiant Flow y 6 meses de actualizaciones"
          },
          {
            "Concepto": "Suscripción",
            "Detalles": "99 $ al año por Radiant Photo y Radiant Flow"
          },
          {
            "Concepto": "All Access",
            "Detalles": "149 $ el primer año y luego 199 $: las tres apps y los paquetes del Marketplace"
          },
          {
            "Concepto": "Radiant Toolkit",
            "Detalles": "50 $ al año, mantiene al día las compras únicas"
          },
          {
            "Concepto": "Prueba",
            "Detalles": "[30 días gratis, sin tarjeta](https://radiantimaginglabs.com/en/trial)"
          },
          {
            "Concepto": "Sitio web",
            "Detalles": "[radiantimaginglabs.com](https://radiantimaginglabs.com/en/products/radiant-photo)"
          },
          {
            "Concepto": "Privacidad",
            "Detalles": "[Política de privacidad](https://radiantimaginglabs.com/en/company/privacy)"
          },
          {
            "Concepto": "EULA",
            "Detalles": "[Contrato de licencia](https://radiantimaginglabs.com/en/company/eula)"
          }
        ],
        "note": "Los precios en tu país pueden variar según impuestos locales. La primera compra tiene 30 días de reembolso; las renovaciones no se devuelven. La licencia por suscripción se desactiva al terminar. Había paquetes navideños anunciados hasta el 10 de enero."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Radiant Photo",
        "content": [
          "**Los pasos siguen la [guía de instalación](https://radiantimaginglabs.com/en/docs/radiant-photo/installing) y la [guía rápida](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start).**"
        ],
        "numberedItems": [
          "Actualiza el sistema y cierra otros programas de fotos.",
          "Descarga el instalador desde el correo de compra o la página Downloads de soporte y ejecútalo con conexión.",
          "Abre la app y elige la prueba de 30 días o introduce tu clave.",
          "Pulsa Open Photos o arrastra imágenes a la ventana.",
          "Ajusta el control Develop (se parte de 100), añade un Look si quieres y pulsa Save."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**Radiant indica procesadores y versiones del sistema, pero ningún mínimo de RAM, tarjeta gráfica ni disco.**"
        ],
        "items": [
          "**Mac:** Apple silicon o Intel, macOS 14 o posterior.",
          "**Windows:** PC de 64 bits con Windows 10 22H2 o Windows 11; los PC ARM necesitan Windows 11 y usan emulación.",
          "**Complementos:** Lightroom Classic 10 o posterior, Photoshop 23.3 o posterior, Photoshop Elements 2022 a 2027; el fabricante indica pruebas con Capture One 16.9."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos de IA locales",
        "content": [
          "**Los modelos de Radiant se instalan con la app y se ejecutan en tu equipo.**"
        ],
        "items": [
          "**Qué hacen:** reconocen escenas y caras, detectan el tipo de piel, sugieren el método de ruido y el recorte, y buscan el cielo si lo pides.",
          "**Una descarga extra:** PRISM Photo Score y Auto Crop bajan una vez, en segundo plano, un modelo de puntuación de unos 360 MB."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Funciones principales",
        "items": [
          "**Receta según la escena.** Reconoce caras, piel, cielos y sujetos; el control Develop fija la intensidad de la corrección.",
          "**Tono y color.** Niveles, curvas, ruedas de color, color selectivo y filtro degradado.",
          "**Retrato y retoque.** Suavizado de piel, eliminación de imperfecciones, ojos, luz en la cara, maquillaje y corrector o clonado con píxeles de la propia foto.",
          "**Encuadre.** Recorte automático, corrección de perspectiva y nivelado.",
          "**Puntuación y lotes.** PRISM Photo Score sugiere estrellas; los Looks y palabras clave sugeridos requieren además Radiant Flow. Las fotos seleccionadas se exportan juntas."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Una carpeta de un evento:** aplica la corrección Develop, copia ajustes y exporta por lotes.",
          "**Un retrato:** usa las herramientas de piel, ojos e imperfecciones sobre el resultado automático.",
          "**Desde Lightroom Classic:** envía una foto al complemento Radiant Photo y vuelve al catálogo."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Usar una clave de la versión 2.** No activa la 2.5.",
          "**Instalar en un Mac antiguo.** Según la [guía de instalación](https://radiantimaginglabs.com/en/docs/radiant-photo/installing), se necesita macOS 14 o posterior.",
          "**Sin HEIC en Windows.** Instala las extensiones de imagen de Microsoft; HEIC requiere además la extensión HEVC de pago.",
          "**El host del complemento no aparece en la privacidad del Mac.** Añade Radiant Photo Host desde la carpeta Helpers de la app."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Radiant afirma que ni las fotos ni sus datos se envían a sus servidores.** La búsqueda de actualizaciones envía datos técnicos como la IP y la versión, y la activación el correo de la licencia.",
          "Según la política de privacidad, las estadísticas anónimas de uso solo se recogen con consentimiento. PRISM detecta caras para valorar ojos, enfoque y exposición y, según la documentación, no identifica a nadie."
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
            "App": "[Luminar Neo](/es/power-local-llm/luminar-neo-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "De pago / código cerrado",
            "Cuándo elegirla": "Editor más amplio, con funciones generativas en la nube"
          },
          {
            "App": "[Topaz Photo](/es/power-local-llm/topaz-photo-review)",
            "Plataformas": "Mac, Windows",
            "Precio / licencia": "Suscripción / código cerrado",
            "Cuándo elegirla": "Especializado en ruido, nitidez y ampliación"
          },
          {
            "App": "[Pixelmator Pro](/es/power-local-llm/pixelmator-pro-review)",
            "Plataformas": "Mac, iPad",
            "Precio / licencia": "De pago / código cerrado",
            "Cuándo elegirla": "Editor por capas en el entorno de Apple"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Sigue vigente Radiant Photo 2?",
            "a": "No. La documentación ya trata la 2.5 y la clave de la versión 2 no la activa."
          },
          {
            "q": "¿Genera contenido nuevo en las fotos?",
            "a": "El fabricante dice que no: el corrector repara con píxeles de tu propia foto."
          },
          {
            "q": "¿Por qué puede avisar Windows del instalador?",
            "a": "Radiant explica que SmartScreen puede marcar instaladores nuevos poco descargados; el editor mostrado debe ser Radiant Imaging Labs."
          },
          {
            "q": "¿Hay versión para Linux?",
            "a": "Los requisitos solo nombran Mac y PC con Windows."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Radiant Photo encaja con fotógrafos que quieren correcciones rápidas y ajustables en su Mac o PC, también dentro de un editor que ya usan. No encaja si esperas actualizaciones de por vida con un solo pago, necesitas Linux o quieres edición generativa."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página del producto](https://radiantimaginglabs.com/en/products/radiant-photo)",
          "[Precios](https://radiantimaginglabs.com/en/pricing)",
          "[Novedades de la 2.5.5](https://radiantimaginglabs.com/en/blog/whats-new-in-radiant-photo-2-5-5)",
          "[Cómo usan la IA](https://radiantimaginglabs.com/en/docs/radiant-photo/how-we-use-ai)",
          "[Activación](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate)",
          "[Requisitos del sistema](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements)",
          "[Política de privacidad](https://radiantimaginglabs.com/en/company/privacy)",
          "[Quick start](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start)",
          "[Installing](https://radiantimaginglabs.com/en/docs/radiant-photo/installing)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Luminar Neo](/es/power-local-llm/luminar-neo-review) — editor de fotos con IA y generación opcional en la nube.",
          "[Topaz Photo](/es/power-local-llm/topaz-photo-review) — nitidez, reducción de ruido y ampliación con IA.",
          "[Pixelmator Pro](/es/power-local-llm/pixelmator-pro-review) — editor por capas para Mac y iPad.",
          "[Directorio de software de LLM locales](/es/directory) — el catálogo completo de herramientas de IA local."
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
    "theme": "Image & Video Generation",
    "title": "Radiant Photo 2.5 Review : IA locale, prix, téléchargement",
    "seoTitle": "Radiant Photo 2.5 Review : IA locale, prix, téléchargement",
    "intro": "Radiant Photo est un éditeur photo assisté par IA pour Mac et Windows, édité par Radiant Imaging Labs, une société américaine. La version 2.5 remplace Radiant Photo 2 ; la dernière version, 2.5.5, date du 19 décembre 2026. Cet avis s'appuie sur les pages produit, tarifs, documentation et mentions légales de l'éditeur.",
    "metaDescription": "Avis Radiant Photo 2.5 : retouche par IA sur votre Mac ou PC, en application ou module Lightroom. 159 $ à l'achat, essai de 30 jours.",
    "twitterDescription": "Radiant Photo 2.5 : corrections par IA sur votre ordinateur, seul ou en module, avec essai de 30 jours.",
    "audience": "Photographes qui veulent des corrections automatiques sur leur ordinateur et doivent savoir ce que couvre le prix.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "radiant photo 2 avis",
    "targetKeywords": [
      "radiant photo 2 avis",
      "radiant photo 2.5",
      "radiant photo prix",
      "retouche photo ia locale",
      "radiant photo plugin lightroom"
    ],
    "current_models_mentioned": [
      "PRISM"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Radiant Photo applique des corrections par IA sur votre propre Mac ou PC, et l'éditeur indique que l'analyse d'une photo ne la téléverse pas.** Il fonctionne seul ou comme module pour des logiciels tels que Lightroom Classic, Photoshop et Capture One. L'achat unique à 159 $ comprend six mois de mises à jour, et un essai de 30 jours est proposé sans carte.",
    "quickAnswerTop": {
      "fr": {
        "question": "Radiant Photo envoie-t-il mes photos dans le cloud ?",
        "answer": "Radiant affirme que les modèles tournent sur votre ordinateur et qu’analyser une photo ne la téléverse pas.",
        "bullets": [
          "L’application se connecte pour vérifier la licence, chercher les mises à jour et ouvrir la boutique.",
          "Le modèle de notation PRISM, environ 360 Mo, est téléchargé une fois en arrière-plan.",
          "Cartes et recherche de lieux sont désactivées par défaut et font appel à des services externes une fois activées."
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
        "label": "Avant d’installer Radiant Photo",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Radiant Photo ?",
        "anchor": "what-is-radiant-photo"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Comment installer Radiant Photo",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle requise",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modèles d'IA locaux",
        "anchor": "local-models"
      },
      {
        "label": "Fonctions décrites par les sources",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d'utilisation",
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
            "text": "Radiant Photo est un logiciel de bureau qui reconnaît le contenu d’une photo et applique des corrections réglables."
          },
          {
            "type": "plain-terms",
            "text": "Ouvrez l’image, validez ou ajustez le résultat automatique ; le fichier d’origine reste intact."
          }
        ],
        "items": [
          "Version actuelle : 2.5.5, annoncée le 19 décembre 2026 comme mise à jour gratuite de la 2.5.",
          "Depuis la version 2 : la clé de Radiant Photo 2 n’active pas la 2.5.",
          "Retouche : non destructive, les réglages sont enregistrés à côté de la photo.",
          "IA générative : selon Radiant, l’application n’en contient pas."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non testé en pratique : cet avis repose sur les pages produit, tarifs, documentation et juridiques de Radiant Imaging Labs."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Radiant Photo",
        "content": "**Lisez les règles de mise à jour, d’activation et de système avant de payer.**",
        "items": [
          "Conditions : la [licence à 159 $ comprend 6 mois de mises à jour](https://radiantimaginglabs.com/en/pricing). Ensuite, vous gardez votre version ou ajoutez Radiant Toolkit à 50 $ par an, offert la première année aux nouveaux membres et à renouvellement automatique.",
          "Activation : la licence fonctionne sans internet, mais l’application doit [joindre de temps à autre le serveur d’activation](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate), sinon elle demande de se connecter sous cinq jours.",
          "Ordinateurs : d’après le [contrat de licence](https://radiantimaginglabs.com/en/company/eula), une licence couvre deux ordinateurs.",
          "Codecs sous Windows : HEIC, AVIF et JPEG XL exigent les [extensions d’image Microsoft](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements), et HEIC une extension HEVC payante.",
          "Limites connues de la 2.5.5 : certains formats RAW nécessitent le DNG Converter gratuit d’Adobe, et sous macOS 14 les photos HDR retouchées via Photos d’Apple sont enregistrées en SDR."
        ]
      },
      "overview": {
        "id": "what-is-radiant-photo",
        "title": "Qu’est-ce que Radiant Photo ?",
        "content": [
          "**Radiant Photo est un éditeur au code fermé que Radiant Imaging Labs vend seul et comme module pour d’autres logiciels.** L’éditeur cite des modules pour Lightroom Classic, Photoshop, Capture One, Photos d’Apple, Mylio Photos et d’autres.",
          "Deux applications sœurs l’accompagnent : Radiant Flow pour le tri et Radiant Raw pour le développement RAW."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**L’essai démarre dans l’application ; l’achat se fait sur le site de l’éditeur.**"
        ],
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Mac",
            "Détails": "macOS 14 ou ultérieur, Apple silicon ou Intel"
          },
          {
            "Élément": "Windows",
            "Détails": "Windows 10 22H2 ou Windows 11, 64 bits"
          },
          {
            "Élément": "Achat unique",
            "Détails": "159 $, avec Radiant Flow et 6 mois de mises à jour"
          },
          {
            "Élément": "Abonnement",
            "Détails": "99 $ par an pour Radiant Photo et Radiant Flow"
          },
          {
            "Élément": "All Access",
            "Détails": "149 $ la première année puis 199 $ : les trois applications et les packs Marketplace"
          },
          {
            "Élément": "Radiant Toolkit",
            "Détails": "50 $ par an, maintient à jour les achats uniques"
          },
          {
            "Élément": "Essai",
            "Détails": "[30 jours gratuits, sans carte](https://radiantimaginglabs.com/en/trial)"
          },
          {
            "Élément": "Site web",
            "Détails": "[radiantimaginglabs.com](https://radiantimaginglabs.com/en/products/radiant-photo)"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[Politique de confidentialité](https://radiantimaginglabs.com/en/company/privacy)"
          },
          {
            "Élément": "EULA",
            "Détails": "[Contrat de licence](https://radiantimaginglabs.com/en/company/eula)"
          }
        ],
        "note": "Prix en dollars US ; les prix en France peuvent varier. Le premier achat est remboursable sous 30 jours ; les renouvellements ne le sont pas. Une licence par abonnement est désactivée à son terme. Des offres groupées de fin d’année étaient affichées jusqu’au 10 janvier."
      },
      "setup": {
        "id": "setup",
        "title": "Comment installer Radiant Photo",
        "content": [
          "**Les étapes suivent le [guide d'installation](https://radiantimaginglabs.com/en/docs/radiant-photo/installing) et le [démarrage rapide](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start).**"
        ],
        "numberedItems": [
          "Mettez le système à jour et fermez les autres logiciels photo.",
          "Téléchargez l'installateur depuis l'e-mail d'achat ou la page Downloads du support, puis lancez-le en étant connecté.",
          "Ouvrez l'application et choisissez l'essai de 30 jours, ou saisissez votre code.",
          "Cliquez sur Open Photos ou glissez des images dans la fenêtre.",
          "Réglez le curseur Develop (100 au départ), ajoutez un Look si vous le souhaitez, puis cliquez sur Save."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "content": [
          "**Radiant indique les processeurs et versions du système, sans minimum de RAM, de carte graphique ni de disque.**"
        ],
        "items": [
          "**Mac :** puce Apple ou Intel, macOS 14 ou ultérieur.",
          "**Windows :** PC 64 bits sous Windows 10 22H2 ou Windows 11 ; les PC ARM exigent Windows 11 et passent par l'émulation.",
          "**Modules :** Lightroom Classic 10 ou ultérieur, Photoshop 23.3 ou ultérieur, Photoshop Elements 2022 à 2027 ; l'éditeur indique des essais avec Capture One 16.9."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles d'IA locaux",
        "content": [
          "**Les modèles de Radiant sont installés avec l'application et tournent sur votre ordinateur.**"
        ],
        "items": [
          "**Rôle :** reconnaître scènes et visages, détecter le type de peau, proposer un traitement du bruit et un recadrage, trouver le ciel à la demande.",
          "**Un téléchargement en plus :** PRISM Photo Score et Auto Crop récupèrent une fois, en arrière-plan, un modèle de notation d'environ 360 Mo."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions principales",
        "items": [
          "**Recette selon la scène.** Visages, peau, ciels et sujets sont reconnus ; le curseur Develop dose la correction.",
          "**Tons et couleurs.** Niveaux, courbes, roues chromatiques, couleur sélective et filtre gradué.",
          "**Portrait et retouche.** Lissage de peau, retrait des imperfections, yeux, lumière du visage, maquillage et correction par réparation ou clonage à partir des pixels de la photo.",
          "**Cadrage.** Recadrage automatique, correction de perspective et mise à niveau.",
          "**Notation et lots.** PRISM Photo Score propose des étoiles ; les Looks et mots-clés suggérés exigent aussi Radiant Flow. Les photos sélectionnées s’exportent ensemble."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d'utilisation",
        "items": [
          "**Un dossier d'événement :** appliquez la correction Develop, copiez les réglages et exportez par lot.",
          "**Un portrait :** utilisez les outils peau, yeux et imperfections sur le résultat automatique.",
          "**Depuis Lightroom Classic :** envoyez une photo au module Radiant Photo puis revenez au catalogue."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Utiliser un code de la version 2.** Il n'active pas la 2.5.",
          "**Installer sur un Mac ancien.** Selon le [guide d'installation](https://radiantimaginglabs.com/en/docs/radiant-photo/installing), macOS 14 ou ultérieur est nécessaire.",
          "**HEIC illisible sous Windows.** Installez les extensions d'image Microsoft ; le HEIC exige aussi l'extension HEVC payante.",
          "**Hôte du module absent des réglages de confidentialité du Mac.** Ajoutez Radiant Photo Host depuis le dossier Helpers de l'application."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Radiant indique que les photos et leurs données ne sont pas envoyées à ses serveurs.** La recherche de mises à jour transmet des données techniques comme l’adresse IP et la version, et l’activation l’adresse e-mail de la licence.",
          "Selon la politique de confidentialité, les statistiques d’usage anonymisées ne sont collectées qu’avec consentement. PRISM détecte les visages pour juger les yeux, la netteté et l’exposition et, d’après la documentation, n’identifie personne."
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
            "Application": "[Luminar Neo](/fr/power-local-llm/luminar-neo-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Payant / code fermé",
            "Pourquoi la choisir": "Éditeur plus large, avec fonctions génératives dans le cloud"
          },
          {
            "Application": "[Topaz Photo](/fr/power-local-llm/topaz-photo-review)",
            "Plateformes": "Mac, Windows",
            "Prix / licence": "Abonnement / code fermé",
            "Pourquoi la choisir": "Spécialisé dans le bruit, la netteté et l’agrandissement"
          },
          {
            "Application": "[Pixelmator Pro](/fr/power-local-llm/pixelmator-pro-review)",
            "Plateformes": "Mac, iPad",
            "Prix / licence": "Payant / code fermé",
            "Pourquoi la choisir": "Éditeur à calques dans l’univers Apple"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Radiant Photo 2 est-il toujours d’actualité ?",
            "a": "Non. La documentation porte désormais sur la 2.5, et une clé de la version 2 ne l’active pas."
          },
          {
            "q": "Le logiciel crée-t-il du contenu dans les images ?",
            "a": "L’éditeur dit que non : la correction répare à partir des pixels de votre propre photo."
          },
          {
            "q": "Pourquoi Windows peut-il signaler l’installateur ?",
            "a": "Radiant explique que SmartScreen peut signaler des installateurs récents peu téléchargés ; l’éditeur affiché doit être Radiant Imaging Labs."
          },
          {
            "q": "Existe-t-il une version Linux ?",
            "a": "La configuration requise ne cite que les Mac et les PC Windows."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Radiant Photo convient aux photographes qui veulent des corrections rapides et réglables sur leur Mac ou PC, y compris dans un éditeur déjà utilisé. Il ne convient pas à qui attend des mises à jour à vie pour un seul paiement, a besoin de Linux ou veut de la retouche générative."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit](https://radiantimaginglabs.com/en/products/radiant-photo)",
          "[Tarifs](https://radiantimaginglabs.com/en/pricing)",
          "[Nouveautés de la 2.5.5](https://radiantimaginglabs.com/en/blog/whats-new-in-radiant-photo-2-5-5)",
          "[Usage de l’IA](https://radiantimaginglabs.com/en/docs/radiant-photo/how-we-use-ai)",
          "[Activation](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate)",
          "[Configuration requise](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements)",
          "[Politique de confidentialité](https://radiantimaginglabs.com/en/company/privacy)",
          "[Quick start](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start)",
          "[Installing](https://radiantimaginglabs.com/en/docs/radiant-photo/installing)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Luminar Neo](/fr/power-local-llm/luminar-neo-review) — retouche photo IA avec génération cloud facultative.",
          "[Topaz Photo](/fr/power-local-llm/topaz-photo-review) — netteté, débruitage et agrandissement par IA.",
          "[Pixelmator Pro](/fr/power-local-llm/pixelmator-pro-review) — éditeur à calques pour Mac et iPad.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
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
    "theme": "Image & Video Generation",
    "title": "Radiant Photo 2.5 レビュー：ローカルAIと価格",
    "seoTitle": "Radiant Photo 2.5 レビュー：ローカルAIと価格",
    "intro": "Radiant Photoは、米国企業Radiant Imaging LabsによるMac・Windows向けのAI写真編集ソフトです。バージョン2.5はRadiant Photo 2の後継で、最新の2.5.5は2026年12月19日付です。本レビューは同社の製品、価格、ドキュメント、法務の各ページに基づきます。",
    "metaDescription": "Radiant Photo 2.5のレビュー。自分のMacやPCで動くAI写真編集。単体でもLightroomプラグインでも使え、159ドルの買い切りと30日体験版があります。",
    "twitterDescription": "Radiant Photo 2.5：自分のPCで動くAI補正。単体でもプラグインでも使え、30日間試せます。",
    "audience": "自分のパソコン上で自動補正をしたく、価格に何が含まれるかを知りたい写真愛好家。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "radiant photo 2 評価",
    "targetKeywords": [
      "radiant photo 2 評価",
      "radiant photo 2.5",
      "radiant photo 価格",
      "ローカルAI 写真編集",
      "radiant photo lightroom プラグイン"
    ],
    "current_models_mentioned": [
      "PRISM"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Radiant PhotoはAI補正を自分のMacやPCで実行し、メーカーによれば写真を解析してもアップロードされません。** 単体でも、Lightroom Classic、Photoshop、Capture Oneなどのプラグインとしても動きます。159ドルの買い切りには6か月分の更新が含まれ、カード不要の30日体験版があります。",
    "quickAnswerTop": {
      "ja": {
        "question": "写真はクラウドに送られますか？",
        "answer": "Radiantは、モデルはパソコン上で動き、解析しても写真はアップロードされないと説明しています。",
        "bullets": [
          "ライセンス確認、更新の確認、ストアの表示には通信します。",
          "約360MBのPRISM評価モデルは一度だけ裏でダウンロードされます。",
          "地図と場所検索は標準でオフで、有効にすると外部サービスを使います。"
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
        "label": "Radiant Photoをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Radiant Photoとは",
        "anchor": "what-is-radiant-photo"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Radiant Photoの導入方法",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルAIモデル",
        "anchor": "local-models"
      },
      {
        "label": "情報源が説明している機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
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
            "text": "Radiant Photoは、写真の内容を認識して調整可能な補正をかけるデスクトップソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "画像を開き、自動の結果を採用するか調整すれば、元のファイルはそのまま残ります。"
          }
        ],
        "items": [
          "最新版：2.5.5（2.5向けの無料アップデートとして2026年12月19日に発表）。",
          "乗り換え：Radiant Photo 2のキーでは2.5を認証できません。",
          "編集：非破壊で、調整内容は写真の横に保存されます。",
          "生成AI：Radiantは搭載していないと明記しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機テストはしていません。本レビューはRadiant Imaging Labsの製品、価格、ドキュメント、法務ページに基づきます。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Radiant Photoをインストールする前に",
        "content": "**購入前に、更新・認証・動作環境の条件を確認してください。**",
        "items": [
          "価格条件：[159ドルのライセンスに含まれる更新は6か月分](https://radiantimaginglabs.com/en/pricing)です。以後は手元の版を使い続けるか、年50ドルのRadiant Toolkitを追加します（新規会員は初年度無料、自動更新）。",
          "認証：ライセンスはオフラインでも使えますが、[認証サーバーへの定期的な接続](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate)が必要で、途絶えると5日以内の接続を促す警告が出ます。",
          "台数：[使用許諾契約](https://radiantimaginglabs.com/en/company/eula)では、1ライセンスで2台までです。",
          "Windowsのコーデック：HEIC、AVIF、JPEG XLには[Microsoftの画像拡張](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements)が必要で、HEICには有料のHEVC拡張も要ります。",
          "2.5.5の既知の制限：一部のRAW形式にはAdobeの無料DNG Converterが必要で、macOS 14ではApple写真経由で編集したHDR写真がSDRで保存されます。"
        ]
      },
      "overview": {
        "id": "what-is-radiant-photo",
        "title": "Radiant Photoとは",
        "content": [
          "**Radiant Photoはソース非公開の編集ソフトで、Radiant Imaging Labsは単体版と他の写真ソフト向けプラグインを販売しています。** 対応先としてLightroom Classic、Photoshop、Capture One、Apple写真、Mylio Photosなどが挙げられています。",
          "姉妹アプリに、写真選別のRadiant FlowとRAW現像のRadiant Rawがあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**試用はアプリ内で始め、購入はメーカーのサイトで行います。**"
        ],
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Mac",
            "内容": "macOS 14以降、AppleシリコンまたはIntel"
          },
          {
            "項目": "Windows",
            "内容": "Windows 10 22H2またはWindows 11（64ビット）"
          },
          {
            "項目": "買い切り",
            "内容": "159ドル、Radiant Flowと6か月の更新を含む"
          },
          {
            "項目": "定期購入",
            "内容": "年99ドル（Radiant PhotoとRadiant Flow）"
          },
          {
            "項目": "All Access",
            "内容": "初年度149ドル、以後199ドル：3アプリとMarketplaceのパック"
          },
          {
            "項目": "Radiant Toolkit",
            "内容": "年50ドル、買い切り版を最新に保つ"
          },
          {
            "項目": "試用",
            "内容": "[30日間無料、カード不要](https://radiantimaginglabs.com/en/trial)"
          },
          {
            "項目": "公式サイト",
            "内容": "[radiantimaginglabs.com](https://radiantimaginglabs.com/en/products/radiant-photo)"
          },
          {
            "項目": "プライバシー",
            "内容": "[プライバシーポリシー](https://radiantimaginglabs.com/en/company/privacy)"
          },
          {
            "項目": "EULA",
            "内容": "[使用許諾契約](https://radiantimaginglabs.com/en/company/eula)"
          }
        ],
        "note": "価格は米ドル表記です。日本での価格は地域や販売店によって異なります。初回購入には30日間の返金保証があり、更新料は返金されません。定期購入のライセンスは契約終了で無効になります。ホリデー向けのセット販売は1月10日までと掲載されていました。"
      },
      "setup": {
        "id": "setup",
        "title": "Radiant Photoの導入方法",
        "content": [
          "**手順は[インストールガイド](https://radiantimaginglabs.com/en/docs/radiant-photo/installing)と[クイックスタート](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start)に沿っています。**"
        ],
        "numberedItems": [
          "OSを更新し、他の写真ソフトを終了する。",
          "購入メールかサポートのDownloadsページからインストーラーを入手し、オンラインのまま実行する。",
          "アプリを起動し、30日体験版を選ぶかキーコードを入力する。",
          "Open Photosを押すか、写真をウインドウにドラッグする。",
          "Developスライダーを調整し（開始値は100）、必要ならLookを加えてSaveを押す。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**プロセッサーとOSの条件は示されていますが、メモリ・グラフィックス・容量の最低値はありません。**"
        ],
        "items": [
          "**Mac:** AppleシリコンまたはIntel、macOS 14以降。",
          "**Windows:** 64ビットPCでWindows 10 22H2かWindows 11。ARM機はWindows 11が必要で、エミュレーションで動きます。",
          "**プラグイン:** Lightroom Classic 10以降、Photoshop 23.3以降、Photoshop Elements 2022〜2027。Capture One 16.9で検証したとメーカーは記しています。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルAIモデル",
        "content": [
          "**Radiantのモデルはアプリと一緒にインストールされ、自分のPCで動きます。**"
        ],
        "items": [
          "**役割:** シーンと顔の認識、肌タイプの判定、ノイズ処理やトリミングの提案、必要に応じた空の検出。",
          "**追加ダウンロード:** PRISM Photo ScoreとAuto Cropは約360MBの評価モデルを一度だけ裏で取得します。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "items": [
          "**シーン別の自動補正。** 顔、肌、空、被写体を認識し、Developスライダーで効き具合を決めます。",
          "**階調と色。** レベル、カーブ、カラーホイール、特定色の調整、段階フィルター。",
          "**ポートレートとレタッチ。** 肌の平滑化、吹き出物の除去、目、顔の明かり、メイク、写真自身の画素を使う修復とコピー。",
          "**構図。** 自動切り抜き、遠近補正、自動水平。",
          "**評価と一括処理。** PRISM Photo Scoreが星の数を提案します。おすすめのLooksやキーワードにはRadiant Flowも必要です。選んだ写真はまとめて書き出せます。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**イベント写真のフォルダー:** Develop補正をかけ、設定をコピーして一括書き出し。",
          "**ポートレート:** 自動結果の上に肌・目・シミ除去のツールを使う。",
          "**Lightroom Classicから:** 写真をRadiant Photoプラグインに送り、カタログに戻る。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**バージョン2のキーコードを使う。** 2.5は有効化できません。",
          "**古いMacに入れる。** [インストールガイド](https://radiantimaginglabs.com/en/docs/radiant-photo/installing)によればmacOS 14以降が必要です。",
          "**WindowsでHEICが開けない。** Microsoftの画像拡張を入れます。HEICには有料のHEVC拡張も必要です。",
          "**Macのプライバシー設定にホストが出ない。** アプリ内のHelpersフォルダーからRadiant Photo Hostを追加します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**Radiantは、写真とその情報を同社サーバーに送らないと説明しています。** 更新確認ではIPアドレスやアプリのバージョンなどの技術情報が、認証ではライセンスのメールアドレスが送られます。",
          "プライバシーポリシーによると、匿名化した利用統計は同意がある場合のみ収集されます。PRISMは目、ピント、露出の判定のために顔を検出し、ドキュメントでは人物の特定はしないとされています。"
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
            "アプリ": "[Luminar Neo](/ja/power-local-llm/luminar-neo-review)",
            "対応OS": "Mac, Windows",
            "価格・ライセンス": "有料 / 非公開",
            "選ぶ理由": "クラウド生成機能もある幅広い編集ソフト"
          },
          {
            "アプリ": "[Topaz Photo](/ja/power-local-llm/topaz-photo-review)",
            "対応OS": "Mac, Windows",
            "価格・ライセンス": "定期購入 / 非公開",
            "選ぶ理由": "ノイズ除去・シャープ・拡大に特化"
          },
          {
            "アプリ": "[Pixelmator Pro](/ja/power-local-llm/pixelmator-pro-review)",
            "対応OS": "Mac, iPad",
            "価格・ライセンス": "有料 / 非公開",
            "選ぶ理由": "Apple環境のレイヤー型エディター"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Radiant Photo 2は現行版ですか？",
            "a": "いいえ。ドキュメントは2.5を対象としており、バージョン2のキーでは認証できません。"
          },
          {
            "q": "写真に新しい内容を生成しますか？",
            "a": "メーカーは否定しており、除去はご自身の写真の画素から修復すると説明しています。"
          },
          {
            "q": "Windowsがインストーラーに警告するのはなぜ？",
            "a": "Radiantによると、ダウンロード数の少ない新しいインストーラーはSmartScreenが警告することがあり、発行元はRadiant Imaging Labsと表示されるはずです。"
          },
          {
            "q": "Linux版はありますか？",
            "a": "動作環境に記載があるのはMacとWindows PCだけです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": "Radiant Photoは、調整できる自動補正を自分のMacやPCで、使い慣れた編集ソフト内でも使いたい写真家に向いています。一度の支払いで永久に更新を受けたい人、Linuxが必要な人、生成系の編集を求める人には向きません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[製品ページ](https://radiantimaginglabs.com/en/products/radiant-photo)",
          "[価格](https://radiantimaginglabs.com/en/pricing)",
          "[2.5.5の新機能](https://radiantimaginglabs.com/en/blog/whats-new-in-radiant-photo-2-5-5)",
          "[AIの使い方](https://radiantimaginglabs.com/en/docs/radiant-photo/how-we-use-ai)",
          "[認証](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate)",
          "[動作環境](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements)",
          "[プライバシーポリシー](https://radiantimaginglabs.com/en/company/privacy)",
          "[Quick start](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start)",
          "[Installing](https://radiantimaginglabs.com/en/docs/radiant-photo/installing)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Luminar Neo](/ja/power-local-llm/luminar-neo-review) — クラウド生成も選べるAI写真編集ソフト。",
          "[Topaz Photo](/ja/power-local-llm/topaz-photo-review) — AIによるシャープ化、ノイズ除去、拡大。",
          "[Pixelmator Pro](/ja/power-local-llm/pixelmator-pro-review) — MacとiPad向けのレイヤー型エディター。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ。"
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
    "theme": "Image & Video Generation",
    "title": "Radiant Photo 2.5 Review: IA local, preço e download",
    "seoTitle": "Radiant Photo 2.5 Review: IA local, preço e download",
    "intro": "O Radiant Photo é um editor de fotos com IA para Mac e Windows da Radiant Imaging Labs, empresa dos Estados Unidos. A versão 2.5 substitui o Radiant Photo 2; a mais recente, 2.5.5, é de 19 de dezembro de 2026. Esta análise se baseia nas páginas de produto, preços, documentação e textos legais do fabricante.",
    "metaDescription": "Análise do Radiant Photo 2.5: edição com IA no seu Mac ou PC, como app ou plug-in do Lightroom. US$ 159 em pagamento único e teste de 30 dias.",
    "twitterDescription": "Radiant Photo 2.5: correções com IA no seu computador, sozinho ou como plug-in, com teste de 30 dias.",
    "audience": "Fotógrafos que querem correções automáticas no próprio computador e precisam saber o que o preço inclui.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "radiant photo 2 análise",
    "targetKeywords": [
      "radiant photo 2 análise",
      "radiant photo 2.5",
      "radiant photo preço",
      "editor de fotos ia local",
      "radiant photo plugin lightroom"
    ],
    "current_models_mentioned": [
      "PRISM"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**O Radiant Photo aplica correções com IA no seu próprio Mac ou PC, e o fabricante diz que analisar uma foto não a envia.** Funciona sozinho ou como plug-in de programas como Lightroom Classic, Photoshop e Capture One. A compra única de US$ 159 inclui seis meses de atualizações, e há teste de 30 dias sem cartão.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Radiant Photo envia minhas fotos para a nuvem?",
        "answer": "A Radiant afirma que os modelos rodam no seu computador e que analisar uma foto não a envia.",
        "bullets": [
          "O app se conecta para verificar a licença, procurar atualizações e abrir a loja.",
          "O modelo de avaliação PRISM, de cerca de 360 MB, é baixado uma vez em segundo plano.",
          "Mapas e busca de lugares vêm desligados e, ativados, usam serviços externos."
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
        "label": "Antes de instalar o Radiant Photo",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Radiant Photo?",
        "anchor": "what-is-radiant-photo"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Radiant Photo",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Modelos de IA locais",
        "anchor": "local-models"
      },
      {
        "label": "Recursos descritos pelas fontes",
        "anchor": "key-features"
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
            "text": "O Radiant Photo é um programa de desktop que reconhece o conteúdo da foto e aplica correções ajustáveis."
          },
          {
            "type": "plain-terms",
            "text": "Abra a imagem, aceite ou ajuste o resultado automático; o arquivo original não muda."
          }
        ],
        "items": [
          "Versão atual: 2.5.5, anunciada em 19 de dezembro de 2026 como atualização gratuita da 2.5.",
          "Vindo da versão 2: a chave do Radiant Photo 2 não ativa a 2.5.",
          "Edição: não destrutiva, com os ajustes salvos ao lado da foto.",
          "IA generativa: segundo a Radiant, o app não tem."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sem teste prático: esta análise se baseia nas páginas de produto, preços, documentação e textos legais da Radiant Imaging Labs."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Radiant Photo",
        "content": "**Leia as regras de atualização, ativação e sistema antes de pagar.**",
        "items": [
          "Condições: a [licença de US$ 159 inclui 6 meses de atualizações](https://radiantimaginglabs.com/en/pricing). Depois você mantém sua versão ou adiciona o Radiant Toolkit por US$ 50 ao ano, grátis no primeiro ano para novos membros e com renovação automática.",
          "Ativação: a licença funciona sem internet, mas o app precisa [contatar o servidor de ativação de tempos em tempos](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate) e, caso contrário, pede conexão em até cinco dias.",
          "Computadores: pelo [contrato de licença](https://radiantimaginglabs.com/en/company/eula), uma licença vale para duas máquinas.",
          "Codecs no Windows: HEIC, AVIF e JPEG XL exigem as [extensões de imagem da Microsoft](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements), e HEIC também uma extensão HEVC paga.",
          "Limites conhecidos da 2.5.5: alguns formatos RAW precisam do DNG Converter gratuito da Adobe, e no macOS 14 fotos HDR editadas pelo Fotos da Apple são salvas em SDR."
        ]
      },
      "overview": {
        "id": "what-is-radiant-photo",
        "title": "O que é o Radiant Photo?",
        "content": [
          "**O Radiant Photo é um editor de código fechado que a Radiant Imaging Labs vende sozinho e como plug-in para outros programas.** O fabricante cita plug-ins para Lightroom Classic, Photoshop, Capture One, Fotos da Apple, Mylio Photos e outros.",
          "Há dois aplicativos irmãos: Radiant Flow para seleção e Radiant Raw para revelação de RAW."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O teste começa dentro do app; a compra é feita no site do fabricante.**"
        ],
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Mac",
            "Detalhes": "macOS 14 ou posterior, Apple silicon ou Intel"
          },
          {
            "Item": "Windows",
            "Detalhes": "Windows 10 22H2 ou Windows 11, 64 bits"
          },
          {
            "Item": "Compra única",
            "Detalhes": "US$ 159, inclui Radiant Flow e 6 meses de atualizações"
          },
          {
            "Item": "Assinatura",
            "Detalhes": "US$ 99 ao ano por Radiant Photo e Radiant Flow"
          },
          {
            "Item": "All Access",
            "Detalhes": "US$ 149 no primeiro ano, depois US$ 199: os três apps e pacotes do Marketplace"
          },
          {
            "Item": "Radiant Toolkit",
            "Detalhes": "US$ 50 ao ano, mantém as compras únicas atualizadas"
          },
          {
            "Item": "Teste",
            "Detalhes": "[30 dias grátis, sem cartão](https://radiantimaginglabs.com/en/trial)"
          },
          {
            "Item": "Site",
            "Detalhes": "[radiantimaginglabs.com](https://radiantimaginglabs.com/en/products/radiant-photo)"
          },
          {
            "Item": "Privacidade",
            "Detalhes": "[Política de privacidade](https://radiantimaginglabs.com/en/company/privacy)"
          },
          {
            "Item": "EULA",
            "Detalhes": "[Contrato de licença](https://radiantimaginglabs.com/en/company/eula)"
          }
        ],
        "note": "Os preços no Brasil podem variar bastante devido a impostos de importação. A primeira compra tem reembolso em 30 dias; renovações não são devolvidas. A licença por assinatura é desativada quando termina. Pacotes de fim de ano apareciam até 10 de janeiro."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Radiant Photo",
        "content": [
          "**Os passos seguem o [guia de instalação](https://radiantimaginglabs.com/en/docs/radiant-photo/installing) e o [início rápido](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start).**"
        ],
        "numberedItems": [
          "Atualize o sistema e feche outros editores de fotos.",
          "Baixe o instalador pelo e-mail da compra ou pela página Downloads do suporte e execute-o conectado.",
          "Abra o app e escolha o teste de 30 dias ou informe sua chave.",
          "Clique em Open Photos ou arraste imagens para a janela.",
          "Ajuste o controle Develop (começa em 100), adicione um Look se quiser e clique em Save."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**A Radiant informa processadores e versões do sistema, mas nenhum mínimo de RAM, placa de vídeo ou disco.**"
        ],
        "items": [
          "**Mac:** Apple silicon ou Intel, macOS 14 ou posterior.",
          "**Windows:** PC de 64 bits com Windows 10 22H2 ou Windows 11; PCs ARM precisam do Windows 11 e usam emulação.",
          "**Plug-ins:** Lightroom Classic 10 ou posterior, Photoshop 23.3 ou posterior, Photoshop Elements 2022 a 2027; o fabricante informa testes com Capture One 16.9."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos de IA locais",
        "content": [
          "**Os modelos da Radiant são instalados com o app e rodam no seu computador.**"
        ],
        "items": [
          "**O que fazem:** reconhecem cenas e rostos, detectam o tipo de pele, sugerem o método de ruído e o corte e localizam o céu quando solicitado.",
          "**Um download extra:** PRISM Photo Score e Auto Crop baixam uma vez, em segundo plano, um modelo de pontuação de cerca de 360 MB."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Principais recursos",
        "items": [
          "**Receita conforme a cena.** Reconhece rostos, pele, céus e assuntos; o controle Develop define a força da correção.",
          "**Tom e cor.** Níveis, curvas, rodas de cor, cor seletiva e filtro graduado.",
          "**Retrato e retoque.** Suavização de pele, remoção de manchas, olhos, luz no rosto, maquiagem e reparo ou clonagem com pixels da própria foto.",
          "**Enquadramento.** Corte automático, correção de perspectiva e nivelamento.",
          "**Avaliação e lote.** O PRISM Photo Score sugere estrelas; Looks e palavras-chave sugeridos exigem também o Radiant Flow. Fotos selecionadas são exportadas juntas."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Uma pasta de evento:** aplique a correção Develop, copie os ajustes e exporte em lote.",
          "**Um retrato:** use as ferramentas de pele, olhos e imperfeições sobre o resultado automático.",
          "**A partir do Lightroom Classic:** envie uma foto ao plug-in Radiant Photo e volte ao catálogo."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Usar uma chave da versão 2.** Ela não ativa a 2.5.",
          "**Instalar em um Mac antigo.** Segundo o [guia de instalação](https://radiantimaginglabs.com/en/docs/radiant-photo/installing), é preciso macOS 14 ou posterior.",
          "**Sem HEIC no Windows.** Instale as extensões de imagem da Microsoft; o HEIC também exige a extensão HEVC paga.",
          "**Host do plug-in ausente na privacidade do Mac.** Adicione o Radiant Photo Host pela pasta Helpers do app."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**A Radiant afirma que fotos e dados de fotos não são enviados aos seus servidores.** A busca de atualizações envia dados técnicos como IP e versão, e a ativação envia o e-mail da licença.",
          "Segundo a política de privacidade, estatísticas anônimas de uso só são coletadas com consentimento. O PRISM detecta rostos para avaliar olhos, foco e exposição e, pela documentação, não identifica ninguém."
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
            "App": "[Luminar Neo](/pt/power-local-llm/luminar-neo-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Pago / código fechado",
            "Quando escolher": "Editor mais amplo, com recursos generativos na nuvem"
          },
          {
            "App": "[Topaz Photo](/pt/power-local-llm/topaz-photo-review)",
            "Plataformas": "Mac, Windows",
            "Preço / licença": "Assinatura / código fechado",
            "Quando escolher": "Especializado em ruído, nitidez e ampliação"
          },
          {
            "App": "[Pixelmator Pro](/pt/power-local-llm/pixelmator-pro-review)",
            "Plataformas": "Mac, iPad",
            "Preço / licença": "Pago / código fechado",
            "Quando escolher": "Editor em camadas no ecossistema Apple"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Radiant Photo 2 ainda é o atual?",
            "a": "Não. A documentação já trata da 2.5, e a chave da versão 2 não a ativa."
          },
          {
            "q": "Ele cria conteúdo novo nas fotos?",
            "a": "O fabricante diz que não: o reparo usa pixels da sua própria foto."
          },
          {
            "q": "Por que o Windows pode alertar sobre o instalador?",
            "a": "A Radiant explica que o SmartScreen pode sinalizar instaladores novos e pouco baixados; o editor exibido deve ser Radiant Imaging Labs."
          },
          {
            "q": "Existe versão para Linux?",
            "a": "Os requisitos citam apenas Mac e PC com Windows."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O Radiant Photo serve a fotógrafos que querem correções rápidas e ajustáveis no próprio Mac ou PC, inclusive dentro de um editor que já usam. Não serve a quem espera atualizações vitalícias com um só pagamento, precisa de Linux ou quer edição generativa."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto](https://radiantimaginglabs.com/en/products/radiant-photo)",
          "[Preços](https://radiantimaginglabs.com/en/pricing)",
          "[Novidades da 2.5.5](https://radiantimaginglabs.com/en/blog/whats-new-in-radiant-photo-2-5-5)",
          "[Como usam IA](https://radiantimaginglabs.com/en/docs/radiant-photo/how-we-use-ai)",
          "[Ativação](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate)",
          "[Requisitos do sistema](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements)",
          "[Política de privacidade](https://radiantimaginglabs.com/en/company/privacy)",
          "[Quick start](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start)",
          "[Installing](https://radiantimaginglabs.com/en/docs/radiant-photo/installing)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Luminar Neo](/pt/power-local-llm/luminar-neo-review) — editor de fotos com IA e geração opcional na nuvem.",
          "[Topaz Photo](/pt/power-local-llm/topaz-photo-review) — nitidez, redução de ruído e ampliação com IA.",
          "[Pixelmator Pro](/pt/power-local-llm/pixelmator-pro-review) — editor em camadas para Mac e iPad.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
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
    "theme": "Image & Video Generation",
    "title": "Radiant Photo 2.5 مراجعة: ذكاء محلي وسعر وتنزيل",
    "seoTitle": "Radiant Photo 2.5 مراجعة: ذكاء محلي وسعر وتنزيل",
    "intro": "Radiant Photo محرر صور بالذكاء الاصطناعي لأنظمة Mac وWindows من شركة Radiant Imaging Labs الأمريكية. يحل الإصدار 2.5 محل Radiant Photo 2، وأحدث إصدار 2.5.5 مؤرخ في 19 ديسمبر 2026. تستند هذه المراجعة إلى صفحات المنتج والأسعار والتوثيق والصفحات القانونية للشركة.",
    "metaDescription": "مراجعة Radiant Photo 2.5: تحرير صور بالذكاء الاصطناعي على جهازك، كتطبيق أو إضافة لـ Lightroom. شراء لمرة واحدة بـ159 دولاراً وتجربة 30 يوماً.",
    "twitterDescription": "Radiant Photo 2.5: تصحيحات ذكية على حاسوبك، مستقلاً أو كإضافة، مع تجربة 30 يوماً.",
    "audience": "المصورون الذين يريدون تصحيحات تلقائية على حواسيبهم ويحتاجون إلى معرفة ما يشمله السعر.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة radiant photo 2",
    "targetKeywords": [
      "مراجعة radiant photo 2",
      "radiant photo 2.5",
      "سعر radiant photo",
      "محرر صور بذكاء اصطناعي محلي",
      "radiant photo lightroom"
    ],
    "current_models_mentioned": [
      "PRISM"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**يطبق Radiant Photo تصحيحات الذكاء الاصطناعي على جهاز Mac أو PC الخاص بك، وتقول الشركة إن تحليل الصورة لا يرفعها.** يعمل مستقلاً أو إضافةً لبرامج مثل Lightroom Classic وPhotoshop وCapture One. يشمل الشراء لمرة واحدة بـ159 دولاراً ستة أشهر من التحديثات، وتتوفر تجربة 30 يوماً دون بطاقة.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Radiant Photo صوري إلى السحابة؟",
        "answer": "تقول Radiant إن النماذج تعمل على حاسوبك وإن تحليل الصورة لا يرفعها.",
        "bullets": [
          "يتصل التطبيق للتحقق من الرخصة والبحث عن التحديثات وفتح المتجر.",
          "يُنزَّل نموذج التقييم PRISM، بحجم نحو 360 ميجابايت، مرة واحدة في الخلفية.",
          "الخرائط والبحث عن الأماكن معطلة افتراضيًا وتستخدم خدمات خارجية عند تفعيلها."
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
        "label": "قبل تثبيت Radiant Photo",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Radiant Photo؟",
        "anchor": "what-is-radiant-photo"
      },
      {
        "label": "كيفية الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "كيفية تثبيت Radiant Photo",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "نماذج الذكاء الاصطناعي المحلية",
        "anchor": "local-models"
      },
      {
        "label": "الميزات التي تصفها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة الاستخدام",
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
            "text": "Radiant Photo برنامج مكتبي يتعرف على محتوى الصورة ويطبق تصحيحات قابلة للضبط."
          },
          {
            "type": "plain-terms",
            "text": "افتح الصورة واقبل النتيجة التلقائية أو عدّلها، ويبقى الملف الأصلي كما هو."
          }
        ],
        "items": [
          "الإصدار الحالي: 2.5.5، أُعلن في 19 ديسمبر 2026 تحديثًا مجانيًا للإصدار 2.5.",
          "للقادمين من الإصدار 2: مفتاح Radiant Photo 2 لا يفعّل الإصدار 2.5.",
          "التحرير: غير مُتلف، وتُحفظ التغييرات بجوار الصورة.",
          "الذكاء الاصطناعي التوليدي: تقول Radiant إن التطبيق خالٍ منه."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يُختبر عملياً: تستند هذه المراجعة إلى صفحات المنتج والأسعار والتوثيق والصفحات القانونية لشركة Radiant Imaging Labs."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Radiant Photo",
        "content": "**اقرأ شروط التحديثات والتفعيل ومتطلبات النظام قبل الدفع.**",
        "items": [
          "شروط السعر: [رخصة 159 دولارًا تشمل تحديثات 6 أشهر](https://radiantimaginglabs.com/en/pricing). بعدها تحتفظ بإصدارك أو تضيف Radiant Toolkit بـ50 دولارًا سنويًا، مجانًا في السنة الأولى للأعضاء الجدد مع تجديد تلقائي.",
          "التفعيل: تعمل الرخصة دون إنترنت لكن على التطبيق [الاتصال بخادم التفعيل من حين لآخر](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate)، وإلا طلب الاتصال خلال خمسة أيام.",
          "الحواسيب: وفق [اتفاقية الرخصة](https://radiantimaginglabs.com/en/company/eula) تغطي الرخصة حاسوبين.",
          "ترميزات Windows: تتطلب صيغ HEIC وAVIF وJPEG XL [إضافات الصور من Microsoft](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements)، وتحتاج HEIC أيضًا إلى إضافة HEVC مدفوعة.",
          "قيود معروفة في 2.5.5: تحتاج بعض صيغ RAW إلى DNG Converter المجاني من Adobe، وعلى macOS 14 تُحفظ صور HDR المعدلة عبر تطبيق الصور من Apple بصيغة SDR."
        ]
      },
      "overview": {
        "id": "what-is-radiant-photo",
        "title": "ما هو Radiant Photo؟",
        "content": [
          "**Radiant Photo محرر مغلق المصدر تبيعه Radiant Imaging Labs مستقلًا وإضافةً لبرامج صور أخرى.** وتذكر الشركة إضافات لـLightroom Classic وPhotoshop وCapture One وApple Photos وMylio Photos وغيرها.",
          "وله تطبيقان شقيقان: Radiant Flow لفرز الصور وRadiant Raw لمعالجة ملفات RAW."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "كيفية الحصول عليه",
        "content": [
          "**تبدأ التجربة من داخل التطبيق، ويتم الشراء من موقع الشركة.**"
        ],
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "Mac",
            "التفاصيل": "macOS 14 أو أحدث، Apple silicon أو Intel"
          },
          {
            "البند": "Windows",
            "التفاصيل": "Windows 10 22H2 أو Windows 11 بإصدار 64 بت"
          },
          {
            "البند": "شراء لمرة واحدة",
            "التفاصيل": "159 دولارًا، مع Radiant Flow وتحديثات 6 أشهر"
          },
          {
            "البند": "اشتراك",
            "التفاصيل": "99 دولارًا سنويًا لـRadiant Photo وRadiant Flow"
          },
          {
            "البند": "All Access",
            "التفاصيل": "149 دولارًا للسنة الأولى ثم 199: التطبيقات الثلاثة وحزم المتجر"
          },
          {
            "البند": "Radiant Toolkit",
            "التفاصيل": "50 دولارًا سنويًا لإبقاء المشتريات محدّثة"
          },
          {
            "البند": "التجربة",
            "التفاصيل": "[30 يومًا مجانًا دون بطاقة](https://radiantimaginglabs.com/en/trial)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[radiantimaginglabs.com](https://radiantimaginglabs.com/en/products/radiant-photo)"
          },
          {
            "البند": "الخصوصية",
            "التفاصيل": "[سياسة الخصوصية](https://radiantimaginglabs.com/en/company/privacy)"
          },
          {
            "البند": "EULA",
            "التفاصيل": "[اتفاقية الرخصة](https://radiantimaginglabs.com/en/company/eula)"
          }
        ],
        "note": "للشراء الأول ضمان استرداد خلال 30 يومًا، ولا تُرد رسوم التجديد. تُعطَّل رخصة الاشتراك عند انتهائه. وكانت حزم العطلات معلنة حتى 10 يناير."
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت Radiant Photo",
        "content": [
          "**تتبع الخطوات [دليل التثبيت](https://radiantimaginglabs.com/en/docs/radiant-photo/installing) و[البدء السريع](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start).**"
        ],
        "numberedItems": [
          "حدّث نظام التشغيل وأغلق برامج الصور الأخرى.",
          "نزّل المثبّت من بريد الشراء أو صفحة Downloads في الدعم وشغّله وأنت متصل.",
          "شغّل التطبيق واختر تجربة 30 يوماً أو أدخل رمز التفعيل.",
          "اضغط Open Photos أو اسحب الصور إلى النافذة.",
          "اضبط منزلق Develop (البداية 100) وأضف Look إن شئت ثم اضغط Save."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**تحدد الشركة المعالجات وإصدارات النظام دون حد أدنى للذاكرة أو بطاقة الرسومات أو القرص.**"
        ],
        "items": [
          "**Mac:** معالج Apple أو Intel مع macOS 14 أو أحدث.",
          "**Windows:** حاسوب 64 بت مع Windows 10 22H2 أو Windows 11، وأجهزة ARM تحتاج Windows 11 وتعمل بالمحاكاة.",
          "**الإضافات:** ‏Lightroom Classic 10 أو أحدث وPhotoshop 23.3 أو أحدث وPhotoshop Elements من 2022 إلى 2027، وتذكر الشركة اختبارها مع Capture One 16.9."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "نماذج الذكاء الاصطناعي المحلية",
        "content": [
          "**تُثبّت نماذج Radiant مع التطبيق وتعمل على حاسوبك.**"
        ],
        "items": [
          "**وظيفتها:** التعرف على المشاهد والوجوه ونوع البشرة واقتراح معالجة التشويش والقص والعثور على السماء عند الطلب.",
          "**تنزيل إضافي واحد:** يجلب PRISM Photo Score وAuto Crop مرة واحدة في الخلفية نموذج تقييم بحجم 360 ميغابايت تقريباً."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "أبرز المزايا",
        "items": [
          "**وصفة حسب المشهد.** يتعرف على الوجوه والبشرة والسماء والعناصر، ويحدد شريط Develop قوة التصحيح.",
          "**الدرجات والألوان.** المستويات والمنحنيات وعجلات الألوان واللون الانتقائي والمرشح المتدرج.",
          "**البورتريه والتنقيح.** تنعيم البشرة وإزالة الشوائب والعيون وإضاءة الوجه والمكياج وإصلاح البقع أو استنساخها من بكسلات الصورة نفسها.",
          "**التأطير.** قص تلقائي وتصحيح المنظور وتسوية الأفق.",
          "**التقييم والدفعات.** يقترح PRISM Photo Score عدد النجوم، أما المظاهر والكلمات المفتاحية المقترحة فتتطلب أيضًا Radiant Flow. ويمكن تصدير الصور المحددة معًا."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**مجلد صور مناسبة:** طبّق تصحيح Develop وانسخ الإعدادات وصدّر دفعةً واحدة.",
          "**صورة شخصية:** استخدم أدوات البشرة والعينين والعيوب فوق النتيجة التلقائية.",
          "**من Lightroom Classic:** أرسل الصورة إلى إضافة Radiant Photo ثم عد إلى الكتالوغ."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**استخدام رمز الإصدار 2.** لا يفعّل الإصدار 2.5.",
          "**التثبيت على Mac قديم.** يذكر [دليل التثبيت](https://radiantimaginglabs.com/en/docs/radiant-photo/installing) أن البرنامج يحتاج macOS 14 أو أحدث.",
          "**تعذر فتح HEIC على Windows.** ثبّت امتدادات الصور من Microsoft، ويحتاج HEIC أيضاً إلى امتداد HEVC المدفوع.",
          "**مضيف الإضافة غائب عن إعدادات خصوصية Mac.** أضف Radiant Photo Host من مجلد Helpers داخل التطبيق."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول Radiant إن الصور وبياناتها لا تُرسل إلى خوادمها.** يرسل فحص التحديثات بيانات تقنية كعنوان IP وإصدار التطبيق، ويرسل التفعيل بريد الرخصة.",
          "ووفق سياسة الخصوصية لا تُجمع إحصاءات الاستخدام المجهّلة إلا بموافقة. ويكتشف PRISM الوجوه لتقييم العيون والتركيز والتعريض، وتقول الوثائق إنه لا يحدد هوية أحد."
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
            "التطبيق": "[Luminar Neo](/ar/power-local-llm/luminar-neo-review)",
            "المنصات": "Mac, Windows",
            "السعر / الترخيص": "مدفوع / مغلق المصدر",
            "سبب اختياره": "محرر أوسع مع ميزات توليدية سحابية"
          },
          {
            "التطبيق": "[Topaz Photo](/ar/power-local-llm/topaz-photo-review)",
            "المنصات": "Mac, Windows",
            "السعر / الترخيص": "اشتراك / مغلق المصدر",
            "سبب اختياره": "متخصص في الضجيج والحدة والتكبير"
          },
          {
            "التطبيق": "[Pixelmator Pro](/ar/power-local-llm/pixelmator-pro-review)",
            "المنصات": "Mac, iPad",
            "السعر / الترخيص": "مدفوع / مغلق المصدر",
            "سبب اختياره": "محرر طبقات في منظومة Apple"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل ما زال Radiant Photo 2 هو الحالي؟",
            "a": "لا. تتناول الوثائق الآن الإصدار 2.5، ومفتاح الإصدار 2 لا يفعّله."
          },
          {
            "q": "هل ينشئ محتوى جديدًا في الصور؟",
            "a": "تقول الشركة إنه لا يفعل: الإصلاح يأخذ من بكسلات صورتك نفسها."
          },
          {
            "q": "لماذا قد يحذّر Windows من المثبّت؟",
            "a": "توضح Radiant أن SmartScreen قد يعلّم المثبتات الجديدة قليلة التنزيل، ويجب أن يظهر الناشر Radiant Imaging Labs."
          },
          {
            "q": "هل توجد نسخة Linux؟",
            "a": "متطلبات النظام تذكر أجهزة Mac وحواسيب Windows فقط."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Radiant Photo المصورين الذين يريدون تصحيحات سريعة قابلة للضبط على أجهزتهم، بما في ذلك داخل محرر يستخدمونه. ولا يناسب من ينتظر تحديثات مدى الحياة مقابل دفعة واحدة أو يحتاج Linux أو يريد تحريراً توليدياً."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة المنتج](https://radiantimaginglabs.com/en/products/radiant-photo)",
          "[الأسعار](https://radiantimaginglabs.com/en/pricing)",
          "[الجديد في 2.5.5](https://radiantimaginglabs.com/en/blog/whats-new-in-radiant-photo-2-5-5)",
          "[كيف يُستخدم الذكاء الاصطناعي](https://radiantimaginglabs.com/en/docs/radiant-photo/how-we-use-ai)",
          "[التفعيل](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate)",
          "[متطلبات النظام](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements)",
          "[سياسة الخصوصية](https://radiantimaginglabs.com/en/company/privacy)",
          "[Quick start](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start)",
          "[Installing](https://radiantimaginglabs.com/en/docs/radiant-photo/installing)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Luminar Neo](/ar/power-local-llm/luminar-neo-review) — محرر صور بالذكاء الاصطناعي مع توليد سحابي اختياري.",
          "[Topaz Photo](/ar/power-local-llm/topaz-photo-review) — زيادة الحدة وإزالة الضجيج والتكبير.",
          "[Pixelmator Pro](/ar/power-local-llm/pixelmator-pro-review) — محرر طبقات لأجهزة Mac وiPad.",
          "[دليل برامج النماذج اللغوية المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "theme": "Image & Video Generation",
    "title": "Radiant Photo 2.5 评测：本地 AI、价格与下载",
    "seoTitle": "Radiant Photo 2.5 评测：本地 AI、价格与下载",
    "intro": "Radiant Photo 是美国公司 Radiant Imaging Labs 推出的 Mac 与 Windows AI 修图软件。2.5 版接替 Radiant Photo 2；最新的 2.5.5 发布于 2026 年 12 月 19 日。本评测依据厂商的产品、价格、文档和法律页面。",
    "metaDescription": "Radiant Photo 2.5 评测：在自己的 Mac 或 PC 上运行的 AI 修图软件，可单独使用或作为 Lightroom 插件。159 美元买断，可免费试用 30 天。",
    "twitterDescription": "Radiant Photo 2.5：在本机运行的 AI 校正，可单独使用或作插件，可试用 30 天。",
    "audience": "想在自己电脑上自动修图、并需要了解价格包含哪些内容的摄影爱好者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "radiant photo 2 评测",
    "targetKeywords": [
      "radiant photo 2 评测",
      "radiant photo 2.5",
      "radiant photo 价格",
      "本地AI修图软件",
      "radiant photo lightroom 插件"
    ],
    "current_models_mentioned": [
      "PRISM"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Radiant Photo 在你自己的 Mac 或 PC 上做 AI 校正，厂商称分析照片时不会上传。** 它可单独运行，也可作为 Lightroom Classic、Photoshop、Capture One 等软件的插件。159 美元买断含六个月更新，另有无需银行卡的 30 天试用。",
    "quickAnswerTop": {
      "zh": {
        "question": "Radiant Photo 会把照片上传到云端吗？",
        "answer": "Radiant 称模型在你的电脑上运行，分析照片不会上传照片。",
        "bullets": [
          "应用联网用于验证授权、检查更新和打开商店。",
          "约 360 MB 的 PRISM 评分模型会在后台下载一次。",
          "地图和地点搜索默认关闭，开启后会使用外部服务。"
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
        "label": "安装 Radiant Photo 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Radiant Photo 是什么？",
        "anchor": "what-is-radiant-photo"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Radiant Photo",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地 AI 模型",
        "anchor": "local-models"
      },
      {
        "label": "资料中描述的功能",
        "anchor": "key-features"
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
            "text": "Radiant Photo 是识别照片内容并套用可调校正的桌面软件。"
          },
          {
            "type": "plain-terms",
            "text": "打开图片，接受或微调自动结果，原始文件保持不变。"
          }
        ],
        "items": [
          "当前版本：2.5.5，2026年12月19日作为 2.5 的免费更新发布。",
          "从旧版升级：Radiant Photo 2 的密钥无法激活 2.5。",
          "编辑方式：非破坏性，调整内容保存在照片旁。",
          "生成式AI：Radiant 表示应用不含此类功能。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未经实机测试：本评测依据 Radiant Imaging Labs 的产品、价格、文档和法律页面。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Radiant Photo 之前",
        "content": "**付款前请看清更新、激活和系统方面的规定。**",
        "items": [
          "价格条款：[159美元授权含6个月更新](https://radiantimaginglabs.com/en/pricing)。之后可继续用手头版本，或以每年50美元加购 Radiant Toolkit（新会员首年免费，自动续订）。",
          "激活：授权可离线使用，但应用需要[不时连接激活服务器](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate)，长时间未连接会提示在五天内联网。",
          "台数：按[许可协议](https://radiantimaginglabs.com/en/company/eula)，一份授权可用于两台电脑。",
          "Windows 解码：HEIC、AVIF 和 JPEG XL 需要[微软图像扩展](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements)，HEIC 还需要付费的 HEVC 扩展。",
          "2.5.5 的已知限制：部分 RAW 格式需要 Adobe 的免费 DNG Converter；在 macOS 14 上经苹果“照片”编辑的 HDR 照片会保存为 SDR。"
        ]
      },
      "overview": {
        "id": "what-is-radiant-photo",
        "title": "Radiant Photo 是什么？",
        "content": [
          "**Radiant Photo 是闭源编辑软件，Radiant Imaging Labs 既单独销售，也提供其他照片软件的插件。** 厂商列出的插件支持 Lightroom Classic、Photoshop、Capture One、苹果“照片”、Mylio Photos 等。",
          "另有两款姊妹应用：用于选片的 Radiant Flow 和用于 RAW 处理的 Radiant Raw。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**试用在应用内开启，购买在厂商网站完成。**"
        ],
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "Mac",
            "说明": "macOS 14 及以上，Apple 芯片或 Intel"
          },
          {
            "项目": "Windows",
            "说明": "Windows 10 22H2 或 Windows 11（64位）"
          },
          {
            "项目": "一次买断",
            "说明": "159美元，含 Radiant Flow 和6个月更新"
          },
          {
            "项目": "订阅",
            "说明": "每年99美元，含 Radiant Photo 和 Radiant Flow"
          },
          {
            "项目": "All Access",
            "说明": "首年149美元，之后199美元：三款应用及商店资源包"
          },
          {
            "项目": "Radiant Toolkit",
            "说明": "每年50美元，让买断版本保持更新"
          },
          {
            "项目": "试用",
            "说明": "[30天免费，无需银行卡](https://radiantimaginglabs.com/en/trial)"
          },
          {
            "项目": "官网",
            "说明": "[radiantimaginglabs.com](https://radiantimaginglabs.com/en/products/radiant-photo)"
          },
          {
            "项目": "隐私政策",
            "说明": "[隐私政策](https://radiantimaginglabs.com/en/company/privacy)"
          },
          {
            "项目": "EULA",
            "说明": "[许可协议](https://radiantimaginglabs.com/en/company/eula)"
          }
        ],
        "note": "首次购买享30天退款保证，续费不退。订阅授权在订阅结束时停用。节日套装优惠标注至1月10日。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Radiant Photo",
        "content": [
          "**步骤依据[安装指南](https://radiantimaginglabs.com/en/docs/radiant-photo/installing)和[快速入门](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start)。**"
        ],
        "numberedItems": [
          "更新操作系统并关闭其他修图软件。",
          "从购买邮件或支持页面的 Downloads 下载安装程序，联网运行。",
          "启动应用，选择 30 天试用或输入激活码。",
          "点击 Open Photos，或把照片拖进窗口。",
          "调整 Develop 滑块（起点为 100），按需添加 Look，然后点击 Save。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**厂商列出了处理器和系统版本，但没有内存、显卡或磁盘的最低要求。**"
        ],
        "items": [
          "**Mac：** Apple 芯片或 Intel，macOS 14 或更高。",
          "**Windows：** 64 位电脑，Windows 10 22H2 或 Windows 11；ARM 电脑需 Windows 11，通过模拟运行。",
          "**插件：** Lightroom Classic 10 及以上、Photoshop 23.3 及以上、Photoshop Elements 2022 至 2027；厂商称用 Capture One 16.9 测试过。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地 AI 模型",
        "content": [
          "**Radiant 的模型随应用安装，在本机运行。**"
        ],
        "items": [
          "**用途：** 识别场景和人脸、判断肤质、推荐降噪方式和裁剪，并按需查找天空。",
          "**一次额外下载：** PRISM Photo Score 和 Auto Crop 会在后台下载一次约 360 MB 的评分模型。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "主要功能",
        "items": [
          "**按场景自动校正。** 识别人脸、皮肤、天空和主体，用 Develop 滑块控制校正强度。",
          "**影调与色彩。** 色阶、曲线、色轮、选择性颜色和渐变滤镜。",
          "**人像与修饰。** 磨皮、去瑕疵、眼睛、面部补光、妆容，以及用照片自身像素进行修复或仿制。",
          "**构图。** 自动裁剪、透视校正和自动水平。",
          "**评分与批量。** PRISM Photo Score 给出星级建议；推荐的 Looks 和关键词还需要 Radiant Flow。所选照片可一并导出。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**一整夹活动照片：** 应用 Develop 校正、复制设置并批量导出。",
          "**人像：** 在自动结果上使用皮肤、眼睛和瑕疵工具。",
          "**从 Lightroom Classic 出发：** 把照片发送到 Radiant Photo 插件后返回目录。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**使用第 2 版激活码。** 它无法激活 2.5。",
          "**装在旧版 Mac 上。** [安装指南](https://radiantimaginglabs.com/en/docs/radiant-photo/installing)写明需要 macOS 14 或更高。",
          "**Windows 打不开 HEIC。** 安装微软图像扩展；HEIC 还需要付费的 HEVC 扩展。",
          "**Mac 隐私设置里找不到插件宿主。** 从应用内 Helpers 文件夹添加 Radiant Photo Host。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**Radiant 称照片及照片数据不会发送到其服务器。** 检查更新会发送 IP 地址和应用版本等技术信息，激活会发送授权邮箱。",
          "隐私政策称匿名使用统计仅在同意后收集。PRISM 检测人脸用于判断眼睛、对焦和曝光，文档称不识别任何人的身份。"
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
            "应用": "[Luminar Neo](/zh/power-local-llm/luminar-neo-review)",
            "平台": "Mac, Windows",
            "价格 / 许可": "付费 / 闭源",
            "适合理由": "功能更广，含云端生成功能"
          },
          {
            "应用": "[Topaz Photo](/zh/power-local-llm/topaz-photo-review)",
            "平台": "Mac, Windows",
            "价格 / 许可": "订阅 / 闭源",
            "适合理由": "专注降噪、锐化和放大"
          },
          {
            "应用": "[Pixelmator Pro](/zh/power-local-llm/pixelmator-pro-review)",
            "平台": "Mac, iPad",
            "价格 / 许可": "付费 / 闭源",
            "适合理由": "苹果生态中的图层编辑器"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Radiant Photo 2 还是现行版本吗？",
            "a": "不是。文档现在针对 2.5，版本 2 的密钥无法激活它。"
          },
          {
            "q": "它会在照片中生成新内容吗？",
            "a": "厂商称不会：去除污点是用你照片自身的像素修复。"
          },
          {
            "q": "为什么 Windows 可能对安装程序发出警告？",
            "a": "Radiant 称下载量少的新安装包可能被 SmartScreen 提示，发布者应显示为 Radiant Imaging Labs。"
          },
          {
            "q": "有 Linux 版吗？",
            "a": "系统要求只列出 Mac 和 Windows 电脑。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Radiant Photo 适合想在自己的 Mac 或 PC 上快速做可调校正、并能在现有编辑软件中使用的摄影者。如果你期望一次付款终身更新、需要 Linux 或想要生成式编辑，它并不合适。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[产品页面](https://radiantimaginglabs.com/en/products/radiant-photo)",
          "[价格](https://radiantimaginglabs.com/en/pricing)",
          "[2.5.5 新内容](https://radiantimaginglabs.com/en/blog/whats-new-in-radiant-photo-2-5-5)",
          "[AI 使用说明](https://radiantimaginglabs.com/en/docs/radiant-photo/how-we-use-ai)",
          "[激活](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate)",
          "[系统要求](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements)",
          "[隐私政策](https://radiantimaginglabs.com/en/company/privacy)",
          "[Quick start](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start)",
          "[Installing](https://radiantimaginglabs.com/en/docs/radiant-photo/installing)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Luminar Neo](/zh/power-local-llm/luminar-neo-review) — 可选云端生成的AI修图软件。",
          "[Topaz Photo](/zh/power-local-llm/topaz-photo-review) — AI锐化、降噪与放大。",
          "[Pixelmator Pro](/zh/power-local-llm/pixelmator-pro-review) — Mac 与 iPad 的图层编辑器。",
          "[本地 LLM 软件目录](/zh/directory) — 本地AI工具的完整目录。"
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
    "theme": "Image & Video Generation",
    "title": "Radiant Photo 2.5 리뷰: 로컬 AI, 가격, 다운로드",
    "seoTitle": "Radiant Photo 2.5 리뷰: 로컬 AI, 가격, 다운로드",
    "intro": "Radiant Photo는 미국 회사 Radiant Imaging Labs의 Mac·Windows용 AI 사진 편집기입니다. 2.5 버전은 Radiant Photo 2를 대체하며, 최신 2.5.5는 2026년 12월 19일자입니다. 이 리뷰는 제조사의 제품, 가격, 문서, 법적 고지 페이지를 바탕으로 합니다.",
    "metaDescription": "Radiant Photo 2.5 리뷰: 내 Mac이나 PC에서 도는 AI 사진 편집기. 단독 앱 또는 Lightroom 플러그인, 159달러 일회 구매와 30일 체험판.",
    "twitterDescription": "Radiant Photo 2.5: 내 컴퓨터에서 도는 AI 보정. 단독 또는 플러그인, 30일 체험.",
    "audience": "자신의 컴퓨터에서 자동 보정을 원하며 가격에 무엇이 포함되는지 알아야 하는 사진 애호가.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "radiant photo 2 리뷰",
    "targetKeywords": [
      "radiant photo 2 리뷰",
      "radiant photo 2.5",
      "radiant photo 가격",
      "로컬 AI 사진 편집",
      "radiant photo lightroom 플러그인"
    ],
    "current_models_mentioned": [
      "PRISM"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows PC"
    ],
    "leadAnswerBlock": "**Radiant Photo는 AI 보정을 내 Mac이나 PC에서 실행하며, 제조사에 따르면 사진을 분석해도 업로드되지 않습니다.** 단독으로 쓰거나 Lightroom Classic, Photoshop, Capture One 같은 프로그램의 플러그인으로 씁니다. 159달러 일회 구매에는 6개월 업데이트가 포함되고, 카드 없이 30일 체험할 수 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Radiant Photo가 사진을 클라우드로 보내나요?",
        "answer": "Radiant는 모델이 내 컴퓨터에서 실행되며 사진을 분석해도 업로드하지 않는다고 설명합니다.",
        "bullets": [
          "라이선스 확인, 업데이트 확인, 스토어 열기에는 인터넷을 사용합니다.",
          "약 360MB의 PRISM 평가 모델은 백그라운드에서 한 번 내려받습니다.",
          "지도와 장소 검색은 기본으로 꺼져 있고 켜면 외부 서비스를 사용합니다."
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
        "label": "Radiant Photo 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "Radiant Photo란?",
        "anchor": "what-is-radiant-photo"
      },
      {
        "label": "입수 방법",
        "anchor": "get-it"
      },
      {
        "label": "Radiant Photo 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 AI 모델",
        "anchor": "local-models"
      },
      {
        "label": "자료에 나온 기능",
        "anchor": "key-features"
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
            "text": "Radiant Photo는 사진 내용을 인식해 조절 가능한 보정을 적용하는 데스크톱 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "사진을 열고 자동 결과를 쓰거나 다듬으면 원본 파일은 그대로 남습니다."
          }
        ],
        "items": [
          "현재 버전: 2.5.5, 2026년 12월 19일에 2.5용 무료 업데이트로 발표되었습니다.",
          "업그레이드: Radiant Photo 2의 키로는 2.5를 인증할 수 없습니다.",
          "편집: 비파괴 방식이며 변경 내용은 사진 옆에 저장됩니다.",
          "생성형 AI: Radiant는 앱에 없다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 사용해 보고 쓴 글이 아닙니다. Radiant Imaging Labs의 제품, 가격, 문서, 법적 고지 페이지를 바탕으로 합니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Radiant Photo 설치 전에 확인할 점",
        "content": "**결제 전에 업데이트, 인증, 시스템 조건을 읽어 보세요.**",
        "items": [
          "가격 조건: [159달러 라이선스에는 업데이트 6개월이 포함](https://radiantimaginglabs.com/en/pricing)됩니다. 이후에는 가진 버전을 그대로 쓰거나 연 50달러의 Radiant Toolkit을 추가합니다(신규 회원 첫해 무료, 자동 갱신).",
          "인증: 라이선스는 인터넷 없이도 쓰지만 앱이 [가끔 인증 서버에 연결](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate)해야 하며, 연결이 없으면 5일 안에 접속하라는 경고가 뜹니다.",
          "컴퓨터: [라이선스 계약](https://radiantimaginglabs.com/en/company/eula)에 따르면 한 라이선스로 컴퓨터 2대를 씁니다.",
          "Windows 코덱: HEIC, AVIF, JPEG XL은 [Microsoft 이미지 확장](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements)이 필요하고 HEIC는 유료 HEVC 확장도 필요합니다.",
          "2.5.5의 알려진 제한: 일부 RAW 형식은 Adobe의 무료 DNG Converter가 필요하고, macOS 14에서 Apple 사진으로 편집한 HDR 사진은 SDR로 저장됩니다."
        ]
      },
      "overview": {
        "id": "what-is-radiant-photo",
        "title": "Radiant Photo란?",
        "content": [
          "**Radiant Photo는 비공개 소스 편집기로, Radiant Imaging Labs는 단독 프로그램과 다른 사진 프로그램용 플러그인으로 판매합니다.** 제조사는 Lightroom Classic, Photoshop, Capture One, Apple 사진, Mylio Photos 등의 플러그인을 안내합니다.",
          "자매 앱으로 사진 선별용 Radiant Flow와 RAW 현상용 Radiant Raw가 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "입수 방법",
        "content": [
          "**체험은 앱 안에서 시작하고 구매는 제조사 웹사이트에서 합니다.**"
        ],
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Mac",
            "내용": "macOS 14 이상, Apple 실리콘 또는 Intel"
          },
          {
            "항목": "Windows",
            "내용": "Windows 10 22H2 또는 Windows 11(64비트)"
          },
          {
            "항목": "일회 구매",
            "내용": "159달러, Radiant Flow와 업데이트 6개월 포함"
          },
          {
            "항목": "구독",
            "내용": "Radiant Photo와 Radiant Flow 연 99달러"
          },
          {
            "항목": "All Access",
            "내용": "첫해 149달러, 이후 199달러: 세 앱과 마켓플레이스 팩"
          },
          {
            "항목": "Radiant Toolkit",
            "내용": "연 50달러, 일회 구매 제품을 최신으로 유지"
          },
          {
            "항목": "체험",
            "내용": "[30일 무료, 카드 불필요](https://radiantimaginglabs.com/en/trial)"
          },
          {
            "항목": "웹사이트",
            "내용": "[radiantimaginglabs.com](https://radiantimaginglabs.com/en/products/radiant-photo)"
          },
          {
            "항목": "개인정보",
            "내용": "[개인정보처리방침](https://radiantimaginglabs.com/en/company/privacy)"
          },
          {
            "항목": "EULA",
            "내용": "[라이선스 계약](https://radiantimaginglabs.com/en/company/eula)"
          }
        ],
        "note": "가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 첫 구매는 30일 환불 보장이 있고 갱신 요금은 환불되지 않습니다. 구독 라이선스는 구독이 끝나면 비활성화됩니다. 연말 묶음 할인은 1월 10일까지로 표시되어 있었습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Radiant Photo 설치 방법",
        "content": [
          "**[설치 안내](https://radiantimaginglabs.com/en/docs/radiant-photo/installing)와 [빠른 시작](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start)을 따른 순서입니다.**"
        ],
        "numberedItems": [
          "운영체제를 업데이트하고 다른 사진 편집기를 닫습니다.",
          "구매 메일이나 지원 페이지의 Downloads에서 설치 파일을 받아 온라인 상태로 실행합니다.",
          "앱을 열고 30일 체험을 고르거나 키코드를 입력합니다.",
          "Open Photos를 누르거나 사진을 창으로 끌어옵니다.",
          "Develop 슬라이더를 조절하고(시작값 100) 원하면 Look을 더한 뒤 Save를 누릅니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**프로세서와 운영체제 버전은 명시돼 있지만 RAM, 그래픽카드, 저장 공간 최소치는 없습니다.**"
        ],
        "items": [
          "**Mac:** Apple 실리콘 또는 Intel, macOS 14 이상.",
          "**Windows:** 64비트 PC, Windows 10 22H2 또는 Windows 11. ARM PC는 Windows 11이 필요하며 에뮬레이션으로 실행됩니다.",
          "**플러그인:** Lightroom Classic 10 이상, Photoshop 23.3 이상, Photoshop Elements 2022~2027. 제조사는 Capture One 16.9에서 시험했다고 밝힙니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 AI 모델",
        "content": [
          "**Radiant의 모델은 앱과 함께 설치되어 내 컴퓨터에서 실행됩니다.**"
        ],
        "items": [
          "**역할:** 장면과 얼굴 인식, 피부 유형 판별, 노이즈 처리와 자르기 제안, 요청 시 하늘 찾기.",
          "**추가 다운로드 한 번:** PRISM Photo Score와 Auto Crop은 약 360MB 채점 모델을 백그라운드에서 한 번 받습니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "주요 기능",
        "items": [
          "**장면별 자동 보정.** 얼굴, 피부, 하늘, 피사체를 인식하고 Develop 슬라이더로 적용 강도를 정합니다.",
          "**톤과 색.** 레벨, 커브, 컬러 휠, 선택 색상, 그라데이션 필터.",
          "**인물과 리터치.** 피부 보정, 잡티 제거, 눈, 얼굴 조명, 메이크업, 사진 자체의 픽셀을 이용한 복구와 복제.",
          "**구도.** 자동 자르기, 원근 보정, 자동 수평.",
          "**평가와 일괄 작업.** PRISM Photo Score가 별점을 제안하며, 추천 Looks와 키워드에는 Radiant Flow도 필요합니다. 선택한 사진은 함께 내보낼 수 있습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**행사 사진 폴더:** Develop 보정을 적용하고 설정을 복사해 일괄 내보내기.",
          "**인물 사진:** 자동 결과 위에 피부, 눈, 잡티 도구를 씁니다.",
          "**Lightroom Classic에서:** 사진을 Radiant Photo 플러그인으로 보낸 뒤 카탈로그로 돌아옵니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**버전 2 키코드 사용.** 2.5는 활성화되지 않습니다.",
          "**구형 Mac에 설치.** [설치 안내](https://radiantimaginglabs.com/en/docs/radiant-photo/installing)에 따르면 macOS 14 이상이 필요합니다.",
          "**Windows에서 HEIC가 안 열림.** Microsoft 이미지 확장을 설치합니다. HEIC는 유료 HEVC 확장도 필요합니다.",
          "**Mac 개인정보 설정에 플러그인 호스트가 없음.** 앱의 Helpers 폴더에서 Radiant Photo Host를 추가합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**Radiant는 사진과 사진 데이터를 자사 서버로 보내지 않는다고 설명합니다.** 업데이트 확인 때 IP 주소와 앱 버전 같은 기술 정보가, 인증 때 라이선스 이메일 주소가 전송됩니다.",
          "개인정보처리방침에 따르면 익명화된 사용 통계는 동의할 때만 수집합니다. PRISM은 눈, 초점, 노출을 판단하려고 얼굴을 감지하며, 문서에 따르면 누구인지 식별하지 않습니다."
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
            "앱": "[Luminar Neo](/ko/power-local-llm/luminar-neo-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "유료 / 비공개 소스",
            "선택 이유": "클라우드 생성 기능도 있는 폭넓은 편집기"
          },
          {
            "앱": "[Topaz Photo](/ko/power-local-llm/topaz-photo-review)",
            "플랫폼": "Mac, Windows",
            "가격 / 라이선스": "구독 / 비공개 소스",
            "선택 이유": "노이즈, 선명도, 업스케일 특화"
          },
          {
            "앱": "[Pixelmator Pro](/ko/power-local-llm/pixelmator-pro-review)",
            "플랫폼": "Mac, iPad",
            "가격 / 라이선스": "유료 / 비공개 소스",
            "선택 이유": "Apple 환경의 레이어 편집기"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Radiant Photo 2가 아직 최신인가요?",
            "a": "아니요. 문서는 이제 2.5를 다루며 버전 2의 키로는 인증되지 않습니다."
          },
          {
            "q": "사진에 새 내용을 생성하나요?",
            "a": "제조사는 아니라고 설명합니다. 제거 기능은 내 사진의 픽셀로 복구합니다."
          },
          {
            "q": "Windows가 설치 파일을 경고하는 이유는?",
            "a": "Radiant에 따르면 내려받은 사람이 적은 새 설치 파일은 SmartScreen이 표시할 수 있으며, 게시자는 Radiant Imaging Labs여야 합니다."
          },
          {
            "q": "Linux 버전이 있나요?",
            "a": "시스템 요구 사항에는 Mac과 Windows PC만 나옵니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "Radiant Photo는 조절 가능한 빠른 보정을 내 Mac이나 PC에서, 이미 쓰는 편집기 안에서도 하고 싶은 사진가에게 맞습니다. 한 번 결제로 평생 업데이트를 기대하거나, Linux가 필요하거나, 생성형 편집을 원한다면 맞지 않습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[제품 페이지](https://radiantimaginglabs.com/en/products/radiant-photo)",
          "[가격](https://radiantimaginglabs.com/en/pricing)",
          "[2.5.5 새 기능](https://radiantimaginglabs.com/en/blog/whats-new-in-radiant-photo-2-5-5)",
          "[AI 사용 방식](https://radiantimaginglabs.com/en/docs/radiant-photo/how-we-use-ai)",
          "[인증](https://radiantimaginglabs.com/en/docs/radiant-photo/how-to-activate)",
          "[시스템 요구 사항](https://radiantimaginglabs.com/en/docs/radiant-photo/system-requirements)",
          "[개인정보처리방침](https://radiantimaginglabs.com/en/company/privacy)",
          "[Quick start](https://radiantimaginglabs.com/en/docs/radiant-photo/quick-start)",
          "[Installing](https://radiantimaginglabs.com/en/docs/radiant-photo/installing)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Luminar Neo](/ko/power-local-llm/luminar-neo-review) — 클라우드 생성을 선택할 수 있는 AI 사진 편집기.",
          "[Topaz Photo](/ko/power-local-llm/topaz-photo-review) — AI 선명화, 노이즈 제거, 업스케일.",
          "[Pixelmator Pro](/ko/power-local-llm/pixelmator-pro-review) — Mac·iPad용 레이어 편집기.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
