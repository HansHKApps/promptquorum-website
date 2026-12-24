// OpenScribe Review: open-source AI medical scribe with a mixed default and a local-only desktop path
// Slug: openscribe-review
// Facts read 2026-12-24 from openscribe.org (home, about, security, docs) and github.com/sammargolis/OpenScribe (README, LICENSE, local-only/README.md,
// docs/DOWNLOAD_AND_USE.md, docs/NOTE_MODEL_PROVIDERS.md, release v0.1.1). Not hands-on tested, no network capture.
// Privacy, locality, HIPAA and note-quality statements come from the maker and are attributed. No price figures: free (MIT); hosted providers bill separately.
// Companion to: aloe-scribe-review, meetily-review, minutes-review, anarlog-review

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/openscribe-review-hero-en.webp",
    "title": "OpenScribe Review: Open-Source AI Medical Scribe",
    "seoTitle": "OpenScribe Review: Open-Source AI Medical Scribe Software",
    "intro": "OpenScribe records a patient encounter, transcribes it and drafts a structured clinical note. This review covers what the maker documents about its mixed default and its local-only desktop path, what goes over the network, what it costs and how it compares.",
    "metaDescription": "OpenScribe review: open-source AI medical scribe, mixed by default, with a local-only desktop mode per the maker. Data flow, price, limits, alternatives.",
    "twitterDescription": "OpenScribe review: MIT-licensed AI medical scribe; the maker documents a local-only mode. Sources checked, not hands-on tested.",
    "audience": "Clinicians, developers and researchers who want an open-source scribe they can inspect and self-host, and who will review every drafted note.",
    "readTime": "4 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openscribe review",
    "targetKeywords": [
      "openscribe review",
      "openscribe",
      "open source ai medical scribe",
      "local ai medical scribe",
      "self-hosted clinical notes"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenScribe is an open-source AI medical scribe that records patient encounters, transcribes them and drafts structured clinical notes.** According to the maker, it is free and MIT-licensed, its default web setup is mixed (local Whisper, hosted note model) and a separate desktop path runs on local AI only. This review is based on the maker’s pages, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does OpenScribe keep patient audio and notes on my device?",
        "answer": "It depends on the workflow, according to the maker: the default mixed mode transcribes locally but sends transcript text to Anthropic Claude, while the local-only desktop path uses local Whisper and Ollama models with no cloud inference.",
        "bullets": [
          "Free and MIT-licensed; hosted model providers may charge for inference, per the maker.",
          "The latest release lists a macOS Apple Silicon installer; web and Docker setups are documented.",
          "The maker says it is not HIPAA compliant yet and that every note is a draft needing human review."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get OpenScribe",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What OpenScribe Does",
        "anchor": "what-is-openscribe"
      },
      {
        "label": "What Stays Local and What Does Not",
        "anchor": "local-or-cloud"
      },
      {
        "label": "OpenScribe vs. Alternatives",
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
            "text": "OpenScribe turns a recorded patient conversation into a draft clinical note; per the maker, the default is mixed and a local-only mode is optional."
          },
          {
            "type": "plain-terms",
            "text": "It listens to the encounter, writes a transcript with Whisper and asks a language model to fill a note template that a clinician then reviews and edits."
          }
        ],
        "items": [
          "Free and MIT-licensed, according to the maker; hosted model providers may charge for inference.",
          "Default web mode: local Whisper transcription plus a hosted Claude model for the note (maker).",
          "Local-only desktop mode: local Whisper and Ollama models, no cloud inference (maker).",
          "Note templates: History and Physical, SOAP or your own markdown headings.",
          "The maker says it is not HIPAA compliant yet and that all notes are drafts needing human review.",
          "Version 0.1.1 was released in March 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get OpenScribe",
        "content": [
          "**Download the macOS installer from the release page, or run the web app yourself from the repository.** The first-run setup downloads speech and note models, so allow for a large download."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[openscribe.org](https://openscribe.org)"
          },
          {
            "Item": "Source code",
            "Link": "[github.com/sammargolis/OpenScribe](https://github.com/sammargolis/OpenScribe)"
          },
          {
            "Item": "Security",
            "Link": "[Security and data boundaries](https://openscribe.org/security/)"
          },
          {
            "Item": "macOS",
            "Link": "[0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1) (`.dmg`, Apple Silicon)"
          },
          {
            "Item": "License",
            "Link": "[MIT](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE)"
          }
        ],
        "note": "Free under the MIT license per the maker, checked December 24, 2026. Hosted providers you connect bill separately."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "OpenScribe"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "OpenScribe": "0.1.1, released March 12, 2026"
          },
          {
            "Attribute": "Last updated",
            "OpenScribe": "October 29, 2026"
          },
          {
            "Attribute": "License",
            "OpenScribe": "MIT, open source"
          },
          {
            "Attribute": "Platform",
            "OpenScribe": "macOS installer; web and Docker"
          },
          {
            "Attribute": "Models",
            "OpenScribe": "Whisper; Ollama; Claude (default web)"
          },
          {
            "Attribute": "Runs",
            "OpenScribe": "Mixed by default; local-only option (maker)"
          },
          {
            "Attribute": "Note templates",
            "OpenScribe": "Default, SOAP, custom markdown"
          },
          {
            "Attribute": "Storage",
            "OpenScribe": "Encrypted browser storage (maker)"
          },
          {
            "Attribute": "Recommended RAM",
            "OpenScribe": "8 GB, per the maker"
          },
          {
            "Attribute": "Price",
            "OpenScribe": "Free per the maker; hosted providers may charge"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openscribe",
        "title": "What OpenScribe Does",
        "content": [
          "**OpenScribe records a patient encounter in the browser or desktop app, transcribes it with Whisper and asks a language model to draft a structured clinical note.** The note opens in an editor for review, and the maker says encounters are kept in AES-GCM encrypted local storage.",
          "Notes follow a template chosen in Settings: Default (History and Physical), SOAP or your own markdown headings. According to the README, the model fills the sections the transcript supports and leaves out the rest.",
          "The maker describes the desktop path as a fork of the open-source StenoAI project, with a first-run wizard that checks the runtime and downloads Whisper and a note model. A desktop demo also has a Send to OpenClaw button that passes patient and note context to OpenClaw, which can request an OpenEMR note action.",
          "The website names Sam Margolis as founder and lead maintainer and says contributors act as individuals, so their affiliations do not imply institutional endorsement. The README states a recommended minimum of 8 GB of RAM and 20 GB of free disk. PromptQuorum has not measured any of this."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "What Stays Local and What Does Not",
        "content": [
          "**The maker states that the default web mode keeps audio local but sends transcript text to a hosted model, and that the local-only desktop path has no cloud inference.** PromptQuorum did not inspect the network traffic."
        ],
        "columns": [
          "Function",
          "Where it runs"
        ],
        "rows": [
          {
            "Function": "Audio recording",
            "Where it runs": "In the app; kept in memory, not saved (maker)"
          },
          {
            "Function": "Transcription, default web mode",
            "Where it runs": "Local Whisper server, tiny.en model (maker)"
          },
          {
            "Function": "Note writing, default web mode",
            "Where it runs": "Anthropic Claude receives the transcript (maker)"
          },
          {
            "Function": "Local-only desktop mode",
            "Where it runs": "Local Whisper and Ollama; no cloud inference (maker)"
          },
          {
            "Function": "Optional OpenAI Whisper mode",
            "Where it runs": "OpenAI receives the audio (maker)"
          },
          {
            "Function": "Other note models",
            "Where it runs": "Any HTTPS or loopback endpoint you set (maker)"
          },
          {
            "Function": "Send to OpenClaw (desktop demo)",
            "Where it runs": "Patient and note context goes to OpenClaw (maker)"
          },
          {
            "Function": "Model downloads",
            "Where it runs": "Network downloads during setup (maker)"
          }
        ],
        "items": [
          "The maker states that OpenScribe is not HIPAA compliant yet and that its privacy features alone do not make a deployment compliant.",
          "Recording a patient or another person is regulated differently by country and state, and so is patient data. Check consent and data-protection rules first; this page is not legal or medical advice.",
          "A clinician stays responsible for every note; a drafted note does not replace professional review."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenScribe vs. Alternatives",
        "content": [
          "These meeting note apps are also in the directory. OpenScribe is the one here that its maker describes as an AI medical scribe. Prices follow each app’s directory listing."
        ],
        "columns": [
          "App",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "App": "OpenScribe",
            "Pick it when": "You want an open-source scribe with clinical note templates and, per its maker, a local-only mode",
            "Price": "Free (maker)"
          },
          {
            "App": "[Aloe Scribe](/power-local-llm/aloe-scribe-review)",
            "Pick it when": "You want bundled models on Mac or Windows and accept closed source",
            "Price": "Paid"
          },
          {
            "App": "[Meetily](/power-local-llm/meetily-review)",
            "Pick it when": "You want an open-source meeting app that also runs on Linux",
            "Price": "Freemium"
          },
          {
            "App": "[Minutes](/power-local-llm/minutes-review)",
            "Pick it when": "You want a free MIT tool that AI assistants can search",
            "Price": "Free"
          },
          {
            "App": "[Anarlog](/power-local-llm/anarlog-review)",
            "Pick it when": "You want an open-source notepad with optional cloud features",
            "Price": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is OpenScribe free?",
            "a": "Yes, according to the maker: the software is free and MIT-licensed. Hosted model providers, such as Anthropic or OpenAI, may charge for inference if you choose a cloud-backed workflow."
          },
          {
            "q": "Does OpenScribe run locally?",
            "a": "It depends on the workflow, according to the maker. The default web workflow transcribes with local Whisper but sends transcript text to Anthropic Claude to write the note. The local-only desktop workflow uses local transcription and Ollama note models with no cloud inference. Choose and configure the workflow before recording."
          },
          {
            "q": "Is OpenScribe HIPAA compliant?",
            "a": "No, according to the maker. The README says the project is not HIPAA compliant yet and that a health system must still complete its own checklist, including agreements with vendors, a risk analysis and access controls. This is the maker’s statement, not legal advice."
          },
          {
            "q": "Are the notes ready for clinical use?",
            "a": "The maker says AI-generated notes are drafts that require human review. PromptQuorum has not tested the note quality."
          },
          {
            "q": "Which languages does it transcribe?",
            "a": "Per the maker, the default tiny.en model and all .en models transcribe English only. Other languages need a multilingual Whisper model, chosen with a setting or the WHISPER_LANGUAGE variable."
          },
          {
            "q": "Which computers does it run on?",
            "a": "The latest release lists a macOS Apple Silicon installer. The maker also documents Docker and self-hosted web setups and names Windows and Linux among its desktop targets. It recommends at least 8 GB of RAM and 20 GB of free disk."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "OpenScribe’s case is openness: an MIT-licensed scribe whose code, data flow and model choices you can inspect and change, plus a local-only desktop path that the maker documents next to the mixed default.",
          "Weigh that against its stage. The latest release is version 0.1.1, the maker says it is not HIPAA compliant yet, and every note is a draft. The privacy and workflow statements are the maker’s; PromptQuorum has not tested the app.",
          "Choose the workflow before you record anyone: the default mixed setup sends transcript text to a hosted model. Rules on consent, recording and data protection depend on your country and employer; check them first."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[openscribe.org](https://openscribe.org/): project overview, FAQ and maintainer.",
          "[Security](https://openscribe.org/security/): what stays local and what does not.",
          "[GitHub README](https://github.com/sammargolis/OpenScribe): runtime modes, privacy and limitations.",
          "[Local-only runtime](https://github.com/sammargolis/OpenScribe/blob/main/local-only/README.md): local Whisper and Ollama models, telemetry.",
          "[Download and use](https://github.com/sammargolis/OpenScribe/blob/main/docs/DOWNLOAD_AND_USE.md): installers and first-run setup.",
          "[Note model providers](https://github.com/sammargolis/OpenScribe/blob/main/docs/NOTE_MODEL_PROVIDERS.md): configurable note models and transport rules.",
          "[Release 0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1): version, date and assets.",
          "[MIT license](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE): license text."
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/openscribe-review-hero-de.webp",
    "title": "OpenScribe Test: Quelloffener KI-Scribe für klinische Notizen",
    "seoTitle": "OpenScribe Test: Quelloffener KI-Scribe für Ärzte",
    "intro": "OpenScribe nimmt ein Patientengespräch auf, transkribiert es und erstellt den Entwurf einer strukturierten klinischen Notiz. Dieser Test zeigt, was der Hersteller zu Standardbetrieb und reinem Lokalmodus dokumentiert, was über das Netz geht, was es kostet und welche Alternativen es gibt.",
    "metaDescription": "OpenScribe Test: quelloffener KI-Scribe, standardmäßig gemischt, laut Hersteller mit lokalem Desktop-Modus. Datenfluss, Preis, Grenzen, Alternativen.",
    "twitterDescription": "OpenScribe Test: MIT-lizenzierter KI-Scribe; laut Hersteller mit Lokalmodus. Quellen geprüft, nicht selbst getestet.",
    "audience": "Medizinisches Fachpersonal, Entwickler und Forschende, die einen quelloffenen Scribe prüfen und selbst betreiben möchten und jede Notiz selbst kontrollieren.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openscribe test",
    "targetKeywords": [
      "openscribe test",
      "openscribe",
      "open source ki arztassistent",
      "lokale ki medical scribe",
      "klinische notizen selbst hosten"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenScribe ist ein quelloffener KI-Scribe, der Patientengespräche aufnimmt, transkribiert und strukturierte klinische Notizen entwirft.** Laut Hersteller ist er kostenlos und MIT-lizenziert, die Standard-Webvariante ist gemischt (lokales Whisper, gehostetes Notizmodell) und ein eigener Desktop-Pfad läuft nur mit lokaler KI. Dieser Test beruht auf den Seiten des Herstellers, nicht auf eigener Erprobung.",
    "quickAnswerTop": {
      "de": {
        "question": "Bleiben Patientenaudio und Notizen bei OpenScribe auf meinem Gerät?",
        "answer": "Das hängt laut Hersteller vom Ablauf ab: Der gemischte Standardmodus transkribiert lokal, schickt den Transkripttext aber an Anthropic Claude, der rein lokale Desktop-Pfad nutzt lokales Whisper und Ollama-Modelle ohne Cloud-Inferenz.",
        "bullets": [
          "Kostenlos und MIT-lizenziert; gehostete Modellanbieter können laut Hersteller Gebühren für die Inferenz verlangen.",
          "Die neueste Version enthält ein macOS-Installationsprogramm für Apple Silicon; Web- und Docker-Setups sind dokumentiert.",
          "Laut Hersteller ist die Software noch nicht HIPAA-konform, und jede Notiz ist ein Entwurf, den ein Mensch prüfen muss."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenScribe herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was OpenScribe macht",
        "anchor": "what-is-openscribe"
      },
      {
        "label": "Was lokal bleibt und was nicht",
        "anchor": "local-or-cloud"
      },
      {
        "label": "OpenScribe und Alternativen",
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
            "text": "OpenScribe macht aus einem aufgenommenen Patientengespräch den Entwurf einer klinischen Notiz; laut Hersteller ist der Standard gemischt, ein rein lokaler Modus optional."
          },
          {
            "type": "plain-terms",
            "text": "Es hört dem Gespräch zu, erstellt mit Whisper ein Transkript und lässt ein Sprachmodell eine Notizvorlage ausfüllen, die dann medizinisches Fachpersonal prüft und bearbeitet."
          }
        ],
        "items": [
          "Laut Hersteller kostenlos und MIT-lizenziert; gehostete Modellanbieter können Gebühren verlangen.",
          "Standard-Webmodus: lokale Whisper-Transkription plus gehostetes Claude-Modell für die Notiz (Hersteller).",
          "Rein lokaler Desktop-Modus: lokales Whisper und Ollama-Modelle, keine Cloud-Inferenz (Hersteller).",
          "Notizvorlagen: Anamnese und Befund (History and Physical), SOAP oder eigene Markdown-Überschriften.",
          "Laut Hersteller noch nicht HIPAA-konform; alle Notizen sind Entwürfe, die ein Mensch prüfen muss.",
          "Version 0.1.1 erschien im März 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenScribe herunterladen",
        "content": [
          "**Laden Sie das macOS-Installationsprogramm von der Release-Seite herunter oder betreiben Sie die Web-App selbst aus dem Repository.** Die Ersteinrichtung lädt Sprach- und Notizmodelle herunter, planen Sie also einen großen Download ein."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[openscribe.org](https://openscribe.org)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[github.com/sammargolis/OpenScribe](https://github.com/sammargolis/OpenScribe)"
          },
          {
            "Angebot": "Sicherheit",
            "Link": "[Sicherheit und Datengrenzen](https://openscribe.org/security/)"
          },
          {
            "Angebot": "macOS",
            "Link": "[0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1) (`.dmg`, Apple Silicon)"
          },
          {
            "Angebot": "Lizenz",
            "Link": "[MIT](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE)"
          }
        ],
        "note": "Laut Hersteller kostenlos unter der MIT-Lizenz, geprüft am 24. Dezember 2026. Angebundene Cloud-Anbieter berechnen separat."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "OpenScribe"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "OpenScribe": "0.1.1, veröffentlicht am 12. März 2026"
          },
          {
            "Merkmal": "Letztes Update",
            "OpenScribe": "29. Oktober 2026"
          },
          {
            "Merkmal": "Lizenz",
            "OpenScribe": "MIT, quelloffen"
          },
          {
            "Merkmal": "Plattform",
            "OpenScribe": "macOS-Installer; Web und Docker"
          },
          {
            "Merkmal": "Modelle",
            "OpenScribe": "Whisper; Ollama; Claude (Standard-Web)"
          },
          {
            "Merkmal": "Betrieb",
            "OpenScribe": "Standard gemischt; Lokalmodus optional (Hersteller)"
          },
          {
            "Merkmal": "Notizvorlagen",
            "OpenScribe": "Standard, SOAP, eigenes Markdown"
          },
          {
            "Merkmal": "Speicherung",
            "OpenScribe": "Verschlüsselter Browser-Speicher (Hersteller)"
          },
          {
            "Merkmal": "Empfohlener RAM",
            "OpenScribe": "8 GB laut Hersteller"
          },
          {
            "Merkmal": "Preis",
            "OpenScribe": "Laut Hersteller kostenlos; Cloud ggf. kostenpflichtig"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openscribe",
        "title": "Was OpenScribe macht",
        "content": [
          "**OpenScribe nimmt ein Patientengespräch im Browser oder in der Desktop-App auf, transkribiert es mit Whisper und lässt ein Sprachmodell eine strukturierte klinische Notiz entwerfen.** Die Notiz öffnet sich zur Prüfung in einem Editor; laut Hersteller werden Gespräche in AES-GCM-verschlüsseltem lokalem Speicher abgelegt.",
          "Die Notizen folgen einer Vorlage aus den Einstellungen: Standard (History and Physical), SOAP oder eigene Markdown-Überschriften. Laut README füllt das Modell die Abschnitte, die das Transkript hergibt, und lässt den Rest weg.",
          "Den Desktop-Pfad beschreibt der Hersteller als Fork des quelloffenen Projekts StenoAI, mit einem Einrichtungsassistenten beim ersten Start, der die Laufzeit prüft und Whisper sowie ein Notizmodell lädt. Eine Desktop-Demo hat zudem die Schaltfläche „Send to OpenClaw“, die Patienten- und Notizkontext an OpenClaw übergibt, das eine OpenEMR-Notizaktion anfordern kann.",
          "Die Website nennt Sam Margolis als Gründer und Hauptmaintainer und sagt, Beitragende handelten als Einzelpersonen, ihre Zugehörigkeiten bedeuteten keine institutionelle Billigung. Das README nennt mindestens 8 GB RAM und 20 GB freien Speicherplatz als Empfehlung. PromptQuorum hat nichts davon gemessen."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "Was lokal bleibt und was nicht",
        "content": [
          "**Laut Hersteller bleibt das Audio im gemischten Standard-Webmodus lokal, der Transkripttext geht aber an ein gehostetes Modell; der rein lokale Desktop-Pfad kommt ohne Cloud-Inferenz aus.** PromptQuorum hat den Netzwerkverkehr nicht geprüft."
        ],
        "columns": [
          "Funktion",
          "Wo sie läuft"
        ],
        "rows": [
          {
            "Funktion": "Audioaufnahme",
            "Wo sie läuft": "In der App; nur im Speicher, nicht gesichert (Hersteller)"
          },
          {
            "Funktion": "Transkription, Standard-Webmodus",
            "Wo sie läuft": "Lokaler Whisper-Server, Modell tiny.en (Hersteller)"
          },
          {
            "Funktion": "Notiz schreiben, Standard-Webmodus",
            "Wo sie läuft": "Anthropic Claude erhält das Transkript (Hersteller)"
          },
          {
            "Funktion": "Rein lokaler Desktop-Modus",
            "Wo sie läuft": "Lokales Whisper und Ollama; keine Cloud-Inferenz (Hersteller)"
          },
          {
            "Funktion": "Optionaler OpenAI-Whisper-Modus",
            "Wo sie läuft": "OpenAI erhält das Audio (Hersteller)"
          },
          {
            "Funktion": "Andere Notizmodelle",
            "Wo sie läuft": "Jeder HTTPS- oder Loopback-Endpunkt, den Sie einrichten (Hersteller)"
          },
          {
            "Funktion": "Send to OpenClaw (Desktop-Demo)",
            "Wo sie läuft": "Patienten- und Notizkontext geht an OpenClaw (Hersteller)"
          },
          {
            "Funktion": "Modell-Downloads",
            "Wo sie läuft": "Netzwerk-Downloads bei der Einrichtung (Hersteller)"
          }
        ],
        "items": [
          "Laut Hersteller ist OpenScribe noch nicht HIPAA-konform, und die Datenschutzfunktionen allein machen einen Betrieb nicht konform.",
          "Aufnahmen von Patienten oder anderen Personen sowie Patientendaten sind je nach Land und Bundesstaat unterschiedlich geregelt. Klären Sie Einwilligung und Datenschutzregeln vorab; dies ist keine Rechts- oder medizinische Beratung.",
          "Die behandelnde Person bleibt für jede Notiz verantwortlich; ein Entwurf ersetzt keine fachliche Prüfung."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenScribe und Alternativen",
        "content": [
          "Diese Meeting-Notiz-Apps stehen ebenfalls im Verzeichnis. OpenScribe ist die, die der Hersteller als medizinischen KI-Scribe beschreibt. Preise entsprechen dem jeweiligen Verzeichniseintrag."
        ],
        "columns": [
          "App",
          "Passend, wenn",
          "Preis"
        ],
        "rows": [
          {
            "App": "OpenScribe",
            "Passend, wenn": "Sie einen quelloffenen Scribe mit klinischen Vorlagen und, laut Hersteller, einem Lokalmodus wollen",
            "Preis": "Kostenlos (Hersteller)"
          },
          {
            "App": "[Aloe Scribe](/de/power-local-llm/aloe-scribe-review)",
            "Passend, wenn": "Sie mitgelieferte Modelle für Mac oder Windows wollen und geschlossenen Code akzeptieren",
            "Preis": "Kostenpflichtig"
          },
          {
            "App": "[Meetily](/de/power-local-llm/meetily-review)",
            "Passend, wenn": "Sie eine quelloffene Meeting-App suchen, die auch unter Linux läuft",
            "Preis": "Freemium"
          },
          {
            "App": "[Minutes](/de/power-local-llm/minutes-review)",
            "Passend, wenn": "Sie ein kostenloses MIT-Werkzeug wollen, das KI-Assistenten durchsuchen",
            "Preis": "Kostenlos"
          },
          {
            "App": "[Anarlog](/de/power-local-llm/anarlog-review)",
            "Passend, wenn": "Sie ein quelloffenes Notizwerkzeug mit optionalen Cloud-Funktionen wollen",
            "Preis": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist OpenScribe kostenlos?",
            "a": "Ja, laut Hersteller: Die Software ist kostenlos und MIT-lizenziert. Gehostete Modellanbieter wie Anthropic oder OpenAI können Gebühren für die Inferenz verlangen, wenn Sie einen Cloud-Ablauf wählen."
          },
          {
            "q": "Läuft OpenScribe lokal?",
            "a": "Laut Hersteller hängt das vom Ablauf ab. Der Standard-Webablauf transkribiert mit lokalem Whisper, schickt den Transkripttext aber an Anthropic Claude, das die Notiz schreibt. Der rein lokale Desktop-Ablauf nutzt lokale Transkription und Ollama-Notizmodelle ohne Cloud-Inferenz. Wählen und konfigurieren Sie den Ablauf vor der Aufnahme."
          },
          {
            "q": "Ist OpenScribe HIPAA-konform?",
            "a": "Nein, laut Hersteller. Das README sagt, das Projekt sei noch nicht HIPAA-konform und ein Gesundheitssystem müsse weiterhin eine eigene Checkliste abarbeiten, darunter Verträge mit Anbietern, eine Risikoanalyse und Zugriffskontrollen. Das ist die Aussage des Herstellers, keine Rechtsberatung."
          },
          {
            "q": "Sind die Notizen klinisch einsetzbar?",
            "a": "Laut Hersteller sind KI-erzeugte Notizen Entwürfe, die ein Mensch prüfen muss. PromptQuorum hat die Notizqualität nicht getestet."
          },
          {
            "q": "Welche Sprachen transkribiert es?",
            "a": "Laut Hersteller transkribieren das Standardmodell tiny.en und alle .en-Modelle nur Englisch. Andere Sprachen brauchen ein mehrsprachiges Whisper-Modell, gewählt über eine Einstellung oder die Variable WHISPER_LANGUAGE."
          },
          {
            "q": "Auf welchen Rechnern läuft es?",
            "a": "Die neueste Version enthält ein macOS-Installationsprogramm für Apple Silicon. Der Hersteller dokumentiert außerdem Docker- und selbst gehostete Web-Setups und nennt Windows und Linux als Desktop-Ziele. Empfohlen werden mindestens 8 GB RAM und 20 GB freier Speicher."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Für OpenScribe spricht die Offenheit: ein MIT-lizenzierter Scribe, dessen Code, Datenfluss und Modellwahl Sie prüfen und ändern können, dazu ein rein lokaler Desktop-Pfad, den der Hersteller neben dem gemischten Standard dokumentiert.",
          "Dagegen steht der Reifegrad. Die neueste Version ist 0.1.1, laut Hersteller ist die Software noch nicht HIPAA-konform, und jede Notiz ist ein Entwurf. Die Aussagen zu Datenschutz und Ablauf stammen vom Hersteller; PromptQuorum hat die App nicht getestet.",
          "Wählen Sie den Ablauf, bevor Sie jemanden aufnehmen: Das gemischte Standard-Setup schickt Transkripttext an ein gehostetes Modell. Regeln zu Einwilligung, Aufnahme und Datenschutz hängen von Land und Arbeitgeber ab; klären Sie sie vorab."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[openscribe.org](https://openscribe.org/): Projektüberblick, FAQ und Maintainer.",
          "[Sicherheit](https://openscribe.org/security/): was lokal bleibt und was nicht.",
          "[GitHub-README](https://github.com/sammargolis/OpenScribe): Betriebsarten, Datenschutz und Einschränkungen.",
          "[Rein lokale Laufzeit](https://github.com/sammargolis/OpenScribe/blob/main/local-only/README.md): lokales Whisper und Ollama-Modelle, Telemetrie.",
          "[Download und Nutzung](https://github.com/sammargolis/OpenScribe/blob/main/docs/DOWNLOAD_AND_USE.md): Installationsprogramme und Ersteinrichtung.",
          "[Notizmodell-Anbieter](https://github.com/sammargolis/OpenScribe/blob/main/docs/NOTE_MODEL_PROVIDERS.md): konfigurierbare Notizmodelle und Transportregeln.",
          "[Release 0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1): Version, Datum und Dateien.",
          "[MIT-Lizenz](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE): Lizenztext."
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/openscribe-review-hero-fr.webp",
    "title": "Test OpenScribe : scribe médical IA open source",
    "seoTitle": "Test d’OpenScribe : scribe médical IA open source",
    "intro": "OpenScribe enregistre une consultation, la transcrit et rédige un brouillon de note clinique structurée. Ce test présente ce que le fabricant documente sur son mode mixte par défaut et son mode de bureau uniquement local, ce qui transite par le réseau, le prix et les alternatives.",
    "metaDescription": "Test OpenScribe : scribe médical IA open source, mixte par défaut, avec un mode de bureau uniquement local selon le fabricant. Données, prix, limites.",
    "twitterDescription": "Test OpenScribe : scribe médical IA sous licence MIT ; mode local documenté par le fabricant. Sources vérifiées, non testé en pratique.",
    "audience": "Soignants, développeurs et chercheurs qui veulent un scribe open source, vérifiable et auto-hébergeable, et qui relisent chaque note rédigée.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test openscribe",
    "targetKeywords": [
      "test openscribe",
      "openscribe",
      "scribe médical ia open source",
      "ia locale scribe médical",
      "notes cliniques auto-hébergées"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenScribe est un scribe médical IA open source qui enregistre les consultations, les transcrit et rédige des notes cliniques structurées.** Selon le fabricant, il est gratuit et sous licence MIT, sa configuration web par défaut est mixte (Whisper local, modèle de notes hébergé) et un mode de bureau distinct fonctionne uniquement avec une IA locale. Ce test repose sur les pages du fabricant, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "OpenScribe garde-t-il l’audio et les notes des patients sur mon appareil ?",
        "answer": "Cela dépend du mode, selon le fabricant : le mode mixte par défaut transcrit en local mais envoie le texte de la transcription à Anthropic Claude, alors que le mode de bureau uniquement local utilise Whisper et des modèles Ollama en local, sans inférence dans le cloud.",
        "bullets": [
          "Gratuit et sous licence MIT ; les fournisseurs de modèles hébergés peuvent facturer l’inférence, selon le fabricant.",
          "La dernière version propose un installeur macOS pour Apple Silicon ; des installations web et Docker sont documentées.",
          "Le fabricant indique qu’il n’est pas encore conforme à HIPAA et que chaque note est un brouillon à relire par un humain."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Télécharger OpenScribe",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait OpenScribe",
        "anchor": "what-is-openscribe"
      },
      {
        "label": "Ce qui reste local et ce qui ne le reste pas",
        "anchor": "local-or-cloud"
      },
      {
        "label": "OpenScribe face aux alternatives",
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
            "text": "OpenScribe transforme une consultation enregistrée en brouillon de note clinique ; selon le fabricant, le mode par défaut est mixte et un mode uniquement local est optionnel."
          },
          {
            "type": "plain-terms",
            "text": "Il écoute la consultation, produit une transcription avec Whisper et demande à un modèle de langage de remplir un modèle de note que le soignant relit et corrige."
          }
        ],
        "items": [
          "Gratuit et sous licence MIT, selon le fabricant ; les fournisseurs de modèles hébergés peuvent facturer l’inférence.",
          "Mode web par défaut : transcription Whisper locale et modèle Claude hébergé pour la note (fabricant).",
          "Mode de bureau uniquement local : Whisper et modèles Ollama en local, sans inférence dans le cloud (fabricant).",
          "Modèles de note : History and Physical, SOAP ou vos propres titres Markdown.",
          "Le fabricant indique qu’il n’est pas encore conforme à HIPAA et que toutes les notes sont des brouillons à relire.",
          "La version 0.1.1 est sortie en mars 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger OpenScribe",
        "content": [
          "**Téléchargez l’installeur macOS depuis la page des versions, ou lancez vous-même l’application web depuis le dépôt.** La première configuration télécharge des modèles de parole et de notes : prévoyez un téléchargement volumineux."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[openscribe.org](https://openscribe.org)"
          },
          {
            "Élément": "Code source",
            "Lien": "[github.com/sammargolis/OpenScribe](https://github.com/sammargolis/OpenScribe)"
          },
          {
            "Élément": "Sécurité",
            "Lien": "[Sécurité et frontières des données](https://openscribe.org/security/)"
          },
          {
            "Élément": "macOS",
            "Lien": "[0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1) (`.dmg`, Apple Silicon)"
          },
          {
            "Élément": "Licence",
            "Lien": "[MIT](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE)"
          }
        ],
        "note": "Gratuit sous licence MIT selon le fabricant, vérifié le 24 décembre 2026. Les fournisseurs hébergés que vous connectez facturent à part."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "OpenScribe"
        ],
        "rows": [
          {
            "Critère": "Version",
            "OpenScribe": "0.1.1, publiée le 12 mars 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "OpenScribe": "29 octobre 2026"
          },
          {
            "Critère": "Licence",
            "OpenScribe": "MIT, open source"
          },
          {
            "Critère": "Plateforme",
            "OpenScribe": "Installeur macOS ; web et Docker"
          },
          {
            "Critère": "Modèles",
            "OpenScribe": "Whisper ; Ollama ; Claude (web par défaut)"
          },
          {
            "Critère": "Exécution",
            "OpenScribe": "Mixte par défaut ; mode local en option (fabricant)"
          },
          {
            "Critère": "Modèles de note",
            "OpenScribe": "Standard, SOAP, Markdown libre"
          },
          {
            "Critère": "Stockage",
            "OpenScribe": "Stockage navigateur chiffré (fabricant)"
          },
          {
            "Critère": "RAM recommandée",
            "OpenScribe": "8 Go selon le fabricant"
          },
          {
            "Critère": "Prix",
            "OpenScribe": "Gratuit selon le fabricant ; cloud éventuellement payant"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openscribe",
        "title": "Ce que fait OpenScribe",
        "content": [
          "**OpenScribe enregistre une consultation dans le navigateur ou l’application de bureau, la transcrit avec Whisper et demande à un modèle de langage de rédiger une note clinique structurée.** La note s’ouvre dans un éditeur pour relecture ; le fabricant indique que les consultations sont conservées dans un stockage local chiffré en AES-GCM.",
          "Les notes suivent un modèle choisi dans les réglages : Standard (History and Physical), SOAP ou vos propres titres Markdown. D’après le README, le modèle remplit les sections que la transcription permet de renseigner et omet le reste.",
          "Le fabricant décrit le mode de bureau comme un fork du projet open source StenoAI, avec un assistant de premier lancement qui vérifie l’environnement et télécharge Whisper et un modèle de notes. Une démo de bureau propose aussi un bouton Send to OpenClaw qui transmet le contexte patient et note à OpenClaw, lequel peut demander une action de note OpenEMR.",
          "Le site nomme Sam Margolis comme fondateur et mainteneur principal et précise que les contributeurs agissent à titre individuel : leurs affiliations n’impliquent aucun soutien institutionnel. Le README recommande au moins 8 Go de RAM et 20 Go d’espace disque libre. PromptQuorum n’a rien mesuré de tout cela."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "Ce qui reste local et ce qui ne le reste pas",
        "content": [
          "**Le fabricant indique qu’en mode web mixte par défaut l’audio reste local mais le texte de la transcription part vers un modèle hébergé, et que le mode de bureau uniquement local n’utilise aucune inférence dans le cloud.** PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "columns": [
          "Fonction",
          "Lieu d’exécution"
        ],
        "rows": [
          {
            "Fonction": "Enregistrement audio",
            "Lieu d’exécution": "Dans l’app ; en mémoire, non conservé (fabricant)"
          },
          {
            "Fonction": "Transcription, mode web par défaut",
            "Lieu d’exécution": "Serveur Whisper local, modèle tiny.en (fabricant)"
          },
          {
            "Fonction": "Rédaction de la note, web par défaut",
            "Lieu d’exécution": "Anthropic Claude reçoit la transcription (fabricant)"
          },
          {
            "Fonction": "Mode de bureau uniquement local",
            "Lieu d’exécution": "Whisper et Ollama en local ; pas d’inférence cloud (fabricant)"
          },
          {
            "Fonction": "Mode OpenAI Whisper en option",
            "Lieu d’exécution": "OpenAI reçoit l’audio (fabricant)"
          },
          {
            "Fonction": "Autres modèles de notes",
            "Lieu d’exécution": "Tout point d’accès HTTPS ou loopback que vous configurez (fabricant)"
          },
          {
            "Fonction": "Send to OpenClaw (démo de bureau)",
            "Lieu d’exécution": "Le contexte patient et note part vers OpenClaw (fabricant)"
          },
          {
            "Fonction": "Téléchargement des modèles",
            "Lieu d’exécution": "Téléchargements réseau lors de la configuration (fabricant)"
          }
        ],
        "items": [
          "Le fabricant indique qu’OpenScribe n’est pas encore conforme à HIPAA et que ses fonctions de confidentialité seules ne rendent pas un déploiement conforme.",
          "L’enregistrement d’un patient ou d’une autre personne, comme les données de santé, est encadré différemment selon les pays. Vérifiez d’abord le consentement et les règles de protection des données ; cette page ne constitue ni un avis juridique ni un avis médical.",
          "Le soignant reste responsable de chaque note ; un brouillon ne remplace pas la relecture professionnelle."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenScribe face aux alternatives",
        "content": [
          "Ces applications de notes de réunion figurent aussi dans l’annuaire. OpenScribe est celle que son fabricant décrit comme un scribe médical IA. Les prix reprennent la fiche de chaque application dans l’annuaire."
        ],
        "columns": [
          "Application",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Application": "OpenScribe",
            "À choisir si": "Vous voulez un scribe open source avec modèles de notes cliniques et, selon son fabricant, un mode local",
            "Prix": "Gratuit (fabricant)"
          },
          {
            "Application": "[Aloe Scribe](/fr/power-local-llm/aloe-scribe-review)",
            "À choisir si": "Vous voulez des modèles fournis sur Mac ou Windows et acceptez un code fermé",
            "Prix": "Payant"
          },
          {
            "Application": "[Meetily](/fr/power-local-llm/meetily-review)",
            "À choisir si": "Vous voulez une application de réunion open source qui tourne aussi sous Linux",
            "Prix": "Freemium"
          },
          {
            "Application": "[Minutes](/fr/power-local-llm/minutes-review)",
            "À choisir si": "Vous voulez un outil MIT gratuit que des assistants IA peuvent interroger",
            "Prix": "Gratuit"
          },
          {
            "Application": "[Anarlog](/fr/power-local-llm/anarlog-review)",
            "À choisir si": "Vous voulez un bloc-notes open source avec des fonctions cloud optionnelles",
            "Prix": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "OpenScribe est-il gratuit ?",
            "a": "Oui, selon le fabricant : le logiciel est gratuit et sous licence MIT. Les fournisseurs de modèles hébergés, comme Anthropic ou OpenAI, peuvent facturer l’inférence si vous choisissez un mode appuyé sur le cloud."
          },
          {
            "q": "OpenScribe fonctionne-t-il en local ?",
            "a": "Cela dépend du mode, selon le fabricant. Le mode web par défaut transcrit avec Whisper en local mais envoie le texte de la transcription à Anthropic Claude pour écrire la note. Le mode de bureau uniquement local utilise la transcription locale et des modèles de notes Ollama, sans inférence dans le cloud. Choisissez et configurez le mode avant d’enregistrer."
          },
          {
            "q": "OpenScribe est-il conforme à HIPAA ?",
            "a": "Non, selon le fabricant. Le README indique que le projet n’est pas encore conforme à HIPAA et qu’un établissement de santé doit encore suivre sa propre liste de contrôle : contrats avec les prestataires, analyse de risques et contrôles d’accès. C’est la déclaration du fabricant, pas un avis juridique."
          },
          {
            "q": "Les notes sont-elles prêtes pour un usage clinique ?",
            "a": "Le fabricant indique que les notes générées par l’IA sont des brouillons à relire par un humain. PromptQuorum n’a pas testé la qualité des notes."
          },
          {
            "q": "Quelles langues transcrit-il ?",
            "a": "Selon le fabricant, le modèle par défaut tiny.en et tous les modèles .en ne transcrivent que l’anglais. Les autres langues demandent un modèle Whisper multilingue, choisi par un réglage ou la variable WHISPER_LANGUAGE."
          },
          {
            "q": "Sur quels ordinateurs fonctionne-t-il ?",
            "a": "La dernière version propose un installeur macOS pour Apple Silicon. Le fabricant documente aussi des installations Docker et web auto-hébergées et cite Windows et Linux parmi ses cibles de bureau. Il recommande au moins 8 Go de RAM et 20 Go d’espace disque libre."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "L’atout d’OpenScribe est l’ouverture : un scribe sous licence MIT dont vous pouvez examiner et modifier le code, le flux de données et le choix des modèles, avec un mode de bureau uniquement local que le fabricant documente à côté du mode mixte par défaut.",
          "À mettre en balance avec sa maturité. La dernière version est la 0.1.1, le fabricant indique qu’il n’est pas encore conforme à HIPAA et chaque note est un brouillon. Les déclarations sur la confidentialité et les modes sont celles du fabricant ; PromptQuorum n’a pas testé l’application.",
          "Choisissez le mode avant d’enregistrer quiconque : la configuration mixte par défaut envoie le texte de la transcription à un modèle hébergé. Les règles sur le consentement, l’enregistrement et la protection des données dépendent de votre pays et de votre employeur ; vérifiez-les d’abord."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[openscribe.org](https://openscribe.org/): présentation du projet, FAQ et mainteneur.",
          "[Sécurité](https://openscribe.org/security/): ce qui reste local et ce qui ne l’est pas.",
          "[README GitHub](https://github.com/sammargolis/OpenScribe): modes d’exécution, confidentialité et limites.",
          "[Exécution uniquement locale](https://github.com/sammargolis/OpenScribe/blob/main/local-only/README.md): Whisper et modèles Ollama en local, télémétrie.",
          "[Télécharger et utiliser](https://github.com/sammargolis/OpenScribe/blob/main/docs/DOWNLOAD_AND_USE.md): installeurs et première configuration.",
          "[Fournisseurs de modèles de notes](https://github.com/sammargolis/OpenScribe/blob/main/docs/NOTE_MODEL_PROVIDERS.md): modèles de notes configurables et règles de transport.",
          "[Version 0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1): version, date et fichiers.",
          "[Licence MIT](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE): texte de la licence."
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/openscribe-review-hero-es.webp",
    "title": "Análisis de OpenScribe: escriba médico con IA de código abierto",
    "seoTitle": "Análisis de OpenScribe: escriba médico de código abierto",
    "intro": "OpenScribe graba una consulta, la transcribe y redacta un borrador de nota clínica estructurada. Este análisis recoge lo que documenta el fabricante sobre su modo mixto por defecto y su modo de escritorio solo local, qué viaja por la red, cuánto cuesta y qué alternativas hay.",
    "metaDescription": "Análisis de OpenScribe: escriba médico con IA abierto, mixto por defecto y con modo de escritorio solo local según el fabricante. Datos, precio y límites.",
    "twitterDescription": "Análisis de OpenScribe: escriba médico con IA y licencia MIT; el fabricante documenta un modo local. Fuentes revisadas, sin pruebas prácticas.",
    "audience": "Profesionales sanitarios, desarrolladores e investigadores que quieren un escriba de código abierto que puedan inspeccionar y alojar por su cuenta, y que revisarán cada nota redactada.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis openscribe",
    "targetKeywords": [
      "análisis openscribe",
      "openscribe",
      "escriba médico ia código abierto",
      "ia local escriba médico",
      "notas clínicas autoalojadas"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenScribe es un escriba médico con IA de código abierto que graba consultas, las transcribe y redacta notas clínicas estructuradas.** Según el fabricante, es gratuito y tiene licencia MIT, su configuración web por defecto es mixta (Whisper local, modelo de notas alojado) y una vía de escritorio aparte funciona solo con IA local. Este análisis se basa en las páginas del fabricante, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿OpenScribe mantiene el audio y las notas de los pacientes en mi equipo?",
        "answer": "Depende del modo, según el fabricante: el modo mixto por defecto transcribe en local pero envía el texto de la transcripción a Anthropic Claude, mientras que la vía de escritorio solo local usa Whisper y modelos de Ollama en tu equipo, sin inferencia en la nube.",
        "bullets": [
          "Gratuito y con licencia MIT; los proveedores de modelos alojados pueden cobrar la inferencia, según el fabricante.",
          "La última versión incluye un instalador de macOS para Apple Silicon; hay configuraciones web y Docker documentadas.",
          "El fabricante indica que aún no cumple HIPAA y que cada nota es un borrador que debe revisar una persona."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descargar OpenScribe",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace OpenScribe",
        "anchor": "what-is-openscribe"
      },
      {
        "label": "Qué se queda en local y qué no",
        "anchor": "local-or-cloud"
      },
      {
        "label": "OpenScribe frente a las alternativas",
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
            "text": "OpenScribe convierte una consulta grabada en el borrador de una nota clínica; según el fabricante, el modo por defecto es mixto y un modo solo local es opcional."
          },
          {
            "type": "plain-terms",
            "text": "Escucha la consulta, genera una transcripción con Whisper y pide a un modelo de lenguaje que rellene una plantilla de nota que el profesional revisa y edita."
          }
        ],
        "items": [
          "Gratuito y con licencia MIT, según el fabricante; los proveedores de modelos alojados pueden cobrar la inferencia.",
          "Modo web por defecto: transcripción local con Whisper y un modelo Claude alojado para la nota (fabricante).",
          "Modo de escritorio solo local: Whisper y modelos de Ollama en local, sin inferencia en la nube (fabricante).",
          "Plantillas de nota: History and Physical, SOAP o tus propios encabezados Markdown.",
          "El fabricante indica que aún no cumple HIPAA y que todas las notas son borradores que requieren revisión humana.",
          "La versión 0.1.1 se publicó en marzo de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar OpenScribe",
        "content": [
          "**Descarga el instalador de macOS desde la página de versiones, o ejecuta tú mismo la aplicación web desde el repositorio.** La primera configuración descarga modelos de voz y de notas, así que prevé una descarga grande."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[openscribe.org](https://openscribe.org)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[github.com/sammargolis/OpenScribe](https://github.com/sammargolis/OpenScribe)"
          },
          {
            "Elemento": "Seguridad",
            "Enlace": "[Seguridad y límites de los datos](https://openscribe.org/security/)"
          },
          {
            "Elemento": "macOS",
            "Enlace": "[0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1) (`.dmg`, Apple Silicon)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[MIT](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE)"
          }
        ],
        "note": "Gratuito con licencia MIT según el fabricante, comprobado el 24 de diciembre de 2026. Los proveedores alojados que conectes cobran aparte."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Característica",
          "OpenScribe"
        ],
        "rows": [
          {
            "Característica": "Versión",
            "OpenScribe": "0.1.1, publicada el 12 de marzo de 2026"
          },
          {
            "Característica": "Última actualización",
            "OpenScribe": "29 de octubre de 2026"
          },
          {
            "Característica": "Licencia",
            "OpenScribe": "MIT, código abierto"
          },
          {
            "Característica": "Plataforma",
            "OpenScribe": "Instalador macOS; web y Docker"
          },
          {
            "Característica": "Modelos",
            "OpenScribe": "Whisper; Ollama; Claude (web por defecto)"
          },
          {
            "Característica": "Ejecución",
            "OpenScribe": "Mixto por defecto; modo local opcional (fabricante)"
          },
          {
            "Característica": "Plantillas de nota",
            "OpenScribe": "Estándar, SOAP, Markdown propio"
          },
          {
            "Característica": "Almacenamiento",
            "OpenScribe": "Almacenamiento cifrado del navegador (fabricante)"
          },
          {
            "Característica": "RAM recomendada",
            "OpenScribe": "8 GB según el fabricante"
          },
          {
            "Característica": "Precio",
            "OpenScribe": "Gratis según el fabricante; la nube puede costar"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openscribe",
        "title": "Qué hace OpenScribe",
        "content": [
          "**OpenScribe graba una consulta en el navegador o en la aplicación de escritorio, la transcribe con Whisper y pide a un modelo de lenguaje que redacte una nota clínica estructurada.** La nota se abre en un editor para su revisión, y el fabricante indica que las consultas se guardan en almacenamiento local cifrado con AES-GCM.",
          "Las notas siguen una plantilla elegida en Ajustes: Estándar (History and Physical), SOAP o tus propios encabezados Markdown. Según el README, el modelo rellena las secciones que respalda la transcripción y omite el resto.",
          "El fabricante describe la vía de escritorio como un fork del proyecto de código abierto StenoAI, con un asistente de primer arranque que comprueba el entorno y descarga Whisper y un modelo de notas. Una demo de escritorio incluye además un botón Send to OpenClaw que pasa el contexto del paciente y de la nota a OpenClaw, que puede solicitar una acción de nota en OpenEMR.",
          "El sitio nombra a Sam Margolis como fundador y mantenedor principal y dice que los colaboradores actúan a título individual, por lo que sus afiliaciones no implican respaldo institucional. El README recomienda al menos 8 GB de RAM y 20 GB de disco libre. PromptQuorum no ha medido nada de esto."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "Qué se queda en local y qué no",
        "content": [
          "**El fabricante indica que en el modo web mixto por defecto el audio se queda en local pero el texto de la transcripción va a un modelo alojado, y que la vía de escritorio solo local no usa inferencia en la nube.** PromptQuorum no inspeccionó el tráfico de red."
        ],
        "columns": [
          "Función",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Función": "Grabación de audio",
            "Dónde se ejecuta": "En la app; en memoria, sin guardar (fabricante)"
          },
          {
            "Función": "Transcripción, modo web por defecto",
            "Dónde se ejecuta": "Servidor Whisper local, modelo tiny.en (fabricante)"
          },
          {
            "Función": "Redacción de la nota, web por defecto",
            "Dónde se ejecuta": "Anthropic Claude recibe la transcripción (fabricante)"
          },
          {
            "Función": "Modo de escritorio solo local",
            "Dónde se ejecuta": "Whisper y Ollama en local; sin inferencia en la nube (fabricante)"
          },
          {
            "Función": "Modo OpenAI Whisper opcional",
            "Dónde se ejecuta": "OpenAI recibe el audio (fabricante)"
          },
          {
            "Función": "Otros modelos de notas",
            "Dónde se ejecuta": "Cualquier punto HTTPS o de loopback que configures (fabricante)"
          },
          {
            "Función": "Send to OpenClaw (demo de escritorio)",
            "Dónde se ejecuta": "El contexto de paciente y nota va a OpenClaw (fabricante)"
          },
          {
            "Función": "Descarga de modelos",
            "Dónde se ejecuta": "Descargas de red durante la configuración (fabricante)"
          }
        ],
        "items": [
          "El fabricante indica que OpenScribe aún no cumple HIPAA y que sus funciones de privacidad por sí solas no hacen conforme un despliegue.",
          "Grabar a un paciente o a otra persona, y tratar datos de pacientes, está regulado de forma distinta según el país. Comprueba antes el consentimiento y las normas de protección de datos; esta página no es asesoramiento legal ni médico.",
          "El profesional sanitario sigue siendo responsable de cada nota; un borrador no sustituye la revisión profesional."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenScribe frente a las alternativas",
        "content": [
          "Estas aplicaciones de notas de reuniones también están en el directorio. OpenScribe es la que su fabricante describe como un escriba médico con IA. Los precios siguen la ficha de cada aplicación en el directorio."
        ],
        "columns": [
          "Aplicación",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Aplicación": "OpenScribe",
            "Elígela si": "Quieres un escriba de código abierto con plantillas clínicas y, según su fabricante, un modo local",
            "Precio": "Gratis (fabricante)"
          },
          {
            "Aplicación": "[Aloe Scribe](/es/power-local-llm/aloe-scribe-review)",
            "Elígela si": "Quieres modelos incluidos en Mac o Windows y aceptas código cerrado",
            "Precio": "De pago"
          },
          {
            "Aplicación": "[Meetily](/es/power-local-llm/meetily-review)",
            "Elígela si": "Quieres una app de reuniones de código abierto que también funcione en Linux",
            "Precio": "Freemium"
          },
          {
            "Aplicación": "[Minutes](/es/power-local-llm/minutes-review)",
            "Elígela si": "Quieres una herramienta MIT gratuita que los asistentes de IA puedan consultar",
            "Precio": "Gratis"
          },
          {
            "Aplicación": "[Anarlog](/es/power-local-llm/anarlog-review)",
            "Elígela si": "Quieres un bloc de notas de código abierto con funciones opcionales en la nube",
            "Precio": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿OpenScribe es gratuito?",
            "a": "Sí, según el fabricante: el software es gratuito y con licencia MIT. Los proveedores de modelos alojados, como Anthropic u OpenAI, pueden cobrar la inferencia si eliges un flujo basado en la nube."
          },
          {
            "q": "¿OpenScribe funciona en local?",
            "a": "Depende del flujo, según el fabricante. El flujo web por defecto transcribe con Whisper en local, pero envía el texto de la transcripción a Anthropic Claude para escribir la nota. El flujo de escritorio solo local usa transcripción local y modelos de notas de Ollama, sin inferencia en la nube. Elige y configura el flujo antes de grabar."
          },
          {
            "q": "¿OpenScribe cumple HIPAA?",
            "a": "No, según el fabricante. El README dice que el proyecto aún no cumple HIPAA y que un sistema sanitario debe completar su propia lista de comprobación, con acuerdos con proveedores, un análisis de riesgos y controles de acceso. Es una declaración del fabricante, no asesoramiento legal."
          },
          {
            "q": "¿Las notas están listas para uso clínico?",
            "a": "El fabricante dice que las notas generadas por IA son borradores que requieren revisión humana. PromptQuorum no ha probado la calidad de las notas."
          },
          {
            "q": "¿Qué idiomas transcribe?",
            "a": "Según el fabricante, el modelo por defecto tiny.en y todos los modelos .en solo transcriben inglés. Otros idiomas necesitan un modelo Whisper multilingüe, elegido con un ajuste o con la variable WHISPER_LANGUAGE."
          },
          {
            "q": "¿En qué equipos funciona?",
            "a": "La última versión incluye un instalador de macOS para Apple Silicon. El fabricante documenta además configuraciones Docker y web autoalojadas y nombra Windows y Linux entre sus destinos de escritorio. Recomienda al menos 8 GB de RAM y 20 GB de disco libre."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "El punto fuerte de OpenScribe es la apertura: un escriba con licencia MIT cuyo código, flujo de datos y elección de modelos puedes inspeccionar y cambiar, además de una vía de escritorio solo local que el fabricante documenta junto al modo mixto por defecto.",
          "Hay que sopesarlo con su madurez. La última versión es la 0.1.1, el fabricante indica que aún no cumple HIPAA y cada nota es un borrador. Las afirmaciones sobre privacidad y flujos son del fabricante; PromptQuorum no ha probado la aplicación.",
          "Elige el flujo antes de grabar a nadie: la configuración mixta por defecto envía el texto de la transcripción a un modelo alojado. Las normas sobre consentimiento, grabación y protección de datos dependen de tu país y de tu empleador; compruébalas antes."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[openscribe.org](https://openscribe.org/): resumen del proyecto, preguntas frecuentes y mantenedor.",
          "[Seguridad](https://openscribe.org/security/): qué se queda en local y qué no.",
          "[README de GitHub](https://github.com/sammargolis/OpenScribe): modos de ejecución, privacidad y limitaciones.",
          "[Ejecución solo local](https://github.com/sammargolis/OpenScribe/blob/main/local-only/README.md): Whisper y modelos de Ollama en local, telemetría.",
          "[Descarga y uso](https://github.com/sammargolis/OpenScribe/blob/main/docs/DOWNLOAD_AND_USE.md): instaladores y primera configuración.",
          "[Proveedores de modelos de notas](https://github.com/sammargolis/OpenScribe/blob/main/docs/NOTE_MODEL_PROVIDERS.md): modelos de notas configurables y reglas de transporte.",
          "[Versión 0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1): versión, fecha y archivos.",
          "[Licencia MIT](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE): texto de la licencia."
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/openscribe-review-hero-ja.webp",
    "title": "OpenScribeレビュー：オープンソースのAI診療スクライブ",
    "seoTitle": "OpenScribeレビュー：OSSのAI診療スクライブ",
    "intro": "OpenScribeは診察の会話を録音して文字起こしし、構造化された臨床ノートの下書きを作ります。本記事では、開発元が公開している混在モード（初期設定）とローカル専用デスクトップの内容、ネットワークに出るデータ、料金、代替アプリを整理します。",
    "metaDescription": "OpenScribeレビュー。標準は混在構成で、開発元によればローカル専用デスクトップモードもあるオープンソースのAI診療スクライブ。データの流れ、料金、制限を解説します。",
    "twitterDescription": "OpenScribeレビュー：MITライセンスのAI診療スクライブ。開発元はローカル専用モードを文書化。公開情報を確認、実機テストは未実施。",
    "audience": "中身を確認して自前で運用できるオープンソースのスクライブを探し、作成されたノートを必ず自分で確認する医療従事者・開発者・研究者。",
    "readTime": "4分で読めます",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openscribe レビュー",
    "targetKeywords": [
      "openscribe レビュー",
      "openscribe",
      "オープンソース ai 診療スクライブ",
      "ローカルAI 診療記録",
      "臨床ノート セルフホスト"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenScribeは、診察を録音・文字起こしして構造化された臨床ノートの下書きを作る、オープンソースのAI診療スクライブです。** 開発元によれば、無料でMITライセンス、標準のWeb構成は混在（ローカルWhisperとクラウドのノート用モデル）で、別のデスクトップ構成はローカルAIだけで動きます。本記事は開発元のページに基づくもので、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "OpenScribeは患者の音声とノートを自分の端末に残しますか？",
        "answer": "開発元によれば、使う構成次第です。標準の混在モードは文字起こしをローカルで行い、文字起こしテキストをAnthropic Claudeに送ります。ローカル専用のデスクトップ構成はローカルのWhisperとOllamaモデルを使い、クラウド推論はありません。",
        "bullets": [
          "無料でMITライセンス。クラウドのモデル提供元は推論に課金する場合があります（開発元）。",
          "最新リリースにはApple Silicon向けmacOSインストーラーがあり、WebとDockerの手順も公開されています。",
          "開発元はHIPAA準拠ではないと述べ、すべてのノートは人が確認する下書きだとしています。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "ひとことで",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenScribeを入手する",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "OpenScribeでできること",
        "anchor": "what-is-openscribe"
      },
      {
        "label": "端末内に残るものと外に出るもの",
        "anchor": "local-or-cloud"
      },
      {
        "label": "OpenScribeと代替アプリ",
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
            "text": "OpenScribeは録音した診察の会話を臨床ノートの下書きにします。開発元によれば、標準は混在構成で、ローカル専用モードは任意です。"
          },
          {
            "type": "plain-terms",
            "text": "診察の音声をWhisperで文字起こしし、言語モデルがノートのテンプレートを埋めます。その内容を医療従事者が確認して修正します。"
          }
        ],
        "items": [
          "開発元によれば無料のMITライセンス。クラウドのモデル提供元は推論に課金する場合があります。",
          "標準のWebモード：ローカルWhisperで文字起こしし、ノート作成はクラウドのClaude（開発元）。",
          "ローカル専用デスクトップ：ローカルのWhisperとOllamaモデル、クラウド推論なし（開発元）。",
          "ノートのテンプレート：History and Physical、SOAP、自作のMarkdown見出し。",
          "開発元はHIPAA準拠ではないとし、すべてのノートは人の確認が必要な下書きだと述べています。",
          "バージョン0.1.1は2026年3月に公開されました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenScribeを入手する",
        "content": [
          "**リリースページからmacOS用インストーラーを入手するか、リポジトリからWebアプリを自分で動かします。** 初回設定で音声モデルとノート用モデルをダウンロードするため、大きな容量を見込んでください。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[openscribe.org](https://openscribe.org)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[github.com/sammargolis/OpenScribe](https://github.com/sammargolis/OpenScribe)"
          },
          {
            "項目": "セキュリティ",
            "リンク": "[セキュリティとデータの境界](https://openscribe.org/security/)"
          },
          {
            "項目": "macOS",
            "リンク": "[0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1) (`.dmg`, Apple Silicon)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[MIT](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE)"
          }
        ],
        "note": "開発元によればMITライセンスで無料（2026年12月24日確認）。接続するクラウド提供元の料金は別です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "属性",
          "OpenScribe"
        ],
        "rows": [
          {
            "属性": "バージョン",
            "OpenScribe": "0.1.1（2026年3月12日公開）"
          },
          {
            "属性": "最終更新",
            "OpenScribe": "2026年10月29日"
          },
          {
            "属性": "ライセンス",
            "OpenScribe": "MIT、オープンソース"
          },
          {
            "属性": "対応環境",
            "OpenScribe": "macOSインストーラー、Web、Docker"
          },
          {
            "属性": "モデル",
            "OpenScribe": "Whisper、Ollama、Claude（標準Web）"
          },
          {
            "属性": "実行方式",
            "OpenScribe": "標準は混在、ローカル専用も可（開発元）"
          },
          {
            "属性": "ノートの型",
            "OpenScribe": "標準、SOAP、自作Markdown"
          },
          {
            "属性": "保存",
            "OpenScribe": "ブラウザの暗号化保存（開発元）"
          },
          {
            "属性": "推奨メモリ",
            "OpenScribe": "8GB（開発元の推奨）"
          },
          {
            "属性": "料金",
            "OpenScribe": "開発元によれば無料、クラウド提供元は有料の場合あり"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openscribe",
        "title": "OpenScribeでできること",
        "content": [
          "**OpenScribeはブラウザまたはデスクトップアプリで診察を録音し、Whisperで文字起こしして、言語モデルに構造化された臨床ノートの下書きを作らせます。** ノートは編集画面で確認でき、開発元によれば診察データはAES-GCMで暗号化したローカル保存に置かれます。",
          "ノートは設定で選んだテンプレートに沿います。標準（History and Physical）、SOAP、自作のMarkdown見出しの3種です。READMEによれば、モデルは文字起こしから裏付けられるセクションだけを埋め、残りは省きます。",
          "開発元はデスクトップ版をオープンソースのStenoAIのフォークと説明しています。初回起動のウィザードが実行環境を確認し、Whisperとノート用モデルを取得します。デスクトップのデモには、患者とノートの情報をOpenClawに渡してOpenEMRのノート操作を依頼できるSend to OpenClawボタンもあります。",
          "公式サイトはSam Margolis氏を創設者兼リードメンテナーとし、貢献者は個人として参加しており所属は機関の承認を意味しないと述べています。READMEの推奨環境は、メモリ8GB以上、空きディスク20GB以上です。PromptQuorumはこれらを測定していません。"
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "端末内に残るものと外に出るもの",
        "content": [
          "**開発元によれば、標準の混在Webモードでは音声はローカルのままですが、文字起こしテキストはクラウドのモデルに送られます。ローカル専用デスクトップ構成にクラウド推論はありません。** PromptQuorumはネットワーク通信を確認していません。"
        ],
        "columns": [
          "機能",
          "実行場所"
        ],
        "rows": [
          {
            "機能": "音声の録音",
            "実行場所": "アプリ内、メモリ上のみで保存しない（開発元）"
          },
          {
            "機能": "文字起こし（標準Webモード）",
            "実行場所": "ローカルのWhisperサーバー、tiny.enモデル（開発元）"
          },
          {
            "機能": "ノート作成（標準Webモード）",
            "実行場所": "Anthropic Claudeが文字起こしを受信（開発元）"
          },
          {
            "機能": "ローカル専用デスクトップ",
            "実行場所": "ローカルのWhisperとOllama、クラウド推論なし（開発元）"
          },
          {
            "機能": "OpenAI Whisperモード（任意）",
            "実行場所": "OpenAIが音声を受信（開発元）"
          },
          {
            "機能": "その他のノート用モデル",
            "実行場所": "自分で設定したHTTPSまたはループバックのエンドポイント（開発元）"
          },
          {
            "機能": "Send to OpenClaw（デモ）",
            "実行場所": "患者とノートの情報がOpenClawへ（開発元）"
          },
          {
            "機能": "モデルの取得",
            "実行場所": "初期設定時にネットワークでダウンロード（開発元）"
          }
        ],
        "items": [
          "開発元はOpenScribeがまだHIPAA準拠ではなく、プライバシー機能だけでは運用が準拠にならないと述べています。",
          "患者や他の人の録音、患者データの扱いは国や地域によって規制が異なります。同意とデータ保護のルールを先に確認してください。本記事は法律・医療上の助言ではありません。",
          "各ノートの責任は医療従事者にあります。下書きは専門家による確認の代わりにはなりません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenScribeと代替アプリ",
        "content": [
          "ディレクトリにある会議ノートアプリです。開発元がAI診療スクライブ（AI medical scribe）と説明しているのはOpenScribeです。料金は各アプリのディレクトリ掲載情報に基づきます。"
        ],
        "columns": [
          "アプリ",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "アプリ": "OpenScribe",
            "向いている場合": "臨床ノートのテンプレートを備え、開発元によればローカル専用モードもあるオープンソースがよい場合",
            "料金": "無料（開発元）"
          },
          {
            "アプリ": "[Aloe Scribe](/ja/power-local-llm/aloe-scribe-review)",
            "向いている場合": "MacやWindowsでモデル同梱がよく、クローズドソースでもよい場合",
            "料金": "有料"
          },
          {
            "アプリ": "[Meetily](/ja/power-local-llm/meetily-review)",
            "向いている場合": "Linuxでも動くオープンソースの会議アプリがよい場合",
            "料金": "フリーミアム"
          },
          {
            "アプリ": "[Minutes](/ja/power-local-llm/minutes-review)",
            "向いている場合": "AIアシスタントから検索できる無料のMITツールがよい場合",
            "料金": "無料"
          },
          {
            "アプリ": "[Anarlog](/ja/power-local-llm/anarlog-review)",
            "向いている場合": "クラウド機能を任意で使えるオープンソースのノートがよい場合",
            "料金": "フリーミアム"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenScribeは無料ですか？",
            "a": "開発元によれば無料で、MITライセンスです。クラウド型の構成を選ぶ場合、AnthropicやOpenAIなどのモデル提供元が推論に課金することがあります。"
          },
          {
            "q": "OpenScribeはローカルで動きますか？",
            "a": "開発元によれば、構成によります。標準のWeb構成はローカルのWhisperで文字起こしし、ノート作成のために文字起こしテキストをAnthropic Claudeに送ります。ローカル専用のデスクトップ構成はローカルの文字起こしとOllamaのノート用モデルを使い、クラウド推論はありません。録音の前に構成を選んで設定してください。"
          },
          {
            "q": "OpenScribeはHIPAAに準拠していますか？",
            "a": "開発元によれば準拠していません。READMEは、HIPAA準拠ではなく、医療機関はベンダーとの契約、リスク分析、アクセス制御などの自前のチェックリストを完了する必要があると述べています。これは開発元の記載であり、法的助言ではありません。"
          },
          {
            "q": "ノートはそのまま臨床で使えますか？",
            "a": "開発元は、AIが作るノートは人の確認が必要な下書きだと述べています。PromptQuorumはノートの品質を試していません。"
          },
          {
            "q": "どの言語を文字起こしできますか？",
            "a": "開発元によれば、標準のtiny.enモデルとすべての.enモデルは英語のみです。他の言語には多言語のWhisperモデルが必要で、設定またはWHISPER_LANGUAGE変数で選びます。"
          },
          {
            "q": "どのパソコンで動きますか？",
            "a": "最新リリースにはApple Silicon向けmacOSインストーラーがあります。開発元はDockerとセルフホストのWeb構成も案内し、デスクトップ版の対象にWindowsとLinuxを挙げています。推奨はメモリ8GB以上、空きディスク20GB以上です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "OpenScribeの強みはオープンさです。MITライセンスで、コード、データの流れ、モデルの選択を確認・変更でき、混在の標準構成の隣に、開発元が文書化しているローカル専用デスクトップ構成があります。",
          "一方で成熟度には注意が必要です。最新リリースは0.1.1で、開発元はHIPAA準拠ではないとしており、ノートはすべて下書きです。プライバシーや構成の説明は開発元のもので、PromptQuorumはアプリを試していません。",
          "誰かを録音する前に構成を決めてください。標準の混在構成は文字起こしテキストをクラウドのモデルに送ります。同意、録音、データ保護のルールは国や勤務先によって異なるため、先に確認してください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[openscribe.org](https://openscribe.org/): プロジェクト概要、FAQ、メンテナー。",
          "[セキュリティ](https://openscribe.org/security/): 端末内に残るものと外に出るもの。",
          "[GitHub README](https://github.com/sammargolis/OpenScribe): 実行モード、プライバシー、制限事項。",
          "[ローカル専用ランタイム](https://github.com/sammargolis/OpenScribe/blob/main/local-only/README.md): ローカルのWhisperとOllamaモデル、テレメトリー。",
          "[ダウンロードと利用](https://github.com/sammargolis/OpenScribe/blob/main/docs/DOWNLOAD_AND_USE.md): インストーラーと初回設定。",
          "[ノート用モデル提供元](https://github.com/sammargolis/OpenScribe/blob/main/docs/NOTE_MODEL_PROVIDERS.md): 設定可能なノート用モデルと通信ルール。",
          "[リリース0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1): バージョン、日付、配布ファイル。",
          "[MITライセンス](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE): ライセンス本文。"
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/openscribe-review-hero-zh.webp",
    "title": "OpenScribe 评测：开源 AI 医疗记录助手",
    "seoTitle": "OpenScribe 评测：开源 AI 医疗记录助手，值得用吗",
    "intro": "OpenScribe 会录下一次问诊、转写并起草结构化的临床笔记。本文梳理厂商公开的混合默认模式和纯本地桌面模式、哪些数据会走网络、费用以及同类应用。",
    "metaDescription": "OpenScribe 评测：开源 AI 医疗记录助手，默认混合模式，据厂商称另有纯本地桌面模式。梳理数据流向、价格、使用限制与同类应用，帮你判断是否适合自己的场景。",
    "twitterDescription": "OpenScribe 评测：MIT 许可的 AI 医疗记录助手；厂商记载了纯本地模式。已核对公开资料，未实际测试。",
    "audience": "想要可检查、可自托管的开源记录助手，并会逐份审阅所起草笔记的医护人员、开发者和研究人员。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openscribe 评测",
    "targetKeywords": [
      "openscribe 评测",
      "openscribe",
      "开源 ai 医疗记录助手",
      "本地 AI 病历记录",
      "自托管临床笔记"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenScribe 是一款开源 AI 医疗记录助手，可录制问诊、转写并起草结构化临床笔记。** 据厂商称，它免费且为 MIT 许可，默认的网页配置是混合模式（本地 Whisper 加托管的笔记模型），另有一条桌面路径只用本地 AI 运行。本文基于厂商公开页面，并非实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "OpenScribe 会把患者录音和笔记留在我的设备上吗？",
        "answer": "据厂商称，取决于所用流程：默认的混合模式在本地转写，但会把转写文本发送给 Anthropic Claude；纯本地桌面路径使用本地 Whisper 和 Ollama 模型，不做云端推理。",
        "bullets": [
          "免费且为 MIT 许可；据厂商称，托管模型服务商可能对推理收费。",
          "最新版本提供适用于 Apple Silicon 的 macOS 安装包，并有网页和 Docker 部署说明。",
          "厂商表示尚未符合 HIPAA，且每份笔记都是需要人工审阅的草稿。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 OpenScribe",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "OpenScribe 能做什么",
        "anchor": "what-is-openscribe"
      },
      {
        "label": "哪些留在本机，哪些不会",
        "anchor": "local-or-cloud"
      },
      {
        "label": "OpenScribe 与同类应用",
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
            "text": "OpenScribe 把录下的问诊对话变成临床笔记草稿；据厂商称，默认是混合模式，纯本地模式为可选。"
          },
          {
            "type": "plain-terms",
            "text": "它听取问诊内容，用 Whisper 生成转写，再让语言模型填写笔记模板，最后由医护人员审阅和修改。"
          }
        ],
        "items": [
          "据厂商称免费且为 MIT 许可；托管模型服务商可能对推理收费。",
          "默认网页模式：本地 Whisper 转写，笔记由托管的 Claude 模型生成（厂商）。",
          "纯本地桌面模式：本地 Whisper 和 Ollama 模型，无云端推理（厂商）。",
          "笔记模板：History and Physical、SOAP，或自定义 Markdown 标题。",
          "厂商表示尚未符合 HIPAA，所有笔记都是需要人工审阅的草稿。",
          "0.1.1 版发布于 2026 年 3 月。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 OpenScribe",
        "content": [
          "**可从发布页下载 macOS 安装包，也可以从代码仓库自行运行网页应用。** 首次设置会下载语音和笔记模型，请预留较大的下载量。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[openscribe.org](https://openscribe.org)"
          },
          {
            "项目": "源代码",
            "链接": "[github.com/sammargolis/OpenScribe](https://github.com/sammargolis/OpenScribe)"
          },
          {
            "项目": "安全",
            "链接": "[安全与数据边界](https://openscribe.org/security/)"
          },
          {
            "项目": "macOS",
            "链接": "[0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1) (`.dmg`, Apple Silicon)"
          },
          {
            "项目": "许可",
            "链接": "[MIT](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE)"
          }
        ],
        "note": "据厂商称在 MIT 许可下免费，2026 年 12 月 24 日核对。你接入的托管服务商另行计费。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "OpenScribe"
        ],
        "rows": [
          {
            "属性": "版本",
            "OpenScribe": "0.1.1，2026年3月12日发布"
          },
          {
            "属性": "最近更新",
            "OpenScribe": "2026年10月29日"
          },
          {
            "属性": "许可",
            "OpenScribe": "MIT，开源"
          },
          {
            "属性": "平台",
            "OpenScribe": "macOS 安装包；网页和 Docker"
          },
          {
            "属性": "模型",
            "OpenScribe": "Whisper；Ollama；Claude（默认网页）"
          },
          {
            "属性": "运行方式",
            "OpenScribe": "默认混合；可选纯本地（厂商）"
          },
          {
            "属性": "笔记模板",
            "OpenScribe": "默认、SOAP、自定义 Markdown"
          },
          {
            "属性": "存储",
            "OpenScribe": "浏览器加密存储（厂商）"
          },
          {
            "属性": "建议内存",
            "OpenScribe": "8 GB（厂商建议）"
          },
          {
            "属性": "价格",
            "OpenScribe": "据厂商称免费；托管服务商可能收费"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openscribe",
        "title": "OpenScribe 能做什么",
        "content": [
          "**OpenScribe 在浏览器或桌面应用中录制问诊，用 Whisper 转写，再让语言模型起草结构化的临床笔记。** 笔记会在编辑器中打开供审阅；据厂商称，问诊数据保存在 AES-GCM 加密的本地存储中。",
          "笔记遵循在设置中选择的模板：默认（History and Physical）、SOAP 或自定义 Markdown 标题。据 README，模型只填写转写内容能支撑的部分，其余留空。",
          "厂商称桌面路径是开源项目 StenoAI 的分支，首次启动的向导会检查运行环境并下载 Whisper 和笔记模型。桌面演示还提供 Send to OpenClaw 按钮，把患者和笔记上下文交给 OpenClaw，由其请求 OpenEMR 的笔记操作。",
          "官网将 Sam Margolis 列为创始人兼首席维护者，并称贡献者以个人身份参与，其所属机构不代表机构背书。README 建议至少 8 GB 内存和 20 GB 空闲磁盘。PromptQuorum 未测量其中任何内容。"
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "哪些留在本机，哪些不会",
        "content": [
          "**据厂商称，默认的混合网页模式中音频留在本地，但转写文本会发给托管模型；纯本地桌面路径不使用云端推理。** PromptQuorum 未检查网络流量。"
        ],
        "columns": [
          "功能",
          "运行位置"
        ],
        "rows": [
          {
            "功能": "音频录制",
            "运行位置": "在应用内；只在内存中，不保存（厂商）"
          },
          {
            "功能": "转写（默认网页模式）",
            "运行位置": "本地 Whisper 服务器，tiny.en 模型（厂商）"
          },
          {
            "功能": "写笔记（默认网页模式）",
            "运行位置": "Anthropic Claude 接收转写文本（厂商）"
          },
          {
            "功能": "纯本地桌面模式",
            "运行位置": "本地 Whisper 和 Ollama；无云端推理（厂商）"
          },
          {
            "功能": "可选 OpenAI Whisper 模式",
            "运行位置": "OpenAI 接收音频（厂商）"
          },
          {
            "功能": "其他笔记模型",
            "运行位置": "你自行配置的 HTTPS 或回环端点（厂商）"
          },
          {
            "功能": "Send to OpenClaw（桌面演示）",
            "运行位置": "患者和笔记上下文发送给 OpenClaw（厂商）"
          },
          {
            "功能": "模型下载",
            "运行位置": "设置时通过网络下载（厂商）"
          }
        ],
        "items": [
          "厂商表示 OpenScribe 尚未符合 HIPAA，仅靠其隐私功能不足以使部署合规。",
          "录制患者或他人以及处理患者数据，各国各地区规定不同。请先确认同意和数据保护规则；本文不构成法律或医疗建议。",
          "每份笔记仍由医护人员负责；草稿不能替代专业审阅。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenScribe 与同类应用",
        "content": [
          "这些会议笔记应用也收录在目录中。其中厂商将 OpenScribe 描述为 AI 医疗记录助手（AI medical scribe）。价格取自各应用在目录中的条目。"
        ],
        "columns": [
          "应用",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "应用": "OpenScribe",
            "适合的情况": "想要带临床笔记模板、且据厂商称有纯本地模式的开源记录助手",
            "价格": "免费（厂商）"
          },
          {
            "应用": "[Aloe Scribe](/zh/power-local-llm/aloe-scribe-review)",
            "适合的情况": "想要在 Mac 或 Windows 上自带模型且能接受闭源",
            "价格": "付费"
          },
          {
            "应用": "[Meetily](/zh/power-local-llm/meetily-review)",
            "适合的情况": "想要同样能在 Linux 上运行的开源会议应用",
            "价格": "免费增值"
          },
          {
            "应用": "[Minutes](/zh/power-local-llm/minutes-review)",
            "适合的情况": "想要可被 AI 助手检索的免费 MIT 工具",
            "价格": "免费"
          },
          {
            "应用": "[Anarlog](/zh/power-local-llm/anarlog-review)",
            "适合的情况": "想要带可选云功能的开源记事应用",
            "价格": "免费增值"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "OpenScribe 免费吗？",
            "a": "据厂商称免费，且为 MIT 许可。如果选择依赖云端的流程，Anthropic 或 OpenAI 等托管模型服务商可能对推理收费。"
          },
          {
            "q": "OpenScribe 在本地运行吗？",
            "a": "据厂商称，取决于流程。默认网页流程用本地 Whisper 转写，但会把转写文本发给 Anthropic Claude 来写笔记。纯本地桌面流程使用本地转写和 Ollama 笔记模型，不做云端推理。录音前请先选择并配置流程。"
          },
          {
            "q": "OpenScribe 符合 HIPAA 吗？",
            "a": "据厂商称不符合。README 说项目尚未符合 HIPAA，医疗机构仍须完成自己的检查清单，包括与供应商的协议、风险分析和访问控制。这是厂商的说法，不是法律建议。"
          },
          {
            "q": "笔记可以直接用于临床吗？",
            "a": "厂商称，AI 生成的笔记是需要人工审阅的草稿。PromptQuorum 未测试笔记质量。"
          },
          {
            "q": "支持转写哪些语言？",
            "a": "据厂商称，默认的 tiny.en 模型和所有 .en 模型只转写英语。其他语言需要多语言 Whisper 模型，可通过设置或 WHISPER_LANGUAGE 变量选择。"
          },
          {
            "q": "能在哪些电脑上运行？",
            "a": "最新版本提供适用于 Apple Silicon 的 macOS 安装包。厂商还提供 Docker 和自托管网页的部署说明，并把 Windows 和 Linux 列为桌面目标平台。建议至少 8 GB 内存和 20 GB 空闲磁盘。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "OpenScribe 的优势在于开放：MIT 许可，代码、数据流向和模型选择都可检查和修改，混合默认模式之外还有厂商文档中记载的纯本地桌面路径。",
          "但要考虑它的成熟度。最新版本是 0.1.1，厂商称尚未符合 HIPAA，所有笔记都是草稿。隐私和流程说明均出自厂商；PromptQuorum 未测试该应用。",
          "录制任何人之前先选好流程：默认的混合配置会把转写文本发给托管模型。同意、录音和数据保护的规定因国家和所在机构而异，请先确认。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[openscribe.org](https://openscribe.org/): 项目概览、常见问题和维护者。",
          "[安全](https://openscribe.org/security/): 哪些留在本机，哪些不会。",
          "[GitHub README](https://github.com/sammargolis/OpenScribe): 运行模式、隐私与限制。",
          "[纯本地运行环境](https://github.com/sammargolis/OpenScribe/blob/main/local-only/README.md): 本地 Whisper 和 Ollama 模型、遥测。",
          "[下载与使用](https://github.com/sammargolis/OpenScribe/blob/main/docs/DOWNLOAD_AND_USE.md): 安装包与首次设置。",
          "[笔记模型服务商](https://github.com/sammargolis/OpenScribe/blob/main/docs/NOTE_MODEL_PROVIDERS.md): 可配置的笔记模型与传输规则。",
          "[0.1.1 发布页](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1): 版本、日期和文件。",
          "[MIT 许可](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE): 许可文本。"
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/openscribe-review-hero-pt.webp",
    "title": "Análise do OpenScribe: escriba médico com IA de código aberto",
    "seoTitle": "Análise do OpenScribe: escriba médico de código aberto",
    "intro": "O OpenScribe grava uma consulta, transcreve e redige o rascunho de uma nota clínica estruturada. Esta análise mostra o que o fabricante documenta sobre o modo misto padrão e o modo de desktop só local, o que passa pela rede, quanto custa e quais são as alternativas.",
    "metaDescription": "Análise do OpenScribe: escriba médico com IA aberto, misto por padrão e, segundo o fabricante, com modo de desktop só local. Dados, preço e limites.",
    "twitterDescription": "Análise do OpenScribe: escriba médico com IA e licença MIT; o fabricante documenta um modo local. Fontes conferidas, sem teste prático.",
    "audience": "Profissionais de saúde, desenvolvedores e pesquisadores que querem um escriba de código aberto que possam inspecionar e hospedar por conta própria, e que revisarão cada nota redigida.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise openscribe",
    "targetKeywords": [
      "análise openscribe",
      "openscribe",
      "escriba médico ia código aberto",
      "ia local escriba médico",
      "notas clínicas auto-hospedadas"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O OpenScribe é um escriba médico com IA de código aberto que grava consultas, transcreve e redige notas clínicas estruturadas.** Segundo o fabricante, ele é gratuito e tem licença MIT, a configuração web padrão é mista (Whisper local, modelo de notas hospedado) e um caminho de desktop separado roda apenas com IA local. Esta análise se baseia nas páginas do fabricante, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O OpenScribe mantém o áudio e as notas dos pacientes no meu computador?",
        "answer": "Depende do modo, segundo o fabricante: o modo misto padrão transcreve localmente, mas envia o texto da transcrição à Anthropic Claude, enquanto o caminho de desktop só local usa Whisper e modelos do Ollama no seu computador, sem inferência na nuvem.",
        "bullets": [
          "Gratuito e com licença MIT; provedores de modelos hospedados podem cobrar pela inferência, segundo o fabricante.",
          "A versão mais recente traz um instalador de macOS para Apple Silicon; há configurações web e Docker documentadas.",
          "O fabricante diz que ainda não é compatível com a HIPAA e que cada nota é um rascunho que exige revisão humana."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar o OpenScribe",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o OpenScribe faz",
        "anchor": "what-is-openscribe"
      },
      {
        "label": "O que fica local e o que não fica",
        "anchor": "local-or-cloud"
      },
      {
        "label": "OpenScribe e as alternativas",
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
            "text": "O OpenScribe transforma uma consulta gravada em rascunho de nota clínica; segundo o fabricante, o padrão é misto e um modo só local é opcional."
          },
          {
            "type": "plain-terms",
            "text": "Ele ouve a consulta, gera uma transcrição com o Whisper e pede a um modelo de linguagem que preencha um modelo de nota, que o profissional revisa e edita."
          }
        ],
        "items": [
          "Gratuito e com licença MIT, segundo o fabricante; provedores de modelos hospedados podem cobrar pela inferência.",
          "Modo web padrão: transcrição local com Whisper e modelo Claude hospedado para a nota (fabricante).",
          "Modo de desktop só local: Whisper e modelos do Ollama locais, sem inferência na nuvem (fabricante).",
          "Modelos de nota: History and Physical, SOAP ou seus próprios títulos em Markdown.",
          "O fabricante diz que ainda não é compatível com a HIPAA e que todas as notas são rascunhos que exigem revisão humana.",
          "A versão 0.1.1 foi lançada em março de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o OpenScribe",
        "content": [
          "**Baixe o instalador de macOS na página de versões ou rode você mesmo o aplicativo web a partir do repositório.** A primeira configuração baixa modelos de voz e de notas, então reserve espaço para um download grande."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[openscribe.org](https://openscribe.org)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[github.com/sammargolis/OpenScribe](https://github.com/sammargolis/OpenScribe)"
          },
          {
            "Item": "Segurança",
            "Link": "[Segurança e limites dos dados](https://openscribe.org/security/)"
          },
          {
            "Item": "macOS",
            "Link": "[0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1) (`.dmg`, Apple Silicon)"
          },
          {
            "Item": "Licença",
            "Link": "[MIT](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE)"
          }
        ],
        "note": "Gratuito sob a licença MIT, segundo o fabricante, conferido em 24 de dezembro de 2026. Provedores hospedados que você conectar cobram à parte."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "OpenScribe"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "OpenScribe": "0.1.1, lançada em 12 de março de 2026"
          },
          {
            "Atributo": "Última atualização",
            "OpenScribe": "29 de outubro de 2026"
          },
          {
            "Atributo": "Licença",
            "OpenScribe": "MIT, código aberto"
          },
          {
            "Atributo": "Plataforma",
            "OpenScribe": "Instalador macOS; web e Docker"
          },
          {
            "Atributo": "Modelos",
            "OpenScribe": "Whisper; Ollama; Claude (web padrão)"
          },
          {
            "Atributo": "Execução",
            "OpenScribe": "Misto por padrão; modo local opcional (fabricante)"
          },
          {
            "Atributo": "Modelos de nota",
            "OpenScribe": "Padrão, SOAP, Markdown próprio"
          },
          {
            "Atributo": "Armazenamento",
            "OpenScribe": "Armazenamento criptografado do navegador (fabricante)"
          },
          {
            "Atributo": "RAM recomendada",
            "OpenScribe": "8 GB, segundo o fabricante"
          },
          {
            "Atributo": "Preço",
            "OpenScribe": "Grátis segundo o fabricante; nuvem pode cobrar"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openscribe",
        "title": "O que o OpenScribe faz",
        "content": [
          "**O OpenScribe grava uma consulta no navegador ou no aplicativo de desktop, transcreve com o Whisper e pede a um modelo de linguagem que redija uma nota clínica estruturada.** A nota abre em um editor para revisão, e o fabricante diz que as consultas ficam em armazenamento local criptografado com AES-GCM.",
          "As notas seguem um modelo escolhido nas Configurações: Padrão (History and Physical), SOAP ou seus próprios títulos em Markdown. Segundo o README, o modelo preenche as seções que a transcrição sustenta e omite o resto.",
          "O fabricante descreve o caminho de desktop como um fork do projeto de código aberto StenoAI, com um assistente de primeira execução que verifica o ambiente e baixa o Whisper e um modelo de notas. Uma demo de desktop também tem um botão Send to OpenClaw, que repassa o contexto do paciente e da nota ao OpenClaw, o qual pode solicitar uma ação de nota no OpenEMR.",
          "O site cita Sam Margolis como fundador e mantenedor principal e diz que os colaboradores atuam como indivíduos, de modo que suas afiliações não implicam aval institucional. O README recomenda pelo menos 8 GB de RAM e 20 GB de disco livre. O PromptQuorum não mediu nada disso."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "O que fica local e o que não fica",
        "content": [
          "**O fabricante afirma que, no modo web misto padrão, o áudio fica local, mas o texto da transcrição vai para um modelo hospedado, e que o caminho de desktop só local não usa inferência na nuvem.** O PromptQuorum não inspecionou o tráfego de rede."
        ],
        "columns": [
          "Função",
          "Onde roda"
        ],
        "rows": [
          {
            "Função": "Gravação de áudio",
            "Onde roda": "No app; só na memória, não salvo (fabricante)"
          },
          {
            "Função": "Transcrição, modo web padrão",
            "Onde roda": "Servidor Whisper local, modelo tiny.en (fabricante)"
          },
          {
            "Função": "Redação da nota, web padrão",
            "Onde roda": "Anthropic Claude recebe a transcrição (fabricante)"
          },
          {
            "Função": "Modo de desktop só local",
            "Onde roda": "Whisper e Ollama locais; sem inferência na nuvem (fabricante)"
          },
          {
            "Função": "Modo OpenAI Whisper opcional",
            "Onde roda": "A OpenAI recebe o áudio (fabricante)"
          },
          {
            "Função": "Outros modelos de notas",
            "Onde roda": "Qualquer endpoint HTTPS ou de loopback que você configurar (fabricante)"
          },
          {
            "Função": "Send to OpenClaw (demo de desktop)",
            "Onde roda": "Contexto do paciente e da nota vai ao OpenClaw (fabricante)"
          },
          {
            "Função": "Download de modelos",
            "Onde roda": "Downloads pela rede durante a configuração (fabricante)"
          }
        ],
        "items": [
          "O fabricante afirma que o OpenScribe ainda não é compatível com a HIPAA e que seus recursos de privacidade, sozinhos, não tornam uma implantação compatível.",
          "Gravar um paciente ou outra pessoa e tratar dados de pacientes são regulados de forma diferente em cada país. Confira antes o consentimento e as regras de proteção de dados; esta página não é aconselhamento jurídico nem médico.",
          "O profissional de saúde continua responsável por cada nota; um rascunho não substitui a revisão profissional."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenScribe e as alternativas",
        "content": [
          "Estes aplicativos de notas de reunião também estão no diretório. O OpenScribe é o que seu fabricante descreve como escriba médico com IA. Os preços seguem a ficha de cada aplicativo no diretório."
        ],
        "columns": [
          "Aplicativo",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Aplicativo": "OpenScribe",
            "Escolha se": "Você quer um escriba de código aberto com modelos de nota clínica e, segundo o fabricante, modo local",
            "Preço": "Grátis (fabricante)"
          },
          {
            "Aplicativo": "[Aloe Scribe](/pt/power-local-llm/aloe-scribe-review)",
            "Escolha se": "Você quer modelos incluídos no Mac ou Windows e aceita código fechado",
            "Preço": "Pago"
          },
          {
            "Aplicativo": "[Meetily](/pt/power-local-llm/meetily-review)",
            "Escolha se": "Você quer um app de reuniões de código aberto que também roda no Linux",
            "Preço": "Freemium"
          },
          {
            "Aplicativo": "[Minutes](/pt/power-local-llm/minutes-review)",
            "Escolha se": "Você quer uma ferramenta MIT gratuita que assistentes de IA possam consultar",
            "Preço": "Grátis"
          },
          {
            "Aplicativo": "[Anarlog](/pt/power-local-llm/anarlog-review)",
            "Escolha se": "Você quer um bloco de notas de código aberto com recursos opcionais na nuvem",
            "Preço": "Freemium"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O OpenScribe é gratuito?",
            "a": "Sim, segundo o fabricante: o software é gratuito e tem licença MIT. Provedores de modelos hospedados, como Anthropic ou OpenAI, podem cobrar pela inferência se você escolher um fluxo baseado na nuvem."
          },
          {
            "q": "O OpenScribe roda localmente?",
            "a": "Depende do fluxo, segundo o fabricante. O fluxo web padrão transcreve com o Whisper local, mas envia o texto da transcrição à Anthropic Claude para escrever a nota. O fluxo de desktop só local usa transcrição local e modelos de notas do Ollama, sem inferência na nuvem. Escolha e configure o fluxo antes de gravar."
          },
          {
            "q": "O OpenScribe é compatível com a HIPAA?",
            "a": "Não, segundo o fabricante. O README diz que o projeto ainda não é compatível com a HIPAA e que um sistema de saúde precisa concluir a própria lista de verificação, incluindo contratos com fornecedores, análise de riscos e controles de acesso. É uma declaração do fabricante, não aconselhamento jurídico."
          },
          {
            "q": "As notas estão prontas para uso clínico?",
            "a": "O fabricante diz que as notas geradas por IA são rascunhos que exigem revisão humana. O PromptQuorum não testou a qualidade das notas."
          },
          {
            "q": "Quais idiomas ele transcreve?",
            "a": "Segundo o fabricante, o modelo padrão tiny.en e todos os modelos .en transcrevem apenas inglês. Outros idiomas exigem um modelo Whisper multilíngue, escolhido por uma configuração ou pela variável WHISPER_LANGUAGE."
          },
          {
            "q": "Em quais computadores ele roda?",
            "a": "A versão mais recente traz um instalador de macOS para Apple Silicon. O fabricante também documenta configurações Docker e web auto-hospedadas e cita Windows e Linux entre os alvos de desktop. Recomenda pelo menos 8 GB de RAM e 20 GB de disco livre."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O ponto forte do OpenScribe é a abertura: um escriba com licença MIT cujo código, fluxo de dados e escolha de modelos você pode inspecionar e alterar, além de um caminho de desktop só local que o fabricante documenta ao lado do modo misto padrão.",
          "Pese isso contra a maturidade. A versão mais recente é a 0.1.1, o fabricante diz que ainda não é compatível com a HIPAA e cada nota é um rascunho. As afirmações sobre privacidade e fluxos são do fabricante; o PromptQuorum não testou o app.",
          "Escolha o fluxo antes de gravar qualquer pessoa: a configuração mista padrão envia o texto da transcrição a um modelo hospedado. As regras sobre consentimento, gravação e proteção de dados dependem do seu país e do seu empregador; confira-as antes."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[openscribe.org](https://openscribe.org/): visão geral do projeto, perguntas frequentes e mantenedor.",
          "[Segurança](https://openscribe.org/security/): o que fica local e o que não fica.",
          "[README do GitHub](https://github.com/sammargolis/OpenScribe): modos de execução, privacidade e limitações.",
          "[Execução só local](https://github.com/sammargolis/OpenScribe/blob/main/local-only/README.md): Whisper e modelos do Ollama locais, telemetria.",
          "[Baixar e usar](https://github.com/sammargolis/OpenScribe/blob/main/docs/DOWNLOAD_AND_USE.md): instaladores e primeira configuração.",
          "[Provedores de modelos de notas](https://github.com/sammargolis/OpenScribe/blob/main/docs/NOTE_MODEL_PROVIDERS.md): modelos de notas configuráveis e regras de transporte.",
          "[Versão 0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1): versão, data e arquivos.",
          "[Licença MIT](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE): texto da licença."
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/openscribe-review-hero-ar.webp",
    "title": "مراجعة OpenScribe: كاتب طبي مفتوح المصدر بالذكاء الاصطناعي",
    "seoTitle": "مراجعة OpenScribe: كاتب طبي مفتوح المصدر",
    "intro": "يسجّل OpenScribe لقاءً مع مريض وينسخه ويصوغ مسودة ملاحظة سريرية منظّمة. تعرض هذه المراجعة ما يوثّقه المطوّر عن الوضع المختلط الافتراضي ومسار سطح المكتب المحلي فقط، وما يمرّ عبر الشبكة، وتكلفته، وبدائله.",
    "metaDescription": "مراجعة OpenScribe: كاتب طبي بالذكاء الاصطناعي مفتوح المصدر، مختلط افتراضيًا وبوضع سطح مكتب محلي فقط بحسب المطوّر. تدفق البيانات والسعر والقيود.",
    "twitterDescription": "مراجعة OpenScribe: كاتب طبي بالذكاء الاصطناعي برخصة MIT؛ ويوثّق المطوّر وضعًا محليًا فقط. راجعنا المصادر دون اختبار عملي.",
    "audience": "الأطباء والمطوّرون والباحثون الذين يريدون كاتبًا مفتوح المصدر يمكن فحصه واستضافته ذاتيًا، وسيراجعون كل ملاحظة مكتوبة.",
    "readTime": "قراءة 4 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة openscribe",
    "targetKeywords": [
      "مراجعة openscribe",
      "openscribe",
      "كاتب طبي ذكاء اصطناعي مفتوح المصدر",
      "الذكاء الاصطناعي المحلي للملاحظات الطبية",
      "ملاحظات سريرية مستضافة ذاتيًا"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenScribe كاتب طبي مفتوح المصدر بالذكاء الاصطناعي يسجّل لقاءات المرضى وينسخها ويصوغ ملاحظات سريرية منظّمة.** وفق المطوّر، هو مجاني وبرخصة MIT، والإعداد الافتراضي للويب مختلط (Whisper محلي ونموذج مستضاف للملاحظات)، وهناك مسار سطح مكتب منفصل يعمل بالذكاء الاصطناعي المحلي فقط. تستند هذه المراجعة إلى صفحات المطوّر وليس إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يُبقي OpenScribe صوت المرضى وملاحظاتهم على جهازي؟",
        "answer": "يعتمد ذلك على مسار العمل بحسب المطوّر: الوضع المختلط الافتراضي ينسخ محليًا لكنه يرسل نص النسخ إلى Anthropic Claude، أما مسار سطح المكتب المحلي فقط فيستخدم Whisper المحلي ونماذج Ollama دون استدلال سحابي.",
        "bullets": [
          "مجاني وبرخصة MIT؛ وقد يتقاضى مزوّدو النماذج المستضافة رسومًا على الاستدلال، بحسب المطوّر.",
          "يضم أحدث إصدار مثبّتًا لـ macOS على Apple Silicon، وتوجد إعدادات موثّقة للويب وDocker.",
          "يقول المطوّر إنه لم يستوفِ HIPAA بعد وإن كل ملاحظة مسودة تحتاج إلى مراجعة بشرية."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "تنزيل OpenScribe",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل OpenScribe",
        "anchor": "what-is-openscribe"
      },
      {
        "label": "ما يبقى محليًا وما لا يبقى",
        "anchor": "local-or-cloud"
      },
      {
        "label": "OpenScribe مقارنة بالبدائل",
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
            "text": "يحوّل OpenScribe محادثة لقاء مسجّلة إلى مسودة ملاحظة سريرية؛ وبحسب المطوّر، الوضع الافتراضي مختلط والوضع المحلي فقط اختياري."
          },
          {
            "type": "plain-terms",
            "text": "يستمع إلى اللقاء، ويكتب نسخًا نصيًا باستخدام Whisper، ثم يطلب من نموذج لغوي ملء قالب الملاحظة ليراجعه الطبيب ويعدّله."
          }
        ],
        "items": [
          "مجاني وبرخصة MIT بحسب المطوّر؛ وقد يتقاضى مزوّدو النماذج المستضافة رسومًا على الاستدلال.",
          "وضع الويب الافتراضي: نسخ محلي بـ Whisper مع نموذج Claude مستضاف للملاحظة (المطوّر).",
          "وضع سطح المكتب المحلي فقط: Whisper ونماذج Ollama محليان دون استدلال سحابي (المطوّر).",
          "قوالب الملاحظات: History and Physical أو SOAP أو عناوين Markdown خاصة بك.",
          "يقول المطوّر إنه لم يستوفِ HIPAA بعد وإن جميع الملاحظات مسودات تحتاج إلى مراجعة بشرية.",
          "صدر الإصدار 0.1.1 في مارس 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "تنزيل OpenScribe",
        "content": [
          "**نزّل مثبّت macOS من صفحة الإصدارات، أو شغّل تطبيق الويب بنفسك من المستودع.** ينزّل الإعداد الأول نماذج الكلام والملاحظات، فاحسب حسابًا لتنزيل كبير."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[openscribe.org](https://openscribe.org)"
          },
          {
            "العنصر": "الشفرة المصدرية",
            "الرابط": "[github.com/sammargolis/OpenScribe](https://github.com/sammargolis/OpenScribe)"
          },
          {
            "العنصر": "الأمان",
            "الرابط": "[الأمان وحدود البيانات](https://openscribe.org/security/)"
          },
          {
            "العنصر": "macOS",
            "الرابط": "[0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1) (`.dmg`, Apple Silicon)"
          },
          {
            "العنصر": "الترخيص",
            "الرابط": "[MIT](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE)"
          }
        ],
        "note": "مجاني برخصة MIT بحسب المطوّر، تم التحقق في 24 ديسمبر 2026. المزوّدون المستضافون الذين تربطهم يحاسبون بشكل منفصل."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "OpenScribe"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "OpenScribe": "0.1.1، صدر في 12 مارس 2026"
          },
          {
            "الخاصية": "آخر تحديث",
            "OpenScribe": "29 أكتوبر 2026"
          },
          {
            "الخاصية": "الترخيص",
            "OpenScribe": "MIT، مفتوح المصدر"
          },
          {
            "الخاصية": "المنصة",
            "OpenScribe": "مثبّت macOS؛ ويب وDocker"
          },
          {
            "الخاصية": "النماذج",
            "OpenScribe": "Whisper؛ Ollama؛ Claude (الويب الافتراضي)"
          },
          {
            "الخاصية": "طريقة التشغيل",
            "OpenScribe": "مختلط افتراضيًا؛ وضع محلي اختياري (المطوّر)"
          },
          {
            "الخاصية": "قوالب الملاحظات",
            "OpenScribe": "افتراضي وSOAP وMarkdown مخصص"
          },
          {
            "الخاصية": "التخزين",
            "OpenScribe": "تخزين مشفّر في المتصفح (المطوّر)"
          },
          {
            "الخاصية": "الذاكرة الموصى بها",
            "OpenScribe": "8 GB بحسب المطوّر"
          },
          {
            "الخاصية": "السعر",
            "OpenScribe": "مجاني بحسب المطوّر؛ قد يتقاضى المزوّدون رسومًا"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openscribe",
        "title": "ماذا يفعل OpenScribe",
        "content": [
          "**يسجّل OpenScribe اللقاء في المتصفح أو تطبيق سطح المكتب، وينسخه بـ Whisper، ثم يطلب من نموذج لغوي صياغة ملاحظة سريرية منظّمة.** تُفتح الملاحظة في محرر للمراجعة، ويقول المطوّر إن اللقاءات تُحفظ في تخزين محلي مشفّر بـ AES-GCM.",
          "تتبع الملاحظات قالبًا يُختار من الإعدادات: الافتراضي (History and Physical) أو SOAP أو عناوين Markdown خاصة بك. بحسب ملف README، يملأ النموذج الأقسام التي يدعمها النص المنسوخ ويترك الباقي.",
          "يصف المطوّر مسار سطح المكتب بأنه فرع من مشروع StenoAI المفتوح المصدر، مع معالج في أول تشغيل يفحص بيئة التشغيل وينزّل Whisper ونموذجًا للملاحظات. وفي نسخة عرض لسطح المكتب زر Send to OpenClaw يمرّر سياق المريض والملاحظة إلى OpenClaw الذي يمكنه طلب إجراء ملاحظة في OpenEMR.",
          "يذكر الموقع Sam Margolis مؤسسًا ومشرفًا رئيسيًا، ويقول إن المساهمين يشاركون بصفتهم الفردية، فلا تعني انتماءاتهم تأييدًا مؤسسيًا. يوصي README بذاكرة 8 GB على الأقل ومساحة قرص حرة 20 GB. لم يقِس PromptQuorum شيئًا من ذلك."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "ما يبقى محليًا وما لا يبقى",
        "content": [
          "**يذكر المطوّر أن الصوت يبقى محليًا في وضع الويب المختلط الافتراضي بينما يُرسل نص النسخ إلى نموذج مستضاف، وأن مسار سطح المكتب المحلي فقط لا يستخدم استدلالًا سحابيًا.** لم يفحص PromptQuorum حركة الشبكة."
        ],
        "columns": [
          "الوظيفة",
          "مكان التنفيذ"
        ],
        "rows": [
          {
            "الوظيفة": "تسجيل الصوت",
            "مكان التنفيذ": "داخل التطبيق؛ في الذاكرة فقط دون حفظ (المطوّر)"
          },
          {
            "الوظيفة": "النسخ، وضع الويب الافتراضي",
            "مكان التنفيذ": "خادم Whisper محلي، نموذج tiny.en (المطوّر)"
          },
          {
            "الوظيفة": "كتابة الملاحظة، الويب الافتراضي",
            "مكان التنفيذ": "يتلقى Anthropic Claude النص المنسوخ (المطوّر)"
          },
          {
            "الوظيفة": "وضع سطح المكتب المحلي فقط",
            "مكان التنفيذ": "Whisper وOllama محليان؛ دون استدلال سحابي (المطوّر)"
          },
          {
            "الوظيفة": "وضع OpenAI Whisper الاختياري",
            "مكان التنفيذ": "تتلقى OpenAI الصوت (المطوّر)"
          },
          {
            "الوظيفة": "نماذج ملاحظات أخرى",
            "مكان التنفيذ": "أي نقطة HTTPS أو loopback تضبطها بنفسك (المطوّر)"
          },
          {
            "الوظيفة": "Send to OpenClaw (عرض سطح المكتب)",
            "مكان التنفيذ": "سياق المريض والملاحظة يذهب إلى OpenClaw (المطوّر)"
          },
          {
            "الوظيفة": "تنزيل النماذج",
            "مكان التنفيذ": "تنزيلات عبر الشبكة أثناء الإعداد (المطوّر)"
          }
        ],
        "items": [
          "يذكر المطوّر أن OpenScribe لم يستوفِ HIPAA بعد، وأن ميزات الخصوصية وحدها لا تجعل أي نشر متوافقًا.",
          "تسجيل مريض أو شخص آخر ومعالجة بيانات المرضى تنظّمهما قواعد تختلف من بلد إلى آخر. تحقق أولًا من الموافقة وقواعد حماية البيانات؛ هذه الصفحة ليست استشارة قانونية أو طبية.",
          "يبقى الطبيب مسؤولًا عن كل ملاحظة؛ والمسودة لا تغني عن المراجعة المهنية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenScribe مقارنة بالبدائل",
        "content": [
          "هذه تطبيقات لملاحظات الاجتماعات موجودة أيضًا في الدليل. OpenScribe هو الذي يصفه مطوّره بأنه كاتب طبي بالذكاء الاصطناعي. الأسعار مأخوذة من صفحة كل تطبيق في الدليل."
        ],
        "columns": [
          "التطبيق",
          "اختره إذا",
          "السعر"
        ],
        "rows": [
          {
            "التطبيق": "OpenScribe",
            "اختره إذا": "تريد كاتبًا مفتوح المصدر بقوالب سريرية ووضع محلي فقط بحسب مطوّره",
            "السعر": "مجاني (المطوّر)"
          },
          {
            "التطبيق": "[Aloe Scribe](/ar/power-local-llm/aloe-scribe-review)",
            "اختره إذا": "تريد نماذج مضمّنة على Mac أو Windows وتقبل الشفرة المغلقة",
            "السعر": "مدفوع"
          },
          {
            "التطبيق": "[Meetily](/ar/power-local-llm/meetily-review)",
            "اختره إذا": "تريد تطبيق اجتماعات مفتوح المصدر يعمل أيضًا على Linux",
            "السعر": "مجاني مع خيارات مدفوعة"
          },
          {
            "التطبيق": "[Minutes](/ar/power-local-llm/minutes-review)",
            "اختره إذا": "تريد أداة MIT مجانية يمكن لمساعدي الذكاء الاصطناعي البحث فيها",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[Anarlog](/ar/power-local-llm/anarlog-review)",
            "اختره إذا": "تريد مفكرة مفتوحة المصدر بميزات سحابية اختيارية",
            "السعر": "مجاني مع خيارات مدفوعة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل OpenScribe مجاني؟",
            "a": "نعم، بحسب المطوّر: البرنامج مجاني وبرخصة MIT. وقد يتقاضى مزوّدو النماذج المستضافة مثل Anthropic أو OpenAI رسومًا على الاستدلال إذا اخترت مسار عمل سحابيًا."
          },
          {
            "q": "هل يعمل OpenScribe محليًا؟",
            "a": "يعتمد ذلك على مسار العمل بحسب المطوّر. مسار الويب الافتراضي ينسخ بـ Whisper المحلي لكنه يرسل النص المنسوخ إلى Anthropic Claude لكتابة الملاحظة. أما مسار سطح المكتب المحلي فقط فيستخدم النسخ المحلي ونماذج Ollama للملاحظات دون استدلال سحابي. اختر مسار العمل واضبطه قبل التسجيل."
          },
          {
            "q": "هل OpenScribe متوافق مع HIPAA؟",
            "a": "لا، بحسب المطوّر. يقول README إن المشروع لم يستوفِ HIPAA بعد وإن على النظام الصحي أن يُكمل قائمته الخاصة، بما فيها اتفاقيات مع المزوّدين وتحليل المخاطر وضوابط الوصول. هذا إفادة المطوّر وليست استشارة قانونية."
          },
          {
            "q": "هل الملاحظات جاهزة للاستخدام السريري؟",
            "a": "يقول المطوّر إن الملاحظات التي يولّدها الذكاء الاصطناعي مسودات تحتاج إلى مراجعة بشرية. لم يختبر PromptQuorum جودة الملاحظات."
          },
          {
            "q": "ما اللغات التي ينسخها؟",
            "a": "بحسب المطوّر، النموذج الافتراضي tiny.en وجميع نماذج .en تنسخ الإنجليزية فقط. تحتاج اللغات الأخرى إلى نموذج Whisper متعدد اللغات يُختار من الإعدادات أو بالمتغير WHISPER_LANGUAGE."
          },
          {
            "q": "على أي حواسيب يعمل؟",
            "a": "يضم أحدث إصدار مثبّتًا لـ macOS على Apple Silicon. ويوثّق المطوّر أيضًا إعدادات Docker والويب المستضاف ذاتيًا، ويذكر Windows وLinux ضمن أهداف سطح المكتب. يوصي بذاكرة 8 GB على الأقل ومساحة قرص حرة 20 GB."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "تكمن قوة OpenScribe في انفتاحه: كاتب برخصة MIT يمكنك فحص شفرته وتدفق بياناته واختيار نماذجه وتعديلها، إضافة إلى مسار سطح مكتب محلي فقط يوثّقه المطوّر إلى جانب الوضع المختلط الافتراضي.",
          "يقابل ذلك مستوى نضجه. أحدث إصدار هو 0.1.1، ويقول المطوّر إنه لم يستوفِ HIPAA بعد، وكل ملاحظة مسودة. إفادات الخصوصية ومسارات العمل من المطوّر؛ ولم يختبر PromptQuorum التطبيق.",
          "اختر مسار العمل قبل تسجيل أي شخص: الإعداد المختلط الافتراضي يرسل نص النسخ إلى نموذج مستضاف. وتختلف قواعد الموافقة والتسجيل وحماية البيانات بحسب بلدك وجهة عملك؛ تحقق منها أولًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[openscribe.org](https://openscribe.org/): نظرة عامة على المشروع والأسئلة الشائعة والمشرف.",
          "[الأمان](https://openscribe.org/security/): ما يبقى محليًا وما لا يبقى.",
          "[ملف README على GitHub](https://github.com/sammargolis/OpenScribe): أوضاع التشغيل والخصوصية والقيود.",
          "[بيئة التشغيل المحلية فقط](https://github.com/sammargolis/OpenScribe/blob/main/local-only/README.md): Whisper ونماذج Ollama المحلية والقياس عن بُعد.",
          "[التنزيل والاستخدام](https://github.com/sammargolis/OpenScribe/blob/main/docs/DOWNLOAD_AND_USE.md): المثبّتات والإعداد الأول.",
          "[مزوّدو نماذج الملاحظات](https://github.com/sammargolis/OpenScribe/blob/main/docs/NOTE_MODEL_PROVIDERS.md): نماذج الملاحظات القابلة للضبط وقواعد النقل.",
          "[الإصدار 0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1): الإصدار والتاريخ والملفات.",
          "[رخصة MIT](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE): نص الترخيص."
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
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/openscribe-review-hero-ko.webp",
    "title": "OpenScribe 리뷰: 오픈소스 AI 의료 스크라이브",
    "seoTitle": "OpenScribe 리뷰: 오픈소스 AI 의료 스크라이브 분석",
    "intro": "OpenScribe는 진료 대화를 녹음해 전사하고 구조화된 임상 노트 초안을 작성합니다. 이 리뷰는 개발사가 공개한 혼합 기본 모드와 로컬 전용 데스크톱 경로, 네트워크로 나가는 데이터, 비용, 대안을 정리합니다.",
    "metaDescription": "OpenScribe 리뷰: 기본은 혼합 방식이고 개발사에 따르면 로컬 전용 데스크톱 모드도 있는 오픈소스 AI 의료 스크라이브. 데이터 흐름, 가격, 한계를 설명합니다.",
    "twitterDescription": "OpenScribe 리뷰: MIT 라이선스 AI 의료 스크라이브. 개발사는 로컬 전용 모드를 문서화했습니다. 공개 자료 확인, 직접 테스트는 하지 않았습니다.",
    "audience": "직접 점검하고 자체 호스팅할 수 있는 오픈소스 스크라이브를 찾으며, 작성된 노트를 모두 직접 검토하는 의료진·개발자·연구자.",
    "readTime": "4분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "openscribe 리뷰",
    "targetKeywords": [
      "openscribe 리뷰",
      "openscribe",
      "오픈소스 ai 의료 스크라이브",
      "로컬 AI 진료 기록",
      "임상 노트 자체 호스팅"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**OpenScribe는 환자 진료를 녹음하고 전사해 구조화된 임상 노트 초안을 작성하는 오픈소스 AI 의료 스크라이브입니다.** 개발사에 따르면 무료이며 MIT 라이선스이고, 기본 웹 구성은 혼합 방식(로컬 Whisper와 호스팅 노트 모델)이며, 별도의 데스크톱 경로는 로컬 AI만으로 동작합니다. 이 리뷰는 개발사 페이지를 바탕으로 하며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "OpenScribe는 환자 음성과 노트를 내 기기에만 보관하나요?",
        "answer": "개발사에 따르면 사용하는 구성에 따라 다릅니다. 기본 혼합 모드는 로컬에서 전사하지만 전사 텍스트를 Anthropic Claude로 보내고, 로컬 전용 데스크톱 경로는 로컬 Whisper와 Ollama 모델을 쓰며 클라우드 추론이 없습니다.",
        "bullets": [
          "무료이며 MIT 라이선스입니다. 호스팅 모델 제공업체는 추론 비용을 청구할 수 있습니다(개발사).",
          "최신 릴리스에 Apple Silicon용 macOS 설치 파일이 있고 웹과 Docker 설정도 문서화되어 있습니다.",
          "개발사는 아직 HIPAA를 준수하지 않으며 모든 노트는 사람이 검토해야 하는 초안이라고 밝힙니다."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "OpenScribe 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "OpenScribe의 기능",
        "anchor": "what-is-openscribe"
      },
      {
        "label": "로컬에 남는 것과 그렇지 않은 것",
        "anchor": "local-or-cloud"
      },
      {
        "label": "OpenScribe와 대안 앱",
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
            "text": "OpenScribe는 녹음한 진료 대화를 임상 노트 초안으로 바꿉니다. 개발사에 따르면 기본은 혼합 방식이고 로컬 전용 모드는 선택 사항입니다."
          },
          {
            "type": "plain-terms",
            "text": "진료 내용을 듣고 Whisper로 전사한 뒤, 언어 모델이 노트 템플릿을 채우면 의료진이 검토하고 수정합니다."
          }
        ],
        "items": [
          "개발사에 따르면 무료이며 MIT 라이선스입니다. 호스팅 모델 제공업체는 추론 비용을 청구할 수 있습니다.",
          "기본 웹 모드: 로컬 Whisper로 전사하고 노트는 호스팅된 Claude 모델이 작성합니다(개발사).",
          "로컬 전용 데스크톱 모드: 로컬 Whisper와 Ollama 모델, 클라우드 추론 없음(개발사).",
          "노트 템플릿: History and Physical, SOAP, 직접 만든 Markdown 제목.",
          "개발사는 아직 HIPAA를 준수하지 않으며 모든 노트는 사람의 검토가 필요한 초안이라고 밝힙니다.",
          "버전 0.1.1은 2026년 3월에 공개되었습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "OpenScribe 받기",
        "content": [
          "**릴리스 페이지에서 macOS 설치 파일을 받거나, 저장소에서 웹 앱을 직접 실행합니다.** 첫 설정에서 음성 모델과 노트 모델을 내려받으므로 큰 용량을 감안하세요."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "공식 웹사이트",
            "링크": "[openscribe.org](https://openscribe.org)"
          },
          {
            "항목": "소스 코드",
            "링크": "[github.com/sammargolis/OpenScribe](https://github.com/sammargolis/OpenScribe)"
          },
          {
            "항목": "보안",
            "링크": "[보안과 데이터 경계](https://openscribe.org/security/)"
          },
          {
            "항목": "macOS",
            "링크": "[0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1) (`.dmg`, Apple Silicon)"
          },
          {
            "항목": "라이선스",
            "링크": "[MIT](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE)"
          }
        ],
        "note": "개발사에 따르면 MIT 라이선스로 무료이며 2026년 12월 24일에 확인했습니다. 연결하는 호스팅 제공업체는 별도로 청구합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "OpenScribe"
        ],
        "rows": [
          {
            "속성": "버전",
            "OpenScribe": "0.1.1 (2026년 3월 12일 공개)"
          },
          {
            "속성": "최근 업데이트",
            "OpenScribe": "2026년 10월 29일"
          },
          {
            "속성": "라이선스",
            "OpenScribe": "MIT, 오픈소스"
          },
          {
            "속성": "플랫폼",
            "OpenScribe": "macOS 설치 파일, 웹, Docker"
          },
          {
            "속성": "모델",
            "OpenScribe": "Whisper, Ollama, Claude(기본 웹)"
          },
          {
            "속성": "실행 방식",
            "OpenScribe": "기본 혼합, 로컬 전용 선택 가능(개발사)"
          },
          {
            "속성": "노트 템플릿",
            "OpenScribe": "기본, SOAP, 사용자 Markdown"
          },
          {
            "속성": "저장",
            "OpenScribe": "브라우저 암호화 저장(개발사)"
          },
          {
            "속성": "권장 메모리",
            "OpenScribe": "8 GB(개발사 권장)"
          },
          {
            "속성": "가격",
            "OpenScribe": "개발사에 따르면 무료, 호스팅 제공업체는 유료일 수 있음"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-openscribe",
        "title": "OpenScribe의 기능",
        "content": [
          "**OpenScribe는 브라우저나 데스크톱 앱에서 진료를 녹음하고 Whisper로 전사한 뒤, 언어 모델이 구조화된 임상 노트 초안을 작성하게 합니다.** 노트는 검토용 편집기에서 열리며, 개발사에 따르면 진료 데이터는 AES-GCM으로 암호화된 로컬 저장소에 보관됩니다.",
          "노트는 설정에서 고른 템플릿을 따릅니다. 기본(History and Physical), SOAP, 직접 만든 Markdown 제목 중에서 선택합니다. README에 따르면 모델은 전사 내용이 뒷받침하는 섹션만 채우고 나머지는 생략합니다.",
          "개발사는 데스크톱 경로를 오픈소스 StenoAI의 포크로 설명하며, 첫 실행 마법사가 실행 환경을 점검하고 Whisper와 노트 모델을 내려받습니다. 데스크톱 데모에는 환자와 노트 정보를 OpenClaw에 넘겨 OpenEMR 노트 작업을 요청할 수 있는 Send to OpenClaw 버튼도 있습니다.",
          "웹사이트는 Sam Margolis를 창립자 겸 수석 메인테이너로 소개하며, 기여자는 개인 자격으로 참여하므로 소속이 기관의 보증을 뜻하지 않는다고 밝힙니다. README는 메모리 8 GB 이상, 여유 디스크 20 GB 이상을 권장합니다. PromptQuorum은 이 중 어느 것도 측정하지 않았습니다."
        ]
      },
      "details": {
        "id": "local-or-cloud",
        "title": "로컬에 남는 것과 그렇지 않은 것",
        "content": [
          "**개발사에 따르면 기본 혼합 웹 모드에서는 음성이 로컬에 남지만 전사 텍스트는 호스팅 모델로 전송되며, 로컬 전용 데스크톱 경로에는 클라우드 추론이 없습니다.** PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다."
        ],
        "columns": [
          "기능",
          "실행 위치"
        ],
        "rows": [
          {
            "기능": "음성 녹음",
            "실행 위치": "앱 안에서, 메모리에만 두고 저장 안 함(개발사)"
          },
          {
            "기능": "전사, 기본 웹 모드",
            "실행 위치": "로컬 Whisper 서버, tiny.en 모델 (개발사)"
          },
          {
            "기능": "노트 작성, 기본 웹 모드",
            "실행 위치": "Anthropic Claude가 전사 텍스트를 수신 (개발사)"
          },
          {
            "기능": "로컬 전용 데스크톱 모드",
            "실행 위치": "로컬 Whisper와 Ollama, 클라우드 추론 없음 (개발사)"
          },
          {
            "기능": "OpenAI Whisper 모드(선택)",
            "실행 위치": "OpenAI가 음성을 수신 (개발사)"
          },
          {
            "기능": "다른 노트 모델",
            "실행 위치": "직접 설정한 HTTPS 또는 루프백 엔드포인트 (개발사)"
          },
          {
            "기능": "Send to OpenClaw(데스크톱 데모)",
            "실행 위치": "환자와 노트 정보가 OpenClaw로 전송 (개발사)"
          },
          {
            "기능": "모델 다운로드",
            "실행 위치": "설정 중 네트워크로 내려받음 (개발사)"
          }
        ],
        "items": [
          "개발사는 OpenScribe가 아직 HIPAA를 준수하지 않으며 프라이버시 기능만으로는 배포가 준수 상태가 되지 않는다고 밝힙니다.",
          "환자나 다른 사람을 녹음하는 것과 환자 데이터 처리는 국가마다 규정이 다릅니다. 동의와 개인정보 보호 규칙을 먼저 확인하세요. 이 글은 법률·의료 조언이 아닙니다.",
          "각 노트의 책임은 의료진에게 있으며, 초안이 전문가의 검토를 대신하지는 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "OpenScribe와 대안 앱",
        "content": [
          "디렉터리에 있는 회의 노트 앱입니다. 이 중 개발사가 AI 의료 스크라이브로 설명하는 앱은 OpenScribe입니다. 가격은 각 앱의 디렉터리 항목을 따릅니다."
        ],
        "columns": [
          "앱",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "앱": "OpenScribe",
            "이럴 때 선택": "임상 노트 템플릿이 있고 개발사에 따르면 로컬 전용 모드도 있는 오픈소스를 원할 때",
            "가격": "무료(개발사)"
          },
          {
            "앱": "[Aloe Scribe](/ko/power-local-llm/aloe-scribe-review)",
            "이럴 때 선택": "Mac이나 Windows에서 모델 포함 앱을 원하고 비공개 소스도 괜찮을 때",
            "가격": "유료"
          },
          {
            "앱": "[Meetily](/ko/power-local-llm/meetily-review)",
            "이럴 때 선택": "Linux에서도 실행되는 오픈소스 회의 앱을 원할 때",
            "가격": "프리미엄"
          },
          {
            "앱": "[Minutes](/ko/power-local-llm/minutes-review)",
            "이럴 때 선택": "AI 어시스턴트가 검색할 수 있는 무료 MIT 도구를 원할 때",
            "가격": "무료"
          },
          {
            "앱": "[Anarlog](/ko/power-local-llm/anarlog-review)",
            "이럴 때 선택": "선택형 클라우드 기능이 있는 오픈소스 노트를 원할 때",
            "가격": "프리미엄"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenScribe는 무료인가요?",
            "a": "개발사에 따르면 무료이며 MIT 라이선스입니다. 클라우드 기반 구성을 고르면 Anthropic이나 OpenAI 같은 호스팅 모델 제공업체가 추론 비용을 청구할 수 있습니다."
          },
          {
            "q": "OpenScribe는 로컬에서 동작하나요?",
            "a": "개발사에 따르면 구성에 따라 다릅니다. 기본 웹 구성은 로컬 Whisper로 전사하지만 노트 작성을 위해 전사 텍스트를 Anthropic Claude로 보냅니다. 로컬 전용 데스크톱 구성은 로컬 전사와 Ollama 노트 모델을 쓰며 클라우드 추론이 없습니다. 녹음 전에 구성을 선택하고 설정하세요."
          },
          {
            "q": "OpenScribe는 HIPAA를 준수하나요?",
            "a": "개발사에 따르면 아닙니다. README는 프로젝트가 아직 HIPAA를 준수하지 않으며, 의료기관이 공급업체 계약, 위험 분석, 접근 통제 등 자체 점검 목록을 따로 마쳐야 한다고 밝힙니다. 이는 개발사의 설명이며 법률 조언이 아닙니다."
          },
          {
            "q": "노트를 바로 임상에 써도 되나요?",
            "a": "개발사는 AI가 만든 노트는 사람의 검토가 필요한 초안이라고 밝힙니다. PromptQuorum은 노트 품질을 테스트하지 않았습니다."
          },
          {
            "q": "어떤 언어를 전사하나요?",
            "a": "개발사에 따르면 기본 tiny.en 모델과 모든 .en 모델은 영어만 전사합니다. 다른 언어는 다국어 Whisper 모델이 필요하며 설정이나 WHISPER_LANGUAGE 변수로 선택합니다."
          },
          {
            "q": "어떤 컴퓨터에서 실행되나요?",
            "a": "최신 릴리스에는 Apple Silicon용 macOS 설치 파일이 있습니다. 개발사는 Docker와 자체 호스팅 웹 구성도 문서화하고 데스크톱 대상으로 Windows와 Linux를 언급합니다. 메모리 8 GB 이상, 여유 디스크 20 GB 이상을 권장합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "OpenScribe의 강점은 개방성입니다. MIT 라이선스로 코드, 데이터 흐름, 모델 선택을 직접 살펴보고 바꿀 수 있으며, 개발사가 혼합 기본 모드 옆에 문서화한 로컬 전용 데스크톱 경로도 있습니다.",
          "다만 완성도를 함께 따져야 합니다. 최신 릴리스는 0.1.1이고 개발사는 아직 HIPAA를 준수하지 않는다고 밝히며 모든 노트는 초안입니다. 프라이버시와 구성에 관한 설명은 개발사의 것이며 PromptQuorum은 앱을 테스트하지 않았습니다.",
          "누군가를 녹음하기 전에 구성을 정하세요. 기본 혼합 구성은 전사 텍스트를 호스팅 모델로 보냅니다. 동의, 녹음, 개인정보 보호 규칙은 국가와 소속 기관에 따라 다르니 먼저 확인하세요."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[openscribe.org](https://openscribe.org/): 프로젝트 개요, FAQ, 메인테이너.",
          "[보안](https://openscribe.org/security/): 로컬에 남는 것과 그렇지 않은 것.",
          "[GitHub README](https://github.com/sammargolis/OpenScribe): 실행 모드, 프라이버시, 한계.",
          "[로컬 전용 런타임](https://github.com/sammargolis/OpenScribe/blob/main/local-only/README.md): 로컬 Whisper와 Ollama 모델, 텔레메트리.",
          "[다운로드와 사용](https://github.com/sammargolis/OpenScribe/blob/main/docs/DOWNLOAD_AND_USE.md): 설치 파일과 첫 설정.",
          "[노트 모델 제공업체](https://github.com/sammargolis/OpenScribe/blob/main/docs/NOTE_MODEL_PROVIDERS.md): 설정 가능한 노트 모델과 전송 규칙.",
          "[릴리스 0.1.1](https://github.com/sammargolis/OpenScribe/releases/tag/v0.1.1): 버전, 날짜, 배포 파일.",
          "[MIT 라이선스](https://github.com/sammargolis/OpenScribe/blob/main/LICENSE): 라이선스 전문."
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
