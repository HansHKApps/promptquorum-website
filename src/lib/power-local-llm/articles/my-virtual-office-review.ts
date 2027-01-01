// My Virtual Office Review: The Free Demo Stops at 3 Agents
// Slug: my-virtual-office-review
// Companion to: munder-difflin-review, mission-control-review, paperclip-review, openclaw-review
// Sources (all read 2026-12-25, no hands-on testing): myvirtualoffice.ai, github.com/eliautobot/my-virtual-office (README, LICENSE,
// app/license.py, app/index.html, docs/UPDATING.md, docs/RELEASE-NOTES-0.23.0.md, docker-compose.yml). /privacy, /terms and /impressum
// on the site return the homepage. The USD licence is vendor-billed (no local price). Last upstream update 2026-12-24. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://myvirtualoffice.ai/",
    "nugget": {
      "angle": "watch AI agents work live in 3D",
      "fact": "The 0.24.0 release shows the file each agent is reading or writing, live, over its desk and in its PC, in a 2D or 3D office.",
      "sourceUrl": "https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md",
      "readDate": "2027-01-01"
    },
    "theme": "Local AI Agents & Tool Use",
    "title": "My Virtual Office Review: Watch AI Agents Work Live in 3D",
    "seoTitle": "My Virtual Office Review: Watch AI Agents Work Live in 3D",
    "intro": "[My Virtual Office](https://myvirtualoffice.ai/) is a self-hosted web app that shows your AI agents as characters in an office, where you can chat with them and answer their approval requests. It runs no model itself; it connects to agent tools you already use.",
    "metaDescription": "My Virtual Office shows your AI agents at work in a 2D or 3D browser office, live. Free demo for up to 3 agents; setup, price and security explained.",
    "twitterDescription": "My Virtual Office review: watch your AI agents work live in a browser office. Setup, demo limits, price and passcode advice.",
    "audience": "People who run AI agent tools and want to know what My Virtual Office shows, what the free demo leaves out and what to secure first.",
    "readTime": "4 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "My Virtual Office review",
    "targetKeywords": [
      "my virtual office review",
      "myvirtualoffice.ai",
      "my virtual office ai agents",
      "virtual office for openclaw",
      "my virtual office demo limit",
      "self-hosted agent office",
      "agent dashboard local ai"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Raspberry Pi 5"
    ],
    "leadAnswerBlock": "**My Virtual Office shows what your AI agents are doing, live, in a 2D or 3D browser office, and per the maker, with several supported tools you can open the file an agent is working on.** The free demo covers up to 3 agents; more need a paid key. Set a passcode before others can reach it.",
    "quickAnswerTop": {
      "en": {
        "question": "Does My Virtual Office run AI models itself?",
        "answer": "It shows the work of your AI agents live in a 2D or 3D office and runs no models itself. It connects to tools such as OpenClaw, Hermes, Codex or Claude Code; whether prompts stay on your own hardware depends on the models those tools use.",
        "bullets": [
          "The source code labels Ollama and LM Studio as local model providers.",
          "Docker images are published for x86_64 and ARM64, including the Raspberry Pi 5.",
          "The interface comes in 12 languages.",
          "The office can be shown in 2D or 3D."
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
        "label": "Before You Install My Virtual Office",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is My Virtual Office?",
        "anchor": "what-is-my-virtual-office"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up My Virtual Office",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "What You Get in the Office",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Security and Your Data",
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
            "text": "My Virtual Office is a self-hosted browser office that shows what your AI agents are doing and lets you chat with them."
          },
          {
            "type": "plain-terms",
            "text": "Instead of reading logs, you watch your agents at desks and click one to talk to it or approve a step."
          }
        ],
        "items": [
          "Version: 0.24.0, released on 29 December 2026.",
          "Licence: AGPL-3.0-or-later, with commercial licensing offered separately.",
          "Hosting: you run the server yourself with Docker or Python.",
          "Price: free demo for up to 3 agents; the maker’s site lists $19.99 once for the Early Bird key."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on the website, README and source code, read on 1 January 2027. Not hands-on tested by PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install My Virtual Office",
        "content": "**Check the demo limits and what the container can reach on your machine.**",
        "items": [
          "Free demo: per the [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license), it allows 3 agents and locks Agent Studio, the office editor, cron jobs, the SMS panel and the agent browser.",
          "Limits: per the [0.24.0 notes](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md), work shorter than about 8 seconds in Codex’s own app can be missed, and text files over 2 MB cannot be edited.",
          "Be careful: the Docker Compose file mounts your OpenClaw folder and, by default read-write, your Hermes folder into the container.",
          "Alternatives: [Munder Difflin](/power-local-llm/munder-difflin-review), [Mission Control](/power-local-llm/mission-control-review) or [Paperclip](/power-local-llm/paperclip-review), depending on whether you want an office view or a task dashboard.",
          "What this page adds: demo limits, network exposure and the missing legal pages in one place."
        ]
      },
      "overview": {
        "id": "what-is-my-virtual-office",
        "title": "What Is My Virtual Office?",
        "content": [
          "**My Virtual Office puts your AI agents on one browser page drawn as an office.** Per the README, the agents move according to their real work: the command they run, the file they edit or the approval they wait for.",
          "It connects to OpenClaw, Hermes, MausBot, nanobot, Agent Zero, Paperclip, Letta, Codex, Claude Code, OpenCode and Antigravity. Teams group agents, and group chats let you talk to several at once."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**My Virtual Office is installed from GitHub with Docker Compose or plain Python.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Docker Compose",
            "How to get it": "Clone, run docker compose up -d, open /setup on port 8090"
          },
          {
            "Option": "Without Docker",
            "How to get it": "Python 3 plus Node.js 22.19 or newer, per the README"
          },
          {
            "Option": "Price",
            "How to get it": "Free demo, or the paid key sold through the website"
          },
          {
            "Option": "Website",
            "How to get it": "[myvirtualoffice.ai](https://myvirtualoffice.ai/)"
          },
          {
            "Option": "Source code",
            "How to get it": "[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "None found"
          }
        ],
        "note": "A terminal is required. Per the README, the licence key is checked once online with Lemon Squeezy and then works offline."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up My Virtual Office",
        "content": [
          "**The Docker Compose route from the README:**"
        ],
        "numberedItems": [
          "Clone the repository: `git clone https://github.com/eliautobot/my-virtual-office.git`, then `cd my-virtual-office`.",
          "Run `docker compose up -d`.",
          "Open `http://localhost:8090/setup` and enter a key, or skip to use the demo.",
          "Name your office and connect your agent providers.",
          "With OpenClaw, approve the office once with the `openclaw devices approve` command the office shows.",
          "Set a passcode in the last step if anyone else can reach the machine."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "content": [
          "**The office runs on ordinary 64-bit machines and ARM64 boards.**"
        ],
        "items": [
          "**Docker images:** x86_64 and ARM64, including the Raspberry Pi 5, per the README.",
          "**Without Docker:** Python 3 (the image uses 3.12) and Node.js 22.19 or newer for the provider layer.",
          "**Agent browser:** the bundled Chrome recipe is x86_64 only.",
          "**Models:** their hardware needs depend on the agent tool you connect."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "**The office runs no model.** Which models answer is set in the agent tool behind each desk.",
          "**Local providers:** the source code labels Ollama and LM Studio as local model providers.",
          "**Voice:** dictation and read-aloud can use any OpenAI-compatible server or a Whisper server on your network, per the README."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "What You Get in the Office",
        "content": [
          "**These features come from the README and release notes.**"
        ],
        "items": [
          "**See the work itself.** Per the [0.24.0 notes](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md), a small window over an agent’s desk shows the file it is reading or writing; with OpenClaw, Codex, Hermes, OpenCode, Claude Code and Antigravity you can also edit text files.",
          "**Chat.** Talk to one agent or a whole group, with files and voice input.",
          "**Approvals and permissions.** Requests waiting for you appear in the office; Codex and Claude Code agents have their own permission settings.",
          "**Agent PC.** The files of each agent, live; how far you can open or edit them depends on the agent tool.",
          "**Organisation.** Projects, meetings, a skills library and teams that group agents.",
          "**Languages.** English, Spanish, Brazilian Portuguese, Chinese, Japanese, Hindi, German, Korean, Russian, French, Indonesian and Thai."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Approve from one page.** Watch for a waiting request in the office, click the agent and answer in the chat window.",
          "**Follow a file.** Click the window over a desk to open the Agent PC and follow what the agent reads and writes.",
          "**Ask several agents at once.** Start a group chat, or hold a meeting between agents."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Forgetting the OpenClaw approval.** After the first start, OpenClaw shows \"Waiting for approval\" until you run the approve command.",
          "**Using the microphone over plain http.** Per the README, browsers allow it only on https or localhost.",
          "**Expecting every agent in the demo.** With four or more providers connected, some get no desk; the chat window still lists all agents.",
          "**Updating without a backup.** The README says to back up the data volume first."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Security and Your Data",
        "content": [
          "**Without a passcode, anyone who can reach the office port, 8090 by default, can use it.** The README advises a passcode on shared networks, a private network such as Tailscale for remote access and no direct exposure to the internet.",
          "Settings and provider secrets are kept in the office's data folder. While the office is open, the server also asks GitHub about twice a day for a newer release; this can be turned off in Settings or with VO_UPDATE_CHECK=0. What your agents send to a model provider is decided by each agent tool."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "We found no privacy policy or terms page: on 1 January 2027 those addresses on myvirtualoffice.ai returned a page-not-found. The statements above come from the README and code."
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
            "App": "[Munder Difflin](/power-local-llm/munder-difflin-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free app, paid Pro / MIT Classic edition",
            "Key difference": "Desktop office running coding agents from your CLIs"
          },
          {
            "App": "[Mission Control](/power-local-llm/mission-control-review)",
            "Platforms": "macOS, Windows, Linux",
            "Price / license": "Free / MIT",
            "Key difference": "Dashboard to dispatch tasks, review runs, track spend"
          },
          {
            "App": "[Paperclip](/power-local-llm/paperclip-review)",
            "Platforms": "Self-hosted, browser",
            "Price / license": "Free / MIT",
            "Key difference": "Control plane with org chart, goals, budgets and approvals"
          }
        ],
        "note": "Facts from each app’s PromptQuorum entry."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I use My Virtual Office without OpenClaw?",
            "a": "Yes. OpenClaw is one of several providers; Hermes, Codex, OpenCode and others connect from the Agent Providers window."
          },
          {
            "q": "Is My Virtual Office open source if there is a paid key?",
            "a": "The code is published under an open-source licence. The key unlocks premium features of the self-hosted app."
          },
          {
            "q": "Does My Virtual Office run on a Raspberry Pi?",
            "a": "The README says ARM64 images cover such boards; the optional agent browser recipe is x86_64 only."
          },
          {
            "q": "How do I update My Virtual Office?",
            "a": "Back up the data volume, then run docker compose pull virtual-office and docker compose up -d virtual-office."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "My Virtual Office suits people who already run agent tools and want to watch and steer them from a single page. The free demo is the easy way to see whether that view helps you; without an agent tool already running, there is little for it to show."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[myvirtualoffice.ai](https://myvirtualoffice.ai/): product description, price and plans, read 1 January 2027.",
          "[README](https://github.com/eliautobot/my-virtual-office#readme): install steps, demo limits, security and features, read 1 January 2027.",
          "[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py): demo limits and licence activation code, read 25 December 2026.",
          "[Release notes 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md): current release and known limits, read 1 January 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Munder Difflin](/power-local-llm/munder-difflin-review) — another office-style view of coding agents.",
          "[Mission Control](/power-local-llm/mission-control-review) — a dashboard for dispatching and reviewing agent tasks.",
          "[Paperclip](/power-local-llm/paperclip-review) — a control plane with budgets and approvals.",
          "[OpenClaw](/power-local-llm/openclaw-review) — one of the agent tools the office connects to.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "author": authorRef(),
      "headline": "My Virtual Office Review: Watch AI Agents Work Live in 3D",
      "description": "My Virtual Office shows your AI agents at work in a 2D or 3D browser office, live. Free demo for up to 3 agents; setup, price and security explained.",
      "url": "https://www.promptquorum.com/power-local-llm/my-virtual-office-review",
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
        "audienceType": "People running AI agent tools who want one self-hosted view of them"
      },
      "about": [
        {
          "@type": "SoftwareApplication",
          "name": "My Virtual Office",
          "url": "https://myvirtualoffice.ai/",
          "softwareVersion": "0.24.0",
          "operatingSystem": "Linux, macOS, Windows",
          "applicationCategory": "DeveloperApplication",
          "license": "https://www.gnu.org/licenses/agpl-3.0.html"
        },
        {
          "@type": "Thing",
          "name": "AI agent monitoring"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/my-virtual-office-review"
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
          "name": "My Virtual Office Review",
          "item": "https://www.promptquorum.com/power-local-llm/my-virtual-office-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "My Virtual Office Review: KI-Agenten live in 3D",
    "seoTitle": "My Virtual Office Review: KI-Agenten live in 3D",
    "intro": "[My Virtual Office](https://myvirtualoffice.ai/) ist eine selbst gehostete Web-App, die Ihre KI-Agenten als Figuren in einem Büro zeigt. Dort können Sie mit ihnen chatten und Freigaben beantworten. Ein eigenes Modell führt die App nicht aus; sie verbindet sich mit Agenten-Werkzeugen, die Sie schon nutzen.",
    "metaDescription": "My Virtual Office zeigt Ihre KI-Agenten live bei der Arbeit, im 2D- oder 3D-Büro im Browser. Gratis-Demo bis 3 Agenten; Einrichtung, Preis und Sicherheit.",
    "twitterDescription": "My Virtual Office Review: KI-Agenten live im Browser-Büro verfolgen. Einrichtung, Demo-Grenzen, Preis und Passcode.",
    "audience": "Alle, die Agenten-Werkzeuge betreiben und wissen möchten, was My Virtual Office zeigt, was der Gratis-Demo fehlt und was zuerst abzusichern ist.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "My Virtual Office Erfahrungen",
    "targetKeywords": [
      "my virtual office erfahrungen",
      "myvirtualoffice.ai",
      "my virtual office ki agenten",
      "virtuelles büro für openclaw",
      "my virtual office demo grenze",
      "selbst gehostetes agenten büro",
      "agenten dashboard lokale ki"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Raspberry Pi 5"
    ],
    "leadAnswerBlock": "**My Virtual Office zeigt live in einem 2D- oder 3D-Büro im Browser, was Ihre KI-Agenten tun, und laut Anbieter können Sie bei mehreren unterstützten Werkzeugen die Datei öffnen, an der ein Agent arbeitet.** Die Gratis-Demo reicht für bis zu 3 Agenten, für mehr brauchen Sie einen Schlüssel. Setzen Sie einen Passcode, bevor andere darauf zugreifen können.",
    "quickAnswerTop": {
      "de": {
        "question": "Führt My Virtual Office selbst KI-Modelle aus?",
        "answer": "Es zeigt die Arbeit Ihrer KI-Agenten live in einem 2D- oder 3D-Büro und führt selbst keine Modelle aus. Es verbindet sich mit Werkzeugen wie OpenClaw, Hermes, Codex oder Claude Code; ob Prompts auf eigener Hardware bleiben, hängt von deren Modellen ab.",
        "bullets": [
          "Der Quellcode führt Ollama und LM Studio als lokale Modellanbieter.",
          "Docker-Images gibt es für x86_64 und ARM64, auch für den Raspberry Pi 5.",
          "Die Oberfläche gibt es in 12 Sprachen.",
          "Das Büro lässt sich in 2D oder 3D anzeigen."
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie My Virtual Office installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist My Virtual Office?",
        "anchor": "what-is-my-virtual-office"
      },
      {
        "label": "Herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "My Virtual Office einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Unterstützung für lokale Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Was das Büro bietet",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Sicherheit und Ihre Daten",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen im Vergleich",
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
            "text": "My Virtual Office ist ein selbst gehostetes Büro im Browser, das zeigt, was Ihre KI-Agenten tun, und Chats mit ihnen erlaubt."
          },
          {
            "type": "plain-terms",
            "text": "Statt Protokolle zu lesen, sehen Sie Ihre Agenten am Schreibtisch und klicken einen an, um mit ihm zu sprechen oder einen Schritt zu erlauben."
          }
        ],
        "items": [
          "Version: 0.24.0 vom 29. Dezember 2026.",
          "Lizenz: AGPL-3.0-or-later; gewerbliche Lizenzen werden gesondert angeboten.",
          "Betrieb: Den Server betreiben Sie selbst mit Docker oder Python.",
          "Preis: Gratis-Demo bis 3 Agenten; die Website nennt einmalig $19.99 für den Early-Bird-Schlüssel."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Grundlage sind Website, README und Quellcode, gelesen am 1. Januar 2027. Von PromptQuorum nicht selbst ausprobiert."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie My Virtual Office installieren",
        "content": "**Prüfen Sie die Grenzen der Demo und worauf der Container zugreifen kann.**",
        "items": [
          "Gratis-Demo: Laut [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license) erlaubt sie 3 Agenten und sperrt Agent Studio, Büro-Editor, Cron-Jobs, SMS-Panel und Agent-Browser.",
          "Grenzen: Laut den [Hinweisen zu 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md) kann sehr kurze Arbeit (unter etwa 8 Sekunden) in der eigenen Codex-App fehlen, und Textdateien über 2 MB lassen sich nicht bearbeiten.",
          "Vorsicht: Die Docker-Compose-Datei bindet Ihren OpenClaw-Ordner und, standardmäßig mit Schreibrecht, Ihren Hermes-Ordner in den Container ein.",
          "Alternativen: [Munder Difflin](/de/power-local-llm/munder-difflin-review), [Mission Control](/de/power-local-llm/mission-control-review) oder [Paperclip](/de/power-local-llm/paperclip-review), je nachdem, ob Sie eine Büroansicht oder ein Aufgaben-Dashboard wollen.",
          "Was diese Seite ergänzt: Demo-Grenzen, Netzwerkzugriff und fehlende Rechtstexte an einer Stelle."
        ]
      },
      "overview": {
        "id": "what-is-my-virtual-office",
        "title": "Was ist My Virtual Office?",
        "content": [
          "**My Virtual Office stellt Ihre KI-Agenten auf einer als Büro gezeichneten Browserseite dar.** Laut README bewegen sie sich passend zu ihrer echten Arbeit: zum ausgeführten Befehl, zur bearbeiteten Datei oder zur erwarteten Freigabe.",
          "Die App verbindet sich mit OpenClaw, Hermes, MausBot, nanobot, Agent Zero, Paperclip, Letta, Codex, Claude Code, OpenCode und Antigravity. Teams fassen Agenten zusammen, und in Gruppenchats sprechen Sie mit mehreren gleichzeitig."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Herunterladen",
        "content": [
          "**My Virtual Office wird von GitHub mit Docker Compose oder reinem Python installiert.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Docker Compose",
            "So bekommen Sie es": "Klonen, docker compose up -d, dann /setup auf Port 8090"
          },
          {
            "Option": "Ohne Docker",
            "So bekommen Sie es": "Python 3 und Node.js 22.19 oder neuer, laut README"
          },
          {
            "Option": "Preis",
            "So bekommen Sie es": "Gratis-Demo oder der über die Website verkaufte Schlüssel"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[myvirtualoffice.ai](https://myvirtualoffice.ai/)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)"
          },
          {
            "Option": "Datenschutzerklärung",
            "So bekommen Sie es": "Keine gefunden"
          }
        ],
        "note": "Sie brauchen ein Terminal. Laut README wird der Lizenzschlüssel einmal online bei Lemon Squeezy geprüft und funktioniert dann offline. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "setup": {
        "id": "setup",
        "title": "My Virtual Office einrichten",
        "content": [
          "**Der Weg mit Docker Compose aus dem README:**"
        ],
        "numberedItems": [
          "Repository klonen: `git clone https://github.com/eliautobot/my-virtual-office.git`, dann `cd my-virtual-office`.",
          "`docker compose up -d` ausführen.",
          "`http://localhost:8090/setup` öffnen und einen Schlüssel eingeben oder für die Demo überspringen.",
          "Dem Büro einen Namen geben und die Agenten-Anbieter verbinden.",
          "Bei OpenClaw das Büro einmal mit dem angezeigten Befehl `openclaw devices approve` freigeben.",
          "Im letzten Schritt einen Passcode setzen, wenn andere den Rechner erreichen können."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Das Büro läuft auf gewöhnlichen 64-Bit-Rechnern und ARM64-Boards.**"
        ],
        "items": [
          "**Docker-Images:** x86_64 und ARM64, laut README auch Raspberry Pi 5.",
          "**Ohne Docker:** Python 3 (das Image nutzt 3.12) und Node.js 22.19 oder neuer für die Anbieter-Schicht.",
          "**Agent-Browser:** Die mitgelieferte Chrome-Einrichtung läuft nur auf x86_64.",
          "**Modelle:** Deren Hardwarebedarf hängt vom verbundenen Agenten-Werkzeug ab."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung für lokale Modelle",
        "items": [
          "**Das Büro führt kein Modell aus.** Welche Modelle antworten, legt das Agenten-Werkzeug hinter dem Schreibtisch fest.",
          "**Lokale Anbieter:** Der Quellcode führt Ollama und LM Studio als lokale Modellanbieter.",
          "**Sprache:** Diktat und Vorlesen können laut README jeden OpenAI-kompatiblen Server oder einen Whisper-Server im eigenen Netz nutzen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Was das Büro bietet",
        "content": [
          "**Diese Funktionen stammen aus README und Versionshinweisen.**"
        ],
        "items": [
          "**Die Arbeit selbst sehen.** Laut den [Hinweisen zu 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md) zeigt ein kleines Fenster über dem Schreibtisch die Datei, die ein Agent gerade liest oder schreibt; mit OpenClaw, Codex, Hermes, OpenCode, Claude Code und Antigravity können Sie Textdateien auch bearbeiten.",
          "**Chat.** Mit einem Agenten oder einer Gruppe sprechen, mit Dateien und Spracheingabe.",
          "**Freigaben und Rechte.** Offene Anfragen erscheinen im Büro; Codex- und Claude-Code-Agenten haben eigene Rechte-Einstellungen.",
          "**Agent-PC.** Die Dateien jedes Agenten, live; wie weit Sie sie öffnen oder bearbeiten können, hängt vom Agenten-Werkzeug ab.",
          "**Organisation.** Projekte, Meetings, eine Skill-Bibliothek und Teams, die Agenten gruppieren.",
          "**Sprachen.** Englisch, Spanisch, brasilianisches Portugiesisch, Chinesisch, Japanisch, Hindi, Deutsch, Koreanisch, Russisch, Französisch, Indonesisch und Thai."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Von einer Seite aus freigeben.** Auf wartende Anfragen im Büro achten, den Agenten anklicken und im Chatfenster antworten.",
          "**Einer Datei folgen.** Das Fenster über einem Schreibtisch anklicken, den Agent-PC öffnen und mitlesen, was der Agent liest und schreibt.",
          "**Mehrere Agenten gleichzeitig fragen.** Einen Gruppenchat starten oder ein Meeting der Agenten abhalten."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Die OpenClaw-Freigabe vergessen.** Nach dem ersten Start steht dort „Waiting for approval“, bis Sie den Befehl ausführen.",
          "**Das Mikrofon über einfaches http nutzen.** Laut README erlauben Browser das nur mit https oder auf localhost.",
          "**In der Demo alle Agenten erwarten.** Bei vier oder mehr Anbietern bekommen manche keinen Schreibtisch; das Chatfenster listet trotzdem alle.",
          "**Ohne Backup aktualisieren.** Das README rät, vorher das Datenvolume zu sichern."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Sicherheit und Ihre Daten",
        "content": [
          "**Ohne Passcode kann jeder, der den Port des Büros erreicht (standardmäßig 8090), es bedienen.** Die README rät in geteilten Netzen zum Passcode, für Fernzugriff zu einem privaten Netz wie Tailscale und davon ab, das Büro direkt ins Internet zu stellen.",
          "Einstellungen und Anbieter-Geheimnisse liegen im Datenordner der App. Solange das Büro geöffnet ist, fragt der Server etwa zweimal täglich bei GitHub nach einer neuen Version; das lässt sich in den Einstellungen oder mit VO_UPDATE_CHECK=0 abschalten. Was Ihre Agenten an einen Modellanbieter senden, bestimmt das jeweilige Werkzeug."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Wir haben weder Datenschutzerklärung noch Nutzungsbedingungen gefunden: Am 1. Januar 2027 meldeten diese Adressen auf myvirtualoffice.ai „Seite nicht gefunden“. Die Angaben oben stammen aus README und Code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternativen im Vergleich",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[Munder Difflin](/de/power-local-llm/munder-difflin-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "App gratis, Pro kostenpflichtig / MIT (Classic)",
            "Wichtigster Unterschied": "Desktop-Büro für Coding-Agenten aus Ihren CLIs"
          },
          {
            "App": "[Mission Control](/de/power-local-llm/mission-control-review)",
            "Plattformen": "macOS, Windows, Linux",
            "Preis / Lizenz": "Gratis / MIT",
            "Wichtigster Unterschied": "Dashboard für Aufgaben, Laufprüfung und Kosten"
          },
          {
            "App": "[Paperclip](/de/power-local-llm/paperclip-review)",
            "Plattformen": "Selbst gehostet, Browser",
            "Preis / Lizenz": "Gratis / MIT",
            "Wichtigster Unterschied": "Steuerzentrale: Organigramm, Ziele, Budgets, Freigaben"
          }
        ],
        "note": "Angaben aus den jeweiligen PromptQuorum-Einträgen."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann ich My Virtual Office ohne OpenClaw nutzen?",
            "a": "Ja. OpenClaw ist nur einer von mehreren Anbietern; Hermes, Codex, OpenCode und weitere werden im Fenster Agent Providers verbunden."
          },
          {
            "q": "Ist My Virtual Office trotz Bezahlschlüssel Open Source?",
            "a": "Der Code steht unter einer Open-Source-Lizenz. Der Schlüssel schaltet Premiumfunktionen der selbst gehosteten App frei."
          },
          {
            "q": "Läuft My Virtual Office auf dem Raspberry Pi?",
            "a": "Laut README decken die ARM64-Images solche Boards ab; das optionale Agent-Browser-Rezept läuft nur auf x86_64."
          },
          {
            "q": "Wie aktualisiere ich My Virtual Office?",
            "a": "Datenvolume sichern, dann docker compose pull virtual-office und docker compose up -d virtual-office ausführen."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "My Virtual Office passt zu Menschen, die bereits Agenten-Werkzeuge betreiben und sie von einer Seite aus beobachten und steuern möchten. Mit der Gratis-Demo sehen Sie leicht, ob Ihnen diese Ansicht hilft; ohne laufendes Agenten-Werkzeug gibt es wenig zu zeigen."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[myvirtualoffice.ai](https://myvirtualoffice.ai/): Produktbeschreibung, Preis und Pläne, gelesen am 1. Januar 2027.",
          "[README](https://github.com/eliautobot/my-virtual-office#readme): Installation, Demo-Grenzen, Sicherheit und Funktionen, gelesen am 1. Januar 2027.",
          "[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py): Demo-Grenzen und Lizenzaktivierung, gelesen am 25. Dezember 2026.",
          "[Release Notes 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md): aktuelle Version und bekannte Grenzen, gelesen am 1. Januar 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Munder Difflin](/de/power-local-llm/munder-difflin-review) — eine weitere Büroansicht für Coding-Agenten.",
          "[Mission Control](/de/power-local-llm/mission-control-review) — ein Dashboard zum Verteilen und Prüfen von Agentenaufgaben.",
          "[Paperclip](/de/power-local-llm/paperclip-review) — eine Steuerzentrale mit Budgets und Freigaben.",
          "[OpenClaw](/de/power-local-llm/openclaw-review) — eines der Werkzeuge, mit denen sich das Büro verbindet.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der vollständige Katalog lokaler KI-Werkzeuge."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "My Virtual Office Review : vos agents IA en direct en 3D",
    "seoTitle": "My Virtual Office Review : vos agents IA en direct en 3D",
    "intro": "[My Virtual Office](https://myvirtualoffice.ai/) est une application web auto-hébergée qui affiche vos agents IA comme des personnages dans un bureau, où vous pouvez leur parler et répondre à leurs demandes de validation. Elle n’exécute aucun modèle : elle se connecte aux outils d’agents que vous utilisez déjà.",
    "metaDescription": "My Virtual Office montre vos agents IA en direct dans un bureau 2D ou 3D dans le navigateur. Démo gratuite jusqu’à 3 agents ; installation et prix.",
    "twitterDescription": "My Virtual Office Review : suivez vos agents IA en direct dans un bureau virtuel. Installation, limites de la démo, prix et code d’accès.",
    "audience": "Les utilisateurs d’outils d’agents IA qui veulent savoir ce que montre My Virtual Office, ce que la démo n’inclut pas et ce qu’il faut sécuriser d’abord.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis My Virtual Office",
    "targetKeywords": [
      "avis my virtual office",
      "myvirtualoffice.ai",
      "my virtual office agents ia",
      "bureau virtuel pour openclaw",
      "limite démo my virtual office",
      "bureau d’agents auto-hébergé",
      "tableau de bord agents ia locale"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Raspberry Pi 5"
    ],
    "leadAnswerBlock": "**My Virtual Office montre en direct, dans un bureau 2D ou 3D dans le navigateur, ce que font vos agents IA et, selon l’éditeur, avec plusieurs outils pris en charge vous pouvez ouvrir le fichier sur lequel travaille un agent.** La démo gratuite couvre jusqu’à 3 agents ; au-delà, il faut une clé payante. Définissez un code d’accès avant que d’autres puissent y accéder.",
    "quickAnswerTop": {
      "fr": {
        "question": "My Virtual Office exécute-t-il des modèles d’IA ?",
        "answer": "Il montre en direct le travail de vos agents IA dans un bureau 2D ou 3D et n’exécute lui-même aucun modèle. Il se connecte à des outils comme OpenClaw, Hermes, Codex ou Claude Code ; selon leurs modèles, vos prompts restent ou non sur votre matériel.",
        "bullets": [
          "Le code source désigne Ollama et LM Studio comme fournisseurs de modèles locaux.",
          "Des images Docker existent pour x86_64 et ARM64, dont le Raspberry Pi 5.",
          "L’interface est proposée en 12 langues.",
          "Le bureau s’affiche en 2D ou en 3D."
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
        "label": "Avant d’installer My Virtual Office",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que My Virtual Office ?",
        "anchor": "what-is-my-virtual-office"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Installer My Virtual Office",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Ce que propose le bureau",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’usage",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Sécurité et vos données",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives et concurrents",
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
            "text": "My Virtual Office est un bureau auto-hébergé dans le navigateur qui montre l’activité de vos agents IA et permet de leur parler."
          },
          {
            "type": "plain-terms",
            "text": "Au lieu de lire des journaux, vous voyez vos agents à leur poste et en cliquez un pour lui parler ou valider une étape."
          }
        ],
        "items": [
          "Version : 0.24.0 du 29 décembre 2026.",
          "Licence : AGPL-3.0-or-later, avec une licence commerciale proposée à part.",
          "Hébergement : vous faites tourner le serveur vous-même avec Docker ou Python.",
          "Prix : démo gratuite jusqu’à 3 agents ; le site affiche $19.99 en une fois pour la clé Early Bird."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après le site, le README et le code source, lus le 1er janvier 2027. Non testé en pratique par PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer My Virtual Office",
        "content": "**Vérifiez les limites de la démo et ce que le conteneur peut atteindre sur votre machine.**",
        "items": [
          "Démo gratuite : selon le [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license), elle accepte 3 agents et verrouille Agent Studio, l’éditeur de bureau, les tâches cron, le panneau SMS et le navigateur d’agent.",
          "Limites : selon les [notes 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md), un travail très court (moins de 8 secondes environ) dans l’application Codex peut passer inaperçu, et les fichiers texte de plus de 2 MB ne se modifient pas.",
          "Prudence : le fichier Docker Compose monte dans le conteneur votre dossier OpenClaw et, en lecture-écriture par défaut, votre dossier Hermes.",
          "Alternatives : [Munder Difflin](/fr/power-local-llm/munder-difflin-review), [Mission Control](/fr/power-local-llm/mission-control-review) ou [Paperclip](/fr/power-local-llm/paperclip-review), selon que vous voulez une vue bureau ou un tableau de tâches.",
          "Ce que cette page ajoute : limites de la démo, exposition réseau et pages légales absentes au même endroit."
        ]
      },
      "overview": {
        "id": "what-is-my-virtual-office",
        "title": "Qu’est-ce que My Virtual Office ?",
        "content": [
          "**My Virtual Office réunit vos agents IA sur une page web dessinée comme un bureau.** Selon le README, ils bougent d’après leur travail réel : la commande lancée, le fichier modifié ou la validation attendue.",
          "Il se connecte à OpenClaw, Hermes, MausBot, nanobot, Agent Zero, Paperclip, Letta, Codex, Claude Code, OpenCode et Antigravity. Les équipes regroupent les agents, et les discussions de groupe permettent de parler à plusieurs à la fois."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Téléchargement",
        "content": [
          "**My Virtual Office s’installe depuis GitHub avec Docker Compose ou Python seul.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Docker Compose",
            "Comment l’obtenir": "Cloner, docker compose up -d, puis /setup sur le port 8090"
          },
          {
            "Option": "Sans Docker",
            "Comment l’obtenir": "Python 3 et Node.js 22.19 ou plus récent, selon le README"
          },
          {
            "Option": "Prix",
            "Comment l’obtenir": "Démo gratuite, ou la clé vendue via le site"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[myvirtualoffice.ai](https://myvirtualoffice.ai/)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)"
          },
          {
            "Option": "Politique de confidentialité",
            "Comment l’obtenir": "Aucune trouvée"
          }
        ],
        "note": "Un terminal est nécessaire. Selon le README, la clé est vérifiée une fois en ligne auprès de Lemon Squeezy puis fonctionne hors ligne. Prix en dollars US ; les prix en France peuvent varier."
      },
      "setup": {
        "id": "setup",
        "title": "Installer My Virtual Office",
        "content": [
          "**La voie Docker Compose décrite dans le README :**"
        ],
        "numberedItems": [
          "Cloner le dépôt : `git clone https://github.com/eliautobot/my-virtual-office.git`, puis `cd my-virtual-office`.",
          "Lancer `docker compose up -d`.",
          "Ouvrir `http://localhost:8090/setup` et saisir une clé, ou passer pour utiliser la démo.",
          "Nommer le bureau et connecter vos fournisseurs d’agents.",
          "Avec OpenClaw, approuver le bureau une fois avec la commande `openclaw devices approve` affichée.",
          "Définir un code d’accès à la dernière étape si d’autres peuvent atteindre la machine."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "content": [
          "**Le bureau tourne sur des machines 64 bits courantes et des cartes ARM64.**"
        ],
        "items": [
          "**Images Docker :** x86_64 et ARM64, Raspberry Pi 5 compris, selon le README.",
          "**Sans Docker :** Python 3 (l’image utilise 3.12) et Node.js 22.19 ou plus récent pour la couche des fournisseurs.",
          "**Navigateur d’agent :** la configuration Chrome fournie fonctionne uniquement sur x86_64.",
          "**Modèles :** leurs besoins matériels dépendent de l’outil d’agent connecté."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "items": [
          "**Le bureau n’exécute aucun modèle.** Les modèles qui répondent sont choisis dans l’outil d’agent derrière chaque bureau.",
          "**Fournisseurs locaux :** le code source classe Ollama et LM Studio parmi les fournisseurs de modèles locaux.",
          "**Voix :** la dictée et la lecture peuvent utiliser tout serveur compatible OpenAI ou un serveur Whisper sur votre réseau, selon le README."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Ce que propose le bureau",
        "content": [
          "**Ces fonctions viennent du README et des notes de version.**"
        ],
        "items": [
          "**Voir le travail lui-même.** Selon les [notes 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md), une petite fenêtre au-dessus du bureau d’un agent affiche le fichier qu’il lit ou écrit ; avec OpenClaw, Codex, Hermes, OpenCode, Claude Code et Antigravity, vous pouvez aussi modifier les fichiers texte.",
          "**Discussion.** Parlez à un agent ou à un groupe, avec fichiers et dictée.",
          "**Validations et droits.** Les demandes en attente apparaissent dans le bureau ; les agents Codex et Claude Code ont leurs propres réglages de droits.",
          "**PC de l’agent.** Les fichiers de chaque agent, en direct ; ce que vous pouvez ouvrir ou modifier dépend de l’outil d’agent.",
          "**Organisation.** Projets, réunions, bibliothèque de compétences et équipes qui regroupent les agents.",
          "**Langues.** Anglais, espagnol, portugais du Brésil, chinois, japonais, hindi, allemand, coréen, russe, français, indonésien et thaï."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’usage",
        "items": [
          "**Valider depuis une seule page.** Repérez une demande en attente, cliquez sur l’agent et répondez dans la fenêtre de discussion.",
          "**Suivre un fichier.** Cliquez sur la fenêtre au-dessus d’un bureau pour ouvrir le PC de l’agent et suivre ce qu’il lit et écrit.",
          "**Interroger plusieurs agents.** Lancez une discussion de groupe ou une réunion entre agents."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Oublier l’approbation OpenClaw.** Après le premier démarrage, « Waiting for approval » reste affiché tant que la commande n’est pas lancée.",
          "**Utiliser le micro en http simple.** Selon le README, les navigateurs ne l’autorisent qu’en https ou sur localhost.",
          "**Attendre tous les agents dans la démo.** Avec quatre fournisseurs ou plus, certains n’ont pas de bureau ; la fenêtre de discussion les liste tous.",
          "**Mettre à jour sans sauvegarde.** Le README demande de sauvegarder d’abord le volume de données."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Sécurité et vos données",
        "content": [
          "**Sans code d’accès, toute personne qui atteint le port du bureau, 8090 par défaut, peut l’utiliser.** Le README conseille un code sur un réseau partagé, un réseau privé comme Tailscale pour l’accès distant et aucune exposition directe à internet.",
          "Les réglages et secrets des fournisseurs restent dans le dossier de données. Tant que le bureau est ouvert, le serveur demande aussi à GitHub environ deux fois par jour s’il existe une version plus récente ; cela se désactive dans les réglages ou avec VO_UPDATE_CHECK=0. Ce que vos agents envoient à un fournisseur de modèle dépend de chaque outil."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nous n’avons trouvé ni politique de confidentialité ni conditions : le 1er janvier 2027, ces adresses sur myvirtualoffice.ai renvoyaient « page introuvable ». Les indications ci-dessus viennent du README et du code."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Alternatives et concurrents",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[Munder Difflin](/fr/power-local-llm/munder-difflin-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Application gratuite, Pro payant / MIT (Classic)",
            "Différence principale": "App de bureau pour des agents de code depuis vos CLI"
          },
          {
            "Application": "[Mission Control](/fr/power-local-llm/mission-control-review)",
            "Plateformes": "macOS, Windows, Linux",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Tableau de bord : tâches, exécutions et coûts"
          },
          {
            "Application": "[Paperclip](/fr/power-local-llm/paperclip-review)",
            "Plateformes": "Auto-hébergé, navigateur",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Pilotage : organigramme, objectifs, budgets, validations"
          }
        ],
        "note": "Informations issues des fiches PromptQuorum de chaque application."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Peut-on utiliser My Virtual Office sans OpenClaw ?",
            "a": "Oui. OpenClaw n’est qu’un fournisseur parmi d’autres ; Hermes, Codex, OpenCode et les autres se connectent dans la fenêtre Agent Providers."
          },
          {
            "q": "My Virtual Office est-il open source malgré la clé payante ?",
            "a": "Le code est publié sous une licence open source. La clé débloque les fonctions premium de l’application auto-hébergée."
          },
          {
            "q": "My Virtual Office tourne-t-il sur Raspberry Pi ?",
            "a": "Selon le README, les images ARM64 couvrent ce type de carte ; la recette facultative du navigateur d’agent est réservée à x86_64."
          },
          {
            "q": "Comment mettre à jour My Virtual Office ?",
            "a": "Sauvegardez le volume de données, puis lancez docker compose pull virtual-office et docker compose up -d virtual-office."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "My Virtual Office convient à ceux qui font déjà tourner des outils d’agents et veulent les suivre et les piloter depuis une seule page. La démo gratuite permet de voir facilement si cette vue vous aide ; sans outil d’agent en marche, il a peu à montrer."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[myvirtualoffice.ai](https://myvirtualoffice.ai/) : description, prix et formules, lus le 1er janvier 2027.",
          "[README](https://github.com/eliautobot/my-virtual-office#readme) : installation, limites de la démo, sécurité et fonctions, lus le 1er janvier 2027.",
          "[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py) : limites de la démo et activation de licence, lu le 25 décembre 2026.",
          "[Notes 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md) : version actuelle et limites connues, lues le 1er janvier 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Munder Difflin](/fr/power-local-llm/munder-difflin-review) — une autre vue bureau pour agents de code.",
          "[Mission Control](/fr/power-local-llm/mission-control-review) — un tableau de bord pour répartir et relire les tâches.",
          "[Paperclip](/fr/power-local-llm/paperclip-review) — un centre de pilotage avec budgets et validations.",
          "[OpenClaw](/fr/power-local-llm/openclaw-review) — l’un des outils auxquels le bureau se connecte.",
          "[Répertoire des logiciels LLM locaux](/fr/directory) — le catalogue complet des outils d’IA locale."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "My Virtual Office Review: tus agentes de IA en vivo en 3D",
    "seoTitle": "My Virtual Office Review: tus agentes de IA en vivo en 3D",
    "intro": "[My Virtual Office](https://myvirtualoffice.ai/) es una aplicación web autoalojada que muestra tus agentes de IA como personajes en una oficina, donde puedes hablar con ellos y responder a sus solicitudes de aprobación. No ejecuta ningún modelo: se conecta a las herramientas de agentes que ya usas.",
    "metaDescription": "My Virtual Office muestra a tus agentes de IA trabajando en vivo en una oficina 2D o 3D en el navegador. Demo gratis hasta 3 agentes; instalación y precio.",
    "twitterDescription": "My Virtual Office Review: sigue a tus agentes de IA en vivo en una oficina virtual. Instalación, límites de la demo, precio y código de acceso.",
    "audience": "Quienes usan herramientas de agentes de IA y quieren saber qué muestra My Virtual Office, qué deja fuera la demo y qué proteger primero.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña My Virtual Office",
    "targetKeywords": [
      "my virtual office reseña",
      "myvirtualoffice.ai",
      "my virtual office agentes ia",
      "oficina virtual para openclaw",
      "límite demo my virtual office",
      "oficina de agentes autoalojada",
      "panel de agentes ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Raspberry Pi 5"
    ],
    "leadAnswerBlock": "**My Virtual Office muestra en vivo, en una oficina 2D o 3D en el navegador, qué hacen tus agentes de IA y, según el desarrollador, con varias herramientas compatibles puedes abrir el archivo en el que trabaja un agente.** La demo gratis llega hasta 3 agentes; para más hace falta una clave de pago. Pon un código de acceso antes de que otros puedan llegar a ella.",
    "quickAnswerTop": {
      "es": {
        "question": "¿My Virtual Office ejecuta modelos de IA?",
        "answer": "Muestra en directo el trabajo de tus agentes de IA en una oficina 2D o 3D y no ejecuta modelos por sí mismo. Se conecta a herramientas como OpenClaw, Hermes, Codex o Claude Code; que los prompts sigan en tu hardware depende de sus modelos.",
        "bullets": [
          "El código fuente marca Ollama y LM Studio como proveedores de modelos locales.",
          "Hay imágenes Docker para x86_64 y ARM64, incluida la Raspberry Pi 5.",
          "La interfaz está en 12 idiomas.",
          "La oficina se puede ver en 2D o en 3D."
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
        "label": "Antes de instalar My Virtual Office",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es My Virtual Office?",
        "anchor": "what-is-my-virtual-office"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar My Virtual Office",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Qué ofrece la oficina",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Seguridad y tus datos",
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
            "text": "My Virtual Office es una oficina autoalojada en el navegador que muestra qué hacen tus agentes de IA y permite hablar con ellos."
          },
          {
            "type": "plain-terms",
            "text": "En vez de leer registros, ves a tus agentes en su mesa y haces clic en uno para hablarle o aprobar un paso."
          }
        ],
        "items": [
          "Versión: 0.24.0 del 29 de diciembre de 2026.",
          "Licencia: AGPL-3.0-or-later, con licencia comercial aparte.",
          "Alojamiento: tú ejecutas el servidor con Docker o Python.",
          "Precio: demo gratis hasta 3 agentes; el sitio indica $19.99 en un solo pago por la clave Early Bird."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado en el sitio, el README y el código fuente, leídos el 1 de enero de 2027. PromptQuorum no lo ha probado en la práctica."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar My Virtual Office",
        "content": "**Revisa los límites de la demo y a qué puede acceder el contenedor en tu equipo.**",
        "items": [
          "Demo gratis: según el [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license), admite 3 agentes y bloquea Agent Studio, el editor de oficina, las tareas cron, el panel SMS y el navegador del agente.",
          "Límites: según las [notas 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md), un trabajo muy corto (menos de unos 8 segundos) en la app de Codex puede pasar inadvertido, y los textos de más de 2 MB no se pueden editar.",
          "Cuidado: el archivo Docker Compose monta en el contenedor tu carpeta de OpenClaw y, con lectura y escritura por defecto, la de Hermes.",
          "Alternativas: [Munder Difflin](/es/power-local-llm/munder-difflin-review), [Mission Control](/es/power-local-llm/mission-control-review) o [Paperclip](/es/power-local-llm/paperclip-review), según quieras una vista de oficina o un panel de tareas.",
          "Qué aporta esta página: límites de la demo, exposición en red y ausencia de textos legales en un solo sitio."
        ]
      },
      "overview": {
        "id": "what-is-my-virtual-office",
        "title": "¿Qué es My Virtual Office?",
        "content": [
          "**My Virtual Office reúne tus agentes de IA en una página del navegador dibujada como oficina.** Según el README, se mueven según su trabajo real: la orden que ejecutan, el archivo que editan o la aprobación que esperan.",
          "Se conecta a OpenClaw, Hermes, MausBot, nanobot, Agent Zero, Paperclip, Letta, Codex, Claude Code, OpenCode y Antigravity. Los equipos agrupan agentes, y los chats de grupo permiten hablar con varios a la vez."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**My Virtual Office se instala desde GitHub con Docker Compose o solo con Python.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Docker Compose",
            "Cómo obtenerlo": "Clona, docker compose up -d y abre /setup en el puerto 8090"
          },
          {
            "Opción": "Sin Docker",
            "Cómo obtenerlo": "Python 3 y Node.js 22.19 o posterior, según el README"
          },
          {
            "Opción": "Precio",
            "Cómo obtenerlo": "Demo gratis, o la clave que se vende en el sitio"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[myvirtualoffice.ai](https://myvirtualoffice.ai/)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)"
          },
          {
            "Opción": "Política de privacidad",
            "Cómo obtenerlo": "No se encontró"
          }
        ],
        "note": "Necesitas una terminal. Según el README, la clave se comprueba una vez en línea con Lemon Squeezy y después funciona sin conexión. Los precios en tu país pueden variar según impuestos locales."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar My Virtual Office",
        "content": [
          "**La vía con Docker Compose del README:**"
        ],
        "numberedItems": [
          "Clona el repositorio: `git clone https://github.com/eliautobot/my-virtual-office.git` y luego `cd my-virtual-office`.",
          "Ejecuta `docker compose up -d`.",
          "Abre `http://localhost:8090/setup` e introduce una clave, o sáltalo para usar la demo.",
          "Pon nombre a la oficina y conecta tus proveedores de agentes.",
          "Con OpenClaw, aprueba la oficina una vez con el comando `openclaw devices approve` que se muestra.",
          "En el último paso pon un código de acceso si otros pueden llegar al equipo."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**La oficina funciona en equipos de 64 bits corrientes y placas ARM64.**"
        ],
        "items": [
          "**Imágenes Docker:** x86_64 y ARM64, incluida la Raspberry Pi 5, según el README.",
          "**Sin Docker:** Python 3 (la imagen usa 3.12) y Node.js 22.19 o posterior para la capa de proveedores.",
          "**Navegador del agente:** la configuración de Chrome incluida solo funciona en x86_64.",
          "**Modelos:** sus requisitos dependen de la herramienta de agentes que conectes."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "items": [
          "**La oficina no ejecuta ningún modelo.** Qué modelos responden se decide en la herramienta de agentes de cada escritorio.",
          "**Proveedores locales:** el código fuente clasifica Ollama y LM Studio como proveedores de modelos locales.",
          "**Voz:** el dictado y la lectura en voz alta pueden usar cualquier servidor compatible con OpenAI o un servidor Whisper en tu red, según el README."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Qué ofrece la oficina",
        "content": [
          "**Estas funciones proceden del README y las notas de versión.**"
        ],
        "items": [
          "**Ver el trabajo en sí.** Según las [notas 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md), una pequeña ventana sobre el escritorio de un agente muestra el archivo que lee o escribe; con OpenClaw, Codex, Hermes, OpenCode, Claude Code y Antigravity también puedes editar archivos de texto.",
          "**Chat.** Habla con un agente o con un grupo, con archivos y dictado.",
          "**Aprobaciones y permisos.** Las solicitudes pendientes aparecen en la oficina; los agentes de Codex y Claude Code tienen sus propios permisos.",
          "**PC del agente.** Los archivos de cada agente, en vivo; cuánto puedes abrir o editar depende de la herramienta de agentes.",
          "**Organización.** Proyectos, reuniones, biblioteca de habilidades y equipos que agrupan agentes.",
          "**Idiomas.** Inglés, español, portugués de Brasil, chino, japonés, hindi, alemán, coreano, ruso, francés, indonesio y tailandés."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Aprobar desde una sola página.** Localiza una solicitud pendiente, haz clic en el agente y responde en el chat.",
          "**Seguir un archivo.** Haz clic en la ventana sobre un escritorio para abrir el PC del agente y seguir lo que lee y escribe.",
          "**Preguntar a varios agentes.** Abre un chat de grupo o convoca una reunión entre agentes."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Olvidar la aprobación de OpenClaw.** Tras el primer arranque aparece «Waiting for approval» hasta que ejecutas el comando.",
          "**Usar el micrófono con http simple.** Según el README, los navegadores solo lo permiten con https o en localhost.",
          "**Esperar todos los agentes en la demo.** Con cuatro proveedores o más, algunos no tienen escritorio; el chat sigue listando a todos.",
          "**Actualizar sin copia de seguridad.** El README pide respaldar antes el volumen de datos."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Seguridad y tus datos",
        "content": [
          "**Sin código de acceso, cualquiera que llegue al puerto de la oficina, 8090 por defecto, puede usarla.** El README recomienda un código en redes compartidas, una red privada como Tailscale para el acceso remoto y no exponerla directamente a internet.",
          "Los ajustes y secretos de los proveedores se guardan en la carpeta de datos. Mientras la oficina está abierta, el servidor pregunta a GitHub unas dos veces al día si hay versión nueva; se puede desactivar en Ajustes o con VO_UPDATE_CHECK=0. Lo que tus agentes envían a un proveedor de modelos lo decide cada herramienta."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No encontramos política de privacidad ni condiciones: el 1 de enero de 2027 esas direcciones de myvirtualoffice.ai devolvían «página no encontrada». Lo anterior procede del README y del código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "[Munder Difflin](/es/power-local-llm/munder-difflin-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "App gratis, Pro de pago / MIT (Classic)",
            "Diferencia principal": "Oficina de escritorio con agentes de código de tus CLI"
          },
          {
            "Aplicación": "[Mission Control](/es/power-local-llm/mission-control-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Panel de tareas, ejecuciones y gasto"
          },
          {
            "Aplicación": "[Paperclip](/es/power-local-llm/paperclip-review)",
            "Plataformas": "Autoalojada, navegador",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Organigrama, objetivos, presupuestos y aprobaciones"
          }
        ],
        "note": "Datos de las fichas de PromptQuorum de cada app."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usar My Virtual Office sin OpenClaw?",
            "a": "Sí. OpenClaw es uno de varios proveedores; Hermes, Codex, OpenCode y otros se conectan en la ventana Agent Providers."
          },
          {
            "q": "¿My Virtual Office es de código abierto aunque haya clave de pago?",
            "a": "El código se publica con una licencia de código abierto. La clave desbloquea funciones premium de la app autoalojada."
          },
          {
            "q": "¿My Virtual Office funciona en Raspberry Pi?",
            "a": "Según el README, las imágenes ARM64 cubren ese tipo de placa; la receta opcional del navegador del agente es solo para x86_64."
          },
          {
            "q": "¿Cómo actualizo My Virtual Office?",
            "a": "Haz copia del volumen de datos y ejecuta docker compose pull virtual-office y docker compose up -d virtual-office."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "My Virtual Office encaja con quienes ya usan herramientas de agentes y quieren verlos y dirigirlos desde una sola página. La demo gratis permite comprobar fácilmente si esa vista te ayuda; sin una herramienta de agentes en marcha, hay poco que mostrar."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[myvirtualoffice.ai](https://myvirtualoffice.ai/): descripción, precio y planes, leídos el 1 de enero de 2027.",
          "[README](https://github.com/eliautobot/my-virtual-office#readme): instalación, límites de la demo, seguridad y funciones, leídos el 1 de enero de 2027.",
          "[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py): límites de la demo y activación de licencia, leído el 25 de diciembre de 2026.",
          "[Notas 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md): versión actual y límites conocidos, leídas el 1 de enero de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Munder Difflin](/es/power-local-llm/munder-difflin-review) — otra vista de oficina para agentes de programación.",
          "[Mission Control](/es/power-local-llm/mission-control-review) — un panel para repartir y revisar tareas de agentes.",
          "[Paperclip](/es/power-local-llm/paperclip-review) — un centro de control con presupuestos y aprobaciones.",
          "[OpenClaw](/es/power-local-llm/openclaw-review) — una de las herramientas a las que se conecta la oficina.",
          "[Directorio de software LLM local](/es/directory) — el catálogo completo de herramientas de IA local."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "My Virtual Office Review: seus agentes de IA ao vivo em 3D",
    "seoTitle": "My Virtual Office Review: seus agentes de IA ao vivo em 3D",
    "intro": "O [My Virtual Office](https://myvirtualoffice.ai/) é um aplicativo web auto-hospedado que mostra seus agentes de IA como personagens em um escritório, onde você conversa com eles e responde a pedidos de aprovação. Ele não executa nenhum modelo: conecta-se às ferramentas de agentes que você já usa.",
    "metaDescription": "O My Virtual Office mostra seus agentes de IA trabalhando ao vivo em um escritório 2D ou 3D no navegador. Demo grátis até 3 agentes; instalação e preço.",
    "twitterDescription": "My Virtual Office Review: acompanhe seus agentes de IA ao vivo em um escritório virtual. Instalação, limites da demo, preço e senha.",
    "audience": "Quem usa ferramentas de agentes de IA e quer saber o que o My Virtual Office mostra, o que a demo deixa de fora e o que proteger primeiro.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise My Virtual Office",
    "targetKeywords": [
      "my virtual office análise",
      "myvirtualoffice.ai",
      "my virtual office agentes de ia",
      "escritório virtual para openclaw",
      "limite da demo my virtual office",
      "escritório de agentes auto-hospedado",
      "painel de agentes ia local"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Raspberry Pi 5"
    ],
    "leadAnswerBlock": "**O My Virtual Office mostra ao vivo, em um escritório 2D ou 3D no navegador, o que seus agentes de IA estão fazendo e, segundo o desenvolvedor, com várias ferramentas compatíveis você pode abrir o arquivo em que um agente trabalha.** A demo grátis vai até 3 agentes; para mais é preciso uma chave paga. Defina uma senha de acesso antes que outras pessoas alcancem o escritório.",
    "quickAnswerTop": {
      "pt": {
        "question": "O My Virtual Office executa modelos de IA?",
        "answer": "Ele mostra ao vivo o trabalho dos seus agentes de IA em um escritório 2D ou 3D e não executa modelos por conta própria. Conecta-se a ferramentas como OpenClaw, Hermes, Codex ou Claude Code; se os prompts ficam no seu hardware depende dos modelos delas.",
        "bullets": [
          "O código-fonte identifica Ollama e LM Studio como provedores de modelos locais.",
          "Há imagens Docker para x86_64 e ARM64, incluindo o Raspberry Pi 5.",
          "A interface vem em 12 idiomas.",
          "O escritório pode ser exibido em 2D ou 3D."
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
        "label": "Antes de instalar o My Virtual Office",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o My Virtual Office?",
        "anchor": "what-is-my-virtual-office"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o My Virtual Office",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "O que o escritório oferece",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Segurança e seus dados",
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
            "text": "O My Virtual Office é um escritório auto-hospedado no navegador que mostra o que seus agentes de IA fazem e permite conversar com eles."
          },
          {
            "type": "plain-terms",
            "text": "Em vez de ler logs, você vê seus agentes nas mesas e clica em um para falar com ele ou aprovar um passo."
          }
        ],
        "items": [
          "Versão: 0.24.0, de 29 de dezembro de 2026.",
          "Licença: AGPL-3.0-or-later, com licença comercial à parte.",
          "Hospedagem: você roda o servidor com Docker ou Python.",
          "Preço: demo grátis até 3 agentes; o site informa $19.99 em pagamento único pela chave Early Bird."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado no site, no README e no código-fonte, lidos em 1º de janeiro de 2027. Não testado na prática pela PromptQuorum."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o My Virtual Office",
        "content": "**Confira os limites da demo e o que o contêiner pode acessar na sua máquina.**",
        "items": [
          "Demo grátis: segundo o [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license), aceita 3 agentes e bloqueia o Agent Studio, o editor do escritório, as tarefas cron, o painel de SMS e o navegador do agente.",
          "Limites: segundo as [notas da 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md), um trabalho muito curto (menos de uns 8 segundos) no app do Codex pode passar despercebido, e textos acima de 2 MB não podem ser editados.",
          "Atenção: o arquivo Docker Compose monta no contêiner a sua pasta do OpenClaw e, com leitura e escrita por padrão, a pasta do Hermes.",
          "Alternativas: [Munder Difflin](/pt/power-local-llm/munder-difflin-review), [Mission Control](/pt/power-local-llm/mission-control-review) ou [Paperclip](/pt/power-local-llm/paperclip-review), conforme você queira uma visão de escritório ou um painel de tarefas.",
          "O que esta página acrescenta: limites da demo, exposição na rede e falta de textos legais em um só lugar."
        ]
      },
      "overview": {
        "id": "what-is-my-virtual-office",
        "title": "O que é o My Virtual Office?",
        "content": [
          "**O My Virtual Office reúne seus agentes de IA em uma página do navegador desenhada como escritório.** Segundo o README, eles se movem conforme o trabalho real: o comando que executam, o arquivo que editam ou a aprovação que aguardam.",
          "Ele se conecta a OpenClaw, Hermes, MausBot, nanobot, Agent Zero, Paperclip, Letta, Codex, Claude Code, OpenCode e Antigravity. Equipes agrupam agentes, e os chats em grupo permitem falar com vários de uma vez."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**O My Virtual Office é instalado a partir do GitHub com Docker Compose ou só com Python.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Docker Compose",
            "Como obter": "Clone, rode docker compose up -d, abra /setup na porta 8090"
          },
          {
            "Opção": "Sem Docker",
            "Como obter": "Python 3 e Node.js 22.19 ou mais novo, segundo o README"
          },
          {
            "Opção": "Preço",
            "Como obter": "Demo grátis, ou a chave vendida no site"
          },
          {
            "Opção": "Site",
            "Como obter": "[myvirtualoffice.ai](https://myvirtualoffice.ai/)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)"
          },
          {
            "Opção": "Política de privacidade",
            "Como obter": "Nenhuma encontrada"
          }
        ],
        "note": "É preciso usar o terminal. Segundo o README, a chave é verificada uma vez on-line na Lemon Squeezy e depois funciona off-line. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o My Virtual Office",
        "content": [
          "**O caminho com Docker Compose descrito no README:**"
        ],
        "numberedItems": [
          "Clone o repositório: `git clone https://github.com/eliautobot/my-virtual-office.git` e depois `cd my-virtual-office`.",
          "Execute `docker compose up -d`.",
          "Abra `http://localhost:8090/setup` e informe uma chave, ou pule para usar a demo.",
          "Dê um nome ao escritório e conecte seus provedores de agentes.",
          "Com o OpenClaw, aprove o escritório uma vez com o comando `openclaw devices approve` exibido.",
          "No último passo, defina uma senha se outras pessoas puderem acessar a máquina."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "content": [
          "**O escritório roda em computadores comuns de 64 bits e placas ARM64.**"
        ],
        "items": [
          "**Imagens Docker:** x86_64 e ARM64, inclusive Raspberry Pi 5, segundo o README.",
          "**Sem Docker:** Python 3 (a imagem usa 3.12) e Node.js 22.19 ou mais recente para a camada de provedores.",
          "**Navegador do agente:** a configuração de Chrome incluída só funciona em x86_64.",
          "**Modelos:** as exigências dependem da ferramenta de agentes conectada."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "**O escritório não executa nenhum modelo.** Quais modelos respondem é definido na ferramenta de agentes de cada mesa.",
          "**Provedores locais:** o código-fonte classifica Ollama e LM Studio como provedores de modelos locais.",
          "**Voz:** ditado e leitura em voz alta podem usar qualquer servidor compatível com OpenAI ou um servidor Whisper na sua rede, segundo o README."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "O que o escritório oferece",
        "content": [
          "**Estes recursos vêm do README e das notas de versão.**"
        ],
        "items": [
          "**Veja o próprio trabalho.** Segundo as [notas da 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md), uma pequena janela sobre a mesa de um agente mostra o arquivo que ele lê ou grava; com OpenClaw, Codex, Hermes, OpenCode, Claude Code e Antigravity você também pode editar arquivos de texto.",
          "**Chat.** Converse com um agente ou um grupo, com arquivos e ditado.",
          "**Aprovações e permissões.** Os pedidos pendentes aparecem no escritório; agentes Codex e Claude Code têm permissões próprias.",
          "**PC do agente.** Os arquivos de cada agente, ao vivo; o quanto você pode abrir ou editar depende da ferramenta de agentes.",
          "**Organização.** Projetos, reuniões, biblioteca de habilidades e equipes que agrupam agentes.",
          "**Idiomas.** Inglês, espanhol, português do Brasil, chinês, japonês, híndi, alemão, coreano, russo, francês, indonésio e tailandês."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Aprovar em uma só página.** Veja um pedido pendente, clique no agente e responda no chat.",
          "**Acompanhar um arquivo.** Clique na janela sobre uma mesa para abrir o PC do agente e seguir o que ele lê e grava.",
          "**Falar com vários agentes.** Abra um chat em grupo ou faça uma reunião entre agentes."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Esquecer a aprovação do OpenClaw.** Após a primeira inicialização, aparece “Waiting for approval” até você executar o comando.",
          "**Usar o microfone com http simples.** Segundo o README, os navegadores só permitem com https ou em localhost.",
          "**Esperar todos os agentes na demo.** Com quatro ou mais provedores, alguns ficam sem mesa; o chat continua listando todos.",
          "**Atualizar sem backup.** O README pede para copiar antes o volume de dados."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Segurança e seus dados",
        "content": [
          "**Sem senha, qualquer pessoa que alcance a porta do escritório, 8090 por padrão, pode usá-lo.** O README recomenda senha em redes compartilhadas, uma rede privada como Tailscale para acesso remoto e nada de exposição direta à internet.",
          "Configurações e segredos dos provedores ficam na pasta de dados. Enquanto o escritório está aberto, o servidor também consulta o GitHub cerca de duas vezes por dia por uma versão nova; dá para desligar nas configurações ou com VO_UPDATE_CHECK=0. O que seus agentes enviam a um provedor de modelo depende de cada ferramenta."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não encontramos política de privacidade nem termos: em 1º de janeiro de 2027 esses endereços no myvirtualoffice.ai retornavam “página não encontrada”. As informações acima vêm do README e do código."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "Aplicativo",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "Aplicativo": "[Munder Difflin](/pt/power-local-llm/munder-difflin-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Aplicativo grátis, Pro pago / MIT (Classic)",
            "Principal diferença": "Escritório de desktop com agentes de código das CLIs"
          },
          {
            "Aplicativo": "[Mission Control](/pt/power-local-llm/mission-control-review)",
            "Plataformas": "macOS, Windows, Linux",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Painel de tarefas, execuções e custos"
          },
          {
            "Aplicativo": "[Paperclip](/pt/power-local-llm/paperclip-review)",
            "Plataformas": "Auto-hospedado, navegador",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Central com organograma, metas, orçamentos e aprovações"
          }
        ],
        "note": "Dados das fichas da PromptQuorum de cada aplicativo."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso usar o My Virtual Office sem o OpenClaw?",
            "a": "Sim. O OpenClaw é um de vários provedores; Hermes, Codex, OpenCode e outros se conectam na janela Agent Providers."
          },
          {
            "q": "O My Virtual Office é open source mesmo com chave paga?",
            "a": "O código é publicado sob uma licença open source. A chave libera recursos premium do aplicativo auto-hospedado."
          },
          {
            "q": "O My Virtual Office roda em Raspberry Pi?",
            "a": "Segundo o README, as imagens ARM64 atendem esse tipo de placa; a receita opcional do navegador do agente é só para x86_64."
          },
          {
            "q": "Como atualizo o My Virtual Office?",
            "a": "Faça backup do volume de dados e rode docker compose pull virtual-office e docker compose up -d virtual-office."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O My Virtual Office combina com quem já usa ferramentas de agentes e quer acompanhá-los e comandá-los em uma única página. A demo grátis mostra facilmente se essa visão ajuda você; sem uma ferramenta de agentes em execução, há pouco a exibir."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[myvirtualoffice.ai](https://myvirtualoffice.ai/): descrição, preço e planos, lidos em 1º de janeiro de 2027.",
          "[README](https://github.com/eliautobot/my-virtual-office#readme): instalação, limites da demo, segurança e recursos, lidos em 1º de janeiro de 2027.",
          "[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py): limites da demo e ativação de licença, lido em 25 de dezembro de 2026.",
          "[Notas 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md): versão atual e limites conhecidos, lidas em 1º de janeiro de 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Munder Difflin](/pt/power-local-llm/munder-difflin-review) — outra visão de escritório para agentes de código.",
          "[Mission Control](/pt/power-local-llm/mission-control-review) — um painel para distribuir e revisar tarefas de agentes.",
          "[Paperclip](/pt/power-local-llm/paperclip-review) — uma central com orçamentos e aprovações.",
          "[OpenClaw](/pt/power-local-llm/openclaw-review) — uma das ferramentas às quais o escritório se conecta.",
          "[Diretório de software LLM local](/pt/directory) — o catálogo completo de ferramentas de IA local."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "My Virtual Officeレビュー：AI作業を3D表示",
    "seoTitle": "My Virtual Officeレビュー：AI作業を3D表示",
    "intro": "[My Virtual Office](https://myvirtualoffice.ai/)は、AIエージェントをオフィスの人物として表示するセルフホスト型のWebアプリで、会話や承認依頼への回答ができます。モデル自体は実行せず、すでに使っているエージェントツールに接続します。",
    "metaDescription": "My Virtual OfficeはAIエージェントの作業をブラウザの2D・3Dオフィスでライブ表示します。無料デモは3体まで。導入手順、価格、安全対策を解説。",
    "twitterDescription": "My Virtual Officeレビュー：AIエージェントの作業を仮想オフィスでライブ確認。導入、デモの制限、価格、パスコード。",
    "audience": "AIエージェントツールを使っていて、何が表示されるのか、無料デモに何がないのか、まず何を守るべきかを知りたい方向けです。",
    "readTime": "4分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "My Virtual Office レビュー",
    "targetKeywords": [
      "my virtual office レビュー",
      "myvirtualoffice.ai",
      "my virtual office aiエージェント",
      "openclaw 仮想オフィス",
      "my virtual office デモ 制限",
      "セルフホスト エージェント オフィス",
      "エージェント ダッシュボード ローカルAI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Raspberry Pi 5"
    ],
    "leadAnswerBlock": "**My Virtual Officeは、AIエージェントが今何をしているかをブラウザの2D・3Dオフィスでライブ表示し、開発元によると対応ツールの多くで、作業中のファイルも開けます。** 無料デモは3体まで、それ以上は有料キーが必要です。他の人が接続できる環境では先にパスコードを設定してください。",
    "quickAnswerTop": {
      "ja": {
        "question": "My Virtual OfficeはAIモデルを実行しますか？",
        "answer": "AIエージェントの作業を2Dまたは3Dのオフィスでライブ表示し、モデル自体は実行しません。OpenClaw、Hermes、Codex、Claude Codeなどに接続し、プロンプトが手元に残るかはそれらのモデル次第です。",
        "bullets": [
          "ソースコードはOllamaとLM Studioをローカルモデル提供元として扱っています。",
          "Dockerイメージはx86_64とARM64向けで、Raspberry Pi 5にも対応します。",
          "画面の言語は日本語を含む12言語です。",
          "オフィスは2Dでも3Dでも表示できます。"
        ],
        "updatedDate": "2027-01"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "My Virtual Officeを導入する前に",
        "anchor": "before-you-install"
      },
      {
        "label": "My Virtual Officeとは",
        "anchor": "what-is-my-virtual-office"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "My Virtual Officeの導入手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware-requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "オフィスでできること",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくあるつまずき",
        "anchor": "common-mistakes"
      },
      {
        "label": "セキュリティとデータ",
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
        "label": "結論",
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
            "text": "My Virtual Officeは、AIエージェントの作業を表示し会話できるセルフホスト型のブラウザ内オフィスです。"
          },
          {
            "type": "plain-terms",
            "text": "ログを読む代わりに、机に向かうエージェントを眺め、クリックして話しかけたり手順を承認したりします。"
          }
        ],
        "items": [
          "バージョン：2026年12月29日公開の0.24.0。",
          "ライセンス：AGPL-3.0-or-laterで、商用ライセンスは別途提供されます。",
          "運用：サーバーはDockerかPythonで自分で動かします。",
          "価格：無料デモは3体まで。公式サイトはEarly Birdキーを買い切り$19.99としています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027年1月1日に読んだ公式サイト、README、ソースコードに基づきます。PromptQuorumは実機で試していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "My Virtual Officeを導入する前に",
        "content": "**デモの制限と、コンテナがPCのどこに触れるかを確認してください。**",
        "items": [
          "無料デモ：[README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license)によると3体まで使え、Agent Studio、オフィスエディタ、cronジョブ、SMSパネル、エージェントブラウザは使えません。",
          "制限：[0.24.0の変更履歴](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md)によると、Codex側アプリでの約8秒未満の短い作業は表示されないことがあり、2 MBを超えるテキストは編集できません。",
          "注意点：Docker Composeの設定は、OpenClawのフォルダと、既定で読み書き可能なHermesのフォルダをコンテナに接続します。",
          "代替：オフィス表示かタスク管理画面かで、[Munder Difflin](/ja/power-local-llm/munder-difflin-review)、[Mission Control](/ja/power-local-llm/mission-control-review)、[Paperclip](/ja/power-local-llm/paperclip-review)があります。",
          "本ページの補足：デモの制限、ネットワーク公開、法的ページの不在を一か所にまとめています。"
        ]
      },
      "overview": {
        "id": "what-is-my-virtual-office",
        "title": "My Virtual Officeとは",
        "content": [
          "**My Virtual Officeは、AIエージェントをオフィス風に描いた1つのブラウザ画面に集めます。** READMEによると、実行中のコマンド、編集中のファイル、待っている承認といった実際の作業に合わせて動きます。",
          "OpenClaw、Hermes、MausBot、nanobot、Agent Zero、Paperclip、Letta、Codex、Claude Code、OpenCode、Antigravityに接続します。エージェントはチームにまとめられ、グループチャットで複数と同時に話せます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**My Virtual OfficeはGitHubから、Docker ComposeかPythonで導入します。**"
        ],
        "columns": [
          "項目",
          "入手方法"
        ],
        "rows": [
          {
            "項目": "Docker Compose",
            "入手方法": "複製して docker compose up -d を実行、ポート8090の /setup を開く"
          },
          {
            "項目": "Dockerなし",
            "入手方法": "READMEによるとPython 3とNode.js 22.19以降"
          },
          {
            "項目": "価格",
            "入手方法": "無料デモ、または公式サイトで販売されるキー"
          },
          {
            "項目": "公式サイト",
            "入手方法": "[myvirtualoffice.ai](https://myvirtualoffice.ai/)"
          },
          {
            "項目": "ソースコード",
            "入手方法": "[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)"
          },
          {
            "項目": "プライバシーポリシー",
            "入手方法": "見つかりません"
          }
        ],
        "note": "端末操作が必要です。READMEによると、キーはLemon Squeezyで一度だけオンライン確認し、その後はオフラインで使えます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "setup": {
        "id": "setup",
        "title": "My Virtual Officeの導入手順",
        "content": [
          "**READMEにあるDocker Composeの手順です。**"
        ],
        "numberedItems": [
          "リポジトリを取得：`git clone https://github.com/eliautobot/my-virtual-office.git`を実行し、`cd my-virtual-office`。",
          "`docker compose up -d`を実行。",
          "`http://localhost:8090/setup`を開き、キーを入力するか、デモならスキップ。",
          "オフィス名を決め、エージェントの接続先を追加。",
          "OpenClawの場合は、表示される`openclaw devices approve`コマンドで一度だけ承認。",
          "他の人が接続できる端末では、最後の手順でパスコードを設定。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "content": [
          "**一般的な64ビット機とARM64ボードで動きます。**"
        ],
        "items": [
          "**Dockerイメージ：** x86_64とARM64。READMEによるとRaspberry Pi 5も対象。",
          "**Dockerなし：** Python 3（イメージは3.12）と、接続層用にNode.js 22.19以上。",
          "**エージェントブラウザ：** 同梱のChrome構成はx86_64のみ。",
          "**モデル：** 必要な性能は接続するエージェントツール次第です。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "items": [
          "**オフィス自体はモデルを実行しません。** 応答するモデルは各机の裏のエージェントツールで決まります。",
          "**ローカルの提供元：** ソースコードはOllamaとLM Studioをローカルモデル提供元に分類しています。",
          "**音声：** READMEによると、音声入力と読み上げはOpenAI互換サーバーやネットワーク内のWhisperサーバーを使えます。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "オフィスでできること",
        "content": [
          "**以下はREADMEと変更履歴の記載です。**"
        ],
        "items": [
          "**作業そのものが見える。** [0.24.0の変更履歴](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md)によると、机の上の小さな窓にエージェントが読み書き中のファイルが表示され、OpenClaw、Codex、Hermes、OpenCode、Claude Code、Antigravityではテキストの編集もできます。",
          "**チャット。** 1体またはグループと、ファイルや音声入力を使って会話します。",
          "**承認と権限。** 待っている依頼がオフィスに表示されます。CodexとClaude Codeのエージェントには個別の権限設定があります。",
          "**エージェントPC。** 各エージェントのファイルをライブで表示します。開く・編集できる範囲はツールによって異なります。",
          "**組織管理。** プロジェクト、会議、スキルライブラリ、エージェントをまとめるチームがあります。",
          "**言語。** 英語、スペイン語、ブラジルポルトガル語、中国語、日本語、ヒンディー語、ドイツ語、韓国語、ロシア語、フランス語、インドネシア語、タイ語。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**1画面で承認。** 待機中の依頼を見つけ、エージェントをクリックしてチャットで回答。",
          "**ファイルを追う。** 机の上の窓をクリックしてエージェントPCを開き、読み書きの内容を確認。",
          "**複数に同時に質問。** グループチャットやエージェント同士の会議を開始。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくあるつまずき",
        "items": [
          "**OpenClawの承認忘れ。** 初回起動後はコマンドを実行するまで「Waiting for approval」のままです。",
          "**httpでマイクを使う。** READMEによると、ブラウザはhttpsかlocalhostでのみ許可します。",
          "**デモで全員が出ると思う。** 提供元が4つ以上あると机がないエージェントが出ます。チャット画面には全員が並びます。",
          "**バックアップなしで更新。** READMEは先にデータボリュームを保存するよう求めています。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "セキュリティとデータ",
        "content": [
          "**パスコードがないと、オフィスのポート（既定は8090）に接続できる人は誰でも操作できます。** READMEは共有ネットワークではパスコードを、外部からの接続にはTailscaleのような私設ネットワークを勧め、インターネットへの直接公開を避けるよう述べています。",
          "設定と各提供元の秘密情報はデータフォルダに保存されます。オフィスを開いている間、サーバーは1日に約2回GitHubに新しいリリースを問い合わせます。設定かVO_UPDATE_CHECK=0で停止できます。エージェントがモデル提供元に送る内容は各ツールが決めます。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "プライバシーポリシーと利用規約は見つかりませんでした。2027年1月1日の時点で、myvirtualoffice.aiの該当アドレスは「ページが見つかりません」を返しました。上記はREADMEとコードの内容です。"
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
            "アプリ": "[Munder Difflin](/ja/power-local-llm/munder-difflin-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "本体無料、Proは有料／MIT（Classic版）",
            "主な違い": "手元のCLIからコーディングエージェントのチームを動かすデスクトップのオフィス"
          },
          {
            "アプリ": "[Mission Control](/ja/power-local-llm/mission-control-review)",
            "対応環境": "macOS, Windows, Linux",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "タスクの割り当て、実行の確認、費用の追跡を行う管理画面"
          },
          {
            "アプリ": "[Paperclip](/ja/power-local-llm/paperclip-review)",
            "対応環境": "セルフホスト、ブラウザ",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "組織図、目標、予算、承認を扱う統括ツール"
          }
        ],
        "note": "各アプリのPromptQuorum掲載情報に基づきます。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "OpenClawがなくてもMy Virtual Officeは使えますか？",
            "a": "使えます。OpenClawは提供元の一つで、Hermes、Codex、OpenCodeなどもAgent Providers画面から接続できます。"
          },
          {
            "q": "有料キーがあってもMy Virtual Officeはオープンソースですか？",
            "a": "コードはオープンソースライセンスで公開されています。キーはセルフホスト版の有料機能を解除します。"
          },
          {
            "q": "My Virtual OfficeはRaspberry Piで動きますか？",
            "a": "READMEによるとARM64イメージがこうしたボードに対応します。任意のエージェントブラウザ構成はx86_64専用です。"
          },
          {
            "q": "My Virtual Officeはどう更新しますか？",
            "a": "データボリュームをバックアップしてから、docker compose pull virtual-office と docker compose up -d virtual-office を実行します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "My Virtual Officeは、すでにエージェントツールを動かしていて、1つの画面で見守り操作したい人に向いています。無料デモでこの表示が役立つかを手軽に確かめられます。ツールが動いていなければ表示できるものはほとんどありません。"
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[myvirtualoffice.ai](https://myvirtualoffice.ai/)：製品説明、価格、プラン（2027年1月1日閲覧）。",
          "[README](https://github.com/eliautobot/my-virtual-office#readme)：導入手順、デモの制限、セキュリティ、機能（2027年1月1日閲覧）。",
          "[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py)：デモの制限とライセンス認証（2026年12月25日閲覧）。",
          "[0.24.0の変更履歴](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md)：現行版と既知の制限（2027年1月1日閲覧）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Munder Difflin](/ja/power-local-llm/munder-difflin-review) — コーディングエージェント向けの別のオフィス型画面。",
          "[Mission Control](/ja/power-local-llm/mission-control-review) — タスクの割り当てと確認を行う管理画面。",
          "[Paperclip](/ja/power-local-llm/paperclip-review) — 予算と承認を扱う統括ツール。",
          "[OpenClaw](/ja/power-local-llm/openclaw-review) — このオフィスが接続するツールの一つ。",
          "[ローカルLLMソフトウェアディレクトリ](/ja/directory) — ローカルAIツールの総合カタログ。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "My Virtual Office评测：3D实时看AI干活",
    "seoTitle": "My Virtual Office评测：3D实时看AI干活",
    "intro": "[My Virtual Office](https://myvirtualoffice.ai/) 是一款自托管网页应用，把你的 AI 智能体显示为办公室里的角色，你可以和它们聊天并处理审批请求。它本身不运行任何模型，而是连接你已在使用的智能体工具。",
    "metaDescription": "My Virtual Office 在浏览器里的 2D/3D 办公室实时显示 AI 智能体的工作。免费演示支持3个智能体；附安装步骤、价格与安全设置。",
    "twitterDescription": "My Virtual Office评测：在虚拟办公室实时查看AI智能体工作。安装、演示限制、价格与访问密码。",
    "audience": "使用 AI 智能体工具、想了解 My Virtual Office 能显示什么、免费演示缺少什么以及首先要保护什么的用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "My Virtual Office 评测",
    "targetKeywords": [
      "my virtual office 评测",
      "myvirtualoffice.ai",
      "my virtual office ai 智能体",
      "openclaw 虚拟办公室",
      "my virtual office 演示限制",
      "自托管智能体办公室",
      "智能体面板 本地AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Raspberry Pi 5"
    ],
    "leadAnswerBlock": "**My Virtual Office 在浏览器中的 2D 或 3D 办公室里实时显示你的 AI 智能体在做什么，开发方称在多种受支持工具下还能打开智能体正在处理的文件。** 免费演示最多支持3个智能体，更多需要付费密钥。如果别人能访问，请先设置访问密码。",
    "quickAnswerTop": {
      "zh": {
        "question": "My Virtual Office 自己运行 AI 模型吗？",
        "answer": "它在 2D 或 3D 办公室中实时展示 AI 智能体的工作，本身不运行模型。它连接 OpenClaw、Hermes、Codex、Claude Code 等工具；提示词是否留在自己的硬件上取决于这些工具使用的模型。",
        "bullets": [
          "源代码把 Ollama 和 LM Studio 标为本地模型提供方。",
          "提供 x86_64 和 ARM64 的 Docker 镜像，包括 Raspberry Pi 5。",
          "界面提供 12 种语言。",
          "办公室可以用 2D 或 3D 显示。"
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
        "label": "安装 My Virtual Office 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "My Virtual Office 是什么？",
        "anchor": "what-is-my-virtual-office"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "安装 My Virtual Office",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "办公室里能做什么",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "安全与数据",
        "anchor": "privacy"
      },
      {
        "label": "同类工具与替代方案",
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
            "text": "My Virtual Office 是自托管的浏览器“办公室”，展示 AI 智能体在做什么，并可与它们聊天。"
          },
          {
            "type": "plain-terms",
            "text": "不用读日志，你看到智能体坐在工位上，点一下就能和它对话或批准某一步。"
          }
        ],
        "items": [
          "版本：2026年12月29日发布的 0.24.0。",
          "许可证：AGPL-3.0-or-later，另有单独的商业许可。",
          "部署：服务器由你用 Docker 或 Python 自行运行。",
          "价格：免费演示支持3个智能体；官网标注 Early Bird 密钥一次性收费 $19.99。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "依据 2027年1月1日阅读的官网、README 和源代码。PromptQuorum 未实际上手试用。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 My Virtual Office 之前",
        "content": "**请先确认演示限制，以及容器能访问你电脑上的哪些内容。**",
        "items": [
          "免费演示：据 [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license)，最多3个智能体，并锁定 Agent Studio、办公室编辑器、cron 任务、短信面板和智能体浏览器。",
          "限制：据[0.24.0 版本说明](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md)，在 Codex 自带应用中不足约8秒的短暂工作可能漏掉，超过 2 MB 的文本无法编辑。",
          "需要留意：Docker Compose 文件会把你的 OpenClaw 文件夹以及默认可读写的 Hermes 文件夹挂载进容器。",
          "替代方案：按你想要办公室视图还是任务面板，可看 [Munder Difflin](/zh/power-local-llm/munder-difflin-review)、[Mission Control](/zh/power-local-llm/mission-control-review) 或 [Paperclip](/zh/power-local-llm/paperclip-review)。",
          "本页的补充：把演示限制、网络暴露和缺失的法律页面集中说明。"
        ]
      },
      "overview": {
        "id": "what-is-my-virtual-office",
        "title": "My Virtual Office 是什么？",
        "content": [
          "**My Virtual Office 把你的 AI 智能体放到一个画成办公室的网页上。** 据 README，它们按实际工作行动：正在运行的命令、正在编辑的文件或等待中的审批。",
          "它可连接 OpenClaw、Hermes、MausBot、nanobot、Agent Zero、Paperclip、Letta、Codex、Claude Code、OpenCode 和 Antigravity。智能体可按团队分组，群聊可同时与多个对话。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**My Virtual Office 从 GitHub 安装，可用 Docker Compose 或纯 Python。**"
        ],
        "columns": [
          "项目",
          "获取方式"
        ],
        "rows": [
          {
            "项目": "Docker Compose",
            "获取方式": "克隆仓库，运行 docker compose up -d，打开 8090 端口的 /setup"
          },
          {
            "项目": "不用 Docker",
            "获取方式": "据 README，需要 Python 3 和 Node.js 22.19 或更新版本"
          },
          {
            "项目": "价格",
            "获取方式": "免费演示，或在官网购买密钥"
          },
          {
            "项目": "官网",
            "获取方式": "[myvirtualoffice.ai](https://myvirtualoffice.ai/)"
          },
          {
            "项目": "源代码",
            "获取方式": "[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)"
          },
          {
            "项目": "隐私政策",
            "获取方式": "未找到"
          }
        ],
        "note": "需要使用终端。据 README，许可密钥会在线向 Lemon Squeezy 校验一次，之后可离线使用。"
      },
      "setup": {
        "id": "setup",
        "title": "安装 My Virtual Office",
        "content": [
          "**README 中的 Docker Compose 方式：**"
        ],
        "numberedItems": [
          "克隆仓库：`git clone https://github.com/eliautobot/my-virtual-office.git`，然后 `cd my-virtual-office`。",
          "运行 `docker compose up -d`。",
          "打开 `http://localhost:8090/setup`，输入密钥，或跳过使用演示版。",
          "给办公室命名并连接智能体提供方。",
          "使用 OpenClaw 时，用页面显示的 `openclaw devices approve` 命令批准一次。",
          "如果别人能访问这台机器，在最后一步设置访问密码。"
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "content": [
          "**普通 64 位电脑和 ARM64 开发板均可运行。**"
        ],
        "items": [
          "**Docker 镜像：** x86_64 与 ARM64，据 README 包括 Raspberry Pi 5。",
          "**不用 Docker：** Python 3（镜像使用 3.12），提供方层需要 Node.js 22.19 或更新版本。",
          "**智能体浏览器：** 自带的 Chrome 配置仅支持 x86_64。",
          "**模型：** 硬件需求取决于所连接的智能体工具。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "**办公室本身不运行模型。** 由每张桌子背后的智能体工具决定用哪个模型。",
          "**本地提供方：** 源代码把 Ollama 和 LM Studio 列为本地模型提供方。",
          "**语音：** 据 README，听写与朗读可使用任何 OpenAI 兼容服务器或局域网内的 Whisper 服务器。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "办公室里能做什么",
        "content": [
          "**以下功能来自 README 和版本说明。**"
        ],
        "items": [
          "**直接看到工作内容。** 据[0.24.0 版本说明](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md)，智能体桌面上方的小窗口显示它正在读写的文件；使用 OpenClaw、Codex、Hermes、OpenCode、Claude Code 和 Antigravity 时还能编辑文本文件。",
          "**聊天。** 可与单个智能体或一组对话，支持文件和语音输入。",
          "**审批与权限。** 等待处理的请求显示在办公室中；Codex 和 Claude Code 智能体有各自的权限设置。",
          "**智能体 PC。** 实时查看各智能体的文件；能打开或编辑到什么程度取决于所用工具。",
          "**组织管理。** 项目、会议、技能库，以及给智能体分组的团队。",
          "**语言。** 英语、西班牙语、巴西葡萄牙语、中文、日语、印地语、德语、韩语、俄语、法语、印尼语和泰语。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**在一个页面审批。** 发现等待中的请求后点击该智能体，在聊天窗口回复。",
          "**跟踪文件。** 点击桌面上方的小窗口打开智能体 PC，查看它读写的内容。",
          "**同时询问多个智能体。** 发起群聊或让智能体开会。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**忘记批准 OpenClaw。** 首次启动后会一直显示“Waiting for approval”，直到执行批准命令。",
          "**在普通 http 下用麦克风。** 据 README，浏览器只在 https 或 localhost 下允许。",
          "**以为演示版能显示全部智能体。** 连接四个及以上提供方时，部分智能体没有工位；聊天窗口仍列出全部。",
          "**不备份就升级。** README 要求先备份数据卷。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "安全与数据",
        "content": [
          "**不设置访问密码时，任何能连到办公室端口（默认 8090）的人都能使用它。** README 建议在共享网络中设置密码，远程访问用 Tailscale 之类的私有网络，不要直接暴露到互联网。",
          "设置和提供方密钥保存在数据文件夹中。办公室打开期间，服务器每天约两次向 GitHub 查询新版本；可在设置里或用 VO_UPDATE_CHECK=0 关闭。智能体向模型提供方发送什么，由各工具决定。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "我们没有找到隐私政策或服务条款：2027年1月1日时，myvirtualoffice.ai 上的相应地址返回“页面不存在”。以上内容来自 README 和代码。"
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具与替代方案",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[Munder Difflin](/zh/power-local-llm/munder-difflin-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "应用免费，Pro 付费／MIT（Classic 版）",
            "主要区别": "从你的命令行工具运行编程智能体团队的桌面“办公室”"
          },
          {
            "应用": "[Mission Control](/zh/power-local-llm/mission-control-review)",
            "平台": "macOS, Windows, Linux",
            "价格／许可证": "免费／MIT",
            "主要区别": "分派任务、查看运行记录并跟踪花费的面板"
          },
          {
            "应用": "[Paperclip](/zh/power-local-llm/paperclip-review)",
            "平台": "自托管，浏览器",
            "价格／许可证": "免费／MIT",
            "主要区别": "带组织架构、目标、预算和审批的管理中枢"
          }
        ],
        "note": "信息来自各应用在 PromptQuorum 的条目。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "不用 OpenClaw 也能使用 My Virtual Office 吗？",
            "a": "可以。OpenClaw 只是提供方之一；Hermes、Codex、OpenCode 等可在 Agent Providers 窗口中连接。"
          },
          {
            "q": "有付费密钥，My Virtual Office 还算开源吗？",
            "a": "代码以开源许可证发布。密钥用于解锁自托管应用的高级功能。"
          },
          {
            "q": "My Virtual Office 能在 Raspberry Pi 上运行吗？",
            "a": "据 README，ARM64 镜像支持这类开发板；可选的智能体浏览器方案仅支持 x86_64。"
          },
          {
            "q": "如何更新 My Virtual Office？",
            "a": "先备份数据卷，再运行 docker compose pull virtual-office 和 docker compose up -d virtual-office。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "My Virtual Office 适合已经在运行智能体工具、希望在一个页面上观察和指挥它们的人。用免费演示很容易判断这种视图是否有帮助；如果没有正在运行的智能体工具，它可显示的内容很少。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[myvirtualoffice.ai](https://myvirtualoffice.ai/)：产品说明、价格与方案，2027年1月1日阅读。",
          "[README](https://github.com/eliautobot/my-virtual-office#readme)：安装步骤、演示限制、安全与功能，2027年1月1日阅读。",
          "[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py)：演示限制与许可激活代码，2026年12月25日阅读。",
          "[0.24.0 版本说明](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md)：当前版本与已知限制，2027年1月1日阅读。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Munder Difflin](/zh/power-local-llm/munder-difflin-review) — 另一款办公室风格的编程智能体界面。",
          "[Mission Control](/zh/power-local-llm/mission-control-review) — 用于分派和检查智能体任务的面板。",
          "[Paperclip](/zh/power-local-llm/paperclip-review) — 带预算和审批的管理中枢。",
          "[OpenClaw](/zh/power-local-llm/openclaw-review) — 这个办公室可连接的工具之一。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具的完整目录。"
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "مراجعة My Virtual Office: وكلاؤك مباشرةً بـ 3D",
    "seoTitle": "مراجعة My Virtual Office: وكلاؤك مباشرةً بـ 3D",
    "intro": "[My Virtual Office](https://myvirtualoffice.ai/) تطبيق ويب تستضيفه بنفسك يعرض وكلاء الذكاء الاصطناعي لديك كشخصيات في مكتب، حيث تحادثهم وتجيب عن طلبات الموافقة. لا يشغّل أي نموذج بنفسه، بل يتصل بأدوات الوكلاء التي تستخدمها بالفعل.",
    "metaDescription": "يعرض My Virtual Office عمل وكلاء الذكاء الاصطناعي مباشرة في مكتب 2D أو 3D داخل المتصفح. نسخة مجانية لثلاثة وكلاء، مع التثبيت والسعر والأمان.",
    "twitterDescription": "مراجعة My Virtual Office: تابع وكلاءك مباشرة في مكتب افتراضي. التثبيت وحدود النسخة المجانية والسعر ورمز الدخول.",
    "audience": "من يستخدم أدوات وكلاء الذكاء الاصطناعي ويريد معرفة ما يعرضه My Virtual Office وما تفتقر إليه النسخة المجانية وما يجب تأمينه أولًا.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة My Virtual Office",
    "targetKeywords": [
      "مراجعة my virtual office",
      "myvirtualoffice.ai",
      "my virtual office وكلاء الذكاء الاصطناعي",
      "مكتب افتراضي لـ openclaw",
      "حدود النسخة المجانية my virtual office",
      "مكتب وكلاء مستضاف ذاتيًا",
      "لوحة وكلاء ذكاء اصطناعي محلي"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Raspberry Pi 5"
    ],
    "leadAnswerBlock": "**يعرض My Virtual Office ما يفعله وكلاؤك مباشرةً في مكتب 2D أو 3D داخل المتصفح، ووفق المطوّر يمكنك مع عدة أدوات مدعومة فتح الملف الذي يعمل عليه الوكيل.** النسخة المجانية تكفي لثلاثة وكلاء، وما زاد يحتاج مفتاحًا مدفوعًا. اضبط رمز دخول قبل أن يتمكن غيرك من الوصول إليه.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل My Virtual Office نماذج ذكاء اصطناعي؟",
        "answer": "يعرض عمل وكلاء الذكاء الاصطناعي مباشرةً في مكتب ثنائي أو ثلاثي الأبعاد ولا يشغّل نماذج بنفسه. يتصل بأدوات مثل OpenClaw وHermes وCodex وClaude Code، وبقاء الأوامر على عتادك يتوقف على نماذج تلك الأدوات.",
        "bullets": [
          "تصنّف الشيفرة المصدرية Ollama وLM Studio مزودين محليين للنماذج.",
          "تتوفر صور Docker لمعماريتي x86_64 وARM64، ومنها Raspberry Pi 5.",
          "الواجهة متاحة بـ 12 لغة.",
          "يمكن عرض المكتب بشكل ثنائي أو ثلاثي الأبعاد."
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
        "label": "قبل تثبيت My Virtual Office",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو My Virtual Office؟",
        "anchor": "what-is-my-virtual-office"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "تثبيت My Virtual Office",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "ما يقدمه المكتب",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "الأمان وبياناتك",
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
            "text": "My Virtual Office مكتب تستضيفه بنفسك داخل المتصفح، يعرض ما يفعله وكلاؤك ويتيح محادثتهم."
          },
          {
            "type": "plain-terms",
            "text": "بدل قراءة السجلات ترى وكلاءك على مكاتبهم وتنقر أحدهم لتحدثه أو توافق على خطوة."
          }
        ],
        "items": [
          "الإصدار: 0.24.0 بتاريخ 29 ديسمبر 2026.",
          "الترخيص: AGPL-3.0-or-later، مع ترخيص تجاري منفصل.",
          "الاستضافة: تشغّل الخادم بنفسك عبر Docker أو Python.",
          "السعر: نسخة مجانية لثلاثة وكلاء؛ ويذكر الموقع $19.99 دفعة واحدة لمفتاح Early Bird."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استنادًا إلى الموقع وREADME والشيفرة المصدرية، وقُرئت في 1 يناير 2027. لم تجرّبه PromptQuorum عمليًا."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت My Virtual Office",
        "content": "**تحقق من حدود النسخة المجانية ومما يستطيع الحاوي الوصول إليه على جهازك.**",
        "items": [
          "النسخة المجانية: وفق [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license) تسمح بثلاثة وكلاء وتقفل Agent Studio ومحرر المكتب ومهام cron ولوحة الرسائل ومتصفح الوكيل.",
          "حدود: وفق [ملاحظات 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md) قد يفوت العمل القصير جدًا (أقل من نحو 8 ثوانٍ) في تطبيق Codex نفسه، ولا يمكن تحرير النصوص الأكبر من 2 MB.",
          "انتبه: يربط ملف Docker Compose مجلد OpenClaw ومجلد Hermes (بصلاحية القراءة والكتابة افتراضيًا) داخل الحاوي.",
          "البدائل: [Munder Difflin](/ar/power-local-llm/munder-difflin-review) أو [Mission Control](/ar/power-local-llm/mission-control-review) أو [Paperclip](/ar/power-local-llm/paperclip-review) بحسب ما تريد: عرض مكتبي أو لوحة مهام.",
          "ما تضيفه هذه الصفحة: حدود النسخة المجانية والانكشاف على الشبكة وغياب النصوص القانونية في مكان واحد."
        ]
      },
      "overview": {
        "id": "what-is-my-virtual-office",
        "title": "ما هو My Virtual Office؟",
        "content": [
          "**يجمع My Virtual Office وكلاءك في صفحة متصفح مرسومة على هيئة مكتب.** وبحسب README يتحركون وفق عملهم الفعلي: الأمر الذي ينفذونه أو الملف الذي يعدلونه أو الموافقة التي ينتظرونها.",
          "يتصل بـ OpenClaw وHermes وMausBot وnanobot وAgent Zero وPaperclip وLetta وCodex وClaude Code وOpenCode وAntigravity. تجمع الفِرق الوكلاء، وتتيح المحادثات الجماعية الحديث مع عدة منهم معًا."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**يُثبَّت My Virtual Office من GitHub عبر Docker Compose أو Python مباشرة.**"
        ],
        "columns": [
          "الخيار",
          "كيف تحصل عليه"
        ],
        "rows": [
          {
            "الخيار": "Docker Compose",
            "كيف تحصل عليه": "انسخ ونفّذ docker compose up -d ثم /setup على المنفذ 8090"
          },
          {
            "الخيار": "دون Docker",
            "كيف تحصل عليه": "Python 3 مع Node.js 22.19 أو أحدث بحسب README"
          },
          {
            "الخيار": "السعر",
            "كيف تحصل عليه": "نسخة تجريبية مجانية، أو المفتاح المبيع عبر الموقع"
          },
          {
            "الخيار": "الموقع",
            "كيف تحصل عليه": "[myvirtualoffice.ai](https://myvirtualoffice.ai/)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "كيف تحصل عليه": "[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)"
          },
          {
            "الخيار": "سياسة الخصوصية",
            "كيف تحصل عليه": "لم يُعثر على واحدة"
          }
        ],
        "note": "يلزم استخدام سطر الأوامر. وبحسب README يُتحقق من المفتاح مرة واحدة عبر الإنترنت لدى Lemon Squeezy ثم يعمل دون اتصال."
      },
      "setup": {
        "id": "setup",
        "title": "تثبيت My Virtual Office",
        "content": [
          "**طريقة Docker Compose كما في README:**"
        ],
        "numberedItems": [
          "استنسخ المستودع: `git clone https://github.com/eliautobot/my-virtual-office.git` ثم `cd my-virtual-office`.",
          "شغّل `docker compose up -d`.",
          "افتح `http://localhost:8090/setup` وأدخل مفتاحًا، أو تخطَّ لاستخدام النسخة المجانية.",
          "سمِّ المكتب وصِل مزوّدي الوكلاء.",
          "مع OpenClaw وافق على المكتب مرة واحدة بالأمر `openclaw devices approve` المعروض.",
          "في الخطوة الأخيرة اضبط رمز دخول إن كان غيرك يصل إلى الجهاز."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "content": [
          "**يعمل المكتب على أجهزة 64-bit العادية ولوحات ARM64.**"
        ],
        "items": [
          "**صور Docker:** ‏x86_64 وARM64، ومنها Raspberry Pi 5 وفق README.",
          "**دون Docker:** ‏Python 3 (الصورة تستخدم 3.12) وNode.js 22.19 أو أحدث لطبقة المزوّدين.",
          "**متصفح الوكيل:** إعداد Chrome المرفق يعمل على x86_64 فقط.",
          "**النماذج:** متطلباتها تعتمد على أداة الوكيل المتصلة."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "**المكتب لا يشغّل أي نموذج.** أداة الوكيل خلف كل مكتب هي التي تحدد النموذج المجيب.",
          "**المزوّدون المحليون:** تصنّف الشيفرة المصدرية Ollama وLM Studio مزوّدَي نماذج محليين.",
          "**الصوت:** وفق README يمكن للإملاء والقراءة استخدام أي خادم متوافق مع OpenAI أو خادم Whisper على شبكتك."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ما يقدمه المكتب",
        "content": [
          "**هذه الميزات مأخوذة من README وملاحظات الإصدار.**"
        ],
        "items": [
          "**رؤية العمل نفسه.** وفق [ملاحظات 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md) تعرض نافذة صغيرة فوق مكتب الوكيل الملف الذي يقرؤه أو يكتبه، ومع OpenClaw وCodex وHermes وOpenCode وClaude Code وAntigravity يمكنك تحرير الملفات النصية أيضًا.",
          "**المحادثة.** حدّث وكيلًا واحدًا أو مجموعة مع الملفات والإملاء الصوتي.",
          "**الموافقات والصلاحيات.** تظهر الطلبات المنتظرة في المكتب؛ ولوكلاء Codex وClaude Code إعدادات صلاحيات خاصة.",
          "**حاسوب الوكيل.** ملفات كل وكيل مباشرةً؛ ومدى ما يمكنك فتحه أو تحريره يعتمد على أداة الوكيل.",
          "**التنظيم.** مشاريع واجتماعات ومكتبة مهارات وفِرق تجمع الوكلاء.",
          "**اللغات.** الإنجليزية والإسبانية والبرتغالية البرازيلية والصينية واليابانية والهندية والألمانية والكورية والروسية والفرنسية والإندونيسية والتايلاندية."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**الموافقة من صفحة واحدة.** لاحظ الطلب المنتظر، وانقر الوكيل، وأجب في نافذة المحادثة.",
          "**تتبّع ملف.** انقر النافذة فوق المكتب لفتح حاسوب الوكيل ومتابعة ما يقرؤه ويكتبه.",
          "**سؤال عدة وكلاء.** ابدأ محادثة جماعية أو اجتماعًا بين الوكلاء."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**نسيان موافقة OpenClaw.** بعد التشغيل الأول يبقى «Waiting for approval» حتى تنفّذ الأمر.",
          "**استخدام الميكروفون عبر http.** وفق README تسمح المتصفحات به على https أو localhost فقط.",
          "**توقّع ظهور كل الوكلاء في النسخة المجانية.** مع أربعة مزوّدين أو أكثر يبقى بعضهم بلا مكتب، وتعرضهم نافذة المحادثة جميعًا.",
          "**التحديث دون نسخة احتياطية.** يطلب README حفظ وحدة البيانات أولًا."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الأمان وبياناتك",
        "content": [
          "**دون رمز دخول يستطيع كل من يصل إلى منفذ المكتب، وهو 8090 افتراضيًا، استخدامه.** ينصح README برمز دخول في الشبكات المشتركة، وبشبكة خاصة مثل Tailscale للوصول عن بعد، وبعدم كشفه مباشرة للإنترنت.",
          "تُحفظ الإعدادات وأسرار المزودين في مجلد البيانات. وأثناء فتح المكتب يسأل الخادم GitHub نحو مرتين يوميًا عن إصدار أحدث؛ ويمكن إيقاف ذلك من الإعدادات أو بـ VO_UPDATE_CHECK=0. أما ما يرسله وكلاؤك إلى مزود النموذج فتقرره كل أداة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نجد سياسة خصوصية ولا شروط استخدام: في 1 يناير 2027 كانت تلك العناوين على myvirtualoffice.ai تعيد «الصفحة غير موجودة». المعلومات أعلاه من README والشيفرة."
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
          "الفرق الرئيسي"
        ],
        "rows": [
          {
            "التطبيق": "[Munder Difflin](/ar/power-local-llm/munder-difflin-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "تطبيق مجاني وPro مدفوع / MIT (إصدار Classic)",
            "الفرق الرئيسي": "مكتب سطح مكتب لفريق وكلاء برمجة من أدواتك"
          },
          {
            "التطبيق": "[Mission Control](/ar/power-local-llm/mission-control-review)",
            "المنصات": "macOS, Windows, Linux",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "لوحة لتوزيع المهام ومراجعة التنفيذ ومتابعة الإنفاق"
          },
          {
            "التطبيق": "[Paperclip](/ar/power-local-llm/paperclip-review)",
            "المنصات": "مستضاف ذاتيًا، متصفح",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الرئيسي": "مركز تحكم بهيكل تنظيمي وأهداف وميزانيات وموافقات"
          }
        ],
        "note": "المعلومات من صفحات PromptQuorum لكل تطبيق."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكن استخدام My Virtual Office دون OpenClaw؟",
            "a": "نعم. OpenClaw أحد المزودين فقط؛ ويتصل Hermes وCodex وOpenCode وغيرها من نافذة Agent Providers."
          },
          {
            "q": "هل My Virtual Office مفتوح المصدر رغم المفتاح المدفوع؟",
            "a": "تُنشر الشيفرة برخصة مفتوحة المصدر. والمفتاح يفتح الميزات المدفوعة في التطبيق المستضاف ذاتيًا."
          },
          {
            "q": "هل يعمل My Virtual Office على Raspberry Pi؟",
            "a": "بحسب README تشمل صور ARM64 هذا النوع من اللوحات؛ أما وصفة متصفح الوكيل الاختيارية فلمعمارية x86_64 فقط."
          },
          {
            "q": "كيف أحدّث My Virtual Office؟",
            "a": "انسخ وحدة البيانات احتياطيًا ثم نفّذ docker compose pull virtual-office و docker compose up -d virtual-office."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "يناسب My Virtual Office من يشغّل أدوات وكلاء بالفعل ويريد متابعتها وتوجيهها من صفحة واحدة. تتيح النسخة المجانية معرفة ما إذا كان هذا العرض يفيدك؛ ومن دون أداة وكلاء عاملة لا يوجد الكثير لعرضه."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[myvirtualoffice.ai](https://myvirtualoffice.ai/): وصف المنتج والسعر والخطط، قُرئت في 1 يناير 2027.",
          "[README](https://github.com/eliautobot/my-virtual-office#readme): خطوات التثبيت وحدود النسخة المجانية والأمان والميزات، قُرئ في 1 يناير 2027.",
          "[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py): حدود النسخة المجانية وتفعيل الترخيص، قُرئ في 25 ديسمبر 2026.",
          "[ملاحظات 0.24.0](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md): الإصدار الحالي والحدود المعروفة، قُرئت في 1 يناير 2027."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[Munder Difflin](/ar/power-local-llm/munder-difflin-review) — عرض مكتبي آخر لوكلاء البرمجة.",
          "[Mission Control](/ar/power-local-llm/mission-control-review) — لوحة لتوزيع مهام الوكلاء ومراجعتها.",
          "[Paperclip](/ar/power-local-llm/paperclip-review) — مركز تحكم بميزانيات وموافقات.",
          "[OpenClaw](/ar/power-local-llm/openclaw-review) — إحدى الأدوات التي يتصل بها المكتب.",
          "[دليل برمجيات LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلية."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "My Virtual Office 리뷰: AI 작업을 3D로",
    "seoTitle": "My Virtual Office 리뷰: AI 작업을 3D로",
    "intro": "[My Virtual Office](https://myvirtualoffice.ai/)는 AI 에이전트를 사무실 속 캐릭터로 보여 주는 셀프 호스팅 웹 앱으로, 에이전트와 대화하고 승인 요청에 답할 수 있습니다. 모델을 직접 실행하지 않고 이미 쓰는 에이전트 도구에 연결합니다.",
    "metaDescription": "My Virtual Office는 AI 에이전트의 작업을 브라우저 속 2D·3D 사무실에서 실시간으로 보여 줍니다. 무료 데모는 3개까지. 설치, 가격, 보안 안내.",
    "twitterDescription": "My Virtual Office 리뷰: 가상 사무실에서 AI 에이전트 작업을 실시간 확인. 설치, 데모 제한, 가격, 접속 암호.",
    "audience": "AI 에이전트 도구를 쓰면서 무엇이 화면에 보이는지, 무료 데모에 무엇이 없는지, 먼저 무엇을 보호해야 하는지 알고 싶은 분을 위한 글입니다.",
    "readTime": "4분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "My Virtual Office 리뷰",
    "targetKeywords": [
      "my virtual office 리뷰",
      "myvirtualoffice.ai",
      "my virtual office ai 에이전트",
      "openclaw 가상 사무실",
      "my virtual office 데모 제한",
      "셀프 호스팅 에이전트 사무실",
      "에이전트 대시보드 로컬 AI"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [
      "Raspberry Pi 5"
    ],
    "leadAnswerBlock": "**My Virtual Office는 AI 에이전트가 지금 무엇을 하는지 브라우저의 2D·3D 사무실에서 실시간으로 보여 주며, 개발사에 따르면 지원 도구 여러 종류에서는 에이전트가 작업 중인 파일도 열 수 있습니다.** 무료 데모는 에이전트 3개까지이고 그 이상은 유료 키가 필요합니다. 다른 사람이 접속할 수 있다면 먼저 접속 암호를 설정하십시오.",
    "quickAnswerTop": {
      "ko": {
        "question": "My Virtual Office가 AI 모델을 직접 실행합니까?",
        "answer": "AI 에이전트의 작업을 2D 또는 3D 사무실에서 실시간으로 보여 주며 자체적으로 모델을 실행하지 않습니다. OpenClaw, Hermes, Codex, Claude Code 같은 도구에 연결되며, 프롬프트가 내 하드웨어에 남는지는 그 도구의 모델에 달려 있습니다.",
        "bullets": [
          "소스 코드는 Ollama와 LM Studio를 로컬 모델 제공처로 표시합니다.",
          "x86_64와 ARM64용 Docker 이미지가 있으며 Raspberry Pi 5도 포함됩니다.",
          "화면 언어는 한국어를 포함해 12개입니다.",
          "사무실은 2D 또는 3D로 볼 수 있습니다."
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
        "label": "My Virtual Office 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "My Virtual Office란 무엇입니까?",
        "anchor": "what-is-my-virtual-office"
      },
      {
        "label": "받는 방법",
        "anchor": "get-it"
      },
      {
        "label": "My Virtual Office 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "사무실에서 할 수 있는 일",
        "anchor": "key-features"
      },
      {
        "label": "사용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "보안과 데이터",
        "anchor": "privacy"
      },
      {
        "label": "경쟁 도구와 대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "평가",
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
            "text": "My Virtual Office는 AI 에이전트가 하는 일을 보여 주고 대화할 수 있는 셀프 호스팅 브라우저 사무실입니다."
          },
          {
            "type": "plain-terms",
            "text": "로그를 읽는 대신 책상에 앉은 에이전트를 보고, 하나를 눌러 말을 걸거나 단계를 승인합니다."
          }
        ],
        "items": [
          "버전: 2026년 12월 29일에 나온 0.24.0입니다.",
          "라이선스: AGPL-3.0-or-later이며 상업용 라이선스는 별도로 제공됩니다.",
          "운영: 서버는 Docker나 Python으로 직접 돌립니다.",
          "가격: 무료 데모는 에이전트 3개까지이며, 공식 사이트는 Early Bird 키를 1회 $19.99로 안내합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "2027년 1월 1일에 읽은 공식 사이트, README, 소스 코드를 바탕으로 합니다. PromptQuorum이 직접 써 보지는 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "My Virtual Office 설치 전에",
        "content": "**데모 제한과 컨테이너가 내 컴퓨터의 무엇에 접근하는지 확인하시기 바랍니다.**",
        "items": [
          "무료 데모: [README](https://github.com/eliautobot/my-virtual-office#demo-and-full-license)에 따르면 에이전트 3개까지이며 Agent Studio, 사무실 편집기, cron 작업, SMS 패널, 에이전트 브라우저가 잠깁니다.",
          "제한: [0.24.0 릴리스 노트](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md)에 따르면 Codex 자체 앱에서 약 8초 미만의 짧은 작업은 놓칠 수 있고, 2 MB를 넘는 텍스트는 편집할 수 없습니다.",
          "주의할 점: Docker Compose 파일은 OpenClaw 폴더와, 기본값이 읽기·쓰기인 Hermes 폴더를 컨테이너에 연결합니다.",
          "대안: 사무실 화면을 원하는지 작업 대시보드를 원하는지에 따라 [Munder Difflin](/ko/power-local-llm/munder-difflin-review), [Mission Control](/ko/power-local-llm/mission-control-review), [Paperclip](/ko/power-local-llm/paperclip-review)가 있습니다.",
          "이 페이지가 더하는 것: 데모 제한, 네트워크 노출, 법적 페이지 부재를 한곳에 정리했습니다."
        ]
      },
      "overview": {
        "id": "what-is-my-virtual-office",
        "title": "My Virtual Office란 무엇입니까?",
        "content": [
          "**My Virtual Office는 AI 에이전트를 사무실처럼 그린 브라우저 화면 한곳에 모읍니다.** README에 따르면 실행 중인 명령, 편집 중인 파일, 기다리는 승인 같은 실제 작업에 맞춰 움직입니다.",
          "OpenClaw, Hermes, MausBot, nanobot, Agent Zero, Paperclip, Letta, Codex, Claude Code, OpenCode, Antigravity에 연결합니다. 에이전트는 팀으로 묶을 수 있고 그룹 채팅으로 여럿과 동시에 대화할 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "받는 방법",
        "content": [
          "**My Virtual Office는 GitHub에서 받아 Docker Compose나 Python으로 설치합니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "Docker Compose",
            "받는 방법": "복제 후 docker compose up -d, 8090 포트의 /setup 열기"
          },
          {
            "항목": "Docker 없이",
            "받는 방법": "README에 따르면 Python 3과 Node.js 22.19 이상"
          },
          {
            "항목": "가격",
            "받는 방법": "무료 데모 또는 웹사이트에서 판매하는 키"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[myvirtualoffice.ai](https://myvirtualoffice.ai/)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[github.com/eliautobot/my-virtual-office](https://github.com/eliautobot/my-virtual-office)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "찾지 못함"
          }
        ],
        "note": "터미널 사용이 필요합니다. README에 따르면 키는 Lemon Squeezy에서 한 번 온라인 확인한 뒤 오프라인에서 동작합니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "My Virtual Office 설치 방법",
        "content": [
          "**README의 Docker Compose 방식입니다.**"
        ],
        "numberedItems": [
          "저장소를 복제합니다: `git clone https://github.com/eliautobot/my-virtual-office.git` 후 `cd my-virtual-office`.",
          "`docker compose up -d`를 실행합니다.",
          "`http://localhost:8090/setup`을 열고 키를 입력하거나, 데모는 건너뜁니다.",
          "사무실 이름을 정하고 에이전트 제공자를 연결합니다.",
          "OpenClaw는 표시되는 `openclaw devices approve` 명령으로 한 번 승인합니다.",
          "다른 사람이 접속할 수 있는 컴퓨터라면 마지막 단계에서 접속 암호를 설정합니다."
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "content": [
          "**일반 64비트 컴퓨터와 ARM64 보드에서 실행됩니다.**"
        ],
        "items": [
          "**Docker 이미지:** x86_64와 ARM64이며 README에 따르면 Raspberry Pi 5도 포함됩니다.",
          "**Docker 없이:** Python 3(이미지는 3.12)와 제공자 계층용 Node.js 22.19 이상이 필요합니다.",
          "**에이전트 브라우저:** 포함된 Chrome 구성은 x86_64에서만 됩니다.",
          "**모델:** 필요한 사양은 연결한 에이전트 도구에 따라 다릅니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "**사무실은 모델을 실행하지 않습니다.** 어떤 모델이 답할지는 각 책상 뒤의 에이전트 도구가 정합니다.",
          "**로컬 제공자:** 소스 코드는 Ollama와 LM Studio를 로컬 모델 제공자로 표시합니다.",
          "**음성:** README에 따르면 받아쓰기와 읽어 주기에 OpenAI 호환 서버나 네트워크의 Whisper 서버를 쓸 수 있습니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "사무실에서 할 수 있는 일",
        "content": [
          "**아래 기능은 README와 릴리스 노트에서 가져온 것입니다.**"
        ],
        "items": [
          "**작업 자체를 볼 수 있습니다.** [0.24.0 릴리스 노트](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md)에 따르면 책상 위 작은 창에 에이전트가 읽거나 쓰는 파일이 표시되며, OpenClaw, Codex, Hermes, OpenCode, Claude Code, Antigravity에서는 텍스트 파일 편집도 됩니다.",
          "**채팅.** 에이전트 하나 또는 여럿과 파일, 음성 입력을 써서 대화합니다.",
          "**승인과 권한.** 대기 중인 요청이 사무실에 표시되며 Codex와 Claude Code 에이전트는 자체 권한 설정이 있습니다.",
          "**에이전트 PC.** 각 에이전트의 파일을 실시간으로 봅니다. 열거나 편집할 수 있는 범위는 에이전트 도구에 따라 다릅니다.",
          "**조직 관리.** 프로젝트, 회의, 스킬 라이브러리, 에이전트를 묶는 팀이 있습니다.",
          "**언어.** 영어, 스페인어, 브라질 포르투갈어, 중국어, 일본어, 힌디어, 독일어, 한국어, 러시아어, 프랑스어, 인도네시아어, 태국어."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**한 화면에서 승인.** 대기 중인 요청을 확인하고 에이전트를 클릭해 채팅 창에서 답합니다.",
          "**파일 따라가기.** 책상 위 창을 클릭해 에이전트 PC를 열고 읽고 쓰는 내용을 확인합니다.",
          "**여러 에이전트에게 묻기.** 그룹 채팅을 시작하거나 에이전트 회의를 엽니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**OpenClaw 승인을 잊는 것.** 첫 실행 후 명령을 실행할 때까지 “Waiting for approval”이 표시됩니다.",
          "**일반 http에서 마이크 사용.** README에 따르면 브라우저는 https나 localhost에서만 허용합니다.",
          "**데모에 모든 에이전트가 나올 것이라 기대.** 제공자가 넷 이상이면 책상이 없는 에이전트가 생기며, 채팅 창에는 모두 표시됩니다.",
          "**백업 없이 업데이트.** README는 먼저 데이터 볼륨을 백업하라고 합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "보안과 데이터",
        "content": [
          "**암호가 없으면 사무실 포트(기본 8090)에 접속할 수 있는 누구나 사용할 수 있습니다.** README는 공유 네트워크에서는 암호를, 원격 접속에는 Tailscale 같은 사설 네트워크를 권하며 인터넷에 직접 노출하지 말라고 합니다.",
          "설정과 제공처 비밀 정보는 데이터 폴더에 저장됩니다. 사무실이 열려 있는 동안 서버는 하루 두 번쯤 GitHub에 새 릴리스를 확인합니다. 설정이나 VO_UPDATE_CHECK=0으로 끌 수 있습니다. 에이전트가 모델 제공처에 보내는 내용은 각 도구가 정합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "개인정보 처리방침과 이용약관을 찾지 못했습니다. 2027년 1월 1일 기준으로 myvirtualoffice.ai의 해당 주소는 ‘페이지 없음’을 반환했습니다. 위 내용은 README와 코드에 근거합니다."
          }
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[Munder Difflin](/ko/power-local-llm/munder-difflin-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "앱 무료, Pro 유료 / MIT(Classic 판)",
            "핵심 차이": "사용 중인 CLI로 코딩 에이전트 팀을 돌리는 데스크톱 사무실"
          },
          {
            "앱": "[Mission Control](/ko/power-local-llm/mission-control-review)",
            "플랫폼": "macOS, Windows, Linux",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "작업 배분, 실행 검토, 비용 추적을 위한 대시보드"
          },
          {
            "앱": "[Paperclip](/ko/power-local-llm/paperclip-review)",
            "플랫폼": "셀프 호스팅, 브라우저",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "조직도, 목표, 예산, 승인을 다루는 관제 도구"
          }
        ],
        "note": "각 앱의 PromptQuorum 항목에 근거합니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "OpenClaw 없이 My Virtual Office를 쓸 수 있습니까?",
            "a": "예. OpenClaw는 여러 제공처 중 하나이며 Hermes, Codex, OpenCode 등은 Agent Providers 창에서 연결합니다."
          },
          {
            "q": "유료 키가 있어도 My Virtual Office는 오픈 소스입니까?",
            "a": "코드는 오픈 소스 라이선스로 공개되어 있습니다. 키는 셀프 호스팅 앱의 유료 기능을 풉니다."
          },
          {
            "q": "My Virtual Office는 Raspberry Pi에서 동작합니까?",
            "a": "README에 따르면 ARM64 이미지가 이런 보드를 지원합니다. 선택 사항인 에이전트 브라우저 구성은 x86_64 전용입니다."
          },
          {
            "q": "My Virtual Office는 어떻게 업데이트합니까?",
            "a": "데이터 볼륨을 백업한 뒤 docker compose pull virtual-office와 docker compose up -d virtual-office를 실행합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "평가",
        "content": "My Virtual Office는 이미 에이전트 도구를 돌리고 있고 한 화면에서 지켜보며 조종하려는 사람에게 맞습니다. 무료 데모로 이 화면이 도움이 되는지 쉽게 확인할 수 있습니다. 실행 중인 에이전트 도구가 없으면 보여 줄 것이 거의 없습니다."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[myvirtualoffice.ai](https://myvirtualoffice.ai/): 제품 설명, 가격, 요금제, 2027년 1월 1일 확인.",
          "[README](https://github.com/eliautobot/my-virtual-office#readme): 설치, 데모 제한, 보안, 기능, 2027년 1월 1일 확인.",
          "[app/license.py](https://github.com/eliautobot/my-virtual-office/blob/main/app/license.py): 데모 제한과 라이선스 활성화 코드, 2026년 12월 25일 확인.",
          "[0.24.0 릴리스 노트](https://github.com/eliautobot/my-virtual-office/blob/main/docs/RELEASE-NOTES-0.24.0.md): 현재 버전과 알려진 제한, 2027년 1월 1일 확인."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[Munder Difflin](/ko/power-local-llm/munder-difflin-review) — 코딩 에이전트를 위한 또 다른 사무실형 화면.",
          "[Mission Control](/ko/power-local-llm/mission-control-review) — 에이전트 작업을 배분하고 검토하는 대시보드.",
          "[Paperclip](/ko/power-local-llm/paperclip-review) — 예산과 승인을 다루는 관제 도구.",
          "[OpenClaw](/ko/power-local-llm/openclaw-review) — 이 사무실이 연결하는 도구 중 하나.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
