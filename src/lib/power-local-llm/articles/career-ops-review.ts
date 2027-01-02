// Career-Ops Review (https://github.com/career-ops-hq/career-ops)
// Slug: career-ops-review. Sources read 2027-01-02, no hands-on testing. See docs/name-search-facts/career-ops.md.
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
    "originalSource": "https://github.com/career-ops-hq/career-ops",
    "nugget": {
      "angle": "a code check against invented CV facts inside a job search agent",
      "fact": "A check in code stops a PDF whose numbers or facts appear in neither the CV nor the article digest.",
      "sourceUrl": "https://github.com/career-ops-hq/career-ops",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/career-ops-review-hero-en.webp",
    "title": "Career-Ops Review: A Job Search Agent That Tailors Your CV to Each Role",
    "seoTitle": "Career-Ops Review: AI Job Search Agent for Your CV",
    "intro": "Career-Ops is a free, MIT-licensed job search agent that runs inside an AI coding tool: it scores a job ad against your CV, then drafts a tailored CV, cover letter and answers for you to send. The latest release is [2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0), dated 16 December 2026, and the [repository](https://github.com/career-ops-hq/career-ops) was changed on 31 December 2026. This review rests on the repository and its documentation, read on 2 January 2027; PromptQuorum has not installed or tested the tool.",
    "metaDescription": "Career-Ops review: free MIT job search agent that scores job ads against your CV, drafts tailored PDFs and cover letters. Setup, models and data flow.",
    "twitterDescription": "Career-Ops scores job ads against your CV and drafts tailored PDFs. Free and MIT-licensed.",
    "audience": "Job seekers who already use an AI coding tool or are comfortable in a terminal.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Career-Ops review",
    "targetKeywords": [
      "Career-Ops review",
      "career-ops",
      "ai job search agent",
      "tailor cv with ai open source",
      "career ops claude code",
      "career-ops ollama",
      "open source job application tracker"
    ],
    "current_models_mentioned": [
      "Llama 3.3",
      "Mistral Nemo",
      "Qwen 2.5",
      "Gemma 3"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Career-Ops is a set of prompts and Node scripts that turn an AI coding tool into a job search assistant for scoring roles and tailoring your CV.** **You review every draft and press Submit yourself.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Career-Ops run on a local model?",
        "answer": "Yes, according to the README, through Ollama or an OpenAI-compatible endpoint. The usual setup runs in an AI coding tool, and that tool’s model provider receives what it reads.",
        "bullets": [
          "Scores each job ad against your CV.",
          "Tailored CV as PDF, cover letters and interview preparation.",
          "According to the project, it does not submit applications or send email.",
          "Free and open source under MIT."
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
        "label": "Before You Install Career-Ops",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Career-Ops?",
        "anchor": "what-is-career-ops"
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
            "text": "Career-Ops is an open-source job search agent that evaluates job ads and tailors your CV."
          },
          {
            "type": "plain-terms",
            "text": "You paste a job ad, read the score and drafts, and decide whether to apply."
          }
        ],
        "items": [
          "Maintenance: release 2.0.0 on 16 December 2026 and a change on 31 December 2026, so no stale-project warning applies.",
          "Setup: a terminal, Node.js and an AI coding tool.",
          "Models: the coding tool’s model, or local models through Ollama.",
          "Screens: the web app and terminal dashboard come in English and Norwegian."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository and documentation, read on 2 January 2027. Nothing was installed or run."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Career-Ops",
        "content": "**Decide which AI tool and model will read your CV.**",
        "items": [
          "AI provider: the README says whatever you ask it to read, your CV included, goes to the provider you chose.",
          "Local models: the [budget guide](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md) says reliable evaluations need larger models and suitable hardware.",
          "Web app: the project labels it alpha, and it fetches company logos from Google, which receives the company domain.",
          "Shared job map: searching it is opt-in and sends your search filters, not your CV.",
          "Job boards: follow their terms; the project’s disclaimer warns against mass applications."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-career-ops",
        "title": "What Is Career-Ops?",
        "content": [
          "**Career-Ops works on plain files on your computer: your CV, a tracker, reports and settings.** The AI work is done by the coding tool you open in that folder.",
          "It was created by Santiago Fernández de Valderrama with outside contributors; the repository lists sponsors."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**One command creates the project folder, then you open your AI tool in it.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Install",
            "Details": "`npx @santifer/career-ops init` (needs Node.js 22.19 or newer)"
          },
          {
            "Item": "AI tool",
            "Details": "Claude Code, Codex, Qwen, OpenCode, Antigravity or Grok"
          },
          {
            "Item": "Systems",
            "Details": "Mac, Windows, Linux"
          },
          {
            "Item": "PDF export",
            "Details": "`npx playwright install chromium`"
          },
          {
            "Item": "Website",
            "Details": "[career-ops.org](https://career-ops.org/)"
          },
          {
            "Item": "Source code",
            "Details": "[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops), MIT"
          },
          {
            "Item": "Privacy policy",
            "Details": "[career-ops.org/privacy](https://career-ops.org/privacy)"
          }
        ],
        "note": "At the first start, setup happens in a chat."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the README; none has been tested here.**",
        "items": [
          "**Evaluation:** a score from 1 to 5 against your CV, including a check whether the posting is still open.",
          "**Documents:** tailored ATS-readable CV as PDF and cover letters.",
          "**Fact check:** code stops a PDF whose numbers or facts appear in neither your CV nor your article notes; read every CV anyway.",
          "**Search and tracking:** job board scanner, application tracker and follow-up reminders.",
          "**Interviews:** preparation plans, practice and negotiation scripts."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**According to the README, there is no account and no analytics in the tool, and your CV goes only to the AI provider you chose and to employers you apply to.**",
          "Optional features contact other services: the shared job map, sharing company job boards, plugins, and version checks at GitHub."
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
            "App": "[Resume Matcher](/power-local-llm/resume-matcher-review)",
            "Platforms": "Self-hosted",
            "Price / license": "Free, Apache-2.0",
            "Key difference": "Browser interface for tailoring one master resume"
          },
          {
            "App": "[Dossier](/power-local-llm/dossier-review)",
            "Platforms": "Windows, Linux, self-hosted",
            "Price / license": "Free, AGPL-3.0",
            "Key difference": "Job search app with its own interface"
          }
        ],
        "note": "Choose by whether you want a terminal workflow or an app interface. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Does it apply for me?",
            "a": "No. The README says it drafts answers and you click Submit."
          },
          {
            "q": "Do I need a paid AI plan?",
            "a": "Not necessarily: the project names free tiers, OpenRouter free models and Ollama. Quality and limits depend on the model."
          },
          {
            "q": "Is there a graphical interface?",
            "a": "There is an experimental web app and a terminal dashboard."
          },
          {
            "q": "Which countries does it cover?",
            "a": "The project ships instruction files for several languages and markets; check that the job boards you use are supported."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Career-Ops suits people who search actively, like working in a terminal and want a second opinion before applying. If you want a point-and-click app, look at Resume Matcher or Dossier."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/career-ops-hq/career-ops), read 2 January 2027.",
          "[Release 2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0), read 2 January 2027.",
          "[Running on a budget](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md), read 2 January 2027.",
          "[Privacy notice](https://career-ops.org/privacy), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Resume Matcher Review](/power-local-llm/resume-matcher-review): tailoring to job ads.",
          "[Dossier Review](/power-local-llm/dossier-review): resumes and application tracking.",
          "[Best Local AI Resume Builders](/power-local-llm/best-local-ai-resume-builders): which one to pick.",
          "[Local Writing and Document Apps Compared](/power-local-llm/local-ai-writing-document-apps-compared): the category table.",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Career-Ops Review: A Job Search Agent That Tailors Your CV to Each Role",
      "description": "Career-Ops review: free MIT job search agent that scores job ads against your CV, drafts tailored PDFs and cover letters. Setup, models and data flow.",
      "url": "https://www.promptquorum.com/power-local-llm/career-ops-review",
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
        "audienceType": "Job seekers who already use an AI coding tool or are comfortable in a terminal."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Career-Ops"
        },
        {
          "@type": "Thing",
          "name": "Job search"
        },
        {
          "@type": "Thing",
          "name": "Resume tailoring"
        },
        {
          "@type": "Thing",
          "name": "Cover letters"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/career-ops-review"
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
          "name": "Career-Ops Review",
          "item": "https://www.promptquorum.com/power-local-llm/career-ops-review"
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
    "originalSource": "https://github.com/career-ops-hq/career-ops",
    "nugget": {
      "angle": "a code check against invented CV facts inside a job search agent",
      "fact": "A check in code stops a PDF whose numbers or facts appear in neither the CV nor the article digest.",
      "sourceUrl": "https://github.com/career-ops-hq/career-ops",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/career-ops-review-hero-de.webp",
    "title": "Career-Ops im Überblick: Jobsuche-Agent, der den Lebenslauf je Stelle anpasst",
    "seoTitle": "Career-Ops: KI-Agent für Jobsuche und Lebenslauf",
    "intro": "Career-Ops ist ein kostenloser Jobsuche-Agent unter MIT-Lizenz, der in einem KI-Coding-Tool läuft: Er bewertet eine Stellenanzeige anhand Ihres Lebenslaufs und entwirft angepassten Lebenslauf, Anschreiben und Antworten, die Sie selbst versenden. Die neueste Version ist [2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0) vom 16. Dezember 2026, am [Repository](https://github.com/career-ops-hq/career-ops) wurde am 31. Dezember 2026 gearbeitet. Grundlage sind Repository und Dokumentation, gelesen am 2. Januar 2027; PromptQuorum hat das Werkzeug weder installiert noch getestet.",
    "metaDescription": "Career-Ops im Überblick: kostenloser Jobsuche-Agent (MIT), der Anzeigen mit dem Lebenslauf abgleicht und angepasste PDFs und Anschreiben entwirft.",
    "twitterDescription": "Career-Ops gleicht Stellenanzeigen mit dem Lebenslauf ab und entwirft angepasste PDFs. Kostenlos, MIT.",
    "audience": "Bewerberinnen und Bewerber, die bereits ein KI-Coding-Tool nutzen oder sich im Terminal zurechtfinden.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Career-Ops Test",
    "targetKeywords": [
      "Career-Ops Test",
      "career-ops",
      "ki jobsuche agent",
      "lebenslauf anpassen ki open source",
      "career ops claude code",
      "career-ops ollama",
      "bewerbungen verwalten open source"
    ],
    "current_models_mentioned": [
      "Llama 3.3",
      "Mistral Nemo",
      "Qwen 2.5",
      "Gemma 3"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Career-Ops ist eine Sammlung aus Prompts und Node-Skripten, die ein KI-Coding-Tool zum Bewerbungsassistenten für Stellenbewertung und Lebenslauf-Anpassung macht.** **Sie prüfen jeden Entwurf und klicken selbst auf Senden.**",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft Career-Ops mit einem lokalen Modell?",
        "answer": "Laut README ja, über Ollama oder einen OpenAI-kompatiblen Endpunkt. Üblich ist der Betrieb in einem KI-Coding-Tool, dessen Modellanbieter erhält, was es liest.",
        "bullets": [
          "Bewertet jede Anzeige anhand Ihres Lebenslaufs.",
          "Angepasster Lebenslauf als PDF, Anschreiben und Interviewvorbereitung.",
          "Laut Projekt reicht es keine Bewerbung ein und verschickt keine E-Mail.",
          "Kostenlos und quelloffen unter MIT."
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
        "label": "Vor der Installation von Career-Ops",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Career-Ops?",
        "anchor": "what-is-career-ops"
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
            "text": "Career-Ops ist ein quelloffener Jobsuche-Agent, der Anzeigen bewertet und den Lebenslauf anpasst."
          },
          {
            "type": "plain-terms",
            "text": "Sie fügen eine Anzeige ein, lesen Bewertung und Entwürfe und entscheiden, ob Sie sich bewerben."
          }
        ],
        "items": [
          "Pflege: Version 2.0.0 am 16. Dezember 2026 und eine Änderung am 31. Dezember 2026, daher kein Veraltet-Hinweis.",
          "Einrichtung: Terminal, Node.js und ein KI-Coding-Tool.",
          "Modelle: das Modell des Coding-Tools oder lokale Modelle über Ollama.",
          "Oberflächen: Web-App und Terminal-Dashboard auf Englisch und Norwegisch."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository und Dokumentation, gelesen am 2. Januar 2027. Nichts wurde installiert oder ausgeführt."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Career-Ops",
        "content": "**Entscheiden Sie, welches KI-Tool und Modell Ihren Lebenslauf liest.**",
        "items": [
          "KI-Anbieter: Laut README geht alles, was Sie lesen lassen, auch der Lebenslauf, an den gewählten Anbieter.",
          "Lokale Modelle: Laut [Budget-Anleitung](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md) brauchen verlässliche Bewertungen größere Modelle und passende Hardware.",
          "Web-App: Das Projekt bezeichnet sie als Alpha; Firmenlogos lädt sie von Google, das dabei die Firmendomain erhält.",
          "Gemeinsame Stellenkarte: Die Suche darin ist freiwillig und sendet Ihre Suchfilter, nicht den Lebenslauf.",
          "Jobbörsen: Beachten Sie deren Bedingungen; der Haftungshinweis des Projekts warnt vor Massenbewerbungen."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-career-ops",
        "title": "Was ist Career-Ops?",
        "content": [
          "**Career-Ops arbeitet mit einfachen Dateien auf Ihrem Rechner: Lebenslauf, Tracker, Berichte und Einstellungen.** Die KI-Arbeit erledigt das Coding-Tool, das Sie in diesem Ordner öffnen.",
          "Entwickelt wurde es von Santiago Fernández de Valderrama mit externen Mitwirkenden; das Repository nennt Sponsoren."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Ein Befehl legt den Projektordner an, danach öffnen Sie dort Ihr KI-Tool.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Installation",
            "Angaben": "`npx @santifer/career-ops init` (benötigt Node.js 22.19 oder neuer)"
          },
          {
            "Punkt": "KI-Tool",
            "Angaben": "Claude Code, Codex, Qwen, OpenCode, Antigravity oder Grok"
          },
          {
            "Punkt": "Systeme",
            "Angaben": "Mac, Windows, Linux"
          },
          {
            "Punkt": "PDF-Export",
            "Angaben": "`npx playwright install chromium`"
          },
          {
            "Punkt": "Website",
            "Angaben": "[career-ops.org](https://career-ops.org/)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops), MIT"
          },
          {
            "Punkt": "Datenschutz",
            "Angaben": "[career-ops.org/privacy](https://career-ops.org/privacy)"
          }
        ],
        "note": "Beim ersten Start läuft die Einrichtung als Chat."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus der README; keine wurde hier getestet.**",
        "items": [
          "**Bewertung:** Note von 1 bis 5 anhand Ihres Lebenslaufs, samt Prüfung, ob die Anzeige noch offen ist.",
          "**Unterlagen:** angepasster, ATS-lesbarer Lebenslauf als PDF und Anschreiben.",
          "**Faktenprüfung:** Code stoppt ein PDF mit Zahlen oder Fakten, die weder im Lebenslauf noch in Ihren Notizen stehen; lesen Sie trotzdem jeden Lebenslauf.",
          "**Suche und Übersicht:** Scanner für Jobbörsen, Bewerbungstracker und Erinnerungen zum Nachfassen.",
          "**Interviews:** Vorbereitungspläne, Übungen und Verhandlungsskripte."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Laut README hat das Werkzeug weder Konto noch Analyse, und Ihr Lebenslauf geht nur an den gewählten KI-Anbieter und an Arbeitgeber, bei denen Sie sich bewerben.**",
          "Optionale Funktionen kontaktieren weitere Dienste: die gemeinsame Stellenkarte, das Teilen von Firmen-Jobseiten, Plugins und die Versionsprüfung bei GitHub."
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
            "App": "[Resume Matcher](/de/power-local-llm/resume-matcher-review)",
            "Plattformen": "Selbst gehostet",
            "Preis / Lizenz": "Kostenlos, Apache-2.0",
            "Unterschied": "Browser-Oberfläche zum Anpassen eines Stammlebenslaufs"
          },
          {
            "App": "[Dossier](/de/power-local-llm/dossier-review)",
            "Plattformen": "Windows, Linux, selbst gehostet",
            "Preis / Lizenz": "Kostenlos, AGPL-3.0",
            "Unterschied": "Jobsuche-App mit eigener Oberfläche"
          }
        ],
        "note": "Wählen Sie danach, ob Sie im Terminal oder in einer App arbeiten möchten. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Bewirbt es sich für mich?",
            "a": "Nein. Laut README entwirft es die Antworten, auf Senden klicken Sie."
          },
          {
            "q": "Brauche ich ein kostenpflichtiges KI-Abo?",
            "a": "Nicht unbedingt: Das Projekt nennt Gratisstufen, kostenlose OpenRouter-Modelle und Ollama. Qualität und Grenzen hängen vom Modell ab."
          },
          {
            "q": "Gibt es eine grafische Oberfläche?",
            "a": "Es gibt eine experimentelle Web-App und ein Terminal-Dashboard."
          },
          {
            "q": "Deckt es den deutschen Markt ab?",
            "a": "Das Projekt liefert Anweisungsdateien für mehrere Sprachen und Märkte, auch Deutsch; prüfen Sie, ob Ihre Jobbörsen unterstützt werden."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Career-Ops passt zu allen, die aktiv suchen, gern im Terminal arbeiten und vor einer Bewerbung eine zweite Meinung wollen. Wer lieber klickt, sieht sich Resume Matcher oder Dossier an."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/career-ops-hq/career-ops), gelesen am 2. Januar 2027.",
          "[Version 2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0), gelesen am 2. Januar 2027.",
          "[Anleitung für kleines Budget](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md), gelesen am 2. Januar 2027.",
          "[Datenschutzhinweis](https://career-ops.org/privacy), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Rezension zu Resume Matcher](/de/power-local-llm/resume-matcher-review): Anpassen an Anzeigen.",
          "[Rezension zu Dossier](/de/power-local-llm/dossier-review): Lebenslauf und Bewerbungsübersicht.",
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
    "originalSource": "https://github.com/career-ops-hq/career-ops",
    "nugget": {
      "angle": "a code check against invented CV facts inside a job search agent",
      "fact": "A check in code stops a PDF whose numbers or facts appear in neither the CV nor the article digest.",
      "sourceUrl": "https://github.com/career-ops-hq/career-ops",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/career-ops-review-hero-fr.webp",
    "title": "Avis Career-Ops : l’agent de recherche d’emploi qui adapte votre CV à chaque poste",
    "seoTitle": "Avis Career-Ops : agent IA pour l’emploi et le CV",
    "intro": "Career-Ops est un agent de recherche d’emploi gratuit sous licence MIT qui fonctionne dans un outil de code avec IA : il note une offre par rapport à votre CV, puis prépare un CV adapté, une lettre et des réponses que vous envoyez vous-même. La dernière version est la [2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0) du 16 décembre 2026, et le [dépôt](https://github.com/career-ops-hq/career-ops) a été modifié le 31 décembre 2026. Cet avis s’appuie sur le dépôt et sa documentation, lus le 2 janvier 2027 ; PromptQuorum n’a ni installé ni testé l’outil.",
    "metaDescription": "Avis Career-Ops : agent d’emploi gratuit (MIT) qui note les offres selon votre CV et prépare des PDF et lettres adaptés. Installation et données.",
    "twitterDescription": "Career-Ops note les offres selon votre CV et prépare des PDF adaptés. Gratuit, sous licence MIT.",
    "audience": "Personnes en recherche d’emploi qui utilisent déjà un outil de code avec IA ou sont à l’aise dans un terminal.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Career-Ops",
    "targetKeywords": [
      "avis Career-Ops",
      "career-ops",
      "agent ia recherche emploi",
      "adapter cv ia open source",
      "career ops claude code",
      "career-ops ollama",
      "suivi candidatures open source"
    ],
    "current_models_mentioned": [
      "Llama 3.3",
      "Mistral Nemo",
      "Qwen 2.5",
      "Gemma 3"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Career-Ops est un ensemble de consignes et de scripts Node qui transforme un outil de code avec IA en assistant pour noter les postes et adapter votre CV.** **Vous relisez chaque brouillon et cliquez vous-même sur Envoyer.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Career-Ops fonctionne-t-il avec un modèle local ?",
        "answer": "Oui, selon le README, via Ollama ou un point d’accès compatible OpenAI. En usage courant, il tourne dans un outil de code dont le fournisseur de modèle reçoit ce qui est lu.",
        "bullets": [
          "Note chaque offre par rapport à votre CV.",
          "CV adapté en PDF, lettres et préparation aux entretiens.",
          "Selon le projet, il n’envoie ni candidature ni e-mail à votre place.",
          "Gratuit et open source sous licence MIT."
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
        "label": "Avant d’installer Career-Ops",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Career-Ops ?",
        "anchor": "what-is-career-ops"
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
            "text": "Career-Ops est un agent open source qui évalue les offres et adapte votre CV."
          },
          {
            "type": "plain-terms",
            "text": "Vous collez une offre, lisez la note et les brouillons, puis décidez de postuler ou non."
          }
        ],
        "items": [
          "Maintenance : version 2.0.0 le 16 décembre 2026 et une modification le 31 décembre 2026, donc pas d’alerte de projet inactif.",
          "Installation : un terminal, Node.js et un outil de code avec IA.",
          "Modèles : celui de l’outil, ou des modèles locaux via Ollama.",
          "Écrans : l’application web et le tableau de bord sont en anglais et en norvégien."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt et la documentation, lus le 2 janvier 2027. Rien n’a été installé ni exécuté."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Career-Ops",
        "content": "**Choisissez l’outil et le modèle qui liront votre CV.**",
        "items": [
          "Fournisseur d’IA : selon le README, ce que vous lui faites lire, CV compris, va au fournisseur choisi.",
          "Modèles locaux : d’après le [guide petit budget](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md), des évaluations fiables demandent de plus grands modèles et un matériel adapté.",
          "Application web : le projet la dit en version alpha ; elle charge les logos chez Google, qui reçoit le domaine de l’entreprise.",
          "Carte commune des offres : la recherche y est facultative et envoie vos filtres, pas votre CV.",
          "Sites d’emploi : respectez leurs conditions ; l’avertissement du projet déconseille les candidatures en masse."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-career-ops",
        "title": "Qu’est-ce que Career-Ops ?",
        "content": [
          "**Career-Ops travaille sur des fichiers simples de votre ordinateur : CV, suivi, rapports et réglages.** L’IA est fournie par l’outil de code ouvert dans ce dossier.",
          "Il a été créé par Santiago Fernández de Valderrama avec des contributeurs externes ; le dépôt cite des sponsors."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l’outil",
        "content": "**Une commande crée le dossier du projet, puis vous y ouvrez votre outil d’IA.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Installation",
            "Détails": "`npx @santifer/career-ops init` (Node.js 22.19 ou plus récent)"
          },
          {
            "Élément": "Outil d’IA",
            "Détails": "Claude Code, Codex, Qwen, OpenCode, Antigravity ou Grok"
          },
          {
            "Élément": "Systèmes",
            "Détails": "Mac, Windows, Linux"
          },
          {
            "Élément": "Export PDF",
            "Détails": "`npx playwright install chromium`"
          },
          {
            "Élément": "Site web",
            "Détails": "[career-ops.org](https://career-ops.org/)"
          },
          {
            "Élément": "Code source",
            "Détails": "[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops), MIT"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[career-ops.org/privacy](https://career-ops.org/privacy)"
          }
        ],
        "note": "Au premier lancement, la configuration se fait en discutant."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent du README ; aucune n’a été testée ici.**",
        "items": [
          "**Évaluation :** note de 1 à 5 par rapport à votre CV, avec vérification que l’offre est toujours ouverte.",
          "**Documents :** CV adapté lisible par les ATS en PDF et lettres.",
          "**Contrôle des faits :** le code bloque un PDF contenant des chiffres ou faits absents de votre CV et de vos notes ; relisez tout de même chaque CV.",
          "**Recherche et suivi :** balayage de sites d’emploi, suivi des candidatures et relances.",
          "**Entretiens :** plans de préparation, entraînement et scripts de négociation."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Circulation des données et confidentialité",
        "content": [
          "**Selon le README, l’outil n’a ni compte ni mesure d’audience, et votre CV ne va qu’au fournisseur d’IA choisi et aux employeurs visés.**",
          "Des fonctions facultatives contactent d’autres services : la carte commune, le partage de pages d’offres, les extensions et la vérification de version sur GitHub."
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
            "Application": "[Resume Matcher](/fr/power-local-llm/resume-matcher-review)",
            "Plateformes": "Auto-hébergé",
            "Prix / licence": "Gratuit, Apache-2.0",
            "Différence": "Interface web pour adapter un CV de base"
          },
          {
            "Application": "[Dossier](/fr/power-local-llm/dossier-review)",
            "Plateformes": "Windows, Linux, auto-hébergé",
            "Prix / licence": "Gratuit, AGPL-3.0",
            "Différence": "Application d’emploi avec sa propre interface"
          }
        ],
        "note": "Choisissez selon que vous préférez le terminal ou une application. Ces outils n’ont pas été testés entre eux."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Postule-t-il à ma place ?",
            "a": "Non. Selon le README, il rédige les réponses et c’est vous qui cliquez sur Envoyer."
          },
          {
            "q": "Faut-il un abonnement IA payant ?",
            "a": "Pas forcément : le projet cite des offres gratuites, les modèles gratuits d’OpenRouter et Ollama. La qualité et les limites dépendent du modèle."
          },
          {
            "q": "Y a-t-il une interface graphique ?",
            "a": "Il existe une application web expérimentale et un tableau de bord en terminal."
          },
          {
            "q": "Couvre-t-il le marché français ?",
            "a": "Le projet fournit des fichiers de consignes pour plusieurs langues, dont le français ; vérifiez que vos sites d’emploi sont pris en charge."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Career-Ops convient à qui cherche activement, aime le terminal et veut un second avis avant de postuler. Pour une application à la souris, voyez Resume Matcher ou Dossier."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/career-ops-hq/career-ops), lus le 2 janvier 2027.",
          "[Version 2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0), lue le 2 janvier 2027.",
          "[Guide petit budget](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md), lu le 2 janvier 2027.",
          "[Avis de confidentialité](https://career-ops.org/privacy), lu le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Resume Matcher](/fr/power-local-llm/resume-matcher-review) : adaptation aux offres.",
          "[Avis sur Dossier](/fr/power-local-llm/dossier-review) : CV et suivi des candidatures.",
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
    "originalSource": "https://github.com/career-ops-hq/career-ops",
    "nugget": {
      "angle": "a code check against invented CV facts inside a job search agent",
      "fact": "A check in code stops a PDF whose numbers or facts appear in neither the CV nor the article digest.",
      "sourceUrl": "https://github.com/career-ops-hq/career-ops",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/career-ops-review-hero-es.webp",
    "title": "Reseña de Career-Ops: el agente de búsqueda de empleo que adapta tu CV a cada puesto",
    "seoTitle": "Reseña de Career-Ops: agente de IA para tu empleo",
    "intro": "Career-Ops es un agente de búsqueda de empleo gratuito con licencia MIT que funciona dentro de una herramienta de programación con IA: puntúa una oferta frente a tu currículum y prepara un currículum adaptado, una carta y respuestas que envías tú. La última versión es la [2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0), del 16 de diciembre de 2026, y el [repositorio](https://github.com/career-ops-hq/career-ops) se modificó el 31 de diciembre de 2026. La reseña se basa en el repositorio y su documentación, leídos el 2 de enero de 2027; PromptQuorum no ha instalado ni probado la herramienta.",
    "metaDescription": "Reseña de Career-Ops: agente de empleo gratuito (MIT) que puntúa ofertas según tu currículum y prepara PDF y cartas adaptadas. Instalación y datos.",
    "twitterDescription": "Career-Ops puntúa ofertas según tu currículum y prepara PDF adaptados. Gratis y con licencia MIT.",
    "audience": "Personas que buscan empleo y ya usan una herramienta de programación con IA o se manejan en una terminal.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña Career-Ops",
    "targetKeywords": [
      "reseña Career-Ops",
      "career-ops",
      "agente ia busqueda de empleo",
      "adaptar curriculum ia open source",
      "career ops claude code",
      "career-ops ollama",
      "seguimiento de candidaturas open source"
    ],
    "current_models_mentioned": [
      "Llama 3.3",
      "Mistral Nemo",
      "Qwen 2.5",
      "Gemma 3"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Career-Ops es un conjunto de instrucciones y scripts de Node que convierte una herramienta de programación con IA en asistente para puntuar puestos y adaptar tu currículum.** **Revisas cada borrador y pulsas Enviar tú.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Career-Ops funciona con un modelo local?",
        "answer": "Sí, según el README, mediante Ollama o un punto de acceso compatible con OpenAI. Lo habitual es usarlo en una herramienta de programación, cuyo proveedor de modelo recibe lo que lee.",
        "bullets": [
          "Puntúa cada oferta frente a tu currículum.",
          "Currículum adaptado en PDF, cartas y preparación de entrevistas.",
          "Según el proyecto, no envía candidaturas ni correos por ti.",
          "Gratuito y de código abierto bajo MIT."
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
        "label": "Antes de instalar Career-Ops",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Career-Ops?",
        "anchor": "what-is-career-ops"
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
            "text": "Career-Ops es un agente de código abierto que evalúa ofertas y adapta tu currículum."
          },
          {
            "type": "plain-terms",
            "text": "Pegas una oferta, lees la puntuación y los borradores y decides si te presentas."
          }
        ],
        "items": [
          "Mantenimiento: versión 2.0.0 el 16 de diciembre de 2026 y un cambio el 31 de diciembre de 2026, así que no procede aviso de proyecto parado.",
          "Instalación: terminal, Node.js y una herramienta de programación con IA.",
          "Modelos: el de la herramienta, o modelos locales con Ollama.",
          "Pantallas: la app web y el panel de terminal están en inglés y noruego."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio y la documentación, leídos el 2 de enero de 2027. No se instaló ni ejecutó nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Career-Ops",
        "content": "**Decide qué herramienta y modelo leerán tu currículum.**",
        "items": [
          "Proveedor de IA: según el README, lo que le pidas leer, incluido el currículum, va al proveedor elegido.",
          "Modelos locales: según la [guía de bajo presupuesto](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md), las evaluaciones fiables requieren modelos mayores y equipo adecuado.",
          "App web: el proyecto la considera alfa; carga los logotipos desde Google, que recibe el dominio de la empresa.",
          "Mapa compartido de ofertas: buscar en él es opcional y envía tus filtros, no tu currículum.",
          "Portales de empleo: respeta sus condiciones; el aviso legal del proyecto desaconseja las candidaturas en masa."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-career-ops",
        "title": "¿Qué es Career-Ops?",
        "content": [
          "**Career-Ops trabaja con archivos sencillos de tu equipo: currículum, seguimiento, informes y ajustes.** La IA la pone la herramienta de programación que abres en esa carpeta.",
          "Lo creó Santiago Fernández de Valderrama con colaboradores externos; el repositorio cita patrocinadores."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": "**Un comando crea la carpeta del proyecto y después abres allí tu herramienta de IA.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Instalación",
            "Detalles": "`npx @santifer/career-ops init` (requiere Node.js 22.19 o posterior)"
          },
          {
            "Elemento": "Herramienta de IA",
            "Detalles": "Claude Code, Codex, Qwen, OpenCode, Antigravity o Grok"
          },
          {
            "Elemento": "Sistemas",
            "Detalles": "Mac, Windows, Linux"
          },
          {
            "Elemento": "Exportar PDF",
            "Detalles": "`npx playwright install chromium`"
          },
          {
            "Elemento": "Sitio web",
            "Detalles": "[career-ops.org](https://career-ops.org/)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops), MIT"
          },
          {
            "Elemento": "Privacidad",
            "Detalles": "[career-ops.org/privacy](https://career-ops.org/privacy)"
          }
        ],
        "note": "En el primer arranque, la configuración se hace conversando."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden del README; ninguna se ha probado aquí.**",
        "items": [
          "**Evaluación:** puntuación de 1 a 5 frente a tu currículum, con comprobación de que la oferta sigue abierta.",
          "**Documentos:** currículum adaptado y legible por ATS en PDF, y cartas.",
          "**Control de datos:** el código bloquea un PDF con cifras o datos que no estén en tu currículum ni en tus notas; lee igualmente cada currículum.",
          "**Búsqueda y seguimiento:** rastreo de portales, registro de candidaturas y recordatorios.",
          "**Entrevistas:** planes de preparación, práctica y guiones de negociación."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Según el README, la herramienta no tiene cuenta ni analítica, y tu currículum solo va al proveedor de IA elegido y a las empresas a las que te presentas.**",
          "Hay funciones opcionales que contactan con otros servicios: el mapa compartido, compartir páginas de empleo, complementos y la comprobación de versiones en GitHub."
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
            "App": "[Resume Matcher](/es/power-local-llm/resume-matcher-review)",
            "Plataformas": "Autoalojado",
            "Precio / licencia": "Gratis, Apache-2.0",
            "Diferencia": "Interfaz web para adaptar un currículum base"
          },
          {
            "App": "[Dossier](/es/power-local-llm/dossier-review)",
            "Plataformas": "Windows, Linux, autoalojado",
            "Precio / licencia": "Gratis, AGPL-3.0",
            "Diferencia": "App de empleo con interfaz propia"
          }
        ],
        "note": "Elige según prefieras terminal o una aplicación. Estas herramientas no se probaron entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Se presenta por mí?",
            "a": "No. Según el README, redacta las respuestas y tú pulsas Enviar."
          },
          {
            "q": "¿Necesito una suscripción de IA de pago?",
            "a": "No necesariamente: el proyecto cita planes gratuitos, modelos gratis de OpenRouter y Ollama. La calidad y los límites dependen del modelo."
          },
          {
            "q": "¿Tiene interfaz gráfica?",
            "a": "Hay una app web experimental y un panel de terminal."
          },
          {
            "q": "¿Sirve para el mercado en español?",
            "a": "El proyecto incluye archivos de instrucciones en varios idiomas, entre ellos el español; comprueba que tus portales estén admitidos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Career-Ops encaja con quien busca activamente, se mueve bien en la terminal y quiere una segunda opinión antes de presentarse. Si prefieres una app de clics, mira Resume Matcher o Dossier."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/career-ops-hq/career-ops), leídos el 2 de enero de 2027.",
          "[Versión 2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0), leída el 2 de enero de 2027.",
          "[Guía de bajo presupuesto](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md), leída el 2 de enero de 2027.",
          "[Aviso de privacidad](https://career-ops.org/privacy), leído el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Resume Matcher](/es/power-local-llm/resume-matcher-review): adaptación a ofertas.",
          "[Reseña de Dossier](/es/power-local-llm/dossier-review): currículum y seguimiento.",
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
    "originalSource": "https://github.com/career-ops-hq/career-ops",
    "nugget": {
      "angle": "a code check against invented CV facts inside a job search agent",
      "fact": "A check in code stops a PDF whose numbers or facts appear in neither the CV nor the article digest.",
      "sourceUrl": "https://github.com/career-ops-hq/career-ops",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/career-ops-review-hero-pt.webp",
    "title": "Análise do Career-Ops: o agente de busca de emprego que adapta o currículo a cada vaga",
    "seoTitle": "Análise do Career-Ops: agente de IA para emprego",
    "intro": "O Career-Ops é um agente de busca de emprego gratuito, com licença MIT, que roda dentro de uma ferramenta de programação com IA: avalia uma vaga em relação ao seu currículo e prepara currículo adaptado, carta e respostas que você mesmo envia. A versão mais recente é a [2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0), de 16 de dezembro de 2026, e o [repositório](https://github.com/career-ops-hq/career-ops) foi alterado em 31 de dezembro de 2026. A análise se baseia no repositório e na documentação, lidos em 2 de janeiro de 2027; o PromptQuorum não instalou nem testou a ferramenta.",
    "metaDescription": "Análise do Career-Ops: agente de emprego gratuito (MIT) que avalia vagas com base no seu currículo e prepara PDFs e cartas. Instalação e dados.",
    "twitterDescription": "O Career-Ops avalia vagas com base no currículo e prepara PDFs adaptados. Grátis, licença MIT.",
    "audience": "Quem procura emprego e já usa uma ferramenta de programação com IA ou se sente à vontade no terminal.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise Career-Ops",
    "targetKeywords": [
      "análise Career-Ops",
      "career-ops",
      "agente ia busca de emprego",
      "adaptar curriculo ia open source",
      "career ops claude code",
      "career-ops ollama",
      "controle de candidaturas open source"
    ],
    "current_models_mentioned": [
      "Llama 3.3",
      "Mistral Nemo",
      "Qwen 2.5",
      "Gemma 3"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**O Career-Ops é um conjunto de instruções e scripts Node que transforma uma ferramenta de programação com IA em assistente para avaliar vagas e adaptar o currículo.** **Você revisa cada rascunho e clica em Enviar.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Career-Ops funciona com um modelo local?",
        "answer": "Sim, segundo o README, via Ollama ou um endpoint compatível com OpenAI. O uso comum é dentro de uma ferramenta de programação, cujo provedor de modelo recebe o que ela lê.",
        "bullets": [
          "Avalia cada vaga em relação ao seu currículo.",
          "Currículo adaptado em PDF, cartas e preparação para entrevistas.",
          "Segundo o projeto, não envia candidaturas nem e-mails por você.",
          "Gratuito e de código aberto sob MIT."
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
        "label": "Antes de instalar o Career-Ops",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Career-Ops?",
        "anchor": "what-is-career-ops"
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
            "text": "O Career-Ops é um agente de código aberto que avalia vagas e adapta o currículo."
          },
          {
            "type": "plain-terms",
            "text": "Você cola uma vaga, lê a nota e os rascunhos e decide se vai se candidatar."
          }
        ],
        "items": [
          "Manutenção: versão 2.0.0 em 16 de dezembro de 2026 e uma alteração em 31 de dezembro de 2026, então não há aviso de projeto parado.",
          "Instalação: terminal, Node.js e uma ferramenta de programação com IA.",
          "Modelos: o da ferramenta, ou modelos locais via Ollama.",
          "Telas: o app web e o painel de terminal estão em inglês e norueguês."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Com base no repositório e na documentação, lidos em 2 de janeiro de 2027. Nada foi instalado nem executado."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Career-Ops",
        "content": "**Decida qual ferramenta e modelo vão ler o seu currículo.**",
        "items": [
          "Provedor de IA: segundo o README, o que você mandar ler, inclusive o currículo, vai para o provedor escolhido.",
          "Modelos locais: segundo o [guia de baixo orçamento](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md), avaliações confiáveis pedem modelos maiores e hardware adequado.",
          "App web: o projeto o classifica como alfa; os logotipos vêm do Google, que recebe o domínio da empresa.",
          "Mapa compartilhado de vagas: a busca nele é opcional e envia seus filtros, não o currículo.",
          "Sites de vagas: respeite os termos deles; o aviso legal do projeto desaconselha candidaturas em massa."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-career-ops",
        "title": "O que é o Career-Ops?",
        "content": [
          "**O Career-Ops trabalha com arquivos simples no seu computador: currículo, controle, relatórios e configurações.** A IA vem da ferramenta de programação aberta nessa pasta.",
          "Foi criado por Santiago Fernández de Valderrama com colaboradores externos; o repositório cita patrocinadores."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**Um comando cria a pasta do projeto; depois você abre nela sua ferramenta de IA.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Instalação",
            "Detalhes": "`npx @santifer/career-ops init` (requer Node.js 22.19 ou superior)"
          },
          {
            "Item": "Ferramenta de IA",
            "Detalhes": "Claude Code, Codex, Qwen, OpenCode, Antigravity ou Grok"
          },
          {
            "Item": "Sistemas",
            "Detalhes": "Mac, Windows, Linux"
          },
          {
            "Item": "Exportar PDF",
            "Detalhes": "`npx playwright install chromium`"
          },
          {
            "Item": "Site",
            "Detalhes": "[career-ops.org](https://career-ops.org/)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops), MIT"
          },
          {
            "Item": "Privacidade",
            "Detalhes": "[career-ops.org/privacy](https://career-ops.org/privacy)"
          }
        ],
        "note": "Na primeira abertura, a configuração é feita em conversa."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm do README; nenhum foi testado aqui.**",
        "items": [
          "**Avaliação:** nota de 1 a 5 em relação ao currículo, com checagem se a vaga continua aberta.",
          "**Documentos:** currículo adaptado e legível por ATS em PDF, além de cartas.",
          "**Checagem de fatos:** o código barra um PDF com números ou fatos ausentes do currículo e das suas notas; leia mesmo assim cada currículo.",
          "**Busca e controle:** varredura de sites de vagas, registro de candidaturas e lembretes.",
          "**Entrevistas:** planos de preparação, treino e roteiros de negociação."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Segundo o README, a ferramenta não tem conta nem análise de uso, e o currículo vai apenas ao provedor de IA escolhido e às empresas em que você se candidata.**",
          "Recursos opcionais contatam outros serviços: o mapa compartilhado, o compartilhamento de páginas de vagas, plugins e a checagem de versão no GitHub."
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
            "App": "[Resume Matcher](/pt/power-local-llm/resume-matcher-review)",
            "Plataformas": "Auto-hospedado",
            "Preço / licença": "Grátis, Apache-2.0",
            "Diferença": "Interface web para adaptar um currículo base"
          },
          {
            "App": "[Dossier](/pt/power-local-llm/dossier-review)",
            "Plataformas": "Windows, Linux, auto-hospedado",
            "Preço / licença": "Grátis, AGPL-3.0",
            "Diferença": "App de emprego com interface própria"
          }
        ],
        "note": "Escolha conforme prefira terminal ou um aplicativo. Essas ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Ele se candidata por mim?",
            "a": "Não. Segundo o README, ele redige as respostas e você clica em Enviar."
          },
          {
            "q": "Preciso de um plano de IA pago?",
            "a": "Não necessariamente: o projeto cita planos gratuitos, modelos grátis do OpenRouter e o Ollama. Qualidade e limites dependem do modelo."
          },
          {
            "q": "Há interface gráfica?",
            "a": "Há um app web experimental e um painel de terminal."
          },
          {
            "q": "Atende o mercado brasileiro?",
            "a": "O projeto tem README em português do Brasil; confira se os sites de vagas que você usa são suportados."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Career-Ops serve a quem procura ativamente, gosta do terminal e quer uma segunda opinião antes de se candidatar. Para um app de cliques, veja o Resume Matcher ou o Dossier."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/career-ops-hq/career-ops), lidos em 2 de janeiro de 2027.",
          "[Versão 2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0), lida em 2 de janeiro de 2027.",
          "[Guia de baixo orçamento](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md), lido em 2 de janeiro de 2027.",
          "[Aviso de privacidade](https://career-ops.org/privacy), lido em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do Resume Matcher](/pt/power-local-llm/resume-matcher-review): adaptação a vagas.",
          "[Análise do Dossier](/pt/power-local-llm/dossier-review): currículo e candidaturas.",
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
    "originalSource": "https://github.com/career-ops-hq/career-ops",
    "nugget": {
      "angle": "a code check against invented CV facts inside a job search agent",
      "fact": "A check in code stops a PDF whose numbers or facts appear in neither the CV nor the article digest.",
      "sourceUrl": "https://github.com/career-ops-hq/career-ops",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/career-ops-review-hero-ja.webp",
    "title": "Career-Opsレビュー：求人ごとに職務経歴書を調整する就職活動エージェント",
    "seoTitle": "Career-Opsレビュー：就活AIエージェント",
    "intro": "Career-Opsは、AIコーディングツールの中で動く無料（MIT）の就職活動エージェントです。求人票を職務経歴書と照らして採点し、調整した経歴書、カバーレター、回答案を下書きします。送るのは利用者自身です。最新版は2026年12月16日の[2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0)で、[リポジトリ](https://github.com/career-ops-hq/career-ops)は2026年12月31日にも更新されています。このレビューは2027年1月2日に確認したリポジトリと文書に基づきます。PromptQuorumはこのツールをインストールもテストもしていません。",
    "metaDescription": "Career-Opsは無料（MIT）の就職活動エージェント。求人と職務経歴書を照合し、調整したPDFとカバーレターを下書きします。導入とデータの流れを解説。",
    "twitterDescription": "Career-Opsは求人を職務経歴書と照合し、調整したPDFを下書きします。無料、MITライセンス。",
    "audience": "AIコーディングツールをすでに使っているか、ターミナル操作に慣れた求職者・転職希望者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Career-Ops レビュー",
    "targetKeywords": [
      "Career-Ops レビュー",
      "career-ops",
      "ai 就職活動 エージェント",
      "職務経歴書 ai オープンソース",
      "career ops claude code",
      "career-ops ollama",
      "応募管理 オープンソース"
    ],
    "current_models_mentioned": [
      "Llama 3.3",
      "Mistral Nemo",
      "Qwen 2.5",
      "Gemma 3"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Career-Opsは、AIコーディングツールを求人評価と経歴書調整の補助役にする、指示文とNodeスクリプト一式です。** **下書きはすべて自分で確認し、送信も自分で行います。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Career-Opsはローカルモデルで動きますか？",
        "answer": "READMEによると、OllamaやOpenAI互換エンドポイントで動きます。通常はAIコーディングツール内で使い、読ませた内容はそのツールのモデル提供元に届きます。",
        "bullets": [
          "求人ごとに職務経歴書と照らして採点。",
          "調整した経歴書のPDF、カバーレター、面接準備。",
          "プロジェクトによると、応募やメールの送信は行いません。",
          "MITの無料オープンソース。"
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
        "label": "Career-Opsを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Career-Opsとは",
        "anchor": "what-is-career-ops"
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
            "text": "Career-Opsは、求人を評価して職務経歴書を調整するオープンソースの就活エージェントです。"
          },
          {
            "type": "plain-terms",
            "text": "求人票を貼り付け、点数と下書きを読んで、応募するかを決めます。"
          }
        ],
        "items": [
          "保守状況：2026年12月16日に2.0.0を公開し、12月31日にも更新があるため、更新停止の注意は不要です。",
          "導入：ターミナル、Node.js、AIコーディングツール。",
          "モデル：ツール側のモデル、またはOllamaのローカルモデル。",
          "画面の言語：Webアプリと端末ダッシュボードは英語とノルウェー語。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月2日に確認したリポジトリと文書に基づきます。インストールも実行もしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Career-Opsを導入する前に",
        "content": "**職務経歴書を読ませるAIツールとモデルを決めてください。**",
        "items": [
          "AI提供元：READMEによると、経歴書を含め読ませた内容は、選んだ提供元に送られます。",
          "ローカルモデル：[低予算向けガイド](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md)は、信頼できる評価には大きめのモデルと相応のハードウェアが必要だとしています。",
          "Webアプリ：プロジェクトはアルファ版としています。企業ロゴはGoogleから取得し、企業のドメインが送られます。",
          "共有求人マップ：検索は任意で、送られるのは検索条件であり経歴書ではありません。",
          "求人サイト：各サイトの規約を守ってください。プロジェクトの免責事項は大量応募を戒めています。"
        ],
        "note": "2027年1月2日確認。"
      },
      "overview": {
        "id": "what-is-career-ops",
        "title": "Career-Opsとは",
        "content": [
          "**Career-Opsは、経歴書、応募管理表、レポート、設定という手元のファイルで動きます。** AI処理は、そのフォルダーで開くコーディングツールが行います。",
          "Santiago Fernández de Valderrama氏が外部の協力者と開発し、リポジトリにはスポンサーが掲載されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**コマンド1つでプロジェクトフォルダーを作り、そこでAIツールを開きます。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "インストール",
            "内容": "`npx @santifer/career-ops init`（Node.js 22.19以降が必要）"
          },
          {
            "項目": "AIツール",
            "内容": "Claude Code、Codex、Qwen、OpenCode、Antigravity、Grok"
          },
          {
            "項目": "対応OS",
            "内容": "Mac、Windows、Linux"
          },
          {
            "項目": "PDF出力",
            "内容": "`npx playwright install chromium`"
          },
          {
            "項目": "公式サイト",
            "内容": "[career-ops.org](https://career-ops.org/)"
          },
          {
            "項目": "ソースコード",
            "内容": "[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops), MIT"
          },
          {
            "項目": "プライバシー",
            "内容": "[career-ops.org/privacy](https://career-ops.org/privacy)"
          }
        ],
        "note": "初回は会話形式で設定します。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": "**以下の機能はREADMEの記載で、当サイトでは試していません。**",
        "items": [
          "**評価：**経歴書と照らした1〜5点の採点と、求人がまだ募集中かの確認。",
          "**書類：**ATSで読める調整済み経歴書のPDFとカバーレター。",
          "**事実確認：**経歴書にもメモにもない数値や事実を含むPDFはコードが止めます。それでも必ず読み直してください。",
          "**検索と管理：**求人サイトの巡回、応募管理、フォローの通知。",
          "**面接：**準備計画、練習、条件交渉の台本。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**READMEによると、ツールにはアカウントも利用解析もなく、経歴書は選んだAI提供元と応募先の企業にだけ渡ります。**",
          "任意の機能は他のサービスにも接続します。共有求人マップ、企業の求人ページの共有、プラグイン、GitHubでの更新確認です。"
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
            "アプリ": "[Resume Matcher](/ja/power-local-llm/resume-matcher-review)",
            "対応環境": "セルフホスト",
            "価格 / ライセンス": "無料、Apache-2.0",
            "違い": "基本の経歴書を調整するブラウザー画面"
          },
          {
            "アプリ": "[Dossier](/ja/power-local-llm/dossier-review)",
            "対応環境": "Windows、Linux、セルフホスト",
            "価格 / ライセンス": "無料、AGPL-3.0",
            "違い": "独自画面を持つ就活アプリ"
          }
        ],
        "note": "ターミナルかアプリ画面か、使い方の好みで選んでください。これらのツールを比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "自動で応募しますか？",
            "a": "いいえ。READMEによると回答を下書きし、送信ボタンは利用者が押します。"
          },
          {
            "q": "有料のAIプランは必要ですか？",
            "a": "必須ではありません。プロジェクトは無料枠、OpenRouterの無料モデル、Ollamaを挙げています。品質と上限はモデル次第です。"
          },
          {
            "q": "画面操作はできますか？",
            "a": "実験段階のWebアプリと端末ダッシュボードがあります。"
          },
          {
            "q": "日本の求人に使えますか？",
            "a": "日本語のREADMEと指示ファイルがあります。利用する求人サイトに対応しているかは確認してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "Career-Opsは、積極的に求職中で、ターミナル操作を苦にせず、応募前に別の視点がほしい人に向きます。画面操作を好むなら、Resume MatcherかDossierを検討してください。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[リポジトリとREADME](https://github.com/career-ops-hq/career-ops)、2027年1月2日確認。",
          "[バージョン2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0)、2027年1月2日確認。",
          "[低予算向けガイド](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md)、2027年1月2日確認。",
          "[プライバシー通知](https://career-ops.org/privacy)、2027年1月2日確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Resume Matcherレビュー](/ja/power-local-llm/resume-matcher-review)：求人への調整。",
          "[Dossierレビュー](/ja/power-local-llm/dossier-review)：経歴書と応募管理。",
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
    "originalSource": "https://github.com/career-ops-hq/career-ops",
    "nugget": {
      "angle": "a code check against invented CV facts inside a job search agent",
      "fact": "A check in code stops a PDF whose numbers or facts appear in neither the CV nor the article digest.",
      "sourceUrl": "https://github.com/career-ops-hq/career-ops",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/career-ops-review-hero-zh.webp",
    "title": "Career-Ops 评测：按每个职位定制简历的求职智能体",
    "seoTitle": "Career-Ops 评测：按职位定制简历的开源 AI 求职工具",
    "intro": "Career-Ops 是一款免费的求职智能体，采用 MIT 许可证，在AI编程工具中运行：它对照你的简历为招聘启事评分，然后起草定制简历、求职信和问题答复，由你自己发送。最新版本是 2026年12月16日发布的 [2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0)，[代码仓库](https://github.com/career-ops-hq/career-ops)在 2026年12月31日仍有更新。本文依据 2027年1月2日查阅的仓库和文档；PromptQuorum 没有安装或测试该工具。",
    "metaDescription": "Career-Ops 是免费的 MIT 许可求职智能体，对照简历为招聘启事评分，并起草定制的 PDF 简历和求职信。本文介绍安装、模型与数据流向。",
    "twitterDescription": "Career-Ops 对照简历为招聘启事评分并起草定制 PDF。免费，MIT 许可证。",
    "audience": "已经在用AI编程工具，或熟悉终端操作的求职者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Career-Ops 评测",
    "targetKeywords": [
      "Career-Ops 评测",
      "career-ops",
      "ai 求职 智能体",
      "开源简历定制 ai",
      "career ops claude code",
      "career-ops ollama",
      "开源 求职进度管理"
    ],
    "current_models_mentioned": [
      "Llama 3.3",
      "Mistral Nemo",
      "Qwen 2.5",
      "Gemma 3"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Career-Ops 是一套提示词和 Node 脚本，让AI编程工具变成评估职位、定制简历的求职助手。** **每份草稿由你审阅，提交也由你点击。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Career-Ops 能用本地模型吗？",
        "answer": "据 README，可以通过 Ollama 或兼容 OpenAI 的接口使用。常见用法是在AI编程工具中运行，工具读取的内容会发给其模型服务商。",
        "bullets": [
          "对照简历为每个招聘启事评分。",
          "定制简历 PDF、求职信和面试准备。",
          "据项目方说明，它不会替你提交申请或发送邮件。",
          "免费开源，MIT 许可证。"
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
        "label": "安装 Career-Ops 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Career-Ops 是什么？",
        "anchor": "what-is-career-ops"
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
            "text": "Career-Ops 是评估职位并定制简历的开源求职智能体。"
          },
          {
            "type": "plain-terms",
            "text": "粘贴招聘启事，看评分和草稿，再决定要不要投递。"
          }
        ],
        "items": [
          "维护情况：2026年12月16日发布 2.0.0，12月31日仍有改动，因此不需要停更提示。",
          "安装：需要终端、Node.js 和一款AI编程工具。",
          "模型：使用编程工具的模型，或经 Ollama 运行本地模型。",
          "界面语言：网页应用和终端看板为英语和挪威语。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027年1月2日查阅的仓库和文档，未进行安装或运行。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Career-Ops 之前",
        "content": "**先决定由哪个AI工具和模型读取你的简历。**",
        "items": [
          "AI服务商：据 README，你让它读取的内容（包括简历）会发给所选服务商。",
          "本地模型：[低预算指南](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md)称，可靠的评估需要较大的模型和相应硬件。",
          "网页应用：项目标注为 alpha 版；公司标志从 Google 获取，Google 会收到公司域名。",
          "共享职位地图：是否搜索由你决定，发送的是搜索条件，不是简历。",
          "招聘网站：请遵守其条款；项目的免责声明提醒不要批量海投。"
        ],
        "note": "2027年1月2日查阅。"
      },
      "overview": {
        "id": "what-is-career-ops",
        "title": "Career-Ops 是什么？",
        "content": [
          "**Career-Ops 处理的是你电脑上的普通文件：简历、进度表、报告和设置。** AI工作由你在该文件夹中打开的编程工具完成。",
          "项目由 Santiago Fernández de Valderrama 与外部贡献者开发，仓库列有赞助方。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**一条命令建立项目文件夹，然后在其中打开你的AI工具。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "安装",
            "说明": "`npx @santifer/career-ops init`（需要 Node.js 22.19 或更高版本）"
          },
          {
            "项目": "AI工具",
            "说明": "Claude Code、Codex、Qwen、OpenCode、Antigravity 或 Grok"
          },
          {
            "项目": "系统",
            "说明": "Mac、Windows、Linux"
          },
          {
            "项目": "PDF 导出",
            "说明": "`npx playwright install chromium`"
          },
          {
            "项目": "官网",
            "说明": "[career-ops.org](https://career-ops.org/)"
          },
          {
            "项目": "源代码",
            "说明": "[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops), MIT"
          },
          {
            "项目": "隐私政策",
            "说明": "[career-ops.org/privacy](https://career-ops.org/privacy)"
          }
        ],
        "note": "首次启动时通过对话完成设置。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自 README，本站没有测试。**",
        "items": [
          "**评估：**对照简历打 1 到 5 分，并检查职位是否仍在招聘。",
          "**文档：**定制的 ATS 可读 PDF 简历和求职信。",
          "**事实核对：**简历和笔记中都没有的数字或事实，代码会阻止生成 PDF；仍请逐份阅读。",
          "**搜索与跟进：**扫描招聘网站、记录投递进度、提醒跟进。",
          "**面试：**准备计划、练习和薪酬谈判话术。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**据 README，工具没有账户和使用分析，简历只发给你选择的AI服务商和你投递的雇主。**",
          "可选功能会连接其他服务：共享职位地图、分享企业招聘页、插件，以及向 GitHub 检查版本。"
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
            "应用": "[Resume Matcher](/zh/power-local-llm/resume-matcher-review)",
            "平台": "自托管",
            "价格 / 许可证": "免费，Apache-2.0",
            "主要区别": "用浏览器定制主简历"
          },
          {
            "应用": "[Dossier](/zh/power-local-llm/dossier-review)",
            "平台": "Windows、Linux、自托管",
            "价格 / 许可证": "免费，AGPL-3.0",
            "主要区别": "自带界面的求职应用"
          }
        ],
        "note": "按喜欢终端还是应用界面来选。这些工具没有做过对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "它会自动投递吗？",
            "a": "不会。据 README，它起草答复，提交按钮由你点击。"
          },
          {
            "q": "需要付费的AI套餐吗？",
            "a": "不一定：项目提到免费额度、OpenRouter 免费模型和 Ollama。质量和限制取决于模型。"
          },
          {
            "q": "有图形界面吗？",
            "a": "有一个实验性网页应用和一个终端看板。"
          },
          {
            "q": "适用于国内招聘网站吗？",
            "a": "项目提供简体中文 README；请先确认你使用的招聘网站是否受支持。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Career-Ops 适合正在积极求职、习惯用终端、投递前想多听一个意见的人。如果更喜欢点选操作，请看 Resume Matcher 或 Dossier。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[代码仓库和 README](https://github.com/career-ops-hq/career-ops)，2027年1月2日查阅。",
          "[2.0.0 版本](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0)，2027年1月2日查阅。",
          "[低预算指南](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md)，2027年1月2日查阅。",
          "[隐私说明](https://career-ops.org/privacy)，2027年1月2日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Resume Matcher 评测](/zh/power-local-llm/resume-matcher-review)：按职位定制。",
          "[Dossier 评测](/zh/power-local-llm/dossier-review)：简历与投递管理。",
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
    "originalSource": "https://github.com/career-ops-hq/career-ops",
    "nugget": {
      "angle": "a code check against invented CV facts inside a job search agent",
      "fact": "A check in code stops a PDF whose numbers or facts appear in neither the CV nor the article digest.",
      "sourceUrl": "https://github.com/career-ops-hq/career-ops",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/career-ops-review-hero-ar.webp",
    "title": "مراجعة Career-Ops: وكيل للبحث عن عمل يكيّف سيرتك مع كل وظيفة",
    "seoTitle": "مراجعة Career-Ops: وكيل ذكاء اصطناعي للتوظيف",
    "intro": "Career-Ops وكيل مجاني برخصة MIT للبحث عن عمل يعمل داخل أداة برمجة بالذكاء الاصطناعي: يقيّم إعلان الوظيفة مقابل سيرتك، ثم يعدّ سيرة مكيّفة ورسالة تقديم وإجابات ترسلها بنفسك. أحدث إصدار هو [2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0) بتاريخ 16 ديسمبر 2026، وقد عُدّل [المستودع](https://github.com/career-ops-hq/career-ops) في 31 ديسمبر 2026. تستند المراجعة إلى المستودع ووثائقه المقروءة في 2 يناير 2027، ولم تثبّت PromptQuorum الأداة ولم تختبرها.",
    "metaDescription": "مراجعة Career-Ops: وكيل مجاني برخصة MIT يقيّم الإعلانات وفق سيرتك ويعدّ ملفات PDF ورسائل تقديم مكيّفة. التثبيت والنماذج ومسار البيانات.",
    "twitterDescription": "Career-Ops يقيّم الإعلانات وفق سيرتك ويعدّ ملفات PDF مكيّفة. مجاني برخصة MIT.",
    "audience": "الباحثون عن عمل الذين يستخدمون أداة برمجة بالذكاء الاصطناعي أو يرتاحون للعمل في الطرفية.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Career-Ops",
    "targetKeywords": [
      "مراجعة Career-Ops",
      "career-ops",
      "وكيل ذكاء اصطناعي للبحث عن عمل",
      "تكييف السيرة الذاتية مفتوح المصدر",
      "career ops claude code",
      "career-ops ollama",
      "متابعة طلبات التوظيف مفتوح المصدر"
    ],
    "current_models_mentioned": [
      "Llama 3.3",
      "Mistral Nemo",
      "Qwen 2.5",
      "Gemma 3"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Career-Ops مجموعة تعليمات ونصوص Node تحوّل أداة برمجة بالذكاء الاصطناعي إلى مساعد يقيّم الوظائف ويكيّف سيرتك.** **تراجع كل مسودة وتضغط زر الإرسال بنفسك.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Career-Ops بنموذج محلي؟",
        "answer": "نعم وفق ملف README، عبر Ollama أو واجهة متوافقة مع OpenAI. والمعتاد تشغيله داخل أداة برمجة يتلقى مزوّد نموذجها ما تقرؤه.",
        "bullets": [
          "يقيّم كل إعلان مقابل سيرتك.",
          "سيرة مكيّفة بصيغة PDF ورسائل تقديم وتحضير للمقابلات.",
          "وفق المشروع لا يقدّم طلبا ولا يرسل بريدا نيابة عنك.",
          "مجاني ومفتوح المصدر برخصة MIT."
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
        "label": "قبل تثبيت Career-Ops",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هي Career-Ops؟",
        "anchor": "what-is-career-ops"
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
            "text": "Career-Ops وكيل مفتوح المصدر يقيّم إعلانات الوظائف ويكيّف سيرتك."
          },
          {
            "type": "plain-terms",
            "text": "تلصق الإعلان، وتقرأ التقييم والمسودات، ثم تقرر التقدم أو لا."
          }
        ],
        "items": [
          "الصيانة: الإصدار 2.0.0 في 16 ديسمبر 2026 وتعديل في 31 ديسمبر 2026، لذا لا ينطبق تنبيه توقف المشروع.",
          "التثبيت: طرفية وNode.js وأداة برمجة بالذكاء الاصطناعي.",
          "النماذج: نموذج الأداة، أو نماذج محلية عبر Ollama.",
          "الواجهات: تطبيق الويب ولوحة الطرفية بالإنجليزية والنرويجية."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادا إلى المستودع والوثائق المقروءة في 2 يناير 2027. لم يُثبَّت شيء ولم يُشغَّل."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Career-Ops",
        "content": "**قرّر أي أداة ونموذج سيقرآن سيرتك.**",
        "items": [
          "مزوّد الذكاء الاصطناعي: وفق ملف README يذهب ما تطلب قراءته، ومنه السيرة، إلى المزوّد الذي اخترته.",
          "النماذج المحلية: يقول [دليل الميزانية المحدودة](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md) إن التقييم الموثوق يحتاج نماذج أكبر وعتادا مناسبا.",
          "تطبيق الويب: يصفه المشروع بأنه إصدار ألفا، ويجلب شعارات الشركات من Google التي تتلقى نطاق الشركة.",
          "خريطة الوظائف المشتركة: البحث فيها اختياري ويرسل مرشحات البحث لا السيرة.",
          "مواقع التوظيف: التزم بشروطها، ويحذّر إخلاء المسؤولية في المشروع من التقديم الجماعي."
        ],
        "note": "قُرئ في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-career-ops",
        "title": "ما هي Career-Ops؟",
        "content": [
          "**يعمل Career-Ops على ملفات بسيطة في حاسوبك: السيرة وسجل المتابعة والتقارير والإعدادات.** وتنجز أداة البرمجة التي تفتحها في المجلد عمل الذكاء الاصطناعي.",
          "أنشأه Santiago Fernández de Valderrama بمشاركة مساهمين، ويذكر المستودع جهات راعية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليها",
        "content": "**أمر واحد ينشئ مجلد المشروع، ثم تفتح فيه أداة الذكاء الاصطناعي.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "التثبيت",
            "التفاصيل": "`npx @santifer/career-ops init` (يتطلب Node.js 22.19 أو أحدث)"
          },
          {
            "البند": "أداة الذكاء الاصطناعي",
            "التفاصيل": "Claude Code أو Codex أو Qwen أو OpenCode أو Antigravity أو Grok"
          },
          {
            "البند": "الأنظمة",
            "التفاصيل": "Mac وWindows وLinux"
          },
          {
            "البند": "تصدير PDF",
            "التفاصيل": "`npx playwright install chromium`"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[career-ops.org](https://career-ops.org/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops), MIT"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[career-ops.org/privacy](https://career-ops.org/privacy)"
          }
        ],
        "note": "عند التشغيل الأول يتم الإعداد بالمحادثة."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الوظائف مأخوذة من ملف README ولم يُختبر أي منها هنا.**",
        "items": [
          "**التقييم:** درجة من 1 إلى 5 مقابل سيرتك مع التحقق من أن الإعلان ما زال مفتوحا.",
          "**المستندات:** سيرة مكيّفة تقرؤها أنظمة التوظيف بصيغة PDF ورسائل تقديم.",
          "**تدقيق الحقائق:** توقف الشيفرة ملف PDF يتضمن أرقاما أو حقائق غائبة عن سيرتك وملاحظاتك، ومع ذلك اقرأ كل سيرة.",
          "**البحث والمتابعة:** مسح مواقع الوظائف وسجل الطلبات وتذكيرات المتابعة.",
          "**المقابلات:** خطط تحضير وتدريب ونصوص للتفاوض."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**وفق ملف README لا توجد في الأداة حسابات ولا تحليلات، ولا تذهب سيرتك إلا إلى المزوّد الذي اخترته وأصحاب العمل الذين تتقدم إليهم.**",
          "تتصل بعض الميزات الاختيارية بخدمات أخرى: الخريطة المشتركة، ومشاركة صفحات الوظائف، والإضافات، وفحص الإصدارات في GitHub."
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
            "التطبيق": "[Resume Matcher](/ar/power-local-llm/resume-matcher-review)",
            "المنصات": "استضافة ذاتية",
            "السعر / الرخصة": "مجاني، Apache-2.0",
            "الفرق": "واجهة متصفح لتكييف سيرة أساسية"
          },
          {
            "التطبيق": "[Dossier](/ar/power-local-llm/dossier-review)",
            "المنصات": "Windows وLinux واستضافة ذاتية",
            "السعر / الرخصة": "مجاني، AGPL-3.0",
            "الفرق": "تطبيق توظيف بواجهة خاصة"
          }
        ],
        "note": "اختر بحسب تفضيلك للطرفية أو لتطبيق بواجهة. لم تُختبر هذه الأدوات مقابل بعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يتقدم للوظائف بدلا مني؟",
            "a": "لا. وفق ملف README يعدّ الإجابات وتضغط أنت زر الإرسال."
          },
          {
            "q": "هل أحتاج اشتراكا مدفوعا؟",
            "a": "ليس بالضرورة: يذكر المشروع باقات مجانية ونماذج OpenRouter المجانية وOllama، وتتوقف الجودة والحدود على النموذج."
          },
          {
            "q": "هل له واجهة رسومية؟",
            "a": "له تطبيق ويب تجريبي ولوحة في الطرفية."
          },
          {
            "q": "هل يدعم العربية؟",
            "a": "للمشروع ملف README بالعربية وملفات تعليمات لعدة لغات، أما واجهة تطبيق الويب فبالإنجليزية والنرويجية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Career-Ops من يبحث بنشاط ويرتاح للطرفية ويريد رأيا ثانيا قبل التقديم. ولمن يفضل تطبيقا بالنقر: Resume Matcher أو Dossier."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/career-ops-hq/career-ops)، قُرئا في 2 يناير 2027.",
          "[الإصدار 2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0)، قُرئ في 2 يناير 2027.",
          "[دليل الميزانية المحدودة](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md)، قُرئ في 2 يناير 2027.",
          "[إشعار الخصوصية](https://career-ops.org/privacy)، قُرئ في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Resume Matcher](/ar/power-local-llm/resume-matcher-review): التكييف مع الإعلانات.",
          "[مراجعة Dossier](/ar/power-local-llm/dossier-review): السيرة ومتابعة الطلبات.",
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
    "originalSource": "https://github.com/career-ops-hq/career-ops",
    "nugget": {
      "angle": "a code check against invented CV facts inside a job search agent",
      "fact": "A check in code stops a PDF whose numbers or facts appear in neither the CV nor the article digest.",
      "sourceUrl": "https://github.com/career-ops-hq/career-ops",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/career-ops-review-hero-ko.webp",
    "title": "Career-Ops 리뷰: 공고마다 이력서를 맞춰 주는 구직 에이전트",
    "seoTitle": "Career-Ops 리뷰: 공고에 맞춘 이력서를 만드는 AI 에이전트",
    "intro": "Career-Ops는 AI 코딩 도구 안에서 작동하는 무료 구직 에이전트로 MIT 라이선스를 따릅니다. 채용 공고를 이력서와 비교해 점수를 매긴 뒤 맞춤 이력서, 자기소개서, 답변 초안을 만들며, 보내는 것은 본인이 합니다. 최신 버전은 2026년 12월 16일의 [2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0)이며 [저장소](https://github.com/career-ops-hq/career-ops)는 2026년 12월 31일에도 수정되었습니다. 이 리뷰는 2027년 1월 2일에 확인한 저장소와 문서를 바탕으로 하며, PromptQuorum은 도구를 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Career-Ops는 무료 MIT 라이선스 구직 에이전트입니다. 채용 공고를 이력서와 비교해 점수를 매기고 맞춤 PDF와 자기소개서 초안을 만듭니다.",
    "twitterDescription": "Career-Ops는 공고를 이력서와 비교해 점수를 매기고 맞춤 PDF를 만듭니다. 무료, MIT 라이선스.",
    "audience": "이미 AI 코딩 도구를 쓰거나 터미널에 익숙한 구직자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Career-Ops 리뷰",
    "targetKeywords": [
      "Career-Ops 리뷰",
      "career-ops",
      "ai 구직 에이전트",
      "이력서 맞춤 오픈소스 ai",
      "career ops claude code",
      "career-ops ollama",
      "입사 지원 관리 오픈소스"
    ],
    "current_models_mentioned": [
      "Llama 3.3",
      "Mistral Nemo",
      "Qwen 2.5",
      "Gemma 3"
    ],
    "current_hardware_mentioned": [
      "Mac",
      "Windows",
      "Linux"
    ],
    "leadAnswerBlock": "**Career-Ops는 AI 코딩 도구를 공고 평가와 이력서 맞춤을 돕는 구직 도우미로 바꾸는 지시문과 Node 스크립트 모음입니다.** **모든 초안은 직접 검토하고 제출 버튼도 직접 누릅니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Career-Ops는 로컬 모델로 작동합니까?",
        "answer": "README에 따르면 Ollama나 OpenAI 호환 엔드포인트로 작동합니다. 보통은 AI 코딩 도구 안에서 쓰며, 읽힌 내용은 그 도구의 모델 제공업체로 전달됩니다.",
        "bullets": [
          "공고마다 이력서와 비교해 점수를 매깁니다.",
          "맞춤 이력서 PDF, 자기소개서, 면접 준비.",
          "프로젝트에 따르면 지원서 제출이나 메일 발송을 대신 하지 않습니다.",
          "MIT 무료 오픈소스."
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
        "label": "Career-Ops 설치 전에 확인할 점",
        "anchor": "before-you-install"
      },
      {
        "label": "Career-Ops란?",
        "anchor": "what-is-career-ops"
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
            "text": "Career-Ops는 채용 공고를 평가하고 이력서를 맞춰 주는 오픈소스 구직 에이전트입니다."
          },
          {
            "type": "plain-terms",
            "text": "공고를 붙여 넣고 점수와 초안을 읽은 뒤 지원 여부를 정합니다."
          }
        ],
        "items": [
          "유지 관리: 2026년 12월 16일 2.0.0 출시, 12월 31일에도 수정되어 업데이트 중단 경고는 해당하지 않습니다.",
          "설치: 터미널, Node.js, AI 코딩 도구.",
          "모델: 코딩 도구의 모델 또는 Ollama 로컬 모델.",
          "화면 언어: 웹 앱과 터미널 대시보드는 영어와 노르웨이어."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 2일에 확인한 저장소와 문서를 바탕으로 합니다. 설치하거나 실행하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Career-Ops 설치 전에 확인할 점",
        "content": "**이력서를 읽을 AI 도구와 모델을 먼저 정하십시오.**",
        "items": [
          "AI 제공업체: README에 따르면 이력서를 포함해 읽도록 한 내용은 선택한 제공업체로 전송됩니다.",
          "로컬 모델: [저예산 안내서](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md)는 믿을 만한 평가에는 더 큰 모델과 적합한 하드웨어가 필요하다고 설명합니다.",
          "웹 앱: 프로젝트는 알파 단계로 표시합니다. 회사 로고를 Google에서 가져오므로 Google이 회사 도메인을 받습니다.",
          "공유 채용 지도: 검색은 선택 사항이며 이력서가 아니라 검색 조건이 전송됩니다.",
          "채용 사이트: 이용 약관을 지키십시오. 프로젝트의 면책 문구는 대량 지원을 경계합니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-career-ops",
        "title": "Career-Ops란?",
        "content": [
          "**Career-Ops는 내 컴퓨터의 일반 파일(이력서, 지원 현황, 보고서, 설정)을 다룹니다.** AI 작업은 그 폴더에서 여는 코딩 도구가 수행합니다.",
          "Santiago Fernández de Valderrama가 외부 기여자와 함께 만들었으며 저장소에 후원사가 표시되어 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**명령 하나로 프로젝트 폴더를 만든 뒤 그 안에서 AI 도구를 엽니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "설치",
            "내용": "`npx @santifer/career-ops init` (Node.js 22.19 이상 필요)"
          },
          {
            "항목": "AI 도구",
            "내용": "Claude Code, Codex, Qwen, OpenCode, Antigravity, Grok"
          },
          {
            "항목": "운영체제",
            "내용": "Mac, Windows, Linux"
          },
          {
            "항목": "PDF 내보내기",
            "내용": "`npx playwright install chromium`"
          },
          {
            "항목": "웹사이트",
            "내용": "[career-ops.org](https://career-ops.org/)"
          },
          {
            "항목": "소스 코드",
            "내용": "[career-ops-hq/career-ops](https://github.com/career-ops-hq/career-ops), MIT"
          },
          {
            "항목": "개인정보 처리방침",
            "내용": "[career-ops.org/privacy](https://career-ops.org/privacy)"
          }
        ],
        "note": "처음 실행하면 대화로 설정합니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**아래 기능은 README에서 가져온 것이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**평가:** 이력서와 비교한 1~5점과 공고가 아직 열려 있는지 확인.",
          "**서류:** ATS가 읽을 수 있는 맞춤 이력서 PDF와 자기소개서.",
          "**사실 확인:** 이력서와 메모에 없는 수치나 사실이 있으면 코드가 PDF를 막습니다. 그래도 모든 이력서를 읽으십시오.",
          "**탐색과 관리:** 채용 사이트 검색, 지원 현황, 후속 연락 알림.",
          "**면접:** 준비 계획, 연습, 협상 대본."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**README에 따르면 도구에는 계정과 분석 기능이 없으며, 이력서는 선택한 AI 제공업체와 지원한 회사에만 전달됩니다.**",
          "선택 기능은 다른 서비스에 연결합니다. 공유 채용 지도, 회사 채용 페이지 공유, 플러그인, GitHub 버전 확인입니다."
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
            "앱": "[Resume Matcher](/ko/power-local-llm/resume-matcher-review)",
            "플랫폼": "자체 호스팅",
            "가격 / 라이선스": "무료, Apache-2.0",
            "주요 차이": "기본 이력서를 맞추는 브라우저 화면"
          },
          {
            "앱": "[Dossier](/ko/power-local-llm/dossier-review)",
            "플랫폼": "Windows, Linux, 자체 호스팅",
            "가격 / 라이선스": "무료, AGPL-3.0",
            "주요 차이": "자체 화면을 갖춘 구직 앱"
          }
        ],
        "note": "터미널과 앱 화면 중 선호에 따라 고르십시오. 이 도구들은 서로 비교 시험하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "대신 지원해 줍니까?",
            "a": "아니요. README에 따르면 답변 초안을 만들고 제출은 본인이 합니다."
          },
          {
            "q": "유료 AI 요금제가 필요합니까?",
            "a": "꼭 그렇지는 않습니다. 프로젝트는 무료 요금제, OpenRouter 무료 모델, Ollama를 언급합니다. 품질과 한도는 모델에 따라 다릅니다."
          },
          {
            "q": "그래픽 화면이 있습니까?",
            "a": "실험 단계의 웹 앱과 터미널 대시보드가 있습니다."
          },
          {
            "q": "국내 채용 사이트에도 쓸 수 있습니까?",
            "a": "한국어 README가 있습니다. 사용하는 채용 사이트가 지원되는지 먼저 확인하십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Career-Ops는 적극적으로 구직 중이고 터미널이 익숙하며 지원 전에 다른 의견이 필요한 사람에게 맞습니다. 클릭해서 쓰는 앱을 원하면 Resume Matcher나 Dossier를 보십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/career-ops-hq/career-ops), 2027년 1월 2일 확인.",
          "[버전 2.0.0](https://github.com/career-ops-hq/career-ops/releases/tag/career-ops-v2.0.0), 2027년 1월 2일 확인.",
          "[저예산 안내서](https://github.com/career-ops-hq/career-ops/blob/main/docs/RUNNING_ON_A_BUDGET.md), 2027년 1월 2일 확인.",
          "[개인정보 안내](https://career-ops.org/privacy), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Resume Matcher 리뷰](/ko/power-local-llm/resume-matcher-review): 공고별 맞춤.",
          "[Dossier 리뷰](/ko/power-local-llm/dossier-review): 이력서와 지원 관리.",
          "[로컬 AI 이력서 작성 도구 추천](/ko/power-local-llm/best-local-ai-resume-builders): 선택 방법.",
          "[로컬 AI 글쓰기·문서 도구 비교](/ko/power-local-llm/local-ai-writing-document-apps-compared): 분류 표.",
          "[로컬 AI 앱 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
