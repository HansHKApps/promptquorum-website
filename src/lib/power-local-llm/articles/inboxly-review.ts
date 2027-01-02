// Inboxly Review: Mac mail app (beta) that sorts, searches, summarises, translates and drafts mail with AI models that, per the maker, run on the Mac by default
// Slug: inboxly-review
// Facts read 2026-12-22 from actnow.dev (Inboxly home, changelog, pricing, download page, docs: overview, accounts-and-mail, local-ai-and-search, shortcuts-and-faq, installation, privacy-and-models; privacy policy "Last updated: December 18, 2026"; terms "Last updated: November 17, 2026"; refund policy).
// Stale-project warning is OFF: release 0.1.0-beta.15 on 2026-12-20 (2 days before the review date). No HQ flag: terms and refund policy name the seller ActionNow, LLC but no country, address or governing law; the footer says only "© 2026 ActNow".
// Locality 'hybrid' (local by default): home page, docs and privacy policy describe models on the Mac only, but the 0.1.0-beta.14 changelog documents an optional remote model such as DeepSeek (explicit consent, API keys in the macOS Keychain); the review says so in every locale.
// Prices are in USD as printed ("in US dollars", terms); de/fr/es/ja/pt/ko carry the currency fallback note in the first FAQ. ja/ko local example: the FAQ on accounts and languages states that Japanese/Korean are not interface languages and not named as search languages (home page: English and Simplified Chinese).
// Not a chat or LLM-chat app for iPhone or Android, so no platform roundup entry (intake step 4b); Inboxly is a Mac app.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/inboxly-review-hero-en.webp",
    "title": "Inboxly Review: Mac Mail App With Local AI Sorting, Search and Drafts",
    "seoTitle": "Inboxly Review: Mac Email App With Local AI Search",
    "intro": "Inboxly is a Mac mail app from the maker ActNow that brings Gmail, iCloud, QQ Mail, 163 and any IMAP account into one inbox and sorts, searches, summarises, translates and drafts mail with AI. According to the maker, the models run on the Mac by default and your mail never passes through the maker’s servers; a remote AI model is optional. It is a beta for Apple silicon with a 15-day free trial and a one-time paid licence. This review covers AI, privacy, accounts, price and limits.",
    "metaDescription": "Inboxly is a Mac mail beta whose AI, per the maker, runs on the Mac by default. Accounts, price, privacy and the optional remote model checked.",
    "twitterDescription": "Inboxly review: Mac mail beta that sorts, searches and drafts with AI models that, per the maker, run on the Mac; optional remote model in the changelog. Not hands-on tested.",
    "audience": "Mac users on Apple silicon with several mail accounts who want AI sorting, search and drafts without a cloud mail service, and need the account, model, privacy, price and beta facts.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Inboxly review",
    "originalSource": "https://actnow.dev/inboxly",
    "nugget": {
      "angle": "all your mail accounts in one inbox, sorted by AI on your Mac",
      "fact": "Inboxly brings Gmail, iCloud, QQ Mail, 163 and any IMAP account into one inbox, and the maker says its models run on the Mac by default and mail never passes through their servers.",
      "sourceUrl": "https://actnow.dev/inboxly",
      "readDate": "2027-01-01"
    },
    "targetKeywords": [
      "inboxly review",
      "mac email app with local ai",
      "ai email client mac",
      "semantic email search mac",
      "mac mail app app password imap"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Inboxly is a Mac mail app (beta, Apple silicon, macOS 15 or later) that combines Gmail, iCloud, QQ Mail, 163 and any IMAP account in one inbox and sorts, searches, summarises, translates and drafts mail with AI; according to the maker, the models run on the Mac by default and your mail never passes through the maker’s servers; a remote model such as DeepSeek is optional.** It is closed source, signs in with app passwords and offers a 15-day free trial, then a one-time licence. This review rests on the maker's pages and documentation, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Inboxly run its AI on the Mac?",
        "answer": "Yes by default, according to the maker. The home page, documentation and privacy policy say sorting, search by meaning, summaries, translation and drafts come from models on the Mac (Apple Intelligence, Apple's translation or the shared ActNow models) and that your mail never passes through ActNow’s servers. They also describe an option, off by default, to use a remote model such as DeepSeek; if you turn it on, excerpts of mail, drafts and questions go to the provider you chose.",
        "bullets": [
          "Closed source; 15-day free trial on each Mac, then a one-time licence. Local models are the default; a remote model is optional.",
          "macOS 15 or later on Apple silicon; interface in English and Simplified Chinese; no Outlook or Exchange sign-in yet.",
          "Latest release read: 0.1.0-beta.15, published on 20 December 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Inboxly",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-inboxly"
      },
      {
        "label": "Models and AI Features",
        "anchor": "models-and-ai"
      },
      {
        "label": "Privacy, Network and Agents",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "From the Maker",
        "anchor": "from-the-maker"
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
            "text": "Inboxly is a Mac mail beta that puts several accounts in one inbox and sorts, searches, summarises and drafts mail with AI models that, according to the maker, run on your Mac."
          },
          {
            "type": "plain-terms",
            "text": "You add each account with an app password, Inboxly downloads its models once, and then it ranks mail that needs a reply, finds mail by meaning and writes summaries and drafts. According to the maker, by default mail goes only between your Mac and your mail servers; a remote model is optional, and PromptQuorum did not verify any of these statements."
          }
        ],
        "items": [
          "Beta 0.1.0-beta.15 (20 December 2026) for Apple silicon Macs on macOS 15 or later; English and Simplified Chinese interface.",
          "Closed source; 15-day free trial on each Mac, then a one-time licence listed at $8.99 for 2 Macs or $11.99 for 3 Macs, updates included.",
          "Search by meaning needs about 1.3 GB and the writing model about 2.3 GB more; the maker recommends 16 GB of memory and says 8 GB works with a lighter model.",
          "Sign-in uses app passwords or authorization codes, with no Outlook or Exchange sign-in yet. A remote model (changelog) and Developer mode for AI agents are optional; the maker says agent content goes to the agent's AI provider."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Inboxly",
        "content": [
          "**Download Inboxly from the ActNow website; the trial starts when the app first opens.** The installation documentation describes a signed, Apple-notarized .dmg that you drag into Applications."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[actnow.dev/inboxly](https://actnow.dev/inboxly)"
          },
          {
            "Item": "Mac download",
            "Link": "[Mac download](https://actnow.dev/download/inboxly)"
          },
          {
            "Item": "Pricing",
            "Link": "[Pricing](https://actnow.dev/pricing)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://actnow.dev/docs/inboxly)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://actnow.dev/legal/privacy)"
          },
          {
            "Item": "Terms",
            "Link": "[Terms](https://actnow.dev/legal/terms)"
          },
          {
            "Item": "Changelog",
            "Link": "[Changelog](https://actnow.dev/inboxly/changelog)"
          }
        ],
        "note": "The maker lists a 15-day free trial on each Mac, then a one-time licence, and labels version 0.1.0-beta.15 a beta. The download page and the installation documentation say downloads need a free ActNow account; the app itself has no sign-in."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Inboxly"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Inboxly": "0.1.0-beta.15 (beta)"
          },
          {
            "Attribute": "Released",
            "Inboxly": "20 December 2026"
          },
          {
            "Attribute": "Last updated",
            "Inboxly": "Release 20 December 2026"
          },
          {
            "Attribute": "Licence",
            "Inboxly": "Proprietary, closed source"
          },
          {
            "Attribute": "Platform",
            "Inboxly": "macOS 15+, Apple silicon"
          },
          {
            "Attribute": "Trial",
            "Inboxly": "15 days per Mac"
          },
          {
            "Attribute": "Price",
            "Inboxly": "$8.99 (2 Macs) / $11.99 (3 Macs)"
          },
          {
            "Attribute": "Maker",
            "Inboxly": "ActNow (sold by ActionNow, LLC)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-inboxly",
        "title": "What Inboxly Does",
        "content": [
          "**Inboxly combines Gmail, iCloud, Yahoo, Fastmail, QQ Mail, NetEase 163/126, Aliyun, Tencent Exmail and any IMAP server in one inbox and uses AI to put the mail that needs you first.** According to the maker, mail is sorted into Primary, Updates and Promotions, a To reply view keeps only mail waiting for your answer with tags such as deadline, meeting, cold outreach or suspicious, and Home shows a Today's brief whose lines link to their source mail.",
          "The maker also describes one-line conversation summaries with key points, paragraph-by-paragraph translation, search by meaning that includes attachment text and scanned PDFs, an Ask your mailbox palette that cites the messages it read, and Draft with AI, which turns one sentence into a reply with placeholders for unknown details. Other features include a notch and menu-bar panel for sign-in codes, snooze, scheduled sending, safe unsubscribe, Spotlight and widgets."
        ]
      },
      "details": {
        "id": "models-and-ai",
        "title": "Models and AI Features",
        "content": [
          "**Inboxly uses Apple Intelligence or Apple's translation where you choose them and otherwise the shared ActNow models: EmbeddingGemma 2 for search by meaning and Qwen3 4B for writing, or the lighter Qwen3.5 2B on 8 GB Macs.** According to the documentation, the models download once into a shared ActNow folder that the maker's other apps reuse, and once cached, triage, Today's brief and search run offline.",
          "PromptQuorum did not install the app or run the models. The terms say the models the apps download keep their own licences. The home page, documentation, privacy policy and changelog for 0.1.0-beta.14 also describe an optional remote model in Settings, off by default."
        ],
        "columns": [
          "Part",
          "What the maker says"
        ],
        "rows": [
          {
            "Part": "Search by meaning",
            "What the maker says": "EmbeddingGemma 2; about 1.3 GB"
          },
          {
            "Part": "Writing model",
            "What the maker says": "Qwen3 4B; Qwen3.5 2B on 8 GB Macs"
          },
          {
            "Part": "Writing model size",
            "What the maker says": "About 2.3 GB more"
          },
          {
            "Part": "Apple options",
            "What the maker says": "Apple Intelligence, Apple's translation"
          },
          {
            "Part": "Memory",
            "What the maker says": "16 GB recommended; 8 GB works"
          },
          {
            "Part": "Remote model",
            "What the maker says": "Optional, e.g. DeepSeek; consent needed"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy, Network and Agents",
        "content": [
          "**According to the maker, Inboxly talks to your mail servers directly, no ActNow server sits in between, and the models run on the Mac.** The privacy policy lists what else the app connects to; PromptQuorum did not inspect network traffic or verify these statements."
        ],
        "items": [
          "Mail and sign-in: the app connects over IMAP and SMTP with an app password or authorization code per provider, and the documentation says there is no OAuth sign-in for Outlook or Exchange yet. The pages read do not say where the app passwords are stored.",
          "Other connections: besides your mail servers, the maker lists model downloads, update checks, trial or licence checks on actnow.dev, finding the mail servers of an unfamiliar provider, company logos from the companies’ own sites, remote images in trusted mail and, when you ask, one-click unsubscribe; logos and images can be switched off.",
          "Trial and licence: according to the privacy policy, a trial sends actnow.dev the app, its version, the start time and a one-way hashed computer identifier; a licence code is checked about weekly with the code, app version, Mac name and model identifier, macOS version and hashed identifier, and nothing about your files.",
          "Analytics and diagnostics: the policy says the apps collect no usage statistics and send no crash reports by themselves; diagnostics and feedback leave only when you send them, with addresses and other personal details removed first.",
          "Optional remote model: off by default. The documentation and privacy policy say that once you turn it on, excerpts of mail, drafts and questions its AI features need go to the provider you chose, also for background work such as summaries. The changelog says it needs explicit consent, keeps API keys in the macOS Keychain and does not send sign-in codes or links.",
          "Developer mode for AI agents is off by default; according to the maker, what an agent reads goes to that agent's AI provider under its terms, and the changelog says agents cannot send mail without your click in Inboxly.",
          "Reading mail: the maker says HTML mail loads without scripts, remote images load only from trusted senders, trackers are removed, phishing-like mail is never summarised and disguised programs are blocked. PromptQuorum did not test these protections."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Inboxly vs. Alternatives",
        "content": [
          "These mail and email-assistant tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Inboxly",
            "Pick it when": "You want a Mac mail client with AI that runs on the Mac by default",
            "Price": "15-day trial; one-time licence"
          },
          {
            "Tool": "[Local AI Mail](/power-local-llm/local-ai-mail-review)",
            "Pick it when": "You want an Android mail client with on-device AI and optional Gemini",
            "Price": "Paid; licence not stated"
          },
          {
            "Tool": "[Inbox Zero](/power-local-llm/inbox-zero-review)",
            "Pick it when": "You want an open-source email assistant, hosted or self-hosted",
            "Price": "Freemium; AGPL-3.0 plus terms"
          },
          {
            "Tool": "[Agentic Inbox](/power-local-llm/agentic-inbox-review)",
            "Pick it when": "You want a self-hosted email agent on your own Cloudflare account",
            "Price": "Free; Apache-2.0"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "From the Maker",
        "content": [
          "York of ActNow sent this note on 29 December 2026. It is the maker’s own words, not PromptQuorum’s independent assessment. On 1 January 2027 York sent the current prices.",
          "“Inboxly brings Gmail, iCloud and any IMAP account into one inbox and puts the mail that needs a reply first. Its AI runs on your Mac by default. It is still in beta.”"
        ],
        "note": "— York (ActNow), maker of Inboxly"
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Inboxly free?",
            "a": "Only for the trial, according to the maker. Inboxly is free for 15 days on each Mac with nothing to enter, then needs a one-time licence that the pricing page lists at $8.99 for 2 Macs or $11.99 for 3 Macs, with updates included and no subscription. A refund within 14 days is offered. Prices are in US dollars, and sales tax or VAT is shown at checkout."
          },
          {
            "q": "Is my mail uploaded anywhere?",
            "a": "According to the maker, not by default: mail goes between your Mac and your mail servers, never through ActNow’s, and the models run on the Mac. Two features, both off until you turn them on, send mail elsewhere: a remote AI model such as DeepSeek, which receives the excerpts its AI needs, and Developer mode, which lets an AI agent you connect read mail that then goes to that agent’s AI provider. PromptQuorum did not inspect network traffic."
          },
          {
            "q": "Which accounts and languages does it support?",
            "a": "Gmail, iCloud, Yahoo, AOL, Fastmail, Zoho, GMX, Proton Mail (through its Bridge), QQ Mail, NetEase 163/126, Aliyun, Tencent Exmail and any IMAP server, with an app password or authorization code; Outlook and Exchange sign-in is not available yet. The interface is in English and Simplified Chinese, and the maker describes searching in Chinese or English. The pages read name no other interface or search languages."
          },
          {
            "q": "Do I need Apple Intelligence?",
            "a": "No, according to the maker. Without it, the shared ActNow writing model (Qwen3 4B, or Qwen3.5 2B on Macs with 8 GB) writes on the Mac, and search by meaning (EmbeddingGemma 2) works either way. The models are shared with the maker's other apps, so a Mac that already has them downloads nothing again."
          },
          {
            "q": "Can AI agents use my mail?",
            "a": "According to the maker, yes in Developer mode, which is off by default: agents such as Codex or Claude can work with your mail over MCP, and the changelog says they cannot send mail without your click in Inboxly. What the agent reads goes to that agent's AI provider under its terms. PromptQuorum did not test the feature."
          },
          {
            "q": "Does it run on Windows, Intel Macs or iPhone?",
            "a": "Not at the moment, according to the maker. The pages read require macOS 15 or later on Apple silicon (M1 or later) and list no Windows, Intel Mac or iPhone version."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Inboxly suits Apple-silicon Mac users on macOS 15 or later who handle several mail accounts, including QQ Mail, 163 or plain IMAP, and want AI sorting, search by meaning, summaries and drafts from models that, according to the maker, run on the Mac, and who accept a closed-source beta with a one-time licence after a 15-day trial.",
          "The reservations: it is beta software the maker provides as is, sign-in relies on app passwords with no Outlook or Exchange yet, the first model download is about 1.3 GB and the writing model about 2.3 GB more, the optional remote model, off by default, sends mail excerpts to the provider you choose, the privacy and local-processing statements are the maker's own, and PromptQuorum did not test the app hands-on."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Inboxly home page](https://actnow.dev/inboxly) — product overview, requirements and FAQ.",
          "[Pricing](https://actnow.dev/pricing) — trial, licence prices, refund.",
          "[Download page](https://actnow.dev/download/inboxly) — platform requirement and account note.",
          "[Changelog](https://actnow.dev/inboxly/changelog) — release dates, optional remote model, Developer mode.",
          "[Privacy policy](https://actnow.dev/legal/privacy) — what the apps send and to whom.",
          "[Terms](https://actnow.dev/legal/terms) — licence, seller, as-is provision.",
          "[Local AI and search docs](https://actnow.dev/docs/inboxly/local-ai-and-search) — models and AI features.",
          "[Accounts and mail docs](https://actnow.dev/docs/inboxly/accounts-and-mail) — providers and sign-in.",
          "[Installation docs](https://actnow.dev/docs/installation) — .dmg, notarization, requirements.",
          "[Local models and privacy docs](https://actnow.dev/docs/privacy-and-models) — what stays on the Mac.",
          "[ActNow](https://actnow.dev) — maker site listing its Mac apps."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Refto review](/power-local-llm/refto-review) — the same maker's Mac and Windows app for finding images, videos and PDFs by content.",
          "[Local AI Mail review](/power-local-llm/local-ai-mail-review) — an Android mail client with on-device AI.",
          "[Inbox Zero review](/power-local-llm/inbox-zero-review) — an open-source email assistant, hosted or self-hosted.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/inboxly-review-hero-de.webp",
    "title": "Inboxly im Test: Mac-Mail-App mit lokaler KI für Sortierung, Suche und Entwürfe",
    "seoTitle": "Inboxly im Test: Mac-Mail-App mit lokaler KI-Suche",
    "intro": "Inboxly ist eine Mac-Mail-App des Entwicklers ActNow, die Gmail, iCloud, QQ Mail, 163 und jedes IMAP-Konto in einem Posteingang bündelt und Mails mit KI sortiert, durchsucht, zusammenfasst, übersetzt und entwirft. Laut Hersteller laufen die Modelle standardmäßig auf dem Mac, und Ihre Mails laufen nie über die Server des Herstellers; ein Remote-KI-Modell ist optional. Es ist eine Beta für Apple Silicon mit 15 Tagen kostenloser Testphase und einer einmaligen, kostenpflichtigen Lizenz. Dieser Test behandelt KI, Datenschutz, Konten, Preis und Grenzen.",
    "metaDescription": "Inboxly ist eine Mac-Mail-Beta, deren KI laut Hersteller standardmäßig auf dem Mac läuft. Konten, Preis, Datenschutz und optionales Remote-Modell geprüft.",
    "twitterDescription": "Inboxly im Test: Mac-Mail-Beta, die mit KI-Modellen sortiert, sucht und Entwürfe schreibt, die laut Hersteller auf dem Mac laufen; optionales Remote-Modell im Änderungsprotokoll. Nicht praktisch getestet.",
    "audience": "Mac-Nutzer mit Apple Silicon und mehreren Mail-Konten, die KI-Sortierung, Suche und Entwürfe ohne Cloud-Maildienst wollen und Fakten zu Konten, Modellen, Datenschutz, Preis und Beta-Status brauchen.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Inboxly review",
    "targetKeywords": [
      "inboxly test",
      "mac e-mail app mit lokaler ki",
      "ki mail client mac",
      "semantische mail suche mac",
      "mac mail app app-passwort imap"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Inboxly ist eine Mac-Mail-App (Beta, Apple Silicon, macOS 15 oder neuer), die Gmail, iCloud, QQ Mail, 163 und jedes IMAP-Konto in einem Posteingang bündelt und Mails mit KI sortiert, durchsucht, zusammenfasst, übersetzt und entwirft; laut Hersteller laufen die Modelle standardmäßig auf dem Mac, und Ihre Mails laufen nie über die Server des Herstellers; ein Remote-Modell wie DeepSeek ist optional.** Die App ist Closed Source, meldet sich mit App-Passwörtern an und bietet 15 Tage kostenlose Testphase, danach eine einmalige Lizenz. Dieser Test stützt sich auf die Seiten und die Dokumentation des Herstellers, nicht auf praktisches Testen.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft die KI von Inboxly auf dem Mac?",
        "answer": "Standardmäßig ja, laut Hersteller. Startseite, Dokumentation und Datenschutzerklärung sagen, Sortierung, Bedeutungssuche, Zusammenfassungen, Übersetzung und Entwürfe kämen von Modellen auf dem Mac (Apple Intelligence, Apples Übersetzung oder die gemeinsamen ActNow-Modelle), und Ihre Mails liefen nie über die Server von ActNow. Sie beschreiben außerdem eine standardmäßig ausgeschaltete Option für ein Remote-Modell wie DeepSeek; wenn Sie sie einschalten, gehen Auszüge aus Mails, Entwürfe und Fragen an den von Ihnen gewählten Anbieter.",
        "bullets": [
          "Closed Source; 15 Tage kostenlos testen pro Mac, danach eine einmalige Lizenz. Lokale Modelle sind der Standard; ein Remote-Modell ist optional.",
          "macOS 15 oder neuer auf Apple Silicon; Oberfläche auf Englisch und in vereinfachtem Chinesisch; noch keine Anmeldung für Outlook oder Exchange.",
          "Zuletzt gelesenes Release: 0.1.0-beta.15 vom 20. Dezember 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Inboxly holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App kann",
        "anchor": "what-is-inboxly"
      },
      {
        "label": "Modelle und KI-Funktionen",
        "anchor": "models-and-ai"
      },
      {
        "label": "Datenschutz, Netzwerk und Agenten",
        "anchor": "privacy"
      },
      {
        "label": "Alternativen",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Vom Entwickler",
        "anchor": "from-the-maker"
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
            "text": "Inboxly ist eine Mac-Mail-Beta, die mehrere Konten in einem Posteingang bündelt und Mails mit KI-Modellen sortiert, durchsucht, zusammenfasst und entwirft, die laut Hersteller auf Ihrem Mac laufen."
          },
          {
            "type": "plain-terms",
            "text": "Sie richten jedes Konto mit einem App-Passwort ein, Inboxly lädt seine Modelle einmalig herunter und stuft dann Mails, die eine Antwort brauchen, nach oben, findet Mails nach Bedeutung und schreibt Zusammenfassungen und Entwürfe. Laut Hersteller gehen Mails standardmäßig nur zwischen Ihrem Mac und Ihren Mail-Servern; ein Remote-Modell ist optional, und PromptQuorum hat keine dieser Aussagen überprüft."
          }
        ],
        "items": [
          "Beta 0.1.0-beta.15 (20. Dezember 2026) für Apple-Silicon-Macs mit macOS 15 oder neuer; Oberfläche auf Englisch und in vereinfachtem Chinesisch.",
          "Closed Source; 15 Tage kostenlos testen pro Mac, danach eine einmalige Lizenz für 8,99 $ (2 Macs) oder 11,99 $ (3 Macs), Updates inklusive.",
          "Die Bedeutungssuche braucht etwa 1,3 GB, das Schreibmodell etwa 2,3 GB zusätzlich; der Hersteller empfiehlt 16 GB Arbeitsspeicher und sagt, 8 GB reichten mit einem kleineren Modell.",
          "Die Anmeldung erfolgt mit App-Passwörtern oder Autorisierungscodes, noch ohne Outlook oder Exchange. Ein Remote-Modell (Änderungsprotokoll) und der Entwicklermodus für KI-Agenten sind optional; laut Hersteller gehen Agenten-Inhalte an den KI-Anbieter des Agenten."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Inboxly holen",
        "content": [
          "**Laden Sie Inboxly von der ActNow-Website; die Testphase beginnt beim ersten Start der App.** Die Installationsdokumentation beschreibt eine signierte, von Apple notarisierte .dmg-Datei, die Sie in „Programme“ ziehen."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[actnow.dev/inboxly](https://actnow.dev/inboxly)"
          },
          {
            "Angebot": "Mac-Download",
            "Link": "[Mac-Download](https://actnow.dev/download/inboxly)"
          },
          {
            "Angebot": "Preise",
            "Link": "[Preise](https://actnow.dev/pricing)"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Dokumentation](https://actnow.dev/docs/inboxly)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://actnow.dev/legal/privacy)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen](https://actnow.dev/legal/terms)"
          },
          {
            "Angebot": "Änderungsprotokoll",
            "Link": "[Änderungsprotokoll](https://actnow.dev/inboxly/changelog)"
          }
        ],
        "note": "Der Hersteller nennt 15 Tage kostenlose Testphase pro Mac, danach eine einmalige Lizenz, und bezeichnet Version 0.1.0-beta.15 als Beta. Laut Download-Seite und Installationsdokumentation brauchen Downloads ein kostenloses ActNow-Konto; die App selbst hat keine Anmeldung."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Inboxly"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Inboxly": "0.1.0-beta.15 (Beta)"
          },
          {
            "Merkmal": "Veröffentlicht",
            "Inboxly": "20. Dezember 2026"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Inboxly": "Release 20. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Inboxly": "Proprietär, Closed Source"
          },
          {
            "Merkmal": "Plattform",
            "Inboxly": "macOS 15+, Apple Silicon"
          },
          {
            "Merkmal": "Testphase",
            "Inboxly": "15 Tage pro Mac"
          },
          {
            "Merkmal": "Preis",
            "Inboxly": "8,99 $ (2 Macs) / 11,99 $ (3 Macs)"
          },
          {
            "Merkmal": "Hersteller",
            "Inboxly": "ActNow (verkauft von ActionNow, LLC)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-inboxly",
        "title": "Was Inboxly kann",
        "content": [
          "**Inboxly bündelt Gmail, iCloud, Yahoo, Fastmail, QQ Mail, NetEase 163/126, Aliyun, Tencent Exmail und jeden IMAP-Server in einem Posteingang und stellt per KI die Mails nach oben, die Sie brauchen.** Laut Hersteller wird Mail in Primär, Updates und Werbung sortiert, die Ansicht „Zu beantworten“ zeigt nur Mails, die auf Ihre Antwort warten, mit Markierungen wie Frist, Termin, Kaltakquise oder verdächtig, und die Startseite zeigt einen Tagesüberblick, dessen Zeilen auf die Quell-Mail verweisen.",
          "Der Hersteller beschreibt außerdem einzeilige Zusammenfassungen von Unterhaltungen mit Kernpunkten, Übersetzung Absatz für Absatz, eine Bedeutungssuche einschließlich Anhangtext und gescannter PDFs, eine Palette „Frag dein Postfach“, die die gelesenen Nachrichten zitiert, und „Mit KI entwerfen“, das aus einem Satz eine Antwort mit Platzhaltern für unbekannte Angaben macht. Weitere Funktionen sind ein Notch- und Menüleisten-Panel für Anmeldecodes, Zurückstellen, geplantes Senden, sicheres Abbestellen, Spotlight und Widgets."
        ]
      },
      "details": {
        "id": "models-and-ai",
        "title": "Modelle und KI-Funktionen",
        "content": [
          "**Inboxly nutzt Apple Intelligence oder Apples Übersetzung, wo Sie diese wählen, und sonst die gemeinsamen ActNow-Modelle: EmbeddingGemma 2 für die Bedeutungssuche und Qwen3 4B zum Schreiben, auf Macs mit 8 GB das kleinere Qwen3.5 2B.** Laut Dokumentation werden die Modelle einmal in einen gemeinsamen ActNow-Ordner geladen, den die anderen Apps des Herstellers mitnutzen, und nach dem Zwischenspeichern laufen Sortierung, Tagesüberblick und Suche offline.",
          "PromptQuorum hat die App nicht installiert und die Modelle nicht ausgeführt. Laut Nutzungsbedingungen behalten die von den Apps geladenen Modelle ihre eigenen Lizenzen. Startseite, Dokumentation, Datenschutzerklärung und das Änderungsprotokoll zu 0.1.0-beta.14 beschreiben außerdem ein optionales, standardmäßig ausgeschaltetes Remote-Modell in den Einstellungen."
        ],
        "columns": [
          "Teil",
          "Laut Hersteller"
        ],
        "rows": [
          {
            "Teil": "Bedeutungssuche",
            "Laut Hersteller": "EmbeddingGemma 2; etwa 1,3 GB"
          },
          {
            "Teil": "Schreibmodell",
            "Laut Hersteller": "Qwen3 4B; Qwen3.5 2B bei 8 GB"
          },
          {
            "Teil": "Größe Schreibmodell",
            "Laut Hersteller": "Etwa 2,3 GB zusätzlich"
          },
          {
            "Teil": "Apple-Optionen",
            "Laut Hersteller": "Apple Intelligence, Apples Übersetzung"
          },
          {
            "Teil": "Arbeitsspeicher",
            "Laut Hersteller": "16 GB empfohlen; 8 GB reichen"
          },
          {
            "Teil": "Remote-Modell",
            "Laut Hersteller": "Optional, z. B. DeepSeek; mit Zustimmung"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz, Netzwerk und Agenten",
        "content": [
          "**Laut Hersteller spricht Inboxly direkt mit Ihren Mail-Servern, kein ActNow-Server liegt dazwischen, und die Modelle laufen auf dem Mac.** Die Datenschutzerklärung nennt, womit sich die App sonst verbindet; PromptQuorum hat den Netzwerkverkehr nicht untersucht und diese Aussagen nicht überprüft."
        ],
        "items": [
          "Mail und Anmeldung: Die App verbindet sich per IMAP und SMTP mit einem App-Passwort oder Autorisierungscode je Anbieter, und laut Dokumentation gibt es noch keine OAuth-Anmeldung für Outlook oder Exchange. Wo die App-Passwörter gespeichert werden, sagen die gelesenen Seiten nicht.",
          "Weitere Verbindungen: Außer zu Ihren Mail-Servern nennt der Hersteller Modell-Downloads, Update-Prüfungen, Test- oder Lizenzprüfungen auf actnow.dev, das Finden der Mail-Server eines unbekannten Anbieters, Firmenlogos von den Websites der Firmen, Remote-Bilder in vertrauenswürdigen Mails und, auf Ihren Wunsch, die Abmeldung mit einem Klick; Logos und Bilder lassen sich abschalten.",
          "Test und Lizenz: Laut Datenschutzerklärung sendet ein Test an actnow.dev die App, ihre Version, den Startzeitpunkt und eine per Einwegfunktion gebildete Computer-Kennung; ein Lizenzcode wird etwa wöchentlich geprüft, mit Code, App-Version, Namen und Modellkennung des Macs, macOS-Version und der gehashten Kennung, aber nichts über Ihre Dateien.",
          "Analyse und Diagnose: Laut Erklärung erfassen die Apps keine Nutzungsstatistiken und senden von sich aus keine Absturzberichte; Diagnosen und Feedback verlassen den Mac nur, wenn Sie sie senden, nachdem Adressen und andere persönliche Angaben entfernt wurden.",
          "Optionales Remote-Modell: standardmäßig ausgeschaltet. Laut Dokumentation und Datenschutzerklärung gehen nach dem Einschalten die Auszüge aus Mails, Entwürfe und Fragen, die die KI-Funktionen brauchen, an den gewählten Anbieter, auch bei Hintergrundaufgaben wie Zusammenfassungen. Laut Änderungsprotokoll braucht es ausdrückliche Zustimmung, API-Schlüssel bleiben im macOS-Schlüsselbund, und Anmeldecodes und -links werden nicht gesendet.",
          "Der Entwicklermodus für KI-Agenten ist standardmäßig aus; laut Hersteller geht, was ein Agent liest, an den KI-Anbieter des Agenten unter dessen Bedingungen, und laut Änderungsprotokoll können Agenten ohne Ihren Klick in Inboxly keine Mails senden.",
          "Mails lesen: Laut Hersteller lädt HTML-Mail ohne Skripte, Remote-Bilder laden nur von vertrauenswürdigen Absendern, Tracker werden entfernt, phishingverdächtige Mails werden nie zusammengefasst und getarnte Programme werden blockiert. PromptQuorum hat diese Schutzfunktionen nicht getestet."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Inboxly im Vergleich zu Alternativen",
        "content": [
          "Diese Mail- und E-Mail-Assistenten stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Tool",
          "Wählen, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Tool": "Inboxly",
            "Wählen, wenn": "Sie einen Mac-Mail-Client mit KI wollen, die standardmäßig auf dem Mac läuft",
            "Preis": "15 Tage Test; einmalige Lizenz"
          },
          {
            "Tool": "[Local AI Mail](/de/power-local-llm/local-ai-mail-review)",
            "Wählen, wenn": "Sie einen Android-Mail-Client mit KI auf dem Gerät und optionalem Gemini wollen",
            "Preis": "Kostenpflichtig; Lizenz unbekannt"
          },
          {
            "Tool": "[Inbox Zero](/de/power-local-llm/inbox-zero-review)",
            "Wählen, wenn": "Sie einen Open-Source-E-Mail-Assistenten, gehostet oder selbst betrieben, wollen",
            "Preis": "Freemium; AGPL-3.0 plus Zusätze"
          },
          {
            "Tool": "[Agentic Inbox](/de/power-local-llm/agentic-inbox-review)",
            "Wählen, wenn": "Sie einen selbst betriebenen E-Mail-Agenten im eigenen Cloudflare-Konto wollen",
            "Preis": "Kostenlos; Apache-2.0"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Vom Entwickler",
        "content": [
          "York von ActNow hat diese Notiz am 29. Dezember 2026 geschickt. Sie gibt die Worte des Entwicklers wieder, keine unabhängige Bewertung von PromptQuorum. Am 1. Januar 2027 hat York die aktuellen Preise geschickt.",
          "„Inboxly führt Gmail, iCloud und jedes IMAP-Konto in einem Posteingang zusammen und stellt die Mails, die eine Antwort brauchen, nach oben. Die KI läuft standardmäßig auf Ihrem Mac. Die App befindet sich noch in der Beta.“"
        ],
        "note": "— York (ActNow), Entwickler von Inboxly"
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Inboxly kostenlos?",
            "a": "Laut Hersteller nur für die Testphase. Inboxly ist 15 Tage pro Mac ohne Eingabe kostenlos, danach ist eine einmalige Lizenz nötig, die die Preisseite mit 8,99 $ für 2 Macs oder 11,99 $ für 3 Macs nennt, Updates inklusive und ohne Abo. Eine Erstattung innerhalb von 14 Tagen wird angeboten. Preise in US-Dollar; die Preise in Deutschland können abweichen. Umsatzsteuer wird laut Hersteller an der Kasse angezeigt."
          },
          {
            "q": "Wird meine Mail irgendwohin hochgeladen?",
            "a": "Laut Hersteller standardmäßig nicht: Mails gehen zwischen Ihrem Mac und Ihren Mail-Servern, nie über die von ActNow, und die Modelle laufen auf dem Mac. Zwei Funktionen, beide aus, bis Sie sie einschalten, senden Mails anderswohin: ein Remote-KI-Modell wie DeepSeek, das die Auszüge erhält, die seine KI braucht, und der Entwicklermodus, der einen verbundenen KI-Agenten Mails lesen lässt, die dann an dessen KI-Anbieter gehen. PromptQuorum hat den Netzwerkverkehr nicht untersucht."
          },
          {
            "q": "Welche Konten und Sprachen unterstützt es?",
            "a": "Gmail, iCloud, Yahoo, AOL, Fastmail, Zoho, GMX, Proton Mail (über die Bridge), QQ Mail, NetEase 163/126, Aliyun, Tencent Exmail und jeden IMAP-Server, mit App-Passwort oder Autorisierungscode; eine Anmeldung für Outlook und Exchange gibt es noch nicht. Die Oberfläche ist auf Englisch und in vereinfachtem Chinesisch, und der Hersteller beschreibt die Suche auf Chinesisch oder Englisch. Weitere Oberflächen- oder Suchsprachen nennen die gelesenen Seiten nicht."
          },
          {
            "q": "Brauche ich Apple Intelligence?",
            "a": "Laut Hersteller nein. Ohne sie schreibt das gemeinsame ActNow-Schreibmodell (Qwen3 4B, auf Macs mit 8 GB Qwen3.5 2B) auf dem Mac, und die Bedeutungssuche (EmbeddingGemma 2) funktioniert in beiden Fällen. Die Modelle werden mit den anderen Apps des Herstellers geteilt, ein Mac, der sie schon hat, lädt nichts erneut."
          },
          {
            "q": "Können KI-Agenten meine Mails nutzen?",
            "a": "Laut Hersteller ja, im standardmäßig ausgeschalteten Entwicklermodus: Agenten wie Codex oder Claude können über MCP mit Ihrer Mail arbeiten, und laut Änderungsprotokoll können sie ohne Ihren Klick in Inboxly keine Mails senden. Was der Agent liest, geht unter dessen Bedingungen an den KI-Anbieter des Agenten. PromptQuorum hat die Funktion nicht getestet."
          },
          {
            "q": "Läuft es unter Windows, auf Intel-Macs oder iPhone?",
            "a": "Derzeit nicht, laut Hersteller. Die gelesenen Seiten verlangen macOS 15 oder neuer auf Apple Silicon (M1 oder neuer) und nennen keine Version für Windows, Intel-Macs oder iPhone."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Inboxly passt zu Mac-Nutzern mit Apple Silicon und macOS 15 oder neuer, die mehrere Mail-Konten verwalten, auch QQ Mail, 163 oder reines IMAP, KI-Sortierung, Bedeutungssuche, Zusammenfassungen und Entwürfe von Modellen wollen, die laut Hersteller auf dem Mac laufen, und eine Closed-Source-Beta mit einmaliger Lizenz nach 15 Tagen Testphase akzeptieren.",
          "Die Vorbehalte: Es ist Beta-Software, die der Hersteller ohne Gewähr bereitstellt, die Anmeldung beruht auf App-Passwörtern ohne Outlook oder Exchange, der erste Modell-Download ist etwa 1,3 GB groß und das Schreibmodell etwa 2,3 GB zusätzlich, das optionale, standardmäßig ausgeschaltete Remote-Modell sendet Mail-Auszüge an den gewählten Anbieter, die Aussagen zu Datenschutz und lokaler Verarbeitung stammen vom Hersteller selbst, und PromptQuorum hat die App nicht praktisch getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Inboxly-Startseite](https://actnow.dev/inboxly) — Produktüberblick, Anforderungen und FAQ.",
          "[Preise](https://actnow.dev/pricing) — Testphase, Lizenzpreise, Erstattung.",
          "[Download-Seite](https://actnow.dev/download/inboxly) — Plattformvoraussetzung und Hinweis zum Konto.",
          "[Änderungsprotokoll](https://actnow.dev/inboxly/changelog) — Release-Daten, optionales Remote-Modell, Entwicklermodus.",
          "[Datenschutzerklärung](https://actnow.dev/legal/privacy) — was die Apps senden und an wen.",
          "[Nutzungsbedingungen](https://actnow.dev/legal/terms) — Lizenz, Verkäufer, Bereitstellung ohne Gewähr.",
          "[Dokumentation zu lokaler KI und Suche](https://actnow.dev/docs/inboxly/local-ai-and-search) — Modelle und KI-Funktionen.",
          "[Dokumentation zu Konten und Mail](https://actnow.dev/docs/inboxly/accounts-and-mail) — Anbieter und Anmeldung.",
          "[Installationsdokumentation](https://actnow.dev/docs/installation) — .dmg, Notarisierung, Anforderungen.",
          "[Dokumentation zu lokalen Modellen und Datenschutz](https://actnow.dev/docs/privacy-and-models) — was auf dem Mac bleibt.",
          "[ActNow](https://actnow.dev) — Website des Herstellers mit seinen Mac-Apps."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Refto im Test](/de/power-local-llm/refto-review) — die App desselben Herstellers für Mac und Windows, die Bilder, Videos und PDFs nach Inhalt findet.",
          "[Local AI Mail im Test](/de/power-local-llm/local-ai-mail-review) — ein Android-Mail-Client mit KI auf dem Gerät.",
          "[Inbox Zero im Test](/de/power-local-llm/inbox-zero-review) — ein Open-Source-E-Mail-Assistent, gehostet oder selbst betrieben.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Tools."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/inboxly-review-hero-es.webp",
    "title": "Reseña de Inboxly: app de correo para Mac con IA local para ordenar, buscar y redactar",
    "seoTitle": "Reseña de Inboxly: correo para Mac con búsqueda IA local",
    "intro": "Inboxly es una app de correo para Mac del desarrollador ActNow que reúne Gmail, iCloud, QQ Mail, 163 y cualquier cuenta IMAP en una sola bandeja y ordena, busca, resume, traduce y redacta correos con IA. Según el desarrollador, los modelos se ejecutan en el Mac por defecto y tu correo nunca pasa por los servidores del desarrollador; un modelo de IA remoto es opcional. Es una beta para Apple silicon con 15 días de prueba gratuita y una licencia de pago único. Esta reseña cubre la IA, la privacidad, las cuentas, el precio y los límites.",
    "metaDescription": "Inboxly es una beta de correo para Mac cuya IA, según el desarrollador, se ejecuta por defecto en el Mac. Cuentas, precio y privacidad revisados.",
    "twitterDescription": "Reseña de Inboxly: beta de correo para Mac que ordena, busca y redacta con modelos de IA que, según el desarrollador, se ejecutan en el Mac; modelo remoto opcional en el registro de cambios. Sin pruebas prácticas.",
    "audience": "Usuarios de Mac con Apple silicon y varias cuentas de correo que quieren ordenar, buscar y redactar con IA sin un servicio de correo en la nube y necesitan los datos de cuentas, modelos, privacidad, precio y estado beta.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Inboxly review",
    "targetKeywords": [
      "reseña inboxly",
      "app de correo mac con ia local",
      "cliente de correo con ia mac",
      "búsqueda semántica de correo mac",
      "app de correo mac contraseña de aplicación imap"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Inboxly es una app de correo para Mac (beta, Apple silicon, macOS 15 o posterior) que reúne Gmail, iCloud, QQ Mail, 163 y cualquier cuenta IMAP en una bandeja y ordena, busca, resume, traduce y redacta correos con IA; según el desarrollador, los modelos se ejecutan en el Mac por defecto y tu correo nunca pasa por los servidores del desarrollador; un modelo remoto como DeepSeek es opcional.** Es de código cerrado, inicia sesión con contraseñas de aplicación y ofrece 15 días de prueba gratuita y después una licencia de pago único. Esta reseña se basa en las páginas y la documentación del desarrollador, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Inboxly ejecuta su IA en el Mac?",
        "answer": "Sí por defecto, según el desarrollador. La página de inicio, la documentación y la política de privacidad dicen que la clasificación, la búsqueda por significado, los resúmenes, la traducción y los borradores provienen de modelos en el Mac (Apple Intelligence, la traducción de Apple o los modelos compartidos de ActNow) y que tu correo nunca pasa por los servidores de ActNow. También describen una opción, desactivada por defecto, para usar un modelo remoto como DeepSeek; si la activas, fragmentos de correos, borradores y preguntas van al proveedor que hayas elegido.",
        "bullets": [
          "Código cerrado; 15 días de prueba gratuita en cada Mac y después una licencia de pago único. Los modelos locales son lo predeterminado; el modelo remoto es opcional.",
          "macOS 15 o posterior en Apple silicon; interfaz en inglés y chino simplificado; aún sin inicio de sesión para Outlook ni Exchange.",
          "Última versión consultada: 0.1.0-beta.15, publicada el 20 de diciembre de 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Conseguir Inboxly",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-inboxly"
      },
      {
        "label": "Modelos y funciones de IA",
        "anchor": "models-and-ai"
      },
      {
        "label": "Privacidad, red y agentes",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Del desarrollador",
        "anchor": "from-the-maker"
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Inboxly es una beta de correo para Mac que reúne varias cuentas en una bandeja y ordena, busca, resume y redacta correos con modelos de IA que, según el desarrollador, se ejecutan en tu Mac."
          },
          {
            "type": "plain-terms",
            "text": "Añades cada cuenta con una contraseña de aplicación, Inboxly descarga sus modelos una sola vez y después prioriza los correos que necesitan respuesta, encuentra correos por significado y escribe resúmenes y borradores. Según el desarrollador, por defecto el correo solo va entre tu Mac y tus servidores de correo; un modelo remoto es opcional y PromptQuorum no verificó ninguna de estas afirmaciones."
          }
        ],
        "items": [
          "Beta 0.1.0-beta.15 (20 de diciembre de 2026) para Mac con Apple silicon y macOS 15 o posterior; interfaz en inglés y chino simplificado.",
          "Código cerrado; 15 días de prueba gratuita en cada Mac y después una licencia de pago único de 8,99 $ (2 Mac) o 11,99 $ (3 Mac), con actualizaciones incluidas.",
          "La búsqueda por significado necesita unos 1,3 GB y el modelo de escritura unos 2,3 GB más; el desarrollador recomienda 16 GB de memoria y dice que 8 GB bastan con un modelo más ligero.",
          "El inicio de sesión usa contraseñas de aplicación o códigos de autorización, aún sin Outlook ni Exchange. Un modelo remoto (registro de cambios) y el modo desarrollador para agentes de IA son opcionales; el desarrollador dice que el contenido del agente va al proveedor de IA del agente."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Inboxly",
        "content": [
          "**Descarga Inboxly desde el sitio web de ActNow; la prueba empieza al abrir la app por primera vez.** La documentación de instalación describe un .dmg firmado y notarizado por Apple que se arrastra a Aplicaciones."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[actnow.dev/inboxly](https://actnow.dev/inboxly)"
          },
          {
            "Elemento": "Descarga para Mac",
            "Enlace": "[Descarga para Mac](https://actnow.dev/download/inboxly)"
          },
          {
            "Elemento": "Precios",
            "Enlace": "[Precios](https://actnow.dev/pricing)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://actnow.dev/docs/inboxly)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://actnow.dev/legal/privacy)"
          },
          {
            "Elemento": "Términos",
            "Enlace": "[Términos](https://actnow.dev/legal/terms)"
          },
          {
            "Elemento": "Registro de cambios",
            "Enlace": "[Registro de cambios](https://actnow.dev/inboxly/changelog)"
          }
        ],
        "note": "El desarrollador indica 15 días de prueba gratuita en cada Mac y después una licencia de pago único, y califica la versión 0.1.0-beta.15 de beta. La página de descarga y la documentación de instalación dicen que las descargas requieren una cuenta gratuita de ActNow; la app en sí no tiene inicio de sesión."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Inboxly"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Inboxly": "0.1.0-beta.15 (beta)"
          },
          {
            "Atributo": "Publicada",
            "Inboxly": "20 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "Inboxly": "Versión del 20 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Inboxly": "Propietaria, código cerrado"
          },
          {
            "Atributo": "Plataforma",
            "Inboxly": "macOS 15+, Apple silicon"
          },
          {
            "Atributo": "Prueba",
            "Inboxly": "15 días por Mac"
          },
          {
            "Atributo": "Precio",
            "Inboxly": "8,99 $ (2 Mac) / 11,99 $ (3 Mac)"
          },
          {
            "Atributo": "Desarrollador",
            "Inboxly": "ActNow (vende ActionNow, LLC)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-inboxly",
        "title": "Qué hace Inboxly",
        "content": [
          "**Inboxly reúne Gmail, iCloud, Yahoo, Fastmail, QQ Mail, NetEase 163/126, Aliyun, Tencent Exmail y cualquier servidor IMAP en una bandeja y usa IA para poner primero el correo que te necesita.** Según el desarrollador, el correo se ordena en Principal, Novedades y Promociones, una vista Por responder conserva solo el correo que espera tu respuesta con etiquetas como plazo, reunión, contacto en frío o sospechoso, y el Inicio muestra un resumen del día cuyas líneas enlazan con su correo de origen.",
          "El desarrollador describe además resúmenes de una línea de las conversaciones con puntos clave, traducción párrafo a párrafo, búsqueda por significado que incluye el texto de los adjuntos y los PDF escaneados, una paleta «Pregunta a tu buzón» que cita los mensajes que leyó y «Redactar con IA», que convierte una frase en una respuesta con marcadores para los datos que desconoce. Otras funciones son un panel en el notch y la barra de menús para códigos de acceso, posponer, envío programado, baja segura de listas, Spotlight y widgets."
        ]
      },
      "details": {
        "id": "models-and-ai",
        "title": "Modelos y funciones de IA",
        "content": [
          "**Inboxly usa Apple Intelligence o la traducción de Apple cuando las eliges y, si no, los modelos compartidos de ActNow: EmbeddingGemma 2 para la búsqueda por significado y Qwen3 4B para escribir, o el más ligero Qwen3.5 2B en Mac de 8 GB.** Según la documentación, los modelos se descargan una vez en una carpeta compartida de ActNow que reutilizan las demás apps del desarrollador y, ya en caché, la clasificación, el resumen del día y la búsqueda funcionan sin conexión.",
          "PromptQuorum no instaló la app ni ejecutó los modelos. Los términos indican que los modelos que descargan las apps conservan sus propias licencias. La página de inicio, la documentación, la política de privacidad y el registro de cambios de 0.1.0-beta.14 describen además un modelo remoto opcional en los ajustes, desactivado por defecto."
        ],
        "columns": [
          "Parte",
          "Según el desarrollador"
        ],
        "rows": [
          {
            "Parte": "Búsqueda por significado",
            "Según el desarrollador": "EmbeddingGemma 2; unos 1,3 GB"
          },
          {
            "Parte": "Modelo de escritura",
            "Según el desarrollador": "Qwen3 4B; Qwen3.5 2B con 8 GB"
          },
          {
            "Parte": "Tamaño del modelo",
            "Según el desarrollador": "Unos 2,3 GB más"
          },
          {
            "Parte": "Opciones de Apple",
            "Según el desarrollador": "Apple Intelligence, traducción de Apple"
          },
          {
            "Parte": "Memoria",
            "Según el desarrollador": "16 GB recomendados; 8 GB bastan"
          },
          {
            "Parte": "Modelo remoto",
            "Según el desarrollador": "Opcional, p. ej. DeepSeek; con permiso"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad, red y agentes",
        "content": [
          "**Según el desarrollador, Inboxly habla directamente con tus servidores de correo, ningún servidor de ActNow queda en medio y los modelos se ejecutan en el Mac.** La política de privacidad enumera a qué más se conecta la app; PromptQuorum no inspeccionó el tráfico de red ni verificó estas afirmaciones."
        ],
        "items": [
          "Correo e inicio de sesión: la app se conecta por IMAP y SMTP con una contraseña de aplicación o un código de autorización por proveedor, y la documentación indica que aún no hay inicio de sesión OAuth para Outlook o Exchange. Las páginas consultadas no dicen dónde se guardan las contraseñas de aplicación.",
          "Otras conexiones: además de tus servidores de correo, el desarrollador indica la descarga de modelos, la búsqueda de actualizaciones, las comprobaciones de prueba o licencia en actnow.dev, la localización de los servidores de correo de un proveedor desconocido, los logotipos de empresas desde sus propios sitios, las imágenes remotas en correos de confianza y, cuando lo pides, la baja con un clic; los logotipos y las imágenes se pueden desactivar.",
          "Prueba y licencia: según la política de privacidad, una prueba envía a actnow.dev la app, su versión, la hora de inicio y un identificador del ordenador con hash unidireccional; un código de licencia se comprueba cada semana más o menos con el código, la versión de la app, el nombre y el identificador de modelo del Mac, la versión de macOS y el identificador con hash, y nada sobre tus archivos.",
          "Analítica y diagnósticos: la política dice que las apps no recopilan estadísticas de uso ni envían informes de fallos por sí solas; los diagnósticos y los comentarios solo salen cuando los envías, tras quitar direcciones y otros datos personales.",
          "Modelo remoto opcional: desactivado por defecto. La documentación y la política de privacidad dicen que, al activarlo, los fragmentos de correos, borradores y preguntas que necesitan las funciones de IA van al proveedor elegido, también en tareas en segundo plano como los resúmenes. El registro de cambios dice que requiere consentimiento explícito, guarda las claves de API en el llavero de macOS y no envía códigos ni enlaces de acceso.",
          "El modo desarrollador para agentes de IA está desactivado por defecto; según el desarrollador, lo que lee un agente va al proveedor de IA del agente según sus términos, y el registro de cambios dice que los agentes no pueden enviar correo sin tu clic en Inboxly.",
          "Lectura del correo: el desarrollador dice que el correo HTML se carga sin scripts, las imágenes remotas solo se cargan de remitentes de confianza, se eliminan los rastreadores, el correo con aspecto de phishing nunca se resume y se bloquean los programas disfrazados. PromptQuorum no probó estas protecciones."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Inboxly frente a alternativas",
        "content": [
          "Estas herramientas de correo y asistentes de email también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Inboxly",
            "Elígela si": "Quieres un cliente de correo para Mac con IA que se ejecuta en el Mac por defecto",
            "Precio": "Prueba de 15 días; licencia única"
          },
          {
            "Herramienta": "[Local AI Mail](/es/power-local-llm/local-ai-mail-review)",
            "Elígela si": "Quieres un cliente de correo para Android con IA en el dispositivo y Gemini opcional",
            "Precio": "De pago; licencia sin indicar"
          },
          {
            "Herramienta": "[Inbox Zero](/es/power-local-llm/inbox-zero-review)",
            "Elígela si": "Quieres un asistente de correo de código abierto, alojado o autoalojado",
            "Precio": "Freemium; AGPL-3.0 más términos"
          },
          {
            "Herramienta": "[Agentic Inbox](/es/power-local-llm/agentic-inbox-review)",
            "Elígela si": "Quieres un agente de correo autoalojado en tu propia cuenta de Cloudflare",
            "Precio": "Gratis; Apache-2.0"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Del desarrollador",
        "content": [
          "York, de ActNow, envió esta nota el 29 de diciembre de 2026. Son las palabras del desarrollador, no una valoración independiente de PromptQuorum. El 1 de enero de 2027, York envió los precios actuales.",
          "“Inboxly reúne Gmail, iCloud y cualquier cuenta IMAP en una sola bandeja y pone primero el correo que necesita respuesta. Su IA se ejecuta por defecto en tu Mac. Todavía está en beta.”"
        ],
        "note": "— York (ActNow), desarrollador de Inboxly"
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Inboxly es gratis?",
            "a": "Solo durante la prueba, según el desarrollador. Inboxly es gratis 15 días en cada Mac sin introducir nada y después necesita una licencia de pago único que la página de precios indica en 8,99 $ para 2 Mac o 11,99 $ para 3 Mac, con actualizaciones incluidas y sin suscripción. Se ofrece un reembolso en los 14 días siguientes. Según el desarrollador, los impuestos se muestran al pagar. Los precios en tu país pueden variar según impuestos locales."
          },
          {
            "q": "¿Mi correo se sube a algún sitio?",
            "a": "Según el desarrollador, no por defecto: el correo va entre tu Mac y tus servidores de correo, nunca por los de ActNow, y los modelos se ejecutan en el Mac. Dos funciones, ambas desactivadas hasta que las actives, envían correo a otro sitio: un modelo de IA remoto como DeepSeek, que recibe los fragmentos que necesita su IA, y el modo desarrollador, que permite que un agente de IA que conectes lea el correo, que entonces va al proveedor de IA de ese agente. PromptQuorum no inspeccionó el tráfico de red."
          },
          {
            "q": "¿Qué cuentas e idiomas admite?",
            "a": "Gmail, iCloud, Yahoo, AOL, Fastmail, Zoho, GMX, Proton Mail (mediante su Bridge), QQ Mail, NetEase 163/126, Aliyun, Tencent Exmail y cualquier servidor IMAP, con contraseña de aplicación o código de autorización; el inicio de sesión de Outlook y Exchange aún no está disponible. La interfaz está en inglés y chino simplificado, y el desarrollador describe búsquedas en chino o inglés. Las páginas consultadas no mencionan otros idiomas de interfaz o de búsqueda."
          },
          {
            "q": "¿Necesito Apple Intelligence?",
            "a": "No, según el desarrollador. Sin ella, el modelo de escritura compartido de ActNow (Qwen3 4B, o Qwen3.5 2B en Mac de 8 GB) escribe en el Mac, y la búsqueda por significado (EmbeddingGemma 2) funciona en ambos casos. Los modelos se comparten con las demás apps del desarrollador, así que un Mac que ya los tiene no vuelve a descargarlos."
          },
          {
            "q": "¿Pueden los agentes de IA usar mi correo?",
            "a": "Según el desarrollador, sí en el modo desarrollador, desactivado por defecto: agentes como Codex o Claude pueden trabajar con tu correo mediante MCP y, según el registro de cambios, no pueden enviar correo sin tu clic en Inboxly. Lo que lee el agente va al proveedor de IA del agente según sus términos. PromptQuorum no probó la función."
          },
          {
            "q": "¿Funciona en Windows, Mac con Intel o iPhone?",
            "a": "Por ahora no, según el desarrollador. Las páginas consultadas exigen macOS 15 o posterior en Apple silicon (M1 o posterior) y no mencionan versión para Windows, Mac con Intel ni iPhone."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Inboxly encaja con usuarios de Mac con Apple silicon y macOS 15 o posterior que gestionan varias cuentas de correo, incluidas QQ Mail, 163 o IMAP simple, y quieren clasificación con IA, búsqueda por significado, resúmenes y borradores de modelos que, según el desarrollador, se ejecutan en el Mac, y que aceptan una beta de código cerrado con licencia única tras 15 días de prueba.",
          "Las reservas: es software beta que el desarrollador ofrece tal cual, el inicio de sesión depende de contraseñas de aplicación sin Outlook ni Exchange, la primera descarga de modelos es de unos 1,3 GB y el modelo de escritura añade unos 2,3 GB, el modelo remoto opcional, desactivado por defecto, envía fragmentos de correo al proveedor que elijas, las afirmaciones de privacidad y de procesamiento local son del propio desarrollador y PromptQuorum no probó la app en la práctica."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Página de inicio de Inboxly](https://actnow.dev/inboxly) — resumen del producto, requisitos y preguntas frecuentes.",
          "[Precios](https://actnow.dev/pricing) — prueba, precios de licencia, reembolso.",
          "[Página de descarga](https://actnow.dev/download/inboxly) — requisito de plataforma y nota sobre la cuenta.",
          "[Registro de cambios](https://actnow.dev/inboxly/changelog) — fechas de versiones, modelo remoto opcional, modo desarrollador.",
          "[Política de privacidad](https://actnow.dev/legal/privacy) — qué envían las apps y a quién.",
          "[Términos](https://actnow.dev/legal/terms) — licencia, vendedor, provisión tal cual.",
          "[Documentación de IA local y búsqueda](https://actnow.dev/docs/inboxly/local-ai-and-search) — modelos y funciones de IA.",
          "[Documentación de cuentas y correo](https://actnow.dev/docs/inboxly/accounts-and-mail) — proveedores e inicio de sesión.",
          "[Documentación de instalación](https://actnow.dev/docs/installation) — .dmg, notarización, requisitos.",
          "[Documentación de modelos locales y privacidad](https://actnow.dev/docs/privacy-and-models) — qué se queda en el Mac.",
          "[ActNow](https://actnow.dev) — sitio del desarrollador con sus apps para Mac."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de Refto](/es/power-local-llm/refto-review) — la app para Mac y Windows del mismo desarrollador que encuentra imágenes, vídeos y PDF por su contenido.",
          "[Reseña de Local AI Mail](/es/power-local-llm/local-ai-mail-review) — un cliente de correo para Android con IA en el dispositivo.",
          "[Reseña de Inbox Zero](/es/power-local-llm/inbox-zero-review) — un asistente de correo de código abierto, alojado o autoalojado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/inboxly-review-hero-fr.webp",
    "title": "Test d’Inboxly : appli de messagerie Mac avec IA locale pour trier, chercher et rédiger",
    "seoTitle": "Test d’Inboxly : messagerie Mac avec recherche IA locale",
    "intro": "Inboxly est une appli de messagerie Mac de l’éditeur ActNow qui réunit Gmail, iCloud, QQ Mail, 163 et tout compte IMAP dans une seule boîte et trie, recherche, résume, traduit et rédige les e-mails avec de l’IA. Selon l’éditeur, les modèles s’exécutent par défaut sur le Mac et vos e-mails ne passent jamais par les serveurs de l’éditeur ; un modèle d’IA distant est facultatif. C’est une bêta pour Apple silicon avec 15 jours d’essai gratuit et une licence payante à achat unique. Ce test couvre l’IA, la confidentialité, les comptes, le prix et les limites.",
    "metaDescription": "Inboxly est une bêta de messagerie Mac dont l’IA, selon l’éditeur, s’exécute par défaut sur le Mac. Comptes, prix et confidentialité vérifiés.",
    "twitterDescription": "Test d’Inboxly : bêta de messagerie Mac qui trie, cherche et rédige avec des modèles d’IA qui, selon l’éditeur, s’exécutent sur le Mac ; modèle distant facultatif dans le journal des modifications. Non testée en pratique.",
    "audience": "Utilisateurs de Mac avec Apple silicon et plusieurs comptes e-mail qui veulent trier, chercher et rédiger avec de l’IA sans service de messagerie dans le cloud, et qui ont besoin des faits sur les comptes, les modèles, la confidentialité, le prix et la bêta.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Inboxly review",
    "targetKeywords": [
      "test inboxly",
      "appli e-mail mac avec ia locale",
      "client mail ia mac",
      "recherche sémantique e-mail mac",
      "appli mail mac mot de passe d’application imap"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Inboxly est une appli de messagerie Mac (bêta, Apple silicon, macOS 15 ou ultérieur) qui réunit Gmail, iCloud, QQ Mail, 163 et tout compte IMAP dans une boîte et trie, recherche, résume, traduit et rédige les e-mails avec de l’IA ; selon l’éditeur, les modèles s’exécutent par défaut sur le Mac et vos e-mails ne passent jamais par les serveurs de l’éditeur ; un modèle distant comme DeepSeek est facultatif.** Elle est à code fermé, se connecte avec des mots de passe d’application et offre 15 jours d’essai gratuit, puis une licence à achat unique. Ce test repose sur les pages et la documentation de l’éditeur, pas sur un test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Inboxly exécute-t-elle son IA sur le Mac ?",
        "answer": "Oui par défaut, selon l’éditeur. La page d’accueil, la documentation et la politique de confidentialité disent que le tri, la recherche par le sens, les résumés, la traduction et les brouillons viennent de modèles sur le Mac (Apple Intelligence, la traduction d’Apple ou les modèles partagés d’ActNow) et que vos e-mails ne passent jamais par les serveurs d’ActNow. Elles décrivent aussi une option, désactivée par défaut, pour utiliser un modèle distant comme DeepSeek ; si vous l’activez, des extraits d’e-mails, des brouillons et des questions partent chez le fournisseur choisi.",
        "bullets": [
          "Code fermé ; 15 jours d’essai gratuit sur chaque Mac, puis une licence à achat unique. Les modèles locaux sont la valeur par défaut ; un modèle distant est facultatif.",
          "macOS 15 ou ultérieur sur Apple silicon ; interface en anglais et en chinois simplifié ; pas encore de connexion pour Outlook ni Exchange.",
          "Dernière version consultée : 0.1.0-beta.15, publiée le 20 décembre 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Inboxly",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’elle fait",
        "anchor": "what-is-inboxly"
      },
      {
        "label": "Modèles et fonctions d’IA",
        "anchor": "models-and-ai"
      },
      {
        "label": "Confidentialité, réseau et agents",
        "anchor": "privacy"
      },
      {
        "label": "Alternatives",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Le mot du développeur",
        "anchor": "from-the-maker"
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
            "text": "Inboxly est une bêta de messagerie Mac qui réunit plusieurs comptes dans une boîte et trie, recherche, résume et rédige les e-mails avec des modèles d’IA qui, selon l’éditeur, s’exécutent sur votre Mac."
          },
          {
            "type": "plain-terms",
            "text": "Vous ajoutez chaque compte avec un mot de passe d’application, Inboxly télécharge ses modèles une seule fois, puis fait remonter les e-mails qui attendent une réponse, retrouve les messages par leur sens et écrit résumés et brouillons. Selon l’éditeur, le courrier circule par défaut uniquement entre votre Mac et vos serveurs de messagerie ; un modèle distant est facultatif, et PromptQuorum n’a vérifié aucune de ces affirmations."
          }
        ],
        "items": [
          "Bêta 0.1.0-beta.15 (20 décembre 2026) pour les Mac Apple silicon sous macOS 15 ou ultérieur ; interface en anglais et en chinois simplifié.",
          "Code fermé ; 15 jours d’essai gratuit sur chaque Mac, puis une licence à achat unique à 8,99 $ (2 Mac) ou 11,99 $ (3 Mac), mises à jour incluses.",
          "La recherche par le sens demande environ 1,3 Go et le modèle d’écriture environ 2,3 Go de plus ; l’éditeur recommande 16 Go de mémoire et dit que 8 Go suffisent avec un modèle plus léger.",
          "La connexion se fait avec des mots de passe d’application ou des codes d’autorisation, sans Outlook ni Exchange pour l’instant. Un modèle distant (journal des modifications) et le mode développeur pour les agents d’IA sont facultatifs ; l’éditeur dit que le contenu lu par l’agent va au fournisseur d’IA de l’agent."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Inboxly",
        "content": [
          "**Téléchargez Inboxly depuis le site d’ActNow ; l’essai démarre au premier lancement de l’appli.** La documentation d’installation décrit un fichier .dmg signé et notarisé par Apple, à glisser dans Applications."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[actnow.dev/inboxly](https://actnow.dev/inboxly)"
          },
          {
            "Élément": "Téléchargement Mac",
            "Lien": "[Téléchargement Mac](https://actnow.dev/download/inboxly)"
          },
          {
            "Élément": "Tarifs",
            "Lien": "[Tarifs](https://actnow.dev/pricing)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://actnow.dev/docs/inboxly)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://actnow.dev/legal/privacy)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions](https://actnow.dev/legal/terms)"
          },
          {
            "Élément": "Journal des modifications",
            "Lien": "[Journal des modifications](https://actnow.dev/inboxly/changelog)"
          }
        ],
        "note": "L’éditeur indique 15 jours d’essai gratuit sur chaque Mac, puis une licence à achat unique, et qualifie la version 0.1.0-beta.15 de bêta. La page de téléchargement et la documentation d’installation indiquent que les téléchargements exigent un compte ActNow gratuit ; l’appli elle-même n’a pas de connexion à un compte."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Inboxly"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Inboxly": "0.1.0-beta.15 (bêta)"
          },
          {
            "Attribut": "Publiée",
            "Inboxly": "20 décembre 2026"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Inboxly": "Version du 20 décembre 2026"
          },
          {
            "Attribut": "Licence",
            "Inboxly": "Propriétaire, code fermé"
          },
          {
            "Attribut": "Plateforme",
            "Inboxly": "macOS 15+, Apple silicon"
          },
          {
            "Attribut": "Essai",
            "Inboxly": "15 jours par Mac"
          },
          {
            "Attribut": "Prix",
            "Inboxly": "8,99 $ (2 Mac) / 11,99 $ (3 Mac)"
          },
          {
            "Attribut": "Éditeur",
            "Inboxly": "ActNow (vendue par ActionNow, LLC)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-inboxly",
        "title": "Ce que fait Inboxly",
        "content": [
          "**Inboxly réunit Gmail, iCloud, Yahoo, Fastmail, QQ Mail, NetEase 163/126, Aliyun, Tencent Exmail et tout serveur IMAP dans une boîte et utilise l’IA pour placer en tête les e-mails qui vous concernent.** Selon l’éditeur, le courrier est trié en Principal, Mises à jour et Promotions, une vue À répondre ne garde que les messages qui attendent votre réponse avec des étiquettes comme échéance, réunion, prospection à froid ou suspect, et l’accueil affiche un point du jour dont chaque ligne renvoie à son e-mail d’origine.",
          "L’éditeur décrit aussi des résumés d’une ligne des conversations avec points clés, une traduction paragraphe par paragraphe, une recherche par le sens qui inclut le texte des pièces jointes et des PDF numérisés, une palette « Interroger votre boîte » qui cite les messages lus, et « Rédiger avec l’IA », qui transforme une phrase en réponse avec des marqueurs pour les détails inconnus. D’autres fonctions : un panneau dans l’encoche et la barre des menus pour les codes de connexion, le report, l’envoi différé, le désabonnement sécurisé, Spotlight et les widgets."
        ]
      },
      "details": {
        "id": "models-and-ai",
        "title": "Modèles et fonctions d’IA",
        "content": [
          "**Inboxly utilise Apple Intelligence ou la traduction d’Apple si vous les choisissez et sinon les modèles partagés d’ActNow : EmbeddingGemma 2 pour la recherche par le sens et Qwen3 4B pour l’écriture, ou le plus léger Qwen3.5 2B sur les Mac de 8 Go.** Selon la documentation, les modèles se téléchargent une fois dans un dossier ActNow partagé que réutilisent les autres applis de l’éditeur, et une fois en cache, le tri, le point du jour et la recherche fonctionnent hors ligne.",
          "PromptQuorum n’a pas installé l’appli ni exécuté les modèles. Les conditions précisent que les modèles téléchargés par les applis gardent leurs propres licences. La page d’accueil, la documentation, la politique de confidentialité et le journal des modifications de 0.1.0-beta.14 décrivent aussi un modèle distant facultatif dans les réglages, désactivé par défaut."
        ],
        "columns": [
          "Élément",
          "Selon l’éditeur"
        ],
        "rows": [
          {
            "Élément": "Recherche par le sens",
            "Selon l’éditeur": "EmbeddingGemma 2 ; environ 1,3 Go"
          },
          {
            "Élément": "Modèle d’écriture",
            "Selon l’éditeur": "Qwen3 4B ; Qwen3.5 2B avec 8 Go"
          },
          {
            "Élément": "Taille du modèle",
            "Selon l’éditeur": "Environ 2,3 Go de plus"
          },
          {
            "Élément": "Options Apple",
            "Selon l’éditeur": "Apple Intelligence, traduction d’Apple"
          },
          {
            "Élément": "Mémoire",
            "Selon l’éditeur": "16 Go conseillés ; 8 Go suffisent"
          },
          {
            "Élément": "Modèle distant",
            "Selon l’éditeur": "Facultatif, ex. DeepSeek ; avec accord"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité, réseau et agents",
        "content": [
          "**Selon l’éditeur, Inboxly parle directement à vos serveurs de messagerie, aucun serveur d’ActNow ne s’interpose et les modèles s’exécutent sur le Mac.** La politique de confidentialité énumère les autres connexions de l’appli ; PromptQuorum n’a pas inspecté le trafic réseau ni vérifié ces affirmations."
        ],
        "items": [
          "Courrier et connexion : l’appli se connecte en IMAP et SMTP avec un mot de passe d’application ou un code d’autorisation par fournisseur, et la documentation indique qu’il n’y a pas encore de connexion OAuth pour Outlook ou Exchange. Les pages consultées ne disent pas où sont stockés les mots de passe d’application.",
          "Autres connexions : en dehors de vos serveurs de messagerie, l’éditeur cite le téléchargement des modèles, la recherche de mises à jour, les vérifications d’essai ou de licence sur actnow.dev, la recherche des serveurs d’un fournisseur inconnu, les logos d’entreprises pris sur leurs propres sites, les images distantes dans les e-mails de confiance et, à votre demande, le désabonnement en un clic ; les logos et les images peuvent être désactivés.",
          "Essai et licence : selon la politique de confidentialité, un essai envoie à actnow.dev l’appli, sa version, l’heure de début et un identifiant de l’ordinateur haché à sens unique ; un code de licence est vérifié environ chaque semaine avec le code, la version de l’appli, le nom et l’identifiant de modèle du Mac, la version de macOS et l’identifiant haché, et rien sur vos fichiers.",
          "Statistiques et diagnostics : la politique dit que les applis ne collectent pas de statistiques d’usage et n’envoient pas d’elles-mêmes de rapports de plantage ; les diagnostics et les commentaires ne partent que lorsque vous les envoyez, après suppression des adresses et d’autres données personnelles.",
          "Modèle distant facultatif : désactivé par défaut. La documentation et la politique de confidentialité disent qu’une fois activé, les extraits d’e-mails, brouillons et questions nécessaires aux fonctions d’IA partent chez le fournisseur choisi, y compris pour les tâches en arrière-plan comme les résumés. Le journal des modifications dit qu’il exige un consentement explicite, garde les clés d’API dans le trousseau macOS et n’envoie ni codes ni liens de connexion.",
          "Le mode développeur pour les agents d’IA est désactivé par défaut ; selon l’éditeur, ce qu’un agent lit va au fournisseur d’IA de l’agent selon ses conditions, et le journal des modifications dit que les agents ne peuvent pas envoyer de courrier sans votre clic dans Inboxly.",
          "Lecture du courrier : l’éditeur dit que le courrier HTML s’affiche sans scripts, que les images distantes ne se chargent que depuis des expéditeurs de confiance, que les traqueurs sont retirés, que le courrier ressemblant à du phishing n’est jamais résumé et que les programmes déguisés sont bloqués. PromptQuorum n’a pas testé ces protections."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Inboxly face aux alternatives",
        "content": [
          "Ces outils de messagerie et assistants e-mail figurent aussi dans l’annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Inboxly",
            "À choisir si": "Vous voulez un client de messagerie Mac dont l’IA s’exécute par défaut sur le Mac",
            "Prix": "Essai 15 jours ; licence unique"
          },
          {
            "Outil": "[Local AI Mail](/fr/power-local-llm/local-ai-mail-review)",
            "À choisir si": "Vous voulez un client de messagerie Android avec IA sur l’appareil et Gemini facultatif",
            "Prix": "Payant ; licence non indiquée"
          },
          {
            "Outil": "[Inbox Zero](/fr/power-local-llm/inbox-zero-review)",
            "À choisir si": "Vous voulez un assistant e-mail open source, hébergé ou auto-hébergé",
            "Prix": "Freemium ; AGPL-3.0 plus conditions"
          },
          {
            "Outil": "[Agentic Inbox](/fr/power-local-llm/agentic-inbox-review)",
            "À choisir si": "Vous voulez un agent e-mail auto-hébergé sur votre propre compte Cloudflare",
            "Prix": "Gratuit ; Apache-2.0"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Le mot du développeur",
        "content": [
          "York, d’ActNow, a envoyé cette note le 29 décembre 2026. Ce sont les mots du développeur, et non une évaluation indépendante de PromptQuorum. Le 1er janvier 2027, York a envoyé les prix actuels.",
          "“Inboxly réunit Gmail, iCloud et tout compte IMAP dans une seule boîte de réception et place en tête les e-mails qui attendent une réponse. Son IA s’exécute par défaut sur votre Mac. Elle est encore en bêta.”"
        ],
        "note": "— York (ActNow), développeur d’Inboxly"
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Inboxly est-elle gratuite ?",
            "a": "Seulement pendant l’essai, selon l’éditeur. Inboxly est gratuite 15 jours sur chaque Mac sans rien saisir, puis nécessite une licence à achat unique que la page des tarifs indique à 8,99 $ pour 2 Mac ou 11,99 $ pour 3 Mac, mises à jour incluses et sans abonnement. Un remboursement est proposé dans les 14 jours. Selon l’éditeur, les taxes s’affichent au paiement. Prix en dollars US ; les prix en France peuvent varier."
          },
          {
            "q": "Mon courrier est-il envoyé quelque part ?",
            "a": "Selon l’éditeur, pas par défaut : le courrier circule entre votre Mac et vos serveurs de messagerie, jamais par ceux d’ActNow, et les modèles s’exécutent sur le Mac. Deux fonctions, désactivées tant que vous ne les activez pas, envoient du courrier ailleurs : un modèle d’IA distant comme DeepSeek, qui reçoit les extraits nécessaires à son IA, et le mode développeur, qui laisse un agent d’IA que vous connectez lire le courrier, qui part alors chez le fournisseur d’IA de cet agent. PromptQuorum n’a pas inspecté le trafic réseau."
          },
          {
            "q": "Quels comptes et quelles langues sont pris en charge ?",
            "a": "Gmail, iCloud, Yahoo, AOL, Fastmail, Zoho, GMX, Proton Mail (via son Bridge), QQ Mail, NetEase 163/126, Aliyun, Tencent Exmail et tout serveur IMAP, avec un mot de passe d’application ou un code d’autorisation ; la connexion Outlook et Exchange n’est pas encore disponible. L’interface est en anglais et en chinois simplifié, et l’éditeur décrit des recherches en chinois ou en anglais. Les pages consultées ne citent aucune autre langue d’interface ou de recherche."
          },
          {
            "q": "Faut-il Apple Intelligence ?",
            "a": "Non, selon l’éditeur. Sans elle, le modèle d’écriture partagé d’ActNow (Qwen3 4B, ou Qwen3.5 2B sur les Mac de 8 Go) écrit sur le Mac, et la recherche par le sens (EmbeddingGemma 2) fonctionne dans les deux cas. Les modèles sont partagés avec les autres applis de l’éditeur : un Mac qui les a déjà ne les retélécharge pas."
          },
          {
            "q": "Les agents d’IA peuvent-ils utiliser mon courrier ?",
            "a": "Selon l’éditeur, oui en mode développeur, désactivé par défaut : des agents comme Codex ou Claude peuvent travailler avec votre courrier via MCP et, selon le journal des modifications, ne peuvent pas envoyer de courrier sans votre clic dans Inboxly. Ce que l’agent lit va au fournisseur d’IA de l’agent selon ses conditions. PromptQuorum n’a pas testé la fonction."
          },
          {
            "q": "Fonctionne-t-elle sous Windows, sur Mac Intel ou iPhone ?",
            "a": "Pas pour l’instant, selon l’éditeur. Les pages consultées exigent macOS 15 ou ultérieur sur Apple silicon (M1 ou ultérieur) et ne mentionnent aucune version pour Windows, Mac Intel ou iPhone."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Inboxly convient aux utilisateurs de Mac Apple silicon sous macOS 15 ou ultérieur qui gèrent plusieurs comptes e-mail, dont QQ Mail, 163 ou un simple IMAP, et veulent un tri par IA, une recherche par le sens, des résumés et des brouillons issus de modèles qui, selon l’éditeur, s’exécutent sur le Mac, et qui acceptent une bêta à code fermé avec licence unique après 15 jours d’essai.",
          "Les réserves : c’est un logiciel bêta que l’éditeur fournit tel quel, la connexion repose sur des mots de passe d’application sans Outlook ni Exchange, le premier téléchargement de modèles représente environ 1,3 Go et le modèle d’écriture environ 2,3 Go de plus, le modèle distant facultatif, désactivé par défaut, envoie des extraits d’e-mails au fournisseur de votre choix, les affirmations sur la confidentialité et le traitement local sont celles de l’éditeur, et PromptQuorum n’a pas testé l’appli en pratique."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Page d’accueil d’Inboxly](https://actnow.dev/inboxly) — présentation du produit, prérequis et FAQ.",
          "[Tarifs](https://actnow.dev/pricing) — essai, prix de la licence, remboursement.",
          "[Page de téléchargement](https://actnow.dev/download/inboxly) — prérequis de plateforme et remarque sur le compte.",
          "[Journal des modifications](https://actnow.dev/inboxly/changelog) — dates des versions, modèle distant facultatif, mode développeur.",
          "[Politique de confidentialité](https://actnow.dev/legal/privacy) — ce que les applis envoient et à qui.",
          "[Conditions](https://actnow.dev/legal/terms) — licence, vendeur, fourniture en l’état.",
          "[Documentation IA locale et recherche](https://actnow.dev/docs/inboxly/local-ai-and-search) — modèles et fonctions d’IA.",
          "[Documentation comptes et messagerie](https://actnow.dev/docs/inboxly/accounts-and-mail) — fournisseurs et connexion.",
          "[Documentation d’installation](https://actnow.dev/docs/installation) — .dmg, notarisation, prérequis.",
          "[Documentation modèles locaux et confidentialité](https://actnow.dev/docs/privacy-and-models) — ce qui reste sur le Mac.",
          "[ActNow](https://actnow.dev) — site de l’éditeur avec ses applis Mac."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Test de Refto](/fr/power-local-llm/refto-review) — l’appli Mac et Windows du même éditeur qui retrouve images, vidéos et PDF par leur contenu.",
          "[Test de Local AI Mail](/fr/power-local-llm/local-ai-mail-review) — un client de messagerie Android avec IA sur l’appareil.",
          "[Test d’Inbox Zero](/fr/power-local-llm/inbox-zero-review) — un assistant e-mail open source, hébergé ou auto-hébergé.",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/inboxly-review-hero-ja.webp",
    "title": "Inboxlyレビュー：ローカルAIで仕分け・検索・下書きができるMacメールアプリ",
    "seoTitle": "Inboxlyレビュー：ローカルAI搭載のMacメールアプリ",
    "intro": "Inboxlyは、メーカーActNowが公開するMac向けメールアプリです。Gmail、iCloud、QQ Mail、163、任意のIMAPアカウントを1つの受信箱にまとめ、AIでメールの仕分け、検索、要約、翻訳、下書きを行います。メーカーによると、モデルは標準でMac上で動作し、メールがメーカーのサーバーを経由することはありません。リモートAIモデルは任意です。Apple silicon向けのベータ版で、15日間の無料試用と買い切りの有料ライセンスがあります。このレビューではAI、プライバシー、アカウント、料金、制約を扱います。",
    "metaDescription": "InboxlyはMac向けメールのベータ版で、メーカーによるとAIは標準でMac上で動作。アカウント、料金、プライバシー、任意のリモートモデルを確認しました。",
    "twitterDescription": "Inboxlyレビュー：メーカーによるとMac上で動くAIモデルで仕分け・検索・下書きを行うMacメールのベータ版。変更履歴に任意のリモートモデルあり。実機検証なし。",
    "audience": "複数のメールアカウントを使うApple silicon搭載Macのユーザーで、クラウドのメールサービスを使わずにAIによる仕分け、検索、下書きを求め、アカウント、モデル、プライバシー、料金、ベータ版に関する事実を知りたい方。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Inboxly review",
    "targetKeywords": [
      "inboxly レビュー",
      "mac メールアプリ ローカルai",
      "ai メールクライアント mac",
      "メール 意味検索 mac",
      "mac メール アプリパスワード imap"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Inboxlyは、Gmail、iCloud、QQ Mail、163、任意のIMAPアカウントを1つの受信箱にまとめ、AIでメールを仕分け・検索・要約・翻訳・下書きするMacメールアプリ（ベータ版、Apple silicon、macOS 15以降）です。メーカーによると、モデルは標準でMac上で動作し、メールがメーカーのサーバーを経由することはありません。DeepSeekなどのリモートモデルは任意です。** クローズドソースで、アプリパスワードでサインインし、15日間の無料試用の後は買い切りライセンスです。このレビューはメーカーのページとドキュメントに基づくもので、実機検証ではありません。",
    "quickAnswerTop": {
      "ja": {
        "question": "InboxlyのAIはMac上で動作しますか？",
        "answer": "メーカーによると、標準ではMac上で動作します。ホームページ、ドキュメント、プライバシーポリシーは、仕分け、意味検索、要約、翻訳、下書きがMac上のモデル（Apple Intelligence、Appleの翻訳、またはActNow共有モデル）によるもので、メールがActNowのサーバーを経由することはないと説明しています。標準でオフのオプションとして、DeepSeekなどのリモートモデルも説明されています。オンにすると、メールの抜粋、下書き、質問は選んだプロバイダーに送られます。",
        "bullets": [
          "クローズドソース。各Macで15日間無料試用、その後は買い切りライセンス。標準はローカルモデルで、リモートモデルは任意。",
          "Apple silicon搭載のmacOS 15以降。画面は英語と簡体字中国語で、OutlookとExchangeのサインインは未対応。",
          "確認した最新リリース：0.1.0-beta.15（2026年12月20日公開）。"
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Inboxlyの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-inboxly"
      },
      {
        "label": "モデルとAI機能",
        "anchor": "models-and-ai"
      },
      {
        "label": "プライバシー、通信、エージェント",
        "anchor": "privacy"
      },
      {
        "label": "代替アプリ",
        "anchor": "vs-alternatives"
      },
      {
        "label": "開発者から",
        "anchor": "from-the-maker"
      },
      {
        "label": "よくある質問",
        "anchor": "faq"
      },
      {
        "label": "総評",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Inboxlyは、複数のアカウントを1つの受信箱にまとめ、メーカーによるとMac上で動作するAIモデルでメールの仕分け・検索・要約・下書きを行うMac向けメールのベータ版です。"
          },
          {
            "type": "plain-terms",
            "text": "各アカウントをアプリパスワードで追加すると、Inboxlyはモデルを一度だけダウンロードし、返信が必要なメールを上位に表示し、意味でメールを探し、要約や下書きを作成します。メーカーによると、標準ではメールはMacとメールサーバーの間だけを通ります。リモートモデルは任意で、PromptQuorumはこれらの説明を検証していません。"
          }
        ],
        "items": [
          "ベータ版0.1.0-beta.15（2026年12月20日）。Apple silicon搭載でmacOS 15以降のMac向け。画面は英語と簡体字中国語。",
          "クローズドソース。各Macで15日間無料試用、その後は2台用$8.99または3台用$11.99の買い切りライセンスで、アップデート込み。",
          "意味検索に約1.3 GB、文章作成モデルにさらに約2.3 GBが必要。メーカーはメモリ16 GBを推奨し、8 GBでも軽量モデルで動作するとしています。",
          "サインインはアプリパスワードまたは認証コードで、OutlookとExchangeは未対応。リモートモデル（変更履歴）とAIエージェント向けの開発者モードは任意で、メーカーによるとエージェントが読んだ内容はそのエージェントのAIプロバイダーに送られます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Inboxlyの入手",
        "content": [
          "**InboxlyはActNowのウェブサイトからダウンロードします。試用はアプリを初めて開いた時点で始まります。** インストールのドキュメントには、署名済みでAppleの公証を受けた.dmgをアプリケーションフォルダにドラッグする方法が記載されています。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "ウェブサイト",
            "リンク": "[actnow.dev/inboxly](https://actnow.dev/inboxly)"
          },
          {
            "項目": "Mac版ダウンロード",
            "リンク": "[Mac版ダウンロード](https://actnow.dev/download/inboxly)"
          },
          {
            "項目": "料金",
            "リンク": "[料金](https://actnow.dev/pricing)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://actnow.dev/docs/inboxly)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://actnow.dev/legal/privacy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://actnow.dev/legal/terms)"
          },
          {
            "項目": "更新履歴",
            "リンク": "[更新履歴](https://actnow.dev/inboxly/changelog)"
          }
        ],
        "note": "メーカーは各Macで15日間の無料試用とその後の買い切りライセンスを案内し、バージョン0.1.0-beta.15をベータ版としています。ダウンロードページとインストールのドキュメントは、ダウンロードには無料のActNowアカウントが必要としています。アプリ自体にサインインはありません。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Inboxly"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Inboxly": "0.1.0-beta.15（ベータ）"
          },
          {
            "項目": "公開日",
            "Inboxly": "2026年12月20日"
          },
          {
            "項目": "最終更新",
            "Inboxly": "2026年12月20日のリリース"
          },
          {
            "項目": "ライセンス",
            "Inboxly": "プロプライエタリ（クローズドソース）"
          },
          {
            "項目": "対応",
            "Inboxly": "macOS 15以降、Apple silicon"
          },
          {
            "項目": "試用",
            "Inboxly": "Macごとに15日間"
          },
          {
            "項目": "料金",
            "Inboxly": "$8.99（2台）／$11.99（3台）"
          },
          {
            "項目": "メーカー",
            "Inboxly": "ActNow（販売元ActionNow, LLC）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-inboxly",
        "title": "Inboxlyでできること",
        "content": [
          "**InboxlyはGmail、iCloud、Yahoo、Fastmail、QQ Mail、NetEase 163/126、Aliyun、Tencent Exmail、任意のIMAPサーバーを1つの受信箱にまとめ、AIで対応が必要なメールを先頭に表示します。** メーカーによると、メールは「メイン」「更新」「プロモーション」に仕分けされ、「要返信」ビューには返信待ちのメールだけが期限、会議、営業メール、不審などのタグ付きで表示され、ホームには各行が元のメールにリンクする「今日のまとめ」が出ます。",
          "メーカーはほかにも、重要点付きの1行要約、段落ごとの翻訳、添付ファイルのテキストやスキャンしたPDFまで含む意味検索、読んだメッセージを引用して答える「メールボックスに質問」パレット、1文から返信を作り不明な点をプレースホルダーにする「AIで下書き」を挙げています。そのほか、ノッチとメニューバーのパネル（認証コード用）、スヌーズ、予約送信、安全な配信停止、Spotlight、ウィジェットがあります。"
        ]
      },
      "details": {
        "id": "models-and-ai",
        "title": "モデルとAI機能",
        "content": [
          "**Inboxlyは、選択した場合はApple IntelligenceやAppleの翻訳を使い、それ以外はActNow共有モデルを使います。意味検索にはEmbeddingGemma 2、文章作成にはQwen3 4B（メモリ8 GBのMacではより軽いQwen3.5 2B）です。** ドキュメントによると、モデルはメーカーの他のアプリと共有されるActNowのフォルダに一度だけダウンロードされ、キャッシュ後は仕分け、今日のまとめ、検索がオフラインで動作します。",
          "PromptQuorumはアプリをインストールしておらず、モデルも実行していません。利用規約は、アプリがダウンロードするモデルにはそれぞれ独自のライセンスがあるとしています。ホームページ、ドキュメント、プライバシーポリシー、0.1.0-beta.14の変更履歴には、設定内の任意のリモートモデル（標準ではオフ）も記載されています。"
        ],
        "columns": [
          "項目",
          "メーカーの説明"
        ],
        "rows": [
          {
            "項目": "意味検索",
            "メーカーの説明": "EmbeddingGemma 2、約1.3 GB"
          },
          {
            "項目": "文章作成モデル",
            "メーカーの説明": "Qwen3 4B、8 GB MacはQwen3.5 2B"
          },
          {
            "項目": "作成モデルの容量",
            "メーカーの説明": "さらに約2.3 GB"
          },
          {
            "項目": "Appleの選択肢",
            "メーカーの説明": "Apple Intelligence、Appleの翻訳"
          },
          {
            "項目": "メモリ",
            "メーカーの説明": "16 GB推奨、8 GBでも動作"
          },
          {
            "項目": "リモートモデル",
            "メーカーの説明": "任意（例：DeepSeek）、同意が必要"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシー、通信、エージェント",
        "content": [
          "**メーカーによると、Inboxlyはメールサーバーと直接通信し、間にActNowのサーバーはなく、モデルはMac上で動作します。** プライバシーポリシーにはほかの接続先が列挙されています。PromptQuorumは通信を検査しておらず、これらの説明を検証していません。"
        ],
        "items": [
          "メールとサインイン：アプリはIMAPとSMTPで、プロバイダーごとのアプリパスワードまたは認証コードを使って接続します。ドキュメントによると、OutlookとExchangeのOAuthサインインは未対応です。アプリパスワードの保存場所は、確認したページには書かれていません。",
          "その他の接続：メールサーバー以外にメーカーが挙げているのは、モデルのダウンロード、アップデート確認、actnow.devでの試用・ライセンス確認、未知のプロバイダーのメールサーバー検索、各社のサイトから取得する企業ロゴ、信頼できるメール内のリモート画像、そして利用者が指示した場合のワンクリック配信停止です。ロゴと画像は無効にできます。",
          "試用とライセンス：プライバシーポリシーによると、試用ではアプリ名、バージョン、開始時刻、一方向ハッシュ化したコンピューター識別子がactnow.devに送られます。ライセンスコードは約週1回、コード、アプリのバージョン、Macの名前とモデル識別子、macOSのバージョン、ハッシュ化した識別子とともに確認され、ファイルに関する情報は送られません。",
          "分析と診断：ポリシーによると、アプリは利用統計を収集せず、クラッシュレポートを自動で送信しません。診断とフィードバックは、アドレスなどの個人情報を除去したうえで、利用者が送信したときだけ外部に送られます。",
          "任意のリモートモデル：標準ではオフです。ドキュメントとプライバシーポリシーによると、オンにすると、AI機能に必要なメールの抜粋、下書き、質問が選んだプロバイダーに送られ、要約などのバックグラウンド処理も同様です。変更履歴によると、明示的な同意が必要で、APIキーはmacOSキーチェーンに保存され、認証コードとリンクは送られません。",
          "AIエージェント向けの開発者モードは標準でオフです。メーカーによると、エージェントが読んだ内容は、そのエージェントのAIプロバイダーに規約に従って送られます。変更履歴によると、エージェントはInboxly上の利用者のクリックなしにメールを送れません。",
          "メールの閲覧：メーカーによると、HTMLメールはスクリプトなしで表示され、リモート画像は信頼できる送信者からのみ読み込まれ、トラッカーは除去され、フィッシングが疑われるメールは要約されず、偽装されたプログラムはブロックされます。PromptQuorumはこれらの保護機能をテストしていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Inboxlyと代替アプリの比較",
        "content": [
          "次のメール・メールアシスタント系ツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている人",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Inboxly",
            "向いている人": "標準でMac上で動くAI搭載のMacメールクライアントがほしい人",
            "料金": "15日試用、買い切り"
          },
          {
            "ツール": "[Local AI Mail](/ja/power-local-llm/local-ai-mail-review)",
            "向いている人": "端末内AIと任意のGeminiを使えるAndroidメールクライアントがほしい人",
            "料金": "有料、ライセンス不明"
          },
          {
            "ツール": "[Inbox Zero](/ja/power-local-llm/inbox-zero-review)",
            "向いている人": "ホスト型またはセルフホストのオープンソースのメールアシスタントがほしい人",
            "料金": "フリーミアム、AGPL-3.0＋追加条件"
          },
          {
            "ツール": "[Agentic Inbox](/ja/power-local-llm/agentic-inbox-review)",
            "向いている人": "自分のCloudflareアカウントで動くセルフホストのメールエージェントがほしい人",
            "料金": "無料、Apache-2.0"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "開発者から",
        "content": [
          "ActNowのYork氏が2026年12月29日にこのメモを送ってくれました。開発者本人の言葉であり、PromptQuorumによる独立した評価ではありません。2027年1月1日には、York氏から現在の価格が届きました。",
          "“Inboxlyは、Gmail、iCloud、そして任意のIMAPアカウントを1つの受信箱にまとめ、返信が必要なメールを先頭に表示します。AIは初期設定でMac上で動作します。現在はまだベータ版です。”"
        ],
        "note": "— York氏（ActNow）、Inboxly開発者"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Inboxlyは無料ですか？",
            "a": "メーカーによると、無料なのは試用期間のみです。各Macで入力なしに15日間無料で使え、その後は料金ページに2台用$8.99または3台用$11.99と記載された買い切りライセンスが必要で、アップデートは含まれ、サブスクリプションはありません。14日以内なら返金が受けられます。メーカーによると、税金は決済時に表示されます。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
          },
          {
            "q": "メールはどこかにアップロードされますか？",
            "a": "メーカーによると、標準では送られません。メールはMacとメールサーバーの間を通り、ActNowのサーバーは経由せず、モデルはMac上で動作します。オンにするまでは無効の2つの機能は、メールを外部に送ります。DeepSeekなどのリモートAIモデルはAIに必要な抜粋を受け取り、開発者モードでは接続したAIエージェントがメールを読め、その内容はそのエージェントのAIプロバイダーに送られます。PromptQuorumは通信を検査していません。"
          },
          {
            "q": "対応しているアカウントと言語は？",
            "a": "Gmail、iCloud、Yahoo、AOL、Fastmail、Zoho、GMX、Proton Mail（Bridge経由）、QQ Mail、NetEase 163/126、Aliyun、Tencent Exmail、任意のIMAPサーバーに、アプリパスワードまたは認証コードで対応します。OutlookとExchangeのサインインは未対応です。画面は英語と簡体字中国語のみで、日本語の画面表示はありません。メーカーが説明している検索言語は中国語と英語で、日本語のメールの検索や翻訳への対応は、確認したページには記載がありません。"
          },
          {
            "q": "Apple Intelligenceは必要ですか？",
            "a": "メーカーによると、必要ありません。使わない場合は、ActNow共有の文章作成モデル（Qwen3 4B、メモリ8 GBのMacではQwen3.5 2B）がMac上で書き、意味検索（EmbeddingGemma 2）はどちらでも動作します。モデルはメーカーの他のアプリと共有されるため、すでに持っているMacで再ダウンロードされることはありません。"
          },
          {
            "q": "AIエージェントは私のメールを使えますか？",
            "a": "メーカーによると、標準でオフの開発者モードで使えます。CodexやClaudeなどのエージェントがMCP経由でメールを扱え、変更履歴によると、Inboxly上の利用者のクリックなしにメールを送ることはできません。エージェントが読んだ内容は、そのエージェントのAIプロバイダーに規約に従って送られます。PromptQuorumはこの機能をテストしていません。"
          },
          {
            "q": "WindowsやIntel Mac、iPhoneで動きますか？",
            "a": "メーカーによると、現時点では動きません。確認したページはApple silicon（M1以降）のmacOS 15以降を必須とし、Windows、Intel Mac、iPhone向けのバージョンは記載していません。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Inboxlyは、macOS 15以降のApple silicon搭載Macで、QQ Mailや163、一般のIMAPを含む複数のメールアカウントを使い、メーカーによるとMac上で動くモデルによるAIの仕分け、意味検索、要約、下書きを求め、クローズドソースのベータ版と15日間の試用後の買い切りライセンスを受け入れられる人に向いています。",
          "留意点：メーカーが現状有姿で提供するベータ版ソフトウェアであること、サインインがアプリパスワードに依存しOutlookとExchangeに未対応であること、最初のモデルのダウンロードが約1.3 GBで文章作成モデルにさらに約2.3 GBかかること、任意のリモートモデル（標準ではオフ）はメールの抜粋を選んだプロバイダーに送ること、プライバシーとローカル処理に関する説明はメーカー自身のものであること、そしてPromptQuorumが実機で検証していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Inboxlyホームページ](https://actnow.dev/inboxly) — 製品概要、動作要件、FAQ。",
          "[料金](https://actnow.dev/pricing) — 試用、ライセンス価格、返金。",
          "[ダウンロードページ](https://actnow.dev/download/inboxly) — 動作環境とアカウントに関する記載。",
          "[更新履歴](https://actnow.dev/inboxly/changelog) — リリース日、任意のリモートモデル、開発者モード。",
          "[プライバシーポリシー](https://actnow.dev/legal/privacy) — アプリが何をどこへ送るか。",
          "[利用規約](https://actnow.dev/legal/terms) — ライセンス、販売元、現状有姿での提供。",
          "[ローカルAIと検索のドキュメント](https://actnow.dev/docs/inboxly/local-ai-and-search) — モデルとAI機能。",
          "[アカウントとメールのドキュメント](https://actnow.dev/docs/inboxly/accounts-and-mail) — 対応プロバイダーとサインイン。",
          "[インストールのドキュメント](https://actnow.dev/docs/installation) — .dmg、公証、動作要件。",
          "[ローカルモデルとプライバシーのドキュメント](https://actnow.dev/docs/privacy-and-models) — Mac上に残るもの。",
          "[ActNow](https://actnow.dev) — メーカーのサイト（Macアプリ一覧）。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Reftoレビュー](/ja/power-local-llm/refto-review) — 同じメーカーの、画像・動画・PDFを内容で探すMac・Windows向けアプリ。",
          "[Local AI Mailレビュー](/ja/power-local-llm/local-ai-mail-review) — 端末内AIを使うAndroidメールクライアント。",
          "[Inbox Zeroレビュー](/ja/power-local-llm/inbox-zero-review) — ホスト型またはセルフホストのオープンソースのメールアシスタント。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — ほかのローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/inboxly-review-hero-zh.webp",
    "title": "Inboxly 评测：用本地 AI 分类、搜索和起草的 Mac 邮件应用",
    "seoTitle": "Inboxly 评测：搭载本地 AI 的 Mac 邮件应用",
    "intro": "Inboxly 是开发方 ActNow 推出的 Mac 邮件应用，把 Gmail、iCloud、QQ 邮箱、163 和任意 IMAP 账户集中到一个收件箱，并用 AI 对邮件分类、搜索、总结、翻译和起草回复。据开发方介绍，模型默认在 Mac 上运行，你的邮件从不经过开发方的服务器；远程 AI 模型是可选的。它是面向 Apple 芯片的测试版，提供 15 天免费试用和一次性付费授权。本评测涵盖 AI、隐私、账户、价格和限制。",
    "metaDescription": "Inboxly 是 Mac 邮件测试版，据开发方称其 AI 默认在 Mac 上运行。已核查多账户支持、价格、隐私政策以及更新日志中可选的远程模型，并列出测试版的限制。",
    "twitterDescription": "Inboxly 评测：Mac 邮件测试版，用据开发方称在 Mac 上运行的 AI 模型分类、搜索和起草；更新日志中有可选的远程模型。未实际测试。",
    "audience": "使用 Apple 芯片 Mac、拥有多个邮箱账户、希望不依赖云邮件服务就获得 AI 分类、搜索和起草，并需要了解账户、模型、隐私、价格和测试版状态的用户。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Inboxly review",
    "targetKeywords": [
      "inboxly 评测",
      "mac 本地 ai 邮件应用",
      "mac ai 邮件客户端",
      "mac 邮件语义搜索",
      "mac 邮件应用 授权码 imap"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Inboxly 是一款 Mac 邮件应用（测试版，Apple 芯片，macOS 15 或更高版本），把 Gmail、iCloud、QQ 邮箱、163 和任意 IMAP 账户集中到一个收件箱，并用 AI 对邮件分类、搜索、总结、翻译和起草；据开发方介绍，模型默认在 Mac 上运行，邮件从不经过开发方的服务器；DeepSeek 等远程模型是可选的。** 它是闭源软件，用应用专用密码或授权码登录，提供 15 天免费试用，之后是一次性授权。本评测基于开发方的网页和文档，不是实际测试的结果。",
    "quickAnswerTop": {
      "zh": {
        "question": "Inboxly 的 AI 在 Mac 上运行吗？",
        "answer": "默认是的，据开发方介绍。首页、文档和隐私政策称，分类、语义搜索、总结、翻译和起草均由 Mac 上的模型（Apple Intelligence、Apple 翻译或 ActNow 共享模型）完成，你的邮件从不经过 ActNow 的服务器。这些页面还介绍了一个默认关闭的选项：使用 DeepSeek 等远程模型；开启后，邮件片段、草稿和问题会发送给你选择的提供方。",
        "bullets": [
          "闭源；每台 Mac 免费试用 15 天，之后一次性授权。默认使用本地模型，远程模型为可选。",
          "需要 Apple 芯片和 macOS 15 或更高版本；界面为英文和简体中文；暂不支持 Outlook 和 Exchange 登录。",
          "已查阅的最新版本：0.1.0-beta.15，发布于 2026年12月20日。"
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Inboxly",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-inboxly"
      },
      {
        "label": "模型与 AI 功能",
        "anchor": "models-and-ai"
      },
      {
        "label": "隐私、网络与智能体",
        "anchor": "privacy"
      },
      {
        "label": "替代方案",
        "anchor": "vs-alternatives"
      },
      {
        "label": "开发者的话",
        "anchor": "from-the-maker"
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
        "label": "资料来源",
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
            "text": "Inboxly 是一款 Mac 邮件测试版，把多个账户集中到一个收件箱，并用据开发方称在你的 Mac 上运行的 AI 模型对邮件分类、搜索、总结和起草。"
          },
          {
            "type": "plain-terms",
            "text": "你用应用专用密码添加每个账户，Inboxly 只需下载一次模型，然后把需要回复的邮件排在前面，按含义查找邮件，并写出总结和草稿。据开发方介绍，默认情况下邮件只在你的 Mac 与邮件服务器之间传输；远程模型是可选的，PromptQuorum 没有核实其中任何一项说法。"
          }
        ],
        "items": [
          "测试版 0.1.0-beta.15（2026年12月20日），适用于 Apple 芯片、macOS 15 或更高版本的 Mac；界面为英文和简体中文。",
          "闭源；每台 Mac 免费试用 15 天，之后一次性授权，标价为 2 台 $8.99 或 3 台 $11.99，含更新。",
          "语义搜索约需 1.3 GB，写作模型还需约 2.3 GB；开发方建议 16 GB 内存，并称 8 GB 可配合较轻的模型使用。",
          "登录使用应用专用密码或授权码，暂不支持 Outlook 和 Exchange。远程模型（更新日志）和面向 AI 智能体的开发者模式均为可选；开发方称智能体读取的内容会发送给该智能体的 AI 提供方。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Inboxly",
        "content": [
          "**从 ActNow 网站下载 Inboxly；试用从应用首次打开时开始。** 安装文档描述了一个经签名并由 Apple 公证的 .dmg，拖入“应用程序”即可。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "网站",
            "链接": "[actnow.dev/inboxly](https://actnow.dev/inboxly)"
          },
          {
            "项目": "Mac 下载",
            "链接": "[Mac 下载](https://actnow.dev/download/inboxly)"
          },
          {
            "项目": "价格",
            "链接": "[价格](https://actnow.dev/pricing)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://actnow.dev/docs/inboxly)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://actnow.dev/legal/privacy)"
          },
          {
            "项目": "条款",
            "链接": "[条款](https://actnow.dev/legal/terms)"
          },
          {
            "项目": "更新日志",
            "链接": "[更新日志](https://actnow.dev/inboxly/changelog)"
          }
        ],
        "note": "开发方标明每台 Mac 免费试用 15 天，之后为一次性授权，并把 0.1.0-beta.15 标为测试版。下载页和安装文档均称下载需要免费的 ActNow 账户；应用本身无需登录。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "Inboxly"
        ],
        "rows": [
          {
            "属性": "版本",
            "Inboxly": "0.1.0-beta.15（测试版）"
          },
          {
            "属性": "发布日期",
            "Inboxly": "2026年12月20日"
          },
          {
            "属性": "最后更新",
            "Inboxly": "2026年12月20日的版本"
          },
          {
            "属性": "许可证",
            "Inboxly": "专有，闭源"
          },
          {
            "属性": "平台",
            "Inboxly": "macOS 15+，Apple 芯片"
          },
          {
            "属性": "试用",
            "Inboxly": "每台 Mac 15 天"
          },
          {
            "属性": "价格",
            "Inboxly": "$8.99（2 台）/ $11.99（3 台）"
          },
          {
            "属性": "开发方",
            "Inboxly": "ActNow（由 ActionNow, LLC 销售）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-inboxly",
        "title": "Inboxly 的功能",
        "content": [
          "**Inboxly 把 Gmail、iCloud、Yahoo、Fastmail、QQ 邮箱、网易 163/126、阿里云、腾讯企业邮箱和任意 IMAP 服务器集中到一个收件箱，并用 AI 把需要你处理的邮件排在前面。** 据开发方介绍，邮件会被分为“主要”“更新”和“促销”，“待回复”视图只保留等你答复的邮件，并标注截止日期、会议、陌生推销或可疑等标签，首页还有“今日简报”，每一行都链接到来源邮件。",
          "开发方还介绍了带要点的一行对话总结、逐段翻译、包含附件文字和扫描 PDF 的语义搜索、会引用所读邮件的“询问邮箱”面板，以及能把一句话扩写成回复、并为未知信息留出占位符的“用 AI 起草”。其他功能包括用于验证码的刘海和菜单栏面板、稍后处理、定时发送、安全退订、Spotlight 和小组件。"
        ]
      },
      "details": {
        "id": "models-and-ai",
        "title": "模型与 AI 功能",
        "content": [
          "**Inboxly 在你选择时使用 Apple Intelligence 或 Apple 翻译，否则使用 ActNow 共享模型：语义搜索用 EmbeddingGemma 2，写作用 Qwen3 4B，8 GB 内存的 Mac 则用更轻的 Qwen3.5 2B。** 据文档介绍，模型只下载一次，存放在开发方其他应用也共用的 ActNow 文件夹中，缓存后分类、今日简报和搜索可离线运行。",
          "PromptQuorum 没有安装该应用，也没有运行这些模型。条款称，应用下载的模型各自适用自己的许可证。首页、文档、隐私政策和 0.1.0-beta.14 的更新日志还介绍了设置中默认关闭的可选远程模型。"
        ],
        "columns": [
          "部分",
          "开发方的说法"
        ],
        "rows": [
          {
            "部分": "语义搜索",
            "开发方的说法": "EmbeddingGemma 2；约 1.3 GB"
          },
          {
            "部分": "写作模型",
            "开发方的说法": "Qwen3 4B；8 GB Mac 用 Qwen3.5 2B"
          },
          {
            "部分": "写作模型体积",
            "开发方的说法": "另需约 2.3 GB"
          },
          {
            "部分": "Apple 选项",
            "开发方的说法": "Apple Intelligence、Apple 翻译"
          },
          {
            "部分": "内存",
            "开发方的说法": "建议 16 GB；8 GB 可用"
          },
          {
            "部分": "远程模型",
            "开发方的说法": "可选，如 DeepSeek；需同意"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私、网络与智能体",
        "content": [
          "**据开发方介绍，Inboxly 直接连接你的邮件服务器，中间没有 ActNow 的服务器，模型在 Mac 上运行。** 隐私政策列出了应用的其他连接；PromptQuorum 没有检查网络流量，也没有核实这些说法。"
        ],
        "items": [
          "邮件与登录：应用通过 IMAP 和 SMTP 连接，每个提供方使用应用专用密码或授权码；文档称暂不支持 Outlook 或 Exchange 的 OAuth 登录。已查阅的页面没有说明应用密码存放在哪里。",
          "其他连接：除邮件服务器外，开发方列出的还有下载模型、检查更新、在 actnow.dev 校验试用或授权、查找陌生服务商的邮件服务器、从企业自己的网站获取徽标、可信邮件中的远程图片，以及在你要求时执行一键退订；徽标和图片可以关闭。",
          "试用与授权：据隐私政策，试用时会向 actnow.dev 发送应用名称、版本、开始时间和单向哈希的电脑标识；授权码约每周校验一次，附带授权码、应用版本、Mac 的名称和型号标识、macOS 版本和哈希标识，不涉及你的文件。",
          "统计与诊断：政策称这些应用不收集使用统计，也不会自行发送崩溃报告；诊断信息和反馈只有在你发送时才会离开 Mac，且会先去除地址等个人信息。",
          "可选的远程模型：默认关闭。文档和隐私政策称，开启后，AI 功能所需的邮件片段、草稿和问题会发送给你选择的提供方，总结等后台任务也是如此。更新日志称该功能需要明确同意，API 密钥保存在 macOS 钥匙串中，验证码和登录链接不会发送。",
          "面向 AI 智能体的开发者模式默认关闭；据开发方介绍，智能体读取的内容会按其条款发送给该智能体的 AI 提供方，更新日志称智能体未经你在 Inboxly 中点击不能发送邮件。",
          "阅读邮件：开发方称，HTML 邮件不运行脚本，远程图片只从可信发件人加载，追踪器会被移除，疑似钓鱼的邮件不会被总结，伪装的程序会被拦截。PromptQuorum 没有测试这些防护。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Inboxly 与替代方案",
        "content": [
          "以下邮件和邮件助手工具同样收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合在以下情况选择",
          "价格"
        ],
        "rows": [
          {
            "工具": "Inboxly",
            "适合在以下情况选择": "想要默认在 Mac 上运行 AI 的 Mac 邮件客户端",
            "价格": "试用 15 天；一次性授权"
          },
          {
            "工具": "[Local AI Mail](/zh/power-local-llm/local-ai-mail-review)",
            "适合在以下情况选择": "想要带设备端 AI 和可选 Gemini 的 Android 邮件客户端",
            "价格": "付费；许可证未注明"
          },
          {
            "工具": "[Inbox Zero](/zh/power-local-llm/inbox-zero-review)",
            "适合在以下情况选择": "想要托管或自建的开源邮件助手",
            "价格": "免费增值；AGPL-3.0 加附加条款"
          },
          {
            "工具": "[Agentic Inbox](/zh/power-local-llm/agentic-inbox-review)",
            "适合在以下情况选择": "想要部署在自己 Cloudflare 账户上的自建邮件智能体",
            "价格": "免费；Apache-2.0"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "开发者的话",
        "content": [
          "ActNow 的 York 于 2026 年 12 月 29 日发来这段说明。以下是开发者本人的话，并非 PromptQuorum 的独立评价。2027 年 1 月 1 日，York 又发来了当前价格。",
          "“Inboxly 把 Gmail、iCloud 和任意 IMAP 账户汇集到一个收件箱，并把需要回复的邮件排在最前面。它的 AI 默认在你的 Mac 上运行。目前仍处于测试阶段。”"
        ],
        "note": "— York（ActNow），Inboxly 开发者"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Inboxly 免费吗？",
            "a": "据开发方介绍，仅试用期免费。每台 Mac 无需输入任何信息即可免费使用 15 天，之后需要一次性授权，定价页标为 2 台 $8.99 或 3 台 $11.99，含更新，无订阅。购买后 14 天内可退款。据开发方介绍，税费在结账时显示。"
          },
          {
            "q": "我的邮件会被上传到某处吗？",
            "a": "据开发方介绍，默认不会：邮件在你的 Mac 与邮件服务器之间传输，从不经过 ActNow 的服务器，模型在 Mac 上运行。有两项功能在你开启之前处于关闭状态，开启后会把邮件发往别处：DeepSeek 等远程 AI 模型会收到其 AI 所需的片段；开发者模式允许你连接的 AI 智能体读取邮件，这些内容随后会发送给该智能体的 AI 提供方。PromptQuorum 没有检查网络流量。"
          },
          {
            "q": "支持哪些账户和语言？",
            "a": "Gmail、iCloud、Yahoo、AOL、Fastmail、Zoho、GMX、Proton Mail（通过 Bridge）、QQ 邮箱、网易 163/126、阿里云、腾讯企业邮箱以及任意 IMAP 服务器，使用应用专用密码或授权码；暂不支持 Outlook 和 Exchange 登录。界面为英文和简体中文，开发方介绍了用中文或英文搜索。已查阅的页面没有列出其他界面语言或搜索语言。"
          },
          {
            "q": "需要 Apple Intelligence 吗？",
            "a": "据开发方介绍不需要。没有它时，由 ActNow 共享的写作模型（Qwen3 4B，8 GB 内存的 Mac 用 Qwen3.5 2B）在 Mac 上写作，语义搜索（EmbeddingGemma 2）两种情况下都能用。模型与开发方的其他应用共享，已有模型的 Mac 不会重复下载。"
          },
          {
            "q": "AI 智能体可以使用我的邮件吗？",
            "a": "据开发方介绍，可以，但只在默认关闭的开发者模式下：Codex 或 Claude 等智能体可通过 MCP 处理你的邮件，更新日志称它们未经你在 Inboxly 中点击不能发送邮件。智能体读取的内容会按其条款发送给该智能体的 AI 提供方。PromptQuorum 没有测试这一功能。"
          },
          {
            "q": "能在 Windows、Intel Mac 或 iPhone 上运行吗？",
            "a": "据开发方介绍，目前不能。已查阅的页面要求 Apple 芯片（M1 或更新）和 macOS 15 或更高版本，没有列出 Windows、Intel Mac 或 iPhone 版本。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Inboxly 适合使用 Apple 芯片和 macOS 15 或更高版本的 Mac 用户：需要管理多个邮箱账户（包括 QQ 邮箱、163 或普通 IMAP），想要由据开发方称在 Mac 上运行的模型提供 AI 分类、语义搜索、总结和起草，并能接受闭源测试版和 15 天试用后的一次性授权。",
          "需要注意：这是开发方按现状提供的测试版软件；登录依赖应用专用密码，暂不支持 Outlook 和 Exchange；首次下载模型约 1.3 GB，写作模型还需约 2.3 GB；可选的远程模型默认关闭，开启后会把邮件片段发送给你选择的提供方；隐私和本地处理的说法出自开发方自己；PromptQuorum 没有实际测试该应用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Inboxly 首页](https://actnow.dev/inboxly) — 产品概览、系统要求和常见问题。",
          "[价格](https://actnow.dev/pricing) — 试用、授权价格、退款。",
          "[下载页](https://actnow.dev/download/inboxly) — 平台要求和账户说明。",
          "[更新日志](https://actnow.dev/inboxly/changelog) — 发布日期、可选的远程模型、开发者模式。",
          "[隐私政策](https://actnow.dev/legal/privacy) — 应用发送什么、发给谁。",
          "[条款](https://actnow.dev/legal/terms) — 许可证、销售方、按现状提供。",
          "[本地 AI 与搜索文档](https://actnow.dev/docs/inboxly/local-ai-and-search) — 模型与 AI 功能。",
          "[账户与邮件文档](https://actnow.dev/docs/inboxly/accounts-and-mail) — 支持的提供方与登录。",
          "[安装文档](https://actnow.dev/docs/installation) — .dmg、公证、系统要求。",
          "[本地模型与隐私文档](https://actnow.dev/docs/privacy-and-models) — 哪些内容留在 Mac 上。",
          "[ActNow](https://actnow.dev) — 开发方网站，列出其 Mac 应用。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Refto 评测](/zh/power-local-llm/refto-review) — 同一开发方的 Mac 和 Windows 应用，按内容查找图片、视频和 PDF。",
          "[Local AI Mail 评测](/zh/power-local-llm/local-ai-mail-review) — 带设备端 AI 的 Android 邮件客户端。",
          "[Inbox Zero 评测](/zh/power-local-llm/inbox-zero-review) — 托管或自建的开源邮件助手。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/inboxly-review-hero-pt.webp",
    "title": "Análise do Inboxly: app de e-mail para Mac com IA local para organizar, buscar e redigir",
    "seoTitle": "Análise do Inboxly: e-mail para Mac com busca de IA local",
    "intro": "O Inboxly é um app de e-mail para Mac do desenvolvedor ActNow que reúne Gmail, iCloud, QQ Mail, 163 e qualquer conta IMAP em uma única caixa de entrada e organiza, busca, resume, traduz e redige e-mails com IA. Segundo o desenvolvedor, os modelos rodam no Mac por padrão e seus e-mails nunca passam pelos servidores do desenvolvedor; um modelo de IA remoto é opcional. É um beta para Apple silicon com 15 dias de teste gratuito e uma licença paga única. Esta análise cobre IA, privacidade, contas, preço e limites.",
    "metaDescription": "O Inboxly é um app de e-mail beta para Mac cuja IA, segundo o desenvolvedor, roda por padrão no Mac. Contas, preço e política de privacidade verificados.",
    "twitterDescription": "Análise do Inboxly: beta de e-mail para Mac que organiza, busca e redige com modelos de IA que, segundo o desenvolvedor, rodam no Mac; modelo remoto opcional no registro de alterações. Sem teste prático.",
    "audience": "Usuários de Mac com Apple silicon e várias contas de e-mail que querem organizar, buscar e redigir com IA sem um serviço de e-mail na nuvem e precisam dos fatos sobre contas, modelos, privacidade, preço e status beta.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Inboxly review",
    "targetKeywords": [
      "análise inboxly",
      "app de e-mail mac com ia local",
      "cliente de e-mail com ia mac",
      "busca semântica de e-mail mac",
      "app de e-mail mac senha de app imap"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Inboxly é um app de e-mail para Mac (beta, Apple silicon, macOS 15 ou posterior) que reúne Gmail, iCloud, QQ Mail, 163 e qualquer conta IMAP em uma caixa de entrada e organiza, busca, resume, traduz e redige e-mails com IA; segundo o desenvolvedor, os modelos rodam no Mac por padrão e seus e-mails nunca passam pelos servidores do desenvolvedor; um modelo remoto como o DeepSeek é opcional.** É de código fechado, entra com senhas de app e oferece 15 dias de teste gratuito e depois uma licença única. Esta análise se baseia nas páginas e na documentação do desenvolvedor, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O Inboxly roda a IA no Mac?",
        "answer": "Sim, por padrão, segundo o desenvolvedor. A página inicial, a documentação e a política de privacidade dizem que a classificação, a busca por significado, os resumos, a tradução e os rascunhos vêm de modelos no Mac (Apple Intelligence, a tradução da Apple ou os modelos compartilhados da ActNow) e que seus e-mails nunca passam pelos servidores da ActNow. Também descrevem uma opção, desativada por padrão, para usar um modelo remoto como o DeepSeek; se você a ativar, trechos de e-mails, rascunhos e perguntas vão para o provedor escolhido.",
        "bullets": [
          "Código fechado; 15 dias de teste gratuito em cada Mac e depois uma licença única. Modelos locais são o padrão; o modelo remoto é opcional.",
          "macOS 15 ou posterior em Apple silicon; interface em inglês e chinês simplificado; ainda sem login para Outlook ou Exchange.",
          "Última versão consultada: 0.1.0-beta.15, publicada em 20 de dezembro de 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o Inboxly",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-inboxly"
      },
      {
        "label": "Modelos e recursos de IA",
        "anchor": "models-and-ai"
      },
      {
        "label": "Privacidade, rede e agentes",
        "anchor": "privacy"
      },
      {
        "label": "Alternativas",
        "anchor": "vs-alternatives"
      },
      {
        "label": "Do desenvolvedor",
        "anchor": "from-the-maker"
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
        "id": "key-takeaways",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O Inboxly é um beta de e-mail para Mac que reúne várias contas em uma caixa de entrada e organiza, busca, resume e redige e-mails com modelos de IA que, segundo o desenvolvedor, rodam no seu Mac."
          },
          {
            "type": "plain-terms",
            "text": "Você adiciona cada conta com uma senha de app, o Inboxly baixa seus modelos uma única vez e depois destaca os e-mails que precisam de resposta, encontra mensagens pelo significado e escreve resumos e rascunhos. Segundo o desenvolvedor, por padrão o e-mail trafega apenas entre o seu Mac e os seus servidores de e-mail; um modelo remoto é opcional, e a PromptQuorum não verificou nenhuma dessas afirmações."
          }
        ],
        "items": [
          "Beta 0.1.0-beta.15 (20 de dezembro de 2026) para Macs com Apple silicon e macOS 15 ou posterior; interface em inglês e chinês simplificado.",
          "Código fechado; 15 dias de teste gratuito em cada Mac e depois uma licença única de US$ 8,99 (2 Macs) ou US$ 11,99 (3 Macs), com atualizações incluídas.",
          "A busca por significado precisa de cerca de 1.3 GB e o modelo de escrita de cerca de 2.3 GB a mais; o desenvolvedor recomenda 16 GB de memória e diz que 8 GB funcionam com um modelo mais leve.",
          "O login usa senhas de app ou códigos de autorização, ainda sem Outlook ou Exchange. Um modelo remoto (registro de alterações) e o modo desenvolvedor para agentes de IA são opcionais; o desenvolvedor diz que o conteúdo lido pelo agente vai para o provedor de IA do agente."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o Inboxly",
        "content": [
          "**Baixe o Inboxly no site da ActNow; o teste começa quando o app é aberto pela primeira vez.** A documentação de instalação descreve um .dmg assinado e notarizado pela Apple, que você arrasta para Aplicativos."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[actnow.dev/inboxly](https://actnow.dev/inboxly)"
          },
          {
            "Item": "Download para Mac",
            "Link": "[Download para Mac](https://actnow.dev/download/inboxly)"
          },
          {
            "Item": "Preços",
            "Link": "[Preços](https://actnow.dev/pricing)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://actnow.dev/docs/inboxly)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://actnow.dev/legal/privacy)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos](https://actnow.dev/legal/terms)"
          },
          {
            "Item": "Registro de alterações",
            "Link": "[Registro de alterações](https://actnow.dev/inboxly/changelog)"
          }
        ],
        "note": "O desenvolvedor indica 15 dias de teste gratuito em cada Mac e depois uma licença única, e classifica a versão 0.1.0-beta.15 como beta. A página de download e a documentação de instalação dizem que os downloads exigem uma conta gratuita da ActNow; o app em si não tem login."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Inboxly"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Inboxly": "0.1.0-beta.15 (beta)"
          },
          {
            "Atributo": "Publicada",
            "Inboxly": "20 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "Inboxly": "Versão de 20 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "Inboxly": "Proprietária, código fechado"
          },
          {
            "Atributo": "Plataforma",
            "Inboxly": "macOS 15+, Apple silicon"
          },
          {
            "Atributo": "Teste",
            "Inboxly": "15 dias por Mac"
          },
          {
            "Atributo": "Preço",
            "Inboxly": "US$ 8,99 (2 Macs) / US$ 11,99 (3 Macs)"
          },
          {
            "Atributo": "Desenvolvedor",
            "Inboxly": "ActNow (vendido pela ActionNow, LLC)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-inboxly",
        "title": "O que o Inboxly faz",
        "content": [
          "**O Inboxly reúne Gmail, iCloud, Yahoo, Fastmail, QQ Mail, NetEase 163/126, Aliyun, Tencent Exmail e qualquer servidor IMAP em uma caixa de entrada e usa IA para colocar primeiro os e-mails que precisam de você.** Segundo o desenvolvedor, o e-mail é organizado em Principal, Atualizações e Promoções, uma visão Para responder mantém só as mensagens que aguardam sua resposta com marcações como prazo, reunião, abordagem fria ou suspeito, e o Início mostra um resumo do dia cujas linhas levam ao e-mail de origem.",
          "O desenvolvedor também descreve resumos de uma linha das conversas com pontos principais, tradução parágrafo a parágrafo, busca por significado que inclui o texto de anexos e PDFs digitalizados, uma paleta «Pergunte à sua caixa de entrada» que cita as mensagens lidas e «Redigir com IA», que transforma uma frase em resposta com marcadores para o que não sabe. Outros recursos são um painel no notch e na barra de menus para códigos de acesso, soneca, envio agendado, cancelamento seguro de inscrição, Spotlight e widgets."
        ]
      },
      "details": {
        "id": "models-and-ai",
        "title": "Modelos e recursos de IA",
        "content": [
          "**O Inboxly usa Apple Intelligence ou a tradução da Apple quando você as escolhe e, no mais, os modelos compartilhados da ActNow: EmbeddingGemma 2 para a busca por significado e Qwen3 4B para escrever, ou o mais leve Qwen3.5 2B em Macs de 8 GB.** Segundo a documentação, os modelos são baixados uma vez em uma pasta compartilhada da ActNow que os outros apps do desenvolvedor reutilizam e, depois de em cache, a classificação, o resumo do dia e a busca funcionam offline.",
          "A PromptQuorum não instalou o app nem executou os modelos. Os termos dizem que os modelos baixados pelos apps mantêm suas próprias licenças. A página inicial, a documentação, a política de privacidade e o registro de alterações da 0.1.0-beta.14 descrevem também um modelo remoto opcional nos ajustes, desativado por padrão."
        ],
        "columns": [
          "Parte",
          "Segundo o desenvolvedor"
        ],
        "rows": [
          {
            "Parte": "Busca por significado",
            "Segundo o desenvolvedor": "EmbeddingGemma 2; cerca de 1.3 GB"
          },
          {
            "Parte": "Modelo de escrita",
            "Segundo o desenvolvedor": "Qwen3 4B; Qwen3.5 2B com 8 GB"
          },
          {
            "Parte": "Tamanho do modelo",
            "Segundo o desenvolvedor": "Cerca de 2.3 GB a mais"
          },
          {
            "Parte": "Opções da Apple",
            "Segundo o desenvolvedor": "Apple Intelligence, tradução da Apple"
          },
          {
            "Parte": "Memória",
            "Segundo o desenvolvedor": "16 GB recomendados; 8 GB servem"
          },
          {
            "Parte": "Modelo remoto",
            "Segundo o desenvolvedor": "Opcional, ex. DeepSeek; com consentimento"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade, rede e agentes",
        "content": [
          "**Segundo o desenvolvedor, o Inboxly fala diretamente com os seus servidores de e-mail, nenhum servidor da ActNow fica no meio e os modelos rodam no Mac.** A política de privacidade lista as outras conexões do app; a PromptQuorum não inspecionou o tráfego de rede nem verificou essas afirmações."
        ],
        "items": [
          "E-mail e login: o app se conecta por IMAP e SMTP com uma senha de app ou código de autorização por provedor, e a documentação diz que ainda não há login OAuth para Outlook ou Exchange. As páginas consultadas não dizem onde as senhas de app ficam guardadas.",
          "Outras conexões: além dos seus servidores de e-mail, o desenvolvedor cita o download de modelos, a verificação de atualizações, as checagens de teste ou licença em actnow.dev, a localização dos servidores de um provedor desconhecido, logotipos de empresas obtidos nos sites delas, imagens remotas em e-mails confiáveis e, quando você pede, o cancelamento de inscrição com um clique; logotipos e imagens podem ser desativados.",
          "Teste e licença: segundo a política de privacidade, um teste envia à actnow.dev o app, sua versão, a hora de início e um identificador do computador com hash unidirecional; um código de licença é verificado cerca de uma vez por semana com o código, a versão do app, o nome e o identificador de modelo do Mac, a versão do macOS e o identificador com hash, e nada sobre os seus arquivos.",
          "Análises e diagnósticos: a política diz que os apps não coletam estatísticas de uso nem enviam relatórios de falhas por conta própria; diagnósticos e feedback só saem quando você os envia, depois de removidos endereços e outros dados pessoais.",
          "Modelo remoto opcional: desativado por padrão. A documentação e a política de privacidade dizem que, ao ativá-lo, os trechos de e-mails, rascunhos e perguntas de que os recursos de IA precisam vão para o provedor escolhido, inclusive em tarefas em segundo plano como resumos. O registro de alterações diz que ele exige consentimento explícito, guarda as chaves de API no Chaveiro do macOS e não envia códigos nem links de acesso.",
          "O modo desenvolvedor para agentes de IA vem desativado; segundo o desenvolvedor, o que um agente lê vai para o provedor de IA do agente conforme os termos dele, e o registro de alterações diz que os agentes não podem enviar e-mails sem o seu clique no Inboxly.",
          "Leitura de e-mails: o desenvolvedor diz que o e-mail HTML carrega sem scripts, imagens remotas só carregam de remetentes confiáveis, rastreadores são removidos, e-mails com cara de phishing nunca são resumidos e programas disfarçados são bloqueados. A PromptQuorum não testou essas proteções."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Inboxly e alternativas",
        "content": [
          "Estas ferramentas de e-mail e assistentes de e-mail também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Inboxly",
            "Escolha se": "Você quer um cliente de e-mail para Mac com IA que roda no Mac por padrão",
            "Preço": "Teste de 15 dias; licença única"
          },
          {
            "Ferramenta": "[Local AI Mail](/pt/power-local-llm/local-ai-mail-review)",
            "Escolha se": "Você quer um cliente de e-mail para Android com IA no dispositivo e Gemini opcional",
            "Preço": "Pago; licença não informada"
          },
          {
            "Ferramenta": "[Inbox Zero](/pt/power-local-llm/inbox-zero-review)",
            "Escolha se": "Você quer um assistente de e-mail de código aberto, hospedado ou próprio",
            "Preço": "Freemium; AGPL-3.0 mais termos"
          },
          {
            "Ferramenta": "[Agentic Inbox](/pt/power-local-llm/agentic-inbox-review)",
            "Escolha se": "Você quer um agente de e-mail próprio na sua conta da Cloudflare",
            "Preço": "Grátis; Apache-2.0"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "Do desenvolvedor",
        "content": [
          "York, da ActNow, enviou esta nota em 29 de dezembro de 2026. São as palavras do desenvolvedor, não uma avaliação independente do PromptQuorum. Em 1º de janeiro de 2027, York enviou os preços atuais.",
          "“O Inboxly reúne Gmail, iCloud e qualquer conta IMAP em uma única caixa de entrada e coloca em primeiro lugar os e-mails que precisam de resposta. A IA roda por padrão no seu Mac. Ainda está em beta.”"
        ],
        "note": "— York (ActNow), desenvolvedor do Inboxly"
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Inboxly é gratuito?",
            "a": "Só durante o teste, segundo o desenvolvedor. O Inboxly é gratuito por 15 dias em cada Mac sem precisar digitar nada e depois exige uma licença única que a página de preços indica em US$ 8,99 para 2 Macs ou US$ 11,99 para 3 Macs, com atualizações incluídas e sem assinatura. Há reembolso em até 14 dias. Segundo o desenvolvedor, os impostos aparecem na finalização da compra. Os preços no Brasil podem variar bastante devido a impostos de importação."
          },
          {
            "q": "Meu e-mail é enviado para algum lugar?",
            "a": "Segundo o desenvolvedor, não por padrão: o e-mail trafega entre o seu Mac e os seus servidores de e-mail, nunca pelos da ActNow, e os modelos rodam no Mac. Dois recursos, ambos desligados até você ativar, enviam e-mail para outro lugar: um modelo de IA remoto como o DeepSeek, que recebe os trechos de que sua IA precisa, e o modo desenvolvedor, que permite a um agente de IA conectado por você ler o e-mail, que então vai para o provedor de IA desse agente. A PromptQuorum não inspecionou o tráfego de rede."
          },
          {
            "q": "Quais contas e idiomas ele aceita?",
            "a": "Gmail, iCloud, Yahoo, AOL, Fastmail, Zoho, GMX, Proton Mail (pelo Bridge), QQ Mail, NetEase 163/126, Aliyun, Tencent Exmail e qualquer servidor IMAP, com senha de app ou código de autorização; o login do Outlook e do Exchange ainda não está disponível. A interface está em inglês e chinês simplificado, e o desenvolvedor descreve buscas em chinês ou inglês. As páginas consultadas não citam outros idiomas de interface ou de busca."
          },
          {
            "q": "Preciso do Apple Intelligence?",
            "a": "Não, segundo o desenvolvedor. Sem ele, o modelo de escrita compartilhado da ActNow (Qwen3 4B, ou Qwen3.5 2B em Macs de 8 GB) escreve no Mac, e a busca por significado (EmbeddingGemma 2) funciona nos dois casos. Os modelos são compartilhados com os outros apps do desenvolvedor, então um Mac que já os tem não baixa nada de novo."
          },
          {
            "q": "Agentes de IA podem usar meu e-mail?",
            "a": "Segundo o desenvolvedor, sim, no modo desenvolvedor, desativado por padrão: agentes como Codex ou Claude podem trabalhar com seu e-mail via MCP e, segundo o registro de alterações, não podem enviar e-mails sem o seu clique no Inboxly. O que o agente lê vai para o provedor de IA do agente conforme os termos dele. A PromptQuorum não testou o recurso."
          },
          {
            "q": "Roda no Windows, em Macs Intel ou no iPhone?",
            "a": "Por enquanto não, segundo o desenvolvedor. As páginas consultadas exigem macOS 15 ou posterior em Apple silicon (M1 ou posterior) e não citam versão para Windows, Macs Intel ou iPhone."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Inboxly serve para usuários de Mac com Apple silicon e macOS 15 ou posterior que lidam com várias contas de e-mail, inclusive QQ Mail, 163 ou IMAP simples, e querem classificação por IA, busca por significado, resumos e rascunhos de modelos que, segundo o desenvolvedor, rodam no Mac, e que aceitam um beta de código fechado com licença única após 15 dias de teste.",
          "As ressalvas: é software beta que o desenvolvedor fornece no estado em que se encontra, o login depende de senhas de app sem Outlook nem Exchange, o primeiro download de modelos é de cerca de 1.3 GB e o modelo de escrita acrescenta cerca de 2.3 GB, o modelo remoto opcional, desativado por padrão, envia trechos de e-mail ao provedor que você escolher, as afirmações sobre privacidade e processamento local são do próprio desenvolvedor e a PromptQuorum não testou o app na prática."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Página inicial do Inboxly](https://actnow.dev/inboxly) — visão geral do produto, requisitos e perguntas frequentes.",
          "[Preços](https://actnow.dev/pricing) — teste, preços da licença, reembolso.",
          "[Página de download](https://actnow.dev/download/inboxly) — requisito de plataforma e observação sobre a conta.",
          "[Registro de alterações](https://actnow.dev/inboxly/changelog) — datas de versões, modelo remoto opcional, modo desenvolvedor.",
          "[Política de privacidade](https://actnow.dev/legal/privacy) — o que os apps enviam e a quem.",
          "[Termos](https://actnow.dev/legal/terms) — licença, vendedor, fornecimento no estado em que se encontra.",
          "[Documentação de IA local e busca](https://actnow.dev/docs/inboxly/local-ai-and-search) — modelos e recursos de IA.",
          "[Documentação de contas e e-mail](https://actnow.dev/docs/inboxly/accounts-and-mail) — provedores e login.",
          "[Documentação de instalação](https://actnow.dev/docs/installation) — .dmg, notarização, requisitos.",
          "[Documentação de modelos locais e privacidade](https://actnow.dev/docs/privacy-and-models) — o que fica no Mac.",
          "[ActNow](https://actnow.dev) — site do desenvolvedor com seus apps para Mac."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Refto](/pt/power-local-llm/refto-review) — o app para Mac e Windows do mesmo desenvolvedor que encontra imagens, vídeos e PDFs pelo conteúdo.",
          "[Análise do Local AI Mail](/pt/power-local-llm/local-ai-mail-review) — um cliente de e-mail para Android com IA no dispositivo.",
          "[Análise do Inbox Zero](/pt/power-local-llm/inbox-zero-review) — um assistente de e-mail de código aberto, hospedado ou próprio.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/inboxly-review-hero-ar.webp",
    "title": "مراجعة Inboxly: تطبيق بريد لنظام Mac بذكاء اصطناعي محلي للفرز والبحث والصياغة",
    "seoTitle": "مراجعة Inboxly: بريد Mac بذكاء اصطناعي محلي",
    "intro": "Inboxly تطبيق بريد لنظام Mac من المطوّر ActNow يجمع Gmail وiCloud وQQ Mail و163 وأي حساب IMAP في صندوق وارد واحد، ويفرز الرسائل ويبحث فيها ويلخّصها ويترجمها ويصيغ ردودها بالذكاء الاصطناعي. بحسب المطوّر، تعمل النماذج على الـ Mac افتراضيًا ولا يمر بريدك أبدًا عبر خوادم المطوّر؛ ونموذج الذكاء الاصطناعي البعيد اختياري. هو نسخة تجريبية لمعالجات Apple silicon مع تجربة مجانية لمدة 15 يومًا ورخصة مدفوعة لمرة واحدة. تتناول هذه المراجعة الذكاء الاصطناعي والخصوصية والحسابات والسعر والقيود.",
    "metaDescription": "Inboxly نسخة تجريبية لبريد Mac يعمل ذكاؤه الاصطناعي افتراضيًا على الـ Mac بحسب المطوّر. راجعنا الحسابات والسعر والخصوصية والنموذج البعيد الاختياري.",
    "twitterDescription": "مراجعة Inboxly: نسخة تجريبية لبريد Mac تفرز وتبحث وتصيغ بنماذج ذكاء اصطناعي تعمل على الـ Mac بحسب المطوّر؛ نموذج بعيد اختياري في سجل التغييرات. لم يُختبر عمليًا.",
    "audience": "مستخدمو Mac بمعالجات Apple silicon ولديهم عدة حسابات بريد ويريدون فرزًا وبحثًا وصياغة بالذكاء الاصطناعي دون خدمة بريد سحابية، ويحتاجون إلى حقائق عن الحسابات والنماذج والخصوصية والسعر والحالة التجريبية.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Inboxly review",
    "targetKeywords": [
      "مراجعة inboxly",
      "تطبيق بريد mac بذكاء اصطناعي محلي",
      "عميل بريد ذكاء اصطناعي mac",
      "بحث دلالي في البريد mac",
      "تطبيق بريد mac كلمة مرور التطبيق imap"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Inboxly تطبيق بريد لنظام Mac (نسخة تجريبية، Apple silicon، macOS 15 أو أحدث) يجمع Gmail وiCloud وQQ Mail و163 وأي حساب IMAP في صندوق واحد ويفرز الرسائل ويبحث فيها ويلخّصها ويترجمها ويصيغها بالذكاء الاصطناعي؛ بحسب المطوّر تعمل النماذج على الـ Mac افتراضيًا ولا يمر بريدك أبدًا عبر خوادم المطوّر؛ والنموذج البعيد مثل DeepSeek اختياري.** التطبيق مغلق المصدر ويسجّل الدخول بكلمات مرور التطبيقات ويقدّم تجربة مجانية لمدة 15 يومًا ثم رخصة لمرة واحدة. تستند هذه المراجعة إلى صفحات المطوّر ووثائقه لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يشغّل Inboxly الذكاء الاصطناعي على الـ Mac؟",
        "answer": "نعم افتراضيًا، بحسب المطوّر. تقول الصفحة الرئيسية والوثائق وسياسة الخصوصية إن الفرز والبحث بالمعنى والتلخيص والترجمة والمسودات تأتي من نماذج على الـ Mac (Apple Intelligence أو ترجمة Apple أو نماذج ActNow المشتركة) وإن بريدك لا يمر أبدًا عبر خوادم ActNow. وتصف أيضًا خيارًا معطّلًا افتراضيًا لاستخدام نموذج بعيد مثل DeepSeek؛ فإذا فعّلته، تذهب مقتطفات من البريد والمسودات والأسئلة إلى المزوّد الذي اخترته.",
        "bullets": [
          "مغلق المصدر؛ تجربة مجانية 15 يومًا على كل جهاز Mac ثم رخصة لمرة واحدة. النماذج المحلية هي الافتراضي والنموذج البعيد اختياري.",
          "macOS 15 أو أحدث على Apple silicon؛ الواجهة بالإنجليزية والصينية المبسّطة؛ لا يوجد بعد تسجيل دخول لـ Outlook أو Exchange.",
          "آخر إصدار اطّلعنا عليه: 0.1.0-beta.15 ونُشر في 20 ديسمبر 2026."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Inboxly",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-inboxly"
      },
      {
        "label": "النماذج وميزات الذكاء الاصطناعي",
        "anchor": "models-and-ai"
      },
      {
        "label": "الخصوصية والشبكة والوكلاء",
        "anchor": "privacy"
      },
      {
        "label": "البدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "من المطوّر",
        "anchor": "from-the-maker"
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
            "text": "Inboxly نسخة تجريبية لبريد Mac تجمع عدة حسابات في صندوق واحد وتفرز الرسائل وتبحث فيها وتلخّصها وتصيغ ردودها بنماذج ذكاء اصطناعي تعمل على جهاز Mac بحسب المطوّر."
          },
          {
            "type": "plain-terms",
            "text": "تضيف كل حساب بكلمة مرور تطبيق، فينزّل Inboxly نماذجه مرة واحدة، ثم يقدّم الرسائل التي تحتاج ردًا ويجد الرسائل بمعناها ويكتب الملخصات والمسودات. بحسب المطوّر، يمر البريد افتراضيًا فقط بين جهاز Mac وخوادم بريدك؛ والنموذج البعيد اختياري، ولم تتحقق PromptQuorum من أي من هذه التصريحات."
          }
        ],
        "items": [
          "إصدار تجريبي 0.1.0-beta.15 (20 ديسمبر 2026) لأجهزة Mac بمعالج Apple silicon وmacOS 15 أو أحدث؛ الواجهة بالإنجليزية والصينية المبسّطة.",
          "مغلق المصدر؛ تجربة مجانية 15 يومًا على كل جهاز Mac ثم رخصة لمرة واحدة بسعر $8.99 لجهازين أو $11.99 لثلاثة أجهزة، والتحديثات مشمولة.",
          "يحتاج البحث بالمعنى إلى نحو 1.3 GB ونموذج الكتابة إلى نحو 2.3 GB إضافية؛ يوصي المطوّر بذاكرة 16 GB ويقول إن 8 GB تكفي مع نموذج أخف.",
          "يتم تسجيل الدخول بكلمات مرور التطبيقات أو رموز التفويض، دون Outlook أو Exchange بعد. النموذج البعيد (سجل التغييرات) ووضع المطوّر لوكلاء الذكاء الاصطناعي اختياريان؛ ويقول المطوّر إن ما يقرؤه الوكيل يذهب إلى مزوّد الذكاء الاصطناعي الخاص بالوكيل."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Inboxly",
        "content": [
          "**نزّل Inboxly من موقع ActNow؛ تبدأ التجربة عند فتح التطبيق لأول مرة.** تصف وثائق التثبيت ملف .dmg موقّعًا وموثّقًا من Apple تسحبه إلى مجلد التطبيقات."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[actnow.dev/inboxly](https://actnow.dev/inboxly)"
          },
          {
            "العنصر": "تنزيل لنظام Mac",
            "الرابط": "[تنزيل لنظام Mac](https://actnow.dev/download/inboxly)"
          },
          {
            "العنصر": "الأسعار",
            "الرابط": "[الأسعار](https://actnow.dev/pricing)"
          },
          {
            "العنصر": "الوثائق",
            "الرابط": "[الوثائق](https://actnow.dev/docs/inboxly)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://actnow.dev/legal/privacy)"
          },
          {
            "العنصر": "الشروط",
            "الرابط": "[الشروط](https://actnow.dev/legal/terms)"
          },
          {
            "العنصر": "سجل التغييرات",
            "الرابط": "[سجل التغييرات](https://actnow.dev/inboxly/changelog)"
          }
        ],
        "note": "يذكر المطوّر تجربة مجانية 15 يومًا على كل جهاز Mac ثم رخصة لمرة واحدة، ويصف الإصدار 0.1.0-beta.15 بأنه تجريبي. تقول صفحة التنزيل ووثائق التثبيت إن التنزيل يتطلب حساب ActNow مجانيًا؛ أما التطبيق نفسه فلا يتطلب تسجيل دخول."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "الخاصية",
          "Inboxly"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Inboxly": "0.1.0-beta.15 (تجريبي)"
          },
          {
            "الخاصية": "تاريخ النشر",
            "Inboxly": "20 ديسمبر 2026"
          },
          {
            "الخاصية": "آخر تحديث",
            "Inboxly": "إصدار 20 ديسمبر 2026"
          },
          {
            "الخاصية": "الرخصة",
            "Inboxly": "مملوكة، مغلقة المصدر"
          },
          {
            "الخاصية": "المنصة",
            "Inboxly": "macOS 15+، Apple silicon"
          },
          {
            "الخاصية": "التجربة",
            "Inboxly": "15 يومًا لكل جهاز Mac"
          },
          {
            "الخاصية": "السعر",
            "Inboxly": "$8.99 (جهازان) / $11.99 (3 أجهزة)"
          },
          {
            "الخاصية": "المطوّر",
            "Inboxly": "ActNow (تبيع ActionNow, LLC)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-inboxly",
        "title": "ما الذي يفعله Inboxly",
        "content": [
          "**يجمع Inboxly حسابات Gmail وiCloud وYahoo وFastmail وQQ Mail وNetEase 163/126 وAliyun وTencent Exmail وأي خادم IMAP في صندوق واحد ويستخدم الذكاء الاصطناعي لوضع الرسائل التي تحتاجك أولًا.** بحسب المطوّر، تُفرز الرسائل إلى الرئيسي والتحديثات والعروض، وتُبقي واجهة «للردّ» الرسائل التي تنتظر ردّك فقط مع وسوم مثل موعد نهائي أو اجتماع أو تواصل بارد أو مشبوه، وتعرض الصفحة الرئيسية موجز اليوم الذي ترتبط كل سطر فيه برسالته الأصلية.",
          "يصف المطوّر أيضًا ملخصات من سطر واحد للمحادثات مع النقاط الأساسية، وترجمة فقرة بفقرة، وبحثًا بالمعنى يشمل نص المرفقات وملفات PDF الممسوحة ضوئيًا، ولوحة «اسأل صندوق بريدك» التي تستشهد بالرسائل التي قرأتها، وميزة «صياغة بالذكاء الاصطناعي» التي تحوّل جملة واحدة إلى ردّ مع عناصر نائبة للتفاصيل المجهولة. ومن الميزات الأخرى لوحة في النتوء وشريط القوائم لرموز الدخول، والتأجيل، والإرسال المجدول، وإلغاء الاشتراك الآمن، وSpotlight والأدوات المصغّرة."
        ]
      },
      "details": {
        "id": "models-and-ai",
        "title": "النماذج وميزات الذكاء الاصطناعي",
        "content": [
          "**يستخدم Inboxly ‏Apple Intelligence أو ترجمة Apple عندما تختارهما، وإلا فنماذج ActNow المشتركة: EmbeddingGemma 2 للبحث بالمعنى وQwen3 4B للكتابة، أو Qwen3.5 2B الأخف على أجهزة Mac ذات 8 GB.** بحسب الوثائق، تُنزَّل النماذج مرة واحدة في مجلد ActNow مشترك تعيد تطبيقات المطوّر الأخرى استخدامه، وبعد التخزين المؤقت يعمل الفرز وموجز اليوم والبحث دون اتصال.",
          "لم تثبّت PromptQuorum التطبيق ولم تشغّل النماذج. تقول الشروط إن النماذج التي تنزّلها التطبيقات تحتفظ برخصها الخاصة. وتصف الصفحة الرئيسية والوثائق وسياسة الخصوصية وسجل التغييرات للإصدار 0.1.0-beta.14 أيضًا نموذجًا بعيدًا اختياريًا في الإعدادات، معطّلًا افتراضيًا."
        ],
        "columns": [
          "الجزء",
          "ما يقوله المطوّر"
        ],
        "rows": [
          {
            "الجزء": "البحث بالمعنى",
            "ما يقوله المطوّر": "EmbeddingGemma 2؛ نحو 1.3 GB"
          },
          {
            "الجزء": "نموذج الكتابة",
            "ما يقوله المطوّر": "Qwen3 4B؛ وQwen3.5 2B مع 8 GB"
          },
          {
            "الجزء": "حجم نموذج الكتابة",
            "ما يقوله المطوّر": "نحو 2.3 GB إضافية"
          },
          {
            "الجزء": "خيارات Apple",
            "ما يقوله المطوّر": "Apple Intelligence وترجمة Apple"
          },
          {
            "الجزء": "الذاكرة",
            "ما يقوله المطوّر": "يُوصى بـ 16 GB؛ و8 GB تكفي"
          },
          {
            "الجزء": "نموذج بعيد",
            "ما يقوله المطوّر": "اختياري مثل DeepSeek؛ بموافقة"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والشبكة والوكلاء",
        "content": [
          "**بحسب المطوّر، يتصل Inboxly بخوادم بريدك مباشرة، ولا يوجد خادم تابع لـ ActNow بينهما، وتعمل النماذج على الـ Mac.** تسرد سياسة الخصوصية ما يتصل به التطبيق أيضًا؛ ولم تفحص PromptQuorum حركة الشبكة ولم تتحقق من هذه التصريحات."
        ],
        "items": [
          "البريد وتسجيل الدخول: يتصل التطبيق عبر IMAP وSMTP بكلمة مرور تطبيق أو رمز تفويض لكل مزوّد، وتقول الوثائق إنه لا يوجد بعد تسجيل دخول OAuth لـ Outlook أو Exchange. لا تذكر الصفحات التي اطّلعنا عليها مكان حفظ كلمات مرور التطبيقات.",
          "اتصالات أخرى: إلى جانب خوادم بريدك، يذكر المطوّر تنزيل النماذج وفحص التحديثات والتحقق من التجربة أو الرخصة على actnow.dev والعثور على خوادم البريد لمزوّد غير معروف وشعارات الشركات من مواقعها الخاصة والصور البعيدة في الرسائل الموثوقة، وكذلك إلغاء الاشتراك بنقرة واحدة عندما تطلب ذلك؛ ويمكن إيقاف الشعارات والصور.",
          "التجربة والرخصة: بحسب سياسة الخصوصية، ترسل التجربة إلى actnow.dev اسم التطبيق وإصداره ووقت البدء ومعرّف حاسوب مجزّأً في اتجاه واحد؛ ويُتحقق من رمز الرخصة نحو مرة أسبوعيًا مع الرمز وإصدار التطبيق واسم جهاز Mac ومعرّف طرازه وإصدار macOS والمعرّف المجزّأ، دون أي شيء عن ملفاتك.",
          "التحليلات والتشخيص: تقول السياسة إن التطبيقات لا تجمع إحصاءات استخدام ولا ترسل تقارير أعطال من تلقاء نفسها؛ ولا تغادر التشخيصات والملاحظات الجهاز إلا عندما ترسلها بعد إزالة العناوين وغيرها من البيانات الشخصية.",
          "النموذج البعيد الاختياري: معطّل افتراضيًا. تقول الوثائق وسياسة الخصوصية إنه عند تفعيله تذهب مقتطفات البريد والمسودات والأسئلة التي تحتاجها ميزات الذكاء الاصطناعي إلى المزوّد الذي اخترته، بما في ذلك المهام في الخلفية مثل الملخصات. ويقول سجل التغييرات إنه يتطلب موافقة صريحة، ويحفظ مفاتيح API في سلسلة مفاتيح macOS، ولا يرسل رموز الدخول وروابطه.",
          "وضع المطوّر لوكلاء الذكاء الاصطناعي معطّل افتراضيًا؛ بحسب المطوّر، ما يقرؤه الوكيل يذهب إلى مزوّد الذكاء الاصطناعي الخاص به وفق شروطه، ويقول سجل التغييرات إن الوكلاء لا يستطيعون إرسال بريد دون نقرتك في Inboxly.",
          "قراءة البريد: يقول المطوّر إن بريد HTML يُعرض دون سكربتات، وإن الصور البعيدة لا تُحمَّل إلا من مرسلين موثوقين، وتُزال أدوات التتبع، ولا تُلخَّص الرسائل التي تبدو تصيّدًا أبدًا، وتُحظر البرامج المموَّهة. لم تختبر PromptQuorum هذه الحمايات."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Inboxly مقابل البدائل",
        "content": [
          "أدوات البريد ومساعدات البريد هذه موجودة أيضًا في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Inboxly",
            "اخترها عندما": "تريد عميل بريد لـ Mac بذكاء اصطناعي يعمل على الـ Mac افتراضيًا",
            "السعر": "تجربة 15 يومًا؛ رخصة لمرة واحدة"
          },
          {
            "الأداة": "[Local AI Mail](/ar/power-local-llm/local-ai-mail-review)",
            "اخترها عندما": "تريد عميل بريد لـ Android بذكاء اصطناعي على الجهاز وGemini اختياري",
            "السعر": "مدفوع؛ الرخصة غير مذكورة"
          },
          {
            "الأداة": "[Inbox Zero](/ar/power-local-llm/inbox-zero-review)",
            "اخترها عندما": "تريد مساعد بريد مفتوح المصدر، مستضافًا أو ذاتي الاستضافة",
            "السعر": "مجاني جزئيًا؛ AGPL-3.0 مع شروط"
          },
          {
            "الأداة": "[Agentic Inbox](/ar/power-local-llm/agentic-inbox-review)",
            "اخترها عندما": "تريد وكيل بريد ذاتي الاستضافة على حساب Cloudflare الخاص بك",
            "السعر": "مجاني؛ Apache-2.0"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "من المطوّر",
        "content": [
          "أرسل York من ActNow هذه الملاحظة في 29 ديسمبر 2026. وهي كلمات المطوّر نفسه، لا تقييم مستقل من PromptQuorum. وفي 1 يناير 2027 أرسل York الأسعار الحالية.",
          "“يجمع Inboxly حسابات Gmail وiCloud وأي حساب IMAP في صندوق وارد واحد، ويضع في المقدمة الرسائل التي تحتاج إلى ردّ. ويعمل الذكاء الاصطناعي فيه على جهاز Mac لديك افتراضيًا. وما زال في مرحلة تجريبية.”"
        ],
        "note": "— York (ActNow)، مطوّر Inboxly"
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Inboxly مجاني؟",
            "a": "للتجربة فقط، بحسب المطوّر. Inboxly مجاني لمدة 15 يومًا على كل جهاز Mac دون إدخال شيء، ثم يحتاج إلى رخصة لمرة واحدة تذكر صفحة الأسعار أنها $8.99 لجهازين أو $11.99 لثلاثة أجهزة، مع التحديثات ودون اشتراك. يُعرض استرداد المبلغ خلال 14 يومًا. بحسب المطوّر، تظهر الضرائب عند إتمام الدفع. الأسعار بالدولار الأمريكي وقد تختلف الأسعار المحلية بحسب السوق والرسوم."
          },
          {
            "q": "هل يُرفع بريدي إلى أي مكان؟",
            "a": "بحسب المطوّر، ليس افتراضيًا: يمر البريد بين جهاز Mac وخوادم بريدك، ولا يمر أبدًا عبر خوادم ActNow، وتعمل النماذج على الـ Mac. وهناك ميزتان معطّلتان إلى أن تفعّلهما ترسلان البريد إلى مكان آخر: نموذج ذكاء اصطناعي بعيد مثل DeepSeek يتلقى المقتطفات التي يحتاجها، ووضع المطوّر الذي يتيح لوكيل ذكاء اصطناعي تربطه قراءة البريد، فيذهب ما قرأه إلى مزوّد الذكاء الاصطناعي الخاص بذلك الوكيل. لم تفحص PromptQuorum حركة الشبكة."
          },
          {
            "q": "ما الحسابات واللغات المدعومة؟",
            "a": "Gmail وiCloud وYahoo وAOL وFastmail وZoho وGMX وProton Mail (عبر Bridge) وQQ Mail وNetEase 163/126 وAliyun وTencent Exmail وأي خادم IMAP، بكلمة مرور تطبيق أو رمز تفويض؛ تسجيل الدخول إلى Outlook وExchange غير متاح بعد. الواجهة بالإنجليزية والصينية المبسّطة، ويصف المطوّر البحث بالصينية أو الإنجليزية. لا تذكر الصفحات التي اطّلعنا عليها لغات واجهة أو بحث أخرى."
          },
          {
            "q": "هل أحتاج إلى Apple Intelligence؟",
            "a": "لا، بحسب المطوّر. وبدونها يكتب نموذج الكتابة المشترك من ActNow (Qwen3 4B، أو Qwen3.5 2B على أجهزة Mac ذات 8 GB) على الـ Mac، ويعمل البحث بالمعنى (EmbeddingGemma 2) في الحالتين. تُشارَك النماذج مع تطبيقات المطوّر الأخرى، فلا يعيد جهاز Mac الذي يملكها تنزيلها."
          },
          {
            "q": "هل تستطيع وكلاء الذكاء الاصطناعي استخدام بريدي؟",
            "a": "بحسب المطوّر، نعم في وضع المطوّر المعطّل افتراضيًا: يمكن لوكلاء مثل Codex أو Claude العمل مع بريدك عبر MCP، ويقول سجل التغييرات إنهم لا يستطيعون إرسال بريد دون نقرتك في Inboxly. ما يقرؤه الوكيل يذهب إلى مزوّد الذكاء الاصطناعي الخاص به وفق شروطه. لم تختبر PromptQuorum هذه الميزة."
          },
          {
            "q": "هل يعمل على Windows أو أجهزة Mac بمعالج Intel أو iPhone؟",
            "a": "ليس حاليًا، بحسب المطوّر. تشترط الصفحات التي اطّلعنا عليها macOS 15 أو أحدث على Apple silicon (M1 أو أحدث) ولا تذكر إصدارًا لنظام Windows أو لأجهزة Mac بمعالج Intel أو iPhone."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Inboxly مستخدمي Mac بمعالج Apple silicon وmacOS 15 أو أحدث ممن يديرون عدة حسابات بريد، ومنها QQ Mail أو 163 أو IMAP العادي، ويريدون فرزًا وبحثًا بالمعنى وملخصات ومسودات بالذكاء الاصطناعي من نماذج تعمل على الـ Mac بحسب المطوّر، ويقبلون نسخة تجريبية مغلقة المصدر برخصة لمرة واحدة بعد تجربة 15 يومًا.",
          "التحفظات: هو برنامج تجريبي يقدّمه المطوّر كما هو، ويعتمد تسجيل الدخول على كلمات مرور التطبيقات دون Outlook أو Exchange، وأول تنزيل للنماذج نحو 1.3 GB ويضيف نموذج الكتابة نحو 2.3 GB، والنموذج البعيد الاختياري، المعطّل افتراضيًا، يرسل مقتطفات من البريد إلى المزوّد الذي تختاره، وتصريحات الخصوصية والمعالجة المحلية من المطوّر نفسه، ولم تختبر PromptQuorum التطبيق عمليًا."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[الصفحة الرئيسية لـ Inboxly](https://actnow.dev/inboxly) — نظرة عامة على المنتج والمتطلبات والأسئلة الشائعة.",
          "[الأسعار](https://actnow.dev/pricing) — التجربة وأسعار الرخصة والاسترداد.",
          "[صفحة التنزيل](https://actnow.dev/download/inboxly) — متطلب المنصة وملاحظة الحساب.",
          "[سجل التغييرات](https://actnow.dev/inboxly/changelog) — تواريخ الإصدارات والنموذج البعيد الاختياري ووضع المطوّر.",
          "[سياسة الخصوصية](https://actnow.dev/legal/privacy) — ما ترسله التطبيقات وإلى من.",
          "[الشروط](https://actnow.dev/legal/terms) — الرخصة والبائع والتقديم كما هو.",
          "[وثائق الذكاء الاصطناعي المحلي والبحث](https://actnow.dev/docs/inboxly/local-ai-and-search) — النماذج وميزات الذكاء الاصطناعي.",
          "[وثائق الحسابات والبريد](https://actnow.dev/docs/inboxly/accounts-and-mail) — المزوّدون وتسجيل الدخول.",
          "[وثائق التثبيت](https://actnow.dev/docs/installation) — ملف .dmg والتوثيق والمتطلبات.",
          "[وثائق النماذج المحلية والخصوصية](https://actnow.dev/docs/privacy-and-models) — ما يبقى على الـ Mac.",
          "[ActNow](https://actnow.dev) — موقع المطوّر وتطبيقاته لنظام Mac."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Refto](/ar/power-local-llm/refto-review) — تطبيق لنظامي Mac وWindows من المطوّر نفسه يجد الصور والفيديو وملفات PDF بحسب محتواها.",
          "[مراجعة Local AI Mail](/ar/power-local-llm/local-ai-mail-review) — عميل بريد لـ Android بذكاء اصطناعي على الجهاز.",
          "[مراجعة Inbox Zero](/ar/power-local-llm/inbox-zero-review) — مساعد بريد مفتوح المصدر، مستضاف أو ذاتي الاستضافة.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-22",
    "dateModified": "2027-01-01",
    "next_refresh_due": "2027-06-22",
    "theme": "Overview & Reference",
    "heroImage": "/images/inboxly-review-hero-ko.webp",
    "title": "Inboxly 리뷰: 로컬 AI로 분류·검색·초안 작성을 하는 Mac 메일 앱",
    "seoTitle": "Inboxly 리뷰: 로컬 AI를 쓰는 Mac 메일 앱",
    "intro": "Inboxly는 개발사 ActNow가 만든 Mac용 메일 앱으로, Gmail, iCloud, QQ Mail, 163, 모든 IMAP 계정을 하나의 받은편지함에 모아 AI로 메일을 분류, 검색, 요약, 번역하고 답장 초안을 작성합니다. 개발사에 따르면 모델은 기본적으로 Mac에서 실행되며 메일은 개발사의 서버를 거치지 않습니다. 원격 AI 모델은 선택 사항입니다. Apple silicon용 베타 버전이며 15일 무료 체험과 1회 결제 유료 라이선스가 있습니다. 이 리뷰는 AI, 개인정보, 계정, 가격, 제약을 다룹니다.",
    "metaDescription": "Inboxly는 개발사에 따르면 AI가 기본적으로 Mac에서 실행되는 Mac 메일 베타 앱입니다. 계정, 가격, 개인정보, 선택형 원격 모델을 확인했습니다.",
    "twitterDescription": "Inboxly 리뷰: 개발사에 따르면 Mac에서 실행되는 AI 모델로 분류·검색·초안을 작성하는 Mac 메일 베타 앱. 변경 내역에 선택형 원격 모델 기재. 직접 테스트하지 않음.",
    "audience": "메일 계정이 여러 개인 Apple silicon Mac 사용자 중 클라우드 메일 서비스 없이 AI 분류, 검색, 초안 작성을 원하고 계정, 모델, 개인정보, 가격, 베타 상태에 관한 사실이 필요한 분.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Inboxly review",
    "targetKeywords": [
      "inboxly 리뷰",
      "mac 메일 앱 로컬 ai",
      "ai 메일 클라이언트 mac",
      "메일 의미 검색 mac",
      "mac 메일 앱 앱 비밀번호 imap"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Inboxly는 Gmail, iCloud, QQ Mail, 163, 모든 IMAP 계정을 하나의 받은편지함에 모아 AI로 메일을 분류·검색·요약·번역·작성하는 Mac 메일 앱(베타, Apple silicon, macOS 15 이상)입니다. 개발사에 따르면 모델은 기본적으로 Mac에서 실행되고 메일은 개발사의 서버를 거치지 않으며, DeepSeek 같은 원격 모델은 선택 사항입니다.** 클로즈드 소스이고 앱 비밀번호로 로그인하며, 15일 무료 체험 후 1회 결제 라이선스를 구매합니다. 이 리뷰는 개발사의 페이지와 문서에 근거하며 직접 테스트한 결과가 아닙니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Inboxly는 AI를 Mac에서 실행합니까?",
        "answer": "개발사에 따르면 기본적으로 그렇습니다. 홈페이지, 문서, 개인정보 처리방침은 분류, 의미 검색, 요약, 번역, 초안이 Mac의 모델(Apple Intelligence, Apple 번역 또는 ActNow 공유 모델)에서 나오며 메일은 ActNow의 서버를 거치지 않는다고 설명합니다. 또한 DeepSeek 같은 원격 모델을 쓰는 옵션(기본적으로 꺼짐)도 설명합니다. 켜면 메일 발췌, 초안, 질문이 선택한 제공업체로 전송됩니다.",
        "bullets": [
          "클로즈드 소스, Mac마다 15일 무료 체험 후 1회 결제 라이선스. 기본은 로컬 모델이며 원격 모델은 선택 사항입니다.",
          "Apple silicon의 macOS 15 이상, 화면은 영어와 중국어 간체, Outlook과 Exchange 로그인은 아직 없음.",
          "확인한 최신 릴리스: 0.1.0-beta.15, 2026년 12월 20일 공개."
        ],
        "updatedDate": "2027-01-01"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Inboxly 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-inboxly"
      },
      {
        "label": "모델과 AI 기능",
        "anchor": "models-and-ai"
      },
      {
        "label": "개인정보, 네트워크, 에이전트",
        "anchor": "privacy"
      },
      {
        "label": "대안",
        "anchor": "vs-alternatives"
      },
      {
        "label": "개발자의 말",
        "anchor": "from-the-maker"
      },
      {
        "label": "자주 묻는 질문",
        "anchor": "faq"
      },
      {
        "label": "총평",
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
            "text": "Inboxly는 여러 계정을 하나의 받은편지함에 모으고, 개발사에 따르면 Mac에서 실행되는 AI 모델로 메일을 분류·검색·요약하고 초안을 작성하는 Mac 메일 베타 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "계정마다 앱 비밀번호로 추가하면 Inboxly가 모델을 한 번 내려받은 뒤 답장이 필요한 메일을 위로 올리고, 의미로 메일을 찾고, 요약과 초안을 작성합니다. 개발사에 따르면 기본적으로 메일은 Mac과 메일 서버 사이로만 오갑니다. 원격 모델은 선택 사항이며, PromptQuorum은 이 설명들을 검증하지 않았습니다."
          }
        ],
        "items": [
          "베타 0.1.0-beta.15(2026년 12월 20일), Apple silicon Mac의 macOS 15 이상용. 화면은 영어와 중국어 간체.",
          "클로즈드 소스, Mac마다 15일 무료 체험 후 2대용 $8.99 또는 3대용 $11.99의 1회 결제 라이선스, 업데이트 포함.",
          "의미 검색에 약 1.3 GB, 글쓰기 모델에 약 2.3 GB가 더 필요하며, 개발사는 메모리 16 GB를 권장하고 8 GB에서는 더 가벼운 모델로 동작한다고 밝힙니다.",
          "로그인은 앱 비밀번호 또는 인증 코드를 쓰며 Outlook과 Exchange는 아직 없습니다. 원격 모델(변경 내역)과 AI 에이전트용 개발자 모드는 선택 사항이며, 개발사에 따르면 에이전트가 읽은 내용은 해당 에이전트의 AI 제공업체로 전송됩니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Inboxly 받기",
        "content": [
          "**ActNow 웹사이트에서 Inboxly를 내려받으며, 체험은 앱을 처음 열 때 시작됩니다.** 설치 문서는 서명되고 Apple 공증을 받은 .dmg를 응용 프로그램 폴더로 끌어다 놓는 방식을 설명합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[actnow.dev/inboxly](https://actnow.dev/inboxly)"
          },
          {
            "항목": "Mac 다운로드",
            "링크": "[Mac 다운로드](https://actnow.dev/download/inboxly)"
          },
          {
            "항목": "가격",
            "링크": "[가격](https://actnow.dev/pricing)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://actnow.dev/docs/inboxly)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://actnow.dev/legal/privacy)"
          },
          {
            "항목": "이용약관",
            "링크": "[이용약관](https://actnow.dev/legal/terms)"
          },
          {
            "항목": "변경 내역",
            "링크": "[변경 내역](https://actnow.dev/inboxly/changelog)"
          }
        ],
        "note": "개발사는 Mac마다 15일 무료 체험과 이후 1회 결제 라이선스를 안내하며 버전 0.1.0-beta.15를 베타로 표시합니다. 다운로드 페이지와 설치 문서는 다운로드에 무료 ActNow 계정이 필요하다고 안내합니다. 앱 자체에는 로그인이 없습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Inboxly"
        ],
        "rows": [
          {
            "항목": "버전",
            "Inboxly": "0.1.0-beta.15(베타)"
          },
          {
            "항목": "공개일",
            "Inboxly": "2026년 12월 20일"
          },
          {
            "항목": "마지막 업데이트",
            "Inboxly": "2026년 12월 20일 릴리스"
          },
          {
            "항목": "라이선스",
            "Inboxly": "독점, 클로즈드 소스"
          },
          {
            "항목": "플랫폼",
            "Inboxly": "macOS 15+, Apple silicon"
          },
          {
            "항목": "체험",
            "Inboxly": "Mac마다 15일"
          },
          {
            "항목": "가격",
            "Inboxly": "$8.99(2대) / $11.99(3대)"
          },
          {
            "항목": "개발사",
            "Inboxly": "ActNow(판매: ActionNow, LLC)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-inboxly",
        "title": "Inboxly의 기능",
        "content": [
          "**Inboxly는 Gmail, iCloud, Yahoo, Fastmail, QQ Mail, NetEase 163/126, Aliyun, Tencent Exmail, 모든 IMAP 서버를 하나의 받은편지함에 모으고 AI로 내가 처리해야 할 메일을 먼저 보여 줍니다.** 개발사에 따르면 메일은 주요, 업데이트, 프로모션으로 분류되고, '답장 필요' 보기에는 답을 기다리는 메일만 마감, 회의, 콜드 아웃리치, 의심 같은 태그와 함께 표시되며, 홈에는 각 줄이 원본 메일로 연결되는 오늘의 브리프가 나타납니다.",
          "개발사는 핵심 요점이 담긴 한 줄 대화 요약, 문단별 번역, 첨부 파일 텍스트와 스캔 PDF까지 포함하는 의미 검색, 읽은 메시지를 인용해 답하는 '메일함에 질문' 팔레트, 한 문장을 모르는 부분은 자리 표시자로 남긴 답장으로 바꾸는 'AI로 초안 작성'도 설명합니다. 그 밖에 인증 코드용 노치·메뉴 막대 패널, 다시 알림, 예약 발송, 안전한 구독 해지, Spotlight, 위젯이 있습니다."
        ]
      },
      "details": {
        "id": "models-and-ai",
        "title": "모델과 AI 기능",
        "content": [
          "**Inboxly는 사용자가 선택하면 Apple Intelligence나 Apple 번역을, 그렇지 않으면 ActNow 공유 모델을 씁니다. 의미 검색에는 EmbeddingGemma 2, 글쓰기에는 Qwen3 4B(메모리 8 GB Mac에서는 더 가벼운 Qwen3.5 2B)입니다.** 문서에 따르면 모델은 개발사의 다른 앱이 함께 쓰는 공유 ActNow 폴더에 한 번만 내려받고, 캐시된 뒤에는 분류, 오늘의 브리프, 검색이 오프라인으로 동작합니다.",
          "PromptQuorum은 앱을 설치하거나 모델을 실행하지 않았습니다. 이용약관은 앱이 내려받는 모델에 각자의 라이선스가 적용된다고 밝힙니다. 홈페이지, 문서, 개인정보 처리방침, 0.1.0-beta.14 변경 내역은 설정의 선택형 원격 모델(기본적으로 꺼짐)도 설명합니다."
        ],
        "columns": [
          "항목",
          "개발사 설명"
        ],
        "rows": [
          {
            "항목": "의미 검색",
            "개발사 설명": "EmbeddingGemma 2, 약 1.3 GB"
          },
          {
            "항목": "글쓰기 모델",
            "개발사 설명": "Qwen3 4B, 8 GB Mac은 Qwen3.5 2B"
          },
          {
            "항목": "글쓰기 모델 용량",
            "개발사 설명": "약 2.3 GB 추가"
          },
          {
            "항목": "Apple 옵션",
            "개발사 설명": "Apple Intelligence, Apple 번역"
          },
          {
            "항목": "메모리",
            "개발사 설명": "16 GB 권장, 8 GB도 동작"
          },
          {
            "항목": "원격 모델",
            "개발사 설명": "선택 사항(예: DeepSeek), 동의 필요"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보, 네트워크, 에이전트",
        "content": [
          "**개발사에 따르면 Inboxly는 메일 서버와 직접 통신하고 중간에 ActNow 서버가 없으며 모델은 Mac에서 실행됩니다.** 개인정보 처리방침에는 앱의 다른 연결이 나열되어 있으며, PromptQuorum은 네트워크 트래픽을 점검하지 않았고 이 설명들을 검증하지 않았습니다."
        ],
        "items": [
          "메일과 로그인: 앱은 제공업체별 앱 비밀번호 또는 인증 코드로 IMAP과 SMTP에 연결하며, 문서에 따르면 Outlook과 Exchange의 OAuth 로그인은 아직 없습니다. 확인한 페이지에는 앱 비밀번호가 어디에 저장되는지 나와 있지 않습니다.",
          "기타 연결: 메일 서버 외에 개발사가 밝힌 연결은 모델 다운로드, 업데이트 확인, actnow.dev에서의 체험·라이선스 확인, 낯선 제공업체의 메일 서버 찾기, 각 회사 사이트에서 가져오는 회사 로고, 신뢰하는 메일의 원격 이미지, 그리고 요청할 때의 원클릭 수신 거부입니다. 로고와 이미지는 끌 수 있습니다.",
          "체험과 라이선스: 개인정보 처리방침에 따르면 체험 시 actnow.dev에 앱 이름, 버전, 시작 시각, 단방향 해시된 컴퓨터 식별자를 보냅니다. 라이선스 코드는 약 일주일에 한 번 코드, 앱 버전, Mac의 이름과 모델 식별자, macOS 버전, 해시된 식별자와 함께 확인되며 파일에 관한 정보는 보내지 않습니다.",
          "분석과 진단: 방침에 따르면 앱은 사용 통계를 수집하지 않고 충돌 보고서를 자동으로 보내지 않습니다. 진단과 피드백은 주소 등 개인 정보를 제거한 뒤 사용자가 보낼 때만 외부로 나갑니다.",
          "선택형 원격 모델: 기본적으로 꺼져 있습니다. 문서와 개인정보 처리방침에 따르면 켜면 AI 기능에 필요한 메일 발췌, 초안, 질문이 선택한 제공업체로 전송되며, 요약 같은 백그라운드 작업도 마찬가지입니다. 변경 내역에 따르면 명시적 동의가 필요하고 API 키는 macOS 키체인에 저장되며 로그인 코드와 링크는 전송되지 않습니다.",
          "AI 에이전트용 개발자 모드는 기본적으로 꺼져 있습니다. 개발사에 따르면 에이전트가 읽은 내용은 해당 에이전트의 AI 제공업체로 그 약관에 따라 전송되며, 변경 내역에 따르면 에이전트는 Inboxly에서 사용자가 클릭하지 않으면 메일을 보낼 수 없습니다.",
          "메일 읽기: 개발사에 따르면 HTML 메일은 스크립트 없이 표시되고, 원격 이미지는 신뢰할 수 있는 발신자에게서만 불러오며, 추적기는 제거되고, 피싱으로 의심되는 메일은 요약되지 않으며, 위장된 프로그램은 차단됩니다. PromptQuorum은 이 보호 기능을 테스트하지 않았습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Inboxly와 대안 비교",
        "content": [
          "다음 메일 및 이메일 어시스턴트 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Inboxly",
            "이럴 때 선택": "기본적으로 Mac에서 AI가 실행되는 Mac 메일 클라이언트를 원할 때",
            "가격": "15일 체험, 1회 라이선스"
          },
          {
            "도구": "[Local AI Mail](/ko/power-local-llm/local-ai-mail-review)",
            "이럴 때 선택": "기기 내 AI와 선택형 Gemini를 쓰는 Android 메일 클라이언트를 원할 때",
            "가격": "유료, 라이선스 미표기"
          },
          {
            "도구": "[Inbox Zero](/ko/power-local-llm/inbox-zero-review)",
            "이럴 때 선택": "호스팅형 또는 자체 호스팅 오픈소스 이메일 어시스턴트를 원할 때",
            "가격": "프리미엄, AGPL-3.0 및 추가 조건"
          },
          {
            "도구": "[Agentic Inbox](/ko/power-local-llm/agentic-inbox-review)",
            "이럴 때 선택": "내 Cloudflare 계정에서 돌리는 자체 호스팅 이메일 에이전트를 원할 때",
            "가격": "무료, Apache-2.0"
          }
        ]
      },
      "fromTheMaker": {
        "id": "from-the-maker",
        "title": "개발자의 말",
        "content": [
          "ActNow의 York 님이 2026년 12월 29일에 이 메모를 보내 주셨습니다. 개발자 본인의 말씀이며 PromptQuorum의 독립적인 평가가 아닙니다. 2027년 1월 1일에는 York 님이 현재 가격을 알려 주셨습니다.",
          "“Inboxly는 Gmail, iCloud 및 모든 IMAP 계정을 하나의 받은편지함에 모으고 답장이 필요한 메일을 맨 앞에 보여 줍니다. AI는 기본적으로 사용자의 Mac에서 실행됩니다. 아직 베타 단계입니다.”"
        ],
        "note": "— York(ActNow), Inboxly 개발자"
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Inboxly는 무료입니까?",
            "a": "개발사에 따르면 체험 기간에만 무료입니다. Mac마다 아무것도 입력하지 않고 15일 동안 무료로 쓸 수 있고, 그 뒤에는 가격 페이지에 2대용 $8.99 또는 3대용 $11.99로 표시된 1회 결제 라이선스가 필요하며 업데이트가 포함되고 구독은 없습니다. 14일 이내 환불이 제공됩니다. 개발사에 따르면 세금은 결제 시 표시됩니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
          },
          {
            "q": "메일이 어딘가에 업로드됩니까?",
            "a": "개발사에 따르면 기본적으로는 아닙니다. 메일은 Mac과 메일 서버 사이로 오가며 ActNow의 서버를 거치지 않고, 모델은 Mac에서 실행됩니다. 켜기 전까지 꺼져 있는 두 기능은 메일을 다른 곳으로 보냅니다. DeepSeek 같은 원격 AI 모델은 AI에 필요한 발췌를 받고, 개발자 모드에서는 연결한 AI 에이전트가 메일을 읽을 수 있으며 그 내용은 해당 에이전트의 AI 제공업체로 전송됩니다. PromptQuorum은 네트워크 트래픽을 점검하지 않았습니다."
          },
          {
            "q": "어떤 계정과 언어를 지원합니까?",
            "a": "Gmail, iCloud, Yahoo, AOL, Fastmail, Zoho, GMX, Proton Mail(Bridge 경유), QQ Mail, NetEase 163/126, Aliyun, Tencent Exmail, 모든 IMAP 서버를 앱 비밀번호 또는 인증 코드로 지원하며 Outlook과 Exchange 로그인은 아직 없습니다. 화면은 영어와 중국어 간체뿐이어서 한국어 화면은 없고, 개발사가 설명하는 검색 언어는 중국어와 영어입니다. 한국어 메일의 검색이나 번역 지원 여부는 확인한 페이지에 나와 있지 않습니다."
          },
          {
            "q": "Apple Intelligence가 필요합니까?",
            "a": "개발사에 따르면 필요하지 않습니다. 없으면 ActNow 공유 글쓰기 모델(Qwen3 4B, 메모리 8 GB Mac에서는 Qwen3.5 2B)이 Mac에서 작성하고, 의미 검색(EmbeddingGemma 2)은 어느 쪽이든 동작합니다. 모델은 개발사의 다른 앱과 공유되므로 이미 가지고 있는 Mac은 다시 내려받지 않습니다."
          },
          {
            "q": "AI 에이전트가 내 메일을 쓸 수 있습니까?",
            "a": "개발사에 따르면 기본적으로 꺼진 개발자 모드에서 가능합니다. Codex나 Claude 같은 에이전트가 MCP로 메일을 다룰 수 있고, 변경 내역에 따르면 Inboxly에서 사용자가 클릭하지 않으면 메일을 보낼 수 없습니다. 에이전트가 읽은 내용은 해당 에이전트의 AI 제공업체로 그 약관에 따라 전송됩니다. PromptQuorum은 이 기능을 테스트하지 않았습니다."
          },
          {
            "q": "Windows, Intel Mac, iPhone에서 실행됩니까?",
            "a": "개발사에 따르면 현재는 아닙니다. 확인한 페이지는 Apple silicon(M1 이상)의 macOS 15 이상을 요구하며 Windows, Intel Mac, iPhone용 버전은 언급하지 않습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Inboxly는 macOS 15 이상의 Apple silicon Mac에서 QQ Mail, 163, 일반 IMAP을 포함한 여러 메일 계정을 쓰면서, 개발사에 따르면 Mac에서 실행되는 모델로 AI 분류, 의미 검색, 요약, 초안 작성을 원하고, 클로즈드 소스 베타와 15일 체험 후 1회 결제 라이선스를 받아들일 수 있는 사용자에게 맞습니다.",
          "유의할 점: 개발사가 있는 그대로 제공하는 베타 소프트웨어이고, 로그인이 앱 비밀번호에 의존하며 Outlook과 Exchange가 없고, 처음 모델 다운로드가 약 1.3 GB이며 글쓰기 모델이 약 2.3 GB 더 필요하고, 선택형 원격 모델(기본적으로 꺼짐)은 메일 발췌를 선택한 제공업체로 보내며, 개인정보와 로컬 처리에 관한 설명은 개발사 자체의 것이고, PromptQuorum이 앱을 직접 테스트하지 않았다는 점입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Inboxly 홈페이지](https://actnow.dev/inboxly) — 제품 개요, 요구 사항, FAQ.",
          "[가격](https://actnow.dev/pricing) — 체험, 라이선스 가격, 환불.",
          "[다운로드 페이지](https://actnow.dev/download/inboxly) — 플랫폼 요구 사항과 계정 안내.",
          "[변경 내역](https://actnow.dev/inboxly/changelog) — 릴리스 날짜, 선택형 원격 모델, 개발자 모드.",
          "[개인정보 처리방침](https://actnow.dev/legal/privacy) — 앱이 무엇을 누구에게 보내는지.",
          "[이용약관](https://actnow.dev/legal/terms) — 라이선스, 판매자, 있는 그대로 제공.",
          "[로컬 AI 및 검색 문서](https://actnow.dev/docs/inboxly/local-ai-and-search) — 모델과 AI 기능.",
          "[계정 및 메일 문서](https://actnow.dev/docs/inboxly/accounts-and-mail) — 지원 제공업체와 로그인.",
          "[설치 문서](https://actnow.dev/docs/installation) — .dmg, 공증, 요구 사항.",
          "[로컬 모델 및 개인정보 문서](https://actnow.dev/docs/privacy-and-models) — Mac에 남는 것.",
          "[ActNow](https://actnow.dev) — 개발사 사이트와 Mac 앱 목록."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Refto 리뷰](/ko/power-local-llm/refto-review) — 같은 개발사의, 이미지·영상·PDF를 내용으로 찾는 Mac·Windows 앱.",
          "[Local AI Mail 리뷰](/ko/power-local-llm/local-ai-mail-review) — 기기 내 AI를 쓰는 Android 메일 클라이언트.",
          "[Inbox Zero 리뷰](/ko/power-local-llm/inbox-zero-review) — 호스팅형 또는 자체 호스팅 오픈소스 이메일 어시스턴트.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
