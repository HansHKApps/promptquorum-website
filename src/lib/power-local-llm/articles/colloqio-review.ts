// Colloqio Review: iPhone and iPad AI companion app with on-device chat, memory and a mood journal
// Slug: colloqio-review
// Facts read 2026-12-22 from the App Store listing (iTunes lookup + page, id6756658665) and colloqio.app (home, about, features, FAQ, privacy policy and terms updated December 2025, contact, blog). Not hands-on tested, no network capture.
// Stale-project warning is ON, DEAD tier: version 1.6 released 2026-01-23, no update since (333 days on 2026-12-22). The warning sits in the TL;DR callout, the lead answer, the At a Glance table, the FAQ and the verdict in all 9 locales; the tile shows the grey "likely a dead project" banner.
// HQ flag left unset: privacy policy, terms (governing law "the jurisdiction in which we operate"), about and contact name no company, address or country; the App Store seller is an individual.
// Wellbeing: mood journal -> not-medical-advice note (whatIs callout) and FAQ in all 9 locales. Prices in USD from the App Store listing; de/fr/es/ja/pt/ko carry the currency fallback note in the FAQ.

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
    "heroImage": "/images/colloqio-review-hero-en.webp",
    "title": "Colloqio Review: On-Device AI Companion and Mood Journal for iPhone and iPad",
    "seoTitle": "Colloqio Review: Offline AI Companion for iPhone, iPad",
    "intro": "Colloqio is an iPhone and iPad app that the maker describes as a private AI companion running on the device, with memory and, since version 1.6, a mood journal. It is free to download with in-app purchases and closed source, and the App Store shows no update since 23 January 2026. This review covers requirements, pricing, privacy and that maintenance warning.",
    "metaDescription": "Colloqio is an iPhone and iPad AI companion with memory and a mood journal that runs on the device. Free with in-app purchases; no recent update. Privacy and limits checked.",
    "twitterDescription": "Colloqio review: on-device AI companion and journal for iPhone and iPad. Sources checked, not hands-on tested, and no update since version 1.6.",
    "audience": "iPhone and iPad owners who want an AI companion or journal that keeps conversations on the device without an account, and who want to know the requirements, the pricing wording, the privacy claims and the maintenance status before installing.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "colloqio review",
    "targetKeywords": [
      "colloqio review",
      "colloqio app",
      "colloqio ai companion",
      "colloqio offline ai",
      "colloqio privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Colloqio is an iPhone and iPad AI companion app that, according to the maker, runs its chat model on the device and works offline after a one-time model download of about 2 GB.** The App Store shows no update since 23 January 2026 (version 1.6), so it may be unmaintained: check before relying on it. The app is closed source and free to download with in-app purchases. This review is based on the App Store listing and the maker's website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Colloqio run its AI on my iPhone?",
        "answer": "According to the maker, yes: the privacy policy says conversations happen on the device after a one-time model download of about 2 GB, with no internet needed for chat; only optional premium avatar generation uses the maker's cloud servers. The model itself is not named in the sources read, and the last App Store update was on 23 January 2026.",
        "bullets": [
          "Free to download; the App Store lists in-app purchases, including Premium at $2.99 per month or $29.99 per year, and 10 avatar generations at $1.99.",
          "Needs iOS or iPadOS 18.6 or later; the app is 25.3 MB before the model download.",
          "Latest version read: 1.6, updated on 23 January 2026. No update since, so it may be unmaintained."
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
        "label": "Get Colloqio",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-colloqio"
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
            "text": "Colloqio is an iPhone and iPad AI companion that, according to its maker, chats with memory and keeps a mood journal on the device, but the App Store shows no update since 23 January 2026."
          },
          {
            "type": "plain-terms",
            "text": "You install a small app, then download a one-time model of about 2 GB, and chat with a companion that, the maker says, remembers your name, preferences and past conversations. Version 1.6 added a journal with mood tracking, photo memories and day summaries. The app has had no update since 23 January 2026, so it may be unmaintained."
          }
        ],
        "items": [
          "Cost: free to download; the App Store lists in-app purchases (Premium $2.99 per month or $29.99 per year, 10 avatar generations $1.99).",
          "Local: the maker says the AI runs on the device after a one-time download of about 2 GB; only optional avatar generation uses cloud servers.",
          "Requirements: iOS or iPadOS 18.6 or later; the maker says the app and its model use about 2 to 3 GB of storage.",
          "Closed source; English only on the App Store; the maker names no company, address or country.",
          "Latest version read: 1.6, updated on 23 January 2026."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "No update since 23 January 2026 (version 1.6 on the App Store). Colloqio may be unmaintained: check that it still works on your iOS version and that the maker still responds before relying on it."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Colloqio",
        "content": [
          "**Get Colloqio from the App Store for iPhone and iPad.** No source repository, Android version or Mac App Store listing was found; the listing marks the app \"Not verified for macOS\"."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "App Store",
            "Link": "[Colloqio on the App Store](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665)"
          },
          {
            "Item": "Website",
            "Link": "[colloqio.app](https://colloqio.app)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Colloqio privacy policy](https://colloqio.app/privacy.html)"
          },
          {
            "Item": "Terms",
            "Link": "[Colloqio terms](https://colloqio.app/terms.html)"
          },
          {
            "Item": "FAQ",
            "Link": "[Colloqio FAQ](https://colloqio.app/faq.html)"
          }
        ],
        "note": "The App Store lists the app as \"AI Companion Colloqio Chat Bot\" from the seller Daniel Spencer (copyright DSDevelopment 2026); the website names only Colloqio and no company or address."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Colloqio"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Colloqio": "1.6"
          },
          {
            "Attribute": "Updated",
            "Colloqio": "23 January 2026"
          },
          {
            "Attribute": "Maintenance",
            "Colloqio": "No update since 23 January 2026; may be unmaintained"
          },
          {
            "Attribute": "Licence",
            "Colloqio": "Closed source"
          },
          {
            "Attribute": "Platform",
            "Colloqio": "iPhone and iPad (iOS 18.6+)"
          },
          {
            "Attribute": "Price",
            "Colloqio": "Free; in-app purchases"
          },
          {
            "Attribute": "Local model",
            "Colloqio": "Downloaded once, about 2 GB"
          },
          {
            "Attribute": "Language",
            "Colloqio": "English (App Store)"
          },
          {
            "Attribute": "Seller",
            "Colloqio": "Daniel Spencer (App Store)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-colloqio",
        "title": "What Colloqio Does",
        "content": [
          "**Colloqio is a chat companion whose memory stays on the phone, according to the maker.** The website says it remembers your name, preferences, interests and past conversations, needs no account and works offline after the model download.",
          "**Version 1.6 added a Journal.** According to the release notes, you chat about your day in a dedicated space, pick one of 10 moods (the companion suggests how you may feel), add photos as memories, browse a calendar with mood indicators, keep a streak and get AI-generated day summaries. Version 1.5 added a pop-up that checks whether the device has enough memory to load the local AI.",
          "**Optional premium avatar generation is the one feature the privacy policy says uses cloud servers.** The App Store also lists Premium subscriptions, while the website says avatars are the only premium feature and gives no price, so the two sources are not fully aligned."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Colloqio is not medical or mental-health care. The maker's terms say the AI should not be relied on for medical, legal, financial or professional advice and is not for emergencies; in a crisis, contact local emergency services or a helpline. This review is not medical advice."
          }
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI and Limits",
        "content": [
          "**Colloqio downloads one AI model into the app and runs it on the device, according to the maker.** The sources read do not name the model, its parameter count or its licence."
        ],
        "columns": [
          "Item",
          "What the project says",
          "Limit"
        ],
        "rows": [
          {
            "Item": "Model",
            "What the project says": "One-time download of about 2 GB; no internet needed for chat",
            "Limit": "Model not named"
          },
          {
            "Item": "Hardware",
            "What the project says": "Uses the Neural Engine and Metal; 1.5 adds a low-memory pop-up",
            "Limit": "No RAM minimum stated"
          },
          {
            "Item": "Memory",
            "What the project says": "Remembers name, preferences and past chats on the device",
            "Limit": "Not tested by PromptQuorum"
          },
          {
            "Item": "Journal",
            "What the project says": "10 moods, photos, calendar, streaks, AI summaries (1.6)",
            "Limit": "Not a medical tool"
          },
          {
            "Item": "Language",
            "What the project says": "App Store lists English",
            "Limit": "Other languages not documented"
          },
          {
            "Item": "Avatars",
            "What the project says": "Optional premium feature, cloud processed",
            "Limit": "Only cloud feature, per policy"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The maker says Colloqio collects no data and keeps conversations on the device.** PromptQuorum read the privacy policy and the terms (both last updated December 2025) on 22 December 2026 and did not inspect network traffic."
        ],
        "items": [
          "The policy says conversations, memories and personal details never leave the device, that no account is needed and that there are no advertising networks or analytics trackers; the App Store privacy label says the developer does not collect any data from the app.",
          "The policy adds that anonymized crash reports may be collected and that they contain no personal data or conversation content.",
          "For avatar generation, the policy says only the selected style preferences are sent to the maker's cloud servers and that generated images are deleted from the servers after delivery.",
          "The policy says data sits in encrypted local storage and that deleting the app removes it permanently, with no backup; keep that in mind for journal entries.",
          "The terms name no company, address or country: the governing law is \"the jurisdiction in which we operate\"."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Colloqio vs. Alternatives",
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
            "Tool": "Colloqio",
            "Pick it when": "You want a companion chat with memory and a mood journal and accept an app with no update since 23 January 2026",
            "Price": "Free; in-app purchases"
          },
          {
            "Tool": "[Frankly AI](/power-local-llm/frankly-ai-review)",
            "Pick it when": "You want an iPhone chat app with downloadable models and task personas",
            "Price": "Free; in-app purchases"
          },
          {
            "Tool": "[Lekh AI](/power-local-llm/lekh-ai-review)",
            "Pick it when": "You want chat, image tools and a local server in one app",
            "Price": "Free; in-app purchases"
          },
          {
            "Tool": "[Locally AI](/power-local-llm/locally-ai-review)",
            "Pick it when": "You want a free on-device chat app that also runs on Mac",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Colloqio free?",
            "a": "The App Store lists Colloqio as free to download, with in-app purchases: Premium for $2.99 per month or $29.99 per year, and 10 avatar generations for $1.99, as read on 22 December 2026. The maker's website calls the core companion free and says avatars are the only premium feature, without a price, so check the paywall inside the app."
          },
          {
            "q": "Is Colloqio still maintained?",
            "a": "The App Store shows version 1.6 from 23 January 2026 and no later update, so it may be unmaintained. The maker's blog lists posts until 21 February 2026. Check that the app works on your iOS version and that the maker still answers before relying on it."
          },
          {
            "q": "Does Colloqio work offline?",
            "a": "The maker says it works completely offline after a one-time model download of about 2 GB. PromptQuorum did not test this."
          },
          {
            "q": "Is Colloqio a mental health app?",
            "a": "No. The maker's terms say the AI is not a substitute for professional help and should not be relied on for medical advice. The release notes describe the Journal as a way to reflect on your day and track your mood, which is not medical care. In a crisis, contact emergency services or a helpline."
          },
          {
            "q": "Is Colloqio open source?",
            "a": "No source repository was found, and the terms forbid extracting or repurposing the AI model."
          },
          {
            "q": "Is there a Mac or Android version?",
            "a": "The listing covers iPhone and iPad and marks the app \"Not verified for macOS\". No Android version was found."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "**Warning: Colloqio has had no update since 23 January 2026 (version 1.6), so it may be unmaintained; check before relying on it.** If that is acceptable, it suits iPhone and iPad owners who want a companion chat and mood journal that, according to the maker, stay on the device, in a closed-source, English-only app that is free to download with in-app purchases.",
          "The reservations: the app may be unmaintained, the model is not named, the website and the App Store describe the premium features differently, the maker names no company or country, and PromptQuorum did not test any feature."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[App Store listing](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665) — version 1.6, update date, price, in-app purchases, requirements and release notes.",
          "[colloqio.app](https://colloqio.app) — maker website.",
          "[FAQ](https://colloqio.app/faq.html) — model download size, offline use and data statements.",
          "[Privacy policy](https://colloqio.app/privacy.html) — data handling, crash reports and avatar generation.",
          "[Terms](https://colloqio.app/terms.html) — terms of service, limitations and governing law."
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
    "heroImage": "/images/colloqio-review-hero-de.webp",
    "title": "Colloqio Test: KI-Begleiter und Stimmungstagebuch auf dem Gerät für iPhone und iPad",
    "seoTitle": "Colloqio Test: Offline-KI-Begleiter für iPhone, iPad",
    "intro": "Colloqio ist eine App für iPhone und iPad, die der Hersteller als privaten KI-Begleiter beschreibt, der auf dem Gerät läuft, mit Gedächtnis und seit Version 1.6 mit einem Stimmungstagebuch. Sie ist kostenlos ladbar, hat In-App-Käufe und ist nicht quelloffen; der App Store zeigt kein Update seit dem 23. Januar 2026. Dieser Test behandelt Anforderungen, Preise, Datenschutz und diese Wartungswarnung.",
    "metaDescription": "KI-Begleiter für iPhone und iPad mit Gedächtnis und Stimmungstagebuch auf dem Gerät. Gratis mit In-App-Käufen; kein aktuelles Update. Datenschutz und Grenzen geprüft.",
    "twitterDescription": "Colloqio im Test: KI-Begleiter und Tagebuch auf dem Gerät für iPhone und iPad. Quellen geprüft, nicht praktisch getestet, kein Update seit Version 1.6.",
    "audience": "Menschen mit iPhone oder iPad, die einen KI-Begleiter oder ein Tagebuch ohne Konto wollen, dessen Unterhaltungen auf dem Gerät bleiben, und die vor der Installation Anforderungen, Preisangaben, Datenschutzaussagen und den Wartungsstand kennen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "colloqio review",
    "targetKeywords": [
      "colloqio test",
      "colloqio app",
      "colloqio ki begleiter",
      "colloqio offline ki",
      "colloqio datenschutz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Colloqio ist eine KI-Begleiter-App für iPhone und iPad, die laut Hersteller ihr Chat-Modell auf dem Gerät ausführt und nach einem einmaligen Modell-Download von etwa 2 GB offline funktioniert.** Der App Store zeigt kein Update seit dem 23. Januar 2026 (Version 1.6); die App könnte daher nicht mehr gepflegt werden. Prüfen Sie das, bevor Sie sich darauf verlassen. Die App ist nicht quelloffen und kostenlos ladbar, mit In-App-Käufen. Der Test beruht auf dem App-Store-Eintrag und der Website des Herstellers, nicht auf praktischem Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt Colloqio seine KI auf meinem iPhone aus?",
        "answer": "Laut Hersteller ja: Die Datenschutzerklärung sagt, dass Unterhaltungen nach einem einmaligen Modell-Download von etwa 2 GB auf dem Gerät stattfinden und fürs Chatten kein Internet nötig ist; nur die optionale Premium-Avatarerstellung nutzt die Cloud-Server des Herstellers. Das Modell selbst wird in den gelesenen Quellen nicht genannt, und das letzte App-Store-Update war am 23. Januar 2026.",
        "bullets": [
          "Kostenlos ladbar; der App Store nennt In-App-Käufe, darunter Premium für 2,99 $ pro Monat oder 29,99 $ pro Jahr sowie 10 Avatar-Erstellungen für 1,99 $.",
          "Benötigt iOS oder iPadOS 18.6 oder neuer; die App ist vor dem Modell-Download 25,3 MB groß.",
          "Gelesene aktuelle Version: 1.6, aktualisiert am 23. Januar 2026. Seitdem kein Update, die App könnte nicht mehr gepflegt werden."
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
        "label": "Colloqio holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-colloqio"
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
            "text": "Colloqio ist ein KI-Begleiter für iPhone und iPad, der laut Hersteller mit Gedächtnis chattet und auf dem Gerät ein Stimmungstagebuch führt, doch der App Store zeigt kein Update seit dem 23. Januar 2026."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren eine kleine App, laden dann einmalig ein Modell von etwa 2 GB herunter und chatten mit einem Begleiter, der sich laut Hersteller an Ihren Namen, Ihre Vorlieben und frühere Gespräche erinnert. Version 1.6 brachte ein Tagebuch mit Stimmungserfassung, Foto-Erinnerungen und Tageszusammenfassungen. Seit dem 23. Januar 2026 gab es kein Update; die App könnte nicht mehr gepflegt werden."
          }
        ],
        "items": [
          "Kosten: kostenlos ladbar; der App Store nennt In-App-Käufe (Premium 2,99 $ pro Monat oder 29,99 $ pro Jahr, 10 Avatar-Erstellungen 1,99 $).",
          "Lokal: Laut Hersteller läuft die KI nach einem einmaligen Download von etwa 2 GB auf dem Gerät; nur die optionale Avatar-Erstellung nutzt Cloud-Server.",
          "Anforderungen: iOS oder iPadOS 18.6 oder neuer; laut Hersteller belegen App und Modell etwa 2 bis 3 GB Speicher.",
          "Nicht quelloffen; im App Store nur auf Englisch; der Hersteller nennt weder Firma noch Adresse noch Land.",
          "Gelesene aktuelle Version: 1.6, aktualisiert am 23. Januar 2026."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Kein Update seit dem 23. Januar 2026 (Version 1.6 im App Store). Colloqio könnte nicht mehr gepflegt werden: Prüfen Sie, ob die App auf Ihrer iOS-Version noch funktioniert und der Hersteller noch antwortet, bevor Sie sich darauf verlassen."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Colloqio bekommen",
        "content": [
          "**Colloqio gibt es im App Store für iPhone und iPad.** Es wurde weder ein Quellcode-Repository noch eine Android-Version noch ein Eintrag im Mac App Store gefunden; der Eintrag vermerkt „Not verified for macOS“."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "App Store",
            "Link": "[Colloqio im App Store](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665)"
          },
          {
            "Angebot": "Website",
            "Link": "[colloqio.app](https://colloqio.app)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung von Colloqio](https://colloqio.app/privacy.html)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen von Colloqio](https://colloqio.app/terms.html)"
          },
          {
            "Angebot": "FAQ",
            "Link": "[FAQ von Colloqio](https://colloqio.app/faq.html)"
          }
        ],
        "note": "Der App Store führt die App als „AI Companion Colloqio Chat Bot“ des Anbieters Daniel Spencer (Copyright DSDevelopment 2026); die Website nennt nur Colloqio, keine Firma und keine Adresse."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Colloqio"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Colloqio": "1.6"
          },
          {
            "Merkmal": "Aktualisiert",
            "Colloqio": "23. Januar 2026"
          },
          {
            "Merkmal": "Wartung",
            "Colloqio": "Kein Update seit 23. Januar 2026; möglicherweise nicht mehr gepflegt"
          },
          {
            "Merkmal": "Lizenz",
            "Colloqio": "Nicht quelloffen"
          },
          {
            "Merkmal": "Plattform",
            "Colloqio": "iPhone und iPad (iOS 18.6+)"
          },
          {
            "Merkmal": "Preis",
            "Colloqio": "Kostenlos; In-App-Käufe"
          },
          {
            "Merkmal": "Lokales Modell",
            "Colloqio": "Einmal geladen, etwa 2 GB"
          },
          {
            "Merkmal": "Sprache",
            "Colloqio": "Englisch (App Store)"
          },
          {
            "Merkmal": "Anbieter",
            "Colloqio": "Daniel Spencer (App Store)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-colloqio",
        "title": "Was Colloqio kann",
        "content": [
          "**Colloqio ist laut Hersteller ein Chat-Begleiter, dessen Gedächtnis auf dem Telefon bleibt.** Die Website sagt, die App merke sich Ihren Namen, Ihre Vorlieben, Interessen und früheren Gespräche, brauche kein Konto und funktioniere nach dem Modell-Download offline.",
          "**Version 1.6 brachte ein Tagebuch.** Laut Versionshinweisen chatten Sie in einem eigenen Bereich über Ihren Tag, wählen eine von 10 Stimmungen (der Begleiter schlägt vor, wie Sie sich fühlen könnten), fügen Fotos als Erinnerungen hinzu, blättern in einem Kalender mit Stimmungsanzeigen, führen eine Serie und erhalten KI-generierte Tageszusammenfassungen. Version 1.5 ergänzte ein Hinweisfenster, das prüft, ob das Gerät genug Speicher hat, um die lokale KI zu laden.",
          "**Die optionale Premium-Avatarerstellung ist die einzige Funktion, die laut Datenschutzerklärung Cloud-Server nutzt.** Der App Store nennt zusätzlich Premium-Abos, während die Website sagt, Avatare seien die einzige Premium-Funktion, und keinen Preis nennt; die beiden Quellen stimmen also nicht ganz überein."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Colloqio ist keine medizinische oder psychologische Versorgung. Laut den Nutzungsbedingungen des Herstellers soll man sich bei medizinischen, rechtlichen, finanziellen oder fachlichen Fragen nicht auf die KI verlassen, und die App ist nicht für Notfälle gedacht; wenden Sie sich in einer Krise an den örtlichen Notruf oder eine Beratungsstelle. Dieser Test ist kein medizinischer Rat."
          }
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "KI und Grenzen",
        "content": [
          "**Colloqio lädt laut Hersteller ein KI-Modell in die App und führt es auf dem Gerät aus.** Die gelesenen Quellen nennen weder das Modell noch dessen Parameterzahl oder Lizenz."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt",
          "Grenze"
        ],
        "rows": [
          {
            "Punkt": "Modell",
            "Laut Projekt": "Einmaliger Download von etwa 2 GB; fürs Chatten kein Internet nötig",
            "Grenze": "Modell nicht genannt"
          },
          {
            "Punkt": "Hardware",
            "Laut Projekt": "Nutzt Neural Engine und Metal; 1.5 ergänzt Hinweis bei knappem Speicher",
            "Grenze": "Kein RAM-Minimum genannt"
          },
          {
            "Punkt": "Gedächtnis",
            "Laut Projekt": "Merkt sich Namen, Vorlieben und frühere Chats auf dem Gerät",
            "Grenze": "Von PromptQuorum nicht getestet"
          },
          {
            "Punkt": "Tagebuch",
            "Laut Projekt": "10 Stimmungen, Fotos, Kalender, Serien, KI-Zusammenfassungen (1.6)",
            "Grenze": "Kein medizinisches Werkzeug"
          },
          {
            "Punkt": "Sprache",
            "Laut Projekt": "App Store nennt Englisch",
            "Grenze": "Andere Sprachen nicht dokumentiert"
          },
          {
            "Punkt": "Avatare",
            "Laut Projekt": "Optionale Premium-Funktion, in der Cloud berechnet",
            "Grenze": "Laut Erklärung einzige Cloud-Funktion"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Hersteller erhebt Colloqio keine Daten und hält Unterhaltungen auf dem Gerät.** PromptQuorum hat die Datenschutzerklärung und die Nutzungsbedingungen (beide zuletzt im Dezember 2025 aktualisiert) am 22. Dezember 2026 gelesen und den Netzwerkverkehr nicht geprüft."
        ],
        "items": [
          "Die Erklärung sagt, Unterhaltungen, Erinnerungen und persönliche Angaben verlassen das Gerät nie, es sei kein Konto nötig und es gebe weder Werbenetzwerke noch Analyse-Tracker; das Datenschutzlabel im App Store besagt, der Entwickler erhebe keine Daten aus der App.",
          "Die Erklärung ergänzt, dass anonymisierte Absturzberichte erhoben werden können und diese weder personenbezogene Daten noch Gesprächsinhalte enthalten.",
          "Für die Avatarerstellung werden laut Erklärung nur die gewählten Stilpräferenzen an die Cloud-Server des Herstellers gesendet; erzeugte Bilder werden nach der Auslieferung von den Servern gelöscht.",
          "Laut Erklärung liegen die Daten in verschlüsseltem lokalem Speicher, und das Löschen der App entfernt sie dauerhaft, ohne Backup; denken Sie daran bei Tagebucheinträgen.",
          "Die Bedingungen nennen weder Firma noch Adresse noch Land: Anwendbares Recht ist „the jurisdiction in which we operate“."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Colloqio im Vergleich",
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
            "Tool": "Colloqio",
            "Wählen, wenn": "Sie wollen einen Begleiter-Chat mit Gedächtnis und Stimmungstagebuch und akzeptieren eine App ohne Update seit dem 23. Januar 2026",
            "Preis": "Kostenlos; In-App-Käufe"
          },
          {
            "Tool": "[Frankly AI](/de/power-local-llm/frankly-ai-review)",
            "Wählen, wenn": "Sie wollen eine iPhone-Chat-App mit ladbaren Modellen und Aufgaben-Personas",
            "Preis": "Kostenlos; In-App-Käufe"
          },
          {
            "Tool": "[Lekh AI](/de/power-local-llm/lekh-ai-review)",
            "Wählen, wenn": "Sie wollen Chat, Bildwerkzeuge und lokalen Server in einer App",
            "Preis": "Kostenlos; In-App-Käufe"
          },
          {
            "Tool": "[Locally AI](/de/power-local-llm/locally-ai-review)",
            "Wählen, wenn": "Sie wollen eine kostenlose On-Device-Chat-App, die auch auf dem Mac läuft",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Colloqio kostenlos?",
            "a": "Der App Store führt Colloqio als kostenlos ladbar, mit In-App-Käufen: Premium für 2,99 $ pro Monat oder 29,99 $ pro Jahr sowie 10 Avatar-Erstellungen für 1,99 $ (Stand 22. Dezember 2026). Preise in US-Dollar; die Preise in Deutschland können abweichen. Die Website des Herstellers nennt den Kern des Begleiters kostenlos und Avatare die einzige Premium-Funktion, ohne Preis; prüfen Sie daher die Bezahlschranke in der App."
          },
          {
            "q": "Wird Colloqio noch gepflegt?",
            "a": "Der App Store zeigt Version 1.6 vom 23. Januar 2026 und kein späteres Update; die App könnte daher nicht mehr gepflegt werden. Der Blog des Herstellers listet Beiträge bis zum 21. Februar 2026. Prüfen Sie, ob die App auf Ihrer iOS-Version läuft und der Hersteller noch antwortet, bevor Sie sich darauf verlassen."
          },
          {
            "q": "Funktioniert Colloqio offline?",
            "a": "Laut Hersteller funktioniert die App nach einem einmaligen Modell-Download von etwa 2 GB vollständig offline. PromptQuorum hat das nicht getestet."
          },
          {
            "q": "Ist Colloqio eine App für psychische Gesundheit?",
            "a": "Nein. Laut den Nutzungsbedingungen des Herstellers ersetzt die KI keine professionelle Hilfe, und man soll sich nicht auf sie für medizinische Ratschläge verlassen. Die Versionshinweise beschreiben das Tagebuch als Weg, den Tag zu reflektieren und die Stimmung zu verfolgen; das ist keine medizinische Versorgung. In einer Krise wenden Sie sich an den Notruf oder eine Beratungsstelle."
          },
          {
            "q": "Ist Colloqio quelloffen?",
            "a": "Es wurde kein Repository gefunden, und die Bedingungen verbieten, das KI-Modell zu extrahieren oder anderweitig zu verwenden."
          },
          {
            "q": "Gibt es eine Mac- oder Android-Version?",
            "a": "Der Eintrag gilt für iPhone und iPad und vermerkt „Not verified for macOS“. Eine Android-Version wurde nicht gefunden."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "**Warnung: Colloqio hat seit dem 23. Januar 2026 (Version 1.6) kein Update erhalten und könnte nicht mehr gepflegt werden; prüfen Sie das, bevor Sie sich darauf verlassen.** Wenn das akzeptabel ist, passt die App zu Menschen mit iPhone oder iPad, die einen Begleiter-Chat und ein Stimmungstagebuch wollen, die laut Hersteller auf dem Gerät bleiben, in einer nicht quelloffenen, nur englischen App, die kostenlos ladbar ist und In-App-Käufe hat.",
          "Die Vorbehalte: Die App wird möglicherweise nicht mehr gepflegt, das Modell wird nicht genannt, Website und App Store beschreiben die Premium-Funktionen unterschiedlich, der Hersteller nennt weder Firma noch Land, und PromptQuorum hat keine Funktion getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[App-Store-Eintrag](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665) — Version 1.6, Update-Datum, Preis, In-App-Käufe, Anforderungen und Versionshinweise.",
          "[colloqio.app](https://colloqio.app) — Website des Herstellers.",
          "[FAQ](https://colloqio.app/faq.html) — Größe des Modell-Downloads, Offline-Nutzung und Datenaussagen.",
          "[Datenschutzerklärung](https://colloqio.app/privacy.html) — Datenverarbeitung, Absturzberichte und Avatarerstellung.",
          "[Nutzungsbedingungen](https://colloqio.app/terms.html) — Nutzungsbedingungen, Haftungsgrenzen und anwendbares Recht."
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
    "heroImage": "/images/colloqio-review-hero-es.webp",
    "title": "Reseña de Colloqio: compañero de IA y diario de ánimo en el dispositivo para iPhone y iPad",
    "seoTitle": "Reseña de Colloqio: compañero de IA sin conexión en iPhone",
    "intro": "Colloqio es una app para iPhone y iPad que su creador describe como un compañero de IA privado que se ejecuta en el dispositivo, con memoria y, desde la versión 1.6, un diario de ánimo. Se descarga gratis, tiene compras integradas y es de código cerrado; la App Store no muestra ninguna actualización desde el 23 de enero de 2026. Esta reseña repasa los requisitos, los precios, la privacidad y esa advertencia de mantenimiento.",
    "metaDescription": "Compañero de IA para iPhone y iPad con memoria y diario de ánimo en el dispositivo. Gratis con compras integradas; sin actualizaciones recientes. Privacidad y límites revisados.",
    "twitterDescription": "Reseña de Colloqio: compañero de IA y diario en el dispositivo para iPhone y iPad. Fuentes revisadas, sin prueba práctica y sin actualización desde la versión 1.6.",
    "audience": "Personas con iPhone o iPad que quieren un compañero de IA o un diario que guarde las conversaciones en el dispositivo y sin cuenta, y que quieren conocer los requisitos, la redacción del precio, las afirmaciones de privacidad y el estado de mantenimiento antes de instalar.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "colloqio review",
    "targetKeywords": [
      "reseña colloqio",
      "colloqio app",
      "colloqio compañero ia",
      "colloqio ia sin conexión",
      "colloqio privacidad"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Colloqio es una app de compañero de IA para iPhone y iPad que, según su creador, ejecuta su modelo de chat en el dispositivo y funciona sin conexión tras una descarga única del modelo de unos 2 GB.** La App Store no muestra ninguna actualización desde el 23 de enero de 2026 (versión 1.6), así que puede estar abandonada: compruébalo antes de depender de ella. La app es de código cerrado y se descarga gratis, con compras integradas. Esta reseña se basa en la ficha de la App Store y en el sitio web del creador, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Colloqio ejecuta su IA en mi iPhone?",
        "answer": "Según el creador, sí: la política de privacidad dice que las conversaciones ocurren en el dispositivo tras una descarga única del modelo de unos 2 GB, sin internet para chatear; solo la generación opcional de avatares premium usa los servidores en la nube del creador. Las fuentes consultadas no nombran el modelo, y la última actualización en la App Store fue el 23 de enero de 2026.",
        "bullets": [
          "Se descarga gratis; la App Store lista compras integradas, entre ellas Premium a 2,99 $ al mes o 29,99 $ al año, y 10 generaciones de avatares a 1,99 $.",
          "Requiere iOS o iPadOS 18.6 o posterior; la app pesa 25,3 MB antes de descargar el modelo.",
          "Última versión consultada: 1.6, actualizada el 23 de enero de 2026. Sin actualizaciones desde entonces, puede estar abandonada."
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
        "label": "Obtener Colloqio",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-colloqio"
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
            "text": "Colloqio es un compañero de IA para iPhone y iPad que, según su creador, chatea con memoria y lleva un diario de ánimo en el dispositivo, pero la App Store no muestra ninguna actualización desde el 23 de enero de 2026."
          },
          {
            "type": "plain-terms",
            "text": "Instalas una app pequeña, descargas una sola vez un modelo de unos 2 GB y chateas con un compañero que, según el creador, recuerda tu nombre, tus preferencias y las conversaciones anteriores. La versión 1.6 añadió un diario con registro de ánimo, recuerdos con fotos y resúmenes del día. La app no se actualiza desde el 23 de enero de 2026, así que puede estar abandonada."
          }
        ],
        "items": [
          "Coste: se descarga gratis; la App Store lista compras integradas (Premium 2,99 $ al mes o 29,99 $ al año, 10 generaciones de avatares 1,99 $).",
          "Local: el creador afirma que la IA se ejecuta en el dispositivo tras una descarga única de unos 2 GB; solo la generación opcional de avatares usa servidores en la nube.",
          "Requisitos: iOS o iPadOS 18.6 o posterior; según el creador, la app y su modelo ocupan unos 2 a 3 GB.",
          "Código cerrado; en la App Store solo en inglés; el creador no indica empresa, dirección ni país.",
          "Última versión consultada: 1.6, actualizada el 23 de enero de 2026."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Sin actualizaciones desde el 23 de enero de 2026 (versión 1.6 en la App Store). Colloqio puede estar abandonada: comprueba que sigue funcionando con tu versión de iOS y que el creador sigue respondiendo antes de depender de ella."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Colloqio",
        "content": [
          "**Consigue Colloqio en la App Store para iPhone y iPad.** No se encontró repositorio de código, versión para Android ni ficha en la Mac App Store; la ficha marca la app como \"Not verified for macOS\"."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "App Store",
            "Enlace": "[Colloqio en la App Store](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665)"
          },
          {
            "Elemento": "Sitio web",
            "Enlace": "[colloqio.app](https://colloqio.app)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de Colloqio](https://colloqio.app/privacy.html)"
          },
          {
            "Elemento": "Términos",
            "Enlace": "[Términos de Colloqio](https://colloqio.app/terms.html)"
          },
          {
            "Elemento": "FAQ",
            "Enlace": "[FAQ de Colloqio](https://colloqio.app/faq.html)"
          }
        ],
        "note": "La App Store lista la app como \"AI Companion Colloqio Chat Bot\" del vendedor Daniel Spencer (copyright DSDevelopment 2026); el sitio web solo nombra Colloqio, sin empresa ni dirección."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Colloqio"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Colloqio": "1.6"
          },
          {
            "Atributo": "Actualizada",
            "Colloqio": "23 de enero de 2026"
          },
          {
            "Atributo": "Mantenimiento",
            "Colloqio": "Sin actualizaciones desde el 23 de enero de 2026; puede estar abandonada"
          },
          {
            "Atributo": "Licencia",
            "Colloqio": "Código cerrado"
          },
          {
            "Atributo": "Plataforma",
            "Colloqio": "iPhone y iPad (iOS 18.6+)"
          },
          {
            "Atributo": "Precio",
            "Colloqio": "Gratis; compras integradas"
          },
          {
            "Atributo": "Modelo local",
            "Colloqio": "Se descarga una vez, unos 2 GB"
          },
          {
            "Atributo": "Idioma",
            "Colloqio": "Inglés (App Store)"
          },
          {
            "Atributo": "Vendedor",
            "Colloqio": "Daniel Spencer (App Store)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-colloqio",
        "title": "Qué hace Colloqio",
        "content": [
          "**Colloqio es, según su creador, un compañero de chat cuya memoria se queda en el teléfono.** El sitio web dice que recuerda tu nombre, tus preferencias, tus intereses y las conversaciones anteriores, que no necesita cuenta y que funciona sin conexión tras descargar el modelo.",
          "**La versión 1.6 añadió un diario.** Según las notas de la versión, charlas sobre tu día en un espacio propio, eliges uno de 10 estados de ánimo (el compañero sugiere cómo puedes sentirte), añades fotos como recuerdos, consultas un calendario con indicadores de ánimo, mantienes una racha y recibes resúmenes del día generados por IA. La versión 1.5 añadió un aviso que comprueba si el dispositivo tiene memoria suficiente para cargar la IA local.",
          "**La generación opcional de avatares premium es la única función que, según la política de privacidad, usa servidores en la nube.** La App Store lista además suscripciones Premium, mientras que el sitio web dice que los avatares son la única función premium y no da precio, así que las dos fuentes no coinciden del todo."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Colloqio no es atención médica ni de salud mental. Los términos del creador indican que no hay que fiarse de la IA para consejos médicos, legales, financieros o profesionales y que no sirve para emergencias; en una crisis, contacta con los servicios de emergencia o una línea de ayuda de tu zona. Esta reseña no es asesoramiento médico."
          }
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA y límites",
        "content": [
          "**Colloqio descarga un modelo de IA en la app y lo ejecuta en el dispositivo, según el creador.** Las fuentes consultadas no nombran el modelo, su número de parámetros ni su licencia."
        ],
        "columns": [
          "Elemento",
          "Según el proyecto",
          "Límite"
        ],
        "rows": [
          {
            "Elemento": "Modelo",
            "Según el proyecto": "Descarga única de unos 2 GB; sin internet para chatear",
            "Límite": "Modelo sin nombrar"
          },
          {
            "Elemento": "Hardware",
            "Según el proyecto": "Usa Neural Engine y Metal; la 1.5 añade un aviso de poca memoria",
            "Límite": "Sin RAM mínima indicada"
          },
          {
            "Elemento": "Memoria",
            "Según el proyecto": "Recuerda nombre, preferencias y chats anteriores en el dispositivo",
            "Límite": "No probado por PromptQuorum"
          },
          {
            "Elemento": "Diario",
            "Según el proyecto": "10 estados de ánimo, fotos, calendario, rachas, resúmenes con IA (1.6)",
            "Límite": "No es una herramienta médica"
          },
          {
            "Elemento": "Idioma",
            "Según el proyecto": "La App Store indica inglés",
            "Límite": "Otros idiomas no documentados"
          },
          {
            "Elemento": "Avatares",
            "Según el proyecto": "Función premium opcional, procesada en la nube",
            "Límite": "Única función en la nube, según la política"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**El creador afirma que Colloqio no recopila datos y mantiene las conversaciones en el dispositivo.** PromptQuorum leyó la política de privacidad y los términos (ambos actualizados por última vez en diciembre de 2025) el 22 de diciembre de 2026 y no inspeccionó el tráfico de red."
        ],
        "items": [
          "La política dice que las conversaciones, los recuerdos y los datos personales nunca salen del dispositivo, que no hace falta cuenta y que no hay redes publicitarias ni rastreadores de analítica; la etiqueta de privacidad de la App Store indica que el desarrollador no recopila ningún dato de la app.",
          "La política añade que pueden recopilarse informes de fallos anonimizados y que no contienen datos personales ni contenido de las conversaciones.",
          "Para generar avatares, la política dice que solo se envían a los servidores en la nube del creador las preferencias de estilo elegidas y que las imágenes generadas se borran de los servidores tras la entrega.",
          "Según la política, los datos están en almacenamiento local cifrado y borrar la app los elimina de forma permanente, sin copia de seguridad; tenlo en cuenta para las entradas del diario.",
          "Los términos no nombran empresa, dirección ni país: la ley aplicable es \"the jurisdiction in which we operate\"."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Colloqio frente a alternativas",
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
            "Herramienta": "Colloqio",
            "Elígela cuando": "Quieres un chat de compañero con memoria y diario de ánimo y aceptas una app sin actualizaciones desde el 23 de enero de 2026",
            "Precio": "Gratis; compras integradas"
          },
          {
            "Herramienta": "[Frankly AI](/es/power-local-llm/frankly-ai-review)",
            "Elígela cuando": "Quieres una app de chat para iPhone con modelos descargables y personas por tarea",
            "Precio": "Gratis; compras integradas"
          },
          {
            "Herramienta": "[Lekh AI](/es/power-local-llm/lekh-ai-review)",
            "Elígela cuando": "Quieres chat, herramientas de imagen y un servidor local en una sola app",
            "Precio": "Gratis; compras integradas"
          },
          {
            "Herramienta": "[Locally AI](/es/power-local-llm/locally-ai-review)",
            "Elígela cuando": "Quieres una app de chat gratuita en el dispositivo que también funciona en Mac",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Colloqio es gratis?",
            "a": "La App Store lista Colloqio como descarga gratuita, con compras integradas: Premium a 2,99 $ al mes o 29,99 $ al año, y 10 generaciones de avatares a 1,99 $, según la consulta del 22 de diciembre de 2026. Los precios en tu país pueden variar según impuestos locales. El sitio web del creador dice que el compañero básico es gratis y que los avatares son la única función premium, sin precio; revisa el muro de pago dentro de la app."
          },
          {
            "q": "¿Colloqio sigue recibiendo mantenimiento?",
            "a": "La App Store muestra la versión 1.6 del 23 de enero de 2026 y ninguna actualización posterior, así que puede estar abandonada. El blog del creador lista entradas hasta el 21 de febrero de 2026. Comprueba que la app funciona con tu versión de iOS y que el creador sigue respondiendo antes de depender de ella."
          },
          {
            "q": "¿Colloqio funciona sin conexión?",
            "a": "El creador afirma que funciona totalmente sin conexión tras una descarga única del modelo de unos 2 GB. PromptQuorum no lo probó."
          },
          {
            "q": "¿Colloqio es una app de salud mental?",
            "a": "No. Los términos del creador dicen que la IA no sustituye la ayuda profesional y que no hay que fiarse de ella para consejos médicos. Las notas de la versión describen el diario como una forma de reflexionar sobre tu día y seguir tu estado de ánimo, lo que no es atención médica. En una crisis, contacta con los servicios de emergencia o una línea de ayuda."
          },
          {
            "q": "¿Colloqio es de código abierto?",
            "a": "No se encontró ningún repositorio, y los términos prohíben extraer o reutilizar el modelo de IA."
          },
          {
            "q": "¿Hay versión para Mac o Android?",
            "a": "La ficha cubre iPhone y iPad y marca la app como \"Not verified for macOS\". No se encontró versión para Android."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "**Advertencia: Colloqio no recibe actualizaciones desde el 23 de enero de 2026 (versión 1.6), así que puede estar abandonada; compruébalo antes de depender de ella.** Si eso es aceptable, encaja con quien tiene iPhone o iPad y quiere un chat de compañero y un diario de ánimo que, según el creador, se quedan en el dispositivo, en una app de código cerrado, solo en inglés, gratuita con compras integradas.",
          "Las reservas: la app puede estar abandonada, el modelo no se nombra, el sitio web y la App Store describen de forma distinta las funciones premium, el creador no indica empresa ni país, y PromptQuorum no probó ninguna función."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Ficha de la App Store](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665) — versión 1.6, fecha de actualización, precio, compras integradas, requisitos y notas de la versión.",
          "[colloqio.app](https://colloqio.app) — sitio web del creador.",
          "[FAQ](https://colloqio.app/faq.html) — tamaño de la descarga del modelo, uso sin conexión y declaraciones sobre datos.",
          "[Política de privacidad](https://colloqio.app/privacy.html) — tratamiento de datos, informes de fallos y generación de avatares.",
          "[Términos](https://colloqio.app/terms.html) — condiciones del servicio, limitaciones y ley aplicable."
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
    "heroImage": "/images/colloqio-review-hero-fr.webp",
    "title": "Test de Colloqio : compagnon IA et journal d’humeur sur l’appareil pour iPhone et iPad",
    "seoTitle": "Test de Colloqio : compagnon IA hors ligne sur iPhone",
    "intro": "Colloqio est une application pour iPhone et iPad que son éditeur décrit comme un compagnon IA privé fonctionnant sur l’appareil, avec une mémoire et, depuis la version 1.6, un journal d’humeur. Elle est gratuite à télécharger, propose des achats intégrés et n’est pas open source ; l’App Store n’affiche aucune mise à jour depuis le 23 janvier 2026. Ce test couvre la configuration requise, les prix, la confidentialité et cet avertissement de maintenance.",
    "metaDescription": "Compagnon IA pour iPhone et iPad avec mémoire et journal d’humeur sur l’appareil. Gratuit avec achats intégrés ; pas de mise à jour récente. Confidentialité et limites vérifiées.",
    "twitterDescription": "Test de Colloqio : compagnon IA et journal sur l’appareil pour iPhone et iPad. Sources vérifiées, non testé en pratique, aucune mise à jour depuis la version 1.6.",
    "audience": "Les utilisateurs d’iPhone et d’iPad qui veulent un compagnon IA ou un journal dont les conversations restent sur l’appareil, sans compte, et qui souhaitent connaître la configuration requise, la formulation du prix, les affirmations de confidentialité et l’état de maintenance avant d’installer.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "colloqio review",
    "targetKeywords": [
      "test colloqio",
      "colloqio application",
      "colloqio compagnon ia",
      "colloqio ia hors ligne",
      "colloqio confidentialité"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Colloqio est une application de compagnon IA pour iPhone et iPad qui, selon son éditeur, exécute son modèle de chat sur l’appareil et fonctionne hors ligne après un téléchargement unique du modèle d’environ 2 Go.** L’App Store n’affiche aucune mise à jour depuis le 23 janvier 2026 (version 1.6) ; elle peut donc ne plus être maintenue : vérifiez avant de vous y fier. L’application n’est pas open source et gratuite à télécharger, avec achats intégrés. Ce test repose sur la fiche de l’App Store et le site de l’éditeur, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "Colloqio exécute-t-il son IA sur mon iPhone ?",
        "answer": "Selon l’éditeur, oui : la politique de confidentialité indique que les conversations se déroulent sur l’appareil après un téléchargement unique du modèle d’environ 2 Go, sans Internet pour discuter ; seule la génération d’avatars premium, optionnelle, utilise les serveurs cloud de l’éditeur. Le modèle n’est pas nommé dans les sources lues, et la dernière mise à jour sur l’App Store date du 23 janvier 2026.",
        "bullets": [
          "Gratuit à télécharger ; l’App Store liste des achats intégrés, dont Premium à 2,99 $ par mois ou 29,99 $ par an, et 10 générations d’avatars à 1,99 $.",
          "Nécessite iOS ou iPadOS 18.6 ou version ultérieure ; l’application pèse 25,3 Mo avant le téléchargement du modèle.",
          "Dernière version lue : 1.6, mise à jour le 23 janvier 2026. Aucune mise à jour depuis, elle peut ne plus être maintenue."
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
        "label": "Obtenir Colloqio",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-colloqio"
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
            "text": "Colloqio est un compagnon IA pour iPhone et iPad qui, selon son éditeur, discute avec mémoire et tient un journal d’humeur sur l’appareil, mais l’App Store n’affiche aucune mise à jour depuis le 23 janvier 2026."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez une petite application, téléchargez une seule fois un modèle d’environ 2 Go et discutez avec un compagnon qui, selon l’éditeur, retient votre prénom, vos préférences et vos conversations passées. La version 1.6 a ajouté un journal avec suivi de l’humeur, souvenirs en photos et résumés de la journée. L’application n’a reçu aucune mise à jour depuis le 23 janvier 2026 ; elle peut ne plus être maintenue."
          }
        ],
        "items": [
          "Coût : gratuit à télécharger ; l’App Store liste des achats intégrés (Premium 2,99 $ par mois ou 29,99 $ par an, 10 générations d’avatars 1,99 $).",
          "Local : l’éditeur affirme que l’IA s’exécute sur l’appareil après un téléchargement unique d’environ 2 Go ; seule la génération d’avatars, optionnelle, utilise des serveurs cloud.",
          "Configuration : iOS ou iPadOS 18.6 ou version ultérieure ; selon l’éditeur, l’application et son modèle occupent environ 2 à 3 Go.",
          "Code fermé ; en anglais uniquement sur l’App Store ; l’éditeur n’indique ni société, ni adresse, ni pays.",
          "Dernière version lue : 1.6, mise à jour le 23 janvier 2026."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Aucune mise à jour depuis le 23 janvier 2026 (version 1.6 sur l’App Store). Colloqio peut ne plus être maintenue : vérifiez qu’elle fonctionne encore avec votre version d’iOS et que l’éditeur répond toujours avant de vous y fier."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Colloqio",
        "content": [
          "**Obtenez Colloqio sur l’App Store pour iPhone et iPad.** Aucun dépôt de code source, aucune version Android et aucune fiche sur le Mac App Store n’ont été trouvés ; la fiche indique « Not verified for macOS »."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "App Store",
            "Lien": "[Colloqio sur l’App Store](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665)"
          },
          {
            "Élément": "Site web",
            "Lien": "[colloqio.app](https://colloqio.app)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité de Colloqio](https://colloqio.app/privacy.html)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions d’utilisation de Colloqio](https://colloqio.app/terms.html)"
          },
          {
            "Élément": "FAQ",
            "Lien": "[FAQ de Colloqio](https://colloqio.app/faq.html)"
          }
        ],
        "note": "L’App Store liste l’application sous le nom « AI Companion Colloqio Chat Bot », vendeur Daniel Spencer (copyright DSDevelopment 2026) ; le site ne nomme que Colloqio, sans société ni adresse."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Colloqio"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Colloqio": "1.6"
          },
          {
            "Critère": "Mise à jour",
            "Colloqio": "23 janvier 2026"
          },
          {
            "Critère": "Maintenance",
            "Colloqio": "Aucune mise à jour depuis le 23 janvier 2026 ; peut ne plus être maintenue"
          },
          {
            "Critère": "Licence",
            "Colloqio": "Code fermé"
          },
          {
            "Critère": "Plateforme",
            "Colloqio": "iPhone et iPad (iOS 18.6+)"
          },
          {
            "Critère": "Prix",
            "Colloqio": "Gratuit ; achats intégrés"
          },
          {
            "Critère": "Modèle local",
            "Colloqio": "Téléchargé une fois, environ 2 Go"
          },
          {
            "Critère": "Langue",
            "Colloqio": "Anglais (App Store)"
          },
          {
            "Critère": "Vendeur",
            "Colloqio": "Daniel Spencer (App Store)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-colloqio",
        "title": "Ce que fait Colloqio",
        "content": [
          "**Colloqio est, selon son éditeur, un compagnon de chat dont la mémoire reste sur le téléphone.** Le site indique qu’il retient votre prénom, vos préférences, vos centres d’intérêt et vos conversations passées, qu’il ne demande aucun compte et qu’il fonctionne hors ligne après le téléchargement du modèle.",
          "**La version 1.6 a ajouté un journal.** D’après les notes de version, vous discutez de votre journée dans un espace dédié, choisissez parmi 10 humeurs (le compagnon suggère ce que vous pourriez ressentir), ajoutez des photos comme souvenirs, parcourez un calendrier avec indicateurs d’humeur, suivez une série de jours et recevez des résumés de la journée générés par l’IA. La version 1.5 a ajouté une fenêtre qui vérifie que l’appareil dispose d’assez de mémoire pour charger l’IA locale.",
          "**La génération d’avatars premium, optionnelle, est la seule fonction qui, selon la politique de confidentialité, utilise des serveurs cloud.** L’App Store liste aussi des abonnements Premium, alors que le site dit que les avatars sont la seule fonction premium et ne donne aucun prix ; les deux sources ne concordent donc pas tout à fait."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Colloqio n’est pas un soin médical ni de santé mentale. Les conditions de l’éditeur précisent qu’il ne faut pas se fier à l’IA pour des conseils médicaux, juridiques, financiers ou professionnels et qu’elle n’est pas faite pour les urgences ; en cas de crise, contactez les services d’urgence ou une ligne d’écoute. Ce test ne constitue pas un avis médical."
          }
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA et limites",
        "content": [
          "**Colloqio télécharge un modèle d’IA dans l’application et l’exécute sur l’appareil, selon l’éditeur.** Les sources lues ne nomment ni le modèle, ni son nombre de paramètres, ni sa licence."
        ],
        "columns": [
          "Élément",
          "Selon le projet",
          "Limite"
        ],
        "rows": [
          {
            "Élément": "Modèle",
            "Selon le projet": "Téléchargement unique d’environ 2 Go ; pas d’Internet pour discuter",
            "Limite": "Modèle non nommé"
          },
          {
            "Élément": "Matériel",
            "Selon le projet": "Utilise le Neural Engine et Metal ; la 1.5 ajoute une alerte de mémoire faible",
            "Limite": "Aucune RAM minimale indiquée"
          },
          {
            "Élément": "Mémoire",
            "Selon le projet": "Retient prénom, préférences et discussions passées sur l’appareil",
            "Limite": "Non testé par PromptQuorum"
          },
          {
            "Élément": "Journal",
            "Selon le projet": "10 humeurs, photos, calendrier, séries, résumés par IA (1.6)",
            "Limite": "Pas un outil médical"
          },
          {
            "Élément": "Langue",
            "Selon le projet": "L’App Store indique l’anglais",
            "Limite": "Autres langues non documentées"
          },
          {
            "Élément": "Avatars",
            "Selon le projet": "Fonction premium optionnelle, traitée dans le cloud",
            "Limite": "Seule fonction cloud, selon la politique"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**L’éditeur affirme que Colloqio ne collecte aucune donnée et garde les conversations sur l’appareil.** PromptQuorum a lu la politique de confidentialité et les conditions (toutes deux mises à jour en décembre 2025) le 22 décembre 2026 et n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "La politique indique que les conversations, les souvenirs et les données personnelles ne quittent jamais l’appareil, qu’aucun compte n’est nécessaire et qu’il n’y a ni réseau publicitaire ni outil d’analyse ; l’étiquette de confidentialité de l’App Store indique que le développeur ne collecte aucune donnée de l’application.",
          "La politique ajoute que des rapports de plantage anonymisés peuvent être collectés et qu’ils ne contiennent ni données personnelles ni contenu de conversation.",
          "Pour la génération d’avatars, la politique indique que seules les préférences de style choisies sont envoyées aux serveurs cloud de l’éditeur et que les images générées sont supprimées des serveurs après livraison.",
          "Selon la politique, les données sont stockées localement de façon chiffrée et supprimer l’application les efface définitivement, sans sauvegarde ; gardez-le en tête pour les entrées du journal.",
          "Les conditions ne nomment ni société, ni adresse, ni pays : le droit applicable est « the jurisdiction in which we operate »."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Colloqio face aux alternatives",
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
            "Outil": "Colloqio",
            "À choisir si": "Vous voulez un chat de compagnon avec mémoire et journal d’humeur et acceptez une application sans mise à jour depuis le 23 janvier 2026",
            "Prix": "Gratuit ; achats intégrés"
          },
          {
            "Outil": "[Frankly AI](/fr/power-local-llm/frankly-ai-review)",
            "À choisir si": "Vous voulez une application de chat pour iPhone avec modèles téléchargeables et personas par tâche",
            "Prix": "Gratuit ; achats intégrés"
          },
          {
            "Outil": "[Lekh AI](/fr/power-local-llm/lekh-ai-review)",
            "À choisir si": "Vous voulez chat, outils d’image et serveur local dans une seule application",
            "Prix": "Gratuit ; achats intégrés"
          },
          {
            "Outil": "[Locally AI](/fr/power-local-llm/locally-ai-review)",
            "À choisir si": "Vous voulez une application de chat gratuite sur l’appareil, aussi disponible sur Mac",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Colloqio est-il gratuit ?",
            "a": "L’App Store liste Colloqio comme gratuit à télécharger, avec achats intégrés : Premium à 2,99 $ par mois ou 29,99 $ par an, et 10 générations d’avatars à 1,99 $, au 22 décembre 2026. Prix en dollars US ; les prix en France peuvent varier. Le site de l’éditeur présente le compagnon de base comme gratuit et les avatars comme seule fonction premium, sans prix ; vérifiez donc l’écran d’achat dans l’application."
          },
          {
            "q": "Colloqio est-il encore maintenu ?",
            "a": "L’App Store affiche la version 1.6 du 23 janvier 2026 et aucune mise à jour ultérieure ; l’application peut donc ne plus être maintenue. Le blog de l’éditeur liste des articles jusqu’au 21 février 2026. Vérifiez que l’application fonctionne avec votre version d’iOS et que l’éditeur répond toujours avant de vous y fier."
          },
          {
            "q": "Colloqio fonctionne-t-il hors ligne ?",
            "a": "Selon l’éditeur, il fonctionne entièrement hors ligne après un téléchargement unique du modèle d’environ 2 Go. PromptQuorum ne l’a pas testé."
          },
          {
            "q": "Colloqio est-il une application de santé mentale ?",
            "a": "Non. Les conditions de l’éditeur indiquent que l’IA ne remplace pas une aide professionnelle et qu’il ne faut pas s’y fier pour des conseils médicaux. Les notes de version décrivent le journal comme un moyen de réfléchir à sa journée et de suivre son humeur, ce qui n’est pas un soin médical. En cas de crise, contactez les services d’urgence ou une ligne d’écoute."
          },
          {
            "q": "Colloqio est-il open source ?",
            "a": "Aucun dépôt de code source n’a été trouvé, et les conditions interdisent d’extraire ou de réutiliser le modèle d’IA."
          },
          {
            "q": "Existe-t-il une version Mac ou Android ?",
            "a": "La fiche couvre l’iPhone et l’iPad et indique « Not verified for macOS ». Aucune version Android n’a été trouvée."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "**Avertissement : Colloqio n’a reçu aucune mise à jour depuis le 23 janvier 2026 (version 1.6) et peut ne plus être maintenue ; vérifiez avant de vous y fier.** Si cela vous convient, elle s’adresse aux utilisateurs d’iPhone et d’iPad qui veulent un chat de compagnon et un journal d’humeur qui, selon l’éditeur, restent sur l’appareil, dans une application à code fermé, en anglais uniquement, gratuite avec achats intégrés.",
          "Les réserves : l’application peut ne plus être maintenue, le modèle n’est pas nommé, le site et l’App Store décrivent différemment les fonctions premium, l’éditeur n’indique ni société ni pays, et PromptQuorum n’a testé aucune fonction."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Fiche de l’App Store](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665) — version 1.6, date de mise à jour, prix, achats intégrés, configuration requise et notes de version.",
          "[colloqio.app](https://colloqio.app) — site de l’éditeur.",
          "[FAQ](https://colloqio.app/faq.html) — taille du téléchargement du modèle, usage hors ligne et déclarations sur les données.",
          "[Politique de confidentialité](https://colloqio.app/privacy.html) — traitement des données, rapports de plantage et génération d’avatars.",
          "[Conditions](https://colloqio.app/terms.html) — conditions d’utilisation, limitations et droit applicable."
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
    "heroImage": "/images/colloqio-review-hero-ja.webp",
    "title": "Colloqioレビュー：iPhone・iPad向け、端末内で動くAIコンパニオンと気分ジャーナル",
    "seoTitle": "Colloqioレビュー：iPhone向けオフラインAIコンパニオン",
    "intro": "Colloqioは、提供元が端末内で動くプライベートなAIコンパニオンと説明するiPhone・iPad向けアプリで、記憶機能とバージョン1.6で追加された気分ジャーナルを備えます。無料でダウンロードでき、アプリ内課金があり、ソースは非公開です。App Storeでは2026年1月23日以降の更新が表示されていません。このレビューでは、動作要件、価格、プライバシー、そしてこの保守状況の警告を扱います。",
    "metaDescription": "Colloqioは記憶機能と気分ジャーナルを備え、端末内で動くiPhone・iPad向けAIコンパニオンです。無料（アプリ内課金あり）。最近の更新なし。プライバシーと制約を確認しました。",
    "twitterDescription": "Colloqioレビュー：iPhone・iPad向けの端末内AIコンパニオンとジャーナル。情報源を確認、実機テストなし、バージョン1.6以降の更新なし。",
    "audience": "アカウントなしで、会話が端末内にとどまるAIコンパニオンやジャーナルを使いたいiPhone・iPadユーザーで、インストール前に動作要件、価格の表記、プライバシーに関する主張、保守状況を知りたい方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "colloqio review",
    "targetKeywords": [
      "colloqio レビュー",
      "colloqio アプリ",
      "colloqio AIコンパニオン",
      "colloqio オフラインAI",
      "colloqio プライバシー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Colloqioは、提供元によれば、チャットモデルを端末内で実行し、約2 GBのモデルを一度ダウンロードした後はオフラインで動作するiPhone・iPad向けAIコンパニオンアプリです。**App Storeでは2026年1月23日（バージョン1.6）以降の更新が表示されておらず、メンテナンスされていない可能性があります。利用前にご自身で確認してください。アプリはソース非公開で、無料でダウンロードでき、アプリ内課金があります。このレビューはApp Storeの掲載情報と提供元のウェブサイトに基づいており、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "ColloqioはiPhone上でAIを実行しますか？",
        "answer": "提供元によれば、はい。プライバシーポリシーは、約2 GBのモデルを一度ダウンロードした後は会話が端末内で行われ、チャットにインターネットは不要だと述べています。提供元のクラウドサーバーを使うのは、任意のプレミアムのアバター生成だけです。読んだ情報源にはモデル名の記載がなく、App Storeでの最終更新は2026年1月23日です。",
        "bullets": [
          "無料でダウンロードできます。App Storeにはアプリ内課金があり、Premiumは月額$2.99または年額$29.99、アバター生成10回は$1.99と表示されています。",
          "iOSまたはiPadOS 18.6以降が必要です。モデルのダウンロード前のアプリサイズは25.3 MBです。",
          "確認した最新バージョン：1.6（2026年1月23日更新）。それ以降の更新はなく、メンテナンスされていない可能性があります。"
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
        "label": "Colloqioの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-colloqio"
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
            "text": "Colloqioは、提供元によれば記憶付きのチャットと気分ジャーナルを端末内で提供するiPhone・iPad向けAIコンパニオンですが、App Storeでは2026年1月23日以降の更新が表示されていません。"
          },
          {
            "type": "plain-terms",
            "text": "小さなアプリをインストールし、約2 GBのモデルを一度ダウンロードすると、提供元によれば名前や好み、過去の会話を覚えているコンパニオンとチャットできます。バージョン1.6では、気分の記録、写真の思い出、1日の要約を備えたジャーナルが加わりました。2026年1月23日以降は更新がなく、メンテナンスされていない可能性があります。"
          }
        ],
        "items": [
          "費用：無料でダウンロードできます。App Storeにはアプリ内課金があります（Premium月額$2.99または年額$29.99、アバター生成10回$1.99）。",
          "ローカル動作：提供元によれば、約2 GBを一度ダウンロードした後はAIが端末内で動作します。クラウドサーバーを使うのは任意のアバター生成だけです。",
          "動作要件：iOSまたはiPadOS 18.6以降。提供元によれば、アプリとモデルで約2〜3 GBのストレージを使います。",
          "ソース非公開。App Storeでは英語のみ。提供元は会社名、住所、国を明記していません。",
          "確認した最新バージョン：1.6（2026年1月23日更新）。"
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "2026年1月23日（App Storeのバージョン1.6）以降、更新がありません。Colloqioはメンテナンスされていない可能性があります。利用前に、お使いのiOSで動作するか、提供元がまだ応答しているかを確認してください。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Colloqioを入手する",
        "content": [
          "**ColloqioはiPhone・iPad向けにApp Storeで入手できます。**ソースコードのリポジトリ、Android版、Mac App Storeの掲載は見つかりませんでした。掲載情報には「Not verified for macOS」と記載されています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "App Store",
            "リンク": "[App StoreのColloqio](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665)"
          },
          {
            "項目": "ウェブサイト",
            "リンク": "[colloqio.app](https://colloqio.app)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Colloqioのプライバシーポリシー](https://colloqio.app/privacy.html)"
          },
          {
            "項目": "利用規約",
            "リンク": "[Colloqioの利用規約](https://colloqio.app/terms.html)"
          },
          {
            "項目": "FAQ",
            "リンク": "[ColloqioのFAQ](https://colloqio.app/faq.html)"
          }
        ],
        "note": "App Storeでは「AI Companion Colloqio Chat Bot」として、販売元Daniel Spencer（著作権表記DSDevelopment 2026）で掲載されています。ウェブサイトにはColloqioの名前だけがあり、会社名や住所はありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Colloqio"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Colloqio": "1.6"
          },
          {
            "項目": "更新日",
            "Colloqio": "2026年1月23日"
          },
          {
            "項目": "保守状況",
            "Colloqio": "2026年1月23日以降の更新なし。メンテナンスされていない可能性あり"
          },
          {
            "項目": "ライセンス",
            "Colloqio": "ソース非公開"
          },
          {
            "項目": "対応",
            "Colloqio": "iPhone・iPad（iOS 18.6以降）"
          },
          {
            "項目": "価格",
            "Colloqio": "無料（アプリ内課金あり）"
          },
          {
            "項目": "ローカルモデル",
            "Colloqio": "一度ダウンロード、約2 GB"
          },
          {
            "項目": "言語",
            "Colloqio": "英語（App Store）"
          },
          {
            "項目": "販売元",
            "Colloqio": "Daniel Spencer（App Store）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-colloqio",
        "title": "Colloqioでできること",
        "content": [
          "**Colloqioは、提供元によれば、記憶が端末内にとどまるチャット型のコンパニオンです。**ウェブサイトは、名前、好み、興味、過去の会話を覚えていて、アカウントは不要で、モデルのダウンロード後はオフラインで動くと説明しています。",
          "**バージョン1.6でジャーナルが加わりました。**リリースノートによると、専用のスペースでその日の出来事について話し、10種類の気分から選び（コンパニオンが気分を提案します）、写真を思い出として追加し、気分の表示付きカレンダーで履歴を見て、連続記録を続け、AIが生成する1日の要約を受け取れます。バージョン1.5では、ローカルAIを読み込むのに端末のメモリが足りるかを確認するポップアップが追加されました。",
          "**任意のプレミアムのアバター生成は、プライバシーポリシーがクラウドサーバーを使うと述べている唯一の機能です。**App StoreにはPremiumのサブスクリプションも表示されていますが、ウェブサイトはアバターが唯一のプレミアム機能だとして価格を示していないため、2つの情報源は完全には一致しません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Colloqioは医療やメンタルヘルスのケアではありません。提供元の利用規約は、医療、法律、金融、専門的な助言をAIに頼るべきではなく、緊急時には使えないと述べています。危機的な状況では、地域の緊急サービスや相談窓口に連絡してください。このレビューは医療上の助言ではありません。"
          }
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AIと制約",
        "content": [
          "**Colloqioは、提供元によれば、AIモデルを1つアプリにダウンロードして端末内で実行します。**読んだ情報源には、モデル名、パラメーター数、ライセンスの記載がありません。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明",
          "制約"
        ],
        "rows": [
          {
            "項目": "モデル",
            "プロジェクトの説明": "約2 GBを一度ダウンロード。チャットにインターネット不要",
            "制約": "モデル名の記載なし"
          },
          {
            "項目": "ハードウェア",
            "プロジェクトの説明": "Neural EngineとMetalを使用。1.5でメモリ不足のポップアップを追加",
            "制約": "RAMの最低要件の記載なし"
          },
          {
            "項目": "記憶",
            "プロジェクトの説明": "名前、好み、過去のチャットを端末内で記憶",
            "制約": "PromptQuorumは未テスト"
          },
          {
            "項目": "ジャーナル",
            "プロジェクトの説明": "10種類の気分、写真、カレンダー、連続記録、AI要約（1.6）",
            "制約": "医療用ツールではない"
          },
          {
            "項目": "言語",
            "プロジェクトの説明": "App Storeでは英語",
            "制約": "他言語の記載なし"
          },
          {
            "項目": "アバター",
            "プロジェクトの説明": "任意のプレミアム機能、クラウドで処理",
            "制約": "ポリシー上、唯一のクラウド機能"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**提供元は、Colloqioはデータを収集せず、会話を端末内にとどめると述べています。**PromptQuorumは、プライバシーポリシーと利用規約（どちらも2025年12月更新）を2026年12月22日に確認しましたが、ネットワーク通信は検査していません。"
        ],
        "items": [
          "ポリシーによれば、会話、記憶、個人情報は端末の外に出ず、アカウントは不要で、広告ネットワークや分析トラッカーもありません。App Storeのプライバシー表示は、開発者がアプリからデータを収集しないとしています。",
          "ポリシーはさらに、匿名化されたクラッシュレポートを収集する場合があり、個人データや会話内容は含まれないと述べています。",
          "アバター生成では、選んだスタイルの設定だけが提供元のクラウドサーバーに送られ、生成された画像は配信後にサーバーから削除されると、ポリシーは述べています。",
          "ポリシーによれば、データは暗号化されたローカルストレージに保存され、アプリを削除すると完全に消え、バックアップはありません。ジャーナルを使う場合は注意してください。",
          "利用規約には会社名、住所、国の記載がなく、準拠法は「the jurisdiction in which we operate」とされています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Colloqioと他のツールの比較",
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
            "ツール": "Colloqio",
            "こんなときに": "記憶付きのコンパニオンチャットと気分ジャーナルが欲しく、2026年1月23日以降更新のないアプリを許容できるとき",
            "価格": "無料（アプリ内課金あり）"
          },
          {
            "ツール": "[Frankly AI](/ja/power-local-llm/frankly-ai-review)",
            "こんなときに": "ダウンロード可能なモデルと用途別ペルソナを備えたiPhoneチャットアプリが欲しいとき",
            "価格": "無料（アプリ内課金あり）"
          },
          {
            "ツール": "[Lekh AI](/ja/power-local-llm/lekh-ai-review)",
            "こんなときに": "チャット、画像ツール、ローカルサーバーを1つのアプリで使いたいとき",
            "価格": "無料（アプリ内課金あり）"
          },
          {
            "ツール": "[Locally AI](/ja/power-local-llm/locally-ai-review)",
            "こんなときに": "Macでも動く無料のオンデバイスチャットアプリが欲しいとき",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Colloqioは無料ですか？",
            "a": "App Storeでは、Colloqioは無料でダウンロードでき、アプリ内課金としてPremiumが月額$2.99または年額$29.99、アバター生成10回が$1.99と表示されています（2026年12月22日時点）。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。提供元のウェブサイトは、基本のコンパニオンは無料でアバターが唯一のプレミアム機能だとして価格を示していないため、アプリ内の購入画面を確認してください。なお、アプリのApp Store掲載は英語のみで、日本語での利用については記載がありません。"
          },
          {
            "q": "Colloqioはまだメンテナンスされていますか？",
            "a": "App Storeにはバージョン1.6（2026年1月23日）が表示され、それ以降の更新はないため、メンテナンスされていない可能性があります。提供元のブログには2026年2月21日までの記事が並んでいます。利用前に、お使いのiOSで動作するか、提供元がまだ応答しているかを確認してください。"
          },
          {
            "q": "Colloqioはオフラインで動きますか？",
            "a": "提供元によれば、約2 GBのモデルを一度ダウンロードした後は完全にオフラインで動作します。PromptQuorumはこれをテストしていません。"
          },
          {
            "q": "Colloqioはメンタルヘルス向けアプリですか？",
            "a": "いいえ。提供元の利用規約は、AIは専門的な支援の代わりにならず、医療上の助言を頼るべきではないと述べています。リリースノートはジャーナルを、1日を振り返り気分を記録する手段と説明しており、医療ケアではありません。危機的な状況では、緊急サービスや相談窓口に連絡してください。"
          },
          {
            "q": "Colloqioはオープンソースですか？",
            "a": "リポジトリは見つかっておらず、利用規約はAIモデルの抽出や転用を禁じています。"
          },
          {
            "q": "Mac版やAndroid版はありますか？",
            "a": "掲載情報はiPhoneとiPadが対象で、「Not verified for macOS」と記載されています。Android版は見つかりませんでした。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "**警告：Colloqioは2026年1月23日（バージョン1.6）以降更新されておらず、メンテナンスされていない可能性があります。利用前にご自身で確認してください。**それを許容できるなら、提供元によれば端末内にとどまるコンパニオンチャットと気分ジャーナルを、ソース非公開・英語のみで、無料（アプリ内課金あり）のアプリで使いたいiPhone・iPadユーザーに向きます。",
          "留保点：メンテナンスされていない可能性があること、モデル名が示されていないこと、ウェブサイトとApp Storeでプレミアム機能の説明が異なること、提供元が会社名や国を示していないこと、そしてPromptQuorumがどの機能もテストしていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[App Storeの掲載情報](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665) — バージョン1.6、更新日、価格、アプリ内課金、動作要件、リリースノート。",
          "[colloqio.app](https://colloqio.app) — 提供元のウェブサイト。",
          "[FAQ](https://colloqio.app/faq.html) — モデルのダウンロードサイズ、オフライン利用、データに関する説明。",
          "[プライバシーポリシー](https://colloqio.app/privacy.html) — データの扱い、クラッシュレポート、アバター生成。",
          "[利用規約](https://colloqio.app/terms.html) — 利用規約、責任の制限、準拠法。"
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
    "heroImage": "/images/colloqio-review-hero-zh.webp",
    "title": "Colloqio 评测：适用于 iPhone 和 iPad 的设备端 AI 陪伴与情绪日记",
    "seoTitle": "Colloqio 评测：iPhone 上的离线 AI 陪伴应用",
    "intro": "Colloqio 是一款 iPhone 和 iPad 应用，开发方称其为在设备上运行的私密 AI 陪伴，带有记忆功能，并从 1.6 版起增加了情绪日记。它可免费下载，含应用内购买，闭源；App Store 显示自 2026 年 1 月 23 日起没有更新。本评测涵盖系统要求、价格、隐私以及这一维护状态警告。",
    "metaDescription": "Colloqio 是适用于 iPhone 和 iPad 的 AI 陪伴应用，带记忆功能和情绪日记，在设备上运行。免费，含应用内购买，近期无更新。已核对隐私与限制。",
    "twitterDescription": "Colloqio 评测：适用于 iPhone 和 iPad 的设备端 AI 陪伴与日记。已核对来源，未实测，1.6 版之后无更新。",
    "audience": "想在设备上、无需账号就使用 AI 陪伴或日记应用，并希望在安装前了解系统要求、价格表述、隐私说法和维护状态的 iPhone 与 iPad 用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "colloqio review",
    "targetKeywords": [
      "colloqio 评测",
      "colloqio 应用",
      "colloqio AI 陪伴",
      "colloqio 离线 AI",
      "colloqio 隐私"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**据开发方称，Colloqio 是一款 iPhone 和 iPad 的 AI 陪伴应用，聊天模型在设备上运行，一次性下载约 2 GB 的模型后可离线使用。**App Store 显示自 2026 年 1 月 23 日（1.6 版）起没有更新，因此它可能已无人维护：依赖它之前请先自行确认。该应用闭源，可免费下载，含应用内购买。本评测基于 App Store 页面和开发方网站，未做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Colloqio 会在我的 iPhone 上运行 AI 吗？",
        "answer": "据开发方称，会：隐私政策说，一次性下载约 2 GB 的模型后，对话在设备上进行，聊天不需要联网；只有可选的付费头像生成会使用开发方的云服务器。我们读到的来源没有点明模型名称，App Store 上最近一次更新是 2026 年 1 月 23 日。",
        "bullets": [
          "可免费下载；App Store 列出应用内购买，包括 Premium 每月 $2.99 或每年 $29.99，以及 10 次头像生成 $1.99。",
          "需要 iOS 或 iPadOS 18.6 及以上；下载模型之前，应用本身为 25.3 MB。",
          "读到的最新版本：1.6，更新于 2026 年 1 月 23 日。此后没有更新，可能已无人维护。"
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
        "label": "获取 Colloqio",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-colloqio"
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
            "text": "据开发方称，Colloqio 是一款 iPhone 和 iPad 的 AI 陪伴应用，带记忆聊天，并在设备上保存情绪日记，但 App Store 显示自 2026 年 1 月 23 日起没有更新。"
          },
          {
            "type": "plain-terms",
            "text": "你安装一个小应用，再一次性下载约 2 GB 的模型，就能和一个陪伴聊天，开发方称它会记住你的名字、偏好和以往的对话。1.6 版新增了日记，含情绪记录、照片回忆和每日摘要。该应用自 2026 年 1 月 23 日起没有更新，可能已无人维护。"
          }
        ],
        "items": [
          "费用：可免费下载；App Store 列出应用内购买（Premium 每月 $2.99 或每年 $29.99，10 次头像生成 $1.99）。",
          "本地运行：开发方称，一次性下载约 2 GB 后 AI 在设备上运行；只有可选的头像生成会使用云服务器。",
          "要求：iOS 或 iPadOS 18.6 及以上；开发方称应用和模型共占用约 2 至 3 GB 存储。",
          "闭源；App Store 上仅提供英语；开发方没有给出公司、地址或国家。",
          "读到的最新版本：1.6，更新于 2026 年 1 月 23 日。"
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "自 2026 年 1 月 23 日（App Store 上的 1.6 版）起没有更新。Colloqio 可能已无人维护：依赖它之前，请确认它在你的 iOS 版本上仍能运行，且开发方仍有回应。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Colloqio",
        "content": [
          "**可在 App Store 获取适用于 iPhone 和 iPad 的 Colloqio。**未找到源代码仓库、Android 版本或 Mac App Store 页面；App Store 页面标注“Not verified for macOS”。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "App Store",
            "链接": "[App Store 上的 Colloqio](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665)"
          },
          {
            "项目": "网站",
            "链接": "[colloqio.app](https://colloqio.app)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Colloqio 隐私政策](https://colloqio.app/privacy.html)"
          },
          {
            "项目": "服务条款",
            "链接": "[Colloqio 服务条款](https://colloqio.app/terms.html)"
          },
          {
            "项目": "FAQ",
            "链接": "[Colloqio FAQ](https://colloqio.app/faq.html)"
          }
        ],
        "note": "App Store 将该应用列为“AI Companion Colloqio Chat Bot”，销售方为 Daniel Spencer（版权标注 DSDevelopment 2026）；网站只写了 Colloqio，没有公司名称或地址。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Colloqio"
        ],
        "rows": [
          {
            "项目": "版本",
            "Colloqio": "1.6"
          },
          {
            "项目": "更新日期",
            "Colloqio": "2026 年 1 月 23 日"
          },
          {
            "项目": "维护状态",
            "Colloqio": "自 2026 年 1 月 23 日起无更新，可能已无人维护"
          },
          {
            "项目": "许可证",
            "Colloqio": "闭源"
          },
          {
            "项目": "平台",
            "Colloqio": "iPhone 和 iPad（iOS 18.6 及以上）"
          },
          {
            "项目": "价格",
            "Colloqio": "免费；含应用内购买"
          },
          {
            "项目": "本地模型",
            "Colloqio": "一次性下载，约 2 GB"
          },
          {
            "项目": "语言",
            "Colloqio": "英语（App Store）"
          },
          {
            "项目": "销售方",
            "Colloqio": "Daniel Spencer（App Store）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-colloqio",
        "title": "Colloqio 能做什么",
        "content": [
          "**据开发方称，Colloqio 是一个聊天陪伴应用，记忆保存在手机上。**网站称它会记住你的名字、偏好、兴趣和以往的对话，无需账号，下载模型后可离线使用。",
          "**1.6 版新增了日记。**根据更新说明，你可以在专门的空间里聊聊这一天，从 10 种情绪中选择（陪伴会建议你可能的感受），把照片添加为回忆，在带情绪标记的日历中查看记录，保持连续记录，并获得 AI 生成的每日摘要。1.5 版新增了一个弹窗，用来检查设备内存是否足以加载本地 AI。",
          "**可选的付费头像生成，是隐私政策中唯一提到会使用云服务器的功能。**App Store 还列出了 Premium 订阅，而网站称头像是唯一的付费功能且没有给出价格，因此两处来源并不完全一致。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Colloqio 不是医疗或心理健康服务。开发方的服务条款称，不应依赖该 AI 获取医疗、法律、财务或专业建议，也不适用于紧急情况；遇到危机时，请联系当地急救服务或求助热线。本评测不构成医疗建议。"
          }
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI 与限制",
        "content": [
          "**据开发方称，Colloqio 会把一个 AI 模型下载到应用中，并在设备上运行。**我们读到的来源没有给出模型名称、参数量或许可证。"
        ],
        "columns": [
          "项目",
          "项目方说明",
          "限制"
        ],
        "rows": [
          {
            "项目": "模型",
            "项目方说明": "一次性下载约 2 GB；聊天不需要联网",
            "限制": "未点明模型名称"
          },
          {
            "项目": "硬件",
            "项目方说明": "使用 Neural Engine 和 Metal；1.5 版增加内存不足提示",
            "限制": "未给出最低内存要求"
          },
          {
            "项目": "记忆",
            "项目方说明": "在设备上记住名字、偏好和以往聊天",
            "限制": "PromptQuorum 未测试"
          },
          {
            "项目": "日记",
            "项目方说明": "10 种情绪、照片、日历、连续记录、AI 摘要（1.6）",
            "限制": "不是医疗工具"
          },
          {
            "项目": "语言",
            "项目方说明": "App Store 标注英语",
            "限制": "其他语言未见说明"
          },
          {
            "项目": "头像",
            "项目方说明": "可选付费功能，在云端处理",
            "限制": "按政策是唯一的云端功能"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**开发方称，Colloqio 不收集数据，对话保留在设备上。**PromptQuorum 于 2026 年 12 月 22 日阅读了隐私政策和服务条款（均更新于 2025 年 12 月），未检查网络流量。"
        ],
        "items": [
          "政策称，对话、记忆和个人信息不会离开设备，无需账号，也没有广告网络或分析追踪器；App Store 的隐私标签称开发者不从该应用收集任何数据。",
          "政策补充说，可能会收集匿名化的崩溃报告，其中不含个人数据或对话内容。",
          "关于头像生成，政策称只会把所选的风格偏好发送到开发方的云服务器，生成的图片在交付后会从服务器删除。",
          "政策称，数据存放在加密的本地存储中，删除应用会永久清除数据且没有备份；使用日记时请留意这一点。",
          "服务条款没有给出公司、地址或国家：适用法律为“the jurisdiction in which we operate”。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Colloqio 与其他工具对比",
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
            "工具": "Colloqio",
            "适合选它的情况": "想要带记忆的陪伴聊天和情绪日记，并能接受自 2026 年 1 月 23 日起无更新的应用",
            "价格": "免费；含应用内购买"
          },
          {
            "工具": "[Frankly AI](/zh/power-local-llm/frankly-ai-review)",
            "适合选它的情况": "想要带可下载模型和任务角色的 iPhone 聊天应用",
            "价格": "免费；含应用内购买"
          },
          {
            "工具": "[Lekh AI](/zh/power-local-llm/lekh-ai-review)",
            "适合选它的情况": "想在一个应用里同时拥有聊天、图像工具和本地服务器",
            "价格": "免费；含应用内购买"
          },
          {
            "工具": "[Locally AI](/zh/power-local-llm/locally-ai-review)",
            "适合选它的情况": "想要同样能在 Mac 上运行的免费设备端聊天应用",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Colloqio 免费吗？",
            "a": "App Store 将 Colloqio 列为可免费下载，并含应用内购买：Premium 每月 $2.99 或每年 $29.99，10 次头像生成 $1.99（2026 年 12 月 22 日查看）。开发方网站称基础陪伴功能免费，头像是唯一的付费功能，但没有给出价格，因此请在应用内查看付费页面。"
          },
          {
            "q": "Colloqio 还在维护吗？",
            "a": "App Store 显示 1.6 版（2026 年 1 月 23 日），此后没有更新，因此它可能已无人维护。开发方的博客列出的文章截至 2026 年 2 月 21 日。依赖它之前，请确认应用能在你的 iOS 版本上运行，且开发方仍有回应。"
          },
          {
            "q": "Colloqio 能离线使用吗？",
            "a": "据开发方称，一次性下载约 2 GB 的模型后可完全离线使用。PromptQuorum 没有测试这一点。"
          },
          {
            "q": "Colloqio 是心理健康应用吗？",
            "a": "不是。开发方的服务条款称，该 AI 不能替代专业帮助，也不应依赖它获取医疗建议。更新说明把日记描述为回顾一天、记录情绪的方式，这不属于医疗服务。遇到危机时，请联系急救服务或求助热线。"
          },
          {
            "q": "Colloqio 是开源的吗？",
            "a": "没有找到源代码仓库，服务条款禁止提取或另作他用该 AI 模型。"
          },
          {
            "q": "有 Mac 或 Android 版本吗？",
            "a": "App Store 页面面向 iPhone 和 iPad，并标注“Not verified for macOS”。未找到 Android 版本。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "**警告：Colloqio 自 2026 年 1 月 23 日（1.6 版）起没有更新，可能已无人维护；依赖它之前请先自行确认。**如果这可以接受，它适合想要陪伴聊天和情绪日记（据开发方称留在设备上）的 iPhone 和 iPad 用户，应用闭源、仅英语，可免费下载，含应用内购买。",
          "保留意见：应用可能已无人维护，模型未点明名称，网站与 App Store 对付费功能的描述不同，开发方没有给出公司或国家，且 PromptQuorum 没有测试任何功能。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[App Store 页面](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665) — 1.6 版、更新日期、价格、应用内购买、系统要求和更新说明。",
          "[colloqio.app](https://colloqio.app) — 开发方网站。",
          "[FAQ](https://colloqio.app/faq.html) — 模型下载大小、离线使用和数据说明。",
          "[隐私政策](https://colloqio.app/privacy.html) — 数据处理、崩溃报告和头像生成。",
          "[服务条款](https://colloqio.app/terms.html) — 服务条款、责任限制和适用法律。"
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
    "heroImage": "/images/colloqio-review-hero-pt.webp",
    "title": "Análise do Colloqio: companheiro de IA e diário de humor no dispositivo para iPhone e iPad",
    "seoTitle": "Análise do Colloqio: companheiro de IA offline no iPhone",
    "intro": "O Colloqio é um app para iPhone e iPad que o criador descreve como um companheiro de IA privado que roda no dispositivo, com memória e, desde a versão 1.6, um diário de humor. É gratuito para baixar, tem compras no app e é de código fechado; a App Store não mostra nenhuma atualização desde 23 de janeiro de 2026. Esta análise cobre requisitos, preços, privacidade e esse aviso de manutenção.",
    "metaDescription": "Companheiro de IA para iPhone e iPad com memória e diário de humor no dispositivo. Grátis com compras no app; sem atualização recente. Privacidade e limites verificados.",
    "twitterDescription": "Análise do Colloqio: companheiro de IA e diário no dispositivo para iPhone e iPad. Fontes verificadas, sem teste prático e sem atualização desde a versão 1.6.",
    "audience": "Pessoas com iPhone ou iPad que querem um companheiro de IA ou um diário que mantenha as conversas no dispositivo, sem conta, e que querem conhecer os requisitos, a redação do preço, as alegações de privacidade e o estado de manutenção antes de instalar.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "colloqio review",
    "targetKeywords": [
      "análise colloqio",
      "colloqio app",
      "colloqio companheiro de ia",
      "colloqio ia offline",
      "colloqio privacidade"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Colloqio é um app de companheiro de IA para iPhone e iPad que, segundo o criador, executa seu modelo de chat no dispositivo e funciona offline após um download único do modelo de cerca de 2 GB.** A App Store não mostra nenhuma atualização desde 23 de janeiro de 2026 (versão 1.6), então o app pode estar abandonado: confira antes de depender dele. O app é de código fechado e gratuito para baixar, com compras no app. Esta análise se baseia na página da App Store e no site do criador, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Colloqio executa a IA no meu iPhone?",
        "answer": "Segundo o criador, sim: a política de privacidade diz que as conversas acontecem no dispositivo após um download único do modelo de cerca de 2 GB, sem internet para conversar; só a geração opcional de avatares premium usa os servidores em nuvem do criador. As fontes lidas não nomeiam o modelo, e a última atualização na App Store foi em 23 de janeiro de 2026.",
        "bullets": [
          "Gratuito para baixar; a App Store lista compras no app, incluindo Premium por $2,99 por mês ou $29,99 por ano e 10 gerações de avatar por $1,99.",
          "Exige iOS ou iPadOS 18.6 ou posterior; o app tem 25,3 MB antes do download do modelo.",
          "Última versão lida: 1.6, atualizada em 23 de janeiro de 2026. Sem atualização desde então, pode estar abandonado."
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
        "label": "Obter o Colloqio",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-colloqio"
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
            "text": "O Colloqio é um companheiro de IA para iPhone e iPad que, segundo o criador, conversa com memória e mantém um diário de humor no dispositivo, mas a App Store não mostra nenhuma atualização desde 23 de janeiro de 2026."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um app pequeno, baixa uma única vez um modelo de cerca de 2 GB e conversa com um companheiro que, segundo o criador, lembra seu nome, suas preferências e as conversas anteriores. A versão 1.6 trouxe um diário com registro de humor, lembranças em fotos e resumos do dia. O app não recebe atualização desde 23 de janeiro de 2026 e pode estar abandonado."
          }
        ],
        "items": [
          "Custo: gratuito para baixar; a App Store lista compras no app (Premium $2,99 por mês ou $29,99 por ano, 10 gerações de avatar $1,99).",
          "Local: o criador afirma que a IA roda no dispositivo após um download único de cerca de 2 GB; só a geração opcional de avatares usa servidores em nuvem.",
          "Requisitos: iOS ou iPadOS 18.6 ou posterior; segundo o criador, o app e o modelo ocupam cerca de 2 a 3 GB.",
          "Código fechado; na App Store só em inglês; o criador não informa empresa, endereço nem país.",
          "Última versão lida: 1.6, atualizada em 23 de janeiro de 2026."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "Sem atualização desde 23 de janeiro de 2026 (versão 1.6 na App Store). O Colloqio pode estar abandonado: confira se ele ainda funciona na sua versão do iOS e se o criador ainda responde antes de depender dele."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Colloqio",
        "content": [
          "**Baixe o Colloqio na App Store para iPhone e iPad.** Não foram encontrados repositório de código, versão para Android nem página na Mac App Store; a página marca o app como \"Not verified for macOS\"."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "App Store",
            "Link": "[Colloqio na App Store](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665)"
          },
          {
            "Item": "Site",
            "Link": "[colloqio.app](https://colloqio.app)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade do Colloqio](https://colloqio.app/privacy.html)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos do Colloqio](https://colloqio.app/terms.html)"
          },
          {
            "Item": "FAQ",
            "Link": "[FAQ do Colloqio](https://colloqio.app/faq.html)"
          }
        ],
        "note": "A App Store lista o app como \"AI Companion Colloqio Chat Bot\" do vendedor Daniel Spencer (copyright DSDevelopment 2026); o site nomeia apenas o Colloqio, sem empresa nem endereço."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Colloqio"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Colloqio": "1.6"
          },
          {
            "Atributo": "Atualizado",
            "Colloqio": "23 de janeiro de 2026"
          },
          {
            "Atributo": "Manutenção",
            "Colloqio": "Sem atualização desde 23 de janeiro de 2026; pode estar abandonado"
          },
          {
            "Atributo": "Licença",
            "Colloqio": "Código fechado"
          },
          {
            "Atributo": "Plataforma",
            "Colloqio": "iPhone e iPad (iOS 18.6+)"
          },
          {
            "Atributo": "Preço",
            "Colloqio": "Grátis; compras no app"
          },
          {
            "Atributo": "Modelo local",
            "Colloqio": "Baixado uma vez, cerca de 2 GB"
          },
          {
            "Atributo": "Idioma",
            "Colloqio": "Inglês (App Store)"
          },
          {
            "Atributo": "Vendedor",
            "Colloqio": "Daniel Spencer (App Store)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-colloqio",
        "title": "O que o Colloqio faz",
        "content": [
          "**O Colloqio é, segundo o criador, um companheiro de chat cuja memória fica no celular.** O site diz que ele lembra seu nome, suas preferências, seus interesses e as conversas anteriores, não exige conta e funciona offline após o download do modelo.",
          "**A versão 1.6 trouxe um diário.** Segundo as notas da versão, você conversa sobre o seu dia em um espaço próprio, escolhe um entre 10 humores (o companheiro sugere como você pode estar se sentindo), adiciona fotos como lembranças, consulta um calendário com indicadores de humor, mantém uma sequência e recebe resumos do dia gerados por IA. A versão 1.5 adicionou um aviso que verifica se o dispositivo tem memória suficiente para carregar a IA local.",
          "**A geração opcional de avatares premium é o único recurso que, segundo a política de privacidade, usa servidores em nuvem.** A App Store também lista assinaturas Premium, enquanto o site diz que os avatares são o único recurso premium e não informa preço, então as duas fontes não coincidem totalmente."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O Colloqio não é atendimento médico nem de saúde mental. Os termos do criador dizem que não se deve confiar na IA para conselhos médicos, jurídicos, financeiros ou profissionais e que ela não serve para emergências; em uma crise, procure os serviços de emergência ou uma linha de apoio da sua região. Esta análise não é aconselhamento médico."
          }
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "IA e limites",
        "content": [
          "**O Colloqio baixa um modelo de IA para dentro do app e o executa no dispositivo, segundo o criador.** As fontes lidas não nomeiam o modelo, o número de parâmetros nem a licença."
        ],
        "columns": [
          "Item",
          "Segundo o projeto",
          "Limite"
        ],
        "rows": [
          {
            "Item": "Modelo",
            "Segundo o projeto": "Download único de cerca de 2 GB; sem internet para conversar",
            "Limite": "Modelo não nomeado"
          },
          {
            "Item": "Hardware",
            "Segundo o projeto": "Usa Neural Engine e Metal; a 1.5 adiciona aviso de pouca memória",
            "Limite": "Sem RAM mínima informada"
          },
          {
            "Item": "Memória",
            "Segundo o projeto": "Lembra nome, preferências e conversas anteriores no dispositivo",
            "Limite": "Não testado pela PromptQuorum"
          },
          {
            "Item": "Diário",
            "Segundo o projeto": "10 humores, fotos, calendário, sequências, resumos com IA (1.6)",
            "Limite": "Não é ferramenta médica"
          },
          {
            "Item": "Idioma",
            "Segundo o projeto": "A App Store indica inglês",
            "Limite": "Outros idiomas não documentados"
          },
          {
            "Item": "Avatares",
            "Segundo o projeto": "Recurso premium opcional, processado na nuvem",
            "Limite": "Único recurso em nuvem, segundo a política"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O criador afirma que o Colloqio não coleta dados e mantém as conversas no dispositivo.** A PromptQuorum leu a política de privacidade e os termos (ambos atualizados em dezembro de 2025) em 22 de dezembro de 2026 e não inspecionou o tráfego de rede."
        ],
        "items": [
          "A política diz que conversas, memórias e dados pessoais nunca saem do dispositivo, que não é preciso conta e que não há redes de publicidade nem rastreadores de análise; o rótulo de privacidade da App Store diz que o desenvolvedor não coleta nenhum dado do app.",
          "A política acrescenta que relatórios de falha anonimizados podem ser coletados e que não contêm dados pessoais nem conteúdo de conversas.",
          "Para gerar avatares, a política diz que só as preferências de estilo escolhidas são enviadas aos servidores em nuvem do criador e que as imagens geradas são apagadas dos servidores após a entrega.",
          "Segundo a política, os dados ficam em armazenamento local criptografado e apagar o app os remove de forma permanente, sem backup; lembre-se disso nas entradas do diário.",
          "Os termos não nomeiam empresa, endereço nem país: a lei aplicável é \"the jurisdiction in which we operate\"."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Colloqio x alternativas",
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
            "Ferramenta": "Colloqio",
            "Escolha quando": "Você quer um chat de companheiro com memória e diário de humor e aceita um app sem atualização desde 23 de janeiro de 2026",
            "Preço": "Grátis; compras no app"
          },
          {
            "Ferramenta": "[Frankly AI](/pt/power-local-llm/frankly-ai-review)",
            "Escolha quando": "Você quer um app de chat para iPhone com modelos baixáveis e personas por tarefa",
            "Preço": "Grátis; compras no app"
          },
          {
            "Ferramenta": "[Lekh AI](/pt/power-local-llm/lekh-ai-review)",
            "Escolha quando": "Você quer chat, ferramentas de imagem e servidor local em um só app",
            "Preço": "Grátis; compras no app"
          },
          {
            "Ferramenta": "[Locally AI](/pt/power-local-llm/locally-ai-review)",
            "Escolha quando": "Você quer um app de chat gratuito no dispositivo que também roda no Mac",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Colloqio é gratuito?",
            "a": "A App Store lista o Colloqio como gratuito para baixar, com compras no app: Premium por $2,99 por mês ou $29,99 por ano e 10 gerações de avatar por $1,99, conforme consulta de 22 de dezembro de 2026. Os preços no Brasil podem variar bastante devido a impostos de importação. O site do criador diz que o companheiro básico é gratuito e que os avatares são o único recurso premium, sem preço; confira a tela de pagamento dentro do app."
          },
          {
            "q": "O Colloqio ainda recebe manutenção?",
            "a": "A App Store mostra a versão 1.6 de 23 de janeiro de 2026 e nenhuma atualização posterior, então o app pode estar abandonado. O blog do criador lista posts até 21 de fevereiro de 2026. Confira se o app funciona na sua versão do iOS e se o criador ainda responde antes de depender dele."
          },
          {
            "q": "O Colloqio funciona offline?",
            "a": "Segundo o criador, ele funciona totalmente offline após um download único do modelo de cerca de 2 GB. A PromptQuorum não testou isso."
          },
          {
            "q": "O Colloqio é um app de saúde mental?",
            "a": "Não. Os termos do criador dizem que a IA não substitui ajuda profissional e que não se deve confiar nela para conselhos médicos. As notas da versão descrevem o diário como uma forma de refletir sobre o dia e acompanhar o humor, o que não é atendimento médico. Em uma crise, procure os serviços de emergência ou uma linha de apoio."
          },
          {
            "q": "O Colloqio é de código aberto?",
            "a": "Nenhum repositório foi encontrado, e os termos proíbem extrair ou reaproveitar o modelo de IA."
          },
          {
            "q": "Existe versão para Mac ou Android?",
            "a": "A página cobre iPhone e iPad e marca o app como \"Not verified for macOS\". Nenhuma versão para Android foi encontrada."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "**Aviso: o Colloqio não recebe atualização desde 23 de janeiro de 2026 (versão 1.6) e pode estar abandonado; confira antes de depender dele.** Se isso for aceitável, ele serve para quem tem iPhone ou iPad e quer um chat de companheiro e um diário de humor que, segundo o criador, ficam no dispositivo, em um app de código fechado, só em inglês, gratuito com compras no app.",
          "As ressalvas: o app pode estar abandonado, o modelo não é nomeado, o site e a App Store descrevem os recursos premium de forma diferente, o criador não informa empresa nem país, e a PromptQuorum não testou nenhum recurso."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página da App Store](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665) — versão 1.6, data de atualização, preço, compras no app, requisitos e notas da versão.",
          "[colloqio.app](https://colloqio.app) — site do criador.",
          "[FAQ](https://colloqio.app/faq.html) — tamanho do download do modelo, uso offline e declarações sobre dados.",
          "[Política de privacidade](https://colloqio.app/privacy.html) — tratamento de dados, relatórios de falha e geração de avatares.",
          "[Termos](https://colloqio.app/terms.html) — termos de uso, limitações e lei aplicável."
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
    "heroImage": "/images/colloqio-review-hero-ar.webp",
    "title": "مراجعة Colloqio: رفيق ذكاء اصطناعي ويوميات مزاج على الجهاز لأجهزة iPhone وiPad",
    "seoTitle": "مراجعة Colloqio: رفيق ذكاء اصطناعي دون اتصال على iPhone",
    "intro": "Colloqio تطبيق لأجهزة iPhone وiPad يصفه صانعه بأنه رفيق ذكاء اصطناعي خاص يعمل على الجهاز، بذاكرة ويوميات مزاج منذ الإصدار 1.6. تنزيله مجاني مع عمليات شراء داخل التطبيق، وشيفرته مغلقة، ولا يعرض App Store أي تحديث منذ 23 يناير 2026. تغطي هذه المراجعة المتطلبات والأسعار والخصوصية وتحذير الصيانة هذا.",
    "metaDescription": "Colloqio رفيق ذكاء اصطناعي لأجهزة iPhone وiPad بذاكرة ويوميات مزاج يعمل على الجهاز. مجاني مع عمليات شراء داخل التطبيق دون تحديث حديث. تم التحقق من الخصوصية والحدود.",
    "twitterDescription": "مراجعة Colloqio: رفيق ذكاء اصطناعي ويوميات على الجهاز لأجهزة iPhone وiPad. تم التحقق من المصادر دون اختبار عملي ولا تحديث منذ الإصدار 1.6.",
    "audience": "أصحاب أجهزة iPhone وiPad الذين يريدون رفيق ذكاء اصطناعي أو يوميات تبقى محادثاتها على الجهاز دون حساب، ويريدون معرفة المتطلبات وصياغة السعر وادعاءات الخصوصية وحالة الصيانة قبل التثبيت.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "colloqio review",
    "targetKeywords": [
      "مراجعة colloqio",
      "تطبيق colloqio",
      "colloqio رفيق ذكاء اصطناعي",
      "colloqio ذكاء اصطناعي دون اتصال",
      "خصوصية colloqio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Colloqio تطبيق رفيق ذكاء اصطناعي لأجهزة iPhone وiPad، يشغّل نموذج الدردشة على الجهاز حسب صانعه، ويعمل دون اتصال بعد تنزيل النموذج مرة واحدة بحجم نحو 2 GB.** لا يعرض App Store أي تحديث منذ 23 يناير 2026 (الإصدار 1.6)، فقد يكون التطبيق غير مُصان: تحقق قبل الاعتماد عليه. التطبيق مغلق المصدر ومجاني التنزيل مع عمليات شراء داخل التطبيق. تستند هذه المراجعة إلى صفحة App Store وموقع الصانع، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Colloqio الذكاء الاصطناعي على جهاز iPhone الخاص بي؟",
        "answer": "حسب الصانع، نعم: تقول سياسة الخصوصية إن المحادثات تجري على الجهاز بعد تنزيل النموذج مرة واحدة بحجم نحو 2 GB، دون حاجة إلى الإنترنت للدردشة؛ ولا يستخدم خوادم الصانع السحابية إلا إنشاء الصور الرمزية المميز الاختياري. لا تذكر المصادر التي قرأناها اسم النموذج، وكان آخر تحديث على App Store في 23 يناير 2026.",
        "bullets": [
          "مجاني التنزيل؛ يعرض App Store عمليات شراء داخل التطبيق، منها Premium بسعر $2.99 شهريًا أو $29.99 سنويًا، و10 عمليات إنشاء صور رمزية بسعر $1.99.",
          "يتطلب iOS أو iPadOS 18.6 أو أحدث؛ حجم التطبيق 25.3 MB قبل تنزيل النموذج.",
          "آخر إصدار قرأناه: 1.6، حُدّث في 23 يناير 2026. لا تحديث منذ ذلك الحين، وقد يكون التطبيق غير مُصان."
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
        "label": "الحصول على Colloqio",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-colloqio"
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
            "text": "Colloqio رفيق ذكاء اصطناعي لأجهزة iPhone وiPad، يدردش بذاكرة ويحتفظ بيوميات مزاج على الجهاز حسب صانعه، لكن App Store لا يعرض أي تحديث منذ 23 يناير 2026."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت تطبيقًا صغيرًا ثم تنزّل مرة واحدة نموذجًا بحجم نحو 2 GB وتدردش مع رفيق يتذكر اسمك وتفضيلاتك ومحادثاتك السابقة حسب الصانع. أضاف الإصدار 1.6 يوميات مع تتبع المزاج وذكريات بالصور وملخصات يومية. لم يتلقَّ التطبيق أي تحديث منذ 23 يناير 2026، وقد يكون غير مُصان."
          }
        ],
        "items": [
          "التكلفة: مجاني التنزيل؛ يعرض App Store عمليات شراء داخل التطبيق (Premium بسعر $2.99 شهريًا أو $29.99 سنويًا، و10 عمليات إنشاء صور رمزية بسعر $1.99).",
          "محلي: يقول الصانع إن الذكاء الاصطناعي يعمل على الجهاز بعد تنزيل واحد بحجم نحو 2 GB؛ ولا يستخدم الخوادم السحابية إلا إنشاء الصور الرمزية الاختياري.",
          "المتطلبات: iOS أو iPadOS 18.6 أو أحدث؛ يقول الصانع إن التطبيق والنموذج يشغلان نحو 2 إلى 3 GB من التخزين.",
          "مغلق المصدر؛ بالإنجليزية فقط على App Store؛ ولا يذكر الصانع شركة أو عنوانًا أو بلدًا.",
          "آخر إصدار قرأناه: 1.6، حُدّث في 23 يناير 2026."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "لا تحديث منذ 23 يناير 2026 (الإصدار 1.6 على App Store). قد يكون Colloqio غير مُصان: تحقق من أنه ما زال يعمل على إصدار iOS لديك وأن الصانع ما زال يردّ قبل الاعتماد عليه."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Colloqio",
        "content": [
          "**يمكنك الحصول على Colloqio من App Store لأجهزة iPhone وiPad.** لم نعثر على مستودع للشيفرة أو إصدار لنظام Android أو صفحة في Mac App Store؛ وتذكر الصفحة عبارة \"Not verified for macOS\"."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "App Store",
            "الرابط": "[Colloqio على App Store](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665)"
          },
          {
            "البند": "الموقع",
            "الرابط": "[colloqio.app](https://colloqio.app)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية Colloqio](https://colloqio.app/privacy.html)"
          },
          {
            "البند": "الشروط",
            "الرابط": "[شروط Colloqio](https://colloqio.app/terms.html)"
          },
          {
            "البند": "الأسئلة الشائعة",
            "الرابط": "[الأسئلة الشائعة لـ Colloqio](https://colloqio.app/faq.html)"
          }
        ],
        "note": "يدرج App Store التطبيق باسم \"AI Companion Colloqio Chat Bot\" من البائع Daniel Spencer (حقوق النشر DSDevelopment 2026)؛ ولا يذكر الموقع سوى Colloqio دون شركة أو عنوان."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Colloqio"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Colloqio": "1.6"
          },
          {
            "البند": "آخر تحديث",
            "Colloqio": "23 يناير 2026"
          },
          {
            "البند": "الصيانة",
            "Colloqio": "لا تحديث منذ 23 يناير 2026؛ وقد يكون غير مُصان"
          },
          {
            "البند": "الرخصة",
            "Colloqio": "مغلق المصدر"
          },
          {
            "البند": "المنصة",
            "Colloqio": "iPhone وiPad (iOS 18.6 وأحدث)"
          },
          {
            "البند": "السعر",
            "Colloqio": "مجاني؛ مع عمليات شراء داخل التطبيق"
          },
          {
            "البند": "النموذج المحلي",
            "Colloqio": "يُنزَّل مرة واحدة، نحو 2 GB"
          },
          {
            "البند": "اللغة",
            "Colloqio": "الإنجليزية (App Store)"
          },
          {
            "البند": "البائع",
            "Colloqio": "Daniel Spencer (App Store)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-colloqio",
        "title": "ما الذي يفعله Colloqio",
        "content": [
          "**Colloqio رفيق دردشة تبقى ذاكرته على الهاتف حسب صانعه.** يقول الموقع إنه يتذكر اسمك وتفضيلاتك واهتماماتك ومحادثاتك السابقة، ولا يحتاج إلى حساب، ويعمل دون اتصال بعد تنزيل النموذج.",
          "**أضاف الإصدار 1.6 اليوميات.** وفق ملاحظات الإصدار، تدردش عن يومك في مساحة مخصصة، وتختار مزاجًا من 10 خيارات (ويقترح الرفيق ما قد تشعر به)، وتضيف صورًا كذكريات، وتتصفح تقويمًا بمؤشرات المزاج، وتحافظ على سلسلة أيام متتالية، وتحصل على ملخصات يومية يولّدها الذكاء الاصطناعي. وأضاف الإصدار 1.5 نافذة تتحقق من أن ذاكرة الجهاز تكفي لتحميل الذكاء الاصطناعي المحلي.",
          "**إنشاء الصور الرمزية المميز الاختياري هو الميزة الوحيدة التي تقول سياسة الخصوصية إنها تستخدم خوادم سحابية.** كما يعرض App Store اشتراكات Premium، بينما يقول الموقع إن الصور الرمزية هي الميزة المميزة الوحيدة ولا يذكر سعرًا، فالمصدران غير متطابقين تمامًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Colloqio ليس رعاية طبية أو نفسية. تقول شروط الصانع إنه لا ينبغي الاعتماد على الذكاء الاصطناعي في النصائح الطبية أو القانونية أو المالية أو المهنية، وإنه غير مخصص لحالات الطوارئ؛ وفي الأزمات اتصل بخدمات الطوارئ المحلية أو بخط مساعدة. هذه المراجعة ليست نصيحة طبية."
          }
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "الذكاء الاصطناعي والحدود",
        "content": [
          "**ينزّل Colloqio نموذج ذكاء اصطناعي واحدًا داخل التطبيق ويشغّله على الجهاز حسب الصانع.** لا تذكر المصادر التي قرأناها اسم النموذج ولا عدد معاملاته ولا رخصته."
        ],
        "columns": [
          "البند",
          "ما يذكره المشروع",
          "الحد"
        ],
        "rows": [
          {
            "البند": "النموذج",
            "ما يذكره المشروع": "تنزيل واحد بحجم نحو 2 GB؛ دون حاجة إلى الإنترنت للدردشة",
            "الحد": "اسم النموذج غير مذكور"
          },
          {
            "البند": "العتاد",
            "ما يذكره المشروع": "يستخدم Neural Engine وMetal؛ والإصدار 1.5 يضيف تنبيه الذاكرة المنخفضة",
            "الحد": "لا حد أدنى للذاكرة مذكور"
          },
          {
            "البند": "الذاكرة",
            "ما يذكره المشروع": "يتذكر الاسم والتفضيلات والمحادثات السابقة على الجهاز",
            "الحد": "لم تختبره PromptQuorum"
          },
          {
            "البند": "اليوميات",
            "ما يذكره المشروع": "10 حالات مزاج وصور وتقويم وسلاسل أيام وملخصات بالذكاء الاصطناعي (1.6)",
            "الحد": "ليست أداة طبية"
          },
          {
            "البند": "اللغة",
            "ما يذكره المشروع": "يذكر App Store الإنجليزية",
            "الحد": "لغات أخرى غير موثقة"
          },
          {
            "البند": "الصور الرمزية",
            "ما يذكره المشروع": "ميزة مميزة اختيارية تُعالج في السحابة",
            "الحد": "الميزة السحابية الوحيدة وفق السياسة"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**يقول الصانع إن Colloqio لا يجمع بيانات ويبقي المحادثات على الجهاز.** قرأت PromptQuorum سياسة الخصوصية والشروط (حُدّثتا في ديسمبر 2025) في 22 ديسمبر 2026 ولم تفحص حركة الشبكة."
        ],
        "items": [
          "تقول السياسة إن المحادثات والذكريات والبيانات الشخصية لا تغادر الجهاز أبدًا، وإنه لا حاجة إلى حساب، وإنه لا توجد شبكات إعلانية ولا أدوات تحليل وتتبع؛ وتفيد بطاقة الخصوصية في App Store بأن المطور لا يجمع أي بيانات من التطبيق.",
          "تضيف السياسة أنه قد تُجمع تقارير أعطال مجهولة الهوية، وأنها لا تحتوي على بيانات شخصية ولا على محتوى المحادثات.",
          "في إنشاء الصور الرمزية، تقول السياسة إنه لا يُرسل إلى الخوادم السحابية للصانع سوى تفضيلات النمط المختارة، وإن الصور المُنشأة تُحذف من الخوادم بعد التسليم.",
          "تقول السياسة إن البيانات تُخزَّن في تخزين محلي مشفّر، وإن حذف التطبيق يزيلها نهائيًا دون نسخة احتياطية؛ فضع ذلك في الحسبان عند كتابة اليوميات.",
          "لا تذكر الشروط شركة ولا عنوانًا ولا بلدًا: القانون المنطبق هو \"the jurisdiction in which we operate\"."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Colloqio مقابل البدائل",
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
            "الأداة": "Colloqio",
            "اختَرها عندما": "تريد دردشة رفيق بذاكرة ويوميات مزاج وتقبل تطبيقًا دون تحديث منذ 23 يناير 2026",
            "السعر": "مجاني؛ مع عمليات شراء داخل التطبيق"
          },
          {
            "الأداة": "[Frankly AI](/ar/power-local-llm/frankly-ai-review)",
            "اختَرها عندما": "تريد تطبيق دردشة لـ iPhone بنماذج قابلة للتنزيل وشخصيات حسب المهمة",
            "السعر": "مجاني؛ مع عمليات شراء داخل التطبيق"
          },
          {
            "الأداة": "[Lekh AI](/ar/power-local-llm/lekh-ai-review)",
            "اختَرها عندما": "تريد الدردشة وأدوات الصور وخادمًا محليًا في تطبيق واحد",
            "السعر": "مجاني؛ مع عمليات شراء داخل التطبيق"
          },
          {
            "الأداة": "[Locally AI](/ar/power-local-llm/locally-ai-review)",
            "اختَرها عندما": "تريد تطبيق دردشة مجانيًا على الجهاز يعمل أيضًا على Mac",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Colloqio مجاني؟",
            "a": "يدرج App Store تطبيق Colloqio كتطبيق مجاني التنزيل مع عمليات شراء داخل التطبيق: Premium بسعر $2.99 شهريًا أو $29.99 سنويًا، و10 عمليات إنشاء صور رمزية بسعر $1.99، حسب ما قرأناه في 22 ديسمبر 2026. يقول موقع الصانع إن الرفيق الأساسي مجاني وإن الصور الرمزية هي الميزة المميزة الوحيدة، دون ذكر سعر؛ فتحقق من شاشة الدفع داخل التطبيق."
          },
          {
            "q": "هل ما زال Colloqio يُصان؟",
            "a": "يعرض App Store الإصدار 1.6 بتاريخ 23 يناير 2026 ولا تحديثًا بعده، فقد يكون التطبيق غير مُصان. وتدرج مدونة الصانع مقالات حتى 21 فبراير 2026. تحقق من أن التطبيق يعمل على إصدار iOS لديك وأن الصانع ما زال يردّ قبل الاعتماد عليه."
          },
          {
            "q": "هل يعمل Colloqio دون اتصال؟",
            "a": "يقول الصانع إنه يعمل دون اتصال تمامًا بعد تنزيل النموذج مرة واحدة بحجم نحو 2 GB. لم تختبر PromptQuorum ذلك."
          },
          {
            "q": "هل Colloqio تطبيق للصحة النفسية؟",
            "a": "لا. تقول شروط الصانع إن الذكاء الاصطناعي ليس بديلًا عن المساعدة المهنية وإنه لا ينبغي الاعتماد عليه في النصائح الطبية. وتصف ملاحظات الإصدار اليوميات بأنها وسيلة للتأمل في يومك وتتبع مزاجك، وهذا ليس رعاية طبية. وفي الأزمات اتصل بخدمات الطوارئ أو بخط مساعدة."
          },
          {
            "q": "هل Colloqio مفتوح المصدر؟",
            "a": "لم نعثر على مستودع للشيفرة، وتمنع الشروط استخراج نموذج الذكاء الاصطناعي أو إعادة استخدامه."
          },
          {
            "q": "هل توجد نسخة لنظام Mac أو Android؟",
            "a": "تغطي الصفحة أجهزة iPhone وiPad وتذكر عبارة \"Not verified for macOS\". لم نعثر على نسخة لنظام Android."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "**تحذير: لم يتلقَّ Colloqio أي تحديث منذ 23 يناير 2026 (الإصدار 1.6)، وقد يكون غير مُصان؛ تحقق قبل الاعتماد عليه.** إن كان ذلك مقبولًا، فهو يناسب أصحاب أجهزة iPhone وiPad الذين يريدون دردشة رفيق ويوميات مزاج تبقى على الجهاز حسب الصانع، في تطبيق مغلق المصدر بالإنجليزية فقط ومجاني التنزيل مع عمليات شراء داخل التطبيق.",
          "التحفظات: قد يكون التطبيق غير مُصان، واسم النموذج غير مذكور، ويصف الموقع وApp Store الميزات المميزة بصورة مختلفة، ولا يذكر الصانع شركة ولا بلدًا، ولم تختبر PromptQuorum أي ميزة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة App Store](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665) — الإصدار 1.6 وتاريخ التحديث والسعر وعمليات الشراء داخل التطبيق والمتطلبات وملاحظات الإصدار.",
          "[colloqio.app](https://colloqio.app) — موقع الصانع.",
          "[الأسئلة الشائعة](https://colloqio.app/faq.html) — حجم تنزيل النموذج والاستخدام دون اتصال وبيانات الخصوصية.",
          "[سياسة الخصوصية](https://colloqio.app/privacy.html) — التعامل مع البيانات وتقارير الأعطال وإنشاء الصور الرمزية.",
          "[الشروط](https://colloqio.app/terms.html) — شروط الخدمة والقيود والقانون المنطبق."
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
    "heroImage": "/images/colloqio-review-hero-ko.webp",
    "title": "Colloqio 리뷰: iPhone·iPad용 기기 내 AI 컴패니언과 기분 일기",
    "seoTitle": "Colloqio 리뷰: iPhone 오프라인 AI 컴패니언",
    "intro": "Colloqio는 제작자가 기기에서 실행되는 비공개 AI 컴패니언이라고 설명하는 iPhone·iPad 앱으로, 기억 기능과 버전 1.6부터 추가된 기분 일기를 제공합니다. 무료로 내려받을 수 있고 앱 내 구매가 있으며 소스는 공개되지 않았습니다. App Store에는 2026년 1월 23일 이후 업데이트가 표시되지 않습니다. 이 리뷰는 요구 사항, 가격, 개인정보 보호, 그리고 이 유지 관리 경고를 다룹니다.",
    "metaDescription": "Colloqio는 기억 기능과 기분 일기를 갖추고 기기에서 실행되는 iPhone·iPad용 AI 컴패니언입니다. 무료(앱 내 구매), 최근 업데이트 없음. 개인정보와 한계를 확인했습니다.",
    "twitterDescription": "Colloqio 리뷰: iPhone·iPad용 기기 내 AI 컴패니언과 일기. 출처를 확인했고 직접 테스트하지 않았으며 버전 1.6 이후 업데이트가 없습니다.",
    "audience": "계정 없이 대화가 기기에 남는 AI 컴패니언이나 일기 앱을 쓰고 싶은 iPhone·iPad 사용자 중 설치 전에 요구 사항, 가격 표기, 개인정보 관련 주장, 유지 관리 상태를 알고 싶은 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "colloqio review",
    "targetKeywords": [
      "colloqio 리뷰",
      "colloqio 앱",
      "colloqio AI 컴패니언",
      "colloqio 오프라인 AI",
      "colloqio 개인정보"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Colloqio는 제작자에 따르면 채팅 모델을 기기에서 실행하고, 약 2 GB 모델을 한 번 내려받은 뒤에는 오프라인으로 작동하는 iPhone·iPad용 AI 컴패니언 앱입니다.** App Store에는 2026년 1월 23일(버전 1.6) 이후 업데이트가 표시되지 않아 유지 관리되지 않을 수 있으니, 의존하기 전에 확인하십시오. 앱은 소스가 공개되지 않았고 무료로 내려받을 수 있으며 앱 내 구매가 있습니다. 이 리뷰는 App Store 목록과 제작자 웹사이트에 근거하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Colloqio는 내 iPhone에서 AI를 실행합니까?",
        "answer": "제작자에 따르면 그렇습니다. 개인정보 처리방침은 약 2 GB 모델을 한 번 내려받은 뒤 대화가 기기에서 이루어지며 채팅에는 인터넷이 필요 없다고 밝힙니다. 제작자의 클라우드 서버를 쓰는 것은 선택 사항인 프리미엄 아바타 생성뿐입니다. 확인한 출처에는 모델 이름이 나와 있지 않으며, App Store의 마지막 업데이트는 2026년 1월 23일입니다.",
        "bullets": [
          "무료로 내려받을 수 있습니다. App Store에는 앱 내 구매가 있으며 Premium은 월 $2.99 또는 연 $29.99, 아바타 생성 10회는 $1.99로 표시됩니다.",
          "iOS 또는 iPadOS 18.6 이상이 필요합니다. 모델을 내려받기 전 앱 크기는 25.3 MB입니다.",
          "확인한 최신 버전은 1.6(2026년 1월 23일 업데이트)입니다. 이후 업데이트가 없어 유지 관리되지 않을 수 있습니다."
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
        "label": "Colloqio 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-colloqio"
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
            "text": "Colloqio는 제작자에 따르면 기억을 갖춘 채팅과 기분 일기를 기기에서 제공하는 iPhone·iPad용 AI 컴패니언이지만, App Store에는 2026년 1월 23일 이후 업데이트가 표시되지 않습니다."
          },
          {
            "type": "plain-terms",
            "text": "작은 앱을 설치한 뒤 약 2 GB 모델을 한 번 내려받으면, 제작자에 따르면 이름과 취향, 지난 대화를 기억하는 컴패니언과 채팅할 수 있습니다. 버전 1.6에서는 기분 기록, 사진 추억, 하루 요약을 갖춘 일기가 추가되었습니다. 2026년 1월 23일 이후 업데이트가 없어 유지 관리되지 않을 수 있습니다."
          }
        ],
        "items": [
          "비용: 무료로 내려받을 수 있으며 App Store에는 앱 내 구매가 있습니다(Premium 월 $2.99 또는 연 $29.99, 아바타 생성 10회 $1.99).",
          "로컬 실행: 제작자에 따르면 약 2 GB를 한 번 내려받은 뒤 AI가 기기에서 실행되며, 클라우드 서버를 쓰는 것은 선택 사항인 아바타 생성뿐입니다.",
          "요구 사항: iOS 또는 iPadOS 18.6 이상. 제작자에 따르면 앱과 모델이 약 2~3 GB의 저장 공간을 사용합니다.",
          "소스 비공개. App Store에서는 영어만 제공. 제작자는 회사, 주소, 국가를 밝히지 않습니다.",
          "확인한 최신 버전: 1.6(2026년 1월 23일 업데이트)."
        ],
        "callouts": [
          {
            "type": "warning",
            "text": "2026년 1월 23일(App Store의 버전 1.6) 이후 업데이트가 없습니다. Colloqio는 유지 관리되지 않을 수 있으니, 의존하기 전에 사용 중인 iOS에서 여전히 작동하는지, 제작자가 아직 응답하는지 확인하십시오."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Colloqio 받기",
        "content": [
          "**Colloqio는 App Store에서 iPhone·iPad용으로 받을 수 있습니다.** 소스 코드 저장소, Android 버전, Mac App Store 목록은 찾지 못했으며, 목록에는 \"Not verified for macOS\"라고 표시되어 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "App Store",
            "링크": "[App Store의 Colloqio](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665)"
          },
          {
            "항목": "웹사이트",
            "링크": "[colloqio.app](https://colloqio.app)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Colloqio 개인정보 처리방침](https://colloqio.app/privacy.html)"
          },
          {
            "항목": "이용 약관",
            "링크": "[Colloqio 이용 약관](https://colloqio.app/terms.html)"
          },
          {
            "항목": "FAQ",
            "링크": "[Colloqio FAQ](https://colloqio.app/faq.html)"
          }
        ],
        "note": "App Store에는 \"AI Companion Colloqio Chat Bot\"이라는 이름으로 판매자 Daniel Spencer(저작권 표기 DSDevelopment 2026)가 등록되어 있으며, 웹사이트에는 Colloqio라는 이름만 있고 회사나 주소는 없습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Colloqio"
        ],
        "rows": [
          {
            "항목": "버전",
            "Colloqio": "1.6"
          },
          {
            "항목": "업데이트",
            "Colloqio": "2026년 1월 23일"
          },
          {
            "항목": "유지 관리",
            "Colloqio": "2026년 1월 23일 이후 업데이트 없음, 유지 관리되지 않을 수 있음"
          },
          {
            "항목": "라이선스",
            "Colloqio": "소스 비공개"
          },
          {
            "항목": "플랫폼",
            "Colloqio": "iPhone·iPad(iOS 18.6 이상)"
          },
          {
            "항목": "가격",
            "Colloqio": "무료, 앱 내 구매"
          },
          {
            "항목": "로컬 모델",
            "Colloqio": "한 번 내려받음, 약 2 GB"
          },
          {
            "항목": "언어",
            "Colloqio": "영어(App Store)"
          },
          {
            "항목": "판매자",
            "Colloqio": "Daniel Spencer(App Store)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-colloqio",
        "title": "Colloqio가 하는 일",
        "content": [
          "**Colloqio는 제작자에 따르면 기억이 휴대폰에 남는 채팅 컴패니언입니다.** 웹사이트는 이름, 취향, 관심사, 지난 대화를 기억하고, 계정이 필요 없으며, 모델을 내려받은 뒤 오프라인으로 작동한다고 설명합니다.",
          "**버전 1.6에서 일기가 추가되었습니다.** 릴리스 노트에 따르면 전용 공간에서 하루에 대해 대화하고, 10가지 기분 중에서 고르며(컴패니언이 느낄 만한 기분을 제안합니다), 사진을 추억으로 추가하고, 기분 표시가 있는 캘린더로 기록을 보고, 연속 기록을 이어 가며, AI가 생성한 하루 요약을 받을 수 있습니다. 버전 1.5에서는 로컬 AI를 불러올 메모리가 기기에 충분한지 확인하는 팝업이 추가되었습니다.",
          "**선택 사항인 프리미엄 아바타 생성은 개인정보 처리방침이 클라우드 서버를 쓴다고 밝힌 유일한 기능입니다.** App Store에는 Premium 구독도 표시되지만 웹사이트는 아바타가 유일한 프리미엄 기능이라고 하면서 가격을 밝히지 않아, 두 출처가 완전히 일치하지는 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Colloqio는 의료나 정신 건강 치료가 아닙니다. 제작자의 이용 약관은 의료, 법률, 금융, 전문 분야 조언을 AI에 의존해서는 안 되며 응급 상황용이 아니라고 밝힙니다. 위기 상황에서는 지역 응급 서비스나 상담 전화에 연락하십시오. 이 리뷰는 의학적 조언이 아닙니다."
          }
        ]
      },
      "details": {
        "id": "ai-and-limits",
        "title": "AI와 한계",
        "content": [
          "**Colloqio는 제작자에 따르면 AI 모델 하나를 앱에 내려받아 기기에서 실행합니다.** 확인한 출처에는 모델 이름, 매개변수 수, 라이선스가 나와 있지 않습니다."
        ],
        "columns": [
          "항목",
          "프로젝트 설명",
          "한계"
        ],
        "rows": [
          {
            "항목": "모델",
            "프로젝트 설명": "약 2 GB를 한 번 내려받음, 채팅에 인터넷 불필요",
            "한계": "모델 이름 미기재"
          },
          {
            "항목": "하드웨어",
            "프로젝트 설명": "Neural Engine과 Metal 사용, 1.5에서 메모리 부족 팝업 추가",
            "한계": "RAM 최소 사양 미기재"
          },
          {
            "항목": "기억",
            "프로젝트 설명": "이름, 취향, 지난 채팅을 기기에서 기억",
            "한계": "PromptQuorum 미테스트"
          },
          {
            "항목": "일기",
            "프로젝트 설명": "기분 10종, 사진, 캘린더, 연속 기록, AI 요약(1.6)",
            "한계": "의료 도구가 아님"
          },
          {
            "항목": "언어",
            "프로젝트 설명": "App Store에는 영어로 표기",
            "한계": "다른 언어는 문서화되지 않음"
          },
          {
            "항목": "아바타",
            "프로젝트 설명": "선택 사항인 프리미엄 기능, 클라우드 처리",
            "한계": "방침상 유일한 클라우드 기능"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**제작자는 Colloqio가 데이터를 수집하지 않고 대화를 기기에 둔다고 밝힙니다.** PromptQuorum은 개인정보 처리방침과 이용 약관(둘 다 2025년 12월 업데이트)을 2026년 12월 22일에 읽었으며 네트워크 트래픽은 검사하지 않았습니다."
        ],
        "items": [
          "방침에 따르면 대화, 기억, 개인 정보는 기기를 떠나지 않고, 계정이 필요 없으며, 광고 네트워크나 분석 추적기도 없습니다. App Store의 개인정보 라벨은 개발자가 앱에서 데이터를 수집하지 않는다고 표시합니다.",
          "방침은 익명화된 충돌 보고서가 수집될 수 있으며 여기에 개인 데이터나 대화 내용은 들어 있지 않다고 덧붙입니다.",
          "아바타 생성에서는 선택한 스타일 설정만 제작자의 클라우드 서버로 전송되고, 생성된 이미지는 전달 후 서버에서 삭제된다고 방침은 밝힙니다.",
          "방침에 따르면 데이터는 암호화된 로컬 저장소에 있고, 앱을 삭제하면 백업 없이 영구적으로 지워집니다. 일기를 쓸 때 유의하십시오.",
          "이용 약관에는 회사, 주소, 국가가 나와 있지 않으며 준거법은 \"the jurisdiction in which we operate\"입니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Colloqio와 대안 비교",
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
            "도구": "Colloqio",
            "이럴 때 선택": "기억을 갖춘 컴패니언 채팅과 기분 일기를 원하고, 2026년 1월 23일 이후 업데이트가 없는 앱을 감수할 수 있을 때",
            "가격": "무료, 앱 내 구매"
          },
          {
            "도구": "[Frankly AI](/ko/power-local-llm/frankly-ai-review)",
            "이럴 때 선택": "내려받는 모델과 작업별 페르소나를 갖춘 iPhone 채팅 앱을 원할 때",
            "가격": "무료, 앱 내 구매"
          },
          {
            "도구": "[Lekh AI](/ko/power-local-llm/lekh-ai-review)",
            "이럴 때 선택": "채팅, 이미지 도구, 로컬 서버를 한 앱에서 쓰고 싶을 때",
            "가격": "무료, 앱 내 구매"
          },
          {
            "도구": "[Locally AI](/ko/power-local-llm/locally-ai-review)",
            "이럴 때 선택": "Mac에서도 실행되는 무료 온디바이스 채팅 앱을 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Colloqio는 무료입니까?",
            "a": "App Store에는 Colloqio가 무료로 내려받을 수 있고 앱 내 구매로 Premium 월 $2.99 또는 연 $29.99, 아바타 생성 10회 $1.99가 있다고 표시됩니다(2026년 12월 22일 확인). 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다. 제작자 웹사이트는 기본 컴패니언이 무료이고 아바타가 유일한 프리미엄 기능이라고만 하며 가격은 밝히지 않으므로 앱 안의 결제 화면을 확인하십시오. 또한 App Store 목록은 영어만 지원한다고 표시하며, 한국어 사용에 대한 설명은 없습니다."
          },
          {
            "q": "Colloqio는 아직 유지 관리되고 있습니까?",
            "a": "App Store에는 2026년 1월 23일의 버전 1.6이 표시되고 그 이후 업데이트가 없어 유지 관리되지 않을 수 있습니다. 제작자의 블로그에는 2026년 2월 21일까지의 글이 올라와 있습니다. 의존하기 전에 사용 중인 iOS에서 앱이 작동하는지, 제작자가 아직 응답하는지 확인하십시오."
          },
          {
            "q": "Colloqio는 오프라인으로 작동합니까?",
            "a": "제작자에 따르면 약 2 GB 모델을 한 번 내려받은 뒤에는 완전히 오프라인으로 작동합니다. PromptQuorum은 이를 테스트하지 않았습니다."
          },
          {
            "q": "Colloqio는 정신 건강 앱입니까?",
            "a": "아닙니다. 제작자의 이용 약관은 AI가 전문적인 도움을 대신하지 않으며 의학적 조언을 의존해서는 안 된다고 밝힙니다. 릴리스 노트는 일기를 하루를 돌아보고 기분을 기록하는 수단으로 설명하며, 이는 의료 치료가 아닙니다. 위기 상황에서는 응급 서비스나 상담 전화에 연락하십시오."
          },
          {
            "q": "Colloqio는 오픈 소스입니까?",
            "a": "저장소는 찾지 못했으며, 이용 약관은 AI 모델의 추출이나 다른 용도로의 전용을 금지합니다."
          },
          {
            "q": "Mac 또는 Android 버전이 있습니까?",
            "a": "목록은 iPhone과 iPad를 대상으로 하며 \"Not verified for macOS\"라고 표시되어 있습니다. Android 버전은 찾지 못했습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "**경고: Colloqio는 2026년 1월 23일(버전 1.6) 이후 업데이트가 없어 유지 관리되지 않을 수 있습니다. 의존하기 전에 확인하십시오.** 이를 감수할 수 있다면, 제작자에 따르면 기기에 남는 컴패니언 채팅과 기분 일기를 소스 비공개, 영어 전용, 무료(앱 내 구매) 앱으로 쓰고 싶은 iPhone·iPad 사용자에게 맞습니다.",
          "유보 사항: 앱이 유지 관리되지 않을 수 있고, 모델 이름이 밝혀지지 않았으며, 웹사이트와 App Store가 프리미엄 기능을 다르게 설명하고, 제작자가 회사나 국가를 밝히지 않으며, PromptQuorum이 어떤 기능도 테스트하지 않았다는 점입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[App Store 목록](https://apps.apple.com/us/app/ai-companion-colloqio-chat-bot/id6756658665) — 버전 1.6, 업데이트 날짜, 가격, 앱 내 구매, 요구 사항, 릴리스 노트.",
          "[colloqio.app](https://colloqio.app) — 제작자 웹사이트.",
          "[FAQ](https://colloqio.app/faq.html) — 모델 다운로드 크기, 오프라인 사용, 데이터 관련 설명.",
          "[개인정보 처리방침](https://colloqio.app/privacy.html) — 데이터 처리, 충돌 보고서, 아바타 생성.",
          "[이용 약관](https://colloqio.app/terms.html) — 이용 약관, 책임 제한, 준거법."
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
