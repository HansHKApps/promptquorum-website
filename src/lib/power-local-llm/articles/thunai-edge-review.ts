// Thunai Edge Review: bot-free call recorder for Mac and Windows with optional local, cloud or hybrid AI
// Slug: thunai-edge-review
// Facts read 2026-12-22 from the maker's own pages only: thunai.ai/edge (product page incl. FAQ and security section), thunai.ai/about, thunai.ai/privacy-policy (effective 2024-11-23), thunai.ai/terms-of-service (updated 2025-06-17)
// and the Mac App Store listing id6758013071 (version 1.0.3, 2026-11-28). The martechcube news article was not used. Not hands-on tested, no network capture; vendor claims are attributed.
// Stale-project warning is OFF (version 1.0.3 released 2026-11-28, 24 days before the run). HQ flag US: thunai.ai/about "Headquarters: Branchburg, New Jersey"; the terms name courts in India and the United States.
// ja/ko local example: the language FAQ names Japanese / Korean as not mentioned on the pages read (App Store lists English only).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/thunai-edge-review-hero-en.webp",
    "title": "Thunai Edge Review: Bot-Free Call Recorder with Optional Local AI for Mac and Windows",
    "seoTitle": "Thunai Edge Review: Bot-Free Calls, Optional Local AI",
    "intro": "Thunai Edge is a desktop assistant from Thunai AI that records calls and meetings from your own computer and turns them into summaries and follow-up actions; the vendor says no bot joins the call. According to the vendor, it can run speech and AI models on the computer itself, use cloud models through your own API keys, or combine both. This review covers the modes, where data goes, the price statements and what stays unclear.",
    "metaDescription": "Thunai Edge records calls without a bot on Mac and Windows. Local, cloud and hybrid AI, free to install with a 10-day premium trial. Privacy and limits checked.",
    "twitterDescription": "Thunai Edge review: bot-free call recorder for Mac and Windows with local, cloud and hybrid AI modes, free to install. Vendor claims attributed, not hands-on tested.",
    "audience": "Support, sales and operations staff and IT buyers on Mac or Windows who want a bot-free call recorder and need to know where audio goes, what the free install includes and which claims are unverified.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "thunai edge review",
    "targetKeywords": [
      "thunai edge review",
      "thunai edge",
      "bot-free call recorder",
      "local ai meeting assistant",
      "thunai edge mac app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Thunai Edge is a free-to-install desktop assistant for Mac and Windows that records calls and screen activity without a meeting bot and, according to the vendor, can process audio, screen content and transcripts with AI models on your own computer, with optional Cloud and Hybrid modes that use your own API keys.** The Mac app needs macOS 15 and an Apple M1 chip or later, and the pages read give no plan prices after a 10-day premium trial. This review rests on the vendor's own pages and the Mac App Store listing, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Thunai Edge run its AI locally?",
        "answer": "Partly, according to the vendor. The product page offers three modes: Local AI, which it says runs models on the device (it shows Llama, Whisper, Gemma 4 and Mistral), Cloud AI with your own API keys for OpenAI, Anthropic or Gemini, and Hybrid, which combines the two. The page says audio, screen activity and transcripts stay on the PC unless you switch on Cloud or Hybrid mode.",
        "bullets": [
          "Free to install; the page says 10 days of full access to premium features and lists no plan prices.",
          "The Mac app needs macOS 15 or later and an Apple M1 chip or later; a Windows download is also offered, and Linux is listed as coming soon.",
          "Latest version read: 1.0.3 on the Mac App Store, released on 28 November 2026."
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
        "label": "Get Thunai Edge",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-thunai-edge"
      },
      {
        "label": "Editions and AI",
        "anchor": "ai-modes"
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
            "text": "Thunai Edge is a free-to-install desktop assistant for Mac and Windows that records calls without a meeting bot and, according to the vendor, can run speech and AI models on your own computer."
          },
          {
            "type": "plain-terms",
            "text": "You install the app and choose Local AI, Cloud AI with your own keys or Hybrid. According to the vendor, Edge then records your computer's audio and microphone during calls, writes a summary and runs follow-up actions such as a meeting brief or minutes."
          }
        ],
        "items": [
          "Desktop app from Thunai AI (Thunai Inc) for macOS 15 or later on an Apple M1 chip or newer, and for Windows; Linux is listed as coming soon.",
          "Free to install with 10 days of full access to premium features; the pages read give no plan prices, and the vendor says recording is unlimited on every plan.",
          "According to the vendor, Local AI keeps audio, screen activity and transcripts on the PC, and Cloud or Hybrid mode uses only the API keys you provide; the optional Thunai CX Cloud receives only what you choose to send.",
          "The vendor says Edge asks for consent before it records; check the recording rules that apply to your calls. PromptQuorum did not test the app."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Thunai Edge",
        "content": [
          "**Download Thunai Edge from the Mac App Store or from the maker's Windows download page.** The Mac listing is free, 31.3 MB, and requires macOS 15.0 or later and a Mac with an Apple M1 chip or later; the product page lists Linux as coming soon."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[thunai.ai/edge](https://www.thunai.ai/edge)"
          },
          {
            "Item": "Mac download",
            "Link": "[Thunai Edge on the Mac App Store](https://apps.apple.com/us/app/thunai-edge/id6758013071)"
          },
          {
            "Item": "Windows download",
            "Link": "[Windows download page](https://marketplace.thunai.ai/download/latest/thunaiedge/windows)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Thunai privacy policy](https://www.thunai.ai/privacy-policy)"
          },
          {
            "Item": "Terms",
            "Link": "[Thunai terms of service](https://www.thunai.ai/terms-of-service)"
          },
          {
            "Item": "Company",
            "Link": "[About Thunai](https://www.thunai.ai/about)"
          }
        ],
        "note": "The product page says free to install with 10 days of full access to premium features, and unlimited recording on every plan. It lists no plan prices."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Thunai Edge"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Thunai Edge": "1.0.3 (Mac App Store)"
          },
          {
            "Attribute": "Released",
            "Thunai Edge": "28 November 2026"
          },
          {
            "Attribute": "Last updated",
            "Thunai Edge": "Version 1.0.3, 28 November 2026"
          },
          {
            "Attribute": "Licence",
            "Thunai Edge": "Proprietary (closed source)"
          },
          {
            "Attribute": "Platform",
            "Thunai Edge": "macOS 15+ (Apple M1 or later); Windows"
          },
          {
            "Attribute": "Price",
            "Thunai Edge": "Free install; 10 days premium; plans not listed"
          },
          {
            "Attribute": "Maker",
            "Thunai Edge": "Thunai AI (Thunai Inc)"
          },
          {
            "Attribute": "Headquarters",
            "Thunai Edge": "Branchburg, New Jersey, USA (About page)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunai-edge",
        "title": "What Thunai Edge Does",
        "content": [
          "**According to the vendor, Thunai Edge is a desktop assistant that listens to a call, watches what is on screen and handles the follow-up work.** The vendor says it records desktop audio and microphone input with no bot joining the meeting and works with the apps already on screen, so no integration project is needed.",
          "The product page names Edge Actions such as Meeting Brief, MOM Sender (minutes of meeting) and CRM Updater, with more than 10 ready workflows, custom actions that you teach Edge by recording a workflow, and an Edge MCP Server. The Mac App Store notes for 1.0.3 add live translation, a live transcript card and transcription for 13 Indian languages."
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "AI Modes and Hardware",
        "content": [
          "**Edge offers three ways to run AI: Local AI, Cloud AI with your own keys, and Hybrid.** The product page shows Llama, Whisper, Gemma 4 and Mistral as local models and OpenAI, Anthropic and Gemini for the cloud mode; it gives no model sizes or versions.",
          "The page has a laptop checker that rates voice, text and vision AI for a Mac or Windows PC and says your hardware sets the speed. PromptQuorum did not install Edge or run a model with it."
        ],
        "columns": [
          "Item",
          "What the vendor says"
        ],
        "rows": [
          {
            "Item": "Local AI",
            "What the vendor says": "Models run on the device; works offline"
          },
          {
            "Item": "Cloud AI (own keys)",
            "What the vendor says": "Your OpenAI, Anthropic or Gemini keys"
          },
          {
            "Item": "Hybrid",
            "What the vendor says": "Local and cloud models routed per task"
          },
          {
            "Item": "Thunai CX Cloud",
            "What the vendor says": "Optional; only what you choose to send"
          },
          {
            "Item": "Mac requirement",
            "What the vendor says": "macOS 15+, Apple M1 or later (App Store)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the vendor, in Local AI mode audio, screen activity and transcripts are processed on the PC and stay there.** The same page lists what can leave the device."
        ],
        "items": [
          "Cloud and Hybrid modes use cloud models that you connect; the page says Edge uses only the API keys you provide, and your team sets the keys, models and policy.",
          "The optional Thunai CX Cloud is for features such as live agent assist and call scoring; the vendor says you choose what to send and everything else stays local.",
          "The Mac App Store privacy label, filled in by the developer and not verified by Apple, says Data Not Collected.",
          "The vendor says Edge asks for consent before every recording and joins no bot; the page also shows SOC 2 Type II, GDPR, ISO 42001 and HIPAA badges for Thunai, which PromptQuorum did not check.",
          "The privacy policy read (effective 23 November 2024) covers the thunai.ai website and app.thunai.ai and does not describe Edge's on-device processing separately. PromptQuorum did not inspect network traffic or verify these statements."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Thunai Edge vs. Alternatives",
        "content": [
          "These meeting and call tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Thunai Edge",
            "Pick it when": "You want a bot-free call recorder with optional local models and workflow actions",
            "Price": "Free install; closed source"
          },
          {
            "Tool": "[Anarlog](/power-local-llm/anarlog-review)",
            "Pick it when": "You want open-source, bot-free meeting notes",
            "Price": "Freemium; MIT"
          },
          {
            "Tool": "[Wafflenote](/power-local-llm/wafflenote-review)",
            "Pick it when": "You want a Windows and Mac notetaker that is local by default",
            "Price": "Freemium; closed source"
          },
          {
            "Tool": "[Perfect Memory](/power-local-llm/perfect-memory-review)",
            "Pick it when": "You want a Windows and Mac assistant with screen and meeting recall",
            "Price": "Freemium; closed source"
          },
          {
            "Tool": "[Minutes](/power-local-llm/minutes-review)",
            "Pick it when": "You want a free MIT recorder that keeps notes as Markdown files",
            "Price": "Free; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Thunai Edge free?",
            "a": "Free to install, according to the product page and the Mac App Store listing. The page says you get 10 days of full access to premium features and that recording is unlimited on every plan; it lists no prices for the plans after the trial, so ask the vendor before relying on a free tier."
          },
          {
            "q": "Does Thunai Edge work offline?",
            "a": "According to the vendor, Local AI keeps working without an internet connection, so nothing has to be sent out. Cloud and Hybrid modes use cloud models with your own API keys and need a connection. PromptQuorum did not test offline use."
          },
          {
            "q": "Which languages does Thunai Edge support?",
            "a": "The pages read give no language list. The Mac App Store lists English as the app language, and the notes for 1.0.3 mention live translation and transcription for 13 Indian languages."
          },
          {
            "q": "Does Thunai Edge ask before recording?",
            "a": "The vendor says Edge asks for consent before every recording and that no bot joins the call. Whether that meets the recording-consent rules in your country or company is for you to check; PromptQuorum did not test the consent prompt. This is not legal advice."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Thunai Edge suits support, sales and operations teams on a recent Mac or a Windows PC who want a bot-free call recorder with optional local AI models and workflow actions, and who want a free install to try first.",
          "The reservations: it is closed source, the pages read publish no plan prices after the 10-day trial, the privacy policy read does not describe Edge separately, the Mac app needs macOS 15 and an Apple M1 chip or later, the vendor's local-processing, compliance and customer-result statements were not verified, and PromptQuorum did not test the app hands-on."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Thunai Edge product page](https://www.thunai.ai/edge) — modes, security section, FAQ and download buttons.",
          "[Thunai Edge on the Mac App Store](https://apps.apple.com/us/app/thunai-edge/id6758013071) — version 1.0.3, requirements, release notes and privacy label.",
          "[Thunai privacy policy](https://www.thunai.ai/privacy-policy) — effective 23 November 2024.",
          "[Thunai terms of service](https://www.thunai.ai/terms-of-service) — last updated 17 June 2025.",
          "[About Thunai](https://www.thunai.ai/about) — company headquarters and offices."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local Voice and Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared) — speech tools side by side.",
          "[Anarlog review](/power-local-llm/anarlog-review) — an open-source, bot-free meeting notepad.",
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
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/thunai-edge-review-hero-de.webp",
    "title": "Thunai Edge im Test: Anrufrekorder ohne Bot mit optionaler lokaler KI für Mac und Windows",
    "seoTitle": "Thunai Edge im Test: Anrufe ohne Bot, lokale KI optional",
    "intro": "Thunai Edge ist ein Desktop-Assistent von Thunai AI, der Anrufe und Meetings auf Ihrem Rechner aufzeichnet und daraus Zusammenfassungen und Folgeaktionen erstellt; laut Anbieter nimmt kein Bot am Gespräch teil. Laut Anbieter kann er Sprach- und KI-Modelle auf dem Rechner selbst ausführen, Cloud-Modelle über Ihre eigenen API-Schlüssel nutzen oder beides kombinieren. Der Test behandelt die Modi, den Weg der Daten, die Preisangaben und offene Punkte.",
    "metaDescription": "Thunai Edge zeichnet Anrufe auf Mac und Windows ohne Bot auf. Lokale, Cloud- und Hybrid-KI, gratis installierbar, 10 Tage Premium. Datenschutz und Grenzen geprüft.",
    "twitterDescription": "Thunai Edge im Test: Anrufrekorder ohne Bot für Mac und Windows mit lokaler, Cloud- und Hybrid-KI, kostenlos installierbar. Herstellerangaben zugeordnet, nicht praktisch getestet.",
    "audience": "Support-, Vertriebs- und Betriebsteams sowie IT-Einkäufer auf Mac oder Windows, die einen Anrufrekorder ohne Bot suchen und wissen müssen, wohin das Audio geht, was die kostenlose Installation umfasst und welche Angaben ungeprüft sind.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "thunai edge review",
    "targetKeywords": [
      "thunai edge test",
      "thunai edge",
      "anrufrekorder ohne bot",
      "lokaler ki meeting-assistent",
      "thunai edge mac app"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Thunai Edge ist ein kostenlos installierbarer Desktop-Assistent für Mac und Windows, der Anrufe und Bildschirmaktivität ohne Meeting-Bot aufzeichnet und laut Anbieter Audio, Bildschirminhalte und Transkripte mit KI-Modellen auf Ihrem eigenen Rechner verarbeiten kann; optional gibt es Cloud- und Hybridmodi mit Ihren eigenen API-Schlüsseln.** Die Mac-App braucht macOS 15 und einen Apple-M1-Chip oder neuer, und die gelesenen Seiten nennen nach einer 10-tägigen Premium-Testphase keine Tarifpreise. Der Test beruht auf den Seiten des Anbieters und dem Eintrag im Mac App Store, nicht auf einem praktischen Test.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft die KI von Thunai Edge lokal?",
        "answer": "Teilweise, laut Anbieter. Die Produktseite bietet drei Modi: Local AI, die laut Anbieter Modelle auf dem Gerät ausführt (gezeigt werden Llama, Whisper, Gemma 4 und Mistral), Cloud AI mit eigenen API-Schlüsseln für OpenAI, Anthropic oder Gemini sowie Hybrid, das beides kombiniert. Laut Seite bleiben Audio, Bildschirmaktivität und Transkripte auf dem PC, solange Sie Cloud oder Hybrid nicht einschalten.",
        "bullets": [
          "Kostenlos installierbar; laut Seite gibt es 10 Tage vollen Zugriff auf Premium-Funktionen, Tarifpreise werden nicht genannt.",
          "Die Mac-App braucht macOS 15 oder neuer und einen Apple-M1-Chip oder neuer; ein Windows-Download wird ebenfalls angeboten, Linux ist als „bald verfügbar“ aufgeführt.",
          "Zuletzt gelesene Version: 1.0.3 im Mac App Store, veröffentlicht am 28. November 2026."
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
        "label": "Thunai Edge holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-thunai-edge"
      },
      {
        "label": "Editionen und KI",
        "anchor": "ai-modes"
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
            "text": "Thunai Edge ist ein kostenlos installierbarer Desktop-Assistent für Mac und Windows, der Anrufe ohne Meeting-Bot aufzeichnet und laut Anbieter Sprach- und KI-Modelle auf Ihrem eigenen Rechner ausführen kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren die App und wählen Local AI, Cloud AI mit eigenen Schlüsseln oder Hybrid. Laut Anbieter nimmt Edge danach während der Anrufe das Audio und das Mikrofon Ihres Rechners auf, erstellt eine Zusammenfassung und führt Folgeaktionen wie ein Meeting-Briefing oder ein Protokoll aus."
          }
        ],
        "items": [
          "Desktop-App von Thunai AI (Thunai Inc) für macOS 15 oder neuer mit Apple-M1-Chip oder neuer sowie für Windows; Linux ist als „bald verfügbar“ aufgeführt.",
          "Kostenlos installierbar mit 10 Tagen vollem Zugriff auf Premium-Funktionen; die gelesenen Seiten nennen keine Tarifpreise, und laut Anbieter ist die Aufzeichnung in jedem Tarif unbegrenzt.",
          "Laut Anbieter hält Local AI Audio, Bildschirmaktivität und Transkripte auf dem PC, und der Cloud- oder Hybridmodus nutzt nur die von Ihnen angegebenen API-Schlüssel; die optionale Thunai CX Cloud erhält nur, was Sie senden.",
          "Laut Anbieter fragt Edge vor jeder Aufzeichnung nach Einwilligung; prüfen Sie die für Ihre Anrufe geltenden Aufzeichnungsregeln. PromptQuorum hat die App nicht getestet."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Thunai Edge laden",
        "content": [
          "**Laden Sie Thunai Edge im Mac App Store oder auf der Windows-Download-Seite des Herstellers.** Der Mac-Eintrag ist kostenlos, 31,3 MB groß und verlangt macOS 15.0 oder neuer sowie einen Mac mit Apple-M1-Chip oder neuer; die Produktseite führt Linux als „bald verfügbar“."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[thunai.ai/edge](https://www.thunai.ai/edge)"
          },
          {
            "Angebot": "Mac-Download",
            "Link": "[Thunai Edge im Mac App Store](https://apps.apple.com/us/app/thunai-edge/id6758013071)"
          },
          {
            "Angebot": "Windows-Download",
            "Link": "[Windows-Download-Seite](https://marketplace.thunai.ai/download/latest/thunaiedge/windows)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung von Thunai](https://www.thunai.ai/privacy-policy)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen von Thunai](https://www.thunai.ai/terms-of-service)"
          },
          {
            "Angebot": "Unternehmen",
            "Link": "[Über Thunai](https://www.thunai.ai/about)"
          }
        ],
        "note": "Laut Produktseite ist die Installation kostenlos, mit 10 Tagen vollem Zugriff auf Premium-Funktionen und unbegrenzter Aufzeichnung in jedem Tarif. Tarifpreise werden nicht genannt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Thunai Edge"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Thunai Edge": "1.0.3 (Mac App Store)"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Thunai Edge": "28. November 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Thunai Edge": "Version 1.0.3, 28. November 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Thunai Edge": "Proprietär (Closed Source)"
          },
          {
            "Merkmal": "Plattform",
            "Thunai Edge": "macOS 15+ (Apple M1 oder neuer); Windows"
          },
          {
            "Merkmal": "Preis",
            "Thunai Edge": "Kostenlos installierbar; 10 Tage Premium; Tarife offen"
          },
          {
            "Merkmal": "Entwickler",
            "Thunai Edge": "Thunai AI (Thunai Inc)"
          },
          {
            "Merkmal": "Firmensitz",
            "Thunai Edge": "Branchburg, New Jersey, USA (Über-uns-Seite)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunai-edge",
        "title": "Was Thunai Edge kann",
        "content": [
          "**Laut Anbieter ist Thunai Edge ein Desktop-Assistent, der einem Anruf zuhört, den Bildschirminhalt beobachtet und die Nacharbeit übernimmt.** Laut Anbieter nimmt er Desktop-Audio und Mikrofon auf, ohne dass ein Bot am Meeting teilnimmt, und arbeitet mit den Apps, die ohnehin auf dem Bildschirm laufen, sodass kein Integrationsprojekt nötig ist.",
          "Die Produktseite nennt Edge Actions wie Meeting Brief, MOM Sender (Protokoll) und CRM Updater mit mehr als 10 fertigen Workflows, eigene Aktionen, die Sie Edge durch Aufzeichnen eines Ablaufs beibringen, sowie einen Edge-MCP-Server. Die Hinweise zu 1.0.3 im Mac App Store ergänzen Live-Übersetzung, eine Live-Transkript-Karte und Transkription für 13 indische Sprachen."
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "KI-Modi und Hardware",
        "content": [
          "**Edge bietet drei Wege, KI auszuführen: Local AI, Cloud AI mit eigenen Schlüsseln und Hybrid.** Die Produktseite zeigt Llama, Whisper, Gemma 4 und Mistral als lokale Modelle und OpenAI, Anthropic und Gemini für den Cloud-Modus; Modellgrößen oder -versionen nennt sie nicht.",
          "Die Seite hat einen Laptop-Check, der Sprach-, Text- und Bild-KI für einen Mac oder Windows-PC bewertet, und sagt, dass Ihre Hardware das Tempo bestimmt. PromptQuorum hat Edge nicht installiert und kein Modell damit betrieben."
        ],
        "columns": [
          "Punkt",
          "Laut Anbieter"
        ],
        "rows": [
          {
            "Punkt": "Local AI",
            "Laut Anbieter": "Modelle laufen auf dem Gerät; offline nutzbar"
          },
          {
            "Punkt": "Cloud AI (eigene Schlüssel)",
            "Laut Anbieter": "Ihre OpenAI-, Anthropic- oder Gemini-Schlüssel"
          },
          {
            "Punkt": "Hybrid",
            "Laut Anbieter": "Lokale und Cloud-Modelle je Aufgabe verteilt"
          },
          {
            "Punkt": "Thunai CX Cloud",
            "Laut Anbieter": "Optional; nur was Sie senden"
          },
          {
            "Punkt": "Mac-Voraussetzung",
            "Laut Anbieter": "macOS 15+, Apple M1 oder neuer (App Store)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Anbieter werden im Local-AI-Modus Audio, Bildschirmaktivität und Transkripte auf dem PC verarbeitet und bleiben dort.** Dieselbe Seite nennt, was das Gerät verlassen kann."
        ],
        "items": [
          "Cloud- und Hybridmodus nutzen Cloud-Modelle, die Sie anbinden; laut Seite verwendet Edge nur die von Ihnen angegebenen API-Schlüssel, und Ihr Team legt Schlüssel, Modelle und Richtlinie fest.",
          "Die optionale Thunai CX Cloud dient Funktionen wie Live-Agentenhilfe und Anrufbewertung; laut Anbieter wählen Sie, was gesendet wird, alles andere bleibt lokal.",
          "Das Datenschutzlabel im Mac App Store, vom Entwickler ausgefüllt und nicht von Apple geprüft, lautet „Daten werden nicht erhoben“.",
          "Laut Anbieter fragt Edge vor jeder Aufzeichnung nach Einwilligung und schickt keinen Bot ins Gespräch; die Seite zeigt außerdem Siegel für SOC 2 Type II, DSGVO, ISO 42001 und HIPAA für Thunai, die PromptQuorum nicht geprüft hat.",
          "Die gelesene Datenschutzerklärung (gültig ab 23. November 2024) betrifft die Website thunai.ai und app.thunai.ai und beschreibt die Verarbeitung von Edge auf dem Gerät nicht gesondert. PromptQuorum hat den Netzwerkverkehr nicht untersucht und diese Angaben nicht überprüft."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Thunai Edge im Vergleich",
        "content": [
          "Diese Meeting- und Anruf-Tools stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Thunai Edge",
            "Wählen, wenn": "Sie einen Anrufrekorder ohne Bot mit optionalen lokalen Modellen und Workflow-Aktionen wollen",
            "Preis": "Kostenlos installierbar; Closed Source"
          },
          {
            "Tool": "[Anarlog](/de/power-local-llm/anarlog-review)",
            "Wählen, wenn": "Sie quelloffene Meeting-Notizen ohne Bot wollen",
            "Preis": "Freemium; MIT"
          },
          {
            "Tool": "[Wafflenote](/de/power-local-llm/wafflenote-review)",
            "Wählen, wenn": "Sie eine standardmäßig lokale Notiz-App für Windows und Mac wollen",
            "Preis": "Freemium; Closed Source"
          },
          {
            "Tool": "[Perfect Memory](/de/power-local-llm/perfect-memory-review)",
            "Wählen, wenn": "Sie einen Assistenten für Windows und Mac mit Bildschirm- und Meeting-Erinnerung wollen",
            "Preis": "Freemium; Closed Source"
          },
          {
            "Tool": "[Minutes](/de/power-local-llm/minutes-review)",
            "Wählen, wenn": "Sie einen kostenlosen MIT-Rekorder wollen, der Notizen als Markdown-Dateien ablegt",
            "Preis": "Kostenlos; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Thunai Edge kostenlos?",
            "a": "Laut Produktseite und Mac-App-Store-Eintrag ist die Installation kostenlos. Die Seite nennt 10 Tage vollen Zugriff auf Premium-Funktionen und unbegrenzte Aufzeichnung in jedem Tarif; Preise der Tarife nach der Testphase nennt sie nicht, fragen Sie also den Anbieter, bevor Sie sich auf eine kostenlose Stufe verlassen."
          },
          {
            "q": "Funktioniert Thunai Edge offline?",
            "a": "Laut Anbieter läuft Local AI auch ohne Internetverbindung weiter, sodass nichts gesendet werden muss. Cloud- und Hybridmodus nutzen Cloud-Modelle mit Ihren eigenen API-Schlüsseln und brauchen eine Verbindung. PromptQuorum hat die Offline-Nutzung nicht getestet."
          },
          {
            "q": "Welche Sprachen unterstützt Thunai Edge?",
            "a": "Die gelesenen Seiten enthalten keine Sprachliste. Der Mac App Store nennt Englisch als App-Sprache, und die Hinweise zu 1.0.3 erwähnen Live-Übersetzung und Transkription für 13 indische Sprachen."
          },
          {
            "q": "Fragt Thunai Edge vor der Aufzeichnung nach?",
            "a": "Laut Anbieter fragt Edge vor jeder Aufzeichnung nach Einwilligung und es nimmt kein Bot am Gespräch teil. Ob das die Einwilligungsregeln in Ihrem Land oder Unternehmen erfüllt, müssen Sie selbst prüfen; PromptQuorum hat die Einwilligungsabfrage nicht getestet. Dies ist keine Rechtsberatung."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Thunai Edge eignet sich für Support-, Vertriebs- und Betriebsteams mit aktuellem Mac oder Windows-PC, die einen Anrufrekorder ohne Bot mit optionalen lokalen KI-Modellen und Workflow-Aktionen wollen und zuerst kostenlos installieren möchten.",
          "Die Vorbehalte: Die App ist Closed Source, die gelesenen Seiten nennen nach der 10-tägigen Testphase keine Tarifpreise, die gelesene Datenschutzerklärung beschreibt Edge nicht gesondert, die Mac-App braucht macOS 15 und einen Apple-M1-Chip oder neuer, die Angaben des Anbieters zu lokaler Verarbeitung, Compliance und Kundenergebnissen wurden nicht überprüft, und PromptQuorum hat die App nicht praktisch getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Thunai-Edge-Produktseite](https://www.thunai.ai/edge) — Modi, Sicherheitsabschnitt, FAQ und Download-Schaltflächen.",
          "[Thunai Edge im Mac App Store](https://apps.apple.com/us/app/thunai-edge/id6758013071) — Version 1.0.3, Voraussetzungen, Hinweise zur Version und Datenschutzlabel.",
          "[Datenschutzerklärung von Thunai](https://www.thunai.ai/privacy-policy) — gültig ab 23. November 2024.",
          "[Nutzungsbedingungen von Thunai](https://www.thunai.ai/terms-of-service) — zuletzt aktualisiert am 17. Juni 2025.",
          "[Über Thunai](https://www.thunai.ai/about) — Firmensitz und Standorte."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale Sprach- und Audio-Werkzeuge im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Sprachwerkzeuge nebeneinander.",
          "[Anarlog-Rezension](/de/power-local-llm/anarlog-review) — ein quelloffenes Meeting-Notizbuch ohne Bot.",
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
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/thunai-edge-review-hero-es.webp",
    "title": "Reseña de Thunai Edge: grabador de llamadas sin bot con IA local opcional para Mac y Windows",
    "seoTitle": "Reseña de Thunai Edge: llamadas sin bot, IA local opcional",
    "intro": "Thunai Edge es un asistente de escritorio de Thunai AI que graba llamadas y reuniones desde tu propio ordenador y las convierte en resúmenes y acciones de seguimiento; según el proveedor, ningún bot entra en la llamada. Según el proveedor, puede ejecutar modelos de voz y de IA en el propio equipo, usar modelos en la nube con tus propias claves de API o combinar ambas opciones. Esta reseña cubre los modos, el destino de los datos, lo que se dice del precio y lo que queda sin aclarar.",
    "metaDescription": "Thunai Edge graba llamadas sin bot en Mac y Windows. IA local, en la nube e híbrida, gratis de instalar con 10 días premium. Privacidad y límites revisados.",
    "twitterDescription": "Reseña de Thunai Edge: grabador de llamadas sin bot para Mac y Windows con IA local, en la nube e híbrida, gratis de instalar. Afirmaciones del proveedor atribuidas, sin pruebas prácticas.",
    "audience": "Personal de soporte, ventas y operaciones y responsables de TI en Mac o Windows que quieren un grabador de llamadas sin bot y necesitan saber adónde va el audio, qué incluye la instalación gratuita y qué afirmaciones no están verificadas.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "thunai edge review",
    "targetKeywords": [
      "reseña thunai edge",
      "thunai edge",
      "grabador de llamadas sin bot",
      "asistente de reuniones con ia local",
      "thunai edge app mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Thunai Edge es un asistente de escritorio para Mac y Windows, gratuito de instalar, que graba llamadas y la actividad de la pantalla sin bot de reuniones y que, según el proveedor, puede procesar audio, contenido de pantalla y transcripciones con modelos de IA en tu propio equipo, con modos opcionales en la nube e híbrido que usan tus propias claves de API.** La app para Mac requiere macOS 15 y un chip Apple M1 o posterior, y las páginas leídas no indican precios de planes tras una prueba premium de 10 días. Esta reseña se basa en las páginas del proveedor y en la ficha de la Mac App Store, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Thunai Edge ejecuta su IA en local?",
        "answer": "En parte, según el proveedor. La página del producto ofrece tres modos: Local AI, que según el proveedor ejecuta modelos en el dispositivo (muestra Llama, Whisper, Gemma 4 y Mistral), Cloud AI con tus propias claves de API para OpenAI, Anthropic o Gemini, e Hybrid, que combina ambos. La página indica que el audio, la actividad de pantalla y las transcripciones permanecen en el PC salvo que actives el modo Cloud o Hybrid.",
        "bullets": [
          "Gratis de instalar; la página indica 10 días de acceso completo a funciones premium y no publica precios de planes.",
          "La app para Mac requiere macOS 15 o posterior y un chip Apple M1 o posterior; también se ofrece una descarga para Windows y Linux figura como próximamente.",
          "Última versión leída: 1.0.3 en la Mac App Store, publicada el 28 de noviembre de 2026."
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
        "label": "Obtener Thunai Edge",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-thunai-edge"
      },
      {
        "label": "Modos de IA",
        "anchor": "ai-modes"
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Thunai Edge es un asistente de escritorio para Mac y Windows, gratuito de instalar, que graba llamadas sin bot de reuniones y que, según el proveedor, puede ejecutar modelos de voz y de IA en tu propio equipo."
          },
          {
            "type": "plain-terms",
            "text": "Instalas la app y eliges Local AI, Cloud AI con tus propias claves o Hybrid. Según el proveedor, Edge graba después el audio y el micrófono de tu equipo durante las llamadas, redacta un resumen y ejecuta acciones de seguimiento, como un informe previo de la reunión o el acta."
          }
        ],
        "items": [
          "App de escritorio de Thunai AI (Thunai Inc) para macOS 15 o posterior con chip Apple M1 o superior y para Windows; Linux figura como próximamente.",
          "Gratis de instalar con 10 días de acceso completo a funciones premium; las páginas leídas no dan precios de planes y, según el proveedor, la grabación es ilimitada en todos los planes.",
          "Según el proveedor, Local AI mantiene el audio, la actividad de pantalla y las transcripciones en el PC, y el modo Cloud o Hybrid solo usa las claves de API que tú aportas; la Thunai CX Cloud opcional recibe solo lo que decides enviar.",
          "Según el proveedor, Edge pide consentimiento antes de grabar; revisa las normas de grabación que se aplican a tus llamadas. PromptQuorum no probó la app."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Thunai Edge",
        "content": [
          "**Descarga Thunai Edge desde la Mac App Store o desde la página de descarga para Windows del fabricante.** La ficha para Mac es gratuita, pesa 31,3 MB y requiere macOS 15.0 o posterior y un Mac con chip Apple M1 o posterior; la página del producto indica Linux como próximamente."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[thunai.ai/edge](https://www.thunai.ai/edge)"
          },
          {
            "Elemento": "Descarga para Mac",
            "Enlace": "[Thunai Edge en la Mac App Store](https://apps.apple.com/us/app/thunai-edge/id6758013071)"
          },
          {
            "Elemento": "Descarga para Windows",
            "Enlace": "[Página de descarga para Windows](https://marketplace.thunai.ai/download/latest/thunaiedge/windows)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de Thunai](https://www.thunai.ai/privacy-policy)"
          },
          {
            "Elemento": "Términos",
            "Enlace": "[Términos del servicio de Thunai](https://www.thunai.ai/terms-of-service)"
          },
          {
            "Elemento": "Empresa",
            "Enlace": "[Acerca de Thunai](https://www.thunai.ai/about)"
          }
        ],
        "note": "La página del producto indica instalación gratuita con 10 días de acceso completo a funciones premium y grabación ilimitada en todos los planes. No publica precios de planes."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Thunai Edge"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Thunai Edge": "1.0.3 (Mac App Store)"
          },
          {
            "Atributo": "Publicada",
            "Thunai Edge": "28 de noviembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Thunai Edge": "Versión 1.0.3, 28 de noviembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Thunai Edge": "Propietaria (código cerrado)"
          },
          {
            "Atributo": "Plataforma",
            "Thunai Edge": "macOS 15+ (Apple M1 o posterior); Windows"
          },
          {
            "Atributo": "Precio",
            "Thunai Edge": "Instalación gratis; 10 días premium; planes sin precio"
          },
          {
            "Atributo": "Desarrollador",
            "Thunai Edge": "Thunai AI (Thunai Inc)"
          },
          {
            "Atributo": "Sede",
            "Thunai Edge": "Branchburg, Nueva Jersey, EE. UU. (página Acerca de)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunai-edge",
        "title": "Qué hace Thunai Edge",
        "content": [
          "**Según el proveedor, Thunai Edge es un asistente de escritorio que escucha una llamada, observa lo que hay en pantalla y se encarga del trabajo posterior.** El proveedor dice que graba el audio del escritorio y el micrófono sin que ningún bot entre en la reunión y que funciona con las apps que ya están en pantalla, por lo que no hace falta un proyecto de integración.",
          "La página del producto menciona Edge Actions como Meeting Brief, MOM Sender (acta de la reunión) y CRM Updater, con más de 10 flujos listos, acciones personalizadas que enseñas a Edge grabando un flujo de trabajo y un servidor MCP de Edge. Las notas de la versión 1.0.3 en la Mac App Store añaden traducción en directo, una tarjeta de transcripción en directo y transcripción para 13 idiomas indios."
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "Modos de IA y hardware",
        "content": [
          "**Edge ofrece tres formas de ejecutar la IA: Local AI, Cloud AI con tus propias claves e Hybrid.** La página del producto muestra Llama, Whisper, Gemma 4 y Mistral como modelos locales y OpenAI, Anthropic y Gemini para el modo en la nube; no da tamaños ni versiones de los modelos.",
          "La página tiene un comprobador de portátiles que valora la IA de voz, texto y visión para un Mac o un PC con Windows y dice que tu hardware marca la velocidad. PromptQuorum no instaló Edge ni ejecutó ningún modelo con él."
        ],
        "columns": [
          "Elemento",
          "Según el proveedor"
        ],
        "rows": [
          {
            "Elemento": "Local AI",
            "Según el proveedor": "Modelos en el dispositivo; funciona sin conexión"
          },
          {
            "Elemento": "Cloud AI (claves propias)",
            "Según el proveedor": "Tus claves de OpenAI, Anthropic o Gemini"
          },
          {
            "Elemento": "Hybrid",
            "Según el proveedor": "Modelos locales y en la nube según la tarea"
          },
          {
            "Elemento": "Thunai CX Cloud",
            "Según el proveedor": "Opcional; solo lo que decides enviar"
          },
          {
            "Elemento": "Requisito en Mac",
            "Según el proveedor": "macOS 15+, Apple M1 o posterior (App Store)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el proveedor, en el modo Local AI el audio, la actividad de pantalla y las transcripciones se procesan en el PC y permanecen allí.** La misma página indica lo que puede salir del dispositivo."
        ],
        "items": [
          "Los modos Cloud e Hybrid usan modelos en la nube que tú conectas; según la página, Edge solo usa las claves de API que aportas, y tu equipo define las claves, los modelos y la política.",
          "La Thunai CX Cloud opcional sirve para funciones como la ayuda en vivo al agente y la puntuación de llamadas; según el proveedor, tú eliges qué enviar y todo lo demás permanece en local.",
          "La etiqueta de privacidad de la Mac App Store, rellenada por el desarrollador y no verificada por Apple, dice «Datos no recopilados».",
          "Según el proveedor, Edge pide consentimiento antes de cada grabación y no envía ningún bot a la llamada; la página también muestra sellos de SOC 2 Type II, RGPD, ISO 42001 y HIPAA para Thunai, que PromptQuorum no verificó.",
          "La política de privacidad leída (vigente desde el 23 de noviembre de 2024) abarca el sitio thunai.ai y app.thunai.ai y no describe por separado el procesamiento de Edge en el dispositivo. PromptQuorum no inspeccionó el tráfico de red ni verificó estas afirmaciones."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Thunai Edge frente a las alternativas",
        "content": [
          "Estas herramientas de reuniones y llamadas también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Thunai Edge",
            "Elígela si": "Quieres un grabador de llamadas sin bot con modelos locales opcionales y acciones de flujo de trabajo",
            "Precio": "Instalación gratis; código cerrado"
          },
          {
            "Herramienta": "[Anarlog](/es/power-local-llm/anarlog-review)",
            "Elígela si": "Quieres notas de reuniones de código abierto y sin bot",
            "Precio": "Freemium; MIT"
          },
          {
            "Herramienta": "[Wafflenote](/es/power-local-llm/wafflenote-review)",
            "Elígela si": "Quieres una app de notas para Windows y Mac local por defecto",
            "Precio": "Freemium; código cerrado"
          },
          {
            "Herramienta": "[Perfect Memory](/es/power-local-llm/perfect-memory-review)",
            "Elígela si": "Quieres un asistente para Windows y Mac con memoria de pantalla y reuniones",
            "Precio": "Freemium; código cerrado"
          },
          {
            "Herramienta": "[Minutes](/es/power-local-llm/minutes-review)",
            "Elígela si": "Quieres un grabador MIT gratuito que guarda las notas como archivos Markdown",
            "Precio": "Gratis; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Thunai Edge es gratis?",
            "a": "Gratis de instalar, según la página del producto y la ficha de la Mac App Store. La página indica 10 días de acceso completo a funciones premium y grabación ilimitada en todos los planes; no publica los precios de los planes tras la prueba, así que consulta al proveedor antes de confiar en un nivel gratuito."
          },
          {
            "q": "¿Thunai Edge funciona sin conexión?",
            "a": "Según el proveedor, Local AI sigue funcionando sin conexión a internet, de modo que no hace falta enviar nada fuera. Los modos Cloud e Hybrid usan modelos en la nube con tus propias claves de API y necesitan conexión. PromptQuorum no probó el uso sin conexión."
          },
          {
            "q": "¿Qué idiomas admite Thunai Edge?",
            "a": "Las páginas leídas no dan una lista de idiomas. La Mac App Store indica el inglés como idioma de la app, y las notas de la versión 1.0.3 mencionan traducción en directo y transcripción para 13 idiomas indios."
          },
          {
            "q": "¿Thunai Edge pide permiso antes de grabar?",
            "a": "El proveedor dice que Edge pide consentimiento antes de cada grabación y que ningún bot se une a la llamada. Si eso cumple las normas de consentimiento de tu país o empresa, debes comprobarlo tú; PromptQuorum no probó la solicitud de consentimiento. Esto no es asesoramiento legal."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Thunai Edge encaja con equipos de soporte, ventas y operaciones con un Mac reciente o un PC con Windows que quieren un grabador de llamadas sin bot con modelos de IA locales opcionales y acciones de flujo de trabajo, y que prefieren probar primero con una instalación gratuita.",
          "Las reservas: es de código cerrado, las páginas leídas no publican precios de planes tras la prueba de 10 días, la política de privacidad leída no describe Edge por separado, la app para Mac requiere macOS 15 y un chip Apple M1 o posterior, no se verificaron las afirmaciones del proveedor sobre procesamiento local, cumplimiento y resultados de clientes, y PromptQuorum no probó la app en la práctica."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página del producto Thunai Edge](https://www.thunai.ai/edge) — modos, sección de seguridad, preguntas frecuentes y botones de descarga.",
          "[Thunai Edge en la Mac App Store](https://apps.apple.com/us/app/thunai-edge/id6758013071) — versión 1.0.3, requisitos, notas de la versión y etiqueta de privacidad.",
          "[Política de privacidad de Thunai](https://www.thunai.ai/privacy-policy) — vigente desde el 23 de noviembre de 2024.",
          "[Términos del servicio de Thunai](https://www.thunai.ai/terms-of-service) — última actualización el 17 de junio de 2025.",
          "[Acerca de Thunai](https://www.thunai.ai/about) — sede y oficinas de la empresa."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Herramientas locales de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — herramientas de voz lado a lado.",
          "[Reseña de Anarlog](/es/power-local-llm/anarlog-review) — un bloc de reuniones de código abierto y sin bot.",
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
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/thunai-edge-review-hero-fr.webp",
    "title": "Test de Thunai Edge : enregistreur d’appels sans robot avec IA locale en option pour Mac et Windows",
    "seoTitle": "Test de Thunai Edge : appels sans robot, IA locale en option",
    "intro": "Thunai Edge est un assistant de bureau de Thunai AI qui enregistre vos appels et réunions depuis votre propre ordinateur et en tire des résumés et des actions de suivi ; selon l’éditeur, aucun robot ne rejoint l’appel. Selon l’éditeur, il peut exécuter des modèles vocaux et d’IA sur l’ordinateur lui-même, utiliser des modèles cloud avec vos propres clés d’API, ou combiner les deux. Ce test porte sur les modes, le trajet des données, les indications de prix et ce qui reste flou.",
    "metaDescription": "Thunai Edge enregistre les appels sans robot sur Mac et Windows. IA locale, cloud et hybride, installation gratuite, 10 jours premium. Confidentialité vérifiée.",
    "twitterDescription": "Test de Thunai Edge : enregistreur d’appels sans robot pour Mac et Windows, IA locale, cloud et hybride, installation gratuite. Affirmations de l’éditeur attribuées, sans test pratique.",
    "audience": "Équipes support, ventes et exploitation et acheteurs IT sur Mac ou Windows qui veulent un enregistreur d’appels sans robot et doivent savoir où va l’audio, ce que comprend l’installation gratuite et quelles affirmations ne sont pas vérifiées.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "thunai edge review",
    "targetKeywords": [
      "test thunai edge",
      "thunai edge",
      "enregistreur d’appels sans robot",
      "assistant de réunion ia locale",
      "thunai edge app mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Thunai Edge est un assistant de bureau gratuit à installer pour Mac et Windows qui enregistre les appels et l’activité de l’écran sans robot de réunion et qui, selon l’éditeur, peut traiter l’audio, le contenu de l’écran et les transcriptions avec des modèles d’IA sur votre propre ordinateur, avec des modes cloud et hybride facultatifs qui utilisent vos propres clés d’API.** L’app Mac exige macOS 15 et une puce Apple M1 ou ultérieure, et les pages lues n’indiquent aucun prix de formule après un essai premium de 10 jours. Ce test repose sur les pages de l’éditeur et la fiche du Mac App Store, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "L’IA de Thunai Edge s’exécute-t-elle en local ?",
        "answer": "En partie, selon l’éditeur. La page produit propose trois modes : Local AI, qui exécute selon l’éditeur des modèles sur l’appareil (elle montre Llama, Whisper, Gemma 4 et Mistral), Cloud AI avec vos propres clés d’API pour OpenAI, Anthropic ou Gemini, et Hybrid, qui combine les deux. D’après la page, l’audio, l’activité d’écran et les transcriptions restent sur le PC tant que vous n’activez pas le mode Cloud ou Hybrid.",
        "bullets": [
          "Installation gratuite ; la page indique 10 jours d’accès complet aux fonctions premium et ne publie aucun prix de formule.",
          "L’app Mac exige macOS 15 ou ultérieur et une puce Apple M1 ou ultérieure ; un téléchargement Windows est aussi proposé et Linux est annoncé comme bientôt disponible.",
          "Dernière version lue : 1.0.3 sur le Mac App Store, publiée le 28 novembre 2026."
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
        "label": "Obtenir Thunai Edge",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-thunai-edge"
      },
      {
        "label": "Modes d’IA",
        "anchor": "ai-modes"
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
            "text": "Thunai Edge est un assistant de bureau gratuit à installer pour Mac et Windows qui enregistre les appels sans robot de réunion et qui, selon l’éditeur, peut exécuter des modèles vocaux et d’IA sur votre propre ordinateur."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez l’app et choisissez Local AI, Cloud AI avec vos propres clés ou Hybrid. Selon l’éditeur, Edge enregistre ensuite l’audio et le micro de votre ordinateur pendant les appels, rédige un résumé et lance des actions de suivi, comme une fiche de préparation de réunion ou un compte rendu."
          }
        ],
        "items": [
          "App de bureau de Thunai AI (Thunai Inc) pour macOS 15 ou ultérieur avec puce Apple M1 ou plus récente, et pour Windows ; Linux est annoncé comme bientôt disponible.",
          "Installation gratuite avec 10 jours d’accès complet aux fonctions premium ; les pages lues ne donnent aucun prix de formule et, selon l’éditeur, l’enregistrement est illimité dans toutes les formules.",
          "Selon l’éditeur, Local AI garde l’audio, l’activité d’écran et les transcriptions sur le PC, et le mode Cloud ou Hybrid n’utilise que les clés d’API que vous fournissez ; la Thunai CX Cloud facultative ne reçoit que ce que vous choisissez d’envoyer.",
          "Selon l’éditeur, Edge demande le consentement avant d’enregistrer ; vérifiez les règles d’enregistrement applicables à vos appels. PromptQuorum n’a pas testé l’app."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Thunai Edge",
        "content": [
          "**Téléchargez Thunai Edge sur le Mac App Store ou sur la page de téléchargement Windows de l’éditeur.** La fiche Mac est gratuite, pèse 31,3 Mo et exige macOS 15.0 ou ultérieur et un Mac avec puce Apple M1 ou ultérieure ; la page produit annonce Linux comme bientôt disponible."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[thunai.ai/edge](https://www.thunai.ai/edge)"
          },
          {
            "Élément": "Téléchargement Mac",
            "Lien": "[Thunai Edge sur le Mac App Store](https://apps.apple.com/us/app/thunai-edge/id6758013071)"
          },
          {
            "Élément": "Téléchargement Windows",
            "Lien": "[Page de téléchargement Windows](https://marketplace.thunai.ai/download/latest/thunaiedge/windows)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité de Thunai](https://www.thunai.ai/privacy-policy)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions d’utilisation de Thunai](https://www.thunai.ai/terms-of-service)"
          },
          {
            "Élément": "Entreprise",
            "Lien": "[À propos de Thunai](https://www.thunai.ai/about)"
          }
        ],
        "note": "La page produit indique une installation gratuite avec 10 jours d’accès complet aux fonctions premium et un enregistrement illimité dans toutes les formules. Elle ne publie aucun prix de formule."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Caractéristique",
          "Thunai Edge"
        ],
        "rows": [
          {
            "Caractéristique": "Version",
            "Thunai Edge": "1.0.3 (Mac App Store)"
          },
          {
            "Caractéristique": "Publiée le",
            "Thunai Edge": "28 novembre 2026"
          },
          {
            "Caractéristique": "Dernière mise à jour",
            "Thunai Edge": "Version 1.0.3, 28 novembre 2026"
          },
          {
            "Caractéristique": "Licence",
            "Thunai Edge": "Propriétaire (code fermé)"
          },
          {
            "Caractéristique": "Plateforme",
            "Thunai Edge": "macOS 15+ (Apple M1 ou ultérieure) ; Windows"
          },
          {
            "Caractéristique": "Prix",
            "Thunai Edge": "Installation gratuite ; 10 jours premium ; formules non listées"
          },
          {
            "Caractéristique": "Éditeur",
            "Thunai Edge": "Thunai AI (Thunai Inc)"
          },
          {
            "Caractéristique": "Siège",
            "Thunai Edge": "Branchburg, New Jersey, États-Unis (page À propos)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunai-edge",
        "title": "Ce que fait Thunai Edge",
        "content": [
          "**Selon l’éditeur, Thunai Edge est un assistant de bureau qui écoute un appel, regarde ce qui s’affiche à l’écran et s’occupe du travail de suivi.** L’éditeur indique qu’il enregistre l’audio du bureau et le micro sans qu’aucun robot ne rejoigne la réunion et qu’il fonctionne avec les applications déjà ouvertes à l’écran, sans projet d’intégration.",
          "La page produit cite des Edge Actions comme Meeting Brief, MOM Sender (compte rendu de réunion) et CRM Updater, avec plus de 10 workflows prêts, des actions personnalisées que vous apprenez à Edge en enregistrant un déroulé, et un serveur MCP d’Edge. Les notes de la version 1.0.3 sur le Mac App Store ajoutent la traduction en direct, une carte de transcription en direct et la transcription pour 13 langues indiennes."
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "Modes d’IA et matériel",
        "content": [
          "**Edge propose trois façons d’exécuter l’IA : Local AI, Cloud AI avec vos propres clés et Hybrid.** La page produit montre Llama, Whisper, Gemma 4 et Mistral comme modèles locaux, et OpenAI, Anthropic et Gemini pour le mode cloud ; elle ne donne ni tailles ni versions de modèles.",
          "La page comporte un testeur d’ordinateur portable qui évalue l’IA vocale, textuelle et visuelle pour un Mac ou un PC Windows et précise que votre matériel fixe la vitesse. PromptQuorum n’a pas installé Edge ni exécuté de modèle avec."
        ],
        "columns": [
          "Élément",
          "Selon l’éditeur"
        ],
        "rows": [
          {
            "Élément": "Local AI",
            "Selon l’éditeur": "Modèles sur l’appareil ; fonctionne hors ligne"
          },
          {
            "Élément": "Cloud AI (clés propres)",
            "Selon l’éditeur": "Vos clés OpenAI, Anthropic ou Gemini"
          },
          {
            "Élément": "Hybrid",
            "Selon l’éditeur": "Modèles locaux et cloud répartis par tâche"
          },
          {
            "Élément": "Thunai CX Cloud",
            "Selon l’éditeur": "Facultatif ; seulement ce que vous envoyez"
          },
          {
            "Élément": "Prérequis Mac",
            "Selon l’éditeur": "macOS 15+, Apple M1 ou ultérieure (App Store)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon l’éditeur, en mode Local AI, l’audio, l’activité d’écran et les transcriptions sont traités sur le PC et y restent.** La même page indique ce qui peut quitter l’appareil."
        ],
        "items": [
          "Les modes Cloud et Hybrid utilisent des modèles cloud que vous connectez ; d’après la page, Edge n’utilise que les clés d’API que vous fournissez, et votre équipe définit les clés, les modèles et la politique.",
          "La Thunai CX Cloud facultative sert à des fonctions comme l’aide en direct à l’agent et la notation des appels ; selon l’éditeur, vous choisissez ce qui est envoyé et tout le reste demeure en local.",
          "L’étiquette de confidentialité du Mac App Store, remplie par le développeur et non vérifiée par Apple, indique « Données non collectées ».",
          "Selon l’éditeur, Edge demande le consentement avant chaque enregistrement et n’envoie aucun robot dans l’appel ; la page affiche aussi des badges SOC 2 Type II, RGPD, ISO 42001 et HIPAA pour Thunai, que PromptQuorum n’a pas vérifiés.",
          "La politique de confidentialité lue (en vigueur depuis le 23 novembre 2024) concerne le site thunai.ai et app.thunai.ai et ne décrit pas séparément le traitement d’Edge sur l’appareil. PromptQuorum n’a pas inspecté le trafic réseau ni vérifié ces affirmations."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Thunai Edge face aux alternatives",
        "content": [
          "Ces outils de réunion et d’appel figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Thunai Edge",
            "À choisir si": "Vous voulez un enregistreur d’appels sans robot avec modèles locaux facultatifs et actions de workflow",
            "Prix": "Installation gratuite ; code fermé"
          },
          {
            "Outil": "[Anarlog](/fr/power-local-llm/anarlog-review)",
            "À choisir si": "Vous voulez des notes de réunion open source sans robot",
            "Prix": "Freemium ; MIT"
          },
          {
            "Outil": "[Wafflenote](/fr/power-local-llm/wafflenote-review)",
            "À choisir si": "Vous voulez une app de notes Windows et Mac locale par défaut",
            "Prix": "Freemium ; code fermé"
          },
          {
            "Outil": "[Perfect Memory](/fr/power-local-llm/perfect-memory-review)",
            "À choisir si": "Vous voulez un assistant Windows et Mac avec mémoire d’écran et de réunions",
            "Prix": "Freemium ; code fermé"
          },
          {
            "Outil": "[Minutes](/fr/power-local-llm/minutes-review)",
            "À choisir si": "Vous voulez un enregistreur MIT gratuit qui garde les notes en fichiers Markdown",
            "Prix": "Gratuit ; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Thunai Edge est-il gratuit ?",
            "a": "L’installation est gratuite, selon la page produit et la fiche du Mac App Store. La page indique 10 jours d’accès complet aux fonctions premium et un enregistrement illimité dans toutes les formules ; elle ne publie pas le prix des formules après l’essai, interrogez donc l’éditeur avant de compter sur une offre gratuite."
          },
          {
            "q": "Thunai Edge fonctionne-t-il hors ligne ?",
            "a": "Selon l’éditeur, Local AI continue de fonctionner sans connexion internet, si bien que rien n’a besoin d’être envoyé. Les modes Cloud et Hybrid utilisent des modèles cloud avec vos propres clés d’API et exigent une connexion. PromptQuorum n’a pas testé l’usage hors ligne."
          },
          {
            "q": "Quelles langues Thunai Edge prend-il en charge ?",
            "a": "Les pages lues ne donnent pas de liste de langues. Le Mac App Store indique l’anglais comme langue de l’app, et les notes de la version 1.0.3 mentionnent la traduction en direct et la transcription pour 13 langues indiennes."
          },
          {
            "q": "Thunai Edge demande-t-il l’autorisation avant d’enregistrer ?",
            "a": "L’éditeur indique qu’Edge demande le consentement avant chaque enregistrement et qu’aucun robot ne rejoint l’appel. À vous de vérifier si cela satisfait les règles de consentement de votre pays ou de votre entreprise ; PromptQuorum n’a pas testé la demande de consentement. Ceci ne constitue pas un conseil juridique."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Thunai Edge convient aux équipes support, ventes et exploitation disposant d’un Mac récent ou d’un PC Windows, qui veulent un enregistreur d’appels sans robot avec des modèles d’IA locaux facultatifs et des actions de workflow, et qui souhaitent d’abord essayer une installation gratuite.",
          "Les réserves : le code est fermé, les pages lues ne publient aucun prix de formule après l’essai de 10 jours, la politique de confidentialité lue ne décrit pas Edge séparément, l’app Mac exige macOS 15 et une puce Apple M1 ou ultérieure, les affirmations de l’éditeur sur le traitement local, la conformité et les résultats clients n’ont pas été vérifiées, et PromptQuorum n’a pas testé l’app en pratique."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page produit Thunai Edge](https://www.thunai.ai/edge) — modes, section sécurité, FAQ et boutons de téléchargement.",
          "[Thunai Edge sur le Mac App Store](https://apps.apple.com/us/app/thunai-edge/id6758013071) — version 1.0.3, prérequis, notes de version et étiquette de confidentialité.",
          "[Politique de confidentialité de Thunai](https://www.thunai.ai/privacy-policy) — en vigueur depuis le 23 novembre 2024.",
          "[Conditions d’utilisation de Thunai](https://www.thunai.ai/terms-of-service) — dernière mise à jour le 17 juin 2025.",
          "[À propos de Thunai](https://www.thunai.ai/about) — siège et bureaux de l’entreprise."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Outils vocaux et audio locaux comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — les outils de parole côte à côte.",
          "[Avis sur Anarlog](/fr/power-local-llm/anarlog-review) — un bloc-notes de réunion open source sans robot.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/thunai-edge-review-hero-ja.webp",
    "title": "Thunai Edge レビュー：ボット不要の通話録音とオプションのローカルAI（Mac・Windows）",
    "seoTitle": "Thunai Edge レビュー：ボット不要、ローカルAIも選択可",
    "intro": "Thunai Edgeは、Thunai AIが提供するデスクトップアシスタントです。通話や会議を自分のパソコンから録音し、要約とフォローアップ作業を作成します。ベンダーによると、通話にボットは参加しません。同じくベンダーによると、音声・AIモデルをパソコン上で実行することも、自分のAPIキーでクラウドモデルを使うことも、両方を組み合わせることもできます。このレビューでは、モード、データの行き先、料金に関する記載、不明な点を整理します。",
    "metaDescription": "Thunai EdgeはMacとWindowsでボットなしに通話を録音します。ローカル、クラウド、ハイブリッドのAIモード、無料インストールと10日間のプレミアム体験。プライバシーと制限を確認。",
    "twitterDescription": "Thunai Edgeレビュー：ローカル、クラウド、ハイブリッドAIに対応したボット不要の通話録音アプリ（Mac・Windows）、無料でインストール可能。ベンダーの主張は出典を明記、実機テストなし。",
    "audience": "MacまたはWindowsでボット不要の通話録音を探しているサポート、営業、運用の担当者やIT購買担当者。音声データの行き先、無料インストールの範囲、未検証の主張を知りたい方向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "thunai edge review",
    "targetKeywords": [
      "thunai edge レビュー",
      "thunai edge",
      "ボット不要 通話録音",
      "ローカルAI 会議アシスタント",
      "thunai edge mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Thunai Edgeは、MacとWindows向けの無料でインストールできるデスクトップアシスタントで、会議ボットなしで通話と画面の動きを録音します。ベンダーによると、音声、画面の内容、文字起こしを自分のパソコン上のAIモデルで処理でき、自分のAPIキーを使うクラウドモードとハイブリッドモードも選べます。** Mac版にはmacOS 15とApple M1以降のチップが必要で、読んだページには10日間のプレミアム体験後のプラン料金が載っていません。このレビューはベンダー自身のページとMac App Storeの掲載情報に基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Thunai EdgeのAIはローカルで動きますか？",
        "answer": "ベンダーによると一部はローカルです。製品ページには3つのモードがあります。Local AIはベンダーによるとモデルを端末上で実行し（Llama、Whisper、Gemma 4、Mistralを掲載）、Cloud AIは自分のAPIキーでOpenAI、Anthropic、Geminiを使い、Hybridは両方を組み合わせます。ページによると、CloudまたはHybridモードをオンにしない限り、音声、画面の動き、文字起こしはPC上にとどまります。",
        "bullets": [
          "無料でインストールでき、ページには10日間のプレミアム機能フルアクセスとあり、プラン料金は載っていません。",
          "Mac版はmacOS 15以降とApple M1以降のチップが必要です。Windows用ダウンロードも提供され、Linuxは近日公開と記載されています。",
          "確認した最新バージョン：Mac App Storeの1.0.3（2026年11月28日公開）。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Thunai Edgeを入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-thunai-edge"
      },
      {
        "label": "AIモードとハードウェア",
        "anchor": "ai-modes"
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
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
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
            "text": "Thunai Edgeは、MacとWindows向けの無料でインストールできるデスクトップアシスタントで、会議ボットなしで通話を録音し、ベンダーによると音声・AIモデルを自分のパソコン上で実行できます。"
          },
          {
            "type": "plain-terms",
            "text": "アプリをインストールし、Local AI、自分のキーを使うCloud AI、Hybridのいずれかを選びます。ベンダーによると、Edgeはその後、通話中にパソコンの音声とマイクを録音し、要約を作成して、会議の事前ブリーフや議事録などのフォローアップ作業を実行します。"
          }
        ],
        "items": [
          "Thunai AI（Thunai Inc）のデスクトップアプリで、Apple M1以降のチップを搭載したmacOS 15以降のMacとWindowsに対応し、Linuxは近日公開と記載されています。",
          "無料でインストールでき、10日間はプレミアム機能をフルに使えます。読んだページにはプラン料金がなく、ベンダーによると録音はどのプランでも無制限です。",
          "ベンダーによると、Local AIは音声、画面の動き、文字起こしをPC上にとどめ、CloudまたはHybridモードは自分で用意したAPIキーだけを使います。任意のThunai CX Cloudには、自分で選んだデータだけが送られます。",
          "ベンダーによると、Edgeは録音前に同意を求めます。通話に適用される録音ルールは各自で確認してください。PromptQuorumはアプリをテストしていません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Thunai Edgeを入手",
        "content": [
          "**Thunai EdgeはMac App Storeか、メーカーのWindows用ダウンロードページから入手できます。** Mac版の掲載は無料で、サイズは31.3 MB、macOS 15.0以降とApple M1以降のチップを搭載したMacが必要です。製品ページにはLinuxが近日公開と記載されています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "ウェブサイト",
            "リンク": "[thunai.ai/edge](https://www.thunai.ai/edge)"
          },
          {
            "項目": "Mac版ダウンロード",
            "リンク": "[Mac App StoreのThunai Edge](https://apps.apple.com/us/app/thunai-edge/id6758013071)"
          },
          {
            "項目": "Windows版ダウンロード",
            "リンク": "[Windows版ダウンロードページ](https://marketplace.thunai.ai/download/latest/thunaiedge/windows)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Thunaiのプライバシーポリシー](https://www.thunai.ai/privacy-policy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[Thunaiの利用規約](https://www.thunai.ai/terms-of-service)"
          },
          {
            "項目": "会社情報",
            "リンク": "[Thunaiについて](https://www.thunai.ai/about)"
          }
        ],
        "note": "製品ページには、無料でインストールでき、10日間はプレミアム機能をフルに使え、録音はどのプランでも無制限とあります。プラン料金は載っていません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Thunai Edge"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Thunai Edge": "1.0.3（Mac App Store）"
          },
          {
            "項目": "公開日",
            "Thunai Edge": "2026年11月28日"
          },
          {
            "項目": "最終更新",
            "Thunai Edge": "バージョン1.0.3、2026年11月28日"
          },
          {
            "項目": "ライセンス",
            "Thunai Edge": "プロプライエタリ（クローズドソース）"
          },
          {
            "項目": "対応環境",
            "Thunai Edge": "macOS 15以降（Apple M1以降）、Windows"
          },
          {
            "項目": "料金",
            "Thunai Edge": "無料インストール、10日間プレミアム、プラン料金は非掲載"
          },
          {
            "項目": "開発元",
            "Thunai Edge": "Thunai AI（Thunai Inc）"
          },
          {
            "項目": "本社",
            "Thunai Edge": "米国ニュージャージー州ブランチバーグ（会社紹介ページ）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunai-edge",
        "title": "Thunai Edgeでできること",
        "content": [
          "**ベンダーによると、Thunai Edgeは、通話を聞き、画面に表示されている内容を見て、その後の作業を引き受けるデスクトップアシスタントです。** ベンダーによると、会議にボットを参加させずにデスクトップの音声とマイク入力を録音し、画面にすでにあるアプリと連携するため、連携プロジェクトは不要です。",
          "製品ページには、Meeting Brief、MOM Sender（会議議事録）、CRM UpdaterといったEdge Actionsが挙げられ、10以上のワークフローをすぐ使える状態だとしています。ワークフローを記録してEdgeに覚えさせるカスタムアクションと、Edge MCPサーバーも載っています。Mac App Storeの1.0.3のリリースノートには、ライブ翻訳、ライブ文字起こしカード、インドの13言語の文字起こしが追加されたとあります。"
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "AIモードとハードウェア",
        "content": [
          "**Edgeには、Local AI、自分のキーを使うCloud AI、Hybridという3つのAI実行方法があります。** 製品ページでは、ローカルモデルとしてLlama、Whisper、Gemma 4、Mistralが、クラウドモードとしてOpenAI、Anthropic、Geminiが示されていますが、モデルのサイズやバージョンは載っていません。",
          "ページには、MacまたはWindows PCの音声・テキスト・画像AIの動作目安を判定するノートPCチェッカーがあり、速度はハードウェアで決まると説明されています。PromptQuorumはEdgeをインストールせず、モデルも実行していません。"
        ],
        "columns": [
          "項目",
          "ベンダーの説明"
        ],
        "rows": [
          {
            "項目": "Local AI",
            "ベンダーの説明": "モデルを端末上で実行、オフライン可"
          },
          {
            "項目": "Cloud AI（自分のキー）",
            "ベンダーの説明": "自分のOpenAI、Anthropic、Geminiキー"
          },
          {
            "項目": "Hybrid",
            "ベンダーの説明": "ローカルとクラウドのモデルを作業ごとに振り分け"
          },
          {
            "項目": "Thunai CX Cloud",
            "ベンダーの説明": "任意、自分で選んだデータのみ送信"
          },
          {
            "項目": "Macの要件",
            "ベンダーの説明": "macOS 15以降、Apple M1以降（App Store）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**ベンダーによると、Local AIモードでは音声、画面の動き、文字起こしはPC上で処理され、そこにとどまります。** 同じページに、端末の外へ出る可能性のあるデータも記載されています。"
        ],
        "items": [
          "CloudとHybridモードでは接続したクラウドモデルを使います。ページによると、Edgeは自分で用意したAPIキーだけを使い、キー、モデル、ポリシーはチームが決めます。",
          "任意のThunai CX Cloudは、ライブのエージェント支援や通話スコアリングなどの機能用です。ベンダーによると、送るデータは自分で選び、それ以外はローカルに残ります。",
          "Mac App Storeのプライバシー表示は、開発元が記入したもので、Appleによる検証は受けておらず、「データ収集なし」となっています。",
          "ベンダーによると、Edgeは録音のたびに同意を求め、通話にボットを参加させません。ページにはThunaiのSOC 2 Type II、GDPR、ISO 42001、HIPAAのバッジも表示されていますが、PromptQuorumは確認していません。",
          "読んだプライバシーポリシー（2024年11月23日施行）はウェブサイトthunai.aiとapp.thunai.aiを対象としており、Edgeの端末上での処理を個別には説明していません。PromptQuorumはネットワーク通信を調べておらず、これらの記載も検証していません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Thunai Edgeと代替ツールの比較",
        "content": [
          "次の会議・通話ツールもディレクトリに掲載されています。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Thunai Edge",
            "選ぶ場面": "ボット不要の通話録音に、任意のローカルモデルとワークフロー操作を組み合わせたい",
            "料金": "無料インストール、クローズドソース"
          },
          {
            "ツール": "[Anarlog](/ja/power-local-llm/anarlog-review)",
            "選ぶ場面": "オープンソースでボット不要の会議メモがほしい",
            "料金": "フリーミアム、MIT"
          },
          {
            "ツール": "[Wafflenote](/ja/power-local-llm/wafflenote-review)",
            "選ぶ場面": "既定でローカル処理のWindows・Mac向けメモアプリがほしい",
            "料金": "フリーミアム、クローズドソース"
          },
          {
            "ツール": "[Perfect Memory](/ja/power-local-llm/perfect-memory-review)",
            "選ぶ場面": "画面と会議を振り返れるWindows・Mac向けアシスタントがほしい",
            "料金": "フリーミアム、クローズドソース"
          },
          {
            "ツール": "[Minutes](/ja/power-local-llm/minutes-review)",
            "選ぶ場面": "メモをMarkdownファイルで残す無料のMIT録音ツールがほしい",
            "料金": "無料、MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Thunai Edgeは無料ですか？",
            "a": "製品ページとMac App Storeの掲載情報によると、インストールは無料です。ページには10日間のプレミアム機能フルアクセスと、どのプランでも録音無制限とありますが、体験期間後のプラン料金は載っていません。無料枠を前提にする前にベンダーへ確認してください。"
          },
          {
            "q": "Thunai Edgeはオフラインで使えますか？",
            "a": "ベンダーによると、Local AIはインターネット接続なしでも動作し、外部へ送信する必要がありません。CloudとHybridモードは自分のAPIキーでクラウドモデルを使うため、接続が必要です。PromptQuorumはオフライン利用を試していません。"
          },
          {
            "q": "Thunai Edgeは日本語に対応していますか？",
            "a": "読んだページに対応言語の一覧はありません。Mac App Storeではアプリの言語は英語とされ、1.0.3のリリースノートにはライブ翻訳とインドの13言語の文字起こしが記載されています。日本語は、読んだページでは名前が挙がっていません。"
          },
          {
            "q": "Thunai Edgeは録音前に確認しますか？",
            "a": "ベンダーによると、Edgeは録音のたびに同意を求め、通話にボットは参加しません。それが日本国内や自社の同意ルールを満たすかどうかは、各自で確認してください。PromptQuorumは同意画面をテストしていません。これは法的助言ではありません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Thunai Edgeは、最近のMacまたはWindows PCを使うサポート、営業、運用のチームで、ボット不要の通話録音に任意のローカルAIモデルとワークフロー操作を組み合わせたく、まず無料でインストールして試したい場合に向いています。",
          "留意点：クローズドソースであること、読んだページに10日間の体験後のプラン料金がないこと、読んだプライバシーポリシーがEdgeを個別に説明していないこと、Mac版にmacOS 15とApple M1以降のチップが必要なこと、ローカル処理・コンプライアンス・顧客成果に関するベンダーの記載を検証していないこと、PromptQuorumが実機テストをしていないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Thunai Edge製品ページ](https://www.thunai.ai/edge) — モード、セキュリティ欄、FAQ、ダウンロードボタン。",
          "[Mac App StoreのThunai Edge](https://apps.apple.com/us/app/thunai-edge/id6758013071) — バージョン1.0.3、動作要件、リリースノート、プライバシー表示。",
          "[Thunaiのプライバシーポリシー](https://www.thunai.ai/privacy-policy) — 2024年11月23日施行。",
          "[Thunaiの利用規約](https://www.thunai.ai/terms-of-service) — 2025年6月17日最終更新。",
          "[Thunaiについて](https://www.thunai.ai/about) — 会社の本社と拠点。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカル音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声ツールを並べて比較。",
          "[Anarlogレビュー](/ja/power-local-llm/anarlog-review) — オープンソースでボット不要の会議ノート。",
          "[ローカルAIアプリ ディレクトリ](/ja/directory) — その他のローカル AI ツール。"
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
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/thunai-edge-review-hero-zh.webp",
    "title": "Thunai Edge 评测：无需会议机器人的通话录制助手，可选本地 AI（Mac 和 Windows）",
    "seoTitle": "Thunai Edge 评测：无机器人录通话，可选本地 AI",
    "intro": "Thunai Edge 是 Thunai AI 推出的桌面助手，直接在你自己的电脑上录制通话和会议，并生成摘要和后续操作；据厂商介绍，通话中没有机器人加入。据厂商介绍，它可以在电脑本机运行语音和 AI 模型，也可以用你自己的 API 密钥调用云端模型，或两者结合。本评测涵盖各模式、数据去向、价格说明以及仍不明确的地方。",
    "metaDescription": "Thunai Edge 在 Mac 和 Windows 上无需机器人即可录制通话。支持本地、云端和混合 AI 模式，可免费安装并含 10 天高级版体验。已核查隐私与限制。",
    "twitterDescription": "Thunai Edge 评测：Mac 和 Windows 上无需机器人的通话录制助手，支持本地、云端和混合 AI，可免费安装。厂商说法均注明出处，未做实际测试。",
    "audience": "使用 Mac 或 Windows、想要无需机器人的通话录制工具的客服、销售和运营人员及 IT 采购人员，他们需要了解音频去向、免费安装包含什么，以及哪些说法尚未核实。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "thunai edge review",
    "targetKeywords": [
      "thunai edge 评测",
      "thunai edge",
      "无机器人通话录制",
      "本地 ai 会议助手",
      "thunai edge mac 应用"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Thunai Edge 是面向 Mac 和 Windows 的可免费安装的桌面助手，无需会议机器人即可录制通话和屏幕活动；据厂商介绍，它可以用你自己电脑上的 AI 模型处理音频、屏幕内容和转写文本，并提供使用你自己 API 密钥的云端模式和混合模式。** Mac 版需要 macOS 15 和 Apple M1 或更新的芯片，所读页面在 10 天高级版体验之后没有给出套餐价格。本评测基于厂商自己的页面和 Mac App Store 页面，而非实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Thunai Edge 的 AI 在本地运行吗？",
        "answer": "据厂商介绍，部分在本地运行。产品页提供三种模式：Local AI，据厂商称在设备上运行模型（页面展示了 Llama、Whisper、Gemma 4 和 Mistral）；Cloud AI，用你自己的 API 密钥调用 OpenAI、Anthropic 或 Gemini；以及将两者结合的 Hybrid。页面称，除非你开启 Cloud 或 Hybrid 模式，音频、屏幕活动和转写文本都留在电脑上。",
        "bullets": [
          "可免费安装；页面称有 10 天的高级功能完整体验，未列出套餐价格。",
          "Mac 版需要 macOS 15 或更高版本和 Apple M1 或更新的芯片；同时提供 Windows 下载，Linux 版标注为即将推出。",
          "读取到的最新版本：Mac App Store 上的 1.0.3，2026 年 11 月 28 日发布。"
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
        "label": "获取 Thunai Edge",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-thunai-edge"
      },
      {
        "label": "AI 模式与硬件",
        "anchor": "ai-modes"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代方案",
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
            "text": "Thunai Edge 是面向 Mac 和 Windows 的可免费安装的桌面助手，无需会议机器人即可录制通话，据厂商介绍可以在你自己的电脑上运行语音和 AI 模型。"
          },
          {
            "type": "plain-terms",
            "text": "你安装应用后，选择 Local AI、使用自己密钥的 Cloud AI 或 Hybrid。据厂商介绍，Edge 随后会在通话期间录制电脑音频和麦克风，生成摘要，并执行会议简报或会议纪要等后续操作。"
          }
        ],
        "items": [
          "Thunai AI（Thunai Inc）的桌面应用，支持搭载 Apple M1 或更新芯片、运行 macOS 15 或更高版本的 Mac 以及 Windows；Linux 标注为即将推出。",
          "可免费安装，含 10 天高级功能完整体验；所读页面未给出套餐价格，据厂商称所有套餐的录制都不限量。",
          "据厂商介绍，Local AI 会把音频、屏幕活动和转写文本留在电脑上，Cloud 或 Hybrid 模式只使用你提供的 API 密钥；可选的 Thunai CX Cloud 只接收你选择发送的内容。",
          "据厂商称，Edge 在录制前会征求同意；请自行核对适用于你通话的录制规定。PromptQuorum 未测试该应用。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Thunai Edge",
        "content": [
          "**可通过 Mac App Store 或厂商的 Windows 下载页获取 Thunai Edge。** Mac 版页面免费，大小 31.3 MB，需要 macOS 15.0 或更高版本以及搭载 Apple M1 或更新芯片的 Mac；产品页把 Linux 标注为即将推出。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[thunai.ai/edge](https://www.thunai.ai/edge)"
          },
          {
            "项目": "Mac 下载",
            "链接": "[Mac App Store 上的 Thunai Edge](https://apps.apple.com/us/app/thunai-edge/id6758013071)"
          },
          {
            "项目": "Windows 下载",
            "链接": "[Windows 下载页](https://marketplace.thunai.ai/download/latest/thunaiedge/windows)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Thunai 隐私政策](https://www.thunai.ai/privacy-policy)"
          },
          {
            "项目": "服务条款",
            "链接": "[Thunai 服务条款](https://www.thunai.ai/terms-of-service)"
          },
          {
            "项目": "公司",
            "链接": "[关于 Thunai](https://www.thunai.ai/about)"
          }
        ],
        "note": "产品页称可免费安装，含 10 天高级功能完整体验，所有套餐录制不限量。页面未列出套餐价格。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "Thunai Edge"
        ],
        "rows": [
          {
            "属性": "版本",
            "Thunai Edge": "1.0.3（Mac App Store）"
          },
          {
            "属性": "发布日期",
            "Thunai Edge": "2026 年 11 月 28 日"
          },
          {
            "属性": "最近更新",
            "Thunai Edge": "版本 1.0.3，2026 年 11 月 28 日"
          },
          {
            "属性": "许可证",
            "Thunai Edge": "专有（闭源）"
          },
          {
            "属性": "平台",
            "Thunai Edge": "macOS 15+（Apple M1 或更新）；Windows"
          },
          {
            "属性": "价格",
            "Thunai Edge": "免费安装；10 天高级版；套餐价格未列出"
          },
          {
            "属性": "开发者",
            "Thunai Edge": "Thunai AI（Thunai Inc）"
          },
          {
            "属性": "总部",
            "Thunai Edge": "美国新泽西州布兰奇堡（关于页面）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunai-edge",
        "title": "Thunai Edge 的功能",
        "content": [
          "**据厂商介绍，Thunai Edge 是一款桌面助手，它听通话、看屏幕上的内容，并处理后续工作。** 厂商称，它录制桌面音频和麦克风输入，无需机器人加入会议，并与屏幕上已有的应用配合，因此不需要集成项目。",
          "产品页列出了 Meeting Brief、MOM Sender（会议纪要）和 CRM Updater 等 Edge Actions，称有 10 多个现成工作流，还有通过录制流程教给 Edge 的自定义操作，以及 Edge MCP 服务器。Mac App Store 上 1.0.3 的更新说明新增了实时翻译、实时转写卡片以及 13 种印度语言的转写。"
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "AI 模式与硬件",
        "content": [
          "**Edge 提供三种运行 AI 的方式：Local AI、使用自己密钥的 Cloud AI，以及 Hybrid。** 产品页展示 Llama、Whisper、Gemma 4 和 Mistral 作为本地模型，OpenAI、Anthropic 和 Gemini 用于云端模式；未给出模型大小或版本。",
          "页面有一个笔记本检测工具，会针对 Mac 或 Windows 电脑评估语音、文本和视觉 AI 的运行情况，并称速度取决于你的硬件。PromptQuorum 未安装 Edge，也未用它运行任何模型。"
        ],
        "columns": [
          "项目",
          "厂商的说法"
        ],
        "rows": [
          {
            "项目": "Local AI",
            "厂商的说法": "模型在设备上运行；可离线使用"
          },
          {
            "项目": "Cloud AI（自备密钥）",
            "厂商的说法": "你自己的 OpenAI、Anthropic 或 Gemini 密钥"
          },
          {
            "项目": "Hybrid",
            "厂商的说法": "本地与云端模型按任务分配"
          },
          {
            "项目": "Thunai CX Cloud",
            "厂商的说法": "可选；仅发送你选择的内容"
          },
          {
            "项目": "Mac 要求",
            "厂商的说法": "macOS 15+，Apple M1 或更新（App Store）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据厂商介绍，在 Local AI 模式下，音频、屏幕活动和转写文本在电脑上处理并留在电脑上。** 同一页面也列出了哪些内容可能离开设备。"
        ],
        "items": [
          "Cloud 和 Hybrid 模式使用你接入的云端模型；页面称 Edge 只使用你提供的 API 密钥，密钥、模型和策略由你的团队设定。",
          "可选的 Thunai CX Cloud 用于实时坐席辅助和通话评分等功能；据厂商介绍，发送什么由你选择，其余内容留在本地。",
          "Mac App Store 的隐私标签由开发者填写，未经 Apple 验证，内容为“未收集数据”。",
          "据厂商称，Edge 在每次录制前征求同意，也不会让机器人加入通话；页面还展示了 Thunai 的 SOC 2 Type II、GDPR、ISO 42001 和 HIPAA 标识，PromptQuorum 未核实。",
          "所读隐私政策（2024 年 11 月 23 日生效）适用于 thunai.ai 网站和 app.thunai.ai，没有单独说明 Edge 在设备上的处理方式。PromptQuorum 未检查网络流量，也未核实这些说法。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Thunai Edge 与替代方案对比",
        "content": [
          "以下会议和通话工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选择的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Thunai Edge",
            "适合选择的情况": "想要无需机器人的通话录制，并可选本地模型和工作流操作",
            "价格": "免费安装；闭源"
          },
          {
            "工具": "[Anarlog](/zh/power-local-llm/anarlog-review)",
            "适合选择的情况": "想要开源、无需机器人的会议笔记",
            "价格": "免费增值；MIT"
          },
          {
            "工具": "[Wafflenote](/zh/power-local-llm/wafflenote-review)",
            "适合选择的情况": "想要默认本地处理的 Windows 和 Mac 笔记应用",
            "价格": "免费增值；闭源"
          },
          {
            "工具": "[Perfect Memory](/zh/power-local-llm/perfect-memory-review)",
            "适合选择的情况": "想要可回顾屏幕和会议的 Windows 与 Mac 助手",
            "价格": "免费增值；闭源"
          },
          {
            "工具": "[Minutes](/zh/power-local-llm/minutes-review)",
            "适合选择的情况": "想要把笔记保存为 Markdown 文件的免费 MIT 录制工具",
            "价格": "免费；MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Thunai Edge 免费吗？",
            "a": "据产品页和 Mac App Store 页面，可免费安装。页面称有 10 天高级功能完整体验，所有套餐录制不限量；体验期结束后的套餐价格未列出，因此在依赖免费档之前请先向厂商确认。"
          },
          {
            "q": "Thunai Edge 可以离线使用吗？",
            "a": "据厂商介绍，Local AI 在没有网络连接时仍可运行，因此无需向外发送数据。Cloud 和 Hybrid 模式使用你自己 API 密钥调用的云端模型，需要联网。PromptQuorum 未测试离线使用。"
          },
          {
            "q": "Thunai Edge 支持哪些语言？",
            "a": "所读页面未给出语言列表。Mac App Store 将英语列为应用语言，1.0.3 的更新说明提到实时翻译和 13 种印度语言的转写。"
          },
          {
            "q": "Thunai Edge 录制前会征求同意吗？",
            "a": "厂商称 Edge 在每次录制前征求同意，也没有机器人加入通话。这是否符合你所在国家或公司的同意规定，需要你自己核对；PromptQuorum 未测试同意提示。这不构成法律建议。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Thunai Edge 适合使用较新 Mac 或 Windows 电脑的客服、销售和运营团队：他们想要无需机器人的通话录制，可选本地 AI 模型和工作流操作，并希望先免费安装试用。",
          "保留意见：它是闭源软件；所读页面在 10 天体验之后没有套餐价格；所读隐私政策没有单独说明 Edge；Mac 版需要 macOS 15 和 Apple M1 或更新的芯片；厂商关于本地处理、合规和客户成果的说法未经核实；PromptQuorum 也没有实际测试该应用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Thunai Edge 产品页](https://www.thunai.ai/edge) — 模式、安全部分、常见问题和下载按钮。",
          "[Mac App Store 上的 Thunai Edge](https://apps.apple.com/us/app/thunai-edge/id6758013071) — 版本 1.0.3、系统要求、更新说明和隐私标签。",
          "[Thunai 隐私政策](https://www.thunai.ai/privacy-policy) — 2024 年 11 月 23 日生效。",
          "[Thunai 服务条款](https://www.thunai.ai/terms-of-service) — 2025 年 6 月 17 日最后更新。",
          "[关于 Thunai](https://www.thunai.ai/about) — 公司总部和办公地点。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音工具并排比较。",
          "[Anarlog 点评](/zh/power-local-llm/anarlog-review) — 开源、无需机器人的会议笔记应用。",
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
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/thunai-edge-review-hero-pt.webp",
    "title": "Análise do Thunai Edge: gravador de chamadas sem bot com IA local opcional para Mac e Windows",
    "seoTitle": "Análise do Thunai Edge: chamadas sem bot, IA local opcional",
    "intro": "O Thunai Edge é um assistente de desktop da Thunai AI que grava chamadas e reuniões a partir do seu próprio computador e as transforma em resumos e ações de acompanhamento; segundo o fornecedor, nenhum bot entra na chamada. Segundo o fornecedor, ele pode executar modelos de voz e de IA no próprio computador, usar modelos em nuvem com suas próprias chaves de API ou combinar os dois. Esta análise cobre os modos, o destino dos dados, o que se diz sobre preço e o que continua sem esclarecimento.",
    "metaDescription": "O Thunai Edge grava chamadas sem bot no Mac e no Windows. IA local, em nuvem e híbrida, instalação grátis com 10 dias premium. Privacidade e limites verificados.",
    "twitterDescription": "Análise do Thunai Edge: gravador de chamadas sem bot para Mac e Windows com IA local, em nuvem e híbrida, instalação grátis. Afirmações do fornecedor atribuídas, sem teste prático.",
    "audience": "Equipes de suporte, vendas e operações e compradores de TI em Mac ou Windows que querem um gravador de chamadas sem bot e precisam saber para onde vai o áudio, o que a instalação gratuita inclui e quais afirmações não foram verificadas.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "thunai edge review",
    "targetKeywords": [
      "análise thunai edge",
      "thunai edge",
      "gravador de chamadas sem bot",
      "assistente de reuniões com ia local",
      "thunai edge app mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Thunai Edge é um assistente de desktop para Mac e Windows, com instalação gratuita, que grava chamadas e a atividade da tela sem bot de reunião e que, segundo o fornecedor, pode processar áudio, conteúdo da tela e transcrições com modelos de IA no seu próprio computador, com modos opcionais em nuvem e híbrido que usam suas próprias chaves de API.** O app para Mac exige macOS 15 e um chip Apple M1 ou posterior, e as páginas lidas não informam preços de planos após um teste premium de 10 dias. Esta análise se baseia nas páginas do fornecedor e na página da Mac App Store, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Thunai Edge executa a IA localmente?",
        "answer": "Em parte, segundo o fornecedor. A página do produto oferece três modos: Local AI, que segundo o fornecedor executa modelos no dispositivo (mostra Llama, Whisper, Gemma 4 e Mistral), Cloud AI com suas próprias chaves de API para OpenAI, Anthropic ou Gemini, e Hybrid, que combina os dois. A página diz que o áudio, a atividade da tela e as transcrições ficam no PC, a menos que você ative o modo Cloud ou Hybrid.",
        "bullets": [
          "Instalação gratuita; a página indica 10 dias de acesso completo aos recursos premium e não lista preços de planos.",
          "O app para Mac exige macOS 15 ou posterior e um chip Apple M1 ou posterior; também há download para Windows, e o Linux aparece como em breve.",
          "Última versão lida: 1.0.3 na Mac App Store, publicada em 28 de novembro de 2026."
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
        "label": "Obter o Thunai Edge",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-thunai-edge"
      },
      {
        "label": "Modos de IA",
        "anchor": "ai-modes"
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Thunai Edge é um assistente de desktop para Mac e Windows, com instalação gratuita, que grava chamadas sem bot de reunião e que, segundo o fornecedor, pode executar modelos de voz e de IA no seu próprio computador."
          },
          {
            "type": "plain-terms",
            "text": "Você instala o app e escolhe Local AI, Cloud AI com suas próprias chaves ou Hybrid. Segundo o fornecedor, o Edge grava então o áudio e o microfone do seu computador durante as chamadas, escreve um resumo e executa ações de acompanhamento, como um briefing da reunião ou a ata."
          }
        ],
        "items": [
          "App de desktop da Thunai AI (Thunai Inc) para macOS 15 ou posterior com chip Apple M1 ou mais novo e para Windows; o Linux aparece como em breve.",
          "Instalação gratuita com 10 dias de acesso completo aos recursos premium; as páginas lidas não trazem preços de planos e, segundo o fornecedor, a gravação é ilimitada em todos os planos.",
          "Segundo o fornecedor, o Local AI mantém áudio, atividade da tela e transcrições no PC, e o modo Cloud ou Hybrid usa apenas as chaves de API que você fornece; a Thunai CX Cloud opcional recebe só o que você escolhe enviar.",
          "Segundo o fornecedor, o Edge pede consentimento antes de gravar; verifique as regras de gravação que se aplicam às suas chamadas. A PromptQuorum não testou o app."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Thunai Edge",
        "content": [
          "**Baixe o Thunai Edge na Mac App Store ou na página de download para Windows do fabricante.** A página para Mac é gratuita, tem 31,3 MB e exige macOS 15.0 ou posterior e um Mac com chip Apple M1 ou posterior; a página do produto lista o Linux como em breve."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[thunai.ai/edge](https://www.thunai.ai/edge)"
          },
          {
            "Item": "Download para Mac",
            "Link": "[Thunai Edge na Mac App Store](https://apps.apple.com/us/app/thunai-edge/id6758013071)"
          },
          {
            "Item": "Download para Windows",
            "Link": "[Página de download para Windows](https://marketplace.thunai.ai/download/latest/thunaiedge/windows)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade da Thunai](https://www.thunai.ai/privacy-policy)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos de serviço da Thunai](https://www.thunai.ai/terms-of-service)"
          },
          {
            "Item": "Empresa",
            "Link": "[Sobre a Thunai](https://www.thunai.ai/about)"
          }
        ],
        "note": "A página do produto indica instalação gratuita com 10 dias de acesso completo aos recursos premium e gravação ilimitada em todos os planos. Ela não lista preços de planos."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Thunai Edge"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Thunai Edge": "1.0.3 (Mac App Store)"
          },
          {
            "Atributo": "Publicada em",
            "Thunai Edge": "28 de novembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Thunai Edge": "Versão 1.0.3, 28 de novembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Thunai Edge": "Proprietária (código fechado)"
          },
          {
            "Atributo": "Plataforma",
            "Thunai Edge": "macOS 15+ (Apple M1 ou posterior); Windows"
          },
          {
            "Atributo": "Preço",
            "Thunai Edge": "Instalação grátis; 10 dias premium; planos sem preço"
          },
          {
            "Atributo": "Desenvolvedor",
            "Thunai Edge": "Thunai AI (Thunai Inc)"
          },
          {
            "Atributo": "Sede",
            "Thunai Edge": "Branchburg, Nova Jersey, EUA (página Sobre)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunai-edge",
        "title": "O que o Thunai Edge faz",
        "content": [
          "**Segundo o fornecedor, o Thunai Edge é um assistente de desktop que escuta uma chamada, observa o que está na tela e cuida do trabalho posterior.** O fornecedor diz que ele grava o áudio do desktop e o microfone sem que nenhum bot entre na reunião e que funciona com os apps que já estão na tela, então não é preciso um projeto de integração.",
          "A página do produto cita Edge Actions como Meeting Brief, MOM Sender (ata da reunião) e CRM Updater, com mais de 10 fluxos prontos, ações personalizadas que você ensina ao Edge gravando um fluxo de trabalho e um servidor MCP do Edge. As notas da versão 1.0.3 na Mac App Store acrescentam tradução ao vivo, um cartão de transcrição ao vivo e transcrição para 13 idiomas indianos."
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "Modos de IA e hardware",
        "content": [
          "**O Edge oferece três formas de executar a IA: Local AI, Cloud AI com suas próprias chaves e Hybrid.** A página do produto mostra Llama, Whisper, Gemma 4 e Mistral como modelos locais e OpenAI, Anthropic e Gemini para o modo em nuvem; não informa tamanhos nem versões dos modelos.",
          "A página tem um verificador de notebook que avalia a IA de voz, texto e visão para um Mac ou um PC com Windows e diz que o seu hardware define a velocidade. A PromptQuorum não instalou o Edge nem executou um modelo com ele."
        ],
        "columns": [
          "Item",
          "Segundo o fornecedor"
        ],
        "rows": [
          {
            "Item": "Local AI",
            "Segundo o fornecedor": "Modelos no dispositivo; funciona offline"
          },
          {
            "Item": "Cloud AI (chaves próprias)",
            "Segundo o fornecedor": "Suas chaves da OpenAI, Anthropic ou Gemini"
          },
          {
            "Item": "Hybrid",
            "Segundo o fornecedor": "Modelos locais e em nuvem por tarefa"
          },
          {
            "Item": "Thunai CX Cloud",
            "Segundo o fornecedor": "Opcional; só o que você escolhe enviar"
          },
          {
            "Item": "Requisito no Mac",
            "Segundo o fornecedor": "macOS 15+, Apple M1 ou posterior (App Store)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o fornecedor, no modo Local AI o áudio, a atividade da tela e as transcrições são processados no PC e ficam lá.** A mesma página lista o que pode sair do dispositivo."
        ],
        "items": [
          "Os modos Cloud e Hybrid usam modelos em nuvem que você conecta; segundo a página, o Edge usa apenas as chaves de API que você fornece, e sua equipe define chaves, modelos e política.",
          "A Thunai CX Cloud opcional serve a recursos como assistência ao vivo ao atendente e pontuação de chamadas; segundo o fornecedor, você escolhe o que enviar e todo o resto permanece local.",
          "O rótulo de privacidade da Mac App Store, preenchido pelo desenvolvedor e não verificado pela Apple, diz “Dados não coletados”.",
          "Segundo o fornecedor, o Edge pede consentimento antes de cada gravação e não coloca nenhum bot na chamada; a página também mostra selos de SOC 2 Type II, GDPR, ISO 42001 e HIPAA da Thunai, que a PromptQuorum não verificou.",
          "A política de privacidade lida (em vigor desde 23 de novembro de 2024) abrange o site thunai.ai e app.thunai.ai e não descreve separadamente o processamento do Edge no dispositivo. A PromptQuorum não inspecionou o tráfego de rede nem verificou essas afirmações."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Thunai Edge e as alternativas",
        "content": [
          "Estas ferramentas de reuniões e chamadas também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Thunai Edge",
            "Escolha quando": "Você quer um gravador de chamadas sem bot com modelos locais opcionais e ações de fluxo de trabalho",
            "Preço": "Instalação grátis; código fechado"
          },
          {
            "Ferramenta": "[Anarlog](/pt/power-local-llm/anarlog-review)",
            "Escolha quando": "Você quer notas de reunião de código aberto e sem bot",
            "Preço": "Freemium; MIT"
          },
          {
            "Ferramenta": "[Wafflenote](/pt/power-local-llm/wafflenote-review)",
            "Escolha quando": "Você quer um app de notas para Windows e Mac local por padrão",
            "Preço": "Freemium; código fechado"
          },
          {
            "Ferramenta": "[Perfect Memory](/pt/power-local-llm/perfect-memory-review)",
            "Escolha quando": "Você quer um assistente para Windows e Mac com memória de tela e reuniões",
            "Preço": "Freemium; código fechado"
          },
          {
            "Ferramenta": "[Minutes](/pt/power-local-llm/minutes-review)",
            "Escolha quando": "Você quer um gravador MIT gratuito que guarda as notas como arquivos Markdown",
            "Preço": "Grátis; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Thunai Edge é grátis?",
            "a": "A instalação é gratuita, segundo a página do produto e a página da Mac App Store. A página indica 10 dias de acesso completo aos recursos premium e gravação ilimitada em todos os planos; ela não lista os preços dos planos após o teste, então consulte o fornecedor antes de contar com uma camada gratuita."
          },
          {
            "q": "O Thunai Edge funciona offline?",
            "a": "Segundo o fornecedor, o Local AI continua funcionando sem conexão com a internet, de modo que nada precisa ser enviado. Os modos Cloud e Hybrid usam modelos em nuvem com suas próprias chaves de API e precisam de conexão. A PromptQuorum não testou o uso offline."
          },
          {
            "q": "Quais idiomas o Thunai Edge oferece?",
            "a": "As páginas lidas não trazem uma lista de idiomas. A Mac App Store indica o inglês como idioma do app, e as notas da versão 1.0.3 mencionam tradução ao vivo e transcrição para 13 idiomas indianos."
          },
          {
            "q": "O Thunai Edge pede permissão antes de gravar?",
            "a": "O fornecedor diz que o Edge pede consentimento antes de cada gravação e que nenhum bot entra na chamada. Se isso atende às regras de consentimento do seu país ou da sua empresa, cabe a você verificar; a PromptQuorum não testou o pedido de consentimento. Isto não é aconselhamento jurídico."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Thunai Edge serve para equipes de suporte, vendas e operações com um Mac recente ou um PC com Windows que querem um gravador de chamadas sem bot com modelos de IA locais opcionais e ações de fluxo de trabalho, e que preferem experimentar primeiro com uma instalação gratuita.",
          "As ressalvas: o código é fechado, as páginas lidas não publicam preços de planos após o teste de 10 dias, a política de privacidade lida não descreve o Edge separadamente, o app para Mac exige macOS 15 e um chip Apple M1 ou posterior, as afirmações do fornecedor sobre processamento local, conformidade e resultados de clientes não foram verificadas, e a PromptQuorum não testou o app na prática."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página do produto Thunai Edge](https://www.thunai.ai/edge) — modos, seção de segurança, perguntas frequentes e botões de download.",
          "[Thunai Edge na Mac App Store](https://apps.apple.com/us/app/thunai-edge/id6758013071) — versão 1.0.3, requisitos, notas da versão e rótulo de privacidade.",
          "[Política de privacidade da Thunai](https://www.thunai.ai/privacy-policy) — em vigor desde 23 de novembro de 2024.",
          "[Termos de serviço da Thunai](https://www.thunai.ai/terms-of-service) — última atualização em 17 de junho de 2025.",
          "[Sobre a Thunai](https://www.thunai.ai/about) — sede e escritórios da empresa."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Ferramentas locais de voz e áudio comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — ferramentas de fala lado a lado.",
          "[Análise do Anarlog](/pt/power-local-llm/anarlog-review) — um bloco de notas de reuniões de código aberto e sem bot.",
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
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/thunai-edge-review-hero-ar.webp",
    "title": "مراجعة Thunai Edge: مسجّل مكالمات بلا بوت مع ذكاء اصطناعي محلي اختياري لنظامي Mac وWindows",
    "seoTitle": "مراجعة Thunai Edge: تسجيل المكالمات بلا بوت وذكاء محلي اختياري",
    "intro": "Thunai Edge مساعد مكتبي من Thunai AI يسجّل المكالمات والاجتماعات من حاسوبك الشخصي ويحوّلها إلى ملخصات وإجراءات متابعة؛ وبحسب الجهة المطوِّرة لا يدخل أي بوت إلى المكالمة. وبحسب الجهة المطوِّرة أيضًا، يمكنه تشغيل نماذج الصوت والذكاء الاصطناعي على الحاسوب نفسه، أو استخدام نماذج سحابية بمفاتيح API الخاصة بك، أو الجمع بين الأمرين. تتناول هذه المراجعة الأوضاع ومسار البيانات وما ذُكر عن السعر وما يبقى غير واضح.",
    "metaDescription": "يسجّل Thunai Edge المكالمات على Mac وWindows دون بوت. أوضاع ذكاء محلي وسحابي وهجين، تثبيت مجاني مع 10 أيام من الميزات المدفوعة. روجعت الخصوصية والحدود.",
    "twitterDescription": "مراجعة Thunai Edge: مسجّل مكالمات بلا بوت لنظامي Mac وWindows بأوضاع ذكاء محلي وسحابي وهجين، تثبيت مجاني. ادعاءات الجهة المطوِّرة منسوبة إليها ولم تُجرَّب عمليًا.",
    "audience": "موظفو الدعم والمبيعات والعمليات ومشترو تقنية المعلومات على Mac أو Windows ممن يريدون مسجّل مكالمات بلا بوت ويحتاجون إلى معرفة وجهة الصوت وما يشمله التثبيت المجاني وأي الادعاءات لم يُتحقق منها.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "thunai edge review",
    "targetKeywords": [
      "مراجعة thunai edge",
      "thunai edge",
      "مسجل مكالمات بلا بوت",
      "مساعد اجتماعات بذكاء اصطناعي محلي",
      "تطبيق thunai edge لنظام mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Thunai Edge مساعد مكتبي لنظامي Mac وWindows يمكن تثبيته مجانًا، يسجّل المكالمات ونشاط الشاشة دون بوت اجتماعات، ويمكنه بحسب الجهة المطوِّرة معالجة الصوت ومحتوى الشاشة والنصوص المفرغة بنماذج ذكاء اصطناعي على حاسوبك، مع وضعين اختياريين سحابي وهجين يستخدمان مفاتيح API الخاصة بك.** يتطلب تطبيق Mac نظام macOS 15 ومعالج Apple M1 أو أحدث، ولا تذكر الصفحات التي قُرئت أسعار الخطط بعد تجربة مدفوعة مدتها 10 أيام. تستند هذه المراجعة إلى صفحات الجهة المطوِّرة وصفحة Mac App Store، لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Thunai Edge الذكاء الاصطناعي محليًا؟",
        "answer": "جزئيًا بحسب الجهة المطوِّرة. تعرض صفحة المنتج ثلاثة أوضاع: Local AI الذي يشغّل بحسب الجهة المطوِّرة النماذج على الجهاز (تعرض Llama وWhisper وGemma 4 وMistral)، وCloud AI بمفاتيح API الخاصة بك لخدمات OpenAI أو Anthropic أو Gemini، وHybrid الذي يجمع بينهما. وتقول الصفحة إن الصوت ونشاط الشاشة والنصوص المفرغة تبقى على الحاسوب ما لم تفعّل وضع Cloud أو Hybrid.",
        "bullets": [
          "تثبيت مجاني؛ تذكر الصفحة 10 أيام من الوصول الكامل إلى الميزات المدفوعة ولا تعرض أسعار الخطط.",
          "يتطلب تطبيق Mac نظام macOS 15 أو أحدث ومعالج Apple M1 أو أحدث؛ ويُعرض أيضًا تنزيل لنظام Windows، ويُذكر Linux على أنه قريبًا.",
          "آخر إصدار قُرئ: 1.0.3 على Mac App Store، نُشر في 28 نوفمبر 2026."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "الجواب السريع",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Thunai Edge",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-thunai-edge"
      },
      {
        "label": "أوضاع الذكاء الاصطناعي",
        "anchor": "ai-modes"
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
            "text": "Thunai Edge مساعد مكتبي لنظامي Mac وWindows يمكن تثبيته مجانًا، يسجّل المكالمات دون بوت اجتماعات، ويمكنه بحسب الجهة المطوِّرة تشغيل نماذج الصوت والذكاء الاصطناعي على حاسوبك."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت التطبيق وتختار Local AI أو Cloud AI بمفاتيحك الخاصة أو Hybrid. وبحسب الجهة المطوِّرة، يسجّل Edge بعد ذلك صوت حاسوبك والميكروفون أثناء المكالمات، ويكتب ملخصًا وينفّذ إجراءات متابعة مثل موجز الاجتماع أو محضره."
          }
        ],
        "items": [
          "تطبيق مكتبي من Thunai AI (Thunai Inc) لنظام macOS 15 أو أحدث على Mac بمعالج Apple M1 أو أحدث، ولنظام Windows؛ ويُذكر Linux على أنه قريبًا.",
          "تثبيت مجاني مع 10 أيام من الوصول الكامل إلى الميزات المدفوعة؛ لا تذكر الصفحات التي قُرئت أسعار الخطط، وبحسب الجهة المطوِّرة التسجيل غير محدود في كل الخطط.",
          "بحسب الجهة المطوِّرة، يُبقي Local AI الصوت ونشاط الشاشة والنصوص المفرغة على الحاسوب، ويستخدم وضع Cloud أو Hybrid مفاتيح API التي تقدمها أنت فقط؛ أما Thunai CX Cloud الاختياري فلا يتلقى إلا ما تختار إرساله.",
          "بحسب الجهة المطوِّرة، يطلب Edge الموافقة قبل التسجيل؛ تحقق من قواعد التسجيل المطبقة على مكالماتك. لم تجرّب PromptQuorum التطبيق."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Thunai Edge",
        "content": [
          "**نزّل Thunai Edge من Mac App Store أو من صفحة تنزيل Windows لدى الشركة المطوِّرة.** صفحة نسخة Mac مجانية وحجمها 31.3 MB وتتطلب macOS 15.0 أو أحدث وجهاز Mac بمعالج Apple M1 أو أحدث؛ وتذكر صفحة المنتج أن Linux قريبًا."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[thunai.ai/edge](https://www.thunai.ai/edge)"
          },
          {
            "البند": "تنزيل Mac",
            "الرابط": "[Thunai Edge على Mac App Store](https://apps.apple.com/us/app/thunai-edge/id6758013071)"
          },
          {
            "البند": "تنزيل Windows",
            "الرابط": "[صفحة تنزيل Windows](https://marketplace.thunai.ai/download/latest/thunaiedge/windows)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية Thunai](https://www.thunai.ai/privacy-policy)"
          },
          {
            "البند": "الشروط",
            "الرابط": "[شروط خدمة Thunai](https://www.thunai.ai/terms-of-service)"
          },
          {
            "البند": "الشركة",
            "الرابط": "[نبذة عن Thunai](https://www.thunai.ai/about)"
          }
        ],
        "note": "تذكر صفحة المنتج تثبيتًا مجانيًا مع 10 أيام من الوصول الكامل إلى الميزات المدفوعة وتسجيلًا غير محدود في كل الخطط. ولا تعرض أسعار الخطط."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "السمة",
          "Thunai Edge"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Thunai Edge": "1.0.3 (Mac App Store)"
          },
          {
            "السمة": "تاريخ النشر",
            "Thunai Edge": "28 نوفمبر 2026"
          },
          {
            "السمة": "آخر تحديث",
            "Thunai Edge": "الإصدار 1.0.3، 28 نوفمبر 2026"
          },
          {
            "السمة": "الرخصة",
            "Thunai Edge": "مملوك (مغلق المصدر)"
          },
          {
            "السمة": "المنصة",
            "Thunai Edge": "macOS 15+ (Apple M1 أو أحدث)؛ Windows"
          },
          {
            "السمة": "السعر",
            "Thunai Edge": "تثبيت مجاني؛ 10 أيام مدفوعة؛ الخطط بلا أسعار"
          },
          {
            "السمة": "المطوّر",
            "Thunai Edge": "Thunai AI (Thunai Inc)"
          },
          {
            "السمة": "المقر",
            "Thunai Edge": "برانشبورغ، نيوجيرسي، الولايات المتحدة (صفحة نبذة)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunai-edge",
        "title": "ما الذي يفعله Thunai Edge",
        "content": [
          "**بحسب الجهة المطوِّرة، Thunai Edge مساعد مكتبي يستمع إلى المكالمة ويراقب ما يظهر على الشاشة ويتولى أعمال المتابعة.** وتقول الجهة المطوِّرة إنه يسجّل صوت سطح المكتب ومدخل الميكروفون دون أن يدخل أي بوت إلى الاجتماع، ويعمل مع التطبيقات الموجودة أصلًا على الشاشة، فلا حاجة إلى مشروع تكامل.",
          "تذكر صفحة المنتج إجراءات Edge Actions مثل Meeting Brief وMOM Sender (محضر الاجتماع) وCRM Updater، مع أكثر من 10 مسارات عمل جاهزة، وإجراءات مخصصة تعلّمها لـ Edge بتسجيل مسار عمل، وخادم MCP لـ Edge. وتضيف ملاحظات الإصدار 1.0.3 على Mac App Store الترجمة الفورية وبطاقة نص مفرغ مباشر وتفريغ نصي لـ 13 لغة هندية."
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "أوضاع الذكاء الاصطناعي والعتاد",
        "content": [
          "**يقدّم Edge ثلاث طرق لتشغيل الذكاء الاصطناعي: Local AI وCloud AI بمفاتيحك الخاصة وHybrid.** تعرض صفحة المنتج Llama وWhisper وGemma 4 وMistral نماذج محلية، وOpenAI وAnthropic وGemini للوضع السحابي؛ ولا تذكر أحجام النماذج ولا إصداراتها.",
          "في الصفحة أداة فحص للحاسوب المحمول تقيّم الذكاء الاصطناعي للصوت والنص والرؤية على Mac أو حاسوب Windows، وتقول إن عتادك يحدد السرعة. لم تثبّت PromptQuorum برنامج Edge ولم تشغّل أي نموذج به."
        ],
        "columns": [
          "البند",
          "ما تقوله الجهة المطوِّرة"
        ],
        "rows": [
          {
            "البند": "Local AI",
            "ما تقوله الجهة المطوِّرة": "نماذج على الجهاز؛ يعمل دون إنترنت"
          },
          {
            "البند": "Cloud AI (مفاتيحك)",
            "ما تقوله الجهة المطوِّرة": "مفاتيح OpenAI أو Anthropic أو Gemini الخاصة بك"
          },
          {
            "البند": "Hybrid",
            "ما تقوله الجهة المطوِّرة": "نماذج محلية وسحابية موزعة حسب المهمة"
          },
          {
            "البند": "Thunai CX Cloud",
            "ما تقوله الجهة المطوِّرة": "اختياري؛ ما تختار إرساله فقط"
          },
          {
            "البند": "متطلب Mac",
            "ما تقوله الجهة المطوِّرة": "macOS 15+، Apple M1 أو أحدث (App Store)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب الجهة المطوِّرة، في وضع Local AI تُعالَج الصوتيات ونشاط الشاشة والنصوص المفرغة على الحاسوب وتبقى عليه.** وتذكر الصفحة نفسها ما قد يغادر الجهاز."
        ],
        "items": [
          "يستخدم وضعا Cloud وHybrid نماذج سحابية تربطها أنت؛ وتقول الصفحة إن Edge لا يستخدم إلا مفاتيح API التي تقدمها، وإن فريقك يحدد المفاتيح والنماذج والسياسة.",
          "يخدم Thunai CX Cloud الاختياري ميزات مثل مساعدة الوكيل المباشرة وتقييم المكالمات؛ وبحسب الجهة المطوِّرة تختار أنت ما يُرسل ويبقى كل ما عداه محليًا.",
          "تقول بطاقة الخصوصية في Mac App Store، التي ملأها المطوِّر ولم تتحقق منها Apple، «لا يتم جمع البيانات».",
          "بحسب الجهة المطوِّرة، يطلب Edge الموافقة قبل كل تسجيل ولا يُدخل أي بوت إلى المكالمة؛ وتعرض الصفحة أيضًا شارات SOC 2 Type II وGDPR وISO 42001 وHIPAA الخاصة بـ Thunai، ولم تتحقق منها PromptQuorum.",
          "تغطي سياسة الخصوصية التي قُرئت (سارية منذ 23 نوفمبر 2024) موقع thunai.ai وapp.thunai.ai ولا تصف معالجة Edge على الجهاز بشكل منفصل. لم تفحص PromptQuorum حركة الشبكة ولم تتحقق من هذه الأقوال."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Thunai Edge مقابل البدائل",
        "content": [
          "هذه الأدوات للاجتماعات والمكالمات موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Thunai Edge",
            "اختره عندما": "تريد مسجّل مكالمات بلا بوت مع نماذج محلية اختيارية وإجراءات سير عمل",
            "السعر": "تثبيت مجاني؛ مغلق المصدر"
          },
          {
            "الأداة": "[Anarlog](/ar/power-local-llm/anarlog-review)",
            "اختره عندما": "تريد ملاحظات اجتماعات مفتوحة المصدر وبلا بوت",
            "السعر": "مجاني جزئيًا؛ MIT"
          },
          {
            "الأداة": "[Wafflenote](/ar/power-local-llm/wafflenote-review)",
            "اختره عندما": "تريد تطبيق ملاحظات لنظامي Windows وMac محليًا افتراضيًا",
            "السعر": "مجاني جزئيًا؛ مغلق المصدر"
          },
          {
            "الأداة": "[Perfect Memory](/ar/power-local-llm/perfect-memory-review)",
            "اختره عندما": "تريد مساعدًا لنظامي Windows وMac يتذكر الشاشة والاجتماعات",
            "السعر": "مجاني جزئيًا؛ مغلق المصدر"
          },
          {
            "الأداة": "[Minutes](/ar/power-local-llm/minutes-review)",
            "اختره عندما": "تريد مسجّلًا مجانيًا برخصة MIT يحفظ الملاحظات ملفات Markdown",
            "السعر": "مجاني؛ MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Thunai Edge مجاني؟",
            "a": "التثبيت مجاني بحسب صفحة المنتج وصفحة Mac App Store. تذكر الصفحة 10 أيام من الوصول الكامل إلى الميزات المدفوعة وتسجيلًا غير محدود في كل الخطط؛ ولا تعرض أسعار الخطط بعد التجربة، فاسأل الجهة المطوِّرة قبل الاعتماد على مستوى مجاني."
          },
          {
            "q": "هل يعمل Thunai Edge دون اتصال بالإنترنت؟",
            "a": "بحسب الجهة المطوِّرة، يواصل Local AI العمل دون اتصال بالإنترنت، فلا حاجة إلى إرسال شيء إلى الخارج. أما وضعا Cloud وHybrid فيستخدمان نماذج سحابية بمفاتيح API الخاصة بك ويحتاجان إلى اتصال. لم تجرّب PromptQuorum الاستخدام دون اتصال."
          },
          {
            "q": "ما اللغات التي يدعمها Thunai Edge؟",
            "a": "لا تتضمن الصفحات التي قُرئت قائمة باللغات. يذكر Mac App Store الإنجليزية لغةً للتطبيق، وتذكر ملاحظات الإصدار 1.0.3 الترجمة الفورية والتفريغ النصي لـ 13 لغة هندية."
          },
          {
            "q": "هل يطلب Thunai Edge الإذن قبل التسجيل؟",
            "a": "تقول الجهة المطوِّرة إن Edge يطلب الموافقة قبل كل تسجيل وإن أي بوت لا يدخل المكالمة. أما كون ذلك يوافق قواعد الموافقة في بلدك أو شركتك فعليك التحقق منه؛ لم تجرّب PromptQuorum طلب الموافقة. هذا ليس استشارة قانونية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Thunai Edge فرق الدعم والمبيعات والعمليات التي تستخدم Mac حديثًا أو حاسوب Windows وتريد مسجّل مكالمات بلا بوت مع نماذج ذكاء اصطناعي محلية اختيارية وإجراءات سير عمل، وتفضّل تجربة تثبيت مجاني أولًا.",
          "التحفظات: المصدر مغلق، ولا تعرض الصفحات التي قُرئت أسعار الخطط بعد تجربة الأيام العشرة، ولا تصف سياسة الخصوصية التي قُرئت Edge بشكل منفصل، ويتطلب تطبيق Mac نظام macOS 15 ومعالج Apple M1 أو أحدث، ولم يُتحقق من أقوال الجهة المطوِّرة عن المعالجة المحلية والامتثال ونتائج العملاء، ولم تجرّب PromptQuorum التطبيق عمليًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[صفحة منتج Thunai Edge](https://www.thunai.ai/edge) — الأوضاع وقسم الأمان والأسئلة الشائعة وأزرار التنزيل.",
          "[Thunai Edge على Mac App Store](https://apps.apple.com/us/app/thunai-edge/id6758013071) — الإصدار 1.0.3 والمتطلبات وملاحظات الإصدار وبطاقة الخصوصية.",
          "[سياسة خصوصية Thunai](https://www.thunai.ai/privacy-policy) — سارية منذ 23 نوفمبر 2024.",
          "[شروط خدمة Thunai](https://www.thunai.ai/terms-of-service) — آخر تحديث في 17 يونيو 2025.",
          "[نبذة عن Thunai](https://www.thunai.ai/about) — مقر الشركة ومكاتبها."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات الصوت والكلام المحلية](/ar/power-local-llm/local-llm-voice-audio-compared) — أدوات الكلام جنبًا إلى جنب.",
          "[مراجعة Anarlog](/ar/power-local-llm/anarlog-review) — دفتر ملاحظات اجتماعات مفتوح المصدر وبلا بوت.",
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
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/thunai-edge-review-hero-ko.webp",
    "title": "Thunai Edge 리뷰: 봇 없는 통화 녹음과 선택형 로컬 AI(Mac·Windows)",
    "seoTitle": "Thunai Edge 리뷰: 봇 없는 통화 녹음, 로컬 AI 선택",
    "intro": "Thunai Edge는 Thunai AI가 만든 데스크톱 어시스턴트로, 내 컴퓨터에서 통화와 회의를 녹음한 뒤 요약과 후속 작업을 만들어 줍니다. 제공사에 따르면 통화에 봇이 참여하지 않습니다. 또한 제공사에 따르면 음성·AI 모델을 컴퓨터에서 직접 실행하거나, 내 API 키로 클라우드 모델을 쓰거나, 둘을 함께 쓸 수 있습니다. 이 리뷰는 모드, 데이터 경로, 가격 관련 설명, 불분명한 점을 다룹니다.",
    "metaDescription": "Thunai Edge는 Mac과 Windows에서 봇 없이 통화를 녹음합니다. 로컬·클라우드·하이브리드 AI 모드, 무료 설치와 10일 프리미엄 체험. 개인정보와 제한 사항을 확인했습니다.",
    "twitterDescription": "Thunai Edge 리뷰: 로컬·클라우드·하이브리드 AI를 지원하는 Mac·Windows용 봇 없는 통화 녹음 앱, 무료 설치. 제공사 주장은 출처를 밝혔으며 직접 테스트하지 않았습니다.",
    "audience": "Mac이나 Windows에서 봇 없는 통화 녹음을 찾는 고객지원·영업·운영 담당자와 IT 구매 담당자로, 오디오가 어디로 가는지, 무료 설치에 무엇이 포함되는지, 어떤 주장이 검증되지 않았는지 알고 싶은 분을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "thunai edge review",
    "targetKeywords": [
      "thunai edge 리뷰",
      "thunai edge",
      "봇 없는 통화 녹음",
      "로컬 ai 회의 어시스턴트",
      "thunai edge mac 앱"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Thunai Edge는 Mac과 Windows용으로 무료로 설치할 수 있는 데스크톱 어시스턴트로, 회의 봇 없이 통화와 화면 활동을 녹음하며, 제공사에 따르면 오디오·화면 내용·전사 텍스트를 내 컴퓨터의 AI 모델로 처리할 수 있고, 내 API 키를 쓰는 클라우드 모드와 하이브리드 모드도 선택할 수 있습니다.** Mac 앱에는 macOS 15와 Apple M1 이상 칩이 필요하며, 읽은 페이지에는 10일 프리미엄 체험 이후의 요금제 가격이 없습니다. 이 리뷰는 제공사의 자체 페이지와 Mac App Store 등록 정보에 근거하며 직접 테스트한 것이 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Thunai Edge의 AI는 로컬에서 실행됩니까?",
        "answer": "제공사에 따르면 일부는 그렇습니다. 제품 페이지는 세 가지 모드를 제시합니다. Local AI는 제공사에 따르면 기기에서 모델을 실행하고(Llama, Whisper, Gemma 4, Mistral을 표시), Cloud AI는 내 API 키로 OpenAI, Anthropic, Gemini를 사용하며, Hybrid는 둘을 결합합니다. 페이지에 따르면 Cloud나 Hybrid 모드를 켜지 않는 한 오디오, 화면 활동, 전사 텍스트는 PC에 남습니다.",
        "bullets": [
          "무료로 설치할 수 있으며, 페이지에는 프리미엄 기능을 10일간 모두 쓸 수 있다고 되어 있고 요금제 가격은 없습니다.",
          "Mac 앱에는 macOS 15 이상과 Apple M1 이상 칩이 필요하며, Windows 다운로드도 제공되고 Linux는 곧 제공 예정으로 표시되어 있습니다.",
          "확인한 최신 버전: Mac App Store의 1.0.3, 2026년 11월 28일 출시."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Thunai Edge 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-thunai-edge"
      },
      {
        "label": "AI 모드와 하드웨어",
        "anchor": "ai-modes"
      },
      {
        "label": "개인정보와 제한 사항",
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
            "text": "Thunai Edge는 Mac과 Windows용으로 무료로 설치할 수 있는 데스크톱 어시스턴트로, 회의 봇 없이 통화를 녹음하며 제공사에 따르면 음성·AI 모델을 내 컴퓨터에서 실행할 수 있습니다."
          },
          {
            "type": "plain-terms",
            "text": "앱을 설치하고 Local AI, 내 키를 쓰는 Cloud AI, Hybrid 중 하나를 고릅니다. 제공사에 따르면 Edge는 그 뒤 통화 중 컴퓨터 오디오와 마이크를 녹음하고, 요약을 작성하며, 회의 사전 브리핑이나 회의록 같은 후속 작업을 실행합니다."
          }
        ],
        "items": [
          "Thunai AI(Thunai Inc)의 데스크톱 앱으로, Apple M1 이상 칩의 macOS 15 이상 Mac과 Windows를 지원하며 Linux는 곧 제공 예정으로 표시되어 있습니다.",
          "무료로 설치할 수 있고 프리미엄 기능을 10일간 모두 쓸 수 있습니다. 읽은 페이지에는 요금제 가격이 없으며, 제공사에 따르면 모든 요금제에서 녹음은 무제한입니다.",
          "제공사에 따르면 Local AI는 오디오, 화면 활동, 전사 텍스트를 PC에 두고, Cloud나 Hybrid 모드는 사용자가 제공한 API 키만 사용합니다. 선택형 Thunai CX Cloud는 사용자가 보내기로 한 것만 받습니다.",
          "제공사에 따르면 Edge는 녹음 전에 동의를 요청합니다. 통화에 적용되는 녹음 규정은 직접 확인하세요. PromptQuorum은 앱을 테스트하지 않았습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Thunai Edge 받기",
        "content": [
          "**Thunai Edge는 Mac App Store 또는 제작사의 Windows 다운로드 페이지에서 받을 수 있습니다.** Mac 등록 정보는 무료이고 용량은 31.3 MB이며, macOS 15.0 이상과 Apple M1 이상 칩이 탑재된 Mac이 필요합니다. 제품 페이지에는 Linux가 곧 제공 예정으로 표시되어 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[thunai.ai/edge](https://www.thunai.ai/edge)"
          },
          {
            "항목": "Mac 다운로드",
            "링크": "[Mac App Store의 Thunai Edge](https://apps.apple.com/us/app/thunai-edge/id6758013071)"
          },
          {
            "항목": "Windows 다운로드",
            "링크": "[Windows 다운로드 페이지](https://marketplace.thunai.ai/download/latest/thunaiedge/windows)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Thunai 개인정보 처리방침](https://www.thunai.ai/privacy-policy)"
          },
          {
            "항목": "이용약관",
            "링크": "[Thunai 서비스 약관](https://www.thunai.ai/terms-of-service)"
          },
          {
            "항목": "회사",
            "링크": "[Thunai 소개](https://www.thunai.ai/about)"
          }
        ],
        "note": "제품 페이지에는 무료로 설치할 수 있고, 프리미엄 기능을 10일간 모두 쓸 수 있으며, 모든 요금제에서 녹음이 무제한이라고 되어 있습니다. 요금제 가격은 나와 있지 않습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Thunai Edge"
        ],
        "rows": [
          {
            "항목": "버전",
            "Thunai Edge": "1.0.3(Mac App Store)"
          },
          {
            "항목": "출시일",
            "Thunai Edge": "2026년 11월 28일"
          },
          {
            "항목": "최근 업데이트",
            "Thunai Edge": "버전 1.0.3, 2026년 11월 28일"
          },
          {
            "항목": "라이선스",
            "Thunai Edge": "독점(비공개 소스)"
          },
          {
            "항목": "플랫폼",
            "Thunai Edge": "macOS 15+(Apple M1 이상), Windows"
          },
          {
            "항목": "가격",
            "Thunai Edge": "무료 설치, 10일 프리미엄, 요금제 가격 미공개"
          },
          {
            "항목": "개발사",
            "Thunai Edge": "Thunai AI(Thunai Inc)"
          },
          {
            "항목": "본사",
            "Thunai Edge": "미국 뉴저지주 브랜치버그(회사 소개 페이지)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-thunai-edge",
        "title": "Thunai Edge의 기능",
        "content": [
          "**제공사에 따르면 Thunai Edge는 통화를 듣고 화면에 보이는 내용을 살펴보며 후속 작업을 처리하는 데스크톱 어시스턴트입니다.** 제공사에 따르면 회의에 봇을 참여시키지 않고 데스크톱 오디오와 마이크 입력을 녹음하며, 화면에 이미 열려 있는 앱과 함께 동작하므로 별도의 연동 프로젝트가 필요 없습니다.",
          "제품 페이지에는 Meeting Brief, MOM Sender(회의록), CRM Updater 같은 Edge Actions가 나와 있고 바로 쓸 수 있는 워크플로가 10개 이상이라고 합니다. 워크플로를 녹화해 Edge에 가르치는 맞춤 작업과 Edge MCP 서버도 있습니다. Mac App Store의 1.0.3 릴리스 노트에는 실시간 번역, 실시간 전사 카드, 인도 언어 13종 전사가 추가되었다고 되어 있습니다."
        ]
      },
      "details": {
        "id": "ai-modes",
        "title": "AI 모드와 하드웨어",
        "content": [
          "**Edge는 AI를 실행하는 세 가지 방식을 제공합니다. Local AI, 내 키를 쓰는 Cloud AI, 그리고 Hybrid입니다.** 제품 페이지는 로컬 모델로 Llama, Whisper, Gemma 4, Mistral을, 클라우드 모드로 OpenAI, Anthropic, Gemini를 보여 주지만 모델 크기나 버전은 밝히지 않습니다.",
          "페이지에는 Mac이나 Windows PC에서 음성·텍스트·비전 AI가 얼마나 잘 돌아가는지 평가하는 노트북 점검 도구가 있으며, 속도는 하드웨어에 달려 있다고 설명합니다. PromptQuorum은 Edge를 설치하지 않았고 모델도 실행하지 않았습니다."
        ],
        "columns": [
          "항목",
          "제공사의 설명"
        ],
        "rows": [
          {
            "항목": "Local AI",
            "제공사의 설명": "기기에서 모델 실행, 오프라인 사용 가능"
          },
          {
            "항목": "Cloud AI(내 키)",
            "제공사의 설명": "내 OpenAI, Anthropic, Gemini 키"
          },
          {
            "항목": "Hybrid",
            "제공사의 설명": "작업별로 로컬·클라우드 모델 분배"
          },
          {
            "항목": "Thunai CX Cloud",
            "제공사의 설명": "선택 사항, 보내기로 한 것만 전송"
          },
          {
            "항목": "Mac 요건",
            "제공사의 설명": "macOS 15+, Apple M1 이상(App Store)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 제한 사항",
        "content": [
          "**제공사에 따르면 Local AI 모드에서는 오디오, 화면 활동, 전사 텍스트가 PC에서 처리되고 PC에 남습니다.** 같은 페이지에 기기 밖으로 나갈 수 있는 데이터도 정리되어 있습니다."
        ],
        "items": [
          "Cloud와 Hybrid 모드는 연결한 클라우드 모델을 사용합니다. 페이지에 따르면 Edge는 사용자가 제공한 API 키만 사용하며, 키와 모델과 정책은 팀이 정합니다.",
          "선택형 Thunai CX Cloud는 실시간 상담원 지원과 통화 점수화 같은 기능을 위한 것입니다. 제공사에 따르면 보낼 데이터는 사용자가 고르며 나머지는 모두 로컬에 남습니다.",
          "Mac App Store의 개인정보 라벨은 개발자가 직접 작성한 것이며 Apple이 검증하지 않았고, “데이터 수집 안 함”으로 표시되어 있습니다.",
          "제공사에 따르면 Edge는 녹음할 때마다 동의를 요청하며 통화에 봇을 보내지 않습니다. 페이지에는 Thunai의 SOC 2 Type II, GDPR, ISO 42001, HIPAA 배지도 표시되어 있으나 PromptQuorum은 확인하지 않았습니다.",
          "읽은 개인정보 처리방침(2024년 11월 23일 시행)은 thunai.ai 웹사이트와 app.thunai.ai를 대상으로 하며 Edge의 기기 내 처리를 따로 설명하지 않습니다. PromptQuorum은 네트워크 트래픽을 살펴보지 않았고 이 설명들을 검증하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Thunai Edge와 대안 비교",
        "content": [
          "다음 회의·통화 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Thunai Edge",
            "이럴 때 선택": "선택형 로컬 모델과 워크플로 작업이 있는 봇 없는 통화 녹음기가 필요할 때",
            "가격": "무료 설치, 비공개 소스"
          },
          {
            "도구": "[Anarlog](/ko/power-local-llm/anarlog-review)",
            "이럴 때 선택": "오픈소스이면서 봇 없는 회의 노트가 필요할 때",
            "가격": "프리미엄, MIT"
          },
          {
            "도구": "[Wafflenote](/ko/power-local-llm/wafflenote-review)",
            "이럴 때 선택": "기본이 로컬인 Windows·Mac 노트 앱이 필요할 때",
            "가격": "프리미엄, 비공개 소스"
          },
          {
            "도구": "[Perfect Memory](/ko/power-local-llm/perfect-memory-review)",
            "이럴 때 선택": "화면과 회의를 되짚어 주는 Windows·Mac 어시스턴트가 필요할 때",
            "가격": "프리미엄, 비공개 소스"
          },
          {
            "도구": "[Minutes](/ko/power-local-llm/minutes-review)",
            "이럴 때 선택": "노트를 Markdown 파일로 남기는 무료 MIT 녹음기가 필요할 때",
            "가격": "무료, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Thunai Edge는 무료입니까?",
            "a": "제품 페이지와 Mac App Store 등록 정보에 따르면 설치는 무료입니다. 페이지에는 프리미엄 기능 10일 전체 이용과 모든 요금제의 무제한 녹음이 나와 있지만, 체험 이후 요금제 가격은 나와 있지 않으므로 무료 구간을 기대하기 전에 제공사에 확인하세요."
          },
          {
            "q": "Thunai Edge는 오프라인에서 작동합니까?",
            "a": "제공사에 따르면 Local AI는 인터넷 연결 없이도 계속 동작하므로 외부로 보낼 필요가 없습니다. Cloud와 Hybrid 모드는 내 API 키로 클라우드 모델을 사용하므로 연결이 필요합니다. PromptQuorum은 오프라인 사용을 테스트하지 않았습니다."
          },
          {
            "q": "Thunai Edge는 한국어를 지원합니까?",
            "a": "읽은 페이지에는 지원 언어 목록이 없습니다. Mac App Store에는 앱 언어가 영어로 표시되어 있고, 1.0.3 릴리스 노트에는 실시간 번역과 인도 언어 13종 전사가 언급되어 있습니다. 한국어는 읽은 페이지에서 언급되지 않습니다."
          },
          {
            "q": "Thunai Edge는 녹음 전에 동의를 묻습니까?",
            "a": "제공사는 Edge가 녹음할 때마다 동의를 요청하며 통화에 봇이 참여하지 않는다고 밝힙니다. 그것이 국내 또는 소속 회사의 동의 규정을 충족하는지는 직접 확인해야 하며, PromptQuorum은 동의 안내를 테스트하지 않았습니다. 이것은 법률 자문이 아닙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Thunai Edge는 최신 Mac이나 Windows PC를 쓰는 고객지원·영업·운영 팀 중, 선택형 로컬 AI 모델과 워크플로 작업이 있는 봇 없는 통화 녹음기를 원하고 먼저 무료로 설치해 보고 싶은 경우에 맞습니다.",
          "유보할 점: 비공개 소스이고, 읽은 페이지에는 10일 체험 이후 요금제 가격이 없으며, 읽은 개인정보 처리방침은 Edge를 따로 설명하지 않고, Mac 앱에는 macOS 15와 Apple M1 이상 칩이 필요하며, 로컬 처리·규정 준수·고객 성과에 대한 제공사의 설명은 검증하지 않았고, PromptQuorum이 앱을 직접 테스트하지 않았다는 점입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Thunai Edge 제품 페이지](https://www.thunai.ai/edge) — 모드, 보안 섹션, FAQ, 다운로드 버튼.",
          "[Mac App Store의 Thunai Edge](https://apps.apple.com/us/app/thunai-edge/id6758013071) — 버전 1.0.3, 요건, 릴리스 노트, 개인정보 라벨.",
          "[Thunai 개인정보 처리방침](https://www.thunai.ai/privacy-policy) — 2024년 11월 23일 시행.",
          "[Thunai 서비스 약관](https://www.thunai.ai/terms-of-service) — 2025년 6월 17일 최종 업데이트.",
          "[Thunai 소개](https://www.thunai.ai/about) — 회사 본사와 사무실."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 도구를 나란히 비교.",
          "[Anarlog 리뷰](/ko/power-local-llm/anarlog-review) — 오픈소스이며 봇 없는 회의 노트 앱.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
