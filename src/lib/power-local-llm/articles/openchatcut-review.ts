// OpenChatCut Review: AI video editor with a chat agent; open-source AGPL edition plus a separate proprietary Pro edition
// Slug: openchatcut-review
// Facts read 2026-12-22 from github.com/0xsline/OpenChatCut (API, README, releases, commits) and openchatcut.com (pricing, download, about, docs/editions, docs/open-source, docs/pro-local-models, privacy policy, terms, refund policy). Not hands-on tested.
// Not stale: last commits 2026-12-21, Pro 6.2.0 published 2026-12-21.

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
    "heroImage": "/images/openchatcut-review-hero-en.webp",
    "title": "OpenChatCut Review: AI Video Editor With a Chat Agent",
    "seoTitle": "OpenChatCut Review: Open-Source AI Video Editor App",
    "intro": "OpenChatCut is an AI video editor with a chat agent and a multitrack timeline, offered as a free open-source edition and a paid Pro edition. This review covers the differences, local AI, prices and privacy.",
    "metaDescription": "OpenChatCut is an AGPL AI video editor where an agent edits a real timeline; paid Pro adds local models. Editions, prices and privacy explained.",
    "twitterDescription": "OpenChatCut review: AI video editor with an agent on a real timeline. Free AGPL edition, paid Pro with local models. Sources checked, not tested.",
    "audience": "Video creators and developers who want an AI agent to edit a real timeline and accept cloud models in the free edition or a paid Pro edition for local models.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openchatcut review",
    "targetKeywords": [
      "openchatcut review",
      "open source chatcut alternative",
      "ai video editor",
      "agent video editor mcp",
      "local ai video editing"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenChatCut is an AI video editor in which a chat agent edits a real multitrack timeline, offered as a free AGPL open-source edition and a separate paid Pro edition.** According to the project, local AI models are a Pro feature, while the open-source edition uses cloud models through your own API keys. This review rests on the repository, the website and the docs, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does OpenChatCut run locally?",
        "answer": "Partly, and it depends on the edition. Projects and media are stored locally by default in both. The open-source edition sends AI requests to the model provider you configure, while Pro adds 22 downloadable offline models, according to the project's docs.",
        "bullets": [
          "Open source: AGPL-3.0-or-later, free. Pro: proprietary, 7-day trial.",
          "Pro prices on 22 December 2026: $199 once, $99 a year or $9.9 a month.",
          "Open-source 0.2.18 (13 December 2026); Pro 6.2.0 (21 December 2026)."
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
        "label": "Get OpenChatCut",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-openchatcut"
      },
      {
        "label": "Open Source vs Pro",
        "anchor": "editions-and-local-ai"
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
            "text": "OpenChatCut is an AI video editor in which a chat agent edits a real timeline."
          },
          {
            "type": "plain-terms",
            "text": "You describe the edit in chat, the agent changes tracks, captions and effects on a multitrack timeline that you can still edit by hand, and Codex or Claude Code can drive the same project over MCP."
          }
        ],
        "items": [
          "There are two editions: a free AGPL open-source edition (0.2.18) and a proprietary paid Pro edition (6.2.0).",
          "Local AI models are a Pro feature; the open-source edition uses cloud models through your own keys.",
          "Pro costs $199 once, $99 a year or $9.9 a month after a 7-day trial, plus separate model fees.",
          "The privacy policy covers the website; AI requests go to the provider you select and may include media.",
          "The project says it is not affiliated with ChatCut, Inc."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get OpenChatCut",
        "content": [
          "**Download the open-source installer from GitHub Releases or the Pro installer from the download page.** The site also links to pricing and a comparison of the two editions."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[openchatcut.com](https://openchatcut.com)"
          },
          {
            "Item": "Pricing",
            "Link": "[Pricing](https://openchatcut.com/pricing)"
          },
          {
            "Item": "Download",
            "Link": "[Download page](https://openchatcut.com/download)"
          },
          {
            "Item": "Source code",
            "Link": "[0xsline/OpenChatCut on GitHub](https://github.com/0xsline/OpenChatCut)"
          },
          {
            "Item": "Edition comparison",
            "Link": "[How the editions differ](https://openchatcut.com/docs/editions)"
          }
        ],
        "note": "Open-source release 0.2.18 lists DMG installers for Apple Silicon and Intel Macs, an x64 Windows installer and an x64 Linux AppImage; the README says the macOS packages are not yet signed or notarized. Pro 6.2.0 is offered for macOS and Windows only; the download page says the macOS installers are notarized and the Windows installer is not code-signed. The Pro trial starts on the first online launch, and Pro is unlocked by signing in with an OpenChatCut account."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "OpenChatCut"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "OpenChatCut": "0.2.18 open source (13 December 2026); Pro 6.2.0 (21 December 2026)"
          },
          {
            "Attribute": "Last updated",
            "OpenChatCut": "21 December 2026 (latest repository commits; Pro 6.2.0 the same day)"
          },
          {
            "Attribute": "Licence",
            "OpenChatCut": "AGPL-3.0-or-later (open source); Pro is proprietary"
          },
          {
            "Attribute": "Platform",
            "OpenChatCut": "Open source: Windows, macOS, Linux; Pro: macOS 11+ and Windows x64"
          },
          {
            "Attribute": "AI",
            "OpenChatCut": "Cloud models via your own keys; Pro adds 22 local models"
          },
          {
            "Attribute": "Price",
            "OpenChatCut": "Open source free; Pro $199 lifetime, $99/year or $9.9/month"
          },
          {
            "Attribute": "Maker",
            "OpenChatCut": "Individual GitHub account 0xsline; the site names no company or country"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openchatcut",
        "title": "What OpenChatCut Does",
        "content": [
          "**OpenChatCut aims to let an AI agent edit a real video project instead of producing a one-shot render.** According to the README, every agent action becomes tracks, clips, captions, transitions and effects that you can still change by hand, undo or hand to another agent.",
          "The editor has a multitrack timeline with keyframes, transcript-driven cuts, captions, motion graphics and exports to MP4, audio, captions and FCPXML. Codex or Claude Code can drive a project over a local MCP endpoint.",
          "The README says the project is independent and not affiliated with the commercial ChatCut product. It describes itself as under active development with a changing project format."
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "Open Source vs Pro: What Runs Where",
        "content": [
          "**The two editions are separate software, and local AI models exist only in Pro.** The table follows the project's own edition comparison."
        ],
        "columns": [
          "Item",
          "Open source",
          "Pro"
        ],
        "rows": [
          {
            "Item": "Licence and price",
            "Open source": "AGPL-3.0-or-later, free",
            "Pro": "Proprietary; 7-day trial, then paid"
          },
          {
            "Item": "Platforms",
            "Open source": "macOS, Windows, Linux, or from source",
            "Pro": "macOS 11+ and Windows x64"
          },
          {
            "Item": "Local AI models",
            "Open source": "None",
            "Pro": "22 offline models after download"
          },
          {
            "Item": "Transcription",
            "Open source": "Cloud transcription",
            "Pro": "Local FunASR, SenseVoice or Whisper"
          },
          {
            "Item": "Agent models",
            "Open source": "Your own API keys",
            "Pro": "Your own keys (about 20 providers)"
          },
          {
            "Item": "MCP",
            "Open source": "One-way: external agents drive the project",
            "Pro": "Two-way"
          },
          {
            "Item": "Recording",
            "Open source": "Microphone voice-over",
            "Pro": "Microphone, screen and camera"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The privacy policy covers the website and accounts; where AI requests go depends on the provider you pick.** PromptQuorum did not run the app or inspect its traffic."
        ],
        "items": [
          "Projects and media are stored locally by default (in ~/.openchatcut for the open-source edition), according to the README and the about page.",
          "The policy says AI requests from the desktop editor are handled by the model provider you select and may include prompts, project context or media.",
          "The policy also says the Pro product page is not a promise of identical data flows to the open-source edition.",
          "Pro needs an OpenChatCut account, and the terms say one licence works on two devices at once.",
          "The open-source macOS packages are not signed or notarized and the Pro Windows installer is not code-signed, so the system may show warnings.",
          "The policy, terms and about page name no company, address or country."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenChatCut vs. Alternatives",
        "content": [
          "These video tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "OpenChatCut",
            "Pick it when": "You want an agent on a real timeline and accept cloud models or a paid Pro edition",
            "Price": "Free AGPL; Pro from $9.9/month"
          },
          {
            "Tool": "[FableCut](/power-local-llm/fablecut-review)",
            "Pick it when": "You want a free browser editor that agents drive over MCP",
            "Price": "Free, MIT"
          },
          {
            "Tool": "[FunClip](/power-local-llm/funclip-review)",
            "Pick it when": "You want speech-based clipping you host yourself",
            "Price": "Free, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OpenChatCut free?",
            "a": "The open-source edition is free under AGPL-3.0-or-later. Pro is paid: after a 7-day trial it costs $199 once, $99 a year or $9.9 a month according to the pricing page on 22 December 2026, and model providers bill separately."
          },
          {
            "q": "Does OpenChatCut work offline?",
            "a": "The project says core timeline editing and local projects do not depend on cloud services, and that Pro can run 22 downloaded models offline. The open-source edition needs a model provider for the agent and for transcription. PromptQuorum did not test offline use."
          },
          {
            "q": "Is OpenChatCut the same as ChatCut?",
            "a": "No. The README and the site footer say OpenChatCut is independent and not affiliated with ChatCut, Inc."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OpenChatCut fits people who want an AI agent working on an editable multitrack timeline and who accept cloud models in the free edition, or pay for Pro to get local models.",
          "The reservations: local AI is Pro-only, Pro is proprietary and needs an account, the policy names no company or country, and the project describes itself as still evolving. It was not hands-on tested."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/0xsline/OpenChatCut) — features, install options and licence.",
          "[Releases](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — version 0.2.18 and installers.",
          "[OpenChatCut website](https://openchatcut.com) — overview and download page.",
          "[Pricing](https://openchatcut.com/pricing) — Pro plans and the trial.",
          "[Edition comparison](https://openchatcut.com/docs/editions) — open source versus Pro.",
          "[Privacy policy](https://openchatcut.com/privacy-policy) — website data and AI requests."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[FableCut Review](/power-local-llm/fablecut-review) — a free browser video editor that AI agents drive over MCP.",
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
    "heroImage": "/images/openchatcut-review-hero-de.webp",
    "title": "OpenChatCut im Test: KI-Videoeditor mit Chat-Agent",
    "seoTitle": "OpenChatCut im Test: quelloffener KI-Videoeditor",
    "intro": "OpenChatCut ist ein KI-Videoeditor mit Chat-Agent und Mehrspur-Timeline, angeboten als kostenlose Open-Source-Edition und als kostenpflichtige Pro-Edition. Der Test behandelt Unterschiede, lokale KI, Preise und Datenschutz.",
    "metaDescription": "OpenChatCut ist ein KI-Videoeditor (AGPL), in dem ein Agent eine echte Timeline schneidet; Pro bringt lokale Modelle. Editionen, Preise, Datenschutz.",
    "twitterDescription": "OpenChatCut im Test: KI-Videoeditor mit Agent auf echter Timeline. Kostenlose AGPL-Edition, Pro mit lokalen Modellen. Quellen geprüft, nicht getestet.",
    "audience": "Videoschaffende und Entwickler, die einen KI-Agenten auf einer echten Timeline schneiden lassen wollen und in der kostenlosen Edition Cloud-Modelle akzeptieren oder für lokale Modelle die Pro-Edition bezahlen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openchatcut review",
    "targetKeywords": [
      "openchatcut test",
      "open source chatcut alternative",
      "ki videoeditor",
      "agent videoeditor mcp",
      "lokale ki videobearbeitung"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenChatCut ist ein KI-Videoeditor, in dem ein Chat-Agent eine echte Mehrspur-Timeline bearbeitet; es gibt eine kostenlose AGPL-Open-Source-Edition und eine getrennte, kostenpflichtige Pro-Edition.** Laut Projekt sind lokale KI-Modelle ein Pro-Feature, während die Open-Source-Edition Cloud-Modelle über Ihre eigenen API-Schlüssel nutzt. Der Test stützt sich auf Repository, Website und Dokumentation, nicht auf eigene Tests.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft OpenChatCut lokal?",
        "answer": "Zum Teil, und es hängt von der Edition ab. Projekte und Medien liegen in beiden standardmäßig lokal. Die Open-Source-Edition schickt KI-Anfragen an den von Ihnen eingerichteten Modellanbieter, Pro bringt laut Dokumentation 22 ladbare Offline-Modelle mit.",
        "bullets": [
          "Open Source: AGPL-3.0-or-later, kostenlos. Pro: proprietär, 7 Tage Testphase.",
          "Pro-Preise am 22. Dezember 2026: 199 $ einmalig, 99 $ pro Jahr oder 9,90 $ pro Monat.",
          "Open Source 0.2.18 (13. Dezember 2026); Pro 6.2.0 (21. Dezember 2026)."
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
        "label": "OpenChatCut holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-openchatcut"
      },
      {
        "label": "Open Source und Pro",
        "anchor": "editions-and-local-ai"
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
            "text": "OpenChatCut ist ein KI-Videoeditor, in dem ein Chat-Agent eine echte Timeline bearbeitet."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben den Schnitt im Chat, der Agent ändert Spuren, Untertitel und Effekte auf einer Mehrspur-Timeline, die Sie weiter von Hand bearbeiten können, und Codex oder Claude Code können dasselbe Projekt über MCP steuern."
          }
        ],
        "items": [
          "Es gibt zwei Editionen: eine kostenlose AGPL-Open-Source-Edition (0.2.18) und eine proprietäre, kostenpflichtige Pro-Edition (6.2.0).",
          "Lokale KI-Modelle sind ein Pro-Feature; die Open-Source-Edition nutzt Cloud-Modelle über Ihre eigenen Schlüssel.",
          "Pro kostet nach 7 Tagen Test 199 $ einmalig, 99 $ pro Jahr oder 9,90 $ pro Monat, dazu kommen Modellkosten.",
          "Die Datenschutzerklärung betrifft die Website; KI-Anfragen gehen an den gewählten Anbieter und können Medien enthalten.",
          "Das Projekt gibt an, nicht mit ChatCut, Inc. verbunden zu sein."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenChatCut herunterladen",
        "content": [
          "**Laden Sie den Open-Source-Installer von GitHub Releases oder den Pro-Installer von der Download-Seite.** Die Website verweist außerdem auf Preise und einen Vergleich der beiden Editionen."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[openchatcut.com](https://openchatcut.com)"
          },
          {
            "Angebot": "Preise",
            "Link": "[Preise](https://openchatcut.com/pricing)"
          },
          {
            "Angebot": "Download",
            "Link": "[Download-Seite](https://openchatcut.com/download)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[0xsline/OpenChatCut auf GitHub](https://github.com/0xsline/OpenChatCut)"
          },
          {
            "Angebot": "Editionsvergleich",
            "Link": "[So unterscheiden sich die Editionen](https://openchatcut.com/docs/editions)"
          }
        ],
        "note": "Die Open-Source-Version 0.2.18 enthält DMG-Installer für Apple-Silicon- und Intel-Macs, einen x64-Windows-Installer und ein x64-Linux-AppImage; laut README sind die macOS-Pakete noch nicht signiert oder notarisiert. Pro 6.2.0 gibt es nur für macOS und Windows; die Download-Seite nennt die macOS-Installer notarisiert und den Windows-Installer nicht codesigniert. Die Pro-Testphase beginnt beim ersten Online-Start, freigeschaltet wird Pro durch Anmeldung mit einem OpenChatCut-Konto."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "OpenChatCut"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "OpenChatCut": "0.2.18 Open Source (13. Dezember 2026); Pro 6.2.0 (21. Dezember 2026)"
          },
          {
            "Merkmal": "Letztes Update",
            "OpenChatCut": "21. Dezember 2026 (jüngste Repository-Commits; Pro 6.2.0 am selben Tag)"
          },
          {
            "Merkmal": "Lizenz",
            "OpenChatCut": "AGPL-3.0-or-later (Open Source); Pro ist proprietär"
          },
          {
            "Merkmal": "Plattform",
            "OpenChatCut": "Open Source: Windows, macOS, Linux; Pro: macOS 11+ und Windows x64"
          },
          {
            "Merkmal": "KI",
            "OpenChatCut": "Cloud-Modelle über eigene Schlüssel; Pro bringt 22 lokale Modelle"
          },
          {
            "Merkmal": "Preis",
            "OpenChatCut": "Open Source kostenlos; Pro 199 $ einmalig, 99 $/Jahr oder 9,90 $/Monat"
          },
          {
            "Merkmal": "Hersteller",
            "OpenChatCut": "Einzelnes GitHub-Konto 0xsline; die Website nennt weder Firma noch Land"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openchatcut",
        "title": "Was OpenChatCut leistet",
        "content": [
          "**OpenChatCut will einen KI-Agenten ein echtes Videoprojekt bearbeiten lassen, statt ein einmaliges Rendering zu erzeugen.** Laut README wird jede Agentenaktion zu Spuren, Clips, Untertiteln, Übergängen und Effekten, die Sie weiter von Hand ändern, rückgängig machen oder an einen anderen Agenten übergeben können.",
          "Der Editor hat eine Mehrspur-Timeline mit Keyframes, transkriptbasierten Schnitten, Untertiteln, Motion Graphics und Exporten als MP4, Audio, Untertitel und FCPXML. Codex oder Claude Code können ein Projekt über einen lokalen MCP-Endpunkt steuern.",
          "Die README nennt das Projekt unabhängig und nicht mit dem kommerziellen Produkt ChatCut verbunden. Es beschreibt sich als in aktiver Entwicklung mit sich änderndem Projektformat."
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "Open Source und Pro: Was läuft wo",
        "content": [
          "**Die beiden Editionen sind getrennte Software, und lokale KI-Modelle gibt es nur in Pro.** Die Tabelle folgt dem Editionsvergleich des Projekts."
        ],
        "columns": [
          "Punkt",
          "Open Source",
          "Pro"
        ],
        "rows": [
          {
            "Punkt": "Lizenz und Preis",
            "Open Source": "AGPL-3.0-or-later, kostenlos",
            "Pro": "Proprietär; 7 Tage Test, dann kostenpflichtig"
          },
          {
            "Punkt": "Plattformen",
            "Open Source": "macOS, Windows, Linux oder aus dem Quellcode",
            "Pro": "macOS 11+ und Windows x64"
          },
          {
            "Punkt": "Lokale KI-Modelle",
            "Open Source": "Keine",
            "Pro": "22 Offline-Modelle nach dem Download"
          },
          {
            "Punkt": "Transkription",
            "Open Source": "Cloud-Transkription",
            "Pro": "Lokal mit FunASR, SenseVoice oder Whisper"
          },
          {
            "Punkt": "Agent-Modelle",
            "Open Source": "Eigene API-Schlüssel",
            "Pro": "Eigene Schlüssel (rund 20 Anbieter)"
          },
          {
            "Punkt": "MCP",
            "Open Source": "Einseitig: externe Agenten steuern das Projekt",
            "Pro": "Zweiseitig"
          },
          {
            "Punkt": "Aufnahme",
            "Open Source": "Mikrofon-Sprachaufnahme",
            "Pro": "Mikrofon, Bildschirm und Kamera"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Die Datenschutzerklärung betrifft die Website und Konten; wohin KI-Anfragen gehen, hängt vom gewählten Anbieter ab.** PromptQuorum hat die App nicht ausgeführt und ihren Datenverkehr nicht geprüft."
        ],
        "items": [
          "Projekte und Medien liegen laut README und About-Seite standardmäßig lokal (bei der Open-Source-Edition in ~/.openchatcut).",
          "Die Erklärung sagt, dass KI-Anfragen aus dem Desktop-Editor vom gewählten Modellanbieter verarbeitet werden und Prompts, Projektkontext oder Medien enthalten können.",
          "Die Erklärung sagt außerdem, die Pro-Produktseite sei kein Versprechen identischer Datenflüsse wie bei der Open-Source-Edition.",
          "Pro braucht ein OpenChatCut-Konto, und laut Nutzungsbedingungen gilt eine Lizenz für zwei Geräte gleichzeitig.",
          "Die macOS-Pakete der Open-Source-Edition sind nicht signiert oder notarisiert und der Pro-Windows-Installer ist nicht codesigniert, daher kann das System Warnungen zeigen.",
          "Erklärung, Bedingungen und About-Seite nennen weder Firma noch Adresse noch Land."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenChatCut im Vergleich",
        "content": [
          "Diese Videowerkzeuge stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "OpenChatCut",
            "Wählen, wenn": "Sie einen Agenten auf einer echten Timeline wollen und Cloud-Modelle oder eine Bezahl-Edition akzeptieren",
            "Preis": "Kostenlos (AGPL); Pro ab 9,90 $/Monat"
          },
          {
            "Werkzeug": "[FableCut](/de/power-local-llm/fablecut-review)",
            "Wählen, wenn": "Sie einen kostenlosen Browser-Editor wollen, den Agenten über MCP steuern",
            "Preis": "Kostenlos, MIT"
          },
          {
            "Werkzeug": "[FunClip](/de/power-local-llm/funclip-review)",
            "Wählen, wenn": "Sie sprachbasiertes Clipping selbst hosten wollen",
            "Preis": "Kostenlos, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist OpenChatCut kostenlos?",
            "a": "Die Open-Source-Edition ist unter AGPL-3.0-or-later kostenlos. Pro ist kostenpflichtig: nach 7 Tagen Test kostet es laut Preisseite am 22. Dezember 2026 199 $ einmalig, 99 $ pro Jahr oder 9,90 $ pro Monat; Modellanbieter berechnen separat. Preise in Deutschland können abweichen."
          },
          {
            "q": "Funktioniert OpenChatCut offline?",
            "a": "Laut Projekt hängen der Kernschnitt und lokale Projekte nicht von Cloud-Diensten ab, und Pro kann 22 geladene Modelle offline ausführen. Die Open-Source-Edition braucht für Agent und Transkription einen Modellanbieter. PromptQuorum hat den Offline-Betrieb nicht getestet."
          },
          {
            "q": "Ist OpenChatCut dasselbe wie ChatCut?",
            "a": "Nein. README und Website-Fußzeile nennen OpenChatCut unabhängig und nicht mit ChatCut, Inc. verbunden."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "OpenChatCut passt zu Menschen, die einen KI-Agenten auf einer bearbeitbaren Mehrspur-Timeline wollen und in der kostenlosen Edition Cloud-Modelle akzeptieren oder für lokale Modelle Pro bezahlen.",
          "Die Vorbehalte: lokale KI nur in Pro, Pro ist proprietär und braucht ein Konto, die Erklärung nennt weder Firma noch Land, und das Projekt beschreibt sich als noch in Entwicklung. Nicht selbst getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub-README](https://github.com/0xsline/OpenChatCut) — Funktionen, Installation und Lizenz.",
          "[Releases](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — Version 0.2.18 und Installer.",
          "[OpenChatCut-Website](https://openchatcut.com) — Überblick und Download-Seite.",
          "[Preise](https://openchatcut.com/pricing) — Pro-Tarife und Testphase.",
          "[Editionsvergleich](https://openchatcut.com/docs/editions) — Open Source gegen Pro.",
          "[Datenschutzerklärung](https://openchatcut.com/privacy-policy) — Website-Daten und KI-Anfragen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[FableCut im Test](/de/power-local-llm/fablecut-review) — ein kostenloser Browser-Videoeditor, den KI-Agenten über MCP steuern.",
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
    "heroImage": "/images/openchatcut-review-hero-es.webp",
    "title": "Reseña de OpenChatCut: editor de vídeo con IA y agente de chat",
    "seoTitle": "Reseña de OpenChatCut: editor de vídeo con IA abierto",
    "intro": "OpenChatCut es un editor de vídeo con IA, agente de chat y línea de tiempo multipista, con una edición gratuita de código abierto y una edición Pro de pago. La reseña cubre diferencias, IA local, precios y privacidad.",
    "metaDescription": "OpenChatCut es un editor de vídeo con IA (AGPL) donde un agente edita una línea de tiempo real; Pro añade modelos locales. Ediciones, precios y privacidad.",
    "twitterDescription": "Reseña de OpenChatCut: editor de vídeo con IA y agente sobre una línea de tiempo real. Edición AGPL gratuita, Pro con modelos locales. Sin pruebas propias.",
    "audience": "Creadores de vídeo y desarrolladores que quieren que un agente de IA edite una línea de tiempo real y aceptan modelos en la nube en la edición gratuita o pagar Pro para tener modelos locales.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openchatcut review",
    "targetKeywords": [
      "reseña openchatcut",
      "alternativa open source a chatcut",
      "editor de vídeo con ia",
      "editor de vídeo con agente mcp",
      "edición de vídeo con ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenChatCut es un editor de vídeo con IA en el que un agente de chat edita una línea de tiempo multipista real, con una edición gratuita de código abierto AGPL y una edición Pro de pago, aparte.** Según el proyecto, los modelos de IA locales son una función de Pro, mientras que la edición de código abierto usa modelos en la nube con tus propias claves de API. Esta reseña se basa en el repositorio, el sitio web y la documentación, no en pruebas propias.",
    "quickAnswerTop": {
      "es": {
        "question": "¿OpenChatCut funciona en local?",
        "answer": "En parte, y depende de la edición. Los proyectos y el material se guardan en local por defecto en ambas. La edición de código abierto envía las peticiones de IA al proveedor de modelos que configures, mientras que Pro añade 22 modelos sin conexión descargables, según la documentación del proyecto.",
        "bullets": [
          "Código abierto: AGPL-3.0-or-later, gratis. Pro: propietario, prueba de 7 días.",
          "Precios de Pro el 22 de diciembre de 2026: 199 $ una vez, 99 $ al año o 9,90 $ al mes.",
          "Código abierto 0.2.18 (13 de diciembre de 2026); Pro 6.2.0 (21 de diciembre de 2026)."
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
        "label": "Obtener OpenChatCut",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-openchatcut"
      },
      {
        "label": "Código abierto y Pro",
        "anchor": "editions-and-local-ai"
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
            "text": "OpenChatCut es un editor de vídeo con IA en el que un agente de chat edita una línea de tiempo real."
          },
          {
            "type": "plain-terms",
            "text": "Describes el montaje en el chat, el agente cambia pistas, subtítulos y efectos en una línea de tiempo multipista que puedes seguir editando a mano, y Codex o Claude Code pueden controlar el mismo proyecto por MCP."
          }
        ],
        "items": [
          "Hay dos ediciones: una edición gratuita de código abierto AGPL (0.2.18) y una edición Pro propietaria de pago (6.2.0).",
          "Los modelos de IA locales son una función de Pro; la edición de código abierto usa modelos en la nube con tus propias claves.",
          "Pro cuesta 199 $ una vez, 99 $ al año o 9,90 $ al mes tras 7 días de prueba, más las tarifas de los modelos.",
          "La política de privacidad cubre el sitio web; las peticiones de IA van al proveedor que elijas y pueden incluir material.",
          "El proyecto afirma no estar vinculado a ChatCut, Inc."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener OpenChatCut",
        "content": [
          "**Descarga el instalador de código abierto desde GitHub Releases o el instalador de Pro desde la página de descarga.** El sitio también enlaza los precios y una comparación de las dos ediciones."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[openchatcut.com](https://openchatcut.com)"
          },
          {
            "Elemento": "Precios",
            "Enlace": "[Precios](https://openchatcut.com/pricing)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Página de descarga](https://openchatcut.com/download)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[0xsline/OpenChatCut en GitHub](https://github.com/0xsline/OpenChatCut)"
          },
          {
            "Elemento": "Comparación de ediciones",
            "Enlace": "[Cómo se diferencian las ediciones](https://openchatcut.com/docs/editions)"
          }
        ],
        "note": "La versión de código abierto 0.2.18 incluye instaladores DMG para Mac con Apple Silicon e Intel, un instalador de Windows x64 y un AppImage de Linux x64; según el README, los paquetes de macOS aún no están firmados ni notarizados. Pro 6.2.0 solo se ofrece para macOS y Windows; la página de descarga dice que los instaladores de macOS están notarizados y el de Windows no está firmado. La prueba de Pro empieza en el primer inicio con conexión y Pro se desbloquea iniciando sesión con una cuenta de OpenChatCut."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "OpenChatCut"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "OpenChatCut": "0.2.18 código abierto (13 de diciembre de 2026); Pro 6.2.0 (21 de diciembre de 2026)"
          },
          {
            "Atributo": "Última actualización",
            "OpenChatCut": "21 de diciembre de 2026 (últimos commits del repositorio; Pro 6.2.0 el mismo día)"
          },
          {
            "Atributo": "Licencia",
            "OpenChatCut": "AGPL-3.0-or-later (código abierto); Pro es propietario"
          },
          {
            "Atributo": "Plataforma",
            "OpenChatCut": "Código abierto: Windows, macOS, Linux; Pro: macOS 11+ y Windows x64"
          },
          {
            "Atributo": "IA",
            "OpenChatCut": "Modelos en la nube con tus claves; Pro añade 22 modelos locales"
          },
          {
            "Atributo": "Precio",
            "OpenChatCut": "Código abierto gratis; Pro 199 $ de por vida, 99 $/año o 9,90 $/mes"
          },
          {
            "Atributo": "Creador",
            "OpenChatCut": "Cuenta individual de GitHub 0xsline; el sitio no nombra empresa ni país"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openchatcut",
        "title": "Qué hace OpenChatCut",
        "content": [
          "**OpenChatCut pretende que un agente de IA edite un proyecto de vídeo real en lugar de generar un render único.** Según el README, cada acción del agente se convierte en pistas, clips, subtítulos, transiciones y efectos que puedes seguir cambiando a mano, deshacer o pasar a otro agente.",
          "El editor tiene una línea de tiempo multipista con fotogramas clave, cortes guiados por la transcripción, subtítulos, gráficos en movimiento y exportación a MP4, audio, subtítulos y FCPXML. Codex o Claude Code pueden controlar un proyecto mediante un endpoint MCP local.",
          "El README dice que el proyecto es independiente y no está vinculado al producto comercial ChatCut. Se describe como en desarrollo activo, con un formato de proyecto que cambia."
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "Código abierto y Pro: qué se ejecuta dónde",
        "content": [
          "**Las dos ediciones son software distinto, y los modelos de IA locales solo existen en Pro.** La tabla sigue la comparación de ediciones del propio proyecto."
        ],
        "columns": [
          "Aspecto",
          "Código abierto",
          "Pro"
        ],
        "rows": [
          {
            "Aspecto": "Licencia y precio",
            "Código abierto": "AGPL-3.0-or-later, gratis",
            "Pro": "Propietario; 7 días de prueba y luego de pago"
          },
          {
            "Aspecto": "Plataformas",
            "Código abierto": "macOS, Windows, Linux o desde el código",
            "Pro": "macOS 11+ y Windows x64"
          },
          {
            "Aspecto": "Modelos de IA locales",
            "Código abierto": "Ninguno",
            "Pro": "22 modelos sin conexión tras la descarga"
          },
          {
            "Aspecto": "Transcripción",
            "Código abierto": "Transcripción en la nube",
            "Pro": "Local con FunASR, SenseVoice o Whisper"
          },
          {
            "Aspecto": "Modelos del agente",
            "Código abierto": "Tus propias claves de API",
            "Pro": "Tus claves (unos 20 proveedores)"
          },
          {
            "Aspecto": "MCP",
            "Código abierto": "Un sentido: agentes externos controlan el proyecto",
            "Pro": "Doble sentido"
          },
          {
            "Aspecto": "Grabación",
            "Código abierto": "Locución con micrófono",
            "Pro": "Micrófono, pantalla y cámara"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**La política de privacidad cubre el sitio web y las cuentas; adónde van las peticiones de IA depende del proveedor que elijas.** PromptQuorum no ejecutó la aplicación ni inspeccionó su tráfico."
        ],
        "items": [
          "Los proyectos y el material se guardan en local por defecto (en ~/.openchatcut en la edición de código abierto), según el README y la página Acerca de.",
          "La política dice que las peticiones de IA del editor de escritorio las gestiona el proveedor de modelos que elijas y pueden incluir prompts, contexto del proyecto o material.",
          "La política también dice que la página de producto de Pro no es una promesa de flujos de datos idénticos a los de la edición de código abierto.",
          "Pro necesita una cuenta de OpenChatCut y, según las condiciones, una licencia sirve para dos dispositivos a la vez.",
          "Los paquetes de macOS de la edición de código abierto no están firmados ni notarizados y el instalador de Pro para Windows no tiene firma de código, así que el sistema puede mostrar avisos.",
          "La política, las condiciones y la página Acerca de no nombran empresa, dirección ni país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenChatCut frente a las alternativas",
        "content": [
          "Estas herramientas de vídeo también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela cuando",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "OpenChatCut",
            "Elígela cuando": "Quieres un agente sobre una línea de tiempo real y aceptas modelos en la nube o una edición de pago",
            "Precio": "Gratis (AGPL); Pro desde 9,90 $/mes"
          },
          {
            "Herramienta": "[FableCut](/es/power-local-llm/fablecut-review)",
            "Elígela cuando": "Quieres un editor gratuito en el navegador que los agentes controlen por MCP",
            "Precio": "Gratis, MIT"
          },
          {
            "Herramienta": "[FunClip](/es/power-local-llm/funclip-review)",
            "Elígela cuando": "Quieres alojar tú mismo un recorte guiado por voz",
            "Precio": "Gratis, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis OpenChatCut?",
            "a": "La edición de código abierto es gratuita bajo AGPL-3.0-or-later. Pro es de pago: tras 7 días de prueba cuesta 199 $ una vez, 99 $ al año o 9,90 $ al mes según la página de precios el 22 de diciembre de 2026, y los proveedores de modelos cobran aparte. Los precios en tu país pueden variar."
          },
          {
            "q": "¿Funciona OpenChatCut sin conexión?",
            "a": "El proyecto dice que la edición básica de la línea de tiempo y los proyectos locales no dependen de servicios en la nube, y que Pro puede ejecutar 22 modelos descargados sin conexión. La edición de código abierto necesita un proveedor de modelos para el agente y la transcripción. PromptQuorum no probó el uso sin conexión."
          },
          {
            "q": "¿Es OpenChatCut lo mismo que ChatCut?",
            "a": "No. El README y el pie del sitio dicen que OpenChatCut es independiente y no está vinculado a ChatCut, Inc."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "OpenChatCut encaja con quien quiere un agente de IA sobre una línea de tiempo multipista editable y acepta modelos en la nube en la edición gratuita o paga Pro para tener modelos locales.",
          "Las reservas: la IA local es solo de Pro, Pro es propietario y exige una cuenta, la política no nombra empresa ni país, y el proyecto se describe como en evolución. No se probó en la práctica."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de GitHub](https://github.com/0xsline/OpenChatCut) — funciones, instalación y licencia.",
          "[Releases](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — versión 0.2.18 e instaladores.",
          "[Sitio de OpenChatCut](https://openchatcut.com) — resumen y página de descarga.",
          "[Precios](https://openchatcut.com/pricing) — planes de Pro y la prueba.",
          "[Comparación de ediciones](https://openchatcut.com/docs/editions) — código abierto frente a Pro.",
          "[Política de privacidad](https://openchatcut.com/privacy-policy) — datos del sitio y peticiones de IA."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de FableCut](/es/power-local-llm/fablecut-review) — un editor de vídeo gratuito en el navegador que los agentes de IA controlan por MCP.",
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
    "heroImage": "/images/openchatcut-review-hero-fr.webp",
    "title": "Test d’OpenChatCut : éditeur vidéo IA avec agent de chat",
    "seoTitle": "Test d’OpenChatCut : éditeur vidéo IA open source",
    "intro": "OpenChatCut est un éditeur vidéo IA avec agent de chat et timeline multipiste, proposé en édition open source gratuite et en édition Pro payante. Le test couvre les différences, l’IA locale, les prix et la confidentialité.",
    "metaDescription": "OpenChatCut est un éditeur vidéo IA (AGPL) où un agent modifie une vraie timeline ; Pro ajoute des modèles locaux. Éditions, prix, confidentialité.",
    "twitterDescription": "Test d’OpenChatCut : éditeur vidéo IA avec agent sur une vraie timeline. Édition AGPL gratuite, Pro avec modèles locaux. Sources vérifiées, non testé.",
    "audience": "Créateurs vidéo et développeurs qui veulent qu’un agent IA modifie une vraie timeline et acceptent des modèles cloud dans l’édition gratuite ou une édition Pro payante pour les modèles locaux.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openchatcut review",
    "targetKeywords": [
      "test openchatcut",
      "alternative open source à chatcut",
      "éditeur vidéo ia",
      "éditeur vidéo agent mcp",
      "montage vidéo ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenChatCut est un éditeur vidéo IA dans lequel un agent de chat modifie une vraie timeline multipiste ; il existe une édition open source AGPL gratuite et une édition Pro payante distincte.** Selon le projet, les modèles d’IA locaux sont une fonction de Pro, tandis que l’édition open source utilise des modèles cloud avec vos propres clés d’API. Ce test repose sur le dépôt, le site web et la documentation, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "OpenChatCut fonctionne-t-il en local ?",
        "answer": "En partie, et cela dépend de l’édition. Les projets et les médias sont stockés en local par défaut dans les deux. L’édition open source envoie les requêtes d’IA au fournisseur de modèles que vous configurez, tandis que Pro ajoute 22 modèles hors ligne téléchargeables, d’après la documentation du projet.",
        "bullets": [
          "Open source : AGPL-3.0-or-later, gratuit. Pro : propriétaire, essai de 7 jours.",
          "Prix de Pro au 22 décembre 2026 : 199 $ une fois, 99 $ par an ou 9,90 $ par mois.",
          "Open source 0.2.18 (13 décembre 2026) ; Pro 6.2.0 (21 décembre 2026)."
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
        "label": "Obtenir OpenChatCut",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-openchatcut"
      },
      {
        "label": "Open source et Pro",
        "anchor": "editions-and-local-ai"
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
            "text": "OpenChatCut est un éditeur vidéo IA dans lequel un agent de chat modifie une vraie timeline."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez le montage dans le chat, l’agent modifie pistes, sous-titres et effets sur une timeline multipiste que vous pouvez toujours retoucher à la main, et Codex ou Claude Code peuvent piloter le même projet via MCP."
          }
        ],
        "items": [
          "Il existe deux éditions : une édition open source AGPL gratuite (0.2.18) et une édition Pro propriétaire payante (6.2.0).",
          "Les modèles d’IA locaux sont une fonction de Pro ; l’édition open source utilise des modèles cloud avec vos propres clés.",
          "Pro coûte 199 $ une fois, 99 $ par an ou 9,90 $ par mois après 7 jours d’essai, plus les frais des modèles.",
          "La politique de confidentialité couvre le site web ; les requêtes d’IA vont au fournisseur choisi et peuvent contenir des médias.",
          "Le projet indique n’être affilié à ChatCut, Inc."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir OpenChatCut",
        "content": [
          "**Téléchargez l’installateur open source depuis GitHub Releases ou l’installateur Pro depuis la page de téléchargement.** Le site renvoie aussi vers les tarifs et une comparaison des deux éditions."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[openchatcut.com](https://openchatcut.com)"
          },
          {
            "Élément": "Tarifs",
            "Lien": "[Tarifs](https://openchatcut.com/pricing)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Page de téléchargement](https://openchatcut.com/download)"
          },
          {
            "Élément": "Code source",
            "Lien": "[0xsline/OpenChatCut sur GitHub](https://github.com/0xsline/OpenChatCut)"
          },
          {
            "Élément": "Comparaison des éditions",
            "Lien": "[En quoi les éditions diffèrent](https://openchatcut.com/docs/editions)"
          }
        ],
        "note": "La version open source 0.2.18 comprend des installateurs DMG pour Mac Apple Silicon et Intel, un installateur Windows x64 et un AppImage Linux x64 ; selon le README, les paquets macOS ne sont pas encore signés ni notarisés. Pro 6.2.0 n’existe que pour macOS et Windows ; la page de téléchargement indique que les installateurs macOS sont notarisés et que l’installateur Windows n’est pas signé. L’essai de Pro démarre au premier lancement en ligne et Pro se débloque en se connectant avec un compte OpenChatCut."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "OpenChatCut"
        ],
        "rows": [
          {
            "Critère": "Version",
            "OpenChatCut": "0.2.18 open source (13 décembre 2026) ; Pro 6.2.0 (21 décembre 2026)"
          },
          {
            "Critère": "Dernière mise à jour",
            "OpenChatCut": "21 décembre 2026 (derniers commits du dépôt ; Pro 6.2.0 le même jour)"
          },
          {
            "Critère": "Licence",
            "OpenChatCut": "AGPL-3.0-or-later (open source) ; Pro est propriétaire"
          },
          {
            "Critère": "Plateforme",
            "OpenChatCut": "Open source : Windows, macOS, Linux ; Pro : macOS 11+ et Windows x64"
          },
          {
            "Critère": "IA",
            "OpenChatCut": "Modèles cloud avec vos clés ; Pro ajoute 22 modèles locaux"
          },
          {
            "Critère": "Prix",
            "OpenChatCut": "Open source gratuit ; Pro 199 $ à vie, 99 $/an ou 9,90 $/mois"
          },
          {
            "Critère": "Éditeur",
            "OpenChatCut": "Compte GitHub individuel 0xsline ; le site ne nomme ni société ni pays"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openchatcut",
        "title": "Ce que fait OpenChatCut",
        "content": [
          "**OpenChatCut veut permettre à un agent IA de modifier un vrai projet vidéo plutôt que de produire un rendu unique.** Selon le README, chaque action de l’agent devient des pistes, clips, sous-titres, transitions et effets que vous pouvez encore modifier à la main, annuler ou confier à un autre agent.",
          "L’éditeur offre une timeline multipiste avec images clés, coupes pilotées par la transcription, sous-titres, motion design et exports en MP4, audio, sous-titres et FCPXML. Codex ou Claude Code peuvent piloter un projet via un point d’accès MCP local.",
          "Le README précise que le projet est indépendant et non affilié au produit commercial ChatCut. Il se décrit comme en développement actif, avec un format de projet qui évolue."
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "Open source et Pro : ce qui tourne où",
        "content": [
          "**Les deux éditions sont des logiciels distincts et les modèles d’IA locaux n’existent que dans Pro.** Le tableau suit la comparaison des éditions du projet."
        ],
        "columns": [
          "Élément",
          "Open source",
          "Pro"
        ],
        "rows": [
          {
            "Élément": "Licence et prix",
            "Open source": "AGPL-3.0-or-later, gratuit",
            "Pro": "Propriétaire ; essai de 7 jours puis payant"
          },
          {
            "Élément": "Plateformes",
            "Open source": "macOS, Windows, Linux ou depuis les sources",
            "Pro": "macOS 11+ et Windows x64"
          },
          {
            "Élément": "Modèles d’IA locaux",
            "Open source": "Aucun",
            "Pro": "22 modèles hors ligne après téléchargement"
          },
          {
            "Élément": "Transcription",
            "Open source": "Transcription cloud",
            "Pro": "Locale avec FunASR, SenseVoice ou Whisper"
          },
          {
            "Élément": "Modèles de l’agent",
            "Open source": "Vos propres clés d’API",
            "Pro": "Vos clés (environ 20 fournisseurs)"
          },
          {
            "Élément": "MCP",
            "Open source": "Sens unique : des agents externes pilotent le projet",
            "Pro": "Double sens"
          },
          {
            "Élément": "Enregistrement",
            "Open source": "Voix off au micro",
            "Pro": "Micro, écran et caméra"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**La politique de confidentialité couvre le site web et les comptes ; la destination des requêtes d’IA dépend du fournisseur choisi.** PromptQuorum n’a pas exécuté l’application ni inspecté son trafic."
        ],
        "items": [
          "Les projets et les médias sont stockés en local par défaut (dans ~/.openchatcut pour l’édition open source), selon le README et la page À propos.",
          "La politique indique que les requêtes d’IA de l’éditeur de bureau sont traitées par le fournisseur de modèles choisi et peuvent contenir des prompts, le contexte du projet ou des médias.",
          "La politique précise aussi que la page produit de Pro n’est pas une promesse de flux de données identiques à ceux de l’édition open source.",
          "Pro exige un compte OpenChatCut et, selon les conditions, une licence sert sur deux appareils à la fois.",
          "Les paquets macOS de l’édition open source ne sont ni signés ni notarisés et l’installateur Windows de Pro n’est pas signé, donc le système peut afficher des avertissements.",
          "La politique, les conditions et la page À propos ne nomment ni société, ni adresse, ni pays."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenChatCut face aux alternatives",
        "content": [
          "Ces outils vidéo figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "OpenChatCut",
            "À choisir si": "Vous voulez un agent sur une vraie timeline et acceptez des modèles cloud ou une édition payante",
            "Prix": "Gratuit (AGPL) ; Pro dès 9,90 $/mois"
          },
          {
            "Outil": "[FableCut](/fr/power-local-llm/fablecut-review)",
            "À choisir si": "Vous voulez un éditeur gratuit dans le navigateur piloté par des agents via MCP",
            "Prix": "Gratuit, MIT"
          },
          {
            "Outil": "[FunClip](/fr/power-local-llm/funclip-review)",
            "À choisir si": "Vous voulez héberger vous-même un découpage guidé par la parole",
            "Prix": "Gratuit, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenChatCut est-il gratuit ?",
            "a": "L’édition open source est gratuite sous AGPL-3.0-or-later. Pro est payant : après 7 jours d’essai, il coûte 199 $ une fois, 99 $ par an ou 9,90 $ par mois selon la page des tarifs au 22 décembre 2026, et les fournisseurs de modèles facturent à part. Les prix locaux peuvent varier."
          },
          {
            "q": "OpenChatCut fonctionne-t-il hors ligne ?",
            "a": "Le projet indique que le montage de base et les projets locaux ne dépendent pas de services cloud et que Pro peut exécuter 22 modèles téléchargés hors ligne. L’édition open source a besoin d’un fournisseur de modèles pour l’agent et la transcription. PromptQuorum n’a pas testé l’usage hors ligne."
          },
          {
            "q": "OpenChatCut est-il la même chose que ChatCut ?",
            "a": "Non. Le README et le pied de page du site indiquent qu’OpenChatCut est indépendant et non affilié à ChatCut, Inc."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OpenChatCut convient à ceux qui veulent un agent IA sur une timeline multipiste modifiable et acceptent des modèles cloud dans l’édition gratuite, ou paient Pro pour obtenir des modèles locaux.",
          "Les réserves : l’IA locale est réservée à Pro, Pro est propriétaire et exige un compte, la politique ne nomme ni société ni pays, et le projet se décrit comme encore en évolution. Il n’a pas été testé en pratique."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README GitHub](https://github.com/0xsline/OpenChatCut) — fonctions, installation et licence.",
          "[Releases](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — version 0.2.18 et installateurs.",
          "[Site OpenChatCut](https://openchatcut.com) — présentation et page de téléchargement.",
          "[Tarifs](https://openchatcut.com/pricing) — formules Pro et essai.",
          "[Comparaison des éditions](https://openchatcut.com/docs/editions) — open source contre Pro.",
          "[Politique de confidentialité](https://openchatcut.com/privacy-policy) — données du site et requêtes d’IA."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de FableCut](/fr/power-local-llm/fablecut-review) — un éditeur vidéo gratuit dans le navigateur piloté par des agents IA via MCP.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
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
    "heroImage": "/images/openchatcut-review-hero-ja.webp",
    "title": "OpenChatCutレビュー：チャットエージェント搭載のAI動画エディター",
    "seoTitle": "OpenChatCutレビュー：オープンソースのAI動画編集",
    "intro": "OpenChatCutは、チャットエージェントとマルチトラックタイムラインを備えたAI動画エディターで、無料のオープンソース版と有料のPro版があります。違い、ローカルAI、料金、プライバシーを解説します。",
    "metaDescription": "OpenChatCutはエージェントが本物のタイムラインを編集するAGPLのAI動画エディター。Pro版はローカルモデル付き。版の違い、料金、プライバシーを解説。",
    "twitterDescription": "OpenChatCutレビュー：本物のタイムラインをエージェントが編集するAI動画エディター。無料のAGPL版と、ローカルモデル付きの有料Pro版。情報源を確認、実機検証は未実施。",
    "audience": "本物のタイムラインをAIエージェントに編集させたい動画制作者や開発者で、無料版ではクラウドモデルを受け入れるか、ローカルモデルのために有料のPro版を使う方。",
    "readTime": "読了6分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openchatcut review",
    "targetKeywords": [
      "openchatcut レビュー",
      "chatcut オープンソース 代替",
      "AI動画編集",
      "エージェント 動画編集 MCP",
      "ローカルAI 動画編集"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenChatCutは、チャットエージェントが本物のマルチトラックタイムラインを編集するAI動画エディターで、無料のAGPLオープンソース版と、別の有料Pro版があります。** プロジェクトによると、ローカルAIモデルはPro版の機能で、オープンソース版は自分のAPIキーでクラウドモデルを使います。このレビューはリポジトリ、公式サイト、ドキュメントに基づいており、実機での検証は行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenChatCutはローカルで動きますか？",
        "answer": "一部のみで、版によって異なります。プロジェクトとメディアは、どちらの版でも既定ではローカルに保存されます。オープンソース版はAIリクエストを設定したモデル提供元に送り、Pro版はプロジェクトのドキュメントによるとダウンロード可能なオフラインモデルを22個追加します。",
        "bullets": [
          "オープンソース版：AGPL-3.0-or-later、無料。Pro版：プロプライエタリ、7日間の試用。",
          "2026年12月22日時点のPro版料金：買い切り199ドル、年額99ドル、月額9.9ドル。",
          "オープンソース版0.2.18（2026年12月13日）、Pro版6.2.0（2026年12月21日）。"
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
        "label": "OpenChatCutの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "機能",
        "anchor": "what-is-openchatcut"
      },
      {
        "label": "オープンソース版とPro版",
        "anchor": "editions-and-local-ai"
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
            "text": "OpenChatCutは、チャットエージェントが本物のタイムラインを編集するAI動画エディターです。"
          },
          {
            "type": "plain-terms",
            "text": "チャットで編集内容を伝えると、エージェントがマルチトラックのタイムライン上でトラック、字幕、エフェクトを変更します。手作業での編集も続けられ、CodexやClaude Codeが同じプロジェクトをMCP経由で操作することもできます。"
          }
        ],
        "items": [
          "版は2つあり、無料のAGPLオープンソース版（0.2.18）と、プロプライエタリな有料Pro版（6.2.0）です。",
          "ローカルAIモデルはPro版の機能で、オープンソース版は自分のキーでクラウドモデルを使います。",
          "Pro版は7日間の試用後、買い切り199ドル、年額99ドル、月額9.9ドルで、モデルの利用料は別です。",
          "プライバシーポリシーは公式サイトを対象としており、AIリクエストは選んだ提供元に送られ、メディアが含まれることがあります。",
          "プロジェクトは、ChatCut, Inc.とは無関係だと述べています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenChatCutを入手する",
        "content": [
          "**オープンソース版のインストーラーはGitHub Releasesから、Pro版のインストーラーはダウンロードページから入手します。** サイトには料金ページと、2つの版の比較ページへのリンクもあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[openchatcut.com](https://openchatcut.com)"
          },
          {
            "項目": "料金",
            "リンク": "[料金](https://openchatcut.com/pricing)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[ダウンロードページ](https://openchatcut.com/download)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubの0xsline/OpenChatCut](https://github.com/0xsline/OpenChatCut)"
          },
          {
            "項目": "版の比較",
            "リンク": "[2つの版の違い](https://openchatcut.com/docs/editions)"
          }
        ],
        "note": "オープンソース版0.2.18には、Apple SiliconとIntel Mac用のDMGインストーラー、x64のWindowsインストーラー、x64のLinux AppImageがあり、READMEによるとmacOS用パッケージはまだ署名も公証もされていません。Pro版6.2.0はmacOSとWindowsのみで、ダウンロードページによるとmacOS用インストーラーは公証済み、Windows用はコード署名されていません。Pro版の試用は初回のオンライン起動で始まり、OpenChatCutアカウントでサインインするとPro版が有効になります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "OpenChatCut"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "OpenChatCut": "オープンソース版0.2.18（2026年12月13日）、Pro版6.2.0（2026年12月21日）"
          },
          {
            "項目": "最終更新",
            "OpenChatCut": "2026年12月21日（リポジトリの最新コミット。Pro版6.2.0も同日）"
          },
          {
            "項目": "ライセンス",
            "OpenChatCut": "AGPL-3.0-or-later（オープンソース版）。Pro版はプロプライエタリ"
          },
          {
            "項目": "対応OS",
            "OpenChatCut": "オープンソース版：Windows、macOS、Linux。Pro版：macOS 11以降とWindows x64"
          },
          {
            "項目": "AI",
            "OpenChatCut": "自分のキーでクラウドモデル。Pro版はローカルモデル22個を追加"
          },
          {
            "項目": "料金",
            "OpenChatCut": "オープンソース版は無料。Pro版は買い切り199ドル、年額99ドル、月額9.9ドル"
          },
          {
            "項目": "開発元",
            "OpenChatCut": "個人のGitHubアカウント0xsline。サイトは会社名も国も明記していません"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openchatcut",
        "title": "OpenChatCutでできること",
        "content": [
          "**OpenChatCutは、1回きりのレンダリングではなく、本物の動画プロジェクトをAIエージェントに編集させることを目指しています。** READMEによると、エージェントの操作はすべてトラック、クリップ、字幕、トランジション、エフェクトになり、手作業での変更、取り消し、別のエージェントへの引き継ぎができます。",
          "編集画面にはキーフレーム付きのマルチトラックタイムライン、文字起こしに基づくカット、字幕、モーショングラフィックスがあり、MP4、音声、字幕、FCPXMLに書き出せます。CodexやClaude Codeはローカルのエンドポイント経由でMCPからプロジェクトを操作できます。",
          "READMEは、このプロジェクトが独立しており、商用のChatCutとは無関係だと述べています。また、活発に開発中でプロジェクト形式が変わる可能性があるとしています。"
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "オープンソース版とPro版：何がどこで動くか",
        "content": [
          "**2つの版は別のソフトウェアで、ローカルAIモデルはPro版にしかありません。** 表はプロジェクト自身の版の比較に沿っています。"
        ],
        "columns": [
          "項目",
          "オープンソース版",
          "Pro版"
        ],
        "rows": [
          {
            "項目": "ライセンスと料金",
            "オープンソース版": "AGPL-3.0-or-later、無料",
            "Pro版": "プロプライエタリ。7日間の試用後は有料"
          },
          {
            "項目": "対応環境",
            "オープンソース版": "macOS、Windows、Linux、またはソースから",
            "Pro版": "macOS 11以降とWindows x64"
          },
          {
            "項目": "ローカルAIモデル",
            "オープンソース版": "なし",
            "Pro版": "ダウンロード後にオフラインで動く22個"
          },
          {
            "項目": "文字起こし",
            "オープンソース版": "クラウドでの文字起こし",
            "Pro版": "FunASR、SenseVoice、Whisperでローカル実行"
          },
          {
            "項目": "エージェント用モデル",
            "オープンソース版": "自分のAPIキー",
            "Pro版": "自分のキー（約20の提供元）"
          },
          {
            "項目": "MCP",
            "オープンソース版": "一方向：外部エージェントがプロジェクトを操作",
            "Pro版": "双方向"
          },
          {
            "項目": "録画・録音",
            "オープンソース版": "マイクのナレーション",
            "Pro版": "マイク、画面、カメラ"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プライバシーポリシーは公式サイトとアカウントを対象としており、AIリクエストの送信先は選んだ提供元しだいです。** PromptQuorumはアプリを実行しておらず、通信も確認していません。"
        ],
        "items": [
          "READMEとAboutページによると、プロジェクトとメディアは既定でローカルに保存されます（オープンソース版では~/.openchatcut）。",
          "ポリシーによると、デスクトップ版エディターからのAIリクエストは選んだモデル提供元が処理し、プロンプト、プロジェクトの文脈、メディアが含まれることがあります。",
          "ポリシーはまた、Pro版の製品ページはオープンソース版と同じデータの流れを約束するものではないと述べています。",
          "Pro版にはOpenChatCutアカウントが必要で、利用規約によると1つのライセンスを同時に2台で使えます。",
          "オープンソース版のmacOS用パッケージは署名も公証もされておらず、Pro版のWindows用インストーラーはコード署名されていないため、OSが警告を表示することがあります。",
          "ポリシー、利用規約、Aboutページのいずれにも、会社名、住所、国は書かれていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenChatCutと代替ツールの比較",
        "content": [
          "次の動画ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "こんなときに",
          "料金"
        ],
        "rows": [
          {
            "ツール": "OpenChatCut",
            "こんなときに": "本物のタイムライン上のエージェントが欲しく、クラウドモデルか有料版を受け入れられるとき",
            "料金": "無料（AGPL）。Pro版は月額9.9ドルから"
          },
          {
            "ツール": "[FableCut](/ja/power-local-llm/fablecut-review)",
            "こんなときに": "エージェントがMCPで操作する無料のブラウザエディターが欲しいとき",
            "料金": "無料、MIT"
          },
          {
            "ツール": "[FunClip](/ja/power-local-llm/funclip-review)",
            "こんなときに": "音声に基づくクリップ作成を自前でホストしたいとき",
            "料金": "無料、MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenChatCutは無料ですか？",
            "a": "オープンソース版はAGPL-3.0-or-laterのもとで無料です。Pro版は有料で、料金ページによると2026年12月22日時点で7日間の試用後に買い切り199ドル、年額99ドル、月額9.9ドルです。モデル提供元の料金は別にかかります。価格は地域により異なります。"
          },
          {
            "q": "OpenChatCutはオフラインで使えますか？",
            "a": "プロジェクトは、基本的なタイムライン編集とローカルプロジェクトはクラウドサービスに依存せず、Pro版はダウンロードした22個のモデルをオフラインで実行できると述べています。オープンソース版は、エージェントと文字起こしにモデル提供元が必要です。PromptQuorumはオフラインでの利用を検証していません。"
          },
          {
            "q": "OpenChatCutはChatCutと同じものですか？",
            "a": "いいえ。READMEとサイトのフッターは、OpenChatCutが独立しており、ChatCut, Inc.とは無関係だと述べています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "OpenChatCutは、編集可能なマルチトラックタイムライン上でAIエージェントを使いたく、無料版ではクラウドモデルを受け入れるか、ローカルモデルのためにPro版に支払える方に向いています。",
          "留意点：ローカルAIはPro版のみ、Pro版はプロプライエタリでアカウントが必要、ポリシーは会社名も国も示しておらず、プロジェクト自身も発展途上だと述べています。実機での検証は行っていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHubのREADME](https://github.com/0xsline/OpenChatCut) — 機能、インストール方法、ライセンス。",
          "[リリース](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — バージョン0.2.18とインストーラー。",
          "[OpenChatCut公式サイト](https://openchatcut.com) — 概要とダウンロードページ。",
          "[料金](https://openchatcut.com/pricing) — Pro版のプランと試用。",
          "[版の比較](https://openchatcut.com/docs/editions) — オープンソース版とPro版。",
          "[プライバシーポリシー](https://openchatcut.com/privacy-policy) — サイトのデータとAIリクエスト。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[FableCutレビュー](/ja/power-local-llm/fablecut-review) — AIエージェントがMCPで操作する無料のブラウザ動画エディター。",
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
    "heroImage": "/images/openchatcut-review-hero-zh.webp",
    "title": "OpenChatCut 评测：带聊天智能体的 AI 视频编辑器",
    "seoTitle": "OpenChatCut 评测：开源 AI 视频编辑器与 Pro 版",
    "intro": "OpenChatCut 是带聊天智能体和多轨时间线的 AI 视频编辑器，分免费开源版和付费 Pro 版。本评测说明两个版本的差异、本地 AI、价格和隐私。",
    "metaDescription": "OpenChatCut 是 AGPL 许可的 AI 视频编辑器，由智能体编辑真实时间线；Pro 版带本地模型。介绍版本差异、价格和隐私问题。",
    "twitterDescription": "OpenChatCut 评测：智能体在真实时间线上剪辑的 AI 视频编辑器。免费 AGPL 版，付费 Pro 版带本地模型。已核对资料，未做实际测试。",
    "audience": "希望让 AI 智能体编辑真实时间线的视频创作者和开发者，能接受免费版使用云端模型，或为本地模型付费购买 Pro 版。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openchatcut review",
    "targetKeywords": [
      "openchatcut 评测",
      "chatcut 开源替代",
      "AI 视频编辑器",
      "智能体 视频编辑 MCP",
      "本地 AI 视频剪辑"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenChatCut 是一款 AI 视频编辑器，由聊天智能体编辑真实的多轨时间线，提供免费的 AGPL 开源版和独立的付费 Pro 版。** 据项目介绍，本地 AI 模型是 Pro 版功能，开源版则用你自己的 API 密钥调用云端模型。本评测依据代码仓库、官网和文档，未做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "OpenChatCut 能在本地运行吗？",
        "answer": "部分可以，取决于版本。两个版本默认都把项目和媒体保存在本地。开源版把 AI 请求发给你配置的模型服务商，而据项目文档，Pro 版另带 22 个可下载的离线模型。",
        "bullets": [
          "开源版：AGPL-3.0-or-later，免费。Pro 版：专有软件，7 天试用。",
          "2026 年 12 月 22 日的 Pro 价格：一次性 199 美元、每年 99 美元或每月 9.9 美元。",
          "开源版 0.2.18（2026 年 12 月 13 日）；Pro 版 6.2.0（2026 年 12 月 21 日）。"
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
        "label": "获取 OpenChatCut",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-openchatcut"
      },
      {
        "label": "开源版与 Pro 版",
        "anchor": "editions-and-local-ai"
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
            "text": "OpenChatCut 是由聊天智能体编辑真实时间线的 AI 视频编辑器。"
          },
          {
            "type": "plain-terms",
            "text": "你在聊天中描述剪辑要求，智能体在多轨时间线上修改轨道、字幕和特效，你仍可手动继续编辑，Codex 或 Claude Code 也能通过 MCP 操作同一个项目。"
          }
        ],
        "items": [
          "共有两个版本：免费的 AGPL 开源版（0.2.18）和专有的付费 Pro 版（6.2.0）。",
          "本地 AI 模型是 Pro 版功能；开源版用你自己的密钥调用云端模型。",
          "Pro 版试用 7 天后，一次性 199 美元、每年 99 美元或每月 9.9 美元，另需支付模型费用。",
          "隐私政策适用于网站；AI 请求会发给你选择的服务商，可能包含媒体文件。",
          "项目称与 ChatCut, Inc. 没有关联。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 OpenChatCut",
        "content": [
          "**开源版安装包从 GitHub Releases 下载，Pro 版安装包从下载页获取。** 官网还提供价格页和两个版本的对比页。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[openchatcut.com](https://openchatcut.com)"
          },
          {
            "项目": "价格",
            "链接": "[价格](https://openchatcut.com/pricing)"
          },
          {
            "项目": "下载",
            "链接": "[下载页](https://openchatcut.com/download)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 0xsline/OpenChatCut](https://github.com/0xsline/OpenChatCut)"
          },
          {
            "项目": "版本对比",
            "链接": "[两个版本有何不同](https://openchatcut.com/docs/editions)"
          }
        ],
        "note": "开源版 0.2.18 提供适用于 Apple 芯片和 Intel Mac 的 DMG 安装包、x64 Windows 安装程序和 x64 Linux AppImage；据 README，macOS 安装包尚未签名或公证。Pro 版 6.2.0 仅提供 macOS 和 Windows；下载页称 macOS 安装包已公证，Windows 安装程序未做代码签名。Pro 试用从首次联网启动开始，用 OpenChatCut 账号登录即可解锁 Pro。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "OpenChatCut"
        ],
        "rows": [
          {
            "项目": "版本",
            "OpenChatCut": "开源版 0.2.18（2026 年 12 月 13 日）；Pro 版 6.2.0（2026 年 12 月 21 日）"
          },
          {
            "项目": "最近更新",
            "OpenChatCut": "2026 年 12 月 21 日（仓库最新提交；Pro 6.2.0 同日发布）"
          },
          {
            "项目": "许可证",
            "OpenChatCut": "AGPL-3.0-or-later（开源版）；Pro 为专有软件"
          },
          {
            "项目": "平台",
            "OpenChatCut": "开源版：Windows、macOS、Linux；Pro：macOS 11+ 和 Windows x64"
          },
          {
            "项目": "AI",
            "OpenChatCut": "用自己的密钥调用云端模型；Pro 另带 22 个本地模型"
          },
          {
            "项目": "价格",
            "OpenChatCut": "开源版免费；Pro 一次性 199 美元、每年 99 美元或每月 9.9 美元"
          },
          {
            "项目": "开发者",
            "OpenChatCut": "个人 GitHub 账号 0xsline；网站未写明公司或国家"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openchatcut",
        "title": "OpenChatCut 能做什么",
        "content": [
          "**OpenChatCut 希望让 AI 智能体编辑真实的视频项目，而不是只生成一次性的渲染结果。** 据 README，智能体的每个操作都会变成轨道、片段、字幕、转场和特效，你仍可手动修改、撤销，或交给另一个智能体。",
          "编辑器提供带关键帧的多轨时间线、按文字稿剪辑、字幕和动态图形，可导出 MP4、音频、字幕和 FCPXML。Codex 或 Claude Code 可通过本地 MCP 端点操作项目。",
          "README 称该项目独立运作，与商业产品 ChatCut 没有关联，并说明项目仍在积极开发，项目格式会变化。"
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "开源版与 Pro 版：什么在哪里运行",
        "content": [
          "**两个版本是独立的软件，本地 AI 模型只有 Pro 版才有。** 下表依据项目自己的版本对比。"
        ],
        "columns": [
          "项目",
          "开源版",
          "Pro 版"
        ],
        "rows": [
          {
            "项目": "许可与价格",
            "开源版": "AGPL-3.0-or-later，免费",
            "Pro 版": "专有软件；试用 7 天后付费"
          },
          {
            "项目": "平台",
            "开源版": "macOS、Windows、Linux，或从源码运行",
            "Pro 版": "macOS 11+ 和 Windows x64"
          },
          {
            "项目": "本地 AI 模型",
            "开源版": "无",
            "Pro 版": "下载后可离线运行的 22 个模型"
          },
          {
            "项目": "转写",
            "开源版": "云端转写",
            "Pro 版": "用 FunASR、SenseVoice 或 Whisper 本地转写"
          },
          {
            "项目": "智能体模型",
            "开源版": "你自己的 API 密钥",
            "Pro 版": "你自己的密钥（约 20 家服务商）"
          },
          {
            "项目": "MCP",
            "开源版": "单向：外部智能体操作项目",
            "Pro 版": "双向"
          },
          {
            "项目": "录制",
            "开源版": "麦克风配音",
            "Pro 版": "麦克风、屏幕和摄像头"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**隐私政策适用于网站和账号；AI 请求发往哪里取决于你选择的服务商。** PromptQuorum 没有运行该应用，也没有检查其网络流量。"
        ],
        "items": [
          "据 README 和“关于”页，项目和媒体默认保存在本地（开源版位于 ~/.openchatcut）。",
          "政策称，桌面编辑器发出的 AI 请求由你选择的模型服务商处理，可能包含提示词、项目上下文或媒体。",
          "政策还称，Pro 的产品页并不承诺与开源版的数据流相同。",
          "Pro 需要 OpenChatCut 账号，服务条款称一个许可可同时用于两台设备。",
          "开源版的 macOS 安装包未签名也未公证，Pro 的 Windows 安装程序未做代码签名，因此系统可能弹出警告。",
          "政策、条款和“关于”页都没有写明公司、地址或国家。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenChatCut 与替代工具",
        "content": [
          "下列视频工具同样收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "OpenChatCut",
            "适合的情况": "想要真实时间线上的智能体，能接受云端模型或付费版本",
            "价格": "免费（AGPL）；Pro 每月 9.9 美元起"
          },
          {
            "工具": "[FableCut](/zh/power-local-llm/fablecut-review)",
            "适合的情况": "想要由智能体通过 MCP 操作的免费浏览器编辑器",
            "价格": "免费，MIT"
          },
          {
            "工具": "[FunClip](/zh/power-local-llm/funclip-review)",
            "适合的情况": "想要自行部署的语音驱动剪辑",
            "价格": "免费，MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OpenChatCut 免费吗？",
            "a": "开源版在 AGPL-3.0-or-later 下免费。Pro 版收费：据价格页（2026 年 12 月 22 日），试用 7 天后一次性 199 美元、每年 99 美元或每月 9.9 美元，模型服务商另行计费。"
          },
          {
            "q": "OpenChatCut 能离线使用吗？",
            "a": "项目称，基础时间线编辑和本地项目不依赖云服务，Pro 版可离线运行 22 个已下载的模型。开源版的智能体和转写需要模型服务商。PromptQuorum 没有测试离线使用。"
          },
          {
            "q": "OpenChatCut 和 ChatCut 是同一个产品吗？",
            "a": "不是。README 和网站页脚称 OpenChatCut 独立运作，与 ChatCut, Inc. 没有关联。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "OpenChatCut 适合想让 AI 智能体在可编辑的多轨时间线上工作的人：免费版接受云端模型，或为本地模型付费购买 Pro 版。",
          "需要留意：本地 AI 仅限 Pro 版，Pro 为专有软件且需要账号，政策没有写明公司或国家，项目自称仍在演进。未做实际测试。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/0xsline/OpenChatCut) — 功能、安装方式和许可证。",
          "[发布页](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — 0.2.18 版本和安装包。",
          "[OpenChatCut 官网](https://openchatcut.com) — 概览和下载页。",
          "[价格](https://openchatcut.com/pricing) — Pro 方案和试用。",
          "[版本对比](https://openchatcut.com/docs/editions) — 开源版与 Pro 版。",
          "[隐私政策](https://openchatcut.com/privacy-policy) — 网站数据和 AI 请求。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[FableCut 评测](/zh/power-local-llm/fablecut-review) — 由 AI 智能体通过 MCP 操作的免费浏览器视频编辑器。",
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
    "heroImage": "/images/openchatcut-review-hero-pt.webp",
    "title": "Análise do OpenChatCut: editor de vídeo com IA e agente de chat",
    "seoTitle": "Análise do OpenChatCut: editor de vídeo com IA aberto",
    "intro": "O OpenChatCut é um editor de vídeo com IA, agente de chat e linha do tempo multipista, em uma edição gratuita de código aberto e uma edição Pro paga. A análise cobre diferenças, IA local, preços e privacidade.",
    "metaDescription": "O OpenChatCut é um editor de vídeo com IA (AGPL) em que um agente edita uma linha do tempo real; o Pro traz modelos locais. Edições, preços, privacidade.",
    "twitterDescription": "Análise do OpenChatCut: editor de vídeo com IA e agente sobre uma linha do tempo real. Edição AGPL gratuita, Pro com modelos locais. Sem teste prático.",
    "audience": "Criadores de vídeo e desenvolvedores que querem que um agente de IA edite uma linha do tempo real e aceitam modelos na nuvem na edição gratuita ou pagar o Pro para ter modelos locais.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openchatcut review",
    "targetKeywords": [
      "análise openchatcut",
      "alternativa open source ao chatcut",
      "editor de vídeo com ia",
      "editor de vídeo com agente mcp",
      "edição de vídeo com ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O OpenChatCut é um editor de vídeo com IA em que um agente de chat edita uma linha do tempo multipista real, com uma edição gratuita de código aberto AGPL e uma edição Pro paga, separada.** Segundo o projeto, os modelos de IA locais são um recurso do Pro, enquanto a edição de código aberto usa modelos na nuvem com suas próprias chaves de API. Esta análise se baseia no repositório, no site e na documentação, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O OpenChatCut roda localmente?",
        "answer": "Em parte, e depende da edição. Projetos e mídia ficam salvos localmente por padrão nas duas. A edição de código aberto envia as solicitações de IA ao provedor de modelos que você configurar, enquanto o Pro acrescenta 22 modelos offline para baixar, segundo a documentação do projeto.",
        "bullets": [
          "Código aberto: AGPL-3.0-or-later, grátis. Pro: proprietário, teste de 7 dias.",
          "Preços do Pro em 22 de dezembro de 2026: US$ 199 uma vez, US$ 99 por ano ou US$ 9,90 por mês.",
          "Código aberto 0.2.18 (13 de dezembro de 2026); Pro 6.2.0 (21 de dezembro de 2026)."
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
        "label": "Obter o OpenChatCut",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-openchatcut"
      },
      {
        "label": "Código aberto e Pro",
        "anchor": "editions-and-local-ai"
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
            "text": "O OpenChatCut é um editor de vídeo com IA em que um agente de chat edita uma linha do tempo real."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve a edição no chat, o agente altera faixas, legendas e efeitos em uma linha do tempo multipista que você ainda pode editar à mão, e o Codex ou o Claude Code podem controlar o mesmo projeto por MCP."
          }
        ],
        "items": [
          "Há duas edições: uma edição gratuita de código aberto AGPL (0.2.18) e uma edição Pro proprietária e paga (6.2.0).",
          "Modelos de IA locais são um recurso do Pro; a edição de código aberto usa modelos na nuvem com suas próprias chaves.",
          "O Pro custa US$ 199 uma vez, US$ 99 por ano ou US$ 9,90 por mês após 7 dias de teste, além das tarifas dos modelos.",
          "A política de privacidade cobre o site; as solicitações de IA vão ao provedor escolhido e podem incluir mídia.",
          "O projeto diz não ter vínculo com a ChatCut, Inc."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o OpenChatCut",
        "content": [
          "**Baixe o instalador de código aberto no GitHub Releases ou o instalador do Pro na página de download.** O site também leva à página de preços e a uma comparação das duas edições."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[openchatcut.com](https://openchatcut.com)"
          },
          {
            "Item": "Preços",
            "Link": "[Preços](https://openchatcut.com/pricing)"
          },
          {
            "Item": "Download",
            "Link": "[Página de download](https://openchatcut.com/download)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[0xsline/OpenChatCut no GitHub](https://github.com/0xsline/OpenChatCut)"
          },
          {
            "Item": "Comparação das edições",
            "Link": "[Como as edições diferem](https://openchatcut.com/docs/editions)"
          }
        ],
        "note": "A versão de código aberto 0.2.18 traz instaladores DMG para Macs com Apple Silicon e Intel, um instalador Windows x64 e um AppImage Linux x64; segundo o README, os pacotes do macOS ainda não são assinados nem notarizados. O Pro 6.2.0 existe só para macOS e Windows; a página de download diz que os instaladores do macOS são notarizados e o do Windows não tem assinatura de código. O teste do Pro começa no primeiro início online e o Pro é liberado ao entrar com uma conta OpenChatCut."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "OpenChatCut"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "OpenChatCut": "0.2.18 código aberto (13 de dezembro de 2026); Pro 6.2.0 (21 de dezembro de 2026)"
          },
          {
            "Atributo": "Última atualização",
            "OpenChatCut": "21 de dezembro de 2026 (últimos commits do repositório; Pro 6.2.0 no mesmo dia)"
          },
          {
            "Atributo": "Licença",
            "OpenChatCut": "AGPL-3.0-or-later (código aberto); o Pro é proprietário"
          },
          {
            "Atributo": "Plataforma",
            "OpenChatCut": "Código aberto: Windows, macOS, Linux; Pro: macOS 11+ e Windows x64"
          },
          {
            "Atributo": "IA",
            "OpenChatCut": "Modelos na nuvem com suas chaves; o Pro acrescenta 22 modelos locais"
          },
          {
            "Atributo": "Preço",
            "OpenChatCut": "Código aberto grátis; Pro US$ 199 vitalício, US$ 99/ano ou US$ 9,90/mês"
          },
          {
            "Atributo": "Desenvolvedor",
            "OpenChatCut": "Conta individual do GitHub 0xsline; o site não cita empresa nem país"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openchatcut",
        "title": "O que o OpenChatCut faz",
        "content": [
          "**O OpenChatCut quer que um agente de IA edite um projeto de vídeo real em vez de gerar uma renderização única.** Segundo o README, cada ação do agente vira faixas, clipes, legendas, transições e efeitos que você ainda pode alterar à mão, desfazer ou passar a outro agente.",
          "O editor tem linha do tempo multipista com quadros-chave, cortes guiados pela transcrição, legendas, gráficos em movimento e exportação para MP4, áudio, legendas e FCPXML. O Codex ou o Claude Code podem controlar um projeto por um endpoint MCP local.",
          "O README diz que o projeto é independente e não tem vínculo com o produto comercial ChatCut. Ele se descreve como em desenvolvimento ativo, com formato de projeto em mudança."
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "Código aberto e Pro: o que roda onde",
        "content": [
          "**As duas edições são softwares separados, e os modelos de IA locais existem só no Pro.** A tabela segue a comparação de edições do próprio projeto."
        ],
        "columns": [
          "Item",
          "Código aberto",
          "Pro"
        ],
        "rows": [
          {
            "Item": "Licença e preço",
            "Código aberto": "AGPL-3.0-or-later, grátis",
            "Pro": "Proprietário; 7 dias de teste, depois pago"
          },
          {
            "Item": "Plataformas",
            "Código aberto": "macOS, Windows, Linux ou a partir do código",
            "Pro": "macOS 11+ e Windows x64"
          },
          {
            "Item": "Modelos de IA locais",
            "Código aberto": "Nenhum",
            "Pro": "22 modelos offline após o download"
          },
          {
            "Item": "Transcrição",
            "Código aberto": "Transcrição na nuvem",
            "Pro": "Local com FunASR, SenseVoice ou Whisper"
          },
          {
            "Item": "Modelos do agente",
            "Código aberto": "Suas próprias chaves de API",
            "Pro": "Suas chaves (cerca de 20 provedores)"
          },
          {
            "Item": "MCP",
            "Código aberto": "Mão única: agentes externos controlam o projeto",
            "Pro": "Mão dupla"
          },
          {
            "Item": "Gravação",
            "Código aberto": "Narração pelo microfone",
            "Pro": "Microfone, tela e câmera"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**A política de privacidade cobre o site e as contas; para onde vão as solicitações de IA depende do provedor escolhido.** A PromptQuorum não executou o aplicativo nem inspecionou seu tráfego."
        ],
        "items": [
          "Projetos e mídia ficam salvos localmente por padrão (em ~/.openchatcut na edição de código aberto), segundo o README e a página Sobre.",
          "A política diz que as solicitações de IA do editor de desktop são tratadas pelo provedor de modelos escolhido e podem incluir prompts, contexto do projeto ou mídia.",
          "A política também diz que a página de produto do Pro não é uma promessa de fluxos de dados idênticos aos da edição de código aberto.",
          "O Pro exige uma conta OpenChatCut e, segundo os termos, uma licença vale para dois dispositivos ao mesmo tempo.",
          "Os pacotes de macOS da edição de código aberto não são assinados nem notarizados e o instalador do Pro para Windows não tem assinatura de código, então o sistema pode exibir avisos.",
          "A política, os termos e a página Sobre não citam empresa, endereço nem país."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenChatCut e as alternativas",
        "content": [
          "Estas ferramentas de vídeo também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "OpenChatCut",
            "Escolha quando": "Você quer um agente sobre uma linha do tempo real e aceita modelos na nuvem ou uma edição paga",
            "Preço": "Grátis (AGPL); Pro a partir de US$ 9,90/mês"
          },
          {
            "Ferramenta": "[FableCut](/pt/power-local-llm/fablecut-review)",
            "Escolha quando": "Você quer um editor gratuito no navegador que agentes controlam por MCP",
            "Preço": "Grátis, MIT"
          },
          {
            "Ferramenta": "[FunClip](/pt/power-local-llm/funclip-review)",
            "Escolha quando": "Você quer hospedar por conta própria um corte guiado pela fala",
            "Preço": "Grátis, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OpenChatCut é gratuito?",
            "a": "A edição de código aberto é gratuita sob AGPL-3.0-or-later. O Pro é pago: após 7 dias de teste custa US$ 199 uma vez, US$ 99 por ano ou US$ 9,90 por mês, segundo a página de preços em 22 de dezembro de 2026, e os provedores de modelos cobram à parte. Os preços no Brasil podem variar."
          },
          {
            "q": "O OpenChatCut funciona offline?",
            "a": "O projeto diz que a edição básica da linha do tempo e os projetos locais não dependem de serviços em nuvem e que o Pro pode executar 22 modelos baixados offline. A edição de código aberto precisa de um provedor de modelos para o agente e a transcrição. A PromptQuorum não testou o uso offline."
          },
          {
            "q": "O OpenChatCut é o mesmo que o ChatCut?",
            "a": "Não. O README e o rodapé do site dizem que o OpenChatCut é independente e não tem vínculo com a ChatCut, Inc."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O OpenChatCut serve a quem quer um agente de IA em uma linha do tempo multipista editável e aceita modelos na nuvem na edição gratuita ou paga o Pro para ter modelos locais.",
          "As ressalvas: a IA local é só do Pro, o Pro é proprietário e exige conta, a política não cita empresa nem país, e o projeto se descreve como ainda em evolução. Não foi testado na prática."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README no GitHub](https://github.com/0xsline/OpenChatCut) — recursos, instalação e licença.",
          "[Releases](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — versão 0.2.18 e instaladores.",
          "[Site do OpenChatCut](https://openchatcut.com) — visão geral e página de download.",
          "[Preços](https://openchatcut.com/pricing) — planos do Pro e o teste.",
          "[Comparação das edições](https://openchatcut.com/docs/editions) — código aberto e Pro.",
          "[Política de privacidade](https://openchatcut.com/privacy-policy) — dados do site e solicitações de IA."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do FableCut](/pt/power-local-llm/fablecut-review) — um editor de vídeo gratuito no navegador que agentes de IA controlam por MCP.",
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
    "heroImage": "/images/openchatcut-review-hero-ar.webp",
    "title": "مراجعة OpenChatCut: محرر فيديو بالذكاء الاصطناعي مع وكيل دردشة",
    "seoTitle": "مراجعة OpenChatCut: محرر فيديو بالذكاء الاصطناعي",
    "intro": "OpenChatCut محرر فيديو بالذكاء الاصطناعي مع وكيل دردشة وخط زمني متعدد المسارات، بنسخة مفتوحة المصدر مجانية ونسخة Pro مدفوعة. تغطي المراجعة الفروق والذكاء المحلي والأسعار والخصوصية.",
    "metaDescription": "OpenChatCut محرر فيديو برخصة AGPL يحرر فيه وكيل خطًا زمنيًا حقيقيًا، ونسخة Pro تضيف نماذج محلية. الفروق بين النسختين والأسعار والخصوصية وما يعمل محليًا.",
    "twitterDescription": "مراجعة OpenChatCut: محرر فيديو بوكيل ذكاء اصطناعي على خط زمني حقيقي. نسخة AGPL مجانية ونسخة Pro بنماذج محلية. راجعنا المصادر دون تجربة.",
    "audience": "صنّاع الفيديو والمطورون الذين يريدون أن يحرر وكيل ذكاء اصطناعي خطًا زمنيًا حقيقيًا، ويقبلون النماذج السحابية في النسخة المجانية أو يدفعون ثمن Pro للحصول على نماذج محلية.",
    "readTime": "قراءة 6 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openchatcut review",
    "targetKeywords": [
      "مراجعة openchatcut",
      "بديل مفتوح المصدر لـ chatcut",
      "محرر فيديو بالذكاء الاصطناعي",
      "محرر فيديو بوكيل MCP",
      "تحرير فيديو بذكاء اصطناعي محلي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenChatCut محرر فيديو بالذكاء الاصطناعي يحرر فيه وكيل دردشة خطًا زمنيًا حقيقيًا متعدد المسارات، وتتوافر منه نسخة مفتوحة المصدر مجانية برخصة AGPL ونسخة Pro مدفوعة منفصلة.** بحسب المشروع، نماذج الذكاء الاصطناعي المحلية ميزة في Pro، بينما تستخدم النسخة المفتوحة نماذج سحابية بمفاتيح API الخاصة بك. تعتمد هذه المراجعة على المستودع والموقع والوثائق، لا على تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل OpenChatCut محليًا؟",
        "answer": "جزئيًا، ويتوقف الأمر على النسخة. تُحفظ المشاريع والوسائط محليًا افتراضيًا في النسختين. ترسل النسخة المفتوحة طلبات الذكاء الاصطناعي إلى مزوّد النماذج الذي تضبطه، بينما تضيف Pro 22 نموذجًا قابلًا للتنزيل يعمل دون اتصال، بحسب وثائق المشروع.",
        "bullets": [
          "النسخة المفتوحة: AGPL-3.0-or-later، مجانية. نسخة Pro: مغلقة المصدر، تجربة 7 أيام.",
          "أسعار Pro في 22 ديسمبر 2026: 199 دولارًا مرة واحدة، أو 99 دولارًا سنويًا، أو 9.9 دولارات شهريًا.",
          "النسخة المفتوحة 0.2.18 (13 ديسمبر 2026)؛ نسخة Pro 6.2.0 (21 ديسمبر 2026)."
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
        "label": "الحصول على OpenChatCut",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is-openchatcut"
      },
      {
        "label": "النسخة المفتوحة وPro",
        "anchor": "editions-and-local-ai"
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
            "text": "OpenChatCut محرر فيديو بالذكاء الاصطناعي يحرر فيه وكيل دردشة خطًا زمنيًا حقيقيًا."
          },
          {
            "type": "plain-terms",
            "text": "تصف التعديل المطلوب في الدردشة، فيغيّر الوكيل المسارات والترجمات والمؤثرات على خط زمني متعدد المسارات يمكنك مواصلة تحريره يدويًا، ويستطيع Codex أو Claude Code تشغيل المشروع نفسه عبر MCP."
          }
        ],
        "items": [
          "توجد نسختان: نسخة مفتوحة المصدر مجانية برخصة AGPL (الإصدار 0.2.18) ونسخة Pro مغلقة ومدفوعة (الإصدار 6.2.0).",
          "نماذج الذكاء الاصطناعي المحلية ميزة في Pro؛ أما النسخة المفتوحة فتستخدم نماذج سحابية بمفاتيحك الخاصة.",
          "تكلّف Pro بعد تجربة 7 أيام 199 دولارًا مرة واحدة أو 99 دولارًا سنويًا أو 9.9 دولارات شهريًا، إضافة إلى رسوم النماذج.",
          "تغطي سياسة الخصوصية الموقع؛ وتذهب طلبات الذكاء الاصطناعي إلى المزوّد الذي تختاره وقد تتضمن وسائط.",
          "يذكر المشروع أنه غير مرتبط بشركة ChatCut, Inc."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على OpenChatCut",
        "content": [
          "**نزّل مثبّت النسخة المفتوحة من GitHub Releases أو مثبّت Pro من صفحة التنزيل.** ويحيل الموقع أيضًا إلى صفحة الأسعار ومقارنة بين النسختين."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[openchatcut.com](https://openchatcut.com)"
          },
          {
            "البند": "الأسعار",
            "الرابط": "[الأسعار](https://openchatcut.com/pricing)"
          },
          {
            "البند": "التنزيل",
            "الرابط": "[صفحة التنزيل](https://openchatcut.com/download)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[0xsline/OpenChatCut على GitHub](https://github.com/0xsline/OpenChatCut)"
          },
          {
            "البند": "مقارنة النسختين",
            "الرابط": "[كيف تختلف النسختان](https://openchatcut.com/docs/editions)"
          }
        ],
        "note": "يضم الإصدار المفتوح 0.2.18 مثبّتات DMG لأجهزة ماك بمعالج Apple Silicon وإنتل، ومثبّت ويندوز x64، وملف AppImage للينكس x64؛ وبحسب README فإن حزم macOS لم تُوقَّع أو تُوثَّق بعد. تتوافر Pro 6.2.0 لـ macOS وويندوز فقط؛ وتذكر صفحة التنزيل أن مثبّتات macOS موثّقة وأن مثبّت ويندوز غير موقّع. تبدأ تجربة Pro عند أول تشغيل متصل بالإنترنت، ويُفتح Pro بتسجيل الدخول بحساب OpenChatCut."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "OpenChatCut"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "OpenChatCut": "0.2.18 للنسخة المفتوحة (13 ديسمبر 2026)؛ Pro 6.2.0 (21 ديسمبر 2026)"
          },
          {
            "البند": "آخر تحديث",
            "OpenChatCut": "21 ديسمبر 2026 (آخر عمليات الإيداع في المستودع؛ وPro 6.2.0 في اليوم نفسه)"
          },
          {
            "البند": "الرخصة",
            "OpenChatCut": "AGPL-3.0-or-later (النسخة المفتوحة)؛ وPro مغلقة المصدر"
          },
          {
            "البند": "المنصة",
            "OpenChatCut": "النسخة المفتوحة: ويندوز وmacOS ولينكس؛ Pro: macOS 11+ وويندوز x64"
          },
          {
            "البند": "الذكاء الاصطناعي",
            "OpenChatCut": "نماذج سحابية بمفاتيحك؛ وتضيف Pro 22 نموذجًا محليًا"
          },
          {
            "البند": "السعر",
            "OpenChatCut": "النسخة المفتوحة مجانية؛ Pro بـ 199 دولارًا مدى الحياة أو 99 دولارًا سنويًا أو 9.9 دولارات شهريًا"
          },
          {
            "البند": "الجهة المطوّرة",
            "OpenChatCut": "حساب GitHub فردي 0xsline؛ ولا يذكر الموقع شركة ولا دولة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openchatcut",
        "title": "ما يفعله OpenChatCut",
        "content": [
          "**يهدف OpenChatCut إلى أن يحرر وكيل ذكاء اصطناعي مشروع فيديو حقيقيًا بدل إنتاج عرض نهائي لمرة واحدة.** بحسب README، يتحول كل إجراء للوكيل إلى مسارات ومقاطع وترجمات وانتقالات ومؤثرات يمكنك تعديلها يدويًا أو التراجع عنها أو تسليمها إلى وكيل آخر.",
          "يضم المحرر خطًا زمنيًا متعدد المسارات مع إطارات مفتاحية، وقصًّا قائمًا على النص المفرَّغ، وترجمات، ورسومًا متحركة، وتصديرًا إلى MP4 والصوت والترجمات وFCPXML. ويستطيع Codex أو Claude Code تشغيل مشروع عبر نقطة MCP محلية.",
          "يذكر README أن المشروع مستقل وغير مرتبط بمنتج ChatCut التجاري. ويصف نفسه بأنه قيد التطوير النشط وأن صيغة المشروع تتغير."
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "النسخة المفتوحة وPro: ما الذي يعمل وأين",
        "content": [
          "**النسختان برنامجان منفصلان، ونماذج الذكاء الاصطناعي المحلية موجودة في Pro فقط.** يتبع الجدول مقارنة النسختين الواردة في المشروع نفسه."
        ],
        "columns": [
          "البند",
          "النسخة المفتوحة",
          "Pro"
        ],
        "rows": [
          {
            "البند": "الرخصة والسعر",
            "النسخة المفتوحة": "AGPL-3.0-or-later، مجانية",
            "Pro": "مغلقة المصدر؛ تجربة 7 أيام ثم مدفوعة"
          },
          {
            "البند": "المنصات",
            "النسخة المفتوحة": "macOS وويندوز ولينكس، أو من الشيفرة المصدرية",
            "Pro": "macOS 11+ وويندوز x64"
          },
          {
            "البند": "نماذج الذكاء الاصطناعي المحلية",
            "النسخة المفتوحة": "لا توجد",
            "Pro": "22 نموذجًا دون اتصال بعد التنزيل"
          },
          {
            "البند": "النسخ الصوتي",
            "النسخة المفتوحة": "نسخ سحابي",
            "Pro": "محلي عبر FunASR أو SenseVoice أو Whisper"
          },
          {
            "البند": "نماذج الوكيل",
            "النسخة المفتوحة": "مفاتيح API الخاصة بك",
            "Pro": "مفاتيحك (نحو 20 مزوّدًا)"
          },
          {
            "البند": "MCP",
            "النسخة المفتوحة": "باتجاه واحد: وكلاء خارجيون يشغّلون المشروع",
            "Pro": "باتجاهين"
          },
          {
            "البند": "التسجيل",
            "النسخة المفتوحة": "تعليق صوتي بالميكروفون",
            "Pro": "الميكروفون والشاشة والكاميرا"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**تغطي سياسة الخصوصية الموقع والحسابات؛ ووجهة طلبات الذكاء الاصطناعي تتوقف على المزوّد الذي تختاره.** لم تشغّل PromptQuorum التطبيق ولم تفحص حركة بياناته."
        ],
        "items": [
          "تُحفظ المشاريع والوسائط محليًا افتراضيًا (في ~/.openchatcut للنسخة المفتوحة)، بحسب README وصفحة «حول».",
          "تقول السياسة إن طلبات الذكاء الاصطناعي من محرر سطح المكتب يعالجها مزوّد النماذج الذي تختاره، وقد تتضمن الأوامر أو سياق المشروع أو الوسائط.",
          "وتقول السياسة أيضًا إن صفحة منتج Pro ليست وعدًا بتدفقات بيانات مماثلة للنسخة المفتوحة.",
          "يتطلب Pro حساب OpenChatCut، وتذكر الشروط أن الرخصة الواحدة تعمل على جهازين في وقت واحد.",
          "حزم macOS في النسخة المفتوحة غير موقّعة وغير موثّقة، ومثبّت Pro لويندوز غير موقّع، لذا قد يعرض النظام تحذيرات.",
          "لا تذكر السياسة ولا الشروط ولا صفحة «حول» شركة ولا عنوانًا ولا دولة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenChatCut مقابل البدائل",
        "content": [
          "أدوات الفيديو التالية موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "OpenChatCut",
            "اختره عندما": "تريد وكيلًا على خط زمني حقيقي وتقبل النماذج السحابية أو نسخة مدفوعة",
            "السعر": "مجاني (AGPL)؛ Pro من 9.9 دولارات شهريًا"
          },
          {
            "الأداة": "[FableCut](/ar/power-local-llm/fablecut-review)",
            "اختره عندما": "تريد محررًا مجانيًا في المتصفح يشغّله وكلاء عبر MCP",
            "السعر": "مجاني، MIT"
          },
          {
            "الأداة": "[FunClip](/ar/power-local-llm/funclip-review)",
            "اختره عندما": "تريد استضافة قصٍّ قائم على الكلام بنفسك",
            "السعر": "مجاني، MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OpenChatCut مجاني؟",
            "a": "النسخة المفتوحة مجانية برخصة AGPL-3.0-or-later. أما Pro فمدفوعة: بعد تجربة 7 أيام تكلّف 199 دولارًا مرة واحدة أو 99 دولارًا سنويًا أو 9.9 دولارات شهريًا بحسب صفحة الأسعار في 22 ديسمبر 2026، ويحاسب مزوّدو النماذج بشكل منفصل."
          },
          {
            "q": "هل يعمل OpenChatCut دون اتصال؟",
            "a": "يذكر المشروع أن التحرير الأساسي على الخط الزمني والمشاريع المحلية لا يعتمدان على خدمات سحابية، وأن Pro تستطيع تشغيل 22 نموذجًا منزَّلًا دون اتصال. تحتاج النسخة المفتوحة إلى مزوّد نماذج للوكيل وللنسخ الصوتي. ولم تختبر PromptQuorum الاستخدام دون اتصال."
          },
          {
            "q": "هل OpenChatCut هو نفسه ChatCut؟",
            "a": "لا. يذكر README وتذييل الموقع أن OpenChatCut مستقل وغير مرتبط بشركة ChatCut, Inc."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب OpenChatCut من يريد وكيل ذكاء اصطناعي على خط زمني متعدد المسارات قابل للتعديل، ويقبل النماذج السحابية في النسخة المجانية أو يدفع ثمن Pro للحصول على نماذج محلية.",
          "التحفظات: الذكاء المحلي في Pro فقط، وPro مغلقة المصدر وتتطلب حسابًا، ولا تذكر السياسة شركة ولا دولة، ويصف المشروع نفسه بأنه لا يزال يتطور. لم يُختبر عمليًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README على GitHub](https://github.com/0xsline/OpenChatCut) — الميزات وطرق التثبيت والرخصة.",
          "[الإصدارات](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — الإصدار 0.2.18 والمثبّتات.",
          "[موقع OpenChatCut](https://openchatcut.com) — نظرة عامة وصفحة التنزيل.",
          "[الأسعار](https://openchatcut.com/pricing) — خطط Pro والتجربة.",
          "[مقارنة النسختين](https://openchatcut.com/docs/editions) — المفتوحة مقابل Pro.",
          "[سياسة الخصوصية](https://openchatcut.com/privacy-policy) — بيانات الموقع وطلبات الذكاء الاصطناعي."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة FableCut](/ar/power-local-llm/fablecut-review) — محرر فيديو مجاني في المتصفح يشغّله وكلاء الذكاء الاصطناعي عبر MCP.",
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
    "heroImage": "/images/openchatcut-review-hero-ko.webp",
    "title": "OpenChatCut 리뷰: 채팅 에이전트가 있는 AI 영상 편집기",
    "seoTitle": "OpenChatCut 리뷰: 오픈소스 AI 영상 편집기",
    "intro": "OpenChatCut은 채팅 에이전트와 멀티트랙 타임라인을 갖춘 AI 영상 편집기로, 무료 오픈소스 에디션과 유료 Pro 에디션이 있습니다. 두 에디션의 차이, 로컬 AI, 가격, 개인정보를 다룹니다.",
    "metaDescription": "OpenChatCut은 에이전트가 실제 타임라인을 편집하는 AGPL AI 영상 편집기이며 Pro는 로컬 모델을 더합니다. 에디션 차이, 가격, 개인정보를 정리했습니다.",
    "twitterDescription": "OpenChatCut 리뷰: 에이전트가 실제 타임라인을 편집하는 AI 영상 편집기. 무료 AGPL 에디션과 로컬 모델이 있는 유료 Pro. 자료만 확인했으며 테스트하지 않았습니다.",
    "audience": "실제 타임라인을 AI 에이전트가 편집하길 원하고, 무료 에디션에서는 클라우드 모델을 받아들이거나 로컬 모델을 위해 Pro 에디션을 구매할 수 있는 영상 제작자와 개발자.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openchatcut review",
    "targetKeywords": [
      "openchatcut 리뷰",
      "chatcut 오픈소스 대안",
      "AI 영상 편집기",
      "에이전트 영상 편집 MCP",
      "로컬 AI 영상 편집"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenChatCut은 채팅 에이전트가 실제 멀티트랙 타임라인을 편집하는 AI 영상 편집기로, 무료 AGPL 오픈소스 에디션과 별도의 유료 Pro 에디션이 있습니다.** 프로젝트에 따르면 로컬 AI 모델은 Pro 기능이고, 오픈소스 에디션은 사용자의 API 키로 클라우드 모델을 씁니다. 이 리뷰는 저장소, 웹사이트, 문서에 근거하며 직접 테스트하지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenChatCut은 로컬에서 실행되나요?",
        "answer": "일부만 그렇고 에디션에 따라 다릅니다. 두 에디션 모두 프로젝트와 미디어를 기본적으로 로컬에 저장합니다. 오픈소스 에디션은 설정한 모델 제공업체로 AI 요청을 보내고, Pro는 프로젝트 문서에 따르면 내려받아 오프라인으로 쓰는 모델 22개를 추가합니다.",
        "bullets": [
          "오픈소스: AGPL-3.0-or-later, 무료. Pro: 독점 소프트웨어, 7일 체험.",
          "2026년 12월 22일 기준 Pro 가격: 일시불 199달러, 연 99달러, 월 9.9달러.",
          "오픈소스 0.2.18(2026년 12월 13일), Pro 6.2.0(2026년 12월 21일)."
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
        "label": "OpenChatCut 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "기능",
        "anchor": "what-is-openchatcut"
      },
      {
        "label": "오픈소스와 Pro",
        "anchor": "editions-and-local-ai"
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
            "text": "OpenChatCut은 채팅 에이전트가 실제 타임라인을 편집하는 AI 영상 편집기입니다."
          },
          {
            "type": "plain-terms",
            "text": "채팅으로 편집 내용을 설명하면 에이전트가 멀티트랙 타임라인의 트랙, 자막, 효과를 바꾸고, 사용자는 계속 수동으로 편집할 수 있으며, Codex나 Claude Code도 MCP로 같은 프로젝트를 다룰 수 있습니다."
          }
        ],
        "items": [
          "에디션은 두 가지로, 무료 AGPL 오픈소스 에디션(0.2.18)과 독점 소프트웨어인 유료 Pro 에디션(6.2.0)입니다.",
          "로컬 AI 모델은 Pro 기능이며, 오픈소스 에디션은 사용자의 키로 클라우드 모델을 씁니다.",
          "Pro는 7일 체험 뒤 일시불 199달러, 연 99달러, 월 9.9달러이며 모델 사용료는 별도입니다.",
          "개인정보 처리방침은 웹사이트를 다루며, AI 요청은 선택한 제공업체로 가고 미디어가 포함될 수 있습니다.",
          "프로젝트는 ChatCut, Inc.와 무관하다고 밝힙니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenChatCut 받기",
        "content": [
          "**오픈소스 설치 파일은 GitHub Releases에서, Pro 설치 파일은 다운로드 페이지에서 받으십시오.** 사이트에는 가격 페이지와 두 에디션의 비교 페이지 링크도 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[openchatcut.com](https://openchatcut.com)"
          },
          {
            "항목": "가격",
            "링크": "[가격](https://openchatcut.com/pricing)"
          },
          {
            "항목": "다운로드",
            "링크": "[다운로드 페이지](https://openchatcut.com/download)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 0xsline/OpenChatCut](https://github.com/0xsline/OpenChatCut)"
          },
          {
            "항목": "에디션 비교",
            "링크": "[두 에디션의 차이](https://openchatcut.com/docs/editions)"
          }
        ],
        "note": "오픈소스 0.2.18에는 Apple Silicon과 Intel Mac용 DMG 설치 파일, x64 Windows 설치 파일, x64 Linux AppImage가 있으며, README에 따르면 macOS 패키지는 아직 서명이나 공증이 되어 있지 않습니다. Pro 6.2.0은 macOS와 Windows용으로만 제공되며, 다운로드 페이지에 따르면 macOS 설치 파일은 공증되었고 Windows 설치 파일은 코드 서명이 없습니다. Pro 체험은 처음 온라인으로 실행할 때 시작되고, OpenChatCut 계정으로 로그인하면 Pro가 활성화됩니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "OpenChatCut"
        ],
        "rows": [
          {
            "항목": "버전",
            "OpenChatCut": "오픈소스 0.2.18(2026년 12월 13일), Pro 6.2.0(2026년 12월 21일)"
          },
          {
            "항목": "최근 업데이트",
            "OpenChatCut": "2026년 12월 21일(저장소 최신 커밋, Pro 6.2.0도 같은 날)"
          },
          {
            "항목": "라이선스",
            "OpenChatCut": "AGPL-3.0-or-later(오픈소스), Pro는 독점 소프트웨어"
          },
          {
            "항목": "플랫폼",
            "OpenChatCut": "오픈소스: Windows, macOS, Linux. Pro: macOS 11 이상과 Windows x64"
          },
          {
            "항목": "AI",
            "OpenChatCut": "사용자의 키로 클라우드 모델, Pro는 로컬 모델 22개 추가"
          },
          {
            "항목": "가격",
            "OpenChatCut": "오픈소스 무료, Pro 일시불 199달러, 연 99달러, 월 9.9달러"
          },
          {
            "항목": "개발 주체",
            "OpenChatCut": "개인 GitHub 계정 0xsline. 사이트에는 회사나 국가가 나와 있지 않습니다"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openchatcut",
        "title": "OpenChatCut이 하는 일",
        "content": [
          "**OpenChatCut은 AI 에이전트가 일회성 렌더링을 만드는 대신 실제 영상 프로젝트를 편집하도록 하는 것을 목표로 합니다.** README에 따르면 에이전트의 모든 작업은 트랙, 클립, 자막, 전환, 효과로 남아 사용자가 직접 바꾸거나 되돌리거나 다른 에이전트에 넘길 수 있습니다.",
          "편집기에는 키프레임이 있는 멀티트랙 타임라인, 대본 기반 컷, 자막, 모션 그래픽이 있으며 MP4, 오디오, 자막, FCPXML로 내보낼 수 있습니다. Codex나 Claude Code는 로컬 MCP 엔드포인트로 프로젝트를 다룰 수 있습니다.",
          "README는 이 프로젝트가 독립적이며 상용 제품 ChatCut과 무관하다고 밝힙니다. 또한 활발히 개발 중이며 프로젝트 형식이 바뀔 수 있다고 설명합니다."
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "오픈소스와 Pro: 무엇이 어디서 실행되는가",
        "content": [
          "**두 에디션은 별개의 소프트웨어이며 로컬 AI 모델은 Pro에만 있습니다.** 표는 프로젝트 자체의 에디션 비교를 따릅니다."
        ],
        "columns": [
          "항목",
          "오픈소스",
          "Pro"
        ],
        "rows": [
          {
            "항목": "라이선스와 가격",
            "오픈소스": "AGPL-3.0-or-later, 무료",
            "Pro": "독점 소프트웨어, 7일 체험 후 유료"
          },
          {
            "항목": "플랫폼",
            "오픈소스": "macOS, Windows, Linux 또는 소스에서 실행",
            "Pro": "macOS 11 이상과 Windows x64"
          },
          {
            "항목": "로컬 AI 모델",
            "오픈소스": "없음",
            "Pro": "내려받은 뒤 오프라인으로 쓰는 22개"
          },
          {
            "항목": "음성 기록",
            "오픈소스": "클라우드 음성 기록",
            "Pro": "FunASR, SenseVoice, Whisper로 로컬 처리"
          },
          {
            "항목": "에이전트 모델",
            "오픈소스": "사용자의 API 키",
            "Pro": "사용자의 키(약 20개 제공업체)"
          },
          {
            "항목": "MCP",
            "오픈소스": "단방향: 외부 에이전트가 프로젝트를 제어",
            "Pro": "양방향"
          },
          {
            "항목": "녹음·녹화",
            "오픈소스": "마이크 보이스오버",
            "Pro": "마이크, 화면, 카메라"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보 처리방침은 웹사이트와 계정을 다루며, AI 요청이 어디로 가는지는 선택한 제공업체에 달려 있습니다.** PromptQuorum은 앱을 실행하거나 트래픽을 점검하지 않았습니다."
        ],
        "items": [
          "README와 소개 페이지에 따르면 프로젝트와 미디어는 기본적으로 로컬에 저장됩니다(오픈소스 에디션은 ~/.openchatcut).",
          "방침은 데스크톱 편집기의 AI 요청을 사용자가 선택한 모델 제공업체가 처리하며 프롬프트, 프로젝트 맥락, 미디어가 포함될 수 있다고 설명합니다.",
          "방침은 또한 Pro 제품 페이지가 오픈소스 에디션과 동일한 데이터 흐름을 약속하는 것은 아니라고 밝힙니다.",
          "Pro에는 OpenChatCut 계정이 필요하며, 약관에 따르면 라이선스 하나는 두 대의 기기에서 동시에 쓸 수 있습니다.",
          "오픈소스 에디션의 macOS 패키지는 서명도 공증도 되어 있지 않고 Pro의 Windows 설치 파일은 코드 서명이 없어서 운영체제가 경고를 표시할 수 있습니다.",
          "방침, 약관, 소개 페이지 모두 회사, 주소, 국가를 밝히지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenChatCut과 대안 비교",
        "content": [
          "다음 영상 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "OpenChatCut",
            "이럴 때 선택": "실제 타임라인 위의 에이전트를 원하고 클라우드 모델이나 유료 에디션을 받아들일 수 있을 때",
            "가격": "무료(AGPL), Pro는 월 9.9달러부터"
          },
          {
            "도구": "[FableCut](/ko/power-local-llm/fablecut-review)",
            "이럴 때 선택": "에이전트가 MCP로 제어하는 무료 브라우저 편집기를 원할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[FunClip](/ko/power-local-llm/funclip-review)",
            "이럴 때 선택": "음성 기반 클리핑을 직접 호스팅하고 싶을 때",
            "가격": "무료, MIT"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenChatCut은 무료인가요?",
            "a": "오픈소스 에디션은 AGPL-3.0-or-later로 무료입니다. Pro는 유료로, 가격 페이지에 따르면 2026년 12월 22일 기준 7일 체험 뒤 일시불 199달러, 연 99달러, 월 9.9달러이며 모델 제공업체는 별도로 청구합니다. 한국에서의 가격은 다를 수 있습니다."
          },
          {
            "q": "OpenChatCut은 오프라인에서 쓸 수 있나요?",
            "a": "프로젝트는 기본 타임라인 편집과 로컬 프로젝트가 클라우드 서비스에 의존하지 않으며 Pro는 내려받은 모델 22개를 오프라인으로 실행할 수 있다고 밝힙니다. 오픈소스 에디션은 에이전트와 음성 기록에 모델 제공업체가 필요합니다. PromptQuorum은 오프라인 사용을 시험하지 않았습니다."
          },
          {
            "q": "OpenChatCut은 ChatCut과 같은 제품인가요?",
            "a": "아니요. README와 사이트 하단은 OpenChatCut이 독립적이며 ChatCut, Inc.와 무관하다고 밝힙니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "OpenChatCut은 편집 가능한 멀티트랙 타임라인에서 AI 에이전트를 쓰고 싶고, 무료 에디션에서는 클라우드 모델을 받아들이거나 로컬 모델을 위해 Pro를 구매할 수 있는 분에게 맞습니다.",
          "유의할 점: 로컬 AI는 Pro 전용이고, Pro는 독점 소프트웨어이며 계정이 필요하고, 방침은 회사나 국가를 밝히지 않으며, 프로젝트 스스로 아직 발전 중이라고 설명합니다. 직접 테스트하지는 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/0xsline/OpenChatCut) — 기능, 설치 방법, 라이선스.",
          "[릴리스](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — 0.2.18 버전과 설치 파일.",
          "[OpenChatCut 웹사이트](https://openchatcut.com) — 개요와 다운로드 페이지.",
          "[가격](https://openchatcut.com/pricing) — Pro 요금제와 체험.",
          "[에디션 비교](https://openchatcut.com/docs/editions) — 오픈소스와 Pro.",
          "[개인정보 처리방침](https://openchatcut.com/privacy-policy) — 웹사이트 데이터와 AI 요청."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[FableCut 리뷰](/ko/power-local-llm/fablecut-review) — AI 에이전트가 MCP로 제어하는 무료 브라우저 영상 편집기.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
