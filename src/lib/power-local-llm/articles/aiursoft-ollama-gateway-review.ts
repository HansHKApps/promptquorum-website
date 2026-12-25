// Aiursoft Ollama Gateway Review: self-hosted gateway in front of Ollama
// Slug: aiursoft-ollama-gateway-review
// Sources (all read 2026-12-25, no hands-on testing): github.com/AiursoftWeb/OllamaGateway (README, LICENSE, install.sh, Dockerfile, ProgramExtends.cs,
// RequestLoggingMiddleware.cs, appsettings), ollama.aiursoft.com (home, SelfHost), aiursoft.com (privacy, terms). Fact file: docs/name-search-facts/aiursoft-ollama-gateway.md

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    originalSource: 'https://github.com/AiursoftWeb/OllamaGateway',
    nugget: {
      angle: 'Change the default admin login',
      fact: 'A fresh installation creates an administrator account whose password is published in the README and source code.',
      sourceUrl: 'https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs',
      readDate: '2026-12-25',
    },
    title: 'Ollama Gateway Review: Change the Default Admin Login',
    seoTitle: 'Ollama Gateway Review: Change the Default Admin Login',
    intro: 'Aiursoft Ollama Gateway is a self-hosted web server that sits in front of Ollama and adds API keys, limits, model aliases and several backends. The project publishes no release numbers; its code was [last updated on 23 December 2026](https://github.com/AiursoftWeb/OllamaGateway/commits/master). This review is based on the repository and website, read on 25 December 2026; PromptQuorum has not installed or tested it.',
    metaDescription: 'Ollama Gateway adds API keys and routing to Ollama, but a new install has a published admin password. What it logs, how to set it up and alternatives.',
    twitterDescription: 'Ollama Gateway review: a self-hosted front end for Ollama with a published default admin password. What to change first.',
    audience: 'People who run Ollama for more than one user or application and want API keys, routing and usage records without a hosted service.',
    readTime: '5 min read',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Aiursoft Ollama Gateway review',
    targetKeywords: [
      'ollama gateway',
      'ollama gateway review',
      'aiursoft ollama gateway',
      'ollama api key',
      'ollama authentication proxy',
      'ollama load balancing',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Aiursoft Ollama Gateway puts a login, API keys and routing in front of Ollama.** **A new installation creates an administrator account with a password that anyone can read in the repository, so change it before the server is reachable by others.**',
    quickAnswerTop: {
      en: {
        question: 'What is the default password of Ollama Gateway?',
        answer: 'The [README](https://github.com/AiursoftWeb/OllamaGateway) gives `admin@default.com` with `Admin@123456!`. The [deployment page](https://ollama.aiursoft.com/Home/SelfHost) on the demo site shows a different password, `admin123`. The [source code](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) creates the first one.',
        bullets: [
          'API calls need a bearer key unless anonymous access is switched on.',
          'It speaks the Ollama, OpenAI and Anthropic API formats.',
          'Docker is the simplest documented way to run it.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Quick Answer',
        anchor: 'quick-answer',
      },
      {
        label: 'Before You Install',
        anchor: 'before-you-install',
      },
      {
        label: 'What Is Aiursoft Ollama Gateway?',
        anchor: 'what-is-aiursoft-ollama-gateway',
      },
      {
        label: 'Get It',
        anchor: 'get-it',
      },
      {
        label: 'Features and Local Models',
        anchor: 'how-it-works',
      },
      {
        label: 'Data Flow and Privacy',
        anchor: 'privacy',
      },
      {
        label: 'Who It Suits and Who Should Skip It',
        anchor: 'who-should-use',
      },
      {
        label: 'Competitors and Alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Frequently Asked Questions',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'Related Reading',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'TL;DR',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama Gateway is a server program that receives requests meant for a language model and passes them to Ollama or another backend.',
          },
          {
            type: 'plain-terms',
            text: 'Think of it as a front door for your model server: it checks who is asking, chooses where the request goes and can record it.',
          },
        ],
        items: [
          'Login: change the seeded administrator password first.',
          'Logs: the code writes the start of each request body to the application log.',
          'Licence: an MIT text with extra project principles appended.',
          'Cloud backends: prompts routed to them leave your machine.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Based on the repository, source files and website, read on 25 December 2026. PromptQuorum has not installed, run or benchmarked the gateway.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Before You Install Ollama Gateway',
        content: '**Four default behaviours deserve a look before first start.**',
        items: [
          'The [startup code](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) creates the administrator `admin` with a fixed password.',
          'The [default configuration](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json) allows users to register themselves and accepts weak passwords (`AllowRegister`, `AllowWeakPassword`).',
          'The [request logging code](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) writes up to 500 characters of each request body to the application log, which can include prompt text.',
          'The full audit record in ClickHouse, with questions and answers, is disabled in the default configuration and needs a ClickHouse server.',
        ],
      },
      overview: {
        id: 'what-is-aiursoft-ollama-gateway',
        title: 'What Is Aiursoft Ollama Gateway?',
        content: [
          '**It is a .NET web application with an admin interface.** The project adds what a plain Ollama setup lacks for teams: several API keys, rate limits, virtual model names, several backends with load balancing and fallback, and keep-alive pings.',
          'The publisher is Aiursoft; its [privacy policy](https://www.aiursoft.com/privacy) names AIURSOFT LIMITED in Hong Kong.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Get It',
        content: [
          '**No desktop installer exists; you need a server or computer with Docker, or the .NET 10 SDK.**',
        ],
        columns: [
          'Option',
          'How to get it',
        ],
        rows: [
          {
            Option: 'Install script (Linux)',
            'How to get it': '`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`',
          },
          {
            Option: 'Docker image',
            'How to get it': '`aiursoft/ollamagateway`',
          },
          {
            Option: 'Website',
            'How to get it': '[ollama.aiursoft.com](https://ollama.aiursoft.com)',
          },
          {
            Option: 'Source code',
            'How to get it': '[GitHub](https://github.com/AiursoftWeb/OllamaGateway)',
          },
          {
            Option: 'Privacy policy',
            'How to get it': '[aiursoft.com/privacy](https://www.aiursoft.com/privacy)',
          },
        ],
        note: 'The script asks for sudo, installs Docker on some Linux distributions and uses the `latest` image. Port 5000 is the container default.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Features and Local Models',
        content: [
          '**The features below come from the project’s documentation and were not tested here.**',
        ],
        items: [
          '**API formats.** Ollama native, OpenAI Chat Completions, OpenAI Responses and Anthropic Messages.',
          '**Routing.** Virtual model names can point to several physical backends with load balancing and tiered fallback.',
          '**Local models.** Ollama is the main target; OpenAI-compatible servers can be added as backends.',
          '**Monitoring.** A Grafana dashboard template reads the ClickHouse records.',
          '**Clients.** The maker says it is tested with Claude Code, Open WebUI, Opencode and Roocode.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Data Flow and Privacy',
        content: [
          '**Where a prompt goes depends on the backend you configure.** With a local Ollama backend the model runs on your own hardware; with a cloud provider the request is sent to that provider. The website speaks of zero data leakage for local inference, which does not cover cloud backends or what your own logs keep.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'These statements come from source files and project pages. PromptQuorum has not captured network traffic.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Who It Suits and Who Should Skip It',
        items: [
          '**Suits:** a household or small team that shares one Ollama server and can manage a Linux container.',
          '**Suits:** admins who want per-key limits and fallback between machines.',
          '**Skip:** a single user on one computer, where plain Ollama needs less upkeep.',
          '**Skip:** anyone who cannot change defaults and review logging before exposing the server.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competitors and Alternatives',
        columns: [
          'App',
          'Platforms',
          'License',
          'Choose it when',
        ],
        rows: [
          {
            App: '[LiteLLM](/power-local-llm/litellm-review)',
            Platforms: 'Mac, Windows, Linux',
            License: 'MIT',
            'Choose it when': 'you want one interface to many cloud and local providers',
          },
          {
            App: '[Plano](/power-local-llm/plano-review)',
            Platforms: 'Linux',
            License: 'Apache-2.0',
            'Choose it when': 'you want an Envoy-based proxy for agent applications',
          },
        ],
        note: 'Licence and platforms come from each directory entry; none was compared hands-on.',
      },
      faq: {
        id: 'faq',
        title: 'Frequently Asked Questions',
        faqs: [
          {
            q: 'Is Ollama Gateway free?',
            a: 'The code is public under an MIT licence text and no paid plan was found.',
          },
          {
            q: 'Does it replace Ollama?',
            a: 'No. It forwards requests; a backend such as Ollama still runs the models.',
          },
          {
            q: 'Can I call it without a key?',
            a: 'Only if the setting for anonymous API calls is turned on; it is off by default.',
          },
          {
            q: 'Is there a versioned release?',
            a: 'The GitHub repository had no releases when read, so pin an image digest if you need reproducible installs.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'A feature-rich gateway for people who run Ollama for others, from a repository that was still changing this week. Its defaults are open for a trial and not for exposure: change the password, close registration and check the logs.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Repository and README](https://github.com/AiursoftWeb/OllamaGateway), read 25 December 2026.',
          '[Startup code](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) — seeded administrator account.',
          '[Request logging middleware](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) and [default configuration](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json).',
          '[Website](https://ollama.aiursoft.com) and [deployment page](https://ollama.aiursoft.com/Home/SelfHost).',
          '[Licence file](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE) and [Aiursoft privacy policy](https://www.aiursoft.com/privacy).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Related Reading',
        items: [
          '[LiteLLM](/power-local-llm/litellm-review) — one API for many model providers.',
          '[Plano](/power-local-llm/plano-review) — proxy for agent applications.',
          '[Local AI Directory](/directory) — more local AI apps.',
        ],
      },
    },
    schema: {
      '@context': 'https://schema.org',
      '@type': 'TechArticle',
      headline: 'Ollama Gateway Review: Change the Default Admin Login',
      description: 'Ollama Gateway adds API keys and routing to Ollama, but a new install has a published admin password. What it logs, how to set it up and alternatives.',
      url: 'https://www.promptquorum.com/power-local-llm/aiursoft-ollama-gateway-review',
      inLanguage: 'en',
      datePublished: '2026-12-25',
      dateModified: '2026-12-25',
      author: authorPerson(),
      publisher: {
        '@type': 'Organization',
        name: 'PromptQuorum',
        url: 'https://www.promptquorum.com',
      },
      educationalLevel: 'Intermediate',
      proficiencyLevel: 'Expert',
      audience: {
        '@type': 'Audience',
        audienceType: 'People who run Ollama for more than one user or application and want API keys, routing and usage records without a hosted service.',
      },
      about: [
        {
          '@type': 'Thing',
          name: 'Ollama Gateway',
        },
        {
          '@type': 'Thing',
          name: 'Ollama',
        },
        {
          '@type': 'Thing',
          name: 'LLM gateway',
        },
        {
          '@type': 'Thing',
          name: 'Docker',
        },
      ],
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': 'https://www.promptquorum.com/power-local-llm/aiursoft-ollama-gateway-review',
      },
    },
    breadcrumbSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://www.promptquorum.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Power Local LLM',
          item: 'https://www.promptquorum.com/power-local-llm',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Aiursoft Ollama Gateway Review',
          item: 'https://www.promptquorum.com/power-local-llm/aiursoft-ollama-gateway-review',
        },
      ],
    },
  },

  de: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Ollama Gateway im Test: Standard-Login sofort ändern',
    seoTitle: 'Ollama Gateway im Test: Standard-Login sofort ändern',
    intro: 'Aiursoft Ollama Gateway ist ein selbst gehosteter Webserver vor Ollama, der API-Schlüssel, Limits, Modell-Aliasse und mehrere Backends ergänzt. Das Projekt vergibt keine Versionsnummern; der Code wurde [zuletzt am 23. Dezember 2026 geändert](https://github.com/AiursoftWeb/OllamaGateway/commits/master). Grundlage sind Repository und Website, gelesen am 25. Dezember 2026; PromptQuorum hat nichts installiert oder getestet.',
    metaDescription: 'Ollama Gateway ergänzt Ollama um API-Schlüssel und Routing, doch eine neue Installation hat ein öffentlich bekanntes Admin-Passwort. Setup und Logs.',
    twitterDescription: 'Ollama Gateway im Test: ein Vorschaltserver für Ollama mit öffentlich bekanntem Standard-Passwort. Was Sie zuerst ändern.',
    audience: 'Wer Ollama für mehrere Personen oder Anwendungen betreibt und API-Schlüssel, Routing und Nutzungsprotokolle ohne Cloud-Dienst möchte.',
    readTime: '5 Min. Lesezeit',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Aiursoft Ollama Gateway Test',
    targetKeywords: [
      'ollama gateway',
      'ollama gateway test',
      'aiursoft ollama gateway',
      'ollama api key',
      'ollama authentifizierung proxy',
      'ollama load balancing',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Aiursoft Ollama Gateway setzt Anmeldung, API-Schlüssel und Routing vor Ollama.** **Eine neue Installation legt ein Administratorkonto an, dessen Passwort jeder im Repository lesen kann; ändern Sie es, bevor andere den Server erreichen.**',
    quickAnswerTop: {
      de: {
        question: 'Wie lautet das Standard-Passwort von Ollama Gateway?',
        answer: 'Die [README](https://github.com/AiursoftWeb/OllamaGateway) nennt `admin@default.com` mit `Admin@123456!`. Die [Installationsseite](https://ollama.aiursoft.com/Home/SelfHost) der Demo zeigt mit `admin123` ein anderes Passwort. Der [Quellcode](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) legt das erste an.',
        bullets: [
          'API-Aufrufe brauchen einen Bearer-Schlüssel, sofern anonymer Zugriff nicht aktiviert ist.',
          'Es spricht die API-Formate von Ollama, OpenAI und Anthropic.',
          'Am einfachsten läuft es laut Dokumentation mit Docker.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Kurze Antwort',
        anchor: 'quick-answer',
      },
      {
        label: 'Vor der Installation',
        anchor: 'before-you-install',
      },
      {
        label: 'Was ist Aiursoft Ollama Gateway?',
        anchor: 'what-is-aiursoft-ollama-gateway',
      },
      {
        label: 'Bezugsquellen',
        anchor: 'get-it',
      },
      {
        label: 'Funktionen und lokale Modelle',
        anchor: 'how-it-works',
      },
      {
        label: 'Datenfluss und Datenschutz',
        anchor: 'privacy',
      },
      {
        label: 'Für wen geeignet und für wen nicht',
        anchor: 'who-should-use',
      },
      {
        label: 'Alternativen im Vergleich',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Häufige Fragen',
        anchor: 'faq',
      },
      {
        label: 'Fazit',
        anchor: 'verdict',
      },
      {
        label: 'Quellen',
        anchor: 'sources',
      },
      {
        label: 'Weiterlesen',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Zusammenfassung',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama Gateway ist ein Serverprogramm, das Anfragen an ein Sprachmodell entgegennimmt und an Ollama oder ein anderes Backend weiterreicht.',
          },
          {
            type: 'plain-terms',
            text: 'Man kann es sich als Eingangstür zum Modellserver vorstellen: Es prüft, wer fragt, wählt das Ziel und kann die Anfrage protokollieren.',
          },
        ],
        items: [
          'Login: Ändern Sie zuerst das vorangelegte Administratorpasswort.',
          'Logs: Der Code schreibt den Anfang jeder Anfrage ins Anwendungsprotokoll.',
          'Lizenz: ein MIT-Text mit angehängten Projektgrundsätzen.',
          'Cloud-Backends: Dorthin geleitete Prompts verlassen Ihren Rechner.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Grundlage sind Repository, Quelldateien und Website, gelesen am 25. Dezember 2026. PromptQuorum hat das Gateway nicht installiert, betrieben oder gemessen.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Vor der Installation von Ollama Gateway',
        content: '**Vier Standardeinstellungen sollten Sie vor dem ersten Start kennen.**',
        items: [
          'Der [Startcode](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) legt den Administrator `admin` mit festem Passwort an.',
          'Die [Standardkonfiguration](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json) erlaubt Selbstregistrierung und akzeptiert schwache Passwörter (`AllowRegister`, `AllowWeakPassword`).',
          'Der [Protokollierungscode](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) schreibt bis zu 500 Zeichen jeder Anfrage ins Anwendungsprotokoll, auch Prompttext.',
          'Die vollständige Audit-Aufzeichnung in ClickHouse mit Fragen und Antworten ist standardmäßig aus und braucht einen ClickHouse-Server.',
        ],
      },
      overview: {
        id: 'what-is-aiursoft-ollama-gateway',
        title: 'Was ist Aiursoft Ollama Gateway?',
        content: [
          '**Es ist eine .NET-Webanwendung mit Verwaltungsoberfläche.** Das Projekt ergänzt, was einem einfachen Ollama-Aufbau für Teams fehlt: mehrere API-Schlüssel, Ratenlimits, virtuelle Modellnamen, mehrere Backends mit Lastverteilung und Ausweichlogik sowie Keep-alive-Pings.',
          'Herausgeber ist Aiursoft; die [Datenschutzerklärung](https://www.aiursoft.com/privacy) nennt AIURSOFT LIMITED in Hongkong.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Bezugsquellen',
        content: [
          '**Einen Desktop-Installer gibt es nicht; nötig ist ein Rechner mit Docker oder dem .NET-10-SDK.**',
        ],
        columns: [
          'Option',
          'So erhalten Sie es',
        ],
        rows: [
          {
            Option: 'Installationsskript (Linux)',
            'So erhalten Sie es': '`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`',
          },
          {
            Option: 'Docker-Image',
            'So erhalten Sie es': '`aiursoft/ollamagateway`',
          },
          {
            Option: 'Website',
            'So erhalten Sie es': '[ollama.aiursoft.com](https://ollama.aiursoft.com)',
          },
          {
            Option: 'Quellcode',
            'So erhalten Sie es': '[GitHub](https://github.com/AiursoftWeb/OllamaGateway)',
          },
          {
            Option: 'Datenschutz',
            'So erhalten Sie es': '[aiursoft.com/privacy](https://www.aiursoft.com/privacy)',
          },
        ],
        note: 'Das Skript verlangt sudo, installiert auf manchen Linux-Distributionen Docker und nutzt das Image `latest`. Der Container lauscht standardmäßig auf Port 5000.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Funktionen und lokale Modelle',
        content: [
          '**Die folgenden Funktionen stammen aus der Projektdokumentation und wurden hier nicht getestet.**',
        ],
        items: [
          '**API-Formate.** Ollama nativ, OpenAI Chat Completions, OpenAI Responses und Anthropic Messages.',
          '**Routing.** Virtuelle Modellnamen verweisen auf mehrere physische Backends mit Lastverteilung und gestuftem Ausweichen.',
          '**Lokale Modelle.** Hauptziel ist Ollama; OpenAI-kompatible Server lassen sich als Backends ergänzen.',
          '**Überwachung.** Eine Grafana-Vorlage liest die ClickHouse-Einträge.',
          '**Clients.** Laut Hersteller getestet mit Claude Code, Open WebUI, Opencode und Roocode.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Datenfluss und Datenschutz',
        content: [
          '**Wohin ein Prompt geht, hängt vom eingestellten Backend ab.** Mit lokalem Ollama läuft das Modell auf Ihrer Hardware; bei einem Cloud-Anbieter geht die Anfrage an diesen. Die Website verspricht für lokale Inferenz keinen Datenabfluss; das gilt weder für Cloud-Backends noch für Ihre eigenen Protokolle.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Diese Angaben stammen aus Quelldateien und Projektseiten. PromptQuorum hat keinen Netzwerkverkehr mitgeschnitten.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Für wen geeignet und für wen nicht',
        items: [
          '**Passt:** Haushalte oder kleine Teams, die sich einen Ollama-Server teilen und einen Linux-Container verwalten können.',
          '**Passt:** Admins, die Limits je Schlüssel und Ausweichrechner wollen.',
          '**Weniger:** Einzelnutzer mit einem Rechner; reines Ollama macht weniger Arbeit.',
          '**Weniger:** wer Standardwerte und Protokolle nicht vor dem Freigeben prüfen kann.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Alternativen im Vergleich',
        columns: [
          'App',
          'Plattformen',
          'Lizenz',
          'Passend, wenn',
        ],
        rows: [
          {
            App: '[LiteLLM](/de/power-local-llm/litellm-review)',
            Plattformen: 'Mac, Windows, Linux',
            Lizenz: 'MIT',
            'Passend, wenn': 'Sie eine Schnittstelle zu vielen Cloud- und lokalen Anbietern wollen',
          },
          {
            App: '[Plano](/de/power-local-llm/plano-review)',
            Plattformen: 'Linux',
            Lizenz: 'Apache-2.0',
            'Passend, wenn': 'Sie einen Envoy-basierten Proxy für Agentenanwendungen wollen',
          },
        ],
        note: 'Lizenz und Plattformen stammen aus den Verzeichniseinträgen; keiner wurde praktisch verglichen.',
      },
      faq: {
        id: 'faq',
        title: 'Häufige Fragen',
        faqs: [
          {
            q: 'Ist Ollama Gateway kostenlos?',
            a: 'Der Code ist mit MIT-Lizenztext öffentlich; ein Bezahltarif wurde nicht gefunden.',
          },
          {
            q: 'Ersetzt es Ollama?',
            a: 'Nein. Es leitet Anfragen weiter; die Modelle führt ein Backend wie Ollama aus.',
          },
          {
            q: 'Kann ich es ohne Schlüssel aufrufen?',
            a: 'Nur wenn anonyme API-Aufrufe aktiviert sind; standardmäßig sind sie aus.',
          },
          {
            q: 'Gibt es versionierte Releases?',
            a: 'Beim Lesen hatte das Repository keine Releases; für reproduzierbare Installationen den Image-Digest festhalten.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Fazit',
        content: 'Ein funktionsreiches Gateway für alle, die Ollama für andere betreiben, aus einem diese Woche noch bearbeiteten Repository. Die Standardwerte eignen sich für einen Versuch, nicht für offenen Zugriff: Passwort ändern, Registrierung schließen, Protokolle prüfen.',
      },
      sources: {
        id: 'sources',
        title: 'Quellen',
        items: [
          '[Repository und README](https://github.com/AiursoftWeb/OllamaGateway), gelesen am 25. Dezember 2026.',
          '[Startcode](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) — vorangelegtes Administratorkonto.',
          '[Protokollierungs-Middleware](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) und [Standardkonfiguration](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json).',
          '[Website](https://ollama.aiursoft.com) und [Installationsseite](https://ollama.aiursoft.com/Home/SelfHost).',
          '[Lizenzdatei](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE) und [Datenschutzerklärung von Aiursoft](https://www.aiursoft.com/privacy).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Weiterlesen',
        items: [
          '[LiteLLM](/de/power-local-llm/litellm-review) — eine API für viele Modellanbieter.',
          '[Plano](/de/power-local-llm/plano-review) — Proxy für Agentenanwendungen.',
          '[Verzeichnis für lokale KI](/de/directory) — weitere Apps für lokale KI.',
        ],
      },
    },
  },

  es: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Ollama Gateway: cambia el acceso admin por defecto',
    seoTitle: 'Ollama Gateway: cambia el acceso admin por defecto',
    intro: 'Aiursoft Ollama Gateway es un servidor web autoalojado que se coloca delante de Ollama y añade claves de API, límites, alias de modelos y varios backends. El proyecto no publica números de versión; el código se [actualizó por última vez el 23 de diciembre de 2026](https://github.com/AiursoftWeb/OllamaGateway/commits/master). Esta reseña se basa en el repositorio y la web, leídos el 25 de diciembre de 2026; PromptQuorum no lo ha instalado ni probado.',
    metaDescription: 'Ollama Gateway añade claves de API y enrutado a Ollama, pero una instalación nueva trae una contraseña de administrador pública. Qué registra y cómo.',
    twitterDescription: 'Reseña de Ollama Gateway: una pasarela para Ollama con contraseña por defecto publicada. Qué cambiar primero.',
    audience: 'Quien usa Ollama para varias personas o aplicaciones y quiere claves de API, enrutado y registros de uso sin un servicio en la nube.',
    readTime: '5 min de lectura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'reseña Aiursoft Ollama Gateway',
    targetKeywords: [
      'ollama gateway',
      'ollama gateway reseña',
      'aiursoft ollama gateway',
      'clave api ollama',
      'proxy autenticación ollama',
      'balanceo ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Aiursoft Ollama Gateway pone inicio de sesión, claves de API y enrutado delante de Ollama.** **Una instalación nueva crea una cuenta de administrador cuya contraseña se puede leer en el repositorio; cámbiala antes de que otros lleguen al servidor.**',
    quickAnswerTop: {
      es: {
        question: '¿Cuál es la contraseña por defecto de Ollama Gateway?',
        answer: 'El [README](https://github.com/AiursoftWeb/OllamaGateway) indica `admin@default.com` con `Admin@123456!`. La [página de despliegue](https://ollama.aiursoft.com/Home/SelfHost) de la demo muestra otra, `admin123`. El [código fuente](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) crea la primera.',
        bullets: [
          'Las llamadas a la API necesitan una clave salvo que se active el acceso anónimo.',
          'Habla los formatos de API de Ollama, OpenAI y Anthropic.',
          'La forma documentada más sencilla de usarlo es Docker.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Respuesta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: '¿Qué es Aiursoft Ollama Gateway?',
        anchor: 'what-is-aiursoft-ollama-gateway',
      },
      {
        label: 'Cómo conseguirlo',
        anchor: 'get-it',
      },
      {
        label: 'Funciones y modelos locales',
        anchor: 'how-it-works',
      },
      {
        label: 'Flujo de datos y privacidad',
        anchor: 'privacy',
      },
      {
        label: 'Para quién es y para quién no',
        anchor: 'who-should-use',
      },
      {
        label: 'Competidores y alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Preguntas frecuentes',
        anchor: 'faq',
      },
      {
        label: 'Veredicto',
        anchor: 'verdict',
      },
      {
        label: 'Fuentes',
        anchor: 'sources',
      },
      {
        label: 'Lecturas relacionadas',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Puntos clave',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama Gateway es un programa servidor que recibe peticiones para un modelo de lenguaje y las pasa a Ollama u otro backend.',
          },
          {
            type: 'plain-terms',
            text: 'Funciona como la puerta de entrada de tu servidor de modelos: comprueba quién pide, decide adónde va la petición y puede registrarla.',
          },
        ],
        items: [
          'Acceso: cambia primero la contraseña de administrador creada de fábrica.',
          'Registros: el código escribe el inicio de cada petición en el log de la aplicación.',
          'Licencia: un texto MIT con principios del proyecto añadidos.',
          'Backends en la nube: los prompts enviados a ellos salen de tu equipo.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Basado en el repositorio, el código fuente y la web, leídos el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido la pasarela.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar Ollama Gateway',
        content: '**Revisa cuatro comportamientos por defecto antes del primer arranque.**',
        items: [
          'El [código de arranque](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) crea el administrador `admin` con una contraseña fija.',
          'La [configuración por defecto](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json) permite registrarse uno mismo y admite contraseñas débiles (`AllowRegister`, `AllowWeakPassword`).',
          'El [código de registro de peticiones](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) escribe hasta 500 caracteres de cada petición en el log, lo que puede incluir el prompt.',
          'El registro completo de auditoría en ClickHouse, con preguntas y respuestas, viene desactivado y necesita un servidor ClickHouse.',
        ],
      },
      overview: {
        id: 'what-is-aiursoft-ollama-gateway',
        title: '¿Qué es Aiursoft Ollama Gateway?',
        content: [
          '**Es una aplicación web en .NET con interfaz de administración.** El proyecto añade lo que a un montaje sencillo de Ollama le falta para equipos: varias claves de API, límites de ritmo, nombres virtuales de modelos, varios backends con balanceo y conmutación por fallo, y pings de mantenimiento.',
          'La publica Aiursoft; su [política de privacidad](https://www.aiursoft.com/privacy) nombra a AIURSOFT LIMITED, en Hong Kong.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Cómo conseguirlo',
        content: [
          '**No hay instalador de escritorio; hace falta un equipo con Docker o con el SDK de .NET 10.**',
        ],
        columns: [
          'Opción',
          'Cómo conseguirlo',
        ],
        rows: [
          {
            'Opción': 'Script de instalación (Linux)',
            'Cómo conseguirlo': '`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`',
          },
          {
            'Opción': 'Imagen Docker',
            'Cómo conseguirlo': '`aiursoft/ollamagateway`',
          },
          {
            'Opción': 'Sitio web',
            'Cómo conseguirlo': '[ollama.aiursoft.com](https://ollama.aiursoft.com)',
          },
          {
            'Opción': 'Código fuente',
            'Cómo conseguirlo': '[GitHub](https://github.com/AiursoftWeb/OllamaGateway)',
          },
          {
            'Opción': 'Privacidad',
            'Cómo conseguirlo': '[aiursoft.com/privacy](https://www.aiursoft.com/privacy)',
          },
        ],
        note: 'El script pide sudo, instala Docker en algunas distribuciones de Linux y usa la imagen `latest`. El contenedor escucha por defecto en el puerto 5000.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Funciones y modelos locales',
        content: [
          '**Las funciones siguientes proceden de la documentación del proyecto y aquí no se han probado.**',
        ],
        items: [
          '**Formatos de API.** Ollama nativo, OpenAI Chat Completions, OpenAI Responses y Anthropic Messages.',
          '**Enrutado.** Un nombre virtual puede apuntar a varios backends físicos con balanceo y conmutación por niveles.',
          '**Modelos locales.** El objetivo principal es Ollama; se pueden añadir servidores compatibles con OpenAI.',
          '**Supervisión.** Una plantilla de panel de Grafana lee los registros de ClickHouse.',
          '**Clientes.** El autor dice haberlo probado con Claude Code, Open WebUI, Opencode y Roocode.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flujo de datos y privacidad',
        content: [
          '**Adónde va un prompt depende del backend que configures.** Con un Ollama local el modelo corre en tu hardware; con un proveedor en la nube la petición se envía a ese proveedor. La web habla de cero fugas de datos con inferencia local, algo que no abarca los backends en la nube ni lo que guarden tus propios registros.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Estas afirmaciones salen del código y de las páginas del proyecto. PromptQuorum no ha capturado tráfico de red.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Para quién es y para quién no',
        items: [
          '**Encaja:** con un hogar o equipo pequeño que comparte un servidor Ollama y sabe gestionar un contenedor Linux.',
          '**Encaja:** con administradores que quieren límites por clave y conmutación entre equipos.',
          '**Descártalo:** si eres un único usuario en un equipo; Ollama solo da menos trabajo.',
          '**Descártalo:** si no puedes revisar valores por defecto y registros antes de exponerlo.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Competidores y alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licencia',
          'Elígelo cuando',
        ],
        rows: [
          {
            App: '[LiteLLM](/es/power-local-llm/litellm-review)',
            Plataformas: 'Mac, Windows, Linux',
            Licencia: 'MIT',
            'Elígelo cuando': 'quieres una sola interfaz para muchos proveedores locales y en la nube',
          },
          {
            App: '[Plano](/es/power-local-llm/plano-review)',
            Plataformas: 'Linux',
            Licencia: 'Apache-2.0',
            'Elígelo cuando': 'quieres un proxy basado en Envoy para aplicaciones con agentes',
          },
        ],
        note: 'Licencia y plataformas proceden de cada ficha del directorio; ninguno se ha comparado en la práctica.',
      },
      faq: {
        id: 'faq',
        title: 'Preguntas frecuentes',
        faqs: [
          {
            q: '¿Ollama Gateway es gratis?',
            a: 'El código es público con un texto de licencia MIT y no se encontró plan de pago.',
          },
          {
            q: '¿Sustituye a Ollama?',
            a: 'No. Reenvía peticiones; los modelos los sigue ejecutando un backend como Ollama.',
          },
          {
            q: '¿Puedo llamarlo sin clave?',
            a: 'Solo si se activan las llamadas anónimas a la API; vienen desactivadas.',
          },
          {
            q: '¿Hay versiones numeradas?',
            a: 'El repositorio no tenía versiones publicadas al leerlo; fija el digest de la imagen si necesitas instalaciones reproducibles.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredicto',
        content: 'Una pasarela completa para quien mantiene Ollama para otros, de un repositorio aún en cambios esta semana. Los valores por defecto sirven para probar, no para exponerla: cambia la contraseña, cierra el registro y revisa los logs.',
      },
      sources: {
        id: 'sources',
        title: 'Fuentes',
        items: [
          '[Repositorio y README](https://github.com/AiursoftWeb/OllamaGateway), leídos el 25 de diciembre de 2026.',
          '[Código de arranque](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) — cuenta de administrador creada de fábrica.',
          '[Middleware de registro](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) y [configuración por defecto](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json).',
          '[Sitio web](https://ollama.aiursoft.com) y [página de despliegue](https://ollama.aiursoft.com/Home/SelfHost).',
          '[Archivo de licencia](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE) y [privacidad de Aiursoft](https://www.aiursoft.com/privacy).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Lecturas relacionadas',
        items: [
          '[LiteLLM](/es/power-local-llm/litellm-review) — una API para muchos proveedores.',
          '[Plano](/es/power-local-llm/plano-review) — proxy para aplicaciones con agentes.',
          '[Directorio de IA local](/es/directory) — más aplicaciones de IA local.',
        ],
      },
    },
  },

  fr: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Ollama Gateway : changez le compte admin par défaut',
    seoTitle: 'Ollama Gateway : changez le compte admin par défaut',
    intro: 'Aiursoft Ollama Gateway est un serveur web auto-hébergé placé devant Ollama, qui ajoute clés d’API, quotas, alias de modèles et plusieurs backends. Le projet ne publie pas de numéros de version ; le code a été [modifié pour la dernière fois le 23 décembre 2026](https://github.com/AiursoftWeb/OllamaGateway/commits/master). Cet avis repose sur le dépôt et le site, lus le 25 décembre 2026 ; PromptQuorum ne l’a ni installé ni testé.',
    metaDescription: 'Ollama Gateway ajoute clés d’API et routage à Ollama, mais une installation neuve a un mot de passe admin public. Ce qu’il journalise et comment.',
    twitterDescription: 'Avis sur Ollama Gateway : une passerelle devant Ollama avec un mot de passe par défaut publié. Ce qu’il faut changer d’abord.',
    audience: 'Ceux qui font tourner Ollama pour plusieurs personnes ou applications et veulent clés d’API, routage et traces d’usage sans service hébergé.',
    readTime: '5 min de lecture',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'avis Aiursoft Ollama Gateway',
    targetKeywords: [
      'ollama gateway',
      'ollama gateway avis',
      'aiursoft ollama gateway',
      'clé api ollama',
      'proxy authentification ollama',
      'répartition de charge ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Aiursoft Ollama Gateway place une connexion, des clés d’API et un routage devant Ollama.** **Une installation neuve crée un compte administrateur dont le mot de passe est lisible dans le dépôt : changez-le avant que d’autres puissent joindre le serveur.**',
    quickAnswerTop: {
      fr: {
        question: 'Quel est le mot de passe par défaut d’Ollama Gateway ?',
        answer: 'Le [README](https://github.com/AiursoftWeb/OllamaGateway) donne `admin@default.com` avec `Admin@123456!`. La [page de déploiement](https://ollama.aiursoft.com/Home/SelfHost) de la démo en affiche un autre, `admin123`. Le [code source](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) crée le premier.',
        bullets: [
          'Les appels d’API exigent une clé sauf si l’accès anonyme est activé.',
          'Il parle les formats d’API d’Ollama, d’OpenAI et d’Anthropic.',
          'La voie documentée la plus simple est Docker.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Réponse rapide',
        anchor: 'quick-answer',
      },
      {
        label: 'Avant d’installer',
        anchor: 'before-you-install',
      },
      {
        label: 'Qu’est-ce que Aiursoft Ollama Gateway ?',
        anchor: 'what-is-aiursoft-ollama-gateway',
      },
      {
        label: 'Où l’obtenir',
        anchor: 'get-it',
      },
      {
        label: 'Fonctions et modèles locaux',
        anchor: 'how-it-works',
      },
      {
        label: 'Flux de données et confidentialité',
        anchor: 'privacy',
      },
      {
        label: 'Pour qui, et pour qui pas',
        anchor: 'who-should-use',
      },
      {
        label: 'Concurrents et alternatives',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Questions fréquentes',
        anchor: 'faq',
      },
      {
        label: 'Verdict',
        anchor: 'verdict',
      },
      {
        label: 'Sources',
        anchor: 'sources',
      },
      {
        label: 'À lire aussi',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Points clés',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama Gateway est un programme serveur qui reçoit les requêtes destinées à un modèle de langage et les transmet à Ollama ou à un autre backend.',
          },
          {
            type: 'plain-terms',
            text: 'C’est une porte d’entrée pour votre serveur de modèles : elle vérifie qui demande, choisit la destination et peut enregistrer la requête.',
          },
        ],
        items: [
          'Connexion : changez d’abord le mot de passe administrateur créé d’office.',
          'Journaux : le code écrit le début de chaque requête dans le journal de l’application.',
          'Licence : un texte MIT suivi de principes propres au projet.',
          'Backends cloud : les prompts qui leur sont envoyés quittent votre machine.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Fondé sur le dépôt, le code source et le site, lus le 25 décembre 2026. PromptQuorum n’a ni installé, ni exécuté, ni mesuré la passerelle.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Avant d’installer Ollama Gateway',
        content: '**Quatre réglages par défaut méritent un coup d’œil avant le premier démarrage.**',
        items: [
          'Le [code de démarrage](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) crée l’administrateur `admin` avec un mot de passe fixe.',
          'La [configuration par défaut](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json) autorise l’auto-inscription et les mots de passe faibles (`AllowRegister`, `AllowWeakPassword`).',
          'Le [code de journalisation](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) écrit jusqu’à 500 caractères de chaque requête dans le journal, texte du prompt compris le cas échéant.',
          'La trace d’audit complète dans ClickHouse, avec questions et réponses, est désactivée par défaut et demande un serveur ClickHouse.',
        ],
      },
      overview: {
        id: 'what-is-aiursoft-ollama-gateway',
        title: 'Qu’est-ce que Aiursoft Ollama Gateway ?',
        content: [
          '**C’est une application web .NET avec une interface d’administration.** Le projet ajoute ce qu’une installation Ollama simple n’offre pas aux équipes : plusieurs clés d’API, des limites de débit, des noms de modèles virtuels, plusieurs backends avec répartition et bascule, et des signaux de maintien en mémoire.',
          'L’éditeur est Aiursoft ; sa [politique de confidentialité](https://www.aiursoft.com/privacy) désigne AIURSOFT LIMITED à Hong Kong.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Où l’obtenir',
        content: [
          '**Aucun installateur de bureau ; il faut une machine avec Docker ou le SDK .NET 10.**',
        ],
        columns: [
          'Option',
          'Comment l’obtenir',
        ],
        rows: [
          {
            Option: 'Script d’installation (Linux)',
            'Comment l’obtenir': '`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`',
          },
          {
            Option: 'Image Docker',
            'Comment l’obtenir': '`aiursoft/ollamagateway`',
          },
          {
            Option: 'Site web',
            'Comment l’obtenir': '[ollama.aiursoft.com](https://ollama.aiursoft.com)',
          },
          {
            Option: 'Code source',
            'Comment l’obtenir': '[GitHub](https://github.com/AiursoftWeb/OllamaGateway)',
          },
          {
            Option: 'Confidentialité',
            'Comment l’obtenir': '[aiursoft.com/privacy](https://www.aiursoft.com/privacy)',
          },
        ],
        note: 'Le script demande sudo, installe Docker sur certaines distributions Linux et utilise l’image `latest`. Le conteneur écoute par défaut sur le port 5000.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Fonctions et modèles locaux',
        content: [
          '**Les fonctions ci-dessous viennent de la documentation du projet et n’ont pas été testées ici.**',
        ],
        items: [
          '**Formats d’API.** Ollama natif, OpenAI Chat Completions, OpenAI Responses et Anthropic Messages.',
          '**Routage.** Un nom virtuel peut viser plusieurs backends physiques avec répartition de charge et bascule par niveaux.',
          '**Modèles locaux.** Ollama est la cible principale ; des serveurs compatibles OpenAI peuvent s’ajouter.',
          '**Suivi.** Un modèle de tableau Grafana lit les enregistrements ClickHouse.',
          '**Clients.** L’éditeur dit l’avoir testé avec Claude Code, Open WebUI, Opencode et Roocode.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Flux de données et confidentialité',
        content: [
          '**La destination d’un prompt dépend du backend configuré.** Avec un Ollama local, le modèle tourne sur votre matériel ; avec un fournisseur cloud, la requête lui est envoyée. Le site évoque une absence de fuite pour l’inférence locale, ce qui ne couvre ni les backends cloud ni vos propres journaux.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Ces éléments viennent du code et des pages du projet. PromptQuorum n’a pas capturé le trafic réseau.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Pour qui, et pour qui pas',
        items: [
          '**Convient :** à un foyer ou une petite équipe qui partage un serveur Ollama et sait gérer un conteneur Linux.',
          '**Convient :** aux administrateurs qui veulent des limites par clé et une bascule entre machines.',
          '**À éviter :** pour un utilisateur seul sur un poste ; Ollama seul demande moins d’entretien.',
          '**À éviter :** si vous ne pouvez pas revoir réglages et journaux avant d’exposer le serveur.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concurrents et alternatives',
        columns: [
          'Application',
          'Plateformes',
          'Licence',
          'À choisir si',
        ],
        rows: [
          {
            Application: '[LiteLLM](/fr/power-local-llm/litellm-review)',
            Plateformes: 'Mac, Windows, Linux',
            Licence: 'MIT',
            'À choisir si': 'vous voulez une interface unique vers de nombreux fournisseurs locaux et cloud',
          },
          {
            Application: '[Plano](/fr/power-local-llm/plano-review)',
            Plateformes: 'Linux',
            Licence: 'Apache-2.0',
            'À choisir si': 'vous voulez un proxy basé sur Envoy pour des applications à agents',
          },
        ],
        note: 'Licences et plateformes viennent des fiches de l’annuaire ; aucun n’a été comparé en pratique.',
      },
      faq: {
        id: 'faq',
        title: 'Questions fréquentes',
        faqs: [
          {
            q: 'Ollama Gateway est-il gratuit ?',
            a: 'Le code est public avec un texte de licence MIT et aucune offre payante n’a été trouvée.',
          },
          {
            q: 'Remplace-t-il Ollama ?',
            a: 'Non. Il relaie les requêtes ; un backend comme Ollama exécute toujours les modèles.',
          },
          {
            q: 'Peut-on l’appeler sans clé ?',
            a: 'Seulement si les appels anonymes sont activés ; ils sont désactivés par défaut.',
          },
          {
            q: 'Existe-t-il des versions numérotées ?',
            a: 'Le dépôt n’avait aucune release à la lecture ; figez l’empreinte de l’image pour des installations reproductibles.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Verdict',
        content: 'Une passerelle riche pour qui exploite Ollama au profit d’autres, issue d’un dépôt encore modifié cette semaine. Ses réglages d’origine conviennent à un essai, pas à une exposition : changez le mot de passe, fermez l’inscription et vérifiez les journaux.',
      },
      sources: {
        id: 'sources',
        title: 'Sources',
        items: [
          '[Dépôt et README](https://github.com/AiursoftWeb/OllamaGateway), lus le 25 décembre 2026.',
          '[Code de démarrage](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) — compte administrateur créé d’office.',
          '[Middleware de journalisation](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) et [configuration par défaut](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json).',
          '[Site web](https://ollama.aiursoft.com) et [page de déploiement](https://ollama.aiursoft.com/Home/SelfHost).',
          '[Fichier de licence](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE) et [confidentialité d’Aiursoft](https://www.aiursoft.com/privacy).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'À lire aussi',
        items: [
          '[LiteLLM](/fr/power-local-llm/litellm-review) — une API pour de nombreux fournisseurs.',
          '[Plano](/fr/power-local-llm/plano-review) — proxy pour applications à agents.',
          '[Annuaire de l’IA locale](/fr/directory) — d’autres applications d’IA locale.',
        ],
      },
    },
  },

  ja: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Ollama Gatewayレビュー：初期管理者ログインを変更',
    seoTitle: 'Ollama Gatewayレビュー：初期管理者ログインを変更',
    intro: 'Aiursoft Ollama Gatewayは、Ollamaの手前に置くセルフホスト型のWebサーバーで、APIキー、利用制限、モデルの別名、複数バックエンドを追加します。バージョン番号は公開されておらず、コードの[最終更新は2026年12月23日](https://github.com/AiursoftWeb/OllamaGateway/commits/master)です。本記事は2026年12月25日に読んだリポジトリと公式サイトに基づきます。PromptQuorumはインストールも検証もしていません。',
    metaDescription: 'Ollama GatewayはOllamaにAPIキーと振り分け機能を追加しますが、新規導入時の管理者パスワードは公開されています。記録される内容と導入方法も解説します。',
    twitterDescription: 'Ollama Gatewayレビュー：Ollamaの手前に置くゲートウェイ。初期パスワードが公開されているため最初に変更を。',
    audience: 'Ollamaを複数人や複数アプリで使い、クラウドサービスなしでAPIキー、振り分け、利用記録を整えたい人。',
    readTime: '5分で読める',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Aiursoft Ollama Gateway レビュー',
    targetKeywords: [
      'ollama gateway',
      'ollama gateway レビュー',
      'aiursoft ollama gateway',
      'ollama APIキー',
      'ollama 認証 プロキシ',
      'ollama 負荷分散',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Aiursoft Ollama Gatewayは、Ollamaの手前にログイン、APIキー、振り分け機能を置きます。** **新規インストールで作られる管理者アカウントのパスワードはリポジトリで誰でも読めるため、他人が接続できる状態にする前に変更してください。**',
    quickAnswerTop: {
      ja: {
        question: 'Ollama Gatewayの初期パスワードは何ですか？',
        answer: '[README](https://github.com/AiursoftWeb/OllamaGateway)は`admin@default.com`と`Admin@123456!`を示しています。デモサイトの[導入ページ](https://ollama.aiursoft.com/Home/SelfHost)には別の`admin123`が載っています。[ソースコード](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs)が作成するのは前者です。',
        bullets: [
          '匿名アクセスを有効にしない限り、API呼び出しにはキーが必要です。',
          'Ollama、OpenAI、Anthropicの各API形式に対応します。',
          '文書上もっとも簡単な実行方法はDockerです。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'クイックアンサー',
        anchor: 'quick-answer',
      },
      {
        label: 'インストール前の確認',
        anchor: 'before-you-install',
      },
      {
        label: 'Aiursoft Ollama Gatewayとは',
        anchor: 'what-is-aiursoft-ollama-gateway',
      },
      {
        label: '入手方法',
        anchor: 'get-it',
      },
      {
        label: '機能とローカルモデル',
        anchor: 'how-it-works',
      },
      {
        label: 'データの流れとプライバシー',
        anchor: 'privacy',
      },
      {
        label: '向いている人・向かない人',
        anchor: 'who-should-use',
      },
      {
        label: '競合と代替ツール',
        anchor: 'vs-alternatives',
      },
      {
        label: 'よくある質問',
        anchor: 'faq',
      },
      {
        label: '評価',
        anchor: 'verdict',
      },
      {
        label: '出典',
        anchor: 'sources',
      },
      {
        label: '関連記事',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '重要ポイント',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama Gatewayは、言語モデル向けのリクエストを受け取り、Ollamaなどのバックエンドに渡すサーバープログラムです。',
          },
          {
            type: 'plain-terms',
            text: 'モデルサーバーの玄関口のようなもので、誰の要求かを確認し、行き先を選び、記録することもできます。',
          },
        ],
        items: [
          'ログイン：最初に、初期作成される管理者パスワードを変更します。',
          'ログ：コードは各リクエストの冒頭部分をアプリケーションログに書き込みます。',
          'ライセンス：MITの条文に、プロジェクト独自の原則が追記されています。',
          'クラウドのバックエンド：そこに送るプロンプトは手元のマシンを離れます。',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026年12月25日に読んだリポジトリ、ソースファイル、公式サイトに基づきます。PromptQuorumは導入、実行、計測をしていません。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Ollama Gatewayをインストールする前に',
        content: '**初回起動の前に、4つの初期動作を確認してください。**',
        items: [
          '[起動時のコード](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs)は、固定パスワードの管理者`admin`を作成します。',
          '[初期設定ファイル](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json)は利用者による自己登録と弱いパスワードを許可します（`AllowRegister`、`AllowWeakPassword`）。',
          '[リクエスト記録のコード](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs)は、各リクエスト本文の最大500文字をアプリケーションログに書き出します。プロンプトが含まれることがあります。',
          '質問と回答を含むClickHouseへの完全な監査記録は初期状態では無効で、ClickHouseサーバーが必要です。',
        ],
      },
      overview: {
        id: 'what-is-aiursoft-ollama-gateway',
        title: 'Aiursoft Ollama Gatewayとは',
        content: [
          '**管理画面を備えた.NET製のWebアプリです。** 単体のOllama構成でチーム利用に足りない機能、複数のAPIキー、レート制限、仮想モデル名、負荷分散と切り替えを行う複数バックエンド、常駐維持の定期通信を追加します。',
          '提供元はAiursoftで、[プライバシーポリシー](https://www.aiursoft.com/privacy)は香港のAIURSOFT LIMITEDと記しています。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '入手方法',
        content: [
          '**デスクトップ版はなく、Dockerまたは.NET 10 SDKを備えたマシンが必要です。**',
        ],
        columns: [
          '方法',
          '入手先',
        ],
        rows: [
          {
            '方法': '導入スクリプト（Linux）',
            '入手先': '`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`',
          },
          {
            '方法': 'Dockerイメージ',
            '入手先': '`aiursoft/ollamagateway`',
          },
          {
            '方法': '公式サイト',
            '入手先': '[ollama.aiursoft.com](https://ollama.aiursoft.com)',
          },
          {
            '方法': 'ソースコード',
            '入手先': '[GitHub](https://github.com/AiursoftWeb/OllamaGateway)',
          },
          {
            '方法': 'プライバシー',
            '入手先': '[aiursoft.com/privacy](https://www.aiursoft.com/privacy)',
          },
        ],
        note: 'スクリプトはsudoを必要とし、一部のLinuxではDockerも導入し、`latest`イメージを使います。コンテナの標準ポートは5000です。',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '機能とローカルモデル',
        content: [
          '**以下の機能はプロジェクトの文書によるもので、ここでは検証していません。**',
        ],
        items: [
          '**API形式。** Ollama独自形式、OpenAI Chat Completions、OpenAI Responses、Anthropic Messages。',
          '**振り分け。** 仮想モデル名を複数の実バックエンドに割り当て、負荷分散と段階的な切り替えができます。',
          '**ローカルモデル。** 主な対象はOllamaで、OpenAI互換サーバーもバックエンドに追加できます。',
          '**監視。** Grafanaのダッシュボードのひな形がClickHouseの記録を読みます。',
          '**クライアント。** 開発元はClaude Code、Open WebUI、Opencode、Roocodeで動作確認したとしています。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'データの流れとプライバシー',
        content: [
          '**プロンプトの行き先は設定するバックエンドで決まります。** ローカルのOllamaならモデルは自分のハードウェアで動き、クラウド事業者を指定すればリクエストはそこへ送られます。公式サイトはローカル推論でデータ漏れがないと述べていますが、クラウドのバックエンドや自分のログには当てはまりません。',
        ],
        callouts: [
          {
            type: 'note',
            text: 'これらはソースファイルとプロジェクトのページによる情報です。PromptQuorumは通信内容を取得していません。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '向いている人・向かない人',
        items: [
          '**向いている：** 1台のOllamaサーバーを家庭や小さなチームで共有し、Linuxコンテナを管理できる場合。',
          '**向いている：** キーごとの制限や機器間の切り替えが欲しい管理者。',
          '**向かない：** 1人で1台を使う場合。素のOllamaの方が手間がかかりません。',
          '**向かない：** 公開前に初期設定とログを見直せない場合。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '競合と代替ツール',
        columns: [
          'アプリ',
          '対応環境',
          'ライセンス',
          '向いている場合',
        ],
        rows: [
          {
            'アプリ': '[LiteLLM](/ja/power-local-llm/litellm-review)',
            '対応環境': 'Mac, Windows, Linux',
            'ライセンス': 'MIT',
            '向いている場合': '多くのクラウドとローカルの提供元を一つの窓口にまとめたい場合',
          },
          {
            'アプリ': '[Plano](/ja/power-local-llm/plano-review)',
            '対応環境': 'Linux',
            'ライセンス': 'Apache-2.0',
            '向いている場合': 'エージェントアプリ向けのEnvoyベースのプロキシが欲しい場合',
          },
        ],
        note: 'ライセンスと対応環境は各ディレクトリ項目によるもので、実機での比較はしていません。',
      },
      faq: {
        id: 'faq',
        title: 'よくある質問',
        faqs: [
          {
            q: 'Ollama Gatewayは無料ですか？',
            a: 'コードはMITライセンスの条文で公開され、有料プランは見つかりませんでした。',
          },
          {
            q: 'Ollamaの代わりになりますか？',
            a: 'いいえ。リクエストを中継するだけで、モデルはOllamaなどのバックエンドが実行します。',
          },
          {
            q: 'キーなしで呼び出せますか？',
            a: '匿名API呼び出しを有効にした場合だけで、初期状態では無効です。',
          },
          {
            q: 'バージョン付きのリリースはありますか？',
            a: '確認時点でリポジトリにリリースはありませんでした。再現性が必要ならイメージのダイジェストを固定してください。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '評価',
        content: 'Ollamaを他の人のために運用する場合に機能の多いゲートウェイで、今週も更新されたリポジトリです。初期設定は試用向けで公開向けではありません。パスワードを変え、登録を閉じ、ログを確認してください。',
      },
      sources: {
        id: 'sources',
        title: '出典',
        items: [
          '[リポジトリとREADME](https://github.com/AiursoftWeb/OllamaGateway)（2026年12月25日に確認）',
          '[起動時のコード](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs)（初期管理者アカウント）',
          '[リクエスト記録のミドルウェア](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs)と[初期設定ファイル](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json)',
          '[公式サイト](https://ollama.aiursoft.com)と[導入ページ](https://ollama.aiursoft.com/Home/SelfHost)',
          '[ライセンスファイル](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE)と[Aiursoftのプライバシーポリシー](https://www.aiursoft.com/privacy)',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '関連記事',
        items: [
          '[LiteLLM](/ja/power-local-llm/litellm-review) — 多くのモデル提供元を一つのAPIで扱います。',
          '[Plano](/ja/power-local-llm/plano-review) — エージェントアプリ向けプロキシ。',
          '[ローカルAIディレクトリ](/ja/directory) — ほかのローカルAIアプリ。',
        ],
      },
    },
  },

  zh: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Ollama Gateway 评测：请先修改默认管理员密码',
    seoTitle: 'Ollama Gateway 评测：请先修改默认管理员密码',
    intro: 'Aiursoft Ollama Gateway 是一个部署在 Ollama 前面的自托管网页服务器，增加 API 密钥、限流、模型别名和多后端支持。项目不发布版本号，代码[最后更新于 2026年12月23日](https://github.com/AiursoftWeb/OllamaGateway/commits/master)。本文依据 2026年12月25日查阅的仓库和官网撰写；PromptQuorum 未安装也未测试过它。',
    metaDescription: 'Ollama Gateway 为 Ollama 增加 API 密钥和路由功能，但全新安装带有公开的管理员密码。本文说明它会记录哪些内容、如何部署，以及有哪些替代方案可选。',
    twitterDescription: 'Ollama Gateway 评测：Ollama 前置网关，默认管理员密码是公开的。先改什么。',
    audience: '把 Ollama 提供给多人或多个应用使用，希望不依赖托管服务就有 API 密钥、路由和用量记录的人。',
    readTime: '阅读约5分钟',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Aiursoft Ollama Gateway 评测',
    targetKeywords: [
      'ollama gateway',
      'ollama gateway 评测',
      'aiursoft ollama gateway',
      'ollama api 密钥',
      'ollama 认证代理',
      'ollama 负载均衡',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Aiursoft Ollama Gateway 在 Ollama 前面加上登录、API 密钥和路由。** **全新安装会创建一个管理员账户，其密码在仓库中任何人都能看到，请在他人能访问服务器之前修改。**',
    quickAnswerTop: {
      zh: {
        question: 'Ollama Gateway 的默认密码是什么？',
        answer: '[README](https://github.com/AiursoftWeb/OllamaGateway) 给出 `admin@default.com` 和 `Admin@123456!`。演示站的[部署页面](https://ollama.aiursoft.com/Home/SelfHost)显示的是另一个密码 `admin123`。[源代码](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs)创建的是前者。',
        bullets: [
          '除非开启匿名访问，调用 API 需要密钥。',
          '支持 Ollama、OpenAI 和 Anthropic 的 API 格式。',
          '文档中最简单的运行方式是 Docker。',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '快速回答',
        anchor: 'quick-answer',
      },
      {
        label: '安装前须知',
        anchor: 'before-you-install',
      },
      {
        label: 'Aiursoft Ollama Gateway 是什么？',
        anchor: 'what-is-aiursoft-ollama-gateway',
      },
      {
        label: '获取方式',
        anchor: 'get-it',
      },
      {
        label: '功能与本地模型',
        anchor: 'how-it-works',
      },
      {
        label: '数据流向与隐私',
        anchor: 'privacy',
      },
      {
        label: '适合谁，不适合谁',
        anchor: 'who-should-use',
      },
      {
        label: '竞品与替代方案',
        anchor: 'vs-alternatives',
      },
      {
        label: '常见问题',
        anchor: 'faq',
      },
      {
        label: '结论',
        anchor: 'verdict',
      },
      {
        label: '来源',
        anchor: 'sources',
      },
      {
        label: '延伸阅读',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '核心要点',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama Gateway 是一个服务器程序，接收发给语言模型的请求，再转交给 Ollama 或其他后端。',
          },
          {
            type: 'plain-terms',
            text: '可以把它看作模型服务器的大门：检查是谁在请求、决定请求去向，并能记录下来。',
          },
        ],
        items: [
          '登录：先修改预置的管理员密码。',
          '日志：代码会把每个请求开头部分写入应用日志。',
          '许可证：MIT 条款之后附加了项目自身的原则。',
          '云端后端：发给它们的提示词会离开你的机器。',
        ],
        callouts: [
          {
            type: 'note',
            text: '依据 2026年12月25日查阅的仓库、源码和官网。PromptQuorum 未安装、运行或测量过该网关。',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: '安装 Ollama Gateway 之前',
        content: '**首次启动前，请留意四项默认行为。**',
        items: [
          '[启动代码](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs)会用固定密码创建管理员 `admin`。',
          '[默认配置](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json)允许用户自行注册，并接受弱密码（`AllowRegister`、`AllowWeakPassword`）。',
          '[请求日志代码](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs)会把每个请求正文最多 500 个字符写入应用日志，其中可能包含提示词。',
          '写入 ClickHouse 的完整审计记录（含问题和回答）默认关闭，并需要 ClickHouse 服务器。',
        ],
      },
      overview: {
        id: 'what-is-aiursoft-ollama-gateway',
        title: 'Aiursoft Ollama Gateway 是什么？',
        content: [
          '**它是一个带管理界面的 .NET 网页应用。** 项目补上了单纯 Ollama 在团队使用中缺少的功能：多个 API 密钥、限流、虚拟模型名、带负载均衡和故障切换的多后端，以及保活请求。',
          '发布方是 Aiursoft；其[隐私政策](https://www.aiursoft.com/privacy)写明主体为香港的 AIURSOFT LIMITED。',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '获取方式',
        content: [
          '**没有桌面安装程序，需要装有 Docker 或 .NET 10 SDK 的机器。**',
        ],
        columns: [
          '方式',
          '如何获取',
        ],
        rows: [
          {
            '方式': '安装脚本（Linux）',
            '如何获取': '`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`',
          },
          {
            '方式': 'Docker 镜像',
            '如何获取': '`aiursoft/ollamagateway`',
          },
          {
            '方式': '官网',
            '如何获取': '[ollama.aiursoft.com](https://ollama.aiursoft.com)',
          },
          {
            '方式': '源代码',
            '如何获取': '[GitHub](https://github.com/AiursoftWeb/OllamaGateway)',
          },
          {
            '方式': '隐私政策',
            '如何获取': '[aiursoft.com/privacy](https://www.aiursoft.com/privacy)',
          },
        ],
        note: '脚本需要 sudo，在部分 Linux 发行版上会安装 Docker，并使用 `latest` 镜像。容器默认端口为 5000。',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '功能与本地模型',
        content: [
          '**以下功能来自项目文档，本文未做测试。**',
        ],
        items: [
          '**API 格式。** Ollama 原生、OpenAI Chat Completions、OpenAI Responses 和 Anthropic Messages。',
          '**路由。** 一个虚拟模型名可指向多个物理后端，支持负载均衡和分级故障切换。',
          '**本地模型。** 主要对象是 Ollama，也可添加兼容 OpenAI 的服务器作为后端。',
          '**监控。** 提供读取 ClickHouse 记录的 Grafana 面板模板。',
          '**客户端。** 开发者称已在 Claude Code、Open WebUI、Opencode 和 Roocode 上测试。',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '数据流向与隐私',
        content: [
          '**提示词发往哪里取决于你配置的后端。** 使用本地 Ollama 时模型运行在自己的硬件上；指向云服务商时请求会发给该服务商。官网称本地推理零数据外泄，但这不涵盖云端后端，也不涵盖你自己日志里保留的内容。',
        ],
        callouts: [
          {
            type: 'note',
            text: '以上信息来自源代码和项目页面。PromptQuorum 未抓取网络流量。',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '适合谁，不适合谁',
        items: [
          '**适合：** 共享一台 Ollama 服务器且能管理 Linux 容器的家庭或小团队。',
          '**适合：** 希望按密钥限流、在多台机器间切换的管理员。',
          '**不适合：** 单人单机使用，直接用 Ollama 维护更少。',
          '**不适合：** 无法在对外开放前检查默认设置和日志的人。',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '竞品与替代方案',
        columns: [
          '应用',
          '平台',
          '许可证',
          '适用情况',
        ],
        rows: [
          {
            '应用': '[LiteLLM](/zh/power-local-llm/litellm-review)',
            '平台': 'Mac, Windows, Linux',
            '许可证': 'MIT',
            '适用情况': '希望用一个接口对接众多云端和本地服务商',
          },
          {
            '应用': '[Plano](/zh/power-local-llm/plano-review)',
            '平台': 'Linux',
            '许可证': 'Apache-2.0',
            '适用情况': '需要面向智能体应用的基于 Envoy 的代理',
          },
        ],
        note: '许可证和平台来自各目录条目，均未实际对比测试。',
      },
      faq: {
        id: 'faq',
        title: '常见问题',
        faqs: [
          {
            q: 'Ollama Gateway 免费吗？',
            a: '代码以 MIT 许可条款公开，未发现付费方案。',
          },
          {
            q: '它能代替 Ollama 吗？',
            a: '不能。它只转发请求，模型仍由 Ollama 等后端运行。',
          },
          {
            q: '可以不带密钥调用吗？',
            a: '只有开启匿名 API 调用后才行，默认是关闭的。',
          },
          {
            q: '有带版本号的发布吗？',
            a: '查阅时仓库没有任何发布版本；如需可复现安装，请固定镜像摘要。',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '结论',
        content: '对于要为他人运行 Ollama 的人，这是一个功能丰富的网关，仓库本周仍在更新。默认设置适合试用而非对外开放：改密码、关闭注册、检查日志。',
      },
      sources: {
        id: 'sources',
        title: '来源',
        items: [
          '[仓库与 README](https://github.com/AiursoftWeb/OllamaGateway)，2026年12月25日查阅。',
          '[启动代码](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs)（预置管理员账户）。',
          '[请求日志中间件](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs)和[默认配置](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json)。',
          '[官网](https://ollama.aiursoft.com)和[部署页面](https://ollama.aiursoft.com/Home/SelfHost)。',
          '[许可证文件](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE)和 [Aiursoft 隐私政策](https://www.aiursoft.com/privacy)。',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '延伸阅读',
        items: [
          '[LiteLLM](/zh/power-local-llm/litellm-review) — 用一个 API 对接多家模型服务。',
          '[Plano](/zh/power-local-llm/plano-review) — 面向智能体应用的代理。',
          '[本地 AI 目录](/zh/directory) — 更多本地 AI 应用。',
        ],
      },
    },
  },

  pt: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Ollama Gateway: troque o login de admin padrão já',
    seoTitle: 'Ollama Gateway: troque o login de admin padrão já',
    intro: 'O Aiursoft Ollama Gateway é um servidor web auto-hospedado que fica na frente do Ollama e acrescenta chaves de API, limites, apelidos de modelos e vários backends. O projeto não publica números de versão; o código foi [atualizado pela última vez em 23 de dezembro de 2026](https://github.com/AiursoftWeb/OllamaGateway/commits/master). Esta análise se baseia no repositório e no site, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou a ferramenta.',
    metaDescription: 'O Ollama Gateway adiciona chaves de API e roteamento ao Ollama, mas uma instalação nova tem senha de admin pública. Veja o que ele registra e como usar.',
    twitterDescription: 'Análise do Ollama Gateway: um gateway para o Ollama com senha padrão publicada. O que mudar primeiro.',
    audience: 'Quem roda o Ollama para várias pessoas ou aplicativos e quer chaves de API, roteamento e registros de uso sem um serviço hospedado.',
    readTime: '5 min de leitura',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'análise Aiursoft Ollama Gateway',
    targetKeywords: [
      'ollama gateway',
      'ollama gateway análise',
      'aiursoft ollama gateway',
      'chave api ollama',
      'proxy autenticação ollama',
      'balanceamento ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**O Aiursoft Ollama Gateway coloca login, chaves de API e roteamento na frente do Ollama.** **Uma instalação nova cria uma conta de administrador cuja senha qualquer pessoa lê no repositório; troque antes que outros alcancem o servidor.**',
    quickAnswerTop: {
      pt: {
        question: 'Qual é a senha padrão do Ollama Gateway?',
        answer: 'O [README](https://github.com/AiursoftWeb/OllamaGateway) informa `admin@default.com` com `Admin@123456!`. A [página de implantação](https://ollama.aiursoft.com/Home/SelfHost) da demonstração mostra outra, `admin123`. O [código-fonte](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) cria a primeira.',
        bullets: [
          'Chamadas de API exigem uma chave, a menos que o acesso anônimo seja ativado.',
          'Fala os formatos de API do Ollama, da OpenAI e da Anthropic.',
          'A forma documentada mais simples de rodar é com Docker.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'Resposta rápida',
        anchor: 'quick-answer',
      },
      {
        label: 'Antes de instalar',
        anchor: 'before-you-install',
      },
      {
        label: 'O que é o Aiursoft Ollama Gateway?',
        anchor: 'what-is-aiursoft-ollama-gateway',
      },
      {
        label: 'Como obter',
        anchor: 'get-it',
      },
      {
        label: 'Recursos e modelos locais',
        anchor: 'how-it-works',
      },
      {
        label: 'Fluxo de dados e privacidade',
        anchor: 'privacy',
      },
      {
        label: 'Para quem serve e para quem não',
        anchor: 'who-should-use',
      },
      {
        label: 'Concorrentes e alternativas',
        anchor: 'vs-alternatives',
      },
      {
        label: 'Perguntas frequentes',
        anchor: 'faq',
      },
      {
        label: 'Veredito',
        anchor: 'verdict',
      },
      {
        label: 'Fontes',
        anchor: 'sources',
      },
      {
        label: 'Leitura relacionada',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'Pontos principais',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'O Ollama Gateway é um programa servidor que recebe pedidos destinados a um modelo de linguagem e os repassa ao Ollama ou a outro backend.',
          },
          {
            type: 'plain-terms',
            text: 'É como a porta de entrada do seu servidor de modelos: confere quem pede, escolhe para onde vai o pedido e pode registrá-lo.',
          },
        ],
        items: [
          'Login: troque primeiro a senha de administrador criada automaticamente.',
          'Logs: o código grava o começo de cada requisição no log da aplicação.',
          'Licença: um texto MIT com princípios do projeto anexados.',
          'Backends na nuvem: prompts enviados a eles saem da sua máquina.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Com base no repositório, no código-fonte e no site, lidos em 25 de dezembro de 2026. O PromptQuorum não instalou, executou nem mediu o gateway.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Antes de instalar o Ollama Gateway',
        content: '**Quatro comportamentos padrão merecem atenção antes da primeira execução.**',
        items: [
          'O [código de inicialização](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) cria o administrador `admin` com senha fixa.',
          'A [configuração padrão](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json) permite auto-cadastro e aceita senhas fracas (`AllowRegister`, `AllowWeakPassword`).',
          'O [código de registro de requisições](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) grava até 500 caracteres de cada requisição no log, o que pode incluir o prompt.',
          'O registro completo de auditoria no ClickHouse, com perguntas e respostas, vem desligado e exige um servidor ClickHouse.',
        ],
      },
      overview: {
        id: 'what-is-aiursoft-ollama-gateway',
        title: 'O que é o Aiursoft Ollama Gateway?',
        content: [
          '**É uma aplicação web em .NET com interface administrativa.** O projeto acrescenta o que uma instalação simples de Ollama não oferece a equipes: várias chaves de API, limites de requisições, nomes virtuais de modelos, vários backends com balanceamento e contingência e pings para manter modelos carregados.',
          'Quem publica é a Aiursoft; sua [política de privacidade](https://www.aiursoft.com/privacy) cita a AIURSOFT LIMITED, em Hong Kong.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'Como obter',
        content: [
          '**Não há instalador de desktop; é preciso uma máquina com Docker ou com o SDK do .NET 10.**',
        ],
        columns: [
          'Opção',
          'Como obter',
        ],
        rows: [
          {
            'Opção': 'Script de instalação (Linux)',
            'Como obter': '`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`',
          },
          {
            'Opção': 'Imagem Docker',
            'Como obter': '`aiursoft/ollamagateway`',
          },
          {
            'Opção': 'Site',
            'Como obter': '[ollama.aiursoft.com](https://ollama.aiursoft.com)',
          },
          {
            'Opção': 'Código-fonte',
            'Como obter': '[GitHub](https://github.com/AiursoftWeb/OllamaGateway)',
          },
          {
            'Opção': 'Privacidade',
            'Como obter': '[aiursoft.com/privacy](https://www.aiursoft.com/privacy)',
          },
        ],
        note: 'O script pede sudo, instala o Docker em algumas distribuições Linux e usa a imagem `latest`. A porta padrão do contêiner é 5000.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'Recursos e modelos locais',
        content: [
          '**Os recursos abaixo vêm da documentação do projeto e não foram testados aqui.**',
        ],
        items: [
          '**Formatos de API.** Ollama nativo, OpenAI Chat Completions, OpenAI Responses e Anthropic Messages.',
          '**Roteamento.** Um nome virtual pode apontar para vários backends físicos com balanceamento e contingência em níveis.',
          '**Modelos locais.** O alvo principal é o Ollama; servidores compatíveis com OpenAI podem ser adicionados.',
          '**Monitoramento.** Um modelo de painel do Grafana lê os registros do ClickHouse.',
          '**Clientes.** O autor diz ter testado com Claude Code, Open WebUI, Opencode e Roocode.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'Fluxo de dados e privacidade',
        content: [
          '**Para onde vai um prompt depende do backend configurado.** Com um Ollama local, o modelo roda no seu hardware; com um provedor de nuvem, o pedido é enviado a ele. O site fala em vazamento zero na inferência local, o que não abrange backends na nuvem nem o que os seus próprios logs guardam.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'Essas informações vêm do código e das páginas do projeto. O PromptQuorum não capturou tráfego de rede.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'Para quem serve e para quem não',
        items: [
          '**Serve:** para uma casa ou equipe pequena que divide um servidor Ollama e sabe administrar um contêiner Linux.',
          '**Serve:** para administradores que querem limites por chave e contingência entre máquinas.',
          '**Não serve:** para um único usuário em um computador; só o Ollama dá menos manutenção.',
          '**Não serve:** para quem não pode revisar padrões e logs antes de expor o servidor.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'Concorrentes e alternativas',
        columns: [
          'App',
          'Plataformas',
          'Licença',
          'Escolha quando',
        ],
        rows: [
          {
            App: '[LiteLLM](/pt/power-local-llm/litellm-review)',
            Plataformas: 'Mac, Windows, Linux',
            'Licença': 'MIT',
            'Escolha quando': 'você quer uma só interface para muitos provedores locais e na nuvem',
          },
          {
            App: '[Plano](/pt/power-local-llm/plano-review)',
            Plataformas: 'Linux',
            'Licença': 'Apache-2.0',
            'Escolha quando': 'você quer um proxy baseado em Envoy para aplicações com agentes',
          },
        ],
        note: 'Licença e plataformas vêm de cada ficha do diretório; nenhum foi comparado na prática.',
      },
      faq: {
        id: 'faq',
        title: 'Perguntas frequentes',
        faqs: [
          {
            q: 'O Ollama Gateway é gratuito?',
            a: 'O código é público com texto de licença MIT e não encontramos plano pago.',
          },
          {
            q: 'Ele substitui o Ollama?',
            a: 'Não. Ele repassa requisições; um backend como o Ollama continua executando os modelos.',
          },
          {
            q: 'Dá para chamar sem chave?',
            a: 'Só se as chamadas anônimas de API forem ativadas; elas vêm desativadas.',
          },
          {
            q: 'Há versões numeradas?',
            a: 'O repositório não tinha releases na leitura; fixe o digest da imagem se precisar de instalações reproduzíveis.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'Veredito',
        content: 'Um gateway cheio de recursos para quem mantém o Ollama para outras pessoas, de um repositório ainda em mudança nesta semana. Os padrões servem para testar, não para expor: troque a senha, feche o cadastro e confira os logs.',
      },
      sources: {
        id: 'sources',
        title: 'Fontes',
        items: [
          '[Repositório e README](https://github.com/AiursoftWeb/OllamaGateway), lidos em 25 de dezembro de 2026.',
          '[Código de inicialização](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) — conta de administrador criada automaticamente.',
          '[Middleware de registro](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) e [configuração padrão](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json).',
          '[Site](https://ollama.aiursoft.com) e [página de implantação](https://ollama.aiursoft.com/Home/SelfHost).',
          '[Arquivo de licença](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE) e [privacidade da Aiursoft](https://www.aiursoft.com/privacy).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'Leitura relacionada',
        items: [
          '[LiteLLM](/pt/power-local-llm/litellm-review) — uma API para muitos provedores.',
          '[Plano](/pt/power-local-llm/plano-review) — proxy para aplicações com agentes.',
          '[Diretório de IA local](/pt/directory) — mais aplicativos de IA local.',
        ],
      },
    },
  },

  ar: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'مراجعة Ollama Gateway: غيّر دخول المدير الافتراضي',
    seoTitle: 'مراجعة Ollama Gateway: غيّر دخول المدير الافتراضي',
    intro: 'Aiursoft Ollama Gateway خادم ويب ذاتي الاستضافة يوضع أمام Ollama ويضيف مفاتيح API وحدود الاستخدام وأسماء بديلة للنماذج وعدة خوادم خلفية. لا ينشر المشروع أرقام إصدارات، و[آخر تحديث للشيفرة كان في 23 ديسمبر 2026](https://github.com/AiursoftWeb/OllamaGateway/commits/master). تستند هذه المراجعة إلى المستودع والموقع كما قرئا في 25 ديسمبر 2026، ولم يثبّت PromptQuorum الأداة ولم يختبرها.',
    metaDescription: 'يضيف Ollama Gateway مفاتيح API والتوجيه إلى Ollama، لكن التثبيت الجديد له كلمة مرور مدير منشورة. ما الذي يسجله وكيف تعدّه.',
    twitterDescription: 'مراجعة Ollama Gateway: بوابة أمام Ollama بكلمة مرور مدير افتراضية منشورة. ما الذي تغيّره أولاً.',
    audience: 'من يشغّل Ollama لعدة أشخاص أو تطبيقات ويريد مفاتيح API وتوجيهاً وسجلات استخدام دون خدمة مستضافة.',
    readTime: '5 دقائق للقراءة',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'مراجعة Aiursoft Ollama Gateway',
    targetKeywords: [
      'ollama gateway',
      'مراجعة ollama gateway',
      'aiursoft ollama gateway',
      'مفتاح API لـ Ollama',
      'وكيل مصادقة Ollama',
      'موازنة الحمل Ollama',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**يضع Aiursoft Ollama Gateway تسجيل دخول ومفاتيح API وتوجيهاً أمام Ollama.** **ينشئ التثبيت الجديد حساب مدير تظهر كلمة مروره للجميع في المستودع، فغيّرها قبل أن يصبح الخادم متاحاً لغيرك.**',
    quickAnswerTop: {
      ar: {
        question: 'ما كلمة المرور الافتراضية في Ollama Gateway؟',
        answer: 'يذكر [ملف README](https://github.com/AiursoftWeb/OllamaGateway) الحساب `admin@default.com` وكلمة المرور `Admin@123456!`. وتعرض [صفحة النشر](https://ollama.aiursoft.com/Home/SelfHost) في الموقع التجريبي كلمة مختلفة هي `admin123`. أما [الشيفرة المصدرية](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) فتنشئ الأولى.',
        bullets: [
          'تحتاج استدعاءات API إلى مفتاح ما لم يُفعَّل الوصول المجهول.',
          'يدعم صيغ API الخاصة بـ Ollama وOpenAI وAnthropic.',
          'أبسط طريقة موثقة لتشغيله هي Docker.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: 'إجابة سريعة',
        anchor: 'quick-answer',
      },
      {
        label: 'قبل التثبيت',
        anchor: 'before-you-install',
      },
      {
        label: 'ما هو Aiursoft Ollama Gateway؟',
        anchor: 'what-is-aiursoft-ollama-gateway',
      },
      {
        label: 'طرق الحصول عليه',
        anchor: 'get-it',
      },
      {
        label: 'الميزات والنماذج المحلية',
        anchor: 'how-it-works',
      },
      {
        label: 'مسار البيانات والخصوصية',
        anchor: 'privacy',
      },
      {
        label: 'لمن يناسب ولمن لا يناسب',
        anchor: 'who-should-use',
      },
      {
        label: 'المنافسون والبدائل',
        anchor: 'vs-alternatives',
      },
      {
        label: 'الأسئلة الشائعة',
        anchor: 'faq',
      },
      {
        label: 'الحكم',
        anchor: 'verdict',
      },
      {
        label: 'المصادر',
        anchor: 'sources',
      },
      {
        label: 'قراءة ذات صلة',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: 'النقاط الرئيسية',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama Gateway برنامج خادم يستقبل الطلبات الموجهة إلى نموذج لغوي ويمررها إلى Ollama أو خادم خلفي آخر.',
          },
          {
            type: 'plain-terms',
            text: 'تصوّره باباً أمامياً لخادم النماذج: يتحقق من صاحب الطلب ويختار وجهته ويمكنه تسجيله.',
          },
        ],
        items: [
          'الدخول: غيّر أولاً كلمة مرور المدير المنشأة مسبقاً.',
          'السجلات: تكتب الشيفرة بداية كل طلب في سجل التطبيق.',
          'الرخصة: نص MIT أضيفت إليه مبادئ خاصة بالمشروع.',
          'الخوادم السحابية: المطالبات المرسلة إليها تغادر جهازك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'بالاستناد إلى المستودع وملفات الشيفرة والموقع كما قرئت في 25 ديسمبر 2026. لم يثبّت PromptQuorum البوابة ولم يشغّلها ولم يقس أداءها.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'قبل تثبيت Ollama Gateway',
        content: '**أربعة سلوكيات افتراضية تستحق النظر قبل التشغيل الأول.**',
        items: [
          'تنشئ [شيفرة بدء التشغيل](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) المدير `admin` بكلمة مرور ثابتة.',
          'يسمح [الإعداد الافتراضي](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json) بالتسجيل الذاتي ويقبل كلمات مرور ضعيفة (`AllowRegister` و`AllowWeakPassword`).',
          'تكتب [شيفرة تسجيل الطلبات](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) حتى 500 حرف من نص كل طلب في سجل التطبيق، وقد يشمل ذلك نص المطالبة.',
          'سجل التدقيق الكامل في ClickHouse بالأسئلة والأجوبة معطّل افتراضياً ويحتاج إلى خادم ClickHouse.',
        ],
      },
      overview: {
        id: 'what-is-aiursoft-ollama-gateway',
        title: 'ما هو Aiursoft Ollama Gateway؟',
        content: [
          '**هو تطبيق ويب مبني بـ .NET بواجهة إدارة.** يضيف المشروع ما ينقص إعداد Ollama البسيط للفرق: عدة مفاتيح API وحدود معدل وأسماء نماذج افتراضية وعدة خوادم خلفية مع موازنة حمل وتحويل عند التعطل ونبضات لإبقاء النماذج محمّلة.',
          'الناشر هو Aiursoft، وتذكر [سياسة الخصوصية](https://www.aiursoft.com/privacy) شركة AIURSOFT LIMITED في هونغ كونغ.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: 'طرق الحصول عليه',
        content: [
          '**لا يوجد مثبّت لسطح المكتب، وتحتاج إلى جهاز فيه Docker أو .NET 10 SDK.**',
        ],
        columns: [
          'الطريقة',
          'كيفية الحصول عليه',
        ],
        rows: [
          {
            'الطريقة': 'سكربت التثبيت (Linux)',
            'كيفية الحصول عليه': '`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`',
          },
          {
            'الطريقة': 'صورة Docker',
            'كيفية الحصول عليه': '`aiursoft/ollamagateway`',
          },
          {
            'الطريقة': 'الموقع',
            'كيفية الحصول عليه': '[ollama.aiursoft.com](https://ollama.aiursoft.com)',
          },
          {
            'الطريقة': 'الشيفرة المصدرية',
            'كيفية الحصول عليه': '[GitHub](https://github.com/AiursoftWeb/OllamaGateway)',
          },
          {
            'الطريقة': 'الخصوصية',
            'كيفية الحصول عليه': '[aiursoft.com/privacy](https://www.aiursoft.com/privacy)',
          },
        ],
        note: 'يطلب السكربت صلاحية sudo ويثبّت Docker على بعض توزيعات Linux ويستخدم الصورة `latest`. المنفذ الافتراضي للحاوية هو 5000.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: 'الميزات والنماذج المحلية',
        content: [
          '**الميزات التالية مأخوذة من توثيق المشروع ولم تُختبر هنا.**',
        ],
        items: [
          '**صيغ API.** صيغة Ollama الأصلية وOpenAI Chat Completions وOpenAI Responses وAnthropic Messages.',
          '**التوجيه.** يمكن لاسم نموذج افتراضي أن يشير إلى عدة خوادم فعلية مع موازنة الحمل والتحويل المتدرج.',
          '**النماذج المحلية.** الهدف الأساسي هو Ollama، ويمكن إضافة خوادم متوافقة مع OpenAI.',
          '**المراقبة.** قالب لوحة Grafana يقرأ سجلات ClickHouse.',
          '**العملاء.** يقول المطوّر إنه اختُبر مع Claude Code وOpen WebUI وOpencode وRoocode.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: 'مسار البيانات والخصوصية',
        content: [
          '**وجهة المطالبة تحددها الخوادم التي تضبطها.** مع Ollama محلي يعمل النموذج على عتادك، ومع مزوّد سحابي يُرسل الطلب إليه. يتحدث الموقع عن عدم تسرب البيانات في الاستدلال المحلي، وهذا لا يشمل الخوادم السحابية ولا ما تحتفظ به سجلاتك.',
        ],
        callouts: [
          {
            type: 'note',
            text: 'هذه المعلومات من ملفات الشيفرة وصفحات المشروع. لم يرصد PromptQuorum حركة الشبكة.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: 'لمن يناسب ولمن لا يناسب',
        items: [
          '**يناسب:** أسرة أو فريقاً صغيراً يتشارك خادم Ollama ويستطيع إدارة حاوية Linux.',
          '**يناسب:** المشرفين الذين يريدون حدوداً لكل مفتاح وتحويلاً بين الأجهزة.',
          '**لا يناسب:** مستخدماً واحداً على جهاز واحد، فـ Ollama وحده أقل صيانة.',
          '**لا يناسب:** من لا يستطيع مراجعة الإعدادات والسجلات قبل إتاحة الخادم.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: 'المنافسون والبدائل',
        columns: [
          'التطبيق',
          'المنصات',
          'الترخيص',
          'اختره إذا',
        ],
        rows: [
          {
            'التطبيق': '[LiteLLM](/ar/power-local-llm/litellm-review)',
            'المنصات': 'Mac, Windows, Linux',
            'الترخيص': 'MIT',
            'اختره إذا': 'تريد واجهة واحدة لعدة مزوّدين محليين وسحابيين',
          },
          {
            'التطبيق': '[Plano](/ar/power-local-llm/plano-review)',
            'المنصات': 'Linux',
            'الترخيص': 'Apache-2.0',
            'اختره إذا': 'تريد وكيلاً مبنياً على Envoy لتطبيقات الوكلاء',
          },
        ],
        note: 'الرخص والمنصات من بطاقات الدليل، ولم تُقارَن أي منها عملياً.',
      },
      faq: {
        id: 'faq',
        title: 'الأسئلة الشائعة',
        faqs: [
          {
            q: 'هل Ollama Gateway مجاني؟',
            a: 'الشيفرة منشورة بنص رخصة MIT ولم نجد خطة مدفوعة.',
          },
          {
            q: 'هل يغني عن Ollama؟',
            a: 'لا. هو يمرر الطلبات، وتبقى النماذج تعمل على خادم خلفي مثل Ollama.',
          },
          {
            q: 'هل يمكن استدعاؤه بلا مفتاح؟',
            a: 'فقط إذا فُعّلت استدعاءات API المجهولة، وهي معطلة افتراضياً.',
          },
          {
            q: 'هل توجد إصدارات مرقّمة؟',
            a: 'لم يكن في المستودع إصدارات عند القراءة، فثبّت بصمة الصورة إن أردت تثبيتاً قابلاً للتكرار.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: 'الحكم',
        content: 'بوابة غنية بالميزات لمن يشغّل Ollama للآخرين، من مستودع ما زال يتغير هذا الأسبوع. إعداداتها الأصلية مناسبة للتجربة لا للإتاحة: غيّر كلمة المرور وأغلق التسجيل وراجع السجلات.',
      },
      sources: {
        id: 'sources',
        title: 'المصادر',
        items: [
          '[المستودع وملف README](https://github.com/AiursoftWeb/OllamaGateway)، قرئا في 25 ديسمبر 2026.',
          '[شيفرة بدء التشغيل](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) (حساب المدير المنشأ مسبقاً).',
          '[وسيط تسجيل الطلبات](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs) و[الإعداد الافتراضي](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json).',
          '[الموقع](https://ollama.aiursoft.com) و[صفحة النشر](https://ollama.aiursoft.com/Home/SelfHost).',
          '[ملف الرخصة](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE) و[خصوصية Aiursoft](https://www.aiursoft.com/privacy).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: 'قراءة ذات صلة',
        items: [
          '[LiteLLM](/ar/power-local-llm/litellm-review) — واجهة API واحدة لمزوّدين كثيرين.',
          '[Plano](/ar/power-local-llm/plano-review) — وكيل لتطبيقات الوكلاء.',
          '[دليل الذكاء الاصطناعي المحلي](/ar/directory) — المزيد من تطبيقات الذكاء الاصطناعي المحلي.',
        ],
      },
    },
  },

  ko: {
    designSkin: 'hub',
    freshness_tier: 'semi_annual',
    publishDate: '2026-12-25',
    dateModified: '2026-12-25',
    next_refresh_due: '2027-06-25',
    theme: 'Overview & Reference',
    title: 'Ollama Gateway 리뷰: 기본 관리자 계정을 바꾸세요',
    seoTitle: 'Ollama Gateway 리뷰: 기본 관리자 계정을 바꾸세요',
    intro: 'Aiursoft Ollama Gateway는 Ollama 앞에 두는 자체 호스팅 웹 서버로, API 키, 사용 한도, 모델 별칭, 여러 백엔드를 추가합니다. 프로젝트는 버전 번호를 공개하지 않으며 코드는 [2026년 12월 23일에 마지막으로 업데이트](https://github.com/AiursoftWeb/OllamaGateway/commits/master)되었습니다. 이 글은 2026년 12월 25일에 읽은 저장소와 웹사이트를 바탕으로 하며, PromptQuorum은 설치하거나 시험하지 않았습니다.',
    metaDescription: 'Ollama Gateway는 Ollama에 API 키와 라우팅을 더하지만, 새로 설치하면 공개된 관리자 비밀번호가 만들어집니다. 기록되는 내용과 설치 방법을 정리했습니다.',
    twitterDescription: 'Ollama Gateway 리뷰: Ollama 앞단 게이트웨이. 기본 관리자 비밀번호가 공개되어 있어 먼저 바꿔야 합니다.',
    audience: 'Ollama를 여러 사람이나 앱이 함께 쓰며, 호스팅 서비스 없이 API 키, 라우팅, 사용 기록을 원하는 사용자.',
    readTime: '5분 읽기',
    educationalLevel: 'Intermediate',
    affiliateDisclosure: false,
    primaryTerm: 'Aiursoft Ollama Gateway 리뷰',
    targetKeywords: [
      'ollama gateway',
      'ollama gateway 리뷰',
      'aiursoft ollama gateway',
      'ollama api 키',
      'ollama 인증 프록시',
      'ollama 부하 분산',
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [],
    leadAnswerBlock: '**Aiursoft Ollama Gateway는 Ollama 앞에 로그인, API 키, 라우팅을 둡니다.** **새로 설치하면 저장소에서 누구나 비밀번호를 볼 수 있는 관리자 계정이 만들어지므로, 다른 사람이 접속할 수 있기 전에 바꾸십시오.**',
    quickAnswerTop: {
      ko: {
        question: 'Ollama Gateway의 기본 비밀번호는 무엇입니까?',
        answer: '[README](https://github.com/AiursoftWeb/OllamaGateway)는 `admin@default.com`과 `Admin@123456!`를 안내합니다. 데모 사이트의 [배포 페이지](https://ollama.aiursoft.com/Home/SelfHost)에는 다른 비밀번호 `admin123`이 있습니다. [소스 코드](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs)가 만드는 것은 앞의 것입니다.',
        bullets: [
          '익명 접근을 켜지 않으면 API 호출에 키가 필요합니다.',
          'Ollama, OpenAI, Anthropic API 형식을 지원합니다.',
          '문서상 가장 간단한 실행 방법은 Docker입니다.',
        ],
        updatedDate: '2026-12',
      },
    },
    toc: [
      {
        label: '빠른 답변',
        anchor: 'quick-answer',
      },
      {
        label: '설치 전 확인',
        anchor: 'before-you-install',
      },
      {
        label: 'Aiursoft Ollama Gateway이란?',
        anchor: 'what-is-aiursoft-ollama-gateway',
      },
      {
        label: '설치 방법',
        anchor: 'get-it',
      },
      {
        label: '기능과 로컬 모델',
        anchor: 'how-it-works',
      },
      {
        label: '데이터 흐름과 개인정보',
        anchor: 'privacy',
      },
      {
        label: '적합한 사용자와 그렇지 않은 사용자',
        anchor: 'who-should-use',
      },
      {
        label: '경쟁 도구와 대안',
        anchor: 'vs-alternatives',
      },
      {
        label: '자주 묻는 질문',
        anchor: 'faq',
      },
      {
        label: '평가',
        anchor: 'verdict',
      },
      {
        label: '출처',
        anchor: 'sources',
      },
      {
        label: '관련 글',
        anchor: 'related-reading',
      },
    ],
    sections: {
      tldr: {
        id: 'tldr',
        title: '핵심 내용',
        isTldr: true,
        snippetBlocks: [
          {
            type: 'one-sentence',
            text: 'Ollama Gateway는 언어 모델로 가는 요청을 받아 Ollama나 다른 백엔드로 넘기는 서버 프로그램입니다.',
          },
          {
            type: 'plain-terms',
            text: '모델 서버의 현관문처럼, 누가 요청하는지 확인하고 보낼 곳을 고르며 기록할 수 있습니다.',
          },
        ],
        items: [
          '로그인: 미리 만들어지는 관리자 비밀번호를 가장 먼저 바꾸십시오.',
          '로그: 코드는 각 요청의 앞부분을 애플리케이션 로그에 씁니다.',
          '라이선스: MIT 조항 뒤에 프로젝트 원칙이 덧붙어 있습니다.',
          '클라우드 백엔드: 그곳으로 보낸 프롬프트는 내 컴퓨터를 벗어납니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '2026년 12월 25일에 읽은 저장소, 소스 파일, 웹사이트를 바탕으로 합니다. PromptQuorum은 설치, 실행, 측정을 하지 않았습니다.',
          },
        ],
      },
      beforeYouInstall: {
        id: 'before-you-install',
        title: 'Ollama Gateway 설치 전 확인',
        content: '**처음 실행하기 전에 네 가지 기본 동작을 확인하십시오.**',
        items: [
          '[시작 코드](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs)는 고정 비밀번호를 가진 관리자 `admin`을 만듭니다.',
          '[기본 설정](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json)은 사용자의 자체 가입과 약한 비밀번호를 허용합니다(`AllowRegister`, `AllowWeakPassword`).',
          '[요청 로깅 코드](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs)는 각 요청 본문을 최대 500자까지 애플리케이션 로그에 기록하며 프롬프트가 포함될 수 있습니다.',
          '질문과 답변이 담긴 ClickHouse 전체 감사 기록은 기본적으로 꺼져 있고 ClickHouse 서버가 필요합니다.',
        ],
      },
      overview: {
        id: 'what-is-aiursoft-ollama-gateway',
        title: 'Aiursoft Ollama Gateway이란?',
        content: [
          '**관리 화면이 있는 .NET 웹 애플리케이션입니다.** 단순한 Ollama 구성에 팀 사용에서 부족한 기능, 즉 여러 API 키, 속도 제한, 가상 모델 이름, 부하 분산과 장애 전환을 하는 여러 백엔드, 모델 유지 신호를 더합니다.',
          '배포자는 Aiursoft이며 [개인정보처리방침](https://www.aiursoft.com/privacy)은 홍콩의 AIURSOFT LIMITED를 명시합니다.',
        ],
      },
      getIt: {
        id: 'get-it',
        title: '설치 방법',
        content: [
          '**데스크톱 설치 프로그램은 없으며 Docker나 .NET 10 SDK가 있는 컴퓨터가 필요합니다.**',
        ],
        columns: [
          '방법',
          '설치 안내',
        ],
        rows: [
          {
            '방법': '설치 스크립트(Linux)',
            '설치 안내': '`curl -fsSL https://raw.githubusercontent.com/aiursoftweb/ollamagateway/master/install.sh | sudo bash -s -- 8080`',
          },
          {
            '방법': 'Docker 이미지',
            '설치 안내': '`aiursoft/ollamagateway`',
          },
          {
            '방법': '웹사이트',
            '설치 안내': '[ollama.aiursoft.com](https://ollama.aiursoft.com)',
          },
          {
            '방법': '소스 코드',
            '설치 안내': '[GitHub](https://github.com/AiursoftWeb/OllamaGateway)',
          },
          {
            '방법': '개인정보 처리',
            '설치 안내': '[aiursoft.com/privacy](https://www.aiursoft.com/privacy)',
          },
        ],
        note: '스크립트는 sudo가 필요하고 일부 Linux 배포판에서는 Docker를 설치하며 `latest` 이미지를 사용합니다. 컨테이너 기본 포트는 5000입니다.',
      },
      howItWorks: {
        id: 'how-it-works',
        title: '기능과 로컬 모델',
        content: [
          '**아래 기능은 프로젝트 문서의 내용이며 여기서 시험하지 않았습니다.**',
        ],
        items: [
          '**API 형식.** Ollama 고유 형식, OpenAI Chat Completions, OpenAI Responses, Anthropic Messages.',
          '**라우팅.** 가상 모델 이름 하나가 여러 실제 백엔드를 가리키며 부하 분산과 단계별 장애 전환을 합니다.',
          '**로컬 모델.** 주 대상은 Ollama이며 OpenAI 호환 서버도 백엔드로 추가할 수 있습니다.',
          '**모니터링.** ClickHouse 기록을 읽는 Grafana 대시보드 템플릿이 있습니다.',
          '**클라이언트.** 개발자는 Claude Code, Open WebUI, Opencode, Roocode에서 시험했다고 말합니다.',
        ],
      },
      privacy: {
        id: 'privacy',
        title: '데이터 흐름과 개인정보',
        content: [
          '**프롬프트가 어디로 가는지는 설정한 백엔드에 달려 있습니다.** 로컬 Ollama를 쓰면 모델은 내 하드웨어에서 실행되고, 클라우드 제공자를 지정하면 요청이 그곳으로 전송됩니다. 웹사이트는 로컬 추론에서 데이터 유출이 없다고 하지만, 클라우드 백엔드나 내 로그에 남는 내용까지 뜻하지는 않습니다.',
        ],
        callouts: [
          {
            type: 'note',
            text: '이 내용은 소스 파일과 프로젝트 페이지에서 확인한 것입니다. PromptQuorum은 네트워크 트래픽을 분석하지 않았습니다.',
          },
        ],
      },
      whoShouldNotUse: {
        id: 'who-should-use',
        title: '적합한 사용자와 그렇지 않은 사용자',
        items: [
          '**적합:** Ollama 서버 한 대를 함께 쓰고 Linux 컨테이너를 관리할 수 있는 가정이나 소규모 팀.',
          '**적합:** 키별 한도와 장비 간 장애 전환을 원하는 관리자.',
          '**부적합:** 혼자 한 대를 쓰는 경우. Ollama만 쓰면 관리가 덜 듭니다.',
          '**부적합:** 외부에 열기 전에 기본값과 로그를 점검할 수 없는 경우.',
        ],
      },
      vsAlternatives: {
        id: 'vs-alternatives',
        itemHeadings: true,
        title: '경쟁 도구와 대안',
        columns: [
          '앱',
          '플랫폼',
          '라이선스',
          '이럴 때 선택',
        ],
        rows: [
          {
            '앱': '[LiteLLM](/ko/power-local-llm/litellm-review)',
            '플랫폼': 'Mac, Windows, Linux',
            '라이선스': 'MIT',
            '이럴 때 선택': '여러 클라우드와 로컬 제공자를 하나의 인터페이스로 묶고 싶을 때',
          },
          {
            '앱': '[Plano](/ko/power-local-llm/plano-review)',
            '플랫폼': 'Linux',
            '라이선스': 'Apache-2.0',
            '이럴 때 선택': '에이전트 앱용 Envoy 기반 프록시가 필요할 때',
          },
        ],
        note: '라이선스와 플랫폼은 각 디렉터리 항목의 정보이며 직접 비교 시험은 하지 않았습니다.',
      },
      faq: {
        id: 'faq',
        title: '자주 묻는 질문',
        faqs: [
          {
            q: 'Ollama Gateway는 무료입니까?',
            a: '코드는 MIT 라이선스 조항으로 공개되어 있으며 유료 요금제는 찾지 못했습니다.',
          },
          {
            q: 'Ollama를 대체합니까?',
            a: '아닙니다. 요청을 전달할 뿐이며 모델은 Ollama 같은 백엔드가 실행합니다.',
          },
          {
            q: '키 없이 호출할 수 있습니까?',
            a: '익명 API 호출을 켠 경우에만 가능하며 기본값은 꺼짐입니다.',
          },
          {
            q: '버전이 붙은 릴리스가 있습니까?',
            a: '확인 당시 저장소에 릴리스가 없었습니다. 재현 가능한 설치가 필요하면 이미지 다이제스트를 고정하십시오.',
          },
        ],
      },
      verdict: {
        id: 'verdict',
        title: '평가',
        content: '다른 사람을 위해 Ollama를 운영하는 사용자에게 기능이 풍부한 게이트웨이이며, 이번 주에도 저장소가 갱신되었습니다. 기본값은 시험용으로는 괜찮지만 외부 공개용은 아닙니다. 비밀번호를 바꾸고 가입을 막고 로그를 확인하십시오.',
      },
      sources: {
        id: 'sources',
        title: '출처',
        items: [
          '[저장소와 README](https://github.com/AiursoftWeb/OllamaGateway), 2026년 12월 25일 확인.',
          '[시작 코드](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/ProgramExtends.cs) (미리 만들어지는 관리자 계정).',
          '[요청 로깅 미들웨어](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/Middlewares/RequestLoggingMiddleware.cs)와 [기본 설정](https://github.com/AiursoftWeb/OllamaGateway/blob/master/src/Aiursoft.OllamaGateway/appsettings.json).',
          '[웹사이트](https://ollama.aiursoft.com)와 [배포 페이지](https://ollama.aiursoft.com/Home/SelfHost).',
          '[라이선스 파일](https://github.com/AiursoftWeb/OllamaGateway/blob/master/LICENSE)과 [Aiursoft 개인정보처리방침](https://www.aiursoft.com/privacy).',
        ],
      },
      relatedReading: {
        id: 'related-reading',
        title: '관련 글',
        items: [
          '[LiteLLM](/ko/power-local-llm/litellm-review) — 여러 모델 제공자를 위한 하나의 API.',
          '[Plano](/ko/power-local-llm/plano-review) — 에이전트 앱용 프록시.',
          '[로컬 AI 디렉터리](/ko/directory) — 더 많은 로컬 AI 앱.',
        ],
      },
    },
  },
}
