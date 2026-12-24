// Rakugo Review: browser roleplay chat for SillyTavern cards
// Slug: rakugo-review
// Sources: rakugo.chat (home, /privacy updated 2026-12-13, /terms, /guide/*, /guides/sillytavern-iphone|android|alternative), read 2026-12-16.
// No hands-on testing. No version number or release date is published.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-16",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-16",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/rakugo-review-hero-en.webp",
    "title": "Rakugo Review: Roleplay Chat in the Browser for SillyTavern Cards",
    "seoTitle": "Rakugo Review: SillyTavern Cards on iPhone and Browser",
    "intro": "Rakugo is a web app from PlusDocs Inc. for chats and stories with AI characters. This review covers what its website, guide, privacy page and terms document about storage, models, your own model server and limits.",
    "metaDescription": "Rakugo review: browser roleplay app that reads SillyTavern cards. Free replies, your own API key or model server, what stays on your device, and limits.",
    "twitterDescription": "Rakugo review: a browser roleplay app for SillyTavern cards, lorebooks and chats. Library on your device, replies from a model provider.",
    "audience": "People who want SillyTavern-style roleplay on a phone or computer without installing anything.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Rakugo review",
    "targetKeywords": [
      "rakugo review",
      "rakugo ai",
      "rakugo chat",
      "sillytavern on iphone",
      "sillytavern alternative no install",
      "sillytavern character cards online",
      "browser ai roleplay app",
      "rakugo privacy"
    ],
    "current_hardware_mentioned": [
      "iPhone"
    ],
    "leadAnswerBlock": "**Rakugo is a roleplay and story chat app that runs in the browser and imports SillyTavern files, so there is nothing to install.** Rakugo itself runs no model: a model provider or your own model server writes the replies. Based on the developer's public pages, without hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Is Rakugo a way to use SillyTavern cards on an iPhone?",
        "answer": "Yes, for importing and chatting. It is a different app, not SillyTavern, and leaves out some SillyTavern features.",
        "bullets": [
          "Imports character cards (PNG or JSON), lorebooks, chats and the Character.AI data export.",
          "Free to try without an account, with daily free replies after sign-in.",
          "Extensions and regex scripts do not run."
        ],
        "updatedDate": "2026-12-16"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Rakugo",
        "anchor": "get-it"
      },
      {
        "label": "Rakugo at a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Rakugo Is",
        "anchor": "what-is-rakugo"
      },
      {
        "label": "Models, Your Own Server and Privacy",
        "anchor": "models-privacy"
      },
      {
        "label": "What Rakugo Leaves Out",
        "anchor": "limits"
      },
      {
        "label": "Rakugo vs. Alternatives",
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
            "text": "Rakugo, run by PlusDocs Inc., is a free-to-try browser app for chats, roleplay scenes and co-written stories with AI characters."
          },
          {
            "type": "plain-terms",
            "text": "Your characters and chats stay in your browser; the text for each reply is sent to whichever model you pick."
          }
        ],
        "items": [
          "Storage: the developer says its server holds no copy of your library.",
          "Models: Rakugo's hosted models, or your own connection.",
          "Your own model server: possible, with an https:// address or on the same device.",
          "Backups: your job, because a browser can delete saved site data.",
          "Openness: no public repository or license was found."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Rakugo",
        "content": [
          "**Open rakugo.chat in a browser to use Rakugo.** On an iPhone you can add it to the Home Screen through Safari's Share menu."
        ],
        "columns": [
          "Channel",
          "Get It"
        ],
        "rows": [
          {
            "Channel": "Website",
            "Get It": "[rakugo.chat](https://rakugo.chat/)"
          },
          {
            "Channel": "Privacy policy",
            "Get It": "[Rakugo privacy page](https://rakugo.chat/privacy)"
          },
          {
            "Channel": "Terms",
            "Get It": "[Rakugo terms of use](https://rakugo.chat/terms)"
          },
          {
            "Channel": "Guide",
            "Get It": "[Rakugo guide](https://rakugo.chat/guide)"
          }
        ],
        "note": "No app store listing or public source repository was found. rakugo.app is a different product (Japanese language learning)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Rakugo at a Glance",
        "columns": [
          "Attribute",
          "Rakugo"
        ],
        "rows": [
          {
            "Attribute": "Platform",
            "Rakugo": "Web browser on phone or computer"
          },
          {
            "Attribute": "Price",
            "Rakugo": "Free replies; your own key costs what your provider bills"
          },
          {
            "Attribute": "License",
            "Rakugo": "No public license or repository found"
          },
          {
            "Attribute": "Runs offline",
            "Rakugo": "Not documented"
          },
          {
            "Attribute": "Group chats",
            "Rakugo": "Not stated (roleplay scenes have a cast list)"
          },
          {
            "Attribute": "Lorebooks / world info",
            "Rakugo": "Yes, including SillyTavern World Info files"
          },
          {
            "Attribute": "Version / last update",
            "Rakugo": "No version number or release date published; guide pages dated December 2026"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-rakugo",
        "title": "What Rakugo Is",
        "content": [
          "**Rakugo is a web app with three chat modes: Conversation, Roleplay and Story.** Roleplay adds dice rolls and a cast list that tracks the people in a scene. You can make characters, personas, lorebooks and scenarios.",
          "Importing covers SillyTavern cards (versions 2 and 3), lorebooks and JSONL chats, up to 50 files at once, plus chats saved with the CAI Tools extension. The Home Screen app on an iPhone keeps its own library, separate from Safari's, so move it with a backup file."
        ]
      },
      "models": {
        "id": "models-privacy",
        "title": "Models, Your Own Server and Privacy",
        "content": [
          "**Hosted models:** the guide lists GPT-6 Luna and Claude Haiku 5.5 as fast models with free replies: 30 per device without an account, 50 a day when signed in. Claude Sonnet 5.5 and Opus 5.5 need credits, shown as not yet on sale when this was read.",
          "**Your own connection:** OpenRouter, OpenAI, Anthropic, Google Gemini or another service in the OpenAI format. Rakugo says these replies go straight from your device to the provider and it sets no reply limit.",
          "**Your own model server:** the address has to start with https://. Plain http:// works only for a server on the same device, so on an iPhone a home-network server at an http:// address will not connect. Rakugo's pages do not name Ollama, LM Studio or KoboldCpp.",
          "**Privacy, as the developer states it:** with Rakugo's models the prompt passes through its relay to OpenRouter and hosts with a zero-retention policy. It keeps usage records without the text for 120 days, and anonymous usage counts are always sent and cannot be turned off. This review did not inspect network traffic."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "What Rakugo Leaves Out",
        "items": [
          "**SillyTavern extensions and regex scripts** are kept for export but do not run.",
          "**No sampler settings;** each chat has reply length, a creativity slider and a writing style.",
          "**Advanced lorebook settings** are stored but not used yet.",
          "**No character gallery:** you bring or write your own characters.",
          "**Sexually explicit writing:** Rakugo's own models do not write it.",
          "**Safari storage:** Safari can delete saved site data after 7 days without a visit unless the app is on the Home Screen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Rakugo vs. Alternatives",
        "itemHeadings": true,
        "columns": [
          "App",
          "Platforms",
          "Price and license",
          "Where the model runs",
          "Key difference"
        ],
        "rows": [
          {
            "App": "Rakugo",
            "Platforms": "Web browser",
            "Price and license": "Free replies; no public license found",
            "Where the model runs": "Hosted models or your connection",
            "Key difference": "Nothing to install; reads SillyTavern files"
          },
          {
            "App": "[RisuAI](/power-local-llm/risuai-review)",
            "Platforms": "Web, desktop, mobile",
            "Price and license": "Free, GPL 3.0",
            "Where the model runs": "Your backend or an API you supply",
            "Key difference": "Open source with desktop installers"
          },
          {
            "App": "[Agnai](/power-local-llm/agnai-review)",
            "Platforms": "Web, self-hosted",
            "Price and license": "Free, AGPL-3.0",
            "Where the model runs": "Your backend or an API",
            "Key difference": "Built for shared, multi-user chats"
          },
          {
            "App": "[Swerve](/power-local-llm/swerve-ai-review)",
            "Platforms": "iPhone, Android",
            "Price and license": "Freemium, no public repository found",
            "Where the model runs": "Developer's cloud service",
            "Key difference": "Large catalog of community characters"
          }
        ],
        "note": "Details of other apps change; check their own pages."
      },
      "faq": {
        "id": "faq",
        "title": "FAQ",
        "faqs": [
          {
            "q": "Is Rakugo local AI?",
            "a": "Only if you connect it to a model server you run yourself. Otherwise the replies come from a hosted model, even though your library stays on your device."
          },
          {
            "q": "Does Rakugo sync between phone and computer?",
            "a": "No. The library does not follow your account; you download a backup on one device and restore it on the other."
          },
          {
            "q": "Are Rakugo backups encrypted?",
            "a": "No. The developer says anyone with the backup file can read your chats. API keys are left out of it."
          },
          {
            "q": "Do I need an account?",
            "a": "Not to try it or to use your own connection. Signing in uses an email one-time code and raises the free replies."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Rakugo suits people who want their SillyTavern characters on a phone without running a server, and who accept a hosted model or bring their own key.",
          "If you need extensions, sampler control or open source, stay with SillyTavern or look at [RisuAI](/power-local-llm/risuai-review)."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Rakugo guide: models and credits](https://rakugo.chat/guide/models) — models, free replies, own connections.",
          "[Rakugo guide: library and backups](https://rakugo.chat/guide/your-library) — storage, backups, iPhone notes.",
          "[Rakugo privacy page](https://rakugo.chat/privacy) — data handling.",
          "[Rakugo terms of use](https://rakugo.chat/terms) — operator and content rules.",
          "[SillyTavern on iPhone](https://rakugo.chat/guides/sillytavern-iphone) — the https:// requirement and missing features.",
          "[SillyTavern alternative](https://rakugo.chat/guides/sillytavern-alternative) — differences from SillyTavern."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[RisuAI Review](/power-local-llm/risuai-review) — an open-source roleplay frontend.",
          "[SillyTavern vs Agnai vs RisuAI](/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — three frontends compared.",
          "[The Local AI App Directory](/directory) — local, hybrid and cloud AI apps."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-16",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-16",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/rakugo-review-hero-de.webp",
    "title": "Rakugo im Test-Überblick: Rollenspiel-Chat im Browser für SillyTavern-Karten",
    "seoTitle": "Rakugo: SillyTavern-Karten auf iPhone und im Browser",
    "intro": "Rakugo ist eine Web-App der PlusDocs Inc. für Chats und Geschichten mit KI-Charakteren. Dieser Überblick fasst zusammen, was Website, Anleitung, Datenschutzseite und Nutzungsbedingungen über Speicherung, Modelle, eigene Modellserver und Grenzen dokumentieren.",
    "metaDescription": "Rakugo: Rollenspiel-App im Browser, die SillyTavern-Karten liest. Freie Antworten, eigener API-Schlüssel oder Modellserver, Daten auf dem Gerät, Grenzen.",
    "twitterDescription": "Rakugo: Rollenspiel im Browser mit SillyTavern-Karten, Lorebooks und Chats. Bibliothek auf Ihrem Gerät, Antworten von einem Modellanbieter.",
    "audience": "Alle, die Rollenspiel im SillyTavern-Stil ohne Installation auf Handy oder Computer nutzen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Rakugo Test",
    "targetKeywords": [
      "rakugo test",
      "rakugo ki",
      "rakugo chat",
      "sillytavern iphone",
      "sillytavern alternative ohne installation",
      "sillytavern charakterkarten online",
      "ki rollenspiel app browser",
      "rakugo datenschutz"
    ],
    "current_hardware_mentioned": [
      "iPhone"
    ],
    "leadAnswerBlock": "**Rakugo ist eine Chat-App für Rollenspiele und Geschichten, die im Browser läuft und SillyTavern-Dateien importiert – installiert wird nichts.** Rakugo selbst führt kein Modell aus: Die Antworten schreibt ein Modellanbieter oder Ihr eigener Modellserver. Grundlage sind die öffentlichen Seiten des Entwicklers, ohne eigenen Praxistest.",
    "quickAnswerTop": {
      "de": {
        "question": "Lassen sich SillyTavern-Karten mit Rakugo auf dem iPhone nutzen?",
        "answer": "Ja, für Import und Chat. Rakugo ist eine eigene App, nicht SillyTavern, und lässt einige SillyTavern-Funktionen weg.",
        "bullets": [
          "Importiert Charakterkarten (PNG oder JSON), Lorebooks, Chats und den Datenexport von Character.AI.",
          "Ohne Konto ausprobierbar, nach Anmeldung mit täglichen Gratis-Antworten.",
          "Erweiterungen und Regex-Skripte laufen nicht."
        ],
        "updatedDate": "2026-12-16"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Rakugo nutzen",
        "anchor": "get-it"
      },
      {
        "label": "Rakugo auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Rakugo ist",
        "anchor": "what-is-rakugo"
      },
      {
        "label": "Modelle, eigener Server und Datenschutz",
        "anchor": "models-privacy"
      },
      {
        "label": "Was Rakugo weglässt",
        "anchor": "limits"
      },
      {
        "label": "Rakugo und Alternativen",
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
            "text": "Rakugo, betrieben von der PlusDocs Inc., ist eine kostenlos ausprobierbare Browser-App für Chats, Rollenspielszenen und gemeinsam geschriebene Geschichten mit KI-Charakteren."
          },
          {
            "type": "plain-terms",
            "text": "Charaktere und Chats bleiben in Ihrem Browser; der Text für jede Antwort geht an das gewählte Modell."
          }
        ],
        "items": [
          "Speicherung: Laut Entwickler hat sein Server keine Kopie Ihrer Bibliothek.",
          "Modelle: gehostete Rakugo-Modelle oder eine eigene Verbindung.",
          "Eigener Modellserver: möglich, mit https://-Adresse oder auf demselben Gerät.",
          "Backups: Ihre Aufgabe, denn ein Browser kann gespeicherte Website-Daten löschen.",
          "Offenheit: kein öffentliches Repository und keine Lizenz gefunden."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Rakugo nutzen",
        "content": [
          "**Rakugo nutzen Sie, indem Sie rakugo.chat im Browser öffnen.** Auf dem iPhone lässt es sich über das Teilen-Menü von Safari zum Home-Bildschirm hinzufügen."
        ],
        "columns": [
          "Kanal",
          "Bezugsquelle"
        ],
        "rows": [
          {
            "Kanal": "Website",
            "Bezugsquelle": "[rakugo.chat](https://rakugo.chat/)"
          },
          {
            "Kanal": "Datenschutz",
            "Bezugsquelle": "[Datenschutzseite von Rakugo](https://rakugo.chat/privacy)"
          },
          {
            "Kanal": "Bedingungen",
            "Bezugsquelle": "[Nutzungsbedingungen von Rakugo](https://rakugo.chat/terms)"
          },
          {
            "Kanal": "Anleitung",
            "Bezugsquelle": "[Rakugo-Anleitung](https://rakugo.chat/guide)"
          }
        ],
        "note": "Weder ein App-Store-Eintrag noch ein öffentliches Quellcode-Repository wurde gefunden. rakugo.app ist ein anderes Produkt (Japanisch lernen)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Rakugo auf einen Blick",
        "columns": [
          "Merkmal",
          "Rakugo"
        ],
        "rows": [
          {
            "Merkmal": "Plattform",
            "Rakugo": "Browser auf Handy oder Computer"
          },
          {
            "Merkmal": "Preis",
            "Rakugo": "Gratis-Antworten; mit eigenem Schlüssel berechnet Ihr Anbieter"
          },
          {
            "Merkmal": "Lizenz",
            "Rakugo": "Keine öffentliche Lizenz oder Repository gefunden"
          },
          {
            "Merkmal": "Offline nutzbar",
            "Rakugo": "Nicht dokumentiert"
          },
          {
            "Merkmal": "Gruppenchats",
            "Rakugo": "Nicht angegeben (Rollenspielszenen haben eine Besetzungsliste)"
          },
          {
            "Merkmal": "Lorebooks / Weltwissen",
            "Rakugo": "Ja, auch SillyTavern-World-Info-Dateien"
          },
          {
            "Merkmal": "Version / letztes Update",
            "Rakugo": "Keine Versionsnummer und kein Release-Datum veröffentlicht; Anleitungsseiten vom Dezember 2026"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-rakugo",
        "title": "Was Rakugo ist",
        "content": [
          "**Rakugo ist eine Web-App mit drei Chat-Modi: Conversation, Roleplay und Story.** Im Rollenspiel kommen Würfelwürfe und eine Besetzungsliste hinzu, die die Figuren einer Szene verfolgt. Sie können Charaktere, Personas, Lorebooks und Szenarien anlegen.",
          "Importiert werden SillyTavern-Karten (Version 2 und 3), Lorebooks und JSONL-Chats, bis zu 50 Dateien auf einmal, sowie mit der Erweiterung CAI Tools gespeicherte Chats. Die Home-Bildschirm-App auf dem iPhone führt eine eigene Bibliothek, getrennt von Safari; übertragen Sie sie per Backup-Datei."
        ]
      },
      "models": {
        "id": "models-privacy",
        "title": "Modelle, eigener Server und Datenschutz",
        "content": [
          "**Gehostete Modelle:** Die Anleitung nennt GPT-6 Luna und Claude Haiku 5.5 als schnelle Modelle mit Gratis-Antworten: 30 pro Gerät ohne Konto, 50 pro Tag nach Anmeldung. Claude Sonnet 5.5 und Opus 5.5 benötigen Credits, die zum Zeitpunkt der Prüfung noch nicht verkauft wurden.",
          "**Eigene Verbindung:** OpenRouter, OpenAI, Anthropic, Google Gemini oder ein anderer Dienst im OpenAI-Format. Laut Rakugo gehen diese Antworten direkt von Ihrem Gerät zum Anbieter, ohne Antwortlimit seitens Rakugo.",
          "**Eigener Modellserver:** Die Adresse muss mit https:// beginnen. Unverschlüsseltes http:// funktioniert nur für einen Server auf demselben Gerät; auf dem iPhone verbindet sich also kein Heimnetz-Server mit http://-Adresse. Ollama, LM Studio oder KoboldCpp nennen die Seiten nicht.",
          "**Datenschutz nach Angaben des Entwicklers:** Bei Rakugo-Modellen läuft der Prompt über dessen Relay an OpenRouter und an Hoster mit Zero-Retention-Richtlinie. Nutzungsdaten ohne Text werden 120 Tage gespeichert, anonyme Nutzungszählungen werden immer gesendet und lassen sich nicht abschalten. Der Netzwerkverkehr wurde hier nicht untersucht."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Was Rakugo weglässt",
        "items": [
          "**SillyTavern-Erweiterungen und Regex-Skripte** bleiben für den Export erhalten, laufen aber nicht.",
          "**Keine Sampler-Einstellungen;** jeder Chat hat Antwortlänge, Kreativitätsregler und Schreibstil.",
          "**Erweiterte Lorebook-Einstellungen** werden gespeichert, aber noch nicht genutzt.",
          "**Keine Charaktergalerie:** Charaktere bringen Sie mit oder schreiben sie selbst.",
          "**Sexuell explizite Texte:** Rakugos eigene Modelle schreiben sie nicht.",
          "**Safari-Speicher:** Safari kann Website-Daten nach 7 Tagen ohne Besuch löschen, sofern die App nicht auf dem Home-Bildschirm liegt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Rakugo und Alternativen",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plattformen",
          "Preis und Lizenz",
          "Wo das Modell läuft",
          "Hauptunterschied"
        ],
        "rows": [
          {
            "App": "Rakugo",
            "Plattformen": "Browser",
            "Preis und Lizenz": "Gratis-Antworten; keine öffentliche Lizenz gefunden",
            "Wo das Modell läuft": "Gehostete Modelle oder eigene Verbindung",
            "Hauptunterschied": "Keine Installation; liest SillyTavern-Dateien"
          },
          {
            "App": "[RisuAI](/de/power-local-llm/risuai-review)",
            "Plattformen": "Web, Desktop, Mobil",
            "Preis und Lizenz": "Kostenlos, GPL 3.0",
            "Wo das Modell läuft": "Ihr Backend oder Ihre API",
            "Hauptunterschied": "Open Source mit Desktop-Installern"
          },
          {
            "App": "[Agnai](/de/power-local-llm/agnai-review)",
            "Plattformen": "Web, selbst gehostet",
            "Preis und Lizenz": "Kostenlos, AGPL-3.0",
            "Wo das Modell läuft": "Ihr Backend oder eine API",
            "Hauptunterschied": "Für gemeinsame Chats mit mehreren Personen"
          },
          {
            "App": "[Swerve](/de/power-local-llm/swerve-ai-review)",
            "Plattformen": "iPhone, Android",
            "Preis und Lizenz": "Freemium, kein öffentliches Repository gefunden",
            "Wo das Modell läuft": "Cloud-Dienst des Entwicklers",
            "Hauptunterschied": "Großer Katalog an Community-Charakteren"
          }
        ],
        "note": "Angaben zu anderen Apps ändern sich; prüfen Sie deren Seiten."
      },
      "faq": {
        "id": "faq",
        "title": "FAQ",
        "faqs": [
          {
            "q": "Ist Rakugo lokale KI?",
            "a": "Nur wenn Sie es mit einem selbst betriebenen Modellserver verbinden. Sonst kommen die Antworten von einem gehosteten Modell, auch wenn Ihre Bibliothek auf dem Gerät bleibt."
          },
          {
            "q": "Synchronisiert Rakugo zwischen Handy und Computer?",
            "a": "Nein. Die Bibliothek folgt nicht Ihrem Konto; Sie laden auf einem Gerät ein Backup herunter und spielen es auf dem anderen ein."
          },
          {
            "q": "Sind Rakugo-Backups verschlüsselt?",
            "a": "Nein. Laut Entwickler kann jede Person mit der Backup-Datei Ihre Chats lesen. API-Schlüssel sind nicht enthalten."
          },
          {
            "q": "Brauche ich ein Konto?",
            "a": "Zum Ausprobieren und für eine eigene Verbindung nicht. Die Anmeldung nutzt einen Einmalcode per E-Mail und erhöht die Gratis-Antworten."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Rakugo passt zu Menschen, die ihre SillyTavern-Charaktere ohne eigenen Server auf dem Handy nutzen wollen und ein gehostetes Modell akzeptieren oder einen eigenen Schlüssel mitbringen.",
          "Wer Erweiterungen, Sampler-Kontrolle oder Open Source braucht, bleibt bei SillyTavern oder sieht sich [RisuAI](/de/power-local-llm/risuai-review) an."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Rakugo-Anleitung: Modelle und Credits](https://rakugo.chat/guide/models) — Modelle, Gratis-Antworten, eigene Verbindungen.",
          "[Rakugo-Anleitung: Bibliothek und Backups](https://rakugo.chat/guide/your-library) — Speicherung, Backups, iPhone-Hinweise.",
          "[Datenschutzseite von Rakugo](https://rakugo.chat/privacy) — Datenverarbeitung.",
          "[Nutzungsbedingungen von Rakugo](https://rakugo.chat/terms) — Betreiber und Inhaltsregeln.",
          "[SillyTavern auf dem iPhone](https://rakugo.chat/guides/sillytavern-iphone) — https://-Vorgabe und fehlende Funktionen.",
          "[SillyTavern-Alternative](https://rakugo.chat/guides/sillytavern-alternative) — Unterschiede zu SillyTavern."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[RisuAI im Überblick](/de/power-local-llm/risuai-review) — ein quelloffenes Rollenspiel-Frontend.",
          "[SillyTavern vs. Agnai vs. RisuAI](/de/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — drei Frontends im Vergleich.",
          "[Das Verzeichnis lokaler KI-Apps](/de/directory) — lokale, hybride und Cloud-KI-Apps."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-16",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-16",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/rakugo-review-hero-fr.webp",
    "title": "Rakugo : le jeu de rôle dans le navigateur avec des cartes SillyTavern",
    "seoTitle": "Rakugo : cartes SillyTavern sur iPhone et navigateur",
    "intro": "Rakugo est une application web de PlusDocs Inc. pour discuter et écrire des histoires avec des personnages IA. Cette présentation résume ce que le site, le guide, la page de confidentialité et les conditions indiquent sur le stockage, les modèles, votre propre serveur et les limites.",
    "metaDescription": "Rakugo : jeu de rôle dans le navigateur qui lit les cartes SillyTavern. Réponses gratuites, votre clé API ou votre serveur, données locales et limites.",
    "twitterDescription": "Rakugo : jeu de rôle dans le navigateur avec cartes, lorebooks et discussions SillyTavern. Bibliothèque sur votre appareil, réponses via un fournisseur.",
    "audience": "Celles et ceux qui veulent un jeu de rôle façon SillyTavern sur téléphone ou ordinateur sans rien installer.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "avis Rakugo",
    "targetKeywords": [
      "avis rakugo",
      "rakugo ia",
      "rakugo chat",
      "sillytavern iphone",
      "alternative sillytavern sans installation",
      "cartes de personnage sillytavern en ligne",
      "application jeu de rôle ia navigateur",
      "rakugo confidentialité"
    ],
    "current_hardware_mentioned": [
      "iPhone"
    ],
    "leadAnswerBlock": "**Rakugo est une application de discussion pour le jeu de rôle et les histoires, qui fonctionne dans le navigateur et importe les fichiers SillyTavern : rien à installer.** Rakugo n’exécute lui-même aucun modèle : un fournisseur de modèles ou votre propre serveur rédige les réponses. Basé sur les pages publiques de l’éditeur, sans test pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "Peut-on utiliser des cartes SillyTavern sur iPhone avec Rakugo ?",
        "answer": "Oui, pour les importer et discuter. C’est une autre application que SillyTavern, et certaines fonctions manquent.",
        "bullets": [
          "Importe des cartes (PNG ou JSON), lorebooks, discussions et l’export de données Character.AI.",
          "Essai sans compte, puis réponses gratuites quotidiennes après connexion.",
          "Les extensions et scripts regex ne s’exécutent pas."
        ],
        "updatedDate": "2026-12-16"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Accéder à Rakugo",
        "anchor": "get-it"
      },
      {
        "label": "Rakugo en bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qu’est-ce que Rakugo",
        "anchor": "what-is-rakugo"
      },
      {
        "label": "Modèles, serveur personnel et confidentialité",
        "anchor": "models-privacy"
      },
      {
        "label": "Ce que Rakugo ne fait pas",
        "anchor": "limits"
      },
      {
        "label": "Rakugo et les alternatives",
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
        "label": "À lire aussi",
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
            "text": "Rakugo, géré par PlusDocs Inc., est une application web à essayer gratuitement pour discuter, jouer des scènes et coécrire des histoires avec des personnages IA."
          },
          {
            "type": "plain-terms",
            "text": "Vos personnages et discussions restent dans votre navigateur ; le texte de chaque réponse est envoyé au modèle choisi."
          }
        ],
        "items": [
          "Stockage : selon l’éditeur, son serveur n’a aucune copie de votre bibliothèque.",
          "Modèles : ceux hébergés par Rakugo ou votre propre connexion.",
          "Votre serveur de modèles : possible, avec une adresse https:// ou sur le même appareil.",
          "Sauvegardes : à votre charge, car un navigateur peut effacer les données d’un site.",
          "Ouverture : aucun dépôt public ni licence trouvés."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Accéder à Rakugo",
        "content": [
          "**Pour utiliser Rakugo, ouvrez rakugo.chat dans un navigateur.** Sur iPhone, ajoutez-le à l’écran d’accueil via le menu Partager de Safari."
        ],
        "columns": [
          "Canal",
          "Accès"
        ],
        "rows": [
          {
            "Canal": "Site web",
            "Accès": "[rakugo.chat](https://rakugo.chat/)"
          },
          {
            "Canal": "Confidentialité",
            "Accès": "[Page de confidentialité de Rakugo](https://rakugo.chat/privacy)"
          },
          {
            "Canal": "Conditions",
            "Accès": "[Conditions d’utilisation de Rakugo](https://rakugo.chat/terms)"
          },
          {
            "Canal": "Guide",
            "Accès": "[Guide Rakugo](https://rakugo.chat/guide)"
          }
        ],
        "note": "Aucune fiche de boutique d’applications ni dépôt de code public n’a été trouvé. rakugo.app est un autre produit (apprentissage du japonais)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Rakugo en bref",
        "columns": [
          "Critère",
          "Rakugo"
        ],
        "rows": [
          {
            "Critère": "Plateforme",
            "Rakugo": "Navigateur sur téléphone ou ordinateur"
          },
          {
            "Critère": "Prix",
            "Rakugo": "Réponses gratuites ; avec votre clé, facturation par le fournisseur"
          },
          {
            "Critère": "Licence",
            "Rakugo": "Aucune licence ni dépôt public trouvés"
          },
          {
            "Critère": "Hors ligne",
            "Rakugo": "Non documenté"
          },
          {
            "Critère": "Discussions de groupe",
            "Rakugo": "Non précisé (les scènes ont une liste de personnages)"
          },
          {
            "Critère": "Lorebooks / world info",
            "Rakugo": "Oui, y compris les fichiers World Info de SillyTavern"
          },
          {
            "Critère": "Version / dernière mise à jour",
            "Rakugo": "Aucun numéro de version ni date de sortie publiés ; pages du guide datées de décembre 2026"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-rakugo",
        "title": "Qu’est-ce que Rakugo",
        "content": [
          "**Rakugo est une application web avec trois modes : Conversation, Roleplay et Story.** Le jeu de rôle ajoute des jets de dés et une distribution qui suit les personnages d’une scène. Vous pouvez créer personnages, personas, lorebooks et scénarios.",
          "L’import couvre les cartes SillyTavern (versions 2 et 3), les lorebooks et les discussions JSONL, jusqu’à 50 fichiers à la fois, ainsi que les discussions enregistrées avec l’extension CAI Tools. Sur iPhone, l’application de l’écran d’accueil a sa propre bibliothèque, distincte de Safari : transférez-la avec un fichier de sauvegarde."
        ]
      },
      "models": {
        "id": "models-privacy",
        "title": "Modèles, serveur personnel et confidentialité",
        "content": [
          "**Modèles hébergés :** le guide présente GPT-6 Luna et Claude Haiku 5.5 comme modèles rapides avec réponses gratuites : 30 par appareil sans compte, 50 par jour après connexion. Claude Sonnet 5.5 et Opus 5.5 demandent des crédits, pas encore en vente à la date de consultation.",
          "**Votre connexion :** OpenRouter, OpenAI, Anthropic, Google Gemini ou un autre service au format OpenAI. Selon Rakugo, ces réponses vont directement de votre appareil au fournisseur, sans limite imposée par Rakugo.",
          "**Votre serveur de modèles :** l’adresse doit commencer par https://. Le http:// simple ne fonctionne que pour un serveur sur le même appareil ; sur iPhone, un serveur du réseau domestique en http:// ne se connectera donc pas. Les pages ne citent ni Ollama, ni LM Studio, ni KoboldCpp.",
          "**Confidentialité, selon l’éditeur :** avec les modèles Rakugo, le prompt passe par son relais vers OpenRouter et des hébergeurs sans conservation de données. Des relevés d’usage sans le texte sont gardés 120 jours, et des compteurs anonymes sont toujours envoyés sans possibilité de les désactiver. Le trafic réseau n’a pas été inspecté ici."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Ce que Rakugo ne fait pas",
        "items": [
          "**Les extensions et scripts regex SillyTavern** sont conservés pour l’export mais ne s’exécutent pas.",
          "**Pas de réglages d’échantillonnage ;** chaque discussion a une longueur de réponse, un curseur de créativité et un style.",
          "**Les réglages avancés de lorebook** sont enregistrés mais pas encore utilisés.",
          "**Pas de galerie de personnages :** vous apportez ou écrivez les vôtres.",
          "**Textes sexuellement explicites :** les modèles de Rakugo n’en écrivent pas.",
          "**Stockage Safari :** Safari peut effacer les données d’un site après 7 jours sans visite, sauf si l’application est sur l’écran d’accueil."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Rakugo et les alternatives",
        "itemHeadings": true,
        "columns": [
          "Application",
          "Plateformes",
          "Prix et licence",
          "Où tourne le modèle",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "Rakugo",
            "Plateformes": "Navigateur",
            "Prix et licence": "Réponses gratuites ; aucune licence publique trouvée",
            "Où tourne le modèle": "Modèles hébergés ou votre connexion",
            "Différence principale": "Rien à installer ; lit les fichiers SillyTavern"
          },
          {
            "Application": "[RisuAI](/fr/power-local-llm/risuai-review)",
            "Plateformes": "Web, ordinateur, mobile",
            "Prix et licence": "Gratuit, GPL 3.0",
            "Où tourne le modèle": "Votre backend ou votre API",
            "Différence principale": "Open source avec installateurs de bureau"
          },
          {
            "Application": "[Agnai](/fr/power-local-llm/agnai-review)",
            "Plateformes": "Web, auto-hébergé",
            "Prix et licence": "Gratuit, AGPL-3.0",
            "Où tourne le modèle": "Votre backend ou une API",
            "Différence principale": "Conçu pour les discussions à plusieurs"
          },
          {
            "Application": "[Swerve](/fr/power-local-llm/swerve-ai-review)",
            "Plateformes": "iPhone, Android",
            "Prix et licence": "Freemium, aucun dépôt public trouvé",
            "Où tourne le modèle": "Service cloud de l’éditeur",
            "Différence principale": "Grand catalogue de personnages communautaires"
          }
        ],
        "note": "Les informations sur les autres applications évoluent ; vérifiez leurs pages."
      },
      "faq": {
        "id": "faq",
        "title": "FAQ",
        "faqs": [
          {
            "q": "Rakugo est-il une IA locale ?",
            "a": "Seulement si vous le reliez à un serveur de modèles que vous exploitez. Sinon les réponses viennent d’un modèle hébergé, même si votre bibliothèque reste sur l’appareil."
          },
          {
            "q": "Rakugo synchronise-t-il téléphone et ordinateur ?",
            "a": "Non. La bibliothèque ne suit pas votre compte ; téléchargez une sauvegarde sur un appareil et restaurez-la sur l’autre."
          },
          {
            "q": "Les sauvegardes Rakugo sont-elles chiffrées ?",
            "a": "Non. L’éditeur précise que toute personne disposant du fichier peut lire vos discussions. Les clés API n’y figurent pas."
          },
          {
            "q": "Faut-il un compte ?",
            "a": "Ni pour essayer ni pour utiliser votre connexion. La connexion passe par un code à usage unique envoyé par e-mail et augmente les réponses gratuites."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Rakugo convient à qui veut retrouver ses personnages SillyTavern sur téléphone sans gérer de serveur, et accepte un modèle hébergé ou apporte sa clé.",
          "Pour les extensions, le réglage fin ou l’open source, restez sur SillyTavern ou regardez [RisuAI](/fr/power-local-llm/risuai-review)."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Guide Rakugo : modèles et crédits](https://rakugo.chat/guide/models) — modèles, réponses gratuites, connexions.",
          "[Guide Rakugo : bibliothèque et sauvegardes](https://rakugo.chat/guide/your-library) — stockage, sauvegardes, iPhone.",
          "[Page de confidentialité de Rakugo](https://rakugo.chat/privacy) — traitement des données.",
          "[Conditions d’utilisation de Rakugo](https://rakugo.chat/terms) — exploitant et règles de contenu.",
          "[SillyTavern sur iPhone](https://rakugo.chat/guides/sillytavern-iphone) — exigence https:// et fonctions absentes.",
          "[Alternative à SillyTavern](https://rakugo.chat/guides/sillytavern-alternative) — différences avec SillyTavern."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis RisuAI](/fr/power-local-llm/risuai-review) — une interface de jeu de rôle open source.",
          "[SillyTavern, Agnai ou RisuAI](/fr/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — trois interfaces comparées.",
          "[L’annuaire des applications d’IA locale](/fr/directory) — applications IA locales, hybrides et cloud."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-16",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-16",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/rakugo-review-hero-ja.webp",
    "title": "Rakugoレビュー：SillyTavernのカードをブラウザで使うロールプレイチャット",
    "seoTitle": "Rakugo：iPhoneとブラウザでSillyTavernカード",
    "intro": "Rakugoは、PlusDocs Inc.が提供する、AIキャラクターとの会話や物語づくりのためのWebアプリです。公式サイト、ガイド、プライバシーページ、利用規約に記載された保存先、モデル、自前サーバー、制限をまとめます。",
    "metaDescription": "SillyTavernのカードを読み込めるブラウザ版ロールプレイアプリRakugo。無料返信、自分のAPIキーやサーバー、端末内保存と制限を解説します。",
    "twitterDescription": "Rakugoはブラウザで動くロールプレイアプリ。ライブラリは端末に保存し、返信はモデル提供元が生成します。",
    "audience": "何もインストールせず、スマートフォンやPCでSillyTavern風のロールプレイを楽しみたい人向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Rakugo レビュー",
    "targetKeywords": [
      "rakugo レビュー",
      "rakugo ai",
      "rakugo chat",
      "sillytavern iphone",
      "sillytavern 代替 インストール不要",
      "sillytavern キャラクターカード",
      "ブラウザ AI ロールプレイ",
      "rakugo プライバシー"
    ],
    "current_hardware_mentioned": [
      "iPhone"
    ],
    "leadAnswerBlock": "**Rakugoは、ブラウザで動きSillyTavernのファイルを読み込めるロールプレイ・物語向けチャットアプリで、インストールは不要です。** Rakugo自体はモデルを実行せず、返信はモデル提供元か自分のモデルサーバーが生成します。開発元の公開ページに基づく内容で、実機テストはしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "RakugoでiPhoneからSillyTavernのカードを使えますか？",
        "answer": "はい、読み込んで会話できます。ただしSillyTavernとは別のアプリで、一部の機能はありません。",
        "bullets": [
          "キャラクターカード（PNG/JSON）、ロアブック、チャット、Character.AIのデータエクスポートを読み込めます。",
          "アカウントなしで試せて、ログインすると毎日の無料返信があります。",
          "拡張機能と正規表現スクリプトは実行されません。"
        ],
        "updatedDate": "2026-12-16"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "Rakugoの使い始め方",
        "anchor": "get-it"
      },
      {
        "label": "Rakugo早わかり",
        "anchor": "at-a-glance"
      },
      {
        "label": "Rakugoとは",
        "anchor": "what-is-rakugo"
      },
      {
        "label": "モデル、自前サーバー、プライバシー",
        "anchor": "models-privacy"
      },
      {
        "label": "Rakugoにない機能",
        "anchor": "limits"
      },
      {
        "label": "他のアプリとの比較",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "総評",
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
            "text": "Rakugoは、PlusDocs Inc.が運営する、AIキャラクターとの会話、ロールプレイ、共作ストーリーを無料で試せるブラウザアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "キャラクターとチャットはブラウザに残り、返信ごとの文章は選んだモデルへ送られます。"
          }
        ],
        "items": [
          "保存先：開発元によれば、サーバーにライブラリのコピーはありません。",
          "モデル：Rakugoのホスト型モデル、または自分の接続を使います。",
          "自前のモデルサーバー：https://のアドレス、または同じ端末上なら利用できます。",
          "バックアップ：ブラウザがサイトのデータを消すことがあるため、自分で取る必要があります。",
          "公開性：公開リポジトリとライセンスは見つかりませんでした。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Rakugoの使い始め方",
        "content": [
          "**ブラウザでrakugo.chatを開けば利用できます。** iPhoneではSafariの共有メニューからホーム画面に追加できます。"
        ],
        "columns": [
          "入手先",
          "リンク"
        ],
        "rows": [
          {
            "入手先": "公式サイト",
            "リンク": "[rakugo.chat](https://rakugo.chat/)"
          },
          {
            "入手先": "プライバシー",
            "リンク": "[Rakugoのプライバシーページ](https://rakugo.chat/privacy)"
          },
          {
            "入手先": "利用規約",
            "リンク": "[Rakugoの利用規約](https://rakugo.chat/terms)"
          },
          {
            "入手先": "ガイド",
            "リンク": "[Rakugoガイド](https://rakugo.chat/guide)"
          }
        ],
        "note": "アプリストアの掲載や公開ソースリポジトリは見つかりませんでした。rakugo.appは別の製品（日本語学習）です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Rakugo早わかり",
        "columns": [
          "項目",
          "Rakugo"
        ],
        "rows": [
          {
            "項目": "対応環境",
            "Rakugo": "スマートフォンやPCのブラウザ"
          },
          {
            "項目": "料金",
            "Rakugo": "無料返信あり。自分のキーの場合は提供元の料金"
          },
          {
            "項目": "ライセンス",
            "Rakugo": "公開ライセンスやリポジトリは未確認"
          },
          {
            "項目": "オフライン",
            "Rakugo": "記載なし"
          },
          {
            "項目": "グループチャット",
            "Rakugo": "記載なし（ロールプレイには登場人物リストあり）"
          },
          {
            "項目": "ロアブック／ワールド情報",
            "Rakugo": "対応（SillyTavernのWorld Infoファイルを含む）"
          },
          {
            "項目": "バージョン／最終更新",
            "Rakugo": "バージョン番号とリリース日は非公開。ガイドのページは2026年12月付"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-rakugo",
        "title": "Rakugoとは",
        "content": [
          "**Rakugoは、Conversation、Roleplay、Storyの3モードを持つWebアプリです。** ロールプレイではダイス判定と、場面の人物を追う登場人物リストが加わります。キャラクター、ペルソナ、ロアブック、シナリオも作成できます。",
          "読み込めるのはSillyTavernのカード（バージョン2と3）、ロアブック、JSONL形式のチャット（一度に50ファイルまで）と、CAI Tools拡張で保存したチャットです。iPhoneのホーム画面版はSafariとは別のライブラリを持つため、バックアップファイルで移します。"
        ]
      },
      "models": {
        "id": "models-privacy",
        "title": "モデル、自前サーバー、プライバシー",
        "content": [
          "**ホスト型モデル：** ガイドでは高速モデルのGPT-6 LunaとClaude Haiku 5.5に無料返信があります。アカウントなしは端末ごとに30回、ログイン時は1日50回です。Claude Sonnet 5.5とOpus 5.5はクレジット制で、確認時点ではまだ販売されていません。",
          "**自分の接続：** OpenRouter、OpenAI、Anthropic、Google Gemini、またはOpenAI形式の他サービスを使えます。Rakugoによれば、返信は端末から提供元へ直接送られ、Rakugo側の回数制限はありません。",
          "**自前のモデルサーバー：** アドレスはhttps://で始まる必要があります。http://は同じ端末上のサーバーのみ対応するため、iPhoneでは家庭内ネットワークのhttp://サーバーに接続できません。Ollama、LM Studio、KoboldCppの記載はありません。",
          "**開発元が説明するプライバシー：** Rakugoのモデルでは、プロンプトは中継サーバーを経てOpenRouterとデータを保持しない方針のホストへ送られます。本文を含まない利用記録は120日保存され、匿名の利用回数は常に送信され無効にできません。通信内容の調査はしていません。"
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Rakugoにない機能",
        "items": [
          "**SillyTavernの拡張機能と正規表現スクリプト**は書き出し用に保持されますが、実行されません。",
          "**サンプラー設定はありません。** チャットごとに返信の長さ、創造性、文体を選びます。",
          "**ロアブックの詳細設定**は保存されますが、まだ使われません。",
          "**キャラクターの公開ギャラリーはなく**、自分で用意します。",
          "**性的に露骨な文章**は、Rakugoのモデルでは書かれません。",
          "**Safariの保存領域：** ホーム画面に追加していないと、7日間アクセスしない場合にデータが削除されることがあります。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "他のアプリとの比較",
        "itemHeadings": true,
        "columns": [
          "アプリ",
          "対応環境",
          "料金とライセンス",
          "モデルの実行場所",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "Rakugo",
            "対応環境": "ブラウザ",
            "料金とライセンス": "無料返信あり。公開ライセンスは未確認",
            "モデルの実行場所": "ホスト型モデルまたは自分の接続",
            "主な違い": "インストール不要でSillyTavernのファイルを読込"
          },
          {
            "アプリ": "[RisuAI](/ja/power-local-llm/risuai-review)",
            "対応環境": "Web、PC、モバイル",
            "料金とライセンス": "無料、GPL 3.0",
            "モデルの実行場所": "自分のバックエンドやAPI",
            "主な違い": "オープンソースでPC向けインストーラーあり"
          },
          {
            "アプリ": "[Agnai](/ja/power-local-llm/agnai-review)",
            "対応環境": "Web、セルフホスト",
            "料金とライセンス": "無料、AGPL-3.0",
            "モデルの実行場所": "自分のバックエンドやAPI",
            "主な違い": "複数人の共有チャット向け"
          },
          {
            "アプリ": "[Swerve](/ja/power-local-llm/swerve-ai-review)",
            "対応環境": "iPhone、Android",
            "料金とライセンス": "フリーミアム。公開リポジトリは未確認",
            "モデルの実行場所": "開発元のクラウド",
            "主な違い": "コミュニティ製キャラクターが豊富"
          }
        ],
        "note": "他アプリの情報は変わるため、各公式ページで確認してください。"
      },
      "faq": {
        "id": "faq",
        "title": "FAQ",
        "faqs": [
          {
            "q": "RakugoはローカルAIですか？",
            "a": "自分で運用するモデルサーバーに接続した場合に限ります。それ以外では、ライブラリが端末にあっても返信はホスト型モデルが生成します。"
          },
          {
            "q": "スマートフォンとPCは同期できますか？",
            "a": "できません。ライブラリはアカウントに連動しないため、一方でバックアップを保存し、もう一方で復元します。"
          },
          {
            "q": "バックアップは暗号化されますか？",
            "a": "されません。開発元は、ファイルを持つ人は誰でもチャットを読めると説明しています。APIキーは含まれません。"
          },
          {
            "q": "アカウントは必要ですか？",
            "a": "試用や自分の接続には不要です。ログインはメールのワンタイムコードで、無料返信が増えます。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "サーバーを運用せずにSillyTavernのキャラクターをスマートフォンで使いたく、ホスト型モデルか自分のキーで構わない人に向いています。",
          "拡張機能、細かな調整、オープンソースが必要なら、SillyTavernを続けるか[RisuAI](/ja/power-local-llm/risuai-review)を検討してください。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Rakugoガイド：モデルとクレジット](https://rakugo.chat/guide/models) — モデル、無料返信、接続。",
          "[Rakugoガイド：ライブラリとバックアップ](https://rakugo.chat/guide/your-library) — 保存、バックアップ、iPhoneの注意。",
          "[Rakugoのプライバシーページ](https://rakugo.chat/privacy) — データの扱い。",
          "[Rakugoの利用規約](https://rakugo.chat/terms) — 運営者とコンテンツの規則。",
          "[iPhoneでのSillyTavern](https://rakugo.chat/guides/sillytavern-iphone) — https://の条件と非対応機能。",
          "[SillyTavernの代替](https://rakugo.chat/guides/sillytavern-alternative) — SillyTavernとの違い。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[RisuAIレビュー](/ja/power-local-llm/risuai-review) — オープンソースのロールプレイ用フロントエンド。",
          "[SillyTavern・Agnai・RisuAI比較](/ja/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — 3つのフロントエンドを比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — ローカル、ハイブリッド、クラウドのAIアプリ。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-16",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-16",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/rakugo-review-hero-zh.webp",
    "title": "Rakugo评测：在浏览器中使用SillyTavern角色卡的角色扮演聊天",
    "seoTitle": "Rakugo：在iPhone和浏览器用SillyTavern角色卡",
    "intro": "Rakugo是PlusDocs Inc.推出的网页应用，可与AI角色聊天、创作故事。本文整理其官网、使用指南、隐私页面和条款中关于存储、模型、自建服务器及限制的说明。",
    "metaDescription": "Rakugo是可读取SillyTavern角色卡的浏览器角色扮演应用。介绍免费回复、自带API密钥或模型服务器、本机存储内容以及主要限制。",
    "twitterDescription": "Rakugo：浏览器里的角色扮演应用，资料库保存在本机，回复由模型服务商生成。",
    "audience": "想在手机或电脑上免安装体验SillyTavern式角色扮演的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Rakugo 评测",
    "targetKeywords": [
      "rakugo 评测",
      "rakugo ai",
      "rakugo chat",
      "iphone 使用 sillytavern",
      "免安装 sillytavern 替代",
      "sillytavern 角色卡 在线",
      "浏览器 AI 角色扮演",
      "rakugo 隐私"
    ],
    "current_hardware_mentioned": [
      "iPhone"
    ],
    "leadAnswerBlock": "**Rakugo是在浏览器中运行的角色扮演与故事聊天应用，可导入SillyTavern文件，无需安装。** Rakugo本身不运行模型：回复由模型服务商或你自己的模型服务器生成。本文依据开发者公开页面撰写，未经实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "能用Rakugo在iPhone上使用SillyTavern角色卡吗？",
        "answer": "可以导入并聊天。但它是另一款应用，并非SillyTavern，部分功能缺失。",
        "bullets": [
          "可导入角色卡（PNG或JSON）、世界书、聊天记录和Character.AI数据导出包。",
          "无需账号即可试用，登录后每天有免费回复。",
          "扩展和正则脚本不会运行。"
        ],
        "updatedDate": "2026-12-16"
      }
    },
    "toc": [
      {
        "label": "快速结论",
        "anchor": "quick-answer"
      },
      {
        "label": "如何使用Rakugo",
        "anchor": "get-it"
      },
      {
        "label": "Rakugo速览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Rakugo是什么",
        "anchor": "what-is-rakugo"
      },
      {
        "label": "模型、自建服务器与隐私",
        "anchor": "models-privacy"
      },
      {
        "label": "Rakugo缺少什么",
        "anchor": "limits"
      },
      {
        "label": "与其他应用对比",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
        "anchor": "faq"
      },
      {
        "label": "总结",
        "anchor": "verdict"
      },
      {
        "label": "来源",
        "anchor": "sources"
      },
      {
        "label": "延伸阅读",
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
            "text": "Rakugo由PlusDocs Inc.运营，是一款可免费试用的浏览器应用，用于与AI角色聊天、角色扮演和合写故事。"
          },
          {
            "type": "plain-terms",
            "text": "角色和聊天记录留在浏览器里，每次回复所需的文本会发送给你选择的模型。"
          }
        ],
        "items": [
          "存储：开发者称其服务器没有你资料库的副本。",
          "模型：使用Rakugo托管的模型，或自己的连接。",
          "自建模型服务器：使用https://地址或位于同一设备时可用。",
          "备份：浏览器可能清除网站数据，需要自行备份。",
          "开放性：未找到公开代码仓库和许可证。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "如何使用Rakugo",
        "content": [
          "**在浏览器中打开rakugo.chat即可使用。** 在iPhone上可通过Safari的分享菜单添加到主屏幕。"
        ],
        "columns": [
          "渠道",
          "获取方式"
        ],
        "rows": [
          {
            "渠道": "官网",
            "获取方式": "[rakugo.chat](https://rakugo.chat/)"
          },
          {
            "渠道": "隐私政策",
            "获取方式": "[Rakugo隐私页面](https://rakugo.chat/privacy)"
          },
          {
            "渠道": "条款",
            "获取方式": "[Rakugo使用条款](https://rakugo.chat/terms)"
          },
          {
            "渠道": "指南",
            "获取方式": "[Rakugo使用指南](https://rakugo.chat/guide)"
          }
        ],
        "note": "未找到应用商店页面或公开源代码仓库。rakugo.app是另一款产品（日语学习）。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Rakugo速览",
        "columns": [
          "项目",
          "Rakugo"
        ],
        "rows": [
          {
            "项目": "平台",
            "Rakugo": "手机或电脑浏览器"
          },
          {
            "项目": "价格",
            "Rakugo": "有免费回复；使用自己的密钥则按服务商计费"
          },
          {
            "项目": "许可证",
            "Rakugo": "未找到公开许可证或仓库"
          },
          {
            "项目": "离线使用",
            "Rakugo": "未说明"
          },
          {
            "项目": "群聊",
            "Rakugo": "未说明（角色扮演场景有角色名单）"
          },
          {
            "项目": "世界书",
            "Rakugo": "支持，包括SillyTavern的World Info文件"
          },
          {
            "项目": "版本／最近更新",
            "Rakugo": "未公布版本号和发布日期；指南页面日期为2026年12月"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-rakugo",
        "title": "Rakugo是什么",
        "content": [
          "**Rakugo是网页应用，提供Conversation、Roleplay和Story三种聊天模式。** 角色扮演模式增加掷骰和跟踪场景人物的角色名单。你可以创建角色、用户人设、世界书和场景。",
          "可导入SillyTavern角色卡（版本2和3）、世界书和JSONL聊天记录，一次最多50个文件，也支持用CAI Tools扩展保存的聊天。iPhone主屏幕版本的资料库与Safari分开，请用备份文件迁移。"
        ]
      },
      "models": {
        "id": "models-privacy",
        "title": "模型、自建服务器与隐私",
        "content": [
          "**托管模型：** 指南将GPT-6 Luna和Claude Haiku 5.5列为带免费回复的快速模型：无账号时每台设备30次，登录后每天50次。Claude Sonnet 5.5和Opus 5.5需要积分，查阅时尚未开售。",
          "**自己的连接：** OpenRouter、OpenAI、Anthropic、Google Gemini或其他兼容OpenAI格式的服务。Rakugo称这些回复从你的设备直接发给服务商，且它不设次数限制。",
          "**自建模型服务器：** 地址必须以https://开头。http://仅支持同一设备上的服务器，因此iPhone无法连接家庭网络中的http://服务器。其页面未提及Ollama、LM Studio或KoboldCpp。",
          "**开发者所述的隐私做法：** 使用Rakugo模型时，提示词经其中继发往OpenRouter及零数据留存的托管方。不含文本的用量记录保存120天，匿名使用计数始终发送且无法关闭。本文未检查网络流量。"
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Rakugo缺少什么",
        "items": [
          "**SillyTavern扩展和正则脚本**会保留供导出，但不会运行。",
          "**没有采样参数设置**，每个聊天可调回复长度、创意程度和文风。",
          "**世界书高级设置**会保存但尚未启用。",
          "**没有角色广场**，需自带或自己编写角色。",
          "**露骨色情内容：** Rakugo自有模型不会撰写。",
          "**Safari存储：** 若未添加到主屏幕，7天未访问后Safari可能删除网站数据。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "与其他应用对比",
        "itemHeadings": true,
        "columns": [
          "应用",
          "平台",
          "价格与许可",
          "模型运行位置",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "Rakugo",
            "平台": "浏览器",
            "价格与许可": "有免费回复；未找到公开许可证",
            "模型运行位置": "托管模型或自己的连接",
            "主要区别": "免安装，可读SillyTavern文件"
          },
          {
            "应用": "[RisuAI](/zh/power-local-llm/risuai-review)",
            "平台": "网页、桌面、移动端",
            "价格与许可": "免费，GPL 3.0",
            "模型运行位置": "自己的后端或API",
            "主要区别": "开源并提供桌面安装包"
          },
          {
            "应用": "[Agnai](/zh/power-local-llm/agnai-review)",
            "平台": "网页、自托管",
            "价格与许可": "免费，AGPL-3.0",
            "模型运行位置": "自己的后端或API",
            "主要区别": "面向多人共享聊天"
          },
          {
            "应用": "[Swerve](/zh/power-local-llm/swerve-ai-review)",
            "平台": "iPhone、Android",
            "价格与许可": "免费增值，未找到公开仓库",
            "模型运行位置": "开发者的云服务",
            "主要区别": "社区角色数量多"
          }
        ],
        "note": "其他应用的信息会变化，请以其官方页面为准。"
      },
      "faq": {
        "id": "faq",
        "title": "FAQ",
        "faqs": [
          {
            "q": "Rakugo算本地AI吗？",
            "a": "只有连接你自己运行的模型服务器时才算。否则即使资料库在本机，回复仍由托管模型生成。"
          },
          {
            "q": "手机和电脑能同步吗？",
            "a": "不能。资料库不随账号迁移，需在一台设备下载备份，再到另一台恢复。"
          },
          {
            "q": "备份文件加密吗？",
            "a": "不加密。开发者说明任何拿到文件的人都能读取聊天记录。API密钥不会写入备份。"
          },
          {
            "q": "需要账号吗？",
            "a": "试用或使用自己的连接不需要。登录使用邮件一次性验证码，并可增加免费回复。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "总结",
        "content": [
          "如果你想在手机上使用SillyTavern角色又不想运行服务器，并能接受托管模型或自带密钥，Rakugo比较合适。",
          "如需扩展、精细调参或开源软件，请继续用SillyTavern或了解[RisuAI](/zh/power-local-llm/risuai-review)。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Rakugo指南：模型与积分](https://rakugo.chat/guide/models) — 模型、免费回复、连接。",
          "[Rakugo指南：资料库与备份](https://rakugo.chat/guide/your-library) — 存储、备份、iPhone说明。",
          "[Rakugo隐私页面](https://rakugo.chat/privacy) — 数据处理。",
          "[Rakugo使用条款](https://rakugo.chat/terms) — 运营方与内容规则。",
          "[iPhone上的SillyTavern](https://rakugo.chat/guides/sillytavern-iphone) — https://要求与缺失功能。",
          "[SillyTavern替代方案](https://rakugo.chat/guides/sillytavern-alternative) — 与SillyTavern的差异。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[RisuAI评测](/zh/power-local-llm/risuai-review) — 开源角色扮演前端。",
          "[SillyTavern、Agnai与RisuAI对比](/zh/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — 三款前端比较。",
          "[本地AI应用目录](/zh/directory) — 本地、混合与云端AI应用。"
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-16",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-16",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/rakugo-review-hero-es.webp",
    "title": "Rakugo: chat de rol en el navegador para tarjetas de SillyTavern",
    "seoTitle": "Rakugo: tarjetas de SillyTavern en iPhone y navegador",
    "intro": "Rakugo es una aplicación web de PlusDocs Inc. para conversar y crear historias con personajes de IA. Este resumen recoge lo que su web, guía, página de privacidad y condiciones documentan sobre almacenamiento, modelos, tu propio servidor y límites.",
    "metaDescription": "Rakugo: rol en el navegador que lee tarjetas de SillyTavern. Respuestas gratis, tu clave API o tu servidor, datos en tu dispositivo y límites.",
    "twitterDescription": "Rakugo: rol en el navegador con tarjetas, lorebooks y chats de SillyTavern. Biblioteca en tu dispositivo, respuestas de un proveedor de modelos.",
    "audience": "Quienes quieren rol al estilo SillyTavern en el móvil o el ordenador sin instalar nada.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análisis de Rakugo",
    "targetKeywords": [
      "rakugo análisis",
      "rakugo ia",
      "rakugo chat",
      "sillytavern en iphone",
      "alternativa a sillytavern sin instalar",
      "tarjetas de personaje sillytavern online",
      "app de rol con ia en navegador",
      "rakugo privacidad"
    ],
    "current_hardware_mentioned": [
      "iPhone"
    ],
    "leadAnswerBlock": "**Rakugo es una aplicación de chat para rol e historias que funciona en el navegador e importa archivos de SillyTavern, sin instalar nada.** Rakugo no ejecuta ningún modelo: las respuestas las escribe un proveedor de modelos o tu propio servidor. Basado en las páginas públicas del desarrollador, sin pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Sirve Rakugo para usar tarjetas de SillyTavern en un iPhone?",
        "answer": "Sí, para importarlas y chatear. Es una aplicación distinta de SillyTavern y le faltan algunas de sus funciones.",
        "bullets": [
          "Importa tarjetas (PNG o JSON), lorebooks, chats y la exportación de datos de Character.AI.",
          "Se puede probar sin cuenta y ofrece respuestas gratis diarias al iniciar sesión.",
          "Las extensiones y los scripts regex no se ejecutan."
        ],
        "updatedDate": "2026-12-16"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Cómo usar Rakugo",
        "anchor": "get-it"
      },
      {
        "label": "Rakugo de un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué es Rakugo",
        "anchor": "what-is-rakugo"
      },
      {
        "label": "Modelos, tu propio servidor y privacidad",
        "anchor": "models-privacy"
      },
      {
        "label": "Lo que Rakugo no incluye",
        "anchor": "limits"
      },
      {
        "label": "Rakugo y sus alternativas",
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
            "text": "Rakugo, operada por PlusDocs Inc., es una aplicación web que puedes probar gratis para chats, escenas de rol e historias escritas a medias con personajes de IA."
          },
          {
            "type": "plain-terms",
            "text": "Tus personajes y chats se quedan en tu navegador; el texto de cada respuesta se envía al modelo que elijas."
          }
        ],
        "items": [
          "Almacenamiento: según el desarrollador, su servidor no tiene copia de tu biblioteca.",
          "Modelos: los alojados por Rakugo o tu propia conexión.",
          "Tu servidor de modelos: posible, con dirección https:// o en el mismo dispositivo.",
          "Copias de seguridad: son cosa tuya, porque un navegador puede borrar los datos de un sitio.",
          "Apertura: no se encontró repositorio público ni licencia."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo usar Rakugo",
        "content": [
          "**Para usar Rakugo, abre rakugo.chat en un navegador.** En iPhone puedes añadirla a la pantalla de inicio desde el menú Compartir de Safari."
        ],
        "columns": [
          "Canal",
          "Acceso"
        ],
        "rows": [
          {
            "Canal": "Sitio web",
            "Acceso": "[rakugo.chat](https://rakugo.chat/)"
          },
          {
            "Canal": "Privacidad",
            "Acceso": "[Página de privacidad de Rakugo](https://rakugo.chat/privacy)"
          },
          {
            "Canal": "Condiciones",
            "Acceso": "[Condiciones de uso de Rakugo](https://rakugo.chat/terms)"
          },
          {
            "Canal": "Guía",
            "Acceso": "[Guía de Rakugo](https://rakugo.chat/guide)"
          }
        ],
        "note": "No se encontró ficha en tiendas de aplicaciones ni repositorio de código público. rakugo.app es otro producto (aprendizaje de japonés)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Rakugo de un vistazo",
        "columns": [
          "Atributo",
          "Rakugo"
        ],
        "rows": [
          {
            "Atributo": "Plataforma",
            "Rakugo": "Navegador en móvil u ordenador"
          },
          {
            "Atributo": "Precio",
            "Rakugo": "Respuestas gratis; con tu clave paga lo que cobre tu proveedor"
          },
          {
            "Atributo": "Licencia",
            "Rakugo": "No se encontró licencia ni repositorio público"
          },
          {
            "Atributo": "Sin conexión",
            "Rakugo": "No documentado"
          },
          {
            "Atributo": "Chats de grupo",
            "Rakugo": "No se indica (las escenas de rol tienen lista de reparto)"
          },
          {
            "Atributo": "Lorebooks / world info",
            "Rakugo": "Sí, incluidos los archivos World Info de SillyTavern"
          },
          {
            "Atributo": "Versión / última actualización",
            "Rakugo": "No se publica número de versión ni fecha de lanzamiento; páginas de la guía fechadas en diciembre de 2026"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-rakugo",
        "title": "Qué es Rakugo",
        "content": [
          "**Rakugo es una aplicación web con tres modos de chat: Conversation, Roleplay y Story.** El rol añade tiradas de dados y un reparto que sigue a las personas de la escena. Puedes crear personajes, personas, lorebooks y escenarios.",
          "La importación admite tarjetas de SillyTavern (versiones 2 y 3), lorebooks y chats JSONL, hasta 50 archivos a la vez, además de chats guardados con la extensión CAI Tools. La aplicación de la pantalla de inicio en iPhone tiene su propia biblioteca, separada de la de Safari; pásala con un archivo de copia de seguridad."
        ]
      },
      "models": {
        "id": "models-privacy",
        "title": "Modelos, tu propio servidor y privacidad",
        "content": [
          "**Modelos alojados:** la guía indica GPT-6 Luna y Claude Haiku 5.5 como modelos rápidos con respuestas gratis: 30 por dispositivo sin cuenta, 50 al día con sesión iniciada. Claude Sonnet 5.5 y Opus 5.5 requieren créditos, que aún no estaban a la venta al consultarlo.",
          "**Tu propia conexión:** OpenRouter, OpenAI, Anthropic, Google Gemini u otro servicio con formato OpenAI. Según Rakugo, esas respuestas van directamente de tu dispositivo al proveedor y Rakugo no pone límite.",
          "**Tu propio servidor de modelos:** la dirección debe empezar por https://. El http:// sin cifrar solo funciona con un servidor en el mismo dispositivo, así que en un iPhone no se conectará un servidor de tu red doméstica con http://. Sus páginas no mencionan Ollama, LM Studio ni KoboldCpp.",
          "**Privacidad, según el desarrollador:** con los modelos de Rakugo el prompt pasa por su relé a OpenRouter y a proveedores con política de retención cero. Guarda registros de uso sin el texto durante 120 días, y siempre envía recuentos anónimos que no se pueden desactivar. Aquí no se inspeccionó el tráfico de red."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Lo que Rakugo no incluye",
        "items": [
          "**Las extensiones y scripts regex de SillyTavern** se conservan para exportar, pero no se ejecutan.",
          "**Sin ajustes de muestreo;** cada chat tiene longitud de respuesta, control de creatividad y estilo.",
          "**Los ajustes avanzados de lorebook** se guardan, pero aún no se usan.",
          "**Sin galería de personajes:** traes o escribes los tuyos.",
          "**Texto sexualmente explícito:** los modelos propios de Rakugo no lo escriben.",
          "**Almacenamiento en Safari:** Safari puede borrar los datos de un sitio tras 7 días sin visitarlo, salvo que la app esté en la pantalla de inicio."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Rakugo y sus alternativas",
        "itemHeadings": true,
        "columns": [
          "Aplicación",
          "Plataformas",
          "Precio y licencia",
          "Dónde corre el modelo",
          "Diferencia principal"
        ],
        "rows": [
          {
            "Aplicación": "Rakugo",
            "Plataformas": "Navegador",
            "Precio y licencia": "Respuestas gratis; no se encontró licencia pública",
            "Dónde corre el modelo": "Modelos alojados o tu conexión",
            "Diferencia principal": "Sin instalación; lee archivos de SillyTavern"
          },
          {
            "Aplicación": "[RisuAI](/es/power-local-llm/risuai-review)",
            "Plataformas": "Web, escritorio, móvil",
            "Precio y licencia": "Gratis, GPL 3.0",
            "Dónde corre el modelo": "Tu backend o tu API",
            "Diferencia principal": "Código abierto con instaladores de escritorio"
          },
          {
            "Aplicación": "[Agnai](/es/power-local-llm/agnai-review)",
            "Plataformas": "Web, autoalojado",
            "Precio y licencia": "Gratis, AGPL-3.0",
            "Dónde corre el modelo": "Tu backend o una API",
            "Diferencia principal": "Pensado para chats compartidos entre varios"
          },
          {
            "Aplicación": "[Swerve](/es/power-local-llm/swerve-ai-review)",
            "Plataformas": "iPhone, Android",
            "Precio y licencia": "Freemium, sin repositorio público",
            "Dónde corre el modelo": "Servicio en la nube del desarrollador",
            "Diferencia principal": "Gran catálogo de personajes de la comunidad"
          }
        ],
        "note": "Los datos de otras aplicaciones cambian; consulta sus páginas."
      },
      "faq": {
        "id": "faq",
        "title": "FAQ",
        "faqs": [
          {
            "q": "¿Rakugo es IA local?",
            "a": "Solo si la conectas a un servidor de modelos que tú gestionas. Si no, las respuestas vienen de un modelo alojado, aunque tu biblioteca se quede en el dispositivo."
          },
          {
            "q": "¿Rakugo sincroniza móvil y ordenador?",
            "a": "No. La biblioteca no sigue a tu cuenta; descarga una copia en un dispositivo y restáurala en el otro."
          },
          {
            "q": "¿Las copias de Rakugo están cifradas?",
            "a": "No. El desarrollador avisa de que cualquiera con el archivo puede leer tus chats. Las claves API no se incluyen."
          },
          {
            "q": "¿Necesito una cuenta?",
            "a": "No para probarla ni para usar tu conexión. El inicio de sesión usa un código de un solo uso por correo y aumenta las respuestas gratis."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Rakugo encaja con quien quiere sus personajes de SillyTavern en el móvil sin mantener un servidor, y acepta un modelo alojado o trae su propia clave.",
          "Si necesitas extensiones, control de muestreo o código abierto, sigue con SillyTavern o mira [RisuAI](/es/power-local-llm/risuai-review)."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Guía de Rakugo: modelos y créditos](https://rakugo.chat/guide/models) — modelos, respuestas gratis, conexiones.",
          "[Guía de Rakugo: biblioteca y copias](https://rakugo.chat/guide/your-library) — almacenamiento, copias, iPhone.",
          "[Página de privacidad de Rakugo](https://rakugo.chat/privacy) — tratamiento de datos.",
          "[Condiciones de uso de Rakugo](https://rakugo.chat/terms) — operador y reglas de contenido.",
          "[SillyTavern en iPhone](https://rakugo.chat/guides/sillytavern-iphone) — requisito https:// y funciones ausentes.",
          "[Alternativa a SillyTavern](https://rakugo.chat/guides/sillytavern-alternative) — diferencias con SillyTavern."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de RisuAI](/es/power-local-llm/risuai-review) — una interfaz de rol de código abierto.",
          "[SillyTavern, Agnai y RisuAI](/es/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — tres interfaces comparadas.",
          "[El directorio de apps de IA local](/es/directory) — apps de IA locales, híbridas y en la nube."
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-16",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-16",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/rakugo-review-hero-pt.webp",
    "title": "Rakugo: chat de roleplay no navegador para cartões do SillyTavern",
    "seoTitle": "Rakugo: cartões do SillyTavern no iPhone e navegador",
    "intro": "Rakugo é um app web da PlusDocs Inc. para conversar e criar histórias com personagens de IA. Este resumo reúne o que o site, o guia, a página de privacidade e os termos documentam sobre armazenamento, modelos, seu próprio servidor e limites.",
    "metaDescription": "Rakugo: roleplay no navegador que lê cartões do SillyTavern. Respostas grátis, sua chave de API ou seu servidor, dados no aparelho e limites.",
    "twitterDescription": "Rakugo: roleplay no navegador com cartões, lorebooks e chats do SillyTavern. Biblioteca no seu aparelho, respostas de um provedor de modelos.",
    "audience": "Quem quer roleplay no estilo SillyTavern no celular ou no computador sem instalar nada.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "análise do Rakugo",
    "targetKeywords": [
      "rakugo análise",
      "rakugo ia",
      "rakugo chat",
      "sillytavern no iphone",
      "alternativa ao sillytavern sem instalar",
      "cartões de personagem sillytavern online",
      "app de roleplay com ia no navegador",
      "rakugo privacidade"
    ],
    "current_hardware_mentioned": [
      "iPhone"
    ],
    "leadAnswerBlock": "**Rakugo é um app de chat para roleplay e histórias que roda no navegador e importa arquivos do SillyTavern, sem instalar nada.** O Rakugo não executa nenhum modelo: quem escreve as respostas é um provedor de modelos ou o seu próprio servidor. Baseado nas páginas públicas do desenvolvedor, sem teste prático.",
    "quickAnswerTop": {
      "pt": {
        "question": "Dá para usar cartões do SillyTavern no iPhone com o Rakugo?",
        "answer": "Sim, para importar e conversar. É um app diferente do SillyTavern e não tem alguns recursos dele.",
        "bullets": [
          "Importa cartões (PNG ou JSON), lorebooks, chats e a exportação de dados do Character.AI.",
          "Dá para testar sem conta, com respostas grátis diárias após o login.",
          "Extensões e scripts regex não rodam."
        ],
        "updatedDate": "2026-12-16"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Como usar o Rakugo",
        "anchor": "get-it"
      },
      {
        "label": "Rakugo em resumo",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que é o Rakugo",
        "anchor": "what-is-rakugo"
      },
      {
        "label": "Modelos, seu servidor e privacidade",
        "anchor": "models-privacy"
      },
      {
        "label": "O que o Rakugo não tem",
        "anchor": "limits"
      },
      {
        "label": "Rakugo e alternativas",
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
        "label": "Leia também",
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
            "text": "O Rakugo, operado pela PlusDocs Inc., é um app de navegador que você testa grátis para chats, cenas de roleplay e histórias escritas em conjunto com personagens de IA."
          },
          {
            "type": "plain-terms",
            "text": "Seus personagens e chats ficam no navegador; o texto de cada resposta vai para o modelo que você escolher."
          }
        ],
        "items": [
          "Armazenamento: segundo o desenvolvedor, o servidor não tem cópia da sua biblioteca.",
          "Modelos: os hospedados pelo Rakugo ou a sua própria conexão.",
          "Seu servidor de modelos: possível, com endereço https:// ou no mesmo aparelho.",
          "Backups: ficam por sua conta, pois o navegador pode apagar dados do site.",
          "Abertura: nenhum repositório público ou licença encontrados."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como usar o Rakugo",
        "content": [
          "**Para usar o Rakugo, abra rakugo.chat no navegador.** No iPhone, dá para adicioná-lo à Tela de Início pelo menu Compartilhar do Safari."
        ],
        "columns": [
          "Canal",
          "Acesso"
        ],
        "rows": [
          {
            "Canal": "Site",
            "Acesso": "[rakugo.chat](https://rakugo.chat/)"
          },
          {
            "Canal": "Privacidade",
            "Acesso": "[Página de privacidade do Rakugo](https://rakugo.chat/privacy)"
          },
          {
            "Canal": "Termos",
            "Acesso": "[Termos de uso do Rakugo](https://rakugo.chat/terms)"
          },
          {
            "Canal": "Guia",
            "Acesso": "[Guia do Rakugo](https://rakugo.chat/guide)"
          }
        ],
        "note": "Não encontramos página em loja de apps nem repositório de código público. rakugo.app é outro produto (aprendizado de japonês)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Rakugo em resumo",
        "columns": [
          "Atributo",
          "Rakugo"
        ],
        "rows": [
          {
            "Atributo": "Plataforma",
            "Rakugo": "Navegador no celular ou computador"
          },
          {
            "Atributo": "Preço",
            "Rakugo": "Respostas grátis; com sua chave, o provedor cobra o uso"
          },
          {
            "Atributo": "Licença",
            "Rakugo": "Nenhuma licença ou repositório público encontrados"
          },
          {
            "Atributo": "Offline",
            "Rakugo": "Não documentado"
          },
          {
            "Atributo": "Chats em grupo",
            "Rakugo": "Não informado (cenas de roleplay têm lista de elenco)"
          },
          {
            "Atributo": "Lorebooks / world info",
            "Rakugo": "Sim, inclusive arquivos World Info do SillyTavern"
          },
          {
            "Atributo": "Versão / última atualização",
            "Rakugo": "Sem número de versão nem data de lançamento publicados; páginas do guia de dezembro de 2026"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-rakugo",
        "title": "O que é o Rakugo",
        "content": [
          "**O Rakugo é um app web com três modos de chat: Conversation, Roleplay e Story.** No roleplay há rolagem de dados e um elenco que acompanha as pessoas da cena. Você pode criar personagens, personas, lorebooks e cenários.",
          "A importação aceita cartões do SillyTavern (versões 2 e 3), lorebooks e chats JSONL, até 50 arquivos por vez, além de chats salvos com a extensão CAI Tools. No iPhone, o app da Tela de Início tem biblioteca própria, separada da do Safari; transfira com um arquivo de backup."
        ]
      },
      "models": {
        "id": "models-privacy",
        "title": "Modelos, seu servidor e privacidade",
        "content": [
          "**Modelos hospedados:** o guia lista GPT-6 Luna e Claude Haiku 5.5 como modelos rápidos com respostas grátis: 30 por aparelho sem conta, 50 por dia com login. Claude Sonnet 5.5 e Opus 5.5 exigem créditos, ainda não vendidos na data da consulta.",
          "**Sua conexão:** OpenRouter, OpenAI, Anthropic, Google Gemini ou outro serviço no formato OpenAI. Segundo o Rakugo, essas respostas vão direto do seu aparelho ao provedor, sem limite imposto por ele.",
          "**Seu servidor de modelos:** o endereço precisa começar com https://. O http:// simples só funciona com servidor no mesmo aparelho, então no iPhone um servidor da rede de casa com http:// não conecta. As páginas não citam Ollama, LM Studio nem KoboldCpp.",
          "**Privacidade, segundo o desenvolvedor:** com os modelos do Rakugo, o prompt passa pelo relay dele até o OpenRouter e hosts com política de retenção zero. Registros de uso sem o texto são guardados por 120 dias, e contagens anônimas são sempre enviadas, sem opção de desligar. Não inspecionamos o tráfego de rede."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "O que o Rakugo não tem",
        "items": [
          "**Extensões e scripts regex do SillyTavern** são mantidos para exportação, mas não rodam.",
          "**Sem ajustes de amostragem;** cada chat tem tamanho de resposta, controle de criatividade e estilo.",
          "**Ajustes avançados de lorebook** são salvos, mas ainda não usados.",
          "**Sem galeria de personagens:** você traz ou escreve os seus.",
          "**Texto sexualmente explícito:** os modelos do Rakugo não escrevem.",
          "**Armazenamento no Safari:** o Safari pode apagar dados de um site após 7 dias sem visita, a menos que o app esteja na Tela de Início."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Rakugo e alternativas",
        "itemHeadings": true,
        "columns": [
          "App",
          "Plataformas",
          "Preço e licença",
          "Onde o modelo roda",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "Rakugo",
            "Plataformas": "Navegador",
            "Preço e licença": "Respostas grátis; nenhuma licença pública encontrada",
            "Onde o modelo roda": "Modelos hospedados ou sua conexão",
            "Principal diferença": "Nada para instalar; lê arquivos do SillyTavern"
          },
          {
            "App": "[RisuAI](/pt/power-local-llm/risuai-review)",
            "Plataformas": "Web, desktop, celular",
            "Preço e licença": "Grátis, GPL 3.0",
            "Onde o modelo roda": "Seu backend ou sua API",
            "Principal diferença": "Código aberto com instaladores de desktop"
          },
          {
            "App": "[Agnai](/pt/power-local-llm/agnai-review)",
            "Plataformas": "Web, auto-hospedado",
            "Preço e licença": "Grátis, AGPL-3.0",
            "Onde o modelo roda": "Seu backend ou uma API",
            "Principal diferença": "Feito para chats compartilhados"
          },
          {
            "App": "[Swerve](/pt/power-local-llm/swerve-ai-review)",
            "Plataformas": "iPhone, Android",
            "Preço e licença": "Freemium, sem repositório público",
            "Onde o modelo roda": "Serviço em nuvem do desenvolvedor",
            "Principal diferença": "Grande catálogo de personagens da comunidade"
          }
        ],
        "note": "As informações dos outros apps mudam; confira as páginas deles."
      },
      "faq": {
        "id": "faq",
        "title": "FAQ",
        "faqs": [
          {
            "q": "O Rakugo é IA local?",
            "a": "Só se você conectá-lo a um servidor de modelos seu. Caso contrário, as respostas vêm de um modelo hospedado, mesmo com a biblioteca no aparelho."
          },
          {
            "q": "O Rakugo sincroniza celular e computador?",
            "a": "Não. A biblioteca não acompanha a conta; baixe um backup em um aparelho e restaure no outro."
          },
          {
            "q": "Os backups do Rakugo são criptografados?",
            "a": "Não. O desenvolvedor avisa que quem tiver o arquivo pode ler seus chats. As chaves de API não entram nele."
          },
          {
            "q": "Preciso de conta?",
            "a": "Não para testar nem para usar sua conexão. O login usa um código único por e-mail e aumenta as respostas grátis."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Rakugo serve para quem quer seus personagens do SillyTavern no celular sem manter um servidor e aceita um modelo hospedado ou traz a própria chave.",
          "Se você precisa de extensões, controle de amostragem ou código aberto, fique no SillyTavern ou veja o [RisuAI](/pt/power-local-llm/risuai-review)."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Guia do Rakugo: modelos e créditos](https://rakugo.chat/guide/models) — modelos, respostas grátis, conexões.",
          "[Guia do Rakugo: biblioteca e backups](https://rakugo.chat/guide/your-library) — armazenamento, backups, iPhone.",
          "[Página de privacidade do Rakugo](https://rakugo.chat/privacy) — tratamento de dados.",
          "[Termos de uso do Rakugo](https://rakugo.chat/terms) — operador e regras de conteúdo.",
          "[SillyTavern no iPhone](https://rakugo.chat/guides/sillytavern-iphone) — exigência de https:// e recursos ausentes.",
          "[Alternativa ao SillyTavern](https://rakugo.chat/guides/sillytavern-alternative) — diferenças para o SillyTavern."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Análise do RisuAI](/pt/power-local-llm/risuai-review) — um frontend de roleplay de código aberto.",
          "[SillyTavern, Agnai e RisuAI](/pt/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — três frontends comparados.",
          "[O diretório de apps de IA local](/pt/directory) — apps de IA locais, híbridos e em nuvem."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-16",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-16",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/rakugo-review-hero-ar.webp",
    "title": "مراجعة Rakugo: دردشة لعب أدوار في المتصفح تقرأ بطاقات SillyTavern",
    "seoTitle": "Rakugo: بطاقات SillyTavern على iPhone وفي المتصفح",
    "intro": "Rakugo تطبيق ويب من PlusDocs Inc. للدردشة وكتابة القصص مع شخصيات الذكاء الاصطناعي. تلخّص هذه المراجعة ما يوثّقه الموقع والدليل وصفحة الخصوصية والشروط حول التخزين والنماذج وخادمك الخاص والقيود.",
    "metaDescription": "Rakugo تطبيق لعب أدوار في المتصفح يقرأ بطاقات SillyTavern. ردود مجانية، ومفتاح API أو خادم خاص، وما يبقى على جهازك، وأهم القيود.",
    "twitterDescription": "Rakugo: لعب أدوار في المتصفح مع بطاقات SillyTavern. المكتبة على جهازك والردود من مزوّد نماذج.",
    "audience": "من يريد لعب أدوار بأسلوب SillyTavern على الهاتف أو الحاسوب دون تثبيت أي شيء.",
    "readTime": "5 دقائق قراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة Rakugo",
    "targetKeywords": [
      "مراجعة rakugo",
      "rakugo ai",
      "rakugo chat",
      "sillytavern على iphone",
      "بديل sillytavern بدون تثبيت",
      "بطاقات شخصيات sillytavern",
      "تطبيق لعب أدوار بالذكاء الاصطناعي",
      "خصوصية rakugo"
    ],
    "current_hardware_mentioned": [
      "iPhone"
    ],
    "leadAnswerBlock": "**Rakugo تطبيق دردشة للعب الأدوار والقصص يعمل في المتصفح ويستورد ملفات SillyTavern دون أي تثبيت.** ولا يشغّل Rakugo نفسه أي نموذج: يكتب الردود مزوّد نماذج أو خادم النماذج الخاص بك. تستند المراجعة إلى صفحات المطوّر العامة دون تجربة عملية.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يتيح Rakugo استخدام بطاقات SillyTavern على iPhone؟",
        "answer": "نعم، للاستيراد والدردشة. لكنه تطبيق مختلف عن SillyTavern وتنقصه بعض ميزاته.",
        "bullets": [
          "يستورد بطاقات الشخصيات (PNG أو JSON) وكتب المعرفة والمحادثات وملف تصدير بيانات Character.AI.",
          "يمكن تجربته بلا حساب، مع ردود مجانية يومية بعد تسجيل الدخول.",
          "الإضافات ونصوص regex لا تعمل."
        ],
        "updatedDate": "2026-12-16"
      }
    },
    "toc": [
      {
        "label": "الإجابة السريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الوصول إلى Rakugo",
        "anchor": "get-it"
      },
      {
        "label": "Rakugo في لمحة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما هو Rakugo",
        "anchor": "what-is-rakugo"
      },
      {
        "label": "النماذج وخادمك والخصوصية",
        "anchor": "models-privacy"
      },
      {
        "label": "ما لا يقدمه Rakugo",
        "anchor": "limits"
      },
      {
        "label": "Rakugo والبدائل",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
            "text": "Rakugo، الذي تديره PlusDocs Inc.، تطبيق متصفح يمكن تجربته مجاناً للدردشة ومشاهد لعب الأدوار وكتابة القصص المشتركة مع شخصيات الذكاء الاصطناعي."
          },
          {
            "type": "plain-terms",
            "text": "تبقى شخصياتك ومحادثاتك في متصفحك، ويُرسل نص كل رد إلى النموذج الذي تختاره."
          }
        ],
        "items": [
          "التخزين: يقول المطوّر إن خادمه لا يملك نسخة من مكتبتك.",
          "النماذج: نماذج Rakugo المستضافة أو اتصالك الخاص.",
          "خادم النماذج الخاص: ممكن بعنوان https:// أو على الجهاز نفسه.",
          "النسخ الاحتياطي: مسؤوليتك، لأن المتصفح قد يحذف بيانات الموقع.",
          "الانفتاح: لم يُعثر على مستودع عام أو ترخيص."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الوصول إلى Rakugo",
        "content": [
          "**لاستخدام Rakugo افتح rakugo.chat في المتصفح.** على iPhone يمكنك إضافته إلى الشاشة الرئيسية من قائمة المشاركة في Safari."
        ],
        "columns": [
          "القناة",
          "الوصول"
        ],
        "rows": [
          {
            "القناة": "الموقع",
            "الوصول": "[rakugo.chat](https://rakugo.chat/)"
          },
          {
            "القناة": "الخصوصية",
            "الوصول": "[صفحة خصوصية Rakugo](https://rakugo.chat/privacy)"
          },
          {
            "القناة": "الشروط",
            "الوصول": "[شروط استخدام Rakugo](https://rakugo.chat/terms)"
          },
          {
            "القناة": "الدليل",
            "الوصول": "[دليل Rakugo](https://rakugo.chat/guide)"
          }
        ],
        "note": "لم يُعثر على صفحة في متاجر التطبيقات ولا على مستودع شيفرة عام. أما rakugo.app فمنتج آخر (لتعلّم اليابانية)."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Rakugo في لمحة",
        "columns": [
          "الخاصية",
          "Rakugo"
        ],
        "rows": [
          {
            "الخاصية": "المنصة",
            "Rakugo": "متصفح على الهاتف أو الحاسوب"
          },
          {
            "الخاصية": "السعر",
            "Rakugo": "ردود مجانية؛ ومع مفتاحك يحاسبك المزوّد"
          },
          {
            "الخاصية": "الترخيص",
            "Rakugo": "لم يُعثر على ترخيص أو مستودع عام"
          },
          {
            "الخاصية": "العمل دون اتصال",
            "Rakugo": "غير موثّق"
          },
          {
            "الخاصية": "الدردشة الجماعية",
            "Rakugo": "غير مذكورة (لمشاهد لعب الأدوار قائمة شخصيات)"
          },
          {
            "الخاصية": "كتب المعرفة",
            "Rakugo": "نعم، ومنها ملفات World Info من SillyTavern"
          },
          {
            "الخاصية": "الإصدار / آخر تحديث",
            "Rakugo": "لا رقم إصدار ولا تاريخ إطلاق منشور؛ صفحات الدليل مؤرخة في ديسمبر 2026"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-rakugo",
        "title": "ما هو Rakugo",
        "content": [
          "**Rakugo تطبيق ويب بثلاثة أوضاع للدردشة: Conversation وRoleplay وStory.** يضيف لعب الأدوار رمي النرد وقائمة تتابع أشخاص المشهد. يمكنك إنشاء شخصيات وهويات وكتب معرفة وسيناريوهات.",
          "يشمل الاستيراد بطاقات SillyTavern (الإصداران 2 و3) وكتب المعرفة ومحادثات JSONL، حتى 50 ملفاً دفعة واحدة، إضافة إلى المحادثات المحفوظة بإضافة CAI Tools. تطبيق الشاشة الرئيسية على iPhone له مكتبة منفصلة عن مكتبة Safari، فانقلها بملف نسخة احتياطية."
        ]
      },
      "models": {
        "id": "models-privacy",
        "title": "النماذج وخادمك والخصوصية",
        "content": [
          "**النماذج المستضافة:** يذكر الدليل GPT-6 Luna وClaude Haiku 5.5 نموذجين سريعين بردود مجانية: 30 لكل جهاز دون حساب و50 يومياً بعد تسجيل الدخول. ويتطلب Claude Sonnet 5.5 وOpus 5.5 أرصدة لم تكن معروضة للبيع وقت القراءة.",
          "**اتصالك الخاص:** OpenRouter أو OpenAI أو Anthropic أو Google Gemini أو خدمة أخرى بصيغة OpenAI. يقول Rakugo إن هذه الردود تذهب من جهازك مباشرة إلى المزوّد دون حدّ من جانبه.",
          "**خادم النماذج الخاص:** يجب أن يبدأ العنوان بـ https://. أما http:// فيعمل فقط مع خادم على الجهاز نفسه، لذا لا يتصل iPhone بخادم في الشبكة المنزلية عبر http://. ولا تذكر الصفحات Ollama أو LM Studio أو KoboldCpp.",
          "**الخصوصية بحسب المطوّر:** مع نماذج Rakugo يمر الطلب عبر خادم الترحيل إلى OpenRouter ومستضيفين لا يحتفظون بالبيانات. تُحفظ سجلات استخدام بلا نص لمدة 120 يوماً، وتُرسل دائماً أعداد استخدام مجهولة لا يمكن إيقافها. لم تُفحص حركة الشبكة هنا."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "ما لا يقدمه Rakugo",
        "items": [
          "**إضافات SillyTavern ونصوص regex** تُحفظ للتصدير لكنها لا تعمل.",
          "**لا توجد إعدادات للعيّنات؛** لكل محادثة طول رد ومؤشر إبداع وأسلوب كتابة.",
          "**الإعدادات المتقدمة لكتب المعرفة** تُحفظ ولا تُستخدم بعد.",
          "**لا يوجد معرض شخصيات:** تجلب شخصياتك أو تكتبها.",
          "**المحتوى الجنسي الصريح:** لا تكتبه نماذج Rakugo.",
          "**تخزين Safari:** قد يحذف Safari بيانات الموقع بعد 7 أيام دون زيارة ما لم يكن التطبيق على الشاشة الرئيسية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "Rakugo والبدائل",
        "itemHeadings": true,
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر والترخيص",
          "مكان تشغيل النموذج",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "Rakugo",
            "المنصات": "المتصفح",
            "السعر والترخيص": "ردود مجانية؛ لا ترخيص عام",
            "مكان تشغيل النموذج": "نماذج مستضافة أو اتصالك",
            "الفرق الأساسي": "بلا تثبيت ويقرأ ملفات SillyTavern"
          },
          {
            "التطبيق": "[RisuAI](/ar/power-local-llm/risuai-review)",
            "المنصات": "الويب وسطح المكتب والهاتف",
            "السعر والترخيص": "مجاني، GPL 3.0",
            "مكان تشغيل النموذج": "خادمك أو واجهة API",
            "الفرق الأساسي": "مفتوح المصدر مع برامج تثبيت"
          },
          {
            "التطبيق": "[Agnai](/ar/power-local-llm/agnai-review)",
            "المنصات": "الويب، استضافة ذاتية",
            "السعر والترخيص": "مجاني، AGPL-3.0",
            "مكان تشغيل النموذج": "خادمك أو واجهة API",
            "الفرق الأساسي": "مصمم للدردشة المشتركة"
          },
          {
            "التطبيق": "[Swerve](/ar/power-local-llm/swerve-ai-review)",
            "المنصات": "iPhone، Android",
            "السعر والترخيص": "مجاني مع مزايا مدفوعة، بلا مستودع عام",
            "مكان تشغيل النموذج": "سحابة المطوّر",
            "الفرق الأساسي": "فهرس كبير من شخصيات المجتمع"
          }
        ],
        "note": "تتغير معلومات التطبيقات الأخرى؛ تحقّق من صفحاتها."
      },
      "faq": {
        "id": "faq",
        "title": "FAQ",
        "faqs": [
          {
            "q": "هل Rakugo ذكاء اصطناعي محلي؟",
            "a": "فقط إذا وصلته بخادم نماذج تشغّله بنفسك. وإلا فالردود من نموذج مستضاف حتى لو بقيت مكتبتك على الجهاز."
          },
          {
            "q": "هل يزامن Rakugo بين الهاتف والحاسوب؟",
            "a": "لا. المكتبة لا تتبع حسابك؛ نزّل نسخة احتياطية على جهاز واستعدها على الآخر."
          },
          {
            "q": "هل النسخ الاحتياطية مشفّرة؟",
            "a": "لا. يوضح المطوّر أن أي شخص يملك الملف يستطيع قراءة محادثاتك. ولا تتضمن مفاتيح API."
          },
          {
            "q": "هل أحتاج إلى حساب؟",
            "a": "ليس للتجربة ولا لاستخدام اتصالك. يتم تسجيل الدخول برمز لمرة واحدة عبر البريد ويزيد الردود المجانية."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Rakugo من يريد شخصيات SillyTavern على هاتفه دون تشغيل خادم، ويقبل بنموذج مستضاف أو يأتي بمفتاحه.",
          "إن احتجت إلى الإضافات أو التحكم الدقيق أو المصدر المفتوح فابقَ مع SillyTavern أو اطّلع على [RisuAI](/ar/power-local-llm/risuai-review)."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[دليل Rakugo: النماذج والأرصدة](https://rakugo.chat/guide/models) — النماذج والردود المجانية والاتصالات.",
          "[دليل Rakugo: المكتبة والنسخ الاحتياطي](https://rakugo.chat/guide/your-library) — التخزين والنسخ وملاحظات iPhone.",
          "[صفحة خصوصية Rakugo](https://rakugo.chat/privacy) — معالجة البيانات.",
          "[شروط استخدام Rakugo](https://rakugo.chat/terms) — المشغّل وقواعد المحتوى.",
          "[SillyTavern على iPhone](https://rakugo.chat/guides/sillytavern-iphone) — شرط https:// والميزات الغائبة.",
          "[بديل SillyTavern](https://rakugo.chat/guides/sillytavern-alternative) — الفروق عن SillyTavern."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة RisuAI](/ar/power-local-llm/risuai-review) — واجهة لعب أدوار مفتوحة المصدر.",
          "[SillyTavern وAgnai وRisuAI](/ar/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — مقارنة ثلاث واجهات.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — تطبيقات محلية وهجينة وسحابية."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-16",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-16",
    "theme": "Creative & Roleplay",
    "heroImage": "/images/rakugo-review-hero-ko.webp",
    "title": "Rakugo 리뷰: SillyTavern 카드를 쓰는 브라우저 롤플레이 채팅",
    "seoTitle": "Rakugo: iPhone과 브라우저에서 SillyTavern 카드",
    "intro": "Rakugo는 PlusDocs Inc.의 AI 캐릭터 채팅·스토리 웹 앱입니다. 공식 사이트, 가이드, 개인정보 페이지, 약관에 적힌 저장 방식, 모델, 개인 서버, 제한 사항을 정리합니다.",
    "metaDescription": "SillyTavern 카드를 읽는 브라우저 롤플레이 앱 Rakugo. 무료 답변, 내 API 키나 모델 서버, 기기에 남는 데이터와 제한을 정리했습니다.",
    "twitterDescription": "Rakugo: 브라우저 롤플레이 앱. 라이브러리는 내 기기에, 답변은 모델 제공업체가 생성합니다.",
    "audience": "아무것도 설치하지 않고 휴대폰이나 컴퓨터에서 SillyTavern 방식의 롤플레이를 원하는 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "Rakugo 리뷰",
    "targetKeywords": [
      "rakugo 리뷰",
      "rakugo ai",
      "rakugo chat",
      "아이폰 sillytavern",
      "설치 없는 sillytavern 대안",
      "sillytavern 캐릭터 카드 온라인",
      "브라우저 AI 롤플레이",
      "rakugo 개인정보"
    ],
    "current_hardware_mentioned": [
      "iPhone"
    ],
    "leadAnswerBlock": "**Rakugo는 브라우저에서 실행되고 SillyTavern 파일을 가져오는 롤플레이·스토리 채팅 앱으로, 설치가 필요 없습니다.** Rakugo 자체는 모델을 실행하지 않으며, 답변은 모델 제공업체나 직접 운영하는 모델 서버가 생성합니다. 개발사의 공개 페이지를 근거로 했고 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Rakugo로 iPhone에서 SillyTavern 카드를 쓸 수 있나요?",
        "answer": "네, 가져와서 대화할 수 있습니다. 다만 SillyTavern과는 다른 앱이며 일부 기능이 없습니다.",
        "bullets": [
          "캐릭터 카드(PNG/JSON), 로어북, 채팅, Character.AI 데이터 내보내기를 가져옵니다.",
          "계정 없이 체험할 수 있고 로그인하면 매일 무료 답변이 있습니다.",
          "확장 기능과 정규식 스크립트는 실행되지 않습니다."
        ],
        "updatedDate": "2026-12-16"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Rakugo 시작하기",
        "anchor": "get-it"
      },
      {
        "label": "Rakugo 한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Rakugo란",
        "anchor": "what-is-rakugo"
      },
      {
        "label": "모델, 개인 서버, 개인정보",
        "anchor": "models-privacy"
      },
      {
        "label": "Rakugo에 없는 것",
        "anchor": "limits"
      },
      {
        "label": "다른 앱과 비교",
        "anchor": "vs-alternatives"
      },
      {
        "label": "FAQ",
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
            "text": "Rakugo는 PlusDocs Inc.가 운영하며, AI 캐릭터와의 채팅·롤플레이·공동 스토리를 무료로 체험할 수 있는 브라우저 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "캐릭터와 채팅은 브라우저에 남고, 답변에 필요한 텍스트는 선택한 모델로 전송됩니다."
          }
        ],
        "items": [
          "저장: 개발사에 따르면 서버에는 라이브러리 사본이 없습니다.",
          "모델: Rakugo가 제공하는 호스팅 모델이나 내 연결을 사용합니다.",
          "개인 모델 서버: https:// 주소이거나 같은 기기라면 가능합니다.",
          "백업: 브라우저가 사이트 데이터를 지울 수 있어 직접 해야 합니다.",
          "공개 여부: 공개 저장소와 라이선스를 찾지 못했습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Rakugo 시작하기",
        "content": [
          "**브라우저에서 rakugo.chat을 열면 사용할 수 있습니다.** iPhone에서는 Safari 공유 메뉴로 홈 화면에 추가할 수 있습니다."
        ],
        "columns": [
          "경로",
          "이용 방법"
        ],
        "rows": [
          {
            "경로": "웹사이트",
            "이용 방법": "[rakugo.chat](https://rakugo.chat/)"
          },
          {
            "경로": "개인정보 처리",
            "이용 방법": "[Rakugo 개인정보 페이지](https://rakugo.chat/privacy)"
          },
          {
            "경로": "약관",
            "이용 방법": "[Rakugo 이용 약관](https://rakugo.chat/terms)"
          },
          {
            "경로": "가이드",
            "이용 방법": "[Rakugo 가이드](https://rakugo.chat/guide)"
          }
        ],
        "note": "앱 스토어 페이지나 공개 소스 저장소는 찾지 못했습니다. rakugo.app은 다른 제품(일본어 학습)입니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Rakugo 한눈에 보기",
        "columns": [
          "항목",
          "Rakugo"
        ],
        "rows": [
          {
            "항목": "플랫폼",
            "Rakugo": "휴대폰·컴퓨터 브라우저"
          },
          {
            "항목": "가격",
            "Rakugo": "무료 답변 제공, 내 키를 쓰면 제공업체 요금"
          },
          {
            "항목": "라이선스",
            "Rakugo": "공개 라이선스나 저장소 확인 안 됨"
          },
          {
            "항목": "오프라인 사용",
            "Rakugo": "안내 없음"
          },
          {
            "항목": "그룹 채팅",
            "Rakugo": "명시 없음(롤플레이 장면에는 등장인물 목록 있음)"
          },
          {
            "항목": "로어북 / 월드 정보",
            "Rakugo": "지원(SillyTavern World Info 파일 포함)"
          },
          {
            "항목": "버전 / 최근 업데이트",
            "Rakugo": "버전 번호와 출시일 미공개, 가이드 페이지는 2026년 12월자"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-rakugo",
        "title": "Rakugo란",
        "content": [
          "**Rakugo는 Conversation, Roleplay, Story 세 가지 채팅 모드를 가진 웹 앱입니다.** 롤플레이에는 주사위 판정과 장면 속 인물을 추적하는 등장인물 목록이 더해집니다. 캐릭터, 페르소나, 로어북, 시나리오를 만들 수 있습니다.",
          "SillyTavern 카드(버전 2·3), 로어북, JSONL 채팅을 한 번에 최대 50개까지 가져오며 CAI Tools 확장으로 저장한 채팅도 지원합니다. iPhone 홈 화면 앱은 Safari와 별도의 라이브러리를 가지므로 백업 파일로 옮겨야 합니다."
        ]
      },
      "models": {
        "id": "models-privacy",
        "title": "모델, 개인 서버, 개인정보",
        "content": [
          "**호스팅 모델:** 가이드는 GPT-6 Luna와 Claude Haiku 5.5를 무료 답변이 있는 빠른 모델로 안내합니다. 계정 없이 기기당 30회, 로그인하면 하루 50회입니다. Claude Sonnet 5.5와 Opus 5.5는 크레딧이 필요하며 확인 시점에는 아직 판매 전이었습니다.",
          "**내 연결:** OpenRouter, OpenAI, Anthropic, Google Gemini 또는 OpenAI 형식의 다른 서비스를 쓸 수 있습니다. Rakugo는 이 답변이 내 기기에서 제공업체로 바로 전달되며 횟수 제한을 두지 않는다고 설명합니다.",
          "**개인 모델 서버:** 주소는 https://로 시작해야 합니다. http://는 같은 기기의 서버만 가능해 iPhone에서는 집 네트워크의 http:// 서버에 연결되지 않습니다. Ollama, LM Studio, KoboldCpp는 언급되지 않습니다.",
          "**개발사가 설명하는 개인정보 처리:** Rakugo 모델을 쓰면 프롬프트가 중계 서버를 거쳐 OpenRouter와 데이터를 보관하지 않는 호스트로 전달됩니다. 본문 없는 사용 기록은 120일 보관되고, 익명 사용 집계는 항상 전송되며 끌 수 없습니다. 네트워크 트래픽은 확인하지 않았습니다."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Rakugo에 없는 것",
        "items": [
          "**SillyTavern 확장 기능과 정규식 스크립트**는 내보내기용으로 보관되지만 실행되지 않습니다.",
          "**샘플러 설정이 없으며** 채팅마다 답변 길이, 창의성, 문체를 고릅니다.",
          "**로어북 고급 설정**은 저장만 되고 아직 사용되지 않습니다.",
          "**캐릭터 갤러리가 없어** 직접 가져오거나 작성해야 합니다.",
          "**노골적인 성적 글**은 Rakugo 자체 모델이 쓰지 않습니다.",
          "**Safari 저장 공간:** 홈 화면에 추가하지 않으면 7일간 방문이 없을 때 데이터가 삭제될 수 있습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "title": "다른 앱과 비교",
        "itemHeadings": true,
        "columns": [
          "앱",
          "플랫폼",
          "가격과 라이선스",
          "모델 실행 위치",
          "주요 차이"
        ],
        "rows": [
          {
            "앱": "Rakugo",
            "플랫폼": "브라우저",
            "가격과 라이선스": "무료 답변, 공개 라이선스 확인 안 됨",
            "모델 실행 위치": "호스팅 모델 또는 내 연결",
            "주요 차이": "설치 없이 SillyTavern 파일 읽기"
          },
          {
            "앱": "[RisuAI](/ko/power-local-llm/risuai-review)",
            "플랫폼": "웹, 데스크톱, 모바일",
            "가격과 라이선스": "무료, GPL 3.0",
            "모델 실행 위치": "내 백엔드 또는 API",
            "주요 차이": "데스크톱 설치본이 있는 오픈 소스"
          },
          {
            "앱": "[Agnai](/ko/power-local-llm/agnai-review)",
            "플랫폼": "웹, 자체 호스팅",
            "가격과 라이선스": "무료, AGPL-3.0",
            "모델 실행 위치": "내 백엔드 또는 API",
            "주요 차이": "여러 명이 함께 쓰는 채팅용"
          },
          {
            "앱": "[Swerve](/ko/power-local-llm/swerve-ai-review)",
            "플랫폼": "iPhone, Android",
            "가격과 라이선스": "부분 유료, 공개 저장소 없음",
            "모델 실행 위치": "개발사 클라우드",
            "주요 차이": "커뮤니티 캐릭터가 많음"
          }
        ],
        "note": "다른 앱의 정보는 바뀔 수 있으니 각 공식 페이지를 확인하세요."
      },
      "faq": {
        "id": "faq",
        "title": "FAQ",
        "faqs": [
          {
            "q": "Rakugo는 로컬 AI인가요?",
            "a": "직접 운영하는 모델 서버에 연결할 때만 그렇습니다. 그 외에는 라이브러리가 기기에 있어도 답변은 호스팅 모델이 생성합니다."
          },
          {
            "q": "휴대폰과 컴퓨터가 동기화되나요?",
            "a": "아니요. 라이브러리는 계정을 따라가지 않으므로 한 기기에서 백업해 다른 기기에서 복원합니다."
          },
          {
            "q": "백업은 암호화되나요?",
            "a": "아니요. 개발사는 파일을 가진 사람은 누구나 채팅을 읽을 수 있다고 안내합니다. API 키는 포함되지 않습니다."
          },
          {
            "q": "계정이 필요한가요?",
            "a": "체험이나 내 연결 사용에는 필요 없습니다. 로그인은 이메일 일회용 코드 방식이며 무료 답변이 늘어납니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "서버를 직접 돌리지 않고 휴대폰에서 SillyTavern 캐릭터를 쓰고 싶고, 호스팅 모델이나 내 키를 받아들일 수 있다면 잘 맞습니다.",
          "확장 기능, 세밀한 조정, 오픈 소스가 필요하면 SillyTavern을 유지하거나 [RisuAI](/ko/power-local-llm/risuai-review)를 살펴보세요."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Rakugo 가이드: 모델과 크레딧](https://rakugo.chat/guide/models) — 모델, 무료 답변, 연결.",
          "[Rakugo 가이드: 라이브러리와 백업](https://rakugo.chat/guide/your-library) — 저장, 백업, iPhone 안내.",
          "[Rakugo 개인정보 페이지](https://rakugo.chat/privacy) — 데이터 처리.",
          "[Rakugo 이용 약관](https://rakugo.chat/terms) — 운영사와 콘텐츠 규칙.",
          "[iPhone의 SillyTavern](https://rakugo.chat/guides/sillytavern-iphone) — https:// 조건과 빠진 기능.",
          "[SillyTavern 대안](https://rakugo.chat/guides/sillytavern-alternative) — SillyTavern과의 차이."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[RisuAI 리뷰](/ko/power-local-llm/risuai-review) — 오픈 소스 롤플레이 프런트엔드.",
          "[SillyTavern·Agnai·RisuAI 비교](/ko/power-local-llm/sillytavern-vs-agnai-vs-risuai-roleplay) — 세 프런트엔드 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 로컬, 하이브리드, 클라우드 AI 앱."
        ]
      }
    }
  },
}
