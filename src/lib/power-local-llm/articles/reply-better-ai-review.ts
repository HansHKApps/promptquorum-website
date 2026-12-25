// Reply Better AI Review: free MIT browser extension (Antnan) for Chrome and Firefox
// Slug: reply-better-ai-review
// Facts read 2026-12-25: replybetterai.com (home, /on-device-ai, /ollama, /privacy), github.com/dantnan/reply-better-ai (README, docs/local-llm-setup.md, releases), Firefox AMO listing. Not hands-on tested. No pictures (owner rule 2026-12-25).
// No dollar prices in text: no currency fallback note needed.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "originalSource": "https://replybetterai.com/",
    "nugget": {
      "angle": "on-device mode lists 22 GB of free disk",
      "fact": "The maker's on-device page lists at least 22 GB of free disk, a GPU with more than 4 GB of VRAM or 16 GB of RAM with 4 CPU cores, and desktop Chrome for Gemini Nano, quoting Chrome's documentation checked on 2026-11-01.",
      "sourceUrl": "https://replybetterai.com/on-device-ai",
      "readDate": "2026-12-25"
    },
    "title": "Reply Better AI Review: On-Device Mode Lists 22 GB of Free Disk",
    "seoTitle": "Reply Better AI: On-Device Mode Lists 22 GB Free Disk",
    "intro": "[Reply Better AI](https://replybetterai.com) is a free, MIT-licensed browser extension for Chrome and Firefox that rewrites your drafts and drafts replies in text fields, according to its maker, Antnan. It can use Chrome's built-in Gemini Nano model, your own Ollama or LM Studio server, or your own Groq or OpenRouter key. The maker's page lists at least 22 GB of free disk for the on-device mode, quoting Chrome's documentation. This review rests on the website, repository, privacy policy and Firefox listing; PromptQuorum has not installed or tested Reply Better AI.",
    "metaDescription": "Reply Better AI is a free MIT browser extension. Its site lists 22 GB of free disk for on-device mode; Ollama and LM Studio are opt-in with a CORS step.",
    "twitterDescription": "Reply Better AI review: free browser extension for local AI writing. Its site lists 22 GB of free disk for on-device mode. Sources read, not tested.",
    "audience": "Chrome and Firefox users who want to know what the free on-device and local engines of Reply Better AI require before they install the extension.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reply better ai review",
    "targetKeywords": [
      "reply better ai review",
      "reply better ai ollama",
      "gemini nano writing extension",
      "local ai reply extension",
      "chrome extension on-device rewrite"
    ],
    "current_models_mentioned": [
      "Gemini Nano",
      "Claude Haiku 5.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Reply Better AI is a free browser extension that rewrites drafts and drafts replies with an on-device, local-server or cloud engine of your choice.** **Per its privacy policy, only the on-device and local engines keep text on your computer; Groq and OpenRouter receive the text you select.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Reply Better AI keep my text on my computer?",
        "answer": "With the on-device engine or your own Ollama or LM Studio server, yes, according to its privacy policy. With Groq or OpenRouter, the text you select goes to that provider, using your own key.",
        "bullets": [
          "MIT licence; listed on the Chrome Web Store and Firefox Add-ons.",
          "Latest release read: v1.8.1, published on 8 November 2026.",
          "Groq offers free keys; OpenRouter has free and paid models billed to your own account."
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
        "label": "Before You Install Reply Better AI",
        "anchor": "before-you-install"
      },
      {
        "label": "Get Reply Better AI",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Reply Better AI Does",
        "anchor": "what-is"
      },
      {
        "label": "Engines and Local Use",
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
            "text": "Reply Better AI is a browser extension that polishes your drafts and writes replies to messages you select."
          },
          {
            "type": "plain-terms",
            "text": "You type a draft or select a conversation, click the small button in the text field and pick a tone; the result streams in and you insert it with one tap, according to its README."
          }
        ],
        "items": [
          "Free and MIT-licensed; cloud engines use your own key.",
          "The on-device engine runs in desktop Chrome only and supports five languages.",
          "The Ollama and LM Studio engine is opt-in and needs a server-side setting.",
          "Built by Antnan; the privacy policy says there are no developer servers and no telemetry."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Reply Better AI",
        "content": "**Check the on-device requirements and the local-server setup before you count on a fully private setup.**",
        "items": [
          "On-device mode: the [maker's page](https://replybetterai.com/on-device-ai) lists, from Chrome's documentation and checked on 1 November 2026, at least 22 GB of free disk, a GPU with more than 4 GB of VRAM or 16 GB of RAM with 4 CPU cores, and desktop Chrome; the first model download needs an unmetered connection.",
          "Languages and browsers: the same page says Gemini Nano supports English, German, Spanish, French and Japanese, and does not work in Firefox or on phones.",
          "Local engine: the [setup guide](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md) says it is opt-in and not part of Auto, that LM Studio rejects browser requests until CORS is switched on, and that Ollama on Firefox needs the OLLAMA_ORIGINS setting.",
          "Keys: the [privacy policy](https://replybetterai.com/privacy) says API keys sit unencrypted in the browser profile's extension storage, so revoke them if the device is compromised.",
          "Reply mode: the policy says it sends the conversation text you selected, or with \"Use page text\" up to about 6,000 characters around the message box, to the active engine."
        ],
        "note": "Read on 25 December 2026. Requirements come from Chrome and can change."
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Reply Better AI",
        "content": [
          "**Install it from the Chrome Web Store or Firefox Add-ons.** According to the website, Edge, Brave and Arc use the Chrome listing."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://replybetterai.com)"
          },
          {
            "Item": "Chrome Web Store",
            "Link": "[Chrome Web Store](https://chromewebstore.google.com/detail/reply-better-ai/dpdibbijcljdjnafjnmaljphpkfojlkb)"
          },
          {
            "Item": "Firefox Add-ons",
            "Link": "[Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/)"
          },
          {
            "Item": "Local setup guide",
            "Link": "[Local setup guide](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://replybetterai.com/privacy)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/dantnan/reply-better-ai)"
          },
          {
            "Item": "Release notes",
            "Link": "[Release notes](https://github.com/dantnan/reply-better-ai/releases)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://github.com/dantnan/reply-better-ai/blob/main/LICENSE)"
          }
        ],
        "note": "When read, the Firefox listing showed version 1.8.0, last updated on 8 November 2026. The website lists no Windows, macOS or Linux installer; the extension installs inside the browser."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Reply Better AI"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Reply Better AI": "v1.8.1"
          },
          {
            "Attribute": "Last updated",
            "Reply Better AI": "8 November 2026 (release v1.8.1)"
          },
          {
            "Attribute": "Licence",
            "Reply Better AI": "MIT"
          },
          {
            "Attribute": "Browsers",
            "Reply Better AI": "Chrome, Edge, Brave, Arc and Firefox"
          },
          {
            "Attribute": "Price",
            "Reply Better AI": "Free; cloud providers bill their own usage"
          },
          {
            "Attribute": "Engines",
            "Reply Better AI": "On-device, local server, Groq, OpenRouter"
          },
          {
            "Attribute": "Maker",
            "Reply Better AI": "Antnan"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Reply Better AI Does",
        "content": [
          "**Reply Better AI adds a small button to text fields that improves your draft or writes a reply to the messages you select.** The README lists a Reply mode with tone presets and a summary option, an Improve mode with a word-level view of the changes, regenerate, undo and text snippets.",
          "The README says the Ollama and LM Studio engine was contributed by another developer and that the extension is maintained by Antnan. It also says the key never reaches the inline button, because generation streams through the background worker."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Engines and Local Use",
        "content": [
          "**Reply Better AI is hybrid: you choose where your text is processed.**"
        ],
        "columns": [
          "Engine",
          "What the project says"
        ],
        "rows": [
          {
            "Engine": "On-device",
            "What the project says": "Gemini Nano in desktop Chrome, no key"
          },
          {
            "Engine": "Local server",
            "What the project says": "Ollama, LM Studio or any OpenAI-compatible server"
          },
          {
            "Engine": "Groq",
            "What the project says": "Free key from the Groq console; text goes to Groq"
          },
          {
            "Engine": "OpenRouter",
            "What the project says": "500+ models, free and paid, billed per token"
          },
          {
            "Engine": "Auto",
            "What the project says": "On-device if supported, then Groq, then OpenRouter"
          },
          {
            "Engine": "OpenRouter default",
            "What the project says": "Claude Haiku 5.5 since v1.8.1, per the release notes"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**With the on-device engine or your own local server, the privacy policy says your text stays on your computer.** We did not inspect network traffic to check this."
        ],
        "items": [
          "The policy says the developer collects nothing: no servers, no analytics, no telemetry and no error reporting. It adds that app stores count a third-party provider you chose as data collection.",
          "With Groq or OpenRouter, the selected text and your key go to that provider; OpenRouter forwards the text to the model provider you pick.",
          "The extension runs a content script on web pages to show its button; the policy says it reads page text only when you act on it."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reply Better AI vs. Alternatives",
        "content": [
          "These writing tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Reply Better AI",
            "Pick it when": "You want rewrites and replies in any web text field",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[ThunderAI](/power-local-llm/thunderai-review)",
            "Pick it when": "You reply to email inside Thunderbird",
            "Price": "Free; GPL-3.0"
          },
          {
            "Tool": "[Lexicon](/power-local-llm/lexicon-review)",
            "Pick it when": "You prefer a desktop writing app",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[Pretype](/power-local-llm/pretype-review)",
            "Pick it when": "You want autocomplete at the cursor on a Mac",
            "Price": "Free; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Reply Better AI free?",
            "a": "The extension is free and MIT-licensed. Groq offers free keys, and OpenRouter has free and paid models billed to your own account, according to the website."
          },
          {
            "q": "Does Reply Better AI work offline?",
            "a": "With Ollama or LM Studio and a downloaded model, the setup guide says yes. The on-device engine needs the internet only for its first model download, according to the website."
          },
          {
            "q": "Does Reply Better AI work in Firefox?",
            "a": "Yes, with Groq, OpenRouter or a local server. The on-device Gemini Nano engine is a desktop Chrome feature, according to the website."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Reply Better AI suits desktop Chrome or Firefox users who want to polish short messages with a free on-device or local model and can meet the disk and server requirements.",
          "Output quality and the maker's privacy statements were not tested here. The cloud engines send the text you select to a third party."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Reply Better AI website](https://replybetterai.com) — product description and install links.",
          "[On-device page](https://replybetterai.com/on-device-ai) — Gemini Nano requirements and languages.",
          "[Ollama and LM Studio page](https://replybetterai.com/ollama) — local server setup.",
          "[GitHub repository](https://github.com/dantnan/reply-better-ai) — README, licence and releases.",
          "[Local setup guide](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md) — CORS and engine notes.",
          "[Privacy policy](https://replybetterai.com/privacy) — data flow, dated 7 November 2026.",
          "[Release v1.8.1](https://github.com/dantnan/reply-better-ai/releases/tag/v1.8.1) — default model and date.",
          "[Firefox listing](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/) — version and update date."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[ThunderAI review](/power-local-llm/thunderai-review) — AI replies inside Thunderbird.",
          "[Lexicon review](/power-local-llm/lexicon-review) — open-source desktop writing app.",
          "[Ollama review](/power-local-llm/ollama-review) — the runtime behind the local engine.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Reply Better AI Review: Gerätemodus nennt 22 GB freien Speicher",
    "seoTitle": "Reply Better AI: Gerätemodus nennt 22 GB freien Speicher",
    "intro": "[Reply Better AI](https://replybetterai.com) ist laut seinem Entwickler Antnan eine kostenlose Browser-Erweiterung unter MIT-Lizenz für Chrome und Firefox, die Entwürfe überarbeitet und Antworten in Textfeldern verfasst. Sie kann das in Chrome eingebaute Modell Gemini Nano, einen eigenen Ollama- oder LM-Studio-Server oder einen eigenen Groq- oder OpenRouter-Schlüssel nutzen. Die Seite des Entwicklers nennt für den Gerätemodus, mit Verweis auf die Chrome-Dokumentation, mindestens 22 GB freien Speicherplatz. Grundlage sind Website, Repository, Datenschutzerklärung und Firefox-Eintrag; PromptQuorum hat Reply Better AI nicht installiert oder getestet.",
    "metaDescription": "Reply Better AI ist eine freie MIT-Browser-Erweiterung. Laut Website braucht der Gerätemodus 22 GB frei; Ollama und LM Studio sind optional.",
    "twitterDescription": "Reply Better AI Review: freie Browser-Erweiterung für lokale KI beim Schreiben. Laut Website braucht der Gerätemodus 22 GB freien Platz. Quellen gelesen, nicht getestet.",
    "audience": "Chrome- und Firefox-Nutzer, die vor der Installation wissen wollen, was die kostenlosen Geräte- und lokalen Engines von Reply Better AI voraussetzen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reply better ai review",
    "targetKeywords": [
      "reply better ai review",
      "reply better ai ollama",
      "gemini nano schreib-erweiterung",
      "lokale ki antwort erweiterung",
      "chrome erweiterung gerätemodus umschreiben"
    ],
    "current_models_mentioned": [
      "Gemini Nano",
      "Claude Haiku 5.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Reply Better AI ist eine kostenlose Browser-Erweiterung, die Entwürfe überarbeitet und Antworten mit einer Engine Ihrer Wahl verfasst: auf dem Gerät, auf einem lokalen Server oder in der Cloud.** **Laut Datenschutzerklärung bleibt der Text nur bei der Geräte- und der lokalen Engine auf Ihrem Computer; Groq und OpenRouter erhalten den ausgewählten Text.**",
    "quickAnswerTop": {
      "de": {
        "question": "Bleibt mein Text bei Reply Better AI auf meinem Computer?",
        "answer": "Mit der Geräte-Engine oder Ihrem eigenen Ollama- oder LM-Studio-Server ja, laut Datenschutzerklärung. Bei Groq oder OpenRouter geht der ausgewählte Text mit Ihrem eigenen Schlüssel an den jeweiligen Anbieter.",
        "bullets": [
          "MIT-Lizenz; im Chrome Web Store und bei Firefox-Add-ons gelistet.",
          "Zuletzt gelesene Version: v1.8.1 vom 8. November 2026.",
          "Groq bietet kostenlose Schlüssel; OpenRouter hat kostenlose und bezahlte Modelle, die Ihr eigenes Konto belasten."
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
        "label": "Bevor Sie Reply Better AI installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Reply Better AI bekommen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Reply Better AI macht",
        "anchor": "what-is"
      },
      {
        "label": "Engines und lokale Nutzung",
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
            "text": "Reply Better AI ist eine Browser-Erweiterung, die Ihre Entwürfe überarbeitet und Antworten auf ausgewählte Nachrichten schreibt."
          },
          {
            "type": "plain-terms",
            "text": "Laut README tippen Sie einen Entwurf oder markieren eine Unterhaltung, klicken die kleine Schaltfläche im Textfeld und wählen einen Ton; das Ergebnis läuft live ein und wird mit einem Tipp eingefügt."
          }
        ],
        "items": [
          "Kostenlos unter MIT-Lizenz; Cloud-Engines nutzen Ihren eigenen Schlüssel.",
          "Die Geräte-Engine läuft nur in Chrome am Desktop und unterstützt fünf Sprachen.",
          "Die Engine für Ollama und LM Studio ist optional und braucht eine Einstellung am Server.",
          "Entwickelt von Antnan; laut Datenschutzerklärung gibt es keine Server des Entwicklers und keine Telemetrie."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Reply Better AI installieren",
        "content": "**Prüfen Sie die Anforderungen des Gerätemodus und die Einrichtung des lokalen Servers, bevor Sie auf ein rein privates Setup zählen.**",
        "items": [
          "Gerätemodus: Die [Seite des Entwicklers](https://replybetterai.com/on-device-ai) nennt, laut Chrome-Dokumentation und geprüft am 1. November 2026, mindestens 22 GB freien Speicherplatz, eine GPU mit mehr als 4 GB VRAM oder 16 GB RAM mit 4 CPU-Kernen sowie Chrome am Desktop; der erste Modell-Download braucht eine unbegrenzte Verbindung.",
          "Sprachen und Browser: Dieselbe Seite sagt, Gemini Nano unterstütze Englisch, Deutsch, Spanisch, Französisch und Japanisch und laufe weder in Firefox noch auf Smartphones.",
          "Lokale Engine: Laut [Einrichtungsanleitung](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md) ist sie optional und nicht Teil von Auto, LM Studio weist Browser-Anfragen ab, bis CORS eingeschaltet ist, und Ollama braucht unter Firefox die Einstellung OLLAMA_ORIGINS.",
          "Schlüssel: Laut [Datenschutzerklärung](https://replybetterai.com/privacy) liegen API-Schlüssel unverschlüsselt im Erweiterungsspeicher des Browserprofils; widerrufen Sie sie, falls das Gerät kompromittiert ist.",
          "Antwortmodus: Laut Erklärung sendet er den markierten Gesprächstext, bei „Use page text“ bis zu etwa 6.000 Zeichen rund um das Nachrichtenfeld, an die aktive Engine."
        ],
        "note": "Gelesen am 25. Dezember 2026. Die Anforderungen stammen von Chrome und können sich ändern."
      },
      "getIt": {
        "id": "get-it",
        "title": "Reply Better AI bekommen",
        "content": [
          "**Installieren Sie die Erweiterung aus dem Chrome Web Store oder bei Firefox-Add-ons.** Laut Website nutzen Edge, Brave und Arc den Chrome-Eintrag."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[Website](https://replybetterai.com)"
          },
          {
            "Eintrag": "Chrome Web Store",
            "Link": "[Chrome Web Store](https://chromewebstore.google.com/detail/reply-better-ai/dpdibbijcljdjnafjnmaljphpkfojlkb)"
          },
          {
            "Eintrag": "Firefox-Add-ons",
            "Link": "[Firefox-Add-ons](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/)"
          },
          {
            "Eintrag": "Anleitung für lokale Server",
            "Link": "[Anleitung für lokale Server](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md)"
          },
          {
            "Eintrag": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://replybetterai.com/privacy)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[Quellcode](https://github.com/dantnan/reply-better-ai)"
          },
          {
            "Eintrag": "Versionshinweise",
            "Link": "[Versionshinweise](https://github.com/dantnan/reply-better-ai/releases)"
          },
          {
            "Eintrag": "Lizenz",
            "Link": "[Lizenz](https://github.com/dantnan/reply-better-ai/blob/main/LICENSE)"
          }
        ],
        "note": "Beim Lesen zeigte der Firefox-Eintrag Version 1.8.0, zuletzt aktualisiert am 8. November 2026. Die Website nennt keinen Installer für Windows, macOS oder Linux; die Erweiterung wird im Browser installiert."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Reply Better AI"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Reply Better AI": "v1.8.1"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Reply Better AI": "8. November 2026 (Release v1.8.1)"
          },
          {
            "Merkmal": "Lizenz",
            "Reply Better AI": "MIT"
          },
          {
            "Merkmal": "Browser",
            "Reply Better AI": "Chrome, Edge, Brave, Arc und Firefox"
          },
          {
            "Merkmal": "Preis",
            "Reply Better AI": "Kostenlos; Cloud-Anbieter berechnen ihre Nutzung selbst"
          },
          {
            "Merkmal": "Engines",
            "Reply Better AI": "Gerät, lokaler Server, Groq, OpenRouter"
          },
          {
            "Merkmal": "Entwickler",
            "Reply Better AI": "Antnan"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Reply Better AI macht",
        "content": [
          "**Reply Better AI blendet in Textfeldern eine kleine Schaltfläche ein, die Ihren Entwurf verbessert oder eine Antwort auf markierte Nachrichten schreibt.** Laut README gibt es einen Antwortmodus mit Tonvorgaben und Zusammenfassung, einen Verbessern-Modus mit wortgenauer Änderungsansicht, Neu erzeugen, Rückgängig und Textbausteine.",
          "Laut README stammt die Engine für Ollama und LM Studio von einem weiteren Entwickler, und Antnan pflegt die Erweiterung. Der Schlüssel erreiche die Inline-Schaltfläche nie, weil die Erzeugung über den Hintergrundprozess läuft."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Engines und lokale Nutzung",
        "content": [
          "**Reply Better AI ist hybrid: Sie wählen, wo Ihr Text verarbeitet wird.**"
        ],
        "columns": [
          "Engine",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Engine": "Auf dem Gerät",
            "Laut Projekt": "Gemini Nano in Chrome am Desktop, ohne Schlüssel"
          },
          {
            "Engine": "Lokaler Server",
            "Laut Projekt": "Ollama, LM Studio oder ein OpenAI-kompatibler Server"
          },
          {
            "Engine": "Groq",
            "Laut Projekt": "Kostenloser Schlüssel der Groq-Konsole; Text geht an Groq"
          },
          {
            "Engine": "OpenRouter",
            "Laut Projekt": "Über 500 Modelle, kostenlos und bezahlt, pro Token"
          },
          {
            "Engine": "Auto",
            "Laut Projekt": "Gerät, wenn unterstützt, dann Groq, dann OpenRouter"
          },
          {
            "Engine": "OpenRouter-Standard",
            "Laut Projekt": "Claude Haiku 5.5 seit v1.8.1 laut Release-Notizen"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Bei der Geräte-Engine oder Ihrem eigenen lokalen Server bleibt Ihr Text laut Datenschutzerklärung auf Ihrem Computer.** Den Netzwerkverkehr haben wir nicht geprüft."
        ],
        "items": [
          "Laut Erklärung erhebt der Entwickler nichts: keine Server, keine Analyse, keine Telemetrie und keine Fehlerberichte. Sie fügt hinzu, dass App-Stores einen gewählten Drittanbieter als Datenerhebung zählen.",
          "Bei Groq oder OpenRouter gehen der ausgewählte Text und Ihr Schlüssel an den jeweiligen Anbieter; OpenRouter leitet den Text an den gewählten Modellanbieter weiter.",
          "Die Erweiterung führt auf Webseiten ein Inhaltsskript aus, um ihre Schaltfläche anzuzeigen; laut Erklärung liest sie Seitentext nur, wenn Sie sie dafür auslösen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reply Better AI im Vergleich",
        "content": [
          "Diese Schreibwerkzeuge stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Besser, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Reply Better AI",
            "Besser, wenn": "Sie Umformulierungen und Antworten in jedem Webtextfeld wollen",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[ThunderAI](/de/power-local-llm/thunderai-review)",
            "Besser, wenn": "Sie E-Mails direkt in Thunderbird beantworten",
            "Preis": "Kostenlos; GPL-3.0"
          },
          {
            "Werkzeug": "[Lexicon](/de/power-local-llm/lexicon-review)",
            "Besser, wenn": "Sie eine Schreib-App für den Desktop bevorzugen",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[Pretype](/de/power-local-llm/pretype-review)",
            "Besser, wenn": "Sie Autovervollständigung an der Schreibmarke auf dem Mac wollen",
            "Preis": "Kostenlos; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Reply Better AI kostenlos?",
            "a": "Die Erweiterung ist kostenlos und steht unter MIT-Lizenz. Laut Website bietet Groq kostenlose Schlüssel, und OpenRouter hat kostenlose und bezahlte Modelle, die Ihr eigenes Konto belasten."
          },
          {
            "q": "Funktioniert Reply Better AI offline?",
            "a": "Mit Ollama oder LM Studio und einem geladenen Modell laut Einrichtungsanleitung ja. Die Geräte-Engine braucht laut Website nur für den ersten Modell-Download Internet."
          },
          {
            "q": "Funktioniert Reply Better AI in Firefox?",
            "a": "Ja, mit Groq, OpenRouter oder einem lokalen Server. Die Geräte-Engine Gemini Nano ist laut Website eine Funktion von Chrome am Desktop."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Reply Better AI eignet sich für Nutzer von Chrome oder Firefox am Desktop, die kurze Nachrichten mit einem kostenlosen Geräte- oder lokalen Modell überarbeiten wollen und die Speicher- und Serveranforderungen erfüllen.",
          "Ausgabequalität und die Datenschutzaussagen des Entwicklers wurden hier nicht getestet. Die Cloud-Engines senden den ausgewählten Text an einen Dritten."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Website von Reply Better AI](https://replybetterai.com) — Produktbeschreibung und Installationslinks.",
          "[Seite zum Gerätemodus](https://replybetterai.com/on-device-ai) — Anforderungen und Sprachen von Gemini Nano.",
          "[Seite zu Ollama und LM Studio](https://replybetterai.com/ollama) — Einrichtung des lokalen Servers.",
          "[GitHub-Repository](https://github.com/dantnan/reply-better-ai) — README, Lizenz und Releases.",
          "[Anleitung für lokale Server](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md) — CORS und Engine-Hinweise.",
          "[Datenschutzerklärung](https://replybetterai.com/privacy) — Datenfluss, Stand 7. November 2026.",
          "[Release v1.8.1](https://github.com/dantnan/reply-better-ai/releases/tag/v1.8.1) — Standardmodell und Datum.",
          "[Firefox-Eintrag](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/) — Version und Aktualisierungsdatum."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[ThunderAI im Überblick](/de/power-local-llm/thunderai-review) — KI-Antworten in Thunderbird.",
          "[Lexicon im Überblick](/de/power-local-llm/lexicon-review) — Open-Source-Schreib-App für den Desktop.",
          "[Ollama im Überblick](/de/power-local-llm/ollama-review) — die Laufzeit hinter der lokalen Engine.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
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
    "theme": "Overview & Reference",
    "title": "Reply Better AI: el modo en el dispositivo cita 22 GB de disco libre",
    "seoTitle": "Reply Better AI: modo local cita 22 GB de disco libre",
    "intro": "[Reply Better AI](https://replybetterai.com) es, según su desarrollador Antnan, una extensión de navegador gratuita con licencia MIT para Chrome y Firefox que reescribe tus borradores y redacta respuestas en campos de texto. Puede usar el modelo Gemini Nano integrado en Chrome, tu propio servidor de Ollama o LM Studio, o tu propia clave de Groq u OpenRouter. La página del desarrollador cita para el modo en el dispositivo al menos 22 GB de disco libre, basándose en la documentación de Chrome. Esta reseña se basa en el sitio web, el repositorio, la política de privacidad y la ficha de Firefox; PromptQuorum no ha instalado ni probado Reply Better AI.",
    "metaDescription": "Reply Better AI es una extensión gratuita con licencia MIT. Su web cita 22 GB de disco libre para el modo local; Ollama y LM Studio son opcionales.",
    "twitterDescription": "Reseña de Reply Better AI: extensión gratuita para escribir con IA local. Su web cita 22 GB de disco libre para el modo en el dispositivo. Fuentes leídas, sin probar.",
    "audience": "Usuarios de Chrome y Firefox que quieren saber qué exigen los motores gratuitos en el dispositivo y locales de Reply Better AI antes de instalar la extensión.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reply better ai review",
    "targetKeywords": [
      "reseña reply better ai",
      "reply better ai ollama",
      "extensión de escritura gemini nano",
      "extensión de respuestas con ia local",
      "extensión chrome reescribir en el dispositivo"
    ],
    "current_models_mentioned": [
      "Gemini Nano",
      "Claude Haiku 5.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Reply Better AI es una extensión de navegador gratuita que reescribe borradores y redacta respuestas con el motor que elijas: en el dispositivo, servidor local o nube.** **Según su política de privacidad, solo los motores en el dispositivo y local mantienen el texto en tu equipo; Groq y OpenRouter reciben el texto seleccionado.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Reply Better AI mantiene mi texto en mi equipo?",
        "answer": "Con el motor en el dispositivo o tu propio servidor de Ollama o LM Studio, sí, según su política de privacidad. Con Groq u OpenRouter, el texto seleccionado va a ese proveedor con tu propia clave.",
        "bullets": [
          "Licencia MIT; disponible en Chrome Web Store y Firefox Add-ons.",
          "Última versión leída: v1.8.1, publicada el 8 de noviembre de 2026.",
          "Groq ofrece claves gratuitas; OpenRouter tiene modelos gratuitos y de pago que se facturan a tu propia cuenta."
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
        "label": "Antes de instalar Reply Better AI",
        "anchor": "before-you-install"
      },
      {
        "label": "Cómo obtener Reply Better AI",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Reply Better AI",
        "anchor": "what-is"
      },
      {
        "label": "Motores y uso local",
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
            "text": "Reply Better AI es una extensión de navegador que pule tus borradores y redacta respuestas a los mensajes que seleccionas."
          },
          {
            "type": "plain-terms",
            "text": "Según su README, escribes un borrador o seleccionas una conversación, pulsas el botón pequeño del campo de texto y eliges un tono; el resultado aparece en directo y se inserta con un toque."
          }
        ],
        "items": [
          "Gratis y con licencia MIT; los motores en la nube usan tu propia clave.",
          "El motor en el dispositivo solo funciona en Chrome de escritorio y admite cinco idiomas.",
          "El motor de Ollama y LM Studio es opcional y requiere un ajuste en el servidor.",
          "Desarrollado por Antnan; la política de privacidad dice que no hay servidores del desarrollador ni telemetría."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Reply Better AI",
        "content": "**Revisa los requisitos del modo en el dispositivo y la configuración del servidor local antes de contar con una instalación totalmente privada.**",
        "items": [
          "Modo en el dispositivo: la [página del desarrollador](https://replybetterai.com/on-device-ai) cita, según la documentación de Chrome y comprobado el 1 de noviembre de 2026, al menos 22 GB de disco libre, una GPU con más de 4 GB de VRAM o 16 GB de RAM con 4 núcleos, y Chrome de escritorio; la primera descarga del modelo requiere una conexión sin límites de datos.",
          "Idiomas y navegadores: la misma página dice que Gemini Nano admite inglés, alemán, español, francés y japonés, y que no funciona en Firefox ni en el móvil.",
          "Motor local: según la [guía de configuración](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md), es opcional y no entra en Auto, LM Studio rechaza las peticiones del navegador hasta activar CORS, y Ollama en Firefox necesita el ajuste OLLAMA_ORIGINS.",
          "Claves: según la [política de privacidad](https://replybetterai.com/privacy), las claves de API quedan sin cifrar en el almacenamiento de extensiones del perfil del navegador; revócalas si el dispositivo se ve comprometido.",
          "Modo respuesta: la política dice que envía al motor activo el texto de la conversación seleccionada o, con «Use page text», hasta unos 6000 caracteres alrededor del cuadro de mensaje."
        ],
        "note": "Leído el 25 de diciembre de 2026. Los requisitos proceden de Chrome y pueden cambiar."
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtener Reply Better AI",
        "content": [
          "**Instala la extensión desde Chrome Web Store o Firefox Add-ons.** Según el sitio web, Edge, Brave y Arc usan la ficha de Chrome."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://replybetterai.com)"
          },
          {
            "Elemento": "Chrome Web Store",
            "Enlace": "[Chrome Web Store](https://chromewebstore.google.com/detail/reply-better-ai/dpdibbijcljdjnafjnmaljphpkfojlkb)"
          },
          {
            "Elemento": "Firefox Add-ons",
            "Enlace": "[Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/)"
          },
          {
            "Elemento": "Guía del servidor local",
            "Enlace": "[Guía del servidor local](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://replybetterai.com/privacy)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/dantnan/reply-better-ai)"
          },
          {
            "Elemento": "Notas de versión",
            "Enlace": "[Notas de versión](https://github.com/dantnan/reply-better-ai/releases)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://github.com/dantnan/reply-better-ai/blob/main/LICENSE)"
          }
        ],
        "note": "Al leerla, la ficha de Firefox mostraba la versión 1.8.0, actualizada el 8 de noviembre de 2026. El sitio no ofrece instalador para Windows, macOS ni Linux; la extensión se instala dentro del navegador."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Reply Better AI"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Reply Better AI": "v1.8.1"
          },
          {
            "Atributo": "Última actualización",
            "Reply Better AI": "8 de noviembre de 2026 (versión v1.8.1)"
          },
          {
            "Atributo": "Licencia",
            "Reply Better AI": "MIT"
          },
          {
            "Atributo": "Navegadores",
            "Reply Better AI": "Chrome, Edge, Brave, Arc y Firefox"
          },
          {
            "Atributo": "Precio",
            "Reply Better AI": "Gratis; los proveedores en la nube facturan su uso"
          },
          {
            "Atributo": "Motores",
            "Reply Better AI": "En el dispositivo, servidor local, Groq, OpenRouter"
          },
          {
            "Atributo": "Desarrollador",
            "Reply Better AI": "Antnan"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Reply Better AI",
        "content": [
          "**Reply Better AI añade a los campos de texto un botón pequeño que mejora tu borrador o redacta una respuesta a los mensajes seleccionados.** El README menciona un modo Respuesta con tonos predefinidos y resumen, un modo Mejora con vista de cambios palabra por palabra, regenerar, deshacer y fragmentos de texto.",
          "El README dice que el motor de Ollama y LM Studio lo aportó otro desarrollador y que Antnan mantiene la extensión. Añade que la clave nunca llega al botón integrado, porque la generación pasa por el proceso en segundo plano."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Motores y uso local",
        "content": [
          "**Reply Better AI es híbrido: tú eliges dónde se procesa tu texto.**"
        ],
        "columns": [
          "Motor",
          "Según el proyecto"
        ],
        "rows": [
          {
            "Motor": "En el dispositivo",
            "Según el proyecto": "Gemini Nano en Chrome de escritorio, sin clave"
          },
          {
            "Motor": "Servidor local",
            "Según el proyecto": "Ollama, LM Studio o servidor compatible con OpenAI"
          },
          {
            "Motor": "Groq",
            "Según el proyecto": "Clave gratuita de la consola de Groq; el texto va a Groq"
          },
          {
            "Motor": "OpenRouter",
            "Según el proyecto": "Más de 500 modelos, gratuitos y de pago, por token"
          },
          {
            "Motor": "Auto",
            "Según el proyecto": "En el dispositivo si es posible, luego Groq y OpenRouter"
          },
          {
            "Motor": "OpenRouter por defecto",
            "Según el proyecto": "Claude Haiku 5.5 desde v1.8.1, según las notas"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Con el motor en el dispositivo o tu propio servidor local, la política de privacidad dice que tu texto se queda en tu equipo.** No hemos inspeccionado el tráfico de red."
        ],
        "items": [
          "Según la política, el desarrollador no recoge nada: ni servidores, ni analítica, ni telemetría, ni informes de errores. Añade que las tiendas de aplicaciones cuentan como recogida de datos a un proveedor externo elegido.",
          "Con Groq u OpenRouter, el texto seleccionado y tu clave van a ese proveedor; OpenRouter reenvía el texto al proveedor de modelo que elijas.",
          "La extensión ejecuta un script de contenido en las páginas web para mostrar su botón; según la política, solo lee el texto de la página cuando tú actúas."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reply Better AI frente a alternativas",
        "content": [
          "Estas herramientas de escritura también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Reply Better AI",
            "Elígela si": "Quieres reescribir y responder en cualquier campo de texto web",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[ThunderAI](/es/power-local-llm/thunderai-review)",
            "Elígela si": "Respondes el correo dentro de Thunderbird",
            "Precio": "Gratis; GPL-3.0"
          },
          {
            "Herramienta": "[Lexicon](/es/power-local-llm/lexicon-review)",
            "Elígela si": "Prefieres una aplicación de escritura de escritorio",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[Pretype](/es/power-local-llm/pretype-review)",
            "Elígela si": "Quieres autocompletado en el cursor en un Mac",
            "Precio": "Gratis; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Reply Better AI es gratis?",
            "a": "La extensión es gratuita y de licencia MIT. Según el sitio web, Groq ofrece claves gratuitas y OpenRouter tiene modelos gratuitos y de pago que se facturan a tu propia cuenta."
          },
          {
            "q": "¿Reply Better AI funciona sin conexión?",
            "a": "Con Ollama o LM Studio y un modelo descargado, sí según la guía de configuración. El motor en el dispositivo solo necesita internet para la primera descarga del modelo, según el sitio web."
          },
          {
            "q": "¿Reply Better AI funciona en Firefox?",
            "a": "Sí, con Groq, OpenRouter o un servidor local. El motor en el dispositivo Gemini Nano es una función de Chrome de escritorio, según el sitio web."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Reply Better AI encaja con usuarios de Chrome o Firefox de escritorio que quieren pulir mensajes cortos con un modelo gratuito en el dispositivo o local y pueden cumplir los requisitos de disco y servidor.",
          "La calidad de los resultados y las afirmaciones de privacidad del desarrollador no se probaron aquí. Los motores en la nube envían el texto seleccionado a un tercero."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Reply Better AI](https://replybetterai.com) — descripción del producto y enlaces de instalación.",
          "[Página del modo en el dispositivo](https://replybetterai.com/on-device-ai) — requisitos e idiomas de Gemini Nano.",
          "[Página de Ollama y LM Studio](https://replybetterai.com/ollama) — configuración del servidor local.",
          "[Repositorio de GitHub](https://github.com/dantnan/reply-better-ai) — README, licencia y versiones.",
          "[Guía del servidor local](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md) — CORS y notas de los motores.",
          "[Política de privacidad](https://replybetterai.com/privacy) — flujo de datos, fechada el 7 de noviembre de 2026.",
          "[Versión v1.8.1](https://github.com/dantnan/reply-better-ai/releases/tag/v1.8.1) — modelo por defecto y fecha.",
          "[Ficha de Firefox](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/) — versión y fecha de actualización."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de ThunderAI](/es/power-local-llm/thunderai-review) — respuestas con IA dentro de Thunderbird.",
          "[Reseña de Lexicon](/es/power-local-llm/lexicon-review) — aplicación de escritura de código abierto para escritorio.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — el motor detrás del modo local.",
          "[Directorio de aplicaciones de IA local](/es/directory) — más herramientas de IA local."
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
    "theme": "Overview & Reference",
    "title": "Reply Better AI : le mode sur appareil cite 22 Go de disque libre",
    "seoTitle": "Reply Better AI : mode local, 22 Go de disque libre",
    "intro": "[Reply Better AI](https://replybetterai.com) est, selon son développeur Antnan, une extension de navigateur gratuite sous licence MIT pour Chrome et Firefox qui réécrit vos brouillons et rédige des réponses dans les champs de texte. Elle peut utiliser le modèle Gemini Nano intégré à Chrome, votre propre serveur Ollama ou LM Studio, ou votre propre clé Groq ou OpenRouter. La page du développeur cite, pour le mode sur appareil, au moins 22 Go de disque libre, en s'appuyant sur la documentation de Chrome. Cet avis repose sur le site, le dépôt, la politique de confidentialité et la fiche Firefox ; PromptQuorum n'a ni installé ni testé Reply Better AI.",
    "metaDescription": "Reply Better AI est une extension gratuite sous licence MIT. Son site cite 22 Go de disque libre en mode local ; Ollama et LM Studio sont en option.",
    "twitterDescription": "Avis Reply Better AI : extension gratuite pour écrire avec l'IA locale. Son site cite 22 Go de disque libre pour le mode sur appareil. Sources lues, non testé.",
    "audience": "Utilisateurs de Chrome et Firefox qui veulent savoir ce que les moteurs gratuits sur appareil et locaux de Reply Better AI exigent avant d'installer l'extension.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reply better ai review",
    "targetKeywords": [
      "avis reply better ai",
      "reply better ai ollama",
      "extension écriture gemini nano",
      "extension réponse ia locale",
      "extension chrome réécriture sur appareil"
    ],
    "current_models_mentioned": [
      "Gemini Nano",
      "Claude Haiku 5.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Reply Better AI est une extension de navigateur gratuite qui réécrit des brouillons et rédige des réponses avec le moteur de votre choix : sur appareil, serveur local ou cloud.** **Selon sa politique de confidentialité, seuls les moteurs sur appareil et local gardent le texte sur votre ordinateur ; Groq et OpenRouter reçoivent le texte sélectionné.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Reply Better AI garde-t-il mon texte sur mon ordinateur ?",
        "answer": "Avec le moteur sur appareil ou votre propre serveur Ollama ou LM Studio, oui, selon sa politique de confidentialité. Avec Groq ou OpenRouter, le texte sélectionné part chez ce fournisseur avec votre propre clé.",
        "bullets": [
          "Licence MIT ; présent sur le Chrome Web Store et Firefox Add-ons.",
          "Dernière version lue : v1.8.1, publiée le 8 novembre 2026.",
          "Groq propose des clés gratuites ; OpenRouter a des modèles gratuits et payants facturés sur votre propre compte."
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
        "label": "Avant d’installer Reply Better AI",
        "anchor": "before-you-install"
      },
      {
        "label": "Obtenir Reply Better AI",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Reply Better AI",
        "anchor": "what-is"
      },
      {
        "label": "Moteurs et usage local",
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
            "text": "Reply Better AI est une extension de navigateur qui peaufine vos brouillons et rédige des réponses aux messages que vous sélectionnez."
          },
          {
            "type": "plain-terms",
            "text": "Selon son README, vous tapez un brouillon ou sélectionnez une conversation, cliquez sur le petit bouton du champ de texte et choisissez un ton ; le résultat s'affiche en continu et s'insère d'un geste."
          }
        ],
        "items": [
          "Gratuit et sous licence MIT ; les moteurs cloud utilisent votre propre clé.",
          "Le moteur sur appareil ne fonctionne que dans Chrome sur ordinateur et gère cinq langues.",
          "Le moteur Ollama et LM Studio est en option et demande un réglage côté serveur.",
          "Développé par Antnan ; la politique de confidentialité indique ni serveur du développeur ni télémétrie."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Reply Better AI",
        "content": "**Vérifiez les exigences du mode sur appareil et la configuration du serveur local avant de compter sur une installation entièrement privée.**",
        "items": [
          "Mode sur appareil : la [page du développeur](https://replybetterai.com/on-device-ai) cite, d'après la documentation de Chrome et vérifié le 1er novembre 2026, au moins 22 Go de disque libre, un GPU de plus de 4 Go de VRAM ou 16 Go de RAM avec 4 cœurs, et Chrome sur ordinateur ; le premier téléchargement du modèle exige une connexion non limitée.",
          "Langues et navigateurs : la même page indique que Gemini Nano gère l’anglais, l’allemand, l’espagnol, le français et le japonais, et ne fonctionne ni dans Firefox ni sur téléphone.",
          "Moteur local : selon le [guide de configuration](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md), il est en option et hors de Auto, LM Studio refuse les requêtes du navigateur tant que CORS n'est pas activé, et Ollama sous Firefox exige le réglage OLLAMA_ORIGINS.",
          "Clés : selon la [politique de confidentialité](https://replybetterai.com/privacy), les clés d'API restent non chiffrées dans le stockage d'extension du profil du navigateur ; révoquez-les si l'appareil est compromis.",
          "Mode réponse : la politique dit qu’il envoie au moteur actif le texte de la conversation sélectionnée, ou avec « Use page text » jusqu’à environ 6 000 caractères autour de la zone de message."
        ],
        "note": "Lu le 25 décembre 2026. Les exigences viennent de Chrome et peuvent changer."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Reply Better AI",
        "content": [
          "**Installez l'extension depuis le Chrome Web Store ou Firefox Add-ons.** Selon le site, Edge, Brave et Arc utilisent la fiche Chrome."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://replybetterai.com)"
          },
          {
            "Élément": "Chrome Web Store",
            "Lien": "[Chrome Web Store](https://chromewebstore.google.com/detail/reply-better-ai/dpdibbijcljdjnafjnmaljphpkfojlkb)"
          },
          {
            "Élément": "Firefox Add-ons",
            "Lien": "[Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/)"
          },
          {
            "Élément": "Guide du serveur local",
            "Lien": "[Guide du serveur local](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://replybetterai.com/privacy)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/dantnan/reply-better-ai)"
          },
          {
            "Élément": "Notes de version",
            "Lien": "[Notes de version](https://github.com/dantnan/reply-better-ai/releases)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://github.com/dantnan/reply-better-ai/blob/main/LICENSE)"
          }
        ],
        "note": "À la lecture, la fiche Firefox affichait la version 1.8.0, mise à jour le 8 novembre 2026. Le site ne propose aucun installateur pour Windows, macOS ou Linux ; l'extension s'installe dans le navigateur."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Reply Better AI"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Reply Better AI": "v1.8.1"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Reply Better AI": "8 novembre 2026 (version v1.8.1)"
          },
          {
            "Attribut": "Licence",
            "Reply Better AI": "MIT"
          },
          {
            "Attribut": "Navigateurs",
            "Reply Better AI": "Chrome, Edge, Brave, Arc et Firefox"
          },
          {
            "Attribut": "Prix",
            "Reply Better AI": "Gratuit ; les fournisseurs cloud facturent leur usage"
          },
          {
            "Attribut": "Moteurs",
            "Reply Better AI": "Sur appareil, serveur local, Groq, OpenRouter"
          },
          {
            "Attribut": "Développeur",
            "Reply Better AI": "Antnan"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Reply Better AI",
        "content": [
          "**Reply Better AI ajoute aux champs de texte un petit bouton qui améliore votre brouillon ou rédige une réponse aux messages sélectionnés.** Le README cite un mode Réponse avec tons prédéfinis et résumé, un mode Amélioration avec affichage des changements mot à mot, régénération, annulation et extraits de texte.",
          "Le README indique que le moteur Ollama et LM Studio a été apporté par un autre développeur et que l'extension est maintenue par Antnan. Il ajoute que la clé n'atteint jamais le bouton intégré, car la génération passe par le processus d'arrière-plan."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Moteurs et usage local",
        "content": [
          "**Reply Better AI est hybride : vous choisissez où votre texte est traité.**"
        ],
        "columns": [
          "Moteur",
          "Selon le projet"
        ],
        "rows": [
          {
            "Moteur": "Sur appareil",
            "Selon le projet": "Gemini Nano dans Chrome sur ordinateur, sans clé"
          },
          {
            "Moteur": "Serveur local",
            "Selon le projet": "Ollama, LM Studio ou serveur compatible OpenAI"
          },
          {
            "Moteur": "Groq",
            "Selon le projet": "Clé gratuite de la console Groq ; le texte va chez Groq"
          },
          {
            "Moteur": "OpenRouter",
            "Selon le projet": "Plus de 500 modèles, gratuits et payants, au jeton"
          },
          {
            "Moteur": "Auto",
            "Selon le projet": "Sur appareil si possible, puis Groq, puis OpenRouter"
          },
          {
            "Moteur": "OpenRouter par défaut",
            "Selon le projet": "Claude Haiku 5.5 depuis v1.8.1, selon les notes"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Avec le moteur sur appareil ou votre propre serveur local, la politique de confidentialité indique que votre texte reste sur votre ordinateur.** Nous n'avons pas inspecté le trafic réseau."
        ],
        "items": [
          "Selon la politique, le développeur ne collecte rien : ni serveur, ni analyse, ni télémétrie, ni rapport d'erreurs. Elle ajoute que les boutiques d'applications comptent un fournisseur tiers choisi comme une collecte de données.",
          "Avec Groq ou OpenRouter, le texte sélectionné et votre clé vont chez ce fournisseur ; OpenRouter transmet le texte au fournisseur de modèle choisi.",
          "L'extension exécute un script de contenu sur les pages web pour afficher son bouton ; selon la politique, elle ne lit le texte de la page que lorsque vous la sollicitez."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reply Better AI face aux alternatives",
        "content": [
          "Ces outils d'écriture figurent aussi dans l'annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Reply Better AI",
            "À choisir si": "Vous voulez réécrire et répondre dans tout champ de texte web",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[ThunderAI](/fr/power-local-llm/thunderai-review)",
            "À choisir si": "Vous répondez à vos e-mails dans Thunderbird",
            "Prix": "Gratuit ; GPL-3.0"
          },
          {
            "Outil": "[Lexicon](/fr/power-local-llm/lexicon-review)",
            "À choisir si": "Vous préférez une application d’écriture de bureau",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[Pretype](/fr/power-local-llm/pretype-review)",
            "À choisir si": "Vous voulez de la saisie prédictive au curseur sur Mac",
            "Prix": "Gratuit ; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Reply Better AI est-il gratuit ?",
            "a": "L'extension est gratuite et sous licence MIT. Selon le site, Groq offre des clés gratuites et OpenRouter propose des modèles gratuits et payants facturés sur votre propre compte."
          },
          {
            "q": "Reply Better AI fonctionne-t-il hors ligne ?",
            "a": "Avec Ollama ou LM Studio et un modèle téléchargé, oui selon le guide de configuration. Le moteur sur appareil n'a besoin d'internet que pour le premier téléchargement du modèle, selon le site."
          },
          {
            "q": "Reply Better AI fonctionne-t-il dans Firefox ?",
            "a": "Oui, avec Groq, OpenRouter ou un serveur local. Le moteur sur appareil Gemini Nano est une fonction de Chrome sur ordinateur, selon le site."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Reply Better AI convient aux utilisateurs de Chrome ou Firefox sur ordinateur qui veulent peaufiner des messages courts avec un modèle gratuit sur appareil ou local et peuvent satisfaire les exigences de disque et de serveur.",
          "La qualité des résultats et les déclarations de confidentialité du développeur n'ont pas été testées ici. Les moteurs cloud envoient le texte sélectionné à un tiers."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Reply Better AI](https://replybetterai.com) — description du produit et liens d’installation.",
          "[Page du mode sur appareil](https://replybetterai.com/on-device-ai) — exigences et langues de Gemini Nano.",
          "[Page Ollama et LM Studio](https://replybetterai.com/ollama) — configuration du serveur local.",
          "[Dépôt GitHub](https://github.com/dantnan/reply-better-ai) — README, licence et versions.",
          "[Guide du serveur local](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md) — CORS et notes sur les moteurs.",
          "[Politique de confidentialité](https://replybetterai.com/privacy) — flux de données, datée du 7 novembre 2026.",
          "[Version v1.8.1](https://github.com/dantnan/reply-better-ai/releases/tag/v1.8.1) — modèle par défaut et date.",
          "[Fiche Firefox](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/) — version et date de mise à jour."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis ThunderAI](/fr/power-local-llm/thunderai-review) — réponses par IA dans Thunderbird.",
          "[Avis Lexicon](/fr/power-local-llm/lexicon-review) — application d’écriture open source pour le bureau.",
          "[Avis Ollama](/fr/power-local-llm/ollama-review) — le moteur derrière le mode local.",
          "[Annuaire des applications d'IA locale](/fr/directory) — d'autres outils d'IA locale."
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
    "theme": "Overview & Reference",
    "title": "Reply Better AIレビュー：端末内モードは空き22GBと記載",
    "seoTitle": "Reply Better AI：端末内モードは空き22GBと記載",
    "intro": "[Reply Better AI](https://replybetterai.com)は、開発者のAntnanによると、テキスト欄で下書きを書き直し、返信を作成する、Chrome・Firefox向けの無料のMITライセンス拡張機能です。Chrome内蔵のGemini Nano、自分のOllamaまたはLM Studioサーバー、自分のGroqまたはOpenRouterのキーを使えます。開発者のページは、Chromeのドキュメントを引用して、端末内モードに空きディスク22GB以上と記載しています。このレビューはWebサイト、リポジトリ、プライバシーポリシー、Firefoxの掲載ページに基づいており、PromptQuorumはReply Better AIをインストールもテストもしていません。",
    "metaDescription": "Reply Better AIは無料のMIT拡張機能。サイトは端末内モードに空き22GBと記載し、OllamaとLM Studioは任意で、CORS設定が必要です。",
    "twitterDescription": "Reply Better AIレビュー：ローカルAIで書く無料の拡張機能。サイトは端末内モードに空きディスク22GBと記載。出典を確認、未テスト。",
    "audience": "インストール前に、Reply Better AIの無料の端末内エンジンとローカルエンジンが何を必要とするか知りたいChrome・Firefoxユーザー向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reply better ai review",
    "targetKeywords": [
      "reply better ai レビュー",
      "reply better ai ollama",
      "gemini nano 文章作成 拡張機能",
      "ローカルai 返信 拡張機能",
      "chrome 拡張機能 端末内 書き直し"
    ],
    "current_models_mentioned": [
      "Gemini Nano",
      "Claude Haiku 5.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Reply Better AIは、端末内・ローカルサーバー・クラウドから選んだエンジンで下書きを書き直し、返信を作成する無料のブラウザ拡張機能です。** **プライバシーポリシーによれば、テキストが手元のコンピューターに残るのは端末内とローカルのエンジンだけで、GroqとOpenRouterは選択したテキストを受け取ります。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Reply Better AIはテキストを手元のコンピューターに留めますか？",
        "answer": "プライバシーポリシーによれば、端末内エンジンや自分のOllama・LM Studioサーバーなら留まります。GroqやOpenRouterでは、選択したテキストが自分のキーでそのプロバイダーに送られます。",
        "bullets": [
          "MITライセンス。ChromeウェブストアとFirefox Add-onsに掲載。",
          "確認した最新リリース：v1.8.1（2026年11月8日公開）。",
          "Groqは無料キーを提供し、OpenRouterには自分のアカウントに課金される無料・有料モデルがあります。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Reply Better AIを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Reply Better AIの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Reply Better AIでできること",
        "anchor": "what-is"
      },
      {
        "label": "エンジンとローカル利用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "プライバシーと制約",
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
            "text": "Reply Better AIは、下書きを整え、選択したメッセージへの返信を作成するブラウザ拡張機能です。"
          },
          {
            "type": "plain-terms",
            "text": "READMEによれば、下書きを入力するか会話を選択し、テキスト欄の小さなボタンを押してトーンを選ぶと、結果が順次表示され、ワンタップで挿入できます。"
          }
        ],
        "items": [
          "無料でMITライセンス。クラウドのエンジンは自分のキーを使います。",
          "端末内エンジンはデスクトップのChromeのみで、5言語に対応します。",
          "OllamaとLM Studioのエンジンは任意で、サーバー側の設定が必要です。",
          "開発者はAntnan。プライバシーポリシーは、開発者のサーバーもテレメトリーもないと述べています。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Reply Better AIを入れる前に",
        "content": "**完全に非公開の構成を当てにする前に、端末内モードの要件とローカルサーバーの設定を確認してください。**",
        "items": [
          "端末内モード：[開発者のページ](https://replybetterai.com/on-device-ai)は、Chromeのドキュメントを元に2026年11月1日に確認したとして、空きディスク22GB以上、VRAM 4GB超のGPU、またはRAM 16GBとCPU 4コア、そしてデスクトップのChromeを挙げています。最初のモデルのダウンロードには従量制でない接続が必要です。",
          "言語とブラウザ：同ページは、Gemini Nanoは英語・ドイツ語・スペイン語・フランス語・日本語に対応し、Firefoxやスマートフォンでは動かないと述べています。",
          "ローカルエンジン：[セットアップガイド](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md)によれば、任意設定でAutoには含まれず、LM StudioはCORSを有効にするまでブラウザのリクエストを拒否し、FirefoxのOllamaにはOLLAMA_ORIGINSの設定が必要です。",
          "キー：[プライバシーポリシー](https://replybetterai.com/privacy)によれば、APIキーはブラウザプロファイルの拡張機能ストレージに暗号化されずに保存されるため、端末が侵害されたらキーを無効にしてください。",
          "返信モード：ポリシーによれば、選択した会話テキスト、または「Use page text」では入力欄の周辺最大約6,000文字を、有効なエンジンに送ります。"
        ],
        "note": "2026年12月25日に確認。要件はChrome由来で、変わることがあります。"
      },
      "getIt": {
        "id": "get-it",
        "title": "Reply Better AIの入手方法",
        "content": [
          "**ChromeウェブストアまたはFirefox Add-onsからインストールします。** サイトによれば、Edge・Brave・ArcはChromeの掲載ページを使います。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://replybetterai.com)"
          },
          {
            "項目": "Chromeウェブストア",
            "リンク": "[Chromeウェブストア](https://chromewebstore.google.com/detail/reply-better-ai/dpdibbijcljdjnafjnmaljphpkfojlkb)"
          },
          {
            "項目": "Firefox Add-ons",
            "リンク": "[Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/)"
          },
          {
            "項目": "ローカルサーバーのガイド",
            "リンク": "[ローカルサーバーのガイド](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://replybetterai.com/privacy)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/dantnan/reply-better-ai)"
          },
          {
            "項目": "リリースノート",
            "リンク": "[リリースノート](https://github.com/dantnan/reply-better-ai/releases)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/dantnan/reply-better-ai/blob/main/LICENSE)"
          }
        ],
        "note": "確認時点で、Firefoxの掲載ページはバージョン1.8.0、最終更新は2026年11月8日でした。サイトにはWindows・macOS・Linux用のインストーラーはなく、拡張機能はブラウザ内にインストールします。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Reply Better AI"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Reply Better AI": "v1.8.1"
          },
          {
            "項目": "最終更新",
            "Reply Better AI": "2026年11月8日（リリースv1.8.1）"
          },
          {
            "項目": "ライセンス",
            "Reply Better AI": "MIT"
          },
          {
            "項目": "対応ブラウザ",
            "Reply Better AI": "Chrome、Edge、Brave、Arc、Firefox"
          },
          {
            "項目": "価格",
            "Reply Better AI": "無料。クラウドの利用料は各プロバイダーが請求"
          },
          {
            "項目": "エンジン",
            "Reply Better AI": "端末内、ローカルサーバー、Groq、OpenRouter"
          },
          {
            "項目": "開発者",
            "Reply Better AI": "Antnan"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Reply Better AIでできること",
        "content": [
          "**Reply Better AIはテキスト欄に小さなボタンを加え、下書きを改善したり、選択したメッセージへの返信を作成したりします。** READMEは、トーンのプリセットと要約を備えた返信モード、単語単位の変更表示を備えた改善モード、再生成、元に戻す、テキストスニペットを挙げています。",
          "READMEによれば、OllamaとLM Studio用のエンジンは別の開発者が提供し、拡張機能自体はAntnanが保守しています。生成はバックグラウンドのワーカーを通るため、キーがインラインのボタンに渡ることはないとも述べています。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "エンジンとローカル利用",
        "content": [
          "**Reply Better AIはハイブリッドです。テキストをどこで処理するかを選べます。**"
        ],
        "columns": [
          "エンジン",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "エンジン": "端末内",
            "プロジェクトの説明": "デスクトップのChromeのGemini Nano、キー不要"
          },
          {
            "エンジン": "ローカルサーバー",
            "プロジェクトの説明": "Ollama、LM Studio、OpenAI互換サーバー"
          },
          {
            "エンジン": "Groq",
            "プロジェクトの説明": "Groqコンソールの無料キー、テキストはGroqへ"
          },
          {
            "エンジン": "OpenRouter",
            "プロジェクトの説明": "500以上のモデル、無料・有料、トークン課金"
          },
          {
            "エンジン": "Auto",
            "プロジェクトの説明": "対応していれば端末内、次にGroq、次にOpenRouter"
          },
          {
            "エンジン": "OpenRouterの既定",
            "プロジェクトの説明": "v1.8.1からClaude Haiku 5.5（リリースノート）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**端末内エンジンや自分のローカルサーバーでは、プライバシーポリシーによればテキストは手元のコンピューターに留まります。** ネットワーク通信は確認していません。"
        ],
        "items": [
          "ポリシーによれば、開発者は何も収集しません。サーバー、分析、テレメトリー、エラー報告はありません。アプリストアは、利用者が選んだ第三者プロバイダーへの送信もデータ収集として数える、とも記しています。",
          "GroqやOpenRouterでは、選択したテキストと自分のキーがそのプロバイダーに送られ、OpenRouterは選んだモデルの提供元へテキストを転送します。",
          "拡張機能はボタンを表示するためにWebページでコンテンツスクリプトを実行します。ポリシーによれば、ページのテキストを読むのは利用者が操作したときだけです。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reply Better AIと代替ツール",
        "content": [
          "次の文章作成ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Reply Better AI",
            "向いている場合": "Webのどのテキスト欄でも書き直しと返信をしたい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[ThunderAI](/ja/power-local-llm/thunderai-review)",
            "向いている場合": "Thunderbird内でメールに返信したい",
            "価格": "無料、GPL-3.0"
          },
          {
            "ツール": "[Lexicon](/ja/power-local-llm/lexicon-review)",
            "向いている場合": "デスクトップの文章作成アプリがよい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[Pretype](/ja/power-local-llm/pretype-review)",
            "向いている場合": "Macでカーソル位置の入力補完がほしい",
            "価格": "無料、MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Reply Better AIは無料ですか？",
            "a": "拡張機能は無料でMITライセンスです。サイトによれば、Groqは無料キーを提供し、OpenRouterには自分のアカウントに課金される無料・有料モデルがあります。"
          },
          {
            "q": "Reply Better AIはオフラインで動きますか？",
            "a": "OllamaまたはLM Studioとダウンロード済みモデルがあれば動くと、セットアップガイドは述べています。サイトによれば、端末内エンジンがインターネットを使うのは最初のモデルのダウンロード時だけです。"
          },
          {
            "q": "Reply Better AIはFirefoxで動きますか？",
            "a": "はい、Groq、OpenRouter、ローカルサーバーなら動きます。サイトによれば、端末内のGemini NanoエンジンはデスクトップのChromeの機能です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "短いメッセージを無料の端末内モデルまたはローカルモデルで整えたく、ディスクとサーバーの要件を満たせる、デスクトップのChromeまたはFirefoxユーザーに向いています。",
          "出力の質と開発者のプライバシーに関する説明は、ここでは検証していません。クラウドのエンジンは選択したテキストを第三者に送ります。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Reply Better AI公式サイト](https://replybetterai.com) — 製品説明とインストールのリンク。",
          "[端末内モードのページ](https://replybetterai.com/on-device-ai) — Gemini Nanoの要件と対応言語。",
          "[OllamaとLM Studioのページ](https://replybetterai.com/ollama) — ローカルサーバーの設定。",
          "[GitHubリポジトリ](https://github.com/dantnan/reply-better-ai) — README、ライセンス、リリース。",
          "[ローカルサーバーのガイド](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md) — CORSとエンジンの注意点。",
          "[プライバシーポリシー](https://replybetterai.com/privacy) — データの流れ（2026年11月7日付）。",
          "[リリースv1.8.1](https://github.com/dantnan/reply-better-ai/releases/tag/v1.8.1) — 既定モデルと日付。",
          "[Firefoxの掲載ページ](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/) — バージョンと更新日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ThunderAIレビュー](/ja/power-local-llm/thunderai-review) — Thunderbird内のAI返信。",
          "[Lexiconレビュー](/ja/power-local-llm/lexicon-review) — オープンソースのデスクトップ文章作成アプリ。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — ローカルエンジンの基盤となる実行環境。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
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
    "theme": "Overview & Reference",
    "title": "Reply Better AI: o modo no dispositivo cita 22 GB de disco livre",
    "seoTitle": "Reply Better AI: modo local cita 22 GB de disco livre",
    "intro": "[Reply Better AI](https://replybetterai.com) é, segundo seu desenvolvedor Antnan, uma extensão de navegador gratuita sob licença MIT para Chrome e Firefox que reescreve seus rascunhos e redige respostas em campos de texto. Ela pode usar o modelo Gemini Nano embutido no Chrome, seu próprio servidor Ollama ou LM Studio, ou sua própria chave do Groq ou OpenRouter. A página do desenvolvedor cita, para o modo no dispositivo, pelo menos 22 GB de disco livre, com base na documentação do Chrome. Esta análise se baseia no site, no repositório, na política de privacidade e na página do Firefox; o PromptQuorum não instalou nem testou o Reply Better AI.",
    "metaDescription": "Reply Better AI é uma extensão gratuita sob licença MIT. O site cita 22 GB de disco livre no modo no dispositivo; Ollama e LM Studio são opcionais.",
    "twitterDescription": "Análise do Reply Better AI: extensão gratuita para escrever com IA local. O site cita 22 GB de disco livre no modo no dispositivo. Fontes lidas, sem teste.",
    "audience": "Usuários de Chrome e Firefox que querem saber o que os mecanismos gratuitos no dispositivo e locais do Reply Better AI exigem antes de instalar a extensão.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reply better ai review",
    "targetKeywords": [
      "análise reply better ai",
      "reply better ai ollama",
      "extensão de escrita gemini nano",
      "extensão de respostas com ia local",
      "extensão chrome reescrever no dispositivo"
    ],
    "current_models_mentioned": [
      "Gemini Nano",
      "Claude Haiku 5.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Reply Better AI é uma extensão de navegador gratuita que reescreve rascunhos e redige respostas com o mecanismo que você escolher: no dispositivo, servidor local ou nuvem.** **Segundo a política de privacidade, só os mecanismos no dispositivo e local mantêm o texto no seu computador; Groq e OpenRouter recebem o texto selecionado.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Reply Better AI mantém meu texto no meu computador?",
        "answer": "Com o mecanismo no dispositivo ou seu próprio servidor Ollama ou LM Studio, sim, segundo a política de privacidade. Com Groq ou OpenRouter, o texto selecionado vai para esse provedor com a sua própria chave.",
        "bullets": [
          "Licença MIT; disponível na Chrome Web Store e no Firefox Add-ons.",
          "Última versão lida: v1.8.1, publicada em 8 de novembro de 2026.",
          "O Groq oferece chaves gratuitas; o OpenRouter tem modelos gratuitos e pagos cobrados na sua própria conta."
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
        "label": "Antes de instalar o Reply Better AI",
        "anchor": "before-you-install"
      },
      {
        "label": "Como obter o Reply Better AI",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Reply Better AI faz",
        "anchor": "what-is"
      },
      {
        "label": "Mecanismos e uso local",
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
            "text": "O Reply Better AI é uma extensão de navegador que melhora seus rascunhos e redige respostas às mensagens que você seleciona."
          },
          {
            "type": "plain-terms",
            "text": "Segundo o README, você digita um rascunho ou seleciona uma conversa, clica no botão pequeno do campo de texto e escolhe um tom; o resultado aparece em tempo real e é inserido com um toque."
          }
        ],
        "items": [
          "Gratuito e sob licença MIT; os mecanismos na nuvem usam a sua própria chave.",
          "O mecanismo no dispositivo roda só no Chrome para desktop e aceita cinco idiomas.",
          "O mecanismo do Ollama e do LM Studio é opcional e exige um ajuste no servidor.",
          "Desenvolvido por Antnan; a política de privacidade diz que não há servidores do desenvolvedor nem telemetria."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Reply Better AI",
        "content": "**Confira os requisitos do modo no dispositivo e a configuração do servidor local antes de contar com uma instalação totalmente privada.**",
        "items": [
          "Modo no dispositivo: a [página do desenvolvedor](https://replybetterai.com/on-device-ai) cita, conforme a documentação do Chrome e verificado em 1º de novembro de 2026, pelo menos 22 GB de disco livre, uma GPU com mais de 4 GB de VRAM ou 16 GB de RAM com 4 núcleos, e Chrome para desktop; o primeiro download do modelo exige conexão sem limite de dados.",
          "Idiomas e navegadores: a mesma página diz que o Gemini Nano aceita inglês, alemão, espanhol, francês e japonês, e não funciona no Firefox nem no celular.",
          "Mecanismo local: segundo o [guia de configuração](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md), ele é opcional e fora do Auto, o LM Studio recusa pedidos do navegador até o CORS ser ativado, e o Ollama no Firefox precisa do ajuste OLLAMA_ORIGINS.",
          "Chaves: segundo a [política de privacidade](https://replybetterai.com/privacy), as chaves de API ficam sem criptografia no armazenamento de extensões do perfil do navegador; revogue-as se o dispositivo for comprometido.",
          "Modo de resposta: a política diz que ele envia ao mecanismo ativo o texto da conversa selecionada ou, com “Use page text”, até cerca de 6.000 caracteres ao redor da caixa de mensagem."
        ],
        "note": "Lido em 25 de dezembro de 2026. Os requisitos vêm do Chrome e podem mudar."
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Reply Better AI",
        "content": [
          "**Instale a extensão pela Chrome Web Store ou pelo Firefox Add-ons.** Segundo o site, Edge, Brave e Arc usam a página do Chrome."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://replybetterai.com)"
          },
          {
            "Item": "Chrome Web Store",
            "Link": "[Chrome Web Store](https://chromewebstore.google.com/detail/reply-better-ai/dpdibbijcljdjnafjnmaljphpkfojlkb)"
          },
          {
            "Item": "Firefox Add-ons",
            "Link": "[Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/)"
          },
          {
            "Item": "Guia do servidor local",
            "Link": "[Guia do servidor local](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://replybetterai.com/privacy)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/dantnan/reply-better-ai)"
          },
          {
            "Item": "Notas de versão",
            "Link": "[Notas de versão](https://github.com/dantnan/reply-better-ai/releases)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://github.com/dantnan/reply-better-ai/blob/main/LICENSE)"
          }
        ],
        "note": "Na leitura, a página do Firefox mostrava a versão 1.8.0, atualizada em 8 de novembro de 2026. O site não oferece instalador para Windows, macOS ou Linux; a extensão é instalada dentro do navegador."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Reply Better AI"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Reply Better AI": "v1.8.1"
          },
          {
            "Atributo": "Última atualização",
            "Reply Better AI": "8 de novembro de 2026 (versão v1.8.1)"
          },
          {
            "Atributo": "Licença",
            "Reply Better AI": "MIT"
          },
          {
            "Atributo": "Navegadores",
            "Reply Better AI": "Chrome, Edge, Brave, Arc e Firefox"
          },
          {
            "Atributo": "Preço",
            "Reply Better AI": "Grátis; provedores na nuvem cobram o próprio uso"
          },
          {
            "Atributo": "Mecanismos",
            "Reply Better AI": "No dispositivo, servidor local, Groq, OpenRouter"
          },
          {
            "Atributo": "Desenvolvedor",
            "Reply Better AI": "Antnan"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Reply Better AI faz",
        "content": [
          "**O Reply Better AI adiciona aos campos de texto um botão pequeno que melhora o seu rascunho ou redige uma resposta às mensagens selecionadas.** O README cita um modo Resposta com tons predefinidos e resumo, um modo Melhorar com visão das mudanças palavra por palavra, regenerar, desfazer e trechos de texto.",
          "O README diz que o mecanismo do Ollama e do LM Studio foi contribuído por outro desenvolvedor e que o Antnan mantém a extensão. Acrescenta que a chave nunca chega ao botão embutido, porque a geração passa pelo processo em segundo plano."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Mecanismos e uso local",
        "content": [
          "**O Reply Better AI é híbrido: você escolhe onde o seu texto é processado.**"
        ],
        "columns": [
          "Mecanismo",
          "Segundo o projeto"
        ],
        "rows": [
          {
            "Mecanismo": "No dispositivo",
            "Segundo o projeto": "Gemini Nano no Chrome para desktop, sem chave"
          },
          {
            "Mecanismo": "Servidor local",
            "Segundo o projeto": "Ollama, LM Studio ou servidor compatível com OpenAI"
          },
          {
            "Mecanismo": "Groq",
            "Segundo o projeto": "Chave gratuita do console do Groq; o texto vai ao Groq"
          },
          {
            "Mecanismo": "OpenRouter",
            "Segundo o projeto": "Mais de 500 modelos, gratuitos e pagos, por token"
          },
          {
            "Mecanismo": "Auto",
            "Segundo o projeto": "No dispositivo se houver suporte, depois Groq e OpenRouter"
          },
          {
            "Mecanismo": "Padrão do OpenRouter",
            "Segundo o projeto": "Claude Haiku 5.5 desde a v1.8.1, segundo as notas"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Com o mecanismo no dispositivo ou o seu próprio servidor local, a política de privacidade diz que o seu texto fica no seu computador.** Não inspecionamos o tráfego de rede."
        ],
        "items": [
          "Segundo a política, o desenvolvedor não coleta nada: sem servidores, análises, telemetria nem relatórios de erro. Ela acrescenta que as lojas de aplicativos contam um provedor terceiro escolhido como coleta de dados.",
          "Com Groq ou OpenRouter, o texto selecionado e a sua chave vão para esse provedor; o OpenRouter repassa o texto ao provedor de modelo escolhido.",
          "A extensão executa um script de conteúdo nas páginas web para mostrar o botão; segundo a política, ela só lê o texto da página quando você a aciona."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reply Better AI e alternativas",
        "content": [
          "Estas ferramentas de escrita também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Reply Better AI",
            "Escolha se": "Você quer reescrever e responder em qualquer campo de texto web",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[ThunderAI](/pt/power-local-llm/thunderai-review)",
            "Escolha se": "Você responde e-mails dentro do Thunderbird",
            "Preço": "Grátis; GPL-3.0"
          },
          {
            "Ferramenta": "[Lexicon](/pt/power-local-llm/lexicon-review)",
            "Escolha se": "Você prefere um aplicativo de escrita para desktop",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[Pretype](/pt/power-local-llm/pretype-review)",
            "Escolha se": "Você quer autocompletar no cursor em um Mac",
            "Preço": "Grátis; MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Reply Better AI é grátis?",
            "a": "A extensão é gratuita e sob licença MIT. Segundo o site, o Groq oferece chaves gratuitas e o OpenRouter tem modelos gratuitos e pagos cobrados na sua própria conta."
          },
          {
            "q": "O Reply Better AI funciona offline?",
            "a": "Com Ollama ou LM Studio e um modelo baixado, sim, segundo o guia de configuração. O mecanismo no dispositivo só precisa de internet para o primeiro download do modelo, segundo o site."
          },
          {
            "q": "O Reply Better AI funciona no Firefox?",
            "a": "Sim, com Groq, OpenRouter ou um servidor local. O mecanismo no dispositivo Gemini Nano é um recurso do Chrome para desktop, segundo o site."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Reply Better AI serve a usuários de Chrome ou Firefox para desktop que querem melhorar mensagens curtas com um modelo gratuito no dispositivo ou local e conseguem atender aos requisitos de disco e servidor.",
          "A qualidade dos resultados e as afirmações de privacidade do desenvolvedor não foram testadas aqui. Os mecanismos na nuvem enviam o texto selecionado a um terceiro."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Reply Better AI](https://replybetterai.com) — descrição do produto e links de instalação.",
          "[Página do modo no dispositivo](https://replybetterai.com/on-device-ai) — requisitos e idiomas do Gemini Nano.",
          "[Página do Ollama e LM Studio](https://replybetterai.com/ollama) — configuração do servidor local.",
          "[Repositório no GitHub](https://github.com/dantnan/reply-better-ai) — README, licença e versões.",
          "[Guia do servidor local](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md) — CORS e notas dos mecanismos.",
          "[Política de privacidade](https://replybetterai.com/privacy) — fluxo de dados, datada de 7 de novembro de 2026.",
          "[Versão v1.8.1](https://github.com/dantnan/reply-better-ai/releases/tag/v1.8.1) — modelo padrão e data.",
          "[Página do Firefox](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/) — versão e data de atualização."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do ThunderAI](/pt/power-local-llm/thunderai-review) — respostas com IA dentro do Thunderbird.",
          "[Análise do Lexicon](/pt/power-local-llm/lexicon-review) — aplicativo de escrita de código aberto para desktop.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — o motor por trás do mecanismo local.",
          "[Diretório de aplicativos de IA local](/pt/directory) — mais ferramentas de IA local."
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
    "theme": "Overview & Reference",
    "title": "مراجعة Reply Better AI: وضع الجهاز يذكر 22 جيجابايت فارغة",
    "seoTitle": "مراجعة Reply Better AI: وضع الجهاز يذكر 22 جيجابايت",
    "intro": "يُعدّ [Reply Better AI](https://replybetterai.com) إضافة مجانية للمتصفح بترخيص MIT لمتصفحَي Chrome وFirefox، تعيد، بحسب مطوّرها Antnan، صياغة مسوداتك وتكتب الردود في حقول النص. يمكنها استخدام نموذج Gemini Nano المدمج في Chrome، أو خادم Ollama أو LM Studio الخاص بك، أو مفتاح Groq أو OpenRouter الخاص بك. وتذكر صفحة المطوّر، نقلاً عن وثائق Chrome، أن وضع الجهاز يحتاج إلى 22 جيجابايت على الأقل من مساحة القرص الفارغة. تستند هذه المراجعة إلى الموقع والمستودع وسياسة الخصوصية وصفحة Firefox؛ ولم تثبّت PromptQuorum الإضافة ولم تختبرها.",
    "metaDescription": "Reply Better AI إضافة مجانية بترخيص MIT. يذكر موقعها 22 جيجابايت فارغة لوضع الجهاز؛ أما Ollama وLM Studio فاختياريان ويحتاجان إعداد CORS.",
    "twitterDescription": "مراجعة Reply Better AI: إضافة مجانية للكتابة بالذكاء الاصطناعي المحلي. يذكر موقعها 22 جيجابايت فارغة لوضع الجهاز. المصادر مقروءة دون اختبار.",
    "audience": "مستخدمو Chrome وFirefox الذين يريدون معرفة متطلبات محركَي الجهاز والمحلي المجانيين في Reply Better AI قبل تثبيت الإضافة.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reply better ai review",
    "targetKeywords": [
      "مراجعة reply better ai",
      "reply better ai ollama",
      "إضافة كتابة gemini nano",
      "إضافة ردود بالذكاء الاصطناعي المحلي",
      "إضافة chrome إعادة صياغة على الجهاز"
    ],
    "current_models_mentioned": [
      "Gemini Nano",
      "Claude Haiku 5.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Reply Better AI إضافة مجانية للمتصفح تعيد صياغة المسودات وتكتب الردود بمحرك تختاره: على الجهاز أو خادم محلي أو سحابة.** **بحسب سياسة الخصوصية، لا يبقى النص على حاسوبك إلا مع محركَي الجهاز والخادم المحلي؛ أما Groq وOpenRouter فيستلمان النص الذي تحدده.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي Reply Better AI نصي على حاسوبي؟",
        "answer": "مع محرك الجهاز أو خادم Ollama أو LM Studio الخاص بك، نعم، بحسب سياسة الخصوصية. أما مع Groq أو OpenRouter فيُرسَل النص المحدد إلى ذلك المزوّد بمفتاحك الخاص.",
        "bullets": [
          "ترخيص MIT؛ متاحة في متجر Chrome الإلكتروني وإضافات Firefox.",
          "آخر إصدار قُرئ: v1.8.1 المنشور في 8 نوفمبر 2026.",
          "يقدّم Groq مفاتيح مجانية، ويوفّر OpenRouter نماذج مجانية ومدفوعة تُحاسَب على حسابك الخاص."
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
        "label": "قبل تثبيت Reply Better AI",
        "anchor": "before-you-install"
      },
      {
        "label": "الحصول على Reply Better AI",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله Reply Better AI",
        "anchor": "what-is"
      },
      {
        "label": "المحركات والاستخدام المحلي",
        "anchor": "models-and-local-use"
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
            "text": "Reply Better AI إضافة للمتصفح تحسّن مسوداتك وتكتب ردوداً على الرسائل التي تحددها."
          },
          {
            "type": "plain-terms",
            "text": "بحسب ملف README، تكتب مسودة أو تحدد محادثة، ثم تنقر الزر الصغير في حقل النص وتختار النبرة؛ تظهر النتيجة تدريجياً وتُدرَج بنقرة واحدة."
          }
        ],
        "items": [
          "مجانية وبترخيص MIT؛ ومحركات السحابة تستخدم مفتاحك الخاص.",
          "محرك الجهاز يعمل في Chrome لسطح المكتب فقط ويدعم خمس لغات.",
          "محرك Ollama وLM Studio اختياري ويحتاج إعداداً في الخادم.",
          "من تطوير Antnan؛ وتقول سياسة الخصوصية إنه لا توجد خوادم للمطوّر ولا قياس عن بُعد."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Reply Better AI",
        "content": "**تحقّق من متطلبات وضع الجهاز وإعداد الخادم المحلي قبل الاعتماد على إعداد خاص بالكامل.**",
        "items": [
          "وضع الجهاز: تذكر [صفحة المطوّر](https://replybetterai.com/on-device-ai)، نقلاً عن وثائق Chrome وبعد التحقق منها في 1 نوفمبر 2026، 22 جيجابايت على الأقل من القرص الفارغ، وبطاقة رسومية بأكثر من 4 جيجابايت من VRAM أو 16 جيجابايت من الذاكرة مع 4 أنوية معالج، وChrome لسطح المكتب؛ ويحتاج أول تنزيل للنموذج إلى اتصال غير محدود البيانات.",
          "اللغات والمتصفحات: تقول الصفحة نفسها إن Gemini Nano يدعم الإنجليزية والألمانية والإسبانية والفرنسية واليابانية، ولا يعمل في Firefox ولا على الهواتف.",
          "المحرك المحلي: بحسب [دليل الإعداد](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md) هو اختياري وليس ضمن Auto، ويرفض LM Studio طلبات المتصفح حتى تفعّل CORS، ويحتاج Ollama في Firefox إلى إعداد OLLAMA_ORIGINS.",
          "المفاتيح: بحسب [سياسة الخصوصية](https://replybetterai.com/privacy) تُحفظ مفاتيح API دون تشفير في مخزن الإضافات داخل ملف تعريف المتصفح، فألغِها إن اختُرق الجهاز.",
          "وضع الرد: تقول السياسة إنه يرسل إلى المحرك النشط نص المحادثة التي حددتها، أو عند استخدام «Use page text» نحو 6000 حرف حول مربع الرسالة."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. المتطلبات من Chrome وقد تتغير."
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Reply Better AI",
        "content": [
          "**ثبّت الإضافة من متجر Chrome الإلكتروني أو من إضافات Firefox.** بحسب الموقع، تستخدم Edge وBrave وArc صفحة Chrome."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[الموقع](https://replybetterai.com)"
          },
          {
            "البند": "متجر Chrome الإلكتروني",
            "الرابط": "[متجر Chrome الإلكتروني](https://chromewebstore.google.com/detail/reply-better-ai/dpdibbijcljdjnafjnmaljphpkfojlkb)"
          },
          {
            "البند": "إضافات Firefox",
            "الرابط": "[إضافات Firefox](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/)"
          },
          {
            "البند": "دليل الخادم المحلي",
            "الرابط": "[دليل الخادم المحلي](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://replybetterai.com/privacy)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/dantnan/reply-better-ai)"
          },
          {
            "البند": "ملاحظات الإصدار",
            "الرابط": "[ملاحظات الإصدار](https://github.com/dantnan/reply-better-ai/releases)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[الترخيص](https://github.com/dantnan/reply-better-ai/blob/main/LICENSE)"
          }
        ],
        "note": "عند القراءة، أظهرت صفحة Firefox الإصدار 1.8.0 وآخر تحديث في 8 نوفمبر 2026. لا يقدّم الموقع مثبّتاً لأنظمة Windows أو macOS أو Linux؛ إذ تُثبَّت الإضافة داخل المتصفح."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "Reply Better AI"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Reply Better AI": "v1.8.1"
          },
          {
            "السمة": "آخر تحديث",
            "Reply Better AI": "8 نوفمبر 2026 (الإصدار v1.8.1)"
          },
          {
            "السمة": "الترخيص",
            "Reply Better AI": "MIT"
          },
          {
            "السمة": "المتصفحات",
            "Reply Better AI": "Chrome وEdge وBrave وArc وFirefox"
          },
          {
            "السمة": "السعر",
            "Reply Better AI": "مجاني؛ ويحاسب مزوّدو السحابة على استخدامهم"
          },
          {
            "السمة": "المحركات",
            "Reply Better AI": "الجهاز، الخادم المحلي، Groq، OpenRouter"
          },
          {
            "السمة": "المطوّر",
            "Reply Better AI": "Antnan"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما الذي يفعله Reply Better AI",
        "content": [
          "**يضيف Reply Better AI زراً صغيراً إلى حقول النص يحسّن مسودتك أو يكتب رداً على الرسائل التي تحددها.** يذكر ملف README وضع رد بنبرات جاهزة وخيار تلخيص، ووضع تحسين بعرض للتغييرات كلمة بكلمة، وإعادة التوليد والتراجع ومقاطع نصية.",
          "يقول ملف README إن محرك Ollama وLM Studio ساهم به مطوّر آخر وإن Antnan يتولى صيانة الإضافة، ويضيف أن المفتاح لا يصل إلى الزر المضمّن لأن التوليد يمر عبر عملية الخلفية."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "المحركات والاستخدام المحلي",
        "content": [
          "**Reply Better AI هجين: أنت تختار أين يُعالَج نصك.**"
        ],
        "columns": [
          "المحرك",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "المحرك": "على الجهاز",
            "ما يقوله المشروع": "Gemini Nano في Chrome لسطح المكتب، دون مفتاح"
          },
          {
            "المحرك": "خادم محلي",
            "ما يقوله المشروع": "Ollama أو LM Studio أو خادم متوافق مع OpenAI"
          },
          {
            "المحرك": "Groq",
            "ما يقوله المشروع": "مفتاح مجاني من وحدة تحكم Groq؛ النص يذهب إلى Groq"
          },
          {
            "المحرك": "OpenRouter",
            "ما يقوله المشروع": "أكثر من 500 نموذج، مجاني ومدفوع، بالتوكن"
          },
          {
            "المحرك": "Auto",
            "ما يقوله المشروع": "الجهاز إن كان مدعوماً، ثم Groq، ثم OpenRouter"
          },
          {
            "المحرك": "افتراضي OpenRouter",
            "ما يقوله المشروع": "Claude Haiku 5.5 منذ v1.8.1 بحسب ملاحظات الإصدار"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**مع محرك الجهاز أو خادمك المحلي، تقول سياسة الخصوصية إن نصك يبقى على حاسوبك.** لم نفحص حركة الشبكة."
        ],
        "items": [
          "تقول السياسة إن المطوّر لا يجمع شيئاً: لا خوادم ولا تحليلات ولا قياس عن بُعد ولا تقارير أخطاء. وتضيف أن متاجر التطبيقات تحتسب مزوّداً خارجياً اخترته جمعاً للبيانات.",
          "مع Groq أو OpenRouter يذهب النص المحدد ومفتاحك إلى ذلك المزوّد؛ ويحوّل OpenRouter النص إلى مزوّد النموذج الذي تختاره.",
          "تشغّل الإضافة سكربت محتوى على صفحات الويب لإظهار زرها؛ وبحسب السياسة لا تقرأ نص الصفحة إلا عندما تتصرف أنت."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reply Better AI والبدائل",
        "content": [
          "أدوات الكتابة التالية موجودة أيضاً في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Reply Better AI",
            "اخترها عندما": "تريد إعادة الصياغة والرد في أي حقل نص على الويب",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[ThunderAI](/ar/power-local-llm/thunderai-review)",
            "اخترها عندما": "ترد على البريد داخل Thunderbird",
            "السعر": "مجاني؛ GPL-3.0"
          },
          {
            "الأداة": "[Lexicon](/ar/power-local-llm/lexicon-review)",
            "اخترها عندما": "تفضّل تطبيق كتابة لسطح المكتب",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[Pretype](/ar/power-local-llm/pretype-review)",
            "اخترها عندما": "تريد إكمالاً تلقائياً عند المؤشر على Mac",
            "السعر": "مجاني؛ MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Reply Better AI مجاني؟",
            "a": "الإضافة مجانية وبترخيص MIT. وبحسب الموقع يقدّم Groq مفاتيح مجانية، ولدى OpenRouter نماذج مجانية ومدفوعة تُحاسَب على حسابك الخاص."
          },
          {
            "q": "هل يعمل Reply Better AI دون اتصال؟",
            "a": "مع Ollama أو LM Studio ونموذج منزَّل نعم، بحسب دليل الإعداد. ويحتاج محرك الجهاز إلى الإنترنت فقط لأول تنزيل للنموذج بحسب الموقع."
          },
          {
            "q": "هل يعمل Reply Better AI في Firefox؟",
            "a": "نعم، مع Groq أو OpenRouter أو خادم محلي. أما محرك الجهاز Gemini Nano فهو ميزة في Chrome لسطح المكتب بحسب الموقع."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Reply Better AI مستخدمي Chrome أو Firefox على سطح المكتب الراغبين في تحسين الرسائل القصيرة بنموذج مجاني على الجهاز أو محلي والقادرين على استيفاء متطلبات القرص والخادم.",
          "لم تُختبر هنا جودة المخرجات ولا أقوال المطوّر عن الخصوصية. وترسل محركات السحابة النص الذي تحدده إلى طرف ثالث."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Reply Better AI](https://replybetterai.com) — وصف المنتج وروابط التثبيت.",
          "[صفحة وضع الجهاز](https://replybetterai.com/on-device-ai) — متطلبات Gemini Nano ولغاته.",
          "[صفحة Ollama وLM Studio](https://replybetterai.com/ollama) — إعداد الخادم المحلي.",
          "[مستودع GitHub](https://github.com/dantnan/reply-better-ai) — README والترخيص والإصدارات.",
          "[دليل الخادم المحلي](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md) — CORS وملاحظات المحركات.",
          "[سياسة الخصوصية](https://replybetterai.com/privacy) — تدفق البيانات، بتاريخ 7 نوفمبر 2026.",
          "[الإصدار v1.8.1](https://github.com/dantnan/reply-better-ai/releases/tag/v1.8.1) — النموذج الافتراضي والتاريخ.",
          "[صفحة Firefox](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/) — الإصدار وتاريخ التحديث."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة ThunderAI](/ar/power-local-llm/thunderai-review) — ردود بالذكاء الاصطناعي داخل Thunderbird.",
          "[مراجعة Lexicon](/ar/power-local-llm/lexicon-review) — تطبيق كتابة مفتوح المصدر لسطح المكتب.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة التشغيل خلف المحرك المحلي.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات أخرى للذكاء الاصطناعي المحلي."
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
    "theme": "Overview & Reference",
    "title": "Reply Better AI 评测：设备端模式要求 22 GB 空闲磁盘",
    "seoTitle": "Reply Better AI：设备端要求 22 GB 空闲磁盘",
    "intro": "[Reply Better AI](https://replybetterai.com) 是一款免费的 MIT 许可浏览器扩展，适用于 Chrome 和 Firefox，据其开发者 Antnan 介绍，可在文本框中改写草稿并撰写回复。它可使用 Chrome 内置的 Gemini Nano 模型、你自己的 Ollama 或 LM Studio 服务器，或你自己的 Groq 或 OpenRouter 密钥。开发者的页面引用 Chrome 文档，称设备端模式至少需要 22 GB 空闲磁盘。本评测依据官网、代码仓库、隐私政策和 Firefox 商店页面；PromptQuorum 未安装或测试过 Reply Better AI。",
    "metaDescription": "Reply Better AI 是免费的 MIT 许可浏览器扩展。其官网称设备端模式需要 22 GB 空闲磁盘；Ollama 与 LM Studio 为可选项，需配置 CORS。",
    "twitterDescription": "Reply Better AI 评测：用本地 AI 写作的免费浏览器扩展。官网称设备端模式需要 22 GB 空闲磁盘。已读来源，未实测。",
    "audience": "想在安装前了解 Reply Better AI 免费的设备端引擎和本地引擎有哪些要求的 Chrome 与 Firefox 用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reply better ai review",
    "targetKeywords": [
      "reply better ai 评测",
      "reply better ai ollama",
      "gemini nano 写作扩展",
      "本地 ai 回复 扩展",
      "chrome 扩展 设备端 改写"
    ],
    "current_models_mentioned": [
      "Gemini Nano",
      "Claude Haiku 5.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Reply Better AI 是一款免费的浏览器扩展，可用你选择的设备端、本地服务器或云端引擎改写草稿并撰写回复。** **据其隐私政策，只有设备端和本地引擎会让文本留在你的电脑上；Groq 和 OpenRouter 会收到你选中的文本。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Reply Better AI 会把我的文本留在我的电脑上吗？",
        "answer": "据其隐私政策，使用设备端引擎或你自己的 Ollama、LM Studio 服务器时会。使用 Groq 或 OpenRouter 时，选中的文本会用你自己的密钥发送给该提供方。",
        "bullets": [
          "MIT 许可；已上架 Chrome 应用商店和 Firefox 附加组件。",
          "已读最新版本：v1.8.1，发布于 2026 年 11 月 8 日。",
          "Groq 提供免费密钥；OpenRouter 有免费和付费模型，费用计入你自己的账户。"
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
        "label": "安装 Reply Better AI 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "获取 Reply Better AI",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Reply Better AI 的功能",
        "anchor": "what-is"
      },
      {
        "label": "引擎与本地使用",
        "anchor": "models-and-local-use"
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
            "text": "Reply Better AI 是一款浏览器扩展，可润色你的草稿，并为你选中的消息撰写回复。"
          },
          {
            "type": "plain-terms",
            "text": "据其 README，你输入草稿或选中一段对话，点击文本框里的小按钮并选择语气，结果会实时输出，一键即可插入。"
          }
        ],
        "items": [
          "免费且为 MIT 许可；云端引擎使用你自己的密钥。",
          "设备端引擎仅在桌面版 Chrome 中运行，支持五种语言。",
          "Ollama 与 LM Studio 引擎为可选项，需要在服务器端做设置。",
          "开发者为 Antnan；隐私政策称没有开发者服务器，也没有遥测。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Reply Better AI 之前",
        "content": "**在指望完全私密的配置之前，请先确认设备端模式的要求和本地服务器的设置。**",
        "items": [
          "设备端模式：[开发者页面](https://replybetterai.com/on-device-ai)引用 Chrome 文档（于 2026 年 11 月 1 日核对），列出至少 22 GB 空闲磁盘、显存超过 4 GB 的 GPU 或 16 GB 内存加 4 个 CPU 核心，以及桌面版 Chrome；首次下载模型需要不限流量的网络。",
          "语言与浏览器：同一页面称 Gemini Nano 支持英语、德语、西班牙语、法语和日语，不能用于 Firefox 或手机。",
          "本地引擎：据[设置指南](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md)，它是可选项，不属于 Auto；LM Studio 在开启 CORS 之前会拒绝浏览器请求；Firefox 上的 Ollama 需要设置 OLLAMA_ORIGINS。",
          "密钥：据[隐私政策](https://replybetterai.com/privacy)，API 密钥以未加密形式保存在浏览器配置文件的扩展存储中，设备一旦被入侵请撤销密钥。",
          "回复模式：政策称它会把你选中的对话文本，或使用“Use page text”时消息框周围最多约 6000 个字符，发送给当前引擎。"
        ],
        "note": "阅读于 2026 年 12 月 25 日。要求来自 Chrome，可能变化。"
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Reply Better AI",
        "content": [
          "**从 Chrome 应用商店或 Firefox 附加组件安装。** 据官网，Edge、Brave 和 Arc 使用 Chrome 的商店页面。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[官网](https://replybetterai.com)"
          },
          {
            "项目": "Chrome 应用商店",
            "链接": "[Chrome 应用商店](https://chromewebstore.google.com/detail/reply-better-ai/dpdibbijcljdjnafjnmaljphpkfojlkb)"
          },
          {
            "项目": "Firefox 附加组件",
            "链接": "[Firefox 附加组件](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/)"
          },
          {
            "项目": "本地服务器指南",
            "链接": "[本地服务器指南](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://replybetterai.com/privacy)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/dantnan/reply-better-ai)"
          },
          {
            "项目": "发布说明",
            "链接": "[发布说明](https://github.com/dantnan/reply-better-ai/releases)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/dantnan/reply-better-ai/blob/main/LICENSE)"
          }
        ],
        "note": "阅读时，Firefox 页面显示版本 1.8.0，最后更新于 2026 年 11 月 8 日。官网未提供 Windows、macOS 或 Linux 安装包；扩展直接安装在浏览器内。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "Reply Better AI"
        ],
        "rows": [
          {
            "属性": "版本",
            "Reply Better AI": "v1.8.1"
          },
          {
            "属性": "最后更新",
            "Reply Better AI": "2026 年 11 月 8 日（发布 v1.8.1）"
          },
          {
            "属性": "许可证",
            "Reply Better AI": "MIT"
          },
          {
            "属性": "浏览器",
            "Reply Better AI": "Chrome、Edge、Brave、Arc 和 Firefox"
          },
          {
            "属性": "价格",
            "Reply Better AI": "免费；云端提供方自行收取使用费"
          },
          {
            "属性": "引擎",
            "Reply Better AI": "设备端、本地服务器、Groq、OpenRouter"
          },
          {
            "属性": "开发者",
            "Reply Better AI": "Antnan"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Reply Better AI 的功能",
        "content": [
          "**Reply Better AI 会在文本框中加入一个小按钮，用来改进你的草稿，或为你选中的消息撰写回复。** README 列出带语气预设和摘要选项的回复模式、带逐词变更视图的改进模式，以及重新生成、撤销和文本片段。",
          "README 称 Ollama 与 LM Studio 引擎由另一位开发者贡献，扩展由 Antnan 维护；还称由于生成经过后台进程，密钥不会到达页面内按钮。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "引擎与本地使用",
        "content": [
          "**Reply Better AI 是混合式的：由你选择文本在哪里处理。**"
        ],
        "columns": [
          "引擎",
          "项目方说明"
        ],
        "rows": [
          {
            "引擎": "设备端",
            "项目方说明": "桌面版 Chrome 中的 Gemini Nano，无需密钥"
          },
          {
            "引擎": "本地服务器",
            "项目方说明": "Ollama、LM Studio 或兼容 OpenAI 的服务器"
          },
          {
            "引擎": "Groq",
            "项目方说明": "Groq 控制台的免费密钥；文本发送给 Groq"
          },
          {
            "引擎": "OpenRouter",
            "项目方说明": "500 多个模型，免费与付费，按 token 计费"
          },
          {
            "引擎": "Auto",
            "项目方说明": "支持则用设备端，其次 Groq，再其次 OpenRouter"
          },
          {
            "引擎": "OpenRouter 默认模型",
            "项目方说明": "自 v1.8.1 起为 Claude Haiku 5.5（发布说明）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**使用设备端引擎或你自己的本地服务器时，隐私政策称你的文本留在你的电脑上。** 我们没有检查网络流量。"
        ],
        "items": [
          "政策称开发者不收集任何数据：没有服务器、没有分析、没有遥测、没有错误报告。政策还补充说，应用商店会把你选择的第三方提供方也算作数据收集。",
          "使用 Groq 或 OpenRouter 时，选中的文本和你的密钥会发送给该提供方；OpenRouter 会把文本转发给你选定的模型提供方。",
          "扩展会在网页上运行内容脚本以显示按钮；据政策，只有在你操作时才会读取页面文本。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reply Better AI 与替代方案",
        "content": [
          "以下写作工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Reply Better AI",
            "适合场景": "想在任意网页文本框中改写和回复",
            "价格": "免费；MIT"
          },
          {
            "工具": "[ThunderAI](/zh/power-local-llm/thunderai-review)",
            "适合场景": "在 Thunderbird 内回复邮件",
            "价格": "免费；GPL-3.0"
          },
          {
            "工具": "[Lexicon](/zh/power-local-llm/lexicon-review)",
            "适合场景": "更喜欢桌面写作应用",
            "价格": "免费；MIT"
          },
          {
            "工具": "[Pretype](/zh/power-local-llm/pretype-review)",
            "适合场景": "想在 Mac 上获得光标处自动补全",
            "价格": "免费；MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Reply Better AI 免费吗？",
            "a": "扩展免费，采用 MIT 许可。据官网，Groq 提供免费密钥，OpenRouter 有免费和付费模型，费用计入你自己的账户。"
          },
          {
            "q": "Reply Better AI 能离线使用吗？",
            "a": "据设置指南，配合 Ollama 或 LM Studio 并下载好模型即可。据官网，设备端引擎只在首次下载模型时需要联网。"
          },
          {
            "q": "Reply Better AI 能在 Firefox 中使用吗？",
            "a": "可以，配合 Groq、OpenRouter 或本地服务器。据官网，设备端的 Gemini Nano 引擎是桌面版 Chrome 的功能。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Reply Better AI 适合使用桌面版 Chrome 或 Firefox、想用免费的设备端或本地模型润色短消息，并能满足磁盘和服务器要求的用户。",
          "输出质量和开发者关于隐私的说法，本文均未测试。云端引擎会把你选中的文本发送给第三方。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Reply Better AI 官网](https://replybetterai.com) — 产品介绍与安装链接。",
          "[设备端模式页面](https://replybetterai.com/on-device-ai) — Gemini Nano 的要求与语言。",
          "[Ollama 与 LM Studio 页面](https://replybetterai.com/ollama) — 本地服务器设置。",
          "[GitHub 仓库](https://github.com/dantnan/reply-better-ai) — README、许可证和发布版本。",
          "[本地服务器指南](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md) — CORS 与引擎说明。",
          "[隐私政策](https://replybetterai.com/privacy) — 数据流向，日期为 2026 年 11 月 7 日。",
          "[发布 v1.8.1](https://github.com/dantnan/reply-better-ai/releases/tag/v1.8.1) — 默认模型与日期。",
          "[Firefox 页面](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/) — 版本与更新日期。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[ThunderAI 评测](/zh/power-local-llm/thunderai-review) — Thunderbird 内的 AI 回复。",
          "[Lexicon 评测](/zh/power-local-llm/lexicon-review) — 开源桌面写作应用。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — 本地引擎背后的运行环境。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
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
    "theme": "Overview & Reference",
    "title": "Reply Better AI 리뷰: 기기 내 모드는 여유 22GB 안내",
    "seoTitle": "Reply Better AI: 기기 내 모드는 여유 22GB 안내",
    "intro": "[Reply Better AI](https://replybetterai.com)는 개발자 Antnan에 따르면 텍스트 입력란에서 초안을 다듬고 답장을 작성해 주는 Chrome·Firefox용 무료 MIT 라이선스 확장 프로그램입니다. Chrome에 내장된 Gemini Nano 모델, 직접 운영하는 Ollama 또는 LM Studio 서버, 본인의 Groq 또는 OpenRouter 키를 쓸 수 있습니다. 개발자의 페이지는 Chrome 문서를 인용해 기기 내 모드에 여유 디스크 22GB 이상이 필요하다고 안내합니다. 이 리뷰는 웹사이트, 저장소, 개인정보 처리방침, Firefox 등록 페이지를 바탕으로 하며 PromptQuorum은 Reply Better AI를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Reply Better AI는 무료 MIT 확장 프로그램입니다. 사이트는 기기 내 모드에 여유 22GB를 안내하며, Ollama와 LM Studio는 선택이고 CORS 설정이 필요합니다.",
    "twitterDescription": "Reply Better AI 리뷰: 로컬 AI로 글을 쓰는 무료 확장 프로그램. 사이트는 기기 내 모드에 여유 디스크 22GB를 안내합니다. 출처 확인, 미테스트.",
    "audience": "설치 전에 Reply Better AI의 무료 기기 내 엔진과 로컬 엔진이 무엇을 요구하는지 알고 싶은 Chrome·Firefox 사용자를 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reply better ai review",
    "targetKeywords": [
      "reply better ai 리뷰",
      "reply better ai ollama",
      "gemini nano 글쓰기 확장 프로그램",
      "로컬 ai 답장 확장 프로그램",
      "chrome 확장 프로그램 기기 내 다시 쓰기"
    ],
    "current_models_mentioned": [
      "Gemini Nano",
      "Claude Haiku 5.5"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Reply Better AI는 기기 내, 로컬 서버, 클라우드 중 고른 엔진으로 초안을 다듬고 답장을 작성하는 무료 브라우저 확장 프로그램입니다.** **개인정보 처리방침에 따르면 텍스트가 내 컴퓨터에 머무는 것은 기기 내 엔진과 로컬 엔진뿐이며, Groq와 OpenRouter는 선택한 텍스트를 받습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Reply Better AI는 내 텍스트를 내 컴퓨터에 머물게 하나요?",
        "answer": "개인정보 처리방침에 따르면 기기 내 엔진이나 직접 운영하는 Ollama·LM Studio 서버에서는 그렇습니다. Groq나 OpenRouter에서는 선택한 텍스트가 본인의 키로 해당 제공업체에 전송됩니다.",
        "bullets": [
          "MIT 라이선스. Chrome 웹 스토어와 Firefox 부가 기능에 등록.",
          "확인한 최신 릴리스: v1.8.1(2026년 11월 8일 공개).",
          "Groq는 무료 키를 제공하고, OpenRouter에는 본인 계정에 청구되는 무료·유료 모델이 있습니다."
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
        "label": "Reply Better AI 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Reply Better AI 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Reply Better AI가 하는 일",
        "anchor": "what-is"
      },
      {
        "label": "엔진과 로컬 사용",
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
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Reply Better AI는 초안을 다듬고 선택한 메시지에 대한 답장을 작성해 주는 브라우저 확장 프로그램입니다."
          },
          {
            "type": "plain-terms",
            "text": "README에 따르면 초안을 입력하거나 대화를 선택하고, 입력란의 작은 버튼을 눌러 어조를 고르면 결과가 실시간으로 표시되고 한 번에 삽입할 수 있습니다."
          }
        ],
        "items": [
          "무료이며 MIT 라이선스입니다. 클라우드 엔진은 본인의 키를 씁니다.",
          "기기 내 엔진은 데스크톱 Chrome에서만 동작하고 5개 언어를 지원합니다.",
          "Ollama·LM Studio 엔진은 선택 사항이며 서버 쪽 설정이 필요합니다.",
          "개발자는 Antnan이며, 개인정보 처리방침은 개발자 서버와 텔레메트리가 없다고 밝힙니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Reply Better AI 설치 전에",
        "content": "**완전히 비공개인 구성을 기대하기 전에 기기 내 모드의 요구 사항과 로컬 서버 설정을 확인하세요.**",
        "items": [
          "기기 내 모드: [개발자 페이지](https://replybetterai.com/on-device-ai)는 Chrome 문서를 인용해 2026년 11월 1일에 확인한 내용으로, 여유 디스크 22GB 이상, VRAM 4GB 초과 GPU 또는 RAM 16GB와 CPU 코어 4개, 데스크톱 Chrome을 안내합니다. 첫 모델 다운로드에는 데이터 제한이 없는 연결이 필요합니다.",
          "언어와 브라우저: 같은 페이지는 Gemini Nano가 영어, 독일어, 스페인어, 프랑스어, 일본어를 지원하며 Firefox나 휴대폰에서는 동작하지 않는다고 설명합니다.",
          "로컬 엔진: [설정 가이드](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md)에 따르면 선택 사항이라 Auto에 포함되지 않고, LM Studio는 CORS를 켜기 전까지 브라우저 요청을 거부하며, Firefox의 Ollama에는 OLLAMA_ORIGINS 설정이 필요합니다.",
          "키: [개인정보 처리방침](https://replybetterai.com/privacy)에 따르면 API 키는 브라우저 프로필의 확장 프로그램 저장소에 암호화되지 않은 채 저장되므로, 기기가 침해되면 키를 폐기하세요.",
          "답장 모드: 방침에 따르면 선택한 대화 텍스트, 또는 \"Use page text\"를 쓰면 메시지 입력란 주변 최대 약 6,000자를 활성 엔진에 보냅니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. 요구 사항은 Chrome에서 나오며 바뀔 수 있습니다."
      },
      "getIt": {
        "id": "get-it",
        "title": "Reply Better AI 받기",
        "content": [
          "**Chrome 웹 스토어 또는 Firefox 부가 기능에서 설치하세요.** 웹사이트에 따르면 Edge, Brave, Arc는 Chrome 등록 페이지를 씁니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://replybetterai.com)"
          },
          {
            "항목": "Chrome 웹 스토어",
            "링크": "[Chrome 웹 스토어](https://chromewebstore.google.com/detail/reply-better-ai/dpdibbijcljdjnafjnmaljphpkfojlkb)"
          },
          {
            "항목": "Firefox 부가 기능",
            "링크": "[Firefox 부가 기능](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/)"
          },
          {
            "항목": "로컬 서버 가이드",
            "링크": "[로컬 서버 가이드](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://replybetterai.com/privacy)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/dantnan/reply-better-ai)"
          },
          {
            "항목": "릴리스 노트",
            "링크": "[릴리스 노트](https://github.com/dantnan/reply-better-ai/releases)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/dantnan/reply-better-ai/blob/main/LICENSE)"
          }
        ],
        "note": "확인 시점에 Firefox 등록 페이지는 버전 1.8.0, 마지막 업데이트 2026년 11월 8일이었습니다. 웹사이트에는 Windows, macOS, Linux용 설치 파일이 없으며 확장 프로그램은 브라우저 안에 설치합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Reply Better AI"
        ],
        "rows": [
          {
            "항목": "버전",
            "Reply Better AI": "v1.8.1"
          },
          {
            "항목": "마지막 업데이트",
            "Reply Better AI": "2026년 11월 8일(릴리스 v1.8.1)"
          },
          {
            "항목": "라이선스",
            "Reply Better AI": "MIT"
          },
          {
            "항목": "브라우저",
            "Reply Better AI": "Chrome, Edge, Brave, Arc, Firefox"
          },
          {
            "항목": "가격",
            "Reply Better AI": "무료, 클라우드 제공업체는 자체 사용료 청구"
          },
          {
            "항목": "엔진",
            "Reply Better AI": "기기 내, 로컬 서버, Groq, OpenRouter"
          },
          {
            "항목": "개발자",
            "Reply Better AI": "Antnan"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Reply Better AI가 하는 일",
        "content": [
          "**Reply Better AI는 입력란에 작은 버튼을 더해 초안을 개선하거나 선택한 메시지에 대한 답장을 작성합니다.** README는 어조 프리셋과 요약을 갖춘 답장 모드, 단어 단위 변경 보기를 갖춘 개선 모드, 다시 생성, 실행 취소, 텍스트 스니펫을 언급합니다.",
          "README에 따르면 Ollama·LM Studio 엔진은 다른 개발자가 기여했고 확장 프로그램은 Antnan이 유지 관리합니다. 생성이 백그라운드 프로세스를 거치므로 키가 인라인 버튼에는 전달되지 않는다고도 설명합니다."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "엔진과 로컬 사용",
        "content": [
          "**Reply Better AI는 하이브리드입니다. 텍스트를 어디서 처리할지 직접 고릅니다.**"
        ],
        "columns": [
          "엔진",
          "프로젝트 설명"
        ],
        "rows": [
          {
            "엔진": "기기 내",
            "프로젝트 설명": "데스크톱 Chrome의 Gemini Nano, 키 불필요"
          },
          {
            "엔진": "로컬 서버",
            "프로젝트 설명": "Ollama, LM Studio 또는 OpenAI 호환 서버"
          },
          {
            "엔진": "Groq",
            "프로젝트 설명": "Groq 콘솔의 무료 키, 텍스트는 Groq로 전송"
          },
          {
            "엔진": "OpenRouter",
            "프로젝트 설명": "500개 이상 모델, 무료·유료, 토큰 과금"
          },
          {
            "엔진": "Auto",
            "프로젝트 설명": "지원되면 기기 내, 다음 Groq, 다음 OpenRouter"
          },
          {
            "엔진": "OpenRouter 기본값",
            "프로젝트 설명": "v1.8.1부터 Claude Haiku 5.5(릴리스 노트)"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**기기 내 엔진이나 직접 운영하는 로컬 서버에서는 개인정보 처리방침에 따르면 텍스트가 내 컴퓨터에 머뭅니다.** 네트워크 트래픽은 확인하지 않았습니다."
        ],
        "items": [
          "방침에 따르면 개발자는 아무것도 수집하지 않습니다. 서버, 분석, 텔레메트리, 오류 보고가 없습니다. 앱 스토어는 사용자가 고른 제3자 제공업체로의 전송도 데이터 수집으로 센다고 덧붙입니다.",
          "Groq나 OpenRouter에서는 선택한 텍스트와 본인의 키가 해당 제공업체로 가며, OpenRouter는 텍스트를 선택한 모델 제공업체에 전달합니다.",
          "확장 프로그램은 버튼을 표시하려고 웹 페이지에서 콘텐츠 스크립트를 실행하며, 방침에 따르면 사용자가 동작할 때만 페이지 텍스트를 읽습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reply Better AI와 대안",
        "content": [
          "다음 글쓰기 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Reply Better AI",
            "이럴 때 선택": "웹의 어떤 입력란에서든 다시 쓰고 답장하고 싶을 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[ThunderAI](/ko/power-local-llm/thunderai-review)",
            "이럴 때 선택": "Thunderbird 안에서 이메일에 답할 때",
            "가격": "무료, GPL-3.0"
          },
          {
            "도구": "[Lexicon](/ko/power-local-llm/lexicon-review)",
            "이럴 때 선택": "데스크톱 글쓰기 앱을 선호할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[Pretype](/ko/power-local-llm/pretype-review)",
            "이럴 때 선택": "Mac에서 커서 위치 자동 완성을 원할 때",
            "가격": "무료, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Reply Better AI는 무료인가요?",
            "a": "확장 프로그램은 무료이며 MIT 라이선스입니다. 웹사이트에 따르면 Groq는 무료 키를 제공하고, OpenRouter에는 본인 계정에 청구되는 무료·유료 모델이 있습니다."
          },
          {
            "q": "Reply Better AI는 오프라인에서 동작하나요?",
            "a": "Ollama나 LM Studio와 내려받은 모델이 있으면 가능하다고 설정 가이드는 설명합니다. 웹사이트에 따르면 기기 내 엔진은 첫 모델 다운로드에만 인터넷이 필요합니다."
          },
          {
            "q": "Reply Better AI는 Firefox에서 동작하나요?",
            "a": "네, Groq, OpenRouter, 로컬 서버와 함께 쓰면 됩니다. 웹사이트에 따르면 기기 내 Gemini Nano 엔진은 데스크톱 Chrome 기능입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "짧은 메시지를 무료 기기 내 모델이나 로컬 모델로 다듬고 싶고 디스크와 서버 요구 사항을 충족할 수 있는 데스크톱 Chrome·Firefox 사용자에게 맞습니다.",
          "출력 품질과 개발자의 개인정보 관련 설명은 여기서 테스트하지 않았습니다. 클라우드 엔진은 선택한 텍스트를 제3자에게 보냅니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Reply Better AI 웹사이트](https://replybetterai.com) — 제품 설명과 설치 링크.",
          "[기기 내 모드 페이지](https://replybetterai.com/on-device-ai) — Gemini Nano 요구 사항과 언어.",
          "[Ollama·LM Studio 페이지](https://replybetterai.com/ollama) — 로컬 서버 설정.",
          "[GitHub 저장소](https://github.com/dantnan/reply-better-ai) — README, 라이선스, 릴리스.",
          "[로컬 서버 가이드](https://github.com/dantnan/reply-better-ai/blob/main/docs/local-llm-setup.md) — CORS와 엔진 참고 사항.",
          "[개인정보 처리방침](https://replybetterai.com/privacy) — 데이터 흐름(2026년 11월 7일자).",
          "[릴리스 v1.8.1](https://github.com/dantnan/reply-better-ai/releases/tag/v1.8.1) — 기본 모델과 날짜.",
          "[Firefox 등록 페이지](https://addons.mozilla.org/en-US/firefox/addon/reply-better-ai/) — 버전과 업데이트 날짜."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[ThunderAI 리뷰](/ko/power-local-llm/thunderai-review) — Thunderbird 안의 AI 답장.",
          "[Lexicon 리뷰](/ko/power-local-llm/lexicon-review) — 오픈소스 데스크톱 글쓰기 앱.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — 로컬 엔진의 바탕이 되는 실행 환경.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
