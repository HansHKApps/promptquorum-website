// lucinate Review: Terminal AI Chat Client That Brings No Model
// Slug: lucinate-review
// Companion to: aichat-review, apfel-review, fabric-review
// Sources (all read 2026-12-25, no hands-on testing): lucinate.ai (no robots.txt; the host answers the path with its app page; install, features and privacy pages are client-rendered and were read from the page script),
// the lucinate-ai/lucinate GitHub repository (README, CHANGELOG, docs/backend_openai.md) and the v1.29.0 release page (13 December 2026).
// HQ unset: no company, address or country is named on the site or in the repository. The app is free; no prices are published, so non-EN blocks carry no currency figures.
// No pictures (owner rule 2026-12-25): no heroImage in any block.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://lucinate.ai/install",
    nugget: {
      angle: "it ships no model and needs a backend you already run",
      fact: "The install page and README say lucinate connects to an OpenClaw or Hermes Agent gateway or any OpenAI-compatible server such as Ollama, vLLM, LM Studio or llamafile, and it contains no model of its own.",
      sourceUrl: "https://github.com/lucinate-ai/lucinate#readme",
      readDate: "2026-12-25",
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "lucinate Review: Terminal AI Chat Client That Brings No Model",
    seoTitle: "lucinate Review: It Brings No Model, Set One Up First",
    intro: "lucinate is a free, Apache-2.0 terminal chat client for macOS, Windows and Linux that talks to an OpenClaw or Hermes Agent gateway or to any OpenAI-compatible server such as Ollama. This review reflects the official site, the project's README and backend notes and the v1.29.0 release, checked on 25 December 2026; PromptQuorum has not installed or tested lucinate.",
    metaDescription: "lucinate is a free terminal chat client with no model of its own: it connects to OpenClaw, Hermes Agent or Ollama-style servers. Setup, limits and checks.",
    twitterDescription: "lucinate review: a free terminal chat client that brings no model. What you must run first, which features need which backend and what is unverified.",
    audience: "Terminal users who want to know what lucinate needs before it works, which of its features depend on which backend, what it sends out by default and which of its claims the sources leave unconfirmed.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lucinate review",
    targetKeywords: [
      "lucinate review",
      "lucinate terminal chat client",
      "terminal ai chat ollama",
      "openclaw terminal client",
      "hermes agent terminal client",
      "openai compatible tui client",
      "lucinate install",
    ],
    leadAnswerBlock: "**lucinate (version 1.29.0) is a free terminal chat client that brings no AI model of its own.** **It connects to an OpenClaw or Hermes Agent gateway or to an OpenAI-compatible server such as Ollama, so you must have one of those running first.**",
    quickAnswerTop: {
      en: {
        question: "What do I need to run before lucinate does anything?",
        answer: "A backend: an OpenClaw gateway, a Hermes Agent gateway, or any OpenAI-compatible endpoint such as Ollama, vLLM, LM Studio or llamafile. lucinate ships no model, and the README marks several features as working only on some backends.",
        bullets: [
          "Free under Apache-2.0; install by Homebrew, an install script, go install or source.",
          "Commands such as /think, token stats and the cron browser are marked OpenClaw only; rooms are Hermes only.",
          "A once-a-day update check to lucinate.ai is on by default; the README says there is no telemetry.",
          "The ! prefix runs shell commands on your machine from the chat.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Quick Answer",
        anchor: "quick-answer",
      },
      {
        label: "Before You Install lucinate",
        anchor: "before-you-install",
      },
      {
        label: "What Is lucinate?",
        anchor: "what-is-lucinate",
      },
      {
        label: "Get It",
        anchor: "get-it",
      },
      {
        label: "Requirements",
        anchor: "requirements",
      },
      {
        label: "Features Confirmed by the Sources",
        anchor: "key-features",
      },
      {
        label: "Data Flow and Privacy",
        anchor: "privacy",
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use",
      },
      {
        label: "What We Could Not Verify",
        anchor: "who-should-not-use",
      },
      {
        label: "Competitors and Alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "Related Reading",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "TL;DR",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "lucinate is a free terminal chat client that connects to OpenClaw, Hermes Agent or any OpenAI-compatible server and brings no AI model of its own.",
          },
          {
            type: "plain-terms",
            text: "You install the program, add a connection to a server you already run and chat with its agents from the terminal, with streaming replies and keyboard commands.",
          },
        ],
        items: [
          "Maintenance: the newest release, version 1.29.0, is from 13 December 2026 and later commits are dependency updates, so no stale-project warning applies.",
          "Model: none included; it connects to OpenClaw, Hermes Agent or OpenAI-compatible servers such as Ollama, vLLM, LM Studio and llamafile.",
          "Platforms: macOS, Windows and Linux, as a command-line program.",
          "Licence: Apache-2.0.",
          "Maker: the site and repository name no company, address or country.",
        ],
        callouts: [
          {
            type: "note",
            text: "This review is based on the lucinate site, README, backend notes and release page, checked on 25 December 2026. PromptQuorum has not installed, run or benchmarked lucinate, so how well it works with any backend is not assessed.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install lucinate",
        content: "**lucinate does nothing useful until a backend is running, and some of its commands work only on one backend, so set up the server first and check which features you can use.**",
        items: [
          "What the headline does not say: per the [install page](https://lucinate.ai/install) and [README](https://github.com/lucinate-ai/lucinate#readme), lucinate ships no model and connects to a gateway or endpoint you already run.",
          "Known limits: /think, token and cost stats and the cron browser are marked OpenClaw only, rooms are Hermes only, and the [backend notes](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md) list /think as a known gap on OpenAI-compatible servers.",
          "Be careful: the ! prefix runs a shell command on your computer from the chat and !! runs it on the gateway host, the install page offers scripts you pipe into a shell (read the script first, or use Homebrew or a release archive), and an update check to lucinate.ai is on by default.",
          "Alternatives: [aichat](/power-local-llm/aichat-review), [apfel](/power-local-llm/apfel-review) or [Fabric](/power-local-llm/fabric-review), other terminal tools for AI chat and prompts.",
          "What this page adds: which features need which backend and what you must run first, in one place.",
        ],
        note: "Read on 25 December 2026; PromptQuorum has not installed or tested lucinate.",
      },
      overview: {
        id: "what-is-lucinate",
        title: "What Is lucinate?",
        content: [
          "**lucinate is a terminal chat client: it shows streaming replies with markdown, keeps conversation history and lets you manage agents, all from the keyboard.** Per the README it supports three connection types: an OpenClaw gateway over WebSocket, a Hermes Agent gateway and any OpenAI-compatible `/v1/chat/completions` endpoint. The project is published at [lucinate.ai](https://lucinate.ai), with the code at [lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate).",
          "The README describes it as \"no file browsers, no task boards, no dashboards. Just chat.\" Beyond plain chat it lists message queueing, local agent skills from `~/.agents/skills/`, saved multi-step routines, tool-call cards and a header token counter on OpenClaw, and hosted group chats called rooms on Hermes.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**lucinate installs from the command line, and the release page ships archives rather than installers.**",
        ],
        columns: ["Option", "How to get it"],
        rows: [
          {
            Option: "Homebrew (macOS, Linux)",
            "How to get it": "`brew trust --formula lucinate-ai/tap/lucinate`, then `brew install lucinate-ai/tap/lucinate`",
          },
          {
            Option: "Script (macOS, Linux)",
            "How to get it": "A curl command from the README that pipes the install script into a shell",
          },
          {
            Option: "Script (Windows)",
            "How to get it": "A PowerShell command from the README that pipes the install script into PowerShell",
          },
          {
            Option: "Go",
            "How to get it": "`go install github.com/lucinate-ai/lucinate@latest` with Go 1.26 or newer",
          },
          {
            Option: "Archives",
            "How to get it": "tar.gz and zip files on the [v1.29.0 release page](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0)",
          },
          {
            Option: "Price",
            "How to get it": "Free",
          },
          {
            Option: "Website",
            "How to get it": "[lucinate.ai](https://lucinate.ai)",
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate) (Apache-2.0)",
          },
        ],
        note: "Version reviewed: 1.29.0, released on 13 December 2026 per the GitHub release page; later commits are dependency updates. Commands are as printed in the README on 25 December 2026.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requirements",
        content: [
          "**lucinate lists no hardware requirement of its own; the server you connect to sets what your computer needs.**",
        ],
        columns: ["Item", "What the sources say"],
        rows: [
          {
            Item: "Operating system",
            "What the sources say": "macOS, Windows, Linux (command-line program)",
          },
          {
            Item: "Backend",
            "What the sources say": "An OpenClaw gateway, a Hermes Agent gateway or an OpenAI-compatible server such as Ollama, vLLM, LM Studio or llamafile",
          },
          {
            Item: "Model",
            "What the sources say": "None included; the backend provides it",
          },
          {
            Item: "Go",
            "What the sources say": "Version 1.26 or newer, only for go install or building from source",
          },
          {
            Item: "Pairing (OpenClaw)",
            "What the sources say": "A first-run device pairing that you approve on the gateway host with the openclaw command",
          },
          {
            Item: "Hermes gateway",
            "What the sources say": "The default address in the README is http://localhost:9119, and lucinate asks for the gateway token on connect",
          },
          {
            Item: "Internet",
            "What the sources say": "Only for cloud backends and the optional daily update check",
          },
        ],
        note: "The sources give no speed figures for any backend. Memory and graphics needs depend on the model your server runs and were not checked.",
      },
      features: {
        id: "key-features",
        title: "Features Confirmed by the Sources",
        content: [
          "**Every item below comes from the lucinate site or README; none has been tested.**",
        ],
        items: [
          "**Backends.** Saved connections to OpenClaw, Hermes Agent or OpenAI-compatible servers, switched with /connections.",
          "**Chat in the terminal.** Streaming replies, markdown rendering, message queueing while a reply is coming, mouse scrolling and copy-on-select.",
          "**Agents and skills.** Create and delete agents from the interface, and load local skills from `~/.agents/skills/` as slash commands.",
          "**Routines.** Save multi-step prompt sequences and replay them with /routine, stepping manually or advancing after each reply.",
          "**OpenClaw extras.** Tool-call cards, live token stats, the /think level control and a browser for cron jobs, all marked OpenClaw only.",
          "**Hermes rooms.** Hosted group chats with two to six Hermes profiles, limited by the gateway to three rounds or ten member messages.",
          "**Scripting.** `lucinate ask` and `lucinate rooms` subcommands exist for use outside the interface.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The README says lucinate checks for updates once a day by fetching a small manifest from lucinate.ai, that this is on by default and that there is no telemetry, just a single request.** The setting in /settings or the variable LUCINATE_DISABLE_UPDATE_CHECK=1 turns the check off.",
          "For OpenClaw, pairing stores a device identity key and token under `~/.lucinate/identity`. The privacy page on lucinate.ai is written for iPhone, iPad and Mac apps and was last updated on 27 June 2026; we found no such app listing, and the page names no company or country.",
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker's statements, not audit results. PromptQuorum has not inspected the program's network traffic or source code for them, and what a connected server or cloud model does with your messages depends on that server.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Terminal users who already run OpenClaw, Hermes Agent or Ollama** and want a keyboard-driven chat client for it.",
          "**People who want one client for several backends** and switch between them with saved connections.",
          "**Readers comfortable with the command line**, Homebrew or a script install and reading what a script does first.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "What We Could Not Verify",
        items: [
          "**How well it works with any backend.** PromptQuorum connected it to none, and the sources give no speed or quality figures.",
          "**Features on OpenAI-compatible servers.** /think is a known gap there, and several commands are OpenClaw only.",
          "**Network and privacy statements.** The no-telemetry claim was not checked against the source code or network traffic.",
          "**Maker details.** No company, address or country is named, and the privacy page covers apps we could not find.",
          "**Safety of the shell prefixes.** What ! and !! can do on your machine or the gateway was not tested.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: ["App", "Platforms", "Price / license", "Key difference"],
        rows: [
          {
            App: "[aichat](/power-local-llm/aichat-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Terminal AI chat supporting multiple local backends",
          },
          {
            App: "[apfel](/power-local-llm/apfel-review)",
            Platforms: "Mac only (macOS 26 or later, Apple silicon)",
            "Price / license": "Free / MIT",
            "Key difference": "Command-line tool and OpenAI-compatible local server for the on-device model that ships with macOS",
          },
          {
            App: "[Fabric](/power-local-llm/fabric-review)",
            Platforms: "Windows, Mac, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Reusable library of task prompts that you run with your own choice of model",
          },
        ],
        note: "Compare current price, license and platforms on each app's own page before choosing; none of these was tested against lucinate.",
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does lucinate include a language model?",
            a: "No. The install page and README say it connects to a gateway or endpoint you already run, such as OpenClaw, Hermes Agent, Ollama, vLLM, LM Studio or llamafile.",
          },
          {
            q: "Can I turn off the update check?",
            a: "Yes. The README says the daily check to lucinate.ai is on by default and can be turned off in /settings or with LUCINATE_DISABLE_UPDATE_CHECK=1.",
          },
          {
            q: "What does the ! prefix do?",
            a: "It runs the rest of the line as a shell command on your own computer; !! runs it on the gateway host, where the gateway's security policy decides what is allowed, per the README.",
          },
          {
            q: "Does /think work with Ollama?",
            a: "Not yet. The backend notes list /think on OpenAI-compatible servers as a known gap, and the README marks it OpenClaw only.",
          },
          {
            q: "Who makes lucinate and where do I report problems?",
            a: "The site and repository name no company. Bugs and ideas go to the [GitHub issue tracker](https://github.com/lucinate-ai/lucinate/issues).",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "lucinate is a free, Apache-2.0 terminal chat client that gives one keyboard-driven interface to OpenClaw, Hermes Agent and OpenAI-compatible servers, and its README marks which features belong to which backend. Against that, it brings no model, several commands work on one backend only, install is by command line or script, the daily update check is on by default, no maker is named and PromptQuorum tested none of its claims. It suits terminal users who already run one of the supported servers; anyone who wants a program that works without a separate server should look at the alternatives above.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[lucinate website](https://lucinate.ai) — product description and install page, checked 25 December 2026.",
          "[lucinate README](https://github.com/lucinate-ai/lucinate#readme) — backends, commands, settings and licence, checked 25 December 2026.",
          "[Backend notes for OpenAI-compatible servers](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md) — known gaps, checked 25 December 2026.",
          "[Privacy page](https://lucinate.ai/privacy) — scope and date, checked 25 December 2026.",
          "[Release v1.29.0](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0) — archives and release date, 13 December 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[aichat Review](/power-local-llm/aichat-review) — a terminal AI chat tool for several local backends.",
          "[apfel Review](/power-local-llm/apfel-review) — a command-line tool and local server for the on-device model on macOS.",
          "[Fabric Review](/power-local-llm/fabric-review) — a reusable library of task prompts for the terminal.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "lucinate Review: Terminal AI Chat Client That Brings No Model",
      description: "lucinate review: a free terminal chat client that brings no model and connects to OpenClaw, Hermes Agent or any OpenAI-compatible server. What to set up first, which features need which backend, the daily update check and what the sources leave unconfirmed.",
      url: "https://www.promptquorum.com/power-local-llm/lucinate-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      educationalLevel: "Intermediate",
      proficiencyLevel: "Intermediate",
      audience: {
        "@type": "Audience",
        audienceType: "Readers evaluating a terminal chat client for local or self-hosted AI backends",
      },
      about: [
        {
          "@type": "Thing",
          name: "lucinate",
        },
        {
          "@type": "Thing",
          name: "Terminal chat client",
        },
        {
          "@type": "Thing",
          name: "Ollama",
        },
        {
          "@type": "Thing",
          name: "OpenAI-compatible API",
        },
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/lucinate-review",
      },
    },
    breadcrumbSchema: {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.promptquorum.com",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Power Local LLM",
          item: "https://www.promptquorum.com/power-local-llm",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "lucinate Review",
          item: "https://www.promptquorum.com/power-local-llm/lucinate-review",
        },
      ],
    },
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "lucinate-Rezension: KI-Chat-Client fürs Terminal, der kein Modell mitbringt",
    seoTitle: "lucinate-Rezension: Kein Modell dabei, Server nötig",
    intro: "lucinate ist ein kostenloser Terminal-Chat-Client (Apache-2.0) für macOS, Windows und Linux, der mit einem OpenClaw- oder Hermes-Agent-Gateway oder mit jedem OpenAI-kompatiblen Server wie Ollama spricht. Diese Rezension stützt sich auf die offizielle Website, die README und die Backend-Hinweise des Projekts sowie das Release v1.29.0, geprüft am 25. Dezember 2026; PromptQuorum hat lucinate weder installiert noch getestet.",
    metaDescription: "lucinate ist ein kostenloser Terminal-Chat-Client ohne eigenes Modell: Er verbindet sich mit OpenClaw, Hermes Agent oder Ollama. Einrichtung, Grenzen.",
    twitterDescription: "lucinate-Rezension: kostenloser Terminal-Chat-Client ohne eigenes Modell. Was Sie zuerst starten müssen, welche Funktionen welches Backend brauchen und was ungeprüft bleibt.",
    audience: "Terminal-Nutzer, die wissen möchten, was lucinate braucht, bevor es funktioniert, welche Funktionen von welchem Backend abhängen, was es standardmäßig sendet und welche Angaben die Quellen offenlassen.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lucinate Rezension",
    targetKeywords: [
      "lucinate rezension",
      "lucinate terminal chat client",
      "terminal ki chat ollama",
      "openclaw terminal client",
      "hermes agent terminal client",
      "openai kompatibler tui client",
      "lucinate installieren",
    ],
    leadAnswerBlock: "**lucinate (Version 1.29.0) ist ein kostenloser Terminal-Chat-Client, der kein eigenes KI-Modell mitbringt.** **Er verbindet sich mit einem OpenClaw- oder Hermes-Agent-Gateway oder einem OpenAI-kompatiblen Server wie Ollama; einer davon muss also zuerst laufen.**",
    quickAnswerTop: {
      de: {
        question: "Was muss laufen, bevor lucinate etwas tut?",
        answer: "Ein Backend: ein OpenClaw-Gateway, ein Hermes-Agent-Gateway oder ein beliebiger OpenAI-kompatibler Endpunkt wie Ollama, vLLM, LM Studio oder llamafile. lucinate liefert kein Modell mit, und die README kennzeichnet mehrere Funktionen als nur auf manchen Backends verfügbar.",
        bullets: [
          "Kostenlos unter Apache-2.0; Installation per Homebrew, Installationsskript, go install oder Quellcode.",
          "Befehle wie /think, Token-Statistiken und der Cron-Browser sind als nur für OpenClaw gekennzeichnet; Räume gibt es nur bei Hermes.",
          "Eine tägliche Update-Prüfung bei lucinate.ai ist standardmäßig aktiv; laut README gibt es keine Telemetrie.",
          "Das Präfix ! führt Shell-Befehle aus dem Chat auf Ihrem Rechner aus.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer",
      },
      {
        label: "Bevor Sie lucinate installieren",
        anchor: "before-you-install",
      },
      {
        label: "Was ist lucinate?",
        anchor: "what-is-lucinate",
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it",
      },
      {
        label: "Anforderungen",
        anchor: "requirements",
      },
      {
        label: "Von den Quellen bestätigte Funktionen",
        anchor: "key-features",
      },
      {
        label: "Datenfluss und Datenschutz",
        anchor: "privacy",
      },
      {
        label: "Für wen sich die App eignet",
        anchor: "who-should-use",
      },
      {
        label: "Was wir nicht überprüfen konnten",
        anchor: "who-should-not-use",
      },
      {
        label: "Wettbewerber und Alternativen",
        anchor: "vs-alternatives",
      },
      {
        label: "Häufig gestellte Fragen",
        anchor: "faq",
      },
      {
        label: "Fazit",
        anchor: "verdict",
      },
      {
        label: "Quellen",
        anchor: "sources",
      },
      {
        label: "Weiterführende Artikel",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "lucinate ist ein kostenloser Terminal-Chat-Client, der sich mit OpenClaw, Hermes Agent oder einem OpenAI-kompatiblen Server verbindet und kein eigenes KI-Modell mitbringt.",
          },
          {
            type: "plain-terms",
            text: "Sie installieren das Programm, fügen eine Verbindung zu einem Server hinzu, den Sie bereits betreiben, und chatten im Terminal mit dessen Agenten, mit gestreamten Antworten und Tastaturbefehlen.",
          },
        ],
        items: [
          "Pflege: Das neueste Release, Version 1.29.0, stammt vom 13. Dezember 2026, spätere Commits sind Abhängigkeits-Updates; eine Warnung vor einem verwaisten Projekt entfällt.",
          "Modell: keines enthalten; Verbindung zu OpenClaw, Hermes Agent oder OpenAI-kompatiblen Servern wie Ollama, vLLM, LM Studio und llamafile.",
          "Plattformen: macOS, Windows und Linux als Kommandozeilenprogramm.",
          "Lizenz: Apache-2.0.",
          "Hersteller: Website und Repository nennen weder Firma noch Adresse oder Land.",
        ],
        callouts: [
          {
            type: "note",
            text: "Diese Rezension stützt sich auf Website, README, Backend-Hinweise und Release-Seite von lucinate, geprüft am 25. Dezember 2026. PromptQuorum hat lucinate weder installiert noch ausgeführt oder gemessen; wie gut es mit einem Backend funktioniert, wird daher nicht bewertet.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie lucinate installieren",
        content: "**lucinate ist erst nützlich, wenn ein Backend läuft, und manche Befehle funktionieren nur bei einem Backend; richten Sie zuerst den Server ein und prüfen Sie, welche Funktionen Sie nutzen können.**",
        items: [
          "Was die Überschrift nicht sagt: Laut [Installationsseite](https://lucinate.ai/install) und [README](https://github.com/lucinate-ai/lucinate#readme) liefert lucinate kein Modell mit und verbindet sich mit einem Gateway oder Endpunkt, den Sie bereits betreiben.",
          "Bekannte Grenzen: /think, Token- und Kostenstatistiken und der Cron-Browser sind als nur für OpenClaw gekennzeichnet, Räume nur für Hermes, und die [Backend-Hinweise](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md) nennen /think auf OpenAI-kompatiblen Servern eine bekannte Lücke.",
          "Vorsicht: Das Präfix ! führt einen Shell-Befehl aus dem Chat auf Ihrem Rechner aus, !! auf dem Gateway-Host; die Installationsseite bietet Skripte, die in eine Shell geleitet werden (lesen Sie das Skript zuerst oder nutzen Sie Homebrew oder ein Release-Archiv), und eine Update-Prüfung bei lucinate.ai ist standardmäßig aktiv.",
          "Alternativen: [aichat](/de/power-local-llm/aichat-review), [apfel](/de/power-local-llm/apfel-review) oder [Fabric](/de/power-local-llm/fabric-review), weitere Terminal-Werkzeuge für KI-Chat und Prompts.",
          "Was diese Seite ergänzt: welche Funktionen welches Backend brauchen und was Sie zuerst starten müssen, an einer Stelle.",
        ],
        note: "Gelesen am 25. Dezember 2026; PromptQuorum hat lucinate weder installiert noch getestet.",
      },
      overview: {
        id: "what-is-lucinate",
        title: "Was ist lucinate?",
        content: [
          "**lucinate ist ein Terminal-Chat-Client: Er zeigt gestreamte Antworten mit Markdown, behält den Gesprächsverlauf und lässt Sie Agenten verwalten, alles per Tastatur.** Laut README unterstützt er drei Verbindungstypen: ein OpenClaw-Gateway über WebSocket, ein Hermes-Agent-Gateway und jeden OpenAI-kompatiblen Endpunkt `/v1/chat/completions`. Das Projekt wird auf [lucinate.ai](https://lucinate.ai) veröffentlicht, der Code liegt unter [lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate).",
          "Die README beschreibt es als „keine Dateimanager, keine Aufgabentafeln, keine Dashboards. Nur Chat.“ Über den reinen Chat hinaus nennt sie Nachrichten-Warteschlange, lokale Agenten-Skills aus `~/.agents/skills/`, gespeicherte mehrstufige Routinen, Tool-Call-Karten und einen Token-Zähler in der Kopfzeile bei OpenClaw sowie gehostete Gruppenchats namens Räume bei Hermes.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**lucinate wird über die Kommandozeile installiert, und die Release-Seite bietet Archive statt Installer.**",
        ],
        columns: ["Option", "Bezug"],
        rows: [
          {
            Option: "Homebrew (macOS, Linux)",
            Bezug: "`brew trust --formula lucinate-ai/tap/lucinate`, dann `brew install lucinate-ai/tap/lucinate`",
          },
          {
            Option: "Skript (macOS, Linux)",
            Bezug: "Ein curl-Befehl aus der README, der das Installationsskript in eine Shell leitet",
          },
          {
            Option: "Skript (Windows)",
            Bezug: "Ein PowerShell-Befehl aus der README, der das Installationsskript in PowerShell leitet",
          },
          {
            Option: "Go",
            Bezug: "`go install github.com/lucinate-ai/lucinate@latest` mit Go 1.26 oder neuer",
          },
          {
            Option: "Archive",
            Bezug: "tar.gz- und zip-Dateien auf der [Release-Seite v1.29.0](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0)",
          },
          {
            Option: "Preis",
            Bezug: "Kostenlos",
          },
          {
            Option: "Website",
            Bezug: "[lucinate.ai](https://lucinate.ai)",
          },
          {
            Option: "Quellcode",
            Bezug: "[github.com/lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate) (Apache-2.0)",
          },
        ],
        note: "Geprüfte Version: 1.29.0, laut GitHub-Release-Seite am 13. Dezember 2026 veröffentlicht; spätere Commits sind Abhängigkeits-Updates. Befehle wie in der README vom 25. Dezember 2026.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Anforderungen",
        content: [
          "**lucinate nennt keine eigene Hardwareanforderung; der Server, mit dem Sie sich verbinden, bestimmt, was Ihr Rechner braucht.**",
        ],
        columns: ["Punkt", "Angaben der Quellen"],
        rows: [
          {
            Punkt: "Betriebssystem",
            "Angaben der Quellen": "macOS, Windows, Linux (Kommandozeilenprogramm)",
          },
          {
            Punkt: "Backend",
            "Angaben der Quellen": "Ein OpenClaw-Gateway, ein Hermes-Agent-Gateway oder ein OpenAI-kompatibler Server wie Ollama, vLLM, LM Studio oder llamafile",
          },
          {
            Punkt: "Modell",
            "Angaben der Quellen": "Keines enthalten; das Backend liefert es",
          },
          {
            Punkt: "Go",
            "Angaben der Quellen": "Version 1.26 oder neuer, nur für go install oder den Bau aus dem Quellcode",
          },
          {
            Punkt: "Kopplung (OpenClaw)",
            "Angaben der Quellen": "Eine Geräte-Kopplung beim ersten Start, die Sie auf dem Gateway-Host mit dem Befehl openclaw bestätigen",
          },
          {
            Punkt: "Hermes-Gateway",
            "Angaben der Quellen": "Die Standardadresse in der README ist http://localhost:9119, und lucinate fragt beim Verbinden nach dem Gateway-Token",
          },
          {
            Punkt: "Internet",
            "Angaben der Quellen": "Nur für Cloud-Backends und die optionale tägliche Update-Prüfung",
          },
        ],
        note: "Die Quellen nennen für kein Backend Tempoangaben. Speicher- und Grafikbedarf hängen vom Modell Ihres Servers ab und wurden nicht geprüft.",
      },
      features: {
        id: "key-features",
        title: "Von den Quellen bestätigte Funktionen",
        content: [
          "**Alle Punkte unten stammen von der lucinate-Website oder der README; keiner wurde getestet.**",
        ],
        items: [
          "**Backends.** Gespeicherte Verbindungen zu OpenClaw, Hermes Agent oder OpenAI-kompatiblen Servern, umgeschaltet mit /connections.",
          "**Chat im Terminal.** Gestreamte Antworten, Markdown-Darstellung, Nachrichten-Warteschlange während einer Antwort, Scrollen mit der Maus und Kopieren beim Markieren.",
          "**Agenten und Skills.** Agenten lassen sich in der Oberfläche anlegen und löschen, und lokale Skills aus `~/.agents/skills/` werden als Slash-Befehle geladen.",
          "**Routinen.** Mehrstufige Prompt-Folgen speichern und mit /routine abspielen, manuell Schritt für Schritt oder automatisch nach jeder Antwort.",
          "**OpenClaw-Extras.** Tool-Call-Karten, Live-Token-Statistik, die Steuerung der Denktiefe mit /think und ein Browser für Cron-Jobs, alle als nur für OpenClaw gekennzeichnet.",
          "**Hermes-Räume.** Gehostete Gruppenchats mit zwei bis sechs Hermes-Profilen, vom Gateway auf drei Runden oder zehn Mitgliedsnachrichten begrenzt.",
          "**Skripting.** Die Unterbefehle `lucinate ask` und `lucinate rooms` gibt es für die Nutzung außerhalb der Oberfläche.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut README prüft lucinate einmal täglich auf Updates, indem es ein kleines Manifest von lucinate.ai abruft; das ist standardmäßig aktiv, und es gebe keine Telemetrie, nur eine einzelne Anfrage.** Die Einstellung in /settings oder die Variable LUCINATE_DISABLE_UPDATE_CHECK=1 schaltet die Prüfung ab.",
          "Bei OpenClaw speichert die Kopplung einen Geräte-Identitätsschlüssel und ein Token unter `~/.lucinate/identity`. Die Datenschutzseite auf lucinate.ai ist für iPhone-, iPad- und Mac-Apps geschrieben und wurde zuletzt am 27. Juni 2026 aktualisiert; ein solches App-Angebot haben wir nicht gefunden, und die Seite nennt weder Firma noch Land.",
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Herstellers, keine Prüfergebnisse. PromptQuorum hat weder den Netzwerkverkehr noch den Quellcode des Programms darauf untersucht; was ein verbundener Server oder ein Cloud-Modell mit Ihren Nachrichten macht, hängt vom jeweiligen Server ab.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen sich die App eignet",
        items: [
          "**Terminal-Nutzer, die bereits OpenClaw, Hermes Agent oder Ollama betreiben** und einen tastaturgesteuerten Chat-Client dafür möchten.",
          "**Wer einen Client für mehrere Backends will** und per gespeicherten Verbindungen wechselt.",
          "**Leser, die mit der Kommandozeile vertraut sind**, mit Homebrew oder einer Skriptinstallation und damit, zuerst zu lesen, was ein Skript tut.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Was wir nicht überprüfen konnten",
        items: [
          "**Wie gut es mit einem Backend funktioniert.** PromptQuorum hat es mit keinem verbunden, und die Quellen nennen keine Tempo- oder Qualitätszahlen.",
          "**Funktionen auf OpenAI-kompatiblen Servern.** /think ist dort eine bekannte Lücke, und mehrere Befehle gibt es nur für OpenClaw.",
          "**Angaben zu Netzwerk und Datenschutz.** Die Aussage „keine Telemetrie“ wurde weder mit dem Quellcode noch mit dem Netzwerkverkehr abgeglichen.",
          "**Angaben zum Hersteller.** Weder Firma noch Adresse oder Land sind genannt, und die Datenschutzseite betrifft Apps, die wir nicht finden konnten.",
          "**Sicherheit der Shell-Präfixe.** Was ! und !! auf Ihrem Rechner oder dem Gateway auslösen können, wurde nicht getestet.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: ["App", "Plattformen", "Preis / Lizenz", "Wichtigster Unterschied"],
        rows: [
          {
            App: "[aichat](/de/power-local-llm/aichat-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "KI-Chat im Terminal mit Unterstützung für mehrere lokale Backends",
          },
          {
            App: "[apfel](/de/power-local-llm/apfel-review)",
            Plattformen: "Nur Mac (macOS 26 oder neuer, Apple Silicon)",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Kommandozeilenwerkzeug und OpenAI-kompatibler lokaler Server für das Modell, das mit macOS ausgeliefert wird",
          },
          {
            App: "[Fabric](/de/power-local-llm/fabric-review)",
            Plattformen: "Windows, Mac, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Wiederverwendbare Bibliothek von Aufgaben-Prompts, die Sie mit einem Modell Ihrer Wahl ausführen",
          },
        ],
        note: "Vergleichen Sie aktuellen Preis, Lizenz und Plattformen vor der Wahl auf der Seite der jeweiligen App; keine davon wurde gegen lucinate getestet.",
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Enthält lucinate ein Sprachmodell?",
            a: "Nein. Laut Installationsseite und README verbindet es sich mit einem Gateway oder Endpunkt, den Sie bereits betreiben, etwa OpenClaw, Hermes Agent, Ollama, vLLM, LM Studio oder llamafile.",
          },
          {
            q: "Kann ich die Update-Prüfung abschalten?",
            a: "Ja. Laut README ist die tägliche Prüfung bei lucinate.ai standardmäßig aktiv und lässt sich in /settings oder mit LUCINATE_DISABLE_UPDATE_CHECK=1 abschalten.",
          },
          {
            q: "Was bewirkt das Präfix !?",
            a: "Es führt den Rest der Zeile als Shell-Befehl auf Ihrem eigenen Rechner aus; !! führt ihn auf dem Gateway-Host aus, wo laut README die Sicherheitsrichtlinie des Gateways bestimmt, was erlaubt ist.",
          },
          {
            q: "Funktioniert /think mit Ollama?",
            a: "Noch nicht. Die Backend-Hinweise nennen /think auf OpenAI-kompatiblen Servern eine bekannte Lücke, und die README kennzeichnet es als nur für OpenClaw.",
          },
          {
            q: "Wer stellt lucinate her, und wo melde ich Probleme?",
            a: "Website und Repository nennen keine Firma. Fehler und Ideen gehören in den [GitHub-Issue-Tracker](https://github.com/lucinate-ai/lucinate/issues).",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "lucinate ist ein kostenloser Terminal-Chat-Client unter Apache-2.0, der OpenClaw, Hermes Agent und OpenAI-kompatiblen Servern eine tastaturgesteuerte Oberfläche gibt, und seine README kennzeichnet, welche Funktionen zu welchem Backend gehören. Dem stehen gegenüber: Es bringt kein Modell mit, mehrere Befehle funktionieren nur bei einem Backend, die Installation erfolgt per Kommandozeile oder Skript, die tägliche Update-Prüfung ist standardmäßig aktiv, kein Hersteller ist genannt, und PromptQuorum hat keine seiner Angaben getestet. Es passt zu Terminal-Nutzern, die bereits einen der unterstützten Server betreiben; wer ein Programm ohne separaten Server will, sollte die Alternativen oben ansehen.",
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[lucinate-Website](https://lucinate.ai) — Produktbeschreibung und Installationsseite, geprüft am 25. Dezember 2026.",
          "[lucinate-README](https://github.com/lucinate-ai/lucinate#readme) — Backends, Befehle, Einstellungen und Lizenz, geprüft am 25. Dezember 2026.",
          "[Backend-Hinweise für OpenAI-kompatible Server](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md) — bekannte Lücken, geprüft am 25. Dezember 2026.",
          "[Datenschutzseite](https://lucinate.ai/privacy) — Geltungsbereich und Datum, geprüft am 25. Dezember 2026.",
          "[Release v1.29.0](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0) — Archive und Veröffentlichungsdatum, 13. Dezember 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[aichat-Rezension](/de/power-local-llm/aichat-review) — ein Terminal-KI-Chat-Werkzeug für mehrere lokale Backends.",
          "[apfel-Rezension](/de/power-local-llm/apfel-review) — ein Kommandozeilenwerkzeug und lokaler Server für das Modell auf dem Gerät unter macOS.",
          "[Fabric-Rezension](/de/power-local-llm/fabric-review) — eine wiederverwendbare Bibliothek von Aufgaben-Prompts fürs Terminal.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge.",
        ],
      },
    },
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "Reseña de lucinate: cliente de chat de IA para terminal que no trae modelo",
    seoTitle: "Reseña de lucinate: no trae modelo, configura uno antes",
    intro: "lucinate es un cliente de chat para terminal gratuito (Apache-2.0) para macOS, Windows y Linux que habla con una pasarela de OpenClaw o de Hermes Agent o con cualquier servidor compatible con OpenAI, como Ollama. Esta reseña se basa en el sitio oficial, el README y las notas de backend del proyecto y la versión v1.29.0, revisados el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado lucinate.",
    metaDescription: "lucinate es un cliente de chat para terminal gratuito sin modelo propio: se conecta a OpenClaw, Hermes Agent u Ollama. Configuración y límites.",
    twitterDescription: "Reseña de lucinate: cliente de chat para terminal gratuito sin modelo propio. Qué debes ejecutar antes, qué funciones exigen cada backend y qué no está verificado.",
    audience: "Usuarios de terminal que quieren saber qué necesita lucinate para funcionar, qué funciones dependen de cada backend, qué envía por defecto y qué afirmaciones las fuentes dejan sin confirmar.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "reseña lucinate",
    targetKeywords: [
      "reseña lucinate",
      "lucinate cliente de chat terminal",
      "chat de ia en terminal ollama",
      "cliente terminal openclaw",
      "cliente terminal hermes agent",
      "cliente tui compatible con openai",
      "instalar lucinate",
    ],
    leadAnswerBlock: "**lucinate (versión 1.29.0) es un cliente de chat para terminal gratuito que no trae ningún modelo de IA propio.** **Se conecta a una pasarela de OpenClaw o de Hermes Agent o a un servidor compatible con OpenAI como Ollama, así que uno de ellos debe estar en marcha antes.**",
    quickAnswerTop: {
      es: {
        question: "¿Qué debo tener en marcha antes de que lucinate haga algo?",
        answer: "Un backend: una pasarela de OpenClaw, una pasarela de Hermes Agent o cualquier punto de acceso compatible con OpenAI como Ollama, vLLM, LM Studio o llamafile. lucinate no incluye ningún modelo y el README marca varias funciones como disponibles solo en algunos backends.",
        bullets: [
          "Gratis con licencia Apache-2.0; se instala con Homebrew, un script de instalación, go install o desde el código fuente.",
          "Comandos como /think, las estadísticas de tokens y el navegador de cron están marcados como solo OpenClaw; las salas son solo de Hermes.",
          "Una comprobación diaria de actualizaciones en lucinate.ai está activada por defecto; el README dice que no hay telemetría.",
          "El prefijo ! ejecuta comandos de shell en tu equipo desde el chat.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Respuesta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar lucinate",
        anchor: "before-you-install",
      },
      {
        label: "¿Qué es lucinate?",
        anchor: "what-is-lucinate",
      },
      {
        label: "Cómo obtenerlo",
        anchor: "get-it",
      },
      {
        label: "Requisitos",
        anchor: "requirements",
      },
      {
        label: "Funciones confirmadas por las fuentes",
        anchor: "key-features",
      },
      {
        label: "Flujo de datos y privacidad",
        anchor: "privacy",
      },
      {
        label: "Para quién es",
        anchor: "who-should-use",
      },
      {
        label: "Lo que no pudimos verificar",
        anchor: "who-should-not-use",
      },
      {
        label: "Competidores y alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq",
      },
      {
        label: "Veredicto",
        anchor: "verdict",
      },
      {
        label: "Fuentes",
        anchor: "sources",
      },
      {
        label: "Lecturas relacionadas",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "lucinate es un cliente de chat para terminal gratuito que se conecta a OpenClaw, Hermes Agent o cualquier servidor compatible con OpenAI y no trae ningún modelo de IA propio.",
          },
          {
            type: "plain-terms",
            text: "Instalas el programa, añades una conexión a un servidor que ya tienes en marcha y chateas con sus agentes desde el terminal, con respuestas en streaming y comandos de teclado.",
          },
        ],
        items: [
          "Mantenimiento: la última versión, la 1.29.0, es del 13 de diciembre de 2026 y los commits posteriores son actualizaciones de dependencias, por lo que no hay aviso de proyecto abandonado.",
          "Modelo: ninguno incluido; se conecta a OpenClaw, Hermes Agent o servidores compatibles con OpenAI como Ollama, vLLM, LM Studio y llamafile.",
          "Plataformas: macOS, Windows y Linux, como programa de línea de comandos.",
          "Licencia: Apache-2.0.",
          "Creador: el sitio y el repositorio no nombran empresa, dirección ni país.",
        ],
        callouts: [
          {
            type: "note",
            text: "Esta reseña se basa en el sitio, el README, las notas de backend y la página de la versión de lucinate, revisados el 25 de diciembre de 2026. PromptQuorum no ha instalado, ejecutado ni medido lucinate, por lo que no se evalúa lo bien que funciona con ningún backend.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar lucinate",
        content: "**lucinate no sirve de nada hasta que hay un backend en marcha, y algunos comandos solo funcionan con uno; configura primero el servidor y comprueba qué funciones puedes usar.**",
        items: [
          "Lo que el titular no dice: según la [página de instalación](https://lucinate.ai/install) y el [README](https://github.com/lucinate-ai/lucinate#readme), lucinate no incluye modelo y se conecta a una pasarela o un punto de acceso que ya ejecutas.",
          "Límites conocidos: /think, las estadísticas de tokens y costes y el navegador de cron están marcados como solo OpenClaw, las salas como solo Hermes, y las [notas de backend](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md) citan /think como una carencia conocida en servidores compatibles con OpenAI.",
          "Ten cuidado: el prefijo ! ejecuta un comando de shell en tu equipo desde el chat y !! lo ejecuta en el host de la pasarela; la página de instalación ofrece scripts que se envían a una shell (lee antes el script o usa Homebrew o un archivo de la versión), y una comprobación de actualizaciones en lucinate.ai está activada por defecto.",
          "Alternativas: [aichat](/es/power-local-llm/aichat-review), [apfel](/es/power-local-llm/apfel-review) o [Fabric](/es/power-local-llm/fabric-review), otras herramientas de terminal para chat de IA y prompts.",
          "Qué añade esta página: qué funciones exigen cada backend y qué debes ejecutar antes, en un solo lugar.",
        ],
        note: "Leído el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado lucinate.",
      },
      overview: {
        id: "what-is-lucinate",
        title: "¿Qué es lucinate?",
        content: [
          "**lucinate es un cliente de chat para terminal: muestra respuestas en streaming con markdown, conserva el historial de conversaciones y permite gestionar agentes, todo con el teclado.** Según el README admite tres tipos de conexión: una pasarela de OpenClaw por WebSocket, una pasarela de Hermes Agent y cualquier punto de acceso `/v1/chat/completions` compatible con OpenAI. El proyecto se publica en [lucinate.ai](https://lucinate.ai), con el código en [lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate).",
          "El README lo describe como «sin explorador de archivos, sin tableros de tareas, sin paneles. Solo chat». Más allá del chat sencillo, cita cola de mensajes, habilidades locales de agente desde `~/.agents/skills/`, rutinas guardadas de varios pasos, tarjetas de llamadas a herramientas y un contador de tokens en la cabecera en OpenClaw, y chats grupales alojados llamados salas en Hermes.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Cómo obtenerlo",
        content: [
          "**lucinate se instala desde la línea de comandos y la página de la versión ofrece archivos comprimidos en lugar de instaladores.**",
        ],
        columns: ["Opción", "Cómo obtenerlo"],
        rows: [
          {
            "Opción": "Homebrew (macOS, Linux)",
            "Cómo obtenerlo": "`brew trust --formula lucinate-ai/tap/lucinate` y luego `brew install lucinate-ai/tap/lucinate`",
          },
          {
            "Opción": "Script (macOS, Linux)",
            "Cómo obtenerlo": "Un comando curl del README que envía el script de instalación a una shell",
          },
          {
            "Opción": "Script (Windows)",
            "Cómo obtenerlo": "Un comando de PowerShell del README que envía el script de instalación a PowerShell",
          },
          {
            "Opción": "Go",
            "Cómo obtenerlo": "`go install github.com/lucinate-ai/lucinate@latest` con Go 1.26 o posterior",
          },
          {
            "Opción": "Archivos",
            "Cómo obtenerlo": "Archivos tar.gz y zip en la [página de la versión v1.29.0](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0)",
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis",
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[lucinate.ai](https://lucinate.ai)",
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate) (Apache-2.0)",
          },
        ],
        note: "Versión revisada: 1.29.0, publicada el 13 de diciembre de 2026 según la página de versiones de GitHub; los commits posteriores son actualizaciones de dependencias. Los comandos son los del README del 25 de diciembre de 2026.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**lucinate no indica requisitos de hardware propios; el servidor al que te conectes fija lo que necesita tu equipo.**",
        ],
        columns: ["Elemento", "Lo que dicen las fuentes"],
        rows: [
          {
            Elemento: "Sistema operativo",
            "Lo que dicen las fuentes": "macOS, Windows, Linux (programa de línea de comandos)",
          },
          {
            Elemento: "Backend",
            "Lo que dicen las fuentes": "Una pasarela de OpenClaw, una pasarela de Hermes Agent o un servidor compatible con OpenAI como Ollama, vLLM, LM Studio o llamafile",
          },
          {
            Elemento: "Modelo",
            "Lo que dicen las fuentes": "Ninguno incluido; lo proporciona el backend",
          },
          {
            Elemento: "Go",
            "Lo que dicen las fuentes": "Versión 1.26 o posterior, solo para go install o para compilar desde el código fuente",
          },
          {
            Elemento: "Emparejamiento (OpenClaw)",
            "Lo que dicen las fuentes": "Un emparejamiento de dispositivo en el primer uso que apruebas en el host de la pasarela con el comando openclaw",
          },
          {
            Elemento: "Pasarela de Hermes",
            "Lo que dicen las fuentes": "La dirección por defecto en el README es http://localhost:9119 y lucinate pide el token de la pasarela al conectar",
          },
          {
            Elemento: "Internet",
            "Lo que dicen las fuentes": "Solo para backends en la nube y la comprobación diaria opcional de actualizaciones",
          },
        ],
        note: "Las fuentes no dan cifras de velocidad de ningún backend. Las necesidades de memoria y gráficos dependen del modelo que ejecute tu servidor y no se comprobaron.",
      },
      features: {
        id: "key-features",
        title: "Funciones confirmadas por las fuentes",
        content: [
          "**Todo lo siguiente procede del sitio de lucinate o del README; nada se ha probado.**",
        ],
        items: [
          "**Backends.** Conexiones guardadas a OpenClaw, Hermes Agent o servidores compatibles con OpenAI, que se cambian con /connections.",
          "**Chat en el terminal.** Respuestas en streaming, renderizado de markdown, cola de mensajes mientras llega una respuesta, desplazamiento con el ratón y copia al seleccionar.",
          "**Agentes y habilidades.** Crear y borrar agentes desde la interfaz y cargar habilidades locales desde `~/.agents/skills/` como comandos con barra.",
          "**Rutinas.** Guardar secuencias de prompts de varios pasos y reproducirlas con /routine, paso a paso o avanzando tras cada respuesta.",
          "**Extras de OpenClaw.** Tarjetas de llamadas a herramientas, estadísticas de tokens en vivo, el control del nivel de razonamiento con /think y un navegador de tareas cron, todo marcado como solo OpenClaw.",
          "**Salas de Hermes.** Chats grupales alojados con de dos a seis perfiles de Hermes, limitados por la pasarela a tres rondas o diez mensajes de miembros.",
          "**Automatización.** Existen los subcomandos `lucinate ask` y `lucinate rooms` para usarlos fuera de la interfaz.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El README dice que lucinate comprueba las actualizaciones una vez al día descargando un pequeño manifiesto de lucinate.ai, que esto está activado por defecto y que no hay telemetría, solo una única petición.** El ajuste en /settings o la variable LUCINATE_DISABLE_UPDATE_CHECK=1 desactiva la comprobación.",
          "En OpenClaw, el emparejamiento guarda una clave de identidad del dispositivo y un token en `~/.lucinate/identity`. La página de privacidad de lucinate.ai está escrita para apps de iPhone, iPad y Mac y se actualizó por última vez el 27 de junio de 2026; no encontramos ninguna ficha de esas apps, y la página no nombra empresa ni país.",
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del creador, no resultados de una auditoría. PromptQuorum no ha inspeccionado el tráfico de red ni el código fuente del programa para comprobarlas, y lo que haga con tus mensajes un servidor conectado o un modelo en la nube depende de ese servidor.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Usuarios de terminal que ya ejecutan OpenClaw, Hermes Agent u Ollama** y quieren un cliente de chat controlado con el teclado.",
          "**Quienes quieren un solo cliente para varios backends** y cambian entre ellos con conexiones guardadas.",
          "**Lectores cómodos con la línea de comandos**, con Homebrew o un script de instalación y con leer antes lo que hace un script.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Lo que no pudimos verificar",
        items: [
          "**Lo bien que funciona con cualquier backend.** PromptQuorum no lo conectó a ninguno y las fuentes no dan cifras de velocidad ni calidad.",
          "**Funciones en servidores compatibles con OpenAI.** /think es una carencia conocida allí y varios comandos son solo de OpenClaw.",
          "**Declaraciones de red y privacidad.** La afirmación de que no hay telemetría no se contrastó con el código fuente ni con el tráfico de red.",
          "**Datos del creador.** No se nombra empresa, dirección ni país, y la página de privacidad se refiere a apps que no pudimos encontrar.",
          "**Seguridad de los prefijos de shell.** No se probó lo que ! y !! pueden hacer en tu equipo o en la pasarela.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: ["App", "Plataformas", "Precio / licencia", "Diferencia clave"],
        rows: [
          {
            App: "[aichat](/es/power-local-llm/aichat-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Chat de IA en terminal compatible con varios backends locales",
          },
          {
            App: "[apfel](/es/power-local-llm/apfel-review)",
            Plataformas: "Solo Mac (macOS 26 o posterior, Apple Silicon)",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Herramienta de línea de comandos y servidor local compatible con OpenAI para el modelo integrado en macOS",
          },
          {
            App: "[Fabric](/es/power-local-llm/fabric-review)",
            Plataformas: "Windows, Mac, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Biblioteca reutilizable de prompts de tareas que ejecutas con el modelo que elijas",
          },
        ],
        note: "Compara el precio, la licencia y las plataformas actuales en la página de cada app antes de elegir; ninguna se probó frente a lucinate.",
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Incluye lucinate un modelo de lenguaje?",
            a: "No. Según la página de instalación y el README, se conecta a una pasarela o un punto de acceso que ya ejecutas, como OpenClaw, Hermes Agent, Ollama, vLLM, LM Studio o llamafile.",
          },
          {
            q: "¿Puedo desactivar la comprobación de actualizaciones?",
            a: "Sí. El README dice que la comprobación diaria a lucinate.ai está activada por defecto y se puede desactivar en /settings o con LUCINATE_DISABLE_UPDATE_CHECK=1.",
          },
          {
            q: "¿Qué hace el prefijo !?",
            a: "Ejecuta el resto de la línea como comando de shell en tu propio equipo; !! lo ejecuta en el host de la pasarela, donde según el README la política de seguridad de la pasarela decide qué se permite.",
          },
          {
            q: "¿Funciona /think con Ollama?",
            a: "Todavía no. Las notas de backend citan /think en servidores compatibles con OpenAI como una carencia conocida y el README lo marca como solo OpenClaw.",
          },
          {
            q: "¿Quién hace lucinate y dónde informo de problemas?",
            a: "El sitio y el repositorio no nombran ninguna empresa. Los errores y las ideas van al [rastreador de incidencias de GitHub](https://github.com/lucinate-ai/lucinate/issues).",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "lucinate es un cliente de chat para terminal gratuito con licencia Apache-2.0 que da una interfaz controlada con el teclado a OpenClaw, Hermes Agent y servidores compatibles con OpenAI, y su README marca qué funciones pertenecen a cada backend. En contra: no trae modelo, varios comandos solo funcionan con un backend, la instalación es por línea de comandos o script, la comprobación diaria de actualizaciones está activada por defecto, no se nombra a ningún creador y PromptQuorum no probó ninguna de sus afirmaciones. Encaja con usuarios de terminal que ya ejecutan uno de los servidores compatibles; quien quiera un programa que funcione sin un servidor aparte debería mirar antes las alternativas anteriores.",
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Sitio web de lucinate](https://lucinate.ai) — descripción del producto y página de instalación, revisados el 25 de diciembre de 2026.",
          "[README de lucinate](https://github.com/lucinate-ai/lucinate#readme) — backends, comandos, ajustes y licencia, revisado el 25 de diciembre de 2026.",
          "[Notas de backend para servidores compatibles con OpenAI](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md) — carencias conocidas, revisadas el 25 de diciembre de 2026.",
          "[Página de privacidad](https://lucinate.ai/privacy) — alcance y fecha, revisada el 25 de diciembre de 2026.",
          "[Versión v1.29.0](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0) — archivos y fecha de publicación, 13 de diciembre de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de aichat](/es/power-local-llm/aichat-review) — una herramienta de chat de IA en terminal para varios backends locales.",
          "[Reseña de apfel](/es/power-local-llm/apfel-review) — una herramienta de línea de comandos y servidor local para el modelo integrado en macOS.",
          "[Reseña de Fabric](/es/power-local-llm/fabric-review) — una biblioteca reutilizable de prompts de tareas para el terminal.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local.",
        ],
      },
    },
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "Avis sur lucinate : client de chat IA en terminal qui n'apporte aucun modèle",
    seoTitle: "Avis sur lucinate : aucun modèle fourni, serveur requis",
    intro: "lucinate est un client de chat pour terminal gratuit (Apache-2.0) pour macOS, Windows et Linux, qui dialogue avec une passerelle OpenClaw ou Hermes Agent ou avec tout serveur compatible OpenAI comme Ollama. Cet avis s'appuie sur le site officiel, le README et les notes de backend du projet ainsi que sur la version v1.29.0, consultés le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé lucinate.",
    metaDescription: "lucinate est un client de chat gratuit pour terminal sans modèle propre : il se connecte à OpenClaw, Hermes Agent ou Ollama. Mise en place et limites.",
    twitterDescription: "Avis sur lucinate : client de chat gratuit pour terminal sans modèle propre. Ce qu'il faut lancer d'abord, quelles fonctions exigent quel backend et ce qui n'est pas vérifié.",
    audience: "Utilisateurs de terminal qui veulent savoir ce dont lucinate a besoin pour fonctionner, quelles fonctions dépendent de quel backend, ce qu'il envoie par défaut et quelles affirmations les sources laissent non confirmées.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis lucinate",
    targetKeywords: [
      "avis lucinate",
      "lucinate client de chat terminal",
      "chat ia terminal ollama",
      "client terminal openclaw",
      "client terminal hermes agent",
      "client tui compatible openai",
      "installer lucinate",
    ],
    leadAnswerBlock: "**lucinate (version 1.29.0) est un client de chat gratuit pour terminal qui n'apporte aucun modèle d'IA propre.** **Il se connecte à une passerelle OpenClaw ou Hermes Agent ou à un serveur compatible OpenAI comme Ollama ; l'un d'eux doit donc déjà tourner.**",
    quickAnswerTop: {
      fr: {
        question: "Que faut-il lancer avant que lucinate serve à quelque chose ?",
        answer: "Un backend : une passerelle OpenClaw, une passerelle Hermes Agent ou tout point d'accès compatible OpenAI comme Ollama, vLLM, LM Studio ou llamafile. lucinate n'inclut aucun modèle et le README signale plusieurs fonctions comme réservées à certains backends.",
        bullets: [
          "Gratuit sous Apache-2.0 ; installation par Homebrew, script d'installation, go install ou code source.",
          "Des commandes comme /think, les statistiques de jetons et le navigateur cron sont marquées OpenClaw uniquement ; les salons sont propres à Hermes.",
          "Une vérification quotidienne des mises à jour auprès de lucinate.ai est activée par défaut ; le README indique qu'il n'y a pas de télémétrie.",
          "Le préfixe ! exécute des commandes shell sur votre machine depuis le chat.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Réponse rapide",
        anchor: "quick-answer",
      },
      {
        label: "Avant d’installer lucinate",
        anchor: "before-you-install",
      },
      {
        label: "Qu'est-ce que lucinate ?",
        anchor: "what-is-lucinate",
      },
      {
        label: "Où l'obtenir",
        anchor: "get-it",
      },
      {
        label: "Prérequis",
        anchor: "requirements",
      },
      {
        label: "Fonctions confirmées par les sources",
        anchor: "key-features",
      },
      {
        label: "Flux de données et confidentialité",
        anchor: "privacy",
      },
      {
        label: "À qui s'adresse-t-il",
        anchor: "who-should-use",
      },
      {
        label: "Ce que nous n'avons pas pu vérifier",
        anchor: "who-should-not-use",
      },
      {
        label: "Concurrents et alternatives",
        anchor: "vs-alternatives",
      },
      {
        label: "Questions fréquentes",
        anchor: "faq",
      },
      {
        label: "Verdict",
        anchor: "verdict",
      },
      {
        label: "Sources",
        anchor: "sources",
      },
      {
        label: "Lectures associées",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "lucinate est un client de chat gratuit pour terminal qui se connecte à OpenClaw, Hermes Agent ou à tout serveur compatible OpenAI et n'apporte aucun modèle d'IA propre.",
          },
          {
            type: "plain-terms",
            text: "Vous installez le programme, ajoutez une connexion vers un serveur que vous faites déjà tourner et discutez avec ses agents depuis le terminal, avec des réponses en flux continu et des commandes au clavier.",
          },
        ],
        items: [
          "Maintenance : la dernière version, la 1.29.0, date du 13 décembre 2026 et les commits suivants sont des mises à jour de dépendances ; aucun avertissement de projet à l'abandon ne s'applique.",
          "Modèle : aucun inclus ; connexion à OpenClaw, Hermes Agent ou des serveurs compatibles OpenAI comme Ollama, vLLM, LM Studio et llamafile.",
          "Plateformes : macOS, Windows et Linux, en programme en ligne de commande.",
          "Licence : Apache-2.0.",
          "Auteur : le site et le dépôt ne nomment ni entreprise, ni adresse, ni pays.",
        ],
        callouts: [
          {
            type: "note",
            text: "Cet avis s'appuie sur le site, le README, les notes de backend et la page de version de lucinate, consultés le 25 décembre 2026. PromptQuorum n'a ni installé, ni exécuté, ni mesuré lucinate ; son bon fonctionnement avec un backend n'est donc pas évalué.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer lucinate",
        content: "**lucinate ne sert à rien tant qu'un backend ne tourne pas, et certaines commandes ne fonctionnent que sur un seul ; mettez d'abord le serveur en place et vérifiez quelles fonctions vous pouvez utiliser.**",
        items: [
          "Ce que le titre ne dit pas : d'après la [page d'installation](https://lucinate.ai/install) et le [README](https://github.com/lucinate-ai/lucinate#readme), lucinate n'inclut aucun modèle et se connecte à une passerelle ou un point d'accès que vous faites déjà tourner.",
          "Limites connues : /think, les statistiques de jetons et de coûts et le navigateur cron sont marqués OpenClaw uniquement, les salons Hermes uniquement, et les [notes de backend](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md) citent /think comme une lacune connue sur les serveurs compatibles OpenAI.",
          "Soyez prudent : le préfixe ! exécute une commande shell sur votre machine depuis le chat et !! l'exécute sur l'hôte de la passerelle ; la page d'installation propose des scripts à rediriger vers un shell (lisez d'abord le script, ou utilisez Homebrew ou une archive de version), et une vérification de mise à jour auprès de lucinate.ai est activée par défaut.",
          "Alternatives : [aichat](/fr/power-local-llm/aichat-review), [apfel](/fr/power-local-llm/apfel-review) ou [Fabric](/fr/power-local-llm/fabric-review), d'autres outils de terminal pour le chat IA et les prompts.",
          "Ce que cette page ajoute : quelles fonctions exigent quel backend et ce qu'il faut lancer d'abord, au même endroit.",
        ],
        note: "Lu le 25 décembre 2026 ; PromptQuorum n'a ni installé ni testé lucinate.",
      },
      overview: {
        id: "what-is-lucinate",
        title: "Qu'est-ce que lucinate ?",
        content: [
          "**lucinate est un client de chat pour terminal : il affiche des réponses en flux continu avec markdown, garde l'historique des conversations et permet de gérer des agents, le tout au clavier.** D'après le README, il prend en charge trois types de connexion : une passerelle OpenClaw par WebSocket, une passerelle Hermes Agent et tout point d'accès `/v1/chat/completions` compatible OpenAI. Le projet est publié sur [lucinate.ai](https://lucinate.ai), le code se trouvant sur [lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate).",
          "Le README le décrit ainsi : « pas de gestionnaire de fichiers, pas de tableaux de tâches, pas de tableaux de bord. Juste du chat. » Au-delà du chat simple, il cite la file de messages, des compétences d'agent locales depuis `~/.agents/skills/`, des routines enregistrées en plusieurs étapes, des cartes d'appel d'outils et un compteur de jetons dans l'en-tête sur OpenClaw, et des discussions de groupe hébergées appelées salons sur Hermes.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Où l'obtenir",
        content: [
          "**lucinate s'installe en ligne de commande, et la page de version propose des archives plutôt que des installateurs.**",
        ],
        columns: ["Option", "Comment l'obtenir"],
        rows: [
          {
            Option: "Homebrew (macOS, Linux)",
            "Comment l'obtenir": "`brew trust --formula lucinate-ai/tap/lucinate`, puis `brew install lucinate-ai/tap/lucinate`",
          },
          {
            Option: "Script (macOS, Linux)",
            "Comment l'obtenir": "Une commande curl du README qui redirige le script d'installation vers un shell",
          },
          {
            Option: "Script (Windows)",
            "Comment l'obtenir": "Une commande PowerShell du README qui redirige le script d'installation vers PowerShell",
          },
          {
            Option: "Go",
            "Comment l'obtenir": "`go install github.com/lucinate-ai/lucinate@latest` avec Go 1.26 ou plus récent",
          },
          {
            Option: "Archives",
            "Comment l'obtenir": "Fichiers tar.gz et zip sur la [page de la version v1.29.0](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0)",
          },
          {
            Option: "Prix",
            "Comment l'obtenir": "Gratuit",
          },
          {
            Option: "Site web",
            "Comment l'obtenir": "[lucinate.ai](https://lucinate.ai)",
          },
          {
            Option: "Code source",
            "Comment l'obtenir": "[github.com/lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate) (Apache-2.0)",
          },
        ],
        note: "Version examinée : 1.29.0, publiée le 13 décembre 2026 selon la page de version GitHub ; les commits suivants sont des mises à jour de dépendances. Les commandes sont celles du README au 25 décembre 2026.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Prérequis",
        content: [
          "**lucinate n'indique aucune exigence matérielle propre ; le serveur auquel vous vous connectez fixe ce dont votre machine a besoin.**",
        ],
        columns: ["Élément", "Ce que disent les sources"],
        rows: [
          {
            "Élément": "Système d'exploitation",
            "Ce que disent les sources": "macOS, Windows, Linux (programme en ligne de commande)",
          },
          {
            "Élément": "Backend",
            "Ce que disent les sources": "Une passerelle OpenClaw, une passerelle Hermes Agent ou un serveur compatible OpenAI comme Ollama, vLLM, LM Studio ou llamafile",
          },
          {
            "Élément": "Modèle",
            "Ce que disent les sources": "Aucun inclus ; le backend le fournit",
          },
          {
            "Élément": "Go",
            "Ce que disent les sources": "Version 1.26 ou plus récente, uniquement pour go install ou la compilation depuis le code source",
          },
          {
            "Élément": "Appairage (OpenClaw)",
            "Ce que disent les sources": "Un appairage de l'appareil au premier lancement que vous approuvez sur l'hôte de la passerelle avec la commande openclaw",
          },
          {
            "Élément": "Passerelle Hermes",
            "Ce que disent les sources": "L'adresse par défaut du README est http://localhost:9119 et lucinate demande le jeton de la passerelle à la connexion",
          },
          {
            "Élément": "Internet",
            "Ce que disent les sources": "Seulement pour les backends cloud et la vérification quotidienne facultative des mises à jour",
          },
        ],
        note: "Les sources ne donnent aucun chiffre de vitesse pour un backend. Les besoins en mémoire et en graphisme dépendent du modèle que fait tourner votre serveur et n'ont pas été vérifiés.",
      },
      features: {
        id: "key-features",
        title: "Fonctions confirmées par les sources",
        content: [
          "**Tout ce qui suit provient du site de lucinate ou du README ; rien n'a été testé.**",
        ],
        items: [
          "**Backends.** Connexions enregistrées vers OpenClaw, Hermes Agent ou des serveurs compatibles OpenAI, changées avec /connections.",
          "**Chat dans le terminal.** Réponses en flux continu, rendu markdown, file de messages pendant qu'une réponse arrive, défilement à la souris et copie à la sélection.",
          "**Agents et compétences.** Créer et supprimer des agents depuis l'interface et charger des compétences locales depuis `~/.agents/skills/` comme commandes à barre oblique.",
          "**Routines.** Enregistrer des séquences de prompts en plusieurs étapes et les rejouer avec /routine, pas à pas ou en avançant après chaque réponse.",
          "**Extras OpenClaw.** Cartes d'appel d'outils, statistiques de jetons en direct, réglage du niveau de réflexion avec /think et navigateur de tâches cron, tous marqués OpenClaw uniquement.",
          "**Salons Hermes.** Discussions de groupe hébergées avec deux à six profils Hermes, limitées par la passerelle à trois tours ou dix messages de membres.",
          "**Scripts.** Les sous-commandes `lucinate ask` et `lucinate rooms` existent pour un usage hors de l'interface.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Le README indique que lucinate vérifie les mises à jour une fois par jour en récupérant un petit manifeste sur lucinate.ai, que c'est activé par défaut et qu'il n'y a pas de télémétrie, juste une seule requête.** Le réglage dans /settings ou la variable LUCINATE_DISABLE_UPDATE_CHECK=1 désactive la vérification.",
          "Pour OpenClaw, l'appairage enregistre une clé d'identité de l'appareil et un jeton sous `~/.lucinate/identity`. La page de confidentialité de lucinate.ai est rédigée pour des applis iPhone, iPad et Mac et a été mise à jour pour la dernière fois le 27 juin 2026 ; nous n'avons trouvé aucune fiche de telles applis, et la page ne nomme ni entreprise ni pays.",
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont des déclarations de l'auteur, pas des résultats d'audit. PromptQuorum n'a examiné ni le trafic réseau ni le code source du programme pour les vérifier, et ce qu'un serveur connecté ou un modèle cloud fait de vos messages dépend de ce serveur.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui s'adresse-t-il",
        items: [
          "**Utilisateurs de terminal qui font déjà tourner OpenClaw, Hermes Agent ou Ollama** et veulent un client de chat piloté au clavier.",
          "**Ceux qui veulent un seul client pour plusieurs backends** et changent avec des connexions enregistrées.",
          "**Lecteurs à l'aise avec la ligne de commande**, avec Homebrew ou une installation par script et avec la lecture préalable de ce que fait un script.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Ce que nous n'avons pas pu vérifier",
        items: [
          "**Son bon fonctionnement avec un backend.** PromptQuorum ne l'a connecté à aucun et les sources ne donnent aucun chiffre de vitesse ou de qualité.",
          "**Fonctions sur les serveurs compatibles OpenAI.** /think y est une lacune connue et plusieurs commandes sont propres à OpenClaw.",
          "**Déclarations sur le réseau et la confidentialité.** L'absence de télémétrie n'a pas été vérifiée par rapport au code source ni au trafic réseau.",
          "**Informations sur l'auteur.** Ni entreprise, ni adresse, ni pays ne sont nommés, et la page de confidentialité vise des applis introuvables.",
          "**Sûreté des préfixes shell.** Ce que ! et !! peuvent faire sur votre machine ou la passerelle n'a pas été testé.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: ["Application", "Plateformes", "Prix / licence", "Différence principale"],
        rows: [
          {
            Application: "[aichat](/fr/power-local-llm/aichat-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Chat IA en terminal prenant en charge plusieurs backends locaux",
          },
          {
            Application: "[apfel](/fr/power-local-llm/apfel-review)",
            Plateformes: "Mac uniquement (macOS 26 ou plus récent, Apple Silicon)",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Outil en ligne de commande et serveur local compatible OpenAI pour le modèle intégré à macOS",
          },
          {
            Application: "[Fabric](/fr/power-local-llm/fabric-review)",
            Plateformes: "Windows, Mac, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Bibliothèque réutilisable de prompts de tâches que vous exécutez avec le modèle de votre choix",
          },
        ],
        note: "Comparez le prix, la licence et les plateformes actuels sur la page de chaque appli avant de choisir ; aucune n'a été testée face à lucinate.",
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "lucinate inclut-il un modèle de langage ?",
            a: "Non. D'après la page d'installation et le README, il se connecte à une passerelle ou un point d'accès que vous faites déjà tourner, comme OpenClaw, Hermes Agent, Ollama, vLLM, LM Studio ou llamafile.",
          },
          {
            q: "Puis-je désactiver la vérification des mises à jour ?",
            a: "Oui. Le README indique que la vérification quotidienne auprès de lucinate.ai est activée par défaut et peut être désactivée dans /settings ou avec LUCINATE_DISABLE_UPDATE_CHECK=1.",
          },
          {
            q: "Que fait le préfixe ! ?",
            a: "Il exécute le reste de la ligne comme commande shell sur votre propre machine ; !! l'exécute sur l'hôte de la passerelle, où, selon le README, la politique de sécurité de la passerelle décide de ce qui est autorisé.",
          },
          {
            q: "/think fonctionne-t-il avec Ollama ?",
            a: "Pas encore. Les notes de backend citent /think sur les serveurs compatibles OpenAI comme une lacune connue et le README le marque OpenClaw uniquement.",
          },
          {
            q: "Qui fait lucinate et où signaler les problèmes ?",
            a: "Le site et le dépôt ne nomment aucune entreprise. Les bogues et idées vont au [suivi des tickets GitHub](https://github.com/lucinate-ai/lucinate/issues).",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "lucinate est un client de chat gratuit pour terminal sous Apache-2.0 qui donne une interface pilotée au clavier à OpenClaw, Hermes Agent et aux serveurs compatibles OpenAI, et son README indique quelles fonctions relèvent de quel backend. En face : il n'apporte aucun modèle, plusieurs commandes ne fonctionnent que sur un backend, l'installation se fait en ligne de commande ou par script, la vérification quotidienne des mises à jour est activée par défaut, aucun auteur n'est nommé et PromptQuorum n'a testé aucune de ses affirmations. Il convient aux utilisateurs de terminal qui font déjà tourner l'un des serveurs pris en charge ; qui veut un programme fonctionnant sans serveur séparé devrait regarder les alternatives ci-dessus.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site de lucinate](https://lucinate.ai) — description du produit et page d'installation, consultés le 25 décembre 2026.",
          "[README de lucinate](https://github.com/lucinate-ai/lucinate#readme) — backends, commandes, réglages et licence, consulté le 25 décembre 2026.",
          "[Notes de backend pour serveurs compatibles OpenAI](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md) — lacunes connues, consultées le 25 décembre 2026.",
          "[Page de confidentialité](https://lucinate.ai/privacy) — portée et date, consultée le 25 décembre 2026.",
          "[Version v1.29.0](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0) — archives et date de publication, 13 décembre 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lectures associées",
        items: [
          "[Avis sur aichat](/fr/power-local-llm/aichat-review) — un outil de chat IA en terminal pour plusieurs backends locaux.",
          "[Avis sur apfel](/fr/power-local-llm/apfel-review) — un outil en ligne de commande et un serveur local pour le modèle intégré à macOS.",
          "[Avis sur Fabric](/fr/power-local-llm/fabric-review) — une bibliothèque réutilisable de prompts de tâches pour le terminal.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d'IA locale.",
        ],
      },
    },
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "lucinate レビュー：モデルを同梱しないターミナル向けAIチャットクライアント",
    seoTitle: "lucinate レビュー：モデル非同梱、先にサーバーが必要",
    intro: "lucinateは、OpenClawまたはHermes Agentのゲートウェイ、あるいはOllamaなどOpenAI互換のサーバーと通信する、macOS・Windows・Linux向けの無料（Apache-2.0）のターミナル用チャットクライアントです。このレビューは、公式サイト、プロジェクトのREADMEとバックエンドの資料、v1.29.0リリースを2026年12月25日に確認した内容に基づいており、PromptQuorumはlucinateをインストールもテストもしていません。",
    metaDescription: "lucinateはモデルを同梱しない無料のターミナル用チャットクライアントで、OpenClaw、Hermes Agent、Ollama系のサーバーに接続します。セットアップと制限を解説。",
    twitterDescription: "lucinateレビュー：モデルを同梱しない無料のターミナル用チャットクライアント。先に動かすもの、バックエンドごとの機能差、未検証の点。",
    audience: "lucinateが動くまでに必要なもの、機能ごとの対応バックエンド、既定で送信される情報、そして情報源が確認していない主張を知りたいターミナル利用者。",
    readTime: "7分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lucinate レビュー",
    targetKeywords: [
      "lucinate レビュー",
      "lucinate ターミナル チャットクライアント",
      "ターミナル ai チャット ollama",
      "openclaw ターミナル クライアント",
      "hermes agent ターミナル クライアント",
      "openai互換 tui クライアント",
      "lucinate インストール",
    ],
    leadAnswerBlock: "**lucinate（バージョン1.29.0）は、AIモデルを自前では同梱しない無料のターミナル用チャットクライアントです。** **OpenClawまたはHermes Agentのゲートウェイ、あるいはOllamaなどOpenAI互換のサーバーに接続するため、先にそのいずれかを動かしておく必要があります。**",
    quickAnswerTop: {
      ja: {
        question: "lucinateが何かをする前に、何を動かしておく必要がありますか？",
        answer: "バックエンドです。OpenClawのゲートウェイ、Hermes Agentのゲートウェイ、またはOllama、vLLM、LM Studio、llamafileなどOpenAI互換のエンドポイントのいずれかが必要です。lucinateはモデルを同梱しておらず、READMEは複数の機能が一部のバックエンドでのみ動くと明記しています。",
        bullets: [
          "Apache-2.0で無料。Homebrew、インストールスクリプト、go install、ソースからのビルドで導入できます。",
          "/think、トークン統計、cronブラウザーなどのコマンドはOpenClaw専用、ルームはHermes専用と記されています。",
          "lucinate.aiへの1日1回の更新確認が既定で有効です。READMEはテレメトリはないと述べています。",
          "!の接頭辞を付けると、チャットから自分のパソコンでシェルコマンドを実行します。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "簡易回答",
        anchor: "quick-answer",
      },
      {
        label: "lucinateをインストールする前に",
        anchor: "before-you-install",
      },
      {
        label: "lucinateとは",
        anchor: "what-is-lucinate",
      },
      {
        label: "入手方法",
        anchor: "get-it",
      },
      {
        label: "必要環境",
        anchor: "requirements",
      },
      {
        label: "情報源で確認できた機能",
        anchor: "key-features",
      },
      {
        label: "データの流れとプライバシー",
        anchor: "privacy",
      },
      {
        label: "こんな人向け",
        anchor: "who-should-use",
      },
      {
        label: "確認できなかったこと",
        anchor: "who-should-not-use",
      },
      {
        label: "競合と代替",
        anchor: "vs-alternatives",
      },
      {
        label: "よくある質問",
        anchor: "faq",
      },
      {
        label: "総評",
        anchor: "verdict",
      },
      {
        label: "情報源",
        anchor: "sources",
      },
      {
        label: "関連記事",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "lucinateは、OpenClaw、Hermes Agent、またはOpenAI互換のサーバーに接続する、AIモデルを同梱しない無料のターミナル用チャットクライアントです。",
          },
          {
            type: "plain-terms",
            text: "プログラムをインストールし、すでに動かしているサーバーへの接続を追加して、ターミナルからそのエージェントとチャットします。返信はストリーミングで表示され、キーボードで操作します。",
          },
        ],
        items: [
          "メンテナンス：最新リリースのバージョン1.29.0は2026年12月13日のもので、その後のコミットは依存関係の更新のため、放置プロジェクトの警告は該当しません。",
          "モデル：同梱なし。OpenClaw、Hermes Agent、またはOllama、vLLM、LM Studio、llamafileなどOpenAI互換のサーバーに接続します。",
          "対応：macOS、Windows、Linux向けのコマンドラインプログラム。",
          "ライセンス：Apache-2.0。",
          "作者：サイトにもリポジトリにも、会社、住所、国の記載はありません。",
        ],
        callouts: [
          {
            type: "note",
            text: "このレビューは、lucinateのサイト、README、バックエンドの資料、リリースページを2026年12月25日に確認した内容に基づいています。PromptQuorumはlucinateをインストール・実行・計測していないため、各バックエンドとの相性は評価していません。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "lucinateをインストールする前に",
        content: "**lucinateはバックエンドが動くまで役に立たず、コマンドによっては特定のバックエンドでしか動かないため、先にサーバーを用意して使える機能を確認してください。**",
        items: [
          "見出しに書かれていないこと：[インストールページ](https://lucinate.ai/install)と[README](https://github.com/lucinate-ai/lucinate#readme)によると、lucinateはモデルを同梱せず、すでに動かしているゲートウェイまたはエンドポイントに接続します。",
          "既知の制限：/think、トークンとコストの統計、cronブラウザーはOpenClaw専用、ルームはHermes専用と記され、[バックエンドの資料](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md)はOpenAI互換サーバーでの/thinkを既知の未対応点としています。",
          "注意：!の接頭辞はチャットから自分のパソコンでシェルコマンドを実行し、!!はゲートウェイのホストで実行します。インストールページにはシェルに流し込むスクリプトがあるため、先に中身を読むか、Homebrewやリリースのアーカイブを使ってください。lucinate.aiへの更新確認も既定で有効です。",
          "代替：ターミナル向けのAIチャットやプロンプトの他のツールとして、[aichat](/ja/power-local-llm/aichat-review)、[apfel](/ja/power-local-llm/apfel-review)、[Fabric](/ja/power-local-llm/fabric-review)があります。",
          "このページが加えるもの：どの機能がどのバックエンドを必要とするか、先に何を動かすかを1か所にまとめています。",
        ],
        note: "2026年12月25日に確認。PromptQuorumはlucinateをインストールもテストもしていません。",
      },
      overview: {
        id: "what-is-lucinate",
        title: "lucinateとは",
        content: [
          "**lucinateはターミナル用のチャットクライアントで、マークダウン付きのストリーミング返信を表示し、会話履歴を保持し、エージェントの管理までをすべてキーボードで行えます。** READMEによると、接続できるのは、WebSocket経由のOpenClawゲートウェイ、Hermes Agentのゲートウェイ、そしてOpenAI互換の`/v1/chat/completions`エンドポイントの3種類です。プロジェクトは[lucinate.ai](https://lucinate.ai)で公開され、コードは[lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate)にあります。",
          "READMEは「ファイルブラウザーもタスクボードもダッシュボードもない。ただのチャット」と説明しています。通常のチャットのほかに、メッセージのキューイング、`~/.agents/skills/`からのローカルエージェントスキル、保存できる複数ステップのルーチンが挙げられ、OpenClawではツール呼び出しカードとヘッダーのトークンカウンター、Hermesではルームと呼ぶホスト型のグループチャットが挙げられています。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: ["**lucinateはコマンドラインからインストールし、リリースページにはインストーラーではなくアーカイブが置かれています。**"],
        columns: ["項目", "入手方法"],
        rows: [
          {
            "項目": "Homebrew（macOS、Linux）",
            "入手方法": "`brew trust --formula lucinate-ai/tap/lucinate`の後に`brew install lucinate-ai/tap/lucinate`",
          },
          {
            "項目": "スクリプト（macOS、Linux）",
            "入手方法": "READMEにあるcurlコマンドで、インストールスクリプトをシェルに渡す",
          },
          {
            "項目": "スクリプト（Windows）",
            "入手方法": "READMEにあるPowerShellコマンドで、インストールスクリプトをPowerShellに渡す",
          },
          {
            "項目": "Go",
            "入手方法": "Go 1.26以降で`go install github.com/lucinate-ai/lucinate@latest`",
          },
          {
            "項目": "アーカイブ",
            "入手方法": "[v1.29.0のリリースページ](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0)にtar.gzとzip",
          },
          {
            "項目": "価格",
            "入手方法": "無料",
          },
          {
            "項目": "公式サイト",
            "入手方法": "[lucinate.ai](https://lucinate.ai)",
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate)（Apache-2.0）",
          },
        ],
        note: "確認したバージョン：1.29.0。GitHubのリリースページによると2026年12月13日公開で、その後のコミットは依存関係の更新です。コマンドは2026年12月25日時点のREADMEの記載どおりです。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "必要環境",
        content: ["**lucinate自体のハードウェア要件は記載されておらず、接続先のサーバーが、お使いのパソコンに必要な条件を決めます。**"],
        columns: ["項目", "情報源の記載"],
        rows: [
          {
            "項目": "OS",
            "情報源の記載": "macOS、Windows、Linux（コマンドラインプログラム）",
          },
          {
            "項目": "バックエンド",
            "情報源の記載": "OpenClawゲートウェイ、Hermes Agentゲートウェイ、またはOllama、vLLM、LM Studio、llamafileなどOpenAI互換のサーバー",
          },
          {
            "項目": "モデル",
            "情報源の記載": "同梱なし。バックエンドが提供",
          },
          {
            "項目": "Go",
            "情報源の記載": "バージョン1.26以降。go installまたはソースからのビルドのみ",
          },
          {
            "項目": "ペアリング（OpenClaw）",
            "情報源の記載": "初回起動時のデバイスペアリング。ゲートウェイのホストでopenclawコマンドを使って承認",
          },
          {
            "項目": "Hermesゲートウェイ",
            "情報源の記載": "READMEの既定のアドレスはhttp://localhost:9119で、接続時にlucinateがゲートウェイのトークンを求めます",
          },
          {
            "項目": "インターネット",
            "情報源の記載": "クラウドのバックエンドと、任意の1日1回の更新確認のみ",
          },
        ],
        note: "情報源には、どのバックエンドについても速度の数値がありません。メモリやグラフィックスの要件は、お使いのサーバーが動かすモデルによって異なり、確認していません。",
      },
      features: {
        id: "key-features",
        title: "情報源で確認できた機能",
        content: ["**以下はすべてlucinateのサイトまたはREADMEの記載で、いずれもテストしていません。**"],
        items: [
          "**バックエンド。** OpenClaw、Hermes Agent、OpenAI互換サーバーへの保存済みの接続を、/connectionsで切り替えます。",
          "**ターミナルでのチャット。** ストリーミング返信、マークダウン表示、返信中のメッセージのキューイング、マウスでのスクロール、選択でのコピー。",
          "**エージェントとスキル。** インターフェース上でエージェントを作成・削除でき、`~/.agents/skills/`のローカルスキルをスラッシュコマンドとして読み込めます。",
          "**ルーチン。** 複数ステップのプロンプトの流れを保存し、/routineで再生します。手動で1ステップずつ進めることも、返信ごとに自動で進めることもできます。",
          "**OpenClaw専用の機能。** ツール呼び出しカード、リアルタイムのトークン統計、/thinkによる思考レベルの調整、cronジョブのブラウザー。いずれもOpenClaw専用と記されています。",
          "**Hermesのルーム。** 2〜6個のHermesプロファイルによるホスト型グループチャットで、ゲートウェイにより3ラウンドまたはメンバーのメッセージ10件までに制限されます。",
          "**スクリプト用途。** インターフェースの外で使える`lucinate ask`と`lucinate rooms`のサブコマンドがあります。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**READMEによると、lucinateはlucinate.aiから小さなマニフェストを取得して1日1回更新を確認し、これは既定で有効で、テレメトリはなく単一のリクエストだけだとされています。** /settingsの設定または環境変数LUCINATE_DISABLE_UPDATE_CHECK=1で確認をオフにできます。",
          "OpenClawでは、ペアリングによりデバイスの識別キーとトークンが`~/.lucinate/identity`に保存されます。lucinate.aiのプライバシーのページはiPhone、iPad、Macのアプリ向けに書かれていて、最終更新は2026年6月27日です。そうしたアプリの掲載は見つからず、ページには会社名も国名もありません。",
        ],
        callouts: [
          {
            type: "note",
            text: "これは作者の説明であり、監査の結果ではありません。PromptQuorumはこれらについてプログラムの通信やソースコードを調べておらず、接続したサーバーやクラウドモデルがメッセージをどう扱うかは、そのサーバーによって異なります。",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "こんな人向け",
        items: [
          "**すでにOpenClaw、Hermes Agent、Ollamaを動かしているターミナル利用者**で、キーボード操作のチャットクライアントが欲しい人。",
          "**複数のバックエンドを1つのクライアントで扱いたい人**で、保存済みの接続で切り替えたい人。",
          "**コマンドラインに慣れている読者**で、Homebrewやスクリプトでのインストールと、スクリプトの中身を先に読むことに抵抗がない人。",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "確認できなかったこと",
        items: [
          "**各バックエンドでの動作の良さ。** PromptQuorumはどれにも接続しておらず、情報源にも速度や品質の数値はありません。",
          "**OpenAI互換サーバーでの機能。** /thinkは既知の未対応点で、複数のコマンドはOpenClaw専用です。",
          "**通信とプライバシーの説明。** テレメトリなしという主張は、ソースコードや通信内容とは照合していません。",
          "**作者の詳細。** 会社、住所、国は示されておらず、プライバシーのページは見つからなかったアプリを対象にしています。",
          "**シェル接頭辞の安全性。** !と!!がお使いのパソコンやゲートウェイで何をできるかは、テストしていません。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替",
        columns: ["アプリ", "対応", "価格／ライセンス", "主な違い"],
        rows: [
          {
            "アプリ": "[aichat](/ja/power-local-llm/aichat-review)",
            "対応": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "複数のローカルバックエンドに対応するターミナル向けAIチャット",
          },
          {
            "アプリ": "[apfel](/ja/power-local-llm/apfel-review)",
            "対応": "Macのみ（macOS 26以降、Apple Silicon）",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "macOSに搭載されたオンデバイスモデル向けのコマンドラインツールとOpenAI互換のローカルサーバー",
          },
          {
            "アプリ": "[Fabric](/ja/power-local-llm/fabric-review)",
            "対応": "Windows、Mac、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "好きなモデルで実行できる、再利用可能なタスク用プロンプトのライブラリ",
          },
        ],
        note: "選ぶ前に、各アプリのページで現在の価格、ライセンス、対応プラットフォームを比較してください。いずれもlucinateとの比較テストは行っていません。",
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "lucinateに言語モデルは含まれていますか？",
            a: "いいえ。インストールページとREADMEによると、OpenClaw、Hermes Agent、Ollama、vLLM、LM Studio、llamafileなど、すでに動かしているゲートウェイまたはエンドポイントに接続します。",
          },
          {
            q: "更新確認をオフにできますか？",
            a: "はい。READMEによると、lucinate.aiへの1日1回の確認は既定で有効で、/settingsまたはLUCINATE_DISABLE_UPDATE_CHECK=1でオフにできます。",
          },
          {
            q: "!の接頭辞は何をしますか？",
            a: "行の残りを、自分のパソコン上のシェルコマンドとして実行します。!!はゲートウェイのホストで実行し、READMEによると何が許可されるかはゲートウェイのセキュリティポリシーが決めます。",
          },
          {
            q: "/thinkはOllamaで動きますか？",
            a: "まだです。バックエンドの資料はOpenAI互換サーバーでの/thinkを既知の未対応点としており、READMEもOpenClaw専用と記しています。",
          },
          {
            q: "lucinateは誰が作っていて、問題はどこに報告しますか？",
            a: "サイトにもリポジトリにも会社名はありません。不具合やアイデアは[GitHubのIssue](https://github.com/lucinate-ai/lucinate/issues)へ。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "lucinateは、OpenClaw、Hermes Agent、OpenAI互換サーバーに対して、キーボード操作の単一のインターフェースを提供する、Apache-2.0の無料のターミナル用チャットクライアントで、READMEはどの機能がどのバックエンドに属するかを明記しています。一方で、モデルを同梱しないこと、複数のコマンドが特定のバックエンドでしか動かないこと、インストールがコマンドラインまたはスクリプトであること、1日1回の更新確認が既定で有効なこと、作者が示されていないこと、そしてPromptQuorumがその主張を一切テストしていないことが挙げられます。対応サーバーをすでに動かしているターミナル利用者に向いています。別のサーバーなしで動くプログラムが欲しい人は、まず上記の代替を確認してください。",
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[lucinate公式サイト](https://lucinate.ai) — 製品説明とインストールページ。2026年12月25日に確認。",
          "[lucinate README](https://github.com/lucinate-ai/lucinate#readme) — バックエンド、コマンド、設定、ライセンス。2026年12月25日に確認。",
          "[OpenAI互換サーバー向けバックエンドの資料](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md) — 既知の未対応点。2026年12月25日に確認。",
          "[プライバシーのページ](https://lucinate.ai/privacy) — 対象範囲と日付。2026年12月25日に確認。",
          "[リリースv1.29.0](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0) — アーカイブと公開日。2026年12月13日。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[aichatのレビュー](/ja/power-local-llm/aichat-review) — 複数のローカルバックエンドに対応するターミナル向けAIチャットツール。",
          "[apfelのレビュー](/ja/power-local-llm/apfel-review) — macOSのオンデバイスモデル向けのコマンドラインツールとローカルサーバー。",
          "[Fabricのレビュー](/ja/power-local-llm/fabric-review) — ターミナル向けの再利用可能なタスク用プロンプトのライブラリ。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの全カタログ。",
        ],
      },
    },
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "Análise do lucinate: cliente de chat de IA para terminal que não traz modelo",
    seoTitle: "Análise do lucinate: não traz modelo, configure um antes",
    intro: "O lucinate é um cliente de chat para terminal gratuito (Apache-2.0) para macOS, Windows e Linux que conversa com um gateway do OpenClaw ou do Hermes Agent ou com qualquer servidor compatível com a OpenAI, como o Ollama. Esta análise se baseia no site oficial, no README e nas notas de backend do projeto e na versão v1.29.0, consultados em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o lucinate.",
    metaDescription: "O lucinate é um cliente de chat gratuito para terminal sem modelo próprio: conecta-se ao OpenClaw, Hermes Agent ou Ollama. Configuração e limites.",
    twitterDescription: "Análise do lucinate: cliente de chat gratuito para terminal sem modelo próprio. O que rodar antes, quais recursos exigem qual backend e o que não foi verificado.",
    audience: "Usuários de terminal que querem saber o que o lucinate exige para funcionar, quais recursos dependem de qual backend, o que ele envia por padrão e quais afirmações as fontes deixam sem confirmação.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise lucinate",
    targetKeywords: [
      "análise lucinate",
      "lucinate cliente de chat terminal",
      "chat de ia no terminal ollama",
      "cliente terminal openclaw",
      "cliente terminal hermes agent",
      "cliente tui compatível com openai",
      "instalar lucinate",
    ],
    leadAnswerBlock: "**O lucinate (versão 1.29.0) é um cliente de chat gratuito para terminal que não traz nenhum modelo de IA próprio.** **Ele se conecta a um gateway do OpenClaw ou do Hermes Agent ou a um servidor compatível com a OpenAI, como o Ollama; um deles precisa estar rodando antes.**",
    quickAnswerTop: {
      pt: {
        question: "O que preciso rodar antes de o lucinate fazer algo?",
        answer: "Um backend: um gateway do OpenClaw, um gateway do Hermes Agent ou qualquer endpoint compatível com a OpenAI, como Ollama, vLLM, LM Studio ou llamafile. O lucinate não inclui modelo, e o README marca vários recursos como disponíveis só em alguns backends.",
        bullets: [
          "Grátis sob a licença Apache-2.0; instalação por Homebrew, script de instalação, go install ou código-fonte.",
          "Comandos como /think, estatísticas de tokens e o navegador de cron estão marcados como só OpenClaw; as salas são só do Hermes.",
          "Uma verificação diária de atualizações em lucinate.ai vem ativada por padrão; o README diz que não há telemetria.",
          "O prefixo ! executa comandos de shell no seu computador a partir do chat.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Resposta rápida",
        anchor: "quick-answer",
      },
      {
        label: "Antes de instalar o lucinate",
        anchor: "before-you-install",
      },
      {
        label: "O que é o lucinate?",
        anchor: "what-is-lucinate",
      },
      {
        label: "Como obter",
        anchor: "get-it",
      },
      {
        label: "Requisitos",
        anchor: "requirements",
      },
      {
        label: "Recursos confirmados pelas fontes",
        anchor: "key-features",
      },
      {
        label: "Fluxo de dados e privacidade",
        anchor: "privacy",
      },
      {
        label: "Para quem serve",
        anchor: "who-should-use",
      },
      {
        label: "O que não conseguimos verificar",
        anchor: "who-should-not-use",
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq",
      },
      {
        label: "Veredicto",
        anchor: "verdict",
      },
      {
        label: "Fontes",
        anchor: "sources",
      },
      {
        label: "Leituras relacionadas",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O lucinate é um cliente de chat gratuito para terminal que se conecta ao OpenClaw, ao Hermes Agent ou a qualquer servidor compatível com a OpenAI e não traz nenhum modelo de IA próprio.",
          },
          {
            type: "plain-terms",
            text: "Você instala o programa, adiciona uma conexão a um servidor que já roda e conversa com os agentes dele pelo terminal, com respostas em streaming e comandos de teclado.",
          },
        ],
        items: [
          "Manutenção: a versão mais recente, a 1.29.0, é de 13 de dezembro de 2026 e os commits seguintes são atualizações de dependências, então não há aviso de projeto abandonado.",
          "Modelo: nenhum incluído; conecta-se ao OpenClaw, ao Hermes Agent ou a servidores compatíveis com a OpenAI, como Ollama, vLLM, LM Studio e llamafile.",
          "Plataformas: macOS, Windows e Linux, como programa de linha de comando.",
          "Licença: Apache-2.0.",
          "Criador: o site e o repositório não citam empresa, endereço nem país.",
        ],
        callouts: [
          {
            type: "note",
            text: "Esta análise se baseia no site, no README, nas notas de backend e na página da versão do lucinate, consultados em 25 de dezembro de 2026. A PromptQuorum não instalou, executou nem mediu o lucinate, então o quanto ele funciona bem com qualquer backend não é avaliado.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o lucinate",
        content: "**O lucinate não serve para nada até que um backend esteja rodando, e alguns comandos só funcionam em um deles; configure o servidor primeiro e confira quais recursos você pode usar.**",
        items: [
          "O que o título não diz: segundo a [página de instalação](https://lucinate.ai/install) e o [README](https://github.com/lucinate-ai/lucinate#readme), o lucinate não inclui modelo e se conecta a um gateway ou endpoint que você já executa.",
          "Limites conhecidos: /think, as estatísticas de tokens e custos e o navegador de cron estão marcados como só OpenClaw, as salas como só Hermes, e as [notas de backend](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md) citam /think como uma lacuna conhecida em servidores compatíveis com a OpenAI.",
          "Cuidado: o prefixo ! executa um comando de shell no seu computador a partir do chat e !! o executa no host do gateway; a página de instalação oferece scripts que são enviados a um shell (leia o script antes ou use Homebrew ou um arquivo da versão), e uma verificação de atualização em lucinate.ai vem ativada por padrão.",
          "Alternativas: [aichat](/pt/power-local-llm/aichat-review), [apfel](/pt/power-local-llm/apfel-review) ou [Fabric](/pt/power-local-llm/fabric-review), outras ferramentas de terminal para chat de IA e prompts.",
          "O que esta página acrescenta: quais recursos exigem qual backend e o que rodar antes, em um só lugar.",
        ],
        note: "Lido em 25 de dezembro de 2026; a PromptQuorum não instalou nem testou o lucinate.",
      },
      overview: {
        id: "what-is-lucinate",
        title: "O que é o lucinate?",
        content: [
          "**O lucinate é um cliente de chat para terminal: mostra respostas em streaming com markdown, guarda o histórico de conversas e permite gerenciar agentes, tudo pelo teclado.** Segundo o README, ele aceita três tipos de conexão: um gateway do OpenClaw por WebSocket, um gateway do Hermes Agent e qualquer endpoint `/v1/chat/completions` compatível com a OpenAI. O projeto é publicado em [lucinate.ai](https://lucinate.ai), com o código em [lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate).",
          "O README o descreve como «sem gerenciador de arquivos, sem quadros de tarefas, sem painéis. Só chat». Além do chat simples, cita fila de mensagens, habilidades locais de agente em `~/.agents/skills/`, rotinas salvas de vários passos, cartões de chamadas de ferramentas e um contador de tokens no cabeçalho no OpenClaw, e chats em grupo hospedados chamados salas no Hermes.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O lucinate é instalado pela linha de comando, e a página da versão oferece arquivos compactados em vez de instaladores.**",
        ],
        columns: ["Opção", "Como obter"],
        rows: [
          {
            "Opção": "Homebrew (macOS, Linux)",
            "Como obter": "`brew trust --formula lucinate-ai/tap/lucinate` e depois `brew install lucinate-ai/tap/lucinate`",
          },
          {
            "Opção": "Script (macOS, Linux)",
            "Como obter": "Um comando curl do README que envia o script de instalação a um shell",
          },
          {
            "Opção": "Script (Windows)",
            "Como obter": "Um comando do PowerShell do README que envia o script de instalação ao PowerShell",
          },
          {
            "Opção": "Go",
            "Como obter": "`go install github.com/lucinate-ai/lucinate@latest` com Go 1.26 ou mais recente",
          },
          {
            "Opção": "Arquivos",
            "Como obter": "Arquivos tar.gz e zip na [página da versão v1.29.0](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0)",
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis",
          },
          {
            "Opção": "Site",
            "Como obter": "[lucinate.ai](https://lucinate.ai)",
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate) (Apache-2.0)",
          },
        ],
        note: "Versão analisada: 1.29.0, publicada em 13 de dezembro de 2026 segundo a página de versão do GitHub; os commits seguintes são atualizações de dependências. Os comandos são os do README em 25 de dezembro de 2026.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "Requisitos",
        content: [
          "**O lucinate não informa requisitos de hardware próprios; o servidor ao qual você se conecta define o que o seu computador precisa.**",
        ],
        columns: ["Item", "O que dizem as fontes"],
        rows: [
          {
            Item: "Sistema operacional",
            "O que dizem as fontes": "macOS, Windows, Linux (programa de linha de comando)",
          },
          {
            Item: "Backend",
            "O que dizem as fontes": "Um gateway do OpenClaw, um gateway do Hermes Agent ou um servidor compatível com a OpenAI, como Ollama, vLLM, LM Studio ou llamafile",
          },
          {
            Item: "Modelo",
            "O que dizem as fontes": "Nenhum incluído; o backend o fornece",
          },
          {
            Item: "Go",
            "O que dizem as fontes": "Versão 1.26 ou mais recente, só para go install ou para compilar a partir do código-fonte",
          },
          {
            Item: "Pareamento (OpenClaw)",
            "O que dizem as fontes": "Um pareamento de dispositivo na primeira execução que você aprova no host do gateway com o comando openclaw",
          },
          {
            Item: "Gateway do Hermes",
            "O que dizem as fontes": "O endereço padrão no README é http://localhost:9119 e o lucinate pede o token do gateway ao conectar",
          },
          {
            Item: "Internet",
            "O que dizem as fontes": "Só para backends na nuvem e a verificação diária opcional de atualizações",
          },
        ],
        note: "As fontes não dão números de velocidade para nenhum backend. As necessidades de memória e de gráficos dependem do modelo que o seu servidor executa e não foram verificadas.",
      },
      features: {
        id: "key-features",
        title: "Recursos confirmados pelas fontes",
        content: [
          "**Tudo abaixo vem do site do lucinate ou do README; nada foi testado.**",
        ],
        items: [
          "**Backends.** Conexões salvas com OpenClaw, Hermes Agent ou servidores compatíveis com a OpenAI, alternadas com /connections.",
          "**Chat no terminal.** Respostas em streaming, renderização de markdown, fila de mensagens enquanto uma resposta chega, rolagem com o mouse e cópia ao selecionar.",
          "**Agentes e habilidades.** Criar e apagar agentes pela interface e carregar habilidades locais de `~/.agents/skills/` como comandos com barra.",
          "**Rotinas.** Salvar sequências de prompts de vários passos e reproduzi-las com /routine, passo a passo ou avançando após cada resposta.",
          "**Extras do OpenClaw.** Cartões de chamadas de ferramentas, estatísticas de tokens ao vivo, o controle do nível de raciocínio com /think e um navegador de tarefas cron, todos marcados como só OpenClaw.",
          "**Salas do Hermes.** Chats em grupo hospedados com dois a seis perfis do Hermes, limitados pelo gateway a três rodadas ou dez mensagens de membros.",
          "**Automação.** Existem os subcomandos `lucinate ask` e `lucinate rooms` para uso fora da interface.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O README diz que o lucinate verifica atualizações uma vez por dia buscando um pequeno manifesto em lucinate.ai, que isso vem ativado por padrão e que não há telemetria, só uma única requisição.** A configuração em /settings ou a variável LUCINATE_DISABLE_UPDATE_CHECK=1 desativa a verificação.",
          "No OpenClaw, o pareamento guarda uma chave de identidade do dispositivo e um token em `~/.lucinate/identity`. A página de privacidade de lucinate.ai é escrita para apps de iPhone, iPad e Mac e foi atualizada pela última vez em 27 de junho de 2026; não encontramos nenhuma listagem desses apps, e a página não cita empresa nem país.",
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do criador, não resultados de auditoria. A PromptQuorum não inspecionou o tráfego de rede nem o código-fonte do programa para conferi-las, e o que um servidor conectado ou um modelo na nuvem faz com as suas mensagens depende desse servidor.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem serve",
        items: [
          "**Usuários de terminal que já rodam OpenClaw, Hermes Agent ou Ollama** e querem um cliente de chat controlado pelo teclado.",
          "**Quem quer um só cliente para vários backends** e alterna entre eles com conexões salvas.",
          "**Leitores à vontade com a linha de comando**, com Homebrew ou instalação por script e com ler antes o que um script faz.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "O que não conseguimos verificar",
        items: [
          "**O quanto funciona bem com qualquer backend.** A PromptQuorum não o conectou a nenhum e as fontes não dão números de velocidade nem de qualidade.",
          "**Recursos em servidores compatíveis com a OpenAI.** /think é uma lacuna conhecida ali e vários comandos são só do OpenClaw.",
          "**Declarações de rede e privacidade.** A afirmação de que não há telemetria não foi conferida com o código-fonte nem com o tráfego de rede.",
          "**Dados do criador.** Não há empresa, endereço nem país citados, e a página de privacidade trata de apps que não encontramos.",
          "**Segurança dos prefixos de shell.** Não foi testado o que ! e !! podem fazer no seu computador ou no gateway.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: ["App", "Plataformas", "Preço / licença", "Principal diferença"],
        rows: [
          {
            App: "[aichat](/pt/power-local-llm/aichat-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Chat de IA no terminal com suporte a vários backends locais",
          },
          {
            App: "[apfel](/pt/power-local-llm/apfel-review)",
            Plataformas: "Só Mac (macOS 26 ou mais recente, Apple Silicon)",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Ferramenta de linha de comando e servidor local compatível com a OpenAI para o modelo integrado ao macOS",
          },
          {
            App: "[Fabric](/pt/power-local-llm/fabric-review)",
            Plataformas: "Windows, Mac, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Biblioteca reutilizável de prompts de tarefas que você executa com o modelo que escolher",
          },
        ],
        note: "Compare preço, licença e plataformas atuais na página de cada app antes de escolher; nenhum deles foi testado contra o lucinate.",
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O lucinate inclui um modelo de linguagem?",
            a: "Não. Segundo a página de instalação e o README, ele se conecta a um gateway ou endpoint que você já executa, como OpenClaw, Hermes Agent, Ollama, vLLM, LM Studio ou llamafile.",
          },
          {
            q: "Posso desativar a verificação de atualizações?",
            a: "Sim. O README diz que a verificação diária para lucinate.ai vem ativada por padrão e pode ser desativada em /settings ou com LUCINATE_DISABLE_UPDATE_CHECK=1.",
          },
          {
            q: "O que faz o prefixo !?",
            a: "Executa o resto da linha como comando de shell no seu próprio computador; !! o executa no host do gateway, onde, segundo o README, a política de segurança do gateway decide o que é permitido.",
          },
          {
            q: "O /think funciona com o Ollama?",
            a: "Ainda não. As notas de backend citam /think em servidores compatíveis com a OpenAI como uma lacuna conhecida e o README o marca como só OpenClaw.",
          },
          {
            q: "Quem faz o lucinate e onde relato problemas?",
            a: "O site e o repositório não citam nenhuma empresa. Erros e ideias vão para o [rastreador de issues do GitHub](https://github.com/lucinate-ai/lucinate/issues).",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "O lucinate é um cliente de chat gratuito para terminal sob a Apache-2.0 que dá uma interface controlada pelo teclado ao OpenClaw, ao Hermes Agent e a servidores compatíveis com a OpenAI, e seu README marca quais recursos pertencem a qual backend. Em contrapartida: não traz modelo, vários comandos só funcionam em um backend, a instalação é por linha de comando ou script, a verificação diária de atualizações vem ativada por padrão, nenhum criador é citado e a PromptQuorum não testou nenhuma de suas afirmações. Serve para usuários de terminal que já rodam um dos servidores compatíveis; quem quer um programa que funcione sem um servidor separado deve olhar antes as alternativas acima.",
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do lucinate](https://lucinate.ai) — descrição do produto e página de instalação, consultados em 25 de dezembro de 2026.",
          "[README do lucinate](https://github.com/lucinate-ai/lucinate#readme) — backends, comandos, configurações e licença, consultado em 25 de dezembro de 2026.",
          "[Notas de backend para servidores compatíveis com a OpenAI](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md) — lacunas conhecidas, consultadas em 25 de dezembro de 2026.",
          "[Página de privacidade](https://lucinate.ai/privacy) — escopo e data, consultada em 25 de dezembro de 2026.",
          "[Versão v1.29.0](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0) — arquivos e data de publicação, 13 de dezembro de 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Análise do aichat](/pt/power-local-llm/aichat-review) — uma ferramenta de chat de IA no terminal para vários backends locais.",
          "[Análise do apfel](/pt/power-local-llm/apfel-review) — uma ferramenta de linha de comando e servidor local para o modelo integrado ao macOS.",
          "[Análise do Fabric](/pt/power-local-llm/fabric-review) — uma biblioteca reutilizável de prompts de tarefas para o terminal.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.",
        ],
      },
    },
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "مراجعة lucinate: عميل دردشة ذكاء اصطناعي للطرفية لا يأتي بنموذج",
    seoTitle: "مراجعة lucinate: لا يأتي بنموذج، جهّز الخادم أولًا",
    intro: "lucinate عميل دردشة مجاني (Apache-2.0) للطرفية على macOS وWindows وLinux، يتحدث مع بوابة OpenClaw أو Hermes Agent أو مع أي خادم متوافق مع OpenAI مثل Ollama. تعتمد هذه المراجعة على الموقع الرسمي وملف README وملاحظات الواجهة الخلفية للمشروع وإصدار v1.29.0، وقد اطلعنا عليها في 25 ديسمبر 2026؛ ولم تثبّت PromptQuorum تطبيق lucinate ولم تختبره.",
    metaDescription: "lucinate عميل دردشة مجاني للطرفية دون نموذج خاص به: يتصل بـ OpenClaw أو Hermes Agent أو خوادم على غرار Ollama. الإعداد والحدود وما لم يُتحقق منه.",
    twitterDescription: "مراجعة lucinate: عميل دردشة مجاني للطرفية لا يأتي بنموذج. ما يجب تشغيله أولًا، وأي الميزات تحتاج أي واجهة خلفية، وما لم يُتحقق منه.",
    audience: "مستخدمو الطرفية الذين يريدون معرفة ما يحتاجه lucinate ليعمل، وأي ميزاته تعتمد على أي واجهة خلفية، وما يرسله افتراضيًا، وأي ادعاءات لم تؤكدها المصادر.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة lucinate",
    targetKeywords: [
      "مراجعة lucinate",
      "lucinate عميل دردشة للطرفية",
      "دردشة ذكاء اصطناعي في الطرفية ollama",
      "عميل طرفية openclaw",
      "عميل طرفية hermes agent",
      "عميل tui متوافق مع openai",
      "تثبيت lucinate",
    ],
    leadAnswerBlock: "**lucinate (الإصدار 1.29.0) عميل دردشة مجاني للطرفية لا يأتي بأي نموذج ذكاء اصطناعي خاص به.** **يتصل ببوابة OpenClaw أو Hermes Agent أو بخادم متوافق مع OpenAI مثل Ollama، لذا يجب تشغيل أحدها أولًا.**",
    quickAnswerTop: {
      ar: {
        question: "ما الذي يجب تشغيله قبل أن يفعل lucinate أي شيء؟",
        answer: "واجهة خلفية: بوابة OpenClaw أو بوابة Hermes Agent أو أي نقطة نهاية متوافقة مع OpenAI مثل Ollama أو vLLM أو LM Studio أو llamafile. لا يتضمن lucinate أي نموذج، ويحدد README عدة ميزات بأنها تعمل على بعض الواجهات الخلفية فقط.",
        bullets: [
          "مجاني بترخيص Apache-2.0؛ يُثبَّت عبر Homebrew أو سكربت تثبيت أو go install أو من المصدر.",
          "أوامر مثل /think وإحصاءات الرموز ومتصفح cron محددة بأنها لـ OpenClaw فقط؛ والغرف لـ Hermes فقط.",
          "فحص التحديثات اليومي إلى lucinate.ai مفعَّل افتراضيًا؛ ويقول README إنه لا توجد قياسات عن بُعد.",
          "البادئة ! تنفّذ أوامر shell على جهازك من داخل الدردشة.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "إجابة سريعة",
        anchor: "quick-answer",
      },
      {
        label: "قبل تثبيت lucinate",
        anchor: "before-you-install",
      },
      {
        label: "ما هو lucinate؟",
        anchor: "what-is-lucinate",
      },
      {
        label: "كيفية الحصول عليه",
        anchor: "get-it",
      },
      {
        label: "المتطلبات",
        anchor: "requirements",
      },
      {
        label: "الميزات التي أكدتها المصادر",
        anchor: "key-features",
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy",
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use",
      },
      {
        label: "ما لم نتمكن من التحقق منه",
        anchor: "who-should-not-use",
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives",
      },
      {
        label: "الأسئلة الشائعة",
        anchor: "faq",
      },
      {
        label: "الخلاصة",
        anchor: "verdict",
      },
      {
        label: "المصادر",
        anchor: "sources",
      },
      {
        label: "قراءات ذات صلة",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "lucinate عميل دردشة مجاني للطرفية يتصل بـ OpenClaw أو Hermes Agent أو أي خادم متوافق مع OpenAI، ولا يأتي بنموذج ذكاء اصطناعي خاص به.",
          },
          {
            type: "plain-terms",
            text: "تثبّت البرنامج وتضيف اتصالًا بخادم تشغّله بالفعل ثم تدردش مع وكلائه من الطرفية، بردود متدفقة وأوامر لوحة المفاتيح.",
          },
        ],
        items: [
          "الصيانة: أحدث إصدار، 1.29.0، صدر في 13 ديسمبر 2026، والتعديلات اللاحقة تحديثات للتبعيات، لذا لا ينطبق تحذير المشروع المتوقف.",
          "النموذج: غير مضمَّن؛ يتصل بـ OpenClaw أو Hermes Agent أو خوادم متوافقة مع OpenAI مثل Ollama وvLLM وLM Studio وllamafile.",
          "المنصات: macOS وWindows وLinux، كبرنامج سطر أوامر.",
          "الترخيص: Apache-2.0.",
          "الصانع: لا يذكر الموقع ولا المستودع شركة أو عنوانًا أو بلدًا.",
        ],
        callouts: [
          {
            type: "note",
            text: "تعتمد هذه المراجعة على موقع lucinate وREADME وملاحظات الواجهة الخلفية وصفحة الإصدار، وقد اطلعنا عليها في 25 ديسمبر 2026. لم تثبّت PromptQuorum تطبيق lucinate ولم تشغّله ولم تقِس أداءه، لذلك لا يُقيَّم مدى جودة عمله مع أي واجهة خلفية.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت lucinate",
        content: "**لا يفيد lucinate في شيء حتى تعمل واجهة خلفية، وبعض أوامره تعمل على واجهة واحدة فقط، فجهّز الخادم أولًا وتحقق من الميزات التي يمكنك استخدامها.**",
        items: [
          "ما لا يقوله العنوان: بحسب [صفحة التثبيت](https://lucinate.ai/install) و[README](https://github.com/lucinate-ai/lucinate#readme)، لا يتضمن lucinate نموذجًا ويتصل ببوابة أو نقطة نهاية تشغّلها بالفعل.",
          "حدود معروفة: /think وإحصاءات الرموز والتكلفة ومتصفح cron محددة بأنها لـ OpenClaw فقط، والغرف لـ Hermes فقط، وتذكر [ملاحظات الواجهة الخلفية](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md) أن /think فجوة معروفة على الخوادم المتوافقة مع OpenAI.",
          "احذر: البادئة ! تنفّذ أمر shell على جهازك من داخل الدردشة، و!! تنفّذه على مضيف البوابة؛ وتقدّم صفحة التثبيت سكربتات تُمرَّر إلى shell (اقرأ السكربت أولًا أو استخدم Homebrew أو أرشيف الإصدار)، وفحص التحديثات إلى lucinate.ai مفعَّل افتراضيًا.",
          "البدائل: أدوات أخرى للطرفية لدردشة الذكاء الاصطناعي والمطالبات: [aichat](/ar/power-local-llm/aichat-review) و[apfel](/ar/power-local-llm/apfel-review) و[Fabric](/ar/power-local-llm/fabric-review).",
          "ما تضيفه هذه الصفحة: أي الميزات تحتاج أي واجهة خلفية وما يجب تشغيله أولًا، في مكان واحد.",
        ],
        note: "اطلعنا عليه في 25 ديسمبر 2026؛ لم تثبّت PromptQuorum تطبيق lucinate ولم تختبره.",
      },
      overview: {
        id: "what-is-lucinate",
        title: "ما هو lucinate؟",
        content: [
          "**lucinate عميل دردشة للطرفية: يعرض ردودًا متدفقة بتنسيق Markdown ويحتفظ بسجل المحادثات ويتيح إدارة الوكلاء، كل ذلك بلوحة المفاتيح.** بحسب README يدعم ثلاثة أنواع من الاتصال: بوابة OpenClaw عبر WebSocket، وبوابة Hermes Agent، وأي نقطة نهاية `/v1/chat/completions` متوافقة مع OpenAI. يُنشر المشروع على [lucinate.ai](https://lucinate.ai)، والشيفرة في [lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate).",
          "يصفه README بأنه «لا مستكشفات ملفات ولا لوحات مهام ولا لوحات معلومات. دردشة فقط». وإلى جانب الدردشة العادية يذكر طابور الرسائل ومهارات وكلاء محلية من `~/.agents/skills/` وروتينات محفوظة متعددة الخطوات وبطاقات استدعاء الأدوات وعدّاد رموز في الترويسة على OpenClaw، ودردشات جماعية مستضافة تسمى الغرف على Hermes.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "كيفية الحصول عليه",
        content: [
          "**يُثبَّت lucinate من سطر الأوامر، وتقدّم صفحة الإصدار أرشيفات لا مثبّتات.**",
        ],
        columns: ["الخيار", "كيفية الحصول عليه"],
        rows: [
          {
            "الخيار": "Homebrew (macOS وLinux)",
            "كيفية الحصول عليه": "`brew trust --formula lucinate-ai/tap/lucinate` ثم `brew install lucinate-ai/tap/lucinate`",
          },
          {
            "الخيار": "سكربت (macOS وLinux)",
            "كيفية الحصول عليه": "أمر curl من README يمرّر سكربت التثبيت إلى shell",
          },
          {
            "الخيار": "سكربت (Windows)",
            "كيفية الحصول عليه": "أمر PowerShell من README يمرّر سكربت التثبيت إلى PowerShell",
          },
          {
            "الخيار": "Go",
            "كيفية الحصول عليه": "`go install github.com/lucinate-ai/lucinate@latest` مع Go 1.26 أو أحدث",
          },
          {
            "الخيار": "الأرشيفات",
            "كيفية الحصول عليه": "ملفات tar.gz وzip في [صفحة الإصدار v1.29.0](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0)",
          },
          {
            "الخيار": "السعر",
            "كيفية الحصول عليه": "مجاني",
          },
          {
            "الخيار": "الموقع",
            "كيفية الحصول عليه": "[lucinate.ai](https://lucinate.ai)",
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيفية الحصول عليه": "[github.com/lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate) (Apache-2.0)",
          },
        ],
        note: "الإصدار الذي اطلعنا عليه: 1.29.0، صدر في 13 ديسمبر 2026 بحسب صفحة الإصدار على GitHub؛ والتعديلات اللاحقة تحديثات للتبعيات. الأوامر كما وردت في README بتاريخ 25 ديسمبر 2026.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "المتطلبات",
        content: [
          "**لا يذكر lucinate متطلبات عتاد خاصة به؛ والخادم الذي تتصل به هو ما يحدد ما يحتاجه حاسوبك.**",
        ],
        columns: ["البند", "ما تقوله المصادر"],
        rows: [
          {
            "البند": "نظام التشغيل",
            "ما تقوله المصادر": "macOS وWindows وLinux (برنامج سطر أوامر)",
          },
          {
            "البند": "الواجهة الخلفية",
            "ما تقوله المصادر": "بوابة OpenClaw أو بوابة Hermes Agent أو خادم متوافق مع OpenAI مثل Ollama أو vLLM أو LM Studio أو llamafile",
          },
          {
            "البند": "النموذج",
            "ما تقوله المصادر": "غير مضمَّن؛ توفره الواجهة الخلفية",
          },
          {
            "البند": "Go",
            "ما تقوله المصادر": "الإصدار 1.26 أو أحدث، فقط لـ go install أو للبناء من المصدر",
          },
          {
            "البند": "الاقتران (OpenClaw)",
            "ما تقوله المصادر": "اقتران للجهاز عند أول تشغيل توافق عليه على مضيف البوابة بأمر openclaw",
          },
          {
            "البند": "بوابة Hermes",
            "ما تقوله المصادر": "العنوان الافتراضي في README هو http://localhost:9119، ويطلب lucinate رمز البوابة عند الاتصال",
          },
          {
            "البند": "الإنترنت",
            "ما تقوله المصادر": "فقط للواجهات الخلفية السحابية وفحص التحديثات اليومي الاختياري",
          },
        ],
        note: "لا تذكر المصادر أرقام سرعة لأي واجهة خلفية. وتعتمد احتياجات الذاكرة والرسوميات على النموذج الذي يشغّله خادمك ولم نتحقق منها.",
      },
      features: {
        id: "key-features",
        title: "الميزات التي أكدتها المصادر",
        content: ["**كل ما يلي مأخوذ من موقع lucinate أو README، ولم يُختبر أي منه.**"],
        items: [
          "**الواجهات الخلفية.** اتصالات محفوظة بـ OpenClaw أو Hermes Agent أو خوادم متوافقة مع OpenAI، يُبدَّل بينها بالأمر /connections.",
          "**الدردشة في الطرفية.** ردود متدفقة وعرض Markdown وطابور رسائل أثناء وصول الرد والتمرير بالفأرة والنسخ عند التحديد.",
          "**الوكلاء والمهارات.** إنشاء الوكلاء وحذفهم من الواجهة وتحميل مهارات محلية من `~/.agents/skills/` كأوامر شرطة مائلة.",
          "**الروتينات.** حفظ تسلسلات مطالبات متعددة الخطوات وإعادة تشغيلها بالأمر /routine، يدويًا خطوة خطوة أو بالتقدم تلقائيًا بعد كل رد.",
          "**ميزات OpenClaw.** بطاقات استدعاء الأدوات وإحصاءات الرموز المباشرة وضبط مستوى التفكير بالأمر /think ومتصفح لمهام cron، وكلها محددة بأنها لـ OpenClaw فقط.",
          "**غرف Hermes.** دردشات جماعية مستضافة مع ملفين إلى ستة ملفات تعريف لـ Hermes، تحدّها البوابة بثلاث جولات أو عشر رسائل من الأعضاء.",
          "**البرمجة النصية.** تتوفر الأوامر الفرعية `lucinate ask` و`lucinate rooms` للاستخدام خارج الواجهة.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يقول README إن lucinate يفحص التحديثات مرة يوميًا بجلب بيان صغير من lucinate.ai، وإن هذا مفعَّل افتراضيًا، وإنه لا توجد قياسات عن بُعد، بل طلب واحد فقط.** ويوقف الفحص إعداد في /settings أو المتغير LUCINATE_DISABLE_UPDATE_CHECK=1.",
          "في OpenClaw يخزّن الاقتران مفتاح هوية الجهاز ورمزًا ضمن `~/.lucinate/identity`. وصفحة الخصوصية على lucinate.ai مكتوبة لتطبيقات iPhone وiPad وMac وآخر تحديث لها في 27 يونيو 2026؛ ولم نجد أي إدراج لهذه التطبيقات، ولا تذكر الصفحة شركة أو بلدًا.",
        ],
        callouts: [
          {
            type: "note",
            text: "هذه أقوال الصانع وليست نتائج تدقيق. لم تفحص PromptQuorum حركة الشبكة للبرنامج ولا شيفرته المصدرية للتحقق منها، وما يفعله الخادم المتصل أو النموذج السحابي برسائلك يعتمد على ذلك الخادم.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**مستخدمو الطرفية الذين يشغّلون OpenClaw أو Hermes Agent أو Ollama بالفعل** ويريدون عميل دردشة يُدار بلوحة المفاتيح.",
          "**من يريدون عميلًا واحدًا لعدة واجهات خلفية** ويبدّلون بينها عبر الاتصالات المحفوظة.",
          "**قرّاء مرتاحون لسطر الأوامر**، ولـ Homebrew أو التثبيت بسكربت، ولقراءة ما يفعله السكربت أولًا.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "ما لم نتمكن من التحقق منه",
        items: [
          "**مدى جودة عمله مع أي واجهة خلفية.** لم تربطه PromptQuorum بأي منها ولا تذكر المصادر أرقام سرعة أو جودة.",
          "**الميزات على الخوادم المتوافقة مع OpenAI.** /think فجوة معروفة هناك وعدة أوامر لـ OpenClaw فقط.",
          "**أقوال الشبكة والخصوصية.** لم تُقارن دعوى غياب القياسات عن بُعد بالشيفرة المصدرية ولا بحركة الشبكة.",
          "**بيانات الصانع.** لا تُذكر شركة أو عنوان أو بلد، وصفحة الخصوصية تخص تطبيقات لم نجدها.",
          "**أمان بادئات shell.** لم يُختبر ما يمكن أن يفعله ! و!! على جهازك أو على البوابة.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: ["التطبيق", "المنصات", "السعر / الترخيص", "الفرق الأبرز"],
        rows: [
          {
            "التطبيق": "[aichat](/ar/power-local-llm/aichat-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "دردشة ذكاء اصطناعي في الطرفية تدعم عدة واجهات خلفية محلية",
          },
          {
            "التطبيق": "[apfel](/ar/power-local-llm/apfel-review)",
            "المنصات": "Mac فقط (macOS 26 أو أحدث، Apple Silicon)",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "أداة سطر أوامر وخادم محلي متوافق مع OpenAI للنموذج المدمج في macOS",
          },
          {
            "التطبيق": "[Fabric](/ar/power-local-llm/fabric-review)",
            "المنصات": "Windows وMac وLinux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "مكتبة قابلة لإعادة الاستخدام من مطالبات المهام تشغّلها بالنموذج الذي تختاره",
          },
        ],
        note: "قارن السعر والترخيص والمنصات الحالية في صفحة كل تطبيق قبل الاختيار؛ ولم يُختبر أي منها مقابل lucinate.",
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يتضمن lucinate نموذجًا لغويًا؟",
            a: "لا. بحسب صفحة التثبيت وREADME يتصل ببوابة أو نقطة نهاية تشغّلها بالفعل، مثل OpenClaw أو Hermes Agent أو Ollama أو vLLM أو LM Studio أو llamafile.",
          },
          {
            q: "هل يمكنني إيقاف فحص التحديثات؟",
            a: "نعم. يقول README إن الفحص اليومي إلى lucinate.ai مفعَّل افتراضيًا ويمكن إيقافه في /settings أو بالمتغير LUCINATE_DISABLE_UPDATE_CHECK=1.",
          },
          {
            q: "ماذا تفعل البادئة !؟",
            a: "تنفّذ بقية السطر كأمر shell على جهازك أنت؛ و!! تنفّذه على مضيف البوابة، وبحسب README تقرر سياسة الأمان في البوابة ما هو مسموح.",
          },
          {
            q: "هل يعمل /think مع Ollama؟",
            a: "ليس بعد. تذكر ملاحظات الواجهة الخلفية أن /think على الخوادم المتوافقة مع OpenAI فجوة معروفة، ويحدده README بأنه لـ OpenClaw فقط.",
          },
          {
            q: "من يصنع lucinate وأين أبلّغ عن المشكلات؟",
            a: "لا يذكر الموقع ولا المستودع أي شركة. تُرسل الأخطاء والأفكار إلى [متتبع المشكلات على GitHub](https://github.com/lucinate-ai/lucinate/issues).",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "lucinate عميل دردشة مجاني للطرفية بترخيص Apache-2.0 يمنح واجهة تُدار بلوحة المفاتيح لـ OpenClaw وHermes Agent والخوادم المتوافقة مع OpenAI، ويحدد README أي الميزات تتبع أي واجهة خلفية. في المقابل لا يأتي بنموذج، وتعمل عدة أوامر على واجهة خلفية واحدة فقط، والتثبيت بسطر الأوامر أو بسكربت، وفحص التحديثات اليومي مفعَّل افتراضيًا، ولا يُذكر صانع، ولم تختبر PromptQuorum أيًّا من ادعاءاته. يناسب مستخدمي الطرفية الذين يشغّلون أحد الخوادم المدعومة؛ ومن يريد برنامجًا يعمل دون خادم منفصل فعليه أن ينظر أولًا في البدائل أعلاه.",
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع lucinate](https://lucinate.ai) — وصف المنتج وصفحة التثبيت، اطلعنا عليهما في 25 ديسمبر 2026.",
          "[ملف README لـ lucinate](https://github.com/lucinate-ai/lucinate#readme) — الواجهات الخلفية والأوامر والإعدادات والترخيص، اطلعنا عليه في 25 ديسمبر 2026.",
          "[ملاحظات الواجهة الخلفية للخوادم المتوافقة مع OpenAI](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md) — الفجوات المعروفة، اطلعنا عليها في 25 ديسمبر 2026.",
          "[صفحة الخصوصية](https://lucinate.ai/privacy) — النطاق والتاريخ، اطلعنا عليها في 25 ديسمبر 2026.",
          "[الإصدار v1.29.0](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0) — الأرشيفات وتاريخ النشر، 13 ديسمبر 2026.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة aichat](/ar/power-local-llm/aichat-review) — أداة دردشة ذكاء اصطناعي في الطرفية لعدة واجهات خلفية محلية.",
          "[مراجعة apfel](/ar/power-local-llm/apfel-review) — أداة سطر أوامر وخادم محلي للنموذج المدمج في macOS.",
          "[مراجعة Fabric](/ar/power-local-llm/fabric-review) — مكتبة قابلة لإعادة الاستخدام من مطالبات المهام للطرفية.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.",
        ],
      },
    },
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "lucinate 点评：不自带模型的终端 AI 聊天客户端",
    seoTitle: "lucinate 点评：不自带模型，需先部署服务器",
    intro: "lucinate 是一款免费（Apache-2.0）的终端聊天客户端，支持 macOS、Windows 和 Linux，可与 OpenClaw 或 Hermes Agent 网关，或 Ollama 等兼容 OpenAI 的服务器通信。本点评依据官方网站、项目的 README 和后端说明以及 v1.29.0 版本，于 2026 年 12 月 25 日查阅；PromptQuorum 没有安装或测试过 lucinate。",
    metaDescription: "lucinate 是免费的终端聊天客户端，自身不带模型，可连接 OpenClaw、Hermes Agent 或 Ollama 类服务器。本文介绍配置、限制与替代方案。",
    twitterDescription: "lucinate 点评：免费的终端聊天客户端，自身不带模型。需先运行什么、哪些功能依赖哪个后端，以及未经验证之处。",
    audience: "想知道 lucinate 需要先准备什么才能使用、哪些功能依赖哪个后端、默认会发送什么，以及资料对哪些说法尚未证实的终端用户。",
    readTime: "阅读约7分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lucinate 点评",
    targetKeywords: [
      "lucinate 点评",
      "lucinate 终端 聊天客户端",
      "终端 ai 聊天 ollama",
      "openclaw 终端客户端",
      "hermes agent 终端客户端",
      "兼容 openai 的 tui 客户端",
      "lucinate 安装",
    ],
    leadAnswerBlock: "**lucinate（1.29.0 版）是一款免费的终端聊天客户端，自身不带任何 AI 模型。** **它连接 OpenClaw 或 Hermes Agent 网关，或 Ollama 等兼容 OpenAI 的服务器，因此必须先运行其中之一。**",
    quickAnswerTop: {
      zh: {
        question: "lucinate 能工作之前，我需要先运行什么？",
        answer: "需要一个后端：OpenClaw 网关、Hermes Agent 网关，或 Ollama、vLLM、LM Studio、llamafile 等任何兼容 OpenAI 的端点。lucinate 不附带模型，README 还把若干功能标为仅部分后端可用。",
        bullets: [
          "采用 Apache-2.0 许可，免费；可通过 Homebrew、安装脚本、go install 或源码安装。",
          "/think、令牌统计和 cron 浏览器等命令标注为仅限 OpenClaw；房间仅限 Hermes。",
          "向 lucinate.ai 的每日更新检查默认开启；README 称没有遥测。",
          "前缀 ! 会在聊天中在你的电脑上执行 shell 命令。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "快速回答",
        anchor: "quick-answer",
      },
      {
        label: "安装 lucinate 之前",
        anchor: "before-you-install",
      },
      {
        label: "lucinate 是什么？",
        anchor: "what-is-lucinate",
      },
      {
        label: "获取方式",
        anchor: "get-it",
      },
      {
        label: "运行要求",
        anchor: "requirements",
      },
      {
        label: "资料确认的功能",
        anchor: "key-features",
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy",
      },
      {
        label: "适合谁使用",
        anchor: "who-should-use",
      },
      {
        label: "我们无法核实的内容",
        anchor: "who-should-not-use",
      },
      {
        label: "竞品与替代方案",
        anchor: "vs-alternatives",
      },
      {
        label: "常见问题",
        anchor: "faq",
      },
      {
        label: "结论",
        anchor: "verdict",
      },
      {
        label: "资料来源",
        anchor: "sources",
      },
      {
        label: "相关阅读",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "lucinate 是一款免费的终端聊天客户端，可连接 OpenClaw、Hermes Agent 或任何兼容 OpenAI 的服务器，自身不带 AI 模型。",
          },
          {
            type: "plain-terms",
            text: "安装程序，添加一个你已在运行的服务器的连接，然后在终端里与它的智能体聊天，回复以流式显示，用键盘操作。",
          },
        ],
        items: [
          "维护情况：最新版本 1.29.0 发布于 2026 年 12 月 13 日，之后的提交均为依赖更新，因此不适用项目停更警告。",
          "模型：不附带；连接 OpenClaw、Hermes Agent 或 Ollama、vLLM、LM Studio、llamafile 等兼容 OpenAI 的服务器。",
          "平台：macOS、Windows 和 Linux，为命令行程序。",
          "许可：Apache-2.0。",
          "作者：网站和代码仓库均未写明公司、地址或国家。",
        ],
        callouts: [
          {
            type: "note",
            text: "本点评依据 lucinate 的网站、README、后端说明和版本发布页，于 2026 年 12 月 25 日查阅。PromptQuorum 没有安装、运行或测量过 lucinate，因此不评估它与各后端配合得如何。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 lucinate 之前",
        content: "**在后端运行起来之前 lucinate 没有任何用处，而且有些命令只在某一个后端上可用，请先搭好服务器并确认能用哪些功能。**",
        items: [
          "标题没有说明的一点：据[安装页面](https://lucinate.ai/install)和 [README](https://github.com/lucinate-ai/lucinate#readme)，lucinate 不附带模型，只连接你已在运行的网关或端点。",
          "已知限制：/think、令牌与费用统计和 cron 浏览器标注为仅限 OpenClaw，房间仅限 Hermes，[后端说明](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md)把兼容 OpenAI 的服务器上的 /think 列为已知缺口。",
          "请注意：前缀 ! 会在聊天中在你的电脑上执行 shell 命令，!! 则在网关主机上执行；安装页面提供把脚本传给 shell 执行的方式（请先阅读脚本，或改用 Homebrew 或发布包），并且向 lucinate.ai 的更新检查默认开启。",
          "替代方案：其他面向终端的 AI 聊天和提示词工具有 [aichat](/zh/power-local-llm/aichat-review)、[apfel](/zh/power-local-llm/apfel-review) 和 [Fabric](/zh/power-local-llm/fabric-review)。",
          "本页补充的内容：把哪些功能依赖哪个后端、需要先运行什么集中在一处。",
        ],
        note: "查阅于 2026 年 12 月 25 日；PromptQuorum 没有安装或测试过 lucinate。",
      },
      overview: {
        id: "what-is-lucinate",
        title: "lucinate 是什么？",
        content: [
          "**lucinate 是一款终端聊天客户端：以流式方式显示带 Markdown 的回复，保留对话历史，并可管理智能体，全部通过键盘完成。** 据 README，它支持三种连接：通过 WebSocket 连接的 OpenClaw 网关、Hermes Agent 网关，以及任何兼容 OpenAI 的 `/v1/chat/completions` 端点。项目发布在 [lucinate.ai](https://lucinate.ai)，代码在 [lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate)。",
          "README 将其描述为“没有文件浏览器，没有任务看板，没有仪表盘。只有聊天。”除普通聊天外，它还列出消息排队、来自 `~/.agents/skills/` 的本地智能体技能、可保存的多步骤例程，OpenClaw 上的工具调用卡片和标题栏令牌计数，以及 Hermes 上称为房间的托管群聊。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: ["**lucinate 通过命令行安装，发布页提供的是压缩包而不是安装程序。**"],
        columns: ["选项", "获取方式"],
        rows: [
          {
            "选项": "Homebrew（macOS、Linux）",
            "获取方式": "先 `brew trust --formula lucinate-ai/tap/lucinate`，再 `brew install lucinate-ai/tap/lucinate`",
          },
          {
            "选项": "脚本（macOS、Linux）",
            "获取方式": "README 中的 curl 命令，把安装脚本传给 shell 执行",
          },
          {
            "选项": "脚本（Windows）",
            "获取方式": "README 中的 PowerShell 命令，把安装脚本传给 PowerShell 执行",
          },
          {
            "选项": "Go",
            "获取方式": "使用 Go 1.26 或更高版本执行 `go install github.com/lucinate-ai/lucinate@latest`",
          },
          {
            "选项": "压缩包",
            "获取方式": "[v1.29.0 发布页](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0)上的 tar.gz 和 zip 文件",
          },
          {
            "选项": "价格",
            "获取方式": "免费",
          },
          {
            "选项": "官方网站",
            "获取方式": "[lucinate.ai](https://lucinate.ai)",
          },
          {
            "选项": "源代码",
            "获取方式": "[github.com/lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate)（Apache-2.0）",
          },
        ],
        note: "查阅的版本：1.29.0，据 GitHub 发布页发布于 2026 年 12 月 13 日；之后的提交为依赖更新。命令以 2026 年 12 月 25 日的 README 为准。",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "运行要求",
        content: ["**lucinate 没有列出自身的硬件要求；你所连接的服务器决定了电脑需要什么。**"],
        columns: ["项目", "资料所述"],
        rows: [
          {
            "项目": "操作系统",
            "资料所述": "macOS、Windows、Linux（命令行程序）",
          },
          {
            "项目": "后端",
            "资料所述": "OpenClaw 网关、Hermes Agent 网关，或 Ollama、vLLM、LM Studio、llamafile 等兼容 OpenAI 的服务器",
          },
          {
            "项目": "模型",
            "资料所述": "不附带；由后端提供",
          },
          {
            "项目": "Go",
            "资料所述": "1.26 或更高版本，仅用于 go install 或从源码构建",
          },
          {
            "项目": "配对（OpenClaw）",
            "资料所述": "首次运行时的设备配对，需在网关主机上用 openclaw 命令批准",
          },
          {
            "项目": "Hermes 网关",
            "资料所述": "README 中的默认地址是 http://localhost:9119，连接时 lucinate 会要求输入网关令牌",
          },
          {
            "项目": "网络",
            "资料所述": "仅云端后端和可选的每日更新检查需要",
          },
        ],
        note: "资料中没有任何后端的速度数字。内存和显卡需求取决于你的服务器所运行的模型，未经核实。",
      },
      features: {
        id: "key-features",
        title: "资料确认的功能",
        content: ["**以下内容均来自 lucinate 网站或 README，均未经测试。**"],
        items: [
          "**后端。** 保存的连接可指向 OpenClaw、Hermes Agent 或兼容 OpenAI 的服务器，用 /connections 切换。",
          "**终端聊天。** 流式回复、Markdown 渲染、回复期间的消息排队、鼠标滚动和选中即复制。",
          "**智能体与技能。** 可在界面中创建和删除智能体，并把 `~/.agents/skills/` 中的本地技能作为斜杠命令加载。",
          "**例程。** 保存多步骤提示词序列，并用 /routine 重放，可手动逐步执行，也可在每次回复后自动前进。",
          "**OpenClaw 专属功能。** 工具调用卡片、实时令牌统计、用 /think 调整思考级别以及 cron 任务浏览器，均标注为仅限 OpenClaw。",
          "**Hermes 房间。** 由两到六个 Hermes 配置文件组成的托管群聊，网关限制为三轮或十条成员消息。",
          "**脚本化。** 提供 `lucinate ask` 和 `lucinate rooms` 子命令，可在界面之外使用。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**README 称 lucinate 每天从 lucinate.ai 获取一个很小的清单来检查更新，默认开启，没有遥测，只有一次请求。** 可在 /settings 中设置或用环境变量 LUCINATE_DISABLE_UPDATE_CHECK=1 关闭该检查。",
          "对于 OpenClaw，配对会把设备身份密钥和令牌存放在 `~/.lucinate/identity` 下。lucinate.ai 上的隐私页面是为 iPhone、iPad 和 Mac 应用写的，最后更新于 2026 年 6 月 27 日；我们没有找到这类应用的上架信息，页面也没有写明公司或国家。",
        ],
        callouts: [
          {
            type: "note",
            text: "这些是作者的说法，不是审计结果。PromptQuorum 没有为此检查程序的网络流量或源代码，已连接的服务器或云端模型如何处理你的消息取决于该服务器。",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁使用",
        items: [
          "**已在运行 OpenClaw、Hermes Agent 或 Ollama 的终端用户**，想要一个键盘操作的聊天客户端。",
          "**想用一个客户端连接多个后端的人**，并通过保存的连接来切换。",
          "**熟悉命令行的读者**，能用 Homebrew 或脚本安装，并愿意先阅读脚本内容。",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "我们无法核实的内容",
        items: [
          "**与任何后端配合得如何。** PromptQuorum 没有把它连到任何后端，资料中也没有速度或质量数字。",
          "**兼容 OpenAI 的服务器上的功能。** /think 在那里是已知缺口，若干命令仅限 OpenClaw。",
          "**网络与隐私说法。** “无遥测”的说法未与源代码或网络流量核对。",
          "**作者信息。** 没有写明公司、地址或国家，隐私页面针对的是我们找不到的应用。",
          "**shell 前缀的安全性。** ! 和 !! 在你的电脑或网关上能做什么，未经测试。",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: ["应用", "平台", "价格 / 许可证", "主要区别"],
        rows: [
          {
            "应用": "[aichat](/zh/power-local-llm/aichat-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "支持多个本地后端的终端 AI 聊天",
          },
          {
            "应用": "[apfel](/zh/power-local-llm/apfel-review)",
            "平台": "仅限 Mac（macOS 26 或更高，Apple Silicon）",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "面向 macOS 内置设备端模型的命令行工具和兼容 OpenAI 的本地服务器",
          },
          {
            "应用": "[Fabric](/zh/power-local-llm/fabric-review)",
            "平台": "Windows、Mac、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "可复用的任务提示词库，用你自选的模型运行",
          },
        ],
        note: "选择前请在各应用自己的页面上比较当前的价格、许可证和平台；它们都没有与 lucinate 对比测试过。",
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "lucinate 自带语言模型吗？",
            a: "不带。据安装页面和 README，它连接你已在运行的网关或端点，例如 OpenClaw、Hermes Agent、Ollama、vLLM、LM Studio 或 llamafile。",
          },
          {
            q: "可以关闭更新检查吗？",
            a: "可以。据 README，向 lucinate.ai 的每日检查默认开启，可在 /settings 中或用 LUCINATE_DISABLE_UPDATE_CHECK=1 关闭。",
          },
          {
            q: "前缀 ! 有什么作用？",
            a: "它把该行其余部分作为 shell 命令在你自己的电脑上执行；!! 则在网关主机上执行，据 README，哪些命令被允许由网关的安全策略决定。",
          },
          {
            q: "/think 能配合 Ollama 使用吗？",
            a: "暂时不能。后端说明把兼容 OpenAI 的服务器上的 /think 列为已知缺口，README 也把它标为仅限 OpenClaw。",
          },
          {
            q: "lucinate 由谁制作，问题该在哪里反馈？",
            a: "网站和代码仓库均未写明公司。错误和想法请提交到 [GitHub 问题页](https://github.com/lucinate-ai/lucinate/issues)。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "lucinate 是一款免费、Apache-2.0 许可的终端聊天客户端，为 OpenClaw、Hermes Agent 和兼容 OpenAI 的服务器提供统一的键盘操作界面，README 也标明了哪些功能属于哪个后端。另一方面，它不自带模型，若干命令只在某一个后端上可用，安装靠命令行或脚本，每日更新检查默认开启，没有写明作者，而且 PromptQuorum 没有测试其任何说法。它适合已在运行受支持服务器的终端用户；如果你想要不依赖单独服务器就能工作的程序，请先看上面的替代方案。",
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[lucinate 官方网站](https://lucinate.ai) — 产品说明和安装页面，查阅于 2026 年 12 月 25 日。",
          "[lucinate README](https://github.com/lucinate-ai/lucinate#readme) — 后端、命令、设置和许可证，查阅于 2026 年 12 月 25 日。",
          "[兼容 OpenAI 服务器的后端说明](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md) — 已知缺口，查阅于 2026 年 12 月 25 日。",
          "[隐私页面](https://lucinate.ai/privacy) — 适用范围和日期，查阅于 2026 年 12 月 25 日。",
          "[v1.29.0 版本](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0) — 压缩包和发布日期，2026 年 12 月 13 日。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[aichat 点评](/zh/power-local-llm/aichat-review) — 支持多个本地后端的终端 AI 聊天工具。",
          "[apfel 点评](/zh/power-local-llm/apfel-review) — 面向 macOS 设备端模型的命令行工具和本地服务器。",
          "[Fabric 点评](/zh/power-local-llm/fabric-review) — 面向终端的可复用任务提示词库。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。",
        ],
      },
    },
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Coding Assistants",
    title: "lucinate 리뷰: 모델을 내장하지 않은 터미널 AI 채팅 클라이언트",
    seoTitle: "lucinate 리뷰: 모델 미내장, 서버를 먼저 준비",
    intro: "lucinate는 OpenClaw나 Hermes Agent 게이트웨이, 또는 Ollama 같은 OpenAI 호환 서버와 통신하는 macOS, Windows, Linux용 무료(Apache-2.0) 터미널 채팅 클라이언트입니다. 이 리뷰는 공식 사이트, 프로젝트의 README와 백엔드 문서, v1.29.0 릴리스를 2026년 12월 25일에 확인한 내용을 바탕으로 하며, PromptQuorum은 lucinate를 설치하거나 테스트하지 않았습니다.",
    metaDescription: "lucinate는 자체 모델이 없는 무료 터미널 채팅 클라이언트로, OpenClaw, Hermes Agent, Ollama 같은 서버에 연결합니다. 설정 방법과 제한을 살펴봅니다.",
    twitterDescription: "lucinate 리뷰: 자체 모델이 없는 무료 터미널 채팅 클라이언트. 먼저 실행할 것, 백엔드별 기능 차이, 미확인 사항.",
    audience: "lucinate가 작동하려면 무엇이 필요한지, 어떤 기능이 어떤 백엔드에 달려 있는지, 기본으로 무엇을 보내는지, 그리고 자료가 확인하지 않은 주장이 무엇인지 알고 싶은 터미널 사용자.",
    readTime: "7분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "lucinate 리뷰",
    targetKeywords: [
      "lucinate 리뷰",
      "lucinate 터미널 채팅 클라이언트",
      "터미널 ai 채팅 ollama",
      "openclaw 터미널 클라이언트",
      "hermes agent 터미널 클라이언트",
      "openai 호환 tui 클라이언트",
      "lucinate 설치",
    ],
    leadAnswerBlock: "**lucinate(버전 1.29.0)는 자체 AI 모델을 내장하지 않은 무료 터미널 채팅 클라이언트입니다.** **OpenClaw나 Hermes Agent 게이트웨이, 또는 Ollama 같은 OpenAI 호환 서버에 연결하므로, 그중 하나를 먼저 실행해 두어야 합니다.**",
    quickAnswerTop: {
      ko: {
        question: "lucinate가 무언가를 하기 전에 무엇을 실행해 두어야 하나요?",
        answer: "백엔드가 필요합니다. OpenClaw 게이트웨이, Hermes Agent 게이트웨이, 또는 Ollama, vLLM, LM Studio, llamafile 같은 OpenAI 호환 엔드포인트 중 하나입니다. lucinate는 모델을 내장하지 않으며, README는 여러 기능이 일부 백엔드에서만 작동한다고 표시합니다.",
        bullets: [
          "Apache-2.0으로 무료이며 Homebrew, 설치 스크립트, go install, 소스로 설치합니다.",
          "/think, 토큰 통계, cron 브라우저 같은 명령은 OpenClaw 전용, 룸은 Hermes 전용으로 표시됩니다.",
          "lucinate.ai로 보내는 하루 한 번의 업데이트 확인이 기본으로 켜져 있으며, README는 텔레메트리가 없다고 밝힙니다.",
          "접두사 !는 채팅에서 내 컴퓨터의 셸 명령을 실행합니다.",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "빠른 답변",
        anchor: "quick-answer",
      },
      {
        label: "lucinate 설치 전에",
        anchor: "before-you-install",
      },
      {
        label: "lucinate란 무엇인가",
        anchor: "what-is-lucinate",
      },
      {
        label: "입수 방법",
        anchor: "get-it",
      },
      {
        label: "요구 사항",
        anchor: "requirements",
      },
      {
        label: "자료로 확인된 기능",
        anchor: "key-features",
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy",
      },
      {
        label: "이런 분께 적합",
        anchor: "who-should-use",
      },
      {
        label: "확인하지 못한 내용",
        anchor: "who-should-not-use",
      },
      {
        label: "경쟁 제품과 대안",
        anchor: "vs-alternatives",
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq",
      },
      {
        label: "총평",
        anchor: "verdict",
      },
      {
        label: "출처",
        anchor: "sources",
      },
      {
        label: "관련 글",
        anchor: "related-reading",
      },
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "lucinate는 OpenClaw, Hermes Agent 또는 OpenAI 호환 서버에 연결하는, 자체 AI 모델이 없는 무료 터미널 채팅 클라이언트입니다.",
          },
          {
            type: "plain-terms",
            text: "프로그램을 설치하고 이미 실행 중인 서버에 대한 연결을 추가한 뒤, 터미널에서 그 서버의 에이전트와 채팅합니다. 응답은 스트리밍으로 표시되고 키보드로 조작합니다.",
          },
        ],
        items: [
          "유지보수: 최신 릴리스인 버전 1.29.0은 2026년 12월 13일이고 이후 커밋은 의존성 업데이트이므로, 방치 프로젝트 경고는 해당하지 않습니다.",
          "모델: 내장하지 않음. OpenClaw, Hermes Agent 또는 Ollama, vLLM, LM Studio, llamafile 같은 OpenAI 호환 서버에 연결합니다.",
          "플랫폼: macOS, Windows, Linux용 명령줄 프로그램.",
          "라이선스: Apache-2.0.",
          "제작자: 사이트와 저장소 어디에도 회사, 주소, 국가가 적혀 있지 않습니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "이 리뷰는 lucinate의 사이트, README, 백엔드 문서, 릴리스 페이지를 2026년 12월 25일에 확인한 내용을 바탕으로 합니다. PromptQuorum은 lucinate를 설치, 실행, 측정하지 않았으므로 각 백엔드와 얼마나 잘 맞는지는 평가하지 않습니다.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "lucinate 설치 전에",
        content: "**lucinate는 백엔드가 실행되기 전에는 쓸모가 없고 일부 명령은 한 백엔드에서만 작동하므로, 서버를 먼저 준비하고 쓸 수 있는 기능을 확인하세요.**",
        items: [
          "제목에 나오지 않는 점: [설치 페이지](https://lucinate.ai/install)와 [README](https://github.com/lucinate-ai/lucinate#readme)에 따르면 lucinate는 모델을 내장하지 않고, 이미 실행 중인 게이트웨이나 엔드포인트에 연결합니다.",
          "알려진 제한: /think, 토큰과 비용 통계, cron 브라우저는 OpenClaw 전용, 룸은 Hermes 전용으로 표시되며, [백엔드 문서](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md)는 OpenAI 호환 서버에서의 /think를 알려진 공백으로 올려 두었습니다.",
          "주의: 접두사 !는 채팅에서 내 컴퓨터의 셸 명령을 실행하고 !!는 게이트웨이 호스트에서 실행합니다. 설치 페이지에는 셸로 넘겨 실행하는 스크립트가 있으니 먼저 내용을 읽거나 Homebrew나 릴리스 압축 파일을 쓰세요. lucinate.ai로 보내는 업데이트 확인도 기본으로 켜져 있습니다.",
          "대안: 터미널용 AI 채팅과 프롬프트 도구로 [aichat](/ko/power-local-llm/aichat-review), [apfel](/ko/power-local-llm/apfel-review), [Fabric](/ko/power-local-llm/fabric-review)이 있습니다.",
          "이 페이지가 더하는 것: 어떤 기능이 어떤 백엔드를 필요로 하는지와 먼저 실행할 것을 한곳에 모았습니다.",
        ],
        note: "2026년 12월 25일에 확인했습니다. PromptQuorum은 lucinate를 설치하거나 테스트하지 않았습니다.",
      },
      overview: {
        id: "what-is-lucinate",
        title: "lucinate란 무엇인가",
        content: [
          "**lucinate는 터미널 채팅 클라이언트로, 마크다운이 적용된 스트리밍 응답을 보여 주고 대화 기록을 유지하며 에이전트 관리까지 모두 키보드로 할 수 있습니다.** README에 따르면 세 가지 연결을 지원합니다. WebSocket을 통한 OpenClaw 게이트웨이, Hermes Agent 게이트웨이, 그리고 OpenAI 호환 `/v1/chat/completions` 엔드포인트입니다. 프로젝트는 [lucinate.ai](https://lucinate.ai)에서 공개되며 코드는 [lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate)에 있습니다.",
          "README는 이를 \"파일 브라우저도, 작업 보드도, 대시보드도 없다. 그저 채팅뿐\"이라고 설명합니다. 일반 채팅 외에 메시지 대기열, `~/.agents/skills/`의 로컬 에이전트 스킬, 저장할 수 있는 여러 단계의 루틴, OpenClaw에서의 도구 호출 카드와 헤더의 토큰 카운터, Hermes에서 룸이라 부르는 호스팅형 그룹 채팅을 소개합니다.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "입수 방법",
        content: ["**lucinate는 명령줄로 설치하며, 릴리스 페이지에는 설치 프로그램 대신 압축 파일이 올라와 있습니다.**"],
        columns: ["옵션", "입수 방법"],
        rows: [
          {
            "옵션": "Homebrew(macOS, Linux)",
            "입수 방법": "`brew trust --formula lucinate-ai/tap/lucinate` 후 `brew install lucinate-ai/tap/lucinate`",
          },
          {
            "옵션": "스크립트(macOS, Linux)",
            "입수 방법": "README의 curl 명령으로 설치 스크립트를 셸에 전달",
          },
          {
            "옵션": "스크립트(Windows)",
            "입수 방법": "README의 PowerShell 명령으로 설치 스크립트를 PowerShell에 전달",
          },
          {
            "옵션": "Go",
            "입수 방법": "Go 1.26 이상에서 `go install github.com/lucinate-ai/lucinate@latest`",
          },
          {
            "옵션": "압축 파일",
            "입수 방법": "[v1.29.0 릴리스 페이지](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0)의 tar.gz와 zip",
          },
          {
            "옵션": "가격",
            "입수 방법": "무료",
          },
          {
            "옵션": "웹사이트",
            "입수 방법": "[lucinate.ai](https://lucinate.ai)",
          },
          {
            "옵션": "소스 코드",
            "입수 방법": "[github.com/lucinate-ai/lucinate](https://github.com/lucinate-ai/lucinate) (Apache-2.0)",
          },
        ],
        note: "확인한 버전: 1.29.0, GitHub 릴리스 페이지에 따르면 2026년 12월 13일에 공개되었고 이후 커밋은 의존성 업데이트입니다. 명령은 2026년 12월 25일 기준 README에 적힌 대로입니다.",
      },
      requirements: {
        id: "requirements",
        itemHeadings: true,
        title: "요구 사항",
        content: ["**lucinate 자체의 하드웨어 요구 사항은 적혀 있지 않으며, 연결하는 서버가 내 컴퓨터에 필요한 사양을 정합니다.**"],
        columns: ["항목", "자료의 설명"],
        rows: [
          {
            "항목": "운영체제",
            "자료의 설명": "macOS, Windows, Linux(명령줄 프로그램)",
          },
          {
            "항목": "백엔드",
            "자료의 설명": "OpenClaw 게이트웨이, Hermes Agent 게이트웨이, 또는 Ollama, vLLM, LM Studio, llamafile 같은 OpenAI 호환 서버",
          },
          {
            "항목": "모델",
            "자료의 설명": "내장하지 않음. 백엔드가 제공",
          },
          {
            "항목": "Go",
            "자료의 설명": "버전 1.26 이상, go install 또는 소스 빌드에만 필요",
          },
          {
            "항목": "페어링(OpenClaw)",
            "자료의 설명": "첫 실행 때의 기기 페어링. 게이트웨이 호스트에서 openclaw 명령으로 승인",
          },
          {
            "항목": "Hermes 게이트웨이",
            "자료의 설명": "README의 기본 주소는 http://localhost:9119이며, 연결할 때 lucinate가 게이트웨이 토큰을 요청",
          },
          {
            "항목": "인터넷",
            "자료의 설명": "클라우드 백엔드와 선택 사항인 하루 한 번의 업데이트 확인에만 필요",
          },
        ],
        note: "자료에는 어느 백엔드의 속도 수치도 없습니다. 메모리와 그래픽 요구 사항은 서버가 실행하는 모델에 따라 다르며 확인하지 않았습니다.",
      },
      features: {
        id: "key-features",
        title: "자료로 확인된 기능",
        content: ["**아래 내용은 모두 lucinate 사이트나 README에서 가져온 것이며, 어느 것도 테스트하지 않았습니다.**"],
        items: [
          "**백엔드.** OpenClaw, Hermes Agent, OpenAI 호환 서버에 대한 저장된 연결을 /connections로 전환합니다.",
          "**터미널 채팅.** 스트리밍 응답, 마크다운 렌더링, 응답이 오는 동안의 메시지 대기열, 마우스 스크롤, 선택 시 복사.",
          "**에이전트와 스킬.** 인터페이스에서 에이전트를 만들고 삭제할 수 있으며, `~/.agents/skills/`의 로컬 스킬을 슬래시 명령으로 불러옵니다.",
          "**루틴.** 여러 단계의 프롬프트 흐름을 저장하고 /routine으로 재생합니다. 수동으로 한 단계씩 진행하거나 응답마다 자동으로 넘어갈 수 있습니다.",
          "**OpenClaw 전용 기능.** 도구 호출 카드, 실시간 토큰 통계, /think로 하는 사고 수준 조절, cron 작업 브라우저가 있으며 모두 OpenClaw 전용으로 표시됩니다.",
          "**Hermes 룸.** 2~6개의 Hermes 프로필로 이루어진 호스팅형 그룹 채팅으로, 게이트웨이가 3라운드 또는 멤버 메시지 10개로 제한합니다.",
          "**스크립팅.** 인터페이스 밖에서 쓸 수 있는 `lucinate ask`와 `lucinate rooms` 하위 명령이 있습니다.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**README에 따르면 lucinate는 lucinate.ai에서 작은 매니페스트를 받아 하루에 한 번 업데이트를 확인하며, 이는 기본으로 켜져 있고 텔레메트리는 없이 요청 한 번뿐이라고 합니다.** /settings의 설정 또는 환경 변수 LUCINATE_DISABLE_UPDATE_CHECK=1로 확인을 끌 수 있습니다.",
          "OpenClaw에서는 페어링 시 기기 식별 키와 토큰이 `~/.lucinate/identity`에 저장됩니다. lucinate.ai의 개인정보 페이지는 iPhone, iPad, Mac 앱을 위해 쓰여 있고 마지막 갱신일은 2026년 6월 27일입니다. 그런 앱의 등록 정보는 찾지 못했고, 페이지에는 회사나 국가가 적혀 있지 않습니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "이는 제작자의 설명이지 감사 결과가 아닙니다. PromptQuorum은 이를 확인하려고 프로그램의 네트워크 트래픽이나 소스 코드를 점검하지 않았으며, 연결된 서버나 클라우드 모델이 메시지를 어떻게 다루는지는 그 서버에 달려 있습니다.",
          },
        ],
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "이런 분께 적합",
        items: [
          "**이미 OpenClaw, Hermes Agent, Ollama를 실행 중인 터미널 사용자**로, 키보드로 조작하는 채팅 클라이언트를 원하는 사람.",
          "**여러 백엔드를 하나의 클라이언트로 쓰고 싶은 사람**으로, 저장된 연결로 전환하려는 사람.",
          "**명령줄에 익숙한 독자**로, Homebrew나 스크립트 설치와 스크립트 내용을 먼저 읽는 일이 부담스럽지 않은 사람.",
        ],
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "확인하지 못한 내용",
        items: [
          "**각 백엔드와의 궁합.** PromptQuorum은 어느 백엔드에도 연결하지 않았고, 자료에도 속도나 품질 수치가 없습니다.",
          "**OpenAI 호환 서버에서의 기능.** /think는 그곳에서 알려진 공백이며 여러 명령은 OpenClaw 전용입니다.",
          "**네트워크와 개인정보 설명.** 텔레메트리가 없다는 주장은 소스 코드나 네트워크 트래픽과 대조하지 않았습니다.",
          "**제작자 정보.** 회사, 주소, 국가가 적혀 있지 않고 개인정보 페이지는 찾지 못한 앱을 대상으로 합니다.",
          "**셸 접두사의 안전성.** !와 !!가 내 컴퓨터나 게이트웨이에서 무엇을 할 수 있는지는 테스트하지 않았습니다.",
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 제품과 대안",
        columns: ["앱", "플랫폼", "가격 / 라이선스", "주요 차이"],
        rows: [
          {
            "앱": "[aichat](/ko/power-local-llm/aichat-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "여러 로컬 백엔드를 지원하는 터미널 AI 채팅",
          },
          {
            "앱": "[apfel](/ko/power-local-llm/apfel-review)",
            "플랫폼": "Mac 전용(macOS 26 이상, Apple Silicon)",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "macOS에 포함된 온디바이스 모델용 명령줄 도구이자 OpenAI 호환 로컬 서버",
          },
          {
            "앱": "[Fabric](/ko/power-local-llm/fabric-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "원하는 모델로 실행하는 재사용 가능한 작업 프롬프트 라이브러리",
          },
        ],
        note: "고르기 전에 각 앱의 페이지에서 현재 가격, 라이선스, 플랫폼을 비교하세요. 어느 것도 lucinate와 직접 비교 테스트하지 않았습니다.",
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "lucinate에 언어 모델이 포함되어 있나요?",
            a: "아니요. 설치 페이지와 README에 따르면 OpenClaw, Hermes Agent, Ollama, vLLM, LM Studio, llamafile처럼 이미 실행 중인 게이트웨이나 엔드포인트에 연결합니다.",
          },
          {
            q: "업데이트 확인을 끌 수 있나요?",
            a: "네. README에 따르면 lucinate.ai로 보내는 하루 한 번의 확인은 기본으로 켜져 있으며 /settings 또는 LUCINATE_DISABLE_UPDATE_CHECK=1로 끌 수 있습니다.",
          },
          {
            q: "접두사 !는 무엇을 하나요?",
            a: "줄의 나머지를 내 컴퓨터에서 셸 명령으로 실행합니다. !!는 게이트웨이 호스트에서 실행하며, README에 따르면 무엇이 허용되는지는 게이트웨이의 보안 정책이 정합니다.",
          },
          {
            q: "/think가 Ollama에서 작동하나요?",
            a: "아직 아닙니다. 백엔드 문서는 OpenAI 호환 서버에서의 /think를 알려진 공백으로 올렸고, README도 OpenClaw 전용으로 표시합니다.",
          },
          {
            q: "lucinate는 누가 만들고, 문제는 어디에 알리나요?",
            a: "사이트와 저장소에는 회사 이름이 없습니다. 버그와 아이디어는 [GitHub 이슈 트래커](https://github.com/lucinate-ai/lucinate/issues)로 보내세요.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "총평",
        content: "lucinate는 OpenClaw, Hermes Agent, OpenAI 호환 서버에 키보드 중심의 단일 인터페이스를 제공하는 Apache-2.0 무료 터미널 채팅 클라이언트이며, README가 어떤 기능이 어떤 백엔드에 속하는지 표시해 둡니다. 반면 모델을 내장하지 않고, 여러 명령이 한 백엔드에서만 작동하며, 설치는 명령줄이나 스크립트로 하고, 하루 한 번의 업데이트 확인이 기본으로 켜져 있으며, 제작자가 밝혀져 있지 않고, PromptQuorum은 그 주장을 하나도 테스트하지 않았습니다. 지원되는 서버를 이미 실행 중인 터미널 사용자에게 맞습니다. 별도 서버 없이 작동하는 프로그램을 원한다면 먼저 위의 대안을 살펴보세요.",
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[lucinate 웹사이트](https://lucinate.ai) — 제품 설명과 설치 페이지. 2026년 12월 25일 확인.",
          "[lucinate README](https://github.com/lucinate-ai/lucinate#readme) — 백엔드, 명령, 설정, 라이선스. 2026년 12월 25일 확인.",
          "[OpenAI 호환 서버용 백엔드 문서](https://github.com/lucinate-ai/lucinate/blob/main/docs/backend_openai.md) — 알려진 공백. 2026년 12월 25일 확인.",
          "[개인정보 페이지](https://lucinate.ai/privacy) — 적용 범위와 날짜. 2026년 12월 25일 확인.",
          "[릴리스 v1.29.0](https://github.com/lucinate-ai/lucinate/releases/tag/v1.29.0) — 압축 파일과 공개일. 2026년 12월 13일.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[aichat 리뷰](/ko/power-local-llm/aichat-review) — 여러 로컬 백엔드를 지원하는 터미널 AI 채팅 도구.",
          "[apfel 리뷰](/ko/power-local-llm/apfel-review) — macOS 온디바이스 모델용 명령줄 도구와 로컬 서버.",
          "[Fabric 리뷰](/ko/power-local-llm/fabric-review) — 터미널용 재사용 가능한 작업 프롬프트 라이브러리.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 카탈로그.",
        ],
      },
    },
  },
}
