import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { starsFor } from '@/lib/power-local-llm/app-facts'
import { formatDisplayDate } from '@/lib/formatDisplayDate'

// Upstream facts read from the GitHub API, README, advisories and licence files on 2026-12-14.
const UPDATED = '2026-12-10'
const CHECKED = '2026-12-14'
const CREATED = '2026-02-09'
const ADVISORIES = '2026-10-04'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    designSkin: "hub",
    theme: "Local AI Agents & Tool Use",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-04-01",
    publishDate: "2026-09-19",
    dateModified: "2026-12-14",
    educationalLevel: "Intermediate",
    audience: "People who want to self-host a local AI server on their own Linux, Apple Silicon or Windows machine",
    primaryTerm: "DreamServer",
    title: "DreamServer (ODS) Review: Self-Hosted Local AI Server",
    seoTitle: "DreamServer (ODS) Review: Self-Hosted Local AI Server",
    heroImage: "/images/dreamserver-review-hero-en.webp",
    intro: "DreamServer is the former name of ODS, an installer that connects open-source AI services into one server you host yourself.",
    metaDescription: "DreamServer is now ODS by Osmantic: what the default install includes, which parts are optional, the security advisories and who the stack fits.",
    readTime: "7 min read",
    targetKeywords: [
      "DreamServer review",
      "Dream Server local AI",
      "ODS Osmantic Deployment System",
      "Osmantic ODS",
      "self-hosted local AI server",
    ],
    leadAnswerBlock: "**DreamServer, now called ODS (Osmantic Deployment System), is a free installer from Osmantic that sets up a local AI server on your own hardware.** It suits people who want a ready-wired stack and will keep it updated, because the current install source is an unsigned development branch.",
    quickAnswerTop: {
      en: {
        question: "What happened to DreamServer?",
        answer: "It continues as ODS. The repository is github.com/Osmantic/ODS and development is active.",
        bullets: [
          "Default install: local inference, a dashboard and a chat interface",
          "Voice, agents, RAG and image generation are optional add-ons",
          `Source version v3.0.0; last repository update ${formatDisplayDate(UPDATED, 'en')}`,
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "TL;DR",
        anchor: "tldr",
      },
      {
        label: "What Is DreamServer (ODS)?",
        anchor: "what-is-dreamserver",
      },
      {
        label: "Security Advisories and Updates",
        anchor: "security",
      },
      {
        label: "What Does ODS Install?",
        anchor: "what-dreamserver-does",
      },
      {
        label: "Install ODS",
        anchor: "download-links",
      },
      {
        label: "Platforms, Pricing and Licensing",
        anchor: "platform-and-licensing",
      },
      {
        label: "Release History",
        anchor: "dreamserver-history",
      },
      {
        label: "ODS vs. GPUStack",
        anchor: "dreamserver-vs-gpustack",
      },
      {
        label: "Who Should Use ODS?",
        anchor: "who-should-use",
      },
      {
        label: "Competitors and Alternatives",
        anchor: "competitors",
      },
      {
        label: "Frequently Asked Questions",
        anchor: "faq",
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
            text: "DreamServer is the former name of ODS, an installer that connects open-source AI services into one server you host yourself.",
          },
          {
            type: "plain-terms",
            text: "Instead of wiring a model server, chat page and tools together by hand, you run one script and switch on extras from a dashboard.",
          },
        ],
        items: [
          "ODS is the current name; the older releases were titled \"Dream Server\"",
          "Original code is Apache-2.0, but the bundled Portal assistant has its own ODS-only licence",
          "Free, with no account or subscription, according to the project",
          "Read the security notice below before installing or if you already run it",
        ],
        callouts: [
          {
            type: "warning",
            text: `Security: the project published five security advisories, starting on ${formatDisplayDate(ADVISORIES, 'en')}, one of them critical. The tagged release v3.0.0 is affected and the project says not to deploy it.`,
          },
        ],
      },
      overview: {
        id: "what-is-dreamserver",
        title: "What Is DreamServer (ODS)?",
        content: "**ODS is not a new inference engine: it is an installer and control layer around existing open-source software.** The installer detects your GPU, picks a model that fits, generates credentials and starts services that are already connected. Most services run in Docker.",
        items: [
          "Maintainer: [Osmantic](https://osmantic.com)",
          `Repository: [github.com/Osmantic/ODS](https://github.com/Osmantic/ODS), created ${formatDisplayDate(CREATED, 'en')}`,
          `Version reviewed: v3.0.0 (source version on the main branch)`,
          `Last repository update: ${formatDisplayDate(UPDATED, 'en')}`,
          `Community on ${formatDisplayDate(CHECKED, 'en')}: ${starsFor('en')('dreamserver')} GitHub stars, 1,173 forks, 361 open issues`,
          "Control: web dashboard and the `ods` command line",
        ],
      },
      security: {
        id: "security",
        title: "Security Advisories and Updates",
        content: "**The advisories are marked as fixed, but no tagged release contains all the fixes; get them from the main branch.** The critical one, [GHSA-vqpg-pvjj-4cmq](https://github.com/Osmantic/ODS/security/advisories/GHSA-vqpg-pvjj-4cmq), describes a dashboard admin API reachable without sign-in from the network and through DNS rebinding.",
        items: [
          "Severity as published: 1 critical, 2 high, 2 medium ([advisory list](https://github.com/Osmantic/ODS/security/advisories))",
          "`ods update` only refreshes container images; it does not apply code fixes",
          "To update, the [security policy](https://github.com/Osmantic/ODS/blob/main/ods/SECURITY.md) says to back up and run the newer installer over the existing one",
          "Do not uninstall or use `--force` to update: the project warns this removes chat history and accounts",
          "In-place upgrades between versions are not yet release-qualified, per the project",
        ],
      },
      features: {
        id: "what-dreamserver-does",
        title: "What Does ODS Install?",
        content: "**A default Core install is smaller than the full feature list suggests: inference, a dashboard, a chat interface and local operations.** Everything else is chosen in the installer menu or the Extensions page.",
        columns: [
          "Area",
          "Components",
          "Default",
        ],
        rows: [
          {
            Area: "Inference",
            Components: "llama-server, model router; vLLM as alternative",
            Default: "Core",
          },
          {
            Area: "Chat",
            Components: "Portal or [Open WebUI](/local-llms/open-webui-review)",
            Default: "Core",
          },
          {
            Area: "Agents",
            Components: "Hermes Agent, [n8n](/power-local-llm/n8n-review), OpenCode",
            Default: "Optional",
          },
          {
            Area: "Search and documents",
            Components: "Qdrant, SearXNG, Perplexica",
            Default: "Optional",
          },
          {
            Area: "Voice and images",
            Components: "Whisper, Kokoro, [ComfyUI](/power-local-llm/comfyui-review)",
            Default: "Optional",
          },
          {
            Area: "Privacy and monitoring",
            Components: "Privacy Shield, Token Spy, Langfuse",
            Default: "Optional",
          },
        ],
        note: "Portal runs on Apple Silicon Macs and on Ubuntu 24.04/26.04 or Debian 12 with systemd, including qualified WSL2 setups. Other hosts get Open WebUI. [LiteLLM](/power-local-llm/litellm-review) handles cloud and hybrid routing.",
      },
      downloadLinks: {
        id: "download-links",
        title: "Install ODS",
        content: "**The one-line installer pulls the main branch, which the project describes as unsigned and changing.** Inspect the script first; the project documents how in [Installer Trust](https://github.com/Osmantic/ODS/blob/main/ods/docs/INSTALLER_TRUST.md).",
        numberedItems: [
          {
            title: "Check the advisories",
            whyItMatters: "Choose what to install with the known problems in view.",
          },
          {
            title: "Linux or macOS: run `curl -fsSL https://install.osmantic.com/ods.sh | bash`",
            whyItMatters: "Needs Docker and Compose; macOS also needs Docker Desktop running.",
          },
          {
            title: "Windows: paste the PowerShell block from the README into a normal window",
            whyItMatters: "It prepares WSL2, Docker Desktop and Ubuntu; 40 GB of free disk is needed.",
          },
          {
            title: "Open the dashboard at `http://localhost:3001`",
            whyItMatters: "Add optional services and switch models there.",
          },
          {
            title: "Send a test message",
            whyItMatters: "The project notes that a loading dashboard does not prove the model answers.",
          },
        ],
        columns: [
          "Resource",
          "Link",
        ],
        rows: [
          {
            Resource: "Website",
            Link: "[osmantic.com](https://osmantic.com)",
          },
          {
            Resource: "Source code",
            Link: "[github.com/Osmantic/ODS](https://github.com/Osmantic/ODS)",
          },
          {
            Resource: "Windows guide",
            Link: "[Windows Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/WINDOWS-QUICKSTART.md)",
          },
          {
            Resource: "macOS guide",
            Link: "[macOS Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/MACOS-QUICKSTART.md)",
          },
        ],
        note: "This is a terminal install, not a desktop app. On installs that still need a model, a bootstrap model (Qwen3.5 2B, about 1.3 GB) lets you chat while the larger one downloads; the server then restarts and running requests need a retry.",
      },
      platformLicensing: {
        id: "platform-and-licensing",
        title: "Platforms, Pricing and Licensing",
        content: "**ODS itself costs nothing, and the project states that no cloud account or subscription is needed.** Cloud models, an optional Brave Search API and other external services bill under their own terms.",
        columns: [
          "Hardware",
          "Status stated by project",
        ],
        rows: [
          {
            Hardware: "Linux with NVIDIA",
            "Status stated by project": "Supported",
          },
          {
            Hardware: "Linux with AMD Strix Halo",
            "Status stated by project": "Supported",
          },
          {
            Hardware: "macOS on Apple Silicon (M1+)",
            "Status stated by project": "Supported",
          },
          {
            Hardware: "Windows via Docker Desktop + WSL2",
            "Status stated by project": "Supported",
          },
          {
            Hardware: "Intel Arc",
            "Status stated by project": "Experimental",
          },
          {
            Hardware: "AMD discrete GPU on Linux",
            "Status stated by project": "Experimental, not yet validated",
          },
        ],
        items: [
          "Licence: original ODS code is [Apache-2.0](https://github.com/Osmantic/ODS/blob/main/LICENSE)",
          "The bundled Portal runtime may be used and modified, also commercially, only as part of ODS ([licensing](https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md))",
          "Bundled services and model weights keep their own licences",
          "Without a suitable GPU, `./install.sh --cloud` from a source checkout routes models to cloud providers with your API keys",
        ],
        note: "Privacy, as the project describes it: no telemetry; local inference, chats and files stay on your hardware; web searches go to search providers; ODS checks GitHub for releases unless `DISABLE_UPDATE_CHECK=true`.",
      },
      history: {
        id: "dreamserver-history",
        title: "Release History",
        content: "**The project moved from \"Dream Server\" to \"ODS\" during 2026.** Release titles use the old name up to v2.5.2 and ODS from v2.5.3.",
        columns: [
          "Release",
          "Date",
        ],
        rows: [
          { "Release": 'v3.0.0', "Date": formatDisplayDate('2026-09-24', 'en') },
          { "Release": 'v2.6.0', "Date": formatDisplayDate('2026-07-28', 'en') },
          { "Release": 'v2.5.3', "Date": formatDisplayDate('2026-05-26', 'en') },
          { "Release": 'v2.5.0', "Date": formatDisplayDate('2026-05-21', 'en') },
          { "Release": 'v2.0.0', "Date": formatDisplayDate('2026-03-04', 'en') },
          { "Release": 'v1.0.0', "Date": formatDisplayDate('2026-02-22', 'en') },
        ],
      },
      comparisonGPUStack: {
        id: "dreamserver-vs-gpustack",
        title: "ODS vs. GPUStack",
        content: "**ODS builds a whole application stack, while [GPUStack](/power-local-llm/gpustack-review) focuses on serving models across GPUs.** Pick by the job, not by feature count.",
        columns: [
          "Aspect",
          "ODS",
          "GPUStack",
        ],
        rows: [
          {
            Aspect: "Focus",
            ODS: "Chat, tools and add-ons around local models",
            GPUStack: "Model serving on GPU clusters",
          },
          {
            Aspect: "Scale",
            ODS: "One machine you own",
            GPUStack: "One or more machines",
          },
        ],
        note: "Based on each project's documentation, not on a PromptQuorum benchmark.",
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use ODS?",
        content: "**Choose by how much of the stack you need and how much maintenance you accept.**",
        subsections: [
          {
            title: "Use it if",
            list: [
              "You want chat, search, automation and images on one box",
              "You are comfortable with a terminal and Docker",
              "You will follow advisories and update by re-running the installer",
            ],
          },
          {
            title: "Look elsewhere if",
            list: [
              "You only need local models: try [Ollama](/power-local-llm/ollama-review)",
              "You need signed, qualified releases for production",
              "You want a double-click desktop app",
            ],
          },
        ],
      },
      competitors: {
        id: "competitors",
        title: "Competitors and Alternatives",
        content: "**These tools cover parts of the same job.**",
        columns: [
          "Tool",
          "Known for",
        ],
        rows: [
          {
            Tool: "[GPUStack](/power-local-llm/gpustack-review)",
            "Known for": "GPU cluster model serving",
          },
          {
            Tool: "[Lemonade](/power-local-llm/lemonade-review)",
            "Known for": "Local AI server with AMD backing",
          },
          {
            Tool: "[Docker Model Runner](/power-local-llm/docker-model-runner-review)",
            "Known for": "Running models with Docker tooling",
          },
          {
            Tool: "[goose](/power-local-llm/goose-review)",
            "Known for": "Local-first agent",
          },
        ],
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Dream Server discontinued?",
            a: "No. The name changed and the repository kept receiving updates after the rename.",
          },
          {
            q: "Why can searching for DreamServer miss the code?",
            a: "The repository is listed as Osmantic/ODS, so search for Osmantic or ODS.",
          },
          {
            q: "Can I use my own GGUF model?",
            a: "Yes, for single-file GGUF models: copy the file into the model folder and load it from Dashboard, then Models.",
          },
          {
            q: "Is ODS reachable from my network by default?",
            a: "Published service ports bind to loopback by default, per the README; LAN exposure is opt-in. The critical advisory covers DNS rebinding even on localhost in older code.",
          },
          {
            q: "How do I check my running model?",
            a: "Send a message in the chat interface; `ods status` shows service health and GPU status.",
          },
        ],
      },
      sources: {
        id: "sources",
        title: "Sources",
        links: [
          {
            url: "https://github.com/Osmantic/ODS",
            title: "Repository and README",
            description: "Features, platforms, install commands and privacy statements.",
          },
          {
            url: "https://github.com/Osmantic/ODS/releases",
            title: "Releases",
            description: "Release names and dates.",
          },
          {
            url: "https://github.com/Osmantic/ODS/security/advisories",
            title: "Security advisories",
            description: "Severity, affected versions and fixes.",
          },
          {
            url: "https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md",
            title: "Licensing notes",
            description: "Apache-2.0 code and the separate Portal runtime licence.",
          },
          {
            url: "https://osmantic.com",
            title: "Osmantic website",
            description: "Maintainer website.",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[Local AI Directory](/directory) — All local AI tools in the directory",
          "[GPUStack Review](/power-local-llm/gpustack-review) — Another GPU serving option",
          "[Lemonade Review](/power-local-llm/lemonade-review) — Local AI server runtime with AMD backing",
          "[n8n Review](/power-local-llm/n8n-review) — Workflow automation that ODS can add",
        ],
      },
    },
  },
  de: {
    designSkin: "hub",
    theme: "Local AI Agents & Tool Use",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-04-01",
    publishDate: "2026-09-19",
    dateModified: "2026-12-14",
    educationalLevel: "Intermediate",
    audience: "Personen, die einen lokalen KI-Server auf eigener Linux-, Apple-Silicon- oder Windows-Hardware selbst betreiben möchten",
    primaryTerm: "DreamServer",
    title: "DreamServer (ODS) Review: lokaler KI-Server zum Selbsthosten",
    seoTitle: "DreamServer (ODS) Review: lokaler KI-Server selbst hosten",
    heroImage: "/images/dreamserver-review-hero-de.webp",
    intro: "DreamServer ist der frühere Name von ODS, einem Installer, der quelloffene KI-Dienste zu einem selbst betriebenen Server verbindet.",
    metaDescription: "DreamServer heißt jetzt ODS (Osmantic): was die Standardinstallation enthält, was optional ist, welche Sicherheitshinweise gelten und für wen es passt.",
    readTime: "7 Min. Lesezeit",
    targetKeywords: [
      "DreamServer Review",
      "Dream Server lokale KI",
      "Osmantic ODS",
      "Osmantic Deployment System",
      "lokaler KI-Server",
    ],
    leadAnswerBlock: "**DreamServer, inzwischen ODS (Osmantic Deployment System), ist ein kostenloser Installer von Osmantic, der einen lokalen KI-Server auf Ihrer eigenen Hardware einrichtet.** Er eignet sich, wenn Sie einen fertig verbundenen Stack möchten und ihn selbst aktuell halten, denn die aktuelle Installationsquelle ist ein unsignierter Entwicklungszweig.",
    quickAnswerTop: {
      de: {
        question: "Was wurde aus DreamServer?",
        answer: "Das Projekt läuft als ODS weiter. Das Repository ist github.com/Osmantic/ODS und wird aktiv entwickelt.",
        bullets: [
          "Standardinstallation: lokale Inferenz, Dashboard und Chat-Oberfläche",
          "Sprache, Agenten, RAG und Bildgenerierung sind optionale Erweiterungen",
          `Quellcode-Version v3.0.0; letzte Aktualisierung des Repositorys: ${formatDisplayDate(UPDATED, 'de')}`,
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Zusammenfassung",
        anchor: "tldr",
      },
      {
        label: "Was ist DreamServer (ODS)?",
        anchor: "what-is-dreamserver",
      },
      {
        label: "Sicherheitshinweise und Updates",
        anchor: "security",
      },
      {
        label: "Was installiert ODS?",
        anchor: "what-dreamserver-does",
      },
      {
        label: "ODS installieren",
        anchor: "download-links",
      },
      {
        label: "Plattformen, Kosten und Lizenz",
        anchor: "platform-and-licensing",
      },
      {
        label: "Versionsgeschichte",
        anchor: "dreamserver-history",
      },
      {
        label: "ODS vs. GPUStack",
        anchor: "dreamserver-vs-gpustack",
      },
      {
        label: "Für wen ist ODS geeignet?",
        anchor: "who-should-use",
      },
      {
        label: "Alternativen",
        anchor: "competitors",
      },
      {
        label: "Häufige Fragen",
        anchor: "faq",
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
            text: "DreamServer ist der frühere Name von ODS, einem Installer, der quelloffene KI-Dienste zu einem selbst betriebenen Server verbindet.",
          },
          {
            type: "plain-terms",
            text: "Statt Modellserver, Chat-Seite und Werkzeuge von Hand zu verbinden, starten Sie ein Skript und schalten Extras im Dashboard zu.",
          },
        ],
        items: [
          "ODS ist der aktuelle Name; ältere Versionen hießen im Titel „Dream Server“",
          "Der eigene Code steht unter Apache-2.0, der mitgelieferte Assistent Portal hat eine eigene, auf ODS beschränkte Lizenz",
          "Laut Projekt kostenlos, ohne Konto und ohne Abonnement",
          "Lesen Sie den Sicherheitshinweis, bevor Sie installieren oder wenn Sie das System bereits betreiben",
        ],
        callouts: [
          {
            type: "warning",
            text: `Sicherheit: Das Projekt hat ab dem ${formatDisplayDate(ADVISORIES, 'de')} fünf Sicherheitshinweise veröffentlicht, einen davon als kritisch. Das getaggte Release v3.0.0 ist betroffen; laut Projekt sollte es nicht eingesetzt werden.`,
          },
        ],
      },
      overview: {
        id: "what-is-dreamserver",
        title: "Was ist DreamServer (ODS)?",
        content: "**ODS ist keine neue Inferenz-Engine, sondern ein Installer und eine Steuerschicht rund um vorhandene Open-Source-Software.** Der Installer erkennt Ihre GPU, wählt ein passendes Modell, erzeugt Zugangsdaten und startet bereits verbundene Dienste. Die meisten Dienste laufen in Docker.",
        items: [
          "Betreuer: [Osmantic](https://osmantic.com)",
          `Repository: [github.com/Osmantic/ODS](https://github.com/Osmantic/ODS), angelegt am ${formatDisplayDate(CREATED, 'de')}`,
          `Geprüfte Version: v3.0.0 (Quellcode-Version im Hauptzweig)`,
          `Letzte Aktualisierung des Repositorys: ${formatDisplayDate(UPDATED, 'de')}`,
          `Community am ${formatDisplayDate(CHECKED, 'de')}: ${starsFor('de')('dreamserver')} GitHub-Sterne, 1.173 Forks, 361 offene Issues`,
          "Bedienung: Web-Dashboard und Kommandozeile `ods`",
        ],
      },
      security: {
        id: "security",
        title: "Sicherheitshinweise und Updates",
        content: "**Die Hinweise gelten als behoben, aber kein getaggtes Release enthält alle Korrekturen; diese gibt es im Hauptzweig.** Der kritische, [GHSA-vqpg-pvjj-4cmq](https://github.com/Osmantic/ODS/security/advisories/GHSA-vqpg-pvjj-4cmq), beschreibt eine Admin-API des Dashboards, die ohne Anmeldung aus dem Netzwerk und per DNS-Rebinding erreichbar war.",
        items: [
          "Veröffentlichte Einstufung: 1 kritisch, 2 hoch, 2 mittel ([Liste der Hinweise](https://github.com/Osmantic/ODS/security/advisories))",
          "`ods update` erneuert nur Container-Images und spielt keine Code-Korrekturen ein",
          "Zum Aktualisieren empfiehlt die [Sicherheitsrichtlinie](https://github.com/Osmantic/ODS/blob/main/ods/SECURITY.md): sichern und den neueren Installer über die bestehende Installation ausführen",
          "Nicht zum Aktualisieren deinstallieren oder `--force` nutzen: Laut Projekt gehen dabei Chatverlauf und Konten verloren",
          "Direkte Upgrades zwischen Versionen sind laut Projekt noch nicht für Releases qualifiziert",
        ],
      },
      features: {
        id: "what-dreamserver-does",
        title: "Was installiert ODS?",
        content: "**Die Core-Standardinstallation ist kleiner, als die Funktionsliste vermuten lässt: Inferenz, Dashboard, Chat-Oberfläche und lokaler Betrieb.** Alles Weitere wählen Sie im Installer-Menü oder auf der Seite Extensions.",
        columns: [
          "Bereich",
          "Komponenten",
          "Standard",
        ],
        rows: [
          {
            Bereich: "Inferenz",
            Komponenten: "llama-server, Model-Router; alternativ vLLM",
            Standard: "Core",
          },
          {
            Bereich: "Chat",
            Komponenten: "Portal oder [Open WebUI](/de/local-llms/open-webui-review)",
            Standard: "Core",
          },
          {
            Bereich: "Agenten",
            Komponenten: "Hermes Agent, [n8n](/de/power-local-llm/n8n-review), OpenCode",
            Standard: "Optional",
          },
          {
            Bereich: "Suche und Dokumente",
            Komponenten: "Qdrant, SearXNG, Perplexica",
            Standard: "Optional",
          },
          {
            Bereich: "Sprache und Bilder",
            Komponenten: "Whisper, Kokoro, [ComfyUI](/de/power-local-llm/comfyui-review)",
            Standard: "Optional",
          },
          {
            Bereich: "Datenschutz und Monitoring",
            Komponenten: "Privacy Shield, Token Spy, Langfuse",
            Standard: "Optional",
          },
        ],
        note: "Portal läuft auf Macs mit Apple Silicon sowie unter Ubuntu 24.04/26.04 oder Debian 12 mit systemd, auch in qualifizierten WSL2-Setups. Andere Systeme erhalten Open WebUI. [LiteLLM](/de/power-local-llm/litellm-review) übernimmt Cloud- und Hybrid-Routing.",
      },
      downloadLinks: {
        id: "download-links",
        title: "ODS installieren",
        content: "**Der Ein-Zeilen-Installer lädt den Hauptzweig, den das Projekt als unsigniert und laufend geändert beschreibt.** Prüfen Sie das Skript vorher; wie das geht, steht unter [Installer Trust](https://github.com/Osmantic/ODS/blob/main/ods/docs/INSTALLER_TRUST.md).",
        numberedItems: [
          {
            title: "Sicherheitshinweise prüfen",
            whyItMatters: "So entscheiden Sie in Kenntnis der bekannten Probleme, was Sie installieren.",
          },
          {
            title: "Linux oder macOS: `curl -fsSL https://install.osmantic.com/ods.sh | bash` ausführen",
            whyItMatters: "Benötigt Docker und Compose; unter macOS muss Docker Desktop laufen.",
          },
          {
            title: "Windows: den PowerShell-Block aus der README in ein normales Fenster einfügen",
            whyItMatters: "Er bereitet WSL2, Docker Desktop und Ubuntu vor; 40 GB freier Speicher sind nötig.",
          },
          {
            title: "Dashboard unter `http://localhost:3001` öffnen",
            whyItMatters: "Dort fügen Sie optionale Dienste hinzu und wechseln Modelle.",
          },
          {
            title: "Eine Testnachricht senden",
            whyItMatters: "Laut Projekt beweist ein geladenes Dashboard nicht, dass das Modell antwortet.",
          },
        ],
        columns: [
          "Ressource",
          "Link",
        ],
        rows: [
          {
            Ressource: "Website",
            Link: "[osmantic.com](https://osmantic.com)",
          },
          {
            Ressource: "Quellcode",
            Link: "[github.com/Osmantic/ODS](https://github.com/Osmantic/ODS)",
          },
          {
            Ressource: "Anleitung Windows",
            Link: "[Windows Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/WINDOWS-QUICKSTART.md)",
          },
          {
            Ressource: "Anleitung macOS",
            Link: "[macOS Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/MACOS-QUICKSTART.md)",
          },
        ],
        note: "Dies ist eine Installation im Terminal, keine Desktop-App. Muss noch ein Modell geladen werden, können Sie mit einem Bootstrap-Modell (Qwen3.5 2B, etwa 1,3 GB) chatten, während das größere lädt; danach startet der Server neu, und laufende Anfragen müssen wiederholt werden.",
      },
      platformLicensing: {
        id: "platform-and-licensing",
        title: "Plattformen, Kosten und Lizenz",
        content: "**ODS selbst kostet nichts, und laut Projekt sind weder Cloud-Konto noch Abonnement nötig.** Cloud-Modelle, die optionale Brave Search API und andere externe Dienste rechnen nach ihren eigenen Bedingungen ab.",
        columns: [
          "Hardware",
          "Status laut Projekt",
        ],
        rows: [
          {
            Hardware: "Linux mit NVIDIA",
            "Status laut Projekt": "Unterstützt",
          },
          {
            Hardware: "Linux mit AMD Strix Halo",
            "Status laut Projekt": "Unterstützt",
          },
          {
            Hardware: "macOS mit Apple Silicon (ab M1)",
            "Status laut Projekt": "Unterstützt",
          },
          {
            Hardware: "Windows über Docker Desktop + WSL2",
            "Status laut Projekt": "Unterstützt",
          },
          {
            Hardware: "Intel Arc",
            "Status laut Projekt": "Experimentell",
          },
          {
            Hardware: "Dedizierte AMD-GPU unter Linux",
            "Status laut Projekt": "Experimentell, noch nicht validiert",
          },
        ],
        items: [
          "Lizenz: Der eigene ODS-Code steht unter [Apache-2.0](https://github.com/Osmantic/ODS/blob/main/LICENSE)",
          "Die mitgelieferte Portal-Runtime darf genutzt und geändert werden, auch kommerziell, aber nur als Teil von ODS ([Lizenzhinweise](https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md))",
          "Mitgelieferte Dienste und Modellgewichte behalten ihre eigenen Lizenzen",
          "Ohne geeignete GPU leitet `./install.sh --cloud` aus einem Quellcode-Checkout die Modelle mit Ihren API-Schlüsseln an Cloud-Anbieter",
        ],
        note: "Datenschutz laut Projekt: keine Telemetrie; lokale Inferenz, Chats und Dateien bleiben auf Ihrer Hardware; Websuchen gehen an Suchanbieter; ODS prüft GitHub auf neue Releases, sofern nicht `DISABLE_UPDATE_CHECK=true` gesetzt ist.",
      },
      history: {
        id: "dreamserver-history",
        title: "Versionsgeschichte",
        content: "**Im Lauf des Jahres 2026 wechselte das Projekt von „Dream Server“ zu „ODS“.** Bis v2.5.2 tragen die Release-Titel den alten Namen, ab v2.5.3 heißt es ODS.",
        columns: [
          "Release",
          "Datum",
        ],
        rows: [
          { "Release": 'v3.0.0', "Datum": formatDisplayDate('2026-09-24', 'de') },
          { "Release": 'v2.6.0', "Datum": formatDisplayDate('2026-07-28', 'de') },
          { "Release": 'v2.5.3', "Datum": formatDisplayDate('2026-05-26', 'de') },
          { "Release": 'v2.5.0', "Datum": formatDisplayDate('2026-05-21', 'de') },
          { "Release": 'v2.0.0', "Datum": formatDisplayDate('2026-03-04', 'de') },
          { "Release": 'v1.0.0', "Datum": formatDisplayDate('2026-02-22', 'de') },
        ],
      },
      comparisonGPUStack: {
        id: "dreamserver-vs-gpustack",
        title: "ODS vs. GPUStack",
        content: "**ODS baut einen ganzen Anwendungs-Stack auf, [GPUStack](/de/power-local-llm/gpustack-review) konzentriert sich auf das Bereitstellen von Modellen über GPUs.** Entscheiden Sie nach der Aufgabe, nicht nach der Zahl der Funktionen.",
        columns: [
          "Aspekt",
          "ODS",
          "GPUStack",
        ],
        rows: [
          {
            Aspekt: "Schwerpunkt",
            ODS: "Chat, Werkzeuge und Extras um lokale Modelle",
            GPUStack: "Modellbereitstellung auf GPU-Clustern",
          },
          {
            Aspekt: "Umfang",
            ODS: "Ein eigener Rechner",
            GPUStack: "Ein oder mehrere Rechner",
          },
        ],
        note: "Grundlage ist die Dokumentation beider Projekte, kein Benchmark von PromptQuorum.",
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen ist ODS geeignet?",
        content: "**Entscheidend ist, wie viel vom Stack Sie brauchen und wie viel Wartung Sie übernehmen.**",
        subsections: [
          {
            title: "Geeignet, wenn",
            list: [
              "Sie Chat, Suche, Automatisierung und Bilder auf einem Rechner möchten",
              "Sie mit Terminal und Docker vertraut sind",
              "Sie Sicherheitshinweise verfolgen und per erneutem Installer-Lauf aktualisieren",
            ],
          },
          {
            title: "Weniger geeignet, wenn",
            list: [
              "Sie nur lokale Modelle brauchen: dann eher [Ollama](/de/power-local-llm/ollama-review)",
              "Sie für den Produktivbetrieb signierte, qualifizierte Releases benötigen",
              "Sie eine Desktop-App per Doppelklick möchten",
            ],
          },
        ],
      },
      competitors: {
        id: "competitors",
        title: "Alternativen",
        content: "**Diese Werkzeuge decken Teile derselben Aufgabe ab.**",
        columns: [
          "Werkzeug",
          "Bekannt für",
        ],
        rows: [
          {
            Werkzeug: "[GPUStack](/de/power-local-llm/gpustack-review)",
            "Bekannt für": "Modellbereitstellung im GPU-Cluster",
          },
          {
            Werkzeug: "[Lemonade](/de/power-local-llm/lemonade-review)",
            "Bekannt für": "Lokaler KI-Server mit AMD-Unterstützung",
          },
          {
            Werkzeug: "[Docker Model Runner](/de/power-local-llm/docker-model-runner-review)",
            "Bekannt für": "Modelle mit Docker-Werkzeugen ausführen",
          },
          {
            Werkzeug: "[goose](/de/power-local-llm/goose-review)",
            "Bekannt für": "Agent mit Fokus auf lokale Nutzung",
          },
        ],
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Wurde Dream Server eingestellt?",
            a: "Nein. Der Name hat sich geändert, und das Repository wurde auch nach der Umbenennung aktualisiert.",
          },
          {
            q: "Warum findet die Suche nach DreamServer den Code womöglich nicht?",
            a: "Das Repository läuft unter Osmantic/ODS. Suchen Sie nach Osmantic oder ODS.",
          },
          {
            q: "Kann ich ein eigenes GGUF-Modell verwenden?",
            a: "Ja, bei GGUF-Modellen aus einer Datei: in den Modellordner kopieren und im Dashboard unter Models laden.",
          },
          {
            q: "Ist ODS standardmäßig aus meinem Netzwerk erreichbar?",
            a: "Laut README sind die veröffentlichten Ports standardmäßig an Loopback gebunden; eine LAN-Freigabe müssen Sie aktivieren. Der kritische Hinweis betrifft bei älterem Code DNS-Rebinding selbst auf localhost.",
          },
          {
            q: "Wie prüfe ich, ob mein Modell läuft?",
            a: "Senden Sie eine Nachricht im Chat; `ods status` zeigt den Zustand der Dienste und der GPU.",
          },
        ],
      },
      sources: {
        id: "sources",
        title: "Quellen",
        links: [
          {
            url: "https://github.com/Osmantic/ODS",
            title: "Repository und README",
            description: "Funktionen, Plattformen, Installationsbefehle und Datenschutzangaben.",
          },
          {
            url: "https://github.com/Osmantic/ODS/releases",
            title: "Releases",
            description: "Namen und Daten der Versionen.",
          },
          {
            url: "https://github.com/Osmantic/ODS/security/advisories",
            title: "Sicherheitshinweise",
            description: "Einstufung, betroffene Versionen und Korrekturen.",
          },
          {
            url: "https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md",
            title: "Lizenzhinweise",
            description: "Apache-2.0-Code und die separate Lizenz der Portal-Runtime.",
          },
          {
            url: "https://osmantic.com",
            title: "Website von Osmantic",
            description: "Website des Betreuers.",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[Verzeichnis lokaler KI-Werkzeuge](/de/directory) — Alle lokalen KI-Werkzeuge im Verzeichnis",
          "[GPUStack Review](/de/power-local-llm/gpustack-review) — Weitere Option zum Bereitstellen auf GPUs",
          "[Lemonade Review](/de/power-local-llm/lemonade-review) — Lokaler KI-Server mit AMD-Unterstützung",
          "[n8n Review](/de/power-local-llm/n8n-review) — Workflow-Automatisierung, die ODS ergänzen kann",
        ],
      },
    },
  },
  es: {
    designSkin: "hub",
    theme: "Local AI Agents & Tool Use",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-04-01",
    publishDate: "2026-09-19",
    dateModified: "2026-12-14",
    educationalLevel: "Intermediate",
    audience: "Personas que quieren alojar su propio servidor de IA local en un equipo con Linux, Apple Silicon o Windows",
    primaryTerm: "DreamServer",
    title: "Análisis de DreamServer (ODS): tu servidor de IA local",
    seoTitle: "DreamServer (ODS): análisis del servidor de IA local",
    heroImage: "/images/dreamserver-review-hero-es.webp",
    intro: "DreamServer es el antiguo nombre de ODS, un instalador que conecta servicios de IA de código abierto en un servidor que alojas tú.",
    metaDescription: "DreamServer ahora es ODS, de Osmantic: qué incluye la instalación básica, qué es opcional, los avisos de seguridad y para quién tiene sentido usarlo.",
    readTime: "7 min de lectura",
    targetKeywords: [
      "DreamServer análisis",
      "Dream Server IA local",
      "Osmantic ODS",
      "Osmantic Deployment System",
      "servidor IA local",
    ],
    leadAnswerBlock: "**DreamServer, que hoy se llama ODS (Osmantic Deployment System), es un instalador gratuito de Osmantic que monta un servidor de IA local en tu propio equipo.** Te conviene si quieres un conjunto ya conectado y vas a mantenerlo al día, porque la fuente de instalación actual es una rama de desarrollo sin firmar.",
    quickAnswerTop: {
      es: {
        question: "¿Qué pasó con DreamServer?",
        answer: "Continúa como ODS. El repositorio es github.com/Osmantic/ODS y el desarrollo sigue activo.",
        bullets: [
          "Instalación básica: inferencia local, panel de control e interfaz de chat",
          "La voz, los agentes, RAG y las imágenes son complementos opcionales",
          `Versión del código v3.0.0; última actualización del repositorio: ${formatDisplayDate(UPDATED, 'es')}`,
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Puntos clave",
        anchor: "tldr",
      },
      {
        label: "¿Qué es DreamServer (ODS)?",
        anchor: "what-is-dreamserver",
      },
      {
        label: "Avisos de seguridad y actualizaciones",
        anchor: "security",
      },
      {
        label: "¿Qué instala ODS?",
        anchor: "what-dreamserver-does",
      },
      {
        label: "Instalar ODS",
        anchor: "download-links",
      },
      {
        label: "Plataformas, precio y licencia",
        anchor: "platform-and-licensing",
      },
      {
        label: "Historial de versiones",
        anchor: "dreamserver-history",
      },
      {
        label: "ODS frente a GPUStack",
        anchor: "dreamserver-vs-gpustack",
      },
      {
        label: "¿Para quién es ODS?",
        anchor: "who-should-use",
      },
      {
        label: "Competidores y alternativas",
        anchor: "competitors",
      },
      {
        label: "Preguntas frecuentes",
        anchor: "faq",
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
            text: "DreamServer es el antiguo nombre de ODS, un instalador que conecta servicios de IA de código abierto en un servidor que alojas tú.",
          },
          {
            type: "plain-terms",
            text: "En lugar de unir a mano el servidor de modelos, la página de chat y las herramientas, ejecutas un script y activas extras desde un panel.",
          },
        ],
        items: [
          "ODS es el nombre actual; las versiones antiguas se titulaban \"Dream Server\"",
          "El código propio usa Apache-2.0, pero el asistente Portal incluido tiene su propia licencia limitada a ODS",
          "Según el proyecto, es gratis y no requiere cuenta ni suscripción",
          "Lee el aviso de seguridad antes de instalarlo o si ya lo estás usando",
        ],
        callouts: [
          {
            type: "warning",
            text: `Seguridad: el proyecto publicó cinco avisos a partir del ${formatDisplayDate(ADVISORIES, 'es')}, uno de ellos crítico. La versión etiquetada v3.0.0 está afectada y el proyecto indica que no se despliegue.`,
          },
        ],
      },
      overview: {
        id: "what-is-dreamserver",
        title: "¿Qué es DreamServer (ODS)?",
        content: "**ODS no es un motor de inferencia nuevo: es un instalador y una capa de control sobre software de código abierto ya existente.** Detecta tu GPU, elige un modelo que quepa, genera credenciales y arranca servicios ya conectados. La mayoría se ejecutan en Docker.",
        items: [
          "Responsable: [Osmantic](https://osmantic.com)",
          `Repositorio: [github.com/Osmantic/ODS](https://github.com/Osmantic/ODS), creado el ${formatDisplayDate(CREATED, 'es')}`,
          `Versión analizada: v3.0.0 (versión del código en la rama principal)`,
          `Última actualización del repositorio: ${formatDisplayDate(UPDATED, 'es')}`,
          `Comunidad a ${formatDisplayDate(CHECKED, 'es')}: ${starsFor('es')('dreamserver')} estrellas en GitHub, 1173 forks, 361 issues abiertas`,
          "Control: panel web y la línea de comandos `ods`",
        ],
      },
      security: {
        id: "security",
        title: "Avisos de seguridad y actualizaciones",
        content: "**Los avisos figuran como corregidos, pero ninguna versión etiquetada incluye todas las correcciones; están en la rama principal.** El crítico, [GHSA-vqpg-pvjj-4cmq](https://github.com/Osmantic/ODS/security/advisories/GHSA-vqpg-pvjj-4cmq), describe una API de administración del panel accesible sin iniciar sesión desde la red y mediante DNS rebinding.",
        items: [
          "Gravedad publicada: 1 crítico, 2 altos, 2 medios ([lista de avisos](https://github.com/Osmantic/ODS/security/advisories))",
          "`ods update` solo renueva las imágenes de contenedor; no aplica correcciones del código",
          "Para actualizar, la [política de seguridad](https://github.com/Osmantic/ODS/blob/main/ods/SECURITY.md) indica hacer copia de seguridad y ejecutar el instalador nuevo sobre la instalación existente",
          "No desinstales ni uses `--force` para actualizar: el proyecto advierte que se borran el historial de chat y las cuentas",
          "Según el proyecto, las actualizaciones directas entre versiones aún no están validadas para releases",
        ],
      },
      features: {
        id: "what-dreamserver-does",
        title: "¿Qué instala ODS?",
        content: "**La instalación Core por defecto es más pequeña de lo que sugiere la lista de funciones: inferencia, panel, interfaz de chat y operación local.** El resto se elige en el menú del instalador o en la página Extensions.",
        columns: [
          "Área",
          "Componentes",
          "Por defecto",
        ],
        rows: [
          {
            "Área": "Inferencia",
            Componentes: "llama-server, enrutador de modelos; vLLM como alternativa",
            "Por defecto": "Core",
          },
          {
            "Área": "Chat",
            Componentes: "Portal u [Open WebUI](/es/local-llms/open-webui-review)",
            "Por defecto": "Core",
          },
          {
            "Área": "Agentes",
            Componentes: "Hermes Agent, [n8n](/es/power-local-llm/n8n-review), OpenCode",
            "Por defecto": "Opcional",
          },
          {
            "Área": "Búsqueda y documentos",
            Componentes: "Qdrant, SearXNG, Perplexica",
            "Por defecto": "Opcional",
          },
          {
            "Área": "Voz e imágenes",
            Componentes: "Whisper, Kokoro, [ComfyUI](/es/power-local-llm/comfyui-review)",
            "Por defecto": "Opcional",
          },
          {
            "Área": "Privacidad y control",
            Componentes: "Privacy Shield, Token Spy, Langfuse",
            "Por defecto": "Opcional",
          },
        ],
        note: "Portal funciona en Mac con Apple Silicon y en Ubuntu 24.04/26.04 o Debian 12 con systemd, incluidas las configuraciones WSL2 compatibles. Los demás equipos usan Open WebUI. [LiteLLM](/es/power-local-llm/litellm-review) gestiona el enrutado en la nube e híbrido.",
      },
      downloadLinks: {
        id: "download-links",
        title: "Instalar ODS",
        content: "**El instalador de una línea descarga la rama principal, que el proyecto describe como sin firmar y cambiante.** Revisa antes el script; el proyecto explica cómo en [Installer Trust](https://github.com/Osmantic/ODS/blob/main/ods/docs/INSTALLER_TRUST.md).",
        numberedItems: [
          {
            title: "Revisa los avisos de seguridad",
            whyItMatters: "Así decides qué instalar conociendo los problemas publicados.",
          },
          {
            title: "Linux o macOS: ejecuta `curl -fsSL https://install.osmantic.com/ods.sh | bash`",
            whyItMatters: "Necesita Docker y Compose; en macOS, además, Docker Desktop en marcha.",
          },
          {
            title: "Windows: pega el bloque de PowerShell del README en una ventana normal",
            whyItMatters: "Prepara WSL2, Docker Desktop y Ubuntu; hacen falta 40 GB libres en disco.",
          },
          {
            title: "Abre el panel en `http://localhost:3001`",
            whyItMatters: "Allí añades servicios opcionales y cambias de modelo.",
          },
          {
            title: "Envía un mensaje de prueba",
            whyItMatters: "El proyecto advierte que ver el panel cargado no demuestra que el modelo responda.",
          },
        ],
        columns: [
          "Recurso",
          "Enlace",
        ],
        rows: [
          {
            Recurso: "Sitio web",
            Enlace: "[osmantic.com](https://osmantic.com)",
          },
          {
            Recurso: "Código fuente",
            Enlace: "[github.com/Osmantic/ODS](https://github.com/Osmantic/ODS)",
          },
          {
            Recurso: "Guía para Windows",
            Enlace: "[Windows Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/WINDOWS-QUICKSTART.md)",
          },
          {
            Recurso: "Guía para macOS",
            Enlace: "[macOS Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/MACOS-QUICKSTART.md)",
          },
        ],
        note: "Es una instalación por terminal, no una app de escritorio. Si aún falta descargar un modelo, uno de arranque (Qwen3.5 2B, unos 1.3 GB) permite chatear mientras baja el grande; después el servidor se reinicia y hay que repetir las peticiones en curso.",
      },
      platformLicensing: {
        id: "platform-and-licensing",
        title: "Plataformas, precio y licencia",
        content: "**ODS en sí no cuesta nada y el proyecto afirma que no hace falta cuenta en la nube ni suscripción.** Los modelos en la nube, la API opcional de Brave Search y otros servicios externos cobran según sus propias condiciones.",
        columns: [
          "Hardware",
          "Estado según el proyecto",
        ],
        rows: [
          {
            Hardware: "Linux con NVIDIA",
            "Estado según el proyecto": "Compatible",
          },
          {
            Hardware: "Linux con AMD Strix Halo",
            "Estado según el proyecto": "Compatible",
          },
          {
            Hardware: "macOS con Apple Silicon (M1+)",
            "Estado según el proyecto": "Compatible",
          },
          {
            Hardware: "Windows con Docker Desktop + WSL2",
            "Estado según el proyecto": "Compatible",
          },
          {
            Hardware: "Intel Arc",
            "Estado según el proyecto": "Experimental",
          },
          {
            Hardware: "GPU AMD dedicada en Linux",
            "Estado según el proyecto": "Experimental, aún sin validar",
          },
        ],
        items: [
          "Licencia: el código propio de ODS usa [Apache-2.0](https://github.com/Osmantic/ODS/blob/main/LICENSE)",
          "El runtime Portal incluido puede usarse y modificarse, también con fines comerciales, solo como parte de ODS ([licencias](https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md))",
          "Los servicios incluidos y los pesos de los modelos conservan sus propias licencias",
          "Sin una GPU adecuada, `./install.sh --cloud` desde una copia del código envía los modelos a proveedores en la nube con tus claves de API",
        ],
        note: "Privacidad, según el proyecto: sin telemetría; la inferencia local, los chats y los archivos se quedan en tu equipo; las búsquedas web van a los buscadores; ODS consulta GitHub para ver versiones nuevas salvo con `DISABLE_UPDATE_CHECK=true`.",
      },
      history: {
        id: "dreamserver-history",
        title: "Historial de versiones",
        content: "**Durante 2026 el proyecto pasó de \"Dream Server\" a \"ODS\".** Los títulos de las versiones usan el nombre antiguo hasta la v2.5.2 y ODS desde la v2.5.3.",
        columns: [
          "Versión",
          "Fecha",
        ],
        rows: [
          { "Versión": 'v3.0.0', "Fecha": formatDisplayDate('2026-09-24', 'es') },
          { "Versión": 'v2.6.0', "Fecha": formatDisplayDate('2026-07-28', 'es') },
          { "Versión": 'v2.5.3', "Fecha": formatDisplayDate('2026-05-26', 'es') },
          { "Versión": 'v2.5.0', "Fecha": formatDisplayDate('2026-05-21', 'es') },
          { "Versión": 'v2.0.0', "Fecha": formatDisplayDate('2026-03-04', 'es') },
          { "Versión": 'v1.0.0', "Fecha": formatDisplayDate('2026-02-22', 'es') },
        ],
      },
      comparisonGPUStack: {
        id: "dreamserver-vs-gpustack",
        title: "ODS frente a GPUStack",
        content: "**ODS monta un conjunto completo de aplicaciones, mientras que [GPUStack](/es/power-local-llm/gpustack-review) se centra en servir modelos con varias GPU.** Elige según la tarea, no por la cantidad de funciones.",
        columns: [
          "Aspecto",
          "ODS",
          "GPUStack",
        ],
        rows: [
          {
            Aspecto: "Enfoque",
            ODS: "Chat, herramientas y extras para modelos locales",
            GPUStack: "Servir modelos en clústeres de GPU",
          },
          {
            Aspecto: "Escala",
            ODS: "Un equipo propio",
            GPUStack: "Uno o varios equipos",
          },
        ],
        note: "Basado en la documentación de cada proyecto, no en un benchmark de PromptQuorum.",
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "¿Para quién es ODS?",
        content: "**Decide según cuánto del conjunto necesitas y cuánto mantenimiento aceptas.**",
        subsections: [
          {
            title: "Úsalo si",
            list: [
              "Quieres chat, búsqueda, automatización e imágenes en un mismo equipo",
              "Te manejas con la terminal y Docker",
              "Vas a seguir los avisos y actualizar volviendo a ejecutar el instalador",
            ],
          },
          {
            title: "Busca otra opción si",
            list: [
              "Solo necesitas modelos locales: prueba [Ollama](/es/power-local-llm/ollama-review)",
              "Necesitas versiones firmadas y validadas para producción",
              "Quieres una app de escritorio con doble clic",
            ],
          },
        ],
      },
      competitors: {
        id: "competitors",
        title: "Competidores y alternativas",
        content: "**Estas herramientas cubren partes de la misma tarea.**",
        columns: [
          "Herramienta",
          "Conocida por",
        ],
        rows: [
          {
            Herramienta: "[GPUStack](/es/power-local-llm/gpustack-review)",
            "Conocida por": "Servir modelos en clústeres de GPU",
          },
          {
            Herramienta: "[Lemonade](/es/power-local-llm/lemonade-review)",
            "Conocida por": "Servidor de IA local con respaldo de AMD",
          },
          {
            Herramienta: "[Docker Model Runner](/es/power-local-llm/docker-model-runner-review)",
            "Conocida por": "Ejecutar modelos con herramientas de Docker",
          },
          {
            Herramienta: "[goose](/es/power-local-llm/goose-review)",
            "Conocida por": "Agente centrado en lo local",
          },
        ],
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Se ha abandonado Dream Server?",
            a: "No. Cambió de nombre y el repositorio siguió recibiendo actualizaciones después.",
          },
          {
            q: "¿Por qué buscar DreamServer puede no llevar al código?",
            a: "El repositorio figura como Osmantic/ODS, así que busca Osmantic u ODS.",
          },
          {
            q: "¿Puedo usar mi propio modelo GGUF?",
            a: "Sí, con modelos GGUF de un solo archivo: cópialo en la carpeta de modelos y cárgalo desde Models en el panel.",
          },
          {
            q: "¿ODS es accesible desde mi red por defecto?",
            a: "Según el README, los puertos publicados se limitan a loopback por defecto y abrirlos a la red local es opcional. El aviso crítico incluye DNS rebinding incluso en localhost con código antiguo.",
          },
          {
            q: "¿Cómo compruebo que mi modelo funciona?",
            a: "Envía un mensaje en el chat; `ods status` muestra el estado de los servicios y de la GPU.",
          },
        ],
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        links: [
          {
            url: "https://github.com/Osmantic/ODS",
            title: "Repositorio y README",
            description: "Funciones, plataformas, comandos de instalación y privacidad.",
          },
          {
            url: "https://github.com/Osmantic/ODS/releases",
            title: "Releases",
            description: "Nombres y fechas de las versiones.",
          },
          {
            url: "https://github.com/Osmantic/ODS/security/advisories",
            title: "Avisos de seguridad",
            description: "Gravedad, versiones afectadas y correcciones.",
          },
          {
            url: "https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md",
            title: "Notas de licencias",
            description: "Código Apache-2.0 y licencia aparte del runtime Portal.",
          },
          {
            url: "https://osmantic.com",
            title: "Sitio de Osmantic",
            description: "Web del responsable del proyecto.",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Directorio de IA local](/es/directory) — Todas las herramientas de IA local del directorio",
          "[Análisis de GPUStack](/es/power-local-llm/gpustack-review) — Otra opción para servir modelos con GPU",
          "[Análisis de Lemonade](/es/power-local-llm/lemonade-review) — Servidor de IA local con respaldo de AMD",
          "[Análisis de n8n](/es/power-local-llm/n8n-review) — Automatización de flujos que ODS puede añadir",
        ],
      },
    },
  },
  fr: {
    designSkin: "hub",
    theme: "Local AI Agents & Tool Use",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-04-01",
    publishDate: "2026-09-19",
    dateModified: "2026-12-14",
    educationalLevel: "Intermediate",
    audience: "Les personnes qui veulent héberger leur propre serveur d’IA locale sous Linux, Apple Silicon ou Windows",
    primaryTerm: "DreamServer",
    title: "Test de DreamServer (ODS) : votre serveur d’IA locale",
    seoTitle: "DreamServer (ODS) : avis sur ce serveur d’IA locale",
    heroImage: "/images/dreamserver-review-hero-fr.webp",
    intro: "DreamServer est l’ancien nom d’ODS, un installateur qui relie des services d’IA open source dans un serveur que vous hébergez.",
    metaDescription: "DreamServer s’appelle désormais ODS : ce que contient l’installation de base, les options, les alertes de sécurité et à qui ce serveur convient.",
    readTime: "7 min de lecture",
    targetKeywords: [
      "DreamServer avis",
      "Dream Server IA locale",
      "Osmantic ODS",
      "Osmantic Deployment System",
      "serveur IA local",
    ],
    leadAnswerBlock: "**DreamServer, rebaptisé ODS (Osmantic Deployment System), est un installateur gratuit d’Osmantic qui met en place un serveur d’IA locale sur votre propre matériel.** Il convient si vous voulez un ensemble déjà relié et acceptez de le tenir à jour, car la source d’installation actuelle est une branche de développement non signée.",
    quickAnswerTop: {
      fr: {
        question: "Qu’est devenu DreamServer ?",
        answer: "Le projet continue sous le nom ODS. Le dépôt est github.com/Osmantic/ODS et le développement reste actif.",
        bullets: [
          "Installation de base : inférence locale, tableau de bord et interface de chat",
          "La voix, les agents, le RAG et les images sont des modules facultatifs",
          `Version du code v3.0.0 ; dernière mise à jour du dépôt : ${formatDisplayDate(UPDATED, 'fr')}`,
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Points clés",
        anchor: "tldr",
      },
      {
        label: "Qu’est-ce que DreamServer (ODS) ?",
        anchor: "what-is-dreamserver",
      },
      {
        label: "Avis de sécurité et mises à jour",
        anchor: "security",
      },
      {
        label: "Qu’installe ODS ?",
        anchor: "what-dreamserver-does",
      },
      {
        label: "Installer ODS",
        anchor: "download-links",
      },
      {
        label: "Plateformes, prix et licence",
        anchor: "platform-and-licensing",
      },
      {
        label: "Historique des versions",
        anchor: "dreamserver-history",
      },
      {
        label: "ODS face à GPUStack",
        anchor: "dreamserver-vs-gpustack",
      },
      {
        label: "À qui s’adresse ODS ?",
        anchor: "who-should-use",
      },
      {
        label: "Concurrents et alternatives",
        anchor: "competitors",
      },
      {
        label: "Questions fréquentes",
        anchor: "faq",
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
            text: "DreamServer est l’ancien nom d’ODS, un installateur qui relie des services d’IA open source dans un serveur que vous hébergez.",
          },
          {
            type: "plain-terms",
            text: "Au lieu de relier à la main le serveur de modèles, la page de chat et les outils, vous lancez un script puis activez des options depuis un tableau de bord.",
          },
        ],
        items: [
          "ODS est le nom actuel ; les anciennes versions portaient le titre « Dream Server »",
          "Le code propre est sous Apache-2.0, mais l’assistant Portal fourni a sa propre licence limitée à ODS",
          "Gratuit, sans compte ni abonnement, selon le projet",
          "Lisez l’alerte de sécurité avant d’installer, ou si vous l’utilisez déjà",
        ],
        callouts: [
          {
            type: "warning",
            text: `Sécurité : le projet a publié cinq avis à partir du ${formatDisplayDate(ADVISORIES, 'fr')}, dont un critique. La version étiquetée v3.0.0 est concernée et le projet demande de ne pas la déployer.`,
          },
        ],
      },
      overview: {
        id: "what-is-dreamserver",
        title: "Qu’est-ce que DreamServer (ODS) ?",
        content: "**ODS n’est pas un nouveau moteur d’inférence : c’est un installateur et une couche de pilotage autour de logiciels open source existants.** Il détecte votre GPU, choisit un modèle adapté, génère des identifiants et démarre des services déjà reliés. La plupart tournent dans Docker.",
        items: [
          "Mainteneur : [Osmantic](https://osmantic.com)",
          `Dépôt : [github.com/Osmantic/ODS](https://github.com/Osmantic/ODS), créé le ${formatDisplayDate(CREATED, 'fr')}`,
          `Version examinée : v3.0.0 (version du code sur la branche principale)`,
          `Dernière mise à jour du dépôt : ${formatDisplayDate(UPDATED, 'fr')}`,
          `Communauté au ${formatDisplayDate(CHECKED, 'fr')} : ${starsFor('fr')('dreamserver')} étoiles GitHub, 1 173 forks, 361 tickets ouverts`,
          "Pilotage : tableau de bord web et ligne de commande `ods`",
        ],
      },
      security: {
        id: "security",
        title: "Avis de sécurité et mises à jour",
        content: "**Les avis sont indiqués comme corrigés, mais aucune version étiquetée ne contient tous les correctifs ; ils sont sur la branche principale.** Le critique, [GHSA-vqpg-pvjj-4cmq](https://github.com/Osmantic/ODS/security/advisories/GHSA-vqpg-pvjj-4cmq), décrit une API d’administration du tableau de bord accessible sans connexion depuis le réseau et par DNS rebinding.",
        items: [
          "Gravité publiée : 1 critique, 2 élevés, 2 moyens ([liste des avis](https://github.com/Osmantic/ODS/security/advisories))",
          "`ods update` ne renouvelle que les images de conteneurs et n’applique pas les correctifs du code",
          "Pour mettre à jour, la [politique de sécurité](https://github.com/Osmantic/ODS/blob/main/ods/SECURITY.md) demande de sauvegarder puis de lancer le nouvel installateur par-dessus l’installation",
          "Ne désinstallez pas et n’utilisez pas `--force` pour mettre à jour : le projet prévient que l’historique et les comptes seraient supprimés",
          "Les montées de version sur place ne sont pas encore qualifiées, selon le projet",
        ],
      },
      features: {
        id: "what-dreamserver-does",
        title: "Qu’installe ODS ?",
        content: "**L’installation Core par défaut est plus réduite que la liste des fonctions ne le laisse penser : inférence, tableau de bord, chat et exploitation locale.** Le reste se choisit dans le menu d’installation ou sur la page Extensions.",
        columns: [
          "Domaine",
          "Composants",
          "Par défaut",
        ],
        rows: [
          {
            Domaine: "Inférence",
            Composants: "llama-server, routeur de modèles ; vLLM en option",
            "Par défaut": "Core",
          },
          {
            Domaine: "Chat",
            Composants: "Portal ou [Open WebUI](/fr/local-llms/open-webui-review)",
            "Par défaut": "Core",
          },
          {
            Domaine: "Agents",
            Composants: "Hermes Agent, [n8n](/fr/power-local-llm/n8n-review), OpenCode",
            "Par défaut": "Facultatif",
          },
          {
            Domaine: "Recherche et documents",
            Composants: "Qdrant, SearXNG, Perplexica",
            "Par défaut": "Facultatif",
          },
          {
            Domaine: "Voix et images",
            Composants: "Whisper, Kokoro, [ComfyUI](/fr/power-local-llm/comfyui-review)",
            "Par défaut": "Facultatif",
          },
          {
            Domaine: "Confidentialité et suivi",
            Composants: "Privacy Shield, Token Spy, Langfuse",
            "Par défaut": "Facultatif",
          },
        ],
        note: "Portal fonctionne sur les Mac Apple Silicon et sous Ubuntu 24.04/26.04 ou Debian 12 avec systemd, y compris certaines configurations WSL2 qualifiées. Les autres machines utilisent Open WebUI. [LiteLLM](/fr/power-local-llm/litellm-review) gère le routage cloud et hybride.",
      },
      downloadLinks: {
        id: "download-links",
        title: "Installer ODS",
        content: "**L’installateur en une ligne récupère la branche principale, que le projet décrit comme non signée et évolutive.** Inspectez d’abord le script ; la méthode est décrite dans [Installer Trust](https://github.com/Osmantic/ODS/blob/main/ods/docs/INSTALLER_TRUST.md).",
        numberedItems: [
          {
            title: "Consultez les avis de sécurité",
            whyItMatters: "Vous choisissez ainsi quoi installer en connaissant les problèmes publiés.",
          },
          {
            title: "Linux ou macOS : lancez `curl -fsSL https://install.osmantic.com/ods.sh | bash`",
            whyItMatters: "Docker et Compose sont requis ; sous macOS, Docker Desktop doit être lancé.",
          },
          {
            title: "Windows : collez le bloc PowerShell du README dans une fenêtre normale",
            whyItMatters: "Il prépare WSL2, Docker Desktop et Ubuntu ; 40 Go d’espace libre sont nécessaires.",
          },
          {
            title: "Ouvrez le tableau de bord sur `http://localhost:3001`",
            whyItMatters: "Vous y ajoutez des services facultatifs et changez de modèle.",
          },
          {
            title: "Envoyez un message d’essai",
            whyItMatters: "Le projet précise qu’un tableau de bord affiché ne prouve pas que le modèle répond.",
          },
        ],
        columns: [
          "Ressource",
          "Lien",
        ],
        rows: [
          {
            Ressource: "Site web",
            Lien: "[osmantic.com](https://osmantic.com)",
          },
          {
            Ressource: "Code source",
            Lien: "[github.com/Osmantic/ODS](https://github.com/Osmantic/ODS)",
          },
          {
            Ressource: "Guide Windows",
            Lien: "[Windows Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/WINDOWS-QUICKSTART.md)",
          },
          {
            Ressource: "Guide macOS",
            Lien: "[macOS Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/MACOS-QUICKSTART.md)",
          },
        ],
        note: "Il s’agit d’une installation en terminal, pas d’une application de bureau. S’il reste un modèle à télécharger, un modèle d’amorçage (Qwen3.5 2B, environ 1.3 Go) permet de discuter pendant ce temps ; le serveur redémarre ensuite et les requêtes en cours doivent être relancées.",
      },
      platformLicensing: {
        id: "platform-and-licensing",
        title: "Plateformes, prix et licence",
        content: "**ODS lui-même est gratuit, et le projet indique qu’aucun compte cloud ni abonnement n’est nécessaire.** Les modèles cloud, l’API Brave Search facultative et les autres services externes sont facturés selon leurs propres conditions.",
        columns: [
          "Matériel",
          "Statut annoncé",
        ],
        rows: [
          {
            "Matériel": "Linux avec NVIDIA",
            "Statut annoncé": "Pris en charge",
          },
          {
            "Matériel": "Linux avec AMD Strix Halo",
            "Statut annoncé": "Pris en charge",
          },
          {
            "Matériel": "macOS sur Apple Silicon (M1+)",
            "Statut annoncé": "Pris en charge",
          },
          {
            "Matériel": "Windows via Docker Desktop + WSL2",
            "Statut annoncé": "Pris en charge",
          },
          {
            "Matériel": "Intel Arc",
            "Statut annoncé": "Expérimental",
          },
          {
            "Matériel": "GPU AMD dédié sous Linux",
            "Statut annoncé": "Expérimental, pas encore validé",
          },
        ],
        items: [
          "Licence : le code propre d’ODS est sous [Apache-2.0](https://github.com/Osmantic/ODS/blob/main/LICENSE)",
          "Le runtime Portal fourni peut être utilisé et modifié, y compris commercialement, uniquement au sein d’ODS ([licences](https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md))",
          "Les services fournis et les poids des modèles gardent leurs propres licences",
          "Sans GPU adapté, `./install.sh --cloud` depuis le code source envoie les requêtes à des fournisseurs cloud avec vos clés API",
        ],
        note: "Confidentialité, telle que la décrit le projet : pas de télémétrie ; l’inférence locale, les conversations et les fichiers restent sur votre machine ; les recherches web vont aux moteurs de recherche ; ODS interroge GitHub sur les nouvelles versions sauf avec `DISABLE_UPDATE_CHECK=true`.",
      },
      history: {
        id: "dreamserver-history",
        title: "Historique des versions",
        content: "**Au cours de 2026, le projet est passé de « Dream Server » à « ODS ».** Les titres des versions gardent l’ancien nom jusqu’à la v2.5.2, puis ODS à partir de la v2.5.3.",
        columns: [
          "Version",
          "Date",
        ],
        rows: [
          { "Version": 'v3.0.0', "Date": formatDisplayDate('2026-09-24', 'fr') },
          { "Version": 'v2.6.0', "Date": formatDisplayDate('2026-07-28', 'fr') },
          { "Version": 'v2.5.3', "Date": formatDisplayDate('2026-05-26', 'fr') },
          { "Version": 'v2.5.0', "Date": formatDisplayDate('2026-05-21', 'fr') },
          { "Version": 'v2.0.0', "Date": formatDisplayDate('2026-03-04', 'fr') },
          { "Version": 'v1.0.0', "Date": formatDisplayDate('2026-02-22', 'fr') },
        ],
      },
      comparisonGPUStack: {
        id: "dreamserver-vs-gpustack",
        title: "ODS face à GPUStack",
        content: "**ODS assemble un ensemble applicatif complet, tandis que [GPUStack](/fr/power-local-llm/gpustack-review) se concentre sur le service de modèles sur plusieurs GPU.** Choisissez selon la tâche, pas selon le nombre de fonctions.",
        columns: [
          "Aspect",
          "ODS",
          "GPUStack",
        ],
        rows: [
          {
            Aspect: "Objectif",
            ODS: "Chat, outils et options autour de modèles locaux",
            GPUStack: "Service de modèles sur clusters de GPU",
          },
          {
            Aspect: "Échelle",
            ODS: "Une machine à vous",
            GPUStack: "Une ou plusieurs machines",
          },
        ],
        note: "D’après la documentation de chaque projet, sans benchmark PromptQuorum.",
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "À qui s’adresse ODS ?",
        content: "**Tout dépend de la part de l’ensemble dont vous avez besoin et de la maintenance que vous acceptez.**",
        subsections: [
          {
            title: "À choisir si",
            list: [
              "Vous voulez chat, recherche, automatisation et images sur une seule machine",
              "Le terminal et Docker ne vous gênent pas",
              "Vous suivrez les avis et mettrez à jour en relançant l’installateur",
            ],
          },
          {
            title: "À éviter si",
            list: [
              "Vous n’avez besoin que de modèles locaux : voyez [Ollama](/fr/power-local-llm/ollama-review)",
              "Il vous faut des versions signées et qualifiées pour la production",
              "Vous voulez une application de bureau en double-clic",
            ],
          },
        ],
      },
      competitors: {
        id: "competitors",
        title: "Concurrents et alternatives",
        content: "**Ces outils couvrent une partie du même besoin.**",
        columns: [
          "Outil",
          "Connu pour",
        ],
        rows: [
          {
            Outil: "[GPUStack](/fr/power-local-llm/gpustack-review)",
            "Connu pour": "Service de modèles en cluster GPU",
          },
          {
            Outil: "[Lemonade](/fr/power-local-llm/lemonade-review)",
            "Connu pour": "Serveur d’IA locale soutenu par AMD",
          },
          {
            Outil: "[Docker Model Runner](/fr/power-local-llm/docker-model-runner-review)",
            "Connu pour": "Exécuter des modèles avec les outils Docker",
          },
          {
            Outil: "[goose](/fr/power-local-llm/goose-review)",
            "Connu pour": "Agent axé sur le local",
          },
        ],
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Dream Server est-il abandonné ?",
            a: "Non. Le nom a changé et le dépôt a continué d’être mis à jour ensuite.",
          },
          {
            q: "Pourquoi une recherche « DreamServer » peut-elle manquer le code ?",
            a: "Le dépôt s’appelle Osmantic/ODS : cherchez Osmantic ou ODS.",
          },
          {
            q: "Puis-je utiliser mon propre modèle GGUF ?",
            a: "Oui, pour un GGUF en un seul fichier : copiez-le dans le dossier des modèles et chargez-le depuis Models dans le tableau de bord.",
          },
          {
            q: "ODS est-il accessible depuis mon réseau par défaut ?",
            a: "Selon le README, les ports publiés sont limités à la boucle locale par défaut et l’ouverture au réseau est facultative. L’avis critique couvre le DNS rebinding même sur localhost avec l’ancien code.",
          },
          {
            q: "Comment vérifier que mon modèle fonctionne ?",
            a: "Envoyez un message dans le chat ; `ods status` indique l’état des services et du GPU.",
          },
        ],
      },
      sources: {
        id: "sources",
        title: "Sources",
        links: [
          {
            url: "https://github.com/Osmantic/ODS",
            title: "Dépôt et README",
            description: "Fonctions, plateformes, commandes d’installation et confidentialité.",
          },
          {
            url: "https://github.com/Osmantic/ODS/releases",
            title: "Versions publiées",
            description: "Noms et dates des versions.",
          },
          {
            url: "https://github.com/Osmantic/ODS/security/advisories",
            title: "Avis de sécurité",
            description: "Gravité, versions concernées et correctifs.",
          },
          {
            url: "https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md",
            title: "Notes de licence",
            description: "Code Apache-2.0 et licence distincte du runtime Portal.",
          },
          {
            url: "https://osmantic.com",
            title: "Site d’Osmantic",
            description: "Site du mainteneur.",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Annuaire de l’IA locale](/fr/directory) — Tous les outils d’IA locale de l’annuaire",
          "[Avis sur GPUStack](/fr/power-local-llm/gpustack-review) — Une autre solution pour servir des modèles sur GPU",
          "[Avis sur Lemonade](/fr/power-local-llm/lemonade-review) — Serveur d’IA locale soutenu par AMD",
          "[Avis sur n8n](/fr/power-local-llm/n8n-review) — Automatisation de tâches qu’ODS peut ajouter",
        ],
      },
    },
  },
  ja: {
    designSkin: "hub",
    theme: "Local AI Agents & Tool Use",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-04-01",
    publishDate: "2026-09-19",
    dateModified: "2026-12-14",
    educationalLevel: "Intermediate",
    audience: "Linux、Apple Silicon、Windowsの自分のマシンでローカルAIサーバーを運用したい方",
    primaryTerm: "DreamServer",
    title: "DreamServer（ODS）レビュー：自分で運用するローカルAIサーバー",
    seoTitle: "DreamServer（ODS）レビュー：ローカルAIサーバー",
    heroImage: "/images/dreamserver-review-hero-ja.webp",
    intro: "DreamServerはODSの旧称で、オープンソースのAIサービスをまとめて自分のサーバーにするインストーラーです。",
    metaDescription: "DreamServerはODSに改称されました。標準インストールの中身、任意の追加機能、公開されたセキュリティ勧告、向いている人を公式情報にもとづいて解説します。",
    readTime: "7分で読める",
    targetKeywords: [
      "DreamServer レビュー",
      "Dream Server ローカルAI",
      "Osmantic ODS",
      "ローカルAIサーバー",
      "Osmantic Deployment System",
    ],
    leadAnswerBlock: "**DreamServerは現在ODS（Osmantic Deployment System）という名称で、手元のハードウェアにローカルAIサーバーを構築するOsmanticの無料インストーラーです。** 接続済みの構成が欲しく、自分で更新を続けられる方に向いています。現在の導入元は署名のない開発ブランチだからです。",
    quickAnswerTop: {
      ja: {
        question: "DreamServerはどうなりましたか？",
        answer: "ODSとして継続しています。リポジトリはgithub.com/Osmantic/ODSで、開発は続いています。",
        bullets: [
          "標準構成はローカル推論、ダッシュボード、チャット画面です",
          "音声、エージェント、RAG、画像生成は任意の追加機能です",
          `ソースのバージョンはv3.0.0、リポジトリの最終更新は${formatDisplayDate(UPDATED, 'ja')}です`,
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "重要ポイント",
        anchor: "tldr",
      },
      {
        label: "DreamServer（ODS）とは",
        anchor: "what-is-dreamserver",
      },
      {
        label: "セキュリティ勧告と更新方法",
        anchor: "security",
      },
      {
        label: "ODSでインストールされるもの",
        anchor: "what-dreamserver-does",
      },
      {
        label: "ODSのインストール",
        anchor: "download-links",
      },
      {
        label: "対応環境・料金・ライセンス",
        anchor: "platform-and-licensing",
      },
      {
        label: "リリースの歴史",
        anchor: "dreamserver-history",
      },
      {
        label: "ODSとGPUStackの比較",
        anchor: "dreamserver-vs-gpustack",
      },
      {
        label: "ODSが向いている人",
        anchor: "who-should-use",
      },
      {
        label: "競合と代替ツール",
        anchor: "competitors",
      },
      {
        label: "よくある質問",
        anchor: "faq",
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
            text: "DreamServerはODSの旧称で、オープンソースのAIサービスをまとめて自分のサーバーにするインストーラーです。",
          },
          {
            type: "plain-terms",
            text: "モデルサーバーやチャット画面を手作業でつなぐ代わりに、スクリプトを1回実行し、追加機能はダッシュボードで有効にします。",
          },
        ],
        items: [
          "現在の名称はODSで、古いリリースの題名は「Dream Server」でした",
          "独自コードはApache-2.0ですが、同梱のアシスタントPortalはODS内に限る別ライセンスです",
          "プロジェクトによると無料で、アカウントや定期購読は不要です",
          "導入前、またはすでに運用中の場合は、セキュリティ情報を確認してください",
        ],
        callouts: [
          {
            type: "warning",
            text: `セキュリティ：プロジェクトは${formatDisplayDate(ADVISORIES, 'ja')}以降に5件の勧告を公開し、うち1件は重大（Critical）です。タグ付きのv3.0.0は影響を受けるため、導入しないよう案内されています。`,
          },
        ],
      },
      overview: {
        id: "what-is-dreamserver",
        title: "DreamServer（ODS）とは",
        content: "**ODSは新しい推論エンジンではなく、既存のオープンソースソフトをまとめるインストーラー兼管理レイヤーです。** GPUを検出して適したモデルを選び、認証情報を生成し、接続済みのサービスを起動します。大半のサービスはDockerで動きます。",
        items: [
          "開発元：[Osmantic](https://osmantic.com)",
          `リポジトリ：[github.com/Osmantic/ODS](https://github.com/Osmantic/ODS)（${formatDisplayDate(CREATED, 'ja')}作成）`,
          `確認したバージョン：v3.0.0（mainブランチのソースバージョン）`,
          `リポジトリの最終更新：${formatDisplayDate(UPDATED, 'ja')}`,
          `${formatDisplayDate(CHECKED, 'ja')}時点のコミュニティ：GitHubスター${starsFor('ja')('dreamserver')}、フォーク1,173、未解決Issue 361件`,
          "操作方法：Webダッシュボードと`ods`コマンド",
        ],
      },
      security: {
        id: "security",
        title: "セキュリティ勧告と更新方法",
        content: "**各勧告は修正済みとされていますが、すべての修正を含むタグ付きリリースはありません。修正はmainブランチにあります。** 重大な[GHSA-vqpg-pvjj-4cmq](https://github.com/Osmantic/ODS/security/advisories/GHSA-vqpg-pvjj-4cmq)は、ダッシュボードの管理APIにネットワークやDNSリバインディング経由でサインインなしに到達できた問題です。",
        items: [
          "公開された深刻度：重大1件、高2件、中2件（[勧告一覧](https://github.com/Osmantic/ODS/security/advisories)）",
          "`ods update`はコンテナイメージを更新するだけで、コードの修正は適用されません",
          "更新方法は[セキュリティポリシー](https://github.com/Osmantic/ODS/blob/main/ods/SECURITY.md)のとおり、バックアップ後に新しいインストーラーを上書き実行します",
          "更新目的でアンインストールや`--force`を使わないでください。チャット履歴やアカウントが消えると注意されています",
          "バージョン間の上書きアップグレードは、まだリリースとして検証されていないとされています",
        ],
      },
      features: {
        id: "what-dreamserver-does",
        title: "ODSでインストールされるもの",
        content: "**標準のCore構成は機能一覧の印象より小さく、推論、ダッシュボード、チャット画面、ローカル運用の機能です。** その他はインストーラーのメニューかExtensionsページで選びます。",
        columns: [
          "分野",
          "構成要素",
          "標準",
        ],
        rows: [
          {
            "分野": "推論",
            "構成要素": "llama-server、モデルルーター（代替にvLLM）",
            "標準": "Core",
          },
          {
            "分野": "チャット",
            "構成要素": "Portalまたは[Open WebUI](/ja/local-llms/open-webui-review)",
            "標準": "Core",
          },
          {
            "分野": "エージェント",
            "構成要素": "Hermes Agent、[n8n](/ja/power-local-llm/n8n-review)、OpenCode",
            "標準": "任意",
          },
          {
            "分野": "検索・文書",
            "構成要素": "Qdrant、SearXNG、Perplexica",
            "標準": "任意",
          },
          {
            "分野": "音声・画像",
            "構成要素": "Whisper、Kokoro、[ComfyUI](/ja/power-local-llm/comfyui-review)",
            "標準": "任意",
          },
          {
            "分野": "プライバシー・監視",
            "構成要素": "Privacy Shield、Token Spy、Langfuse",
            "標準": "任意",
          },
        ],
        note: "PortalはApple Silicon搭載Mac、およびsystemdを使うUbuntu 24.04/26.04かDebian 12（条件を満たすWSL2を含む）で動きます。その他の環境ではOpen WebUIを使います。クラウドやハイブリッドの振り分けは[LiteLLM](/ja/power-local-llm/litellm-review)が担当します。",
      },
      downloadLinks: {
        id: "download-links",
        title: "ODSのインストール",
        content: "**ワンライナーが取得するのはmainブランチで、プロジェクトは署名がなく変化し続けるものと説明しています。** 先にスクリプトを確認してください。方法は[Installer Trust](https://github.com/Osmantic/ODS/blob/main/ods/docs/INSTALLER_TRUST.md)にあります。",
        numberedItems: [
          {
            title: "セキュリティ勧告を確認する",
            whyItMatters: "既知の問題を踏まえて、何を導入するかを判断できます。",
          },
          {
            title: "LinuxまたはmacOS：`curl -fsSL https://install.osmantic.com/ods.sh | bash`を実行する",
            whyItMatters: "DockerとComposeが必要で、macOSではDocker Desktopを起動しておきます。",
          },
          {
            title: "Windows：READMEのPowerShellブロックを通常のウィンドウに貼り付ける",
            whyItMatters: "WSL2、Docker Desktop、Ubuntuを準備します。空き容量40 GBが必要です。",
          },
          {
            title: "`http://localhost:3001`でダッシュボードを開く",
            whyItMatters: "任意サービスの追加とモデルの切り替えができます。",
          },
          {
            title: "テストメッセージを送る",
            whyItMatters: "ダッシュボードが表示されても、モデルが応答する証拠にはならないとされています。",
          },
        ],
        columns: [
          "資料",
          "リンク",
        ],
        rows: [
          {
            "資料": "公式サイト",
            "リンク": "[osmantic.com](https://osmantic.com)",
          },
          {
            "資料": "ソースコード",
            "リンク": "[github.com/Osmantic/ODS](https://github.com/Osmantic/ODS)",
          },
          {
            "資料": "Windows向けガイド",
            "リンク": "[Windows Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/WINDOWS-QUICKSTART.md)",
          },
          {
            "資料": "macOS向けガイド",
            "リンク": "[macOS Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/MACOS-QUICKSTART.md)",
          },
        ],
        note: "デスクトップアプリではなく、ターミナルから導入します。モデルが未取得の場合は、起動用モデル（Qwen3.5 2B、約1.3 GB）でチャットしながら本来のモデルをダウンロードできます。その後サーバーが再起動するため、処理中のリクエストは再送が必要です。",
      },
      platformLicensing: {
        id: "platform-and-licensing",
        title: "対応環境・料金・ライセンス",
        content: "**ODS自体は無料で、クラウドのアカウントや定期購読は不要とされています。** クラウドモデル、任意のBrave Search API、その他の外部サービスは各社の条件で課金されます。",
        columns: [
          "ハードウェア",
          "公式の対応状況",
        ],
        rows: [
          {
            "ハードウェア": "NVIDIA搭載Linux",
            "公式の対応状況": "対応",
          },
          {
            "ハードウェア": "AMD Strix Halo搭載Linux",
            "公式の対応状況": "対応",
          },
          {
            "ハードウェア": "Apple Silicon（M1以降）のmacOS",
            "公式の対応状況": "対応",
          },
          {
            "ハードウェア": "Docker Desktop + WSL2のWindows",
            "公式の対応状況": "対応",
          },
          {
            "ハードウェア": "Intel Arc",
            "公式の対応状況": "実験的",
          },
          {
            "ハードウェア": "LinuxのAMD単体GPU",
            "公式の対応状況": "実験的（未検証）",
          },
        ],
        items: [
          "ライセンス：ODS独自のコードは[Apache-2.0](https://github.com/Osmantic/ODS/blob/main/LICENSE)です",
          "同梱のPortalランタイムは、商用を含め利用と改変ができますが、ODSの一部としてに限られます（[ライセンス説明](https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md)）",
          "同梱サービスとモデルの重みには、それぞれのライセンスが適用されます",
          "適したGPUがない場合は、ソースから`./install.sh --cloud`を実行し、自分のAPIキーでクラウドのモデルを使います",
        ],
        note: "プロジェクトの説明するプライバシー：テレメトリーはなく、ローカル推論、チャット、ファイルは手元に残ります。Web検索は検索事業者に送られます。`DISABLE_UPDATE_CHECK=true`を設定しない限り、GitHubで新しいリリースを確認します。",
      },
      history: {
        id: "dreamserver-history",
        title: "リリースの歴史",
        content: "**2026年の間に、名称は「Dream Server」から「ODS」に変わりました。** v2.5.2まではリリース名が旧称、v2.5.3以降はODSです。",
        columns: [
          "リリース",
          "日付",
        ],
        rows: [
          { "リリース": 'v3.0.0', "日付": formatDisplayDate('2026-09-24', 'ja') },
          { "リリース": 'v2.6.0', "日付": formatDisplayDate('2026-07-28', 'ja') },
          { "リリース": 'v2.5.3', "日付": formatDisplayDate('2026-05-26', 'ja') },
          { "リリース": 'v2.5.0', "日付": formatDisplayDate('2026-05-21', 'ja') },
          { "リリース": 'v2.0.0', "日付": formatDisplayDate('2026-03-04', 'ja') },
          { "リリース": 'v1.0.0', "日付": formatDisplayDate('2026-02-22', 'ja') },
        ],
      },
      comparisonGPUStack: {
        id: "dreamserver-vs-gpustack",
        title: "ODSとGPUStackの比較",
        content: "**ODSはアプリ一式を構築し、[GPUStack](/ja/power-local-llm/gpustack-review)はGPUでのモデル配信に集中します。** 機能の数ではなく用途で選んでください。",
        columns: [
          "項目",
          "ODS",
          "GPUStack",
        ],
        rows: [
          {
            "項目": "主な目的",
            ODS: "ローカルモデル周りのチャットとツール",
            GPUStack: "GPUクラスターでのモデル配信",
          },
          {
            "項目": "規模",
            ODS: "自分の1台",
            GPUStack: "1台または複数台",
          },
        ],
        note: "各プロジェクトの文書にもとづくもので、PromptQuorumのベンチマークではありません。",
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "ODSが向いている人",
        content: "**必要な範囲と、引き受けられる保守の量で判断してください。**",
        subsections: [
          {
            title: "向いている場合",
            list: [
              "チャット、検索、自動化、画像生成を1台にまとめたい",
              "ターミナルとDockerに抵抗がない",
              "勧告を確認し、インストーラーの再実行で更新できる",
            ],
          },
          {
            title: "他を検討すべき場合",
            list: [
              "ローカルモデルだけ必要なら[Ollama](/ja/power-local-llm/ollama-review)を検討してください",
              "本番運用に署名・検証済みのリリースが必要",
              "ダブルクリックで使えるデスクトップアプリが欲しい",
            ],
          },
        ],
      },
      competitors: {
        id: "competitors",
        title: "競合と代替ツール",
        content: "**次のツールは同じ用途の一部をカバーします。**",
        columns: [
          "ツール",
          "特徴",
        ],
        rows: [
          {
            "ツール": "[GPUStack](/ja/power-local-llm/gpustack-review)",
            "特徴": "GPUクラスターでのモデル配信",
          },
          {
            "ツール": "[Lemonade](/ja/power-local-llm/lemonade-review)",
            "特徴": "AMDが支援するローカルAIサーバー",
          },
          {
            "ツール": "[Docker Model Runner](/ja/power-local-llm/docker-model-runner-review)",
            "特徴": "Dockerのツールでモデルを実行",
          },
          {
            "ツール": "[goose](/ja/power-local-llm/goose-review)",
            "特徴": "ローカル重視のエージェント",
          },
        ],
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Dream Serverは開発終了ですか？",
            a: "いいえ。名称が変わり、その後もリポジトリは更新されています。",
          },
          {
            q: "DreamServerで検索してもコードが見つからないのはなぜですか？",
            a: "リポジトリはOsmantic/ODSです。OsmanticかODSで検索してください。",
          },
          {
            q: "自分のGGUFモデルは使えますか？",
            a: "単一ファイルのGGUFなら使えます。モデルフォルダーにコピーし、ダッシュボードのModelsから読み込みます。",
          },
          {
            q: "初期設定でネットワークからアクセスできますか？",
            a: "READMEによると公開ポートは初期状態でループバックに限定され、LAN公開は任意です。ただし重大な勧告は、古いコードではlocalhostでもDNSリバインディングの影響があるとしています。",
          },
          {
            q: "モデルが動いているか確認するには？",
            a: "チャットでメッセージを送ってください。`ods status`でサービスとGPUの状態も確認できます。",
          },
        ],
      },
      sources: {
        id: "sources",
        title: "出典",
        links: [
          {
            url: "https://github.com/Osmantic/ODS",
            title: "リポジトリとREADME",
            description: "機能、対応環境、導入コマンド、プライバシーの説明。",
          },
          {
            url: "https://github.com/Osmantic/ODS/releases",
            title: "リリース",
            description: "リリース名と日付。",
          },
          {
            url: "https://github.com/Osmantic/ODS/security/advisories",
            title: "セキュリティ勧告",
            description: "深刻度、影響範囲、修正内容。",
          },
          {
            url: "https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md",
            title: "ライセンス説明",
            description: "Apache-2.0のコードと、Portalランタイムの別ライセンス。",
          },
          {
            url: "https://osmantic.com",
            title: "Osmantic公式サイト",
            description: "開発元のサイト。",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[ローカルAIディレクトリ](/ja/directory) — ローカルAIツールの一覧",
          "[GPUStackレビュー](/ja/power-local-llm/gpustack-review) — GPUでモデルを配信する別の選択肢",
          "[Lemonadeレビュー](/ja/power-local-llm/lemonade-review) — AMDが支援するローカルAIサーバー",
          "[n8nレビュー](/ja/power-local-llm/n8n-review) — ODSに追加できるワークフロー自動化",
        ],
      },
    },
  },
  pt: {
    designSkin: "hub",
    theme: "Local AI Agents & Tool Use",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-04-01",
    publishDate: "2026-09-19",
    dateModified: "2026-12-14",
    educationalLevel: "Intermediate",
    audience: "Pessoas que querem hospedar o próprio servidor de IA local em Linux, Apple Silicon ou Windows",
    primaryTerm: "DreamServer",
    title: "DreamServer (ODS): análise do servidor de IA local",
    seoTitle: "DreamServer (ODS): análise do servidor de IA local",
    heroImage: "/images/dreamserver-review-hero-pt.webp",
    intro: "DreamServer é o nome antigo do ODS, um instalador que conecta serviços de IA de código aberto em um servidor hospedado por você.",
    metaDescription: "O DreamServer agora é ODS, da Osmantic: o que vem na instalação padrão, o que é opcional, os alertas de segurança e para quem esse servidor faz sentido.",
    readTime: "7 min de leitura",
    targetKeywords: [
      "DreamServer análise",
      "Dream Server IA local",
      "Osmantic ODS",
      "Osmantic Deployment System",
      "servidor de IA local",
    ],
    leadAnswerBlock: "**O DreamServer, hoje chamado ODS (Osmantic Deployment System), é um instalador gratuito da Osmantic que monta um servidor de IA local no seu próprio hardware.** Ele faz sentido se você quer um conjunto já conectado e vai mantê-lo atualizado, porque a fonte de instalação atual é um ramo de desenvolvimento sem assinatura.",
    quickAnswerTop: {
      pt: {
        question: "O que aconteceu com o DreamServer?",
        answer: "Ele continua como ODS. O repositório é github.com/Osmantic/ODS e o desenvolvimento segue ativo.",
        bullets: [
          "Instalação padrão: inferência local, painel e interface de chat",
          "Voz, agentes, RAG e imagens são complementos opcionais",
          `Versão do código v3.0.0; última atualização do repositório: ${formatDisplayDate(UPDATED, 'pt')}`,
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "Pontos principais",
        anchor: "tldr",
      },
      {
        label: "O que é o DreamServer (ODS)?",
        anchor: "what-is-dreamserver",
      },
      {
        label: "Alertas de segurança e atualizações",
        anchor: "security",
      },
      {
        label: "O que o ODS instala?",
        anchor: "what-dreamserver-does",
      },
      {
        label: "Instalar o ODS",
        anchor: "download-links",
      },
      {
        label: "Plataformas, preço e licença",
        anchor: "platform-and-licensing",
      },
      {
        label: "Histórico de versões",
        anchor: "dreamserver-history",
      },
      {
        label: "ODS e GPUStack",
        anchor: "dreamserver-vs-gpustack",
      },
      {
        label: "Para quem é o ODS?",
        anchor: "who-should-use",
      },
      {
        label: "Concorrentes e alternativas",
        anchor: "competitors",
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq",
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
            text: "DreamServer é o nome antigo do ODS, um instalador que conecta serviços de IA de código aberto em um servidor hospedado por você.",
          },
          {
            type: "plain-terms",
            text: "Em vez de ligar manualmente o servidor de modelos, a página de chat e as ferramentas, você roda um script e ativa extras pelo painel.",
          },
        ],
        items: [
          "ODS é o nome atual; as versões antigas tinham \"Dream Server\" no título",
          "O código próprio usa Apache-2.0, mas o assistente Portal incluído tem licença própria, restrita ao ODS",
          "Segundo o projeto, é gratuito e não exige conta nem assinatura",
          "Leia o alerta de segurança antes de instalar ou se você já usa o sistema",
        ],
        callouts: [
          {
            type: "warning",
            text: `Segurança: o projeto publicou cinco alertas a partir de ${formatDisplayDate(ADVISORIES, 'pt')}, um deles crítico. A versão marcada v3.0.0 é afetada e o projeto orienta a não implantá-la.`,
          },
        ],
      },
      overview: {
        id: "what-is-dreamserver",
        title: "O que é o DreamServer (ODS)?",
        content: "**O ODS não é um novo motor de inferência: é um instalador e uma camada de controle sobre softwares de código aberto já existentes.** Ele detecta sua placa de vídeo, escolhe um modelo que caiba, gera credenciais e inicia serviços já conectados. A maioria roda em Docker.",
        items: [
          "Mantenedor: [Osmantic](https://osmantic.com)",
          `Repositório: [github.com/Osmantic/ODS](https://github.com/Osmantic/ODS), criado em ${formatDisplayDate(CREATED, 'pt')}`,
          `Versão analisada: v3.0.0 (versão do código no ramo principal)`,
          `Última atualização do repositório: ${formatDisplayDate(UPDATED, 'pt')}`,
          `Comunidade em ${formatDisplayDate(CHECKED, 'pt')}: ${starsFor('pt')('dreamserver')} estrelas no GitHub, 1.173 forks, 361 issues abertas`,
          "Controle: painel web e a linha de comando `ods`",
        ],
      },
      security: {
        id: "security",
        title: "Alertas de segurança e atualizações",
        content: "**Os alertas constam como corrigidos, mas nenhuma versão marcada reúne todas as correções; elas estão no ramo principal.** O crítico, [GHSA-vqpg-pvjj-4cmq](https://github.com/Osmantic/ODS/security/advisories/GHSA-vqpg-pvjj-4cmq), descreve uma API de administração do painel acessível sem login pela rede e por DNS rebinding.",
        items: [
          "Gravidade publicada: 1 crítico, 2 altos, 2 médios ([lista de alertas](https://github.com/Osmantic/ODS/security/advisories))",
          "`ods update` apenas renova as imagens dos contêineres; não aplica correções de código",
          "Para atualizar, a [política de segurança](https://github.com/Osmantic/ODS/blob/main/ods/SECURITY.md) manda fazer backup e rodar o instalador mais novo sobre a instalação existente",
          "Não desinstale nem use `--force` para atualizar: o projeto avisa que isso apaga o histórico de chat e as contas",
          "Segundo o projeto, atualizações diretas entre versões ainda não são qualificadas para releases",
        ],
      },
      features: {
        id: "what-dreamserver-does",
        title: "O que o ODS instala?",
        content: "**A instalação Core padrão é menor do que a lista de recursos sugere: inferência, painel, interface de chat e operação local.** O restante é escolhido no menu do instalador ou na página Extensions.",
        columns: [
          "Área",
          "Componentes",
          "Padrão",
        ],
        rows: [
          {
            "Área": "Inferência",
            Componentes: "llama-server, roteador de modelos; vLLM como alternativa",
            "Padrão": "Core",
          },
          {
            "Área": "Chat",
            Componentes: "Portal ou [Open WebUI](/pt/local-llms/open-webui-review)",
            "Padrão": "Core",
          },
          {
            "Área": "Agentes",
            Componentes: "Hermes Agent, [n8n](/pt/power-local-llm/n8n-review), OpenCode",
            "Padrão": "Opcional",
          },
          {
            "Área": "Busca e documentos",
            Componentes: "Qdrant, SearXNG, Perplexica",
            "Padrão": "Opcional",
          },
          {
            "Área": "Voz e imagens",
            Componentes: "Whisper, Kokoro, [ComfyUI](/pt/power-local-llm/comfyui-review)",
            "Padrão": "Opcional",
          },
          {
            "Área": "Privacidade e controle",
            Componentes: "Privacy Shield, Token Spy, Langfuse",
            "Padrão": "Opcional",
          },
        ],
        note: "O Portal roda em Macs com Apple Silicon e no Ubuntu 24.04/26.04 ou Debian 12 com systemd, inclusive em configurações WSL2 qualificadas. Nos demais, usa-se o Open WebUI. O [LiteLLM](/pt/power-local-llm/litellm-review) cuida do roteamento em nuvem e híbrido.",
      },
      downloadLinks: {
        id: "download-links",
        title: "Instalar o ODS",
        content: "**O instalador de uma linha baixa o ramo principal, que o projeto descreve como sem assinatura e em constante mudança.** Inspecione o script antes; o projeto explica como em [Installer Trust](https://github.com/Osmantic/ODS/blob/main/ods/docs/INSTALLER_TRUST.md).",
        numberedItems: [
          {
            title: "Confira os alertas de segurança",
            whyItMatters: "Assim você decide o que instalar sabendo dos problemas publicados.",
          },
          {
            title: "Linux ou macOS: execute `curl -fsSL https://install.osmantic.com/ods.sh | bash`",
            whyItMatters: "Exige Docker e Compose; no macOS, o Docker Desktop precisa estar aberto.",
          },
          {
            title: "Windows: cole o bloco PowerShell do README em uma janela comum",
            whyItMatters: "Ele prepara WSL2, Docker Desktop e Ubuntu; são necessários 40 GB livres em disco.",
          },
          {
            title: "Abra o painel em `http://localhost:3001`",
            whyItMatters: "Ali você adiciona serviços opcionais e troca de modelo.",
          },
          {
            title: "Envie uma mensagem de teste",
            whyItMatters: "O projeto alerta que o painel carregado não prova que o modelo responde.",
          },
        ],
        columns: [
          "Recurso",
          "Link",
        ],
        rows: [
          {
            Recurso: "Site",
            Link: "[osmantic.com](https://osmantic.com)",
          },
          {
            Recurso: "Código-fonte",
            Link: "[github.com/Osmantic/ODS](https://github.com/Osmantic/ODS)",
          },
          {
            Recurso: "Guia para Windows",
            Link: "[Windows Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/WINDOWS-QUICKSTART.md)",
          },
          {
            Recurso: "Guia para macOS",
            Link: "[macOS Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/MACOS-QUICKSTART.md)",
          },
        ],
        note: "É uma instalação pelo terminal, não um aplicativo de desktop. Se ainda faltar baixar um modelo, um modelo inicial (Qwen3.5 2B, cerca de 1.3 GB) permite conversar enquanto o maior é baixado; depois o servidor reinicia e as requisições em andamento precisam ser repetidas.",
      },
      platformLicensing: {
        id: "platform-and-licensing",
        title: "Plataformas, preço e licença",
        content: "**O ODS em si não custa nada, e o projeto afirma que não é preciso conta em nuvem nem assinatura.** Modelos em nuvem, a API opcional do Brave Search e outros serviços externos cobram conforme os próprios termos.",
        columns: [
          "Hardware",
          "Status informado",
        ],
        rows: [
          {
            Hardware: "Linux com NVIDIA",
            "Status informado": "Suportado",
          },
          {
            Hardware: "Linux com AMD Strix Halo",
            "Status informado": "Suportado",
          },
          {
            Hardware: "macOS com Apple Silicon (M1+)",
            "Status informado": "Suportado",
          },
          {
            Hardware: "Windows via Docker Desktop + WSL2",
            "Status informado": "Suportado",
          },
          {
            Hardware: "Intel Arc",
            "Status informado": "Experimental",
          },
          {
            Hardware: "GPU AMD dedicada no Linux",
            "Status informado": "Experimental, ainda não validada",
          },
        ],
        items: [
          "Licença: o código próprio do ODS usa [Apache-2.0](https://github.com/Osmantic/ODS/blob/main/LICENSE)",
          "O runtime Portal incluído pode ser usado e modificado, inclusive comercialmente, apenas como parte do ODS ([licenças](https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md))",
          "Os serviços incluídos e os pesos dos modelos mantêm as próprias licenças",
          "Sem uma placa adequada, `./install.sh --cloud` a partir do código-fonte envia os modelos para provedores de nuvem com as suas chaves de API",
        ],
        note: "Privacidade, segundo o projeto: sem telemetria; inferência local, conversas e arquivos ficam no seu hardware; buscas na web vão aos buscadores; o ODS consulta o GitHub sobre novas versões, exceto com `DISABLE_UPDATE_CHECK=true`.",
      },
      history: {
        id: "dreamserver-history",
        title: "Histórico de versões",
        content: "**Ao longo de 2026, o projeto passou de \"Dream Server\" para \"ODS\".** Os títulos das versões usam o nome antigo até a v2.5.2 e ODS a partir da v2.5.3.",
        columns: [
          "Versão",
          "Data",
        ],
        rows: [
          { "Versão": 'v3.0.0', "Data": formatDisplayDate('2026-09-24', 'pt') },
          { "Versão": 'v2.6.0', "Data": formatDisplayDate('2026-07-28', 'pt') },
          { "Versão": 'v2.5.3', "Data": formatDisplayDate('2026-05-26', 'pt') },
          { "Versão": 'v2.5.0', "Data": formatDisplayDate('2026-05-21', 'pt') },
          { "Versão": 'v2.0.0', "Data": formatDisplayDate('2026-03-04', 'pt') },
          { "Versão": 'v1.0.0', "Data": formatDisplayDate('2026-02-22', 'pt') },
        ],
      },
      comparisonGPUStack: {
        id: "dreamserver-vs-gpustack",
        title: "ODS e GPUStack",
        content: "**O ODS monta um conjunto completo de aplicações, enquanto o [GPUStack](/pt/power-local-llm/gpustack-review) se concentra em servir modelos em várias GPUs.** Escolha pela tarefa, não pela quantidade de recursos.",
        columns: [
          "Aspecto",
          "ODS",
          "GPUStack",
        ],
        rows: [
          {
            Aspecto: "Foco",
            ODS: "Chat, ferramentas e extras para modelos locais",
            GPUStack: "Servir modelos em clusters de GPU",
          },
          {
            Aspecto: "Escala",
            ODS: "Uma máquina sua",
            GPUStack: "Uma ou mais máquinas",
          },
        ],
        note: "Com base na documentação de cada projeto, não em um benchmark da PromptQuorum.",
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é o ODS?",
        content: "**A decisão depende de quanto do conjunto você precisa e de quanta manutenção aceita.**",
        subsections: [
          {
            title: "Use se",
            list: [
              "Você quer chat, busca, automação e imagens em uma só máquina",
              "Você se vira bem com terminal e Docker",
              "Você vai acompanhar os alertas e atualizar rodando o instalador de novo",
            ],
          },
          {
            title: "Procure outra opção se",
            list: [
              "Você só precisa de modelos locais: veja o [Ollama](/pt/power-local-llm/ollama-review)",
              "Você precisa de versões assinadas e qualificadas para produção",
              "Você quer um aplicativo de desktop de duplo clique",
            ],
          },
        ],
      },
      competitors: {
        id: "competitors",
        title: "Concorrentes e alternativas",
        content: "**Estas ferramentas cobrem partes da mesma tarefa.**",
        columns: [
          "Ferramenta",
          "Conhecida por",
        ],
        rows: [
          {
            Ferramenta: "[GPUStack](/pt/power-local-llm/gpustack-review)",
            "Conhecida por": "Servir modelos em cluster de GPUs",
          },
          {
            Ferramenta: "[Lemonade](/pt/power-local-llm/lemonade-review)",
            "Conhecida por": "Servidor de IA local com apoio da AMD",
          },
          {
            Ferramenta: "[Docker Model Runner](/pt/power-local-llm/docker-model-runner-review)",
            "Conhecida por": "Rodar modelos com ferramentas do Docker",
          },
          {
            Ferramenta: "[goose](/pt/power-local-llm/goose-review)",
            "Conhecida por": "Agente focado no uso local",
          },
        ],
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Dream Server foi descontinuado?",
            a: "Não. O nome mudou e o repositório continuou sendo atualizado depois.",
          },
          {
            q: "Por que buscar por DreamServer pode não achar o código?",
            a: "O repositório aparece como Osmantic/ODS; procure por Osmantic ou ODS.",
          },
          {
            q: "Posso usar meu próprio modelo GGUF?",
            a: "Sim, para GGUF de arquivo único: copie para a pasta de modelos e carregue em Models no painel.",
          },
          {
            q: "O ODS fica acessível na minha rede por padrão?",
            a: "Segundo o README, as portas publicadas ficam restritas ao loopback por padrão e a exposição na rede local é opcional. O alerta crítico inclui DNS rebinding até em localhost no código antigo.",
          },
          {
            q: "Como verificar se o modelo está funcionando?",
            a: "Envie uma mensagem no chat; `ods status` mostra o estado dos serviços e da GPU.",
          },
        ],
      },
      sources: {
        id: "sources",
        title: "Fontes",
        links: [
          {
            url: "https://github.com/Osmantic/ODS",
            title: "Repositório e README",
            description: "Recursos, plataformas, comandos de instalação e privacidade.",
          },
          {
            url: "https://github.com/Osmantic/ODS/releases",
            title: "Releases",
            description: "Nomes e datas das versões.",
          },
          {
            url: "https://github.com/Osmantic/ODS/security/advisories",
            title: "Alertas de segurança",
            description: "Gravidade, versões afetadas e correções.",
          },
          {
            url: "https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md",
            title: "Notas de licença",
            description: "Código Apache-2.0 e licença separada do runtime Portal.",
          },
          {
            url: "https://osmantic.com",
            title: "Site da Osmantic",
            description: "Site do mantenedor.",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leituras relacionadas",
        items: [
          "[Diretório de IA local](/pt/directory) — Todas as ferramentas de IA local do diretório",
          "[Análise do GPUStack](/pt/power-local-llm/gpustack-review) — Outra opção para servir modelos em GPU",
          "[Análise do Lemonade](/pt/power-local-llm/lemonade-review) — Servidor de IA local com apoio da AMD",
          "[Análise do n8n](/pt/power-local-llm/n8n-review) — Automação de fluxos que o ODS pode adicionar",
        ],
      },
    },
  },
  ar: {
    designSkin: "hub",
    theme: "Local AI Agents & Tool Use",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-04-01",
    publishDate: "2026-09-19",
    dateModified: "2026-12-14",
    educationalLevel: "Intermediate",
    audience: "من يريد تشغيل خادم ذكاء اصطناعي محلي خاص به على Linux أو Apple Silicon أو Windows",
    primaryTerm: "DreamServer",
    title: "مراجعة DreamServer (ODS): خادم ذكاء اصطناعي محلي",
    seoTitle: "مراجعة DreamServer (ODS): خادم ذكاء اصطناعي محلي",
    heroImage: "/images/dreamserver-review-hero-ar.webp",
    intro: "DreamServer هو الاسم السابق لـ ODS، وهو مثبّت يربط خدمات ذكاء اصطناعي مفتوحة المصدر في خادم تستضيفه بنفسك.",
    metaDescription: "أصبح DreamServer يُعرف باسم ODS من Osmantic: ما يتضمنه التثبيت الافتراضي، والمكونات الاختيارية، وتنبيهات الأمان المنشورة، ومن يناسبه هذا الخادم.",
    readTime: "7 دقائق للقراءة",
    targetKeywords: [
      "مراجعة DreamServer",
      "Dream Server ذكاء اصطناعي محلي",
      "Osmantic ODS",
      "خادم ذكاء اصطناعي محلي",
      "Osmantic Deployment System",
    ],
    leadAnswerBlock: "**DreamServer، الذي يحمل الآن اسم ODS (Osmantic Deployment System)، أداة تثبيت مجانية من Osmantic تُنشئ خادم ذكاء اصطناعي محلياً على عتادك.** يناسبك إن أردت منظومة موصولة مسبقاً وكنت ستتولى تحديثها، لأن مصدر التثبيت الحالي فرع تطوير غير موقّع.",
    quickAnswerTop: {
      ar: {
        question: "ماذا حدث لـ DreamServer؟",
        answer: "يستمر المشروع باسم ODS. المستودع هو github.com/Osmantic/ODS والتطوير متواصل.",
        bullets: [
          "التثبيت الافتراضي: استدلال محلي ولوحة تحكم وواجهة دردشة",
          "الصوت والوكلاء وRAG وتوليد الصور إضافات اختيارية",
          `إصدار الشيفرة v3.0.0؛ آخر تحديث للمستودع: ${formatDisplayDate(UPDATED, 'ar')}`,
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "النقاط الرئيسية",
        anchor: "tldr",
      },
      {
        label: "ما هو DreamServer (ODS)؟",
        anchor: "what-is-dreamserver",
      },
      {
        label: "تنبيهات الأمان والتحديثات",
        anchor: "security",
      },
      {
        label: "ماذا يثبّت ODS؟",
        anchor: "what-dreamserver-does",
      },
      {
        label: "تثبيت ODS",
        anchor: "download-links",
      },
      {
        label: "المنصات والتكلفة والرخصة",
        anchor: "platform-and-licensing",
      },
      {
        label: "تاريخ الإصدارات",
        anchor: "dreamserver-history",
      },
      {
        label: "ODS مقارنةً بـ GPUStack",
        anchor: "dreamserver-vs-gpustack",
      },
      {
        label: "من يناسبه ODS؟",
        anchor: "who-should-use",
      },
      {
        label: "المنافسون والبدائل",
        anchor: "competitors",
      },
      {
        label: "أسئلة شائعة",
        anchor: "faq",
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
            text: "DreamServer هو الاسم السابق لـ ODS، وهو مثبّت يربط خدمات ذكاء اصطناعي مفتوحة المصدر في خادم تستضيفه بنفسك.",
          },
          {
            type: "plain-terms",
            text: "بدلاً من ربط خادم النماذج وصفحة الدردشة والأدوات يدوياً، تشغّل نصاً برمجياً واحداً ثم تفعّل الإضافات من لوحة التحكم.",
          },
        ],
        items: [
          "الاسم الحالي ODS، وكانت عناوين الإصدارات القديمة تحمل \"Dream Server\"",
          "الشيفرة الأصلية برخصة Apache-2.0، لكن المساعد Portal المرفق له رخصة خاصة تقتصر على ODS",
          "مجاني دون حساب أو اشتراك بحسب المشروع",
          "اقرأ تنبيه الأمان قبل التثبيت، أو إن كنت تشغّله بالفعل",
        ],
        callouts: [
          {
            type: "warning",
            text: `الأمان: نشر المشروع خمسة تنبيهات بدءاً من ${formatDisplayDate(ADVISORIES, 'ar')}، أحدها حرج. الإصدار الموسوم v3.0.0 متأثر، ويقول المشروع إنه لا ينبغي نشره.`,
          },
        ],
      },
      overview: {
        id: "what-is-dreamserver",
        title: "ما هو DreamServer (ODS)؟",
        content: "**ODS ليس محرك استدلال جديداً، بل مثبّت وطبقة تحكم حول برمجيات مفتوحة المصدر قائمة.** يكتشف GPU لديك، ويختار نموذجاً مناسباً، وينشئ بيانات الدخول، ويشغّل خدمات موصولة مسبقاً. تعمل معظم الخدمات داخل Docker.",
        items: [
          "الجهة المشرفة: [Osmantic](https://osmantic.com)",
          `المستودع: [github.com/Osmantic/ODS](https://github.com/Osmantic/ODS)، أُنشئ في ${formatDisplayDate(CREATED, 'ar')}`,
          `الإصدار المُراجَع: v3.0.0 (إصدار الشيفرة في الفرع الرئيسي)`,
          `آخر تحديث للمستودع: ${formatDisplayDate(UPDATED, 'ar')}`,
          `المجتمع حتى ${formatDisplayDate(CHECKED, 'ar')}: ${starsFor('ar')('dreamserver')} نجمة على GitHub و1,173 تفرعاً و361 مشكلة مفتوحة`,
          "التحكم: لوحة ويب وسطر الأوامر `ods`",
        ],
      },
      security: {
        id: "security",
        title: "تنبيهات الأمان والتحديثات",
        content: "**تظهر التنبيهات على أنها أُصلحت، لكن لا يوجد إصدار موسوم يتضمن جميع الإصلاحات؛ فهي في الفرع الرئيسي.** التنبيه الحرج [GHSA-vqpg-pvjj-4cmq](https://github.com/Osmantic/ODS/security/advisories/GHSA-vqpg-pvjj-4cmq) يصف واجهة إدارة للوحة التحكم كان يمكن الوصول إليها دون تسجيل دخول من الشبكة وعبر DNS rebinding.",
        items: [
          "درجات الخطورة المنشورة: 1 حرج و2 مرتفعان و2 متوسطان ([قائمة التنبيهات](https://github.com/Osmantic/ODS/security/advisories))",
          "الأمر `ods update` يجدد صور الحاويات فقط ولا يطبق إصلاحات الشيفرة",
          "للتحديث تطلب [سياسة الأمان](https://github.com/Osmantic/ODS/blob/main/ods/SECURITY.md) أخذ نسخة احتياطية ثم تشغيل المثبّت الأحدث فوق التثبيت القائم",
          "لا تحذف التثبيت ولا تستخدم `--force` للتحديث: يحذّر المشروع من فقدان سجل المحادثات والحسابات",
          "الترقية المباشرة بين الإصدارات لم تُعتمد بعد للإصدارات بحسب المشروع",
        ],
      },
      features: {
        id: "what-dreamserver-does",
        title: "ماذا يثبّت ODS؟",
        content: "**تثبيت Core الافتراضي أصغر مما توحي به قائمة الميزات: استدلال ولوحة تحكم وواجهة دردشة وتشغيل محلي.** أما البقية فتُختار من قائمة المثبّت أو من صفحة Extensions.",
        columns: [
          "المجال",
          "المكونات",
          "الافتراضي",
        ],
        rows: [
          {
            "المجال": "الاستدلال",
            "المكونات": "llama-server وموجّه النماذج، مع vLLM كبديل",
            "الافتراضي": "Core",
          },
          {
            "المجال": "الدردشة",
            "المكونات": "Portal أو [Open WebUI](/ar/local-llms/open-webui-review)",
            "الافتراضي": "Core",
          },
          {
            "المجال": "الوكلاء",
            "المكونات": "Hermes Agent و[n8n](/ar/power-local-llm/n8n-review) وOpenCode",
            "الافتراضي": "اختياري",
          },
          {
            "المجال": "البحث والمستندات",
            "المكونات": "Qdrant وSearXNG وPerplexica",
            "الافتراضي": "اختياري",
          },
          {
            "المجال": "الصوت والصور",
            "المكونات": "Whisper وKokoro و[ComfyUI](/ar/power-local-llm/comfyui-review)",
            "الافتراضي": "اختياري",
          },
          {
            "المجال": "الخصوصية والمراقبة",
            "المكونات": "Privacy Shield وToken Spy وLangfuse",
            "الافتراضي": "اختياري",
          },
        ],
        note: "يعمل Portal على أجهزة Mac بشرائح Apple Silicon وعلى Ubuntu 24.04/26.04 أو Debian 12 مع systemd، بما في ذلك إعدادات WSL2 المؤهلة. وتستخدم الأجهزة الأخرى Open WebUI. يتولى [LiteLLM](/ar/power-local-llm/litellm-review) التوجيه السحابي والهجين.",
      },
      downloadLinks: {
        id: "download-links",
        title: "تثبيت ODS",
        content: "**المثبّت ذو السطر الواحد يجلب الفرع الرئيسي، الذي يصفه المشروع بأنه غير موقّع ومتغيّر.** افحص النص البرمجي أولاً؛ الطريقة موضحة في [Installer Trust](https://github.com/Osmantic/ODS/blob/main/ods/docs/INSTALLER_TRUST.md).",
        numberedItems: [
          {
            title: "راجع تنبيهات الأمان",
            whyItMatters: "لتقرر ما ستثبّته وأنت على علم بالمشكلات المنشورة.",
          },
          {
            title: "على Linux أو macOS: نفّذ `curl -fsSL https://install.osmantic.com/ods.sh | bash`",
            whyItMatters: "يتطلب Docker وCompose، وعلى macOS يجب أن يكون Docker Desktop قيد التشغيل.",
          },
          {
            title: "على Windows: الصق كتلة PowerShell من ملف README في نافذة عادية",
            whyItMatters: "تجهّز WSL2 وDocker Desktop وUbuntu، وتحتاج إلى 40 GB من المساحة الحرة.",
          },
          {
            title: "افتح لوحة التحكم على `http://localhost:3001`",
            whyItMatters: "منها تضيف الخدمات الاختيارية وتبدّل النماذج.",
          },
          {
            title: "أرسل رسالة تجريبية",
            whyItMatters: "ينبّه المشروع إلى أن ظهور اللوحة لا يثبت أن النموذج يجيب.",
          },
        ],
        columns: [
          "المورد",
          "الرابط",
        ],
        rows: [
          {
            "المورد": "الموقع الرسمي",
            "الرابط": "[osmantic.com](https://osmantic.com)",
          },
          {
            "المورد": "الشيفرة المصدرية",
            "الرابط": "[github.com/Osmantic/ODS](https://github.com/Osmantic/ODS)",
          },
          {
            "المورد": "دليل Windows",
            "الرابط": "[Windows Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/WINDOWS-QUICKSTART.md)",
          },
          {
            "المورد": "دليل macOS",
            "الرابط": "[macOS Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/MACOS-QUICKSTART.md)",
          },
        ],
        note: "التثبيت يتم من الطرفية وليس تطبيقاً مكتبياً. إذا لم يكن النموذج قد نُزّل بعد، يتيح نموذج تمهيدي (Qwen3.5 2B بحجم 1.3 GB تقريباً) الدردشة أثناء تنزيل النموذج الأكبر، ثم يعاد تشغيل الخادم وتلزم إعادة الطلبات الجارية.",
      },
      platformLicensing: {
        id: "platform-and-licensing",
        title: "المنصات والتكلفة والرخصة",
        content: "**ODS نفسه مجاني، ويذكر المشروع أنه لا حاجة إلى حساب سحابي أو اشتراك.** أما النماذج السحابية وواجهة Brave Search الاختيارية والخدمات الخارجية الأخرى فتُحاسَب وفق شروطها.",
        columns: [
          "العتاد",
          "الحالة المعلنة",
        ],
        rows: [
          {
            "العتاد": "Linux مع NVIDIA",
            "الحالة المعلنة": "مدعوم",
          },
          {
            "العتاد": "Linux مع AMD Strix Halo",
            "الحالة المعلنة": "مدعوم",
          },
          {
            "العتاد": "macOS على Apple Silicon (M1+)",
            "الحالة المعلنة": "مدعوم",
          },
          {
            "العتاد": "Windows عبر Docker Desktop + WSL2",
            "الحالة المعلنة": "مدعوم",
          },
          {
            "العتاد": "Intel Arc",
            "الحالة المعلنة": "تجريبي",
          },
          {
            "العتاد": "بطاقة AMD منفصلة على Linux",
            "الحالة المعلنة": "تجريبي ولم يُتحقق منه بعد",
          },
        ],
        items: [
          "الرخصة: شيفرة ODS الأصلية برخصة [Apache-2.0](https://github.com/Osmantic/ODS/blob/main/LICENSE)",
          "يجوز استخدام بيئة Portal المرفقة وتعديلها، تجارياً أيضاً، ضمن ODS فقط ([الترخيص](https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md))",
          "تحتفظ الخدمات المرفقة وأوزان النماذج برخصها الخاصة",
          "دون GPU مناسب، يوجّه الأمر `./install.sh --cloud` من نسخة الشيفرة الطلبات إلى مزودين سحابيين بمفاتيح API الخاصة بك",
        ],
        note: "الخصوصية كما يصفها المشروع: لا توجد بيانات قياس عن بُعد؛ يبقى الاستدلال المحلي والمحادثات والملفات على جهازك؛ تذهب عمليات البحث على الويب إلى مزودي البحث؛ ويتحقق ODS من GitHub بحثاً عن إصدارات جديدة ما لم يُضبط `DISABLE_UPDATE_CHECK=true`.",
      },
      history: {
        id: "dreamserver-history",
        title: "تاريخ الإصدارات",
        content: "**خلال 2026 انتقل المشروع من اسم \"Dream Server\" إلى \"ODS\".** تستخدم عناوين الإصدارات الاسم القديم حتى v2.5.2 واسم ODS بدءاً من v2.5.3.",
        columns: [
          "الإصدار",
          "التاريخ",
        ],
        rows: [
          { "الإصدار": 'v3.0.0', "التاريخ": formatDisplayDate('2026-09-24', 'ar') },
          { "الإصدار": 'v2.6.0', "التاريخ": formatDisplayDate('2026-07-28', 'ar') },
          { "الإصدار": 'v2.5.3', "التاريخ": formatDisplayDate('2026-05-26', 'ar') },
          { "الإصدار": 'v2.5.0', "التاريخ": formatDisplayDate('2026-05-21', 'ar') },
          { "الإصدار": 'v2.0.0', "التاريخ": formatDisplayDate('2026-03-04', 'ar') },
          { "الإصدار": 'v1.0.0', "التاريخ": formatDisplayDate('2026-02-22', 'ar') },
        ],
      },
      comparisonGPUStack: {
        id: "dreamserver-vs-gpustack",
        title: "ODS مقارنةً بـ GPUStack",
        content: "**يبني ODS منظومة تطبيقات كاملة، بينما يركز [GPUStack](/ar/power-local-llm/gpustack-review) على تقديم النماذج عبر عدة وحدات GPU.** اختر حسب المهمة لا حسب عدد الميزات.",
        columns: [
          "الجانب",
          "ODS",
          "GPUStack",
        ],
        rows: [
          {
            "الجانب": "التركيز",
            ODS: "دردشة وأدوات حول النماذج المحلية",
            GPUStack: "تقديم النماذج على عناقيد GPU",
          },
          {
            "الجانب": "النطاق",
            ODS: "جهاز واحد تملكه",
            GPUStack: "جهاز أو أكثر",
          },
        ],
        note: "استناداً إلى وثائق كل مشروع، وليس إلى اختبار أداء من PromptQuorum.",
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "من يناسبه ODS؟",
        content: "**القرار يتوقف على مقدار ما تحتاجه من المنظومة وحجم الصيانة التي تقبلها.**",
        subsections: [
          {
            title: "استخدمه إذا",
            list: [
              "أردت الدردشة والبحث والأتمتة والصور على جهاز واحد",
              "كنت مرتاحاً للطرفية وDocker",
              "كنت ستتابع التنبيهات وتحدّث بإعادة تشغيل المثبّت",
            ],
          },
          {
            title: "ابحث عن بديل إذا",
            list: [
              "كنت تحتاج النماذج المحلية فقط: جرّب [Ollama](/ar/power-local-llm/ollama-review)",
              "كنت تحتاج إصدارات موقّعة ومعتمدة للإنتاج",
              "كنت تريد تطبيقاً مكتبياً يعمل بنقرتين",
            ],
          },
        ],
      },
      competitors: {
        id: "competitors",
        title: "المنافسون والبدائل",
        content: "**تغطي هذه الأدوات أجزاء من المهمة نفسها.**",
        columns: [
          "الأداة",
          "تشتهر بـ",
        ],
        rows: [
          {
            "الأداة": "[GPUStack](/ar/power-local-llm/gpustack-review)",
            "تشتهر بـ": "تقديم النماذج على عناقيد GPU",
          },
          {
            "الأداة": "[Lemonade](/ar/power-local-llm/lemonade-review)",
            "تشتهر بـ": "خادم ذكاء اصطناعي محلي بدعم AMD",
          },
          {
            "الأداة": "[Docker Model Runner](/ar/power-local-llm/docker-model-runner-review)",
            "تشتهر بـ": "تشغيل النماذج بأدوات Docker",
          },
          {
            "الأداة": "[goose](/ar/power-local-llm/goose-review)",
            "تشتهر بـ": "وكيل يركز على العمل المحلي",
          },
        ],
      },
      faq: {
        id: "faq",
        title: "أسئلة شائعة",
        faqs: [
          {
            q: "هل توقف Dream Server؟",
            a: "لا. تغيّر الاسم واستمر تحديث المستودع بعد ذلك.",
          },
          {
            q: "لماذا قد لا يقود البحث عن DreamServer إلى الشيفرة؟",
            a: "المستودع مدرج باسم Osmantic/ODS، فابحث عن Osmantic أو ODS.",
          },
          {
            q: "هل يمكنني استخدام نموذج GGUF خاص بي؟",
            a: "نعم لنماذج GGUF المكونة من ملف واحد: انسخه إلى مجلد النماذج وحمّله من Models في لوحة التحكم.",
          },
          {
            q: "هل يمكن الوصول إلى ODS من شبكتي افتراضياً؟",
            a: "بحسب README تُربط المنافذ المنشورة بعنوان loopback افتراضياً، وإتاحتها للشبكة المحلية اختيارية. ويشمل التنبيه الحرج DNS rebinding حتى على localhost في الشيفرة القديمة.",
          },
          {
            q: "كيف أتحقق من أن النموذج يعمل؟",
            a: "أرسل رسالة في الدردشة؛ ويعرض `ods status` حالة الخدمات وGPU.",
          },
        ],
      },
      sources: {
        id: "sources",
        title: "المصادر",
        links: [
          {
            url: "https://github.com/Osmantic/ODS",
            title: "المستودع وملف README",
            description: "الميزات والمنصات وأوامر التثبيت وبيانات الخصوصية.",
          },
          {
            url: "https://github.com/Osmantic/ODS/releases",
            title: "الإصدارات",
            description: "أسماء الإصدارات وتواريخها.",
          },
          {
            url: "https://github.com/Osmantic/ODS/security/advisories",
            title: "تنبيهات الأمان",
            description: "الخطورة والإصدارات المتأثرة والإصلاحات.",
          },
          {
            url: "https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md",
            title: "ملاحظات الترخيص",
            description: "شيفرة Apache-2.0 ورخصة Portal المنفصلة.",
          },
          {
            url: "https://osmantic.com",
            title: "موقع Osmantic",
            description: "موقع الجهة المشرفة.",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[دليل الذكاء الاصطناعي المحلي](/ar/directory) — كل أدوات الذكاء الاصطناعي المحلي في الدليل",
          "[مراجعة GPUStack](/ar/power-local-llm/gpustack-review) — خيار آخر لتقديم النماذج على GPU",
          "[مراجعة Lemonade](/ar/power-local-llm/lemonade-review) — خادم ذكاء اصطناعي محلي بدعم AMD",
          "[مراجعة n8n](/ar/power-local-llm/n8n-review) — أتمتة سير العمل التي يمكن لـ ODS إضافتها",
        ],
      },
    },
  },
  zh: {
    designSkin: "hub",
    theme: "Local AI Agents & Tool Use",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-04-01",
    publishDate: "2026-09-19",
    dateModified: "2026-12-14",
    educationalLevel: "Intermediate",
    audience: "希望在自己的 Linux、Apple Silicon 或 Windows 设备上自建本地AI服务器的用户",
    primaryTerm: "DreamServer",
    title: "DreamServer（ODS）评测：自托管本地AI服务器",
    seoTitle: "DreamServer（ODS）评测：自托管本地AI服务器方案",
    heroImage: "/images/dreamserver-review-hero-zh.webp",
    intro: "DreamServer 是 ODS 的旧名称，这是一个把开源AI服务整合为自托管服务器的安装程序。",
    metaDescription: "DreamServer 现已更名为 Osmantic 的 ODS。本文根据官方资料说明默认安装包含哪些组件、哪些需自行启用、已公开的安全公告、授权方式，以及它适合哪些用户。",
    readTime: "阅读约7分钟",
    targetKeywords: [
      "DreamServer 评测",
      "Dream Server 本地AI",
      "Osmantic ODS",
      "本地AI服务器",
      "Osmantic Deployment System",
    ],
    leadAnswerBlock: "**DreamServer 现名 ODS（Osmantic Deployment System），是 Osmantic 提供的免费安装程序，可在您自己的硬件上搭建本地AI服务器。** 它适合想要现成集成方案并愿意自行维护更新的用户，因为目前的安装来源是一个未签名的开发分支。",
    quickAnswerTop: {
      zh: {
        question: "DreamServer 现在怎么样了？",
        answer: "项目以 ODS 之名继续开发，代码仓库为 github.com/Osmantic/ODS，仍在活跃更新。",
        bullets: [
          "默认安装：本地推理、控制面板和聊天界面",
          "语音、智能体、RAG 和图像生成为可选组件",
          `源码版本 v3.0.0；仓库最后更新：${formatDisplayDate(UPDATED, 'zh')}`,
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "核心要点",
        anchor: "tldr",
      },
      {
        label: "什么是 DreamServer（ODS）？",
        anchor: "what-is-dreamserver",
      },
      {
        label: "安全公告与更新方法",
        anchor: "security",
      },
      {
        label: "ODS 会安装哪些组件？",
        anchor: "what-dreamserver-does",
      },
      {
        label: "安装 ODS",
        anchor: "download-links",
      },
      {
        label: "支持平台、费用与授权",
        anchor: "platform-and-licensing",
      },
      {
        label: "版本历史",
        anchor: "dreamserver-history",
      },
      {
        label: "ODS 与 GPUStack 对比",
        anchor: "dreamserver-vs-gpustack",
      },
      {
        label: "ODS 适合谁？",
        anchor: "who-should-use",
      },
      {
        label: "同类产品与替代方案",
        anchor: "competitors",
      },
      {
        label: "常见问题",
        anchor: "faq",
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
            text: "DreamServer 是 ODS 的旧名称，这是一个把开源AI服务整合为自托管服务器的安装程序。",
          },
          {
            type: "plain-terms",
            text: "无需手动连接模型服务器、聊天页面和各种工具，运行一个脚本即可，扩展功能在控制面板里开启。",
          },
        ],
        items: [
          "现用名称为 ODS；旧版本的发布标题为“Dream Server”",
          "自有代码采用 Apache-2.0，但内置助手 Portal 使用仅限 ODS 内使用的单独许可",
          "据项目方说明，免费使用，无需账户或订阅",
          "安装前或已在使用时，请先阅读安全公告",
        ],
        callouts: [
          {
            type: "warning",
            text: `安全提示：项目方自 ${formatDisplayDate(ADVISORIES, 'zh')} 起发布了五条安全公告，其中一条为严重级别。标签版本 v3.0.0 受影响，项目方表示不应部署该版本。`,
          },
        ],
      },
      overview: {
        id: "what-is-dreamserver",
        title: "什么是 DreamServer（ODS）？",
        content: "**ODS 并不是新的推理引擎，而是围绕现有开源软件的安装与管理层。** 它会检测 GPU、挑选合适的模型、生成访问凭据，并启动已经相互连接的服务。大部分服务运行在 Docker 中。",
        items: [
          "维护方：[Osmantic](https://osmantic.com)",
          `代码仓库：[github.com/Osmantic/ODS](https://github.com/Osmantic/ODS)，创建于 ${formatDisplayDate(CREATED, 'zh')}`,
          `评测版本：v3.0.0（主分支上的源码版本）`,
          `仓库最后更新：${formatDisplayDate(UPDATED, 'zh')}`,
          `社区数据（${formatDisplayDate(CHECKED, 'zh')}）：GitHub 星标 ${starsFor('zh')('dreamserver')}、分支 1,173、未关闭的 issue 361 个`,
          "管理方式：网页控制面板和 `ods` 命令行",
        ],
      },
      security: {
        id: "security",
        title: "安全公告与更新方法",
        content: "**各公告均标注为已修复，但没有任何标签版本包含全部修复；修复内容在主分支上。** 其中严重级别的 [GHSA-vqpg-pvjj-4cmq](https://github.com/Osmantic/ODS/security/advisories/GHSA-vqpg-pvjj-4cmq) 指出，控制面板的管理 API 可在未登录的情况下经网络或 DNS 重绑定访问。",
        items: [
          "公布的级别：严重 1 条、高危 2 条、中危 2 条（[公告列表](https://github.com/Osmantic/ODS/security/advisories)）",
          "`ods update` 只更新容器镜像，不会应用代码修复",
          "按照[安全政策](https://github.com/Osmantic/ODS/blob/main/ods/SECURITY.md)，应先备份，再在现有安装上运行新版安装程序",
          "不要通过卸载或 `--force` 来更新：项目方提醒这会删除聊天记录和账户",
          "据项目方称，跨版本原地升级尚未通过发布验证",
        ],
      },
      features: {
        id: "what-dreamserver-does",
        title: "ODS 会安装哪些组件？",
        content: "**默认的 Core 安装比功能清单给人的印象要精简：推理、控制面板、聊天界面和本地运维功能。** 其他组件在安装菜单或 Extensions 页面中选择。",
        columns: [
          "类别",
          "组件",
          "默认",
        ],
        rows: [
          {
            "类别": "推理",
            "组件": "llama-server、模型路由；可选 vLLM",
            "默认": "Core",
          },
          {
            "类别": "聊天",
            "组件": "Portal 或 [Open WebUI](/zh/local-llms/open-webui-review)",
            "默认": "Core",
          },
          {
            "类别": "智能体",
            "组件": "Hermes Agent、[n8n](/zh/power-local-llm/n8n-review)、OpenCode",
            "默认": "可选",
          },
          {
            "类别": "搜索与文档",
            "组件": "Qdrant、SearXNG、Perplexica",
            "默认": "可选",
          },
          {
            "类别": "语音与图像",
            "组件": "Whisper、Kokoro、[ComfyUI](/zh/power-local-llm/comfyui-review)",
            "默认": "可选",
          },
          {
            "类别": "隐私与监控",
            "组件": "Privacy Shield、Token Spy、Langfuse",
            "默认": "可选",
          },
        ],
        note: "Portal 支持 Apple Silicon Mac，以及启用 systemd 的 Ubuntu 24.04/26.04 或 Debian 12（含符合条件的 WSL2）。其他主机使用 Open WebUI。云端与混合路由由 [LiteLLM](/zh/power-local-llm/litellm-review) 处理。",
      },
      downloadLinks: {
        id: "download-links",
        title: "安装 ODS",
        content: "**一键安装脚本拉取的是主分支，项目方称其未经签名且持续变动。** 请先检查脚本，方法见 [Installer Trust](https://github.com/Osmantic/ODS/blob/main/ods/docs/INSTALLER_TRUST.md)。",
        numberedItems: [
          {
            title: "查看安全公告",
            whyItMatters: "了解已公开的问题后再决定安装内容。",
          },
          {
            title: "Linux 或 macOS：运行 `curl -fsSL https://install.osmantic.com/ods.sh | bash`",
            whyItMatters: "需要 Docker 和 Compose；macOS 上须先启动 Docker Desktop。",
          },
          {
            title: "Windows：把 README 中的 PowerShell 代码块粘贴到普通窗口",
            whyItMatters: "脚本会准备 WSL2、Docker Desktop 和 Ubuntu，需 40 GB 可用磁盘空间。",
          },
          {
            title: "打开控制面板 `http://localhost:3001`",
            whyItMatters: "在这里添加可选服务、切换模型。",
          },
          {
            title: "发送一条测试消息",
            whyItMatters: "项目方指出，面板能打开并不代表模型可以回复。",
          },
        ],
        columns: [
          "资源",
          "链接",
        ],
        rows: [
          {
            "资源": "官方网站",
            "链接": "[osmantic.com](https://osmantic.com)",
          },
          {
            "资源": "源代码",
            "链接": "[github.com/Osmantic/ODS](https://github.com/Osmantic/ODS)",
          },
          {
            "资源": "Windows 指南",
            "链接": "[Windows Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/WINDOWS-QUICKSTART.md)",
          },
          {
            "资源": "macOS 指南",
            "链接": "[macOS Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/MACOS-QUICKSTART.md)",
          },
        ],
        note: "这是通过终端完成的安装，并非桌面应用。如果模型尚未下载，可以先用引导模型（Qwen3.5 2B，约 1.3 GB）聊天，同时在后台下载大模型；之后服务器会重启，进行中的请求需要重试。",
      },
      platformLicensing: {
        id: "platform-and-licensing",
        title: "支持平台、费用与授权",
        content: "**ODS 本身免费，项目方表示无需云账户或订阅。** 云端模型、可选的 Brave Search API 及其他外部服务按各自条款收费。",
        columns: [
          "硬件",
          "项目方标注的状态",
        ],
        rows: [
          {
            "硬件": "配备 NVIDIA 的 Linux",
            "项目方标注的状态": "支持",
          },
          {
            "硬件": "配备 AMD Strix Halo 的 Linux",
            "项目方标注的状态": "支持",
          },
          {
            "硬件": "Apple Silicon（M1+）的 macOS",
            "项目方标注的状态": "支持",
          },
          {
            "硬件": "Docker Desktop + WSL2 的 Windows",
            "项目方标注的状态": "支持",
          },
          {
            "硬件": "Intel Arc",
            "项目方标注的状态": "实验性",
          },
          {
            "硬件": "Linux 上的 AMD 独立显卡",
            "项目方标注的状态": "实验性，尚未验证",
          },
        ],
        items: [
          "授权：ODS 自有代码采用 [Apache-2.0](https://github.com/Osmantic/ODS/blob/main/LICENSE)",
          "内置的 Portal 运行时仅可作为 ODS 的一部分使用和修改（含商用），详见[授权说明](https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md)",
          "内置服务和模型权重各自适用原有许可",
          "没有合适的 GPU 时，可在源码目录运行 `./install.sh --cloud`，用您的 API 密钥调用云端模型",
        ],
        note: "项目方描述的隐私做法：无遥测；本地推理、聊天和文件留在您的硬件上；网页搜索会发送给搜索服务商；除非设置 `DISABLE_UPDATE_CHECK=true`，ODS 会向 GitHub 检查新版本。",
      },
      history: {
        id: "dreamserver-history",
        title: "版本历史",
        content: "**2026 年间，项目名称从“Dream Server”改为“ODS”。** v2.5.2 及以前的发布标题使用旧名，v2.5.3 起使用 ODS。",
        columns: [
          "版本",
          "日期",
        ],
        rows: [
          { "版本": 'v3.0.0', "日期": formatDisplayDate('2026-09-24', 'zh') },
          { "版本": 'v2.6.0', "日期": formatDisplayDate('2026-07-28', 'zh') },
          { "版本": 'v2.5.3', "日期": formatDisplayDate('2026-05-26', 'zh') },
          { "版本": 'v2.5.0', "日期": formatDisplayDate('2026-05-21', 'zh') },
          { "版本": 'v2.0.0', "日期": formatDisplayDate('2026-03-04', 'zh') },
          { "版本": 'v1.0.0', "日期": formatDisplayDate('2026-02-22', 'zh') },
        ],
      },
      comparisonGPUStack: {
        id: "dreamserver-vs-gpustack",
        title: "ODS 与 GPUStack 对比",
        content: "**ODS 搭建一整套应用，[GPUStack](/zh/power-local-llm/gpustack-review) 则专注于在多块 GPU 上提供模型服务。** 请按任务选择，而不是比功能数量。",
        columns: [
          "项目",
          "ODS",
          "GPUStack",
        ],
        rows: [
          {
            "项目": "重点",
            ODS: "围绕本地模型的聊天与工具",
            GPUStack: "GPU 集群上的模型服务",
          },
          {
            "项目": "规模",
            ODS: "自有的单台设备",
            GPUStack: "一台或多台设备",
          },
        ],
        note: "依据两个项目的官方文档，并非 PromptQuorum 的基准测试。",
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "ODS 适合谁？",
        content: "**取决于您需要整套方案中的多少功能，以及愿意承担多少维护工作。**",
        subsections: [
          {
            title: "适合以下情况",
            list: [
              "想在一台设备上完成聊天、搜索、自动化和图像生成",
              "熟悉终端和 Docker",
              "会关注安全公告，并通过重新运行安装程序更新",
            ],
          },
          {
            title: "不适合以下情况",
            list: [
              "只需要本地模型：可考虑 [Ollama](/zh/power-local-llm/ollama-review)",
              "生产环境要求签名且经过验证的发布版本",
              "想要双击即用的桌面应用",
            ],
          },
        ],
      },
      competitors: {
        id: "competitors",
        title: "同类产品与替代方案",
        content: "**以下工具覆盖了同一需求的一部分。**",
        columns: [
          "工具",
          "特点",
        ],
        rows: [
          {
            "工具": "[GPUStack](/zh/power-local-llm/gpustack-review)",
            "特点": "GPU 集群模型服务",
          },
          {
            "工具": "[Lemonade](/zh/power-local-llm/lemonade-review)",
            "特点": "AMD 支持的本地AI服务器",
          },
          {
            "工具": "[Docker Model Runner](/zh/power-local-llm/docker-model-runner-review)",
            "特点": "用 Docker 工具运行模型",
          },
          {
            "工具": "[goose](/zh/power-local-llm/goose-review)",
            "特点": "本地优先的智能体",
          },
        ],
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Dream Server 停止开发了吗？",
            a: "没有。项目只是改了名称，之后仓库仍在持续更新。",
          },
          {
            q: "为什么搜索 DreamServer 可能找不到代码？",
            a: "仓库名为 Osmantic/ODS，请搜索 Osmantic 或 ODS。",
          },
          {
            q: "可以使用自己的 GGUF 模型吗？",
            a: "单文件 GGUF 可以：复制到模型文件夹，再在控制面板的 Models 中加载。",
          },
          {
            q: "默认情况下能从局域网访问吗？",
            a: "README 称发布的端口默认只绑定本机回环地址，开放到局域网需手动选择。但严重级别公告指出，旧代码即使在 localhost 上也可能受 DNS 重绑定影响。",
          },
          {
            q: "如何确认模型正在运行？",
            a: "在聊天界面发送消息；`ods status` 可查看服务和 GPU 状态。",
          },
        ],
      },
      sources: {
        id: "sources",
        title: "参考来源",
        links: [
          {
            url: "https://github.com/Osmantic/ODS",
            title: "代码仓库与 README",
            description: "功能、平台、安装命令和隐私说明。",
          },
          {
            url: "https://github.com/Osmantic/ODS/releases",
            title: "发布页面",
            description: "版本名称和日期。",
          },
          {
            url: "https://github.com/Osmantic/ODS/security/advisories",
            title: "安全公告",
            description: "级别、受影响版本和修复情况。",
          },
          {
            url: "https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md",
            title: "授权说明",
            description: "Apache-2.0 代码与单独的 Portal 运行时许可。",
          },
          {
            url: "https://osmantic.com",
            title: "Osmantic 官网",
            description: "维护方网站。",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[本地AI工具目录](/zh/directory) — 目录中的全部本地AI工具",
          "[GPUStack 评测](/zh/power-local-llm/gpustack-review) — 另一种 GPU 模型服务方案",
          "[Lemonade 评测](/zh/power-local-llm/lemonade-review) — AMD 支持的本地AI服务器",
          "[n8n 评测](/zh/power-local-llm/n8n-review) — ODS 可添加的工作流自动化工具",
        ],
      },
    },
  },
  ko: {
    designSkin: "hub",
    theme: "Local AI Agents & Tool Use",
    freshness_tier: "semi_annual",
    next_refresh_due: "2027-04-01",
    publishDate: "2026-09-19",
    dateModified: "2026-12-14",
    educationalLevel: "Intermediate",
    audience: "Linux, Apple Silicon, Windows 장비에서 로컬 AI 서버를 직접 운영하려는 사용자",
    primaryTerm: "DreamServer",
    title: "DreamServer(ODS) 리뷰: 직접 운영하는 로컬 AI 서버",
    seoTitle: "DreamServer(ODS) 리뷰: 로컬 AI 서버 직접 운영",
    heroImage: "/images/dreamserver-review-hero-ko.webp",
    intro: "DreamServer는 ODS의 이전 이름으로, 오픈소스 AI 서비스를 직접 운영하는 서버로 묶어 주는 설치 프로그램입니다.",
    metaDescription: "DreamServer는 이제 Osmantic의 ODS입니다. 기본 설치 구성과 선택 기능, 공개된 보안 권고, 라이선스, 어떤 사용자에게 맞는지 공식 자료를 바탕으로 정리했습니다.",
    readTime: "7분 읽기",
    targetKeywords: [
      "DreamServer 리뷰",
      "Dream Server 로컬 AI",
      "Osmantic ODS",
      "로컬 AI 서버",
      "Osmantic Deployment System",
    ],
    leadAnswerBlock: "**DreamServer는 현재 ODS(Osmantic Deployment System)라는 이름이며, 사용자의 하드웨어에 로컬 AI 서버를 구축하는 Osmantic의 무료 설치 프로그램입니다.** 현재 설치 원본이 서명되지 않은 개발 브랜치이므로, 연결된 구성을 원하고 직접 업데이트를 관리할 수 있는 분께 적합합니다.",
    quickAnswerTop: {
      ko: {
        question: "DreamServer는 어떻게 되었습니까?",
        answer: "ODS라는 이름으로 이어지고 있습니다. 저장소는 github.com/Osmantic/ODS이며 개발이 계속되고 있습니다.",
        bullets: [
          "기본 설치: 로컬 추론, 대시보드, 채팅 화면",
          "음성, 에이전트, RAG, 이미지 생성은 선택 구성입니다",
          `소스 버전 v3.0.0, 저장소 최종 업데이트 ${formatDisplayDate(UPDATED, 'ko')}`,
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "핵심 내용",
        anchor: "tldr",
      },
      {
        label: "DreamServer(ODS)란 무엇입니까?",
        anchor: "what-is-dreamserver",
      },
      {
        label: "보안 권고와 업데이트 방법",
        anchor: "security",
      },
      {
        label: "ODS는 무엇을 설치합니까?",
        anchor: "what-dreamserver-does",
      },
      {
        label: "ODS 설치",
        anchor: "download-links",
      },
      {
        label: "지원 환경, 비용, 라이선스",
        anchor: "platform-and-licensing",
      },
      {
        label: "릴리스 이력",
        anchor: "dreamserver-history",
      },
      {
        label: "ODS와 GPUStack 비교",
        anchor: "dreamserver-vs-gpustack",
      },
      {
        label: "ODS가 맞는 사용자",
        anchor: "who-should-use",
      },
      {
        label: "경쟁 도구와 대안",
        anchor: "competitors",
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq",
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
            text: "DreamServer는 ODS의 이전 이름으로, 오픈소스 AI 서비스를 직접 운영하는 서버로 묶어 주는 설치 프로그램입니다.",
          },
          {
            type: "plain-terms",
            text: "모델 서버와 채팅 화면, 도구를 손으로 연결하는 대신 스크립트를 한 번 실행하고 추가 기능은 대시보드에서 켭니다.",
          },
        ],
        items: [
          "현재 이름은 ODS이며, 이전 릴리스 제목에는 \"Dream Server\"가 쓰였습니다",
          "자체 코드는 Apache-2.0이지만, 포함된 도우미 Portal은 ODS 안에서만 쓰는 별도 라이선스입니다",
          "프로젝트에 따르면 무료이며 계정이나 구독이 필요 없습니다",
          "설치하기 전이나 이미 사용 중이라면 보안 안내를 먼저 확인하십시오",
        ],
        callouts: [
          {
            type: "warning",
            text: `보안: 프로젝트는 ${formatDisplayDate(ADVISORIES, 'ko')}부터 권고 5건을 공개했으며 그중 1건은 치명적(Critical) 등급입니다. 태그 릴리스 v3.0.0이 영향을 받으며, 프로젝트는 이 버전을 배포하지 말라고 안내합니다.`,
          },
        ],
      },
      overview: {
        id: "what-is-dreamserver",
        title: "DreamServer(ODS)란 무엇입니까?",
        content: "**ODS는 새로운 추론 엔진이 아니라 기존 오픈소스 소프트웨어를 묶는 설치·관리 계층입니다.** GPU를 감지해 맞는 모델을 고르고, 인증 정보를 생성하며, 서로 연결된 서비스를 시작합니다. 대부분의 서비스는 Docker에서 실행됩니다.",
        items: [
          "관리 주체: [Osmantic](https://osmantic.com)",
          `저장소: [github.com/Osmantic/ODS](https://github.com/Osmantic/ODS), ${formatDisplayDate(CREATED, 'ko')} 생성`,
          `검토한 버전: v3.0.0(main 브랜치의 소스 버전)`,
          `저장소 최종 업데이트: ${formatDisplayDate(UPDATED, 'ko')}`,
          `${formatDisplayDate(CHECKED, 'ko')} 기준 커뮤니티: GitHub 스타 ${starsFor('ko')('dreamserver')}개, 포크 1,173개, 미해결 이슈 361건`,
          "조작 방법: 웹 대시보드와 `ods` 명령줄",
        ],
      },
      security: {
        id: "security",
        title: "보안 권고와 업데이트 방법",
        content: "**권고는 수정된 것으로 표시되지만, 모든 수정을 담은 태그 릴리스는 없습니다. 수정 사항은 main 브랜치에 있습니다.** 치명적 등급의 [GHSA-vqpg-pvjj-4cmq](https://github.com/Osmantic/ODS/security/advisories/GHSA-vqpg-pvjj-4cmq)는 대시보드 관리 API에 네트워크와 DNS 리바인딩을 통해 로그인 없이 접근할 수 있던 문제를 설명합니다.",
        items: [
          "공개된 등급: 치명적 1건, 높음 2건, 중간 2건([권고 목록](https://github.com/Osmantic/ODS/security/advisories))",
          "`ods update`는 컨테이너 이미지만 갱신하며 코드 수정은 적용하지 않습니다",
          "[보안 정책](https://github.com/Osmantic/ODS/blob/main/ods/SECURITY.md)은 백업 후 새 설치 프로그램을 기존 설치 위에 실행하라고 안내합니다",
          "업데이트하려고 삭제하거나 `--force`를 쓰지 마십시오. 대화 기록과 계정이 삭제된다고 경고합니다",
          "프로젝트에 따르면 버전 간 제자리 업그레이드는 아직 릴리스 검증을 거치지 않았습니다",
        ],
      },
      features: {
        id: "what-dreamserver-does",
        title: "ODS는 무엇을 설치합니까?",
        content: "**기본 Core 설치는 기능 목록에서 받는 인상보다 작으며, 추론, 대시보드, 채팅 화면, 로컬 운영 기능으로 구성됩니다.** 나머지는 설치 메뉴나 Extensions 페이지에서 선택합니다.",
        columns: [
          "영역",
          "구성 요소",
          "기본",
        ],
        rows: [
          {
            "영역": "추론",
            "구성 요소": "llama-server, 모델 라우터, 대안으로 vLLM",
            "기본": "Core",
          },
          {
            "영역": "채팅",
            "구성 요소": "Portal 또는 [Open WebUI](/ko/local-llms/open-webui-review)",
            "기본": "Core",
          },
          {
            "영역": "에이전트",
            "구성 요소": "Hermes Agent, [n8n](/ko/power-local-llm/n8n-review), OpenCode",
            "기본": "선택",
          },
          {
            "영역": "검색과 문서",
            "구성 요소": "Qdrant, SearXNG, Perplexica",
            "기본": "선택",
          },
          {
            "영역": "음성과 이미지",
            "구성 요소": "Whisper, Kokoro, [ComfyUI](/ko/power-local-llm/comfyui-review)",
            "기본": "선택",
          },
          {
            "영역": "개인정보와 모니터링",
            "구성 요소": "Privacy Shield, Token Spy, Langfuse",
            "기본": "선택",
          },
        ],
        note: "Portal은 Apple Silicon Mac과 systemd를 쓰는 Ubuntu 24.04/26.04 또는 Debian 12(조건을 갖춘 WSL2 포함)에서 실행됩니다. 그 밖의 환경에서는 Open WebUI를 사용합니다. 클라우드와 하이브리드 라우팅은 [LiteLLM](/ko/power-local-llm/litellm-review)이 담당합니다.",
      },
      downloadLinks: {
        id: "download-links",
        title: "ODS 설치",
        content: "**한 줄 설치 명령은 main 브랜치를 가져오며, 프로젝트는 이를 서명되지 않고 계속 바뀌는 코드라고 설명합니다.** 먼저 스크립트를 확인하십시오. 방법은 [Installer Trust](https://github.com/Osmantic/ODS/blob/main/ods/docs/INSTALLER_TRUST.md)에 있습니다.",
        numberedItems: [
          {
            title: "보안 권고를 확인합니다",
            whyItMatters: "공개된 문제를 알고 설치 대상을 결정할 수 있습니다.",
          },
          {
            title: "Linux 또는 macOS: `curl -fsSL https://install.osmantic.com/ods.sh | bash`를 실행합니다",
            whyItMatters: "Docker와 Compose가 필요하며 macOS에서는 Docker Desktop이 실행 중이어야 합니다.",
          },
          {
            title: "Windows: README의 PowerShell 블록을 일반 창에 붙여 넣습니다",
            whyItMatters: "WSL2, Docker Desktop, Ubuntu를 준비하며 여유 공간 40 GB가 필요합니다.",
          },
          {
            title: "`http://localhost:3001`에서 대시보드를 엽니다",
            whyItMatters: "선택 서비스를 추가하고 모델을 바꿀 수 있습니다.",
          },
          {
            title: "테스트 메시지를 보냅니다",
            whyItMatters: "대시보드가 열린다고 모델이 응답한다는 뜻은 아니라고 프로젝트는 안내합니다.",
          },
        ],
        columns: [
          "자료",
          "링크",
        ],
        rows: [
          {
            "자료": "웹사이트",
            "링크": "[osmantic.com](https://osmantic.com)",
          },
          {
            "자료": "소스 코드",
            "링크": "[github.com/Osmantic/ODS](https://github.com/Osmantic/ODS)",
          },
          {
            "자료": "Windows 안내",
            "링크": "[Windows Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/WINDOWS-QUICKSTART.md)",
          },
          {
            "자료": "macOS 안내",
            "링크": "[macOS Quickstart](https://github.com/Osmantic/ODS/blob/main/ods/docs/MACOS-QUICKSTART.md)",
          },
        ],
        note: "데스크톱 앱이 아니라 터미널에서 설치합니다. 모델을 아직 받아야 하는 경우, 부트스트랩 모델(Qwen3.5 2B, 약 1.3 GB)로 대화하면서 큰 모델을 내려받습니다. 이후 서버가 다시 시작되므로 처리 중이던 요청은 다시 보내야 합니다.",
      },
      platformLicensing: {
        id: "platform-and-licensing",
        title: "지원 환경, 비용, 라이선스",
        content: "**ODS 자체는 무료이며, 프로젝트는 클라우드 계정이나 구독이 필요 없다고 밝힙니다.** 클라우드 모델, 선택 사항인 Brave Search API, 기타 외부 서비스는 각자의 약관에 따라 요금이 부과됩니다.",
        columns: [
          "하드웨어",
          "프로젝트가 밝힌 상태",
        ],
        rows: [
          {
            "하드웨어": "NVIDIA를 쓰는 Linux",
            "프로젝트가 밝힌 상태": "지원",
          },
          {
            "하드웨어": "AMD Strix Halo를 쓰는 Linux",
            "프로젝트가 밝힌 상태": "지원",
          },
          {
            "하드웨어": "Apple Silicon(M1 이상) macOS",
            "프로젝트가 밝힌 상태": "지원",
          },
          {
            "하드웨어": "Docker Desktop + WSL2의 Windows",
            "프로젝트가 밝힌 상태": "지원",
          },
          {
            "하드웨어": "Intel Arc",
            "프로젝트가 밝힌 상태": "실험적",
          },
          {
            "하드웨어": "Linux의 AMD 외장 GPU",
            "프로젝트가 밝힌 상태": "실험적, 아직 검증 전",
          },
        ],
        items: [
          "라이선스: ODS 자체 코드는 [Apache-2.0](https://github.com/Osmantic/ODS/blob/main/LICENSE)입니다",
          "포함된 Portal 런타임은 상업적 이용을 포함해 사용·수정할 수 있으나 ODS의 일부로만 가능합니다([라이선스 안내](https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md))",
          "포함된 서비스와 모델 가중치는 각자의 라이선스를 따릅니다",
          "적합한 GPU가 없으면 소스 체크아웃에서 `./install.sh --cloud`를 실행해 본인의 API 키로 클라우드 모델을 사용합니다",
        ],
        note: "프로젝트가 설명하는 개인정보 처리: 텔레메트리가 없고, 로컬 추론과 대화, 파일은 사용자 장비에 남습니다. 웹 검색은 검색 제공업체로 전달됩니다. `DISABLE_UPDATE_CHECK=true`를 설정하지 않으면 GitHub에서 새 릴리스를 확인합니다.",
      },
      history: {
        id: "dreamserver-history",
        title: "릴리스 이력",
        content: "**2026년 동안 프로젝트 이름이 \"Dream Server\"에서 \"ODS\"로 바뀌었습니다.** v2.5.2까지의 릴리스 제목은 이전 이름을, v2.5.3부터는 ODS를 사용합니다.",
        columns: [
          "릴리스",
          "날짜",
        ],
        rows: [
          { "릴리스": 'v3.0.0', "날짜": formatDisplayDate('2026-09-24', 'ko') },
          { "릴리스": 'v2.6.0', "날짜": formatDisplayDate('2026-07-28', 'ko') },
          { "릴리스": 'v2.5.3', "날짜": formatDisplayDate('2026-05-26', 'ko') },
          { "릴리스": 'v2.5.0', "날짜": formatDisplayDate('2026-05-21', 'ko') },
          { "릴리스": 'v2.0.0', "날짜": formatDisplayDate('2026-03-04', 'ko') },
          { "릴리스": 'v1.0.0', "날짜": formatDisplayDate('2026-02-22', 'ko') },
        ],
      },
      comparisonGPUStack: {
        id: "dreamserver-vs-gpustack",
        title: "ODS와 GPUStack 비교",
        content: "**ODS는 애플리케이션 전체를 구성하고, [GPUStack](/ko/power-local-llm/gpustack-review)은 여러 GPU에서 모델을 서비스하는 데 집중합니다.** 기능 수가 아니라 작업에 맞춰 선택하십시오.",
        columns: [
          "항목",
          "ODS",
          "GPUStack",
        ],
        rows: [
          {
            "항목": "중점",
            ODS: "로컬 모델 주변의 채팅과 도구",
            GPUStack: "GPU 클러스터의 모델 서비스",
          },
          {
            "항목": "규모",
            ODS: "직접 보유한 장비 1대",
            GPUStack: "장비 1대 이상",
          },
        ],
        note: "각 프로젝트의 문서를 바탕으로 했으며 PromptQuorum의 벤치마크가 아닙니다.",
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "ODS가 맞는 사용자",
        content: "**필요한 구성 범위와 감당할 수 있는 유지 관리 수준에 따라 결정하십시오.**",
        subsections: [
          {
            title: "적합한 경우",
            list: [
              "채팅, 검색, 자동화, 이미지를 장비 한 대에서 쓰고 싶은 경우",
              "터미널과 Docker에 익숙한 경우",
              "권고를 확인하고 설치 프로그램을 다시 실행해 업데이트할 수 있는 경우",
            ],
          },
          {
            title: "다른 도구가 나은 경우",
            list: [
              "로컬 모델만 필요하다면 [Ollama](/ko/power-local-llm/ollama-review)를 살펴보십시오",
              "운영 환경에 서명·검증된 릴리스가 필요한 경우",
              "더블클릭으로 쓰는 데스크톱 앱을 원하는 경우",
            ],
          },
        ],
      },
      competitors: {
        id: "competitors",
        title: "경쟁 도구와 대안",
        content: "**다음 도구들은 같은 작업의 일부를 담당합니다.**",
        columns: [
          "도구",
          "특징",
        ],
        rows: [
          {
            "도구": "[GPUStack](/ko/power-local-llm/gpustack-review)",
            "특징": "GPU 클러스터 모델 서비스",
          },
          {
            "도구": "[Lemonade](/ko/power-local-llm/lemonade-review)",
            "특징": "AMD가 지원하는 로컬 AI 서버",
          },
          {
            "도구": "[Docker Model Runner](/ko/power-local-llm/docker-model-runner-review)",
            "특징": "Docker 도구로 모델 실행",
          },
          {
            "도구": "[goose](/ko/power-local-llm/goose-review)",
            "특징": "로컬 우선 에이전트",
          },
        ],
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Dream Server는 중단되었습니까?",
            a: "아닙니다. 이름이 바뀌었고 이후에도 저장소는 업데이트되었습니다.",
          },
          {
            q: "DreamServer로 검색하면 코드가 안 나올 수 있는 이유는 무엇입니까?",
            a: "저장소 이름이 Osmantic/ODS이므로 Osmantic이나 ODS로 검색하십시오.",
          },
          {
            q: "직접 가진 GGUF 모델을 쓸 수 있습니까?",
            a: "단일 파일 GGUF는 가능합니다. 모델 폴더에 복사한 뒤 대시보드의 Models에서 불러옵니다.",
          },
          {
            q: "기본 상태에서 네트워크로 접속할 수 있습니까?",
            a: "README에 따르면 공개 포트는 기본적으로 루프백에만 바인딩되며 LAN 공개는 선택 사항입니다. 다만 치명적 권고는 이전 코드에서는 localhost에서도 DNS 리바인딩 영향이 있다고 설명합니다.",
          },
          {
            q: "모델이 동작하는지 어떻게 확인합니까?",
            a: "채팅에서 메시지를 보내 보십시오. `ods status`로 서비스와 GPU 상태도 볼 수 있습니다.",
          },
        ],
      },
      sources: {
        id: "sources",
        title: "출처",
        links: [
          {
            url: "https://github.com/Osmantic/ODS",
            title: "저장소와 README",
            description: "기능, 지원 환경, 설치 명령, 개인정보 설명.",
          },
          {
            url: "https://github.com/Osmantic/ODS/releases",
            title: "릴리스",
            description: "버전 이름과 날짜.",
          },
          {
            url: "https://github.com/Osmantic/ODS/security/advisories",
            title: "보안 권고",
            description: "등급, 영향 버전, 수정 내용.",
          },
          {
            url: "https://github.com/Osmantic/ODS/blob/main/ods/LICENSING.md",
            title: "라이선스 안내",
            description: "Apache-2.0 코드와 Portal 런타임의 별도 라이선스.",
          },
          {
            url: "https://osmantic.com",
            title: "Osmantic 웹사이트",
            description: "관리 주체의 웹사이트.",
          },
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[로컬 AI 디렉터리](/ko/directory) — 디렉터리의 전체 로컬 AI 도구",
          "[GPUStack 리뷰](/ko/power-local-llm/gpustack-review) — GPU로 모델을 서비스하는 다른 선택지",
          "[Lemonade 리뷰](/ko/power-local-llm/lemonade-review) — AMD가 지원하는 로컬 AI 서버",
          "[n8n 리뷰](/ko/power-local-llm/n8n-review) — ODS에 추가할 수 있는 워크플로 자동화",
        ],
      },
    },
  },
}
