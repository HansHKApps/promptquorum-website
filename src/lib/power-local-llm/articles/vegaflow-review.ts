// Vegaflow Review: private voice agent for macOS with a built-in on-device model
// Slug: vegaflow-review
// Facts read 2026-12-22 from vegaflow.dev (home page, Privacy Policy and Terms of Use, both dated 18 December 2026) and the public update feed storage.googleapis.com/vegaflow-releases/mac/latest-mac.yml (version 0.2.11, releaseDate 2026-12-21). Closed source: no repository. Not hands-on tested, no network capture.
// Stale-project warning is OFF (release 0.2.11 on 2026-12-21). HQ flag UNSET: privacy policy and terms name no company, address, governing law or country (only processors: Clerk, Vercel, Google Cloud); ask Hans. No price or paid plan is stated anywhere on the site; tile price free with that caveat. An account is required (terms).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/vegaflow-review-hero-en.webp",
    "title": "Vegaflow Review: Press Space and Your Mac Does the Task",
    "seoTitle": "Vegaflow Review: Press Space and Your Mac Does the Task",
    "intro": "Vegaflow is a voice agent for the Mac: you press Space, say what you want and it opens apps, clicks, types and searches for you. According to its website, speech recognition, screen reading and the built-in model all run on your Mac, there is no telemetry, and an optional bigger model needs your own API key or server. It is closed-source software for macOS 26 or later on Apple silicon. This review covers the model, the data flow and the limits.",
    "metaDescription": "Vegaflow is a Mac voice agent: press Space, say the task and it opens apps, clicks and types with a built-in on-device model, no telemetry per its site.",
    "twitterDescription": "Vegaflow is a Mac voice agent: press Space, say the task and it opens apps, clicks and types with a built-in on-device model, no telemetry per its site.",
    "audience": "Mac users on Apple silicon with macOS 26 who want to control apps by voice with an on-device model and need to know what stays on the Mac, what needs an account and what is closed source.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vegaflow review",
    "targetKeywords": [
      "vegaflow review",
      "vegaflow mac voice agent",
      "mac voice control ai on device",
      "private voice agent macos",
      "vegaflow privacy"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vegaflow lets you run your Mac by voice: press Space, say what you want and it opens apps, clicks, types and searches, with a built-in model that according to its website runs on your Mac with no API key.** It needs macOS 26 or later on Apple silicon and a Vegaflow account; the source is closed and the website states no price.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Vegaflow run its AI model on the Mac?",
        "answer": "Yes by default, according to its website and privacy policy: speech is recognised on the Mac, the screen is read on the Mac and the built-in model runs on the Mac, which is downloaded once the first time it is needed. The policy says Vegaflow has no cloud AI of its own; a bigger model is used only if you add your own key or server.",
        "bullets": [
          "Closed source; a personal licence for Macs you own or control, and an account is required.",
          "The website names macOS 26 or later and Apple silicon; no price or paid plan is stated.",
          "Latest version read: 0.2.11, published on 21 December 2026."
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
        "label": "Get Vegaflow",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-vegaflow"
      },
      {
        "label": "How to Set Up Vegaflow",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Editions and AI",
        "anchor": "model-and-data-flow"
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
            "text": "Vegaflow is a closed-source Mac voice agent that uses an on-device model to open apps, click, type and search when you press Space and speak."
          },
          {
            "type": "plain-terms",
            "text": "You press Space and say a request such as searching a site. Vegaflow reads the front app through macOS accessibility, picks the steps with the built-in model and performs them; it asks before sending, paying or deleting, and pressing Esc twice or moving the mouse stops it."
          }
        ],
        "items": [
          "Voice agent for macOS 26 or later on Apple silicon; closed source, personal licence, account required, no price stated on the website.",
          "According to the website and privacy policy, speech recognition, screen reading and the built-in model run on your Mac, with no telemetry, analytics or crash reports.",
          "An optional bigger model uses your own API key (Anthropic, OpenAI, Gemini, DeepSeek and others) or an Ollama or OpenAI-compatible server; only the requests Vegaflow judges to need it are sent, with a text description of your screen.",
          "It controls apps on your behalf: it asks before sending, paying or deleting, and the terms warn that the AI can mishear or misread and should not be relied on alone where mistakes are costly."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, privacy policy, terms and update feed. PromptQuorum has not installed or tested Vegaflow."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Vegaflow",
        "content": [
          "**Download Vegaflow from its website and sign in.** The website offers a Mac download for macOS 26 or later on Apple silicon, notarized by Apple according to its footer. The Terms of Use say you need an account, which is handled by the account provider Clerk."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[vegaflow.dev](https://vegaflow.dev)"
          },
          {
            "Item": "Desktop download",
            "Link": "[Desktop download](https://vegaflow.dev/download)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://vegaflow.dev/terms)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://vegaflow.dev/privacy)"
          }
        ],
        "note": "The Terms of Use give a personal, non-exclusive, non-transferable licence for Macs you own or control and call Vegaflow proprietary software. The website names no price or paid plan."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Vegaflow"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Vegaflow": "0.2.11"
          },
          {
            "Attribute": "Released",
            "Vegaflow": "21 December 2026"
          },
          {
            "Attribute": "Last updated",
            "Vegaflow": "Update feed 21 December 2026"
          },
          {
            "Attribute": "Licence",
            "Vegaflow": "Proprietary (closed source)"
          },
          {
            "Attribute": "Platform",
            "Vegaflow": "macOS 26 or later (Apple silicon)"
          },
          {
            "Attribute": "Price",
            "Vegaflow": "Not stated on the website"
          },
          {
            "Attribute": "Maker",
            "Vegaflow": "Vegaflow"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vegaflow",
        "title": "What Vegaflow Does",
        "content": [
          "**Vegaflow is a hands-free voice agent for the Mac: press Space, say it, and it clicks, types, scrolls and searches for you.** According to the website it also learns the apps and pages you use so it gets faster, can mark where something is on screen with a note, and can be stopped with Esc twice or by moving the mouse.",
          "It needs the macOS permissions Microphone, Speech Recognition, Accessibility and Screen Recording, according to the privacy policy. The website shows examples such as opening Safari, searching YouTube, playing the first video and placing a window on the left half."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Vegaflow",
        "numberedItems": [
          "Download the Mac app from [vegaflow.dev/download](https://vegaflow.dev/download).",
          "Install it and sign in with a Vegaflow account.",
          "Allow Microphone, Speech Recognition, Accessibility and Screen Recording.",
          "Let the built-in models download once, when first needed.",
          "Press Space, say a request and confirm anything that sends, pays or deletes."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Mac:** Apple silicon with macOS 26 or later.",
          "**Download:** the update feed lists a file of about 600 MB for version 0.2.11; the models download later.",
          "**Memory:** the website names no RAM requirement."
        ]
      },
      "details": {
        "id": "model-and-data-flow",
        "title": "Model and Data Flow",
        "content": [
          "**By default Vegaflow keeps the whole loop on the Mac: a speech model on the Mac recognises your voice, the app reads the front window through macOS accessibility, and a built-in model decides what to do.** The privacy policy says audio is not recorded or kept and no screenshots are kept."
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Speech",
            "What the project says": "Recognised on the Mac; audio is not saved"
          },
          {
            "Item": "Screen",
            "What the project says": "Read through macOS accessibility; no screenshots kept"
          },
          {
            "Item": "Built-in model",
            "What the project says": "Runs on the Mac; downloaded once; no API key needed"
          },
          {
            "Item": "Bigger model (optional)",
            "What the project says": "Your own API key: Anthropic, OpenAI, Gemini, DeepSeek and more"
          },
          {
            "Item": "Own server (optional)",
            "What the project says": "Ollama or any OpenAI-compatible server"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Apps and web:** “open Safari”, then “search YouTube for rain sounds”.",
          "**Playback:** “play the first video” or “pause”.",
          "**Windows:** “put this window on the left half”."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**A feature stops working.** The privacy policy says turning off one of the four Mac permissions disables the features that need it.",
          "**Expecting uninstall to clear the log.** To delete local data, quit the app and remove `~/Library/Application Support/Vegaflow`.",
          "**Assuming your own server stays private.** With a server someone else runs, requests and screen text go there under its terms."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the privacy policy, Vegaflow has no analytics, tracking or crash reporting, and goes online only to sign you in, check for updates, fetch the built-in models once and open the sites you ask for.** Those requests show your IP address and the app version."
        ],
        "items": [
          "Sign-in is handled by Clerk, which keeps your email address, plus your name and picture if you sign in with Google or GitHub; you can delete the account on the account page.",
          "Update checks run every few hours against the maker's download server on Google Cloud.",
          "If you add your own key or server, then after you finish speaking your request and a text description of the screen (button names, window titles, selected text) go to that provider for the requests Vegaflow decides need it, under its terms and at your cost.",
          "A text log of your requests and what the app learns about your apps and pages stays in its folder on your Mac, capped at a few megabytes; removing the app does not delete it.",
          "The terms say you are responsible for what you ask it to do, that it waits for your OK before sending, paying or deleting, and that AI can mishear you or misread the screen.",
          "The policy and terms name no company, address or governing law, and the software is closed source, so these statements cannot be checked in code."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vegaflow vs. Alternatives",
        "content": [
          "These computer-use tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Vegaflow",
            "Pick it when": "You want a closed-source Mac voice agent with a built-in on-device model",
            "Price": "Not stated; proprietary"
          },
          {
            "Tool": "[localdive](/power-local-llm/localdive-review)",
            "Pick it when": "You want an open-source voice agent for Mac, Windows and Linux with Ollama models",
            "Price": "Free; Apache-2.0"
          },
          {
            "Tool": "[Everywhere](/power-local-llm/everywhere-review)",
            "Pick it when": "You want an open-source desktop agent that reads your active window when summoned",
            "Price": "Free; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Vegaflow free?",
            "a": "The website names no price or paid plan, and the Terms of Use describe a personal licence for a proprietary app. An account is required, and costs for your own API key are between you and that provider."
          },
          {
            "q": "Which Mac do I need?",
            "a": "The website names macOS 26 or later and Apple silicon; it gives no memory requirement. The built-in model is downloaded once when first needed."
          },
          {
            "q": "Does Vegaflow send my screen to the cloud?",
            "a": "According to the privacy policy, not by default: it reads the screen on the Mac and keeps no screenshots. Only if you add your own key or server are your request and a text description of the screen sent to that provider."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Vegaflow suits Mac users on Apple silicon and macOS 26 who want to drive apps by voice with an on-device model, and who accept an account and closed-source software.",
          "The reservations: it works on Macs with macOS 26 and Apple silicon only, it is closed source with no stated price, company or governing law, it needs broad permissions including Accessibility and Screen Recording, it can make mistakes according to its own terms."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Vegaflow website](https://vegaflow.dev) — product description, privacy summary and system requirements.",
          "[Privacy Policy](https://vegaflow.dev/privacy) — what stays on the Mac and what leaves it, dated 18 December 2026.",
          "[Terms of Use](https://vegaflow.dev/terms) — licence, account, safety and liability terms, dated 18 December 2026.",
          "[Update feed](https://storage.googleapis.com/vegaflow-releases/mac/latest-mac.yml) — version 0.2.11 and its release date."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[localdive review](/power-local-llm/localdive-review) — an open-source voice agent.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "nugget": {
      "angle": "press Space and say the task",
      "fact": "Vegaflow opens apps, clicks, types and searches by voice with a built-in model that its website says runs on the Mac with no API key.",
      "sourceUrl": "https://vegaflow.dev",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/vegaflow-review-hero-de.webp",
    "title": "Vegaflow Review: Leertaste drücken, der Mac erledigt es",
    "seoTitle": "Vegaflow Review: Leertaste drücken, der Mac erledigt es",
    "intro": "Vegaflow ist ein Sprachagent für den Mac: Sie drücken die Leertaste, sagen, was Sie wollen, und er öffnet Apps, klickt, tippt und sucht für Sie. Laut Website laufen Spracherkennung, Bildschirmlesen und das eingebaute Modell auf Ihrem Mac, es gibt keine Telemetrie, und ein optionales größeres Modell braucht Ihren eigenen API-Schlüssel oder Server. Es ist proprietäre Software für macOS 26 oder neuer auf Apple Silicon. Der Test behandelt Modell, Datenfluss und Grenzen.",
    "metaDescription": "Vegaflow ist ein Sprachagent für den Mac: Leertaste drücken, Aufgabe sagen, und er öffnet Apps, klickt und tippt mit einem Modell auf dem Gerät.",
    "twitterDescription": "Vegaflow ist ein Sprachagent für den Mac: Leertaste drücken, Aufgabe sagen, und er öffnet Apps, klickt und tippt mit einem Modell auf dem Gerät.",
    "audience": "Mac-Nutzer mit Apple Silicon und macOS 26, die Apps per Sprache mit einem Modell auf dem Gerät steuern wollen und wissen müssen, was auf dem Mac bleibt, was ein Konto braucht und was Closed Source ist.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vegaflow review",
    "targetKeywords": [
      "vegaflow test",
      "vegaflow mac sprachagent",
      "mac sprachsteuerung ki auf dem gerät",
      "privater sprachagent macos",
      "vegaflow datenschutz"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Mit Vegaflow steuern Sie den Mac per Stimme: Leertaste drücken, Wunsch sagen, und die App öffnet Programme, klickt, tippt und sucht, mit einem eingebauten Modell, das laut Website ohne API-Schlüssel auf dem Mac läuft.** Nötig sind macOS 26 oder neuer auf Apple Silicon und ein Vegaflow-Konto; der Code ist proprietär, ein Preis wird nicht genannt.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft das KI-Modell von Vegaflow auf dem Mac?",
        "answer": "Ja, standardmäßig, laut Website und Datenschutzerklärung: Sprache wird auf dem Mac erkannt, der Bildschirm wird auf dem Mac gelesen, und das eingebaute Modell läuft auf dem Mac; es wird einmal geladen, wenn es zum ersten Mal gebraucht wird. Laut Erklärung hat Vegaflow keine eigene Cloud-KI; ein größeres Modell kommt nur zum Einsatz, wenn Sie einen eigenen Schlüssel oder Server eintragen.",
        "bullets": [
          "Closed Source; persönliche Lizenz für Macs, die Sie besitzen oder kontrollieren; Konto erforderlich.",
          "Die Website nennt macOS 26 oder neuer und Apple Silicon; ein Preis oder kostenpflichtiger Tarif wird nicht genannt.",
          "Zuletzt gelesene Version: 0.2.11 vom 21. Dezember 2026."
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
        "label": "Vegaflow holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-vegaflow"
      },
      {
        "label": "Vegaflow einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Editionen und KI",
        "anchor": "model-and-data-flow"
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
            "text": "Vegaflow ist ein proprietärer Sprachagent für den Mac, der mit einem Modell auf dem Gerät Apps öffnet, klickt, tippt und sucht, wenn Sie die Leertaste drücken und sprechen."
          },
          {
            "type": "plain-terms",
            "text": "Sie drücken die Leertaste und sagen eine Anfrage, etwa eine Suche auf einer Website. Vegaflow liest die vorderste App über die macOS-Bedienungshilfen, wählt die Schritte mit dem eingebauten Modell und führt sie aus; vor Senden, Bezahlen oder Löschen fragt es nach, und zweimal Esc oder eine Mausbewegung stoppt es."
          }
        ],
        "items": [
          "Sprachagent für macOS 26 oder neuer auf Apple Silicon; Closed Source, persönliche Lizenz, Konto erforderlich, kein Preis auf der Website genannt.",
          "Laut Website und Datenschutzerklärung laufen Spracherkennung, Bildschirmlesen und das eingebaute Modell auf Ihrem Mac, ohne Telemetrie, Analysen oder Absturzberichte.",
          "Ein optionales größeres Modell nutzt Ihren eigenen API-Schlüssel (Anthropic, OpenAI, Gemini, DeepSeek und andere) oder einen Ollama- oder OpenAI-kompatiblen Server; nur Anfragen, die Vegaflow dafür für nötig hält, werden mit einer Textbeschreibung Ihres Bildschirms gesendet.",
          "Es steuert Apps in Ihrem Auftrag: Vor Senden, Bezahlen oder Löschen fragt es nach, und die Nutzungsbedingungen warnen, dass die KI sich verhören oder den Bildschirm falsch lesen kann und man sich bei teuren Fehlern nicht allein darauf verlassen soll."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, Datenschutzerklärung, Nutzungsbedingungen und Update-Feed. PromptQuorum hat Vegaflow nicht installiert oder ausprobiert."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Vegaflow bekommen",
        "content": [
          "**Laden Sie Vegaflow von der Website und melden Sie sich an.** Die Website bietet einen Mac-Download für macOS 26 oder neuer auf Apple Silicon, laut Fußzeile von Apple notarisiert. Laut Nutzungsbedingungen brauchen Sie ein Konto, das über den Kontoanbieter Clerk abgewickelt wird."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[vegaflow.dev](https://vegaflow.dev)"
          },
          {
            "Angebot": "Desktop-Download",
            "Link": "[Desktop-Download](https://vegaflow.dev/download)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[Lizenz](https://vegaflow.dev/terms)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://vegaflow.dev/privacy)"
          }
        ],
        "note": "Die Nutzungsbedingungen gewähren eine persönliche, nicht ausschließliche, nicht übertragbare Lizenz für Macs, die Sie besitzen oder kontrollieren, und nennen Vegaflow proprietäre Software. Die Website nennt weder Preis noch kostenpflichtigen Tarif."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Vegaflow"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Vegaflow": "0.2.11"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Vegaflow": "21. Dezember 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Vegaflow": "Update-Feed 21. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Vegaflow": "Proprietär (Closed Source)"
          },
          {
            "Merkmal": "Plattform",
            "Vegaflow": "macOS 26 oder neuer (Apple Silicon)"
          },
          {
            "Merkmal": "Preis",
            "Vegaflow": "Auf der Website nicht angegeben"
          },
          {
            "Merkmal": "Entwickler",
            "Vegaflow": "Vegaflow"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vegaflow",
        "title": "Was Vegaflow kann",
        "content": [
          "**Vegaflow ist ein freihändiger Sprachagent für den Mac: Leertaste drücken, sagen, was Sie wollen, und er klickt, tippt, scrollt und sucht für Sie.** Laut Website lernt er außerdem die Apps und Seiten, die Sie nutzen, um schneller zu werden, kann mit einer Notiz markieren, wo etwas auf dem Bildschirm ist, und lässt sich mit zweimal Esc oder einer Mausbewegung stoppen.",
          "Laut Datenschutzerklärung braucht er die macOS-Berechtigungen Mikrofon, Spracherkennung, Bedienungshilfen und Bildschirmaufnahme. Die Website zeigt Beispiele wie Safari öffnen, auf YouTube suchen, das erste Video abspielen und ein Fenster auf die linke Hälfte setzen."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Vegaflow einrichten",
        "numberedItems": [
          "Die Mac-App von [vegaflow.dev/download](https://vegaflow.dev/download) laden.",
          "Installieren und mit einem Vegaflow-Konto anmelden.",
          "Mikrofon, Spracherkennung, Bedienungshilfen und Bildschirmaufnahme erlauben.",
          "Die eingebauten Modelle beim ersten Bedarf einmal laden lassen.",
          "Leertaste drücken, Wunsch sagen und alles bestätigen, was sendet, bezahlt oder löscht."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Mac:** Apple Silicon mit macOS 26 oder neuer.",
          "**Download:** Der Update-Feed nennt für Version 0.2.11 eine Datei von rund 600 MB; Modelle kommen später.",
          "**Arbeitsspeicher:** Die Website nennt keine RAM-Vorgabe."
        ]
      },
      "details": {
        "id": "model-and-data-flow",
        "title": "Modell und Datenfluss",
        "content": [
          "**Standardmäßig hält Vegaflow die ganze Schleife auf dem Mac: Ein Sprachmodell auf dem Mac erkennt Ihre Stimme, die App liest das vorderste Fenster über die macOS-Bedienungshilfen, und ein eingebautes Modell entscheidet, was zu tun ist.** Laut Datenschutzerklärung wird Audio weder aufgezeichnet noch gespeichert, und es werden keine Screenshots aufbewahrt."
        ],
        "columns": [
          "Punkt",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Punkt": "Sprache",
            "Laut Projekt": "Wird auf dem Mac erkannt; Audio wird nicht gespeichert"
          },
          {
            "Punkt": "Bildschirm",
            "Laut Projekt": "Über macOS-Bedienungshilfen gelesen; keine Screenshots gespeichert"
          },
          {
            "Punkt": "Eingebautes Modell",
            "Laut Projekt": "Läuft auf dem Mac; einmal geladen; kein API-Schlüssel nötig"
          },
          {
            "Punkt": "Größeres Modell (optional)",
            "Laut Projekt": "Eigener API-Schlüssel: Anthropic, OpenAI, Gemini, DeepSeek und mehr"
          },
          {
            "Punkt": "Eigener Server (optional)",
            "Laut Projekt": "Ollama oder jeder OpenAI-kompatible Server"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Apps und Web:** „open Safari“, dann „search YouTube for rain sounds“.",
          "**Wiedergabe:** „play the first video“ oder „pause“.",
          "**Fenster:** „put this window on the left half“."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Eine Funktion reagiert nicht.** Laut Datenschutzerklärung schaltet das Entziehen einer der vier Mac-Berechtigungen die zugehörigen Funktionen ab.",
          "**Deinstallieren löscht das Protokoll nicht.** App beenden und `~/Library/Application Support/Vegaflow` entfernen.",
          "**Eigener Server ist nicht automatisch privat.** Betreibt ihn jemand anderes, gehen Anfrage und Bildschirmtext dorthin, zu dessen Bedingungen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Datenschutzerklärung hat Vegaflow keine Analysen, kein Tracking und keine Absturzberichte und geht nur online, um Sie anzumelden, auf Updates zu prüfen, die eingebauten Modelle einmal zu laden und die gewünschten Websites zu öffnen.** Diese Anfragen zeigen Ihre IP-Adresse und die App-Version."
        ],
        "items": [
          "Die Anmeldung läuft über Clerk, das Ihre E-Mail-Adresse speichert, bei Anmeldung mit Google oder GitHub auch Namen und Bild; das Konto lässt sich auf der Kontoseite löschen.",
          "Update-Prüfungen laufen alle paar Stunden gegen den Download-Server des Herstellers bei Google Cloud.",
          "Wenn Sie einen eigenen Schlüssel oder Server eintragen, gehen nach dem Ende Ihrer Äußerung Ihre Anfrage und eine Textbeschreibung des Bildschirms (Schaltflächennamen, Fenstertitel, markierter Text) an diesen Anbieter, und zwar für die Anfragen, die Vegaflow dafür für nötig hält, nach dessen Bedingungen und auf Ihre Kosten.",
          "Ein Textprotokoll Ihrer Anfragen und das, was die App über Ihre Apps und Seiten lernt, bleibt im eigenen Ordner auf Ihrem Mac, begrenzt auf einige Megabyte; das Entfernen der App löscht es nicht.",
          "Laut Nutzungsbedingungen sind Sie für Ihre Aufträge verantwortlich, die App wartet vor Senden, Bezahlen oder Löschen auf Ihre Zustimmung, und KI kann sich verhören oder den Bildschirm falsch lesen.",
          "Erklärung und Bedingungen nennen weder Firma, Adresse noch anwendbares Recht, und die Software ist Closed Source, sodass sich diese Angaben nicht im Code prüfen lassen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vegaflow im Vergleich",
        "content": [
          "Diese Computer-Agenten stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Vegaflow",
            "Wählen, wenn": "Sie wollen einen proprietären Mac-Sprachagenten mit eingebautem Modell auf dem Gerät",
            "Preis": "Nicht angegeben; proprietär"
          },
          {
            "Tool": "[localdive](/de/power-local-llm/localdive-review)",
            "Wählen, wenn": "Sie wollen einen Open-Source-Sprachagenten für Mac, Windows und Linux mit Ollama-Modellen",
            "Preis": "Kostenlos; Apache-2.0"
          },
          {
            "Tool": "[Everywhere](/de/power-local-llm/everywhere-review)",
            "Wählen, wenn": "Sie wollen einen Open-Source-Desktop-Agenten, der beim Aufruf Ihr aktives Fenster liest",
            "Preis": "Kostenlos; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Vegaflow kostenlos?",
            "a": "Die Website nennt weder Preis noch kostenpflichtigen Tarif, und die Nutzungsbedingungen beschreiben eine persönliche Lizenz für eine proprietäre App. Ein Konto ist nötig, und Kosten für Ihren eigenen API-Schlüssel regeln Sie mit dem jeweiligen Anbieter."
          },
          {
            "q": "Welchen Mac brauche ich?",
            "a": "Die Website nennt macOS 26 oder neuer und Apple Silicon; eine Speicheranforderung nennt sie nicht. Das eingebaute Modell wird einmal geladen, wenn es zum ersten Mal gebraucht wird."
          },
          {
            "q": "Schickt Vegaflow meinen Bildschirm in die Cloud?",
            "a": "Laut Datenschutzerklärung standardmäßig nicht: Es liest den Bildschirm auf dem Mac und speichert keine Screenshots. Nur wenn Sie einen eigenen Schlüssel oder Server eintragen, gehen Ihre Anfrage und eine Textbeschreibung des Bildschirms an diesen Anbieter."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Vegaflow eignet sich für Mac-Nutzer mit Apple Silicon und macOS 26, die Apps per Sprache mit einem Modell auf dem Gerät steuern wollen und ein Konto sowie Closed-Source-Software akzeptieren.",
          "Die Vorbehalte: Es läuft nur auf Macs mit macOS 26 und Apple Silicon, es ist Closed Source ohne genannten Preis, Firma oder anwendbares Recht, es braucht weitreichende Berechtigungen einschließlich Bedienungshilfen und Bildschirmaufnahme, es kann laut eigenen Bedingungen Fehler machen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Vegaflow-Website](https://vegaflow.dev) — Produktbeschreibung, Datenschutz-Überblick und Systemvoraussetzungen.",
          "[Datenschutzerklärung](https://vegaflow.dev/privacy) — was auf dem Mac bleibt und was ihn verlässt, Stand 18. Dezember 2026.",
          "[Nutzungsbedingungen](https://vegaflow.dev/terms) — Lizenz-, Konto-, Sicherheits- und Haftungsbedingungen, Stand 18. Dezember 2026.",
          "[Update-Feed](https://storage.googleapis.com/vegaflow-releases/mac/latest-mac.yml) — Version 0.2.11 und ihr Veröffentlichungsdatum."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[localdive im Test](/de/power-local-llm/localdive-review) — ein Open-Source-Sprachagent.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/vegaflow-review-hero-es.webp",
    "title": "Vegaflow Review: pulsa Espacio y el Mac hace la tarea",
    "seoTitle": "Vegaflow Review: pulsa Espacio y el Mac hace la tarea",
    "intro": "Vegaflow es un agente de voz para Mac: pulsas la barra espaciadora, dices lo que quieres y abre apps, hace clic, escribe y busca por ti. Según su sitio web, el reconocimiento de voz, la lectura de la pantalla y el modelo integrado se ejecutan en tu Mac, no hay telemetría y un modelo mayor opcional necesita tu propia clave de API o servidor. Es software propietario para macOS 26 o posterior con Apple silicon. Esta reseña cubre el modelo, el flujo de datos y los límites.",
    "metaDescription": "Vegaflow es un agente de voz para Mac: pulsa Espacio, di la tarea y abre apps, hace clic y escribe con un modelo integrado en el dispositivo.",
    "twitterDescription": "Vegaflow es un agente de voz para Mac: pulsa Espacio, di la tarea y abre apps, hace clic y escribe con un modelo integrado en el dispositivo.",
    "audience": "Usuarios de Mac con Apple silicon y macOS 26 que quieren controlar apps por voz con un modelo en el dispositivo y necesitan saber qué se queda en el Mac, qué exige cuenta y qué es de código cerrado.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vegaflow review",
    "targetKeywords": [
      "reseña vegaflow",
      "vegaflow agente de voz mac",
      "control por voz mac ia en el dispositivo",
      "agente de voz privado macos",
      "vegaflow privacidad"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Con Vegaflow manejas el Mac con la voz: pulsa Espacio, di lo que quieres y abre apps, hace clic, escribe y busca, con un modelo integrado que según su web se ejecuta en el Mac sin clave API.** Requiere macOS 26 o posterior en Apple silicon y una cuenta de Vegaflow; el código es cerrado y la web no indica precio.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Vegaflow ejecuta su modelo de IA en el Mac?",
        "answer": "Sí por defecto, según su sitio web y su política de privacidad: la voz se reconoce en el Mac, la pantalla se lee en el Mac y el modelo integrado se ejecuta en el Mac; se descarga una vez la primera vez que hace falta. La política dice que Vegaflow no tiene IA propia en la nube; un modelo mayor solo se usa si añades tu propia clave o servidor.",
        "bullets": [
          "Código cerrado; licencia personal para Macs que posees o controlas; cuenta obligatoria.",
          "El sitio indica macOS 26 o posterior y Apple silicon; no se indica precio ni plan de pago.",
          "Última versión leída: 0.2.11, publicada el 21 de diciembre de 2026."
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
        "label": "Obtener Vegaflow",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-vegaflow"
      },
      {
        "label": "Cómo configurar Vegaflow",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Ediciones e IA",
        "anchor": "model-and-data-flow"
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
            "text": "Vegaflow es un agente de voz de código cerrado para Mac que usa un modelo en el dispositivo para abrir apps, hacer clic, escribir y buscar cuando pulsas la barra espaciadora y hablas."
          },
          {
            "type": "plain-terms",
            "text": "Pulsas la barra espaciadora y dices una petición, por ejemplo buscar en un sitio web. Vegaflow lee la app en primer plano mediante la accesibilidad de macOS, elige los pasos con el modelo integrado y los ejecuta; pregunta antes de enviar, pagar o borrar, y pulsar Esc dos veces o mover el ratón lo detiene."
          }
        ],
        "items": [
          "Agente de voz para macOS 26 o posterior con Apple silicon; código cerrado, licencia personal, cuenta obligatoria y sin precio indicado en el sitio.",
          "Según el sitio y la política de privacidad, el reconocimiento de voz, la lectura de la pantalla y el modelo integrado se ejecutan en tu Mac, sin telemetría, analítica ni informes de fallos.",
          "Un modelo mayor opcional usa tu propia clave de API (Anthropic, OpenAI, Gemini, DeepSeek y otros) o un servidor Ollama o compatible con OpenAI; solo se envían las peticiones que Vegaflow considera que lo necesitan, con una descripción en texto de tu pantalla.",
          "Controla apps en tu nombre: pregunta antes de enviar, pagar o borrar, y los términos advierten de que la IA puede entender mal o leer mal la pantalla y de que no conviene fiarse solo de ella cuando un error sale caro."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en la web, la política de privacidad, los términos y el canal de actualizaciones. PromptQuorum no ha instalado ni probado Vegaflow."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Vegaflow",
        "content": [
          "**Descarga Vegaflow desde su sitio web e inicia sesión.** El sitio ofrece una descarga para Mac con macOS 26 o posterior y Apple silicon, notarizada por Apple según su pie de página. Los términos de uso indican que necesitas una cuenta, gestionada por el proveedor de cuentas Clerk."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[vegaflow.dev](https://vegaflow.dev)"
          },
          {
            "Elemento": "Descarga de escritorio",
            "Enlace": "[Descarga de escritorio](https://vegaflow.dev/download)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://vegaflow.dev/terms)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://vegaflow.dev/privacy)"
          }
        ],
        "note": "Los términos de uso conceden una licencia personal, no exclusiva e intransferible para Macs que posees o controlas y llaman a Vegaflow software propietario. El sitio no indica precio ni plan de pago."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Vegaflow"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Vegaflow": "0.2.11"
          },
          {
            "Atributo": "Publicada",
            "Vegaflow": "21 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Vegaflow": "Feed de actualizaciones 21 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Vegaflow": "Propietaria (código cerrado)"
          },
          {
            "Atributo": "Plataforma",
            "Vegaflow": "macOS 26 o posterior (Apple silicon)"
          },
          {
            "Atributo": "Precio",
            "Vegaflow": "No indicado en el sitio web"
          },
          {
            "Atributo": "Autor",
            "Vegaflow": "Vegaflow"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vegaflow",
        "title": "Qué hace Vegaflow",
        "content": [
          "**Vegaflow es un agente de voz manos libres para Mac: pulsas la barra espaciadora, dices lo que quieres y hace clic, escribe, se desplaza y busca por ti.** Según el sitio también aprende las apps y páginas que usas para ir más rápido, puede marcar con una nota dónde está algo en la pantalla y se detiene con Esc dos veces o moviendo el ratón.",
          "Según la política de privacidad necesita los permisos de macOS Micrófono, Reconocimiento de voz, Accesibilidad y Grabación de pantalla. El sitio muestra ejemplos como abrir Safari, buscar en YouTube, reproducir el primer vídeo y colocar una ventana en la mitad izquierda."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar Vegaflow",
        "numberedItems": [
          "Descarga la app de Mac en [vegaflow.dev/download](https://vegaflow.dev/download).",
          "Instálala e inicia sesión con una cuenta de Vegaflow.",
          "Permite Micrófono, Reconocimiento de voz, Accesibilidad y Grabación de pantalla.",
          "Deja que los modelos integrados se descarguen una vez, cuando hagan falta.",
          "Pulsa Espacio, di la petición y confirma lo que envíe, pague o borre."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Mac:** Apple silicon con macOS 26 o posterior.",
          "**Descarga:** el canal de actualizaciones indica un archivo de unos 600 MB para la 0.2.11; los modelos se bajan después.",
          "**Memoria:** la web no indica requisito de RAM."
        ]
      },
      "details": {
        "id": "model-and-data-flow",
        "title": "Modelo y flujo de datos",
        "content": [
          "**Por defecto Vegaflow mantiene todo el ciclo en el Mac: un modelo de voz en el Mac reconoce tu voz, la app lee la ventana en primer plano mediante la accesibilidad de macOS y un modelo integrado decide qué hacer.** La política de privacidad dice que el audio no se graba ni se conserva y que no se guardan capturas de pantalla."
        ],
        "columns": [
          "Elemento",
          "Qué dice el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Voz",
            "Qué dice el proyecto": "Se reconoce en el Mac; el audio no se guarda"
          },
          {
            "Elemento": "Pantalla",
            "Qué dice el proyecto": "Se lee mediante la accesibilidad de macOS; sin capturas guardadas"
          },
          {
            "Elemento": "Modelo integrado",
            "Qué dice el proyecto": "Se ejecuta en el Mac; se descarga una vez; sin clave de API"
          },
          {
            "Elemento": "Modelo mayor (opcional)",
            "Qué dice el proyecto": "Tu clave de API: Anthropic, OpenAI, Gemini, DeepSeek y más"
          },
          {
            "Elemento": "Servidor propio (opcional)",
            "Qué dice el proyecto": "Ollama o cualquier servidor compatible con OpenAI"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Apps y web:** «open Safari» y luego «search YouTube for rain sounds».",
          "**Reproducción:** «play the first video» o «pause».",
          "**Ventanas:** «put this window on the left half»."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Una función deja de responder.** Según la política, quitar uno de los cuatro permisos desactiva sus funciones.",
          "**Desinstalar no borra el registro.** Cierra la app y elimina `~/Library/Application Support/Vegaflow`.",
          "**Un servidor propio no siempre es privado.** Si lo gestiona otra persona, la petición y el texto de pantalla van allí, bajo sus condiciones."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según la política de privacidad, Vegaflow no tiene analítica, seguimiento ni informes de fallos, y solo se conecta para iniciar sesión, buscar actualizaciones, descargar una vez los modelos integrados y abrir los sitios que pides.** Esas solicitudes muestran tu dirección IP y la versión de la app."
        ],
        "items": [
          "El inicio de sesión lo gestiona Clerk, que guarda tu correo electrónico y, si accedes con Google o GitHub, tu nombre y foto; puedes borrar la cuenta en la página de cuenta.",
          "Las comprobaciones de actualizaciones se hacen cada pocas horas contra el servidor de descargas del fabricante en Google Cloud.",
          "Si añades tu propia clave o servidor, cuando terminas de hablar tu petición y una descripción en texto de la pantalla (nombres de botones, títulos de ventana, texto seleccionado) van a ese proveedor, solo para las peticiones que Vegaflow decide que lo necesitan, bajo sus condiciones y a tu cargo.",
          "Un registro de texto de tus peticiones y lo que la app aprende de tus apps y páginas se queda en su carpeta de tu Mac, limitado a unos megabytes; quitar la app no lo borra.",
          "Según los términos, eres responsable de lo que le pides, la app espera tu confirmación antes de enviar, pagar o borrar, y la IA puede entenderte mal o leer mal la pantalla.",
          "La política y los términos no nombran empresa, dirección ni ley aplicable, y el software es de código cerrado, así que estas afirmaciones no se pueden comprobar en el código."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vegaflow frente a las alternativas",
        "content": [
          "Estas herramientas de uso del equipo también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Vegaflow",
            "Elígela cuando": "Quieres un agente de voz propietario para Mac con modelo integrado en el dispositivo",
            "Precio": "No indicado; propietario"
          },
          {
            "Herramienta": "[localdive](/es/power-local-llm/localdive-review)",
            "Elígela cuando": "Quieres un agente de voz de código abierto para Mac, Windows y Linux con modelos de Ollama",
            "Precio": "Gratis; Apache-2.0"
          },
          {
            "Herramienta": "[Everywhere](/es/power-local-llm/everywhere-review)",
            "Elígela cuando": "Quieres un agente de escritorio de código abierto que lee tu ventana activa al invocarlo",
            "Precio": "Gratis; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Vegaflow es gratis?",
            "a": "El sitio no indica precio ni plan de pago, y los términos de uso describen una licencia personal para una app propietaria. Hace falta una cuenta, y los costes de tu propia clave de API los acuerdas con ese proveedor."
          },
          {
            "q": "¿Qué Mac necesito?",
            "a": "El sitio indica macOS 26 o posterior y Apple silicon; no da ningún requisito de memoria. El modelo integrado se descarga una vez la primera vez que hace falta."
          },
          {
            "q": "¿Vegaflow envía mi pantalla a la nube?",
            "a": "Según la política de privacidad, no por defecto: lee la pantalla en el Mac y no guarda capturas. Solo si añades tu propia clave o servidor se envían tu petición y una descripción en texto de la pantalla a ese proveedor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Vegaflow encaja con usuarios de Mac con Apple silicon y macOS 26 que quieren manejar apps por voz con un modelo en el dispositivo y aceptan una cuenta y software de código cerrado.",
          "Las reservas: solo funciona en Macs con macOS 26 y Apple silicon, es de código cerrado y sin precio, empresa ni ley aplicable indicados, necesita permisos amplios, incluidos Accesibilidad y Grabación de pantalla y puede cometer errores según sus propios términos."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Vegaflow](https://vegaflow.dev) — descripción del producto, resumen de privacidad y requisitos del sistema.",
          "[Política de privacidad](https://vegaflow.dev/privacy) — qué se queda en el Mac y qué sale de él, con fecha del 18 de diciembre de 2026.",
          "[Términos de uso](https://vegaflow.dev/terms) — condiciones de licencia, cuenta, seguridad y responsabilidad, con fecha del 18 de diciembre de 2026.",
          "[Feed de actualizaciones](https://storage.googleapis.com/vegaflow-releases/mac/latest-mac.yml) — versión 0.2.11 y su fecha de publicación."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de localdive](/es/power-local-llm/localdive-review) — un agente de voz de código abierto.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/vegaflow-review-hero-fr.webp",
    "title": "Vegaflow Review : Espace, et votre Mac fait la tâche",
    "seoTitle": "Vegaflow Review : Espace, et votre Mac fait la tâche",
    "intro": "Vegaflow est un agent vocal pour Mac : vous appuyez sur la barre d’espace, dites ce que vous voulez, et il ouvre des applis, clique, tape et cherche pour vous. Selon son site, la reconnaissance vocale, la lecture de l’écran et le modèle intégré tournent sur votre Mac, il n’y a pas de télémétrie, et un modèle plus gros en option exige votre propre clé d’API ou serveur. C’est un logiciel propriétaire pour macOS 26 ou plus récent sur Apple silicon. Ce test couvre le modèle, le flux de données et les limites.",
    "metaDescription": "Vegaflow est un agent vocal pour Mac : appuyez sur Espace, dites la tâche, il ouvre des applis, clique et tape avec un modèle intégré sur l’appareil.",
    "twitterDescription": "Vegaflow est un agent vocal pour Mac : appuyez sur Espace, dites la tâche, il ouvre des applis, clique et tape avec un modèle intégré sur l’appareil.",
    "audience": "Utilisateurs de Mac sur Apple silicon avec macOS 26 qui veulent piloter des applis à la voix avec un modèle sur l’appareil et ont besoin de savoir ce qui reste sur le Mac, ce qui exige un compte et ce qui est en code fermé.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vegaflow review",
    "targetKeywords": [
      "test vegaflow",
      "vegaflow agent vocal mac",
      "commande vocale mac ia sur l’appareil",
      "agent vocal privé macos",
      "vegaflow confidentialité"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Avec Vegaflow, vous pilotez le Mac à la voix : appuyez sur Espace, dites ce que vous voulez, et il ouvre des applis, clique, tape et cherche, avec un modèle intégré qui, selon son site, tourne sur le Mac sans clé API.** Il faut macOS 26 ou plus sur Apple silicon et un compte Vegaflow ; le code est fermé et le site n’indique aucun prix.",
    "quickAnswerTop": {
      "fr": {
        "question": "Vegaflow exécute-t-il son modèle d’IA sur le Mac ?",
        "answer": "Oui par défaut, selon son site et sa politique de confidentialité : la voix est reconnue sur le Mac, l’écran est lu sur le Mac et le modèle intégré tourne sur le Mac ; il est téléchargé une fois, la première fois qu’il est nécessaire. La politique indique que Vegaflow n’a pas d’IA cloud propre ; un modèle plus gros n’est utilisé que si vous ajoutez votre propre clé ou serveur.",
        "bullets": [
          "Code fermé ; licence personnelle pour les Mac que vous possédez ou contrôlez ; compte obligatoire.",
          "Le site indique macOS 26 ou plus récent et Apple silicon ; aucun prix ni offre payante n’est mentionné.",
          "Dernière version lue : 0.2.11, publiée le 21 décembre 2026."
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
        "label": "Obtenir Vegaflow",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’appli",
        "anchor": "what-is-vegaflow"
      },
      {
        "label": "Installer Vegaflow",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Éditions et IA",
        "anchor": "model-and-data-flow"
      },
      {
        "label": "Exemples d’usage",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "Vegaflow est un agent vocal en code fermé pour Mac qui utilise un modèle sur l’appareil pour ouvrir des applis, cliquer, taper et chercher quand vous appuyez sur la barre d’espace et parlez."
          },
          {
            "type": "plain-terms",
            "text": "Vous appuyez sur la barre d’espace et formulez une demande, par exemple une recherche sur un site. Vegaflow lit l’appli au premier plan via l’accessibilité de macOS, choisit les étapes avec le modèle intégré et les exécute ; il demande avant d’envoyer, de payer ou de supprimer, et deux appuis sur Échap ou un mouvement de souris l’arrêtent."
          }
        ],
        "items": [
          "Agent vocal pour macOS 26 ou plus récent sur Apple silicon ; code fermé, licence personnelle, compte obligatoire, aucun prix indiqué sur le site.",
          "Selon le site et la politique de confidentialité, la reconnaissance vocale, la lecture de l’écran et le modèle intégré tournent sur votre Mac, sans télémétrie, analyse d’usage ni rapport de plantage.",
          "Un modèle plus gros en option utilise votre propre clé d’API (Anthropic, OpenAI, Gemini, DeepSeek et d’autres) ou un serveur Ollama ou compatible OpenAI ; seules les requêtes que Vegaflow juge concernées sont envoyées, avec une description textuelle de votre écran.",
          "Il pilote des applis pour vous : il demande avant d’envoyer, de payer ou de supprimer, et les conditions préviennent que l’IA peut mal entendre ou mal lire l’écran et qu’il ne faut pas s’y fier seul quand une erreur coûterait cher."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basé sur le site, la politique de confidentialité, les conditions et le flux de mise à jour. PromptQuorum n’a ni installé ni testé Vegaflow."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Vegaflow",
        "content": [
          "**Téléchargez Vegaflow depuis son site et connectez-vous.** Le site propose un téléchargement pour Mac avec macOS 26 ou plus récent sur Apple silicon, notarisé par Apple selon son pied de page. Les conditions d’utilisation indiquent qu’un compte est nécessaire, géré par le fournisseur de comptes Clerk."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[vegaflow.dev](https://vegaflow.dev)"
          },
          {
            "Élément": "Téléchargement de bureau",
            "Lien": "[Téléchargement de bureau](https://vegaflow.dev/download)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://vegaflow.dev/terms)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://vegaflow.dev/privacy)"
          }
        ],
        "note": "Les conditions d’utilisation accordent une licence personnelle, non exclusive et non transférable pour les Mac que vous possédez ou contrôlez et qualifient Vegaflow de logiciel propriétaire. Le site n’indique ni prix ni offre payante."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Vegaflow"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Vegaflow": "0.2.11"
          },
          {
            "Critère": "Publiée le",
            "Vegaflow": "21 décembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "Vegaflow": "Flux de mises à jour 21 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Vegaflow": "Propriétaire (code fermé)"
          },
          {
            "Critère": "Plateforme",
            "Vegaflow": "macOS 26 ou plus récent (Apple silicon)"
          },
          {
            "Critère": "Prix",
            "Vegaflow": "Non indiqué sur le site"
          },
          {
            "Critère": "Auteur",
            "Vegaflow": "Vegaflow"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vegaflow",
        "title": "Ce que fait Vegaflow",
        "content": [
          "**Vegaflow est un agent vocal mains libres pour Mac : vous appuyez sur la barre d’espace, dites ce que vous voulez, et il clique, tape, fait défiler et cherche pour vous.** Selon le site, il apprend aussi les applis et les pages que vous utilisez pour aller plus vite, peut marquer par une note où se trouve un élément à l’écran, et s’arrête par deux appuis sur Échap ou un mouvement de souris.",
          "Selon la politique de confidentialité, il demande les autorisations macOS Micro, Reconnaissance vocale, Accessibilité et Enregistrement de l’écran. Le site montre des exemples comme ouvrir Safari, chercher sur YouTube, lancer la première vidéo et placer une fenêtre sur la moitié gauche."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer Vegaflow",
        "numberedItems": [
          "Téléchargez l’appli Mac sur [vegaflow.dev/download](https://vegaflow.dev/download).",
          "Installez-la et connectez-vous avec un compte Vegaflow.",
          "Autorisez Micro, Reconnaissance vocale, Accessibilité et Enregistrement de l’écran.",
          "Laissez les modèles intégrés se télécharger une fois, au premier besoin.",
          "Appuyez sur Espace, dites la demande et confirmez tout envoi, paiement ou suppression."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "items": [
          "**Mac :** Apple silicon avec macOS 26 ou plus.",
          "**Téléchargement :** le flux de mise à jour indique un fichier d’environ 600 Mo pour la 0.2.11 ; les modèles arrivent ensuite.",
          "**Mémoire :** le site n’indique aucune exigence de RAM."
        ]
      },
      "details": {
        "id": "model-and-data-flow",
        "title": "Modèle et flux de données",
        "content": [
          "**Par défaut, Vegaflow garde toute la boucle sur le Mac : un modèle vocal sur le Mac reconnaît votre voix, l’appli lit la fenêtre au premier plan via l’accessibilité de macOS et un modèle intégré décide de ce qu’il faut faire.** La politique de confidentialité indique que l’audio n’est ni enregistré ni conservé et qu’aucune capture d’écran n’est gardée."
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Voix",
            "Selon le projet": "Reconnue sur le Mac ; l’audio n’est pas enregistré"
          },
          {
            "Élément": "Écran",
            "Selon le projet": "Lu via l’accessibilité de macOS ; aucune capture conservée"
          },
          {
            "Élément": "Modèle intégré",
            "Selon le projet": "Tourne sur le Mac ; téléchargé une fois ; sans clé d’API"
          },
          {
            "Élément": "Modèle plus gros (option)",
            "Selon le projet": "Votre clé d’API : Anthropic, OpenAI, Gemini, DeepSeek et plus"
          },
          {
            "Élément": "Serveur personnel (option)",
            "Selon le projet": "Ollama ou tout serveur compatible OpenAI"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "**Applis et web :** « open Safari », puis « search YouTube for rain sounds ».",
          "**Lecture :** « play the first video » ou « pause ».",
          "**Fenêtres :** « put this window on the left half »."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Une fonction ne marche plus.** Selon la politique, retirer l’une des quatre autorisations désactive les fonctions concernées.",
          "**Désinstaller n’efface pas le journal.** Quittez l’appli et supprimez `~/Library/Application Support/Vegaflow`.",
          "**Un serveur à soi n’est pas toujours privé.** S’il est géré par un tiers, la demande et le texte de l’écran lui sont envoyés, à ses conditions."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon la politique de confidentialité, Vegaflow n’a ni analyse d’usage, ni suivi, ni rapport de plantage, et ne se connecte que pour vous identifier, chercher des mises à jour, télécharger une fois les modèles intégrés et ouvrir les sites demandés.** Ces requêtes révèlent votre adresse IP et la version de l’appli."
        ],
        "items": [
          "La connexion est gérée par Clerk, qui conserve votre adresse e-mail et, si vous vous connectez avec Google ou GitHub, votre nom et votre photo ; vous pouvez supprimer le compte sur la page du compte.",
          "Les vérifications de mise à jour ont lieu toutes les quelques heures auprès du serveur de téléchargement du fabricant sur Google Cloud.",
          "Si vous ajoutez votre propre clé ou serveur, une fois que vous avez fini de parler, votre demande et une description textuelle de l’écran (noms de boutons, titres de fenêtres, texte sélectionné) partent chez ce fournisseur pour les requêtes que Vegaflow juge concernées, selon ses conditions et à vos frais.",
          "Un journal textuel de vos demandes et ce que l’appli apprend de vos applis et pages reste dans son dossier sur votre Mac, limité à quelques mégaoctets ; supprimer l’appli ne l’efface pas.",
          "Selon les conditions, vous êtes responsable de ce que vous demandez, l’appli attend votre accord avant d’envoyer, de payer ou de supprimer, et l’IA peut mal vous entendre ou mal lire l’écran.",
          "La politique et les conditions ne nomment ni société, ni adresse, ni droit applicable, et le logiciel est en code fermé : ces affirmations ne peuvent pas être vérifiées dans le code."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vegaflow face aux alternatives",
        "content": [
          "Ces outils de pilotage de l’ordinateur figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Vegaflow",
            "À choisir si": "Vous voulez un agent vocal propriétaire pour Mac avec modèle intégré sur l’appareil",
            "Prix": "Non indiqué ; propriétaire"
          },
          {
            "Outil": "[localdive](/fr/power-local-llm/localdive-review)",
            "À choisir si": "Vous voulez un agent vocal open source pour Mac, Windows et Linux avec des modèles Ollama",
            "Prix": "Gratuit ; Apache-2.0"
          },
          {
            "Outil": "[Everywhere](/fr/power-local-llm/everywhere-review)",
            "À choisir si": "Vous voulez un agent de bureau open source qui lit votre fenêtre active quand on l’appelle",
            "Prix": "Gratuit ; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Vegaflow est-il gratuit ?",
            "a": "Le site n’indique ni prix ni offre payante, et les conditions d’utilisation décrivent une licence personnelle pour une appli propriétaire. Un compte est nécessaire, et les coûts de votre propre clé d’API relèvent de ce fournisseur."
          },
          {
            "q": "De quel Mac ai-je besoin ?",
            "a": "Le site indique macOS 26 ou plus récent et Apple silicon ; il ne donne aucune exigence de mémoire. Le modèle intégré est téléchargé une fois, la première fois qu’il est nécessaire."
          },
          {
            "q": "Vegaflow envoie-t-il mon écran dans le cloud ?",
            "a": "Selon la politique de confidentialité, pas par défaut : il lit l’écran sur le Mac et ne conserve aucune capture. Ce n’est que si vous ajoutez votre propre clé ou serveur que votre demande et une description textuelle de l’écran sont envoyées à ce fournisseur."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Vegaflow convient aux utilisateurs de Mac sur Apple silicon avec macOS 26 qui veulent piloter des applis à la voix avec un modèle sur l’appareil et acceptent un compte et un logiciel en code fermé.",
          "Les réserves : il ne fonctionne que sur les Mac avec macOS 26 et Apple silicon, il est en code fermé sans prix, société ni droit applicable indiqués, il demande de larges autorisations dont Accessibilité et Enregistrement de l’écran, il peut se tromper selon ses propres conditions."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Vegaflow](https://vegaflow.dev) — description du produit, résumé de confidentialité et configuration requise.",
          "[Politique de confidentialité](https://vegaflow.dev/privacy) — ce qui reste sur le Mac et ce qui en sort, datée du 18 décembre 2026.",
          "[Conditions d’utilisation](https://vegaflow.dev/terms) — conditions de licence, de compte, de sécurité et de responsabilité, datées du 18 décembre 2026.",
          "[Flux de mises à jour](https://storage.googleapis.com/vegaflow-releases/mac/latest-mac.yml) — version 0.2.11 et sa date de publication."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de localdive](/fr/power-local-llm/localdive-review) — un agent vocal open source.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/vegaflow-review-hero-ja.webp",
    "title": "Vegaflowレビュー：スペースを押してMacに任せる",
    "seoTitle": "Vegaflowレビュー：スペースを押してMacに任せる",
    "intro": "Vegaflowは、Mac向けの音声エージェントです。スペースキーを押して頼みたいことを話すと、アプリを開き、クリックし、入力し、検索してくれます。公式サイトによると、音声認識、画面の読み取り、内蔵モデルはすべてMac上で動作し、テレメトリはなく、より大きなモデルを使うには自分のAPIキーまたはサーバーが必要です。Apple siliconのmacOS 26以降向けのクローズドソースのソフトウェアです。このレビューでは、モデル、データの流れ、制約を確認します。",
    "metaDescription": "VegaflowはMac向け音声エージェントです。スペースキーを押して用件を話すと、内蔵のオンデバイスモデルでアプリを開き、クリックや入力を行います。公式サイトによるとテレメトリはありません。",
    "twitterDescription": "VegaflowはMac向け音声エージェントです。スペースキーを押して用件を話すと、内蔵のオンデバイスモデルでアプリを開き、クリックや入力を行います。公式サイトによるとテレメトリはありません。",
    "audience": "Apple siliconでmacOS 26を使うMacユーザーで、オンデバイスモデルで音声操作したく、Macに残るもの、アカウントが必要な点、クローズドソースである点を知りたい方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vegaflow review",
    "targetKeywords": [
      "vegaflow レビュー",
      "vegaflow mac 音声エージェント",
      "mac 音声操作 オンデバイスAI",
      "プライベート 音声エージェント macos",
      "vegaflow プライバシー"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VegaflowならMacを声で操作できます。スペースキーを押して話すと、アプリを開き、クリック、入力、検索を行います。公式サイトによると内蔵モデルはMac上で動き、APIキーは不要です。** Apple silicon搭載でmacOS 26以降と、Vegaflowアカウントが必要です。クローズドソースで、価格の記載はありません。",
    "quickAnswerTop": {
      "ja": {
        "question": "VegaflowはAIモデルをMac上で動かしますか？",
        "answer": "既定ではそうです（公式サイトとプライバシーポリシーによる）。音声はMac上で認識され、画面はMac上で読み取られ、内蔵モデルもMac上で動き、最初に必要になったときに一度だけダウンロードされます。ポリシーによると、Vegaflowに独自のクラウドAIはなく、より大きなモデルは自分のキーまたはサーバーを追加した場合にのみ使われます。",
        "bullets": [
          "クローズドソースで、所有または管理するMac向けの個人ライセンス、アカウントが必要です。",
          "サイトにはmacOS 26以降とApple siliconとあり、価格や有料プランの記載はありません。",
          "確認した最新バージョン：0.2.11（2026年12月21日公開）。"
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
        "label": "Vegaflowの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-vegaflow"
      },
      {
        "label": "Vegaflowのセットアップ手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "エディションとAI",
        "anchor": "model-and-data-flow"
      },
      {
        "label": "活用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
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
            "text": "Vegaflowは、スペースキーを押して話すと、オンデバイスモデルでアプリを開き、クリックし、入力し、検索する、クローズドソースのMac用音声エージェントです。"
          },
          {
            "type": "plain-terms",
            "text": "スペースキーを押して、サイトで検索するなどの依頼を話します。Vegaflowはmacのアクセシビリティ経由で最前面のアプリを読み取り、内蔵モデルで手順を選んで実行します。送信、支払い、削除の前には確認し、Escを2回押すかマウスを動かすと止まります。"
          }
        ],
        "items": [
          "Apple siliconのmacOS 26以降向けの音声エージェント。クローズドソース、個人ライセンス、アカウント必須で、サイトに価格の記載はありません。",
          "公式サイトとプライバシーポリシーによると、音声認識、画面の読み取り、内蔵モデルはMac上で動作し、テレメトリ、分析、クラッシュレポートはありません。",
          "より大きなモデルは任意で、自分のAPIキー（Anthropic、OpenAI、Gemini、DeepSeekなど）またはOllamaかOpenAI互換サーバーを使います。必要とVegaflowが判断したリクエストだけが、画面のテキスト説明とともに送られます。",
          "あなたに代わってアプリを操作します。送信、支払い、削除の前には確認し、利用規約はAIが聞き間違えたり画面を読み違えたりすることがあり、ミスが高くつく場面ではそれだけに頼らないよう注意しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "公式サイト、プライバシーポリシー、利用規約、更新フィードに基づきます。PromptQuorumはVegaflowをインストールも検証もしていません。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Vegaflowを入手する",
        "content": [
          "**Vegaflowは公式サイトからダウンロードし、サインインします。** サイトでは、Apple siliconのmacOS 26以降向けのMac用ダウンロードが提供され、フッターによるとAppleの公証を受けています。利用規約によるとアカウントが必要で、アカウントはアカウントプロバイダーのClerkが扱います。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[vegaflow.dev](https://vegaflow.dev)"
          },
          {
            "項目": "デスクトップ版",
            "リンク": "[デスクトップ版](https://vegaflow.dev/download)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://vegaflow.dev/terms)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://vegaflow.dev/privacy)"
          }
        ],
        "note": "利用規約は、所有または管理するMac向けの個人的、非独占的、譲渡不可のライセンスを付与し、Vegaflowを独自（プロプライエタリ）ソフトウェアとしています。サイトに価格や有料プランの記載はありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Vegaflow"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Vegaflow": "0.2.11"
          },
          {
            "項目": "公開日",
            "Vegaflow": "2026年12月21日"
          },
          {
            "項目": "最終更新",
            "Vegaflow": "アップデートフィード 2026年12月21日"
          },
          {
            "項目": "ライセンス",
            "Vegaflow": "プロプライエタリ（クローズドソース）"
          },
          {
            "項目": "プラットフォーム",
            "Vegaflow": "macOS 26以降（Apple silicon）"
          },
          {
            "項目": "価格",
            "Vegaflow": "サイトに記載なし"
          },
          {
            "項目": "作者",
            "Vegaflow": "Vegaflow"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vegaflow",
        "title": "Vegaflowでできること",
        "content": [
          "**Vegaflowは、Mac向けのハンズフリーの音声エージェントで、スペースキーを押して話すと、クリック、入力、スクロール、検索を代わりに行います。** 公式サイトによると、使うアプリやページを学習して速くなり、画面上の場所をメモで示すこともでき、Escを2回押すかマウスを動かすと止められます。",
          "プライバシーポリシーによると、macOSの権限としてマイク、音声認識、アクセシビリティ、画面収録が必要です。サイトには、Safariを開く、YouTubeで検索する、最初の動画を再生する、ウィンドウを左半分に置く、といった例が載っています。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Vegaflowのセットアップ手順",
        "numberedItems": [
          "[vegaflow.dev/download](https://vegaflow.dev/download)からMac版を入手します。",
          "インストールしてVegaflowアカウントでサインインします。",
          "マイク、音声認識、アクセシビリティ、画面収録を許可します。",
          "内蔵モデルは初回に一度だけダウンロードされます。",
          "スペースキーを押して依頼を話し、送信・支払い・削除は確認します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "items": [
          "**Mac：** Apple silicon搭載でmacOS 26以降。",
          "**ダウンロード：** 更新フィードでは0.2.11のファイルは約600 MBです。モデルは後で取得します。",
          "**メモリ：** 公式サイトにRAM要件の記載はありません。"
        ]
      },
      "details": {
        "id": "model-and-data-flow",
        "title": "モデルとデータの流れ",
        "content": [
          "**既定では、Vegaflowはすべての処理をMac上で完結させます。Mac上の音声モデルが声を認識し、アプリがmacOSのアクセシビリティ経由で最前面のウィンドウを読み取り、内蔵モデルが何をするかを決めます。** プライバシーポリシーによると、音声は録音も保存もされず、スクリーンショットも保持されません。"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "音声",
            "プロジェクトの説明": "Mac上で認識。音声は保存されない"
          },
          {
            "項目": "画面",
            "プロジェクトの説明": "macOSのアクセシビリティ経由で読み取り。スクリーンショットは保持されない"
          },
          {
            "項目": "内蔵モデル",
            "プロジェクトの説明": "Mac上で動作。一度だけダウンロード。APIキー不要"
          },
          {
            "項目": "より大きなモデル（任意）",
            "プロジェクトの説明": "自分のAPIキー：Anthropic、OpenAI、Gemini、DeepSeekなど"
          },
          {
            "項目": "自前のサーバー（任意）",
            "プロジェクトの説明": "Ollamaまたは任意のOpenAI互換サーバー"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "活用例",
        "items": [
          "**アプリとウェブ：** 「open Safari」、続けて「search YouTube for rain sounds」。",
          "**再生：** 「play the first video」や「pause」。",
          "**ウィンドウ：** 「put this window on the left half」。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**機能が動かなくなる。** ポリシーによると、4つのMac権限のいずれかをオフにすると関連機能が止まります。",
          "**アンインストールではログは消えない。** アプリを終了して`~/Library/Application Support/Vegaflow`を削除します。",
          "**自前サーバーが常に非公開とは限らない。** 他者が運営するサーバーには依頼と画面の文章が送られ、その規約が適用されます。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プライバシーポリシーによると、Vegaflowには分析、トラッキング、クラッシュレポートがなく、サインイン、アップデート確認、内蔵モデルの初回ダウンロード、依頼したサイトを開くときだけオンラインになります。** これらのリクエストでは、IPアドレスとアプリのバージョンが相手に見えます。"
        ],
        "items": [
          "サインインはClerkが扱い、メールアドレスを保持し、GoogleまたはGitHubでサインインした場合は名前とプロフィール画像も保持します。アカウントはアカウントページで削除できます。",
          "アップデートの確認は、数時間ごとにGoogle Cloud上の提供元のダウンロードサーバーに対して行われます。",
          "自分のキーまたはサーバーを追加すると、話し終えた後に、Vegaflowが必要と判断したリクエストについて、リクエストと画面のテキスト説明（ボタン名、ウィンドウタイトル、選択テキスト）が、そのプロバイダーの規約に従い自己負担でそのプロバイダーに送られます。",
          "依頼のテキストログと、アプリが使用アプリやページについて学習した内容は、Mac上のアプリ専用フォルダーに数MBを上限として保存されます。アプリを削除してもログは消えません。",
          "利用規約によると、依頼内容の責任は利用者にあり、送信、支払い、削除の前には確認があり、AIは聞き間違いや画面の読み違いをすることがあります。",
          "ポリシーと規約には会社名、住所、準拠法の記載がなく、ソフトウェアはクローズドソースのため、これらの記述をコードで確認することはできません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vegaflowと他のツールの比較",
        "content": [
          "次のコンピューター操作ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Vegaflow",
            "こんなときに": "内蔵のオンデバイスモデルを備えたプロプライエタリなMac用音声エージェントがほしいとき",
            "価格": "記載なし、プロプライエタリ"
          },
          {
            "ツール": "[localdive](/ja/power-local-llm/localdive-review)",
            "こんなときに": "Ollamaのモデルで動く、Mac・Windows・Linux向けのオープンソース音声エージェントがほしいとき",
            "価格": "無料、Apache-2.0"
          },
          {
            "ツール": "[Everywhere](/ja/power-local-llm/everywhere-review)",
            "こんなときに": "呼び出したときにアクティブなウィンドウを読み取るオープンソースのデスクトップエージェントがほしいとき",
            "価格": "無料、AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Vegaflowは無料ですか？",
            "a": "サイトに価格や有料プランの記載はなく、利用規約はプロプライエタリアプリの個人ライセンスを定めています。アカウントが必要で、自分のAPIキーの費用はそのプロバイダーとの間の問題です。"
          },
          {
            "q": "どのMacが必要ですか？",
            "a": "サイトにはmacOS 26以降とApple siliconとあり、メモリ要件の記載はありません。内蔵モデルは最初に必要になったときに一度だけダウンロードされます。"
          },
          {
            "q": "Vegaflowは画面をクラウドに送りますか？",
            "a": "プライバシーポリシーによると、既定では送りません。画面はMac上で読み取られ、スクリーンショットは保持されません。自分のキーまたはサーバーを追加した場合にのみ、リクエストと画面のテキスト説明がそのプロバイダーに送られます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Vegaflowは、Apple siliconとmacOS 26のMacで、オンデバイスモデルによる音声操作を試したく、アカウントとクローズドソースのソフトウェアを受け入れられる方に向いています。",
          "留意点：macOS 26とApple siliconのMacでしか動かないこと、クローズドソースで価格、会社、準拠法の記載がないこと、アクセシビリティや画面収録を含む広い権限が必要なこと、自らの規約でもミスがあり得るとしていることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Vegaflow公式サイト](https://vegaflow.dev) — 製品説明、プライバシーの概要、動作環境。",
          "[プライバシーポリシー](https://vegaflow.dev/privacy) — Macに残るものと外に出るもの。2026年12月18日付。",
          "[利用規約](https://vegaflow.dev/terms) — ライセンス、アカウント、安全、責任に関する規約。2026年12月18日付。",
          "[アップデートフィード](https://storage.googleapis.com/vegaflow-releases/mac/latest-mac.yml) — バージョン0.2.11とその公開日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[localdiveレビュー](/ja/power-local-llm/localdive-review) — オープンソースの音声エージェント。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/vegaflow-review-hero-zh.webp",
    "title": "Vegaflow 评测：按空格键，让 Mac 完成任务",
    "seoTitle": "Vegaflow 评测：按空格键，让 Mac 完成任务",
    "intro": "Vegaflow 是一款 Mac 语音智能体：按下空格键，说出你想做的事，它就会为你打开应用、点击、输入和搜索。据其官网介绍，语音识别、屏幕读取和内置模型都在你的 Mac 上运行，没有遥测；更大的可选模型需要你自己的 API 密钥或服务器。它是面向 Apple silicon、macOS 26 或更高版本的闭源软件。本文评测涵盖模型、数据流向和限制。",
    "metaDescription": "Vegaflow 是 Mac 语音智能体：按下空格键说出任务，内置的设备端模型会打开应用、点击和输入；官网称没有遥测。本文介绍要求、设置、数据流向和常见问题。",
    "twitterDescription": "Vegaflow 是 Mac 语音智能体：按下空格键说出任务，内置的设备端模型会打开应用、点击和输入；官网称没有遥测。本文介绍要求、设置、数据流向和常见问题。",
    "audience": "使用 Apple silicon 和 macOS 26 的 Mac 用户，想用设备端模型通过语音控制应用，并需要了解哪些数据留在 Mac、哪些需要账号、哪些是闭源。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vegaflow review",
    "targetKeywords": [
      "vegaflow 评测",
      "vegaflow mac 语音智能体",
      "mac 语音控制 设备端 AI",
      "私密语音智能体 macos",
      "vegaflow 隐私"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vegaflow 让你用语音操作 Mac：按下空格键说出需求，它会打开应用、点击、输入和搜索；官网称内置模型在 Mac 上运行，无需 API 密钥。** 需要搭载 Apple 芯片的 macOS 26 或更高版本以及 Vegaflow 账号；软件闭源，官网未标价格。",
    "quickAnswerTop": {
      "zh": {
        "question": "Vegaflow 在 Mac 上运行它的 AI 模型吗？",
        "answer": "默认是的（据官网和隐私政策）：语音在 Mac 上识别，屏幕在 Mac 上读取，内置模型也在 Mac 上运行，并在首次需要时下载一次。政策称 Vegaflow 自身没有云端 AI；只有你添加自己的密钥或服务器时才会用到更大的模型。",
        "bullets": [
          "闭源；对你拥有或控制的 Mac 提供个人许可；需要账号。",
          "官网注明 macOS 26 或更高版本和 Apple silicon；未给出价格或付费方案。",
          "已读取的最新版本：0.2.11，发布于 2026年12月21日。"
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
        "label": "获取 Vegaflow",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能概览",
        "anchor": "what-is-vegaflow"
      },
      {
        "label": "如何设置 Vegaflow",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "版本与 AI",
        "anchor": "model-and-data-flow"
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
            "text": "Vegaflow 是一款闭源的 Mac 语音智能体，按下空格键并说话后，用设备端模型打开应用、点击、输入和搜索。"
          },
          {
            "type": "plain-terms",
            "text": "你按下空格键，说出请求，例如在某个网站上搜索。Vegaflow 通过 macOS 辅助功能读取前台应用，用内置模型选择步骤并执行；发送、付款或删除前会先询问，连按两次 Esc 或移动鼠标即可停止。"
          }
        ],
        "items": [
          "面向 Apple silicon 上 macOS 26 或更高版本的语音智能体；闭源，个人许可，需要账号，官网未给出价格。",
          "据官网和隐私政策，语音识别、屏幕读取和内置模型都在你的 Mac 上运行，没有遥测、分析或崩溃报告。",
          "更大的可选模型使用你自己的 API 密钥（Anthropic、OpenAI、Gemini、DeepSeek 等）或 Ollama、OpenAI 兼容服务器；只有 Vegaflow 判断需要的请求才会连同屏幕的文字描述一起发送。",
          "它会代你操作应用：发送、付款或删除前会先询问，条款提醒 AI 可能听错或看错屏幕，出错代价高时不要只依赖它。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据官网、隐私政策、服务条款和更新源撰写。PromptQuorum 未安装或测试 Vegaflow。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Vegaflow",
        "content": [
          "**从官网下载 Vegaflow 并登录。** 官网提供面向 Apple silicon 上 macOS 26 或更高版本的 Mac 下载，页脚称已通过 Apple 公证。使用条款说明需要账号，由账号服务商 Clerk 处理。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[vegaflow.dev](https://vegaflow.dev)"
          },
          {
            "项目": "桌面版下载",
            "链接": "[桌面版下载](https://vegaflow.dev/download)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://vegaflow.dev/terms)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://vegaflow.dev/privacy)"
          }
        ],
        "note": "使用条款授予对你拥有或控制的 Mac 的个人、非独占、不可转让许可，并称 Vegaflow 为专有软件。官网未给出价格或付费方案。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Vegaflow"
        ],
        "rows": [
          {
            "项目": "版本",
            "Vegaflow": "0.2.11"
          },
          {
            "项目": "发布日期",
            "Vegaflow": "2026年12月21日"
          },
          {
            "项目": "最近更新",
            "Vegaflow": "更新源 2026年12月21日"
          },
          {
            "项目": "许可证",
            "Vegaflow": "专有（闭源）"
          },
          {
            "项目": "平台",
            "Vegaflow": "macOS 26 或更高版本（Apple silicon）"
          },
          {
            "项目": "价格",
            "Vegaflow": "官网未说明"
          },
          {
            "项目": "作者",
            "Vegaflow": "Vegaflow"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vegaflow",
        "title": "Vegaflow 的功能",
        "content": [
          "**Vegaflow 是一款免手动的 Mac 语音智能体：按下空格键，说出想做的事，它就会为你点击、输入、滚动和搜索。** 据官网介绍，它还会学习你使用的应用和页面以提高速度，可以用便签标出屏幕上某样东西的位置，并可连按两次 Esc 或移动鼠标来停止。",
          "据隐私政策，它需要 macOS 的麦克风、语音识别、辅助功能和屏幕录制权限。官网展示的示例包括打开 Safari、在 YouTube 上搜索、播放第一个视频，以及把窗口放在左半边。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何设置 Vegaflow",
        "numberedItems": [
          "从 [vegaflow.dev/download](https://vegaflow.dev/download) 下载 Mac 应用。",
          "安装后用 Vegaflow 账号登录。",
          "授予麦克风、语音识别、辅助功能和屏幕录制权限。",
          "首次需要时内置模型会下载一次。",
          "按空格键说出请求，并确认任何发送、付款或删除操作。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**Mac：** Apple 芯片，macOS 26 或更高。",
          "**下载：** 更新源显示 0.2.11 安装文件约 600 MB，模型之后下载。",
          "**内存：** 官网未写明内存要求。"
        ]
      },
      "details": {
        "id": "model-and-data-flow",
        "title": "模型与数据流向",
        "content": [
          "**默认情况下，Vegaflow 把整个流程都留在 Mac 上：Mac 上的语音模型识别你的声音，应用通过 macOS 辅助功能读取前台窗口，内置模型决定要做什么。** 隐私政策称音频既不录制也不保存，也不保留截图。"
        ],
        "columns": [
          "项目",
          "项目的说法"
        ],
        "rows": [
          {
            "项目": "语音",
            "项目的说法": "在 Mac 上识别；音频不保存"
          },
          {
            "项目": "屏幕",
            "项目的说法": "通过 macOS 辅助功能读取；不保留截图"
          },
          {
            "项目": "内置模型",
            "项目的说法": "在 Mac 上运行；下载一次；无需 API 密钥"
          },
          {
            "项目": "更大的模型（可选）",
            "项目的说法": "你自己的 API 密钥：Anthropic、OpenAI、Gemini、DeepSeek 等"
          },
          {
            "项目": "自有服务器（可选）",
            "项目的说法": "Ollama 或任何 OpenAI 兼容服务器"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**应用与网页：** “open Safari”，然后“search YouTube for rain sounds”。",
          "**播放：** “play the first video”或“pause”。",
          "**窗口：** “put this window on the left half”。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**某项功能失效。** 隐私政策称关闭四项 Mac 权限之一会停用相关功能。",
          "**卸载不会清除日志。** 请退出应用并删除 `~/Library/Application Support/Vegaflow`。",
          "**自有服务器未必私密。** 若由他人运行，请求和屏幕文字会发往该服务器，适用其条款。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据隐私政策，Vegaflow 没有分析、跟踪或崩溃报告，只在登录、检查更新、一次性下载内置模型以及打开你要求的网站时联网。** 这些请求会暴露你的 IP 地址和应用版本。"
        ],
        "items": [
          "登录由 Clerk 处理，它保存你的电子邮件地址；如果用 Google 或 GitHub 登录，还会保存姓名和头像；你可以在账号页面删除账号。",
          "每隔几小时会向开发方位于 Google Cloud 的下载服务器检查一次更新。",
          "如果你添加了自己的密钥或服务器，在你说完话之后，Vegaflow 判断需要的请求会连同屏幕的文字描述（按钮名称、窗口标题、所选文字）发送给该提供方，适用其条款，费用由你承担。",
          "你的请求文字日志以及应用对你所用应用和页面的学习内容保存在 Mac 上它自己的文件夹中，上限为几兆字节；仅删除应用不会清除这些数据。",
          "据使用条款，你要对自己的请求负责，发送、付款或删除前它会等待你的确认，AI 可能听错你的话或看错屏幕。",
          "政策和条款没有写明公司、地址或适用法律，软件又是闭源的，因此这些说法无法在代码中核实。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vegaflow 与其他工具对比",
        "content": [
          "以下电脑操作工具同样收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合选它的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Vegaflow",
            "适合选它的情况": "想要内置设备端模型的专有 Mac 语音智能体",
            "价格": "未说明；专有"
          },
          {
            "工具": "[localdive](/zh/power-local-llm/localdive-review)",
            "适合选它的情况": "想要适用于 Mac、Windows 和 Linux、使用 Ollama 模型的开源语音智能体",
            "价格": "免费；Apache-2.0"
          },
          {
            "工具": "[Everywhere](/zh/power-local-llm/everywhere-review)",
            "适合选它的情况": "想要唤出时读取当前活动窗口的开源桌面智能体",
            "价格": "免费；AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Vegaflow 免费吗？",
            "a": "官网没有给出价格或付费方案，使用条款描述的是专有应用的个人许可。需要账号，你自己的 API 密钥产生的费用由你与该提供方结算。"
          },
          {
            "q": "需要什么样的 Mac？",
            "a": "官网注明 macOS 26 或更高版本和 Apple silicon，没有给出内存要求。内置模型在首次需要时下载一次。"
          },
          {
            "q": "Vegaflow 会把我的屏幕发到云端吗？",
            "a": "据隐私政策，默认不会：它在 Mac 上读取屏幕，不保留截图。只有当你添加自己的密钥或服务器时，请求和屏幕的文字描述才会发送给该提供方。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Vegaflow 适合使用 Apple silicon 和 macOS 26 的 Mac 用户，想用设备端模型通过语音控制应用，并且接受账号和闭源软件。",
          "需要留意：它只能在 macOS 26 和 Apple silicon 的 Mac 上运行；它是闭源的，没有给出价格、公司或适用法律；它需要包括辅助功能和屏幕录制在内的广泛权限；按其自身条款它可能出错。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Vegaflow 官网](https://vegaflow.dev) — 产品介绍、隐私概述和系统要求。",
          "[隐私政策](https://vegaflow.dev/privacy) — 哪些留在 Mac 上、哪些会离开，更新于 2026 年 12 月 18 日。",
          "[使用条款](https://vegaflow.dev/terms) — 许可、账号、安全和责任条款，更新于 2026 年 12 月 18 日。",
          "[更新源](https://storage.googleapis.com/vegaflow-releases/mac/latest-mac.yml) — 版本 0.2.11 及其发布日期。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[localdive 评测](/zh/power-local-llm/localdive-review) — 一款开源语音智能体。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/vegaflow-review-hero-pt.webp",
    "title": "Vegaflow Review: aperte Espaço e o Mac faz a tarefa",
    "seoTitle": "Vegaflow Review: aperte Espaço e o Mac faz a tarefa",
    "intro": "O Vegaflow é um agente de voz para Mac: você pressiona a barra de espaço, diz o que quer e ele abre apps, clica, digita e pesquisa por você. Segundo o site, o reconhecimento de voz, a leitura da tela e o modelo integrado rodam no seu Mac, não há telemetria e um modelo maior opcional exige sua própria chave de API ou servidor. É um software proprietário para macOS 26 ou mais recente em Apple silicon. Esta análise cobre o modelo, o fluxo de dados e os limites.",
    "metaDescription": "Vegaflow é um agente de voz para Mac: aperte Espaço, diga a tarefa e ele abre apps, clica e digita com um modelo integrado no próprio aparelho.",
    "twitterDescription": "Vegaflow é um agente de voz para Mac: aperte Espaço, diga a tarefa e ele abre apps, clica e digita com um modelo integrado no próprio aparelho.",
    "audience": "Usuários de Mac com Apple silicon e macOS 26 que querem controlar apps por voz com um modelo no dispositivo e precisam saber o que fica no Mac, o que exige conta e o que é código fechado.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vegaflow review",
    "targetKeywords": [
      "análise vegaflow",
      "vegaflow agente de voz mac",
      "controle por voz mac ia no dispositivo",
      "agente de voz privado macos",
      "vegaflow privacidade"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Com o Vegaflow você controla o Mac pela voz: aperte Espaço, diga o que quer e ele abre apps, clica, digita e pesquisa, com um modelo integrado que, segundo o site, roda no Mac sem chave de API.** Exige macOS 26 ou superior em Apple silicon e uma conta Vegaflow; o código é fechado e o site não informa preço.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Vegaflow executa seu modelo de IA no Mac?",
        "answer": "Sim, por padrão, segundo o site e a política de privacidade: a voz é reconhecida no Mac, a tela é lida no Mac e o modelo integrado roda no Mac; ele é baixado uma vez, na primeira vez em que é necessário. A política diz que o Vegaflow não tem IA própria na nuvem; um modelo maior só é usado se você adicionar sua própria chave ou servidor.",
        "bullets": [
          "Código fechado; licença pessoal para Macs que você possui ou controla; conta obrigatória.",
          "O site informa macOS 26 ou mais recente e Apple silicon; não há preço nem plano pago informado.",
          "Última versão lida: 0.2.11, publicada em 21 de dezembro de 2026."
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
        "label": "Obter o Vegaflow",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-vegaflow"
      },
      {
        "label": "Como configurar o Vegaflow",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Edições e IA",
        "anchor": "model-and-data-flow"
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
            "text": "O Vegaflow é um agente de voz de código fechado para Mac que usa um modelo no dispositivo para abrir apps, clicar, digitar e pesquisar quando você pressiona a barra de espaço e fala."
          },
          {
            "type": "plain-terms",
            "text": "Você pressiona a barra de espaço e diz um pedido, como pesquisar em um site. O Vegaflow lê o app em primeiro plano pela acessibilidade do macOS, escolhe os passos com o modelo integrado e os executa; ele pergunta antes de enviar, pagar ou apagar, e pressionar Esc duas vezes ou mover o mouse o interrompe."
          }
        ],
        "items": [
          "Agente de voz para macOS 26 ou mais recente em Apple silicon; código fechado, licença pessoal, conta obrigatória e nenhum preço informado no site.",
          "Segundo o site e a política de privacidade, o reconhecimento de voz, a leitura da tela e o modelo integrado rodam no seu Mac, sem telemetria, análises ou relatórios de falhas.",
          "Um modelo maior opcional usa sua própria chave de API (Anthropic, OpenAI, Gemini, DeepSeek e outros) ou um servidor Ollama ou compatível com OpenAI; só os pedidos que o Vegaflow considera necessários são enviados, com uma descrição em texto da sua tela.",
          "Ele controla apps em seu nome: pergunta antes de enviar, pagar ou apagar, e os termos alertam que a IA pode ouvir mal ou ler mal a tela e que não se deve confiar só nela quando um erro sai caro."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no site, na política de privacidade, nos termos e no canal de atualização. A PromptQuorum não instalou nem testou o Vegaflow."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Vegaflow",
        "content": [
          "**Baixe o Vegaflow no site e faça login.** O site oferece um download para Mac com macOS 26 ou mais recente em Apple silicon, notarizado pela Apple segundo o rodapé. Os termos de uso dizem que é preciso uma conta, gerenciada pelo provedor de contas Clerk."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[vegaflow.dev](https://vegaflow.dev)"
          },
          {
            "Item": "Download para desktop",
            "Link": "[Download para desktop](https://vegaflow.dev/download)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://vegaflow.dev/terms)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://vegaflow.dev/privacy)"
          }
        ],
        "note": "Os termos de uso concedem uma licença pessoal, não exclusiva e intransferível para Macs que você possui ou controla e chamam o Vegaflow de software proprietário. O site não informa preço nem plano pago."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Vegaflow"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Vegaflow": "0.2.11"
          },
          {
            "Atributo": "Publicada em",
            "Vegaflow": "21 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Vegaflow": "Feed de atualizações 21 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Vegaflow": "Proprietária (código fechado)"
          },
          {
            "Atributo": "Plataforma",
            "Vegaflow": "macOS 26 ou mais recente (Apple silicon)"
          },
          {
            "Atributo": "Preço",
            "Vegaflow": "Não informado no site"
          },
          {
            "Atributo": "Autor",
            "Vegaflow": "Vegaflow"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vegaflow",
        "title": "O que o Vegaflow faz",
        "content": [
          "**O Vegaflow é um agente de voz com as mãos livres para Mac: você pressiona a barra de espaço, diz o que quer e ele clica, digita, rola e pesquisa por você.** Segundo o site, ele também aprende os apps e as páginas que você usa para ficar mais rápido, pode marcar com uma nota onde algo está na tela e é interrompido com Esc duas vezes ou movendo o mouse.",
          "Segundo a política de privacidade, ele precisa das permissões do macOS Microfone, Reconhecimento de Fala, Acessibilidade e Gravação de Tela. O site mostra exemplos como abrir o Safari, pesquisar no YouTube, reproduzir o primeiro vídeo e colocar uma janela na metade esquerda."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o Vegaflow",
        "numberedItems": [
          "Baixe o app para Mac em [vegaflow.dev/download](https://vegaflow.dev/download).",
          "Instale e entre com uma conta Vegaflow.",
          "Permita Microfone, Reconhecimento de Fala, Acessibilidade e Gravação de Tela.",
          "Deixe os modelos integrados baixarem uma vez, no primeiro uso.",
          "Aperte Espaço, diga o pedido e confirme o que enviar, pagar ou apagar."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Mac:** Apple silicon com macOS 26 ou superior.",
          "**Download:** o canal de atualização lista um arquivo de cerca de 600 MB para a 0.2.11; os modelos vêm depois.",
          "**Memória:** o site não informa requisito de RAM."
        ]
      },
      "details": {
        "id": "model-and-data-flow",
        "title": "Modelo e fluxo de dados",
        "content": [
          "**Por padrão, o Vegaflow mantém todo o ciclo no Mac: um modelo de voz no Mac reconhece sua voz, o app lê a janela em primeiro plano pela acessibilidade do macOS e um modelo integrado decide o que fazer.** A política de privacidade diz que o áudio não é gravado nem guardado e que nenhuma captura de tela é mantida."
        ],
        "columns": [
          "Item",
          "O que o projeto diz"
        ],
        "rows": [
          {
            "Item": "Voz",
            "O que o projeto diz": "Reconhecida no Mac; o áudio não é salvo"
          },
          {
            "Item": "Tela",
            "O que o projeto diz": "Lida pela acessibilidade do macOS; sem capturas guardadas"
          },
          {
            "Item": "Modelo integrado",
            "O que o projeto diz": "Roda no Mac; baixado uma vez; sem chave de API"
          },
          {
            "Item": "Modelo maior (opcional)",
            "O que o projeto diz": "Sua chave de API: Anthropic, OpenAI, Gemini, DeepSeek e mais"
          },
          {
            "Item": "Servidor próprio (opcional)",
            "O que o projeto diz": "Ollama ou qualquer servidor compatível com OpenAI"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Apps e web:** “open Safari” e depois “search YouTube for rain sounds”.",
          "**Reprodução:** “play the first video” ou “pause”.",
          "**Janelas:** “put this window on the left half”."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Um recurso para de funcionar.** Segundo a política, desativar uma das quatro permissões desliga os recursos que dependem dela.",
          "**Desinstalar não apaga o registro.** Feche o app e remova `~/Library/Application Support/Vegaflow`.",
          "**Servidor próprio nem sempre é privado.** Se outra pessoa o opera, o pedido e o texto da tela vão para lá, sob os termos dela."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a política de privacidade, o Vegaflow não tem análises, rastreamento nem relatórios de falhas e só se conecta para fazer login, verificar atualizações, baixar uma vez os modelos integrados e abrir os sites que você pede.** Essas requisições mostram seu endereço IP e a versão do app."
        ],
        "items": [
          "O login é feito pela Clerk, que guarda seu e-mail e, se você entra com Google ou GitHub, seu nome e foto; você pode apagar a conta na página da conta.",
          "As verificações de atualização ocorrem a cada poucas horas no servidor de downloads do fabricante, no Google Cloud.",
          "Se você adicionar sua própria chave ou servidor, depois que você termina de falar seu pedido e uma descrição em texto da tela (nomes de botões, títulos de janelas, texto selecionado) vão para esse provedor, só nos pedidos que o Vegaflow decide que precisam, sob os termos dele e por sua conta.",
          "Um registro em texto dos seus pedidos e o que o app aprende sobre seus apps e páginas ficam na própria pasta no seu Mac, limitados a alguns megabytes; remover o app não os apaga.",
          "Segundo os termos, você é responsável pelo que pede, o app espera seu OK antes de enviar, pagar ou apagar, e a IA pode ouvir mal ou ler mal a tela.",
          "A política e os termos não citam empresa, endereço nem lei aplicável, e o software é de código fechado, então essas afirmações não podem ser verificadas no código."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vegaflow frente às alternativas",
        "content": [
          "Estas ferramentas de uso do computador também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Vegaflow",
            "Escolha quando": "Você quer um agente de voz proprietário para Mac com modelo integrado no dispositivo",
            "Preço": "Não informado; proprietário"
          },
          {
            "Ferramenta": "[localdive](/pt/power-local-llm/localdive-review)",
            "Escolha quando": "Você quer um agente de voz open source para Mac, Windows e Linux com modelos do Ollama",
            "Preço": "Grátis; Apache-2.0"
          },
          {
            "Ferramenta": "[Everywhere](/pt/power-local-llm/everywhere-review)",
            "Escolha quando": "Você quer um agente de desktop open source que lê a janela ativa quando é chamado",
            "Preço": "Grátis; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Vegaflow é gratuito?",
            "a": "O site não informa preço nem plano pago, e os termos de uso descrevem uma licença pessoal para um app proprietário. É preciso uma conta, e os custos da sua própria chave de API ficam entre você e esse provedor."
          },
          {
            "q": "De que Mac eu preciso?",
            "a": "O site informa macOS 26 ou mais recente e Apple silicon; não dá requisito de memória. O modelo integrado é baixado uma vez, na primeira vez em que é necessário."
          },
          {
            "q": "O Vegaflow envia minha tela para a nuvem?",
            "a": "Segundo a política de privacidade, não por padrão: ele lê a tela no Mac e não guarda capturas. Só se você adicionar sua própria chave ou servidor, seu pedido e uma descrição em texto da tela são enviados a esse provedor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Vegaflow serve para usuários de Mac com Apple silicon e macOS 26 que querem controlar apps por voz com um modelo no dispositivo e aceitam uma conta e software de código fechado.",
          "As ressalvas: ele só funciona em Macs com macOS 26 e Apple silicon, é de código fechado e sem preço, empresa ou lei aplicável informados, exige permissões amplas, incluindo Acessibilidade e Gravação de Tela e pode errar segundo seus próprios termos."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Vegaflow](https://vegaflow.dev) — descrição do produto, resumo de privacidade e requisitos do sistema.",
          "[Política de privacidade](https://vegaflow.dev/privacy) — o que fica no Mac e o que sai dele, datada de 18 de dezembro de 2026.",
          "[Termos de uso](https://vegaflow.dev/terms) — termos de licença, conta, segurança e responsabilidade, datados de 18 de dezembro de 2026.",
          "[Feed de atualizações](https://storage.googleapis.com/vegaflow-releases/mac/latest-mac.yml) — versão 0.2.11 e sua data de publicação."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do localdive](/pt/power-local-llm/localdive-review) — um agente de voz open source.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/vegaflow-review-hero-ar.webp",
    "title": "مراجعة Vegaflow: اضغط المسافة ودع Mac ينفذ",
    "seoTitle": "مراجعة Vegaflow: اضغط المسافة ودع Mac ينفذ",
    "intro": "Vegaflow وكيل صوتي لأجهزة Mac: تضغط مفتاح المسافة وتقول ما تريد فيفتح التطبيقات وينقر ويكتب ويبحث نيابةً عنك. وبحسب موقعه يعمل التعرف على الصوت وقراءة الشاشة والنموذج المدمج على جهاز Mac لديك، ولا يوجد قياس عن بُعد، ويحتاج النموذج الأكبر الاختياري إلى مفتاح API أو خادم خاص بك. وهو برنامج مغلق المصدر لنظام macOS 26 أو أحدث على Apple silicon. تغطي المراجعة النموذج وتدفق البيانات والقيود.",
    "metaDescription": "Vegaflow وكيل صوتي لأجهزة Mac: اضغط المسافة وقل المهمة فيفتح التطبيقات وينقر ويكتب بنموذج مدمج على الجهاز، دون قياس عن بُعد بحسب موقعه.",
    "twitterDescription": "Vegaflow وكيل صوتي لأجهزة Mac: اضغط المسافة وقل المهمة فيفتح التطبيقات وينقر ويكتب بنموذج مدمج على الجهاز، دون قياس عن بُعد بحسب موقعه.",
    "audience": "مستخدمو Mac على Apple silicon مع macOS 26 الذين يريدون التحكم بالتطبيقات بالصوت عبر نموذج على الجهاز ويحتاجون إلى معرفة ما يبقى على Mac وما يتطلب حسابًا وما هو مغلق المصدر.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vegaflow review",
    "targetKeywords": [
      "مراجعة vegaflow",
      "vegaflow وكيل صوتي mac",
      "التحكم الصوتي في mac ذكاء اصطناعي على الجهاز",
      "وكيل صوتي خاص macos",
      "خصوصية vegaflow"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يتيح Vegaflow التحكم في Mac بالصوت: اضغط المسافة وقل ما تريد فيفتح التطبيقات وينقر ويكتب ويبحث، بنموذج مدمج يعمل على الجهاز دون مفتاح API بحسب موقعه.** يتطلب macOS 26 أو أحدث على Apple silicon وحساب Vegaflow؛ وهو مغلق المصدر ولا يذكر الموقع سعرًا.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Vegaflow نموذج الذكاء الاصطناعي على جهاز Mac؟",
        "answer": "نعم افتراضيًا، بحسب موقعه وسياسة الخصوصية: يُتعرَّف على الصوت على الجهاز وتُقرأ الشاشة على الجهاز ويعمل النموذج المدمج على الجهاز، وينزَّل مرة واحدة عند أول حاجة إليه. تقول السياسة إن Vegaflow لا يملك ذكاءً اصطناعيًا سحابيًا خاصًا به؛ ولا يُستخدم نموذج أكبر إلا إذا أضفت مفتاحك أو خادمك.",
        "bullets": [
          "مغلق المصدر؛ ترخيص شخصي لأجهزة Mac التي تملكها أو تتحكم فيها؛ الحساب مطلوب.",
          "يذكر الموقع macOS 26 أو أحدث وApple silicon؛ ولا يُذكر سعر ولا خطة مدفوعة.",
          "آخر إصدار قُرئ: 0.2.11 نُشر في 21 ديسمبر 2026."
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
        "label": "الحصول على Vegaflow",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-vegaflow"
      },
      {
        "label": "إعداد Vegaflow",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "الإصدارات والذكاء",
        "anchor": "model-and-data-flow"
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
            "text": "Vegaflow وكيل صوتي مغلق المصدر لأجهزة Mac يستخدم نموذجًا على الجهاز لفتح التطبيقات والنقر والكتابة والبحث عندما تضغط مفتاح المسافة وتتحدث."
          },
          {
            "type": "plain-terms",
            "text": "تضغط مفتاح المسافة وتقول طلبًا، مثل البحث في موقع. يقرأ Vegaflow التطبيق الأمامي عبر إمكانية الوصول في macOS ويختار الخطوات بالنموذج المدمج وينفذها؛ ويسأل قبل الإرسال أو الدفع أو الحذف، ويوقفه ضغط Esc مرتين أو تحريك الفأرة."
          }
        ],
        "items": [
          "وكيل صوتي لنظام macOS 26 أو أحدث على Apple silicon؛ مغلق المصدر، وترخيص شخصي، والحساب مطلوب، ولا يذكر الموقع سعرًا.",
          "بحسب الموقع وسياسة الخصوصية يعمل التعرف على الصوت وقراءة الشاشة والنموذج المدمج على جهاز Mac لديك، دون قياس عن بُعد أو تحليلات أو تقارير أعطال.",
          "يستخدم النموذج الأكبر الاختياري مفتاح API خاصًا بك (Anthropic وOpenAI وGemini وDeepSeek وغيرها) أو خادم Ollama أو خادمًا متوافقًا مع OpenAI؛ ولا تُرسل إلا الطلبات التي يرى Vegaflow أنها تحتاج إليه، مع وصف نصي لشاشتك.",
          "يتحكم في التطبيقات نيابةً عنك: يسأل قبل الإرسال أو الدفع أو الحذف، وتحذّر الشروط من أن الذكاء الاصطناعي قد يسيء السمع أو قراءة الشاشة وألا يُعتمد عليه وحده حين يكون الخطأ مكلفًا."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "يستند إلى الموقع وسياسة الخصوصية وشروط الاستخدام وموجز التحديثات. لم يثبّت PromptQuorum تطبيق Vegaflow ولم يختبره."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Vegaflow",
        "content": [
          "**نزّل Vegaflow من موقعه وسجّل الدخول.** يقدّم الموقع تنزيلًا لأجهزة Mac بنظام macOS 26 أو أحدث على Apple silicon، موثَّقًا من Apple بحسب تذييل الموقع. وتذكر شروط الاستخدام أنك تحتاج إلى حساب يديره مزوّد الحسابات Clerk."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[vegaflow.dev](https://vegaflow.dev)"
          },
          {
            "البند": "تنزيل سطح المكتب",
            "الرابط": "[تنزيل سطح المكتب](https://vegaflow.dev/download)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[الترخيص](https://vegaflow.dev/terms)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[التوثيق](https://vegaflow.dev/privacy)"
          }
        ],
        "note": "تمنح شروط الاستخدام ترخيصًا شخصيًا غير حصري وغير قابل للتحويل لأجهزة Mac التي تملكها أو تتحكم فيها، وتصف Vegaflow بأنه برنامج احتكاري. ولا يذكر الموقع سعرًا ولا خطة مدفوعة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Vegaflow"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Vegaflow": "0.2.11"
          },
          {
            "البند": "تاريخ النشر",
            "Vegaflow": "21 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "Vegaflow": "تغذية التحديثات 21 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Vegaflow": "احتكاري (مغلق المصدر)"
          },
          {
            "البند": "المنصة",
            "Vegaflow": "macOS 26 أو أحدث (Apple silicon)"
          },
          {
            "البند": "السعر",
            "Vegaflow": "غير مذكور في الموقع"
          },
          {
            "البند": "المطوّر",
            "Vegaflow": "Vegaflow"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vegaflow",
        "title": "ماذا يفعل Vegaflow",
        "content": [
          "**Vegaflow وكيل صوتي بلا استخدام اليدين لأجهزة Mac: تضغط مفتاح المسافة وتقول ما تريد فينقر ويكتب ويمرّر ويبحث نيابةً عنك.** وبحسب الموقع يتعلم أيضًا التطبيقات والصفحات التي تستخدمها ليصبح أسرع، ويمكنه تعليم موضع شيء على الشاشة بملاحظة، ويمكن إيقافه بضغط Esc مرتين أو بتحريك الفأرة.",
          "وبحسب سياسة الخصوصية يحتاج إلى أذونات macOS التالية: الميكروفون والتعرف على الكلام وإمكانية الوصول وتسجيل الشاشة. ويعرض الموقع أمثلة مثل فتح Safari والبحث في YouTube وتشغيل أول فيديو ووضع نافذة في النصف الأيسر."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "إعداد Vegaflow",
        "numberedItems": [
          "نزّل تطبيق Mac من [vegaflow.dev/download](https://vegaflow.dev/download).",
          "ثبّته وسجّل الدخول بحساب Vegaflow.",
          "اسمح بالميكروفون والتعرف على الكلام وإمكانية الوصول وتسجيل الشاشة.",
          "دع النماذج المدمجة تُنزَّل مرة واحدة عند أول حاجة.",
          "اضغط المسافة وقل طلبك وأكّد ما يرسل أو يدفع أو يحذف."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**الجهاز:** Apple silicon ونظام macOS 26 أو أحدث.",
          "**التنزيل:** يذكر موجز التحديثات ملفًا بحجم نحو 600 MB للإصدار 0.2.11، والنماذج تأتي لاحقًا.",
          "**الذاكرة:** لا يذكر الموقع متطلبًا للذاكرة."
        ]
      },
      "details": {
        "id": "model-and-data-flow",
        "title": "النموذج وتدفق البيانات",
        "content": [
          "**افتراضيًا يُبقي Vegaflow الحلقة كلها على جهاز Mac: نموذج صوتي على الجهاز يتعرف على صوتك، ويقرأ التطبيق النافذة الأمامية عبر إمكانية الوصول في macOS، ويقرر نموذج مدمج ما يجب فعله.** وتقول سياسة الخصوصية إن الصوت لا يُسجَّل ولا يُحفظ ولا تُحتفظ لقطات الشاشة."
        ],
        "columns": [
          "البند",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "البند": "الصوت",
            "ما يقوله المشروع": "يُتعرَّف عليه على الجهاز؛ ولا يُحفظ الصوت"
          },
          {
            "البند": "الشاشة",
            "ما يقوله المشروع": "تُقرأ عبر إمكانية الوصول في macOS؛ ولا تُحفظ لقطات"
          },
          {
            "البند": "النموذج المدمج",
            "ما يقوله المشروع": "يعمل على الجهاز؛ يُنزَّل مرة واحدة؛ دون مفتاح API"
          },
          {
            "البند": "نموذج أكبر (اختياري)",
            "ما يقوله المشروع": "مفتاح API خاص بك: Anthropic وOpenAI وGemini وDeepSeek وغيرها"
          },
          {
            "البند": "خادم خاص (اختياري)",
            "ما يقوله المشروع": "Ollama أو أي خادم متوافق مع OpenAI"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**التطبيقات والويب:** «open Safari» ثم «search YouTube for rain sounds».",
          "**التشغيل:** «play the first video» أو «pause».",
          "**النوافذ:** «put this window on the left half»."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**توقف ميزة ما.** تقول سياسة الخصوصية إن إيقاف أحد أذونات Mac الأربعة يعطّل الميزات المرتبطة به.",
          "**إلغاء التثبيت لا يمسح السجل.** أغلق التطبيق واحذف `~/Library/Application Support/Vegaflow`.",
          "**الخادم الخاص ليس خاصًا دائمًا.** إذا كان يشغّله غيرك فإن الطلب ونص الشاشة يذهبان إليه وفق شروطه."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب سياسة الخصوصية لا يوجد في Vegaflow تحليلات ولا تتبع ولا تقارير أعطال، ولا يتصل بالإنترنت إلا لتسجيل دخولك والتحقق من التحديثات وتنزيل النماذج المدمجة مرة واحدة وفتح المواقع التي تطلبها.** وتكشف هذه الطلبات عنوان IP الخاص بك وإصدار التطبيق."
        ],
        "items": [
          "تتولى Clerk تسجيل الدخول وتحتفظ ببريدك الإلكتروني، وباسمك وصورتك إن سجّلت الدخول عبر Google أو GitHub؛ ويمكنك حذف الحساب من صفحة الحساب.",
          "يتم التحقق من التحديثات كل بضع ساعات عبر خادم التنزيل الخاص بالمطوّر على Google Cloud.",
          "إذا أضفت مفتاحك أو خادمك الخاص، فبعد أن تنتهي من الكلام يذهب طلبك ووصف نصي للشاشة (أسماء الأزرار وعناوين النوافذ والنص المحدد) إلى ذلك المزوّد للطلبات التي يقرر Vegaflow أنها تحتاج إليه، وفق شروطه وعلى نفقتك.",
          "يبقى سجل نصي لطلباتك وما يتعلمه التطبيق عن تطبيقاتك وصفحاتك في مجلده على جهاز Mac بحدّ أقصى بضعة ميغابايت؛ ولا يؤدي حذف التطبيق وحده إلى مسحه.",
          "بحسب شروط الاستخدام أنت مسؤول عما تطلبه، وينتظر التطبيق موافقتك قبل الإرسال أو الدفع أو الحذف، وقد يسيء الذكاء الاصطناعي سماعك أو قراءة الشاشة.",
          "لا تذكر السياسة ولا الشروط شركة أو عنوانًا أو قانونًا واجب التطبيق، والبرنامج مغلق المصدر، فلا يمكن التحقق من هذه الأقوال في الشيفرة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vegaflow مقابل البدائل",
        "content": [
          "أدوات تشغيل الحاسوب هذه موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختَرها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Vegaflow",
            "اختَرها عندما": "تريد وكيلًا صوتيًا احتكاريًا لـMac بنموذج مدمج على الجهاز",
            "السعر": "غير مذكور؛ احتكاري"
          },
          {
            "الأداة": "[localdive](/ar/power-local-llm/localdive-review)",
            "اختَرها عندما": "تريد وكيلًا صوتيًا مفتوح المصدر لأنظمة Mac وWindows وLinux بنماذج Ollama",
            "السعر": "مجاني؛ Apache-2.0"
          },
          {
            "الأداة": "[Everywhere](/ar/power-local-llm/everywhere-review)",
            "اختَرها عندما": "تريد وكيل سطح مكتب مفتوح المصدر يقرأ النافذة النشطة عند استدعائه",
            "السعر": "مجاني؛ AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Vegaflow مجاني؟",
            "a": "لا يذكر الموقع سعرًا ولا خطة مدفوعة، وتصف شروط الاستخدام ترخيصًا شخصيًا لتطبيق احتكاري. الحساب مطلوب، وتكاليف مفتاح API الخاص بك بينك وبين ذلك المزوّد."
          },
          {
            "q": "ما جهاز Mac الذي أحتاجه؟",
            "a": "يذكر الموقع macOS 26 أو أحدث وApple silicon، ولا يحدد متطلبات للذاكرة. وينزَّل النموذج المدمج مرة واحدة عند أول حاجة إليه."
          },
          {
            "q": "هل يرسل Vegaflow شاشتي إلى السحابة؟",
            "a": "بحسب سياسة الخصوصية لا يفعل ذلك افتراضيًا: يقرأ الشاشة على جهاز Mac ولا يحتفظ بلقطات. وفقط إذا أضفت مفتاحك أو خادمك الخاص يُرسل طلبك ووصف نصي للشاشة إلى ذلك المزوّد."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Vegaflow مستخدمي Mac على Apple silicon مع macOS 26 الذين يريدون التحكم بالتطبيقات بالصوت عبر نموذج على الجهاز ويقبلون الحساب والبرنامج مغلق المصدر.",
          "التحفظات: يعمل فقط على أجهزة Mac بنظام macOS 26 وApple silicon، وهو مغلق المصدر دون ذكر السعر أو الشركة أو القانون الواجب التطبيق، ويحتاج إلى أذونات واسعة منها إمكانية الوصول وتسجيل الشاشة، وقد يخطئ بحسب شروطه نفسها."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Vegaflow](https://vegaflow.dev) — وصف المنتج وملخص الخصوصية ومتطلبات النظام.",
          "[سياسة الخصوصية](https://vegaflow.dev/privacy) — ما يبقى على Mac وما يغادره، بتاريخ 18 ديسمبر 2026.",
          "[شروط الاستخدام](https://vegaflow.dev/terms) — شروط الترخيص والحساب والأمان والمسؤولية، بتاريخ 18 ديسمبر 2026.",
          "[تغذية التحديثات](https://storage.googleapis.com/vegaflow-releases/mac/latest-mac.yml) — الإصدار 0.2.11 وتاريخ نشره."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة localdive](/ar/power-local-llm/localdive-review) — وكيل صوتي مفتوح المصدر.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات محلية أخرى."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/vegaflow-review-hero-ko.webp",
    "title": "Vegaflow 리뷰: 스페이스를 누르면 Mac이 실행",
    "seoTitle": "Vegaflow 리뷰: 스페이스를 누르면 Mac이 실행",
    "intro": "Vegaflow는 Mac용 음성 에이전트입니다. 스페이스바를 누르고 원하는 것을 말하면 앱을 열고, 클릭하고, 입력하고, 검색해 줍니다. 공식 웹사이트에 따르면 음성 인식, 화면 읽기, 내장 모델이 모두 내 Mac에서 실행되고 텔레메트리가 없으며, 더 큰 모델을 쓰려면 내 API 키나 서버가 필요합니다. Apple silicon의 macOS 26 이상을 위한 비공개 소스 소프트웨어입니다. 이 리뷰에서는 모델, 데이터 흐름, 제약을 다룹니다.",
    "metaDescription": "Vegaflow는 Mac용 음성 에이전트입니다. 스페이스바를 누르고 말하면 내장 온디바이스 모델로 앱을 열고 클릭하고 입력합니다. 웹사이트에 따르면 텔레메트리가 없습니다.",
    "twitterDescription": "Vegaflow는 Mac용 음성 에이전트입니다. 스페이스바를 누르고 말하면 내장 온디바이스 모델로 앱을 열고 클릭하고 입력합니다. 웹사이트에 따르면 텔레메트리가 없습니다.",
    "audience": "Apple silicon과 macOS 26을 쓰는 Mac 사용자로, 온디바이스 모델로 음성 제어를 하고 싶으며 Mac에 남는 것, 계정이 필요한 것, 비공개 소스인 부분을 알아야 하는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "vegaflow review",
    "targetKeywords": [
      "vegaflow 리뷰",
      "vegaflow mac 음성 에이전트",
      "mac 음성 제어 온디바이스 AI",
      "프라이빗 음성 에이전트 macos",
      "vegaflow 프라이버시"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Vegaflow로 Mac을 음성으로 다룰 수 있습니다. 스페이스바를 누르고 말하면 앱을 열고 클릭, 입력, 검색하며, 웹사이트에 따르면 내장 모델은 API 키 없이 Mac에서 실행됩니다.** Apple silicon의 macOS 26 이상과 Vegaflow 계정이 필요합니다. 비공개 소스이며 웹사이트에 가격은 없습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Vegaflow는 AI 모델을 Mac에서 실행합니까?",
        "answer": "기본적으로는 그렇습니다(웹사이트와 개인정보 처리방침에 따름). 음성은 Mac에서 인식되고, 화면은 Mac에서 읽히며, 내장 모델도 Mac에서 실행되고 처음 필요할 때 한 번 내려받습니다. 방침에 따르면 Vegaflow에는 자체 클라우드 AI가 없으며, 더 큰 모델은 내 키나 서버를 추가한 경우에만 쓰입니다.",
        "bullets": [
          "비공개 소스이며, 소유하거나 관리하는 Mac용 개인 라이선스이고 계정이 필요합니다.",
          "사이트에는 macOS 26 이상과 Apple silicon이 나와 있고, 가격이나 유료 플랜은 나와 있지 않습니다.",
          "확인한 최신 버전: 0.2.11(2026년 12월 21일 공개)."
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
        "label": "Vegaflow 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "하는 일",
        "anchor": "what-is-vegaflow"
      },
      {
        "label": "Vegaflow 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "에디션과 AI",
        "anchor": "model-and-data-flow"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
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
            "text": "Vegaflow는 스페이스바를 누르고 말하면 온디바이스 모델로 앱을 열고, 클릭하고, 입력하고, 검색하는 비공개 소스 Mac 음성 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "스페이스바를 누르고 사이트에서 검색하는 것 같은 요청을 말합니다. Vegaflow는 macOS 접근성을 통해 맨 앞 앱을 읽고, 내장 모델로 단계를 골라 실행합니다. 전송, 결제, 삭제 전에는 먼저 묻고, Esc를 두 번 누르거나 마우스를 움직이면 멈춥니다."
          }
        ],
        "items": [
          "Apple silicon의 macOS 26 이상용 음성 에이전트로, 비공개 소스, 개인 라이선스, 계정 필요, 웹사이트에 가격 표시 없음.",
          "웹사이트와 개인정보 처리방침에 따르면 음성 인식, 화면 읽기, 내장 모델이 내 Mac에서 실행되며 텔레메트리, 분석, 충돌 보고가 없습니다.",
          "더 큰 모델은 선택 사항으로 내 API 키(Anthropic, OpenAI, Gemini, DeepSeek 등)나 Ollama 또는 OpenAI 호환 서버를 씁니다. Vegaflow가 필요하다고 판단한 요청만 화면의 텍스트 설명과 함께 전송됩니다.",
          "내 대신 앱을 조작합니다. 전송, 결제, 삭제 전에 먼저 묻고, 약관은 AI가 잘못 듣거나 화면을 잘못 읽을 수 있으며 실수가 큰 비용이 되는 경우에는 AI에만 의존하지 말라고 경고합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "웹사이트, 개인정보처리방침, 이용약관, 업데이트 피드를 바탕으로 합니다. PromptQuorum은 Vegaflow를 설치하거나 테스트하지 않았습니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Vegaflow 받기",
        "content": [
          "**Vegaflow는 웹사이트에서 내려받아 로그인합니다.** 웹사이트는 Apple silicon의 macOS 26 이상용 Mac 다운로드를 제공하며, 하단 표기에 따르면 Apple의 공증을 받았습니다. 이용약관에 따르면 계정이 필요하며 계정은 계정 제공업체 Clerk가 처리합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[vegaflow.dev](https://vegaflow.dev)"
          },
          {
            "항목": "데스크톱 다운로드",
            "링크": "[데스크톱 다운로드](https://vegaflow.dev/download)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://vegaflow.dev/terms)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://vegaflow.dev/privacy)"
          }
        ],
        "note": "이용약관은 소유하거나 관리하는 Mac에 대해 개인적, 비독점적, 양도 불가능한 라이선스를 부여하며 Vegaflow를 독점(프로프라이어터리) 소프트웨어라고 규정합니다. 웹사이트에는 가격이나 유료 플랜이 나와 있지 않습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Vegaflow"
        ],
        "rows": [
          {
            "항목": "버전",
            "Vegaflow": "0.2.11"
          },
          {
            "항목": "공개일",
            "Vegaflow": "2026년 12월 21일"
          },
          {
            "항목": "최근 업데이트",
            "Vegaflow": "업데이트 피드 2026년 12월 21일"
          },
          {
            "항목": "라이선스",
            "Vegaflow": "독점(비공개 소스)"
          },
          {
            "항목": "플랫폼",
            "Vegaflow": "macOS 26 이상(Apple silicon)"
          },
          {
            "항목": "가격",
            "Vegaflow": "웹사이트에 표시 없음"
          },
          {
            "항목": "개발자",
            "Vegaflow": "Vegaflow"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-vegaflow",
        "title": "Vegaflow가 하는 일",
        "content": [
          "**Vegaflow는 손을 쓰지 않는 Mac용 음성 에이전트로, 스페이스바를 누르고 원하는 것을 말하면 대신 클릭하고, 입력하고, 스크롤하고, 검색합니다.** 웹사이트에 따르면 자주 쓰는 앱과 페이지를 학습해 빨라지고, 화면에서 무언가의 위치를 메모로 표시할 수 있으며, Esc를 두 번 누르거나 마우스를 움직여 멈출 수 있습니다.",
          "개인정보 처리방침에 따르면 macOS 권한으로 마이크, 음성 인식, 손쉬운 사용, 화면 기록이 필요합니다. 웹사이트에는 Safari 열기, YouTube 검색, 첫 번째 동영상 재생, 창을 왼쪽 절반에 놓기 같은 예시가 나와 있습니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Vegaflow 설정 방법",
        "numberedItems": [
          "[vegaflow.dev/download](https://vegaflow.dev/download)에서 Mac 앱을 받습니다.",
          "설치한 뒤 Vegaflow 계정으로 로그인합니다.",
          "마이크, 음성 인식, 손쉬운 사용, 화면 녹화 권한을 허용합니다.",
          "내장 모델은 처음 필요할 때 한 번 내려받습니다.",
          "스페이스바를 누르고 요청을 말하며, 전송·결제·삭제는 확인합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**Mac:** Apple silicon, macOS 26 이상.",
          "**다운로드:** 업데이트 피드에는 0.2.11 파일이 약 600 MB로 나와 있고 모델은 나중에 받습니다.",
          "**메모리:** 웹사이트에 RAM 요구 사항은 없습니다."
        ]
      },
      "details": {
        "id": "model-and-data-flow",
        "title": "모델과 데이터 흐름",
        "content": [
          "**기본적으로 Vegaflow는 전체 과정을 Mac 안에 둡니다. Mac의 음성 모델이 목소리를 인식하고, 앱이 macOS 접근성으로 맨 앞 창을 읽으며, 내장 모델이 무엇을 할지 결정합니다.** 개인정보 처리방침에 따르면 오디오는 녹음하거나 보관하지 않고 스크린샷도 보관하지 않습니다."
        ],
        "columns": [
          "항목",
          "프로젝트의 설명"
        ],
        "rows": [
          {
            "항목": "음성",
            "프로젝트의 설명": "Mac에서 인식, 오디오는 저장되지 않음"
          },
          {
            "항목": "화면",
            "프로젝트의 설명": "macOS 접근성으로 읽음, 스크린샷은 보관하지 않음"
          },
          {
            "항목": "내장 모델",
            "프로젝트의 설명": "Mac에서 실행, 한 번 내려받음, API 키 불필요"
          },
          {
            "항목": "더 큰 모델(선택)",
            "프로젝트의 설명": "내 API 키: Anthropic, OpenAI, Gemini, DeepSeek 등"
          },
          {
            "항목": "내 서버(선택)",
            "프로젝트의 설명": "Ollama 또는 모든 OpenAI 호환 서버"
          }
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**앱과 웹:** “open Safari” 다음 “search YouTube for rain sounds”.",
          "**재생:** “play the first video” 또는 “pause”.",
          "**창:** “put this window on the left half”."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**기능이 멈춤.** 개인정보처리방침에 따르면 네 가지 Mac 권한 중 하나를 끄면 해당 기능이 중지됩니다.",
          "**삭제해도 로그는 남음.** 앱을 종료하고 `~/Library/Application Support/Vegaflow`를 지웁니다.",
          "**직접 지정한 서버가 항상 비공개는 아님.** 타인이 운영하면 요청과 화면 텍스트가 그곳의 약관에 따라 전송됩니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보 처리방침에 따르면 Vegaflow에는 분석, 추적, 충돌 보고가 없으며, 로그인, 업데이트 확인, 내장 모델의 최초 다운로드, 사용자가 요청한 사이트 열기에만 온라인에 접속합니다.** 이런 요청에는 IP 주소와 앱 버전이 드러납니다."
        ],
        "items": [
          "로그인은 Clerk가 처리하며 이메일 주소를 보관하고, Google이나 GitHub로 로그인하면 이름과 프로필 사진도 보관합니다. 계정은 계정 페이지에서 삭제할 수 있습니다.",
          "업데이트 확인은 몇 시간마다 Google Cloud에 있는 개발사의 다운로드 서버로 이루어집니다.",
          "내 키나 서버를 추가하면, 말을 마친 뒤 Vegaflow가 필요하다고 판단한 요청에 대해 요청과 화면의 텍스트 설명(버튼 이름, 창 제목, 선택한 텍스트)이 해당 제공업체의 약관에 따라 내 비용으로 그 제공업체에 전송됩니다.",
          "요청의 텍스트 로그와 앱이 내 앱과 페이지에 대해 학습한 내용은 Mac의 앱 전용 폴더에 몇 MB 한도로 저장됩니다. 앱만 삭제해서는 지워지지 않습니다.",
          "이용약관에 따르면 요청한 내용은 사용자의 책임이고, 전송, 결제, 삭제 전에는 사용자의 확인을 기다리며, AI는 잘못 듣거나 화면을 잘못 읽을 수 있습니다.",
          "방침과 약관에는 회사, 주소, 준거법이 나와 있지 않고 소프트웨어는 비공개 소스여서 이런 설명을 코드로 확인할 수 없습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Vegaflow와 대안 비교",
        "content": [
          "다음 컴퓨터 제어 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Vegaflow",
            "이럴 때 선택": "내장 온디바이스 모델을 갖춘 독점 Mac 음성 에이전트를 원할 때",
            "가격": "표시 없음; 독점"
          },
          {
            "도구": "[localdive](/ko/power-local-llm/localdive-review)",
            "이럴 때 선택": "Ollama 모델로 동작하는 Mac, Windows, Linux용 오픈소스 음성 에이전트를 원할 때",
            "가격": "무료; Apache-2.0"
          },
          {
            "도구": "[Everywhere](/ko/power-local-llm/everywhere-review)",
            "이럴 때 선택": "호출할 때 활성 창을 읽는 오픈소스 데스크톱 에이전트를 원할 때",
            "가격": "무료; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Vegaflow는 무료입니까?",
            "a": "웹사이트에는 가격이나 유료 플랜이 나와 있지 않고, 이용약관은 독점 앱의 개인 라이선스를 규정합니다. 계정이 필요하며 내 API 키의 비용은 해당 제공업체와 직접 정산합니다."
          },
          {
            "q": "어떤 Mac이 필요합니까?",
            "a": "웹사이트에는 macOS 26 이상과 Apple silicon이 나와 있고 메모리 요구 사항은 없습니다. 내장 모델은 처음 필요할 때 한 번 내려받습니다."
          },
          {
            "q": "Vegaflow는 내 화면을 클라우드로 보냅니까?",
            "a": "개인정보 처리방침에 따르면 기본적으로는 보내지 않습니다. 화면을 Mac에서 읽고 스크린샷을 보관하지 않습니다. 내 키나 서버를 추가한 경우에만 요청과 화면의 텍스트 설명이 해당 제공업체로 전송됩니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Vegaflow는 Apple silicon과 macOS 26의 Mac에서 온디바이스 모델로 앱을 음성 제어하고 싶고 계정과 비공개 소스 소프트웨어를 받아들일 수 있는 사용자에게 맞습니다.",
          "유의할 점: macOS 26과 Apple silicon의 Mac에서만 동작하고, 비공개 소스이며 가격, 회사, 준거법이 나와 있지 않고, 손쉬운 사용과 화면 기록을 포함한 폭넓은 권한이 필요하며, 자체 약관에서도 실수할 수 있다고 합니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Vegaflow 웹사이트](https://vegaflow.dev) — 제품 설명, 개인정보 요약, 시스템 요구 사항.",
          "[개인정보 처리방침](https://vegaflow.dev/privacy) — Mac에 남는 것과 밖으로 나가는 것, 2026년 12월 18일 기준.",
          "[이용약관](https://vegaflow.dev/terms) — 라이선스, 계정, 안전, 책임 관련 약관, 2026년 12월 18일 기준.",
          "[업데이트 피드](https://storage.googleapis.com/vegaflow-releases/mac/latest-mac.yml) — 버전 0.2.11과 공개일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[localdive 리뷰](/ko/power-local-llm/localdive-review) — 오픈소스 음성 에이전트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
