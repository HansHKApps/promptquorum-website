// BankMCP Review: Local Models With Ollama Are Still Experimental
// Slug: bankmcp-review
// Companion to: taxhacker-review, localmcp-review, browser-mcp-review
// Sources (all read 2026-12-25, no hands-on testing): bankmcp.dk (home, security, questions, banks), github.com/noskillish/bankmcp
// (README, LICENSE, releases, issue 29). The speed and accuracy figures are the maker's own. Software is free: no prices, so no
// currency localisation. No founder badge.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorRef } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "originalSource": "https://bankmcp.dk",
    "nugget": {
      "angle": "read-only bank access for local or cloud assistants",
      "fact": "The README describes a self-hosted, read-only MCP server that stores no balances or transactions, sends no telemetry and was tested with Claude and Ollama.",
      "sourceUrl": "https://github.com/noskillish/bankmcp",
      "readDate": "2027-01-01"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "title": "BankMCP Review: Read-Only Bank Access for Ollama or Claude",
    "seoTitle": "BankMCP Review: Read-Only Bank Access for Ollama or Claude",
    "intro": "BankMCP is an open-source, read-only MCP server that lets an AI assistant query your own European bank accounts. You run it on your computer or your own host.",
    "metaDescription": "BankMCP review: free MIT, self-hosted, read-only bank access for Claude or Ollama. Setup steps, balance alerts, Enable Banking data path and limits.",
    "twitterDescription": "BankMCP review: self-hosted, read-only bank access for Claude, Ollama and other MCP clients. Setup and data path.",
    "audience": "People with European bank accounts who want to ask an AI assistant about them and need to know where the data goes.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "BankMCP review",
    "targetKeywords": [
      "bankmcp review",
      "bankmcp ollama",
      "bank mcp server",
      "self-hosted bank mcp",
      "mcp server bank account",
      "enable banking mcp",
      "bankmcp local model"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "MacBook Air"
    ],
    "leadAnswerBlock": "**BankMCP lets Claude, Ollama or another MCP client read your bank accounts through a server you run yourself, with no payment tools.** According to the maker it stores no balances or transactions and sends no telemetry. Bank data passes through Enable Banking, and the maker labels local Ollama use experimental.",
    "quickAnswerTop": {
      "en": {
        "question": "Can BankMCP run with a local model?",
        "answer": "Yes, as an experimental option: BankMCP gives a local Ollama model read-only access to your bank accounts, with no payment tools. The repository includes a chat script that connects an Ollama model to the same tools, and other MCP clients with tool calling can point at the server. The bank connection still goes through Enable Banking.",
        "bullets": [
          "No payment tools: the project says its tools only read.",
          "The maker says any MCP client works and names Claude and Ollama as tested.",
          "Free under the MIT licence; you pay only for any hosting you choose."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install BankMCP",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is BankMCP?",
        "anchor": "what-is-bankmcp"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Set Up BankMCP",
        "anchor": "setup"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware"
      },
      {
        "label": "Local Models With Ollama",
        "anchor": "local-models"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Data Flow and Security",
        "anchor": "privacy"
      },
      {
        "label": "What We Could Not Verify",
        "anchor": "who-should-not-use"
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
            "text": "BankMCP is a free, self-hosted MCP server that gives an AI assistant read-only access to your bank accounts."
          },
          {
            "type": "plain-terms",
            "text": "You run a small program, approve access at your bank, then ask your assistant questions about balances and payments."
          }
        ],
        "items": [
          "Maintenance: version 0.1.17 was released on 29 December 2026.",
          "Coverage: about 2,700 bank connections in 29 European countries via Enable Banking ([list](https://bankmcp.dk/banks/)).",
          "Install: one npx command, a Claude Desktop bundle, or a container.",
          "Maker: the licence names Nils Smed; no company or country is stated."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum has not installed, run or measured BankMCP, and has not connected any bank account. Performance figures below are the maker's."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install BankMCP",
        "content": "**This gives software access to your financial data, so read the data path first.**",
        "items": [
          "Third party in the path: balances and transactions pass through Enable Banking on every request. The maker says Enable Banking does not store them and does not see your bank password.",
          "Own accounts only: the free route uses Enable Banking's restricted mode, which the [README](https://github.com/noskillish/bankmcp#going-live-with-your-own-accounts) describes as allowed for individual non-commercial use. Read Enable Banking's [terms](https://enablebanking.com/terms-of-service/).",
          "Your assistant sees what it asks for: with a cloud assistant such as Claude or ChatGPT, the figures become part of that conversation.",
          "Setup and two-factor login: after [a user report](https://github.com/noskillish/bankmcp/issues/29), version 0.1.17 says when automatic registration at Enable Banking stops, for example because of two-factor authentication, and points to registering by hand. Automatic registration still does not support it.",
          "Alternatives: [TaxHacker](/power-local-llm/taxhacker-review) if you only need to file receipts and invoices, without a bank connection."
        ]
      },
      "overview": {
        "id": "what-is-bankmcp",
        "title": "What Is BankMCP?",
        "content": [
          "**BankMCP is a single-user server that speaks the Model Context Protocol (MCP), the standard AI assistants use to call external tools.** Its tools list accounts, fetch balances and transactions, search for a merchant or invoice number and summarise money in and out per month.",
          "It can also run \"watches\" on a server, for example a notice when a balance drops below an amount or an expected payment has not arrived, at most four times a day per account. There is no hosted version: each user deploys their own copy."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**On your own computer it needs Node 24 or newer and one command, plus a free Enable Banking account.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Claude Code",
            "How to get it": "`claude mcp add bankmcp -- npx -y bankmcp`"
          },
          {
            "Option": "Claude Desktop",
            "How to get it": "bankmcp.mcpb from [GitHub releases](https://github.com/noskillish/bankmcp/releases)"
          },
          {
            "Option": "Own server",
            "How to get it": "Container image; see [repository](https://github.com/noskillish/bankmcp)"
          },
          {
            "Option": "Website",
            "How to get it": "[bankmcp.dk](https://bankmcp.dk)"
          },
          {
            "Option": "Privacy and security",
            "How to get it": "[Security page](https://bankmcp.dk/security/); no maker privacy policy page found"
          },
          {
            "Option": "Version",
            "How to get it": "0.1.17 ([releases](https://github.com/noskillish/bankmcp/releases))"
          },
          {
            "Option": "Last update",
            "How to get it": "29 December 2026"
          }
        ],
        "note": "The README estimates about ten minutes of setup. A local install serves its setup page over localhost with a self-made certificate, so your browser warns once."
      },
      "setup": {
        "id": "setup",
        "title": "Set Up BankMCP",
        "content": [
          "**Steps from the README; you need a free Enable Banking account and about ten minutes, by the maker’s estimate.**"
        ],
        "numberedItems": [
          {
            "title": "Add the server",
            "whyItMatters": "In Claude Code run `claude mcp add bankmcp -- npx -y bankmcp`; Claude Desktop can open the bankmcp.mcpb bundle."
          },
          {
            "title": "Register at Enable Banking",
            "whyItMatters": "Ask your assistant about your bank, open the localhost page it returns and register a production application."
          },
          {
            "title": "Activate and connect",
            "whyItMatters": "Activate the application by linking your own accounts, then say “connect my bank” and log in at your bank."
          },
          {
            "title": "Renew consent",
            "whyItMatters": "Consents last up to 180 days."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware Requirements",
        "content": [
          "**The server needs Node 24 or newer; a local model sets the real hardware needs.**"
        ],
        "items": [
          "The prebuilt container image covers linux/amd64 and linux/arm64.",
          "The maker’s test with qwen3:8b on a 24 GB MacBook Air took ten minutes per answer.",
          "The maker writes that a 30B-class model on a machine with a real GPU is where it gets useful."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Models With Ollama",
        "content": [
          "**The maker's own result is the thing to know before you rely on a small local model.** In the [README](https://github.com/noskillish/bankmcp#local-models-experimental), a test on a MacBook Air with 24 GB gave correct balances per account, a wrong total and ten minutes per answer."
        ],
        "items": [
          "The bundled script uses qwen3:8b by default and is run from a copy of the repository with npm run chat.",
          "The maker writes that an 8B model is not yet trustworthy with money and that a 30B-class model on a machine with a real GPU is where it gets useful. We have not checked either statement.",
          "LM Studio, Goose and Jan are named as other MCP clients with tool calling that can point at the server directly.",
          "Check any total the model gives against your bank's own figures."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Usage Examples",
        "content": [
          "**Example questions from the README.**"
        ],
        "items": [
          "“Has the invoice from Acme been paid?”",
          "“What did we spend on groceries in August?”",
          "“Tell me when my balance drops below 5,000.”"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "content": [
          "**From the README.**"
        ],
        "items": [
          "Leaving a new hosted server unfinished: until setup is done there is no password, so finish it right away.",
          "Using a client from another domain without adding it to ALLOWED_REDIRECT_HOSTS.",
          "Running behind a proxy on the same machine without BIND_HOST=127.0.0.1.",
          "Trusting a total from a small local model without checking it at your bank."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Security",
        "content": [
          "**The path is assistant, your BankMCP server, Enable Banking, your bank.** The [security page](https://bankmcp.dk/security/) says the server does not save balances or transactions and sends nothing to the makers. It keeps consents, account ids, watches and sign-in tokens in one file.",
          "On a hosted server, anyone with the admin password can read your accounts, so use a long one and put HTTPS in front. The [security notes](https://github.com/noskillish/bankmcp#security-notes) also warn that transaction descriptions are written by other people and could mislead an assistant. Bank consents last up to 180 days."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "What We Could Not Verify",
        "items": [
          "**Security.** We did not audit the code; a closed GitHub issue reports an outside review, which we did not check.",
          "**Data handling at Enable Banking.** The statement that it stores nothing is the maker's.",
          "**Your bank.** Whether a particular account connects depends on Enable Banking."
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
            "App": "[TaxHacker](/power-local-llm/taxhacker-review)",
            "Platforms": "Self-hosted, web",
            "Price / license": "Freemium / MIT",
            "Key difference": "Reads receipts and invoices; no live bank data"
          },
          {
            "App": "[LocalMCP](/power-local-llm/localmcp-review)",
            "Platforms": "Mac",
            "Price / license": "Paid / closed source",
            "Key difference": "MCP access to Mail, Calendar and Notes, not banks"
          },
          {
            "App": "[Browser MCP](/power-local-llm/browser-mcp-review)",
            "Platforms": "Mac, Windows, Linux",
            "Price / license": "Free / Apache-2.0",
            "Key difference": "General browser control for AI apps"
          }
        ],
        "note": "None of these is a like-for-like bank connector."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can BankMCP move money?",
            "a": "No. It uses account information access only and has no payment tools."
          },
          {
            "q": "Is BankMCP a bank or financial adviser?",
            "a": "No. The project says it is software, not a service, and gives no financial advice."
          },
          {
            "q": "Which AI clients work with it?",
            "a": "Any client that supports MCP should, including ChatGPT, Mistral and Cursor by the maker's account; a client on another domain must be added to the allowed list on a hosted server."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "BankMCP is a narrow, open tool for people who already use an MCP client and have accounts at a European bank that Enable Banking covers. It is a young 0.1 release. Use it with a local model only as an experiment, and skip it if no third party may sit between you and your bank data."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[BankMCP website](https://bankmcp.dk), [security page](https://bankmcp.dk/security/) and [bank list](https://bankmcp.dk/banks/), read 25 December 2026.",
          "[GitHub repository and README](https://github.com/noskillish/bankmcp), including the licence.",
          "[Releases](https://github.com/noskillish/bankmcp/releases) and [issue 29](https://github.com/noskillish/bankmcp/issues/29)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[TaxHacker Review](/power-local-llm/taxhacker-review), self-hosted receipt accounting.",
          "[LocalMCP Review](/power-local-llm/localmcp-review), a local MCP server for Mac data.",
          "[Browser MCP Review](/power-local-llm/browser-mcp-review), browser control over MCP.",
          "[Local LLM Software Directory](/directory), the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "BankMCP Review: Read-Only Bank Access for Ollama or Claude",
      "description": "BankMCP review: free MIT, self-hosted, read-only bank access for Claude or Ollama. Setup steps, balance alerts, Enable Banking data path and limits.",
      "url": "https://www.promptquorum.com/power-local-llm/bankmcp-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": authorRef(),
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Intermediate",
      "proficiencyLevel": "Intermediate",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who want to query their own bank accounts with an AI assistant"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "BankMCP"
        },
        {
          "@type": "Thing",
          "name": "Model Context Protocol"
        },
        {
          "@type": "Thing",
          "name": "Open banking"
        },
        {
          "@type": "Thing",
          "name": "Ollama"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/bankmcp-review"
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
          "name": "BankMCP Review",
          "item": "https://www.promptquorum.com/power-local-llm/bankmcp-review"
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
    "title": "BankMCP Review: Konten nur lesend für Ollama oder Claude",
    "seoTitle": "BankMCP Review: Konten nur lesend für Ollama oder Claude",
    "intro": "BankMCP ist ein quelloffener, rein lesender MCP-Server, mit dem ein KI-Assistent Ihre eigenen europäischen Bankkonten abfragen kann. Sie betreiben ihn auf dem eigenen Rechner oder Server. Grundlage sind Website und GitHub-Repository, gelesen am 25. Dezember 2026.",
    "metaDescription": "BankMCP Review: freier, selbst betriebener Nur-Lese-Bankzugriff für Claude oder Ollama. Einrichtung, Kontowarnungen, Datenweg und die Grenzen.",
    "twitterDescription": "BankMCP Review: selbst betriebener Nur-Lese-Bankzugriff für Claude, Ollama und andere MCP-Clients. Einrichtung und Datenweg.",
    "audience": "Menschen mit europäischen Bankkonten, die einen KI-Assistenten danach fragen wollen und wissen müssen, wohin die Daten gehen.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "BankMCP Rezension",
    "targetKeywords": [
      "bankmcp rezension",
      "bankmcp ollama",
      "bank mcp server",
      "mcp server bankkonto",
      "bankkonto ki assistent lokal",
      "enable banking mcp",
      "bankmcp lokales modell"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "MacBook Air"
    ],
    "leadAnswerBlock": "**Mit BankMCP liest Claude, Ollama oder ein anderer MCP-Client Ihre Bankkonten über einen Server, den Sie selbst betreiben; Zahlungsfunktionen gibt es nicht.** Laut Entwickler speichert er weder Salden noch Umsätze und sendet keine Telemetrie. Die Bankdaten laufen über Enable Banking, und die lokale Nutzung mit Ollama nennt der Entwickler experimentell.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft BankMCP mit einem lokalen Modell?",
        "answer": "Ja, als experimentelle Möglichkeit: BankMCP gibt einem lokalen Ollama-Modell reinen Lesezugriff auf Ihre Bankkonten, ohne Zahlungsfunktion. Das Repository enthält ein Chat-Skript, das ein Ollama-Modell an dieselben Werkzeuge anschließt, und andere MCP-Clients mit Tool-Aufrufen können den Server nutzen. Die Bankverbindung läuft weiterhin über Enable Banking.",
        "bullets": [
          "Keine Zahlungsfunktion: Laut Projekt lesen die Werkzeuge nur.",
          "Funktioniert mit MCP-Clients; als getestet nennt der Entwickler Claude und Ollama.",
          "Kostenlos unter MIT-Lizenz; Kosten entstehen nur für selbst gewähltes Hosting."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Vor der Installation von BankMCP",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist BankMCP?",
        "anchor": "what-is-bankmcp"
      },
      {
        "label": "Bezug und Installation",
        "anchor": "get-it"
      },
      {
        "label": "BankMCP einrichten",
        "anchor": "setup"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware"
      },
      {
        "label": "Lokale Modelle mit Ollama",
        "anchor": "local-models"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Datenfluss und Sicherheit",
        "anchor": "privacy"
      },
      {
        "label": "Was wir nicht prüfen konnten",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
            "text": "BankMCP ist ein kostenloser, selbst betriebener MCP-Server, der einem KI-Assistenten Lesezugriff auf Ihre Bankkonten gibt."
          },
          {
            "type": "plain-terms",
            "text": "Sie starten ein kleines Programm, geben den Zugriff bei Ihrer Bank frei und fragen dann den Assistenten nach Salden und Zahlungen."
          }
        ],
        "items": [
          "Pflege: Version 0.1.17 erschien am 29. Dezember 2026.",
          "Abdeckung: rund 2.700 Bankanbindungen in 29 europäischen Ländern über Enable Banking ([Liste](https://bankmcp.dk/banks/)).",
          "Installation: ein npx-Befehl, ein Paket für Claude Desktop oder ein Container.",
          "Urheber: Die Lizenz nennt Nils Smed; Firma und Land sind nicht angegeben."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum hat BankMCP nicht installiert, ausgeführt oder gemessen und kein Konto verbunden. Die Leistungsangaben stammen vom Entwickler."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation von BankMCP",
        "content": "**Hier erhält Software Zugriff auf Finanzdaten, lesen Sie deshalb zuerst den Datenweg.**",
        "items": [
          "Dritter im Datenweg: Salden und Umsätze laufen bei jeder Abfrage über Enable Banking. Laut Entwickler speichert Enable Banking sie nicht und sieht Ihr Bankpasswort nicht.",
          "Nur eigene Konten: Der kostenlose Weg nutzt den eingeschränkten Modus von Enable Banking, der laut [README](https://github.com/noskillish/bankmcp#going-live-with-your-own-accounts) für private, nicht gewerbliche Nutzung erlaubt ist. Lesen Sie die [Bedingungen](https://enablebanking.com/terms-of-service/) von Enable Banking.",
          "Der Assistent sieht, was er abfragt: Bei einem Cloud-Assistenten wie Claude oder ChatGPT werden die Zahlen Teil dieses Gesprächs.",
          "Einrichtung und Zwei-Faktor-Anmeldung: Nach [einer Nutzermeldung](https://github.com/noskillish/bankmcp/issues/29) sagt Version 0.1.17, wenn die automatische Registrierung bei Enable Banking abbricht, etwa wegen Zwei-Faktor-Anmeldung, und verweist auf die manuelle Registrierung. Automatisch wird diese Anmeldung weiterhin nicht unterstützt.",
          "Alternative: [TaxHacker](/de/power-local-llm/taxhacker-review), wenn Sie nur Belege und Rechnungen ablegen wollen, ohne Bankanbindung."
        ]
      },
      "overview": {
        "id": "what-is-bankmcp",
        "title": "Was ist BankMCP?",
        "content": [
          "**BankMCP ist ein Ein-Nutzer-Server für das Model Context Protocol (MCP), den Standard, über den KI-Assistenten externe Werkzeuge aufrufen.** Seine Werkzeuge listen Konten, holen Salden und Umsätze, suchen Händler oder Rechnungsnummern und fassen Ein- und Ausgänge je Monat zusammen.",
          "Auf einem Server kann er zudem Überwachungen ausführen, etwa eine Meldung bei niedrigem Saldo oder ausbleibender Zahlung, höchstens viermal am Tag je Konto. Eine gehostete Version gibt es nicht: Jeder betreibt seine eigene Kopie."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Bezug und Installation",
        "content": [
          "**Auf dem eigenen Rechner braucht es Node 24 oder neuer und einen Befehl, dazu ein kostenloses Konto bei Enable Banking.**"
        ],
        "columns": [
          "Option",
          "So geht es"
        ],
        "rows": [
          {
            "Option": "Claude Code",
            "So geht es": "`claude mcp add bankmcp -- npx -y bankmcp`"
          },
          {
            "Option": "Claude Desktop",
            "So geht es": "bankmcp.mcpb aus den [GitHub-Releases](https://github.com/noskillish/bankmcp/releases)"
          },
          {
            "Option": "Eigener Server",
            "So geht es": "Container-Image; siehe [Repository](https://github.com/noskillish/bankmcp)"
          },
          {
            "Option": "Website",
            "So geht es": "[bankmcp.dk](https://bankmcp.dk)"
          },
          {
            "Option": "Datenschutz",
            "So geht es": "[Sicherheitsseite](https://bankmcp.dk/security/); keine Datenschutzerklärung der Macher gefunden"
          },
          {
            "Option": "Version",
            "So geht es": "0.1.17 ([Releases](https://github.com/noskillish/bankmcp/releases))"
          },
          {
            "Option": "Letztes Update",
            "So geht es": "29. Dezember 2026"
          }
        ],
        "note": "Das README schätzt etwa zehn Minuten Einrichtung. Lokal läuft die Einrichtungsseite über localhost mit selbst erzeugtem Zertifikat, der Browser warnt daher einmal."
      },
      "setup": {
        "id": "setup",
        "title": "BankMCP einrichten",
        "content": [
          "**Schritte laut README; nötig sind ein kostenloses Enable-Banking-Konto und laut Entwickler etwa zehn Minuten.**"
        ],
        "numberedItems": [
          {
            "title": "Server hinzufügen",
            "whyItMatters": "In Claude Code `claude mcp add bankmcp -- npx -y bankmcp` ausführen; Claude Desktop kann das Paket bankmcp.mcpb öffnen."
          },
          {
            "title": "Bei Enable Banking registrieren",
            "whyItMatters": "Den Assistenten nach Ihrer Bank fragen, die gelieferte localhost-Seite öffnen und eine Produktions-Anwendung registrieren."
          },
          {
            "title": "Aktivieren und verbinden",
            "whyItMatters": "Die Anwendung durch Verknüpfen eigener Konten aktivieren, dann „connect my bank“ sagen und sich bei der Bank anmelden."
          },
          {
            "title": "Zustimmung erneuern",
            "whyItMatters": "Zustimmungen gelten bis zu 180 Tage."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Hardware-Anforderungen",
        "content": [
          "**Der Server braucht Node 24 oder neuer; die eigentlichen Anforderungen bestimmt ein lokales Modell.**"
        ],
        "items": [
          "Das fertige Container-Image gibt es für linux/amd64 und linux/arm64.",
          "Im Test des Entwicklers brauchte qwen3:8b auf einem MacBook Air mit 24 GB zehn Minuten pro Antwort.",
          "Laut Entwickler wird es mit einem Modell der 30B-Klasse auf einem Rechner mit richtiger GPU nützlich."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Lokale Modelle mit Ollama",
        "content": [
          "**Vor dem Vertrauen in ein kleines lokales Modell sollten Sie das eigene Ergebnis des Entwicklers kennen.** Laut [README](https://github.com/noskillish/bankmcp#local-models-experimental) ergab ein Test auf einem MacBook Air mit 24 GB korrekte Salden je Konto, eine falsche Gesamtsumme und zehn Minuten pro Antwort."
        ],
        "items": [
          "Das mitgelieferte Skript nutzt standardmäßig qwen3:8b und wird aus einer Kopie des Repositorys mit npm run chat gestartet.",
          "Der Entwickler schreibt, ein 8B-Modell sei bei Geldfragen noch nicht verlässlich, nützlich werde es erst mit einem Modell der 30B-Klasse auf einem Rechner mit richtiger GPU. Beides haben wir nicht geprüft.",
          "LM Studio, Goose und Jan werden als weitere MCP-Clients mit Tool-Aufrufen genannt, die den Server direkt ansprechen können.",
          "Gleichen Sie jede Summe des Modells mit den Zahlen Ihrer Bank ab."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Anwendungsbeispiele",
        "content": [
          "**Beispielfragen aus dem README.**"
        ],
        "items": [
          "„Ist die Rechnung von Acme bezahlt?“",
          "„Was haben wir im August für Lebensmittel ausgegeben?“",
          "„Sag mir Bescheid, wenn mein Kontostand unter 5.000 fällt.“"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "content": [
          "**Aus dem README.**"
        ],
        "items": [
          "Einen neuen Server unfertig lassen: Bis die Einrichtung abgeschlossen ist, gibt es kein Passwort, also sofort abschließen.",
          "Einen Client einer anderen Domain nutzen, ohne sie in ALLOWED_REDIRECT_HOSTS einzutragen.",
          "Hinter einem Proxy auf demselben Rechner ohne BIND_HOST=127.0.0.1 betreiben.",
          "Einer Summe eines kleinen lokalen Modells vertrauen, ohne sie bei der Bank zu prüfen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Sicherheit",
        "content": [
          "**Der Weg führt vom Assistenten über Ihren BankMCP-Server und Enable Banking zu Ihrer Bank.** Laut [Sicherheitsseite](https://bankmcp.dk/security/) speichert der Server weder Salden noch Umsätze und sendet nichts an die Macher. Er hält Einwilligungen, Kontokennungen, Überwachungen und Anmeldetoken in einer Datei.",
          "Bei einem gehosteten Server kann jeder mit dem Admin-Passwort Ihre Konten lesen; nutzen Sie ein langes und setzen Sie HTTPS davor. Die [Sicherheitshinweise](https://github.com/noskillish/bankmcp#security-notes) warnen auch, dass Verwendungszwecke von Dritten stammen und einen Assistenten in die Irre führen können. Bankeinwilligungen gelten bis zu 180 Tage."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Was wir nicht prüfen konnten",
        "items": [
          "**Sicherheit.** Wir haben den Code nicht geprüft; ein geschlossenes GitHub-Issue berichtet von einer externen Prüfung, die wir nicht nachvollzogen haben.",
          "**Datenverarbeitung bei Enable Banking.** Dass dort nichts gespeichert wird, ist die Aussage des Entwicklers.",
          "**Ihre Bank.** Ob sich ein bestimmtes Konto verbinden lässt, hängt von Enable Banking ab."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[TaxHacker](/de/power-local-llm/taxhacker-review)",
            "Plattformen": "Selbst gehostet, Web",
            "Preis / Lizenz": "Freemium / MIT",
            "Wichtigster Unterschied": "Liest Belege und Rechnungen, keine Bankdaten"
          },
          {
            "App": "[LocalMCP](/de/power-local-llm/localmcp-review)",
            "Plattformen": "Mac",
            "Preis / Lizenz": "Kostenpflichtig / proprietär",
            "Wichtigster Unterschied": "MCP-Zugriff auf Mail, Kalender und Notizen"
          },
          {
            "App": "[Browser MCP](/de/power-local-llm/browser-mcp-review)",
            "Plattformen": "Mac, Windows, Linux",
            "Preis / Lizenz": "Gratis / Apache-2.0",
            "Wichtigster Unterschied": "Allgemeine Browsersteuerung für KI-Apps"
          }
        ],
        "note": "Keines davon ist ein gleichartiger Bankkonnektor."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann BankMCP Geld überweisen?",
            "a": "Nein. Es nutzt nur den Zugriff auf Kontoinformationen und hat keine Zahlungswerkzeuge."
          },
          {
            "q": "Ist BankMCP eine Bank oder Finanzberatung?",
            "a": "Nein. Das Projekt beschreibt sich als Software, nicht als Dienst, und gibt keine Finanzberatung."
          },
          {
            "q": "Welche KI-Clients funktionieren?",
            "a": "Laut Entwickler alle mit MCP-Unterstützung, darunter ChatGPT, Mistral und Cursor; bei einem gehosteten Server muss die Domain anderer Clients in die Erlaubnisliste."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "BankMCP ist ein schlankes, offenes Werkzeug für Menschen, die bereits einen MCP-Client nutzen und Konten bei einer europäischen Bank haben, die Enable Banking abdeckt. Es ist eine junge 0.1-Version. Mit lokalem Modell sollten Sie es nur als Versuch sehen, und verzichten, wenn kein Dritter zwischen Ihnen und Ihren Bankdaten stehen darf."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[BankMCP-Website](https://bankmcp.dk), [Sicherheitsseite](https://bankmcp.dk/security/) und [Bankenliste](https://bankmcp.dk/banks/), gelesen am 25. Dezember 2026.",
          "[GitHub-Repository mit README](https://github.com/noskillish/bankmcp), samt Lizenz.",
          "[Releases](https://github.com/noskillish/bankmcp/releases) und [Issue 29](https://github.com/noskillish/bankmcp/issues/29)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[TaxHacker im Überblick](/de/power-local-llm/taxhacker-review), selbst gehostete Belegbuchhaltung.",
          "[LocalMCP im Überblick](/de/power-local-llm/localmcp-review), lokaler MCP-Server für Mac-Daten.",
          "[Browser MCP im Überblick](/de/power-local-llm/browser-mcp-review), Browsersteuerung über MCP.",
          "[Verzeichnis für lokale LLM-Software](/de/directory), der ganze Katalog lokaler KI-Werkzeuge."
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
    "title": "BankMCP Review: tus cuentas en solo lectura para Ollama",
    "seoTitle": "BankMCP Review: tus cuentas en solo lectura para Ollama",
    "intro": "BankMCP es un servidor MCP de código abierto y solo lectura que permite a un asistente de IA consultar tus propias cuentas bancarias europeas. Lo ejecutas en tu equipo o en tu servidor.",
    "metaDescription": "BankMCP Review: acceso bancario de solo lectura, autoalojado y gratuito, para Claude u Ollama. Instalación, alertas y recorrido de los datos.",
    "twitterDescription": "BankMCP Review: acceso bancario autoalojado de solo lectura para Claude, Ollama y otros clientes MCP. Instalación y datos.",
    "audience": "Personas con cuentas en bancos europeos que quieren preguntar a un asistente de IA por ellas y necesitan saber adónde van los datos.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reseña de BankMCP",
    "targetKeywords": [
      "bankmcp reseña",
      "bankmcp ollama",
      "servidor mcp bancario",
      "mcp cuenta bancaria",
      "asistente ia banco local",
      "enable banking mcp",
      "bankmcp modelo local"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "MacBook Air"
    ],
    "leadAnswerBlock": "**BankMCP permite que Claude, Ollama u otro cliente MCP lean tus cuentas bancarias a través de un servidor que ejecutas tú, sin funciones de pago.** Según el desarrollador, no guarda saldos ni movimientos y no envía telemetría. Los datos pasan por Enable Banking, y el uso local con Ollama lo califica de experimental.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede BankMCP usar un modelo local?",
        "answer": "Sí, como opción experimental: BankMCP da a un modelo local de Ollama acceso de solo lectura a tus cuentas bancarias, sin funciones de pago. El repositorio incluye un script de chat que conecta un modelo de Ollama a las mismas herramientas, y otros clientes MCP con llamadas a herramientas pueden apuntar al servidor. La conexión bancaria sigue pasando por Enable Banking.",
        "bullets": [
          "Sin función de pago: según el proyecto, las herramientas solo leen.",
          "Funciona con clientes MCP; el autor cita Claude y Ollama como probados.",
          "Gratis con licencia MIT; solo pagas el alojamiento que elijas."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar BankMCP",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es BankMCP?",
        "anchor": "what-is-bankmcp"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Configurar BankMCP",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware"
      },
      {
        "label": "Modelos locales con Ollama",
        "anchor": "local-models"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Errores frecuentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flujo de datos y seguridad",
        "anchor": "privacy"
      },
      {
        "label": "Lo que no pudimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "BankMCP es un servidor MCP gratuito y autoalojado que da a un asistente de IA acceso de lectura a tus cuentas."
          },
          {
            "type": "plain-terms",
            "text": "Ejecutas un programa pequeño, autorizas el acceso en tu banco y preguntas al asistente por saldos y pagos."
          }
        ],
        "items": [
          "Mantenimiento: la versión 0.1.17 salió el 29 de diciembre de 2026.",
          "Cobertura: unas 2.700 conexiones bancarias en 29 países europeos mediante Enable Banking ([lista](https://bankmcp.dk/banks/)).",
          "Instalación: un comando npx, un paquete para Claude Desktop o un contenedor.",
          "Autoría: la licencia nombra a Nils Smed; no se indica empresa ni país."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum no ha instalado, ejecutado ni medido BankMCP, ni ha conectado ninguna cuenta. Las cifras de rendimiento son del autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar BankMCP",
        "content": "**Vas a dar a un programa acceso a tus datos financieros, así que mira primero por dónde pasan.**",
        "items": [
          "Un tercero en el camino: saldos y movimientos pasan por Enable Banking en cada consulta. Según el autor, Enable Banking no los almacena ni ve tu contraseña bancaria.",
          "Solo cuentas propias: la vía gratuita usa el modo restringido de Enable Banking, que el [README](https://github.com/noskillish/bankmcp#going-live-with-your-own-accounts) describe como permitido para uso particular no comercial. Lee las [condiciones](https://enablebanking.com/terms-of-service/) de Enable Banking.",
          "El asistente ve lo que consulta: con un asistente en la nube como Claude o ChatGPT, las cifras pasan a formar parte de esa conversación.",
          "Configuración y verificación en dos pasos: tras [un aviso de un usuario](https://github.com/noskillish/bankmcp/issues/29), la versión 0.1.17 indica cuándo se detiene el registro automático en Enable Banking, por ejemplo por la verificación en dos pasos, y remite al registro manual. El registro automático sigue sin admitirla.",
          "Alternativa: [TaxHacker](/es/power-local-llm/taxhacker-review) si solo quieres archivar recibos y facturas, sin conexión bancaria."
        ]
      },
      "overview": {
        "id": "what-is-bankmcp",
        "title": "¿Qué es BankMCP?",
        "content": [
          "**BankMCP es un servidor de un solo usuario que habla el Model Context Protocol (MCP), el estándar con el que los asistentes de IA llaman a herramientas externas.** Sus herramientas listan cuentas, obtienen saldos y movimientos, buscan un comercio o número de factura y resumen entradas y salidas por mes.",
          "En un servidor también puede vigilar condiciones, como un saldo por debajo de una cifra o un pago que no ha llegado, como máximo cuatro veces al día por cuenta. No hay versión alojada: cada usuario despliega su propia copia."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**En tu equipo necesita Node 24 o superior y un comando, además de una cuenta gratuita en Enable Banking.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Claude Code",
            "Cómo obtenerlo": "`claude mcp add bankmcp -- npx -y bankmcp`"
          },
          {
            "Opción": "Claude Desktop",
            "Cómo obtenerlo": "bankmcp.mcpb en [las versiones de GitHub](https://github.com/noskillish/bankmcp/releases)"
          },
          {
            "Opción": "Servidor propio",
            "Cómo obtenerlo": "Imagen de contenedor; ver [repositorio](https://github.com/noskillish/bankmcp)"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[bankmcp.dk](https://bankmcp.dk)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[Página de seguridad](https://bankmcp.dk/security/); sin política de privacidad del autor"
          },
          {
            "Opción": "Versión",
            "Cómo obtenerlo": "0.1.17 ([versiones](https://github.com/noskillish/bankmcp/releases))"
          },
          {
            "Opción": "Última actualización",
            "Cómo obtenerlo": "29 de diciembre de 2026"
          }
        ],
        "note": "El README calcula unos diez minutos de configuración. En local, la página de configuración usa localhost con un certificado propio y el navegador avisa una vez."
      },
      "setup": {
        "id": "setup",
        "title": "Configurar BankMCP",
        "content": [
          "**Pasos del README; necesitas una cuenta gratuita de Enable Banking y unos diez minutos según el desarrollador.**"
        ],
        "numberedItems": [
          {
            "title": "Añade el servidor",
            "whyItMatters": "En Claude Code ejecuta `claude mcp add bankmcp -- npx -y bankmcp`; Claude Desktop puede abrir el paquete bankmcp.mcpb."
          },
          {
            "title": "Regístrate en Enable Banking",
            "whyItMatters": "Pregunta al asistente por tu banco, abre la página localhost que indica y registra una aplicación de producción."
          },
          {
            "title": "Activa y conecta",
            "whyItMatters": "Activa la aplicación vinculando tus propias cuentas, di «connect my bank» e inicia sesión en tu banco."
          },
          {
            "title": "Renueva el consentimiento",
            "whyItMatters": "Los consentimientos duran hasta 180 días."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware",
        "content": [
          "**El servidor requiere Node 24 o posterior; las exigencias reales las marca un modelo local.**"
        ],
        "items": [
          "La imagen de contenedor publicada cubre linux/amd64 y linux/arm64.",
          "En la prueba del desarrollador, qwen3:8b en un MacBook Air de 24 GB tardó diez minutos por respuesta.",
          "Según el desarrollador, resulta útil con un modelo de clase 30B en un equipo con GPU de verdad."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locales con Ollama",
        "content": [
          "**Antes de fiarte de un modelo local pequeño, conoce el resultado del propio autor.** Según el [README](https://github.com/noskillish/bankmcp#local-models-experimental), una prueba en un MacBook Air de 24 GB dio saldos correctos por cuenta, un total erróneo y diez minutos por respuesta."
        ],
        "items": [
          "El script incluido usa qwen3:8b por defecto y se ejecuta desde una copia del repositorio con npm run chat.",
          "El autor escribe que un modelo 8B aún no es fiable con dinero y que resulta útil con uno de clase 30B en un equipo con una GPU de verdad. No hemos comprobado ninguna de las dos cosas.",
          "Cita LM Studio, Goose y Jan como otros clientes MCP con llamadas a herramientas que pueden apuntar al servidor.",
          "Contrasta cualquier total del modelo con las cifras de tu banco."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Ejemplos de uso",
        "content": [
          "**Preguntas de ejemplo del README.**"
        ],
        "items": [
          "«¿Se ha pagado la factura de Acme?»",
          "«¿Cuánto gastamos en comida en agosto?»",
          "«Avísame cuando el saldo baje de 5.000.»"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores frecuentes",
        "content": [
          "**Del README.**"
        ],
        "items": [
          "Dejar sin terminar un servidor nuevo: hasta completar la configuración no hay contraseña.",
          "Usar un cliente de otro dominio sin añadirlo a ALLOWED_REDIRECT_HOSTS.",
          "Ejecutarlo tras un proxy en la misma máquina sin BIND_HOST=127.0.0.1.",
          "Fiarse del total de un modelo local pequeño sin comprobarlo en el banco."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y seguridad",
        "content": [
          "**El recorrido es asistente, tu servidor BankMCP, Enable Banking y tu banco.** La [página de seguridad](https://bankmcp.dk/security/) dice que el servidor no guarda saldos ni movimientos y no envía nada a los autores. Conserva consentimientos, identificadores de cuenta, vigilancias y tokens en un archivo.",
          "En un servidor alojado, cualquiera con la contraseña de administrador puede leer tus cuentas; usa una larga y pon HTTPS delante. Las [notas de seguridad](https://github.com/noskillish/bankmcp#security-notes) advierten además de que los conceptos de los movimientos los escriben terceros y pueden confundir al asistente. Los consentimientos duran hasta 180 días."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Lo que no pudimos verificar",
        "items": [
          "**Seguridad.** No auditamos el código; una incidencia cerrada de GitHub menciona una revisión externa que no comprobamos.",
          "**Tratamiento en Enable Banking.** Que no almacena nada es afirmación del autor.",
          "**Tu banco.** Que una cuenta concreta se conecte depende de Enable Banking."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[TaxHacker](/es/power-local-llm/taxhacker-review)",
            "Plataformas": "Autoalojado, web",
            "Precio / licencia": "Freemium / MIT",
            "Diferencia principal": "Lee recibos y facturas; sin datos bancarios"
          },
          {
            "App": "[LocalMCP](/es/power-local-llm/localmcp-review)",
            "Plataformas": "Mac",
            "Precio / licencia": "De pago / código cerrado",
            "Diferencia principal": "Acceso MCP a correo, calendario y notas"
          },
          {
            "App": "[Browser MCP](/es/power-local-llm/browser-mcp-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Precio / licencia": "Gratis / Apache-2.0",
            "Diferencia principal": "Control general del navegador para apps de IA"
          }
        ],
        "note": "Ninguno es un conector bancario equivalente."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puede BankMCP mover dinero?",
            "a": "No. Solo usa el acceso a información de cuentas y no tiene herramientas de pago."
          },
          {
            "q": "¿Es BankMCP un banco o un asesor financiero?",
            "a": "No. El proyecto dice que es software, no un servicio, y que no da asesoramiento financiero."
          },
          {
            "q": "¿Con qué clientes de IA funciona?",
            "a": "Según el autor, con cualquiera compatible con MCP, como ChatGPT, Mistral y Cursor; en un servidor alojado hay que añadir a la lista permitida el dominio de otros clientes."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "BankMCP es una herramienta abierta y acotada para quien ya usa un cliente MCP y tiene cuentas en un banco europeo cubierto por Enable Banking. Es una versión 0.1 reciente. Con un modelo local tómalo como experimento, y descártalo si ningún tercero puede situarse entre tú y tus datos bancarios."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Web de BankMCP](https://bankmcp.dk), [página de seguridad](https://bankmcp.dk/security/) y [lista de bancos](https://bankmcp.dk/banks/), leídos el 25 de diciembre de 2026.",
          "[Repositorio de GitHub y README](https://github.com/noskillish/bankmcp), con la licencia.",
          "[Versiones](https://github.com/noskillish/bankmcp/releases) e [incidencia 29](https://github.com/noskillish/bankmcp/issues/29)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de TaxHacker](/es/power-local-llm/taxhacker-review), contabilidad de recibos autoalojada.",
          "[Reseña de LocalMCP](/es/power-local-llm/localmcp-review), servidor MCP local para datos del Mac.",
          "[Reseña de Browser MCP](/es/power-local-llm/browser-mcp-review), control del navegador por MCP.",
          "[Directorio de software LLM local](/es/directory), el catálogo completo de herramientas de IA local."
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
    "title": "BankMCP Review : vos comptes en lecture seule pour Ollama",
    "seoTitle": "BankMCP Review : vos comptes en lecture seule pour Ollama",
    "intro": "BankMCP est un serveur MCP open source, en lecture seule, qui permet à un assistant IA d'interroger vos propres comptes bancaires européens. Vous l'exécutez sur votre ordinateur ou votre hébergement.",
    "metaDescription": "BankMCP Review : accès bancaire en lecture seule, auto-hébergé et gratuit, pour Claude ou Ollama. Installation, alertes, trajet des données.",
    "twitterDescription": "BankMCP Review : accès bancaire auto-hébergé en lecture seule pour Claude, Ollama et autres clients MCP. Installation et données.",
    "audience": "Détenteurs de comptes européens qui veulent les interroger avec un assistant IA et doivent savoir où vont les données.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis BankMCP",
    "targetKeywords": [
      "bankmcp avis",
      "bankmcp ollama",
      "serveur mcp banque",
      "mcp compte bancaire",
      "assistant ia banque local",
      "enable banking mcp",
      "bankmcp modèle local"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "MacBook Air"
    ],
    "leadAnswerBlock": "**BankMCP permet à Claude, Ollama ou un autre client MCP de lire vos comptes bancaires via un serveur que vous exploitez vous-même, sans fonction de paiement.** Selon l’éditeur, il ne conserve ni soldes ni transactions et n’envoie aucune télémétrie. Les données passent par Enable Banking, et l’usage local avec Ollama est qualifié d’expérimental par l’éditeur.",
    "quickAnswerTop": {
      "fr": {
        "question": "BankMCP peut-il utiliser un modèle local ?",
        "answer": "Oui, à titre expérimental : BankMCP donne à un modèle Ollama local un accès en lecture seule à vos comptes bancaires, sans fonction de paiement. Le dépôt contient un script de chat qui relie un modèle Ollama aux mêmes outils, et d'autres clients MCP capables d'appeler des outils peuvent viser le serveur. La liaison bancaire passe toujours par Enable Banking.",
        "bullets": [
          "Aucune fonction de paiement : selon le projet, les outils ne font que lire.",
          "Compatible avec les clients MCP ; l'auteur cite Claude et Ollama comme testés.",
          "Gratuit sous licence MIT ; seul l'hébergement choisi est à votre charge."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d'installer BankMCP",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu'est-ce que BankMCP ?",
        "anchor": "what-is-bankmcp"
      },
      {
        "label": "Se le procurer",
        "anchor": "get-it"
      },
      {
        "label": "Configurer BankMCP",
        "anchor": "setup"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware"
      },
      {
        "label": "Modèles locaux avec Ollama",
        "anchor": "local-models"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Flux de données et sécurité",
        "anchor": "privacy"
      },
      {
        "label": "Ce que nous n'avons pas pu vérifier",
        "anchor": "who-should-not-use"
      },
      {
        "label": "Concurrents et alternatives",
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
            "text": "BankMCP est un serveur MCP gratuit et auto-hébergé qui donne à un assistant IA un accès en lecture à vos comptes."
          },
          {
            "type": "plain-terms",
            "text": "Vous lancez un petit programme, autorisez l'accès auprès de votre banque, puis interrogez l'assistant sur vos soldes et paiements."
          }
        ],
        "items": [
          "Maintenance : version 0.1.17 publiée le 29 décembre 2026.",
          "Couverture : environ 2 700 connexions bancaires dans 29 pays européens via Enable Banking ([liste](https://bankmcp.dk/banks/)).",
          "Installation : une commande npx, un paquet pour Claude Desktop ou un conteneur.",
          "Auteur : la licence nomme Nils Smed ; ni société ni pays ne sont indiqués."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum n'a ni installé, ni exécuté, ni mesuré BankMCP, et n'a connecté aucun compte. Les chiffres de performance sont ceux de l'auteur."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d'installer BankMCP",
        "content": "**Vous donnez à un logiciel accès à vos données financières : regardez d'abord leur trajet.**",
        "items": [
          "Un tiers sur le trajet : soldes et opérations passent par Enable Banking à chaque requête. Selon l'auteur, Enable Banking ne les conserve pas et ne voit pas votre mot de passe bancaire.",
          "Vos comptes uniquement : la voie gratuite utilise le mode restreint d'Enable Banking, que le [README](https://github.com/noskillish/bankmcp#going-live-with-your-own-accounts) présente comme autorisé pour un usage individuel non commercial. Lisez les [conditions](https://enablebanking.com/terms-of-service/) d'Enable Banking.",
          "L'assistant voit ce qu'il demande : avec un assistant cloud comme Claude ou ChatGPT, les montants entrent dans la conversation.",
          "Configuration et double authentification : à la suite d’[un signalement d’utilisateur](https://github.com/noskillish/bankmcp/issues/29), la version 0.1.17 indique quand l’inscription automatique chez Enable Banking s’arrête, par exemple à cause de la double authentification, et renvoie vers l’inscription manuelle. L’inscription automatique ne la gère toujours pas.",
          "Alternative : [TaxHacker](/fr/power-local-llm/taxhacker-review) si vous voulez seulement classer reçus et factures, sans liaison bancaire."
        ]
      },
      "overview": {
        "id": "what-is-bankmcp",
        "title": "Qu'est-ce que BankMCP ?",
        "content": [
          "**BankMCP est un serveur mono-utilisateur qui parle le Model Context Protocol (MCP), la norme par laquelle les assistants IA appellent des outils externes.** Ses outils listent les comptes, récupèrent soldes et opérations, recherchent un commerçant ou un numéro de facture et résument les entrées et sorties mensuelles.",
          "Sur un serveur, il peut aussi surveiller des règles, par exemple un solde sous un seuil ou un paiement attendu absent, au plus quatre fois par jour et par compte. Il n'existe pas de version hébergée : chacun déploie sa copie."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Se le procurer",
        "content": [
          "**Sur votre ordinateur, il faut Node 24 ou plus récent et une commande, plus un compte Enable Banking gratuit.**"
        ],
        "columns": [
          "Option",
          "Comment l'obtenir"
        ],
        "rows": [
          {
            "Option": "Claude Code",
            "Comment l'obtenir": "`claude mcp add bankmcp -- npx -y bankmcp`"
          },
          {
            "Option": "Claude Desktop",
            "Comment l'obtenir": "bankmcp.mcpb dans les [versions GitHub](https://github.com/noskillish/bankmcp/releases)"
          },
          {
            "Option": "Serveur à vous",
            "Comment l'obtenir": "Image de conteneur ; voir le [dépôt](https://github.com/noskillish/bankmcp)"
          },
          {
            "Option": "Site web",
            "Comment l'obtenir": "[bankmcp.dk](https://bankmcp.dk)"
          },
          {
            "Option": "Confidentialité",
            "Comment l'obtenir": "[Page sécurité](https://bankmcp.dk/security/) ; pas de politique de confidentialité de l'auteur"
          },
          {
            "Option": "Version",
            "Comment l'obtenir": "0.1.17 ([versions](https://github.com/noskillish/bankmcp/releases))"
          },
          {
            "Option": "Dernière mise à jour",
            "Comment l'obtenir": "29 décembre 2026"
          }
        ],
        "note": "Le README estime la configuration à une dizaine de minutes. En local, la page de configuration passe par localhost avec un certificat maison, d'où un avertissement du navigateur."
      },
      "setup": {
        "id": "setup",
        "title": "Configurer BankMCP",
        "content": [
          "**Étapes du README ; il faut un compte Enable Banking gratuit et environ dix minutes selon l’éditeur.**"
        ],
        "numberedItems": [
          {
            "title": "Ajouter le serveur",
            "whyItMatters": "Dans Claude Code, lancez `claude mcp add bankmcp -- npx -y bankmcp` ; Claude Desktop peut ouvrir le paquet bankmcp.mcpb."
          },
          {
            "title": "S’inscrire chez Enable Banking",
            "whyItMatters": "Interrogez l’assistant sur votre banque, ouvrez la page localhost proposée et enregistrez une application de production."
          },
          {
            "title": "Activer et connecter",
            "whyItMatters": "Activez l’application en liant vos propres comptes, puis dites « connect my bank » et connectez-vous à votre banque."
          },
          {
            "title": "Renouveler le consentement",
            "whyItMatters": "Les consentements durent jusqu’à 180 jours."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Configuration matérielle",
        "content": [
          "**Le serveur demande Node 24 ou plus ; c’est un modèle local qui fixe les vraies exigences.**"
        ],
        "items": [
          "L’image de conteneur fournie couvre linux/amd64 et linux/arm64.",
          "Lors du test de l’éditeur, qwen3:8b sur un MacBook Air 24 Go mettait dix minutes par réponse.",
          "Selon l’éditeur, cela devient utile avec un modèle de classe 30B sur une machine dotée d’un vrai GPU."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modèles locaux avec Ollama",
        "content": [
          "**Avant de vous fier à un petit modèle local, prenez connaissance du résultat de l'auteur.** Selon le [README](https://github.com/noskillish/bankmcp#local-models-experimental), un essai sur un MacBook Air de 24 Go a donné des soldes justes par compte, un total faux et dix minutes par réponse."
        ],
        "items": [
          "Le script fourni utilise qwen3:8b par défaut et se lance depuis une copie du dépôt avec npm run chat.",
          "L'auteur écrit qu'un modèle 8B n'est pas encore fiable pour l'argent et que l'usage devient utile avec un modèle de classe 30B sur une machine dotée d'un vrai GPU. Nous n'avons vérifié ni l'un ni l'autre.",
          "LM Studio, Goose et Jan sont cités comme autres clients MCP avec appel d'outils pouvant viser le serveur.",
          "Comparez tout total du modèle aux chiffres de votre banque."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemples d’utilisation",
        "content": [
          "**Questions d’exemple tirées du README.**"
        ],
        "items": [
          "« La facture d’Acme a-t-elle été payée ? »",
          "« Combien avons-nous dépensé en courses en août ? »",
          "« Préviens-moi quand mon solde passe sous 5 000. »"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "content": [
          "**D’après le README.**"
        ],
        "items": [
          "Laisser un nouveau serveur inachevé : tant que la configuration n’est pas finie, il n’y a pas de mot de passe.",
          "Utiliser un client d’un autre domaine sans l’ajouter à ALLOWED_REDIRECT_HOSTS.",
          "Tourner derrière un proxy sur la même machine sans BIND_HOST=127.0.0.1.",
          "Se fier au total d’un petit modèle local sans le vérifier auprès de sa banque."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et sécurité",
        "content": [
          "**Le trajet : assistant, votre serveur BankMCP, Enable Banking, votre banque.** La [page sécurité](https://bankmcp.dk/security/) indique que le serveur n'enregistre ni soldes ni opérations et n'envoie rien aux auteurs. Il garde consentements, identifiants de compte, surveillances et jetons dans un fichier.",
          "Sur un serveur hébergé, toute personne ayant le mot de passe administrateur peut lire vos comptes ; choisissez-en un long et placez HTTPS devant. Les [notes de sécurité](https://github.com/noskillish/bankmcp#security-notes) préviennent aussi que les libellés sont écrits par des tiers et peuvent induire l'assistant en erreur. Les consentements durent jusqu'à 180 jours."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "Ce que nous n'avons pas pu vérifier",
        "items": [
          "**Sécurité.** Nous n'avons pas audité le code ; un ticket GitHub clos évoque une revue externe que nous n'avons pas contrôlée.",
          "**Traitement chez Enable Banking.** L'absence de conservation est une affirmation de l'auteur.",
          "**Votre banque.** La connexion d’un compte donné dépend d’Enable Banking."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "App",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "App": "[TaxHacker](/fr/power-local-llm/taxhacker-review)",
            "Plateformes": "Auto-hébergé, web",
            "Prix / licence": "Freemium / MIT",
            "Différence principale": "Lit reçus et factures ; pas de données bancaires"
          },
          {
            "App": "[LocalMCP](/fr/power-local-llm/localmcp-review)",
            "Plateformes": "Mac",
            "Prix / licence": "Payant / propriétaire",
            "Différence principale": "Accès MCP au courrier, à l'agenda et aux notes"
          },
          {
            "App": "[Browser MCP](/fr/power-local-llm/browser-mcp-review)",
            "Plateformes": "Mac, Windows, Linux",
            "Prix / licence": "Gratuit / Apache-2.0",
            "Différence principale": "Pilotage général du navigateur pour apps IA"
          }
        ],
        "note": "Aucun n’est un connecteur bancaire équivalent."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "BankMCP peut-il déplacer de l'argent ?",
            "a": "Non. Il n'utilise que l'accès aux informations de compte et n'a aucun outil de paiement."
          },
          {
            "q": "BankMCP est-il une banque ou un conseiller financier ?",
            "a": "Non. Le projet se décrit comme un logiciel, pas un service, et ne donne aucun conseil financier."
          },
          {
            "q": "Avec quels clients IA fonctionne-t-il ?",
            "a": "Selon l'auteur, tout client compatible MCP, dont ChatGPT, Mistral et Cursor ; sur un serveur hébergé, le domaine d'un autre client doit être ajouté à la liste autorisée."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "BankMCP est un outil ouvert et ciblé pour qui utilise déjà un client MCP et dispose de comptes dans une banque européenne couverte par Enable Banking. C'est une jeune version 0.1. Avec un modèle local, voyez-le comme une expérience, et renoncez si aucun tiers ne doit s'interposer entre vous et vos données bancaires."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de BankMCP](https://bankmcp.dk), [page sécurité](https://bankmcp.dk/security/) et [liste des banques](https://bankmcp.dk/banks/), lus le 25 décembre 2026.",
          "[Dépôt GitHub et README](https://github.com/noskillish/bankmcp), licence comprise.",
          "[Versions](https://github.com/noskillish/bankmcp/releases) et [ticket 29](https://github.com/noskillish/bankmcp/issues/29)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis TaxHacker](/fr/power-local-llm/taxhacker-review), comptabilité de reçus auto-hébergée.",
          "[Avis LocalMCP](/fr/power-local-llm/localmcp-review), serveur MCP local pour les données du Mac.",
          "[Avis Browser MCP](/fr/power-local-llm/browser-mcp-review), pilotage du navigateur via MCP.",
          "[Annuaire des logiciels LLM locaux](/fr/directory), le catalogue complet d'outils d'IA locale."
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
    "title": "BankMCPレビュー：OllamaとClaudeで口座閲覧",
    "seoTitle": "BankMCPレビュー：OllamaとClaudeで口座閲覧",
    "intro": "BankMCPは、AIアシスタントが自分の欧州の銀行口座を照会できる、オープンソースの読み取り専用MCPサーバーです。自分のパソコンやサーバーで動かします。",
    "metaDescription": "BankMCPレビュー：ClaudeやOllama向けの無料の自己ホスト型・読み取り専用の銀行アクセス。設定手順、残高アラート、データの経路と制限。",
    "twitterDescription": "BankMCPレビュー：Claude、OllamaなどのMCPクライアント向け、自己ホスト型の読み取り専用銀行アクセス。設定とデータの経路。",
    "audience": "欧州の銀行口座をAIアシスタントで確認したく、データの行き先を知る必要がある人向け。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "BankMCP レビュー",
    "targetKeywords": [
      "bankmcp レビュー",
      "bankmcp ollama",
      "銀行 mcp サーバー",
      "mcp 銀行口座",
      "ai 家計 ローカル",
      "enable banking mcp",
      "bankmcp ローカルモデル"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "MacBook Air"
    ],
    "leadAnswerBlock": "**BankMCPは、自分で動かすサーバーを通じて、ClaudeやOllamaなどのMCPクライアントに銀行口座を読ませるツールで、支払い機能はありません。**開発者によると、残高や取引を保存せず、テレメトリーも送りません。銀行データはEnable Bankingを経由し、Ollamaでのローカル利用は開発者が実験的としています。",
    "quickAnswerTop": {
      "ja": {
        "question": "BankMCPはローカルモデルで使えますか？",
        "answer": "実験的な方法として使えます。BankMCPはローカルのOllamaモデルに銀行口座への読み取り専用アクセスを与え、支払い機能はありません。リポジトリにはOllamaモデルを同じツールにつなぐチャットスクリプトがあり、ツール呼び出しに対応する他のMCPクライアントからも接続できます。銀行接続は引き続きEnable Bankingを通ります。",
        "bullets": [
          "支払い機能はなく、プロジェクトによればツールは読み取り専用です。",
          "MCPクライアントで利用でき、開発者はClaudeとOllamaで試験したとしています。",
          "MITライセンスで無料。費用は自分で選ぶホスティング代のみです。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "BankMCPを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "BankMCPとは",
        "anchor": "what-is-bankmcp"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "BankMCPの設定手順",
        "anchor": "setup"
      },
      {
        "label": "必要なハードウェア",
        "anchor": "hardware"
      },
      {
        "label": "Ollamaでのローカルモデル利用",
        "anchor": "local-models"
      },
      {
        "label": "使用例",
        "anchor": "usage"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
      },
      {
        "label": "データの流れとセキュリティ",
        "anchor": "privacy"
      },
      {
        "label": "確認できなかったこと",
        "anchor": "who-should-not-use"
      },
      {
        "label": "競合と代替",
        "anchor": "vs-alternatives"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "まとめ",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "BankMCPは、AIアシスタントに銀行口座の読み取り権限を与える、無料の自前運用MCPサーバーです。"
          },
          {
            "type": "plain-terms",
            "text": "小さなプログラムを動かし、銀行で接続を承認すると、残高や支払いをアシスタントに質問できます。"
          }
        ],
        "items": [
          "更新状況：バージョン0.1.17は2026年12月29日に公開されました。",
          "対応範囲：Enable Banking経由で欧州29か国の約2,700の銀行接続（[一覧](https://bankmcp.dk/banks/)）。",
          "導入：npxコマンド1つ、Claude Desktop用バンドル、またはコンテナ。",
          "作者：ライセンスにはNils Smed氏の名があり、会社や国の記載はありません。",
          "日本向けの補足：対象は欧州の銀行で、日本の銀行口座は対象外です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorumはBankMCPの導入、実行、計測をせず、口座も接続していません。性能の数値は開発者のものです。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "BankMCPを入れる前に",
        "content": "**金融データへのアクセスを与えるため、まずデータの経路を確認してください。**",
        "items": [
          "経路に第三者がある：残高と取引は照会のたびにEnable Bankingを通ります。開発者によれば、Enable Bankingは保存せず、銀行のパスワードも見ません。",
          "自分の口座のみ：無料の方法はEnable Bankingの制限モードを使い、[README](https://github.com/noskillish/bankmcp#going-live-with-your-own-accounts)は個人の非商用利用で認められると説明しています。Enable Bankingの[利用規約](https://enablebanking.com/terms-of-service/)を読んでください。",
          "アシスタントは照会した内容を受け取ります。ClaudeやChatGPTなどのクラウド型では、金額が会話の一部になります。",
          "設定と二要素認証：[利用者の報告](https://github.com/noskillish/bankmcp/issues/29)を受け、バージョン0.1.17は二要素認証などでEnable Bankingへの自動登録が止まった場合にそれを表示し、手動登録を案内します。自動登録は引き続き二要素認証に対応していません。",
          "代替候補：銀行接続なしでレシートや請求書を整理するだけなら[TaxHacker](/ja/power-local-llm/taxhacker-review)。"
        ]
      },
      "overview": {
        "id": "what-is-bankmcp",
        "title": "BankMCPとは",
        "content": [
          "**BankMCPは、AIアシスタントが外部ツールを呼び出す標準規格Model Context Protocol（MCP）に対応した、単一ユーザー向けサーバーです。** 口座一覧、残高と取引の取得、店舗名や請求番号の検索、月ごとの入出金集計を行います。",
          "サーバー上では、残高が一定額を下回った、予定の入金がないといった監視も実行できます（口座ごとに1日最大4回）。ホスティング版はなく、各自が自分の環境に配置します。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**自分のパソコンではNode 24以降とコマンド1つ、加えてEnable Bankingの無料アカウントが必要です。**"
        ],
        "columns": [
          "方法",
          "入手先"
        ],
        "rows": [
          {
            "方法": "Claude Code",
            "入手先": "`claude mcp add bankmcp -- npx -y bankmcp`"
          },
          {
            "方法": "Claude Desktop",
            "入手先": "[GitHubのリリース](https://github.com/noskillish/bankmcp/releases)のbankmcp.mcpb"
          },
          {
            "方法": "自前サーバー",
            "入手先": "コンテナイメージ（[リポジトリ](https://github.com/noskillish/bankmcp)参照）"
          },
          {
            "方法": "公式サイト",
            "入手先": "[bankmcp.dk](https://bankmcp.dk)"
          },
          {
            "方法": "プライバシー",
            "入手先": "[セキュリティページ](https://bankmcp.dk/security/)。作者のポリシーページは未確認"
          },
          {
            "方法": "バージョン",
            "入手先": "0.1.17（[リリース](https://github.com/noskillish/bankmcp/releases)）"
          },
          {
            "方法": "最終更新",
            "入手先": "2026年12月29日"
          }
        ],
        "note": "READMEは設定時間を約10分としています。ローカル版の設定ページはlocalhostの自己作成証明書を使うため、ブラウザが一度警告します。"
      },
      "setup": {
        "id": "setup",
        "title": "BankMCPの設定手順",
        "content": [
          "**READMEの手順です。無料のEnable Bankingアカウントが必要で、開発者によると約10分かかります。**"
        ],
        "numberedItems": [
          {
            "title": "サーバーを追加する",
            "whyItMatters": "Claude Codeでは`claude mcp add bankmcp -- npx -y bankmcp`を実行します。Claude Desktopはbankmcp.mcpbを開けます。"
          },
          {
            "title": "Enable Bankingに登録する",
            "whyItMatters": "アシスタントに銀行について尋ね、返されるlocalhostのページを開いて本番アプリを登録します。"
          },
          {
            "title": "有効化して接続する",
            "whyItMatters": "自分の口座を連携してアプリを有効化し、「connect my bank」と伝えて銀行にログインします。"
          },
          {
            "title": "同意を更新する",
            "whyItMatters": "同意の有効期間は最長180日です。"
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "必要なハードウェア",
        "content": [
          "**サーバーにはNode 24以降が必要で、実際の要件はローカルモデルで決まります。**"
        ],
        "items": [
          "公開コンテナイメージはlinux/amd64とlinux/arm64に対応します。",
          "開発者のテストでは、24GBのMacBook Airでqwen3:8bの1回答に10分かかりました。",
          "開発者は、30Bクラスのモデルを実用的なGPU搭載機で動かすと役立つようになるとしています。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Ollamaでのローカルモデル利用",
        "content": [
          "**小型のローカルモデルに頼る前に、開発者自身の結果を知っておくべきです。** [README](https://github.com/noskillish/bankmcp#local-models-experimental)によると、24GBのMacBook Airでの試験では口座ごとの残高は正しく、合計は誤り、1回の回答に10分かかりました。"
        ],
        "items": [
          "付属スクリプトは初期設定でqwen3:8bを使い、リポジトリの複製からnpm run chatで実行します。",
          "開発者は、8Bモデルはまだお金の扱いを任せられず、本格的なGPUを備えた機械で30B級を使うと役立つと述べています。いずれも当サイトは確認していません。",
          "ツール呼び出しに対応する他のクライアントとして、LM Studio、Goose、Janが挙げられています。",
          "モデルが出した合計は、銀行の数字と照合してください。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用例",
        "content": [
          "**READMEにある質問例です。**"
        ],
        "items": [
          "「Acmeの請求書は支払われた？」",
          "「8月の食料品の支出はいくら？」",
          "「残高が5,000を下回ったら知らせて」"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "content": [
          "**READMEより。**"
        ],
        "items": [
          "新しいサーバーの設定を途中で放置する：完了するまでパスワードがないため、すぐに終えてください。",
          "別ドメインのクライアントをALLOWED_REDIRECT_HOSTSに追加せずに使う。",
          "同じマシンのプロキシの後ろでBIND_HOST=127.0.0.1を指定せずに動かす。",
          "小型ローカルモデルの合計額を銀行で確認せずに信じる。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとセキュリティ",
        "content": [
          "**経路はアシスタント、自分のBankMCPサーバー、Enable Banking、銀行の順です。** [セキュリティページ](https://bankmcp.dk/security/)は、サーバーが残高や取引を保存せず、作者にも送らないとしています。同意情報、口座ID、監視設定、トークンは1つのファイルに保存されます。",
          "公開サーバーでは、管理者パスワードを知る人は口座を閲覧できます。長いパスワードを使いHTTPSを前段に置いてください。[セキュリティ注記](https://github.com/noskillish/bankmcp#security-notes)は、取引の摘要は第三者が書くためアシスタントを誤らせる可能性があるとも警告しています。銀行の同意は最長180日です。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "確認できなかったこと",
        "items": [
          "**安全性。** コード監査はしていません。解決済みのIssueに外部レビューの報告がありますが、内容は確認していません。",
          "**Enable Banking側の扱い。** 保存しないというのは開発者の説明です。",
          "**利用中の銀行。**特定の口座が接続できるかはEnable Banking次第です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替",
        "columns": [
          "アプリ",
          "対応環境",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[TaxHacker](/ja/power-local-llm/taxhacker-review)",
            "対応環境": "自前運用、Web",
            "価格／ライセンス": "フリーミアム／MIT",
            "主な違い": "レシートと請求書向けで銀行データなし"
          },
          {
            "アプリ": "[LocalMCP](/ja/power-local-llm/localmcp-review)",
            "対応環境": "Mac",
            "価格／ライセンス": "有料／非公開",
            "主な違い": "メール、予定、メモへのMCPアクセス"
          },
          {
            "アプリ": "[Browser MCP](/ja/power-local-llm/browser-mcp-review)",
            "対応環境": "Mac、Windows、Linux",
            "価格／ライセンス": "無料／Apache-2.0",
            "主な違い": "AIアプリ向けの汎用ブラウザ操作"
          }
        ],
        "note": "いずれも同種の銀行コネクターではありません。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "BankMCPで送金できますか？",
            "a": "できません。口座情報の参照のみで、支払い用のツールはありません。"
          },
          {
            "q": "BankMCPは銀行や金融助言サービスですか？",
            "a": "いいえ。プロジェクトはサービスではなくソフトウェアであり、金融助言はしないと説明しています。"
          },
          {
            "q": "どのAIクライアントで使えますか？",
            "a": "開発者によればMCP対応のもの全般で、ChatGPT、Mistral、Cursorも含まれます。公開サーバーでは他のクライアントのドメインを許可リストに追加します。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": "BankMCPは、MCPクライアントをすでに使い、Enable Banking対応の欧州の銀行に口座がある人向けの、用途を絞った公開ツールです。まだ0.1系の新しい版です。ローカルモデルでの利用は実験と考え、銀行データとの間に第三者を置けない場合は避けてください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[BankMCP公式サイト](https://bankmcp.dk)、[セキュリティページ](https://bankmcp.dk/security/)、[銀行一覧](https://bankmcp.dk/banks/)（2026年12月25日確認）。",
          "[GitHubリポジトリとREADME](https://github.com/noskillish/bankmcp)（ライセンスを含む）。",
          "[リリース](https://github.com/noskillish/bankmcp/releases)と[Issue 29](https://github.com/noskillish/bankmcp/issues/29)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[TaxHackerレビュー](/ja/power-local-llm/taxhacker-review)：自前運用のレシート会計。",
          "[LocalMCPレビュー](/ja/power-local-llm/localmcp-review)：Macのデータ向けローカルMCPサーバー。",
          "[Browser MCPレビュー](/ja/power-local-llm/browser-mcp-review)：MCPによるブラウザ操作。",
          "[ローカルLLMソフト一覧](/ja/directory)：ローカルAIツールの総合カタログ。"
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
    "title": "BankMCP Review: contas só para leitura no Ollama ou Claude",
    "seoTitle": "BankMCP Review: contas só para leitura no Ollama ou Claude",
    "intro": "O BankMCP é um servidor MCP open source e somente leitura que permite a um assistente de IA consultar suas próprias contas em bancos europeus. Você o executa no seu computador ou servidor.",
    "metaDescription": "BankMCP Review: acesso bancário somente leitura, auto-hospedado e grátis, para Claude ou Ollama. Instalação, alertas, limites e caminho dos dados.",
    "twitterDescription": "BankMCP Review: acesso bancário auto-hospedado somente leitura para Claude, Ollama e outros clientes MCP. Instalação e dados.",
    "audience": "Pessoas com contas em bancos europeus que querem perguntar a um assistente de IA sobre elas e precisam saber para onde vão os dados.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do BankMCP",
    "targetKeywords": [
      "bankmcp análise",
      "bankmcp ollama",
      "servidor mcp banco",
      "mcp conta bancária",
      "assistente de ia banco local",
      "enable banking mcp",
      "bankmcp modelo local"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "MacBook Air"
    ],
    "leadAnswerBlock": "**O BankMCP deixa o Claude, o Ollama ou outro cliente MCP ler suas contas bancárias por um servidor que você mesmo roda, sem funções de pagamento.** Segundo o desenvolvedor, ele não armazena saldos nem transações e não envia telemetria. Os dados passam pela Enable Banking, e o uso local com Ollama é classificado por ele como experimental.",
    "quickAnswerTop": {
      "pt": {
        "question": "O BankMCP funciona com um modelo local?",
        "answer": "Sim, como opção experimental: o BankMCP dá a um modelo Ollama local acesso somente leitura às suas contas bancárias, sem função de pagamento. O repositório traz um script de chat que conecta um modelo do Ollama às mesmas ferramentas, e outros clientes MCP com chamada de ferramentas podem apontar para o servidor. A conexão bancária continua passando pela Enable Banking.",
        "bullets": [
          "Sem função de pagamento: segundo o projeto, as ferramentas só leem.",
          "Funciona com clientes MCP; o autor cita Claude e Ollama como testados.",
          "Gratuito sob licença MIT; você paga só a hospedagem que escolher."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o BankMCP",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o BankMCP?",
        "anchor": "what-is-bankmcp"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Configurar o BankMCP",
        "anchor": "setup"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware"
      },
      {
        "label": "Modelos locais com Ollama",
        "anchor": "local-models"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Fluxo de dados e segurança",
        "anchor": "privacy"
      },
      {
        "label": "O que não conseguimos verificar",
        "anchor": "who-should-not-use"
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
            "text": "O BankMCP é um servidor MCP gratuito e auto-hospedado que dá a um assistente de IA acesso de leitura às suas contas."
          },
          {
            "type": "plain-terms",
            "text": "Você roda um programa pequeno, autoriza o acesso no banco e pergunta ao assistente sobre saldos e pagamentos."
          }
        ],
        "items": [
          "Manutenção: a versão 0.1.17 saiu em 29 de dezembro de 2026.",
          "Cobertura: cerca de 2.700 conexões bancárias em 29 países europeus via Enable Banking ([lista](https://bankmcp.dk/banks/)). Bancos brasileiros não entram nessa cobertura europeia.",
          "Instalação: um comando npx, um pacote para Claude Desktop ou um contêiner.",
          "Autoria: a licença cita Nils Smed; não há empresa nem país informados."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "O PromptQuorum não instalou, executou nem mediu o BankMCP, e não conectou nenhuma conta. Os números de desempenho são do autor."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o BankMCP",
        "content": "**Você vai dar a um software acesso aos seus dados financeiros; veja primeiro o caminho deles.**",
        "items": [
          "Um terceiro no caminho: saldos e transações passam pela Enable Banking a cada consulta. Segundo o autor, a Enable Banking não os armazena nem vê sua senha do banco.",
          "Só contas próprias: o caminho gratuito usa o modo restrito da Enable Banking, que o [README](https://github.com/noskillish/bankmcp#going-live-with-your-own-accounts) descreve como permitido para uso individual não comercial. Leia os [termos](https://enablebanking.com/terms-of-service/) da Enable Banking.",
          "O assistente vê o que consulta: com um assistente em nuvem como Claude ou ChatGPT, os valores passam a fazer parte da conversa.",
          "Configuração e autenticação em dois fatores: após [um relato de usuário](https://github.com/noskillish/bankmcp/issues/29), a versão 0.1.17 avisa quando o registro automático na Enable Banking para, por exemplo por causa da autenticação em dois fatores, e indica o registro manual. O registro automático ainda não a suporta.",
          "Alternativa: [TaxHacker](/pt/power-local-llm/taxhacker-review), se você só quer organizar recibos e notas, sem conexão com banco."
        ]
      },
      "overview": {
        "id": "what-is-bankmcp",
        "title": "O que é o BankMCP?",
        "content": [
          "**O BankMCP é um servidor de usuário único que fala o Model Context Protocol (MCP), o padrão com que assistentes de IA chamam ferramentas externas.** Suas ferramentas listam contas, buscam saldos e transações, procuram um estabelecimento ou número de fatura e resumem entradas e saídas por mês.",
          "Num servidor, ele também pode vigiar regras, como saldo abaixo de um valor ou pagamento esperado que não chegou, no máximo quatro vezes ao dia por conta. Não há versão hospedada: cada usuário sobe a própria cópia."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**No seu computador, precisa de Node 24 ou mais novo e um comando, além de uma conta gratuita na Enable Banking.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Claude Code",
            "Como obter": "`claude mcp add bankmcp -- npx -y bankmcp`"
          },
          {
            "Opção": "Claude Desktop",
            "Como obter": "bankmcp.mcpb nas [versões do GitHub](https://github.com/noskillish/bankmcp/releases)"
          },
          {
            "Opção": "Servidor próprio",
            "Como obter": "Imagem de contêiner; veja o [repositório](https://github.com/noskillish/bankmcp)"
          },
          {
            "Opção": "Site",
            "Como obter": "[bankmcp.dk](https://bankmcp.dk)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[Página de segurança](https://bankmcp.dk/security/); sem política de privacidade do autor"
          },
          {
            "Opção": "Versão",
            "Como obter": "0.1.17 ([versões](https://github.com/noskillish/bankmcp/releases))"
          },
          {
            "Opção": "Última atualização",
            "Como obter": "29 de dezembro de 2026"
          }
        ],
        "note": "O README estima uns dez minutos de configuração. No modo local, a página usa localhost com certificado próprio, e o navegador avisa uma vez."
      },
      "setup": {
        "id": "setup",
        "title": "Configurar o BankMCP",
        "content": [
          "**Passos do README; é preciso uma conta gratuita na Enable Banking e cerca de dez minutos, segundo o desenvolvedor.**"
        ],
        "numberedItems": [
          {
            "title": "Adicione o servidor",
            "whyItMatters": "No Claude Code rode `claude mcp add bankmcp -- npx -y bankmcp`; o Claude Desktop abre o pacote bankmcp.mcpb."
          },
          {
            "title": "Registre na Enable Banking",
            "whyItMatters": "Pergunte ao assistente sobre seu banco, abra a página localhost indicada e registre um aplicativo de produção."
          },
          {
            "title": "Ative e conecte",
            "whyItMatters": "Ative o aplicativo vinculando suas próprias contas, diga “connect my bank” e entre no banco."
          },
          {
            "title": "Renove o consentimento",
            "whyItMatters": "Os consentimentos duram até 180 dias."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "Requisitos de hardware",
        "content": [
          "**O servidor exige Node 24 ou superior; as exigências reais vêm de um modelo local.**"
        ],
        "items": [
          "A imagem de contêiner publicada cobre linux/amd64 e linux/arm64.",
          "No teste do desenvolvedor, qwen3:8b num MacBook Air de 24 GB levou dez minutos por resposta.",
          "Segundo ele, fica útil com um modelo da classe 30B numa máquina com GPU de verdade."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Modelos locais com Ollama",
        "content": [
          "**Antes de confiar num modelo local pequeno, conheça o resultado do próprio autor.** Segundo o [README](https://github.com/noskillish/bankmcp#local-models-experimental), um teste num MacBook Air de 24 GB deu saldos corretos por conta, um total errado e dez minutos por resposta."
        ],
        "items": [
          "O script incluído usa qwen3:8b por padrão e roda a partir de uma cópia do repositório com npm run chat.",
          "O autor escreve que um modelo 8B ainda não é confiável com dinheiro e que fica útil com um da classe 30B numa máquina com GPU de verdade. Não verificamos nenhuma das duas afirmações.",
          "LM Studio, Goose e Jan são citados como outros clientes MCP com chamada de ferramentas que podem apontar para o servidor.",
          "Confira qualquer total do modelo com os números do seu banco."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "Exemplos de uso",
        "content": [
          "**Perguntas de exemplo do README.**"
        ],
        "items": [
          "“A fatura da Acme foi paga?”",
          "“Quanto gastamos no mercado em agosto?”",
          "“Avise quando o saldo cair abaixo de 5.000.”"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "content": [
          "**Do README.**"
        ],
        "items": [
          "Deixar um servidor novo inacabado: até concluir a configuração não há senha.",
          "Usar um cliente de outro domínio sem incluí-lo em ALLOWED_REDIRECT_HOSTS.",
          "Rodar atrás de um proxy na mesma máquina sem BIND_HOST=127.0.0.1.",
          "Confiar no total de um modelo local pequeno sem conferir no banco."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e segurança",
        "content": [
          "**O caminho é assistente, seu servidor BankMCP, Enable Banking e seu banco.** A [página de segurança](https://bankmcp.dk/security/) diz que o servidor não grava saldos nem transações e não envia nada aos autores. Ele guarda consentimentos, ids de conta, alertas e tokens em um arquivo.",
          "Num servidor hospedado, quem tiver a senha de administrador lê suas contas; use uma longa e coloque HTTPS na frente. As [notas de segurança](https://github.com/noskillish/bankmcp#security-notes) também avisam que as descrições das transações são escritas por terceiros e podem induzir o assistente ao erro. Os consentimentos duram até 180 dias."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "O que não conseguimos verificar",
        "items": [
          "**Segurança.** Não auditamos o código; uma issue fechada no GitHub cita uma revisão externa que não conferimos.",
          "**Tratamento na Enable Banking.** Que nada é armazenado é afirmação do autor.",
          "**Seu banco.** Se uma conta específica conecta depende da Enable Banking."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[TaxHacker](/pt/power-local-llm/taxhacker-review)",
            "Plataformas": "Self-hosted, web",
            "Preço / licença": "Freemium / MIT",
            "Principal diferença": "Lê recibos e notas; sem dados bancários"
          },
          {
            "App": "[LocalMCP](/pt/power-local-llm/localmcp-review)",
            "Plataformas": "Mac",
            "Preço / licença": "Pago / código fechado",
            "Principal diferença": "Acesso MCP a e-mail, agenda e notas"
          },
          {
            "App": "[Browser MCP](/pt/power-local-llm/browser-mcp-review)",
            "Plataformas": "Mac, Windows, Linux",
            "Preço / licença": "Grátis / Apache-2.0",
            "Principal diferença": "Controle geral do navegador para apps de IA"
          }
        ],
        "note": "Nenhum é um conector bancário equivalente."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O BankMCP movimenta dinheiro?",
            "a": "Não. Ele usa apenas acesso a informações de conta e não tem ferramentas de pagamento."
          },
          {
            "q": "O BankMCP é um banco ou consultor financeiro?",
            "a": "Não. O projeto se define como software, não serviço, e não dá consultoria financeira."
          },
          {
            "q": "Com quais clientes de IA funciona?",
            "a": "Segundo o autor, com qualquer um compatível com MCP, como ChatGPT, Mistral e Cursor; num servidor hospedado, o domínio de outros clientes deve entrar na lista permitida."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O BankMCP é uma ferramenta aberta e focada para quem já usa um cliente MCP e tem conta em banco europeu coberto pela Enable Banking. É uma versão 0.1 recente. Com modelo local, trate como experimento, e evite se nenhum terceiro pode ficar entre você e seus dados bancários."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do BankMCP](https://bankmcp.dk), [página de segurança](https://bankmcp.dk/security/) e [lista de bancos](https://bankmcp.dk/banks/), lidos em 25 de dezembro de 2026.",
          "[Repositório no GitHub e README](https://github.com/noskillish/bankmcp), com a licença.",
          "[Versões](https://github.com/noskillish/bankmcp/releases) e [issue 29](https://github.com/noskillish/bankmcp/issues/29)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do TaxHacker](/pt/power-local-llm/taxhacker-review), contabilidade de recibos self-hosted.",
          "[Análise do LocalMCP](/pt/power-local-llm/localmcp-review), servidor MCP local para dados do Mac.",
          "[Análise do Browser MCP](/pt/power-local-llm/browser-mcp-review), controle do navegador via MCP.",
          "[Diretório de software para LLM local](/pt/directory), o catálogo completo de ferramentas de IA local."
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
    "title": "مراجعة BankMCP: قراءة حساباتك فقط لـ Ollama أو Claude",
    "seoTitle": "مراجعة BankMCP: قراءة حساباتك فقط لـ Ollama أو Claude",
    "intro": "BankMCP خادم MCP مفتوح المصدر للقراءة فقط يتيح لمساعد ذكاء اصطناعي الاستعلام عن حساباتك المصرفية الأوروبية. تشغّله على حاسوبك أو على خادمك.",
    "metaDescription": "مراجعة BankMCP: وصول مصرفي للقراءة فقط، مجاني ومستضاف ذاتيًا، لـ Claude أو Ollama. الإعداد وتنبيهات الرصيد ومسار البيانات.",
    "twitterDescription": "مراجعة BankMCP: وصول مصرفي مستضاف ذاتيًا للقراءة فقط لـ Claude وOllama وغيرهما من عملاء MCP.",
    "audience": "أصحاب الحسابات في مصارف أوروبية الذين يريدون سؤال مساعد ذكاء اصطناعي عنها ويحتاجون إلى معرفة وجهة البيانات.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة BankMCP",
    "targetKeywords": [
      "مراجعة BankMCP",
      "BankMCP Ollama",
      "خادم MCP مصرفي",
      "MCP حساب بنكي",
      "مساعد ذكاء للحساب البنكي محليًا",
      "Enable Banking MCP",
      "BankMCP نموذج محلي"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "MacBook Air"
    ],
    "leadAnswerBlock": "**يتيح BankMCP لـ Claude أو Ollama أو أي عميل MCP آخر قراءة حساباتك المصرفية عبر خادم تشغّله بنفسك، دون أي وظائف دفع.** ويقول المطوّر إنه لا يخزّن الأرصدة ولا المعاملات ولا يرسل قياسًا عن بُعد. تمرّ البيانات المصرفية عبر Enable Banking، ويصف المطوّر الاستخدام المحلي مع Ollama بأنه تجريبي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل BankMCP مع نموذج محلي؟",
        "answer": "نعم، كخيار تجريبي: يمنح BankMCP نموذج Ollama محليًا وصولًا للقراءة فقط إلى حساباتك المصرفية دون أدوات دفع. يتضمن المستودع برنامج دردشة يربط نموذج Ollama بالأدوات نفسها، ويمكن لعملاء MCP آخرين يدعمون استدعاء الأدوات الاتصال بالخادم. ويظل الاتصال المصرفي عبر Enable Banking.",
        "bullets": [
          "لا توجد أدوات دفع، ويقول المشروع إن أدواته للقراءة فقط.",
          "يعمل مع عملاء MCP، ويذكر المطوّر أنه اختبره مع Claude وOllama.",
          "مجاني بترخيص MIT، ولا تدفع إلا تكلفة الاستضافة التي تختارها."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت BankMCP",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هو BankMCP؟",
        "anchor": "what-is-bankmcp"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد BankMCP",
        "anchor": "setup"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware"
      },
      {
        "label": "النماذج المحلية مع Ollama",
        "anchor": "local-models"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "مسار البيانات والأمان",
        "anchor": "privacy"
      },
      {
        "label": "ما لم نتمكن من التحقق منه",
        "anchor": "who-should-not-use"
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
            "text": "BankMCP خادم MCP مجاني ذاتي الاستضافة يمنح مساعد الذكاء الاصطناعي وصول قراءة إلى حساباتك."
          },
          {
            "type": "plain-terms",
            "text": "تشغّل برنامجًا صغيرًا وتوافق على الوصول لدى مصرفك ثم تسأل المساعد عن الأرصدة والمدفوعات."
          }
        ],
        "items": [
          "الصيانة: صدر الإصدار 0.1.17 في 29 ديسمبر 2026.",
          "التغطية: نحو 2,700 اتصال مصرفي في 29 دولة أوروبية عبر Enable Banking ([القائمة](https://bankmcp.dk/banks/)).",
          "التثبيت: أمر npx واحد، أو حزمة لـ Claude Desktop، أو حاوية.",
          "صاحب المشروع: يذكر الترخيص Nils Smed، ولم تُذكر شركة أو دولة."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يقم PromptQuorum بتثبيت BankMCP أو تشغيله أو قياسه، ولم يربط أي حساب. أرقام الأداء من المطوّر."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت BankMCP",
        "content": "**أنت تمنح برنامجًا وصولًا إلى بياناتك المالية، فاطّلع أولًا على مسارها.**",
        "items": [
          "طرف ثالث في المسار: تمر الأرصدة والمعاملات عبر Enable Banking مع كل طلب. ويقول المطوّر إن Enable Banking لا يخزنها ولا يرى كلمة مرور مصرفك.",
          "حساباتك فقط: يستخدم المسار المجاني الوضع المقيّد في Enable Banking، ويصفه [README](https://github.com/noskillish/bankmcp#going-live-with-your-own-accounts) بأنه مسموح للاستخدام الفردي غير التجاري. اقرأ [شروط](https://enablebanking.com/terms-of-service/) Enable Banking.",
          "المساعد يرى ما يطلبه: مع مساعد سحابي مثل Claude أو ChatGPT تصبح الأرقام جزءًا من المحادثة.",
          "الإعداد والمصادقة الثنائية: بعد [بلاغ من مستخدم](https://github.com/noskillish/bankmcp/issues/29) صار الإصدار 0.1.17 يوضّح متى يتوقف التسجيل التلقائي لدى Enable Banking، بسبب المصادقة الثنائية مثلًا، ويحيل إلى التسجيل اليدوي. ولا يزال التسجيل التلقائي لا يدعمها.",
          "بديل: [TaxHacker](/ar/power-local-llm/taxhacker-review) إن كنت تريد فقط حفظ الإيصالات والفواتير دون اتصال مصرفي."
        ]
      },
      "overview": {
        "id": "what-is-bankmcp",
        "title": "ما هو BankMCP؟",
        "content": [
          "**BankMCP خادم لمستخدم واحد يعتمد Model Context Protocol (MCP)، وهو المعيار الذي تستدعي به مساعدات الذكاء الاصطناعي أدوات خارجية.** تعرض أدواته الحسابات وتجلب الأرصدة والمعاملات وتبحث عن تاجر أو رقم فاتورة وتلخّص الوارد والصادر شهريًا.",
          "ويمكنه على خادم مراقبة قواعد، مثل انخفاض الرصيد عن مبلغ أو عدم وصول دفعة متوقعة، بحد أقصى أربع مرات يوميًا لكل حساب. لا توجد نسخة مستضافة، فكل مستخدم ينشر نسخته."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**على حاسوبك يحتاج إلى Node 24 أو أحدث وأمر واحد، إضافة إلى حساب مجاني في Enable Banking.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "Claude Code",
            "طريقة الحصول": "`claude mcp add bankmcp -- npx -y bankmcp`"
          },
          {
            "الخيار": "Claude Desktop",
            "طريقة الحصول": "ملف bankmcp.mcpb من [إصدارات GitHub](https://github.com/noskillish/bankmcp/releases)"
          },
          {
            "الخيار": "خادمك الخاص",
            "طريقة الحصول": "صورة حاوية، انظر [المستودع](https://github.com/noskillish/bankmcp)"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[bankmcp.dk](https://bankmcp.dk)"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "[صفحة الأمان](https://bankmcp.dk/security/)، ولا توجد سياسة خصوصية للمطوّر"
          },
          {
            "الخيار": "الإصدار",
            "طريقة الحصول": "0.1.17 ([الإصدارات](https://github.com/noskillish/bankmcp/releases))"
          },
          {
            "الخيار": "آخر تحديث",
            "طريقة الحصول": "29 ديسمبر 2026"
          }
        ],
        "note": "يقدّر README زمن الإعداد بنحو عشر دقائق. وفي الوضع المحلي تعمل صفحة الإعداد على localhost بشهادة ذاتية، فيحذّرك المتصفح مرة."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد BankMCP",
        "content": [
          "**الخطوات من ملف README؛ تحتاج إلى حساب مجاني لدى Enable Banking ونحو عشر دقائق بتقدير المطوّر.**"
        ],
        "numberedItems": [
          {
            "title": "أضف الخادم",
            "whyItMatters": "في Claude Code نفّذ `claude mcp add bankmcp -- npx -y bankmcp`؛ ويمكن لـ Claude Desktop فتح حزمة bankmcp.mcpb."
          },
          {
            "title": "سجّل لدى Enable Banking",
            "whyItMatters": "اسأل المساعد عن مصرفك، وافتح صفحة localhost التي يعطيها وسجّل تطبيقًا للإنتاج."
          },
          {
            "title": "فعّل واربط",
            "whyItMatters": "فعّل التطبيق بربط حساباتك، ثم قل «connect my bank» وسجّل الدخول في مصرفك."
          },
          {
            "title": "جدّد الموافقة",
            "whyItMatters": "تسري الموافقات حتى 180 يومًا."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "متطلبات العتاد",
        "content": [
          "**يحتاج الخادم إلى Node 24 أو أحدث؛ أما المتطلبات الفعلية فيحدّدها النموذج المحلي.**"
        ],
        "items": [
          "صورة الحاوية المنشورة تدعم linux/amd64 وlinux/arm64.",
          "في اختبار المطوّر استغرق qwen3:8b على MacBook Air بذاكرة 24 غيغابايت عشر دقائق للإجابة.",
          "ويقول المطوّر إنه يصبح مفيدًا بنموذج من فئة 30B على جهاز بمعالج رسومي حقيقي."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "النماذج المحلية مع Ollama",
        "content": [
          "**قبل أن تعتمد على نموذج محلي صغير، اطّلع على نتيجة المطوّر نفسه.** وفق [README](https://github.com/noskillish/bankmcp#local-models-experimental) أعطى اختبار على MacBook Air بذاكرة 24 GB أرصدة صحيحة لكل حساب ومجموعًا خاطئًا وعشر دقائق للإجابة."
        ],
        "items": [
          "يستخدم البرنامج المرفق qwen3:8b افتراضيًا، ويُشغّل من نسخة من المستودع بالأمر npm run chat.",
          "يكتب المطوّر أن نموذج 8B لا يُعتمد عليه بعد في المال، وأن الفائدة تظهر مع نموذج من فئة 30B على جهاز ببطاقة رسومية حقيقية. ولم نتحقق من أي من القولين.",
          "ويذكر LM Studio وGoose وJan عملاء MCP آخرين يدعمون استدعاء الأدوات ويمكنهم الاتصال بالخادم.",
          "قارن أي مجموع يقدمه النموذج بأرقام مصرفك."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "أمثلة استخدام",
        "content": [
          "**أسئلة نموذجية من README.**"
        ],
        "items": [
          "«هل دُفعت فاتورة Acme؟»",
          "«كم أنفقنا على البقالة في أغسطس؟»",
          "«أخبرني عندما ينخفض رصيدي عن 5,000.»"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "content": [
          "**من README.**"
        ],
        "items": [
          "ترك خادم جديد دون إكمال الإعداد: لا توجد كلمة مرور قبل إكماله، فأنهِه فورًا.",
          "استخدام عميل من نطاق آخر دون إضافته إلى ALLOWED_REDIRECT_HOSTS.",
          "التشغيل خلف وكيل على الجهاز نفسه دون BIND_HOST=127.0.0.1.",
          "الثقة بمجموع يقدّمه نموذج محلي صغير دون التحقق من المصرف."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "مسار البيانات والأمان",
        "content": [
          "**المسار: المساعد ثم خادم BankMCP لديك ثم Enable Banking ثم مصرفك.** تقول [صفحة الأمان](https://bankmcp.dk/security/) إن الخادم لا يحفظ الأرصدة أو المعاملات ولا يرسل شيئًا إلى المطوّرين. ويحتفظ بالموافقات ومعرّفات الحسابات وقواعد المراقبة ورموز الدخول في ملف واحد.",
          "في خادم مستضاف يستطيع من يملك كلمة مرور المدير قراءة حساباتك، فاختر كلمة طويلة وضع HTTPS أمام الخادم. وتحذّر [ملاحظات الأمان](https://github.com/noskillish/bankmcp#security-notes) أيضًا من أن أوصاف المعاملات يكتبها آخرون وقد تضلل المساعد. وتدوم الموافقات المصرفية حتى 180 يومًا."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "ما لم نتمكن من التحقق منه",
        "items": [
          "**الأمان.** لم ندقق الشيفرة، وتذكر مشكلة مغلقة على GitHub مراجعة خارجية لم نتحقق منها.",
          "**معالجة البيانات لدى Enable Banking.** عدم التخزين قولٌ للمطوّر.",
          "**مصرفك.** إمكان ربط حساب بعينه يتوقف على Enable Banking."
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
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[TaxHacker](/ar/power-local-llm/taxhacker-review)",
            "المنصات": "ذاتي الاستضافة، ويب",
            "السعر / الترخيص": "مجاني جزئيًا / MIT",
            "الفرق الأساسي": "يقرأ الإيصالات والفواتير دون بيانات مصرفية"
          },
          {
            "التطبيق": "[LocalMCP](/ar/power-local-llm/localmcp-review)",
            "المنصات": "Mac",
            "السعر / الترخيص": "مدفوع / مغلق المصدر",
            "الفرق الأساسي": "وصول MCP إلى البريد والتقويم والملاحظات"
          },
          {
            "التطبيق": "[Browser MCP](/ar/power-local-llm/browser-mcp-review)",
            "المنصات": "Mac وWindows وLinux",
            "السعر / الترخيص": "مجاني / Apache-2.0",
            "الفرق الأساسي": "تحكم عام بالمتصفح لتطبيقات الذكاء"
          }
        ],
        "note": "لا يعدّ أي منها موصّلًا مصرفيًا مماثلًا."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يستطيع BankMCP تحويل الأموال؟",
            "a": "لا. يستخدم الوصول إلى معلومات الحساب فقط ولا يملك أدوات دفع."
          },
          {
            "q": "هل BankMCP مصرف أو مستشار مالي؟",
            "a": "لا. يصف المشروع نفسه بأنه برنامج لا خدمة، ولا يقدّم نصائح مالية."
          },
          {
            "q": "ما عملاء الذكاء الاصطناعي المتوافقون معه؟",
            "a": "وفق المطوّر أي عميل يدعم MCP، ومنها ChatGPT وMistral وCursor، وفي الخادم المستضاف يجب إضافة نطاق العملاء الآخرين إلى قائمة المسموح."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "BankMCP أداة مفتوحة محددة الغرض لمن يستخدم عميل MCP ويملك حسابًا في مصرف أوروبي يغطيه Enable Banking. وهو إصدار 0.1 حديث. تعامل معه مع النموذج المحلي على أنه تجربة، وتجنبه إن كان لا يجوز أن يقف طرف ثالث بينك وبين بياناتك المصرفية."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع BankMCP](https://bankmcp.dk) و[صفحة الأمان](https://bankmcp.dk/security/) و[قائمة المصارف](https://bankmcp.dk/banks/)، قُرئت في 25 ديسمبر 2026.",
          "[مستودع GitHub وملف README](https://github.com/noskillish/bankmcp)، ومنه الترخيص.",
          "[الإصدارات](https://github.com/noskillish/bankmcp/releases) و[المشكلة 29](https://github.com/noskillish/bankmcp/issues/29)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة TaxHacker](/ar/power-local-llm/taxhacker-review)، محاسبة إيصالات ذاتية الاستضافة.",
          "[مراجعة LocalMCP](/ar/power-local-llm/localmcp-review)، خادم MCP محلي لبيانات Mac.",
          "[مراجعة Browser MCP](/ar/power-local-llm/browser-mcp-review)، التحكم بالمتصفح عبر MCP.",
          "[دليل برمجيات LLM المحلية](/ar/directory)، الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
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
    "title": "BankMCP 评测：Ollama、Claude 只读查账",
    "seoTitle": "BankMCP 评测：Ollama、Claude 只读查账",
    "intro": "BankMCP 是一款开源、只读的 MCP 服务器，让 AI 助手查询你自己的欧洲银行账户。它运行在你的电脑或服务器上。",
    "metaDescription": "BankMCP 评测：免费、自托管、只读的银行访问工具，支持 Claude 和 Ollama。附设置步骤、余额提醒、数据流转路径与使用限制说明。",
    "twitterDescription": "BankMCP 评测：面向 Claude、Ollama 等 MCP 客户端的自托管只读银行访问。设置与数据路径。",
    "audience": "持有欧洲银行账户、想让 AI 助手回答账户问题并需要了解数据去向的人。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "BankMCP 评测",
    "targetKeywords": [
      "bankmcp 评测",
      "bankmcp ollama",
      "银行 mcp 服务器",
      "mcp 银行账户",
      "本地 ai 记账",
      "enable banking mcp",
      "bankmcp 本地模型"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "MacBook Air"
    ],
    "leadAnswerBlock": "**BankMCP 通过你自己运行的服务器，让 Claude、Ollama 或其他 MCP 客户端读取你的银行账户，不提供任何支付功能。**开发者称它不保存余额和交易记录，也不发送遥测。银行数据经由 Enable Banking 传输，开发者将 Ollama 本地使用标为实验性功能。",
    "quickAnswerTop": {
      "zh": {
        "question": "BankMCP 能用本地模型吗？",
        "answer": "可以，但属于实验功能：BankMCP 让本地 Ollama 模型以只读方式访问你的银行账户，不含支付功能。仓库提供一个聊天脚本，把 Ollama 模型接到同一套工具上，其他支持工具调用的 MCP 客户端也能连接服务器。银行连接仍然经过 Enable Banking。",
        "bullets": [
          "没有付款功能：项目称其工具只能读取。",
          "适用于 MCP 客户端；开发者称用 Claude 和 Ollama 测试过。",
          "MIT 许可证免费；只需承担你自选的托管费用。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 BankMCP 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "BankMCP 是什么？",
        "anchor": "what-is-bankmcp"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "设置 BankMCP",
        "anchor": "setup"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware"
      },
      {
        "label": "用 Ollama 运行本地模型",
        "anchor": "local-models"
      },
      {
        "label": "使用示例",
        "anchor": "usage"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "数据流向与安全",
        "anchor": "privacy"
      },
      {
        "label": "我们未能核实的内容",
        "anchor": "who-should-not-use"
      },
      {
        "label": "同类与替代产品",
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
            "text": "BankMCP 是免费的自托管 MCP 服务器，让 AI 助手只读访问你的银行账户。"
          },
          {
            "type": "plain-terms",
            "text": "运行一个小程序，在银行处授权，然后向助手询问余额和付款。"
          }
        ],
        "items": [
          "维护情况：0.1.17 版于 2026年12月29日发布。",
          "覆盖范围：经 Enable Banking 接入欧洲 29 国约 2,700 个银行连接（[列表](https://bankmcp.dk/banks/)）。中国内地银行不在此欧洲覆盖范围内。",
          "安装：一条 npx 命令、Claude Desktop 扩展包或容器。",
          "作者：许可证署名 Nils Smed，未说明公司或国家。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum 没有安装、运行或测量过 BankMCP，也没有连接任何账户。性能数字来自开发者。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 BankMCP 之前",
        "content": "**这是让软件访问你的财务数据，请先看清数据路径。**",
        "items": [
          "路径中有第三方：每次查询，余额和交易都经过 Enable Banking。开发者称 Enable Banking 不保存这些数据，也看不到你的银行密码。",
          "仅限自己的账户：免费方式使用 Enable Banking 的受限模式，[README](https://github.com/noskillish/bankmcp#going-live-with-your-own-accounts) 称其允许个人非商业使用。请阅读 Enable Banking 的[条款](https://enablebanking.com/terms-of-service/)。",
          "助手会看到它查询的内容：使用 Claude 或 ChatGPT 等云端助手时，金额会进入该对话。",
          "设置与双重验证：在收到[用户反馈](https://github.com/noskillish/bankmcp/issues/29)后，0.1.17 版会在 Enable Banking 自动注册中断时（例如因双重验证）给出说明，并指引手动注册。自动注册仍不支持双重验证。",
          "替代方案：若只需整理收据和发票、不连接银行，可看 [TaxHacker](/zh/power-local-llm/taxhacker-review)。"
        ]
      },
      "overview": {
        "id": "what-is-bankmcp",
        "title": "BankMCP 是什么？",
        "content": [
          "**BankMCP 是一个单用户服务器，使用 Model Context Protocol（MCP），即 AI 助手调用外部工具的标准。** 它的工具可列出账户、获取余额和交易、查找商户或发票号，并按月汇总收支。",
          "在服务器上它还能执行监控规则，例如余额低于某值或预期款项未到账时通知，每个账户每天最多四次。没有托管版本，每位用户部署自己的副本。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**在自己电脑上需要 Node 24 或更新版本和一条命令，另需免费的 Enable Banking 账户。**"
        ],
        "columns": [
          "方式",
          "获取途径"
        ],
        "rows": [
          {
            "方式": "Claude Code",
            "获取途径": "`claude mcp add bankmcp -- npx -y bankmcp`"
          },
          {
            "方式": "Claude Desktop",
            "获取途径": "[GitHub 发布页](https://github.com/noskillish/bankmcp/releases)中的 bankmcp.mcpb"
          },
          {
            "方式": "自己的服务器",
            "获取途径": "容器镜像，见[代码仓库](https://github.com/noskillish/bankmcp)"
          },
          {
            "方式": "官网",
            "获取途径": "[bankmcp.dk](https://bankmcp.dk)"
          },
          {
            "方式": "隐私与安全",
            "获取途径": "[安全页面](https://bankmcp.dk/security/)；未找到作者的隐私政策页"
          },
          {
            "方式": "版本",
            "获取途径": "0.1.17（[发布页](https://github.com/noskillish/bankmcp/releases)）"
          },
          {
            "方式": "最近更新",
            "获取途径": "2026年12月29日"
          }
        ],
        "note": "README 估计配置约需十分钟。本地模式的配置页使用 localhost 自签证书，浏览器会提示一次。"
      },
      "setup": {
        "id": "setup",
        "title": "设置 BankMCP",
        "content": [
          "**步骤来自 README；需要免费的 Enable Banking 账户，开发者称约需十分钟。**"
        ],
        "numberedItems": [
          {
            "title": "添加服务器",
            "whyItMatters": "在 Claude Code 中运行 `claude mcp add bankmcp -- npx -y bankmcp`；Claude Desktop 可打开 bankmcp.mcpb 安装包。"
          },
          {
            "title": "在 Enable Banking 注册",
            "whyItMatters": "向助手询问你的银行，打开它给出的 localhost 页面，注册一个生产环境应用。"
          },
          {
            "title": "激活并连接",
            "whyItMatters": "关联自己的账户以激活应用，然后说“connect my bank”并登录银行。"
          },
          {
            "title": "续期授权",
            "whyItMatters": "授权最长有效 180 天。"
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "硬件要求",
        "content": [
          "**服务器需要 Node 24 或更高版本；实际硬件需求取决于本地模型。**"
        ],
        "items": [
          "发布的容器镜像支持 linux/amd64 和 linux/arm64。",
          "开发者测试中，24GB 的 MacBook Air 运行 qwen3:8b，每次回答需十分钟。",
          "开发者称，在配有独立 GPU 的机器上用 30B 级模型才开始实用。"
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "用 Ollama 运行本地模型",
        "content": [
          "**在依赖小型本地模型之前，应先了解开发者自己的结果。** 据 [README](https://github.com/noskillish/bankmcp#local-models-experimental)，在 24GB 的 MacBook Air 上测试，各账户余额正确，总额错误，每次回答需十分钟。"
        ],
        "items": [
          "附带脚本默认使用 qwen3:8b，需在仓库副本中用 npm run chat 运行。",
          "开发者写道，8B 模型在金钱问题上尚不可靠，要在配有独立 GPU 的机器上用 30B 级模型才实用。这两点我们都未核实。",
          "LM Studio、Goose 和 Jan 被列为其他支持工具调用、可直接连接服务器的 MCP 客户端。",
          "模型给出的任何总额都应与银行数字核对。"
        ]
      },
      "usage": {
        "id": "usage",
        "title": "使用示例",
        "content": [
          "**README 中的示例问题。**"
        ],
        "items": [
          "“Acme 的发票付款了吗？”",
          "“八月份我们在食品上花了多少钱？”",
          "“余额低于 5,000 时提醒我。”"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "content": [
          "**来自 README。**"
        ],
        "items": [
          "新服务器设置到一半就搁置：完成前没有密码，应立即完成。",
          "使用其他域名的客户端却未加入 ALLOWED_REDIRECT_HOSTS。",
          "在同一台机器的代理后运行却未设置 BIND_HOST=127.0.0.1。",
          "不向银行核对就相信小型本地模型给出的总额。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与安全",
        "content": [
          "**路径是：助手、你的 BankMCP 服务器、Enable Banking、你的银行。** [安全页面](https://bankmcp.dk/security/)称服务器不保存余额或交易，也不向作者发送任何内容。授权、账户 ID、监控规则和登录令牌存于一个文件。",
          "在托管服务器上，任何知道管理员密码的人都能读取账户，请使用长密码并在前面加 HTTPS。[安全说明](https://github.com/noskillish/bankmcp#security-notes)还提醒，交易摘要由他人撰写，可能误导助手。银行授权最长 180 天。"
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "我们未能核实的内容",
        "items": [
          "**安全性。** 我们没有审计代码；一个已关闭的 GitHub 议题提到外部审查，我们未核对。",
          "**Enable Banking 的数据处理。** 不保存数据是开发者的说法。",
          "**你的银行。** 某个账户能否连接取决于 Enable Banking。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类与替代产品",
        "columns": [
          "应用",
          "平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[TaxHacker](/zh/power-local-llm/taxhacker-review)",
            "平台": "自托管、网页",
            "价格／许可证": "免费增值／MIT",
            "主要区别": "读取收据与发票，无银行数据"
          },
          {
            "应用": "[LocalMCP](/zh/power-local-llm/localmcp-review)",
            "平台": "Mac",
            "价格／许可证": "付费／闭源",
            "主要区别": "通过 MCP 访问邮件、日历和备忘录"
          },
          {
            "应用": "[Browser MCP](/zh/power-local-llm/browser-mcp-review)",
            "平台": "Mac、Windows、Linux",
            "价格／许可证": "免费／Apache-2.0",
            "主要区别": "面向 AI 应用的通用浏览器控制"
          }
        ],
        "note": "它们都不是同类的银行连接器。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "BankMCP 能转账吗？",
            "a": "不能。它只使用账户信息访问权限，没有付款工具。"
          },
          {
            "q": "BankMCP 是银行或理财顾问吗？",
            "a": "不是。项目称自己是软件而非服务，不提供理财建议。"
          },
          {
            "q": "支持哪些 AI 客户端？",
            "a": "开发者称任何支持 MCP 的客户端均可，包括 ChatGPT、Mistral 和 Cursor；托管服务器上其他客户端的域名需加入允许列表。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "BankMCP 是一个用途明确的开源工具，适合已经在用 MCP 客户端、且账户所在欧洲银行受 Enable Banking 支持的人。它仍是较新的 0.1 版本。搭配本地模型请当作试验；若不允许任何第三方介入你与银行数据之间，就不要使用。"
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[BankMCP 官网](https://bankmcp.dk)、[安全页面](https://bankmcp.dk/security/)与[银行列表](https://bankmcp.dk/banks/)，阅读于 2026年12月25日。",
          "[GitHub 仓库与 README](https://github.com/noskillish/bankmcp)，含许可证。",
          "[发布页](https://github.com/noskillish/bankmcp/releases)与[议题 29](https://github.com/noskillish/bankmcp/issues/29)。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[TaxHacker 评测](/zh/power-local-llm/taxhacker-review)：自托管收据记账。",
          "[LocalMCP 评测](/zh/power-local-llm/localmcp-review)：面向 Mac 数据的本地 MCP 服务器。",
          "[Browser MCP 评测](/zh/power-local-llm/browser-mcp-review)：通过 MCP 控制浏览器。",
          "[本地 LLM 软件目录](/zh/directory)：本地 AI 工具完整清单。"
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
    "title": "BankMCP 리뷰: Ollama·Claude에 계좌를 읽기 전용으로",
    "seoTitle": "BankMCP 리뷰: Ollama·Claude에 계좌를 읽기 전용으로",
    "intro": "BankMCP는 AI 어시스턴트가 본인의 유럽 은행 계좌를 조회할 수 있게 하는 오픈 소스 읽기 전용 MCP 서버입니다. 자신의 컴퓨터나 서버에서 실행합니다.",
    "metaDescription": "BankMCP 리뷰: Claude·Ollama용 무료 자체 호스팅 읽기 전용 은행 연결. 설정 단계, 잔액 알림, 데이터 경로와 한계.",
    "twitterDescription": "BankMCP 리뷰: Claude, Ollama 등 MCP 클라이언트용 자체 호스팅 읽기 전용 은행 연결. 설정과 데이터 경로.",
    "audience": "유럽 은행 계좌를 AI 어시스턴트에게 묻고 싶고 데이터가 어디로 가는지 알아야 하는 사람.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "BankMCP 리뷰",
    "targetKeywords": [
      "bankmcp 리뷰",
      "bankmcp ollama",
      "은행 mcp 서버",
      "mcp 은행 계좌",
      "로컬 ai 가계부",
      "enable banking mcp",
      "bankmcp 로컬 모델"
    ],
    "current_models_mentioned": [
      "Qwen"
    ],
    "current_hardware_mentioned": [
      "MacBook Air"
    ],
    "leadAnswerBlock": "**BankMCP는 직접 운영하는 서버를 통해 Claude, Ollama 등 MCP 클라이언트가 은행 계좌를 읽게 해 주며, 결제 기능은 없습니다.** 개발자에 따르면 잔액과 거래를 저장하지 않고 원격 측정도 보내지 않습니다. 은행 데이터는 Enable Banking을 거치며, 개발자는 Ollama 로컬 사용을 실험적이라고 표시합니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "BankMCP를 로컬 모델로 쓸 수 있습니까?",
        "answer": "실험적 방식으로 가능합니다. BankMCP는 로컬 Ollama 모델에 은행 계좌 읽기 전용 접근을 제공하며 결제 기능은 없습니다. 저장소에는 Ollama 모델을 같은 도구에 연결하는 채팅 스크립트가 있고, 도구 호출을 지원하는 다른 MCP 클라이언트도 서버에 연결할 수 있습니다. 은행 연결은 여전히 Enable Banking을 거칩니다.",
        "bullets": [
          "결제 기능은 없으며, 프로젝트에 따르면 도구는 읽기만 합니다.",
          "MCP 클라이언트에서 쓰며, 개발자는 Claude와 Ollama로 시험했다고 밝힙니다.",
          "MIT 라이선스로 무료이며 선택한 호스팅 비용만 듭니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "BankMCP 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "BankMCP란 무엇입니까?",
        "anchor": "what-is-bankmcp"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "BankMCP 설정하기",
        "anchor": "setup"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware"
      },
      {
        "label": "Ollama 로컬 모델 사용",
        "anchor": "local-models"
      },
      {
        "label": "사용 예",
        "anchor": "usage"
      },
      {
        "label": "흔한 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터 흐름과 보안",
        "anchor": "privacy"
      },
      {
        "label": "확인하지 못한 사항",
        "anchor": "who-should-not-use"
      },
      {
        "label": "경쟁 제품과 대안",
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
            "text": "BankMCP는 AI 어시스턴트에게 은행 계좌 읽기 권한을 주는 무료 자체 호스팅 MCP 서버입니다."
          },
          {
            "type": "plain-terms",
            "text": "작은 프로그램을 실행하고 은행에서 접근을 승인한 뒤 어시스턴트에게 잔액과 결제를 물어봅니다."
          }
        ],
        "items": [
          "유지 관리: 0.1.17 버전이 2026년 12월 29일에 출시됐습니다.",
          "지원 범위: Enable Banking을 통한 유럽 29개국 약 2,700개 은행 연결([목록](https://bankmcp.dk/banks/)).",
          "설치: npx 명령 한 줄, Claude Desktop용 번들 또는 컨테이너.",
          "작성자: 라이선스에 Nils Smed가 적혀 있으며 회사나 국가는 명시되지 않았습니다.",
          "한국 사용자 참고: 지원 대상은 유럽 은행이며 국내 은행 계좌는 해당되지 않습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "PromptQuorum은 BankMCP를 설치, 실행, 측정하지 않았고 계좌도 연결하지 않았습니다. 성능 수치는 개발자의 것입니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "BankMCP 설치 전에",
        "content": "**금융 데이터 접근 권한을 주는 일이므로 데이터 경로부터 확인하십시오.**",
        "items": [
          "경로에 제3자가 있습니다. 조회할 때마다 잔액과 거래 내역이 Enable Banking을 거칩니다. 개발자는 Enable Banking이 저장하지 않으며 은행 비밀번호도 보지 않는다고 말합니다.",
          "본인 계좌만: 무료 방식은 Enable Banking의 제한 모드를 쓰며, [README](https://github.com/noskillish/bankmcp#going-live-with-your-own-accounts)는 개인의 비상업적 사용에 허용된다고 설명합니다. Enable Banking [약관](https://enablebanking.com/terms-of-service/)을 읽으십시오.",
          "어시스턴트는 조회한 내용을 받습니다. Claude나 ChatGPT 같은 클라우드 어시스턴트에서는 금액이 대화에 포함됩니다.",
          "설정과 2단계 인증: [사용자 보고](https://github.com/noskillish/bankmcp/issues/29) 이후 0.1.17 버전은 2단계 인증 등으로 Enable Banking 자동 등록이 멈추면 이를 알리고 수동 등록을 안내합니다. 자동 등록은 여전히 2단계 인증을 지원하지 않습니다.",
          "대안: 은행 연결 없이 영수증과 청구서만 정리한다면 [TaxHacker](/ko/power-local-llm/taxhacker-review)."
        ]
      },
      "overview": {
        "id": "what-is-bankmcp",
        "title": "BankMCP란 무엇입니까?",
        "content": [
          "**BankMCP는 AI 어시스턴트가 외부 도구를 호출하는 표준인 Model Context Protocol(MCP)을 지원하는 1인용 서버입니다.** 계좌 목록, 잔액과 거래 조회, 가맹점이나 청구 번호 검색, 월별 입출금 요약 도구를 제공합니다.",
          "서버에서는 잔액이 기준 아래로 떨어지거나 예정 입금이 없을 때 알리는 감시 규칙도 계좌당 하루 최대 네 번 실행합니다. 호스팅 버전은 없고 각자 자신의 사본을 배포합니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**자신의 컴퓨터에서는 Node 24 이상과 명령 한 줄, 그리고 무료 Enable Banking 계정이 필요합니다.**"
        ],
        "columns": [
          "방식",
          "얻는 방법"
        ],
        "rows": [
          {
            "방식": "Claude Code",
            "얻는 방법": "`claude mcp add bankmcp -- npx -y bankmcp`"
          },
          {
            "방식": "Claude Desktop",
            "얻는 방법": "[GitHub 릴리스](https://github.com/noskillish/bankmcp/releases)의 bankmcp.mcpb"
          },
          {
            "방식": "자체 서버",
            "얻는 방법": "컨테이너 이미지, [저장소](https://github.com/noskillish/bankmcp) 참조"
          },
          {
            "방식": "웹사이트",
            "얻는 방법": "[bankmcp.dk](https://bankmcp.dk)"
          },
          {
            "방식": "개인정보",
            "얻는 방법": "[보안 페이지](https://bankmcp.dk/security/), 작성자의 개인정보 방침은 찾지 못함"
          },
          {
            "방식": "버전",
            "얻는 방법": "0.1.17([릴리스](https://github.com/noskillish/bankmcp/releases))"
          },
          {
            "방식": "최근 업데이트",
            "얻는 방법": "2026년 12월 29일"
          }
        ],
        "note": "README는 설정에 약 10분이 걸린다고 봅니다. 로컬 설정 페이지는 localhost의 자체 인증서를 쓰므로 브라우저가 한 번 경고합니다."
      },
      "setup": {
        "id": "setup",
        "title": "BankMCP 설정하기",
        "content": [
          "**README의 단계입니다. 무료 Enable Banking 계정이 필요하며 개발자 추정으로 약 10분 걸립니다.**"
        ],
        "numberedItems": [
          {
            "title": "서버 추가",
            "whyItMatters": "Claude Code에서 `claude mcp add bankmcp -- npx -y bankmcp`를 실행합니다. Claude Desktop은 bankmcp.mcpb를 열 수 있습니다."
          },
          {
            "title": "Enable Banking 등록",
            "whyItMatters": "어시스턴트에게 은행에 대해 묻고 안내된 localhost 페이지를 열어 운영용 애플리케이션을 등록합니다."
          },
          {
            "title": "활성화와 연결",
            "whyItMatters": "본인 계좌를 연결해 활성화한 뒤 “connect my bank”라고 말하고 은행에 로그인합니다."
          },
          {
            "title": "동의 갱신",
            "whyItMatters": "동의는 최대 180일 유효합니다."
          }
        ]
      },
      "hardware": {
        "id": "hardware",
        "title": "하드웨어 요구 사항",
        "content": [
          "**서버에는 Node 24 이상이 필요하며 실제 요구 사양은 로컬 모델이 결정합니다.**"
        ],
        "items": [
          "제공되는 컨테이너 이미지는 linux/amd64와 linux/arm64를 지원합니다.",
          "개발자 테스트에서 24GB MacBook Air의 qwen3:8b는 답변당 10분이 걸렸습니다.",
          "개발자는 실제 GPU가 있는 기기에서 30B급 모델부터 쓸 만해진다고 말합니다."
        ]
      },
      "localModels": {
        "id": "local-models",
        "title": "Ollama 로컬 모델 사용",
        "content": [
          "**작은 로컬 모델에 의존하기 전에 개발자 자신의 결과를 알아야 합니다.** [README](https://github.com/noskillish/bankmcp#local-models-experimental)에 따르면 24GB MacBook Air 시험에서 계좌별 잔액은 맞았지만 합계가 틀렸고 답변당 10분이 걸렸습니다."
        ],
        "items": [
          "포함된 스크립트는 기본으로 qwen3:8b를 쓰며 저장소 사본에서 npm run chat으로 실행합니다.",
          "개발자는 8B 모델은 아직 돈 문제를 믿고 맡기기 어렵고, 제대로 된 GPU가 있는 기기의 30B급 모델부터 쓸 만하다고 적었습니다. 두 가지 모두 확인하지 않았습니다.",
          "도구 호출을 지원해 서버에 연결할 수 있는 다른 MCP 클라이언트로 LM Studio, Goose, Jan을 듭니다.",
          "모델이 낸 합계는 은행 수치와 대조하십시오."
        ]
      },
      "usage": {
        "id": "usage",
        "title": "사용 예",
        "content": [
          "**README의 예시 질문입니다.**"
        ],
        "items": [
          "“Acme 청구서가 결제됐나요?”",
          "“8월에 식료품에 얼마를 썼나요?”",
          "“잔액이 5,000 아래로 떨어지면 알려 주세요.”"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "content": [
          "**README 내용입니다.**"
        ],
        "items": [
          "새 서버 설정을 끝내지 않고 방치: 완료 전에는 비밀번호가 없으니 바로 끝내세요.",
          "다른 도메인의 클라이언트를 ALLOWED_REDIRECT_HOSTS에 추가하지 않고 사용.",
          "같은 기기의 프록시 뒤에서 BIND_HOST=127.0.0.1 없이 실행.",
          "작은 로컬 모델이 낸 합계를 은행에서 확인하지 않고 신뢰."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 보안",
        "content": [
          "**경로는 어시스턴트, 자신의 BankMCP 서버, Enable Banking, 은행 순입니다.** [보안 페이지](https://bankmcp.dk/security/)는 서버가 잔액이나 거래를 저장하지 않고 작성자에게 아무것도 보내지 않는다고 밝힙니다. 동의, 계좌 ID, 감시 규칙, 로그인 토큰은 파일 하나에 보관합니다.",
          "호스팅 서버에서는 관리자 비밀번호를 아는 사람이 계좌를 읽을 수 있으므로 긴 비밀번호를 쓰고 HTTPS를 앞에 두십시오. [보안 참고 사항](https://github.com/noskillish/bankmcp#security-notes)은 거래 적요가 타인이 작성한 것이라 어시스턴트를 오도할 수 있다고도 경고합니다. 은행 동의는 최대 180일입니다."
        ]
      },
      "whoShouldNotUse": {
        "id": "who-should-not-use",
        "title": "확인하지 못한 사항",
        "items": [
          "**보안.** 코드를 감사하지 않았습니다. 닫힌 GitHub 이슈에 외부 검토 언급이 있으나 확인하지 않았습니다.",
          "**Enable Banking의 처리.** 저장하지 않는다는 것은 개발자의 설명입니다.",
          "**이용 은행.** 특정 계좌의 연결 여부는 Enable Banking에 달려 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 제품과 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "[TaxHacker](/ko/power-local-llm/taxhacker-review)",
            "플랫폼": "자체 호스팅, 웹",
            "가격 / 라이선스": "부분 유료 / MIT",
            "주요 차이": "영수증·청구서 처리, 은행 데이터 없음"
          },
          {
            "앱": "[LocalMCP](/ko/power-local-llm/localmcp-review)",
            "플랫폼": "Mac",
            "가격 / 라이선스": "유료 / 비공개",
            "주요 차이": "메일·일정·메모에 대한 MCP 접근"
          },
          {
            "앱": "[Browser MCP](/ko/power-local-llm/browser-mcp-review)",
            "플랫폼": "Mac, Windows, Linux",
            "가격 / 라이선스": "무료 / Apache-2.0",
            "주요 차이": "AI 앱용 범용 브라우저 제어"
          }
        ],
        "note": "동일한 종류의 은행 커넥터는 없습니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "BankMCP로 송금할 수 있습니까?",
            "a": "아닙니다. 계좌 정보 접근만 사용하며 결제 도구가 없습니다."
          },
          {
            "q": "BankMCP는 은행이나 재무 자문 서비스입니까?",
            "a": "아닙니다. 프로젝트는 서비스가 아닌 소프트웨어이며 재무 조언을 하지 않는다고 밝힙니다."
          },
          {
            "q": "어떤 AI 클라이언트에서 작동합니까?",
            "a": "개발자에 따르면 ChatGPT, Mistral, Cursor를 포함해 MCP를 지원하는 클라이언트이며, 호스팅 서버에서는 다른 클라이언트 도메인을 허용 목록에 추가해야 합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": "BankMCP는 이미 MCP 클라이언트를 쓰고 Enable Banking이 지원하는 유럽 은행 계좌가 있는 사람을 위한 용도가 분명한 공개 도구입니다. 아직 0.1대의 새 버전입니다. 로컬 모델과는 실험으로만 쓰고, 은행 데이터 사이에 제3자가 있어서는 안 된다면 사용하지 마십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[BankMCP 웹사이트](https://bankmcp.dk), [보안 페이지](https://bankmcp.dk/security/), [은행 목록](https://bankmcp.dk/banks/), 2026년 12월 25일 확인.",
          "[GitHub 저장소와 README](https://github.com/noskillish/bankmcp), 라이선스 포함.",
          "[릴리스](https://github.com/noskillish/bankmcp/releases)와 [이슈 29](https://github.com/noskillish/bankmcp/issues/29)."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[TaxHacker 리뷰](/ko/power-local-llm/taxhacker-review): 자체 호스팅 영수증 회계.",
          "[LocalMCP 리뷰](/ko/power-local-llm/localmcp-review): Mac 데이터용 로컬 MCP 서버.",
          "[Browser MCP 리뷰](/ko/power-local-llm/browser-mcp-review): MCP 기반 브라우저 제어.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory): 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
