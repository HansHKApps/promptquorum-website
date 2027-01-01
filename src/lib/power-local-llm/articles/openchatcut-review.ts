// OpenChatCut Review: AI video editor with a chat agent; open-source AGPL edition plus a separate proprietary Pro edition
// Slug: openchatcut-review
// Facts read 2026-12-22 from github.com/0xsline/OpenChatCut (API, README, releases, commits) and openchatcut.com (pricing, download, about, docs/editions, docs/open-source, docs/pro-local-models, privacy policy, terms, refund policy). Not hands-on tested.
// Not stale: last commits 2026-12-21, Pro 6.2.0 published 2026-12-21.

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
    "title": "OpenChatCut Review: Free AI Video Editor, Local Whisper",
    "seoTitle": "OpenChatCut Review: Free AI Video Editor, Local Whisper",
    "intro": "OpenChatCut is an AI video editor with a chat agent and a multitrack timeline, offered as a free open-source edition and a paid Pro edition. This review covers the differences, local AI, prices and privacy.",
    "metaDescription": "OpenChatCut Review: the free AGPL editor transcribes with local Whisper by default, and an AI agent edits a real timeline. Setup, Pro price and privacy.",
    "twitterDescription": "OpenChatCut review: free AGPL video editor with local Whisper transcription by default and an agent that edits a real timeline. Pro adds offline models.",
    "audience": "Video creators and developers who want an AI agent to edit a real timeline, with local Whisper transcription available in the free open-source edition.",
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
    "leadAnswerBlock": "**OpenChatCut’s free open-source edition transcribes your footage with local Whisper by default, and an AI agent edits a real multitrack timeline you can still change by hand.** According to the README, edits from Claude Code or Codex arrive as a draft that you approve in the editor in the default manual mode. A separate paid Pro edition adds 22 offline models.",
    "quickAnswerTop": {
      "en": {
        "question": "Does OpenChatCut run locally?",
        "answer": "Yes for projects and transcription: media is stored locally by default, and new installs of the open-source 0.2.18 release transcribe with local Whisper. The agent’s language model is the provider you configure, while Pro adds 22 downloadable offline models, according to the project.",
        "bullets": [
          "Open source: AGPL-3.0-or-later, free. Pro: proprietary, 7-day trial.",
          "Pro prices on 22 December 2026: $199 once, $99 a year or $9.9 a month.",
          "Open-source 0.2.18 (13 December 2026); Pro 6.5.1 (30 December 2026)."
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
        "label": "How to Set Up OpenChatCut",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Open Source vs Pro",
        "anchor": "editions-and-local-ai"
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
            "text": "OpenChatCut is an AI video editor in which a chat agent edits a real timeline."
          },
          {
            "type": "plain-terms",
            "text": "You describe the edit in chat, the agent changes tracks, captions and effects on a multitrack timeline that you can still edit by hand, and Codex or Claude Code can drive the same project over MCP."
          }
        ],
        "items": [
          "There are two editions: a free AGPL open-source edition (0.2.18) and a proprietary paid Pro edition (6.5.1).",
          "Free open-source edition: new installs transcribe with local Whisper by default (0.2.18 release notes). Pro adds 22 offline models.",
          "Pro costs $199 once, $99 a year or $9.9 a month after a 7-day trial, plus separate model fees.",
          "The privacy policy covers the website; AI requests go to the provider you select and may include media.",
          "The project says it is not affiliated with ChatCut, Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not hands-on tested OpenChatCut. This review rests on the repository, release notes, website and docs."
          }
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
        "note": "Open-source release 0.2.18 lists DMG installers for Apple Silicon and Intel Macs, an x64 Windows installer and an x64 Linux AppImage; the README says the macOS packages are not yet signed or notarized. Pro 6.5.1 is offered for macOS and Windows only; the download page says the macOS installers are notarized and the Windows installer is not code-signed. The Pro trial starts on the first online launch, and Pro is unlocked by signing in with an OpenChatCut account."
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
            "OpenChatCut": "0.2.18 open source (13 December 2026); Pro 6.5.1 (30 December 2026)"
          },
          {
            "Attribute": "Last updated",
            "OpenChatCut": "30 December 2026 (latest repository commits; Pro 6.5.1 the same day)"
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
            "OpenChatCut": "Local Whisper transcription; agent via your provider; Pro: 22 models"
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
      "setup": {
        "id": "setup",
        "title": "How to Set Up OpenChatCut",
        "content": [
          "**The shortest route for the open-source edition, following the README.**"
        ],
        "numberedItems": [
          "Download the installer for your system from [GitHub Releases](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18).",
          "On macOS, approve the app on first launch, because the open-source packages are not yet signed.",
          "Add the API key of your model provider in Settings, or sign in with a ChatGPT subscription through the official Codex CLI.",
          "Import footage and let it transcribe; new installs use local Whisper.",
          "Optional: connect Claude Code with claude mcp add --transport http openchatcut http://localhost:5199/api/external-mcp/mcp.",
          "Describe the edit in chat, then review the change in the editor."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**The project publishes no minimum RAM, CPU or GPU; these are the stated conditions.**"
        ],
        "items": [
          "**Installers (0.2.18):** about 570 to 750 MB, depending on the system.",
          "**From source:** Node.js 24.x, or Docker Compose 2.24 or newer.",
          "**Export:** VideoToolbox on macOS and NVENC on compatible Windows systems, with software fallback.",
          "**Docker:** renders on the CPU only."
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "Open Source vs Pro: What Runs Where",
        "content": [
          "**Both editions can transcribe on your computer; the package of 22 offline models belongs to Pro.** The [0.2.18 release notes](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) say new installations default to local Whisper transcription; the project’s edition comparison page still lists cloud transcription for the open-source edition."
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
            "Open source": "Local Whisper transcription",
            "Pro": "22 offline models after download"
          },
          {
            "Item": "Transcription",
            "Open source": "Local Whisper by default (new installs)",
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
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Proofread a cut:** ask the agent to check a title for typos and review font size and music volume, then approve each change.",
          "**Find highlights:** transcribe a podcast, then ask for three highlights about one topic.",
          "**Drive it from Codex or Claude Code:** the external agent works in a draft session and you approve it in the editor before it counts."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Opening the editor over plain HTTP from another device.** The README says to use localhost, 127.0.0.1 or HTTPS.",
          "**Agent cannot read a local folder in a browser session.** Set AGENT_IMPORT_ROOTS and restart.",
          "**Expecting Codex or Claude Code backends inside Docker.** The README says the container does not include them.",
          "**Running an old build with local Whisper errors.** Users reported them on earlier releases ([issue #120](https://github.com/0xsline/OpenChatCut/issues/120)); the maintainer shipped fixes in later releases, so update first."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**The privacy policy covers the website and accounts; where AI requests go depends on the provider you pick.**"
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
            "a": "The project says core timeline editing and local projects do not depend on cloud services. New installs of the open-source 0.2.18 release transcribe with local Whisper, and Pro can run 22 downloaded models offline. The agent still needs the model provider you configure."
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
          "OpenChatCut is a good pick if you want a free editor that transcribes on your own computer and lets an AI agent work on a timeline you can still edit.",
          "Check before you commit: the agent’s language model comes from your provider, Pro is proprietary and needs an account, the policy names no company or country, and the project says it is still evolving."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/0xsline/OpenChatCut) — features, install options and licence.",
          "[Release 0.2.18](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — version, installers and local Whisper default.",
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
    },
    "originalSource": "https://openchatcut.com",
    "nugget": {
      "angle": "free AI video editor with local Whisper",
      "fact": "The 0.2.18 release notes say new installations default to local Whisper transcription; the project is AGPL-3.0 and an agent edits a real multitrack timeline.",
      "sourceUrl": "https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18",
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
    "title": "OpenChatCut Review: gratis KI-Editor mit lokalem Whisper",
    "seoTitle": "OpenChatCut Review: gratis KI-Editor mit lokalem Whisper",
    "intro": "OpenChatCut ist ein KI-Videoeditor mit Chat-Agent und Mehrspur-Timeline, angeboten als kostenlose Open-Source-Edition und als kostenpflichtige Pro-Edition. Diese Rezension behandelt Unterschiede, lokale KI, Preise und Datenschutz.",
    "metaDescription": "OpenChatCut Review: Die freie AGPL-Version transkribiert standardmäßig mit lokalem Whisper, ein KI-Agent schneidet auf echter Timeline. Setup und Preise.",
    "twitterDescription": "OpenChatCut Review: freier AGPL-Videoeditor mit lokaler Whisper-Transkription als Standard und Agent auf echter Timeline. Pro bringt Offline-Modelle.",
    "audience": "Videoschaffende und Entwickler, die einen KI-Agenten auf einer echten Timeline schneiden lassen wollen, mit lokaler Whisper-Transkription in der kostenlosen Open-Source-Edition.",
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
    "leadAnswerBlock": "**Die kostenlose Open-Source-Version von OpenChatCut transkribiert Ihr Material standardmäßig mit lokalem Whisper, und ein KI-Agent schneidet auf einer echten Mehrspur-Timeline, die Sie weiter von Hand ändern können.** Laut README kommen Änderungen von Claude Code oder Codex im voreingestellten manuellen Modus als Entwurf an, den Sie im Editor freigeben. Eine separate Bezahlversion Pro bringt 22 Offline-Modelle mit.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft OpenChatCut lokal?",
        "answer": "Bei Projekten und Transkription ja: Medien werden standardmäßig lokal gespeichert, und Neuinstallationen der Open-Source-Version 0.2.18 transkribieren mit lokalem Whisper. Das Sprachmodell des Agenten kommt vom Anbieter, den Sie einrichten; Pro bringt laut Projekt 22 herunterladbare Offline-Modelle.",
        "bullets": [
          "Open Source: AGPL-3.0-or-later, kostenlos. Pro: proprietär, 7 Tage Testphase.",
          "Pro-Preise am 22. Dezember 2026: 199 $ einmalig, 99 $ pro Jahr oder 9,90 $ pro Monat.",
          "Open Source 0.2.18 (13. Dezember 2026); Pro 6.5.1 (30. Dezember 2026)."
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
        "label": "OpenChatCut einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Open Source und Pro",
        "anchor": "editions-and-local-ai"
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
            "text": "OpenChatCut ist ein KI-Videoeditor, in dem ein Chat-Agent eine echte Timeline bearbeitet."
          },
          {
            "type": "plain-terms",
            "text": "Sie beschreiben den Schnitt im Chat, der Agent ändert Spuren, Untertitel und Effekte auf einer Mehrspur-Timeline, die Sie weiter von Hand bearbeiten können, und Codex oder Claude Code können dasselbe Projekt über MCP steuern."
          }
        ],
        "items": [
          "Es gibt zwei Editionen: die kostenlose Open-Source-Version unter AGPL (0.2.18) und die proprietäre Bezahlversion Pro (6.5.1).",
          "Kostenlose Open-Source-Version: Neuinstallationen transkribieren standardmäßig mit lokalem Whisper (Release-Notes 0.2.18). Pro ergänzt 22 Offline-Modelle.",
          "Pro kostet nach 7 Tagen Test 199 $ einmalig, 99 $ pro Jahr oder 9,90 $ pro Monat, dazu kommen Modellkosten.",
          "Die Datenschutzerklärung betrifft die Website; KI-Anfragen gehen an den gewählten Anbieter und können Medien enthalten.",
          "Das Projekt gibt an, nicht mit ChatCut, Inc. verbunden zu sein."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat OpenChatCut nicht selbst getestet. Diese Einschätzung beruht auf Repository, Release-Notes, Website und Dokumentation."
          }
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
        "note": "Die Open-Source-Version 0.2.18 enthält DMG-Installer für Apple-Silicon- und Intel-Macs, einen x64-Windows-Installer und ein x64-Linux-AppImage; laut README sind die macOS-Pakete noch nicht signiert oder notarisiert. Pro 6.5.1 gibt es nur für macOS und Windows; die Download-Seite nennt die macOS-Installer notarisiert und den Windows-Installer nicht codesigniert. Die Pro-Testphase beginnt beim ersten Online-Start, freigeschaltet wird Pro durch Anmeldung mit einem OpenChatCut-Konto."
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
            "OpenChatCut": "0.2.18 Open Source (13. Dezember 2026); Pro 6.5.1 (30. Dezember 2026)"
          },
          {
            "Merkmal": "Letztes Update",
            "OpenChatCut": "30. Dezember 2026 (letzte Commits im Repository; Pro 6.5.1 am selben Tag)"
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
            "OpenChatCut": "Lokale Whisper-Transkription; Agent über Ihren Anbieter; Pro: 22"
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
      "setup": {
        "id": "setup",
        "title": "OpenChatCut einrichten",
        "content": [
          "**Der kürzeste Weg für die Open-Source-Version nach dem README.**"
        ],
        "numberedItems": [
          "Laden Sie den Installer für Ihr System von [GitHub Releases](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) herunter.",
          "Bestätigen Sie unter macOS den ersten Start, denn die Open-Source-Pakete sind noch nicht signiert.",
          "Tragen Sie in den Einstellungen den API-Schlüssel Ihres Modellanbieters ein oder melden Sie sich über die offizielle Codex CLI mit einem ChatGPT-Abo an.",
          "Importieren Sie Material und lassen Sie es transkribieren; Neuinstallationen nutzen lokales Whisper.",
          "Optional: Verbinden Sie Claude Code mit claude mcp add --transport http openchatcut http://localhost:5199/api/external-mcp/mcp.",
          "Beschreiben Sie den Schnitt im Chat und prüfen Sie die Änderung im Editor."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Das Projekt nennt kein Minimum an RAM, CPU oder GPU; das sind die genannten Bedingungen.**"
        ],
        "items": [
          "**Installer (0.2.18):** je nach System etwa 570 bis 750 MB.",
          "**Aus dem Quellcode:** Node.js 24.x oder Docker Compose ab 2.24.",
          "**Export:** VideoToolbox unter macOS und NVENC auf passenden Windows-Systemen, sonst Software-Encoding.",
          "**Docker:** rendert nur auf der CPU."
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "Open Source und Pro: Was läuft wo",
        "content": [
          "**Beide Editionen können auf Ihrem Rechner transkribieren; das Paket mit 22 Offline-Modellen gehört zu Pro.** Die [Release-Notes zu 0.2.18](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) nennen lokales Whisper als Standard für Neuinstallationen; die Editionsvergleichsseite des Projekts führt für die Open-Source-Version noch Cloud-Transkription auf."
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
            "Open Source": "Lokale Whisper-Transkription",
            "Pro": "22 Offline-Modelle nach dem Download"
          },
          {
            "Punkt": "Transkription",
            "Open Source": "Lokales Whisper als Standard (Neuinstallation)",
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
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Schnitt Korrektur lesen:** Lassen Sie den Agenten einen Titel auf Tippfehler sowie Schriftgröße und Musiklautstärke prüfen und geben Sie jede Änderung frei.",
          "**Highlights finden:** Transkribieren Sie einen Podcast und fragen Sie nach drei Highlights zu einem Thema.",
          "**Steuerung aus Codex oder Claude Code:** Der externe Agent arbeitet in einer Entwurfssitzung, die Sie im Editor freigeben."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Den Editor von einem anderen Gerät über einfaches HTTP öffnen.** Laut README brauchen Sie localhost, 127.0.0.1 oder HTTPS.",
          "**Der Agent liest im Browser keinen lokalen Ordner.** Setzen Sie AGENT_IMPORT_ROOTS und starten Sie neu.",
          "**Codex- oder Claude-Code-Backends in Docker erwarten.** Laut README enthält der Container sie nicht.",
          "**Mit alter Version lokale Whisper-Fehler behalten.** Nutzer meldeten sie bei früheren Versionen ([Issue #120](https://github.com/0xsline/OpenChatCut/issues/120)); der Maintainer hat spätere Versionen korrigiert, also zuerst aktualisieren."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Die Datenschutzerklärung deckt Website und Konten ab; wohin KI-Anfragen gehen, hängt vom gewählten Anbieter ab.**"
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
            "a": "Laut Projekt hängen Timeline-Schnitt und lokale Projekte nicht von Cloud-Diensten ab. Neuinstallationen der Open-Source-Version 0.2.18 transkribieren mit lokalem Whisper, und Pro kann 22 heruntergeladene Modelle offline ausführen. Der Agent braucht weiterhin den eingerichteten Modellanbieter."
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
          "OpenChatCut passt, wenn Sie einen kostenlosen Editor wollen, der auf Ihrem Rechner transkribiert und einen KI-Agenten auf einer weiter bearbeitbaren Timeline arbeiten lässt.",
          "Vorher prüfen: Das Sprachmodell des Agenten kommt von Ihrem Anbieter, Pro ist proprietär und verlangt ein Konto, die Richtlinie nennt weder Firma noch Land, und das Projekt bezeichnet sich als noch in Entwicklung."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub-README](https://github.com/0xsline/OpenChatCut) — Funktionen, Installation und Lizenz.",
          "[Release 0.2.18](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — Version, Installer und lokales Whisper als Standard.",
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
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "title": "OpenChatCut Review: editor IA gratis, Whisper local",
    "seoTitle": "OpenChatCut Review: editor IA gratis, Whisper local",
    "intro": "OpenChatCut es un editor de vídeo con IA, agente de chat y línea de tiempo multipista, con una edición gratuita de código abierto y una edición Pro de pago. La reseña cubre diferencias, IA local, precios y privacidad.",
    "metaDescription": "OpenChatCut Review: la edición AGPL gratis transcribe con Whisper local por defecto y un agente IA edita una línea de tiempo real. Instalación y precio.",
    "twitterDescription": "OpenChatCut Review: editor AGPL gratis, transcripción local con Whisper por defecto y un agente que edita una línea de tiempo real. Pro añade modelos.",
    "audience": "Creadores de vídeo y desarrolladores que quieren que un agente de IA edite una línea de tiempo real, con transcripción local con Whisper disponible en la edición gratuita de código abierto.",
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
    "leadAnswerBlock": "**La edición de código abierto y gratuita de OpenChatCut transcribe tu material con Whisper local por defecto, y un agente de IA edita una línea de tiempo multipista real que puedes seguir cambiando a mano.** Según el README, los cambios de Claude Code o Codex llegan en el modo manual predeterminado como un borrador que apruebas en el editor. Una edición Pro de pago, aparte, añade 22 modelos sin conexión.",
    "quickAnswerTop": {
      "es": {
        "question": "¿OpenChatCut funciona en local?",
        "answer": "Sí en proyectos y transcripción: los archivos se guardan localmente por defecto y las instalaciones nuevas de la versión abierta 0.2.18 transcriben con Whisper local. El modelo de lenguaje del agente es el del proveedor que configures; según el proyecto, Pro añade 22 modelos descargables sin conexión.",
        "bullets": [
          "Código abierto: AGPL-3.0-or-later, gratis. Pro: propietario, prueba de 7 días.",
          "Precios de Pro el 22 de diciembre de 2026: 199 $ una vez, 99 $ al año o 9,90 $ al mes.",
          "Código abierto 0.2.18 (13 de diciembre de 2026); Pro 6.5.1 (30 de diciembre de 2026)."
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
        "label": "Cómo instalar OpenChatCut",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Código abierto y Pro",
        "anchor": "editions-and-local-ai"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores habituales",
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
            "text": "OpenChatCut es un editor de vídeo con IA en el que un agente de chat edita una línea de tiempo real."
          },
          {
            "type": "plain-terms",
            "text": "Describes el montaje en el chat, el agente cambia pistas, subtítulos y efectos en una línea de tiempo multipista que puedes seguir editando a mano, y Codex o Claude Code pueden controlar el mismo proyecto por MCP."
          }
        ],
        "items": [
          "Hay dos ediciones: la de código abierto, gratuita bajo AGPL (0.2.18), y la Pro, propietaria y de pago (6.5.1).",
          "Edición abierta y gratuita: las instalaciones nuevas transcriben con Whisper local por defecto (notas de la versión 0.2.18). Pro añade 22 modelos sin conexión.",
          "Pro cuesta 199 $ una vez, 99 $ al año o 9,90 $ al mes tras 7 días de prueba, más las tarifas de los modelos.",
          "La política de privacidad cubre el sitio web; las peticiones de IA van al proveedor que elijas y pueden incluir material.",
          "El proyecto afirma no estar vinculado a ChatCut, Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha probado OpenChatCut de forma práctica. Esta reseña se basa en el repositorio, las notas de versión, la web y la documentación."
          }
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
        "note": "La versión de código abierto 0.2.18 incluye instaladores DMG para Mac con Apple Silicon e Intel, un instalador de Windows x64 y un AppImage de Linux x64; según el README, los paquetes de macOS aún no están firmados ni notarizados. Pro 6.5.1 solo se ofrece para macOS y Windows; la página de descarga dice que los instaladores de macOS están notarizados y el de Windows no está firmado. La prueba de Pro empieza en el primer inicio con conexión y Pro se desbloquea iniciando sesión con una cuenta de OpenChatCut."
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
            "OpenChatCut": "0.2.18 código abierto (13 de diciembre de 2026); Pro 6.5.1 (30 de diciembre de 2026)"
          },
          {
            "Atributo": "Última actualización",
            "OpenChatCut": "30 de diciembre de 2026 (últimos commits del repositorio; Pro 6.5.1 el mismo día)"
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
            "OpenChatCut": "Whisper local; agente con tu proveedor; Pro: 22 modelos"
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
      "setup": {
        "id": "setup",
        "title": "Cómo instalar OpenChatCut",
        "content": [
          "**La ruta más corta para la edición abierta, según el README.**"
        ],
        "numberedItems": [
          "Descarga el instalador de tu sistema desde [GitHub Releases](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18).",
          "En macOS, autoriza la aplicación al abrirla por primera vez, porque los paquetes abiertos aún no están firmados.",
          "Añade la clave API de tu proveedor de modelos en Ajustes, o inicia sesión con una suscripción de ChatGPT mediante la CLI oficial de Codex.",
          "Importa tu material y deja que se transcriba; las instalaciones nuevas usan Whisper local.",
          "Opcional: conecta Claude Code con claude mcp add --transport http openchatcut http://localhost:5199/api/external-mcp/mcp.",
          "Describe la edición en el chat y revisa el cambio en el editor."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**El proyecto no publica un mínimo de RAM, CPU ni GPU; estas son las condiciones que indica.**"
        ],
        "items": [
          "**Instaladores (0.2.18):** unos 570 a 750 MB según el sistema.",
          "**Desde el código fuente:** Node.js 24.x, o Docker Compose 2.24 o posterior.",
          "**Exportación:** VideoToolbox en macOS y NVENC en Windows compatibles, con alternativa por software.",
          "**Docker:** renderiza solo con la CPU."
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "Código abierto y Pro: qué se ejecuta dónde",
        "content": [
          "**Las dos ediciones pueden transcribir en tu equipo; el paquete de 22 modelos sin conexión es de Pro.** Las [notas de la versión 0.2.18](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) indican que las instalaciones nuevas usan Whisper local por defecto; la página comparativa de ediciones aún cita transcripción en la nube para la edición abierta."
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
            "Código abierto": "Transcripción local con Whisper",
            "Pro": "22 modelos sin conexión tras la descarga"
          },
          {
            "Aspecto": "Transcripción",
            "Código abierto": "Whisper local por defecto (instalación nueva)",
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
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Revisar un montaje:** pide al agente que busque erratas en un título y revise tamaño de letra y volumen de la música, y aprueba cada cambio.",
          "**Encontrar momentos clave:** transcribe un pódcast y pide tres fragmentos sobre un tema.",
          "**Manejarlo desde Codex o Claude Code:** el agente externo trabaja en una sesión borrador que apruebas en el editor."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores habituales",
        "items": [
          "**Abrir el editor por HTTP simple desde otro dispositivo.** El README pide usar localhost, 127.0.0.1 o HTTPS.",
          "**El agente no lee una carpeta local en el navegador.** Define AGENT_IMPORT_ROOTS y reinicia.",
          "**Esperar los backends de Codex o Claude Code en Docker.** El README dice que el contenedor no los incluye.",
          "**Seguir en una versión antigua con fallos de Whisper.** Usuarios los notificaron en versiones anteriores ([incidencia #120](https://github.com/0xsline/OpenChatCut/issues/120)); el responsable publicó correcciones, así que actualiza primero."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**La política de privacidad cubre la web y las cuentas; el destino de las peticiones de IA depende del proveedor que elijas.**"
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
            "a": "Según el proyecto, la edición en la línea de tiempo y los proyectos locales no dependen de servicios en la nube. Las instalaciones nuevas de la versión abierta 0.2.18 transcriben con Whisper local, y Pro puede ejecutar 22 modelos descargados sin conexión. El agente sigue necesitando el proveedor de modelos que configures."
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
          "OpenChatCut encaja si quieres un editor gratuito que transcriba en tu equipo y deje a un agente de IA trabajar sobre una línea de tiempo que sigues pudiendo editar.",
          "Comprueba antes: el modelo de lenguaje del agente es de tu proveedor, Pro es propietaria y pide una cuenta, la política no nombra empresa ni país y el proyecto dice que sigue evolucionando."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de GitHub](https://github.com/0xsline/OpenChatCut) — funciones, instalación y licencia.",
          "[Versión 0.2.18](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — versión, instaladores y Whisper local por defecto.",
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
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "title": "OpenChatCut Review : montage IA gratuit, Whisper local",
    "seoTitle": "OpenChatCut Review : montage IA gratuit, Whisper local",
    "intro": "OpenChatCut est un éditeur vidéo IA avec agent de chat et timeline multipiste, proposé en édition open source gratuite et en édition Pro payante. L’article couvre les différences, l’IA locale, les prix et la confidentialité.",
    "metaDescription": "OpenChatCut Review : l’édition AGPL gratuite transcrit avec Whisper en local par défaut et un agent IA monte sur une vraie timeline. Installation, prix.",
    "twitterDescription": "OpenChatCut Review : éditeur AGPL gratuit, transcription Whisper locale par défaut et agent sur une vraie timeline. Pro ajoute des modèles hors ligne.",
    "audience": "Créateurs vidéo et développeurs qui veulent qu’un agent IA monte sur une vraie timeline, avec la transcription Whisper locale disponible dans l’édition open source gratuite.",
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
    "leadAnswerBlock": "**L’édition open source gratuite d’OpenChatCut transcrit vos rushes avec Whisper en local par défaut, et un agent IA monte sur une vraie timeline multipiste que vous pouvez toujours modifier à la main.** Selon le README, les modifications de Claude Code ou Codex arrivent, en mode manuel par défaut, sous forme de brouillon que vous validez dans l’éditeur. Une édition Pro payante distincte ajoute 22 modèles hors ligne.",
    "quickAnswerTop": {
      "fr": {
        "question": "OpenChatCut fonctionne-t-il en local ?",
        "answer": "Oui pour les projets et la transcription : les médias sont stockés en local par défaut et les nouvelles installations de la version open source 0.2.18 transcrivent avec Whisper en local. Le modèle de langage de l’agent vient du fournisseur que vous configurez ; Pro ajoute, selon le projet, 22 modèles téléchargeables hors ligne.",
        "bullets": [
          "Open source : AGPL-3.0-or-later, gratuit. Pro : propriétaire, essai de 7 jours.",
          "Prix de Pro au 22 décembre 2026 : 199 $ une fois, 99 $ par an ou 9,90 $ par mois.",
          "Open source 0.2.18 (13 décembre 2026) ; Pro 6.5.1 (30 décembre 2026)."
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
        "label": "Installer OpenChatCut",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Open source et Pro",
        "anchor": "editions-and-local-ai"
      },
      {
        "label": "Exemples d’utilisation",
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
            "text": "OpenChatCut est un éditeur vidéo IA dans lequel un agent de chat modifie une vraie timeline."
          },
          {
            "type": "plain-terms",
            "text": "Vous décrivez le montage dans le chat, l’agent modifie pistes, sous-titres et effets sur une timeline multipiste que vous pouvez toujours retoucher à la main, et Codex ou Claude Code peuvent piloter le même projet via MCP."
          }
        ],
        "items": [
          "Il existe deux éditions : l’édition open source gratuite sous AGPL (0.2.18) et l’édition Pro propriétaire et payante (6.5.1).",
          "Édition open source gratuite : les nouvelles installations transcrivent avec Whisper en local par défaut (notes de version 0.2.18). Pro ajoute 22 modèles hors ligne.",
          "Pro coûte 199 $ une fois, 99 $ par an ou 9,90 $ par mois après 7 jours d’essai, plus les frais des modèles.",
          "La politique de confidentialité couvre le site web ; les requêtes d’IA vont au fournisseur choisi et peuvent contenir des médias.",
          "Le projet indique n’être affilié à ChatCut, Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a pas testé OpenChatCut en conditions réelles. Cet avis repose sur le dépôt, les notes de version, le site et la documentation."
          }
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
        "note": "La version open source 0.2.18 comprend des installateurs DMG pour Mac Apple Silicon et Intel, un installateur Windows x64 et un AppImage Linux x64 ; selon le README, les paquets macOS ne sont pas encore signés ni notarisés. Pro 6.5.1 n’existe que pour macOS et Windows ; la page de téléchargement indique que les installateurs macOS sont notarisés et que l’installateur Windows n’est pas signé. L’essai de Pro démarre au premier lancement en ligne et Pro se débloque en se connectant avec un compte OpenChatCut."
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
            "OpenChatCut": "0.2.18 open source (13 décembre 2026) ; Pro 6.5.1 (30 décembre 2026)"
          },
          {
            "Critère": "Dernière mise à jour",
            "OpenChatCut": "30 décembre 2026 (derniers commits du dépôt ; Pro 6.5.1 le même jour)"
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
            "OpenChatCut": "Whisper en local ; agent via votre fournisseur ; Pro : 22"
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
      "setup": {
        "id": "setup",
        "title": "Installer OpenChatCut",
        "content": [
          "**Le chemin le plus court pour l’édition open source, d’après le README.**"
        ],
        "numberedItems": [
          "Téléchargez l’installateur de votre système sur [GitHub Releases](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18).",
          "Sous macOS, autorisez l’application au premier lancement, car les paquets open source ne sont pas encore signés.",
          "Ajoutez la clé API de votre fournisseur de modèle dans les réglages, ou connectez un abonnement ChatGPT via la CLI officielle Codex.",
          "Importez vos médias et lancez la transcription ; les nouvelles installations utilisent Whisper en local.",
          "Facultatif : reliez Claude Code avec claude mcp add --transport http openchatcut http://localhost:5199/api/external-mcp/mcp.",
          "Décrivez le montage dans le chat, puis vérifiez la modification dans l’éditeur."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Le projet ne publie pas de minimum en RAM, CPU ou GPU ; voici les conditions indiquées.**"
        ],
        "items": [
          "**Installateurs (0.2.18) :** environ 570 à 750 Mo selon le système.",
          "**Depuis le code source :** Node.js 24.x, ou Docker Compose 2.24 ou plus récent.",
          "**Export :** VideoToolbox sous macOS et NVENC sur les systèmes Windows compatibles, avec repli logiciel.",
          "**Docker :** rendu sur CPU uniquement."
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "Open source et Pro : ce qui tourne où",
        "content": [
          "**Les deux éditions peuvent transcrire sur votre ordinateur ; le lot de 22 modèles hors ligne appartient à Pro.** Les [notes de version 0.2.18](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) indiquent que les nouvelles installations utilisent Whisper en local par défaut ; la page de comparaison des éditions mentionne encore une transcription cloud pour l’édition open source."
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
            "Open source": "Transcription Whisper locale",
            "Pro": "22 modèles hors ligne après téléchargement"
          },
          {
            "Élément": "Transcription",
            "Open source": "Whisper local par défaut (nouvelle install)",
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
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Relire un montage :** demandez à l’agent de vérifier les fautes d’un titre, la taille de police et le volume de la musique, puis validez chaque changement.",
          "**Trouver les temps forts :** transcrivez un podcast et demandez trois passages sur un sujet.",
          "**Piloter depuis Codex ou Claude Code :** l’agent externe travaille dans une session brouillon que vous validez dans l’éditeur."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Ouvrir l’éditeur en HTTP simple depuis un autre appareil.** Le README demande localhost, 127.0.0.1 ou HTTPS.",
          "**L’agent ne lit pas un dossier local dans le navigateur.** Définissez AGENT_IMPORT_ROOTS et redémarrez.",
          "**Attendre les backends Codex ou Claude Code dans Docker.** Le README indique que le conteneur ne les contient pas.",
          "**Garder une ancienne version avec des erreurs Whisper.** Des utilisateurs en ont signalé sur des versions antérieures ([ticket #120](https://github.com/0xsline/OpenChatCut/issues/120)) ; le mainteneur a publié des correctifs, mettez à jour d’abord."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**La politique de confidentialité couvre le site et les comptes ; la destination des requêtes IA dépend du fournisseur choisi.**"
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
            "a": "Selon le projet, le montage sur la timeline et les projets locaux ne dépendent pas de services cloud. Les nouvelles installations de la version open source 0.2.18 transcrivent avec Whisper en local, et Pro exécute 22 modèles téléchargés hors ligne. L’agent a toujours besoin du fournisseur de modèle configuré."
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
          "OpenChatCut convient si vous voulez un éditeur gratuit qui transcrit sur votre ordinateur et laisse un agent IA travailler sur une timeline que vous gardez modifiable.",
          "À vérifier avant : le modèle de langage de l’agent vient de votre fournisseur, Pro est propriétaire et exige un compte, la politique ne nomme ni société ni pays, et le projet se dit encore en évolution."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README GitHub](https://github.com/0xsline/OpenChatCut) — fonctions, installation et licence.",
          "[Version 0.2.18](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — version, installateurs et Whisper local par défaut.",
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
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "title": "OpenChatCutレビュー：無料編集とローカルWhisper",
    "seoTitle": "OpenChatCutレビュー：無料編集とローカルWhisper",
    "intro": "OpenChatCutは、チャットエージェントとマルチトラックタイムラインを備えたAI動画エディターで、無料のオープンソース版と有料のPro版があります。違い、ローカルAI、料金、プライバシーを解説します。",
    "metaDescription": "OpenChatCutレビュー：無料のAGPL版は新規インストールでローカルWhisperによる文字起こしが標準。AIエージェントが本物のタイムラインを編集します。導入と料金。",
    "twitterDescription": "OpenChatCutレビュー：ローカルWhisperで文字起こしできる無料AGPL動画エディター。エージェントがタイムラインを編集し、Pro版はオフラインモデルを追加。",
    "audience": "本物のタイムラインをAIエージェントに編集させたい動画制作者や開発者向け。無料のオープンソース版でローカルのWhisper文字起こしが使えます。",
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
    "leadAnswerBlock": "**OpenChatCutの無料オープンソース版は、素材の文字起こしを標準でローカルWhisperが行い、AIエージェントが手作業でも直せる本物のマルチトラックタイムラインを編集します。** READMEによると、Claude CodeやCodexからの変更は、標準の手動モードでは下書きとして届き、エディター上で承認します。別の有料Pro版はオフラインモデルを22個追加します。",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenChatCutはローカルで動きますか？",
        "answer": "プロジェクトと文字起こしはローカルです。メディアは標準でローカルに保存され、オープンソース版0.2.18の新規インストールはローカルWhisperで文字起こしします。エージェントの言語モデルは設定したプロバイダーのもので、プロジェクトによるとPro版はダウンロード型のオフラインモデルを22個追加します。",
        "bullets": [
          "オープンソース版：AGPL-3.0-or-later、無料。Pro版：プロプライエタリ、7日間の試用。",
          "2026年12月22日時点のPro版料金：買い切り199ドル、年額99ドル、月額9.9ドル。",
          "オープンソース版0.2.18（2026年12月13日）、Pro版6.5.1（2026年12月30日）。"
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
        "label": "OpenChatCutの導入手順",
        "anchor": "setup"
      },
      {
        "label": "ハードウェア要件",
        "anchor": "hardware-requirements"
      },
      {
        "label": "オープンソース版とPro版",
        "anchor": "editions-and-local-ai"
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
          "エディションは2つ。AGPLの無料オープンソース版（0.2.18）と、独自ライセンスの有料Pro版（6.5.1）です。",
          "無料のオープンソース版は、新規インストールで文字起こしがローカルWhisperになります（0.2.18のリリースノート）。Pro版はオフラインモデルを22個追加します。",
          "Pro版は7日間の試用後、買い切り199ドル、年額99ドル、月額9.9ドルで、モデルの利用料は別です。",
          "プライバシーポリシーは公式サイトを対象としており、AIリクエストは選んだ提供元に送られ、メディアが含まれることがあります。",
          "プロジェクトは、ChatCut, Inc.とは無関係だと述べています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはOpenChatCutを実機で検証していません。本レビューはリポジトリ、リリースノート、公式サイト、ドキュメントに基づきます。"
          }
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
        "note": "オープンソース版0.2.18には、Apple SiliconとIntel Mac用のDMGインストーラー、x64のWindowsインストーラー、x64のLinux AppImageがあり、READMEによるとmacOS用パッケージはまだ署名も公証もされていません。Pro版6.5.1はmacOSとWindowsのみで、ダウンロードページによるとmacOS用インストーラーは公証済み、Windows用はコード署名されていません。Pro版の試用は初回のオンライン起動で始まり、OpenChatCutアカウントでサインインするとPro版が有効になります。"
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
            "OpenChatCut": "オープンソース版0.2.18（2026年12月13日）、Pro版6.5.1（2026年12月30日）"
          },
          {
            "項目": "最終更新",
            "OpenChatCut": "2026年12月30日（リポジトリの最新コミット。Pro版6.5.1も同日）"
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
            "OpenChatCut": "ローカルWhisper／エージェントは各社API／Pro版は22モデル"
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
      "setup": {
        "id": "setup",
        "title": "OpenChatCutの導入手順",
        "content": [
          "**READMEに沿ったオープンソース版の最短手順です。**"
        ],
        "numberedItems": [
          "[GitHub Releases](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18)からお使いのOS向けインストーラーをダウンロードします。",
          "macOSでは初回起動時にアプリを許可します。オープンソース版のパッケージは未署名です。",
          "設定でモデルプロバイダーのAPIキーを登録するか、公式のCodex CLI経由でChatGPTのサブスクリプションにサインインします。",
          "素材を読み込み、文字起こしを実行します。新規インストールはローカルWhisperを使います。",
          "任意：claude mcp add --transport http openchatcut http://localhost:5199/api/external-mcp/mcp でClaude Codeを接続します。",
          "編集内容をチャットで指示し、エディターで変更を確認します。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "ハードウェア要件",
        "content": [
          "**RAM、CPU、GPUの最小要件は公表されていません。公表されている条件は次のとおりです。**"
        ],
        "items": [
          "**インストーラー（0.2.18）：** OSにより約570〜750MB。",
          "**ソースから：** Node.js 24.x、またはDocker Compose 2.24以降。",
          "**書き出し：** macOSはVideoToolbox、対応WindowsはNVENC。使えない場合はソフトウェア処理。",
          "**Docker：** レンダリングはCPUのみ。"
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "オープンソース版とPro版：何がどこで動くか",
        "content": [
          "**どちらのエディションも手元のPCで文字起こしできます。22個のオフラインモデル一式はPro版のものです。** [0.2.18のリリースノート](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18)は、新規インストールの標準をローカルWhisperとしています。プロジェクトのエディション比較ページには、オープンソース版はクラウド文字起こしという記載が残っています。"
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
            "オープンソース版": "ローカルWhisperの文字起こし",
            "Pro版": "ダウンロード後にオフラインで動く22個"
          },
          {
            "項目": "文字起こし",
            "オープンソース版": "標準でローカルWhisper（新規インストール）",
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
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**編集の校正：** タイトルの誤字、文字サイズ、音楽の音量をエージェントに確認させ、変更を1つずつ承認します。",
          "**見どころ探し：** ポッドキャストを文字起こしし、特定の話題の見どころを3つ依頼します。",
          "**CodexやClaude Codeから操作：** 外部エージェントは下書きセッションで作業し、エディターで承認して反映します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**別の端末から素のHTTPで開く。** READMEはlocalhost、127.0.0.1、またはHTTPSを指定しています。",
          "**ブラウザでエージェントがローカルフォルダを読めない。** AGENT_IMPORT_ROOTSを設定して再起動します。",
          "**DockerでCodexやClaude Codeのバックエンドを期待する。** READMEによるとコンテナには含まれません。",
          "**古い版のままローカルWhisperのエラーを抱える。** 以前の版で利用者の報告があり（[Issue #120](https://github.com/0xsline/OpenChatCut/issues/120)）、その後の版で修正が公開されたため、まず更新してください。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**プライバシーポリシーが対象とするのはWebサイトとアカウントで、AIリクエストの送り先は選ぶプロバイダーによります。**"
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
            "a": "プロジェクトによると、タイムライン編集とローカルのプロジェクトはクラウドサービスに依存しません。オープンソース版0.2.18の新規インストールはローカルWhisperで文字起こしし、Pro版はダウンロードした22モデルをオフラインで実行できます。エージェントには設定したモデルプロバイダーが引き続き必要です。"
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
          "手元で文字起こしができ、後から直せるタイムライン上でAIエージェントに編集させる無料エディターを探すなら、OpenChatCutが合います。",
          "導入前の確認点：エージェントの言語モデルは利用者のプロバイダーのものです。Pro版は独自ライセンスでアカウントが必要です。ポリシーに会社名や国の記載はなく、プロジェクトは開発中としています。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHubのREADME](https://github.com/0xsline/OpenChatCut) — 機能、インストール方法、ライセンス。",
          "[リリース0.2.18](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — バージョン、インストーラー、ローカルWhisper標準化。",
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
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "title": "OpenChatCut 评测：免费视频编辑，本地 Whisper",
    "seoTitle": "OpenChatCut 评测：免费视频编辑，本地 Whisper",
    "intro": "OpenChatCut 是带聊天智能体和多轨时间线的 AI 视频编辑器，分免费开源版和付费 Pro 版。本评测说明两个版本的差异、本地 AI、价格和隐私。",
    "metaDescription": "OpenChatCut 评测：免费的 AGPL 开源版新安装默认用本地 Whisper 转写，AI 智能体在真实时间线上剪辑。附安装步骤、Pro 价格与隐私说明。",
    "twitterDescription": "OpenChatCut 评测：免费 AGPL 视频编辑器，默认本地 Whisper 转写，智能体在真实时间线上剪辑；Pro 版另增离线模型。",
    "audience": "适合希望让 AI 智能体编辑真实时间线的视频创作者和开发者，免费开源版即可使用本地 Whisper 转写。",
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
    "leadAnswerBlock": "**OpenChatCut 免费开源版默认用本地 Whisper 转写素材，AI 智能体在真实的多轨时间线上剪辑，你仍可手动修改。** 据 README，在默认的手动模式下，Claude Code 或 Codex 的改动会以草稿形式送达，由你在编辑器中确认。独立的付费 Pro 版另增 22 个离线模型。",
    "quickAnswerTop": {
      "zh": {
        "question": "OpenChatCut 能在本地运行吗？",
        "answer": "项目和转写可以在本地完成：媒体默认存储在本机，开源版 0.2.18 的新安装用本地 Whisper 转写。智能体的语言模型来自你配置的服务商；据项目介绍，Pro 版另增 22 个可下载的离线模型。",
        "bullets": [
          "开源版：AGPL-3.0-or-later，免费。Pro 版：专有软件，7 天试用。",
          "2026 年 12 月 22 日的 Pro 价格：一次性 199 美元、每年 99 美元或每月 9.9 美元。",
          "开源版 0.2.18（2026 年 12 月 13 日）；Pro 版 6.5.1（2026 年 12 月 30 日）。"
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
        "label": "如何安装 OpenChatCut",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "开源版与 Pro 版",
        "anchor": "editions-and-local-ai"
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
            "text": "OpenChatCut 是由聊天智能体编辑真实时间线的 AI 视频编辑器。"
          },
          {
            "type": "plain-terms",
            "text": "你在聊天中描述剪辑要求，智能体在多轨时间线上修改轨道、字幕和特效，你仍可手动继续编辑，Codex 或 Claude Code 也能通过 MCP 操作同一个项目。"
          }
        ],
        "items": [
          "共有两个版本：AGPL 免费开源版（0.2.18）和专有的付费 Pro 版（6.5.1）。",
          "免费开源版：新安装默认用本地 Whisper 转写（0.2.18 发布说明）。Pro 版另增 22 个离线模型。",
          "Pro 版试用 7 天后，一次性 199 美元、每年 99 美元或每月 9.9 美元，另需支付模型费用。",
          "隐私政策适用于网站；AI 请求会发给你选择的服务商，可能包含媒体文件。",
          "项目称与 ChatCut, Inc. 没有关联。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未对 OpenChatCut 做实机测试。本评测依据代码仓库、发布说明、官网和文档。"
          }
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
        "note": "开源版 0.2.18 提供适用于 Apple 芯片和 Intel Mac 的 DMG 安装包、x64 Windows 安装程序和 x64 Linux AppImage；据 README，macOS 安装包尚未签名或公证。Pro 版 6.5.1 仅提供 macOS 和 Windows；下载页称 macOS 安装包已公证，Windows 安装程序未做代码签名。Pro 试用从首次联网启动开始，用 OpenChatCut 账号登录即可解锁 Pro。"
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
            "OpenChatCut": "开源版 0.2.18（2026 年 12 月 13 日）；Pro 版 6.5.1（2026 年 12 月 30 日）"
          },
          {
            "项目": "最近更新",
            "OpenChatCut": "2026 年 12 月 30 日（仓库最新提交；Pro 版 6.5.1 同日发布）"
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
            "OpenChatCut": "本地 Whisper 转写；智能体用你的服务商；Pro 版 22 个模型"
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
      "setup": {
        "id": "setup",
        "title": "如何安装 OpenChatCut",
        "content": [
          "**按 README 整理的开源版最短步骤。**"
        ],
        "numberedItems": [
          "从 [GitHub Releases](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18)下载适合你系统的安装包。",
          "macOS 首次启动时手动允许应用，因为开源版安装包尚未签名。",
          "在设置中填入模型服务商的 API 密钥，或通过官方 Codex CLI 使用 ChatGPT 订阅登录。",
          "导入素材并转写；新安装默认使用本地 Whisper。",
          "可选：运行 claude mcp add --transport http openchatcut http://localhost:5199/api/external-mcp/mcp 连接 Claude Code。",
          "在聊天中描述要做的剪辑，再在编辑器里检查改动。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**项目未公布最低内存、CPU 或 GPU 要求；以下是已说明的条件。**"
        ],
        "items": [
          "**安装包（0.2.18）：**因系统而异，约 570–750 MB。",
          "**源码运行：**Node.js 24.x，或 Docker Compose 2.24 及以上。",
          "**导出：**macOS 用 VideoToolbox，兼容的 Windows 用 NVENC，否则回退到软件编码。",
          "**Docker：**仅用 CPU 渲染。"
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "开源版与 Pro 版：什么在哪里运行",
        "content": [
          "**两个版本都能在本机转写；22 个离线模型的整套组合属于 Pro 版。** [0.2.18 发布说明](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18)称新安装默认使用本地 Whisper 转写；项目的版本对比页仍写着开源版使用云端转写。"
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
            "开源版": "本地 Whisper 转写",
            "Pro 版": "下载后可离线运行的 22 个模型"
          },
          {
            "项目": "转写",
            "开源版": "默认本地 Whisper（新安装）",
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
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**校对成片：**让智能体检查标题错别字、字号和音乐音量，再逐项确认改动。",
          "**找亮点：**先转写一期播客，再要求找出某个话题的三个亮点片段。",
          "**用 Codex 或 Claude Code 操作：**外部智能体在草稿会话中工作，你在编辑器中确认后才生效。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**从另一台设备用普通 HTTP 打开编辑器。** README 要求使用 localhost、127.0.0.1 或 HTTPS。",
          "**浏览器会话里智能体读不到本地文件夹。**设置 AGENT_IMPORT_ROOTS 后重启。",
          "**指望 Docker 里带有 Codex 或 Claude Code 后端。** README 称容器不包含它们。",
          "**停留在旧版本上忍受本地 Whisper 报错。**早期版本有用户报告（[Issue #120](https://github.com/0xsline/OpenChatCut/issues/120)），维护者在后续版本发布了修复，请先更新。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**隐私政策覆盖网站和账号；AI 请求发往何处取决于你选择的服务商。**"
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
            "a": "据项目介绍，时间线剪辑和本地项目不依赖云服务。开源版 0.2.18 的新安装用本地 Whisper 转写，Pro 版可离线运行 22 个下载的模型。智能体仍需要你配置的模型服务商。"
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
          "如果你想要一款免费、能在本机转写、并让 AI 智能体在可继续修改的时间线上工作的编辑器，OpenChatCut 很合适。",
          "使用前请确认：智能体的语言模型来自你的服务商；Pro 版是专有软件并需要账号；政策中未写明公司或国家；项目称仍在持续演进。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/0xsline/OpenChatCut) — 功能、安装方式和许可证。",
          "[0.2.18 发布页](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — 版本、安装包与默认本地 Whisper。",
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
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "title": "OpenChatCut Review: editor IA grátis, Whisper local",
    "seoTitle": "OpenChatCut Review: editor IA grátis, Whisper local",
    "intro": "O OpenChatCut é um editor de vídeo com IA, agente de chat e linha do tempo multipista, em uma edição gratuita de código aberto e uma edição Pro paga. A análise cobre diferenças, IA local, preços e privacidade.",
    "metaDescription": "OpenChatCut Review: a edição AGPL grátis transcreve com Whisper local por padrão e um agente de IA edita uma linha do tempo real. Instalação e preço.",
    "twitterDescription": "OpenChatCut Review: editor AGPL grátis, transcrição Whisper local por padrão e um agente que edita uma linha do tempo real. Pro traz modelos offline.",
    "audience": "Criadores de vídeo e desenvolvedores que querem que um agente de IA edite uma linha do tempo real, com transcrição local com Whisper disponível na edição gratuita de código aberto.",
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
    "leadAnswerBlock": "**A edição gratuita de código aberto do OpenChatCut transcreve seu material com Whisper local por padrão, e um agente de IA edita uma linha do tempo multipista real que você continua podendo mudar à mão.** Segundo o README, no modo manual padrão as mudanças do Claude Code ou do Codex chegam como um rascunho que você aprova no editor. Uma edição Pro paga, separada, acrescenta 22 modelos offline.",
    "quickAnswerTop": {
      "pt": {
        "question": "O OpenChatCut roda localmente?",
        "answer": "Sim para projetos e transcrição: os arquivos ficam salvos localmente por padrão e instalações novas da versão aberta 0.2.18 transcrevem com Whisper local. O modelo de linguagem do agente vem do provedor que você configurar; segundo o projeto, o Pro acrescenta 22 modelos offline para baixar.",
        "bullets": [
          "Código aberto: AGPL-3.0-or-later, grátis. Pro: proprietário, teste de 7 dias.",
          "Preços do Pro em 22 de dezembro de 2026: US$ 199 uma vez, US$ 99 por ano ou US$ 9,90 por mês.",
          "Código aberto 0.2.18 (13 de dezembro de 2026); Pro 6.5.1 (30 de dezembro de 2026)."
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
        "label": "Como instalar o OpenChatCut",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Código aberto e Pro",
        "anchor": "editions-and-local-ai"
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
            "text": "O OpenChatCut é um editor de vídeo com IA em que um agente de chat edita uma linha do tempo real."
          },
          {
            "type": "plain-terms",
            "text": "Você descreve a edição no chat, o agente altera faixas, legendas e efeitos em uma linha do tempo multipista que você ainda pode editar à mão, e o Codex ou o Claude Code podem controlar o mesmo projeto por MCP."
          }
        ],
        "items": [
          "Há duas edições: a de código aberto, gratuita sob AGPL (0.2.18), e a Pro, proprietária e paga (6.5.1).",
          "Edição aberta e gratuita: instalações novas transcrevem com Whisper local por padrão (notas da versão 0.2.18). O Pro acrescenta 22 modelos offline.",
          "O Pro custa US$ 199 uma vez, US$ 99 por ano ou US$ 9,90 por mês após 7 dias de teste, além das tarifas dos modelos.",
          "A política de privacidade cobre o site; as solicitações de IA vão ao provedor escolhido e podem incluir mídia.",
          "O projeto diz não ter vínculo com a ChatCut, Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não testou o OpenChatCut na prática. Esta análise se baseia no repositório, nas notas de versão, no site e na documentação."
          }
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
        "note": "A versão de código aberto 0.2.18 traz instaladores DMG para Macs com Apple Silicon e Intel, um instalador Windows x64 e um AppImage Linux x64; segundo o README, os pacotes do macOS ainda não são assinados nem notarizados. O Pro 6.5.1 existe só para macOS e Windows; a página de download diz que os instaladores do macOS são notarizados e o do Windows não tem assinatura de código. O teste do Pro começa no primeiro início online e o Pro é liberado ao entrar com uma conta OpenChatCut."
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
            "OpenChatCut": "0.2.18 código aberto (13 de dezembro de 2026); Pro 6.5.1 (30 de dezembro de 2026)"
          },
          {
            "Atributo": "Última atualização",
            "OpenChatCut": "30 de dezembro de 2026 (últimos commits do repositório; Pro 6.5.1 no mesmo dia)"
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
            "OpenChatCut": "Whisper local; agente pelo seu provedor; Pro: 22 modelos"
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
      "setup": {
        "id": "setup",
        "title": "Como instalar o OpenChatCut",
        "content": [
          "**O caminho mais curto para a edição aberta, conforme o README.**"
        ],
        "numberedItems": [
          "Baixe o instalador do seu sistema em [GitHub Releases](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18).",
          "No macOS, autorize o aplicativo na primeira abertura, pois os pacotes abertos ainda não são assinados.",
          "Adicione a chave de API do seu provedor de modelos em Configurações, ou entre com uma assinatura do ChatGPT pela CLI oficial do Codex.",
          "Importe o material e deixe transcrever; instalações novas usam Whisper local.",
          "Opcional: conecte o Claude Code com claude mcp add --transport http openchatcut http://localhost:5199/api/external-mcp/mcp.",
          "Descreva a edição no chat e confira a mudança no editor."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**O projeto não publica mínimo de RAM, CPU ou GPU; estas são as condições informadas.**"
        ],
        "items": [
          "**Instaladores (0.2.18):** cerca de 570 a 750 MB, conforme o sistema.",
          "**A partir do código:** Node.js 24.x, ou Docker Compose 2.24 ou mais recente.",
          "**Exportação:** VideoToolbox no macOS e NVENC em Windows compatíveis, com alternativa por software.",
          "**Docker:** renderiza apenas na CPU."
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "Código aberto e Pro: o que roda onde",
        "content": [
          "**As duas edições podem transcrever no seu computador; o pacote de 22 modelos offline é do Pro.** As [notas da versão 0.2.18](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) informam que instalações novas usam Whisper local por padrão; a página de comparação das edições ainda cita transcrição na nuvem para a edição aberta."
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
            "Código aberto": "Transcrição Whisper local",
            "Pro": "22 modelos offline após o download"
          },
          {
            "Item": "Transcrição",
            "Código aberto": "Whisper local por padrão (instalação nova)",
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
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Revisar um corte:** peça ao agente para conferir erros num título, o tamanho da fonte e o volume da música, e aprove cada mudança.",
          "**Achar destaques:** transcreva um podcast e peça três trechos sobre um tema.",
          "**Controlar pelo Codex ou Claude Code:** o agente externo trabalha numa sessão de rascunho que você aprova no editor."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Abrir o editor por HTTP simples de outro aparelho.** O README manda usar localhost, 127.0.0.1 ou HTTPS.",
          "**O agente não lê uma pasta local no navegador.** Defina AGENT_IMPORT_ROOTS e reinicie.",
          "**Esperar os backends do Codex ou Claude Code no Docker.** O README diz que o contêiner não os inclui.",
          "**Ficar numa versão antiga com erros de Whisper.** Usuários os relataram em versões anteriores ([issue #120](https://github.com/0xsline/OpenChatCut/issues/120)); o mantenedor publicou correções, então atualize primeiro."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**A política de privacidade cobre o site e as contas; para onde vão os pedidos de IA depende do provedor escolhido.**"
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
            "a": "Segundo o projeto, a edição na linha do tempo e os projetos locais não dependem de serviços na nuvem. Instalações novas da versão aberta 0.2.18 transcrevem com Whisper local, e o Pro roda 22 modelos baixados offline. O agente ainda precisa do provedor de modelos configurado."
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
          "O OpenChatCut serve se você quer um editor gratuito que transcreve no seu computador e deixa um agente de IA trabalhar numa linha do tempo que continua editável.",
          "Confira antes: o modelo de linguagem do agente vem do seu provedor, o Pro é proprietário e exige conta, a política não cita empresa nem país e o projeto diz que ainda está evoluindo."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README no GitHub](https://github.com/0xsline/OpenChatCut) — recursos, instalação e licença.",
          "[Versão 0.2.18](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — versão, instaladores e Whisper local por padrão.",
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
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "title": "مراجعة OpenChatCut: محرر فيديو مجاني مع Whisper محلي",
    "seoTitle": "مراجعة OpenChatCut: محرر فيديو مجاني مع Whisper محلي",
    "intro": "OpenChatCut محرر فيديو بالذكاء الاصطناعي مع وكيل دردشة وخط زمني متعدد المسارات، بنسخة مفتوحة المصدر مجانية ونسخة Pro مدفوعة. تغطي المراجعة الفروق والذكاء المحلي والأسعار والخصوصية.",
    "metaDescription": "مراجعة OpenChatCut: النسخة المفتوحة المجانية تنسخ الصوت بـ Whisper محليًا افتراضيًا، ووكيل ذكاء اصطناعي يحرر خطًا زمنيًا حقيقيًا. التثبيت وسعر Pro.",
    "twitterDescription": "مراجعة OpenChatCut: محرر AGPL مجاني ينسخ الصوت بـ Whisper محليًا افتراضيًا ووكيل يحرر خطًا زمنيًا حقيقيًا، وتضيف Pro نماذج تعمل دون اتصال.",
    "audience": "صنّاع الفيديو والمطورون الذين يريدون أن يحرر وكيل ذكاء اصطناعي خطًا زمنيًا حقيقيًا، مع توفر تفريغ Whisper المحلي في النسخة المجانية مفتوحة المصدر.",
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
    "leadAnswerBlock": "**النسخة المفتوحة المجانية من OpenChatCut تنسخ مقاطعك صوتيًا بنموذج Whisper محليًا افتراضيًا، ويحرر وكيل ذكاء اصطناعي خطًا زمنيًا حقيقيًا متعدد المسارات تستطيع تعديله يدويًا.** وبحسب README تصل تعديلات Claude Code أو Codex في الوضع اليدوي الافتراضي كمسودة توافق عليها داخل المحرر. وتضيف نسخة Pro المدفوعة المنفصلة 22 نموذجًا تعمل دون اتصال.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل OpenChatCut محليًا؟",
        "answer": "نعم للمشاريع والنسخ الصوتي: تُحفظ الوسائط محليًا افتراضيًا، والتثبيتات الجديدة للإصدار المفتوح 0.2.18 تنسخ الصوت بـ Whisper محليًا. أما نموذج اللغة الذي يستخدمه الوكيل فمن المزوّد الذي تضبطه، وتضيف Pro وفق المشروع 22 نموذجًا قابلًا للتنزيل يعمل دون اتصال.",
        "bullets": [
          "النسخة المفتوحة: AGPL-3.0-or-later، مجانية. نسخة Pro: مغلقة المصدر، تجربة 7 أيام.",
          "أسعار Pro في 22 ديسمبر 2026: 199 دولارًا مرة واحدة، أو 99 دولارًا سنويًا، أو 9.9 دولارات شهريًا.",
          "النسخة المفتوحة 0.2.18 (13 ديسمبر 2026)، وPro 6.5.1 (30 ديسمبر 2026)."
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
        "label": "طريقة تثبيت OpenChatCut",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "النسخة المفتوحة وPro",
        "anchor": "editions-and-local-ai"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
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
          "هناك نسختان: نسخة مفتوحة المصدر مجانية برخصة AGPL (0.2.18)، ونسخة Pro احتكارية مدفوعة (6.5.1).",
          "النسخة المفتوحة المجانية: التثبيتات الجديدة تنسخ الصوت بـ Whisper محليًا افتراضيًا (ملاحظات الإصدار 0.2.18)، وتضيف Pro 22 نموذجًا دون اتصال.",
          "تكلّف Pro بعد تجربة 7 أيام 199 دولارًا مرة واحدة أو 99 دولارًا سنويًا أو 9.9 دولارات شهريًا، إضافة إلى رسوم النماذج.",
          "تغطي سياسة الخصوصية الموقع؛ وتذهب طلبات الذكاء الاصطناعي إلى المزوّد الذي تختاره وقد تتضمن وسائط.",
          "يذكر المشروع أنه غير مرتبط بشركة ChatCut, Inc."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يختبر PromptQuorum تطبيق OpenChatCut عمليًا. تستند هذه المراجعة إلى المستودع وملاحظات الإصدار والموقع والوثائق."
          }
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
        "note": "يضم الإصدار المفتوح 0.2.18 مثبّتات DMG لأجهزة ماك بمعالج Apple Silicon وإنتل، ومثبّت ويندوز x64، وملف AppImage للينكس x64؛ وبحسب README فإن حزم macOS لم تُوقَّع أو تُوثَّق بعد. تتوافر Pro 6.5.1 لـ macOS وويندوز فقط؛ وتذكر صفحة التنزيل أن مثبّتات macOS موثّقة وأن مثبّت ويندوز غير موقّع. تبدأ تجربة Pro عند أول تشغيل متصل بالإنترنت، ويُفتح Pro بتسجيل الدخول بحساب OpenChatCut."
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
            "OpenChatCut": "النسخة المفتوحة 0.2.18 (13 ديسمبر 2026)؛ Pro 6.5.1 (30 ديسمبر 2026)"
          },
          {
            "البند": "آخر تحديث",
            "OpenChatCut": "30 ديسمبر 2026 (أحدث إيداعات المستودع؛ وPro 6.5.1 في اليوم نفسه)"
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
            "OpenChatCut": "Whisper محلي؛ الوكيل عبر مزوّدك؛ Pro: 22 نموذجًا"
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
      "setup": {
        "id": "setup",
        "title": "طريقة تثبيت OpenChatCut",
        "content": [
          "**أقصر طريق للنسخة المفتوحة وفق README.**"
        ],
        "numberedItems": [
          "نزّل المثبّت المناسب لنظامك من [GitHub Releases](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18).",
          "في macOS وافق على تشغيل التطبيق أول مرة، لأن حزم النسخة المفتوحة غير موقّعة بعد.",
          "أضف مفتاح API لمزوّد النماذج في الإعدادات، أو سجّل الدخول باشتراك ChatGPT عبر أداة Codex CLI الرسمية.",
          "استورد مقاطعك ودعها تُنسخ صوتيًا؛ التثبيتات الجديدة تستخدم Whisper المحلي.",
          "اختياري: اربط Claude Code بالأمر claude mcp add --transport http openchatcut http://localhost:5199/api/external-mcp/mcp.",
          "صف التعديل في الدردشة ثم راجعه داخل المحرر."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**لا ينشر المشروع حدًا أدنى للذاكرة أو المعالج أو بطاقة الرسوميات؛ وهذه هي الشروط المذكورة.**"
        ],
        "items": [
          "**المثبّتات (0.2.18):** نحو 570 إلى 750 ميغابايت حسب النظام.",
          "**من الشيفرة المصدرية:** Node.js 24.x أو Docker Compose 2.24 فأحدث.",
          "**التصدير:** VideoToolbox على macOS وNVENC على أنظمة ويندوز المتوافقة، مع بديل برمجي.",
          "**Docker:** يعالج على المعالج المركزي فقط."
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "النسخة المفتوحة وPro: ما الذي يعمل وأين",
        "content": [
          "**تستطيع النسختان النسخ الصوتي على جهازك، أما حزمة النماذج الـ22 التي تعمل دون اتصال فتخص Pro.** تذكر [ملاحظات الإصدار 0.2.18](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) أن التثبيتات الجديدة تستخدم Whisper محليًا افتراضيًا، بينما لا تزال صفحة مقارنة النسخ تذكر نسخًا سحابيًا للنسخة المفتوحة."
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
            "النسخة المفتوحة": "نسخ صوتي محلي بـ Whisper",
            "Pro": "22 نموذجًا دون اتصال بعد التنزيل"
          },
          {
            "البند": "النسخ الصوتي",
            "النسخة المفتوحة": "Whisper محلي افتراضيًا (تثبيت جديد)",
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
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**تدقيق المونتاج:** اطلب من الوكيل فحص أخطاء العنوان وحجم الخط ومستوى الموسيقى، ثم وافق على كل تغيير.",
          "**إيجاد أبرز اللحظات:** انسخ حلقة بودكاست صوتيًا ثم اطلب ثلاثة مقاطع حول موضوع واحد.",
          "**التحكم من Codex أو Claude Code:** يعمل الوكيل الخارجي في جلسة مسودة توافق عليها داخل المحرر."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**فتح المحرر من جهاز آخر عبر HTTP عادي.** يطلب README استخدام localhost أو 127.0.0.1 أو HTTPS.",
          "**الوكيل لا يقرأ مجلدًا محليًا في جلسة المتصفح.** اضبط AGENT_IMPORT_ROOTS وأعد التشغيل.",
          "**توقع وجود خلفيتي Codex أو Claude Code داخل Docker.** يذكر README أن الحاوية لا تتضمنهما.",
          "**البقاء على إصدار قديم مع أخطاء Whisper المحلي.** أبلغ مستخدمون عنها في إصدارات سابقة ([المشكلة #120](https://github.com/0xsline/OpenChatCut/issues/120)) ونشر المطوّر إصلاحات لاحقًا، فحدّث أولًا."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**تغطي سياسة الخصوصية الموقع والحسابات، أما وجهة طلبات الذكاء الاصطناعي فتعتمد على المزوّد الذي تختاره.**"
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
            "a": "وفق المشروع لا يعتمد تحرير الخط الزمني والمشاريع المحلية على خدمات سحابية. وتنسخ التثبيتات الجديدة للإصدار المفتوح 0.2.18 الصوت بـ Whisper محليًا، وتشغّل Pro ‏22 نموذجًا منزّلًا دون اتصال. ولا يزال الوكيل يحتاج إلى مزوّد النماذج الذي تضبطه."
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
          "يناسبك OpenChatCut إن أردت محررًا مجانيًا ينسخ الصوت على جهازك ويترك وكيل ذكاء اصطناعي يعمل على خط زمني يبقى قابلًا للتحرير.",
          "تحقق قبل الاعتماد: نموذج لغة الوكيل من مزوّدك، وPro احتكارية وتتطلب حسابًا، ولا تذكر السياسة شركة أو بلدًا، ويقول المشروع إنه ما زال يتطور."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README على GitHub](https://github.com/0xsline/OpenChatCut) — الميزات وطرق التثبيت والرخصة.",
          "[الإصدار 0.2.18](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — الإصدار والمثبّتات وWhisper المحلي الافتراضي.",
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
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "title": "OpenChatCut 리뷰: 로컬 Whisper 무료 AI 영상편집기",
    "seoTitle": "OpenChatCut 리뷰: 로컬 Whisper 무료 AI 영상편집기",
    "intro": "OpenChatCut은 채팅 에이전트와 멀티트랙 타임라인을 갖춘 AI 영상 편집기로, 무료 오픈소스 에디션과 유료 Pro 에디션이 있습니다. 두 에디션의 차이, 로컬 AI, 가격, 개인정보를 다룹니다.",
    "metaDescription": "OpenChatCut 리뷰: 무료 AGPL 버전은 새 설치 시 로컬 Whisper 받아쓰기가 기본이며, AI 에이전트가 실제 타임라인을 편집합니다. 설치 방법, Pro 가격, 개인정보.",
    "twitterDescription": "OpenChatCut 리뷰: 로컬 Whisper 받아쓰기가 기본인 무료 AGPL 편집기. 에이전트가 타임라인을 편집하고 Pro는 오프라인 모델을 추가합니다.",
    "audience": "AI 에이전트가 실제 타임라인을 편집하길 원하는 영상 제작자와 개발자를 위한 도구로, 무료 오픈소스 에디션에서 로컬 Whisper 전사를 쓸 수 있습니다.",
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
    "leadAnswerBlock": "**OpenChatCut의 무료 오픈소스 버전은 기본으로 로컬 Whisper가 영상을 받아쓰고, AI 에이전트가 직접 수정할 수 있는 실제 멀티트랙 타임라인을 편집합니다.** README에 따르면 Claude Code나 Codex의 변경은 기본 수동 모드에서 초안으로 전달되며 편집기에서 승인합니다. 별도의 유료 Pro 에디션은 오프라인 모델 22개를 추가합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenChatCut은 로컬에서 실행되나요?",
        "answer": "프로젝트와 받아쓰기는 로컬에서 됩니다. 미디어는 기본적으로 로컬에 저장되고, 오픈소스 0.2.18을 새로 설치하면 로컬 Whisper로 받아씁니다. 에이전트의 언어 모델은 설정한 제공업체의 것이며, 프로젝트에 따르면 Pro는 내려받는 오프라인 모델 22개를 추가합니다.",
        "bullets": [
          "오픈소스: AGPL-3.0-or-later, 무료. Pro: 독점 소프트웨어, 7일 체험.",
          "2026년 12월 22일 기준 Pro 가격: 일시불 199달러, 연 99달러, 월 9.9달러.",
          "오픈소스 0.2.18(2026년 12월 13일), Pro 6.5.1(2026년 12월 30일)."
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
        "label": "OpenChatCut 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "오픈소스와 Pro",
        "anchor": "editions-and-local-ai"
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
          "에디션은 두 가지입니다. AGPL 무료 오픈소스(0.2.18)와 독점 유료 Pro(6.5.1)입니다.",
          "무료 오픈소스 버전: 새 설치는 로컬 Whisper 받아쓰기가 기본입니다(0.2.18 릴리스 노트). Pro는 오프라인 모델 22개를 추가합니다.",
          "Pro는 7일 체험 뒤 일시불 199달러, 연 99달러, 월 9.9달러이며 모델 사용료는 별도입니다.",
          "개인정보 처리방침은 웹사이트를 다루며, AI 요청은 선택한 제공업체로 가고 미디어가 포함될 수 있습니다.",
          "프로젝트는 ChatCut, Inc.와 무관하다고 밝힙니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 OpenChatCut을 직접 테스트하지 않았습니다. 이 리뷰는 저장소, 릴리스 노트, 웹사이트, 문서를 근거로 합니다."
          }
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
        "note": "오픈소스 0.2.18에는 Apple Silicon과 Intel Mac용 DMG 설치 파일, x64 Windows 설치 파일, x64 Linux AppImage가 있으며, README에 따르면 macOS 패키지는 아직 서명이나 공증이 되어 있지 않습니다. Pro 6.5.1은 macOS와 Windows용으로만 제공되며, 다운로드 페이지에 따르면 macOS 설치 파일은 공증되었고 Windows 설치 파일은 코드 서명이 없습니다. Pro 체험은 처음 온라인으로 실행할 때 시작되고, OpenChatCut 계정으로 로그인하면 Pro가 활성화됩니다."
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
            "OpenChatCut": "0.2.18 오픈소스(2026년 12월 13일), Pro 6.5.1(2026년 12월 30일)"
          },
          {
            "항목": "최근 업데이트",
            "OpenChatCut": "2026년 12월 30일(저장소 최신 커밋, Pro 6.5.1도 같은 날)"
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
            "OpenChatCut": "로컬 Whisper; 에이전트는 설정한 제공업체; Pro는 22개 모델"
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
      "setup": {
        "id": "setup",
        "title": "OpenChatCut 설치 방법",
        "content": [
          "**README를 따른 오픈소스 버전의 가장 짧은 순서입니다.**"
        ],
        "numberedItems": [
          "[GitHub Releases](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18)에서 운영체제에 맞는 설치 파일을 내려받습니다.",
          "macOS에서는 첫 실행 때 앱을 허용합니다. 오픈소스 패키지는 아직 서명이 없습니다.",
          "설정에 모델 제공업체의 API 키를 넣거나, 공식 Codex CLI를 통해 ChatGPT 구독으로 로그인합니다.",
          "영상을 가져와 받아쓰기를 실행합니다. 새 설치는 로컬 Whisper를 사용합니다.",
          "선택: claude mcp add --transport http openchatcut http://localhost:5199/api/external-mcp/mcp 로 Claude Code를 연결합니다.",
          "채팅으로 편집을 설명한 뒤 편집기에서 변경 사항을 확인합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**프로젝트는 최소 RAM, CPU, GPU를 공개하지 않습니다. 공개된 조건은 다음과 같습니다.**"
        ],
        "items": [
          "**설치 파일(0.2.18):** 시스템에 따라 약 570~750MB.",
          "**소스에서 실행:** Node.js 24.x 또는 Docker Compose 2.24 이상.",
          "**내보내기:** macOS는 VideoToolbox, 호환되는 Windows는 NVENC, 안 되면 소프트웨어 방식.",
          "**Docker:** CPU로만 렌더링합니다."
        ]
      },
      "details": {
        "id": "editions-and-local-ai",
        "title": "오픈소스와 Pro: 무엇이 어디서 실행되는가",
        "content": [
          "**두 에디션 모두 내 컴퓨터에서 받아쓸 수 있고, 22개 오프라인 모델 묶음은 Pro에 속합니다.** [0.2.18 릴리스 노트](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18)는 새 설치의 기본값이 로컬 Whisper라고 밝힙니다. 프로젝트의 에디션 비교 페이지에는 아직 오픈소스가 클라우드 받아쓰기라고 적혀 있습니다."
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
            "오픈소스": "로컬 Whisper 받아쓰기",
            "Pro": "내려받은 뒤 오프라인으로 쓰는 22개"
          },
          {
            "항목": "음성 기록",
            "오픈소스": "기본 로컬 Whisper(새 설치)",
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
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**편집본 교정:** 에이전트에게 제목 오타, 글자 크기, 음악 음량을 점검하게 하고 변경을 하나씩 승인합니다.",
          "**하이라이트 찾기:** 팟캐스트를 받아쓴 뒤 한 주제의 하이라이트 세 개를 요청합니다.",
          "**Codex나 Claude Code로 조작:** 외부 에이전트는 초안 세션에서 작업하고 편집기에서 승인해야 반영됩니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**다른 기기에서 일반 HTTP로 편집기를 여는 것.** README는 localhost, 127.0.0.1 또는 HTTPS를 사용하라고 합니다.",
          "**브라우저 세션에서 에이전트가 로컬 폴더를 읽지 못함.** AGENT_IMPORT_ROOTS를 설정하고 다시 시작합니다.",
          "**Docker에 Codex나 Claude Code 백엔드가 있다고 기대하는 것.** README에 따르면 컨테이너에는 없습니다.",
          "**옛 버전에서 로컬 Whisper 오류를 계속 겪는 것.** 이전 버전에서 사용자 보고가 있었고([이슈 #120](https://github.com/0xsline/OpenChatCut/issues/120)) 이후 버전에 수정이 배포됐으니 먼저 업데이트하세요."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보 처리방침은 웹사이트와 계정을 다루며, AI 요청이 가는 곳은 선택한 제공업체에 따라 달라집니다.**"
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
            "a": "프로젝트에 따르면 타임라인 편집과 로컬 프로젝트는 클라우드 서비스에 의존하지 않습니다. 오픈소스 0.2.18 새 설치는 로컬 Whisper로 받아쓰고, Pro는 내려받은 22개 모델을 오프라인으로 실행합니다. 에이전트에는 설정한 모델 제공업체가 여전히 필요합니다."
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
          "내 컴퓨터에서 받아쓰고, 계속 수정할 수 있는 타임라인에서 AI 에이전트가 작업하는 무료 편집기를 원한다면 OpenChatCut이 맞습니다.",
          "도입 전 확인: 에이전트의 언어 모델은 사용자의 제공업체에서 오고, Pro는 독점 소프트웨어이며 계정이 필요합니다. 처리방침에는 회사나 국가가 적혀 있지 않고, 프로젝트는 아직 발전 중이라고 밝힙니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/0xsline/OpenChatCut) — 기능, 설치 방법, 라이선스.",
          "[0.2.18 릴리스](https://github.com/0xsline/OpenChatCut/releases/tag/v0.2.18) — 버전, 설치 파일, 로컬 Whisper 기본값.",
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
  }
}
