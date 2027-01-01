// Aiursoft Ollama Gateway Review: self-hosted gateway in front of Ollama
// Slug: aiursoft-ollama-gateway-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/AiursoftWeb/OllamaGateway (README, LICENSE, install.sh, Dockerfile, ProgramExtends.cs,
// RequestLoggingMiddleware.cs, appsettings), ollama.aiursoft.com (home, SelfHost), aiursoft.com (privacy, terms). Fact file: docs/name-search-facts/aiursoft-ollama-gateway.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    originalSource: "https://github.com/AiursoftWeb/OllamaGateway",
    nugget: {
      angle: "Keys and four API formats for Ollama",
      fact: "The gateway accepts Ollama, OpenAI Chat Completions, OpenAI Responses and Anthropic Messages requests in front of Ollama, with API keys, virtual model names and tiered fallback (maker documentation).",
      sourceUrl: "https://github.com/AiursoftWeb/OllamaGateway",
      readDate: "2027-01-01"
    },
    title: "Ollama Gateway Review: Keys and Four APIs for Ollama",
    seoTitle: "Ollama Gateway Review: Keys and Four APIs for Ollama",
    intro: "Aiursoft Ollama Gateway is a self-hosted web server that sits in front of Ollama and adds API keys, limits, model aliases and several backends. The project publishes no release numbers; its code was [last updated on 31 December 2026](https://github.com/AiursoftWeb/OllamaGateway/commits/master).",
    metaDescription: "Ollama Gateway puts API keys, model aliases and four API formats in front of Ollama. Setup steps, the default password to change, and two alternatives.",
    twitterDescription: "Ollama Gateway review: Ollama, OpenAI and Anthropic API formats on your own server, with setup steps and the defaults to change.",
    audience: "People who run Ollama for more than one user or application and want API keys, routing and usage records without a hosted service.",
    readTime: "5 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Aiursoft Ollama Gateway review",
    targetKeywords: [
      "ollama gateway",
      "ollama gateway review",
      "aiursoft ollama gateway",
      "ollama api key",
      "ollama authentication proxy",
      "ollama load balancing"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Aiursoft Ollama Gateway lets apps that speak the Ollama, OpenAI or Anthropic API formats reach your own Ollama server through one address with API keys.** **Change the preset administrator password before anyone else can reach it.**",
    quickAnswerTop: {
      en: {
        question: "Can OpenAI and Anthropic apps use Ollama through Ollama Gateway?",
        answer: "Yes, according to the [README](https://github.com/AiursoftWeb/OllamaGateway#readme): the gateway accepts Ollama, OpenAI Chat Completions, OpenAI Responses and Anthropic Messages requests and translates them for the backend you choose. The maker says it is tested with Claude Code, Open WebUI, Opencode and Roocode.",
        bullets: [
          "One virtual model name can point to several backends with load balancing and fallback.",
          "API calls need a bearer key unless anonymous access is switched on.",
          "First step after install: change the default login `admin@default.com` / `Admin@123456!`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer"
      },
      {
        label: "Before You Install",
        anchor: "before-you-install"
      },
      {
        label: "What Is Aiursoft Ollama Gateway?",
        anchor: "what-is-aiursoft-ollama-gateway"
      },
      {
        label: "Get It",
        anchor: "get-it"
      },
      {
        label: "How to Set Up Ollama Gateway",
        anchor: "setup"
      },
      {
        label: "Features and Local Models",
        anchor: "how-it-works"
      },
      {
        label: "Local Model Support",
        anchor: "local-models"
      },
      {
        label: "Usage Examples",
        anchor: "usage-examples"
      },
      {
        label: "Common Mistakes",
        anchor: "common-mistakes"
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy"
      },
      {
        label: "Who It Suits and Who Should Skip It",
        anchor: "who-should-use"
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "Related Reading",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ollama Gateway is a server program that receives requests meant for a language model and passes them to Ollama or another backend."
          },
          {
            type: "plain-terms",
            text: "Think of it as a front door for your model server: it checks who is asking, chooses where the request goes and can record it."
          }
        ],
        items: [
          "Login: change the preset administrator password first.",
          "Logs: the code writes the start of each request body to the application log.",
          "Licence: MIT.",
          "Cloud backends: prompts routed to them leave your machine."
        ],
        callouts: [
          {
            type: "note",
            text: "Not hands-on tested by PromptQuorum. Based on the repository, source files and website, read on 1 January 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Ollama Gateway",
        content: "**Four default behaviours deserve a look before first start.**",
        items: [
          "The [startup code](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) creates the administrator `admin` with a fixed password.",
          "The [default configuration](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json) allows users to register themselves and accepts weak passwords (`AllowRegister`, `AllowWeakPassword`).",
          "The [request logging code](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) writes up to 500 characters of each request body to the application log, which can include prompt text.",
          "The full audit record in ClickHouse, with questions and answers, is disabled in the default configuration and needs a ClickHouse server."
        ]
      },
      overview: {
        id: "what-is-aiursoft-ollama-gateway",
        title: "What Is Aiursoft Ollama Gateway?",
        content: [
          "**It is a .NET web application with an admin interface.** The project adds what a plain Ollama setup lacks for teams: several API keys, rate limits, virtual model names, several backends with load balancing and fallback, and keep-alive pings.",
          "The publisher is Aiursoft; its [privacy policy](https://www.aiursoft.com/privacy) names AIURSOFT LIMITED in Hong Kong."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**There is no desktop installer; you need a server or computer with Docker, or the .NET 10 SDK and Node.js.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Install script (Linux)",
            "How to get it": "`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`"
          },
          {
            Option: "Docker image",
            "How to get it": "`aiursoft/ollamagateway`"
          },
          {
            Option: "Website",
            "How to get it": "[ollama.aiursoft.com](https://ollama.aiursoft.com)"
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/AiursoftWeb/OllamaGateway)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[aiursoft.com/privacy](https://www.aiursoft.com/privacy)"
          }
        ],
        note: "The script asks for sudo, installs Docker on some Linux distributions and uses the `latest` image. Port 5000 is the container default."
      },
      setup: {
        id: "setup",
        title: "How to Set Up Ollama Gateway",
        content: [
          "**The order follows the README and the startup code.**"
        ],
        numberedItems: [
          "Prepare a Linux machine. The install script can install Docker on Debian, Ubuntu, AnduinOS, RHEL, CentOS or Fedora.",
          "Read the [install script](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh), then run the command from Get It with the port you want, or start the `aiursoft/ollamagateway` image with port 5000 and a persistent `/data` volume.",
          "Open the web page, sign in with `admin@default.com` / `Admin@123456!` and change the password.",
          "Set `AllowRegister` and `AllowWeakPassword` to `false` in `/data/appsettings.json`, then restart the container.",
          "In the admin interface, add your Ollama server as a backend and create a virtual model name.",
          "Create an API key and enter the gateway address and key in your app."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "Features and Local Models",
        content: [
          "**The project documentation lists these functions.**"
        ],
        items: [
          "**API formats.** Ollama native, OpenAI Chat Completions, OpenAI Responses and Anthropic Messages.",
          "**Routing.** Virtual model names can point to several physical backends with load balancing and tiered fallback.",
          "**Limits and keys.** Several API keys and rate limiting.",
          "**Monitoring.** A Grafana dashboard template reads the ClickHouse records."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Local Model Support",
        content: [
          "**Ollama is the main target, and OpenAI-compatible servers can be added as backends.**"
        ],
        items: [
          "**Models stay in Ollama.** The gateway forwards requests and does not run models itself.",
          "**Maker’s picks for agent work:** `qwen3.6:27b-q8_0` and `qwen3.6:35b-a3b-q4_K_M`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Usage Examples",
        items: [
          "**Coding agents on local models.** Point Claude Code or Opencode at the gateway; the maker names both as tested.",
          "**One name, two machines.** Give a virtual model two backends so that the second takes over when the first fails.",
          "**A key per app.** Create separate keys, for example one for Open WebUI and one for scripts, and set limits."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Common Mistakes",
        items: [
          "**Keeping the preset login.** The same administrator password is published in the README and source code.",
          "**Not persisting `/data`.** Configuration lives there; keep it on a volume.",
          "**Running the script twice under one name.** It stops if a container or an older systemd installation with that name exists.",
          "**Expecting stateful Responses features from any backend.** Without a Responses-capable backend the gateway returns an `unsupported_feature` error.",
          "**Sending images in the Anthropic format.** The README says these image blocks are dropped."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**Where a prompt goes depends on the backend you configure.** With a local Ollama backend the model runs on your own hardware; with a cloud provider the request is sent to that provider. The website speaks of zero data leakage for local inference, which does not cover cloud backends or what your own logs keep."
        ],
        callouts: [
          {
            type: "note",
            text: "These statements come from source files and project pages."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "Who It Suits and Who Should Skip It",
        items: [
          "**Suits:** a household or small team that shares one Ollama server and can manage a Linux container.",
          "**Suits:** admins who want per-key limits and fallback between machines.",
          "**Skip:** a single user on one computer, where plain Ollama needs less upkeep.",
          "**Skip:** anyone who cannot change defaults and review logging before exposing the server."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "License",
          "Choose it when"
        ],
        rows: [
          {
            App: "[LiteLLM](/power-local-llm/litellm-review)",
            Platforms: "Mac, Windows, Linux",
            License: "MIT",
            "Choose it when": "you want one interface to many cloud and local providers"
          },
          {
            App: "[Plano](/power-local-llm/plano-review)",
            Platforms: "Linux",
            License: "Apache-2.0",
            "Choose it when": "you want an Envoy-based proxy for agent applications"
          }
        ],
        note: "Licence and platforms come from each directory entry."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "What is the default password of Ollama Gateway?",
            a: "The [README](https://github.com/AiursoftWeb/OllamaGateway#readme) gives `admin@default.com` / `Admin@123456!`, and the [startup code](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) creates that account. The [demo site’s deployment page](https://ollama.aiursoft.com/Home/SelfHost) shows `admin123` instead. Change the password right after the first login."
          },
          {
            q: "Is Ollama Gateway free?",
            a: "The code is public under the MIT licence and no paid plan was found."
          },
          {
            q: "Does it replace Ollama?",
            a: "No. It forwards requests; a backend such as Ollama still runs the models."
          },
          {
            q: "Can I call it without a key?",
            a: "Only if the setting for anonymous API calls is turned on; it is off by default."
          },
          {
            q: "Is there a versioned release?",
            a: "The GitHub repository has no releases, so pin an image digest if you need reproducible installs."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "A feature-rich gateway for people who run Ollama for others: keys, aliases, fallback and four API formats in one server. The defaults suit a trial, so change the password, close registration and check the logs before you open it to others."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Repository and README](https://github.com/AiursoftWeb/OllamaGateway), read 1 January 2027.",
          "[Startup code](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) — preset administrator account.",
          "[Request logging middleware](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) and [default configuration](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json).",
          "[Install script](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh), [website](https://ollama.aiursoft.com) and [deployment page](https://ollama.aiursoft.com/Home/SelfHost).",
          "[Licence file](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE) and [Aiursoft privacy policy](https://www.aiursoft.com/privacy)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[LiteLLM](/power-local-llm/litellm-review) — one API for many model providers.",
          "[Plano](/power-local-llm/plano-review) — proxy for agent applications.",
          "[Local AI Directory](/directory) — more local AI apps."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Ollama Gateway Review: Keys and Four APIs for Ollama",
      description: "Ollama Gateway puts API keys, model aliases and four API formats in front of Ollama. Setup steps, the default password to change, and two alternatives.",
      url: "https://www.promptquorum.com/power-local-llm/aiursoft-ollama-gateway-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        name: "Hans Kuepper",
        alternateName: "Hans Küpper",
        url: "https://www.promptquorum.com/author/hans-kuepper",
        jobTitle: "Founder & Developer",
        description: "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        image: "https://www.promptquorum.com/images/hans-kuepper.jpg",
        worksFor: {
          "@id": "https://www.promptquorum.com/#organization"
        },
        homeLocation: {
          "@type": "Place",
          name: "Baden-Württemberg, Germany"
        },
        sameAs: [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Expert",
      audience: {
        "@type": "Audience",
        audienceType: "People who run Ollama for more than one user or application and want API keys, routing and usage records without a hosted service."
      },
      about: [
        {
          "@type": "Thing",
          name: "Ollama Gateway"
        },
        {
          "@type": "Thing",
          name: "Ollama"
        },
        {
          "@type": "Thing",
          name: "LLM gateway"
        },
        {
          "@type": "Thing",
          name: "Docker"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/aiursoft-ollama-gateway-review"
      }
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Aiursoft Ollama Gateway Review",
          item: "https://www.promptquorum.com/power-local-llm/aiursoft-ollama-gateway-review"
        }
      ]
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Ollama Gateway Review: Schlüssel und vier APIs für Ollama",
    seoTitle: "Ollama Gateway Review: Schlüssel und vier APIs für Ollama",
    intro: "Aiursoft Ollama Gateway ist ein selbst gehosteter Webserver vor Ollama, der API-Schlüssel, Limits, Modell-Aliasse und mehrere Backends ergänzt. Das Projekt vergibt keine Versionsnummern; der Code wurde [zuletzt am 31. Dezember 2026 geändert](https://github.com/AiursoftWeb/OllamaGateway/commits/master).",
    metaDescription: "Ollama Gateway setzt API-Schlüssel, Modell-Aliasse und vier API-Formate vor Ollama. Einrichtung, Standard-Passwort zum Ändern und zwei Alternativen.",
    twitterDescription: "Ollama Gateway im Review: Ollama-, OpenAI- und Anthropic-Format auf dem eigenen Server, mit Einrichtung und den zu ändernden Standardwerten.",
    audience: "Wer Ollama für mehrere Personen oder Anwendungen betreibt und API-Schlüssel, Routing und Nutzungsprotokolle ohne Cloud-Dienst möchte.",
    readTime: "5 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Aiursoft Ollama Gateway Test",
    targetKeywords: [
      "ollama gateway",
      "ollama gateway test",
      "aiursoft ollama gateway",
      "ollama api key",
      "ollama authentifizierung proxy",
      "ollama load balancing"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Mit Aiursoft Ollama Gateway erreichen Apps, die das Ollama-, OpenAI- oder Anthropic-Format sprechen, Ihren eigenen Ollama-Server über eine Adresse mit API-Schlüsseln.** **Ändern Sie das vorangelegte Administratorpasswort, bevor andere darauf zugreifen können.**",
    quickAnswerTop: {
      de: {
        question: "Können OpenAI- und Anthropic-Apps Ollama über Ollama Gateway nutzen?",
        answer: "Ja, laut [README](https://github.com/AiursoftWeb/OllamaGateway#readme): Das Gateway nimmt Anfragen im Format von Ollama, OpenAI Chat Completions, OpenAI Responses und Anthropic Messages an und übersetzt sie für das gewählte Backend. Laut Anbieter ist es mit Claude Code, Open WebUI, Opencode und Roocode getestet.",
        bullets: [
          "Ein virtueller Modellname kann auf mehrere Backends mit Lastverteilung und Fallback zeigen.",
          "API-Aufrufe brauchen einen Bearer-Schlüssel, sofern anonymer Zugriff nicht aktiviert ist.",
          "Erster Schritt nach der Installation: Standard-Login `admin@default.com` / `Admin@123456!` ändern."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurze Antwort",
        anchor: "quick-answer"
      },
      {
        label: "Vor der Installation",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Aiursoft Ollama Gateway?",
        anchor: "what-is-aiursoft-ollama-gateway"
      },
      {
        label: "Bezugsquellen",
        anchor: "get-it"
      },
      {
        label: "Ollama Gateway einrichten",
        anchor: "setup"
      },
      {
        label: "Funktionen und lokale Modelle",
        anchor: "how-it-works"
      },
      {
        label: "Unterstützung lokaler Modelle",
        anchor: "local-models"
      },
      {
        label: "Anwendungsbeispiele",
        anchor: "usage-examples"
      },
      {
        label: "Häufige Fehler",
        anchor: "common-mistakes"
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy"
      },
      {
        label: "Für wen geeignet und für wen nicht",
        anchor: "who-should-use"
      },
      {
        label: "Alternativen im Vergleich",
        anchor: "vs-alternatives"
      },
      {
        label: "Häufige Fragen",
        anchor: "faq"
      },
      {
        label: "Fazit",
        anchor: "verdict"
      },
      {
        label: "Quellen",
        anchor: "sources"
      },
      {
        label: "Weiterlesen",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ollama Gateway ist ein Serverprogramm, das Anfragen an ein Sprachmodell entgegennimmt und an Ollama oder ein anderes Backend weiterreicht."
          },
          {
            type: "plain-terms",
            text: "Man kann es sich als Eingangstür zum Modellserver vorstellen: Es prüft, wer fragt, wählt das Ziel und kann die Anfrage protokollieren."
          }
        ],
        items: [
          "Login: Ändern Sie zuerst das vorangelegte Administratorpasswort.",
          "Logs: Der Code schreibt den Anfang jeder Anfrage ins Anwendungsprotokoll.",
          "Lizenz: MIT.",
          "Cloud-Backends: Dorthin geleitete Prompts verlassen Ihren Rechner."
        ],
        callouts: [
          {
            type: "note",
            text: "Von PromptQuorum nicht praktisch getestet. Grundlage sind Repository, Quelldateien und Website, gelesen am 1. Januar 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Ollama Gateway",
        content: "**Vier Standardeinstellungen sollten Sie vor dem ersten Start kennen.**",
        items: [
          "Der [Startcode](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) legt den Administrator `admin` mit festem Passwort an.",
          "Die [Standardkonfiguration](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json) erlaubt Selbstregistrierung und akzeptiert schwache Passwörter (`AllowRegister`, `AllowWeakPassword`).",
          "Der [Protokollierungscode](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) schreibt bis zu 500 Zeichen jeder Anfrage ins Anwendungsprotokoll, auch Prompttext.",
          "Die vollständige Audit-Aufzeichnung in ClickHouse mit Fragen und Antworten ist standardmäßig aus und braucht einen ClickHouse-Server."
        ]
      },
      overview: {
        id: "what-is-aiursoft-ollama-gateway",
        title: "Was ist Aiursoft Ollama Gateway?",
        content: [
          "**Es ist eine .NET-Webanwendung mit Verwaltungsoberfläche.** Das Projekt ergänzt, was einem einfachen Ollama-Aufbau für Teams fehlt: mehrere API-Schlüssel, Ratenlimits, virtuelle Modellnamen, mehrere Backends mit Lastverteilung und Ausweichlogik sowie Keep-alive-Pings.",
          "Herausgeber ist Aiursoft; die [Datenschutzerklärung](https://www.aiursoft.com/privacy) nennt AIURSOFT LIMITED in Hongkong."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquellen",
        content: [
          "**Es gibt kein Desktop-Installationsprogramm; Sie brauchen einen Server oder Rechner mit Docker oder das .NET 10 SDK und Node.js.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "Installationsskript (Linux)",
            "So erhalten Sie es": "`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`"
          },
          {
            Option: "Docker-Image",
            "So erhalten Sie es": "`aiursoft/ollamagateway`"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[ollama.aiursoft.com](https://ollama.aiursoft.com)"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[GitHub](https://github.com/AiursoftWeb/OllamaGateway)"
          },
          {
            Option: "Datenschutz",
            "So erhalten Sie es": "[aiursoft.com/privacy](https://www.aiursoft.com/privacy)"
          }
        ],
        note: "Das Skript verlangt sudo, installiert auf manchen Linux-Distributionen Docker und nutzt das Image `latest`. Der Container lauscht standardmäßig auf Port 5000."
      },
      setup: {
        id: "setup",
        title: "Ollama Gateway einrichten",
        content: [
          "**Die Reihenfolge folgt der README und dem Startcode.**"
        ],
        numberedItems: [
          "Bereiten Sie einen Linux-Rechner vor. Das Installationsskript kann Docker unter Debian, Ubuntu, AnduinOS, RHEL, CentOS oder Fedora installieren.",
          "Lesen Sie das [Installationsskript](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh) und führen Sie dann den Befehl aus dem Download-Abschnitt mit dem gewünschten Port aus, oder starten Sie das Image `aiursoft/ollamagateway` mit Port 5000 und einem dauerhaften `/data`-Volume.",
          "Öffnen Sie die Weboberfläche, melden Sie sich mit `admin@default.com` / `Admin@123456!` an und ändern Sie das Passwort.",
          "Setzen Sie `AllowRegister` und `AllowWeakPassword` in `/data/appsettings.json` auf `false` und starten Sie den Container neu.",
          "Legen Sie in der Verwaltung Ihren Ollama-Server als Backend und einen virtuellen Modellnamen an.",
          "Erstellen Sie einen API-Schlüssel und tragen Sie Gateway-Adresse und Schlüssel in Ihre App ein."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "Funktionen und lokale Modelle",
        content: [
          "**Die Projektdokumentation nennt diese Funktionen.**"
        ],
        items: [
          "**API-Formate.** Ollama nativ, OpenAI Chat Completions, OpenAI Responses und Anthropic Messages.",
          "**Routing.** Virtuelle Modellnamen können auf mehrere physische Backends mit Lastverteilung und gestuftem Fallback zeigen.",
          "**Limits und Schlüssel.** Mehrere API-Schlüssel und Rate-Limiting.",
          "**Monitoring.** Eine Grafana-Dashboard-Vorlage liest die ClickHouse-Datensätze."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Unterstützung lokaler Modelle",
        content: [
          "**Ollama ist das Hauptziel; OpenAI-kompatible Server lassen sich als Backends hinzufügen.**"
        ],
        items: [
          "**Die Modelle bleiben in Ollama.** Das Gateway leitet Anfragen weiter und führt selbst keine Modelle aus.",
          "**Empfehlung des Anbieters für Agenten:** `qwen3.6:27b-q8_0` und `qwen3.6:35b-a3b-q4_K_M`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Anwendungsbeispiele",
        items: [
          "**Coding-Agenten mit lokalen Modellen.** Richten Sie Claude Code oder Opencode auf das Gateway; der Anbieter nennt beide als getestet.",
          "**Ein Name, zwei Rechner.** Geben Sie einem virtuellen Modell zwei Backends, damit das zweite übernimmt, wenn das erste ausfällt.",
          "**Ein Schlüssel pro App.** Legen Sie getrennte Schlüssel an, etwa für Open WebUI und für Skripte, und setzen Sie Limits."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Häufige Fehler",
        items: [
          "**Den Standard-Login behalten.** Das Administratorpasswort steht öffentlich in README und Quellcode.",
          "**`/data` nicht dauerhaft speichern.** Dort liegt die Konfiguration; nutzen Sie ein Volume.",
          "**Das Skript zweimal unter demselben Namen starten.** Es bricht ab, wenn ein Container oder eine ältere systemd-Installation dieses Namens existiert.",
          "**Zustandsbehaftete Responses-Funktionen von jedem Backend erwarten.** Ohne Responses-fähiges Backend meldet das Gateway `unsupported_feature`.",
          "**Bilder im Anthropic-Format senden.** Laut README werden diese Bildblöcke verworfen."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Wohin ein Prompt geht, hängt vom eingestellten Backend ab.** Mit lokalem Ollama läuft das Modell auf Ihrer Hardware; bei einem Cloud-Anbieter geht die Anfrage an diesen. Die Website verspricht für lokale Inferenz keinen Datenabfluss; das gilt weder für Cloud-Backends noch für Ihre eigenen Protokolle."
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Angaben stammen aus Quelldateien und Projektseiten."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "Für wen geeignet und für wen nicht",
        items: [
          "**Passt:** Haushalte oder kleine Teams, die sich einen Ollama-Server teilen und einen Linux-Container verwalten können.",
          "**Passt:** Admins, die Limits je Schlüssel und Ausweichrechner wollen.",
          "**Weniger:** Einzelnutzer mit einem Rechner; reines Ollama macht weniger Arbeit.",
          "**Weniger:** wer Standardwerte und Protokolle nicht vor dem Freigeben prüfen kann."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen im Vergleich",
        columns: [
          "App",
          "Plattformen",
          "Lizenz",
          "Passend, wenn"
        ],
        rows: [
          {
            App: "[LiteLLM](/de/power-local-llm/litellm-review)",
            Plattformen: "Mac, Windows, Linux",
            Lizenz: "MIT",
            "Passend, wenn": "Sie eine Schnittstelle zu vielen Cloud- und lokalen Anbietern wollen"
          },
          {
            App: "[Plano](/de/power-local-llm/plano-review)",
            Plattformen: "Linux",
            Lizenz: "Apache-2.0",
            "Passend, wenn": "Sie einen Envoy-basierten Proxy für Agentenanwendungen wollen"
          }
        ],
        note: "Lizenz und Plattformen stammen aus den Verzeichniseinträgen."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Wie lautet das Standardpasswort von Ollama Gateway?",
            a: "Die [README](https://github.com/AiursoftWeb/OllamaGateway#readme) nennt `admin@default.com` / `Admin@123456!`, und der [Startcode](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) legt dieses Konto an. Die [Deployment-Seite der Demo](https://ollama.aiursoft.com/Home/SelfHost) zeigt dagegen `admin123`. Ändern Sie das Passwort direkt nach der ersten Anmeldung."
          },
          {
            q: "Ist Ollama Gateway kostenlos?",
            a: "Der Code ist unter der MIT-Lizenz öffentlich, ein Bezahlplan wurde nicht gefunden."
          },
          {
            q: "Ersetzt es Ollama?",
            a: "Nein. Es leitet Anfragen weiter; ein Backend wie Ollama führt die Modelle aus."
          },
          {
            q: "Kann ich es ohne Schlüssel aufrufen?",
            a: "Nur wenn anonyme API-Aufrufe aktiviert sind; standardmäßig sind sie aus."
          },
          {
            q: "Gibt es versionierte Releases?",
            a: "Das GitHub-Repository hat keine Releases; fixieren Sie für reproduzierbare Installationen einen Image-Digest."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Ein funktionsreiches Gateway für alle, die Ollama für andere betreiben: Schlüssel, Aliasse, Fallback und vier API-Formate in einem Server. Die Standardwerte eignen sich für einen Versuch; ändern Sie vor der Freigabe das Passwort, schließen Sie die Registrierung und prüfen Sie die Protokolle."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Repository und README](https://github.com/AiursoftWeb/OllamaGateway), gelesen am 1. Januar 2027.",
          "[Startcode](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) — vorangelegtes Administratorkonto.",
          "[Request-Logging-Middleware](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) und [Standardkonfiguration](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json).",
          "[Installationsskript](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh), [Website](https://ollama.aiursoft.com) und [Deployment-Seite](https://ollama.aiursoft.com/Home/SelfHost).",
          "[Lizenzdatei](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE) und [Datenschutzerklärung von Aiursoft](https://www.aiursoft.com/privacy)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[LiteLLM](/de/power-local-llm/litellm-review) — eine API für viele Modellanbieter.",
          "[Plano](/de/power-local-llm/plano-review) — Proxy für Agentenanwendungen.",
          "[Verzeichnis für lokale KI](/de/directory) — weitere Apps für lokale KI."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Ollama Gateway Reseña: claves y cuatro API para Ollama",
    seoTitle: "Ollama Gateway Reseña: claves y cuatro API para Ollama",
    intro: "Aiursoft Ollama Gateway es un servidor web autoalojado que se coloca delante de Ollama y añade claves de API, límites, alias de modelos y varios backends. El proyecto no publica números de versión; el código se [actualizó por última vez el 31 de diciembre de 2026](https://github.com/AiursoftWeb/OllamaGateway/commits/master).",
    metaDescription: "Ollama Gateway pone claves de API, alias de modelos y cuatro formatos de API delante de Ollama. Instalación, contraseña que cambiar y alternativas.",
    twitterDescription: "Reseña de Ollama Gateway: formatos Ollama, OpenAI y Anthropic en tu propio servidor, con la instalación y los valores por defecto que cambiar.",
    audience: "Quien usa Ollama para varias personas o aplicaciones y quiere claves de API, enrutado y registros de uso sin un servicio en la nube.",
    readTime: "5 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña Aiursoft Ollama Gateway",
    targetKeywords: [
      "ollama gateway",
      "ollama gateway reseña",
      "aiursoft ollama gateway",
      "clave api ollama",
      "proxy autenticación ollama",
      "balanceo ollama"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Con Aiursoft Ollama Gateway, las aplicaciones que hablan los formatos de Ollama, OpenAI o Anthropic llegan a tu propio servidor Ollama por una sola dirección con claves de API.** **Cambia la contraseña de administrador predefinida antes de que otros puedan acceder.**",
    quickAnswerTop: {
      es: {
        question: "¿Pueden las aplicaciones de OpenAI y Anthropic usar Ollama con Ollama Gateway?",
        answer: "Sí, según el [README](https://github.com/AiursoftWeb/OllamaGateway#readme): la pasarela acepta peticiones de Ollama, OpenAI Chat Completions, OpenAI Responses y Anthropic Messages y las traduce para el backend que elijas. El autor dice haberla probado con Claude Code, Open WebUI, Opencode y Roocode.",
        bullets: [
          "Un nombre de modelo virtual puede apuntar a varios backends con reparto de carga y respaldo.",
          "Las llamadas a la API requieren una clave Bearer salvo que se active el acceso anónimo.",
          "Primer paso tras instalar: cambiar el acceso por defecto `admin@default.com` / `Admin@123456!`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Aiursoft Ollama Gateway?",
        anchor: "what-is-aiursoft-ollama-gateway"
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it"
      },
      {
        label: "Cómo instalar Ollama Gateway",
        anchor: "setup"
      },
      {
        label: "Funciones y modelos locales",
        anchor: "how-it-works"
      },
      {
        label: "Modelos locales",
        anchor: "local-models"
      },
      {
        label: "Ejemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Errores frecuentes",
        anchor: "common-mistakes"
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy"
      },
      {
        label: "Para quién es y para quién no",
        anchor: "who-should-use"
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq"
      },
      {
        label: "Veredicto",
        anchor: "verdict"
      },
      {
        label: "Fuentes",
        anchor: "sources"
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ollama Gateway es un programa servidor que recibe peticiones para un modelo de lenguaje y las pasa a Ollama u otro backend."
          },
          {
            type: "plain-terms",
            text: "Funciona como la puerta de entrada de tu servidor de modelos: comprueba quién pide, decide adónde va la petición y puede registrarla."
          }
        ],
        items: [
          "Acceso: cambia primero la contraseña de administrador predefinida.",
          "Registros: el código escribe el inicio de cada petición en el log de la aplicación.",
          "Licencia: MIT.",
          "Backends en la nube: los prompts enviados a ellos salen de tu equipo."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum no lo ha probado en la práctica. Basado en el repositorio, el código fuente y la web, leídos el 1 de enero de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Ollama Gateway",
        content: "**Revisa cuatro comportamientos por defecto antes del primer arranque.**",
        items: [
          "El [código de arranque](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) crea el administrador `admin` con una contraseña fija.",
          "La [configuración por defecto](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json) permite registrarse uno mismo y admite contraseñas débiles (`AllowRegister`, `AllowWeakPassword`).",
          "El [código de registro de peticiones](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) escribe hasta 500 caracteres de cada petición en el log, lo que puede incluir el prompt.",
          "El registro completo de auditoría en ClickHouse, con preguntas y respuestas, viene desactivado y necesita un servidor ClickHouse."
        ]
      },
      overview: {
        id: "what-is-aiursoft-ollama-gateway",
        title: "¿Qué es Aiursoft Ollama Gateway?",
        content: [
          "**Es una aplicación web en .NET con interfaz de administración.** El proyecto añade lo que a un montaje sencillo de Ollama le falta para equipos: varias claves de API, límites de ritmo, nombres virtuales de modelos, varios backends con balanceo y conmutación por fallo, y pings de mantenimiento.",
          "La publica Aiursoft; su [política de privacidad](https://www.aiursoft.com/privacy) nombra a AIURSOFT LIMITED, en Hong Kong."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**No hay instalador de escritorio; necesitas un servidor o equipo con Docker, o el SDK de .NET 10 y Node.js.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            "Opción": "Script de instalación (Linux)",
            "Cómo conseguirlo": "`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`"
          },
          {
            "Opción": "Imagen Docker",
            "Cómo conseguirlo": "`aiursoft/ollamagateway`"
          },
          {
            "Opción": "Sitio web",
            "Cómo conseguirlo": "[ollama.aiursoft.com](https://ollama.aiursoft.com)"
          },
          {
            "Opción": "Código fuente",
            "Cómo conseguirlo": "[GitHub](https://github.com/AiursoftWeb/OllamaGateway)"
          },
          {
            "Opción": "Privacidad",
            "Cómo conseguirlo": "[aiursoft.com/privacy](https://www.aiursoft.com/privacy)"
          }
        ],
        note: "El script pide sudo, instala Docker en algunas distribuciones de Linux y usa la imagen `latest`. El contenedor escucha por defecto en el puerto 5000."
      },
      setup: {
        id: "setup",
        title: "Cómo instalar Ollama Gateway",
        content: [
          "**El orden sigue el README y el código de arranque.**"
        ],
        numberedItems: [
          "Prepara un equipo Linux. El script puede instalar Docker en Debian, Ubuntu, AnduinOS, RHEL, CentOS o Fedora.",
          "Lee el [script de instalación](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh) y ejecuta el comando de la sección de descarga con el puerto que quieras, o arranca la imagen `aiursoft/ollamagateway` con el puerto 5000 y un volumen `/data` persistente.",
          "Abre la web, entra con `admin@default.com` / `Admin@123456!` y cambia la contraseña.",
          "Pon `AllowRegister` y `AllowWeakPassword` en `false` en `/data/appsettings.json` y reinicia el contenedor.",
          "En la administración, añade tu servidor Ollama como backend y crea un nombre de modelo virtual.",
          "Crea una clave de API e introduce la dirección de la pasarela y la clave en tu aplicación."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "Funciones y modelos locales",
        content: [
          "**La documentación del proyecto enumera estas funciones.**"
        ],
        items: [
          "**Formatos de API.** Ollama nativo, OpenAI Chat Completions, OpenAI Responses y Anthropic Messages.",
          "**Enrutado.** Los nombres de modelo virtuales pueden apuntar a varios backends físicos con reparto de carga y respaldo por niveles.",
          "**Límites y claves.** Varias claves de API y limitación de peticiones.",
          "**Supervisión.** Una plantilla de panel de Grafana lee los registros de ClickHouse."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locales",
        content: [
          "**Ollama es el destino principal y se pueden añadir servidores compatibles con OpenAI como backends.**"
        ],
        items: [
          "**Los modelos siguen en Ollama.** La pasarela reenvía peticiones y no ejecuta modelos.",
          "**Recomendados por el autor para agentes:** `qwen3.6:27b-q8_0` y `qwen3.6:35b-a3b-q4_K_M`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Ejemplos de uso",
        items: [
          "**Agentes de código con modelos locales.** Apunta Claude Code u Opencode a la pasarela; el autor los cita como probados.",
          "**Un nombre, dos equipos.** Da dos backends a un modelo virtual para que el segundo entre si falla el primero.",
          "**Una clave por aplicación.** Crea claves separadas, por ejemplo para Open WebUI y para scripts, y fija límites."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Errores frecuentes",
        items: [
          "**Mantener el acceso de fábrica.** La contraseña de administrador está publicada en el README y en el código.",
          "**No conservar `/data`.** Allí está la configuración; usa un volumen.",
          "**Ejecutar el script dos veces con el mismo nombre.** Se detiene si ya existe un contenedor o una instalación systemd anterior con ese nombre.",
          "**Esperar funciones con estado de Responses de cualquier backend.** Sin un backend compatible con Responses, la pasarela devuelve `unsupported_feature`.",
          "**Enviar imágenes en formato Anthropic.** El README indica que esos bloques de imagen se descartan."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**Adónde va un prompt depende del backend que configures.** Con un Ollama local el modelo corre en tu hardware; con un proveedor en la nube la petición se envía a ese proveedor. La web habla de cero fugas de datos con inferencia local, algo que no abarca los backends en la nube ni lo que guarden tus propios registros."
        ],
        callouts: [
          {
            type: "note",
            text: "Estas afirmaciones salen del código y de las páginas del proyecto."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "Para quién es y para quién no",
        items: [
          "**Encaja:** con un hogar o equipo pequeño que comparte un servidor Ollama y sabe gestionar un contenedor Linux.",
          "**Encaja:** con administradores que quieren límites por clave y conmutación entre equipos.",
          "**Descártalo:** si eres un único usuario en un equipo; Ollama solo da menos trabajo.",
          "**Descártalo:** si no puedes revisar valores por defecto y registros antes de exponerlo."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licencia",
          "Elígelo cuando"
        ],
        rows: [
          {
            App: "[LiteLLM](/es/power-local-llm/litellm-review)",
            Plataformas: "Mac, Windows, Linux",
            Licencia: "MIT",
            "Elígelo cuando": "quieres una sola interfaz para muchos proveedores locales y en la nube"
          },
          {
            App: "[Plano](/es/power-local-llm/plano-review)",
            Plataformas: "Linux",
            Licencia: "Apache-2.0",
            "Elígelo cuando": "quieres un proxy basado en Envoy para aplicaciones con agentes"
          }
        ],
        note: "Licencia y plataformas proceden de cada ficha del directorio."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Cuál es la contraseña por defecto de Ollama Gateway?",
            a: "El [README](https://github.com/AiursoftWeb/OllamaGateway#readme) indica `admin@default.com` / `Admin@123456!` y el [código de arranque](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) crea esa cuenta. La [página de despliegue de la demo](https://ollama.aiursoft.com/Home/SelfHost) muestra en cambio `admin123`. Cambia la contraseña tras el primer acceso."
          },
          {
            q: "¿Ollama Gateway es gratis?",
            a: "El código es público bajo licencia MIT y no se encontró ningún plan de pago."
          },
          {
            q: "¿Sustituye a Ollama?",
            a: "No. Reenvía peticiones; un backend como Ollama sigue ejecutando los modelos."
          },
          {
            q: "¿Puedo llamarlo sin clave?",
            a: "Solo si se activan las llamadas anónimas; por defecto están desactivadas."
          },
          {
            q: "¿Hay versiones publicadas?",
            a: "El repositorio de GitHub no tiene releases; fija el digest de la imagen si necesitas instalaciones reproducibles."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Una pasarela completa para quien mantiene Ollama para otros: claves, alias, respaldo y cuatro formatos de API en un servidor. Los valores por defecto sirven para probar; antes de abrirla, cambia la contraseña, cierra el registro y revisa los logs."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio y README](https://github.com/AiursoftWeb/OllamaGateway), leídos el 1 de enero de 2027.",
          "[Código de arranque](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) — cuenta de administrador predefinida.",
          "[Middleware de registro](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) y [configuración por defecto](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json).",
          "[Script de instalación](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh), [web](https://ollama.aiursoft.com) y [página de despliegue](https://ollama.aiursoft.com/Home/SelfHost).",
          "[Archivo de licencia](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE) y [política de privacidad de Aiursoft](https://www.aiursoft.com/privacy)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[LiteLLM](/es/power-local-llm/litellm-review) — una API para muchos proveedores.",
          "[Plano](/es/power-local-llm/plano-review) — proxy para aplicaciones con agentes.",
          "[Directorio de IA local](/es/directory) — más aplicaciones de IA local."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Ollama Gateway Avis : clés et quatre API pour Ollama",
    seoTitle: "Ollama Gateway Avis : clés et quatre API pour Ollama",
    intro: "Aiursoft Ollama Gateway est un serveur web auto-hébergé placé devant Ollama, qui ajoute clés d’API, quotas, alias de modèles et plusieurs backends. Le projet ne publie pas de numéros de version ; le code a été [modifié pour la dernière fois le 31 décembre 2026](https://github.com/AiursoftWeb/OllamaGateway/commits/master).",
    metaDescription: "Ollama Gateway place clés d’API, alias de modèles et quatre formats d’API devant Ollama. Installation, mot de passe par défaut à changer, alternatives.",
    twitterDescription: "Avis sur Ollama Gateway : formats Ollama, OpenAI et Anthropic sur votre serveur, avec l’installation et les réglages d’origine à modifier.",
    audience: "Ceux qui font tourner Ollama pour plusieurs personnes ou applications et veulent clés d’API, routage et traces d’usage sans service hébergé.",
    readTime: "5 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis Aiursoft Ollama Gateway",
    targetKeywords: [
      "ollama gateway",
      "ollama gateway avis",
      "aiursoft ollama gateway",
      "clé api ollama",
      "proxy authentification ollama",
      "répartition de charge ollama"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Avec Aiursoft Ollama Gateway, les applications qui parlent les formats Ollama, OpenAI ou Anthropic atteignent votre propre serveur Ollama par une seule adresse protégée par des clés d’API.** **Changez le mot de passe administrateur prédéfini avant d’ouvrir l’accès à d’autres.**",
    quickAnswerTop: {
      fr: {
        question: "Les applications OpenAI et Anthropic peuvent-elles utiliser Ollama via Ollama Gateway ?",
        answer: "Oui, d’après le [README](https://github.com/AiursoftWeb/OllamaGateway#readme) : la passerelle accepte les requêtes Ollama, OpenAI Chat Completions, OpenAI Responses et Anthropic Messages et les traduit pour le backend choisi. Selon l’éditeur, elle est testée avec Claude Code, Open WebUI, Opencode et Roocode.",
        bullets: [
          "Un nom de modèle virtuel peut viser plusieurs backends avec répartition de charge et repli.",
          "Les appels d’API exigent une clé Bearer, sauf si l’accès anonyme est activé.",
          "Première étape après l’installation : changer l’identifiant par défaut `admin@default.com` / `Admin@123456!`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer"
      },
      {
        label: "Avant d’installer",
        anchor: "before-you-install"
      },
      {
        label: "Qu’est-ce que Aiursoft Ollama Gateway ?",
        anchor: "what-is-aiursoft-ollama-gateway"
      },
      {
        label: "Où l’obtenir",
        anchor: "get-it"
      },
      {
        label: "Installer Ollama Gateway",
        anchor: "setup"
      },
      {
        label: "Fonctions et modèles locaux",
        anchor: "how-it-works"
      },
      {
        label: "Modèles locaux",
        anchor: "local-models"
      },
      {
        label: "Exemples d’usage",
        anchor: "usage-examples"
      },
      {
        label: "Erreurs courantes",
        anchor: "common-mistakes"
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy"
      },
      {
        label: "Pour qui, et pour qui pas",
        anchor: "who-should-use"
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives"
      },
      {
        label: "Questions fréquentes",
        anchor: "faq"
      },
      {
        label: "Verdict",
        anchor: "verdict"
      },
      {
        label: "Sources",
        anchor: "sources"
      },
      {
        label: "À lire aussi",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ollama Gateway est un programme serveur qui reçoit les requêtes destinées à un modèle de langage et les transmet à Ollama ou à un autre backend."
          },
          {
            type: "plain-terms",
            text: "C’est une porte d’entrée pour votre serveur de modèles : elle vérifie qui demande, choisit la destination et peut enregistrer la requête."
          }
        ],
        items: [
          "Connexion : changez d’abord le mot de passe administrateur prédéfini.",
          "Journaux : le code écrit le début de chaque requête dans le journal de l’application.",
          "Licence : MIT.",
          "Backends cloud : les prompts qui leur sont envoyés quittent votre machine."
        ],
        callouts: [
          {
            type: "note",
            text: "Non testé en pratique par PromptQuorum. Fondé sur le dépôt, le code source et le site, lus le 1er janvier 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Ollama Gateway",
        content: "**Quatre réglages par défaut méritent un coup d’œil avant le premier démarrage.**",
        items: [
          "Le [code de démarrage](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) crée l’administrateur `admin` avec un mot de passe fixe.",
          "La [configuration par défaut](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json) autorise l’auto-inscription et les mots de passe faibles (`AllowRegister`, `AllowWeakPassword`).",
          "Le [code de journalisation](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) écrit jusqu’à 500 caractères de chaque requête dans le journal, texte du prompt compris le cas échéant.",
          "La trace d’audit complète dans ClickHouse, avec questions et réponses, est désactivée par défaut et demande un serveur ClickHouse."
        ]
      },
      overview: {
        id: "what-is-aiursoft-ollama-gateway",
        title: "Qu’est-ce que Aiursoft Ollama Gateway ?",
        content: [
          "**C’est une application web .NET avec une interface d’administration.** Le projet ajoute ce qu’une installation Ollama simple n’offre pas aux équipes : plusieurs clés d’API, des limites de débit, des noms de modèles virtuels, plusieurs backends avec répartition et bascule, et des signaux de maintien en mémoire.",
          "L’éditeur est Aiursoft ; sa [politique de confidentialité](https://www.aiursoft.com/privacy) désigne AIURSOFT LIMITED à Hong Kong."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Où l’obtenir",
        content: [
          "**Il n’existe pas d’installateur de bureau ; il faut un serveur ou un ordinateur avec Docker, ou le SDK .NET 10 et Node.js.**"
        ],
        columns: [
          "Option",
          "Comment l’obtenir"
        ],
        rows: [
          {
            Option: "Script d’installation (Linux)",
            "Comment l’obtenir": "`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`"
          },
          {
            Option: "Image Docker",
            "Comment l’obtenir": "`aiursoft/ollamagateway`"
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[ollama.aiursoft.com](https://ollama.aiursoft.com)"
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/AiursoftWeb/OllamaGateway)"
          },
          {
            Option: "Confidentialité",
            "Comment l’obtenir": "[aiursoft.com/privacy](https://www.aiursoft.com/privacy)"
          }
        ],
        note: "Le script demande sudo, installe Docker sur certaines distributions Linux et utilise l’image `latest`. Le conteneur écoute par défaut sur le port 5000."
      },
      setup: {
        id: "setup",
        title: "Installer Ollama Gateway",
        content: [
          "**L’ordre suit le README et le code de démarrage.**"
        ],
        numberedItems: [
          "Préparez une machine Linux. Le script peut installer Docker sur Debian, Ubuntu, AnduinOS, RHEL, CentOS ou Fedora.",
          "Lisez le [script d’installation](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh), puis lancez la commande de la section de téléchargement avec le port voulu, ou démarrez l’image `aiursoft/ollamagateway` avec le port 5000 et un volume `/data` persistant.",
          "Ouvrez l’interface web, connectez-vous avec `admin@default.com` / `Admin@123456!` et changez le mot de passe.",
          "Passez `AllowRegister` et `AllowWeakPassword` à `false` dans `/data/appsettings.json`, puis redémarrez le conteneur.",
          "Dans l’administration, ajoutez votre serveur Ollama comme backend et créez un nom de modèle virtuel.",
          "Créez une clé d’API et saisissez l’adresse de la passerelle et la clé dans votre application."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "Fonctions et modèles locaux",
        content: [
          "**La documentation du projet annonce ces fonctions.**"
        ],
        items: [
          "**Formats d’API.** Ollama natif, OpenAI Chat Completions, OpenAI Responses et Anthropic Messages.",
          "**Routage.** Des noms de modèles virtuels peuvent viser plusieurs backends physiques avec répartition de charge et repli par niveaux.",
          "**Quotas et clés.** Plusieurs clés d’API et limitation de débit.",
          "**Supervision.** Un modèle de tableau de bord Grafana lit les enregistrements ClickHouse."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modèles locaux",
        content: [
          "**Ollama est la cible principale ; des serveurs compatibles OpenAI peuvent être ajoutés comme backends.**"
        ],
        items: [
          "**Les modèles restent dans Ollama.** La passerelle transmet les requêtes et n’exécute pas de modèle.",
          "**Choix de l’éditeur pour les agents :** `qwen3.6:27b-q8_0` et `qwen3.6:35b-a3b-q4_K_M`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemples d’usage",
        items: [
          "**Agents de code sur modèles locaux.** Dirigez Claude Code ou Opencode vers la passerelle ; l’éditeur les cite comme testés.",
          "**Un nom, deux machines.** Donnez deux backends à un modèle virtuel pour que le second prenne le relais si le premier échoue.",
          "**Une clé par application.** Créez des clés séparées, par exemple pour Open WebUI et pour vos scripts, et fixez des limites."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erreurs courantes",
        items: [
          "**Conserver l’identifiant d’origine.** Le mot de passe administrateur est publié dans le README et le code source.",
          "**Ne pas conserver `/data`.** La configuration s’y trouve ; montez un volume.",
          "**Relancer le script sous le même nom.** Il s’arrête si un conteneur ou une ancienne installation systemd de ce nom existe.",
          "**Attendre les fonctions avec état de Responses de tout backend.** Sans backend compatible Responses, la passerelle renvoie `unsupported_feature`.",
          "**Envoyer des images au format Anthropic.** Le README indique que ces blocs image sont supprimés."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**La destination d’un prompt dépend du backend configuré.** Avec un Ollama local, le modèle tourne sur votre matériel ; avec un fournisseur cloud, la requête lui est envoyée. Le site évoque une absence de fuite pour l’inférence locale, ce qui ne couvre ni les backends cloud ni vos propres journaux."
        ],
        callouts: [
          {
            type: "note",
            text: "Ces éléments viennent du code et des pages du projet."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "Pour qui, et pour qui pas",
        items: [
          "**Convient :** à un foyer ou une petite équipe qui partage un serveur Ollama et sait gérer un conteneur Linux.",
          "**Convient :** aux administrateurs qui veulent des limites par clé et une bascule entre machines.",
          "**À éviter :** pour un utilisateur seul sur un poste ; Ollama seul demande moins d’entretien.",
          "**À éviter :** si vous ne pouvez pas revoir réglages et journaux avant d’exposer le serveur."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Licence",
          "À choisir si"
        ],
        rows: [
          {
            Application: "[LiteLLM](/fr/power-local-llm/litellm-review)",
            Plateformes: "Mac, Windows, Linux",
            Licence: "MIT",
            "À choisir si": "vous voulez une interface unique vers de nombreux fournisseurs locaux et cloud"
          },
          {
            Application: "[Plano](/fr/power-local-llm/plano-review)",
            Plateformes: "Linux",
            Licence: "Apache-2.0",
            "À choisir si": "vous voulez un proxy basé sur Envoy pour des applications à agents"
          }
        ],
        note: "Licences et plateformes viennent des fiches de l’annuaire."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Quel est le mot de passe par défaut d’Ollama Gateway ?",
            a: "Le [README](https://github.com/AiursoftWeb/OllamaGateway#readme) indique `admin@default.com` / `Admin@123456!` et le [code de démarrage](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) crée ce compte. La [page de déploiement de la démo](https://ollama.aiursoft.com/Home/SelfHost) affiche en revanche `admin123`. Changez le mot de passe dès la première connexion."
          },
          {
            q: "Ollama Gateway est-il gratuit ?",
            a: "Le code est public sous licence MIT et aucune offre payante n’a été trouvée."
          },
          {
            q: "Remplace-t-il Ollama ?",
            a: "Non. Il transmet les requêtes ; un backend comme Ollama exécute toujours les modèles."
          },
          {
            q: "Puis-je l’appeler sans clé ?",
            a: "Seulement si les appels anonymes sont activés ; ils sont désactivés par défaut."
          },
          {
            q: "Existe-t-il des versions publiées ?",
            a: "Le dépôt GitHub ne publie aucune release ; figez le digest de l’image pour des installations reproductibles."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Une passerelle riche pour qui exploite Ollama au profit d’autres : clés, alias, repli et quatre formats d’API dans un seul serveur. Ses réglages d’origine conviennent à un essai ; avant de l’ouvrir, changez le mot de passe, fermez l’inscription et vérifiez les journaux."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt et README](https://github.com/AiursoftWeb/OllamaGateway), lus le 1er janvier 2027.",
          "[Code de démarrage](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) — compte administrateur prédéfini.",
          "[Middleware de journalisation](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) et [configuration par défaut](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json).",
          "[Script d’installation](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh), [site](https://ollama.aiursoft.com) et [page de déploiement](https://ollama.aiursoft.com/Home/SelfHost).",
          "[Fichier de licence](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE) et [politique de confidentialité d’Aiursoft](https://www.aiursoft.com/privacy)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[LiteLLM](/fr/power-local-llm/litellm-review) — une API pour de nombreux fournisseurs.",
          "[Plano](/fr/power-local-llm/plano-review) — proxy pour applications à agents.",
          "[Annuaire de l’IA locale](/fr/directory) — d’autres applications d’IA locale."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Ollama Gatewayレビュー：APIキーと4つの形式",
    seoTitle: "Ollama Gatewayレビュー：APIキーと4つの形式",
    intro: "Aiursoft Ollama Gatewayは、Ollamaの手前に置くセルフホスト型のWebサーバーで、APIキー、利用制限、モデルの別名、複数バックエンドを追加します。バージョン番号は公開されておらず、コードの[最終更新は2026年12月31日](https://github.com/AiursoftWeb/OllamaGateway/commits/master)です。",
    metaDescription: "Ollama GatewayはOllamaの手前にAPIキー、モデル別名、4つのAPI形式を追加します。導入手順、変更すべき初期パスワード、代替ツール2つを解説します。",
    twitterDescription: "Ollama Gatewayのレビュー。Ollama・OpenAI・Anthropicの形式を自分のサーバーで受け付けます。導入手順と変更すべき初期設定も解説。",
    audience: "Ollamaを複数人や複数アプリで使い、クラウドサービスなしでAPIキー、振り分け、利用記録を整えたい人。",
    readTime: "5分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Aiursoft Ollama Gateway レビュー",
    targetKeywords: [
      "ollama gateway",
      "ollama gateway レビュー",
      "aiursoft ollama gateway",
      "ollama APIキー",
      "ollama 認証 プロキシ",
      "ollama 負荷分散"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Aiursoft Ollama Gatewayを使うと、Ollama・OpenAI・Anthropic形式に対応したアプリが、APIキー付きの1つのアドレスから自分のOllamaサーバーを利用できます。** **他の人がアクセスできるようにする前に、初期の管理者パスワードを変更してください。**",
    quickAnswerTop: {
      ja: {
        question: "OpenAIやAnthropic向けのアプリは、Ollama Gateway経由でOllamaを使えますか？",
        answer: "[README](https://github.com/AiursoftWeb/OllamaGateway#readme)によると使えます。Ollama、OpenAI Chat Completions、OpenAI Responses、Anthropic Messagesのリクエストを受け付け、選んだバックエンド向けに変換します。開発元はClaude Code、Open WebUI、Opencode、Roocodeで動作確認済みとしています。",
        bullets: [
          "1つの仮想モデル名を、負荷分散とフォールバック付きの複数バックエンドに向けられます。",
          "匿名アクセスを有効にしない限り、API呼び出しにはBearerキーが必要です。",
          "導入後の最初の作業は、初期ログイン `admin@default.com` / `Admin@123456!` の変更です。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer"
      },
      {
        label: "インストール前の確認",
        anchor: "before-you-install"
      },
      {
        label: "Aiursoft Ollama Gatewayとは",
        anchor: "what-is-aiursoft-ollama-gateway"
      },
      {
        label: "入手方法",
        anchor: "get-it"
      },
      {
        label: "Ollama Gatewayの導入手順",
        anchor: "setup"
      },
      {
        label: "機能とローカルモデル",
        anchor: "how-it-works"
      },
      {
        label: "ローカルモデル対応",
        anchor: "local-models"
      },
      {
        label: "使い方の例",
        anchor: "usage-examples"
      },
      {
        label: "よくある失敗",
        anchor: "common-mistakes"
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy"
      },
      {
        label: "向いている人・向かない人",
        anchor: "who-should-use"
      },
      {
        label: "競合と代替ツール",
        anchor: "vs-alternatives"
      },
      {
        label: "よくある質問",
        anchor: "faq"
      },
      {
        label: "評価",
        anchor: "verdict"
      },
      {
        label: "出典",
        anchor: "sources"
      },
      {
        label: "関連記事",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ollama Gatewayは、言語モデル向けのリクエストを受け取り、Ollamaなどのバックエンドに渡すサーバープログラムです。"
          },
          {
            type: "plain-terms",
            text: "モデルサーバーの玄関口のようなもので、誰の要求かを確認し、行き先を選び、記録することもできます。"
          }
        ],
        items: [
          "ログイン：最初に、初期作成される管理者パスワードを変更します。",
          "ログ：コードは各リクエストの冒頭部分をアプリケーションログに書き込みます。",
          "ライセンス：MIT。",
          "クラウドのバックエンド：そこに送るプロンプトは手元のマシンを離れます。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorumは実機で検証していません。2027年1月1日に読んだリポジトリ、ソースファイル、公式サイトに基づきます。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Ollama Gatewayをインストールする前に",
        content: "**初回起動の前に、4つの初期動作を確認してください。**",
        items: [
          "[起動時のコード](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs)は、固定パスワードの管理者`admin`を作成します。",
          "[初期設定ファイル](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json)は利用者による自己登録と弱いパスワードを許可します（`AllowRegister`、`AllowWeakPassword`）。",
          "[リクエスト記録のコード](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs)は、各リクエスト本文の最大500文字をアプリケーションログに書き出します。プロンプトが含まれることがあります。",
          "質問と回答を含むClickHouseへの完全な監査記録は初期状態では無効で、ClickHouseサーバーが必要です。"
        ]
      },
      overview: {
        id: "what-is-aiursoft-ollama-gateway",
        title: "Aiursoft Ollama Gatewayとは",
        content: [
          "**管理画面を備えた.NET製のWebアプリです。** 単体のOllama構成でチーム利用に足りない機能、複数のAPIキー、レート制限、仮想モデル名、負荷分散と切り替えを行う複数バックエンド、常駐維持の定期通信を追加します。",
          "提供元はAiursoftで、[プライバシーポリシー](https://www.aiursoft.com/privacy)は香港のAIURSOFT LIMITEDと記しています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**デスクトップ用インストーラーはありません。Dockerが動くサーバーやPC、または.NET 10 SDKとNode.jsが必要です。**"
        ],
        columns: [
          "方法",
          "入手先"
        ],
        rows: [
          {
            "方法": "導入スクリプト（Linux）",
            "入手先": "`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`"
          },
          {
            "方法": "Dockerイメージ",
            "入手先": "`aiursoft/ollamagateway`"
          },
          {
            "方法": "公式サイト",
            "入手先": "[ollama.aiursoft.com](https://ollama.aiursoft.com)"
          },
          {
            "方法": "ソースコード",
            "入手先": "[GitHub](https://github.com/AiursoftWeb/OllamaGateway)"
          },
          {
            "方法": "プライバシー",
            "入手先": "[aiursoft.com/privacy](https://www.aiursoft.com/privacy)"
          }
        ],
        note: "スクリプトはsudoを必要とし、一部のLinuxではDockerも導入し、`latest`イメージを使います。コンテナの標準ポートは5000です。"
      },
      setup: {
        id: "setup",
        title: "Ollama Gatewayの導入手順",
        content: [
          "**順序はREADMEと起動コードに沿っています。**"
        ],
        numberedItems: [
          "Linuxマシンを用意します。インストールスクリプトはDebian、Ubuntu、AnduinOS、RHEL、CentOS、FedoraでDockerを導入できます。",
          "[インストールスクリプト](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh)を読んでから、入手方法の欄のコマンドを希望のポートで実行します。または `aiursoft/ollamagateway` イメージをポート5000と永続化した `/data` ボリュームで起動します。",
          "Web画面を開き、`admin@default.com` / `Admin@123456!` でログインしてパスワードを変更します。",
          "`/data/appsettings.json` の `AllowRegister` と `AllowWeakPassword` を `false` にして、コンテナを再起動します。",
          "管理画面でOllamaサーバーをバックエンドに追加し、仮想モデル名を作成します。",
          "APIキーを発行し、ゲートウェイのアドレスとキーをアプリに設定します。"
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "機能とローカルモデル",
        content: [
          "**プロジェクトの文書には次の機能が記載されています。**"
        ],
        items: [
          "**API形式。** Ollamaネイティブ、OpenAI Chat Completions、OpenAI Responses、Anthropic Messages。",
          "**振り分け。** 仮想モデル名を、負荷分散と段階的フォールバック付きの複数の実バックエンドに向けられます。",
          "**制限とキー。** 複数のAPIキーとレート制限。",
          "**監視。** Grafanaダッシュボードのテンプレートが、ClickHouseの記録を読み込みます。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデル対応",
        content: [
          "**主な接続先はOllamaで、OpenAI互換サーバーもバックエンドに追加できます。**"
        ],
        items: [
          "**モデルはOllama側に置きます。** ゲートウェイはリクエストを中継するだけで、モデルは実行しません。",
          "**開発元がエージェント用に推奨するモデル：** `qwen3.6:27b-q8_0` と `qwen3.6:35b-a3b-q4_K_M`。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使い方の例",
        items: [
          "**ローカルモデルでコーディングエージェント。** Claude CodeやOpencodeの接続先をゲートウェイにします。開発元は両方を動作確認済みとしています。",
          "**1つの名前で2台。** 仮想モデルに2つのバックエンドを設定し、1台目が失敗したら2台目に切り替えます。",
          "**アプリごとにキー。** Open WebUI用とスクリプト用などキーを分け、上限を設定します。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "よくある失敗",
        items: [
          "**初期ログインのまま使う。** 管理者パスワードはREADMEとソースコードで公開されています。",
          "**`/data` を永続化しない。** 設定はここに保存されるため、ボリュームを使います。",
          "**同じ名前でスクリプトを2回実行する。** 同名のコンテナや旧systemd版があると停止します。",
          "**どのバックエンドでも状態を持つResponses機能を期待する。** 対応バックエンドがない場合は `unsupported_feature` エラーになります。",
          "**Anthropic形式で画像を送る。** READMEによると、この画像ブロックは破棄されます。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**プロンプトの行き先は設定するバックエンドで決まります。** ローカルのOllamaならモデルは自分のハードウェアで動き、クラウド事業者を指定すればリクエストはそこへ送られます。公式サイトはローカル推論でデータ漏れがないと述べていますが、クラウドのバックエンドや自分のログには当てはまりません。"
        ],
        callouts: [
          {
            type: "note",
            text: "これらはソースファイルとプロジェクトのページによる情報です。"
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "向いている人・向かない人",
        items: [
          "**向いている：** 1台のOllamaサーバーを家庭や小さなチームで共有し、Linuxコンテナを管理できる場合。",
          "**向いている：** キーごとの制限や機器間の切り替えが欲しい管理者。",
          "**向かない：** 1人で1台を使う場合。素のOllamaの方が手間がかかりません。",
          "**向かない：** 公開前に初期設定とログを見直せない場合。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "ライセンス",
          "向いている場合"
        ],
        rows: [
          {
            "アプリ": "[LiteLLM](/ja/power-local-llm/litellm-review)",
            "対応環境": "Mac, Windows, Linux",
            "ライセンス": "MIT",
            "向いている場合": "多くのクラウドとローカルの提供元を一つの窓口にまとめたい場合"
          },
          {
            "アプリ": "[Plano](/ja/power-local-llm/plano-review)",
            "対応環境": "Linux",
            "ライセンス": "Apache-2.0",
            "向いている場合": "エージェントアプリ向けのEnvoyベースのプロキシが欲しい場合"
          }
        ],
        note: "ライセンスと対応環境は各ディレクトリ項目によるものです。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Ollama Gatewayの初期パスワードは？",
            a: "[README](https://github.com/AiursoftWeb/OllamaGateway#readme)には `admin@default.com` / `Admin@123456!` とあり、[起動コード](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs)がこのアカウントを作成します。一方、[デモサイトの導入ページ](https://ollama.aiursoft.com/Home/SelfHost)には `admin123` と表示されています。初回ログイン後すぐに変更してください。"
          },
          {
            q: "Ollama Gatewayは無料ですか？",
            a: "コードはMITライセンスで公開されており、有料プランは見つかりませんでした。"
          },
          {
            q: "Ollamaの代わりになりますか？",
            a: "いいえ。リクエストを中継するもので、モデルはOllamaなどのバックエンドが実行します。"
          },
          {
            q: "キーなしで呼び出せますか？",
            a: "匿名API呼び出しを有効にした場合だけです。初期状態では無効です。"
          },
          {
            q: "バージョン付きのリリースはありますか？",
            a: "GitHubリポジトリにリリースはありません。再現できる導入にはイメージのダイジェストを固定してください。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "評価",
        content: "Ollamaを他の人のために運用する場合に向く多機能ゲートウェイで、キー、別名、フォールバック、4つのAPI形式を1台にまとめます。初期設定は試用向けのため、公開前にパスワードを変え、登録を閉じ、ログを確認してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[リポジトリとREADME](https://github.com/AiursoftWeb/OllamaGateway)（2027年1月1日閲覧）。",
          "[起動コード](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) — 初期管理者アカウント。",
          "[リクエストログのミドルウェア](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs)と[既定の設定](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json)。",
          "[インストールスクリプト](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh)、[公式サイト](https://ollama.aiursoft.com)、[導入ページ](https://ollama.aiursoft.com/Home/SelfHost)。",
          "[ライセンスファイル](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE)と[Aiursoftのプライバシーポリシー](https://www.aiursoft.com/privacy)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[LiteLLM](/ja/power-local-llm/litellm-review) — 多くのモデル提供元を一つのAPIで扱います。",
          "[Plano](/ja/power-local-llm/plano-review) — エージェントアプリ向けプロキシ。",
          "[ローカルAIディレクトリ](/ja/directory) — ほかのローカルAIアプリ。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Ollama Gateway 评测：API 密钥与四种接口格式",
    seoTitle: "Ollama Gateway 评测：API 密钥与四种接口格式",
    intro: "Aiursoft Ollama Gateway 是一个部署在 Ollama 前面的自托管网页服务器，增加 API 密钥、限流、模型别名和多后端支持。项目不发布版本号，代码[最后更新于 2026年12月31日](https://github.com/AiursoftWeb/OllamaGateway/commits/master)。",
    metaDescription: "Ollama Gateway 在 Ollama 前增加 API 密钥、模型别名和四种接口格式。本文介绍安装步骤、必须修改的默认密码，以及两个替代方案，帮助你判断是否适合团队使用。",
    twitterDescription: "Ollama Gateway 评测：在自己的服务器上接收 Ollama、OpenAI 和 Anthropic 格式请求，附安装步骤与需修改的默认设置。",
    audience: "把 Ollama 提供给多人或多个应用使用，希望不依赖托管服务就有 API 密钥、路由和用量记录的人。",
    readTime: "阅读约5分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Aiursoft Ollama Gateway 评测",
    targetKeywords: [
      "ollama gateway",
      "ollama gateway 评测",
      "aiursoft ollama gateway",
      "ollama api 密钥",
      "ollama 认证代理",
      "ollama 负载均衡"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**通过 Aiursoft Ollama Gateway，支持 Ollama、OpenAI 或 Anthropic 接口格式的应用，可以用一个带 API 密钥的地址访问你自己的 Ollama 服务器。** **在让他人访问之前，请先修改预置的管理员密码。**",
    quickAnswerTop: {
      zh: {
        question: "OpenAI 和 Anthropic 的应用能通过 Ollama Gateway 使用 Ollama 吗？",
        answer: "可以，依据 [README](https://github.com/AiursoftWeb/OllamaGateway#readme)：网关接收 Ollama、OpenAI Chat Completions、OpenAI Responses 和 Anthropic Messages 请求，并转换给所选后端。开发者称已用 Claude Code、Open WebUI、Opencode 和 Roocode 测试。",
        bullets: [
          "一个虚拟模型名可以指向多个后端，支持负载均衡和回退。",
          "除非开启匿名访问，否则 API 调用需要 Bearer 密钥。",
          "安装后的第一步：修改默认登录 `admin@default.com` / `Admin@123456!`。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer"
      },
      {
        label: "安装前须知",
        anchor: "before-you-install"
      },
      {
        label: "Aiursoft Ollama Gateway 是什么？",
        anchor: "what-is-aiursoft-ollama-gateway"
      },
      {
        label: "获取方式",
        anchor: "get-it"
      },
      {
        label: "如何安装 Ollama Gateway",
        anchor: "setup"
      },
      {
        label: "功能与本地模型",
        anchor: "how-it-works"
      },
      {
        label: "本地模型支持",
        anchor: "local-models"
      },
      {
        label: "使用示例",
        anchor: "usage-examples"
      },
      {
        label: "常见错误",
        anchor: "common-mistakes"
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy"
      },
      {
        label: "适合谁，不适合谁",
        anchor: "who-should-use"
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives"
      },
      {
        label: "常见问题",
        anchor: "faq"
      },
      {
        label: "结论",
        anchor: "verdict"
      },
      {
        label: "来源",
        anchor: "sources"
      },
      {
        label: "延伸阅读",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ollama Gateway 是一个服务器程序，接收发给语言模型的请求，再转交给 Ollama 或其他后端。"
          },
          {
            type: "plain-terms",
            text: "可以把它看作模型服务器的大门：检查是谁在请求、决定请求去向，并能记录下来。"
          }
        ],
        items: [
          "登录：先修改预置的管理员密码。",
          "日志：代码会把每个请求开头部分写入应用日志。",
          "许可证：MIT。",
          "云端后端：发给它们的提示词会离开你的机器。"
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum 未做实机测试。依据 2027年1月1日查阅的仓库、源码和官网。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Ollama Gateway 之前",
        content: "**首次启动前，请留意四项默认行为。**",
        items: [
          "[启动代码](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs)会用固定密码创建管理员 `admin`。",
          "[默认配置](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json)允许用户自行注册，并接受弱密码（`AllowRegister`、`AllowWeakPassword`）。",
          "[请求日志代码](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs)会把每个请求正文最多 500 个字符写入应用日志，其中可能包含提示词。",
          "写入 ClickHouse 的完整审计记录（含问题和回答）默认关闭，并需要 ClickHouse 服务器。"
        ]
      },
      overview: {
        id: "what-is-aiursoft-ollama-gateway",
        title: "Aiursoft Ollama Gateway 是什么？",
        content: [
          "**它是一个带管理界面的 .NET 网页应用。** 项目补上了单纯 Ollama 在团队使用中缺少的功能：多个 API 密钥、限流、虚拟模型名、带负载均衡和故障切换的多后端，以及保活请求。",
          "发布方是 Aiursoft；其[隐私政策](https://www.aiursoft.com/privacy)写明主体为香港的 AIURSOFT LIMITED。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**没有桌面安装程序；需要装有 Docker 的服务器或电脑，或 .NET 10 SDK 加 Node.js。**"
        ],
        columns: [
          "方式",
          "如何获取"
        ],
        rows: [
          {
            "方式": "安装脚本（Linux）",
            "如何获取": "`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`"
          },
          {
            "方式": "Docker 镜像",
            "如何获取": "`aiursoft/ollamagateway`"
          },
          {
            "方式": "官网",
            "如何获取": "[ollama.aiursoft.com](https://ollama.aiursoft.com)"
          },
          {
            "方式": "源代码",
            "如何获取": "[GitHub](https://github.com/AiursoftWeb/OllamaGateway)"
          },
          {
            "方式": "隐私政策",
            "如何获取": "[aiursoft.com/privacy](https://www.aiursoft.com/privacy)"
          }
        ],
        note: "脚本需要 sudo，在部分 Linux 发行版上会安装 Docker，并使用 `latest` 镜像。容器默认端口为 5000。"
      },
      setup: {
        id: "setup",
        title: "如何安装 Ollama Gateway",
        content: [
          "**顺序依据 README 和启动代码。**"
        ],
        numberedItems: [
          "准备一台 Linux 机器。安装脚本可在 Debian、Ubuntu、AnduinOS、RHEL、CentOS 或 Fedora 上安装 Docker。",
          "先阅读[安装脚本](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh)，再用所需端口运行获取方式中的命令；或以 5000 端口和持久化的 `/data` 卷启动 `aiursoft/ollamagateway` 镜像。",
          "打开网页界面，用 `admin@default.com` / `Admin@123456!` 登录并修改密码。",
          "在 `/data/appsettings.json` 中把 `AllowRegister` 和 `AllowWeakPassword` 设为 `false`，然后重启容器。",
          "在管理界面把 Ollama 服务器添加为后端，并创建虚拟模型名。",
          "创建 API 密钥，在应用中填入网关地址和密钥。"
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "功能与本地模型",
        content: [
          "**项目文档列出了以下功能。**"
        ],
        items: [
          "**接口格式。** Ollama 原生、OpenAI Chat Completions、OpenAI Responses 和 Anthropic Messages。",
          "**路由。** 虚拟模型名可指向多个实体后端，支持负载均衡和分层回退。",
          "**限额与密钥。** 多个 API 密钥和速率限制。",
          "**监控。** Grafana 看板模板读取 ClickHouse 记录。"
        ]
      },
      localModels: {
        id: "local-models",
        title: "本地模型支持",
        content: [
          "**主要对接 Ollama，也可把兼容 OpenAI 的服务器添加为后端。**"
        ],
        items: [
          "**模型仍在 Ollama 中。** 网关只转发请求，自身不运行模型。",
          "**开发者为智能体推荐的模型：** `qwen3.6:27b-q8_0` 和 `qwen3.6:35b-a3b-q4_K_M`。"
        ]
      },
      usage: {
        id: "usage-examples",
        title: "使用示例",
        items: [
          "**用本地模型跑编程智能体。** 让 Claude Code 或 Opencode 指向网关；开发者称两者都已测试。",
          "**一个名字，两台机器。** 给虚拟模型配置两个后端，第一台失败时由第二台接手。",
          "**每个应用一个密钥。** 例如为 Open WebUI 和脚本分别建密钥并设限额。"
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "常见错误",
        items: [
          "**沿用预置登录。** 管理员密码公开写在 README 和源码中。",
          "**没有持久化 `/data`。** 配置保存在那里，请使用卷。",
          "**同名重复运行脚本。** 若已有同名容器或旧的 systemd 安装，脚本会停止。",
          "**期望任意后端都支持有状态的 Responses 功能。** 没有支持 Responses 的后端时，网关返回 `unsupported_feature` 错误。",
          "**用 Anthropic 格式发送图片。** README 称这类图片块会被丢弃。"
        ]
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**提示词发往哪里取决于你配置的后端。** 使用本地 Ollama 时模型运行在自己的硬件上；指向云服务商时请求会发给该服务商。官网称本地推理零数据外泄，但这不涵盖云端后端，也不涵盖你自己日志里保留的内容。"
        ],
        callouts: [
          {
            type: "note",
            text: "以上信息来自源代码和项目页面。"
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "适合谁，不适合谁",
        items: [
          "**适合：** 共享一台 Ollama 服务器且能管理 Linux 容器的家庭或小团队。",
          "**适合：** 希望按密钥限流、在多台机器间切换的管理员。",
          "**不适合：** 单人单机使用，直接用 Ollama 维护更少。",
          "**不适合：** 无法在对外开放前检查默认设置和日志的人。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "许可证",
          "适用情况"
        ],
        rows: [
          {
            "应用": "[LiteLLM](/zh/power-local-llm/litellm-review)",
            "平台": "Mac, Windows, Linux",
            "许可证": "MIT",
            "适用情况": "希望用一个接口对接众多云端和本地服务商"
          },
          {
            "应用": "[Plano](/zh/power-local-llm/plano-review)",
            "平台": "Linux",
            "许可证": "Apache-2.0",
            "适用情况": "需要面向智能体应用的基于 Envoy 的代理"
          }
        ],
        note: "许可证和平台来自各目录条目。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Ollama Gateway 的默认密码是什么？",
            a: "[README](https://github.com/AiursoftWeb/OllamaGateway#readme) 给出 `admin@default.com` / `Admin@123456!`，[启动代码](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs)会创建该账户。而[演示站的部署页面](https://ollama.aiursoft.com/Home/SelfHost)显示的是 `admin123`。首次登录后请立即修改。"
          },
          {
            q: "Ollama Gateway 免费吗？",
            a: "代码以 MIT 许可证公开，未发现付费方案。"
          },
          {
            q: "它能替代 Ollama 吗？",
            a: "不能。它只转发请求，模型仍由 Ollama 等后端运行。"
          },
          {
            q: "不带密钥能调用吗？",
            a: "只有开启匿名 API 调用才可以；默认关闭。"
          },
          {
            q: "有带版本号的发布吗？",
            a: "GitHub 仓库没有发布版本；如需可复现安装，请固定镜像摘要。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "适合为他人运行 Ollama 的功能丰富网关：密钥、别名、回退和四种接口格式集中在一个服务器上。默认设置适合试用，对外开放前请改密码、关闭注册并检查日志。"
      },
      sources: {
        id: "sources",
        title: "来源",
        items: [
          "[仓库与 README](https://github.com/AiursoftWeb/OllamaGateway)，2027年1月1日查阅。",
          "[启动代码](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) — 预置管理员账户。",
          "[请求日志中间件](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs)与[默认配置](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json)。",
          "[安装脚本](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh)、[官网](https://ollama.aiursoft.com)和[部署页面](https://ollama.aiursoft.com/Home/SelfHost)。",
          "[许可证文件](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE)与 [Aiursoft 隐私政策](https://www.aiursoft.com/privacy)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "延伸阅读",
        items: [
          "[LiteLLM](/zh/power-local-llm/litellm-review) — 用一个 API 对接多家模型服务。",
          "[Plano](/zh/power-local-llm/plano-review) — 面向智能体应用的代理。",
          "[本地 AI 目录](/zh/directory) — 更多本地 AI 应用。"
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Ollama Gateway Análise: chaves e quatro APIs para o Ollama",
    seoTitle: "Ollama Gateway Análise: chaves e quatro APIs para o Ollama",
    intro: "O Aiursoft Ollama Gateway é um servidor web auto-hospedado que fica na frente do Ollama e acrescenta chaves de API, limites, apelidos de modelos e vários backends. O projeto não publica números de versão; o código foi [atualizado pela última vez em 31 de dezembro de 2026](https://github.com/AiursoftWeb/OllamaGateway/commits/master).",
    metaDescription: "O Ollama Gateway coloca chaves de API, apelidos de modelos e quatro formatos de API na frente do Ollama. Instalação, senha a trocar e alternativas.",
    twitterDescription: "Análise do Ollama Gateway: formatos Ollama, OpenAI e Anthropic no seu servidor, com a instalação e os padrões que você deve trocar.",
    audience: "Quem roda o Ollama para várias pessoas ou aplicativos e quer chaves de API, roteamento e registros de uso sem um serviço hospedado.",
    readTime: "5 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise Aiursoft Ollama Gateway",
    targetKeywords: [
      "ollama gateway",
      "ollama gateway análise",
      "aiursoft ollama gateway",
      "chave api ollama",
      "proxy autenticação ollama",
      "balanceamento ollama"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Com o Aiursoft Ollama Gateway, apps que falam os formatos do Ollama, da OpenAI ou da Anthropic chegam ao seu próprio servidor Ollama por um único endereço com chaves de API.** **Troque a senha de administrador predefinida antes de liberar o acesso a outras pessoas.**",
    quickAnswerTop: {
      pt: {
        question: "Apps da OpenAI e da Anthropic podem usar o Ollama pelo Ollama Gateway?",
        answer: "Sim, segundo o [README](https://github.com/AiursoftWeb/OllamaGateway#readme): o gateway aceita requisições do Ollama, OpenAI Chat Completions, OpenAI Responses e Anthropic Messages e as traduz para o backend escolhido. O autor diz que ele foi testado com Claude Code, Open WebUI, Opencode e Roocode.",
        bullets: [
          "Um nome de modelo virtual pode apontar para vários backends com balanceamento de carga e fallback.",
          "Chamadas de API exigem chave Bearer, a menos que o acesso anônimo seja ligado.",
          "Primeiro passo após instalar: trocar o login padrão `admin@default.com` / `Admin@123456!`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer"
      },
      {
        label: "Antes de instalar",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Aiursoft Ollama Gateway?",
        anchor: "what-is-aiursoft-ollama-gateway"
      },
      {
        label: "Como obter",
        anchor: "get-it"
      },
      {
        label: "Como instalar o Ollama Gateway",
        anchor: "setup"
      },
      {
        label: "Recursos e modelos locais",
        anchor: "how-it-works"
      },
      {
        label: "Modelos locais",
        anchor: "local-models"
      },
      {
        label: "Exemplos de uso",
        anchor: "usage-examples"
      },
      {
        label: "Erros comuns",
        anchor: "common-mistakes"
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy"
      },
      {
        label: "Para quem serve e para quem não",
        anchor: "who-should-use"
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives"
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq"
      },
      {
        label: "Veredito",
        anchor: "verdict"
      },
      {
        label: "Fontes",
        anchor: "sources"
      },
      {
        label: "Leitura relacionada",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O Ollama Gateway é um programa servidor que recebe pedidos destinados a um modelo de linguagem e os repassa ao Ollama ou a outro backend."
          },
          {
            type: "plain-terms",
            text: "É como a porta de entrada do seu servidor de modelos: confere quem pede, escolhe para onde vai o pedido e pode registrá-lo."
          }
        ],
        items: [
          "Login: troque primeiro a senha de administrador predefinida.",
          "Logs: o código grava o começo de cada requisição no log da aplicação.",
          "Licença: MIT.",
          "Backends na nuvem: prompts enviados a eles saem da sua máquina."
        ],
        callouts: [
          {
            type: "note",
            text: "Não testado na prática pelo PromptQuorum. Com base no repositório, no código-fonte e no site, lidos em 1º de janeiro de 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Ollama Gateway",
        content: "**Quatro comportamentos padrão merecem atenção antes da primeira execução.**",
        items: [
          "O [código de inicialização](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) cria o administrador `admin` com senha fixa.",
          "A [configuração padrão](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json) permite auto-cadastro e aceita senhas fracas (`AllowRegister`, `AllowWeakPassword`).",
          "O [código de registro de requisições](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) grava até 500 caracteres de cada requisição no log, o que pode incluir o prompt.",
          "O registro completo de auditoria no ClickHouse, com perguntas e respostas, vem desligado e exige um servidor ClickHouse."
        ]
      },
      overview: {
        id: "what-is-aiursoft-ollama-gateway",
        title: "O que é o Aiursoft Ollama Gateway?",
        content: [
          "**É uma aplicação web em .NET com interface administrativa.** O projeto acrescenta o que uma instalação simples de Ollama não oferece a equipes: várias chaves de API, limites de requisições, nomes virtuais de modelos, vários backends com balanceamento e contingência e pings para manter modelos carregados.",
          "Quem publica é a Aiursoft; sua [política de privacidade](https://www.aiursoft.com/privacy) cita a AIURSOFT LIMITED, em Hong Kong."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**Não há instalador de desktop; é preciso um servidor ou computador com Docker, ou o SDK do .NET 10 e o Node.js.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            "Opção": "Script de instalação (Linux)",
            "Como obter": "`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`"
          },
          {
            "Opção": "Imagem Docker",
            "Como obter": "`aiursoft/ollamagateway`"
          },
          {
            "Opção": "Site",
            "Como obter": "[ollama.aiursoft.com](https://ollama.aiursoft.com)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/AiursoftWeb/OllamaGateway)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[aiursoft.com/privacy](https://www.aiursoft.com/privacy)"
          }
        ],
        note: "O script pede sudo, instala o Docker em algumas distribuições Linux e usa a imagem `latest`. A porta padrão do contêiner é 5000."
      },
      setup: {
        id: "setup",
        title: "Como instalar o Ollama Gateway",
        content: [
          "**A ordem segue o README e o código de inicialização.**"
        ],
        numberedItems: [
          "Prepare uma máquina Linux. O script pode instalar o Docker no Debian, Ubuntu, AnduinOS, RHEL, CentOS ou Fedora.",
          "Leia o [script de instalação](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh) e rode o comando da seção de download com a porta desejada, ou inicie a imagem `aiursoft/ollamagateway` com a porta 5000 e um volume `/data` persistente.",
          "Abra a interface web, entre com `admin@default.com` / `Admin@123456!` e troque a senha.",
          "Defina `AllowRegister` e `AllowWeakPassword` como `false` em `/data/appsettings.json` e reinicie o contêiner.",
          "Na administração, adicione seu servidor Ollama como backend e crie um nome de modelo virtual.",
          "Crie uma chave de API e informe o endereço do gateway e a chave no seu app."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "Recursos e modelos locais",
        content: [
          "**A documentação do projeto lista estas funções.**"
        ],
        items: [
          "**Formatos de API.** Ollama nativo, OpenAI Chat Completions, OpenAI Responses e Anthropic Messages.",
          "**Roteamento.** Nomes de modelo virtuais podem apontar para vários backends físicos com balanceamento de carga e fallback em níveis.",
          "**Limites e chaves.** Várias chaves de API e limite de requisições.",
          "**Monitoramento.** Um modelo de painel do Grafana lê os registros do ClickHouse."
        ]
      },
      localModels: {
        id: "local-models",
        title: "Modelos locais",
        content: [
          "**O Ollama é o destino principal, e servidores compatíveis com OpenAI podem ser adicionados como backends.**"
        ],
        items: [
          "**Os modelos continuam no Ollama.** O gateway repassa requisições e não executa modelos.",
          "**Indicações do autor para agentes:** `qwen3.6:27b-q8_0` e `qwen3.6:35b-a3b-q4_K_M`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "Exemplos de uso",
        items: [
          "**Agentes de código com modelos locais.** Aponte o Claude Code ou o Opencode para o gateway; o autor cita os dois como testados.",
          "**Um nome, duas máquinas.** Dê dois backends a um modelo virtual para o segundo assumir se o primeiro falhar.",
          "**Uma chave por app.** Crie chaves separadas, por exemplo para o Open WebUI e para scripts, e defina limites."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "Erros comuns",
        items: [
          "**Manter o login de fábrica.** A senha de administrador está publicada no README e no código.",
          "**Não persistir `/data`.** A configuração fica ali; use um volume.",
          "**Rodar o script duas vezes com o mesmo nome.** Ele para se já existir um contêiner ou uma instalação systemd antiga com esse nome.",
          "**Esperar recursos com estado do Responses em qualquer backend.** Sem um backend compatível com Responses, o gateway retorna `unsupported_feature`.",
          "**Enviar imagens no formato Anthropic.** O README informa que esses blocos de imagem são descartados."
        ]
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**Para onde vai um prompt depende do backend configurado.** Com um Ollama local, o modelo roda no seu hardware; com um provedor de nuvem, o pedido é enviado a ele. O site fala em vazamento zero na inferência local, o que não abrange backends na nuvem nem o que os seus próprios logs guardam."
        ],
        callouts: [
          {
            type: "note",
            text: "Essas informações vêm do código e das páginas do projeto."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "Para quem serve e para quem não",
        items: [
          "**Serve:** para uma casa ou equipe pequena que divide um servidor Ollama e sabe administrar um contêiner Linux.",
          "**Serve:** para administradores que querem limites por chave e contingência entre máquinas.",
          "**Não serve:** para um único usuário em um computador; só o Ollama dá menos manutenção.",
          "**Não serve:** para quem não pode revisar padrões e logs antes de expor o servidor."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Licença",
          "Escolha quando"
        ],
        rows: [
          {
            App: "[LiteLLM](/pt/power-local-llm/litellm-review)",
            Plataformas: "Mac, Windows, Linux",
            "Licença": "MIT",
            "Escolha quando": "você quer uma só interface para muitos provedores locais e na nuvem"
          },
          {
            App: "[Plano](/pt/power-local-llm/plano-review)",
            Plataformas: "Linux",
            "Licença": "Apache-2.0",
            "Escolha quando": "você quer um proxy baseado em Envoy para aplicações com agentes"
          }
        ],
        note: "Licença e plataformas vêm de cada ficha do diretório."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "Qual é a senha padrão do Ollama Gateway?",
            a: "O [README](https://github.com/AiursoftWeb/OllamaGateway#readme) informa `admin@default.com` / `Admin@123456!`, e o [código de inicialização](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) cria essa conta. Já a [página de implantação da demo](https://ollama.aiursoft.com/Home/SelfHost) mostra `admin123`. Troque a senha logo após o primeiro acesso."
          },
          {
            q: "O Ollama Gateway é gratuito?",
            a: "O código é público sob a licença MIT e nenhum plano pago foi encontrado."
          },
          {
            q: "Ele substitui o Ollama?",
            a: "Não. Ele repassa requisições; um backend como o Ollama continua executando os modelos."
          },
          {
            q: "Posso chamá-lo sem chave?",
            a: "Só se as chamadas anônimas forem ativadas; por padrão ficam desligadas."
          },
          {
            q: "Existem versões publicadas?",
            a: "O repositório no GitHub não tem releases; fixe o digest da imagem para instalações reproduzíveis."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "Um gateway cheio de recursos para quem mantém o Ollama para outras pessoas: chaves, apelidos, fallback e quatro formatos de API em um servidor. Os padrões servem para testar; antes de liberar o acesso, troque a senha, feche o cadastro e confira os logs."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório e README](https://github.com/AiursoftWeb/OllamaGateway), lidos em 1º de janeiro de 2027.",
          "[Código de inicialização](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) — conta de administrador predefinida.",
          "[Middleware de log](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) e [configuração padrão](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json).",
          "[Script de instalação](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh), [site](https://ollama.aiursoft.com) e [página de implantação](https://ollama.aiursoft.com/Home/SelfHost).",
          "[Arquivo de licença](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE) e [política de privacidade da Aiursoft](https://www.aiursoft.com/privacy)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[LiteLLM](/pt/power-local-llm/litellm-review) — uma API para muitos provedores.",
          "[Plano](/pt/power-local-llm/plano-review) — proxy para aplicações com agentes.",
          "[Diretório de IA local](/pt/directory) — mais aplicativos de IA local."
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "مراجعة Ollama Gateway: مفاتيح وأربع صيغ API لـ Ollama",
    seoTitle: "مراجعة Ollama Gateway: مفاتيح وأربع صيغ API لـ Ollama",
    intro: "Aiursoft Ollama Gateway خادم ويب ذاتي الاستضافة يوضع أمام Ollama ويضيف مفاتيح API وحدود الاستخدام وأسماء بديلة للنماذج وعدة خوادم خلفية. لا ينشر المشروع أرقام إصدارات، و[آخر تحديث للشيفرة كان في 31 ديسمبر 2026](https://github.com/AiursoftWeb/OllamaGateway/commits/master).",
    metaDescription: "يضيف Ollama Gateway مفاتيح API وأسماء بديلة للنماذج وأربع صيغ API أمام Ollama. خطوات الإعداد، وكلمة المرور الافتراضية الواجب تغييرها، وبديلان.",
    twitterDescription: "مراجعة Ollama Gateway: صيغ Ollama وOpenAI وAnthropic على خادمك، مع خطوات الإعداد والإعدادات الافتراضية الواجب تغييرها.",
    audience: "من يشغّل Ollama لعدة أشخاص أو تطبيقات ويريد مفاتيح API وتوجيهاً وسجلات استخدام دون خدمة مستضافة.",
    readTime: "5 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Aiursoft Ollama Gateway",
    targetKeywords: [
      "ollama gateway",
      "مراجعة ollama gateway",
      "aiursoft ollama gateway",
      "مفتاح API لـ Ollama",
      "وكيل مصادقة Ollama",
      "موازنة الحمل Ollama"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**يتيح Aiursoft Ollama Gateway للتطبيقات التي تستخدم صيغ Ollama أو OpenAI أو Anthropic الوصول إلى خادم Ollama الخاص بك عبر عنوان واحد محمي بمفاتيح API.** **غيّر كلمة مرور المدير المعدّة مسبقاً قبل أن يتمكن غيرك من الوصول.**",
    quickAnswerTop: {
      ar: {
        question: "هل تستطيع تطبيقات OpenAI وAnthropic استخدام Ollama عبر Ollama Gateway؟",
        answer: "نعم، وفق [ملف README](https://github.com/AiursoftWeb/OllamaGateway#readme): تقبل البوابة طلبات Ollama وOpenAI Chat Completions وOpenAI Responses وAnthropic Messages وتحوّلها للخادم الخلفي الذي تختاره. ويقول المطوّر إنها اختُبرت مع Claude Code وOpen WebUI وOpencode وRoocode.",
        bullets: [
          "يمكن لاسم نموذج افتراضي أن يشير إلى عدة خوادم خلفية مع توزيع الحمل والتحويل الاحتياطي.",
          "تتطلب استدعاءات API مفتاح Bearer ما لم يُفعَّل الوصول المجهول.",
          "أول خطوة بعد التثبيت: تغيير بيانات الدخول الافتراضية `admin@default.com` / `Admin@123456!`."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer"
      },
      {
        label: "قبل التثبيت",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Aiursoft Ollama Gateway؟",
        anchor: "what-is-aiursoft-ollama-gateway"
      },
      {
        label: "طرق الحصول عليه",
        anchor: "get-it"
      },
      {
        label: "كيفية إعداد Ollama Gateway",
        anchor: "setup"
      },
      {
        label: "الميزات والنماذج المحلية",
        anchor: "how-it-works"
      },
      {
        label: "دعم النماذج المحلية",
        anchor: "local-models"
      },
      {
        label: "أمثلة على الاستخدام",
        anchor: "usage-examples"
      },
      {
        label: "أخطاء شائعة",
        anchor: "common-mistakes"
      },
      {
        label: "مسار البيانات والخصوصية",
        anchor: "privacy"
      },
      {
        label: "لمن يناسب ولمن لا يناسب",
        anchor: "who-should-use"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq"
      },
      {
        label: "الحكم",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءة ذات صلة",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ollama Gateway برنامج خادم يستقبل الطلبات الموجهة إلى نموذج لغوي ويمررها إلى Ollama أو خادم خلفي آخر."
          },
          {
            type: "plain-terms",
            text: "تصوّره باباً أمامياً لخادم النماذج: يتحقق من صاحب الطلب ويختار وجهته ويمكنه تسجيله."
          }
        ],
        items: [
          "الدخول: غيّر أولاً كلمة مرور المدير المعدّة مسبقاً.",
          "السجلات: تكتب الشيفرة بداية كل طلب في سجل التطبيق.",
          "الرخصة: MIT.",
          "الخوادم السحابية: المطالبات المرسلة إليها تغادر جهازك."
        ],
        callouts: [
          {
            type: "note",
            text: "لم يختبر PromptQuorum الأداة عملياً. بالاستناد إلى المستودع وملفات الشيفرة والموقع كما قرئت في 1 يناير 2027."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Ollama Gateway",
        content: "**أربعة سلوكيات افتراضية تستحق النظر قبل التشغيل الأول.**",
        items: [
          "تنشئ [شيفرة بدء التشغيل](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) المدير `admin` بكلمة مرور ثابتة.",
          "يسمح [الإعداد الافتراضي](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json) بالتسجيل الذاتي ويقبل كلمات مرور ضعيفة (`AllowRegister` و`AllowWeakPassword`).",
          "تكتب [شيفرة تسجيل الطلبات](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) حتى 500 حرف من نص كل طلب في سجل التطبيق، وقد يشمل ذلك نص المطالبة.",
          "سجل التدقيق الكامل في ClickHouse بالأسئلة والأجوبة معطّل افتراضياً ويحتاج إلى خادم ClickHouse."
        ]
      },
      overview: {
        id: "what-is-aiursoft-ollama-gateway",
        title: "ما هو Aiursoft Ollama Gateway؟",
        content: [
          "**هو تطبيق ويب مبني بـ .NET بواجهة إدارة.** يضيف المشروع ما ينقص إعداد Ollama البسيط للفرق: عدة مفاتيح API وحدود معدل وأسماء نماذج افتراضية وعدة خوادم خلفية مع موازنة حمل وتحويل عند التعطل ونبضات لإبقاء النماذج محمّلة.",
          "الناشر هو Aiursoft، وتذكر [سياسة الخصوصية](https://www.aiursoft.com/privacy) شركة AIURSOFT LIMITED في هونغ كونغ."
        ]
      },
      getIt: {
        id: "get-it",
        title: "طرق الحصول عليه",
        content: [
          "**لا يوجد مثبّت لسطح المكتب؛ تحتاج إلى خادم أو حاسوب عليه Docker، أو .NET 10 SDK مع Node.js.**"
        ],
        columns: [
          "الطريقة",
          "كيفية الحصول عليه"
        ],
        rows: [
          {
            "الطريقة": "سكربت التثبيت (Linux)",
            "كيفية الحصول عليه": "`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`"
          },
          {
            "الطريقة": "صورة Docker",
            "كيفية الحصول عليه": "`aiursoft/ollamagateway`"
          },
          {
            "الطريقة": "الموقع",
            "كيفية الحصول عليه": "[ollama.aiursoft.com](https://ollama.aiursoft.com)"
          },
          {
            "الطريقة": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[GitHub](https://github.com/AiursoftWeb/OllamaGateway)"
          },
          {
            "الطريقة": "الخصوصية",
            "كيفية الحصول عليه": "[aiursoft.com/privacy](https://www.aiursoft.com/privacy)"
          }
        ],
        note: "يطلب السكربت صلاحية sudo ويثبّت Docker على بعض توزيعات Linux ويستخدم الصورة `latest`. المنفذ الافتراضي للحاوية هو 5000."
      },
      setup: {
        id: "setup",
        title: "كيفية إعداد Ollama Gateway",
        content: [
          "**يتبع الترتيب ملف README وشيفرة بدء التشغيل.**"
        ],
        numberedItems: [
          "جهّز جهاز Linux. يستطيع سكربت التثبيت تثبيت Docker على Debian أو Ubuntu أو AnduinOS أو RHEL أو CentOS أو Fedora.",
          "اقرأ [سكربت التثبيت](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh) ثم نفّذ الأمر الوارد في قسم التنزيل بالمنفذ الذي تريده، أو شغّل الصورة `aiursoft/ollamagateway` على المنفذ 5000 مع وحدة تخزين دائمة `/data`.",
          "افتح واجهة الويب وسجّل الدخول بـ `admin@default.com` / `Admin@123456!` ثم غيّر كلمة المرور.",
          "اضبط `AllowRegister` و`AllowWeakPassword` على `false` في `/data/appsettings.json` ثم أعد تشغيل الحاوية.",
          "في واجهة الإدارة أضف خادم Ollama كخادم خلفي وأنشئ اسم نموذج افتراضياً.",
          "أنشئ مفتاح API وأدخل عنوان البوابة والمفتاح في تطبيقك."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "الميزات والنماذج المحلية",
        content: [
          "**يذكر توثيق المشروع الوظائف التالية.**"
        ],
        items: [
          "**صيغ API.** Ollama الأصلية وOpenAI Chat Completions وOpenAI Responses وAnthropic Messages.",
          "**التوجيه.** يمكن للأسماء الافتراضية أن تشير إلى عدة خوادم فعلية مع توزيع الحمل وتحويل احتياطي متدرّج.",
          "**الحدود والمفاتيح.** عدة مفاتيح API وتحديد لمعدل الطلبات.",
          "**المراقبة.** قالب لوحة Grafana يقرأ سجلات ClickHouse."
        ]
      },
      localModels: {
        id: "local-models",
        title: "دعم النماذج المحلية",
        content: [
          "**الوجهة الرئيسية هي Ollama، ويمكن إضافة خوادم متوافقة مع OpenAI كخوادم خلفية.**"
        ],
        items: [
          "**تبقى النماذج في Ollama.** تمرّر البوابة الطلبات ولا تشغّل النماذج بنفسها.",
          "**ترشيحات المطوّر لعمل الوكلاء:** `qwen3.6:27b-q8_0` و`qwen3.6:35b-a3b-q4_K_M`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "أمثلة على الاستخدام",
        items: [
          "**وكلاء برمجة بنماذج محلية.** وجّه Claude Code أو Opencode إلى البوابة؛ يذكر المطوّر أنه اختبرهما.",
          "**اسم واحد وجهازان.** امنح النموذج الافتراضي خادمين ليتولى الثاني إذا تعطّل الأول.",
          "**مفتاح لكل تطبيق.** أنشئ مفاتيح منفصلة، مثلاً لـ Open WebUI وللسكربتات، وحدّد الحدود."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "أخطاء شائعة",
        items: [
          "**الإبقاء على بيانات الدخول المعدّة مسبقاً.** كلمة مرور المدير منشورة في README وفي الشيفرة.",
          "**عدم حفظ `/data` بشكل دائم.** الإعدادات هناك، فاستخدم وحدة تخزين.",
          "**تشغيل السكربت مرتين بالاسم نفسه.** يتوقف إذا وُجدت حاوية أو نسخة systemd قديمة بهذا الاسم.",
          "**توقع ميزات Responses ذات الحالة من أي خادم.** دون خادم يدعم Responses تُرجع البوابة الخطأ `unsupported_feature`.",
          "**إرسال صور بصيغة Anthropic.** يذكر README أن كتل الصور هذه تُحذف."
        ]
      },
      privacy: {
        id: "privacy",
        title: "مسار البيانات والخصوصية",
        content: [
          "**وجهة المطالبة تحددها الخوادم التي تضبطها.** مع Ollama محلي يعمل النموذج على عتادك، ومع مزوّد سحابي يُرسل الطلب إليه. يتحدث الموقع عن عدم تسرب البيانات في الاستدلال المحلي، وهذا لا يشمل الخوادم السحابية ولا ما تحتفظ به سجلاتك."
        ],
        callouts: [
          {
            type: "note",
            text: "هذه المعلومات من ملفات الشيفرة وصفحات المشروع."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "لمن يناسب ولمن لا يناسب",
        items: [
          "**يناسب:** أسرة أو فريقاً صغيراً يتشارك خادم Ollama ويستطيع إدارة حاوية Linux.",
          "**يناسب:** المشرفين الذين يريدون حدوداً لكل مفتاح وتحويلاً بين الأجهزة.",
          "**لا يناسب:** مستخدماً واحداً على جهاز واحد، فـ Ollama وحده أقل صيانة.",
          "**لا يناسب:** من لا يستطيع مراجعة الإعدادات والسجلات قبل إتاحة الخادم."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "الترخيص",
          "اختره إذا"
        ],
        rows: [
          {
            "التطبيق": "[LiteLLM](/ar/power-local-llm/litellm-review)",
            "المنصات": "Mac, Windows, Linux",
            "الترخيص": "MIT",
            "اختره إذا": "تريد واجهة واحدة لعدة مزوّدين محليين وسحابيين"
          },
          {
            "التطبيق": "[Plano](/ar/power-local-llm/plano-review)",
            "المنصات": "Linux",
            "الترخيص": "Apache-2.0",
            "اختره إذا": "تريد وكيلاً مبنياً على Envoy لتطبيقات الوكلاء"
          }
        ],
        note: "الرخص والمنصات من بطاقات الدليل."
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "ما كلمة المرور الافتراضية لـ Ollama Gateway؟",
            a: "يذكر [ملف README](https://github.com/AiursoftWeb/OllamaGateway#readme) `admin@default.com` / `Admin@123456!`، وتنشئ [شيفرة بدء التشغيل](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) هذا الحساب. أما [صفحة النشر في الموقع التجريبي](https://ollama.aiursoft.com/Home/SelfHost) فتعرض `admin123`. غيّر كلمة المرور بعد أول دخول مباشرة."
          },
          {
            q: "هل Ollama Gateway مجاني؟",
            a: "الشيفرة منشورة برخصة MIT ولم نعثر على خطة مدفوعة."
          },
          {
            q: "هل يحل محل Ollama؟",
            a: "لا. يمرّر الطلبات، ويظل خادم خلفي مثل Ollama هو من يشغّل النماذج."
          },
          {
            q: "هل يمكنني استدعاؤه دون مفتاح؟",
            a: "فقط إذا فُعّلت استدعاءات API المجهولة، وهي معطّلة افتراضياً."
          },
          {
            q: "هل توجد إصدارات مرقّمة؟",
            a: "لا يحتوي مستودع GitHub على إصدارات؛ ثبّت digest الصورة إذا أردت تثبيتاً قابلاً للتكرار."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الحكم",
        content: "بوابة غنية بالميزات لمن يشغّل Ollama للآخرين: مفاتيح وأسماء بديلة وتحويل احتياطي وأربع صيغ API في خادم واحد. إعداداتها الافتراضية تناسب التجربة، فغيّر كلمة المرور وأغلق التسجيل وراجع السجلات قبل إتاحتها."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[المستودع وملف README](https://github.com/AiursoftWeb/OllamaGateway)، قرئ في 1 يناير 2027.",
          "[شيفرة بدء التشغيل](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) — حساب المدير المعدّ مسبقاً.",
          "[وسيط تسجيل الطلبات](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) و[الإعدادات الافتراضية](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json).",
          "[سكربت التثبيت](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh) و[الموقع](https://ollama.aiursoft.com) و[صفحة النشر](https://ollama.aiursoft.com/Home/SelfHost).",
          "[ملف الرخصة](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE) و[سياسة خصوصية Aiursoft](https://www.aiursoft.com/privacy)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءة ذات صلة",
        items: [
          "[LiteLLM](/ar/power-local-llm/litellm-review) — واجهة API واحدة لمزوّدين كثيرين.",
          "[Plano](/ar/power-local-llm/plano-review) — وكيل لتطبيقات الوكلاء.",
          "[دليل الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من تطبيقات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Overview & Reference",
    title: "Ollama Gateway 리뷰: API 키와 네 가지 API 형식",
    seoTitle: "Ollama Gateway 리뷰: API 키와 네 가지 API 형식",
    intro: "Aiursoft Ollama Gateway는 Ollama 앞에 두는 자체 호스팅 웹 서버로, API 키, 사용 한도, 모델 별칭, 여러 백엔드를 추가합니다. 프로젝트는 버전 번호를 공개하지 않으며 코드는 [2026년 12월 31일에 마지막으로 업데이트](https://github.com/AiursoftWeb/OllamaGateway/commits/master)되었습니다.",
    metaDescription: "Ollama Gateway는 Ollama 앞에 API 키, 모델 별칭, 네 가지 API 형식을 더합니다. 설치 단계, 꼭 바꿔야 할 기본 비밀번호, 대안 두 가지를 정리했습니다.",
    twitterDescription: "Ollama Gateway 리뷰: 내 서버에서 Ollama, OpenAI, Anthropic 형식 요청을 받습니다. 설치 단계와 바꿔야 할 기본 설정을 함께 안내합니다.",
    audience: "Ollama를 여러 사람이나 앱이 함께 쓰며, 호스팅 서비스 없이 API 키, 라우팅, 사용 기록을 원하는 사용자.",
    readTime: "5분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Aiursoft Ollama Gateway 리뷰",
    targetKeywords: [
      "ollama gateway",
      "ollama gateway 리뷰",
      "aiursoft ollama gateway",
      "ollama api 키",
      "ollama 인증 프록시",
      "ollama 부하 분산"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: "**Aiursoft Ollama Gateway를 쓰면 Ollama, OpenAI, Anthropic 형식을 사용하는 앱이 API 키가 걸린 하나의 주소로 내 Ollama 서버에 접속할 수 있습니다.** **다른 사람이 접속할 수 있게 하기 전에 미리 설정된 관리자 비밀번호를 바꾸십시오.**",
    quickAnswerTop: {
      ko: {
        question: "OpenAI·Anthropic용 앱이 Ollama Gateway를 통해 Ollama를 사용할 수 있습니까?",
        answer: "[README](https://github.com/AiursoftWeb/OllamaGateway#readme)에 따르면 가능합니다. 게이트웨이는 Ollama, OpenAI Chat Completions, OpenAI Responses, Anthropic Messages 요청을 받아 선택한 백엔드에 맞게 변환합니다. 개발사는 Claude Code, Open WebUI, Opencode, Roocode로 시험했다고 밝힙니다.",
        bullets: [
          "가상 모델 이름 하나를 부하 분산과 장애 전환을 갖춘 여러 백엔드에 연결할 수 있습니다.",
          "익명 접근을 켜지 않으면 API 호출에는 Bearer 키가 필요합니다.",
          "설치 후 첫 단계: 기본 로그인 `admin@default.com` / `Admin@123456!` 변경."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer"
      },
      {
        label: "설치 전 확인",
        anchor: "before-you-install"
      },
      {
        label: "Aiursoft Ollama Gateway이란?",
        anchor: "what-is-aiursoft-ollama-gateway"
      },
      {
        label: "설치 방법",
        anchor: "get-it"
      },
      {
        label: "Ollama Gateway 설치 방법",
        anchor: "setup"
      },
      {
        label: "기능과 로컬 모델",
        anchor: "how-it-works"
      },
      {
        label: "로컬 모델 지원",
        anchor: "local-models"
      },
      {
        label: "사용 예시",
        anchor: "usage-examples"
      },
      {
        label: "흔한 실수",
        anchor: "common-mistakes"
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy"
      },
      {
        label: "적합한 사용자와 그렇지 않은 사용자",
        anchor: "who-should-use"
      },
      {
        label: "경쟁 도구와 대안",
        anchor: "vs-alternatives"
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq"
      },
      {
        label: "평가",
        anchor: "verdict"
      },
      {
        label: "출처",
        anchor: "sources"
      },
      {
        label: "관련 글",
        anchor: "related-reading"
      }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "Ollama Gateway는 언어 모델로 가는 요청을 받아 Ollama나 다른 백엔드로 넘기는 서버 프로그램입니다."
          },
          {
            type: "plain-terms",
            text: "모델 서버의 현관문처럼, 누가 요청하는지 확인하고 보낼 곳을 고르며 기록할 수 있습니다."
          }
        ],
        items: [
          "로그인: 미리 설정된 관리자 비밀번호를 가장 먼저 바꾸십시오.",
          "로그: 코드는 각 요청의 앞부분을 애플리케이션 로그에 씁니다.",
          "라이선스: MIT.",
          "클라우드 백엔드: 그곳으로 보낸 프롬프트는 내 컴퓨터를 벗어납니다."
        ],
        callouts: [
          {
            type: "note",
            text: "PromptQuorum은 직접 시험하지 않았습니다. 2027년 1월 1일에 읽은 저장소, 소스 파일, 웹사이트를 바탕으로 합니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Ollama Gateway 설치 전 확인",
        content: "**처음 실행하기 전에 네 가지 기본 동작을 확인하십시오.**",
        items: [
          "[시작 코드](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs)는 고정 비밀번호를 가진 관리자 `admin`을 만듭니다.",
          "[기본 설정](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json)은 사용자의 자체 가입과 약한 비밀번호를 허용합니다(`AllowRegister`, `AllowWeakPassword`).",
          "[요청 로깅 코드](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs)는 각 요청 본문을 최대 500자까지 애플리케이션 로그에 기록하며 프롬프트가 포함될 수 있습니다.",
          "질문과 답변이 담긴 ClickHouse 전체 감사 기록은 기본적으로 꺼져 있고 ClickHouse 서버가 필요합니다."
        ]
      },
      overview: {
        id: "what-is-aiursoft-ollama-gateway",
        title: "Aiursoft Ollama Gateway이란?",
        content: [
          "**관리 화면이 있는 .NET 웹 애플리케이션입니다.** 단순한 Ollama 구성에 팀 사용에서 부족한 기능, 즉 여러 API 키, 속도 제한, 가상 모델 이름, 부하 분산과 장애 전환을 하는 여러 백엔드, 모델 유지 신호를 더합니다.",
          "배포자는 Aiursoft이며 [개인정보처리방침](https://www.aiursoft.com/privacy)은 홍콩의 AIURSOFT LIMITED를 명시합니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "설치 방법",
        content: [
          "**데스크톱 설치 프로그램은 없습니다. Docker가 있는 서버나 컴퓨터, 또는 .NET 10 SDK와 Node.js가 필요합니다.**"
        ],
        columns: [
          "방법",
          "설치 안내"
        ],
        rows: [
          {
            "방법": "설치 스크립트(Linux)",
            "설치 안내": "`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`"
          },
          {
            "방법": "Docker 이미지",
            "설치 안내": "`aiursoft/ollamagateway`"
          },
          {
            "방법": "웹사이트",
            "설치 안내": "[ollama.aiursoft.com](https://ollama.aiursoft.com)"
          },
          {
            "방법": "소스 코드",
            "설치 안내": "[GitHub](https://github.com/AiursoftWeb/OllamaGateway)"
          },
          {
            "방법": "개인정보 처리",
            "설치 안내": "[aiursoft.com/privacy](https://www.aiursoft.com/privacy)"
          }
        ],
        note: "스크립트는 sudo가 필요하고 일부 Linux 배포판에서는 Docker를 설치하며 `latest` 이미지를 사용합니다. 컨테이너 기본 포트는 5000입니다."
      },
      setup: {
        id: "setup",
        title: "Ollama Gateway 설치 방법",
        content: [
          "**순서는 README와 시작 코드를 따릅니다.**"
        ],
        numberedItems: [
          "Linux 컴퓨터를 준비합니다. 설치 스크립트는 Debian, Ubuntu, AnduinOS, RHEL, CentOS, Fedora에 Docker를 설치할 수 있습니다.",
          "[설치 스크립트](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh)를 읽은 뒤 받는 방법의 명령을 원하는 포트로 실행하거나, `aiursoft/ollamagateway` 이미지를 5000 포트와 영구 `/data` 볼륨으로 시작합니다.",
          "웹 화면을 열고 `admin@default.com` / `Admin@123456!` 로 로그인해 비밀번호를 바꿉니다.",
          "`/data/appsettings.json`에서 `AllowRegister`와 `AllowWeakPassword`를 `false`로 바꾸고 컨테이너를 다시 시작합니다.",
          "관리 화면에서 Ollama 서버를 백엔드로 추가하고 가상 모델 이름을 만듭니다.",
          "API 키를 만들고 게이트웨이 주소와 키를 앱에 입력합니다."
        ]
      },
      howItWorks: {
        id: "how-it-works",
        title: "기능과 로컬 모델",
        content: [
          "**프로젝트 문서에는 다음 기능이 나와 있습니다.**"
        ],
        items: [
          "**API 형식.** Ollama 네이티브, OpenAI Chat Completions, OpenAI Responses, Anthropic Messages.",
          "**라우팅.** 가상 모델 이름을 부하 분산과 단계별 장애 전환을 갖춘 여러 실제 백엔드에 연결할 수 있습니다.",
          "**한도와 키.** 여러 API 키와 속도 제한.",
          "**모니터링.** Grafana 대시보드 템플릿이 ClickHouse 기록을 읽습니다."
        ]
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델 지원",
        content: [
          "**주 대상은 Ollama이며 OpenAI 호환 서버도 백엔드로 추가할 수 있습니다.**"
        ],
        items: [
          "**모델은 Ollama에 둡니다.** 게이트웨이는 요청을 전달할 뿐 모델을 직접 실행하지 않습니다.",
          "**개발사가 에이전트 작업에 추천하는 모델:** `qwen3.6:27b-q8_0`, `qwen3.6:35b-a3b-q4_K_M`."
        ]
      },
      usage: {
        id: "usage-examples",
        title: "사용 예시",
        items: [
          "**로컬 모델로 코딩 에이전트.** Claude Code나 Opencode를 게이트웨이에 연결합니다. 개발사는 둘 다 시험했다고 밝힙니다.",
          "**이름 하나, 컴퓨터 두 대.** 가상 모델에 백엔드 두 개를 지정해 첫 번째가 실패하면 두 번째가 이어받게 합니다.",
          "**앱마다 키 하나.** Open WebUI용과 스크립트용처럼 키를 나누고 한도를 설정합니다."
        ]
      },
      commonMistakes: {
        id: "common-mistakes",
        title: "흔한 실수",
        items: [
          "**기본 로그인을 그대로 두기.** 관리자 비밀번호는 README와 소스 코드에 공개되어 있습니다.",
          "**`/data`를 영구 저장하지 않기.** 설정이 그곳에 있으므로 볼륨을 사용하십시오.",
          "**같은 이름으로 스크립트를 두 번 실행하기.** 같은 이름의 컨테이너나 이전 systemd 설치가 있으면 중단됩니다.",
          "**아무 백엔드에서나 상태 저장 Responses 기능 기대하기.** Responses를 지원하는 백엔드가 없으면 `unsupported_feature` 오류를 반환합니다.",
          "**Anthropic 형식으로 이미지 보내기.** README에 따르면 이 이미지 블록은 삭제됩니다."
        ]
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**프롬프트가 어디로 가는지는 설정한 백엔드에 달려 있습니다.** 로컬 Ollama를 쓰면 모델은 내 하드웨어에서 실행되고, 클라우드 제공자를 지정하면 요청이 그곳으로 전송됩니다. 웹사이트는 로컬 추론에서 데이터 유출이 없다고 하지만, 클라우드 백엔드나 내 로그에 남는 내용까지 뜻하지는 않습니다."
        ],
        callouts: [
          {
            type: "note",
            text: "이 내용은 소스 파일과 프로젝트 페이지에서 확인한 것입니다."
          }
        ]
      },
      whoShouldNotUse: {
        id: "who-should-use",
        title: "적합한 사용자와 그렇지 않은 사용자",
        items: [
          "**적합:** Ollama 서버 한 대를 함께 쓰고 Linux 컨테이너를 관리할 수 있는 가정이나 소규모 팀.",
          "**적합:** 키별 한도와 장비 간 장애 전환을 원하는 관리자.",
          "**부적합:** 혼자 한 대를 쓰는 경우. Ollama만 쓰면 관리가 덜 듭니다.",
          "**부적합:** 외부에 열기 전에 기본값과 로그를 점검할 수 없는 경우."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "라이선스",
          "이럴 때 선택"
        ],
        rows: [
          {
            "앱": "[LiteLLM](/ko/power-local-llm/litellm-review)",
            "플랫폼": "Mac, Windows, Linux",
            "라이선스": "MIT",
            "이럴 때 선택": "여러 클라우드와 로컬 제공자를 하나의 인터페이스로 묶고 싶을 때"
          },
          {
            "앱": "[Plano](/ko/power-local-llm/plano-review)",
            "플랫폼": "Linux",
            "라이선스": "Apache-2.0",
            "이럴 때 선택": "에이전트 앱용 Envoy 기반 프록시가 필요할 때"
          }
        ],
        note: "라이선스와 플랫폼은 각 디렉터리 항목의 정보입니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Ollama Gateway의 기본 비밀번호는 무엇입니까?",
            a: "[README](https://github.com/AiursoftWeb/OllamaGateway#readme)에는 `admin@default.com` / `Admin@123456!` 가 나와 있고 [시작 코드](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs)가 이 계정을 만듭니다. 반면 [데모 사이트의 배포 페이지](https://ollama.aiursoft.com/Home/SelfHost)에는 `admin123`이 표시됩니다. 첫 로그인 직후 바꾸십시오."
          },
          {
            q: "Ollama Gateway는 무료입니까?",
            a: "코드는 MIT 라이선스로 공개되어 있으며 유료 요금제는 확인되지 않았습니다."
          },
          {
            q: "Ollama를 대체합니까?",
            a: "아닙니다. 요청을 전달할 뿐이며 모델은 Ollama 같은 백엔드가 실행합니다."
          },
          {
            q: "키 없이 호출할 수 있습니까?",
            a: "익명 API 호출 설정을 켠 경우에만 가능하며 기본값은 꺼짐입니다."
          },
          {
            q: "버전이 붙은 릴리스가 있습니까?",
            a: "GitHub 저장소에는 릴리스가 없으므로 재현 가능한 설치가 필요하면 이미지 digest를 고정하십시오."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "평가",
        content: "다른 사람을 위해 Ollama를 운영하는 사용자에게 기능이 풍부한 게이트웨이로, 키, 별칭, 장애 전환, 네 가지 API 형식을 서버 하나에 담았습니다. 기본값은 시험용이므로 외부에 열기 전에 비밀번호를 바꾸고 가입을 막고 로그를 확인하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[저장소와 README](https://github.com/AiursoftWeb/OllamaGateway), 2027년 1월 1일 확인.",
          "[시작 코드](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) — 미리 설정된 관리자 계정.",
          "[요청 로깅 미들웨어](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs)와 [기본 설정](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json).",
          "[설치 스크립트](https://github.com/AiursoftWeb/OllamaGateway/blob/master/install.sh), [웹사이트](https://ollama.aiursoft.com), [배포 페이지](https://ollama.aiursoft.com/Home/SelfHost).",
          "[라이선스 파일](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE)과 [Aiursoft 개인정보 처리방침](https://www.aiursoft.com/privacy)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[LiteLLM](/ko/power-local-llm/litellm-review) — 여러 모델 제공자를 위한 하나의 API.",
          "[Plano](/ko/power-local-llm/plano-review) — 에이전트 앱용 프록시.",
          "[로컬 AI 디렉터리](/ko/directory) — 더 많은 로컬 AI 앱."
        ]
      }
    }
  }
}
