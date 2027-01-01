// Olares Review: open-source personal cloud OS on Kubernetes (Linux) with a local AI stack: Lares assistant, Router gateway, llama.cpp / Ollama / vLLM / SGLang engine apps
// Slug: olares-review
// Facts read 2026-12-23 from the beclab/Olares README, olares.com docs, the Olares privacy policy and the GitHub API. Not hands-on tested, no network capture.
// Stale-project warning is OFF (latest push 2026-12-23; latest stable release 1.12.8 on 2026-11-16).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/olares-review-hero-en.webp",
    "title": "Olares Review: Personal Cloud OS With One-Click Local AI",
    "seoTitle": "Olares Review: Personal Cloud OS With One-Click Local AI",
    "intro": "Olares is an open-source personal cloud operating system built on Kubernetes that runs on a Linux machine you own. It combines files, apps and an app Market with a local AI stack: the Lares assistant, a model gateway called Router and engine apps for llama.cpp, Ollama, vLLM and SGLang. This review covers installation, local models, data handling and alternatives.",
    "metaDescription": "Olares is a free, open-source personal cloud OS you operate in plain language. Install local AI apps and models from its Market on your own Linux box.",
    "twitterDescription": "Olares review: one-click local AI apps and models on a free, open-source cloud OS you run on your own Linux machine. Setup, needs and common mistakes.",
    "audience": "Home-lab users and small teams who can dedicate a Linux machine to a self-hosted cloud with local AI, and who accept a phone-based activation step.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "olares review",
    "targetKeywords": [
      "olares review",
      "olares os",
      "olares local ai",
      "olares lares",
      "self-hosted personal cloud os"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Olares turns a Linux machine you own into a personal cloud where, per the project, open-source AI apps and models install from its Olares Market with one click.** It is free (AGPL-3.0), comes with the Lares assistant you operate in plain language, and needs at least 4 CPU cores, 8 GB RAM and a 150 GB SSD for the script install.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Olares run local AI models?",
        "answer": "Yes, and per the project they install from Olares Market with one click. Olares Market offers engine apps for llama.cpp, Ollama, SGLang, vLLM, Strata and Basalt, the Router app manages the models and providers, and the Lares assistant uses a tool-capable model chosen in Router.",
        "bullets": [
          "Free and open source (AGPL-3.0); you supply the hardware, and a GPU is optional (NVIDIA Turing or newer only).",
          "Install on Ubuntu 22.04 to 25.04 or Debian 12/13 with a one-line script, from an ISO image or with Docker Compose; activation needs the LarePass phone app and an Olares ID.",
          "The latest stable release is 1.12.8 from 16 November 2026; 1.12.9 pre-releases were still being published on 31 December 2026."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Olares",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is"
      },
      {
        "label": "How to Install and Activate Olares",
        "anchor": "setup"
      },
      {
        "label": "Models and Local Setup",
        "anchor": "local-setup"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Olares is a self-hosted personal cloud OS on Kubernetes that combines files, apps and an app Market with a local AI stack for agents and LLMs on hardware you own."
          },
          {
            "type": "plain-terms",
            "text": "You dedicate a Linux machine, run the installer, activate it with the LarePass phone app and then use a browser desktop to install apps and run local models."
          }
        ],
        "items": [
          "Install: an ISO image for a fresh x86-64 machine, a one-line script on Ubuntu or Debian, or Docker Compose; the script path needs 4 cores, 8 GB RAM and a 150 GB SSD (an HDD fails).",
          "Local AI: the Lares assistant, the Router gateway and engine apps (llama.cpp, Ollama, SGLang, vLLM, Strata, Basalt) from the Market; a GPU is optional and must be NVIDIA.",
          "Beyond AI: Files, Vault, Market, Dashboard and Control Hub system apps, plus a private VPN and reverse proxy for remote access.",
          "Activation needs the LarePass app on a phone and an Olares ID; the docs also describe choosing a reverse proxy node.",
          "The latest stable release is 1.12.8 from 16 November 2026; the repository still received commits on 31 December 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "This review is based on the repository, documentation and privacy policy; Olares was not hands-on tested."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Olares",
        "content": [
          "**Install Olares on a dedicated Linux machine with the ISO image, the one-line script or Docker Compose, then activate it with the LarePass phone app and an Olares ID.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[olares.com](https://www.olares.com)"
          },
          {
            "Item": "Documentation",
            "Link": "[Olares documentation](https://www.olares.com/docs/manual/overview)"
          },
          {
            "Item": "Source code",
            "Link": "[Olares on GitHub](https://github.com/beclab/Olares)"
          },
          {
            "Item": "Releases",
            "Link": "[Olares releases](https://github.com/beclab/Olares/releases)"
          },
          {
            "Item": "Quickstart",
            "Link": "[Install Olares on Linux with the script](https://www.olares.com/docs/manual/get-started/install-linux-script)"
          }
        ],
        "note": "The README gives `curl -fsSL https://olares.sh | bash -` for Ubuntu 22.04 to 25.04 or Debian 12/13 from an account with sudo, an ISO image for a fresh Intel or AMD x86-64 machine and a Docker Compose guide. For the script path it lists at least 4 CPU cores, 8 GB of available RAM and 150 GB of SSD storage (installation fails on an HDD); a GPU is not required, but the docs say most AI apps need one and only NVIDIA GPUs (Turing or newer) are supported. Setup ends with a Wizard URL and a one-time password; activation connects the machine to your Olares ID through the LarePass app. Olares also sells Olares One hardware, covered in a separate review."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Olares"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Olares": "1.12.8 (stable)"
          },
          {
            "Attribute": "Last updated",
            "Olares": "31 December 2026"
          },
          {
            "Attribute": "Licence",
            "Olares": "AGPL-3.0"
          },
          {
            "Attribute": "Platform",
            "Olares": "Linux (ISO, script, Docker Compose)"
          },
          {
            "Attribute": "Local models",
            "Olares": "llama.cpp, Ollama, SGLang, vLLM"
          },
          {
            "Attribute": "Price",
            "Olares": "Free (you supply the hardware)"
          },
          {
            "Attribute": "Company",
            "Olares": "Bytefuture (HK) Limited, Hong Kong (privacy policy)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Olares Does",
        "content": [
          "**Olares is a personal cloud operating system: a Kubernetes-based stack that turns one or more machines into a self-hosted platform with a browser desktop, system apps and an app Market.** The README says it is built to run AI agents and LLMs on hardware you own, for individuals and small teams.",
          "The README names Files, Vault, Market, Dashboard and Control Hub as system apps, and lists a private VPN, a reverse proxy, GPU pooling with time-slicing, memory-slicing and exclusive modes, and SMB and NFS mounts in the Files app. Its use cases range from home automation and media streaming to team workspaces.",
          "On the AI side, the docs describe Lares, the official Olares assistant, which uses a tool-capable chat model chosen in Router and acts through built-in tools and app MCP servers within an access level you select. The README also names OpenClaw as another agent that can use local models on Olares."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Install and Activate Olares",
        "numberedItems": [
          "**Check the machine:** at least 4 CPU cores, 8 GB RAM and a 150 GB SSD, with Ubuntu 22.04 to 25.04 or Debian 12/13. For a fresh x86-64 machine the docs recommend the ISO image.",
          "**Install the LarePass app** on your phone; it is required to activate Olares.",
          "**Run the installer** from an account with `sudo`: `curl -fsSL https://olares.sh | bash -`.",
          "**Enter your domain and Olares ID** when prompted, then note the Wizard URL and one-time password.",
          "**Activate:** open the Wizard URL, pick a language and the nearest reverse proxy node, and scan the QR code with LarePass on the same network.",
          "**Back up the mnemonic phrase** of your Olares ID.",
          "**Open Router,** set a local tool-capable model as default and start a conversation with Lares."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Models and Local Setup",
        "content": [
          "**Open Router from Launchpad, set a tool-capable model as the default chat model and open Lares; local models run in engine apps that you install from Market.**"
        ],
        "columns": [
          "Component",
          "What the sources say"
        ],
        "rows": [
          {
            "Component": "Lares",
            "What the sources say": "Official Olares assistant; needs a tool-capable model, and the chosen access level limits its actions (docs)"
          },
          {
            "Component": "Router",
            "What the sources say": "AI gateway that manages the models and providers Lares uses (docs)"
          },
          {
            "Component": "Engine apps",
            "What the sources say": "llama.cpp (GGUF), Ollama, SGLang, vLLM, Strata and Basalt, installed from Market with model fields (docs)"
          },
          {
            "Component": "GPU",
            "What the sources say": "Optional; only NVIDIA GPUs of Turing generation or newer are supported (docs)"
          },
          {
            "Component": "OpenClaw",
            "What the sources say": "Agent app with a docs guide for using local models on Olares"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "items": [
          "**First task.** Ask Lares: \"Check this device's configuration.\"",
          "**Chat and create.** Run open models for chat, images and video from your own hardware.",
          "**Audio.** Transcribe meetings, translate recordings and generate speech locally.",
          "**Home and media.** Connect home automation tools and stream your own music and video.",
          "**Team workspace.** Give family or a small team documents, automation and project tools."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Olares says in its privacy policy that content you store on your Olares device stays on the device and is not transmitted to or accessible by the company.** Activation, remote access and Olares Space involve services that Olares operates."
        ],
        "items": [
          "The policy says LarePass or Olares Space read system information from an olares-info endpoint on your device: Olares ID, Olares OS version, reverse proxy and VPN status and an activation instance identifier, used for connectivity and compatibility.",
          "Remote access uses a reverse proxy node or the LarePass VPN; the docs let you pick the nearest reverse proxy node during activation and skip the step on a public IP. The policy says backups stored through Olares Space are encrypted and that Olares does not access their contents.",
          "The policy also says Olares does not operate analytics tools that collect browsing behaviour or device information, and that ad platforms it uses for marketing may collect data when you arrive from an ad.",
          "Lares can act on your system within the access level you pick. The docs advise starting with a read-only request, reviewing each proposed tool call and running one demanding task at a time when a model shares a GPU; a chat-only model cannot reliably operate Olares."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Installing on a hard disk.** The docs say installation on an HDD fails.",
          "**Using an older NVIDIA card.** Only Turing or newer is supported, so Pascal and Maxwell cards do not qualify.",
          "**Activating from another network.** Keep the phone and the Olares machine on the same network.",
          "**Retrying a failed script install as it is.** The guide says to run `olares-cli uninstall --all` first.",
          "**Using the generic installer on Olares One.** The docs say some of its features may then be unavailable.",
          "**Skipping the ID backup.** Without the mnemonic phrase you cannot recover your Olares ID."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Olares vs. Alternatives",
        "content": [
          "These are narrower tools than a whole cloud OS, but they cover parts of the same job."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Olares",
            "Pick it when": "You want one dedicated machine as a self-hosted cloud with apps, files and local AI",
            "Price": "Free"
          },
          {
            "Tool": "[OpenClaw](/power-local-llm/openclaw-review)",
            "Pick it when": "You only want a personal agent, which can also run on Olares",
            "Price": "Free"
          },
          {
            "Tool": "[Open WebUI](/local-llms/open-webui-review)",
            "Pick it when": "You only want a chat interface for local models",
            "Price": "Free"
          },
          {
            "Tool": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "You mainly want chat with your documents",
            "Price": "Free"
          },
          {
            "Tool": "[Olares One](/power-local-llm/olares-one-local-ai-review)",
            "Pick it when": "You prefer a ready-made desktop that ships with Olares OS",
            "Price": "Hardware"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Olares free?",
            "a": "The software is open source under AGPL-3.0 and free to install. You supply the hardware; a GPU is optional, and only NVIDIA GPUs of Turing generation or newer are supported."
          },
          {
            "q": "Can I install Olares on Windows or macOS?",
            "a": "The install guides cover Linux (ISO image, script and Docker Compose) plus NVIDIA DGX Spark and Olares One. The script path lists Ubuntu 22.04 to 25.04 and Debian 12/13; they list no Windows or macOS method."
          },
          {
            "q": "Do I need a phone to set it up?",
            "a": "Yes, according to the docs. Activation uses the LarePass app to scan the QR code on the Wizard page, and an admin user must be on the same network as the Olares machine during activation."
          },
          {
            "q": "Is Olares stable?",
            "a": "The latest stable release is 1.12.8, and 1.12.9 pre-releases were still appearing on 31 December 2026. Updates are frequent, so read the update notes before upgrading and test first on a non-critical machine."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Olares suits people who want one dedicated Linux machine to act as a self-hosted cloud with apps, files and a local AI assistant, and who are comfortable with Kubernetes-based software and a phone-based activation.",
          "The reservations: it is a whole operating environment rather than a single app, it targets Linux and supports only NVIDIA GPUs, the project releases often, and the privacy statements above come from Olares itself."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/beclab/Olares#readme) — features, requirements, install commands, licence.",
          "[Documentation](https://www.olares.com/docs/manual/overview) — installation, Lares, Router, engine apps.",
          "[Privacy policy](https://www.olares.com/privacy) — data handling, company and address.",
          "[Releases](https://github.com/beclab/Olares/releases) — version 1.12.8 and pre-releases."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Olares One Review](/power-local-llm/olares-one-local-ai-review) — the compact desktop that ships with Olares OS.",
          "[OpenClaw Review](/power-local-llm/openclaw-review) — an agent that can use local models on Olares.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://github.com/beclab/Olares",
    "nugget": {
      "angle": "one-click local AI apps on your own cloud OS",
      "fact": "Olares installs open-source AI apps and models from Olares Market with one click, on a personal cloud OS that you operate in plain language, per the project README.",
      "sourceUrl": "https://github.com/beclab/Olares#readme",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/olares-review-hero-de.webp",
    "title": "Olares Review: Cloud-OS mit lokaler KI per Klick",
    "seoTitle": "Olares Review: Cloud-OS mit lokaler KI per Klick",
    "intro": "Olares ist ein quelloffenes Personal-Cloud-Betriebssystem auf Kubernetes-Basis, das auf einem eigenen Linux-Rechner läuft. Es verbindet Dateien, Apps und einen App-Market mit einem lokalen KI-Stack: dem Assistenten Lares, einem Modell-Gateway namens Router und Engine-Apps für llama.cpp, Ollama, vLLM und SGLang. Diese Übersicht zeigt Installation, lokale Modelle, Datenverarbeitung und Alternativen.",
    "metaDescription": "Olares ist ein kostenloses, quelloffenes Personal-Cloud-OS, das Sie in Alltagssprache bedienen. Lokale KI-Apps und Modelle installieren Sie aus dem Market.",
    "twitterDescription": "Olares Review: lokale KI-Apps und Modelle per Klick auf einem kostenlosen Cloud-OS für Ihren Linux-Rechner. Einrichtung, Anforderungen, häufige Fehler.",
    "audience": "Home-Lab-Nutzer und kleine Teams, die einen Linux-Rechner für eine selbst gehostete Cloud mit lokaler KI abstellen können und einen Aktivierungsschritt per Smartphone akzeptieren.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "olares review",
    "targetKeywords": [
      "olares test",
      "olares os",
      "olares lokale ki",
      "olares lares",
      "selbst gehostetes personal cloud os"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Olares macht aus Ihrem eigenen Linux-Rechner eine persönliche Cloud, in der laut Projekt quelloffene KI-Apps und Modelle mit einem Klick aus dem Olares Market installiert werden.** Die Software ist kostenlos (AGPL-3.0), bringt den Assistenten Lares mit, den Sie in Alltagssprache steuern, und braucht für die Skript-Installation mindestens 4 CPU-Kerne, 8 GB RAM und eine 150-GB-SSD.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt Olares lokale KI-Modelle aus?",
        "answer": "Ja, und laut Projekt installieren Sie sie mit einem Klick aus dem Olares Market. Der Olares-Market bietet Engine-Apps für llama.cpp, Ollama, SGLang, vLLM, Strata und Basalt, die App Router verwaltet Modelle und Anbieter, und der Assistent Lares nutzt ein werkzeugfähiges Modell, das in Router gewählt wird.",
        "bullets": [
          "Kostenlos und quelloffen (AGPL-3.0); die Hardware stellen Sie, eine GPU ist optional (nur NVIDIA ab Turing).",
          "Installation unter Ubuntu 22.04 bis 25.04 oder Debian 12/13 per Einzeiler-Skript, ISO-Image oder Docker Compose; die Aktivierung braucht die App LarePass und eine Olares ID.",
          "Das jüngste stabile Release ist 1.12.8 vom 16. November 2026; am 31. Dezember 2026 erschienen noch Vorabversionen von 1.12.9."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Olares holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is"
      },
      {
        "label": "Olares installieren und aktivieren",
        "anchor": "setup"
      },
      {
        "label": "Modelle und lokale Einrichtung",
        "anchor": "local-setup"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Olares ist ein selbst gehostetes Personal-Cloud-OS auf Kubernetes, das Dateien, Apps und einen App-Market mit einem lokalen KI-Stack für Agenten und LLMs auf eigener Hardware verbindet."
          },
          {
            "type": "plain-terms",
            "text": "Sie stellen einen Linux-Rechner bereit, führen den Installer aus, aktivieren ihn mit der App LarePass auf dem Smartphone und installieren dann im Browser-Desktop Apps und lokale Modelle."
          }
        ],
        "items": [
          "Installation: ISO-Image für einen frischen x86-64-Rechner, Einzeiler-Skript unter Ubuntu oder Debian oder Docker Compose; der Skript-Weg braucht 4 Kerne, 8 GB RAM und eine 150-GB-SSD (mit HDD scheitert er).",
          "Lokale KI: Assistent Lares, Router-Gateway und Engine-Apps (llama.cpp, Ollama, SGLang, vLLM, Strata, Basalt) aus dem Market; eine GPU ist optional und muss von NVIDIA sein.",
          "Mehr als KI: System-Apps wie Files, Vault, Market, Dashboard und Control Hub, dazu privates VPN und Reverse Proxy für den Fernzugriff.",
          "Die Aktivierung braucht die App LarePass auf dem Smartphone und eine Olares ID; die Doku beschreibt außerdem die Wahl eines Reverse-Proxy-Knotens.",
          "Das jüngste stabile Release ist 1.12.8 vom 16. November 2026; im Repository gab es am 31. Dezember 2026 weiter Commits."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Repository, Dokumentation und Datenschutzerklärung; Olares wurde nicht praktisch getestet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Olares herunterladen",
        "content": [
          "**Installieren Sie Olares auf einem eigenen Linux-Rechner per ISO-Image, Einzeiler-Skript oder Docker Compose und aktivieren Sie es dann mit der App LarePass und einer Olares ID.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[olares.com](https://www.olares.com)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Olares-Dokumentation](https://www.olares.com/docs/manual/overview)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Olares auf GitHub](https://github.com/beclab/Olares)"
          },
          {
            "Angebot": "Releases",
            "Link": "[Olares-Releases](https://github.com/beclab/Olares/releases)"
          },
          {
            "Angebot": "Schnellstart",
            "Link": "[Olares unter Linux per Skript installieren](https://www.olares.com/docs/manual/get-started/install-linux-script)"
          }
        ],
        "note": "Das README nennt `curl -fsSL https://olares.sh | bash -` für Ubuntu 22.04 bis 25.04 oder Debian 12/13 mit einem Konto mit sudo-Rechten, ein ISO-Image für einen frischen Intel- oder AMD-x86-64-Rechner und eine Docker-Compose-Anleitung. Für den Skript-Weg stehen mindestens 4 CPU-Kerne, 8 GB verfügbarer RAM und 150 GB SSD-Speicher im README (auf einer HDD schlägt die Installation fehl); eine GPU ist nicht erforderlich, doch laut Doku brauchen die meisten KI-Apps eine, und unterstützt werden nur NVIDIA-GPUs ab der Turing-Generation. Die Einrichtung endet mit einer Wizard-URL und einem Einmalpasswort; die Aktivierung verbindet den Rechner über die App LarePass mit Ihrer Olares ID. Olares verkauft außerdem die Hardware Olares One, die ein eigener Test behandelt."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Olares"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Olares": "1.12.8 (stabil)"
          },
          {
            "Merkmal": "Letztes Update",
            "Olares": "31. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Olares": "AGPL-3.0"
          },
          {
            "Merkmal": "Plattform",
            "Olares": "Linux (ISO, Skript, Docker Compose)"
          },
          {
            "Merkmal": "Lokale Modelle",
            "Olares": "llama.cpp, Ollama, SGLang, vLLM"
          },
          {
            "Merkmal": "Preis",
            "Olares": "Kostenlos (Hardware stellen Sie)"
          },
          {
            "Merkmal": "Firma",
            "Olares": "Bytefuture (HK) Limited, Hongkong (Datenschutzerklärung)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Olares macht",
        "content": [
          "**Olares ist ein Personal-Cloud-Betriebssystem: ein Kubernetes-basierter Stack, der einen oder mehrere Rechner in eine selbst gehostete Plattform mit Browser-Desktop, System-Apps und App-Market verwandelt.** Laut README ist es dafür gebaut, KI-Agenten und LLMs auf eigener Hardware zu betreiben, für Einzelpersonen und kleine Teams.",
          "Das README nennt Files, Vault, Market, Dashboard und Control Hub als System-Apps und führt privates VPN, Reverse Proxy, GPU-Pooling mit Time-Slicing, Memory-Slicing und exklusiven Modi sowie SMB- und NFS-Einbindungen in der Files-App auf. Die Anwendungsfälle reichen von Hausautomation und Medien-Streaming bis zu Team-Arbeitsbereichen.",
          "Bei der KI beschreibt die Doku Lares, den offiziellen Olares-Assistenten, der ein in Router gewähltes werkzeugfähiges Chatmodell nutzt und über eingebaute Werkzeuge und MCP-Server von Apps handelt, begrenzt durch eine von Ihnen gewählte Zugriffsstufe. Das README nennt außerdem OpenClaw als weiteren Agenten, der unter Olares lokale Modelle nutzen kann."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Olares installieren und aktivieren",
        "numberedItems": [
          "**Rechner prüfen:** mindestens 4 CPU-Kerne, 8 GB RAM und 150 GB SSD, mit Ubuntu 22.04 bis 25.04 oder Debian 12/13. Für einen frischen x86-64-Rechner empfiehlt die Doku das ISO-Image.",
          "**LarePass-App** auf dem Smartphone installieren; sie ist für die Aktivierung nötig.",
          "**Installer starten** mit einem Konto mit `sudo`-Rechten: `curl -fsSL https://olares.sh | bash -`.",
          "**Domain und Olares ID eingeben,** dann Wizard-URL und Einmalpasswort notieren.",
          "**Aktivieren:** Wizard-URL öffnen, Sprache und nächstgelegenen Reverse-Proxy-Knoten wählen und den QR-Code mit LarePass im selben Netz scannen.",
          "**Mnemonische Phrase** Ihrer Olares ID sichern.",
          "**Router öffnen,** ein lokales, werkzeugfähiges Modell als Standard setzen und mit Lares starten."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelle und lokale Einrichtung",
        "content": [
          "**Öffnen Sie Router im Launchpad, setzen Sie ein werkzeugfähiges Modell als Standard-Chatmodell und öffnen Sie Lares; lokale Modelle laufen in Engine-Apps, die Sie aus dem Market installieren.**"
        ],
        "columns": [
          "Komponente",
          "Das sagen die Quellen"
        ],
        "rows": [
          {
            "Komponente": "Lares",
            "Das sagen die Quellen": "Offizieller Olares-Assistent; braucht ein werkzeugfähiges Modell, die gewählte Zugriffsstufe begrenzt seine Aktionen (Doku)"
          },
          {
            "Komponente": "Router",
            "Das sagen die Quellen": "KI-Gateway, das die von Lares genutzten Modelle und Anbieter verwaltet (Doku)"
          },
          {
            "Komponente": "Engine-Apps",
            "Das sagen die Quellen": "llama.cpp (GGUF), Ollama, SGLang, vLLM, Strata und Basalt, aus dem Market mit Modellfeldern installiert (Doku)"
          },
          {
            "Komponente": "GPU",
            "Das sagen die Quellen": "Optional; unterstützt werden nur NVIDIA-GPUs ab der Turing-Generation (Doku)"
          },
          {
            "Komponente": "OpenClaw",
            "Das sagen die Quellen": "Agenten-App mit Doku-Anleitung für lokale Modelle unter Olares"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Erste Aufgabe.** Fragen Sie Lares: „Check this device's configuration.“",
          "**Chatten und erzeugen.** Offene Modelle für Chat, Bilder und Video auf eigener Hardware nutzen.",
          "**Audio.** Meetings transkribieren, Aufnahmen übersetzen und Sprache lokal erzeugen.",
          "**Haus und Medien.** Hausautomation anbinden und eigene Musik und Videos streamen.",
          "**Team-Arbeitsplatz.** Familie oder kleinem Team Dokumente, Automatisierung und Projektwerkzeuge bereitstellen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Olares erklärt in seiner Datenschutzerklärung, dass Inhalte auf Ihrem Olares-Gerät dort bleiben und weder an das Unternehmen übertragen werden noch für es zugänglich sind.** Aktivierung, Fernzugriff und Olares Space nutzen Dienste, die Olares betreibt."
        ],
        "items": [
          "Laut Erklärung lesen LarePass oder Olares Space Systeminformationen von einem olares-info-Endpunkt Ihres Geräts: Olares ID, Olares-OS-Version, Status von Reverse Proxy und VPN und eine Aktivierungs-Instanzkennung, genutzt für Konnektivität und Kompatibilität.",
          "Der Fernzugriff läuft über einen Reverse-Proxy-Knoten oder das LarePass-VPN; die Doku lässt Sie bei der Aktivierung den nächsten Knoten wählen und überspringt den Schritt bei öffentlicher IP. Laut Erklärung sind über Olares Space gespeicherte Backups verschlüsselt, und Olares greift nicht auf deren Inhalt zu.",
          "Die Erklärung sagt außerdem, Olares betreibe keine Analysewerkzeuge, die Surfverhalten oder Geräteinformationen erfassen, und Werbeplattformen, die es für Marketing nutzt, könnten Daten erheben, wenn Sie über eine Anzeige kommen.",
          "Lares kann im Rahmen der gewählten Zugriffsstufe auf Ihr System einwirken. Die Doku rät, mit einer reinen Leseanfrage zu beginnen, jeden vorgeschlagenen Werkzeugaufruf zu prüfen und nur eine anspruchsvolle Aufgabe gleichzeitig laufen zu lassen, wenn ein Modell die GPU teilt; ein reines Chatmodell kann Olares nicht zuverlässig bedienen."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Installation auf einer Festplatte.** Laut Doku schlägt sie auf einer HDD fehl.",
          "**Ältere NVIDIA-Karte.** Unterstützt wird erst ab Turing; Pascal- und Maxwell-Karten reichen nicht.",
          "**Aktivierung aus einem anderen Netz.** Smartphone und Olares-Rechner müssen im selben Netz sein.",
          "**Fehlgeschlagene Skript-Installation einfach wiederholen.** Laut Anleitung zuerst `olares-cli uninstall --all` ausführen.",
          "**Allgemeinen Installer auf Olares One nutzen.** Laut Doku können dann Funktionen fehlen.",
          "**ID-Sicherung auslassen.** Ohne mnemonische Phrase lässt sich die Olares ID nicht wiederherstellen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Olares im Vergleich mit Alternativen",
        "content": [
          "Diese Werkzeuge sind enger gefasst als ein ganzes Cloud-OS, decken aber Teile derselben Aufgabe ab."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Olares",
            "Sinnvoll, wenn": "Sie wollen einen eigenen Rechner als selbst gehostete Cloud mit Apps, Dateien und lokaler KI",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[OpenClaw](/de/power-local-llm/openclaw-review)",
            "Sinnvoll, wenn": "Sie wollen nur einen persönlichen Agenten, der auch unter Olares läuft",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Open WebUI](/de/local-llms/open-webui-review)",
            "Sinnvoll, wenn": "Sie wollen nur eine Chat-Oberfläche für lokale Modelle",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Sinnvoll, wenn": "Sie wollen vor allem mit Ihren Dokumenten chatten",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Olares One](/de/power-local-llm/olares-one-local-ai-review)",
            "Sinnvoll, wenn": "Sie bevorzugen einen fertigen Desktop mit Olares OS",
            "Preis": "Hardware"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Olares kostenlos?",
            "a": "Die Software ist quelloffen unter AGPL-3.0 und kostenlos zu installieren. Die Hardware stellen Sie; eine GPU ist optional, unterstützt werden nur NVIDIA-GPUs ab der Turing-Generation."
          },
          {
            "q": "Kann ich Olares unter Windows oder macOS installieren?",
            "a": "Die Installationsanleitungen decken Linux ab (ISO-Image, Skript und Docker Compose) sowie NVIDIA DGX Spark und Olares One. Der Skript-Weg nennt Ubuntu 22.04 bis 25.04 und Debian 12/13; einen Weg für Windows oder macOS nennen sie nicht."
          },
          {
            "q": "Brauche ich für die Einrichtung ein Smartphone?",
            "a": "Ja, laut Doku. Die Aktivierung nutzt die App LarePass zum Scannen des QR-Codes auf der Wizard-Seite, und ein Admin-Nutzer muss dabei im selben Netzwerk wie der Olares-Rechner sein."
          },
          {
            "q": "Ist Olares stabil?",
            "a": "Das jüngste stabile Release ist 1.12.8; am 31. Dezember 2026 erschienen noch Vorabversionen von 1.12.9. Updates sind häufig, lesen Sie also die Update-Notizen vor dem Upgrade und testen Sie zuerst auf einem unkritischen Rechner."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Olares eignet sich für Menschen, die einen eigenen Linux-Rechner als selbst gehostete Cloud mit Apps, Dateien und lokalem KI-Assistenten betreiben wollen und mit Kubernetes-basierter Software und einer Aktivierung per Smartphone zurechtkommen.",
          "Die Vorbehalte: Es ist eine komplette Betriebsumgebung statt einer einzelnen App, es zielt auf Linux und unterstützt als GPUs nur NVIDIA, das Projekt veröffentlicht häufig, und die oben genannten Datenschutzangaben stammen von Olares selbst."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/beclab/Olares#readme) — Funktionen, Anforderungen, Installationsbefehle, Lizenz.",
          "[Dokumentation](https://www.olares.com/docs/manual/overview) — Installation, Lares, Router, Engine-Apps.",
          "[Datenschutzerklärung](https://www.olares.com/privacy) — Datenverarbeitung, Firma und Adresse.",
          "[Releases](https://github.com/beclab/Olares/releases) — Version 1.12.8 und Vorabversionen."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Olares One Review](/de/power-local-llm/olares-one-local-ai-review) — der kompakte Desktop, der mit Olares OS kommt.",
          "[OpenClaw Review](/de/power-local-llm/openclaw-review) — ein Agent, der unter Olares lokale Modelle nutzen kann.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/olares-review-hero-es.webp",
    "title": "Olares Review: nube personal con IA local en un clic",
    "seoTitle": "Olares Review: nube personal con IA local en un clic",
    "intro": "Olares es un sistema operativo de nube personal de código abierto, basado en Kubernetes, que se ejecuta en un equipo Linux propio. Reúne archivos, aplicaciones y una tienda de apps con una pila de IA local: el asistente Lares, una pasarela de modelos llamada Router y apps de motor para llama.cpp, Ollama, vLLM y SGLang. Esta reseña cubre la instalación, los modelos locales, el tratamiento de datos y las alternativas.",
    "metaDescription": "Olares es una nube personal gratuita y de código abierto que manejas en lenguaje natural. Instala apps y modelos de IA locales desde su Market en Linux.",
    "twitterDescription": "Olares Review: apps y modelos de IA local en un clic sobre una nube personal gratuita en tu equipo Linux. Instalación, requisitos y errores comunes.",
    "audience": "Aficionados al home lab y equipos pequeños que pueden dedicar un equipo Linux a una nube autoalojada con IA local y aceptan un paso de activación desde el teléfono.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "olares review",
    "targetKeywords": [
      "reseña olares",
      "olares os",
      "olares ia local",
      "olares lares",
      "sistema operativo nube personal autoalojado"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Olares convierte un equipo Linux propio en una nube personal donde, según el proyecto, las apps y modelos de IA de código abierto se instalan con un clic desde Olares Market.** Es gratis (AGPL-3.0), incluye el asistente Lares, que manejas en lenguaje natural, y pide al menos 4 núcleos, 8 GB de RAM y un SSD de 150 GB para la instalación por script.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Olares ejecuta modelos de IA locales?",
        "answer": "Sí, y según el proyecto se instalan con un clic desde Olares Market. El Market de Olares ofrece apps de motor para llama.cpp, Ollama, SGLang, vLLM, Strata y Basalt, la app Router gestiona los modelos y proveedores, y el asistente Lares usa un modelo con soporte de herramientas elegido en Router.",
        "bullets": [
          "Gratuito y de código abierto (AGPL-3.0); tú pones el hardware y la GPU es opcional (solo NVIDIA Turing o posterior).",
          "Se instala en Ubuntu 22.04 a 25.04 o Debian 12/13 con un script de una línea, desde una imagen ISO o con Docker Compose; la activación requiere la app LarePass y un Olares ID.",
          "La última versión estable es la 1.12.8 del 16 de noviembre de 2026; el 31 de diciembre de 2026 aún se publicaban prelanzamientos de la 1.12.9."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Conseguir Olares",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is"
      },
      {
        "label": "Cómo instalar y activar Olares",
        "anchor": "setup"
      },
      {
        "label": "Modelos y configuración local",
        "anchor": "local-setup"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Olares es un sistema operativo de nube personal autoalojado sobre Kubernetes que une archivos, apps y una tienda de apps con una pila de IA local para agentes y LLM en hardware propio."
          },
          {
            "type": "plain-terms",
            "text": "Dedicas un equipo Linux, ejecutas el instalador, lo activas con la app LarePass en el teléfono y después instalas apps y modelos locales desde un escritorio en el navegador."
          }
        ],
        "items": [
          "Instalación: imagen ISO para un equipo x86-64 limpio, script de una línea en Ubuntu o Debian, o Docker Compose; la vía del script pide 4 núcleos, 8 GB de RAM y un SSD de 150 GB (con un HDD falla).",
          "IA local: asistente Lares, pasarela Router y apps de motor (llama.cpp, Ollama, SGLang, vLLM, Strata, Basalt) del Market; la GPU es opcional y debe ser NVIDIA.",
          "Más allá de la IA: apps del sistema como Files, Vault, Market, Dashboard y Control Hub, además de VPN privada y proxy inverso para el acceso remoto.",
          "La activación requiere la app LarePass en el teléfono y un Olares ID; la documentación también describe la elección de un nodo de proxy inverso.",
          "La última versión estable es la 1.12.8 del 16 de noviembre de 2026; el repositorio aún recibió commits el 31 de diciembre de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Este análisis se basa en el repositorio, la documentación y la política de privacidad; Olares no se ha probado en la práctica."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Olares",
        "content": [
          "**Instala Olares en un equipo Linux dedicado con la imagen ISO, el script de una línea o Docker Compose, y actívalo después con la app LarePass y un Olares ID.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[olares.com](https://www.olares.com)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación de Olares](https://www.olares.com/docs/manual/overview)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Olares en GitHub](https://github.com/beclab/Olares)"
          },
          {
            "Elemento": "Releases",
            "Enlace": "[Releases de Olares](https://github.com/beclab/Olares/releases)"
          },
          {
            "Elemento": "Inicio rápido",
            "Enlace": "[Instalar Olares en Linux con el script](https://www.olares.com/docs/manual/get-started/install-linux-script)"
          }
        ],
        "note": "El README indica `curl -fsSL https://olares.sh | bash -` para Ubuntu 22.04 a 25.04 o Debian 12/13 desde una cuenta con sudo, una imagen ISO para un equipo Intel o AMD x86-64 limpio y una guía de Docker Compose. Para la vía del script enumera al menos 4 núcleos de CPU, 8 GB de RAM disponibles y 150 GB de SSD (la instalación falla en un HDD); la GPU no es obligatoria, pero la documentación dice que la mayoría de las apps de IA la necesitan y que solo se admiten GPU NVIDIA (Turing o posterior). La configuración termina con una URL del asistente y una contraseña de un solo uso; la activación vincula el equipo con tu Olares ID mediante la app LarePass. Olares también vende el hardware Olares One, que tiene su propia reseña."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Olares"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Olares": "1.12.8 (estable)"
          },
          {
            "Atributo": "Última actualización",
            "Olares": "31 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Olares": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "Olares": "Linux (ISO, script, Docker Compose)"
          },
          {
            "Atributo": "Modelos locales",
            "Olares": "llama.cpp, Ollama, SGLang, vLLM"
          },
          {
            "Atributo": "Precio",
            "Olares": "Gratis (el hardware lo pones tú)"
          },
          {
            "Atributo": "Empresa",
            "Olares": "Bytefuture (HK) Limited, Hong Kong (política de privacidad)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Olares",
        "content": [
          "**Olares es un sistema operativo de nube personal: una pila basada en Kubernetes que convierte uno o varios equipos en una plataforma autoalojada con escritorio en el navegador, apps del sistema y una tienda de apps.** Según el README, está pensado para ejecutar agentes de IA y LLM en hardware propio, para particulares y equipos pequeños.",
          "El README nombra Files, Vault, Market, Dashboard y Control Hub como apps del sistema, y enumera VPN privada, proxy inverso, agrupación de GPU con time-slicing, memory-slicing y modos exclusivos, y montajes SMB y NFS en la app Files. Sus casos de uso van de la domótica y el streaming multimedia a los espacios de trabajo de equipos.",
          "En el apartado de IA, la documentación describe Lares, el asistente oficial de Olares, que usa un modelo de chat con soporte de herramientas elegido en Router y actúa mediante herramientas integradas y servidores MCP de apps, dentro de un nivel de acceso que tú seleccionas. El README también menciona OpenClaw como otro agente que puede usar modelos locales en Olares."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar y activar Olares",
        "numberedItems": [
          "**Revisa el equipo:** al menos 4 núcleos, 8 GB de RAM y un SSD de 150 GB, con Ubuntu 22.04 a 25.04 o Debian 12/13. Para un equipo x86-64 limpio la documentación recomienda la imagen ISO.",
          "**Instala la app LarePass** en el móvil; es necesaria para activar Olares.",
          "**Ejecuta el instalador** con una cuenta con `sudo`: `curl -fsSL https://olares.sh | bash -`.",
          "**Introduce dominio y Olares ID,** y anota la URL del asistente y la contraseña de un solo uso.",
          "**Activa:** abre la URL, elige idioma y el nodo de proxy inverso más cercano y escanea el QR con LarePass en la misma red.",
          "**Guarda la frase mnemónica** de tu Olares ID.",
          "**Abre Router,** define como predeterminado un modelo local capaz de usar herramientas y empieza con Lares."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos y configuración local",
        "content": [
          "**Abre Router desde Launchpad, fija un modelo con soporte de herramientas como modelo de chat predeterminado y abre Lares; los modelos locales se ejecutan en apps de motor que instalas desde el Market.**"
        ],
        "columns": [
          "Componente",
          "Lo que dicen las fuentes"
        ],
        "rows": [
          {
            "Componente": "Lares",
            "Lo que dicen las fuentes": "Asistente oficial de Olares; necesita un modelo con soporte de herramientas y el nivel de acceso elegido limita sus acciones (documentación)"
          },
          {
            "Componente": "Router",
            "Lo que dicen las fuentes": "Pasarela de IA que gestiona los modelos y proveedores que usa Lares (documentación)"
          },
          {
            "Componente": "Apps de motor",
            "Lo que dicen las fuentes": "llama.cpp (GGUF), Ollama, SGLang, vLLM, Strata y Basalt, instaladas desde el Market con campos de modelo (documentación)"
          },
          {
            "Componente": "GPU",
            "Lo que dicen las fuentes": "Opcional; solo se admiten GPU NVIDIA de la generación Turing o posterior (documentación)"
          },
          {
            "Componente": "OpenClaw",
            "Lo que dicen las fuentes": "App de agente con una guía de la documentación para usar modelos locales en Olares"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "items": [
          "**Primera tarea.** Pide a Lares: «Check this device's configuration.»",
          "**Chatear y crear.** Ejecuta modelos abiertos para chat, imagen y vídeo en tu hardware.",
          "**Audio.** Transcribe reuniones, traduce grabaciones y genera voz en local.",
          "**Hogar y medios.** Conecta la domótica y transmite tu música y tus vídeos.",
          "**Espacio de equipo.** Da a tu familia o equipo pequeño documentos, automatización y gestión de proyectos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Olares afirma en su política de privacidad que el contenido que guardas en tu dispositivo Olares permanece en él y no se transmite a la empresa ni es accesible para ella.** La activación, el acceso remoto y Olares Space usan servicios que opera Olares."
        ],
        "items": [
          "Según la política, LarePass u Olares Space leen información del sistema desde un endpoint olares-info de tu dispositivo: Olares ID, versión de Olares OS, estado del proxy inverso y de la VPN e identificador de la instancia de activación, para conectividad y compatibilidad.",
          "El acceso remoto usa un nodo de proxy inverso o la VPN de LarePass; la documentación te deja elegir el nodo más cercano durante la activación y omite el paso con IP pública. La política dice que las copias de seguridad almacenadas mediante Olares Space están cifradas y que Olares no accede a su contenido.",
          "La política también dice que Olares no opera herramientas de análisis que recojan comportamiento de navegación ni datos del dispositivo, y que las plataformas publicitarias que usa para marketing pueden recopilar datos cuando llegas desde un anuncio.",
          "Lares puede actuar sobre tu sistema dentro del nivel de acceso que elijas. La documentación aconseja empezar con una petición de solo lectura, revisar cada llamada a herramienta propuesta y ejecutar una sola tarea exigente a la vez cuando un modelo comparte la GPU; un modelo solo de chat no puede operar Olares de forma fiable."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Instalar en un disco duro.** Según la documentación, la instalación en HDD falla.",
          "**Usar una NVIDIA antigua.** Solo se admiten Turing o posteriores; Pascal y Maxwell quedan fuera.",
          "**Activar desde otra red.** El móvil y el equipo con Olares deben estar en la misma red.",
          "**Reintentar sin más un script fallido.** La guía pide ejecutar antes `olares-cli uninstall --all`.",
          "**Usar el instalador genérico en Olares One.** Según la documentación pueden faltar funciones.",
          "**Saltarse la copia del ID.** Sin la frase mnemónica no se puede recuperar el Olares ID."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Olares frente a alternativas",
        "content": [
          "Son herramientas más acotadas que un sistema operativo de nube completo, pero cubren partes del mismo trabajo."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Olares",
            "Elígela si": "Quieres un equipo dedicado como nube autoalojada con apps, archivos e IA local",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[OpenClaw](/es/power-local-llm/openclaw-review)",
            "Elígela si": "Solo quieres un agente personal, que también puede ejecutarse en Olares",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Open WebUI](/es/local-llms/open-webui-review)",
            "Elígela si": "Solo quieres una interfaz de chat para modelos locales",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela si": "Quieres sobre todo chatear con tus documentos",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Olares One](/es/power-local-llm/olares-one-local-ai-review)",
            "Elígela si": "Prefieres un equipo de escritorio listo que incluye Olares OS",
            "Precio": "Hardware"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Olares es gratuito?",
            "a": "El software es de código abierto bajo AGPL-3.0 y se instala gratis. Tú pones el hardware; la GPU es opcional y solo se admiten GPU NVIDIA de la generación Turing o posterior."
          },
          {
            "q": "¿Puedo instalar Olares en Windows o macOS?",
            "a": "Las guías de instalación cubren Linux (imagen ISO, script y Docker Compose), además de NVIDIA DGX Spark y Olares One. La vía del script nombra Ubuntu 22.04 a 25.04 y Debian 12/13; no citan ningún método para Windows ni macOS."
          },
          {
            "q": "¿Necesito un teléfono para configurarlo?",
            "a": "Sí, según la documentación. La activación usa la app LarePass para escanear el código QR de la página del asistente, y un usuario administrador debe estar en la misma red que el equipo Olares durante la activación."
          },
          {
            "q": "¿Es estable Olares?",
            "a": "La última versión estable es la 1.12.8 y el 31 de diciembre de 2026 aún aparecían prelanzamientos de la 1.12.9. Las actualizaciones son frecuentes, así que lee las notas antes de actualizar y prueba primero en un equipo no crítico."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Olares encaja con quien quiere que un equipo Linux dedicado haga de nube autoalojada con apps, archivos y un asistente de IA local, y se maneja con software basado en Kubernetes y una activación desde el teléfono.",
          "Las reservas: es un entorno operativo completo y no una sola app, apunta a Linux y solo admite GPU NVIDIA, el proyecto publica versiones con frecuencia y las declaraciones de privacidad anteriores proceden de la propia Olares."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/beclab/Olares#readme) — funciones, requisitos, comandos de instalación, licencia.",
          "[Documentación](https://www.olares.com/docs/manual/overview) — instalación, Lares, Router, apps de motor.",
          "[Política de privacidad](https://www.olares.com/privacy) — tratamiento de datos, empresa y dirección.",
          "[Releases](https://github.com/beclab/Olares/releases) — versión 1.12.8 y prelanzamientos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Olares One](/es/power-local-llm/olares-one-local-ai-review) — el equipo de escritorio compacto que incluye Olares OS.",
          "[Reseña de OpenClaw](/es/power-local-llm/openclaw-review) — un agente que puede usar modelos locales en Olares.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/olares-review-hero-fr.webp",
    "title": "Olares Review : cloud personnel et IA locale en un clic",
    "seoTitle": "Olares Review : cloud personnel et IA locale en un clic",
    "intro": "Olares est un système d’exploitation de cloud personnel open source, fondé sur Kubernetes, qui tourne sur une machine Linux que vous possédez. Il réunit fichiers, applications et un catalogue d’apps avec une pile d’IA locale : l’assistant Lares, une passerelle de modèles appelée Router et des apps de moteur pour llama.cpp, Ollama, vLLM et SGLang. Cet article couvre l’installation, les modèles locaux, le traitement des données et les alternatives.",
    "metaDescription": "Olares est un cloud personnel gratuit et open source, piloté en langage courant. Installez apps et modèles d'IA locaux depuis son Market sous Linux.",
    "twitterDescription": "Olares Review : apps et modèles d'IA locaux en un clic sur un cloud personnel gratuit pour votre machine Linux. Installation, besoins, erreurs fréquentes.",
    "audience": "Adeptes du home lab et petites équipes qui peuvent dédier une machine Linux à un cloud auto-hébergé avec IA locale et acceptent une étape d’activation depuis le téléphone.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "olares review",
    "targetKeywords": [
      "test olares",
      "olares os",
      "olares ia locale",
      "olares lares",
      "os de cloud personnel auto-hébergé"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Olares transforme une machine Linux que vous possédez en cloud personnel où, selon le projet, les apps et modèles d'IA open source s'installent en un clic depuis Olares Market.** Il est gratuit (AGPL-3.0), intègre l'assistant Lares que vous pilotez en langage courant et demande au moins 4 cœurs, 8 Go de RAM et un SSD de 150 Go pour l'installation par script.",
    "quickAnswerTop": {
      "fr": {
        "question": "Olares exécute-t-il des modèles d’IA locaux ?",
        "answer": "Oui, et selon le projet ils s'installent en un clic depuis Olares Market. Le Market d’Olares propose des apps de moteur pour llama.cpp, Ollama, SGLang, vLLM, Strata et Basalt, l’app Router gère les modèles et les fournisseurs, et l’assistant Lares utilise un modèle compatible avec les outils choisi dans Router.",
        "bullets": [
          "Gratuit et open source (AGPL-3.0) ; le matériel est à votre charge et le GPU est facultatif (NVIDIA Turing ou plus récent uniquement).",
          "Installation sous Ubuntu 22.04 à 25.04 ou Debian 12/13 avec un script d’une ligne, une image ISO ou Docker Compose ; l’activation exige l’app LarePass et un Olares ID.",
          "La dernière version stable est la 1.12.8 du 16 novembre 2026 ; le 31 décembre 2026, des préversions de la 1.12.9 paraissaient encore."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Olares",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is"
      },
      {
        "label": "Installer et activer Olares",
        "anchor": "setup"
      },
      {
        "label": "Modèles et installation locale",
        "anchor": "local-setup"
      },
      {
        "label": "Exemples d'utilisation",
        "anchor": "usage"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "label": "Lectures associées",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Olares est un système de cloud personnel auto-hébergé sur Kubernetes qui associe fichiers, apps et catalogue d’apps à une pile d’IA locale pour agents et LLM sur votre propre matériel."
          },
          {
            "type": "plain-terms",
            "text": "Vous dédiez une machine Linux, lancez l’installateur, l’activez avec l’app LarePass sur votre téléphone, puis installez apps et modèles locaux depuis un bureau dans le navigateur."
          }
        ],
        "items": [
          "Installation : image ISO pour une machine x86-64 vierge, script d’une ligne sous Ubuntu ou Debian, ou Docker Compose ; la voie par script demande 4 cœurs, 8 Go de RAM et un SSD de 150 Go (un disque dur échoue).",
          "IA locale : assistant Lares, passerelle Router et apps de moteur (llama.cpp, Ollama, SGLang, vLLM, Strata, Basalt) du Market ; le GPU est facultatif et doit être NVIDIA.",
          "Au-delà de l’IA : apps système Files, Vault, Market, Dashboard et Control Hub, plus VPN privé et proxy inverse pour l’accès à distance.",
          "L’activation exige l’app LarePass sur un téléphone et un Olares ID ; la documentation décrit aussi le choix d’un nœud de proxy inverse.",
          "La dernière version stable est la 1.12.8 du 16 novembre 2026 ; le dépôt a encore reçu des commits le 31 décembre 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Article fondé sur le dépôt, la documentation et la politique de confidentialité ; Olares n'a pas été essayé en pratique."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Olares",
        "content": [
          "**Installez Olares sur une machine Linux dédiée avec l’image ISO, le script d’une ligne ou Docker Compose, puis activez-le avec l’app LarePass et un Olares ID.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[olares.com](https://www.olares.com)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation d’Olares](https://www.olares.com/docs/manual/overview)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Olares sur GitHub](https://github.com/beclab/Olares)"
          },
          {
            "Élément": "Releases",
            "Lien": "[Releases d’Olares](https://github.com/beclab/Olares/releases)"
          },
          {
            "Élément": "Démarrage rapide",
            "Lien": "[Installer Olares sous Linux avec le script](https://www.olares.com/docs/manual/get-started/install-linux-script)"
          }
        ],
        "note": "Le README donne `curl -fsSL https://olares.sh | bash -` pour Ubuntu 22.04 à 25.04 ou Debian 12/13 depuis un compte avec sudo, une image ISO pour une machine Intel ou AMD x86-64 vierge et un guide Docker Compose. Pour la voie par script, il indique au moins 4 cœurs de CPU, 8 Go de RAM disponibles et 150 Go de SSD (l’installation échoue sur un disque dur) ; un GPU n’est pas obligatoire, mais la documentation précise que la plupart des apps d’IA en demandent un et que seuls les GPU NVIDIA (Turing ou plus récent) sont pris en charge. La configuration se termine par une URL d’assistant et un mot de passe à usage unique ; l’activation relie la machine à votre Olares ID via l’app LarePass. Olares vend aussi le matériel Olares One, couvert par un test distinct."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Olares"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Olares": "1.12.8 (stable)"
          },
          {
            "Critère": "Dernière mise à jour",
            "Olares": "31 décembre 2026"
          },
          {
            "Critère": "Licence",
            "Olares": "AGPL-3.0"
          },
          {
            "Critère": "Plateforme",
            "Olares": "Linux (ISO, script, Docker Compose)"
          },
          {
            "Critère": "Modèles locaux",
            "Olares": "llama.cpp, Ollama, SGLang, vLLM"
          },
          {
            "Critère": "Prix",
            "Olares": "Gratuit (matériel à votre charge)"
          },
          {
            "Critère": "Société",
            "Olares": "Bytefuture (HK) Limited, Hong Kong (politique de confidentialité)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Olares",
        "content": [
          "**Olares est un système d’exploitation de cloud personnel : une pile fondée sur Kubernetes qui transforme une ou plusieurs machines en plateforme auto-hébergée avec bureau dans le navigateur, apps système et catalogue d’apps.** Selon le README, il est conçu pour exécuter des agents d’IA et des LLM sur du matériel que vous possédez, pour des particuliers et de petites équipes.",
          "Le README cite Files, Vault, Market, Dashboard et Control Hub comme apps système, et énumère VPN privé, proxy inverse, mutualisation des GPU avec time-slicing, memory-slicing et modes exclusifs, ainsi que des montages SMB et NFS dans l’app Files. Ses cas d’usage vont de la domotique et du streaming multimédia aux espaces de travail d’équipe.",
          "Côté IA, la documentation décrit Lares, l’assistant officiel d’Olares, qui utilise un modèle de chat compatible avec les outils choisi dans Router et agit via des outils intégrés et des serveurs MCP d’apps, dans un niveau d’accès que vous sélectionnez. Le README nomme aussi OpenClaw comme autre agent pouvant utiliser des modèles locaux sur Olares."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Installer et activer Olares",
        "numberedItems": [
          "**Vérifiez la machine :** au moins 4 cœurs, 8 Go de RAM et un SSD de 150 Go, sous Ubuntu 22.04 à 25.04 ou Debian 12/13. Pour une machine x86-64 vierge, la documentation recommande l'image ISO.",
          "**Installez l'app LarePass** sur votre téléphone ; elle est requise pour l'activation.",
          "**Lancez l'installateur** depuis un compte avec `sudo` : `curl -fsSL https://olares.sh | bash -`.",
          "**Saisissez domaine et Olares ID,** puis notez l'URL de l'assistant et le mot de passe à usage unique.",
          "**Activez :** ouvrez l'URL, choisissez la langue et le nœud de reverse proxy le plus proche, puis scannez le QR code avec LarePass sur le même réseau.",
          "**Sauvegardez la phrase mnémonique** de votre Olares ID.",
          "**Ouvrez Router,** définissez un modèle local capable d'outils par défaut et lancez Lares."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modèles et installation locale",
        "content": [
          "**Ouvrez Router depuis Launchpad, définissez un modèle compatible avec les outils comme modèle de chat par défaut et ouvrez Lares ; les modèles locaux tournent dans des apps de moteur que vous installez depuis le Market.**"
        ],
        "columns": [
          "Composant",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Composant": "Lares",
            "Ce que disent les sources": "Assistant officiel d’Olares ; exige un modèle compatible avec les outils, et le niveau d’accès choisi limite ses actions (documentation)"
          },
          {
            "Composant": "Router",
            "Ce que disent les sources": "Passerelle d’IA qui gère les modèles et fournisseurs utilisés par Lares (documentation)"
          },
          {
            "Composant": "Apps de moteur",
            "Ce que disent les sources": "llama.cpp (GGUF), Ollama, SGLang, vLLM, Strata et Basalt, installées depuis le Market avec des champs de modèle (documentation)"
          },
          {
            "Composant": "GPU",
            "Ce que disent les sources": "Facultatif ; seuls les GPU NVIDIA de génération Turing ou plus récente sont pris en charge (documentation)"
          },
          {
            "Composant": "OpenClaw",
            "Ce que disent les sources": "App d’agent avec un guide de la documentation pour les modèles locaux sur Olares"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d'utilisation",
        "items": [
          "**Première tâche.** Demandez à Lares : « Check this device's configuration. »",
          "**Discuter et créer.** Faites tourner des modèles ouverts pour le chat, l'image et la vidéo sur votre matériel.",
          "**Audio.** Transcrivez des réunions, traduisez des enregistrements et générez de la parole en local.",
          "**Maison et médias.** Reliez la domotique et diffusez votre musique et vos vidéos.",
          "**Espace d'équipe.** Proposez à la famille ou à une petite équipe documents, automatisation et gestion de projet."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Olares affirme dans sa politique de confidentialité que le contenu stocké sur votre appareil Olares y reste et n’est ni transmis à la société ni accessible par elle.** L’activation, l’accès à distance et Olares Space reposent sur des services qu’Olares exploite."
        ],
        "items": [
          "D’après la politique, LarePass ou Olares Space lisent des informations système depuis un point d’accès olares-info de votre appareil : Olares ID, version d’Olares OS, état du proxy inverse et du VPN et identifiant d’instance d’activation, pour la connectivité et la compatibilité.",
          "L’accès à distance passe par un nœud de proxy inverse ou le VPN LarePass ; la documentation vous laisse choisir le nœud le plus proche à l’activation et saute l’étape avec une IP publique. La politique indique que les sauvegardes stockées via Olares Space sont chiffrées et qu’Olares n’en consulte pas le contenu.",
          "La politique précise aussi qu’Olares n’exploite pas d’outils d’analyse collectant le comportement de navigation ou des informations sur l’appareil, et que les plateformes publicitaires utilisées pour le marketing peuvent collecter des données quand vous arrivez depuis une annonce.",
          "Lares peut agir sur votre système dans le niveau d’accès choisi. La documentation conseille de commencer par une demande en lecture seule, de relire chaque appel d’outil proposé et de ne lancer qu’une tâche exigeante à la fois quand un modèle partage le GPU ; un modèle uniquement conversationnel ne peut pas piloter Olares de façon fiable."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Installer sur un disque dur.** Selon la documentation, l'installation sur HDD échoue.",
          "**Utiliser une ancienne carte NVIDIA.** Seules Turing et plus récentes sont prises en charge ; Pascal et Maxwell sont exclues.",
          "**Activer depuis un autre réseau.** Téléphone et machine Olares doivent être sur le même réseau.",
          "**Relancer tel quel un script qui a échoué.** Le guide demande d'abord `olares-cli uninstall --all`.",
          "**Utiliser l'installateur générique sur Olares One.** Selon la documentation, certaines fonctions peuvent alors manquer.",
          "**Omettre la sauvegarde de l'ID.** Sans la phrase mnémonique, l'Olares ID ne peut pas être récupéré."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Olares face aux alternatives",
        "content": [
          "Ces outils sont plus ciblés qu’un système de cloud complet, mais couvrent une partie du même travail."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Olares",
            "À choisir si": "Vous voulez une machine dédiée en cloud auto-hébergé avec apps, fichiers et IA locale",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[OpenClaw](/fr/power-local-llm/openclaw-review)",
            "À choisir si": "Vous ne voulez qu’un agent personnel, qui peut aussi tourner sur Olares",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Open WebUI](/fr/local-llms/open-webui-review)",
            "À choisir si": "Vous ne voulez qu’une interface de chat pour modèles locaux",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "Vous voulez surtout discuter avec vos documents",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Olares One](/fr/power-local-llm/olares-one-local-ai-review)",
            "À choisir si": "Vous préférez un ordinateur de bureau prêt à l’emploi livré avec Olares OS",
            "Prix": "Matériel"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Olares est-il gratuit ?",
            "a": "Le logiciel est open source sous AGPL-3.0 et gratuit à installer. Le matériel est à votre charge ; le GPU est facultatif et seuls les GPU NVIDIA de génération Turing ou plus récente sont pris en charge."
          },
          {
            "q": "Puis-je installer Olares sous Windows ou macOS ?",
            "a": "Les guides d’installation couvrent Linux (image ISO, script et Docker Compose), ainsi que NVIDIA DGX Spark et Olares One. La voie par script cite Ubuntu 22.04 à 25.04 et Debian 12/13 ; ils ne citent aucune méthode pour Windows ou macOS."
          },
          {
            "q": "Faut-il un téléphone pour la configuration ?",
            "a": "Oui, selon la documentation. L’activation utilise l’app LarePass pour scanner le code QR de la page de l’assistant, et un utilisateur administrateur doit être sur le même réseau que la machine Olares pendant l’activation."
          },
          {
            "q": "Olares est-il stable ?",
            "a": "La dernière version stable est la 1.12.8, et des préversions de la 1.12.9 paraissaient encore le 31 décembre 2026. Les mises à jour sont fréquentes : lisez les notes avant de mettre à niveau et testez d’abord sur une machine non critique."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Olares convient à ceux qui veulent qu’une machine Linux dédiée serve de cloud auto-hébergé avec apps, fichiers et assistant d’IA local, et qui sont à l’aise avec un logiciel fondé sur Kubernetes et une activation par téléphone.",
          "Les réserves : c’est un environnement complet plutôt qu’une seule app, il cible Linux et ne prend en charge que les GPU NVIDIA, le projet publie souvent, et les déclarations de confidentialité ci-dessus viennent d’Olares lui-même."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/beclab/Olares#readme) — fonctionnalités, prérequis, commandes d’installation, licence.",
          "[Documentation](https://www.olares.com/docs/manual/overview) — installation, Lares, Router, apps de moteur.",
          "[Politique de confidentialité](https://www.olares.com/privacy) — traitement des données, société et adresse.",
          "[Releases](https://github.com/beclab/Olares/releases) — version 1.12.8 et préversions."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Olares One Review](/fr/power-local-llm/olares-one-local-ai-review) — l’ordinateur de bureau compact livré avec Olares OS.",
          "[OpenClaw Review](/fr/power-local-llm/openclaw-review) — un agent qui peut utiliser des modèles locaux sur Olares.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/olares-review-hero-ja.webp",
    "title": "Olaresレビュー：ワンクリックでローカルAIを導入",
    "seoTitle": "Olaresレビュー：ワンクリックでローカルAIを導入",
    "intro": "Olaresは、自分のLinuxマシンで動かすKubernetesベースのオープンソース個人クラウドOSです。ファイル、アプリ、アプリマーケットに加え、アシスタントのLares、モデルゲートウェイのRouter、llama.cpp・Ollama・vLLM・SGLang用のエンジンアプリというローカルAIの仕組みをまとめています。このレビューでは導入、ローカルモデル、データの扱い、代替ツールを解説します。",
    "metaDescription": "Olaresは日常の言葉で操作できる無料のオープンソース個人クラウドOS。自分のLinuxマシンに、マーケットからローカルAIアプリとモデルを導入できます。",
    "twitterDescription": "Olaresレビュー：無料の個人クラウドOSで、ローカルAIアプリとモデルをワンクリック導入。手順、要件、よくある失敗を解説。",
    "audience": "Linuxマシン1台をローカルAI付きのセルフホスト型クラウド専用にでき、スマートフォンでの有効化手順を受け入れられるホームラボ愛好家や小規模チーム。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "olares review",
    "targetKeywords": [
      "olares レビュー",
      "olares os",
      "olares ローカルai",
      "olares lares",
      "セルフホスト 個人クラウド os"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Olaresは自分のLinuxマシンを個人クラウドにし、プロジェクトによればオープンソースのAIアプリやモデルをOlaresマーケットからワンクリックで導入できます。** 無料（AGPL-3.0）で、日常の言葉で操作する助手Laresを備え、スクリプト導入には4コア以上、RAM 8GB、150GBのSSDが必要です。",
    "quickAnswerTop": {
      "ja": {
        "question": "OlaresはローカルAIモデルを動かせますか？",
        "answer": "はい。プロジェクトによれば、Olaresマーケットからワンクリックで導入できます。 Olaresマーケットにはllama.cpp、Ollama、SGLang、vLLM、Strata、Basaltのエンジンアプリがあり、Routerアプリがモデルとプロバイダーを管理し、アシスタントのLaresはRouterで選んだツール対応モデルを使います。",
        "bullets": [
          "無料のオープンソース（AGPL-3.0）です。ハードウェアは自分で用意し、GPUは任意です（NVIDIAのTuring世代以降のみ対応）。",
          "Ubuntu 22.04〜25.04またはDebian 12/13に1行のスクリプト、ISOイメージ、Docker Composeのいずれかで導入し、有効化にはLarePassアプリとOlares IDが必要です。",
          "最新の安定版は2026年11月16日の1.12.8で、2026年12月31日にも1.12.9のプレリリースが公開されていました。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Olaresの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is"
      },
      {
        "label": "Olaresの導入とアクティベーション",
        "anchor": "setup"
      },
      {
        "label": "モデルとローカル設定",
        "anchor": "local-setup"
      },
      {
        "label": "使い方の例",
        "anchor": "usage"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "代替候補",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "結論",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "OlaresはKubernetes上で動くセルフホスト型の個人クラウドOSで、ファイル、アプリ、アプリマーケットに、手元のハードウェアでエージェントやLLMを動かすローカルAIの仕組みを組み合わせます。"
          },
          {
            "type": "plain-terms",
            "text": "Linuxマシンを1台用意してインストーラーを実行し、スマートフォンのLarePassアプリで有効化したら、ブラウザのデスクトップからアプリやローカルモデルを導入します。"
          }
        ],
        "items": [
          "導入：新規のx86-64マシン向けのISOイメージ、UbuntuやDebian向けの1行スクリプト、Docker Composeがあり、スクリプト導入は4コア、8GB RAM、150GBのSSDが必要です（HDDでは失敗します）。",
          "ローカルAI：アシスタントのLares、ゲートウェイのRouter、マーケットのエンジンアプリ（llama.cpp、Ollama、SGLang、vLLM、Strata、Basalt）。GPUは任意で、NVIDIA製に限ります。",
          "AI以外：Files、Vault、Market、Dashboard、Control Hubといったシステムアプリと、リモートアクセス用のプライベートVPNやリバースプロキシ。",
          "有効化にはスマートフォンのLarePassアプリとOlares IDが必要で、ドキュメントにはリバースプロキシノードの選択手順もあります。",
          "最新の安定版は2026年11月16日の1.12.8で、リポジトリには2026年12月31日にもコミットがありました。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本記事はリポジトリ、ドキュメント、プライバシーポリシーに基づくもので、実機テストはしていません。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Olaresの入手",
        "content": [
          "**専用のLinuxマシンにISOイメージ、1行スクリプト、Docker ComposeのいずれかでOlaresを導入し、LarePassアプリとOlares IDで有効化します。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[olares.com](https://www.olares.com)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Olaresのドキュメント](https://www.olares.com/docs/manual/overview)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのOlares](https://github.com/beclab/Olares)"
          },
          {
            "項目": "リリース",
            "リンク": "[Olaresのリリース](https://github.com/beclab/Olares/releases)"
          },
          {
            "項目": "クイックスタート",
            "リンク": "[スクリプトでLinuxにOlaresを導入する](https://www.olares.com/docs/manual/get-started/install-linux-script)"
          }
        ],
        "note": "READMEは、sudo権限のあるアカウントでUbuntu 22.04〜25.04またはDebian 12/13に使う`curl -fsSL https://olares.sh | bash -`、新規のIntelまたはAMD x86-64マシン向けのISOイメージ、Docker Composeのガイドを挙げています。スクリプト導入には4コア以上のCPU、8GB以上の空きRAM、150GBのSSDが必要とされ（HDDでは導入に失敗します）、GPUは必須ではありませんが、ドキュメントによればAIアプリの多くはGPUを必要とし、対応するのはNVIDIA製GPU（Turing世代以降）だけです。セットアップの最後にウィザードのURLとワンタイムパスワードが表示され、有効化ではLarePassアプリを通じてマシンとOlares IDを結び付けます。OlaresはハードウェアのOlares Oneも販売しており、そちらは別のレビューで扱っています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Olares"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Olares": "1.12.8（安定版）"
          },
          {
            "項目": "最終更新",
            "Olares": "2026年12月31日"
          },
          {
            "項目": "ライセンス",
            "Olares": "AGPL-3.0"
          },
          {
            "項目": "対応環境",
            "Olares": "Linux（ISO、スクリプト、Docker Compose）"
          },
          {
            "項目": "ローカルモデル",
            "Olares": "llama.cpp、Ollama、SGLang、vLLM"
          },
          {
            "項目": "料金",
            "Olares": "無料（ハードウェアは自前）"
          },
          {
            "項目": "運営会社",
            "Olares": "Bytefuture (HK) Limited（香港、プライバシーポリシーより）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Olaresでできること",
        "content": [
          "**Olaresは個人クラウドのOSです。Kubernetesベースの仕組みで、1台以上のマシンを、ブラウザのデスクトップ、システムアプリ、アプリマーケットを備えたセルフホスト型の基盤に変えます。** READMEによれば、個人や小規模チームが自分のハードウェアでAIエージェントやLLMを動かすために作られています。",
          "READMEはFiles、Vault、Market、Dashboard、Control Hubをシステムアプリとして挙げ、プライベートVPN、リバースプロキシ、タイムスライスやメモリスライス、排他モードを備えたGPUのプール化、FilesアプリでのSMB・NFSマウントも記載しています。用途はホームオートメーションやメディア配信からチームのワークスペースまで幅広いです。",
          "AI面では、ドキュメントが公式アシスタントのLaresを説明しています。LaresはRouterで選んだツール対応のチャットモデルを使い、内蔵ツールとアプリのMCPサーバーを通じて、自分が選んだアクセスレベルの範囲で動きます。READMEは、Olares上でローカルモデルを使えるもう一つのエージェントとしてOpenClawも挙げています。有効化の際のシステム言語には日本語も選べ、ドキュメントは英語、簡体字中国語、ドイツ語、スペイン語、イタリア語、フランス語、日本語に対応するとしています。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Olaresの導入とアクティベーション",
        "numberedItems": [
          "**マシンを確認：**4コア以上、RAM 8GB、150GBのSSD。OSはUbuntu 22.04〜25.04かDebian 12/13。まっさらなx86-64機にはISOイメージが推奨されています。",
          "**スマートフォンにLarePass**アプリを入れます。アクティベーションに必須です。",
          "**`sudo`権限のあるアカウントで**インストーラーを実行します：`curl -fsSL https://olares.sh | bash -`。",
          "**ドメインとOlares IDを入力し、**表示されるウィザードURLと使い捨てパスワードを控えます。",
          "**アクティベート：**URLを開き、言語と最寄りのリバースプロキシを選び、同じネットワーク上のLarePassでQRコードを読み取ります。",
          "**Olares IDのニーモニックフレーズ**をバックアップします。",
          "**Routerを開き、**ツール対応のローカルモデルを既定にしてLaresと会話を始めます。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "モデルとローカル設定",
        "content": [
          "**LaunchpadからRouterを開き、ツール対応モデルを既定のチャットモデルに設定してLaresを開きます。ローカルモデルはMarketから導入するエンジンアプリで動きます。**"
        ],
        "columns": [
          "コンポーネント",
          "資料の記載"
        ],
        "rows": [
          {
            "コンポーネント": "Lares",
            "資料の記載": "Olares公式のアシスタント。ツール対応モデルが必要で、選んだアクセスレベルが操作を制限（ドキュメント）"
          },
          {
            "コンポーネント": "Router",
            "資料の記載": "Laresが使うモデルとプロバイダーを管理するAIゲートウェイ（ドキュメント）"
          },
          {
            "コンポーネント": "エンジンアプリ",
            "資料の記載": "llama.cpp（GGUF）、Ollama、SGLang、vLLM、Strata、Basaltをモデル項目付きでMarketから導入（ドキュメント）"
          },
          {
            "コンポーネント": "GPU",
            "資料の記載": "任意。対応するのはTuring世代以降のNVIDIA製GPUのみ（ドキュメント）"
          },
          {
            "コンポーネント": "OpenClaw",
            "資料の記載": "Olares上でローカルモデルを使うためのドキュメントのガイドがあるエージェントアプリ"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使い方の例",
        "items": [
          "**最初の依頼。** Laresに「Check this device's configuration.」と頼みます。",
          "**会話と生成。** 自分のハードでオープンモデルを使い、チャット、画像、動画を扱います。",
          "**音声。** 会議の文字起こし、録音の翻訳、音声合成をローカルで行います。",
          "**家とメディア。** ホームオートメーションを接続し、自分の音楽や動画を配信します。",
          "**チーム用途。** 家族や小さなチームに文書、自動化、プロジェクト管理の場を用意します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**Olaresはプライバシーポリシーで、Olaresデバイスに保存したコンテンツはそのデバイスに残り、同社へ送信されることも同社がアクセスすることもないと述べています。** 有効化、リモートアクセス、Olares SpaceにはOlaresが運用するサービスが関わります。"
        ],
        "items": [
          "ポリシーによれば、LarePassやOlares Spaceはデバイス上のolares-infoエンドポイントからシステム情報（Olares ID、Olares OSのバージョン、リバースプロキシとVPNの状態、有効化インスタンスの識別子）を読み取り、接続性と互換性のために使います。",
          "リモートアクセスはリバースプロキシノードまたはLarePass VPNを使います。ドキュメントでは有効化時に最寄りのノードを選べ、パブリックIPの場合はこの手順が省かれます。ポリシーは、Olares Spaceに保存したバックアップは暗号化され、Olaresは内容にアクセスしないと述べています。",
          "ポリシーはさらに、Olaresは閲覧行動やデバイス情報を収集する分析ツールを運用しておらず、マーケティングに使う広告プラットフォームは広告経由で訪れた際にデータを収集する場合があると述べています。",
          "Laresは選んだアクセスレベルの範囲でシステムを操作できます。ドキュメントは、まず読み取り専用の依頼から始め、提案された各ツール呼び出しを確認し、モデルがGPUを共有するときは負荷の高い作業を一度に1つにするよう勧めています。チャット専用モデルではOlaresを確実に操作できません。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**HDDへの導入。** ドキュメントによればHDDではインストールに失敗します。",
          "**古いNVIDIA製GPUを使う。** 対応はTuring以降で、PascalやMaxwellは対象外です。",
          "**別のネットワークからアクティベート。** スマートフォンと本体は同じネットワークに置きます。",
          "**失敗したスクリプトをそのまま再実行。** ガイドでは先に`olares-cli uninstall --all`を実行します。",
          "**Olares Oneに汎用インストーラーを使う。** ドキュメントによると一部機能が使えない場合があります。",
          "**IDのバックアップを省く。** ニーモニックフレーズがないとOlares IDを復元できません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Olaresと代替ツールの比較",
        "content": [
          "いずれもクラウドOS全体より守備範囲が狭い道具ですが、同じ仕事の一部を担えます。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Olares",
            "向いている場合": "専用マシン1台を、アプリ、ファイル、ローカルAI付きのセルフホスト型クラウドにしたいとき",
            "料金": "無料"
          },
          {
            "ツール": "[OpenClaw](/ja/power-local-llm/openclaw-review)",
            "向いている場合": "個人用エージェントだけが欲しいとき（Olares上でも動かせます）",
            "料金": "無料"
          },
          {
            "ツール": "[Open WebUI](/ja/local-llms/open-webui-review)",
            "向いている場合": "ローカルモデル用のチャット画面だけが欲しいとき",
            "料金": "無料"
          },
          {
            "ツール": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "向いている場合": "主に自分の文書とチャットしたいとき",
            "料金": "無料"
          },
          {
            "ツール": "[Olares One](/ja/power-local-llm/olares-one-local-ai-review)",
            "向いている場合": "Olares OS入りの完成品デスクトップが良いとき",
            "料金": "ハードウェア"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Olaresは無料ですか？",
            "a": "ソフトウェアはAGPL-3.0のオープンソースで、導入は無料です。ハードウェアは自分で用意し、GPUは任意で、対応するのはTuring世代以降のNVIDIA製GPUだけです。"
          },
          {
            "q": "WindowsやmacOSにOlaresを導入できますか？",
            "a": "導入ガイドが扱うのはLinux（ISOイメージ、スクリプト、Docker Compose）、NVIDIA DGX Spark、Olares Oneです。スクリプト導入ではUbuntu 22.04〜25.04とDebian 12/13が挙げられており、WindowsやmacOS向けの方法は記載されていません。"
          },
          {
            "q": "セットアップにスマートフォンは必要ですか？",
            "a": "ドキュメントによれば必要です。有効化ではLarePassアプリでウィザード画面のQRコードを読み取り、管理者ユーザーは有効化の間、Olaresマシンと同じネットワークにいる必要があります。"
          },
          {
            "q": "Olaresは安定していますか？",
            "a": "最新の安定版は1.12.8で、2026年12月31日にも1.12.9のプレリリースが出ていました。更新が頻繁なので、アップグレード前に更新ノートを読み、まず重要でないマシンで試してください。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Olaresは、Linuxマシン1台をアプリ、ファイル、ローカルAIアシスタント付きのセルフホスト型クラウドにしたい人で、Kubernetesベースのソフトウェアとスマートフォンでの有効化に抵抗がない人に向いています。",
          "注意点：単一のアプリではなく環境全体であること、対象がLinuxで、対応GPUはNVIDIA製のみであること、リリースが頻繁であること、上記のプライバシーに関する記述はOlares自身によるものであることです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README（日本語）](https://github.com/beclab/Olares/blob/main/README_JP.md) — 機能、要件、導入コマンド、ライセンス。",
          "[ドキュメント](https://www.olares.com/docs/manual/overview) — 導入、Lares、Router、エンジンアプリ。",
          "[プライバシーポリシー](https://www.olares.com/privacy) — データの扱い、会社と所在地。",
          "[リリース](https://github.com/beclab/Olares/releases) — バージョン1.12.8とプレリリース。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Olares Oneレビュー](/ja/power-local-llm/olares-one-local-ai-review) — Olares OSを搭載したコンパクトなデスクトップ。",
          "[OpenClawレビュー](/ja/power-local-llm/openclaw-review) — Olares上でローカルモデルを使えるエージェント。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/olares-review-hero-zh.webp",
    "title": "Olares 评测：一键安装本地 AI 的个人云系统",
    "seoTitle": "Olares 评测：一键安装本地 AI 的个人云系统",
    "intro": "Olares 是基于 Kubernetes 的开源个人云操作系统，运行在你自己的 Linux 机器上。它把文件、应用和应用市场与一套本地 AI 组件结合在一起：助手 Lares、名为 Router 的模型网关，以及面向 llama.cpp、Ollama、vLLM 和 SGLang 的引擎应用。本评测涵盖安装、本地模型、数据处理和同类工具。",
    "metaDescription": "Olares 是可用日常语言操作的免费开源个人云操作系统。在自己的 Linux 机器上，从应用市场安装本地 AI 应用和模型。",
    "twitterDescription": "Olares 评测：在自有 Linux 机器上的免费个人云系统里一键安装本地 AI 应用和模型。含安装步骤、要求与常见错误。",
    "audience": "能把一台 Linux 机器专门用作带本地 AI 的自托管云，并能接受用手机完成激活的家庭实验室爱好者和小型团队。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "olares review",
    "targetKeywords": [
      "olares 评测",
      "olares os",
      "olares 本地 ai",
      "olares lares",
      "自托管个人云操作系统"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Olares 把你自己的 Linux 机器变成个人云，据项目介绍，开源 AI 应用和模型可从 Olares 市场一键安装。** 它免费（AGPL-3.0），带有可用日常语言操作的 Lares 助手；脚本安装至少需要 4 核 CPU、8 GB 内存和 150 GB SSD。",
    "quickAnswerTop": {
      "zh": {
        "question": "Olares 能运行本地 AI 模型吗？",
        "answer": "可以，据项目介绍，可从 Olares 市场一键安装。 Olares 市场提供 llama.cpp、Ollama、SGLang、vLLM、Strata 和 Basalt 的引擎应用，Router 应用管理模型和提供商，助手 Lares 使用在 Router 中选定的支持工具调用的模型。",
        "bullets": [
          "免费开源（AGPL-3.0）；硬件自备，GPU 可选（仅支持 NVIDIA Turing 及更新架构）。",
          "可在 Ubuntu 22.04 至 25.04 或 Debian 12/13 上用一行脚本、ISO 镜像或 Docker Compose 安装；激活需要 LarePass 应用和 Olares ID。",
          "最新稳定版是 2026 年 11 月 16 日发布的 1.12.8；2026 年 12 月 31 日仍有 1.12.9 预发布版本发布。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Olares",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is"
      },
      {
        "label": "安装并激活 Olares",
        "anchor": "setup"
      },
      {
        "label": "模型与本地设置",
        "anchor": "local-setup"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
      },
      {
        "label": "隐私与局限",
        "anchor": "privacy"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "同类工具",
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
        "id": "key-takeaways",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Olares 是运行在 Kubernetes 上的自托管个人云操作系统，把文件、应用和应用市场与可在自有硬件上运行智能体和 LLM 的本地 AI 组件结合在一起。"
          },
          {
            "type": "plain-terms",
            "text": "你准备一台 Linux 机器，运行安装程序，用手机上的 LarePass 应用激活，然后在浏览器桌面里安装应用和本地模型。"
          }
        ],
        "items": [
          "安装：全新 x86-64 机器可用 ISO 镜像，Ubuntu 或 Debian 可用一行脚本，也可用 Docker Compose；脚本方式需要 4 核、8 GB 内存和 150 GB 固态硬盘（机械硬盘会失败）。",
          "本地 AI：助手 Lares、Router 网关，以及市场中的引擎应用（llama.cpp、Ollama、SGLang、vLLM、Strata、Basalt）；GPU 可选，且必须是 NVIDIA。",
          "AI 之外：Files、Vault、Market、Dashboard 和 Control Hub 等系统应用，以及用于远程访问的私有 VPN 和反向代理。",
          "激活需要手机上的 LarePass 应用和 Olares ID；文档还介绍了反向代理节点的选择。",
          "最新稳定版是 2026 年 11 月 16 日的 1.12.8；仓库在 2026 年 12 月 31 日仍有提交。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "本文基于代码仓库、文档和隐私政策，未对 Olares 做实测。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Olares",
        "content": [
          "**在专用 Linux 机器上用 ISO 镜像、一行脚本或 Docker Compose 安装 Olares，再用 LarePass 应用和 Olares ID 激活。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[olares.com](https://www.olares.com)"
          },
          {
            "项目": "文档",
            "链接": "[Olares 文档](https://www.olares.com/docs/zh/manual/overview)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Olares](https://github.com/beclab/Olares)"
          },
          {
            "项目": "发布页",
            "链接": "[Olares 发布页](https://github.com/beclab/Olares/releases)"
          },
          {
            "项目": "快速入门",
            "链接": "[用脚本在 Linux 上安装 Olares](https://www.olares.com/docs/zh/manual/get-started/install-linux-script)"
          }
        ],
        "note": "README 给出了在 Ubuntu 22.04 至 25.04 或 Debian 12/13 上用具有 sudo 权限的账户运行的 `curl -fsSL https://olares.sh | bash -`、面向全新 Intel 或 AMD x86-64 机器的 ISO 镜像，以及 Docker Compose 指南。脚本方式要求至少 4 个 CPU 核心、8 GB 可用内存和 150 GB 固态硬盘（机械硬盘上安装会失败）；GPU 不是必需的，但文档称大多数 AI 应用需要 GPU，且只支持 NVIDIA GPU（Turing 及更新架构）。安装结束时会给出向导 URL 和一次性密码，激活通过 LarePass 应用把机器与你的 Olares ID 关联。Olares 还销售 Olares One 硬件，另有单独的评测。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Olares"
        ],
        "rows": [
          {
            "项目": "版本",
            "Olares": "1.12.8（稳定版）"
          },
          {
            "项目": "最后更新",
            "Olares": "2026年12月31日"
          },
          {
            "项目": "许可证",
            "Olares": "AGPL-3.0"
          },
          {
            "项目": "平台",
            "Olares": "Linux（ISO、脚本、Docker Compose）"
          },
          {
            "项目": "本地模型",
            "Olares": "llama.cpp、Ollama、SGLang、vLLM"
          },
          {
            "项目": "价格",
            "Olares": "免费（硬件自备）"
          },
          {
            "项目": "公司",
            "Olares": "Bytefuture (HK) Limited，香港（隐私政策）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Olares 能做什么",
        "content": [
          "**Olares 是一个个人云操作系统：基于 Kubernetes 的软件栈，把一台或多台机器变成带浏览器桌面、系统应用和应用市场的自托管平台。** 据 README，它面向个人和小型团队，用来在自有硬件上运行 AI 智能体和 LLM。",
          "README 把 Files、Vault、Market、Dashboard 和 Control Hub 列为系统应用，并列出私有 VPN、反向代理、支持时间切片、显存切片和独占模式的 GPU 池化，以及 Files 应用中的 SMB 和 NFS 挂载。它的使用场景从家庭自动化和媒体串流到团队工作区。",
          "在 AI 方面，文档介绍了官方助手 Lares：它使用在 Router 中选定的支持工具调用的聊天模型，通过内置工具和应用的 MCP 服务器行动，权限范围由你选择的访问级别限定。README 还提到 OpenClaw 是另一个可在 Olares 上使用本地模型的智能体。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "安装并激活 Olares",
        "numberedItems": [
          "**检查机器：**至少 4 核 CPU、8 GB 内存、150 GB SSD，系统为 Ubuntu 22.04 至 25.04 或 Debian 12/13。全新的 x86-64 机器文档推荐 ISO 镜像。",
          "**在手机上安装 LarePass** 应用，激活时必需。",
          "**用具有 `sudo` 权限的账户**运行安装程序：`curl -fsSL https://olares.sh | bash -`。",
          "**按提示输入域名和 Olares ID，**记下向导网址和一次性密码。",
          "**激活：**打开向导网址，选择语言和最近的反向代理节点，在同一网络下用 LarePass 扫描二维码。",
          "**备份 Olares ID 的助记词。**",
          "**打开 Router，**把支持工具调用的本地模型设为默认，开始与 Lares 对话。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "模型与本地设置",
        "content": [
          "**在 Launchpad 打开 Router，把支持工具调用的模型设为默认聊天模型，再打开 Lares；本地模型在你从 Market 安装的引擎应用中运行。**"
        ],
        "columns": [
          "组件",
          "资料中的说法"
        ],
        "rows": [
          {
            "组件": "Lares",
            "资料中的说法": "Olares 官方助手；需要支持工具调用的模型，所选访问级别限制它的操作（文档）"
          },
          {
            "组件": "Router",
            "资料中的说法": "管理 Lares 所用模型和提供商的 AI 网关（文档）"
          },
          {
            "组件": "引擎应用",
            "资料中的说法": "llama.cpp（GGUF）、Ollama、SGLang、vLLM、Strata 和 Basalt，从 Market 安装并填写模型字段（文档）"
          },
          {
            "组件": "GPU",
            "资料中的说法": "可选；仅支持 Turing 及更新架构的 NVIDIA GPU（文档）"
          },
          {
            "组件": "OpenClaw",
            "资料中的说法": "智能体应用，文档中有在 Olares 上使用本地模型的指南"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "items": [
          "**第一个任务。** 对 Lares 说：“Check this device's configuration.”",
          "**对话与创作。** 在自己的硬件上运行开放模型做聊天、图像和视频。",
          "**音频。** 在本地转写会议、翻译录音、生成语音。",
          "**家居与媒体。** 接入智能家居，串流自己的音乐和视频。",
          "**团队空间。** 为家人或小团队提供文档、自动化和项目工具。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与局限",
        "content": [
          "**Olares 在隐私政策中称，你存放在 Olares 设备上的内容留在该设备上，不会传输给公司，公司也无法访问；** 激活、远程访问和 Olares Space 会用到 Olares 运营的服务。"
        ],
        "items": [
          "据政策，LarePass 或 Olares Space 会从你设备上的 olares-info 端点读取系统信息：Olares ID、Olares OS 版本、反向代理和 VPN 状态，以及激活实例标识，用于连接和兼容性。",
          "远程访问使用反向代理节点或 LarePass VPN；文档允许在激活时选择最近的节点，公网 IP 时会跳过此步骤。政策称，通过 Olares Space 存储的备份是加密的，Olares 不会访问其内容。",
          "政策还称，Olares 不运营收集浏览行为或设备信息的分析工具，而它用于营销的广告平台在你从广告进入时可能会收集数据。",
          "Lares 可以在你选定的访问级别内操作你的系统。文档建议先从只读请求开始，逐个检查提议的工具调用，模型与其他任务共用 GPU 时一次只运行一个高负载任务；仅聊天的模型无法可靠地操作 Olares。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**装在机械硬盘上。** 文档称装在 HDD 上会失败。",
          "**使用较老的 NVIDIA 显卡。** 仅支持 Turing 及更新架构，Pascal 和 Maxwell 不行。",
          "**在另一个网络激活。** 手机和 Olares 机器要在同一网络。",
          "**脚本失败后直接重试。** 指南要求先运行 `olares-cli uninstall --all`。",
          "**在 Olares One 上用通用安装程序。** 文档称部分功能可能不可用。",
          "**不备份 ID。** 没有助记词就无法找回 Olares ID。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Olares 与同类工具对比",
        "content": [
          "这些工具的范围比完整的云操作系统窄，但覆盖了同一件事的一部分。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Olares",
            "适合场景": "想把一台专用机器变成带应用、文件和本地 AI 的自托管云",
            "价格": "免费"
          },
          {
            "工具": "[OpenClaw](/zh/power-local-llm/openclaw-review)",
            "适合场景": "只想要个人智能体，它也可以运行在 Olares 上",
            "价格": "免费"
          },
          {
            "工具": "[Open WebUI](/zh/local-llms/open-webui-review)",
            "适合场景": "只想要本地模型的聊天界面",
            "价格": "免费"
          },
          {
            "工具": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "适合场景": "主要想和自己的文档对话",
            "价格": "免费"
          },
          {
            "工具": "[Olares One](/zh/power-local-llm/olares-one-local-ai-review)",
            "适合场景": "更想要预装 Olares OS 的整机桌面",
            "价格": "硬件"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Olares 免费吗？",
            "a": "软件是 AGPL-3.0 的开源软件，安装免费。硬件需自备；GPU 可选，仅支持 Turing 及更新架构的 NVIDIA GPU。"
          },
          {
            "q": "能在 Windows 或 macOS 上安装 Olares 吗？",
            "a": "安装指南涵盖 Linux（ISO 镜像、脚本和 Docker Compose），以及 NVIDIA DGX Spark 和 Olares One。脚本方式列出 Ubuntu 22.04 至 25.04 和 Debian 12/13；其中没有列出 Windows 或 macOS 的安装方法。"
          },
          {
            "q": "设置时需要手机吗？",
            "a": "据文档需要。激活时用 LarePass 应用扫描向导页面上的二维码，管理员用户在激活期间必须与 Olares 机器处于同一网络。"
          },
          {
            "q": "Olares 稳定吗？",
            "a": "最新稳定版是 1.12.8，2026 年 12 月 31 日仍有 1.12.9 预发布版本出现。更新很频繁，升级前请阅读更新说明，并先在非关键机器上测试。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Olares 适合想把一台专用 Linux 机器当作带应用、文件和本地 AI 助手的自托管云、并能接受基于 Kubernetes 的软件和手机激活的人。",
          "需要注意：它是一整套运行环境而不是单个应用，只面向 Linux 且 GPU 仅支持 NVIDIA，项目发布很频繁，上述隐私说明出自 Olares 自己。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[README（中文）](https://github.com/beclab/Olares/blob/main/README_CN.md) — 功能、要求、安装命令、许可证。",
          "[文档](https://www.olares.com/docs/zh/manual/overview) — 安装、Lares、Router、引擎应用。",
          "[隐私政策](https://www.olares.com/privacy) — 数据处理、公司和地址。",
          "[发布页](https://github.com/beclab/Olares/releases) — 1.12.8 版本和预发布版本。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Olares One 评测](/zh/power-local-llm/olares-one-local-ai-review) — 预装 Olares OS 的紧凑型桌面机。",
          "[OpenClaw 评测](/zh/power-local-llm/openclaw-review) — 可在 Olares 上使用本地模型的智能体。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/olares-review-hero-pt.webp",
    "title": "Olares Review: nuvem pessoal com IA local em um clique",
    "seoTitle": "Olares Review: nuvem pessoal com IA local em um clique",
    "intro": "O Olares é um sistema operacional de nuvem pessoal de código aberto, baseado em Kubernetes, que roda em uma máquina Linux sua. Ele reúne arquivos, aplicativos e uma loja de apps com uma pilha de IA local: o assistente Lares, um gateway de modelos chamado Router e apps de motor para llama.cpp, Ollama, vLLM e SGLang. Esta análise cobre instalação, modelos locais, tratamento de dados e alternativas.",
    "metaDescription": "O Olares é uma nuvem pessoal grátis e de código aberto que você comanda em linguagem natural. Instale apps e modelos de IA locais pelo Market no Linux.",
    "twitterDescription": "Olares Review: apps e modelos de IA local em um clique numa nuvem pessoal grátis no seu computador Linux. Instalação, requisitos e erros comuns.",
    "audience": "Entusiastas de home lab e equipes pequenas que podem dedicar uma máquina Linux a uma nuvem auto-hospedada com IA local e aceitam um passo de ativação pelo celular.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "olares review",
    "targetKeywords": [
      "análise olares",
      "olares os",
      "olares ia local",
      "olares lares",
      "sistema operacional de nuvem pessoal auto-hospedado"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Olares transforma uma máquina Linux sua em uma nuvem pessoal onde, segundo o projeto, apps e modelos de IA de código aberto são instalados com um clique pelo Olares Market.** É grátis (AGPL-3.0), traz o assistente Lares, que você comanda em linguagem natural, e exige ao menos 4 núcleos, 8 GB de RAM e SSD de 150 GB na instalação por script.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Olares executa modelos de IA locais?",
        "answer": "Sim, e segundo o projeto eles são instalados com um clique pelo Olares Market. O Market do Olares oferece apps de motor para llama.cpp, Ollama, SGLang, vLLM, Strata e Basalt, o app Router gerencia modelos e provedores, e o assistente Lares usa um modelo com suporte a ferramentas escolhido no Router.",
        "bullets": [
          "Gratuito e de código aberto (AGPL-3.0); o hardware é por sua conta e a GPU é opcional (somente NVIDIA Turing ou mais recente).",
          "Instala-se no Ubuntu 22.04 a 25.04 ou Debian 12/13 com um script de uma linha, por imagem ISO ou com Docker Compose; a ativação exige o app LarePass e um Olares ID.",
          "A versão estável mais recente é a 1.12.8, de 16 de novembro de 2026; em 31 de dezembro de 2026 ainda saíam pré-lançamentos da 1.12.9."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Olares",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is"
      },
      {
        "label": "Como instalar e ativar o Olares",
        "anchor": "setup"
      },
      {
        "label": "Modelos e configuração local",
        "anchor": "local-setup"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Olares é um sistema de nuvem pessoal auto-hospedado sobre Kubernetes que une arquivos, apps e uma loja de apps a uma pilha de IA local para agentes e LLMs em hardware próprio."
          },
          {
            "type": "plain-terms",
            "text": "Você dedica uma máquina Linux, executa o instalador, ativa com o app LarePass no celular e depois instala apps e modelos locais em uma área de trabalho no navegador."
          }
        ],
        "items": [
          "Instalação: imagem ISO para uma máquina x86-64 nova, script de uma linha no Ubuntu ou Debian, ou Docker Compose; o caminho por script pede 4 núcleos, 8 GB de RAM e SSD de 150 GB (com HDD falha).",
          "IA local: assistente Lares, gateway Router e apps de motor (llama.cpp, Ollama, SGLang, vLLM, Strata, Basalt) do Market; a GPU é opcional e precisa ser NVIDIA.",
          "Além da IA: apps de sistema como Files, Vault, Market, Dashboard e Control Hub, mais VPN privada e proxy reverso para acesso remoto.",
          "A ativação exige o app LarePass no celular e um Olares ID; a documentação também descreve a escolha de um nó de proxy reverso.",
          "A versão estável mais recente é a 1.12.8, de 16 de novembro de 2026; o repositório ainda recebeu commits em 31 de dezembro de 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Esta análise se baseia no repositório, na documentação e na política de privacidade; o Olares não foi testado na prática."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Olares",
        "content": [
          "**Instale o Olares em uma máquina Linux dedicada com a imagem ISO, o script de uma linha ou o Docker Compose e ative-o depois com o app LarePass e um Olares ID.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[olares.com](https://www.olares.com)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação do Olares](https://www.olares.com/docs/manual/overview)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Olares no GitHub](https://github.com/beclab/Olares)"
          },
          {
            "Item": "Releases",
            "Link": "[Releases do Olares](https://github.com/beclab/Olares/releases)"
          },
          {
            "Item": "Início rápido",
            "Link": "[Instalar o Olares no Linux com o script](https://www.olares.com/docs/manual/get-started/install-linux-script)"
          }
        ],
        "note": "O README indica `curl -fsSL https://olares.sh | bash -` para Ubuntu 22.04 a 25.04 ou Debian 12/13 a partir de uma conta com sudo, uma imagem ISO para uma máquina Intel ou AMD x86-64 nova e um guia de Docker Compose. Para o caminho por script, lista pelo menos 4 núcleos de CPU, 8 GB de RAM disponíveis e 150 GB de SSD (a instalação falha em HDD); a GPU não é obrigatória, mas a documentação diz que a maioria dos apps de IA precisa de uma e que só há suporte a GPUs NVIDIA (Turing ou mais recente). A configuração termina com uma URL do assistente e uma senha de uso único; a ativação liga a máquina ao seu Olares ID pelo app LarePass. A Olares também vende o hardware Olares One, tratado em uma análise separada."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Olares"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Olares": "1.12.8 (estável)"
          },
          {
            "Atributo": "Última atualização",
            "Olares": "31 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Olares": "AGPL-3.0"
          },
          {
            "Atributo": "Plataforma",
            "Olares": "Linux (ISO, script, Docker Compose)"
          },
          {
            "Atributo": "Modelos locais",
            "Olares": "llama.cpp, Ollama, SGLang, vLLM"
          },
          {
            "Atributo": "Preço",
            "Olares": "Grátis (hardware por sua conta)"
          },
          {
            "Atributo": "Empresa",
            "Olares": "Bytefuture (HK) Limited, Hong Kong (política de privacidade)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Olares faz",
        "content": [
          "**O Olares é um sistema operacional de nuvem pessoal: uma pilha baseada em Kubernetes que transforma uma ou mais máquinas em uma plataforma auto-hospedada com área de trabalho no navegador, apps de sistema e loja de apps.** Segundo o README, ele foi feito para rodar agentes de IA e LLMs em hardware próprio, para pessoas e equipes pequenas.",
          "O README cita Files, Vault, Market, Dashboard e Control Hub como apps de sistema e lista VPN privada, proxy reverso, agrupamento de GPUs com time-slicing, memory-slicing e modos exclusivos, e montagens SMB e NFS no app Files. Os casos de uso vão de automação residencial e streaming de mídia a espaços de trabalho de equipes.",
          "Na parte de IA, a documentação descreve o Lares, o assistente oficial do Olares, que usa um modelo de chat com suporte a ferramentas escolhido no Router e age por ferramentas integradas e servidores MCP de apps, dentro de um nível de acesso que você seleciona. O README também cita o OpenClaw como outro agente que pode usar modelos locais no Olares."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar e ativar o Olares",
        "numberedItems": [
          "**Confira a máquina:** ao menos 4 núcleos, 8 GB de RAM e SSD de 150 GB, com Ubuntu 22.04 a 25.04 ou Debian 12/13. Para um computador x86-64 limpo a documentação recomenda a imagem ISO.",
          "**Instale o app LarePass** no celular; ele é necessário para a ativação.",
          "**Rode o instalador** com uma conta com `sudo`: `curl -fsSL https://olares.sh | bash -`.",
          "**Informe domínio e Olares ID,** e anote a URL do assistente e a senha de uso único.",
          "**Ative:** abra a URL, escolha o idioma e o nó de proxy reverso mais próximo e leia o QR code com o LarePass na mesma rede.",
          "**Guarde a frase mnemônica** do seu Olares ID.",
          "**Abra o Router,** defina como padrão um modelo local com suporte a ferramentas e comece com o Lares."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Modelos e configuração local",
        "content": [
          "**Abra o Router pelo Launchpad, defina um modelo com suporte a ferramentas como modelo de chat padrão e abra o Lares; os modelos locais rodam em apps de motor que você instala pelo Market.**"
        ],
        "columns": [
          "Componente",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Componente": "Lares",
            "O que dizem as fontes": "Assistente oficial do Olares; precisa de um modelo com suporte a ferramentas, e o nível de acesso escolhido limita suas ações (documentação)"
          },
          {
            "Componente": "Router",
            "O que dizem as fontes": "Gateway de IA que gerencia os modelos e provedores usados pelo Lares (documentação)"
          },
          {
            "Componente": "Apps de motor",
            "O que dizem as fontes": "llama.cpp (GGUF), Ollama, SGLang, vLLM, Strata e Basalt, instalados pelo Market com campos de modelo (documentação)"
          },
          {
            "Componente": "GPU",
            "O que dizem as fontes": "Opcional; só há suporte a GPUs NVIDIA da geração Turing ou mais recente (documentação)"
          },
          {
            "Componente": "OpenClaw",
            "O que dizem as fontes": "App de agente com um guia da documentação para usar modelos locais no Olares"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "items": [
          "**Primeira tarefa.** Peça ao Lares: «Check this device's configuration.»",
          "**Conversar e criar.** Rode modelos abertos para chat, imagem e vídeo no seu hardware.",
          "**Áudio.** Transcreva reuniões, traduza gravações e gere fala localmente.",
          "**Casa e mídia.** Conecte a automação residencial e transmita suas músicas e vídeos.",
          "**Espaço de equipe.** Ofereça à família ou a um time pequeno documentos, automação e gestão de projetos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**A Olares afirma em sua política de privacidade que o conteúdo guardado no seu dispositivo Olares permanece nele e não é transmitido à empresa nem acessível a ela.** Ativação, acesso remoto e Olares Space usam serviços operados pela Olares."
        ],
        "items": [
          "Segundo a política, o LarePass ou o Olares Space leem informações do sistema em um endpoint olares-info do seu dispositivo: Olares ID, versão do Olares OS, estado do proxy reverso e da VPN e um identificador da instância de ativação, usados para conectividade e compatibilidade.",
          "O acesso remoto usa um nó de proxy reverso ou a VPN do LarePass; a documentação permite escolher o nó mais próximo na ativação e pula o passo com IP público. A política diz que os backups guardados pelo Olares Space são criptografados e que a Olares não acessa o conteúdo deles.",
          "A política também diz que a Olares não opera ferramentas de análise que coletem comportamento de navegação ou dados do dispositivo, e que as plataformas de anúncios usadas em marketing podem coletar dados quando você chega por um anúncio.",
          "O Lares pode agir no seu sistema dentro do nível de acesso escolhido. A documentação recomenda começar com um pedido somente de leitura, revisar cada chamada de ferramenta proposta e executar uma tarefa pesada por vez quando um modelo divide a GPU; um modelo só de chat não consegue operar o Olares de forma confiável."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Instalar em HD.** Segundo a documentação, a instalação em HDD falha.",
          "**Usar uma NVIDIA antiga.** Só há suporte de Turing em diante; Pascal e Maxwell ficam de fora.",
          "**Ativar de outra rede.** Celular e máquina com Olares precisam estar na mesma rede.",
          "**Repetir um script que falhou.** O guia pede antes `olares-cli uninstall --all`.",
          "**Usar o instalador genérico no Olares One.** Segundo a documentação, recursos podem faltar.",
          "**Pular o backup do ID.** Sem a frase mnemônica não dá para recuperar o Olares ID."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Olares e alternativas",
        "content": [
          "Estas ferramentas são mais restritas que um sistema de nuvem completo, mas cobrem partes do mesmo trabalho."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Olares",
            "Escolha se": "Você quer uma máquina dedicada como nuvem auto-hospedada com apps, arquivos e IA local",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[OpenClaw](/pt/power-local-llm/openclaw-review)",
            "Escolha se": "Você só quer um agente pessoal, que também roda no Olares",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Open WebUI](/pt/local-llms/open-webui-review)",
            "Escolha se": "Você só quer uma interface de chat para modelos locais",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha se": "Você quer principalmente conversar com seus documentos",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Olares One](/pt/power-local-llm/olares-one-local-ai-review)",
            "Escolha se": "Você prefere um desktop pronto que já vem com o Olares OS",
            "Preço": "Hardware"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Olares é gratuito?",
            "a": "O software é de código aberto sob AGPL-3.0 e a instalação é gratuita. O hardware é por sua conta; a GPU é opcional e só há suporte a GPUs NVIDIA da geração Turing ou mais recente."
          },
          {
            "q": "Posso instalar o Olares no Windows ou no macOS?",
            "a": "Os guias de instalação cobrem Linux (imagem ISO, script e Docker Compose), além de NVIDIA DGX Spark e Olares One. O caminho por script cita Ubuntu 22.04 a 25.04 e Debian 12/13; eles não citam método para Windows ou macOS."
          },
          {
            "q": "Preciso de um celular para configurar?",
            "a": "Sim, segundo a documentação. A ativação usa o app LarePass para ler o QR code da página do assistente, e um usuário administrador precisa estar na mesma rede da máquina Olares durante a ativação."
          },
          {
            "q": "O Olares é estável?",
            "a": "A versão estável mais recente é a 1.12.8, e pré-lançamentos da 1.12.9 ainda apareciam em 31 de dezembro de 2026. As atualizações são frequentes: leia as notas antes de atualizar e teste primeiro em uma máquina não crítica."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Olares serve para quem quer que uma máquina Linux dedicada funcione como nuvem auto-hospedada com apps, arquivos e um assistente de IA local, e se sente à vontade com software baseado em Kubernetes e ativação pelo celular.",
          "As ressalvas: é um ambiente operacional completo e não um app único, mira o Linux e só suporta GPUs NVIDIA, o projeto lança versões com frequência e as declarações de privacidade acima vêm da própria Olares."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/beclab/Olares#readme) — recursos, requisitos, comandos de instalação, licença.",
          "[Documentação](https://www.olares.com/docs/manual/overview) — instalação, Lares, Router, apps de motor.",
          "[Política de privacidade](https://www.olares.com/privacy) — tratamento de dados, empresa e endereço.",
          "[Releases](https://github.com/beclab/Olares/releases) — versão 1.12.8 e pré-lançamentos."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Olares One](/pt/power-local-llm/olares-one-local-ai-review) — o desktop compacto que vem com o Olares OS.",
          "[Análise do OpenClaw](/pt/power-local-llm/openclaw-review) — um agente que pode usar modelos locais no Olares.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/olares-review-hero-ar.webp",
    "title": "مراجعة Olares: سحابة شخصية وذكاء محلي بنقرة واحدة",
    "seoTitle": "مراجعة Olares: سحابة شخصية وذكاء محلي بنقرة واحدة",
    "intro": "Olares نظام تشغيل سحابي شخصي مفتوح المصدر مبني على Kubernetes، يعمل على جهاز Linux تملكه. يجمع الملفات والتطبيقات ومتجر التطبيقات مع حزمة ذكاء اصطناعي محلية: المساعد Lares وبوابة نماذج اسمها Router وتطبيقات محركات لـ llama.cpp وOllama وvLLM وSGLang. تغطي هذه المراجعة التثبيت والنماذج المحلية ومعالجة البيانات والبدائل.",
    "metaDescription": "Olares نظام سحابي شخصي مجاني ومفتوح المصدر تديره بلغة عادية. ثبّت تطبيقات ونماذج الذكاء المحلي من متجره على جهاز Linux الخاص بك.",
    "twitterDescription": "مراجعة Olares: تطبيقات ونماذج ذكاء محلي بنقرة واحدة على سحابة شخصية مجانية فوق جهاز Linux. خطوات التثبيت والمتطلبات والأخطاء الشائعة.",
    "audience": "هواة المختبرات المنزلية والفرق الصغيرة القادرة على تخصيص جهاز Linux لسحابة مستضافة ذاتياً مع ذكاء اصطناعي محلي، والتي تقبل خطوة تفعيل عبر الهاتف.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "olares review",
    "targetKeywords": [
      "مراجعة olares",
      "olares os",
      "olares ذكاء اصطناعي محلي",
      "olares lares",
      "نظام تشغيل سحابة شخصية مستضاف ذاتياً"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يحوّل Olares جهاز Linux تملكه إلى سحابة شخصية تُثبَّت فيها، حسب المشروع، تطبيقات ونماذج الذكاء الاصطناعي المفتوحة بنقرة واحدة من متجر Olares.** وهو مجاني (AGPL-3.0) ويضم المساعد Lares الذي تديره بلغة عادية، ويحتاج التثبيت بالسكربت إلى 4 أنوية على الأقل و8 GB من الذاكرة وقرص SSD بسعة 150 GB.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Olares نماذج ذكاء اصطناعي محلية؟",
        "answer": "نعم، وحسب المشروع تُثبَّت من متجر Olares بنقرة واحدة. يقدّم متجر Olares تطبيقات محركات لـ llama.cpp وOllama وSGLang وvLLM وStrata وBasalt، ويدير تطبيق Router النماذج والمزوّدين، ويستخدم المساعد Lares نموذجاً يدعم الأدوات يُختار في Router.",
        "bullets": [
          "مجاني ومفتوح المصدر (AGPL-3.0)؛ العتاد عليك، ووحدة GPU اختيارية (NVIDIA بمعمارية Turing أو أحدث فقط).",
          "يُثبَّت على Ubuntu 22.04 حتى 25.04 أو Debian 12/13 بسكربت من سطر واحد أو بصورة ISO أو بـ Docker Compose؛ ويتطلب التفعيل تطبيق LarePass ومعرّف Olares ID.",
          "أحدث إصدار مستقر هو 1.12.8 بتاريخ 16 نوفمبر 2026؛ وكانت إصدارات 1.12.9 التمهيدية ما زالت تُنشر في 31 ديسمبر 2026."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Olares",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما يفعله",
        "anchor": "what-is"
      },
      {
        "label": "تثبيت Olares وتفعيله",
        "anchor": "setup"
      },
      {
        "label": "النماذج والإعداد المحلي",
        "anchor": "local-setup"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage"
      },
      {
        "label": "الخصوصية والقيود",
        "anchor": "privacy"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "البدائل",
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
        "id": "key-takeaways",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Olares نظام تشغيل سحابي شخصي مستضاف ذاتياً على Kubernetes، يجمع الملفات والتطبيقات ومتجر التطبيقات مع حزمة ذكاء اصطناعي محلية للوكلاء ونماذج اللغة على عتاد تملكه."
          },
          {
            "type": "plain-terms",
            "text": "تخصص جهاز Linux، وتشغّل المثبّت، وتفعّله بتطبيق LarePass على الهاتف، ثم تثبّت التطبيقات والنماذج المحلية من سطح مكتب في المتصفح."
          }
        ],
        "items": [
          "التثبيت: صورة ISO لجهاز x86-64 جديد، أو سكربت من سطر واحد على Ubuntu أو Debian، أو Docker Compose؛ ويتطلب مسار السكربت 4 أنوية و8 GB ذاكرة وقرص SSD سعة 150 GB (ويفشل على HDD).",
          "الذكاء المحلي: المساعد Lares وبوابة Router وتطبيقات المحركات (llama.cpp وOllama وSGLang وvLLM وStrata وBasalt) من المتجر؛ ووحدة GPU اختيارية ويجب أن تكون من NVIDIA.",
          "ما بعد الذكاء الاصطناعي: تطبيقات النظام Files وVault وMarket وDashboard وControl Hub، مع VPN خاصة ووكيل عكسي للوصول عن بُعد.",
          "يتطلب التفعيل تطبيق LarePass على الهاتف ومعرّف Olares ID؛ ويصف التوثيق أيضاً اختيار عقدة وكيل عكسي.",
          "أحدث إصدار مستقر هو 1.12.8 بتاريخ 16 نوفمبر 2026؛ وما زال المستودع يتلقى إيداعات في 31 ديسمبر 2026."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "تعتمد هذه المراجعة على المستودع والتوثيق وسياسة الخصوصية، ولم يُختبر Olares عمليًا."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Olares",
        "content": [
          "**ثبّت Olares على جهاز Linux مخصص بصورة ISO أو بالسكربت من سطر واحد أو بـ Docker Compose، ثم فعّله بتطبيق LarePass ومعرّف Olares ID.**"
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[olares.com](https://www.olares.com)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[توثيق Olares](https://www.olares.com/docs/manual/overview)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Olares على GitHub](https://github.com/beclab/Olares)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[إصدارات Olares](https://github.com/beclab/Olares/releases)"
          },
          {
            "البند": "البدء السريع",
            "الرابط": "[تثبيت Olares على Linux بالسكربت](https://www.olares.com/docs/manual/get-started/install-linux-script)"
          }
        ],
        "note": "يذكر README الأمر `curl -fsSL https://olares.sh | bash -` لأنظمة Ubuntu 22.04 حتى 25.04 أو Debian 12/13 من حساب يملك صلاحية sudo، وصورة ISO لجهاز Intel أو AMD x86-64 جديد، ودليل Docker Compose. وفي مسار السكربت يذكر ما لا يقل عن 4 أنوية معالج و8 GB ذاكرة متاحة و150 GB قرص SSD (يفشل التثبيت على HDD)؛ ووحدة GPU ليست إلزامية، لكن التوثيق يقول إن معظم تطبيقات الذكاء الاصطناعي تحتاج إليها وإن وحدات NVIDIA فقط (Turing أو أحدث) مدعومة. ينتهي الإعداد بعنوان معالج التفعيل وكلمة مرور لمرة واحدة؛ ويربط التفعيل الجهاز بمعرّف Olares ID عبر تطبيق LarePass. وتبيع Olares أيضاً عتاد Olares One الذي تتناوله مراجعة منفصلة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Olares"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Olares": "1.12.8 (مستقر)"
          },
          {
            "البند": "آخر تحديث",
            "Olares": "31 ديسمبر 2026"
          },
          {
            "البند": "الرخصة",
            "Olares": "AGPL-3.0"
          },
          {
            "البند": "المنصة",
            "Olares": "Linux (ISO وسكربت وDocker Compose)"
          },
          {
            "البند": "النماذج المحلية",
            "Olares": "llama.cpp وOllama وSGLang وvLLM"
          },
          {
            "البند": "السعر",
            "Olares": "مجاني (العتاد عليك)"
          },
          {
            "البند": "الشركة",
            "Olares": "Bytefuture (HK) Limited، هونغ كونغ (سياسة الخصوصية)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما يفعله Olares",
        "content": [
          "**Olares نظام تشغيل سحابي شخصي: حزمة مبنية على Kubernetes تحوّل جهازاً أو أكثر إلى منصة مستضافة ذاتياً بسطح مكتب في المتصفح وتطبيقات نظام ومتجر تطبيقات.** وفق README، صُمم لتشغيل وكلاء الذكاء الاصطناعي ونماذج اللغة على عتاد تملكه، للأفراد والفرق الصغيرة.",
          "يسمّي README كلاً من Files وVault وMarket وDashboard وControl Hub تطبيقات نظام، ويدرج VPN خاصة ووكيلاً عكسياً وتجميع وحدات GPU بأوضاع تقسيم الزمن وتقسيم الذاكرة والوضع الحصري، وربط مجلدات SMB وNFS في تطبيق Files. وتتراوح حالات الاستخدام من أتمتة المنزل وبث الوسائط إلى مساحات عمل الفرق.",
          "في جانب الذكاء الاصطناعي يصف التوثيق Lares، المساعد الرسمي لـ Olares، الذي يستخدم نموذج دردشة يدعم الأدوات يُختار في Router ويعمل عبر أدوات مدمجة وخوادم MCP للتطبيقات ضمن مستوى وصول تختاره. ويذكر README أيضاً OpenClaw وكيلاً آخر يمكنه استخدام النماذج المحلية على Olares."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "تثبيت Olares وتفعيله",
        "numberedItems": [
          "**تحقق من الجهاز:** 4 أنوية على الأقل و8 GB ذاكرة وقرص SSD بسعة 150 GB، مع Ubuntu 22.04 إلى 25.04 أو Debian 12/13. ولجهاز x86-64 جديد يوصي التوثيق بصورة ISO.",
          "**ثبّت تطبيق LarePass** على هاتفك، فهو مطلوب للتفعيل.",
          "**شغّل المثبّت** من حساب له صلاحية `sudo`: `curl -fsSL https://olares.sh | bash -`.",
          "**أدخل النطاق ومعرّف Olares** عند الطلب، ثم دوّن رابط المعالج وكلمة المرور المؤقتة.",
          "**فعّل:** افتح الرابط، واختر اللغة وأقرب عقدة وكيل عكسي، ثم امسح رمز QR بتطبيق LarePass على الشبكة نفسها.",
          "**احفظ العبارة الاستذكارية** لمعرّف Olares.",
          "**افتح Router** واجعل نموذجًا محليًا يدعم الأدوات افتراضيًا وابدأ محادثة مع Lares."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "النماذج والإعداد المحلي",
        "content": [
          "**افتح Router من Launchpad، واجعل نموذجاً يدعم الأدوات نموذج الدردشة الافتراضي، ثم افتح Lares؛ وتعمل النماذج المحلية في تطبيقات محركات تثبّتها من Market.**"
        ],
        "columns": [
          "المكوّن",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "المكوّن": "Lares",
            "ما تقوله المصادر": "المساعد الرسمي لـ Olares؛ يحتاج نموذجاً يدعم الأدوات، ويحدّ مستوى الوصول المختار من إجراءاته (التوثيق)"
          },
          {
            "المكوّن": "Router",
            "ما تقوله المصادر": "بوابة ذكاء اصطناعي تدير النماذج والمزوّدين الذين يستخدمهم Lares (التوثيق)"
          },
          {
            "المكوّن": "تطبيقات المحركات",
            "ما تقوله المصادر": "llama.cpp (GGUF) وOllama وSGLang وvLLM وStrata وBasalt، تُثبَّت من Market مع حقول النموذج (التوثيق)"
          },
          {
            "المكوّن": "GPU",
            "ما تقوله المصادر": "اختيارية؛ المدعوم فقط وحدات NVIDIA بمعمارية Turing أو أحدث (التوثيق)"
          },
          {
            "المكوّن": "OpenClaw",
            "ما تقوله المصادر": "تطبيق وكيل مع دليل في التوثيق لاستخدام النماذج المحلية على Olares"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة استخدام",
        "items": [
          "**أول مهمة.** اطلب من Lares: «Check this device's configuration.»",
          "**المحادثة والإنشاء.** شغّل نماذج مفتوحة للمحادثة والصور والفيديو على عتادك.",
          "**الصوت.** انسخ الاجتماعات وترجم التسجيلات وولّد الكلام محليًا.",
          "**المنزل والوسائط.** اربط أتمتة المنزل وابثّ موسيقاك وفيديوهاتك.",
          "**مساحة للفريق.** وفّر للعائلة أو لفريق صغير أدوات المستندات والأتمتة والمشاريع."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**تقول Olares في سياسة الخصوصية إن المحتوى الذي تخزّنه على جهاز Olares يبقى عليه ولا يُنقل إلى الشركة ولا تستطيع الوصول إليه.** ويستخدم التفعيل والوصول عن بُعد وOlares Space خدمات تشغّلها Olares."
        ],
        "items": [
          "وفق السياسة، يقرأ LarePass أو Olares Space معلومات النظام من نقطة olares-info على جهازك: معرّف Olares ID وإصدار Olares OS وحالة الوكيل العكسي وVPN ومعرّف نسخة التفعيل، لأغراض الاتصال والتوافق.",
          "يستخدم الوصول عن بُعد عقدة وكيل عكسي أو VPN الخاصة بـ LarePass؛ ويتيح التوثيق اختيار أقرب عقدة أثناء التفعيل ويتخطى الخطوة عند وجود IP عام. وتقول السياسة إن النسخ الاحتياطية المخزّنة عبر Olares Space مشفّرة وإن Olares لا تصل إلى محتواها.",
          "وتقول السياسة أيضاً إن Olares لا تشغّل أدوات تحليل تجمع سلوك التصفح أو معلومات الجهاز، وإن منصات الإعلانات التي تستخدمها للتسويق قد تجمع بيانات عند وصولك من إعلان.",
          "يمكن لـ Lares التصرف في نظامك ضمن مستوى الوصول الذي تختاره. ينصح التوثيق بالبدء بطلب للقراءة فقط، ومراجعة كل استدعاء أداة مقترح، وتشغيل مهمة ثقيلة واحدة في كل مرة عندما يشارك نموذج وحدة GPU؛ ولا يستطيع نموذج دردشة فقط تشغيل Olares بموثوقية."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**التثبيت على قرص ميكانيكي.** يقول التوثيق إن التثبيت على HDD يفشل.",
          "**استخدام بطاقة NVIDIA قديمة.** الدعم من Turing فأحدث، ولا يشمل Pascal وMaxwell.",
          "**التفعيل من شبكة أخرى.** يجب أن يكون الهاتف وجهاز Olares على الشبكة نفسها.",
          "**إعادة السكربت بعد فشله مباشرة.** يطلب الدليل تشغيل `olares-cli uninstall --all` أولًا.",
          "**استخدام المثبّت العام على Olares One.** يقول التوثيق إن بعض الميزات قد لا تتوفر.",
          "**تخطي حفظ المعرّف.** بلا العبارة الاستذكارية لا يمكن استعادة معرّف Olares."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Olares مقابل البدائل",
        "content": [
          "هذه الأدوات أضيق نطاقاً من نظام سحابي كامل، لكنها تغطي أجزاء من العمل نفسه."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Olares",
            "اخترها إذا": "تريد جهازاً مخصصاً سحابةً مستضافة ذاتياً بتطبيقات وملفات وذكاء محلي",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[OpenClaw](/ar/power-local-llm/openclaw-review)",
            "اخترها إذا": "تريد وكيلاً شخصياً فقط، ويمكنه العمل على Olares أيضاً",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Open WebUI](/ar/local-llms/open-webui-review)",
            "اخترها إذا": "تريد واجهة دردشة للنماذج المحلية فقط",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "اخترها إذا": "تريد أساساً الدردشة مع مستنداتك",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Olares One](/ar/power-local-llm/olares-one-local-ai-review)",
            "اخترها إذا": "تفضّل جهاز مكتب جاهزاً يأتي مع Olares OS",
            "السعر": "عتاد"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Olares مجاني؟",
            "a": "البرنامج مفتوح المصدر برخصة AGPL-3.0 والتثبيت مجاني. العتاد عليك؛ ووحدة GPU اختيارية، والمدعوم فقط وحدات NVIDIA بمعمارية Turing أو أحدث."
          },
          {
            "q": "هل يمكن تثبيت Olares على Windows أو macOS؟",
            "a": "تغطي أدلة التثبيت نظام Linux (صورة ISO وسكربت وDocker Compose) إضافة إلى NVIDIA DGX Spark وOlares One. يذكر مسار السكربت Ubuntu 22.04 حتى 25.04 وDebian 12/13، ولا تذكر طريقة لنظامي Windows وmacOS."
          },
          {
            "q": "هل أحتاج إلى هاتف للإعداد؟",
            "a": "نعم، وفق التوثيق. يستخدم التفعيل تطبيق LarePass لمسح رمز QR في صفحة المعالج، ويجب أن يكون المستخدم المسؤول على الشبكة نفسها التي يتصل بها جهاز Olares أثناء التفعيل."
          },
          {
            "q": "هل Olares مستقر؟",
            "a": "أحدث إصدار مستقر هو 1.12.8، وكانت إصدارات 1.12.9 التمهيدية ما زالت تظهر في 31 ديسمبر 2026. التحديثات متكررة، فاقرأ ملاحظات التحديث قبل الترقية وجرّب أولاً على جهاز غير حرج."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Olares من يريدون جهاز Linux مخصصاً يعمل سحابة مستضافة ذاتياً بتطبيقات وملفات ومساعد ذكاء اصطناعي محلي، ويرتاحون لبرمجيات مبنية على Kubernetes وللتفعيل عبر الهاتف.",
          "التحفظات: إنه بيئة تشغيل كاملة لا تطبيقاً واحداً، ويستهدف Linux ولا يدعم من وحدات الرسوميات سوى NVIDIA، ويصدر المشروع إصدارات كثيرة، وبيانات الخصوصية أعلاه صادرة عن Olares نفسها."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/beclab/Olares#readme) — الميزات والمتطلبات وأوامر التثبيت والرخصة.",
          "[التوثيق](https://www.olares.com/docs/manual/overview) — التثبيت وLares وRouter وتطبيقات المحركات.",
          "[سياسة الخصوصية](https://www.olares.com/privacy) — معالجة البيانات والشركة والعنوان.",
          "[الإصدارات](https://github.com/beclab/Olares/releases) — الإصدار 1.12.8 والإصدارات التمهيدية."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Olares One](/ar/power-local-llm/olares-one-local-ai-review) — جهاز المكتب المدمج الذي يأتي مع Olares OS.",
          "[مراجعة OpenClaw](/ar/power-local-llm/openclaw-review) — وكيل يمكنه استخدام النماذج المحلية على Olares.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/olares-review-hero-ko.webp",
    "title": "Olares 리뷰: 원클릭 로컬 AI 개인 클라우드",
    "seoTitle": "Olares 리뷰: 원클릭 로컬 AI 개인 클라우드",
    "intro": "Olares는 직접 가진 Linux 머신에서 동작하는 Kubernetes 기반의 오픈소스 개인 클라우드 운영체제입니다. 파일, 앱, 앱 마켓에 더해 어시스턴트 Lares, 모델 게이트웨이 Router, llama.cpp·Ollama·vLLM·SGLang용 엔진 앱으로 이루어진 로컬 AI 구성을 함께 제공합니다. 이 리뷰는 설치, 로컬 모델, 데이터 처리, 대안을 다룹니다.",
    "metaDescription": "Olares는 일상 언어로 다루는 무료 오픈소스 개인 클라우드 OS입니다. 내 Linux 머신에서 마켓을 통해 로컬 AI 앱과 모델을 설치합니다.",
    "twitterDescription": "Olares 리뷰: 무료 개인 클라우드 OS에서 로컬 AI 앱과 모델을 원클릭 설치. 설치 절차, 요구 사양, 흔한 실수를 정리했습니다.",
    "audience": "Linux 머신 한 대를 로컬 AI가 있는 셀프 호스팅 클라우드 전용으로 쓸 수 있고, 휴대폰으로 하는 활성화 절차를 받아들일 수 있는 홈랩 사용자와 소규모 팀.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "olares review",
    "targetKeywords": [
      "olares 리뷰",
      "olares os",
      "olares 로컬 ai",
      "olares lares",
      "셀프 호스팅 개인 클라우드 os"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Olares는 내 Linux 머신을 개인 클라우드로 바꾸며, 프로젝트에 따르면 오픈소스 AI 앱과 모델을 Olares 마켓에서 한 번의 클릭으로 설치할 수 있습니다.** 무료(AGPL-3.0)이고 일상 언어로 다루는 Lares 어시스턴트가 있으며, 스크립트 설치에는 4코어 이상, RAM 8GB, 150GB SSD가 필요합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Olares는 로컬 AI 모델을 실행하나요?",
        "answer": "네. 프로젝트에 따르면 Olares 마켓에서 원클릭으로 설치합니다. Olares 마켓에는 llama.cpp, Ollama, SGLang, vLLM, Strata, Basalt용 엔진 앱이 있고, Router 앱이 모델과 제공업체를 관리하며, 어시스턴트 Lares는 Router에서 고른 도구 호출 지원 모델을 사용합니다.",
        "bullets": [
          "무료 오픈소스(AGPL-3.0)이며 하드웨어는 직접 준비합니다. GPU는 선택 사항입니다(NVIDIA Turing 이상만 지원).",
          "Ubuntu 22.04~25.04 또는 Debian 12/13에 한 줄 스크립트, ISO 이미지, Docker Compose로 설치하며, 활성화에는 LarePass 앱과 Olares ID가 필요합니다.",
          "최신 안정 버전은 2026년 11월 16일의 1.12.8이며, 2026년 12월 31일에도 1.12.9 사전 릴리스가 게시되고 있었습니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Olares 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "기능",
        "anchor": "what-is"
      },
      {
        "label": "Olares 설치와 활성화",
        "anchor": "setup"
      },
      {
        "label": "모델과 로컬 설정",
        "anchor": "local-setup"
      },
      {
        "label": "사용 예시",
        "anchor": "usage"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "대안",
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
        "label": "관련 글",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "key-takeaways",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Olares는 Kubernetes 위에서 동작하는 셀프 호스팅 개인 클라우드 OS로, 파일, 앱, 앱 마켓에 자신의 하드웨어에서 에이전트와 LLM을 돌리는 로컬 AI 구성을 결합합니다."
          },
          {
            "type": "plain-terms",
            "text": "Linux 머신 한 대를 전용으로 마련해 설치 프로그램을 실행하고, 휴대폰의 LarePass 앱으로 활성화한 뒤 브라우저 데스크톱에서 앱과 로컬 모델을 설치합니다."
          }
        ],
        "items": [
          "설치: 새 x86-64 머신용 ISO 이미지, Ubuntu·Debian용 한 줄 스크립트, Docker Compose가 있으며, 스크립트 방식은 4코어, RAM 8GB, SSD 150GB가 필요합니다(HDD에서는 실패).",
          "로컬 AI: 어시스턴트 Lares, 게이트웨이 Router, 마켓의 엔진 앱(llama.cpp, Ollama, SGLang, vLLM, Strata, Basalt). GPU는 선택 사항이며 NVIDIA여야 합니다.",
          "AI 외: Files, Vault, Market, Dashboard, Control Hub 같은 시스템 앱과 원격 접속용 프라이빗 VPN·리버스 프록시.",
          "활성화에는 휴대폰의 LarePass 앱과 Olares ID가 필요하며, 문서에는 리버스 프록시 노드를 고르는 절차도 있습니다.",
          "최신 안정 버전은 2026년 11월 16일의 1.12.8이며, 저장소에는 2026년 12월 31일에도 커밋이 있었습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "이 리뷰는 저장소, 문서, 개인정보 처리방침을 바탕으로 하며 Olares를 직접 테스트하지는 않았습니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Olares 받기",
        "content": [
          "**전용 Linux 머신에 ISO 이미지, 한 줄 스크립트, Docker Compose 중 하나로 Olares를 설치한 뒤 LarePass 앱과 Olares ID로 활성화합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[olares.com](https://www.olares.com)"
          },
          {
            "항목": "문서",
            "링크": "[Olares 문서](https://www.olares.com/docs/manual/overview)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Olares](https://github.com/beclab/Olares)"
          },
          {
            "항목": "릴리스",
            "링크": "[Olares 릴리스](https://github.com/beclab/Olares/releases)"
          },
          {
            "항목": "빠른 시작",
            "링크": "[스크립트로 Linux에 Olares 설치하기](https://www.olares.com/docs/manual/get-started/install-linux-script)"
          }
        ],
        "note": "README는 sudo 권한이 있는 계정에서 Ubuntu 22.04~25.04 또는 Debian 12/13에 쓰는 `curl -fsSL https://olares.sh | bash -`, 새 Intel 또는 AMD x86-64 머신용 ISO 이미지, Docker Compose 가이드를 제시합니다. 스크립트 방식에는 CPU 4코어 이상, 사용 가능한 RAM 8GB 이상, SSD 150GB가 필요하다고 적혀 있고(HDD에서는 설치가 실패합니다), GPU는 필수가 아니지만 문서에 따르면 대부분의 AI 앱에는 GPU가 필요하며 NVIDIA GPU(Turing 이상)만 지원합니다. 설정이 끝나면 마법사 URL과 일회용 비밀번호가 표시되고, 활성화는 LarePass 앱으로 머신을 Olares ID에 연결합니다. Olares는 하드웨어 Olares One도 판매하며 이는 별도 리뷰에서 다룹니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Olares"
        ],
        "rows": [
          {
            "항목": "버전",
            "Olares": "1.12.8(안정판)"
          },
          {
            "항목": "최근 업데이트",
            "Olares": "2026년 12월 31일"
          },
          {
            "항목": "라이선스",
            "Olares": "AGPL-3.0"
          },
          {
            "항목": "플랫폼",
            "Olares": "Linux(ISO, 스크립트, Docker Compose)"
          },
          {
            "항목": "로컬 모델",
            "Olares": "llama.cpp, Ollama, SGLang, vLLM"
          },
          {
            "항목": "가격",
            "Olares": "무료(하드웨어는 직접 준비)"
          },
          {
            "항목": "회사",
            "Olares": "Bytefuture (HK) Limited, 홍콩(개인정보 처리방침)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Olares의 기능",
        "content": [
          "**Olares는 개인 클라우드 운영체제입니다. Kubernetes 기반 스택으로 한 대 이상의 머신을 브라우저 데스크톱, 시스템 앱, 앱 마켓을 갖춘 셀프 호스팅 플랫폼으로 바꿉니다.** README에 따르면 개인과 소규모 팀이 자신의 하드웨어에서 AI 에이전트와 LLM을 돌릴 수 있도록 만들어졌습니다.",
          "README는 Files, Vault, Market, Dashboard, Control Hub를 시스템 앱으로 꼽고, 프라이빗 VPN, 리버스 프록시, 타임 슬라이싱·메모리 슬라이싱·전용 모드를 지원하는 GPU 풀링, Files 앱의 SMB·NFS 마운트를 나열합니다. 사용 사례는 홈 오토메이션과 미디어 스트리밍에서 팀 워크스페이스까지 다양합니다.",
          "AI 측면에서 문서는 공식 어시스턴트 Lares를 설명합니다. Lares는 Router에서 고른 도구 호출 지원 채팅 모델을 쓰고, 내장 도구와 앱의 MCP 서버를 통해 사용자가 선택한 접근 수준 안에서 동작합니다. README는 Olares에서 로컬 모델을 쓸 수 있는 또 다른 에이전트로 OpenClaw도 언급합니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Olares 설치와 활성화",
        "numberedItems": [
          "**머신 확인:** 4코어 이상, RAM 8GB, 150GB SSD, OS는 Ubuntu 22.04~25.04 또는 Debian 12/13. 새 x86-64 머신에는 문서가 ISO 이미지를 권장합니다.",
          "**휴대전화에 LarePass** 앱을 설치합니다. 활성화에 필요합니다.",
          "**`sudo` 권한 계정으로** 설치 프로그램을 실행합니다: `curl -fsSL https://olares.sh | bash -`.",
          "**도메인과 Olares ID를 입력하고** 마법사 URL과 일회용 비밀번호를 적어 둡니다.",
          "**활성화:** URL을 열어 언어와 가장 가까운 리버스 프록시 노드를 고른 뒤, 같은 네트워크에서 LarePass로 QR 코드를 스캔합니다.",
          "**Olares ID의 니모닉 문구**를 백업합니다.",
          "**Router를 열어** 도구를 지원하는 로컬 모델을 기본으로 지정하고 Lares와 대화를 시작합니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "모델과 로컬 설정",
        "content": [
          "**Launchpad에서 Router를 열어 도구 호출 지원 모델을 기본 채팅 모델로 지정한 뒤 Lares를 엽니다. 로컬 모델은 Market에서 설치하는 엔진 앱에서 실행됩니다.**"
        ],
        "columns": [
          "구성 요소",
          "자료의 설명"
        ],
        "rows": [
          {
            "구성 요소": "Lares",
            "자료의 설명": "Olares 공식 어시스턴트. 도구 호출 지원 모델이 필요하며 선택한 접근 수준이 동작을 제한(문서)"
          },
          {
            "구성 요소": "Router",
            "자료의 설명": "Lares가 쓰는 모델과 제공업체를 관리하는 AI 게이트웨이(문서)"
          },
          {
            "구성 요소": "엔진 앱",
            "자료의 설명": "llama.cpp(GGUF), Ollama, SGLang, vLLM, Strata, Basalt를 모델 항목과 함께 Market에서 설치(문서)"
          },
          {
            "구성 요소": "GPU",
            "자료의 설명": "선택 사항. Turing 세대 이상의 NVIDIA GPU만 지원(문서)"
          },
          {
            "구성 요소": "OpenClaw",
            "자료의 설명": "Olares에서 로컬 모델을 쓰는 문서 가이드가 있는 에이전트 앱"
          }
        ]
      },
      "usage": {
        "id": "usage",
        "title": "사용 예시",
        "items": [
          "**첫 작업.** Lares에게 \"Check this device's configuration.\"라고 요청합니다.",
          "**대화와 생성.** 내 하드웨어에서 오픈 모델로 채팅, 이미지, 영상을 다룹니다.",
          "**오디오.** 회의 전사, 녹음 번역, 음성 생성을 로컬에서 합니다.",
          "**홈과 미디어.** 홈 자동화를 연결하고 내 음악과 영상을 스트리밍합니다.",
          "**팀 공간.** 가족이나 소규모 팀에 문서, 자동화, 프로젝트 도구를 제공합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**Olares는 개인정보 처리방침에서 Olares 기기에 저장한 콘텐츠는 그 기기에 남으며 회사로 전송되지도 회사가 접근할 수도 없다고 밝힙니다. ** 활성화, 원격 접속, Olares Space에는 Olares가 운영하는 서비스가 쓰입니다."
        ],
        "items": [
          "방침에 따르면 LarePass나 Olares Space는 기기의 olares-info 엔드포인트에서 시스템 정보(Olares ID, Olares OS 버전, 리버스 프록시·VPN 상태, 활성화 인스턴스 식별자)를 읽으며, 연결과 호환성 목적으로 씁니다.",
          "원격 접속은 리버스 프록시 노드나 LarePass VPN을 사용합니다. 문서는 활성화할 때 가장 가까운 노드를 고르게 하며 공인 IP이면 이 단계를 건너뜁니다. 방침은 Olares Space로 저장한 백업이 암호화되며 Olares가 내용에 접근하지 않는다고 밝힙니다.",
          "방침은 또 Olares가 탐색 행동이나 기기 정보를 수집하는 분석 도구를 운영하지 않으며, 마케팅에 쓰는 광고 플랫폼은 광고를 통해 방문할 때 데이터를 수집할 수 있다고 밝힙니다.",
          "Lares는 선택한 접근 수준 안에서 시스템에 작업을 할 수 있습니다. 문서는 읽기 전용 요청부터 시작하고, 제안된 도구 호출을 하나씩 확인하며, 모델이 GPU를 공유할 때는 부하가 큰 작업을 한 번에 하나만 실행하라고 권합니다. 채팅 전용 모델은 Olares를 안정적으로 조작할 수 없습니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**HDD에 설치하기.** 문서에 따르면 HDD에서는 설치가 실패합니다.",
          "**오래된 NVIDIA 카드 사용.** Turing 이후만 지원하며 Pascal, Maxwell은 제외됩니다.",
          "**다른 네트워크에서 활성화.** 휴대전화와 Olares 머신은 같은 네트워크여야 합니다.",
          "**실패한 스크립트를 그대로 재실행.** 가이드는 먼저 `olares-cli uninstall --all` 실행을 안내합니다.",
          "**Olares One에 범용 설치 프로그램 사용.** 문서에 따르면 일부 기능을 쓸 수 없을 수 있습니다.",
          "**ID 백업 생략.** 니모닉 문구가 없으면 Olares ID를 복구할 수 없습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Olares와 대안 비교",
        "content": [
          "이 도구들은 클라우드 OS 전체보다 범위가 좁지만 같은 일의 일부를 맡습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Olares",
            "이럴 때 선택": "전용 머신 한 대를 앱, 파일, 로컬 AI가 있는 셀프 호스팅 클라우드로 쓰고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[OpenClaw](/ko/power-local-llm/openclaw-review)",
            "이럴 때 선택": "개인용 에이전트만 필요할 때(Olares에서도 실행 가능)",
            "가격": "무료"
          },
          {
            "도구": "[Open WebUI](/ko/local-llms/open-webui-review)",
            "이럴 때 선택": "로컬 모델용 채팅 화면만 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "이럴 때 선택": "주로 내 문서와 대화하고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[Olares One](/ko/power-local-llm/olares-one-local-ai-review)",
            "이럴 때 선택": "Olares OS가 설치된 완제품 데스크톱을 원할 때",
            "가격": "하드웨어"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Olares는 무료인가요?",
            "a": "소프트웨어는 AGPL-3.0 오픈소스이며 설치는 무료입니다. 하드웨어는 직접 준비해야 하고, GPU는 선택 사항이며 Turing 세대 이상의 NVIDIA GPU만 지원합니다."
          },
          {
            "q": "Windows나 macOS에 Olares를 설치할 수 있나요?",
            "a": "설치 가이드는 Linux(ISO 이미지, 스크립트, Docker Compose)와 NVIDIA DGX Spark, Olares One을 다룹니다. 스크립트 방식은 Ubuntu 22.04~25.04와 Debian 12/13을 제시하며, Windows나 macOS용 설치 방법은 나와 있지 않습니다."
          },
          {
            "q": "설정에 휴대폰이 필요한가요?",
            "a": "문서에 따르면 필요합니다. 활성화는 LarePass 앱으로 마법사 페이지의 QR 코드를 스캔하는 방식이며, 관리자 사용자는 활성화하는 동안 Olares 머신과 같은 네트워크에 있어야 합니다."
          },
          {
            "q": "Olares는 안정적인가요?",
            "a": "최신 안정 버전은 1.12.8이며, 2026년 12월 31일에도 1.12.9 사전 릴리스가 나오고 있었습니다. 업데이트가 잦으니 업그레이드 전에 업데이트 노트를 읽고 먼저 중요하지 않은 머신에서 시험해 보세요."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Olares는 Linux 머신 한 대를 앱, 파일, 로컬 AI 어시스턴트가 있는 셀프 호스팅 클라우드로 쓰고 싶고, Kubernetes 기반 소프트웨어와 휴대폰 활성화가 부담스럽지 않은 사람에게 맞습니다.",
          "유의할 점: 앱 하나가 아니라 운영 환경 전체이고, Linux를 대상으로 하며 GPU는 NVIDIA만 지원하고, 프로젝트가 자주 릴리스하고, 위의 개인정보 관련 설명은 Olares 자신의 것이라는 점입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/beclab/Olares#readme) — 기능, 요구 사항, 설치 명령, 라이선스.",
          "[문서](https://www.olares.com/docs/manual/overview) — 설치, Lares, Router, 엔진 앱.",
          "[개인정보 처리방침](https://www.olares.com/privacy) — 데이터 처리, 회사와 주소.",
          "[릴리스](https://github.com/beclab/Olares/releases) — 버전 1.12.8과 사전 릴리스."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Olares One 리뷰](/ko/power-local-llm/olares-one-local-ai-review) — Olares OS가 설치된 소형 데스크톱.",
          "[OpenClaw 리뷰](/ko/power-local-llm/openclaw-review) — Olares에서 로컬 모델을 쓸 수 있는 에이전트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
