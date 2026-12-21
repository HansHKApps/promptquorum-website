// Aloe Scribe Review: closed-source meeting notetaker for Mac and Windows with on-device transcription and summaries
// Slug: aloe-scribe-review
// Facts read 2026-12-21 from aloescribe.ai (home, privacy, security, terms, buy, refunds, vs-meetily) and github.com/aloescribe/aloescribe.
// Not hands-on tested, no network capture. Speed and hardware-tuning statements come from the maker and are attributed.
// Companion to: meetily-review, anarlog-review, minutes-review, humla-review

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/aloe-scribe-review-hero-en.webp",
    "title": "Aloe Scribe Review: On-Device Meeting Notetaker",
    "seoTitle": "Aloe Scribe Review: Meeting Notes on Your Own Computer",
    "intro": "Aloe Scribe records a call on your Mac or Windows PC, transcribes it and writes a summary with models that run on that computer. This review covers what the maker documents, what goes over the network, what it costs and how it compares.",
    "metaDescription": "Aloe Scribe review: a meeting notetaker for Mac and Windows that transcribes and summarizes on your computer. Data flow, price, limits and alternatives.",
    "twitterDescription": "Aloe Scribe review: bot-free meeting notes on Mac and Windows with on-device models. Sources checked, not hands-on tested.",
    "audience": "Mac and Windows users who want meeting notes without a bot in the call and without uploading audio.",
    "readTime": "4 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aloe scribe review",
    "targetKeywords": [
      "aloe scribe review",
      "aloe scribe",
      "local meeting notetaker",
      "offline meeting transcription",
      "bot-free meeting notes"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Aloe Scribe is a meeting notetaker for Mac and Windows that transcribes and summarizes on your own computer, using models it installs during setup.** No bot joins the call. It is closed source, and this review is based on the maker’s pages, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Aloe Scribe send meeting audio to the cloud?",
        "answer": "Not according to the maker: recording, transcription and summaries run on the computer. Text leaves it only if you connect your own summary server or an AI app.",
        "bullets": [
          "Ten meetings free, then a one-time founding licence with a year of updates.",
          "Apple Silicon Macs and 64-bit Windows, with at least 8 GB of RAM.",
          "The application source is not public."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Aloe Scribe",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Aloe Scribe Does",
        "anchor": "what-is-aloe-scribe"
      },
      {
        "label": "What Stays Local and What Does Not",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Aloe Scribe vs. Alternatives",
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
            "text": "Aloe Scribe turns calls into Markdown notes on the computer that recorded them."
          },
          {
            "type": "plain-terms",
            "text": "It listens to your microphone and the call audio, writes down who said what and produces a summary, without a meeting bot."
          }
        ],
        "items": [
          "Transcription uses Parakeet for 25 European languages; Windows has an English-only Whisper backup.",
          "Summaries use a Gemma or Qwen model sized to the computer’s memory.",
          "Names voices and recognises them again in later meetings.",
          "Includes search with cited answers and a read-only MCP server.",
          "Version 1.4.9 was released in December 2026.",
          "According to the maker, summaries are written in English."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Aloe Scribe",
        "content": [
          "**Download the installer for Mac or Windows from the release page.** Speech, summary and search models are installed during a one-time setup, so allow for a large download."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[aloescribe.ai](https://aloescribe.ai)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[aloescribe.ai/privacy](https://aloescribe.ai/privacy.html)"
          },
          {
            "Item": "macOS",
            "Link": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9) (`.dmg`, Apple Silicon)"
          },
          {
            "Item": "Windows",
            "Link": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/windows-v1.4.9) (`Setup.exe`, 64-bit)"
          },
          {
            "Item": "Licence",
            "Link": "[aloescribe.ai/buy](https://aloescribe.ai/buy.html)"
          }
        ],
        "note": "Founding licences are on sale through Polar at $29.99, checked December 21, 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Aloe Scribe"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Aloe Scribe": "1.4.9"
          },
          {
            "Attribute": "Last updated",
            "Aloe Scribe": "December 16, 2026"
          },
          {
            "Attribute": "Licence",
            "Aloe Scribe": "Proprietary, closed source"
          },
          {
            "Attribute": "Platform",
            "Aloe Scribe": "macOS, Windows"
          },
          {
            "Attribute": "Models",
            "Aloe Scribe": "Installed by the app"
          },
          {
            "Attribute": "Speaker names",
            "Aloe Scribe": "Yes"
          },
          {
            "Attribute": "Live transcript",
            "Aloe Scribe": "Yes"
          },
          {
            "Attribute": "Outputs",
            "Aloe Scribe": "MCP, Markdown"
          },
          {
            "Attribute": "Minimum RAM",
            "Aloe Scribe": "8 GB"
          },
          {
            "Attribute": "Price",
            "Aloe Scribe": "10 meetings free, then $29.99"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aloe-scribe",
        "title": "What Aloe Scribe Does",
        "content": [
          "**Aloe Scribe records the microphone and the call audio as separate channels, shows a live transcript and writes a summary with decisions, action items and open questions.** Notes are plain Markdown files in a folder you choose.",
          "Action items from all meetings go on one board with owners, everyone on a call gets a contact page, and notes are filed by client or marked internal.",
          "The maker says setup picks the summary model your memory can hold, from a large Gemma 4 model down to a 4B model on smaller laptops. On PCs with built-in graphics, the maker says it times several ways of running the model while idle, keeps the fastest one that leaves room for a video call, and steps down if a call takes graphics memory mid-summary. As a maker figure: a 15-minute meeting summarized in about 73 seconds on a Radeon 780M mini PC. PromptQuorum has not measured any of this.",
          "System requirements on the website: macOS 13 or newer on Apple Silicon, or Windows 10 or 11 on a CPU with AVX2 and at least four cores. 16 GB of RAM is recommended, and more for the high-quality summary tier."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "What Stays Local and What Does Not",
        "content": [
          "**The maker states that audio, transcripts, summaries, notes and voice profiles stay on the computer, and that the app collects no analytics.** PromptQuorum did not inspect the network traffic."
        ],
        "columns": [
          "Function",
          "Where it runs"
        ],
        "rows": [
          {
            "Function": "Recording and transcription",
            "Where it runs": "On your computer"
          },
          {
            "Function": "Summaries and questions",
            "Where it runs": "On your computer by default"
          },
          {
            "Function": "Own summary server (optional)",
            "Where it runs": "That server receives the transcripts"
          },
          {
            "Function": "AI apps over MCP (off by default)",
            "Where it runs": "Their model sees the passages it requests"
          },
          {
            "Function": "Model download and updates",
            "Where it runs": "GitHub and aloescribe.ai"
          },
          {
            "Function": "Buying a licence",
            "Where it runs": "Polar; Supabase and Resend handle licence and email details"
          }
        ],
        "items": [
          "Stored voice fingerprints are biometric data in many legal systems; you can delete them in the settings.",
          "Recording rules differ by country and state. Ask for consent where the law requires it."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Aloe Scribe vs. Alternatives",
        "content": [
          "These meeting note apps are also in the directory."
        ],
        "columns": [
          "App",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "App": "Aloe Scribe",
            "Pick it when": "You want bundled models on Mac or Windows and accept closed source",
            "Price": "Paid"
          },
          {
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Pick it when": "You want an open-source app that also runs on Linux",
            "Price": "Freemium"
          },
          {
            "App": "[Anarlog](/power-local-llm/anarlog-review)",
            "Pick it when": "You want an open-source notepad with optional cloud features",
            "Price": "Freemium"
          },
          {
            "App": "[Minutes](/power-local-llm/minutes-review)",
            "Pick it when": "You want a free MIT tool that AI assistants can search",
            "Price": "Free"
          },
          {
            "App": "[Humla](/power-local-llm/humla-review)",
            "Pick it when": "You use an Apple Silicon Mac and want open source",
            "Price": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Aloe Scribe free?",
            "a": "Partly. The maker offers every feature for the first 10 meetings without an account or credit card. After that, existing notes stay readable and editable."
          },
          {
            "q": "What does the licence cover?",
            "a": "One person on their own Mac and Windows PC, with a year of updates. The founding price is $29.99; the maker says it will move to $49.99 in 2027, and renewal is listed at $19.99 a year."
          },
          {
            "q": "Is it open source?",
            "a": "No. The GitHub repository holds the website, downloads and model files; the application source is kept private."
          },
          {
            "q": "Which languages does it transcribe?",
            "a": "The maker lists 25 European languages with Parakeet TDT v3: Bulgarian, Croatian, Czech, Danish, Dutch, English, Estonian, Finnish, French, German, Greek, Hungarian, Italian, Latvian, Lithuanian, Maltese, Polish, Portuguese, Romanian, Russian, Slovak, Slovenian, Spanish, Swedish and Ukrainian. Windows PCs with an NVIDIA card use Whisper, which is English only. Summaries are written in English."
          },
          {
            "q": "Can I use Ollama or LM Studio?",
            "a": "Yes, optionally: the app accepts a server with an OpenAI-style chat interface for summaries."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Aloe Scribe’s case is convenience: models come with the app, the summary model is matched to the computer, and there is a Windows build alongside the Mac one.",
          "Weigh that against closed source, no Linux version and a paid licence after the trial. The privacy statements are the maker’s; PromptQuorum has not tested the app.",
          "Check the languages first: summaries are in English, and the maker says Windows PCs with an NVIDIA card transcribe English only."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[aloescribe.ai](https://aloescribe.ai/): features, requirements and price.",
          "[Security](https://aloescribe.ai/security.html): what the app does and sends.",
          "[Privacy](https://aloescribe.ai/privacy.html): data handling.",
          "[Terms](https://aloescribe.ai/terms.html): company and licence terms.",
          "[Buy](https://aloescribe.ai/buy.html): licence price and seller.",
          "[Aloe Scribe vs Meetily](https://aloescribe.ai/vs-meetily.html): the maker’s comparison.",
          "[GitHub README](https://github.com/aloescribe/aloescribe): models and repository contents.",
          "[Release 1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9): version and release date."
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
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/aloe-scribe-review-hero-de.webp",
    "title": "Aloe Scribe Test: Meeting-Notizen direkt auf dem Rechner",
    "seoTitle": "Aloe Scribe Test: Meeting-Notizen auf dem eigenen PC",
    "intro": "Aloe Scribe nimmt Gespräche auf dem Mac oder Windows-PC auf, transkribiert sie und erstellt eine Zusammenfassung mit Modellen, die auf diesem Rechner laufen. Dieser Test zeigt, was der Hersteller dokumentiert, was über das Netz geht, was es kostet und welche Alternativen es gibt.",
    "metaDescription": "Aloe Scribe Test: Meeting-Notizprogramm für Mac und Windows, das auf dem eigenen Rechner transkribiert und zusammenfasst. Datenfluss, Preis und Grenzen.",
    "twitterDescription": "Aloe Scribe Test: Meeting-Notizen ohne Bot auf Mac und Windows mit lokalen Modellen. Quellen geprüft, nicht selbst getestet.",
    "audience": "Mac- und Windows-Nutzer, die Besprechungsnotizen ohne Bot im Anruf und ohne Audio-Upload möchten.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aloe scribe test",
    "targetKeywords": [
      "aloe scribe test",
      "aloe scribe",
      "meeting protokoll lokale ki",
      "meetings offline transkribieren",
      "meeting notizen ohne bot"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Aloe Scribe ist ein Meeting-Notizprogramm für Mac und Windows, das auf dem eigenen Rechner transkribiert und zusammenfasst, mit Modellen aus der Einrichtung.** Kein Bot tritt dem Anruf bei. Der Quellcode ist nicht offen, und dieser Test beruht auf den Seiten des Herstellers, nicht auf eigener Erprobung.",
    "quickAnswerTop": {
      "de": {
        "question": "Schickt Aloe Scribe Meeting-Audio in die Cloud?",
        "answer": "Laut Hersteller nicht: Aufnahme, Transkription und Zusammenfassung laufen auf dem Rechner. Text verlässt ihn nur, wenn Sie einen eigenen Server oder eine KI-App verbinden.",
        "bullets": [
          "Zehn Meetings kostenlos, danach eine einmalige Gründerlizenz mit einem Jahr Updates.",
          "Macs mit Apple Silicon und 64-Bit-Windows, ab 8 GB Arbeitsspeicher.",
          "Der Quellcode der Anwendung ist nicht öffentlich."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Aloe Scribe herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Aloe Scribe macht",
        "anchor": "what-is-aloe-scribe"
      },
      {
        "label": "Was lokal bleibt und was nicht",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Aloe Scribe und Alternativen",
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
            "text": "Aloe Scribe macht aus Gesprächen Markdown-Notizen auf dem Rechner, der sie aufgenommen hat."
          },
          {
            "type": "plain-terms",
            "text": "Es hört Mikrofon und Gesprächston mit, hält fest, wer was gesagt hat, und erstellt eine Zusammenfassung, ohne Meeting-Bot."
          }
        ],
        "items": [
          "Die Transkription nutzt Parakeet für 25 europäische Sprachen; unter Windows gibt es als Ausweichmodell Whisper, nur für Englisch.",
          "Zusammenfassungen erzeugt ein Gemma- oder Qwen-Modell passend zum Arbeitsspeicher.",
          "Benennt Stimmen und erkennt sie in späteren Meetings wieder.",
          "Mit Suche samt belegten Antworten und einem MCP-Server nur zum Lesen.",
          "Version 1.4.9 erschien im Dezember 2026.",
          "Laut Hersteller werden die Zusammenfassungen auf Englisch geschrieben."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Aloe Scribe herunterladen",
        "content": [
          "**Den Installer für Mac oder Windows gibt es auf der Release-Seite.** Sprach-, Zusammenfassungs- und Suchmodelle werden bei der einmaligen Einrichtung installiert, rechnen Sie also mit einem großen Download."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[aloescribe.ai](https://aloescribe.ai)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[aloescribe.ai/privacy](https://aloescribe.ai/privacy.html)"
          },
          {
            "Angebot": "macOS",
            "Link": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9) (`.dmg`, Apple Silicon)"
          },
          {
            "Angebot": "Windows",
            "Link": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/windows-v1.4.9) (`Setup.exe`, 64-bit)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[aloescribe.ai/buy](https://aloescribe.ai/buy.html)"
          }
        ],
        "note": "Gründerlizenzen werden über Polar für 29,99 $ verkauft, geprüft am 21. Dezember 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Aloe Scribe"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Aloe Scribe": "1.4.9"
          },
          {
            "Merkmal": "Letztes Update",
            "Aloe Scribe": "16. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Aloe Scribe": "Proprietär, nicht quelloffen"
          },
          {
            "Merkmal": "Plattform",
            "Aloe Scribe": "macOS, Windows"
          },
          {
            "Merkmal": "Modelle",
            "Aloe Scribe": "Von der App installiert"
          },
          {
            "Merkmal": "Sprechernamen",
            "Aloe Scribe": "Ja"
          },
          {
            "Merkmal": "Live-Transkript",
            "Aloe Scribe": "Ja"
          },
          {
            "Merkmal": "Ausgaben",
            "Aloe Scribe": "MCP, Markdown"
          },
          {
            "Merkmal": "Mindest-RAM",
            "Aloe Scribe": "8 GB"
          },
          {
            "Merkmal": "Preis",
            "Aloe Scribe": "10 Meetings gratis, dann 29,99 $"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aloe-scribe",
        "title": "Was Aloe Scribe macht",
        "content": [
          "**Aloe Scribe nimmt Mikrofon und Gesprächston als getrennte Kanäle auf, zeigt ein Live-Transkript und schreibt eine Zusammenfassung mit Entscheidungen, Aufgaben und offenen Fragen.** Die Notizen sind Markdown-Dateien in einem Ordner Ihrer Wahl.",
          "Aufgaben aus allen Meetings landen mit Verantwortlichen auf einer Tafel, jede Person im Gespräch erhält eine Kontaktseite, und Notizen werden nach Kunde abgelegt oder als intern markiert.",
          "Laut Hersteller wählt die Einrichtung das Zusammenfassungsmodell nach Arbeitsspeicher, vom großen Gemma-4-Modell bis zu einem 4B-Modell auf kleineren Notebooks. Auf PCs mit integrierter Grafik misst die App laut Hersteller im Leerlauf mehrere Ausführungswege, behält den schnellsten, der Platz für einen Videoanruf lässt, und schaltet herunter, wenn ein Anruf mitten in der Zusammenfassung Grafikspeicher belegt. Herstellerangabe: ein 15-minütiges Meeting in etwa 73 Sekunden auf einem Mini-PC mit Radeon 780M. PromptQuorum hat nichts davon gemessen.",
          "Systemanforderungen laut Website: macOS 13 oder neuer auf Apple Silicon oder Windows 10 oder 11 mit AVX2-fähiger CPU und mindestens vier Kernen. Empfohlen sind 16 GB RAM, für die hochwertige Stufe mehr."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "Was lokal bleibt und was nicht",
        "content": [
          "**Laut Hersteller bleiben Audio, Transkripte, Zusammenfassungen, Notizen und Stimmprofile auf dem Rechner, und die App erhebt keine Nutzungsanalysen.** PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        ],
        "columns": [
          "Funktion",
          "Wo sie läuft"
        ],
        "rows": [
          {
            "Funktion": "Aufnahme und Transkription",
            "Wo sie läuft": "Auf dem Rechner"
          },
          {
            "Funktion": "Zusammenfassungen und Fragen",
            "Wo sie läuft": "Standardmäßig auf dem Rechner"
          },
          {
            "Funktion": "Eigener Modellserver (optional)",
            "Wo sie läuft": "Der Server erhält die Transkripte"
          },
          {
            "Funktion": "KI-Apps über MCP (ab Werk aus)",
            "Wo sie läuft": "Deren Modell sieht angefragte Passagen"
          },
          {
            "Funktion": "Modell-Download und Updates",
            "Wo sie läuft": "GitHub und aloescribe.ai"
          },
          {
            "Funktion": "Lizenzkauf",
            "Wo sie läuft": "Polar; Supabase und Resend verarbeiten Lizenz- und E-Mail-Daten"
          }
        ],
        "items": [
          "Gespeicherte Stimmabdrücke gelten in vielen Rechtsordnungen als biometrische Daten; sie lassen sich in den Einstellungen löschen.",
          "Die Regeln für Aufnahmen unterscheiden sich je nach Land. Holen Sie die Einwilligung ein, wo das Recht sie verlangt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Aloe Scribe und Alternativen",
        "content": [
          "Diese Meeting-Notiz-Apps stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "App",
          "Passend, wenn",
          "Preis"
        ],
        "rows": [
          {
            "App": "Aloe Scribe",
            "Passend, wenn": "Sie mitgelieferte Modelle für Mac oder Windows wollen und geschlossenen Code akzeptieren",
            "Preis": "Kostenpflichtig"
          },
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Passend, wenn": "Sie eine quelloffene App suchen, die auch unter Linux läuft",
            "Preis": "Freemium"
          },
          {
            "App": "[Anarlog](/de/power-local-llm/anarlog-review)",
            "Passend, wenn": "Sie ein quelloffenes Notizwerkzeug mit optionalen Cloud-Funktionen wollen",
            "Preis": "Freemium"
          },
          {
            "App": "[Minutes](/de/power-local-llm/minutes-review)",
            "Passend, wenn": "Sie ein kostenloses MIT-Werkzeug wollen, das KI-Assistenten durchsuchen",
            "Preis": "Kostenlos"
          },
          {
            "App": "[Humla](/de/power-local-llm/humla-review)",
            "Passend, wenn": "Sie einen Mac mit Apple Silicon nutzen und quelloffene Software wollen",
            "Preis": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Aloe Scribe kostenlos?",
            "a": "Teilweise. Laut Hersteller sind für die ersten 10 Meetings alle Funktionen ohne Konto und Kreditkarte nutzbar. Danach bleiben vorhandene Notizen les- und bearbeitbar."
          },
          {
            "q": "Was umfasst die Lizenz?",
            "a": "Eine Person auf eigenem Mac und Windows-PC, mit einem Jahr Updates. Der Gründerpreis beträgt 29,99 $; laut Hersteller steigt er 2027 auf 49,99 $, die Verlängerung ist mit 19,99 $ pro Jahr angegeben."
          },
          {
            "q": "Ist es quelloffen?",
            "a": "Nein. Das GitHub-Repository enthält Website, Downloads und Modelldateien; der Quellcode der Anwendung ist privat."
          },
          {
            "q": "Welche Sprachen werden transkribiert?",
            "a": "Der Hersteller nennt 25 europäische Sprachen mit Parakeet TDT v3: Bulgarisch, Kroatisch, Tschechisch, Dänisch, Niederländisch, Englisch, Estnisch, Finnisch, Französisch, Deutsch, Griechisch, Ungarisch, Italienisch, Lettisch, Litauisch, Maltesisch, Polnisch, Portugiesisch, Rumänisch, Russisch, Slowakisch, Slowenisch, Spanisch, Schwedisch und Ukrainisch. Windows-PCs mit NVIDIA-Karte nutzen Whisper, nur für Englisch. Zusammenfassungen erscheinen auf Englisch."
          },
          {
            "q": "Kann ich Ollama oder LM Studio nutzen?",
            "a": "Ja, optional: Die App akzeptiert für Zusammenfassungen einen Server mit Chat-Schnittstelle im OpenAI-Format."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Für Aloe Scribe spricht die Bequemlichkeit: Die Modelle kommen mit der App, das Zusammenfassungsmodell wird auf den Rechner abgestimmt, und neben der Mac-Version gibt es eine für Windows.",
          "Dagegen stehen geschlossener Quellcode, keine Linux-Version und eine kostenpflichtige Lizenz nach der Testphase. Die Datenschutzaussagen stammen vom Hersteller; PromptQuorum hat die App nicht getestet.",
          "Prüfen Sie zuerst die Sprachen: Die Zusammenfassungen sind englisch, und laut Hersteller transkribieren Windows-PCs mit NVIDIA-Karte nur Englisch."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[aloescribe.ai](https://aloescribe.ai/): Funktionen, Anforderungen und Preis.",
          "[Security](https://aloescribe.ai/security.html): was die App tut und sendet.",
          "[Privacy](https://aloescribe.ai/privacy.html): Datenverarbeitung.",
          "[Terms](https://aloescribe.ai/terms.html): Unternehmen und Lizenzbedingungen.",
          "[Buy](https://aloescribe.ai/buy.html): Lizenzpreis und Verkäufer.",
          "[Aloe Scribe vs Meetily](https://aloescribe.ai/vs-meetily.html): Vergleich des Herstellers.",
          "[GitHub README](https://github.com/aloescribe/aloescribe): Modelle und Repository-Inhalt.",
          "[Release 1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9): Version und Veröffentlichungsdatum."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale KI für Sprache und Audio im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared)",
          "[Verzeichnis lokaler KI-Apps](/de/directory)"
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/aloe-scribe-review-hero-fr.webp",
    "title": "Test Aloe Scribe : notes de réunion sur votre ordinateur",
    "seoTitle": "Aloe Scribe : test du preneur de notes local sur PC",
    "intro": "Aloe Scribe enregistre un appel sur votre Mac ou PC Windows, le transcrit et rédige un résumé avec des modèles exécutés sur cet ordinateur. Ce test présente ce que documente l’éditeur, ce qui passe par le réseau, le prix et les alternatives.",
    "metaDescription": "Test d’Aloe Scribe : notes de réunion sur Mac et Windows, avec transcription et résumé sur votre ordinateur. Flux de données, prix, limites, alternatives.",
    "twitterDescription": "Test d’Aloe Scribe : notes de réunion sans bot sur Mac et Windows, modèles locaux. Sources vérifiées, application non testée.",
    "audience": "Utilisateurs de Mac et Windows qui veulent des notes de réunion sans bot dans l’appel et sans envoi de l’audio.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aloe scribe avis",
    "targetKeywords": [
      "aloe scribe avis",
      "aloe scribe",
      "compte rendu de réunion ia locale",
      "transcription de réunion hors ligne",
      "notes de réunion sans bot"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Aloe Scribe est un preneur de notes de réunion pour Mac et Windows qui transcrit et résume sur votre ordinateur, avec des modèles installés à la configuration.** Aucun bot ne rejoint l’appel. Le code n’est pas ouvert, et ce test s’appuie sur les pages de l’éditeur, non sur un essai.",
    "quickAnswerTop": {
      "fr": {
        "question": "Aloe Scribe envoie-t-il l’audio des réunions dans le cloud ?",
        "answer": "Pas selon l’éditeur : enregistrement, transcription et résumés s’exécutent sur l’ordinateur. Du texte n’en sort que si vous connectez votre propre serveur ou une application d’IA.",
        "bullets": [
          "Dix réunions gratuites, puis une licence fondateur à paiement unique avec un an de mises à jour.",
          "Mac Apple Silicon et Windows 64 bits, avec au moins 8 Go de RAM.",
          "Le code source de l’application n’est pas public."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Télécharger Aloe Scribe",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Aloe Scribe",
        "anchor": "what-is-aloe-scribe"
      },
      {
        "label": "Ce qui reste local et ce qui ne le reste pas",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Aloe Scribe face aux alternatives",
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
            "text": "Aloe Scribe transforme les appels en notes Markdown sur l’ordinateur qui les a enregistrés."
          },
          {
            "type": "plain-terms",
            "text": "Il écoute le micro et le son de l’appel, note qui a dit quoi et produit un résumé, sans bot de réunion."
          }
        ],
        "items": [
          "La transcription utilise Parakeet pour 25 langues européennes ; sous Windows, Whisper sert de secours en anglais uniquement.",
          "Les résumés viennent d’un modèle Gemma ou Qwen adapté à la mémoire.",
          "Nomme les voix et les reconnaît lors des réunions suivantes.",
          "Comprend une recherche avec réponses sourcées et un serveur MCP en lecture seule.",
          "La version 1.4.9 est sortie en décembre 2026.",
          "Selon l’éditeur, les résumés sont rédigés en anglais."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger Aloe Scribe",
        "content": [
          "**Téléchargez l’installateur Mac ou Windows depuis la page de version.** Les modèles de parole, de résumé et de recherche s’installent lors d’une configuration unique : prévoyez un gros téléchargement."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[aloescribe.ai](https://aloescribe.ai)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[aloescribe.ai/privacy](https://aloescribe.ai/privacy.html)"
          },
          {
            "Élément": "macOS",
            "Lien": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9) (`.dmg`, Apple Silicon)"
          },
          {
            "Élément": "Windows",
            "Lien": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/windows-v1.4.9) (`Setup.exe`, 64-bit)"
          },
          {
            "Élément": "Licence",
            "Lien": "[aloescribe.ai/buy](https://aloescribe.ai/buy.html)"
          }
        ],
        "note": "Les licences fondateur sont vendues via Polar à 29,99 $, vérifié le 21 décembre 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Aloe Scribe"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Aloe Scribe": "1.4.9"
          },
          {
            "Critère": "Dernière mise à jour",
            "Aloe Scribe": "16 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Aloe Scribe": "Propriétaire, code fermé"
          },
          {
            "Critère": "Plateforme",
            "Aloe Scribe": "macOS, Windows"
          },
          {
            "Critère": "Modèles",
            "Aloe Scribe": "Installés par l’application"
          },
          {
            "Critère": "Noms des intervenants",
            "Aloe Scribe": "Oui"
          },
          {
            "Critère": "Transcription en direct",
            "Aloe Scribe": "Oui"
          },
          {
            "Critère": "Sorties",
            "Aloe Scribe": "MCP, Markdown"
          },
          {
            "Critère": "RAM minimale",
            "Aloe Scribe": "8 GB"
          },
          {
            "Critère": "Prix",
            "Aloe Scribe": "10 réunions, puis 29,99 $"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aloe-scribe",
        "title": "Ce que fait Aloe Scribe",
        "content": [
          "**Aloe Scribe enregistre le micro et le son de l’appel sur deux pistes, affiche une transcription en direct et rédige un résumé avec décisions, actions et questions ouvertes.** Les notes sont des fichiers Markdown dans le dossier de votre choix.",
          "Les actions de toutes les réunions figurent sur un seul tableau avec un responsable, chaque participant obtient une fiche contact et les notes sont classées par client ou marquées internes.",
          "Selon l’éditeur, la configuration choisit le modèle de résumé que la mémoire peut accueillir, d’un grand Gemma 4 à un modèle 4B sur les petits portables. Sur les PC à graphique intégré, il dit chronométrer plusieurs modes d’exécution au repos, garder le plus rapide qui laisse de la place à la visio et réduire la voilure si un appel prend de la mémoire graphique. Chiffre de l’éditeur : environ 73 secondes pour résumer 15 minutes de réunion sur un mini PC Radeon 780M. PromptQuorum n’a rien mesuré.",
          "Configuration indiquée par le site : macOS 13 ou plus récent sur Apple Silicon, ou Windows 10 ou 11 avec un processeur AVX2 d’au moins quatre cœurs. 16 Go de RAM sont recommandés, davantage pour le niveau haute qualité."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "Ce qui reste local et ce qui ne le reste pas",
        "content": [
          "**L’éditeur indique que l’audio, les transcriptions, les résumés, les notes et les profils vocaux restent sur l’ordinateur, et que l’application ne collecte aucune statistique.** PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "columns": [
          "Fonction",
          "Lieu d’exécution"
        ],
        "rows": [
          {
            "Fonction": "Enregistrement et transcription",
            "Lieu d’exécution": "Sur votre ordinateur"
          },
          {
            "Fonction": "Résumés et questions",
            "Lieu d’exécution": "Sur votre ordinateur par défaut"
          },
          {
            "Fonction": "Serveur de résumé personnel",
            "Lieu d’exécution": "Ce serveur reçoit les transcriptions"
          },
          {
            "Fonction": "Applications d’IA via MCP",
            "Lieu d’exécution": "Leur modèle voit les passages demandés"
          },
          {
            "Fonction": "Modèles et mises à jour",
            "Lieu d’exécution": "GitHub et aloescribe.ai"
          },
          {
            "Fonction": "Achat d’une licence",
            "Lieu d’exécution": "Polar ; Supabase et Resend traitent les données de licence et d’e-mail"
          }
        ],
        "items": [
          "Les empreintes vocales enregistrées sont des données biométriques dans de nombreux droits ; vous pouvez les supprimer dans les réglages.",
          "Les règles d’enregistrement varient selon les pays. Demandez l’accord des participants lorsque la loi l’exige."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Aloe Scribe face aux alternatives",
        "content": [
          "Ces applications de notes de réunion figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Application",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Application": "Aloe Scribe",
            "À choisir si": "Vous voulez des modèles fournis sur Mac ou Windows et acceptez le code fermé",
            "Prix": "Payant"
          },
          {
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "À choisir si": "Vous voulez une application open source qui tourne aussi sous Linux",
            "Prix": "Freemium"
          },
          {
            "Application": "[Anarlog](/fr/power-local-llm/anarlog-review)",
            "À choisir si": "Vous voulez un bloc-notes open source avec des options cloud",
            "Prix": "Freemium"
          },
          {
            "Application": "[Minutes](/fr/power-local-llm/minutes-review)",
            "À choisir si": "Vous voulez un outil MIT gratuit que des assistants IA peuvent interroger",
            "Prix": "Gratuit"
          },
          {
            "Application": "[Humla](/fr/power-local-llm/humla-review)",
            "À choisir si": "Vous avez un Mac Apple Silicon et voulez de l’open source",
            "Prix": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Aloe Scribe est-il gratuit ?",
            "a": "En partie. L’éditeur ouvre toutes les fonctions pour les 10 premières réunions, sans compte ni carte. Ensuite, les notes existantes restent lisibles et modifiables."
          },
          {
            "q": "Que couvre la licence ?",
            "a": "Une personne sur son Mac et son PC Windows, avec un an de mises à jour. Le prix fondateur est de 29,99 $ ; l’éditeur annonce 49,99 $ en 2027 et un renouvellement à 19,99 $ par an."
          },
          {
            "q": "Est-il open source ?",
            "a": "Non. Le dépôt GitHub contient le site, les téléchargements et les modèles ; le code de l’application reste privé."
          },
          {
            "q": "Quelles langues sont transcrites ?",
            "a": "L’éditeur indique 25 langues européennes avec Parakeet TDT v3 : bulgare, croate, tchèque, danois, néerlandais, anglais, estonien, finnois, français, allemand, grec, hongrois, italien, letton, lituanien, maltais, polonais, portugais, roumain, russe, slovaque, slovène, espagnol, suédois et ukrainien. Les PC Windows à carte NVIDIA utilisent Whisper, en anglais uniquement. Les résumés sont en anglais."
          },
          {
            "q": "Puis-je utiliser Ollama ou LM Studio ?",
            "a": "Oui, en option : l’application accepte pour les résumés un serveur doté d’une interface de chat au format OpenAI."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "L’atout d’Aloe Scribe est la simplicité : les modèles viennent avec l’application, celui du résumé est adapté à la machine, et il existe une version Windows en plus de la version Mac.",
          "En face : code fermé, pas de version Linux et licence payante après l’essai. Les affirmations sur la confidentialité sont celles de l’éditeur ; PromptQuorum n’a pas testé l’application.",
          "Vérifiez d’abord les langues : les résumés sont en anglais et, selon l’éditeur, les PC Windows à carte NVIDIA ne transcrivent que l’anglais."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[aloescribe.ai](https://aloescribe.ai/): fonctions, configuration et prix.",
          "[Security](https://aloescribe.ai/security.html): ce que fait et envoie l’application.",
          "[Privacy](https://aloescribe.ai/privacy.html): traitement des données.",
          "[Terms](https://aloescribe.ai/terms.html): société et conditions de licence.",
          "[Buy](https://aloescribe.ai/buy.html): prix de la licence et vendeur.",
          "[Aloe Scribe vs Meetily](https://aloescribe.ai/vs-meetily.html): comparatif de l’éditeur.",
          "[GitHub README](https://github.com/aloescribe/aloescribe): modèles et contenu du dépôt.",
          "[Release 1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9): version et date de sortie."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[IA locale pour la voix et l’audio : comparatif](/fr/power-local-llm/local-llm-voice-audio-compared)",
          "[Annuaire des applications d’IA locale](/fr/directory)"
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/aloe-scribe-review-hero-es.webp",
    "title": "Análisis de Aloe Scribe: notas de reuniones en tu equipo",
    "seoTitle": "Aloe Scribe: análisis del tomador de notas local",
    "intro": "Aloe Scribe graba una llamada en tu Mac o PC con Windows, la transcribe y redacta un resumen con modelos que se ejecutan en ese equipo. Este análisis cubre lo que documenta el fabricante, qué pasa por la red, cuánto cuesta y qué alternativas hay.",
    "metaDescription": "Análisis de Aloe Scribe: notas de reuniones para Mac y Windows que transcribe y resume en tu propio equipo. Flujo de datos, precio, límites y alternativas.",
    "twitterDescription": "Análisis de Aloe Scribe: notas sin bot en Mac y Windows con modelos en el equipo. Fuentes revisadas, sin prueba práctica.",
    "audience": "Usuarios de Mac y Windows que quieren notas de reuniones sin un bot en la llamada y sin subir el audio.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aloe scribe opiniones",
    "targetKeywords": [
      "aloe scribe opiniones",
      "aloe scribe",
      "notas de reuniones con ia local",
      "transcribir reuniones sin conexión",
      "notas de reunión sin bot"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Aloe Scribe es un tomador de notas de reuniones para Mac y Windows que transcribe y resume en tu equipo, con modelos que instala al configurarse.** Ningún bot entra en la llamada. Su código no es abierto, y este análisis se basa en las páginas del fabricante, no en una prueba.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Envía Aloe Scribe el audio de las reuniones a la nube?",
        "answer": "No según el fabricante: grabación, transcripción y resúmenes se ejecutan en el equipo. El texto solo sale si conectas tu propio servidor o una aplicación de IA.",
        "bullets": [
          "Diez reuniones gratis y después una licencia fundadora de pago único con un año de actualizaciones.",
          "Mac con Apple Silicon y Windows de 64 bits, con al menos 8 GB de RAM.",
          "El código fuente de la aplicación no es público."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descargar Aloe Scribe",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Aloe Scribe",
        "anchor": "what-is-aloe-scribe"
      },
      {
        "label": "Qué se queda en local y qué no",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Aloe Scribe frente a las alternativas",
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
            "text": "Aloe Scribe convierte las llamadas en notas Markdown en el mismo equipo que las grabó."
          },
          {
            "type": "plain-terms",
            "text": "Escucha tu micrófono y el audio de la llamada, anota quién dijo qué y genera un resumen, sin bot de reunión."
          }
        ],
        "items": [
          "La transcripción usa Parakeet para 25 idiomas europeos; en Windows, Whisper es el respaldo solo para inglés.",
          "Los resúmenes usan un modelo Gemma o Qwen ajustado a la memoria.",
          "Pone nombre a las voces y las reconoce en reuniones posteriores.",
          "Incluye búsqueda con respuestas citadas y un servidor MCP de solo lectura.",
          "La versión 1.4.9 salió en diciembre de 2026.",
          "Según el fabricante, los resúmenes se escriben en inglés."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar Aloe Scribe",
        "content": [
          "**Descarga el instalador para Mac o Windows desde la página de la versión.** Los modelos de voz, resumen y búsqueda se instalan en una configuración única, así que cuenta con una descarga grande."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[aloescribe.ai](https://aloescribe.ai)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[aloescribe.ai/privacy](https://aloescribe.ai/privacy.html)"
          },
          {
            "Elemento": "macOS",
            "Enlace": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9) (`.dmg`, Apple Silicon)"
          },
          {
            "Elemento": "Windows",
            "Enlace": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/windows-v1.4.9) (`Setup.exe`, 64-bit)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[aloescribe.ai/buy](https://aloescribe.ai/buy.html)"
          }
        ],
        "note": "Las licencias fundador se venden a través de Polar por 29,99 $, comprobado el 21 de diciembre de 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Característica",
          "Aloe Scribe"
        ],
        "rows": [
          {
            "Característica": "Versión",
            "Aloe Scribe": "1.4.9"
          },
          {
            "Característica": "Última actualización",
            "Aloe Scribe": "16 de diciembre de 2026"
          },
          {
            "Característica": "Licencia",
            "Aloe Scribe": "Propietaria, código cerrado"
          },
          {
            "Característica": "Plataforma",
            "Aloe Scribe": "macOS, Windows"
          },
          {
            "Característica": "Modelos",
            "Aloe Scribe": "Los instala la app"
          },
          {
            "Característica": "Nombres de hablantes",
            "Aloe Scribe": "Sí"
          },
          {
            "Característica": "Transcripción en vivo",
            "Aloe Scribe": "Sí"
          },
          {
            "Característica": "Salidas",
            "Aloe Scribe": "MCP, Markdown"
          },
          {
            "Característica": "RAM mínima",
            "Aloe Scribe": "8 GB"
          },
          {
            "Característica": "Precio",
            "Aloe Scribe": "10 reuniones, luego 29,99 $"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aloe-scribe",
        "title": "Qué hace Aloe Scribe",
        "content": [
          "**Aloe Scribe graba el micrófono y el audio de la llamada en canales separados, muestra la transcripción en vivo y redacta un resumen con decisiones, tareas y preguntas abiertas.** Las notas son archivos Markdown en la carpeta que elijas.",
          "Las tareas de todas las reuniones van a un único tablero con responsables, cada persona de la llamada tiene una ficha de contacto y las notas se archivan por cliente o como internas.",
          "Según el fabricante, la configuración elige el modelo de resumen que cabe en la memoria, desde un Gemma 4 grande hasta un modelo 4B en portátiles modestos. En PC con gráficos integrados dice que cronometra varias formas de ejecutar el modelo en reposo, se queda con la más rápida que deje margen para una videollamada y reduce la exigencia si una llamada ocupa memoria gráfica. Cifra del fabricante: una reunión de 15 minutos resumida en unos 73 segundos en un mini PC con Radeon 780M. PromptQuorum no ha medido nada de esto.",
          "Requisitos según la web: macOS 13 o posterior en Apple Silicon, o Windows 10 u 11 con un procesador AVX2 de al menos cuatro núcleos. Se recomiendan 16 GB de RAM, y más para el nivel de alta calidad."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "Qué se queda en local y qué no",
        "content": [
          "**El fabricante afirma que el audio, las transcripciones, los resúmenes, las notas y los perfiles de voz se quedan en el equipo, y que la aplicación no recopila analíticas.** PromptQuorum no ha inspeccionado el tráfico de red."
        ],
        "columns": [
          "Función",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Función": "Grabación y transcripción",
            "Dónde se ejecuta": "En tu equipo"
          },
          {
            "Función": "Resúmenes y preguntas",
            "Dónde se ejecuta": "En tu equipo por defecto"
          },
          {
            "Función": "Servidor propio (opcional)",
            "Dónde se ejecuta": "Ese servidor recibe las transcripciones"
          },
          {
            "Función": "Aplicaciones de IA vía MCP",
            "Dónde se ejecuta": "Su modelo ve los fragmentos que pide"
          },
          {
            "Función": "Modelos y actualizaciones",
            "Dónde se ejecuta": "GitHub y aloescribe.ai"
          },
          {
            "Función": "Compra de licencia",
            "Dónde se ejecuta": "Polar; Supabase y Resend tratan datos de licencia y correo"
          }
        ],
        "items": [
          "Las huellas de voz guardadas son datos biométricos en muchas legislaciones; puedes borrarlas en los ajustes.",
          "Las normas de grabación varían según el país. Pide consentimiento cuando la ley lo exija."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Aloe Scribe frente a las alternativas",
        "content": [
          "Estas aplicaciones de notas de reuniones también están en el directorio."
        ],
        "columns": [
          "Aplicación",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Aplicación": "Aloe Scribe",
            "Elígela si": "Quieres modelos incluidos en Mac o Windows y aceptas el código cerrado",
            "Precio": "De pago"
          },
          {
            "Aplicación": "[Meetily](/es/power-local-llm/meetily-review)",
            "Elígela si": "Quieres una app de código abierto que también funcione en Linux",
            "Precio": "Freemium"
          },
          {
            "Aplicación": "[Anarlog](/es/power-local-llm/anarlog-review)",
            "Elígela si": "Quieres un bloc de notas abierto con funciones opcionales en la nube",
            "Precio": "Freemium"
          },
          {
            "Aplicación": "[Minutes](/es/power-local-llm/minutes-review)",
            "Elígela si": "Quieres una herramienta MIT gratuita que los asistentes de IA puedan consultar",
            "Precio": "Gratis"
          },
          {
            "Aplicación": "[Humla](/es/power-local-llm/humla-review)",
            "Elígela si": "Usas un Mac con Apple Silicon y quieres código abierto",
            "Precio": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Aloe Scribe es gratis?",
            "a": "En parte. El fabricante ofrece todas las funciones en las 10 primeras reuniones, sin cuenta ni tarjeta. Después, las notas existentes se pueden seguir leyendo y editando."
          },
          {
            "q": "¿Qué cubre la licencia?",
            "a": "A una persona en su propio Mac y PC con Windows, con un año de actualizaciones. El precio fundador es de 29,99 $; el fabricante anuncia 49,99 $ en 2027 y una renovación de 19,99 $ al año."
          },
          {
            "q": "¿Es de código abierto?",
            "a": "No. El repositorio de GitHub contiene la web, las descargas y los modelos; el código de la aplicación es privado."
          },
          {
            "q": "¿Qué idiomas transcribe?",
            "a": "El fabricante indica 25 idiomas europeos con Parakeet TDT v3: búlgaro, croata, checo, danés, neerlandés, inglés, estonio, finés, francés, alemán, griego, húngaro, italiano, letón, lituano, maltés, polaco, portugués, rumano, ruso, eslovaco, esloveno, español, sueco y ucraniano. Los PC con Windows y tarjeta NVIDIA usan Whisper, solo en inglés. Los resúmenes salen en inglés."
          },
          {
            "q": "¿Puedo usar Ollama o LM Studio?",
            "a": "Sí, de forma opcional: la aplicación admite para los resúmenes un servidor con interfaz de chat al estilo de OpenAI."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "El punto fuerte de Aloe Scribe es la comodidad: los modelos vienen con la app, el de resumen se ajusta al equipo y hay versión para Windows además de Mac.",
          "En contra: código cerrado, sin versión para Linux y licencia de pago tras la prueba. Las afirmaciones de privacidad son del fabricante; PromptQuorum no ha probado la aplicación.",
          "Comprueba antes los idiomas: los resúmenes salen en inglés y, según el fabricante, los PC con Windows y tarjeta NVIDIA solo transcriben inglés."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[aloescribe.ai](https://aloescribe.ai/): funciones, requisitos y precio.",
          "[Security](https://aloescribe.ai/security.html): qué hace y envía la app.",
          "[Privacy](https://aloescribe.ai/privacy.html): tratamiento de datos.",
          "[Terms](https://aloescribe.ai/terms.html): empresa y términos de licencia.",
          "[Buy](https://aloescribe.ai/buy.html): precio de la licencia y vendedor.",
          "[Aloe Scribe vs Meetily](https://aloescribe.ai/vs-meetily.html): comparativa del fabricante.",
          "[GitHub README](https://github.com/aloescribe/aloescribe): modelos y contenido del repositorio.",
          "[Release 1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9): versión y fecha de publicación."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[IA local de voz y audio: comparativa](/es/power-local-llm/local-llm-voice-audio-compared)",
          "[Directorio de aplicaciones de IA local](/es/directory)"
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/aloe-scribe-review-hero-ja.webp",
    "title": "Aloe Scribeレビュー：自分のPCで動く会議ノート",
    "seoTitle": "Aloe Scribeレビュー：自分のPCで完結する会議ノート",
    "intro": "Aloe ScribeはMacやWindows PCで通話を録音し、そのパソコン上で動くモデルで文字起こしと要約を行います。本記事では開発元が公開している内容、ネットワークに出るもの、料金、代替アプリを整理します。",
    "metaDescription": "Aloe Scribeレビュー。MacとWindowsで通話を自分のパソコン上で文字起こし・要約する会議ノートアプリ。データの流れ、料金、制限、代替アプリを解説します。",
    "twitterDescription": "Aloe Scribeレビュー：ボット不要の会議ノート。公開情報を確認、実機テストは未実施。",
    "audience": "通話にボットを入れず、音声をアップロードせずに議事録を残したいMac・Windowsユーザー。",
    "readTime": "4分で読めます",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aloe scribe レビュー",
    "targetKeywords": [
      "aloe scribe レビュー",
      "aloe scribe",
      "議事録 ローカルAI",
      "会議 文字起こし オフライン",
      "ボット不要 議事録"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Aloe ScribeはMacとWindows向けの会議ノートアプリで、初回設定で入るモデルを使い、自分のパソコン上で文字起こしと要約を行います。** 通話にボットは参加しません。ソースコードは非公開です。本記事は開発元のページに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Aloe Scribeは会議の音声をクラウドに送りますか？",
        "answer": "開発元によれば送りません。録音、文字起こし、要約はパソコン上で実行されます。テキストが外に出るのは、自分のサーバーやAIアプリを接続した場合だけです。",
        "bullets": [
          "10回の会議まで無料、その後は1年分の更新が付く買い切りの創設者ライセンス。",
          "Apple Silicon搭載Macと64ビットWindowsに対応、メモリは8GB以上。",
          "アプリのソースコードは公開されていません。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "ひとことで",
        "anchor": "quick-answer"
      },
      {
        "label": "Aloe Scribeを入手する",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Aloe Scribeでできること",
        "anchor": "what-is-aloe-scribe"
      },
      {
        "label": "端末内に残るものと外に出るもの",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Aloe Scribeと代替アプリ",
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
            "text": "Aloe Scribeは、通話を録音したパソコン上でMarkdownの会議ノートに変えます。"
          },
          {
            "type": "plain-terms",
            "text": "マイクと通話音声を聞き取り、誰が何を言ったかを書き出して要約します。会議ボットは使いません。"
          }
        ],
        "items": [
          "文字起こしはParakeetで欧州の25言語に対応し、Windowsには英語専用の予備としてWhisperがあります。",
          "要約にはメモリ容量に合わせたGemmaまたはQwenのモデルを使います。",
          "話者に名前を付け、次の会議でも声を認識します。",
          "出典付きで答える検索と、読み取り専用のMCPサーバーを備えます。",
          "バージョン1.4.9は2026年12月に公開されました。",
          "開発元によれば、要約は英語で書かれます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Aloe Scribeを入手する",
        "content": [
          "**MacまたはWindows用のインストーラーはリリースページからダウンロードします。** 音声、要約、検索の各モデルは初回設定で導入されるため、大きなダウンロードを想定してください。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[aloescribe.ai](https://aloescribe.ai)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[aloescribe.ai/privacy](https://aloescribe.ai/privacy.html)"
          },
          {
            "項目": "macOS",
            "リンク": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9) (`.dmg`, Apple Silicon)"
          },
          {
            "項目": "Windows",
            "リンク": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/windows-v1.4.9) (`Setup.exe`, 64-bit)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[aloescribe.ai/buy](https://aloescribe.ai/buy.html)"
          }
        ],
        "note": "創設者ライセンスはPolarを通じて29.99ドルで販売されています（2026年12月21日確認）。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "属性",
          "Aloe Scribe"
        ],
        "rows": [
          {
            "属性": "バージョン",
            "Aloe Scribe": "1.4.9"
          },
          {
            "属性": "最終更新",
            "Aloe Scribe": "2026年12月16日"
          },
          {
            "属性": "ライセンス",
            "Aloe Scribe": "プロプライエタリ、非公開"
          },
          {
            "属性": "対応環境",
            "Aloe Scribe": "macOS, Windows"
          },
          {
            "属性": "モデル",
            "Aloe Scribe": "アプリが導入"
          },
          {
            "属性": "話者名",
            "Aloe Scribe": "あり"
          },
          {
            "属性": "ライブ文字起こし",
            "Aloe Scribe": "あり"
          },
          {
            "属性": "出力",
            "Aloe Scribe": "MCP, Markdown"
          },
          {
            "属性": "最小メモリ",
            "Aloe Scribe": "8 GB"
          },
          {
            "属性": "料金",
            "Aloe Scribe": "会議10回無料、以降29.99ドル"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aloe-scribe",
        "title": "Aloe Scribeでできること",
        "content": [
          "**Aloe Scribeはマイクと通話音声を別々のチャンネルで録音し、ライブ文字起こしを表示して、決定事項、タスク、未解決の質問を含む要約を作成します。** ノートは指定したフォルダーに保存されるMarkdownファイルです。",
          "全会議のタスクは担当者付きで1つのボードにまとまり、通話の参加者ごとに連絡先ページが作られ、ノートは顧客別または社内扱いで整理されます。",
          "開発元によれば、初回設定でメモリに収まる要約モデルを選びます。大型のGemma 4から、小型ノート向けの4Bモデルまであります。内蔵グラフィックのPCでは、待機中に複数の実行方法を計測し、ビデオ通話の余力を残せる最速の方法を採用し、要約中に通話がグラフィックメモリを使い始めた場合は段階を下げるとしています。開発元の公表値では、Radeon 780M搭載のミニPCで15分の会議を約73秒で要約します。PromptQuorumはいずれも測定していません。",
          "公式サイトの動作要件は、Apple SiliconのmacOS 13以降、またはAVX2対応で4コア以上のCPUを備えたWindows 10/11です。メモリは16GBが推奨で、高品質の要約にはさらに必要です。"
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "端末内に残るものと外に出るもの",
        "content": [
          "**開発元は、音声、文字起こし、要約、ノート、声紋プロファイルはパソコンに残り、アプリは利用状況を収集しないと説明しています。** PromptQuorumは通信内容を調べていません。"
        ],
        "columns": [
          "機能",
          "実行場所"
        ],
        "rows": [
          {
            "機能": "録音と文字起こし",
            "実行場所": "自分のパソコン"
          },
          {
            "機能": "要約と質問応答",
            "実行場所": "初期設定では自分のパソコン"
          },
          {
            "機能": "自前の要約サーバー（任意）",
            "実行場所": "そのサーバーが文字起こしを受信"
          },
          {
            "機能": "MCP経由のAIアプリ（初期はオフ）",
            "実行場所": "要求した箇所を先方のモデルが参照"
          },
          {
            "機能": "モデル取得と更新",
            "実行場所": "GitHubとaloescribe.ai"
          },
          {
            "機能": "ライセンス購入",
            "実行場所": "Polar。SupabaseとResendはライセンスとメールの情報を扱う"
          }
        ],
        "items": [
          "保存される声紋は多くの法制度で生体データに当たります。設定から削除できます。",
          "録音のルールは国や地域で異なります。法律で必要な場合は同意を得てください。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Aloe Scribeと代替アプリ",
        "content": [
          "次の会議ノートアプリもディレクトリに掲載しています。"
        ],
        "columns": [
          "アプリ",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "アプリ": "Aloe Scribe",
            "向いている場合": "MacかWindowsでモデル同梱を重視し、非公開ソースを許容できる",
            "料金": "有料"
          },
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "向いている場合": "Linuxでも使えるオープンソースアプリがよい",
            "料金": "Freemium"
          },
          {
            "アプリ": "[Anarlog](/ja/power-local-llm/anarlog-review)",
            "向いている場合": "クラウド機能を任意で使えるオープンソースのメモ帳がよい",
            "料金": "Freemium"
          },
          {
            "アプリ": "[Minutes](/ja/power-local-llm/minutes-review)",
            "向いている場合": "AIアシスタントから検索できる無料のMITツールがよい",
            "料金": "無料"
          },
          {
            "アプリ": "[Humla](/ja/power-local-llm/humla-review)",
            "向いている場合": "Apple Silicon搭載Macでオープンソースを使いたい",
            "料金": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Aloe Scribeは無料ですか？",
            "a": "一部無料です。開発元によれば、最初の10回の会議はアカウントやカードなしで全機能を使えます。その後も既存のノートは閲覧と編集ができます。"
          },
          {
            "q": "ライセンスの対象は？",
            "a": "1人が所有するMacとWindows PCで使え、1年分の更新が付きます。創設者価格は29.99ドルで、開発元は2027年に49.99ドルになるとし、更新料は年19.99ドルと記載しています。"
          },
          {
            "q": "オープンソースですか？",
            "a": "いいえ。GitHubリポジトリにはサイト、配布ファイル、モデルがあり、アプリのソースは非公開です。"
          },
          {
            "q": "どの言語を文字起こしできますか？",
            "a": "開発元は、Parakeet TDT v3で欧州の25言語に対応するとしています：ブルガリア語、クロアチア語、チェコ語、デンマーク語、オランダ語、英語、エストニア語、フィンランド語、フランス語、ドイツ語、ギリシャ語、ハンガリー語、イタリア語、ラトビア語、リトアニア語、マルタ語、ポーランド語、ポルトガル語、ルーマニア語、ロシア語、スロバキア語、スロベニア語、スペイン語、スウェーデン語、ウクライナ語。日本語は含まれません。NVIDIA搭載のWindows PCは英語専用のWhisperを使い、要約は英語です。"
          },
          {
            "q": "OllamaやLM Studioは使えますか？",
            "a": "任意で使えます。OpenAI形式のチャットインターフェースを持つサーバーを要約に指定できます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Aloe Scribeの強みは手軽さです。モデルはアプリと一緒に入り、要約モデルはパソコンに合わせて選ばれ、Mac版に加えてWindows版もあります。",
          "一方で、ソースは非公開、Linux版はなく、試用後は有料です。プライバシーの説明は開発元によるもので、PromptQuorumはアプリをテストしていません。",
          "まず対応言語を確認してください。日本語は対応一覧になく、要約は英語です。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[aloescribe.ai](https://aloescribe.ai/)：機能、動作要件、料金。",
          "[Security](https://aloescribe.ai/security.html)：アプリの動作と通信。",
          "[Privacy](https://aloescribe.ai/privacy.html)：データの取り扱い。",
          "[Terms](https://aloescribe.ai/terms.html)：運営会社とライセンス条件。",
          "[Buy](https://aloescribe.ai/buy.html)：ライセンス料金と販売元。",
          "[Aloe Scribe vs Meetily](https://aloescribe.ai/vs-meetily.html)：開発元による比較。",
          "[GitHub README](https://github.com/aloescribe/aloescribe)：モデルとリポジトリの内容。",
          "[Release 1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9)：バージョンと公開日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカル音声AIの比較](/ja/power-local-llm/local-llm-voice-audio-compared)",
          "[ローカルAIアプリディレクトリ](/ja/directory)"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/aloe-scribe-review-hero-zh.webp",
    "title": "Aloe Scribe 评测：在自己电脑上运行的会议笔记",
    "seoTitle": "Aloe Scribe 评测：在本机完成转写与总结的会议笔记工具",
    "intro": "Aloe Scribe 在 Mac 或 Windows 电脑上录制通话，并用运行在本机的模型完成转写和总结。本文整理开发方公开的信息、联网内容、价格和同类替代品。",
    "metaDescription": "Aloe Scribe 评测：适用于 Mac 和 Windows 的会议笔记应用，在自己的电脑上转写并总结通话。本文说明数据流向、价格、限制，并列出几款可替代的同类应用供比较。",
    "twitterDescription": "Aloe Scribe 评测：无需机器人入会的会议笔记。已核对公开资料，未实机测试。",
    "audience": "希望不让机器人入会、不上传音频就能得到会议记录的 Mac 和 Windows 用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aloe scribe 评测",
    "targetKeywords": [
      "aloe scribe 评测",
      "aloe scribe",
      "本地AI 会议纪要",
      "离线会议转写",
      "无机器人会议笔记"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Aloe Scribe 是适用于 Mac 和 Windows 的会议笔记应用，使用安装时下载的模型，在自己的电脑上转写和总结。** 通话中不会加入机器人。它不开源；本文依据开发方页面撰写，未做实机测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Aloe Scribe 会把会议音频发到云端吗？",
        "answer": "按开发方说法不会：录音、转写和总结都在电脑上运行。只有当你接入自己的服务器或 AI 应用时，文本才会离开本机。",
        "bullets": [
          "前10场会议免费，之后为一次性付费的创始版许可，含一年更新。",
          "支持 Apple 芯片 Mac 和 64 位 Windows，内存至少 8GB。",
          "应用源代码未公开。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Aloe Scribe",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Aloe Scribe 能做什么",
        "anchor": "what-is-aloe-scribe"
      },
      {
        "label": "哪些留在本机，哪些不会",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Aloe Scribe 与同类应用",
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
        "label": "延伸阅读",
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
            "text": "Aloe Scribe 在录制通话的那台电脑上把通话整理成 Markdown 笔记。"
          },
          {
            "type": "plain-terms",
            "text": "它听取麦克风和通话声音，记下谁说了什么并生成总结，不需要会议机器人。"
          }
        ],
        "items": [
          "转写使用 Parakeet，支持25种欧洲语言；Windows 上的备用模型 Whisper 仅支持英语。",
          "总结使用按内存大小选择的 Gemma 或 Qwen 模型。",
          "可为声音命名，并在之后的会议中识别。",
          "提供带引用的问答搜索和只读的 MCP 服务器。",
          "1.4.9 版于2026年12月发布。",
          "开发方称，总结以英语撰写。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Aloe Scribe",
        "content": [
          "**从发布页下载 Mac 或 Windows 安装程序。** 语音、总结和搜索模型在首次设置时安装，下载量较大。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[aloescribe.ai](https://aloescribe.ai)"
          },
          {
            "项目": "隐私政策",
            "链接": "[aloescribe.ai/privacy](https://aloescribe.ai/privacy.html)"
          },
          {
            "项目": "macOS",
            "链接": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9) (`.dmg`, Apple 芯片)"
          },
          {
            "项目": "Windows",
            "链接": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/windows-v1.4.9) (`Setup.exe`, 64-bit)"
          },
          {
            "项目": "许可",
            "链接": "[aloescribe.ai/buy](https://aloescribe.ai/buy.html)"
          }
        ],
        "note": "创始版许可通过 Polar 以29.99美元发售（2026年12月21日查证）。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Aloe Scribe"
        ],
        "rows": [
          {
            "属性": "版本",
            "Aloe Scribe": "1.4.9"
          },
          {
            "属性": "最近更新",
            "Aloe Scribe": "2026年12月16日"
          },
          {
            "属性": "许可",
            "Aloe Scribe": "专有软件，不开源"
          },
          {
            "属性": "平台",
            "Aloe Scribe": "macOS, Windows"
          },
          {
            "属性": "模型",
            "Aloe Scribe": "由应用安装"
          },
          {
            "属性": "说话人命名",
            "Aloe Scribe": "支持"
          },
          {
            "属性": "实时转写",
            "Aloe Scribe": "支持"
          },
          {
            "属性": "输出",
            "Aloe Scribe": "MCP, Markdown"
          },
          {
            "属性": "最低内存",
            "Aloe Scribe": "8 GB"
          },
          {
            "属性": "价格",
            "Aloe Scribe": "10场免费，之后29.99美元"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aloe-scribe",
        "title": "Aloe Scribe 能做什么",
        "content": [
          "**Aloe Scribe 将麦克风和通话声音分声道录制，显示实时转写，并写出包含决定、待办和未决问题的总结。** 笔记是保存在你指定文件夹中的 Markdown 文件。",
          "所有会议的待办汇总在一个带负责人的看板上，通话中的每个人都有联系人页面，笔记按客户归档或标记为内部。",
          "开发方称，安装时会按内存选择总结模型，从较大的 Gemma 4 到小型笔记本上的 4B 模型。在集成显卡电脑上，开发方称应用会在空闲时测试多种运行方式，保留能给视频通话留出余量的最快方式；若总结途中通话占用了显存，则降一档完成。开发方给出的数据是：在搭载 Radeon 780M 的迷你主机上，约73秒总结一场15分钟的会议。PromptQuorum 未做任何测量。",
          "官网列出的要求：Apple 芯片上的 macOS 13 或更新版本，或带 AVX2、至少四核处理器的 Windows 10/11。建议 16GB 内存，高质量总结档位需要更多。"
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "哪些留在本机，哪些不会",
        "content": [
          "**开发方表示音频、转写、总结、笔记和声纹资料都保存在电脑上，应用不收集使用分析。** PromptQuorum 未检查其网络流量。"
        ],
        "columns": [
          "功能",
          "运行位置"
        ],
        "rows": [
          {
            "功能": "录音与转写",
            "运行位置": "本机"
          },
          {
            "功能": "总结与问答",
            "运行位置": "默认在本机"
          },
          {
            "功能": "自建总结服务器（可选）",
            "运行位置": "该服务器会收到转写文本"
          },
          {
            "功能": "通过 MCP 的 AI 应用（默认关闭）",
            "运行位置": "其模型可看到请求的段落"
          },
          {
            "功能": "模型下载与更新",
            "运行位置": "GitHub 和 aloescribe.ai"
          },
          {
            "功能": "购买许可",
            "运行位置": "Polar；Supabase 和 Resend 处理许可与邮件信息"
          }
        ],
        "items": [
          "保存的声纹在许多法域属于生物识别数据，可在设置中删除。",
          "录音规定因国家和地区而异，法律要求时请先征得同意。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Aloe Scribe 与同类应用",
        "content": [
          "以下会议笔记应用也收录在目录中。"
        ],
        "columns": [
          "应用",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "应用": "Aloe Scribe",
            "适合的情况": "想在 Mac 或 Windows 上使用自带模型，并接受闭源",
            "价格": "付费"
          },
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "适合的情况": "需要同时支持 Linux 的开源应用",
            "价格": "Freemium"
          },
          {
            "应用": "[Anarlog](/zh/power-local-llm/anarlog-review)",
            "适合的情况": "想要带可选云功能的开源笔记工具",
            "价格": "Freemium"
          },
          {
            "应用": "[Minutes](/zh/power-local-llm/minutes-review)",
            "适合的情况": "想要可供 AI 助手检索的免费 MIT 工具",
            "价格": "免费"
          },
          {
            "应用": "[Humla](/zh/power-local-llm/humla-review)",
            "适合的情况": "使用 Apple 芯片 Mac 并偏好开源",
            "价格": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Aloe Scribe 免费吗？",
            "a": "部分免费。开发方称前10场会议可使用全部功能，无需账户和信用卡；之后已有笔记仍可阅读和编辑。"
          },
          {
            "q": "许可包含什么？",
            "a": "一人在自己的 Mac 和 Windows 电脑上使用，含一年更新。创始价29.99美元；开发方称2027年将调至49.99美元，续费为每年19.99美元。"
          },
          {
            "q": "它开源吗？",
            "a": "不开源。GitHub 仓库存放网站、安装包和模型文件，应用源代码未公开。"
          },
          {
            "q": "支持转写哪些语言？",
            "a": "开发方列出 Parakeet TDT v3 支持的25种欧洲语言：保加利亚语、克罗地亚语、捷克语、丹麦语、荷兰语、英语、爱沙尼亚语、芬兰语、法语、德语、希腊语、匈牙利语、意大利语、拉脱维亚语、立陶宛语、马耳他语、波兰语、葡萄牙语、罗马尼亚语、俄语、斯洛伐克语、斯洛文尼亚语、西班牙语、瑞典语和乌克兰语。其中不含中文。配备 NVIDIA 显卡的 Windows 电脑使用仅支持英语的 Whisper，总结为英语。"
          },
          {
            "q": "可以用 Ollama 或 LM Studio 吗？",
            "a": "可以选用：应用支持接入提供 OpenAI 格式对话接口的服务器来生成总结。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Aloe Scribe 的优势在于省事：模型随应用安装，总结模型按电脑配置选择，除 Mac 版外还有 Windows 版。",
          "需要权衡的是闭源、没有 Linux 版，以及试用后需付费。隐私说明来自开发方，PromptQuorum 未测试该应用。",
          "请先确认语言：支持列表中没有中文，总结为英语。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[aloescribe.ai](https://aloescribe.ai/)：功能、配置要求与价格。",
          "[Security](https://aloescribe.ai/security.html)：应用的行为与联网内容。",
          "[Privacy](https://aloescribe.ai/privacy.html)：数据处理。",
          "[Terms](https://aloescribe.ai/terms.html)：公司与许可条款。",
          "[Buy](https://aloescribe.ai/buy.html)：许可价格与销售方。",
          "[Aloe Scribe vs Meetily](https://aloescribe.ai/vs-meetily.html)：开发方的对比页面。",
          "[GitHub README](https://github.com/aloescribe/aloescribe)：模型与仓库内容。",
          "[Release 1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9)：版本与发布日期。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[本地语音与音频 AI 对比](/zh/power-local-llm/local-llm-voice-audio-compared)",
          "[本地 AI 应用目录](/zh/directory)"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/aloe-scribe-review-hero-pt.webp",
    "title": "Análise do Aloe Scribe: notas de reunião no seu PC",
    "seoTitle": "Aloe Scribe: análise do anotador de reuniões local",
    "intro": "O Aloe Scribe grava uma chamada no seu Mac ou PC com Windows, transcreve e escreve um resumo com modelos que rodam nesse computador. Esta análise traz o que o fabricante documenta, o que passa pela rede, quanto custa e as alternativas.",
    "metaDescription": "Análise do Aloe Scribe: anotador de reuniões para Mac e Windows que transcreve e resume no seu computador. Fluxo de dados, preço, limites e alternativas.",
    "twitterDescription": "Análise do Aloe Scribe: notas sem bot no Mac e no Windows com modelos locais. Fontes conferidas, sem teste prático.",
    "audience": "Usuários de Mac e Windows que querem notas de reunião sem bot na chamada e sem enviar o áudio.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aloe scribe análise",
    "targetKeywords": [
      "aloe scribe análise",
      "aloe scribe",
      "ata de reunião com ia local",
      "transcrever reuniões offline",
      "notas de reunião sem bot"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Aloe Scribe é um anotador de reuniões para Mac e Windows que transcreve e resume no seu computador, com modelos instalados na configuração.** Nenhum bot entra na chamada. O código não é aberto, e esta análise se baseia nas páginas do fabricante, não em teste.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Aloe Scribe envia o áudio das reuniões para a nuvem?",
        "answer": "Segundo o fabricante, não: gravação, transcrição e resumos rodam no computador. O texto só sai se você conectar um servidor próprio ou um app de IA.",
        "bullets": [
          "Dez reuniões grátis e depois uma licença de fundador paga uma vez, com um ano de atualizações.",
          "Macs com Apple Silicon e Windows de 64 bits, com pelo menos 8 GB de RAM.",
          "O código-fonte do aplicativo não é público."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar o Aloe Scribe",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Aloe Scribe faz",
        "anchor": "what-is-aloe-scribe"
      },
      {
        "label": "O que fica local e o que não fica",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Aloe Scribe e as alternativas",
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
            "text": "O Aloe Scribe transforma chamadas em notas Markdown no próprio computador que as gravou."
          },
          {
            "type": "plain-terms",
            "text": "Ele ouve o microfone e o áudio da chamada, registra quem disse o quê e gera um resumo, sem bot de reunião."
          }
        ],
        "items": [
          "A transcrição usa Parakeet para 25 idiomas europeus; no Windows, o Whisper é a reserva apenas para inglês.",
          "Os resumos usam um modelo Gemma ou Qwen conforme a memória.",
          "Dá nome às vozes e as reconhece em reuniões seguintes.",
          "Inclui busca com respostas citadas e um servidor MCP somente leitura.",
          "A versão 1.4.9 saiu em dezembro de 2026.",
          "Segundo o fabricante, os resumos são escritos em inglês."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Aloe Scribe",
        "content": [
          "**Baixe o instalador para Mac ou Windows na página da versão.** Os modelos de fala, resumo e busca são instalados numa configuração única, então conte com um download grande."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[aloescribe.ai](https://aloescribe.ai)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[aloescribe.ai/privacy](https://aloescribe.ai/privacy.html)"
          },
          {
            "Item": "macOS",
            "Link": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9) (`.dmg`, Apple Silicon)"
          },
          {
            "Item": "Windows",
            "Link": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/windows-v1.4.9) (`Setup.exe`, 64-bit)"
          },
          {
            "Item": "Licença",
            "Link": "[aloescribe.ai/buy](https://aloescribe.ai/buy.html)"
          }
        ],
        "note": "As licenças de fundador são vendidas pela Polar por US$ 29,99, conferido em 21 de dezembro de 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Aloe Scribe"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Aloe Scribe": "1.4.9"
          },
          {
            "Atributo": "Última atualização",
            "Aloe Scribe": "16 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Aloe Scribe": "Proprietária, código fechado"
          },
          {
            "Atributo": "Plataforma",
            "Aloe Scribe": "macOS, Windows"
          },
          {
            "Atributo": "Modelos",
            "Aloe Scribe": "Instalados pelo app"
          },
          {
            "Atributo": "Nomes dos falantes",
            "Aloe Scribe": "Sim"
          },
          {
            "Atributo": "Transcrição ao vivo",
            "Aloe Scribe": "Sim"
          },
          {
            "Atributo": "Saídas",
            "Aloe Scribe": "MCP, Markdown"
          },
          {
            "Atributo": "RAM mínima",
            "Aloe Scribe": "8 GB"
          },
          {
            "Atributo": "Preço",
            "Aloe Scribe": "10 reuniões, depois US$ 29,99"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aloe-scribe",
        "title": "O que o Aloe Scribe faz",
        "content": [
          "**O Aloe Scribe grava o microfone e o áudio da chamada em canais separados, mostra a transcrição ao vivo e escreve um resumo com decisões, tarefas e dúvidas em aberto.** As notas são arquivos Markdown na pasta que você escolher.",
          "As tarefas de todas as reuniões vão para um único quadro com responsáveis, cada pessoa da chamada ganha uma página de contato e as notas são arquivadas por cliente ou como internas.",
          "Segundo o fabricante, a configuração escolhe o modelo de resumo que cabe na memória, de um Gemma 4 grande a um modelo 4B em notebooks menores. Em PCs com vídeo integrado, ele diz cronometrar várias formas de rodar o modelo em repouso, manter a mais rápida que deixe folga para uma videochamada e reduzir o nível se uma chamada ocupar memória de vídeo. Número do fabricante: uma reunião de 15 minutos resumida em cerca de 73 segundos num mini PC com Radeon 780M. O PromptQuorum não mediu nada disso.",
          "Requisitos informados no site: macOS 13 ou mais novo em Apple Silicon, ou Windows 10 ou 11 com processador AVX2 de pelo menos quatro núcleos. Recomendam-se 16 GB de RAM, e mais para o nível de alta qualidade."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "O que fica local e o que não fica",
        "content": [
          "**O fabricante afirma que áudio, transcrições, resumos, notas e perfis de voz ficam no computador e que o app não coleta dados de análise.** O PromptQuorum não inspecionou o tráfego de rede."
        ],
        "columns": [
          "Função",
          "Onde roda"
        ],
        "rows": [
          {
            "Função": "Gravação e transcrição",
            "Onde roda": "No seu computador"
          },
          {
            "Função": "Resumos e perguntas",
            "Onde roda": "No seu computador por padrão"
          },
          {
            "Função": "Servidor próprio (opcional)",
            "Onde roda": "Esse servidor recebe as transcrições"
          },
          {
            "Função": "Apps de IA via MCP",
            "Onde roda": "O modelo deles vê os trechos pedidos"
          },
          {
            "Função": "Modelos e atualizações",
            "Onde roda": "GitHub e aloescribe.ai"
          },
          {
            "Função": "Compra de licença",
            "Onde roda": "Polar; Supabase e Resend tratam dados de licença e e-mail"
          }
        ],
        "items": [
          "As impressões de voz salvas são dados biométricos em muitas legislações; você pode apagá-las nos ajustes.",
          "As regras de gravação variam conforme o país. Peça consentimento quando a lei exigir."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Aloe Scribe e as alternativas",
        "content": [
          "Estes apps de notas de reunião também estão no diretório."
        ],
        "columns": [
          "Aplicativo",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Aplicativo": "Aloe Scribe",
            "Escolha se": "Você quer modelos incluídos no Mac ou Windows e aceita código fechado",
            "Preço": "Pago"
          },
          {
            "Aplicativo": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Escolha se": "Você quer um app de código aberto que também rode no Linux",
            "Preço": "Freemium"
          },
          {
            "Aplicativo": "[Anarlog](/pt/power-local-llm/anarlog-review)",
            "Escolha se": "Você quer um bloco de notas aberto com recursos opcionais na nuvem",
            "Preço": "Freemium"
          },
          {
            "Aplicativo": "[Minutes](/pt/power-local-llm/minutes-review)",
            "Escolha se": "Você quer uma ferramenta MIT gratuita que assistentes de IA consultem",
            "Preço": "Grátis"
          },
          {
            "Aplicativo": "[Humla](/pt/power-local-llm/humla-review)",
            "Escolha se": "Você usa um Mac com Apple Silicon e quer código aberto",
            "Preço": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Aloe Scribe é grátis?",
            "a": "Em parte. O fabricante libera todos os recursos nas 10 primeiras reuniões, sem conta nem cartão. Depois, as notas existentes continuam legíveis e editáveis."
          },
          {
            "q": "O que a licença cobre?",
            "a": "Uma pessoa em seu próprio Mac e PC com Windows, com um ano de atualizações. O preço de fundador é US$ 29,99; o fabricante anuncia US$ 49,99 em 2027 e renovação de US$ 19,99 por ano."
          },
          {
            "q": "É de código aberto?",
            "a": "Não. O repositório no GitHub guarda o site, os downloads e os modelos; o código do aplicativo é privado."
          },
          {
            "q": "Quais idiomas ele transcreve?",
            "a": "O fabricante informa 25 idiomas europeus com Parakeet TDT v3: búlgaro, croata, tcheco, dinamarquês, holandês, inglês, estoniano, finlandês, francês, alemão, grego, húngaro, italiano, letão, lituano, maltês, polonês, português, romeno, russo, eslovaco, esloveno, espanhol, sueco e ucraniano. PCs com Windows e placa NVIDIA usam Whisper, só em inglês. Os resumos saem em inglês."
          },
          {
            "q": "Posso usar Ollama ou LM Studio?",
            "a": "Sim, opcionalmente: o app aceita para os resumos um servidor com interface de chat no padrão OpenAI."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O ponto forte do Aloe Scribe é a praticidade: os modelos vêm com o app, o de resumo é ajustado ao computador e há versão para Windows além da de Mac.",
          "Do outro lado: código fechado, sem versão para Linux e licença paga após o teste. As afirmações de privacidade são do fabricante; o PromptQuorum não testou o aplicativo.",
          "Confira antes os idiomas: os resumos saem em inglês e, segundo o fabricante, PCs com Windows e placa NVIDIA só transcrevem inglês."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[aloescribe.ai](https://aloescribe.ai/): recursos, requisitos e preço.",
          "[Security](https://aloescribe.ai/security.html): o que o app faz e envia.",
          "[Privacy](https://aloescribe.ai/privacy.html): tratamento de dados.",
          "[Terms](https://aloescribe.ai/terms.html): empresa e termos de licença.",
          "[Buy](https://aloescribe.ai/buy.html): preço da licença e vendedor.",
          "[Aloe Scribe vs Meetily](https://aloescribe.ai/vs-meetily.html): comparação do fabricante.",
          "[GitHub README](https://github.com/aloescribe/aloescribe): modelos e conteúdo do repositório.",
          "[Release 1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9): versão e data de lançamento."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[IA local de voz e áudio comparada](/pt/power-local-llm/local-llm-voice-audio-compared)",
          "[Diretório de apps de IA local](/pt/directory)"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/aloe-scribe-review-hero-ar.webp",
    "title": "مراجعة Aloe Scribe: ملاحظات الاجتماعات على جهازك",
    "seoTitle": "مراجعة Aloe Scribe: ملاحظات الاجتماعات على حاسوبك",
    "intro": "يسجّل Aloe Scribe المكالمة على حاسوب Mac أو Windows وينسخها ويكتب ملخصًا بنماذج تعمل على الجهاز نفسه. تعرض هذه المراجعة ما يوثقه المطوّر، وما يمر عبر الشبكة، والسعر، والبدائل.",
    "metaDescription": "مراجعة Aloe Scribe: تطبيق ملاحظات اجتماعات لنظامي Mac وWindows ينسخ المكالمات ويلخّصها على حاسوبك. مسار البيانات والسعر والقيود والبدائل المتاحة.",
    "twitterDescription": "مراجعة Aloe Scribe: ملاحظات دون روبوت على Mac وWindows. راجعنا المصادر ولم نختبر التطبيق.",
    "audience": "مستخدمو Mac وWindows الذين يريدون محاضر اجتماعات دون روبوت في المكالمة ودون رفع الصوت.",
    "readTime": "قراءة 4 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة aloe scribe",
    "targetKeywords": [
      "مراجعة aloe scribe",
      "aloe scribe",
      "محاضر اجتماعات بذكاء اصطناعي محلي",
      "نسخ الاجتماعات دون إنترنت",
      "ملاحظات اجتماعات دون روبوت"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Aloe Scribe تطبيق لتدوين ملاحظات الاجتماعات على Mac وWindows، ينسخ ويلخّص على حاسوبك بنماذج تُثبَّت أثناء الإعداد.** لا ينضم أي روبوت إلى المكالمة. شيفرته غير مفتوحة، وتستند هذه المراجعة إلى صفحات المطوّر لا إلى تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يرسل Aloe Scribe صوت الاجتماعات إلى السحابة؟",
        "answer": "ليس بحسب المطوّر: التسجيل والنسخ والتلخيص تعمل على الحاسوب. ولا يغادره النص إلا إذا وصلت خادمك الخاص أو تطبيق ذكاء اصطناعي.",
        "bullets": [
          "عشرة اجتماعات مجانًا، ثم ترخيص تأسيسي يُدفع مرة واحدة مع سنة من التحديثات.",
          "أجهزة Mac بمعالجات Apple Silicon ونظام Windows ‏64 بت، بذاكرة 8 غيغابايت على الأقل.",
          "الشيفرة المصدرية للتطبيق غير منشورة."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "تنزيل Aloe Scribe",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل Aloe Scribe",
        "anchor": "what-is-aloe-scribe"
      },
      {
        "label": "ما يبقى محليًا وما لا يبقى",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Aloe Scribe مقارنة بالبدائل",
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
            "text": "يحوّل Aloe Scribe المكالمات إلى ملاحظات Markdown على الحاسوب الذي سجّلها."
          },
          {
            "type": "plain-terms",
            "text": "يستمع إلى الميكروفون وصوت المكالمة، ويدوّن من قال ماذا، ويُنتج ملخصًا دون روبوت اجتماعات."
          }
        ],
        "items": [
          "يعتمد النسخ على Parakeet بـ25 لغة أوروبية، وفي Windows يوجد Whisper احتياطًا للإنجليزية فقط.",
          "يستخدم التلخيص نموذج Gemma أو Qwen بحسب سعة الذاكرة.",
          "يسمّي الأصوات ويتعرف عليها في الاجتماعات اللاحقة.",
          "يتضمن بحثًا بإجابات موثقة وخادم MCP للقراءة فقط.",
          "صدر الإصدار 1.4.9 في ديسمبر 2026.",
          "وفق المطوّر، تُكتب الملخصات بالإنجليزية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "تنزيل Aloe Scribe",
        "content": [
          "**نزّل برنامج التثبيت لنظام Mac أو Windows من صفحة الإصدار.** تُثبَّت نماذج الكلام والتلخيص والبحث في إعداد لمرة واحدة، فتوقع تنزيلًا كبيرًا."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[aloescribe.ai](https://aloescribe.ai)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[aloescribe.ai/privacy](https://aloescribe.ai/privacy.html)"
          },
          {
            "العنصر": "macOS",
            "الرابط": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9) (`.dmg`, Apple Silicon)"
          },
          {
            "العنصر": "Windows",
            "الرابط": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/windows-v1.4.9) (`Setup.exe`, 64-bit)"
          },
          {
            "العنصر": "الترخيص",
            "الرابط": "[aloescribe.ai/buy](https://aloescribe.ai/buy.html)"
          }
        ],
        "note": "تُباع التراخيص التأسيسية عبر Polar بسعر 29.99 دولارًا، وتم التحقق في 21 ديسمبر 2026."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "Aloe Scribe"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Aloe Scribe": "1.4.9"
          },
          {
            "الخاصية": "آخر تحديث",
            "Aloe Scribe": "16 ديسمبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            "Aloe Scribe": "ملكية خاصة، مغلق المصدر"
          },
          {
            "الخاصية": "المنصة",
            "Aloe Scribe": "macOS, Windows"
          },
          {
            "الخاصية": "النماذج",
            "Aloe Scribe": "يثبّتها التطبيق"
          },
          {
            "الخاصية": "أسماء المتحدثين",
            "Aloe Scribe": "نعم"
          },
          {
            "الخاصية": "نسخ مباشر",
            "Aloe Scribe": "نعم"
          },
          {
            "الخاصية": "المخرجات",
            "Aloe Scribe": "MCP, Markdown"
          },
          {
            "الخاصية": "أدنى ذاكرة",
            "Aloe Scribe": "8 GB"
          },
          {
            "الخاصية": "السعر",
            "Aloe Scribe": "10 اجتماعات ثم 29.99 دولارًا"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aloe-scribe",
        "title": "ماذا يفعل Aloe Scribe",
        "content": [
          "**يسجّل Aloe Scribe الميكروفون وصوت المكالمة في قناتين منفصلتين، ويعرض النص مباشرة، ويكتب ملخصًا يضم القرارات والمهام والأسئلة المفتوحة.** الملاحظات ملفات Markdown في مجلد تختاره.",
          "تُجمع مهام كل الاجتماعات في لوحة واحدة مع المسؤول عنها، وتُنشأ صفحة جهة اتصال لكل مشارك في المكالمة، وتُحفظ الملاحظات بحسب العميل أو تُعلَّم داخلية.",
          "يقول المطوّر إن الإعداد يختار نموذج التلخيص الذي تتسع له الذاكرة، من نموذج Gemma 4 كبير إلى نموذج 4B على الحواسيب الأصغر. وعلى أجهزة الرسوميات المدمجة يقول إن التطبيق يقيس عدة طرق للتشغيل وقت الخمول، ويبقي أسرعها التي تترك مجالًا لمكالمة فيديو، ويخفض المستوى إذا استهلكت مكالمة ذاكرة الرسوميات أثناء التلخيص. ووفق رقم المطوّر، يُلخَّص اجتماع مدته 15 دقيقة في نحو 73 ثانية على حاسوب مصغّر بمعالج Radeon 780M. لم يقس PromptQuorum أيًا من ذلك.",
          "متطلبات الموقع: macOS 13 أو أحدث على Apple Silicon، أو Windows 10 أو 11 بمعالج يدعم AVX2 بأربع أنوية على الأقل. يُنصح بذاكرة 16 غيغابايت، وأكثر لمستوى الجودة العالية."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "ما يبقى محليًا وما لا يبقى",
        "content": [
          "**يذكر المطوّر أن الصوت والنصوص والملخصات والملاحظات وبصمات الصوت تبقى على الحاسوب، وأن التطبيق لا يجمع بيانات تحليلية.** لم يفحص PromptQuorum حركة الشبكة."
        ],
        "columns": [
          "الوظيفة",
          "مكان التنفيذ"
        ],
        "rows": [
          {
            "الوظيفة": "التسجيل والنسخ",
            "مكان التنفيذ": "على حاسوبك"
          },
          {
            "الوظيفة": "التلخيص والأسئلة",
            "مكان التنفيذ": "على حاسوبك افتراضيًا"
          },
          {
            "الوظيفة": "خادم تلخيص خاص (اختياري)",
            "مكان التنفيذ": "يتلقى الخادم النصوص"
          },
          {
            "الوظيفة": "تطبيقات الذكاء الاصطناعي عبر MCP",
            "مكان التنفيذ": "يرى نموذجها المقاطع المطلوبة"
          },
          {
            "الوظيفة": "تنزيل النماذج والتحديثات",
            "مكان التنفيذ": "GitHub وaloescribe.ai"
          },
          {
            "الوظيفة": "شراء الترخيص",
            "مكان التنفيذ": "Polar، وتعالج Supabase وResend بيانات الترخيص والبريد"
          }
        ],
        "items": [
          "تُعد بصمات الصوت المحفوظة بيانات حيوية في قوانين كثيرة، ويمكنك حذفها من الإعدادات.",
          "تختلف قواعد التسجيل من بلد إلى آخر. احصل على الموافقة حيث يشترطها القانون."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Aloe Scribe مقارنة بالبدائل",
        "content": [
          "تطبيقات ملاحظات الاجتماعات التالية مدرجة أيضًا في الدليل."
        ],
        "columns": [
          "التطبيق",
          "اختره إذا",
          "السعر"
        ],
        "rows": [
          {
            "التطبيق": "Aloe Scribe",
            "اختره إذا": "تريد نماذج مرفقة على Mac أو Windows وتقبل المصدر المغلق",
            "السعر": "مدفوع"
          },
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "اختره إذا": "تريد تطبيقًا مفتوح المصدر يعمل على Linux أيضًا",
            "السعر": "Freemium"
          },
          {
            "التطبيق": "[Anarlog](/ar/power-local-llm/anarlog-review)",
            "اختره إذا": "تريد دفترًا مفتوح المصدر بميزات سحابية اختيارية",
            "السعر": "Freemium"
          },
          {
            "التطبيق": "[Minutes](/ar/power-local-llm/minutes-review)",
            "اختره إذا": "تريد أداة مجانية برخصة MIT يبحث فيها مساعدو الذكاء الاصطناعي",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[Humla](/ar/power-local-llm/humla-review)",
            "اختره إذا": "تستخدم Mac بمعالج Apple Silicon وتريد المصدر المفتوح",
            "السعر": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Aloe Scribe مجاني؟",
            "a": "جزئيًا. يتيح المطوّر كل الميزات لأول 10 اجتماعات دون حساب أو بطاقة. وبعدها تبقى الملاحظات السابقة قابلة للقراءة والتعديل."
          },
          {
            "q": "ماذا يشمل الترخيص؟",
            "a": "شخصًا واحدًا على جهاز Mac وحاسوب Windows الخاصين به، مع سنة من التحديثات. السعر التأسيسي 29.99 دولارًا، ويقول المطوّر إنه سيصبح 49.99 دولارًا في 2027، والتجديد 19.99 دولارًا سنويًا."
          },
          {
            "q": "هل هو مفتوح المصدر؟",
            "a": "لا. يضم مستودع GitHub الموقع وملفات التنزيل والنماذج، أما شيفرة التطبيق فخاصة."
          },
          {
            "q": "ما اللغات التي ينسخها؟",
            "a": "يذكر المطوّر 25 لغة أوروبية عبر Parakeet TDT v3: البلغارية والكرواتية والتشيكية والدنماركية والهولندية والإنجليزية والإستونية والفنلندية والفرنسية والألمانية واليونانية والمجرية والإيطالية واللاتفية والليتوانية والمالطية والبولندية والبرتغالية والرومانية والروسية والسلوفاكية والسلوفينية والإسبانية والسويدية والأوكرانية. العربية ليست ضمنها. وتستخدم حواسيب Windows ببطاقة NVIDIA نموذج Whisper للإنجليزية فقط، والملخصات بالإنجليزية."
          },
          {
            "q": "هل يمكنني استخدام Ollama أو LM Studio؟",
            "a": "نعم، اختياريًا: يقبل التطبيق للتلخيص خادمًا بواجهة دردشة على نمط OpenAI."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "ميزة Aloe Scribe هي السهولة: تأتي النماذج مع التطبيق، ويُختار نموذج التلخيص بحسب الحاسوب، وتتوفر نسخة Windows إلى جانب Mac.",
          "في المقابل: المصدر مغلق، ولا توجد نسخة Linux، والترخيص مدفوع بعد التجربة. تصريحات الخصوصية صادرة عن المطوّر، ولم يختبر PromptQuorum التطبيق.",
          "تحقق من اللغة أولًا: العربية ليست ضمن القائمة، والملخصات بالإنجليزية."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[aloescribe.ai](https://aloescribe.ai/): الميزات والمتطلبات والسعر.",
          "[Security](https://aloescribe.ai/security.html): ما يفعله التطبيق وما يرسله.",
          "[Privacy](https://aloescribe.ai/privacy.html): معالجة البيانات.",
          "[Terms](https://aloescribe.ai/terms.html): الشركة وشروط الترخيص.",
          "[Buy](https://aloescribe.ai/buy.html): سعر الترخيص والبائع.",
          "[Aloe Scribe vs Meetily](https://aloescribe.ai/vs-meetily.html): مقارنة المطوّر.",
          "[GitHub README](https://github.com/aloescribe/aloescribe): النماذج ومحتوى المستودع.",
          "[Release 1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9): الإصدار وتاريخ النشر."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة الذكاء الاصطناعي المحلي للصوت](/ar/power-local-llm/local-llm-voice-audio-compared)",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/aloe-scribe-review-hero-ko.webp",
    "title": "Aloe Scribe 리뷰: 내 컴퓨터에서 만드는 회의 노트",
    "seoTitle": "Aloe Scribe 리뷰: 내 PC에서 끝내는 회의 노트",
    "intro": "Aloe Scribe는 Mac이나 Windows PC에서 통화를 녹음하고, 그 컴퓨터에서 실행되는 모델로 전사와 요약을 합니다. 개발사가 공개한 내용, 네트워크로 나가는 정보, 가격, 대안을 정리했습니다.",
    "metaDescription": "Aloe Scribe 리뷰: Mac과 Windows에서 통화를 내 컴퓨터로 전사하고 요약하는 회의 노트 앱입니다. 데이터 흐름, 가격, 한계, 대안 앱을 정리합니다.",
    "twitterDescription": "Aloe Scribe 리뷰: 봇 없는 회의 노트. 공개 자료 확인, 직접 테스트는 하지 않았습니다.",
    "audience": "통화에 봇을 넣지 않고 음성을 업로드하지 않은 채 회의록을 남기려는 Mac·Windows 사용자.",
    "readTime": "4분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "aloe scribe 리뷰",
    "targetKeywords": [
      "aloe scribe 리뷰",
      "aloe scribe",
      "로컬 AI 회의록",
      "오프라인 회의 전사",
      "봇 없는 회의 노트"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Aloe Scribe는 Mac과 Windows용 회의 노트 앱으로, 설치 때 받는 모델을 사용해 내 컴퓨터에서 전사하고 요약합니다.** 통화에 봇이 들어오지 않습니다. 소스 코드는 비공개이며, 이 리뷰는 직접 테스트가 아닌 개발사 페이지를 바탕으로 합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Aloe Scribe는 회의 음성을 클라우드로 보내나요?",
        "answer": "개발사에 따르면 보내지 않습니다. 녹음, 전사, 요약은 컴퓨터에서 실행됩니다. 자체 서버나 AI 앱을 연결한 경우에만 텍스트가 밖으로 나갑니다.",
        "bullets": [
          "회의 10건까지 무료이며, 이후에는 1년 업데이트가 포함된 일회성 창립 라이선스입니다.",
          "Apple Silicon Mac과 64비트 Windows를 지원하며 메모리는 8GB 이상 필요합니다.",
          "앱 소스 코드는 공개되어 있지 않습니다."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Aloe Scribe 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Aloe Scribe의 기능",
        "anchor": "what-is-aloe-scribe"
      },
      {
        "label": "로컬에 남는 것과 그렇지 않은 것",
        "anchor": "local-or-cloud"
      },
      {
        "label": "Aloe Scribe와 대안 앱",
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
            "text": "Aloe Scribe는 통화를 녹음한 그 컴퓨터에서 Markdown 노트로 바꿉니다."
          },
          {
            "type": "plain-terms",
            "text": "마이크와 통화 음성을 듣고 누가 무슨 말을 했는지 적은 뒤 요약합니다. 회의 봇은 쓰지 않습니다."
          }
        ],
        "items": [
          "전사에는 Parakeet을 써서 유럽 25개 언어를 지원하며, Windows의 예비 모델 Whisper는 영어 전용입니다.",
          "요약에는 메모리 용량에 맞춘 Gemma 또는 Qwen 모델을 씁니다.",
          "목소리에 이름을 붙이면 이후 회의에서도 알아봅니다.",
          "출처를 인용해 답하는 검색과 읽기 전용 MCP 서버를 제공합니다.",
          "1.4.9 버전은 2026년 12월에 출시되었습니다.",
          "개발사에 따르면 요약은 영어로 작성됩니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Aloe Scribe 받기",
        "content": [
          "**Mac 또는 Windows 설치 파일은 릴리스 페이지에서 내려받습니다.** 음성, 요약, 검색 모델은 최초 설정 때 설치되므로 다운로드 용량이 큽니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "공식 웹사이트",
            "링크": "[aloescribe.ai](https://aloescribe.ai)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[aloescribe.ai/privacy](https://aloescribe.ai/privacy.html)"
          },
          {
            "항목": "macOS",
            "링크": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9) (`.dmg`, Apple Silicon)"
          },
          {
            "항목": "Windows",
            "링크": "[1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/windows-v1.4.9) (`Setup.exe`, 64-bit)"
          },
          {
            "항목": "라이선스",
            "링크": "[aloescribe.ai/buy](https://aloescribe.ai/buy.html)"
          }
        ],
        "note": "창립 라이선스는 Polar를 통해 29.99달러에 판매 중입니다(2026년 12월 21일 확인)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Aloe Scribe"
        ],
        "rows": [
          {
            "속성": "버전",
            "Aloe Scribe": "1.4.9"
          },
          {
            "속성": "최근 업데이트",
            "Aloe Scribe": "2026년 12월 16일"
          },
          {
            "속성": "라이선스",
            "Aloe Scribe": "독점 소프트웨어, 비공개"
          },
          {
            "속성": "플랫폼",
            "Aloe Scribe": "macOS, Windows"
          },
          {
            "속성": "모델",
            "Aloe Scribe": "앱이 설치"
          },
          {
            "속성": "화자 이름",
            "Aloe Scribe": "지원"
          },
          {
            "속성": "실시간 전사",
            "Aloe Scribe": "지원"
          },
          {
            "속성": "출력",
            "Aloe Scribe": "MCP, Markdown"
          },
          {
            "속성": "최소 메모리",
            "Aloe Scribe": "8 GB"
          },
          {
            "속성": "가격",
            "Aloe Scribe": "10건 무료, 이후 29.99달러"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-aloe-scribe",
        "title": "Aloe Scribe의 기능",
        "content": [
          "**Aloe Scribe는 마이크와 통화 음성을 별도 채널로 녹음하고, 실시간 전사를 보여 주며, 결정 사항과 할 일, 남은 질문이 담긴 요약을 작성합니다.** 노트는 지정한 폴더의 Markdown 파일입니다.",
          "모든 회의의 할 일은 담당자와 함께 하나의 보드에 모이고, 통화 참여자마다 연락처 페이지가 생기며, 노트는 고객별로 정리하거나 내부용으로 표시합니다.",
          "개발사에 따르면 설치 과정에서 메모리에 맞는 요약 모델을 고르며, 큰 Gemma 4 모델부터 작은 노트북용 4B 모델까지 있습니다. 내장 그래픽 PC에서는 유휴 시간에 여러 실행 방식을 측정해 화상 통화 여유를 남기는 가장 빠른 방식을 유지하고, 요약 중 통화가 그래픽 메모리를 차지하면 한 단계 낮춘다고 합니다. 개발사 수치로는 Radeon 780M 미니 PC에서 15분 회의를 약 73초에 요약합니다. PromptQuorum은 이를 측정하지 않았습니다.",
          "웹사이트의 시스템 요구 사항은 Apple Silicon의 macOS 13 이상, 또는 AVX2를 지원하는 4코어 이상 CPU의 Windows 10/11입니다. 메모리는 16GB가 권장되며 고품질 요약에는 더 필요합니다."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "로컬에 남는 것과 그렇지 않은 것",
        "content": [
          "**개발사는 음성, 전사문, 요약, 노트, 음성 프로필이 컴퓨터에 남고 앱이 분석 데이터를 수집하지 않는다고 밝힙니다.** PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
        ],
        "columns": [
          "기능",
          "실행 위치"
        ],
        "rows": [
          {
            "기능": "녹음과 전사",
            "실행 위치": "내 컴퓨터"
          },
          {
            "기능": "요약과 질문",
            "실행 위치": "기본값은 내 컴퓨터"
          },
          {
            "기능": "자체 요약 서버(선택)",
            "실행 위치": "해당 서버가 전사문을 받음"
          },
          {
            "기능": "MCP 연결 AI 앱(기본 꺼짐)",
            "실행 위치": "상대 모델이 요청한 구절을 봄"
          },
          {
            "기능": "모델 다운로드와 업데이트",
            "실행 위치": "GitHub와 aloescribe.ai"
          },
          {
            "기능": "라이선스 구매",
            "실행 위치": "Polar, Supabase와 Resend는 라이선스와 이메일 정보를 처리"
          }
        ],
        "items": [
          "저장된 음성 지문은 많은 법체계에서 생체 정보에 해당하며 설정에서 삭제할 수 있습니다.",
          "녹음 규정은 국가마다 다릅니다. 법에서 요구하는 경우 동의를 받으세요."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Aloe Scribe와 대안 앱",
        "content": [
          "다음 회의 노트 앱도 디렉터리에 있습니다."
        ],
        "columns": [
          "앱",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "앱": "Aloe Scribe",
            "이럴 때 선택": "Mac이나 Windows에서 모델 내장을 원하고 비공개 소스를 받아들일 때",
            "가격": "유료"
          },
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "이럴 때 선택": "Linux에서도 쓰는 오픈소스 앱을 원할 때",
            "가격": "Freemium"
          },
          {
            "앱": "[Anarlog](/ko/power-local-llm/anarlog-review)",
            "이럴 때 선택": "선택형 클라우드 기능이 있는 오픈소스 노트를 원할 때",
            "가격": "Freemium"
          },
          {
            "앱": "[Minutes](/ko/power-local-llm/minutes-review)",
            "이럴 때 선택": "AI 도우미가 검색할 수 있는 무료 MIT 도구를 원할 때",
            "가격": "무료"
          },
          {
            "앱": "[Humla](/ko/power-local-llm/humla-review)",
            "이럴 때 선택": "Apple Silicon Mac에서 오픈소스를 쓰고 싶을 때",
            "가격": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Aloe Scribe는 무료인가요?",
            "a": "일부 무료입니다. 개발사는 처음 10건의 회의에서 계정과 카드 없이 모든 기능을 제공합니다. 이후에도 기존 노트는 읽고 편집할 수 있습니다."
          },
          {
            "q": "라이선스에는 무엇이 포함되나요?",
            "a": "한 사람이 본인의 Mac과 Windows PC에서 쓰며 1년 업데이트가 포함됩니다. 창립가는 29.99달러이고, 개발사는 2027년에 49.99달러가 된다고 하며 갱신료는 연 19.99달러입니다."
          },
          {
            "q": "오픈소스인가요?",
            "a": "아닙니다. GitHub 저장소에는 웹사이트, 설치 파일, 모델 파일이 있고 앱 소스는 비공개입니다."
          },
          {
            "q": "어떤 언어를 전사하나요?",
            "a": "개발사는 Parakeet TDT v3로 유럽 25개 언어를 지원한다고 밝힙니다: 불가리아어, 크로아티아어, 체코어, 덴마크어, 네덜란드어, 영어, 에스토니아어, 핀란드어, 프랑스어, 독일어, 그리스어, 헝가리어, 이탈리아어, 라트비아어, 리투아니아어, 몰타어, 폴란드어, 포르투갈어, 루마니아어, 러시아어, 슬로바키아어, 슬로베니아어, 스페인어, 스웨덴어, 우크라이나어. 한국어는 포함되지 않습니다. NVIDIA 카드가 있는 Windows PC는 영어 전용 Whisper를 쓰며 요약은 영어입니다."
          },
          {
            "q": "Ollama나 LM Studio를 쓸 수 있나요?",
            "a": "선택적으로 가능합니다. OpenAI 방식의 채팅 인터페이스를 가진 서버를 요약에 연결할 수 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Aloe Scribe의 강점은 편의성입니다. 모델이 앱과 함께 설치되고, 요약 모델이 컴퓨터에 맞춰지며, Mac 버전과 함께 Windows 버전도 있습니다.",
          "반면 소스가 비공개이고 Linux 버전이 없으며 체험 후에는 유료입니다. 개인정보 관련 설명은 개발사의 주장이며 PromptQuorum은 앱을 테스트하지 않았습니다.",
          "언어부터 확인하세요. 지원 목록에 한국어가 없고 요약은 영어입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[aloescribe.ai](https://aloescribe.ai/): 기능, 요구 사항, 가격.",
          "[Security](https://aloescribe.ai/security.html): 앱의 동작과 전송 내용.",
          "[Privacy](https://aloescribe.ai/privacy.html): 데이터 처리.",
          "[Terms](https://aloescribe.ai/terms.html): 회사와 라이선스 약관.",
          "[Buy](https://aloescribe.ai/buy.html): 라이선스 가격과 판매처.",
          "[Aloe Scribe vs Meetily](https://aloescribe.ai/vs-meetily.html): 개발사의 비교 페이지.",
          "[GitHub README](https://github.com/aloescribe/aloescribe): 모델과 저장소 구성.",
          "[Release 1.4.9](https://github.com/aloescribe/aloescribe/releases/tag/mac-v1.4.9): 버전과 출시일."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[로컬 음성·오디오 AI 비교](/ko/power-local-llm/local-llm-voice-audio-compared)",
          "[로컬 AI 앱 디렉터리](/ko/directory)"
        ]
      }
    }
  },
}
