// Is LM Studio Safe? Privacy, Security Flaws and Settings (2026)
// Slug: is-lm-studio-safe  (cluster: local-llms, theme Getting Started)
// Companion to: local-llm-security-privacy-checklist (general), lm-studio-review (per-app review), local-llm-one-click-installers, prompt-bites/ollama-vs-lm-studio
// Sources (read 2026-12-28, documentation only, NO hands-on testing): lmstudio.ai privacy / app-terms / docs / changelog, github.com/lmstudio-ai,
// ZDI advisories ZDI-26-1117..1121, VulnCheck + OpenCVE (NVD mirror) for CVE-2026-119979, hol.org and vanta.com write-ups, CISA KEV feed dated 2026-12-23,
// ollama.com privacy + docs.ollama.com. Fact files: scratchpad lmstudio-facts-A.md / -B.md (saved copy: docs/name-search-facts/is-lm-studio-safe.md).
// Open points: NVD detail pages are JS-rendered and could not be read directly (OpenCVE mirror used); "Serve on Local Network" condition is single-source (hol.org).
import type { Language } from "@/lib/blog/blogContent";
import type { LLMArticle } from "@/lib/local-llms/types";

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://lmstudio.ai",
    nugget: {
      angle: "six 2026 security flaws were fixed, but the changelog only says security hardening",
      fact: "The LM Studio 0.4.16 changelog entry says only 'Security hardening', while ZDI lists five advisories published on 24 November 2026 that name 0.4.16 as the fixed version.",
      sourceUrl: "https://lmstudio.ai/changelog/lmstudio-v0.4.16",
      readDate: "2026-12-28"
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-28",
    next_refresh_due: "2027-03-28",
    theme: "Getting Started",
    title: "Is LM Studio Safe? Privacy, Security Flaws and Settings (2026)",
    seoTitle: "Is LM Studio Safe? Privacy, Flaws and Settings (2026)",
    metaDescription: "LM Studio keeps local chats on your computer, but older versions have serious security flaws. What is sent, what to update and which settings to check.",
    intro: "LM Studio is a desktop app that runs AI models on your own computer. This page answers whether it is safe to install and keep: what the maker's privacy policy says leaves your machine, which security flaws were reported in 2026, and which settings to check. It is based on the maker's documentation, public advisories and the CISA catalog, read on 28 December 2026. PromptQuorum has not tested LM Studio for this page.",
    readTime: "8 min read",
    educationalLevel: "Beginner",
    primaryTerm: "Is LM Studio safe",
    targetKeywords: ["is lm studio safe", "lm studio privacy", "lm studio security", "lm studio vulnerability", "lm studio telemetry", "lm studio open source", "is lm studio bionic safe"],
    leadAnswerBlock: "**For local models, LM Studio's privacy policy says your chats and documents stay on your device. It is reasonably safe only if you run a current version and do not expose its local server.**",
    toc: [
      { label: "Key Takeaways", anchor: "#tldr" },
      { label: "LM Studio Safety at a Glance", anchor: "#at-a-glance" },
      { label: "What Stays on Your Computer and What Goes Out", anchor: "#data" },
      { label: "Is LM Studio Open Source?", anchor: "#open-source" },
      { label: "Known Security Flaws in 2026", anchor: "#flaws" },
      { label: "Settings to Check", anchor: "#settings" },
      { label: "Is Downloading LM Studio Safe?", anchor: "#download" },
      { label: "Using LM Studio at Work", anchor: "#work" },
      { label: "Open-Source Alternatives", anchor: "#alternatives" },
      { label: "Frequently Asked Questions", anchor: "#faq" },
      { label: "Sources", anchor: "#sources" },
      { label: "Related Reading", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Key Takeaways",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "LM Studio says it sends no chats or documents off your device, but its 2026 security flaws make updating and keeping the server closed necessary."
          },
          {
            type: "plain-terms",
            text: "Think of it as a program that runs a small web server on your computer; that server and the models you download are the parts to protect."
          }
        ],
        items: [
          "**Privacy:** the [privacy policy](https://lmstudio.ai/app-privacy), last updated 19 October 2026, says the app has no telemetry and sends no messages or documents.",
          "**Flaws:** six 2026 flaws are fixed in 0.4.16 or 0.4.22+1; none appears in the CISA known-exploited list as of 23 December 2026.",
          "**Update:** the download page lists 0.4.32 (build 3) on the day we read it.",
          "**Server:** keep it on localhost and switch on authentication if other devices must reach it."
        ]
      },
      glance: {
        id: "at-a-glance",
        title: "LM Studio Safety at a Glance",
        columns: ["Question", "Answer"],
        rows: [
          { Question: "Are my chats sent anywhere?", Answer: "Not for local models, says the policy" },
          { Question: "Does it have telemetry?", Answer: "Policy says no; update checks send version, OS, IP" },
          { Question: "Is it open source?", Answer: "CLI and SDKs yes (MIT); desktop app no" },
          { Question: "Known security flaws?", Answer: "Six in 2026, all fixed by 0.4.22+1" },
          { Question: "On the CISA exploited list?", Answer: "No (feed dated 23 December 2026)" },
          { Question: "What should I do?", Answer: "Update, keep server local, require a token" }
        ],
        note: "Based on documentation and public advisories read on 28 December 2026; PromptQuorum did not test LM Studio.",
        itemHeadings: true
      },
      data: {
        id: "data",
        title: "What Stays on Your Computer and What Goes Out",
        content: [
          "**The privacy policy says \"none of your messages, chat histories, and documents are ever transmitted from your system\".** It also says the application does not include telemetry or user-specific tracking. The [policy](https://lmstudio.ai/app-privacy) was last updated on 19 October 2026.",
          "Some traffic still leaves your computer, according to the policy and the [offline guide](https://lmstudio.ai/docs/app/offline):"
        ],
        items: [
          "**Update checks** send the app version and build and the operating system; the CDN provider sees your IP address.",
          "**Model search and downloads** go through the in-app search backed by Hugging Face; the policy says search queries are anonymized.",
          "**Cloud services** are paid and opt-in; the policy says content is processed transiently and not stored after the request.",
          "**LM Link** connects your own devices; the [LM Link docs](https://lmstudio.ai/docs/lmlink) say traffic is end-to-end encrypted through Tailscale.",
          "**Accounts and the model hub** have a separate [Hub Privacy Policy](https://lmstudio.ai/hub-privacy), effective 28 March 2025, covering account details and content you post; plugins are not covered by either text we read.",
          "**Bionic** is a separate agent app, not LM Studio. The [launch post](https://lmstudio.ai/blog/introducing-lm-studio-bionic) says cloud models run on LM Studio Secure Cloud with zero data retention; we found no separate Bionic privacy policy."
        ],
        note: "The docs say LM Studio can operate entirely offline once you have model files; chat, document chat and the local server work offline."
      },
      openSource: {
        id: "open-source",
        title: "Is LM Studio Open Source?",
        content: [
          "**Only parts of it are.** The command-line tool [lms](https://github.com/lmstudio-ai/lms), the [JavaScript SDK](https://github.com/lmstudio-ai/lmstudio-js), the [Python SDK](https://github.com/lmstudio-ai/lmstudio-python) and [mlx-engine](https://github.com/lmstudio-ai/mlx-engine) are MIT-licensed on GitHub. The desktop app has no public source repository, and its [terms](https://lmstudio.ai/app-terms) are proprietary.",
          "That means nobody outside the company can read the app's code to confirm what the privacy policy promises. The policy is a statement to rely on, not something you can verify from source."
        ]
      },
      flaws: {
        id: "flaws",
        title: "Known Security Flaws in 2026",
        content: [
          "**Six flaws were published in 2026; all are fixed in current versions.** Five came from the Pwn2Own contest via the Zero Day Initiative (ZDI), one from Pillar Security. This table lists what each allows, not how.",
          "None of the six is in the [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) (feed dated 23 December 2026), and we found no report of active attacks."
        ],
        columns: ["CVE (score)", "What it allows", "Condition", "Fixed in"],
        rows: [
          { "CVE (score)": "CVE-2026-119979 (8.8)", "What it allows": "Code runs at next launch", Condition: "You download a crafted model", "Fixed in": "0.4.22+1" },
          { "CVE (score)": "CVE-2026-133995 (9.8)", "What it allows": "Code execution via MCP tool schema", Condition: "Network-reachable server*", "Fixed in": "0.4.16" },
          { "CVE (score)": "CVE-2026-133994 (9.1)", "What it allows": "Files created outside plugin sandbox", Condition: "Needs high privileges", "Fixed in": "0.4.16" },
          { "CVE (score)": "CVE-2026-133992 (8.1)", "What it allows": "Authentication bypass", Condition: "High attack complexity", "Fixed in": "0.4.16" },
          { "CVE (score)": "CVE-2026-133989 (6.8)", "What it allows": "Information disclosure (SSRF)", Condition: "High attack complexity", "Fixed in": "0.4.16" },
          { "CVE (score)": "CVE-2026-133991 (5.9)", "What it allows": "Information disclosure", Condition: "High attack complexity", "Fixed in": "0.4.16" }
        ],
        note: "*Only the [hol.org write-up](https://hol.org/blog/lm-studio-mcp-rce) says this one needs \"Serve on Local Network\"; ZDI does not state it. The CVE records name only 0.4.12 as affected; the 0.4.16 fix comes from [ZDI](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/). NVD detail pages were not readable, so scores come from ZDI, VulnCheck and the OpenCVE mirror.",
        itemHeadings: true
      },
      flawsNotes: {
        id: "flaws-notes",
        title: "What the Maker Said About the Fixes",
        content: [
          "**We found no vendor security advisory.** The [0.4.16 changelog](https://lmstudio.ai/changelog/lmstudio-v0.4.16) says only \"Security hardening\", and the 0.4.22 changelog has no security entry. The [Vanta write-up](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio) says the model-download flaw was reported on 26 August 2026 and fixed within two days.",
          "Any version from 0.4.22+1 onward contains all six fixes. Update in the app or from the [official download page](https://lmstudio.ai/download)."
        ]
      },
      settings: {
        id: "settings",
        title: "Settings to Check",
        content: ["**Most of the risk sits in the local server, so check these first.** Names below match the [server settings docs](https://lmstudio.ai/docs/developer/core/server/settings) on 28 December 2026."],
        items: [
          "**Update.** Install the current version before anything else.",
          "**Serve on Local Network.** Leave it off unless another device must reach the server; when on, LM Studio binds to a non-localhost address, per its [network docs](https://lmstudio.ai/docs/developer/core/server/serve-on-network).",
          "**Require Authentication.** Turn it on and create an API token under Manage Tokens if the server is reachable from other devices; the [authentication docs](https://lmstudio.ai/docs/developer/core/authentication) describe Bearer tokens (0.4.0 and later).",
          "**Allow per-request MCPs and Allow calling servers from mcp.json.** Leave off what you do not use. The [MCP docs](https://lmstudio.ai/docs/app/mcp) warn that untrusted MCP servers can run code, read local files and use your network.",
          "**Plugins.** Remove any plugin whose author you do not know.",
          "**Models.** Download only from publishers you trust."
        ]
      },
      download: {
        id: "download",
        title: "Is Downloading LM Studio Safe?",
        content: [
          "**Yes, if you use the official domain.** The installers are on [lmstudio.ai/download](https://lmstudio.ai/download); do not use mirror sites or links from ads and forum posts.",
          "We could not find a statement on code signing or notarization in the maker's pages we read, and no warning about fake download sites. Before installing, check what your operating system reports about the file's publisher, and compare the version with the download page."
        ]
      },
      work: {
        id: "work",
        title: "Using LM Studio at Work",
        content: [
          "**The current desktop-app terms allow business use.** The [terms of service](https://lmstudio.ai/app-terms) (version dated 23 August 2026) grant a licence \"solely for Your personal and / or internal business purposes\" and bar selling, sublicensing or offering the app as a service.",
          "Your employer's own rules on installing software and handling data still apply. This is not legal advice."
        ]
      },
      alternatives: {
        id: "alternatives",
        title: "Open-Source Alternatives",
        content: ["**If you want code you can inspect, these projects publish theirs.** Licences are from each official repository, read on 28 December 2026."],
        columns: ["App", "Licence", "Note"],
        rows: [
          { App: "[Jan](/power-local-llm/jan-review)", Licence: "Apache 2.0", Note: "Desktop chat app" },
          { App: "[Ollama](/power-local-llm/ollama-review)", Licence: "MIT", Note: "Server binds 127.0.0.1 by default" },
          { App: "[llama.cpp](/power-local-llm/llama-cpp-explained)", Licence: "MIT", Note: "Engine with a server mode" },
          { App: "[GPT4All](/power-local-llm/gpt4all-review)", Licence: "MIT", Note: "Latest release seen: July 2024" },
          { App: "[Open WebUI](https://github.com/open-webui/open-webui)", Licence: "Custom, keeps branding", Note: "Web interface for local servers" }
        ],
        itemHeadings: true
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is LM Studio a virus?",
            a: "Nothing we read suggests it is. The risk is a fake download site, so use lmstudio.ai only."
          },
          {
            q: "Does LM Studio work offline?",
            a: "Yes. The docs say it can operate entirely offline once you have model files, but search, downloads and update checks need the internet."
          },
          {
            q: "Is LM Studio Bionic safe?",
            a: "Bionic is a separate app. Its launch post says cloud models keep no data and never train on it, but that is the maker's claim and we found no separate Bionic privacy policy. Local models stay on your device."
          },
          {
            q: "Is LM Studio safer than Ollama?",
            a: "Documentation alone does not settle it. Ollama is MIT-licensed and its [FAQ](https://docs.ollama.com/faq) says it binds 127.0.0.1 port 11434 by default; LM Studio's desktop app is closed source. We did not review Ollama's own security history on this page."
          },
          {
            q: "Should I stop using LM Studio?",
            a: "Not if you are on a current version with the server closed. Stay on an old version only if it never touches a network or untrusted models, which is hard to guarantee."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[LM Studio desktop app privacy policy](https://lmstudio.ai/app-privacy), updated 19 October 2026, [Hub privacy policy](https://lmstudio.ai/hub-privacy) and [desktop app terms](https://lmstudio.ai/app-terms), version 23 August 2026.",
          "LM Studio docs: [offline use](https://lmstudio.ai/docs/app/offline), [server settings](https://lmstudio.ai/docs/developer/core/server/settings), [authentication](https://lmstudio.ai/docs/developer/core/authentication), [MCP](https://lmstudio.ai/docs/app/mcp).",
          "[LM Studio on GitHub](https://github.com/lmstudio-ai), licences read 28 December 2026.",
          "Zero Day Initiative advisories [ZDI-26-1117 to ZDI-26-1121](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/), published 24 November 2026.",
          "[VulnCheck advisory for CVE-2026-119979](https://www.vulncheck.com/advisories/lm-studio-before-0.4.22-1-path-traversal-via-model-downloader) and the [Vanta write-up](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio).",
          "[hol.org analysis of the MCP flaw](https://hol.org/blog/lm-studio-mcp-rce).",
          "[CISA Known Exploited Vulnerabilities feed](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), dated 23 December 2026.",
          "[Ollama FAQ](https://docs.ollama.com/faq) and [Ollama privacy policy](https://ollama.com/privacy)."
        ]
      },
      related: {
        id: "related",
        title: "Related Reading",
        items: [
          "[Local LLM security and privacy checklist](/local-llms/local-llm-security-privacy-checklist) for general safeguards.",
          "[LM Studio review](/power-local-llm/lm-studio-review) for features and setup.",
          "[One-click installers compared](/local-llms/local-llm-one-click-installers) for easy local setups.",
          "[Ollama vs LM Studio](/prompt-bites/ollama-vs-lm-studio) in short."
        ]
      }
    }
  },
  de: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-28",
    next_refresh_due: "2027-03-28",
    theme: "Getting Started",
    title: "Ist LM Studio sicher? Datenschutz, Lücken, Einstellungen",
    seoTitle: "Ist LM Studio sicher? Datenschutz, Lücken, Einstellungen",
    metaDescription: "LM Studio hält lokale Chats auf Ihrem Rechner, ältere Versionen haben aber schwere Sicherheitslücken. Was gesendet wird, was Sie aktualisieren und prüfen.",
    intro: "LM Studio ist eine Desktop-App, die KI-Modelle auf Ihrem eigenen Rechner ausführt. Diese Seite beantwortet, ob sich die Installation und der dauerhafte Einsatz lohnen: was laut Datenschutzerklärung des Herstellers Ihren Rechner verlässt, welche Sicherheitslücken 2026 gemeldet wurden und welche Einstellungen Sie prüfen sollten. Grundlage sind die Dokumentation des Herstellers, öffentliche Sicherheitshinweise und der CISA-Katalog, gelesen am 28. Dezember 2026. PromptQuorum hat LM Studio für diese Seite nicht getestet.",
    readTime: "8 Min. Lesezeit",
    educationalLevel: "Beginner",
    primaryTerm: "Is LM Studio safe",
    targetKeywords: ["ist lm studio sicher", "lm studio datenschutz", "lm studio sicherheit", "lm studio sicherheitslücke", "lm studio telemetrie", "lm studio open source", "ist lm studio bionic sicher"],
    leadAnswerBlock: "**Für lokale Modelle bleiben Ihre Chats und Dokumente laut Datenschutzerklärung von LM Studio auf Ihrem Gerät. Einigermaßen sicher ist die App nur, wenn Sie eine aktuelle Version nutzen und den lokalen Server nicht im Netzwerk freigeben.**",
    toc: [
      { label: "Zusammenfassung", anchor: "#tldr" },
      { label: "LM Studio und Sicherheit im Überblick", anchor: "#at-a-glance" },
      { label: "Was auf Ihrem Rechner bleibt und was nach außen geht", anchor: "#data" },
      { label: "Ist LM Studio Open Source?", anchor: "#open-source" },
      { label: "Bekannte Sicherheitslücken 2026", anchor: "#flaws" },
      { label: "Einstellungen prüfen", anchor: "#settings" },
      { label: "Ist der Download von LM Studio sicher?", anchor: "#download" },
      { label: "LM Studio im Beruf nutzen", anchor: "#work" },
      { label: "Open-Source-Alternativen", anchor: "#alternatives" },
      { label: "Häufig gestellte Fragen", anchor: "#faq" },
      { label: "Quellen", anchor: "#sources" },
      { label: "Weiterführende Artikel", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Zusammenfassung",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "LM Studio sendet nach eigener Aussage keine Chats oder Dokumente von Ihrem Gerät, doch die Sicherheitslücken von 2026 machen Updates und einen geschlossenen Server notwendig."
          },
          {
            type: "plain-terms",
            text: "Stellen Sie sich das Programm als einen kleinen Webserver auf Ihrem Rechner vor; dieser Server und die heruntergeladenen Modelle sind die Teile, die Sie schützen sollten."
          }
        ],
        items: [
          "**Datenschutz:** Laut [Datenschutzerklärung](https://lmstudio.ai/app-privacy), zuletzt aktualisiert am 19. Oktober 2026, hat die App keine Telemetrie und sendet keine Nachrichten oder Dokumente.",
          "**Lücken:** Sechs Lücken aus 2026 sind in 0.4.16 oder 0.4.22+1 behoben; keine steht zum Stand 23. Dezember 2026 in der CISA-Liste bekanntermaßen ausgenutzter Lücken.",
          "**Update:** Die Download-Seite nennt am Tag unserer Lektüre die Version 0.4.32 (Build 3).",
          "**Server:** Lassen Sie ihn auf localhost und schalten Sie die Authentifizierung ein, wenn andere Geräte ihn erreichen sollen."
        ]
      },
      glance: {
        id: "at-a-glance",
        title: "LM Studio und Sicherheit im Überblick",
        columns: ["Frage", "Antwort"],
        rows: [
          { Frage: "Werden meine Chats irgendwohin gesendet?", Antwort: "Laut Erklärung nicht bei lokalen Modellen" },
          { Frage: "Gibt es Telemetrie?", Antwort: "Laut Erklärung nein; Update-Prüfung sendet Version, OS, IP" },
          { Frage: "Ist es Open Source?", Antwort: "CLI und SDKs ja (MIT); Desktop-App nein" },
          { Frage: "Bekannte Sicherheitslücken?", Antwort: "Sechs in 2026, alle ab 0.4.22+1 behoben" },
          { Frage: "In der CISA-Liste ausgenutzter Lücken?", Antwort: "Nein (Feed vom 23. Dezember 2026)" },
          { Frage: "Was sollte ich tun?", Antwort: "Updaten, Server lokal lassen, Token verlangen" }
        ],
        note: "Auf Grundlage von Dokumentation und öffentlichen Sicherheitshinweisen, gelesen am 28. Dezember 2026; PromptQuorum hat LM Studio nicht getestet.",
        itemHeadings: true
      },
      data: {
        id: "data",
        title: "Was auf Ihrem Rechner bleibt und was nach außen geht",
        content: [
          "**Laut Datenschutzerklärung wird „keine Ihrer Nachrichten, Chatverläufe und Dokumente jemals von Ihrem System übertragen“ (sinngemäße Übersetzung des englischen Originals).** Außerdem enthalte die Anwendung keine Telemetrie und kein nutzerbezogenes Tracking. Die [Erklärung](https://lmstudio.ai/app-privacy) wurde zuletzt am 19. Oktober 2026 aktualisiert.",
          "Etwas Datenverkehr verlässt Ihren Rechner dennoch, laut Erklärung und [Offline-Anleitung](https://lmstudio.ai/docs/app/offline):"
        ],
        items: [
          "**Update-Prüfungen** senden die App-Version, den Build und das Betriebssystem; der CDN-Anbieter sieht Ihre IP-Adresse.",
          "**Modellsuche und Downloads** laufen über die In-App-Suche, die auf Hugging Face basiert; laut Erklärung werden Suchanfragen anonymisiert.",
          "**Cloud-Dienste** sind kostenpflichtig und optional; laut Erklärung werden Inhalte nur vorübergehend verarbeitet und nach der Anfrage nicht gespeichert.",
          "**LM Link** verbindet Ihre eigenen Geräte; laut [LM-Link-Dokumentation](https://lmstudio.ai/docs/lmlink) ist der Datenverkehr über Tailscale Ende-zu-Ende-verschlüsselt.",
          "**Konten und der Modell-Hub** haben eine eigene [Hub-Datenschutzerklärung](https://lmstudio.ai/hub-privacy), gültig ab 28. März 2025, die Kontodaten und von Ihnen veröffentlichte Inhalte abdeckt; Plugins werden von keinem der beiden gelesenen Texte abgedeckt.",
          "**Bionic** ist eine eigene Agenten-App, nicht LM Studio. Laut [Einführungsbeitrag](https://lmstudio.ai/blog/introducing-lm-studio-bionic) laufen Cloud-Modelle auf LM Studio Secure Cloud ohne Datenspeicherung; eine eigene Datenschutzerklärung für Bionic haben wir nicht gefunden."
        ],
        note: "Laut Dokumentation kann LM Studio vollständig offline arbeiten, sobald Modelldateien vorhanden sind; Chat, Dokument-Chat und lokaler Server funktionieren offline."
      },
      openSource: {
        id: "open-source",
        title: "Ist LM Studio Open Source?",
        content: [
          "**Nur Teile davon.** Das Kommandozeilen-Tool [lms](https://github.com/lmstudio-ai/lms), das [JavaScript-SDK](https://github.com/lmstudio-ai/lmstudio-js), das [Python-SDK](https://github.com/lmstudio-ai/lmstudio-python) und [mlx-engine](https://github.com/lmstudio-ai/mlx-engine) stehen auf GitHub unter der MIT-Lizenz. Die Desktop-App hat kein öffentliches Quellcode-Repository, und ihre [Nutzungsbedingungen](https://lmstudio.ai/app-terms) sind proprietär.",
          "Das heißt: Außerhalb des Unternehmens kann niemand den Code der App lesen, um zu prüfen, was die Datenschutzerklärung verspricht. Die Erklärung ist eine Aussage, auf die Sie sich verlassen müssen, und nichts, was sich am Quellcode überprüfen lässt."
        ]
      },
      flaws: {
        id: "flaws",
        title: "Bekannte Sicherheitslücken 2026",
        content: [
          "**2026 wurden sechs Lücken veröffentlicht; alle sind in aktuellen Versionen behoben.** Fünf stammen aus dem Wettbewerb Pwn2Own über die Zero Day Initiative (ZDI), eine von Pillar Security. Die Tabelle nennt, was jede Lücke erlaubt, nicht wie.",
          "Keine der sechs steht im [CISA-Katalog bekanntermaßen ausgenutzter Lücken](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) (Feed vom 23. Dezember 2026), und wir haben keinen Bericht über aktive Angriffe gefunden."
        ],
        columns: ["CVE (Score)", "Was sie ermöglicht", "Bedingung", "Behoben in"],
        rows: [
          { "CVE (Score)": "CVE-2026-119979 (8.8)", "Was sie ermöglicht": "Code läuft beim nächsten Start", Bedingung: "Sie laden ein präpariertes Modell herunter", "Behoben in": "0.4.22+1" },
          { "CVE (Score)": "CVE-2026-133995 (9.8)", "Was sie ermöglicht": "Codeausführung über MCP-Tool-Schema", Bedingung: "Netzwerkweit erreichbarer Server*", "Behoben in": "0.4.16" },
          { "CVE (Score)": "CVE-2026-133994 (9.1)", "Was sie ermöglicht": "Dateien außerhalb der Plugin-Sandbox angelegt", Bedingung: "Erfordert hohe Rechte", "Behoben in": "0.4.16" },
          { "CVE (Score)": "CVE-2026-133992 (8.1)", "Was sie ermöglicht": "Umgehung der Authentifizierung", Bedingung: "Hohe Angriffskomplexität", "Behoben in": "0.4.16" },
          { "CVE (Score)": "CVE-2026-133989 (6.8)", "Was sie ermöglicht": "Informationsabfluss (SSRF)", Bedingung: "Hohe Angriffskomplexität", "Behoben in": "0.4.16" },
          { "CVE (Score)": "CVE-2026-133991 (5.9)", "Was sie ermöglicht": "Informationsabfluss", Bedingung: "Hohe Angriffskomplexität", "Behoben in": "0.4.16" }
        ],
        note: "*Nur die [Analyse von hol.org](https://hol.org/blog/lm-studio-mcp-rce) nennt für diese Lücke die Einstellung „Serve on Local Network“; ZDI sagt das nicht. Die CVE-Einträge nennen nur 0.4.12 als betroffen; der Fix in 0.4.16 stammt von [ZDI](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/). Die NVD-Detailseiten waren nicht lesbar, daher stammen die Scores von ZDI, VulnCheck und dem OpenCVE-Spiegel.",
        itemHeadings: true
      },
      flawsNotes: {
        id: "flaws-notes",
        title: "Was der Hersteller zu den Fixes sagte",
        content: [
          "**Einen Sicherheitshinweis des Herstellers haben wir nicht gefunden.** Das [Changelog zu 0.4.16](https://lmstudio.ai/changelog/lmstudio-v0.4.16) sagt nur „Security hardening“, und das Changelog zu 0.4.22 enthält keinen Sicherheitseintrag. Laut [Vanta-Beitrag](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio) wurde die Lücke beim Modell-Download am 26. August 2026 gemeldet und binnen zwei Tagen behoben.",
          "Jede Version ab 0.4.22+1 enthält alle sechs Fixes. Aktualisieren Sie in der App oder über die [offizielle Download-Seite](https://lmstudio.ai/download)."
        ]
      },
      settings: {
        id: "settings",
        title: "Einstellungen prüfen",
        content: ["**Der größte Teil des Risikos liegt im lokalen Server, prüfen Sie ihn daher zuerst.** Die Namen unten entsprechen den [Server-Einstellungen in der Dokumentation](https://lmstudio.ai/docs/developer/core/server/settings) vom 28. Dezember 2026."],
        items: [
          "**Update.** Installieren Sie vor allem anderen die aktuelle Version.",
          "**Serve on Local Network (Im lokalen Netzwerk bereitstellen).** Lassen Sie die Option aus, solange kein anderes Gerät den Server erreichen muss; ist sie an, bindet LM Studio laut [Netzwerk-Dokumentation](https://lmstudio.ai/docs/developer/core/server/serve-on-network) an eine Adresse außerhalb von localhost.",
          "**Require Authentication (Authentifizierung verlangen).** Schalten Sie sie ein und legen Sie unter Manage Tokens (Token verwalten) ein API-Token an, wenn der Server von anderen Geräten erreichbar ist; die [Authentifizierungs-Dokumentation](https://lmstudio.ai/docs/developer/core/authentication) beschreibt Bearer-Tokens (ab 0.4.0).",
          "**Allow per-request MCPs (MCPs pro Anfrage erlauben) und Allow calling servers from mcp.json (Aufruf von Servern aus mcp.json erlauben).** Lassen Sie aus, was Sie nicht nutzen. Die [MCP-Dokumentation](https://lmstudio.ai/docs/app/mcp) warnt, dass nicht vertrauenswürdige MCP-Server Code ausführen, lokale Dateien lesen und Ihr Netzwerk nutzen können.",
          "**Plugins.** Entfernen Sie jedes Plugin, dessen Autor Sie nicht kennen.",
          "**Modelle.** Laden Sie nur von Herausgebern herunter, denen Sie vertrauen."
        ]
      },
      download: {
        id: "download",
        title: "Ist der Download von LM Studio sicher?",
        content: [
          "**Ja, wenn Sie die offizielle Domain nutzen.** Die Installer liegen auf [lmstudio.ai/download](https://lmstudio.ai/download); nutzen Sie keine Spiegelseiten und keine Links aus Anzeigen oder Forenbeiträgen.",
          "Eine Aussage zu Code-Signierung oder Notarisierung haben wir auf den gelesenen Seiten des Herstellers nicht gefunden, ebenso keine Warnung vor gefälschten Download-Seiten. Prüfen Sie vor der Installation, was Ihr Betriebssystem als Herausgeber der Datei anzeigt, und vergleichen Sie die Version mit der Download-Seite."
        ]
      },
      work: {
        id: "work",
        title: "LM Studio im Beruf nutzen",
        content: [
          "**Die aktuellen Bedingungen der Desktop-App erlauben die geschäftliche Nutzung.** Die [Nutzungsbedingungen](https://lmstudio.ai/app-terms) (Version vom 23. August 2026) gewähren eine Lizenz „solely for Your personal and / or internal business purposes“ (ausschließlich für persönliche und/oder interne geschäftliche Zwecke) und untersagen Verkauf, Unterlizenzierung oder das Anbieten der App als Dienst.",
          "Die Regeln Ihres Arbeitgebers zur Installation von Software und zum Umgang mit Daten gelten weiterhin. Dies ist keine Rechtsberatung."
        ]
      },
      alternatives: {
        id: "alternatives",
        title: "Open-Source-Alternativen",
        content: ["**Wenn Sie Code prüfen möchten, den Sie einsehen können, veröffentlichen diese Projekte ihren.** Die Lizenzen stammen aus dem jeweiligen offiziellen Repository, gelesen am 28. Dezember 2026."],
        columns: ["App", "Lizenz", "Hinweis"],
        rows: [
          { App: "[Jan](/de/power-local-llm/jan-review)", Lizenz: "Apache 2.0", Hinweis: "Desktop-Chat-App" },
          { App: "[Ollama](/de/power-local-llm/ollama-review)", Lizenz: "MIT", Hinweis: "Server bindet standardmäßig an 127.0.0.1" },
          { App: "[llama.cpp](/de/power-local-llm/llama-cpp-explained)", Lizenz: "MIT", Hinweis: "Engine mit Servermodus" },
          { App: "[GPT4All](/de/power-local-llm/gpt4all-review)", Lizenz: "MIT", Hinweis: "Letzte gesehene Version: Juli 2024" },
          { App: "[Open WebUI](https://github.com/open-webui/open-webui)", Lizenz: "Eigene Lizenz, Branding bleibt", Hinweis: "Weboberfläche für lokale Server" }
        ],
        itemHeadings: true
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Ist LM Studio ein Virus?",
            a: "Nichts, was wir gelesen haben, deutet darauf hin. Das Risiko ist eine gefälschte Download-Seite, nutzen Sie daher nur lmstudio.ai."
          },
          {
            q: "Funktioniert LM Studio offline?",
            a: "Ja. Laut Dokumentation kann es vollständig offline arbeiten, sobald Modelldateien vorhanden sind; Suche, Downloads und Update-Prüfungen brauchen aber das Internet."
          },
          {
            q: "Ist LM Studio Bionic sicher?",
            a: "Bionic ist eine eigene App. Laut Einführungsbeitrag speichern Cloud-Modelle keine Daten und trainieren nicht damit, das ist aber eine Aussage des Herstellers, und eine eigene Datenschutzerklärung für Bionic haben wir nicht gefunden. Lokale Modelle bleiben auf Ihrem Gerät."
          },
          {
            q: "Ist LM Studio sicherer als Ollama?",
            a: "Die Dokumentation allein entscheidet das nicht. Ollama steht unter der MIT-Lizenz und bindet laut [FAQ](https://docs.ollama.com/faq) standardmäßig an 127.0.0.1 Port 11434; die Desktop-App von LM Studio ist Closed Source. Die Sicherheitshistorie von Ollama haben wir auf dieser Seite nicht geprüft."
          },
          {
            q: "Sollte ich LM Studio nicht mehr nutzen?",
            a: "Nicht, wenn Sie eine aktuelle Version nutzen und den Server geschlossen halten. Bleiben Sie nur dann bei einer alten Version, wenn sie nie ein Netzwerk oder nicht vertrauenswürdige Modelle berührt, was sich schwer garantieren lässt."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Datenschutzerklärung der LM-Studio-Desktop-App](https://lmstudio.ai/app-privacy), aktualisiert am 19. Oktober 2026, [Hub-Datenschutzerklärung](https://lmstudio.ai/hub-privacy) und [Nutzungsbedingungen der Desktop-App](https://lmstudio.ai/app-terms), Version vom 23. August 2026.",
          "LM-Studio-Dokumentation: [Offline-Nutzung](https://lmstudio.ai/docs/app/offline), [Server-Einstellungen](https://lmstudio.ai/docs/developer/core/server/settings), [Authentifizierung](https://lmstudio.ai/docs/developer/core/authentication), [MCP](https://lmstudio.ai/docs/app/mcp).",
          "[LM Studio auf GitHub](https://github.com/lmstudio-ai), Lizenzen gelesen am 28. Dezember 2026.",
          "Hinweise der Zero Day Initiative [ZDI-26-1117 bis ZDI-26-1121](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/), veröffentlicht am 24. November 2026.",
          "[VulnCheck-Hinweis zu CVE-2026-119979](https://www.vulncheck.com/advisories/lm-studio-before-0.4.22-1-path-traversal-via-model-downloader) und [Vanta-Beitrag](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio).",
          "[Analyse der MCP-Lücke von hol.org](https://hol.org/blog/lm-studio-mcp-rce).",
          "[CISA-Feed bekanntermaßen ausgenutzter Lücken](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), Stand 23. Dezember 2026.",
          "[Ollama-FAQ](https://docs.ollama.com/faq) und [Ollama-Datenschutzerklärung](https://ollama.com/privacy)."
        ]
      },
      related: {
        id: "related",
        title: "Weiterführende Artikel",
        items: [
          "[Checkliste zu Sicherheit und Datenschutz bei lokalen LLMs](/de/local-llms/local-llm-security-privacy-checklist) mit allgemeinen Schutzmaßnahmen.",
          "[LM-Studio-Test](/de/power-local-llm/lm-studio-review) zu Funktionen und Einrichtung.",
          "[Ein-Klick-Installer im Vergleich](/de/local-llms/local-llm-one-click-installers) für einfache lokale Setups.",
          "[Ollama vs. LM Studio](/de/prompt-bites/ollama-vs-lm-studio) in Kürze."
        ]
      }
    }
  },
  fr: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-28",
    next_refresh_due: "2027-03-28",
    theme: "Getting Started",
    title: "LM Studio est-il sûr ? Confidentialité, failles et réglages (2026)",
    seoTitle: "LM Studio est-il sûr ? Confidentialité et failles 2026",
    metaDescription: "LM Studio garde vos conversations locales sur votre ordinateur, mais d'anciennes versions ont de graves failles. Ce qui sort, mises à jour et réglages.",
    intro: "LM Studio est une application de bureau qui fait tourner des modèles d'IA sur votre propre ordinateur. Cette page répond à la question : est-il sûr de l'installer et de la garder ? Elle présente ce que la politique de confidentialité de l'éditeur dit quitter votre machine, les failles de sécurité signalées en 2026 et les réglages à vérifier. Elle repose sur la documentation de l'éditeur, des avis publics et le catalogue de la CISA, lus le 28 décembre 2026. PromptQuorum n'a pas testé LM Studio pour cette page.",
    readTime: "8 min de lecture",
    educationalLevel: "Beginner",
    primaryTerm: "Is LM Studio safe",
    targetKeywords: ["lm studio est-il sûr", "lm studio confidentialité", "lm studio sécurité", "lm studio faille de sécurité", "lm studio télémétrie", "lm studio open source", "lm studio bionic est-il sûr"],
    leadAnswerBlock: "**Pour les modèles locaux, la politique de confidentialité de LM Studio indique que vos conversations et vos documents restent sur votre appareil. L'application est raisonnablement sûre à condition d'utiliser une version à jour et de ne pas exposer son serveur local.**",
    toc: [
      { label: "Points clés", anchor: "#tldr" },
      { label: "LM Studio et la sécurité en un coup d'œil", anchor: "#at-a-glance" },
      { label: "Ce qui reste sur votre ordinateur et ce qui en sort", anchor: "#data" },
      { label: "LM Studio est-il open source ?", anchor: "#open-source" },
      { label: "Failles de sécurité connues en 2026", anchor: "#flaws" },
      { label: "Réglages à vérifier", anchor: "#settings" },
      { label: "Le téléchargement de LM Studio est-il sûr ?", anchor: "#download" },
      { label: "Utiliser LM Studio au travail", anchor: "#work" },
      { label: "Alternatives open source", anchor: "#alternatives" },
      { label: "Questions fréquentes", anchor: "#faq" },
      { label: "Sources", anchor: "#sources" },
      { label: "Pour aller plus loin", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Points clés",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "LM Studio affirme n'envoyer ni conversations ni documents hors de votre appareil, mais ses failles de sécurité de 2026 rendent indispensables la mise à jour et un serveur laissé fermé."
          },
          {
            type: "plain-terms",
            text: "Voyez-le comme un programme qui fait tourner un petit serveur web sur votre ordinateur ; ce serveur et les modèles que vous téléchargez sont les éléments à protéger."
          }
        ],
        items: [
          "**Confidentialité :** la [politique de confidentialité](https://lmstudio.ai/app-privacy), mise à jour le 19 octobre 2026, indique que l'application n'a pas de télémétrie et n'envoie ni messages ni documents.",
          "**Failles :** six failles de 2026 sont corrigées dans la version 0.4.16 ou 0.4.22+1 ; aucune ne figure dans la liste CISA des failles exploitées au 23 décembre 2026.",
          "**Mise à jour :** la page de téléchargement affichait la version 0.4.32 (build 3) le jour de notre lecture.",
          "**Serveur :** gardez-le sur localhost et activez l'authentification si d'autres appareils doivent y accéder."
        ]
      },
      glance: {
        id: "at-a-glance",
        title: "LM Studio et la sécurité en un coup d'œil",
        columns: ["Question", "Réponse"],
        rows: [
          { Question: "Mes conversations sont-elles envoyées quelque part ?", Réponse: "Pas pour les modèles locaux, selon la politique" },
          { Question: "Y a-t-il de la télémétrie ?", Réponse: "Non selon la politique ; mises à jour : version, OS, IP" },
          { Question: "Est-il open source ?", Réponse: "CLI et SDK oui (MIT) ; application de bureau non" },
          { Question: "Failles de sécurité connues ?", Réponse: "Six en 2026, toutes corrigées dès la 0.4.22+1" },
          { Question: "Dans la liste CISA des failles exploitées ?", Réponse: "Non (flux daté du 23 décembre 2026)" },
          { Question: "Que faire ?", Réponse: "Mettre à jour, garder le serveur local, exiger un jeton" }
        ],
        note: "D'après la documentation et les avis publics lus le 28 décembre 2026 ; PromptQuorum n'a pas testé LM Studio.",
        itemHeadings: true
      },
      data: {
        id: "data",
        title: "Ce qui reste sur votre ordinateur et ce qui en sort",
        content: [
          "**La politique de confidentialité indique : « aucun de vos messages, historiques de conversation et documents n'est jamais transmis depuis votre système ».** Elle précise aussi que l'application n'inclut ni télémétrie ni suivi propre à l'utilisateur. La [politique](https://lmstudio.ai/app-privacy) a été mise à jour le 19 octobre 2026.",
          "Du trafic quitte tout de même votre ordinateur, selon la politique et le [guide hors ligne](https://lmstudio.ai/docs/app/offline) :"
        ],
        items: [
          "**Les vérifications de mise à jour** envoient la version et le build de l'application ainsi que le système d'exploitation ; le fournisseur du CDN voit votre adresse IP.",
          "**La recherche et le téléchargement de modèles** passent par la recherche intégrée, adossée à Hugging Face ; selon la politique, les requêtes de recherche sont anonymisées.",
          "**Les services cloud** sont payants et facultatifs (opt-in) ; selon la politique, le contenu est traité de façon transitoire et n'est pas conservé après la requête.",
          "**LM Link** relie vos propres appareils ; la [documentation de LM Link](https://lmstudio.ai/docs/lmlink) indique que le trafic est chiffré de bout en bout via Tailscale.",
          "**Les comptes et le hub de modèles** relèvent d'une [politique de confidentialité du Hub](https://lmstudio.ai/hub-privacy) distincte, en vigueur depuis le 28 mars 2025, qui couvre les données de compte et les contenus que vous publiez ; les plugins ne sont couverts par aucun des deux textes que nous avons lus.",
          "**Bionic** est une application d'agent distincte, et non LM Studio. L'[article de lancement](https://lmstudio.ai/blog/introducing-lm-studio-bionic) indique que les modèles cloud tournent sur LM Studio Secure Cloud sans aucune conservation des données ; nous n'avons pas trouvé de politique de confidentialité propre à Bionic."
        ],
        note: "La documentation indique que LM Studio peut fonctionner entièrement hors ligne une fois les fichiers de modèle présents ; le chat, le chat avec documents et le serveur local fonctionnent hors ligne."
      },
      openSource: {
        id: "open-source",
        title: "LM Studio est-il open source ?",
        content: [
          "**Seulement en partie.** L'outil en ligne de commande [lms](https://github.com/lmstudio-ai/lms), le [SDK JavaScript](https://github.com/lmstudio-ai/lmstudio-js), le [SDK Python](https://github.com/lmstudio-ai/lmstudio-python) et [mlx-engine](https://github.com/lmstudio-ai/mlx-engine) sont sous licence MIT sur GitHub. L'application de bureau n'a pas de dépôt de code source public, et ses [conditions d'utilisation](https://lmstudio.ai/app-terms) sont propriétaires.",
          "Personne en dehors de l'entreprise ne peut donc lire le code de l'application pour vérifier ce que promet la politique de confidentialité. La politique est une déclaration sur laquelle vous vous appuyez, pas quelque chose que vous pouvez vérifier à partir du code source."
        ]
      },
      flaws: {
        id: "flaws",
        title: "Failles de sécurité connues en 2026",
        content: [
          "**Six failles ont été publiées en 2026 ; toutes sont corrigées dans les versions actuelles.** Cinq proviennent du concours Pwn2Own via la Zero Day Initiative (ZDI), une de Pillar Security. Ce tableau indique ce que chaque faille permet, pas comment.",
          "Aucune des six ne figure dans le [catalogue CISA des vulnérabilités exploitées connues](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) (flux daté du 23 décembre 2026), et nous n'avons trouvé aucun signalement d'attaques actives."
        ],
        columns: ["CVE (score)", "Ce que la faille permet", "Condition", "Corrigée dans"],
        rows: [
          { "CVE (score)": "CVE-2026-119979 (8.8)", "Ce que la faille permet": "Du code s'exécute au lancement suivant", Condition: "Vous téléchargez un modèle spécialement conçu", "Corrigée dans": "0.4.22+1" },
          { "CVE (score)": "CVE-2026-133995 (9.8)", "Ce que la faille permet": "Exécution de code via un schéma d'outil MCP", Condition: "Serveur accessible via le réseau*", "Corrigée dans": "0.4.16" },
          { "CVE (score)": "CVE-2026-133994 (9.1)", "Ce que la faille permet": "Fichiers créés hors du bac à sable des plugins", Condition: "Exige des privilèges élevés", "Corrigée dans": "0.4.16" },
          { "CVE (score)": "CVE-2026-133992 (8.1)", "Ce que la faille permet": "Contournement de l'authentification", Condition: "Complexité d'attaque élevée", "Corrigée dans": "0.4.16" },
          { "CVE (score)": "CVE-2026-133989 (6.8)", "Ce que la faille permet": "Divulgation d'informations (SSRF)", Condition: "Complexité d'attaque élevée", "Corrigée dans": "0.4.16" },
          { "CVE (score)": "CVE-2026-133991 (5.9)", "Ce que la faille permet": "Divulgation d'informations", Condition: "Complexité d'attaque élevée", "Corrigée dans": "0.4.16" }
        ],
        note: "*Seule l'[analyse de hol.org](https://hol.org/blog/lm-studio-mcp-rce) indique que cette faille exige « Serve on Local Network » ; la ZDI ne le précise pas. Les fiches CVE ne désignent que la version 0.4.12 comme affectée ; la correction en 0.4.16 provient de la [ZDI](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/). Les pages de détail du NVD n'étaient pas lisibles ; les scores proviennent donc de la ZDI, de VulnCheck et du miroir OpenCVE.",
        itemHeadings: true
      },
      flawsNotes: {
        id: "flaws-notes",
        title: "Ce que l'éditeur a dit des correctifs",
        content: [
          "**Nous n'avons trouvé aucun avis de sécurité de l'éditeur.** Le [journal des modifications de la 0.4.16](https://lmstudio.ai/changelog/lmstudio-v0.4.16) indique seulement « Security hardening » (renforcement de la sécurité), et celui de la 0.4.22 ne contient aucune entrée de sécurité. L'[analyse de Vanta](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio) indique que la faille liée au téléchargement de modèles a été signalée le 26 août 2026 et corrigée en deux jours.",
          "Toute version à partir de la 0.4.22+1 contient les six correctifs. Mettez à jour depuis l'application ou depuis la [page de téléchargement officielle](https://lmstudio.ai/download)."
        ]
      },
      settings: {
        id: "settings",
        title: "Réglages à vérifier",
        content: ["**L'essentiel du risque se situe dans le serveur local ; vérifiez donc ces réglages en premier.** Les noms ci-dessous correspondent à la [documentation des réglages du serveur](https://lmstudio.ai/docs/developer/core/server/settings) au 28 décembre 2026."],
        items: [
          "**Mise à jour.** Installez la version actuelle avant toute chose.",
          "**Serve on Local Network (Servir sur le réseau local).** Laissez-le désactivé, sauf si un autre appareil doit accéder au serveur ; une fois activé, LM Studio écoute sur une adresse autre que localhost, selon sa [documentation réseau](https://lmstudio.ai/docs/developer/core/server/serve-on-network).",
          "**Require Authentication (Exiger l'authentification).** Activez-le et créez un jeton d'API sous Manage Tokens (Gérer les jetons) si le serveur est joignable depuis d'autres appareils ; la [documentation sur l'authentification](https://lmstudio.ai/docs/developer/core/authentication) décrit des jetons Bearer (à partir de la version 0.4.0).",
          "**Allow per-request MCPs (Autoriser les MCP par requête) et Allow calling servers from mcp.json (Autoriser l'appel de serveurs depuis mcp.json).** Laissez désactivé ce que vous n'utilisez pas. La [documentation MCP](https://lmstudio.ai/docs/app/mcp) avertit que des serveurs MCP non fiables peuvent exécuter du code, lire des fichiers locaux et utiliser votre réseau.",
          "**Plugins.** Supprimez tout plugin dont vous ne connaissez pas l'auteur.",
          "**Modèles.** Ne téléchargez que chez des éditeurs de confiance."
        ]
      },
      download: {
        id: "download",
        title: "Le téléchargement de LM Studio est-il sûr ?",
        content: [
          "**Oui, si vous passez par le domaine officiel.** Les installateurs se trouvent sur [lmstudio.ai/download](https://lmstudio.ai/download) ; n'utilisez ni sites miroirs ni liens issus de publicités ou de messages de forum.",
          "Nous n'avons trouvé, dans les pages de l'éditeur que nous avons lues, aucune déclaration sur la signature de code ou la notarisation, ni aucun avertissement sur de faux sites de téléchargement. Avant d'installer, regardez ce que votre système d'exploitation indique sur l'éditeur du fichier et comparez la version avec la page de téléchargement."
        ]
      },
      work: {
        id: "work",
        title: "Utiliser LM Studio au travail",
        content: [
          "**Les conditions actuelles de l'application de bureau autorisent l'usage professionnel.** Les [conditions d'utilisation](https://lmstudio.ai/app-terms) (version datée du 23 août 2026) accordent une licence « uniquement à des fins personnelles et/ou professionnelles internes » et interdisent de vendre l'application, de la sous-licencier ou de la proposer comme service.",
          "Les règles de votre employeur sur l'installation de logiciels et le traitement des données restent applicables. Ceci n'est pas un avis juridique."
        ]
      },
      alternatives: {
        id: "alternatives",
        title: "Alternatives open source",
        content: ["**Si vous voulez un code que vous pouvez inspecter, ces projets publient le leur.** Les licences proviennent de chaque dépôt officiel, lues le 28 décembre 2026."],
        columns: ["Application", "Licence", "Remarque"],
        rows: [
          { Application: "[Jan](/fr/power-local-llm/jan-review)", Licence: "Apache 2.0", Remarque: "Application de chat de bureau" },
          { Application: "[Ollama](/fr/power-local-llm/ollama-review)", Licence: "MIT", Remarque: "Le serveur écoute sur 127.0.0.1 par défaut" },
          { Application: "[llama.cpp](/fr/power-local-llm/llama-cpp-explained)", Licence: "MIT", Remarque: "Moteur avec un mode serveur" },
          { Application: "[GPT4All](/fr/power-local-llm/gpt4all-review)", Licence: "MIT", Remarque: "Dernière version vue : juillet 2024" },
          { Application: "[Open WebUI](https://github.com/open-webui/open-webui)", Licence: "Personnalisée, conserve la marque", Remarque: "Interface web pour serveurs locaux" }
        ],
        itemHeadings: true
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "LM Studio est-il un virus ?",
            a: "Rien de ce que nous avons lu ne le laisse penser. Le risque vient d'un faux site de téléchargement : n'utilisez que lmstudio.ai."
          },
          {
            q: "LM Studio fonctionne-t-il hors ligne ?",
            a: "Oui. La documentation indique qu'il peut fonctionner entièrement hors ligne une fois les fichiers de modèle présents, mais la recherche, les téléchargements et les vérifications de mise à jour exigent Internet."
          },
          {
            q: "LM Studio Bionic est-il sûr ?",
            a: "Bionic est une application distincte. Son article de lancement indique que les modèles cloud ne conservent aucune donnée et ne s'entraînent jamais dessus, mais c'est une affirmation de l'éditeur et nous n'avons pas trouvé de politique de confidentialité propre à Bionic. Les modèles locaux restent sur votre appareil."
          },
          {
            q: "LM Studio est-il plus sûr qu'Ollama ?",
            a: "La documentation seule ne permet pas de trancher. Ollama est sous licence MIT et sa [FAQ](https://docs.ollama.com/faq) indique qu'il écoute par défaut sur 127.0.0.1, port 11434 ; l'application de bureau LM Studio est à code fermé. Nous n'avons pas examiné ici l'historique de sécurité d'Ollama."
          },
          {
            q: "Dois-je arrêter d'utiliser LM Studio ?",
            a: "Pas si vous utilisez une version à jour avec le serveur fermé. Ne restez sur une ancienne version que si elle n'accède jamais à un réseau ni à des modèles non fiables, ce qui est difficile à garantir."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Politique de confidentialité de l'application de bureau LM Studio](https://lmstudio.ai/app-privacy), mise à jour le 19 octobre 2026, [politique de confidentialité du Hub](https://lmstudio.ai/hub-privacy) et [conditions de l'application de bureau](https://lmstudio.ai/app-terms), version du 23 août 2026.",
          "Documentation de LM Studio : [utilisation hors ligne](https://lmstudio.ai/docs/app/offline), [réglages du serveur](https://lmstudio.ai/docs/developer/core/server/settings), [authentification](https://lmstudio.ai/docs/developer/core/authentication), [MCP](https://lmstudio.ai/docs/app/mcp).",
          "[LM Studio sur GitHub](https://github.com/lmstudio-ai), licences lues le 28 décembre 2026.",
          "Avis de la Zero Day Initiative [ZDI-26-1117 à ZDI-26-1121](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/), publiés le 24 novembre 2026.",
          "[Avis VulnCheck pour CVE-2026-119979](https://www.vulncheck.com/advisories/lm-studio-before-0.4.22-1-path-traversal-via-model-downloader) et [analyse de Vanta](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio).",
          "[Analyse de hol.org sur la faille MCP](https://hol.org/blog/lm-studio-mcp-rce).",
          "[Flux CISA des vulnérabilités exploitées connues](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), daté du 23 décembre 2026.",
          "[FAQ d'Ollama](https://docs.ollama.com/faq) et [politique de confidentialité d'Ollama](https://ollama.com/privacy)."
        ]
      },
      related: {
        id: "related",
        title: "Pour aller plus loin",
        items: [
          "[Liste de contrôle sécurité et confidentialité des LLM locaux](/fr/local-llms/local-llm-security-privacy-checklist) pour les protections générales.",
          "[Test de LM Studio](/fr/power-local-llm/lm-studio-review) pour les fonctions et l'installation.",
          "[Installateurs en un clic comparés](/fr/local-llms/local-llm-one-click-installers) pour des installations locales simples.",
          "[Ollama ou LM Studio](/fr/prompt-bites/ollama-vs-lm-studio) en bref."
        ]
      }
    }
  },
  es: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-28",
    next_refresh_due: "2027-03-28",
    theme: "Getting Started",
    title: "¿Es seguro LM Studio? Privacidad, fallos de seguridad y ajustes (2026)",
    seoTitle: "¿Es seguro LM Studio? Privacidad, fallos y ajustes 2026",
    metaDescription: "LM Studio guarda tus chats locales en tu equipo, pero las versiones antiguas tienen fallos graves. Qué datos envía, qué actualizar y qué ajustes revisar.",
    intro: "LM Studio es una aplicación de escritorio que ejecuta modelos de IA en tu propio equipo. Esta página responde si es seguro instalarla y mantenerla: qué dice la política de privacidad del fabricante que sale de tu máquina, qué fallos de seguridad se notificaron en 2026 y qué ajustes conviene revisar. Se basa en la documentación del fabricante, avisos públicos y el catálogo de CISA, leídos el 28 de diciembre de 2026. PromptQuorum no ha probado LM Studio para esta página.",
    readTime: "8 min de lectura",
    educationalLevel: "Beginner",
    primaryTerm: "Is LM Studio safe",
    targetKeywords: ["es seguro lm studio", "lm studio privacidad", "lm studio seguridad", "lm studio vulnerabilidad", "lm studio telemetría", "lm studio código abierto", "es seguro lm studio bionic"],
    leadAnswerBlock: "**Con modelos locales, la política de privacidad de LM Studio dice que tus chats y documentos se quedan en tu dispositivo. Es razonablemente seguro solo si usas una versión actual y no expones su servidor local.**",
    toc: [
      { label: "Puntos clave", anchor: "#tldr" },
      { label: "La seguridad de LM Studio de un vistazo", anchor: "#at-a-glance" },
      { label: "Qué se queda en tu equipo y qué sale", anchor: "#data" },
      { label: "¿LM Studio es de código abierto?", anchor: "#open-source" },
      { label: "Fallos de seguridad conocidos en 2026", anchor: "#flaws" },
      { label: "Ajustes que revisar", anchor: "#settings" },
      { label: "¿Es seguro descargar LM Studio?", anchor: "#download" },
      { label: "Usar LM Studio en el trabajo", anchor: "#work" },
      { label: "Alternativas de código abierto", anchor: "#alternatives" },
      { label: "Preguntas frecuentes", anchor: "#faq" },
      { label: "Fuentes", anchor: "#sources" },
      { label: "Lecturas relacionadas", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Puntos clave",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "LM Studio afirma que no envía chats ni documentos fuera de tu dispositivo, pero sus fallos de seguridad de 2026 hacen necesario actualizar y mantener el servidor cerrado."
          },
          {
            type: "plain-terms",
            text: "Piensa en él como un programa que ejecuta un pequeño servidor web en tu equipo; ese servidor y los modelos que descargas son las partes que hay que proteger."
          }
        ],
        items: [
          "**Privacidad:** la [política de privacidad](https://lmstudio.ai/app-privacy), actualizada por última vez el 19 de octubre de 2026, dice que la aplicación no tiene telemetría y no envía mensajes ni documentos.",
          "**Fallos:** seis fallos de 2026 están corregidos en la 0.4.16 o la 0.4.22+1; ninguno aparece en la lista de vulnerabilidades explotadas de CISA a 23 de diciembre de 2026.",
          "**Actualización:** la página de descarga muestra la 0.4.32 (build 3) el día en que la leímos.",
          "**Servidor:** mantenlo en localhost y activa la autenticación si otros dispositivos deben acceder a él."
        ]
      },
      glance: {
        id: "at-a-glance",
        title: "La seguridad de LM Studio de un vistazo",
        columns: ["Pregunta", "Respuesta"],
        rows: [
          { Pregunta: "¿Se envían mis chats a algún sitio?", Respuesta: "Con modelos locales no, según la política" },
          { Pregunta: "¿Tiene telemetría?", Respuesta: "La política dice que no; las comprobaciones de actualización envían versión, SO e IP" },
          { Pregunta: "¿Es de código abierto?", Respuesta: "CLI y SDK sí (MIT); la app de escritorio no" },
          { Pregunta: "¿Fallos de seguridad conocidos?", Respuesta: "Seis en 2026, todos corregidos en la 0.4.22+1" },
          { Pregunta: "¿Está en la lista de explotadas de CISA?", Respuesta: "No (feed del 23 de diciembre de 2026)" },
          { Pregunta: "¿Qué debo hacer?", Respuesta: "Actualizar, mantener el servidor local, exigir token" }
        ],
        note: "Basado en documentación y avisos públicos leídos el 28 de diciembre de 2026; PromptQuorum no probó LM Studio.",
        itemHeadings: true
      },
      data: {
        id: "data",
        title: "Qué se queda en tu equipo y qué sale",
        content: [
          "**La política de privacidad dice: «ninguno de tus mensajes, historiales de chat y documentos se transmite jamás desde tu sistema».** También dice que la aplicación no incluye telemetría ni seguimiento específico de usuarios. La [política](https://lmstudio.ai/app-privacy) se actualizó por última vez el 19 de octubre de 2026.",
          "Aun así, algo de tráfico sale de tu equipo, según la política y la [guía sin conexión](https://lmstudio.ai/docs/app/offline):"
        ],
        items: [
          "**Las comprobaciones de actualización** envían la versión y el build de la app y el sistema operativo; el proveedor de la CDN ve tu dirección IP.",
          "**La búsqueda y descarga de modelos** pasan por el buscador integrado, basado en Hugging Face; la política dice que las consultas de búsqueda se anonimizan.",
          "**Los servicios en la nube** son de pago y opcionales; la política dice que el contenido se procesa de forma transitoria y no se almacena tras la solicitud.",
          "**LM Link** conecta tus propios dispositivos; la [documentación de LM Link](https://lmstudio.ai/docs/lmlink) dice que el tráfico va cifrado de extremo a extremo a través de Tailscale.",
          "**Las cuentas y el hub de modelos** tienen una [Política de privacidad del Hub](https://lmstudio.ai/hub-privacy) aparte, en vigor desde el 28 de marzo de 2025, que cubre los datos de la cuenta y el contenido que publicas; los plugins no están cubiertos por ninguno de los dos textos que leímos.",
          "**Bionic** es una aplicación de agentes aparte, no LM Studio. La [entrada de lanzamiento](https://lmstudio.ai/blog/introducing-lm-studio-bionic) dice que los modelos en la nube se ejecutan en LM Studio Secure Cloud sin retención de datos; no encontramos una política de privacidad propia de Bionic."
        ],
        note: "La documentación dice que LM Studio puede funcionar totalmente sin conexión una vez que tienes los archivos del modelo; el chat, el chat con documentos y el servidor local funcionan sin conexión."
      },
      openSource: {
        id: "open-source",
        title: "¿LM Studio es de código abierto?",
        content: [
          "**Solo en parte.** La herramienta de línea de comandos [lms](https://github.com/lmstudio-ai/lms), el [SDK de JavaScript](https://github.com/lmstudio-ai/lmstudio-js), el [SDK de Python](https://github.com/lmstudio-ai/lmstudio-python) y [mlx-engine](https://github.com/lmstudio-ai/mlx-engine) tienen licencia MIT en GitHub. La aplicación de escritorio no tiene repositorio de código público y sus [términos](https://lmstudio.ai/app-terms) son propietarios.",
          "Eso significa que nadie fuera de la empresa puede leer el código de la app para confirmar lo que promete la política de privacidad. La política es una declaración en la que confiar, no algo que puedas verificar en el código fuente."
        ]
      },
      flaws: {
        id: "flaws",
        title: "Fallos de seguridad conocidos en 2026",
        content: [
          "**En 2026 se publicaron seis fallos; todos están corregidos en las versiones actuales.** Cinco llegaron del concurso Pwn2Own a través de la Zero Day Initiative (ZDI) y uno de Pillar Security. Esta tabla indica qué permite cada uno, no cómo.",
          "Ninguno de los seis figura en el [catálogo de vulnerabilidades explotadas conocidas de CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) (feed del 23 de diciembre de 2026) y no encontramos ningún informe de ataques activos."
        ],
        columns: ["CVE (puntuación)", "Qué permite", "Condición", "Corregido en"],
        rows: [
          { "CVE (puntuación)": "CVE-2026-119979 (8.8)", "Qué permite": "Ejecuta código en el siguiente arranque", "Condición": "Descargas un modelo manipulado", "Corregido en": "0.4.22+1" },
          { "CVE (puntuación)": "CVE-2026-133995 (9.8)", "Qué permite": "Ejecución de código mediante el esquema de una herramienta MCP", "Condición": "Servidor accesible por red*", "Corregido en": "0.4.16" },
          { "CVE (puntuación)": "CVE-2026-133994 (9.1)", "Qué permite": "Crea archivos fuera del sandbox de plugins", "Condición": "Requiere privilegios altos", "Corregido en": "0.4.16" },
          { "CVE (puntuación)": "CVE-2026-133992 (8.1)", "Qué permite": "Omisión de autenticación", "Condición": "Complejidad de ataque alta", "Corregido en": "0.4.16" },
          { "CVE (puntuación)": "CVE-2026-133989 (6.8)", "Qué permite": "Divulgación de información (SSRF)", "Condición": "Complejidad de ataque alta", "Corregido en": "0.4.16" },
          { "CVE (puntuación)": "CVE-2026-133991 (5.9)", "Qué permite": "Divulgación de información", "Condición": "Complejidad de ataque alta", "Corregido en": "0.4.16" }
        ],
        note: "*Solo el [análisis de hol.org](https://hol.org/blog/lm-studio-mcp-rce) dice que este requiere «Serve on Local Network» (Servir en la red local); ZDI no lo indica. Los registros CVE nombran solo la 0.4.12 como afectada; la corrección en la 0.4.16 viene de [ZDI](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/). Las páginas de detalle de NVD no se pudieron leer, así que las puntuaciones proceden de ZDI, VulnCheck y el espejo de OpenCVE.",
        itemHeadings: true
      },
      flawsNotes: {
        id: "flaws-notes",
        title: "Qué dijo el fabricante sobre las correcciones",
        content: [
          "**No encontramos ningún aviso de seguridad del fabricante.** El [changelog de la 0.4.16](https://lmstudio.ai/changelog/lmstudio-v0.4.16) dice solo «Security hardening», y el de la 0.4.22 no tiene ninguna entrada de seguridad. El [análisis de Vanta](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio) dice que el fallo de la descarga de modelos se notificó el 26 de agosto de 2026 y se corrigió en dos días.",
          "Cualquier versión a partir de la 0.4.22+1 contiene las seis correcciones. Actualiza desde la app o desde la [página de descarga oficial](https://lmstudio.ai/download)."
        ]
      },
      settings: {
        id: "settings",
        title: "Ajustes que revisar",
        content: ["**La mayor parte del riesgo está en el servidor local, así que revisa esto primero.** Los nombres siguientes coinciden con la [documentación de ajustes del servidor](https://lmstudio.ai/docs/developer/core/server/settings) a 28 de diciembre de 2026."],
        items: [
          "**Actualiza.** Instala la versión actual antes que nada.",
          "**Serve on Local Network.** Déjalo desactivado salvo que otro dispositivo deba acceder al servidor; cuando está activado, LM Studio se enlaza a una dirección que no es localhost, según su [documentación de red](https://lmstudio.ai/docs/developer/core/server/serve-on-network).",
          "**Require Authentication (Requerir autenticación).** Actívalo y crea un token de API en Manage Tokens (Gestionar tokens) si otros dispositivos pueden acceder al servidor; la [documentación de autenticación](https://lmstudio.ai/docs/developer/core/authentication) describe tokens Bearer (0.4.0 y posteriores).",
          "**Allow per-request MCPs (Permitir MCP por solicitud) y Allow calling servers from mcp.json (Permitir llamar a servidores desde mcp.json).** Deja desactivado lo que no uses. La [documentación de MCP](https://lmstudio.ai/docs/app/mcp) advierte de que los servidores MCP no confiables pueden ejecutar código, leer archivos locales y usar tu red.",
          "**Plugins.** Elimina cualquier plugin cuyo autor no conozcas.",
          "**Modelos.** Descarga solo de publicadores en los que confíes."
        ]
      },
      download: {
        id: "download",
        title: "¿Es seguro descargar LM Studio?",
        content: [
          "**Sí, si usas el dominio oficial.** Los instaladores están en [lmstudio.ai/download](https://lmstudio.ai/download); no uses sitios espejo ni enlaces de anuncios o de publicaciones en foros.",
          "No encontramos ninguna declaración sobre firma de código o notarización en las páginas del fabricante que leímos, ni ningún aviso sobre sitios de descarga falsos. Antes de instalar, comprueba qué publicador indica tu sistema operativo para el archivo y compara la versión con la de la página de descarga."
        ]
      },
      work: {
        id: "work",
        title: "Usar LM Studio en el trabajo",
        content: [
          "**Los términos actuales de la aplicación de escritorio permiten el uso empresarial.** Los [términos de servicio](https://lmstudio.ai/app-terms) (versión del 23 de agosto de 2026) conceden una licencia «solely for Your personal and / or internal business purposes» (únicamente para tus fines personales o de negocio interno) y prohíben vender, sublicenciar u ofrecer la app como servicio.",
          "Las normas de tu empresa sobre instalación de software y tratamiento de datos siguen aplicándose. Esto no es asesoramiento jurídico."
        ]
      },
      alternatives: {
        id: "alternatives",
        title: "Alternativas de código abierto",
        content: ["**Si quieres código que puedas inspeccionar, estos proyectos publican el suyo.** Las licencias proceden de cada repositorio oficial, leídas el 28 de diciembre de 2026."],
        columns: ["App", "Licencia", "Nota"],
        rows: [
          { App: "[Jan](/es/power-local-llm/jan-review)", Licencia: "Apache 2.0", Nota: "App de chat de escritorio" },
          { App: "[Ollama](/es/power-local-llm/ollama-review)", Licencia: "MIT", Nota: "El servidor se enlaza a 127.0.0.1 por defecto" },
          { App: "[llama.cpp](/es/power-local-llm/llama-cpp-explained)", Licencia: "MIT", Nota: "Motor con modo servidor" },
          { App: "[GPT4All](/es/power-local-llm/gpt4all-review)", Licencia: "MIT", Nota: "Última versión vista: julio de 2024" },
          { App: "[Open WebUI](https://github.com/open-webui/open-webui)", Licencia: "Personalizada, mantiene la marca", Nota: "Interfaz web para servidores locales" }
        ],
        itemHeadings: true
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿LM Studio es un virus?",
            a: "Nada de lo que leímos lo sugiere. El riesgo es un sitio de descarga falso, así que usa solo lmstudio.ai."
          },
          {
            q: "¿LM Studio funciona sin conexión?",
            a: "Sí. La documentación dice que puede funcionar totalmente sin conexión una vez que tienes los archivos del modelo, pero la búsqueda, las descargas y las comprobaciones de actualización necesitan internet."
          },
          {
            q: "¿Es seguro LM Studio Bionic?",
            a: "Bionic es una app aparte. Su entrada de lanzamiento dice que los modelos en la nube no conservan datos y nunca entrenan con ellos, pero es una afirmación del fabricante y no encontramos una política de privacidad propia de Bionic. Los modelos locales se quedan en tu dispositivo."
          },
          {
            q: "¿LM Studio es más seguro que Ollama?",
            a: "La documentación por sí sola no lo resuelve. Ollama tiene licencia MIT y su [FAQ](https://docs.ollama.com/faq) dice que se enlaza por defecto a 127.0.0.1, puerto 11434; la app de escritorio de LM Studio es de código cerrado. En esta página no revisamos el historial de seguridad propio de Ollama."
          },
          {
            q: "¿Debería dejar de usar LM Studio?",
            a: "No, si estás en una versión actual con el servidor cerrado. Quédate en una versión antigua solo si nunca toca una red ni modelos no confiables, algo difícil de garantizar."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Política de privacidad de la aplicación de escritorio de LM Studio](https://lmstudio.ai/app-privacy), actualizada el 19 de octubre de 2026, [política de privacidad del Hub](https://lmstudio.ai/hub-privacy) y [términos de la aplicación de escritorio](https://lmstudio.ai/app-terms), versión del 23 de agosto de 2026.",
          "Documentación de LM Studio: [uso sin conexión](https://lmstudio.ai/docs/app/offline), [ajustes del servidor](https://lmstudio.ai/docs/developer/core/server/settings), [autenticación](https://lmstudio.ai/docs/developer/core/authentication), [MCP](https://lmstudio.ai/docs/app/mcp).",
          "[LM Studio en GitHub](https://github.com/lmstudio-ai), licencias leídas el 28 de diciembre de 2026.",
          "Avisos de la Zero Day Initiative [ZDI-26-1117 a ZDI-26-1121](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/), publicados el 24 de noviembre de 2026.",
          "[Aviso de VulnCheck sobre CVE-2026-119979](https://www.vulncheck.com/advisories/lm-studio-before-0.4.22-1-path-traversal-via-model-downloader) y [análisis de Vanta](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio).",
          "[Análisis de hol.org sobre el fallo de MCP](https://hol.org/blog/lm-studio-mcp-rce).",
          "[Feed de vulnerabilidades explotadas conocidas de CISA](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), del 23 de diciembre de 2026.",
          "[FAQ de Ollama](https://docs.ollama.com/faq) y [política de privacidad de Ollama](https://ollama.com/privacy)."
        ]
      },
      related: {
        id: "related",
        title: "Lecturas relacionadas",
        items: [
          "[Lista de seguridad y privacidad para LLM locales](/es/local-llms/local-llm-security-privacy-checklist) con medidas generales.",
          "[Reseña de LM Studio](/es/power-local-llm/lm-studio-review) para funciones y configuración.",
          "[Instaladores de un clic comparados](/es/local-llms/local-llm-one-click-installers) para configuraciones locales fáciles.",
          "[Ollama vs LM Studio](/es/prompt-bites/ollama-vs-lm-studio) en breve."
        ]
      }
    }
  },
  pt: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-28",
    next_refresh_due: "2027-03-28",
    theme: "Getting Started",
    title: "O LM Studio é seguro? Privacidade, falhas e configurações (2026)",
    seoTitle: "O LM Studio é seguro? Privacidade, falhas e ajustes",
    metaDescription: "O LM Studio mantém seus chats locais no computador, mas versões antigas têm falhas graves de segurança. O que é enviado, o que atualizar e o que revisar.",
    intro: "O LM Studio é um aplicativo de desktop que roda modelos de IA no seu próprio computador. Esta página responde se vale a pena instalá-lo e mantê-lo: o que a política de privacidade do fabricante diz que sai da sua máquina, quais falhas de segurança foram reportadas em 2026 e quais configurações revisar. Ela se baseia na documentação do fabricante, em alertas públicos e no catálogo da CISA, lidos em 28 de dezembro de 2026. A PromptQuorum não testou o LM Studio para esta página.",
    readTime: "8 min de leitura",
    educationalLevel: "Beginner",
    primaryTerm: "Is LM Studio safe",
    targetKeywords: ["o lm studio é seguro", "lm studio privacidade", "lm studio segurança", "lm studio vulnerabilidade", "lm studio telemetria", "lm studio código aberto", "lm studio bionic é seguro"],
    leadAnswerBlock: "**Para modelos locais, a política de privacidade do LM Studio diz que seus chats e documentos ficam no seu dispositivo. Ele é razoavelmente seguro apenas se você usar uma versão atual e não expor o servidor local.**",
    toc: [
      { label: "Pontos principais", anchor: "#tldr" },
      { label: "Segurança do LM Studio em resumo", anchor: "#at-a-glance" },
      { label: "O que fica no seu computador e o que sai", anchor: "#data" },
      { label: "O LM Studio é de código aberto?", anchor: "#open-source" },
      { label: "Falhas de segurança conhecidas em 2026", anchor: "#flaws" },
      { label: "Configurações a revisar", anchor: "#settings" },
      { label: "Baixar o LM Studio é seguro?", anchor: "#download" },
      { label: "Usar o LM Studio no trabalho", anchor: "#work" },
      { label: "Alternativas de código aberto", anchor: "#alternatives" },
      { label: "Perguntas frequentes", anchor: "#faq" },
      { label: "Fontes", anchor: "#sources" },
      { label: "Leitura relacionada", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "Pontos principais",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "O LM Studio diz que não envia chats nem documentos para fora do seu dispositivo, mas as falhas de segurança de 2026 tornam necessário atualizar e manter o servidor fechado."
          },
          {
            type: "plain-terms",
            text: "Pense nele como um programa que roda um pequeno servidor web no seu computador; esse servidor e os modelos que você baixa são as partes a proteger."
          }
        ],
        items: [
          "**Privacidade:** a [política de privacidade](https://lmstudio.ai/app-privacy), atualizada em 19 de outubro de 2026, diz que o app não tem telemetria e não envia mensagens nem documentos.",
          "**Falhas:** seis falhas de 2026 foram corrigidas na 0.4.16 ou na 0.4.22+1; nenhuma consta na lista de vulnerabilidades exploradas da CISA em 23 de dezembro de 2026.",
          "**Atualização:** a página de download lista a 0.4.32 (build 3) no dia em que a lemos.",
          "**Servidor:** mantenha-o em localhost e ative a autenticação se outros dispositivos precisarem acessá-lo."
        ]
      },
      glance: {
        id: "at-a-glance",
        title: "Segurança do LM Studio em resumo",
        columns: ["Pergunta", "Resposta"],
        rows: [
          { Pergunta: "Meus chats são enviados a algum lugar?", Resposta: "Não, com modelos locais, diz a política" },
          { Pergunta: "Tem telemetria?", Resposta: "A política diz que não; checagem de update envia versão, SO, IP" },
          { Pergunta: "É de código aberto?", Resposta: "CLI e SDKs sim (MIT); app de desktop não" },
          { Pergunta: "Falhas de segurança conhecidas?", Resposta: "Seis em 2026, todas corrigidas até a 0.4.22+1" },
          { Pergunta: "Está na lista de exploradas da CISA?", Resposta: "Não (feed de 23 de dezembro de 2026)" },
          { Pergunta: "O que devo fazer?", Resposta: "Atualizar, manter o servidor local, exigir token" }
        ],
        note: "Com base em documentação e alertas públicos lidos em 28 de dezembro de 2026; a PromptQuorum não testou o LM Studio.",
        itemHeadings: true
      },
      data: {
        id: "data",
        title: "O que fica no seu computador e o que sai",
        content: [
          "**A política de privacidade diz que \"nenhuma das suas mensagens, históricos de chat e documentos é transmitida do seu sistema\" (tradução nossa).** Ela também diz que o aplicativo não inclui telemetria nem rastreamento por usuário. A [política](https://lmstudio.ai/app-privacy) foi atualizada pela última vez em 19 de outubro de 2026.",
          "Ainda assim, algum tráfego sai do seu computador, segundo a política e o [guia offline](https://lmstudio.ai/docs/app/offline):"
        ],
        items: [
          "**Checagens de atualização** enviam a versão e o build do app e o sistema operacional; o provedor de CDN vê seu endereço IP.",
          "**Busca e download de modelos** passam pela busca do app, apoiada no Hugging Face; a política diz que as consultas de busca são anonimizadas.",
          "**Serviços em nuvem** são pagos e opcionais; a política diz que o conteúdo é processado de forma transitória e não é armazenado após a requisição.",
          "**LM Link** conecta seus próprios dispositivos; a [documentação do LM Link](https://lmstudio.ai/docs/lmlink) diz que o tráfego é criptografado de ponta a ponta via Tailscale.",
          "**Contas e o hub de modelos** têm uma [Política de Privacidade do Hub](https://lmstudio.ai/hub-privacy) separada, em vigor desde 28 de março de 2025, que cobre dados da conta e o conteúdo que você publica; os plugins não são cobertos por nenhum dos dois textos que lemos.",
          "**Bionic** é um app de agente separado, não o LM Studio. O [post de lançamento](https://lmstudio.ai/blog/introducing-lm-studio-bionic) diz que os modelos em nuvem rodam no LM Studio Secure Cloud sem retenção de dados; não encontramos uma política de privacidade própria do Bionic."
        ],
        note: "A documentação diz que o LM Studio pode funcionar totalmente offline depois que você tem os arquivos de modelo; o chat, o chat com documentos e o servidor local funcionam offline."
      },
      openSource: {
        id: "open-source",
        title: "O LM Studio é de código aberto?",
        content: [
          "**Só em parte.** A ferramenta de linha de comando [lms](https://github.com/lmstudio-ai/lms), o [SDK JavaScript](https://github.com/lmstudio-ai/lmstudio-js), o [SDK Python](https://github.com/lmstudio-ai/lmstudio-python) e o [mlx-engine](https://github.com/lmstudio-ai/mlx-engine) têm licença MIT no GitHub. O app de desktop não tem repositório público de código-fonte, e seus [termos](https://lmstudio.ai/app-terms) são proprietários.",
          "Isso significa que ninguém de fora da empresa pode ler o código do app para confirmar o que a política de privacidade promete. A política é uma declaração em que se confia, não algo que você possa verificar no código-fonte."
        ]
      },
      flaws: {
        id: "flaws",
        title: "Falhas de segurança conhecidas em 2026",
        content: [
          "**Seis falhas foram publicadas em 2026; todas estão corrigidas nas versões atuais.** Cinco vieram do concurso Pwn2Own via Zero Day Initiative (ZDI), uma da Pillar Security. A tabela lista o que cada uma permite, não como.",
          "Nenhuma das seis consta no [catálogo de vulnerabilidades exploradas conhecidas (KEV) da CISA](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) (feed de 23 de dezembro de 2026), e não encontramos relato de ataques ativos."
        ],
        columns: ["CVE (nota)", "O que permite", "Condição", "Corrigido em"],
        rows: [
          { "CVE (nota)": "CVE-2026-119979 (8.8)", "O que permite": "Código roda na próxima abertura", Condição: "Você baixa um modelo manipulado", "Corrigido em": "0.4.22+1" },
          { "CVE (nota)": "CVE-2026-133995 (9.8)", "O que permite": "Execução de código via esquema de ferramenta MCP", Condição: "Servidor acessível pela rede*", "Corrigido em": "0.4.16" },
          { "CVE (nota)": "CVE-2026-133994 (9.1)", "O que permite": "Arquivos criados fora do sandbox de plugins", Condição: "Exige privilégios altos", "Corrigido em": "0.4.16" },
          { "CVE (nota)": "CVE-2026-133992 (8.1)", "O que permite": "Contorno de autenticação", Condição: "Alta complexidade de ataque", "Corrigido em": "0.4.16" },
          { "CVE (nota)": "CVE-2026-133989 (6.8)", "O que permite": "Divulgação de informações (SSRF)", Condição: "Alta complexidade de ataque", "Corrigido em": "0.4.16" },
          { "CVE (nota)": "CVE-2026-133991 (5.9)", "O que permite": "Divulgação de informações", Condição: "Alta complexidade de ataque", "Corrigido em": "0.4.16" }
        ],
        note: "*Só a [análise da hol.org](https://hol.org/blog/lm-studio-mcp-rce) diz que esta exige \"Serve on Local Network\"; a ZDI não afirma isso. Os registros CVE citam apenas a 0.4.12 como afetada; a correção na 0.4.16 vem da [ZDI](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/). As páginas de detalhe do NVD não puderam ser lidas, então as notas vêm da ZDI, da VulnCheck e do espelho OpenCVE.",
        itemHeadings: true
      },
      flawsNotes: {
        id: "flaws-notes",
        title: "O que o fabricante disse sobre as correções",
        content: [
          "**Não encontramos nenhum aviso de segurança do fabricante.** O [changelog da 0.4.16](https://lmstudio.ai/changelog/lmstudio-v0.4.16) diz apenas \"Security hardening\", e o changelog da 0.4.22 não tem entrada de segurança. A [análise da Vanta](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio) diz que a falha do download de modelos foi reportada em 26 de agosto de 2026 e corrigida em dois dias.",
          "Qualquer versão a partir da 0.4.22+1 contém as seis correções. Atualize pelo app ou pela [página oficial de download](https://lmstudio.ai/download)."
        ]
      },
      settings: {
        id: "settings",
        title: "Configurações a revisar",
        content: ["**A maior parte do risco está no servidor local, então revise estas primeiro.** Os nomes abaixo correspondem à [documentação de configurações do servidor](https://lmstudio.ai/docs/developer/core/server/settings) em 28 de dezembro de 2026."],
        items: [
          "**Atualizar.** Instale a versão atual antes de qualquer outra coisa.",
          "**Serve on Local Network (Servir na rede local).** Deixe desligado, a menos que outro dispositivo precise acessar o servidor; quando ligado, o LM Studio usa um endereço diferente de localhost, conforme sua [documentação de rede](https://lmstudio.ai/docs/developer/core/server/serve-on-network).",
          "**Require Authentication (Exigir autenticação).** Ligue e crie um token de API em Manage Tokens (Gerenciar tokens) se o servidor for acessível por outros dispositivos; a [documentação de autenticação](https://lmstudio.ai/docs/developer/core/authentication) descreve tokens Bearer (0.4.0 e posteriores).",
          "**Allow per-request MCPs (Permitir MCPs por requisição) e Allow calling servers from mcp.json (Permitir chamar servidores do mcp.json).** Deixe desligado o que você não usa. A [documentação de MCP](https://lmstudio.ai/docs/app/mcp) avisa que servidores MCP não confiáveis podem executar código, ler arquivos locais e usar sua rede.",
          "**Plugins.** Remova qualquer plugin cujo autor você não conheça.",
          "**Modelos.** Baixe apenas de publicadores em que você confia."
        ]
      },
      download: {
        id: "download",
        title: "Baixar o LM Studio é seguro?",
        content: [
          "**Sim, se você usar o domínio oficial.** Os instaladores estão em [lmstudio.ai/download](https://lmstudio.ai/download); não use sites espelho nem links de anúncios e posts de fóruns.",
          "Não encontramos, nas páginas do fabricante que lemos, uma declaração sobre assinatura de código ou notarização, nem um aviso sobre sites de download falsos. Antes de instalar, veja o que seu sistema operacional informa sobre o publicador do arquivo e compare a versão com a página de download."
        ]
      },
      work: {
        id: "work",
        title: "Usar o LM Studio no trabalho",
        content: [
          "**Os termos atuais do app de desktop permitem uso empresarial.** Os [termos de serviço](https://lmstudio.ai/app-terms) (versão de 23 de agosto de 2026) concedem uma licença \"exclusivamente para fins pessoais e/ou comerciais internos seus\" e proíbem vender, sublicenciar ou oferecer o app como serviço.",
          "As regras da sua empresa sobre instalar software e tratar dados continuam valendo. Isto não é aconselhamento jurídico."
        ]
      },
      alternatives: {
        id: "alternatives",
        title: "Alternativas de código aberto",
        content: ["**Se você quer código que possa inspecionar, estes projetos publicam o deles.** As licenças vêm do repositório oficial de cada um, lidas em 28 de dezembro de 2026."],
        columns: ["App", "Licença", "Observação"],
        rows: [
          { App: "[Jan](/pt/power-local-llm/jan-review)", Licença: "Apache 2.0", Observação: "App de chat para desktop" },
          { App: "[Ollama](/pt/power-local-llm/ollama-review)", Licença: "MIT", Observação: "Servidor usa 127.0.0.1 por padrão" },
          { App: "[llama.cpp](/pt/power-local-llm/llama-cpp-explained)", Licença: "MIT", Observação: "Motor com modo servidor" },
          { App: "[GPT4All](/pt/power-local-llm/gpt4all-review)", Licença: "MIT", Observação: "Última versão vista: julho de 2024" },
          { App: "[Open WebUI](https://github.com/open-webui/open-webui)", Licença: "Personalizada, mantém a marca", Observação: "Interface web para servidores locais" }
        ],
        itemHeadings: true
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O LM Studio é um vírus?",
            a: "Nada do que lemos sugere isso. O risco é um site de download falso, então use apenas lmstudio.ai."
          },
          {
            q: "O LM Studio funciona offline?",
            a: "Sim. A documentação diz que ele pode funcionar totalmente offline depois que você tem os arquivos de modelo, mas busca, downloads e checagens de atualização precisam de internet."
          },
          {
            q: "O LM Studio Bionic é seguro?",
            a: "O Bionic é um app separado. O post de lançamento diz que os modelos em nuvem não guardam dados e nunca treinam com eles, mas isso é uma afirmação do fabricante e não encontramos uma política de privacidade própria do Bionic. Os modelos locais ficam no seu dispositivo."
          },
          {
            q: "O LM Studio é mais seguro que o Ollama?",
            a: "A documentação sozinha não resolve isso. O Ollama tem licença MIT e seu [FAQ](https://docs.ollama.com/faq) diz que ele usa 127.0.0.1 na porta 11434 por padrão; o app de desktop do LM Studio é de código fechado. Não analisamos o histórico de segurança do Ollama nesta página."
          },
          {
            q: "Devo parar de usar o LM Studio?",
            a: "Não, se você estiver em uma versão atual com o servidor fechado. Fique em uma versão antiga só se ela nunca tocar uma rede nem modelos não confiáveis, o que é difícil de garantir."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Política de privacidade do app de desktop do LM Studio](https://lmstudio.ai/app-privacy), atualizada em 19 de outubro de 2026, [política de privacidade do Hub](https://lmstudio.ai/hub-privacy) e [termos do app de desktop](https://lmstudio.ai/app-terms), versão de 23 de agosto de 2026.",
          "Documentação do LM Studio: [uso offline](https://lmstudio.ai/docs/app/offline), [configurações do servidor](https://lmstudio.ai/docs/developer/core/server/settings), [autenticação](https://lmstudio.ai/docs/developer/core/authentication), [MCP](https://lmstudio.ai/docs/app/mcp).",
          "[LM Studio no GitHub](https://github.com/lmstudio-ai), licenças lidas em 28 de dezembro de 2026.",
          "Avisos da Zero Day Initiative [ZDI-26-1117 a ZDI-26-1121](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/), publicados em 24 de novembro de 2026.",
          "[Aviso da VulnCheck para CVE-2026-119979](https://www.vulncheck.com/advisories/lm-studio-before-0.4.22-1-path-traversal-via-model-downloader) e a [análise da Vanta](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio).",
          "[Análise da hol.org sobre a falha do MCP](https://hol.org/blog/lm-studio-mcp-rce).",
          "[Feed de vulnerabilidades exploradas conhecidas da CISA](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), de 23 de dezembro de 2026.",
          "[FAQ do Ollama](https://docs.ollama.com/faq) e [política de privacidade do Ollama](https://ollama.com/privacy)."
        ]
      },
      related: {
        id: "related",
        title: "Leitura relacionada",
        items: [
          "[Checklist de segurança e privacidade de LLMs locais](/pt/local-llms/local-llm-security-privacy-checklist) para cuidados gerais.",
          "[Análise do LM Studio](/pt/power-local-llm/lm-studio-review) para recursos e configuração.",
          "[Instaladores de um clique comparados](/pt/local-llms/local-llm-one-click-installers) para configurações locais fáceis.",
          "[Ollama vs LM Studio](/pt/prompt-bites/ollama-vs-lm-studio) em resumo."
        ]
      }
    }
  },
  ja: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-28",
    next_refresh_due: "2027-03-28",
    theme: "Getting Started",
    title: "LM Studioは安全？プライバシー・脆弱性・設定を解説（2026）",
    seoTitle: "LM Studioは安全？プライバシーと脆弱性・設定（2026）",
    metaDescription: "LM Studioのローカルチャットは端末内に残るとされますが、旧バージョンには深刻な脆弱性があります。送信されるデータ、更新の要否、確認すべき設定を解説します。",
    intro: "LM Studioは、AIモデルを自分のコンピューターで動かすデスクトップアプリです。このページでは、インストールして使い続けても安全かどうかを整理します。提供元のプライバシーポリシーが端末外に出るとしている情報、2026年に報告されたセキュリティ上の欠陥、確認すべき設定を取り上げます。内容は提供元のドキュメント、公開されたセキュリティ勧告、CISAのカタログに基づき、2026年12月28日に確認しました。PromptQuorumは、このページのためにLM Studioを検証していません。",
    readTime: "8分で読める",
    educationalLevel: "Beginner",
    primaryTerm: "Is LM Studio safe",
    targetKeywords: ["LM Studio 安全", "LM Studio プライバシー", "LM Studio セキュリティ", "LM Studio 脆弱性", "LM Studio テレメトリ", "LM Studio オープンソース", "LM Studio Bionic 安全"],
    leadAnswerBlock: "**ローカルモデルを使う限り、LM Studioのプライバシーポリシーは、チャットや文書が端末内にとどまるとしています。最新バージョンを使い、ローカルサーバーを外部に公開しない場合に限り、おおむね安全といえます。**",
    toc: [
      { label: "重要ポイント", anchor: "#tldr" },
      { label: "LM Studioの安全性を一覧で確認", anchor: "#at-a-glance" },
      { label: "端末内に残るデータと外に出るデータ", anchor: "#data" },
      { label: "LM Studioはオープンソースか", anchor: "#open-source" },
      { label: "2026年に報告された脆弱性", anchor: "#flaws" },
      { label: "確認すべき設定", anchor: "#settings" },
      { label: "LM Studioのダウンロードは安全か", anchor: "#download" },
      { label: "仕事でLM Studioを使う場合", anchor: "#work" },
      { label: "オープンソースの代替アプリ", anchor: "#alternatives" },
      { label: "よくある質問", anchor: "#faq" },
      { label: "情報源", anchor: "#sources" },
      { label: "関連記事", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "重要ポイント",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "LM Studioはチャットや文書を端末外に送らないとしていますが、2026年の脆弱性があるため、更新とサーバーを閉じておくことが欠かせません。"
          },
          {
            type: "plain-terms",
            text: "コンピューター上で小さなWebサーバーを動かすプログラムだと考えてください。守るべきなのは、そのサーバーとダウンロードしたモデルです。"
          }
        ],
        items: [
          "**プライバシー：**2026年10月19日更新の[プライバシーポリシー](https://lmstudio.ai/app-privacy)は、アプリにテレメトリはなく、メッセージも文書も送信されないとしています。",
          "**脆弱性：**2026年の6件は0.4.16または0.4.22+1で修正済みです。2026年12月23日時点で、CISAの悪用確認済みリストには載っていません。",
          "**更新：**確認した日、ダウンロードページに掲載されていたのは0.4.32（build 3）です。",
          "**サーバー：**localhostにとどめ、他の端末から接続する必要がある場合は認証を有効にしてください。"
        ]
      },
      glance: {
        id: "at-a-glance",
        title: "LM Studioの安全性を一覧で確認",
        columns: ["質問", "回答"],
        rows: [
          { "質問": "チャットはどこかに送信される？", "回答": "ローカルモデルでは送信されない（ポリシーより）" },
          { "質問": "テレメトリはある？", "回答": "ポリシーでは「なし」。更新確認でバージョン・OS・IPを送信" },
          { "質問": "オープンソース？", "回答": "CLIとSDKは○（MIT）、デスクトップアプリは×" },
          { "質問": "既知の脆弱性は？", "回答": "2026年に6件、すべて0.4.22+1までに修正" },
          { "質問": "CISAの悪用リストに載っている？", "回答": "載っていない（2026年12月23日付のフィード）" },
          { "質問": "何をすればよい？", "回答": "更新し、サーバーはローカルのままにし、トークンを必須にする" }
        ],
        note: "2026年12月28日に確認したドキュメントと公開されたセキュリティ勧告に基づきます。PromptQuorumはLM Studioを検証していません。",
        itemHeadings: true
      },
      data: {
        id: "data",
        title: "端末内に残るデータと外に出るデータ",
        content: [
          "**プライバシーポリシーは「メッセージ、チャット履歴、文書はいずれもお使いのシステムから送信されることはありません」としています。**また、アプリにテレメトリやユーザー個別の追跡は含まれないとも述べています。この[ポリシー](https://lmstudio.ai/app-privacy)の最終更新日は2026年10月19日です。",
          "それでも、ポリシーと[オフラインガイド](https://lmstudio.ai/docs/app/offline)によれば、一部の通信はコンピューターの外に出ます。"
        ],
        items: [
          "**更新確認**では、アプリのバージョンとビルド、OSが送信されます。CDN事業者にはIPアドレスが見えます。",
          "**モデルの検索とダウンロード**は、Hugging Faceを基盤とするアプリ内検索を通します。ポリシーによれば、検索クエリは匿名化されます。",
          "**クラウドサービス**は有料で、利用者が選んだ場合のみ使われます。ポリシーによれば、内容は一時的に処理され、リクエスト後には保存されません。",
          "**LM Link**は自分の端末同士をつなぐ機能です。[LM Linkのドキュメント](https://lmstudio.ai/docs/lmlink)によれば、通信はTailscale経由でエンドツーエンド暗号化されます。",
          "**アカウントとモデルハブ**には、別の[Hubプライバシーポリシー](https://lmstudio.ai/hub-privacy)（2025年3月28日施行）があり、アカウント情報と投稿した内容を対象としています。プラグインは、確認した2つの文書のどちらにも含まれていません。",
          "**Bionic**はLM Studioとは別のエージェントアプリです。[公開時の記事](https://lmstudio.ai/blog/introducing-lm-studio-bionic)によれば、クラウドモデルはデータ保持ゼロのLM Studio Secure Cloud上で動きます。Bionic専用のプライバシーポリシーは見つかりませんでした。"
        ],
        note: "ドキュメントによれば、モデルファイルがあればLM Studioは完全にオフラインで動作し、チャット、文書チャット、ローカルサーバーもオフラインで使えます。"
      },
      openSource: {
        id: "open-source",
        title: "LM Studioはオープンソースか",
        content: [
          "**オープンソースなのは一部だけです。**コマンドラインツールの[lms](https://github.com/lmstudio-ai/lms)、[JavaScript SDK](https://github.com/lmstudio-ai/lmstudio-js)、[Python SDK](https://github.com/lmstudio-ai/lmstudio-python)、[mlx-engine](https://github.com/lmstudio-ai/mlx-engine)は、GitHubでMITライセンスで公開されています。デスクトップアプリには公開ソースリポジトリがなく、その[利用規約](https://lmstudio.ai/app-terms)は独自のものです。",
          "つまり、社外の人はアプリのコードを読んで、プライバシーポリシーの内容を確かめることができません。ポリシーは信頼するための説明であり、ソースコードで検証できるものではありません。"
        ]
      },
      flaws: {
        id: "flaws",
        title: "2026年に報告された脆弱性",
        content: [
          "**2026年に公表された脆弱性は6件で、いずれも現行バージョンで修正済みです。**5件はZero Day Initiative（ZDI）を通じたPwn2Ownコンテスト由来、1件はPillar Securityによる報告です。下の表は、それぞれで何が可能になるかを示すもので、手口は載せていません。",
          "6件とも[CISAの悪用確認済み脆弱性カタログ](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)（2026年12月23日付のフィード）には載っていません。実際の攻撃が報告された例も見つかりませんでした。"
        ],
        columns: ["CVE（スコア）", "可能になること", "条件", "修正版"],
        rows: [
          { "CVE（スコア）": "CVE-2026-119979 (8.8)", "可能になること": "次回起動時にコードが実行される", "条件": "細工されたモデルをダウンロードした場合", "修正版": "0.4.22+1" },
          { "CVE（スコア）": "CVE-2026-133995 (9.8)", "可能になること": "MCPツールスキーマ経由のコード実行", "条件": "ネットワークから到達できるサーバー*", "修正版": "0.4.16" },
          { "CVE（スコア）": "CVE-2026-133994 (9.1)", "可能になること": "プラグインのサンドボックス外にファイルが作られる", "条件": "高い権限が必要", "修正版": "0.4.16" },
          { "CVE（スコア）": "CVE-2026-133992 (8.1)", "可能になること": "認証のバイパス", "条件": "攻撃の複雑さが高い", "修正版": "0.4.16" },
          { "CVE（スコア）": "CVE-2026-133989 (6.8)", "可能になること": "情報漏えい（SSRF）", "条件": "攻撃の複雑さが高い", "修正版": "0.4.16" },
          { "CVE（スコア）": "CVE-2026-133991 (5.9)", "可能になること": "情報漏えい", "条件": "攻撃の複雑さが高い", "修正版": "0.4.16" }
        ],
        note: "*この1件が「Serve on Local Network（ローカルネットワークで公開）」を必要とすると述べているのは[hol.orgの解説記事](https://hol.org/blog/lm-studio-mcp-rce)だけで、ZDIには記載がありません。CVEの記録で影響を受けるとされているのは0.4.12のみで、0.4.16で修正されたという情報は[ZDI](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/)によるものです。NVDの詳細ページは読み取れなかったため、スコアはZDI、VulnCheck、OpenCVEのミラーに基づきます。",
        itemHeadings: true
      },
      flawsNotes: {
        id: "flaws-notes",
        title: "修正について提供元が述べていること",
        content: [
          "**提供元によるセキュリティ勧告は見つかりませんでした。**[0.4.16のチェンジログ](https://lmstudio.ai/changelog/lmstudio-v0.4.16)には「Security hardening」とあるだけで、0.4.22のチェンジログにはセキュリティ関連の項目がありません。[Vantaの解説記事](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio)によれば、モデルのダウンロードに関する欠陥は2026年8月26日に報告され、2日以内に修正されました。",
          "0.4.22+1以降のバージョンには、6件すべての修正が含まれます。アプリ内で更新するか、[公式のダウンロードページ](https://lmstudio.ai/download)から入手してください。"
        ]
      },
      settings: {
        id: "settings",
        title: "確認すべき設定",
        content: ["**リスクの大半はローカルサーバーにあるため、まずここを確認してください。**以下の名称は、2026年12月28日時点の[サーバー設定のドキュメント](https://lmstudio.ai/docs/developer/core/server/settings)に合わせています。"],
        items: [
          "**更新。**何よりも先に、最新バージョンをインストールしてください。",
          "**Serve on Local Network（ローカルネットワークで公開）。**他の端末からサーバーに接続する必要がない限りオフにします。オンにすると、[ネットワークのドキュメント](https://lmstudio.ai/docs/developer/core/server/serve-on-network)によれば、LM Studioはlocalhost以外のアドレスにバインドされます。",
          "**Require Authentication（認証を必須にする）。**他の端末からサーバーに届く場合は、オンにして、Manage Tokens（トークン管理）でAPIトークンを作成します。[認証のドキュメント](https://lmstudio.ai/docs/developer/core/authentication)には、Bearerトークン（0.4.0以降）の説明があります。",
          "**Allow per-request MCPs（リクエストごとのMCPを許可）とAllow calling servers from mcp.json（mcp.jsonのサーバー呼び出しを許可）。**使わないものはオフにします。[MCPのドキュメント](https://lmstudio.ai/docs/app/mcp)は、信頼できないMCPサーバーがコードを実行し、ローカルファイルを読み、ネットワークを使う可能性があると警告しています。",
          "**プラグイン。**作者がわからないプラグインは削除してください。",
          "**モデル。**信頼できる公開元のものだけをダウンロードしてください。"
        ]
      },
      download: {
        id: "download",
        title: "LM Studioのダウンロードは安全か",
        content: [
          "**公式ドメインを使えば問題ありません。**インストーラーは[lmstudio.ai/download](https://lmstudio.ai/download)にあります。ミラーサイトや、広告・フォーラム投稿のリンクは使わないでください。",
          "確認した提供元のページには、コード署名や公証（notarization）についての記載も、偽のダウンロードサイトへの注意喚起も見つかりませんでした。インストールの前に、OSがファイルの発行元をどう表示するかを確認し、バージョンをダウンロードページと照らし合わせてください。"
        ]
      },
      work: {
        id: "work",
        title: "仕事でLM Studioを使う場合",
        content: [
          "**現行のデスクトップアプリの規約は、業務での利用を認めています。**[利用規約](https://lmstudio.ai/app-terms)（2026年8月23日付のバージョン）は、「個人的および／または社内の業務目的に限り」ライセンスを与えるとしており、販売、サブライセンス、サービスとしての提供を禁じています。",
          "勤務先のソフトウェアのインストールやデータの取り扱いに関する社内規則も、引き続き適用されます。これは法的助言ではありません。"
        ]
      },
      alternatives: {
        id: "alternatives",
        title: "オープンソースの代替アプリ",
        content: ["**中身のコードを確認したい場合は、次のプロジェクトがコードを公開しています。**ライセンスは各公式リポジトリで2026年12月28日に確認したものです。"],
        columns: ["アプリ", "ライセンス", "備考"],
        rows: [
          { "アプリ": "[Jan](/ja/power-local-llm/jan-review)", "ライセンス": "Apache 2.0", "備考": "デスクトップのチャットアプリ" },
          { "アプリ": "[Ollama](/ja/power-local-llm/ollama-review)", "ライセンス": "MIT", "備考": "サーバーは既定で127.0.0.1にバインド" },
          { "アプリ": "[llama.cpp](/ja/power-local-llm/llama-cpp-explained)", "ライセンス": "MIT", "備考": "サーバーモードを持つエンジン" },
          { "アプリ": "[GPT4All](/ja/power-local-llm/gpt4all-review)", "ライセンス": "MIT", "備考": "確認できた最新リリース：2024年7月" },
          { "アプリ": "[Open WebUI](https://github.com/open-webui/open-webui)", "ライセンス": "独自（ブランド表示を維持）", "備考": "ローカルサーバー向けのWebインターフェース" }
        ],
        itemHeadings: true
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "LM Studioはウイルスですか？",
            a: "読んだ範囲に、そう示すものはありません。危険なのは偽のダウンロードサイトなので、lmstudio.aiだけを使ってください。"
          },
          {
            q: "LM Studioはオフラインで使えますか？",
            a: "はい。ドキュメントによれば、モデルファイルがあれば完全にオフラインで動作します。ただし、検索、ダウンロード、更新確認にはインターネットが必要です。"
          },
          {
            q: "LM Studio Bionicは安全ですか？",
            a: "Bionicは別のアプリです。公開時の記事には、クラウドモデルはデータを保持せず、学習にも使わないとありますが、これは提供元の主張であり、Bionic専用のプライバシーポリシーは見つかりませんでした。ローカルモデルのデータは端末内にとどまります。"
          },
          {
            q: "LM StudioはOllamaより安全ですか？",
            a: "ドキュメントだけでは結論を出せません。OllamaはMITライセンスで、その[FAQ](https://docs.ollama.com/faq)によれば既定で127.0.0.1のポート11434にバインドされます。一方、LM Studioのデスクトップアプリはクローズドソースです。このページでは、Ollama自体のセキュリティ履歴は確認していません。"
          },
          {
            q: "LM Studioの利用をやめるべきですか？",
            a: "最新バージョンを使い、サーバーを閉じているなら、その必要はありません。古いバージョンのままにするのは、ネットワークにも信頼できないモデルにも一切触れない場合に限られますが、それを保証するのは難しいでしょう。"
          }
        ]
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[LM Studioデスクトップアプリのプライバシーポリシー](https://lmstudio.ai/app-privacy)（2026年10月19日更新）、[Hubプライバシーポリシー](https://lmstudio.ai/hub-privacy)、[デスクトップアプリの利用規約](https://lmstudio.ai/app-terms)（2026年8月23日付のバージョン）。",
          "LM Studioのドキュメント：[オフライン利用](https://lmstudio.ai/docs/app/offline)、[サーバー設定](https://lmstudio.ai/docs/developer/core/server/settings)、[認証](https://lmstudio.ai/docs/developer/core/authentication)、[MCP](https://lmstudio.ai/docs/app/mcp)。",
          "[GitHubのLM Studio](https://github.com/lmstudio-ai)（ライセンスは2026年12月28日に確認）。",
          "Zero Day Initiativeの勧告[ZDI-26-1117～ZDI-26-1121](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/)（2026年11月24日公開）。",
          "[CVE-2026-119979に関するVulnCheckの勧告](https://www.vulncheck.com/advisories/lm-studio-before-0.4.22-1-path-traversal-via-model-downloader)と[Vantaの解説記事](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio)。",
          "[MCPの脆弱性に関するhol.orgの分析](https://hol.org/blog/lm-studio-mcp-rce)。",
          "[CISA Known Exploited Vulnerabilitiesフィード](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)（2026年12月23日付）。",
          "[OllamaのFAQ](https://docs.ollama.com/faq)と[Ollamaのプライバシーポリシー](https://ollama.com/privacy)。"
        ]
      },
      related: {
        id: "related",
        title: "関連記事",
        items: [
          "[ローカルLLMのセキュリティとプライバシーのチェックリスト](/ja/local-llms/local-llm-security-privacy-checklist) — 基本的な対策。",
          "[LM Studioレビュー](/ja/power-local-llm/lm-studio-review) — 機能とセットアップ。",
          "[ワンクリックインストーラーの比較](/ja/local-llms/local-llm-one-click-installers) — 手軽なローカル環境の構築。",
          "[OllamaとLM Studioの違い](/ja/prompt-bites/ollama-vs-lm-studio) — 要点を短く。"
        ]
      }
    }
  },
  zh: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-28",
    next_refresh_due: "2027-03-28",
    theme: "Getting Started",
    title: "LM Studio 安全吗？隐私、安全漏洞与设置（2026）",
    seoTitle: "LM Studio 安全吗？隐私、漏洞与设置（2026）",
    metaDescription: "LM Studio 的本地对话保存在你的电脑上，但旧版本存在严重安全漏洞。本文说明哪些数据会外发、2026 年出现了哪些漏洞、该升级到哪个版本，以及要检查哪些设置。",
    intro: "LM Studio 是一款在你自己的电脑上运行 AI 模型的桌面应用。本文回答它是否可以放心安装和长期使用：开发者的隐私政策说明哪些数据会离开你的电脑、2026 年报告了哪些安全漏洞，以及应当检查哪些设置。内容依据开发者文档、公开安全公告和 CISA 目录，阅读日期为 2026 年 12 月 28 日。PromptQuorum 没有为本页测试过 LM Studio。",
    readTime: "阅读约8分钟",
    educationalLevel: "Beginner",
    primaryTerm: "Is LM Studio safe",
    targetKeywords: ["LM Studio 安全吗", "LM Studio 隐私", "LM Studio 安全漏洞", "LM Studio 漏洞", "LM Studio 遥测", "LM Studio 开源吗", "LM Studio Bionic 安全吗"],
    leadAnswerBlock: "**对于本地模型，LM Studio 的隐私政策称你的对话和文档保留在你的设备上。只有运行当前版本并且不把它的本地服务器暴露出去，它才算相对安全。**",
    toc: [
      { label: "核心要点", anchor: "#tldr" },
      { label: "LM Studio 安全性一览", anchor: "#at-a-glance" },
      { label: "哪些数据留在电脑上，哪些会外发", anchor: "#data" },
      { label: "LM Studio 开源吗？", anchor: "#open-source" },
      { label: "2026 年已知的安全漏洞", anchor: "#flaws" },
      { label: "需要检查的设置", anchor: "#settings" },
      { label: "下载 LM Studio 安全吗？", anchor: "#download" },
      { label: "在工作中使用 LM Studio", anchor: "#work" },
      { label: "开源替代品", anchor: "#alternatives" },
      { label: "常见问题", anchor: "#faq" },
      { label: "参考资料", anchor: "#sources" },
      { label: "相关阅读", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "核心要点",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "LM Studio 称不会把对话或文档发送出你的设备，但它在 2026 年出现的安全漏洞意味着必须及时更新，并保持服务器处于关闭状态。"
          },
          {
            type: "plain-terms",
            text: "可以把它看作一个在你电脑上运行小型网络服务器的程序；需要保护的就是这个服务器和你下载的模型。"
          }
        ],
        items: [
          "**隐私：**[隐私政策](https://lmstudio.ai/app-privacy)最后更新于 2026 年 10 月 19 日，其中称应用没有遥测，也不会发送消息或文档。",
          "**漏洞：**2026 年的六个漏洞已在 0.4.16 或 0.4.22+1 中修复；截至 2026 年 12 月 23 日，没有一个出现在 CISA 已知被利用漏洞列表中。",
          "**更新：**我们阅读当天，下载页面列出的版本是 0.4.32（build 3）。",
          "**服务器：**保持在 localhost 上；如果其他设备必须访问它，请开启身份验证。"
        ]
      },
      glance: {
        id: "at-a-glance",
        title: "LM Studio 安全性一览",
        columns: ["问题", "回答"],
        rows: [
          { "问题": "我的对话会被发送到别处吗？", "回答": "按政策所述，本地模型不会" },
          { "问题": "有遥测吗？", "回答": "政策称没有；检查更新会发送版本、系统和 IP" },
          { "问题": "开源吗？", "回答": "命令行工具和 SDK 是（MIT）；桌面应用不是" },
          { "问题": "有已知安全漏洞吗？", "回答": "2026 年有六个，均在 0.4.22+1 前修复" },
          { "问题": "在 CISA 被利用列表上吗？", "回答": "不在（数据源日期为 2026 年 12 月 23 日）" },
          { "问题": "我该怎么做？", "回答": "更新、只在本机开放服务器、要求令牌" }
        ],
        note: "依据 2026 年 12 月 28 日阅读的文档和公开安全公告；PromptQuorum 没有测试过 LM Studio。",
        itemHeadings: true
      },
      data: {
        id: "data",
        title: "哪些数据留在电脑上，哪些会外发",
        content: [
          "**隐私政策称“你的消息、聊天记录和文档都不会从你的系统传出”。**政策还称应用不包含遥测或针对用户的跟踪。该[政策](https://lmstudio.ai/app-privacy)最后更新于 2026 年 10 月 19 日。",
          "根据该政策和[离线使用指南](https://lmstudio.ai/docs/app/offline)，仍有一些流量会离开你的电脑："
        ],
        items: [
          "**检查更新**会发送应用版本、构建号和操作系统；CDN 服务商会看到你的 IP 地址。",
          "**模型搜索和下载**通过由 Hugging Face 支持的应用内搜索进行；政策称搜索查询经过匿名化处理。",
          "**云服务**是付费且需主动开启的；政策称内容只做临时处理，请求结束后不会存储。",
          "**LM Link** 用于连接你自己的设备；[LM Link 文档](https://lmstudio.ai/docs/lmlink)称流量通过 Tailscale 进行端到端加密。",
          "**账户和模型中心**适用单独的[Hub 隐私政策](https://lmstudio.ai/hub-privacy)（2025 年 3 月 28 日生效），涵盖账户信息和你发布的内容；我们读到的两份文本都没有涵盖插件。",
          "**Bionic** 是单独的代理应用，不是 LM Studio。[发布文章](https://lmstudio.ai/blog/introducing-lm-studio-bionic)称云端模型运行在 LM Studio Secure Cloud 上，数据零留存；我们没有找到 Bionic 单独的隐私政策。"
        ],
        note: "文档称，只要你有模型文件，LM Studio 可以完全离线运行；聊天、文档对话和本地服务器都能离线工作。"
      },
      openSource: {
        id: "open-source",
        title: "LM Studio 开源吗？",
        content: [
          "**只有一部分开源。**命令行工具 [lms](https://github.com/lmstudio-ai/lms)、[JavaScript SDK](https://github.com/lmstudio-ai/lmstudio-js)、[Python SDK](https://github.com/lmstudio-ai/lmstudio-python) 和 [mlx-engine](https://github.com/lmstudio-ai/mlx-engine) 在 GitHub 上以 MIT 许可证发布。桌面应用没有公开的源代码仓库，其[条款](https://lmstudio.ai/app-terms)是专有的。",
          "这意味着公司之外的人无法阅读应用代码来核实隐私政策的承诺。该政策是一份可以参考的声明，而不是你能从源代码验证的事实。"
        ]
      },
      flaws: {
        id: "flaws",
        title: "2026 年已知的安全漏洞",
        content: [
          "**2026 年公布了六个漏洞；当前版本均已修复。**其中五个来自 Pwn2Own 比赛，经 Zero Day Initiative（ZDI）发布，一个来自 Pillar Security。下表只列出每个漏洞允许什么，不说明如何利用。",
          "这六个漏洞都不在 [CISA 已知被利用漏洞目录](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)中（数据源日期为 2026 年 12 月 23 日），我们也没有找到正在被攻击的报告。"
        ],
        columns: ["CVE（评分）", "允许什么", "条件", "修复版本"],
        rows: [
          { "CVE（评分）": "CVE-2026-119979 (8.8)", "允许什么": "下次启动时运行代码", "条件": "你下载了精心构造的模型", "修复版本": "0.4.22+1" },
          { "CVE（评分）": "CVE-2026-133995 (9.8)", "允许什么": "通过 MCP 工具模式执行代码", "条件": "服务器可经网络访问*", "修复版本": "0.4.16" },
          { "CVE（评分）": "CVE-2026-133994 (9.1)", "允许什么": "在插件沙盒之外创建文件", "条件": "需要高权限", "修复版本": "0.4.16" },
          { "CVE（评分）": "CVE-2026-133992 (8.1)", "允许什么": "绕过身份验证", "条件": "攻击复杂度高", "修复版本": "0.4.16" },
          { "CVE（评分）": "CVE-2026-133989 (6.8)", "允许什么": "信息泄露（SSRF）", "条件": "攻击复杂度高", "修复版本": "0.4.16" },
          { "CVE（评分）": "CVE-2026-133991 (5.9)", "允许什么": "信息泄露", "条件": "攻击复杂度高", "修复版本": "0.4.16" }
        ],
        note: "*只有 [hol.org 的分析文章](https://hol.org/blog/lm-studio-mcp-rce)称这一项需要开启 Serve on Local Network（在本地网络提供服务）；ZDI 没有这样说明。CVE 记录只写明 0.4.12 受影响；0.4.16 修复的说法来自 [ZDI](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/)。NVD 详情页无法读取，因此评分来自 ZDI、VulnCheck 和 OpenCVE 镜像。",
        itemHeadings: true
      },
      flawsNotes: {
        id: "flaws-notes",
        title: "开发者对这些修复的说法",
        content: [
          "**我们没有找到开发者发布的安全公告。**[0.4.16 更新日志](https://lmstudio.ai/changelog/lmstudio-v0.4.16)只写了“Security hardening”（安全加固），0.4.22 的更新日志没有安全条目。[Vanta 的文章](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio)称，模型下载漏洞于 2026 年 8 月 26 日报告，并在两天内修复。",
          "0.4.22+1 及之后的任何版本都包含这六项修复。可在应用内更新，或从[官方下载页面](https://lmstudio.ai/download)获取。"
        ]
      },
      settings: {
        id: "settings",
        title: "需要检查的设置",
        content: ["**大部分风险在本地服务器上，所以先检查这些。**下面的名称与 2026 年 12 月 28 日的[服务器设置文档](https://lmstudio.ai/docs/developer/core/server/settings)一致。"],
        items: [
          "**更新。**先安装当前版本，再做其他事。",
          "**Serve on Local Network（在本地网络提供服务）。**除非其他设备必须访问服务器，否则保持关闭；开启后，按其[网络文档](https://lmstudio.ai/docs/developer/core/server/serve-on-network)，LM Studio 会绑定到非 localhost 地址。",
          "**Require Authentication（要求身份验证）。**如果其他设备可以访问服务器，请开启它，并在 Manage Tokens（管理令牌）下创建 API 令牌；[身份验证文档](https://lmstudio.ai/docs/developer/core/authentication)介绍了 Bearer 令牌（0.4.0 及更高版本）。",
          "**Allow per-request MCPs（允许按请求使用 MCP）和 Allow calling servers from mcp.json（允许调用 mcp.json 中的服务器）。**不用的就保持关闭。[MCP 文档](https://lmstudio.ai/docs/app/mcp)警告，不受信任的 MCP 服务器可以运行代码、读取本地文件并使用你的网络。",
          "**插件。**删除任何你不了解作者的插件。",
          "**模型。**只从你信任的发布者处下载。"
        ]
      },
      download: {
        id: "download",
        title: "下载 LM Studio 安全吗？",
        content: [
          "**安全，前提是使用官方域名。**安装包在 [lmstudio.ai/download](https://lmstudio.ai/download)；不要使用镜像站点，也不要点击广告和论坛帖子里的链接。",
          "在我们读到的开发者页面中，没有找到关于代码签名或公证的说明，也没有关于假冒下载站点的警告。安装前，请查看操作系统显示的文件发布者信息，并把版本与下载页面比对。"
        ]
      },
      work: {
        id: "work",
        title: "在工作中使用 LM Studio",
        content: [
          "**当前的桌面应用条款允许商业使用。**[服务条款](https://lmstudio.ai/app-terms)（2026 年 8 月 23 日版本）授予的许可“仅限于你个人和/或内部业务用途”，并禁止出售、转授权或把该应用作为服务提供。",
          "你所在公司关于安装软件和处理数据的规定仍然适用。这不构成法律意见。"
        ]
      },
      alternatives: {
        id: "alternatives",
        title: "开源替代品",
        content: ["**如果你想要可以检查的代码，下面这些项目公开了源码。**许可证信息来自各自的官方仓库，阅读日期为 2026 年 12 月 28 日。"],
        columns: ["应用", "许可证", "备注"],
        rows: [
          { "应用": "[Jan](/zh/power-local-llm/jan-review)", "许可证": "Apache 2.0", "备注": "桌面聊天应用" },
          { "应用": "[Ollama](/zh/power-local-llm/ollama-review)", "许可证": "MIT", "备注": "服务器默认绑定 127.0.0.1" },
          { "应用": "[llama.cpp](/zh/power-local-llm/llama-cpp-explained)", "许可证": "MIT", "备注": "带服务器模式的引擎" },
          { "应用": "[GPT4All](/zh/power-local-llm/gpt4all-review)", "许可证": "MIT", "备注": "所见最新版本：2024 年 7 月" },
          { "应用": "[Open WebUI](https://github.com/open-webui/open-webui)", "许可证": "自定义，保留品牌标识", "备注": "本地服务器的网页界面" }
        ],
        itemHeadings: true
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "LM Studio 是病毒吗？",
            a: "我们读到的内容都没有表明它是。风险在于假冒的下载站点，所以请只使用 lmstudio.ai。"
          },
          {
            q: "LM Studio 可以离线使用吗？",
            a: "可以。文档称，只要你有模型文件，它就能完全离线运行，但搜索、下载和检查更新需要联网。"
          },
          {
            q: "LM Studio Bionic 安全吗？",
            a: "Bionic 是单独的应用。其发布文章称云端模型不保留数据，也不会用数据训练，但这是开发者自己的说法，我们也没有找到 Bionic 单独的隐私政策。本地模型则保留在你的设备上。"
          },
          {
            q: "LM Studio 比 Ollama 更安全吗？",
            a: "仅凭文档无法下结论。Ollama 采用 MIT 许可证，其 [FAQ](https://docs.ollama.com/faq) 称默认绑定 127.0.0.1 的 11434 端口；LM Studio 的桌面应用是闭源的。本页没有审查 Ollama 自身的安全历史。"
          },
          {
            q: "我应该停止使用 LM Studio 吗？",
            a: "如果你使用的是当前版本且服务器处于关闭状态，则不必。只有在旧版本从不接触网络或不受信任的模型时才可继续使用，而这很难保证。"
          }
        ]
      },
      sources: {
        id: "sources",
        title: "参考资料",
        items: [
          "[LM Studio 桌面应用隐私政策](https://lmstudio.ai/app-privacy)（更新于 2026 年 10 月 19 日）、[Hub 隐私政策](https://lmstudio.ai/hub-privacy)和[桌面应用条款](https://lmstudio.ai/app-terms)（2026 年 8 月 23 日版本）。",
          "LM Studio 文档：[离线使用](https://lmstudio.ai/docs/app/offline)、[服务器设置](https://lmstudio.ai/docs/developer/core/server/settings)、[身份验证](https://lmstudio.ai/docs/developer/core/authentication)、[MCP](https://lmstudio.ai/docs/app/mcp)。",
          "[GitHub 上的 LM Studio](https://github.com/lmstudio-ai)，许可证阅读日期为 2026 年 12 月 28 日。",
          "Zero Day Initiative 公告 [ZDI-26-1117 至 ZDI-26-1121](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/)，发布于 2026 年 11 月 24 日。",
          "[VulnCheck 对 CVE-2026-119979 的公告](https://www.vulncheck.com/advisories/lm-studio-before-0.4.22-1-path-traversal-via-model-downloader)和 [Vanta 的文章](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio)。",
          "[hol.org 对 MCP 漏洞的分析](https://hol.org/blog/lm-studio-mcp-rce)。",
          "[CISA 已知被利用漏洞数据源](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)，日期为 2026 年 12 月 23 日。",
          "[Ollama FAQ](https://docs.ollama.com/faq) 和 [Ollama 隐私政策](https://ollama.com/privacy)。"
        ]
      },
      related: {
        id: "related",
        title: "相关阅读",
        items: [
          "[本地大模型安全与隐私检查清单](/zh/local-llms/local-llm-security-privacy-checklist)，了解通用的防护措施。",
          "[LM Studio 评测](/zh/power-local-llm/lm-studio-review)，了解功能与设置。",
          "[一键安装工具对比](/zh/local-llms/local-llm-one-click-installers)，适合轻松搭建本地环境。",
          "[Ollama 与 LM Studio 对比](/zh/prompt-bites/ollama-vs-lm-studio)简要说明。"
        ]
      }
    }
  },
  ar: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-28",
    next_refresh_due: "2027-03-28",
    theme: "Getting Started",
    title: "هل LM Studio آمن؟ الخصوصية والثغرات الأمنية والإعدادات (2026)",
    seoTitle: "هل LM Studio آمن؟ الخصوصية والثغرات والإعدادات 2026",
    metaDescription: "يبقي LM Studio محادثاتك مع النماذج المحلية على جهازك، لكن إصداراته القديمة بها ثغرات خطيرة. ما الذي يُرسَل، وما الذي تحدّثه، وأي إعدادات تراجعها.",
    intro: "LM Studio تطبيق مكتبي يشغّل نماذج الذكاء الاصطناعي على حاسوبك الخاص. تجيب هذه الصفحة عن سؤال: هل تثبيته والاستمرار في استخدامه آمن؟ فتبيّن ما تقوله سياسة خصوصية الشركة المطوّرة عمّا يغادر جهازك، وأي ثغرات أمنية أُبلغ عنها في 2026، وأي إعدادات تستحق المراجعة. تستند الصفحة إلى وثائق الشركة والتنبيهات الأمنية العلنية وكتالوج CISA، وقد قُرئت جميعها في 28 ديسمبر 2026. لم تختبر PromptQuorum تطبيق LM Studio لهذه الصفحة.",
    readTime: "8 دقائق للقراءة",
    educationalLevel: "Beginner",
    primaryTerm: "Is LM Studio safe",
    targetKeywords: ["هل LM Studio آمن", "خصوصية LM Studio", "أمان LM Studio", "ثغرات LM Studio", "LM Studio مفتوح المصدر", "LM Studio بدون إنترنت", "is lm studio safe"],
    leadAnswerBlock: "**تقول سياسة خصوصية LM Studio إن محادثاتك ومستنداتك مع النماذج المحلية تبقى على جهازك. ويكون التطبيق آمناً بدرجة معقولة فقط إذا شغّلت إصداراً حديثاً ولم تعرّض خادمه المحلي للشبكة.**",
    toc: [
      { label: "النقاط الرئيسية", anchor: "#tldr" },
      { label: "أمان LM Studio في لمحة", anchor: "#at-a-glance" },
      { label: "ما يبقى على جهازك وما يخرج منه", anchor: "#data" },
      { label: "هل LM Studio مفتوح المصدر؟", anchor: "#open-source" },
      { label: "الثغرات الأمنية المعروفة في 2026", anchor: "#flaws" },
      { label: "إعدادات تستحق المراجعة", anchor: "#settings" },
      { label: "هل تنزيل LM Studio آمن؟", anchor: "#download" },
      { label: "استخدام LM Studio في العمل", anchor: "#work" },
      { label: "بدائل مفتوحة المصدر", anchor: "#alternatives" },
      { label: "الأسئلة الشائعة", anchor: "#faq" },
      { label: "المصادر", anchor: "#sources" },
      { label: "قراءات ذات صلة", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "النقاط الرئيسية",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "يقول LM Studio إنه لا يرسل أي محادثات أو مستندات خارج جهازك، لكن ثغراته الأمنية في 2026 تجعل التحديث وإبقاء الخادم مغلقاً أمرين ضروريين."
          },
          {
            type: "plain-terms",
            text: "تخيّله برنامجاً يشغّل خادم ويب صغيراً على حاسوبك؛ هذا الخادم والنماذج التي تنزّلها هما ما ينبغي حمايته."
          }
        ],
        items: [
          "**الخصوصية:** تقول [سياسة الخصوصية](https://lmstudio.ai/app-privacy)، المحدّثة في 19 أكتوبر 2026، إن التطبيق بلا تتبّع عن بُعد (telemetry) ولا يرسل رسائل أو مستندات.",
          "**الثغرات:** أُصلحت ست ثغرات من 2026 في الإصدار 0.4.16 أو 0.4.22+1؛ ولا تظهر أي منها في قائمة CISA للثغرات المستغَلة فعلياً حتى 23 ديسمبر 2026.",
          "**التحديث:** تعرض صفحة التنزيل الإصدار 0.4.32 (build 3) يوم قراءتنا لها.",
          "**الخادم:** أبقِه على localhost وفعّل المصادقة إن كان لا بد أن تصل إليه أجهزة أخرى."
        ]
      },
      glance: {
        id: "at-a-glance",
        title: "أمان LM Studio في لمحة",
        columns: ["السؤال", "الإجابة"],
        rows: [
          { "السؤال": "هل تُرسَل محادثاتي إلى مكان ما؟", "الإجابة": "ليس مع النماذج المحلية، بحسب السياسة" },
          { "السؤال": "هل فيه تتبّع عن بُعد؟", "الإجابة": "السياسة تنفيه؛ فحص التحديث يرسل الإصدار والنظام وIP" },
          { "السؤال": "هل هو مفتوح المصدر؟", "الإجابة": "الأداة والـ SDK نعم (MIT)؛ التطبيق المكتبي لا" },
          { "السؤال": "هل فيه ثغرات أمنية معروفة؟", "الإجابة": "ست في 2026، أُصلحت كلها بحلول 0.4.22+1" },
          { "السؤال": "هل هو في قائمة CISA للمستغَلة؟", "الإجابة": "لا (الملف بتاريخ 23 ديسمبر 2026)" },
          { "السؤال": "ماذا أفعل؟", "الإجابة": "حدّث، أبقِ الخادم محلياً، واشترط رمزاً" }
        ],
        note: "استناداً إلى الوثائق والتنبيهات العلنية المقروءة في 28 ديسمبر 2026؛ لم تختبر PromptQuorum تطبيق LM Studio.",
        itemHeadings: true
      },
      data: {
        id: "data",
        title: "ما يبقى على جهازك وما يخرج منه",
        content: [
          "**تقول سياسة الخصوصية: «لا يُنقل أيٌّ من رسائلك أو سجلات محادثاتك أو مستنداتك من نظامك أبداً».** وتضيف أن التطبيق لا يتضمن تتبّعاً عن بُعد ولا تتبّعاً خاصاً بالمستخدم. وقد حُدّثت [السياسة](https://lmstudio.ai/app-privacy) في 19 أكتوبر 2026.",
          "ومع ذلك تغادر بعض البيانات جهازك، بحسب السياسة و[دليل العمل دون اتصال](https://lmstudio.ai/docs/app/offline):"
        ],
        items: [
          "**فحوصات التحديث** ترسل إصدار التطبيق ورقم البناء ونظام التشغيل؛ ويرى مزوّد شبكة توصيل المحتوى (CDN) عنوان IP الخاص بك.",
          "**البحث عن النماذج وتنزيلها** يمر عبر البحث داخل التطبيق المدعوم بـ Hugging Face؛ وتقول السياسة إن عبارات البحث تُجهَّل هويتها.",
          "**الخدمات السحابية** مدفوعة واختيارية؛ وتقول السياسة إن المحتوى يُعالَج مؤقتاً ولا يُخزَّن بعد انتهاء الطلب.",
          "**LM Link** يربط أجهزتك الخاصة؛ وتقول [وثائق LM Link](https://lmstudio.ai/docs/lmlink) إن الحركة مشفّرة من طرف إلى طرف عبر Tailscale.",
          "**الحسابات ومركز النماذج** لها [سياسة خصوصية المركز (Hub Privacy Policy)](https://lmstudio.ai/hub-privacy) المنفصلة، السارية من 28 مارس 2025، وتغطي بيانات الحساب والمحتوى الذي تنشره؛ أما الإضافات فلا يغطيها أيٌّ من النصين اللذين قرأناهما.",
          "**Bionic** تطبيق وكلاء مستقل وليس LM Studio. يقول [منشور الإطلاق](https://lmstudio.ai/blog/introducing-lm-studio-bionic) إن النماذج السحابية تعمل على LM Studio Secure Cloud دون الاحتفاظ بأي بيانات؛ ولم نجد سياسة خصوصية منفصلة لـ Bionic."
        ],
        note: "تقول الوثائق إن LM Studio يمكنه العمل دون اتصال كلياً متى توفرت ملفات النماذج؛ فالمحادثة والمحادثة مع المستندات والخادم المحلي تعمل دون إنترنت."
      },
      openSource: {
        id: "open-source",
        title: "هل LM Studio مفتوح المصدر؟",
        content: [
          "**أجزاء منه فقط.** أداة سطر الأوامر [lms](https://github.com/lmstudio-ai/lms) و[JavaScript SDK](https://github.com/lmstudio-ai/lmstudio-js) و[Python SDK](https://github.com/lmstudio-ai/lmstudio-python) و[mlx-engine](https://github.com/lmstudio-ai/mlx-engine) مرخّصة بترخيص MIT على GitHub. أما التطبيق المكتبي فليس له مستودع شيفرة عام، و[شروطه](https://lmstudio.ai/app-terms) مملوكة (غير مفتوحة).",
          "ويعني ذلك أن أحداً من خارج الشركة لا يستطيع قراءة شيفرة التطبيق للتأكد مما تعد به سياسة الخصوصية. فالسياسة بيان يمكن الاعتماد عليه، لا شيء تتحقق منه من الشيفرة المصدرية."
        ]
      },
      flaws: {
        id: "flaws",
        title: "الثغرات الأمنية المعروفة في 2026",
        content: [
          "**نُشرت ست ثغرات في 2026؛ وكلها مُصلحة في الإصدارات الحالية.** جاءت خمس منها من مسابقة Pwn2Own عبر Zero Day Initiative (ZDI)، وواحدة من Pillar Security. يعرض هذا الجدول ما تتيحه كل ثغرة لا كيفية استغلالها.",
          "لا توجد أي من الست في [كتالوج CISA للثغرات المستغَلة المعروفة](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) (الملف بتاريخ 23 ديسمبر 2026)، ولم نجد أي تقرير عن هجمات فعلية."
        ],
        columns: ["CVE (الدرجة)", "ما الذي يتيحه", "الشرط", "أُصلحت في"],
        rows: [
          { "CVE (الدرجة)": "CVE-2026-119979 (8.8)", "ما الذي يتيحه": "تشغيل شيفرة عند الإقلاع التالي", "الشرط": "تنزيل نموذج مُعدّ خصيصاً", "أُصلحت في": "0.4.22+1" },
          { "CVE (الدرجة)": "CVE-2026-133995 (9.8)", "ما الذي يتيحه": "تنفيذ شيفرة عبر مخطط أداة MCP", "الشرط": "خادم يمكن بلوغه عبر الشبكة*", "أُصلحت في": "0.4.16" },
          { "CVE (الدرجة)": "CVE-2026-133994 (9.1)", "ما الذي يتيحه": "إنشاء ملفات خارج صندوق حماية الإضافات", "الشرط": "يتطلب صلاحيات عالية", "أُصلحت في": "0.4.16" },
          { "CVE (الدرجة)": "CVE-2026-133992 (8.1)", "ما الذي يتيحه": "تجاوز المصادقة", "الشرط": "تعقيد هجوم مرتفع", "أُصلحت في": "0.4.16" },
          { "CVE (الدرجة)": "CVE-2026-133989 (6.8)", "ما الذي يتيحه": "كشف معلومات (SSRF)", "الشرط": "تعقيد هجوم مرتفع", "أُصلحت في": "0.4.16" },
          { "CVE (الدرجة)": "CVE-2026-133991 (5.9)", "ما الذي يتيحه": "كشف معلومات", "الشرط": "تعقيد هجوم مرتفع", "أُصلحت في": "0.4.16" }
        ],
        note: "*يذكر [تحليل hol.org](https://hol.org/blog/lm-studio-mcp-rce) وحده أن هذه الثغرة تتطلب «Serve on Local Network»؛ ولا تذكر ZDI ذلك. وتسمّي سجلات CVE الإصدار 0.4.12 وحده متأثراً؛ أما إصلاح 0.4.16 فمصدره [ZDI](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/). تعذّرت قراءة صفحات تفاصيل NVD، لذا جاءت الدرجات من ZDI وVulnCheck ومرآة OpenCVE.",
        itemHeadings: true
      },
      flawsNotes: {
        id: "flaws-notes",
        title: "ما قالته الشركة عن الإصلاحات",
        content: [
          "**لم نجد أي تنبيه أمني من الشركة.** يقول [سجل تغييرات 0.4.16](https://lmstudio.ai/changelog/lmstudio-v0.4.16) فقط «Security hardening»، ولا يتضمن سجل 0.4.22 أي بند أمني. ويقول [تقرير Vanta](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio) إن ثغرة تنزيل النماذج أُبلغ عنها في 26 أغسطس 2026 وأُصلحت خلال يومين.",
          "أي إصدار من 0.4.22+1 فصاعداً يتضمن الإصلاحات الستة كلها. حدّث من داخل التطبيق أو من [صفحة التنزيل الرسمية](https://lmstudio.ai/download)."
        ]
      },
      settings: {
        id: "settings",
        title: "إعدادات تستحق المراجعة",
        content: ["**يتركز معظم الخطر في الخادم المحلي، فراجع هذه الإعدادات أولاً.** تطابق الأسماء أدناه [وثائق إعدادات الخادم](https://lmstudio.ai/docs/developer/core/server/settings) في 28 ديسمبر 2026."],
        items: [
          "**التحديث.** ثبّت الإصدار الحالي قبل أي شيء آخر.",
          "**Serve on Local Network (التشغيل على الشبكة المحلية).** أبقِه معطّلاً ما لم يكن لا بد أن يصل جهاز آخر إلى الخادم؛ فعند تفعيله يرتبط LM Studio بعنوان غير localhost، بحسب [وثائق الشبكة](https://lmstudio.ai/docs/developer/core/server/serve-on-network).",
          "**Require Authentication (اشتراط المصادقة).** فعّله وأنشئ رمز API ضمن Manage Tokens (إدارة الرموز) إن كان الخادم يمكن بلوغه من أجهزة أخرى؛ وتصف [وثائق المصادقة](https://lmstudio.ai/docs/developer/core/authentication) رموز Bearer (من الإصدار 0.4.0 فصاعداً).",
          "**Allow per-request MCPs (السماح بخوادم MCP لكل طلب) وAllow calling servers from mcp.json (السماح باستدعاء الخوادم من mcp.json).** أبقِ معطّلاً ما لا تستخدمه. تحذّر [وثائق MCP](https://lmstudio.ai/docs/app/mcp) من أن خوادم MCP غير الموثوقة قد تشغّل شيفرة وتقرأ ملفات محلية وتستخدم شبكتك.",
          "**الإضافات.** أزل أي إضافة لا تعرف كاتبها.",
          "**النماذج.** نزّل فقط من ناشرين تثق بهم."
        ]
      },
      download: {
        id: "download",
        title: "هل تنزيل LM Studio آمن؟",
        content: [
          "**نعم، إذا استخدمت النطاق الرسمي.** المثبّتات موجودة في [lmstudio.ai/download](https://lmstudio.ai/download)؛ لا تستخدم مواقع النسخ المرآتية ولا الروابط الواردة في الإعلانات أو مشاركات المنتديات.",
          "لم نعثر في صفحات الشركة التي قرأناها على بيان عن توقيع الشيفرة أو التوثيق (notarization)، ولا على تحذير من مواقع تنزيل مزيفة. قبل التثبيت، تحقق مما يعرضه نظام التشغيل عن ناشر الملف، وقارن الإصدار بما في صفحة التنزيل."
        ]
      },
      work: {
        id: "work",
        title: "استخدام LM Studio في العمل",
        content: [
          "**تسمح شروط التطبيق المكتبي الحالية بالاستخدام التجاري.** تمنح [شروط الخدمة](https://lmstudio.ai/app-terms) (نسخة بتاريخ 23 أغسطس 2026) ترخيصاً «حصراً لأغراضك الشخصية و/أو أغراض عملك الداخلية»، وتمنع بيع التطبيق أو ترخيصه من الباطن أو تقديمه كخدمة.",
          "وتبقى قواعد جهة عملك الخاصة بتثبيت البرامج والتعامل مع البيانات سارية. وهذا ليس استشارة قانونية."
        ]
      },
      alternatives: {
        id: "alternatives",
        title: "بدائل مفتوحة المصدر",
        content: ["**إن أردت شيفرة تستطيع فحصها، فهذه المشاريع تنشر شيفرتها.** التراخيص مأخوذة من كل مستودع رسمي، وقد قُرئت في 28 ديسمبر 2026."],
        columns: ["التطبيق", "الترخيص", "ملاحظة"],
        rows: [
          { "التطبيق": "[Jan](/ar/power-local-llm/jan-review)", "الترخيص": "Apache 2.0", "ملاحظة": "تطبيق محادثة مكتبي" },
          { "التطبيق": "[Ollama](/ar/power-local-llm/ollama-review)", "الترخيص": "MIT", "ملاحظة": "يرتبط الخادم بـ 127.0.0.1 افتراضياً" },
          { "التطبيق": "[llama.cpp](/ar/power-local-llm/llama-cpp-explained)", "الترخيص": "MIT", "ملاحظة": "محرك بوضع خادم" },
          { "التطبيق": "[GPT4All](/ar/power-local-llm/gpt4all-review)", "الترخيص": "MIT", "ملاحظة": "آخر إصدار رأيناه: يوليو 2024" },
          { "التطبيق": "[Open WebUI](https://github.com/open-webui/open-webui)", "الترخيص": "مخصص، مع الإبقاء على العلامة", "ملاحظة": "واجهة ويب للخوادم المحلية" }
        ],
        itemHeadings: true
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل LM Studio فيروس؟",
            a: "لا شيء مما قرأناه يوحي بذلك. الخطر الفعلي هو مواقع التنزيل المزيفة، لذا استخدم lmstudio.ai وحده."
          },
          {
            q: "هل يعمل LM Studio دون اتصال بالإنترنت؟",
            a: "نعم. تقول الوثائق إنه يمكنه العمل دون اتصال كلياً متى توفرت ملفات النماذج، لكن البحث والتنزيل وفحص التحديثات تحتاج إلى الإنترنت."
          },
          {
            q: "هل LM Studio Bionic آمن؟",
            a: "Bionic تطبيق منفصل. يقول منشور إطلاقه إن النماذج السحابية لا تحتفظ بالبيانات ولا تتدرب عليها، لكن هذا ادعاء من الشركة ولم نجد سياسة خصوصية منفصلة لـ Bionic. أما النماذج المحلية فتبقى على جهازك."
          },
          {
            q: "هل LM Studio أكثر أماناً من Ollama؟",
            a: "لا تحسم الوثائق وحدها هذا السؤال. Ollama مرخّص بترخيص MIT وتقول [الأسئلة الشائعة](https://docs.ollama.com/faq) الخاصة به إنه يرتبط افتراضياً بـ 127.0.0.1 على المنفذ 11434؛ أما التطبيق المكتبي لـ LM Studio فمغلق المصدر. لم نراجع في هذه الصفحة السجل الأمني لـ Ollama نفسه."
          },
          {
            q: "هل أتوقف عن استخدام LM Studio؟",
            a: "لا، ما دمت على إصدار حديث والخادم مغلق. ابقَ على إصدار قديم فقط إذا كان لا يتصل بأي شبكة ولا يحمّل نماذج غير موثوقة، وهذا يصعب ضمانه."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[سياسة خصوصية تطبيق LM Studio المكتبي](https://lmstudio.ai/app-privacy)، المحدّثة في 19 أكتوبر 2026، و[سياسة خصوصية المركز](https://lmstudio.ai/hub-privacy) و[شروط التطبيق المكتبي](https://lmstudio.ai/app-terms)، نسخة 23 أغسطس 2026.",
          "وثائق LM Studio: [العمل دون اتصال](https://lmstudio.ai/docs/app/offline)، [إعدادات الخادم](https://lmstudio.ai/docs/developer/core/server/settings)، [المصادقة](https://lmstudio.ai/docs/developer/core/authentication)، [MCP](https://lmstudio.ai/docs/app/mcp).",
          "[LM Studio على GitHub](https://github.com/lmstudio-ai)، وقد قُرئت التراخيص في 28 ديسمبر 2026.",
          "تنبيهات Zero Day Initiative [من ZDI-26-1117 إلى ZDI-26-1121](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/)، المنشورة في 24 نوفمبر 2026.",
          "[تنبيه VulnCheck بشأن CVE-2026-119979](https://www.vulncheck.com/advisories/lm-studio-before-0.4.22-1-path-traversal-via-model-downloader) و[تقرير Vanta](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio).",
          "[تحليل hol.org لثغرة MCP](https://hol.org/blog/lm-studio-mcp-rce).",
          "[ملف CISA للثغرات المستغَلة المعروفة](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json)، بتاريخ 23 ديسمبر 2026.",
          "[الأسئلة الشائعة لـ Ollama](https://docs.ollama.com/faq) و[سياسة خصوصية Ollama](https://ollama.com/privacy)."
        ]
      },
      related: {
        id: "related",
        title: "قراءات ذات صلة",
        items: [
          "[قائمة التحقق من أمان وخصوصية النماذج اللغوية المحلية](/ar/local-llms/local-llm-security-privacy-checklist) للاحتياطات العامة.",
          "[مراجعة LM Studio](/ar/power-local-llm/lm-studio-review) للميزات والإعداد.",
          "[مقارنة المثبّتات بنقرة واحدة](/ar/local-llms/local-llm-one-click-installers) لإعدادات محلية سهلة.",
          "[Ollama مقابل LM Studio](/ar/prompt-bites/ollama-vs-lm-studio) باختصار."
        ]
      }
    }
  },
  ko: {
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-28",
    dateModified: "2026-12-28",
    next_refresh_due: "2027-03-28",
    theme: "Getting Started",
    title: "LM Studio는 안전합니까? 개인정보, 보안 취약점, 설정 (2026)",
    seoTitle: "LM Studio 안전한가? 개인정보·취약점·설정 (2026)",
    metaDescription: "LM Studio는 로컬 채팅을 내 컴퓨터에 두지만 구버전에는 심각한 보안 취약점이 있습니다. 전송되는 데이터, 업데이트, 확인할 설정을 정리했습니다.",
    intro: "LM Studio는 AI 모델을 내 컴퓨터에서 실행하는 데스크톱 앱입니다. 이 페이지는 설치해서 계속 써도 안전한지 답합니다. 개발사의 개인정보 처리방침이 말하는 기기 밖 전송 항목, 2026년에 보고된 보안 취약점, 확인할 설정을 다룹니다. 개발사 문서, 공개 보안 권고, CISA 목록을 2026년 12월 28일에 확인한 내용을 바탕으로 합니다. PromptQuorum은 이 페이지를 위해 LM Studio를 테스트하지 않았습니다.",
    readTime: "8분 읽기",
    educationalLevel: "Beginner",
    primaryTerm: "Is LM Studio safe",
    targetKeywords: ["lm studio 안전한가", "lm studio 개인정보", "lm studio 보안", "lm studio 취약점", "lm studio 텔레메트리", "lm studio 오픈소스", "lm studio bionic 안전"],
    leadAnswerBlock: "**로컬 모델의 경우 LM Studio 개인정보 처리방침은 채팅과 문서가 사용자 기기에 머문다고 밝힙니다. 최신 버전을 사용하고 로컬 서버를 외부에 노출하지 않을 때에 한해 어느 정도 안전하다고 볼 수 있습니다.**",
    toc: [
      { label: "핵심 내용", anchor: "#tldr" },
      { label: "LM Studio 안전성 한눈에 보기", anchor: "#at-a-glance" },
      { label: "내 컴퓨터에 남는 데이터와 밖으로 나가는 데이터", anchor: "#data" },
      { label: "LM Studio는 오픈소스입니까?", anchor: "#open-source" },
      { label: "2026년에 알려진 보안 취약점", anchor: "#flaws" },
      { label: "확인할 설정", anchor: "#settings" },
      { label: "LM Studio 다운로드는 안전합니까?", anchor: "#download" },
      { label: "업무에서 LM Studio 사용하기", anchor: "#work" },
      { label: "오픈소스 대안", anchor: "#alternatives" },
      { label: "자주 묻는 질문", anchor: "#faq" },
      { label: "출처", anchor: "#sources" },
      { label: "관련 읽을거리", anchor: "#related" }
    ],
    sections: {
      tldr: {
        id: "tldr",
        title: "핵심 내용",
        isTldr: true,
        snippetBlocks: [
          {
            type: "one-sentence",
            text: "LM Studio는 채팅이나 문서를 기기 밖으로 보내지 않는다고 밝히지만, 2026년의 보안 취약점 때문에 업데이트와 서버 차단이 필요합니다."
          },
          {
            type: "plain-terms",
            text: "내 컴퓨터에서 작은 웹 서버를 실행하는 프로그램이라고 생각하면 됩니다. 보호해야 할 대상은 그 서버와 내려받은 모델입니다."
          }
        ],
        items: [
          "**개인정보:** 2026년 10월 19일에 마지막으로 갱신된 [개인정보 처리방침](https://lmstudio.ai/app-privacy)은 앱에 텔레메트리가 없고 메시지나 문서를 전송하지 않는다고 밝힙니다.",
          "**취약점:** 2026년의 취약점 6건은 0.4.16 또는 0.4.22+1에서 수정되었으며, 2026년 12월 23일 기준 CISA 악용 확인 목록에는 없습니다.",
          "**업데이트:** 확인한 날 다운로드 페이지에는 0.4.32(빌드 3)가 올라 있었습니다.",
          "**서버:** localhost에만 열어 두고, 다른 기기가 접속해야 한다면 인증을 켜십시오."
        ]
      },
      glance: {
        id: "at-a-glance",
        title: "LM Studio 안전성 한눈에 보기",
        columns: ["질문", "답변"],
        rows: [
          { "질문": "채팅이 어딘가로 전송됩니까?", "답변": "로컬 모델은 아니라고 방침이 밝힘" },
          { "질문": "텔레메트리가 있습니까?", "답변": "방침은 없음; 업데이트 확인은 버전, OS, IP 전송" },
          { "질문": "오픈소스입니까?", "답변": "CLI와 SDK는 예(MIT); 데스크톱 앱은 아니오" },
          { "질문": "알려진 보안 취약점은?", "답변": "2026년 6건, 모두 0.4.22+1에서 수정" },
          { "질문": "CISA 악용 목록에 있습니까?", "답변": "아니오(2026년 12월 23일자 피드)" },
          { "질문": "무엇을 해야 합니까?", "답변": "업데이트, 서버는 로컬만, 토큰 요구" }
        ],
        note: "2026년 12월 28일에 확인한 문서와 공개 보안 권고를 바탕으로 합니다. PromptQuorum은 LM Studio를 테스트하지 않았습니다.",
        itemHeadings: true
      },
      data: {
        id: "data",
        title: "내 컴퓨터에 남는 데이터와 밖으로 나가는 데이터",
        content: [
          "**개인정보 처리방침은 “사용자의 메시지, 채팅 기록, 문서는 어떤 경우에도 시스템 밖으로 전송되지 않는다”고 밝힙니다.** 또한 애플리케이션에 텔레메트리나 사용자별 추적이 없다고 합니다. [방침](https://lmstudio.ai/app-privacy)의 마지막 갱신일은 2026년 10월 19일입니다.",
          "방침과 [오프라인 가이드](https://lmstudio.ai/docs/app/offline)에 따르면 일부 트래픽은 여전히 컴퓨터 밖으로 나갑니다."
        ],
        items: [
          "**업데이트 확인**은 앱 버전과 빌드, 운영체제를 보내며, CDN 제공업체는 사용자의 IP 주소를 볼 수 있습니다.",
          "**모델 검색과 다운로드**는 Hugging Face를 기반으로 한 앱 내 검색을 거치며, 방침은 검색어가 익명 처리된다고 밝힙니다.",
          "**클라우드 서비스**는 유료이며 선택 사항입니다. 방침은 콘텐츠가 일시적으로만 처리되고 요청 후에는 저장되지 않는다고 밝힙니다.",
          "**LM Link**는 사용자의 기기끼리 연결합니다. [LM Link 문서](https://lmstudio.ai/docs/lmlink)는 트래픽이 Tailscale을 통해 종단 간 암호화된다고 밝힙니다.",
          "**계정과 모델 허브**는 별도의 [Hub 개인정보 처리방침](https://lmstudio.ai/hub-privacy)(2025년 3월 28일 시행)이 계정 정보와 게시한 콘텐츠를 다루며, 플러그인은 우리가 읽은 두 문서 어느 쪽에서도 다루지 않습니다.",
          "**Bionic**은 LM Studio가 아니라 별도의 에이전트 앱입니다. [출시 글](https://lmstudio.ai/blog/introducing-lm-studio-bionic)은 클라우드 모델이 데이터 보존 없이 LM Studio Secure Cloud에서 실행된다고 밝히지만, 별도의 Bionic 개인정보 처리방침은 찾지 못했습니다."
        ],
        note: "문서에 따르면 모델 파일만 있으면 LM Studio는 완전히 오프라인으로 작동할 수 있으며, 채팅, 문서 채팅, 로컬 서버가 오프라인에서 동작합니다."
      },
      openSource: {
        id: "open-source",
        title: "LM Studio는 오픈소스입니까?",
        content: [
          "**일부만 그렇습니다.** 명령줄 도구 [lms](https://github.com/lmstudio-ai/lms), [JavaScript SDK](https://github.com/lmstudio-ai/lmstudio-js), [Python SDK](https://github.com/lmstudio-ai/lmstudio-python), [mlx-engine](https://github.com/lmstudio-ai/mlx-engine)은 GitHub에서 MIT 라이선스로 공개되어 있습니다. 데스크톱 앱은 공개 소스 저장소가 없으며 [약관](https://lmstudio.ai/app-terms)도 독점 약관입니다.",
          "따라서 회사 밖의 누구도 앱 코드를 읽어 개인정보 처리방침의 약속을 확인할 수 없습니다. 방침은 신뢰해야 하는 진술일 뿐, 소스로 검증할 수 있는 것이 아닙니다."
        ]
      },
      flaws: {
        id: "flaws",
        title: "2026년에 알려진 보안 취약점",
        content: [
          "**2026년에 취약점 6건이 공개되었으며, 모두 현재 버전에서 수정되었습니다.** 5건은 Zero Day Initiative(ZDI)를 통한 Pwn2Own 대회에서, 1건은 Pillar Security에서 나왔습니다. 아래 표는 각 취약점이 무엇을 허용하는지만 적었으며, 방법은 적지 않았습니다.",
          "6건 모두 [CISA 악용 확인 취약점 목록](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)(2026년 12월 23일자 피드)에 없으며, 실제 공격이 있었다는 보고도 찾지 못했습니다."
        ],
        columns: ["CVE (점수)", "허용되는 동작", "조건", "수정 버전"],
        rows: [
          { "CVE (점수)": "CVE-2026-119979 (8.8)", "허용되는 동작": "다음 실행 시 코드 실행", "조건": "조작된 모델을 내려받을 때", "수정 버전": "0.4.22+1" },
          { "CVE (점수)": "CVE-2026-133995 (9.8)", "허용되는 동작": "MCP 도구 스키마로 코드 실행", "조건": "네트워크에서 접근 가능한 서버*", "수정 버전": "0.4.16" },
          { "CVE (점수)": "CVE-2026-133994 (9.1)", "허용되는 동작": "플러그인 샌드박스 밖에 파일 생성", "조건": "높은 권한 필요", "수정 버전": "0.4.16" },
          { "CVE (점수)": "CVE-2026-133992 (8.1)", "허용되는 동작": "인증 우회", "조건": "공격 복잡도 높음", "수정 버전": "0.4.16" },
          { "CVE (점수)": "CVE-2026-133989 (6.8)", "허용되는 동작": "정보 노출(SSRF)", "조건": "공격 복잡도 높음", "수정 버전": "0.4.16" },
          { "CVE (점수)": "CVE-2026-133991 (5.9)", "허용되는 동작": "정보 노출", "조건": "공격 복잡도 높음", "수정 버전": "0.4.16" }
        ],
        note: "*이 취약점에 “Serve on Local Network”(로컬 네트워크에서 서비스)가 필요하다고 밝힌 곳은 [hol.org 분석](https://hol.org/blog/lm-studio-mcp-rce)뿐이며, ZDI는 이를 명시하지 않습니다. CVE 기록은 영향받는 버전으로 0.4.12만 적었고, 0.4.16 수정은 [ZDI](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/)에서 나온 정보입니다. NVD 상세 페이지는 읽을 수 없어 점수는 ZDI, VulnCheck, OpenCVE 미러에서 가져왔습니다.",
        itemHeadings: true
      },
      flawsNotes: {
        id: "flaws-notes",
        title: "수정에 대해 개발사가 밝힌 내용",
        content: [
          "**개발사의 보안 권고는 찾지 못했습니다.** [0.4.16 변경 내역](https://lmstudio.ai/changelog/lmstudio-v0.4.16)에는 “Security hardening”(보안 강화)이라고만 적혀 있고, 0.4.22 변경 내역에는 보안 항목이 없습니다. [Vanta 분석](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio)은 모델 다운로드 취약점이 2026년 8월 26일에 보고되어 이틀 안에 수정되었다고 밝힙니다.",
          "0.4.22+1 이후의 모든 버전에는 6건의 수정이 모두 들어 있습니다. 앱에서 또는 [공식 다운로드 페이지](https://lmstudio.ai/download)에서 업데이트하십시오."
        ]
      },
      settings: {
        id: "settings",
        title: "확인할 설정",
        content: ["**위험의 대부분은 로컬 서버에 있으므로 이 설정부터 확인하십시오.** 아래 항목 이름은 2026년 12월 28일 기준 [서버 설정 문서](https://lmstudio.ai/docs/developer/core/server/settings)와 일치합니다."],
        items: [
          "**업데이트.** 무엇보다 먼저 최신 버전을 설치하십시오.",
          "**Serve on Local Network(로컬 네트워크에서 서비스).** 다른 기기가 서버에 접속해야 하는 경우가 아니라면 꺼 두십시오. 켜면 [네트워크 문서](https://lmstudio.ai/docs/developer/core/server/serve-on-network)에 따라 LM Studio가 localhost가 아닌 주소에 바인딩됩니다.",
          "**Require Authentication(인증 요구).** 서버를 다른 기기에서 접근할 수 있다면 켜고 Manage Tokens(토큰 관리)에서 API 토큰을 만드십시오. [인증 문서](https://lmstudio.ai/docs/developer/core/authentication)는 Bearer 토큰(0.4.0 이상)을 설명합니다.",
          "**Allow per-request MCPs와 Allow calling servers from mcp.json.** 쓰지 않는 항목은 꺼 두십시오. [MCP 문서](https://lmstudio.ai/docs/app/mcp)는 신뢰할 수 없는 MCP 서버가 코드를 실행하고, 로컬 파일을 읽고, 사용자의 네트워크를 사용할 수 있다고 경고합니다.",
          "**플러그인.** 제작자를 모르는 플러그인은 제거하십시오.",
          "**모델.** 신뢰하는 게시자의 모델만 내려받으십시오."
        ]
      },
      download: {
        id: "download",
        title: "LM Studio 다운로드는 안전합니까?",
        content: [
          "**공식 도메인을 사용한다면 그렇습니다.** 설치 파일은 [lmstudio.ai/download](https://lmstudio.ai/download)에 있으며, 미러 사이트나 광고, 포럼 글의 링크는 사용하지 마십시오.",
          "우리가 읽은 개발사 페이지에서는 코드 서명이나 공증에 관한 설명을 찾지 못했고, 가짜 다운로드 사이트에 대한 경고도 찾지 못했습니다. 설치 전에 운영체제가 표시하는 파일 게시자를 확인하고, 버전을 다운로드 페이지와 비교하십시오."
        ]
      },
      work: {
        id: "work",
        title: "업무에서 LM Studio 사용하기",
        content: [
          "**현재 데스크톱 앱 약관은 업무용 사용을 허용합니다.** [서비스 약관](https://lmstudio.ai/app-terms)(2026년 8월 23일자 버전)은 “사용자의 개인적 및/또는 내부 업무 목적에 한하여” 사용하는 라이선스를 부여하며, 앱의 판매, 재라이선스, 서비스로 제공하는 것을 금지합니다.",
          "소프트웨어 설치와 데이터 처리에 관한 소속 회사의 자체 규정도 여전히 적용됩니다. 이는 법률 자문이 아닙니다."
        ]
      },
      alternatives: {
        id: "alternatives",
        title: "오픈소스 대안",
        content: ["**직접 살펴볼 수 있는 코드를 원한다면 코드를 공개한 다음 프로젝트들이 있습니다.** 라이선스는 2026년 12월 28일에 각 공식 저장소에서 확인한 내용입니다."],
        columns: ["앱", "라이선스", "비고"],
        rows: [
          { "앱": "[Jan](/ko/power-local-llm/jan-review)", "라이선스": "Apache 2.0", "비고": "데스크톱 채팅 앱" },
          { "앱": "[Ollama](/ko/power-local-llm/ollama-review)", "라이선스": "MIT", "비고": "서버는 기본적으로 127.0.0.1에 바인딩" },
          { "앱": "[llama.cpp](/ko/power-local-llm/llama-cpp-explained)", "라이선스": "MIT", "비고": "서버 모드가 있는 엔진" },
          { "앱": "[GPT4All](/ko/power-local-llm/gpt4all-review)", "라이선스": "MIT", "비고": "확인한 최신 릴리스: 2024년 7월" },
          { "앱": "[Open WebUI](https://github.com/open-webui/open-webui)", "라이선스": "커스텀, 브랜딩 유지", "비고": "로컬 서버용 웹 인터페이스" }
        ],
        itemHeadings: true
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "LM Studio는 바이러스입니까?",
            a: "그렇다고 볼 만한 내용은 읽지 못했습니다. 위험은 가짜 다운로드 사이트이므로 lmstudio.ai만 이용하십시오."
          },
          {
            q: "LM Studio는 오프라인에서 작동합니까?",
            a: "네. 문서에 따르면 모델 파일만 있으면 완전히 오프라인으로 작동할 수 있지만, 검색, 다운로드, 업데이트 확인에는 인터넷이 필요합니다."
          },
          {
            q: "LM Studio Bionic은 안전합니까?",
            a: "Bionic은 별도의 앱입니다. 출시 글은 클라우드 모델이 데이터를 보관하지 않고 학습에도 쓰지 않는다고 밝히지만, 이는 개발사의 주장이며 별도의 Bionic 개인정보 처리방침은 찾지 못했습니다. 로컬 모델은 사용자 기기에 머뭅니다."
          },
          {
            q: "LM Studio가 Ollama보다 안전합니까?",
            a: "문서만으로는 결론을 낼 수 없습니다. Ollama는 MIT 라이선스이며 [FAQ](https://docs.ollama.com/faq)는 기본적으로 127.0.0.1의 11434 포트에 바인딩된다고 밝힙니다. LM Studio의 데스크톱 앱은 비공개 소스입니다. 이 페이지에서는 Ollama 자체의 보안 이력을 검토하지 않았습니다."
          },
          {
            q: "LM Studio 사용을 중단해야 합니까?",
            a: "최신 버전을 쓰고 서버를 닫아 두었다면 그럴 필요는 없습니다. 구버전은 네트워크나 신뢰할 수 없는 모델을 전혀 접하지 않는 경우에만 유지할 수 있는데, 이를 보장하기는 어렵습니다."
          }
        ]
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[LM Studio 데스크톱 앱 개인정보 처리방침](https://lmstudio.ai/app-privacy)(2026년 10월 19일 갱신), [Hub 개인정보 처리방침](https://lmstudio.ai/hub-privacy), [데스크톱 앱 약관](https://lmstudio.ai/app-terms)(2026년 8월 23일자 버전).",
          "LM Studio 문서: [오프라인 사용](https://lmstudio.ai/docs/app/offline), [서버 설정](https://lmstudio.ai/docs/developer/core/server/settings), [인증](https://lmstudio.ai/docs/developer/core/authentication), [MCP](https://lmstudio.ai/docs/app/mcp).",
          "[GitHub의 LM Studio](https://github.com/lmstudio-ai), 라이선스는 2026년 12월 28일에 확인.",
          "Zero Day Initiative 보안 권고 [ZDI-26-1117 ~ ZDI-26-1121](https://www.zerodayinitiative.com/advisories/ZDI-26-1121/), 2026년 11월 24일 공개.",
          "[CVE-2026-119979에 대한 VulnCheck 권고](https://www.vulncheck.com/advisories/lm-studio-before-0.4.22-1-path-traversal-via-model-downloader)와 [Vanta 분석](https://www.vanta.com/resources/download-a-model-install-a-backdoor-persistent-code-execution-in-lm-studio).",
          "[MCP 취약점에 대한 hol.org 분석](https://hol.org/blog/lm-studio-mcp-rce).",
          "[CISA 악용 확인 취약점 피드](https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json), 2026년 12월 23일자.",
          "[Ollama FAQ](https://docs.ollama.com/faq)와 [Ollama 개인정보 처리방침](https://ollama.com/privacy)."
        ]
      },
      related: {
        id: "related",
        title: "관련 읽을거리",
        items: [
          "일반적인 보호 수단은 [로컬 LLM 보안 및 개인정보 체크리스트](/ko/local-llms/local-llm-security-privacy-checklist)를 참조하십시오.",
          "기능과 설정은 [LM Studio 리뷰](/ko/power-local-llm/lm-studio-review)를 참조하십시오.",
          "쉬운 로컬 설치는 [원클릭 설치 프로그램 비교](/ko/local-llms/local-llm-one-click-installers)를 참조하십시오.",
          "간단한 비교는 [Ollama vs LM Studio](/ko/prompt-bites/ollama-vs-lm-studio)를 참조하십시오."
        ]
      }
    }
  },
};
