// StenoAI review
// Slug: stenoai-review
// Facts read 2026-12-25 from stenoai.co (home, download, privacy, terms; robots.txt allows all), docs.stenoai.co (on-device processing, installation; robots.txt allows all),
// github.com/stenolabs/stenoai (README, LICENSE, release v0.9.1, issue 694). Not hands-on tested. No founder badge. Free; no price figures.
// Companion to: meetily-review, anarlog-review, minutes-review, openscribe-review

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: 'https://stenoai.co/',
    nugget: { angle: 'usage analytics are on by default', fact: 'The documentation says anonymous product-usage analytics are on by default and can be turned off in Settings → Advanced; the home page lists analytics as anonymous and switchable off.', sourceUrl: 'https://docs.stenoai.co/privacy/how-on-device-works', readDate: '2026-12-25' },
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "StenoAI Review: Usage Analytics Are On by Default",
    seoTitle: "StenoAI Review: Usage Analytics Are On by Default",
    intro: "StenoAI records meetings, transcribes them and writes notes with AI on your own computer by default. This review covers what the maker documents about the analytics setting, the alpha builds for Windows and Linux, what leaves your device and how it compares.",
    metaDescription: "StenoAI review: MIT meeting notes with local AI by default. Usage analytics start switched on, and Windows and Linux builds are unsigned alpha releases.",
    twitterDescription: "StenoAI review: open-source meeting notes with local AI. Usage analytics are on by default. Sources checked, not hands-on tested.",
    audience: "People who want meeting notes without a bot in the call and are willing to check the settings before recording anything confidential.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "stenoai review",
    targetKeywords: [
      "stenoai review",
      "stenoai",
      "steno meeting notes",
      "local ai meeting notes",
      "open source notetaker"
    ],
    current_models_mentioned: [
      "Gemma 4",
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**StenoAI is a free, open-source AI notepad that records meetings, transcribes them and summarizes them on your computer by default.** Per its documentation, anonymous usage analytics are also on by default until you switch them off. This review is based on the maker’s pages, not on hands-on testing.",
    quickAnswerTop: {
      "en": {
        "question": "Does StenoAI keep meetings on my computer?",
        "answer": "Yes in the default local setup, according to the maker: recordings, transcripts and summaries stay on the device. Optional cloud providers change that, and usage analytics are on until you turn them off.",
        "bullets": [
          "Free and MIT-licensed; the maker also names a paid Enterprise tier.",
          "Apple Silicon Macs are the main target; Windows and Linux builds are alpha.",
          "Usage analytics: Settings → Advanced, per the documentation."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get StenoAI",
        "anchor": "get-it"
      },
      {
        "label": "Before You Install StenoAI",
        "anchor": "before-you-install"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What StenoAI Does",
        "anchor": "what-is"
      },
      {
        "label": "What Leaves Your Computer",
        "anchor": "details"
      },
      {
        "label": "StenoAI vs. Alternatives",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "StenoAI turns a recorded conversation into a transcript and notes, with local AI unless you connect a cloud provider."
          },
          {
            "type": "plain-terms",
            "text": "It listens through your microphone and speakers, without joining the call as a bot, and a model on your machine writes the summary."
          }
        ],
        "items": [
          "Free and MIT-licensed, per the repository.",
          "Transcription with Parakeet or Whisper; summaries through a bundled Ollama.",
          "The analytics switch is the first setting to check.",
          "Version 0.9.1 was released on November 27, 2026.",
          "Windows and Linux builds are alpha and unsigned.",
          "A read-only MCP server lets AI apps read your meetings."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get StenoAI",
        "content": [
          "**Download the app from the maker’s website or from GitHub Releases.** The same app appears as StenoAI, Steno and StenographAI; setup downloads the models."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[stenoai.co](https://stenoai.co)"
          },
          {
            "Item": "Download",
            "Link": "[stenoai.co/download](https://stenoai.co/download/)"
          },
          {
            "Item": "GitHub Releases",
            "Link": "[v0.9.1](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)"
          },
          {
            "Item": "Source code",
            "Link": "[github.com/stenolabs/stenoai](https://github.com/stenolabs/stenoai)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[stenoai.co/privacy](https://stenoai.co/privacy/)"
          },
          {
            "Item": "License",
            "Link": "[MIT](https://github.com/stenolabs/stenoai/blob/main/LICENSE)"
          }
        ],
        "note": "Free under the MIT license. The maker names an optional paid Enterprise tier and says its pricing is not published yet. Checked December 25, 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install StenoAI",
        "content": "**Turn off usage analytics first if you want less network traffic from a local setup; update checks and model downloads still connect.**",
        "items": [
          "What the home page does not lead with: the [documentation](https://docs.stenoai.co/privacy/how-on-device-works) says anonymous usage analytics are on by default and can be turned off in Settings → Advanced.",
          "Known limit: the Windows and Linux builds are alpha and unsigned, and Intel Macs ended with version 0.3.8, per the [README](https://github.com/stenolabs/stenoai).",
          "Be careful: an open [user report](https://github.com/stenolabs/stenoai/issues/694) from December 2026 says some macOS recordings miss all system audio with no warning. PromptQuorum has not reproduced it, so check an early transcript.",
          "Alternatives: [Meetily](/power-local-llm/meetily-review), [Anarlog](/power-local-llm/anarlog-review) or [Minutes](/power-local-llm/minutes-review).",
          "What this page adds: platform limits, data flow and the analytics setting in one place."
        ],
        "note": "Read on December 25, 2026; PromptQuorum has not installed or tested StenoAI."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "StenoAI"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "StenoAI": "0.9.1, released November 27, 2026"
          },
          {
            "Attribute": "Last updated",
            "StenoAI": "December 25, 2026"
          },
          {
            "Attribute": "License",
            "StenoAI": "MIT, open source"
          },
          {
            "Attribute": "Platform",
            "StenoAI": "macOS 14.4+ (Apple Silicon); Windows and Linux alpha"
          },
          {
            "Attribute": "Languages",
            "StenoAI": "99 with Whisper, 25 live with Parakeet (maker)"
          },
          {
            "Attribute": "Real-time transcription",
            "StenoAI": "Yes, with Parakeet (maker)"
          },
          {
            "Attribute": "Speaker labels",
            "StenoAI": "Yes; individual speakers on macOS (maker)"
          },
          {
            "Attribute": "CPU-only use",
            "StenoAI": "Windows and Linux transcribe on the CPU (maker)"
          },
          {
            "Attribute": "Local API server",
            "StenoAI": "None documented; a read-only MCP server is bundled"
          },
          {
            "Attribute": "Price",
            "StenoAI": "Free; Enterprise tier separate"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What StenoAI Does",
        "content": [
          "**StenoAI records microphone and system audio, transcribes on the device and drafts a summary with a local model.** You can edit the notes, ask questions about past meetings and export them as Markdown.",
          "On Apple Silicon the maker documents Parakeet for live text in 25 European languages and Whisper for 99 languages after the recording stops. Summaries run through a bundled Ollama with a Gemma 4 model by default.",
          "The documentation gives 8 GB of RAM as the minimum, 16 GB for larger models and about 8 GB of free disk for the default models. PromptQuorum has not measured this.",
          "Connect gives Claude, Cursor, Claude Code and Codex read-only access to meetings. Actions can create follow-ups in tools such as Linear or Notion after approval; since 0.9.1 you can also choose Always allow for an app, which removes that step for it."
        ]
      },
      "details": {
        "id": "details",
        "title": "What Leaves Your Computer",
        "content": [
          "**According to the maker, meeting content stays on the device in the default local setup.** PromptQuorum did not inspect the network traffic."
        ],
        "columns": [
          "Function",
          "Where it runs"
        ],
        "rows": [
          {
            "Function": "Recording and transcription",
            "Where it runs": "On the device by default (maker)"
          },
          {
            "Function": "Summaries, default",
            "Where it runs": "Local Ollama model (maker)"
          },
          {
            "Function": "Cloud summaries, optional",
            "Where it runs": "Transcript and typed notes go to the provider, not audio (maker)"
          },
          {
            "Function": "Cloud transcription, optional",
            "Where it runs": "Audio goes to the provider you choose, after confirmation (maker)"
          },
          {
            "Function": "Usage analytics",
            "Where it runs": "On by default; event names, error types and an install ID (maker)"
          },
          {
            "Function": "Update checks and model downloads",
            "Where it runs": "Network requests to fetch releases and models (maker)"
          }
        ],
        "items": [
          "The [privacy policy](https://stenoai.co/privacy/) dated August 8, 2026 names Google Calendar, analytics and update checks as network connections and does not describe the optional cloud AI providers; the README and documentation do.",
          "Speaker identification across meetings creates a voice profile. It is off by default, and the maker says the profile stays on the device.",
          "Recording people is regulated differently by country. Get consent where required; this page is not legal advice."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "StenoAI vs. Alternatives",
        "content": [
          "These are meeting note tools in the directory. The maker of [OpenScribe](/power-local-llm/openscribe-review), a medical scribe, says its desktop path is derived from StenoAI."
        ],
        "columns": [
          "App",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "App": "StenoAI",
            "Pick it when": "You want bot-free notes on an Apple Silicon Mac",
            "Price": "Free"
          },
          {
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Pick it when": "You want an open-source meeting app with a Linux build",
            "Price": "Freemium"
          },
          {
            "App": "[Anarlog](/power-local-llm/anarlog-review)",
            "Pick it when": "You want an open-source notepad with optional cloud features",
            "Price": "Freemium"
          },
          {
            "App": "[Minutes](/power-local-llm/minutes-review)",
            "Pick it when": "You want a free tool that AI assistants can search",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is StenoAI free?",
            "a": "Yes. The app is MIT-licensed and the maker lists no usage caps. A separate Enterprise tier is paid, and cloud providers you connect bill you directly."
          },
          {
            "q": "Does StenoAI work offline?",
            "a": "According to the maker, yes after setup: recording, transcription, summaries and questions run offline in local mode. Model downloads, updates and connected services need a network."
          },
          {
            "q": "How do I turn off analytics?",
            "a": "The documentation says to use Settings → Advanced. The setup screen also asks about anonymous usage analytics."
          },
          {
            "q": "Does it run on Intel Macs?",
            "a": "Not in current versions. The maker says version 0.3.8 was the last to support Intel Macs."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "StenoAI’s case is a local default with open code, no meeting bot and documented links to AI tools.",
          "Weigh that against analytics that start switched on and against the alpha state of the Windows and Linux builds. PromptQuorum has not tested the app.",
          "Before a confidential meeting, switch analytics off if that matters to you, keep the summary model local and check that system audio was captured."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[stenoai.co: product overview and company footer](https://stenoai.co)",
          "[Download page: platforms](https://stenoai.co/download/)",
          "[Privacy policy](https://stenoai.co/privacy/)",
          "[Terms of service](https://stenoai.co/terms/)",
          "[How on-device processing works: analytics and cloud options](https://docs.stenoai.co/privacy/how-on-device-works)",
          "[Installation: requirements](https://docs.stenoai.co/getting-started/installation)",
          "[GitHub README: models, platforms, features](https://github.com/stenolabs/stenoai)",
          "[Release 0.9.1: date and assets](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)",
          "[Issue 694: user report on missing system audio](https://github.com/stenolabs/stenoai/issues/694)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local Voice and Audio AI Compared](/power-local-llm/local-llm-voice-audio-compared)",
          "[Local AI App Directory](/directory)"
        ]
      }
    },
  },
  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "StenoAI Review: Nutzungsstatistik ist ab Werk aktiv",
    seoTitle: "StenoAI Review: Nutzungsstatistik ist ab Werk aktiv",
    intro: "StenoAI nimmt Meetings auf, transkribiert sie und schreibt Notizen standardmäßig mit lokaler KI auf Ihrem Rechner. Dieser Beitrag zeigt, was der Hersteller zur Nutzungsstatistik, zu den Alpha-Versionen für Windows und Linux und zum Datenfluss dokumentiert.",
    metaDescription: "StenoAI Review: Meeting-Notizen unter MIT-Lizenz mit lokaler KI. Die Nutzungsstatistik ist anfangs eingeschaltet; Windows und Linux sind nur Alpha.",
    twitterDescription: "StenoAI Review: quelloffene Meeting-Notizen mit lokaler KI. Die Nutzungsstatistik ist ab Werk aktiv. Quellen geprüft, nicht selbst getestet.",
    audience: "Alle, die Meeting-Notizen ohne Bot im Gespräch wollen und vor vertraulichen Aufnahmen die Einstellungen prüfen.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "stenoai review",
    targetKeywords: [
      "stenoai review",
      "stenoai",
      "steno meeting notizen",
      "lokale ki meeting protokoll",
      "open source notetaker"
    ],
    current_models_mentioned: [
      "Gemma 4",
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**StenoAI ist ein kostenloser, quelloffener KI-Notizblock, der Meetings aufnimmt, transkribiert und standardmäßig auf Ihrem Rechner zusammenfasst.** Laut Dokumentation ist aber auch die anonyme Nutzungsstatistik ab Werk aktiv, bis Sie sie abschalten. Grundlage sind die Seiten des Herstellers, keine eigene Erprobung.",
    quickAnswerTop: {
      "de": {
        "question": "Bleiben Meetings bei StenoAI auf meinem Rechner?",
        "answer": "Laut Hersteller im lokalen Standardbetrieb ja: Aufnahmen, Transkripte und Zusammenfassungen bleiben auf dem Gerät. Optionale Cloud-Anbieter ändern das, und die Nutzungsstatistik läuft, bis Sie sie abschalten.",
        "bullets": [
          "Kostenlos und MIT-lizenziert; der Hersteller nennt zudem eine kostenpflichtige Enterprise-Stufe.",
          "Hauptziel sind Macs mit Apple Silicon; Windows und Linux sind im Alpha-Stadium.",
          "Nutzungsstatistik: laut Dokumentation unter Settings → Advanced."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "StenoAI herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Bevor Sie StenoAI installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was StenoAI macht",
        "anchor": "what-is"
      },
      {
        "label": "Was Ihren Rechner verlässt",
        "anchor": "details"
      },
      {
        "label": "StenoAI und Alternativen",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "StenoAI macht aus einem aufgenommenen Gespräch ein Transkript und Notizen, mit lokaler KI, solange Sie keinen Cloud-Anbieter verbinden."
          },
          {
            "type": "plain-terms",
            "text": "Die App hört über Mikrofon und Systemton mit, ohne als Bot am Call teilzunehmen, und ein Modell auf Ihrem Rechner schreibt die Zusammenfassung."
          }
        ],
        "items": [
          "Laut Repository kostenlos und MIT-lizenziert.",
          "Transkription mit Parakeet oder Whisper, Zusammenfassungen über ein mitgeliefertes Ollama.",
          "Die Nutzungsstatistik ist standardmäßig aktiv und lässt sich abschalten.",
          "Version 0.9.1 erschien am 27. November 2026.",
          "Die Versionen für Windows und Linux sind unsignierte Alphas.",
          "Ein MCP-Server mit reinem Lesezugriff öffnet Ihre Meetings für KI-Apps."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "StenoAI herunterladen",
        "content": [
          "**Laden Sie die App von der Website des Herstellers oder aus den GitHub Releases.** Sie tritt als StenoAI, Steno und StenographAI auf; bei der Einrichtung werden die Modelle geladen."
        ],
        "columns": [
          "Punkt",
          "Link"
        ],
        "rows": [
          {
            "Punkt": "Website",
            "Link": "[stenoai.co](https://stenoai.co)"
          },
          {
            "Punkt": "Download",
            "Link": "[stenoai.co/download](https://stenoai.co/download/)"
          },
          {
            "Punkt": "GitHub Releases",
            "Link": "[v0.9.1](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)"
          },
          {
            "Punkt": "Quellcode",
            "Link": "[github.com/stenolabs/stenoai](https://github.com/stenolabs/stenoai)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Link": "[stenoai.co/privacy](https://stenoai.co/privacy/)"
          },
          {
            "Punkt": "Lizenz",
            "Link": "[MIT](https://github.com/stenolabs/stenoai/blob/main/LICENSE)"
          }
        ],
        "note": "Kostenlos unter der MIT-Lizenz. Der Hersteller nennt eine optionale kostenpflichtige Enterprise-Stufe, deren Preise noch nicht veröffentlicht sind. Geprüft am 25. Dezember 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie StenoAI installieren",
        "content": "**Schalten Sie zuerst die Nutzungsstatistik ab, wenn ein lokales Setup weniger Netzwerkverkehr erzeugen soll; Update-Prüfungen und Modell-Downloads verbinden sich trotzdem.**",
        "items": [
          "Was die Startseite nicht voranstellt: Laut [Dokumentation](https://docs.stenoai.co/privacy/how-on-device-works) ist die anonyme Nutzungsstatistik ab Werk aktiv und unter Settings → Advanced abschaltbar.",
          "Bekannte Grenze: Die Versionen für Windows und Linux sind unsignierte Alphas, und Intel-Macs werden laut [README](https://github.com/stenolabs/stenoai) seit Version 0.3.8 nicht mehr bedient.",
          "Vorsicht: Ein offener [Nutzerbericht](https://github.com/stenolabs/stenoai/issues/694) vom Dezember 2026 schildert Aufnahmen unter macOS, denen ohne Warnung der gesamte Systemton fehlt. PromptQuorum hat das nicht nachgestellt; prüfen Sie ein frühes Transkript.",
          "Alternativen: [Meetily](/de/power-local-llm/meetily-review), [Anarlog](/de/power-local-llm/anarlog-review) oder [Minutes](/de/power-local-llm/minutes-review).",
          "Was diese Seite ergänzt: Plattformgrenzen, Datenfluss und die Statistik-Einstellung an einer Stelle."
        ],
        "note": "Gelesen am 25. Dezember 2026; PromptQuorum hat StenoAI nicht installiert oder getestet."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "StenoAI"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "StenoAI": "0.9.1, erschienen am 27. November 2026"
          },
          {
            "Merkmal": "Letztes Update",
            "StenoAI": "25. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "StenoAI": "MIT, quelloffen"
          },
          {
            "Merkmal": "Plattform",
            "StenoAI": "macOS 14.4+ (Apple Silicon); Windows und Linux als Alpha"
          },
          {
            "Merkmal": "Sprachen",
            "StenoAI": "99 mit Whisper, 25 live mit Parakeet (Hersteller)"
          },
          {
            "Merkmal": "Echtzeit-Transkription",
            "StenoAI": "Ja, mit Parakeet (Hersteller)"
          },
          {
            "Merkmal": "Sprecherkennzeichnung",
            "StenoAI": "Ja; einzelne Sprecher unter macOS (Hersteller)"
          },
          {
            "Merkmal": "Betrieb nur mit CPU",
            "StenoAI": "Windows und Linux transkribieren auf der CPU (Hersteller)"
          },
          {
            "Merkmal": "Lokaler API-Server",
            "StenoAI": "Keiner dokumentiert; ein MCP-Server mit Lesezugriff liegt bei"
          },
          {
            "Merkmal": "Preis",
            "StenoAI": "Kostenlos; Enterprise-Stufe separat"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was StenoAI macht",
        "content": [
          "**StenoAI nimmt Mikrofon und Systemton auf, transkribiert auf dem Gerät und entwirft mit einem lokalen Modell eine Zusammenfassung.** Sie können die Notizen bearbeiten, Fragen zu früheren Meetings stellen und alles als Markdown speichern.",
          "Auf Apple Silicon nennt der Hersteller Parakeet für Live-Text in 25 europäischen Sprachen, darunter Deutsch, und Whisper für 99 Sprachen nach Ende der Aufnahme. Zusammenfassungen laufen über ein mitgeliefertes Ollama, standardmäßig mit einem Gemma-4-Modell.",
          "Die Dokumentation nennt 8 GB RAM als Minimum, 16 GB für größere Modelle und rund 8 GB freien Speicher für die Standardmodelle. PromptQuorum hat das nicht gemessen.",
          "Connect gibt Claude, Cursor, Claude Code und Codex lesenden Zugriff auf Meetings. Actions legen nach Freigabe Aufgaben in Diensten wie Linear oder Notion an; seit 0.9.1 können Sie für eine App auch „Always allow“ wählen, womit diese Freigabe entfällt."
        ]
      },
      "details": {
        "id": "details",
        "title": "Was Ihren Rechner verlässt",
        "content": [
          "**Laut Hersteller bleiben die Meeting-Inhalte im lokalen Standardbetrieb auf dem Gerät.** PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        ],
        "columns": [
          "Funktion",
          "Ausführung"
        ],
        "rows": [
          {
            "Funktion": "Aufnahme und Transkription",
            "Ausführung": "Standardmäßig auf dem Gerät (Hersteller)"
          },
          {
            "Funktion": "Zusammenfassungen, Standard",
            "Ausführung": "Lokales Ollama-Modell (Hersteller)"
          },
          {
            "Funktion": "Cloud-Zusammenfassungen, optional",
            "Ausführung": "Transkript und getippte Notizen gehen an den Anbieter, kein Audio (Hersteller)"
          },
          {
            "Funktion": "Cloud-Transkription, optional",
            "Ausführung": "Audio geht nach Bestätigung an den gewählten Anbieter (Hersteller)"
          },
          {
            "Funktion": "Nutzungsstatistik",
            "Ausführung": "Ab Werk aktiv; Ereignisnamen, Fehlertypen und eine Installations-ID (Hersteller)"
          },
          {
            "Funktion": "Update-Prüfung und Modell-Downloads",
            "Ausführung": "Netzwerkzugriffe für Versionen und Modelle (Hersteller)"
          }
        ],
        "items": [
          "Die [Datenschutzerklärung](https://stenoai.co/privacy/) vom 8. August 2026 nennt Google Kalender, Statistik und Update-Prüfungen als Netzwerkverbindungen und beschreibt die optionalen Cloud-KI-Anbieter nicht; README und Dokumentation tun das.",
          "Die Sprechererkennung über Meetings hinweg legt ein Stimmprofil an. Sie ist standardmäßig aus, und laut Hersteller bleibt das Profil auf dem Gerät.",
          "Das Aufzeichnen von Personen ist je nach Land unterschiedlich geregelt. Holen Sie nötige Einwilligungen ein; diese Seite ist keine Rechtsberatung."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "StenoAI und Alternativen",
        "content": [
          "Diese Meeting-Notiz-Tools stehen im Verzeichnis. Der Hersteller von [OpenScribe](/de/power-local-llm/openscribe-review), einem medizinischen Scribe, gibt an, dass dessen Desktop-Variante von StenoAI abgeleitet ist."
        ],
        "columns": [
          "App",
          "Die richtige Wahl, wenn",
          "Preis"
        ],
        "rows": [
          {
            "App": "StenoAI",
            "Die richtige Wahl, wenn": "Sie Notizen ohne Bot auf einem Mac mit Apple Silicon wollen",
            "Preis": "Kostenlos"
          },
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Die richtige Wahl, wenn": "Sie eine quelloffene Meeting-App mit Linux-Version wollen",
            "Preis": "Freemium"
          },
          {
            "App": "[Anarlog](/de/power-local-llm/anarlog-review)",
            "Die richtige Wahl, wenn": "Sie einen quelloffenen Notizblock mit optionalen Cloud-Funktionen wollen",
            "Preis": "Freemium"
          },
          {
            "App": "[Minutes](/de/power-local-llm/minutes-review)",
            "Die richtige Wahl, wenn": "Sie ein kostenloses Tool wollen, das KI-Assistenten durchsuchen können",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist StenoAI kostenlos?",
            "a": "Ja. Die App steht unter der MIT-Lizenz, und der Hersteller nennt keine Nutzungsgrenzen. Eine separate Enterprise-Stufe ist kostenpflichtig; verbundene Cloud-Anbieter rechnen direkt mit Ihnen ab."
          },
          {
            "q": "Funktioniert StenoAI offline?",
            "a": "Laut Hersteller nach der Einrichtung ja: Aufnahme, Transkription, Zusammenfassung und Fragen laufen im lokalen Modus offline. Modell-Downloads, Updates und verbundene Dienste brauchen ein Netz."
          },
          {
            "q": "Wie schalte ich die Statistik ab?",
            "a": "Laut Dokumentation unter Settings → Advanced. Auch bei der Einrichtung wird nach der anonymen Nutzungsstatistik gefragt."
          },
          {
            "q": "Läuft es auf Intel-Macs?",
            "a": "Nicht in aktuellen Versionen. Laut Hersteller war 0.3.8 die letzte Version mit Unterstützung für Intel-Macs."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Für StenoAI sprechen der lokale Standardbetrieb, offener Code, der Verzicht auf einen Meeting-Bot und dokumentierte Anbindungen an KI-Tools.",
          "Dagegen stehen die ab Werk aktive Statistik und das Alpha-Stadium unter Windows und Linux. PromptQuorum hat die App nicht getestet.",
          "Schalten Sie vor vertraulichen Meetings bei Bedarf die Statistik ab, lassen Sie das Zusammenfassungsmodell lokal und prüfen Sie, ob der Systemton erfasst wurde."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[stenoai.co: Produktübersicht und Firmenangabe](https://stenoai.co)",
          "[Download-Seite: Plattformen](https://stenoai.co/download/)",
          "[Datenschutzerklärung](https://stenoai.co/privacy/)",
          "[Nutzungsbedingungen](https://stenoai.co/terms/)",
          "[Verarbeitung auf dem Gerät: Statistik und Cloud-Optionen](https://docs.stenoai.co/privacy/how-on-device-works)",
          "[Installation: Anforderungen](https://docs.stenoai.co/getting-started/installation)",
          "[GitHub-README: Modelle, Plattformen, Funktionen](https://github.com/stenolabs/stenoai)",
          "[Release 0.9.1: Datum und Dateien](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)",
          "[Issue 694: Nutzerbericht zu fehlendem Systemton](https://github.com/stenolabs/stenoai/issues/694)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Lokale Voice- und Audio-KI im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    },
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "StenoAI Review : statistiques d’usage actives d’office",
    seoTitle: "StenoAI Review : statistiques d’usage actives d’office",
    intro: "StenoAI enregistre les réunions, les transcrit et rédige des notes, par défaut avec une IA locale sur votre ordinateur. Voici ce que l’éditeur documente sur les statistiques d’usage, les versions alpha pour Windows et Linux et les données qui sortent de l’appareil.",
    metaDescription: "StenoAI Review : notes de réunion sous licence MIT avec IA locale. Les statistiques d’usage sont activées au départ ; Windows et Linux en alpha.",
    twitterDescription: "StenoAI Review : notes de réunion open source avec IA locale. Statistiques d’usage actives d’office. Sources vérifiées, non testé.",
    audience: "Les personnes qui veulent des notes de réunion sans bot dans l’appel et vérifient les réglages avant d’enregistrer des échanges confidentiels.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "stenoai review",
    targetKeywords: [
      "stenoai review",
      "stenoai",
      "notes de réunion steno",
      "ia locale compte rendu",
      "prise de notes open source"
    ],
    current_models_mentioned: [
      "Gemma 4",
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**StenoAI est un bloc-notes IA gratuit et open source qui enregistre, transcrit et résume les réunions sur votre ordinateur par défaut.** Selon sa documentation, les statistiques d’usage anonymes sont elles aussi actives tant que vous ne les coupez pas. Cette fiche repose sur les pages de l’éditeur, sans essai de notre part.",
    quickAnswerTop: {
      "fr": {
        "question": "StenoAI garde-t-il les réunions sur mon ordinateur ?",
        "answer": "Oui dans la configuration locale par défaut, selon l’éditeur : enregistrements, transcriptions et résumés restent sur l’appareil. Des fournisseurs cloud optionnels changent cela, et les statistiques d’usage restent actives jusqu’à désactivation.",
        "bullets": [
          "Gratuit sous licence MIT ; l’éditeur annonce aussi une offre Enterprise payante.",
          "Cible principale : les Mac Apple Silicon ; Windows et Linux sont en alpha.",
          "Statistiques d’usage : Settings → Advanced, selon la documentation."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir StenoAI",
        "anchor": "get-it"
      },
      {
        "label": "Avant d’installer StenoAI",
        "anchor": "before-you-install"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait StenoAI",
        "anchor": "what-is"
      },
      {
        "label": "Ce qui quitte votre ordinateur",
        "anchor": "details"
      },
      {
        "label": "StenoAI et ses alternatives",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "StenoAI transforme une conversation enregistrée en transcription et en notes, avec une IA locale tant que vous ne connectez aucun fournisseur cloud."
          },
          {
            "type": "plain-terms",
            "text": "Il écoute le micro et le son du système sans rejoindre l’appel comme un bot, et un modèle sur votre machine rédige le résumé."
          }
        ],
        "items": [
          "Gratuit et sous licence MIT, d’après le dépôt.",
          "Transcription avec Parakeet ou Whisper ; résumés via un Ollama intégré.",
          "Les statistiques d’usage sont actives par défaut et désactivables.",
          "La version 0.9.1 est sortie le 27 novembre 2026.",
          "Les versions Windows et Linux sont des alphas non signées.",
          "Un serveur MCP en lecture seule ouvre vos réunions aux applications IA."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir StenoAI",
        "content": [
          "**Téléchargez l’application sur le site de l’éditeur ou dans les GitHub Releases.** Elle apparaît sous les noms StenoAI, Steno et StenographAI ; l’installation télécharge les modèles."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[stenoai.co](https://stenoai.co)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[stenoai.co/download](https://stenoai.co/download/)"
          },
          {
            "Élément": "GitHub Releases",
            "Lien": "[v0.9.1](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)"
          },
          {
            "Élément": "Code source",
            "Lien": "[github.com/stenolabs/stenoai](https://github.com/stenolabs/stenoai)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[stenoai.co/privacy](https://stenoai.co/privacy/)"
          },
          {
            "Élément": "Licence",
            "Lien": "[MIT](https://github.com/stenolabs/stenoai/blob/main/LICENSE)"
          }
        ],
        "note": "Gratuit sous licence MIT. L’éditeur mentionne une offre Enterprise payante en option, aux tarifs non encore publiés. Vérifié le 25 décembre 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer StenoAI",
        "content": "**Désactivez d’abord les statistiques d’usage pour réduire le trafic réseau d’une configuration locale ; mises à jour et téléchargements de modèles se connectent quand même.**",
        "items": [
          "Ce que la page d’accueil ne met pas en avant : la [documentation](https://docs.stenoai.co/privacy/how-on-device-works) indique que les statistiques d’usage anonymes sont actives par défaut et désactivables dans Settings → Advanced.",
          "Limite connue : les versions Windows et Linux sont des alphas non signées, et les Mac Intel s’arrêtent à la version 0.3.8, selon le [README](https://github.com/stenolabs/stenoai).",
          "Prudence : un [signalement d’utilisateur](https://github.com/stenolabs/stenoai/issues/694) ouvert en décembre 2026 décrit des enregistrements macOS sans aucun son système et sans alerte. PromptQuorum ne l’a pas reproduit ; contrôlez une première transcription.",
          "Alternatives : [Meetily](/fr/power-local-llm/meetily-review), [Anarlog](/fr/power-local-llm/anarlog-review) ou [Minutes](/fr/power-local-llm/minutes-review).",
          "Ce que cette page ajoute : limites par plateforme, flux de données et réglage des statistiques au même endroit."
        ],
        "note": "Consulté le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé StenoAI."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "StenoAI"
        ],
        "rows": [
          {
            "Critère": "Version",
            "StenoAI": "0.9.1, sortie le 27 novembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "StenoAI": "25 décembre 2026"
          },
          {
            "Critère": "Licence",
            "StenoAI": "MIT, open source"
          },
          {
            "Critère": "Plateforme",
            "StenoAI": "macOS 14.4+ (Apple Silicon) ; Windows et Linux en alpha"
          },
          {
            "Critère": "Langues",
            "StenoAI": "99 avec Whisper, 25 en direct avec Parakeet (éditeur)"
          },
          {
            "Critère": "Transcription en temps réel",
            "StenoAI": "Oui, avec Parakeet (éditeur)"
          },
          {
            "Critère": "Identification des intervenants",
            "StenoAI": "Oui ; intervenants distincts sur macOS (éditeur)"
          },
          {
            "Critère": "Usage sur CPU seul",
            "StenoAI": "Windows et Linux transcrivent sur le CPU (éditeur)"
          },
          {
            "Critère": "Serveur d’API local",
            "StenoAI": "Aucun documenté ; un serveur MCP en lecture seule est fourni"
          },
          {
            "Critère": "Prix",
            "StenoAI": "Gratuit ; offre Enterprise à part"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait StenoAI",
        "content": [
          "**StenoAI enregistre le micro et le son système, transcrit sur l’appareil et rédige un résumé avec un modèle local.** Vous pouvez modifier les notes, interroger les réunions passées et les exporter en Markdown.",
          "Sur Apple Silicon, l’éditeur cite Parakeet pour le texte en direct dans 25 langues européennes, dont le français, et Whisper pour 99 langues après l’arrêt de l’enregistrement. Les résumés passent par un Ollama intégré, avec un modèle Gemma 4 par défaut.",
          "La documentation indique 8 Go de RAM au minimum, 16 Go pour les grands modèles et environ 8 Go de disque libre pour les modèles par défaut. PromptQuorum ne l’a pas mesuré.",
          "Connect donne à Claude, Cursor, Claude Code et Codex un accès en lecture aux réunions. Actions crée des suivis dans des outils comme Linear ou Notion après validation ; depuis la 0.9.1, l’option Always allow supprime cette étape pour une application."
        ]
      },
      "details": {
        "id": "details",
        "title": "Ce qui quitte votre ordinateur",
        "content": [
          "**Selon l’éditeur, le contenu des réunions reste sur l’appareil dans la configuration locale par défaut.** PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "columns": [
          "Fonction",
          "Exécution"
        ],
        "rows": [
          {
            "Fonction": "Enregistrement et transcription",
            "Exécution": "Sur l’appareil par défaut (éditeur)"
          },
          {
            "Fonction": "Résumés par défaut",
            "Exécution": "Modèle Ollama local (éditeur)"
          },
          {
            "Fonction": "Résumés cloud, en option",
            "Exécution": "La transcription et les notes saisies vont au fournisseur, pas l’audio (éditeur)"
          },
          {
            "Fonction": "Transcription cloud, en option",
            "Exécution": "L’audio va au fournisseur choisi, après confirmation (éditeur)"
          },
          {
            "Fonction": "Statistiques d’usage",
            "Exécution": "Actives par défaut ; noms d’événements, types d’erreurs et identifiant d’installation (éditeur)"
          },
          {
            "Fonction": "Mises à jour et modèles",
            "Exécution": "Requêtes réseau pour les versions et les modèles (éditeur)"
          }
        ],
        "items": [
          "La [politique de confidentialité](https://stenoai.co/privacy/) du 8 août 2026 cite Google Agenda, les statistiques et la recherche de mises à jour comme connexions réseau, sans décrire les fournisseurs d’IA cloud optionnels ; le README et la documentation le font.",
          "La reconnaissance des intervenants d’une réunion à l’autre crée un profil vocal. Elle est désactivée par défaut et, selon l’éditeur, le profil reste sur l’appareil.",
          "L’enregistrement de personnes est encadré différemment selon les pays. Recueillez le consentement requis ; cette page n’est pas un avis juridique."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "StenoAI et ses alternatives",
        "content": [
          "Ces outils de notes de réunion figurent dans l’annuaire. L’éditeur d’[OpenScribe](/fr/power-local-llm/openscribe-review), un scribe médical, indique que sa version de bureau dérive de StenoAI."
        ],
        "columns": [
          "Application",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Application": "StenoAI",
            "À choisir si": "Vous voulez des notes sans bot sur un Mac Apple Silicon",
            "Prix": "Gratuit"
          },
          {
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "À choisir si": "Vous voulez une application de réunion open source avec version Linux",
            "Prix": "Freemium"
          },
          {
            "Application": "[Anarlog](/fr/power-local-llm/anarlog-review)",
            "À choisir si": "Vous voulez un bloc-notes open source avec fonctions cloud optionnelles",
            "Prix": "Freemium"
          },
          {
            "Application": "[Minutes](/fr/power-local-llm/minutes-review)",
            "À choisir si": "Vous voulez un outil gratuit que les assistants IA peuvent interroger",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "StenoAI est-il gratuit ?",
            "a": "Oui. L’application est sous licence MIT et l’éditeur n’annonce aucun plafond d’usage. Une offre Enterprise distincte est payante, et les fournisseurs cloud connectés vous facturent directement."
          },
          {
            "q": "StenoAI fonctionne-t-il hors ligne ?",
            "a": "Selon l’éditeur, oui après l’installation : enregistrement, transcription, résumés et questions fonctionnent hors ligne en mode local. Les modèles, mises à jour et services connectés exigent le réseau."
          },
          {
            "q": "Comment couper les statistiques ?",
            "a": "La documentation renvoie à Settings → Advanced. L’écran d’installation pose aussi la question des statistiques anonymes."
          },
          {
            "q": "Fonctionne-t-il sur un Mac Intel ?",
            "a": "Pas dans les versions actuelles. Selon l’éditeur, la 0.3.8 était la dernière à prendre en charge les Mac Intel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Les atouts de StenoAI : un fonctionnement local par défaut, un code ouvert, aucun bot en réunion et des liaisons documentées avec des outils d’IA.",
          "En face : des statistiques actives dès le départ et des versions Windows et Linux encore en alpha. PromptQuorum n’a pas testé l’application.",
          "Avant une réunion confidentielle, coupez les statistiques si cela compte pour vous, gardez un modèle de résumé local et vérifiez que le son système a bien été capté."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[stenoai.co : présentation et mention de la société](https://stenoai.co)",
          "[Page de téléchargement : plateformes](https://stenoai.co/download/)",
          "[Politique de confidentialité](https://stenoai.co/privacy/)",
          "[Conditions d’utilisation](https://stenoai.co/terms/)",
          "[Traitement sur l’appareil : statistiques et options cloud](https://docs.stenoai.co/privacy/how-on-device-works)",
          "[Installation : configuration requise](https://docs.stenoai.co/getting-started/installation)",
          "[README GitHub : modèles, plateformes, fonctions](https://github.com/stenolabs/stenoai)",
          "[Version 0.9.1 : date et fichiers](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)",
          "[Issue 694 : signalement sur le son système manquant](https://github.com/stenolabs/stenoai/issues/694)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Comparatif des IA vocales et audio locales](/fr/power-local-llm/local-llm-voice-audio-compared)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    },
  },
  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "StenoAI Review: la analítica de uso viene activada",
    seoTitle: "StenoAI Review: la analítica de uso viene activada",
    intro: "StenoAI graba reuniones, las transcribe y redacta notas, por defecto con IA local en tu ordenador. Aquí verás lo que documenta el fabricante sobre la analítica de uso, las versiones alfa para Windows y Linux y los datos que salen de tu equipo.",
    metaDescription: "StenoAI Review: notas de reuniones con licencia MIT e IA local por defecto. La analítica de uso viene activada; Windows y Linux siguen en fase alfa.",
    twitterDescription: "StenoAI Review: notas de reuniones de código abierto con IA local. La analítica de uso viene activada. Fuentes revisadas, sin pruebas propias.",
    audience: "Quien quiera notas de reuniones sin un bot en la llamada y revise los ajustes antes de grabar algo confidencial.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "stenoai review",
    targetKeywords: [
      "stenoai review",
      "stenoai",
      "notas de reuniones steno",
      "ia local actas de reuniones",
      "notetaker código abierto"
    ],
    current_models_mentioned: [
      "Gemma 4",
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**StenoAI es un bloc de notas con IA, gratuito y de código abierto, que graba, transcribe y resume reuniones en tu ordenador por defecto.** Según su documentación, la analítica de uso anónima también viene activada hasta que la apagas. Esta ficha se basa en las páginas del fabricante, no en pruebas propias.",
    quickAnswerTop: {
      "es": {
        "question": "¿StenoAI guarda las reuniones en mi ordenador?",
        "answer": "Sí en la configuración local predeterminada, según el fabricante: grabaciones, transcripciones y resúmenes se quedan en el equipo. Los proveedores en la nube opcionales cambian esto, y la analítica de uso sigue activa hasta que la desactivas.",
        "bullets": [
          "Gratis y con licencia MIT; el fabricante anuncia además un nivel Enterprise de pago.",
          "El objetivo principal son los Mac con Apple Silicon; Windows y Linux están en alfa.",
          "Analítica de uso: Settings → Advanced, según la documentación."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descargar StenoAI",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar StenoAI",
        "anchor": "before-you-install"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace StenoAI",
        "anchor": "what-is"
      },
      {
        "label": "Qué sale de tu ordenador",
        "anchor": "details"
      },
      {
        "label": "StenoAI frente a las alternativas",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "StenoAI convierte una conversación grabada en transcripción y notas, con IA local mientras no conectes un proveedor en la nube."
          },
          {
            "type": "plain-terms",
            "text": "Escucha por el micrófono y el audio del sistema sin entrar en la llamada como bot, y un modelo de tu equipo escribe el resumen."
          }
        ],
        "items": [
          "Gratis y con licencia MIT, según el repositorio.",
          "Transcripción con Parakeet o Whisper; resúmenes mediante un Ollama incluido.",
          "La analítica de uso viene activada y se puede apagar.",
          "La versión 0.9.1 salió el 27 de noviembre de 2026.",
          "Las versiones para Windows y Linux son alfas sin firmar.",
          "Un servidor MCP de solo lectura abre tus reuniones a apps de IA."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar StenoAI",
        "content": [
          "**Descarga la app desde la web del fabricante o desde GitHub Releases.** Aparece como StenoAI, Steno y StenographAI; la configuración descarga los modelos."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[stenoai.co](https://stenoai.co)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[stenoai.co/download](https://stenoai.co/download/)"
          },
          {
            "Elemento": "GitHub Releases",
            "Enlace": "[v0.9.1](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[github.com/stenolabs/stenoai](https://github.com/stenolabs/stenoai)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[stenoai.co/privacy](https://stenoai.co/privacy/)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[MIT](https://github.com/stenolabs/stenoai/blob/main/LICENSE)"
          }
        ],
        "note": "Gratis con licencia MIT. El fabricante menciona un nivel Enterprise opcional de pago cuyos precios aún no ha publicado. Consultado el 25 de diciembre de 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar StenoAI",
        "content": "**Desactiva primero la analítica de uso si quieres menos tráfico de red en una configuración local; las actualizaciones y descargas de modelos siguen conectándose.**",
        "items": [
          "Lo que la portada no destaca: la [documentación](https://docs.stenoai.co/privacy/how-on-device-works) dice que la analítica de uso anónima viene activada y se apaga en Settings → Advanced.",
          "Límite conocido: las versiones para Windows y Linux son alfas sin firmar, y los Mac Intel se quedaron en la versión 0.3.8, según el [README](https://github.com/stenolabs/stenoai).",
          "Cuidado: un [informe de un usuario](https://github.com/stenolabs/stenoai/issues/694) abierto en diciembre de 2026 describe grabaciones en macOS sin nada del audio del sistema y sin aviso. PromptQuorum no lo ha reproducido; revisa una primera transcripción.",
          "Alternativas: [Meetily](/es/power-local-llm/meetily-review), [Anarlog](/es/power-local-llm/anarlog-review) o [Minutes](/es/power-local-llm/minutes-review).",
          "Lo que añade esta página: límites por plataforma, flujo de datos y el ajuste de analítica en un solo sitio."
        ],
        "note": "Consultado el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado StenoAI."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "StenoAI"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "StenoAI": "0.9.1, publicada el 27 de noviembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "StenoAI": "25 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "StenoAI": "MIT, código abierto"
          },
          {
            "Atributo": "Plataforma",
            "StenoAI": "macOS 14.4+ (Apple Silicon); Windows y Linux en alfa"
          },
          {
            "Atributo": "Idiomas",
            "StenoAI": "99 con Whisper, 25 en directo con Parakeet (fabricante)"
          },
          {
            "Atributo": "Transcripción en tiempo real",
            "StenoAI": "Sí, con Parakeet (fabricante)"
          },
          {
            "Atributo": "Identificación de hablantes",
            "StenoAI": "Sí; hablantes individuales en macOS (fabricante)"
          },
          {
            "Atributo": "Uso solo con CPU",
            "StenoAI": "Windows y Linux transcriben en la CPU (fabricante)"
          },
          {
            "Atributo": "Servidor API local",
            "StenoAI": "Ninguno documentado; incluye un servidor MCP de solo lectura"
          },
          {
            "Atributo": "Precio",
            "StenoAI": "Gratis; nivel Enterprise aparte"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace StenoAI",
        "content": [
          "**StenoAI graba micrófono y audio del sistema, transcribe en el equipo y redacta un resumen con un modelo local.** Puedes editar las notas, preguntar sobre reuniones anteriores y exportarlas en Markdown.",
          "En Apple Silicon, el fabricante indica Parakeet para texto en directo en 25 idiomas europeos, entre ellos el español, y Whisper para 99 idiomas al terminar la grabación. Los resúmenes usan un Ollama incluido, con un modelo Gemma 4 por defecto.",
          "La documentación da 8 GB de RAM como mínimo, 16 GB para modelos mayores y unos 8 GB de disco libre para los modelos predeterminados. PromptQuorum no lo ha medido.",
          "Connect da a Claude, Cursor, Claude Code y Codex acceso de lectura a las reuniones. Actions crea tareas en herramientas como Linear o Notion tras tu aprobación; desde la 0.9.1 puedes elegir Always allow para una app y saltarte ese paso."
        ]
      },
      "details": {
        "id": "details",
        "title": "Qué sale de tu ordenador",
        "content": [
          "**Según el fabricante, el contenido de las reuniones se queda en el equipo en la configuración local predeterminada.** PromptQuorum no inspeccionó el tráfico de red."
        ],
        "columns": [
          "Función",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Función": "Grabación y transcripción",
            "Dónde se ejecuta": "En el equipo por defecto (fabricante)"
          },
          {
            "Función": "Resúmenes por defecto",
            "Dónde se ejecuta": "Modelo local de Ollama (fabricante)"
          },
          {
            "Función": "Resúmenes en la nube, opcional",
            "Dónde se ejecuta": "La transcripción y las notas escritas van al proveedor, no el audio (fabricante)"
          },
          {
            "Función": "Transcripción en la nube, opcional",
            "Dónde se ejecuta": "El audio va al proveedor elegido, tras confirmarlo (fabricante)"
          },
          {
            "Función": "Analítica de uso",
            "Dónde se ejecuta": "Activada por defecto; nombres de eventos, tipos de error e ID de instalación (fabricante)"
          },
          {
            "Función": "Actualizaciones y modelos",
            "Dónde se ejecuta": "Peticiones de red para versiones y modelos (fabricante)"
          }
        ],
        "items": [
          "La [política de privacidad](https://stenoai.co/privacy/) del 8 de agosto de 2026 nombra Google Calendar, la analítica y la búsqueda de actualizaciones como conexiones de red y no describe los proveedores de IA en la nube opcionales; el README y la documentación sí.",
          "La identificación de hablantes entre reuniones crea un perfil de voz. Viene desactivada y, según el fabricante, el perfil se queda en el equipo.",
          "Grabar a personas se regula de forma distinta en cada país. Pide el consentimiento necesario; esta página no es asesoramiento legal."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "StenoAI frente a las alternativas",
        "content": [
          "Estas herramientas de notas de reuniones están en el directorio. El fabricante de [OpenScribe](/es/power-local-llm/openscribe-review), un escriba médico, dice que su versión de escritorio deriva de StenoAI."
        ],
        "columns": [
          "Aplicación",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Aplicación": "StenoAI",
            "Elígela si": "Quieres notas sin bot en un Mac con Apple Silicon",
            "Precio": "Gratis"
          },
          {
            "Aplicación": "[Meetily](/es/power-local-llm/meetily-review)",
            "Elígela si": "Quieres una app de reuniones de código abierto con versión para Linux",
            "Precio": "Freemium"
          },
          {
            "Aplicación": "[Anarlog](/es/power-local-llm/anarlog-review)",
            "Elígela si": "Quieres un bloc de notas de código abierto con funciones en la nube opcionales",
            "Precio": "Freemium"
          },
          {
            "Aplicación": "[Minutes](/es/power-local-llm/minutes-review)",
            "Elígela si": "Quieres una herramienta gratuita que los asistentes de IA puedan consultar",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿StenoAI es gratis?",
            "a": "Sí. La app tiene licencia MIT y el fabricante no indica límites de uso. Hay un nivel Enterprise de pago aparte, y los proveedores en la nube que conectes te cobran directamente."
          },
          {
            "q": "¿StenoAI funciona sin conexión?",
            "a": "Según el fabricante, sí tras la configuración: grabación, transcripción, resúmenes y preguntas funcionan sin red en modo local. Los modelos, las actualizaciones y los servicios conectados la necesitan."
          },
          {
            "q": "¿Cómo desactivo la analítica?",
            "a": "La documentación indica Settings → Advanced. La pantalla de configuración también pregunta por la analítica anónima."
          },
          {
            "q": "¿Funciona en Mac con Intel?",
            "a": "No en las versiones actuales. Según el fabricante, la 0.3.8 fue la última compatible con Mac Intel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "A favor de StenoAI: funcionamiento local por defecto, código abierto, sin bot en la reunión y conexiones documentadas con herramientas de IA.",
          "En contra: analítica activada de entrada y versiones para Windows y Linux aún en alfa. PromptQuorum no ha probado la app.",
          "Antes de una reunión confidencial, apaga la analítica si te importa, mantén local el modelo de resumen y comprueba que se capturó el audio del sistema."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[stenoai.co: descripción del producto y datos de la empresa](https://stenoai.co)",
          "[Página de descarga: plataformas](https://stenoai.co/download/)",
          "[Política de privacidad](https://stenoai.co/privacy/)",
          "[Condiciones del servicio](https://stenoai.co/terms/)",
          "[Procesamiento en el equipo: analítica y opciones en la nube](https://docs.stenoai.co/privacy/how-on-device-works)",
          "[Instalación: requisitos](https://docs.stenoai.co/getting-started/installation)",
          "[README de GitHub: modelos, plataformas, funciones](https://github.com/stenolabs/stenoai)",
          "[Versión 0.9.1: fecha y archivos](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)",
          "[Issue 694: informe sobre audio del sistema ausente](https://github.com/stenolabs/stenoai/issues/694)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Comparativa de IA local de voz y audio](/es/power-local-llm/local-llm-voice-audio-compared)",
          "[Directorio de apps de IA local](/es/directory)"
        ]
      }
    },
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "StenoAI Review: estatísticas de uso vêm ativadas",
    seoTitle: "StenoAI Review: estatísticas de uso vêm ativadas",
    intro: "O StenoAI grava reuniões, transcreve e escreve notas, por padrão com IA local no seu computador. Veja o que o fabricante documenta sobre as estatísticas de uso, as versões alfa para Windows e Linux e os dados que saem do seu aparelho.",
    metaDescription: "StenoAI Review: notas de reunião com licença MIT e IA local por padrão. As estatísticas de uso vêm ativadas; Windows e Linux ainda em fase alfa.",
    twitterDescription: "StenoAI Review: notas de reunião de código aberto com IA local. Estatísticas de uso vêm ativadas. Fontes conferidas, sem teste próprio.",
    audience: "Quem quer notas de reunião sem um bot na chamada e confere as configurações antes de gravar algo confidencial.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "stenoai review",
    targetKeywords: [
      "stenoai review",
      "stenoai",
      "notas de reunião steno",
      "ia local ata de reunião",
      "notetaker código aberto"
    ],
    current_models_mentioned: [
      "Gemma 4",
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**O StenoAI é um bloco de notas com IA, gratuito e de código aberto, que grava, transcreve e resume reuniões no seu computador por padrão.** Segundo a documentação, as estatísticas anônimas de uso também vêm ativadas até você desligar. Este texto se baseia nas páginas do fabricante, sem teste próprio.",
    quickAnswerTop: {
      "pt": {
        "question": "O StenoAI mantém as reuniões no meu computador?",
        "answer": "Sim na configuração local padrão, segundo o fabricante: gravações, transcrições e resumos ficam no aparelho. Provedores de nuvem opcionais mudam isso, e as estatísticas de uso continuam ativas até serem desligadas.",
        "bullets": [
          "Gratuito e com licença MIT; o fabricante também cita um plano Enterprise pago.",
          "O foco são Macs com Apple Silicon; Windows e Linux estão em alfa.",
          "Estatísticas de uso: Settings → Advanced, segundo a documentação."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar o StenoAI",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar o StenoAI",
        "anchor": "before-you-install"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o StenoAI faz",
        "anchor": "what-is"
      },
      {
        "label": "O que sai do seu computador",
        "anchor": "details"
      },
      {
        "label": "StenoAI e as alternativas",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O StenoAI transforma uma conversa gravada em transcrição e notas, com IA local enquanto você não conectar um provedor de nuvem."
          },
          {
            "type": "plain-terms",
            "text": "Ele ouve pelo microfone e pelo áudio do sistema sem entrar na chamada como bot, e um modelo no seu computador escreve o resumo."
          }
        ],
        "items": [
          "Gratuito e com licença MIT, segundo o repositório.",
          "Transcrição com Parakeet ou Whisper; resumos por um Ollama incluído.",
          "As estatísticas de uso vêm ativadas e podem ser desligadas.",
          "A versão 0.9.1 saiu em 27 de novembro de 2026.",
          "As versões para Windows e Linux são alfas sem assinatura.",
          "Um servidor MCP somente leitura abre suas reuniões para apps de IA."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o StenoAI",
        "content": [
          "**Baixe o app no site do fabricante ou no GitHub Releases.** Ele aparece como StenoAI, Steno e StenographAI; a configuração baixa os modelos."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[stenoai.co](https://stenoai.co)"
          },
          {
            "Item": "Download",
            "Link": "[stenoai.co/download](https://stenoai.co/download/)"
          },
          {
            "Item": "GitHub Releases",
            "Link": "[v0.9.1](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[github.com/stenolabs/stenoai](https://github.com/stenolabs/stenoai)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[stenoai.co/privacy](https://stenoai.co/privacy/)"
          },
          {
            "Item": "Licença",
            "Link": "[MIT](https://github.com/stenolabs/stenoai/blob/main/LICENSE)"
          }
        ],
        "note": "Gratuito sob a licença MIT. O fabricante cita um plano Enterprise opcional e pago, com preços ainda não publicados. Consultado em 25 de dezembro de 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o StenoAI",
        "content": "**Desligue primeiro as estatísticas de uso para reduzir o tráfego de rede de uma configuração local; atualizações e downloads de modelos ainda se conectam.**",
        "items": [
          "O que a página inicial não destaca: a [documentação](https://docs.stenoai.co/privacy/how-on-device-works) diz que as estatísticas anônimas de uso vêm ativadas e podem ser desligadas em Settings → Advanced.",
          "Limite conhecido: as versões para Windows e Linux são alfas sem assinatura, e os Macs Intel ficaram na versão 0.3.8, segundo o [README](https://github.com/stenolabs/stenoai).",
          "Cuidado: um [relato de usuário](https://github.com/stenolabs/stenoai/issues/694) aberto em dezembro de 2026 descreve gravações no macOS sem nada do áudio do sistema e sem aviso. A PromptQuorum não reproduziu; confira uma primeira transcrição.",
          "Alternativas: [Meetily](/pt/power-local-llm/meetily-review), [Anarlog](/pt/power-local-llm/anarlog-review) ou [Minutes](/pt/power-local-llm/minutes-review).",
          "O que esta página acrescenta: limites por plataforma, fluxo de dados e a configuração das estatísticas num só lugar."
        ],
        "note": "Consultado em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o StenoAI."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "StenoAI"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "StenoAI": "0.9.1, lançada em 27 de novembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "StenoAI": "25 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "StenoAI": "MIT, código aberto"
          },
          {
            "Atributo": "Plataforma",
            "StenoAI": "macOS 14.4+ (Apple Silicon); Windows e Linux em alfa"
          },
          {
            "Atributo": "Idiomas",
            "StenoAI": "99 com Whisper, 25 ao vivo com Parakeet (fabricante)"
          },
          {
            "Atributo": "Transcrição em tempo real",
            "StenoAI": "Sim, com Parakeet (fabricante)"
          },
          {
            "Atributo": "Identificação de falantes",
            "StenoAI": "Sim; falantes individuais no macOS (fabricante)"
          },
          {
            "Atributo": "Uso só com CPU",
            "StenoAI": "Windows e Linux transcrevem na CPU (fabricante)"
          },
          {
            "Atributo": "Servidor de API local",
            "StenoAI": "Nenhum documentado; inclui um servidor MCP somente leitura"
          },
          {
            "Atributo": "Preço",
            "StenoAI": "Grátis; plano Enterprise à parte"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o StenoAI faz",
        "content": [
          "**O StenoAI grava microfone e áudio do sistema, transcreve no aparelho e redige um resumo com um modelo local.** Você pode editar as notas, perguntar sobre reuniões passadas e exportá-las em Markdown.",
          "No Apple Silicon, o fabricante indica o Parakeet para texto ao vivo em 25 idiomas europeus, entre eles o português, e o Whisper para 99 idiomas depois que a gravação termina. Os resumos usam um Ollama incluído, com um modelo Gemma 4 por padrão.",
          "A documentação informa 8 GB de RAM como mínimo, 16 GB para modelos maiores e cerca de 8 GB de disco livre para os modelos padrão. A PromptQuorum não mediu isso.",
          "O Connect dá ao Claude, Cursor, Claude Code e Codex acesso de leitura às reuniões. O Actions cria tarefas em ferramentas como Linear ou Notion após sua aprovação; desde a 0.9.1 você pode escolher Always allow para um app e pular essa etapa."
        ]
      },
      "details": {
        "id": "details",
        "title": "O que sai do seu computador",
        "content": [
          "**Segundo o fabricante, o conteúdo das reuniões fica no aparelho na configuração local padrão.** A PromptQuorum não inspecionou o tráfego de rede."
        ],
        "columns": [
          "Função",
          "Onde roda"
        ],
        "rows": [
          {
            "Função": "Gravação e transcrição",
            "Onde roda": "No aparelho por padrão (fabricante)"
          },
          {
            "Função": "Resumos padrão",
            "Onde roda": "Modelo local do Ollama (fabricante)"
          },
          {
            "Função": "Resumos na nuvem, opcional",
            "Onde roda": "A transcrição e as notas digitadas vão ao provedor, não o áudio (fabricante)"
          },
          {
            "Função": "Transcrição na nuvem, opcional",
            "Onde roda": "O áudio vai ao provedor escolhido, após confirmação (fabricante)"
          },
          {
            "Função": "Estatísticas de uso",
            "Onde roda": "Ativadas por padrão; nomes de eventos, tipos de erro e ID de instalação (fabricante)"
          },
          {
            "Função": "Atualizações e modelos",
            "Onde roda": "Acessos à rede para versões e modelos (fabricante)"
          }
        ],
        "items": [
          "A [política de privacidade](https://stenoai.co/privacy/) de 8 de agosto de 2026 cita Google Agenda, estatísticas e checagem de atualizações como conexões de rede e não descreve os provedores de IA em nuvem opcionais; o README e a documentação descrevem.",
          "A identificação de falantes entre reuniões cria um perfil de voz. Ela vem desligada e, segundo o fabricante, o perfil fica no aparelho.",
          "Gravar pessoas é regulado de forma diferente em cada país. Obtenha o consentimento necessário; esta página não é aconselhamento jurídico."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "StenoAI e as alternativas",
        "content": [
          "Estas ferramentas de notas de reunião estão no diretório. O fabricante do [OpenScribe](/pt/power-local-llm/openscribe-review), um escriba médico, diz que a versão desktop dele deriva do StenoAI."
        ],
        "columns": [
          "Aplicativo",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Aplicativo": "StenoAI",
            "Escolha quando": "Você quer notas sem bot em um Mac com Apple Silicon",
            "Preço": "Grátis"
          },
          {
            "Aplicativo": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Escolha quando": "Você quer um app de reuniões de código aberto com versão para Linux",
            "Preço": "Freemium"
          },
          {
            "Aplicativo": "[Anarlog](/pt/power-local-llm/anarlog-review)",
            "Escolha quando": "Você quer um bloco de notas de código aberto com recursos de nuvem opcionais",
            "Preço": "Freemium"
          },
          {
            "Aplicativo": "[Minutes](/pt/power-local-llm/minutes-review)",
            "Escolha quando": "Você quer uma ferramenta gratuita que assistentes de IA consigam consultar",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O StenoAI é gratuito?",
            "a": "Sim. O app tem licença MIT e o fabricante não cita limites de uso. Há um plano Enterprise pago à parte, e os provedores de nuvem que você conectar cobram direto de você."
          },
          {
            "q": "O StenoAI funciona offline?",
            "a": "Segundo o fabricante, sim depois da configuração: gravação, transcrição, resumos e perguntas rodam sem rede no modo local. Modelos, atualizações e serviços conectados precisam de internet."
          },
          {
            "q": "Como desligo as estatísticas?",
            "a": "A documentação indica Settings → Advanced. A tela de configuração também pergunta sobre as estatísticas anônimas."
          },
          {
            "q": "Funciona em Mac com Intel?",
            "a": "Não nas versões atuais. Segundo o fabricante, a 0.3.8 foi a última com suporte a Macs Intel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "A favor do StenoAI: funcionamento local por padrão, código aberto, sem bot na reunião e conexões documentadas com ferramentas de IA.",
          "Contra: estatísticas ligadas desde o início e versões para Windows e Linux ainda em alfa. A PromptQuorum não testou o app.",
          "Antes de uma reunião confidencial, desligue as estatísticas se isso importa para você, mantenha o modelo de resumo local e confira se o áudio do sistema foi capturado."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[stenoai.co: visão geral e dados da empresa](https://stenoai.co)",
          "[Página de download: plataformas](https://stenoai.co/download/)",
          "[Política de privacidade](https://stenoai.co/privacy/)",
          "[Termos de serviço](https://stenoai.co/terms/)",
          "[Processamento no aparelho: estatísticas e opções de nuvem](https://docs.stenoai.co/privacy/how-on-device-works)",
          "[Instalação: requisitos](https://docs.stenoai.co/getting-started/installation)",
          "[README no GitHub: modelos, plataformas, recursos](https://github.com/stenolabs/stenoai)",
          "[Versão 0.9.1: data e arquivos](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)",
          "[Issue 694: relato sobre áudio do sistema ausente](https://github.com/stenolabs/stenoai/issues/694)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[IA local de voz e áudio em comparação](/pt/power-local-llm/local-llm-voice-audio-compared)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    },
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "StenoAIレビュー：利用統計は初期状態でオン",
    seoTitle: "StenoAIレビュー：利用統計は初期状態でオン",
    intro: "StenoAIは会議を録音して文字起こしし、標準では手元のコンピューターのローカルAIで議事録を作ります。利用統計の初期設定、WindowsとLinuxのアルファ版、端末の外に出るデータについて、開発元の記載を整理します。",
    metaDescription: "StenoAIレビュー。ローカルAIで議事録を作るMITライセンスの無料アプリ。匿名の利用統計は最初からオンで、WindowsとLinux版は未署名のアルファ版です。注意点と代替ツールも整理します。",
    twitterDescription: "StenoAIレビュー。ローカルAIの議事録アプリ。利用統計は初期状態でオン。公開情報を確認、実機テストはしていません。",
    audience: "通話にボットを入れずに議事録を取りたい人で、機密の録音前に設定を確認できる人向けです。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "StenoAI レビュー",
    targetKeywords: [
      "StenoAI レビュー",
      "StenoAI",
      "議事録 ローカルAI",
      "会議 文字起こし オフライン",
      "Steno オープンソース"
    ],
    current_models_mentioned: [
      "Gemma 4",
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**StenoAIは、会議の録音、文字起こし、要約を標準では自分のコンピューター上で行う、無料でオープンソースのAIノートです。**ただしドキュメントによると、匿名の利用統計もオフにするまで有効です。この記事は開発元のページに基づくもので、実機では試していません。",
    quickAnswerTop: {
      "ja": {
        "question": "StenoAIの会議データは手元に残りますか",
        "answer": "開発元によると、標準のローカル構成では録音、文字起こし、要約は端末内に残ります。任意のクラウドプロバイダーを使うと変わり、利用統計は自分でオフにするまで有効です。",
        "bullets": [
          "無料でMITライセンス。有料のEnterprise版もあると開発元は説明しています。",
          "主な対象はApple SiliconのMac。WindowsとLinux版はアルファです。",
          "利用統計はSettings → Advancedで設定します（ドキュメント）。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "StenoAIの入手先",
        "anchor": "get-it"
      },
      {
        "label": "StenoAIをインストールする前に",
        "anchor": "before-you-install"
      },
      {
        "label": "ひと目でわかる概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "StenoAIでできること",
        "anchor": "what-is"
      },
      {
        "label": "端末の外に出るもの",
        "anchor": "details"
      },
      {
        "label": "StenoAIと代替ツール",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "StenoAIは録音した会話を文字起こしと議事録に変え、クラウドを接続しない限りローカルAIで処理します。"
          },
          {
            "type": "plain-terms",
            "text": "ボットとして通話に参加せず、マイクとシステム音声を聞き取り、手元のモデルが要約を書きます。"
          }
        ],
        "items": [
          "リポジトリによると無料でMITライセンスです。",
          "文字起こしはParakeetかWhisper、要約は同梱のOllamaで行います。",
          "利用統計は初期状態でオンで、オフにできます。",
          "バージョン0.9.1は2026年11月27日に公開されました。",
          "WindowsとLinux版は未署名のアルファ版です。",
          "読み取り専用のMCPサーバーでAIアプリから会議を参照できます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "StenoAIの入手先",
        "content": [
          "**開発元の公式サイトかGitHub Releasesからダウンロードします。**StenoAI、Steno、StenographAIという名前が使われ、初回設定でモデルを取得します。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[stenoai.co](https://stenoai.co)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[stenoai.co/download](https://stenoai.co/download/)"
          },
          {
            "項目": "GitHub Releases",
            "リンク": "[v0.9.1](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[github.com/stenolabs/stenoai](https://github.com/stenolabs/stenoai)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[stenoai.co/privacy](https://stenoai.co/privacy/)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[MIT](https://github.com/stenolabs/stenoai/blob/main/LICENSE)"
          }
        ],
        "note": "MITライセンスで無料です。開発元は任意の有料Enterprise版に触れていますが、価格は未公表です。2026年12月25日に確認しました。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "StenoAIをインストールする前に",
        "content": "**ローカル構成の通信を減らしたい場合は、最初に利用統計をオフにしてください。更新確認とモデル取得の通信は残ります。**",
        "items": [
          "トップページが前面に出していない点：[ドキュメント](https://docs.stenoai.co/privacy/how-on-device-works)によると匿名の利用統計は初期状態でオンで、Settings → Advancedでオフにできます。",
          "制限：WindowsとLinux版は未署名のアルファ版で、Intel Macの対応は[README](https://github.com/stenolabs/stenoai)によると0.3.8までです。",
          "注意：2026年12月の[ユーザー報告](https://github.com/stenolabs/stenoai/issues/694)は、macOSの録音でシステム音声がすべて欠けても警告が出ないと述べています。PromptQuorumは再現していないので、早めに文字起こしを確認してください。",
          "代替ツール：[Meetily](/ja/power-local-llm/meetily-review)、[Anarlog](/ja/power-local-llm/anarlog-review)、[Minutes](/ja/power-local-llm/minutes-review)。",
          "このページで分かること：OSごとの制限、データの流れ、利用統計の設定。"
        ],
        "note": "2026年12月25日に確認。PromptQuorumはStenoAIをインストールもテストもしていません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "ひと目でわかる概要",
        "columns": [
          "項目",
          "StenoAI"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "StenoAI": "0.9.1（2026年11月27日公開）"
          },
          {
            "項目": "最終更新",
            "StenoAI": "2026年12月25日"
          },
          {
            "項目": "ライセンス",
            "StenoAI": "MIT（オープンソース）"
          },
          {
            "項目": "対応OS",
            "StenoAI": "macOS 14.4以降（Apple Silicon）、WindowsとLinuxはアルファ"
          },
          {
            "項目": "対応言語",
            "StenoAI": "Whisperで99言語、Parakeetのライブは25言語（開発元）"
          },
          {
            "項目": "リアルタイム文字起こし",
            "StenoAI": "Parakeet対応言語で可（開発元）。日本語は録音後にWhisper"
          },
          {
            "項目": "話者ラベル",
            "StenoAI": "あり。個別の話者分離はmacOS（開発元）"
          },
          {
            "項目": "CPUのみでの利用",
            "StenoAI": "WindowsとLinuxの文字起こしはCPU（開発元）"
          },
          {
            "項目": "ローカルAPIサーバー",
            "StenoAI": "記載なし。読み取り専用のMCPサーバーを同梱"
          },
          {
            "項目": "料金",
            "StenoAI": "無料（Enterprise版は別）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "StenoAIでできること",
        "content": [
          "**StenoAIはマイクとシステム音声を録音し、端末内で文字起こしして、ローカルモデルで要約を作ります。**議事録は編集でき、過去の会議について質問したりMarkdownで保存したりできます。",
          "日本の利用者が知っておきたい点として、開発元によるとライブ表示のParakeetは欧州25言語向けで、日本語は録音停止後にWhisperで文字起こしします。要約は同梱のOllamaで、初期モデルはGemma 4です。",
          "ドキュメントはRAM 8GBを最低、大きいモデルには16GB、初期モデル用に約8GBの空き容量としています。PromptQuorumは測定していません。",
          "Connectを使うとClaude、Cursor、Claude Code、Codexが会議を読み取れます。Actionsは承認後にLinearやNotionへタスクを作成し、0.9.1以降はアプリごとにAlways allowを選んで承認を省略できます。"
        ]
      },
      "details": {
        "id": "details",
        "title": "端末の外に出るもの",
        "content": [
          "**開発元によると、標準のローカル構成では会議の内容は端末内にとどまります。**PromptQuorumは通信内容を調べていません。"
        ],
        "columns": [
          "機能",
          "実行場所"
        ],
        "rows": [
          {
            "機能": "録音と文字起こし",
            "実行場所": "標準では端末内（開発元）"
          },
          {
            "機能": "標準の要約",
            "実行場所": "ローカルのOllamaモデル（開発元）"
          },
          {
            "機能": "クラウド要約（任意）",
            "実行場所": "文字起こしと入力したメモを送信。音声は送らない（開発元）"
          },
          {
            "機能": "クラウド文字起こし（任意）",
            "実行場所": "確認後、選んだ事業者に音声を送信（開発元）"
          },
          {
            "機能": "利用統計",
            "実行場所": "初期状態でオン。イベント名、エラー種別、インストールID（開発元）"
          },
          {
            "機能": "更新確認とモデル取得",
            "実行場所": "バージョンとモデルの取得で通信（開発元）"
          }
        ],
        "items": [
          "2026年8月8日付の[プライバシーポリシー](https://stenoai.co/privacy/)は、通信先としてGoogleカレンダー、利用統計、更新確認を挙げ、任意のクラウドAIは説明していません。READMEとドキュメントには記載があります。",
          "会議をまたいだ話者識別は声のプロファイルを作ります。初期状態はオフで、開発元によるとプロファイルは端末内に保存されます。",
          "人の会話の録音に関するルールは国ごとに異なります。必要な同意を得てください。本ページは法的助言ではありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "StenoAIと代替ツール",
        "content": [
          "ディレクトリに掲載している議事録ツールです。医療向けの[OpenScribe](/ja/power-local-llm/openscribe-review)の開発元は、デスクトップ版がStenoAIから派生したと説明しています。"
        ],
        "columns": [
          "アプリ",
          "選ぶ場面",
          "料金"
        ],
        "rows": [
          {
            "アプリ": "StenoAI",
            "選ぶ場面": "Apple SiliconのMacでボットなしの議事録が欲しい",
            "料金": "無料"
          },
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "選ぶ場面": "Linux版もあるオープンソースの会議アプリが欲しい",
            "料金": "フリーミアム"
          },
          {
            "アプリ": "[Anarlog](/ja/power-local-llm/anarlog-review)",
            "選ぶ場面": "任意のクラウド機能があるオープンソースのノートが欲しい",
            "料金": "フリーミアム"
          },
          {
            "アプリ": "[Minutes](/ja/power-local-llm/minutes-review)",
            "選ぶ場面": "AIアシスタントが検索できる無料ツールが欲しい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "StenoAIは無料ですか",
            "a": "はい。アプリはMITライセンスで、開発元は利用上限を示していません。Enterprise版は有料で、接続したクラウド事業者の料金は直接支払います。"
          },
          {
            "q": "オフラインで使えますか",
            "a": "開発元によると、初期設定後のローカルモードでは録音、文字起こし、要約、質問がオフラインで動きます。モデル取得、更新、連携サービスには通信が必要です。"
          },
          {
            "q": "利用統計はどうオフにしますか",
            "a": "ドキュメントではSettings → Advancedです。初回設定の画面でも匿名の利用統計について確認されます。"
          },
          {
            "q": "Intel Macで動きますか",
            "a": "現行版では動きません。開発元によると0.3.8がIntel Mac対応の最後の版です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": [
          "StenoAIの強みは、標準でローカル処理であること、コードが公開されていること、会議にボットが入らないこと、AIツールとの連携が文書化されていることです。",
          "一方で利用統計は最初からオンで、WindowsとLinux版はアルファ段階です。PromptQuorumはアプリをテストしていません。",
          "機密の会議の前には、必要に応じて利用統計をオフにし、要約モデルをローカルにして、システム音声が録れているか確認してください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[stenoai.co：製品概要と会社表示](https://stenoai.co)",
          "[ダウンロードページ：対応OS](https://stenoai.co/download/)",
          "[プライバシーポリシー](https://stenoai.co/privacy/)",
          "[利用規約](https://stenoai.co/terms/)",
          "[端末内処理の説明：利用統計とクラウド設定](https://docs.stenoai.co/privacy/how-on-device-works)",
          "[インストール：動作要件](https://docs.stenoai.co/getting-started/installation)",
          "[GitHubのREADME：モデル、対応OS、機能](https://github.com/stenolabs/stenoai)",
          "[リリース0.9.1：公開日とファイル](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)",
          "[Issue 694：システム音声が欠けるというユーザー報告](https://github.com/stenolabs/stenoai/issues/694)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカル音声AIの比較](/ja/power-local-llm/local-llm-voice-audio-compared)",
          "[ローカルAIアプリ一覧](/ja/directory)"
        ]
      }
    },
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "StenoAI Review：匿名使用统计默认处于开启状态",
    seoTitle: "StenoAI Review：匿名使用统计默认处于开启状态",
    intro: "StenoAI 可录制会议、转写并生成纪要，默认使用本机的本地 AI。本文整理厂商文档中关于使用统计默认设置、Windows 与 Linux 测试版以及离开设备的数据的说明。",
    metaDescription: "StenoAI Review：MIT 许可的会议纪要应用，默认使用本地 AI；匿名使用统计默认开启，Windows 和 Linux 版本仍是未签名的 alpha 版。附数据流向、硬件要求与替代工具说明。",
    twitterDescription: "StenoAI Review：开源本地 AI 会议纪要应用，使用统计默认开启。已核对公开资料，未实机测试。",
    audience: "希望会议中不出现机器人也能记纪要、并愿意在录制机密内容前检查设置的用户。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "StenoAI Review",
    targetKeywords: [
      "StenoAI Review",
      "StenoAI",
      "本地 AI 会议纪要",
      "离线会议转写",
      "开源会议记录工具"
    ],
    current_models_mentioned: [
      "Gemma 4",
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**StenoAI 是一款免费开源的 AI 记事应用，默认在你的电脑上完成会议录音、转写和摘要。**但其文档称，匿名使用统计同样默认开启，需要手动关闭。本文依据厂商页面整理，未实机测试。",
    quickAnswerTop: {
      "zh": {
        "question": "StenoAI 会把会议内容留在我的电脑上吗？",
        "answer": "厂商称，默认的本地配置下，录音、转写稿和摘要保留在设备上。启用可选的云端服务商会改变这一点，而使用统计在你关闭之前一直开启。",
        "bullets": [
          "免费，MIT 许可；厂商另有付费的 Enterprise 版。",
          "主要面向 Apple Silicon Mac；Windows 与 Linux 版本仍为 alpha。",
          "使用统计：文档称在 Settings → Advanced 中设置。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 StenoAI",
        "anchor": "get-it"
      },
      {
        "label": "安装 StenoAI 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "StenoAI 能做什么",
        "anchor": "what-is"
      },
      {
        "label": "哪些内容会离开你的电脑",
        "anchor": "details"
      },
      {
        "label": "StenoAI 与替代工具",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "StenoAI 把录下的对话转成文字稿和纪要，只要不连接云端服务，就由本地 AI 处理。"
          },
          {
            "type": "plain-terms",
            "text": "它通过麦克风和系统声音收听，不以机器人身份加入通话，由本机模型撰写摘要。"
          }
        ],
        "items": [
          "仓库显示免费且采用 MIT 许可。",
          "用 Parakeet 或 Whisper 转写，摘要由内置的 Ollama 完成。",
          "使用统计默认开启，可以关闭。",
          "0.9.1 版发布于 2026 年 11 月 27 日。",
          "Windows 与 Linux 版本为未签名的 alpha 版。",
          "只读 MCP 服务器可让 AI 应用读取会议内容。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 StenoAI",
        "content": [
          "**从厂商官网或 GitHub Releases 下载应用。**它以 StenoAI、Steno 和 StenographAI 等名称出现，首次设置时下载模型。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[stenoai.co](https://stenoai.co)"
          },
          {
            "项目": "下载",
            "链接": "[stenoai.co/download](https://stenoai.co/download/)"
          },
          {
            "项目": "GitHub Releases",
            "链接": "[v0.9.1](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)"
          },
          {
            "项目": "源代码",
            "链接": "[github.com/stenolabs/stenoai](https://github.com/stenolabs/stenoai)"
          },
          {
            "项目": "隐私政策",
            "链接": "[stenoai.co/privacy](https://stenoai.co/privacy/)"
          },
          {
            "项目": "许可证",
            "链接": "[MIT](https://github.com/stenolabs/stenoai/blob/main/LICENSE)"
          }
        ],
        "note": "依据 MIT 许可免费使用。厂商提到可选的付费 Enterprise 版，价格尚未公布。核对日期：2026 年 12 月 25 日。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 StenoAI 之前",
        "content": "**如果希望减少本地配置的网络流量，请先关闭使用统计；更新检查和模型下载仍会联网。**",
        "items": [
          "首页没有突出说明的一点：[文档](https://docs.stenoai.co/privacy/how-on-device-works)称匿名使用统计默认开启，可在 Settings → Advanced 中关闭。",
          "已知限制：据 [README](https://github.com/stenolabs/stenoai)，Windows 与 Linux 版本为未签名的 alpha 版，Intel Mac 支持止于 0.3.8 版。",
          "需要注意：2026 年 12 月的一条[用户报告](https://github.com/stenolabs/stenoai/issues/694)称，部分 macOS 录音完全缺失系统声音且没有任何提示。PromptQuorum 未复现，请尽早检查一次转写稿。",
          "替代工具：[Meetily](/zh/power-local-llm/meetily-review)、[Anarlog](/zh/power-local-llm/anarlog-review) 或 [Minutes](/zh/power-local-llm/minutes-review)。",
          "本页补充内容：各平台限制、数据流向和使用统计设置。"
        ],
        "note": "阅读日期：2026 年 12 月 25 日；PromptQuorum 未安装或测试 StenoAI。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "StenoAI"
        ],
        "rows": [
          {
            "属性": "版本",
            "StenoAI": "0.9.1，2026 年 11 月 27 日发布"
          },
          {
            "属性": "最近更新",
            "StenoAI": "2026 年 12 月 25 日"
          },
          {
            "属性": "许可证",
            "StenoAI": "MIT，开源"
          },
          {
            "属性": "平台",
            "StenoAI": "macOS 14.4+（Apple Silicon）；Windows 与 Linux 为 alpha"
          },
          {
            "属性": "语言",
            "StenoAI": "Whisper 支持 99 种，Parakeet 实时支持 25 种（厂商）"
          },
          {
            "属性": "实时转写",
            "StenoAI": "Parakeet 支持的语言可以（厂商）；中文在录音结束后由 Whisper 转写"
          },
          {
            "属性": "说话人标记",
            "StenoAI": "支持；macOS 可区分单个说话人（厂商）"
          },
          {
            "属性": "仅用 CPU 运行",
            "StenoAI": "Windows 与 Linux 用 CPU 转写（厂商）"
          },
          {
            "属性": "本地 API 服务器",
            "StenoAI": "文档未列出；内置只读 MCP 服务器"
          },
          {
            "属性": "价格",
            "StenoAI": "免费；Enterprise 版另计"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "StenoAI 能做什么",
        "content": [
          "**StenoAI 录制麦克风和系统声音，在设备上转写，并用本地模型起草摘要。**你可以编辑纪要、就过往会议提问，并导出为 Markdown。",
          "中文用户需注意：厂商称实时显示所用的 Parakeet 覆盖 25 种欧洲语言，中文要在停止录音后由 Whisper 转写。摘要通过内置 Ollama 完成，默认使用 Gemma 4 模型。",
          "文档给出的最低内存为 8 GB，较大模型建议 16 GB，默认模型约需 8 GB 空闲磁盘。PromptQuorum 未做测量。",
          "Connect 让 Claude、Cursor、Claude Code 和 Codex 只读访问会议。Actions 在批准后向 Linear 或 Notion 等工具创建任务；自 0.9.1 起可为某个应用选择 Always allow，从而省去批准步骤。"
        ]
      },
      "details": {
        "id": "details",
        "title": "哪些内容会离开你的电脑",
        "content": [
          "**厂商称，默认本地配置下会议内容保留在设备上。**PromptQuorum 未检查网络流量。"
        ],
        "columns": [
          "功能",
          "运行位置"
        ],
        "rows": [
          {
            "功能": "录音与转写",
            "运行位置": "默认在设备上（厂商）"
          },
          {
            "功能": "默认摘要",
            "运行位置": "本地 Ollama 模型（厂商）"
          },
          {
            "功能": "云端摘要（可选）",
            "运行位置": "转写稿和手动笔记发送给服务商，不含音频（厂商）"
          },
          {
            "功能": "云端转写（可选）",
            "运行位置": "经确认后音频发送给所选服务商（厂商）"
          },
          {
            "功能": "使用统计",
            "运行位置": "默认开启；事件名称、错误类型和安装 ID（厂商）"
          },
          {
            "功能": "更新检查与模型下载",
            "运行位置": "为获取版本和模型联网（厂商）"
          }
        ],
        "items": [
          "2026 年 8 月 8 日版[隐私政策](https://stenoai.co/privacy/)把 Google 日历、使用统计和更新检查列为网络连接，没有说明可选的云端 AI 服务；README 和文档有说明。",
          "跨会议识别说话人会生成声纹档案。该功能默认关闭，厂商称档案保留在设备上。",
          "各国对录制他人谈话的规定不同，请按要求取得同意；本页不构成法律意见。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "StenoAI 与替代工具",
        "content": [
          "以下会议纪要工具均收录于目录。医疗记录工具 [OpenScribe](/zh/power-local-llm/openscribe-review) 的厂商称其桌面版源自 StenoAI。"
        ],
        "columns": [
          "应用",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "应用": "StenoAI",
            "适合的情况": "想在 Apple Silicon Mac 上记无机器人的纪要",
            "价格": "免费"
          },
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "适合的情况": "想要带 Linux 版本的开源会议应用",
            "价格": "免费增值"
          },
          {
            "应用": "[Anarlog](/zh/power-local-llm/anarlog-review)",
            "适合的情况": "想要带可选云功能的开源记事本",
            "价格": "免费增值"
          },
          {
            "应用": "[Minutes](/zh/power-local-llm/minutes-review)",
            "适合的情况": "想要可被 AI 助手检索的免费工具",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "StenoAI 免费吗？",
            "a": "是的。应用采用 MIT 许可，厂商未列出用量上限。另有付费的 Enterprise 版；接入的云端服务商会直接向你收费。"
          },
          {
            "q": "可以离线使用吗？",
            "a": "厂商称完成设置后可以：本地模式下录音、转写、摘要和提问均可离线。下载模型、更新和联动服务需要联网。"
          },
          {
            "q": "如何关闭使用统计？",
            "a": "文档指向 Settings → Advanced。首次设置界面也会询问匿名使用统计。"
          },
          {
            "q": "能在 Intel Mac 上运行吗？",
            "a": "当前版本不行。厂商称 0.3.8 是最后一个支持 Intel Mac 的版本。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "StenoAI 的优势是默认本地处理、代码开放、会议中没有机器人，以及有文档说明的 AI 工具连接。",
          "不足是统计一开始就处于开启状态，Windows 与 Linux 版本仍是 alpha。PromptQuorum 未测试该应用。",
          "在机密会议之前，如有需要请关闭统计，摘要模型保持本地，并确认系统声音已录到。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[stenoai.co：产品概述与公司信息](https://stenoai.co)",
          "[下载页面：支持平台](https://stenoai.co/download/)",
          "[隐私政策](https://stenoai.co/privacy/)",
          "[服务条款](https://stenoai.co/terms/)",
          "[设备端处理说明：使用统计与云端选项](https://docs.stenoai.co/privacy/how-on-device-works)",
          "[安装：硬件要求](https://docs.stenoai.co/getting-started/installation)",
          "[GitHub README：模型、平台与功能](https://github.com/stenolabs/stenoai)",
          "[0.9.1 版发布页：日期与文件](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)",
          "[Issue 694：系统声音缺失的用户报告](https://github.com/stenolabs/stenoai/issues/694)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地语音与音频 AI 对比](/zh/power-local-llm/local-llm-voice-audio-compared)",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    },
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "مراجعة StenoAI: إحصاءات الاستخدام مفعّلة افتراضيًا",
    seoTitle: "مراجعة StenoAI: إحصاءات الاستخدام مفعّلة افتراضيًا",
    intro: "يسجّل StenoAI الاجتماعات وينسخها ويكتب ملاحظاتها، افتراضيًا بذكاء اصطناعي محلي على حاسوبك. تعرض هذه المراجعة ما توثّقه الشركة عن إحصاءات الاستخدام ونسخ ألفا لنظامي Windows وLinux والبيانات التي تغادر جهازك.",
    metaDescription: "مراجعة StenoAI: ملاحظات اجتماعات برخصة MIT وذكاء اصطناعي محلي افتراضيًا. إحصاءات الاستخدام مفعّلة من البداية ونسختا Windows وLinux تجريبيتان.",
    twitterDescription: "مراجعة StenoAI: ملاحظات اجتماعات مفتوحة المصدر بذكاء اصطناعي محلي. الإحصاءات مفعّلة افتراضيًا. راجعنا المصادر ولم نختبر التطبيق.",
    audience: "من يريد ملاحظات للاجتماعات دون روبوت داخل المكالمة ويراجع الإعدادات قبل تسجيل أي محتوى سري.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة StenoAI",
    targetKeywords: [
      "مراجعة StenoAI",
      "StenoAI",
      "ملاحظات الاجتماعات بذكاء محلي",
      "نسخ الاجتماعات دون إنترنت",
      "أداة ملاحظات مفتوحة المصدر"
    ],
    current_models_mentioned: [
      "Gemma 4",
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**StenoAI دفتر ملاحظات مجاني ومفتوح المصدر يسجّل الاجتماعات وينسخها ويلخّصها افتراضيًا على حاسوبك.** لكن توثيقه يذكر أن إحصاءات الاستخدام المجهولة مفعّلة أيضًا إلى أن توقفها. تستند هذه المراجعة إلى صفحات الشركة، لا إلى تجربة منّا.",
    quickAnswerTop: {
      "ar": {
        "question": "هل يُبقي StenoAI اجتماعاتي على حاسوبي؟",
        "answer": "نعم في الإعداد المحلي الافتراضي بحسب الشركة: تبقى التسجيلات والنصوص والملخصات على الجهاز. مزوّدو السحابة الاختياريون يغيّرون ذلك، وتظل إحصاءات الاستخدام مفعّلة حتى توقفها.",
        "bullets": [
          "مجاني برخصة MIT؛ وتذكر الشركة أيضًا فئة Enterprise مدفوعة.",
          "الهدف الأساسي أجهزة Mac بمعالجات Apple Silicon؛ ونسختا Windows وLinux في مرحلة ألفا.",
          "إحصاءات الاستخدام: Settings → Advanced بحسب التوثيق."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على StenoAI",
        "anchor": "get-it"
      },
      {
        "label": "قبل تثبيت StenoAI",
        "anchor": "before-you-install"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله StenoAI",
        "anchor": "what-is"
      },
      {
        "label": "ما الذي يغادر حاسوبك",
        "anchor": "details"
      },
      {
        "label": "StenoAI مقارنةً بالبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "الأسئلة الشائعة",
        "anchor": "faq"
      },
      {
        "label": "الحكم النهائي",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "يحوّل StenoAI المحادثة المسجّلة إلى نص وملاحظات بذكاء اصطناعي محلي ما لم توصِل مزوّدًا سحابيًا."
          },
          {
            "type": "plain-terms",
            "text": "يستمع عبر الميكروفون وصوت النظام دون الانضمام إلى المكالمة كروبوت، ويكتب نموذج على جهازك الملخص."
          }
        ],
        "items": [
          "مجاني برخصة MIT بحسب المستودع.",
          "النسخ بواسطة Parakeet أو Whisper، والملخصات عبر Ollama المضمّن.",
          "إحصاءات الاستخدام مفعّلة افتراضيًا ويمكن إيقافها.",
          "صدر الإصدار 0.9.1 في 27 نوفمبر 2026.",
          "نسختا Windows وLinux تجريبيتان (ألفا) وغير موقّعتين.",
          "خادم MCP للقراءة فقط يتيح لتطبيقات الذكاء الاصطناعي قراءة اجتماعاتك."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على StenoAI",
        "content": [
          "**نزّل التطبيق من موقع الشركة أو من GitHub Releases.** يظهر بأسماء StenoAI وSteno وStenographAI، ويُنزِّل الإعدادُ النماذج."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[stenoai.co](https://stenoai.co)"
          },
          {
            "العنصر": "التنزيل",
            "الرابط": "[stenoai.co/download](https://stenoai.co/download/)"
          },
          {
            "العنصر": "GitHub Releases",
            "الرابط": "[v0.9.1](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[github.com/stenolabs/stenoai](https://github.com/stenolabs/stenoai)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[stenoai.co/privacy](https://stenoai.co/privacy/)"
          },
          {
            "العنصر": "الترخيص",
            "الرابط": "[MIT](https://github.com/stenolabs/stenoai/blob/main/LICENSE)"
          }
        ],
        "note": "مجاني بموجب رخصة MIT. تذكر الشركة فئة Enterprise مدفوعة اختيارية لم تُنشر أسعارها بعد. تم التحقق في 25 ديسمبر 2026."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت StenoAI",
        "content": "**أوقف إحصاءات الاستخدام أولًا لتقليل حركة الشبكة في الإعداد المحلي، مع بقاء اتصال التحديثات وتنزيل النماذج.**",
        "items": [
          "ما لا تبرزه الصفحة الرئيسية: يذكر [التوثيق](https://docs.stenoai.co/privacy/how-on-device-works) أن إحصاءات الاستخدام المجهولة مفعّلة افتراضيًا ويمكن إيقافها من Settings → Advanced.",
          "قيد معروف: نسختا Windows وLinux تجريبيتان وغير موقّعتين، وتوقّف دعم أجهزة Mac بمعالج Intel عند الإصدار 0.3.8 بحسب ملف [README](https://github.com/stenolabs/stenoai).",
          "تنبيه: يصف [بلاغ مستخدم](https://github.com/stenolabs/stenoai/issues/694) مفتوح منذ ديسمبر 2026 تسجيلات على macOS يغيب عنها صوت النظام كله دون تحذير. لم تُعد PromptQuorum إنتاج المشكلة، فتحقّق من أول نص منسوخ.",
          "البدائل: [Meetily](/ar/power-local-llm/meetily-review) أو [Anarlog](/ar/power-local-llm/anarlog-review) أو [Minutes](/ar/power-local-llm/minutes-review).",
          "ما تضيفه هذه الصفحة: حدود كل منصة ومسار البيانات وإعداد الإحصاءات في موضع واحد."
        ],
        "note": "قُرئت المصادر في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق StenoAI ولم تختبره."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "الخاصية",
          "StenoAI"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "StenoAI": "0.9.1، صدر في 27 نوفمبر 2026"
          },
          {
            "الخاصية": "آخر تحديث",
            "StenoAI": "25 ديسمبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            "StenoAI": "MIT، مفتوح المصدر"
          },
          {
            "الخاصية": "المنصة",
            "StenoAI": "macOS 14.4 أو أحدث (Apple Silicon)؛ وWindows وLinux بنسخة ألفا"
          },
          {
            "الخاصية": "اللغات",
            "StenoAI": "99 لغة مع Whisper و25 مباشرة مع Parakeet (الشركة)"
          },
          {
            "الخاصية": "النسخ الفوري",
            "StenoAI": "نعم مع لغات Parakeet (الشركة)؛ والعربية تُنسخ بعد إيقاف التسجيل"
          },
          {
            "الخاصية": "تمييز المتحدثين",
            "StenoAI": "نعم؛ تمييز المتحدثين فرديًا على macOS (الشركة)"
          },
          {
            "الخاصية": "التشغيل على المعالج فقط",
            "StenoAI": "Windows وLinux ينسخان على المعالج (الشركة)"
          },
          {
            "الخاصية": "خادم API محلي",
            "StenoAI": "لا يوجد موثّق؛ مع خادم MCP للقراءة فقط"
          },
          {
            "الخاصية": "السعر",
            "StenoAI": "مجاني؛ وفئة Enterprise منفصلة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما الذي يفعله StenoAI",
        "content": [
          "**يسجّل StenoAI الميكروفون وصوت النظام وينسخ على الجهاز ويصوغ ملخصًا بنموذج محلي.** يمكنك تعديل الملاحظات وطرح أسئلة عن اجتماعات سابقة وتصديرها بصيغة Markdown.",
          "ما يهم المستخدم العربي: تذكر الشركة أن Parakeet للعرض المباشر يغطي 25 لغة أوروبية، أما العربية فينسخها Whisper بعد إيقاف التسجيل. وتمر الملخصات عبر Ollama مضمّن بنموذج Gemma 4 افتراضيًا.",
          "يحدّد التوثيق 8 جيجابايت من الذاكرة حدًا أدنى و16 للنماذج الأكبر ونحو 8 جيجابايت من القرص للنماذج الافتراضية. لم تقِس PromptQuorum ذلك.",
          "تمنح Connect أدوات Claude وCursor وClaude Code وCodex صلاحية قراءة الاجتماعات. وتنشئ Actions مهام في أدوات مثل Linear أو Notion بعد موافقتك؛ ومنذ 0.9.1 يمكنك اختيار Always allow لتطبيق ما فتسقط هذه الخطوة."
        ]
      },
      "details": {
        "id": "details",
        "title": "ما الذي يغادر حاسوبك",
        "content": [
          "**بحسب الشركة، يبقى محتوى الاجتماعات على الجهاز في الإعداد المحلي الافتراضي.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "columns": [
          "الوظيفة",
          "مكان التنفيذ"
        ],
        "rows": [
          {
            "الوظيفة": "التسجيل والنسخ",
            "مكان التنفيذ": "على الجهاز افتراضيًا (الشركة)"
          },
          {
            "الوظيفة": "الملخصات الافتراضية",
            "مكان التنفيذ": "نموذج Ollama محلي (الشركة)"
          },
          {
            "الوظيفة": "ملخصات سحابية اختيارية",
            "مكان التنفيذ": "يُرسَل النص والملاحظات المكتوبة إلى المزوّد دون الصوت (الشركة)"
          },
          {
            "الوظيفة": "نسخ سحابي اختياري",
            "مكان التنفيذ": "يُرسَل الصوت إلى المزوّد المختار بعد التأكيد (الشركة)"
          },
          {
            "الوظيفة": "إحصاءات الاستخدام",
            "مكان التنفيذ": "مفعّلة افتراضيًا؛ أسماء الأحداث وأنواع الأخطاء ومعرّف التثبيت (الشركة)"
          },
          {
            "الوظيفة": "التحديثات وتنزيل النماذج",
            "مكان التنفيذ": "اتصال بالشبكة لجلب الإصدارات والنماذج (الشركة)"
          }
        ],
        "items": [
          "تذكر [سياسة الخصوصية](https://stenoai.co/privacy/) المؤرخة 8 أغسطس 2026 تقويم Google والإحصاءات وفحص التحديثات بوصفها اتصالات شبكية، ولا تصف مزوّدي الذكاء الاصطناعي السحابي الاختياريين، بينما يصفهم README والتوثيق.",
          "التعرّف على المتحدثين عبر الاجتماعات ينشئ بصمة صوتية. وهو معطّل افتراضيًا، وتقول الشركة إن البصمة تبقى على الجهاز.",
          "تختلف قواعد تسجيل الأشخاص من بلد إلى آخر. احصل على الموافقة المطلوبة؛ وهذه الصفحة ليست استشارة قانونية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "StenoAI مقارنةً بالبدائل",
        "content": [
          "هذه أدوات ملاحظات اجتماعات مدرجة في الدليل. وتقول الشركة المطوّرة لأداة [OpenScribe](/ar/power-local-llm/openscribe-review) الطبية إن نسختها المكتبية مشتقة من StenoAI."
        ],
        "columns": [
          "التطبيق",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "التطبيق": "StenoAI",
            "اختره عندما": "تريد ملاحظات دون روبوت على Mac بمعالج Apple Silicon",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "اختره عندما": "تريد تطبيق اجتماعات مفتوح المصدر بنسخة Linux",
            "السعر": "مجاني مع خطط مدفوعة"
          },
          {
            "التطبيق": "[Anarlog](/ar/power-local-llm/anarlog-review)",
            "اختره عندما": "تريد دفتر ملاحظات مفتوح المصدر مع ميزات سحابية اختيارية",
            "السعر": "مجاني مع خطط مدفوعة"
          },
          {
            "التطبيق": "[Minutes](/ar/power-local-llm/minutes-review)",
            "اختره عندما": "تريد أداة مجانية تستطيع مساعدات الذكاء الاصطناعي البحث فيها",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل StenoAI مجاني؟",
            "a": "نعم. التطبيق برخصة MIT ولا تذكر الشركة حدودًا للاستخدام. وتوجد فئة Enterprise مدفوعة منفصلة، ويحاسبك مزوّدو السحابة الذين توصلهم مباشرة."
          },
          {
            "q": "هل يعمل دون إنترنت؟",
            "a": "تقول الشركة نعم بعد الإعداد: التسجيل والنسخ والملخصات والأسئلة تعمل دون شبكة في الوضع المحلي. أما تنزيل النماذج والتحديثات والخدمات المتصلة فتحتاج إلى اتصال."
          },
          {
            "q": "كيف أوقف الإحصاءات؟",
            "a": "يشير التوثيق إلى Settings → Advanced. وتسأل شاشة الإعداد أيضًا عن الإحصاءات المجهولة."
          },
          {
            "q": "هل يعمل على Mac بمعالج Intel؟",
            "a": "ليس في الإصدارات الحالية. تقول الشركة إن 0.3.8 آخر إصدار دعم تلك الأجهزة."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم النهائي",
        "content": [
          "نقاط قوة StenoAI: معالجة محلية افتراضيًا وشيفرة مفتوحة ولا روبوت في الاجتماع وروابط موثّقة بأدوات الذكاء الاصطناعي.",
          "في المقابل، الإحصاءات مفعّلة من البداية ونسختا Windows وLinux في مرحلة ألفا. لم تختبر PromptQuorum التطبيق.",
          "قبل اجتماع سري أوقف الإحصاءات إن كان ذلك يهمك، وأبقِ نموذج التلخيص محليًا، وتأكد من التقاط صوت النظام."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[stenoai.co: نظرة عامة وبيانات الشركة](https://stenoai.co)",
          "[صفحة التنزيل: المنصات](https://stenoai.co/download/)",
          "[سياسة الخصوصية](https://stenoai.co/privacy/)",
          "[شروط الخدمة](https://stenoai.co/terms/)",
          "[المعالجة على الجهاز: الإحصاءات وخيارات السحابة](https://docs.stenoai.co/privacy/how-on-device-works)",
          "[التثبيت: المتطلبات](https://docs.stenoai.co/getting-started/installation)",
          "[ملف README على GitHub: النماذج والمنصات والميزات](https://github.com/stenolabs/stenoai)",
          "[الإصدار 0.9.1: التاريخ والملفات](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)",
          "[البلاغ 694: غياب صوت النظام](https://github.com/stenolabs/stenoai/issues/694)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات الصوت المحلية](/ar/power-local-llm/local-llm-voice-audio-compared)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    },
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    theme: 'Voice, Speech & Multimodal',
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    title: "StenoAI 리뷰: 사용 통계가 기본으로 켜져 있습니다",
    seoTitle: "StenoAI 리뷰: 사용 통계가 기본으로 켜져 있습니다",
    intro: "StenoAI는 회의를 녹음하고 받아쓴 뒤 기본적으로 내 컴퓨터의 로컬 AI로 회의록을 작성합니다. 사용 통계 기본값, Windows·Linux 알파 빌드, 기기 밖으로 나가는 데이터에 대한 개발사 설명을 정리했습니다.",
    metaDescription: "StenoAI 리뷰: 로컬 AI를 기본으로 쓰는 MIT 라이선스 회의록 앱. 익명 사용 통계가 처음부터 켜져 있고 Windows·Linux 빌드는 서명 없는 알파 버전입니다.",
    twitterDescription: "StenoAI 리뷰: 로컬 AI 오픈소스 회의록 앱. 사용 통계가 기본으로 켜져 있습니다. 공개 자료를 확인했으며 직접 테스트하지 않았습니다.",
    audience: "통화에 봇을 넣지 않고 회의록을 만들고 싶고, 기밀 녹음 전에 설정을 확인할 분들을 위한 글입니다.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "StenoAI 리뷰",
    targetKeywords: [
      "StenoAI 리뷰",
      "StenoAI",
      "로컬 AI 회의록",
      "오프라인 회의 받아쓰기",
      "오픈소스 노트테이커"
    ],
    current_models_mentioned: [
      "Gemma 4",
      "Whisper",
      "Parakeet"
    ],
    current_hardware_mentioned: [
      "Apple Silicon"
    ],
    leadAnswerBlock: "**StenoAI는 회의 녹음, 받아쓰기, 요약을 기본적으로 내 컴퓨터에서 처리하는 무료 오픈소스 AI 노트입니다.** 다만 문서에 따르면 익명 사용 통계도 직접 끄기 전까지 켜져 있습니다. 이 글은 개발사 페이지를 근거로 하며 직접 사용해 보지 않았습니다.",
    quickAnswerTop: {
      "ko": {
        "question": "StenoAI는 회의 내용을 내 컴퓨터에 보관합니까?",
        "answer": "개발사에 따르면 기본 로컬 구성에서는 녹음, 받아쓰기, 요약이 기기에 남습니다. 선택 사항인 클라우드 제공업체를 쓰면 달라지며, 사용 통계는 끄기 전까지 켜져 있습니다.",
        "bullets": [
          "무료이며 MIT 라이선스입니다. 개발사는 유료 Enterprise 등급도 안내합니다.",
          "주 대상은 Apple Silicon Mac이며 Windows·Linux 빌드는 알파입니다.",
          "사용 통계: 문서에 따르면 Settings → Advanced에서 설정합니다."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    toc: [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "StenoAI 받기",
        "anchor": "get-it"
      },
      {
        "label": "StenoAI 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "StenoAI의 기능",
        "anchor": "what-is"
      },
      {
        "label": "컴퓨터 밖으로 나가는 것",
        "anchor": "details"
      },
      {
        "label": "StenoAI와 대안 비교",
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
    sections: {
      "tldr": {
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "StenoAI는 녹음한 대화를 받아쓰기와 회의록으로 만들며, 클라우드를 연결하지 않으면 로컬 AI로 처리합니다."
          },
          {
            "type": "plain-terms",
            "text": "봇으로 통화에 참여하지 않고 마이크와 시스템 소리를 듣고, 내 컴퓨터의 모델이 요약을 씁니다."
          }
        ],
        "items": [
          "저장소 기준으로 무료이며 MIT 라이선스입니다.",
          "Parakeet 또는 Whisper로 받아쓰고, 내장 Ollama로 요약합니다.",
          "사용 통계는 기본으로 켜져 있고 끌 수 있습니다.",
          "0.9.1 버전은 2026년 11월 27일에 나왔습니다.",
          "Windows·Linux 빌드는 서명 없는 알파입니다.",
          "읽기 전용 MCP 서버로 AI 앱이 회의를 읽을 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "StenoAI 받기",
        "content": [
          "**개발사 웹사이트나 GitHub Releases에서 내려받습니다.** StenoAI, Steno, StenographAI라는 이름이 함께 쓰이며 설정 과정에서 모델을 받습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[stenoai.co](https://stenoai.co)"
          },
          {
            "항목": "다운로드",
            "링크": "[stenoai.co/download](https://stenoai.co/download/)"
          },
          {
            "항목": "GitHub Releases",
            "링크": "[v0.9.1](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)"
          },
          {
            "항목": "소스 코드",
            "링크": "[github.com/stenolabs/stenoai](https://github.com/stenolabs/stenoai)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[stenoai.co/privacy](https://stenoai.co/privacy/)"
          },
          {
            "항목": "라이선스",
            "링크": "[MIT](https://github.com/stenolabs/stenoai/blob/main/LICENSE)"
          }
        ],
        "note": "MIT 라이선스로 무료입니다. 개발사는 선택형 유료 Enterprise 등급을 언급하며 가격은 아직 공개하지 않았습니다. 2026년 12월 25일 확인."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "StenoAI 설치 전에",
        "content": "**로컬 구성의 네트워크 트래픽을 줄이려면 사용 통계부터 끄십시오. 업데이트 확인과 모델 다운로드는 계속 연결됩니다.**",
        "items": [
          "첫 화면에서 강조하지 않는 점: [문서](https://docs.stenoai.co/privacy/how-on-device-works)에 따르면 익명 사용 통계는 기본으로 켜져 있으며 Settings → Advanced에서 끌 수 있습니다.",
          "알려진 제한: Windows·Linux 빌드는 서명 없는 알파이며, [README](https://github.com/stenolabs/stenoai)에 따르면 Intel Mac 지원은 0.3.8 버전까지입니다.",
          "주의: 2026년 12월에 올라온 [사용자 보고](https://github.com/stenolabs/stenoai/issues/694)는 일부 macOS 녹음에서 경고 없이 시스템 소리가 모두 빠진다고 설명합니다. PromptQuorum은 재현하지 않았으니 첫 받아쓰기를 확인하십시오.",
          "대안: [Meetily](/ko/power-local-llm/meetily-review), [Anarlog](/ko/power-local-llm/anarlog-review), [Minutes](/ko/power-local-llm/minutes-review).",
          "이 페이지가 더하는 것: 플랫폼별 제한, 데이터 흐름, 통계 설정을 한곳에 정리했습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. PromptQuorum은 StenoAI를 설치하거나 테스트하지 않았습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "StenoAI"
        ],
        "rows": [
          {
            "속성": "버전",
            "StenoAI": "0.9.1, 2026년 11월 27일 출시"
          },
          {
            "속성": "마지막 업데이트",
            "StenoAI": "2026년 12월 25일"
          },
          {
            "속성": "라이선스",
            "StenoAI": "MIT, 오픈소스"
          },
          {
            "속성": "플랫폼",
            "StenoAI": "macOS 14.4 이상(Apple Silicon), Windows·Linux는 알파"
          },
          {
            "속성": "지원 언어",
            "StenoAI": "Whisper 99개 언어, Parakeet 실시간 25개 언어(개발사)"
          },
          {
            "속성": "실시간 받아쓰기",
            "StenoAI": "Parakeet 지원 언어에서 가능(개발사). 한국어는 녹음 후 Whisper"
          },
          {
            "속성": "화자 구분",
            "StenoAI": "지원. 개별 화자 분리는 macOS(개발사)"
          },
          {
            "속성": "CPU 전용 사용",
            "StenoAI": "Windows·Linux는 CPU로 받아씀(개발사)"
          },
          {
            "속성": "로컬 API 서버",
            "StenoAI": "문서에 없음. 읽기 전용 MCP 서버 포함"
          },
          {
            "속성": "가격",
            "StenoAI": "무료, Enterprise 등급 별도"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "StenoAI의 기능",
        "content": [
          "**StenoAI는 마이크와 시스템 소리를 녹음해 기기에서 받아쓰고 로컬 모델로 요약 초안을 만듭니다.** 회의록을 고치고, 지난 회의를 질문하고, Markdown으로 내보낼 수 있습니다.",
          "한국어 사용자가 알아야 할 점은, 개발사에 따르면 실시간 표시용 Parakeet은 유럽 25개 언어를 지원하고 한국어는 녹음을 멈춘 뒤 Whisper로 받아쓴다는 것입니다. 요약은 내장 Ollama에서 기본 Gemma 4 모델로 처리합니다.",
          "문서는 최소 RAM 8GB, 큰 모델에는 16GB, 기본 모델용으로 약 8GB의 디스크 여유 공간을 안내합니다. PromptQuorum은 측정하지 않았습니다.",
          "Connect는 Claude, Cursor, Claude Code, Codex에 회의 읽기 권한을 줍니다. Actions는 승인 후 Linear나 Notion 같은 도구에 할 일을 만들며, 0.9.1부터는 앱별로 Always allow를 골라 승인 단계를 생략할 수 있습니다."
        ]
      },
      "details": {
        "id": "details",
        "title": "컴퓨터 밖으로 나가는 것",
        "content": [
          "**개발사에 따르면 기본 로컬 구성에서 회의 내용은 기기에 남습니다.** PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
        ],
        "columns": [
          "기능",
          "실행 위치"
        ],
        "rows": [
          {
            "기능": "녹음과 받아쓰기",
            "실행 위치": "기본적으로 기기에서(개발사)"
          },
          {
            "기능": "기본 요약",
            "실행 위치": "로컬 Ollama 모델(개발사)"
          },
          {
            "기능": "클라우드 요약(선택)",
            "실행 위치": "받아쓴 글과 입력한 메모가 제공업체로 전송, 오디오는 제외(개발사)"
          },
          {
            "기능": "클라우드 받아쓰기(선택)",
            "실행 위치": "확인 후 선택한 제공업체로 오디오 전송(개발사)"
          },
          {
            "기능": "사용 통계",
            "실행 위치": "기본 켜짐. 이벤트 이름, 오류 유형, 설치 ID(개발사)"
          },
          {
            "기능": "업데이트 확인과 모델 다운로드",
            "실행 위치": "버전과 모델을 받기 위한 통신(개발사)"
          }
        ],
        "items": [
          "2026년 8월 8일자 [개인정보 처리방침](https://stenoai.co/privacy/)은 Google 캘린더, 통계, 업데이트 확인을 네트워크 연결로 적고 있으며 선택형 클라우드 AI 제공업체는 설명하지 않습니다. README와 문서에는 설명이 있습니다.",
          "회의 간 화자 식별은 음성 프로필을 만듭니다. 기본값은 꺼짐이며, 개발사는 프로필이 기기에 남는다고 설명합니다.",
          "대화 녹음 규정은 나라마다 다릅니다. 필요한 동의를 받으십시오. 이 페이지는 법률 자문이 아닙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "StenoAI와 대안 비교",
        "content": [
          "디렉터리에 있는 회의록 도구들입니다. 의료용 [OpenScribe](/ko/power-local-llm/openscribe-review)의 개발사는 데스크톱 버전이 StenoAI에서 파생됐다고 밝힙니다."
        ],
        "columns": [
          "앱",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "앱": "StenoAI",
            "이럴 때 선택": "Apple Silicon Mac에서 봇 없는 회의록을 원할 때",
            "가격": "무료"
          },
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "이럴 때 선택": "Linux 빌드가 있는 오픈소스 회의 앱을 원할 때",
            "가격": "부분 유료"
          },
          {
            "앱": "[Anarlog](/ko/power-local-llm/anarlog-review)",
            "이럴 때 선택": "선택형 클라우드 기능이 있는 오픈소스 노트를 원할 때",
            "가격": "부분 유료"
          },
          {
            "앱": "[Minutes](/ko/power-local-llm/minutes-review)",
            "이럴 때 선택": "AI 도우미가 검색할 수 있는 무료 도구를 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "StenoAI는 무료입니까?",
            "a": "예. 앱은 MIT 라이선스이며 개발사는 사용 한도를 두지 않는다고 안내합니다. 별도의 Enterprise 등급은 유료이고, 연결한 클라우드 제공업체는 직접 요금을 청구합니다."
          },
          {
            "q": "오프라인에서 쓸 수 있습니까?",
            "a": "개발사에 따르면 설정 후 로컬 모드에서는 녹음, 받아쓰기, 요약, 질문이 오프라인으로 작동합니다. 모델 다운로드, 업데이트, 연동 서비스에는 네트워크가 필요합니다."
          },
          {
            "q": "통계는 어떻게 끕니까?",
            "a": "문서는 Settings → Advanced를 안내합니다. 첫 설정 화면에서도 익명 사용 통계를 묻습니다."
          },
          {
            "q": "Intel Mac에서 실행됩니까?",
            "a": "현재 버전은 지원하지 않습니다. 개발사에 따르면 0.3.8이 Intel Mac을 지원한 마지막 버전입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "StenoAI의 장점은 기본 로컬 처리, 공개된 코드, 회의에 봇이 없다는 점, 문서화된 AI 도구 연동입니다.",
          "반면 통계가 처음부터 켜져 있고 Windows·Linux 빌드는 아직 알파입니다. PromptQuorum은 앱을 테스트하지 않았습니다.",
          "기밀 회의 전에는 필요하면 통계를 끄고 요약 모델을 로컬로 두며 시스템 소리가 녹음됐는지 확인하십시오."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[stenoai.co: 제품 소개와 회사 표기](https://stenoai.co)",
          "[다운로드 페이지: 지원 플랫폼](https://stenoai.co/download/)",
          "[개인정보 처리방침](https://stenoai.co/privacy/)",
          "[서비스 약관](https://stenoai.co/terms/)",
          "[기기 내 처리: 통계와 클라우드 옵션](https://docs.stenoai.co/privacy/how-on-device-works)",
          "[설치: 요구 사양](https://docs.stenoai.co/getting-started/installation)",
          "[GitHub README: 모델, 플랫폼, 기능](https://github.com/stenolabs/stenoai)",
          "[0.9.1 릴리스: 날짜와 파일](https://github.com/stenolabs/stenoai/releases/tag/v0.9.1)",
          "[Issue 694: 시스템 소리 누락 사용자 보고](https://github.com/stenolabs/stenoai/issues/694)"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 음성·오디오 AI 비교](/ko/power-local-llm/local-llm-voice-audio-compared)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    },
  },
}
