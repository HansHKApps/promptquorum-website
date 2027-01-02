// JadeAI Review (https://github.com/LingyiChen-AI/JadeAI)
// Slug: jadeai-review. Sources read 2027-01-02, no hands-on testing. See docs/name-search-facts/jadeai.md.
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
    "originalSource": "https://github.com/LingyiChen-AI/JadeAI",
    "nugget": {
      "angle": "a visual resume editor whose PDF export fits the resume onto one page",
      "fact": "The README lists a one-page PDF export that auto-fits the content, with 50 templates and a drag-and-drop editor.",
      "sourceUrl": "https://github.com/LingyiChen-AI/JadeAI",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/jadeai-review-hero-en.webp",
    "title": "JadeAI Review: Resume Builder With One-Page PDF Export",
    "seoTitle": "JadeAI Review: One-Page Resume Builder for Desktop",
    "intro": "JadeAI is a free, Apache-2.0 resume builder for Mac, Windows and Docker with drag-and-drop editing, 50 templates and a one-page PDF export. The latest release is [0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2), dated 30 November 2026, and the [repository](https://github.com/LingyiChen-AI/JadeAI) was changed on 28 December 2026. This review rests on the repository and its README, read on 2 January 2027; PromptQuorum has not installed or tested the app.",
    "metaDescription": "JadeAI review: free Apache-2.0 resume builder for Mac, Windows and Docker with one-page PDF export, JD match and mock interviews. Setup and data flow.",
    "twitterDescription": "JadeAI is a free resume builder for Mac, Windows and Docker with a one-page PDF export.",
    "audience": "Job seekers who want a desktop resume editor with templates and AI help through a provider they choose.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "JadeAI review",
    "targetKeywords": [
      "JadeAI review",
      "jadeai resume builder",
      "jadeai desktop",
      "one page resume builder",
      "open source resume builder mac",
      "ai mock interview open source",
      "jadeai docker"
    ],
    "current_models_mentioned": [
      "OpenAI",
      "Anthropic",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows"
    ],
    "leadAnswerBlock": "**JadeAI is a resume editor you install on Mac or Windows or run with Docker, with AI help from a provider whose API address and key you enter.** **According to the project, its desktop app keeps resumes in a file on your computer.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can JadeAI run without an account?",
        "answer": "Yes. According to the README, the desktop app needs no account and stores resumes on your computer; the AI features need a provider you configure.",
        "bullets": [
          "Drag-and-drop editor with 50 templates.",
          "PDF, one-page PDF, DOCX, HTML, TXT and JSON export.",
          "Cover letters, job-ad match and mock interviews.",
          "Free and open source under Apache-2.0."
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
        "label": "Before You Install JadeAI",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is JadeAI?",
        "anchor": "what-is-jadeai"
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
            "text": "JadeAI is an open-source resume builder with AI writing help and mock interviews."
          },
          {
            "type": "plain-terms",
            "text": "You write a resume in a visual editor, let an AI model suggest changes and export the file."
          }
        ],
        "items": [
          "Maintenance: release 0.8.2 on 30 November 2026 and a change on 28 December 2026, so no stale-project warning applies.",
          "Install: ready installers for Mac and Windows, or a Docker image.",
          "Models: OpenAI, Anthropic or an OpenAI-compatible endpoint, set in the app.",
          "Interface: Chinese and English."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository and README, read on 2 January 2027. Nothing was installed or run."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install JadeAI",
        "content": "**Check the installer warning and decide which AI provider will read your resume.**",
        "items": [
          "Installers: the README says they are not signed with an Apple Developer ID and not notarised, so macOS and Windows warn at the first start and the README describes how to allow the app.",
          "Local models: the README names OpenAI-compatible endpoints and does not name Ollama, so test your local server before you rely on it.",
          "AI provider: the text of your resume and of a job ad goes to the provider you enter.",
          "Web version: without Google sign-in the self-hosted web app identifies visitors by browser fingerprint, according to the README.",
          "Privacy policy: PromptQuorum found no privacy policy page."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-jadeai",
        "title": "What Is JadeAI?",
        "content": [
          "**JadeAI is one web application that also ships as a desktop app.** The desktop version needs no database setup.",
          "The project is published on GitHub by LingyiChen-AI, with outside contributors."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Download the installer for the easiest start, or run the Docker image.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Mac (Apple silicon, Intel)",
            "Details": "[DMG from the latest release](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "Item": "Windows (x64)",
            "Details": "[Setup file from the latest release](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "Item": "Docker",
            "Details": "Image `twwch/jadeai`, see the [README](https://github.com/LingyiChen-AI/JadeAI)"
          },
          {
            "Item": "Website",
            "Details": "[jadeai.cturing.cn](https://jadeai.cturing.cn/)"
          },
          {
            "Item": "Source code",
            "Details": "[LingyiChen-AI/JadeAI](https://github.com/LingyiChen-AI/JadeAI), Apache-2.0"
          },
          {
            "Item": "Privacy policy",
            "Details": "No policy page found"
          }
        ],
        "note": "Add your provider under Settings, then AI."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the README; none has been tested here.**",
        "items": [
          "**Editor:** drag and drop, inline editing, 50 templates, undo and auto save.",
          "**Export:** PDF, a one-page PDF that auto-fits, DOCX, HTML, TXT and JSON.",
          "**AI help:** chat, resume parsing from PDF or image, job-ad match, cover letters and grammar checks.",
          "**Mock interview:** interviewer roles based on a job ad, with a report.",
          "**Sharing:** links with optional password protection."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**In the desktop app, resumes are stored in a SQLite file on your machine and AI requests go straight to the provider you configured, according to the README.**",
          "The README says the only other request is an update check at GitHub, which can be turned off. API keys are kept in the app’s local browser storage."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This is the project’s description. PromptQuorum has not inspected network traffic or audited the code."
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
            "Key difference": "Online builder whose docs cover Ollama"
          },
          {
            "App": "[Resume Matcher](/power-local-llm/resume-matcher-review)",
            "Platforms": "Self-hosted",
            "Price / license": "Free, Apache-2.0",
            "Key difference": "Tailors one master resume to each job ad"
          }
        ],
        "note": "Choose by platform and by the model you want to use. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Which languages does JadeAI have?",
            "a": "The interface is Chinese and English; the README lists translation of resume content across 10 languages."
          },
          {
            "q": "Is there a Linux desktop app?",
            "a": "The release has Mac and Windows installers. Linux users can run the Docker image."
          },
          {
            "q": "Can I bring in an old resume?",
            "a": "The README says an existing PDF or image can be read in by the AI, and JSON exports can be imported."
          },
          {
            "q": "Where is my data on the desktop?",
            "a": "In the JadeAI application data folder; the README says uninstalling does not delete it."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "JadeAI suits people who want a visual resume editor on Mac or Windows and are comfortable choosing their own AI provider. For documented Ollama use, look at Reactive Resume or Resume Matcher."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/LingyiChen-AI/JadeAI), read 2 January 2027.",
          "[Release 0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Reactive Resume Review](/power-local-llm/reactive-resume-review): open-source resume builder.",
          "[Resume Matcher Review](/power-local-llm/resume-matcher-review): tailoring to job ads.",
          "[Best Local AI Resume Builders](/power-local-llm/best-local-ai-resume-builders): which one to pick.",
          "[Local Writing and Document Apps Compared](/power-local-llm/local-ai-writing-document-apps-compared): the category table.",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "JadeAI Review: Resume Builder With One-Page PDF Export",
      "description": "JadeAI review: free Apache-2.0 resume builder for Mac, Windows and Docker with one-page PDF export, JD match and mock interviews. Setup and data flow.",
      "url": "https://www.promptquorum.com/power-local-llm/jadeai-review",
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
        "audienceType": "Job seekers who want a desktop resume editor with templates and AI help through a provider they choose."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "JadeAI"
        },
        {
          "@type": "Thing",
          "name": "Resume builder"
        },
        {
          "@type": "Thing",
          "name": "Cover letters"
        },
        {
          "@type": "Thing",
          "name": "Mock interviews"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/jadeai-review"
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
          "name": "JadeAI Review",
          "item": "https://www.promptquorum.com/power-local-llm/jadeai-review"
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
    "originalSource": "https://github.com/LingyiChen-AI/JadeAI",
    "nugget": {
      "angle": "a visual resume editor whose PDF export fits the resume onto one page",
      "fact": "The README lists a one-page PDF export that auto-fits the content, with 50 templates and a drag-and-drop editor.",
      "sourceUrl": "https://github.com/LingyiChen-AI/JadeAI",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/jadeai-review-hero-de.webp",
    "title": "JadeAI im Überblick: Lebenslauf-Builder mit Ein-Seiten-Export",
    "seoTitle": "JadeAI: Lebenslauf-Builder mit PDF auf einer Seite",
    "intro": "JadeAI ist ein kostenloser Lebenslauf-Builder unter Apache-2.0 für Mac, Windows und Docker mit Drag-and-drop-Editor, 50 Vorlagen und einem PDF-Export auf eine Seite. Die neueste Version ist [0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2) vom 30. November 2026, am [Repository](https://github.com/LingyiChen-AI/JadeAI) wurde am 28. Dezember 2026 gearbeitet. Grundlage sind Repository und README, gelesen am 2. Januar 2027; PromptQuorum hat die App weder installiert noch getestet.",
    "metaDescription": "JadeAI im Überblick: kostenloser Lebenslauf-Builder (Apache-2.0) für Mac, Windows und Docker mit Ein-Seiten-PDF, Stellenabgleich und Probeinterviews.",
    "twitterDescription": "JadeAI ist ein kostenloser Lebenslauf-Builder für Mac, Windows und Docker mit Ein-Seiten-PDF.",
    "audience": "Bewerberinnen und Bewerber, die einen Desktop-Editor mit Vorlagen und KI-Hilfe über einen selbst gewählten Anbieter möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "JadeAI Test",
    "targetKeywords": [
      "JadeAI Test",
      "jadeai lebenslauf",
      "jadeai desktop",
      "lebenslauf auf eine seite",
      "open source lebenslauf mac",
      "ki probeinterview open source",
      "jadeai docker"
    ],
    "current_models_mentioned": [
      "OpenAI",
      "Anthropic",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows"
    ],
    "leadAnswerBlock": "**JadeAI ist ein Lebenslauf-Editor für Mac und Windows oder per Docker, mit KI-Hilfe von einem Anbieter, dessen API-Adresse und Schlüssel Sie eintragen.** **Laut Projekt speichert die Desktop-App Lebensläufe in einer Datei auf Ihrem Rechner.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert JadeAI ohne Konto?",
        "answer": "Ja. Laut README braucht die Desktop-App kein Konto und speichert Lebensläufe auf Ihrem Rechner; die KI-Funktionen brauchen einen von Ihnen eingerichteten Anbieter.",
        "bullets": [
          "Drag-and-drop-Editor mit 50 Vorlagen.",
          "Export als PDF, Ein-Seiten-PDF, DOCX, HTML, TXT und JSON.",
          "Anschreiben, Stellenabgleich und Probeinterviews.",
          "Kostenlos und quelloffen unter Apache-2.0."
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
        "label": "Vor der Installation von JadeAI",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist JadeAI?",
        "anchor": "what-is-jadeai"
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
        "label": "Alternativen im Vergleich",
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
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "JadeAI ist ein quelloffener Lebenslauf-Builder mit KI-Schreibhilfe und Probeinterviews."
          },
          {
            "type": "plain-terms",
            "text": "Sie schreiben den Lebenslauf in einem visuellen Editor, lassen ein KI-Modell Änderungen vorschlagen und exportieren die Datei."
          }
        ],
        "items": [
          "Pflege: Version 0.8.2 am 30. November 2026 und eine Änderung am 28. Dezember 2026, daher kein Veraltet-Hinweis.",
          "Installation: fertige Installer für Mac und Windows oder ein Docker-Image.",
          "Modelle: OpenAI, Anthropic oder ein OpenAI-kompatibler Endpunkt, in der App eingestellt.",
          "Oberfläche: Chinesisch und Englisch."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository und README, gelesen am 2. Januar 2027. Nichts wurde installiert oder ausgeführt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von JadeAI",
        "content": "**Beachten Sie die Installer-Warnung und entscheiden Sie, welcher KI-Anbieter Ihren Lebenslauf liest.**",
        "items": [
          "Installer: Laut README sind sie nicht mit einer Apple Developer ID signiert und nicht notarisiert, daher warnen macOS und Windows beim ersten Start; die README beschreibt, wie Sie die App zulassen.",
          "Lokale Modelle: Die README nennt OpenAI-kompatible Endpunkte, Ollama nennt sie nicht; testen Sie Ihren lokalen Server, bevor Sie sich darauf verlassen.",
          "KI-Anbieter: Der Text Ihres Lebenslaufs und der Stellenanzeige geht an den eingetragenen Anbieter.",
          "Web-Version: Ohne Google-Anmeldung erkennt die selbst gehostete Web-App Besucher laut README per Browser-Fingerabdruck.",
          "Datenschutzerklärung: PromptQuorum hat keine Seite dazu gefunden."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-jadeai",
        "title": "Was ist JadeAI?",
        "content": [
          "**JadeAI ist eine Web-Anwendung, die auch als Desktop-App erscheint.** Die Desktop-Version braucht keine Datenbank-Einrichtung.",
          "Veröffentlicht wird das Projekt auf GitHub von LingyiChen-AI, mit externen Mitwirkenden."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Am einfachsten ist der Installer; alternativ läuft das Docker-Image.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Mac (Apple Silicon, Intel)",
            "Angaben": "[DMG aus der neuesten Version](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "Punkt": "Windows (x64)",
            "Angaben": "[Setup aus der neuesten Version](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "Punkt": "Docker",
            "Angaben": "Image `twwch/jadeai`, siehe [README](https://github.com/LingyiChen-AI/JadeAI)"
          },
          {
            "Punkt": "Website",
            "Angaben": "[jadeai.cturing.cn](https://jadeai.cturing.cn/)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[LingyiChen-AI/JadeAI](https://github.com/LingyiChen-AI/JadeAI), Apache-2.0"
          },
          {
            "Punkt": "Datenschutz",
            "Angaben": "Keine Seite gefunden"
          }
        ],
        "note": "Den Anbieter tragen Sie unter Settings, dann AI ein."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus der README; keine wurde hier getestet.**",
        "items": [
          "**Editor:** Drag and drop, direktes Bearbeiten, 50 Vorlagen, Rückgängig und Autospeichern.",
          "**Export:** PDF, ein automatisch eingepasstes Ein-Seiten-PDF, DOCX, HTML, TXT und JSON.",
          "**KI-Hilfe:** Chat, Einlesen aus PDF oder Bild, Stellenabgleich, Anschreiben und Grammatikprüfung.",
          "**Probeinterview:** Interviewerrollen zur Stellenanzeige, mit Bericht.",
          "**Teilen:** Links mit optionalem Passwortschutz."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**In der Desktop-App liegen Lebensläufe laut README in einer SQLite-Datei auf Ihrem Rechner, und KI-Anfragen gehen direkt an den eingestellten Anbieter.**",
          "Laut README ist die einzige weitere Anfrage eine abschaltbare Update-Prüfung bei GitHub. API-Schlüssel liegen im lokalen Browserspeicher der App."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dies ist die Darstellung des Projekts. PromptQuorum hat weder den Netzwerkverkehr geprüft noch den Code auditiert."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Unterschied"
        ],
        "rows": [
          {
            "App": "[Reactive Resume](/de/power-local-llm/reactive-resume-review)",
            "Plattformen": "Web, selbst gehostet, iOS, Android",
            "Preis / Lizenz": "Kostenlos, MIT",
            "Unterschied": "Online-Builder, dessen Doku Ollama abdeckt"
          },
          {
            "App": "[Resume Matcher](/de/power-local-llm/resume-matcher-review)",
            "Plattformen": "Selbst gehostet",
            "Preis / Lizenz": "Kostenlos, Apache-2.0",
            "Unterschied": "Passt einen Stammlebenslauf an Anzeigen an"
          }
        ],
        "note": "Wählen Sie nach Plattform und gewünschtem Modell. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Welche Sprachen hat JadeAI?",
            "a": "Die Oberfläche gibt es auf Chinesisch und Englisch; laut README lassen sich Lebenslaufinhalte in 10 Sprachen übersetzen."
          },
          {
            "q": "Gibt es eine Linux-Desktop-App?",
            "a": "Die Version enthält Installer für Mac und Windows. Unter Linux lässt sich das Docker-Image nutzen."
          },
          {
            "q": "Kann ich einen alten Lebenslauf übernehmen?",
            "a": "Laut README liest die KI ein vorhandenes PDF oder Bild ein; JSON-Exporte lassen sich importieren."
          },
          {
            "q": "Wo liegen die Daten der Desktop-App?",
            "a": "Im Anwendungsdatenordner von JadeAI; laut README löscht die Deinstallation ihn nicht."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "JadeAI passt zu allen, die einen visuellen Lebenslauf-Editor auf Mac oder Windows wollen und ihren KI-Anbieter selbst wählen. Für dokumentierte Ollama-Nutzung sehen Sie sich Reactive Resume oder Resume Matcher an."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/LingyiChen-AI/JadeAI), gelesen am 2. Januar 2027.",
          "[Version 0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Rezension zu Reactive Resume](/de/power-local-llm/reactive-resume-review): quelloffener Lebenslauf-Builder.",
          "[Rezension zu Resume Matcher](/de/power-local-llm/resume-matcher-review): Anpassen an Anzeigen.",
          "[Beste lokale KI-Lebenslauf-Builder](/de/power-local-llm/best-local-ai-resume-builders): welcher passt.",
          "[Lokale KI zum Schreiben und für Dokumente im Vergleich](/de/power-local-llm/local-ai-writing-document-apps-compared): die Kategorietabelle.",
          "[Verzeichnis lokaler KI-Apps](/de/directory): der gesamte Katalog."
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
    "originalSource": "https://github.com/LingyiChen-AI/JadeAI",
    "nugget": {
      "angle": "a visual resume editor whose PDF export fits the resume onto one page",
      "fact": "The README lists a one-page PDF export that auto-fits the content, with 50 templates and a drag-and-drop editor.",
      "sourceUrl": "https://github.com/LingyiChen-AI/JadeAI",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/jadeai-review-hero-fr.webp",
    "title": "Avis JadeAI : le créateur de CV avec export PDF d’une page",
    "seoTitle": "Avis JadeAI : créer un CV d’une page sur ordinateur",
    "intro": "JadeAI est un créateur de CV gratuit sous licence Apache-2.0 pour Mac, Windows et Docker, avec éditeur par glisser-déposer, 50 modèles et un export PDF d’une page. La dernière version est la [0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2) du 30 novembre 2026, et le [dépôt](https://github.com/LingyiChen-AI/JadeAI) a été modifié le 28 décembre 2026. Cet avis s’appuie sur le dépôt et le README, lus le 2 janvier 2027 ; PromptQuorum n’a ni installé ni testé l’application.",
    "metaDescription": "Avis JadeAI : créateur de CV gratuit (Apache-2.0) pour Mac, Windows et Docker, avec PDF d’une page, comparaison à l’offre et entretiens simulés.",
    "twitterDescription": "JadeAI est un créateur de CV gratuit pour Mac, Windows et Docker avec export PDF d’une page.",
    "audience": "Personnes en recherche d’emploi qui veulent un éditeur de CV sur ordinateur, avec modèles et aide de l’IA via le fournisseur de leur choix.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis JadeAI",
    "targetKeywords": [
      "avis JadeAI",
      "jadeai créateur de cv",
      "jadeai bureau",
      "cv sur une page",
      "créateur de cv open source mac",
      "entretien simulé ia open source",
      "jadeai docker"
    ],
    "current_models_mentioned": [
      "OpenAI",
      "Anthropic",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows"
    ],
    "leadAnswerBlock": "**JadeAI est un éditeur de CV à installer sur Mac ou Windows, ou à lancer avec Docker, avec l’aide d’une IA dont vous saisissez l’adresse d’API et la clé.** **Selon le projet, l’application de bureau conserve les CV dans un fichier sur votre ordinateur.**",
    "quickAnswerTop": {
      "fr": {
        "question": "JadeAI fonctionne-t-il sans compte ?",
        "answer": "Oui. Selon le README, l’application de bureau ne demande aucun compte et stocke les CV sur votre ordinateur ; les fonctions d’IA nécessitent un fournisseur configuré par vous.",
        "bullets": [
          "Éditeur par glisser-déposer avec 50 modèles.",
          "Export PDF, PDF d’une page, DOCX, HTML, TXT et JSON.",
          "Lettres, comparaison à l’offre et entretiens simulés.",
          "Gratuit et open source sous Apache-2.0."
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
        "label": "Avant d’installer JadeAI",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que JadeAI ?",
        "anchor": "what-is-jadeai"
      },
      {
        "label": "Obtenir l’outil",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "Circulation des données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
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
            "text": "JadeAI est un créateur de CV open source avec aide à la rédaction et entretiens simulés."
          },
          {
            "type": "plain-terms",
            "text": "Vous rédigez le CV dans un éditeur visuel, un modèle d’IA propose des modifications, puis vous exportez le fichier."
          }
        ],
        "items": [
          "Maintenance : version 0.8.2 le 30 novembre 2026 et une modification le 28 décembre 2026, donc pas d’alerte de projet inactif.",
          "Installation : programmes prêts pour Mac et Windows, ou image Docker.",
          "Modèles : OpenAI, Anthropic ou un point d’accès compatible OpenAI, réglé dans l’application.",
          "Interface : chinois et anglais."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt et le README, lus le 2 janvier 2027. Rien n’a été installé ni exécuté."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer JadeAI",
        "content": "**Tenez compte de l’avertissement à l’installation et choisissez le fournisseur d’IA qui lira votre CV.**",
        "items": [
          "Installateurs : selon le README, ils ne sont ni signés avec un identifiant développeur Apple ni notarisés ; macOS et Windows avertissent au premier lancement et le README explique comment autoriser l’application.",
          "Modèles locaux : le README cite les points d’accès compatibles OpenAI sans nommer Ollama ; testez votre serveur local avant de vous y fier.",
          "Fournisseur d’IA : le texte du CV et de l’offre est envoyé au fournisseur saisi.",
          "Version web : sans connexion Google, l’application auto-hébergée identifie les visiteurs par empreinte de navigateur, selon le README.",
          "Confidentialité : PromptQuorum n’a trouvé aucune page de politique de confidentialité."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-jadeai",
        "title": "Qu’est-ce que JadeAI ?",
        "content": [
          "**JadeAI est une application web également distribuée comme application de bureau.** La version de bureau ne demande aucune base de données à configurer.",
          "Le projet est publié sur GitHub par LingyiChen-AI, avec des contributeurs externes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l’outil",
        "content": "**Le plus simple est l’installateur ; l’image Docker reste possible.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Mac (Apple Silicon, Intel)",
            "Détails": "[DMG de la dernière version](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "Élément": "Windows (x64)",
            "Détails": "[Installateur de la dernière version](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "Élément": "Docker",
            "Détails": "Image `twwch/jadeai`, voir le [README](https://github.com/LingyiChen-AI/JadeAI)"
          },
          {
            "Élément": "Site web",
            "Détails": "[jadeai.cturing.cn](https://jadeai.cturing.cn/)"
          },
          {
            "Élément": "Code source",
            "Détails": "[LingyiChen-AI/JadeAI](https://github.com/LingyiChen-AI/JadeAI), Apache-2.0"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "Aucune page trouvée"
          }
        ],
        "note": "Ajoutez votre fournisseur dans Settings, puis AI."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent du README ; aucune n’a été testée ici.**",
        "items": [
          "**Éditeur :** glisser-déposer, édition directe, 50 modèles, annulation et enregistrement automatique.",
          "**Export :** PDF, PDF ajusté à une page, DOCX, HTML, TXT et JSON.",
          "**Aide de l’IA :** discussion, lecture d’un PDF ou d’une image, comparaison à l’offre, lettres et correction.",
          "**Entretien simulé :** rôles de recruteurs selon l’offre, avec rapport.",
          "**Partage :** liens avec mot de passe facultatif."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Circulation des données et confidentialité",
        "content": [
          "**Selon le README, l’application de bureau stocke les CV dans un fichier SQLite sur votre machine et envoie les requêtes d’IA directement au fournisseur configuré.**",
          "Selon le README, la seule autre requête est la recherche de mise à jour sur GitHub, désactivable. Les clés d’API sont gardées dans le stockage local de l’application."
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
        "title": "Alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence"
        ],
        "rows": [
          {
            "Application": "[Reactive Resume](/fr/power-local-llm/reactive-resume-review)",
            "Plateformes": "Web, auto-hébergé, iOS, Android",
            "Prix / licence": "Gratuit, MIT",
            "Différence": "Créateur en ligne, Ollama documenté"
          },
          {
            "Application": "[Resume Matcher](/fr/power-local-llm/resume-matcher-review)",
            "Plateformes": "Auto-hébergé",
            "Prix / licence": "Gratuit, Apache-2.0",
            "Différence": "Adapte un CV de base à chaque offre"
          }
        ],
        "note": "Choisissez selon la plateforme et le modèle voulu. Ces outils n’ont pas été testés entre eux."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Quelles langues propose JadeAI ?",
            "a": "L’interface est en chinois et en anglais ; le README indique la traduction du contenu du CV en 10 langues."
          },
          {
            "q": "Existe-t-il une application Linux ?",
            "a": "La version fournit des installateurs Mac et Windows. Sous Linux, on peut utiliser l’image Docker."
          },
          {
            "q": "Puis-je reprendre un ancien CV ?",
            "a": "Selon le README, l’IA peut lire un PDF ou une image, et les exports JSON peuvent être importés."
          },
          {
            "q": "Où sont les données sur ordinateur ?",
            "a": "Dans le dossier de données de JadeAI ; selon le README, la désinstallation ne le supprime pas."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "JadeAI convient à qui veut un éditeur visuel de CV sur Mac ou Windows et choisit lui-même son fournisseur d’IA. Pour un usage d’Ollama documenté, voyez Reactive Resume ou Resume Matcher."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/LingyiChen-AI/JadeAI), lus le 2 janvier 2027.",
          "[Version 0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2), lue le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Reactive Resume](/fr/power-local-llm/reactive-resume-review) : créateur de CV open source.",
          "[Avis sur Resume Matcher](/fr/power-local-llm/resume-matcher-review) : adaptation aux offres.",
          "[Meilleurs créateurs de CV avec IA locale](/fr/power-local-llm/best-local-ai-resume-builders) : lequel choisir.",
          "[Outils d’écriture et de documents avec IA locale, comparés](/fr/power-local-llm/local-ai-writing-document-apps-compared) : le tableau de la catégorie.",
          "[Répertoire des applications d’IA locale](/fr/directory) : le catalogue complet."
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
    "originalSource": "https://github.com/LingyiChen-AI/JadeAI",
    "nugget": {
      "angle": "a visual resume editor whose PDF export fits the resume onto one page",
      "fact": "The README lists a one-page PDF export that auto-fits the content, with 50 templates and a drag-and-drop editor.",
      "sourceUrl": "https://github.com/LingyiChen-AI/JadeAI",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/jadeai-review-hero-es.webp",
    "title": "Reseña de JadeAI: el creador de currículum con exportación de una página",
    "seoTitle": "Reseña de JadeAI: crea un currículum de una página",
    "intro": "JadeAI es un creador de currículum gratuito con licencia Apache-2.0 para Mac, Windows y Docker, con editor de arrastrar y soltar, 50 plantillas y una exportación PDF de una página. La última versión es la [0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2), del 30 de noviembre de 2026, y el [repositorio](https://github.com/LingyiChen-AI/JadeAI) se modificó el 28 de diciembre de 2026. La reseña se basa en el repositorio y su README, leídos el 2 de enero de 2027; PromptQuorum no ha instalado ni probado la app.",
    "metaDescription": "Reseña de JadeAI: creador de currículum gratuito (Apache-2.0) para Mac, Windows y Docker, con PDF de una página, comparación con ofertas y entrevistas.",
    "twitterDescription": "JadeAI es un creador de currículum gratuito para Mac, Windows y Docker con PDF de una página.",
    "audience": "Personas que buscan empleo y quieren un editor de currículum de escritorio, con plantillas y ayuda de IA del proveedor que elijan.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña JadeAI",
    "targetKeywords": [
      "reseña JadeAI",
      "jadeai curriculum",
      "jadeai escritorio",
      "curriculum en una pagina",
      "creador de cv open source mac",
      "entrevista simulada ia open source",
      "jadeai docker"
    ],
    "current_models_mentioned": [
      "OpenAI",
      "Anthropic",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows"
    ],
    "leadAnswerBlock": "**JadeAI es un editor de currículum que instalas en Mac o Windows o ejecutas con Docker, con ayuda de IA de un proveedor cuya dirección de API y clave introduces.** **Según el proyecto, la app de escritorio guarda los currículums en un archivo de tu equipo.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿JadeAI funciona sin cuenta?",
        "answer": "Sí. Según el README, la app de escritorio no necesita cuenta y guarda los currículums en tu equipo; las funciones de IA necesitan un proveedor que configures.",
        "bullets": [
          "Editor de arrastrar y soltar con 50 plantillas.",
          "Exportación a PDF, PDF de una página, DOCX, HTML, TXT y JSON.",
          "Cartas, comparación con ofertas y entrevistas simuladas.",
          "Gratuito y de código abierto bajo Apache-2.0."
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
        "label": "Antes de instalar JadeAI",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es JadeAI?",
        "anchor": "what-is-jadeai"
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "JadeAI es un creador de currículum de código abierto con ayuda de redacción y entrevistas simuladas."
          },
          {
            "type": "plain-terms",
            "text": "Escribes el currículum en un editor visual, un modelo de IA sugiere cambios y exportas el archivo."
          }
        ],
        "items": [
          "Mantenimiento: versión 0.8.2 el 30 de noviembre de 2026 y un cambio el 28 de diciembre de 2026, así que no procede aviso de proyecto parado.",
          "Instalación: instaladores para Mac y Windows o imagen de Docker.",
          "Modelos: OpenAI, Anthropic o un punto de acceso compatible con OpenAI, configurado en la app.",
          "Interfaz: chino e inglés."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio y el README, leídos el 2 de enero de 2027. No se instaló ni ejecutó nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar JadeAI",
        "content": "**Ten en cuenta el aviso del instalador y decide qué proveedor de IA leerá tu currículum.**",
        "items": [
          "Instaladores: según el README, no están firmados con un Apple Developer ID ni certificados ante Apple, así que macOS y Windows avisan en el primer arranque; el README explica cómo permitir la app.",
          "Modelos locales: el README cita puntos de acceso compatibles con OpenAI y no menciona Ollama; prueba tu servidor local antes de depender de él.",
          "Proveedor de IA: el texto del currículum y de la oferta se envía al proveedor que indiques.",
          "Versión web: sin inicio de sesión de Google, la web autoalojada identifica a los visitantes por la huella del navegador, según el README.",
          "Privacidad: PromptQuorum no encontró ninguna página de política de privacidad."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-jadeai",
        "title": "¿Qué es JadeAI?",
        "content": [
          "**JadeAI es una aplicación web que también se distribuye como app de escritorio.** La versión de escritorio no requiere configurar una base de datos.",
          "El proyecto lo publica en GitHub LingyiChen-AI, con colaboradores externos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**Lo más sencillo es el instalador; también puedes ejecutar la imagen de Docker.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Mac (Apple Silicon, Intel)",
            "Detalles": "[DMG de la última versión](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "Elemento": "Windows (x64)",
            "Detalles": "[Instalador de la última versión](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "Elemento": "Docker",
            "Detalles": "Imagen `twwch/jadeai`, ver [README](https://github.com/LingyiChen-AI/JadeAI)"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[jadeai.cturing.cn](https://jadeai.cturing.cn/)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[LingyiChen-AI/JadeAI](https://github.com/LingyiChen-AI/JadeAI), Apache-2.0"
          },
          {
            "Elemento": "Privacidad",
            "Detalles": "No se encontró ninguna página"
          }
        ],
        "note": "Añade tu proveedor en Settings y luego AI."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden del README; ninguna se ha probado aquí.**",
        "items": [
          "**Editor:** arrastrar y soltar, edición directa, 50 plantillas, deshacer y guardado automático.",
          "**Exportación:** PDF, PDF ajustado a una página, DOCX, HTML, TXT y JSON.",
          "**Ayuda de IA:** chat, lectura de PDF o imagen, comparación con la oferta, cartas y revisión gramatical.",
          "**Entrevista simulada:** papeles de entrevistador según la oferta, con informe.",
          "**Compartir:** enlaces con contraseña opcional."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el README, la app de escritorio guarda los currículums en un archivo SQLite de tu equipo y las peticiones de IA van directamente al proveedor configurado.**",
          "Según el README, la única otra petición es la búsqueda de actualizaciones en GitHub, que se puede desactivar. Las claves de API se guardan en el almacenamiento local de la app."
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
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia"
        ],
        "rows": [
          {
            "App": "[Reactive Resume](/es/power-local-llm/reactive-resume-review)",
            "Plataformas": "Web, autoalojado, iOS, Android",
            "Precio / licencia": "Gratis, MIT",
            "Diferencia": "Creador en línea con Ollama documentado"
          },
          {
            "App": "[Resume Matcher](/es/power-local-llm/resume-matcher-review)",
            "Plataformas": "Autoalojado",
            "Precio / licencia": "Gratis, Apache-2.0",
            "Diferencia": "Adapta un currículum base a cada oferta"
          }
        ],
        "note": "Elige según la plataforma y el modelo que quieras. Estas herramientas no se probaron entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿En qué idiomas está JadeAI?",
            "a": "La interfaz está en chino e inglés; el README indica traducción del contenido del currículum a 10 idiomas."
          },
          {
            "q": "¿Hay app de escritorio para Linux?",
            "a": "La versión incluye instaladores para Mac y Windows. En Linux se puede usar la imagen de Docker."
          },
          {
            "q": "¿Puedo importar un currículum anterior?",
            "a": "Según el README, la IA puede leer un PDF o una imagen, y las exportaciones JSON se pueden importar."
          },
          {
            "q": "¿Dónde están los datos en el escritorio?",
            "a": "En la carpeta de datos de JadeAI; según el README, desinstalar no la borra."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "JadeAI encaja con quien quiere un editor visual de currículum en Mac o Windows y elige su proveedor de IA. Para un uso documentado de Ollama, mira Reactive Resume o Resume Matcher."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/LingyiChen-AI/JadeAI), leídos el 2 de enero de 2027.",
          "[Versión 0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2), leída el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Reactive Resume](/es/power-local-llm/reactive-resume-review): creador de currículum de código abierto.",
          "[Reseña de Resume Matcher](/es/power-local-llm/resume-matcher-review): adaptación a ofertas.",
          "[Mejores creadores de currículum con IA local](/es/power-local-llm/best-local-ai-resume-builders): cuál elegir.",
          "[Herramientas de IA local para escritura y documentos, comparadas](/es/power-local-llm/local-ai-writing-document-apps-compared): la tabla de la categoría.",
          "[Directorio de apps de IA local](/es/directory): el catálogo completo."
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
    "originalSource": "https://github.com/LingyiChen-AI/JadeAI",
    "nugget": {
      "angle": "a visual resume editor whose PDF export fits the resume onto one page",
      "fact": "The README lists a one-page PDF export that auto-fits the content, with 50 templates and a drag-and-drop editor.",
      "sourceUrl": "https://github.com/LingyiChen-AI/JadeAI",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/jadeai-review-hero-pt.webp",
    "title": "Análise do JadeAI: o criador de currículo com exportação de uma página",
    "seoTitle": "Análise do JadeAI: crie um currículo em uma página",
    "intro": "O JadeAI é um criador de currículo gratuito sob licença Apache-2.0 para Mac, Windows e Docker, com editor de arrastar e soltar, 50 modelos de layout e uma exportação em PDF de uma página. A versão mais recente é a [0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2), de 30 de novembro de 2026, e o [repositório](https://github.com/LingyiChen-AI/JadeAI) foi alterado em 28 de dezembro de 2026. A análise se baseia no repositório e no README, lidos em 2 de janeiro de 2027; o PromptQuorum não instalou nem testou o app.",
    "metaDescription": "Análise do JadeAI: criador de currículo gratuito (Apache-2.0) para Mac, Windows e Docker, com PDF de uma página, comparação com vagas e entrevistas.",
    "twitterDescription": "O JadeAI é um criador de currículo gratuito para Mac, Windows e Docker com PDF de uma página.",
    "audience": "Quem procura emprego e quer um editor de currículo no computador, com modelos de layout e ajuda de IA do provedor que escolher.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise JadeAI",
    "targetKeywords": [
      "análise JadeAI",
      "jadeai currículo",
      "jadeai desktop",
      "curriculo em uma pagina",
      "criador de curriculo open source mac",
      "entrevista simulada ia open source",
      "jadeai docker"
    ],
    "current_models_mentioned": [
      "OpenAI",
      "Anthropic",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows"
    ],
    "leadAnswerBlock": "**O JadeAI é um editor de currículo que você instala no Mac ou Windows ou executa com Docker, com ajuda de IA de um provedor cujo endereço de API e chave você informa.** **Segundo o projeto, o app de desktop guarda os currículos em um arquivo no seu computador.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O JadeAI funciona sem conta?",
        "answer": "Sim. Segundo o README, o app de desktop não exige conta e guarda os currículos no seu computador; as funções de IA precisam de um provedor configurado por você.",
        "bullets": [
          "Editor de arrastar e soltar com 50 modelos de layout.",
          "Exportação em PDF, PDF de uma página, DOCX, HTML, TXT e JSON.",
          "Cartas, comparação com a vaga e entrevistas simuladas.",
          "Gratuito e de código aberto sob Apache-2.0."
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
        "label": "Antes de instalar o JadeAI",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o JadeAI?",
        "anchor": "what-is-jadeai"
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
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O JadeAI é um criador de currículo de código aberto com ajuda de escrita e entrevistas simuladas."
          },
          {
            "type": "plain-terms",
            "text": "Você escreve o currículo em um editor visual, um modelo de IA sugere mudanças e você exporta o arquivo."
          }
        ],
        "items": [
          "Manutenção: versão 0.8.2 em 30 de novembro de 2026 e uma alteração em 28 de dezembro de 2026, então não há aviso de projeto parado.",
          "Instalação: instaladores para Mac e Windows ou imagem Docker.",
          "Modelos: OpenAI, Anthropic ou um endpoint compatível com OpenAI, configurado no app.",
          "Interface: chinês e inglês."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no repositório e no README, lidos em 2 de janeiro de 2027. Nada foi instalado nem executado."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o JadeAI",
        "content": "**Observe o aviso do instalador e decida qual provedor de IA vai ler o seu currículo.**",
        "items": [
          "Instaladores: segundo o README, não são assinados com Apple Developer ID nem autenticados pela Apple, então macOS e Windows avisam na primeira abertura; o README explica como liberar o app.",
          "Modelos locais: o README cita endpoints compatíveis com OpenAI e não menciona o Ollama; teste seu servidor local antes de depender dele.",
          "Provedor de IA: o texto do currículo e da vaga vai para o provedor informado.",
          "Versão web: sem login do Google, a versão web auto-hospedada identifica visitantes pela impressão digital do navegador, segundo o README.",
          "Privacidade: o PromptQuorum não encontrou página de política de privacidade."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-jadeai",
        "title": "O que é o JadeAI?",
        "content": [
          "**O JadeAI é um aplicativo web também distribuído como app de desktop.** A versão de desktop não exige configurar banco de dados.",
          "O projeto é publicado no GitHub por LingyiChen-AI, com colaboradores externos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**O caminho mais fácil é o instalador; a imagem Docker é a alternativa.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Mac (Apple Silicon, Intel)",
            "Detalhes": "[DMG da versão mais recente](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "Item": "Windows (x64)",
            "Detalhes": "[Instalador da versão mais recente](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "Item": "Docker",
            "Detalhes": "Imagem `twwch/jadeai`, veja o [README](https://github.com/LingyiChen-AI/JadeAI)"
          },
          {
            "Item": "Site",
            "Detalhes": "[jadeai.cturing.cn](https://jadeai.cturing.cn/)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[LingyiChen-AI/JadeAI](https://github.com/LingyiChen-AI/JadeAI), Apache-2.0"
          },
          {
            "Item": "Privacidade",
            "Detalhes": "Nenhuma página encontrada"
          }
        ],
        "note": "Adicione o provedor em Settings e depois AI."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm do README; nenhum foi testado aqui.**",
        "items": [
          "**Editor:** arrastar e soltar, edição direta, 50 modelos, desfazer e salvamento automático.",
          "**Exportação:** PDF, PDF ajustado a uma página, DOCX, HTML, TXT e JSON.",
          "**Ajuda de IA:** chat, leitura de PDF ou imagem, comparação com a vaga, cartas e revisão gramatical.",
          "**Entrevista simulada:** papéis de entrevistador a partir da vaga, com relatório.",
          "**Compartilhamento:** links com senha opcional."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o README, o app de desktop guarda os currículos em um arquivo SQLite no seu computador e as solicitações de IA vão direto ao provedor configurado.**",
          "Segundo o README, a única outra solicitação é a verificação de atualização no GitHub, que pode ser desativada. As chaves de API ficam no armazenamento local do app."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Essa é a descrição do projeto. O PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Diferença"
        ],
        "rows": [
          {
            "App": "[Reactive Resume](/pt/power-local-llm/reactive-resume-review)",
            "Plataformas": "Web, auto-hospedado, iOS, Android",
            "Preço / licença": "Grátis, MIT",
            "Diferença": "Criador online com Ollama documentado"
          },
          {
            "App": "[Resume Matcher](/pt/power-local-llm/resume-matcher-review)",
            "Plataformas": "Auto-hospedado",
            "Preço / licença": "Grátis, Apache-2.0",
            "Diferença": "Adapta um currículo base a cada vaga"
          }
        ],
        "note": "Escolha pela plataforma e pelo modelo desejado. Essas ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Em quais idiomas o JadeAI está?",
            "a": "A interface é em chinês e inglês; o README cita tradução do conteúdo do currículo para 10 idiomas."
          },
          {
            "q": "Há app de desktop para Linux?",
            "a": "A versão traz instaladores para Mac e Windows. No Linux, dá para usar a imagem Docker."
          },
          {
            "q": "Posso aproveitar um currículo antigo?",
            "a": "Segundo o README, a IA lê um PDF ou imagem, e exportações JSON podem ser importadas."
          },
          {
            "q": "Onde ficam os dados no desktop?",
            "a": "Na pasta de dados do JadeAI; segundo o README, desinstalar não a apaga."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O JadeAI serve a quem quer um editor visual de currículo no Mac ou Windows e escolhe o próprio provedor de IA. Para uso documentado do Ollama, veja o Reactive Resume ou o Resume Matcher."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/LingyiChen-AI/JadeAI), lidos em 2 de janeiro de 2027.",
          "[Versão 0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2), lida em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Reactive Resume](/pt/power-local-llm/reactive-resume-review): criador de currículo de código aberto.",
          "[Análise do Resume Matcher](/pt/power-local-llm/resume-matcher-review): adaptação a vagas.",
          "[Melhores criadores de currículo com IA local](/pt/power-local-llm/best-local-ai-resume-builders): qual escolher.",
          "[Ferramentas de IA local para escrita e documentos, comparadas](/pt/power-local-llm/local-ai-writing-document-apps-compared): a tabela da categoria.",
          "[Diretório de apps de IA local](/pt/directory): o catálogo completo."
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
    "originalSource": "https://github.com/LingyiChen-AI/JadeAI",
    "nugget": {
      "angle": "a visual resume editor whose PDF export fits the resume onto one page",
      "fact": "The README lists a one-page PDF export that auto-fits the content, with 50 templates and a drag-and-drop editor.",
      "sourceUrl": "https://github.com/LingyiChen-AI/JadeAI",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/jadeai-review-hero-ja.webp",
    "title": "JadeAIレビュー：1ページPDF出力を備えた履歴書作成ツール",
    "seoTitle": "JadeAIレビュー：1ページに収まる履歴書作成",
    "intro": "JadeAIは、Mac、Windows、Dockerに対応した無料（Apache-2.0）の履歴書作成ツールです。ドラッグ＆ドロップ編集、50種類のテンプレート、1ページPDF出力を備えます。最新版は2026年11月30日の[0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2)で、[リポジトリ](https://github.com/LingyiChen-AI/JadeAI)は2026年12月28日にも更新されています。このレビューは2027年1月2日に確認したリポジトリとREADMEに基づきます。PromptQuorumはこのアプリをインストールもテストもしていません。",
    "metaDescription": "JadeAIは無料（Apache-2.0）の履歴書作成ツール。Mac、Windows、Dockerに対応し、1ページPDF出力、求人との照合、模擬面接を備えます。",
    "twitterDescription": "JadeAIはMac、Windows、Dockerで使える無料の履歴書作成ツールで、1ページPDF出力に対応します。",
    "audience": "テンプレートと、自分で選んだ提供元のAI支援がある、パソコン向けの履歴書エディターを探す求職者・転職希望者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "JadeAI レビュー",
    "targetKeywords": [
      "JadeAI レビュー",
      "jadeai 履歴書",
      "jadeai デスクトップ",
      "履歴書 1ページ",
      "履歴書 オープンソース mac",
      "ai 模擬面接 オープンソース",
      "jadeai docker"
    ],
    "current_models_mentioned": [
      "OpenAI",
      "Anthropic",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows"
    ],
    "leadAnswerBlock": "**JadeAIは、MacやWindowsにインストールするか、Dockerで動かす履歴書エディターです。APIのアドレスとキーを入力した提供元のAIが支援します。** **プロジェクトによると、デスクトップ版は履歴書を手元のファイルに保存します。**",
    "quickAnswerTop": {
      "ja": {
        "question": "JadeAIはアカウントなしで使えますか？",
        "answer": "はい。READMEによると、デスクトップ版はアカウント不要で、履歴書は手元に保存されます。AI機能には自分で設定した提供元が必要です。",
        "bullets": [
          "50種類のテンプレートを備えたドラッグ＆ドロップ編集。",
          "PDF、1ページPDF、DOCX、HTML、TXT、JSONで出力。",
          "カバーレター、求人との照合、模擬面接。",
          "Apache-2.0の無料オープンソース。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "JadeAIを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "JadeAIとは",
        "anchor": "what-is-jadeai"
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
        "label": "他のツールとの比較",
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
        "label": "情報源",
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
            "text": "JadeAIは、AIの文章支援と模擬面接を備えたオープンソースの履歴書作成ツールです。"
          },
          {
            "type": "plain-terms",
            "text": "画面上で履歴書を書き、AIモデルの修正案を確認して、ファイルを出力します。"
          }
        ],
        "items": [
          "保守状況：2026年11月30日に0.8.2を公開し、12月28日にも更新があるため、更新停止の注意は不要です。",
          "導入：MacとWindowsのインストーラー、またはDockerイメージ。",
          "モデル：OpenAI、Anthropic、OpenAI互換エンドポイントをアプリ内で設定。",
          "画面の言語：中国語と英語。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月2日に確認したリポジトリとREADMEに基づきます。インストールも実行もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "JadeAIを導入する前に",
        "content": "**インストール時の警告を確認し、履歴書を読ませるAI提供元を決めてください。**",
        "items": [
          "インストーラー：READMEによると、AppleのDeveloper IDによる署名も公証もないため、初回起動時にmacOSとWindowsが警告します。許可する手順はREADMEにあります。",
          "ローカルモデル：READMEはOpenAI互換エンドポイントを挙げていますが、Ollamaの記載はありません。頼る前に手元のサーバーで試してください。",
          "AI提供元：履歴書と求人の文章は、入力した提供元に送られます。",
          "Web版：READMEによると、Googleログインを使わないセルフホストのWeb版は、ブラウザーのフィンガープリントで利用者を識別します。",
          "プライバシーポリシー：PromptQuorumは該当ページを確認できませんでした。"
        ],
        "note": "2027年1月2日確認。"
      },
      "overview": {
        "id": "what-is-jadeai",
        "title": "JadeAIとは",
        "content": [
          "**JadeAIはWebアプリで、デスクトップアプリとしても配布されています。** デスクトップ版はデータベースの設定が不要です。",
          "GitHubではLingyiChen-AIが公開し、外部の協力者も参加しています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**最も簡単なのはインストーラーです。Dockerイメージも使えます。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Mac（Appleシリコン、Intel）",
            "内容": "[最新版のDMG](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "項目": "Windows（x64）",
            "内容": "[最新版のセットアップ](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "項目": "Docker",
            "内容": "イメージ`twwch/jadeai`。[README](https://github.com/LingyiChen-AI/JadeAI)を参照"
          },
          {
            "項目": "公式サイト",
            "内容": "[jadeai.cturing.cn](https://jadeai.cturing.cn/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[LingyiChen-AI/JadeAI](https://github.com/LingyiChen-AI/JadeAI), Apache-2.0"
          },
          {
            "項目": "プライバシー",
            "内容": "該当ページなし"
          }
        ],
        "note": "提供元はSettingsのAIで登録します。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": "**以下の機能はREADMEの記載で、当サイトでは試していません。**",
        "items": [
          "**編集：**ドラッグ＆ドロップ、直接編集、50テンプレート、元に戻す、自動保存。",
          "**出力：**PDF、自動調整の1ページPDF、DOCX、HTML、TXT、JSON。",
          "**AI支援：**チャット、PDFや画像の読み取り、求人との照合、カバーレター、文法確認。",
          "**模擬面接：**求人に基づく面接官役とレポート。",
          "**共有：**任意のパスワード付きリンク。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**READMEによると、デスクトップ版の履歴書は手元のSQLiteファイルに保存され、AIへの要求は設定した提供元に直接送られます。**",
          "READMEによると、ほかの通信はGitHubへの更新確認だけで、無効にできます。APIキーはアプリのローカルストレージに保存されます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "これはプロジェクト側の説明です。PromptQuorumは通信の確認もコードの監査もしていません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "他のツールとの比較",
        "columns": [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "違い"
        ],
        "rows": [
          {
            "アプリ": "[Reactive Resume](/ja/power-local-llm/reactive-resume-review)",
            "対応環境": "Web、セルフホスト、iOS、Android",
            "価格 / ライセンス": "無料、MIT",
            "違い": "Ollamaの説明があるオンライン作成ツール"
          },
          {
            "アプリ": "[Resume Matcher](/ja/power-local-llm/resume-matcher-review)",
            "対応環境": "セルフホスト",
            "価格 / ライセンス": "無料、Apache-2.0",
            "違い": "基本の経歴書を求人ごとに調整"
          }
        ],
        "note": "対応環境と使いたいモデルで選んでください。これらのツールを比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "JadeAIの対応言語は？",
            "a": "画面は中国語と英語です。READMEには履歴書の内容を10言語に翻訳できるとあります。日本の応募様式に合うかは出力して確認してください。"
          },
          {
            "q": "Linux版のデスクトップアプリはありますか？",
            "a": "公開版はMacとWindowsのインストーラーです。LinuxではDockerイメージを使えます。"
          },
          {
            "q": "以前の履歴書を取り込めますか？",
            "a": "READMEによると、AIがPDFや画像を読み取り、JSON出力は取り込めます。"
          },
          {
            "q": "デスクトップ版のデータはどこにありますか？",
            "a": "JadeAIのアプリデータフォルダーです。READMEによると、アンインストールしても削除されません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "JadeAIは、MacやWindowsで視覚的な履歴書エディターを使い、AI提供元を自分で選びたい人に向きます。Ollamaの利用手順が必要なら、Reactive ResumeかResume Matcherを検討してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[リポジトリとREADME](https://github.com/LingyiChen-AI/JadeAI)、2027年1月2日確認。",
          "[バージョン0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2)、2027年1月2日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Reactive Resumeレビュー](/ja/power-local-llm/reactive-resume-review)：オープンソースの履歴書作成。",
          "[Resume Matcherレビュー](/ja/power-local-llm/resume-matcher-review)：求人への調整。",
          "[ローカルAIの履歴書作成ツールおすすめ](/ja/power-local-llm/best-local-ai-resume-builders)：用途別の選び方。",
          "[ローカルAIの文章・文書ツール比較](/ja/power-local-llm/local-ai-writing-document-apps-compared)：分野別の表。",
          "[ローカルAIアプリ一覧](/ja/directory)：全カタログ。"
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
    "originalSource": "https://github.com/LingyiChen-AI/JadeAI",
    "nugget": {
      "angle": "a visual resume editor whose PDF export fits the resume onto one page",
      "fact": "The README lists a one-page PDF export that auto-fits the content, with 50 templates and a drag-and-drop editor.",
      "sourceUrl": "https://github.com/LingyiChen-AI/JadeAI",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/jadeai-review-hero-zh.webp",
    "title": "JadeAI 评测：支持一页 PDF 导出的简历制作工具",
    "seoTitle": "JadeAI 评测：支持一页 PDF 导出的开源简历制作工具",
    "intro": "JadeAI 是一款免费的简历制作工具，采用 Apache-2.0 许可证，支持 Mac、Windows 和 Docker，提供拖放编辑、50 个模板，以及一页 PDF 导出。最新版本是 2026年11月30日发布的 [0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2)，[代码仓库](https://github.com/LingyiChen-AI/JadeAI)在 2026年12月28日仍有更新。本文依据 2027年1月2日查阅的仓库和 README；PromptQuorum 没有安装或测试该应用。",
    "metaDescription": "JadeAI 是免费的 Apache-2.0 简历制作工具，支持 Mac、Windows 和 Docker，提供一页 PDF 导出、职位匹配和模拟面试。本文介绍安装与数据流向。",
    "twitterDescription": "JadeAI 是支持 Mac、Windows 和 Docker 的免费简历工具，可导出一页 PDF。",
    "audience": "希望在电脑上使用带模板的简历编辑器，并由自选服务商提供AI帮助的求职者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "JadeAI 评测",
    "targetKeywords": [
      "JadeAI 评测",
      "jadeai 简历",
      "jadeai 桌面版",
      "一页简历",
      "开源简历工具 mac",
      "开源 ai 模拟面试",
      "jadeai docker"
    ],
    "current_models_mentioned": [
      "OpenAI",
      "Anthropic",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows"
    ],
    "leadAnswerBlock": "**JadeAI 是一款简历编辑器，可安装在 Mac 或 Windows 上，也可用 Docker 运行；AI 帮助来自你填写 API 地址和密钥的服务商。** **据项目方说明，桌面版把简历保存在本机文件中。**",
    "quickAnswerTop": {
      "zh": {
        "question": "JadeAI 不注册账户能用吗？",
        "answer": "可以。据 README，桌面版无需账户，简历保存在你的电脑上；AI 功能需要你自行配置服务商。",
        "bullets": [
          "拖放编辑器，带 50 个模板。",
          "导出 PDF、一页 PDF、DOCX、HTML、TXT 和 JSON。",
          "求职信、职位匹配和模拟面试。",
          "免费开源，Apache-2.0 许可证。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "简短回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 JadeAI 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "JadeAI 是什么？",
        "anchor": "what-is-jadeai"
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
        "label": "同类工具与替代方案",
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
        "label": "资料来源",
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
            "text": "JadeAI 是带AI写作帮助和模拟面试的开源简历制作工具。"
          },
          {
            "type": "plain-terms",
            "text": "在可视化编辑器里写简历，让AI模型提出修改建议，然后导出文件。"
          }
        ],
        "items": [
          "维护情况：2026年11月30日发布 0.8.2，12月28日仍有改动，因此不需要停更提示。",
          "安装：提供 Mac 和 Windows 安装包，或 Docker 镜像。",
          "模型：在应用内设置 OpenAI、Anthropic 或兼容 OpenAI 的接口。",
          "界面语言：中文和英文。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027年1月2日查阅的仓库和 README，未进行安装或运行。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 JadeAI 之前",
        "content": "**留意安装时的系统警告，并决定由哪个AI服务商读取你的简历。**",
        "items": [
          "安装包：据 README，没有使用 Apple Developer ID 签名，也未经公证，首次启动时 macOS 和 Windows 会发出警告，README 说明了放行方法。",
          "本地模型：README 提到兼容 OpenAI 的接口，但没有提到 Ollama，依赖本地服务器前请先试用。",
          "AI服务商：简历和招聘启事的文字会发送到你填写的服务商。",
          "网页版：据 README，未启用 Google 登录时，自托管网页版按浏览器指纹识别访问者。",
          "隐私政策：PromptQuorum 没有找到相关页面。"
        ],
        "note": "2027年1月2日查阅。"
      },
      "overview": {
        "id": "what-is-jadeai",
        "title": "JadeAI 是什么？",
        "content": [
          "**JadeAI 是一款网页应用，同时提供桌面版。** 桌面版无需配置数据库。",
          "项目由 LingyiChen-AI 在 GitHub 发布，并有外部贡献者。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**最简单的方式是使用安装包，也可以运行 Docker 镜像。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "Mac（Apple 芯片、Intel）",
            "说明": "[最新版本的 DMG](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "项目": "Windows（x64）",
            "说明": "[最新版本的安装程序](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "项目": "Docker",
            "说明": "镜像 `twwch/jadeai`，见 [README](https://github.com/LingyiChen-AI/JadeAI)"
          },
          {
            "项目": "官网",
            "说明": "[jadeai.cturing.cn](https://jadeai.cturing.cn/)"
          },
          {
            "项目": "源代码",
            "说明": "[LingyiChen-AI/JadeAI](https://github.com/LingyiChen-AI/JadeAI), Apache-2.0"
          },
          {
            "项目": "隐私政策",
            "说明": "未找到相关页面"
          }
        ],
        "note": "在 Settings 的 AI 中填写服务商。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自 README，本站没有测试。**",
        "items": [
          "**编辑：**拖放、直接编辑、50 个模板、撤销和自动保存。",
          "**导出：**PDF、自动适配的一页 PDF、DOCX、HTML、TXT 和 JSON。",
          "**AI帮助：**对话、从 PDF 或图片读取简历、职位匹配、求职信和语法检查。",
          "**模拟面试：**根据招聘启事扮演面试官，并生成报告。",
          "**分享：**可设密码的链接。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据 README，桌面版把简历保存在本机的 SQLite 文件中，AI 请求直接发送到你配置的服务商。**",
          "据 README，除此之外只有向 GitHub 检查更新的请求，且可以关闭。API 密钥保存在应用的本地浏览器存储中。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "以上是项目方的说明。PromptQuorum 没有检查网络流量，也没有审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Reactive Resume](/zh/power-local-llm/reactive-resume-review)",
            "平台": "网页、自托管、iOS、Android",
            "价格 / 许可证": "免费，MIT",
            "主要区别": "在线制作工具，文档包含 Ollama"
          },
          {
            "应用": "[Resume Matcher](/zh/power-local-llm/resume-matcher-review)",
            "平台": "自托管",
            "价格 / 许可证": "免费，Apache-2.0",
            "主要区别": "按每个职位定制主简历"
          }
        ],
        "note": "按平台和想用的模型来选。这些工具没有做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "JadeAI 支持哪些语言？",
            "a": "界面为中文和英文；README 称可将简历内容翻译成 10 种语言。"
          },
          {
            "q": "有 Linux 桌面版吗？",
            "a": "发布版本提供 Mac 和 Windows 安装包。Linux 用户可以使用 Docker 镜像。"
          },
          {
            "q": "能导入旧简历吗？",
            "a": "据 README，AI 可以读取现有的 PDF 或图片，JSON 导出文件可以导入。"
          },
          {
            "q": "桌面版的数据在哪里？",
            "a": "在 JadeAI 的应用数据文件夹中；据 README，卸载不会删除它。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "JadeAI 适合想在 Mac 或 Windows 上用可视化编辑器写简历、并自行选择AI服务商的人。如果需要有文档支持的 Ollama 用法，请看 Reactive Resume 或 Resume Matcher。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[代码仓库和 README](https://github.com/LingyiChen-AI/JadeAI)，2027年1月2日查阅。",
          "[0.8.2 版本](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2)，2027年1月2日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Reactive Resume 评测](/zh/power-local-llm/reactive-resume-review)：开源简历工具。",
          "[Resume Matcher 评测](/zh/power-local-llm/resume-matcher-review)：按职位定制。",
          "[最佳本地AI简历制作工具](/zh/power-local-llm/best-local-ai-resume-builders)：如何选择。",
          "[本地AI写作与文档工具对比](/zh/power-local-llm/local-ai-writing-document-apps-compared)：分类对比表。",
          "[本地AI应用目录](/zh/directory)：完整列表。"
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
    "originalSource": "https://github.com/LingyiChen-AI/JadeAI",
    "nugget": {
      "angle": "a visual resume editor whose PDF export fits the resume onto one page",
      "fact": "The README lists a one-page PDF export that auto-fits the content, with 50 templates and a drag-and-drop editor.",
      "sourceUrl": "https://github.com/LingyiChen-AI/JadeAI",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/jadeai-review-hero-ar.webp",
    "title": "مراجعة JadeAI: أداة سيرة ذاتية مع تصدير PDF من صفحة واحدة",
    "seoTitle": "مراجعة JadeAI: أداة سيرة ذاتية في صفحة واحدة",
    "intro": "JadeAI أداة مجانية برخصة Apache-2.0 لإنشاء السيرة الذاتية على Mac وWindows وDocker، فيها تحرير بالسحب والإفلات و50 قالبا وتصدير PDF من صفحة واحدة. أحدث إصدار هو [0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2) بتاريخ 30 نوفمبر 2026، وقد عُدّل [المستودع](https://github.com/LingyiChen-AI/JadeAI) في 28 ديسمبر 2026. تستند المراجعة إلى المستودع وملف README المقروءين في 2 يناير 2027، ولم تثبّت PromptQuorum التطبيق ولم تختبره.",
    "metaDescription": "مراجعة JadeAI: أداة مجانية برخصة Apache-2.0 للسيرة الذاتية على Mac وWindows وDocker، مع PDF من صفحة واحدة ومطابقة للإعلان ومقابلات تجريبية.",
    "twitterDescription": "JadeAI أداة سيرة ذاتية مجانية على Mac وWindows وDocker مع تصدير PDF من صفحة واحدة.",
    "audience": "الباحثون عن عمل الذين يريدون محرر سيرة على الحاسوب بقوالب ومساعدة ذكاء اصطناعي من مزوّد يختارونه.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة JadeAI",
    "targetKeywords": [
      "مراجعة JadeAI",
      "JadeAI سيرة ذاتية",
      "JadeAI سطح المكتب",
      "سيرة ذاتية صفحة واحدة",
      "أداة سيرة مفتوحة المصدر mac",
      "مقابلة تجريبية بالذكاء الاصطناعي",
      "JadeAI docker"
    ],
    "current_models_mentioned": [
      "OpenAI",
      "Anthropic",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows"
    ],
    "leadAnswerBlock": "**JadeAI محرر سيرة ذاتية تثبّته على Mac أو Windows أو تشغّله عبر Docker، وتأتي المساعدة الذكية من مزوّد تُدخل عنوان واجهته ومفتاحه.** **ووفق المشروع يحفظ تطبيق سطح المكتب السير في ملف على حاسوبك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل JadeAI دون حساب؟",
        "answer": "نعم. وفق ملف README لا يحتاج تطبيق سطح المكتب إلى حساب ويحفظ السير على حاسوبك، أما ميزات الذكاء الاصطناعي فتحتاج مزوّدا تضبطه بنفسك.",
        "bullets": [
          "محرر بالسحب والإفلات مع 50 قالبا.",
          "تصدير PDF وPDF من صفحة واحدة وDOCX وHTML وTXT وJSON.",
          "رسائل تقديم ومطابقة للإعلان ومقابلات تجريبية.",
          "مجاني ومفتوح المصدر برخصة Apache-2.0."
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
        "label": "قبل تثبيت JadeAI",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هي JadeAI؟",
        "anchor": "what-is-jadeai"
      },
      {
        "label": "طريقة الحصول عليها",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "مسار البيانات والخصوصية",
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "JadeAI أداة مفتوحة المصدر للسيرة الذاتية مع مساعدة في الكتابة ومقابلات تجريبية."
          },
          {
            "type": "plain-terms",
            "text": "تكتب السيرة في محرر مرئي، ويقترح نموذج ذكاء اصطناعي تعديلات، ثم تصدّر الملف."
          }
        ],
        "items": [
          "الصيانة: الإصدار 0.8.2 في 30 نوفمبر 2026 وتعديل في 28 ديسمبر 2026، لذا لا ينطبق تنبيه توقف المشروع.",
          "التثبيت: مثبّتات جاهزة لنظامي Mac وWindows أو صورة Docker.",
          "النماذج: OpenAI أو Anthropic أو واجهة متوافقة مع OpenAI تُضبط داخل التطبيق.",
          "الواجهة: الصينية والإنجليزية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادا إلى المستودع وملف README المقروءين في 2 يناير 2027. لم يُثبَّت شيء ولم يُشغَّل."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت JadeAI",
        "content": "**انتبه إلى تحذير المثبّت وقرّر أي مزوّد ذكاء اصطناعي سيقرأ سيرتك.**",
        "items": [
          "المثبّتات: وفق ملف README غير موقّعة بمعرّف مطوّر من Apple وغير موثّقة لديها، لذا يحذّر macOS وWindows عند التشغيل الأول، ويشرح الملف كيفية السماح للتطبيق.",
          "النماذج المحلية: يذكر الملف الواجهات المتوافقة مع OpenAI ولا يذكر Ollama، فجرّب خادمك المحلي قبل الاعتماد عليه.",
          "مزوّد الذكاء الاصطناعي: يُرسل نص السيرة والإعلان إلى المزوّد الذي تُدخله.",
          "نسخة الويب: دون تسجيل دخول Google تتعرّف النسخة المستضافة ذاتيا على الزوار ببصمة المتصفح وفق الملف.",
          "الخصوصية: لم تجد PromptQuorum صفحة لسياسة الخصوصية."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-jadeai",
        "title": "ما هي JadeAI؟",
        "content": [
          "**JadeAI تطبيق ويب يُوزَّع أيضا كتطبيق لسطح المكتب.** ولا تحتاج نسخة سطح المكتب إلى إعداد قاعدة بيانات.",
          "ينشر المشروع على GitHub الحساب LingyiChen-AI بمشاركة مساهمين من خارجه."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليها",
        "content": "**أسهل طريقة هي المثبّت، ويمكن أيضا تشغيل صورة Docker.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "Mac (Apple Silicon وIntel)",
            "التفاصيل": "[ملف DMG من أحدث إصدار](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "البند": "Windows (x64)",
            "التفاصيل": "[ملف التثبيت من أحدث إصدار](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "البند": "Docker",
            "التفاصيل": "الصورة `twwch/jadeai`، انظر [README](https://github.com/LingyiChen-AI/JadeAI)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[jadeai.cturing.cn](https://jadeai.cturing.cn/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[LingyiChen-AI/JadeAI](https://github.com/LingyiChen-AI/JadeAI), Apache-2.0"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "لم تُعثر على صفحة"
          }
        ],
        "note": "أضف المزوّد من Settings ثم AI."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الوظائف مأخوذة من ملف README ولم يُختبر أي منها هنا.**",
        "items": [
          "**المحرر:** سحب وإفلات وتحرير مباشر و50 قالبا وتراجع وحفظ تلقائي.",
          "**التصدير:** PDF، وPDF يتكيّف مع صفحة واحدة، وDOCX وHTML وTXT وJSON.",
          "**مساعدة الذكاء الاصطناعي:** محادثة وقراءة من PDF أو صورة ومطابقة للإعلان ورسائل تقديم وتدقيق لغوي.",
          "**مقابلة تجريبية:** أدوار محاورين بحسب الإعلان مع تقرير.",
          "**المشاركة:** روابط بكلمة مرور اختيارية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**وفق ملف README يحفظ تطبيق سطح المكتب السير في ملف SQLite على جهازك، وتذهب طلبات الذكاء الاصطناعي مباشرة إلى المزوّد المضبوط.**",
          "ووفق الملف فالطلب الآخر الوحيد هو البحث عن تحديث في GitHub ويمكن إيقافه. تُحفظ مفاتيح الواجهة في التخزين المحلي للتطبيق."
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
        "title": "البدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق"
        ],
        "rows": [
          {
            "التطبيق": "[Reactive Resume](/ar/power-local-llm/reactive-resume-review)",
            "المنصات": "الويب، استضافة ذاتية، iOS، Android",
            "السعر / الرخصة": "مجاني، MIT",
            "الفرق": "أداة عبر الإنترنت توثّق استخدام Ollama"
          },
          {
            "التطبيق": "[Resume Matcher](/ar/power-local-llm/resume-matcher-review)",
            "المنصات": "استضافة ذاتية",
            "السعر / الرخصة": "مجاني، Apache-2.0",
            "الفرق": "تكيّف سيرة أساسية مع كل إعلان"
          }
        ],
        "note": "اختر بحسب المنصة والنموذج الذي تريده. لم تُختبر هذه الأدوات مقابل بعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "ما لغات JadeAI؟",
            "a": "الواجهة بالصينية والإنجليزية، ويذكر ملف README ترجمة محتوى السيرة إلى 10 لغات."
          },
          {
            "q": "هل يوجد تطبيق لسطح مكتب Linux؟",
            "a": "يضم الإصدار مثبّتات لنظامي Mac وWindows، ويمكن لمستخدمي Linux تشغيل صورة Docker."
          },
          {
            "q": "هل يمكنني استيراد سيرة قديمة؟",
            "a": "وفق ملف README يقرأ الذكاء الاصطناعي ملف PDF أو صورة، ويمكن استيراد ملفات JSON المصدَّرة."
          },
          {
            "q": "أين بياناتي على سطح المكتب؟",
            "a": "في مجلد بيانات تطبيق JadeAI، ووفق الملف لا يحذفه إلغاء التثبيت."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب JadeAI من يريد محرر سيرة مرئيا على Mac أو Windows ويختار مزوّد الذكاء الاصطناعي بنفسه. ولاستخدام موثّق مع Ollama انظر Reactive Resume أو Resume Matcher."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/LingyiChen-AI/JadeAI)، قُرئا في 2 يناير 2027.",
          "[الإصدار 0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2)، قُرئ في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Reactive Resume](/ar/power-local-llm/reactive-resume-review): أداة سيرة مفتوحة المصدر.",
          "[مراجعة Resume Matcher](/ar/power-local-llm/resume-matcher-review): التكييف مع الإعلانات.",
          "[أفضل أدوات السيرة الذاتية بذكاء اصطناعي محلي](/ar/power-local-llm/best-local-ai-resume-builders): أيها تختار.",
          "[مقارنة أدوات الكتابة والمستندات بذكاء اصطناعي محلي](/ar/power-local-llm/local-ai-writing-document-apps-compared): جدول الفئة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory): القائمة الكاملة."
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
    "originalSource": "https://github.com/LingyiChen-AI/JadeAI",
    "nugget": {
      "angle": "a visual resume editor whose PDF export fits the resume onto one page",
      "fact": "The README lists a one-page PDF export that auto-fits the content, with 50 templates and a drag-and-drop editor.",
      "sourceUrl": "https://github.com/LingyiChen-AI/JadeAI",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/jadeai-review-hero-ko.webp",
    "title": "JadeAI 리뷰: 한 페이지 PDF 내보내기를 갖춘 이력서 도구",
    "seoTitle": "JadeAI 리뷰: 한 페이지 PDF를 만드는 이력서 도구",
    "intro": "JadeAI는 Mac, Windows, Docker에서 쓰는 무료 이력서 작성 도구로 Apache-2.0 라이선스를 따릅니다. 드래그 앤 드롭 편집, 템플릿 50종, 한 페이지 PDF 내보내기를 제공합니다. 최신 버전은 2026년 11월 30일의 [0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2)이며 [저장소](https://github.com/LingyiChen-AI/JadeAI)는 2026년 12월 28일에도 수정되었습니다. 이 리뷰는 2027년 1월 2일에 확인한 저장소와 README를 바탕으로 하며, PromptQuorum은 앱을 설치하거나 시험하지 않았습니다.",
    "metaDescription": "JadeAI는 Mac, Windows, Docker에서 쓰는 무료 Apache-2.0 이력서 도구입니다. 한 페이지 PDF, 공고 비교, 모의 면접과 설치 방법을 정리했습니다.",
    "twitterDescription": "JadeAI는 Mac, Windows, Docker에서 쓰는 무료 이력서 도구로 한 페이지 PDF 내보내기를 지원합니다.",
    "audience": "템플릿과 직접 고른 제공업체의 AI 도움을 갖춘 데스크톱 이력서 편집기를 찾는 구직자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "JadeAI 리뷰",
    "targetKeywords": [
      "JadeAI 리뷰",
      "jadeai 이력서",
      "jadeai 데스크톱",
      "한 페이지 이력서",
      "오픈소스 이력서 mac",
      "ai 모의 면접 오픈소스",
      "jadeai docker"
    ],
    "current_models_mentioned": [
      "OpenAI",
      "Anthropic",
      "Gemini"
    ],
    "current_hardware_mentioned": [
      "Docker",
      "Mac",
      "Windows"
    ],
    "leadAnswerBlock": "**JadeAI는 Mac이나 Windows에 설치하거나 Docker로 실행하는 이력서 편집기이며, API 주소와 키를 입력한 제공업체의 AI가 돕습니다.** **프로젝트에 따르면 데스크톱 앱은 이력서를 내 컴퓨터의 파일에 저장합니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "JadeAI는 계정 없이 쓸 수 있습니까?",
        "answer": "네. README에 따르면 데스크톱 앱은 계정이 필요 없고 이력서를 내 컴퓨터에 저장합니다. AI 기능에는 직접 설정한 제공업체가 필요합니다.",
        "bullets": [
          "템플릿 50종을 갖춘 드래그 앤 드롭 편집기.",
          "PDF, 한 페이지 PDF, DOCX, HTML, TXT, JSON 내보내기.",
          "자기소개서, 공고 비교, 모의 면접.",
          "Apache-2.0 무료 오픈소스."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "간단한 답",
        "anchor": "quick-answer"
      },
      {
        "label": "JadeAI 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "JadeAI란?",
        "anchor": "what-is-jadeai"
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
        "label": "대안 도구",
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
            "text": "JadeAI는 AI 글쓰기 도움과 모의 면접을 갖춘 오픈소스 이력서 작성 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "화면 편집기에서 이력서를 쓰고 AI 모델의 수정 제안을 확인한 뒤 파일로 내보냅니다."
          }
        ],
        "items": [
          "유지 관리: 2026년 11월 30일 0.8.2 출시, 12월 28일에도 수정되어 업데이트 중단 경고는 해당하지 않습니다.",
          "설치: Mac·Windows 설치 파일 또는 Docker 이미지.",
          "모델: OpenAI, Anthropic 또는 OpenAI 호환 엔드포인트를 앱에서 설정.",
          "화면 언어: 중국어와 영어."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 확인한 저장소와 README를 바탕으로 합니다. 설치하거나 실행하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "JadeAI 설치 전에 확인할 점",
        "content": "**설치 시 경고를 확인하고, 이력서를 읽을 AI 제공업체를 정하십시오.**",
        "items": [
          "설치 파일: README에 따르면 Apple Developer ID 서명과 공증이 없어 처음 실행할 때 macOS와 Windows가 경고하며, 허용하는 방법이 README에 있습니다.",
          "로컬 모델: README는 OpenAI 호환 엔드포인트를 언급하지만 Ollama는 언급하지 않습니다. 의존하기 전에 로컬 서버로 시험하십시오.",
          "AI 제공업체: 이력서와 채용 공고의 글이 입력한 제공업체로 전송됩니다.",
          "웹 버전: README에 따르면 Google 로그인 없이 자체 호스팅한 웹 버전은 브라우저 지문으로 방문자를 식별합니다.",
          "개인정보 처리방침: PromptQuorum은 해당 페이지를 찾지 못했습니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-jadeai",
        "title": "JadeAI란?",
        "content": [
          "**JadeAI는 데스크톱 앱으로도 배포되는 웹 애플리케이션입니다.** 데스크톱 버전은 데이터베이스 설정이 필요 없습니다.",
          "GitHub에서 LingyiChen-AI가 공개하며 외부 기여자가 참여합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**가장 쉬운 방법은 설치 파일이며 Docker 이미지도 사용할 수 있습니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Mac(Apple Silicon, Intel)",
            "내용": "[최신 버전의 DMG](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "항목": "Windows(x64)",
            "내용": "[최신 버전의 설치 파일](https://github.com/LingyiChen-AI/JadeAI/releases/latest)"
          },
          {
            "항목": "Docker",
            "내용": "이미지 `twwch/jadeai`, [README](https://github.com/LingyiChen-AI/JadeAI) 참조"
          },
          {
            "항목": "웹사이트",
            "내용": "[jadeai.cturing.cn](https://jadeai.cturing.cn/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[LingyiChen-AI/JadeAI](https://github.com/LingyiChen-AI/JadeAI), Apache-2.0"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "해당 페이지 없음"
          }
        ],
        "note": "Settings의 AI에서 제공업체를 등록합니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**아래 기능은 README에서 가져온 것이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**편집:** 드래그 앤 드롭, 바로 편집, 템플릿 50종, 실행 취소, 자동 저장.",
          "**내보내기:** PDF, 자동으로 맞춘 한 페이지 PDF, DOCX, HTML, TXT, JSON.",
          "**AI 도움:** 채팅, PDF나 이미지 읽기, 공고 비교, 자기소개서, 문법 점검.",
          "**모의 면접:** 공고에 맞춘 면접관 역할과 보고서.",
          "**공유:** 선택적으로 암호를 거는 링크."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**README에 따르면 데스크톱 앱은 이력서를 내 컴퓨터의 SQLite 파일에 저장하고, AI 요청은 설정한 제공업체로 바로 보냅니다.**",
          "README에 따르면 그 밖의 요청은 끌 수 있는 GitHub 업데이트 확인뿐입니다. API 키는 앱의 로컬 저장소에 보관됩니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트 측의 설명입니다. PromptQuorum은 네트워크 트래픽을 확인하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "대안 도구",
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
            "주요 차이": "Ollama 사용법이 문서화된 온라인 도구"
          },
          {
            "앱": "[Resume Matcher](/ko/power-local-llm/resume-matcher-review)",
            "플랫폼": "자체 호스팅",
            "가격 / 라이선스": "무료, Apache-2.0",
            "주요 차이": "기본 이력서를 공고마다 맞춤"
          }
        ],
        "note": "플랫폼과 쓰려는 모델에 따라 고르십시오. 이 도구들은 서로 비교 시험하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "JadeAI는 어떤 언어를 지원합니까?",
            "a": "화면은 중국어와 영어이며, README는 이력서 내용을 10개 언어로 번역한다고 안내합니다. 국내 채용 양식에 맞는지는 내보낸 결과로 확인하십시오."
          },
          {
            "q": "Linux 데스크톱 앱이 있습니까?",
            "a": "출시 버전에는 Mac과 Windows 설치 파일이 있습니다. Linux에서는 Docker 이미지를 쓸 수 있습니다."
          },
          {
            "q": "기존 이력서를 가져올 수 있습니까?",
            "a": "README에 따르면 AI가 PDF나 이미지를 읽고, JSON 내보내기 파일은 가져올 수 있습니다."
          },
          {
            "q": "데스크톱 데이터는 어디에 있습니까?",
            "a": "JadeAI 앱 데이터 폴더에 있으며, README에 따르면 제거해도 삭제되지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "JadeAI는 Mac이나 Windows에서 화면 편집기로 이력서를 만들고 AI 제공업체를 직접 고르려는 사람에게 맞습니다. Ollama 사용법이 문서화된 도구가 필요하면 Reactive Resume나 Resume Matcher를 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/LingyiChen-AI/JadeAI), 2027년 1월 2일 확인.",
          "[버전 0.8.2](https://github.com/LingyiChen-AI/JadeAI/releases/tag/v0.8.2), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Reactive Resume 리뷰](/ko/power-local-llm/reactive-resume-review): 오픈소스 이력서 도구.",
          "[Resume Matcher 리뷰](/ko/power-local-llm/resume-matcher-review): 공고별 맞춤.",
          "[로컬 AI 이력서 작성 도구 추천](/ko/power-local-llm/best-local-ai-resume-builders): 선택 방법.",
          "[로컬 AI 글쓰기·문서 도구 비교](/ko/power-local-llm/local-ai-writing-document-apps-compared): 분류 표.",
          "[로컬 AI 앱 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
