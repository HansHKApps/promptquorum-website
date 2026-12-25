// Aiden Review (Taracod)
// Slug: aiden-review
// Sources read 2026-12-25, no hands-on testing: github.com/taracodlabs/aiden (README, SECURITY.md, docs/INSTALLATION.md, docs/guided-start.md,
// installer/legal-fns.js privacy text, release v4.22.0, advisory GHSA-gr4q-897j-4hcm, issue 94) and the npm registry entries aiden / aiden-runtime.
// aiden.taracod.com refused an automated fetch (403), so no claim rests on the site itself. Free tool: no prices to localise. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://github.com/taracodlabs/aiden",
    nugget: {
      angle: "install aiden-runtime, not npm aiden",
      fact: "The repository install guide shows `npm install -g aiden`, but that npm name is an unrelated package (ebeloded/aiden 0.0.3); the project publishes aiden-runtime.",
      sourceUrl: "https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md",
      readDate: "2026-12-25",
    },
    designSkin: "hub",
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    title: "Aiden Review: Install aiden-runtime, Not npm aiden",
    seoTitle: "Aiden Review: Install aiden-runtime, Not npm aiden",
    intro: "Aiden is an open-source agent from [Taracod](https://aiden.taracod.com) that works with your files, terminal and browser and can run on local models through Ollama. Version 4.22.0 was published on 7 December 2026, which is also its last upstream update. This review rests on the project repository and the npm registry, read on 25 December 2026; PromptQuorum has not installed or tested Aiden.",
    metaDescription: "Aiden review: the npm package is aiden-runtime, not aiden. Windows x64 release, Ollama for local models, permissions, privacy statements and limits.",
    twitterDescription: "Aiden review: the npm package is aiden-runtime, not aiden. Windows x64 release, Ollama for local models, permissions, privacy statements and limits.",
    audience: "People who want an agent that acts on their computer and need to know the right package, the supported platform and what leaves the machine.",
    readTime: "6 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "aiden review",
    targetKeywords: [
      "aiden review",
      "aiden runtime",
      "aiden ai agent",
      "aiden ollama",
      "aiden local ai agent",
      "taracod aiden",
      "aiden npm install",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
    ],
    leadAnswerBlock: "**Aiden is installed with `npm install -g aiden-runtime`.** **The repository’s [install guide](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md) still shows `npm install -g aiden`, and that npm name belongs to an unrelated package from another developer.**",
    quickAnswerTop: {
      en: {
        question: "Which command installs Aiden?",
        answer: "The README and the v4.22.0 release notes name the package aiden-runtime. The shorter npm name aiden points to a different project.",
        bullets: [
          "Needs Node.js 20 or 22.",
          "The qualified release is for Windows x64.",
          "Local models run through Ollama.",
          "The runtime is licensed under AGPL-3.0.",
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
        label: "Before You Install Aiden",
        anchor: "before-you-install",
      },
      {
        label: "What Is Aiden?",
        anchor: "what-is-aiden",
      },
      {
        label: "Get It",
        anchor: "get-it",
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
            text: "Aiden is a command-line and browser-based agent that plans multi-step jobs and carries them out with tools on your computer.",
          },
          {
            type: "plain-terms",
            text: "You give it a goal, it uses your files, shell and browser to work on it, and it asks for approval on riskier steps.",
          },
        ],
        items: [
          "Maintenance: version 4.22.0 of 7 December 2026 is current, so no stale-project warning applies.",
          "Interface: the `aiden` terminal client, or a browser Workbench started with `aiden web`.",
          "Desktop app: the v4.22.0 release attaches no desktop installer.",
          "Security: releases from 4.0.0 up to 4.21.2 had a flaw in the network address guard.",
          "Maker: built by one developer, Shiva Deore, under the Taracod name.",
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the repository, its release notes and advisory, and the npm registry. PromptQuorum has not run Aiden, so reliability and answer quality are not assessed.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Aiden",
        content: "**Check the package name, your operating system and the permissions before the first run.**",
        items: [
          "Package name: use [aiden-runtime](https://www.npmjs.com/package/aiden-runtime). The npm package named [aiden](https://www.npmjs.com/package/aiden) is version 0.0.3 from a different repository.",
          "Known problem: an [open user report](https://github.com/taracodlabs/aiden/issues/94) from July 2026, filed against v4.14.3, says an Ollama-only setup was rejected for lacking a cloud API key. We did not check whether it still happens.",
          "Be careful: the README says Aiden can read and write files, run shell commands, access the web and operate applications; it advises backups and limited credentials.",
          "Alternatives: [goose](/power-local-llm/goose-review) if you want a terminal and desktop agent, [OpenHands](/power-local-llm/openhands-review) if the job is mainly software development.",
          "What this page adds: the package-name mismatch, the platform status and the data statements in one place.",
        ],
        note: "Read on 25 December 2026.",
      },
      overview: {
        id: "what-is-aiden",
        title: "What Is Aiden?",
        content: [
          "**Aiden is an agent runtime that tracks each job from plan to approval, execution and verification.** The README says a finished command alone does not count as success; the runtime keeps evidence and records a verdict.",
          "It ships as an npm package from [taracodlabs/aiden](https://github.com/taracodlabs/aiden). Providers include hosted services, custom OpenAI-compatible endpoints and Ollama.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Get It",
        content: [
          "**Aiden is a Node.js package, so installing it takes a terminal.**",
        ],
        columns: [
          "Option",
          "How to get it",
        ],
        rows: [
          {
            Option: "Install",
            "How to get it": "`npm install -g aiden-runtime`, then `aiden` or `aiden web`",
          },
          {
            Option: "Version",
            "How to get it": "4.22.0, last upstream update 7 December 2026",
          },
          {
            Option: "Release notes",
            "How to get it": "[v4.22.0 on GitHub](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0)",
          },
          {
            Option: "Website",
            "How to get it": "[aiden.taracod.com](https://aiden.taracod.com)",
          },
          {
            Option: "Source code",
            "How to get it": "[GitHub](https://github.com/taracodlabs/aiden)",
          },
          {
            Option: "Privacy policy",
            "How to get it": "[Text in the repository](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js), effective 1 April 2026",
          },
          {
            Option: "Price",
            "How to get it": "Free; you pay any cloud provider you connect",
          },
        ],
        note: "Release notes mark signed desktop installers and native Linux and macOS distributions as separate tracks. Ubuntu under WSL2 passed an installation smoke check. Back up your profile before upgrading.",
      },
      features: {
        id: "key-features",
        title: "Features Confirmed by the Sources",
        content: [
          "**These points come from the README and release notes; none was tested here.**",
        ],
        items: [
          "**Tools.** Files, shell commands, code, browser workflows, APIs, MCP servers and messaging channels.",
          "**Approvals.** Actions are tiered by risk; an Auto mode follows the saved autonomy policy and keeps required approvals.",
          "**Sandbox controls.** On by default, with optional Docker-backed execution; the variable `AIDEN_SANDBOX=0` switches the supported controls off.",
          "**Memory and history.** Jobs, artifacts and results can be reopened after a restart.",
          "**Background daemon.** Opt-in triggers for files, schedules, email and webhooks, bound to 127.0.0.1 by default.",
          "**Coming soon.** Aiden Cloud Pro and Pro Plus are announced but not available.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Data Flow and Privacy",
        content: [
          "**The repository’s [privacy policy text](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js) says Taracod does not collect conversations, files, usage data, analytics or telemetry, only the email address used to send a download link.** With Ollama, it says, AI processing stays on your machine.",
          "With a cloud model, the provider receives the conversation and tool context. The [guided-start notes](https://github.com/taracodlabs/aiden/blob/main/docs/guided-start.md) add that local model processing does not switch off every network feature, and the client also checks for updates unless you disable that.",
        ],
        callouts: [
          {
            type: "note",
            text: "These are the maker’s statements. PromptQuorum did not inspect the app’s network traffic.",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference",
        ],
        rows: [
          {
            App: "[goose](/power-local-llm/goose-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Agent with terminal and desktop interfaces that works with Ollama or cloud APIs",
          },
          {
            App: "[OpenHands](/power-local-llm/openhands-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Focused on software engineering tasks",
          },
          {
            App: "[Agent Zero](/power-local-llm/agent-zero-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Autonomous agent with coding ability",
          },
          {
            App: "[OpenClaw](/power-local-llm/openclaw-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Orchestration framework for agent workflows",
          },
        ],
        note: "Price, license and platforms are taken from each tool’s directory entry; check the project page before choosing.",
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Does Aiden work without internet access?",
            a: "Only the model part can be kept local through Ollama. Web research, connected apps and channels need a network.",
          },
          {
            q: "Is there a Windows, Mac or Linux desktop installer?",
            a: "Not in the v4.22.0 release. The README shows the same npm commands for Linux and macOS as a development reference, without platform qualification.",
          },
          {
            q: "Do I need an Aiden account?",
            a: "No Aiden Cloud account is needed when you bring your own provider key or use a local model, per the project’s notes.",
          },
          {
            q: "How do I report a security problem?",
            a: "The [security policy](https://github.com/taracodlabs/aiden/blob/main/SECURITY.md) asks for an email to contact@taracod.com and says not to open a public issue.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Aiden suits developers on Windows who are comfortable with npm and want an inspectable agent that can use a local model. Weigh that against a single-developer project, no desktop installer, broad access to your system and a [network guard flaw](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm) fixed in 4.21.3. Install 4.21.3 or later, under the name aiden-runtime.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Aiden repository](https://github.com/taracodlabs/aiden) — README, checked 25 December 2026.",
          "[Release v4.22.0](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0) — platform and pricing statements, published 7 December 2026.",
          "[Installation guide](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md) — the older install command.",
          "[npm package aiden](https://www.npmjs.com/package/aiden) — the unrelated package under that name.",
          "[Privacy policy text](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js) — effective 1 April 2026.",
          "[Security advisory](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm) — published 19 October 2026.",
          "[Issue 94](https://github.com/taracodlabs/aiden/issues/94) — open user report on Ollama setup.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[goose Review](/power-local-llm/goose-review) — a local-first agent for coding and automation.",
          "[OpenHands Review](/power-local-llm/openhands-review) — an agent for software development tasks.",
          "[Agent Zero Review](/power-local-llm/agent-zero-review) — a minimal autonomous agent.",
          "[OpenClaw Review](/power-local-llm/openclaw-review) — an orchestration framework for agent workflows.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools.",
        ],
      },
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle","author":authorRef(),
      headline: "Aiden Review: Install aiden-runtime, Not npm aiden",
      description: "Aiden review: the npm package is aiden-runtime, not aiden. Windows x64 release, Ollama for local models, permissions, privacy statements and limits.",
      url: "https://www.promptquorum.com/power-local-llm/aiden-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com",
      },
      educationalLevel: "Intermediate",
      about: [
        {
          "@type": "Thing",
          name: "Aiden",
        },
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/aiden-review",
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
          name: "Aiden Review",
          item: "https://www.promptquorum.com/power-local-llm/aiden-review",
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
    theme: "Local AI Agents & Tool Use",
    title: "Aiden-Test: aiden-runtime installieren, nicht aiden",
    seoTitle: "Aiden-Test: aiden-runtime installieren, nicht aiden",
    intro: "Aiden ist ein quelloffener Agent von [Taracod](https://aiden.taracod.com), der mit Ihren Dateien, dem Terminal und dem Browser arbeitet und über Ollama mit lokalen Modellen laufen kann. Version 4.22.0 erschien am 7. Dezember 2026; das ist zugleich die letzte Aktualisierung des Projekts. Grundlage dieser Rezension sind das Repository und die npm-Registry, gelesen am 25. Dezember 2026; PromptQuorum hat Aiden weder installiert noch getestet.",
    metaDescription: "Aiden im Überblick: Das npm-Paket heißt aiden-runtime, nicht aiden. Release für Windows x64, Ollama für lokale Modelle, Rechte, Datenschutz und Grenzen.",
    twitterDescription: "Aiden im Überblick: Das npm-Paket heißt aiden-runtime, nicht aiden. Release für Windows x64, Ollama für lokale Modelle, Rechte, Datenschutz und Grenzen.",
    audience: "Alle, die einen Agenten suchen, der auf dem eigenen Rechner handelt, und das richtige Paket, die unterstützte Plattform und die Datenflüsse kennen müssen.",
    readTime: "6 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "aiden test",
    targetKeywords: [
      "aiden test",
      "aiden runtime",
      "aiden ki agent",
      "aiden ollama",
      "aiden lokale ki agent",
      "taracod aiden",
      "aiden npm installieren",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
    ],
    leadAnswerBlock: "**Aiden wird mit `npm install -g aiden-runtime` installiert.** **Die [Installationsanleitung](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md) im Repository zeigt noch `npm install -g aiden`, und dieser npm-Name gehört zu einem fremden Paket eines anderen Entwicklers.**",
    quickAnswerTop: {
      de: {
        question: "Welcher Befehl installiert Aiden?",
        answer: "README und Release Notes zu v4.22.0 nennen das Paket aiden-runtime. Der kürzere npm-Name aiden führt zu einem anderen Projekt.",
        bullets: [
          "Benötigt Node.js 20 oder 22.",
          "Das geprüfte Release gilt für Windows x64.",
          "Lokale Modelle laufen über Ollama.",
          "Die Laufzeit steht unter AGPL-3.0.",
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
        label: "Vor der Installation von Aiden",
        anchor: "before-you-install",
      },
      {
        label: "Was ist Aiden?",
        anchor: "what-is-aiden",
      },
      {
        label: "Bezugsquelle",
        anchor: "get-it",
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
            text: "Aiden ist ein Agent für Kommandozeile und Browser, der mehrstufige Aufgaben plant und mit Werkzeugen auf Ihrem Rechner ausführt.",
          },
          {
            type: "plain-terms",
            text: "Sie nennen ein Ziel, Aiden arbeitet mit Dateien, Shell und Browser daran und fragt bei riskanteren Schritten nach Ihrer Freigabe.",
          },
        ],
        items: [
          "Wartung: Version 4.22.0 vom 7. Dezember 2026 ist aktuell, daher gilt kein Hinweis auf ein veraltetes Projekt.",
          "Bedienung: der Terminal-Client `aiden` oder eine Browser-Workbench, gestartet mit `aiden web`.",
          "Desktop-App: Dem Release v4.22.0 liegt kein Desktop-Installer bei.",
          "Sicherheit: Die Versionen 4.0.0 bis 4.21.2 hatten eine Lücke im Schutz vor gesperrten Netzwerkadressen.",
          "Hersteller: ein einzelner Entwickler, Shiva Deore, unter dem Namen Taracod.",
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind Repository, Release Notes, Sicherheitshinweis und npm-Registry. PromptQuorum hat Aiden nicht ausgeführt; Zuverlässigkeit und Antwortqualität sind nicht bewertet.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Vor der Installation von Aiden",
        content: "**Prüfen Sie vor dem ersten Start Paketnamen, Betriebssystem und Berechtigungen.**",
        items: [
          "Paketname: Verwenden Sie [aiden-runtime](https://www.npmjs.com/package/aiden-runtime). Das npm-Paket [aiden](https://www.npmjs.com/package/aiden) ist Version 0.0.3 aus einem anderen Repository.",
          "Bekanntes Problem: Ein [offener Nutzerbericht](https://github.com/taracodlabs/aiden/issues/94) vom Juli 2026 zu v4.14.3 meldet, dass eine reine Ollama-Einrichtung wegen fehlendem Cloud-API-Schlüssel abgelehnt wurde. Ob das noch auftritt, haben wir nicht geprüft.",
          "Vorsicht: Laut README kann Aiden Dateien lesen und schreiben, Shell-Befehle ausführen, auf das Web zugreifen und Programme bedienen; empfohlen werden Backups und eingeschränkte Zugangsdaten.",
          "Alternativen: [goose](/de/power-local-llm/goose-review), wenn Sie einen Agenten für Terminal und Desktop wollen, [OpenHands](/de/power-local-llm/openhands-review), wenn es vor allem um Softwareentwicklung geht.",
          "Was diese Seite ergänzt: die Abweichung beim Paketnamen, den Plattformstand und die Aussagen zu Daten an einem Ort.",
        ],
        note: "Gelesen am 25. Dezember 2026.",
      },
      overview: {
        id: "what-is-aiden",
        title: "Was ist Aiden?",
        content: [
          "**Aiden ist eine Agenten-Laufzeit, die jede Aufgabe von der Planung über Freigabe und Ausführung bis zur Überprüfung verfolgt.** Laut README gilt ein beendeter Befehl allein nicht als Erfolg; die Laufzeit hält Nachweise fest und vermerkt ein Urteil.",
          "Das Programm wird als npm-Paket aus [taracodlabs/aiden](https://github.com/taracodlabs/aiden) verteilt. Als Anbieter stehen gehostete Dienste, eigene OpenAI-kompatible Endpunkte und Ollama zur Wahl.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Bezugsquelle",
        content: [
          "**Aiden ist ein Node.js-Paket, die Installation erfordert also ein Terminal.**",
        ],
        columns: [
          "Option",
          "So bekommen Sie es",
        ],
        rows: [
          {
            Option: "Installation",
            "So bekommen Sie es": "`npm install -g aiden-runtime`, danach `aiden` oder `aiden web`",
          },
          {
            Option: "Version",
            "So bekommen Sie es": "4.22.0, letzte Aktualisierung am 7. Dezember 2026",
          },
          {
            Option: "Release Notes",
            "So bekommen Sie es": "[v4.22.0 auf GitHub](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0)",
          },
          {
            Option: "Website",
            "So bekommen Sie es": "[aiden.taracod.com](https://aiden.taracod.com)",
          },
          {
            Option: "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/taracodlabs/aiden)",
          },
          {
            Option: "Datenschutzerklärung",
            "So bekommen Sie es": "[Text im Repository](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js), gültig ab 1. April 2026",
          },
          {
            Option: "Preis",
            "So bekommen Sie es": "Kostenlos; angebundene Cloud-Anbieter bezahlen Sie selbst",
          },
        ],
        note: "Signierte Desktop-Installer sowie native Linux- und macOS-Verteilungen laufen laut Release Notes separat. Unter Ubuntu in WSL2 bestand die Installation einen Kurztest. Sichern Sie Ihr Profil vor einem Upgrade.",
      },
      features: {
        id: "key-features",
        title: "Von den Quellen bestätigte Funktionen",
        content: [
          "**Diese Punkte stammen aus README und Release Notes; getestet wurde keiner davon.**",
        ],
        items: [
          "**Werkzeuge.** Dateien, Shell-Befehle, Code, Browser-Abläufe, APIs, MCP-Server und Nachrichtenkanäle.",
          "**Freigaben.** Aktionen sind nach Risiko gestuft; ein Auto-Modus folgt der gespeicherten Autonomie-Regel und behält Pflichtfreigaben bei.",
          "**Sandbox.** Standardmäßig aktiv, optional mit Ausführung in Docker; mit `AIDEN_SANDBOX=0` werden die unterstützten Schutzfunktionen abgeschaltet.",
          "**Gedächtnis und Verlauf.** Aufgaben, Artefakte und Ergebnisse lassen sich nach einem Neustart wieder öffnen.",
          "**Hintergrunddienst.** Optional aktivierbare Auslöser für Dateien, Zeitpläne, E-Mail und Webhooks, standardmäßig an 127.0.0.1 gebunden.",
          "**Angekündigt.** Aiden Cloud Pro und Pro Plus sind angekündigt, aber noch nicht verfügbar.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Datenfluss und Datenschutz",
        content: [
          "**Laut dem [Text der Datenschutzerklärung](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js) im Repository erhebt Taracod keine Unterhaltungen, Dateien, Nutzungsdaten, Analysen oder Telemetrie, nur die E-Mail-Adresse für den Download-Link.** Mit Ollama bleibt die KI-Verarbeitung demnach auf Ihrem Rechner.",
          "Bei einem Cloud-Modell erhält der Anbieter Unterhaltung und Werkzeugkontext. Die [Hinweise zum Einstieg](https://github.com/taracodlabs/aiden/blob/main/docs/guided-start.md) ergänzen, dass lokale Modellverarbeitung nicht jede Netzwerkfunktion abschaltet; außerdem sucht der Client nach Updates, sofern Sie das nicht deaktivieren.",
        ],
        callouts: [
          {
            type: "note",
            text: "Das sind Angaben des Herstellers. PromptQuorum hat den Netzwerkverkehr der Anwendung nicht untersucht.",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Wettbewerber und Alternativen",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied",
        ],
        rows: [
          {
            App: "[goose](/de/power-local-llm/goose-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wichtigster Unterschied": "Agent mit Terminal- und Desktop-Oberfläche für Ollama oder Cloud-APIs",
          },
          {
            App: "[OpenHands](/de/power-local-llm/openhands-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Auf Aufgaben der Softwareentwicklung ausgerichtet",
          },
          {
            App: "[Agent Zero](/de/power-local-llm/agent-zero-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Autonomer Agent mit Programmierfähigkeit",
          },
          {
            App: "[OpenClaw](/de/power-local-llm/openclaw-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Orchestrierungs-Framework für Agenten-Abläufe",
          },
        ],
        note: "Preis, Lizenz und Plattformen stammen aus dem Verzeichniseintrag des jeweiligen Werkzeugs; prüfen Sie vor der Wahl die Projektseite.",
      },
      faq: {
        id: "faq",
        title: "Häufig gestellte Fragen",
        faqs: [
          {
            q: "Funktioniert Aiden ohne Internetzugang?",
            a: "Lokal halten lässt sich nur das Modell über Ollama. Webrecherche, verbundene Apps und Kanäle brauchen ein Netzwerk.",
          },
          {
            q: "Gibt es einen Desktop-Installer für Windows, Mac oder Linux?",
            a: "Im Release v4.22.0 nicht. Die README zeigt für Linux und macOS dieselben npm-Befehle als Entwicklungsreferenz, ohne Plattformprüfung.",
          },
          {
            q: "Brauche ich ein Aiden-Konto?",
            a: "Laut Projektdokumentation ist für eigene Anbieter-Schlüssel oder ein lokales Modell kein Aiden-Cloud-Konto nötig.",
          },
          {
            q: "Wie melde ich eine Sicherheitslücke?",
            a: "Die [Sicherheitsrichtlinie](https://github.com/taracodlabs/aiden/blob/main/SECURITY.md) bittet um eine E-Mail an contact@taracod.com statt eines öffentlichen Issues.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Aiden passt zu Entwicklern unter Windows, die mit npm vertraut sind und einen nachvollziehbaren Agenten mit lokalem Modell suchen. Dagegen stehen ein Ein-Personen-Projekt, kein Desktop-Installer, weitreichender Systemzugriff und eine in 4.21.3 behobene [Lücke im Netzwerkschutz](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm). Installieren Sie Version 4.21.3 oder neuer unter dem Namen aiden-runtime.",
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Aiden-Repository](https://github.com/taracodlabs/aiden) — README, geprüft am 25. Dezember 2026.",
          "[Release v4.22.0](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0) — Angaben zu Plattform und Preis, veröffentlicht am 7. Dezember 2026.",
          "[Installationsanleitung](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md) — der ältere Installationsbefehl.",
          "[npm-Paket aiden](https://www.npmjs.com/package/aiden) — das fremde Paket unter diesem Namen.",
          "[Text der Datenschutzerklärung](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js) — gültig ab 1. April 2026.",
          "[Sicherheitshinweis](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm) — veröffentlicht am 19. Oktober 2026.",
          "[Issue 94](https://github.com/taracodlabs/aiden/issues/94) — offener Nutzerbericht zur Ollama-Einrichtung.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterführende Artikel",
        items: [
          "[goose-Rezension](/de/power-local-llm/goose-review) — ein lokal ausgerichteter Agent für Code und Automatisierung.",
          "[OpenHands-Rezension](/de/power-local-llm/openhands-review) — ein Agent für Aufgaben der Softwareentwicklung.",
          "[Agent Zero-Rezension](/de/power-local-llm/agent-zero-review) — ein schlanker autonomer Agent.",
          "[OpenClaw-Rezension](/de/power-local-llm/openclaw-review) — ein Orchestrierungs-Framework für Agenten-Abläufe.",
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
    theme: "Local AI Agents & Tool Use",
    title: "Aiden: instala aiden-runtime, no el paquete aiden",
    seoTitle: "Aiden: instala aiden-runtime, no el paquete aiden",
    intro: "Aiden es un agente de código abierto de [Taracod](https://aiden.taracod.com) que trabaja con tus archivos, la terminal y el navegador, y puede usar modelos locales a través de Ollama. La versión 4.22.0 se publicó el 7 de diciembre de 2026, que es también su última actualización. Esta reseña se basa en el repositorio y el registro de npm, leídos el 25 de diciembre de 2026; PromptQuorum no ha instalado ni probado Aiden.",
    metaDescription: "Reseña de Aiden: el paquete de npm es aiden-runtime, no aiden. Versión para Windows x64, Ollama para modelos locales, permisos, privacidad y límites.",
    twitterDescription: "Reseña de Aiden: el paquete de npm es aiden-runtime, no aiden. Versión para Windows x64, Ollama para modelos locales, permisos, privacidad y límites.",
    audience: "Quien quiera un agente que actúe en su equipo y necesite saber el paquete correcto, la plataforma admitida y qué datos salen del equipo.",
    readTime: "6 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "aiden reseña",
    targetKeywords: [
      "aiden reseña",
      "aiden runtime",
      "agente de ia aiden",
      "aiden ollama",
      "agente de ia local aiden",
      "taracod aiden",
      "instalar aiden npm",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
    ],
    leadAnswerBlock: "**Aiden se instala con `npm install -g aiden-runtime`.** **La [guía de instalación](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md) del repositorio todavía muestra `npm install -g aiden`, y ese nombre de npm pertenece a un paquete ajeno de otro desarrollador.**",
    quickAnswerTop: {
      es: {
        question: "¿Qué comando instala Aiden?",
        answer: "El README y las notas de la versión 4.22.0 nombran el paquete aiden-runtime. El nombre corto aiden en npm lleva a otro proyecto.",
        bullets: [
          "Requiere Node.js 20 o 22.",
          "La versión validada es para Windows x64.",
          "Los modelos locales se usan con Ollama.",
          "El motor tiene licencia AGPL-3.0.",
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
        label: "Antes de instalar Aiden",
        anchor: "before-you-install",
      },
      {
        label: "¿Qué es Aiden?",
        anchor: "what-is-aiden",
      },
      {
        label: "Cómo conseguirlo",
        anchor: "get-it",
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
            text: "Aiden es un agente de línea de comandos y navegador que planifica tareas de varios pasos y las ejecuta con herramientas en tu equipo.",
          },
          {
            type: "plain-terms",
            text: "Le das un objetivo, trabaja con tus archivos, tu shell y tu navegador, y te pide aprobación en los pasos de más riesgo.",
          },
        ],
        items: [
          "Mantenimiento: la versión 4.22.0 del 7 de diciembre de 2026 es la actual, así que no se aplica el aviso de proyecto parado.",
          "Interfaz: el cliente de terminal `aiden` o un Workbench en el navegador que se abre con `aiden web`.",
          "Aplicación de escritorio: la versión 4.22.0 no incluye instalador de escritorio.",
          "Seguridad: las versiones de la 4.0.0 a la 4.21.2 tenían un fallo en el filtro de direcciones de red.",
          "Autor: un solo desarrollador, Shiva Deore, bajo el nombre Taracod.",
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en el repositorio, sus notas de versión y aviso de seguridad, y el registro de npm. PromptQuorum no ha ejecutado Aiden, por lo que no valora su fiabilidad ni la calidad de sus respuestas.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Aiden",
        content: "**Antes del primer uso, revisa el nombre del paquete, tu sistema operativo y los permisos.**",
        items: [
          "Nombre del paquete: usa [aiden-runtime](https://www.npmjs.com/package/aiden-runtime). El paquete de npm llamado [aiden](https://www.npmjs.com/package/aiden) es la versión 0.0.3 de otro repositorio.",
          "Problema conocido: un [informe de usuario aún abierto](https://github.com/taracodlabs/aiden/issues/94) de julio de 2026, sobre la v4.14.3, indica que una configuración solo con Ollama fue rechazada por no tener una clave de API en la nube. No comprobamos si sigue ocurriendo.",
          "Precaución: según el README, Aiden puede leer y escribir archivos, ejecutar comandos, acceder a la web y manejar aplicaciones; recomienda copias de seguridad y credenciales limitadas.",
          "Alternativas: [goose](/es/power-local-llm/goose-review) si quieres un agente de terminal y escritorio, [OpenHands](/es/power-local-llm/openhands-review) si la tarea es sobre todo desarrollo de software.",
          "Qué añade esta página: la discrepancia en el nombre del paquete, el estado de las plataformas y las declaraciones sobre datos en un solo lugar.",
        ],
        note: "Leído el 25 de diciembre de 2026.",
      },
      overview: {
        id: "what-is-aiden",
        title: "¿Qué es Aiden?",
        content: [
          "**Aiden es un entorno de agentes que sigue cada tarea desde el plan hasta la aprobación, la ejecución y la verificación.** Según el README, que un comando termine no basta para darlo por bueno; el sistema guarda pruebas y registra un veredicto.",
          "Se distribuye como paquete de npm desde [taracodlabs/aiden](https://github.com/taracodlabs/aiden). Admite servicios alojados, endpoints propios compatibles con OpenAI y Ollama.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Cómo conseguirlo",
        content: [
          "**Aiden es un paquete de Node.js, así que la instalación requiere una terminal.**",
        ],
        columns: [
          "Opción",
          "Cómo obtenerlo",
        ],
        rows: [
          {
            "Opción": "Instalación",
            "Cómo obtenerlo": "`npm install -g aiden-runtime` y después `aiden` o `aiden web`",
          },
          {
            "Opción": "Versión",
            "Cómo obtenerlo": "4.22.0, última actualización el 7 de diciembre de 2026",
          },
          {
            "Opción": "Notas de versión",
            "Cómo obtenerlo": "[v4.22.0 en GitHub](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0)",
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[aiden.taracod.com](https://aiden.taracod.com)",
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/taracodlabs/aiden)",
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "[Texto en el repositorio](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js), vigente desde el 1 de abril de 2026",
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Gratis; los proveedores en la nube que conectes se pagan aparte",
          },
        ],
        note: "Las notas de versión tratan por separado los instaladores de escritorio firmados y las distribuciones nativas para Linux y macOS. En Ubuntu sobre WSL2 la instalación superó una prueba básica. Haz copia de tu perfil antes de actualizar.",
      },
      features: {
        id: "key-features",
        title: "Funciones confirmadas por las fuentes",
        content: [
          "**Estos puntos vienen del README y las notas de versión; ninguno se ha probado aquí.**",
        ],
        items: [
          "**Herramientas.** Archivos, comandos, código, flujos de navegador, API, servidores MCP y canales de mensajería.",
          "**Aprobaciones.** Las acciones se clasifican por riesgo; un modo Auto sigue la política de autonomía guardada y mantiene las aprobaciones obligatorias.",
          "**Sandbox.** Activo por defecto, con ejecución opcional en Docker; la variable `AIDEN_SANDBOX=0` desactiva los controles compatibles.",
          "**Memoria e historial.** Las tareas, artefactos y resultados se pueden reabrir tras un reinicio.",
          "**Servicio en segundo plano.** Disparadores opcionales por archivos, horarios, correo y webhooks, ligados a 127.0.0.1 por defecto.",
          "**Próximamente.** Aiden Cloud Pro y Pro Plus están anunciados pero no disponibles.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flujo de datos y privacidad",
        content: [
          "**El [texto de la política de privacidad](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js) del repositorio indica que Taracod no recoge conversaciones, archivos, datos de uso, analítica ni telemetría, solo el correo usado para enviar el enlace de descarga.** Con Ollama, afirma, el procesamiento de IA se queda en tu equipo.",
          "Con un modelo en la nube, el proveedor recibe la conversación y el contexto de las herramientas. Las [notas de inicio guiado](https://github.com/taracodlabs/aiden/blob/main/docs/guided-start.md) añaden que procesar el modelo en local no desactiva todas las funciones de red, y el cliente busca actualizaciones salvo que lo desactives.",
        ],
        callouts: [
          {
            type: "note",
            text: "Son declaraciones del autor. PromptQuorum no ha inspeccionado el tráfico de red de la aplicación.",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia clave",
        ],
        rows: [
          {
            App: "[goose](/es/power-local-llm/goose-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia clave": "Agente con interfaz de terminal y escritorio para Ollama o API en la nube",
          },
          {
            App: "[OpenHands](/es/power-local-llm/openhands-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Centrado en tareas de ingeniería de software",
          },
          {
            App: "[Agent Zero](/es/power-local-llm/agent-zero-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Agente autónomo con capacidad de programar",
          },
          {
            App: "[OpenClaw](/es/power-local-llm/openclaw-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia clave": "Framework de orquestación para flujos de agentes",
          },
        ],
        note: "Precio, licencia y plataformas proceden de la ficha de cada herramienta en el directorio; revisa la página del proyecto antes de elegir.",
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Funciona Aiden sin internet?",
            a: "Solo la parte del modelo puede quedarse en local con Ollama. La búsqueda web, las apps conectadas y los canales necesitan red.",
          },
          {
            q: "¿Hay instalador de escritorio para Windows, Mac o Linux?",
            a: "No en la versión 4.22.0. El README muestra los mismos comandos de npm para Linux y macOS como referencia de desarrollo, sin validación de plataforma.",
          },
          {
            q: "¿Necesito una cuenta de Aiden?",
            a: "Según la documentación del proyecto, no hace falta cuenta de Aiden Cloud si usas tu propia clave de proveedor o un modelo local.",
          },
          {
            q: "¿Cómo informo de un problema de seguridad?",
            a: "La [política de seguridad](https://github.com/taracodlabs/aiden/blob/main/SECURITY.md) pide un correo a contact@taracod.com en lugar de una incidencia pública.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Aiden encaja con desarrolladores en Windows que manejan npm y quieren un agente auditable que pueda usar un modelo local. En contra pesan que es obra de una sola persona, no tiene instalador de escritorio, accede ampliamente a tu sistema y tuvo un [fallo en el filtro de red](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm) corregido en la 4.21.3. Instala la 4.21.3 o posterior con el nombre aiden-runtime.",
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Repositorio de Aiden](https://github.com/taracodlabs/aiden) — README, consultado el 25 de diciembre de 2026.",
          "[Versión 4.22.0](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0) — datos de plataforma y precio, publicada el 7 de diciembre de 2026.",
          "[Guía de instalación](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md) — el comando antiguo.",
          "[Paquete aiden en npm](https://www.npmjs.com/package/aiden) — el paquete ajeno con ese nombre.",
          "[Texto de la política de privacidad](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js) — vigente desde el 1 de abril de 2026.",
          "[Aviso de seguridad](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm) — publicado el 19 de octubre de 2026.",
          "[Incidencia 94](https://github.com/taracodlabs/aiden/issues/94) — informe de usuario abierto sobre Ollama.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Reseña de goose](/es/power-local-llm/goose-review) — un agente local para código y automatización.",
          "[Reseña de OpenHands](/es/power-local-llm/openhands-review) — un agente para tareas de desarrollo de software.",
          "[Reseña de Agent Zero](/es/power-local-llm/agent-zero-review) — un agente autónomo mínimo.",
          "[Reseña de OpenClaw](/es/power-local-llm/openclaw-review) — un framework de orquestación de agentes.",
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
    theme: "Local AI Agents & Tool Use",
    title: "Avis Aiden : installez aiden-runtime et non aiden",
    seoTitle: "Avis Aiden : installez aiden-runtime et non aiden",
    intro: "Aiden est un agent open source de [Taracod](https://aiden.taracod.com) qui travaille avec vos fichiers, le terminal et le navigateur et peut utiliser des modèles locaux via Ollama. La version 4.22.0 a été publiée le 7 décembre 2026, qui est aussi sa dernière mise à jour. Cet avis s’appuie sur le dépôt et le registre npm, lus le 25 décembre 2026 ; PromptQuorum n’a ni installé ni testé Aiden.",
    metaDescription: "Avis sur Aiden : le paquet npm est aiden-runtime, pas aiden. Version Windows x64, Ollama pour les modèles locaux, permissions, données et limites.",
    twitterDescription: "Avis sur Aiden : le paquet npm est aiden-runtime, pas aiden. Version Windows x64, Ollama pour les modèles locaux, permissions, données et limites.",
    audience: "Les personnes qui veulent un agent agissant sur leur machine et doivent connaître le bon paquet, la plateforme prise en charge et les données sortantes.",
    readTime: "6 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "avis aiden",
    targetKeywords: [
      "avis aiden",
      "aiden runtime",
      "agent ia aiden",
      "aiden ollama",
      "agent ia locale aiden",
      "taracod aiden",
      "installer aiden npm",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
    ],
    leadAnswerBlock: "**Aiden s’installe avec `npm install -g aiden-runtime`.** **Le [guide d’installation](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md) du dépôt affiche encore `npm install -g aiden`, et ce nom npm appartient à un paquet sans rapport, d’un autre développeur.**",
    quickAnswerTop: {
      fr: {
        question: "Quelle commande installe Aiden ?",
        answer: "Le README et les notes de la version 4.22.0 désignent le paquet aiden-runtime. Le nom court aiden sur npm renvoie à un autre projet.",
        bullets: [
          "Nécessite Node.js 20 ou 22.",
          "La version qualifiée vise Windows x64.",
          "Les modèles locaux passent par Ollama.",
          "Le moteur est sous licence AGPL-3.0.",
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
        label: "Avant d’installer Aiden",
        anchor: "before-you-install",
      },
      {
        label: "Qu’est-ce que Aiden ?",
        anchor: "what-is-aiden",
      },
      {
        label: "Se le procurer",
        anchor: "get-it",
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
        label: "À lire aussi",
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
            text: "Aiden est un agent en ligne de commande et dans le navigateur qui planifie des tâches en plusieurs étapes et les exécute avec des outils sur votre machine.",
          },
          {
            type: "plain-terms",
            text: "Vous lui donnez un objectif, il travaille avec vos fichiers, votre shell et votre navigateur, et demande votre accord pour les étapes risquées.",
          },
        ],
        items: [
          "Maintenance : la version 4.22.0 du 7 décembre 2026 est à jour, aucun avertissement de projet délaissé ne s’applique.",
          "Interface : le client terminal `aiden` ou un Workbench dans le navigateur lancé avec `aiden web`.",
          "Application de bureau : la version 4.22.0 ne joint aucun installeur.",
          "Sécurité : les versions 4.0.0 à 4.21.2 présentaient une faille dans le filtrage des adresses réseau.",
          "Auteur : un développeur seul, Shiva Deore, sous le nom Taracod.",
        ],
        callouts: [
          {
            type: "note",
            text: "Fondé sur le dépôt, les notes de version, l’avis de sécurité et le registre npm. PromptQuorum n’a pas exécuté Aiden ; la fiabilité et la qualité des réponses ne sont pas évaluées.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d’installer Aiden",
        content: "**Avant le premier lancement, vérifiez le nom du paquet, votre système et les permissions.**",
        items: [
          "Nom du paquet : utilisez [aiden-runtime](https://www.npmjs.com/package/aiden-runtime). Le paquet npm nommé [aiden](https://www.npmjs.com/package/aiden) est une version 0.0.3 issue d’un autre dépôt.",
          "Problème connu : un [signalement d’utilisateur toujours ouvert](https://github.com/taracodlabs/aiden/issues/94) de juillet 2026, portant sur la v4.14.3, indique qu’une configuration Ollama seule était refusée faute de clé d’API cloud. Nous n’avons pas vérifié s’il persiste.",
          "Prudence : selon le README, Aiden peut lire et écrire des fichiers, lancer des commandes, accéder au web et piloter des applications ; il conseille des sauvegardes et des identifiants limités.",
          "Alternatives : [goose](/fr/power-local-llm/goose-review) pour un agent en terminal et sur le bureau, [OpenHands](/fr/power-local-llm/openhands-review) si la tâche est surtout du développement logiciel.",
          "Ce que cette page apporte : l’écart sur le nom du paquet, l’état des plateformes et les déclarations sur les données au même endroit.",
        ],
        note: "Lu le 25 décembre 2026.",
      },
      overview: {
        id: "what-is-aiden",
        title: "Qu’est-ce que Aiden ?",
        content: [
          "**Aiden est un environnement d’agent qui suit chaque tâche du plan à l’accord, puis à l’exécution et à la vérification.** Selon le README, une commande terminée ne suffit pas ; le système conserve des preuves et consigne un verdict.",
          "Il est distribué en paquet npm depuis [taracodlabs/aiden](https://github.com/taracodlabs/aiden). Sont pris en charge des services hébergés, des points d’accès compatibles OpenAI et Ollama.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Se le procurer",
        content: [
          "**Aiden est un paquet Node.js : son installation passe par un terminal.**",
        ],
        columns: [
          "Option",
          "Comment l’obtenir",
        ],
        rows: [
          {
            Option: "Installation",
            "Comment l’obtenir": "`npm install -g aiden-runtime`, puis `aiden` ou `aiden web`",
          },
          {
            Option: "Version",
            "Comment l’obtenir": "4.22.0, dernière mise à jour le 7 décembre 2026",
          },
          {
            Option: "Notes de version",
            "Comment l’obtenir": "[v4.22.0 sur GitHub](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0)",
          },
          {
            Option: "Site web",
            "Comment l’obtenir": "[aiden.taracod.com](https://aiden.taracod.com)",
          },
          {
            Option: "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/taracodlabs/aiden)",
          },
          {
            Option: "Politique de confidentialité",
            "Comment l’obtenir": "[Texte dans le dépôt](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js), en vigueur depuis le 1 avril 2026",
          },
          {
            Option: "Prix",
            "Comment l’obtenir": "Gratuit ; les fournisseurs cloud connectés restent à votre charge",
          },
        ],
        note: "Les notes de version traitent à part les installeurs de bureau signés et les distributions natives Linux et macOS. Sous Ubuntu avec WSL2, l’installation a passé un contrôle de base. Sauvegardez votre profil avant une mise à niveau.",
      },
      features: {
        id: "key-features",
        title: "Fonctions confirmées par les sources",
        content: [
          "**Ces points viennent du README et des notes de version ; aucun n’a été testé ici.**",
        ],
        items: [
          "**Outils.** Fichiers, commandes, code, parcours de navigateur, API, serveurs MCP et canaux de messagerie.",
          "**Accords.** Les actions sont classées par risque ; un mode Auto suit la politique d’autonomie enregistrée et conserve les accords obligatoires.",
          "**Bac à sable.** Actif par défaut, avec exécution facultative dans Docker ; la variable `AIDEN_SANDBOX=0` coupe les contrôles pris en charge.",
          "**Mémoire et historique.** Tâches, artefacts et résultats peuvent être rouverts après un redémarrage.",
          "**Service en arrière-plan.** Déclencheurs facultatifs sur fichiers, horaires, e-mail et webhooks, liés à 127.0.0.1 par défaut.",
          "**Annoncé.** Aiden Cloud Pro et Pro Plus sont annoncés mais pas disponibles.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Flux de données et confidentialité",
        content: [
          "**Le [texte de la politique de confidentialité](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js) du dépôt indique que Taracod ne collecte ni conversations, ni fichiers, ni données d’usage, ni analyses, ni télémétrie, seulement l’adresse e-mail servant à envoyer le lien de téléchargement.** Avec Ollama, précise-t-il, le traitement par l’IA reste sur votre machine.",
          "Avec un modèle cloud, le fournisseur reçoit la conversation et le contexte des outils. Les [notes de démarrage guidé](https://github.com/taracodlabs/aiden/blob/main/docs/guided-start.md) ajoutent que le traitement local du modèle ne coupe pas toutes les fonctions réseau, et le client cherche des mises à jour sauf désactivation.",
        ],
        callouts: [
          {
            type: "note",
            text: "Ce sont les déclarations de l’auteur. PromptQuorum n’a pas inspecté le trafic réseau de l’application.",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence clé",
        ],
        rows: [
          {
            Application: "[goose](/fr/power-local-llm/goose-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence clé": "Agent en terminal et sur le bureau pour Ollama ou des API cloud",
          },
          {
            Application: "[OpenHands](/fr/power-local-llm/openhands-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Orienté vers l’ingénierie logicielle",
          },
          {
            Application: "[Agent Zero](/fr/power-local-llm/agent-zero-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Agent autonome capable de programmer",
          },
          {
            Application: "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence clé": "Framework d’orchestration de flux d’agents",
          },
        ],
        note: "Prix, licence et plateformes proviennent de la fiche de chaque outil dans l’annuaire ; consultez la page du projet avant de choisir.",
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Aiden fonctionne-t-il sans internet ?",
            a: "Seul le modèle peut rester local grâce à Ollama. La recherche web, les applications connectées et les canaux ont besoin du réseau.",
          },
          {
            q: "Existe-t-il un installeur pour Windows, Mac ou Linux ?",
            a: "Pas dans la version 4.22.0. Le README reprend les mêmes commandes npm pour Linux et macOS à titre de référence de développement, sans qualification.",
          },
          {
            q: "Faut-il un compte Aiden ?",
            a: "D’après la documentation du projet, aucun compte Aiden Cloud n’est requis avec votre propre clé ou un modèle local.",
          },
          {
            q: "Comment signaler une faille ?",
            a: "La [politique de sécurité](https://github.com/taracodlabs/aiden/blob/main/SECURITY.md) demande un e-mail à contact@taracod.com plutôt qu’un ticket public.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Aiden convient aux développeurs sous Windows à l’aise avec npm qui veulent un agent vérifiable capable d’utiliser un modèle local. En face : un projet tenu par une seule personne, pas d’installeur de bureau, un large accès au système et une [faille du filtrage réseau](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm) corrigée en 4.21.3. Installez la version 4.21.3 ou plus récente sous le nom aiden-runtime.",
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Dépôt Aiden](https://github.com/taracodlabs/aiden) — README, consulté le 25 décembre 2026.",
          "[Version 4.22.0](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0) — plateforme et prix, publiée le 7 décembre 2026.",
          "[Guide d’installation](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md) — l’ancienne commande.",
          "[Paquet npm aiden](https://www.npmjs.com/package/aiden) — le paquet sans rapport portant ce nom.",
          "[Texte de la politique de confidentialité](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js) — en vigueur depuis le 1 avril 2026.",
          "[Avis de sécurité](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm) — publié le 19 octobre 2026.",
          "[Ticket 94](https://github.com/taracodlabs/aiden/issues/94) — signalement ouvert sur la configuration Ollama.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Avis sur goose](/fr/power-local-llm/goose-review) — un agent local pour le code et l’automatisation.",
          "[Avis sur OpenHands](/fr/power-local-llm/openhands-review) — un agent pour le développement logiciel.",
          "[Avis sur Agent Zero](/fr/power-local-llm/agent-zero-review) — un agent autonome minimal.",
          "[Avis sur OpenClaw](/fr/power-local-llm/openclaw-review) — un framework d’orchestration d’agents.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale.",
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
    theme: "Local AI Agents & Tool Use",
    title: "Aidenレビュー：入れるのはaiden-runtime、aidenではない",
    seoTitle: "Aiden：入れるのはaidenではなくaiden-runtime",
    intro: "Aidenは[Taracod](https://aiden.taracod.com)のオープンソースのエージェントです。ファイル、ターミナル、ブラウザを操作し、Ollama経由でローカルモデルを使えます。バージョン4.22.0は2026年12月7日に公開され、これが最後の更新日です。本レビューはリポジトリとnpmレジストリを2026年12月25日に確認した内容に基づきます。PromptQuorumはAidenをインストールも検証もしていません。",
    metaDescription: "Aidenのnpmパッケージ名はaidenではなくaiden-runtimeです。Windows x64向けリリース、Ollamaでのローカルモデル利用、権限とデータの扱いを整理しました。",
    twitterDescription: "Aidenのnpmパッケージ名はaidenではなくaiden-runtimeです。Windows x64向けリリース、Ollamaでのローカルモデル利用、権限とデータの扱いを整理しました。",
    audience: "自分のPCで作業するエージェントを探していて、正しいパッケージ名、対応環境、外部に送られるデータを知りたい方。",
    readTime: "6分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "aiden レビュー",
    targetKeywords: [
      "aiden レビュー",
      "aiden runtime",
      "aiden aiエージェント",
      "aiden ollama",
      "aiden ローカルai",
      "taracod aiden",
      "aiden npm インストール",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
    ],
    leadAnswerBlock: "**Aidenは`npm install -g aiden-runtime`でインストールします。** **リポジトリの[インストールガイド](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md)には今も`npm install -g aiden`とありますが、npm上のaidenは別の開発者による無関係のパッケージです。**",
    quickAnswerTop: {
      ja: {
        question: "Aidenを入れるコマンドはどれですか。",
        answer: "READMEとv4.22.0のリリースノートが示すパッケージ名はaiden-runtimeです。短いaidenは別のプロジェクトを指します。",
        bullets: [
          "Node.js 20または22が必要です。",
          "動作確認済みのリリースはWindows x64向けです。",
          "ローカルモデルはOllamaで動かします。",
          "本体のライセンスはAGPL-3.0です。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "クイックアンサー",
        anchor: "quick-answer",
      },
      {
        label: "Aidenをインストールする前に",
        anchor: "before-you-install",
      },
      {
        label: "Aidenとは",
        anchor: "what-is-aiden",
      },
      {
        label: "入手方法",
        anchor: "get-it",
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
        label: "競合と代替ツール",
        anchor: "vs-alternatives",
      },
      {
        label: "よくある質問",
        anchor: "faq",
      },
      {
        label: "結論",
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
            text: "Aidenは、複数の手順からなる作業を計画し、PC上のツールで実行するコマンドラインとブラウザ型のエージェントです。",
          },
          {
            type: "plain-terms",
            text: "目的を伝えると、ファイル、シェル、ブラウザを使って作業し、リスクの高い手順では承認を求めます。",
          },
        ],
        items: [
          "保守状況：2026年12月7日の4.22.0が最新で、更新停滞の警告は該当しません。",
          "操作方法：ターミナルの`aiden`、または`aiden web`で開くブラウザ版Workbenchです。",
          "デスクトップアプリ：v4.22.0にはインストーラーが添付されていません。",
          "セキュリティ：4.0.0から4.21.2には、ネットワークアドレス制限の不備がありました。",
          "開発者：Taracod名義でShiva Deore氏が一人で開発しています。",
        ],
        callouts: [
          {
            type: "note",
            text: "リポジトリ、リリースノート、セキュリティ勧告、npmレジストリに基づきます。実行していないため、安定性や回答の品質は評価していません。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Aidenをインストールする前に",
        content: "**初回起動の前に、パッケージ名、OS、権限を確認してください。**",
        items: [
          "パッケージ名：[aiden-runtime](https://www.npmjs.com/package/aiden-runtime)を使います。npmの[aiden](https://www.npmjs.com/package/aiden)は別リポジトリのバージョン0.0.3です。",
          "既知の問題：v4.14.3に対する2026年7月の[未解決の利用者報告](https://github.com/taracodlabs/aiden/issues/94)では、Ollamaのみの設定がクラウドAPIキーがないとして拒否されたとされています。現在も起きるかは未確認です。",
          "注意点：READMEによると、Aidenはファイルの読み書き、シェル実行、Webアクセス、アプリ操作ができます。バックアップと権限を絞った認証情報が推奨されています。",
          "代替：ターミナルとデスクトップで使うなら[goose](/ja/power-local-llm/goose-review)、主にソフトウェア開発なら[OpenHands](/ja/power-local-llm/openhands-review)が候補です。",
          "このページの価値：パッケージ名の食い違い、対応環境、データに関する記述を一か所にまとめています。",
        ],
        note: "2026年12月25日に確認しました。",
      },
      overview: {
        id: "what-is-aiden",
        title: "Aidenとは",
        content: [
          "**Aidenは、各作業を計画、承認、実行、検証まで追跡するエージェント基盤です。** READMEによると、コマンドが終了しただけでは成功と見なさず、証跡を残して判定を記録します。",
          "[taracodlabs/aiden](https://github.com/taracodlabs/aiden)からnpmパッケージとして配布されています。クラウドサービス、OpenAI互換の独自エンドポイント、Ollamaに対応します。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "入手方法",
        content: [
          "**AidenはNode.jsのパッケージなので、インストールにはターミナルが必要です。**",
        ],
        columns: [
          "項目",
          "入手方法",
        ],
        rows: [
          {
            "項目": "インストール",
            "入手方法": "`npm install -g aiden-runtime`の後に`aiden`または`aiden web`",
          },
          {
            "項目": "バージョン",
            "入手方法": "4.22.0、最終更新は2026年12月7日",
          },
          {
            "項目": "リリースノート",
            "入手方法": "[GitHubのv4.22.0](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0)",
          },
          {
            "項目": "公式サイト",
            "入手方法": "[aiden.taracod.com](https://aiden.taracod.com)",
          },
          {
            "項目": "ソースコード",
            "入手方法": "[GitHub](https://github.com/taracodlabs/aiden)",
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "[リポジトリ内の本文](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js)、2026年4月1日施行",
          },
          {
            "項目": "価格",
            "入手方法": "無料。接続するクラウドの利用料は別途かかります",
          },
        ],
        note: "署名付きデスクトップインストーラーとLinux・macOSのネイティブ配布は、リリースノートでは別の系統とされています。WSL2上のUbuntuでは簡易確認に合格しています。アップグレード前にプロファイルをバックアップしてください。",
      },
      features: {
        id: "key-features",
        title: "情報源で確認できた機能",
        content: [
          "**以下はREADMEとリリースノートの記載で、本サイトでは検証していません。**",
        ],
        items: [
          "**ツール。**ファイル、シェル、コード、ブラウザ操作、API、MCPサーバー、メッセージ連携。",
          "**承認。**操作はリスク別に分類されます。Autoモードは保存した自律ポリシーに従い、必須の承認は残ります。",
          "**サンドボックス。**初期状態で有効で、Dockerでの実行も選べます。`AIDEN_SANDBOX=0`で対応する制限が無効になります。",
          "**記憶と履歴。**作業、成果物、結果は再起動後も開き直せます。",
          "**常駐機能。**ファイル、スケジュール、メール、Webhookを起点にする任意機能で、初期設定は127.0.0.1限定です。",
          "**予定。**Aiden Cloud ProとPro Plusは告知のみで未提供です。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "データの流れとプライバシー",
        content: [
          "**リポジトリ内の[プライバシーポリシー本文](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js)によると、Taracodは会話、ファイル、利用データ、解析情報、テレメトリを収集せず、取得するのはダウンロードリンク送付用のメールアドレスだけです。** Ollama利用時はAI処理がPC内にとどまるとしています。",
          "クラウドモデルを使う場合、会話とツールの文脈は提供元に送られます。[ガイド付き開始の説明](https://github.com/taracodlabs/aiden/blob/main/docs/guided-start.md)では、モデルをローカルで動かしても全ネットワーク機能が止まるわけではないとしています。無効にしない限り更新確認も行われます。",
        ],
        callouts: [
          {
            type: "note",
            text: "これらは開発者の説明です。PromptQuorumは通信内容を調査していません。",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応環境",
          "価格 / ライセンス",
          "主な違い",
        ],
        rows: [
          {
            "アプリ": "[goose](/ja/power-local-llm/goose-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / Apache-2.0",
            "主な違い": "Ollamaやクラウドに対応する端末・デスクトップ型エージェント",
          },
          {
            "アプリ": "[OpenHands](/ja/power-local-llm/openhands-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "ソフトウェア開発の作業が中心",
          },
          {
            "アプリ": "[Agent Zero](/ja/power-local-llm/agent-zero-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "コーディングもできる自律型エージェント",
          },
          {
            "アプリ": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "対応環境": "Mac, Windows, Linux",
            "価格 / ライセンス": "無料 / MIT",
            "主な違い": "エージェントの作業を組み立てる基盤",
          },
        ],
        note: "価格、ライセンス、対応環境は各ツールのディレクトリ掲載情報です。選ぶ前に公式ページを確認してください。",
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "インターネットなしで使えますか。",
            a: "ローカルにできるのはOllamaで動かすモデル部分です。Web調査、連携アプリ、各チャンネルには通信が必要です。",
          },
          {
            q: "Windows、Mac、Linux向けのインストーラーはありますか。",
            a: "v4.22.0にはありません。LinuxとmacOSには同じnpmコマンドが開発向けの参考として示されていますが、動作保証はありません。",
          },
          {
            q: "Aidenのアカウントは必要ですか。",
            a: "プロジェクトの説明では、自分のAPIキーやローカルモデルを使う場合、Aiden Cloudのアカウントは不要です。",
          },
          {
            q: "脆弱性はどう報告しますか。",
            a: "[セキュリティ方針](https://github.com/taracodlabs/aiden/blob/main/SECURITY.md)は、公開Issueではなくcontact@taracod.comへのメールを求めています。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "結論",
        content: "npmに慣れたWindowsの開発者で、動作を追えてローカルモデルも使えるエージェントを探す方に向きます。一方で、一人開発であること、インストーラーがないこと、システムへの広いアクセス、4.21.3で修正された[ネットワーク制限の不備](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm)は考慮が必要です。4.21.3以降をaiden-runtimeの名前で入れてください。",
      },
      sources: {
        id: "sources",
        title: "情報源",
        items: [
          "[Aidenリポジトリ](https://github.com/taracodlabs/aiden) — README、2026年12月25日確認。",
          "[リリースv4.22.0](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0) — 対応環境と価格の記載、2026年12月7日公開。",
          "[インストールガイド](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md) — 旧コマンドの記載。",
          "[npmのaidenパッケージ](https://www.npmjs.com/package/aiden) — 同名の無関係なパッケージ。",
          "[プライバシーポリシー本文](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js) — 2026年4月1日施行。",
          "[セキュリティ勧告](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm) — 2026年10月19日公開。",
          "[Issue 94](https://github.com/taracodlabs/aiden/issues/94) — Ollama設定に関する未解決の報告。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[gooseレビュー](/ja/power-local-llm/goose-review) — コーディングと自動化向けのローカル重視エージェント。",
          "[OpenHandsレビュー](/ja/power-local-llm/openhands-review) — ソフトウェア開発向けエージェント。",
          "[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review) — 最小構成の自律型エージェント。",
          "[OpenClawレビュー](/ja/power-local-llm/openclaw-review) — エージェント作業の構成基盤。",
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
    theme: "Local AI Agents & Tool Use",
    title: "Aiden: instale aiden-runtime, não o pacote aiden",
    seoTitle: "Aiden: instale aiden-runtime, não o pacote aiden",
    intro: "O Aiden é um agente de código aberto da [Taracod](https://aiden.taracod.com) que trabalha com seus arquivos, o terminal e o navegador e pode usar modelos locais pelo Ollama. A versão 4.22.0 saiu em 7 de dezembro de 2026, que também é a última atualização do projeto. Esta análise se baseia no repositório e no registro do npm, lidos em 25 de dezembro de 2026; o PromptQuorum não instalou nem testou o Aiden.",
    metaDescription: "Análise do Aiden: o pacote npm é aiden-runtime, não aiden. Versão para Windows x64, Ollama para modelos locais, permissões, privacidade e limites.",
    twitterDescription: "Análise do Aiden: o pacote npm é aiden-runtime, não aiden. Versão para Windows x64, Ollama para modelos locais, permissões, privacidade e limites.",
    audience: "Quem quer um agente que atue no próprio computador e precisa saber o pacote certo, a plataforma suportada e o que sai da máquina.",
    readTime: "6 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "aiden análise",
    targetKeywords: [
      "aiden análise",
      "aiden runtime",
      "agente de ia aiden",
      "aiden ollama",
      "agente de ia local aiden",
      "taracod aiden",
      "instalar aiden npm",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
    ],
    leadAnswerBlock: "**O Aiden é instalado com `npm install -g aiden-runtime`.** **O [guia de instalação](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md) do repositório ainda mostra `npm install -g aiden`, e esse nome no npm é de um pacote sem relação, de outro desenvolvedor.**",
    quickAnswerTop: {
      pt: {
        question: "Qual comando instala o Aiden?",
        answer: "O README e as notas da versão 4.22.0 indicam o pacote aiden-runtime. O nome curto aiden no npm leva a outro projeto.",
        bullets: [
          "Exige Node.js 20 ou 22.",
          "A versão qualificada é para Windows x64.",
          "Modelos locais rodam pelo Ollama.",
          "O runtime usa a licença AGPL-3.0.",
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
        label: "Antes de instalar o Aiden",
        anchor: "before-you-install",
      },
      {
        label: "O que é o Aiden?",
        anchor: "what-is-aiden",
      },
      {
        label: "Como obter",
        anchor: "get-it",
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
        label: "Concorrentes e alternativas",
        anchor: "vs-alternatives",
      },
      {
        label: "Perguntas frequentes",
        anchor: "faq",
      },
      {
        label: "Veredito",
        anchor: "verdict",
      },
      {
        label: "Fontes",
        anchor: "sources",
      },
      {
        label: "Leitura relacionada",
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
            text: "O Aiden é um agente de linha de comando e navegador que planeja tarefas em várias etapas e as executa com ferramentas no seu computador.",
          },
          {
            type: "plain-terms",
            text: "Você informa um objetivo, ele trabalha com seus arquivos, shell e navegador, e pede aprovação nas etapas mais arriscadas.",
          },
        ],
        items: [
          "Manutenção: a versão 4.22.0 de 7 de dezembro de 2026 é a atual, então não há aviso de projeto parado.",
          "Interface: o cliente de terminal `aiden` ou um Workbench no navegador aberto com `aiden web`.",
          "Aplicativo de desktop: a versão 4.22.0 não traz instalador.",
          "Segurança: as versões 4.0.0 a 4.21.2 tinham uma falha no bloqueio de endereços de rede.",
          "Autor: um único desenvolvedor, Shiva Deore, sob o nome Taracod.",
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no repositório, nas notas de versão, no alerta de segurança e no registro do npm. O PromptQuorum não executou o Aiden, portanto não avalia confiabilidade nem qualidade das respostas.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Aiden",
        content: "**Antes da primeira execução, confira o nome do pacote, seu sistema e as permissões.**",
        items: [
          "Nome do pacote: use [aiden-runtime](https://www.npmjs.com/package/aiden-runtime). O pacote npm chamado [aiden](https://www.npmjs.com/package/aiden) é a versão 0.0.3 de outro repositório.",
          "Problema conhecido: um [relato de usuário ainda aberto](https://github.com/taracodlabs/aiden/issues/94) de julho de 2026, sobre a v4.14.3, diz que uma configuração só com Ollama foi recusada por falta de chave de API na nuvem. Não verificamos se ainda ocorre.",
          "Cuidado: segundo o README, o Aiden pode ler e gravar arquivos, rodar comandos, acessar a web e operar aplicativos; ele recomenda backups e credenciais limitadas.",
          "Alternativas: [goose](/pt/power-local-llm/goose-review) para um agente de terminal e desktop, [OpenHands](/pt/power-local-llm/openhands-review) se a tarefa for principalmente desenvolvimento de software.",
          "O que esta página acrescenta: a divergência no nome do pacote, a situação das plataformas e as declarações sobre dados em um só lugar.",
        ],
        note: "Lido em 25 de dezembro de 2026.",
      },
      overview: {
        id: "what-is-aiden",
        title: "O que é o Aiden?",
        content: [
          "**O Aiden é um runtime de agentes que acompanha cada tarefa do plano à aprovação, execução e verificação.** Segundo o README, um comando concluído não basta como sucesso; o sistema guarda evidências e registra um veredito.",
          "É distribuído como pacote npm a partir de [taracodlabs/aiden](https://github.com/taracodlabs/aiden). Há suporte a serviços hospedados, endpoints próprios compatíveis com OpenAI e Ollama.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "Como obter",
        content: [
          "**O Aiden é um pacote Node.js, então a instalação exige um terminal.**",
        ],
        columns: [
          "Opção",
          "Como obter",
        ],
        rows: [
          {
            "Opção": "Instalação",
            "Como obter": "`npm install -g aiden-runtime` e depois `aiden` ou `aiden web`",
          },
          {
            "Opção": "Versão",
            "Como obter": "4.22.0, última atualização em 7 de dezembro de 2026",
          },
          {
            "Opção": "Notas da versão",
            "Como obter": "[v4.22.0 no GitHub](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0)",
          },
          {
            "Opção": "Site",
            "Como obter": "[aiden.taracod.com](https://aiden.taracod.com)",
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/taracodlabs/aiden)",
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "[Texto no repositório](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js), em vigor desde 1 de abril de 2026",
          },
          {
            "Opção": "Preço",
            "Como obter": "Grátis; provedores de nuvem conectados são pagos à parte",
          },
        ],
        note: "As notas da versão tratam à parte os instaladores de desktop assinados e as distribuições nativas para Linux e macOS. No Ubuntu via WSL2, a instalação passou em um teste básico. Faça backup do perfil antes de atualizar.",
      },
      features: {
        id: "key-features",
        title: "Recursos confirmados pelas fontes",
        content: [
          "**Estes pontos vêm do README e das notas de versão; nenhum foi testado aqui.**",
        ],
        items: [
          "**Ferramentas.** Arquivos, comandos, código, fluxos no navegador, APIs, servidores MCP e canais de mensagem.",
          "**Aprovações.** As ações são classificadas por risco; um modo Auto segue a política de autonomia salva e mantém as aprovações obrigatórias.",
          "**Sandbox.** Ativo por padrão, com execução opcional em Docker; a variável `AIDEN_SANDBOX=0` desliga os controles suportados.",
          "**Memória e histórico.** Tarefas, artefatos e resultados podem ser reabertos após reiniciar.",
          "**Serviço em segundo plano.** Gatilhos opcionais por arquivos, agendas, e-mail e webhooks, ligados a 127.0.0.1 por padrão.",
          "**Em breve.** Aiden Cloud Pro e Pro Plus foram anunciados, mas não estão disponíveis.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "Fluxo de dados e privacidade",
        content: [
          "**O [texto da política de privacidade](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js) no repositório diz que a Taracod não coleta conversas, arquivos, dados de uso, análises nem telemetria, apenas o e-mail usado para enviar o link de download.** Com o Ollama, afirma, o processamento de IA fica no seu computador.",
          "Com um modelo na nuvem, o provedor recebe a conversa e o contexto das ferramentas. As [notas de início guiado](https://github.com/taracodlabs/aiden/blob/main/docs/guided-start.md) acrescentam que o processamento local do modelo não desliga todos os recursos de rede, e o cliente procura atualizações a menos que você desative.",
        ],
        callouts: [
          {
            type: "note",
            text: "São declarações do autor. O PromptQuorum não inspecionou o tráfego de rede do aplicativo.",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença",
        ],
        rows: [
          {
            App: "[goose](/pt/power-local-llm/goose-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Agente de terminal e desktop para Ollama ou APIs na nuvem",
          },
          {
            App: "[OpenHands](/pt/power-local-llm/openhands-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Voltado a tarefas de engenharia de software",
          },
          {
            App: "[Agent Zero](/pt/power-local-llm/agent-zero-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Agente autônomo que também programa",
          },
          {
            App: "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Framework de orquestração de fluxos de agentes",
          },
        ],
        note: "Preço, licença e plataformas vêm da ficha de cada ferramenta no diretório; confira a página do projeto antes de escolher.",
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Aiden funciona sem internet?",
            a: "Só a parte do modelo pode ficar local com o Ollama. Pesquisa na web, apps conectados e canais precisam de rede.",
          },
          {
            q: "Há instalador para Windows, Mac ou Linux?",
            a: "Não na versão 4.22.0. O README mostra os mesmos comandos npm para Linux e macOS como referência de desenvolvimento, sem qualificação de plataforma.",
          },
          {
            q: "Preciso de uma conta Aiden?",
            a: "Segundo a documentação do projeto, não é preciso conta Aiden Cloud com chave própria de provedor ou modelo local.",
          },
          {
            q: "Como relatar um problema de segurança?",
            a: "A [política de segurança](https://github.com/taracodlabs/aiden/blob/main/SECURITY.md) pede um e-mail para contact@taracod.com em vez de uma issue pública.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Aiden atende desenvolvedores no Windows à vontade com npm que querem um agente auditável capaz de usar um modelo local. Pesam contra: projeto de uma só pessoa, sem instalador de desktop, amplo acesso ao sistema e uma [falha no bloqueio de rede](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm) corrigida na 4.21.3. Instale a 4.21.3 ou posterior pelo nome aiden-runtime.",
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Repositório do Aiden](https://github.com/taracodlabs/aiden) — README, consultado em 25 de dezembro de 2026.",
          "[Versão 4.22.0](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0) — plataforma e preço, publicada em 7 de dezembro de 2026.",
          "[Guia de instalação](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md) — o comando antigo.",
          "[Pacote aiden no npm](https://www.npmjs.com/package/aiden) — o pacote sem relação com esse nome.",
          "[Texto da política de privacidade](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js) — em vigor desde 1 de abril de 2026.",
          "[Alerta de segurança](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm) — publicado em 19 de outubro de 2026.",
          "[Issue 94](https://github.com/taracodlabs/aiden/issues/94) — relato aberto sobre a configuração do Ollama.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do goose](/pt/power-local-llm/goose-review) — um agente local para código e automação.",
          "[Análise do OpenHands](/pt/power-local-llm/openhands-review) — um agente para desenvolvimento de software.",
          "[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review) — um agente autônomo mínimo.",
          "[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — um framework de orquestração de agentes.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local.",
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
    theme: "Local AI Agents & Tool Use",
    title: "مراجعة Aiden: ثبّت aiden-runtime وليس حزمة aiden",
    seoTitle: "مراجعة Aiden: ثبّت aiden-runtime وليس حزمة aiden",
    intro: "Aiden وكيل مفتوح المصدر من [Taracod](https://aiden.taracod.com) يعمل على ملفاتك والطرفية والمتصفح، ويمكنه استخدام نماذج محلية عبر Ollama. صدر الإصدار 4.22.0 في 7 ديسمبر 2026، وهو أيضًا آخر تحديث للمشروع. تستند هذه المراجعة إلى المستودع وسجل npm كما قُرئا في 25 ديسمبر 2026؛ ولم يقم PromptQuorum بتثبيت Aiden أو اختباره.",
    metaDescription: "مراجعة Aiden: اسم الحزمة على npm هو aiden-runtime وليس aiden. إصدار لنظام Windows x64، ونماذج محلية عبر Ollama، والصلاحيات والخصوصية والقيود.",
    twitterDescription: "مراجعة Aiden: اسم الحزمة على npm هو aiden-runtime وليس aiden. إصدار لنظام Windows x64، ونماذج محلية عبر Ollama، والصلاحيات والخصوصية والقيود.",
    audience: "من يريد وكيلًا ينفّذ المهام على حاسوبه ويحتاج إلى معرفة الحزمة الصحيحة والمنصة المدعومة والبيانات التي تغادر الجهاز.",
    readTime: "6 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Aiden",
    targetKeywords: [
      "مراجعة Aiden",
      "aiden runtime",
      "وكيل ذكاء اصطناعي Aiden",
      "Aiden مع Ollama",
      "وكيل ذكاء اصطناعي محلي",
      "taracod aiden",
      "تثبيت aiden عبر npm",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
    ],
    leadAnswerBlock: "**يُثبَّت Aiden بالأمر `npm install -g aiden-runtime`.** **لا يزال [دليل التثبيت](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md) في المستودع يعرض `npm install -g aiden`، وهذا الاسم على npm يعود إلى حزمة لا علاقة لها بالمشروع من مطوّر آخر.**",
    quickAnswerTop: {
      ar: {
        question: "ما الأمر الذي يثبّت Aiden؟",
        answer: "يذكر ملف README وملاحظات الإصدار 4.22.0 الحزمة aiden-runtime. أما الاسم القصير aiden على npm فيقود إلى مشروع مختلف.",
        bullets: [
          "يتطلب Node.js 20 أو 22.",
          "الإصدار المؤهَّل موجّه لنظام Windows x64.",
          "تعمل النماذج المحلية عبر Ollama.",
          "المحرك مرخّص بموجب AGPL-3.0.",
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
        label: "قبل تثبيت Aiden",
        anchor: "before-you-install",
      },
      {
        label: "ما هو Aiden؟",
        anchor: "what-is-aiden",
      },
      {
        label: "طريقة الحصول عليه",
        anchor: "get-it",
      },
      {
        label: "ميزات تؤكدها المصادر",
        anchor: "key-features",
      },
      {
        label: "تدفق البيانات والخصوصية",
        anchor: "privacy",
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
        label: "مقالات ذات صلة",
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
            text: "Aiden وكيل لسطر الأوامر والمتصفح يخطط للمهام متعددة الخطوات وينفذها بأدوات على حاسوبك.",
          },
          {
            type: "plain-terms",
            text: "تعطيه هدفًا فيعمل عليه بملفاتك وسطر الأوامر والمتصفح، ويطلب موافقتك على الخطوات الأكثر خطورة.",
          },
        ],
        items: [
          "الصيانة: الإصدار 4.22.0 بتاريخ 7 ديسمبر 2026 هو الحالي، لذا لا ينطبق تحذير المشروع المتوقف.",
          "الواجهة: عميل الطرفية `aiden` أو Workbench في المتصفح يُفتح بالأمر `aiden web`.",
          "تطبيق سطح المكتب: لا يرفق الإصدار 4.22.0 أي مثبّت.",
          "الأمان: احتوت الإصدارات من 4.0.0 إلى 4.21.2 على خلل في حجب عناوين الشبكة.",
          "المطوّر: شخص واحد هو Shiva Deore تحت اسم Taracod.",
        ],
        callouts: [
          {
            type: "note",
            text: "تستند المعلومات إلى المستودع وملاحظات الإصدار والتنبيه الأمني وسجل npm. لم يشغّل PromptQuorum التطبيق، لذا لا يقيّم موثوقيته ولا جودة إجاباته.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Aiden",
        content: "**تحقّق من اسم الحزمة ونظام التشغيل والصلاحيات قبل التشغيل الأول.**",
        items: [
          "اسم الحزمة: استخدم [aiden-runtime](https://www.npmjs.com/package/aiden-runtime). حزمة npm المسماة [aiden](https://www.npmjs.com/package/aiden) هي الإصدار 0.0.3 من مستودع آخر.",
          "مشكلة معروفة: يذكر [بلاغ مستخدم لا يزال مفتوحًا](https://github.com/taracodlabs/aiden/issues/94) من يوليو 2026 بشأن v4.14.3 أن إعداد Ollama وحده رُفض لغياب مفتاح API سحابي. لم نتحقق من استمرار المشكلة.",
          "تنبيه: بحسب README يستطيع Aiden قراءة الملفات وكتابتها وتنفيذ الأوامر والوصول إلى الويب وتشغيل التطبيقات، ويُنصح بالنسخ الاحتياطي وبيانات اعتماد محدودة.",
          "البدائل: [goose](/ar/power-local-llm/goose-review) إن أردت وكيلًا للطرفية وسطح المكتب، و[OpenHands](/ar/power-local-llm/openhands-review) إن كانت المهمة تطوير برمجيات في الأساس.",
          "ما تضيفه هذه الصفحة: اختلاف اسم الحزمة ووضع المنصات وتصريحات البيانات في مكان واحد.",
        ],
        note: "قُرئت المصادر في 25 ديسمبر 2026.",
      },
      overview: {
        id: "what-is-aiden",
        title: "ما هو Aiden؟",
        content: [
          "**Aiden بيئة تشغيل للوكلاء تتتبع كل مهمة من الخطة إلى الموافقة فالتنفيذ ثم التحقق.** بحسب README، لا يكفي انتهاء الأمر لاعتباره ناجحًا؛ إذ يحتفظ النظام بالأدلة ويسجّل حكمًا.",
          "يُوزَّع كحزمة npm من [taracodlabs/aiden](https://github.com/taracodlabs/aiden). ويدعم خدمات مستضافة ونقاط وصول متوافقة مع OpenAI وأيضًا Ollama.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "طريقة الحصول عليه",
        content: [
          "**Aiden حزمة Node.js، لذا يتطلب تثبيته استخدام الطرفية.**",
        ],
        columns: [
          "الخيار",
          "طريقة الحصول",
        ],
        rows: [
          {
            "الخيار": "التثبيت",
            "طريقة الحصول": "`npm install -g aiden-runtime` ثم `aiden` أو `aiden web`",
          },
          {
            "الخيار": "الإصدار",
            "طريقة الحصول": "4.22.0، آخر تحديث في 7 ديسمبر 2026",
          },
          {
            "الخيار": "ملاحظات الإصدار",
            "طريقة الحصول": "[v4.22.0 على GitHub](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0)",
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[aiden.taracod.com](https://aiden.taracod.com)",
          },
          {
            "الخيار": "الشفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/taracodlabs/aiden)",
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول": "[النص في المستودع](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js)، سارية منذ 1 أبريل 2026",
          },
          {
            "الخيار": "السعر",
            "طريقة الحصول": "مجاني، وتدفع لمزوّدي السحابة الذين تربطهم",
          },
        ],
        note: "تعامل ملاحظات الإصدار مثبّتات سطح المكتب الموقّعة وتوزيعات Linux وmacOS الأصلية كمسارات منفصلة. اجتاز التثبيت على Ubuntu عبر WSL2 فحصًا أوليًا. انسخ ملفك الشخصي احتياطيًا قبل الترقية.",
      },
      features: {
        id: "key-features",
        title: "ميزات تؤكدها المصادر",
        content: [
          "**هذه النقاط من README وملاحظات الإصدار، ولم يُختبر أي منها هنا.**",
        ],
        items: [
          "**الأدوات.** الملفات وأوامر الطرفية والشفرة ومهام المتصفح وواجهات API وخوادم MCP وقنوات المراسلة.",
          "**الموافقات.** تُصنّف الإجراءات حسب الخطورة، ويتبع وضع Auto سياسة الاستقلالية المحفوظة مع إبقاء الموافقات الإلزامية.",
          "**العزل.** مفعّل افتراضيًا مع تنفيذ اختياري داخل Docker، ويعطّل المتغير `AIDEN_SANDBOX=0` الضوابط المدعومة.",
          "**الذاكرة والسجل.** يمكن إعادة فتح المهام والنواتج بعد إعادة التشغيل.",
          "**خدمة في الخلفية.** مشغّلات اختيارية للملفات والجداول والبريد وwebhooks، مرتبطة بالعنوان 127.0.0.1 افتراضيًا.",
          "**قريبًا.** أُعلن عن Aiden Cloud Pro وPro Plus ولم يتوفرا بعد.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "تدفق البيانات والخصوصية",
        content: [
          "**يذكر [نص سياسة الخصوصية](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js) في المستودع أن Taracod لا تجمع المحادثات أو الملفات أو بيانات الاستخدام أو التحليلات أو القياس عن بُعد، بل البريد الإلكتروني المستخدم لإرسال رابط التنزيل فقط.** ويقول إن معالجة الذكاء الاصطناعي تبقى على جهازك مع Ollama.",
          "مع النموذج السحابي يتلقى المزوّد المحادثة وسياق الأدوات. وتضيف [ملاحظات البدء الموجّه](https://github.com/taracodlabs/aiden/blob/main/docs/guided-start.md) أن تشغيل النموذج محليًا لا يوقف كل وظائف الشبكة، كما يبحث العميل عن التحديثات ما لم تعطّل ذلك.",
        ],
        callouts: [
          {
            type: "note",
            text: "هذه تصريحات المطوّر. لم يفحص PromptQuorum حركة الشبكة الخاصة بالتطبيق.",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأبرز",
        ],
        rows: [
          {
            "التطبيق": "[goose](/ar/power-local-llm/goose-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأبرز": "وكيل للطرفية وسطح المكتب يعمل مع Ollama أو واجهات سحابية",
          },
          {
            "التطبيق": "[OpenHands](/ar/power-local-llm/openhands-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "يركّز على مهام هندسة البرمجيات",
          },
          {
            "التطبيق": "[Agent Zero](/ar/power-local-llm/agent-zero-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "وكيل مستقل قادر على البرمجة",
          },
          {
            "التطبيق": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "المنصات": "Mac, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأبرز": "إطار لتنسيق مسارات عمل الوكلاء",
          },
        ],
        note: "السعر والترخيص والمنصات مأخوذة من مدخل كل أداة في الدليل؛ راجع صفحة المشروع قبل الاختيار.",
      },
      faq: {
        id: "faq",
        title: "الأسئلة الشائعة",
        faqs: [
          {
            q: "هل يعمل Aiden دون إنترنت؟",
            a: "يمكن إبقاء النموذج وحده محليًا عبر Ollama. أما البحث في الويب والتطبيقات المتصلة والقنوات فتحتاج إلى الشبكة.",
          },
          {
            q: "هل يوجد مثبّت لنظام Windows أو Mac أو Linux؟",
            a: "ليس في الإصدار 4.22.0. يعرض README أوامر npm نفسها لـ Linux وmacOS كمرجع تطويري دون تأهيل للمنصة.",
          },
          {
            q: "هل أحتاج إلى حساب Aiden؟",
            a: "بحسب وثائق المشروع لا يلزم حساب Aiden Cloud عند استخدام مفتاحك الخاص أو نموذج محلي.",
          },
          {
            q: "كيف أبلّغ عن مشكلة أمنية؟",
            a: "تطلب [سياسة الأمان](https://github.com/taracodlabs/aiden/blob/main/SECURITY.md) إرسال بريد إلى contact@taracod.com بدلًا من فتح بلاغ علني.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "يناسب Aiden المطوّرين على Windows المعتادين على npm ممن يريدون وكيلًا يمكن تتبّع عمله ويستخدم نموذجًا محليًا. في المقابل: مشروع يقوم به شخص واحد، بلا مثبّت لسطح المكتب، وبصلاحيات واسعة على النظام، وكان فيه [خلل في حجب الشبكة](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm) أُصلح في 4.21.3. ثبّت 4.21.3 أو أحدث باسم aiden-runtime.",
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[مستودع Aiden](https://github.com/taracodlabs/aiden) — ملف README، روجع في 25 ديسمبر 2026.",
          "[الإصدار v4.22.0](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0) — معلومات المنصة والسعر، نُشر في 7 ديسمبر 2026.",
          "[دليل التثبيت](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md) — الأمر الأقدم.",
          "[حزمة aiden على npm](https://www.npmjs.com/package/aiden) — الحزمة غير المرتبطة بهذا الاسم.",
          "[نص سياسة الخصوصية](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js) — سارية منذ 1 أبريل 2026.",
          "[التنبيه الأمني](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm) — نُشر في 19 أكتوبر 2026.",
          "[البلاغ 94](https://github.com/taracodlabs/aiden/issues/94) — بلاغ مفتوح حول إعداد Ollama.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "مقالات ذات صلة",
        items: [
          "[مراجعة goose](/ar/power-local-llm/goose-review) — وكيل يركّز على العمل المحلي للبرمجة والأتمتة.",
          "[مراجعة OpenHands](/ar/power-local-llm/openhands-review) — وكيل لمهام تطوير البرمجيات.",
          "[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل مستقل بسيط.",
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — إطار لتنسيق الوكلاء.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي.",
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
    theme: "Local AI Agents & Tool Use",
    title: "Aiden 评测：应安装 aiden-runtime，而非 aiden",
    seoTitle: "Aiden：应装 aiden-runtime 而非 aiden",
    intro: "Aiden 是 [Taracod](https://aiden.taracod.com) 的开源智能体，可操作文件、终端和浏览器，并能通过 Ollama 使用本地模型。4.22.0 版于 2026年12月7日发布，这也是项目的最后一次更新。本评测依据 2026年12月25日查阅的代码仓库与 npm 注册表；PromptQuorum 未安装或测试过 Aiden。",
    metaDescription: "Aiden 评测：npm 包名是 aiden-runtime，不是 aiden。发布版面向 Windows x64，可用 Ollama 运行本地模型，并说明权限、隐私声明与已知限制。",
    twitterDescription: "Aiden 评测：npm 包名是 aiden-runtime，不是 aiden。发布版面向 Windows x64，可用 Ollama 运行本地模型，并说明权限、隐私声明与已知限制。",
    audience: "想让智能体在自己电脑上执行任务，并需要弄清正确包名、支持平台和哪些数据会离开本机的读者。",
    readTime: "阅读约6分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "aiden 评测",
    targetKeywords: [
      "aiden 评测",
      "aiden runtime",
      "aiden 智能体",
      "aiden ollama",
      "aiden 本地 ai",
      "taracod aiden",
      "aiden npm 安装",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
    ],
    leadAnswerBlock: "**安装 Aiden 应使用 `npm install -g aiden-runtime`。** **仓库中的[安装指南](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md)仍写着 `npm install -g aiden`，而 npm 上的 aiden 是另一位开发者的无关软件包。**",
    quickAnswerTop: {
      zh: {
        question: "安装 Aiden 用哪条命令？",
        answer: "README 和 v4.22.0 发布说明给出的包名是 aiden-runtime。较短的 aiden 指向另一个项目。",
        bullets: [
          "需要 Node.js 20 或 22。",
          "经过验证的发布版面向 Windows x64。",
          "本地模型通过 Ollama 运行。",
          "运行时采用 AGPL-3.0 许可证。",
        ],
        updatedDate: "2026-12",
      },
    },
    toc: [
      {
        label: "快速解答",
        anchor: "quick-answer",
      },
      {
        label: "安装 Aiden 之前",
        anchor: "before-you-install",
      },
      {
        label: "Aiden 是什么？",
        anchor: "what-is-aiden",
      },
      {
        label: "获取方式",
        anchor: "get-it",
      },
      {
        label: "来源可证实的功能",
        anchor: "key-features",
      },
      {
        label: "数据流向与隐私",
        anchor: "privacy",
      },
      {
        label: "同类工具与替代方案",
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
            text: "Aiden 是一款命令行与浏览器智能体，能规划多步骤任务，并用本机工具执行。",
          },
          {
            type: "plain-terms",
            text: "你给出目标，它借助文件、终端和浏览器完成工作，遇到风险较高的步骤会请求批准。",
          },
        ],
        items: [
          "维护状况：2026年12月7日的 4.22.0 为当前版本，不适用项目停更警告。",
          "使用方式：终端客户端 `aiden`，或用 `aiden web` 打开浏览器版 Workbench。",
          "桌面应用：v4.22.0 未附带桌面安装程序。",
          "安全：4.0.0 至 4.21.2 版在网络地址拦截上存在缺陷。",
          "开发者：Shiva Deore 一人以 Taracod 名义开发。",
        ],
        callouts: [
          {
            type: "note",
            text: "依据仓库、发布说明、安全公告和 npm 注册表。PromptQuorum 未运行过 Aiden，因此不评价稳定性和回答质量。",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Aiden 之前",
        content: "**首次运行前，请核对包名、操作系统和权限。**",
        items: [
          "包名：使用 [aiden-runtime](https://www.npmjs.com/package/aiden-runtime)。npm 上名为 [aiden](https://www.npmjs.com/package/aiden) 的包是另一仓库的 0.0.3 版。",
          "已知问题：2026年7月一条针对 v4.14.3 的[未关闭用户报告](https://github.com/taracodlabs/aiden/issues/94)称，仅配置 Ollama 时因缺少云端 API 密钥而被拒绝。我们未核实现在是否仍然存在。",
          "注意：README 称 Aiden 可读写文件、执行命令、访问网络和操作应用，并建议做好备份、使用权限受限的凭据。",
          "替代方案：需要终端加桌面智能体可看 [goose](/zh/power-local-llm/goose-review)，主要做软件开发可看 [OpenHands](/zh/power-local-llm/openhands-review)。",
          "本页补充：把包名不一致、平台状态和数据声明集中到一处。",
        ],
        note: "查阅日期：2026年12月25日。",
      },
      overview: {
        id: "what-is-aiden",
        title: "Aiden 是什么？",
        content: [
          "**Aiden 是一个智能体运行时，跟踪每项任务从计划、批准、执行到核验的全过程。** README 称，命令执行完毕并不等于成功，系统会保留证据并记录结论。",
          "它以 npm 包形式从 [taracodlabs/aiden](https://github.com/taracodlabs/aiden) 分发，支持托管服务、OpenAI 兼容的自定义端点和 Ollama。",
        ],
      },
      getIt: {
        id: "get-it",
        title: "获取方式",
        content: [
          "**Aiden 是 Node.js 软件包，安装需要使用终端。**",
        ],
        columns: [
          "项目",
          "获取方式",
        ],
        rows: [
          {
            "项目": "安装",
            "获取方式": "`npm install -g aiden-runtime`，然后运行 `aiden` 或 `aiden web`",
          },
          {
            "项目": "版本",
            "获取方式": "4.22.0，最后更新于 2026年12月7日",
          },
          {
            "项目": "发布说明",
            "获取方式": "[GitHub 上的 v4.22.0](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0)",
          },
          {
            "项目": "官网",
            "获取方式": "[aiden.taracod.com](https://aiden.taracod.com)",
          },
          {
            "项目": "源代码",
            "获取方式": "[GitHub](https://github.com/taracodlabs/aiden)",
          },
          {
            "项目": "隐私政策",
            "获取方式": "[仓库中的文本](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js)，2026年4月1日生效",
          },
          {
            "项目": "价格",
            "获取方式": "免费；接入的云服务费用另计",
          },
        ],
        note: "发布说明将签名桌面安装程序以及 Linux、macOS 原生发行版列为单独进度。WSL2 下的 Ubuntu 通过了安装冒烟测试。升级前请备份配置档案。",
      },
      features: {
        id: "key-features",
        title: "来源可证实的功能",
        content: [
          "**以下内容来自 README 和发布说明，本站均未测试。**",
        ],
        items: [
          "**工具。**文件、终端命令、代码、浏览器流程、API、MCP 服务器和消息渠道。",
          "**审批。**操作按风险分级；Auto 模式遵循已保存的自主策略，并保留必需的审批。",
          "**沙箱。**默认开启，可选 Docker 执行；设置 `AIDEN_SANDBOX=0` 会关闭受支持的限制。",
          "**记忆与历史。**任务、产物和结果在重启后可重新打开。",
          "**后台服务。**可选的文件、定时、邮件和 webhook 触发器，默认只绑定 127.0.0.1。",
          "**即将推出。**Aiden Cloud Pro 与 Pro Plus 已预告但尚未提供。",
        ],
      },
      privacy: {
        id: "privacy",
        title: "数据流向与隐私",
        content: [
          "**仓库中的[隐私政策文本](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js)称，Taracod 不收集对话、文件、使用数据、分析或遥测信息，只收集用于发送下载链接的邮箱地址。** 使用 Ollama 时，AI 处理留在本机。",
          "使用云端模型时，服务商会收到对话和工具上下文。[引导启动说明](https://github.com/taracodlabs/aiden/blob/main/docs/guided-start.md)补充说，模型在本地运行并不等于关闭所有联网功能；除非手动关闭，客户端还会检查更新。",
        ],
        callouts: [
          {
            type: "note",
            text: "以上为开发者的声明。PromptQuorum 未检查该应用的网络流量。",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "同类工具与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别",
        ],
        rows: [
          {
            "应用": "[goose](/zh/power-local-llm/goose-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "支持 Ollama 或云端 API 的终端与桌面智能体",
          },
          {
            "应用": "[OpenHands](/zh/power-local-llm/openhands-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "专注软件工程任务",
          },
          {
            "应用": "[Agent Zero](/zh/power-local-llm/agent-zero-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "具备编程能力的自主智能体",
          },
          {
            "应用": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "平台": "Mac, Windows, Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "用于编排智能体流程的框架",
          },
        ],
        note: "价格、许可证和平台取自各工具在目录中的条目，选择前请查看项目页面。",
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Aiden 可以断网使用吗？",
            a: "只有模型部分能借助 Ollama 留在本地。网页研究、连接的应用和消息渠道需要网络。",
          },
          {
            q: "有 Windows、Mac 或 Linux 桌面安装程序吗？",
            a: "v4.22.0 版没有。README 为 Linux 和 macOS 给出相同的 npm 命令，仅作开发参考，未做平台验证。",
          },
          {
            q: "需要注册 Aiden 账号吗？",
            a: "项目文档称，使用自己的服务商密钥或本地模型时无需 Aiden Cloud 账号。",
          },
          {
            q: "如何报告安全问题？",
            a: "[安全政策](https://github.com/taracodlabs/aiden/blob/main/SECURITY.md)要求发邮件至 contact@taracod.com，不要公开提交问题。",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Aiden 适合熟悉 npm、希望智能体过程可追溯且能用本地模型的 Windows 开发者。需要权衡的是：单人项目、没有桌面安装程序、对系统访问范围广，以及在 4.21.3 中修复的[网络拦截缺陷](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm)。请以 aiden-runtime 名称安装 4.21.3 或更高版本。",
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[Aiden 代码仓库](https://github.com/taracodlabs/aiden) — README，查阅于 2026年12月25日。",
          "[v4.22.0 发布页](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0) — 平台与价格说明，2026年12月7日发布。",
          "[安装指南](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md) — 旧的安装命令。",
          "[npm 包 aiden](https://www.npmjs.com/package/aiden) — 同名的无关软件包。",
          "[隐私政策文本](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js) — 2026年4月1日生效。",
          "[安全公告](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm) — 2026年10月19日发布。",
          "[Issue 94](https://github.com/taracodlabs/aiden/issues/94) — 关于 Ollama 配置的未关闭报告。",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[goose 评测](/zh/power-local-llm/goose-review) — 面向编程与自动化的本地优先智能体。",
          "[OpenHands 评测](/zh/power-local-llm/openhands-review) — 面向软件开发任务的智能体。",
          "[Agent Zero 评测](/zh/power-local-llm/agent-zero-review) — 极简自主智能体。",
          "[OpenClaw 评测](/zh/power-local-llm/openclaw-review) — 智能体流程编排框架。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具完整目录。",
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
    theme: "Local AI Agents & Tool Use",
    title: "Aiden 리뷰: aiden이 아니라 aiden-runtime을 설치하십시오",
    seoTitle: "Aiden 리뷰: aiden 말고 aiden-runtime 설치",
    intro: "Aiden은 [Taracod](https://aiden.taracod.com)가 만든 오픈소스 에이전트로, 파일과 터미널, 브라우저를 다루며 Ollama를 통해 로컬 모델을 사용할 수 있습니다. 4.22.0 버전은 2026년 12월 7일에 공개되었으며 이것이 마지막 업데이트입니다. 이 리뷰는 2026년 12월 25일에 확인한 저장소와 npm 레지스트리를 근거로 하며, PromptQuorum은 Aiden을 설치하거나 시험하지 않았습니다.",
    metaDescription: "Aiden의 npm 패키지 이름은 aiden이 아니라 aiden-runtime입니다. Windows x64 릴리스, Ollama 로컬 모델, 권한과 개인정보 설명, 한계를 정리했습니다.",
    twitterDescription: "Aiden의 npm 패키지 이름은 aiden이 아니라 aiden-runtime입니다. Windows x64 릴리스, Ollama 로컬 모델, 권한과 개인정보 설명, 한계를 정리했습니다.",
    audience: "자신의 컴퓨터에서 작업하는 에이전트를 찾으며 올바른 패키지, 지원 플랫폼, 외부로 나가는 데이터를 알고 싶은 분.",
    readTime: "6분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "aiden 리뷰",
    targetKeywords: [
      "aiden 리뷰",
      "aiden runtime",
      "aiden ai 에이전트",
      "aiden ollama",
      "aiden 로컬 ai",
      "taracod aiden",
      "aiden npm 설치",
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Windows",
    ],
    leadAnswerBlock: "**Aiden은 `npm install -g aiden-runtime`으로 설치합니다.** **저장소의 [설치 안내](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md)에는 아직 `npm install -g aiden`이 적혀 있지만, npm의 aiden은 다른 개발자의 무관한 패키지입니다.**",
    quickAnswerTop: {
      ko: {
        question: "Aiden을 설치하는 명령은 무엇입니까?",
        answer: "README와 v4.22.0 릴리스 노트가 지목하는 패키지는 aiden-runtime입니다. 짧은 이름 aiden은 다른 프로젝트를 가리킵니다.",
        bullets: [
          "Node.js 20 또는 22가 필요합니다.",
          "검증된 릴리스는 Windows x64용입니다.",
          "로컬 모델은 Ollama로 실행합니다.",
          "런타임은 AGPL-3.0 라이선스입니다.",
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
        label: "Aiden 설치 전 확인",
        anchor: "before-you-install",
      },
      {
        label: "Aiden란 무엇인가",
        anchor: "what-is-aiden",
      },
      {
        label: "다운로드",
        anchor: "get-it",
      },
      {
        label: "출처로 확인한 기능",
        anchor: "key-features",
      },
      {
        label: "데이터 흐름과 개인정보",
        anchor: "privacy",
      },
      {
        label: "경쟁 도구와 대안",
        anchor: "vs-alternatives",
      },
      {
        label: "자주 묻는 질문",
        anchor: "faq",
      },
      {
        label: "결론",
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
            text: "Aiden은 여러 단계의 작업을 계획하고 컴퓨터의 도구로 실행하는 명령줄·브라우저 에이전트입니다.",
          },
          {
            type: "plain-terms",
            text: "목표를 알려 주면 파일, 셸, 브라우저를 사용해 작업하고 위험이 큰 단계에서는 승인을 요청합니다.",
          },
        ],
        items: [
          "유지 관리: 2026년 12월 7일의 4.22.0이 최신이므로 방치 경고는 해당하지 않습니다.",
          "사용 방식: 터미널 클라이언트 `aiden` 또는 `aiden web`으로 여는 브라우저 Workbench입니다.",
          "데스크톱 앱: v4.22.0에는 설치 프로그램이 첨부되지 않았습니다.",
          "보안: 4.0.0부터 4.21.2까지는 네트워크 주소 차단에 결함이 있었습니다.",
          "개발자: Shiva Deore 한 사람이 Taracod 이름으로 개발합니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "저장소, 릴리스 노트, 보안 권고, npm 레지스트리를 근거로 했습니다. 실행해 보지 않았으므로 안정성과 답변 품질은 평가하지 않습니다.",
          },
        ],
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Aiden 설치 전 확인",
        content: "**처음 실행하기 전에 패키지 이름, 운영체제, 권한을 확인하십시오.**",
        items: [
          "패키지 이름: [aiden-runtime](https://www.npmjs.com/package/aiden-runtime)을 사용하십시오. npm의 [aiden](https://www.npmjs.com/package/aiden)은 다른 저장소의 0.0.3 버전입니다.",
          "알려진 문제: v4.14.3에 대한 2026년 7월의 [미해결 사용자 보고](https://github.com/taracodlabs/aiden/issues/94)는 Ollama만 설정했을 때 클라우드 API 키가 없다는 이유로 거부되었다고 말합니다. 지금도 발생하는지는 확인하지 않았습니다.",
          "주의: README에 따르면 Aiden은 파일을 읽고 쓰고, 셸 명령을 실행하고, 웹에 접속하며, 애플리케이션을 조작할 수 있습니다. 백업과 제한된 자격 증명을 권장합니다.",
          "대안: 터미널과 데스크톱 에이전트를 원하면 [goose](/ko/power-local-llm/goose-review), 주로 소프트웨어 개발이라면 [OpenHands](/ko/power-local-llm/openhands-review)가 있습니다.",
          "이 페이지가 더하는 것: 패키지 이름 불일치, 플랫폼 상태, 데이터 관련 설명을 한곳에 모았습니다.",
        ],
        note: "2026년 12월 25일에 확인했습니다.",
      },
      overview: {
        id: "what-is-aiden",
        title: "Aiden란 무엇인가",
        content: [
          "**Aiden은 각 작업을 계획, 승인, 실행, 검증까지 추적하는 에이전트 런타임입니다.** README에 따르면 명령이 끝났다고 해서 성공으로 보지 않으며, 증거를 남기고 판정을 기록합니다.",
          "[taracodlabs/aiden](https://github.com/taracodlabs/aiden)에서 npm 패키지로 배포됩니다. 호스팅 서비스, OpenAI 호환 사용자 엔드포인트, Ollama를 지원합니다.",
        ],
      },
      getIt: {
        id: "get-it",
        title: "다운로드",
        content: [
          "**Aiden은 Node.js 패키지이므로 설치에 터미널이 필요합니다.**",
        ],
        columns: [
          "항목",
          "확인 방법",
        ],
        rows: [
          {
            "항목": "설치",
            "확인 방법": "`npm install -g aiden-runtime` 실행 후 `aiden` 또는 `aiden web`",
          },
          {
            "항목": "버전",
            "확인 방법": "4.22.0, 마지막 업데이트 2026년 12월 7일",
          },
          {
            "항목": "릴리스 노트",
            "확인 방법": "[GitHub의 v4.22.0](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0)",
          },
          {
            "항목": "공식 사이트",
            "확인 방법": "[aiden.taracod.com](https://aiden.taracod.com)",
          },
          {
            "항목": "소스 코드",
            "확인 방법": "[GitHub](https://github.com/taracodlabs/aiden)",
          },
          {
            "항목": "개인정보 처리방침",
            "확인 방법": "[저장소의 원문](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js), 2026년 4월 1일 시행",
          },
          {
            "항목": "가격",
            "확인 방법": "무료. 연결한 클라우드 사용료는 별도입니다",
          },
        ],
        note: "릴리스 노트는 서명된 데스크톱 설치 프로그램과 Linux·macOS 네이티브 배포를 별도 과정으로 다룹니다. WSL2의 Ubuntu에서는 설치 기본 점검을 통과했습니다. 업그레이드 전에 프로필을 백업하십시오.",
      },
      features: {
        id: "key-features",
        title: "출처로 확인한 기능",
        content: [
          "**아래 내용은 README와 릴리스 노트에서 가져왔으며 직접 시험하지 않았습니다.**",
        ],
        items: [
          "**도구.** 파일, 셸 명령, 코드, 브라우저 작업, API, MCP 서버, 메시지 채널.",
          "**승인.** 작업은 위험도로 나뉘며, Auto 모드는 저장된 자율 정책을 따르고 필수 승인은 유지합니다.",
          "**샌드박스.** 기본으로 켜져 있고 Docker 실행을 선택할 수 있습니다. `AIDEN_SANDBOX=0`은 지원되는 제한을 끕니다.",
          "**기억과 기록.** 작업, 산출물, 결과를 재시작 후에도 다시 열 수 있습니다.",
          "**백그라운드 서비스.** 파일, 일정, 이메일, webhook을 조건으로 하는 선택 기능이며 기본은 127.0.0.1에만 열립니다.",
          "**예정.** Aiden Cloud Pro와 Pro Plus는 예고만 되었고 아직 제공되지 않습니다.",
        ],
      },
      privacy: {
        id: "privacy",
        title: "데이터 흐름과 개인정보",
        content: [
          "**저장소의 [개인정보 처리방침 원문](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js)은 Taracod가 대화, 파일, 사용 데이터, 분석, 텔레메트리를 수집하지 않으며 다운로드 링크를 보내기 위한 이메일 주소만 받는다고 밝힙니다.** Ollama를 쓰면 AI 처리가 컴퓨터 안에 남는다고 설명합니다.",
          "클라우드 모델을 쓰면 제공업체가 대화와 도구 맥락을 받습니다. [안내 시작 문서](https://github.com/taracodlabs/aiden/blob/main/docs/guided-start.md)는 모델을 로컬에서 처리해도 모든 네트워크 기능이 꺼지는 것은 아니라고 덧붙이며, 끄지 않으면 업데이트도 확인합니다.",
        ],
        callouts: [
          {
            type: "note",
            text: "이는 개발자의 설명입니다. PromptQuorum은 앱의 네트워크 트래픽을 조사하지 않았습니다.",
          },
        ],
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이",
        ],
        rows: [
          {
            "앱": "[goose](/ko/power-local-llm/goose-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "Ollama나 클라우드 API를 쓰는 터미널·데스크톱 에이전트",
          },
          {
            "앱": "[OpenHands](/ko/power-local-llm/openhands-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "소프트웨어 엔지니어링 작업에 초점",
          },
          {
            "앱": "[Agent Zero](/ko/power-local-llm/agent-zero-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "코딩이 가능한 자율 에이전트",
          },
          {
            "앱": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "에이전트 작업 흐름을 구성하는 프레임워크",
          },
        ],
        note: "가격, 라이선스, 플랫폼은 각 도구의 디렉터리 항목에서 가져왔습니다. 선택 전에 프로젝트 페이지를 확인하십시오.",
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "인터넷 없이 사용할 수 있습니까?",
            a: "Ollama로 모델 부분만 로컬에 둘 수 있습니다. 웹 조사, 연결 앱, 채널에는 네트워크가 필요합니다.",
          },
          {
            q: "Windows, Mac, Linux용 설치 프로그램이 있습니까?",
            a: "v4.22.0에는 없습니다. README는 Linux와 macOS에도 같은 npm 명령을 개발 참고용으로 제시하며 플랫폼 검증은 하지 않았습니다.",
          },
          {
            q: "Aiden 계정이 필요합니까?",
            a: "프로젝트 문서에 따르면 자신의 API 키나 로컬 모델을 쓸 때는 Aiden Cloud 계정이 필요 없습니다.",
          },
          {
            q: "보안 문제는 어떻게 알립니까?",
            a: "[보안 정책](https://github.com/taracodlabs/aiden/blob/main/SECURITY.md)은 공개 이슈 대신 contact@taracod.com으로 메일을 보내라고 안내합니다.",
          },
        ],
      },
      verdict: {
        id: "verdict",
        title: "결론",
        content: "Aiden은 npm에 익숙하고, 작업 과정을 추적할 수 있으며 로컬 모델을 쓸 수 있는 에이전트를 원하는 Windows 개발자에게 맞습니다. 반면 1인 프로젝트이고, 데스크톱 설치 프로그램이 없고, 시스템 접근 범위가 넓으며, 4.21.3에서 고친 [네트워크 차단 결함](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm)이 있었습니다. 4.21.3 이상을 aiden-runtime 이름으로 설치하십시오.",
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Aiden 저장소](https://github.com/taracodlabs/aiden) — README, 2026년 12월 25일 확인.",
          "[릴리스 v4.22.0](https://github.com/taracodlabs/aiden/releases/tag/v4.22.0) — 플랫폼과 가격 설명, 2026년 12월 7일 게시.",
          "[설치 안내](https://github.com/taracodlabs/aiden/blob/main/docs/INSTALLATION.md) — 예전 설치 명령.",
          "[npm 패키지 aiden](https://www.npmjs.com/package/aiden) — 같은 이름의 무관한 패키지.",
          "[개인정보 처리방침 원문](https://github.com/taracodlabs/aiden/blob/v4.22.0/installer/legal-fns.js) — 2026년 4월 1일 시행.",
          "[보안 권고](https://github.com/taracodlabs/aiden/security/advisories/GHSA-gr4q-897j-4hcm) — 2026년 10월 19일 게시.",
          "[Issue 94](https://github.com/taracodlabs/aiden/issues/94) — Ollama 설정에 관한 미해결 보고.",
        ],
      },
      relatedReading: {
        id: "related-reading",
        title: "관련 글",
        items: [
          "[goose 리뷰](/ko/power-local-llm/goose-review) — 코딩과 자동화를 위한 로컬 우선 에이전트.",
          "[OpenHands 리뷰](/ko/power-local-llm/openhands-review) — 소프트웨어 개발 작업용 에이전트.",
          "[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review) — 최소 구성의 자율 에이전트.",
          "[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review) — 에이전트 흐름 구성 프레임워크.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록.",
        ],
      },
    },
  },
}
