// Resume Matcher Review: self-hosted resume tailoring (srbhr/Resume-Matcher)
// Slug: resume-matcher-review. Companion to: reactive-resume-review, dossier-review
// Sources (read 2027-01-02, no hands-on testing): repository README, SETUP.md, release 1.4.0, resumematcher.fyi
// blog "local-ai-resume-tailoring-ollama". See docs/name-search-facts/resume-matcher.md.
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
    "originalSource": "https://resumematcher.fyi/",
    "nugget": {
      "angle": "tailoring with code checks against invented facts, on a local model",
      "fact": "Release 1.4.0 adds a fact check that drops any rewrite which adds or loses a number, name, tool or skill.",
      "sourceUrl": "https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resume-matcher-review-hero-en.webp",
    "title": "Resume Matcher Review: Tailor Each Application With a Local Model",
    "seoTitle": "Resume Matcher Review: Tailor Resumes With Local AI",
    "intro": "Resume Matcher is a free, Apache-2.0 web app you run yourself that tailors a copy of your master resume to each job ad, with a local model through Ollama or a cloud provider. The latest release is [1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0), dated 21 October 2026, and the [repository](https://github.com/srbhr/Resume-Matcher) was still being changed on 30 December 2026. This review rests on the repository, the [official site](https://resumematcher.fyi/) and the maker's documentation, read on 2 January 2027; PromptQuorum has not installed or tested the app.",
    "metaDescription": "Resume Matcher review: free self-hosted tool that tailors your resume to each job ad with Ollama or a cloud model. Setup, data flow and limits.",
    "twitterDescription": "Resume Matcher tailors your master resume to each job ad, with a local model if you want. Free and self-hosted.",
    "audience": "Job seekers who are comfortable with a terminal or Docker and want to tailor resumes without handing them to an online service.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resume Matcher review",
    "targetKeywords": [
      "Resume Matcher review",
      "resume matcher",
      "resume tailoring local AI",
      "resume matcher ollama",
      "self-hosted resume builder",
      "ATS resume checker open source",
      "resume matcher docker"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Resume Matcher rewrites a copy of your master resume for each job you apply to, and with Ollama, according to the maker, the text stays on your own computer.** **You run it yourself with Docker or from source.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Resume Matcher work without sending my resume to a cloud?",
        "answer": "Yes, according to the maker, if you connect Ollama or another OpenAI-compatible server on your own machine. With a cloud provider the resume text is sent to it.",
        "bullets": [
          "One master resume, one tailored copy per job ad.",
          "Cover letters, interview preparation and PDF export.",
          "Free and open source under Apache-2.0.",
          "Runs in your browser from a Docker container or a source checkout."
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
        "label": "Before You Install Resume Matcher",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Resume Matcher?",
        "anchor": "what-is-resume-matcher"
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
            "text": "Resume Matcher is a self-hosted tool that adapts your resume to a job description with an AI model you choose."
          },
          {
            "type": "plain-terms",
            "text": "You upload your resume once, paste a job ad, review the suggested changes and export a PDF."
          }
        ],
        "items": [
          "Maintenance: release 1.4.0 on 21 October 2026 and a commit on 30 December 2026, so no stale-project warning applies.",
          "Models: Ollama locally, or a cloud service with your own key.",
          "Checks: according to the maker, code reverts invented numbers and locks names, employers and dates.",
          "Setup: one Docker command, or Python and Node from source."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, release notes and the maker's documentation, read on 2 January 2027. Nothing was installed or run, so writing quality is not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Resume Matcher",
        "content": "**Decide which model will read your resume before you upload it.**",
        "items": [
          "Cloud providers: the maker's [privacy article](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/) says the app performs no redaction, so parsing and tailoring send your resume, including contact details, to the provider you chose.",
          "Subscriptions: the [README](https://github.com/srbhr/Resume-Matcher) warns that Anthropic does not allow third-party apps to route requests through Claude Free, Pro or Max plans, and that the Claude plan option may count as one.",
          "Small local models: the maker says they can struggle with the structured edits, which shows as failed previews, and that a laptop CPU can take minutes.",
          "Scores: the ATS score is the project's own formula. It is not a result from any employer's system and predicts no interview. Check every line before you send a resume.",
          "Network: the app has no login and listens only on your own machine by default. Keep it that way unless you know how to protect it."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-resume-matcher",
        "title": "What Is Resume Matcher?",
        "content": [
          "**Resume Matcher is a FastAPI backend, a Next.js web interface and a SQLite file that you run on your own hardware.** There is no account to create.",
          "It is developed by [Saurabh Rai](https://github.com/srbhr) with outside contributors; donations and sponsors fund it."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Resume Matcher is installed with Docker or from source, so a terminal is needed.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Docker (amd64, arm64)",
            "Details": "`docker run -p 127.0.0.1:3000:3000 -v resume-data:/app/backend/data ghcr.io/srbhr/resume-matcher:latest`"
          },
          {
            "Item": "From source",
            "Details": "Python 3.14+, Node.js 26.15.1 and uv, see [SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md)"
          },
          {
            "Item": "Website",
            "Details": "[resumematcher.fyi](https://resumematcher.fyi/)"
          },
          {
            "Item": "Source code",
            "Details": "[srbhr/Resume-Matcher](https://github.com/srbhr/Resume-Matcher), Apache-2.0"
          },
          {
            "Item": "Privacy policy",
            "Details": "No policy page found; see the maker's [privacy article](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)"
          }
        ],
        "note": "After the start, open http://localhost:3000 and choose your AI provider in Settings."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the repository and release notes; none has been tested here.**",
        "items": [
          "**Tailoring:** upload a PDF or DOCX, paste a job ad and review each suggested change, or queue several ads.",
          "**Fact check:** release 1.4.0 drops rewrites that add or lose a number, name, tool or skill; the heavy rewrite mode carries a hallucination warning.",
          "**ATS tools:** keyword highlighting, a score out of 100 and a text-extraction check, all without an AI call.",
          "**Extras:** cover letters, interview preparation, several templates in A4 or US Letter and an MCP server for coding agents.",
          "**Interface:** English, Spanish, Chinese, Japanese, Brazilian Portuguese, French, Korean and Arabic."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**With a model on your machine, the maker says no request carries your resume anywhere, and the app contains no analytics code.** This is stated in the [privacy article](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/).",
          "Resumes sit unencrypted in a local database file or Docker volume, while saved API keys are encrypted. Installing the app and downloading the model need the internet. A typical local setup uses [Ollama](/power-local-llm/ollama-local-ai-review) with the suggested model gemma3:4b."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This is the maker's description. PromptQuorum has not inspected network traffic or audited the code."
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
            "App": "[Reactive Resume](/power-local-llm/reactive-resume-review)",
            "Platforms": "Web, self-hosted, iOS, Android",
            "Price / license": "Free, MIT",
            "Key difference": "Resume and cover-letter builder with its own editor, usable online"
          },
          {
            "App": "[Dossier](/power-local-llm/dossier-review)",
            "Platforms": "Windows, Linux, self-hosted",
            "Price / license": "Free, AGPL-3.0",
            "Key difference": "Job search app that also tracks applications"
          }
        ],
        "note": "Choose by where you want your data and how much setup you accept. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does it invent skills?",
            "a": "According to the maker, the tailoring prompts forbid it and code checks revert new numbers, but you remain responsible for every line you send."
          },
          {
            "q": "Which file formats go in and out?",
            "a": "PDF or DOCX for the master resume; PDF for the tailored resume and cover letter."
          },
          {
            "q": "Can it write in another language?",
            "a": "The README says resumes and cover letters can be generated in your preferred language."
          },
          {
            "q": "Do I need a database server?",
            "a": "No. SQLite is the default; PostgreSQL is optional."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Resume Matcher suits people who apply to several jobs, can run a Docker container and want to keep their resume at home. Use a local model for privacy and read every change."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/srbhr/Resume-Matcher), read 2 January 2027.",
          "[Release 1.4.0 notes](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0), read 2 January 2027.",
          "[SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md), read 2 January 2027.",
          "[Private AI resume tailoring](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/), maker's article, read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Reactive Resume Review](/power-local-llm/reactive-resume-review): open-source resume builder.",
          "[Dossier Review](/power-local-llm/dossier-review): resumes and application tracking.",
          "[Local Writing and Document Apps Compared](/power-local-llm/local-ai-writing-document-apps-compared): the category table.",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Resume Matcher Review: Tailor Each Application With a Local Model",
      "description": "Resume Matcher review: free self-hosted tool that tailors your resume to each job ad with Ollama or a cloud model. Setup, data flow and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/resume-matcher-review",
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
        "audienceType": "Job seekers who are comfortable with a terminal or Docker and want to tailor resumes without handing them to an online service."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Resume Matcher"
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
          "name": "Applicant tracking systems"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/resume-matcher-review"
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
          "name": "Resume Matcher Review",
          "item": "https://www.promptquorum.com/power-local-llm/resume-matcher-review"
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
    "originalSource": "https://resumematcher.fyi/",
    "nugget": {
      "angle": "tailoring with code checks against invented facts, on a local model",
      "fact": "Release 1.4.0 adds a fact check that drops any rewrite which adds or loses a number, name, tool or skill.",
      "sourceUrl": "https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resume-matcher-review-hero-de.webp",
    "title": "Resume Matcher Test: Jede Bewerbung mit lokalem Modell anpassen",
    "seoTitle": "Resume Matcher Test: Lebenslauf mit lokaler KI anpassen",
    "intro": "Resume Matcher ist eine kostenlose Web-App unter Apache-2.0, die Sie selbst betreiben und die eine Kopie Ihres Stamm-Lebenslaufs an jede Stellenanzeige anpasst, mit einem lokalen Modell über Ollama oder mit einem Cloud-Anbieter. Die neueste Version ist [1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0) vom 21. Oktober 2026, am [Repository](https://github.com/srbhr/Resume-Matcher) wurde noch am 30. Dezember 2026 gearbeitet. Grundlage sind Repository, [offizielle Website](https://resumematcher.fyi/) und Dokumentation des Entwicklers, gelesen am 2. Januar 2027; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "Resume Matcher im Überblick: kostenloses Tool zum Selbsthosten, das den Lebenslauf mit Ollama oder Cloud-Modell an Stellen anpasst. Setup und Datenfluss.",
    "twitterDescription": "Resume Matcher passt Ihren Lebenslauf an jede Stellenanzeige an, auf Wunsch mit lokalem Modell.",
    "audience": "Bewerberinnen und Bewerber, die mit Terminal oder Docker zurechtkommen und Lebensläufe anpassen wollen, ohne sie einem Online-Dienst zu geben.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resume Matcher Test",
    "targetKeywords": [
      "Resume Matcher Test",
      "resume matcher",
      "lebenslauf mit lokaler ki anpassen",
      "resume matcher ollama",
      "lebenslauf tool selbst hosten",
      "ats lebenslauf check open source",
      "resume matcher docker"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Resume Matcher überarbeitet für jede Bewerbung eine Kopie Ihres Stamm-Lebenslaufs, und mit Ollama bleibt der Text laut Entwickler auf Ihrem Rechner.** **Sie betreiben die App selbst, per Docker oder aus dem Quellcode.**",
    "quickAnswerTop": {
      "de": {
        "question": "Geht das, ohne den Lebenslauf in eine Cloud zu schicken?",
        "answer": "Laut Entwickler ja, wenn Sie Ollama oder einen anderen OpenAI-kompatiblen Server auf Ihrem Rechner verbinden. Bei einem Cloud-Anbieter wird der Lebenslauftext dorthin gesendet.",
        "bullets": [
          "Ein Stamm-Lebenslauf, eine angepasste Kopie pro Anzeige.",
          "Anschreiben, Gesprächsvorbereitung und PDF-Export.",
          "Kostenlos und quelloffen unter Apache-2.0.",
          "Läuft im Browser aus einem Docker-Container oder dem Quellcode."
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
        "label": "Vor der Installation von Resume Matcher",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Resume Matcher?",
        "anchor": "what-is-resume-matcher"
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
            "text": "Resume Matcher ist ein selbst gehostetes Werkzeug, das Ihren Lebenslauf mit einem KI-Modell Ihrer Wahl an eine Stellenbeschreibung anpasst."
          },
          {
            "type": "plain-terms",
            "text": "Sie laden den Lebenslauf einmal hoch, fügen eine Anzeige ein, prüfen die Vorschläge und exportieren ein PDF."
          }
        ],
        "items": [
          "Pflege: Version 1.4.0 vom 21. Oktober 2026 und ein Commit am 30. Dezember 2026, ein Hinweis auf ein ruhendes Projekt ist nicht nötig.",
          "Modelle: lokal mit Ollama oder ein Cloud-Dienst mit eigenem Schlüssel.",
          "Prüfungen: Laut Entwickler macht Code erfundene Zahlen rückgängig und sperrt Namen, Arbeitgeber und Daten.",
          "Einrichtung: ein Docker-Befehl oder Python und Node aus dem Quellcode."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Versionshinweise und Dokumentation des Entwicklers, gelesen am 2. Januar 2027. Nichts wurde installiert oder ausgeführt, die Textqualität ist nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Resume Matcher",
        "content": "**Entscheiden Sie vor dem Hochladen, welches Modell Ihren Lebenslauf liest.**",
        "items": [
          "Cloud-Anbieter: Laut [Datenschutz-Artikel](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/) des Entwicklers schwärzt die App nichts; beim Einlesen und Anpassen geht der Lebenslauf samt Kontaktdaten an den gewählten Anbieter.",
          "Abos: Die [README](https://github.com/srbhr/Resume-Matcher) warnt, dass Anthropic Drittanwendungen keine Anfragen über Claude Free, Pro oder Max leiten lässt und die Option mit dem Claude-Abo darunter fallen kann.",
          "Kleine lokale Modelle: Laut Entwickler tun sie sich mit den strukturierten Änderungen schwer, erkennbar an fehlerhaften Vorschauen; auf einer Laptop-CPU kann es Minuten dauern.",
          "Bewertungen: Der ATS-Wert ist eine eigene Formel des Projekts. Er ist kein Ergebnis eines Arbeitgebersystems und sagt kein Vorstellungsgespräch voraus. Prüfen Sie jede Zeile vor dem Absenden.",
          "Netzwerk: Die App hat kein Login und ist standardmäßig nur vom eigenen Rechner erreichbar. Lassen Sie es so, wenn Sie sie nicht absichern können."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-resume-matcher",
        "title": "Was ist Resume Matcher?",
        "content": [
          "**Resume Matcher besteht aus einem FastAPI-Backend, einer Next.js-Weboberfläche und einer SQLite-Datei auf Ihrer eigenen Hardware.** Ein Konto ist nicht nötig.",
          "Entwickelt wird es von [Saurabh Rai](https://github.com/srbhr) mit weiteren Mitwirkenden; Spenden und Sponsoren finanzieren es."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Resume Matcher wird per Docker oder aus dem Quellcode installiert, ein Terminal ist also nötig.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Docker (amd64, arm64)",
            "Angaben": "`docker run -p 127.0.0.1:3000:3000 -v resume-data:/app/backend/data ghcr.io/srbhr/resume-matcher:latest`"
          },
          {
            "Punkt": "Aus dem Quellcode",
            "Angaben": "Python 3.14+, Node.js 26.15.1 und uv, siehe [SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md)"
          },
          {
            "Punkt": "Website",
            "Angaben": "[resumematcher.fyi](https://resumematcher.fyi/)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[srbhr/Resume-Matcher](https://github.com/srbhr/Resume-Matcher), Apache-2.0"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "Keine Seite gefunden; siehe [Datenschutz-Artikel](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/) des Entwicklers"
          }
        ],
        "note": "Nach dem Start öffnen Sie http://localhost:3000 und wählen in den Einstellungen Ihren KI-Anbieter."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Die Funktionen stammen aus Repository und Versionshinweisen; getestet wurde hier keine.**",
        "items": [
          "**Anpassen:** PDF oder DOCX hochladen, Anzeige einfügen, jeden Vorschlag prüfen oder mehrere Anzeigen in eine Warteschlange stellen.",
          "**Faktenprüfung:** Version 1.4.0 verwirft Umformulierungen, die eine Zahl, einen Namen, ein Werkzeug oder eine Fähigkeit hinzufügen oder verlieren; der starke Umschreibmodus warnt vor Halluzinationen.",
          "**ATS-Werkzeuge:** Markierung von Schlüsselwörtern, ein Wert bis 100 und eine Textauslese-Prüfung, alles ohne KI-Aufruf.",
          "**Extras:** Anschreiben, Gesprächsvorbereitung, Vorlagen in A4 oder US Letter und ein MCP-Server für Coding-Agenten.",
          "**Oberfläche:** Englisch, Spanisch, Chinesisch, Japanisch, brasilianisches Portugiesisch, Französisch, Koreanisch und Arabisch, Deutsch ist nicht dabei."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Mit einem Modell auf dem eigenen Rechner überträgt laut Entwickler keine Anfrage Ihren Lebenslauf, und die App enthält keinen Analyse-Code.** So steht es im [Datenschutz-Artikel](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/).",
          "Lebensläufe liegen unverschlüsselt in einer lokalen Datenbankdatei oder einem Docker-Volume, gespeicherte API-Schlüssel sind verschlüsselt. Installation und Modelldownload brauchen Internet. Ein typisches lokales Setup nutzt [Ollama](/de/power-local-llm/ollama-local-ai-review) mit dem vorgeschlagenen Modell gemma3:4b."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Das ist die Darstellung des Entwicklers. PromptQuorum hat weder Netzwerkverkehr noch Code geprüft."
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
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Reactive Resume](/de/power-local-llm/reactive-resume-review)",
            "Plattformen": "Web, selbst gehostet, iOS, Android",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Wichtigster Unterschied": "Lebenslauf- und Anschreiben-Baukasten mit eigenem Editor, auch online"
          },
          {
            "App": "[Dossier](/de/power-local-llm/dossier-review)",
            "Plattformen": "Windows, Linux, selbst gehostet",
            "Preis / Lizenz": "Kostenlos, AGPL-3.0",
            "Wichtigster Unterschied": "Bewerbungs-App, die auch Bewerbungen verwaltet"
          }
        ],
        "note": "Wählen Sie danach, wo Ihre Daten liegen sollen und wie viel Einrichtung Sie akzeptieren. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Erfindet die App Fähigkeiten?",
            "a": "Laut Hersteller verbieten es die Vorgaben und Codeprüfungen machen neue Zahlen rückgängig, verantwortlich für jede Zeile bleiben aber Sie."
          },
          {
            "q": "Welche Dateiformate gehen hinein und heraus?",
            "a": "PDF oder DOCX für den Stamm-Lebenslauf; PDF für Lebenslauf und Anschreiben."
          },
          {
            "q": "Kann sie auf Deutsch schreiben?",
            "a": "Laut README lassen sich Lebensläufe und Anschreiben in der gewünschten Sprache erzeugen."
          },
          {
            "q": "Brauche ich einen Datenbankserver?",
            "a": "Nein. SQLite ist Standard, PostgreSQL optional."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Resume Matcher passt zu Menschen, die sich mehrfach bewerben, einen Docker-Container starten können und ihren Lebenslauf bei sich behalten wollen. Für Datenschutz ein lokales Modell nehmen und jede Änderung lesen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/srbhr/Resume-Matcher), gelesen am 2. Januar 2027.",
          "[Hinweise zu Version 1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0), gelesen am 2. Januar 2027.",
          "[SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md), gelesen am 2. Januar 2027.",
          "[Private AI resume tailoring](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/), Artikel des Entwicklers, gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Reactive Resume Test](/de/power-local-llm/reactive-resume-review): quelloffener Lebenslauf-Baukasten.",
          "[Dossier Test](/de/power-local-llm/dossier-review): Lebensläufe und Bewerbungsverwaltung.",
          "[Lokale Schreib- und Dokument-Apps im Vergleich](/de/power-local-llm/local-ai-writing-document-apps-compared): die Kategorietabelle.",
          "[Verzeichnis lokaler KI-Software](/de/directory): der ganze Katalog."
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
    "originalSource": "https://resumematcher.fyi/",
    "nugget": {
      "angle": "tailoring with code checks against invented facts, on a local model",
      "fact": "Release 1.4.0 adds a fact check that drops any rewrite which adds or loses a number, name, tool or skill.",
      "sourceUrl": "https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resume-matcher-review-hero-fr.webp",
    "title": "Test de Resume Matcher : adaptez chaque candidature avec un modèle local",
    "seoTitle": "Test Resume Matcher : adapter son CV avec une IA locale",
    "intro": "Resume Matcher est une application web gratuite sous Apache-2.0, à héberger vous-même, qui adapte une copie de votre CV de référence à chaque offre d’emploi, avec un modèle local via Ollama ou un fournisseur cloud. La dernière version est la [1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0), du 21 octobre 2026, et le [dépôt](https://github.com/srbhr/Resume-Matcher) évoluait encore le 30 décembre 2026. Cet article s’appuie sur le dépôt, le [site officiel](https://resumematcher.fyi/) et la documentation de l’auteur, lus le 2 janvier 2027 ; PromptQuorum n’a ni installé ni testé l’application.",
    "metaDescription": "Test de Resume Matcher : outil gratuit à héberger qui adapte votre CV à chaque offre avec Ollama ou un modèle cloud. Installation, données, limites.",
    "twitterDescription": "Resume Matcher adapte votre CV à chaque offre, avec un modèle local si vous voulez. Gratuit et auto-hébergé.",
    "audience": "Candidats à l’aise avec un terminal ou Docker qui veulent adapter leur CV sans le confier à un service en ligne.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "test Resume Matcher",
    "targetKeywords": [
      "test Resume Matcher",
      "resume matcher",
      "adapter son CV avec une IA locale",
      "resume matcher ollama",
      "générateur de CV auto-hébergé",
      "vérification ATS open source",
      "resume matcher docker"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Resume Matcher réécrit une copie de votre CV de référence pour chaque candidature, et avec Ollama, selon l’auteur, le texte reste sur votre ordinateur.** **Vous le faites tourner vous-même avec Docker ou depuis les sources.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Peut-on l’utiliser sans envoyer son CV dans le cloud ?",
        "answer": "Oui, selon l’auteur, en connectant Ollama ou un autre serveur compatible OpenAI sur votre machine. Avec un fournisseur cloud, le texte du CV lui est envoyé.",
        "bullets": [
          "Un CV de référence, une copie adaptée par offre.",
          "Lettres de motivation, préparation d’entretien et export PDF.",
          "Gratuit et open source sous Apache-2.0.",
          "S’utilise dans le navigateur, depuis un conteneur Docker ou les sources."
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
        "label": "Avant d’installer Resume Matcher",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Resume Matcher ?",
        "anchor": "what-is-resume-matcher"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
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
            "text": "Resume Matcher est un outil auto-hébergé qui adapte votre CV à une description de poste avec le modèle d’IA de votre choix."
          },
          {
            "type": "plain-terms",
            "text": "Vous importez votre CV une fois, collez une offre, relisez les propositions et exportez un PDF."
          }
        ],
        "items": [
          "Suivi : version 1.4.0 le 21 octobre 2026 et un commit le 30 décembre 2026, aucun avertissement de projet à l’arrêt n’est nécessaire.",
          "Modèles : Ollama en local, ou un service cloud avec votre clé.",
          "Contrôles : selon l’auteur, le code annule les chiffres inventés et verrouille noms, employeurs et dates.",
          "Installation : une commande Docker, ou Python et Node depuis les sources."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, les notes de version et la documentation de l’auteur, lus le 2 janvier 2027. Rien n’a été installé ni exécuté ; la qualité rédactionnelle n’est pas évaluée."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Resume Matcher",
        "content": "**Décidez quel modèle lira votre CV avant de l’importer.**",
        "items": [
          "Fournisseurs cloud : selon l’[article sur la confidentialité](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/) de l’auteur, l’application ne masque rien ; l’analyse et l’adaptation envoient le CV, coordonnées comprises, au fournisseur choisi.",
          "Abonnements : le [README](https://github.com/srbhr/Resume-Matcher) avertit qu’Anthropic n’autorise pas les applications tierces à passer par les formules Claude Free, Pro ou Max, et que l’option « abonnement Claude » peut en faire partie.",
          "Petits modèles locaux : l’auteur indique qu’ils peinent avec les modifications structurées, ce qui donne des aperçus en échec, et qu’un processeur de portable peut prendre plusieurs minutes.",
          "Scores : le score ATS est une formule propre au projet. Ce n’est pas le résultat d’un logiciel d’employeur et il ne prédit aucun entretien. Relisez chaque ligne avant envoi.",
          "Réseau : l’application n’a pas d’authentification et n’écoute par défaut que sur votre machine. Gardez ce réglage si vous ne savez pas la protéger."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-resume-matcher",
        "title": "Qu’est-ce que Resume Matcher ?",
        "content": [
          "**Resume Matcher réunit un backend FastAPI, une interface web Next.js et un fichier SQLite sur votre propre matériel.** Aucun compte à créer.",
          "Il est développé par [Saurabh Rai](https://github.com/srbhr) avec des contributeurs ; dons et sponsors le financent."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": "**Resume Matcher s’installe avec Docker ou depuis les sources, un terminal est donc nécessaire.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Docker (amd64, arm64)",
            "Détails": "`docker run -p 127.0.0.1:3000:3000 -v resume-data:/app/backend/data ghcr.io/srbhr/resume-matcher:latest`"
          },
          {
            "Élément": "Depuis les sources",
            "Détails": "Python 3.14+, Node.js 26.15.1 et uv, voir [SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md)"
          },
          {
            "Élément": "Site web",
            "Détails": "[resumematcher.fyi](https://resumematcher.fyi/)"
          },
          {
            "Élément": "Code source",
            "Détails": "[srbhr/Resume-Matcher](https://github.com/srbhr/Resume-Matcher), Apache-2.0"
          },
          {
            "Élément": "Politique de confidentialité",
            "Détails": "Aucune page trouvée ; voir l’[article de l’auteur](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)"
          }
        ],
        "note": "Après le démarrage, ouvrez http://localhost:3000 et choisissez votre fournisseur d’IA dans les réglages."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent du dépôt et des notes de version ; aucune n’a été testée ici.**",
        "items": [
          "**Adaptation :** importez un PDF ou DOCX, collez une offre, validez chaque changement ou mettez plusieurs offres en file.",
          "**Vérification des faits :** la version 1.4.0 rejette les réécritures qui ajoutent ou perdent un chiffre, un nom, un outil ou une compétence ; le mode de réécriture poussée avertit du risque d’hallucination.",
          "**Outils ATS :** mise en évidence des mots-clés, score sur 100 et contrôle d’extraction du texte, sans appel à une IA.",
          "**En plus :** lettres de motivation, préparation d’entretien, modèles A4 ou US Letter et serveur MCP pour agents de code.",
          "**Interface :** anglais, espagnol, chinois, japonais, portugais du Brésil, français, coréen et arabe."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Avec un modèle sur votre machine, l’auteur indique qu’aucune requête ne transporte votre CV et que l’application ne contient aucun code d’analyse d’audience.** C’est écrit dans son [article](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/).",
          "Les CV sont stockés en clair dans une base locale ou un volume Docker, les clés d’API enregistrées sont chiffrées. L’installation et le téléchargement du modèle demandent Internet. Une configuration locale courante utilise [Ollama](/fr/power-local-llm/ollama-local-ai-review) avec le modèle proposé gemma3:4b."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Il s’agit de la description de l’auteur. PromptQuorum n’a ni observé le trafic ni audité le code."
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
          "Différence principale"
        ],
        "rows": [
          {
            "App": "[Reactive Resume](/fr/power-local-llm/reactive-resume-review)",
            "Plateformes": "Web, auto-hébergé, iOS, Android",
            "Prix / licence": "Gratuit, MIT",
            "Différence principale": "Créateur de CV et de lettres avec son éditeur, utilisable en ligne"
          },
          {
            "App": "[Dossier](/fr/power-local-llm/dossier-review)",
            "Plateformes": "Windows, Linux, auto-hébergé",
            "Prix / licence": "Gratuit, AGPL-3.0",
            "Différence principale": "Application de recherche d’emploi qui suit aussi les candidatures"
          }
        ],
        "note": "Choisissez selon l’endroit où garder vos données et l’effort d’installation accepté. Ces outils n’ont pas été comparés par des essais."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Invente-t-il des compétences ?",
            "a": "Selon l’auteur, les consignes l’interdisent et le code annule les nouveaux chiffres, mais vous restez responsable de chaque ligne envoyée."
          },
          {
            "q": "Quels formats en entrée et en sortie ?",
            "a": "PDF ou DOCX pour le CV de référence ; PDF pour le CV adapté et la lettre."
          },
          {
            "q": "Peut-il rédiger en français ?",
            "a": "Le README indique que CV et lettres peuvent être générés dans la langue de votre choix."
          },
          {
            "q": "Faut-il un serveur de base de données ?",
            "a": "Non. SQLite par défaut, PostgreSQL en option."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Resume Matcher convient à qui postule à plusieurs offres, sait lancer un conteneur Docker et veut garder son CV chez soi. Pour la confidentialité, prenez un modèle local et relisez chaque changement."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/srbhr/Resume-Matcher), lus le 2 janvier 2027.",
          "[Notes de la version 1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0), lues le 2 janvier 2027.",
          "[SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md), lu le 2 janvier 2027.",
          "[Private AI resume tailoring](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/), article de l’auteur, lu le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Test de Reactive Resume](/fr/power-local-llm/reactive-resume-review): créateur de CV open source.",
          "[Test de Dossier](/fr/power-local-llm/dossier-review): CV et suivi des candidatures.",
          "[Applications locales d’écriture et de documents comparées](/fr/power-local-llm/local-ai-writing-document-apps-compared): le tableau de la catégorie.",
          "[Annuaire des logiciels d’IA locale](/fr/directory): le catalogue complet."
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
    "originalSource": "https://resumematcher.fyi/",
    "nugget": {
      "angle": "tailoring with code checks against invented facts, on a local model",
      "fact": "Release 1.4.0 adds a fact check that drops any rewrite which adds or loses a number, name, tool or skill.",
      "sourceUrl": "https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resume-matcher-review-hero-es.webp",
    "title": "Reseña de Resume Matcher: adapta cada candidatura con un modelo local",
    "seoTitle": "Resume Matcher: adapta tu currículum con IA local",
    "intro": "Resume Matcher es una aplicación web gratuita con licencia Apache-2.0 que alojas tú y adapta una copia de tu currículum base a cada oferta, con un modelo local mediante Ollama o un proveedor en la nube. La última versión es la [1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0), del 21 de octubre de 2026, y el [repositorio](https://github.com/srbhr/Resume-Matcher) seguía cambiando el 30 de diciembre de 2026. Este artículo se basa en el repositorio, el [sitio oficial](https://resumematcher.fyi/) y la documentación del autor, leídos el 2 de enero de 2027; PromptQuorum no ha instalado ni probado la aplicación.",
    "metaDescription": "Reseña de Resume Matcher: herramienta gratuita autoalojada que adapta tu currículum a cada oferta con Ollama o un modelo en la nube. Instalación y datos.",
    "twitterDescription": "Resume Matcher adapta tu currículum a cada oferta, con un modelo local si quieres. Gratis y autoalojado.",
    "audience": "Personas que buscan empleo, se manejan con un terminal o Docker y quieren adaptar su currículum sin entregarlo a un servicio en línea.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña Resume Matcher",
    "targetKeywords": [
      "reseña Resume Matcher",
      "resume matcher",
      "adaptar currículum con IA local",
      "resume matcher ollama",
      "creador de currículum autoalojado",
      "revisión ATS código abierto",
      "resume matcher docker"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Resume Matcher reescribe una copia de tu currículum base para cada candidatura y, con Ollama, según el autor, el texto se queda en tu ordenador.** **Lo ejecutas tú con Docker o desde el código.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Se puede usar sin enviar el currículum a la nube?",
        "answer": "Sí, según el autor, si conectas Ollama u otro servidor compatible con OpenAI en tu equipo. Con un proveedor en la nube, el texto del currículum se le envía.",
        "bullets": [
          "Un currículum base y una copia adaptada por oferta.",
          "Cartas de presentación, preparación de entrevistas y exportación a PDF.",
          "Gratuito y de código abierto con Apache-2.0.",
          "Se usa en el navegador desde un contenedor Docker o el código."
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
        "label": "Antes de instalar Resume Matcher",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Resume Matcher?",
        "anchor": "what-is-resume-matcher"
      },
      {
        "label": "Cómo conseguirlo",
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
            "text": "Resume Matcher es una herramienta autoalojada que adapta tu currículum a una oferta con el modelo de IA que elijas."
          },
          {
            "type": "plain-terms",
            "text": "Subes el currículum una vez, pegas una oferta, revisas las propuestas y exportas un PDF."
          }
        ],
        "items": [
          "Mantenimiento: versión 1.4.0 el 21 de octubre de 2026 y un commit el 30 de diciembre de 2026, sin aviso de proyecto parado.",
          "Modelos: Ollama en local, o un servicio en la nube con tu clave.",
          "Controles: según el autor, el código revierte cifras inventadas y bloquea nombres, empresas y fechas.",
          "Instalación: una orden de Docker, o Python y Node desde el código."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, las notas de versión y la documentación del autor, leídos el 2 de enero de 2027. No se instaló ni se ejecutó nada, así que no se valora la calidad del texto."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Resume Matcher",
        "content": "**Decide qué modelo leerá tu currículum antes de subirlo.**",
        "items": [
          "Proveedores en la nube: según el [artículo de privacidad](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/) del autor, la aplicación no oculta datos; al leer y adaptar envía el currículum, con tus datos de contacto, al proveedor elegido.",
          "Suscripciones: el [README](https://github.com/srbhr/Resume-Matcher) avisa de que Anthropic no permite que aplicaciones de terceros usen los planes Claude Free, Pro o Max, y que la opción de plan Claude puede contar como tal.",
          "Modelos locales pequeños: el autor indica que les cuestan las ediciones estructuradas, lo que produce vistas previas fallidas, y que en la CPU de un portátil puede tardar minutos.",
          "Puntuaciones: la puntuación ATS es una fórmula propia del proyecto. No es el resultado del sistema de ninguna empresa ni predice una entrevista. Revisa cada línea antes de enviar.",
          "Red: la aplicación no tiene inicio de sesión y por defecto solo escucha en tu equipo. Déjalo así si no sabes protegerla."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-resume-matcher",
        "title": "¿Qué es Resume Matcher?",
        "content": [
          "**Resume Matcher es un backend FastAPI, una interfaz web Next.js y un archivo SQLite en tu propio hardware.** No hay que crear cuenta.",
          "Lo desarrolla [Saurabh Rai](https://github.com/srbhr) con colaboradores; se financia con donaciones y patrocinadores."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**Resume Matcher se instala con Docker o desde el código, así que necesitas un terminal.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Docker (amd64, arm64)",
            "Detalles": "`docker run -p 127.0.0.1:3000:3000 -v resume-data:/app/backend/data ghcr.io/srbhr/resume-matcher:latest`"
          },
          {
            "Elemento": "Desde el código",
            "Detalles": "Python 3.14+, Node.js 26.15.1 y uv, ver [SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md)"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[resumematcher.fyi](https://resumematcher.fyi/)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[srbhr/Resume-Matcher](https://github.com/srbhr/Resume-Matcher), Apache-2.0"
          },
          {
            "Elemento": "Política de privacidad",
            "Detalles": "No se encontró página; ver el [artículo del autor](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)"
          }
        ],
        "note": "Tras arrancar, abre http://localhost:3000 y elige tu proveedor de IA en los ajustes."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden del repositorio y las notas de versión; aquí no se ha probado ninguna.**",
        "items": [
          "**Adaptación:** sube un PDF o DOCX, pega una oferta, revisa cada cambio o pon varias ofertas en cola.",
          "**Comprobación de hechos:** la versión 1.4.0 descarta reescrituras que añadan o pierdan una cifra, un nombre, una herramienta o una competencia; el modo de reescritura intensa avisa de posibles alucinaciones.",
          "**Herramientas ATS:** resaltado de palabras clave, puntuación sobre 100 y prueba de extracción de texto, sin llamadas a la IA.",
          "**Extras:** cartas, preparación de entrevistas, plantillas A4 o US Letter y un servidor MCP para agentes de código.",
          "**Interfaz:** inglés, español, chino, japonés, portugués de Brasil, francés, coreano y árabe."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Con un modelo en tu equipo, el autor afirma que ninguna petición lleva tu currículum a ningún sitio y que la aplicación no contiene código de analítica.** Lo dice en su [artículo](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/).",
          "Los currículums se guardan sin cifrar en una base de datos local o un volumen de Docker; las claves de API guardadas van cifradas. Instalar y descargar el modelo requiere internet. Una configuración local habitual usa [Ollama](/es/power-local-llm/ollama-local-ai-review) con el modelo sugerido gemma3:4b."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Es la descripción del autor. PromptQuorum no ha observado el tráfico ni auditado el código."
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
            "App": "[Reactive Resume](/es/power-local-llm/reactive-resume-review)",
            "Plataformas": "Web, autoalojado, iOS, Android",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia clave": "Creador de currículums y cartas con editor propio, usable en línea"
          },
          {
            "App": "[Dossier](/es/power-local-llm/dossier-review)",
            "Plataformas": "Windows, Linux, autoalojado",
            "Precio / licencia": "Gratis, AGPL-3.0",
            "Diferencia clave": "Aplicación de búsqueda de empleo que además sigue las candidaturas"
          }
        ],
        "note": "Elige según dónde quieras tus datos y cuánta instalación aceptes. Estas herramientas no se han probado entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Se inventa competencias?",
            "a": "Según el desarrollador, las instrucciones lo prohíben y el código revierte cifras nuevas, pero tú respondes de cada línea que envías."
          },
          {
            "q": "¿Qué formatos entran y salen?",
            "a": "PDF o DOCX para el currículum base; PDF para el currículum adaptado y la carta."
          },
          {
            "q": "¿Puede escribir en español?",
            "a": "El README indica que currículums y cartas pueden generarse en el idioma que prefieras."
          },
          {
            "q": "¿Hace falta un servidor de base de datos?",
            "a": "No. SQLite viene por defecto y PostgreSQL es opcional."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Resume Matcher encaja con quien se presenta a varias ofertas, sabe arrancar un contenedor Docker y quiere su currículum en casa. Para la privacidad, usa un modelo local y lee cada cambio."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/srbhr/Resume-Matcher), leídos el 2 de enero de 2027.",
          "[Notas de la versión 1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0), leídas el 2 de enero de 2027.",
          "[SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md), leído el 2 de enero de 2027.",
          "[Private AI resume tailoring](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/), artículo del autor, leído el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Reactive Resume](/es/power-local-llm/reactive-resume-review): creador de currículums de código abierto.",
          "[Reseña de Dossier](/es/power-local-llm/dossier-review): currículums y seguimiento de candidaturas.",
          "[Comparativa de apps locales de escritura y documentos](/es/power-local-llm/local-ai-writing-document-apps-compared): la tabla de la categoría.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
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
    "originalSource": "https://resumematcher.fyi/",
    "nugget": {
      "angle": "tailoring with code checks against invented facts, on a local model",
      "fact": "Release 1.4.0 adds a fact check that drops any rewrite which adds or loses a number, name, tool or skill.",
      "sourceUrl": "https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resume-matcher-review-hero-pt.webp",
    "title": "Análise do Resume Matcher: adapte cada candidatura com um modelo local",
    "seoTitle": "Resume Matcher: adapte seu currículo com IA local",
    "intro": "O Resume Matcher é um aplicativo web gratuito sob Apache-2.0, hospedado por você, que adapta uma cópia do seu currículo base a cada vaga, com um modelo local via Ollama ou um provedor na nuvem. A versão mais recente é a [1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0), de 21 de outubro de 2026, e o [repositório](https://github.com/srbhr/Resume-Matcher) ainda recebia mudanças em 30 de dezembro de 2026. Este texto se baseia no repositório, no [site oficial](https://resumematcher.fyi/) e na documentação do autor, lidos em 2 de janeiro de 2027; a PromptQuorum não instalou nem testou o aplicativo.",
    "metaDescription": "Análise do Resume Matcher: ferramenta grátis auto-hospedada que adapta o currículo a cada vaga com Ollama ou modelo na nuvem. Instalação e dados.",
    "twitterDescription": "O Resume Matcher adapta seu currículo a cada vaga, com modelo local se quiser. Grátis e auto-hospedado.",
    "audience": "Quem procura emprego, se vira com terminal ou Docker e quer adaptar o currículo sem entregá-lo a um serviço on-line.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise Resume Matcher",
    "targetKeywords": [
      "análise Resume Matcher",
      "resume matcher",
      "adaptar currículo com IA local",
      "resume matcher ollama",
      "criador de currículo auto-hospedado",
      "verificação ATS código aberto",
      "resume matcher docker"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**O Resume Matcher reescreve uma cópia do seu currículo base para cada candidatura e, com o Ollama, segundo o autor, o texto fica no seu computador.** **Você mesmo o executa com Docker ou a partir do código.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Dá para usar sem enviar o currículo para a nuvem?",
        "answer": "Sim, segundo o autor, conectando o Ollama ou outro servidor compatível com a OpenAI na sua máquina. Com um provedor na nuvem, o texto do currículo é enviado a ele.",
        "bullets": [
          "Um currículo base e uma cópia adaptada por vaga.",
          "Cartas de apresentação, preparação para entrevista e exportação em PDF.",
          "Gratuito e de código aberto sob Apache-2.0.",
          "Usado no navegador a partir de um contêiner Docker ou do código."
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
        "label": "Antes de instalar o Resume Matcher",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Resume Matcher?",
        "anchor": "what-is-resume-matcher"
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
        "label": "Veredicto",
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
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Resume Matcher é uma ferramenta auto-hospedada que ajusta seu currículo a uma vaga com o modelo de IA que você escolher."
          },
          {
            "type": "plain-terms",
            "text": "Você envia o currículo uma vez, cola o anúncio, revisa as sugestões e exporta um PDF."
          }
        ],
        "items": [
          "Manutenção: versão 1.4.0 em 21 de outubro de 2026 e um commit em 30 de dezembro de 2026, sem aviso de projeto parado.",
          "Modelos: Ollama local ou um serviço na nuvem com sua chave.",
          "Verificações: segundo o autor, o código desfaz números inventados e trava nomes, empregadores e datas.",
          "Instalação: um comando Docker, ou Python e Node a partir do código."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no repositório, nas notas de versão e na documentação do autor, lidos em 2 de janeiro de 2027. Nada foi instalado nem executado, então a qualidade do texto não é avaliada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Resume Matcher",
        "content": "**Decida qual modelo vai ler seu currículo antes de enviá-lo.**",
        "items": [
          "Provedores na nuvem: segundo o [artigo de privacidade](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/) do autor, o aplicativo não oculta nada; a leitura e a adaptação mandam o currículo, com contatos, ao provedor escolhido.",
          "Assinaturas: o [README](https://github.com/srbhr/Resume-Matcher) avisa que a Anthropic não permite que aplicativos de terceiros usem os planos Claude Free, Pro ou Max, e que a opção de plano Claude pode contar como isso.",
          "Modelos locais pequenos: o autor diz que eles têm dificuldade com as edições estruturadas, o que gera prévias com falha, e que na CPU de um notebook pode levar minutos.",
          "Notas: a nota ATS é uma fórmula do próprio projeto. Não é o resultado do sistema de nenhuma empresa nem prevê entrevista. Revise cada linha antes de enviar.",
          "Rede: o aplicativo não tem login e por padrão só aceita conexões da sua máquina. Deixe assim se não souber protegê-lo."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-resume-matcher",
        "title": "O que é o Resume Matcher?",
        "content": [
          "**O Resume Matcher é um backend FastAPI, uma interface web Next.js e um arquivo SQLite no seu próprio hardware.** Não há conta para criar.",
          "É desenvolvido por [Saurabh Rai](https://github.com/srbhr) com colaboradores; doações e patrocinadores o financiam."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**O Resume Matcher é instalado com Docker ou a partir do código, portanto exige terminal.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Docker (amd64, arm64)",
            "Detalhes": "`docker run -p 127.0.0.1:3000:3000 -v resume-data:/app/backend/data ghcr.io/srbhr/resume-matcher:latest`"
          },
          {
            "Item": "Pelo código",
            "Detalhes": "Python 3.14+, Node.js 26.15.1 e uv, veja o [SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md)"
          },
          {
            "Item": "Site",
            "Detalhes": "[resumematcher.fyi](https://resumematcher.fyi/)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[srbhr/Resume-Matcher](https://github.com/srbhr/Resume-Matcher), Apache-2.0"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "Nenhuma página encontrada; veja o [artigo do autor](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)"
          }
        ],
        "note": "Depois de iniciar, abra http://localhost:3000 e escolha o provedor de IA nas configurações."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm do repositório e das notas de versão; nenhum foi testado aqui.**",
        "items": [
          "**Adaptação:** envie um PDF ou DOCX, cole a vaga, revise cada mudança ou coloque várias vagas na fila.",
          "**Checagem de fatos:** a versão 1.4.0 descarta reescritas que acrescentem ou percam um número, nome, ferramenta ou habilidade; o modo de reescrita intensa alerta para alucinações.",
          "**Ferramentas ATS:** destaque de palavras-chave, nota de 0 a 100 e teste de extração de texto, sem chamar a IA.",
          "**Extras:** cartas, preparação para entrevista, modelos em A4 ou US Letter e um servidor MCP para agentes de código.",
          "**Interface:** inglês, espanhol, chinês, japonês, português do Brasil, francês, coreano e árabe."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Com um modelo na sua máquina, o autor afirma que nenhuma requisição leva seu currículo a lugar algum e que o app não contém código de análise.** Está no [artigo](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/) dele.",
          "Os currículos ficam sem criptografia num banco local ou volume Docker; as chaves de API salvas são criptografadas. Instalar e baixar o modelo exige internet. Uma configuração local comum usa o [Ollama](/pt/power-local-llm/ollama-local-ai-review) com o modelo sugerido gemma3:4b."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta é a descrição do autor. A PromptQuorum não observou o tráfego nem auditou o código."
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
            "App": "[Reactive Resume](/pt/power-local-llm/reactive-resume-review)",
            "Plataformas": "Web, auto-hospedado, iOS, Android",
            "Preço / licença": "Grátis, MIT",
            "Principal diferença": "Criador de currículos e cartas com editor próprio, também on-line"
          },
          {
            "App": "[Dossier](/pt/power-local-llm/dossier-review)",
            "Plataformas": "Windows, Linux, auto-hospedado",
            "Preço / licença": "Grátis, AGPL-3.0",
            "Principal diferença": "App de busca de emprego que também acompanha candidaturas"
          }
        ],
        "note": "Escolha por onde quer guardar os dados e quanto de instalação aceita. As ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Ele inventa habilidades?",
            "a": "Segundo o desenvolvedor, as instruções proíbem e o código desfaz números novos, mas a responsabilidade por cada linha enviada é sua."
          },
          {
            "q": "Que formatos entram e saem?",
            "a": "PDF ou DOCX para o currículo base; PDF para o currículo adaptado e a carta."
          },
          {
            "q": "Escreve em português?",
            "a": "O README diz que currículos e cartas podem ser gerados no idioma de sua preferência."
          },
          {
            "q": "Preciso de um servidor de banco de dados?",
            "a": "Não. O padrão é SQLite; PostgreSQL é opcional."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "O Resume Matcher serve para quem se candidata a várias vagas, sabe subir um contêiner Docker e quer manter o currículo em casa. Pela privacidade, use um modelo local e leia cada mudança."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/srbhr/Resume-Matcher), lidos em 2 de janeiro de 2027.",
          "[Notas da versão 1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0), lidas em 2 de janeiro de 2027.",
          "[SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md), lido em 2 de janeiro de 2027.",
          "[Private AI resume tailoring](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/), artigo do autor, lido em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Reactive Resume](/pt/power-local-llm/reactive-resume-review): criador de currículos de código aberto.",
          "[Análise do Dossier](/pt/power-local-llm/dossier-review): currículos e acompanhamento de candidaturas.",
          "[Comparativo de apps locais de escrita e documentos](/pt/power-local-llm/local-ai-writing-document-apps-compared): a tabela da categoria.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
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
    "originalSource": "https://resumematcher.fyi/",
    "nugget": {
      "angle": "tailoring with code checks against invented facts, on a local model",
      "fact": "Release 1.4.0 adds a fact check that drops any rewrite which adds or loses a number, name, tool or skill.",
      "sourceUrl": "https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resume-matcher-review-hero-ja.webp",
    "title": "Resume Matcherレビュー：ローカルモデルで応募ごとに最適化",
    "seoTitle": "Resume Matcherレビュー：ローカルAIで職務経歴を最適化",
    "intro": "Resume Matcherは、自分で動かすApache-2.0の無料Webアプリで、基本の職務経歴書のコピーを求人ごとに書き直します。Ollama経由のローカルモデルかクラウドの事業者を使えます。最新版は2026年10月21日の[1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0)で、[リポジトリ](https://github.com/srbhr/Resume-Matcher)は2026年12月30日にも更新されています。本記事は2027年1月2日に読んだリポジトリ、[公式サイト](https://resumematcher.fyi/)、開発者の文書に基づきます。PromptQuorumはインストールも試用もしていません。",
    "metaDescription": "Resume Matcherレビュー。求人ごとに職務経歴書を書き直す無料のセルフホストツール。Ollamaかクラウドモデルに対応。導入、データの流れ、注意点を解説。",
    "twitterDescription": "Resume Matcherは求人ごとに職務経歴書を調整。ローカルモデルも使える無料のセルフホストツール。",
    "audience": "ターミナルやDockerを扱え、職務経歴書をオンラインサービスに預けずに調整したい求職者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resume Matcher レビュー",
    "targetKeywords": [
      "Resume Matcher レビュー",
      "resume matcher",
      "職務経歴書 ローカルAI",
      "resume matcher ollama",
      "職務経歴書 セルフホスト",
      "ATS チェック オープンソース",
      "resume matcher docker"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Resume Matcherは応募ごとに基本の職務経歴書のコピーを書き直し、開発者によれば、Ollamaを使えば文章は手元のパソコンに残ります。** **Dockerかソースから自分で起動します。**",
    "quickAnswerTop": {
      "ja": {
        "question": "職務経歴書をクラウドに送らずに使えますか？",
        "answer": "開発者によれば、手元でOllamaなどのOpenAI互換サーバーを接続すれば可能です。クラウド事業者を使う場合は本文が送られます。",
        "bullets": [
          "基本の経歴書1つから、求人ごとの版を作成。",
          "カバーレター、面接準備、PDF出力。",
          "Apache-2.0の無料オープンソース。",
          "Dockerコンテナかソースから起動し、ブラウザで操作。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "すぐわかる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Resume Matcherを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Resume Matcherとは",
        "anchor": "what-is-resume-matcher"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "主な機能",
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
            "text": "Resume Matcherは、選んだAIモデルで職務経歴書を求人内容に合わせるセルフホスト型ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "経歴書を一度読み込み、求人を貼り付け、提案を確認してPDFに出力します。"
          }
        ],
        "items": [
          "更新状況：2026年10月21日に1.4.0、12月30日にコミットがあり、停滞の注意表示は不要です。",
          "モデル：ローカルのOllamaか、自分のキーを使うクラウドサービス。",
          "チェック：開発者によれば、作られた数字はコードが元に戻し、氏名・勤務先・日付は固定されます。",
          "導入：Dockerコマンド1つ、またはソースからPythonとNode。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリ、リリースノート、開発者の文書を2027年1月2日に確認した内容です。導入も実行もしていないため、文章の質は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Resume Matcherを入れる前に",
        "content": "**読み込む前に、どのモデルに経歴書を読ませるかを決めてください。**",
        "items": [
          "クラウド事業者：開発者の[プライバシー記事](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)によるとアプリは伏せ字処理をせず、解析や調整では連絡先を含む経歴書が選んだ事業者に送られます。",
          "サブスクリプション：[README](https://github.com/srbhr/Resume-Matcher)は、Anthropicが他社アプリによるClaude Free・Pro・Max経由の利用を認めておらず、Claudeプラン接続がこれに当たる可能性があると注意しています。",
          "小さなローカルモデル：開発者によると構造化された編集が苦手でプレビューが失敗することがあり、ノートPCのCPUでは数分かかる場合があります。",
          "スコア：ATSスコアはこのプロジェクト独自の計算式です。企業の選考システムの結果ではなく、面接を保証も予測もしません。送る前に全行を確認してください。",
          "ネットワーク：ログイン機能がなく、初期状態では自分のパソコンからしか接続できません。保護できないならそのままにしてください。"
        ],
        "note": "2027年1月2日確認。"
      },
      "overview": {
        "id": "what-is-resume-matcher",
        "title": "Resume Matcherとは",
        "content": [
          "**Resume Matcherは、FastAPIのバックエンド、Next.jsの画面、SQLiteファイルを手元の機器で動かします。**アカウント作成は不要です。",
          "開発は[Saurabh Rai](https://github.com/srbhr)氏と協力者で、寄付とスポンサーが支えています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**導入はDockerかソースからで、ターミナル操作が必要です。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Docker（amd64、arm64）",
            "内容": "`docker run -p 127.0.0.1:3000:3000 -v resume-data:/app/backend/data ghcr.io/srbhr/resume-matcher:latest`"
          },
          {
            "項目": "ソースから",
            "内容": "Python 3.14以降、Node.js 26.15.1、uv。[SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md)参照"
          },
          {
            "項目": "公式サイト",
            "内容": "[resumematcher.fyi](https://resumematcher.fyi/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[srbhr/Resume-Matcher](https://github.com/srbhr/Resume-Matcher)、Apache-2.0"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "専用ページは見つかりません。[開発者の記事](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)を参照"
          }
        ],
        "note": "起動後にhttp://localhost:3000を開き、設定でAIの接続先を選びます。"
      },
      "features": {
        "id": "key-features",
        "title": "主な機能",
        "content": "**以下はリポジトリとリリースノートの記載で、本記事では試していません。**",
        "items": [
          "**調整：**PDFかDOCXを読み込み、求人を貼り付けて変更を一つずつ確認。複数の求人を順番待ちにもできます。",
          "**事実チェック：**1.4.0は数字・名称・ツール・スキルが増減する書き換えを破棄します。大幅な書き換えモードには幻覚の警告があります。",
          "**ATS機能：**キーワード強調、100点満点のスコア、テキスト抽出の確認。いずれもAIを呼びません。",
          "**その他：**カバーレター、面接準備、A4とUSレターのテンプレート、コーディングエージェント向けMCPサーバー。",
          "**表示言語：**英語、スペイン語、中国語、日本語、ブラジルポルトガル語、フランス語、韓国語、アラビア語。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**開発者は、手元のモデルを使えば経歴書を外へ運ぶ通信はなく、アプリに解析用コードもないと述べています。**出典は[開発者の記事](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)です。",
          "経歴書はローカルのデータベースかDockerボリュームに暗号化せず保存され、保存したAPIキーは暗号化されます。導入とモデル取得にはネット接続が必要です。ローカル構成では[Ollama](/ja/power-local-llm/ollama-local-ai-review)と推奨モデルgemma3:4bがよく使われます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "開発者の説明です。PromptQuorumは通信の観察もコード監査もしていません。"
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
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[Reactive Resume](/ja/power-local-llm/reactive-resume-review)",
            "対応環境": "Web、セルフホスト、iOS、Android",
            "価格／ライセンス": "無料、MIT",
            "主な違い": "独自の編集画面を持つ経歴書・カバーレター作成ツール。オンラインでも利用可"
          },
          {
            "アプリ": "[Dossier](/ja/power-local-llm/dossier-review)",
            "対応環境": "Windows、Linux、セルフホスト",
            "価格／ライセンス": "無料、AGPL-3.0",
            "主な違い": "応募状況の管理もできる就職活動アプリ"
          }
        ],
        "note": "データの置き場所と導入の手間で選んでください。ツール同士の比較試験はしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "ないスキルを書き加えますか？",
            "a": "開発元によれば、指示で禁止され、新しい数字はコードが戻しますが、送る内容の責任は本人にあります。"
          },
          {
            "q": "入出力の形式は？",
            "a": "基本の経歴書はPDFかDOCX、調整後の経歴書とカバーレターはPDFです。"
          },
          {
            "q": "日本式の履歴書様式はありますか？",
            "a": "READMEのテンプレート一覧に日本式の履歴書様式はありません。職務経歴書の下書きや英文レジュメ向けと考えてください。"
          },
          {
            "q": "データベースサーバーは必要ですか？",
            "a": "不要です。標準はSQLiteで、PostgreSQLは任意です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Resume Matcherは、複数社に応募し、Dockerを起動でき、経歴書を手元に置きたい人に向いています。ローカルモデルを使い、変更はすべて読んでください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/srbhr/Resume-Matcher)、2027年1月2日確認。",
          "[1.4.0のリリースノート](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0)、2027年1月2日確認。",
          "[SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md)、2027年1月2日確認。",
          "[Private AI resume tailoring](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)、開発者の記事、2027年1月2日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Reactive Resumeレビュー](/ja/power-local-llm/reactive-resume-review): オープンソースの経歴書作成ツール。",
          "[Dossierレビュー](/ja/power-local-llm/dossier-review): 経歴書と応募管理。",
          "[ローカル文章・文書アプリの比較](/ja/power-local-llm/local-ai-writing-document-apps-compared): カテゴリーの比較表。",
          "[ローカルAIソフト一覧](/ja/directory): 全カタログ。"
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
    "originalSource": "https://resumematcher.fyi/",
    "nugget": {
      "angle": "tailoring with code checks against invented facts, on a local model",
      "fact": "Release 1.4.0 adds a fact check that drops any rewrite which adds or loses a number, name, tool or skill.",
      "sourceUrl": "https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resume-matcher-review-hero-zh.webp",
    "title": "Resume Matcher 评测：用本地模型为每个职位定制简历",
    "seoTitle": "Resume Matcher 评测：用本地 AI 定制简历",
    "intro": "Resume Matcher 是一款需自行部署的 Apache-2.0 免费网页应用，按每个招聘启事改写你主简历的副本，可通过 Ollama 使用本地模型，也可接云端服务商。最新版本是 2026 年 10 月 21 日发布的 [1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0)，[代码仓库](https://github.com/srbhr/Resume-Matcher)在 2026 年 12 月 30 日仍有更新。本文依据 2027 年 1 月 2 日阅读的仓库、[官网](https://resumematcher.fyi/)和开发者文档；PromptQuorum 未安装或测试该应用。",
    "metaDescription": "Resume Matcher 评测：免费自托管工具，按招聘启事定制简历，支持 Ollama 本地模型或云端模型。介绍安装方式、数据流向、简历存储位置和使用前的注意事项。",
    "twitterDescription": "Resume Matcher 按每个职位定制简历，可用本地模型，免费自托管。",
    "audience": "会用终端或 Docker、希望不把简历交给在线服务就能定制简历的求职者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resume Matcher 评测",
    "targetKeywords": [
      "Resume Matcher 评测",
      "resume matcher",
      "本地 AI 改简历",
      "resume matcher ollama",
      "自托管简历工具",
      "开源 ATS 检查",
      "resume matcher docker"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Resume Matcher 为每次投递改写一份主简历副本，开发者称，配合 Ollama 时文字留在你自己的电脑上。** **需要用 Docker 或源码自行运行。**",
    "quickAnswerTop": {
      "zh": {
        "question": "能否不把简历发到云端使用？",
        "answer": "据开发者称可以：在本机接入 Ollama 或其他兼容 OpenAI 的服务器即可。若选云端服务商，简历文字会发送给它。",
        "bullets": [
          "一份主简历，每个职位一份定制版。",
          "支持求职信、面试准备和 PDF 导出。",
          "采用 Apache-2.0 的免费开源软件。",
          "通过 Docker 容器或源码运行，在浏览器中使用。"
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
        "label": "安装 Resume Matcher 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 Resume Matcher？",
        "anchor": "what-is-resume-matcher"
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
            "text": "Resume Matcher 是自托管工具，用你选择的 AI 模型让简历贴合职位描述。"
          },
          {
            "type": "plain-terms",
            "text": "上传一次简历，粘贴招聘启事，审核修改建议，导出 PDF。"
          }
        ],
        "items": [
          "维护情况：2026 年 10 月 21 日发布 1.4.0，12 月 30 日仍有提交，无需停更提示。",
          "模型：本地 Ollama，或用自己密钥的云端服务。",
          "校验：开发者称代码会撤销虚构的数字，姓名、公司和日期被锁定。",
          "安装：一条 Docker 命令，或用源码配合 Python 和 Node。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据仓库、版本说明和开发者文档，阅读于 2027 年 1 月 2 日。未安装也未运行，因此不评价文字质量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Resume Matcher 之前",
        "content": "**上传前先决定让哪个模型读你的简历。**",
        "items": [
          "云端服务商：开发者的[隐私文章](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)称应用不做脱敏，解析和定制时会把含联系方式的简历发给所选服务商。",
          "订阅账号：[README](https://github.com/srbhr/Resume-Matcher) 提醒，Anthropic 不允许第三方应用通过 Claude Free、Pro 或 Max 套餐发送请求，使用 Claude 套餐的选项可能属于此类。",
          "小型本地模型：开发者称它们较难完成结构化修改，表现为预览失败；在笔记本 CPU 上可能要几分钟。",
          "分数：ATS 分数是该项目自定的公式，并非任何雇主系统的结果，也不能预测面试机会。投递前请逐行核对。",
          "网络：应用没有登录功能，默认只允许本机访问。若不会加固，请保持默认。"
        ],
        "note": "阅读于 2027 年 1 月 2 日。"
      },
      "overview": {
        "id": "what-is-resume-matcher",
        "title": "什么是 Resume Matcher？",
        "content": [
          "**Resume Matcher 由 FastAPI 后端、Next.js 网页界面和一个 SQLite 文件组成，运行在你自己的设备上。**无需注册账号。",
          "由 [Saurabh Rai](https://github.com/srbhr) 与贡献者开发，靠捐赠和赞助支持。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**通过 Docker 或源码安装，因此需要使用终端。**",
        "columns": [
          "项目",
          "内容"
        ],
        "rows": [
          {
            "项目": "Docker（amd64、arm64）",
            "内容": "`docker run -p 127.0.0.1:3000:3000 -v resume-data:/app/backend/data ghcr.io/srbhr/resume-matcher:latest`"
          },
          {
            "项目": "源码安装",
            "内容": "Python 3.14+、Node.js 26.15.1 和 uv，见 [SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md)"
          },
          {
            "项目": "官网",
            "内容": "[resumematcher.fyi](https://resumematcher.fyi/)"
          },
          {
            "项目": "源代码",
            "内容": "[srbhr/Resume-Matcher](https://github.com/srbhr/Resume-Matcher)，Apache-2.0"
          },
          {
            "项目": "隐私政策",
            "内容": "未找到专门页面；见[开发者文章](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)"
          }
        ],
        "note": "启动后打开 http://localhost:3000，在设置中选择 AI 服务。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自仓库和版本说明，本文未做测试。**",
        "items": [
          "**定制：**上传 PDF 或 DOCX，粘贴招聘启事，逐条审核，也可把多个职位排队处理。",
          "**事实校验：**1.4.0 版会丢弃增减数字、名称、工具或技能的改写；深度改写模式附有幻觉警告。",
          "**ATS 工具：**关键词高亮、百分制评分和文本提取检查，均不调用 AI。",
          "**其他：**求职信、面试准备、A4 或 US Letter 模板，以及供编程代理使用的 MCP 服务器。",
          "**界面语言：**英语、西班牙语、中文、日语、巴西葡萄牙语、法语、韩语和阿拉伯语。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**开发者称，使用本机模型时没有任何请求会把简历带出设备，应用也不含统计分析代码。**见其[文章](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)。",
          "简历以未加密形式存放在本地数据库或 Docker 卷中，已保存的 API 密钥则加密。安装和下载模型需要联网。常见的本地方案是 [Ollama](/zh/power-local-llm/ollama-local-ai-review) 搭配建议模型 gemma3:4b。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上为开发者的说明。PromptQuorum 未监测网络流量，也未审计代码。"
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
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Reactive Resume](/zh/power-local-llm/reactive-resume-review)",
            "平台": "网页、自托管、iOS、Android",
            "价格／许可证": "免费，MIT",
            "主要区别": "自带编辑器的简历与求职信制作工具，可在线使用"
          },
          {
            "应用": "[Dossier](/zh/power-local-llm/dossier-review)",
            "平台": "Windows、Linux、自托管",
            "价格／许可证": "免费，AGPL-3.0",
            "主要区别": "同时管理投递记录的求职应用"
          }
        ],
        "note": "按数据存放位置和可接受的安装难度选择。这些工具未做相互对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "会虚构技能吗？",
            "a": "据开发者称，提示词禁止虚构，代码也会撤销新增数字，但投出的每一行仍由你负责。"
          },
          {
            "q": "支持哪些输入输出格式？",
            "a": "主简历支持 PDF 或 DOCX；定制简历和求职信导出为 PDF。"
          },
          {
            "q": "能写中文简历吗？",
            "a": "README 称可以用你偏好的语言生成简历和求职信。"
          },
          {
            "q": "需要数据库服务器吗？",
            "a": "不需要。默认使用 SQLite，PostgreSQL 为可选。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Resume Matcher 适合投递多个职位、会启动 Docker 容器并想把简历留在自己手里的人。重视隐私就用本地模型，并逐条阅读修改。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[仓库与 README](https://github.com/srbhr/Resume-Matcher)，阅读于 2027 年 1 月 2 日。",
          "[1.4.0 版本说明](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0)，阅读于 2027 年 1 月 2 日。",
          "[SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md)，阅读于 2027 年 1 月 2 日。",
          "[Private AI resume tailoring](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)，开发者文章，阅读于 2027 年 1 月 2 日。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Reactive Resume 评测](/zh/power-local-llm/reactive-resume-review): 开源简历制作工具。",
          "[Dossier 评测](/zh/power-local-llm/dossier-review): 简历与投递管理。",
          "[本地写作与文档应用对比](/zh/power-local-llm/local-ai-writing-document-apps-compared): 类别对比表。",
          "[本地 AI 软件目录](/zh/directory): 完整目录。"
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
    "originalSource": "https://resumematcher.fyi/",
    "nugget": {
      "angle": "tailoring with code checks against invented facts, on a local model",
      "fact": "Release 1.4.0 adds a fact check that drops any rewrite which adds or loses a number, name, tool or skill.",
      "sourceUrl": "https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resume-matcher-review-hero-ar.webp",
    "title": "مراجعة Resume Matcher: خصّص كل طلب توظيف بنموذج محلي",
    "seoTitle": "مراجعة Resume Matcher: سيرة ذاتية مخصصة بذكاء محلي",
    "intro": "Resume Matcher تطبيق ويب مجاني برخصة Apache-2.0 تشغّله بنفسك، يكيّف نسخة من سيرتك الأساسية مع كل إعلان وظيفة، بنموذج محلي عبر Ollama أو بمزوّد سحابي. أحدث إصدار هو [1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0) بتاريخ 21 أكتوبر 2026، وكان [المستودع](https://github.com/srbhr/Resume-Matcher) لا يزال يتغير في 30 ديسمبر 2026. تستند هذه المراجعة إلى المستودع و[الموقع الرسمي](https://resumematcher.fyi/) ووثائق المطوّر، قُرئت في 2 يناير 2027؛ ولم يثبّت PromptQuorum التطبيق أو يختبره.",
    "metaDescription": "مراجعة Resume Matcher: أداة مجانية ذاتية الاستضافة تكيّف سيرتك مع كل وظيفة عبر Ollama أو نموذج سحابي. التثبيت وتدفق البيانات والقيود.",
    "twitterDescription": "يكيّف Resume Matcher سيرتك مع كل وظيفة، بنموذج محلي إن شئت. مجاني وذاتي الاستضافة.",
    "audience": "الباحثون عن عمل ممن يجيدون الطرفية أو Docker ويريدون تخصيص سيرتهم دون تسليمها لخدمة على الإنترنت.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Resume Matcher",
    "targetKeywords": [
      "مراجعة Resume Matcher",
      "resume matcher",
      "تخصيص السيرة الذاتية بذكاء محلي",
      "resume matcher ollama",
      "أداة سيرة ذاتية ذاتية الاستضافة",
      "فحص ATS مفتوح المصدر",
      "resume matcher docker"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**يعيد Resume Matcher صياغة نسخة من سيرتك الأساسية لكل وظيفة تتقدم لها، ومع Ollama يبقى النص على حاسوبك بحسب المطوّر.** **تشغّله بنفسك عبر Docker أو من الشيفرة المصدرية.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن استخدامه دون إرسال السيرة إلى السحابة؟",
        "answer": "نعم بحسب المطوّر، إذا ربطت Ollama أو خادمًا متوافقًا مع OpenAI على جهازك. أما مع مزوّد سحابي فيُرسل نص السيرة إليه.",
        "bullets": [
          "سيرة أساسية واحدة ونسخة مخصصة لكل إعلان.",
          "خطابات تقديم وتحضير للمقابلة وتصدير PDF.",
          "مجاني ومفتوح المصدر برخصة Apache-2.0.",
          "يُستخدم في المتصفح من حاوية Docker أو من الشيفرة."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Resume Matcher",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هي Resume Matcher؟",
        "anchor": "what-is-resume-matcher"
      },
      {
        "label": "الحصول عليها",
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
            "text": "Resume Matcher أداة ذاتية الاستضافة تلائم سيرتك مع وصف الوظيفة بنموذج ذكاء اصطناعي تختاره."
          },
          {
            "type": "plain-terms",
            "text": "ترفع سيرتك مرة واحدة وتلصق الإعلان وتراجع الاقتراحات ثم تصدّر ملف PDF."
          }
        ],
        "items": [
          "الصيانة: صدر 1.4.0 في 21 أكتوبر 2026 وهناك تعديل في 30 ديسمبر 2026، فلا حاجة إلى تحذير من مشروع متوقف.",
          "النماذج: Ollama محليًا، أو خدمة سحابية بمفتاحك.",
          "الفحوص: بحسب المطوّر، تلغي الشيفرة الأرقام المختلقة وتقفل الأسماء وجهات العمل والتواريخ.",
          "التثبيت: أمر Docker واحد، أو Python وNode من المصدر."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى المستودع وملاحظات الإصدار ووثائق المطوّر، قُرئت في 2 يناير 2027. لم يُثبَّت شيء ولم يُشغَّل، لذا لا نقيّم جودة الكتابة."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Resume Matcher",
        "content": "**قرّر أي نموذج سيقرأ سيرتك قبل رفعها.**",
        "items": [
          "المزوّدون السحابيون: تذكر [مقالة الخصوصية](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/) للمطوّر أن التطبيق لا يحجب أي بيانات، فيُرسل التحليل والتخصيص سيرتك بما فيها بيانات الاتصال إلى المزوّد المختار.",
          "الاشتراكات: ينبّه [README](https://github.com/srbhr/Resume-Matcher) إلى أن Anthropic لا تسمح لتطبيقات الطرف الثالث بتمرير الطلبات عبر خطط Claude Free أو Pro أو Max، وأن خيار خطة Claude قد يُعد كذلك.",
          "النماذج المحلية الصغيرة: يقول المطوّر إنها تتعثر في التعديلات المنظمة فتفشل المعاينة، وإن معالج الحاسوب المحمول قد يستغرق دقائق.",
          "الدرجات: درجة ATS معادلة خاصة بالمشروع، وليست نتيجة نظام أي جهة توظيف ولا تتنبأ بمقابلة. راجع كل سطر قبل الإرسال.",
          "الشبكة: لا يوجد تسجيل دخول، ولا يقبل التطبيق افتراضيًا إلا اتصالات جهازك. أبقه كذلك ما لم تعرف كيف تحميه."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-resume-matcher",
        "title": "ما هي Resume Matcher؟",
        "content": [
          "**يتكوّن Resume Matcher من خلفية FastAPI وواجهة ويب Next.js وملف SQLite على جهازك.** ولا يلزم إنشاء حساب.",
          "يطوّره [Saurabh Rai](https://github.com/srbhr) مع مساهمين، وتموّله التبرعات والرعاة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول عليها",
        "content": "**يُثبَّت Resume Matcher عبر Docker أو من المصدر، لذا تلزم الطرفية.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "Docker (amd64, arm64)",
            "التفاصيل": "`docker run -p 127.0.0.1:3000:3000 -v resume-data:/app/backend/data ghcr.io/srbhr/resume-matcher:latest`"
          },
          {
            "البند": "من المصدر",
            "التفاصيل": "Python 3.14+ وNode.js 26.15.1 وuv، راجع [SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[resumematcher.fyi](https://resumematcher.fyi/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[srbhr/Resume-Matcher](https://github.com/srbhr/Resume-Matcher)، ‏Apache-2.0"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "لم نجد صفحة؛ راجع [مقالة المطوّر](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)"
          }
        ],
        "note": "بعد التشغيل افتح http://localhost:3000 واختر مزوّد الذكاء الاصطناعي من الإعدادات."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الوظائف من المستودع وملاحظات الإصدار، ولم تُختبر هنا.**",
        "items": [
          "**التخصيص:** ارفع ملف PDF أو DOCX والصق الإعلان وراجع كل تغيير، أو ضع عدة إعلانات في طابور.",
          "**تدقيق الحقائق:** يرفض الإصدار 1.4.0 أي إعادة صياغة تضيف أو تحذف رقمًا أو اسمًا أو أداة أو مهارة، ويحمل وضع إعادة الكتابة المكثفة تحذيرًا من الاختلاق.",
          "**أدوات ATS:** إبراز الكلمات المفتاحية ودرجة من 100 وفحص استخراج النص، دون أي استدعاء للذكاء الاصطناعي.",
          "**إضافات:** خطابات تقديم وتحضير للمقابلة وقوالب A4 أو US Letter وخادم MCP لوكلاء البرمجة.",
          "**الواجهة:** الإنجليزية والإسبانية والصينية واليابانية والبرتغالية البرازيلية والفرنسية والكورية والعربية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**مع نموذج على جهازك يقول المطوّر إن أي طلب لا يحمل سيرتك إلى الخارج وإن التطبيق لا يتضمن شيفرة تحليلات.** وذلك في [مقالته](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/).",
          "تُحفظ السير دون تشفير في قاعدة بيانات محلية أو وحدة تخزين Docker، أما مفاتيح API المحفوظة فمشفرة. ويحتاج التثبيت وتنزيل النموذج إلى الإنترنت. والإعداد المحلي الشائع هو [Ollama](/ar/power-local-llm/ollama-local-ai-review) مع النموذج المقترح gemma3:4b."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "هذا وصف المطوّر. لم يراقب PromptQuorum حركة الشبكة ولم يدقق الشيفرة."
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[Reactive Resume](/ar/power-local-llm/reactive-resume-review)",
            "المنصات": "ويب، استضافة ذاتية، iOS، أندرويد",
            "السعر / الترخيص": "مجاني، MIT",
            "الفرق الأساسي": "منشئ سير وخطابات بمحرر خاص، ويمكن استخدامه عبر الإنترنت"
          },
          {
            "التطبيق": "[Dossier](/ar/power-local-llm/dossier-review)",
            "المنصات": "ويندوز، لينكس، استضافة ذاتية",
            "السعر / الترخيص": "مجاني، AGPL-3.0",
            "الفرق الأساسي": "تطبيق للبحث عن عمل يتابع الطلبات أيضًا"
          }
        ],
        "note": "اختر بحسب مكان حفظ بياناتك ومقدار الإعداد الذي تقبله. لم تُختبر هذه الأدوات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يختلق مهارات؟",
            "a": "بحسب المطوّر، التعليمات تمنع ذلك والشيفرة تلغي الأرقام الجديدة، لكنك تبقى مسؤولًا عن كل سطر ترسله."
          },
          {
            "q": "ما صيغ الإدخال والإخراج؟",
            "a": "PDF أو DOCX للسيرة الأساسية، وPDF للسيرة المخصصة وخطاب التقديم."
          },
          {
            "q": "هل يكتب بالعربية؟",
            "a": "يذكر README أنه يمكن إنشاء السير والخطابات باللغة التي تفضلها، والعربية من لغات الواجهة."
          },
          {
            "q": "هل أحتاج إلى خادم قاعدة بيانات؟",
            "a": "لا. SQLite هو الافتراضي، وPostgreSQL اختياري."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Resume Matcher من يتقدم لعدة وظائف ويستطيع تشغيل حاوية Docker ويريد إبقاء سيرته لديه. للخصوصية استخدم نموذجًا محليًا واقرأ كل تغيير."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/srbhr/Resume-Matcher)، قُرئا في 2 يناير 2027.",
          "[ملاحظات الإصدار 1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0)، قُرئت في 2 يناير 2027.",
          "[SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md)، قُرئ في 2 يناير 2027.",
          "[Private AI resume tailoring](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)، مقالة المطوّر، قُرئت في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Reactive Resume](/ar/power-local-llm/reactive-resume-review): منشئ سير مفتوح المصدر.",
          "[مراجعة Dossier](/ar/power-local-llm/dossier-review): السير ومتابعة الطلبات.",
          "[مقارنة تطبيقات الكتابة والمستندات المحلية](/ar/power-local-llm/local-ai-writing-document-apps-compared): جدول الفئة.",
          "[دليل برمجيات الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل."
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
    "originalSource": "https://resumematcher.fyi/",
    "nugget": {
      "angle": "tailoring with code checks against invented facts, on a local model",
      "fact": "Release 1.4.0 adds a fact check that drops any rewrite which adds or loses a number, name, tool or skill.",
      "sourceUrl": "https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/resume-matcher-review-hero-ko.webp",
    "title": "Resume Matcher 리뷰: 로컬 모델로 지원서마다 맞춤 이력서",
    "seoTitle": "Resume Matcher 리뷰: 로컬 AI로 이력서 맞춤 작성",
    "intro": "Resume Matcher는 직접 운영하는 Apache-2.0 무료 웹 앱으로, 기본 이력서의 사본을 채용 공고마다 맞춰 고칩니다. Ollama를 통한 로컬 모델이나 클라우드 업체를 쓸 수 있습니다. 최신 버전은 2026년 10월 21일 자 [1.4.0](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0)이며 [저장소](https://github.com/srbhr/Resume-Matcher)는 2026년 12월 30일에도 변경되었습니다. 이 글은 2027년 1월 2일에 읽은 저장소, [공식 사이트](https://resumematcher.fyi/), 개발자 문서를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Resume Matcher 리뷰: 채용 공고에 맞춰 이력서를 고치는 무료 자체 호스팅 도구. Ollama나 클라우드 모델 지원. 설치, 데이터 흐름, 주의점.",
    "twitterDescription": "Resume Matcher는 공고마다 이력서를 맞춰 주며 로컬 모델도 쓸 수 있는 무료 자체 호스팅 도구입니다.",
    "audience": "터미널이나 Docker를 다룰 수 있고 이력서를 온라인 서비스에 맡기지 않고 다듬고 싶은 구직자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Resume Matcher 리뷰",
    "targetKeywords": [
      "Resume Matcher 리뷰",
      "resume matcher",
      "로컬 AI 이력서",
      "resume matcher ollama",
      "자체 호스팅 이력서 도구",
      "오픈소스 ATS 검사",
      "resume matcher docker"
    ],
    "current_models_mentioned": [
      "Gemma 3",
      "Llama 3.2"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Resume Matcher는 지원할 때마다 기본 이력서의 사본을 고쳐 쓰며, 개발자에 따르면 Ollama를 쓰면 글이 내 컴퓨터에 남습니다.** **Docker나 소스에서 직접 실행합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "이력서를 클라우드에 보내지 않고 쓸 수 있습니까?",
        "answer": "개발자에 따르면 내 컴퓨터의 Ollama나 OpenAI 호환 서버를 연결하면 가능합니다. 클라우드 업체를 쓰면 이력서 본문이 전송됩니다.",
        "bullets": [
          "기본 이력서 하나로 공고마다 맞춤본 작성.",
          "자기소개서, 면접 준비, PDF 내보내기.",
          "Apache-2.0의 무료 오픈 소스.",
          "Docker 컨테이너나 소스로 실행해 브라우저에서 사용."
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
        "label": "Resume Matcher 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Resume Matcher란?",
        "anchor": "what-is-resume-matcher"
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
        "label": "경쟁 도구와 대안",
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
            "text": "Resume Matcher는 선택한 AI 모델로 이력서를 직무 설명에 맞추는 자체 호스팅 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "이력서를 한 번 올리고 공고를 붙여 넣은 뒤 제안을 검토해 PDF로 내보냅니다."
          }
        ],
        "items": [
          "유지 관리: 2026년 10월 21일 1.4.0, 12월 30일 커밋이 있어 방치 경고는 필요하지 않습니다.",
          "모델: 로컬 Ollama 또는 본인 키를 쓰는 클라우드 서비스.",
          "검사: 개발자에 따르면 지어낸 숫자는 코드가 되돌리고 이름, 회사, 날짜는 잠급니다.",
          "설치: Docker 명령 하나 또는 소스에서 Python과 Node."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 읽은 저장소, 릴리스 노트, 개발자 문서를 바탕으로 합니다. 설치나 실행을 하지 않아 글 품질은 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Resume Matcher 설치 전에",
        "content": "**올리기 전에 어떤 모델이 이력서를 읽을지 정하십시오.**",
        "items": [
          "클라우드 업체: 개발자의 [개인정보 글](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)에 따르면 앱은 가림 처리를 하지 않아 분석과 수정 때 연락처를 포함한 이력서가 선택한 업체로 전송됩니다.",
          "구독 계정: [README](https://github.com/srbhr/Resume-Matcher)는 Anthropic이 타사 앱의 Claude Free, Pro, Max 요금제 경유 요청을 허용하지 않으며 Claude 요금제 옵션이 여기에 해당할 수 있다고 경고합니다.",
          "작은 로컬 모델: 개발자는 구조화된 수정에 어려움을 겪어 미리보기가 실패할 수 있고 노트북 CPU에서는 몇 분이 걸릴 수 있다고 설명합니다.",
          "점수: ATS 점수는 프로젝트 자체 계산식입니다. 어떤 기업 시스템의 결과도 아니며 면접을 예측하지 않습니다. 보내기 전에 모든 줄을 확인하십시오.",
          "네트워크: 로그인 기능이 없고 기본적으로 내 컴퓨터에서만 접속됩니다. 보호 방법을 모르면 그대로 두십시오."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-resume-matcher",
        "title": "Resume Matcher란?",
        "content": [
          "**Resume Matcher는 FastAPI 백엔드, Next.js 웹 화면, SQLite 파일을 내 하드웨어에서 실행합니다.** 계정을 만들 필요가 없습니다.",
          "[Saurabh Rai](https://github.com/srbhr)와 기여자들이 개발하며 후원과 스폰서가 지원합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**Docker나 소스로 설치하므로 터미널이 필요합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Docker(amd64, arm64)",
            "내용": "`docker run -p 127.0.0.1:3000:3000 -v resume-data:/app/backend/data ghcr.io/srbhr/resume-matcher:latest`"
          },
          {
            "항목": "소스 설치",
            "내용": "Python 3.14 이상, Node.js 26.15.1, uv. [SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md) 참조"
          },
          {
            "항목": "웹사이트",
            "내용": "[resumematcher.fyi](https://resumematcher.fyi/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[srbhr/Resume-Matcher](https://github.com/srbhr/Resume-Matcher), Apache-2.0"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "별도 페이지를 찾지 못했습니다. [개발자 글](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/) 참조"
          }
        ],
        "note": "실행한 뒤 http://localhost:3000을 열고 설정에서 AI 업체를 선택합니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**아래 기능은 저장소와 릴리스 노트의 설명이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**맞춤 작성:** PDF나 DOCX를 올리고 공고를 붙여 넣어 변경 사항을 하나씩 검토하거나 여러 공고를 대기열에 넣습니다.",
          "**사실 검사:** 1.4.0은 숫자, 이름, 도구, 기술이 늘거나 사라지는 수정안을 버리며, 대폭 수정 모드에는 환각 경고가 있습니다.",
          "**ATS 도구:** 키워드 강조, 100점 만점 점수, 텍스트 추출 검사를 AI 호출 없이 실행합니다.",
          "**기타:** 자기소개서, 면접 준비, A4 또는 US Letter 템플릿, 코딩 에이전트용 MCP 서버.",
          "**화면 언어:** 영어, 스페인어, 중국어, 일본어, 브라질 포르투갈어, 프랑스어, 한국어, 아랍어."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**개발자는 내 컴퓨터의 모델을 쓰면 이력서를 밖으로 보내는 요청이 없고 앱에 분석 코드도 없다고 밝힙니다.** 출처는 [개발자 글](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/)입니다.",
          "이력서는 로컬 데이터베이스나 Docker 볼륨에 암호화 없이 저장되고 저장한 API 키는 암호화됩니다. 설치와 모델 다운로드에는 인터넷이 필요합니다. 흔한 로컬 구성은 [Ollama](/ko/power-local-llm/ollama-local-ai-review)와 권장 모델 gemma3:4b입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개발자의 설명입니다. PromptQuorum은 네트워크 트래픽을 관찰하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[Reactive Resume](/ko/power-local-llm/reactive-resume-review)",
            "플랫폼": "웹, 자체 호스팅, iOS, Android",
            "가격 / 라이선스": "무료, MIT",
            "주요 차이": "자체 편집기를 갖춘 이력서·자기소개서 작성 도구, 온라인 사용 가능"
          },
          {
            "앱": "[Dossier](/ko/power-local-llm/dossier-review)",
            "플랫폼": "Windows, Linux, 자체 호스팅",
            "가격 / 라이선스": "무료, AGPL-3.0",
            "주요 차이": "지원 현황까지 관리하는 구직 앱"
          }
        ],
        "note": "데이터를 둘 곳과 감당할 설치 난이도에 따라 고르십시오. 도구끼리 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "없는 기술을 지어냅니까?",
            "a": "개발사에 따르면 지시문이 금지하고 새 숫자는 코드가 되돌리지만, 보내는 모든 줄의 책임은 본인에게 있습니다."
          },
          {
            "q": "입력과 출력 형식은 무엇입니까?",
            "a": "기본 이력서는 PDF 또는 DOCX, 맞춤 이력서와 자기소개서는 PDF입니다."
          },
          {
            "q": "국내 이력서 양식이 있습니까?",
            "a": "README의 템플릿 목록에 한국식 이력서 양식은 없습니다. 화면 언어에는 한국어가 있습니다."
          },
          {
            "q": "데이터베이스 서버가 필요합니까?",
            "a": "아닙니다. SQLite가 기본이고 PostgreSQL은 선택 사항입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Resume Matcher는 여러 곳에 지원하고 Docker 컨테이너를 실행할 수 있으며 이력서를 직접 보관하려는 사람에게 맞습니다. 로컬 모델을 쓰고 모든 변경을 읽으십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/srbhr/Resume-Matcher), 2027년 1월 2일 확인.",
          "[1.4.0 릴리스 노트](https://github.com/srbhr/Resume-Matcher/releases/tag/v1.4.0), 2027년 1월 2일 확인.",
          "[SETUP.md](https://github.com/srbhr/Resume-Matcher/blob/main/SETUP.md), 2027년 1월 2일 확인.",
          "[Private AI resume tailoring](https://resumematcher.fyi/blog/local-ai-resume-tailoring-ollama/), 개발자 글, 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Reactive Resume 리뷰](/ko/power-local-llm/reactive-resume-review): 오픈 소스 이력서 작성 도구.",
          "[Dossier 리뷰](/ko/power-local-llm/dossier-review): 이력서와 지원 관리.",
          "[로컬 글쓰기·문서 앱 비교](/ko/power-local-llm/local-ai-writing-document-apps-compared): 분야별 비교표.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
