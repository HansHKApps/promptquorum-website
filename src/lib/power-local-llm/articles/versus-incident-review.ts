// Versus Incident Review (versus-incident). Sources read 2027-01-02, no hands-on testing. See docs/name-search-facts/versus-incident.md.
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://versusincident.com",
    "nugget": {
      "angle": "incident detection that works without an AI key, with a local model option",
      "fact": "Versus Incident raises incidents for new or spiking log patterns without any AI key; an AI provider, including Ollama, is only used to write the analysis.",
      "sourceUrl": "https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/versus-incident-review-hero-en.webp",
    "title": "Versus Incident Review: Self-Hosted AI SRE Agent",
    "seoTitle": "Versus Incident Review: Self-Hosted AI SRE Agent",
    "intro": "Versus Incident is an open-source, self-hosted tool that watches logs and Kubernetes clusters, raises incidents and sends them to your chat and on-call channels. The latest release is [1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39), dated 26 December 2026, and the code was last updated on 27 December 2026. This review rests on the [repository](https://github.com/VersusControl/versus-incident) and the project’s documentation, read on 2 January 2027; PromptQuorum has not installed or tested it.",
    "metaDescription": "Versus Incident review: self-hosted agent that detects new log errors, watches Kubernetes and sends alerts. AI is optional and can run via Ollama.",
    "twitterDescription": "Versus Incident: self-hosted incident detection with optional AI, MIT.",
    "audience": "DevOps and SRE teams.",
    "readTime": "5 min read",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Versus Incident Review",
    "targetKeywords": [
      "Versus Incident review",
      "AI SRE agent",
      "self-hosted incident management",
      "log anomaly detection",
      "Versus Incident Ollama",
      "open source on-call alerting"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Versus Incident learns what normal logs look like and reports what is new or spiking.** **It raises those incidents even without an AI key.**",
    "quickAnswerTop": {
      "en": {
        "question": "Does Versus Incident work with a local model?",
        "answer": "Yes: its configuration lists Ollama as a provider and also accepts an OpenAI-compatible address, although the default provider is OpenAI.",
        "bullets": [
          "Alerts to Slack, Teams, Telegram, Viber, email and Lark.",
          "Read-only view of Kubernetes health and changes.",
          "Takes webhooks from Alertmanager, Grafana, Sentry and others.",
          "Escalation through PagerDuty, ServiceNow and similar services."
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
        "label": "Before You Install Versus Incident",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is Versus Incident?",
        "anchor": "what-is-versus-incident"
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
            "text": "Versus Incident is a self-hosted service that detects problems and delivers them to the people on duty."
          },
          {
            "type": "plain-terms",
            "text": "It notices unusual errors and messages your team about them."
          }
        ],
        "items": [
          "Licence: MIT, with a separate Enterprise tier.",
          "AI: switched off by default and optional.",
          "Modes: training, shadow and detect, so you can watch before alerting.",
          "Enterprise tier adds metrics and traces sources, single sign-on and high availability."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the repository, configuration file and documentation. Nothing was installed or measured."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Versus Incident",
        "content": "**Check what it can read and which model receives data.**",
        "items": [
          "Access: the [Kubernetes guide](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md) says the read-only identity can also read ConfigMaps, Pod environment values and logs across the cluster.",
          "Default model: the [configuration](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml) sets OpenAI as provider; set Ollama or your own address to keep analysis local.",
          "Redaction: on by default, but IP addresses are only masked if you turn that on, according to the [redaction page](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md).",
          "Webhooks: configure the optional token for senders before exposing the service.",
          "Enterprise: check whether the sources you need are in the free edition."
        ],
        "note": "Read on 2 January 2027."
      },
      "overview": {
        "id": "what-is-versus-incident",
        "title": "What Is Versus Incident?",
        "content": [
          "**Versus finds problems in three ways.** It watches a Kubernetes cluster, learns log patterns, and accepts alerts sent by your existing tools.",
          "Without AI, an incident carries sample lines and generic checks; with it, a written summary and suggested next steps."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": "**Kubernetes users can install with one command.**",
        "columns": [
          "Item",
          "Details"
        ],
        "rows": [
          {
            "Item": "Kubernetes",
            "Details": "`helm install` or one `kubectl apply`"
          },
          {
            "Item": "Docker",
            "Details": "Image and Compose example"
          },
          {
            "Item": "Model",
            "Details": "Optional: Ollama or a hosted API"
          },
          {
            "Item": "Downloads",
            "Details": "[release 1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39)"
          },
          {
            "Item": "Website",
            "Details": "[versusincident.com](https://versusincident.com)"
          },
          {
            "Item": "Source code",
            "Details": "[VersusControl/versus-incident](https://github.com/VersusControl/versus-incident)"
          }
        ],
        "note": "Chart: `oci://ghcr.io/versuscontrol/charts/versus-incident`; Option B needs Helm 3.8 or newer."
      },
      "features": {
        "id": "key-features",
        "title": "Features",
        "content": "**These functions come from the maker’s description; none has been tested here.**",
        "items": [
          "**Pattern catalog:** learns recurring log lines and flags new ones and spikes.",
          "**Issue timeline:** links broken workloads to changes and crashes.",
          "**Templates:** your own message texts for each channel.",
          "**Chat:** ask about your systems; answers cite read-only evidence.",
          "**Storage:** local files or PostgreSQL."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**The service and its data run on your infrastructure; alerts go to the channels you configure.** With AI enabled, redacted log samples go to the chosen provider.",
          "We found no statement about product telemetry in the material read."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not inspected network traffic or audited the code."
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
            "App": "[HolmesGPT](/power-local-llm/holmesgpt-review)",
            "Platforms": "macOS, Linux, Windows",
            "Price / license": "Free, Apache 2.0",
            "Key difference": "Investigates incidents on request or alert"
          },
          {
            "App": "[kagent](/power-local-llm/kagent-review)",
            "Platforms": "macOS, Linux, Windows",
            "Price / license": "Free, Apache 2.0",
            "Key difference": "Framework to build your own agents"
          }
        ],
        "note": "Versus is the choice when detection and alert delivery matter most. These tools were not tested against each other."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Versus Incident free?",
            "a": "The MIT edition is; Enterprise features need a licence."
          },
          {
            "q": "Do I need an AI key?",
            "a": "No, detection and alerting work without one."
          },
          {
            "q": "Does it change my cluster?",
            "a": "The maker says the Kubernetes view never changes anything."
          },
          {
            "q": "Can it try detection without sending alerts?",
            "a": "Yes, shadow mode only logs what it would have sent."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Versus Incident suits operations teams that want alerting on their own servers with AI as an optional extra. Review the cluster permissions and choose the model provider before switching analysis on."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Repository and README](https://github.com/VersusControl/versus-incident), read 2 January 2027.",
          "[Release page](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39), read 2 January 2027.",
          "[Redaction documentation](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md), read 2 January 2027.",
          "[Documentation](https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md), read 2 January 2027.",
          "[Kubernetes quickstart](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md), read 2 January 2027.",
          "[Compose file](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml), read 2 January 2027.",
          "[Official site](https://versusincident.com), read 2 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[HolmesGPT Review](/power-local-llm/holmesgpt-review)",
          "[kagent Review](/power-local-llm/kagent-review)",
          "[Local AI Software Directory](/directory): the full catalogue."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "Versus Incident Review: Self-Hosted AI SRE Agent",
      "description": "Versus Incident review: self-hosted agent that detects new log errors, watches Kubernetes and sends alerts. AI is optional and can run via Ollama.",
      "url": "https://www.promptquorum.com/power-local-llm/versus-incident-review",
      "inLanguage": "en",
      "datePublished": "2027-01-02",
      "dateModified": "2027-01-02",
      "author": authorPerson(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Advanced",
      "audience": {
        "@type": "Audience",
        "audienceType": "DevOps and SRE teams."
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "Versus Incident"
        },
        {
          "@type": "Thing",
          "name": "Site reliability engineering"
        },
        {
          "@type": "Thing",
          "name": "Incident management"
        },
        {
          "@type": "Thing",
          "name": "AI agents"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/versus-incident-review"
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
          "name": "Versus Incident Review",
          "item": "https://www.promptquorum.com/power-local-llm/versus-incident-review"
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://versusincident.com",
    "nugget": {
      "angle": "incident detection that works without an AI key, with a local model option",
      "fact": "Versus Incident raises incidents for new or spiking log patterns without any AI key; an AI provider, including Ollama, is only used to write the analysis.",
      "sourceUrl": "https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/versus-incident-review-hero-de.webp",
    "title": "Versus Incident Test: selbst gehosteter KI-SRE-Agent",
    "seoTitle": "Versus Incident Test: selbst gehosteter SRE-Agent",
    "intro": "Versus Incident ist ein selbst gehostetes Open-Source-Werkzeug, das Logs und Kubernetes-Cluster beobachtet, Vorfälle meldet und an Chat- und Bereitschaftskanäle schickt. Die neueste Version ist [1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39) vom 26. Dezember 2026, der Code wurde zuletzt am 27. Dezember 2026 geändert. Grundlage sind das [Repository](https://github.com/VersusControl/versus-incident) und die Projektdokumentation, gelesen am 2. Januar 2027; PromptQuorum hat die Software weder installiert noch getestet.",
    "metaDescription": "Versus Incident im Überblick: selbst gehosteter Agent, der neue Log-Fehler erkennt, Kubernetes beobachtet und alarmiert. KI optional, auch per Ollama.",
    "twitterDescription": "Versus Incident: selbst gehostete Vorfallerkennung, KI optional.",
    "audience": "DevOps- und SRE-Teams.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Versus Incident im Test-Überblick",
    "targetKeywords": [
      "Versus Incident Test",
      "KI SRE Agent",
      "Incident Management selbst hosten",
      "Log Anomalie Erkennung",
      "Versus Incident Ollama",
      "On-Call Alarmierung Open Source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Versus Incident lernt, wie normale Logs aussehen, und meldet Neues und Ausschläge.** **Diese Vorfälle entstehen auch ohne KI-Schlüssel.**",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert Versus Incident mit einem lokalen Modell?",
        "answer": "Ja: Die Konfiguration nennt Ollama als Anbieter und akzeptiert auch eine OpenAI-kompatible Adresse; Standard ist allerdings OpenAI.",
        "bullets": [
          "Alarme an Slack, Teams, Telegram, Viber, E-Mail und Lark.",
          "Nur-Lese-Ansicht von Zustand und Änderungen in Kubernetes.",
          "Nimmt Webhooks von Alertmanager, Grafana, Sentry und anderen an.",
          "Eskalation über PagerDuty, ServiceNow und ähnliche Dienste."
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
        "label": "Vor der Installation von Versus Incident",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist Versus Incident?",
        "anchor": "what-is-versus-incident"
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
        "label": "Wettbewerber und Alternativen",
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
            "text": "Versus Incident ist ein selbst gehosteter Dienst, der Probleme erkennt und an die Bereitschaft weitergibt."
          },
          {
            "type": "plain-terms",
            "text": "Er bemerkt ungewöhnliche Fehler und benachrichtigt Ihr Team."
          }
        ],
        "items": [
          "Lizenz: MIT, daneben eine Enterprise-Stufe.",
          "KI: standardmäßig aus und optional.",
          "Modi: Training, Shadow und Detect, also erst beobachten, dann alarmieren.",
          "Die Enterprise-Stufe ergänzt Metriken und Traces, Single Sign-on und Hochverfügbarkeit."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage: Repository, Konfigurationsdatei und Dokumentation. Nichts wurde installiert oder gemessen."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von Versus Incident",
        "content": "**Prüfen Sie Leserechte und welches Modell Daten erhält.**",
        "items": [
          "Zugriff: Laut [Kubernetes-Anleitung](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md) kann die Nur-Lese-Identität auch ConfigMaps, Umgebungswerte von Pods und Logs im ganzen Cluster lesen.",
          "Standardmodell: Die [Konfiguration](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml) setzt OpenAI; stellen Sie Ollama oder eine eigene Adresse ein, damit die Analyse lokal bleibt.",
          "Schwärzung: standardmäßig an, IP-Adressen werden laut [Dokumentation](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md) aber nur nach Aktivierung maskiert.",
          "Webhooks: Richten Sie das optionale Absender-Token ein, bevor der Dienst erreichbar ist.",
          "Enterprise: Prüfen Sie, ob Ihre Datenquellen in der freien Edition enthalten sind."
        ],
        "note": "Gelesen am 2. Januar 2027."
      },
      "overview": {
        "id": "what-is-versus-incident",
        "title": "Was ist Versus Incident?",
        "content": [
          "**Versus findet Probleme auf drei Wegen.** Es beobachtet einen Kubernetes-Cluster, lernt Log-Muster und nimmt Alarme vorhandener Werkzeuge an.",
          "Ohne KI enthält ein Vorfall Beispielzeilen und allgemeine Prüfschritte, mit KI eine Zusammenfassung und Vorschläge."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug",
        "content": "**Unter Kubernetes reicht ein Befehl.**",
        "columns": [
          "Punkt",
          "Details"
        ],
        "rows": [
          {
            "Punkt": "Kubernetes",
            "Details": "`helm install` oder ein `kubectl apply`"
          },
          {
            "Punkt": "Docker",
            "Details": "Image und Compose-Beispiel"
          },
          {
            "Punkt": "Modell",
            "Details": "Optional: Ollama oder gehostete API"
          },
          {
            "Punkt": "Downloads",
            "Details": "[Release 1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39)"
          },
          {
            "Punkt": "Website",
            "Details": "[versusincident.com](https://versusincident.com)"
          },
          {
            "Punkt": "Quellcode",
            "Details": "[VersusControl/versus-incident](https://github.com/VersusControl/versus-incident)"
          }
        ],
        "note": "Chart: `oci://ghcr.io/versuscontrol/charts/versus-incident`; der Helm-Weg braucht Helm 3.8 oder neuer."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen",
        "content": "**Diese Funktionen stammen aus der Herstellerbeschreibung; keine wurde hier getestet.**",
        "items": [
          "**Musterkatalog:** lernt wiederkehrende Logzeilen und markiert neue sowie Ausschläge.",
          "**Zeitleiste:** verknüpft defekte Workloads mit Änderungen und Abstürzen.",
          "**Vorlagen:** eigene Nachrichtentexte je Kanal.",
          "**Chat:** Fragen zu den Systemen, Antworten mit Nur-Lese-Belegen.",
          "**Speicher:** lokale Dateien oder PostgreSQL."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Dienst und Daten laufen auf Ihrer Infrastruktur; Alarme gehen an die eingerichteten Kanäle.** Bei aktivierter KI gehen geschwärzte Log-Beispiele an den gewählten Anbieter.",
          "Im gelesenen Material fanden wir keine Aussage zu Produkttelemetrie."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat weder den Netzwerkverkehr noch den Code geprüft."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "[HolmesGPT](/de/power-local-llm/holmesgpt-review)",
            "Plattformen": "macOS, Linux, Windows",
            "Preis / Lizenz": "Kostenlos, Apache 2.0",
            "Hauptunterschied": "Untersucht Vorfälle auf Anfrage oder Alarm"
          },
          {
            "App": "[kagent](/de/power-local-llm/kagent-review)",
            "Plattformen": "macOS, Linux, Windows",
            "Preis / Lizenz": "Kostenlos, Apache 2.0",
            "Hauptunterschied": "Framework für eigene Agenten"
          }
        ],
        "note": "Versus passt, wenn Erkennung und Alarmzustellung zählen. Die Werkzeuge wurden nicht gegeneinander getestet."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Versus Incident kostenlos?",
            "a": "Die MIT-Edition ja; Enterprise-Funktionen brauchen eine Lizenz."
          },
          {
            "q": "Brauche ich einen KI-Schlüssel?",
            "a": "Nein, Erkennung und Alarmierung laufen ohne."
          },
          {
            "q": "Verändert es meinen Cluster?",
            "a": "Laut Hersteller ändert die Kubernetes-Ansicht nie etwas."
          },
          {
            "q": "Kann man Erkennung ohne Alarme ausprobieren?",
            "a": "Ja, der Shadow-Modus protokolliert nur, was gesendet würde."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "Versus Incident eignet sich für Betriebsteams, die Alarmierung auf eigenen Servern mit optionaler KI wollen. Prüfen Sie die Clusterrechte und wählen Sie den Modellanbieter, bevor Sie die Analyse einschalten."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Repository und README](https://github.com/VersusControl/versus-incident), gelesen am 2. Januar 2027.",
          "[Release-Seite](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39), gelesen am 2. Januar 2027.",
          "[Dokumentation zur Schwärzung](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md), gelesen am 2. Januar 2027.",
          "[Dokumentation](https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md), gelesen am 2. Januar 2027.",
          "[Kubernetes-Schnellstart](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md), gelesen am 2. Januar 2027.",
          "[Compose-Datei](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml), gelesen am 2. Januar 2027.",
          "[Offizielle Website](https://versusincident.com), gelesen am 2. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[HolmesGPT im Test-Überblick](/de/power-local-llm/holmesgpt-review)",
          "[kagent im Test-Überblick](/de/power-local-llm/kagent-review)",
          "[Verzeichnis lokaler KI-Software](/de/directory): der gesamte Katalog."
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://versusincident.com",
    "nugget": {
      "angle": "incident detection that works without an AI key, with a local model option",
      "fact": "Versus Incident raises incidents for new or spiking log patterns without any AI key; an AI provider, including Ollama, is only used to write the analysis.",
      "sourceUrl": "https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/versus-incident-review-hero-fr.webp",
    "title": "Versus Incident : agent SRE à IA auto-hébergé",
    "seoTitle": "Versus Incident : un agent SRE à IA auto-hébergé",
    "intro": "Versus Incident est un outil open source auto-hébergé qui surveille des logs et des clusters Kubernetes, ouvre des incidents et les envoie vers vos canaux de messagerie et d’astreinte. La dernière version est la [1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39) du 26 décembre 2026, et le code a été mis à jour le 27 décembre 2026. Cette présentation s’appuie sur le [dépôt](https://github.com/VersusControl/versus-incident) et la documentation du projet, consultés le 2 janvier 2027 ; PromptQuorum ne l’a ni installé ni testé.",
    "metaDescription": "Versus Incident : agent auto-hébergé qui repère les nouvelles erreurs dans les logs, surveille Kubernetes et alerte. IA en option, y compris via Ollama.",
    "twitterDescription": "Versus Incident : détection d’incidents auto-hébergée, IA facultative.",
    "audience": "Équipes DevOps et SRE.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Présentation de Versus Incident",
    "targetKeywords": [
      "Versus Incident avis",
      "agent SRE IA",
      "gestion d’incidents auto-hébergée",
      "détection d’anomalies de logs",
      "Versus Incident Ollama",
      "alertes d’astreinte open source"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Versus Incident apprend à quoi ressemblent des logs normaux et signale les nouveautés et les pics.** **Ces incidents sont créés même sans clé d’IA.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Versus Incident fonctionne-t-il avec un modèle local ?",
        "answer": "Oui : la configuration cite Ollama parmi les fournisseurs et accepte une adresse compatible OpenAI ; le fournisseur par défaut reste OpenAI.",
        "bullets": [
          "Alertes vers Slack, Teams, Telegram, Viber, e-mail et Lark.",
          "Vue en lecture seule de l’état et des changements Kubernetes.",
          "Reçoit les webhooks d’Alertmanager, Grafana, Sentry et autres.",
          "Escalade via PagerDuty, ServiceNow et services similaires."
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
        "label": "Avant d’installer Versus Incident",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que Versus Incident ?",
        "anchor": "what-is-versus-incident"
      },
      {
        "label": "Téléchargement",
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
            "text": "Versus Incident est un service auto-hébergé qui détecte les problèmes et les transmet à l’astreinte."
          },
          {
            "type": "plain-terms",
            "text": "Il remarque les erreurs inhabituelles et prévient votre équipe."
          }
        ],
        "items": [
          "Licence : MIT, avec une offre Enterprise distincte.",
          "IA : désactivée par défaut et facultative.",
          "Modes : training, shadow et detect, pour observer avant d’alerter.",
          "L’offre Enterprise ajoute métriques et traces, SSO et haute disponibilité."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le dépôt, le fichier de configuration et la documentation. Rien n’a été installé ni mesuré."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Versus Incident",
        "content": "**Vérifiez ce qu’il peut lire et quel modèle reçoit des données.**",
        "items": [
          "Accès : selon le [guide Kubernetes](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md), l’identité en lecture seule peut aussi lire les ConfigMaps, les variables d’environnement des pods et les logs de tout le cluster.",
          "Modèle par défaut : la [configuration](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml) désigne OpenAI ; choisissez Ollama ou votre adresse pour garder l’analyse en local.",
          "Masquage : actif par défaut, mais d’après la [page dédiée](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md) les adresses IP ne sont masquées que si vous l’activez.",
          "Webhooks : configurez le jeton optionnel des émetteurs avant d’exposer le service.",
          "Enterprise : vérifiez que vos sources figurent dans l’édition gratuite."
        ],
        "note": "Consulté le 2 janvier 2027."
      },
      "overview": {
        "id": "what-is-versus-incident",
        "title": "Qu’est-ce que Versus Incident ?",
        "content": [
          "**Versus repère les problèmes de trois façons.** Il surveille un cluster Kubernetes, apprend les motifs de logs et accepte les alertes de vos outils.",
          "Sans IA, l’incident contient des lignes d’exemple et des vérifications génériques ; avec elle, un résumé et des pistes."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": "**Sur Kubernetes, une commande suffit.**",
        "columns": [
          "Élément",
          "Détails"
        ],
        "rows": [
          {
            "Élément": "Kubernetes",
            "Détails": "`helm install` ou un `kubectl apply`"
          },
          {
            "Élément": "Docker",
            "Détails": "image et exemple Compose"
          },
          {
            "Élément": "Modèle",
            "Détails": "Facultatif : Ollama ou API hébergée"
          },
          {
            "Élément": "Téléchargements",
            "Détails": "[version 1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39)"
          },
          {
            "Élément": "Site",
            "Détails": "[versusincident.com](https://versusincident.com)"
          },
          {
            "Élément": "Code source",
            "Détails": "[VersusControl/versus-incident](https://github.com/VersusControl/versus-incident)"
          }
        ],
        "note": "Chart : `oci://ghcr.io/versuscontrol/charts/versus-incident` ; la voie Helm demande Helm 3.8 ou plus."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions",
        "content": "**Ces fonctions viennent de la description de l’éditeur ; aucune n’a été testée ici.**",
        "items": [
          "**Catalogue de motifs :** apprend les lignes récurrentes et signale nouveautés et pics.",
          "**Chronologie :** relie les charges en panne aux changements et aux plantages.",
          "**Modèles de messages :** textes propres à chaque canal.",
          "**Chat :** questions sur vos systèmes, réponses avec preuves en lecture seule.",
          "**Stockage :** fichiers locaux ou PostgreSQL."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Le service et ses données tournent sur votre infrastructure ; les alertes partent vers les canaux configurés.** Avec l’IA, des extraits de logs masqués vont au fournisseur choisi.",
          "Les documents consultés ne contiennent aucune mention d’une télémétrie produit."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n’a ni inspecté le trafic réseau ni audité le code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[HolmesGPT](/fr/power-local-llm/holmesgpt-review)",
            "Plateformes": "macOS, Linux, Windows",
            "Prix / licence": "Gratuit, Apache 2.0",
            "Différence principale": "Enquête sur des incidents à la demande"
          },
          {
            "Application": "[kagent](/fr/power-local-llm/kagent-review)",
            "Plateformes": "macOS, Linux, Windows",
            "Prix / licence": "Gratuit, Apache 2.0",
            "Différence principale": "Framework pour créer vos agents"
          }
        ],
        "note": "Versus convient si la détection et l’envoi d’alertes priment. Ces outils n’ont pas été comparés par des essais."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Versus Incident est-il gratuit ?",
            "a": "L’édition MIT oui ; les fonctions Enterprise exigent une licence."
          },
          {
            "q": "Faut-il une clé d’IA ?",
            "a": "Non, détection et alertes fonctionnent sans."
          },
          {
            "q": "Modifie-t-il mon cluster ?",
            "a": "Selon l’éditeur, la vue Kubernetes ne change jamais rien."
          },
          {
            "q": "Peut-on essayer sans envoyer d’alertes ?",
            "a": "Oui, le mode shadow consigne seulement ce qui serait envoyé."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "Versus Incident convient aux équipes d’exploitation qui veulent des alertes sur leurs serveurs avec l’IA en option. Contrôlez les droits sur le cluster et choisissez le fournisseur avant d’activer l’analyse."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Dépôt et README](https://github.com/VersusControl/versus-incident), consulté le 2 janvier 2027.",
          "[Page de version](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39), consulté le 2 janvier 2027.",
          "[Documentation sur le masquage](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md), consulté le 2 janvier 2027.",
          "[Documentation](https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md), consulté le 2 janvier 2027.",
          "[Démarrage rapide Kubernetes](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md), consulté le 2 janvier 2027.",
          "[Fichier Compose](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml), consulté le 2 janvier 2027.",
          "[Site officiel](https://versusincident.com), consulté le 2 janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Présentation de HolmesGPT](/fr/power-local-llm/holmesgpt-review)",
          "[Présentation de kagent](/fr/power-local-llm/kagent-review)",
          "[Répertoire des logiciels d’IA locale](/fr/directory): le catalogue complet."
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://versusincident.com",
    "nugget": {
      "angle": "incident detection that works without an AI key, with a local model option",
      "fact": "Versus Incident raises incidents for new or spiking log patterns without any AI key; an AI provider, including Ollama, is only used to write the analysis.",
      "sourceUrl": "https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/versus-incident-review-hero-es.webp",
    "title": "Versus Incident: agente SRE con IA autoalojado",
    "seoTitle": "Versus Incident: agente SRE con IA en tu servidor",
    "intro": "Versus Incident es una herramienta de código abierto y autoalojada que vigila logs y clústeres Kubernetes, abre incidentes y los envía a tus canales de chat y de guardia. La última versión es la [1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39), del 26 de diciembre de 2026, y el código se actualizó por última vez el 27 de diciembre de 2026. Este análisis se basa en el [repositorio](https://github.com/VersusControl/versus-incident) y la documentación del proyecto, consultados el 2 de enero de 2027; PromptQuorum no lo ha instalado ni probado.",
    "metaDescription": "Versus Incident: agente autoalojado que detecta errores nuevos en los logs, vigila Kubernetes y envía alertas. La IA es opcional, también con Ollama.",
    "twitterDescription": "Versus Incident: detección de incidentes autoalojada con IA opcional.",
    "audience": "Equipos DevOps y SRE.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Análisis de Versus Incident",
    "targetKeywords": [
      "Versus Incident análisis",
      "agente SRE IA",
      "gestión de incidentes autoalojada",
      "detección de anomalías en logs",
      "Versus Incident Ollama",
      "alertas de guardia código abierto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Versus Incident aprende cómo son los logs normales y avisa de lo nuevo y de los picos.** **Crea esos incidentes incluso sin clave de IA.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Funciona Versus Incident con un modelo local?",
        "answer": "Sí: su configuración incluye Ollama como proveedor y acepta una dirección compatible con OpenAI, aunque el proveedor por defecto es OpenAI.",
        "bullets": [
          "Alertas a Slack, Teams, Telegram, Viber, correo y Lark.",
          "Vista de solo lectura del estado y los cambios de Kubernetes.",
          "Recibe webhooks de Alertmanager, Grafana, Sentry y otros.",
          "Escalado mediante PagerDuty, ServiceNow y servicios similares."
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
        "label": "Antes de instalar Versus Incident",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es Versus Incident?",
        "anchor": "what-is-versus-incident"
      },
      {
        "label": "Descarga",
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
            "text": "Versus Incident es un servicio autoalojado que detecta problemas y los entrega a quien está de guardia."
          },
          {
            "type": "plain-terms",
            "text": "Nota errores raros y avisa a tu equipo."
          }
        ],
        "items": [
          "Licencia: MIT, con un nivel Enterprise aparte.",
          "IA: desactivada por defecto y opcional.",
          "Modos: training, shadow y detect, para observar antes de alertar.",
          "El nivel Enterprise añade métricas y trazas, inicio de sesión único y alta disponibilidad."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el repositorio, el archivo de configuración y la documentación. No se instaló ni midió nada."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Versus Incident",
        "content": "**Comprueba qué puede leer y qué modelo recibe datos.**",
        "items": [
          "Acceso: según la [guía de Kubernetes](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md), la identidad de solo lectura también puede leer ConfigMaps, variables de entorno de los pods y logs de todo el clúster.",
          "Modelo por defecto: la [configuración](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml) indica OpenAI; elige Ollama o tu propia dirección para que el análisis sea local.",
          "Ocultación: activa por defecto, pero según la [página correspondiente](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md) las direcciones IP solo se ocultan si lo activas.",
          "Webhooks: configura el token opcional de los emisores antes de exponer el servicio.",
          "Enterprise: comprueba que tus fuentes estén en la edición gratuita."
        ],
        "note": "Consultado el 2 de enero de 2027."
      },
      "overview": {
        "id": "what-is-versus-incident",
        "title": "¿Qué es Versus Incident?",
        "content": [
          "**Versus encuentra problemas de tres maneras.** Vigila un clúster Kubernetes, aprende patrones de logs y acepta alertas de tus herramientas.",
          "Sin IA, el incidente lleva líneas de ejemplo y comprobaciones genéricas; con ella, un resumen y pasos sugeridos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descarga",
        "content": "**En Kubernetes basta un comando.**",
        "columns": [
          "Elemento",
          "Detalles"
        ],
        "rows": [
          {
            "Elemento": "Kubernetes",
            "Detalles": "`helm install` o un `kubectl apply`"
          },
          {
            "Elemento": "Docker",
            "Detalles": "imagen y ejemplo Compose"
          },
          {
            "Elemento": "Modelo",
            "Detalles": "Opcional: Ollama o API alojada"
          },
          {
            "Elemento": "Descargas",
            "Detalles": "[versión 1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39)"
          },
          {
            "Elemento": "Web",
            "Detalles": "[versusincident.com](https://versusincident.com)"
          },
          {
            "Elemento": "Código fuente",
            "Detalles": "[VersusControl/versus-incident](https://github.com/VersusControl/versus-incident)"
          }
        ],
        "note": "Chart: `oci://ghcr.io/versuscontrol/charts/versus-incident`; la vía Helm requiere Helm 3.8 o superior."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones",
        "content": "**Estas funciones proceden de la descripción del fabricante; ninguna se ha probado aquí.**",
        "items": [
          "**Catálogo de patrones:** aprende líneas recurrentes y marca novedades y picos.",
          "**Cronología:** relaciona cargas rotas con cambios y caídas.",
          "**Plantillas:** textos propios para cada canal.",
          "**Chat:** preguntas sobre tus sistemas con pruebas de solo lectura.",
          "**Almacenamiento:** archivos locales o PostgreSQL."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**El servicio y sus datos corren en tu infraestructura; las alertas van a los canales configurados.** Con la IA activa, muestras de logs ocultadas van al proveedor elegido.",
          "En el material consultado no encontramos ninguna mención de telemetría del producto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha inspeccionado el tráfico de red ni auditado el código."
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
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[HolmesGPT](/es/power-local-llm/holmesgpt-review)",
            "Plataformas": "macOS, Linux, Windows",
            "Precio / licencia": "Gratis, Apache 2.0",
            "Diferencia principal": "Investiga incidentes a petición o por alerta"
          },
          {
            "App": "[kagent](/es/power-local-llm/kagent-review)",
            "Plataformas": "macOS, Linux, Windows",
            "Precio / licencia": "Gratis, Apache 2.0",
            "Diferencia principal": "Framework para crear tus agentes"
          }
        ],
        "note": "Versus es la opción si importan la detección y el envío de alertas. No se han probado estas herramientas entre sí."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es gratis Versus Incident?",
            "a": "La edición MIT sí; las funciones Enterprise requieren licencia."
          },
          {
            "q": "¿Necesito una clave de IA?",
            "a": "No, la detección y las alertas funcionan sin ella."
          },
          {
            "q": "¿Modifica mi clúster?",
            "a": "Según el fabricante, la vista de Kubernetes nunca cambia nada."
          },
          {
            "q": "¿Puedo probar sin enviar alertas?",
            "a": "Sí, el modo shadow solo registra lo que habría enviado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "Versus Incident encaja con equipos de operaciones que quieren alertas en sus servidores con IA opcional. Revisa los permisos del clúster y elige el proveedor antes de activar el análisis."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Repositorio y README](https://github.com/VersusControl/versus-incident), consultado el 2 de enero de 2027.",
          "[Página de la versión](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39), consultado el 2 de enero de 2027.",
          "[Documentación sobre la ocultación de datos](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md), consultado el 2 de enero de 2027.",
          "[Documentación](https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md), consultado el 2 de enero de 2027.",
          "[Inicio rápido de Kubernetes](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md), consultado el 2 de enero de 2027.",
          "[Archivo Compose](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml), consultado el 2 de enero de 2027.",
          "[Sitio oficial](https://versusincident.com), consultado el 2 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de HolmesGPT](/es/power-local-llm/holmesgpt-review)",
          "[Análisis de kagent](/es/power-local-llm/kagent-review)",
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://versusincident.com",
    "nugget": {
      "angle": "incident detection that works without an AI key, with a local model option",
      "fact": "Versus Incident raises incidents for new or spiking log patterns without any AI key; an AI provider, including Ollama, is only used to write the analysis.",
      "sourceUrl": "https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/versus-incident-review-hero-pt.webp",
    "title": "Versus Incident: agente SRE com IA auto-hospedado",
    "seoTitle": "Versus Incident: agente SRE com IA no seu servidor",
    "intro": "O Versus Incident é uma ferramenta de código aberto e auto-hospedada que observa logs e clusters Kubernetes, abre incidentes e os envia aos seus canais de chat e de plantão. A versão mais recente é a [1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39), de 26 de dezembro de 2026, e o código foi atualizado pela última vez em 27 de dezembro de 2026. Esta análise se baseia no [repositório](https://github.com/VersusControl/versus-incident) e na documentação do projeto, consultados em 2 de janeiro de 2027; a PromptQuorum não o instalou nem testou.",
    "metaDescription": "Versus Incident: agente auto-hospedado que detecta erros novos nos logs, observa o Kubernetes e envia alertas. A IA é opcional, inclusive via Ollama.",
    "twitterDescription": "Versus Incident: detecção de incidentes auto-hospedada com IA opcional.",
    "audience": "Equipes DevOps e SRE.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Análise do Versus Incident",
    "targetKeywords": [
      "Versus Incident análise",
      "agente SRE IA",
      "gestão de incidentes auto-hospedada",
      "detecção de anomalias em logs",
      "Versus Incident Ollama",
      "alertas de plantão código aberto"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Versus Incident aprende como são os logs normais e avisa sobre novidades e picos.** **Cria esses incidentes mesmo sem chave de IA.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Versus Incident funciona com modelo local?",
        "answer": "Sim: a configuração lista o Ollama como provedor e aceita um endereço compatível com OpenAI, embora o padrão seja a OpenAI.",
        "bullets": [
          "Alertas para Slack, Teams, Telegram, Viber, e-mail e Lark.",
          "Visão somente leitura do estado e das mudanças no Kubernetes.",
          "Recebe webhooks do Alertmanager, Grafana, Sentry e outros.",
          "Escalonamento por PagerDuty, ServiceNow e serviços semelhantes."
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
        "label": "Antes de instalar o Versus Incident",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o Versus Incident?",
        "anchor": "what-is-versus-incident"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Funções",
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
            "text": "O Versus Incident é um serviço auto-hospedado que detecta problemas e os entrega a quem está de plantão."
          },
          {
            "type": "plain-terms",
            "text": "Ele percebe erros incomuns e avisa a sua equipe."
          }
        ],
        "items": [
          "Licença: MIT, com uma camada Enterprise à parte.",
          "IA: desligada por padrão e opcional.",
          "Modos: training, shadow e detect, para observar antes de alertar.",
          "A camada Enterprise acrescenta métricas e traces, login único e alta disponibilidade."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no repositório, no arquivo de configuração e na documentação. Nada foi instalado ou medido."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Versus Incident",
        "content": "**Confira o que ele pode ler e qual modelo recebe dados.**",
        "items": [
          "Acesso: segundo o [guia de Kubernetes](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md), a identidade somente leitura também lê ConfigMaps, variáveis de ambiente dos pods e logs de todo o cluster.",
          "Modelo padrão: a [configuração](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml) define a OpenAI; escolha o Ollama ou seu próprio endereço para manter a análise local.",
          "Ocultação: ligada por padrão, mas segundo a [página sobre o tema](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md) endereços IP só são ocultados se você ativar.",
          "Webhooks: configure o token opcional dos remetentes antes de expor o serviço.",
          "Enterprise: verifique se as fontes de que precisa estão na edição gratuita."
        ],
        "note": "Consultado em 2 de janeiro de 2027."
      },
      "overview": {
        "id": "what-is-versus-incident",
        "title": "O que é o Versus Incident?",
        "content": [
          "**O Versus encontra problemas de três formas.** Observa um cluster Kubernetes, aprende padrões de log e aceita alertas das suas ferramentas.",
          "Sem IA, o incidente traz linhas de exemplo e verificações genéricas; com ela, um resumo e próximos passos."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download",
        "content": "**No Kubernetes, basta um comando.**",
        "columns": [
          "Item",
          "Detalhes"
        ],
        "rows": [
          {
            "Item": "Kubernetes",
            "Detalhes": "`helm install` ou um `kubectl apply`"
          },
          {
            "Item": "Docker",
            "Detalhes": "imagem e exemplo Compose"
          },
          {
            "Item": "Modelo",
            "Detalhes": "Opcional: Ollama ou API hospedada"
          },
          {
            "Item": "Downloads",
            "Detalhes": "[versão 1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39)"
          },
          {
            "Item": "Site",
            "Detalhes": "[versusincident.com](https://versusincident.com)"
          },
          {
            "Item": "Código-fonte",
            "Detalhes": "[VersusControl/versus-incident](https://github.com/VersusControl/versus-incident)"
          }
        ],
        "note": "Chart: `oci://ghcr.io/versuscontrol/charts/versus-incident`; o caminho com Helm exige Helm 3.8 ou superior."
      },
      "features": {
        "id": "key-features",
        "title": "Funções",
        "content": "**Estas funções vêm da descrição do fabricante; nenhuma foi testada aqui.**",
        "items": [
          "**Catálogo de padrões:** aprende linhas recorrentes e marca novidades e picos.",
          "**Linha do tempo:** liga cargas com falha a mudanças e quedas.",
          "**Modelos de mensagem:** textos próprios para cada canal.",
          "**Chat:** perguntas sobre os sistemas com evidências somente leitura.",
          "**Armazenamento:** arquivos locais ou PostgreSQL."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**O serviço e seus dados rodam na sua infraestrutura; os alertas vão para os canais configurados.** Com a IA ativa, amostras de log ocultadas vão ao provedor escolhido.",
          "Não encontramos no material consultado nenhuma menção a telemetria do produto."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "A PromptQuorum não inspecionou o tráfego de rede nem auditou o código."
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
            "App": "[HolmesGPT](/pt/power-local-llm/holmesgpt-review)",
            "Plataformas": "macOS, Linux, Windows",
            "Preço / licença": "Grátis, Apache 2.0",
            "Principal diferença": "Investiga incidentes sob demanda ou alerta"
          },
          {
            "App": "[kagent](/pt/power-local-llm/kagent-review)",
            "Plataformas": "macOS, Linux, Windows",
            "Preço / licença": "Grátis, Apache 2.0",
            "Principal diferença": "Framework para criar seus agentes"
          }
        ],
        "note": "O Versus é a escolha quando detecção e entrega de alertas pesam mais. As ferramentas não foram testadas entre si."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Versus Incident é gratuito?",
            "a": "A edição MIT sim; os recursos Enterprise exigem licença."
          },
          {
            "q": "Preciso de uma chave de IA?",
            "a": "Não, detecção e alertas funcionam sem ela."
          },
          {
            "q": "Ele altera meu cluster?",
            "a": "Segundo o fabricante, a visão do Kubernetes nunca muda nada."
          },
          {
            "q": "Dá para testar sem enviar alertas?",
            "a": "Sim, o modo shadow só registra o que teria enviado."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O Versus Incident serve a equipes de operações que querem alertas nos próprios servidores com IA opcional. Revise as permissões do cluster e escolha o provedor antes de ligar a análise."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Repositório e README](https://github.com/VersusControl/versus-incident), consultado em 2 de janeiro de 2027.",
          "[Página da versão](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39), consultado em 2 de janeiro de 2027.",
          "[Documentação sobre ocultação de dados](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md), consultado em 2 de janeiro de 2027.",
          "[Documentação](https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md), consultado em 2 de janeiro de 2027.",
          "[Início rápido no Kubernetes](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md), consultado em 2 de janeiro de 2027.",
          "[Arquivo Compose](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml), consultado em 2 de janeiro de 2027.",
          "[Site oficial](https://versusincident.com), consultado em 2 de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do HolmesGPT](/pt/power-local-llm/holmesgpt-review)",
          "[Análise do kagent](/pt/power-local-llm/kagent-review)",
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://versusincident.com",
    "nugget": {
      "angle": "incident detection that works without an AI key, with a local model option",
      "fact": "Versus Incident raises incidents for new or spiking log patterns without any AI key; an AI provider, including Ollama, is only used to write the analysis.",
      "sourceUrl": "https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/versus-incident-review-hero-ja.webp",
    "title": "Versus Incidentレビュー：自己ホスト型AI SRE",
    "seoTitle": "Versus Incidentレビュー：自己ホスト型AI SRE",
    "intro": "Versus Incidentは、ログとKubernetesクラスターを監視してインシデントを起票し、チャットや当番の通知先へ送るオープンソースの自己ホスト型ツールです。最新版は2026年12月26日公開の[1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39)で、コードの最終更新は2026年12月27日です。本記事は2027年1月2日に確認した[リポジトリ](https://github.com/VersusControl/versus-incident)とプロジェクトの資料に基づきます。PromptQuorumはインストールもテストもしていません。",
    "metaDescription": "Versus Incidentは新しいログエラーを検知し、Kubernetesを監視して通知する自己ホスト型ツール。AI分析は任意でOllamaも指定できます。注意点も解説。",
    "twitterDescription": "Versus Incident：AIは任意の自己ホスト型障害検知。",
    "audience": "DevOps・SREチーム。",
    "readTime": "約5分で読めます",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Versus Incidentレビュー",
    "targetKeywords": [
      "Versus Incident レビュー",
      "AI SRE エージェント",
      "インシデント管理 自己ホスト",
      "ログ異常検知",
      "Versus Incident Ollama",
      "オンコール通知 OSS"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Versus Incidentは普段のログを学習し、新しいものや急増を知らせます。** **AIキーがなくてもインシデントは起票されます。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Versus Incidentはローカルモデルで使えますか",
        "answer": "使えます。設定にOllamaが提供元として載り、OpenAI互換アドレスも指定できます。ただし初期値はOpenAIです。",
        "bullets": [
          "Slack、Teams、Telegram、Viber、メール、Larkへ通知。",
          "Kubernetesの状態と変更を読み取り専用で表示。",
          "Alertmanager、Grafana、Sentryなどのwebhookを受信。",
          "PagerDutyやServiceNowなどでエスカレーション。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Versus Incidentを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Versus Incidentとは",
        "anchor": "what-is-versus-incident"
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
            "text": "Versus Incidentは問題を検知して当番に届ける自己ホスト型サービスです。"
          },
          {
            "type": "plain-terms",
            "text": "いつもと違うエラーに気づいてチームに知らせます。"
          }
        ],
        "items": [
          "ライセンス：MIT。別にEnterprise版があります。",
          "AI：初期状態はオフで任意。",
          "モード：training、shadow、detectがあり、通知前に様子を見られます。",
          "Enterprise版はメトリクスとトレース、SSO、高可用性を追加します。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "リポジトリ、設定ファイル、ドキュメントに基づきます。インストールや計測はしていません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Versus Incidentを導入する前に",
        "content": "**何を読めるか、どのモデルにデータが渡るかを確認してください。**",
        "items": [
          "権限：[Kubernetesの手順](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md)によると、読み取り専用の識別情報でもクラスター全体のConfigMap、Podの環境変数、ログを読めます。",
          "初期モデル：[設定ファイル](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml)の提供元はOpenAIです。分析を手元に留めるにはOllamaか自前のアドレスを指定します。",
          "マスキング：初期状態で有効ですが、[解説](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md)によるとIPアドレスは有効化した場合のみ隠されます。",
          "webhook：公開する前に送信元用の任意トークンを設定してください。",
          "Enterprise：必要なデータソースが無料版にあるか確認してください。"
        ],
        "note": "2027年1月2日に確認。"
      },
      "overview": {
        "id": "what-is-versus-incident",
        "title": "Versus Incidentとは",
        "content": [
          "**Versusは3通りの方法で問題を見つけます。** Kubernetesクラスターの監視、ログパターンの学習、既存ツールからのアラート受信です。",
          "AIなしではサンプル行と一般的な確認項目が付き、AIありでは要約と次の手順が書かれます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": "**Kubernetesならコマンド1つで導入できます。**",
        "columns": [
          "項目",
          "内容"
        ],
        "rows": [
          {
            "項目": "Kubernetes",
            "内容": "`helm install`か`kubectl apply`"
          },
          {
            "項目": "Docker",
            "内容": "イメージとComposeの例"
          },
          {
            "項目": "モデル",
            "内容": "任意：Ollamaかクラウドのapi"
          },
          {
            "項目": "ダウンロード",
            "内容": "[リリース1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39)"
          },
          {
            "項目": "公式サイト",
            "内容": "[versusincident.com](https://versusincident.com)"
          },
          {
            "項目": "ソースコード",
            "内容": "[VersusControl/versus-incident](https://github.com/VersusControl/versus-incident)"
          }
        ],
        "note": "チャートは`oci://ghcr.io/versuscontrol/charts/versus-incident`。Helmを使う場合は3.8以降が必要です。"
      },
      "features": {
        "id": "key-features",
        "title": "機能",
        "content": "**以下は開発元の説明に基づく機能で、本記事では動作を確認していません。**",
        "items": [
          "**パターン一覧：** 繰り返すログを学び、新規と急増を検出。",
          "**タイムライン：** 不調なワークロードを変更やクラッシュと関連付け。",
          "**テンプレート：** 通知先ごとに本文を指定。",
          "**チャット：** システムへの質問に読み取り専用の根拠付きで回答。",
          "**保存先：** ローカルファイルかPostgreSQL。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**サービスとデータは自社基盤で動き、通知は設定した宛先に送られます。** AIを有効にすると、マスキングされたログの抜粋が提供元に渡ります。",
          "確認した資料に製品テレメトリーの記述は見つかりませんでした。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumは通信内容の調査やコード監査をしていません。"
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
            "アプリ": "[HolmesGPT](/ja/power-local-llm/holmesgpt-review)",
            "対応環境": "macOS、Linux、Windows",
            "価格／ライセンス": "無料、Apache 2.0",
            "主な違い": "依頼やアラートを受けて原因を調査"
          },
          {
            "アプリ": "[kagent](/ja/power-local-llm/kagent-review)",
            "対応環境": "macOS、Linux、Windows",
            "価格／ライセンス": "無料、Apache 2.0",
            "主な違い": "独自エージェントを作る基盤"
          }
        ],
        "note": "検知と通知を重視するならVersusです。各ツールの比較テストはしていません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Versus Incidentは無料ですか",
            "a": "MIT版は無料で、Enterprise機能にはライセンスが必要です。"
          },
          {
            "q": "AIキーは必要ですか",
            "a": "不要です。検知と通知はキーなしで動きます。"
          },
          {
            "q": "クラスターを変更しますか",
            "a": "開発元によればKubernetesの画面は何も変更しません。"
          },
          {
            "q": "通知せずに試せますか",
            "a": "はい。shadowモードは送る予定の内容を記録するだけです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "Versus Incidentは、通知基盤を自社サーバーに置き、AIは必要に応じて使いたい運用チーム向けです。分析を有効にする前に権限とモデル提供元を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[リポジトリとREADME](https://github.com/VersusControl/versus-incident), 2027年1月2日閲覧。",
          "[リリースページ](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39), 2027年1月2日閲覧。",
          "[マスキングの解説](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md), 2027年1月2日閲覧。",
          "[ドキュメント](https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md), 2027年1月2日閲覧。",
          "[Kubernetesクイックスタート](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md), 2027年1月2日閲覧。",
          "[Composeファイル](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml), 2027年1月2日閲覧。",
          "[公式サイト](https://versusincident.com), 2027年1月2日閲覧。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[HolmesGPTレビュー](/ja/power-local-llm/holmesgpt-review)",
          "[kagentレビュー](/ja/power-local-llm/kagent-review)",
          "[ローカルAIソフトウェア一覧](/ja/directory): 全カタログ。"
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://versusincident.com",
    "nugget": {
      "angle": "incident detection that works without an AI key, with a local model option",
      "fact": "Versus Incident raises incidents for new or spiking log patterns without any AI key; an AI provider, including Ollama, is only used to write the analysis.",
      "sourceUrl": "https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/versus-incident-review-hero-zh.webp",
    "title": "Versus Incident 评测：自托管的 AI SRE 智能体",
    "seoTitle": "Versus Incident 评测：自托管 SRE 智能体",
    "intro": "Versus Incident 是一款开源自托管工具，监看日志和 Kubernetes 集群、生成故障事件并发送到聊天与值班渠道。最新版本为 2026年12月26日发布的 [1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39)，代码最后更新于 2026年12月27日。本文依据 2027年1月2日查阅的[代码仓库](https://github.com/VersusControl/versus-incident)和项目文档；PromptQuorum 未安装或测试该软件。",
    "metaDescription": "Versus Incident 是自托管工具，可发现日志中的新错误、监看 Kubernetes 并推送告警；AI 分析为可选项，支持 Ollama。本文说明权限、默认模型等注意点。",
    "twitterDescription": "Versus Incident：自托管故障检测，AI 可选。",
    "audience": "DevOps 与 SRE 团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Versus Incident 评测",
    "targetKeywords": [
      "Versus Incident 评测",
      "AI SRE 智能体",
      "自托管故障管理",
      "日志异常检测",
      "Versus Incident Ollama",
      "开源值班告警"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Versus Incident 学习正常日志的样子，报告新出现和突增的内容。** **即使没有 AI 密钥也会生成事件。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Versus Incident 支持本地模型吗",
        "answer": "支持：配置中列有 Ollama 提供方，也接受兼容 OpenAI 的地址；但默认提供方是 OpenAI。",
        "bullets": [
          "告警可发往 Slack、Teams、Telegram、Viber、邮件和 Lark。",
          "以只读方式展示 Kubernetes 状态与变更。",
          "接收 Alertmanager、Grafana、Sentry 等的 webhook。",
          "通过 PagerDuty、ServiceNow 等服务升级处理。"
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
        "label": "安装 Versus Incident 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "Versus Incident 是什么",
        "anchor": "what-is-versus-incident"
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
            "text": "Versus Incident 是发现问题并通知值班人员的自托管服务。"
          },
          {
            "type": "plain-terms",
            "text": "它注意到异常错误并通知团队。"
          }
        ],
        "items": [
          "许可证：MIT，另有 Enterprise 版。",
          "AI：默认关闭，可选开启。",
          "模式：training、shadow、detect，可先观察再告警。",
          "Enterprise 版增加指标与链路数据源、单点登录和高可用。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据代码仓库、配置文件和文档。未做安装或测量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Versus Incident 之前",
        "content": "**确认它能读取什么、哪个模型会收到数据。**",
        "items": [
          "权限：[Kubernetes 指南](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md)说明，只读身份同样能读取全集群的 ConfigMap、Pod 环境变量和日志。",
          "默认模型：[配置文件](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml)设为 OpenAI；要在本地分析，请改用 Ollama 或自有地址。",
          "脱敏：默认开启，但据[脱敏说明](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md)，IP 地址需另行开启才会遮盖。",
          "Webhook：对外开放前请为发送方设置可选令牌。",
          "Enterprise：确认所需数据源是否包含在免费版中。"
        ],
        "note": "查阅日期：2027年1月2日。"
      },
      "overview": {
        "id": "what-is-versus-incident",
        "title": "Versus Incident 是什么",
        "content": [
          "**Versus 用三种方式发现问题。** 监看 Kubernetes 集群、学习日志模式、接收现有工具发来的告警。",
          "不启用 AI 时，事件附示例日志和通用检查项；启用后给出文字摘要和处理建议。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": "**Kubernetes 上一条命令即可安装。**",
        "columns": [
          "项目",
          "说明"
        ],
        "rows": [
          {
            "项目": "Kubernetes",
            "说明": "`helm install` 或一次 `kubectl apply`"
          },
          {
            "项目": "Docker",
            "说明": "镜像和 Compose 示例"
          },
          {
            "项目": "模型",
            "说明": "可选：Ollama 或云端 API"
          },
          {
            "项目": "下载",
            "说明": "[版本 1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39)"
          },
          {
            "项目": "官网",
            "说明": "[versusincident.com](https://versusincident.com)"
          },
          {
            "项目": "源代码",
            "说明": "[VersusControl/versus-incident](https://github.com/VersusControl/versus-incident)"
          }
        ],
        "note": "Chart 为 `oci://ghcr.io/versuscontrol/charts/versus-incident`；Helm 方式需要 3.8 及以上版本。"
      },
      "features": {
        "id": "key-features",
        "title": "功能",
        "content": "**以下功能来自开发方描述，本文未做测试。**",
        "items": [
          "**模式目录：** 学习重复日志行，标记新内容和突增。",
          "**事件时间线：** 把异常工作负载与变更、崩溃关联起来。",
          "**模板：** 按渠道自定义消息文本。",
          "**对话：** 就系统提问，回答附只读证据。",
          "**存储：** 本地文件或 PostgreSQL。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**服务与数据运行在自有基础设施上，告警发往所配置的渠道。** 启用 AI 后，脱敏的日志样本会发送给所选提供方。",
          "在查阅的资料中未发现关于产品遥测的说明。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 未检查网络流量，也未审计代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格/许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[HolmesGPT](/zh/power-local-llm/holmesgpt-review)",
            "平台": "macOS、Linux、Windows",
            "价格/许可证": "免费，Apache 2.0",
            "主要区别": "按请求或告警调查故障"
          },
          {
            "应用": "[kagent](/zh/power-local-llm/kagent-review)",
            "平台": "macOS、Linux、Windows",
            "价格/许可证": "免费，Apache 2.0",
            "主要区别": "用于构建自有智能体的框架"
          }
        ],
        "note": "若重视检测和告警送达，可选 Versus。这些工具未做对比测试。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Versus Incident 免费吗",
            "a": "MIT 版免费；Enterprise 功能需要许可证。"
          },
          {
            "q": "必须有 AI 密钥吗",
            "a": "不必，检测和告警无需密钥即可运行。"
          },
          {
            "q": "会改动我的集群吗",
            "a": "开发方称 Kubernetes 视图不做任何更改。"
          },
          {
            "q": "能只试检测不发告警吗",
            "a": "可以，shadow 模式只记录本应发送的内容。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "Versus Incident 适合想在自有服务器上做告警、把 AI 作为可选项的运维团队。开启分析前，请核对集群权限并选定模型提供方。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[代码仓库与 README](https://github.com/VersusControl/versus-incident), 2027年1月2日查阅。",
          "[版本发布页](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39), 2027年1月2日查阅。",
          "[脱敏说明文档](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md), 2027年1月2日查阅。",
          "[文档](https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md), 2027年1月2日查阅。",
          "[Kubernetes 快速上手](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md), 2027年1月2日查阅。",
          "[Compose 文件](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml), 2027年1月2日查阅。",
          "[官方网站](https://versusincident.com), 2027年1月2日查阅。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[HolmesGPT 评测](/zh/power-local-llm/holmesgpt-review)",
          "[kagent 评测](/zh/power-local-llm/kagent-review)",
          "[本地AI软件目录](/zh/directory): 完整目录。"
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://versusincident.com",
    "nugget": {
      "angle": "incident detection that works without an AI key, with a local model option",
      "fact": "Versus Incident raises incidents for new or spiking log patterns without any AI key; an AI provider, including Ollama, is only used to write the analysis.",
      "sourceUrl": "https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/versus-incident-review-hero-ar.webp",
    "title": "مراجعة Versus Incident: وكيل SRE ذكي ذاتي الاستضافة",
    "seoTitle": "مراجعة Versus Incident: وكيل SRE على خادمك الخاص",
    "intro": "Versus Incident أداة مفتوحة المصدر ذاتية الاستضافة تراقب السجلات وعناقيد Kubernetes وتفتح حوادث وترسلها إلى قنوات المحادثة والمناوبة. أحدث إصدار هو [1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39) بتاريخ 26 ديسمبر 2026، وآخر تحديث للشيفرة في 27 ديسمبر 2026. تستند هذه المراجعة إلى [المستودع](https://github.com/VersusControl/versus-incident) ووثائق المشروع المطّلع عليها في 2 يناير 2027، ولم تثبّت PromptQuorum الأداة ولم تختبرها.",
    "metaDescription": "Versus Incident وكيل ذاتي الاستضافة يكشف أخطاء السجلات الجديدة ويراقب Kubernetes ويرسل التنبيهات. الذكاء الاصطناعي اختياري ويعمل مع Ollama.",
    "twitterDescription": "Versus Incident: كشف حوادث ذاتي الاستضافة والذكاء اختياري.",
    "audience": "فرق DevOps وSRE.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Versus Incident",
    "targetKeywords": [
      "مراجعة Versus Incident",
      "وكيل SRE ذكي",
      "إدارة الحوادث ذاتياً",
      "كشف شذوذ السجلات",
      "Versus Incident Ollama",
      "تنبيهات مفتوحة المصدر"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يتعلم Versus Incident شكل السجلات المعتادة ويبلّغ عن الجديد والمتصاعد.** **وتنشأ هذه الحوادث حتى دون مفتاح ذكاء اصطناعي.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Versus Incident مع نموذج محلي؟",
        "answer": "نعم: يذكر ملف الإعداد Ollama ضمن المزودين ويقبل عنواناً متوافقاً مع OpenAI، لكن المزود الافتراضي هو OpenAI.",
        "bullets": [
          "تنبيهات إلى Slack وTeams وTelegram وViber والبريد وLark.",
          "عرض للقراءة فقط لحالة Kubernetes وتغييراته.",
          "يستقبل webhooks من Alertmanager وGrafana وSentry وغيرها.",
          "التصعيد عبر PagerDuty وServiceNow وخدمات مشابهة."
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
        "label": "قبل تثبيت Versus Incident",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو Versus Incident؟",
        "anchor": "what-is-versus-incident"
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
        "label": "مسار البيانات والخصوصية",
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
            "text": "Versus Incident خدمة ذاتية الاستضافة تكشف المشكلات وتوصلها إلى المناوبين."
          },
          {
            "type": "plain-terms",
            "text": "يلاحظ الأخطاء غير المعتادة ويُعلم فريقك."
          }
        ],
        "items": [
          "الترخيص: MIT مع فئة Enterprise منفصلة.",
          "الذكاء الاصطناعي: معطّل افتراضياً واختياري.",
          "الأوضاع: training وshadow وdetect للمراقبة قبل التنبيه.",
          "تضيف فئة Enterprise المقاييس والتتبعات وتسجيل الدخول الموحد والتوفر العالي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استناداً إلى المستودع وملف الإعداد والوثائق. لم يُثبَّت أو يُقَس شيء."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Versus Incident",
        "content": "**تحقّق مما يستطيع قراءته وأي نموذج يتلقى البيانات.**",
        "items": [
          "الوصول: يذكر [دليل Kubernetes](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md) أن هوية القراءة فقط تقرأ أيضاً ConfigMaps ومتغيرات بيئة الحاويات وسجلات العنقود كله.",
          "النموذج الافتراضي: يضبط [ملف الإعداد](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml) خدمة OpenAI، فاختر Ollama أو عنوانك ليبقى التحليل محلياً.",
          "الإخفاء: مفعّل افتراضياً، لكن وفق [صفحته](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md) لا تُحجب عناوين IP إلا إذا فعّلت ذلك.",
          "Webhooks: اضبط رمز المرسلين الاختياري قبل إتاحة الخدمة.",
          "Enterprise: تأكد من أن مصادرك متاحة في الإصدار المجاني."
        ],
        "note": "اطُّلع عليها في 2 يناير 2027."
      },
      "overview": {
        "id": "what-is-versus-incident",
        "title": "ما هو Versus Incident؟",
        "content": [
          "**يكشف Versus المشكلات بثلاث طرق.** يراقب عنقود Kubernetes، ويتعلم أنماط السجلات، ويستقبل تنبيهات أدواتك.",
          "دون ذكاء اصطناعي تتضمن الحادثة أسطراً مثالاً وفحوصاً عامة، ومعه ملخصاً وخطوات مقترحة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": "**على Kubernetes يكفي أمر واحد.**",
        "columns": [
          "البند",
          "التفاصيل"
        ],
        "rows": [
          {
            "البند": "Kubernetes",
            "التفاصيل": "`helm install` أو `kubectl apply`"
          },
          {
            "البند": "Docker",
            "التفاصيل": "صورة ومثال Compose"
          },
          {
            "البند": "النموذج",
            "التفاصيل": "اختياري: Ollama أو API مستضاف"
          },
          {
            "البند": "التنزيل",
            "التفاصيل": "[الإصدار 1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39)"
          },
          {
            "البند": "الموقع",
            "التفاصيل": "[versusincident.com](https://versusincident.com)"
          },
          {
            "البند": "الشيفرة",
            "التفاصيل": "[VersusControl/versus-incident](https://github.com/VersusControl/versus-incident)"
          }
        ],
        "note": "الحزمة: `oci://ghcr.io/versuscontrol/charts/versus-incident`، ويتطلب مسار Helm الإصدار 3.8 فأحدث."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات",
        "content": "**هذه الوظائف من وصف الجهة المطوّرة ولم يُختبر أي منها هنا.**",
        "items": [
          "**فهرس الأنماط:** يتعلم الأسطر المتكررة ويعلّم الجديد والمتصاعد.",
          "**الخط الزمني:** يربط الأحمال المتعطلة بالتغييرات والانهيارات.",
          "**القوالب:** نصوص رسائل خاصة بكل قناة.",
          "**المحادثة:** أسئلة عن أنظمتك بأدلة للقراءة فقط.",
          "**التخزين:** ملفات محلية أو PostgreSQL."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والخصوصية",
        "content": [
          "**تعمل الخدمة وبياناتها على بنيتك، وتذهب التنبيهات إلى القنوات المضبوطة.** ومع تفعيل الذكاء الاصطناعي تُرسل عينات سجلات محجوبة إلى المزود المختار.",
          "لم نجد في المواد المطّلع عليها أي ذكر لقياس استخدام المنتج."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم تفحص PromptQuorum حركة الشبكة ولم تدقّق الشيفرة."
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
            "التطبيق": "[HolmesGPT](/ar/power-local-llm/holmesgpt-review)",
            "المنصات": "macOS وLinux وWindows",
            "السعر / الترخيص": "مجاني، Apache 2.0",
            "الفرق الأساسي": "يحقق في الحوادث عند الطلب أو التنبيه"
          },
          {
            "التطبيق": "[kagent](/ar/power-local-llm/kagent-review)",
            "المنصات": "macOS وLinux وWindows",
            "السعر / الترخيص": "مجاني، Apache 2.0",
            "الفرق الأساسي": "إطار لبناء وكلائك"
          }
        ],
        "note": "اختر Versus إذا كان الكشف وإيصال التنبيهات هو الأهم. لم تُختبر هذه الأدوات مقارنةً ببعضها."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Versus Incident مجاني؟",
            "a": "إصدار MIT مجاني، وميزات Enterprise تحتاج إلى ترخيص."
          },
          {
            "q": "هل أحتاج إلى مفتاح ذكاء اصطناعي؟",
            "a": "لا، يعمل الكشف والتنبيه من دونه."
          },
          {
            "q": "هل يغيّر العنقود؟",
            "a": "تقول الجهة المطوّرة إن عرض Kubernetes لا يغيّر شيئاً."
          },
          {
            "q": "هل أجرّب دون إرسال تنبيهات؟",
            "a": "نعم، يسجّل وضع shadow ما كان سيُرسل فقط."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب Versus Incident فرق التشغيل التي تريد التنبيه على خوادمها والذكاء الاصطناعي خياراً إضافياً. راجع صلاحيات العنقود واختر المزود قبل تفعيل التحليل."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[المستودع وملف README](https://github.com/VersusControl/versus-incident), اطُّلع عليه في 2 يناير 2027.",
          "[صفحة الإصدار](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39), اطُّلع عليه في 2 يناير 2027.",
          "[توثيق إخفاء البيانات](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md), اطُّلع عليه في 2 يناير 2027.",
          "[التوثيق](https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md), اطُّلع عليه في 2 يناير 2027.",
          "[البدء السريع مع Kubernetes](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md), اطُّلع عليه في 2 يناير 2027.",
          "[ملف Compose](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml), اطُّلع عليه في 2 يناير 2027.",
          "[الموقع الرسمي](https://versusincident.com), اطُّلع عليه في 2 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة HolmesGPT](/ar/power-local-llm/holmesgpt-review)",
          "[مراجعة kagent](/ar/power-local-llm/kagent-review)",
          "[دليل برامج الذكاء الاصطناعي المحلي](/ar/directory): الفهرس الكامل."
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
    "theme": "Local AI Agents & Tool Use",
    "originalSource": "https://versusincident.com",
    "nugget": {
      "angle": "incident detection that works without an AI key, with a local model option",
      "fact": "Versus Incident raises incidents for new or spiking log patterns without any AI key; an AI provider, including Ollama, is only used to write the analysis.",
      "sourceUrl": "https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md",
      "readDate": "2027-01-02"
    },
    "heroImage": "/images/versus-incident-review-hero-ko.webp",
    "title": "Versus Incident 리뷰: 셀프 호스팅 AI SRE 에이전트",
    "seoTitle": "Versus Incident 리뷰: 셀프 호스팅 AI SRE",
    "intro": "Versus Incident는 로그와 Kubernetes 클러스터를 감시해 인시던트를 만들고 채팅·당직 채널로 보내는 오픈 소스 셀프 호스팅 도구입니다. 최신 버전은 2026년 12월 26일의 [1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39)이며 코드는 2026년 12월 27일에 마지막으로 갱신되었습니다. 이 글은 2027년 1월 2일에 확인한 [저장소](https://github.com/VersusControl/versus-incident)와 프로젝트 문서를 바탕으로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.",
    "metaDescription": "Versus Incident는 새 로그 오류를 찾고 Kubernetes를 감시해 알리는 셀프 호스팅 도구입니다. AI 분석은 선택이며 Ollama도 쓸 수 있습니다. 주의점 정리.",
    "twitterDescription": "Versus Incident: AI는 선택인 셀프 호스팅 장애 감지.",
    "audience": "DevOps·SRE 팀.",
    "readTime": "읽는 시간 5분",
    "educationalLevel": "Advanced",
    "affiliateDisclosure": false,
    "primaryTerm": "Versus Incident 리뷰",
    "targetKeywords": [
      "Versus Incident 리뷰",
      "AI SRE 에이전트",
      "셀프 호스팅 인시던트 관리",
      "로그 이상 탐지",
      "Versus Incident Ollama",
      "오픈 소스 당직 알림"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Versus Incident는 평소 로그를 학습해 새로 나타나거나 급증한 항목을 알립니다.** **AI 키가 없어도 인시던트가 만들어집니다.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Versus Incident는 로컬 모델과 쓸 수 있나요",
        "answer": "가능합니다. 설정에 Ollama가 제공자로 있고 OpenAI 호환 주소도 받지만 기본값은 OpenAI입니다.",
        "bullets": [
          "Slack, Teams, Telegram, Viber, 이메일, Lark로 알림.",
          "Kubernetes 상태와 변경을 읽기 전용으로 표시.",
          "Alertmanager, Grafana, Sentry 등의 webhook 수신.",
          "PagerDuty, ServiceNow 등으로 에스컬레이션."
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
        "label": "Versus Incident 설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "Versus Incident란",
        "anchor": "what-is-versus-incident"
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
            "text": "Versus Incident는 문제를 감지해 당직자에게 전달하는 셀프 호스팅 서비스입니다."
          },
          {
            "type": "plain-terms",
            "text": "평소와 다른 오류를 알아차려 팀에 알려 줍니다."
          }
        ],
        "items": [
          "라이선스: MIT, 별도의 Enterprise 요금제.",
          "AI: 기본은 꺼짐이며 선택 사항.",
          "모드: training, shadow, detect로 알림 전에 관찰 가능.",
          "Enterprise 요금제는 메트릭·트레이스 소스, SSO, 고가용성을 더합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "저장소, 설정 파일, 문서를 바탕으로 했습니다. 설치나 측정은 하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Versus Incident 설치 전 확인",
        "content": "**무엇을 읽을 수 있고 어떤 모델이 데이터를 받는지 확인하세요.**",
        "items": [
          "접근 권한: [Kubernetes 안내](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md)에 따르면 읽기 전용 계정도 클러스터 전체의 ConfigMap, Pod 환경 변수, 로그를 읽을 수 있습니다.",
          "기본 모델: [설정 파일](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml)은 OpenAI를 지정합니다. 분석을 로컬에 두려면 Ollama나 자체 주소를 설정하세요.",
          "마스킹: 기본으로 켜져 있지만 [설명 문서](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md)에 따르면 IP 주소는 따로 켜야 가려집니다.",
          "Webhook: 외부에 열기 전에 선택 항목인 발신자 토큰을 설정하세요.",
          "Enterprise: 필요한 데이터 소스가 무료판에 있는지 확인하세요."
        ],
        "note": "2027년 1월 2일 확인."
      },
      "overview": {
        "id": "what-is-versus-incident",
        "title": "Versus Incident란",
        "content": [
          "**Versus는 세 가지 방법으로 문제를 찾습니다.** Kubernetes 클러스터 감시, 로그 패턴 학습, 기존 도구의 알림 수신입니다.",
          "AI 없이는 예시 로그와 일반 점검 항목이, AI를 켜면 요약과 다음 조치가 담깁니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": "**Kubernetes에서는 명령 하나로 설치합니다.**",
        "columns": [
          "항목",
          "내용"
        ],
        "rows": [
          {
            "항목": "Kubernetes",
            "내용": "`helm install` 또는 `kubectl apply`"
          },
          {
            "항목": "Docker",
            "내용": "이미지와 Compose 예시"
          },
          {
            "항목": "모델",
            "내용": "선택: Ollama 또는 호스팅 API"
          },
          {
            "항목": "다운로드",
            "내용": "[릴리스 1.4.39](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39)"
          },
          {
            "항목": "웹사이트",
            "내용": "[versusincident.com](https://versusincident.com)"
          },
          {
            "항목": "소스 코드",
            "내용": "[VersusControl/versus-incident](https://github.com/VersusControl/versus-incident)"
          }
        ],
        "note": "차트는 `oci://ghcr.io/versuscontrol/charts/versus-incident`이며 Helm 방식은 3.8 이상이 필요합니다."
      },
      "features": {
        "id": "key-features",
        "title": "기능",
        "content": "**다음 기능은 개발사 설명에 따른 것이며 여기서 시험하지 않았습니다.**",
        "items": [
          "**패턴 목록:** 반복 로그를 학습하고 새 항목과 급증을 표시.",
          "**타임라인:** 문제 워크로드를 변경·충돌과 연결.",
          "**템플릿:** 채널별 메시지 문구 지정.",
          "**대화:** 시스템 질문에 읽기 전용 근거를 붙여 답변.",
          "**저장:** 로컬 파일 또는 PostgreSQL."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**서비스와 데이터는 내 인프라에서 돌고 알림은 설정한 채널로 갑니다.** AI를 켜면 가려진 로그 예시가 선택한 업체로 전송됩니다.",
          "확인한 자료에서 제품 사용 통계 전송에 관한 설명은 찾지 못했습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 네트워크 트래픽을 조사하거나 코드를 감사하지 않았습니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[HolmesGPT](/ko/power-local-llm/holmesgpt-review)",
            "플랫폼": "macOS, Linux, Windows",
            "가격 / 라이선스": "무료, Apache 2.0",
            "주요 차이": "요청이나 알림 시 장애 조사"
          },
          {
            "앱": "[kagent](/ko/power-local-llm/kagent-review)",
            "플랫폼": "macOS, Linux, Windows",
            "가격 / 라이선스": "무료, Apache 2.0",
            "주요 차이": "직접 에이전트를 만드는 프레임워크"
          }
        ],
        "note": "감지와 알림 전달이 중요하면 Versus가 맞습니다. 도구끼리 비교 시험은 하지 않았습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Versus Incident는 무료인가요",
            "a": "MIT 판은 무료이고 Enterprise 기능은 라이선스가 필요합니다."
          },
          {
            "q": "AI 키가 필요한가요",
            "a": "아니요, 감지와 알림은 키 없이 동작합니다."
          },
          {
            "q": "클러스터를 변경하나요",
            "a": "개발사에 따르면 Kubernetes 화면은 아무것도 바꾸지 않습니다."
          },
          {
            "q": "알림 없이 시험할 수 있나요",
            "a": "네, shadow 모드는 보냈을 내용을 기록만 합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "Versus Incident는 알림을 자체 서버에 두고 AI는 선택으로 쓰려는 운영 팀에 맞습니다. 분석을 켜기 전에 클러스터 권한을 점검하고 모델 제공자를 정하세요."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[저장소와 README](https://github.com/VersusControl/versus-incident), 2027년 1월 2일 확인.",
          "[릴리스 페이지](https://github.com/VersusControl/versus-incident/releases/tag/v1.4.39), 2027년 1월 2일 확인.",
          "[마스킹 문서](https://github.com/VersusControl/versus-incident/blob/main/src/agent/redaction.md), 2027년 1월 2일 확인.",
          "[문서](https://github.com/VersusControl/versus-incident/blob/main/src/agent/ai-detect-mode.md), 2027년 1월 2일 확인.",
          "[Kubernetes 빠른 시작](https://github.com/VersusControl/versus-incident/blob/main/src/agent/kubernetes/quickstart.md), 2027년 1월 2일 확인.",
          "[Compose 파일](https://github.com/VersusControl/versus-incident/blob/main/config/config.yaml), 2027년 1월 2일 확인.",
          "[공식 사이트](https://versusincident.com), 2027년 1월 2일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[HolmesGPT 리뷰](/ko/power-local-llm/holmesgpt-review)",
          "[kagent 리뷰](/ko/power-local-llm/kagent-review)",
          "[로컬 AI 소프트웨어 목록](/ko/directory): 전체 목록."
        ]
      }
    }
  },
}
