// Harly Review (self-hosted open-source applicant tracking system with optional bring-your-own AI)
// Slug: harly-review. Companion to: reactive-resume-review, resume-matcher-review (applicant side)
// Sources (read 2027-01-02, no hands-on testing): github.com/Vytral/harly (README, SECURITY.md, releases, issues, i18n config at v0.7.0),
// docs.harly.dev (quickstart, self-hosting, AI features, privacy), harly.dev (home, about, privacy, terms). Fact file: docs/name-search-facts/harly.md
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "heroImage": "/images/harly-review-hero-en.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://harly.dev",
    "nugget": {
      "angle": "every candidate score is shown with its evidence coverage, and AI verdicts need a quote",
      "fact": "Harly shows the evidence coverage next to every score; for jobs with published criteria it gives no score when under half of the criteria weight has a verdict.",
      "sourceUrl": "https://docs.harly.dev/product/ai-features",
      "readDate": "2027-01-02"
    },
    "title": "Harly Review: Self-Hosted Hiring Software That Shows Score Evidence",
    "seoTitle": "Harly Review: Self-Hosted ATS That Shows Score Evidence",
    "intro": "Harly is a free, open-source applicant tracking system that a company runs on its own server. This review covers version 0.7.0, released on 1 January 2027, which was also the date of the latest update in the [repository](https://github.com/Vytral/harly). PromptQuorum read the repository, documentation and website on 2 January 2027 and has not installed or tested the software.",
    "metaDescription": "Harly review: free MIT applicant tracking you host yourself, with optional AI from Ollama or your own key and quotes behind scores. Setup and limits.",
    "twitterDescription": "Free, self-hosted applicant tracking where AI is optional and scores show their evidence.",
    "audience": "Small hiring teams and technical founders who want candidate data on a server they control.",
    "readTime": "7 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Harly review",
    "targetKeywords": [
      "harly review",
      "harly ats",
      "self-hosted applicant tracking system",
      "open source ats",
      "ats with ollama",
      "harly"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Harly is hiring software you host yourself: jobs, candidate pipelines, interviews and offers in one application, with AI that stays off until you configure a provider.** **The project calls itself a public beta for small teams, so test it before you load real candidate data.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Harly be used without AI?",
        "answer": "Yes, according to its README and documentation. Without a provider the AI buttons are hidden, and scores come from built-in rules that match keywords.",
        "bullets": [
          "Free under the MIT licence.",
          "Runs on your own Linux server or a managed platform.",
          "Ollama or an OpenAI-compatible server can supply the AI.",
          "Interface in six languages."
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
        "label": "Before You Install Harly",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Harly?",
        "anchor": "what-is-harly"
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
        "label": "AI and Candidate Data",
        "anchor": "ai-and-data"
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
            "text": "Harly is a self-hosted applicant tracking system that shows how much evidence stands behind each candidate score."
          },
          {
            "type": "plain-terms",
            "text": "It is a hiring tool your team installs on its own server; an AI model can help with screening and drafting, and a person makes the decisions."
          }
        ],
        "items": [
          "Best use: a small team that wants its hiring records in its own database.",
          "Scores: each one is shown with its evidence coverage, and for jobs with published criteria an AI verdict needs a quote from the application.",
          "AI: optional, with your own provider key or your own model server.",
          "Setup: Docker on a 64-bit Linux host, so someone has to look after a server."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the project’s README, documentation, website, release notes and open issues. PromptQuorum has not run Harly or checked the quality of its scoring."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Harly",
        "content": "**Check four things first: beta status, local-model settings, upgrade changes and your legal duties.**",
        "items": [
          "The [README](https://github.com/Vytral/harly) calls it a public beta and asks you to test upgrades and verify backups before importing real candidate data. The maintainers offer no hosted service or SLA.",
          "A model server on localhost or a private network is blocked by default. The server setting `HARLY_ALLOW_LOCAL_LLM=1` allows it for Ollama and OpenAI-compatible endpoints.",
          "Version 0.7.0 brings fifteen database migrations and removes webhook delivery bodies older than 90 days unless you change a setting. Read the [release notes](https://github.com/Vytral/harly/releases/tag/v0.7.0) before upgrading.",
          "Software that screens or ranks applicants can fall under rules such as the GDPR and the EU AI Act, which lists recruitment among its high-risk uses. This is general information, not legal advice."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-harly",
        "title": "What Is Harly?",
        "content": [
          "**Harly is an applicant tracking system (ATS): it collects applications and moves candidates from first contact to a signed offer.** It is published by [Vytral](https://github.com/Vytral), whose GitHub profile says it builds open-source software from Chile.",
          "The [product site](https://harly.dev) and README aim it at startups, agencies and technical teams. The project says it is not a payroll or HR information system and does not collect candidate data from other websites."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**On your own server you install Harly with its command line tool: `npm install -g @harly/cli`, then `harly init`.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Server",
            "Details": "64-bit Linux, Docker 24+, Compose 2.20+, Node.js 20.12+"
          },
          {
            "Item": "Memory",
            "Details": "2 GB plus 1 GB swap minimum, 4 GB recommended"
          },
          {
            "Item": "Other routes",
            "Details": "Render, DigitalOcean, Railway, Fly.io, Cloudflare"
          },
          {
            "Item": "Website",
            "Details": "[harly.dev](https://harly.dev)"
          },
          {
            "Item": "Privacy policy",
            "Details": "[harly.dev/privacy](https://harly.dev/privacy) (covers the website)"
          },
          {
            "Item": "Documentation",
            "Details": "[docs.harly.dev](https://docs.harly.dev)"
          },
          {
            "Item": "Source code",
            "Details": "[GitHub repository](https://github.com/Vytral/harly)"
          }
        ],
        "note": "A terminal, a domain name and basic server administration are needed. The memory figures are for Harly itself and do not include a local AI model."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the project’s documentation; none has been tested here.**",
        "items": [
          "**Recruiting:** jobs, application questions, pipeline stages, review queue, interviews, offers, scorecards, talent pools and reports.",
          "**Candidates:** a career page builder, a candidate portal and a shared inbox with Google and Microsoft mailbox sync.",
          "**Scoring:** with published criteria the model gives a verdict per criterion, Harly computes the score, and no score appears when under half of the criteria weight has a verdict.",
          "**Documents:** offer templates and built-in e-signature.",
          "**Moving in:** candidate import from JOIN, Workable, Ashby, Lever and, in beta, Greenhouse.",
          "**For developers:** REST API, webhooks, automations and an MCP server for AI assistants.",
          "**Languages:** English, Spanish, Portuguese (Brazil), German, French and Dutch."
        ]
      },
      "aiAndData": {
        "id": "ai-and-data",
        "title": "AI and Candidate Data",
        "content": [
          "**You choose the AI provider, and nothing goes to it until a feature is switched on and used, according to the [AI documentation](https://docs.harly.dev/product/ai-features).** Hosted options include OpenAI, Anthropic and Google; Ollama and OpenAI-compatible servers cover your own hardware.",
          "For scoring, the documentation says the candidate’s name and location are not sent as fields, while résumé text and application answers are. A workspace setting for anonymisation removes identifying details from what is sent, with limits the documentation spells out.",
          "Harly advises rather than decides: the documentation says no evaluation rejects anyone, and an automation can reject or erase only after a person approves the step."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A quote that supports a verdict shows what the candidate wrote, not that it is true."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competitors and Alternatives",
        "content": "**Harly’s website compares it with commercial hosted applicant tracking systems.**",
        "items": [
          "**Greenhouse, Lever, Ashby and Workable:** Harly’s website publishes a side-by-side page for each. They suit teams that prefer a vendor to run the service.",
          "**[Reactive Resume](/power-local-llm/reactive-resume-review):** for the applicant’s side of hiring, a resume builder you can also self-host.",
          "**[Resume Matcher](/power-local-llm/resume-matcher-review):** also for applicants, to tailor a resume to a job description."
        ],
        "note": "PromptQuorum has not compared these products in tests and has not reviewed another employer-side applicant tracking system here."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is there a hosted Harly cloud?",
            "a": "The maintainers say they do not offer one. Managed platforms such as Render or Railway can run your own copy."
          },
          {
            "q": "Which local model should I use?",
            "a": "The documentation names no minimum. It says a model must return structured output for résumé parsing, scoring and job generation."
          },
          {
            "q": "Can I use my ChatGPT or Claude subscription?",
            "a": "No. The documentation says you need a provider API key, or a connection through OpenRouter."
          },
          {
            "q": "Can I try it before installing?",
            "a": "The project runs a [public demo](https://demo.harly.dev) with sample data. Do not enter real candidate details there."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Harly suits a small team with someone who can run a Linux server and wants hiring records and AI choice under its own control. Showing evidence next to each score is a useful design. It is young software in public beta, so start with a trial installation and test data."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Harly repository](https://github.com/Vytral/harly): README, licence, releases and issues, read 2 January 2027.",
          "[Documentation](https://docs.harly.dev): quickstart, self-hosting and AI features, read 2 January 2027.",
          "[Harly website](https://harly.dev), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Reactive Resume Review](/power-local-llm/reactive-resume-review): open-source resume builder.",
          "[Resume Matcher Review](/power-local-llm/resume-matcher-review): match a resume to a job.",
          "[How to Install Ollama](/local-llms/how-to-install-ollama): run a model on your own machine.",
          "[Local LLM Software Directory](/directory): the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Harly Review: Self-Hosted Hiring Software That Shows Score Evidence",
      "description": "Harly review: free MIT applicant tracking you host yourself, with optional AI from Ollama or your own key and quotes behind scores. Setup and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/harly-review",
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
      "proficiencyLevel": "Expert",
      "audience": {
        "@type": "Audience",
        "audienceType": "Small hiring teams and technical founders who want candidate data on a server they control."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Harly"
        },
        {
          "@type": "Thing",
          "name": "Applicant tracking system"
        },
        {
          "@type": "Thing",
          "name": "Self-hosting"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/harly-review"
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
          "name": "Harly Review",
          "item": "https://www.promptquorum.com/power-local-llm/harly-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "heroImage": "/images/harly-review-hero-de.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://harly.dev",
    "nugget": {
      "angle": "every candidate score is shown with its evidence coverage, and AI verdicts need a quote",
      "fact": "Harly shows the evidence coverage next to every score; for jobs with published criteria it gives no score when under half of the criteria weight has a verdict.",
      "sourceUrl": "https://docs.harly.dev/product/ai-features",
      "readDate": "2027-01-02"
    },
    "title": "Harly Test: Selbst gehostete Recruiting-Software mit Belegen zum Score",
    "seoTitle": "Harly Test: Selbst gehostetes ATS mit Belegen zum Score",
    "intro": "Harly ist ein kostenloses, quelloffenes Bewerbermanagementsystem, das ein Unternehmen auf dem eigenen Server betreibt. Dieser Beitrag behandelt Version 0.7.0, veröffentlicht am 1. Januar 2027; das ist auch das Datum der letzten Aktualisierung im [Repository](https://github.com/Vytral/harly). PromptQuorum hat Repository, Dokumentation und Website am 2. Januar 2027 gelesen und die Software weder installiert noch getestet.",
    "metaDescription": "Harly im Test der Quellen: kostenloses MIT-Bewerbermanagement zum Selbsthosten, optionale KI über Ollama oder eigenen Schlüssel und Zitate zum Score.",
    "twitterDescription": "Kostenloses Bewerbermanagement zum Selbsthosten, mit optionaler KI und Belegen zu jedem Score.",
    "audience": "Kleine Recruiting-Teams und technisch versierte Gründer, die Bewerberdaten auf einem eigenen Server halten wollen.",
    "readTime": "7 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Harly review",
    "targetKeywords": [
      "harly test",
      "harly ats",
      "bewerbermanagement selbst hosten",
      "open source bewerbermanagement",
      "ats mit ollama",
      "harly"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Harly ist Recruiting-Software zum Selbsthosten: Stellen, Bewerber-Pipelines, Interviews und Angebote in einer Anwendung, mit KI, die ausgeschaltet bleibt, bis Sie einen Anbieter einrichten.** **Das Projekt bezeichnet sich als öffentliche Beta für kleine Teams; testen Sie es also, bevor Sie echte Bewerberdaten laden.**",
    "quickAnswerTop": {
      "de": {
        "question": "Lässt sich Harly ohne KI nutzen?",
        "answer": "Ja, laut README und Dokumentation. Ohne Anbieter sind die KI-Schaltflächen ausgeblendet, und Scores stammen aus eingebauten Regeln, die Schlüsselwörter abgleichen.",
        "bullets": [
          "Kostenlos unter der MIT-Lizenz.",
          "Läuft auf dem eigenen Linux-Server oder einer Managed-Plattform.",
          "Ollama oder ein OpenAI-kompatibler Server kann die KI liefern.",
          "Oberfläche in sechs Sprachen."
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
        "label": "Vor der Installation von Harly",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Harly?",
        "anchor": "what-is-harly"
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
        "label": "KI und Bewerberdaten",
        "anchor": "ai-and-data"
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
            "text": "Harly ist ein selbst gehostetes Bewerbermanagementsystem, das zeigt, wie viel Beleg hinter jeder Bewertung steht."
          },
          {
            "type": "plain-terms",
            "text": "Ihr Team installiert das Recruiting-Werkzeug auf einem eigenen Server; ein KI-Modell kann beim Sichten und Formulieren helfen, entschieden wird von Menschen."
          }
        ],
        "items": [
          "Bester Einsatz: ein kleines Team, das seine Recruiting-Daten in der eigenen Datenbank halten will.",
          "Scores: Jeder wird mit seiner Beleg-Abdeckung angezeigt, und bei Stellen mit veröffentlichten Kriterien braucht ein KI-Urteil ein Zitat aus der Bewerbung.",
          "KI: optional, mit eigenem API-Schlüssel oder eigenem Modellserver.",
          "Einrichtung: Docker auf einem 64-Bit-Linux-Host, jemand muss sich also um einen Server kümmern."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Dieser Beitrag beruht auf README, Dokumentation, Website, Versionshinweisen und offenen Issues des Projekts. PromptQuorum hat Harly nicht ausgeführt und die Qualität der Bewertungen nicht geprüft."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Harly",
        "content": "**Prüfen Sie zuerst vier Dinge: Beta-Status, Einstellungen für lokale Modelle, Änderungen beim Upgrade und Ihre rechtlichen Pflichten.**",
        "items": [
          "Das [README](https://github.com/Vytral/harly) spricht von einer öffentlichen Beta und bittet darum, Upgrades zu testen und Backups zu prüfen, bevor echte Bewerberdaten importiert werden. Die Maintainer bieten weder Hosting noch SLA an.",
          "Ein Modellserver auf localhost oder im privaten Netz ist standardmäßig gesperrt. Die Server-Einstellung `HARLY_ALLOW_LOCAL_LLM=1` erlaubt ihn für Ollama und OpenAI-kompatible Endpunkte.",
          "Version 0.7.0 bringt fünfzehn Datenbankmigrationen und löscht Webhook-Zustellinhalte, die älter als 90 Tage sind, sofern Sie keine Einstellung ändern. Lesen Sie vor dem Upgrade die [Versionshinweise](https://github.com/Vytral/harly/releases/tag/v0.7.0).",
          "Software, die Bewerber sichtet oder ordnet, kann unter Regeln wie die DSGVO und den EU AI Act fallen, der Personalauswahl unter seinen Hochrisiko-Anwendungen nennt. Dies ist eine allgemeine Information und keine Rechtsberatung."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-harly",
        "title": "Was ist Harly?",
        "content": [
          "**Harly ist ein Bewerbermanagementsystem (ATS): Es sammelt Bewerbungen und führt Kandidaten vom ersten Kontakt bis zum unterschriebenen Angebot.** Herausgeber ist [Vytral](https://github.com/Vytral); laut GitHub-Profil entsteht die quelloffene Software dort von Chile aus.",
          "[Produktseite](https://harly.dev) und README richten es an Start-ups, Agenturen und technische Teams. Laut Projekt ist es kein Lohn- oder Personalinformationssystem und sammelt keine Bewerberdaten von anderen Websites."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Auf dem eigenen Server installieren Sie Harly mit seinem Kommandozeilenwerkzeug: `npm install -g @harly/cli`, dann `harly init`.**",
        "columns": [
          "Punkt",
          "Angaben"
        ],
        "rows": [
          {
            "Punkt": "Server",
            "Angaben": "64-Bit-Linux, Docker 24+, Compose 2.20+, Node.js 20.12+"
          },
          {
            "Punkt": "Speicher",
            "Angaben": "mindestens 2 GB plus 1 GB Swap, 4 GB empfohlen"
          },
          {
            "Punkt": "Andere Wege",
            "Angaben": "Render, DigitalOcean, Railway, Fly.io, Cloudflare"
          },
          {
            "Punkt": "Website",
            "Angaben": "[harly.dev](https://harly.dev)"
          },
          {
            "Punkt": "Datenschutzerklärung",
            "Angaben": "[harly.dev/privacy](https://harly.dev/privacy) (gilt für die Website)"
          },
          {
            "Punkt": "Dokumentation",
            "Angaben": "[docs.harly.dev](https://docs.harly.dev)"
          },
          {
            "Punkt": "Quellcode",
            "Angaben": "[GitHub-Repository](https://github.com/Vytral/harly)"
          }
        ],
        "note": "Nötig sind ein Terminal, ein Domainname und Grundkenntnisse der Serververwaltung. Die Speicherangaben gelten für Harly selbst, ohne lokales KI-Modell."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus der Dokumentation des Projekts; keine wurde hier getestet.**",
        "items": [
          "**Recruiting:** Stellen, Bewerbungsfragen, Pipeline-Stufen, Prüfwarteschlange, Interviews, Angebote, Bewertungsbögen, Talentpools und Berichte.",
          "**Bewerber:** Baukasten für die Karriereseite, Bewerberportal und gemeinsames Postfach mit Google- und Microsoft-Synchronisierung.",
          "**Bewertung:** Bei veröffentlichten Kriterien urteilt das Modell je Kriterium, Harly berechnet den Score, und er erscheint nicht, wenn weniger als die Hälfte der Gewichtung ein Urteil hat.",
          "**Dokumente:** Angebotsvorlagen und eingebaute E-Signatur.",
          "**Umzug:** Bewerberimport aus JOIN, Workable, Ashby, Lever und, als Beta, Greenhouse.",
          "**Für Entwickler:** REST-API, Webhooks, Automationen und ein MCP-Server für KI-Assistenten.",
          "**Sprachen:** Englisch, Spanisch, Portugiesisch (Brasilien), Deutsch, Französisch und Niederländisch."
        ]
      },
      "aiAndData": {
        "id": "ai-and-data",
        "title": "KI und Bewerberdaten",
        "content": [
          "**Den KI-Anbieter wählen Sie, und laut [KI-Dokumentation](https://docs.harly.dev/product/ai-features) wird erst etwas an ihn gesendet, wenn eine Funktion eingeschaltet und genutzt wird.** Gehostete Optionen sind unter anderem OpenAI, Anthropic und Google; Ollama und OpenAI-kompatible Server decken eigene Hardware ab.",
          "Für die Bewertung werden laut Dokumentation Name und Wohnort nicht als Felder gesendet, Lebenslauftext und Antworten dagegen schon. Eine Anonymisierung im Arbeitsbereich entfernt identifizierende Angaben aus dem Gesendeten, mit Grenzen, die die Dokumentation beschreibt.",
          "Harly berät, statt zu entscheiden: Laut Dokumentation lehnt keine Bewertung jemanden ab, und eine Automation darf erst nach menschlicher Freigabe ablehnen oder löschen."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Ein Zitat, das ein Urteil stützt, zeigt, was der Bewerber geschrieben hat, nicht dass es stimmt."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Konkurrenten und Alternativen",
        "content": "**Die Harly-Website vergleicht das System mit kommerziellen gehosteten Bewerbermanagementsystemen.**",
        "items": [
          "**Greenhouse, Lever, Ashby und Workable:** Zu jedem veröffentlicht die Harly-Website eine Gegenüberstellung. Sie passen zu Teams, die den Betrieb einem Anbieter überlassen.",
          "**[Reactive Resume](/de/power-local-llm/reactive-resume-review):** für die Bewerberseite, ein Lebenslauf-Baukasten, der sich ebenfalls selbst hosten lässt.",
          "**[Resume Matcher](/de/power-local-llm/resume-matcher-review):** ebenfalls für Bewerber, um den Lebenslauf auf eine Stellenanzeige zuzuschneiden."
        ],
        "note": "PromptQuorum hat diese Produkte nicht in Tests verglichen und hier noch kein anderes ATS für Arbeitgeber vorgestellt."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Gibt es eine gehostete Harly-Cloud?",
            "a": "Die Maintainer bieten nach eigener Angabe keine an. Managed-Plattformen wie Render oder Railway können Ihre eigene Instanz betreiben."
          },
          {
            "q": "Welches lokale Modell sollte ich nehmen?",
            "a": "Die Dokumentation nennt kein Minimum. Das Modell muss für Lebenslauf-Auswertung, Bewertung und Stellentexte strukturierte Ausgaben liefern."
          },
          {
            "q": "Kann ich mein ChatGPT- oder Claude-Abo nutzen?",
            "a": "Nein. Laut Dokumentation brauchen Sie einen API-Schlüssel eines Anbieters oder eine Verbindung über OpenRouter."
          },
          {
            "q": "Kann ich es vor der Installation ausprobieren?",
            "a": "Das Projekt betreibt eine [öffentliche Demo](https://demo.harly.dev) mit Beispieldaten. Geben Sie dort keine echten Bewerberdaten ein."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Harly passt zu einem kleinen Team, in dem jemand einen Linux-Server betreiben kann und das Recruiting-Daten und KI-Wahl selbst in der Hand behalten will. Belege neben jedem Score anzuzeigen, ist ein nützlicher Ansatz. Die Software ist jung und in öffentlicher Beta; beginnen Sie deshalb mit einer Testinstallation und Testdaten."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Harly-Repository](https://github.com/Vytral/harly): README, Lizenz, Versionen und Issues, gelesen am 2. Januar 2027.",
          "[Dokumentation](https://docs.harly.dev): Schnellstart, Selbsthosting und KI-Funktionen, gelesen am 2. Januar 2027.",
          "[Harly-Website](https://harly.dev), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Reactive Resume im Überblick](/de/power-local-llm/reactive-resume-review): quelloffener Lebenslauf-Baukasten.",
          "[Resume Matcher im Überblick](/de/power-local-llm/resume-matcher-review): Lebenslauf auf eine Stelle abstimmen.",
          "[Ollama installieren](/de/local-llms/how-to-install-ollama): ein Modell auf dem eigenen Rechner betreiben.",
          "[Verzeichnis lokaler KI-Software](/de/directory): der vollständige Katalog."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "heroImage": "/images/harly-review-hero-fr.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://harly.dev",
    "nugget": {
      "angle": "every candidate score is shown with its evidence coverage, and AI verdicts need a quote",
      "fact": "Harly shows the evidence coverage next to every score; for jobs with published criteria it gives no score when under half of the criteria weight has a verdict.",
      "sourceUrl": "https://docs.harly.dev/product/ai-features",
      "readDate": "2027-01-02"
    },
    "title": "Harly : le recrutement auto-hébergé qui montre les preuves du score",
    "seoTitle": "Harly : l’ATS auto-hébergé qui montre les preuves",
    "intro": "Harly est un système de suivi des candidatures gratuit et open source qu’une entreprise exploite sur son propre serveur. Cet article porte sur la version 0.7.0, publiée le 1er janvier 2027, date également de la dernière mise à jour du [dépôt](https://github.com/Vytral/harly). PromptQuorum a lu le dépôt, la documentation et le site le 2 janvier 2027, sans installer ni tester le logiciel.",
    "metaDescription": "Avis sur Harly : suivi des candidatures gratuit (MIT) à héberger vous-même, IA facultative via Ollama ou votre clé, citations derrière les notes.",
    "twitterDescription": "Suivi des candidatures gratuit et auto-hébergé, IA facultative et notes accompagnées de leurs preuves.",
    "audience": "Petites équipes de recrutement et fondateurs techniques qui veulent garder les données des candidats sur leur serveur.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Harly review",
    "targetKeywords": [
      "harly avis",
      "harly ats",
      "ats auto-hébergé",
      "ats open source",
      "ats avec ollama",
      "harly"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Harly est un logiciel de recrutement à héberger vous-même : offres, pipelines de candidats, entretiens et propositions dans une seule application, avec une IA désactivée tant que vous n’avez pas configuré de fournisseur.** **Le projet se présente comme une bêta publique pour petites équipes : testez-le avant d’y charger de vraies données.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Peut-on utiliser Harly sans IA ?",
        "answer": "Oui, d’après le README et la documentation. Sans fournisseur, les boutons d’IA sont masqués et les notes viennent de règles intégrées qui comparent des mots-clés.",
        "bullets": [
          "Gratuit sous licence MIT.",
          "Fonctionne sur votre serveur Linux ou une plateforme gérée.",
          "Ollama ou un serveur compatible OpenAI peut fournir l’IA.",
          "Interface en six langues."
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
        "label": "Avant d’installer Harly",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Harly ?",
        "anchor": "what-is-harly"
      },
      {
        "label": "Obtenir Harly",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions",
        "anchor": "key-features"
      },
      {
        "label": "IA et données des candidats",
        "anchor": "ai-and-data"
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
            "text": "Harly est un système de suivi des candidatures auto-hébergé qui montre la part de preuves derrière chaque note."
          },
          {
            "type": "plain-terms",
            "text": "Votre équipe installe cet outil de recrutement sur son serveur ; un modèle d’IA peut aider au tri et à la rédaction, et une personne décide."
          }
        ],
        "items": [
          "Usage idéal : une petite équipe qui veut conserver ses dossiers dans sa propre base.",
          "Notes : chacune affiche sa couverture de preuves, et, pour les offres à critères publiés, un avis de l’IA exige une citation de la candidature.",
          "IA : facultative, avec votre clé ou votre propre serveur de modèle.",
          "Installation : Docker sur un hôte Linux 64 bits, donc quelqu’un doit gérer un serveur."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet article s’appuie sur le README, la documentation, le site, les notes de version et les tickets ouverts du projet. PromptQuorum n’a pas exécuté Harly ni évalué la qualité de ses notes."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Harly",
        "content": "**Vérifiez d’abord quatre points : le statut bêta, le réglage des modèles locaux, les changements de la mise à niveau et vos obligations légales.**",
        "items": [
          "Le [README](https://github.com/Vytral/harly) parle d’une bêta publique et demande de tester les mises à niveau et de vérifier les sauvegardes avant d’importer de vraies données. Les mainteneurs ne proposent ni service hébergé ni SLA.",
          "Un serveur de modèle sur localhost ou un réseau privé est bloqué par défaut. Le réglage `HARLY_ALLOW_LOCAL_LLM=1` l’autorise pour Ollama et les points d’accès compatibles OpenAI.",
          "La version 0.7.0 apporte quinze migrations de base de données et supprime les corps de livraison de webhooks de plus de 90 jours, sauf réglage contraire. Lisez les [notes de version](https://github.com/Vytral/harly/releases/tag/v0.7.0) avant la mise à niveau.",
          "Un logiciel qui trie ou classe des candidats peut relever de règles comme le RGPD et le règlement européen sur l’IA, qui cite le recrutement parmi les usages à haut risque. Ceci est une information générale, pas un conseil juridique."
        ],
        "note": "Lu le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-harly",
        "title": "Qu’est-ce que Harly ?",
        "content": [
          "**Harly est un système de suivi des candidatures (ATS) : il rassemble les candidatures et accompagne les candidats du premier contact à la proposition signée.** Il est publié par [Vytral](https://github.com/Vytral), dont le profil GitHub indique qu’elle développe des logiciels open source depuis le Chili.",
          "Le [site produit](https://harly.dev) et le README visent les start-up, les agences et les équipes techniques. Le projet précise que ce n’est ni un logiciel de paie ni un SIRH, et qu’il ne collecte pas de données de candidats sur d’autres sites."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Harly",
        "content": "**Sur votre serveur, Harly s’installe avec son outil en ligne de commande : `npm install -g @harly/cli`, puis `harly init`.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Serveur",
            "Détails": "Linux 64 bits, Docker 24+, Compose 2.20+, Node.js 20.12+"
          },
          {
            "Élément": "Mémoire",
            "Détails": "2 Go plus 1 Go de swap au minimum, 4 Go conseillés"
          },
          {
            "Élément": "Autres voies",
            "Détails": "Render, DigitalOcean, Railway, Fly.io, Cloudflare"
          },
          {
            "Élément": "Site officiel",
            "Détails": "[harly.dev](https://harly.dev)"
          },
          {
            "Élément": "Confidentialité",
            "Détails": "[harly.dev/privacy](https://harly.dev/privacy) (concerne le site)"
          },
          {
            "Élément": "Documentation",
            "Détails": "[docs.harly.dev](https://docs.harly.dev)"
          },
          {
            "Élément": "Code source",
            "Détails": "[Dépôt GitHub](https://github.com/Vytral/harly)"
          }
        ],
        "note": "Il faut un terminal, un nom de domaine et des notions d’administration de serveur. La mémoire indiquée concerne Harly seul, sans modèle d’IA local."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent de la documentation du projet ; aucune n’a été testée ici.**",
        "items": [
          "**Recrutement :** offres, questions de candidature, étapes, file d’examen, entretiens, propositions, grilles d’évaluation, viviers et rapports.",
          "**Candidats :** créateur de page carrières, portail candidat et boîte partagée synchronisée avec Google et Microsoft.",
          "**Notation :** avec des critères publiés, le modèle juge chaque critère, Harly calcule la note, et aucune note ne s’affiche si moins de la moitié du poids des critères est jugée.",
          "**Documents :** modèles de proposition et signature électronique intégrée.",
          "**Migration :** import depuis JOIN, Workable, Ashby, Lever et, en bêta, Greenhouse.",
          "**Développeurs :** API REST, webhooks, automatisations et serveur MCP pour assistants IA.",
          "**Langues :** anglais, espagnol, portugais (Brésil), allemand, français et néerlandais."
        ]
      },
      "aiAndData": {
        "id": "ai-and-data",
        "title": "IA et données des candidats",
        "content": [
          "**Vous choisissez le fournisseur d’IA et, selon la [documentation IA](https://docs.harly.dev/product/ai-features), rien ne lui est envoyé tant qu’une fonction n’est pas activée et utilisée.** Les options hébergées comprennent OpenAI, Anthropic et Google ; Ollama et les serveurs compatibles OpenAI couvrent votre propre matériel.",
          "Pour la notation, la documentation indique que le nom et le lieu du candidat ne sont pas envoyés en tant que champs, alors que le texte du CV et les réponses le sont. Un réglage d’anonymisation retire les éléments identifiants de l’envoi, avec des limites que la documentation précise.",
          "Harly conseille sans décider : selon la documentation, aucune évaluation ne rejette quelqu’un, et une automatisation ne peut rejeter ou effacer qu’après validation humaine."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Une citation qui appuie un avis montre ce que le candidat a écrit, pas que c’est vrai."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concurrents et alternatives",
        "content": "**Le site de Harly le compare à des ATS commerciaux hébergés.**",
        "items": [
          "**Greenhouse, Lever, Ashby et Workable :** le site de Harly publie une page comparative pour chacun. Ils conviennent aux équipes qui préfèrent confier l’exploitation à un éditeur.",
          "**[Reactive Resume](/fr/power-local-llm/reactive-resume-review) :** côté candidat, un créateur de CV que l’on peut aussi auto-héberger.",
          "**[Resume Matcher](/fr/power-local-llm/resume-matcher-review) :** également pour les candidats, afin d’adapter un CV à une offre."
        ],
        "note": "PromptQuorum n’a pas comparé ces produits par des essais et n’a pas encore présenté ici d’autre ATS côté employeur."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Existe-t-il un cloud Harly hébergé ?",
            "a": "Les mainteneurs disent ne pas en proposer. Des plateformes gérées comme Render ou Railway peuvent faire tourner votre propre instance."
          },
          {
            "q": "Quel modèle local choisir ?",
            "a": "La documentation n’indique aucun minimum. Le modèle doit fournir une sortie structurée pour l’analyse des CV, la notation et la rédaction des offres."
          },
          {
            "q": "Puis-je utiliser mon abonnement ChatGPT ou Claude ?",
            "a": "Non. D’après la documentation, il faut une clé d’API d’un fournisseur ou une connexion via OpenRouter."
          },
          {
            "q": "Puis-je l’essayer avant de l’installer ?",
            "a": "Le projet propose une [démo publique](https://demo.harly.dev) avec des données fictives. N’y saisissez pas de vraies données de candidats."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Harly convient à une petite équipe comptant une personne capable de gérer un serveur Linux et souhaitant maîtriser ses dossiers de recrutement et le choix de l’IA. Afficher les preuves à côté de chaque note est une bonne idée de conception. Le logiciel est jeune et en bêta publique : commencez par une installation d’essai avec des données fictives."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt Harly](https://github.com/Vytral/harly) : README, licence, versions et tickets, lus le 2 janvier 2027.",
          "[Documentation](https://docs.harly.dev) : démarrage, auto-hébergement et fonctions IA, lue le 2 janvier 2027.",
          "[Site de Harly](https://harly.dev), lu le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis sur Reactive Resume](/fr/power-local-llm/reactive-resume-review) : créateur de CV open source.",
          "[Avis sur Resume Matcher](/fr/power-local-llm/resume-matcher-review) : adapter un CV à un poste.",
          "[Installer Ollama](/fr/local-llms/how-to-install-ollama) : faire tourner un modèle chez soi.",
          "[Annuaire des logiciels d’IA locale](/fr/directory) : le catalogue complet."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "heroImage": "/images/harly-review-hero-es.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://harly.dev",
    "nugget": {
      "angle": "every candidate score is shown with its evidence coverage, and AI verdicts need a quote",
      "fact": "Harly shows the evidence coverage next to every score; for jobs with published criteria it gives no score when under half of the criteria weight has a verdict.",
      "sourceUrl": "https://docs.harly.dev/product/ai-features",
      "readDate": "2027-01-02"
    },
    "title": "Harly: selección de personal autoalojada que muestra las pruebas",
    "seoTitle": "Harly: un ATS autoalojado que muestra las pruebas",
    "intro": "Harly es un sistema de seguimiento de candidaturas gratuito y de código abierto que una empresa ejecuta en su propio servidor. Este análisis trata la versión 0.7.0, publicada el 1 de enero de 2027, fecha también de la última actualización del [repositorio](https://github.com/Vytral/harly). PromptQuorum leyó el repositorio, la documentación y la web el 2 de enero de 2027 y no ha instalado ni probado el programa.",
    "metaDescription": "Análisis de Harly: seguimiento de candidaturas gratuito (MIT) que alojas tú, con IA opcional vía Ollama o tu clave y citas que respaldan cada nota.",
    "twitterDescription": "Seguimiento de candidaturas gratuito y autoalojado, con IA opcional y pruebas junto a cada puntuación.",
    "audience": "Equipos pequeños de selección y fundadores técnicos que quieren los datos de candidatos en un servidor propio.",
    "readTime": "7 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Harly review",
    "targetKeywords": [
      "harly análisis",
      "harly ats",
      "ats autoalojado",
      "ats de código abierto",
      "ats con ollama",
      "harly"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Harly es software de selección que alojas tú mismo: ofertas, fases de candidatos, entrevistas y propuestas en una sola aplicación, con una IA que permanece apagada hasta que configuras un proveedor.** **El proyecto se define como beta pública para equipos pequeños, así que pruébalo antes de cargar datos reales.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Se puede usar Harly sin IA?",
        "answer": "Sí, según su README y su documentación. Sin proveedor, los botones de IA se ocultan y las puntuaciones salen de reglas integradas que comparan palabras clave.",
        "bullets": [
          "Gratis con licencia MIT.",
          "Funciona en tu servidor Linux o en una plataforma gestionada.",
          "Ollama o un servidor compatible con OpenAI puede aportar la IA.",
          "Interfaz en seis idiomas."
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
        "label": "Antes de instalar Harly",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Harly?",
        "anchor": "what-is-harly"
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
        "label": "IA y datos de candidatos",
        "anchor": "ai-and-data"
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
        "label": "Sigue leyendo",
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
            "text": "Harly es un sistema de seguimiento de candidaturas autoalojado que muestra cuántas pruebas hay detrás de cada puntuación."
          },
          {
            "type": "plain-terms",
            "text": "Tu equipo instala la herramienta en su propio servidor; un modelo de IA puede ayudar a revisar y redactar, y las decisiones las toma una persona."
          }
        ],
        "items": [
          "Mejor uso: un equipo pequeño que quiere guardar sus procesos en su propia base de datos.",
          "Puntuaciones: cada una muestra su cobertura de pruebas, y en las ofertas con criterios publicados un dictamen de la IA necesita una cita de la candidatura.",
          "IA: opcional, con tu clave o tu propio servidor de modelos.",
          "Instalación: Docker en un equipo Linux de 64 bits, así que alguien debe cuidar un servidor."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en el README, la documentación, la web, las notas de versión y las incidencias abiertas del proyecto. PromptQuorum no ha ejecutado Harly ni ha comprobado la calidad de sus puntuaciones."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Harly",
        "content": "**Comprueba primero cuatro cosas: el estado beta, el ajuste de modelos locales, los cambios al actualizar y tus obligaciones legales.**",
        "items": [
          "El [README](https://github.com/Vytral/harly) lo llama beta pública y pide probar las actualizaciones y verificar las copias de seguridad antes de importar datos reales. Los responsables no ofrecen servicio alojado ni SLA.",
          "Un servidor de modelos en localhost o en una red privada está bloqueado por defecto. El ajuste `HARLY_ALLOW_LOCAL_LLM=1` lo permite para Ollama y endpoints compatibles con OpenAI.",
          "La versión 0.7.0 trae quince migraciones de base de datos y borra los cuerpos de entrega de webhooks con más de 90 días salvo que cambies un ajuste. Lee las [notas de la versión](https://github.com/Vytral/harly/releases/tag/v0.7.0) antes de actualizar.",
          "El software que filtra u ordena candidatos puede estar sujeto a normas como el RGPD y el Reglamento europeo de IA, que incluye la contratación entre sus usos de alto riesgo. Es información general, no asesoramiento jurídico."
        ],
        "note": "Leído el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-harly",
        "title": "¿Qué es Harly?",
        "content": [
          "**Harly es un sistema de seguimiento de candidaturas (ATS): reúne las solicitudes y acompaña a cada persona desde el primer contacto hasta la propuesta firmada.** Lo publica [Vytral](https://github.com/Vytral), cuyo perfil de GitHub dice que crea software de código abierto desde Chile.",
          "La [web del producto](https://harly.dev) y el README lo dirigen a startups, agencias y equipos técnicos. El proyecto indica que no es un sistema de nóminas ni de recursos humanos y que no recopila datos de candidatos en otras webs."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtenerlo",
        "content": "**En tu propio servidor, Harly se instala con su herramienta de línea de comandos: `npm install -g @harly/cli` y después `harly init`.**",
        "columns": [
          "Aspecto",
          "Detalles"
        ],
        "rows": [
          {
            "Aspecto": "Servidor",
            "Detalles": "Linux de 64 bits, Docker 24+, Compose 2.20+, Node.js 20.12+"
          },
          {
            "Aspecto": "Memoria",
            "Detalles": "2 GB más 1 GB de swap como mínimo; 4 GB recomendados"
          },
          {
            "Aspecto": "Otras vías",
            "Detalles": "Render, DigitalOcean, Railway, Fly.io, Cloudflare"
          },
          {
            "Aspecto": "Sitio web",
            "Detalles": "[harly.dev](https://harly.dev)"
          },
          {
            "Aspecto": "Política de privacidad",
            "Detalles": "[harly.dev/privacy](https://harly.dev/privacy) (se refiere a la web)"
          },
          {
            "Aspecto": "Documentación",
            "Detalles": "[docs.harly.dev](https://docs.harly.dev)"
          },
          {
            "Aspecto": "Código fuente",
            "Detalles": "[Repositorio en GitHub](https://github.com/Vytral/harly)"
          }
        ],
        "note": "Hacen falta un terminal, un nombre de dominio y nociones de administración de servidores. La memoria indicada es para Harly, sin contar un modelo de IA local."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden de la documentación del proyecto; ninguna se ha probado aquí.**",
        "items": [
          "**Selección:** ofertas, preguntas de solicitud, fases, cola de revisión, entrevistas, propuestas, fichas de evaluación, bolsas de talento e informes.",
          "**Candidatos:** creador de página de empleo, portal del candidato y bandeja compartida sincronizada con Google y Microsoft.",
          "**Puntuación:** con criterios publicados, el modelo dictamina cada criterio, Harly calcula la nota y no la muestra si menos de la mitad del peso tiene dictamen.",
          "**Documentos:** plantillas de propuesta y firma electrónica integrada.",
          "**Migración:** importación desde JOIN, Workable, Ashby, Lever y, en beta, Greenhouse.",
          "**Para desarrolladores:** API REST, webhooks, automatizaciones y un servidor MCP para asistentes de IA.",
          "**Idiomas:** inglés, español, portugués (Brasil), alemán, francés y neerlandés."
        ]
      },
      "aiAndData": {
        "id": "ai-and-data",
        "title": "IA y datos de candidatos",
        "content": [
          "**Tú eliges el proveedor de IA y, según la [documentación de IA](https://docs.harly.dev/product/ai-features), no se le envía nada hasta que una función está activada y en uso.** Entre las opciones alojadas están OpenAI, Anthropic y Google; Ollama y los servidores compatibles con OpenAI cubren tu propio hardware.",
          "Para puntuar, la documentación dice que el nombre y la ubicación no se envían como campos, pero el texto del currículum y las respuestas sí. Un ajuste de anonimización quita los datos identificativos de lo enviado, con límites que la documentación detalla.",
          "Harly aconseja y no decide: según la documentación, ninguna evaluación descarta a nadie, y una automatización solo puede rechazar o borrar tras la aprobación de una persona."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Una cita que respalda un dictamen muestra lo que escribió el candidato, no que sea cierto."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Competidores y alternativas",
        "content": "**La web de Harly lo compara con ATS comerciales alojados.**",
        "items": [
          "**Greenhouse, Lever, Ashby y Workable:** la web de Harly publica una comparativa con cada uno. Convienen a equipos que prefieren que un proveedor gestione el servicio.",
          "**[Reactive Resume](/es/power-local-llm/reactive-resume-review):** para el lado del candidato, un creador de currículos que también se puede autoalojar.",
          "**[Resume Matcher](/es/power-local-llm/resume-matcher-review):** también para candidatos, para adaptar el currículum a una oferta."
        ],
        "note": "PromptQuorum no ha comparado estos productos en pruebas y todavía no ha analizado aquí otro ATS para empresas."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Hay una nube alojada de Harly?",
            "a": "Los responsables dicen que no la ofrecen. Plataformas gestionadas como Render o Railway pueden ejecutar tu propia copia."
          },
          {
            "q": "¿Qué modelo local debo usar?",
            "a": "La documentación no fija un mínimo. El modelo debe devolver salida estructurada para leer currículos, puntuar y redactar ofertas."
          },
          {
            "q": "¿Puedo usar mi suscripción de ChatGPT o Claude?",
            "a": "No. Según la documentación, necesitas una clave de API de un proveedor o una conexión a través de OpenRouter."
          },
          {
            "q": "¿Puedo probarlo antes de instalarlo?",
            "a": "El proyecto mantiene una [demo pública](https://demo.harly.dev) con datos de ejemplo. No introduzcas allí datos reales de candidatos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Harly encaja en un equipo pequeño con alguien capaz de llevar un servidor Linux y que quiera controlar sus procesos de selección y la elección de la IA. Mostrar las pruebas junto a cada puntuación es un buen diseño. Es un programa joven en beta pública: empieza con una instalación de prueba y datos ficticios."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio de Harly](https://github.com/Vytral/harly): README, licencia, versiones e incidencias, leídos el 2 de enero de 2027.",
          "[Documentación](https://docs.harly.dev): inicio rápido, autoalojamiento y funciones de IA, leída el 2 de enero de 2027.",
          "[Web de Harly](https://harly.dev), leída el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Sigue leyendo",
        "items": [
          "[Análisis de Reactive Resume](/es/power-local-llm/reactive-resume-review): creador de currículos de código abierto.",
          "[Análisis de Resume Matcher](/es/power-local-llm/resume-matcher-review): adapta un currículum a un puesto.",
          "[Cómo instalar Ollama](/es/local-llms/how-to-install-ollama): ejecuta un modelo en tu equipo.",
          "[Directorio de software de IA local](/es/directory): el catálogo completo."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "heroImage": "/images/harly-review-hero-pt.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://harly.dev",
    "nugget": {
      "angle": "every candidate score is shown with its evidence coverage, and AI verdicts need a quote",
      "fact": "Harly shows the evidence coverage next to every score; for jobs with published criteria it gives no score when under half of the criteria weight has a verdict.",
      "sourceUrl": "https://docs.harly.dev/product/ai-features",
      "readDate": "2027-01-02"
    },
    "title": "Harly: recrutamento auto-hospedado que mostra as evidências",
    "seoTitle": "Harly: ATS auto-hospedado que mostra as evidências",
    "intro": "Harly é um sistema de acompanhamento de candidaturas gratuito e de código aberto que a empresa executa no próprio servidor. Esta análise trata da versão 0.7.0, lançada em 1º de janeiro de 2027, data também da última atualização do [repositório](https://github.com/Vytral/harly). A PromptQuorum leu o repositório, a documentação e o site em 2 de janeiro de 2027 e não instalou nem testou o software.",
    "metaDescription": "Análise do Harly: acompanhamento de candidaturas gratuito (MIT) que você hospeda, com IA opcional via Ollama ou sua chave e citações em cada nota.",
    "twitterDescription": "Acompanhamento de candidaturas gratuito e auto-hospedado, com IA opcional e evidências em cada nota.",
    "audience": "Equipes pequenas de recrutamento e fundadores técnicos que querem os dados de candidatos no próprio servidor.",
    "readTime": "7 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Harly review",
    "targetKeywords": [
      "harly análise",
      "harly ats",
      "ats auto-hospedado",
      "ats de código aberto",
      "ats com ollama",
      "harly"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Harly é um software de recrutamento que você mesmo hospeda: vagas, funis de candidatos, entrevistas e propostas em um só aplicativo, com IA desligada até você configurar um provedor.** **O projeto se apresenta como beta pública para equipes pequenas, então teste antes de carregar dados reais.**",
    "quickAnswerTop": {
      "pt": {
        "question": "Dá para usar o Harly sem IA?",
        "answer": "Sim, segundo o README e a documentação. Sem um provedor, os botões de IA ficam ocultos e as notas vêm de regras internas que comparam palavras-chave.",
        "bullets": [
          "Gratuito com licença MIT.",
          "Roda no seu servidor Linux ou em uma plataforma gerenciada.",
          "Ollama ou um servidor compatível com OpenAI pode fornecer a IA.",
          "Interface em seis idiomas."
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
        "label": "Antes de instalar o Harly",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Harly?",
        "anchor": "what-is-harly"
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
        "label": "IA e dados de candidatos",
        "anchor": "ai-and-data"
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
        "label": "Leia também",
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
            "text": "Harly é um sistema de acompanhamento de candidaturas auto-hospedado que mostra quanta evidência há por trás de cada nota."
          },
          {
            "type": "plain-terms",
            "text": "Sua equipe instala a ferramenta no próprio servidor; um modelo de IA pode ajudar na triagem e na redação, e quem decide é uma pessoa."
          }
        ],
        "items": [
          "Melhor uso: uma equipe pequena que quer manter os processos no próprio banco de dados.",
          "Notas: cada uma aparece com sua cobertura de evidências, e, em vagas com critérios publicados, um parecer da IA precisa de uma citação da candidatura.",
          "IA: opcional, com sua chave ou seu próprio servidor de modelos.",
          "Instalação: Docker em um host Linux de 64 bits, ou seja, alguém precisa cuidar de um servidor."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no README, na documentação, no site, nas notas de versão e nas issues abertas do projeto. A PromptQuorum não executou o Harly nem verificou a qualidade das notas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Harly",
        "content": "**Confira primeiro quatro pontos: o status beta, a configuração de modelos locais, as mudanças na atualização e suas obrigações legais.**",
        "items": [
          "O [README](https://github.com/Vytral/harly) chama o projeto de beta pública e pede que você teste as atualizações e verifique os backups antes de importar dados reais. Os mantenedores não oferecem serviço hospedado nem SLA.",
          "Um servidor de modelos em localhost ou rede privada é bloqueado por padrão. A configuração `HARLY_ALLOW_LOCAL_LLM=1` o libera para Ollama e endpoints compatíveis com OpenAI.",
          "A versão 0.7.0 traz quinze migrações de banco de dados e apaga corpos de entrega de webhooks com mais de 90 dias, salvo se você mudar uma configuração. Leia as [notas da versão](https://github.com/Vytral/harly/releases/tag/v0.7.0) antes de atualizar.",
          "Software que faz triagem ou classifica candidatos pode estar sujeito a normas como a LGPD, o GDPR e o AI Act europeu, que inclui o recrutamento entre os usos de alto risco. Isto é informação geral, não aconselhamento jurídico."
        ],
        "note": "Lido em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-harly",
        "title": "O que é o Harly?",
        "content": [
          "**Harly é um sistema de acompanhamento de candidaturas (ATS): reúne as inscrições e leva cada pessoa do primeiro contato à proposta assinada.** É publicado pela [Vytral](https://github.com/Vytral), cujo perfil no GitHub diz que cria software de código aberto a partir do Chile.",
          "O [site do produto](https://harly.dev) e o README o destinam a startups, agências e equipes técnicas. O projeto informa que não é um sistema de folha de pagamento nem de RH e não coleta dados de candidatos em outros sites."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": "**No seu servidor, o Harly é instalado com a ferramenta de linha de comando: `npm install -g @harly/cli` e depois `harly init`.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Servidor",
            "Detalhes": "Linux 64 bits, Docker 24+, Compose 2.20+, Node.js 20.12+"
          },
          {
            "Item": "Memória",
            "Detalhes": "mínimo de 2 GB mais 1 GB de swap; 4 GB recomendados"
          },
          {
            "Item": "Outros caminhos",
            "Detalhes": "Render, DigitalOcean, Railway, Fly.io, Cloudflare"
          },
          {
            "Item": "Site oficial",
            "Detalhes": "[harly.dev](https://harly.dev)"
          },
          {
            "Item": "Política de privacidade",
            "Detalhes": "[harly.dev/privacy](https://harly.dev/privacy) (refere-se ao site)"
          },
          {
            "Item": "Documentação",
            "Detalhes": "[docs.harly.dev](https://docs.harly.dev)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[Repositório no GitHub](https://github.com/Vytral/harly)"
          }
        ],
        "note": "São necessários um terminal, um domínio e noções de administração de servidores. A memória indicada é para o Harly, sem contar um modelo de IA local."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos",
        "content": "**Estes recursos vêm da documentação do projeto; nenhum foi testado aqui.**",
        "items": [
          "**Recrutamento:** vagas, perguntas de inscrição, etapas, fila de análise, entrevistas, propostas, fichas de avaliação, bancos de talentos e relatórios.",
          "**Candidatos:** criador de página de carreiras, portal do candidato e caixa compartilhada sincronizada com Google e Microsoft.",
          "**Notas:** com critérios publicados, o modelo avalia cada critério, o Harly calcula a nota e não a mostra se menos da metade do peso tiver parecer.",
          "**Documentos:** modelos de proposta e assinatura eletrônica integrada.",
          "**Migração:** importação de JOIN, Workable, Ashby, Lever e, em beta, Greenhouse.",
          "**Para desenvolvedores:** API REST, webhooks, automações e um servidor MCP para assistentes de IA.",
          "**Idiomas:** inglês, espanhol, português (Brasil), alemão, francês e holandês."
        ]
      },
      "aiAndData": {
        "id": "ai-and-data",
        "title": "IA e dados de candidatos",
        "content": [
          "**Você escolhe o provedor de IA e, segundo a [documentação de IA](https://docs.harly.dev/product/ai-features), nada é enviado a ele até que um recurso esteja ativado e em uso.** Entre as opções hospedadas estão OpenAI, Anthropic e Google; Ollama e servidores compatíveis com OpenAI cobrem seu próprio hardware.",
          "Para dar notas, a documentação diz que nome e localização não são enviados como campos, mas o texto do currículo e as respostas são. Uma opção de anonimização remove dados identificadores do envio, com limites que a documentação detalha.",
          "O Harly aconselha em vez de decidir: segundo a documentação, nenhuma avaliação elimina alguém, e uma automação só pode rejeitar ou apagar após a aprovação de uma pessoa."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Uma citação que sustenta um parecer mostra o que a pessoa escreveu, não que seja verdade."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Concorrentes e alternativas",
        "content": "**O site do Harly o compara com ATS comerciais hospedados.**",
        "items": [
          "**Greenhouse, Lever, Ashby e Workable:** o site do Harly publica uma página comparativa para cada um. Servem a equipes que preferem deixar a operação com um fornecedor.",
          "**[Reactive Resume](/pt/power-local-llm/reactive-resume-review):** para o lado do candidato, um criador de currículos que também pode ser auto-hospedado.",
          "**[Resume Matcher](/pt/power-local-llm/resume-matcher-review):** também para candidatos, para ajustar o currículo a uma vaga."
        ],
        "note": "A PromptQuorum não comparou esses produtos em testes e ainda não analisou aqui outro ATS para empresas."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Existe uma nuvem hospedada do Harly?",
            "a": "Os mantenedores dizem que não oferecem. Plataformas gerenciadas como Render ou Railway podem rodar a sua própria instância."
          },
          {
            "q": "Qual modelo local devo usar?",
            "a": "A documentação não define um mínimo. O modelo precisa gerar saída estruturada para ler currículos, pontuar e redigir vagas."
          },
          {
            "q": "Posso usar minha assinatura do ChatGPT ou do Claude?",
            "a": "Não. Segundo a documentação, é preciso uma chave de API de um provedor ou uma conexão pela OpenRouter."
          },
          {
            "q": "Dá para testar antes de instalar?",
            "a": "O projeto mantém uma [demonstração pública](https://demo.harly.dev) com dados fictícios. Não insira dados reais de candidatos nela."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Harly serve a uma equipe pequena com alguém capaz de cuidar de um servidor Linux e que queira controlar os processos seletivos e a escolha da IA. Mostrar as evidências ao lado de cada nota é um bom desenho. É um software jovem em beta pública: comece com uma instalação de teste e dados fictícios."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório do Harly](https://github.com/Vytral/harly): README, licença, versões e issues, lidos em 2 de janeiro de 2027.",
          "[Documentação](https://docs.harly.dev): início rápido, auto-hospedagem e recursos de IA, lida em 2 de janeiro de 2027.",
          "[Site do Harly](https://harly.dev), lido em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do Reactive Resume](/pt/power-local-llm/reactive-resume-review): criador de currículos de código aberto.",
          "[Análise do Resume Matcher](/pt/power-local-llm/resume-matcher-review): ajuste um currículo a uma vaga.",
          "[Como instalar o Ollama](/pt/local-llms/how-to-install-ollama): rode um modelo no seu computador.",
          "[Diretório de software de IA local](/pt/directory): o catálogo completo."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "heroImage": "/images/harly-review-hero-ja.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://harly.dev",
    "nugget": {
      "angle": "every candidate score is shown with its evidence coverage, and AI verdicts need a quote",
      "fact": "Harly shows the evidence coverage next to every score; for jobs with published criteria it gives no score when under half of the criteria weight has a verdict.",
      "sourceUrl": "https://docs.harly.dev/product/ai-features",
      "readDate": "2027-01-02"
    },
    "title": "Harlyレビュー：評価の根拠が見える自社運用の採用管理ツール",
    "seoTitle": "Harlyレビュー：評価の根拠が見える自社運用の採用管理",
    "intro": "Harlyは、企業が自社のサーバーで運用する無料のオープンソース採用管理システムです。本記事はバージョン0.7.0（2027年1月1日公開、[リポジトリ](https://github.com/Vytral/harly)の最終更新も同日）を対象にしています。PromptQuorumは2027年1月2日にリポジトリ、ドキュメント、公式サイトを読みましたが、インストールや動作確認はしていません。",
    "metaDescription": "Harlyは自社サーバーで動かす無料（MIT）の採用管理システム。Ollamaや自分のAPIキーで使う任意のAIと、評価を支える引用、導入条件と注意点を整理します。",
    "twitterDescription": "自社サーバーで使える無料の採用管理。AIは任意で、評価には根拠が付きます。",
    "audience": "候補者データを自社サーバーで管理したい小規模な採用チームや技術系の創業者。",
    "readTime": "7分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Harly review",
    "targetKeywords": [
      "harly レビュー",
      "harly ats",
      "採用管理システム 自社運用",
      "オープンソース ats",
      "ollama 採用管理",
      "harly"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Harlyは自社で運用する採用ソフトで、求人、選考パイプライン、面接、内定通知を一つのアプリで扱います。AIはプロバイダーを設定するまで動きません。** **小規模チーム向けの公開ベータとされているため、実データを入れる前に試してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "HarlyはAIなしで使えますか？",
        "answer": "READMEとドキュメントによれば使えます。プロバイダー未設定ではAIのボタンが表示されず、評価はキーワードを照合する内蔵ルールで出ます。",
        "bullets": [
          "MITライセンスで無料。",
          "自分のLinuxサーバーかマネージド基盤で動作。",
          "AIはOllamaやOpenAI互換サーバーでも利用可能。",
          "画面は6言語に対応。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "Harlyを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Harlyとは",
        "anchor": "what-is-harly"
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
        "label": "AIと候補者データ",
        "anchor": "ai-and-data"
      },
      {
        "label": "競合と代替",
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
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Harlyは、各評価にどれだけ根拠があるかを表示する自社運用型の採用管理システムです。"
          },
          {
            "type": "plain-terms",
            "text": "チームの自社サーバーに入れる採用ツールです。AIは選考や文面作成を手伝えますが、判断するのは人です。"
          }
        ],
        "items": [
          "向いている用途：採用の記録を自社のデータベースに置きたい小規模チーム。",
          "評価：根拠のカバー率が併記され、評価基準を公開した求人では、AIの判定に応募書類からの引用が必要です。",
          "AI：任意。自分のAPIキーか自前のモデルサーバーを使います。",
          "導入：64ビットLinux上のDockerで動くため、サーバーの管理者が必要です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事はプロジェクトのREADME、ドキュメント、公式サイト、リリースノート、未解決のIssueに基づきます。PromptQuorumはHarlyを実行しておらず、評価の精度も確認していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Harlyを導入する前に",
        "content": "**まず、ベータであること、ローカルモデルの設定、アップグレード時の変更点、法的な義務の4点を確認してください。**",
        "items": [
          "[README](https://github.com/Vytral/harly)は公開ベータと明記し、実データを取り込む前にアップグレードの試験とバックアップの確認を求めています。ホスティングサービスやSLAはありません。",
          "localhostやプライベートネットワーク上のモデルサーバーは、初期状態では拒否されます。サーバー設定`HARLY_ALLOW_LOCAL_LLM=1`で、OllamaとOpenAI互換エンドポイントに限り許可されます。",
          "バージョン0.7.0はデータベースの移行が15件あり、設定を変えなければ90日より古いWebhook配信の本文を削除します。更新前に[リリースノート](https://github.com/Vytral/harly/releases/tag/v0.7.0)を読んでください。",
          "応募者を選別・順位付けするソフトには、GDPRやEUのAI法などが適用される場合があります。AI法は採用を高リスク用途に挙げています。これは一般的な情報であり、法的助言ではありません。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-harly",
        "title": "Harlyとは",
        "content": [
          "**Harlyは応募を集め、最初の接点から署名済みの内定通知まで候補者を管理する採用管理システム（ATS）です。** 公開元は[Vytral](https://github.com/Vytral)で、GitHubのプロフィールにはチリからオープンソースソフトを開発しているとあります。",
          "[製品サイト](https://harly.dev)とREADMEは、スタートアップ、代理店、技術チームを対象としています。給与や人事情報のシステムではなく、他サイトから候補者データを収集しないとも説明されています。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**自分のサーバーにはコマンドラインツールで導入します。`npm install -g @harly/cli`の後に`harly init`を実行します。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "サーバー",
            "内容": "64ビットLinux、Docker 24以上、Compose 2.20以上、Node.js 20.12以上"
          },
          {
            "項目": "メモリ",
            "内容": "最低2 GB＋スワップ1 GB、推奨4 GB"
          },
          {
            "項目": "その他の方法",
            "内容": "Render、DigitalOcean、Railway、Fly.io、Cloudflare"
          },
          {
            "項目": "公式サイト",
            "内容": "[harly.dev](https://harly.dev)"
          },
          {
            "項目": "プライバシーポリシー",
            "内容": "[harly.dev/privacy](https://harly.dev/privacy)（サイトが対象）"
          },
          {
            "項目": "ドキュメント",
            "内容": "[docs.harly.dev](https://docs.harly.dev)"
          },
          {
            "項目": "ソースコード",
            "内容": "[GitHubリポジトリ](https://github.com/Vytral/harly)"
          }
        ],
        "note": "ターミナル、ドメイン名、基本的なサーバー管理の知識が必要です。メモリの値はHarly本体のもので、ローカルAIモデルの分は含みません。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": "**以下はプロジェクトのドキュメントに基づく機能で、本記事では試していません。**",
        "items": [
          "**採用業務：** 求人、応募時の質問、選考ステージ、確認待ち一覧、面接、内定、評価シート、タレントプール、レポート。",
          "**候補者向け：** 採用ページ作成、候補者ポータル、GoogleとMicrosoftのメールと同期する共有受信箱。",
          "**評価：** 基準を公開すると、モデルは基準ごとに判定し、Harlyが点数を計算します。判定のある基準の重みが半分未満なら点数は出ません。",
          "**書類：** 内定通知のテンプレートと内蔵の電子署名。",
          "**移行：** JOIN、Workable、Ashby、Lever、およびベータ版のGreenhouseから候補者を取り込めます。",
          "**開発者向け：** REST API、Webhook、自動化、AIアシスタント向けのMCPサーバー。",
          "**対応言語：** 英語、スペイン語、ポルトガル語（ブラジル）、ドイツ語、フランス語、オランダ語。"
        ]
      },
      "aiAndData": {
        "id": "ai-and-data",
        "title": "AIと候補者データ",
        "content": [
          "**AIのプロバイダーは自分で選びます。[AIドキュメント](https://docs.harly.dev/product/ai-features)によれば、機能を有効にして使うまで何も送信されません。** クラウドではOpenAI、Anthropic、Googleなど、自前の機器ではOllamaやOpenAI互換サーバーが使えます。",
          "ドキュメントでは、評価の際に候補者の氏名と所在地は項目として送らない一方、職務経歴書の本文と応募の回答は送るとしています。匿名化の設定で送信内容から個人を特定する情報を除けますが、限界も記載されています。",
          "Harlyは助言する道具で、決定はしません。ドキュメントによれば評価が応募者を不採用にすることはなく、自動化が不採用や削除を行うには人の承認が必要です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "判定を支える引用は候補者が書いた内容を示すもので、事実であることの証明ではありません。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "競合と代替",
        "content": "**Harlyの公式サイトは、商用のクラウド型採用管理システムと比較しています。**",
        "items": [
          "**Greenhouse、Lever、Ashby、Workable：** Harlyのサイトにはそれぞれとの比較ページがあります。運用を事業者に任せたいチーム向けです。",
          "**[Reactive Resume](/ja/power-local-llm/reactive-resume-review)：** 応募者側のツールで、自社運用もできる履歴書作成アプリです。",
          "**[Resume Matcher](/ja/power-local-llm/resume-matcher-review)：** こちらも応募者向けで、履歴書を求人内容に合わせます。"
        ],
        "note": "PromptQuorumはこれらを実機で比較しておらず、採用側の他のATSもまだ取り上げていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Harlyのクラウド版はありますか？",
            "a": "開発側は提供していないとしています。RenderやRailwayなどのマネージド基盤で自分の環境を動かせます。"
          },
          {
            "q": "どのローカルモデルを使えばよいですか？",
            "a": "最低条件は示されていません。職務経歴書の解析、評価、求人文の生成には構造化出力が必要です。"
          },
          {
            "q": "ChatGPTやClaudeの契約は使えますか？",
            "a": "使えません。ドキュメントによれば、プロバイダーのAPIキーかOpenRouter経由の接続が必要です。"
          },
          {
            "q": "導入前に試せますか？",
            "a": "サンプルデータ入りの[公開デモ](https://demo.harly.dev)があります。実在の候補者情報は入力しないでください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Linuxサーバーを管理できる人がいて、採用の記録とAIの選択を自社で握りたい小規模チームに向いています。点数の横に根拠を示す設計は有用です。公開ベータの若いソフトなので、まず試験環境とダミーデータで始めてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Harlyのリポジトリ](https://github.com/Vytral/harly)：README、ライセンス、リリース、Issue。2027年1月2日に確認。",
          "[ドキュメント](https://docs.harly.dev)：クイックスタート、自社運用、AI機能。2027年1月2日に確認。",
          "[Harly公式サイト](https://harly.dev)。2027年1月2日に確認。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Reactive Resumeレビュー](/ja/power-local-llm/reactive-resume-review)：オープンソースの履歴書作成ツール。",
          "[Resume Matcherレビュー](/ja/power-local-llm/resume-matcher-review)：履歴書を求人に合わせる。",
          "[Ollamaのインストール方法](/ja/local-llms/how-to-install-ollama)：手元のマシンでモデルを動かす。",
          "[ローカルAIソフト一覧](/ja/directory)：全カタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "heroImage": "/images/harly-review-hero-zh.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://harly.dev",
    "nugget": {
      "angle": "every candidate score is shown with its evidence coverage, and AI verdicts need a quote",
      "fact": "Harly shows the evidence coverage next to every score; for jobs with published criteria it gives no score when under half of the criteria weight has a verdict.",
      "sourceUrl": "https://docs.harly.dev/product/ai-features",
      "readDate": "2027-01-02"
    },
    "title": "Harly 评测：每个评分都附依据的自托管招聘管理系统",
    "seoTitle": "Harly 评测：每个评分都附带依据的自托管招聘管理系统",
    "intro": "Harly 是一款免费开源的招聘管理系统，由企业在自己的服务器上运行。本文针对 0.7.0 版本（2027年1月1日发布，[代码仓库](https://github.com/Vytral/harly)的最近更新也是这一天）。PromptQuorum 于2027年1月2日阅读了代码仓库、文档和官网，未安装或测试该软件。",
    "metaDescription": "Harly 是可自行托管的免费（MIT）招聘管理系统，AI 可选，支持 Ollama 或自有 API 密钥，评分附引文依据。本文整理安装要求与使用限制。",
    "twitterDescription": "免费的自托管招聘管理系统，AI 可选，评分附带依据。",
    "audience": "希望把候选人数据保存在自有服务器上的小型招聘团队和技术型创始人。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Harly review",
    "targetKeywords": [
      "harly 评测",
      "harly ats",
      "自托管招聘系统",
      "开源 ats",
      "ollama 招聘",
      "harly"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Harly 是需要自行托管的招聘软件：职位、候选人流程、面试和录用通知集中在一个应用中，AI 在您配置服务商之前保持关闭。** **项目自称是面向小团队的公开测试版，请先试用再导入真实数据。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Harly 可以不用 AI 吗？",
        "answer": "按照 README 和文档，可以。未配置服务商时 AI 按钮会隐藏，评分由内置的关键词匹配规则得出。",
        "bullets": [
          "MIT 许可，免费。",
          "可运行在自有 Linux 服务器或托管平台上。",
          "AI 可由 Ollama 或兼容 OpenAI 的服务器提供。",
          "界面支持六种语言。"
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
        "label": "安装 Harly 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 Harly？",
        "anchor": "what-is-harly"
      },
      {
        "label": "如何获取",
        "anchor": "get-it"
      },
      {
        "label": "功能",
        "anchor": "key-features"
      },
      {
        "label": "AI 与候选人数据",
        "anchor": "ai-and-data"
      },
      {
        "label": "竞品与替代方案",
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Harly 是一款自托管招聘管理系统，会显示每个候选人评分背后有多少依据。"
          },
          {
            "type": "plain-terms",
            "text": "团队把它安装在自己的服务器上；AI 模型可协助筛选和起草，决定由人做出。"
          }
        ],
        "items": [
          "最适合：希望把招聘记录保存在自有数据库中的小团队。",
          "评分：每个评分都显示依据覆盖率，对于发布了评分标准的职位，AI 的判断需要引用申请材料原文。",
          "AI：可选，使用自己的 API 密钥或自建模型服务器。",
          "安装：在64位 Linux 主机上用 Docker 运行，需要有人维护服务器。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文依据项目的 README、文档、官网、版本说明和未关闭的 Issue。PromptQuorum 没有运行过 Harly，也未检验其评分质量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Harly 之前",
        "content": "**先确认四点：测试版状态、本地模型设置、升级带来的变化和您的法律义务。**",
        "items": [
          "[README](https://github.com/Vytral/harly)称其为公开测试版，要求在导入真实候选人数据前先测试升级并核对备份。维护者不提供托管服务或 SLA。",
          "localhost 或内网中的模型服务器默认被拦截。服务器设置 `HARLY_ALLOW_LOCAL_LLM=1` 可为 Ollama 和兼容 OpenAI 的端点放行。",
          "0.7.0 版本包含15个数据库迁移，若不改设置，会删除超过90天的 Webhook 投递内容。升级前请阅读[版本说明](https://github.com/Vytral/harly/releases/tag/v0.7.0)。",
          "筛选或排序求职者的软件可能受 GDPR、欧盟《人工智能法》等规定约束，后者把招聘列为高风险用途。以上为一般信息，不构成法律意见。"
        ],
        "note": "阅读日期：2027年1月2日。"
      },
      "overview": {
        "id": "what-is-harly",
        "title": "什么是 Harly？",
        "content": [
          "**Harly 是招聘管理系统（ATS）：汇集求职申请，并跟进候选人从首次接触到签署录用通知的全过程。** 发布方为 [Vytral](https://github.com/Vytral)，其 GitHub 主页称在智利开发开源软件。",
          "[产品官网](https://harly.dev)和 README 面向初创公司、招聘代理机构和技术团队。项目说明它不是薪资或人事信息系统，也不从其他网站抓取候选人数据。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何获取",
        "content": "**在自有服务器上使用命令行工具安装：先运行 `npm install -g @harly/cli`，再运行 `harly init`。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "服务器",
            "说明": "64位 Linux、Docker 24+、Compose 2.20+、Node.js 20.12+"
          },
          {
            "项目": "内存",
            "说明": "最低 2 GB 加 1 GB 交换分区，建议 4 GB"
          },
          {
            "项目": "其他方式",
            "说明": "Render、DigitalOcean、Railway、Fly.io、Cloudflare"
          },
          {
            "项目": "官网",
            "说明": "[harly.dev](https://harly.dev)"
          },
          {
            "项目": "隐私政策",
            "说明": "[harly.dev/privacy](https://harly.dev/privacy)（针对官网）"
          },
          {
            "项目": "文档",
            "说明": "[docs.harly.dev](https://docs.harly.dev)"
          },
          {
            "项目": "源代码",
            "说明": "[GitHub 仓库](https://github.com/Vytral/harly)"
          }
        ],
        "note": "需要终端、域名和基本的服务器管理知识。上述内存仅指 Harly 本身，不含本地 AI 模型。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自项目文档，本文均未实测。**",
        "items": [
          "**招聘流程：** 职位、申请问题、流程阶段、待审队列、面试、录用通知、评分表、人才库和报表。",
          "**候选人端：** 招聘页面生成器、候选人门户，以及与 Google、Microsoft 邮箱同步的共享收件箱。",
          "**评分：** 发布评分标准后，模型逐项判断，Harly 计算分数；有判断的标准权重不足一半时不显示分数。",
          "**文档：** 录用通知模板和内置电子签名。",
          "**迁移：** 可从 JOIN、Workable、Ashby、Lever 以及测试版的 Greenhouse 导入候选人。",
          "**开发者：** REST API、Webhook、自动化，以及供 AI 助手使用的 MCP 服务器。",
          "**语言：** 英语、西班牙语、葡萄牙语（巴西）、德语、法语和荷兰语。"
        ]
      },
      "aiAndData": {
        "id": "ai-and-data",
        "title": "AI 与候选人数据",
        "content": [
          "**AI 服务商由您选择；按 [AI 文档](https://docs.harly.dev/product/ai-features)所述，只有功能启用并实际使用时才会向其发送数据。** 云端可选 OpenAI、Anthropic、Google 等，自有硬件可用 Ollama 或兼容 OpenAI 的服务器。",
          "文档称评分时不会以字段形式发送候选人姓名和所在地，但会发送简历正文和申请回答。工作区的匿名化设置可从发送内容中去除识别信息，文档同时说明了它的局限。",
          "Harly 提供建议而不做决定：按文档所述，任何评估都不会直接淘汰求职者，自动化流程须经人工批准才能拒绝或删除。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "支撑某项判断的引文只说明候选人写了什么，并不证明内容属实。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "竞品与替代方案",
        "content": "**Harly 官网将其与商业化的云端招聘管理系统进行比较。**",
        "items": [
          "**Greenhouse、Lever、Ashby 和 Workable：** Harly 官网分别提供对比页面。适合希望由厂商运维的团队。",
          "**[Reactive Resume](/zh/power-local-llm/reactive-resume-review)：** 面向求职者一侧，同样可自托管的简历制作工具。",
          "**[Resume Matcher](/zh/power-local-llm/resume-matcher-review)：** 也面向求职者，用于按职位描述调整简历。"
        ],
        "note": "PromptQuorum 未对这些产品做对比测试，本站也尚未评测其他面向雇主的 ATS。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "有官方托管的 Harly 云服务吗？",
            "a": "维护者表示不提供。可以用 Render、Railway 等托管平台运行您自己的实例。"
          },
          {
            "q": "本地模型该选哪个？",
            "a": "文档未给出最低要求。简历解析、评分和职位描述生成需要模型支持结构化输出。"
          },
          {
            "q": "可以用 ChatGPT 或 Claude 订阅吗？",
            "a": "不可以。按文档说明，需要服务商的 API 密钥，或通过 OpenRouter 连接。"
          },
          {
            "q": "安装前能试用吗？",
            "a": "项目提供带示例数据的[公开演示](https://demo.harly.dev)。请勿在其中输入真实候选人信息。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Harly 适合有人能运维 Linux 服务器、并希望自己掌控招聘记录和 AI 选择的小团队。在分数旁展示依据是一个实用的设计。它仍是公开测试阶段的新软件，建议先用测试环境和虚构数据起步。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Harly 代码仓库](https://github.com/Vytral/harly)：README、许可证、版本与 Issue，2027年1月2日阅读。",
          "[文档](https://docs.harly.dev)：快速入门、自托管与 AI 功能，2027年1月2日阅读。",
          "[Harly 官网](https://harly.dev)，2027年1月2日阅读。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[Reactive Resume 评测](/zh/power-local-llm/reactive-resume-review)：开源简历制作工具。",
          "[Resume Matcher 评测](/zh/power-local-llm/resume-matcher-review)：让简历匹配职位。",
          "[如何安装 Ollama](/zh/local-llms/how-to-install-ollama)：在自己的电脑上运行模型。",
          "[本地 AI 软件目录](/zh/directory)：完整清单。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "heroImage": "/images/harly-review-hero-ar.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://harly.dev",
    "nugget": {
      "angle": "every candidate score is shown with its evidence coverage, and AI verdicts need a quote",
      "fact": "Harly shows the evidence coverage next to every score; for jobs with published criteria it gives no score when under half of the criteria weight has a verdict.",
      "sourceUrl": "https://docs.harly.dev/product/ai-features",
      "readDate": "2027-01-02"
    },
    "title": "مراجعة Harly: نظام توظيف ذاتي الاستضافة يعرض أدلة التقييم",
    "seoTitle": "مراجعة Harly: نظام توظيف ذاتي الاستضافة يعرض الأدلة",
    "intro": "Harly نظام مجاني ومفتوح المصدر لتتبّع طلبات التوظيف تشغّله الشركة على خادمها. تتناول هذه المراجعة الإصدار 0.7.0 الصادر في 1 يناير 2027، وهو أيضًا تاريخ آخر تحديث في [المستودع](https://github.com/Vytral/harly). قرأت PromptQuorum المستودع والتوثيق والموقع في 2 يناير 2027، ولم تثبّت البرنامج ولم تختبره.",
    "metaDescription": "مراجعة Harly: نظام مجاني (MIT) لتتبّع المتقدمين تستضيفه بنفسك، مع ذكاء اصطناعي اختياري عبر Ollama أو مفتاحك، واقتباسات تدعم كل تقييم وحدوده.",
    "twitterDescription": "نظام مجاني ذاتي الاستضافة لتتبّع المتقدمين، والذكاء الاصطناعي فيه اختياري والتقييمات مدعومة بأدلة.",
    "audience": "فرق التوظيف الصغيرة والمؤسسون التقنيون الذين يريدون بيانات المرشحين على خادم يتحكمون فيه.",
    "readTime": "7 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Harly review",
    "targetKeywords": [
      "مراجعة harly",
      "harly ats",
      "نظام توظيف ذاتي الاستضافة",
      "ats مفتوح المصدر",
      "ats مع ollama",
      "harly"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Harly برنامج توظيف تستضيفه بنفسك: الوظائف ومسارات المرشحين والمقابلات والعروض في تطبيق واحد، ويبقى الذكاء الاصطناعي متوقفًا حتى تضبط مزوّدًا.** **يصف المشروع نفسه بأنه نسخة تجريبية عامة للفرق الصغيرة، فجرّبه قبل إدخال بيانات حقيقية.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن استخدام Harly دون ذكاء اصطناعي؟",
        "answer": "نعم، وفق ملف README والتوثيق. دون مزوّد تختفي أزرار الذكاء الاصطناعي، وتأتي التقييمات من قواعد مدمجة تطابق الكلمات المفتاحية.",
        "bullets": [
          "مجاني بترخيص MIT.",
          "يعمل على خادم Linux لديك أو على منصة مُدارة.",
          "يمكن أن يوفّر Ollama أو خادم متوافق مع OpenAI الذكاء الاصطناعي.",
          "واجهة بست لغات."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "الجواب السريع",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Harly",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Harly؟",
        "anchor": "what-is-harly"
      },
      {
        "label": "الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات",
        "anchor": "key-features"
      },
      {
        "label": "الذكاء الاصطناعي وبيانات المرشحين",
        "anchor": "ai-and-data"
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
        "label": "قراءة ذات صلة",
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
            "text": "Harly نظام ذاتي الاستضافة لتتبّع المتقدمين يوضّح مقدار الأدلة خلف كل تقييم."
          },
          {
            "type": "plain-terms",
            "text": "يثبّت فريقك الأداة على خادمه؛ ويمكن لنموذج ذكاء اصطناعي أن يساعد في الفرز والصياغة، أما القرار فيتخذه إنسان."
          }
        ],
        "items": [
          "أفضل استخدام: فريق صغير يريد حفظ سجلات التوظيف في قاعدة بياناته.",
          "التقييمات: يظهر مع كل منها مدى تغطية الأدلة، وفي الوظائف ذات المعايير المنشورة يحتاج حكم الذكاء الاصطناعي إلى اقتباس من الطلب.",
          "الذكاء الاصطناعي: اختياري، بمفتاحك الخاص أو بخادم نماذج لديك.",
          "الإعداد: Docker على خادم Linux بنظام 64 بت، أي يلزم من يعتني بالخادم."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تستند هذه المراجعة إلى ملف README والتوثيق والموقع وملاحظات الإصدار والمشكلات المفتوحة. لم تشغّل PromptQuorum برنامج Harly ولم تتحقق من جودة تقييماته."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Harly",
        "content": "**تحقّق أولًا من أربعة أمور: الحالة التجريبية، وإعداد النماذج المحلية، وتغييرات الترقية، والتزاماتك القانونية.**",
        "items": [
          "يصف ملف [README](https://github.com/Vytral/harly) البرنامج بأنه نسخة تجريبية عامة، ويطلب اختبار الترقيات والتأكد من النسخ الاحتياطية قبل استيراد بيانات حقيقية. لا يقدّم القائمون عليه خدمة مستضافة ولا اتفاقية مستوى خدمة.",
          "يُحظر افتراضيًا خادم النماذج على localhost أو على شبكة خاصة. ويسمح إعداد الخادم `HARLY_ALLOW_LOCAL_LLM=1` بذلك لـ Ollama والنقاط المتوافقة مع OpenAI.",
          "يتضمن الإصدار 0.7.0 خمس عشرة عملية ترحيل لقاعدة البيانات، ويحذف محتوى تسليمات Webhook الأقدم من 90 يومًا ما لم تغيّر إعدادًا. اقرأ [ملاحظات الإصدار](https://github.com/Vytral/harly/releases/tag/v0.7.0) قبل الترقية.",
          "قد تخضع البرامج التي تفرز المتقدمين أو ترتّبهم لقواعد مثل GDPR وقانون الذكاء الاصطناعي الأوروبي الذي يدرج التوظيف ضمن الاستخدامات عالية المخاطر. هذه معلومات عامة وليست استشارة قانونية."
        ],
        "note": "تمت القراءة في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-harly",
        "title": "ما هو Harly؟",
        "content": [
          "**Harly نظام لتتبّع المتقدمين (ATS): يجمع الطلبات ويرافق المرشح من أول تواصل حتى توقيع العرض.** تنشره [Vytral](https://github.com/Vytral)، ويذكر ملفها على GitHub أنها تبني برمجيات مفتوحة المصدر من تشيلي.",
          "يوجّهه [موقع المنتج](https://harly.dev) وملف README إلى الشركات الناشئة ووكالات التوظيف والفرق التقنية. ويقول المشروع إنه ليس نظام رواتب أو موارد بشرية، وإنه لا يجمع بيانات المرشحين من مواقع أخرى."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول عليه",
        "content": "**على خادمك تثبّت Harly بأداة سطر الأوامر: `npm install -g @harly/cli` ثم `harly init`.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "الخادم",
            "التفاصيل": "Linux 64 بت، Docker 24+، Compose 2.20+، Node.js 20.12+"
          },
          {
            "البند": "الذاكرة",
            "التفاصيل": "2 GB مع 1 GB swap حدًّا أدنى، ويوصى بـ 4 GB"
          },
          {
            "البند": "طرق أخرى",
            "التفاصيل": "Render وDigitalOcean وRailway وFly.io وCloudflare"
          },
          {
            "البند": "الموقع الرسمي",
            "التفاصيل": "[harly.dev](https://harly.dev)"
          },
          {
            "البند": "سياسة الخصوصية",
            "التفاصيل": "[harly.dev/privacy](https://harly.dev/privacy) (تخص الموقع)"
          },
          {
            "البند": "التوثيق",
            "التفاصيل": "[docs.harly.dev](https://docs.harly.dev)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "التفاصيل": "[مستودع GitHub](https://github.com/Vytral/harly)"
          }
        ],
        "note": "يلزم استخدام الطرفية واسم نطاق ومعرفة أساسية بإدارة الخوادم. أرقام الذاكرة تخص Harly وحده ولا تشمل نموذج ذكاء اصطناعي محليًا."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الوظائف مأخوذة من توثيق المشروع، ولم يُختبر أيٌّ منها هنا.**",
        "items": [
          "**التوظيف:** الوظائف وأسئلة التقديم ومراحل المسار وقائمة المراجعة والمقابلات والعروض وبطاقات التقييم ومجموعات المواهب والتقارير.",
          "**المرشحون:** منشئ صفحة التوظيف وبوابة المرشح وصندوق بريد مشترك يتزامن مع Google وMicrosoft.",
          "**التقييم:** عند نشر المعايير يحكم النموذج على كل معيار ويحسب Harly الدرجة، ولا تظهر إذا كان أقل من نصف وزن المعايير له حكم.",
          "**المستندات:** قوالب للعروض وتوقيع إلكتروني مدمج.",
          "**الانتقال:** استيراد المرشحين من JOIN وWorkable وAshby وLever، ومن Greenhouse بنسخة تجريبية.",
          "**للمطورين:** واجهة REST API وWebhooks وأتمتة وخادم MCP لمساعدي الذكاء الاصطناعي.",
          "**اللغات:** الإنجليزية والإسبانية والبرتغالية (البرازيل) والألمانية والفرنسية والهولندية."
        ]
      },
      "aiAndData": {
        "id": "ai-and-data",
        "title": "الذكاء الاصطناعي وبيانات المرشحين",
        "content": [
          "**أنت تختار مزوّد الذكاء الاصطناعي، ووفق [توثيق الذكاء الاصطناعي](https://docs.harly.dev/product/ai-features) لا يُرسل إليه شيء قبل تفعيل ميزة واستخدامها.** من الخيارات المستضافة OpenAI وAnthropic وGoogle، ويغطي Ollama والخوادم المتوافقة مع OpenAI العتاد الخاص بك.",
          "يذكر التوثيق أن اسم المرشح وموقعه لا يُرسلان كحقول عند التقييم، بينما يُرسل نص السيرة الذاتية وإجابات الطلب. ويزيل إعداد إخفاء الهوية البيانات المعرِّفة من المحتوى المرسل، مع حدود يوضحها التوثيق.",
          "يقدّم Harly المشورة ولا يقرّر: وفق التوثيق لا يرفض أي تقييم أحدًا، ولا يمكن للأتمتة أن ترفض أو تمحو إلا بعد موافقة شخص."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "الاقتباس الداعم لحكم ما يبيّن ما كتبه المرشح، ولا يثبت صحته."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "المنافسون والبدائل",
        "content": "**يقارن موقع Harly البرنامج بأنظمة تتبّع المتقدمين التجارية المستضافة.**",
        "items": [
          "**Greenhouse وLever وAshby وWorkable:** ينشر موقع Harly صفحة مقارنة مع كل منها. وهي تناسب الفرق التي تفضّل أن يتولى المزوّد التشغيل.",
          "**[Reactive Resume](/ar/power-local-llm/reactive-resume-review):** لجانب المتقدم، أداة لإنشاء السيرة الذاتية يمكن استضافتها ذاتيًا أيضًا.",
          "**[Resume Matcher](/ar/power-local-llm/resume-matcher-review):** للمتقدمين أيضًا، لتكييف السيرة الذاتية مع وصف الوظيفة."
        ],
        "note": "لم تقارن PromptQuorum هذه المنتجات باختبارات، ولم تراجع هنا بعد نظام ATS آخر لأصحاب العمل."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل توجد سحابة Harly مستضافة؟",
            "a": "يقول القائمون على المشروع إنهم لا يقدّمونها. ويمكن لمنصات مُدارة مثل Render أو Railway تشغيل نسختك."
          },
          {
            "q": "أي نموذج محلي أستخدم؟",
            "a": "لا يحدد التوثيق حدًّا أدنى. يجب أن ينتج النموذج مخرجات منظَّمة لتحليل السيرة والتقييم وكتابة الوظائف."
          },
          {
            "q": "هل أستطيع استخدام اشتراك ChatGPT أو Claude؟",
            "a": "لا. وفق التوثيق تحتاج إلى مفتاح API من مزوّد أو اتصال عبر OpenRouter."
          },
          {
            "q": "هل يمكن تجربته قبل التثبيت؟",
            "a": "يشغّل المشروع [عرضًا تجريبيًا عامًا](https://demo.harly.dev) ببيانات وهمية. لا تُدخل فيه بيانات مرشحين حقيقية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Harly فريقًا صغيرًا فيه من يستطيع إدارة خادم Linux ويريد التحكم في سجلات التوظيف وفي اختيار الذكاء الاصطناعي. وعرض الأدلة بجوار كل درجة فكرة تصميم مفيدة. هو برنامج حديث في مرحلة تجريبية عامة، فابدأ بتثبيت تجريبي وبيانات وهمية."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[مستودع Harly](https://github.com/Vytral/harly): ملف README والترخيص والإصدارات والمشكلات، قُرئت في 2 يناير 2027.",
          "[التوثيق](https://docs.harly.dev): البدء السريع والاستضافة الذاتية وميزات الذكاء الاصطناعي، قُرئ في 2 يناير 2027.",
          "[موقع Harly](https://harly.dev)، قُرئ في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءة ذات صلة",
        "items": [
          "[مراجعة Reactive Resume](/ar/power-local-llm/reactive-resume-review): منشئ سير ذاتية مفتوح المصدر.",
          "[مراجعة Resume Matcher](/ar/power-local-llm/resume-matcher-review): ملاءمة السيرة مع الوظيفة.",
          "[كيفية تثبيت Ollama](/ar/local-llms/how-to-install-ollama): شغّل نموذجًا على جهازك.",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "heroImage": "/images/harly-review-hero-ko.webp",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Productivity & Knowledge Tools",
    "originalSource": "https://harly.dev",
    "nugget": {
      "angle": "every candidate score is shown with its evidence coverage, and AI verdicts need a quote",
      "fact": "Harly shows the evidence coverage next to every score; for jobs with published criteria it gives no score when under half of the criteria weight has a verdict.",
      "sourceUrl": "https://docs.harly.dev/product/ai-features",
      "readDate": "2027-01-02"
    },
    "title": "Harly 리뷰: 점수마다 근거를 보여주는 셀프 호스팅 채용 관리",
    "seoTitle": "Harly 리뷰: 근거를 보여주는 셀프 호스팅 채용 관리",
    "intro": "Harly는 회사가 자체 서버에서 운영하는 무료 오픈소스 채용 관리 시스템입니다. 이 글은 2027년 1월 1일에 출시된 0.7.0 버전을 다루며, [저장소](https://github.com/Vytral/harly)의 최근 업데이트도 같은 날입니다. PromptQuorum은 2027년 1월 2일에 저장소, 문서, 웹사이트를 읽었으며 설치하거나 시험하지는 않았습니다.",
    "metaDescription": "Harly는 직접 호스팅하는 무료(MIT) 채용 관리 시스템입니다. Ollama나 자체 API 키로 쓰는 선택형 AI, 점수를 뒷받침하는 인용, 설치 조건과 한계를 정리합니다.",
    "twitterDescription": "직접 호스팅하는 무료 채용 관리. AI는 선택 사항이며 점수에는 근거가 붙습니다.",
    "audience": "지원자 데이터를 직접 관리하는 서버에 두려는 소규모 채용팀과 기술 창업자.",
    "readTime": "7분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Harly review",
    "targetKeywords": [
      "harly 리뷰",
      "harly ats",
      "셀프 호스팅 채용 관리",
      "오픈소스 ats",
      "ollama 채용",
      "harly"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Harly는 직접 호스팅하는 채용 소프트웨어입니다. 공고, 지원자 파이프라인, 면접, 채용 제안을 한 앱에서 다루며, 제공업체를 설정하기 전까지 AI는 꺼져 있습니다.** **프로젝트는 스스로를 소규모 팀을 위한 공개 베타라고 밝히므로, 실제 데이터를 넣기 전에 먼저 시험하십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "AI 없이 Harly를 쓸 수 있습니까?",
        "answer": "README와 문서에 따르면 가능합니다. 제공업체가 없으면 AI 버튼이 숨겨지고, 점수는 키워드를 대조하는 내장 규칙으로 계산됩니다.",
        "bullets": [
          "MIT 라이선스로 무료입니다.",
          "자체 Linux 서버나 관리형 플랫폼에서 실행됩니다.",
          "Ollama 또는 OpenAI 호환 서버로 AI를 제공할 수 있습니다.",
          "화면은 6개 언어를 지원합니다."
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
        "label": "Harly 설치 전 확인 사항",
        "anchor": "before-you-install"
      },
      {
        "label": "Harly란 무엇입니까",
        "anchor": "what-is-harly"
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
        "label": "AI와 지원자 데이터",
        "anchor": "ai-and-data"
      },
      {
        "label": "경쟁 제품과 대안",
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
        "label": "함께 읽기",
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
            "text": "Harly는 지원자 점수마다 근거가 얼마나 있는지 보여주는 셀프 호스팅 채용 관리 시스템입니다."
          },
          {
            "type": "plain-terms",
            "text": "팀이 자체 서버에 설치하는 채용 도구입니다. AI 모델이 서류 검토와 문안 작성을 도울 수 있고, 결정은 사람이 내립니다."
          }
        ],
        "items": [
          "적합한 용도: 채용 기록을 자체 데이터베이스에 두려는 소규모 팀.",
          "점수: 근거 반영 비율이 함께 표시되며, 평가 기준을 게시한 공고에서는 AI 판정에 지원서 인용이 필요합니다.",
          "AI: 선택 사항이며, 자체 API 키나 직접 운영하는 모델 서버를 씁니다.",
          "설치: 64비트 Linux에서 Docker로 실행하므로 서버를 관리할 사람이 필요합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 프로젝트의 README, 문서, 웹사이트, 릴리스 노트, 열린 이슈를 바탕으로 합니다. PromptQuorum은 Harly를 실행하지 않았고 점수의 품질도 확인하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Harly 설치 전 확인 사항",
        "content": "**먼저 베타 상태, 로컬 모델 설정, 업그레이드 변경 사항, 법적 의무의 네 가지를 확인하십시오.**",
        "items": [
          "[README](https://github.com/Vytral/harly)는 공개 베타라고 밝히며, 실제 지원자 데이터를 가져오기 전에 업그레이드를 시험하고 백업을 확인하라고 요청합니다. 관리자는 호스팅 서비스나 SLA를 제공하지 않습니다.",
          "localhost나 사설망의 모델 서버는 기본적으로 차단됩니다. 서버 설정 `HARLY_ALLOW_LOCAL_LLM=1`을 켜면 Ollama와 OpenAI 호환 엔드포인트에 한해 허용됩니다.",
          "0.7.0 버전에는 데이터베이스 마이그레이션 15건이 있으며, 설정을 바꾸지 않으면 90일이 지난 Webhook 전송 본문을 삭제합니다. 업그레이드 전에 [릴리스 노트](https://github.com/Vytral/harly/releases/tag/v0.7.0)를 읽으십시오.",
          "지원자를 선별하거나 순위를 매기는 소프트웨어는 개인정보 보호법, GDPR, EU AI Act 등의 적용을 받을 수 있으며, EU AI Act는 채용을 고위험 용도로 분류합니다. 일반적인 정보이며 법률 자문이 아닙니다."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-harly",
        "title": "Harly란 무엇입니까",
        "content": [
          "**Harly는 지원서를 모으고 첫 접촉부터 서명된 채용 제안까지 지원자를 관리하는 채용 관리 시스템(ATS)입니다.** 배포처는 [Vytral](https://github.com/Vytral)이며, GitHub 프로필에 칠레에서 오픈소스 소프트웨어를 만든다고 적혀 있습니다.",
          "[제품 사이트](https://harly.dev)와 README는 스타트업, 채용 대행사, 기술팀을 대상으로 합니다. 프로젝트는 급여나 인사 정보 시스템이 아니며 다른 웹사이트에서 지원자 데이터를 수집하지 않는다고 설명합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**자체 서버에는 명령줄 도구로 설치합니다. `npm install -g @harly/cli` 실행 후 `harly init`을 실행하십시오.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "서버",
            "내용": "64비트 Linux, Docker 24+, Compose 2.20+, Node.js 20.12+"
          },
          {
            "항목": "메모리",
            "내용": "최소 2 GB와 스왑 1 GB, 권장 4 GB"
          },
          {
            "항목": "다른 방법",
            "내용": "Render, DigitalOcean, Railway, Fly.io, Cloudflare"
          },
          {
            "항목": "공식 웹사이트",
            "내용": "[harly.dev](https://harly.dev)"
          },
          {
            "항목": "개인정보처리방침",
            "내용": "[harly.dev/privacy](https://harly.dev/privacy) (웹사이트 대상)"
          },
          {
            "항목": "문서",
            "내용": "[docs.harly.dev](https://docs.harly.dev)"
          },
          {
            "항목": "소스 코드",
            "내용": "[GitHub 저장소](https://github.com/Vytral/harly)"
          }
        ],
        "note": "터미널, 도메인 이름, 기본적인 서버 관리 지식이 필요합니다. 메모리 수치는 Harly 자체에 해당하며 로컬 AI 모델은 포함하지 않습니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**아래 기능은 프로젝트 문서에 근거한 것이며 여기서 시험하지는 않았습니다.**",
        "items": [
          "**채용 업무:** 공고, 지원 질문, 전형 단계, 검토 대기열, 면접, 채용 제안, 평가표, 인재 풀, 보고서.",
          "**지원자:** 채용 페이지 제작기, 지원자 포털, Google 및 Microsoft 메일과 동기화하는 공유 받은편지함.",
          "**평가:** 기준을 게시하면 모델이 기준별로 판정하고 Harly가 점수를 계산하며, 판정된 기준의 가중치가 절반 미만이면 점수를 표시하지 않습니다.",
          "**문서:** 제안서 템플릿과 내장 전자서명.",
          "**이전:** JOIN, Workable, Ashby, Lever, 그리고 베타인 Greenhouse에서 지원자를 가져옵니다.",
          "**개발자:** REST API, Webhook, 자동화, AI 어시스턴트용 MCP 서버.",
          "**언어:** 영어, 스페인어, 포르투갈어(브라질), 독일어, 프랑스어, 네덜란드어."
        ]
      },
      "aiAndData": {
        "id": "ai-and-data",
        "title": "AI와 지원자 데이터",
        "content": [
          "**AI 제공업체는 직접 고르며, [AI 문서](https://docs.harly.dev/product/ai-features)에 따르면 기능을 켜고 사용하기 전에는 아무것도 전송되지 않습니다.** 클라우드는 OpenAI, Anthropic, Google 등이 있고, 자체 장비에는 Ollama나 OpenAI 호환 서버를 씁니다.",
          "문서에 따르면 평가 시 지원자의 이름과 거주지는 항목으로 보내지 않지만 이력서 본문과 지원 답변은 전송됩니다. 작업 공간의 익명화 설정은 전송 내용에서 식별 정보를 제거하며, 한계도 문서에 설명되어 있습니다.",
          "Harly는 조언할 뿐 결정하지 않습니다. 문서에 따르면 어떤 평가도 지원자를 탈락시키지 않으며, 자동화는 사람이 승인해야만 거절하거나 삭제할 수 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "판정을 뒷받침하는 인용은 지원자가 쓴 내용을 보여줄 뿐 사실임을 증명하지는 않습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "경쟁 제품과 대안",
        "content": "**Harly 웹사이트는 이 제품을 상용 클라우드형 채용 관리 시스템과 비교합니다.**",
        "items": [
          "**Greenhouse, Lever, Ashby, Workable:** Harly 웹사이트에 각각의 비교 페이지가 있습니다. 운영을 업체에 맡기려는 팀에 맞습니다.",
          "**[Reactive Resume](/ko/power-local-llm/reactive-resume-review):** 지원자 쪽 도구로, 셀프 호스팅도 가능한 이력서 작성기입니다.",
          "**[Resume Matcher](/ko/power-local-llm/resume-matcher-review):** 역시 지원자용으로, 이력서를 공고에 맞춰 줍니다."
        ],
        "note": "PromptQuorum은 이 제품들을 시험으로 비교하지 않았으며, 고용주용 다른 ATS는 아직 다루지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Harly 호스팅 클라우드가 있습니까?",
            "a": "관리자는 제공하지 않는다고 밝힙니다. Render나 Railway 같은 관리형 플랫폼에서 직접 인스턴스를 운영할 수 있습니다."
          },
          {
            "q": "어떤 로컬 모델을 써야 합니까?",
            "a": "문서에 최소 사양은 없습니다. 이력서 분석, 평가, 공고 작성에는 구조화된 출력을 지원하는 모델이 필요합니다."
          },
          {
            "q": "ChatGPT나 Claude 구독을 쓸 수 있습니까?",
            "a": "쓸 수 없습니다. 문서에 따르면 제공업체의 API 키나 OpenRouter 연결이 필요합니다."
          },
          {
            "q": "설치 전에 체험할 수 있습니까?",
            "a": "예시 데이터가 담긴 [공개 데모](https://demo.harly.dev)가 있습니다. 실제 지원자 정보는 입력하지 마십시오."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Harly는 Linux 서버를 운영할 사람이 있고 채용 기록과 AI 선택을 직접 관리하려는 소규모 팀에 맞습니다. 점수 옆에 근거를 보여주는 설계는 유용합니다. 공개 베타 단계의 신생 소프트웨어이므로 시험 설치와 가상 데이터로 시작하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Harly 저장소](https://github.com/Vytral/harly): README, 라이선스, 릴리스, 이슈. 2027년 1월 2일 확인.",
          "[문서](https://docs.harly.dev): 빠른 시작, 셀프 호스팅, AI 기능. 2027년 1월 2일 확인.",
          "[Harly 웹사이트](https://harly.dev). 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Reactive Resume 리뷰](/ko/power-local-llm/reactive-resume-review): 오픈소스 이력서 작성 도구.",
          "[Resume Matcher 리뷰](/ko/power-local-llm/resume-matcher-review): 이력서를 공고에 맞추기.",
          "[Ollama 설치 방법](/ko/local-llms/how-to-install-ollama): 내 컴퓨터에서 모델 실행하기.",
          "[로컬 AI 소프트웨어 디렉터리](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
