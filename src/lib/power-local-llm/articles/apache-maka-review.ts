// Apache Maka Review: 0.3.0 Mac and Windows builds are unsigned
// Slug: apache-maka-review
// Companion to: openwork-review, goose-review, agent-zero-review, ollama-review
// Sources (all read 2026-12-25): maka.apache.org/en and /en/downloads/, github.com/apache/maka (README, SECURITY.md, DISCLAIMER,
// platform/sandbox, source at tag v0.3.0-incubating, issues #5277 #7111 #8316), release v0.3.0-incubating. Installer files were
// inspected (SHA-256, codesign, spctl, stapler, PE certificate table) and never launched: no hands-on testing.
// Free software, no prices quoted, so no currency localisation. No founder badge.

import { authorRef } from '@/lib/author'
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    originalSource: "https://maka.apache.org/en/",
    nugget: {
      angle: "0.3.0 Mac and Windows builds are unsigned",
      fact: "The 0.3.0 macOS app is ad-hoc signed, not notarized and rejected by Gatekeeper; the Windows setup.exe has no Authenticode signature.",
      sourceUrl: "https://github.com/apache/maka/releases/tag/v0.3.0-incubating",
      readDate: "2026-12-25"
    },
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/apache-maka-review-hero-en.webp",
    title: "Apache Maka Review: Mac and Windows Builds Unsigned",
    seoTitle: "Apache Maka Review: Mac and Windows Builds Unsigned",
    intro: "Apache Maka is an open-source agent workspace in the Apache Incubator that runs on your own computer and can use local or cloud models. Version 0.3.0 was published on 13 December 2026. This review is based on the [project website](https://maka.apache.org/en/), the repository and the release files, read on 25 December 2026; PromptQuorum inspected the installers without launching them and has not run Maka.",
    metaDescription: "Apache Maka 0.3.0 check: the Mac and Windows installers carry no developer signature, and the website's messaging bridges are not in this release.",
    twitterDescription: "Apache Maka review: unsigned Mac and Windows builds in 0.3.0, local model setup, permissions, and what the website shows that the release lacks.",
    audience: "Developers and technical users who want to know what Apache Maka 0.3.0 installs, how it works with local models and what to check before letting an agent work on their files.",
    readTime: "7 min read",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Apache Maka review",
    targetKeywords: [
      "apache maka review",
      "apache maka download",
      "apache maka ollama",
      "maka agent workspace",
      "apache maka incubating",
      "maka baka agent"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Apache Maka is a free, Apache-2.0 agent workspace for Mac, Windows and Linux that can run on local models.** **Before you install: the 0.3.0 Mac app is not notarized and the Windows installer is not code-signed.**",
    quickAnswerTop: {
      en: {
        question: "Can Apache Maka run with a local model?",
        answer: "Yes. The 0.3.0 source includes provider presets for Ollama, LM Studio and LocalAI on your own machine, next to cloud providers such as Anthropic, OpenAI and Google.",
        bullets: [
          "Desktop builds: macOS on Apple Silicon, Windows x64, Linux x64 and arm64.",
          "Free under the Apache License 2.0.",
          "An Apache Incubator project, so not yet fully endorsed by the Apache Software Foundation.",
          "Latest release 0.3.0, published 13 December 2026."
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
        label: "Before You Install Apache Maka",
        anchor: "before-you-install"
      },
      {
        label: "What Is Apache Maka?",
        anchor: "what-is-maka"
      },
      {
        label: "Get Apache Maka",
        anchor: "get-it"
      },
      {
        label: "Use Apache Maka With a Local Model",
        anchor: "local-models"
      },
      {
        label: "Features in the Sources",
        anchor: "features"
      },
      {
        label: "Permissions and Data",
        anchor: "permissions"
      },
      {
        label: "Who Should Use It",
        anchor: "who-should-use"
      },
      {
        label: "What We Could Not Verify",
        anchor: "who-should-not-use"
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
            text: "Apache Maka is a desktop and terminal workspace in which AI agents work on your files under permission rules, with a model you choose."
          },
          {
            type: "plain-terms",
            text: "You install it, connect a local model server or a cloud account, point an agent at a folder and approve what it may do."
          }
        ],
        items: [
          "Maintenance: the newest commits on the main branch are dated 25 December 2026, so no stale-project warning applies.",
          "The website shows a Baka assistant and six messaging bridges; neither the name Baka nor the bridge plugins are in the 0.3.0 source.",
          "The official Apache release is a signed source archive; the desktop installers are convenience builds.",
          "New chats start in workspace-write sandbox mode according to the 0.3.0 source; a full-access mode switches isolation off."
        ],
        callouts: [
          {
            type: "note",
            text: "Based on the project website, the repository at the [0.3.0 tag](https://github.com/apache/maka/tree/v0.3.0-incubating) and the release files, read on 25 December 2026. Speed and answer quality were not assessed."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Before You Install Apache Maka",
        content: "**The installers and the website do not fully match: check the signature status and the feature list first.**",
        items: [
          "Signature: we checked the [0.3.0 files](https://github.com/apache/maka/releases/tag/v0.3.0-incubating) on 25 December 2026 (macOS codesign, spctl and stapler; the PE header of the Windows file). The Mac app carries only an ad-hoc signature with no notarization ticket and macOS Gatekeeper rejects it; the Windows setup.exe has no Authenticode signature. The download checksums matched the published list.",
          "Website versus release: the channel plugins for WeChat, Feishu, DingTalk, Slack, Discord and Telegram are on the [main branch](https://github.com/apache/maka/tree/main/plugins/application), not in the 0.3.0 tag; iOS is offered only as a nightly .ipa.",
          "Known limit: an open [user report](https://github.com/apache/maka/issues/7111) describes a conversation that fails on every turn after a context overflow if the summary request also fails.",
          "Alternatives: [OpenWork](/power-local-llm/openwork-review), [Goose](/power-local-llm/goose-review) or [Agent Zero](/power-local-llm/agent-zero-review).",
          "What this page adds: the file signature check and the comparison of the website with the released source."
        ],
        note: "An open [project proposal](https://github.com/apache/maka/issues/8316) would sign and notarize the macOS nightly builds; it does not change the 0.3.0 files."
      },
      overview: {
        id: "what-is-maka",
        title: "What Is Apache Maka?",
        content: [
          "**Maka is an agent workspace with a background program, written in Rust, that runs models, enforces permissions and keeps a record of each run in a local SQLite database.** The desktop window and the terminal interface connect to that background program, so closing the window does not end a running task.",
          "The project is developed at [apache/maka](https://github.com/apache/maka) and is incubating at the Apache Software Foundation, which means the foundation has not yet fully endorsed it. Version 0.3.0 was published on 13 December 2026, and development continues on the main branch."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Get Apache Maka",
        content: [
          "**The desktop installers are on the [downloads page](https://maka.apache.org/en/downloads/) and on GitHub Releases; no store version was found.**"
        ],
        columns: [
          "Option",
          "How to get it"
        ],
        rows: [
          {
            Option: "Mac (Apple Silicon)",
            "How to get it": "[Maka-0.3.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-macos-arm64.dmg), about 166 MB"
          },
          {
            Option: "Windows (x64)",
            "How to get it": "[Maka-0.3.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-windows-x64-setup.exe), installs per user without admin rights"
          },
          {
            Option: "Linux (x64, arm64)",
            "How to get it": "[.tar.gz archives](https://github.com/apache/maka/releases/tag/v0.3.0-incubating), glibc 2.28 or newer, run ./maka/install.sh"
          },
          {
            Option: "Command line",
            "How to get it": "npm install --global @maka-agent/cli"
          },
          {
            Option: "Website",
            "How to get it": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            Option: "Privacy policy",
            "How to get it": "[Apache Software Foundation privacy policy](https://privacy.apache.org/policies/privacy-policy-public.html), written for the foundation's websites"
          },
          {
            Option: "Source code",
            "How to get it": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "These are convenience builds, not official Apache releases. The signature status is described under Before You Install."
      },
      localModels: {
        id: "local-models",
        title: "Use Apache Maka With a Local Model",
        content: [
          "**Maka does not ship a model: you connect a local server or a cloud provider.**"
        ],
        numberedItems: [
          "Install a local model server such as [Ollama](/power-local-llm/ollama-review) or [LM Studio](/power-local-llm/lm-studio-review) and load a model that supports tool calls.",
          "In Maka, add the Ollama or LM Studio provider; the presets point to 127.0.0.1 and need no API key.",
          "Choose the model and start a chat in a test folder before using real project files.",
          "Check the sandbox mode of the session before you let the agent write files or run commands."
        ],
        note: "Memory needs depend on the model you load; the project publishes no minimum hardware figure."
      },
      features: {
        id: "features",
        title: "Features in the Sources",
        content: [
          "**These points come from the project README and the 0.3.0 source; none was tested.**"
        ],
        items: [
          "**Sandboxing.** Commands are isolated with Seatbelt on macOS, bubblewrap on Linux and Microsoft MXC or a low-privilege account on Windows.",
          "**Code and browser work.** Agents can run JavaScript or Python in Code Mode and control a browser.",
          "**MCP and external agents.** Maka connects to MCP servers and can drive installed Claude Code, Codex and Antigravity.",
          "**Memory.** Memory records can be viewed, changed and hidden by the user.",
          "**Interface languages.** The 0.3.0 language list includes English, Chinese, Japanese, Korean, German, French, Spanish and Brazilian Portuguese; Arabic is not on it."
        ]
      },
      permissions: {
        id: "permissions",
        title: "Permissions and Data",
        content: [
          "**The sandbox protects only while it is on.** The 0.3.0 source defines read-only, workspace-write and full-access levels, and describes full access as disabling isolation and allowing Computer Use without further consent for apps, browser or audio.",
          "The [security policy](https://github.com/apache/maka/blob/main/SECURITY.md) says stdio MCP servers run under your operating system account outside the session filesystem sandbox, and treats plugins and MCP servers as trusted extensions. With a cloud provider, your prompts and the file content the agent sends go to that provider. We found no statement about telemetry for the app in the README, the security policy or the website."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Who Should Use It",
        items: [
          "**Developers** who want an open-source agent with a permission model and can judge an unsigned build.",
          "**Ollama or LM Studio users** who want an agent that works on local files.",
          "**People who can build from source** and want to verify the signed Apache source archive."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "What We Could Not Verify",
        items: [
          "**Behaviour in use.** PromptQuorum did not run Maka, so stability, speed and answer quality are open.",
          "**Windows warnings.** We read the file on a Mac; how Windows SmartScreen reacts was not tested.",
          "**Network traffic.** We did not observe what the app sends.",
          "**Sandbox strength.** The isolation was not audited by us."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competitors and Alternatives",
        columns: [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        rows: [
          {
            App: "[OpenWork](/power-local-llm/openwork-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free desktop app, paid cloud plans / MIT plus EE licence folder",
            "Key difference": "Desktop agent built on OpenCode, local models through Ollama"
          },
          {
            App: "[Goose](/power-local-llm/goose-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "Agent for coding and automation under the Linux Foundation"
          },
          {
            App: "[Agent Zero](/power-local-llm/agent-zero-review)",
            Platforms: "Mac, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Docker-based autonomous agent with a web interface"
          }
        ],
        note: "Check current terms on each project page; none of these was tested against Maka."
      },
      faq: {
        id: "faq",
        title: "Frequently Asked Questions",
        faqs: [
          {
            q: "Is Apache Maka an official Apache release?",
            a: "The signed source archive is the official release. The .dmg, .exe, Linux archives and npm package are labelled convenience builds by the project."
          },
          {
            q: "Why does macOS refuse to open Maka?",
            a: "The 0.3.0 app has no Apple Developer ID signature and no notarization, so Gatekeeper blocks it by default. Verify the checksum before you decide to override that; a match shows the file is the published one, not that it is safe."
          },
          {
            q: "Does the Intel Mac work?",
            a: "The 0.3.0 release lists a macOS build for Apple Silicon only."
          },
          {
            q: "Who is behind Apache Maka?",
            a: "It is developed by its community as an Apache Incubator podling sponsored by the Incubator PMC; the Apache Software Foundation is based in the United States."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Apache Maka is an actively developed, free agent workspace with real sandboxing code and local model presets. The weak points today are unsigned Mac and Windows builds, incubator status and a website that shows more than the 0.3.0 release contains. Try it on a test folder if you accept that; if you need a signed, notarized installer, wait for a later release and check again."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Apache Maka website](https://maka.apache.org/en/) and [downloads page](https://maka.apache.org/en/downloads/), read 25 December 2026.",
          "[apache/maka repository](https://github.com/apache/maka): README, security policy, sandbox notes and the [0.3.0 source](https://github.com/apache/maka/tree/v0.3.0-incubating).",
          "[Release v0.3.0-incubating](https://github.com/apache/maka/releases/tag/v0.3.0-incubating): files and checksums.",
          "[Issue #7111](https://github.com/apache/maka/issues/7111) and [issue #8316](https://github.com/apache/maka/issues/8316)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Related Reading",
        items: [
          "[OpenWork Review](/power-local-llm/openwork-review) — a desktop agent for your files.",
          "[Goose Review](/power-local-llm/goose-review) — an open-source agent under the Linux Foundation.",
          "[Agent Zero Review](/power-local-llm/agent-zero-review) — a Docker-based autonomous agent.",
          "[Ollama Review](/power-local-llm/ollama-review) — a local model server Maka can use.",
          "[Local LLM Software Directory](/directory) — the catalogue of local AI tools."
        ]
      }
    },
    schema: {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: "Apache Maka Review: Mac and Windows Builds Unsigned",
      description: "Apache Maka 0.3.0 check: the Mac and Windows installers carry no developer signature, and the website's messaging bridges are not in this release.",
      url: "https://www.promptquorum.com/power-local-llm/apache-maka-review",
      inLanguage: "en",
      datePublished: "2026-12-25",
      dateModified: "2026-12-25",
      author: authorRef(),
      publisher: {
        "@type": "Organization",
        name: "PromptQuorum",
        url: "https://www.promptquorum.com"
      },
      about: [
        {
          "@type": "SoftwareApplication",
          name: "Apache Maka",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "macOS, Windows, Linux",
          softwareVersion: "0.3.0",
          license: "https://www.apache.org/licenses/LICENSE-2.0",
          url: "https://maka.apache.org/en/"
        }
      ],
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/apache-maka-review"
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
          name: "Apache Maka Review",
          item: "https://www.promptquorum.com/power-local-llm/apache-maka-review"
        }
      ]
    }
  },
  de: {
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/apache-maka-review-hero-de.webp",
    title: "Apache-Maka-Test: Mac- und Windows-Installer unsigniert",
    seoTitle: "Apache-Maka-Test: Mac- und Windows-Installer unsigniert",
    intro: "Apache Maka ist ein quelloffener Agenten-Arbeitsplatz im Apache Incubator, der auf Ihrem Rechner läuft und lokale oder Cloud-Modelle nutzen kann. Version 0.3.0 erschien am 13. Dezember 2026. Dieser Test stützt sich auf die [Projektwebsite](https://maka.apache.org/en/), das Repository und die Release-Dateien, gelesen am 25. Dezember 2026; PromptQuorum hat die Installer untersucht, ohne sie zu starten, und Maka nicht ausgeführt.",
    metaDescription: "Apache Maka 0.3.0 geprüft: Die Installer für Mac und Windows sind ohne Entwicklersignatur, und die Messenger-Anbindungen der Website fehlen.",
    twitterDescription: "Apache Maka im Check: unsignierte Mac- und Windows-Builds, lokale Modelle, Rechte und was die Website zeigt, das im Release fehlt.",
    audience: "Entwickler und technisch Versierte, die wissen möchten, was Apache Maka 0.3.0 installiert, wie es mit lokaler KI arbeitet und was vor dem Zugriff eines Agenten auf Dateien zu prüfen ist.",
    readTime: "7 Min. Lesezeit",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Apache Maka Test",
    targetKeywords: [
      "apache maka test",
      "apache maka download",
      "apache maka ollama",
      "maka agenten arbeitsplatz",
      "apache maka incubator",
      "maka baka agent"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Apache Maka ist ein kostenloser Agenten-Arbeitsplatz unter Apache-2.0 für Mac, Windows und Linux, der mit lokalen Modellen arbeiten kann.** **Vor der Installation: Die Mac-App 0.3.0 ist nicht notarisiert und der Windows-Installer nicht code-signiert.**",
    quickAnswerTop: {
      de: {
        question: "Läuft Apache Maka mit einem lokalen Modell?",
        answer: "Ja. Der Quellcode von 0.3.0 enthält Anbieter-Voreinstellungen für Ollama, LM Studio und LocalAI auf dem eigenen Rechner, neben Cloud-Anbietern wie Anthropic, OpenAI und Google.",
        bullets: [
          "Desktop-Builds: macOS auf Apple Silicon, Windows x64, Linux x64 und arm64.",
          "Kostenlos unter der Apache License 2.0.",
          "Ein Projekt im Apache Incubator, also noch nicht vollständig von der Apache Software Foundation anerkannt.",
          "Neueste Version 0.3.0, veröffentlicht am 13. Dezember 2026."
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "Kurzantwort",
        anchor: "quick-answer"
      },
      {
        label: "Bevor Sie Apache Maka installieren",
        anchor: "before-you-install"
      },
      {
        label: "Was ist Apache Maka?",
        anchor: "what-is-maka"
      },
      {
        label: "Apache Maka herunterladen",
        anchor: "get-it"
      },
      {
        label: "Apache Maka mit einem lokalen Modell nutzen",
        anchor: "local-models"
      },
      {
        label: "Funktionen laut Quellen",
        anchor: "features"
      },
      {
        label: "Berechtigungen und Daten",
        anchor: "permissions"
      },
      {
        label: "Für wen es geeignet ist",
        anchor: "who-should-use"
      },
      {
        label: "Was wir nicht prüfen konnten",
        anchor: "who-should-not-use"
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
            text: "Apache Maka ist ein Arbeitsplatz für Desktop und Terminal, in dem KI-Agenten nach Berechtigungsregeln mit Ihren Dateien arbeiten, mit einem Modell Ihrer Wahl."
          },
          {
            type: "plain-terms",
            text: "Sie installieren die Software, verbinden einen lokalen Modellserver oder ein Cloud-Konto, weisen dem Agenten einen Ordner zu und geben frei, was er tun darf."
          }
        ],
        items: [
          "Pflege: Die neuesten Commits im Hauptzweig stammen vom 25. Dezember 2026, daher gilt keine Warnung zu einem verwaisten Projekt.",
          "Die Website zeigt einen Assistenten namens Baka und sechs Messenger-Anbindungen; weder der Name Baka noch die Plugins stehen im Quellcode von 0.3.0.",
          "Das offizielle Apache-Release ist ein signiertes Quellcode-Archiv; die Desktop-Installer sind Komfort-Builds.",
          "Neue Chats starten laut 0.3.0-Code im Sandbox-Modus mit Schreibzugriff auf den Arbeitsordner; der Vollzugriff schaltet die Isolation ab."
        ],
        callouts: [
          {
            type: "note",
            text: "Grundlage sind die Projektwebsite, das Repository am [Tag 0.3.0](https://github.com/apache/maka/tree/v0.3.0-incubating) und die Release-Dateien, gelesen am 25. Dezember 2026. Tempo und Antwortqualität wurden nicht bewertet."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Bevor Sie Apache Maka installieren",
        content: "**Installer und Website passen nicht vollständig zusammen: Prüfen Sie zuerst Signatur und Funktionsumfang.**",
        items: [
          "Signatur: Wir haben die [Dateien von 0.3.0](https://github.com/apache/maka/releases/tag/v0.3.0-incubating) am 25. Dezember 2026 geprüft (macOS codesign, spctl und stapler; PE-Header der Windows-Datei). Die Mac-App trägt nur eine Ad-hoc-Signatur ohne Notarisierungsticket, und macOS Gatekeeper weist sie ab; die Windows-setup.exe hat keine Authenticode-Signatur. Die Prüfsummen der Downloads stimmten mit der veröffentlichten Liste überein.",
          "Website und Release: Die Kanal-Plugins für WeChat, Feishu, DingTalk, Slack, Discord und Telegram liegen im [Hauptzweig](https://github.com/apache/maka/tree/main/plugins/application), nicht im Tag 0.3.0; iOS gibt es nur als Nightly-.ipa.",
          "Bekannte Grenze: Eine offene [Nutzermeldung](https://github.com/apache/maka/issues/7111) beschreibt ein Gespräch, das nach einem Kontextüberlauf bei jeder Nachricht scheitert, wenn auch die Zusammenfassung fehlschlägt.",
          "Alternativen: [OpenWork](/de/power-local-llm/openwork-review), [Goose](/de/power-local-llm/goose-review) oder [Agent Zero](/de/power-local-llm/agent-zero-review).",
          "Was diese Seite ergänzt: die Signaturprüfung der Dateien und den Vergleich der Website mit dem veröffentlichten Quellcode."
        ],
        note: "Ein offener [Vorschlag im Projekt](https://github.com/apache/maka/issues/8316) sieht vor, die macOS-Nightlys zu signieren und zu notarisieren; an den Dateien von 0.3.0 ändert das nichts."
      },
      overview: {
        id: "what-is-maka",
        title: "Was ist Apache Maka?",
        content: [
          "**Maka ist ein Agenten-Arbeitsplatz mit einem in Rust geschriebenen Hintergrundprogramm, das Modelle ausführt, Berechtigungen durchsetzt und jeden Lauf in einer lokalen SQLite-Datenbank festhält.** Desktop-Fenster und Terminal verbinden sich mit diesem Programm, sodass das Schließen des Fensters eine laufende Aufgabe nicht beendet.",
          "Entwickelt wird das Projekt unter [apache/maka](https://github.com/apache/maka); es befindet sich im Incubator der Apache Software Foundation, die es also noch nicht vollständig anerkannt hat. Version 0.3.0 erschien am 13. Dezember 2026, die Entwicklung läuft im Hauptzweig weiter."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Apache Maka herunterladen",
        content: [
          "**Die Desktop-Installer liegen auf der [Download-Seite](https://maka.apache.org/en/downloads/) und bei GitHub Releases; eine Store-Version haben wir nicht gefunden.**"
        ],
        columns: [
          "Option",
          "So erhalten Sie es"
        ],
        rows: [
          {
            Option: "Mac (Apple Silicon)",
            "So erhalten Sie es": "[Maka-0.3.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-macos-arm64.dmg), etwa 166 MB"
          },
          {
            Option: "Windows (x64)",
            "So erhalten Sie es": "[Maka-0.3.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-windows-x64-setup.exe), Installation pro Benutzer ohne Adminrechte"
          },
          {
            Option: "Linux (x64, arm64)",
            "So erhalten Sie es": "[.tar.gz-Archive](https://github.com/apache/maka/releases/tag/v0.3.0-incubating), glibc 2.28 oder neuer, ./maka/install.sh ausführen"
          },
          {
            Option: "Kommandozeile",
            "So erhalten Sie es": "npm install --global @maka-agent/cli"
          },
          {
            Option: "Website",
            "So erhalten Sie es": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            Option: "Datenschutzerklärung",
            "So erhalten Sie es": "[Datenschutzerklärung der Apache Software Foundation](https://privacy.apache.org/policies/privacy-policy-public.html), für die Websites der Stiftung"
          },
          {
            Option: "Quellcode",
            "So erhalten Sie es": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "Es handelt sich um Komfort-Builds, nicht um offizielle Apache-Releases. Der Signaturstatus steht unter Bevor Sie installieren."
      },
      localModels: {
        id: "local-models",
        title: "Apache Maka mit einem lokalen Modell nutzen",
        content: [
          "**Maka liefert kein Modell mit: Sie verbinden einen lokalen Server oder einen Cloud-Anbieter.**"
        ],
        numberedItems: [
          "Installieren Sie einen lokalen Modellserver wie [Ollama](/de/power-local-llm/ollama-review) oder [LM Studio](/de/power-local-llm/lm-studio-review) und laden Sie ein Modell mit Tool-Calls.",
          "Fügen Sie in Maka den Anbieter Ollama oder LM Studio hinzu; die Voreinstellungen zeigen auf 127.0.0.1 und brauchen keinen API-Schlüssel.",
          "Wählen Sie das Modell und starten Sie einen Chat in einem Testordner, bevor Sie echte Projektdateien verwenden.",
          "Prüfen Sie den Sandbox-Modus der Sitzung, bevor der Agent Dateien schreiben oder Befehle ausführen darf."
        ],
        note: "Der Speicherbedarf hängt vom geladenen Modell ab; das Projekt nennt keine Mindesthardware."
      },
      features: {
        id: "features",
        title: "Funktionen laut Quellen",
        content: [
          "**Diese Punkte stammen aus dem README und dem Quellcode von 0.3.0; keiner wurde getestet.**"
        ],
        items: [
          "**Sandbox.** Befehle werden unter macOS mit Seatbelt, unter Linux mit bubblewrap und unter Windows mit Microsoft MXC oder einem Konto mit geringen Rechten isoliert.",
          "**Code und Browser.** Agenten können im Code Mode JavaScript oder Python ausführen und einen Browser steuern.",
          "**MCP und externe Agenten.** Maka bindet MCP-Server ein und kann installiertes Claude Code, Codex und Antigravity steuern.",
          "**Gedächtnis.** Gespeicherte Einträge lassen sich ansehen, ändern und ausblenden.",
          "**Oberflächensprachen.** Die Sprachliste von 0.3.0 enthält Deutsch, Englisch, Chinesisch, Japanisch, Koreanisch, Französisch, Spanisch und brasilianisches Portugiesisch; Arabisch steht nicht darauf."
        ]
      },
      permissions: {
        id: "permissions",
        title: "Berechtigungen und Daten",
        content: [
          "**Die Sandbox schützt nur, solange sie aktiv ist.** Der Quellcode von 0.3.0 kennt die Stufen Nur-Lesen, Schreiben im Arbeitsordner und Vollzugriff und beschreibt den Vollzugriff als Abschalten der Isolation; Computer Use ist dann ohne weitere Zustimmung für Apps, Browser oder Audio möglich.",
          "Laut [Sicherheitsrichtlinie](https://github.com/apache/maka/blob/main/SECURITY.md) laufen stdio-MCP-Server unter Ihrem Benutzerkonto außerhalb der Dateisystem-Sandbox; Plugins und MCP-Server gelten als vertrauenswürdige Erweiterungen. Bei einem Cloud-Anbieter gehen Ihre Eingaben und die vom Agenten gesendeten Dateiinhalte an diesen Anbieter. Eine Aussage zur Telemetrie der App haben wir in README, Sicherheitsrichtlinie und Website nicht gefunden."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Für wen es geeignet ist",
        items: [
          "**Entwickler**, die einen quelloffenen Agenten mit Berechtigungsmodell möchten und einen unsignierten Build einschätzen können.",
          "**Ollama- oder LM-Studio-Nutzer**, die einen Agenten für lokale Dateien suchen.",
          "**Wer selbst kompilieren kann** und das signierte Apache-Quellarchiv prüfen möchte."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Was wir nicht prüfen konnten",
        items: [
          "**Verhalten im Betrieb.** PromptQuorum hat Maka nicht ausgeführt; Stabilität, Tempo und Antwortqualität bleiben offen.",
          "**Windows-Warnungen.** Wir haben die Datei auf einem Mac gelesen; die Reaktion von Windows SmartScreen wurde nicht getestet.",
          "**Netzwerkverkehr.** Wir haben nicht beobachtet, was die App sendet.",
          "**Stärke der Sandbox.** Die Isolation wurde von uns nicht auditiert."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Alternativen im Vergleich",
        columns: [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wesentlicher Unterschied"
        ],
        rows: [
          {
            App: "[OpenWork](/de/power-local-llm/openwork-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Desktop-App kostenlos, Cloud-Tarife kostenpflichtig / MIT plus EE-Lizenzordner",
            "Wesentlicher Unterschied": "Desktop-Agent auf Basis von OpenCode, lokale Modelle über Ollama"
          },
          {
            App: "[Goose](/de/power-local-llm/goose-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / Apache-2.0",
            "Wesentlicher Unterschied": "Agent für Coding und Automatisierung unter der Linux Foundation"
          },
          {
            App: "[Agent Zero](/de/power-local-llm/agent-zero-review)",
            Plattformen: "Mac, Windows, Linux",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wesentlicher Unterschied": "Autonomer Agent auf Docker-Basis mit Weboberfläche"
          }
        ],
        note: "Prüfen Sie die aktuellen Bedingungen auf der jeweiligen Projektseite; keines davon wurde gegen Maka getestet."
      },
      faq: {
        id: "faq",
        title: "Häufige Fragen",
        faqs: [
          {
            q: "Ist Apache Maka ein offizielles Apache-Release?",
            a: "Offiziell ist das signierte Quellcode-Archiv. Die .dmg-, .exe- und Linux-Dateien sowie das npm-Paket bezeichnet das Projekt als Komfort-Builds."
          },
          {
            q: "Warum öffnet macOS Maka nicht?",
            a: "Die App 0.3.0 hat keine Apple-Developer-ID-Signatur und keine Notarisierung, deshalb blockiert Gatekeeper sie standardmäßig. Prüfen Sie die Prüfsumme, bevor Sie das übergehen; eine Übereinstimmung zeigt nur, dass es die veröffentlichte Datei ist, nicht dass sie sicher ist."
          },
          {
            q: "Läuft es auf einem Intel-Mac?",
            a: "Das Release 0.3.0 führt nur einen macOS-Build für Apple Silicon auf."
          },
          {
            q: "Wer steht hinter Apache Maka?",
            a: "Es wird von seiner Community als Podling im Apache Incubator entwickelt, gefördert vom Incubator PMC; die Apache Software Foundation hat ihren Sitz in den USA."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Fazit",
        content: "Apache Maka ist ein aktiv entwickelter, kostenloser Agenten-Arbeitsplatz mit echtem Sandbox-Code und Voreinstellungen für lokale Modelle. Schwachpunkte sind derzeit unsignierte Mac- und Windows-Builds, der Incubator-Status und eine Website, die mehr zeigt, als das Release 0.3.0 enthält. Wer das akzeptiert, testet in einem Testordner; wer einen signierten und notarisierten Installer braucht, wartet auf eine spätere Version und prüft erneut."
      },
      sources: {
        id: "sources",
        title: "Quellen",
        items: [
          "[Apache-Maka-Website](https://maka.apache.org/en/) und [Download-Seite](https://maka.apache.org/en/downloads/), gelesen am 25. Dezember 2026.",
          "[Repository apache/maka](https://github.com/apache/maka): README, Sicherheitsrichtlinie, Sandbox-Hinweise und [Quellcode 0.3.0](https://github.com/apache/maka/tree/v0.3.0-incubating).",
          "[Release v0.3.0-incubating](https://github.com/apache/maka/releases/tag/v0.3.0-incubating): Dateien und Prüfsummen.",
          "[Issue #7111](https://github.com/apache/maka/issues/7111) und [Issue #8316](https://github.com/apache/maka/issues/8316)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Weiterlesen",
        items: [
          "[OpenWork im Test](/de/power-local-llm/openwork-review) — ein Desktop-Agent für Ihre Dateien.",
          "[Goose im Test](/de/power-local-llm/goose-review) — ein quelloffener Agent unter der Linux Foundation.",
          "[Agent Zero im Test](/de/power-local-llm/agent-zero-review) — ein autonomer Agent auf Docker-Basis.",
          "[Ollama im Test](/de/power-local-llm/ollama-review) — ein lokaler Modellserver, den Maka nutzen kann.",
          "[Verzeichnis für lokale LLM-Software](/de/directory) — der Katalog für lokale KI-Werkzeuge."
        ]
      }
    }
  },
  fr: {
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/apache-maka-review-hero-fr.webp",
    title: "Apache Maka : installeurs Mac et Windows non signés",
    seoTitle: "Apache Maka : installeurs Mac et Windows non signés",
    intro: "Apache Maka est un espace de travail d'agents open source, en incubation à l'Apache Incubator, qui tourne sur votre ordinateur avec des modèles locaux ou cloud. La version 0.3.0 a été publiée le 13 décembre 2026. Ce test s'appuie sur le [site du projet](https://maka.apache.org/en/), le dépôt et les fichiers de la version, lus le 25 décembre 2026 ; PromptQuorum a inspecté les installeurs sans les lancer et n'a pas exécuté Maka.",
    metaDescription: "Apache Maka 0.3.0 vérifié : les installeurs Mac et Windows n'ont pas de signature développeur et les passerelles de messagerie du site manquent.",
    twitterDescription: "Apache Maka : versions Mac et Windows non signées, modèles locaux, autorisations et ce que le site montre mais que la version ne contient pas.",
    audience: "Les développeurs et utilisateurs techniques qui veulent savoir ce qu'Apache Maka 0.3.0 installe, comment il fonctionne avec une IA locale et quoi vérifier avant de laisser un agent agir sur leurs fichiers.",
    readTime: "7 min de lecture",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "test Apache Maka",
    targetKeywords: [
      "apache maka avis",
      "apache maka télécharger",
      "apache maka ollama",
      "espace de travail agent maka",
      "apache maka incubator",
      "maka agent baka"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Apache Maka est un espace de travail d'agents gratuit sous licence Apache-2.0 pour Mac, Windows et Linux, capable d'utiliser des modèles locaux.** **Avant d'installer : l'application Mac 0.3.0 n'est pas notariée et l'installeur Windows n'est pas signé.**",
    quickAnswerTop: {
      fr: {
        question: "Apache Maka fonctionne-t-il avec un modèle local ?",
        answer: "Oui. Le code source de la version 0.3.0 contient des préréglages pour Ollama, LM Studio et LocalAI sur votre machine, à côté de fournisseurs cloud comme Anthropic, OpenAI et Google.",
        bullets: [
          "Versions de bureau : macOS sur Apple Silicon, Windows x64, Linux x64 et arm64.",
          "Gratuit sous licence Apache 2.0.",
          "Projet de l'Apache Incubator, donc pas encore pleinement reconnu par l'Apache Software Foundation.",
          "Dernière version 0.3.0, publiée le 13 décembre 2026."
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
        label: "Avant d'installer Apache Maka",
        anchor: "before-you-install"
      },
      {
        label: "Qu'est-ce qu'Apache Maka ?",
        anchor: "what-is-maka"
      },
      {
        label: "Télécharger Apache Maka",
        anchor: "get-it"
      },
      {
        label: "Utiliser Apache Maka avec un modèle local",
        anchor: "local-models"
      },
      {
        label: "Fonctions citées par les sources",
        anchor: "features"
      },
      {
        label: "Autorisations et données",
        anchor: "permissions"
      },
      {
        label: "Pour qui est-ce",
        anchor: "who-should-use"
      },
      {
        label: "Ce que nous n'avons pas pu vérifier",
        anchor: "who-should-not-use"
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
            text: "Apache Maka est un espace de travail pour bureau et terminal où des agents d'IA agissent sur vos fichiers selon des règles d'autorisation, avec le modèle de votre choix."
          },
          {
            type: "plain-terms",
            text: "Vous l'installez, vous reliez un serveur de modèles local ou un compte cloud, vous désignez un dossier à l'agent et vous approuvez ce qu'il peut faire."
          }
        ],
        items: [
          "Maintenance : les derniers commits de la branche principale datent du 25 décembre 2026, donc aucun avertissement de projet délaissé.",
          "Le site présente un assistant Baka et six passerelles de messagerie ; ni le nom Baka ni ces plugins ne figurent dans le code source 0.3.0.",
          "La version Apache officielle est une archive source signée ; les installeurs de bureau sont des versions de confort.",
          "Selon le code 0.3.0, les nouvelles conversations démarrent en bac à sable avec écriture limitée à l'espace de travail ; un mode d'accès complet désactive l'isolation."
        ],
        callouts: [
          {
            type: "note",
            text: "D'après le site du projet, le dépôt à l'[étiquette 0.3.0](https://github.com/apache/maka/tree/v0.3.0-incubating) et les fichiers de la version, lus le 25 décembre 2026. La vitesse et la qualité des réponses n'ont pas été évaluées."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Avant d'installer Apache Maka",
        content: "**Les installeurs et le site ne concordent pas entièrement : vérifiez d’abord la signature et les fonctions.**",
        items: [
          "Signature : nous avons vérifié les [fichiers 0.3.0](https://github.com/apache/maka/releases/tag/v0.3.0-incubating) le 25 décembre 2026 (codesign, spctl et stapler sous macOS ; en-tête PE du fichier Windows). L'application Mac n'a qu'une signature ad hoc sans ticket de notarisation et Gatekeeper la rejette ; le fichier setup.exe pour Windows n'a pas de signature Authenticode. Les sommes de contrôle correspondaient à la liste publiée.",
          "Site et version : les plugins de canaux WeChat, Feishu, DingTalk, Slack, Discord et Telegram sont sur la [branche principale](https://github.com/apache/maka/tree/main/plugins/application), pas dans l'étiquette 0.3.0 ; iOS n'existe qu'en .ipa nocturne.",
          "Limite connue : un [signalement d'utilisateur](https://github.com/apache/maka/issues/7111) ouvert décrit une conversation qui échoue à chaque message après un dépassement de contexte lorsque le résumé échoue aussi.",
          "Alternatives : [OpenWork](/fr/power-local-llm/openwork-review), [Goose](/fr/power-local-llm/goose-review) ou [Agent Zero](/fr/power-local-llm/agent-zero-review).",
          "Ce que cette page ajoute : la vérification des signatures et la comparaison du site avec le code publié."
        ],
        note: "Une [proposition ouverte du projet](https://github.com/apache/maka/issues/8316) vise à signer et notarier les versions nocturnes macOS ; elle ne modifie pas les fichiers 0.3.0."
      },
      overview: {
        id: "what-is-maka",
        title: "Qu'est-ce qu'Apache Maka ?",
        content: [
          "**Maka est un espace de travail d'agents doté d'un programme en arrière-plan, écrit en Rust, qui exécute les modèles, applique les autorisations et consigne chaque exécution dans une base SQLite locale.** La fenêtre de bureau et le terminal s'y connectent : fermer la fenêtre n'interrompt pas une tâche en cours.",
          "Le projet est développé sur [apache/maka](https://github.com/apache/maka) et se trouve en incubation à l'Apache Software Foundation, qui ne l'a donc pas encore pleinement reconnu. La version 0.3.0 date du 13 décembre 2026 et le développement continue sur la branche principale."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Télécharger Apache Maka",
        content: [
          "**Les installeurs de bureau sont sur la [page de téléchargement](https://maka.apache.org/en/downloads/) et sur GitHub Releases ; nous n'avons trouvé aucune version en boutique d'applications.**"
        ],
        columns: [
          "Option",
          "Comment l'obtenir"
        ],
        rows: [
          {
            Option: "Mac (Apple Silicon)",
            "Comment l'obtenir": "[Maka-0.3.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-macos-arm64.dmg), environ 166 Mo"
          },
          {
            Option: "Windows (x64)",
            "Comment l'obtenir": "[Maka-0.3.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-windows-x64-setup.exe), installation par utilisateur sans droits administrateur"
          },
          {
            Option: "Linux (x64, arm64)",
            "Comment l'obtenir": "[archives .tar.gz](https://github.com/apache/maka/releases/tag/v0.3.0-incubating), glibc 2.28 ou plus récent, lancer ./maka/install.sh"
          },
          {
            Option: "Ligne de commande",
            "Comment l'obtenir": "npm install --global @maka-agent/cli"
          },
          {
            Option: "Site web",
            "Comment l'obtenir": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            Option: "Politique de confidentialité",
            "Comment l'obtenir": "[politique de l'Apache Software Foundation](https://privacy.apache.org/policies/privacy-policy-public.html), rédigée pour les sites de la fondation"
          },
          {
            Option: "Code source",
            "Comment l'obtenir": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "Ce sont des versions de confort, pas des versions Apache officielles. L'état de la signature est décrit dans la section Avant d'installer."
      },
      localModels: {
        id: "local-models",
        title: "Utiliser Apache Maka avec un modèle local",
        content: [
          "**Maka ne fournit aucun modèle : vous reliez un serveur local ou un fournisseur cloud.**"
        ],
        numberedItems: [
          "Installez un serveur de modèles local comme [Ollama](/fr/power-local-llm/ollama-review) ou [LM Studio](/fr/power-local-llm/lm-studio-review) et chargez un modèle capable d’appeler des outils.",
          "Dans Maka, ajoutez le fournisseur Ollama ou LM Studio ; les préréglages pointent vers 127.0.0.1 et ne demandent pas de clé d'API.",
          "Choisissez le modèle et lancez une conversation dans un dossier de test avant d’utiliser de vrais fichiers.",
          "Vérifiez le mode bac à sable de la session avant d'autoriser l'agent à écrire des fichiers ou exécuter des commandes."
        ],
        note: "Les besoins en mémoire dépendent du modèle chargé ; le projet ne publie aucun matériel minimal."
      },
      features: {
        id: "features",
        title: "Fonctions citées par les sources",
        content: [
          "**Ces points viennent du README et du code 0.3.0 ; aucun n’a été testé.**"
        ],
        items: [
          "**Bac à sable.** Les commandes sont isolées par Seatbelt sur macOS, bubblewrap sur Linux et Microsoft MXC ou un compte à faibles privilèges sur Windows.",
          "**Code et navigateur.** Les agents peuvent exécuter du JavaScript ou du Python en Code Mode et piloter un navigateur.",
          "**MCP et agents externes.** Maka se connecte à des serveurs MCP et peut piloter Claude Code, Codex et Antigravity installés.",
          "**Mémoire.** Les enregistrements peuvent être consultés, modifiés et masqués par l’utilisateur.",
          "**Langues de l'interface.** La liste 0.3.0 comprend le français, l'anglais, le chinois, le japonais, le coréen, l'allemand, l'espagnol et le portugais du Brésil ; l'arabe n'y figure pas."
        ]
      },
      permissions: {
        id: "permissions",
        title: "Autorisations et données",
        content: [
          "**Le bac à sable ne protège que lorsqu'il est actif.** Le code 0.3.0 définit les niveaux lecture seule, écriture dans l'espace de travail et accès complet, et décrit ce dernier comme désactivant l'isolation et permettant Computer Use sans autre consentement pour les applications, le navigateur ou l'audio.",
          "La [politique de sécurité](https://github.com/apache/maka/blob/main/SECURITY.md) indique que les serveurs MCP stdio s'exécutent sous votre compte système hors du bac à sable de fichiers, et considère plugins et serveurs MCP comme des extensions de confiance. Avec un fournisseur cloud, vos requêtes et le contenu envoyé par l'agent parviennent à ce fournisseur. Nous n'avons trouvé aucune mention de télémétrie de l'application dans le README, la politique de sécurité ou le site."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Pour qui est-ce",
        items: [
          "**Les développeurs** qui veulent un agent open source avec un modèle d'autorisations et savent évaluer une version non signée.",
          "**Les utilisateurs d’Ollama ou de LM Studio** qui cherchent un agent pour leurs fichiers locaux.",
          "**Ceux qui peuvent compiler** et veulent vérifier l'archive source Apache signée."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Ce que nous n'avons pas pu vérifier",
        items: [
          "**Comportement à l'usage.** PromptQuorum n'a pas exécuté Maka ; stabilité, vitesse et qualité restent ouvertes.",
          "**Alertes Windows.** Le fichier a été lu sur un Mac ; la réaction de Windows SmartScreen n'a pas été testée.",
          "**Trafic réseau.** Nous n'avons pas observé ce que l'application envoie.",
          "**Solidité du bac à sable.** Nous n’avons pas audité l’isolation."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concurrents et alternatives",
        columns: [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        rows: [
          {
            Application: "[OpenWork](/fr/power-local-llm/openwork-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Application gratuite, offres cloud payantes / MIT et dossier sous licence EE",
            "Différence principale": "Agent de bureau bâti sur OpenCode, modèles locaux via Ollama"
          },
          {
            Application: "[Goose](/fr/power-local-llm/goose-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Agent pour le code et l'automatisation sous la Linux Foundation"
          },
          {
            Application: "[Agent Zero](/fr/power-local-llm/agent-zero-review)",
            Plateformes: "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Agent autonome basé sur Docker avec interface web"
          }
        ],
        note: "Vérifiez les conditions à jour sur la page de chaque projet ; aucun n’a été comparé à Maka par des tests."
      },
      faq: {
        id: "faq",
        title: "Questions fréquentes",
        faqs: [
          {
            q: "Apache Maka est-il une version Apache officielle ?",
            a: "La version officielle est l'archive source signée. Les fichiers .dmg, .exe, les archives Linux et le paquet npm sont présentés par le projet comme des versions de confort."
          },
          {
            q: "Pourquoi macOS refuse-t-il d'ouvrir Maka ?",
            a: "L'application 0.3.0 n'a ni signature Apple Developer ID ni notarisation, Gatekeeper la bloque donc par défaut. Vérifiez la somme de contrôle avant de passer outre ; une concordance montre que le fichier est bien celui publié, pas qu'il est sûr."
          },
          {
            q: "Fonctionne-t-il sur un Mac Intel ?",
            a: "La version 0.3.0 ne propose une version macOS que pour Apple Silicon."
          },
          {
            q: "Qui est derrière Apache Maka ?",
            a: "Sa communauté le développe en tant que podling de l'Apache Incubator, parrainé par l'Incubator PMC ; l'Apache Software Foundation est établie aux États-Unis."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Verdict",
        content: "Apache Maka est un espace de travail d'agents gratuit et activement développé, avec un vrai code de bac à sable et des préréglages pour les modèles locaux. Ses points faibles actuels : des versions Mac et Windows non signées, le statut d'incubation et un site qui montre plus que la version 0.3.0 ne contient. Si vous l'acceptez, essayez-le dans un dossier de test ; si vous exigez un installeur signé et notarié, attendez une version ultérieure et revérifiez."
      },
      sources: {
        id: "sources",
        title: "Sources",
        items: [
          "[Site Apache Maka](https://maka.apache.org/en/) et [page de téléchargement](https://maka.apache.org/en/downloads/), consultés le 25 décembre 2026.",
          "[Dépôt apache/maka](https://github.com/apache/maka) : README, politique de sécurité, notes sur le bac à sable et [code source 0.3.0](https://github.com/apache/maka/tree/v0.3.0-incubating).",
          "[Version v0.3.0-incubating](https://github.com/apache/maka/releases/tag/v0.3.0-incubating) : fichiers et sommes de contrôle.",
          "[Ticket #7111](https://github.com/apache/maka/issues/7111) et [ticket #8316](https://github.com/apache/maka/issues/8316)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "À lire aussi",
        items: [
          "[Test d’OpenWork](/fr/power-local-llm/openwork-review) — un agent de bureau pour vos fichiers.",
          "[Test de Goose](/fr/power-local-llm/goose-review) — un agent open source sous la Linux Foundation.",
          "[Test d’Agent Zero](/fr/power-local-llm/agent-zero-review) — un agent autonome basé sur Docker.",
          "[Test d’Ollama](/fr/power-local-llm/ollama-review) — un serveur de modèles local utilisable par Maka.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue des outils d’IA locale."
        ]
      }
    }
  },
  es: {
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/apache-maka-review-hero-es.webp",
    title: "Apache Maka: instaladores de Mac y Windows sin firma",
    seoTitle: "Apache Maka: instaladores de Mac y Windows sin firma",
    intro: "Apache Maka es un espacio de trabajo de agentes de código abierto, en la Apache Incubator, que se ejecuta en tu equipo y puede usar modelos locales o en la nube. La versión 0.3.0 se publicó el 13 de diciembre de 2026. Este análisis se basa en la [web del proyecto](https://maka.apache.org/en/), el repositorio y los archivos de la versión, leídos el 25 de diciembre de 2026; PromptQuorum inspeccionó los instaladores sin abrirlos y no ha ejecutado Maka.",
    metaDescription: "Apache Maka 0.3.0 revisado: los instaladores de Mac y Windows no tienen firma de desarrollador y faltan las integraciones de mensajería de la web.",
    twitterDescription: "Apache Maka: versiones de Mac y Windows sin firma, modelos locales, permisos y lo que la web muestra pero la versión no incluye.",
    audience: "Desarrolladores y usuarios técnicos que quieren saber qué instala Apache Maka 0.3.0, cómo funciona con IA local y qué revisar antes de dejar que un agente trabaje en sus archivos.",
    readTime: "7 min de lectura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análisis de Apache Maka",
    targetKeywords: [
      "apache maka opinión",
      "apache maka descargar",
      "apache maka ollama",
      "espacio de trabajo de agentes maka",
      "apache maka incubator",
      "maka agente baka"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Apache Maka es un espacio de trabajo de agentes gratuito bajo Apache-2.0 para Mac, Windows y Linux que puede usar modelos locales.** **Antes de instalar: la app de Mac 0.3.0 no está notarizada y el instalador de Windows no está firmado.**",
    quickAnswerTop: {
      es: {
        question: "¿Funciona Apache Maka con un modelo local?",
        answer: "Sí. El código de la versión 0.3.0 incluye ajustes predefinidos para Ollama, LM Studio y LocalAI en tu equipo, además de proveedores en la nube como Anthropic, OpenAI y Google.",
        bullets: [
          "Versiones de escritorio: macOS en Apple Silicon, Windows x64, Linux x64 y arm64.",
          "Gratis bajo la licencia Apache 2.0.",
          "Proyecto de la Apache Incubator, por lo que aún no cuenta con el respaldo completo de la Apache Software Foundation.",
          "Última versión 0.3.0, publicada el 13 de diciembre de 2026."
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
        label: "Antes de instalar Apache Maka",
        anchor: "before-you-install"
      },
      {
        label: "¿Qué es Apache Maka?",
        anchor: "what-is-maka"
      },
      {
        label: "Descargar Apache Maka",
        anchor: "get-it"
      },
      {
        label: "Usar Apache Maka con un modelo local",
        anchor: "local-models"
      },
      {
        label: "Funciones según las fuentes",
        anchor: "features"
      },
      {
        label: "Permisos y datos",
        anchor: "permissions"
      },
      {
        label: "Para quién es",
        anchor: "who-should-use"
      },
      {
        label: "Lo que no pudimos verificar",
        anchor: "who-should-not-use"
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
            text: "Apache Maka es un espacio de escritorio y terminal en el que agentes de IA trabajan con tus archivos según reglas de permisos, con el modelo que elijas."
          },
          {
            type: "plain-terms",
            text: "Lo instalas, conectas un servidor de modelos local o una cuenta en la nube, indicas una carpeta al agente y apruebas lo que puede hacer."
          }
        ],
        items: [
          "Mantenimiento: los commits más recientes de la rama principal son del 25 de diciembre de 2026, así que no procede el aviso de proyecto abandonado.",
          "La web muestra un asistente Baka y seis integraciones de mensajería; ni el nombre Baka ni esos plugins están en el código 0.3.0.",
          "La versión oficial de Apache es un archivo de código fuente firmado; los instaladores de escritorio son compilaciones de conveniencia.",
          "Según el código 0.3.0, los chats nuevos empiezan en modo sandbox con escritura en el espacio de trabajo; un modo de acceso total desactiva el aislamiento."
        ],
        callouts: [
          {
            type: "note",
            text: "Basado en la web del proyecto, el repositorio en la [etiqueta 0.3.0](https://github.com/apache/maka/tree/v0.3.0-incubating) y los archivos de la versión, leídos el 25 de diciembre de 2026. No se evaluaron la velocidad ni la calidad de las respuestas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar Apache Maka",
        content: "**Los instaladores y la web no coinciden del todo: revisa primero la firma y las funciones.**",
        items: [
          "Firma: comprobamos los [archivos 0.3.0](https://github.com/apache/maka/releases/tag/v0.3.0-incubating) el 25 de diciembre de 2026 (codesign, spctl y stapler de macOS; cabecera PE del archivo de Windows). La app de Mac solo tiene una firma ad hoc sin ticket de notarización y Gatekeeper la rechaza; el setup.exe de Windows no tiene firma Authenticode. Las sumas de verificación coincidían con la lista publicada.",
          "Web frente a versión: los plugins de canal para WeChat, Feishu, DingTalk, Slack, Discord y Telegram están en la [rama principal](https://github.com/apache/maka/tree/main/plugins/application), no en la etiqueta 0.3.0; iOS solo existe como .ipa nocturna.",
          "Límite conocido: un [informe de usuario](https://github.com/apache/maka/issues/7111) abierto describe una conversación que falla en cada turno tras un desbordamiento de contexto si el resumen también falla.",
          "Alternativas: [OpenWork](/es/power-local-llm/openwork-review), [Goose](/es/power-local-llm/goose-review) o [Agent Zero](/es/power-local-llm/agent-zero-review).",
          "Qué aporta esta página: la comprobación de firmas y la comparación de la web con el código publicado."
        ],
        note: "Una [propuesta abierta del proyecto](https://github.com/apache/maka/issues/8316) pretende firmar y notarizar las compilaciones nocturnas de macOS; no cambia los archivos 0.3.0."
      },
      overview: {
        id: "what-is-maka",
        title: "¿Qué es Apache Maka?",
        content: [
          "**Maka es un espacio de trabajo de agentes con un programa en segundo plano, escrito en Rust, que ejecuta los modelos, aplica los permisos y registra cada ejecución en una base SQLite local.** La ventana de escritorio y el terminal se conectan a él, así que cerrar la ventana no detiene una tarea en curso.",
          "El proyecto se desarrolla en [apache/maka](https://github.com/apache/maka) y está en incubación en la Apache Software Foundation, que por tanto aún no lo respalda por completo. La versión 0.3.0 es del 13 de diciembre de 2026 y el desarrollo sigue en la rama principal."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Descargar Apache Maka",
        content: [
          "**Los instaladores de escritorio están en la [página de descargas](https://maka.apache.org/en/downloads/) y en GitHub Releases; no encontramos versión en ninguna tienda.**"
        ],
        columns: [
          "Opción",
          "Cómo conseguirlo"
        ],
        rows: [
          {
            Opción: "Mac (Apple Silicon)",
            "Cómo conseguirlo": "[Maka-0.3.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-macos-arm64.dmg), unos 166 MB"
          },
          {
            Opción: "Windows (x64)",
            "Cómo conseguirlo": "[Maka-0.3.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-windows-x64-setup.exe), se instala por usuario sin permisos de administrador"
          },
          {
            Opción: "Linux (x64, arm64)",
            "Cómo conseguirlo": "[archivos .tar.gz](https://github.com/apache/maka/releases/tag/v0.3.0-incubating), glibc 2.28 o superior, ejecutar ./maka/install.sh"
          },
          {
            Opción: "Línea de comandos",
            "Cómo conseguirlo": "npm install --global @maka-agent/cli"
          },
          {
            Opción: "Sitio web",
            "Cómo conseguirlo": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            Opción: "Política de privacidad",
            "Cómo conseguirlo": "[política de la Apache Software Foundation](https://privacy.apache.org/policies/privacy-policy-public.html), redactada para los sitios de la fundación"
          },
          {
            Opción: "Código fuente",
            "Cómo conseguirlo": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "Son compilaciones de conveniencia, no versiones oficiales de Apache. El estado de la firma se describe en Antes de instalar."
      },
      localModels: {
        id: "local-models",
        title: "Usar Apache Maka con un modelo local",
        content: [
          "**Maka no trae ningún modelo: conectas un servidor local o un proveedor en la nube.**"
        ],
        numberedItems: [
          "Instala un servidor de modelos local como [Ollama](/es/power-local-llm/ollama-review) o [LM Studio](/es/power-local-llm/lm-studio-review) y carga un modelo que admita llamadas a herramientas.",
          "En Maka, añade el proveedor Ollama o LM Studio; los ajustes apuntan a 127.0.0.1 y no requieren clave de API.",
          "Elige el modelo y abre un chat en una carpeta de prueba antes de usar archivos reales.",
          "Comprueba el modo sandbox de la sesión antes de dejar que el agente escriba archivos o ejecute comandos."
        ],
        note: "La memoria necesaria depende del modelo cargado; el proyecto no publica un hardware mínimo."
      },
      features: {
        id: "features",
        title: "Funciones según las fuentes",
        content: [
          "**Estos puntos proceden del README y del código 0.3.0; ninguno se probó.**"
        ],
        items: [
          "**Sandbox.** Los comandos se aíslan con Seatbelt en macOS, bubblewrap en Linux y Microsoft MXC o una cuenta de pocos privilegios en Windows.",
          "**Código y navegador.** Los agentes pueden ejecutar JavaScript o Python en Code Mode y controlar un navegador.",
          "**MCP y agentes externos.** Maka se conecta a servidores MCP y puede manejar Claude Code, Codex y Antigravity instalados.",
          "**Memoria.** El usuario puede ver, cambiar y ocultar los registros de memoria.",
          "**Idiomas de la interfaz.** La lista de 0.3.0 incluye español, inglés, chino, japonés, coreano, alemán, francés y portugués de Brasil; el árabe no está."
        ]
      },
      permissions: {
        id: "permissions",
        title: "Permisos y datos",
        content: [
          "**El sandbox solo protege mientras está activo.** El código 0.3.0 define los niveles de solo lectura, escritura en el espacio de trabajo y acceso total, y describe este último como la desactivación del aislamiento, con Computer Use sin más consentimiento para aplicaciones, navegador o audio.",
          "La [política de seguridad](https://github.com/apache/maka/blob/main/SECURITY.md) dice que los servidores MCP stdio se ejecutan con tu cuenta del sistema fuera del sandbox de archivos y trata plugins y servidores MCP como extensiones de confianza. Con un proveedor en la nube, tus peticiones y el contenido que envíe el agente llegan a ese proveedor. No encontramos ninguna declaración sobre telemetría de la app en el README, la política de seguridad ni la web."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quién es",
        items: [
          "**Desarrolladores** que quieran un agente de código abierto con modelo de permisos y sepan valorar una compilación sin firma.",
          "**Usuarios de Ollama o LM Studio** que busquen un agente para sus archivos locales.",
          "**Quien pueda compilar** y quiera verificar el archivo fuente firmado de Apache."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "Lo que no pudimos verificar",
        items: [
          "**Comportamiento en uso.** PromptQuorum no ejecutó Maka; estabilidad, velocidad y calidad quedan abiertas.",
          "**Avisos de Windows.** Leímos el archivo en un Mac; no se probó la reacción de Windows SmartScreen.",
          "**Tráfico de red.** No observamos qué envía la app.",
          "**Solidez del sandbox.** No auditamos el aislamiento."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Competidores y alternativas",
        columns: [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        rows: [
          {
            App: "[OpenWork](/es/power-local-llm/openwork-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "App gratis, planes en la nube de pago / MIT más carpeta con licencia EE",
            "Diferencia principal": "Agente de escritorio basado en OpenCode, modelos locales vía Ollama"
          },
          {
            App: "[Goose](/es/power-local-llm/goose-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Agente de código y automatización bajo la Linux Foundation"
          },
          {
            App: "[Agent Zero](/es/power-local-llm/agent-zero-review)",
            Plataformas: "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Agente autónomo basado en Docker con interfaz web"
          }
        ],
        note: "Consulta las condiciones actuales en la página de cada proyecto; ninguno se probó frente a Maka."
      },
      faq: {
        id: "faq",
        title: "Preguntas frecuentes",
        faqs: [
          {
            q: "¿Apache Maka es una versión oficial de Apache?",
            a: "La oficial es el archivo de código fuente firmado. El proyecto presenta los .dmg, .exe, los archivos de Linux y el paquete npm como compilaciones de conveniencia."
          },
          {
            q: "¿Por qué macOS no abre Maka?",
            a: "La app 0.3.0 no tiene firma Apple Developer ID ni notarización, así que Gatekeeper la bloquea por defecto. Verifica la suma de comprobación antes de saltarte el bloqueo; si coincide, el archivo es el publicado, pero eso no garantiza que sea seguro."
          },
          {
            q: "¿Funciona en un Mac con Intel?",
            a: "La versión 0.3.0 solo incluye una compilación de macOS para Apple Silicon."
          },
          {
            q: "¿Quién está detrás de Apache Maka?",
            a: "Lo desarrolla su comunidad como podling de la Apache Incubator, patrocinado por el Incubator PMC; la Apache Software Foundation tiene su sede en Estados Unidos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredicto",
        content: "Apache Maka es un espacio de trabajo de agentes gratuito y en desarrollo activo, con código de sandbox real y ajustes para modelos locales. Sus puntos débiles hoy son las versiones de Mac y Windows sin firma, el estado de incubación y una web que muestra más de lo que trae la versión 0.3.0. Si lo aceptas, pruébalo en una carpeta de prueba; si necesitas un instalador firmado y notarizado, espera a una versión posterior y vuelve a comprobar."
      },
      sources: {
        id: "sources",
        title: "Fuentes",
        items: [
          "[Web de Apache Maka](https://maka.apache.org/en/) y [página de descargas](https://maka.apache.org/en/downloads/), leídas el 25 de diciembre de 2026.",
          "[Repositorio apache/maka](https://github.com/apache/maka): README, política de seguridad, notas de sandbox y [código 0.3.0](https://github.com/apache/maka/tree/v0.3.0-incubating).",
          "[Versión v0.3.0-incubating](https://github.com/apache/maka/releases/tag/v0.3.0-incubating): archivos y sumas de verificación.",
          "[Incidencia #7111](https://github.com/apache/maka/issues/7111) e [incidencia #8316](https://github.com/apache/maka/issues/8316)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Lecturas relacionadas",
        items: [
          "[Análisis de OpenWork](/es/power-local-llm/openwork-review) — un agente de escritorio para tus archivos.",
          "[Análisis de Goose](/es/power-local-llm/goose-review) — un agente de código abierto bajo la Linux Foundation.",
          "[Análisis de Agent Zero](/es/power-local-llm/agent-zero-review) — un agente autónomo basado en Docker.",
          "[Análisis de Ollama](/es/power-local-llm/ollama-review) — un servidor de modelos local que Maka puede usar.",
          "[Directorio de software LLM local](/es/directory) — el catálogo de herramientas de IA local."
        ]
      }
    }
  },
  pt: {
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/apache-maka-review-hero-pt.webp",
    title: "Apache Maka: instaladores de Mac e Windows sem assinatura",
    seoTitle: "Apache Maka: instaladores de Mac e Windows sem assinatura",
    intro: "O Apache Maka é um espaço de trabalho de agentes de código aberto, no Apache Incubator, que roda no seu computador e pode usar modelos locais ou na nuvem. A versão 0.3.0 foi publicada em 13 de dezembro de 2026. Esta análise se baseia no [site do projeto](https://maka.apache.org/en/), no repositório e nos arquivos da versão, lidos em 25 de dezembro de 2026; a PromptQuorum examinou os instaladores sem abri-los e não executou o Maka.",
    metaDescription: "Apache Maka 0.3.0 verificado: os instaladores de Mac e Windows não têm assinatura de desenvolvedor e faltam as integrações de mensagens do site.",
    twitterDescription: "Apache Maka: versões de Mac e Windows sem assinatura, modelos locais, permissões e o que o site mostra mas a versão não traz.",
    audience: "Desenvolvedores e usuários técnicos que querem saber o que o Apache Maka 0.3.0 instala, como ele funciona com IA local e o que conferir antes de deixar um agente mexer nos arquivos.",
    readTime: "7 min de leitura",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "análise do Apache Maka",
    targetKeywords: [
      "apache maka análise",
      "apache maka baixar",
      "apache maka ollama",
      "espaço de agentes maka",
      "apache maka incubator",
      "maka agente baka"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**O Apache Maka é um espaço de trabalho de agentes gratuito sob Apache-2.0 para Mac, Windows e Linux que pode usar modelos locais.** **Antes de instalar: o app de Mac 0.3.0 não é notarizado e o instalador de Windows não é assinado.**",
    quickAnswerTop: {
      pt: {
        question: "O Apache Maka funciona com um modelo local?",
        answer: "Sim. O código da versão 0.3.0 traz predefinições para Ollama, LM Studio e LocalAI na sua máquina, além de provedores na nuvem como Anthropic, OpenAI e Google.",
        bullets: [
          "Versões para desktop: macOS em Apple Silicon, Windows x64, Linux x64 e arm64.",
          "Gratuito sob a licença Apache 2.0.",
          "Projeto do Apache Incubator, portanto ainda sem o endosso completo da Apache Software Foundation.",
          "Versão mais recente 0.3.0, publicada em 13 de dezembro de 2026."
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
        label: "Antes de instalar o Apache Maka",
        anchor: "before-you-install"
      },
      {
        label: "O que é o Apache Maka?",
        anchor: "what-is-maka"
      },
      {
        label: "Baixar o Apache Maka",
        anchor: "get-it"
      },
      {
        label: "Usar o Apache Maka com um modelo local",
        anchor: "local-models"
      },
      {
        label: "Recursos segundo as fontes",
        anchor: "features"
      },
      {
        label: "Permissões e dados",
        anchor: "permissions"
      },
      {
        label: "Para quem é",
        anchor: "who-should-use"
      },
      {
        label: "O que não conseguimos verificar",
        anchor: "who-should-not-use"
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
            text: "O Apache Maka é um ambiente de desktop e terminal em que agentes de IA trabalham nos seus arquivos seguindo regras de permissão, com o modelo que você escolher."
          },
          {
            type: "plain-terms",
            text: "Você instala, conecta um servidor de modelos local ou uma conta na nuvem, indica uma pasta ao agente e aprova o que ele pode fazer."
          }
        ],
        items: [
          "Manutenção: os commits mais recentes da branch principal são de 25 de dezembro de 2026, então não cabe aviso de projeto abandonado.",
          "O site mostra um assistente Baka e seis integrações de mensagens; nem o nome Baka nem esses plugins estão no código 0.3.0.",
          "O lançamento oficial da Apache é um arquivo de código-fonte assinado; os instaladores de desktop são builds de conveniência.",
          "Segundo o código 0.3.0, novas conversas começam em sandbox com escrita na área de trabalho; um modo de acesso total desliga o isolamento."
        ],
        callouts: [
          {
            type: "note",
            text: "Com base no site do projeto, no repositório na [tag 0.3.0](https://github.com/apache/maka/tree/v0.3.0-incubating) e nos arquivos da versão, lidos em 25 de dezembro de 2026. Velocidade e qualidade das respostas não foram avaliadas."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Antes de instalar o Apache Maka",
        content: "**Os instaladores e o site não batem por completo: confira primeiro a assinatura e os recursos.**",
        items: [
          "Assinatura: verificamos os [arquivos da 0.3.0](https://github.com/apache/maka/releases/tag/v0.3.0-incubating) em 25 de dezembro de 2026 (codesign, spctl e stapler no macOS; cabeçalho PE do arquivo do Windows). O app de Mac tem apenas uma assinatura ad hoc, sem ticket de notarização, e o Gatekeeper o rejeita; o setup.exe do Windows não tem assinatura Authenticode. As somas de verificação conferiram com a lista publicada.",
          "Site e versão: os plugins de canal para WeChat, Feishu, DingTalk, Slack, Discord e Telegram estão na [branch principal](https://github.com/apache/maka/tree/main/plugins/application), não na tag 0.3.0; iOS só existe como .ipa noturno.",
          "Limitação conhecida: um [relato de usuário](https://github.com/apache/maka/issues/7111) em aberto descreve uma conversa que falha a cada mensagem depois de estourar o contexto quando o resumo também falha.",
          "Alternativas: [OpenWork](/pt/power-local-llm/openwork-review), [Goose](/pt/power-local-llm/goose-review) ou [Agent Zero](/pt/power-local-llm/agent-zero-review).",
          "O que esta página acrescenta: a verificação das assinaturas e a comparação do site com o código publicado."
        ],
        note: "Uma [proposta em aberto no projeto](https://github.com/apache/maka/issues/8316) quer assinar e notarizar os builds noturnos para macOS; ela não altera os arquivos da 0.3.0."
      },
      overview: {
        id: "what-is-maka",
        title: "O que é o Apache Maka?",
        content: [
          "**O Maka é um espaço de trabalho de agentes com um programa em segundo plano, escrito em Rust, que executa os modelos, aplica as permissões e registra cada execução em um banco SQLite local.** A janela de desktop e o terminal se conectam a ele, então fechar a janela não interrompe uma tarefa em andamento.",
          "O projeto é desenvolvido em [apache/maka](https://github.com/apache/maka) e está em incubação na Apache Software Foundation, que portanto ainda não o endossa por completo. A versão 0.3.0 é de 13 de dezembro de 2026 e o desenvolvimento continua na branch principal."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Baixar o Apache Maka",
        content: [
          "**Os instaladores de desktop estão na [página de downloads](https://maka.apache.org/en/downloads/) e no GitHub Releases; não encontramos versão em loja de aplicativos.**"
        ],
        columns: [
          "Opção",
          "Como obter"
        ],
        rows: [
          {
            Opção: "Mac (Apple Silicon)",
            "Como obter": "[Maka-0.3.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-macos-arm64.dmg), cerca de 166 MB"
          },
          {
            Opção: "Windows (x64)",
            "Como obter": "[Maka-0.3.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-windows-x64-setup.exe), instalação por usuário sem direitos de administrador"
          },
          {
            Opção: "Linux (x64, arm64)",
            "Como obter": "[arquivos .tar.gz](https://github.com/apache/maka/releases/tag/v0.3.0-incubating), glibc 2.28 ou mais recente, executar ./maka/install.sh"
          },
          {
            Opção: "Linha de comando",
            "Como obter": "npm install --global @maka-agent/cli"
          },
          {
            Opção: "Site",
            "Como obter": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            Opção: "Política de privacidade",
            "Como obter": "[política da Apache Software Foundation](https://privacy.apache.org/policies/privacy-policy-public.html), escrita para os sites da fundação"
          },
          {
            Opção: "Código-fonte",
            "Como obter": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "São builds de conveniência, não lançamentos oficiais da Apache. A situação da assinatura está em Antes de instalar."
      },
      localModels: {
        id: "local-models",
        title: "Usar o Apache Maka com um modelo local",
        content: [
          "**O Maka não traz modelo: você conecta um servidor local ou um provedor na nuvem.**"
        ],
        numberedItems: [
          "Instale um servidor de modelos local como [Ollama](/pt/power-local-llm/ollama-review) ou [LM Studio](/pt/power-local-llm/lm-studio-review) e carregue um modelo com suporte a chamadas de ferramentas.",
          "No Maka, adicione o provedor Ollama ou LM Studio; as predefinições apontam para 127.0.0.1 e não pedem chave de API.",
          "Escolha o modelo e abra uma conversa em uma pasta de teste antes de usar arquivos reais.",
          "Confira o modo de sandbox da sessão antes de deixar o agente gravar arquivos ou executar comandos."
        ],
        note: "A memória necessária depende do modelo carregado; o projeto não publica um hardware mínimo."
      },
      features: {
        id: "features",
        title: "Recursos segundo as fontes",
        content: [
          "**Estes pontos vêm do README e do código 0.3.0; nenhum foi testado.**"
        ],
        items: [
          "**Sandbox.** Os comandos são isolados com Seatbelt no macOS, bubblewrap no Linux e Microsoft MXC ou uma conta de baixo privilégio no Windows.",
          "**Código e navegador.** Os agentes podem executar JavaScript ou Python no Code Mode e controlar um navegador.",
          "**MCP e agentes externos.** O Maka se conecta a servidores MCP e pode operar Claude Code, Codex e Antigravity instalados.",
          "**Memória.** O usuário pode ver, alterar e ocultar os registros de memória.",
          "**Idiomas da interface.** A lista da 0.3.0 inclui português do Brasil, inglês, chinês, japonês, coreano, alemão, francês e espanhol; árabe não está nela."
        ]
      },
      permissions: {
        id: "permissions",
        title: "Permissões e dados",
        content: [
          "**A sandbox só protege enquanto está ativa.** O código 0.3.0 define os níveis somente leitura, escrita na área de trabalho e acesso total, e descreve o último como desligar o isolamento e permitir o Computer Use sem novo consentimento para aplicativos, navegador ou áudio.",
          "A [política de segurança](https://github.com/apache/maka/blob/main/SECURITY.md) diz que servidores MCP stdio rodam com a sua conta do sistema fora da sandbox de arquivos e trata plugins e servidores MCP como extensões confiáveis. Com um provedor na nuvem, seus pedidos e o conteúdo enviado pelo agente chegam a esse provedor. Não encontramos declaração sobre telemetria do app no README, na política de segurança nem no site."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "Para quem é",
        items: [
          "**Desenvolvedores** que querem um agente de código aberto com modelo de permissões e sabem avaliar um build sem assinatura.",
          "**Usuários de Ollama ou LM Studio** que buscam um agente para arquivos locais.",
          "**Quem consegue compilar** e quer verificar o arquivo-fonte assinado da Apache."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "O que não conseguimos verificar",
        items: [
          "**Comportamento em uso.** A PromptQuorum não executou o Maka; estabilidade, velocidade e qualidade seguem em aberto.",
          "**Alertas do Windows.** Lemos o arquivo em um Mac; a reação do Windows SmartScreen não foi testada.",
          "**Tráfego de rede.** Não observamos o que o app envia.",
          "**Força da sandbox.** Não auditamos o isolamento."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "Concorrentes e alternativas",
        columns: [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        rows: [
          {
            App: "[OpenWork](/pt/power-local-llm/openwork-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "App grátis, planos em nuvem pagos / MIT mais pasta com licença EE",
            "Principal diferença": "Agente de desktop baseado no OpenCode, modelos locais via Ollama"
          },
          {
            App: "[Goose](/pt/power-local-llm/goose-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Agente para código e automação sob a Linux Foundation"
          },
          {
            App: "[Agent Zero](/pt/power-local-llm/agent-zero-review)",
            Plataformas: "Mac, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Agente autônomo baseado em Docker com interface web"
          }
        ],
        note: "Confira os termos atuais na página de cada projeto; nenhum foi testado contra o Maka."
      },
      faq: {
        id: "faq",
        title: "Perguntas frequentes",
        faqs: [
          {
            q: "O Apache Maka é um lançamento oficial da Apache?",
            a: "Oficial é o arquivo de código-fonte assinado. O projeto classifica os arquivos .dmg, .exe, os pacotes Linux e o pacote npm como builds de conveniência."
          },
          {
            q: "Por que o macOS não abre o Maka?",
            a: "O app 0.3.0 não tem assinatura Apple Developer ID nem notarização, por isso o Gatekeeper o bloqueia por padrão. Confira a soma de verificação antes de ignorar o bloqueio; se ela confere, o arquivo é o publicado, o que não prova que seja seguro."
          },
          {
            q: "Funciona em Mac com Intel?",
            a: "A versão 0.3.0 traz build para macOS apenas em Apple Silicon."
          },
          {
            q: "Quem está por trás do Apache Maka?",
            a: "A comunidade o desenvolve como podling do Apache Incubator, apoiado pelo Incubator PMC; a Apache Software Foundation tem sede nos Estados Unidos."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "Veredito",
        content: "O Apache Maka é um espaço de trabalho de agentes gratuito e em desenvolvimento ativo, com código de sandbox de verdade e predefinições para modelos locais. Os pontos fracos hoje são os builds de Mac e Windows sem assinatura, o status de incubação e um site que mostra mais do que a versão 0.3.0 contém. Se isso for aceitável, teste em uma pasta de teste; se você precisa de um instalador assinado e notarizado, espere uma versão posterior e confira de novo."
      },
      sources: {
        id: "sources",
        title: "Fontes",
        items: [
          "[Site do Apache Maka](https://maka.apache.org/en/) e [página de downloads](https://maka.apache.org/en/downloads/), lidos em 25 de dezembro de 2026.",
          "[Repositório apache/maka](https://github.com/apache/maka): README, política de segurança, notas de sandbox e [código 0.3.0](https://github.com/apache/maka/tree/v0.3.0-incubating).",
          "[Versão v0.3.0-incubating](https://github.com/apache/maka/releases/tag/v0.3.0-incubating): arquivos e somas de verificação.",
          "[Issue #7111](https://github.com/apache/maka/issues/7111) e [issue #8316](https://github.com/apache/maka/issues/8316)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "Leitura relacionada",
        items: [
          "[Análise do OpenWork](/pt/power-local-llm/openwork-review) — um agente de desktop para seus arquivos.",
          "[Análise do Goose](/pt/power-local-llm/goose-review) — um agente de código aberto sob a Linux Foundation.",
          "[Análise do Agent Zero](/pt/power-local-llm/agent-zero-review) — um agente autônomo baseado em Docker.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — um servidor de modelos local que o Maka usa.",
          "[Diretório de software de LLM local](/pt/directory) — o catálogo de ferramentas de IA local."
        ]
      }
    }
  },
  ja: {
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/apache-maka-review-hero-ja.webp",
    title: "Apache Maka レビュー：MacとWindows版は開発者署名なし",
    seoTitle: "Apache Maka レビュー：MacとWindows版は開発者署名なし",
    intro: "Apache MakaはApache Incubatorで開発中のオープンソースのエージェント作業環境で、手元のPCで動き、ローカルまたはクラウドのモデルを使えます。バージョン0.3.0は2026年12月13日に公開されました。本レビューは[公式サイト](https://maka.apache.org/en/)、リポジトリ、リリースファイル（2026年12月25日閲覧）に基づきます。PromptQuorumはインストーラーを起動せずに調べており、Makaは実行していません。",
    metaDescription: "Apache Maka 0.3.0を確認。Mac版とWindows版のインストーラーに開発者署名はなく、公式サイトで紹介されるメッセージ連携もこの版には含まれません。",
    twitterDescription: "Apache Maka 0.3.0：署名のないMac・Windows版、ローカルモデル設定、権限、サイトにあってリリースにない機能を整理。",
    audience: "Apache Maka 0.3.0が何をインストールするか、ローカルAIとどう連携するか、エージェントにファイル操作を任せる前に何を確認すべきかを知りたい開発者と技術に詳しい方。",
    readTime: "7分で読める",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Apache Maka レビュー",
    targetKeywords: [
      "apache maka レビュー",
      "apache maka ダウンロード",
      "apache maka ollama",
      "maka エージェント",
      "apache maka incubator",
      "maka baka"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Apache Makaは、Mac・Windows・Linuxで使えるApache-2.0の無料エージェント作業環境で、ローカルモデルでも動かせます。** **インストール前に：0.3.0のMacアプリは公証されておらず、Windowsインストーラーはコード署名されていません。**",
    quickAnswerTop: {
      ja: {
        question: "Apache Makaはローカルモデルで使えますか？",
        answer: "使えます。0.3.0のソースコードには、Anthropic・OpenAI・Googleなどのクラウド各社に加え、手元で動くOllama、LM Studio、LocalAIの設定があらかじめ用意されています。",
        bullets: [
          "デスクトップ版：Apple SiliconのmacOS、Windows x64、Linux x64とarm64。",
          "Apache License 2.0のもとで無料。",
          "Apache Incubatorのプロジェクトで、Apache Software Foundationによる全面的な承認はまだです。",
          "最新版は0.3.0（2026年12月13日公開）。"
        ],
        updatedDate: "2026-12"
      }
    },
    toc: [
      {
        label: "クイック回答",
        anchor: "quick-answer"
      },
      {
        label: "Apache Makaをインストールする前に",
        anchor: "before-you-install"
      },
      {
        label: "Apache Makaとは",
        anchor: "what-is-maka"
      },
      {
        label: "Apache Makaの入手方法",
        anchor: "get-it"
      },
      {
        label: "ローカルモデルで使う手順",
        anchor: "local-models"
      },
      {
        label: "情報源に記載された機能",
        anchor: "features"
      },
      {
        label: "権限とデータ",
        anchor: "permissions"
      },
      {
        label: "向いている人",
        anchor: "who-should-use"
      },
      {
        label: "確認できなかったこと",
        anchor: "who-should-not-use"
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
        label: "総評",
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
            text: "Apache Makaは、選んだモデルを使うAIエージェントが権限ルールのもとでファイルを操作する、デスクトップとターミナル向けの作業環境です。"
          },
          {
            type: "plain-terms",
            text: "インストールして、ローカルのモデルサーバーかクラウドのアカウントをつなぎ、フォルダーを指定して、エージェントの操作を承認して使います。"
          }
        ],
        items: [
          "開発状況：メインブランチの最新コミットは2026年12月25日のため、更新停止の警告は付きません。",
          "公式サイトにはアシスタント「Baka」と6種類のメッセージ連携がありますが、Bakaという名称も連携プラグインも0.3.0のソースにはありません。",
          "Apacheの公式リリースは署名付きソースアーカイブで、デスクトップ用インストーラーは便宜的なビルドです。",
          "0.3.0のコードでは、新しいチャットは作業フォルダーに書き込めるサンドボックスで始まります。フルアクセスにすると隔離は無効になります。"
        ],
        callouts: [
          {
            type: "note",
            text: "公式サイト、[0.3.0タグ](https://github.com/apache/maka/tree/v0.3.0-incubating)のリポジトリ、リリースファイル（2026年12月25日閲覧）に基づきます。速度と回答品質は評価していません。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Apache Makaをインストールする前に",
        content: "**インストーラーと公式サイトの内容は完全には一致しません。まず署名と機能一覧を確認してください。**",
        items: [
          "署名：2026年12月25日に[0.3.0のファイル](https://github.com/apache/maka/releases/tag/v0.3.0-incubating)を確認しました（macOSのcodesign・spctl・staplerと、WindowsファイルのPEヘッダー）。Macアプリはアドホック署名のみで公証チケットがなく、macOSのGatekeeperに拒否されます。Windowsのsetup.exeにはAuthenticode署名がありません。ダウンロードのチェックサムは公開されている一覧と一致しました。",
          "サイトとリリース：WeChat、Feishu、DingTalk、Slack、Discord、Telegram向けのチャネルプラグインは[メインブランチ](https://github.com/apache/maka/tree/main/plugins/application)にあり、0.3.0タグにはありません。この一覧にLINEは含まれません。iOS版はナイトリーの.ipaのみです。",
          "既知の制限：未解決の[ユーザー報告](https://github.com/apache/maka/issues/7111)では、コンテキスト超過後の要約も失敗すると、その会話が毎回失敗するようになります。",
          "代替候補：[OpenWork](/ja/power-local-llm/openwork-review)、[Goose](/ja/power-local-llm/goose-review)、[Agent Zero](/ja/power-local-llm/agent-zero-review)。",
          "このページが加える内容：配布ファイルの署名確認と、サイトの説明と公開ソースの比較です。"
        ],
        note: "プロジェクトでは、macOSのナイトリー版に署名と公証を行う[提案](https://github.com/apache/maka/issues/8316)が出ています。0.3.0のファイルは変わりません。"
      },
      overview: {
        id: "what-is-maka",
        title: "Apache Makaとは",
        content: [
          "**Makaは、Rustで書かれた常駐プログラムがモデルの実行、権限の適用、各実行のローカルSQLiteへの記録を担うエージェント作業環境です。** デスクトップ画面とターミナルはこのプログラムに接続するため、画面を閉じても実行中の作業は止まりません。",
          "開発は[apache/maka](https://github.com/apache/maka)で行われ、Apache Software Foundationで育成段階（インキュベーション）にあります。つまり財団の全面的な承認はまだです。0.3.0は2026年12月13日の公開で、開発はメインブランチで続いています。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "Apache Makaの入手方法",
        content: [
          "**デスクトップ版は[ダウンロードページ](https://maka.apache.org/en/downloads/)とGitHub Releasesで配布されています。アプリストア版は見つかりませんでした。**"
        ],
        columns: [
          "種類",
          "入手方法"
        ],
        rows: [
          {
            "種類": "Mac（Apple Silicon）",
            "入手方法": "[Maka-0.3.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-macos-arm64.dmg)、約166 MB"
          },
          {
            "種類": "Windows（x64）",
            "入手方法": "[Maka-0.3.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-windows-x64-setup.exe)、管理者権限なしでユーザー単位にインストール"
          },
          {
            "種類": "Linux（x64、arm64）",
            "入手方法": "[.tar.gzアーカイブ](https://github.com/apache/maka/releases/tag/v0.3.0-incubating)、glibc 2.28以降、./maka/install.shを実行"
          },
          {
            "種類": "コマンドライン",
            "入手方法": "npm install --global @maka-agent/cli"
          },
          {
            "種類": "公式サイト",
            "入手方法": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            "種類": "プライバシーポリシー",
            "入手方法": "[Apache Software Foundationのポリシー](https://privacy.apache.org/policies/privacy-policy-public.html)（財団のサイト向け）"
          },
          {
            "種類": "ソースコード",
            "入手方法": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "これらは便宜的なビルドで、Apacheの公式リリースではありません。署名の状況は「インストールする前に」をご覧ください。"
      },
      localModels: {
        id: "local-models",
        title: "ローカルモデルで使う手順",
        content: [
          "**Makaにモデルは同梱されていません。ローカルサーバーかクラウド事業者を接続します。**"
        ],
        numberedItems: [
          "[Ollama](/ja/power-local-llm/ollama-review)や[LM Studio](/ja/power-local-llm/lm-studio-review)などのローカルモデルサーバーを入れ、ツール呼び出しに対応するモデルを読み込みます。",
          "MakaでOllamaまたはLM Studioの接続先を追加します。初期設定は127.0.0.1を指し、APIキーは不要です。",
          "モデルを選び、実際のファイルを使う前にテスト用フォルダーでチャットを始めます。",
          "エージェントにファイル書き込みやコマンド実行を許可する前に、セッションのサンドボックス設定を確認します。"
        ],
        note: "必要なメモリは読み込むモデルによって変わり、プロジェクトは最低ハードウェア要件を公表していません。"
      },
      features: {
        id: "features",
        title: "情報源に記載された機能",
        content: [
          "**以下はREADMEと0.3.0のソースによる記載で、いずれもテストしていません。**"
        ],
        items: [
          "**サンドボックス。** コマンドはmacOSではSeatbelt、Linuxではbubblewrap、WindowsではMicrosoft MXCか低権限アカウントで隔離されます。",
          "**コードとブラウザー。** Code ModeでJavaScriptやPythonを実行し、ブラウザーを操作できます。",
          "**MCPと外部エージェント。** MCPサーバーに接続し、インストール済みのClaude Code、Codex、Antigravityを操作できます。",
          "**記憶。** 保存された記憶はユーザーが閲覧、変更、非表示にできます。",
          "**表示言語。** 0.3.0の言語一覧には日本語、英語、中国語、韓国語、ドイツ語、フランス語、スペイン語、ブラジルポルトガル語があり、アラビア語はありません。"
        ]
      },
      permissions: {
        id: "permissions",
        title: "権限とデータ",
        content: [
          "**サンドボックスが守るのは有効な間だけです。** 0.3.0のソースには読み取り専用、作業フォルダー書き込み、フルアクセスの3段階があり、フルアクセスは隔離を無効にし、アプリ・ブラウザー・音声の追加同意なしにComputer Useを許可すると説明されています。",
          "[セキュリティポリシー](https://github.com/apache/maka/blob/main/SECURITY.md)によると、stdio方式のMCPサーバーはファイルシステムのサンドボックス外で利用者のOSアカウントとして動き、プラグインとMCPサーバーは信頼済みの拡張とみなされます。クラウド事業者を使う場合、入力内容とエージェントが送るファイル内容はその事業者に渡ります。README、セキュリティポリシー、公式サイトにアプリのテレメトリーに関する記述は見つかりませんでした。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "向いている人",
        items: [
          "権限の仕組みを持つオープンソースのエージェントを求め、署名のないビルドを自分で判断できる**開発者**。",
          "ローカルのファイル向けエージェントを探している**OllamaやLM Studioの利用者**。",
          "**ソースからビルドでき**、Apacheの署名付きソースを検証したい人。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "確認できなかったこと",
        items: [
          "**実際の動作。** PromptQuorumはMakaを実行しておらず、安定性・速度・回答品質は不明です。",
          "**Windowsの警告。** ファイルはMac上で解析したため、SmartScreenの挙動は未確認です。",
          "**通信内容。** アプリが何を送信するかは観測していません。",
          "**サンドボックスの強度。** 隔離の監査は行っていません。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "競合と代替ツール",
        columns: [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        rows: [
          {
            "アプリ": "[OpenWork](/ja/power-local-llm/openwork-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "デスクトップ版は無料、クラウドは有料／MITとEEライセンスのフォルダー",
            "主な違い": "OpenCodeベースのデスクトップエージェント。Ollamaでローカルモデル"
          },
          {
            "アプリ": "[Goose](/ja/power-local-llm/goose-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "Linux Foundation傘下のコーディング・自動化エージェント"
          },
          {
            "アプリ": "[Agent Zero](/ja/power-local-llm/agent-zero-review)",
            "対応OS": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "Web画面を持つDockerベースの自律エージェント"
          }
        ],
        note: "最新の条件は各プロジェクトのページで確認してください。いずれもMakaとの比較テストはしていません。"
      },
      faq: {
        id: "faq",
        title: "よくある質問",
        faqs: [
          {
            q: "Apache MakaはApacheの公式リリースですか？",
            a: "公式なのは署名付きソースアーカイブです。.dmg、.exe、Linux版、npmパッケージはプロジェクトが便宜的ビルドと明記しています。"
          },
          {
            q: "macOSでMakaが開けないのはなぜですか？",
            a: "0.3.0のアプリにはApple Developer IDの署名も公証もないため、Gatekeeperが初期状態でブロックします。解除する前にチェックサムを確認してください。一致しても公開されたファイルと同じことを示すだけで、安全性の証明ではありません。"
          },
          {
            q: "Intel Macで動きますか？",
            a: "0.3.0のmacOS版はApple Silicon向けのみです。"
          },
          {
            q: "開発元はどこですか？",
            a: "Apache Incubatorのポッドリングとしてコミュニティが開発し、Incubator PMCが支援しています。Apache Software Foundationは米国に拠点があります。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "総評",
        content: "Apache Makaは開発が活発な無料のエージェント作業環境で、実際のサンドボックス実装とローカルモデル向けの設定があります。現時点の弱点は、署名のないMac版とWindows版、インキュベーション段階であること、サイトが0.3.0の内容より多くを紹介していることです。これを受け入れられるならテスト用フォルダーで試し、署名・公証済みのインストーラーが必要なら後の版を待って再確認してください。"
      },
      sources: {
        id: "sources",
        title: "出典",
        items: [
          "[Apache Maka公式サイト](https://maka.apache.org/en/)と[ダウンロードページ](https://maka.apache.org/en/downloads/)（2026年12月25日閲覧）。",
          "[apache/makaリポジトリ](https://github.com/apache/maka)：README、セキュリティポリシー、サンドボックスの説明、[0.3.0のソース](https://github.com/apache/maka/tree/v0.3.0-incubating)。",
          "[リリースv0.3.0-incubating](https://github.com/apache/maka/releases/tag/v0.3.0-incubating)：ファイルとチェックサム。",
          "[Issue #7111](https://github.com/apache/maka/issues/7111)、[Issue #8316](https://github.com/apache/maka/issues/8316)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "関連記事",
        items: [
          "[OpenWorkレビュー](/ja/power-local-llm/openwork-review) — ファイル向けのデスクトップエージェント。",
          "[Gooseレビュー](/ja/power-local-llm/goose-review) — Linux Foundation傘下のオープンソースエージェント。",
          "[Agent Zeroレビュー](/ja/power-local-llm/agent-zero-review) — Dockerベースの自律エージェント。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — Makaで使えるローカルモデルサーバー。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールのカタログ。"
        ]
      }
    }
  },
  zh: {
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/apache-maka-review-hero-zh.webp",
    title: "Apache Maka 评测：Mac 和 Windows 安装包无开发者签名",
    seoTitle: "Apache Maka：Mac、Windows 安装包无签名",
    intro: "Apache Maka 是 Apache 孵化器中的开源智能体工作区，在您自己的电脑上运行，可使用本地或云端模型。0.3.0 版于 2026年12月13日发布。本评测依据[项目官网](https://maka.apache.org/en/)、代码仓库和发布文件（2026年12月25日查阅）；PromptQuorum 只检查了安装包而未启动，也没有运行过 Maka。",
    metaDescription: "核查 Apache Maka 0.3.0：Mac 和 Windows 安装包均无开发者签名，官网展示的即时通讯桥接功能也不在此版本中。附本地模型接入与权限说明。",
    twitterDescription: "Apache Maka 0.3.0：Mac 与 Windows 安装包未签名、本地模型接入、权限说明，以及官网展示但版本缺少的功能。",
    audience: "想了解 Apache Maka 0.3.0 安装了什么、如何接入本地 AI，以及让智能体操作文件前应检查什么的开发者和技术用户。",
    readTime: "阅读约7分钟",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Apache Maka 评测",
    targetKeywords: [
      "apache maka 评测",
      "apache maka 下载",
      "apache maka ollama",
      "maka 智能体工作区",
      "apache maka 孵化",
      "maka baka"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Apache Maka 是一款免费的 Apache-2.0 智能体工作区，支持 Mac、Windows 和 Linux，可以使用本地模型。** **安装前请注意：0.3.0 的 Mac 应用未经公证，Windows 安装程序没有代码签名。**",
    quickAnswerTop: {
      zh: {
        question: "Apache Maka 能用本地模型吗？",
        answer: "可以。0.3.0 源代码内置了本机运行的 Ollama、LM Studio 和 LocalAI 预设，同时支持 Anthropic、OpenAI、Google 等云端提供商。",
        bullets: [
          "桌面版：Apple Silicon 版 macOS、Windows x64、Linux x64 与 arm64。",
          "按 Apache License 2.0 免费提供。",
          "Apache 孵化器项目，尚未得到 Apache 软件基金会的完全认可。",
          "最新版本 0.3.0，发布于 2026年12月13日。"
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
        label: "安装 Apache Maka 之前",
        anchor: "before-you-install"
      },
      {
        label: "Apache Maka 是什么？",
        anchor: "what-is-maka"
      },
      {
        label: "获取 Apache Maka",
        anchor: "get-it"
      },
      {
        label: "用本地模型运行 Apache Maka",
        anchor: "local-models"
      },
      {
        label: "资料中列出的功能",
        anchor: "features"
      },
      {
        label: "权限与数据",
        anchor: "permissions"
      },
      {
        label: "适合谁",
        anchor: "who-should-use"
      },
      {
        label: "我们无法核实的内容",
        anchor: "who-should-not-use"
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
        label: "资料来源",
        anchor: "sources"
      },
      {
        label: "相关阅读",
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
            text: "Apache Maka 是一个桌面与终端工作区，AI 智能体使用您选择的模型，按权限规则处理您的文件。"
          },
          {
            type: "plain-terms",
            text: "安装后连接本地模型服务器或云端账户，指定一个文件夹，再批准智能体可以执行的操作。"
          }
        ],
        items: [
          "维护状况：主分支最新提交日期为 2026年12月25日，因此不适用项目停滞警告。",
          "官网展示了 Baka 助手和六种即时通讯桥接，但 0.3.0 源代码中既没有 Baka 这个名称，也没有这些桥接插件。",
          "Apache 官方发布物是经签名的源代码压缩包；桌面安装包属于便利构建。",
          "按 0.3.0 代码，新对话默认在可写工作区的沙箱模式下启动；完全访问模式会关闭隔离。"
        ],
        callouts: [
          {
            type: "note",
            text: "依据项目官网、[0.3.0 标签](https://github.com/apache/maka/tree/v0.3.0-incubating)下的代码仓库和发布文件，2026年12月25日查阅。未评估速度和回答质量。"
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "安装 Apache Maka 之前",
        content: "**安装包与官网内容并不完全一致：请先确认签名状态和功能清单。**",
        items: [
          "签名：我们于 2026年12月25日检查了 [0.3.0 文件](https://github.com/apache/maka/releases/tag/v0.3.0-incubating)（使用 macOS 的 codesign、spctl、stapler，并读取 Windows 文件的 PE 头）。Mac 应用只有临时（ad-hoc）签名、没有公证票据，会被 macOS Gatekeeper 拒绝；Windows 的 setup.exe 没有 Authenticode 签名。下载文件的校验和与公布的清单一致。",
          "官网与发布版：微信、飞书、钉钉、Slack、Discord、Telegram 的渠道插件位于[主分支](https://github.com/apache/maka/tree/main/plugins/application)，不在 0.3.0 标签中；iOS 仅提供每夜构建的 .ipa。",
          "已知限制：一条未关闭的[用户报告](https://github.com/apache/maka/issues/7111)称，上下文超限后若摘要请求也失败，该对话之后每次都会失败。",
          "替代方案：[OpenWork](/zh/power-local-llm/openwork-review)、[Goose](/zh/power-local-llm/goose-review) 或 [Agent Zero](/zh/power-local-llm/agent-zero-review)。",
          "本页的补充价值：发布文件的签名检查，以及官网说明与已发布代码的对照。"
        ],
        note: "项目中有一项尚未完成的[提议](https://github.com/apache/maka/issues/8316)，计划为 macOS 每夜构建签名并公证；它不会改变 0.3.0 的文件。"
      },
      overview: {
        id: "what-is-maka",
        title: "Apache Maka 是什么？",
        content: [
          "**Maka 是一个智能体工作区，由用 Rust 编写的后台程序负责运行模型、执行权限控制，并把每次运行记录到本地 SQLite 数据库。** 桌面窗口和终端界面都连接到该后台程序，因此关闭窗口不会中断正在执行的任务。",
          "项目在 [apache/maka](https://github.com/apache/maka) 开发，目前处于 Apache 软件基金会的孵化阶段，即基金会尚未完全认可该项目。0.3.0 发布于 2026年12月13日，主分支仍在持续开发。"
        ]
      },
      getIt: {
        id: "get-it",
        title: "获取 Apache Maka",
        content: [
          "**桌面安装包见[下载页面](https://maka.apache.org/en/downloads/)和 GitHub Releases；我们没有找到应用商店版本。**"
        ],
        columns: [
          "方式",
          "获取途径"
        ],
        rows: [
          {
            "方式": "Mac（Apple Silicon）",
            "获取途径": "[Maka-0.3.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-macos-arm64.dmg)，约 166 MB"
          },
          {
            "方式": "Windows（x64）",
            "获取途径": "[Maka-0.3.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-windows-x64-setup.exe)，按用户安装，无需管理员权限"
          },
          {
            "方式": "Linux（x64、arm64）",
            "获取途径": "[.tar.gz 压缩包](https://github.com/apache/maka/releases/tag/v0.3.0-incubating)，需 glibc 2.28 及以上，运行 ./maka/install.sh"
          },
          {
            "方式": "命令行",
            "获取途径": "npm install --global @maka-agent/cli"
          },
          {
            "方式": "官网",
            "获取途径": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            "方式": "隐私政策",
            "获取途径": "[Apache 软件基金会隐私政策](https://privacy.apache.org/policies/privacy-policy-public.html)（针对基金会网站）"
          },
          {
            "方式": "源代码",
            "获取途径": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "这些是便利构建，并非 Apache 官方发布物。签名状态见“安装之前”一节。"
      },
      localModels: {
        id: "local-models",
        title: "用本地模型运行 Apache Maka",
        content: [
          "**Maka 不附带模型：需要连接本地服务器或云端提供商。**"
        ],
        numberedItems: [
          "安装 [Ollama](/zh/power-local-llm/ollama-review) 或 [LM Studio](/zh/power-local-llm/lm-studio-review) 等本地模型服务器，并加载支持工具调用的模型。",
          "在 Maka 中添加 Ollama 或 LM Studio 提供商；预设地址为 127.0.0.1，无需 API 密钥。",
          "选择模型，先在测试文件夹中开始对话，再处理真实项目文件。",
          "在允许智能体写文件或执行命令之前，检查会话的沙箱模式。"
        ],
        note: "所需内存取决于所加载的模型；项目没有公布最低硬件要求。"
      },
      features: {
        id: "features",
        title: "资料中列出的功能",
        content: [
          "**以下内容来自项目 README 和 0.3.0 源代码，均未经测试。**"
        ],
        items: [
          "**沙箱。** 命令在 macOS 上用 Seatbelt、Linux 上用 bubblewrap、Windows 上用 Microsoft MXC 或低权限账户隔离。",
          "**代码与浏览器。** 智能体可在 Code Mode 中运行 JavaScript 或 Python，并控制浏览器。",
          "**MCP 与外部智能体。** 可连接 MCP 服务器，并驱动已安装的 Claude Code、Codex 和 Antigravity。",
          "**记忆。** 用户可以查看、修改和隐藏记忆记录。",
          "**界面语言。** 0.3.0 的语言列表包括中文（简体与繁体）、英语、日语、韩语、德语、法语、西班牙语和巴西葡萄牙语，没有阿拉伯语。"
        ]
      },
      permissions: {
        id: "permissions",
        title: "权限与数据",
        content: [
          "**沙箱只有在开启时才起保护作用。** 0.3.0 源代码定义了只读、工作区可写和完全访问三个级别，并说明完全访问会关闭隔离，且无需再为应用、浏览器或音频单独授权即可使用 Computer Use。",
          "[安全政策](https://github.com/apache/maka/blob/main/SECURITY.md)指出，stdio 类型的 MCP 服务器以您的系统账户运行，处于会话文件沙箱之外，插件和 MCP 服务器被视为受信任扩展。使用云端提供商时，您的输入以及智能体发送的文件内容会传给该提供商。我们在 README、安全政策和官网中没有找到关于应用遥测的说明。"
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "适合谁",
        items: [
          "希望使用带权限模型的开源智能体、且能自行判断未签名构建的**开发者**。",
          "想要处理本地文件智能体的 **Ollama 或 LM Studio 用户**。",
          "**能够自行编译**并愿意验证 Apache 签名源码包的人。"
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "我们无法核实的内容",
        items: [
          "**实际使用表现。** PromptQuorum 未运行 Maka，稳定性、速度和回答质量未知。",
          "**Windows 提示。** 我们在 Mac 上读取该文件，未测试 Windows SmartScreen 的反应。",
          "**网络流量。** 未观察应用发送了什么。",
          "**沙箱强度。** 我们没有对隔离机制做审计。"
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "竞品与替代方案",
        columns: [
          "应用",
          "平台",
          "价格 / 许可证",
          "主要区别"
        ],
        rows: [
          {
            "应用": "[OpenWork](/zh/power-local-llm/openwork-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "桌面版免费，云端方案收费 / MIT 加 EE 许可目录",
            "主要区别": "基于 OpenCode 的桌面智能体，可经 Ollama 使用本地模型"
          },
          {
            "应用": "[Goose](/zh/power-local-llm/goose-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / Apache-2.0",
            "主要区别": "Linux 基金会旗下的编程与自动化智能体"
          },
          {
            "应用": "[Agent Zero](/zh/power-local-llm/agent-zero-review)",
            "平台": "Mac、Windows、Linux",
            "价格 / 许可证": "免费 / MIT",
            "主要区别": "基于 Docker、带网页界面的自主智能体"
          }
        ],
        note: "请在各项目页面确认最新条款；本页未将它们与 Maka 做对比测试。"
      },
      faq: {
        id: "faq",
        title: "常见问题",
        faqs: [
          {
            q: "Apache Maka 是 Apache 官方发布版吗？",
            a: "官方发布物是经签名的源代码压缩包。项目将 .dmg、.exe、Linux 压缩包和 npm 包标注为便利构建。"
          },
          {
            q: "为什么 macOS 打不开 Maka？",
            a: "0.3.0 应用没有 Apple Developer ID 签名，也未公证，Gatekeeper 默认会阻止。决定绕过之前请先核对校验和；一致只说明文件与发布版相同，并不代表安全。"
          },
          {
            q: "支持 Intel 芯片的 Mac 吗？",
            a: "0.3.0 仅列出 Apple Silicon 的 macOS 版本。"
          },
          {
            q: "Apache Maka 由谁开发？",
            a: "由社区以 Apache 孵化器项目（podling）的形式开发，由 Incubator PMC 支持；Apache 软件基金会总部位于美国。"
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "结论",
        content: "Apache Maka 是一款开发活跃的免费智能体工作区，有实际的沙箱实现和本地模型预设。目前的短板是Mac 与 Windows 构建未签名、仍处孵化阶段，以及官网展示的内容多于 0.3.0 版本所含功能。能接受这些就先在测试文件夹中试用；需要已签名并公证的安装包，请等待后续版本再确认。"
      },
      sources: {
        id: "sources",
        title: "资料来源",
        items: [
          "[Apache Maka 官网](https://maka.apache.org/en/)与[下载页面](https://maka.apache.org/en/downloads/)，2026年12月25日查阅。",
          "[apache/maka 仓库](https://github.com/apache/maka)：README、安全政策、沙箱说明和 [0.3.0 源代码](https://github.com/apache/maka/tree/v0.3.0-incubating)。",
          "[v0.3.0-incubating 发布页](https://github.com/apache/maka/releases/tag/v0.3.0-incubating)：文件与校验和。",
          "[Issue #7111](https://github.com/apache/maka/issues/7111) 和 [Issue #8316](https://github.com/apache/maka/issues/8316)。"
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "相关阅读",
        items: [
          "[OpenWork 评测](/zh/power-local-llm/openwork-review) — 处理本地文件的桌面智能体。",
          "[Goose 评测](/zh/power-local-llm/goose-review) — Linux 基金会旗下的开源智能体。",
          "[Agent Zero 评测](/zh/power-local-llm/agent-zero-review) — 基于 Docker 的自主智能体。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — Maka 可接入的本地模型服务器。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具清单。"
        ]
      }
    }
  },
  ar: {
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/apache-maka-review-hero-ar.webp",
    title: "مراجعة Apache Maka: مثبّتا Mac وWindows بلا توقيع مطوّر",
    seoTitle: "مراجعة Apache Maka: مثبّتا Mac وWindows بلا توقيع مطوّر",
    intro: "Apache Maka مساحة عمل مفتوحة المصدر للوكلاء ضمن حاضنة Apache Incubator، تعمل على حاسوبك ويمكنها استخدام نماذج محلية أو سحابية. صدر الإصدار 0.3.0 في 13 ديسمبر 2026. تستند هذه المراجعة إلى [موقع المشروع](https://maka.apache.org/en/) والمستودع وملفات الإصدار، المقروءة في 25 ديسمبر 2026؛ فحصت PromptQuorum المثبّتات دون تشغيلها ولم تشغّل Maka.",
    metaDescription: "فحصنا Apache Maka 0.3.0: مثبّتا Mac وWindows بلا توقيع مطوّر، وروابط المراسلة المعروضة في الموقع غير موجودة في هذا الإصدار. مع إعداد النماذج.",
    twitterDescription: "Apache Maka 0.3.0: نسخ Mac وWindows غير موقّعة، إعداد النماذج المحلية، الأذونات، وما يعرضه الموقع ولا يحتويه الإصدار.",
    audience: "للمطوّرين والمستخدمين التقنيين الذين يريدون معرفة ما يثبّته Apache Maka 0.3.0، وكيف يعمل مع الذكاء الاصطناعي المحلي، وما يجب التحقق منه قبل السماح لوكيل بالعمل على ملفاتهم.",
    readTime: "7 دقائق للقراءة",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "مراجعة Apache Maka",
    targetKeywords: [
      "مراجعة apache maka",
      "تحميل apache maka",
      "apache maka ollama",
      "مساحة وكلاء maka",
      "apache maka incubator",
      "maka baka"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Apache Maka مساحة عمل مجانية للوكلاء برخصة Apache-2.0 لأنظمة Mac وWindows وLinux، ويمكنها العمل بنماذج محلية.** **قبل التثبيت: تطبيق Mac في الإصدار 0.3.0 غير موثّق لدى Apple، ومثبّت Windows غير موقّع رقمياً.**",
    quickAnswerTop: {
      ar: {
        question: "هل يعمل Apache Maka مع نموذج محلي؟",
        answer: "نعم. يتضمن كود الإصدار 0.3.0 إعدادات جاهزة لـ Ollama وLM Studio وLocalAI على جهازك، إضافة إلى مزوّدين سحابيين مثل Anthropic وOpenAI وGoogle.",
        bullets: [
          "نسخ سطح المكتب: macOS على Apple Silicon وWindows x64 وLinux x64 وarm64.",
          "مجاني بموجب رخصة Apache 2.0.",
          "مشروع في حاضنة Apache Incubator، أي أنه لم ينل بعد اعتماد Apache Software Foundation الكامل.",
          "أحدث إصدار 0.3.0، نُشر في 13 ديسمبر 2026."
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
        label: "قبل تثبيت Apache Maka",
        anchor: "before-you-install"
      },
      {
        label: "ما هو Apache Maka؟",
        anchor: "what-is-maka"
      },
      {
        label: "تنزيل Apache Maka",
        anchor: "get-it"
      },
      {
        label: "استخدام Apache Maka مع نموذج محلي",
        anchor: "local-models"
      },
      {
        label: "الميزات الواردة في المصادر",
        anchor: "features"
      },
      {
        label: "الأذونات والبيانات",
        anchor: "permissions"
      },
      {
        label: "لمن يناسب",
        anchor: "who-should-use"
      },
      {
        label: "ما لم نتمكن من التحقق منه",
        anchor: "who-should-not-use"
      },
      {
        label: "المنافسون والبدائل",
        anchor: "vs-alternatives"
      },
      {
        label: "أسئلة شائعة",
        anchor: "faq"
      },
      {
        label: "الخلاصة",
        anchor: "verdict"
      },
      {
        label: "المصادر",
        anchor: "sources"
      },
      {
        label: "قراءات ذات صلة",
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
            text: "Apache Maka مساحة عمل لسطح المكتب والطرفية يعمل فيها وكلاء الذكاء الاصطناعي على ملفاتك وفق قواعد أذونات، بالنموذج الذي تختاره."
          },
          {
            type: "plain-terms",
            text: "تثبّته، وتربط به خادم نماذج محلياً أو حساباً سحابياً، وتحدد للوكيل مجلداً، ثم توافق على ما يُسمح له بفعله."
          }
        ],
        items: [
          "الصيانة: أحدث الإسهامات على الفرع الرئيسي مؤرخة في 25 ديسمبر 2026، لذا لا ينطبق تحذير المشروع المهمل.",
          "يعرض الموقع مساعداً باسم Baka وستة روابط مراسلة؛ ولا يرد اسم Baka ولا تلك الإضافات في كود الإصدار 0.3.0.",
          "إصدار Apache الرسمي هو أرشيف كود مصدري موقّع، أما مثبّتات سطح المكتب فهي نسخ مبنية للتسهيل.",
          "وفق كود 0.3.0 تبدأ المحادثات الجديدة في وضع العزل مع الكتابة داخل مساحة العمل، أما وضع الوصول الكامل فيعطّل العزل."
        ],
        callouts: [
          {
            type: "note",
            text: "يستند إلى موقع المشروع والمستودع عند [الوسم 0.3.0](https://github.com/apache/maka/tree/v0.3.0-incubating) وملفات الإصدار، المقروءة في 25 ديسمبر 2026. لم تُقيَّم السرعة ولا جودة الإجابات."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "قبل تثبيت Apache Maka",
        content: "**المثبّتات والموقع لا يتطابقان تماماً: تحقّق من حالة التوقيع وقائمة الميزات أولاً.**",
        items: [
          "التوقيع: فحصنا [ملفات 0.3.0](https://github.com/apache/maka/releases/tag/v0.3.0-incubating) في 25 ديسمبر 2026 (بأدوات codesign وspctl وstapler في macOS، وترويسة PE لملف Windows). تطبيق Mac يحمل توقيعاً مؤقتاً (ad-hoc) فقط دون تذكرة توثيق، ويرفضه Gatekeeper في macOS؛ وملف setup.exe في Windows بلا توقيع Authenticode. وقد تطابقت المجاميع الاختبارية مع القائمة المنشورة.",
          "الموقع والإصدار: إضافات القنوات لكل من WeChat وFeishu وDingTalk وSlack وDiscord وTelegram موجودة على [الفرع الرئيسي](https://github.com/apache/maka/tree/main/plugins/application) وليست في الوسم 0.3.0، ولا يتوفر iOS إلا كملف .ipa ليلي.",
          "قيد معروف: يصف [بلاغ مستخدم](https://github.com/apache/maka/issues/7111) مفتوح محادثةً تفشل في كل رسالة بعد تجاوز السياق إذا فشل طلب التلخيص أيضاً.",
          "البدائل: [OpenWork](/ar/power-local-llm/openwork-review) أو [Goose](/ar/power-local-llm/goose-review) أو [Agent Zero](/ar/power-local-llm/agent-zero-review).",
          "ما تضيفه هذه الصفحة: فحص توقيع الملفات ومقارنة الموقع بالكود المنشور."
        ],
        note: "يوجد [مقترح مفتوح في المشروع](https://github.com/apache/maka/issues/8316) لتوقيع النسخ الليلية لنظام macOS وتوثيقها، وهو لا يغيّر ملفات 0.3.0."
      },
      overview: {
        id: "what-is-maka",
        title: "ما هو Apache Maka؟",
        content: [
          "**Maka مساحة عمل للوكلاء فيها برنامج خلفي مكتوب بلغة Rust يشغّل النماذج ويطبّق الأذونات ويسجّل كل تشغيل في قاعدة SQLite محلية.** تتصل به نافذة سطح المكتب وواجهة الطرفية، لذا لا يؤدي إغلاق النافذة إلى إيقاف مهمة جارية.",
          "يُطوَّر المشروع في [apache/maka](https://github.com/apache/maka) وهو في مرحلة الاحتضان لدى Apache Software Foundation، أي أن المؤسسة لم تعتمده بالكامل بعد. صدر 0.3.0 في 13 ديسمبر 2026 ويستمر التطوير على الفرع الرئيسي."
        ]
      },
      getIt: {
        id: "get-it",
        title: "تنزيل Apache Maka",
        content: [
          "**مثبّتات سطح المكتب متاحة في [صفحة التنزيل](https://maka.apache.org/en/downloads/) وفي GitHub Releases؛ ولم نجد نسخة في متاجر التطبيقات.**"
        ],
        columns: [
          "الخيار",
          "طريقة الحصول عليه"
        ],
        rows: [
          {
            "الخيار": "Mac (Apple Silicon)",
            "طريقة الحصول عليه": "[Maka-0.3.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-macos-arm64.dmg)، نحو 166 MB"
          },
          {
            "الخيار": "Windows (x64)",
            "طريقة الحصول عليه": "[Maka-0.3.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-windows-x64-setup.exe)، تثبيت لكل مستخدم دون صلاحيات المدير"
          },
          {
            "الخيار": "Linux (x64 وarm64)",
            "طريقة الحصول عليه": "[أرشيفات .tar.gz](https://github.com/apache/maka/releases/tag/v0.3.0-incubating)، تتطلب glibc 2.28 أو أحدث، ثم شغّل ./maka/install.sh"
          },
          {
            "الخيار": "سطر الأوامر",
            "طريقة الحصول عليه": "npm install --global @maka-agent/cli"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول عليه": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "طريقة الحصول عليه": "[سياسة Apache Software Foundation](https://privacy.apache.org/policies/privacy-policy-public.html)، وهي مكتوبة لمواقع المؤسسة"
          },
          {
            "الخيار": "الكود المصدري",
            "طريقة الحصول عليه": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "هذه نسخ للتسهيل وليست إصدارات Apache رسمية. حالة التوقيع موضحة في قسم «قبل التثبيت»."
      },
      localModels: {
        id: "local-models",
        title: "استخدام Apache Maka مع نموذج محلي",
        content: [
          "**لا يأتي Maka بأي نموذج: عليك ربط خادم محلي أو مزوّد سحابي.**"
        ],
        numberedItems: [
          "ثبّت خادم نماذج محلياً مثل [Ollama](/ar/power-local-llm/ollama-review) أو [LM Studio](/ar/power-local-llm/lm-studio-review) وحمّل نموذجاً يدعم استدعاء الأدوات.",
          "أضف في Maka مزوّد Ollama أو LM Studio؛ تشير الإعدادات الجاهزة إلى 127.0.0.1 ولا تحتاج مفتاح API.",
          "اختر النموذج وابدأ محادثة في مجلد تجريبي قبل استخدام ملفات حقيقية.",
          "تحقّق من وضع العزل في الجلسة قبل السماح للوكيل بكتابة الملفات أو تنفيذ الأوامر."
        ],
        note: "تعتمد الذاكرة المطلوبة على النموذج المحمَّل، ولم ينشر المشروع حدّاً أدنى للعتاد."
      },
      features: {
        id: "features",
        title: "الميزات الواردة في المصادر",
        content: [
          "**هذه النقاط من ملف README وكود 0.3.0، ولم يُختبر أي منها.**"
        ],
        items: [
          "**العزل.** تُعزل الأوامر باستخدام Seatbelt في macOS وbubblewrap في Linux وMicrosoft MXC أو حساب منخفض الصلاحيات في Windows.",
          "**الكود والمتصفح.** يستطيع الوكلاء تشغيل JavaScript أو Python في Code Mode والتحكم بمتصفح.",
          "**MCP والوكلاء الخارجيون.** يتصل Maka بخوادم MCP ويمكنه قيادة Claude Code وCodex وAntigravity المثبّتة.",
          "**الذاكرة.** يستطيع المستخدم عرض سجلات الذاكرة وتعديلها وإخفاءها.",
          "**لغات الواجهة.** تتضمن قائمة 0.3.0 الإنجليزية والصينية واليابانية والكورية والألمانية والفرنسية والإسبانية والبرتغالية البرازيلية، ولا تتضمن العربية."
        ]
      },
      permissions: {
        id: "permissions",
        title: "الأذونات والبيانات",
        content: [
          "**لا يحمي العزل إلا وهو مفعّل.** يعرّف كود 0.3.0 مستويات القراءة فقط والكتابة في مساحة العمل والوصول الكامل، ويصف الأخير بأنه يعطّل العزل ويتيح Computer Use دون موافقة إضافية للتطبيقات أو المتصفح أو الصوت.",
          "تقول [سياسة الأمان](https://github.com/apache/maka/blob/main/SECURITY.md) إن خوادم MCP من نوع stdio تعمل بحساب نظام التشغيل لديك خارج عزل الملفات، وتعدّ الإضافات وخوادم MCP امتدادات موثوقة. ومع مزوّد سحابي تصل مدخلاتك ومحتوى الملفات الذي يرسله الوكيل إلى ذلك المزوّد. ولم نجد في README ولا سياسة الأمان ولا الموقع أي تصريح بشأن القياس عن بُعد للتطبيق."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "لمن يناسب",
        items: [
          "**المطوّرون** الراغبون في وكيل مفتوح المصدر بنموذج أذونات والقادرون على تقييم نسخة غير موقّعة.",
          "**مستخدمو Ollama أو LM Studio** الباحثون عن وكيل لملفاتهم المحلية.",
          "**من يستطيع البناء من المصدر** ويريد التحقق من أرشيف Apache الموقّع."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "ما لم نتمكن من التحقق منه",
        items: [
          "**السلوك أثناء الاستخدام.** لم تشغّل PromptQuorum برنامج Maka، فالاستقرار والسرعة وجودة الإجابات غير معروفة.",
          "**تحذيرات Windows.** قرأنا الملف على Mac ولم نختبر رد فعل Windows SmartScreen.",
          "**حركة الشبكة.** لم نرصد ما يرسله التطبيق.",
          "**متانة العزل.** لم ندقّق آلية العزل."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "المنافسون والبدائل",
        columns: [
          "التطبيق",
          "المنصات",
          "السعر / الرخصة",
          "الفرق الرئيسي"
        ],
        rows: [
          {
            "التطبيق": "[OpenWork](/ar/power-local-llm/openwork-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "تطبيق مجاني وخطط سحابية مدفوعة / MIT ومجلد برخصة EE",
            "الفرق الرئيسي": "وكيل سطح مكتب مبني على OpenCode بنماذج محلية عبر Ollama"
          },
          {
            "التطبيق": "[Goose](/ar/power-local-llm/goose-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / Apache-2.0",
            "الفرق الرئيسي": "وكيل للبرمجة والأتمتة تحت مظلة Linux Foundation"
          },
          {
            "التطبيق": "[Agent Zero](/ar/power-local-llm/agent-zero-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الرخصة": "مجاني / MIT",
            "الفرق الرئيسي": "وكيل مستقل قائم على Docker بواجهة ويب"
          }
        ],
        note: "تحقّق من الشروط الحالية في صفحة كل مشروع؛ لم يُختبر أي منها مقارنة بـ Maka."
      },
      faq: {
        id: "faq",
        title: "أسئلة شائعة",
        faqs: [
          {
            q: "هل Apache Maka إصدار رسمي من Apache؟",
            a: "الإصدار الرسمي هو أرشيف الكود المصدري الموقّع. ويصف المشروع ملفات .dmg و.exe وأرشيفات Linux وحزمة npm بأنها نسخ للتسهيل."
          },
          {
            q: "لماذا يرفض macOS فتح Maka؟",
            a: "تطبيق 0.3.0 بلا توقيع Apple Developer ID ولا توثيق، لذا يحجبه Gatekeeper افتراضياً. تحقّق من المجموع الاختباري قبل تجاوز الحجب؛ تطابقه يبيّن أن الملف هو المنشور، لا أنه آمن."
          },
          {
            q: "هل يعمل على Mac بمعالج Intel؟",
            a: "لا يذكر الإصدار 0.3.0 إلا نسخة macOS لمعالجات Apple Silicon."
          },
          {
            q: "من يقف خلف Apache Maka؟",
            a: "يطوّره مجتمعه كمشروع محتضن في Apache Incubator برعاية Incubator PMC، ومقر Apache Software Foundation في الولايات المتحدة."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "الخلاصة",
        content: "Apache Maka مساحة عمل مجانية للوكلاء يجري تطويرها بنشاط، فيها كود عزل فعلي وإعدادات للنماذج المحلية. نقاط ضعفه الآن: نسختا Mac وWindows غير موقّعتين، ووضع الاحتضان، وموقع يعرض أكثر مما يحتويه الإصدار 0.3.0. إن قبلت ذلك فجرّبه في مجلد تجريبي؛ وإن كنت تحتاج مثبّتاً موقّعاً وموثّقاً فانتظر إصداراً لاحقاً وتحقّق من جديد."
      },
      sources: {
        id: "sources",
        title: "المصادر",
        items: [
          "[موقع Apache Maka](https://maka.apache.org/en/) و[صفحة التنزيل](https://maka.apache.org/en/downloads/)، قُرئا في 25 ديسمبر 2026.",
          "[مستودع apache/maka](https://github.com/apache/maka): ملف README وسياسة الأمان وملاحظات العزل و[كود 0.3.0](https://github.com/apache/maka/tree/v0.3.0-incubating).",
          "[الإصدار v0.3.0-incubating](https://github.com/apache/maka/releases/tag/v0.3.0-incubating): الملفات والمجاميع الاختبارية.",
          "[البلاغ #7111](https://github.com/apache/maka/issues/7111) و[المقترح #8316](https://github.com/apache/maka/issues/8316)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "قراءات ذات صلة",
        items: [
          "[مراجعة OpenWork](/ar/power-local-llm/openwork-review) — وكيل سطح مكتب لملفاتك.",
          "[مراجعة Goose](/ar/power-local-llm/goose-review) — وكيل مفتوح المصدر تحت مظلة Linux Foundation.",
          "[مراجعة Agent Zero](/ar/power-local-llm/agent-zero-review) — وكيل مستقل قائم على Docker.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — خادم نماذج محلي يمكن لـ Maka استخدامه.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — فهرس أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    designSkin: 'hub',
    freshness_tier: "semi_annual",
    publishDate: "2026-12-25",
    dateModified: "2026-12-25",
    next_refresh_due: "2027-06-25",
    theme: "Local AI Agents & Tool Use",
    heroImage: "/images/apache-maka-review-hero-ko.webp",
    title: "Apache Maka 리뷰: Mac·Windows 설치 파일 서명 없음",
    seoTitle: "Apache Maka: Mac·Windows 설치 파일 서명 없음",
    intro: "Apache Maka는 Apache Incubator에서 개발 중인 오픈소스 에이전트 작업 공간으로, 내 컴퓨터에서 실행되며 로컬 또는 클라우드 모델을 사용할 수 있습니다. 0.3.0 버전은 2026년 12월 13일에 공개되었습니다. 이 리뷰는 [프로젝트 사이트](https://maka.apache.org/en/), 저장소, 릴리스 파일(2026년 12월 25일 확인)을 근거로 합니다. PromptQuorum은 설치 파일을 실행하지 않고 살펴보았으며 Maka를 구동하지 않았습니다.",
    metaDescription: "Apache Maka 0.3.0 점검: Mac·Windows 설치 파일에 개발자 서명이 없고, 공식 사이트의 메신저 연동은 이 버전에 없습니다. 로컬 모델 설정도 안내합니다.",
    twitterDescription: "Apache Maka 0.3.0: 서명 없는 Mac·Windows 빌드, 로컬 모델 설정, 권한, 사이트에는 있지만 릴리스에 없는 기능 정리.",
    audience: "Apache Maka 0.3.0이 무엇을 설치하는지, 로컬 AI와 어떻게 연동되는지, 에이전트에게 파일 작업을 맡기기 전에 무엇을 확인해야 하는지 알고 싶은 개발자와 기술 사용자를 위한 글입니다.",
    readTime: "7분 읽기",
    educationalLevel: "Intermediate",
    affiliateDisclosure: false,
    primaryTerm: "Apache Maka 리뷰",
    targetKeywords: [
      "apache maka 리뷰",
      "apache maka 다운로드",
      "apache maka ollama",
      "maka 에이전트 작업 공간",
      "apache maka 인큐베이터",
      "maka baka"
    ],
    current_models_mentioned: [],
    current_hardware_mentioned: [
      "Apple Silicon",
      "Mac"
    ],
    leadAnswerBlock: "**Apache Maka는 Mac, Windows, Linux용 Apache-2.0 무료 에이전트 작업 공간이며 로컬 모델로도 사용할 수 있습니다.** **설치 전 확인: 0.3.0 Mac 앱은 공증되지 않았고 Windows 설치 파일은 코드 서명이 없습니다.**",
    quickAnswerTop: {
      ko: {
        question: "Apache Maka는 로컬 모델로 사용할 수 있습니까?",
        answer: "가능합니다. 0.3.0 소스 코드에는 Anthropic, OpenAI, Google 같은 클라우드 제공업체와 함께 내 PC에서 실행하는 Ollama, LM Studio, LocalAI 설정이 미리 들어 있습니다.",
        bullets: [
          "데스크톱 빌드: Apple Silicon macOS, Windows x64, Linux x64 및 arm64.",
          "Apache License 2.0에 따라 무료입니다.",
          "Apache Incubator 프로젝트로, 아직 Apache Software Foundation의 완전한 승인을 받지 않았습니다.",
          "최신 버전은 0.3.0(2026년 12월 13일 공개)입니다."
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
        label: "Apache Maka 설치 전에",
        anchor: "before-you-install"
      },
      {
        label: "Apache Maka란",
        anchor: "what-is-maka"
      },
      {
        label: "Apache Maka 다운로드",
        anchor: "get-it"
      },
      {
        label: "로컬 모델로 Apache Maka 사용하기",
        anchor: "local-models"
      },
      {
        label: "자료에 나온 기능",
        anchor: "features"
      },
      {
        label: "권한과 데이터",
        anchor: "permissions"
      },
      {
        label: "적합한 사용자",
        anchor: "who-should-use"
      },
      {
        label: "확인하지 못한 사항",
        anchor: "who-should-not-use"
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
        label: "함께 읽기",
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
            text: "Apache Maka는 사용자가 고른 모델을 쓰는 AI 에이전트가 권한 규칙에 따라 파일을 다루는 데스크톱·터미널 작업 공간입니다."
          },
          {
            type: "plain-terms",
            text: "설치한 뒤 로컬 모델 서버나 클라우드 계정을 연결하고, 에이전트에게 폴더를 지정한 다음 허용할 작업을 승인합니다."
          }
        ],
        items: [
          "유지보수: 메인 브랜치의 최신 커밋 날짜는 2026년 12월 25일이므로 방치 프로젝트 경고는 해당하지 않습니다.",
          "사이트에는 Baka 어시스턴트와 여섯 가지 메신저 연동이 나오지만, 0.3.0 소스에는 Baka라는 이름도 해당 플러그인도 없습니다.",
          "Apache 공식 릴리스는 서명된 소스 아카이브이며, 데스크톱 설치 파일은 편의용 빌드입니다.",
          "0.3.0 코드상 새 대화는 작업 폴더에 쓸 수 있는 샌드박스 모드로 시작하며, 전체 액세스 모드는 격리를 해제합니다."
        ],
        callouts: [
          {
            type: "note",
            text: "프로젝트 사이트, [0.3.0 태그](https://github.com/apache/maka/tree/v0.3.0-incubating)의 저장소, 릴리스 파일을 2026년 12월 25일에 확인해 작성했습니다. 속도와 답변 품질은 평가하지 않았습니다."
          }
        ]
      },
      beforeYouInstall: {
        id: "before-you-install",
        title: "Apache Maka 설치 전에",
        content: "**설치 파일과 사이트 내용이 완전히 일치하지 않습니다. 서명 상태와 기능 목록을 먼저 확인하십시오.**",
        items: [
          "서명: 2026년 12월 25일 [0.3.0 파일](https://github.com/apache/maka/releases/tag/v0.3.0-incubating)을 확인했습니다(macOS의 codesign·spctl·stapler, Windows 파일의 PE 헤더). Mac 앱은 임시(ad-hoc) 서명만 있고 공증 티켓이 없어 macOS Gatekeeper가 거부하며, Windows setup.exe에는 Authenticode 서명이 없습니다. 내려받은 파일의 체크섬은 공개 목록과 일치했습니다.",
          "사이트와 릴리스: WeChat, Feishu, DingTalk, Slack, Discord, Telegram 채널 플러그인은 [메인 브랜치](https://github.com/apache/maka/tree/main/plugins/application)에 있고 0.3.0 태그에는 없습니다. 이 목록에 KakaoTalk은 없습니다. iOS는 나이틀리 .ipa만 제공됩니다.",
          "알려진 한계: 미해결 [사용자 보고](https://github.com/apache/maka/issues/7111)에 따르면 컨텍스트 초과 후 요약 요청까지 실패하면 그 대화는 매번 실패합니다.",
          "대안: [OpenWork](/ko/power-local-llm/openwork-review), [Goose](/ko/power-local-llm/goose-review), [Agent Zero](/ko/power-local-llm/agent-zero-review).",
          "이 페이지가 더하는 내용: 배포 파일 서명 확인과, 사이트 설명과 공개된 소스의 비교입니다."
        ],
        note: "프로젝트에는 macOS 나이틀리 빌드를 서명·공증하자는 [제안](https://github.com/apache/maka/issues/8316)이 열려 있습니다. 0.3.0 파일은 바뀌지 않습니다."
      },
      overview: {
        id: "what-is-maka",
        title: "Apache Maka란",
        content: [
          "**Maka는 Rust로 작성된 백그라운드 프로그램이 모델 실행, 권한 적용, 실행 기록의 로컬 SQLite 저장을 담당하는 에이전트 작업 공간입니다.** 데스크톱 창과 터미널 화면이 이 프로그램에 접속하므로 창을 닫아도 실행 중인 작업은 끝나지 않습니다.",
          "프로젝트는 [apache/maka](https://github.com/apache/maka)에서 개발되며 Apache Software Foundation의 인큐베이션 단계에 있습니다. 즉 재단이 아직 완전히 승인한 상태는 아닙니다. 0.3.0은 2026년 12월 13일에 나왔고 개발은 메인 브랜치에서 이어지고 있습니다."
        ]
      },
      getIt: {
        id: "get-it",
        title: "Apache Maka 다운로드",
        content: [
          "**데스크톱 설치 파일은 [다운로드 페이지](https://maka.apache.org/en/downloads/)와 GitHub Releases에 있으며, 앱 스토어 버전은 찾지 못했습니다.**"
        ],
        columns: [
          "구분",
          "받는 방법"
        ],
        rows: [
          {
            "구분": "Mac(Apple Silicon)",
            "받는 방법": "[Maka-0.3.0-macos-arm64.dmg](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-macos-arm64.dmg), 약 166 MB"
          },
          {
            "구분": "Windows(x64)",
            "받는 방법": "[Maka-0.3.0-windows-x64-setup.exe](https://github.com/apache/maka/releases/download/v0.3.0-incubating/Maka-0.3.0-windows-x64-setup.exe), 관리자 권한 없이 사용자별 설치"
          },
          {
            "구분": "Linux(x64, arm64)",
            "받는 방법": "[.tar.gz 아카이브](https://github.com/apache/maka/releases/tag/v0.3.0-incubating), glibc 2.28 이상, ./maka/install.sh 실행"
          },
          {
            "구분": "명령줄",
            "받는 방법": "npm install --global @maka-agent/cli"
          },
          {
            "구분": "웹사이트",
            "받는 방법": "[maka.apache.org](https://maka.apache.org/en/)"
          },
          {
            "구분": "개인정보처리방침",
            "받는 방법": "[Apache Software Foundation 방침](https://privacy.apache.org/policies/privacy-policy-public.html), 재단 웹사이트 대상"
          },
          {
            "구분": "소스 코드",
            "받는 방법": "[github.com/apache/maka](https://github.com/apache/maka)"
          }
        ],
        note: "편의용 빌드이며 Apache 공식 릴리스가 아닙니다. 서명 상태는 「설치 전에」 항목을 참고하십시오."
      },
      localModels: {
        id: "local-models",
        title: "로컬 모델로 Apache Maka 사용하기",
        content: [
          "**Maka에는 모델이 포함되어 있지 않습니다. 로컬 서버나 클라우드 제공업체를 연결해야 합니다.**"
        ],
        numberedItems: [
          "[Ollama](/ko/power-local-llm/ollama-review)나 [LM Studio](/ko/power-local-llm/lm-studio-review) 같은 로컬 모델 서버를 설치하고 도구 호출을 지원하는 모델을 불러옵니다.",
          "Maka에서 Ollama 또는 LM Studio 제공업체를 추가합니다. 기본 설정은 127.0.0.1을 가리키며 API 키가 필요 없습니다.",
          "모델을 고르고 실제 파일을 쓰기 전에 테스트 폴더에서 대화를 시작합니다.",
          "에이전트에게 파일 쓰기나 명령 실행을 허용하기 전에 세션의 샌드박스 모드를 확인합니다."
        ],
        note: "필요한 메모리는 불러오는 모델에 따라 다르며, 프로젝트는 최소 하드웨어 사양을 공개하지 않았습니다."
      },
      features: {
        id: "features",
        title: "자료에 나온 기능",
        content: [
          "**다음 항목은 README와 0.3.0 소스에 근거하며 직접 시험하지 않았습니다.**"
        ],
        items: [
          "**샌드박스.** 명령은 macOS의 Seatbelt, Linux의 bubblewrap, Windows의 Microsoft MXC 또는 저권한 계정으로 격리됩니다.",
          "**코드와 브라우저.** 에이전트는 Code Mode에서 JavaScript나 Python을 실행하고 브라우저를 제어할 수 있습니다.",
          "**MCP와 외부 에이전트.** MCP 서버에 연결하고 설치된 Claude Code, Codex, Antigravity를 조작할 수 있습니다.",
          "**메모리.** 저장된 기억 항목은 사용자가 보고, 바꾸고, 숨길 수 있습니다.",
          "**화면 언어.** 0.3.0 언어 목록에는 한국어, 영어, 중국어, 일본어, 독일어, 프랑스어, 스페인어, 브라질 포르투갈어가 있고 아랍어는 없습니다."
        ]
      },
      permissions: {
        id: "permissions",
        title: "권한과 데이터",
        content: [
          "**샌드박스는 켜져 있을 때만 보호합니다.** 0.3.0 소스는 읽기 전용, 작업 폴더 쓰기, 전체 액세스 단계를 정의하며, 전체 액세스는 격리를 해제하고 앱·브라우저·오디오에 대한 추가 동의 없이 Computer Use를 허용한다고 설명합니다.",
          "[보안 정책](https://github.com/apache/maka/blob/main/SECURITY.md)에 따르면 stdio 방식 MCP 서버는 파일 시스템 샌드박스 밖에서 사용자의 운영체제 계정으로 실행되며, 플러그인과 MCP 서버는 신뢰된 확장으로 간주됩니다. 클라우드 제공업체를 쓰면 입력 내용과 에이전트가 보내는 파일 내용이 해당 업체로 전달됩니다. README, 보안 정책, 사이트에서 앱의 원격 측정에 관한 언급은 찾지 못했습니다."
        ]
      },
      whoShouldUse: {
        id: "who-should-use",
        title: "적합한 사용자",
        items: [
          "권한 모델을 갖춘 오픈소스 에이전트를 원하고 서명 없는 빌드를 스스로 판단할 수 있는 **개발자**.",
          "로컬 파일용 에이전트를 찾는 **Ollama·LM Studio 사용자**.",
          "**직접 빌드할 수 있고** Apache 서명 소스 아카이브를 검증하려는 사용자."
        ]
      },
      whoShouldNotUse: {
        id: "who-should-not-use",
        title: "확인하지 못한 사항",
        items: [
          "**실제 동작.** PromptQuorum은 Maka를 실행하지 않았으므로 안정성, 속도, 답변 품질은 알 수 없습니다.",
          "**Windows 경고.** Mac에서 파일을 분석했기 때문에 SmartScreen 반응은 시험하지 않았습니다.",
          "**네트워크 트래픽.** 앱이 무엇을 전송하는지 관찰하지 않았습니다.",
          "**샌드박스 강도.** 격리 기능을 감사하지 않았습니다."
        ]
      },
      vsAlternatives: {
        id: "vs-alternatives",
        itemHeadings: true,
        title: "경쟁 도구와 대안",
        columns: [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        rows: [
          {
            "앱": "[OpenWork](/ko/power-local-llm/openwork-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "데스크톱 앱 무료, 클라우드 요금제 유료 / MIT와 EE 라이선스 폴더",
            "주요 차이": "OpenCode 기반 데스크톱 에이전트, Ollama로 로컬 모델 사용"
          },
          {
            "앱": "[Goose](/ko/power-local-llm/goose-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "Linux Foundation 산하의 코딩·자동화 에이전트"
          },
          {
            "앱": "[Agent Zero](/ko/power-local-llm/agent-zero-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "주요 차이": "웹 화면을 갖춘 Docker 기반 자율 에이전트"
          }
        ],
        note: "최신 조건은 각 프로젝트 페이지에서 확인하십시오. Maka와 비교 시험을 한 것은 아닙니다."
      },
      faq: {
        id: "faq",
        title: "자주 묻는 질문",
        faqs: [
          {
            q: "Apache Maka는 Apache 공식 릴리스입니까?",
            a: "공식 릴리스는 서명된 소스 아카이브입니다. 프로젝트는 .dmg, .exe, Linux 아카이브와 npm 패키지를 편의용 빌드로 표시합니다."
          },
          {
            q: "macOS에서 Maka가 열리지 않는 이유는 무엇입니까?",
            a: "0.3.0 앱에는 Apple Developer ID 서명과 공증이 없어 Gatekeeper가 기본적으로 차단합니다. 해제하기 전에 체크섬을 확인하십시오. 일치한다는 것은 공개된 파일과 같다는 뜻일 뿐 안전하다는 뜻은 아닙니다."
          },
          {
            q: "Intel Mac에서 작동합니까?",
            a: "0.3.0 릴리스에는 Apple Silicon용 macOS 빌드만 있습니다."
          },
          {
            q: "Apache Maka는 누가 만듭니까?",
            a: "Apache Incubator의 podling으로 커뮤니티가 개발하고 Incubator PMC가 후원합니다. Apache Software Foundation은 미국에 있습니다."
          }
        ]
      },
      verdict: {
        id: "verdict",
        title: "평가",
        content: "Apache Maka는 활발히 개발 중인 무료 에이전트 작업 공간으로, 실제 샌드박스 코드와 로컬 모델 설정을 갖추고 있습니다. 현재 약점은 서명 없는 Mac·Windows 빌드, 인큐베이션 단계, 그리고 0.3.0에 담긴 것보다 더 많은 것을 보여 주는 사이트입니다. 이를 감수할 수 있다면 테스트 폴더에서 써 보고, 서명·공증된 설치 파일이 필요하다면 이후 버전을 기다려 다시 확인하십시오."
      },
      sources: {
        id: "sources",
        title: "출처",
        items: [
          "[Apache Maka 사이트](https://maka.apache.org/en/)와 [다운로드 페이지](https://maka.apache.org/en/downloads/), 2026년 12월 25일 확인.",
          "[apache/maka 저장소](https://github.com/apache/maka): README, 보안 정책, 샌드박스 설명, [0.3.0 소스](https://github.com/apache/maka/tree/v0.3.0-incubating).",
          "[v0.3.0-incubating 릴리스](https://github.com/apache/maka/releases/tag/v0.3.0-incubating): 파일과 체크섬.",
          "[이슈 #7111](https://github.com/apache/maka/issues/7111), [이슈 #8316](https://github.com/apache/maka/issues/8316)."
        ]
      },
      relatedReading: {
        id: "related-reading",
        title: "함께 읽기",
        items: [
          "[OpenWork 리뷰](/ko/power-local-llm/openwork-review) — 파일 작업용 데스크톱 에이전트.",
          "[Goose 리뷰](/ko/power-local-llm/goose-review) — Linux Foundation 산하 오픈소스 에이전트.",
          "[Agent Zero 리뷰](/ko/power-local-llm/agent-zero-review) — Docker 기반 자율 에이전트.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Maka가 사용할 수 있는 로컬 모델 서버.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 목록."
        ]
      }
    }
  },
}
