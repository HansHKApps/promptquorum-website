// ApplyJin Review: self-run job application assistant (shamiquekhan/ApplyJin)
// Slug: applyjin-review. Companion to: resume-matcher-review, reactive-resume-review, dossier-review
// Sources (read 2027-01-02, no hands-on testing): repository README, docs/GUARDRAILS.md, docs/SECURITY.md, docs/PRODUCT_SCOPE.md,
// config/llm_config.example.yml and source code. See docs/name-search-facts/applyjin.md.
import { authorPerson } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://github.com/shamiquekhan/ApplyJin",
    "nugget": {
      "angle": "tailoring checked against the user's own career record",
      "fact": "The project's guardrail documentation describes post-hoc checks that flag dates, gap skills and new names in a tailored resume that are not in the base record.",
      "sourceUrl": "https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applyjin-review-hero-en.webp",
    "title": "ApplyJin Review: Resume Tailoring Checked Against Your Record",
    "seoTitle": "ApplyJin Review: Tailor Resumes With a Local Model",
    "intro": "ApplyJin is a job application assistant you run from source that builds a tailored resume and cover letter for each job ad, with a local model through Ollama or vLLM, or a cloud provider. It is source-available under CC BY-NC 4.0, so free use is limited to non-commercial purposes. The [repository](https://github.com/shamiquekhan/ApplyJin) has no releases; its last commit is dated 5 October 2026 and the project file states version 0.1.0. This review rests on the repository's documentation, configuration and code, read on 2 January 2027; PromptQuorum has not installed or tested the app.",
    "metaDescription": "ApplyJin review: a job application assistant you run yourself, with Ollama or a cloud model. Resume tailoring, setup, data flow and licence terms.",
    "twitterDescription": "ApplyJin tailors resumes from your own career record, with Ollama on your machine if you set it up. You click submit yourself.",
    "audience": "Job seekers who are comfortable with Python and a terminal and want to tailor resumes on their own computer for non-commercial use.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ApplyJin review",
    "targetKeywords": [
      "ApplyJin review",
      "applyjin",
      "resume tailoring local AI",
      "applyjin ollama",
      "job application assistant self-hosted",
      "AI cover letter local model",
      "applyjin github"
    ],
    "current_models_mentioned": [
      "Llama 3.1",
      "Qwen3-8B"
    ],
    "current_hardware_mentioned": [
      "CUDA GPU",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**ApplyJin tailors a resume for each job ad from a career record you enter once, and can do the writing with a model on your own computer through Ollama.** **It fills application forms if you ask, and according to the project never clicks submit.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can ApplyJin write my resume without a cloud service?",
        "answer": "Yes, per its configuration and code: set the Ollama entry in the config file and leave the cloud keys empty. With a Gemini, Groq or other cloud key set, your text can go to that provider.",
        "bullets": [
          "One master career record, one tailored resume per job.",
          "Cover letters, outreach drafts and interview preparation.",
          "Source-available: CC BY-NC 4.0, non-commercial.",
          "Python backend with a browser console and a command line."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install ApplyJin",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is ApplyJin?",
        "anchor": "what-is-applyjin"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features",
        "anchor": "key-features"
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
            "text": "ApplyJin is a self-run tool that tailors resumes and drafts cover letters from your own career data with a language model you configure."
          },
          {
            "type": "plain-terms",
            "text": "You import your resume, add a job description, check what the model wrote and send the application yourself."
          }
        ],
        "items": [
          "Maintenance: last commit 5 October 2026; developed by one developer and installed from the source code.",
          "Models: Ollama or vLLM locally, or Gemini, Groq and other cloud services with your key.",
          "A fallback mode with keyword matching and templates runs even when no model is connected.",
          "Setup: from a terminal, with Python 3.11+ and Node 18+."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository's files, read on 2 January 2027. Nothing was installed or run, so writing quality is not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install ApplyJin",
        "content": "**Decide which model will read your resume before you import it.**",
        "items": [
          "Local use: copy `config/llm_config.example.yml` to `config/llm_config.yml`. The [example](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml) lists Gemini first; cloud entries are skipped only while they have no key.",
          "Silent fallback: if no model answers, the code switches to heuristic output. Check that Ollama is running, and note the example allows 60 seconds per request.",
          "Licence: [CC BY-NC 4.0](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE) allows non-commercial use with attribution; commercial use needs a separate licence from the author.",
          "Job search and form filling: job search contacts job boards, and the form filler uses a browser with anti-detection hardening. Read each site's terms before you use either.",
          "Network: without Google sign-in configured there is no login. Keep the server on your own machine."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-applyjin",
        "title": "What Is ApplyJin?",
        "content": [
          "**ApplyJin is a Python (FastAPI) backend with a React web interface, a command line and an optional Chrome extension.** Records are stored in SQLite and ChromaDB files.",
          "It is developed by [Shamique Khan](https://github.com/shamiquekhan)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**ApplyJin is installed from source, so a terminal is needed.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Backend",
            "Details": "`git clone`, a Python 3.11+ virtual environment, `pip install -e \".[all,dev]\"`, then `applyjin serve`"
          },
          {
            "Item": "Local model",
            "Details": "`ollama pull llama3.1`, then the Ollama entry in `config/llm_config.yml`"
          },
          {
            "Item": "Web interface",
            "Details": "Node 18+, `npm install && npm run dev` in `frontend/`"
          },
          {
            "Item": "Website",
            "Details": "[apply-jin.vercel.app](https://apply-jin.vercel.app)"
          },
          {
            "Item": "Source code",
            "Details": "[shamiquekhan/ApplyJin](https://github.com/shamiquekhan/ApplyJin), CC BY-NC 4.0"
          }
        ],
        "note": "The full steps are in the [README](https://github.com/shamiquekhan/ApplyJin). No privacy policy page was found."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the repository; none has been tested here.**",
        "items": [
          "**Tailoring:** picks experience and projects from your master record and has the model edit them for the job, as a one-page resume.",
          "**Checks:** the [guardrails](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md) flag changed dates, missing skills that appear anyway and new names; review the text all the same.",
          "**Letters and drafts:** cover letters, LinkedIn notes, follow-up emails and interview preparation. Outreach is written to files, not sent.",
          "**Tracking:** fit scores, an application board and optional reading of your mailbox over IMAP for replies.",
          "**Applying:** job search and form filling, which stops before the submit button."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With only Ollama configured, the project's documentation says resume text stays on your machine and that there is no telemetry.** This is stated in the [guardrails file](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md).",
          "Other functions use the network: job search, mail triage and any cloud model you add. The public site is a demo, and what you upload there goes to its server, not your computer. A separate research mode points generation at a local [vLLM](/power-local-llm/vllm-explained) server and is marked experimental. For the basics of a local setup see [Ollama](/power-local-llm/ollama-local-ai-review)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This is the project's description. PromptQuorum has not inspected network traffic or audited the code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[Resume Matcher](/power-local-llm/resume-matcher-review)",
            "Platforms": "Docker, Mac, Windows, Linux",
            "Price / license": "Free, Apache-2.0",
            "Key difference": "Web app with one Docker command and local models"
          },
          {
            "App": "[Reactive Resume](/power-local-llm/reactive-resume-review)",
            "Platforms": "Web, iOS, Android",
            "Price / license": "Free, MIT",
            "Key difference": "Resume builder with its own editor, usable online"
          },
          {
            "App": "[Dossier](/power-local-llm/dossier-review)",
            "Platforms": "Windows, Linux",
            "Price / license": "Free, AGPL-3.0",
            "Key difference": "Job search app that also tracks applications"
          }
        ],
        "note": "Choose by how much setup you accept and which licence fits your use. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does it send applications for me?",
            "a": "No. According to the project, the form filler stops before submitting and you click submit yourself."
          },
          {
            "q": "Which local models does the project name?",
            "a": "The example configuration uses llama3.1 for Ollama and Qwen3-8B for vLLM. No minimum is stated."
          },
          {
            "q": "Can I pick Ollama in the web settings?",
            "a": "The settings screen lists it, but saving needs a typed key, so set it in the config file."
          },
          {
            "q": "Do I need a graphics card?",
            "a": "Not for the heuristic mode. Model speed depends on your Ollama setup; the vLLM mode is meant for CUDA GPUs."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "ApplyJin suits job seekers who can work in a terminal, want the model on their own machine and use it non-commercially. Leave cloud keys empty and read every line before you send it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/shamiquekhan/ApplyJin), read 2 January 2027.",
          "[Example model configuration](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml), read 2 January 2027.",
          "[Guardrails](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md), read 2 January 2027.",
          "[Security notes](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/SECURITY.md) and [product scope](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/PRODUCT_SCOPE.md), read 2 January 2027.",
          "[Licence file](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Resume Matcher Review](/power-local-llm/resume-matcher-review): self-hosted resume tailoring.",
          "[Reactive Resume Review](/power-local-llm/reactive-resume-review): open-source resume builder.",
          "[Local Writing and Document Apps Compared](/power-local-llm/local-ai-writing-document-apps-compared): the category table.",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "ApplyJin Review: Resume Tailoring Checked Against Your Record",
      "description": "ApplyJin review: a job application assistant you run yourself, with Ollama or a cloud model. Resume tailoring, setup, data flow and licence terms.",
      "url": "https://www.promptquorum.com/power-local-llm/applyjin-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Job seekers who are comfortable with Python and a terminal and want to tailor resumes on their own computer for non-commercial use."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "ApplyJin"
        },
        {
          "@type": "Thing",
          "name": "Resume tailoring"
        },
        {
          "@type": "Thing",
          "name": "Cover letters"
        },
        {
          "@type": "Thing",
          "name": "Job applications"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/applyjin-review"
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
          "name": "ApplyJin Review",
          "item": "https://www.promptquorum.com/power-local-llm/applyjin-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://github.com/shamiquekhan/ApplyJin",
    "nugget": {
      "angle": "tailoring checked against the user's own career record",
      "fact": "The project's guardrail documentation describes post-hoc checks that flag dates, gap skills and new names in a tailored resume that are not in the base record.",
      "sourceUrl": "https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applyjin-review-hero-de.webp",
    "title": "ApplyJin Test: Lebenslauf-Anpassung mit Prüfung gegen Ihre Daten",
    "seoTitle": "ApplyJin Test: Lebenslauf mit lokaler KI anpassen",
    "intro": "ApplyJin ist ein Bewerbungsassistent, den Sie aus dem Quellcode selbst betreiben und der für jede Stellenanzeige Lebenslauf und Anschreiben erstellt, mit einem lokalen Modell über Ollama oder vLLM oder mit einem Cloud-Anbieter. Der Quellcode ist unter CC BY-NC 4.0 einsehbar (source-available, nicht Open Source), die freie Nutzung ist also auf nichtkommerzielle Zwecke beschränkt. Das [Repository](https://github.com/shamiquekhan/ApplyJin) hat keine Releases; der letzte Commit stammt vom 5. Oktober 2026, die Projektdatei nennt Version 0.1.0. Grundlage sind Dokumentation, Konfiguration und Code im Repository, gelesen am 2. Januar 2027; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "ApplyJin im Überblick: Bewerbungsassistent zum Selbstbetreiben mit Ollama oder Cloud-Modell. Lebenslauf-Anpassung, Einrichtung, Datenfluss und Lizenz.",
    "twitterDescription": "ApplyJin passt Lebensläufe aus Ihren eigenen Daten an, auf Wunsch mit Ollama auf Ihrem Rechner. Absenden klicken Sie selbst.",
    "audience": "Bewerberinnen und Bewerber, die mit Python und Terminal zurechtkommen und Lebensläufe für nichtkommerzielle Zwecke auf dem eigenen Rechner anpassen wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ApplyJin Test",
    "targetKeywords": [
      "ApplyJin Test",
      "applyjin",
      "lebenslauf mit lokaler ki anpassen",
      "applyjin ollama",
      "bewerbungsassistent selbst hosten",
      "anschreiben mit lokaler ki",
      "applyjin github"
    ],
    "current_models_mentioned": [
      "Llama 3.1",
      "Qwen3-8B"
    ],
    "current_hardware_mentioned": [
      "CUDA GPU",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**ApplyJin passt für jede Anzeige einen Lebenslauf aus Daten an, die Sie einmal erfassen, und kann das Schreiben über Ollama einem Modell auf Ihrem Rechner überlassen.** **Auf Wunsch füllt es Formulare aus und klickt laut Projekt nie auf Absenden.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann ApplyJin den Lebenslauf ohne Cloud-Dienst schreiben?",
        "answer": "Ja, nach Konfiguration und Code: Nutzen Sie den Ollama-Eintrag der Konfigurationsdatei und lassen Sie die Cloud-Schlüssel leer. Ist ein Schlüssel für Gemini, Groq oder einen anderen Dienst gesetzt, kann Ihr Text dorthin gehen.",
        "bullets": [
          "Ein Stammdatensatz, ein angepasster Lebenslauf pro Stelle.",
          "Anschreiben, Nachrichtenentwürfe und Gesprächsvorbereitung.",
          "Source-available: CC BY-NC 4.0, nichtkommerziell.",
          "Python-Backend mit Weboberfläche und Kommandozeile."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von ApplyJin",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist ApplyJin?",
        "anchor": "what-is-applyjin"
      },
      {
        "label": "Bezug",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen",
        "anchor": "key-features"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Konkurrenten und Alternativen",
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
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ApplyJin ist ein selbst betriebenes Werkzeug, das Lebensläufe anpasst und Anschreiben entwirft, mit Ihren eigenen Daten und einem Sprachmodell Ihrer Wahl."
          },
          {
            "type": "plain-terms",
            "text": "Sie importieren Ihren Lebenslauf, fügen eine Stellenbeschreibung hinzu, prüfen den Text und senden die Bewerbung selbst ab."
          }
        ],
        "items": [
          "Pflege: letzter Commit am 5. Oktober 2026; ein Entwickler, Installation aus dem Quellcode.",
          "Modelle: lokal mit Ollama oder vLLM, sonst Gemini, Groq und andere Cloud-Dienste mit eigenem Schlüssel.",
          "Ein Ersatzmodus mit Stichwortabgleich und Vorlagen läuft auch ohne angebundenes Modell.",
          "Einrichtung: per Terminal, mit Python 3.11+ und Node 18+."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind die Dateien im Repository, gelesen am 2. Januar 2027. Nichts wurde installiert oder ausgeführt, die Textqualität ist nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von ApplyJin",
        "content": "**Entscheiden Sie vor dem Import, welches Modell Ihren Lebenslauf lesen soll.**",
        "items": [
          "Lokale Nutzung: Kopieren Sie `config/llm_config.example.yml` nach `config/llm_config.yml`. Das [Beispiel](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml) führt Gemini zuerst; Cloud-Einträge werden nur übersprungen, solange sie keinen Schlüssel haben.",
          "Stiller Rückfall: Antwortet kein Modell, wechselt der Code auf heuristische Ausgabe. Prüfen Sie, ob Ollama läuft; das Beispiel erlaubt 60 Sekunden pro Anfrage.",
          "Lizenz: [CC BY-NC 4.0](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE) erlaubt nichtkommerzielle Nutzung mit Namensnennung; kommerzielle Nutzung braucht eine eigene Lizenz des Autors.",
          "Stellensuche und Formulare: Die Suche ruft Jobbörsen auf, der Formularausfüller nutzt einen Browser mit Anti-Erkennungs-Härtung. Lesen Sie vorher die Bedingungen der jeweiligen Seite.",
          "Netzwerk: Ohne eingerichtete Google-Anmeldung gibt es kein Login. Lassen Sie den Server nur auf Ihrem Rechner laufen."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-applyjin",
        "title": "Was ist ApplyJin?",
        "content": [
          "**ApplyJin besteht aus einem Python-Backend (FastAPI) mit React-Weboberfläche, Kommandozeile und optionaler Chrome-Erweiterung.** Die Daten liegen in SQLite- und ChromaDB-Dateien.",
          "Entwickelt wird es von [Shamique Khan](https://github.com/shamiquekhan)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**ApplyJin wird aus dem Quellcode installiert, ein Terminal ist also nötig.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Backend",
            "Angaben": "`git clone`, virtuelle Python-Umgebung (3.11+), `pip install -e \".[all,dev]\"`, dann `applyjin serve`"
          },
          {
            "Punkt": "Lokales Modell",
            "Angaben": "`ollama pull llama3.1`, dann der Ollama-Eintrag in `config/llm_config.yml`"
          },
          {
            "Punkt": "Weboberfläche",
            "Angaben": "Node 18+, `npm install && npm run dev` in `frontend/`"
          },
          {
            "Punkt": "Website",
            "Angaben": "[apply-jin.vercel.app](https://apply-jin.vercel.app)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[shamiquekhan/ApplyJin](https://github.com/shamiquekhan/ApplyJin), CC BY-NC 4.0"
          }
        ],
        "note": "Alle Schritte stehen im [README](https://github.com/shamiquekhan/ApplyJin). Eine Datenschutzerklärung wurde nicht gefunden."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus dem Repository; keine wurde hier getestet.**",
        "items": [
          "**Anpassung:** wählt Stationen und Projekte aus dem Stammdatensatz und lässt das Modell sie für die Stelle überarbeiten, auf eine Seite.",
          "**Prüfungen:** Die [Schutzregeln](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md) markieren geänderte Daten, fehlende Kenntnisse, die dennoch auftauchen, und neue Namen; lesen Sie den Text trotzdem.",
          "**Texte:** Anschreiben, LinkedIn-Nachrichten, Nachfass-Mails und Gesprächsvorbereitung. Nachrichten werden als Dateien gespeichert, nicht versendet.",
          "**Übersicht:** Passungswerte, ein Bewerbungs-Board und optional das Auslesen von Antworten per IMAP.",
          "**Bewerben:** Stellensuche und Formularausfüller, der vor dem Absenden-Knopf anhält."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Ist nur Ollama eingerichtet, bleibt der Lebenslauftext laut Projektdokumentation auf Ihrem Rechner, und es gibt keine Telemetrie.** So steht es in der [Datei zu den Schutzregeln](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md).",
          "Andere Funktionen nutzen das Netz: Stellensuche, Mail-Auswertung und jedes Cloud-Modell, das Sie hinzufügen. Die öffentliche Seite ist eine Demo; was Sie dort hochladen, geht an deren Server und nicht auf Ihren Rechner. Ein separater Forschungsmodus nutzt einen lokalen [vLLM](/de/power-local-llm/vllm-explained)-Server und gilt als experimentell. Zu den Grundlagen siehe [Ollama](/de/power-local-llm/ollama-local-ai-review)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "So beschreibt es das Projekt. PromptQuorum hat weder den Netzwerkverkehr noch den Code geprüft."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Konkurrenten und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[Resume Matcher](/de/power-local-llm/resume-matcher-review)",
            "Plattformen": "Docker, Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos, Apache-2.0",
            "Hauptunterschied": "Web-App mit einem Docker-Befehl und lokalen Modellen"
          },
          {
            "App": "[Reactive Resume](/de/power-local-llm/reactive-resume-review)",
            "Plattformen": "Web, iOS, Android",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Hauptunterschied": "Lebenslauf-Editor, auch online nutzbar"
          },
          {
            "App": "[Dossier](/de/power-local-llm/dossier-review)",
            "Plattformen": "Windows, Linux",
            "Preis / Lizenz": "Kostenlos, AGPL-3.0",
            "Hauptunterschied": "Jobsuche-App, die Bewerbungen mitverfolgt"
          }
        ],
        "note": "Entscheidend sind Einrichtungsaufwand und die zu Ihrer Nutzung passende Lizenz. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Verschickt die App Bewerbungen selbst?",
            "a": "Nein. Laut Projekt hält der Formularausfüller vor dem Absenden an, und Sie klicken selbst."
          },
          {
            "q": "Welche lokalen Modelle nennt das Projekt?",
            "a": "Die Beispielkonfiguration nutzt llama3.1 für Ollama und Qwen3-8B für vLLM. Ein Minimum wird nicht genannt."
          },
          {
            "q": "Lässt sich Ollama in den Web-Einstellungen wählen?",
            "a": "Der Bildschirm führt Ollama auf, Speichern verlangt aber einen eingegebenen Schlüssel; tragen Sie es daher in der Datei ein."
          },
          {
            "q": "Brauche ich eine Grafikkarte?",
            "a": "Für den heuristischen Modus nicht. Das Tempo hängt von Ihrem Ollama-Setup ab; der vLLM-Modus ist für CUDA-GPUs gedacht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "ApplyJin passt zu Bewerbern, die im Terminal arbeiten können, das Modell auf dem eigenen Rechner wollen und es nichtkommerziell nutzen. Lassen Sie Cloud-Schlüssel leer und lesen Sie jede Zeile vor dem Absenden."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/shamiquekhan/ApplyJin), gelesen am 2. Januar 2027.",
          "[Beispiel-Modellkonfiguration](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml), gelesen am 2. Januar 2027.",
          "[Schutzregeln](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md), gelesen am 2. Januar 2027.",
          "[Sicherheitshinweise](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/SECURITY.md) und [Produktumfang](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/PRODUCT_SCOPE.md), gelesen am 2. Januar 2027.",
          "[Lizenzdatei](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Resume Matcher im Test](/de/power-local-llm/resume-matcher-review): Lebenslauf-Anpassung zum Selbsthosten.",
          "[Reactive Resume im Test](/de/power-local-llm/reactive-resume-review): quelloffener Lebenslauf-Editor.",
          "[Lokale Schreib- und Dokumenten-Apps im Vergleich](/de/power-local-llm/local-ai-writing-document-apps-compared): die Kategorietabelle.",
          "[Verzeichnis lokaler KI-Software](/de/directory): der gesamte Katalog."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://github.com/shamiquekhan/ApplyJin",
    "nugget": {
      "angle": "tailoring checked against the user's own career record",
      "fact": "The project's guardrail documentation describes post-hoc checks that flag dates, gap skills and new names in a tailored resume that are not in the base record.",
      "sourceUrl": "https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applyjin-review-hero-es.webp",
    "title": "ApplyJin: currículums adaptados y contrastados con tu historial",
    "seoTitle": "ApplyJin: adapta tu currículum con un modelo local",
    "intro": "ApplyJin es un asistente de candidaturas que ejecutas desde el código fuente y que prepara un currículum y una carta para cada oferta, con un modelo local mediante Ollama o vLLM, o con un proveedor en la nube. El código está disponible bajo CC BY-NC 4.0 (código visible, no es código abierto), así que el uso gratuito se limita a fines no comerciales. El [repositorio](https://github.com/shamiquekhan/ApplyJin) no tiene versiones publicadas; su último commit es del 5 de octubre de 2026 y el archivo del proyecto indica la versión 0.1.0. Esta reseña se basa en la documentación, la configuración y el código del repositorio, leídos el 2 de enero de 2027; PromptQuorum no ha instalado ni probado la aplicación.",
    "metaDescription": "Reseña de ApplyJin: asistente de candidaturas que ejecutas tú, con Ollama o un modelo en la nube. Currículum adaptado, instalación, datos y licencia.",
    "twitterDescription": "ApplyJin adapta currículums a partir de tu historial, con Ollama en tu equipo si lo configuras. El envío lo haces tú.",
    "audience": "Personas que buscan empleo, se manejan con Python y la terminal y quieren adaptar su currículum en su propio equipo para un uso no comercial.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña ApplyJin",
    "targetKeywords": [
      "reseña ApplyJin",
      "applyjin",
      "adaptar currículum con IA local",
      "applyjin ollama",
      "asistente de candidaturas autoalojado",
      "carta de presentación IA local",
      "applyjin github"
    ],
    "current_models_mentioned": [
      "Llama 3.1",
      "Qwen3-8B"
    ],
    "current_hardware_mentioned": [
      "CUDA GPU",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**ApplyJin adapta un currículum a cada oferta a partir de un historial que introduces una vez, y puede encargar la redacción a un modelo en tu equipo mediante Ollama.** **Rellena formularios si se lo pides y, según el proyecto, nunca pulsa enviar.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede ApplyJin redactar el currículum sin un servicio en la nube?",
        "answer": "Sí, según la configuración y el código: usa la entrada de Ollama del archivo y deja vacías las claves de la nube. Con una clave de Gemini, Groq u otro servicio, tu texto puede ir a ese proveedor.",
        "bullets": [
          "Un historial maestro, un currículum adaptado por puesto.",
          "Cartas, borradores de mensajes y preparación de entrevistas.",
          "Código visible: CC BY-NC 4.0, uso no comercial.",
          "Backend en Python con consola web y línea de comandos."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar ApplyJin",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es ApplyJin?",
        "anchor": "what-is-applyjin"
      },
      {
        "label": "Cómo obtenerlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones",
        "anchor": "key-features"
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
            "text": "ApplyJin es una herramienta que ejecutas tú y que adapta currículums y redacta cartas con tus propios datos y el modelo que configures."
          },
          {
            "type": "plain-terms",
            "text": "Importas tu currículum, añades una oferta, revisas el texto y envías la candidatura tú."
          }
        ],
        "items": [
          "Mantenimiento: último commit el 5 de octubre de 2026; un desarrollador, instalación desde el código fuente.",
          "Modelos: Ollama o vLLM en local, o Gemini, Groq y otros servicios en la nube con tu clave.",
          "Un modo de reserva con palabras clave y plantillas funciona aunque no haya ningún modelo conectado.",
          "Instalación: desde la terminal, con Python 3.11+ y Node 18+."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en los archivos del repositorio, leídos el 2 de enero de 2027. No se instaló ni ejecutó nada, así que no se valora la calidad de redacción."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar ApplyJin",
        "content": "**Decide qué modelo leerá tu currículum antes de importarlo.**",
        "items": [
          "Uso local: copia `config/llm_config.example.yml` a `config/llm_config.yml`. El [ejemplo](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml) pone Gemini primero; las entradas en la nube solo se omiten mientras no tengan clave.",
          "Respaldo silencioso: si ningún modelo responde, el código pasa a una salida heurística. Comprueba que Ollama está en marcha; el ejemplo da 60 segundos por petición.",
          "Licencia: [CC BY-NC 4.0](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE) permite el uso no comercial con atribución; el uso comercial requiere otra licencia del autor.",
          "Búsqueda y formularios: la búsqueda consulta portales de empleo y el rellenado usa un navegador reforzado contra la detección. Lee antes las condiciones de cada sitio.",
          "Red: sin el acceso con Google configurado no hay inicio de sesión. Mantén el servidor solo en tu equipo."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-applyjin",
        "title": "¿Qué es ApplyJin?",
        "content": [
          "**ApplyJin es un backend en Python (FastAPI) con interfaz web en React, línea de comandos y una extensión opcional de Chrome.** Los datos se guardan en archivos SQLite y ChromaDB.",
          "Lo desarrolla [Shamique Khan](https://github.com/shamiquekhan)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": "**ApplyJin se instala desde el código fuente, así que hace falta una terminal.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Backend",
            "Detalles": "`git clone`, entorno virtual de Python 3.11+, `pip install -e \".[all,dev]\"` y `applyjin serve`"
          },
          {
            "Elemento": "Modelo local",
            "Detalles": "`ollama pull llama3.1` y la entrada de Ollama en `config/llm_config.yml`"
          },
          {
            "Elemento": "Interfaz web",
            "Detalles": "Node 18+, `npm install && npm run dev` en `frontend/`"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[apply-jin.vercel.app](https://apply-jin.vercel.app)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[shamiquekhan/ApplyJin](https://github.com/shamiquekhan/ApplyJin), CC BY-NC 4.0"
          }
        ],
        "note": "Todos los pasos están en el [README](https://github.com/shamiquekhan/ApplyJin). No se encontró una página de política de privacidad."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones salen del repositorio; ninguna se ha probado aquí.**",
        "items": [
          "**Adaptación:** elige experiencias y proyectos del historial maestro y el modelo los edita para el puesto, en una página.",
          "**Comprobaciones:** las [salvaguardas](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md) señalan fechas cambiadas, competencias que faltan y aun así aparecen y nombres nuevos; revisa el texto igualmente.",
          "**Textos:** cartas, notas de LinkedIn, correos de seguimiento y preparación de entrevistas. Los mensajes se guardan en archivos, no se envían.",
          "**Seguimiento:** puntuaciones de encaje, tablero de candidaturas y lectura opcional de respuestas por IMAP.",
          "**Solicitud:** búsqueda de empleo y rellenado de formularios, que se detiene antes del botón de enviar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con solo Ollama configurado, la documentación del proyecto dice que el texto del currículum no sale de tu equipo y que no hay telemetría.** Así lo indica el [archivo de salvaguardas](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md).",
          "Otras funciones usan la red: búsqueda de empleo, clasificación del correo y cualquier modelo en la nube que añadas. El sitio público es una demo y lo que subas allí va a su servidor, no a tu equipo. Un modo de investigación aparte usa un servidor [vLLM](/es/power-local-llm/vllm-explained) local y está marcado como experimental. Para lo básico, consulta [Ollama](/es/power-local-llm/ollama-local-ai-review)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Es la descripción del proyecto. PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
          }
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
          "Diferencia clave"
        ],
        "rows": [
          {
            "App": "[Resume Matcher](/es/power-local-llm/resume-matcher-review)",
            "Plataformas": "Docker, Mac, Windows, Linux",
            "Precio / licencia": "Gratis, Apache-2.0",
            "Diferencia clave": "App web con un comando Docker y modelos locales"
          },
          {
            "App": "[Reactive Resume](/es/power-local-llm/reactive-resume-review)",
            "Plataformas": "Web, iOS, Android",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia clave": "Editor de currículums, también utilizable en línea"
          },
          {
            "App": "[Dossier](/es/power-local-llm/dossier-review)",
            "Plataformas": "Windows, Linux",
            "Precio / licencia": "Gratis, AGPL-3.0",
            "Diferencia clave": "App de búsqueda de empleo con seguimiento"
          }
        ],
        "note": "Elige según la instalación que aceptes y la licencia que encaje con tu uso. Estas herramientas no se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Envía las candidaturas por mí?",
            "a": "No. Según el proyecto, el rellenado se detiene antes de enviar y el clic lo haces tú."
          },
          {
            "q": "¿Qué modelos locales nombra el proyecto?",
            "a": "La configuración de ejemplo usa llama3.1 con Ollama y Qwen3-8B con vLLM. No se indica un mínimo."
          },
          {
            "q": "¿Puedo elegir Ollama en los ajustes web?",
            "a": "La pantalla lo muestra, pero guardar exige escribir una clave; configúralo en el archivo."
          },
          {
            "q": "¿Necesito tarjeta gráfica?",
            "a": "No para el modo heurístico. La velocidad depende de tu instalación de Ollama; el modo vLLM está pensado para GPU con CUDA."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "ApplyJin encaja con quien sabe usar la terminal, quiere el modelo en su equipo y le da un uso no comercial. Deja vacías las claves de la nube y lee cada línea antes de enviar."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/shamiquekhan/ApplyJin), leídos el 2 de enero de 2027.",
          "[Configuración de modelos de ejemplo](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml), leída el 2 de enero de 2027.",
          "[Salvaguardas](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md), leídas el 2 de enero de 2027.",
          "[Notas de seguridad](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/SECURITY.md) y [alcance del producto](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/PRODUCT_SCOPE.md), leídos el 2 de enero de 2027.",
          "[Archivo de licencia](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE), leído el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Resume Matcher](/es/power-local-llm/resume-matcher-review): adaptación de currículums autoalojada.",
          "[Reseña de Reactive Resume](/es/power-local-llm/reactive-resume-review): editor de currículums de código abierto.",
          "[Apps locales de escritura y documentos comparadas](/es/power-local-llm/local-ai-writing-document-apps-compared): la tabla de la categoría.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://github.com/shamiquekhan/ApplyJin",
    "nugget": {
      "angle": "tailoring checked against the user's own career record",
      "fact": "The project's guardrail documentation describes post-hoc checks that flag dates, gap skills and new names in a tailored resume that are not in the base record.",
      "sourceUrl": "https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applyjin-review-hero-fr.webp",
    "title": "ApplyJin : un CV adapté et vérifié sur votre propre parcours",
    "seoTitle": "ApplyJin : adaptez votre CV avec un modèle local",
    "intro": "ApplyJin est un assistant de candidature que vous exécutez depuis le code source : il prépare un CV et une lettre adaptés à chaque offre, avec un modèle local via Ollama ou vLLM, ou un fournisseur cloud. Le code est consultable sous licence CC BY-NC 4.0 (source disponible, pas open source) : l’usage libre est limité au non commercial. Le [dépôt](https://github.com/shamiquekhan/ApplyJin) ne publie aucune version ; son dernier commit date du 5 octobre 2026 et le fichier de projet indique la version 0.1.0. Cette présentation repose sur la documentation, la configuration et le code du dépôt, lus le 2 janvier 2027 ; PromptQuorum n’a ni installé ni testé l’application.",
    "metaDescription": "Présentation d’ApplyJin : assistant de candidature à héberger soi-même, avec Ollama ou un modèle cloud. CV adapté, installation, données et licence.",
    "twitterDescription": "ApplyJin adapte vos CV à partir de votre parcours, avec Ollama sur votre machine si vous le configurez. Vous envoyez vous-même.",
    "audience": "Personnes en recherche d’emploi à l’aise avec Python et le terminal, qui veulent adapter leur CV sur leur ordinateur pour un usage non commercial.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis ApplyJin",
    "targetKeywords": [
      "avis ApplyJin",
      "applyjin",
      "adapter son CV avec une IA locale",
      "applyjin ollama",
      "assistant candidature auto-hébergé",
      "lettre de motivation IA locale",
      "applyjin github"
    ],
    "current_models_mentioned": [
      "Llama 3.1",
      "Qwen3-8B"
    ],
    "current_hardware_mentioned": [
      "CUDA GPU",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**ApplyJin adapte un CV à chaque offre à partir d’un parcours saisi une seule fois, et peut confier la rédaction à un modèle sur votre ordinateur via Ollama.** **Il remplit les formulaires à la demande et, selon le projet, ne clique jamais sur « envoyer ».**",
    "quickAnswerTop": {
      "fr": {
        "question": "ApplyJin peut-il rédiger le CV sans service cloud ?",
        "answer": "Oui, d’après la configuration et le code : activez l’entrée Ollama du fichier et laissez les clés cloud vides. Avec une clé Gemini, Groq ou autre, votre texte peut partir chez ce fournisseur.",
        "bullets": [
          "Un parcours maître, un CV adapté par poste.",
          "Lettres, brouillons de messages et préparation d’entretien.",
          "Source disponible : CC BY-NC 4.0, non commercial.",
          "Backend Python avec console web et ligne de commande."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer ApplyJin",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce qu’ApplyJin ?",
        "anchor": "what-is-applyjin"
      },
      {
        "label": "Obtenir l’application",
        "anchor": "get-it"
      },
      {
        "label": "Fonctionnalités",
        "anchor": "key-features"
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
        "label": "À lire aussi",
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
            "text": "ApplyJin est un outil que vous exécutez vous-même et qui adapte des CV et rédige des lettres à partir de vos données, avec le modèle de votre choix."
          },
          {
            "type": "plain-terms",
            "text": "Vous importez votre CV, ajoutez une offre, relisez le texte et envoyez la candidature vous-même."
          }
        ],
        "items": [
          "Suivi : dernier commit le 5 octobre 2026 ; un développeur, installation depuis le code source.",
          "Modèles : Ollama ou vLLM en local, ou Gemini, Groq et d’autres services cloud avec votre clé.",
          "Un mode de secours par mots-clés et gabarits fonctionne même quand aucun modèle n’est connecté.",
          "Installation : au terminal, avec Python 3.11+ et Node 18+."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après les fichiers du dépôt, lus le 2 janvier 2027. Rien n’a été installé ni exécuté : la qualité rédactionnelle n’est pas évaluée."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer ApplyJin",
        "content": "**Choisissez quel modèle lira votre CV avant de l’importer.**",
        "items": [
          "Usage local : copiez `config/llm_config.example.yml` vers `config/llm_config.yml`. L’[exemple](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml) place Gemini en premier ; les entrées cloud ne sont ignorées que sans clé.",
          "Repli silencieux : si aucun modèle ne répond, le code passe à une sortie heuristique. Vérifiez qu’Ollama tourne ; l’exemple accorde 60 secondes par requête.",
          "Licence : [CC BY-NC 4.0](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE) autorise l’usage non commercial avec attribution ; l’usage commercial exige une licence distincte de l’auteur.",
          "Recherche d’emploi et formulaires : la recherche contacte des sites d’emploi et le remplisseur utilise un navigateur durci contre la détection. Lisez d’abord les conditions de chaque site.",
          "Réseau : sans connexion Google configurée, il n’y a pas d’authentification. Gardez le serveur sur votre machine."
        ],
        "note": "Consulté le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-applyjin",
        "title": "Qu’est-ce qu’ApplyJin ?",
        "content": [
          "**ApplyJin réunit un backend Python (FastAPI), une interface web React, une ligne de commande et une extension Chrome facultative.** Les données sont stockées dans des fichiers SQLite et ChromaDB.",
          "Il est développé par [Shamique Khan](https://github.com/shamiquekhan)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l’application",
        "content": "**ApplyJin s’installe depuis le code source : un terminal est nécessaire.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Backend",
            "Détails": "`git clone`, environnement virtuel Python 3.11+, `pip install -e \".[all,dev]\"`, puis `applyjin serve`"
          },
          {
            "Élément": "Modèle local",
            "Détails": "`ollama pull llama3.1`, puis l’entrée Ollama de `config/llm_config.yml`"
          },
          {
            "Élément": "Interface web",
            "Détails": "Node 18+, `npm install && npm run dev` dans `frontend/`"
          },
          {
            "Élément": "Site web",
            "Détails": "[apply-jin.vercel.app](https://apply-jin.vercel.app)"
          },
          {
            "Élément": "Code source",
            "Détails": "[shamiquekhan/ApplyJin](https://github.com/shamiquekhan/ApplyJin), CC BY-NC 4.0"
          }
        ],
        "note": "Toutes les étapes figurent dans le [README](https://github.com/shamiquekhan/ApplyJin). Aucune page de politique de confidentialité n’a été trouvée."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctionnalités",
        "content": "**Ces fonctions proviennent du dépôt ; aucune n’a été testée ici.**",
        "items": [
          "**Adaptation :** sélectionne expériences et projets du parcours maître et les fait retravailler par le modèle, sur une page.",
          "**Contrôles :** les [garde-fous](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md) signalent les dates modifiées, les compétences absentes qui apparaissent et les noms nouveaux ; relisez quand même.",
          "**Textes :** lettres, notes LinkedIn, relances et préparation d’entretien. Les messages sont enregistrés en fichiers, pas envoyés.",
          "**Suivi :** scores d’adéquation, tableau des candidatures et lecture facultative des réponses par IMAP.",
          "**Candidature :** recherche d’offres et remplissage de formulaires, arrêté avant le bouton d’envoi."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec Ollama seul, la documentation du projet indique que le texte du CV reste sur votre machine et qu’il n’y a aucune télémétrie.** C’est écrit dans le [fichier des garde-fous](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md).",
          "D’autres fonctions utilisent le réseau : recherche d’offres, tri des e-mails et tout modèle cloud ajouté. Le site public est une démo : ce que vous y déposez va sur son serveur, pas sur votre ordinateur. Un mode recherche distinct pointe vers un serveur [vLLM](/fr/power-local-llm/vllm-explained) local et est signalé comme expérimental. Pour les bases, voir [Ollama](/fr/power-local-llm/ollama-local-ai-review)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "C’est la description du projet. PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence clé"
        ],
        "rows": [
          {
            "App": "[Resume Matcher](/fr/power-local-llm/resume-matcher-review)",
            "Plateformes": "Docker, Mac, Windows, Linux",
            "Prix / licence": "Gratuit, Apache-2.0",
            "Différence clé": "Application web, une commande Docker, modèles locaux"
          },
          {
            "App": "[Reactive Resume](/fr/power-local-llm/reactive-resume-review)",
            "Plateformes": "Web, iOS, Android",
            "Prix / licence": "Gratuit, MIT",
            "Différence clé": "Éditeur de CV, aussi utilisable en ligne"
          },
          {
            "App": "[Dossier](/fr/power-local-llm/dossier-review)",
            "Plateformes": "Windows, Linux",
            "Prix / licence": "Gratuit, AGPL-3.0",
            "Différence clé": "Recherche d’emploi avec suivi des candidatures"
          }
        ],
        "note": "Choisissez selon l’installation acceptée et la licence adaptée à votre usage. Ces outils n’ont pas été comparés par des tests."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "L’application envoie-t-elle les candidatures ?",
            "a": "Non. Selon le projet, le remplissage s’arrête avant l’envoi et vous cliquez vous-même."
          },
          {
            "q": "Quels modèles locaux le projet nomme-t-il ?",
            "a": "La configuration d’exemple utilise llama3.1 pour Ollama et Qwen3-8B pour vLLM. Aucun minimum n’est indiqué."
          },
          {
            "q": "Peut-on choisir Ollama dans les réglages web ?",
            "a": "L’écran le liste, mais l’enregistrement exige une clé saisie ; configurez-le dans le fichier."
          },
          {
            "q": "Faut-il une carte graphique ?",
            "a": "Pas pour le mode heuristique. La vitesse dépend de votre installation Ollama ; le mode vLLM vise les GPU CUDA."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "ApplyJin convient aux candidats à l’aise au terminal, qui veulent le modèle sur leur machine pour un usage non commercial. Laissez les clés cloud vides et relisez chaque ligne avant l’envoi."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/shamiquekhan/ApplyJin), consultés le 2 janvier 2027.",
          "[Configuration de modèles d’exemple](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml), consultée le 2 janvier 2027.",
          "[Garde-fous](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md), consultés le 2 janvier 2027.",
          "[Notes de sécurité](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/SECURITY.md) et [périmètre du produit](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/PRODUCT_SCOPE.md), consultés le 2 janvier 2027.",
          "[Fichier de licence](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Resume Matcher](/fr/power-local-llm/resume-matcher-review) : adaptation de CV auto-hébergée.",
          "[Reactive Resume](/fr/power-local-llm/reactive-resume-review) : éditeur de CV open source.",
          "[Applications locales de rédaction et documents comparées](/fr/power-local-llm/local-ai-writing-document-apps-compared) : le tableau de la catégorie.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : le catalogue complet."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://github.com/shamiquekhan/ApplyJin",
    "nugget": {
      "angle": "tailoring checked against the user's own career record",
      "fact": "The project's guardrail documentation describes post-hoc checks that flag dates, gap skills and new names in a tailored resume that are not in the base record.",
      "sourceUrl": "https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applyjin-review-hero-ja.webp",
    "title": "ApplyJinレビュー：自分の経歴と照合する職務経歴書の調整",
    "seoTitle": "ApplyJinレビュー：ローカルAIで職務経歴書を調整",
    "intro": "ApplyJinは、ソースコードから自分で動かす応募支援ツールです。求人ごとに職務経歴書とカバーレターを作成し、OllamaやvLLMによるローカルモデル、またはクラウドの事業者を使えます。コードはCC BY-NC 4.0で公開されているソースアベイラブル（オープンソースではありません）で、無償利用は非商用に限られます。[リポジトリ](https://github.com/shamiquekhan/ApplyJin)にリリースはなく、最終コミットは2026年10月5日、プロジェクトファイルのバージョンは0.1.0です。本記事はリポジトリの文書、設定、コードを2027年1月2日に確認した内容に基づき、PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "ApplyJinは自分で動かす応募支援ツールです。Ollamaやクラウドのモデルに対応。職務経歴書の調整、導入手順、データの流れ、ライセンス条件を公開資料から整理します。",
    "twitterDescription": "ApplyJinは自分の経歴データから職務経歴書を調整。設定すればOllamaで手元のモデルを使えます。送信は自分で行います。",
    "audience": "Pythonとターミナルを扱え、非商用の目的で職務経歴書を自分のPCで調整したい求職者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ApplyJin レビュー",
    "targetKeywords": [
      "ApplyJin レビュー",
      "applyjin",
      "職務経歴書 ローカルAI",
      "applyjin ollama",
      "応募支援ツール セルフホスト",
      "カバーレター ローカルLLM",
      "applyjin github"
    ],
    "current_models_mentioned": [
      "Llama 3.1",
      "Qwen3-8B"
    ],
    "current_hardware_mentioned": [
      "CUDA GPU",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**ApplyJinは、一度登録した経歴データから求人ごとの職務経歴書を調整し、Ollama経由で手元のPCのモデルに文章を任せることもできます。** **指示すればフォームに入力しますが、プロジェクトの説明では送信ボタンは押しません。**",
    "quickAnswerTop": {
      "ja": {
        "question": "クラウドを使わずに職務経歴書を作れますか？",
        "answer": "設定とコードによれば可能です。設定ファイルのOllamaの項目を使い、クラウドのキーは空にします。GeminiやGroqなどのキーを設定すると、文章がその事業者に送られることがあります。",
        "bullets": [
          "経歴データは一つ、求人ごとに調整版を作成。",
          "カバーレター、連絡文の下書き、面接対策。",
          "ソースアベイラブル：CC BY-NC 4.0、非商用。",
          "Pythonのバックエンドに、ブラウザ画面とコマンドライン。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "簡潔な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "ApplyJinを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "ApplyJinとは",
        "anchor": "what-is-applyjin"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "機能",
        "anchor": "key-features"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "競合と代替ツール",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ApplyJinは、自分の経歴データと設定した言語モデルで職務経歴書を調整し、カバーレターを下書きする自己運用ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "職務経歴書を取り込み、求人内容を追加し、文章を確認して、応募は自分で送ります。"
          }
        ],
        "items": [
          "保守状況：最終コミットは2026年10月5日。開発者一人が公開し、ソースコードから導入します。",
          "モデル：OllamaやvLLMでローカル、またはキーを使ってGemini、Groqなどのクラウド。",
          "モデルを接続していないときも、キーワード照合とひな形による代替モードが動きます。",
          "導入：ターミナルから、Python 3.11以上とNode 18以上で行います。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月2日に確認したリポジトリのファイルに基づきます。インストールも実行もしていないため、文章の質は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "ApplyJinを導入する前に",
        "content": "**取り込む前に、どのモデルに職務経歴書を読ませるかを決めてください。**",
        "items": [
          "ローカル利用：`config/llm_config.example.yml`を`config/llm_config.yml`にコピーします。[サンプル](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml)はGeminiが先頭で、クラウドの項目はキーがない間だけ省かれます。",
          "自動の切り替え：どのモデルも応答しないと、簡易的なルール処理の出力に切り替わります。Ollamaの起動を確認してください。サンプルの待ち時間は1リクエスト60秒です。",
          "ライセンス：[CC BY-NC 4.0](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE)は表示を条件に非商用利用を認めます。商用利用には作者の別ライセンスが必要です。",
          "求人検索とフォーム入力：検索は求人サイトに接続し、入力機能は検出対策を施したブラウザを使います。各サイトの利用規約を先に確認してください。",
          "ネットワーク：Googleログインを設定しない限り認証はありません。サーバーは自分のPC内にとどめてください。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-applyjin",
        "title": "ApplyJinとは",
        "content": [
          "**ApplyJinはPython（FastAPI）のバックエンド、Reactのウェブ画面、コマンドライン、任意のChrome拡張で構成されます。** データはSQLiteとChromaDBのファイルに保存されます。",
          "開発者は[Shamique Khan](https://github.com/shamiquekhan)氏です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**ApplyJinはソースコードから導入するため、ターミナルが必要です。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "バックエンド",
            "内容": "`git clone`、Python 3.11以上の仮想環境、`pip install -e \".[all,dev]\"`、`applyjin serve`"
          },
          {
            "項目": "ローカルモデル",
            "内容": "`ollama pull llama3.1`の後、`config/llm_config.yml`のOllama項目を使用"
          },
          {
            "項目": "ウェブ画面",
            "内容": "Node 18以上、`frontend/`で`npm install && npm run dev`"
          },
          {
            "項目": "公式サイト",
            "内容": "[apply-jin.vercel.app](https://apply-jin.vercel.app)"
          },
          {
            "項目": "ソースコード",
            "内容": "[shamiquekhan/ApplyJin](https://github.com/shamiquekhan/ApplyJin)、CC BY-NC 4.0"
          }
        ],
        "note": "全手順は[README](https://github.com/shamiquekhan/ApplyJin)にあります。プライバシーポリシーのページは見つかりませんでした。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": "**以下の機能はリポジトリの記載に基づき、当サイトでは試していません。**",
        "items": [
          "**調整：** 経歴データから職歴とプロジェクトを選び、モデルが求人向けに編集して1ページにまとめます。",
          "**確認：** [ガードレール](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md)は、変わった日付、持っていないのに現れたスキル、新しい固有名詞を指摘します。それでも本文は読んでください。",
          "**文章：** カバーレター、LinkedInの挨拶文、フォローアップのメール、面接対策。連絡文はファイルに保存され、送信されません。",
          "**管理：** 適合度のスコア、応募の進捗ボード、任意でIMAPによる返信の読み取り。",
          "**応募：** 求人検索とフォーム入力。送信ボタンの手前で止まります。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**Ollamaだけを設定した場合、職務経歴書の本文はPC内にとどまり、テレメトリもないとプロジェクトの文書は説明しています。** [ガードレールの文書](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md)に記載があります。",
          "ほかの機能は通信します。求人検索、メールの仕分け、追加したクラウドのモデルです。公開サイトはデモで、そこにアップロードした内容は自分のPCではなくそのサーバーに送られます。別の研究モードはローカルの[vLLM](/ja/power-local-llm/vllm-explained)サーバーを使い、実験的とされています。基本は[Ollama](/ja/power-local-llm/ollama-local-ai-review)をご覧ください。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはプロジェクトの説明です。PromptQuorumは通信内容もコードも監査していません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "料金 / ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Resume Matcher](/ja/power-local-llm/resume-matcher-review)",
            "対応環境": "Docker, Mac, Windows, Linux",
            "料金 / ライセンス": "無料, Apache-2.0",
            "主な違い": "Dockerコマンド一つ、ローカルモデル対応のウェブアプリ"
          },
          {
            "アプリ": "[Reactive Resume](/ja/power-local-llm/reactive-resume-review)",
            "対応環境": "Web, iOS, Android",
            "料金 / ライセンス": "無料, MIT",
            "主な違い": "専用エディタを持ち、オンラインでも使える"
          },
          {
            "アプリ": "[Dossier](/ja/power-local-llm/dossier-review)",
            "対応環境": "Windows, Linux",
            "料金 / ライセンス": "無料, AGPL-3.0",
            "主な違い": "応募管理もできる求職アプリ"
          }
        ],
        "note": "導入の手間と、用途に合うライセンスで選んでください。各ツールの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "応募を自動で送信しますか？",
            "a": "いいえ。プロジェクトの説明では、入力は送信前に止まり、クリックは利用者が行います。"
          },
          {
            "q": "プロジェクトが挙げるローカルモデルは？",
            "a": "サンプル設定はOllamaにllama3.1、vLLMにQwen3-8Bです。最低条件も日本語の品質も記載はなく、調整の指示は英語の見出し（Experience、Skillsなど）を使います。"
          },
          {
            "q": "ウェブの設定画面でOllamaを選べますか？",
            "a": "画面には表示されますが、保存にはキー入力が必要なため、設定ファイルで指定してください。"
          },
          {
            "q": "グラフィックボードは必要ですか？",
            "a": "簡易モードには不要です。速度はOllamaの環境次第で、vLLMモードはCUDA対応GPU向けです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "ApplyJinは、ターミナルを扱え、モデルを手元のPCに置き、非商用で使う求職者に向いています。クラウドのキーは空にし、送る前に全行を読んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/shamiquekhan/ApplyJin)、2027年1月2日確認。",
          "[モデル設定のサンプル](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml)、2027年1月2日確認。",
          "[ガードレール](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md)、2027年1月2日確認。",
          "[セキュリティ文書](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/SECURITY.md)と[製品の範囲](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/PRODUCT_SCOPE.md)、2027年1月2日確認。",
          "[ライセンスファイル](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE)、2027年1月2日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Resume Matcherレビュー](/ja/power-local-llm/resume-matcher-review)：セルフホストの職務経歴書調整。",
          "[Reactive Resumeレビュー](/ja/power-local-llm/reactive-resume-review)：オープンソースの作成ツール。",
          "[ローカル文章・文書アプリの比較](/ja/power-local-llm/local-ai-writing-document-apps-compared)：分野の比較表。",
          "[ローカルAIソフトウェア一覧](/ja/directory)：全カタログ。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://github.com/shamiquekhan/ApplyJin",
    "nugget": {
      "angle": "tailoring checked against the user's own career record",
      "fact": "The project's guardrail documentation describes post-hoc checks that flag dates, gap skills and new names in a tailored resume that are not in the base record.",
      "sourceUrl": "https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applyjin-review-hero-pt.webp",
    "title": "ApplyJin: currículo sob medida, conferido com o seu histórico",
    "seoTitle": "ApplyJin: adapte o currículo com um modelo local",
    "intro": "O ApplyJin é um assistente de candidaturas que você executa a partir do código-fonte e que prepara currículo e carta para cada vaga, com um modelo local via Ollama ou vLLM, ou com um provedor na nuvem. O código está disponível sob CC BY-NC 4.0 (código visível, não é open source), portanto o uso gratuito se limita a fins não comerciais. O [repositório](https://github.com/shamiquekhan/ApplyJin) não tem versões publicadas; o último commit é de 5 de outubro de 2026 e o arquivo do projeto indica a versão 0.1.0. Esta análise se baseia na documentação, na configuração e no código do repositório, lidos em 2 de janeiro de 2027; o PromptQuorum não instalou nem testou o aplicativo.",
    "metaDescription": "Análise do ApplyJin: assistente de candidaturas que você mesmo executa, com Ollama ou modelo na nuvem. Currículo adaptado, instalação, dados e licença.",
    "twitterDescription": "O ApplyJin adapta currículos a partir do seu histórico, com Ollama no seu computador se você configurar. O envio é seu.",
    "audience": "Quem procura emprego, se vira com Python e terminal e quer adaptar o currículo no próprio computador para uso não comercial.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise ApplyJin",
    "targetKeywords": [
      "análise ApplyJin",
      "applyjin",
      "adaptar currículo com IA local",
      "applyjin ollama",
      "assistente de candidatura auto-hospedado",
      "carta de apresentação IA local",
      "applyjin github"
    ],
    "current_models_mentioned": [
      "Llama 3.1",
      "Qwen3-8B"
    ],
    "current_hardware_mentioned": [
      "CUDA GPU",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**O ApplyJin adapta o currículo a cada vaga a partir de um histórico que você cadastra uma vez e pode deixar a redação com um modelo no seu computador, via Ollama.** **Ele preenche formulários se você pedir e, segundo o projeto, nunca clica em enviar.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O ApplyJin consegue escrever o currículo sem serviço na nuvem?",
        "answer": "Sim, pela configuração e pelo código: use a entrada do Ollama no arquivo e deixe vazias as chaves de nuvem. Com uma chave do Gemini, Groq ou outro serviço, seu texto pode ir para esse provedor.",
        "bullets": [
          "Um histórico mestre, um currículo adaptado por vaga.",
          "Cartas, rascunhos de mensagens e preparação para entrevistas.",
          "Código visível: CC BY-NC 4.0, uso não comercial.",
          "Backend em Python com console web e linha de comando."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o ApplyJin",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o ApplyJin?",
        "anchor": "what-is-applyjin"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos",
        "anchor": "key-features"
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
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O ApplyJin é uma ferramenta que você mesmo executa e que adapta currículos e redige cartas com os seus dados e o modelo que você configurar."
          },
          {
            "type": "plain-terms",
            "text": "Você importa o currículo, adiciona a vaga, revisa o texto e envia a candidatura."
          }
        ],
        "items": [
          "Manutenção: último commit em 5 de outubro de 2026; um desenvolvedor, instalação a partir do código-fonte.",
          "Modelos: Ollama ou vLLM localmente, ou Gemini, Groq e outros serviços na nuvem com a sua chave.",
          "Um modo de reserva com palavras-chave e textos prontos funciona mesmo quando nenhum modelo está conectado.",
          "Instalação: pelo terminal, com Python 3.11+ e Node 18+."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado nos arquivos do repositório, lidos em 2 de janeiro de 2027. Nada foi instalado ou executado, então a qualidade da redação não é avaliada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o ApplyJin",
        "content": "**Decida qual modelo vai ler o seu currículo antes de importá-lo.**",
        "items": [
          "Uso local: copie `config/llm_config.example.yml` para `config/llm_config.yml`. O [exemplo](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml) coloca o Gemini primeiro; entradas de nuvem só são ignoradas enquanto não têm chave.",
          "Fallback silencioso: se nenhum modelo responder, o código passa à saída heurística. Confira se o Ollama está rodando; o exemplo dá 60 segundos por solicitação.",
          "Licença: [CC BY-NC 4.0](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE) permite uso não comercial com atribuição; uso comercial exige outra licença do autor.",
          "Busca e formulários: a busca consulta sites de vagas e o preenchimento usa um navegador reforçado contra detecção. Leia antes os termos de cada site.",
          "Rede: sem o login do Google configurado não há autenticação. Mantenha o servidor apenas no seu computador."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-applyjin",
        "title": "O que é o ApplyJin?",
        "content": [
          "**O ApplyJin é um backend em Python (FastAPI) com interface web em React, linha de comando e uma extensão opcional do Chrome.** Os dados ficam em arquivos SQLite e ChromaDB.",
          "É desenvolvido por [Shamique Khan](https://github.com/shamiquekhan)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**O ApplyJin é instalado a partir do código-fonte, então é preciso usar o terminal.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Backend",
            "Detalhes": "`git clone`, ambiente virtual Python 3.11+, `pip install -e \".[all,dev]\"` e `applyjin serve`"
          },
          {
            "Item": "Modelo local",
            "Detalhes": "`ollama pull llama3.1` e a entrada do Ollama em `config/llm_config.yml`"
          },
          {
            "Item": "Interface web",
            "Detalhes": "Node 18+, `npm install && npm run dev` em `frontend/`"
          },
          {
            "Item": "Site",
            "Detalhes": "[apply-jin.vercel.app](https://apply-jin.vercel.app)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[shamiquekhan/ApplyJin](https://github.com/shamiquekhan/ApplyJin), CC BY-NC 4.0"
          }
        ],
        "note": "Todos os passos estão no [README](https://github.com/shamiquekhan/ApplyJin). Não foi encontrada uma página de política de privacidade."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estas funções vêm do repositório; nenhuma foi testada aqui.**",
        "items": [
          "**Adaptação:** escolhe experiências e projetos do histórico mestre e o modelo os edita para a vaga, em uma página.",
          "**Verificações:** as [salvaguardas](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md) sinalizam datas alteradas, competências ausentes que mesmo assim aparecem e nomes novos; revise o texto de qualquer forma.",
          "**Textos:** cartas, notas no LinkedIn, e-mails de acompanhamento e preparação para entrevistas. As mensagens são salvas em arquivos, não enviadas.",
          "**Acompanhamento:** pontuações de aderência, quadro de candidaturas e leitura opcional das respostas por IMAP.",
          "**Candidatura:** busca de vagas e preenchimento de formulários, que para antes do botão de enviar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Com apenas o Ollama configurado, a documentação do projeto diz que o texto do currículo fica no seu computador e que não há telemetria.** Isso consta no [arquivo de salvaguardas](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md).",
          "Outras funções usam a rede: busca de vagas, triagem de e-mail e qualquer modelo de nuvem que você adicionar. O site público é uma demonstração, e o que você enviar lá vai para o servidor dele, não para o seu computador. Um modo de pesquisa separado usa um servidor [vLLM](/pt/power-local-llm/vllm-explained) local e é marcado como experimental. Para o básico, veja [Ollama](/pt/power-local-llm/ollama-local-ai-review)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta é a descrição do projeto. O PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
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
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[Resume Matcher](/pt/power-local-llm/resume-matcher-review)",
            "Plataformas": "Docker, Mac, Windows, Linux",
            "Preço / licença": "Grátis, Apache-2.0",
            "Principal diferença": "App web com um comando Docker e modelos locais"
          },
          {
            "App": "[Reactive Resume](/pt/power-local-llm/reactive-resume-review)",
            "Plataformas": "Web, iOS, Android",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "Editor de currículos, também utilizável online"
          },
          {
            "App": "[Dossier](/pt/power-local-llm/dossier-review)",
            "Plataformas": "Windows, Linux",
            "Preço / licença": "Grátis, AGPL-3.0",
            "Principal diferença": "App de busca de emprego com acompanhamento"
          }
        ],
        "note": "Escolha pela instalação que você aceita e pela licença adequada ao seu uso. Estas ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Ele envia as candidaturas por mim?",
            "a": "Não. Segundo o projeto, o preenchimento para antes do envio e o clique é seu."
          },
          {
            "q": "Quais modelos locais o projeto cita?",
            "a": "A configuração de exemplo usa llama3.1 no Ollama e Qwen3-8B no vLLM. Nenhum mínimo é informado."
          },
          {
            "q": "Posso escolher o Ollama nas configurações web?",
            "a": "A tela lista o Ollama, mas salvar exige digitar uma chave; configure no arquivo."
          },
          {
            "q": "Preciso de placa de vídeo?",
            "a": "Não para o modo heurístico. A velocidade depende da sua instalação do Ollama; o modo vLLM é voltado a GPUs CUDA."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O ApplyJin serve para quem sabe usar o terminal, quer o modelo no próprio computador e o usa sem fins comerciais. Deixe as chaves de nuvem vazias e leia cada linha antes de enviar."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/shamiquekhan/ApplyJin), lidos em 2 de janeiro de 2027.",
          "[Configuração de modelos de exemplo](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml), lida em 2 de janeiro de 2027.",
          "[Salvaguardas](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md), lidas em 2 de janeiro de 2027.",
          "[Notas de segurança](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/SECURITY.md) e [escopo do produto](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/PRODUCT_SCOPE.md), lidos em 2 de janeiro de 2027.",
          "[Arquivo de licença](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE), lido em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Resume Matcher](/pt/power-local-llm/resume-matcher-review): adaptação de currículo auto-hospedada.",
          "[Análise do Reactive Resume](/pt/power-local-llm/reactive-resume-review): editor de currículos open source.",
          "[Apps locais de escrita e documentos comparados](/pt/power-local-llm/local-ai-writing-document-apps-compared): a tabela da categoria.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://github.com/shamiquekhan/ApplyJin",
    "nugget": {
      "angle": "tailoring checked against the user's own career record",
      "fact": "The project's guardrail documentation describes post-hoc checks that flag dates, gap skills and new names in a tailored resume that are not in the base record.",
      "sourceUrl": "https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applyjin-review-hero-ar.webp",
    "title": "مراجعة ApplyJin: سيرة مخصصة لكل وظيفة تُقارن بسجلك الفعلي",
    "seoTitle": "مراجعة ApplyJin: خصّص سيرتك الذاتية بنموذج لغوي محلي",
    "intro": "ApplyJin مساعد لطلبات التوظيف تشغّله من الشيفرة المصدرية، ويعدّ سيرة ذاتية وخطاب تقديم لكل إعلان، بنموذج محلي عبر Ollama أو vLLM أو عبر مزود سحابي. الشيفرة متاحة للاطلاع بترخيص CC BY-NC 4.0 (ليست مفتوحة المصدر)، فالاستخدام المجاني مقصور على الأغراض غير التجارية. لا توجد إصدارات منشورة في [المستودع](https://github.com/shamiquekhan/ApplyJin)، وآخر تعديل فيه بتاريخ 5 أكتوبر 2026، وملف المشروع يذكر الإصدار 0.1.0. تستند هذه المراجعة إلى وثائق المستودع وإعداداته وشيفرته المقروءة في 2 يناير 2027، ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "ApplyJin مساعد طلبات توظيف تشغّله بنفسك مع Ollama أو نموذج سحابي: تخصيص السيرة وخطوات التثبيت وتدفق البيانات وشروط الترخيص.",
    "twitterDescription": "يخصّص ApplyJin السيرة من سجلك المهني، ومع Ollama على جهازك إن ضبطته. أنت من يضغط زر الإرسال.",
    "audience": "الباحثون عن عمل المتمكنون من Python وسطر الأوامر، الراغبون في تخصيص سيرهم على أجهزتهم لاستخدام غير تجاري.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة ApplyJin",
    "targetKeywords": [
      "مراجعة ApplyJin",
      "applyjin",
      "تخصيص السيرة الذاتية بذكاء محلي",
      "applyjin ollama",
      "مساعد توظيف ذاتي الاستضافة",
      "خطاب تقديم بنموذج محلي",
      "applyjin github"
    ],
    "current_models_mentioned": [
      "Llama 3.1",
      "Qwen3-8B"
    ],
    "current_hardware_mentioned": [
      "CUDA GPU",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**يخصّص ApplyJin سيرة ذاتية لكل إعلان من سجل مهني تُدخله مرة واحدة، ويمكنه إسناد الكتابة إلى نموذج على جهازك عبر Ollama.** **يملأ النماذج إن طلبت، ووفق المشروع لا يضغط زر الإرسال أبداً.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع ApplyJin كتابة السيرة دون خدمة سحابية؟",
        "answer": "نعم وفق الإعدادات والشيفرة: استخدم مدخل Ollama في ملف الإعداد واترك المفاتيح السحابية فارغة. وإذا ضبطت مفتاح Gemini أو Groq أو غيرهما فقد يُرسل نصك إلى ذلك المزود.",
        "bullets": [
          "سجل مهني واحد، وسيرة مخصصة لكل وظيفة.",
          "خطابات ومسودات رسائل وتحضير للمقابلات.",
          "شيفرة متاحة للاطلاع: CC BY-NC 4.0 لغير التجاري.",
          "خلفية Python مع واجهة ويب وسطر أوامر."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت ApplyJin",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو ApplyJin؟",
        "anchor": "what-is-applyjin"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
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
            "text": "ApplyJin أداة تشغّلها بنفسك تخصّص السير وتصوغ خطابات التقديم من بياناتك بنموذج لغوي تضبطه."
          },
          {
            "type": "plain-terms",
            "text": "تستورد سيرتك، وتضيف وصف الوظيفة، وتراجع النص، ثم ترسل الطلب بنفسك."
          }
        ],
        "items": [
          "الصيانة: آخر تعديل في 5 أكتوبر 2026؛ مطور واحد، والتثبيت من الشيفرة المصدرية.",
          "النماذج: Ollama أو vLLM محلياً، أو Gemini وGroq وخدمات سحابية أخرى بمفتاحك.",
          "يعمل وضع احتياطي بمطابقة الكلمات المفتاحية والقوالب حتى عند عدم ربط أي نموذج.",
          "التثبيت: عبر سطر الأوامر، مع Python 3.11+ وNode 18+."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استناداً إلى ملفات المستودع المقروءة في 2 يناير 2027. لم يُثبَّت شيء ولم يُشغَّل، لذا لا تقييم لجودة الكتابة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت ApplyJin",
        "content": "**قرّر أي نموذج سيقرأ سيرتك قبل استيرادها.**",
        "items": [
          "الاستخدام المحلي: انسخ `config/llm_config.example.yml` إلى `config/llm_config.yml`. يضع [المثال](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml) خدمة Gemini أولاً، ولا تُتخطى المداخل السحابية إلا إذا خلت من مفتاح.",
          "التراجع الصامت: إن لم يستجب أي نموذج تنتقل الشيفرة إلى ناتج قائم على القواعد. تأكد من تشغيل Ollama؛ ويمنح المثال 60 ثانية لكل طلب.",
          "الترخيص: يسمح [CC BY-NC 4.0](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE) بالاستخدام غير التجاري مع نسبة العمل لصاحبه، ويتطلب التجاري ترخيصاً منفصلاً من المؤلف.",
          "البحث وملء النماذج: البحث يتصل بمواقع الوظائف، وأداة الملء تستخدم متصفحاً مقوّى ضد الكشف. اقرأ شروط كل موقع أولاً.",
          "الشبكة: لا يوجد تسجيل دخول ما لم يُضبط دخول Google. أبقِ الخادم على جهازك فقط."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-applyjin",
        "title": "ما هو ApplyJin؟",
        "content": [
          "**يتكون ApplyJin من خلفية بلغة Python (FastAPI) وواجهة ويب React وسطر أوامر وإضافة Chrome اختيارية.** وتُحفظ البيانات في ملفات SQLite وChromaDB.",
          "يطوره [Shamique Khan](https://github.com/shamiquekhan)."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**يُثبَّت ApplyJin من الشيفرة المصدرية، لذا تحتاج إلى سطر الأوامر.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "الخلفية",
            "التفاصيل": "`git clone` ثم بيئة Python 3.11+ ثم `pip install -e \".[all,dev]\"` ثم `applyjin serve`"
          },
          {
            "البند": "النموذج المحلي",
            "التفاصيل": "`ollama pull llama3.1` ثم مدخل Ollama في `config/llm_config.yml`"
          },
          {
            "البند": "واجهة الويب",
            "التفاصيل": "Node 18+ ثم `npm install && npm run dev` داخل `frontend/`"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[apply-jin.vercel.app](https://apply-jin.vercel.app)"
          },
          {
            "البند": "الشيفرة",
            "التفاصيل": "[shamiquekhan/ApplyJin](https://github.com/shamiquekhan/ApplyJin)، CC BY-NC 4.0"
          }
        ],
        "note": "الخطوات كاملة في [ملف README](https://github.com/shamiquekhan/ApplyJin). لم يُعثر على صفحة سياسة خصوصية."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الوظائف مأخوذة من المستودع، ولم يُختبر أي منها هنا.**",
        "items": [
          "**التخصيص:** يختار الخبرات والمشاريع من السجل ويعيد النموذج صياغتها للوظيفة في صفحة واحدة.",
          "**الفحوص:** تشير [الضوابط](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md) إلى التواريخ المتغيرة والمهارات الغائبة التي ظهرت والأسماء الجديدة، ومع ذلك راجع النص.",
          "**النصوص:** خطابات تقديم ورسائل LinkedIn ورسائل متابعة وتحضير للمقابلات. تُحفظ الرسائل في ملفات ولا تُرسل.",
          "**المتابعة:** درجات ملاءمة ولوحة للطلبات وقراءة اختيارية للردود عبر IMAP.",
          "**التقديم:** بحث عن الوظائف وملء النماذج مع التوقف قبل زر الإرسال."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تقول وثائق المشروع إن نص السيرة يبقى على جهازك دون قياس عن بعد عند ضبط Ollama وحده.** ورد ذلك في [ملف الضوابط](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md).",
          "تستخدم وظائف أخرى الشبكة: البحث عن الوظائف وفرز البريد وأي نموذج سحابي تضيفه. والموقع العام نسخة تجريبية، فما ترفعه هناك يذهب إلى خادمه لا إلى جهازك. وهناك وضع بحثي منفصل يستخدم خادم [vLLM](/ar/power-local-llm/vllm-explained) محلياً وموصوف بأنه تجريبي. للأساسيات راجع [Ollama](/ar/power-local-llm/ollama-local-ai-review)."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا وصف المشروع. لم تفحص PromptQuorum حركة الشبكة ولم تدقق الشيفرة."
          }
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
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Resume Matcher](/ar/power-local-llm/resume-matcher-review)",
            "المنصات": "Docker, Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني, Apache-2.0",
            "الفرق الرئيسي": "تطبيق ويب بأمر Docker واحد ونماذج محلية"
          },
          {
            "التطبيق": "[Reactive Resume](/ar/power-local-llm/reactive-resume-review)",
            "المنصات": "Web, iOS, Android",
            "السعر / الترخيص": "مجاني, MIT",
            "الفرق الرئيسي": "محرر سير ذاتية قابل للاستخدام عبر الإنترنت"
          },
          {
            "التطبيق": "[Dossier](/ar/power-local-llm/dossier-review)",
            "المنصات": "Windows, Linux",
            "السعر / الترخيص": "مجاني, AGPL-3.0",
            "الفرق الرئيسي": "تطبيق بحث عن عمل يتتبع الطلبات"
          }
        ],
        "note": "اختر حسب مقدار الإعداد المقبول والترخيص المناسب لاستخدامك. لم تُختبر هذه الأدوات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يرسل الطلبات نيابة عني؟",
            "a": "لا. وفق المشروع تتوقف أداة الملء قبل الإرسال وتضغط أنت الزر."
          },
          {
            "q": "ما النماذج المحلية التي يذكرها المشروع؟",
            "a": "يستخدم الإعداد المثالي llama3.1 مع Ollama وQwen3-8B مع vLLM. ولا يُذكر حد أدنى."
          },
          {
            "q": "هل أختار Ollama من إعدادات الويب؟",
            "a": "تعرضه الشاشة لكن الحفظ يتطلب إدخال مفتاح، فاضبطه في ملف الإعداد."
          },
          {
            "q": "هل أحتاج إلى بطاقة رسوميات؟",
            "a": "ليس لوضع القواعد. السرعة تعتمد على إعداد Ollama لديك، ووضع vLLM مخصص لمعالجات CUDA."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب ApplyJin من يعمل في سطر الأوامر ويريد النموذج على جهازه ويستخدمه لغير التجارة. اترك المفاتيح السحابية فارغة واقرأ كل سطر قبل الإرسال."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/shamiquekhan/ApplyJin)، قُرئا في 2 يناير 2027.",
          "[مثال إعداد النماذج](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml)، قُرئ في 2 يناير 2027.",
          "[الضوابط](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md)، قُرئت في 2 يناير 2027.",
          "[ملاحظات الأمان](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/SECURITY.md) و[نطاق المنتج](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/PRODUCT_SCOPE.md)، قُرئا في 2 يناير 2027.",
          "[ملف الترخيص](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE)، قُرئ في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Resume Matcher](/ar/power-local-llm/resume-matcher-review): تخصيص سيرة ذاتي الاستضافة.",
          "[مراجعة Reactive Resume](/ar/power-local-llm/reactive-resume-review): منشئ سير مفتوح المصدر.",
          "[مقارنة تطبيقات الكتابة والمستندات المحلية](/ar/power-local-llm/local-ai-writing-document-apps-compared): جدول الفئة.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://github.com/shamiquekhan/ApplyJin",
    "nugget": {
      "angle": "tailoring checked against the user's own career record",
      "fact": "The project's guardrail documentation describes post-hoc checks that flag dates, gap skills and new names in a tailored resume that are not in the base record.",
      "sourceUrl": "https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applyjin-review-hero-zh.webp",
    "title": "ApplyJin 评测：对照个人经历核对的简历定制工具",
    "seoTitle": "ApplyJin 评测：用本地模型为每个职位定制简历",
    "intro": "ApplyJin 是一款需从源码自行运行的求职助手，可针对每个招聘启事生成定制简历和求职信，支持通过 Ollama 或 vLLM 使用本地模型，也可使用云端服务商。代码以 CC BY-NC 4.0 公开（源码可见，并非开源），免费使用仅限非商业用途。[代码仓库](https://github.com/shamiquekhan/ApplyJin)没有发布版本，最后一次提交为 2026年10月5日，项目文件标注版本 0.1.0。本文依据 2027年1月2日阅读的仓库文档、配置和代码，PromptQuorum 未安装也未测试该应用。",
    "metaDescription": "ApplyJin 是需自行运行的求职助手，支持 Ollama 本地模型或云端模型。本文依据公开资料介绍简历定制功能、安装步骤、数据流向和非商业许可条款。",
    "twitterDescription": "ApplyJin 用你自己的经历数据定制简历，配置后可在本机用 Ollama。投递按钮由你自己点。",
    "audience": "熟悉 Python 和命令行、希望在自己电脑上为非商业用途定制简历的求职者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ApplyJin 评测",
    "targetKeywords": [
      "ApplyJin 评测",
      "applyjin",
      "本地AI定制简历",
      "applyjin ollama",
      "求职助手 自托管",
      "本地模型写求职信",
      "applyjin github"
    ],
    "current_models_mentioned": [
      "Llama 3.1",
      "Qwen3-8B"
    ],
    "current_hardware_mentioned": [
      "CUDA GPU",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**ApplyJin 根据一次录入的经历数据为每个职位定制简历，并可通过 Ollama 让本机模型完成写作。** **它可按要求填写申请表，据项目说明从不点击提交按钮。**",
    "quickAnswerTop": {
      "zh": {
        "question": "不用云服务，ApplyJin 能写简历吗？",
        "answer": "依据配置文件和代码可以：使用配置中的 Ollama 条目，云端密钥留空。若设置了 Gemini、Groq 等密钥，你的文本可能发送给相应服务商。",
        "bullets": [
          "一份总经历数据，每个职位一版定制简历。",
          "求职信、联络草稿和面试准备。",
          "源码可见：CC BY-NC 4.0，仅限非商业。",
          "Python 后端，附网页控制台和命令行。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 ApplyJin 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 ApplyJin？",
        "anchor": "what-is-applyjin"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "同类与替代工具",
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ApplyJin 是自行运行的工具，用你的经历数据和你配置的语言模型定制简历、起草求职信。"
          },
          {
            "type": "plain-terms",
            "text": "导入简历，添加职位描述，检查生成内容，再自己投递。"
          }
        ],
        "items": [
          "维护情况：最后提交于 2026年10月5日；由一名开发者维护，从源码安装。",
          "模型：本地用 Ollama 或 vLLM，或用自己的密钥连接 Gemini、Groq 等云服务。",
          "即使未连接模型，关键词匹配和模板的备用模式也能运行。",
          "安装：通过命令行，配合 Python 3.11+ 和 Node 18+。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027年1月2日阅读的仓库文件。未安装、未运行，因此不评价写作质量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 ApplyJin 之前",
        "content": "**导入简历前，先决定让哪个模型读取它。**",
        "items": [
          "本地使用：将 `config/llm_config.example.yml` 复制为 `config/llm_config.yml`。[示例配置](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml)把 Gemini 排在首位，云端条目只有在没有密钥时才会跳过。",
          "静默回退：若没有模型响应，代码改为输出规则式结果。请确认 Ollama 正在运行；示例中每次请求超时为 60 秒。",
          "许可：[CC BY-NC 4.0](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE) 允许署名后非商业使用；商业使用需向作者另行取得许可。",
          "职位搜索与填表：搜索会访问招聘网站，填表功能使用经过反检测加固的浏览器。使用前请阅读各网站条款。",
          "网络：未配置 Google 登录时没有身份验证，请让服务只在本机运行。"
        ],
        "note": "2027年1月2日阅读。"
      },
      "overview": {
        "id": "what-is-applyjin",
        "title": "什么是 ApplyJin？",
        "content": [
          "**ApplyJin 由 Python（FastAPI）后端、React 网页界面、命令行和可选的 Chrome 扩展组成。** 数据保存在 SQLite 和 ChromaDB 文件中。",
          "开发者为 [Shamique Khan](https://github.com/shamiquekhan)。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**ApplyJin 需从源码安装，因此要用命令行。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "后端",
            "说明": "`git clone`，建立 Python 3.11+ 虚拟环境，`pip install -e \".[all,dev]\"`，再运行 `applyjin serve`"
          },
          {
            "项目": "本地模型",
            "说明": "`ollama pull llama3.1`，再启用 `config/llm_config.yml` 中的 Ollama 条目"
          },
          {
            "项目": "网页界面",
            "说明": "Node 18+，在 `frontend/` 中运行 `npm install && npm run dev`"
          },
          {
            "项目": "网站",
            "说明": "[apply-jin.vercel.app](https://apply-jin.vercel.app)"
          },
          {
            "项目": "源码",
            "说明": "[shamiquekhan/ApplyJin](https://github.com/shamiquekhan/ApplyJin)，CC BY-NC 4.0"
          }
        ],
        "note": "完整步骤见 [README](https://github.com/shamiquekhan/ApplyJin)。未找到隐私政策页面。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自代码仓库的说明，本站未做测试。**",
        "items": [
          "**定制：** 从总经历数据中挑选经历和项目，由模型针对职位改写为一页简历。",
          "**核对：** [防护规则](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md)会标记改动的日期、本不具备却出现的技能和新出现的名称；仍请自行通读。",
          "**文书：** 求职信、LinkedIn 留言、跟进邮件和面试准备。联络文字只保存为文件，不会发送。",
          "**跟踪：** 匹配评分、申请看板，可选通过 IMAP 读取回复。",
          "**申请：** 职位搜索和表单填写，在提交按钮前停下。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**项目文档称，仅配置 Ollama 时，简历文本留在本机，且没有遥测。** 见[防护规则文件](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md)。",
          "其他功能会联网：职位搜索、邮件分类以及你添加的云端模型。公开网站是演示版，在那里上传的内容会进入其服务器，而不是你的电脑。另有研究模式使用本地 [vLLM](/zh/power-local-llm/vllm-explained) 服务，标注为实验性。基础知识见 [Ollama](/zh/power-local-llm/ollama-local-ai-review)。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是项目方的说明。PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代工具",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Resume Matcher](/zh/power-local-llm/resume-matcher-review)",
            "平台": "Docker, Mac, Windows, Linux",
            "价格 / 许可": "免费, Apache-2.0",
            "主要区别": "一条 Docker 命令即可运行的网页应用，支持本地模型"
          },
          {
            "应用": "[Reactive Resume](/zh/power-local-llm/reactive-resume-review)",
            "平台": "Web, iOS, Android",
            "价格 / 许可": "免费, MIT",
            "主要区别": "自带编辑器的简历制作工具，也可在线使用"
          },
          {
            "应用": "[Dossier](/zh/power-local-llm/dossier-review)",
            "平台": "Windows, Linux",
            "价格 / 许可": "免费, AGPL-3.0",
            "主要区别": "兼做申请跟踪的求职应用"
          }
        ],
        "note": "请按可接受的安装难度和适合自身用途的许可来选择。本站未对这些工具做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "它会替我投递吗？",
            "a": "不会。据项目说明，填表在提交前停止，由你自己点击。"
          },
          {
            "q": "项目提到哪些本地模型？",
            "a": "示例配置中 Ollama 用 llama3.1，vLLM 用 Qwen3-8B。未给出最低要求。"
          },
          {
            "q": "能在网页设置里选 Ollama 吗？",
            "a": "界面列出了它，但保存需要输入密钥，请在配置文件中设置。"
          },
          {
            "q": "需要显卡吗？",
            "a": "规则式模式不需要。速度取决于你的 Ollama 环境；vLLM 模式面向 CUDA 显卡。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "ApplyJin 适合能用命令行、希望模型留在本机且用于非商业目的的求职者。云端密钥留空，发送前逐行检查。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[代码仓库与 README](https://github.com/shamiquekhan/ApplyJin)，2027年1月2日阅读。",
          "[模型示例配置](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml)，2027年1月2日阅读。",
          "[防护规则](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md)，2027年1月2日阅读。",
          "[安全说明](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/SECURITY.md)与[产品范围](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/PRODUCT_SCOPE.md)，2027年1月2日阅读。",
          "[许可文件](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE)，2027年1月2日阅读。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Resume Matcher 评测](/zh/power-local-llm/resume-matcher-review)：自托管简历定制。",
          "[Reactive Resume 评测](/zh/power-local-llm/reactive-resume-review)：开源简历制作工具。",
          "[本地写作与文档应用对比](/zh/power-local-llm/local-ai-writing-document-apps-compared)：分类对比表。",
          "[本地 AI 软件目录](/zh/directory)：完整目录。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://github.com/shamiquekhan/ApplyJin",
    "nugget": {
      "angle": "tailoring checked against the user's own career record",
      "fact": "The project's guardrail documentation describes post-hoc checks that flag dates, gap skills and new names in a tailored resume that are not in the base record.",
      "sourceUrl": "https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/applyjin-review-hero-ko.webp",
    "title": "ApplyJin 리뷰: 내 경력 데이터와 대조하는 맞춤 이력서",
    "seoTitle": "ApplyJin 리뷰: 로컬 모델로 맞춤 이력서 만들기",
    "intro": "ApplyJin은 소스 코드에서 직접 실행하는 입사 지원 도우미로, 채용 공고마다 맞춤 이력서와 자기소개서를 만듭니다. Ollama나 vLLM을 통한 로컬 모델 또는 클라우드 업체를 사용할 수 있습니다. 코드는 CC BY-NC 4.0으로 공개된 소스 공개(source-available) 방식이며 오픈 소스가 아니므로 무료 이용은 비상업 목적에 한정됩니다. [저장소](https://github.com/shamiquekhan/ApplyJin)에는 릴리스가 없고, 마지막 커밋은 2026년 10월 5일이며 프로젝트 파일의 버전은 0.1.0입니다. 이 리뷰는 2027년 1월 2일에 읽은 저장소의 문서, 설정, 코드를 바탕으로 하며 PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "ApplyJin은 직접 실행하는 입사 지원 도우미로 Ollama나 클라우드 모델을 씁니다. 이력서 맞춤 기능, 설치 절차, 데이터 흐름, 비상업 라이선스 조건을 공개 자료 기준으로 정리합니다.",
    "twitterDescription": "ApplyJin은 내 경력 데이터로 이력서를 맞춥니다. 설정하면 Ollama로 내 컴퓨터에서 작동합니다. 제출은 직접 합니다.",
    "audience": "Python과 터미널에 익숙하고 비상업 목적으로 자기 컴퓨터에서 이력서를 맞추려는 구직자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ApplyJin 리뷰",
    "targetKeywords": [
      "ApplyJin 리뷰",
      "applyjin",
      "로컬 AI 이력서 맞춤",
      "applyjin ollama",
      "입사 지원 도구 자체 호스팅",
      "로컬 모델 자기소개서",
      "applyjin github"
    ],
    "current_models_mentioned": [
      "Llama 3.1",
      "Qwen3-8B"
    ],
    "current_hardware_mentioned": [
      "CUDA GPU",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**ApplyJin은 한 번 입력한 경력 데이터로 공고마다 이력서를 맞추며, Ollama를 통해 내 컴퓨터의 모델에 작성을 맡길 수 있습니다.** **요청하면 지원서 양식을 채우되, 프로젝트 설명에 따르면 제출 버튼은 누르지 않습니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "클라우드 없이 ApplyJin으로 이력서를 쓸 수 있습니까?",
        "answer": "설정과 코드상 가능합니다. 설정 파일의 Ollama 항목을 쓰고 클라우드 키는 비워 둡니다. Gemini, Groq 등의 키를 설정하면 텍스트가 해당 업체로 전송될 수 있습니다.",
        "bullets": [
          "경력 데이터 하나, 공고별 맞춤 이력서.",
          "자기소개서, 연락 문구 초안, 면접 준비.",
          "소스 공개: CC BY-NC 4.0, 비상업 한정.",
          "Python 백엔드에 웹 화면과 명령줄."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "ApplyJin 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "ApplyJin이란?",
        "anchor": "what-is-applyjin"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "기능",
        "anchor": "key-features"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 및 대체 도구",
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
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "ApplyJin은 내 경력 데이터와 설정한 언어 모델로 이력서를 맞추고 자기소개서 초안을 쓰는, 직접 운영하는 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "이력서를 가져오고 공고를 추가한 뒤 글을 확인하고 직접 지원합니다."
          }
        ],
        "items": [
          "유지 관리: 마지막 커밋 2026년 10월 5일. 개발자 한 명이 공개하며 소스 코드로 설치합니다.",
          "모델: Ollama나 vLLM으로 로컬 실행, 또는 본인 키로 Gemini, Groq 등 클라우드.",
          "모델을 연결하지 않아도 키워드 대조와 템플릿을 쓰는 대체 모드가 작동합니다.",
          "설치: 터미널에서 Python 3.11 이상과 Node 18 이상으로 진행합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 읽은 저장소 파일 기준입니다. 설치나 실행을 하지 않아 작성 품질은 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "ApplyJin 설치 전에",
        "content": "**가져오기 전에 어떤 모델이 이력서를 읽을지 정하십시오.**",
        "items": [
          "로컬 사용: `config/llm_config.example.yml`을 `config/llm_config.yml`로 복사합니다. [예시](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml)는 Gemini가 첫 번째이며 클라우드 항목은 키가 없을 때만 건너뜁니다.",
          "조용한 대체: 응답하는 모델이 없으면 규칙 기반 출력으로 바뀝니다. Ollama가 실행 중인지 확인하십시오. 예시의 요청당 제한 시간은 60초입니다.",
          "라이선스: [CC BY-NC 4.0](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE)은 저작자 표시를 조건으로 비상업 이용을 허용하며, 상업 이용에는 작성자의 별도 라이선스가 필요합니다.",
          "채용 검색과 양식 입력: 검색은 채용 사이트에 접속하고, 입력 기능은 탐지 회피 설정을 적용한 브라우저를 씁니다. 각 사이트의 약관을 먼저 읽으십시오.",
          "네트워크: Google 로그인을 설정하지 않으면 로그인 절차가 없습니다. 서버는 내 컴퓨터에만 두십시오."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-applyjin",
        "title": "ApplyJin이란?",
        "content": [
          "**ApplyJin은 Python(FastAPI) 백엔드, React 웹 화면, 명령줄, 선택형 Chrome 확장으로 구성됩니다.** 데이터는 SQLite와 ChromaDB 파일에 저장됩니다.",
          "개발자는 [Shamique Khan](https://github.com/shamiquekhan)입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**ApplyJin은 소스 코드로 설치하므로 터미널이 필요합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "백엔드",
            "내용": "`git clone`, Python 3.11 이상 가상 환경, `pip install -e \".[all,dev]\"`, `applyjin serve`"
          },
          {
            "항목": "로컬 모델",
            "내용": "`ollama pull llama3.1` 후 `config/llm_config.yml`의 Ollama 항목 사용"
          },
          {
            "항목": "웹 화면",
            "내용": "Node 18 이상, `frontend/`에서 `npm install && npm run dev`"
          },
          {
            "항목": "웹사이트",
            "내용": "[apply-jin.vercel.app](https://apply-jin.vercel.app)"
          },
          {
            "항목": "소스 코드",
            "내용": "[shamiquekhan/ApplyJin](https://github.com/shamiquekhan/ApplyJin), CC BY-NC 4.0"
          }
        ],
        "note": "전체 절차는 [README](https://github.com/shamiquekhan/ApplyJin)에 있습니다. 개인정보 처리방침 페이지는 찾지 못했습니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**아래 기능은 저장소 설명에 따른 것이며 여기서는 시험하지 않았습니다.**",
        "items": [
          "**맞춤:** 경력 데이터에서 경력과 프로젝트를 골라 모델이 공고에 맞게 한 쪽 분량으로 다듬습니다.",
          "**점검:** [보호 규칙](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md)은 바뀐 날짜, 없는데 나타난 역량, 새 고유명사를 표시합니다. 그래도 직접 읽으십시오.",
          "**문서:** 자기소개서, LinkedIn 메모, 후속 메일, 면접 준비. 연락 문구는 파일로 저장될 뿐 전송되지 않습니다.",
          "**관리:** 적합도 점수, 지원 현황판, 선택적으로 IMAP 답장 읽기.",
          "**지원:** 채용 검색과 양식 입력. 제출 버튼 앞에서 멈춥니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**Ollama만 설정하면 이력서 텍스트는 내 컴퓨터에 남고 원격 측정도 없다고 프로젝트 문서는 설명합니다.** [보호 규칙 파일](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md)에 적혀 있습니다.",
          "다른 기능은 네트워크를 씁니다. 채용 검색, 메일 분류, 추가한 클라우드 모델입니다. 공개 사이트는 데모이며 그곳에 올린 내용은 내 컴퓨터가 아니라 해당 서버로 갑니다. 별도의 연구 모드는 로컬 [vLLM](/ko/power-local-llm/vllm-explained) 서버를 쓰며 실험 단계로 표시되어 있습니다. 기본 사항은 [Ollama](/ko/power-local-llm/ollama-local-ai-review)를 참고하십시오."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이는 프로젝트의 설명입니다. PromptQuorum은 네트워크 통신을 확인하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 및 대체 도구",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Resume Matcher](/ko/power-local-llm/resume-matcher-review)",
            "플랫폼": "Docker, Mac, Windows, Linux",
            "가격 / 라이선스": "무료, Apache-2.0",
            "주요 차이": "Docker 명령 하나와 로컬 모델을 쓰는 웹 앱"
          },
          {
            "앱": "[Reactive Resume](/ko/power-local-llm/reactive-resume-review)",
            "플랫폼": "Web, iOS, Android",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "자체 편집기를 갖추고 온라인에서도 쓰는 도구"
          },
          {
            "앱": "[Dossier](/ko/power-local-llm/dossier-review)",
            "플랫폼": "Windows, Linux",
            "가격 / 라이선스": "무료, AGPL-3.0",
            "주요 차이": "지원 현황까지 관리하는 구직 앱"
          }
        ],
        "note": "감당할 설치 난이도와 용도에 맞는 라이선스로 고르십시오. 도구끼리 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "지원서를 대신 제출합니까?",
            "a": "아닙니다. 프로젝트 설명에 따르면 입력은 제출 전에 멈추고 직접 클릭합니다."
          },
          {
            "q": "프로젝트가 언급한 로컬 모델은 무엇입니까?",
            "a": "예시 설정은 Ollama에 llama3.1, vLLM에 Qwen3-8B를 씁니다. 최소 사양과 한국어 품질은 명시되어 있지 않고, 맞춤 지시문은 영어 항목명(Experience, Skills 등)을 사용합니다."
          },
          {
            "q": "웹 설정에서 Ollama를 고를 수 있습니까?",
            "a": "화면에 표시되지만 저장하려면 키를 입력해야 하므로 설정 파일에서 지정하십시오."
          },
          {
            "q": "그래픽 카드가 필요합니까?",
            "a": "규칙 기반 모드에는 필요 없습니다. 속도는 Ollama 환경에 달려 있고 vLLM 모드는 CUDA GPU용입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "ApplyJin은 터미널을 다룰 수 있고 모델을 내 컴퓨터에 두며 비상업 목적으로 쓰는 구직자에게 맞습니다. 클라우드 키를 비우고 보내기 전에 모든 줄을 읽으십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/shamiquekhan/ApplyJin), 2027년 1월 2일 확인.",
          "[모델 설정 예시](https://github.com/shamiquekhan/ApplyJin/blob/main/config/llm_config.example.yml), 2027년 1월 2일 확인.",
          "[보호 규칙](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/GUARDRAILS.md), 2027년 1월 2일 확인.",
          "[보안 문서](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/SECURITY.md)와 [제품 범위](https://github.com/shamiquekhan/ApplyJin/blob/main/docs/PRODUCT_SCOPE.md), 2027년 1월 2일 확인.",
          "[라이선스 파일](https://github.com/shamiquekhan/ApplyJin/blob/main/LICENSE), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Resume Matcher 리뷰](/ko/power-local-llm/resume-matcher-review): 자체 호스팅 이력서 맞춤.",
          "[Reactive Resume 리뷰](/ko/power-local-llm/reactive-resume-review): 오픈 소스 이력서 작성 도구.",
          "[로컬 글쓰기·문서 앱 비교](/ko/power-local-llm/local-ai-writing-document-apps-compared): 분야별 비교표.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
