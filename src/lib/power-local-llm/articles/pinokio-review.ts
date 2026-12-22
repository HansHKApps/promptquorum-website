// Pinokio Review: one-click launcher for open-source AI apps
// Slug: pinokio-review
// Facts read 2026-12-22 from the repository (README, LICENSE, package.json, GitHub API), release v8.4.1 assets and notes, pinokio.co (privacy, terms, docs). Not hands-on tested, no network capture.
// Stale-project warning is OFF (latest release 2026-11-24, last commit 2026-11-25).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/pinokio-review-hero-en.webp",
    "title": "Pinokio Review: One-Click Launcher for Open-Source AI Apps",
    "seoTitle": "Pinokio Review: Local AI App Launcher Explained",
    "intro": "Pinokio is a free, open-source desktop app that installs and starts other open-source projects by running scripts from Git repositories. It runs no model itself. This review covers downloads, how installs work, what the project says about script safety and privacy, and which alternatives to compare.",
    "metaDescription": "Pinokio is an MIT-licensed desktop launcher for open-source AI apps with macOS, Windows and Linux builds. How scripts install apps, privacy notes, alternatives.",
    "twitterDescription": "Pinokio review: a free launcher that installs open-source AI apps from Git scripts. Sources checked, not hands-on tested.",
    "audience": "People who want to try many open-source AI apps on their own computer without setting each one up in a terminal, and who are willing to review third-party scripts.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pinokio review",
    "targetKeywords": [
      "pinokio review",
      "pinokio ai",
      "pinokio install",
      "one click ai installer",
      "pinokio alternatives"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pinokio is a desktop launcher that installs and runs other open-source apps with scripts from Git repositories.** It is free and MIT-licensed, but the apps it launches have their own licences, hardware needs and data handling. This review is based on the repository, releases and the pinokio.co policies, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "What does Pinokio do?",
        "answer": "Pinokio installs and starts other open-source projects with scripts. Its README calls it a one-click launcher and compares it to a terminal with a user-friendly interface.",
        "bullets": [
          "The desktop app is MIT-licensed and free; no paid plan is listed.",
          "Version 8.4.1 has builds for Windows, macOS and Linux.",
          "Scripts can run any command, so third-party scripts deserve a look before you run them."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Pinokio",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-pinokio"
      },
      {
        "label": "How Installs Work",
        "anchor": "how-installs-work"
      },
      {
        "label": "Privacy and Limits",
        "anchor": "privacy"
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
            "text": "Pinokio is a free desktop launcher that installs and runs other open-source apps from Git-based scripts."
          },
          {
            "type": "plain-terms",
            "text": "You pick an app, Pinokio runs its install script, and the app is then started from the same window."
          }
        ],
        "items": [
          "Builds for Windows, macOS and Linux; the desktop app is MIT-licensed.",
          "Pinokio runs no AI model itself; each app brings its own models, hardware needs and licence.",
          "Scripts can run any command, like a terminal; the README describes vetting for the Discover page.",
          "The latest release is 8.4.1 from 24 November 2026; the last commit is from 25 November 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Pinokio",
        "content": [
          "**Download the installer for your system from GitHub Releases or the official website.** The latest release lists Pinokio.exe for Windows, .dmg and .zip builds for macOS, and AppImage, .deb and .rpm packages for Linux."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[pinokio.co](https://pinokio.co)"
          },
          {
            "Item": "Download",
            "Link": "[GitHub Releases](https://github.com/pinokiocomputer/pinokio/releases/latest)"
          },
          {
            "Item": "Source code",
            "Link": "[Pinokio on GitHub](https://github.com/pinokiocomputer/pinokio)"
          },
          {
            "Item": "Documentation",
            "Link": "[Pinokio manual](https://pinokio.co/docs)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Registry privacy policy](https://pinokio.co/privacy)"
          },
          {
            "Item": "Terms",
            "Link": "[Registry terms](https://pinokio.co/terms)"
          }
        ],
        "note": "The release notes say the first Linux packages of 8.4.1 crashed on launch on most distributions and were rebuilt on 25 November 2026. Each app you install brings its own hardware needs."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Pinokio"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Pinokio": "8.4.1"
          },
          {
            "Attribute": "Last updated",
            "Pinokio": "25 November 2026"
          },
          {
            "Attribute": "Licence",
            "Pinokio": "MIT"
          },
          {
            "Attribute": "Platform",
            "Pinokio": "Windows, macOS, Linux"
          },
          {
            "Attribute": "Installs",
            "Pinokio": "Open-source apps from Git repositories"
          },
          {
            "Attribute": "Price",
            "Pinokio": "Free; no paid plan listed"
          },
          {
            "Attribute": "Company",
            "Pinokio": "Operators not named; terms under Delaware law (US)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pinokio",
        "title": "What Pinokio Does",
        "content": [
          "**Pinokio is a launcher for open-source projects.** The README describes it as a one-click launcher and as a terminal application with a user-friendly interface that can run scripts.",
          "You can write your own scripts or install one from the Discover page. After an install, the app is started from Pinokio, so you do not have to type the setup commands yourself.",
          "The release notes for 8.4.1 also mention a \"Universal Bar\" to search apps or enter a prompt for agents. PromptQuorum did not test it."
        ]
      },
      "details": {
        "id": "how-installs-work",
        "title": "How Scripts Install and Run Apps",
        "content": [
          "**A Pinokio script can run any command, download files and execute them.** The README says so directly and compares Pinokio to a terminal.",
          "By default, scripts run in an isolated location under the pinokio folder in your home directory. The README adds that the risk starts when a script deliberately leaves that folder."
        ],
        "columns": [
          "Topic",
          "What the README says"
        ],
        "rows": [
          {
            "Topic": "Script source",
            "What the README says": "Public Git repositories; scripts are JSON and readable"
          },
          {
            "Topic": "App location",
            "What the README says": "~/pinokio/api, one folder per app"
          },
          {
            "Topic": "Tools and packages",
            "What the README says": "Built-in Conda, Homebrew, pip and npm install into ~/pinokio/bin"
          },
          {
            "Topic": "Discover page",
            "What the README says": "Admin-reviewed scripts in a frozen GitHub organization"
          },
          {
            "Topic": "Your own scripts",
            "What the README says": "Allowed; they run locally like shell scripts"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**Pinokio itself runs locally, but each installed app has its own data handling.** PromptQuorum did not inspect network traffic from the desktop app or from any installed app."
        ],
        "items": [
          "The release notes say the program will not transfer information to other networked systems unless the user or installer requests it.",
          "The pinokio.co privacy policy covers the Registry website, not third-party apps; it lists account data, analytics and check-in data such as platform, GPU, RAM, VRAM and a system fingerprint.",
          "The Registry terms put responsibility for third-party code on you and ask you to review source, permissions and network behavior before installing.",
          "The Discover vetting described in the README is run by the Pinokio admin; PromptQuorum did not audit any script or the process.",
          "The Registry operators are not named. The terms use Delaware law and the policy mentions processing in the United States."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pinokio vs. Alternatives",
        "content": [
          "These installers and runtimes are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Pinokio",
            "Pick it when": "You want one launcher for many open-source apps",
            "Price": "Free"
          },
          {
            "Tool": "[DreamServer](/power-local-llm/dreamserver-review)",
            "Pick it when": "You want a ready-made local AI stack",
            "Price": "Free"
          },
          {
            "Tool": "[Self-Hosted AI Starter Kit](/power-local-llm/self-hosted-ai-starter-kit-review)",
            "Pick it when": "You want a Docker-based n8n and Ollama bundle",
            "Price": "Free"
          },
          {
            "Tool": "[Easy Diffusion](/power-local-llm/easy-diffusion-review)",
            "Pick it when": "You only want a Stable Diffusion installer",
            "Price": "Free"
          },
          {
            "Tool": "[Jan](/power-local-llm/jan-review)",
            "Pick it when": "You only want a local chat app with models",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Pinokio free?",
            "a": "The desktop app is MIT-licensed and free. The Registry terms say the current Registry code has no payments, subscriptions or paid plans. Apps you install may have their own prices."
          },
          {
            "q": "Does Pinokio run AI models?",
            "a": "No. It installs and starts other apps. Models, hardware needs and licences depend on each app."
          },
          {
            "q": "Are Pinokio scripts safe?",
            "a": "Scripts can run any command, like a terminal. The README describes a vetting process for the Discover page and says scripts run isolated by default. PromptQuorum did not audit scripts, so read third-party ones before running them."
          },
          {
            "q": "Which systems does it support?",
            "a": "The latest release has builds for Windows, macOS (.dmg and .zip) and Linux (AppImage, .deb, .rpm)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Pinokio suits people who want to try many open-source AI apps without setting up each one by hand, and who accept that scripts run commands on their computer.",
          "The reservations: third-party scripts need your review, hardware needs depend on each app, the desktop privacy behavior was not inspected and the operators are not named."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/pinokiocomputer/pinokio) — README, licence and package.json.",
          "[Releases](https://github.com/pinokiocomputer/pinokio/releases) — version 8.4.1 and its notes.",
          "[Commits](https://github.com/pinokiocomputer/pinokio/commits/main) — last upstream update.",
          "[Documentation](https://pinokio.co/docs) — manual.",
          "[Privacy policy](https://pinokio.co/privacy) — Registry data handling.",
          "[Terms](https://pinokio.co/terms) — third-party code and governing law."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local LLM Run & Serve Compared](/power-local-llm/local-llm-run-serve-compared) — runtimes and managers side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/pinokio-review-hero-de.webp",
    "title": "Pinokio Test: Ein-Klick-Launcher für Open-Source-KI-Apps",
    "seoTitle": "Pinokio Test: Launcher für lokale KI-Apps erklärt",
    "intro": "Pinokio ist eine kostenlose, quelloffene Desktop-App, die andere Open-Source-Projekte per Skript aus Git-Repositories installiert und startet. Ein eigenes Modell bringt sie nicht mit. Dieser Test behandelt Downloads, die Installation, die Angaben zu Skript-Sicherheit und Datenschutz sowie passende Alternativen.",
    "metaDescription": "Pinokio ist ein MIT-lizenzierter Desktop-Launcher für Open-Source-KI-Apps mit Builds für macOS, Windows und Linux. Skripte, Datenschutz, Alternativen.",
    "twitterDescription": "Pinokio im Test: kostenloser Launcher, der Open-Source-KI-Apps per Git-Skript installiert. Quellen geprüft, nicht praktisch getestet.",
    "audience": "Menschen, die viele Open-Source-KI-Apps auf dem eigenen Rechner ausprobieren möchten, ohne jede im Terminal einzurichten, und die bereit sind, Skripte von Dritten zu prüfen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pinokio review",
    "targetKeywords": [
      "pinokio test",
      "pinokio ki",
      "pinokio installieren",
      "ein-klick ki installer",
      "pinokio alternativen"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pinokio ist ein Desktop-Launcher, der andere Open-Source-Apps mit Skripten aus Git-Repositories installiert und startet.** Er ist kostenlos und MIT-lizenziert, doch die gestarteten Apps haben eigene Lizenzen, Hardwareanforderungen und Datenverarbeitung. Dieser Test beruht auf Repository, Releases und den Richtlinien von pinokio.co, nicht auf praktischen Tests.",
    "quickAnswerTop": {
      "de": {
        "question": "Was macht Pinokio?",
        "answer": "Pinokio installiert und startet andere Open-Source-Projekte per Skript. Die README nennt es einen Ein-Klick-Launcher und vergleicht es mit einem Terminal mit benutzerfreundlicher Oberfläche.",
        "bullets": [
          "Die Desktop-App ist MIT-lizenziert und kostenlos; ein Bezahlplan wird nicht genannt.",
          "Version 8.4.1 gibt es für Windows, macOS und Linux.",
          "Skripte können beliebige Befehle ausführen; Skripte von Dritten sollten Sie vorher ansehen."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Pinokio holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-pinokio"
      },
      {
        "label": "So laufen Installationen",
        "anchor": "how-installs-work"
      },
      {
        "label": "Datenschutz und Grenzen",
        "anchor": "privacy"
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
            "text": "Pinokio ist ein kostenloser Desktop-Launcher, der andere Open-Source-Apps per Git-Skript installiert und startet."
          },
          {
            "type": "plain-terms",
            "text": "Sie wählen eine App, Pinokio führt deren Installationsskript aus, und die App startet danach im selben Fenster."
          }
        ],
        "items": [
          "Builds für Windows, macOS und Linux; die Desktop-App steht unter der MIT-Lizenz.",
          "Pinokio bringt kein eigenes KI-Modell mit; jede App hat eigene Modelle, Hardwareanforderungen und Lizenz.",
          "Skripte können beliebige Befehle ausführen wie ein Terminal; die README beschreibt eine Prüfung für die Discover-Seite.",
          "Das neueste Release ist 8.4.1 vom 24. November 2026; der letzte Commit stammt vom 25. November 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Pinokio herunterladen",
        "content": [
          "**Laden Sie das Installationspaket für Ihr System von GitHub Releases oder von der offiziellen Website.** Das aktuelle Release enthält Pinokio.exe für Windows, .dmg- und .zip-Builds für macOS sowie AppImage-, .deb- und .rpm-Pakete für Linux."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[pinokio.co](https://pinokio.co)"
          },
          {
            "Angebot": "Download",
            "Link": "[GitHub Releases](https://github.com/pinokiocomputer/pinokio/releases/latest)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[Pinokio auf GitHub](https://github.com/pinokiocomputer/pinokio)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Pinokio-Handbuch](https://pinokio.co/docs)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung der Registry](https://pinokio.co/privacy)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen der Registry](https://pinokio.co/terms)"
          }
        ],
        "note": "Laut Release-Notes stürzten die ersten Linux-Pakete von 8.4.1 auf den meisten Distributionen beim Start ab und wurden am 25. November 2026 neu gebaut. Jede installierte App bringt eigene Hardwareanforderungen mit."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Pinokio"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Pinokio": "8.4.1"
          },
          {
            "Merkmal": "Letztes Update",
            "Pinokio": "25. November 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Pinokio": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "Pinokio": "Windows, macOS, Linux"
          },
          {
            "Merkmal": "Installiert",
            "Pinokio": "Open-Source-Apps aus Git-Repositories"
          },
          {
            "Merkmal": "Preis",
            "Pinokio": "Kostenlos; kein Bezahlplan genannt"
          },
          {
            "Merkmal": "Firma",
            "Pinokio": "Betreiber nicht genannt; Bedingungen nach Recht von Delaware (USA)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pinokio",
        "title": "Was Pinokio kann",
        "content": [
          "**Pinokio ist ein Launcher für Open-Source-Projekte.** Die README beschreibt ihn als Ein-Klick-Launcher und als Terminal-Anwendung mit benutzerfreundlicher Oberfläche, die Skripte ausführen kann.",
          "Sie können eigene Skripte schreiben oder eines von der Discover-Seite installieren. Nach der Installation starten Sie die App aus Pinokio, ohne die Setup-Befehle selbst einzutippen.",
          "Die Release-Notes zu 8.4.1 erwähnen außerdem eine „Universal Bar“, mit der man Apps sucht oder einen Prompt für Agenten eingibt. PromptQuorum hat sie nicht getestet."
        ]
      },
      "details": {
        "id": "how-installs-work",
        "title": "Wie Skripte Apps installieren und starten",
        "content": [
          "**Ein Pinokio-Skript kann beliebige Befehle ausführen sowie Dateien herunterladen und ausführen.** Das sagt die README ausdrücklich und vergleicht Pinokio mit einem Terminal.",
          "Standardmäßig laufen Skripte in einem abgeschotteten Bereich im Ordner pinokio Ihres Home-Verzeichnisses. Die README ergänzt, dass das Risiko beginnt, wenn ein Skript diesen Ordner absichtlich verlässt."
        ],
        "columns": [
          "Thema",
          "Was die README sagt"
        ],
        "rows": [
          {
            "Thema": "Skriptquelle",
            "Was die README sagt": "Öffentliche Git-Repositories; Skripte sind lesbares JSON"
          },
          {
            "Thema": "App-Speicherort",
            "Was die README sagt": "~/pinokio/api, ein Ordner pro App"
          },
          {
            "Thema": "Werkzeuge und Pakete",
            "Was die README sagt": "Eingebaute Verwaltung für Conda, Homebrew, pip und npm installiert nach ~/pinokio/bin"
          },
          {
            "Thema": "Discover-Seite",
            "Was die README sagt": "Vom Admin geprüfte Skripte in einer eingefrorenen GitHub-Organisation"
          },
          {
            "Thema": "Eigene Skripte",
            "Was die README sagt": "Erlaubt; sie laufen lokal wie Shell-Skripte"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Pinokio selbst läuft lokal, aber jede installierte App hat eine eigene Datenverarbeitung.** PromptQuorum hat den Netzwerkverkehr der Desktop-App und installierter Apps nicht untersucht."
        ],
        "items": [
          "Laut Release-Notes überträgt das Programm keine Informationen an andere vernetzte Systeme, außer der Nutzer oder Installierende verlangt es.",
          "Die Datenschutzerklärung auf pinokio.co betrifft die Registry-Website, nicht Apps von Dritten; sie nennt Kontodaten, Analysen und Check-in-Daten wie Plattform, GPU, RAM, VRAM und einen Systemfingerprint.",
          "Die Registry-Bedingungen legen die Verantwortung für Code von Dritten bei Ihnen und verlangen, vor der Installation Quelltext, Berechtigungen und Netzwerkverhalten zu prüfen.",
          "Die in der README beschriebene Discover-Prüfung führt der Pinokio-Admin durch; PromptQuorum hat weder ein Skript noch das Verfahren geprüft.",
          "Die Betreiber der Registry werden nicht genannt. Die Bedingungen nutzen das Recht von Delaware, und die Erklärung erwähnt eine Verarbeitung in den USA."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pinokio im Vergleich zu Alternativen",
        "content": [
          "Diese Installer und Laufzeitumgebungen stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Pinokio",
            "Sinnvoll, wenn": "Sie einen Launcher für viele Open-Source-Apps wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[DreamServer](/de/power-local-llm/dreamserver-review)",
            "Sinnvoll, wenn": "Sie einen fertigen lokalen KI-Stack wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Self-Hosted AI Starter Kit](/de/power-local-llm/self-hosted-ai-starter-kit-review)",
            "Sinnvoll, wenn": "Sie ein Docker-Paket aus n8n und Ollama wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Easy Diffusion](/de/power-local-llm/easy-diffusion-review)",
            "Sinnvoll, wenn": "Sie nur einen Stable-Diffusion-Installer wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Jan](/de/power-local-llm/jan-review)",
            "Sinnvoll, wenn": "Sie nur eine lokale Chat-App mit Modellen wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Pinokio kostenlos?",
            "a": "Die Desktop-App ist MIT-lizenziert und kostenlos. Laut Registry-Bedingungen enthält der aktuelle Registry-Code keine Zahlungen, Abos oder Bezahlpläne. Installierte Apps können eigene Preise haben."
          },
          {
            "q": "Führt Pinokio KI-Modelle aus?",
            "a": "Nein. Es installiert und startet andere Apps. Modelle, Hardwareanforderungen und Lizenzen hängen von der jeweiligen App ab."
          },
          {
            "q": "Sind Pinokio-Skripte sicher?",
            "a": "Skripte können beliebige Befehle ausführen, wie ein Terminal. Die README beschreibt eine Prüfung für die Discover-Seite und sagt, Skripte liefen standardmäßig abgeschottet. PromptQuorum hat keine Skripte geprüft; lesen Sie Skripte von Dritten vor dem Start."
          },
          {
            "q": "Welche Systeme werden unterstützt?",
            "a": "Das neueste Release enthält Builds für Windows, macOS (.dmg und .zip) und Linux (AppImage, .deb, .rpm)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Pinokio eignet sich für Menschen, die viele Open-Source-KI-Apps ausprobieren möchten, ohne jede von Hand einzurichten, und die akzeptieren, dass Skripte Befehle auf ihrem Rechner ausführen.",
          "Die Vorbehalte: Skripte von Dritten brauchen Ihre Prüfung, die Hardwareanforderungen hängen von der App ab, das Datenschutzverhalten der Desktop-App wurde nicht untersucht, und die Betreiber werden nicht genannt."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub](https://github.com/pinokiocomputer/pinokio) — README, Lizenz und package.json.",
          "[Releases](https://github.com/pinokiocomputer/pinokio/releases) — Version 8.4.1 und Release-Notes.",
          "[Commits](https://github.com/pinokiocomputer/pinokio/commits/main) — letztes Upstream-Update.",
          "[Dokumentation](https://pinokio.co/docs) — Handbuch.",
          "[Datenschutzerklärung](https://pinokio.co/privacy) — Datenverarbeitung der Registry.",
          "[Bedingungen](https://pinokio.co/terms) — Code von Dritten und anwendbares Recht."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale LLMs: Ausführen und Bereitstellen im Vergleich](/de/power-local-llm/local-llm-run-serve-compared) — Laufzeitumgebungen und Manager im Überblick.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/pinokio-review-hero-es.webp",
    "title": "Pinokio: lanzador de un clic para apps de IA de código abierto",
    "seoTitle": "Pinokio: análisis del lanzador de apps de IA local",
    "intro": "Pinokio es una app de escritorio gratuita y de código abierto que instala y ejecuta otros proyectos de código abierto mediante scripts de repositorios Git. No incluye ningún modelo propio. Este análisis cubre descargas, cómo funcionan las instalaciones, lo que dice el proyecto sobre seguridad de scripts y privacidad, y qué alternativas comparar.",
    "metaDescription": "Pinokio es un lanzador de escritorio con licencia MIT para apps de IA de código abierto, con versiones para macOS, Windows y Linux. Scripts, privacidad, alternativas.",
    "twitterDescription": "Pinokio: lanzador gratuito que instala apps de IA de código abierto con scripts de Git. Fuentes revisadas, sin prueba práctica.",
    "audience": "Personas que quieren probar muchas apps de IA de código abierto en su propio equipo sin configurar cada una en la terminal, y que están dispuestas a revisar scripts de terceros.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pinokio review",
    "targetKeywords": [
      "pinokio análisis",
      "pinokio ia",
      "instalar pinokio",
      "instalador ia un clic",
      "alternativas a pinokio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pinokio es un lanzador de escritorio que instala y ejecuta otras apps de código abierto con scripts de repositorios Git.** Es gratuito y tiene licencia MIT, pero las apps que lanza tienen sus propias licencias, requisitos de hardware y tratamiento de datos. Este análisis se basa en el repositorio, las versiones y las políticas de pinokio.co, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Qué hace Pinokio?",
        "answer": "Pinokio instala y ejecuta otros proyectos de código abierto mediante scripts. Su README lo describe como un lanzador de un clic y lo compara con una terminal con interfaz amigable.",
        "bullets": [
          "La app de escritorio tiene licencia MIT y es gratuita; no se indica ningún plan de pago.",
          "La versión 8.4.1 tiene compilaciones para Windows, macOS y Linux.",
          "Los scripts pueden ejecutar cualquier comando, así que conviene revisar los de terceros antes de usarlos."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener Pinokio",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-pinokio"
      },
      {
        "label": "Cómo funcionan las instalaciones",
        "anchor": "how-installs-work"
      },
      {
        "label": "Privacidad y límites",
        "anchor": "privacy"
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
            "text": "Pinokio es un lanzador de escritorio gratuito que instala y ejecuta otras apps de código abierto con scripts basados en Git."
          },
          {
            "type": "plain-terms",
            "text": "Eliges una app, Pinokio ejecuta su script de instalación y después la app se inicia desde la misma ventana."
          }
        ],
        "items": [
          "Compilaciones para Windows, macOS y Linux; la app de escritorio tiene licencia MIT.",
          "Pinokio no ejecuta ningún modelo de IA por sí mismo; cada app trae sus modelos, requisitos de hardware y licencia.",
          "Los scripts pueden ejecutar cualquier comando, como una terminal; el README describe una revisión para la página Discover.",
          "La última versión es la 8.4.1 del 24 de noviembre de 2026; el último commit es del 25 de noviembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener Pinokio",
        "content": [
          "**Descarga el instalador para tu sistema desde GitHub Releases o desde el sitio oficial.** La última versión incluye Pinokio.exe para Windows, compilaciones .dmg y .zip para macOS, y paquetes AppImage, .deb y .rpm para Linux."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[pinokio.co](https://pinokio.co)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[GitHub Releases](https://github.com/pinokiocomputer/pinokio/releases/latest)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Pinokio en GitHub](https://github.com/pinokiocomputer/pinokio)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Manual de Pinokio](https://pinokio.co/docs)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad del Registry](https://pinokio.co/privacy)"
          },
          {
            "Elemento": "Términos",
            "Enlace": "[Términos del Registry](https://pinokio.co/terms)"
          }
        ],
        "note": "Las notas de la versión indican que los primeros paquetes de Linux de la 8.4.1 fallaban al iniciar en la mayoría de distribuciones y se recompilaron el 25 de noviembre de 2026. Cada app instalada trae sus propios requisitos de hardware."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Pinokio"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Pinokio": "8.4.1"
          },
          {
            "Atributo": "Última actualización",
            "Pinokio": "25 de noviembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Pinokio": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Pinokio": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Instala",
            "Pinokio": "Apps de código abierto de repositorios Git"
          },
          {
            "Atributo": "Precio",
            "Pinokio": "Gratis; no se indica plan de pago"
          },
          {
            "Atributo": "Empresa",
            "Pinokio": "Operadores sin nombrar; términos bajo la ley de Delaware (EE. UU.)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pinokio",
        "title": "Qué hace Pinokio",
        "content": [
          "**Pinokio es un lanzador de proyectos de código abierto.** El README lo describe como un lanzador de un clic y como una aplicación de terminal con interfaz amigable que puede ejecutar scripts.",
          "Puedes escribir tus propios scripts o instalar uno desde la página Discover. Tras la instalación, la app se inicia desde Pinokio y no tienes que teclear los comandos de configuración.",
          "Las notas de la versión 8.4.1 mencionan además una «Universal Bar» para buscar apps o escribir un prompt para agentes. PromptQuorum no la probó."
        ]
      },
      "details": {
        "id": "how-installs-work",
        "title": "Cómo instalan y ejecutan apps los scripts",
        "content": [
          "**Un script de Pinokio puede ejecutar cualquier comando y descargar y ejecutar archivos.** El README lo dice con claridad y compara Pinokio con una terminal.",
          "Por defecto, los scripts se ejecutan en una ubicación aislada dentro de la carpeta pinokio de tu directorio personal. El README añade que el riesgo aparece cuando un script sale de esa carpeta a propósito."
        ],
        "columns": [
          "Tema",
          "Qué dice el README"
        ],
        "rows": [
          {
            "Tema": "Origen de los scripts",
            "Qué dice el README": "Repositorios Git públicos; los scripts son JSON legible"
          },
          {
            "Tema": "Ubicación de las apps",
            "Qué dice el README": "~/pinokio/api, una carpeta por app"
          },
          {
            "Tema": "Herramientas y paquetes",
            "Qué dice el README": "Los gestores integrados Conda, Homebrew, pip y npm instalan en ~/pinokio/bin"
          },
          {
            "Tema": "Página Discover",
            "Qué dice el README": "Scripts revisados por el administrador en una organización de GitHub congelada"
          },
          {
            "Tema": "Tus propios scripts",
            "Qué dice el README": "Permitidos; se ejecutan en local como scripts de shell"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Pinokio se ejecuta en local, pero cada app instalada tiene su propio tratamiento de datos.** PromptQuorum no inspeccionó el tráfico de red de la app de escritorio ni de ninguna app instalada."
        ],
        "items": [
          "Las notas de la versión dicen que el programa no transfiere información a otros sistemas en red salvo que lo pida el usuario o quien lo instala.",
          "La política de privacidad de pinokio.co cubre el sitio del Registry, no las apps de terceros; menciona datos de cuenta, analíticas y datos de check-in como plataforma, GPU, RAM, VRAM y una huella del sistema.",
          "Los términos del Registry atribuyen a ti la responsabilidad por el código de terceros y piden revisar el código, los permisos y el comportamiento de red antes de instalar.",
          "La revisión de Discover descrita en el README la hace el administrador de Pinokio; PromptQuorum no auditó ningún script ni el proceso.",
          "No se nombra a los operadores del Registry. Los términos usan la ley de Delaware y la política menciona tratamiento de datos en Estados Unidos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pinokio frente a las alternativas",
        "content": [
          "Estos instaladores y entornos de ejecución también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Pinokio",
            "Elígela si": "Quieres un solo lanzador para muchas apps de código abierto",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[DreamServer](/es/power-local-llm/dreamserver-review)",
            "Elígela si": "Quieres un stack de IA local ya preparado",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Self-Hosted AI Starter Kit](/es/power-local-llm/self-hosted-ai-starter-kit-review)",
            "Elígela si": "Quieres un paquete Docker con n8n y Ollama",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Easy Diffusion](/es/power-local-llm/easy-diffusion-review)",
            "Elígela si": "Solo quieres un instalador de Stable Diffusion",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Jan](/es/power-local-llm/jan-review)",
            "Elígela si": "Solo quieres una app de chat local con modelos",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Pinokio es gratis?",
            "a": "La app de escritorio tiene licencia MIT y es gratuita. Los términos del Registry dicen que el código actual del Registry no incluye pagos, suscripciones ni planes de pago. Las apps que instales pueden tener sus propios precios."
          },
          {
            "q": "¿Pinokio ejecuta modelos de IA?",
            "a": "No. Instala y ejecuta otras apps. Los modelos, los requisitos de hardware y las licencias dependen de cada app."
          },
          {
            "q": "¿Son seguros los scripts de Pinokio?",
            "a": "Los scripts pueden ejecutar cualquier comando, como una terminal. El README describe una revisión para la página Discover y dice que los scripts se ejecutan aislados por defecto. PromptQuorum no auditó scripts; lee los de terceros antes de ejecutarlos."
          },
          {
            "q": "¿Qué sistemas admite?",
            "a": "La última versión tiene compilaciones para Windows, macOS (.dmg y .zip) y Linux (AppImage, .deb, .rpm)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Pinokio sirve a quienes quieren probar muchas apps de IA de código abierto sin configurar cada una a mano y aceptan que los scripts ejecuten comandos en su equipo.",
          "Las reservas: los scripts de terceros requieren tu revisión, los requisitos de hardware dependen de cada app, no se inspeccionó el comportamiento de privacidad de la app de escritorio y no se nombra a los operadores."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub](https://github.com/pinokiocomputer/pinokio) — README, licencia y package.json.",
          "[Releases](https://github.com/pinokiocomputer/pinokio/releases) — versión 8.4.1 y sus notas.",
          "[Commits](https://github.com/pinokiocomputer/pinokio/commits/main) — última actualización upstream.",
          "[Documentación](https://pinokio.co/docs) — manual.",
          "[Política de privacidad](https://pinokio.co/privacy) — datos del Registry.",
          "[Términos](https://pinokio.co/terms) — código de terceros y ley aplicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[LLM locales: ejecutar y servir, comparados](/es/power-local-llm/local-llm-run-serve-compared) — entornos de ejecución y gestores lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/pinokio-review-hero-fr.webp",
    "title": "Pinokio : lanceur en un clic pour applis d’IA open source",
    "seoTitle": "Pinokio : le lanceur d’applis d’IA locale expliqué",
    "intro": "Pinokio est une appli de bureau gratuite et open source qui installe et lance d’autres projets open source grâce à des scripts issus de dépôts Git. Elle n’embarque aucun modèle. Ce test couvre les téléchargements, le fonctionnement des installations, ce que le projet dit de la sécurité des scripts et de la confidentialité, et les alternatives à comparer.",
    "metaDescription": "Pinokio est un lanceur de bureau sous licence MIT pour applis d’IA open source, avec versions macOS, Windows et Linux. Scripts, confidentialité, alternatives.",
    "twitterDescription": "Pinokio : lanceur gratuit qui installe des applis d’IA open source via des scripts Git. Sources vérifiées, sans test pratique.",
    "audience": "Les personnes qui veulent essayer de nombreuses applis d’IA open source sur leur machine sans configurer chacune dans un terminal, et qui acceptent de relire des scripts tiers.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pinokio review",
    "targetKeywords": [
      "test pinokio",
      "pinokio ia",
      "installer pinokio",
      "installeur ia en un clic",
      "alternatives à pinokio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pinokio est un lanceur de bureau qui installe et exécute d’autres applis open source avec des scripts issus de dépôts Git.** Il est gratuit et sous licence MIT, mais les applis qu’il lance ont leurs propres licences, besoins matériels et traitements de données. Ce test s’appuie sur le dépôt, les versions et les politiques de pinokio.co, pas sur des essais pratiques.",
    "quickAnswerTop": {
      "fr": {
        "question": "Que fait Pinokio ?",
        "answer": "Pinokio installe et lance d’autres projets open source au moyen de scripts. Son README le décrit comme un lanceur en un clic, comparable à un terminal doté d’une interface conviviale.",
        "bullets": [
          "L’appli de bureau est sous licence MIT et gratuite ; aucune offre payante n’est indiquée.",
          "La version 8.4.1 existe pour Windows, macOS et Linux.",
          "Les scripts peuvent exécuter n’importe quelle commande ; mieux vaut relire les scripts tiers avant de les lancer."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Pinokio",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-pinokio"
      },
      {
        "label": "Comment fonctionnent les installations",
        "anchor": "how-installs-work"
      },
      {
        "label": "Confidentialité et limites",
        "anchor": "privacy"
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
            "text": "Pinokio est un lanceur de bureau gratuit qui installe et exécute d’autres applis open source à partir de scripts Git."
          },
          {
            "type": "plain-terms",
            "text": "Vous choisissez une appli, Pinokio exécute son script d’installation, puis l’appli démarre depuis la même fenêtre."
          }
        ],
        "items": [
          "Versions pour Windows, macOS et Linux ; l’appli de bureau est sous licence MIT.",
          "Pinokio n’exécute aucun modèle d’IA lui-même ; chaque appli apporte ses modèles, ses besoins matériels et sa licence.",
          "Les scripts peuvent exécuter n’importe quelle commande, comme un terminal ; le README décrit une vérification pour la page Discover.",
          "La dernière version est la 8.4.1 du 24 novembre 2026 ; le dernier commit date du 25 novembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Pinokio",
        "content": [
          "**Téléchargez l’installeur pour votre système depuis GitHub Releases ou le site officiel.** La dernière version propose Pinokio.exe pour Windows, des builds .dmg et .zip pour macOS, et des paquets AppImage, .deb et .rpm pour Linux."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[pinokio.co](https://pinokio.co)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[GitHub Releases](https://github.com/pinokiocomputer/pinokio/releases/latest)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Pinokio sur GitHub](https://github.com/pinokiocomputer/pinokio)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Manuel de Pinokio](https://pinokio.co/docs)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité du Registry](https://pinokio.co/privacy)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions du Registry](https://pinokio.co/terms)"
          }
        ],
        "note": "Les notes de version indiquent que les premiers paquets Linux de la 8.4.1 plantaient au démarrage sur la plupart des distributions et ont été reconstruits le 25 novembre 2026. Chaque appli installée a ses propres besoins matériels."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Pinokio"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Pinokio": "8.4.1"
          },
          {
            "Critère": "Dernière mise à jour",
            "Pinokio": "25 novembre 2026"
          },
          {
            "Critère": "Licence",
            "Pinokio": "MIT"
          },
          {
            "Critère": "Plateforme",
            "Pinokio": "Windows, macOS, Linux"
          },
          {
            "Critère": "Installe",
            "Pinokio": "Applis open source issues de dépôts Git"
          },
          {
            "Critère": "Prix",
            "Pinokio": "Gratuit ; aucune offre payante indiquée"
          },
          {
            "Critère": "Entreprise",
            "Pinokio": "Opérateurs non nommés ; conditions sous droit du Delaware (États-Unis)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pinokio",
        "title": "Ce que fait Pinokio",
        "content": [
          "**Pinokio est un lanceur de projets open source.** Le README le décrit comme un lanceur en un clic et comme une application de terminal à l’interface conviviale, capable d’exécuter des scripts.",
          "Vous pouvez écrire vos propres scripts ou en installer un depuis la page Discover. Après l’installation, l’appli se lance depuis Pinokio, sans que vous tapiez vous-même les commandes de configuration.",
          "Les notes de la version 8.4.1 mentionnent aussi une « Universal Bar » pour chercher des applis ou saisir un prompt destiné à des agents. PromptQuorum ne l’a pas testée."
        ]
      },
      "details": {
        "id": "how-installs-work",
        "title": "Comment les scripts installent et lancent les applis",
        "content": [
          "**Un script Pinokio peut exécuter n’importe quelle commande, télécharger des fichiers et les exécuter.** Le README le dit explicitement et compare Pinokio à un terminal.",
          "Par défaut, les scripts s’exécutent dans un emplacement isolé, sous le dossier pinokio de votre répertoire personnel. Le README précise que le risque apparaît quand un script quitte volontairement ce dossier."
        ],
        "columns": [
          "Sujet",
          "Ce que dit le README"
        ],
        "rows": [
          {
            "Sujet": "Source des scripts",
            "Ce que dit le README": "Dépôts Git publics ; les scripts sont du JSON lisible"
          },
          {
            "Sujet": "Emplacement des applis",
            "Ce que dit le README": "~/pinokio/api, un dossier par appli"
          },
          {
            "Sujet": "Outils et paquets",
            "Ce que dit le README": "Les gestionnaires intégrés Conda, Homebrew, pip et npm installent dans ~/pinokio/bin"
          },
          {
            "Sujet": "Page Discover",
            "Ce que dit le README": "Scripts examinés par l’administrateur, dans une organisation GitHub figée"
          },
          {
            "Sujet": "Vos propres scripts",
            "Ce que dit le README": "Autorisés ; ils s’exécutent en local comme des scripts shell"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Pinokio s’exécute en local, mais chaque appli installée a son propre traitement des données.** PromptQuorum n’a inspecté ni le trafic réseau de l’appli de bureau ni celui des applis installées."
        ],
        "items": [
          "Les notes de version disent que le programme ne transfère aucune information vers d’autres systèmes en réseau, sauf demande de l’utilisateur ou de la personne qui l’installe.",
          "La politique de confidentialité de pinokio.co couvre le site du Registry, pas les applis tierces ; elle cite des données de compte, des analyses et des données de check-in comme la plateforme, le GPU, la RAM, la VRAM et une empreinte du système.",
          "Les conditions du Registry vous rendent responsable du code tiers et demandent de vérifier le code source, les autorisations et le comportement réseau avant l’installation.",
          "La vérification Discover décrite dans le README est menée par l’administrateur de Pinokio ; PromptQuorum n’a audité ni un script ni le processus.",
          "Les opérateurs du Registry ne sont pas nommés. Les conditions relèvent du droit du Delaware et la politique évoque un traitement aux États-Unis."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pinokio face aux alternatives",
        "content": [
          "Ces installeurs et environnements d’exécution figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Pinokio",
            "À choisir si": "Vous voulez un seul lanceur pour de nombreuses applis open source",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[DreamServer](/fr/power-local-llm/dreamserver-review)",
            "À choisir si": "Vous voulez une pile d’IA locale prête à l’emploi",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Self-Hosted AI Starter Kit](/fr/power-local-llm/self-hosted-ai-starter-kit-review)",
            "À choisir si": "Vous voulez un lot Docker avec n8n et Ollama",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Easy Diffusion](/fr/power-local-llm/easy-diffusion-review)",
            "À choisir si": "Vous voulez seulement un installeur Stable Diffusion",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Jan](/fr/power-local-llm/jan-review)",
            "À choisir si": "Vous voulez seulement une appli de chat locale avec modèles",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Pinokio est-il gratuit ?",
            "a": "L’appli de bureau est sous licence MIT et gratuite. Selon les conditions du Registry, le code actuel du Registry ne comprend ni paiements, ni abonnements, ni offres payantes. Les applis installées peuvent avoir leurs propres prix."
          },
          {
            "q": "Pinokio exécute-t-il des modèles d’IA ?",
            "a": "Non. Il installe et lance d’autres applis. Les modèles, les besoins matériels et les licences dépendent de chaque appli."
          },
          {
            "q": "Les scripts Pinokio sont-ils sûrs ?",
            "a": "Les scripts peuvent exécuter n’importe quelle commande, comme un terminal. Le README décrit une vérification pour la page Discover et indique que les scripts s’exécutent isolés par défaut. PromptQuorum n’a audité aucun script ; relisez les scripts tiers avant de les lancer."
          },
          {
            "q": "Quels systèmes sont pris en charge ?",
            "a": "La dernière version propose des builds pour Windows, macOS (.dmg et .zip) et Linux (AppImage, .deb, .rpm)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Pinokio convient à celles et ceux qui veulent essayer de nombreuses applis d’IA open source sans configurer chacune à la main, et qui acceptent que des scripts exécutent des commandes sur leur machine.",
          "Les réserves : les scripts tiers demandent votre relecture, les besoins matériels dépendent de chaque appli, le comportement de l’appli de bureau en matière de confidentialité n’a pas été inspecté et les opérateurs ne sont pas nommés."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub](https://github.com/pinokiocomputer/pinokio) — README, licence et package.json.",
          "[Releases](https://github.com/pinokiocomputer/pinokio/releases) — version 8.4.1 et ses notes.",
          "[Commits](https://github.com/pinokiocomputer/pinokio/commits/main) — dernière mise à jour en amont.",
          "[Documentation](https://pinokio.co/docs) — manuel.",
          "[Politique de confidentialité](https://pinokio.co/privacy) — données du Registry.",
          "[Conditions](https://pinokio.co/terms) — code tiers et droit applicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[LLM locaux : exécuter et servir, comparatif](/fr/power-local-llm/local-llm-run-serve-compared) — environnements d’exécution et gestionnaires côte à côte.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/pinokio-review-hero-ja.webp",
    "title": "Pinokioレビュー：オープンソースAIアプリのワンクリックランチャー",
    "seoTitle": "Pinokioレビュー：ローカルAIアプリ用ランチャー解説",
    "intro": "Pinokioは、Gitリポジトリ上のスクリプトで他のオープンソースプロジェクトをインストール・起動する、無料のオープンソース製デスクトップアプリです。モデル自体は同梱しません。このレビューでは、ダウンロード、インストールの仕組み、スクリプトの安全性とプライバシーに関するプロジェクトの説明、比較すべき代替ツールを扱います。",
    "metaDescription": "PinokioはMITライセンスのデスクトップランチャーで、macOS・Windows・Linux版があります。スクリプトの仕組み、プライバシー、代替ツールを解説します。",
    "twitterDescription": "Pinokioレビュー：GitスクリプトでオープンソースAIアプリを入れる無料ランチャー。情報源を確認、実機テストは未実施。",
    "audience": "多くのオープンソースAIアプリを、ターミナルで個別に設定せずに自分のPCで試したい方。サードパーティ製スクリプトを確認する意思がある方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pinokio review",
    "targetKeywords": [
      "Pinokio レビュー",
      "Pinokio AI",
      "Pinokio インストール",
      "ワンクリック AI インストーラー",
      "Pinokio 代替"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pinokioは、Gitリポジトリ上のスクリプトで他のオープンソースアプリをインストール・実行するデスクトップランチャーです。** 無料でMITライセンスですが、起動するアプリには各自のライセンス、必要なハードウェア、データの扱いがあります。このレビューはリポジトリ、リリース、pinokio.coのポリシーに基づき、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Pinokioは何をするものですか？",
        "answer": "Pinokioはスクリプトで他のオープンソースプロジェクトをインストールして起動します。READMEは、ワンクリックのランチャーであり、使いやすい画面を備えたターミナルのようなものだと説明しています。",
        "bullets": [
          "デスクトップアプリはMITライセンスで無料です。有料プランの記載はありません。",
          "バージョン8.4.1にはWindows、macOS、Linux向けのビルドがあります。",
          "スクリプトは任意のコマンドを実行できるため、サードパーティ製は実行前に確認してください。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Pinokioの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-pinokio"
      },
      {
        "label": "インストールの仕組み",
        "anchor": "how-installs-work"
      },
      {
        "label": "プライバシーと制限",
        "anchor": "privacy"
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
            "text": "Pinokioは、Gitベースのスクリプトで他のオープンソースアプリをインストール・実行する無料のデスクトップランチャーです。"
          },
          {
            "type": "plain-terms",
            "text": "アプリを選ぶとPinokioがインストール用スクリプトを実行し、そのあと同じ画面からアプリを起動します。"
          }
        ],
        "items": [
          "Windows、macOS、Linux向けビルドがあり、デスクトップアプリはMITライセンスです。",
          "Pinokio自体はAIモデルを実行しません。モデル、必要なハードウェア、ライセンスはアプリごとに異なります。",
          "スクリプトはターミナルのように任意のコマンドを実行できます。READMEはDiscoverページ向けの審査について説明しています。",
          "最新リリースは2026年11月24日の8.4.1で、最後のコミットは2026年11月25日です。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Pinokioの入手",
        "content": [
          "**お使いのOS向けのインストーラーを、GitHub Releasesまたは公式サイトから入手してください。** 最新リリースには、Windows用のPinokio.exe、macOS用の.dmgと.zip、Linux用のAppImage・.deb・.rpmがあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[pinokio.co](https://pinokio.co)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[GitHub Releases](https://github.com/pinokiocomputer/pinokio/releases/latest)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのPinokio](https://github.com/pinokiocomputer/pinokio)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[Pinokioマニュアル](https://pinokio.co/docs)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Registryのプライバシーポリシー](https://pinokio.co/privacy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[Registryの利用規約](https://pinokio.co/terms)"
          }
        ],
        "note": "リリースノートによると、8.4.1の最初のLinuxパッケージはほとんどのディストリビューションで起動時にクラッシュし、2026年11月25日に作り直されました。インストールする各アプリには、それぞれ必要なハードウェアがあります。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "Pinokio"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Pinokio": "8.4.1"
          },
          {
            "項目": "最終更新",
            "Pinokio": "2026年11月25日"
          },
          {
            "項目": "ライセンス",
            "Pinokio": "MIT"
          },
          {
            "項目": "対応環境",
            "Pinokio": "Windows、macOS、Linux"
          },
          {
            "項目": "インストール対象",
            "Pinokio": "Gitリポジトリ上のオープンソースアプリ"
          },
          {
            "項目": "料金",
            "Pinokio": "無料。有料プランの記載なし"
          },
          {
            "項目": "運営会社",
            "Pinokio": "運営者の名称は記載なし。規約はデラウェア州法（米国）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pinokio",
        "title": "Pinokioでできること",
        "content": [
          "**Pinokioはオープンソースプロジェクト用のランチャーです。** READMEは、ワンクリックのランチャーであり、スクリプトを実行できる使いやすいターミナルアプリだと説明しています。",
          "自分でスクリプトを書くことも、Discoverページから入れることもできます。インストール後はPinokioからアプリを起動でき、セットアップのコマンドを自分で入力する必要はありません。",
          "8.4.1のリリースノートには、アプリの検索やエージェント向けプロンプトの入力ができる「Universal Bar」も記載されています。PromptQuorumは試していません。"
        ]
      },
      "details": {
        "id": "how-installs-work",
        "title": "スクリプトがアプリを入れて動かす仕組み",
        "content": [
          "**Pinokioのスクリプトは、任意のコマンドの実行、ファイルのダウンロードと実行ができます。** READMEにそう明記され、Pinokioはターミナルにたとえられています。",
          "既定では、スクリプトはホームフォルダ内のpinokioフォルダ配下の分離された場所で動きます。READMEは、スクリプトが意図的にそのフォルダの外へ出るときにリスクが生じると述べています。"
        ],
        "columns": [
          "項目",
          "READMEの記載"
        ],
        "rows": [
          {
            "項目": "スクリプトの出どころ",
            "READMEの記載": "公開Gitリポジトリ。スクリプトは読めるJSON"
          },
          {
            "項目": "アプリの保存先",
            "READMEの記載": "~/pinokio/api、アプリごとに1フォルダ"
          },
          {
            "項目": "ツールとパッケージ",
            "READMEの記載": "内蔵のConda、Homebrew、pip、npmが~/pinokio/binにインストール"
          },
          {
            "項目": "Discoverページ",
            "READMEの記載": "管理者が審査したスクリプトを、凍結したGitHub組織に置く"
          },
          {
            "項目": "自作スクリプト",
            "READMEの記載": "可能。シェルスクリプトのようにローカルで動く"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**Pinokio自体はローカルで動きますが、インストールした各アプリには独自のデータの扱いがあります。** PromptQuorumは、デスクトップアプリやインストール済みアプリの通信を調べていません。"
        ],
        "items": [
          "リリースノートによると、このプログラムは、ユーザーまたは設置者が求めない限り、他のネットワーク上のシステムへ情報を送りません。",
          "pinokio.coのプライバシーポリシーはRegistryサイトが対象で、サードパーティ製アプリは対象外です。アカウント情報、分析データ、プラットフォーム・GPU・RAM・VRAM・システムのフィンガープリントなどのチェックイン情報が挙げられています。",
          "Registryの規約は、サードパーティ製コードの責任を利用者に負わせ、インストール前にソース、権限、通信の挙動を確認するよう求めています。",
          "READMEに書かれたDiscoverの審査はPinokioの管理者が行います。PromptQuorumはスクリプトも審査の過程も監査していません。",
          "Registryの運営者名は記載されていません。規約はデラウェア州法に基づき、ポリシーには米国での処理への言及があります。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pinokioと代替ツールの比較",
        "content": [
          "ディレクトリには、次のインストーラーとランタイムも掲載されています。"
        ],
        "columns": [
          "ツール",
          "選ぶ場面",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Pinokio",
            "選ぶ場面": "多くのオープンソースアプリを1つのランチャーで扱いたい",
            "料金": "無料"
          },
          {
            "ツール": "[DreamServer](/ja/power-local-llm/dreamserver-review)",
            "選ぶ場面": "用意済みのローカルAIスタックがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Self-Hosted AI Starter Kit](/ja/power-local-llm/self-hosted-ai-starter-kit-review)",
            "選ぶ場面": "n8nとOllamaのDockerセットがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Easy Diffusion](/ja/power-local-llm/easy-diffusion-review)",
            "選ぶ場面": "Stable Diffusionのインストーラーだけがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Jan](/ja/power-local-llm/jan-review)",
            "選ぶ場面": "モデル付きのローカルチャットアプリだけがほしい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Pinokioは無料ですか？",
            "a": "デスクトップアプリはMITライセンスで無料です。Registryの規約には、現在のRegistryのコードに決済、サブスクリプション、有料プランはないと書かれています。インストールするアプリには独自の料金がある場合があります。"
          },
          {
            "q": "PinokioはAIモデルを実行しますか？",
            "a": "いいえ。他のアプリをインストールして起動するだけです。モデル、必要なハードウェア、ライセンスはアプリごとに異なります。"
          },
          {
            "q": "Pinokioのスクリプトは安全ですか？",
            "a": "スクリプトはターミナルのように任意のコマンドを実行できます。READMEはDiscoverページ向けの審査を説明し、スクリプトは既定で分離されて動くとしています。PromptQuorumはスクリプトを監査していないため、サードパーティ製は実行前に読んでください。"
          },
          {
            "q": "対応OSは？",
            "a": "最新リリースには、Windows、macOS（.dmgと.zip）、Linux（AppImage、.deb、.rpm）向けのビルドがあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Pinokioは、多くのオープンソースAIアプリを個別に手作業で設定せず試したい人、スクリプトが自分のPC上でコマンドを実行することを受け入れられる人に向いています。",
          "留意点：サードパーティ製スクリプトは自分で確認する必要があり、必要なハードウェアはアプリごとに異なり、デスクトップアプリのプライバシー面の挙動は未調査で、運営者名も記載されていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub](https://github.com/pinokiocomputer/pinokio) — README、ライセンス、package.json。",
          "[Releases](https://github.com/pinokiocomputer/pinokio/releases) — バージョン8.4.1とリリースノート。",
          "[Commits](https://github.com/pinokiocomputer/pinokio/commits/main) — 上流の最終更新。",
          "[ドキュメント](https://pinokio.co/docs) — マニュアル。",
          "[プライバシーポリシー](https://pinokio.co/privacy) — Registryのデータの扱い。",
          "[利用規約](https://pinokio.co/terms) — サードパーティ製コードと準拠法。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルLLMの実行・提供ツール比較](/ja/power-local-llm/local-llm-run-serve-compared) — ランタイムと管理ツールを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/pinokio-review-hero-zh.webp",
    "title": "Pinokio 评测：开源 AI 应用的一键启动器",
    "seoTitle": "Pinokio 评测：本地 AI 应用启动器详解",
    "intro": "Pinokio 是一款免费开源的桌面应用，通过 Git 仓库中的脚本安装并运行其他开源项目，自身不带任何模型。本文介绍下载方式、安装原理、项目对脚本安全与隐私的说明，以及可对比的替代工具。",
    "metaDescription": "Pinokio 是 MIT 许可的开源 AI 应用桌面启动器，提供 macOS、Windows 和 Linux 版本。脚本安装原理、隐私说明、替代工具。",
    "twitterDescription": "Pinokio 评测：用 Git 脚本安装开源 AI 应用的免费启动器。已核对来源，未实际测试。",
    "audience": "想在自己电脑上试用大量开源 AI 应用、又不想逐个在终端里配置，并愿意审查第三方脚本的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pinokio review",
    "targetKeywords": [
      "pinokio 评测",
      "pinokio ai",
      "pinokio 安装",
      "一键 ai 安装器",
      "pinokio 替代品"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pinokio 是一款桌面启动器，通过 Git 仓库中的脚本安装并运行其他开源应用。** 它免费且采用 MIT 许可，但所启动的应用有各自的许可证、硬件要求和数据处理方式。本文依据代码仓库、发行版和 pinokio.co 的政策撰写，未做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "Pinokio 是做什么的？",
        "answer": "Pinokio 用脚本安装并启动其他开源项目。其 README 称它是一键启动器，类似带有友好界面的终端。",
        "bullets": [
          "桌面应用采用 MIT 许可且免费，未列出付费方案。",
          "8.4.1 版提供 Windows、macOS 和 Linux 构建。",
          "脚本可以执行任意命令，运行第三方脚本前最好先查看。"
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Pinokio",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "主要功能",
        "anchor": "what-is-pinokio"
      },
      {
        "label": "安装原理",
        "anchor": "how-installs-work"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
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
            "text": "Pinokio 是一款免费的桌面启动器，通过基于 Git 的脚本安装并运行其他开源应用。"
          },
          {
            "type": "plain-terms",
            "text": "你选择一个应用，Pinokio 运行它的安装脚本，之后在同一窗口里启动该应用。"
          }
        ],
        "items": [
          "提供 Windows、macOS 和 Linux 构建，桌面应用采用 MIT 许可。",
          "Pinokio 自身不运行 AI 模型，模型、硬件要求和许可证由各应用决定。",
          "脚本可像终端一样执行任意命令；README 介绍了针对 Discover 页面的审核流程。",
          "最新发行版是 2026 年 11 月 24 日的 8.4.1，最近一次提交在 2026 年 11 月 25 日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Pinokio",
        "content": [
          "**请从 GitHub Releases 或官网下载适合你系统的安装包。** 最新发行版包含 Windows 的 Pinokio.exe、macOS 的 .dmg 和 .zip，以及 Linux 的 AppImage、.deb 和 .rpm。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[pinokio.co](https://pinokio.co)"
          },
          {
            "项目": "下载",
            "链接": "[GitHub Releases](https://github.com/pinokiocomputer/pinokio/releases/latest)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Pinokio](https://github.com/pinokiocomputer/pinokio)"
          },
          {
            "项目": "文档",
            "链接": "[Pinokio 手册](https://pinokio.co/docs)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Registry 隐私政策](https://pinokio.co/privacy)"
          },
          {
            "项目": "服务条款",
            "链接": "[Registry 服务条款](https://pinokio.co/terms)"
          }
        ],
        "note": "发行说明称，8.4.1 最初的 Linux 安装包在大多数发行版上启动即崩溃，已于 2026 年 11 月 25 日重新构建。每个所装应用都有各自的硬件要求。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "Pinokio"
        ],
        "rows": [
          {
            "项目": "版本",
            "Pinokio": "8.4.1"
          },
          {
            "项目": "最近更新",
            "Pinokio": "2026 年 11 月 25 日"
          },
          {
            "项目": "许可证",
            "Pinokio": "MIT"
          },
          {
            "项目": "平台",
            "Pinokio": "Windows、macOS、Linux"
          },
          {
            "项目": "安装对象",
            "Pinokio": "Git 仓库中的开源应用"
          },
          {
            "项目": "价格",
            "Pinokio": "免费；未列出付费方案"
          },
          {
            "项目": "公司",
            "Pinokio": "运营方未具名；条款适用美国特拉华州法律"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pinokio",
        "title": "Pinokio 的功能",
        "content": [
          "**Pinokio 是开源项目的启动器。** README 称它是一键启动器，也是一款界面友好、能运行脚本的终端式应用。",
          "你可以自己写脚本，也可以从 Discover 页面安装。安装完成后直接在 Pinokio 里启动应用，不必自己输入配置命令。",
          "8.4.1 的发行说明还提到一个“Universal Bar”，可搜索应用或为智能体输入提示词。PromptQuorum 未测试。"
        ]
      },
      "details": {
        "id": "how-installs-work",
        "title": "脚本如何安装并运行应用",
        "content": [
          "**Pinokio 脚本可以执行任意命令、下载文件并运行。** README 明确这样说明，并把 Pinokio 比作终端。",
          "默认情况下，脚本在用户主目录下 pinokio 文件夹内的隔离位置运行。README 补充说，风险出现在脚本有意离开该文件夹时。"
        ],
        "columns": [
          "主题",
          "README 的说法"
        ],
        "rows": [
          {
            "主题": "脚本来源",
            "README 的说法": "公开 Git 仓库；脚本是可读的 JSON"
          },
          {
            "主题": "应用位置",
            "README 的说法": "~/pinokio/api，每个应用一个文件夹"
          },
          {
            "主题": "工具与软件包",
            "README 的说法": "内置 Conda、Homebrew、pip 和 npm 安装到 ~/pinokio/bin"
          },
          {
            "主题": "Discover 页面",
            "README 的说法": "管理员审核的脚本，放在冻结的 GitHub 组织中"
          },
          {
            "主题": "自己的脚本",
            "README 的说法": "允许；像 shell 脚本一样在本地运行"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**Pinokio 本身在本地运行，但每个已装应用有各自的数据处理方式。** PromptQuorum 未检查桌面应用或任何已装应用的网络流量。"
        ],
        "items": [
          "发行说明称，除非用户或安装者要求，程序不会向其他联网系统传输信息。",
          "pinokio.co 的隐私政策适用于 Registry 网站，不涵盖第三方应用；其中列出账号数据、分析数据，以及平台、GPU、RAM、VRAM 和系统指纹等签到数据。",
          "Registry 条款把第三方代码的责任交给用户，并要求安装前查看源码、权限和网络行为。",
          "README 所述的 Discover 审核由 Pinokio 管理员执行；PromptQuorum 未审计任何脚本或该流程。",
          "Registry 的运营方未具名。条款适用特拉华州法律，政策提到在美国进行处理。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pinokio 与替代工具对比",
        "content": [
          "以下安装器与运行环境也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Pinokio",
            "适合场景": "想用一个启动器管理大量开源应用",
            "价格": "免费"
          },
          {
            "工具": "[DreamServer](/zh/power-local-llm/dreamserver-review)",
            "适合场景": "想要现成的本地 AI 套件",
            "价格": "免费"
          },
          {
            "工具": "[Self-Hosted AI Starter Kit](/zh/power-local-llm/self-hosted-ai-starter-kit-review)",
            "适合场景": "想要含 n8n 和 Ollama 的 Docker 套装",
            "价格": "免费"
          },
          {
            "工具": "[Easy Diffusion](/zh/power-local-llm/easy-diffusion-review)",
            "适合场景": "只想要 Stable Diffusion 安装器",
            "价格": "免费"
          },
          {
            "工具": "[Jan](/zh/power-local-llm/jan-review)",
            "适合场景": "只想要带模型的本地聊天应用",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Pinokio 免费吗？",
            "a": "桌面应用采用 MIT 许可且免费。Registry 条款称当前 Registry 代码不含支付、订阅或付费方案。你所装的应用可能有自己的价格。"
          },
          {
            "q": "Pinokio 会运行 AI 模型吗？",
            "a": "不会。它只负责安装并启动其他应用，模型、硬件要求和许可证取决于各应用。"
          },
          {
            "q": "Pinokio 的脚本安全吗？",
            "a": "脚本可像终端一样执行任意命令。README 介绍了针对 Discover 页面的审核，并称脚本默认在隔离环境中运行。PromptQuorum 未审计任何脚本，运行第三方脚本前请先阅读。"
          },
          {
            "q": "支持哪些系统？",
            "a": "最新发行版提供 Windows、macOS（.dmg 和 .zip）与 Linux（AppImage、.deb、.rpm）构建。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Pinokio 适合想试用大量开源 AI 应用、又不想逐个手动配置，并接受脚本会在自己电脑上执行命令的用户。",
          "需要注意：第三方脚本需自行审查，硬件要求因应用而异，桌面应用的隐私行为未经检查，运营方也未具名。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub](https://github.com/pinokiocomputer/pinokio) — README、许可证和 package.json。",
          "[Releases](https://github.com/pinokiocomputer/pinokio/releases) — 8.4.1 版及发行说明。",
          "[Commits](https://github.com/pinokiocomputer/pinokio/commits/main) — 上游最近更新。",
          "[文档](https://pinokio.co/docs) — 手册。",
          "[隐私政策](https://pinokio.co/privacy) — Registry 数据处理。",
          "[服务条款](https://pinokio.co/terms) — 第三方代码与适用法律。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 LLM 运行与服务工具对比](/zh/power-local-llm/local-llm-run-serve-compared) — 运行环境与管理器并排对比。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/pinokio-review-hero-pt.webp",
    "title": "Pinokio: lançador de um clique para apps de IA de código aberto",
    "seoTitle": "Pinokio: análise do lançador de apps de IA local",
    "intro": "O Pinokio é um app de desktop gratuito e de código aberto que instala e inicia outros projetos de código aberto com scripts de repositórios Git. Ele não traz nenhum modelo próprio. Esta análise cobre downloads, como as instalações funcionam, o que o projeto diz sobre segurança de scripts e privacidade, e quais alternativas comparar.",
    "metaDescription": "O Pinokio é um lançador de desktop com licença MIT para apps de IA de código aberto, com versões para macOS, Windows e Linux. Scripts, privacidade, alternativas.",
    "twitterDescription": "Pinokio: lançador gratuito que instala apps de IA de código aberto com scripts Git. Fontes conferidas, sem teste prático.",
    "audience": "Pessoas que querem experimentar muitos apps de IA de código aberto no próprio computador sem configurar cada um no terminal, e que aceitam revisar scripts de terceiros.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pinokio review",
    "targetKeywords": [
      "pinokio análise",
      "pinokio ia",
      "instalar pinokio",
      "instalador de ia em um clique",
      "alternativas ao pinokio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Pinokio é um lançador de desktop que instala e executa outros apps de código aberto com scripts de repositórios Git.** Ele é gratuito e tem licença MIT, mas os apps que ele inicia têm licenças, requisitos de hardware e tratamento de dados próprios. Esta análise se baseia no repositório, nas versões e nas políticas do pinokio.co, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O que o Pinokio faz?",
        "answer": "O Pinokio instala e inicia outros projetos de código aberto por meio de scripts. O README o descreve como um lançador de um clique, parecido com um terminal de interface amigável.",
        "bullets": [
          "O app de desktop tem licença MIT e é gratuito; nenhum plano pago é listado.",
          "A versão 8.4.1 tem builds para Windows, macOS e Linux.",
          "Scripts podem executar qualquer comando, então vale revisar os de terceiros antes de rodar."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Pinokio",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-pinokio"
      },
      {
        "label": "Como as instalações funcionam",
        "anchor": "how-installs-work"
      },
      {
        "label": "Privacidade e limites",
        "anchor": "privacy"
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
            "text": "O Pinokio é um lançador de desktop gratuito que instala e executa outros apps de código aberto com scripts baseados em Git."
          },
          {
            "type": "plain-terms",
            "text": "Você escolhe um app, o Pinokio executa o script de instalação e depois o app é iniciado na mesma janela."
          }
        ],
        "items": [
          "Builds para Windows, macOS e Linux; o app de desktop tem licença MIT.",
          "O Pinokio não executa nenhum modelo de IA; cada app traz seus modelos, requisitos de hardware e licença.",
          "Scripts podem executar qualquer comando, como um terminal; o README descreve uma verificação para a página Discover.",
          "A versão mais recente é a 8.4.1, de 24 de novembro de 2026; o último commit é de 25 de novembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Pinokio",
        "content": [
          "**Baixe o instalador do seu sistema no GitHub Releases ou no site oficial.** A versão mais recente inclui Pinokio.exe para Windows, builds .dmg e .zip para macOS e pacotes AppImage, .deb e .rpm para Linux."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[pinokio.co](https://pinokio.co)"
          },
          {
            "Item": "Download",
            "Link": "[GitHub Releases](https://github.com/pinokiocomputer/pinokio/releases/latest)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Pinokio no GitHub](https://github.com/pinokiocomputer/pinokio)"
          },
          {
            "Item": "Documentação",
            "Link": "[Manual do Pinokio](https://pinokio.co/docs)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade do Registry](https://pinokio.co/privacy)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos do Registry](https://pinokio.co/terms)"
          }
        ],
        "note": "As notas da versão dizem que os primeiros pacotes Linux da 8.4.1 travavam ao iniciar na maioria das distribuições e foram refeitos em 25 de novembro de 2026. Cada app instalado traz seus próprios requisitos de hardware."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Pinokio"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Pinokio": "8.4.1"
          },
          {
            "Atributo": "Última atualização",
            "Pinokio": "25 de novembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Pinokio": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "Pinokio": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Instala",
            "Pinokio": "Apps de código aberto de repositórios Git"
          },
          {
            "Atributo": "Preço",
            "Pinokio": "Grátis; nenhum plano pago listado"
          },
          {
            "Atributo": "Empresa",
            "Pinokio": "Operadores não nomeados; termos sob a lei de Delaware (EUA)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pinokio",
        "title": "O que o Pinokio faz",
        "content": [
          "**O Pinokio é um lançador de projetos de código aberto.** O README o descreve como um lançador de um clique e como um aplicativo de terminal com interface amigável que executa scripts.",
          "Você pode escrever seus próprios scripts ou instalar um pela página Discover. Depois da instalação, o app é iniciado pelo Pinokio, sem que você digite os comandos de configuração.",
          "As notas da versão 8.4.1 também citam uma «Universal Bar» para buscar apps ou digitar um prompt para agentes. A PromptQuorum não a testou."
        ]
      },
      "details": {
        "id": "how-installs-work",
        "title": "Como os scripts instalam e executam apps",
        "content": [
          "**Um script do Pinokio pode executar qualquer comando, baixar arquivos e executá-los.** O README diz isso diretamente e compara o Pinokio a um terminal.",
          "Por padrão, os scripts rodam em um local isolado dentro da pasta pinokio do seu diretório pessoal. O README acrescenta que o risco começa quando um script sai dessa pasta de propósito."
        ],
        "columns": [
          "Tema",
          "O que o README diz"
        ],
        "rows": [
          {
            "Tema": "Origem dos scripts",
            "O que o README diz": "Repositórios Git públicos; scripts são JSON legível"
          },
          {
            "Tema": "Local dos apps",
            "O que o README diz": "~/pinokio/api, uma pasta por app"
          },
          {
            "Tema": "Ferramentas e pacotes",
            "O que o README diz": "Os gerenciadores embutidos Conda, Homebrew, pip e npm instalam em ~/pinokio/bin"
          },
          {
            "Tema": "Página Discover",
            "O que o README diz": "Scripts revisados pelo administrador em uma organização do GitHub congelada"
          },
          {
            "Tema": "Seus próprios scripts",
            "O que o README diz": "Permitidos; rodam localmente como scripts de shell"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O Pinokio roda localmente, mas cada app instalado tem seu próprio tratamento de dados.** A PromptQuorum não inspecionou o tráfego de rede do app de desktop nem de apps instalados."
        ],
        "items": [
          "As notas da versão dizem que o programa não transfere informações para outros sistemas em rede, a menos que o usuário ou quem o instala peça.",
          "A política de privacidade do pinokio.co cobre o site do Registry, não apps de terceiros; ela lista dados de conta, análises e dados de check-in, como plataforma, GPU, RAM, VRAM e uma impressão digital do sistema.",
          "Os termos do Registry atribuem a você a responsabilidade pelo código de terceiros e pedem que revise código-fonte, permissões e comportamento de rede antes de instalar.",
          "A verificação do Discover descrita no README é feita pelo administrador do Pinokio; a PromptQuorum não auditou nenhum script nem o processo.",
          "Os operadores do Registry não são nomeados. Os termos usam a lei de Delaware e a política menciona processamento nos Estados Unidos."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pinokio e as alternativas",
        "content": [
          "Estes instaladores e ambientes de execução também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Pinokio",
            "Escolha se": "Você quer um lançador para muitos apps de código aberto",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[DreamServer](/pt/power-local-llm/dreamserver-review)",
            "Escolha se": "Você quer uma stack de IA local pronta",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Self-Hosted AI Starter Kit](/pt/power-local-llm/self-hosted-ai-starter-kit-review)",
            "Escolha se": "Você quer um pacote Docker com n8n e Ollama",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Easy Diffusion](/pt/power-local-llm/easy-diffusion-review)",
            "Escolha se": "Você só quer um instalador de Stable Diffusion",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Jan](/pt/power-local-llm/jan-review)",
            "Escolha se": "Você só quer um app de chat local com modelos",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Pinokio é gratuito?",
            "a": "O app de desktop tem licença MIT e é gratuito. Os termos do Registry dizem que o código atual do Registry não inclui pagamentos, assinaturas nem planos pagos. Os apps instalados podem ter preços próprios."
          },
          {
            "q": "O Pinokio executa modelos de IA?",
            "a": "Não. Ele instala e inicia outros apps. Modelos, requisitos de hardware e licenças dependem de cada app."
          },
          {
            "q": "Os scripts do Pinokio são seguros?",
            "a": "Scripts podem executar qualquer comando, como um terminal. O README descreve uma verificação para a página Discover e diz que os scripts rodam isolados por padrão. A PromptQuorum não auditou scripts; leia os de terceiros antes de rodar."
          },
          {
            "q": "Quais sistemas são compatíveis?",
            "a": "A versão mais recente tem builds para Windows, macOS (.dmg e .zip) e Linux (AppImage, .deb, .rpm)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Pinokio serve para quem quer experimentar muitos apps de IA de código aberto sem configurar cada um à mão e aceita que scripts executem comandos no próprio computador.",
          "As ressalvas: scripts de terceiros exigem sua revisão, os requisitos de hardware dependem de cada app, o comportamento de privacidade do app de desktop não foi inspecionado e os operadores não são nomeados."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub](https://github.com/pinokiocomputer/pinokio) — README, licença e package.json.",
          "[Releases](https://github.com/pinokiocomputer/pinokio/releases) — versão 8.4.1 e suas notas.",
          "[Commits](https://github.com/pinokiocomputer/pinokio/commits/main) — última atualização upstream.",
          "[Documentação](https://pinokio.co/docs) — manual.",
          "[Política de privacidade](https://pinokio.co/privacy) — dados do Registry.",
          "[Termos](https://pinokio.co/terms) — código de terceiros e lei aplicável."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[LLMs locais: executar e servir, comparados](/pt/power-local-llm/local-llm-run-serve-compared) — ambientes de execução e gerenciadores lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/pinokio-review-hero-ar.webp",
    "title": "مراجعة Pinokio: مُشغِّل بنقرة واحدة لتطبيقات الذكاء الاصطناعي المفتوحة",
    "seoTitle": "مراجعة Pinokio: شرح مُشغِّل تطبيقات الذكاء الاصطناعي المحلي",
    "intro": "Pinokio تطبيق مجاني ومفتوح المصدر لسطح المكتب يثبّت مشاريع مفتوحة المصدر أخرى ويشغّلها بسكربتات من مستودعات Git، ولا يتضمن أي نموذج بذاته. تغطي هذه المراجعة التنزيل وآلية التثبيت وما يقوله المشروع عن أمان السكربتات والخصوصية والبدائل التي تستحق المقارنة.",
    "metaDescription": "Pinokio مُشغِّل لسطح المكتب بترخيص MIT لتطبيقات الذكاء الاصطناعي المفتوحة، بإصدارات macOS وWindows وLinux. السكربتات والخصوصية والبدائل.",
    "twitterDescription": "مراجعة Pinokio: مُشغِّل مجاني يثبّت تطبيقات ذكاء اصطناعي مفتوحة بسكربتات Git. راجعنا المصادر دون اختبار عملي.",
    "audience": "من يريد تجربة تطبيقات ذكاء اصطناعي مفتوحة كثيرة على جهازه دون إعداد كل منها في الطرفية، ويقبل مراجعة سكربتات الأطراف الثالثة.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pinokio review",
    "targetKeywords": [
      "مراجعة pinokio",
      "pinokio ذكاء اصطناعي",
      "تثبيت pinokio",
      "مثبّت ذكاء اصطناعي بنقرة واحدة",
      "بدائل pinokio"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pinokio مُشغِّل لسطح المكتب يثبّت تطبيقات مفتوحة المصدر أخرى ويشغّلها بسكربتات من مستودعات Git.** هو مجاني وبترخيص MIT، لكن للتطبيقات التي يشغّلها تراخيصها ومتطلبات عتادها ومعالجتها للبيانات. تستند المراجعة إلى المستودع والإصدارات وسياسات pinokio.co، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "ماذا يفعل Pinokio؟",
        "answer": "يثبّت Pinokio مشاريع مفتوحة المصدر أخرى ويشغّلها بالسكربتات. يصفه ملف README بأنه مُشغِّل بنقرة واحدة ويشبّهه بطرفية بواجهة سهلة.",
        "bullets": [
          "تطبيق سطح المكتب بترخيص MIT ومجاني، ولا تُذكر خطة مدفوعة.",
          "الإصدار 8.4.1 له إصدارات لـ Windows وmacOS وLinux.",
          "يمكن للسكربتات تنفيذ أي أمر، لذا راجع سكربتات الأطراف الثالثة قبل تشغيلها."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Pinokio",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-pinokio"
      },
      {
        "label": "كيف تعمل عمليات التثبيت",
        "anchor": "how-installs-work"
      },
      {
        "label": "الخصوصية والقيود",
        "anchor": "privacy"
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
            "text": "Pinokio مُشغِّل مجاني لسطح المكتب يثبّت تطبيقات مفتوحة المصدر أخرى ويشغّلها بسكربتات قائمة على Git."
          },
          {
            "type": "plain-terms",
            "text": "تختار تطبيقًا فينفّذ Pinokio سكربت تثبيته، ثم يبدأ التطبيق من النافذة نفسها."
          }
        ],
        "items": [
          "إصدارات لـ Windows وmacOS وLinux؛ وتطبيق سطح المكتب بترخيص MIT.",
          "لا يشغّل Pinokio أي نموذج ذكاء اصطناعي بنفسه؛ لكل تطبيق نماذجه ومتطلبات عتاده وترخيصه.",
          "يمكن للسكربتات تنفيذ أي أمر كما في الطرفية؛ ويصف README عملية مراجعة لصفحة Discover.",
          "أحدث إصدار هو 8.4.1 بتاريخ 24 نوفمبر 2026، وآخر commit بتاريخ 25 نوفمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Pinokio",
        "content": [
          "**نزّل مثبّت نظامك من GitHub Releases أو من الموقع الرسمي.** يتضمن أحدث إصدار ملف Pinokio.exe لـ Windows وإصدارَي .dmg و.zip لـ macOS وحزم AppImage و.deb و.rpm لـ Linux."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[pinokio.co](https://pinokio.co)"
          },
          {
            "البند": "التنزيل",
            "الرابط": "[GitHub Releases](https://github.com/pinokiocomputer/pinokio/releases/latest)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[Pinokio على GitHub](https://github.com/pinokiocomputer/pinokio)"
          },
          {
            "البند": "التوثيق",
            "الرابط": "[دليل Pinokio](https://pinokio.co/docs)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية Registry](https://pinokio.co/privacy)"
          },
          {
            "البند": "الشروط",
            "الرابط": "[شروط Registry](https://pinokio.co/terms)"
          }
        ],
        "note": "تذكر ملاحظات الإصدار أن أولى حزم Linux للإصدار 8.4.1 كانت تتعطل عند التشغيل على معظم التوزيعات، وأُعيد بناؤها في 25 نوفمبر 2026. لكل تطبيق تثبّته متطلبات عتاد خاصة به."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "Pinokio"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "Pinokio": "8.4.1"
          },
          {
            "البند": "آخر تحديث",
            "Pinokio": "25 نوفمبر 2026"
          },
          {
            "البند": "الترخيص",
            "Pinokio": "MIT"
          },
          {
            "البند": "المنصات",
            "Pinokio": "Windows وmacOS وLinux"
          },
          {
            "البند": "ما يثبّته",
            "Pinokio": "تطبيقات مفتوحة المصدر من مستودعات Git"
          },
          {
            "البند": "السعر",
            "Pinokio": "مجاني؛ لا تُذكر خطة مدفوعة"
          },
          {
            "البند": "الشركة",
            "Pinokio": "المشغّلون غير مسمَّين؛ الشروط وفق قانون ديلاوير (الولايات المتحدة)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pinokio",
        "title": "ماذا يفعل Pinokio",
        "content": [
          "**Pinokio مُشغِّل للمشاريع مفتوحة المصدر.** يصفه README بأنه مُشغِّل بنقرة واحدة وتطبيق طرفية بواجهة سهلة يستطيع تنفيذ السكربتات.",
          "يمكنك كتابة سكربتاتك أو تثبيت سكربت من صفحة Discover. بعد التثبيت يبدأ التطبيق من Pinokio دون أن تكتب أوامر الإعداد بنفسك.",
          "وتذكر ملاحظات الإصدار 8.4.1 أيضًا «Universal Bar» للبحث عن التطبيقات أو كتابة موجّه للوكلاء. لم تختبرها PromptQuorum."
        ]
      },
      "details": {
        "id": "how-installs-work",
        "title": "كيف تثبّت السكربتات التطبيقات وتشغّلها",
        "content": [
          "**يستطيع سكربت Pinokio تنفيذ أي أمر وتنزيل ملفات وتشغيلها.** يقول README ذلك صراحةً ويشبّه Pinokio بطرفية.",
          "افتراضيًا تعمل السكربتات في موقع معزول داخل مجلد pinokio في مجلدك الشخصي. ويضيف README أن الخطر يبدأ حين يخرج سكربت من هذا المجلد عمدًا."
        ],
        "columns": [
          "الموضوع",
          "ما يقوله README"
        ],
        "rows": [
          {
            "الموضوع": "مصدر السكربتات",
            "ما يقوله README": "مستودعات Git عامة؛ والسكربتات بصيغة JSON مقروءة"
          },
          {
            "الموضوع": "موقع التطبيقات",
            "ما يقوله README": "‎~/pinokio/api‎، مجلد لكل تطبيق"
          },
          {
            "الموضوع": "الأدوات والحزم",
            "ما يقوله README": "مديرو الحزم المدمجون Conda وHomebrew وpip وnpm يثبّتون في ‎~/pinokio/bin‎"
          },
          {
            "الموضوع": "صفحة Discover",
            "ما يقوله README": "سكربتات راجعها المسؤول داخل منظمة GitHub مجمّدة"
          },
          {
            "الموضوع": "سكربتاتك",
            "ما يقوله README": "مسموح بها؛ تعمل محليًا مثل سكربتات shell"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**يعمل Pinokio نفسه محليًا، لكن لكل تطبيق مثبّت معالجته الخاصة للبيانات.** لم تفحص PromptQuorum حركة الشبكة لتطبيق سطح المكتب ولا لأي تطبيق مثبّت."
        ],
        "items": [
          "تقول ملاحظات الإصدار إن البرنامج لا ينقل معلومات إلى أنظمة أخرى متصلة بالشبكة ما لم يطلب المستخدم أو من يثبّته ذلك.",
          "تغطي سياسة خصوصية pinokio.co موقع Registry لا تطبيقات الأطراف الثالثة؛ وهي تذكر بيانات الحساب والتحليلات وبيانات تسجيل الوصول مثل المنصة وGPU وRAM وVRAM وبصمة النظام.",
          "تحمّلك شروط Registry مسؤولية شيفرة الأطراف الثالثة وتطلب مراجعة المصدر والأذونات وسلوك الشبكة قبل التثبيت.",
          "مراجعة Discover الموصوفة في README يجريها مسؤول Pinokio؛ ولم تدقق PromptQuorum أي سكربت ولا العملية.",
          "مشغّلو Registry غير مسمَّين. تستند الشروط إلى قانون ديلاوير، وتشير السياسة إلى معالجة في الولايات المتحدة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pinokio مقابل البدائل",
        "content": [
          "هذه المثبّتات وبيئات التشغيل مدرجة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اختره إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Pinokio",
            "اختره إذا": "تريد مُشغِّلًا واحدًا لتطبيقات مفتوحة كثيرة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[DreamServer](/ar/power-local-llm/dreamserver-review)",
            "اختره إذا": "تريد حزمة ذكاء اصطناعي محلي جاهزة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Self-Hosted AI Starter Kit](/ar/power-local-llm/self-hosted-ai-starter-kit-review)",
            "اختره إذا": "تريد حزمة Docker فيها n8n وOllama",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Easy Diffusion](/ar/power-local-llm/easy-diffusion-review)",
            "اختره إذا": "تريد مثبّت Stable Diffusion فقط",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Jan](/ar/power-local-llm/jan-review)",
            "اختره إذا": "تريد تطبيق محادثة محليًا مع نماذج فقط",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Pinokio مجاني؟",
            "a": "تطبيق سطح المكتب بترخيص MIT ومجاني. وتقول شروط Registry إن شيفرته الحالية لا تتضمن مدفوعات أو اشتراكات أو خططًا مدفوعة. وقد يكون للتطبيقات التي تثبّتها أسعارها الخاصة."
          },
          {
            "q": "هل يشغّل Pinokio نماذج ذكاء اصطناعي؟",
            "a": "لا. هو يثبّت تطبيقات أخرى ويشغّلها. النماذج ومتطلبات العتاد والتراخيص تختلف من تطبيق لآخر."
          },
          {
            "q": "هل سكربتات Pinokio آمنة؟",
            "a": "يمكن للسكربتات تنفيذ أي أمر كما في الطرفية. يصف README عملية مراجعة لصفحة Discover ويقول إن السكربتات تعمل معزولة افتراضيًا. لم تدقق PromptQuorum أي سكربت، فاقرأ سكربتات الأطراف الثالثة قبل تشغيلها."
          },
          {
            "q": "ما الأنظمة المدعومة؟",
            "a": "لأحدث إصدار إصدارات لـ Windows وmacOS (‏.dmg و.zip) وLinux (‏AppImage و.deb و.rpm)."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Pinokio من يريد تجربة تطبيقات ذكاء اصطناعي مفتوحة كثيرة دون إعداد كل منها يدويًا، ويقبل أن تنفّذ السكربتات أوامر على جهازه.",
          "التحفظات: سكربتات الأطراف الثالثة تحتاج مراجعتك، ومتطلبات العتاد تختلف بين التطبيقات، ولم يُفحص سلوك الخصوصية في تطبيق سطح المكتب، والمشغّلون غير مسمَّين."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub](https://github.com/pinokiocomputer/pinokio) — README والترخيص وpackage.json.",
          "[Releases](https://github.com/pinokiocomputer/pinokio/releases) — الإصدار 8.4.1 وملاحظاته.",
          "[Commits](https://github.com/pinokiocomputer/pinokio/commits/main) — آخر تحديث للمشروع.",
          "[التوثيق](https://pinokio.co/docs) — الدليل.",
          "[سياسة الخصوصية](https://pinokio.co/privacy) — بيانات Registry.",
          "[الشروط](https://pinokio.co/terms) — شيفرة الأطراف الثالثة والقانون الحاكم."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة أدوات تشغيل نماذج اللغة المحلية وخدمتها](/ar/power-local-llm/local-llm-run-serve-compared) — بيئات التشغيل والمديرون جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2026-12-22",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/pinokio-review-hero-ko.webp",
    "title": "Pinokio 리뷰: 오픈소스 AI 앱을 한 번에 설치하는 런처",
    "seoTitle": "Pinokio 리뷰: 로컬 AI 앱 런처 정리",
    "intro": "Pinokio는 Git 저장소의 스크립트로 다른 오픈소스 프로젝트를 설치하고 실행하는 무료 오픈소스 데스크톱 앱입니다. 자체 모델은 포함하지 않습니다. 이 리뷰는 다운로드, 설치 방식, 스크립트 안전성과 개인정보에 대한 프로젝트의 설명, 비교할 대안을 다룹니다.",
    "metaDescription": "Pinokio는 MIT 라이선스의 오픈소스 AI 앱용 데스크톱 런처로 macOS, Windows, Linux를 지원합니다. 스크립트 방식, 개인정보, 대안을 정리했습니다.",
    "twitterDescription": "Pinokio 리뷰: Git 스크립트로 오픈소스 AI 앱을 설치하는 무료 런처. 출처 확인, 직접 테스트는 하지 않았습니다.",
    "audience": "터미널에서 하나씩 설정하지 않고 여러 오픈소스 AI 앱을 자기 컴퓨터에서 써 보고 싶고, 서드파티 스크립트를 직접 확인할 의향이 있는 분.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pinokio review",
    "targetKeywords": [
      "pinokio 리뷰",
      "pinokio ai",
      "pinokio 설치",
      "원클릭 ai 설치",
      "pinokio 대안"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pinokio는 Git 저장소의 스크립트로 다른 오픈소스 앱을 설치하고 실행하는 데스크톱 런처입니다.** 무료이며 MIT 라이선스이지만, 실행하는 앱에는 각자의 라이선스, 하드웨어 요건, 데이터 처리 방식이 있습니다. 이 리뷰는 저장소, 릴리스, pinokio.co 정책을 근거로 하며 직접 테스트는 하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Pinokio는 무엇을 하나요?",
        "answer": "Pinokio는 스크립트로 다른 오픈소스 프로젝트를 설치하고 실행합니다. README는 이를 원클릭 런처이자 사용하기 쉬운 화면을 갖춘 터미널에 가깝다고 설명합니다.",
        "bullets": [
          "데스크톱 앱은 MIT 라이선스이며 무료입니다. 유료 플랜은 명시되어 있지 않습니다.",
          "버전 8.4.1은 Windows, macOS, Linux용 빌드를 제공합니다.",
          "스크립트는 어떤 명령이든 실행할 수 있으므로 서드파티 스크립트는 실행 전에 확인해야 합니다."
        ],
        "updatedDate": "2026-12-22"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "Pinokio 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-pinokio"
      },
      {
        "label": "설치 방식",
        "anchor": "how-installs-work"
      },
      {
        "label": "개인정보와 한계",
        "anchor": "privacy"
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
            "text": "Pinokio는 Git 기반 스크립트로 다른 오픈소스 앱을 설치하고 실행하는 무료 데스크톱 런처입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱을 고르면 Pinokio가 설치 스크립트를 실행하고, 이후 같은 창에서 앱을 시작합니다."
          }
        ],
        "items": [
          "Windows, macOS, Linux 빌드가 있으며 데스크톱 앱은 MIT 라이선스입니다.",
          "Pinokio 자체는 AI 모델을 실행하지 않으며, 모델과 하드웨어 요건, 라이선스는 앱마다 다릅니다.",
          "스크립트는 터미널처럼 어떤 명령이든 실행할 수 있으며, README는 Discover 페이지용 검증 절차를 설명합니다.",
          "최신 릴리스는 2026년 11월 24일의 8.4.1이고, 마지막 커밋은 2026년 11월 25일입니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Pinokio 받기",
        "content": [
          "**GitHub Releases 또는 공식 웹사이트에서 사용 중인 시스템용 설치 파일을 내려받으십시오.** 최신 릴리스에는 Windows용 Pinokio.exe, macOS용 .dmg와 .zip, Linux용 AppImage, .deb, .rpm이 있습니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[pinokio.co](https://pinokio.co)"
          },
          {
            "항목": "다운로드",
            "링크": "[GitHub Releases](https://github.com/pinokiocomputer/pinokio/releases/latest)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Pinokio](https://github.com/pinokiocomputer/pinokio)"
          },
          {
            "항목": "문서",
            "링크": "[Pinokio 매뉴얼](https://pinokio.co/docs)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Registry 개인정보 처리방침](https://pinokio.co/privacy)"
          },
          {
            "항목": "이용 약관",
            "링크": "[Registry 이용 약관](https://pinokio.co/terms)"
          }
        ],
        "note": "릴리스 노트에 따르면 8.4.1의 첫 Linux 패키지는 대부분의 배포판에서 시작 즉시 중단되어 2026년 11월 25일에 다시 빌드되었습니다. 설치하는 각 앱에는 각자의 하드웨어 요건이 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Pinokio"
        ],
        "rows": [
          {
            "항목": "버전",
            "Pinokio": "8.4.1"
          },
          {
            "항목": "최근 업데이트",
            "Pinokio": "2026년 11월 25일"
          },
          {
            "항목": "라이선스",
            "Pinokio": "MIT"
          },
          {
            "항목": "플랫폼",
            "Pinokio": "Windows, macOS, Linux"
          },
          {
            "항목": "설치 대상",
            "Pinokio": "Git 저장소의 오픈소스 앱"
          },
          {
            "항목": "가격",
            "Pinokio": "무료, 유료 플랜 명시 없음"
          },
          {
            "항목": "회사",
            "Pinokio": "운영 주체 미기재, 약관은 미국 델라웨어주 법 적용"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pinokio",
        "title": "Pinokio의 기능",
        "content": [
          "**Pinokio는 오픈소스 프로젝트용 런처입니다.** README는 원클릭 런처이자 스크립트를 실행할 수 있는 사용자 친화적 터미널 앱이라고 설명합니다.",
          "직접 스크립트를 작성하거나 Discover 페이지에서 설치할 수 있습니다. 설치 후에는 Pinokio에서 앱을 시작하므로 설정 명령을 직접 입력할 필요가 없습니다.",
          "8.4.1 릴리스 노트에는 앱 검색이나 에이전트용 프롬프트 입력을 위한 「Universal Bar」도 언급되어 있습니다. PromptQuorum은 이를 테스트하지 않았습니다."
        ]
      },
      "details": {
        "id": "how-installs-work",
        "title": "스크립트가 앱을 설치하고 실행하는 방식",
        "content": [
          "**Pinokio 스크립트는 어떤 명령이든 실행하고 파일을 내려받아 실행할 수 있습니다.** README가 이를 직접 밝히며 Pinokio를 터미널에 비유합니다.",
          "기본적으로 스크립트는 홈 폴더의 pinokio 폴더 아래 격리된 위치에서 실행됩니다. README는 스크립트가 의도적으로 그 폴더를 벗어날 때 위험이 생긴다고 덧붙입니다."
        ],
        "columns": [
          "항목",
          "README의 설명"
        ],
        "rows": [
          {
            "항목": "스크립트 출처",
            "README의 설명": "공개 Git 저장소, 스크립트는 읽을 수 있는 JSON"
          },
          {
            "항목": "앱 위치",
            "README의 설명": "~/pinokio/api, 앱마다 폴더 하나"
          },
          {
            "항목": "도구와 패키지",
            "README의 설명": "내장 Conda, Homebrew, pip, npm이 ~/pinokio/bin에 설치"
          },
          {
            "항목": "Discover 페이지",
            "README의 설명": "관리자가 검토한 스크립트를 고정된 GitHub 조직에 보관"
          },
          {
            "항목": "직접 만든 스크립트",
            "README의 설명": "허용, 셸 스크립트처럼 로컬에서 실행"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**Pinokio 자체는 로컬에서 실행되지만, 설치한 각 앱에는 자체 데이터 처리 방식이 있습니다.** PromptQuorum은 데스크톱 앱이나 설치된 앱의 네트워크 트래픽을 점검하지 않았습니다."
        ],
        "items": [
          "릴리스 노트에 따르면 이 프로그램은 사용자나 설치하는 사람이 요청하지 않는 한 다른 네트워크 시스템으로 정보를 전송하지 않습니다.",
          "pinokio.co 개인정보 처리방침은 Registry 웹사이트에 적용되며 서드파티 앱에는 적용되지 않습니다. 계정 정보, 분석 데이터, 플랫폼·GPU·RAM·VRAM·시스템 지문 같은 체크인 데이터가 명시되어 있습니다.",
          "Registry 약관은 서드파티 코드에 대한 책임을 사용자에게 두며, 설치 전에 소스, 권한, 네트워크 동작을 확인하라고 요구합니다.",
          "README에 설명된 Discover 검증은 Pinokio 관리자가 수행하며, PromptQuorum은 스크립트나 그 절차를 감사하지 않았습니다.",
          "Registry 운영 주체는 명시되어 있지 않습니다. 약관은 델라웨어주 법을 따르고, 처리방침은 미국에서의 처리를 언급합니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pinokio와 대안 비교",
        "content": [
          "디렉터리에는 다음 설치 도구와 런타임도 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Pinokio",
            "이럴 때 선택": "여러 오픈소스 앱을 하나의 런처로 관리하고 싶을 때",
            "가격": "무료"
          },
          {
            "도구": "[DreamServer](/ko/power-local-llm/dreamserver-review)",
            "이럴 때 선택": "바로 쓸 수 있는 로컬 AI 스택을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Self-Hosted AI Starter Kit](/ko/power-local-llm/self-hosted-ai-starter-kit-review)",
            "이럴 때 선택": "n8n과 Ollama가 든 Docker 묶음을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Easy Diffusion](/ko/power-local-llm/easy-diffusion-review)",
            "이럴 때 선택": "Stable Diffusion 설치 도구만 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Jan](/ko/power-local-llm/jan-review)",
            "이럴 때 선택": "모델이 딸린 로컬 채팅 앱만 필요할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Pinokio는 무료입니까?",
            "a": "데스크톱 앱은 MIT 라이선스이며 무료입니다. Registry 약관은 현재 Registry 코드에 결제, 구독, 유료 플랜이 없다고 밝힙니다. 설치하는 앱에는 자체 가격이 있을 수 있습니다."
          },
          {
            "q": "Pinokio가 AI 모델을 실행합니까?",
            "a": "아니요. 다른 앱을 설치하고 시작할 뿐이며, 모델과 하드웨어 요건, 라이선스는 앱마다 다릅니다."
          },
          {
            "q": "Pinokio 스크립트는 안전합니까?",
            "a": "스크립트는 터미널처럼 어떤 명령이든 실행할 수 있습니다. README는 Discover 페이지용 검증 절차를 설명하고 스크립트가 기본적으로 격리되어 실행된다고 밝힙니다. PromptQuorum은 스크립트를 감사하지 않았으므로 서드파티 스크립트는 실행 전에 읽어 보십시오."
          },
          {
            "q": "어떤 시스템을 지원합니까?",
            "a": "최신 릴리스는 Windows, macOS(.dmg, .zip), Linux(AppImage, .deb, .rpm) 빌드를 제공합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Pinokio는 여러 오픈소스 AI 앱을 일일이 수동으로 설정하지 않고 써 보고 싶으며, 스크립트가 자기 컴퓨터에서 명령을 실행하는 것을 받아들이는 분에게 적합합니다.",
          "유의점: 서드파티 스크립트는 직접 검토해야 하고, 하드웨어 요건은 앱마다 다르며, 데스크톱 앱의 개인정보 동작은 점검하지 않았고, 운영 주체도 명시되어 있지 않습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub](https://github.com/pinokiocomputer/pinokio) — README, 라이선스, package.json.",
          "[Releases](https://github.com/pinokiocomputer/pinokio/releases) — 버전 8.4.1과 릴리스 노트.",
          "[Commits](https://github.com/pinokiocomputer/pinokio/commits/main) — 업스트림 최근 업데이트.",
          "[문서](https://pinokio.co/docs) — 매뉴얼.",
          "[개인정보 처리방침](https://pinokio.co/privacy) — Registry 데이터 처리.",
          "[이용 약관](https://pinokio.co/terms) — 서드파티 코드와 준거법."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 LLM 실행·서빙 도구 비교](/ko/power-local-llm/local-llm-run-serve-compared) — 런타임과 관리 도구를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
