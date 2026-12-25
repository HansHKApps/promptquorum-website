// RuoYi AI Review: self-hosted Java AI application platform (ageerle/ruoyi-ai)
// Sources (all read 2026-12-25, no hands-on testing): doc.ruoyiai.chat (home, /en/, introduction, model and knowledge pages, commercial page),
// GitHub README, LICENSE, docker-compose-all.yaml, provider code (Ollama chat and embeddings), release v3.1.0, commits up to 2026-11-19.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "originalSource": "https://doc.ruoyiai.chat",
    "nugget": {
      "angle": "default logins",
      "fact": "The documented one-click Docker setup ships a default admin login and publishes database, cache, vector store and object storage ports.",
      "sourceUrl": "https://github.com/ageerle/ruoyi-ai#readme",
      "readDate": "2026-12-25"
    },
    "title": "RuoYi AI Review: Change the Default Logins First",
    "seoTitle": "RuoYi AI Review: Change the Default Logins First",
    "intro": "RuoYi AI is an open-source platform for building AI assistants with knowledge bases, agents and workflows on a Java backend. This review is based on the [project documentation](https://doc.ruoyiai.chat/en/), the README, the Docker Compose file and the commercial edition page, read on 25 December 2026. PromptQuorum has not installed or tested it.",
    "metaDescription": "RuoYi AI review: MIT Java platform for agents and RAG. The quick Docker setup ships a default admin password and exposes database ports to change.",
    "twitterDescription": "RuoYi AI is a self-hosted Java platform for agents and RAG. The quick Docker setup uses default logins and open database ports. Check these first.",
    "audience": "Java developers and teams who want to run their own AI assistant platform with knowledge bases.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ruoyi ai review",
    "targetKeywords": [
      "ruoyi ai review",
      "ruoyi-ai docker",
      "ruoyi ai ollama",
      "ruoyi ai default password",
      "java rag platform",
      "self hosted ai agent platform",
      "ruoyi ai vs dify"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RuoYi AI is an MIT-licensed, self-hosted platform for chat, knowledge bases, agents and visual workflows, built with Java.** **Its quick Docker setup uses a default admin password and publishes database ports, so change both before anyone else can reach the server.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can RuoYi AI use local models?",
        "answer": "Yes. The project documentation lists Ollama among the model providers and the code includes Ollama chat and embedding adapters. You can also point it at other OpenAI-compatible services, including cloud ones.",
        "bullets": [
          "You run it with Docker Compose, together with MySQL, Redis and a vector database.",
          "The open edition is free; billing and department permissions are sold in a commercial edition.",
          "Latest tagged release: v3.1.0; the main branch has newer changes."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is RuoYi AI?",
        "anchor": "what-is"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Features the Sources Describe",
        "anchor": "key-features"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits and What We Could Not Verify",
        "anchor": "limits"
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
            "text": "RuoYi AI is a full-stack web application you host yourself to build assistants that answer from your documents."
          },
          {
            "type": "plain-terms",
            "text": "You set up a server, connect an AI model, upload documents and configure assistants in a browser."
          }
        ],
        "items": [
          "Last substantive commit read: 19 November 2026; release v3.1.0 dates from 4 August 2026. No stale-project warning applies.",
          "Stack: Spring Boot and Langchain4j, Vue frontends, MySQL, Redis and Milvus, Weaviate or Qdrant.",
          "Privacy depends on the models you configure: a cloud provider receives the text you send to it.",
          "Licence: MIT for the open-source edition."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review rests on public project material and code. PromptQuorum did not deploy RuoYi AI, so stability, answer quality and resource use are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "content": "**Treat the quick start as a demo setup, not a production one.**",
        "items": [
          "Logins: the [README](https://github.com/ageerle/ruoyi-ai#readme) gives the admin panel login as admin / admin123. Change it at first start.",
          "Ports: the same file says the default Compose setup also publishes MySQL, Redis, Weaviate and MinIO, and asks you to change the MySQL and MinIO passwords and limit exposure.",
          "Passwords: the [Compose file](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml) contains preset database and storage passwords.",
          "Language: much of the documentation is in Chinese; an English site exists."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "What Is RuoYi AI?",
        "content": [
          "**RuoYi AI combines a Java backend, an admin panel and a user frontend.** The documentation describes model management, knowledge bases with hybrid search and reranking, agents, tools through MCP, skills and a workflow canvas.",
          "It also includes media features such as image, speech and video generation through configured providers, and a short-drama workspace."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**The documented path is Docker Compose with pre-built images.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Requirements",
            "How to get it": "Docker Engine on Linux or macOS, or Docker Desktop on Windows, with Compose V2"
          },
          {
            "Option": "Install",
            "How to get it": "Clone the repository, copy the example `.env`, then `docker compose pull` and `up -d`"
          },
          {
            "Option": "Price",
            "How to get it": "Open-source edition free; commercial source licence listed at CNY 17,800"
          },
          {
            "Option": "Website",
            "How to get it": "[doc.ruoyiai.chat](https://doc.ruoyiai.chat/en/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "None found on the documentation site"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/ageerle/ruoyi-ai), MIT"
          }
        ],
        "note": "Several commands and a configuration file are needed. The README pins release v3.1.0 in its example."
      },
      "features": {
        "id": "key-features",
        "title": "Features the Sources Describe",
        "content": [
          "**Described by the project; none was tested.**"
        ],
        "items": [
          "**Model management** for OpenAI, DeepSeek, Qianwen, Zhipu, Ollama and custom OpenAI-compatible APIs.",
          "**Knowledge bases** with document parsing, chunking, embeddings, reranking and hybrid search.",
          "**Agents and tools** with MCP connections and reusable skills.",
          "**Visual workflows** linking models, retrieval, conditions and external services.",
          "**Connections** to Dify, Coze, FastGPT and RAGFlow applications."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Java teams** that want source code they can extend.",
          "**Organisations** that want to run the stack on their own servers.",
          "**Users of the RuoYi ecosystem** already familiar with its admin conventions."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limits and What We Could Not Verify",
        "items": [
          "**Operational weight.** Several services must run and be updated.",
          "**Edition split.** The vendor’s comparison page places usage billing and department permissions in the commercial edition.",
          "**Release pace.** The newest tagged release is older than the newest code on the main branch.",
          "**Not verified:** RAM needs, retrieval quality and security of the deployment."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "License",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[MaxKB](/power-local-llm/maxkb-review)",
            "Platforms": "Docker, self-hosted",
            "License": "GPL-3.0, freemium",
            "Key difference": "Knowledge-base and agent platform from 1Panel"
          },
          {
            "App": "[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review)",
            "Platforms": "Docker, Linux",
            "License": "Apache 2.0, free",
            "Key difference": "Focus on deep document parsing with citations"
          },
          {
            "App": "[Dify](/power-local-llm/dify-ai-workflow-builder-review)",
            "Platforms": "Docker, web",
            "License": "Modified Apache 2.0, freemium",
            "Key difference": "Workflow builder with a large plugin ecosystem"
          },
          {
            "App": "[FastGPT](/power-local-llm/fastgpt-review)",
            "Platforms": "Docker, self-hosted",
            "License": "Apache-2.0 with conditions, freemium",
            "Key difference": "RAG and visual agent workflows"
          }
        ],
        "note": "Pick RuoYi AI if a Java codebase matters to you. None of these was tested side by side; check each licence."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is RuoYi AI only for Chinese users?",
            "a": "No, there is an English documentation site, but parts of the material and the admin guides are in Chinese."
          },
          {
            "q": "Do local models need an API key?",
            "a": "The model configuration guide says local models without authentication can leave the key field empty."
          },
          {
            "q": "Which vector databases are supported?",
            "a": "The README names Milvus, Weaviate and Qdrant."
          },
          {
            "q": "Is there a hosted demo?",
            "a": "The project lists demo sites with QR-code login; whatever you type there leaves your own infrastructure."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "RuoYi AI is a broad, MIT-licensed base for teams that build in Java and want to host an assistant themselves. Expect to run several services and to harden the defaults before real use. PromptQuorum has not tested it."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[RuoYi AI documentation](https://doc.ruoyiai.chat/en/) — features and model providers.",
          "[README on GitHub](https://github.com/ageerle/ruoyi-ai#readme) — architecture, setup, default login and ports.",
          "[One-click Compose file](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml) — services and preset passwords.",
          "[Commercial edition page](https://doc.ruoyiai.chat/guide/commercial/) — open versus commercial edition and price.",
          "[Release v3.1.0](https://github.com/ageerle/ruoyi-ai/releases/tag/v3.1.0) — latest tagged release, 4 August 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[MaxKB](/power-local-llm/maxkb-review) — a knowledge-base and agent platform.",
          "[RAGFlow](/power-local-llm/ragflow-document-understanding-rag-review) — document understanding with citations.",
          "[Dify](/power-local-llm/dify-ai-workflow-builder-review) — an AI workflow builder.",
          "[FastGPT](/power-local-llm/fastgpt-review) — a RAG and agent-workflow platform.",
          "[Local LLM Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      "headline": "RuoYi AI Review: Change the Default Logins First",
      "description": "RuoYi AI review: MIT Java platform for agents and RAG. The quick Docker setup ships a default admin password and exposes database ports to change.",
      "url": "https://www.promptquorum.com/power-local-llm/ruoyi-ai-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "Developers who want to self-host a Java-based AI platform"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "RuoYi AI"
        },
        {
          "@type": "Thing",
          "name": "AI application platform"
        },
        {
          "@type": "Thing",
          "name": "Retrieval-augmented generation"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/ruoyi-ai-review"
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
          "name": "RuoYi AI Review",
          "item": "https://www.promptquorum.com/power-local-llm/ruoyi-ai-review"
        }
      ]
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "RuoYi AI Review: Zuerst Standardpasswörter ändern",
    "seoTitle": "RuoYi AI Review: Zuerst Standardpasswörter ändern",
    "intro": "RuoYi AI ist eine quelloffene Plattform mit Java-Backend, mit der man KI-Assistenten mit Wissensdatenbanken, Agenten und Workflows baut. Grundlage sind die [Projektdokumentation](https://doc.ruoyiai.chat/en/), die README, die Docker-Compose-Datei und die Seite zur Bezahlversion, gelesen am 25. Dezember 2026. PromptQuorum hat die Software weder installiert noch getestet.",
    "metaDescription": "RuoYi AI im Test: Java-Plattform unter MIT für Agenten und RAG. Der Docker-Schnellstart nutzt ein Standardpasswort und öffnet Datenbank-Ports.",
    "twitterDescription": "RuoYi AI ist eine selbst gehostete Java-Plattform für Agenten und RAG. Der Schnellstart nutzt Standard-Logins und offene Datenbank-Ports.",
    "audience": "Java-Entwickler und Teams, die eine eigene KI-Assistentenplattform mit Wissensdatenbank betreiben wollen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ruoyi ai test",
    "targetKeywords": [
      "ruoyi ai test",
      "ruoyi-ai docker",
      "ruoyi ai ollama",
      "ruoyi ai standardpasswort",
      "java rag plattform",
      "selbst gehostete ki agenten plattform",
      "ruoyi ai oder dify"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RuoYi AI ist eine selbst gehostete Java-Plattform unter MIT-Lizenz für Chat, Wissensdatenbanken, Agenten und visuelle Workflows.** **Der Docker-Schnellstart nutzt ein voreingestelltes Admin-Passwort und veröffentlicht Datenbank-Ports; ändern Sie beides, bevor andere den Server erreichen.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann RuoYi AI lokale Modelle nutzen?",
        "answer": "Ja. Die Dokumentation nennt Ollama unter den Modellanbietern, und der Code enthält Ollama-Adapter für Chat und Embeddings. Auch andere OpenAI-kompatible Dienste, auch in der Cloud, lassen sich anbinden.",
        "bullets": [
          "Betrieb mit Docker Compose samt MySQL, Redis und Vektordatenbank.",
          "Die offene Version ist kostenlos; Abrechnung und Abteilungsrechte gibt es in der Bezahlversion.",
          "Letzte getaggte Version: v3.1.0; der Hauptzweig enthält neuere Änderungen."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist RuoYi AI?",
        "anchor": "what-is"
      },
      {
        "label": "Bezugsquelle",
        "anchor": "get-it"
      },
      {
        "label": "Funktionen laut den Quellen",
        "anchor": "key-features"
      },
      {
        "label": "Für wen sich die App eignet",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und Ungeprüftes",
        "anchor": "limits"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
            "text": "RuoYi AI ist eine selbst gehostete Webanwendung, mit der Sie Assistenten bauen, die aus Ihren Dokumenten antworten."
          },
          {
            "type": "plain-terms",
            "text": "Sie richten einen Server ein, verbinden ein KI-Modell, laden Dokumente hoch und konfigurieren Assistenten im Browser."
          }
        ],
        "items": [
          "Letzter gelesener inhaltlicher Commit: 19. November 2026; Version v3.1.0 stammt vom 4. August 2026. Ein Veraltungshinweis entfällt.",
          "Technik: Spring Boot und Langchain4j, Vue-Oberflächen, MySQL, Redis sowie Milvus, Weaviate oder Qdrant.",
          "Der Datenschutz hängt von den gewählten Modellen ab: Ein Cloud-Anbieter erhält den Text, den Sie an ihn senden.",
          "Lizenz: MIT für die quelloffene Version."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Diese Rezension beruht auf öffentlichem Material und Code. PromptQuorum hat RuoYi AI nicht betrieben; Stabilität, Antwortqualität und Ressourcenbedarf sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "content": "**Behandeln Sie den Schnellstart als Demo, nicht als Produktivbetrieb.**",
        "items": [
          "Anmeldung: Die [README](https://github.com/ageerle/ruoyi-ai#readme) nennt für das Admin-Panel admin / admin123. Ändern Sie das beim ersten Start.",
          "Ports: Laut derselben Datei veröffentlicht das Standard-Compose auch MySQL, Redis, Weaviate und MinIO; Sie sollen die MySQL- und MinIO-Passwörter ändern und die Erreichbarkeit begrenzen.",
          "Passwörter: Die [Compose-Datei](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml) enthält voreingestellte Datenbank- und Speicherpasswörter.",
          "Sprache: Viel Material ist auf Chinesisch; eine englische Seite gibt es."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Was ist RuoYi AI?",
        "content": [
          "**RuoYi AI besteht aus Java-Backend, Admin-Oberfläche und Nutzeroberfläche.** Die Dokumentation beschreibt Modellverwaltung, Wissensdatenbanken mit Hybridsuche und Reranking, Agenten, Werkzeuge über MCP, Skills und eine Workflow-Fläche.",
          "Dazu kommen Medienfunktionen wie Bild-, Sprach- und Videoerzeugung über konfigurierte Anbieter sowie ein Arbeitsbereich für Kurzdramen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezugsquelle",
        "content": [
          "**Der dokumentierte Weg ist Docker Compose mit fertigen Images.**"
        ],
        "columns": [
          "Option",
          "Bezug"
        ],
        "rows": [
          {
            "Option": "Voraussetzungen",
            "Bezug": "Docker Engine unter Linux oder macOS oder Docker Desktop unter Windows, mit Compose V2"
          },
          {
            "Option": "Installation",
            "Bezug": "Repository klonen, Beispiel-`.env` kopieren, dann `docker compose pull` und `up -d`"
          },
          {
            "Option": "Preis",
            "Bezug": "Offene Version kostenlos; kommerzielle Quellcode-Lizenz für CNY 17.800 gelistet"
          },
          {
            "Option": "Website",
            "Bezug": "[doc.ruoyiai.chat](https://doc.ruoyiai.chat/en/)"
          },
          {
            "Option": "Datenschutzerklärung",
            "Bezug": "Auf der Dokumentationsseite nicht gefunden"
          },
          {
            "Option": "Quellcode",
            "Bezug": "[GitHub](https://github.com/ageerle/ruoyi-ai), MIT"
          }
        ],
        "note": "Mehrere Befehle und eine Konfigurationsdatei sind nötig. Die README nutzt im Beispiel die Version v3.1.0."
      },
      "features": {
        "id": "key-features",
        "title": "Funktionen laut den Quellen",
        "content": [
          "**Laut Projekt; nichts davon wurde getestet.**"
        ],
        "items": [
          "**Modellverwaltung** für OpenAI, DeepSeek, Qianwen, Zhipu, Ollama und eigene OpenAI-kompatible APIs.",
          "**Wissensdatenbanken** mit Parsing, Chunking, Embeddings, Reranking und Hybridsuche.",
          "**Agenten und Werkzeuge** mit MCP-Anbindung und wiederverwendbaren Skills.",
          "**Visuelle Workflows** aus Modellen, Suche, Bedingungen und externen Diensten.",
          "**Anbindung** von Anwendungen aus Dify, Coze, FastGPT und RAGFlow."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen sich die App eignet",
        "items": [
          "**Java-Teams**, die erweiterbaren Quellcode wollen.",
          "**Organisationen**, die den Stack auf eigenen Servern betreiben wollen.",
          "**Nutzer des RuoYi-Ökosystems**, die dessen Admin-Konventionen kennen."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Grenzen und Ungeprüftes",
        "items": [
          "**Betriebsaufwand.** Mehrere Dienste müssen laufen und aktualisiert werden.",
          "**Editionsgrenze.** Laut Vergleichsseite des Anbieters gehören Nutzungsabrechnung und Abteilungsrechte zur Bezahlversion.",
          "**Versionstakt.** Die neueste getaggte Version ist älter als der neueste Code im Hauptzweig.",
          "**Nicht geprüft:** RAM-Bedarf, Suchqualität und Sicherheit der Installation."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[MaxKB](/de/power-local-llm/maxkb-review)",
            "Plattformen": "Docker, selbst gehostet",
            "Lizenz": "GPL-3.0, Freemium",
            "Wichtigster Unterschied": "Wissensdatenbank- und Agentenplattform von 1Panel"
          },
          {
            "App": "[RAGFlow](/de/power-local-llm/ragflow-document-understanding-rag-review)",
            "Plattformen": "Docker, Linux",
            "Lizenz": "Apache 2.0, kostenlos",
            "Wichtigster Unterschied": "Schwerpunkt tiefe Dokumentanalyse mit Quellenangaben"
          },
          {
            "App": "[Dify](/de/power-local-llm/dify-ai-workflow-builder-review)",
            "Plattformen": "Docker, Web",
            "Lizenz": "Modifizierte Apache 2.0, Freemium",
            "Wichtigster Unterschied": "Workflow-Baukasten mit großem Plugin-Angebot"
          },
          {
            "App": "[FastGPT](/de/power-local-llm/fastgpt-review)",
            "Plattformen": "Docker, selbst gehostet",
            "Lizenz": "Apache-2.0 mit Auflagen, Freemium",
            "Wichtigster Unterschied": "RAG und visuelle Agenten-Workflows"
          }
        ],
        "note": "RuoYi AI passt, wenn Ihnen eine Java-Codebasis wichtig ist. Keines wurde im direkten Vergleich getestet; prüfen Sie die Lizenzen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist RuoYi AI nur für chinesische Nutzer?",
            "a": "Nein, es gibt eine englische Dokumentation, Teile des Materials und der Admin-Anleitungen sind aber chinesisch."
          },
          {
            "q": "Brauchen lokale Modelle einen API-Key?",
            "a": "Laut Modellanleitung kann das Schlüsselfeld bei lokalen Modellen ohne Anmeldung leer bleiben."
          },
          {
            "q": "Welche Vektordatenbanken gehen?",
            "a": "Die README nennt Milvus, Weaviate und Qdrant."
          },
          {
            "q": "Gibt es eine gehostete Demo?",
            "a": "Das Projekt listet Demoseiten mit QR-Code-Anmeldung; was Sie dort eingeben, verlässt Ihre eigene Infrastruktur."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "RuoYi AI ist eine breite MIT-lizenzierte Basis für Teams, die in Java entwickeln und einen Assistenten selbst hosten wollen. Rechnen Sie mit mehreren Diensten und härten Sie die Voreinstellungen vor dem Einsatz. PromptQuorum hat es nicht getestet."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[RuoYi AI documentation](https://doc.ruoyiai.chat/en/) — Funktionen und Modellanbieter.",
          "[README on GitHub](https://github.com/ageerle/ruoyi-ai#readme) — Aufbau, Einrichtung, Standard-Login und Ports.",
          "[One-click Compose file](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml) — Dienste und voreingestellte Passwörter.",
          "[Commercial edition page](https://doc.ruoyiai.chat/guide/commercial/) — offene gegen kommerzielle Version und Preis.",
          "[Release v3.1.0](https://github.com/ageerle/ruoyi-ai/releases/tag/v3.1.0) — neueste getaggte Version vom 4. August 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[MaxKB](/de/power-local-llm/maxkb-review) — eine Wissensdatenbank- und Agentenplattform.",
          "[RAGFlow](/de/power-local-llm/ragflow-document-understanding-rag-review) — Dokumentverständnis mit Quellenangaben.",
          "[Dify](/de/power-local-llm/dify-ai-workflow-builder-review) — ein KI-Workflow-Baukasten.",
          "[FastGPT](/de/power-local-llm/fastgpt-review) — eine RAG- und Workflow-Plattform.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der Katalog für lokale KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "RuoYi AI : changez d’abord les mots de passe",
    "seoTitle": "Test de RuoYi AI : changez d’abord les mots de passe",
    "intro": "RuoYi AI est une plateforme open source à backend Java pour créer des assistants IA avec bases de connaissances, agents et workflows. Cet article s’appuie sur la [documentation du projet](https://doc.ruoyiai.chat/en/), le README, le fichier Docker Compose et la page de l’édition commerciale, lus le 25 décembre 2026. PromptQuorum ne l’a ni installée ni testée.",
    "metaDescription": "Test de RuoYi AI : plateforme Java sous licence MIT pour agents et RAG. Le démarrage Docker rapide utilise un mot de passe admin et ouvre des ports.",
    "twitterDescription": "RuoYi AI est une plateforme Java auto-hébergée pour agents et RAG. Le démarrage rapide utilise des identifiants par défaut et ouvre des ports.",
    "audience": "Développeurs Java et équipes souhaitant héberger leur propre plateforme d’assistants avec base de connaissances.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ruoyi ai avis",
    "targetKeywords": [
      "ruoyi ai avis",
      "ruoyi-ai docker",
      "ruoyi ai ollama",
      "ruoyi ai mot de passe par défaut",
      "plateforme rag java",
      "plateforme agents ia auto-hébergée",
      "ruoyi ai ou dify"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RuoYi AI est une plateforme Java auto-hébergée sous licence MIT pour le chat, les bases de connaissances, les agents et les workflows visuels.** **Son démarrage Docker rapide utilise un mot de passe administrateur prédéfini et publie des ports de base de données : changez-les avant que d’autres n’accèdent au serveur.**",
    "quickAnswerTop": {
      "fr": {
        "question": "RuoYi AI peut-il utiliser des modèles locaux ?",
        "answer": "Oui. La documentation cite Ollama parmi les fournisseurs de modèles et le code contient des adaptateurs Ollama pour le chat et les embeddings. D’autres services compatibles OpenAI, y compris cloud, sont possibles.",
        "bullets": [
          "Fonctionne avec Docker Compose, plus MySQL, Redis et une base vectorielle.",
          "L’édition ouverte est gratuite ; facturation et droits par service sont dans l’édition commerciale.",
          "Dernière version étiquetée : v3.1.0 ; la branche principale est plus récente."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d'installer",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que RuoYi AI ?",
        "anchor": "what-is"
      },
      {
        "label": "Où l’obtenir",
        "anchor": "get-it"
      },
      {
        "label": "Fonctions décrites par les sources",
        "anchor": "key-features"
      },
      {
        "label": "À qui l’application convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et points non vérifiés",
        "anchor": "limits"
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
            "text": "RuoYi AI est une application web auto-hébergée pour créer des assistants qui répondent à partir de vos documents."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez un serveur, reliez un modèle d’IA, importez des documents et configurez les assistants dans le navigateur."
          }
        ],
        "items": [
          "Dernier commit substantiel lu : 19 novembre 2026 ; la version v3.1.0 date du 4 août 2026. Aucun avertissement d’abandon.",
          "Pile technique : Spring Boot et Langchain4j, interfaces Vue, MySQL, Redis et Milvus, Weaviate ou Qdrant.",
          "La confidentialité dépend des modèles choisis : un fournisseur cloud reçoit le texte que vous lui envoyez.",
          "Licence : MIT pour l’édition open source."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Cet article repose sur les documents publics et le code. PromptQuorum n’a pas déployé RuoYi AI : stabilité, qualité des réponses et consommation ne sont pas évaluées."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer",
        "content": "**Considérez le démarrage rapide comme une démonstration, pas une mise en production.**",
        "items": [
          "Identifiants : le [README](https://github.com/ageerle/ruoyi-ai#readme) indique admin / admin123 pour le panneau d’administration. Changez-le au premier démarrage.",
          "Ports : selon le même fichier, le Compose par défaut publie aussi MySQL, Redis, Weaviate et MinIO ; il demande de changer les mots de passe MySQL et MinIO et de limiter l’exposition.",
          "Mots de passe : le [fichier Compose](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml) contient des mots de passe prédéfinis pour la base et le stockage.",
          "Langue : une grande partie de la documentation est en chinois ; un site anglais existe."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "Qu'est-ce que RuoYi AI ?",
        "content": [
          "**RuoYi AI réunit un backend Java, un panneau d’administration et une interface utilisateur.** La documentation décrit la gestion des modèles, des bases de connaissances avec recherche hybride et reclassement, des agents, des outils via MCP, des skills et un éditeur de workflows.",
          "Il inclut aussi la génération d’images, de voix et de vidéo via les fournisseurs configurés, et un atelier de mini-séries."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Où l’obtenir",
        "content": [
          "**La voie documentée est Docker Compose avec des images prêtes.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Prérequis",
            "Comment l’obtenir": "Docker Engine sous Linux ou macOS, ou Docker Desktop sous Windows, avec Compose V2"
          },
          {
            "Option": "Installation",
            "Comment l’obtenir": "Cloner le dépôt, copier le `.env` d’exemple, puis `docker compose pull` et `up -d`"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Édition open source gratuite ; licence commerciale du code affichée à 17 800 CNY"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[doc.ruoyiai.chat](https://doc.ruoyiai.chat/en/)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "Aucune trouvée sur le site de documentation"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/ageerle/ruoyi-ai), MIT"
          }
        ],
        "note": "Plusieurs commandes et un fichier de configuration sont nécessaires. L’exemple du README utilise la version v3.1.0."
      },
      "features": {
        "id": "key-features",
        "title": "Fonctions décrites par les sources",
        "content": [
          "**Décrit par le projet ; rien n’a été testé.**"
        ],
        "items": [
          "**Gestion des modèles** pour OpenAI, DeepSeek, Qianwen, Zhipu, Ollama et des API compatibles OpenAI.",
          "**Bases de connaissances** avec analyse, découpage, embeddings, reclassement et recherche hybride.",
          "**Agents et outils** avec connexions MCP et skills réutilisables.",
          "**Workflows visuels** reliant modèles, recherche, conditions et services externes.",
          "**Connexion** aux applications Dify, Coze, FastGPT et RAGFlow."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui l’application convient",
        "items": [
          "**Équipes Java** voulant un code qu’elles peuvent étendre.",
          "**Organisations** voulant tout exécuter sur leurs serveurs.",
          "**Utilisateurs de l’écosystème RuoYi** déjà familiers de son administration."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites et points non vérifiés",
        "items": [
          "**Exploitation lourde.** Plusieurs services doivent tourner et être mis à jour.",
          "**Deux éditions.** La page comparative de l’éditeur réserve la facturation à l’usage et les droits par service à l’édition commerciale.",
          "**Rythme des versions.** La dernière version étiquetée est plus ancienne que le code de la branche principale.",
          "**Non vérifié :** mémoire requise, qualité de la recherche et sécurité du déploiement."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[MaxKB](/fr/power-local-llm/maxkb-review)",
            "Plateformes": "Docker, auto-hébergé",
            "Licence": "GPL-3.0, freemium",
            "Différence principale": "Plateforme de connaissances et d’agents de 1Panel"
          },
          {
            "Application": "[RAGFlow](/fr/power-local-llm/ragflow-document-understanding-rag-review)",
            "Plateformes": "Docker, Linux",
            "Licence": "Apache 2.0, gratuit",
            "Différence principale": "Analyse fine de documents avec citations"
          },
          {
            "Application": "[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review)",
            "Plateformes": "Docker, web",
            "Licence": "Apache 2.0 modifiée, freemium",
            "Différence principale": "Constructeur de workflows à large écosystème"
          },
          {
            "Application": "[FastGPT](/fr/power-local-llm/fastgpt-review)",
            "Plateformes": "Docker, auto-hébergé",
            "Licence": "Apache-2.0 avec conditions, freemium",
            "Différence principale": "RAG et workflows d’agents visuels"
          }
        ],
        "note": "Choisissez RuoYi AI si une base de code Java compte pour vous. Aucun n’a été comparé par des essais ; vérifiez les licences."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "RuoYi AI est-il réservé aux sinophones ?",
            "a": "Non, une documentation anglaise existe, mais une partie du contenu et des guides est en chinois."
          },
          {
            "q": "Les modèles locaux exigent-ils une clé ?",
            "a": "Selon le guide de configuration, le champ de clé peut rester vide pour un modèle local sans authentification."
          },
          {
            "q": "Quelles bases vectorielles ?",
            "a": "Le README cite Milvus, Weaviate et Qdrant."
          },
          {
            "q": "Existe-t-il une démo en ligne ?",
            "a": "Le projet liste des sites de démo avec connexion par QR code ; ce que vous y saisissez quitte votre infrastructure."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "RuoYi AI est une base large sous licence MIT pour les équipes Java qui veulent héberger elles-mêmes un assistant. Prévoyez plusieurs services et durcissez les réglages avant tout usage réel. PromptQuorum ne l’a pas testé."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[RuoYi AI documentation](https://doc.ruoyiai.chat/en/) — fonctions et fournisseurs de modèles.",
          "[README on GitHub](https://github.com/ageerle/ruoyi-ai#readme) — architecture, installation, identifiant par défaut et ports.",
          "[One-click Compose file](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml) — services et mots de passe prédéfinis.",
          "[Commercial edition page](https://doc.ruoyiai.chat/guide/commercial/) — éditions ouverte et commerciale, prix.",
          "[Release v3.1.0](https://github.com/ageerle/ruoyi-ai/releases/tag/v3.1.0) — dernière version étiquetée, 4 août 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[MaxKB](/fr/power-local-llm/maxkb-review) — une plateforme de connaissances et d’agents.",
          "[RAGFlow](/fr/power-local-llm/ragflow-document-understanding-rag-review) — compréhension de documents avec citations.",
          "[Dify](/fr/power-local-llm/dify-ai-workflow-builder-review) — un constructeur de workflows IA.",
          "[FastGPT](/fr/power-local-llm/fastgpt-review) — une plateforme RAG et de workflows.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "RuoYi AI: cambia primero las contraseñas",
    "seoTitle": "Análisis de RuoYi AI: cambia primero las contraseñas",
    "intro": "RuoYi AI es una plataforma de código abierto con backend en Java para crear asistentes de IA con bases de conocimiento, agentes y flujos de trabajo. Este análisis se basa en la [documentación del proyecto](https://doc.ruoyiai.chat/en/), el README, el archivo Docker Compose y la página de la edición comercial, leídos el 25 de diciembre de 2026. PromptQuorum no la ha instalado ni probado.",
    "metaDescription": "Análisis de RuoYi AI: plataforma Java con licencia MIT para agentes y RAG. El arranque rápido con Docker usa una clave de admin y abre puertos.",
    "twitterDescription": "RuoYi AI es una plataforma Java autoalojada para agentes y RAG. El arranque rápido usa credenciales por defecto y abre puertos. Revísalo antes.",
    "audience": "Desarrolladores Java y equipos que quieren su propia plataforma de asistentes con base de conocimiento.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ruoyi ai análisis",
    "targetKeywords": [
      "ruoyi ai análisis",
      "ruoyi-ai docker",
      "ruoyi ai ollama",
      "ruoyi ai contraseña por defecto",
      "plataforma rag java",
      "plataforma de agentes autoalojada",
      "ruoyi ai o dify"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RuoYi AI es una plataforma Java autoalojada con licencia MIT para chat, bases de conocimiento, agentes y flujos visuales.** **Su arranque rápido con Docker usa una contraseña de administrador predefinida y publica puertos de bases de datos: cámbialos antes de que otros lleguen al servidor.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿RuoYi AI puede usar modelos locales?",
        "answer": "Sí. La documentación cita Ollama entre los proveedores de modelos y el código incluye adaptadores de Ollama para chat y embeddings. También admite otros servicios compatibles con OpenAI, incluidos los de la nube.",
        "bullets": [
          "Se ejecuta con Docker Compose junto a MySQL, Redis y una base vectorial.",
          "La edición abierta es gratuita; la facturación y los permisos por departamento están en la edición comercial.",
          "Última versión etiquetada: v3.1.0; la rama principal tiene cambios posteriores."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es RuoYi AI?",
        "anchor": "what-is"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Funciones que describen las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y lo que no pudimos verificar",
        "anchor": "limits"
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
            "text": "RuoYi AI es una aplicación web autoalojada para crear asistentes que responden a partir de tus documentos."
          },
          {
            "type": "plain-terms",
            "text": "Montas un servidor, conectas un modelo de IA, subes documentos y configuras asistentes en el navegador."
          }
        ],
        "items": [
          "Último commit relevante leído: 19 de noviembre de 2026; la versión v3.1.0 es del 4 de agosto de 2026. No hay aviso de abandono.",
          "Tecnología: Spring Boot y Langchain4j, interfaces Vue, MySQL, Redis y Milvus, Weaviate o Qdrant.",
          "La privacidad depende de los modelos que configures: un proveedor en la nube recibe el texto que le envías.",
          "Licencia: MIT para la edición abierta."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se apoya en material público y en el código. PromptQuorum no desplegó RuoYi AI: no valora estabilidad, calidad de respuestas ni consumo."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Trata el arranque rápido como una demostración, no como producción.**",
        "items": [
          "Acceso: el [README](https://github.com/ageerle/ruoyi-ai#readme) indica admin / admin123 para el panel de administración. Cámbialo al empezar.",
          "Puertos: según el mismo archivo, el Compose por defecto también publica MySQL, Redis, Weaviate y MinIO, y pide cambiar las contraseñas de MySQL y MinIO y limitar la exposición.",
          "Contraseñas: el [archivo Compose](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml) incluye contraseñas predefinidas de base de datos y almacenamiento.",
          "Idioma: gran parte de la documentación está en chino; hay un sitio en inglés."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "¿Qué es RuoYi AI?",
        "content": [
          "**RuoYi AI reúne un backend Java, un panel de administración y una interfaz de usuario.** La documentación describe gestión de modelos, bases de conocimiento con búsqueda híbrida y reordenación, agentes, herramientas por MCP, skills y un lienzo de flujos.",
          "Incluye además generación de imágenes, voz y vídeo mediante proveedores configurados, y un espacio para microseries."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**La vía documentada es Docker Compose con imágenes ya compiladas.**"
        ],
        "columns": [
          "Opción",
          "Cómo conseguirlo"
        ],
        "rows": [
          {
            "Opción": "Requisitos",
            "Cómo conseguirlo": "Docker Engine en Linux o macOS, o Docker Desktop en Windows, con Compose V2"
          },
          {
            "Opción": "Instalación",
            "Cómo conseguirlo": "Clonar el repositorio, copiar el `.env` de ejemplo y ejecutar `docker compose pull` y `up -d`"
          },
          {
            "Opción": "Precio",
            "Cómo conseguirlo": "Edición abierta gratuita; licencia comercial del código anunciada a 17.800 CNY"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[doc.ruoyiai.chat](https://doc.ruoyiai.chat/en/)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo conseguirlo": "No se encontró en el sitio de documentación"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/ageerle/ruoyi-ai), MIT"
          }
        ],
        "note": "Hacen falta varios comandos y un archivo de configuración. El ejemplo del README usa la versión v3.1.0."
      },
      "features": {
        "id": "key-features",
        "title": "Funciones que describen las fuentes",
        "content": [
          "**Según el proyecto; nada se ha probado.**"
        ],
        "items": [
          "**Gestión de modelos** para OpenAI, DeepSeek, Qianwen, Zhipu, Ollama y API propias compatibles con OpenAI.",
          "**Bases de conocimiento** con análisis, fragmentación, embeddings, reordenación y búsqueda híbrida.",
          "**Agentes y herramientas** con conexiones MCP y skills reutilizables.",
          "**Flujos visuales** que enlazan modelos, búsqueda, condiciones y servicios externos.",
          "**Conexión** con aplicaciones de Dify, Coze, FastGPT y RAGFlow."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Equipos Java** que quieren código que puedan ampliar.",
          "**Organizaciones** que quieren ejecutar todo en sus servidores.",
          "**Usuarios del ecosistema RuoYi** que ya conocen su administración."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Límites y lo que no pudimos verificar",
        "items": [
          "**Carga operativa.** Hay varios servicios que mantener y actualizar.",
          "**Dos ediciones.** La comparativa del proveedor sitúa la facturación por uso y los permisos por departamento en la edición comercial.",
          "**Ritmo de versiones.** La última versión etiquetada es anterior al código de la rama principal.",
          "**Sin verificar:** memoria necesaria, calidad de la búsqueda y seguridad del despliegue."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[MaxKB](/es/power-local-llm/maxkb-review)",
            "Plataformas": "Docker, autoalojado",
            "Licencia": "GPL-3.0, freemium",
            "Diferencia principal": "Plataforma de conocimiento y agentes de 1Panel"
          },
          {
            "Aplicación": "[RAGFlow](/es/power-local-llm/ragflow-document-understanding-rag-review)",
            "Plataformas": "Docker, Linux",
            "Licencia": "Apache 2.0, gratis",
            "Diferencia principal": "Análisis profundo de documentos con citas"
          },
          {
            "Aplicación": "[Dify](/es/power-local-llm/dify-ai-workflow-builder-review)",
            "Plataformas": "Docker, web",
            "Licencia": "Apache 2.0 modificada, freemium",
            "Diferencia principal": "Constructor de flujos con amplio ecosistema"
          },
          {
            "Aplicación": "[FastGPT](/es/power-local-llm/fastgpt-review)",
            "Plataformas": "Docker, autoalojado",
            "Licencia": "Apache-2.0 con condiciones, freemium",
            "Diferencia principal": "RAG y flujos de agentes visuales"
          }
        ],
        "note": "Elige RuoYi AI si te importa una base de código en Java. No se han probado entre sí; revisa las licencias."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Es solo para hablantes de chino?",
            "a": "No, hay documentación en inglés, aunque parte del material y de las guías está en chino."
          },
          {
            "q": "¿Los modelos locales necesitan clave?",
            "a": "Según la guía de configuración, el campo de clave puede quedar vacío en modelos locales sin autenticación."
          },
          {
            "q": "¿Qué bases vectoriales admite?",
            "a": "El README cita Milvus, Weaviate y Qdrant."
          },
          {
            "q": "¿Hay demo en línea?",
            "a": "El proyecto enlaza demos con acceso por código QR; lo que escribas allí sale de tu infraestructura."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "RuoYi AI es una base amplia con licencia MIT para equipos que desarrollan en Java y quieren alojar su asistente. Cuenta con varios servicios y endurece los valores por defecto antes de usarlo. PromptQuorum no lo ha probado."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[RuoYi AI documentation](https://doc.ruoyiai.chat/en/) — funciones y proveedores de modelos.",
          "[README on GitHub](https://github.com/ageerle/ruoyi-ai#readme) — arquitectura, instalación, acceso por defecto y puertos.",
          "[One-click Compose file](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml) — servicios y contraseñas predefinidas.",
          "[Commercial edition page](https://doc.ruoyiai.chat/guide/commercial/) — edición abierta y comercial, precio.",
          "[Release v3.1.0](https://github.com/ageerle/ruoyi-ai/releases/tag/v3.1.0) — última versión etiquetada, 4 de agosto de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[MaxKB](/es/power-local-llm/maxkb-review) — una plataforma de conocimiento y agentes.",
          "[RAGFlow](/es/power-local-llm/ragflow-document-understanding-rag-review) — comprensión de documentos con citas.",
          "[Dify](/es/power-local-llm/dify-ai-workflow-builder-review) — un constructor de flujos de IA.",
          "[FastGPT](/es/power-local-llm/fastgpt-review) — una plataforma RAG y de flujos.",
          "[Directorio de software LLM local](/es/directory) — el catálogo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "RuoYi AI: troque primeiro as senhas padrão",
    "seoTitle": "Análise do RuoYi AI: troque primeiro as senhas padrão",
    "intro": "O RuoYi AI é uma plataforma de código aberto com backend em Java para criar assistentes de IA com bases de conhecimento, agentes e fluxos de trabalho. Esta análise usa a [documentação do projeto](https://doc.ruoyiai.chat/en/), o README, o arquivo Docker Compose e a página da edição comercial, lidos em 25 de dezembro de 2026. A PromptQuorum não o instalou nem testou.",
    "metaDescription": "Análise do RuoYi AI: plataforma Java com licença MIT para agentes e RAG. O início rápido com Docker usa senha de admin padrão e abre portas.",
    "twitterDescription": "O RuoYi AI é uma plataforma Java auto-hospedada para agentes e RAG. O início rápido usa logins padrão e abre portas de banco. Confira antes.",
    "audience": "Desenvolvedores Java e equipes que querem uma plataforma própria de assistentes com base de conhecimento.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ruoyi ai análise",
    "targetKeywords": [
      "ruoyi ai análise",
      "ruoyi-ai docker",
      "ruoyi ai ollama",
      "ruoyi ai senha padrão",
      "plataforma rag java",
      "plataforma de agentes auto-hospedada",
      "ruoyi ai ou dify"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O RuoYi AI é uma plataforma Java auto-hospedada com licença MIT para chat, bases de conhecimento, agentes e fluxos visuais.** **O início rápido com Docker usa uma senha de administrador predefinida e publica portas de banco de dados: troque as duas coisas antes que outros alcancem o servidor.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O RuoYi AI usa modelos locais?",
        "answer": "Sim. A documentação cita o Ollama entre os provedores de modelos e o código traz adaptadores do Ollama para chat e embeddings. Também aceita outros serviços compatíveis com OpenAI, inclusive na nuvem.",
        "bullets": [
          "Roda com Docker Compose, junto com MySQL, Redis e um banco vetorial.",
          "A edição aberta é gratuita; cobrança e permissões por departamento ficam na edição comercial.",
          "Última versão marcada: v3.1.0; o ramo principal tem mudanças mais novas."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o RuoYi AI?",
        "anchor": "what-is"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Recursos descritos nas fontes",
        "anchor": "key-features"
      },
      {
        "label": "Para quem é",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e o que não verificamos",
        "anchor": "limits"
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
            "text": "O RuoYi AI é um aplicativo web auto-hospedado para criar assistentes que respondem com base nos seus documentos."
          },
          {
            "type": "plain-terms",
            "text": "Você monta um servidor, conecta um modelo de IA, envia documentos e configura assistentes no navegador."
          }
        ],
        "items": [
          "Último commit relevante lido: 19 de novembro de 2026; a versão v3.1.0 é de 4 de agosto de 2026. Não há aviso de abandono.",
          "Tecnologia: Spring Boot e Langchain4j, interfaces em Vue, MySQL, Redis e Milvus, Weaviate ou Qdrant.",
          "A privacidade depende dos modelos configurados: um provedor na nuvem recebe o texto que você envia.",
          "Licença: MIT na edição aberta."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia em material público e no código. A PromptQuorum não implantou o RuoYi AI e não avalia estabilidade, qualidade das respostas nem consumo."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "content": "**Trate o início rápido como demonstração, não como produção.**",
        "items": [
          "Login: o [README](https://github.com/ageerle/ruoyi-ai#readme) informa admin / admin123 para o painel. Troque na primeira execução.",
          "Portas: segundo o mesmo arquivo, o Compose padrão também publica MySQL, Redis, Weaviate e MinIO, e pede para trocar as senhas do MySQL e do MinIO e limitar a exposição.",
          "Senhas: o [arquivo Compose](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml) traz senhas predefinidas de banco e armazenamento.",
          "Idioma: boa parte da documentação está em chinês; há um site em inglês."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "O que é o RuoYi AI?",
        "content": [
          "**O RuoYi AI reúne backend Java, painel de administração e interface do usuário.** A documentação descreve gestão de modelos, bases de conhecimento com busca híbrida e reordenação, agentes, ferramentas via MCP, skills e um editor de fluxos.",
          "Inclui ainda geração de imagem, voz e vídeo por provedores configurados e um espaço para minisséries."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O caminho documentado é o Docker Compose com imagens prontas.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Requisitos",
            "Como obter": "Docker Engine no Linux ou macOS, ou Docker Desktop no Windows, com Compose V2"
          },
          {
            "Opção": "Instalação",
            "Como obter": "Clonar o repositório, copiar o `.env` de exemplo e rodar `docker compose pull` e `up -d`"
          },
          {
            "Opção": "Preço",
            "Como obter": "Edição aberta grátis; licença comercial do código anunciada por CNY 17.800"
          },
          {
            "Opção": "Site",
            "Como obter": "[doc.ruoyiai.chat](https://doc.ruoyiai.chat/en/)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Não encontrada no site de documentação"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/ageerle/ruoyi-ai), MIT"
          }
        ],
        "note": "São necessários vários comandos e um arquivo de configuração. O exemplo do README usa a versão v3.1.0."
      },
      "features": {
        "id": "key-features",
        "title": "Recursos descritos nas fontes",
        "content": [
          "**Segundo o projeto; nada foi testado.**"
        ],
        "items": [
          "**Gestão de modelos** para OpenAI, DeepSeek, Qianwen, Zhipu, Ollama e APIs próprias compatíveis com OpenAI.",
          "**Bases de conhecimento** com leitura, divisão, embeddings, reordenação e busca híbrida.",
          "**Agentes e ferramentas** com conexões MCP e skills reutilizáveis.",
          "**Fluxos visuais** ligando modelos, busca, condições e serviços externos.",
          "**Conexão** com aplicações do Dify, Coze, FastGPT e RAGFlow."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem é",
        "items": [
          "**Equipes Java** que querem código extensível.",
          "**Organizações** que querem rodar tudo nos próprios servidores.",
          "**Usuários do ecossistema RuoYi** que já conhecem sua administração."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "Limites e o que não verificamos",
        "items": [
          "**Peso operacional.** Vários serviços precisam rodar e ser atualizados.",
          "**Duas edições.** A comparação do fornecedor coloca cobrança por uso e permissões por departamento na edição comercial.",
          "**Ritmo de versões.** A última versão marcada é anterior ao código do ramo principal.",
          "**Não verificado:** memória necessária, qualidade da busca e segurança da implantação."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[MaxKB](/pt/power-local-llm/maxkb-review)",
            "Plataformas": "Docker, auto-hospedado",
            "Licença": "GPL-3.0, freemium",
            "Principal diferença": "Plataforma de conhecimento e agentes da 1Panel"
          },
          {
            "Aplicativo": "[RAGFlow](/pt/power-local-llm/ragflow-document-understanding-rag-review)",
            "Plataformas": "Docker, Linux",
            "Licença": "Apache 2.0, grátis",
            "Principal diferença": "Análise profunda de documentos com citações"
          },
          {
            "Aplicativo": "[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review)",
            "Plataformas": "Docker, web",
            "Licença": "Apache 2.0 modificada, freemium",
            "Principal diferença": "Construtor de fluxos com amplo ecossistema"
          },
          {
            "Aplicativo": "[FastGPT](/pt/power-local-llm/fastgpt-review)",
            "Plataformas": "Docker, auto-hospedado",
            "Licença": "Apache-2.0 com condições, freemium",
            "Principal diferença": "RAG e fluxos visuais de agentes"
          }
        ],
        "note": "Escolha o RuoYi AI se uma base de código Java importa para você. Eles não foram testados lado a lado; confira as licenças."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "É só para quem lê chinês?",
            "a": "Não, há documentação em inglês, mas parte do material e dos guias está em chinês."
          },
          {
            "q": "Modelos locais precisam de chave?",
            "a": "Segundo o guia de configuração, o campo da chave pode ficar vazio em modelos locais sem autenticação."
          },
          {
            "q": "Quais bancos vetoriais são aceitos?",
            "a": "O README cita Milvus, Weaviate e Qdrant."
          },
          {
            "q": "Existe demonstração on-line?",
            "a": "O projeto lista sites de demonstração com login por QR code; o que você digitar ali sai da sua infraestrutura."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O RuoYi AI é uma base ampla com licença MIT para equipes que desenvolvem em Java e querem hospedar o próprio assistente. Conte com vários serviços e reforce os padrões antes do uso real. A PromptQuorum não o testou."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[RuoYi AI documentation](https://doc.ruoyiai.chat/en/) — recursos e provedores de modelos.",
          "[README on GitHub](https://github.com/ageerle/ruoyi-ai#readme) — arquitetura, instalação, login padrão e portas.",
          "[One-click Compose file](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml) — serviços e senhas predefinidas.",
          "[Commercial edition page](https://doc.ruoyiai.chat/guide/commercial/) — edição aberta e comercial, preço.",
          "[Release v3.1.0](https://github.com/ageerle/ruoyi-ai/releases/tag/v3.1.0) — última versão marcada, 4 de agosto de 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[MaxKB](/pt/power-local-llm/maxkb-review) — uma plataforma de conhecimento e agentes.",
          "[RAGFlow](/pt/power-local-llm/ragflow-document-understanding-rag-review) — compreensão de documentos com citações.",
          "[Dify](/pt/power-local-llm/dify-ai-workflow-builder-review) — um construtor de fluxos de IA.",
          "[FastGPT](/pt/power-local-llm/fastgpt-review) — uma plataforma de RAG e fluxos.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "RuoYi AIレビュー：初期パスワードを変更",
    "seoTitle": "RuoYi AIレビュー：初期パスワードは必ず変更",
    "intro": "RuoYi AIは、ナレッジベース・エージェント・ワークフローを備えたAIアシスタントを作る、Javaバックエンドのオープンソース基盤です。本記事は[公式ドキュメント](https://doc.ruoyiai.chat/en/)、README、Docker Composeファイル、商用版ページを2026年12月25日に読んで作成しました。PromptQuorumは導入も検証もしていません。",
    "metaDescription": "RuoYi AIレビュー。エージェントとRAG向けのMITライセンスのJava基盤です。Dockerの簡易手順は管理者の初期パスワードを使い、データベースのポートも公開するため変更が必要です。",
    "twitterDescription": "RuoYi AIは自前で運用するJava製のエージェント・RAG基盤です。簡易手順は初期アカウントとDBポート公開のままなので、先に確認してください。",
    "audience": "ナレッジベース付きのAIアシスタント基盤を自前で運用したいJava開発者やチーム。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ruoyi ai レビュー",
    "targetKeywords": [
      "ruoyi ai レビュー",
      "ruoyi-ai docker",
      "ruoyi ai ollama",
      "ruoyi ai 初期パスワード",
      "java rag 基盤",
      "セルフホスト AIエージェント",
      "ruoyi ai dify 違い"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RuoYi AIは、チャット、ナレッジベース、エージェント、ビジュアルワークフローを備えた、MITライセンスのセルフホスト型Java基盤です。** **Dockerの簡易手順は管理者の初期パスワードを使いデータベースのポートも公開するため、他者が接続できる前に両方を変更してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "RuoYi AIはローカルモデルを使えますか",
        "answer": "はい。ドキュメントはモデル提供元にOllamaを挙げ、コードにもOllamaのチャットと埋め込みのアダプターがあります。クラウドを含むOpenAI互換サービスも指定できます。",
        "bullets": [
          "MySQL、Redis、ベクトルDBとともにDocker Composeで動かします。",
          "オープン版は無料で、課金管理や部門権限は商用版にあります。",
          "最新のタグ付きリリースはv3.1.0で、mainブランチはより新しい内容です。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "インストール前の確認",
        "anchor": "before-you-install"
      },
      {
        "label": "RuoYi AIとは",
        "anchor": "what-is"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "情報源が示す機能",
        "anchor": "key-features"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "制約と未確認の点",
        "anchor": "limits"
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
        "label": "評価",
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
            "text": "RuoYi AIは、自社の文書から回答するアシスタントを作る自前運用のWebアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "サーバーを立て、AIモデルを接続し、文書を登録してブラウザでアシスタントを設定します。"
          }
        ],
        "items": [
          "確認した最後の実質的なコミットは2026年11月19日、v3.1.0は2026年8月4日公開です。更新停止の警告は対象外です。",
          "構成はSpring BootとLangchain4j、Vueの画面、MySQL、Redis、Milvus・Weaviate・Qdrantです。",
          "プライバシーは設定するモデル次第で、クラウド提供元には送った文章が届きます。",
          "オープンソース版のライセンスはMITです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事は公開資料とコードに基づきます。PromptQuorumは運用していないため、安定性、回答品質、資源使用量は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前の確認",
        "content": "**簡易手順は本番向けではなく、お試し用と考えてください。**",
        "items": [
          "ログイン：[README](https://github.com/ageerle/ruoyi-ai#readme)は管理画面のログインをadmin / admin123と記載しています。初回に変更してください。",
          "ポート：同じ文書によると、標準のComposeはMySQL、Redis、Weaviate、MinIOも公開し、MySQLとMinIOのパスワード変更と公開範囲の制限を求めています。",
          "パスワード：[Composeファイル](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml)にはDBとストレージの既定パスワードが書かれています。",
          "言語：資料の多くは中国語で、英語版サイトもあります。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "RuoYi AIとは",
        "content": [
          "**RuoYi AIはJavaのバックエンド、管理画面、利用者画面で構成されます。** ドキュメントはモデル管理、ハイブリッド検索と再ランキングを備えたナレッジベース、エージェント、MCPによるツール、スキル、ワークフロー画面を説明しています。",
          "設定した提供元を使う画像・音声・動画の生成や、短編ドラマ用の作業画面もあります。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**案内されている方法は、ビルド済みイメージを使うDocker Composeです。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "要件",
            "入手方法": "LinuxかmacOSのDocker Engine、またはWindowsのDocker Desktop（Compose V2）"
          },
          {
            "項目": "導入",
            "入手方法": "リポジトリを取得し、例の`.env`をコピーして`docker compose pull`と`up -d`"
          },
          {
            "項目": "価格",
            "入手方法": "オープン版は無料。商用ソースライセンスは17,800人民元と掲載"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[doc.ruoyiai.chat](https://doc.ruoyiai.chat/en/)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "ドキュメントサイトに見当たりません"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/ageerle/ruoyi-ai)、MIT"
          }
        ],
        "note": "複数のコマンドと設定ファイルが必要です。READMEの例はv3.1.0を使っています。"
      },
      "features": {
        "id": "key-features",
        "title": "情報源が示す機能",
        "content": [
          "**以下はプロジェクトの説明で、検証はしていません。**"
        ],
        "items": [
          "**モデル管理**：OpenAI、DeepSeek、Qianwen、Zhipu、Ollama、独自のOpenAI互換API。",
          "**ナレッジベース**：文書解析、分割、埋め込み、再ランキング、ハイブリッド検索。",
          "**エージェントとツール**：MCP接続と再利用できるスキル。",
          "**ビジュアルワークフロー**：モデル、検索、条件分岐、外部サービスを接続。",
          "**外部アプリ接続**：Dify、Coze、FastGPT、RAGFlow。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**拡張できるソースが欲しいJavaチーム**。",
          "**自社サーバーで一式を動かしたい組織**。",
          "**RuoYi系の管理画面に慣れた利用者**。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "制約と未確認の点",
        "items": [
          "**運用負荷**：複数のサービスを動かし更新する必要があります。",
          "**版の差**：提供元の比較ページは、利用量課金と部門権限を商用版に分類しています。",
          "**リリース間隔**：最新のタグはmainブランチの最新コードより古いものです。",
          "**未確認**：必要メモリ、検索品質、構成の安全性。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応環境",
          "ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[MaxKB](/ja/power-local-llm/maxkb-review)",
            "対応環境": "Docker、セルフホスト",
            "ライセンス": "GPL-3.0・フリーミアム",
            "主な違い": "1Panelのナレッジベース兼エージェント基盤"
          },
          {
            "アプリ": "[RAGFlow](/ja/power-local-llm/ragflow-document-understanding-rag-review)",
            "対応環境": "Docker、Linux",
            "ライセンス": "Apache 2.0・無料",
            "主な違い": "出典付きの高度な文書解析が中心"
          },
          {
            "アプリ": "[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review)",
            "対応環境": "Docker、Web",
            "ライセンス": "改変Apache 2.0・フリーミアム",
            "主な違い": "プラグインが豊富なワークフロー構築"
          },
          {
            "アプリ": "[FastGPT](/ja/power-local-llm/fastgpt-review)",
            "対応環境": "Docker、セルフホスト",
            "ライセンス": "条件付きApache-2.0・フリーミアム",
            "主な違い": "RAGとビジュアルなエージェントワークフロー"
          }
        ],
        "note": "Javaのコードベースを重視するならRuoYi AIが候補です。比較テストはしていないため、ライセンスを各自確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "中国語話者専用ですか",
            "a": "いいえ。英語版ドキュメントがありますが、一部の資料と管理手順は中国語です。"
          },
          {
            "q": "ローカルモデルにAPIキーは必要ですか",
            "a": "モデル設定ガイドによると、認証のないローカルモデルはキー欄を空にできます。"
          },
          {
            "q": "対応するベクトルDBは",
            "a": "READMEはMilvus、Weaviate、Qdrantを挙げています。"
          },
          {
            "q": "オンラインのデモはありますか",
            "a": "QRコードでログインするデモサイトがあります。入力内容は自社環境の外に送られます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "評価",
        "content": "RuoYi AIは、Javaで開発しアシスタントを自前運用したいチーム向けの、MITライセンスの幅広い土台です。複数サービスの運用と、利用前の初期設定の堅牢化が必要です。PromptQuorumは検証していません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[RuoYi AI documentation](https://doc.ruoyiai.chat/en/) — 機能とモデル提供元。",
          "[README on GitHub](https://github.com/ageerle/ruoyi-ai#readme) — 構成、導入、初期ログインとポート。",
          "[One-click Compose file](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml) — サービスと既定パスワード。",
          "[Commercial edition page](https://doc.ruoyiai.chat/guide/commercial/) — オープン版と商用版、価格。",
          "[Release v3.1.0](https://github.com/ageerle/ruoyi-ai/releases/tag/v3.1.0) — 2026年8月4日の最新タグ。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[MaxKB](/ja/power-local-llm/maxkb-review) — ナレッジベースとエージェントの基盤。",
          "[RAGFlow](/ja/power-local-llm/ragflow-document-understanding-rag-review) — 出典を示す文書理解。",
          "[Dify](/ja/power-local-llm/dify-ai-workflow-builder-review) — AIワークフロー構築ツール。",
          "[FastGPT](/ja/power-local-llm/fastgpt-review) — RAGとワークフローの基盤。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "RuoYi AI 评测：请先修改默认密码",
    "seoTitle": "RuoYi AI 评测：部署完成后请先修改默认密码",
    "intro": "RuoYi AI 是一个开源平台，基于 Java 后端构建带知识库、智能体和工作流的 AI 助手。本文依据[项目文档](https://doc.ruoyiai.chat/)、README、Docker Compose 文件和商业版页面撰写，均于 2026 年 12 月 25 日阅读。PromptQuorum 未安装或测试过它。",
    "metaDescription": "RuoYi AI 评测：MIT 许可的 Java 平台，用于智能体与 RAG。Docker 快速部署使用默认管理员密码，并公开数据库端口，上线前务必修改密码并限制端口访问范围。",
    "twitterDescription": "RuoYi AI 是可自托管的 Java 智能体与 RAG 平台。快速部署使用默认账号并开放数据库端口，请先检查。",
    "audience": "想自行部署带知识库的 AI 助手平台的 Java 开发者和团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ruoyi ai 评测",
    "targetKeywords": [
      "ruoyi ai 评测",
      "ruoyi-ai docker 部署",
      "ruoyi ai ollama",
      "ruoyi ai 默认密码",
      "java rag 平台",
      "私有化部署 ai 智能体",
      "ruoyi ai 和 dify 区别"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RuoYi AI 是一个 MIT 许可、可自托管的 Java 平台，提供对话、知识库、智能体和可视化工作流。** **其 Docker 快速部署使用预设的管理员密码并公开数据库端口，请在他人可访问服务器之前修改两者。**",
    "quickAnswerTop": {
      "zh": {
        "question": "RuoYi AI 能使用本地模型吗？",
        "answer": "可以。文档将 Ollama 列为模型厂商之一，代码中也有 Ollama 的对话和向量适配器。也可以接入其他兼容 OpenAI 的服务，包括云端服务。",
        "bullets": [
          "用 Docker Compose 运行，搭配 MySQL、Redis 和向量数据库。",
          "开源版免费；计费和部门权限在商业版中。",
          "最新的版本标签为 v3.1.0，主分支代码更新。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 RuoYi AI？",
        "anchor": "what-is"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "资料中描述的功能",
        "anchor": "key-features"
      },
      {
        "label": "适合谁",
        "anchor": "who-should-use"
      },
      {
        "label": "局限与未能核实的内容",
        "anchor": "limits"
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
            "text": "RuoYi AI 是一个自托管的网页应用，用于构建基于您文档回答问题的助手。"
          },
          {
            "type": "plain-terms",
            "text": "搭建服务器，接入 AI 模型，上传文档，然后在浏览器里配置助手。"
          }
        ],
        "items": [
          "读到的最后一次实质提交在 2026 年 11 月 19 日，v3.1.0 发布于 2026 年 8 月 4 日，不适用停更警告。",
          "技术栈：Spring Boot 与 Langchain4j、Vue 前端、MySQL、Redis，以及 Milvus、Weaviate 或 Qdrant。",
          "隐私取决于所配置的模型：云端厂商会收到您发送的文本。",
          "开源版许可证为 MIT。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文基于公开资料和代码。PromptQuorum 未部署 RuoYi AI，因此不评价稳定性、回答质量和资源占用。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "content": "**请把快速部署当作演示环境，而不是生产环境。**",
        "items": [
          "登录：[README](https://github.com/ageerle/ruoyi-ai#readme)给出管理端账号 admin / admin123，首次启动即应修改。",
          "端口：同一文件说明默认 Compose 还会公开 MySQL、Redis、Weaviate 和 MinIO，并要求修改 MySQL 和 MinIO 密码、限制访问范围。",
          "密码：[Compose 文件](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml)内含数据库和存储的预设密码。",
          "语言：大量资料为中文，另有英文站点。"
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "什么是 RuoYi AI？",
        "content": [
          "**RuoYi AI 由 Java 后端、管理端和用户端组成。** 文档介绍了模型管理、带混合检索和重排的知识库、智能体、MCP 工具、技能和流程画布。",
          "还包括通过已配置厂商生成图片、语音和视频的功能，以及短剧工作台。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**官方给出的方式是使用预构建镜像的 Docker Compose。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "环境要求",
            "获取方式": "Linux 或 macOS 上的 Docker Engine，或 Windows 上的 Docker Desktop，均需 Compose V2"
          },
          {
            "项目": "安装",
            "获取方式": "克隆仓库，复制示例 `.env`，执行 `docker compose pull` 和 `up -d`"
          },
          {
            "项目": "价格",
            "获取方式": "开源版免费；商业版源码标价 17,800 元"
          },
          {
            "项目": "官网",
            "获取方式": "[doc.ruoyiai.chat](https://doc.ruoyiai.chat/)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "文档站上未找到"
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/ageerle/ruoyi-ai)，MIT"
          }
        ],
        "note": "需要执行多条命令并编辑配置文件。README 示例使用 v3.1.0。"
      },
      "features": {
        "id": "key-features",
        "title": "资料中描述的功能",
        "content": [
          "**以下来自项目说明，均未测试。**"
        ],
        "items": [
          "**模型管理**：OpenAI、DeepSeek、千问、智谱、Ollama 以及自定义兼容 OpenAI 的接口。",
          "**知识库**：文档解析、分块、向量化、重排和混合检索。",
          "**智能体与工具**：MCP 连接和可复用的技能。",
          "**可视化工作流**：串联模型、检索、条件分支和外部服务。",
          "**应用接入**：Dify、Coze、FastGPT 和 RAGFlow。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁",
        "items": [
          "**需要可扩展源码的 Java 团队**。",
          "**希望在自有服务器运行整套系统的组织**。",
          "**熟悉若依管理端习惯的用户**。"
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "局限与未能核实的内容",
        "items": [
          "**运维负担**：需要运行并更新多项服务。",
          "**版本区分**：厂商对比页将用量计费和部门权限归入商业版。",
          "**发版节奏**：最新版本标签早于主分支最新代码。",
          "**未核实**：内存需求、检索质量和部署安全性。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "竞品与替代方案",
        "columns": [
          "应用",
          "平台",
          "许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[MaxKB](/zh/power-local-llm/maxkb-review)",
            "平台": "Docker，自托管",
            "许可证": "GPL-3.0，免费增值",
            "主要区别": "1Panel 的知识库与智能体平台"
          },
          {
            "应用": "[RAGFlow](/zh/power-local-llm/ragflow-document-understanding-rag-review)",
            "平台": "Docker、Linux",
            "许可证": "Apache 2.0，免费",
            "主要区别": "侧重带引用的深度文档解析"
          },
          {
            "应用": "[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review)",
            "平台": "Docker、网页",
            "许可证": "修改版 Apache 2.0，免费增值",
            "主要区别": "插件生态丰富的工作流构建器"
          },
          {
            "应用": "[FastGPT](/zh/power-local-llm/fastgpt-review)",
            "平台": "Docker，自托管",
            "许可证": "附条件 Apache-2.0，免费增值",
            "主要区别": "RAG 与可视化智能体工作流"
          }
        ],
        "note": "如果看重 Java 代码库，可选 RuoYi AI。以上产品未做对比测试，请核对各自许可证。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "只能中文用户使用吗？",
            "a": "不是，有英文文档，但部分资料和管理指南是中文。"
          },
          {
            "q": "本地模型需要 API 密钥吗？",
            "a": "模型配置指南说明，无需鉴权的本地模型可以不填密钥。"
          },
          {
            "q": "支持哪些向量数据库？",
            "a": "README 列出 Milvus、Weaviate 和 Qdrant。"
          },
          {
            "q": "有在线演示吗？",
            "a": "项目列出了扫码登录的演示站点；在那里输入的内容会离开您自己的环境。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "RuoYi AI 是一套功能较广的 MIT 许可底座，适合用 Java 开发并自行托管助手的团队。需要运行多项服务，并在正式使用前加固默认配置。PromptQuorum 未测试过它。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[RuoYi AI documentation](https://doc.ruoyiai.chat/en/) — 功能与模型厂商。",
          "[README on GitHub](https://github.com/ageerle/ruoyi-ai#readme) — 架构、部署、默认账号与端口。",
          "[One-click Compose file](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml) — 服务与预设密码。",
          "[Commercial edition page](https://doc.ruoyiai.chat/guide/commercial/) — 开源版与商业版及价格。",
          "[Release v3.1.0](https://github.com/ageerle/ruoyi-ai/releases/tag/v3.1.0) — 2026 年 8 月 4 日的最新版本标签。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[MaxKB](/zh/power-local-llm/maxkb-review) — 知识库与智能体平台。",
          "[RAGFlow](/zh/power-local-llm/ragflow-document-understanding-rag-review) — 带引用的文档理解。",
          "[Dify](/zh/power-local-llm/dify-ai-workflow-builder-review) — AI 工作流构建器。",
          "[FastGPT](/zh/power-local-llm/fastgpt-review) — RAG 与工作流平台。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具合集。"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "مراجعة RuoYi AI: غيّر كلمات المرور أولاً",
    "seoTitle": "مراجعة RuoYi AI: غيّر كلمات المرور الافتراضية أولاً",
    "intro": "RuoYi AI منصة مفتوحة المصدر بخلفية Java لبناء مساعدين ذكيين بقواعد معرفة ووكلاء ومسارات عمل. تستند المراجعة إلى [توثيق المشروع](https://doc.ruoyiai.chat/en/) وملف README وملف Docker Compose وصفحة النسخة التجارية، وقد قُرئت في 25 ديسمبر 2026. لم تثبّتها PromptQuorum ولم تختبرها.",
    "metaDescription": "مراجعة RuoYi AI: منصة Java برخصة MIT للوكلاء وRAG. التشغيل السريع عبر Docker يستخدم كلمة مرور افتراضية ويفتح منافذ قواعد البيانات.",
    "twitterDescription": "RuoYi AI منصة Java تستضيفها بنفسك للوكلاء وRAG. التشغيل السريع بحسابات افتراضية ومنافذ مفتوحة، فتحقق منها أولاً.",
    "audience": "مطورو Java والفرق الراغبة في تشغيل منصة مساعدين خاصة بقاعدة معرفة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة ruoyi ai",
    "targetKeywords": [
      "مراجعة ruoyi ai",
      "ruoyi-ai docker",
      "ruoyi ai ollama",
      "كلمة المرور الافتراضية ruoyi ai",
      "منصة rag بلغة java",
      "منصة وكلاء ذاتية الاستضافة",
      "ruoyi ai مقابل dify"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RuoYi AI منصة Java برخصة MIT تستضيفها بنفسك للمحادثة وقواعد المعرفة والوكلاء ومسارات العمل المرئية.** **يستخدم التشغيل السريع عبر Docker كلمة مرور مشرف مسبقة وينشر منافذ قواعد البيانات، فغيّرهما قبل أن يصل أحد إلى الخادم.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستخدم RuoYi AI نماذج محلية؟",
        "answer": "نعم. يذكر التوثيق Ollama ضمن مزودي النماذج، وتتضمن الشيفرة موصلات Ollama للمحادثة والتضمين. ويمكن ربط خدمات أخرى متوافقة مع OpenAI ومنها السحابية.",
        "bullets": [
          "يعمل عبر Docker Compose مع MySQL وRedis وقاعدة متجهات.",
          "النسخة المفتوحة مجانية، والفوترة وصلاحيات الأقسام في النسخة التجارية.",
          "آخر إصدار موسوم v3.1.0، والفرع الرئيسي أحدث منه."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو RuoYi AI؟",
        "anchor": "what-is"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "الميزات كما تصفها المصادر",
        "anchor": "key-features"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "الحدود وما لم نتمكن من التحقق منه",
        "anchor": "limits"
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
            "text": "RuoYi AI تطبيق ويب تستضيفه بنفسك لبناء مساعدين يجيبون من مستنداتك."
          },
          {
            "type": "plain-terms",
            "text": "تجهّز خادماً وتربط نموذج ذكاء اصطناعي وترفع المستندات وتضبط المساعدين من المتصفح."
          }
        ],
        "items": [
          "آخر إيداع جوهري قُرئ في 19 نوفمبر 2026، والإصدار v3.1.0 بتاريخ 4 أغسطس 2026، فلا ينطبق تحذير التوقف.",
          "التقنيات: Spring Boot وLangchain4j وواجهات Vue وMySQL وRedis وMilvus أو Weaviate أو Qdrant.",
          "تعتمد الخصوصية على النماذج المضبوطة: المزود السحابي يتلقى النص الذي ترسله إليه.",
          "الترخيص MIT للنسخة المفتوحة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد المراجعة على المواد العامة والشيفرة. لم تنشر PromptQuorum المنصة، فلا تقيّم الاستقرار ولا جودة الإجابات ولا استهلاك الموارد."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "content": "**اعتبر التشغيل السريع بيئة تجريبية لا إنتاجية.**",
        "items": [
          "الدخول: يذكر [ملف README](https://github.com/ageerle/ruoyi-ai#readme) أن دخول لوحة الإدارة هو admin / admin123. غيّره عند أول تشغيل.",
          "المنافذ: يقول الملف نفسه إن إعداد Compose الافتراضي ينشر أيضاً MySQL وRedis وWeaviate وMinIO، ويطلب تغيير كلمتي مرور MySQL وMinIO وتقييد الوصول.",
          "كلمات المرور: يتضمن [ملف Compose](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml) كلمات مرور مسبقة لقاعدة البيانات والتخزين.",
          "اللغة: جزء كبير من التوثيق بالصينية، وهناك موقع بالإنجليزية."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "ما هو RuoYi AI؟",
        "content": [
          "**يتكون RuoYi AI من خلفية Java ولوحة إدارة وواجهة للمستخدم.** يصف التوثيق إدارة النماذج وقواعد معرفة ببحث هجين وإعادة ترتيب ووكلاء وأدوات عبر MCP ومهارات ولوحة لمسارات العمل.",
          "ويشمل توليد الصور والصوت والفيديو عبر المزودين المضبوطين ومساحة عمل للدراما القصيرة."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**الطريقة الموثقة هي Docker Compose بصور جاهزة.**"
        ],
        "columns": [
          "البند",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "البند": "المتطلبات",
            "طريقة الحصول": "Docker Engine على Linux أو macOS، أو Docker Desktop على Windows، مع Compose V2"
          },
          {
            "البند": "التثبيت",
            "طريقة الحصول": "استنسخ المستودع وانسخ ملف `.env` النموذجي ثم `docker compose pull` و`up -d`"
          },
          {
            "البند": "السعر",
            "طريقة الحصول": "النسخة المفتوحة مجانية، ورخصة الشيفرة التجارية معلنة بمبلغ 17,800 يوان صيني"
          },
          {
            "البند": "الموقع",
            "طريقة الحصول": "[doc.ruoyiai.chat](https://doc.ruoyiai.chat/en/)"
          },
          {
            "البند": "سياسة الخصوصية",
            "طريقة الحصول": "لم تُوجد في موقع التوثيق"
          },
          {
            "البند": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/ageerle/ruoyi-ai)، MIT"
          }
        ],
        "note": "يلزم عدة أوامر وملف إعدادات. يستخدم مثال README الإصدار v3.1.0."
      },
      "features": {
        "id": "key-features",
        "title": "الميزات كما تصفها المصادر",
        "content": [
          "**بحسب وصف المشروع، ولم يُختبر أي منها.**"
        ],
        "items": [
          "**إدارة النماذج** لـ OpenAI وDeepSeek وQianwen وZhipu وOllama وواجهات متوافقة مع OpenAI.",
          "**قواعد المعرفة** بتحليل المستندات والتقسيم والتضمين وإعادة الترتيب والبحث الهجين.",
          "**الوكلاء والأدوات** باتصالات MCP ومهارات قابلة لإعادة الاستخدام.",
          "**مسارات عمل مرئية** تربط النماذج والبحث والشروط والخدمات الخارجية.",
          "**الربط** مع تطبيقات Dify وCoze وFastGPT وRAGFlow."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**فرق Java** التي تريد شيفرة قابلة للتوسعة.",
          "**المؤسسات** التي تريد تشغيل المنظومة على خوادمها.",
          "**مستخدمو منظومة RuoYi** المعتادون على لوحاتها."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "الحدود وما لم نتمكن من التحقق منه",
        "items": [
          "**عبء التشغيل.** يلزم تشغيل عدة خدمات وتحديثها.",
          "**نسختان.** تضع صفحة المقارنة لدى المورد فوترة الاستخدام وصلاحيات الأقسام في النسخة التجارية.",
          "**وتيرة الإصدارات.** آخر إصدار موسوم أقدم من أحدث شيفرة في الفرع الرئيسي.",
          "**غير متحقق منه:** الذاكرة المطلوبة وجودة الاسترجاع وأمان النشر."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[MaxKB](/ar/power-local-llm/maxkb-review)",
            "المنصات": "Docker، استضافة ذاتية",
            "الترخيص": "GPL-3.0، مجاني مع خطط مدفوعة",
            "الفرق الأساسي": "منصة معرفة ووكلاء من 1Panel"
          },
          {
            "التطبيق": "[RAGFlow](/ar/power-local-llm/ragflow-document-understanding-rag-review)",
            "المنصات": "Docker وLinux",
            "الترخيص": "Apache 2.0، مجاني",
            "الفرق الأساسي": "تركيز على فهم المستندات العميق مع الاستشهاد"
          },
          {
            "التطبيق": "[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review)",
            "المنصات": "Docker والويب",
            "الترخيص": "Apache 2.0 معدّلة، مجاني مع خطط مدفوعة",
            "الفرق الأساسي": "باني مسارات عمل بمنظومة إضافات واسعة"
          },
          {
            "التطبيق": "[FastGPT](/ar/power-local-llm/fastgpt-review)",
            "المنصات": "Docker، استضافة ذاتية",
            "الترخيص": "Apache-2.0 بشروط، مجاني مع خطط مدفوعة",
            "الفرق الأساسي": "RAG ومسارات وكلاء مرئية"
          }
        ],
        "note": "اختر RuoYi AI إذا كانت قاعدة شيفرة Java مهمة لك. لم تُقارن هذه المنصات باختبارات، فراجع التراخيص."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل هو للناطقين بالصينية فقط؟",
            "a": "لا، يوجد توثيق إنجليزي، لكن جزءاً من المواد وأدلة الإدارة بالصينية."
          },
          {
            "q": "هل تحتاج النماذج المحلية إلى مفتاح API؟",
            "a": "يقول دليل ضبط النماذج إن حقل المفتاح يمكن تركه فارغاً للنماذج المحلية دون مصادقة."
          },
          {
            "q": "ما قواعد المتجهات المدعومة؟",
            "a": "يذكر ملف README كلاً من Milvus وWeaviate وQdrant."
          },
          {
            "q": "هل توجد نسخة تجريبية على الإنترنت؟",
            "a": "يذكر المشروع مواقع تجريبية بدخول عبر رمز QR، وما تكتبه هناك يغادر بنيتك التحتية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "RuoYi AI أساس واسع برخصة MIT للفرق التي تطور بلغة Java وتريد استضافة مساعدها. توقّع تشغيل عدة خدمات، وحصّن الإعدادات الافتراضية قبل الاستخدام الفعلي. لم تختبره PromptQuorum."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[RuoYi AI documentation](https://doc.ruoyiai.chat/en/) — الميزات ومزودو النماذج.",
          "[README on GitHub](https://github.com/ageerle/ruoyi-ai#readme) — البنية والإعداد والدخول الافتراضي والمنافذ.",
          "[One-click Compose file](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml) — الخدمات وكلمات المرور المسبقة.",
          "[Commercial edition page](https://doc.ruoyiai.chat/guide/commercial/) — النسخة المفتوحة والتجارية والسعر.",
          "[Release v3.1.0](https://github.com/ageerle/ruoyi-ai/releases/tag/v3.1.0) — آخر إصدار موسوم بتاريخ 4 أغسطس 2026."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[MaxKB](/ar/power-local-llm/maxkb-review) — منصة معرفة ووكلاء.",
          "[RAGFlow](/ar/power-local-llm/ragflow-document-understanding-rag-review) — فهم المستندات مع الاستشهاد.",
          "[Dify](/ar/power-local-llm/dify-ai-workflow-builder-review) — باني مسارات عمل بالذكاء الاصطناعي.",
          "[FastGPT](/ar/power-local-llm/fastgpt-review) — منصة RAG ومسارات عمل.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "RAG & Document Chat",
    "title": "RuoYi AI 리뷰: 기본 비밀번호부터 바꾸세요",
    "seoTitle": "RuoYi AI 리뷰: 기본 비밀번호부터 변경해야 합니다",
    "intro": "RuoYi AI는 지식 베이스, 에이전트, 워크플로를 갖춘 AI 어시스턴트를 만드는 Java 백엔드 기반 오픈소스 플랫폼입니다. 이 글은 [프로젝트 문서](https://doc.ruoyiai.chat/en/), README, Docker Compose 파일, 상용판 페이지를 2026년 12월 25일에 읽고 작성했습니다. PromptQuorum은 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "RuoYi AI 리뷰: 에이전트와 RAG용 MIT 라이선스 Java 플랫폼입니다. Docker 빠른 설치는 기본 관리자 비밀번호를 쓰고 데이터베이스 포트를 공개합니다.",
    "twitterDescription": "RuoYi AI는 직접 호스팅하는 Java 에이전트·RAG 플랫폼입니다. 빠른 설치는 기본 계정과 열린 DB 포트를 쓰므로 먼저 확인하세요.",
    "audience": "지식 베이스가 있는 AI 어시스턴트 플랫폼을 직접 운영하려는 Java 개발자와 팀.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "ruoyi ai 리뷰",
    "targetKeywords": [
      "ruoyi ai 리뷰",
      "ruoyi-ai docker",
      "ruoyi ai ollama",
      "ruoyi ai 기본 비밀번호",
      "java rag 플랫폼",
      "자체 호스팅 AI 에이전트",
      "ruoyi ai dify 비교"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**RuoYi AI는 채팅, 지식 베이스, 에이전트, 시각적 워크플로를 제공하는 MIT 라이선스 자체 호스팅 Java 플랫폼입니다.** **Docker 빠른 설치는 미리 정해진 관리자 비밀번호를 쓰고 데이터베이스 포트를 공개하므로, 다른 사람이 접속하기 전에 둘 다 바꾸십시오.**",
    "quickAnswerTop": {
      "ko": {
        "question": "RuoYi AI는 로컬 모델을 쓸 수 있습니까?",
        "answer": "네. 문서는 모델 제공자에 Ollama를 포함하고, 코드에는 Ollama 채팅·임베딩 어댑터가 있습니다. 클라우드를 포함한 다른 OpenAI 호환 서비스도 연결할 수 있습니다.",
        "bullets": [
          "MySQL, Redis, 벡터 DB와 함께 Docker Compose로 실행합니다.",
          "공개판은 무료이며 과금 관리와 부서 권한은 상용판에 있습니다.",
          "최신 태그 릴리스는 v3.1.0이며 main 브랜치는 더 최신입니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "설치 전 확인",
        "anchor": "before-you-install"
      },
      {
        "label": "RuoYi AI란?",
        "anchor": "what-is"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "자료에서 설명하는 기능",
        "anchor": "key-features"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 확인하지 못한 점",
        "anchor": "limits"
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
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "RuoYi AI는 내 문서를 바탕으로 답하는 어시스턴트를 만드는 자체 호스팅 웹 애플리케이션입니다."
          },
          {
            "type": "plain-terms",
            "text": "서버를 구성하고 AI 모델을 연결한 뒤 문서를 올리고 브라우저에서 어시스턴트를 설정합니다."
          }
        ],
        "items": [
          "확인한 마지막 실질 커밋은 2026년 11월 19일, v3.1.0은 2026년 8월 4일 공개입니다. 업데이트 중단 경고 대상이 아닙니다.",
          "구성: Spring Boot와 Langchain4j, Vue 화면, MySQL, Redis, Milvus·Weaviate·Qdrant.",
          "개인정보 보호는 설정한 모델에 달려 있으며, 클라우드 제공자는 보낸 텍스트를 받습니다.",
          "오픈소스판 라이선스는 MIT입니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 글은 공개 자료와 코드에 근거합니다. PromptQuorum은 배포하지 않았으므로 안정성, 답변 품질, 자원 사용량은 평가하지 않습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전 확인",
        "content": "**빠른 설치는 운영용이 아니라 시험용으로 보십시오.**",
        "items": [
          "로그인: [README](https://github.com/ageerle/ruoyi-ai#readme)는 관리 화면 계정을 admin / admin123으로 안내합니다. 첫 실행 때 바꾸십시오.",
          "포트: 같은 문서에 따르면 기본 Compose는 MySQL, Redis, Weaviate, MinIO도 공개하며 MySQL·MinIO 비밀번호 변경과 노출 제한을 요청합니다.",
          "비밀번호: [Compose 파일](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml)에 DB와 저장소의 기본 비밀번호가 들어 있습니다.",
          "언어: 자료의 상당 부분이 중국어이며 영어 사이트도 있습니다."
        ]
      },
      "overview": {
        "id": "what-is",
        "title": "RuoYi AI란?",
        "content": [
          "**RuoYi AI는 Java 백엔드, 관리 화면, 사용자 화면으로 구성됩니다.** 문서는 모델 관리, 하이브리드 검색과 재순위를 갖춘 지식 베이스, 에이전트, MCP 도구, 스킬, 워크플로 캔버스를 설명합니다.",
          "설정한 제공자를 통한 이미지·음성·영상 생성과 숏드라마 작업 공간도 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**문서가 안내하는 방법은 미리 빌드한 이미지를 쓰는 Docker Compose입니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "요구 사항",
            "받는 방법": "Linux·macOS의 Docker Engine 또는 Windows의 Docker Desktop, Compose V2"
          },
          {
            "항목": "설치",
            "받는 방법": "저장소를 복제하고 예시 `.env`를 복사한 뒤 `docker compose pull`과 `up -d`"
          },
          {
            "항목": "가격",
            "받는 방법": "오픈소스판 무료, 상용 소스 라이선스는 17,800위안으로 안내"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[doc.ruoyiai.chat](https://doc.ruoyiai.chat/en/)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "문서 사이트에서 찾지 못했습니다"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/ageerle/ruoyi-ai), MIT"
          }
        ],
        "note": "여러 명령과 설정 파일이 필요합니다. README 예시는 v3.1.0을 사용합니다."
      },
      "features": {
        "id": "key-features",
        "title": "자료에서 설명하는 기능",
        "content": [
          "**프로젝트 설명이며 테스트하지 않았습니다.**"
        ],
        "items": [
          "**모델 관리**: OpenAI, DeepSeek, Qianwen, Zhipu, Ollama, 사용자 지정 OpenAI 호환 API.",
          "**지식 베이스**: 문서 분석, 분할, 임베딩, 재순위, 하이브리드 검색.",
          "**에이전트와 도구**: MCP 연결과 재사용 가능한 스킬.",
          "**시각적 워크플로**: 모델, 검색, 조건, 외부 서비스 연결.",
          "**앱 연결**: Dify, Coze, FastGPT, RAGFlow."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "**확장 가능한 소스가 필요한 Java 팀**.",
          "**자체 서버에서 전체를 운영하려는 조직**.",
          "**RuoYi 관리 방식에 익숙한 사용자**."
        ]
      },
      "whoShouldNotUse": {
        "id": "limits",
        "title": "한계와 확인하지 못한 점",
        "items": [
          "**운영 부담**: 여러 서비스를 실행하고 갱신해야 합니다.",
          "**판 구분**: 공급사 비교 페이지는 사용량 과금과 부서 권한을 상용판으로 분류합니다.",
          "**릴리스 주기**: 최신 태그는 main 브랜치의 최신 코드보다 오래되었습니다.",
          "**미확인**: 필요 메모리, 검색 품질, 배포 보안."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[MaxKB](/ko/power-local-llm/maxkb-review)",
            "플랫폼": "Docker, 자체 호스팅",
            "라이선스": "GPL-3.0, 부분 유료",
            "핵심 차이": "1Panel의 지식 베이스·에이전트 플랫폼"
          },
          {
            "앱": "[RAGFlow](/ko/power-local-llm/ragflow-document-understanding-rag-review)",
            "플랫폼": "Docker, Linux",
            "라이선스": "Apache 2.0, 무료",
            "핵심 차이": "인용을 포함한 심층 문서 분석 중심"
          },
          {
            "앱": "[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review)",
            "플랫폼": "Docker, 웹",
            "라이선스": "수정 Apache 2.0, 부분 유료",
            "핵심 차이": "플러그인이 풍부한 워크플로 빌더"
          },
          {
            "앱": "[FastGPT](/ko/power-local-llm/fastgpt-review)",
            "플랫폼": "Docker, 자체 호스팅",
            "라이선스": "조건부 Apache-2.0, 부분 유료",
            "핵심 차이": "RAG와 시각적 에이전트 워크플로"
          }
        ],
        "note": "Java 코드베이스가 중요하면 RuoYi AI를 고려하십시오. 비교 테스트는 하지 않았으니 라이선스를 확인하십시오."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "중국어 사용자 전용입니까?",
            "a": "아닙니다. 영어 문서가 있지만 일부 자료와 관리 안내는 중국어입니다."
          },
          {
            "q": "로컬 모델에 API 키가 필요합니까?",
            "a": "모델 설정 안내에 따르면 인증이 없는 로컬 모델은 키 칸을 비워 둘 수 있습니다."
          },
          {
            "q": "지원하는 벡터 DB는 무엇입니까?",
            "a": "README는 Milvus, Weaviate, Qdrant를 언급합니다."
          },
          {
            "q": "온라인 데모가 있습니까?",
            "a": "QR 코드로 로그인하는 데모 사이트가 있으며, 입력한 내용은 자체 인프라 밖으로 나갑니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "RuoYi AI는 Java로 개발하며 어시스턴트를 직접 호스팅하려는 팀을 위한 MIT 라이선스의 폭넓은 토대입니다. 여러 서비스를 운영해야 하며 실사용 전에 기본 설정을 강화해야 합니다. PromptQuorum은 테스트하지 않았습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[RuoYi AI documentation](https://doc.ruoyiai.chat/en/) — 기능과 모델 제공자.",
          "[README on GitHub](https://github.com/ageerle/ruoyi-ai#readme) — 구조, 설치, 기본 로그인과 포트.",
          "[One-click Compose file](https://github.com/ageerle/ruoyi-ai/blob/main/docs/docker/ruoyi-ai/docker-compose-all.yaml) — 서비스와 기본 비밀번호.",
          "[Commercial edition page](https://doc.ruoyiai.chat/guide/commercial/) — 공개판과 상용판, 가격.",
          "[Release v3.1.0](https://github.com/ageerle/ruoyi-ai/releases/tag/v3.1.0) — 2026년 8월 4일의 최신 태그."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[MaxKB](/ko/power-local-llm/maxkb-review) — 지식 베이스·에이전트 플랫폼.",
          "[RAGFlow](/ko/power-local-llm/ragflow-document-understanding-rag-review) — 인용을 제시하는 문서 이해.",
          "[Dify](/ko/power-local-llm/dify-ai-workflow-builder-review) — AI 워크플로 빌더.",
          "[FastGPT](/ko/power-local-llm/fastgpt-review) — RAG·워크플로 플랫폼.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록입니다."
        ]
      }
    }
  },
}
