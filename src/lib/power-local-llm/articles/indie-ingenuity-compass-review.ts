// Indie Ingenuity Compass Review: offline AI chat apps for Mac and Windows (Pocket free, Compass, Access, Open)
// Slug: indie-ingenuity-compass-review
// Facts read 2026-12-21 from indieingenuity.com (product pages, terms of service, privacy policy, FAQ, blog).
// Not hands-on tested, no network capture.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/indie-ingenuity-compass-review-hero-en.webp",
    "title": "Indie Ingenuity Compass Review: Offline AI for Mac and Windows",
    "seoTitle": "Indie Ingenuity Compass Review: Offline AI Chat Apps",
    "intro": "Indie Ingenuity, a small Texas company, sells the Compass family: desktop apps that run a language model on your own computer. This review covers the four apps, what they cost and where the public information stops.",
    "metaDescription": "Indie Ingenuity Compass apps run AI on a Mac or Windows PC. Pocket is free for personal use, others cost $19 to $39. Requirements, limits, alternatives.",
    "twitterDescription": "Compass review: offline AI apps for Mac and Windows, with a free text-only Pocket edition. Sources checked, not hands-on tested.",
    "audience": "Mac and Windows users who want an AI chat app that works offline with little setup.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "indie ingenuity compass",
    "targetKeywords": [
      "indie ingenuity compass",
      "compass pocket",
      "compass open app",
      "offline ai app mac",
      "offline ai app windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Compass is a family of four desktop apps for Mac and Windows that run AI on your own computer, from the free text-only Compass Pocket to Compass Open, which loads your own GGUF model files.** The maker says the apps need no internet once set up. This review is based on the maker's website and terms; PromptQuorum has not installed them.",
    "quickAnswerTop": {
      "en": {
        "question": "Is there a free version of Compass?",
        "answer": "Yes. Compass Pocket costs nothing and needs no license key, but its terms allow personal, non-commercial use only.",
        "bullets": [
          "Paid editions are a one-time purchase, with no subscription.",
          "The maker lists Apple Silicon Macs and Windows PCs.",
          "Proprietary software; the source code is not published."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Compass",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "The Four Apps",
        "anchor": "editions"
      },
      {
        "label": "Privacy and Offline Use",
        "anchor": "privacy"
      },
      {
        "label": "Limits",
        "anchor": "limits"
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
            "text": "Compass is a set of ready-made offline AI chat apps from Indie Ingenuity."
          },
          {
            "type": "plain-terms",
            "text": "You install an app and type or talk to it; the model runs on your computer instead of on a server."
          }
        ],
        "items": [
          "Four editions differ mainly in voice control and model choice.",
          "Pocket is the way to try the family without paying.",
          "The maker states there is no tracking and no cloud processing.",
          "The model behind Pocket, Compass and Access is not named."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Compass",
        "content": [
          "**Download or buy each edition from its product page on the maker's website.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[indieingenuity.com](https://indieingenuity.com)"
          },
          {
            "Item": "Compass Pocket",
            "Link": "[indieingenuity.com/pocket](https://indieingenuity.com/pocket/)"
          },
          {
            "Item": "Compass",
            "Link": "[indieingenuity.com/compass](https://indieingenuity.com/compass/)"
          },
          {
            "Item": "Compass Access",
            "Link": "[indieingenuity.com/access](https://indieingenuity.com/access/)"
          },
          {
            "Item": "Compass Open",
            "Link": "[indieingenuity.com/open](https://indieingenuity.com/open/)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[indieingenuity.com/privacy](https://indieingenuity.com/privacy/)"
          },
          {
            "Item": "Terms of service",
            "Link": "[indieingenuity.com/terms-of-service](https://indieingenuity.com/terms-of-service/)"
          }
        ],
        "note": "The paid apps ask for a license key once, on first start. The terms license one copy for one computer at a time."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Compass"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Compass": "Not published"
          },
          {
            "Attribute": "Latest launch",
            "Compass": "Compass Open, October 13, 2026"
          },
          {
            "Attribute": "License",
            "Compass": "Proprietary"
          },
          {
            "Attribute": "Platform",
            "Compass": "macOS (Apple Silicon), Windows"
          },
          {
            "Attribute": "Price",
            "Compass": "Free (Pocket), $19 to $39 one-time"
          },
          {
            "Attribute": "Runs models itself",
            "Compass": "Yes"
          },
          {
            "Attribute": "Voice input and output",
            "Compass": "Yes, except Pocket"
          },
          {
            "Attribute": "Source code",
            "Compass": "Not published"
          }
        ]
      },
      "editions": {
        "id": "editions",
        "title": "The Four Apps",
        "content": [
          "**The edition decides how you talk to the app and whether you can choose the model.** Prices are the US dollar figures shown on the product pages."
        ],
        "columns": [
          "Edition",
          "What it does",
          "Recommended or minimum memory",
          "Price"
        ],
        "rows": [
          {
            "Edition": "Compass Pocket",
            "What it does": "Text-only chat with a small 2B model",
            "Recommended or minimum memory": "8/16 GB recommended",
            "Price": "Free"
          },
          {
            "Edition": "Compass",
            "What it does": "Text and voice chat with a 12B model",
            "Recommended or minimum memory": "16/24 GB recommended",
            "Price": "$19"
          },
          {
            "Edition": "Compass Access",
            "What it does": "Hands-free use, started by saying “Hey Compass”",
            "Recommended or minimum memory": "16/24 GB recommended",
            "Price": "$24"
          },
          {
            "Edition": "Compass Open",
            "What it does": "Loads your own GGUF model, with prompt and hardware settings",
            "Recommended or minimum memory": "16 GB minimum",
            "Price": "$39"
          }
        ],
        "note": "The maker links a starter model for Compass Open; the download is about 7 GB."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Offline Use",
        "content": [
          "**According to the maker, the apps make no internet connection to work, and your typed or spoken input is not sent anywhere.** PromptQuorum did not inspect network traffic."
        ],
        "items": [
          "The terms name one exception: clicking a logo or graphic in the app opens the maker's website in your browser.",
          "The terms say saved conversations and settings stay in files on your computer.",
          "The same terms section says the final packaged release should be verified against the maker's network and storage tests before publication, so it is worth checking with a firewall if this matters to you.",
          "Buying and downloading use the website, where payment providers and the maker process order data."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "What to Know Before You Buy",
        "items": [
          "No version numbers or release notes were found, so it is hard to tell when an app last changed.",
          "The terms keep the model and its vendor unnamed in the branding and point to notices installed with the app.",
          "Compass Open applies no content filter or guardrails of its own.",
          "The maker's terms say answers can be wrong and are not professional advice.",
          "No Linux, mobile or Intel Mac edition is listed."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Compass vs. Alternatives",
        "content": [
          "These desktop apps also run models locally and are listed in the directory."
        ],
        "columns": [
          "App",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "App": "Indie Ingenuity Compass",
            "Pick it when": "You want a packaged app with voice and no model hunting",
            "Price": "Free to $39"
          },
          {
            "App": "[Jan](/power-local-llm/jan-review)",
            "Pick it when": "You want an open-source app that downloads and runs models",
            "Price": "Free"
          },
          {
            "App": "[AnythingLLM](/power-local-llm/anythingllm-review)",
            "Pick it when": "Chatting with files is your main job",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can I use Compass Pocket at work?",
            "a": "The Pocket terms allow personal, non-commercial use only. Ask the maker about business licensing for the paid apps."
          },
          {
            "q": "Can I move a paid copy to another computer?",
            "a": "The terms allow one computer at a time. How the key behaves on a second machine is not described."
          },
          {
            "q": "Does Compass Open include a model?",
            "a": "No model is built in. You download one yourself and follow that model's license."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Compass suits people who want offline AI without choosing runtimes and model files, and Pocket makes a first try free.",
          "Check the trade-off first: the software is closed, young (launched in autumn 2026) and publishes no version history. If open source matters, look at Jan or AnythingLLM. PromptQuorum has not tested the apps."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Compass Pocket](https://indieingenuity.com/pocket/) — product page",
          "[Compass](https://indieingenuity.com/compass/) — product page",
          "[Compass Access](https://indieingenuity.com/access/) — product page",
          "[Compass Open](https://indieingenuity.com/open/) — product page",
          "[Terms of service](https://indieingenuity.com/terms-of-service/) — license, offline behaviour and limits.",
          "[Privacy policy](https://indieingenuity.com/privacy/) — website and product data handling.",
          "[FAQ](https://indieingenuity.com/faq/) — keys, installation and computers.",
          "[Blog](https://indieingenuity.com/blog/) — launch dates.",
          "[compass-12b.gguf](https://indieingenuity.com/get/open/compass-12b.gguf) — size and date of the linked starter model file."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local Chat Assistants Compared](/power-local-llm/local-llm-chat-assistants-compared) — desktop, mobile and web chat apps side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/indie-ingenuity-compass-review-hero-de.webp",
    "title": "Indie Ingenuity Compass Test: Offline-KI für Mac und Windows",
    "seoTitle": "Indie Ingenuity Compass Test: Offline-KI-Chat-Apps",
    "intro": "Indie Ingenuity, ein kleines Unternehmen aus Texas, bietet die Compass-Familie an: Desktop-Apps, die ein Sprachmodell auf Ihrem eigenen Rechner ausführen. Dieser Test zeigt die vier Apps, ihre Preise und wo die öffentlichen Angaben enden.",
    "metaDescription": "Compass-Apps von Indie Ingenuity führen KI auf Mac oder Windows aus. Pocket ist privat kostenlos, sonst 19 bis 39 $. Anforderungen, Grenzen, Alternativen.",
    "twitterDescription": "Compass im Test: Offline-KI-Apps für Mac und Windows mit kostenloser Textversion Pocket. Quellen geprüft, nicht selbst getestet.",
    "audience": "Mac- und Windows-Nutzer, die eine KI-Chat-App wollen, die offline und mit wenig Einrichtung läuft.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "indie ingenuity compass",
    "targetKeywords": [
      "indie ingenuity compass",
      "compass pocket",
      "compass open app",
      "offline ai app mac",
      "offline ai app windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Compass ist eine Familie aus vier Desktop-Apps für Mac und Windows, die KI auf Ihrem Rechner ausführen – vom kostenlosen, rein textbasierten Compass Pocket bis zu Compass Open, das Ihre eigenen GGUF-Modelldateien lädt.** Laut Hersteller brauchen die Apps nach der Einrichtung kein Internet. Der Test beruht auf Website und Nutzungsbedingungen; PromptQuorum hat die Apps nicht installiert.",
    "quickAnswerTop": {
      "de": {
        "question": "Gibt es eine kostenlose Version von Compass?",
        "answer": "Ja. Compass Pocket kostet nichts und braucht keinen Lizenzschlüssel, darf laut Bedingungen aber nur privat und nicht kommerziell genutzt werden.",
        "bullets": [
          "Die Bezahlversionen sind ein Einmalkauf ohne Abo.",
          "Der Hersteller nennt Macs mit Apple Silicon und Windows-PCs.",
          "Proprietäre Software; der Quellcode ist nicht veröffentlicht."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Compass holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Die vier Apps",
        "anchor": "editions"
      },
      {
        "label": "Datenschutz und Offline-Betrieb",
        "anchor": "privacy"
      },
      {
        "label": "Grenzen",
        "anchor": "limits"
      },
      {
        "label": "Alternativen",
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
        "id": "key-takeaways",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Compass ist eine Reihe fertiger Offline-KI-Chat-Apps von Indie Ingenuity."
          },
          {
            "type": "plain-terms",
            "text": "Sie installieren eine App und tippen oder sprechen mit ihr; das Modell läuft auf Ihrem Rechner statt auf einem Server."
          }
        ],
        "items": [
          "Die vier Ausgaben unterscheiden sich vor allem bei Sprachsteuerung und Modellwahl.",
          "Mit Pocket probieren Sie die Familie ohne Bezahlung aus.",
          "Laut Hersteller gibt es kein Tracking und keine Cloud-Verarbeitung.",
          "Welches Modell hinter Pocket, Compass und Access steckt, wird nicht genannt."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Compass holen",
        "content": [
          "**Jede Ausgabe laden oder kaufen Sie auf ihrer Produktseite beim Hersteller.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[indieingenuity.com](https://indieingenuity.com)"
          },
          {
            "Angebot": "Compass Pocket",
            "Link": "[indieingenuity.com/pocket](https://indieingenuity.com/pocket/)"
          },
          {
            "Angebot": "Compass",
            "Link": "[indieingenuity.com/compass](https://indieingenuity.com/compass/)"
          },
          {
            "Angebot": "Compass Access",
            "Link": "[indieingenuity.com/access](https://indieingenuity.com/access/)"
          },
          {
            "Angebot": "Compass Open",
            "Link": "[indieingenuity.com/open](https://indieingenuity.com/open/)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[indieingenuity.com/privacy](https://indieingenuity.com/privacy/)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[indieingenuity.com/terms-of-service](https://indieingenuity.com/terms-of-service/)"
          }
        ],
        "note": "Die Bezahl-Apps fragen beim ersten Start einmal nach einem Lizenzschlüssel. Laut Bedingungen gilt eine Kopie für jeweils einen Rechner."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Compass"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Compass": "Nicht veröffentlicht"
          },
          {
            "Merkmal": "Letzter Produktstart",
            "Compass": "Compass Open, 13. Oktober 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Compass": "Proprietär"
          },
          {
            "Merkmal": "Plattform",
            "Compass": "macOS (Apple Silicon), Windows"
          },
          {
            "Merkmal": "Preis",
            "Compass": "Kostenlos (Pocket), einmalig 19 bis 39 $"
          },
          {
            "Merkmal": "Führt Modelle selbst aus",
            "Compass": "Ja"
          },
          {
            "Merkmal": "Spracheingabe und -ausgabe",
            "Compass": "Ja, außer bei Pocket"
          },
          {
            "Merkmal": "Quellcode",
            "Compass": "Nicht veröffentlicht"
          }
        ]
      },
      "editions": {
        "id": "editions",
        "title": "Die vier Apps",
        "content": [
          "**Die Ausgabe bestimmt, wie Sie mit der App sprechen und ob Sie das Modell wählen können.** Die Preise sind die US-Dollar-Angaben der Produktseiten."
        ],
        "columns": [
          "Ausgabe",
          "Funktion",
          "Empfohlener bzw. minimaler Arbeitsspeicher",
          "Preis"
        ],
        "rows": [
          {
            "Ausgabe": "Compass Pocket",
            "Funktion": "Reiner Textchat mit kleinem 2B-Modell",
            "Empfohlener bzw. minimaler Arbeitsspeicher": "8/16 GB empfohlen",
            "Preis": "Kostenlos"
          },
          {
            "Ausgabe": "Compass",
            "Funktion": "Text- und Sprachchat mit 12B-Modell",
            "Empfohlener bzw. minimaler Arbeitsspeicher": "16/24 GB empfohlen",
            "Preis": "19 $"
          },
          {
            "Ausgabe": "Compass Access",
            "Funktion": "Freihändige Bedienung, Start mit „Hey Compass“",
            "Empfohlener bzw. minimaler Arbeitsspeicher": "16/24 GB empfohlen",
            "Preis": "24 $"
          },
          {
            "Ausgabe": "Compass Open",
            "Funktion": "Lädt Ihr eigenes GGUF-Modell, mit Prompt- und Hardware-Einstellungen",
            "Empfohlener bzw. minimaler Arbeitsspeicher": "mindestens 16 GB",
            "Preis": "39 $"
          }
        ],
        "note": "Für Compass Open verlinkt der Hersteller ein Startmodell; der Download ist etwa 7 GB groß."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Offline-Betrieb",
        "content": [
          "**Laut Hersteller bauen die Apps für den Betrieb keine Internetverbindung auf, und getippte oder gesprochene Eingaben werden nirgendwohin gesendet.** PromptQuorum hat den Netzwerkverkehr nicht untersucht."
        ],
        "items": [
          "Die Bedingungen nennen eine Ausnahme: Ein Klick auf ein Logo oder eine Grafik in der App öffnet die Herstellerseite im Browser.",
          "Gespeicherte Unterhaltungen und Einstellungen bleiben laut Bedingungen in Dateien auf Ihrem Rechner.",
          "Derselbe Abschnitt sagt, die endgültige Paketversion solle vor Veröffentlichung mit den Netzwerk- und Speichertests des Herstellers überprüft werden. Ist Ihnen das wichtig, kontrollieren Sie es mit einer Firewall.",
          "Kauf und Download laufen über die Website, wo Zahlungsdienste und Hersteller Bestelldaten verarbeiten."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Vor dem Kauf wissen",
        "items": [
          "Versionsnummern oder Änderungsprotokolle wurden nicht gefunden; wann sich eine App zuletzt geändert hat, ist schwer zu erkennen.",
          "Die Bedingungen nennen Modell und Anbieter im Markenauftritt nicht und verweisen auf Hinweise, die mit der App installiert werden.",
          "Compass Open hat keinen eigenen Inhaltsfilter und keine Schutzmechanismen.",
          "Laut Bedingungen können Antworten falsch sein und ersetzen keine Fachberatung.",
          "Eine Ausgabe für Linux, Mobilgeräte oder Intel-Macs ist nicht aufgeführt."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Compass im Vergleich zu Alternativen",
        "content": [
          "Diese Desktop-Apps führen Modelle ebenfalls lokal aus und stehen im Verzeichnis."
        ],
        "columns": [
          "App",
          "Die richtige Wahl, wenn",
          "Preis"
        ],
        "rows": [
          {
            "App": "Indie Ingenuity Compass",
            "Die richtige Wahl, wenn": "Sie eine fertige App mit Sprache ohne Modellsuche wollen",
            "Preis": "Kostenlos bis 39 $"
          },
          {
            "App": "[Jan](/de/power-local-llm/jan-review)",
            "Die richtige Wahl, wenn": "Sie eine quelloffene App wollen, die Modelle lädt und ausführt",
            "Preis": "Kostenlos"
          },
          {
            "App": "[AnythingLLM](/de/power-local-llm/anythingllm-review)",
            "Die richtige Wahl, wenn": "der Chat mit Dateien Ihre Hauptaufgabe ist",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Darf ich Compass Pocket beruflich nutzen?",
            "a": "Die Pocket-Bedingungen erlauben nur private, nicht kommerzielle Nutzung. Für Geschäftslizenzen der Bezahl-Apps fragen Sie den Hersteller."
          },
          {
            "q": "Kann ich eine Bezahlversion auf einen anderen Rechner umziehen?",
            "a": "Erlaubt ist ein Rechner zur selben Zeit. Wie sich der Schlüssel auf einem zweiten Gerät verhält, ist nicht beschrieben."
          },
          {
            "q": "Ist bei Compass Open ein Modell dabei?",
            "a": "Ein Modell ist nicht eingebaut. Sie laden es selbst und beachten dessen Lizenz."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Compass passt zu Menschen, die Offline-KI ohne Auswahl von Laufzeitumgebungen und Modelldateien wollen; mit Pocket ist der erste Versuch kostenlos.",
          "Wägen Sie vorher ab: Die Software ist geschlossen, jung (Start im Herbst 2026) und ohne veröffentlichte Versionsgeschichte. Ist Ihnen Open Source wichtig, sehen Sie sich Jan oder AnythingLLM an. PromptQuorum hat die Apps nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Compass Pocket](https://indieingenuity.com/pocket/) — Produktseite",
          "[Compass](https://indieingenuity.com/compass/) — Produktseite",
          "[Compass Access](https://indieingenuity.com/access/) — Produktseite",
          "[Compass Open](https://indieingenuity.com/open/) — Produktseite",
          "[Nutzungsbedingungen](https://indieingenuity.com/terms-of-service/) — Lizenz, Offline-Verhalten und Grenzen.",
          "[Datenschutzerklärung](https://indieingenuity.com/privacy/) — Datenverarbeitung von Website und Produkten.",
          "[FAQ](https://indieingenuity.com/faq/) — Schlüssel, Installation und Rechner.",
          "[Blog](https://indieingenuity.com/blog/) — Startdaten.",
          "[compass-12b.gguf](https://indieingenuity.com/get/open/compass-12b.gguf) — Größe und Datum der verlinkten Startmodell-Datei."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale Chat-Assistenten im Vergleich](/de/power-local-llm/local-llm-chat-assistants-compared) — Desktop-, Mobil- und Web-Chat-Apps nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/indie-ingenuity-compass-review-hero-es.webp",
    "title": "Análisis de Indie Ingenuity Compass: IA sin conexión en Mac y Windows",
    "seoTitle": "Indie Ingenuity Compass: apps de chat con IA sin conexión",
    "intro": "Indie Ingenuity, una pequeña empresa de Texas, vende la familia Compass: apps de escritorio que ejecutan un modelo de lenguaje en tu propio equipo. Este análisis repasa las cuatro apps, sus precios y hasta dónde llega la información pública.",
    "metaDescription": "Las apps Compass de Indie Ingenuity ejecutan IA en tu Mac o PC con Windows. Pocket es gratis para uso personal; las demás cuestan de 19 a 39 USD.",
    "twitterDescription": "Análisis de Compass: apps de IA sin conexión para Mac y Windows, con una edición Pocket gratuita. Fuentes revisadas, sin prueba práctica.",
    "audience": "Usuarios de Mac y Windows que quieren un chat de IA que funcione sin conexión y casi sin configuración.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "indie ingenuity compass",
    "targetKeywords": [
      "indie ingenuity compass",
      "compass pocket",
      "compass open app",
      "offline ai app mac",
      "offline ai app windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Compass es una familia de cuatro apps de escritorio para Mac y Windows que ejecutan IA en tu equipo, desde Compass Pocket, gratuita y solo de texto, hasta Compass Open, que carga tus propios archivos de modelo GGUF.** Según el fabricante, no necesitan internet una vez instaladas. El análisis se basa en su web y sus condiciones; PromptQuorum no las ha instalado.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Hay una versión gratuita de Compass?",
        "answer": "Sí. Compass Pocket no cuesta nada ni pide clave, pero sus condiciones solo permiten uso personal y no comercial.",
        "bullets": [
          "Las ediciones de pago se compran una sola vez, sin suscripción.",
          "El fabricante indica Mac con Apple Silicon y PC con Windows.",
          "Software propietario; el código fuente no se publica."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Conseguir Compass",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Las cuatro apps",
        "anchor": "editions"
      },
      {
        "label": "Privacidad y uso sin conexión",
        "anchor": "privacy"
      },
      {
        "label": "Límites",
        "anchor": "limits"
      },
      {
        "label": "Alternativas",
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
        "id": "key-takeaways",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Compass es un conjunto de apps de chat con IA sin conexión, listas para usar, de Indie Ingenuity."
          },
          {
            "type": "plain-terms",
            "text": "Instalas una app y le escribes o hablas; el modelo corre en tu equipo en lugar de en un servidor."
          }
        ],
        "items": [
          "Las cuatro ediciones se distinguen sobre todo por el control por voz y la elección del modelo.",
          "Pocket permite probar la familia sin pagar.",
          "El fabricante afirma que no hay rastreo ni procesamiento en la nube.",
          "No se nombra el modelo que usan Pocket, Compass y Access."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Conseguir Compass",
        "content": [
          "**Descarga o compra cada edición en su página de producto, en la web del fabricante.**"
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[indieingenuity.com](https://indieingenuity.com)"
          },
          {
            "Elemento": "Compass Pocket",
            "Enlace": "[indieingenuity.com/pocket](https://indieingenuity.com/pocket/)"
          },
          {
            "Elemento": "Compass",
            "Enlace": "[indieingenuity.com/compass](https://indieingenuity.com/compass/)"
          },
          {
            "Elemento": "Compass Access",
            "Enlace": "[indieingenuity.com/access](https://indieingenuity.com/access/)"
          },
          {
            "Elemento": "Compass Open",
            "Enlace": "[indieingenuity.com/open](https://indieingenuity.com/open/)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[indieingenuity.com/privacy](https://indieingenuity.com/privacy/)"
          },
          {
            "Elemento": "Condiciones de uso",
            "Enlace": "[indieingenuity.com/terms-of-service](https://indieingenuity.com/terms-of-service/)"
          }
        ],
        "note": "Las apps de pago piden la clave de licencia una vez, al primer arranque. Las condiciones permiten una copia en un solo equipo a la vez."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Compass"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Compass": "No publicada"
          },
          {
            "Atributo": "Último lanzamiento",
            "Compass": "Compass Open, 13 de octubre de 2026"
          },
          {
            "Atributo": "Licencia",
            "Compass": "Propietaria"
          },
          {
            "Atributo": "Plataforma",
            "Compass": "macOS (Apple Silicon), Windows"
          },
          {
            "Atributo": "Precio",
            "Compass": "Gratis (Pocket), pago único de 19 a 39 USD"
          },
          {
            "Atributo": "Ejecuta modelos por sí misma",
            "Compass": "Sí"
          },
          {
            "Atributo": "Entrada y salida de voz",
            "Compass": "Sí, salvo Pocket"
          },
          {
            "Atributo": "Código fuente",
            "Compass": "No publicado"
          }
        ]
      },
      "editions": {
        "id": "editions",
        "title": "Las cuatro apps",
        "content": [
          "**La edición decide cómo hablas con la app y si puedes elegir el modelo.** Los precios son los que figuran en dólares en las páginas de producto."
        ],
        "columns": [
          "Edición",
          "Qué hace",
          "Memoria recomendada o mínima",
          "Precio"
        ],
        "rows": [
          {
            "Edición": "Compass Pocket",
            "Qué hace": "Chat solo de texto con un modelo pequeño 2B",
            "Memoria recomendada o mínima": "8/16 GB recomendados",
            "Precio": "Gratis"
          },
          {
            "Edición": "Compass",
            "Qué hace": "Chat de texto y voz con un modelo 12B",
            "Memoria recomendada o mínima": "16/24 GB recomendados",
            "Precio": "19 USD"
          },
          {
            "Edición": "Compass Access",
            "Qué hace": "Uso manos libres, se activa diciendo «Hey Compass»",
            "Memoria recomendada o mínima": "16/24 GB recomendados",
            "Precio": "24 USD"
          },
          {
            "Edición": "Compass Open",
            "Qué hace": "Carga tu propio modelo GGUF, con ajustes de prompt y hardware",
            "Memoria recomendada o mínima": "16 GB como mínimo",
            "Precio": "39 USD"
          }
        ],
        "note": "El fabricante enlaza un modelo inicial para Compass Open; la descarga ocupa unos 7 GB."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y uso sin conexión",
        "content": [
          "**Según el fabricante, las apps no se conectan a internet para funcionar y lo que escribes o dictas no se envía a ningún sitio.** PromptQuorum no ha analizado el tráfico de red."
        ],
        "items": [
          "Las condiciones citan una excepción: al pulsar un logotipo o gráfico de la app se abre la web del fabricante en tu navegador.",
          "Según las condiciones, las conversaciones y ajustes guardados quedan en archivos de tu equipo.",
          "La misma sección dice que la versión empaquetada final debe verificarse con las pruebas de red y almacenamiento del fabricante antes de publicarse; si te importa, compruébalo con un cortafuegos.",
          "La compra y la descarga pasan por la web, donde los proveedores de pago y el fabricante tratan los datos del pedido."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Antes de comprar",
        "items": [
          "No se encontraron números de versión ni notas de cambios, así que cuesta saber cuándo cambió una app por última vez.",
          "Las condiciones no nombran en la marca el modelo ni su proveedor y remiten a los avisos instalados con la app.",
          "Compass Open no aplica filtro de contenido ni salvaguardas propias.",
          "Las condiciones advierten de que las respuestas pueden ser erróneas y no son asesoramiento profesional.",
          "No figura ninguna edición para Linux, móviles ni Mac con Intel."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Compass frente a las alternativas",
        "content": [
          "Estas apps de escritorio también ejecutan modelos en local y están en el directorio."
        ],
        "columns": [
          "App",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "App": "Indie Ingenuity Compass",
            "Elígela si": "quieres una app lista, con voz y sin buscar modelos",
            "Precio": "Gratis a 39 USD"
          },
          {
            "App": "[Jan](/es/power-local-llm/jan-review)",
            "Elígela si": "quieres una app de código abierto que descargue y ejecute modelos",
            "Precio": "Gratis"
          },
          {
            "App": "[AnythingLLM](/es/power-local-llm/anythingllm-review)",
            "Elígela si": "chatear con archivos es tu tarea principal",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puedo usar Compass Pocket en el trabajo?",
            "a": "Las condiciones de Pocket solo permiten uso personal y no comercial. Para licencias de empresa de las apps de pago, pregunta al fabricante."
          },
          {
            "q": "¿Puedo pasar una copia de pago a otro equipo?",
            "a": "Se permite un equipo a la vez. No se describe cómo se comporta la clave en un segundo equipo."
          },
          {
            "q": "¿Compass Open incluye un modelo?",
            "a": "No trae ninguno integrado. Lo descargas tú y respetas su licencia."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Compass encaja con quien quiere IA sin conexión sin elegir motores ni archivos de modelo, y con Pocket la primera prueba es gratis.",
          "Valora antes la contrapartida: el software es cerrado, reciente (lanzado en otoño de 2026) y sin historial de versiones publicado. Si te importa el código abierto, mira Jan o AnythingLLM. PromptQuorum no ha probado las apps."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Compass Pocket](https://indieingenuity.com/pocket/) — página del producto",
          "[Compass](https://indieingenuity.com/compass/) — página del producto",
          "[Compass Access](https://indieingenuity.com/access/) — página del producto",
          "[Compass Open](https://indieingenuity.com/open/) — página del producto",
          "[Condiciones de uso](https://indieingenuity.com/terms-of-service/) — licencia, funcionamiento sin conexión y límites.",
          "[Política de privacidad](https://indieingenuity.com/privacy/) — tratamiento de datos de la web y los productos.",
          "[FAQ](https://indieingenuity.com/faq/) — claves, instalación y equipos.",
          "[Blog](https://indieingenuity.com/blog/) — fechas de lanzamiento.",
          "[compass-12b.gguf](https://indieingenuity.com/get/open/compass-12b.gguf) — tamaño y fecha del archivo del modelo inicial enlazado."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Comparativa de asistentes de chat locales](/es/power-local-llm/local-llm-chat-assistants-compared) — apps de chat de escritorio, móvil y web, lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/indie-ingenuity-compass-review-hero-fr.webp",
    "title": "Test d'Indie Ingenuity Compass : l'IA hors ligne sur Mac et Windows",
    "seoTitle": "Test Indie Ingenuity Compass : chat IA hors ligne",
    "intro": "Indie Ingenuity, une petite société du Texas, propose la famille Compass : des applications de bureau qui exécutent un modèle de langage sur votre ordinateur. Ce test présente les quatre applications, leurs prix et les limites des informations publiques.",
    "metaDescription": "Les applications Compass d'Indie Ingenuity exécutent l'IA sur Mac ou PC Windows. Pocket est gratuit en usage personnel, les autres coûtent 19 à 39 $.",
    "twitterDescription": "Test de Compass : des applications d'IA hors ligne pour Mac et Windows, avec une édition Pocket gratuite. Sources vérifiées, sans test pratique.",
    "audience": "Utilisateurs de Mac et Windows qui veulent un chat IA fonctionnant hors ligne avec peu de réglages.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "indie ingenuity compass",
    "targetKeywords": [
      "indie ingenuity compass",
      "compass pocket",
      "compass open app",
      "offline ai app mac",
      "offline ai app windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Compass réunit quatre applications de bureau pour Mac et Windows qui exécutent l'IA sur votre ordinateur, de Compass Pocket, gratuit et textuel, à Compass Open, qui charge vos propres fichiers GGUF.** Selon l'éditeur, elles n'ont plus besoin d'internet après installation. Ce test s'appuie sur son site et ses conditions ; PromptQuorum ne les a pas installées.",
    "quickAnswerTop": {
      "fr": {
        "question": "Existe-t-il une version gratuite de Compass ?",
        "answer": "Oui. Compass Pocket est gratuit et sans clé de licence, mais ses conditions limitent l'usage au cadre personnel et non commercial.",
        "bullets": [
          "Les éditions payantes s'achètent une fois, sans abonnement.",
          "L'éditeur indique les Mac Apple Silicon et les PC Windows.",
          "Logiciel propriétaire ; le code source n'est pas publié."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Compass",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d'œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Les quatre applications",
        "anchor": "editions"
      },
      {
        "label": "Confidentialité et hors ligne",
        "anchor": "privacy"
      },
      {
        "label": "Limites",
        "anchor": "limits"
      },
      {
        "label": "Alternatives",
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
        "id": "key-takeaways",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "Compass est une gamme d'applications de chat IA hors ligne prêtes à l'emploi d'Indie Ingenuity."
          },
          {
            "type": "plain-terms",
            "text": "Vous installez une application et lui écrivez ou parlez ; le modèle tourne sur votre ordinateur et non sur un serveur."
          }
        ],
        "items": [
          "Les quatre éditions diffèrent surtout par la commande vocale et le choix du modèle.",
          "Pocket permet d'essayer la gamme sans payer.",
          "L'éditeur affirme qu'il n'y a ni pistage ni traitement dans le cloud.",
          "Le modèle de Pocket, Compass et Access n'est pas nommé."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Compass",
        "content": [
          "**Téléchargez ou achetez chaque édition sur sa page produit, chez l'éditeur.**"
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[indieingenuity.com](https://indieingenuity.com)"
          },
          {
            "Élément": "Compass Pocket",
            "Lien": "[indieingenuity.com/pocket](https://indieingenuity.com/pocket/)"
          },
          {
            "Élément": "Compass",
            "Lien": "[indieingenuity.com/compass](https://indieingenuity.com/compass/)"
          },
          {
            "Élément": "Compass Access",
            "Lien": "[indieingenuity.com/access](https://indieingenuity.com/access/)"
          },
          {
            "Élément": "Compass Open",
            "Lien": "[indieingenuity.com/open](https://indieingenuity.com/open/)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[indieingenuity.com/privacy](https://indieingenuity.com/privacy/)"
          },
          {
            "Élément": "Conditions d'utilisation",
            "Lien": "[indieingenuity.com/terms-of-service](https://indieingenuity.com/terms-of-service/)"
          }
        ],
        "note": "Les applications payantes demandent la clé une fois, au premier lancement. Les conditions accordent une copie pour un seul ordinateur à la fois."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d'œil",
        "columns": [
          "Critère",
          "Compass"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Compass": "Non publiée"
          },
          {
            "Critère": "Dernier lancement",
            "Compass": "Compass Open, 13 octobre 2026"
          },
          {
            "Critère": "Licence",
            "Compass": "Propriétaire"
          },
          {
            "Critère": "Plateforme",
            "Compass": "macOS (Apple Silicon), Windows"
          },
          {
            "Critère": "Prix",
            "Compass": "Gratuit (Pocket), 19 à 39 $ en une fois"
          },
          {
            "Critère": "Exécute les modèles",
            "Compass": "Oui"
          },
          {
            "Critère": "Entrée et sortie vocales",
            "Compass": "Oui, sauf Pocket"
          },
          {
            "Critère": "Code source",
            "Compass": "Non publié"
          }
        ]
      },
      "editions": {
        "id": "editions",
        "title": "Les quatre applications",
        "content": [
          "**L'édition détermine comment vous parlez à l'application et si vous choisissez le modèle.** Les prix sont les montants en dollars affichés sur les pages produits."
        ],
        "columns": [
          "Édition",
          "Fonction",
          "Mémoire conseillée ou minimale",
          "Prix"
        ],
        "rows": [
          {
            "Édition": "Compass Pocket",
            "Fonction": "Chat textuel avec un petit modèle 2B",
            "Mémoire conseillée ou minimale": "8/16 Go conseillés",
            "Prix": "Gratuit"
          },
          {
            "Édition": "Compass",
            "Fonction": "Chat écrit et vocal avec un modèle 12B",
            "Mémoire conseillée ou minimale": "16/24 Go conseillés",
            "Prix": "19 $"
          },
          {
            "Édition": "Compass Access",
            "Fonction": "Mains libres, activé en disant « Hey Compass »",
            "Mémoire conseillée ou minimale": "16/24 Go conseillés",
            "Prix": "24 $"
          },
          {
            "Édition": "Compass Open",
            "Fonction": "Charge votre modèle GGUF, avec réglages de prompt et de matériel",
            "Mémoire conseillée ou minimale": "16 Go minimum",
            "Prix": "39 $"
          }
        ],
        "note": "L'éditeur propose un modèle de départ pour Compass Open ; le téléchargement pèse environ 7 Go."
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et fonctionnement hors ligne",
        "content": [
          "**Selon l'éditeur, les applications ne se connectent pas à internet pour fonctionner et vos saisies écrites ou vocales ne sont envoyées nulle part.** PromptQuorum n'a pas analysé le trafic réseau."
        ],
        "items": [
          "Les conditions citent une exception : un clic sur un logo ou un visuel de l'application ouvre le site de l'éditeur dans votre navigateur.",
          "D'après les conditions, les conversations et réglages enregistrés restent dans des fichiers sur votre ordinateur.",
          "La même section précise que la version finale doit être vérifiée avec les tests réseau et stockage de l'éditeur avant publication ; si cela compte pour vous, contrôlez avec un pare-feu.",
          "L'achat et le téléchargement passent par le site, où les prestataires de paiement et l'éditeur traitent les données de commande."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "À savoir avant d'acheter",
        "items": [
          "Aucun numéro de version ni journal des modifications n'a été trouvé : difficile de savoir quand une application a changé.",
          "Les conditions ne nomment pas le modèle ni son fournisseur dans la communication et renvoient aux mentions installées avec l'application.",
          "Compass Open n'applique ni filtre de contenu ni garde-fou propre.",
          "Selon les conditions, les réponses peuvent être fausses et ne constituent pas un conseil professionnel.",
          "Aucune édition Linux, mobile ou pour Mac Intel n'est proposée."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Compass face aux alternatives",
        "content": [
          "Ces applications de bureau exécutent aussi des modèles en local et figurent dans l'annuaire."
        ],
        "columns": [
          "Application",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Application": "Indie Ingenuity Compass",
            "À choisir si": "vous voulez une application prête, avec la voix et sans chercher de modèle",
            "Prix": "Gratuit à 39 $"
          },
          {
            "Application": "[Jan](/fr/power-local-llm/jan-review)",
            "À choisir si": "vous voulez une application open source qui télécharge et exécute des modèles",
            "Prix": "Gratuit"
          },
          {
            "Application": "[AnythingLLM](/fr/power-local-llm/anythingllm-review)",
            "À choisir si": "le chat avec vos fichiers est votre usage principal",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Puis-je utiliser Compass Pocket au travail ?",
            "a": "Les conditions de Pocket n'autorisent qu'un usage personnel et non commercial. Pour les licences professionnelles des versions payantes, contactez l'éditeur."
          },
          {
            "q": "Puis-je déplacer une copie payante vers un autre ordinateur ?",
            "a": "Un seul ordinateur à la fois est autorisé. Le comportement de la clé sur une seconde machine n'est pas décrit."
          },
          {
            "q": "Compass Open inclut-il un modèle ?",
            "a": "Aucun modèle n'est intégré. Vous le téléchargez vous-même et respectez sa licence."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Compass convient à qui veut une IA hors ligne sans choisir de moteur ni de fichiers de modèle, et Pocket rend le premier essai gratuit.",
          "Pesez la contrepartie : logiciel fermé, récent (lancé à l'automne 2026) et sans historique de versions publié. Si l'open source compte, regardez Jan ou AnythingLLM. PromptQuorum n'a pas testé ces applications."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Compass Pocket](https://indieingenuity.com/pocket/) — page produit",
          "[Compass](https://indieingenuity.com/compass/) — page produit",
          "[Compass Access](https://indieingenuity.com/access/) — page produit",
          "[Compass Open](https://indieingenuity.com/open/) — page produit",
          "[Conditions d'utilisation](https://indieingenuity.com/terms-of-service/) — licence, fonctionnement hors ligne et limites.",
          "[Politique de confidentialité](https://indieingenuity.com/privacy/) — traitement des données du site et des produits.",
          "[FAQ](https://indieingenuity.com/faq/) — clés, installation et ordinateurs.",
          "[Blog](https://indieingenuity.com/blog/) — dates de lancement.",
          "[compass-12b.gguf](https://indieingenuity.com/get/open/compass-12b.gguf) — taille et date du fichier du modèle de départ."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Comparatif des assistants de chat locaux](/fr/power-local-llm/local-llm-chat-assistants-compared) — applications de bureau, mobiles et web côte à côte.",
          "[Annuaire des applications d'IA locale](/fr/directory) — d'autres outils d'IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/indie-ingenuity-compass-review-hero-ja.webp",
    "title": "Indie Ingenuity Compassレビュー：MacとWindowsのオフラインAI",
    "seoTitle": "Indie Ingenuity CompassレビューとオフラインAI",
    "intro": "米テキサス州の小さな会社Indie Ingenuityは、自分のパソコンで言語モデルを動かすデスクトップアプリ群「Compass」を提供しています。このレビューでは4つのアプリと価格、公開情報でわかる範囲を整理します。",
    "metaDescription": "Indie IngenuityのCompassはMacとWindowsでAIをローカル実行するアプリです。Pocketは個人利用なら無料、他は19～39ドル。動作要件、制約、代替を解説します。",
    "twitterDescription": "Compassレビュー：MacとWindows向けのオフラインAIアプリ。無料のPocket版あり。情報源を確認、実機テストは未実施。",
    "audience": "設定の手間なくオフラインで使えるAIチャットを求めるMac・Windowsユーザー。",
    "readTime": "4分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "indie ingenuity compass",
    "targetKeywords": [
      "indie ingenuity compass",
      "compass pocket",
      "compass open app",
      "offline ai app mac",
      "offline ai app windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Compassは、MacとWindows向けの4つのデスクトップアプリです。テキスト専用で無料のCompass Pocketから、自分のGGUFモデルを読み込めるCompass Openまであります。** メーカーによると、セットアップ後はインターネット接続が不要です。本レビューは公式サイトと利用規約に基づくもので、PromptQuorumはインストールしていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "Compassに無料版はありますか？",
        "answer": "あります。Compass Pocketは無料でライセンスキーも不要ですが、規約上は個人の非商用利用に限られます。",
        "bullets": [
          "有料版は買い切りで、サブスクリプションはありません。",
          "対応はApple Silicon搭載MacとWindowsと案内されています。",
          "プロプライエタリで、ソースコードは非公開です。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "簡潔な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "Compassの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "4つのアプリ",
        "anchor": "editions"
      },
      {
        "label": "プライバシーとオフライン利用",
        "anchor": "privacy"
      },
      {
        "label": "制約",
        "anchor": "limits"
      },
      {
        "label": "代替アプリ",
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "CompassはIndie Ingenuityのすぐ使えるオフラインAIチャットアプリ群です。"
          },
          {
            "type": "plain-terms",
            "text": "アプリを入れて文字か声で話しかけます。モデルはサーバーではなく手元のパソコンで動きます。"
          }
        ],
        "items": [
          "4つの版の違いは主に音声操作とモデル選択です。",
          "Pocketなら費用をかけずに試せます。",
          "メーカーは追跡もクラウド処理もないと説明しています。",
          "Pocket、Compass、Accessのモデル名は公表されていません。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Compassの入手",
        "content": [
          "**各版はメーカー公式サイトの製品ページからダウンロードまたは購入します。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[indieingenuity.com](https://indieingenuity.com)"
          },
          {
            "項目": "Compass Pocket",
            "リンク": "[indieingenuity.com/pocket](https://indieingenuity.com/pocket/)"
          },
          {
            "項目": "Compass",
            "リンク": "[indieingenuity.com/compass](https://indieingenuity.com/compass/)"
          },
          {
            "項目": "Compass Access",
            "リンク": "[indieingenuity.com/access](https://indieingenuity.com/access/)"
          },
          {
            "項目": "Compass Open",
            "リンク": "[indieingenuity.com/open](https://indieingenuity.com/open/)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[indieingenuity.com/privacy](https://indieingenuity.com/privacy/)"
          },
          {
            "項目": "利用規約",
            "リンク": "[indieingenuity.com/terms-of-service](https://indieingenuity.com/terms-of-service/)"
          }
        ],
        "note": "有料アプリは初回起動時に一度だけライセンスキーを入力します。規約では1つのコピーは同時に1台のパソコンまでです。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要一覧",
        "columns": [
          "属性",
          "Compass"
        ],
        "rows": [
          {
            "属性": "バージョン",
            "Compass": "非公開"
          },
          {
            "属性": "直近の製品発売",
            "Compass": "Compass Open（2026年10月13日）"
          },
          {
            "属性": "ライセンス",
            "Compass": "プロプライエタリ"
          },
          {
            "属性": "対応環境",
            "Compass": "macOS（Apple Silicon）、Windows"
          },
          {
            "属性": "料金",
            "Compass": "無料（Pocket）、19～39ドルの買い切り"
          },
          {
            "属性": "モデルを自前で実行",
            "Compass": "はい"
          },
          {
            "属性": "音声入出力",
            "Compass": "あり（Pocketを除く）"
          },
          {
            "属性": "ソースコード",
            "Compass": "非公開"
          }
        ]
      },
      "editions": {
        "id": "editions",
        "title": "4つのアプリ",
        "content": [
          "**版によって話しかけ方とモデルを選べるかが決まります。** 価格は製品ページに表示された米ドルです。"
        ],
        "columns": [
          "版",
          "できること",
          "推奨または最小メモリ",
          "価格"
        ],
        "rows": [
          {
            "版": "Compass Pocket",
            "できること": "小型の2Bモデルによるテキストのみのチャット",
            "推奨または最小メモリ": "8/16 GB推奨",
            "価格": "無料"
          },
          {
            "版": "Compass",
            "できること": "12Bモデルによる文字と音声のチャット",
            "推奨または最小メモリ": "16/24 GB推奨",
            "価格": "19ドル"
          },
          {
            "版": "Compass Access",
            "できること": "「Hey Compass」で起動するハンズフリー操作",
            "推奨または最小メモリ": "16/24 GB推奨",
            "価格": "24ドル"
          },
          {
            "版": "Compass Open",
            "できること": "自分のGGUFモデルを読み込み、プロンプトとハードウェアを設定",
            "推奨または最小メモリ": "最小16 GB",
            "価格": "39ドル"
          }
        ],
        "note": "Compass Open向けにスターターモデルのリンクがあり、ダウンロードは約7 GBです。"
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーとオフライン利用",
        "content": [
          "**メーカーによると、アプリは動作のためにインターネットへ接続せず、入力した文字や音声はどこにも送信されません。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "規約が挙げる例外は、アプリ内のロゴや画像をクリックするとブラウザでメーカーのサイトが開くことです。",
          "規約によると、保存された会話と設定はパソコン内のファイルに残ります。",
          "同じ条項には、最終的な配布版は公開前にメーカーの通信・保存テストで検証すべきとも書かれています。重視する場合はファイアウォールで確認してください。",
          "購入とダウンロードはウェブサイト経由で、決済事業者とメーカーが注文データを扱います。"
        ]
      },
      "limits": {
        "id": "limits",
        "title": "購入前に知っておくこと",
        "items": [
          "バージョン番号や変更履歴は見つからず、アプリがいつ更新されたかは分かりにくい状態です。",
          "規約ではモデルと提供元をブランド上は公表せず、アプリに同梱される表示を参照するとしています。",
          "Compass Openには独自のコンテンツフィルターや安全機能がありません。",
          "規約では回答が誤る可能性があり、専門的助言ではないとされています。",
          "Linux版、モバイル版、Intel Mac版は案内されていません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Compassと代替アプリの比較",
        "content": [
          "次のデスクトップアプリもモデルをローカルで実行でき、ディレクトリに掲載しています。"
        ],
        "columns": [
          "アプリ",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "アプリ": "Indie Ingenuity Compass",
            "向いている場合": "モデル探し不要の音声対応アプリが欲しい",
            "価格": "無料～39ドル"
          },
          {
            "アプリ": "[Jan](/ja/power-local-llm/jan-review)",
            "向いている場合": "モデルを取得して実行するオープンソースアプリが欲しい",
            "価格": "無料"
          },
          {
            "アプリ": "[AnythingLLM](/ja/power-local-llm/anythingllm-review)",
            "向いている場合": "ファイルとのチャットが主な用途",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Compass Pocketは仕事で使えますか？",
            "a": "Pocketの規約は個人の非商用利用のみを認めています。有料版の法人ライセンスはメーカーに問い合わせてください。"
          },
          {
            "q": "有料版を別のパソコンに移せますか？",
            "a": "同時に使えるのは1台です。2台目でキーがどう扱われるかは説明されていません。"
          },
          {
            "q": "Compass Openにモデルは付属しますか？",
            "a": "内蔵モデルはありません。自分でダウンロードし、そのモデルのライセンスに従います。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Compassは、実行環境やモデルファイルを選ばずにオフラインAIを使いたい人に向いており、Pocketなら最初の試用は無料です。",
          "ただし、ソースは非公開で、2026年秋に登場したばかり、バージョン履歴も公開されていません。オープンソースを重視するならJanやAnythingLLMを検討してください。PromptQuorumは実機テストをしていません。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[Compass Pocket](https://indieingenuity.com/pocket/) — 製品ページ",
          "[Compass](https://indieingenuity.com/compass/) — 製品ページ",
          "[Compass Access](https://indieingenuity.com/access/) — 製品ページ",
          "[Compass Open](https://indieingenuity.com/open/) — 製品ページ",
          "[利用規約](https://indieingenuity.com/terms-of-service/) — ライセンス、オフライン動作、制約。",
          "[プライバシーポリシー](https://indieingenuity.com/privacy/) — サイトと製品のデータの扱い。",
          "[FAQ](https://indieingenuity.com/faq/) — キー、インストール、台数。",
          "[Blog](https://indieingenuity.com/blog/) — 発売日。",
          "[compass-12b.gguf](https://indieingenuity.com/get/open/compass-12b.gguf) — リンクされたスターターモデルのサイズと日付。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルチャットアシスタント比較](/ja/power-local-llm/local-llm-chat-assistants-compared) — デスクトップ、モバイル、ウェブのチャットアプリを並べて比較。",
          "[ローカルAIアプリディレクトリ](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/indie-ingenuity-compass-review-hero-zh.webp",
    "title": "Indie Ingenuity Compass 评测：Mac 与 Windows 上的离线 AI",
    "seoTitle": "Indie Ingenuity Compass 评测：离线 AI 应用",
    "intro": "美国得克萨斯州的小公司 Indie Ingenuity 推出了 Compass 系列：在您自己的电脑上运行语言模型的桌面应用。本文介绍四款应用、价格，以及公开信息能说明到什么程度。",
    "metaDescription": "Indie Ingenuity 的 Compass 系列在 Mac 或 Windows 电脑上本地运行 AI。Pocket 个人使用免费，其他版本 $19 至 $39。本文介绍配置要求、局限与替代方案。",
    "twitterDescription": "Compass 评测：支持 Mac 和 Windows 的离线 AI 应用，提供免费的 Pocket 版。已核对资料来源，未实机测试。",
    "audience": "想要几乎无需设置即可离线使用 AI 聊天的 Mac 和 Windows 用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "indie ingenuity compass",
    "targetKeywords": [
      "indie ingenuity compass",
      "compass pocket",
      "compass open app",
      "offline ai app mac",
      "offline ai app windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Compass 是面向 Mac 和 Windows 的四款桌面应用，在您的电脑上运行 AI：从免费的纯文本版 Compass Pocket，到可加载自有 GGUF 模型文件的 Compass Open。** 厂商称安装设置后无需联网。本文基于厂商网站和服务条款，PromptQuorum 并未安装这些应用。",
    "quickAnswerTop": {
      "zh": {
        "question": "Compass 有免费版吗？",
        "answer": "有。Compass Pocket 免费且无需授权密钥，但条款仅允许个人非商业使用。",
        "bullets": [
          "付费版一次买断，没有订阅。",
          "厂商列出的平台是 Apple Silicon Mac 和 Windows 电脑。",
          "专有软件，不公开源代码。"
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Compass",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "四款应用",
        "anchor": "editions"
      },
      {
        "label": "隐私与离线使用",
        "anchor": "privacy"
      },
      {
        "label": "局限",
        "anchor": "limits"
      },
      {
        "label": "替代方案",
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
            "text": "Compass 是 Indie Ingenuity 推出的一组开箱即用的离线 AI 聊天应用。"
          },
          {
            "type": "plain-terms",
            "text": "安装应用后打字或说话即可，模型运行在您的电脑上，而不是服务器上。"
          }
        ],
        "items": [
          "四个版本的区别主要在语音控制和模型选择。",
          "用 Pocket 可以免费体验该系列。",
          "厂商声明没有跟踪，也没有云端处理。",
          "Pocket、Compass 和 Access 使用的模型未公布名称。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Compass",
        "content": [
          "**各版本可在厂商网站对应的产品页面下载或购买。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官方网站",
            "链接": "[indieingenuity.com](https://indieingenuity.com)"
          },
          {
            "项目": "Compass Pocket",
            "链接": "[indieingenuity.com/pocket](https://indieingenuity.com/pocket/)"
          },
          {
            "项目": "Compass",
            "链接": "[indieingenuity.com/compass](https://indieingenuity.com/compass/)"
          },
          {
            "项目": "Compass Access",
            "链接": "[indieingenuity.com/access](https://indieingenuity.com/access/)"
          },
          {
            "项目": "Compass Open",
            "链接": "[indieingenuity.com/open](https://indieingenuity.com/open/)"
          },
          {
            "项目": "隐私政策",
            "链接": "[indieingenuity.com/privacy](https://indieingenuity.com/privacy/)"
          },
          {
            "项目": "服务条款",
            "链接": "[indieingenuity.com/terms-of-service](https://indieingenuity.com/terms-of-service/)"
          }
        ],
        "note": "付费应用首次启动时需输入一次授权密钥。条款规定一份授权同一时间只能用于一台电脑。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "Compass"
        ],
        "rows": [
          {
            "属性": "版本号",
            "Compass": "未公布"
          },
          {
            "属性": "最近发布的产品",
            "Compass": "Compass Open（2026年10月13日）"
          },
          {
            "属性": "许可证",
            "Compass": "专有"
          },
          {
            "属性": "平台",
            "Compass": "macOS（Apple Silicon）、Windows"
          },
          {
            "属性": "价格",
            "Compass": "免费（Pocket），买断价 $19 至 $39"
          },
          {
            "属性": "自带模型运行能力",
            "Compass": "是"
          },
          {
            "属性": "语音输入与输出",
            "Compass": "支持（Pocket 除外）"
          },
          {
            "属性": "源代码",
            "Compass": "未公开"
          }
        ]
      },
      "editions": {
        "id": "editions",
        "title": "四款应用",
        "content": [
          "**版本决定您与应用的交互方式，以及能否自选模型。** 价格为产品页面标示的美元价格。"
        ],
        "columns": [
          "版本",
          "功能",
          "推荐或最低内存",
          "价格"
        ],
        "rows": [
          {
            "版本": "Compass Pocket",
            "功能": "使用小型 2B 模型的纯文本聊天",
            "推荐或最低内存": "推荐 8/16 GB",
            "价格": "免费"
          },
          {
            "版本": "Compass",
            "功能": "使用 12B 模型的文字和语音聊天",
            "推荐或最低内存": "推荐 16/24 GB",
            "价格": "$19"
          },
          {
            "版本": "Compass Access",
            "功能": "免手操作，说“Hey Compass”唤醒",
            "推荐或最低内存": "推荐 16/24 GB",
            "价格": "$24"
          },
          {
            "版本": "Compass Open",
            "功能": "加载自有 GGUF 模型，可设置提示词和硬件参数",
            "推荐或最低内存": "最低 16 GB",
            "价格": "$39"
          }
        ],
        "note": "厂商为 Compass Open 提供入门模型链接，下载约 7 GB。"
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与离线使用",
        "content": [
          "**厂商称应用运行时不连接互联网，您输入的文字或语音不会发送到任何地方。** PromptQuorum 未检查网络流量。"
        ],
        "items": [
          "条款列出的一个例外：点击应用内的徽标或图片会在浏览器中打开厂商网站。",
          "条款称保存的对话和设置仅存放在您电脑上的文件中。",
          "同一条款还写明，最终打包版本应在发布前用厂商的网络和存储测试进行核验；如果您在意这一点，可用防火墙自行检查。",
          "购买和下载通过网站进行，支付服务商和厂商会处理订单数据。"
        ]
      },
      "limits": {
        "id": "limits",
        "title": "购买前须知",
        "items": [
          "未找到版本号或更新日志，难以判断应用最近一次改动的时间。",
          "条款不在品牌宣传中公布模型及其供应方，而是指向随应用安装的声明文件。",
          "Compass Open 本身不设内容过滤或防护措施。",
          "条款提示回答可能出错，且不构成专业建议。",
          "未列出 Linux 版、移动版或 Intel Mac 版。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Compass 与替代方案对比",
        "content": [
          "以下桌面应用同样可本地运行模型，均收录于应用目录。"
        ],
        "columns": [
          "应用",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "应用": "Indie Ingenuity Compass",
            "适合场景": "想要带语音、无需自己找模型的成品应用",
            "价格": "免费至 $39"
          },
          {
            "应用": "[Jan](/zh/power-local-llm/jan-review)",
            "适合场景": "想要可下载并运行模型的开源应用",
            "价格": "免费"
          },
          {
            "应用": "[AnythingLLM](/zh/power-local-llm/anythingllm-review)",
            "适合场景": "与文件对话是主要需求",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "工作中可以使用 Compass Pocket 吗？",
            "a": "Pocket 条款仅允许个人非商业使用。付费应用的企业授权请咨询厂商。"
          },
          {
            "q": "付费版能换到另一台电脑吗？",
            "a": "同一时间只允许一台电脑。密钥在第二台设备上如何处理未作说明。"
          },
          {
            "q": "Compass Open 自带模型吗？",
            "a": "不内置模型。您需自行下载，并遵守该模型的许可证。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Compass 适合不想挑选运行环境和模型文件、又想离线使用 AI 的用户，而 Pocket 让首次尝试免费。",
          "但请权衡：软件闭源、问世不久（2026年秋季发布），且未公布版本记录。若看重开源，可考虑 Jan 或 AnythingLLM。PromptQuorum 未测试这些应用。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[Compass Pocket](https://indieingenuity.com/pocket/) — 产品页面",
          "[Compass](https://indieingenuity.com/compass/) — 产品页面",
          "[Compass Access](https://indieingenuity.com/access/) — 产品页面",
          "[Compass Open](https://indieingenuity.com/open/) — 产品页面",
          "[服务条款](https://indieingenuity.com/terms-of-service/) — 许可、离线行为与限制。",
          "[隐私政策](https://indieingenuity.com/privacy/) — 网站和产品的数据处理。",
          "[FAQ](https://indieingenuity.com/faq/) — 密钥、安装和设备数量。",
          "[Blog](https://indieingenuity.com/blog/) — 发布日期。",
          "[compass-12b.gguf](https://indieingenuity.com/get/open/compass-12b.gguf) — 所链接入门模型文件的大小和日期。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地聊天助手对比](/zh/power-local-llm/local-llm-chat-assistants-compared) — 桌面、移动和网页聊天应用并列比较。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/indie-ingenuity-compass-review-hero-pt.webp",
    "title": "Análise do Indie Ingenuity Compass: IA offline no Mac e no Windows",
    "seoTitle": "Indie Ingenuity Compass: apps de chat com IA offline",
    "intro": "A Indie Ingenuity, uma pequena empresa do Texas, vende a família Compass: apps de desktop que rodam um modelo de linguagem no seu próprio computador. Esta análise apresenta os quatro apps, os preços e até onde vão as informações públicas.",
    "metaDescription": "Os apps Compass da Indie Ingenuity rodam IA no Mac ou PC com Windows. O Pocket é grátis para uso pessoal; os demais custam de US$ 19 a US$ 39.",
    "twitterDescription": "Análise do Compass: apps de IA offline para Mac e Windows, com edição Pocket gratuita. Fontes verificadas, sem teste prático.",
    "audience": "Usuários de Mac e Windows que querem um chat de IA que funcione offline e quase sem configuração.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "indie ingenuity compass",
    "targetKeywords": [
      "indie ingenuity compass",
      "compass pocket",
      "compass open app",
      "offline ai app mac",
      "offline ai app windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Compass é uma família de quatro apps de desktop para Mac e Windows que rodam IA no seu computador, do Compass Pocket, gratuito e só de texto, ao Compass Open, que carrega seus próprios arquivos de modelo GGUF.** Segundo o fabricante, não precisam de internet depois de instalados. A análise se baseia no site e nos termos; o PromptQuorum não os instalou.",
    "quickAnswerTop": {
      "pt": {
        "question": "Existe uma versão gratuita do Compass?",
        "answer": "Sim. O Compass Pocket não custa nada nem pede chave, mas os termos permitem apenas uso pessoal e não comercial.",
        "bullets": [
          "As edições pagas são compra única, sem assinatura.",
          "O fabricante indica Macs com Apple Silicon e PCs com Windows.",
          "Software proprietário; o código-fonte não é publicado."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar o Compass",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "Os quatro apps",
        "anchor": "editions"
      },
      {
        "label": "Privacidade e uso offline",
        "anchor": "privacy"
      },
      {
        "label": "Limites",
        "anchor": "limits"
      },
      {
        "label": "Alternativas",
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
        "label": "Leitura relacionada",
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
            "text": "Compass é um conjunto de apps de chat com IA offline, prontos para usar, da Indie Ingenuity."
          },
          {
            "type": "plain-terms",
            "text": "Você instala um app e digita ou fala com ele; o modelo roda no seu computador, não em um servidor."
          }
        ],
        "items": [
          "As quatro edições diferem principalmente no controle por voz e na escolha do modelo.",
          "O Pocket permite experimentar a família sem pagar.",
          "O fabricante afirma que não há rastreamento nem processamento em nuvem.",
          "O modelo usado no Pocket, Compass e Access não é informado."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Compass",
        "content": [
          "**Baixe ou compre cada edição na página do produto, no site do fabricante.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[indieingenuity.com](https://indieingenuity.com)"
          },
          {
            "Item": "Compass Pocket",
            "Link": "[indieingenuity.com/pocket](https://indieingenuity.com/pocket/)"
          },
          {
            "Item": "Compass",
            "Link": "[indieingenuity.com/compass](https://indieingenuity.com/compass/)"
          },
          {
            "Item": "Compass Access",
            "Link": "[indieingenuity.com/access](https://indieingenuity.com/access/)"
          },
          {
            "Item": "Compass Open",
            "Link": "[indieingenuity.com/open](https://indieingenuity.com/open/)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[indieingenuity.com/privacy](https://indieingenuity.com/privacy/)"
          },
          {
            "Item": "Termos de uso",
            "Link": "[indieingenuity.com/terms-of-service](https://indieingenuity.com/terms-of-service/)"
          }
        ],
        "note": "Os apps pagos pedem a chave de licença uma vez, na primeira abertura. Os termos liberam uma cópia para um computador por vez."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Compass"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Compass": "Não publicada"
          },
          {
            "Atributo": "Último lançamento",
            "Compass": "Compass Open, 13 de outubro de 2026"
          },
          {
            "Atributo": "Licença",
            "Compass": "Proprietária"
          },
          {
            "Atributo": "Plataforma",
            "Compass": "macOS (Apple Silicon), Windows"
          },
          {
            "Atributo": "Preço",
            "Compass": "Grátis (Pocket), pagamento único de US$ 19 a US$ 39"
          },
          {
            "Atributo": "Roda modelos sozinho",
            "Compass": "Sim"
          },
          {
            "Atributo": "Entrada e saída de voz",
            "Compass": "Sim, exceto no Pocket"
          },
          {
            "Atributo": "Código-fonte",
            "Compass": "Não publicado"
          }
        ]
      },
      "editions": {
        "id": "editions",
        "title": "Os quatro apps",
        "content": [
          "**A edição define como você conversa com o app e se pode escolher o modelo.** Os preços são os valores em dólar exibidos nas páginas dos produtos."
        ],
        "columns": [
          "Edição",
          "O que faz",
          "Memória recomendada ou mínima",
          "Preço"
        ],
        "rows": [
          {
            "Edição": "Compass Pocket",
            "O que faz": "Chat só de texto com um modelo pequeno 2B",
            "Memória recomendada ou mínima": "8/16 GB recomendados",
            "Preço": "Grátis"
          },
          {
            "Edição": "Compass",
            "O que faz": "Chat por texto e voz com um modelo 12B",
            "Memória recomendada ou mínima": "16/24 GB recomendados",
            "Preço": "US$ 19"
          },
          {
            "Edição": "Compass Access",
            "O que faz": "Uso sem as mãos, ativado ao dizer “Hey Compass”",
            "Memória recomendada ou mínima": "16/24 GB recomendados",
            "Preço": "US$ 24"
          },
          {
            "Edição": "Compass Open",
            "O que faz": "Carrega seu próprio modelo GGUF, com ajustes de prompt e hardware",
            "Memória recomendada ou mínima": "mínimo de 16 GB",
            "Preço": "US$ 39"
          }
        ],
        "note": "O fabricante oferece um modelo inicial para o Compass Open; o download tem cerca de 7 GB."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e uso offline",
        "content": [
          "**Segundo o fabricante, os apps não se conectam à internet para funcionar e o que você digita ou fala não é enviado a lugar nenhum.** O PromptQuorum não analisou o tráfego de rede."
        ],
        "items": [
          "Os termos citam uma exceção: clicar em um logotipo ou imagem no app abre o site do fabricante no navegador.",
          "Pelos termos, conversas e configurações salvas ficam em arquivos no seu computador.",
          "A mesma seção diz que a versão final empacotada deve ser verificada com os testes de rede e armazenamento do fabricante antes da publicação; se isso for importante, confira com um firewall.",
          "A compra e o download passam pelo site, onde os provedores de pagamento e o fabricante tratam os dados do pedido."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Antes de comprar",
        "items": [
          "Não foram encontrados números de versão nem notas de alteração, então é difícil saber quando um app mudou pela última vez.",
          "Os termos não citam o modelo nem o fornecedor na marca e remetem aos avisos instalados com o app.",
          "O Compass Open não aplica filtro de conteúdo nem proteções próprias.",
          "Os termos avisam que as respostas podem estar erradas e não são aconselhamento profissional.",
          "Não há edição para Linux, celulares ou Macs com Intel."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Compass comparado às alternativas",
        "content": [
          "Estes apps de desktop também rodam modelos localmente e estão no diretório."
        ],
        "columns": [
          "App",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "App": "Indie Ingenuity Compass",
            "Escolha quando": "você quer um app pronto, com voz e sem procurar modelos",
            "Preço": "Grátis a US$ 39"
          },
          {
            "App": "[Jan](/pt/power-local-llm/jan-review)",
            "Escolha quando": "você quer um app de código aberto que baixa e roda modelos",
            "Preço": "Grátis"
          },
          {
            "App": "[AnythingLLM](/pt/power-local-llm/anythingllm-review)",
            "Escolha quando": "conversar com arquivos é sua principal tarefa",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "Posso usar o Compass Pocket no trabalho?",
            "a": "Os termos do Pocket permitem apenas uso pessoal e não comercial. Para licenças empresariais dos apps pagos, fale com o fabricante."
          },
          {
            "q": "Posso mover uma cópia paga para outro computador?",
            "a": "É permitido um computador por vez. O comportamento da chave em uma segunda máquina não é descrito."
          },
          {
            "q": "O Compass Open vem com um modelo?",
            "a": "Nenhum modelo vem embutido. Você baixa por conta própria e segue a licença dele."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Compass serve para quem quer IA offline sem escolher motores e arquivos de modelo, e o Pocket deixa o primeiro teste de graça.",
          "Pese antes: o software é fechado, recente (lançado no segundo semestre de 2026) e não publica histórico de versões. Se código aberto importa, veja Jan ou AnythingLLM. O PromptQuorum não testou os apps."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Compass Pocket](https://indieingenuity.com/pocket/) — página do produto",
          "[Compass](https://indieingenuity.com/compass/) — página do produto",
          "[Compass Access](https://indieingenuity.com/access/) — página do produto",
          "[Compass Open](https://indieingenuity.com/open/) — página do produto",
          "[Termos de uso](https://indieingenuity.com/terms-of-service/) — licença, funcionamento offline e limites.",
          "[Política de privacidade](https://indieingenuity.com/privacy/) — tratamento de dados do site e dos produtos.",
          "[FAQ](https://indieingenuity.com/faq/) — chaves, instalação e computadores.",
          "[Blog](https://indieingenuity.com/blog/) — datas de lançamento.",
          "[compass-12b.gguf](https://indieingenuity.com/get/open/compass-12b.gguf) — tamanho e data do arquivo do modelo inicial."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Comparativo de assistentes de chat locais](/pt/power-local-llm/local-llm-chat-assistants-compared) — apps de chat para desktop, celular e web lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/indie-ingenuity-compass-review-hero-ar.webp",
    "title": "مراجعة Indie Ingenuity Compass: ذكاء اصطناعي دون اتصال",
    "seoTitle": "مراجعة Indie Ingenuity Compass: دردشة ذكية دون إنترنت",
    "intro": "تبيع Indie Ingenuity، وهي شركة صغيرة من تكساس، عائلة Compass: تطبيقات سطح مكتب تشغّل نموذجًا لغويًا على حاسوبك. تعرض هذه المراجعة التطبيقات الأربعة وأسعارها وحدود المعلومات المتاحة علنًا.",
    "metaDescription": "تشغّل تطبيقات Compass من Indie Ingenuity الذكاء الاصطناعي على Mac أو Windows. نسخة Pocket مجانية للاستخدام الشخصي، والباقي من 19 إلى 39 دولارًا.",
    "twitterDescription": "مراجعة Compass: تطبيقات ذكاء اصطناعي دون اتصال لنظامي Mac وWindows مع نسخة Pocket مجانية. راجعنا المصادر دون تجربة عملية.",
    "audience": "مستخدمو Mac وWindows الذين يريدون دردشة ذكية تعمل دون اتصال وبإعداد قليل.",
    "readTime": "4 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "indie ingenuity compass",
    "targetKeywords": [
      "indie ingenuity compass",
      "compass pocket",
      "compass open app",
      "offline ai app mac",
      "offline ai app windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Compass عائلة من أربعة تطبيقات لنظامي Mac وWindows تشغّل الذكاء الاصطناعي على حاسوبك، من Compass Pocket المجاني النصي فقط إلى Compass Open الذي يحمّل ملفات نماذج GGUF الخاصة بك.** ويقول المطوّر إنها لا تحتاج إلى الإنترنت بعد إعدادها. تعتمد المراجعة على موقعه وشروطه، ولم يثبّتها PromptQuorum.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل توجد نسخة مجانية من Compass؟",
        "answer": "نعم. Compass Pocket مجاني ولا يحتاج إلى مفتاح ترخيص، لكن شروطه تسمح بالاستخدام الشخصي غير التجاري فقط.",
        "bullets": [
          "النسخ المدفوعة تُشترى مرة واحدة دون اشتراك.",
          "يذكر المطوّر أجهزة Mac بشرائح Apple Silicon وحواسيب Windows.",
          "برنامج احتكاري، وشيفرته المصدرية غير منشورة."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Compass",
        "anchor": "get-it"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "التطبيقات الأربعة",
        "anchor": "editions"
      },
      {
        "label": "الخصوصية والعمل دون اتصال",
        "anchor": "privacy"
      },
      {
        "label": "القيود",
        "anchor": "limits"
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
        "label": "الحكم",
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
            "text": "Compass مجموعة تطبيقات دردشة ذكية جاهزة تعمل دون اتصال من Indie Ingenuity."
          },
          {
            "type": "plain-terms",
            "text": "تثبّت التطبيق ثم تكتب إليه أو تحدّثه، ويعمل النموذج على حاسوبك لا على خادم."
          }
        ],
        "items": [
          "تختلف النسخ الأربع أساسًا في التحكم الصوتي واختيار النموذج.",
          "تتيح Pocket تجربة العائلة دون دفع.",
          "يقول المطوّر إنه لا يوجد تتبّع ولا معالجة سحابية.",
          "لا يُذكر اسم النموذج المستخدم في Pocket وCompass وAccess."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Compass",
        "content": [
          "**نزّل كل نسخة أو اشترها من صفحة المنتج على موقع المطوّر.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[indieingenuity.com](https://indieingenuity.com)"
          },
          {
            "العنصر": "Compass Pocket",
            "الرابط": "[indieingenuity.com/pocket](https://indieingenuity.com/pocket/)"
          },
          {
            "العنصر": "Compass",
            "الرابط": "[indieingenuity.com/compass](https://indieingenuity.com/compass/)"
          },
          {
            "العنصر": "Compass Access",
            "الرابط": "[indieingenuity.com/access](https://indieingenuity.com/access/)"
          },
          {
            "العنصر": "Compass Open",
            "الرابط": "[indieingenuity.com/open](https://indieingenuity.com/open/)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[indieingenuity.com/privacy](https://indieingenuity.com/privacy/)"
          },
          {
            "العنصر": "شروط الاستخدام",
            "الرابط": "[indieingenuity.com/terms-of-service](https://indieingenuity.com/terms-of-service/)"
          }
        ],
        "note": "تطلب التطبيقات المدفوعة مفتاح الترخيص مرة واحدة عند أول تشغيل. وتمنح الشروط نسخة واحدة لحاسوب واحد في الوقت نفسه."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "السمة",
          "Compass"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Compass": "غير منشور"
          },
          {
            "السمة": "أحدث إطلاق",
            "Compass": "Compass Open في 13 أكتوبر 2026"
          },
          {
            "السمة": "الترخيص",
            "Compass": "احتكاري"
          },
          {
            "السمة": "المنصة",
            "Compass": "macOS (Apple Silicon) وWindows"
          },
          {
            "السمة": "السعر",
            "Compass": "مجاني (Pocket)، ومن 19 إلى 39 دولارًا مرة واحدة"
          },
          {
            "السمة": "يشغّل النماذج بنفسه",
            "Compass": "نعم"
          },
          {
            "السمة": "الإدخال والإخراج الصوتي",
            "Compass": "نعم، عدا Pocket"
          },
          {
            "السمة": "الشيفرة المصدرية",
            "Compass": "غير منشورة"
          }
        ]
      },
      "editions": {
        "id": "editions",
        "title": "التطبيقات الأربعة",
        "content": [
          "**تحدد النسخة طريقة تواصلك مع التطبيق وإمكانية اختيار النموذج.** الأسعار هي المعروضة بالدولار الأمريكي في صفحات المنتجات."
        ],
        "columns": [
          "النسخة",
          "ما تفعله",
          "الذاكرة الموصى بها أو الدنيا",
          "السعر"
        ],
        "rows": [
          {
            "النسخة": "Compass Pocket",
            "ما تفعله": "دردشة نصية فقط بنموذج 2B صغير",
            "الذاكرة الموصى بها أو الدنيا": "يوصى بـ 8/16 GB",
            "السعر": "مجاني"
          },
          {
            "النسخة": "Compass",
            "ما تفعله": "دردشة نصية وصوتية بنموذج 12B",
            "الذاكرة الموصى بها أو الدنيا": "يوصى بـ 16/24 GB",
            "السعر": "19 دولارًا"
          },
          {
            "النسخة": "Compass Access",
            "ما تفعله": "استخدام دون يدين يبدأ بقول «Hey Compass»",
            "الذاكرة الموصى بها أو الدنيا": "يوصى بـ 16/24 GB",
            "السعر": "24 دولارًا"
          },
          {
            "النسخة": "Compass Open",
            "ما تفعله": "تحمّل نموذج GGUF خاصتك مع إعدادات الموجّه والعتاد",
            "الذاكرة الموصى بها أو الدنيا": "16 GB على الأقل",
            "السعر": "39 دولارًا"
          }
        ],
        "note": "يوفّر المطوّر رابطًا لنموذج ابتدائي لـ Compass Open، وحجم التنزيل نحو 7 GB."
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والعمل دون اتصال",
        "content": [
          "**بحسب المطوّر، لا تتصل التطبيقات بالإنترنت لتعمل، ولا يُرسل ما تكتبه أو تقوله إلى أي مكان.** لم يفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "تذكر الشروط استثناءً واحدًا: النقر على شعار أو رسم داخل التطبيق يفتح موقع المطوّر في متصفحك.",
          "تقول الشروط إن المحادثات والإعدادات المحفوظة تبقى في ملفات على حاسوبك.",
          "ويذكر القسم نفسه أنه ينبغي التحقق من الإصدار النهائي باختبارات الشبكة والتخزين لدى المطوّر قبل نشره، فإن كان الأمر يهمك فتحقق منه بجدار حماية.",
          "يمر الشراء والتنزيل عبر الموقع، حيث يعالج مزوّدو الدفع والمطوّر بيانات الطلب."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "ما ينبغي معرفته قبل الشراء",
        "items": [
          "لم نجد أرقام إصدارات أو سجل تغييرات، فيصعب معرفة متى تغيّر التطبيق آخر مرة.",
          "لا تسمّي الشروط النموذج ومورّده ضمن العلامة، وتحيل إلى الإشعارات المثبتة مع التطبيق.",
          "لا يطبّق Compass Open مرشّح محتوى أو ضوابط خاصة به.",
          "تنص الشروط على أن الإجابات قد تكون خاطئة وليست مشورة مهنية.",
          "لا توجد نسخة مدرجة لنظام Linux أو للهواتف أو لأجهزة Mac بمعالج Intel."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Compass مقارنةً بالبدائل",
        "content": [
          "تشغّل تطبيقات سطح المكتب التالية النماذج محليًا أيضًا، وهي مدرجة في الدليل."
        ],
        "columns": [
          "التطبيق",
          "اختره عندما",
          "السعر"
        ],
        "rows": [
          {
            "التطبيق": "Indie Ingenuity Compass",
            "اختره عندما": "تريد تطبيقًا جاهزًا بالصوت دون البحث عن نماذج",
            "السعر": "مجاني حتى 39 دولارًا"
          },
          {
            "التطبيق": "[Jan](/ar/power-local-llm/jan-review)",
            "اختره عندما": "تريد تطبيقًا مفتوح المصدر ينزّل النماذج ويشغّلها",
            "السعر": "مجاني"
          },
          {
            "التطبيق": "[AnythingLLM](/ar/power-local-llm/anythingllm-review)",
            "اختره عندما": "تكون محادثة الملفات مهمتك الأساسية",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يمكنني استخدام Compass Pocket في العمل؟",
            "a": "تسمح شروط Pocket بالاستخدام الشخصي غير التجاري فقط. اسأل المطوّر عن تراخيص الأعمال للتطبيقات المدفوعة."
          },
          {
            "q": "هل يمكن نقل نسخة مدفوعة إلى حاسوب آخر؟",
            "a": "المسموح حاسوب واحد في الوقت نفسه. ولم يوصف سلوك المفتاح على جهاز ثانٍ."
          },
          {
            "q": "هل يأتي Compass Open مع نموذج؟",
            "a": "لا يوجد نموذج مدمج. تنزّله بنفسك وتلتزم بترخيصه."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "يناسب Compass من يريد ذكاءً اصطناعيًا دون اتصال من غير اختيار بيئات تشغيل وملفات نماذج، وتجعل Pocket التجربة الأولى مجانية.",
          "وازن المقابل أولًا: البرنامج مغلق المصدر، وحديث (أُطلق في خريف 2026)، ولا ينشر سجل إصدارات. إن كان المصدر المفتوح مهمًا فانظر إلى Jan أو AnythingLLM. لم يختبر PromptQuorum هذه التطبيقات."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[Compass Pocket](https://indieingenuity.com/pocket/) — صفحة المنتج",
          "[Compass](https://indieingenuity.com/compass/) — صفحة المنتج",
          "[Compass Access](https://indieingenuity.com/access/) — صفحة المنتج",
          "[Compass Open](https://indieingenuity.com/open/) — صفحة المنتج",
          "[شروط الاستخدام](https://indieingenuity.com/terms-of-service/) — الترخيص والعمل دون اتصال والقيود.",
          "[سياسة الخصوصية](https://indieingenuity.com/privacy/) — معالجة بيانات الموقع والمنتجات.",
          "[FAQ](https://indieingenuity.com/faq/) — المفاتيح والتثبيت وعدد الأجهزة.",
          "[Blog](https://indieingenuity.com/blog/) — تواريخ الإطلاق.",
          "[compass-12b.gguf](https://indieingenuity.com/get/open/compass-12b.gguf) — حجم ملف النموذج الابتدائي المرتبط وتاريخه."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مقارنة مساعدي الدردشة المحليين](/ar/power-local-llm/local-llm-chat-assistants-compared) — تطبيقات الدردشة لسطح المكتب والهاتف والويب جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات محلية أخرى."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-21",
    "dateModified": "2026-12-21",
    "next_refresh_due": "2027-06-21",
    "theme": "Easiest Desktop Apps",
    "heroImage": "/images/indie-ingenuity-compass-review-hero-ko.webp",
    "title": "Indie Ingenuity Compass 리뷰: Mac·Windows 오프라인 AI",
    "seoTitle": "Indie Ingenuity Compass 리뷰: 오프라인 AI",
    "intro": "미국 텍사스의 작은 회사 Indie Ingenuity는 내 컴퓨터에서 언어 모델을 실행하는 데스크톱 앱 제품군 Compass를 판매합니다. 이 리뷰는 네 가지 앱과 가격, 공개 정보로 확인되는 범위를 정리합니다.",
    "metaDescription": "Indie Ingenuity의 Compass는 Mac·Windows PC에서 AI를 로컬로 실행합니다. Pocket은 개인용 무료, 나머지는 $19~$39입니다. 사양, 한계, 대안 정리.",
    "twitterDescription": "Compass 리뷰: Mac과 Windows용 오프라인 AI 앱, 무료 Pocket 버전 제공. 출처는 확인했으며 직접 테스트하지 않았습니다.",
    "audience": "설정 부담 없이 오프라인으로 AI 채팅을 쓰려는 Mac·Windows 사용자.",
    "readTime": "4분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "indie ingenuity compass",
    "targetKeywords": [
      "indie ingenuity compass",
      "compass pocket",
      "compass open app",
      "offline ai app mac",
      "offline ai app windows"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Compass는 Mac과 Windows용 데스크톱 앱 네 종으로, 텍스트 전용 무료 앱 Compass Pocket부터 사용자의 GGUF 모델 파일을 불러오는 Compass Open까지 있습니다.** 제조사에 따르면 설치 후에는 인터넷이 필요 없습니다. 이 리뷰는 공식 사이트와 이용 약관을 바탕으로 하며, PromptQuorum은 앱을 설치하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Compass 무료 버전이 있습니까?",
        "answer": "있습니다. Compass Pocket은 무료이고 라이선스 키도 필요 없지만, 약관상 개인의 비상업적 용도로만 쓸 수 있습니다.",
        "bullets": [
          "유료 버전은 한 번 구매하며 구독이 없습니다.",
          "제조사는 Apple Silicon Mac과 Windows PC를 안내합니다.",
          "독점 소프트웨어이며 소스 코드는 공개되지 않습니다."
        ],
        "updatedDate": "2026-12-21"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Compass 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "네 가지 앱",
        "anchor": "editions"
      },
      {
        "label": "개인정보와 오프라인 사용",
        "anchor": "privacy"
      },
      {
        "label": "한계",
        "anchor": "limits"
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
            "text": "Compass는 Indie Ingenuity의 바로 쓸 수 있는 오프라인 AI 채팅 앱 모음입니다."
          },
          {
            "type": "plain-terms",
            "text": "앱을 설치하고 입력하거나 말하면 됩니다. 모델은 서버가 아니라 내 컴퓨터에서 실행됩니다."
          }
        ],
        "items": [
          "네 버전은 주로 음성 제어와 모델 선택에서 다릅니다.",
          "Pocket으로 비용 없이 제품군을 시험할 수 있습니다.",
          "제조사는 추적과 클라우드 처리가 없다고 밝힙니다.",
          "Pocket, Compass, Access에 쓰인 모델 이름은 공개되지 않았습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Compass 받기",
        "content": [
          "**각 버전은 제조사 사이트의 제품 페이지에서 내려받거나 구매합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[indieingenuity.com](https://indieingenuity.com)"
          },
          {
            "항목": "Compass Pocket",
            "링크": "[indieingenuity.com/pocket](https://indieingenuity.com/pocket/)"
          },
          {
            "항목": "Compass",
            "링크": "[indieingenuity.com/compass](https://indieingenuity.com/compass/)"
          },
          {
            "항목": "Compass Access",
            "링크": "[indieingenuity.com/access](https://indieingenuity.com/access/)"
          },
          {
            "항목": "Compass Open",
            "링크": "[indieingenuity.com/open](https://indieingenuity.com/open/)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[indieingenuity.com/privacy](https://indieingenuity.com/privacy/)"
          },
          {
            "항목": "이용 약관",
            "링크": "[indieingenuity.com/terms-of-service](https://indieingenuity.com/terms-of-service/)"
          }
        ],
        "note": "유료 앱은 처음 실행할 때 라이선스 키를 한 번 입력합니다. 약관상 사본 하나는 한 번에 컴퓨터 한 대에서만 쓸 수 있습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "속성",
          "Compass"
        ],
        "rows": [
          {
            "속성": "버전",
            "Compass": "공개되지 않음"
          },
          {
            "속성": "최근 제품 출시",
            "Compass": "Compass Open (2026년 10월 13일)"
          },
          {
            "속성": "라이선스",
            "Compass": "독점"
          },
          {
            "속성": "플랫폼",
            "Compass": "macOS(Apple Silicon), Windows"
          },
          {
            "속성": "가격",
            "Compass": "무료(Pocket), 일회성 $19~$39"
          },
          {
            "속성": "자체 모델 실행",
            "Compass": "예"
          },
          {
            "속성": "음성 입력·출력",
            "Compass": "지원(Pocket 제외)"
          },
          {
            "속성": "소스 코드",
            "Compass": "비공개"
          }
        ]
      },
      "editions": {
        "id": "editions",
        "title": "네 가지 앱",
        "content": [
          "**버전에 따라 앱과 대화하는 방식과 모델 선택 가능 여부가 달라집니다.** 가격은 제품 페이지에 표시된 미국 달러입니다."
        ],
        "columns": [
          "버전",
          "기능",
          "권장 또는 최소 메모리",
          "가격"
        ],
        "rows": [
          {
            "버전": "Compass Pocket",
            "기능": "소형 2B 모델을 쓰는 텍스트 전용 채팅",
            "권장 또는 최소 메모리": "8/16 GB 권장",
            "가격": "무료"
          },
          {
            "버전": "Compass",
            "기능": "12B 모델을 쓰는 텍스트·음성 채팅",
            "권장 또는 최소 메모리": "16/24 GB 권장",
            "가격": "$19"
          },
          {
            "버전": "Compass Access",
            "기능": "“Hey Compass”라고 말해 시작하는 핸즈프리 사용",
            "권장 또는 최소 메모리": "16/24 GB 권장",
            "가격": "$24"
          },
          {
            "버전": "Compass Open",
            "기능": "내 GGUF 모델을 불러오고 프롬프트와 하드웨어를 설정",
            "권장 또는 최소 메모리": "최소 16 GB",
            "가격": "$39"
          }
        ],
        "note": "제조사는 Compass Open용 시작 모델 링크를 제공하며, 내려받기 용량은 약 7 GB입니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 오프라인 사용",
        "content": [
          "**제조사에 따르면 앱은 작동을 위해 인터넷에 연결하지 않으며, 입력하거나 말한 내용은 어디에도 전송되지 않습니다.** PromptQuorum은 네트워크 트래픽을 조사하지 않았습니다."
        ],
        "items": [
          "약관이 밝히는 예외는 앱의 로고나 그림을 클릭하면 브라우저에서 제조사 사이트가 열리는 것입니다.",
          "약관에 따르면 저장된 대화와 설정은 내 컴퓨터의 파일에만 남습니다.",
          "같은 조항은 최종 배포본을 게시하기 전에 제조사의 네트워크·저장 테스트로 확인해야 한다고도 적고 있습니다. 중요하다면 방화벽으로 확인하십시오.",
          "구매와 다운로드는 웹사이트를 거치며, 결제 업체와 제조사가 주문 데이터를 처리합니다."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "구매 전에 알아둘 점",
        "items": [
          "버전 번호나 변경 기록을 찾지 못해 앱이 언제 마지막으로 바뀌었는지 알기 어렵습니다.",
          "약관은 브랜드상 모델과 공급사를 밝히지 않으며 앱과 함께 설치되는 고지를 안내합니다.",
          "Compass Open은 자체 콘텐츠 필터나 안전장치를 적용하지 않습니다.",
          "약관은 답변이 틀릴 수 있으며 전문가 조언이 아니라고 밝힙니다.",
          "Linux, 모바일, Intel Mac용 버전은 안내되어 있지 않습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Compass와 대안 비교",
        "content": [
          "다음 데스크톱 앱도 모델을 로컬에서 실행하며 디렉터리에 올라 있습니다."
        ],
        "columns": [
          "앱",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "앱": "Indie Ingenuity Compass",
            "이럴 때 선택": "모델을 찾을 필요 없는 음성 지원 완성형 앱을 원할 때",
            "가격": "무료~$39"
          },
          {
            "앱": "[Jan](/ko/power-local-llm/jan-review)",
            "이럴 때 선택": "모델을 내려받아 실행하는 오픈소스 앱을 원할 때",
            "가격": "무료"
          },
          {
            "앱": "[AnythingLLM](/ko/power-local-llm/anythingllm-review)",
            "이럴 때 선택": "파일과의 채팅이 주된 용도일 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "업무에 Compass Pocket을 써도 됩니까?",
            "a": "Pocket 약관은 개인의 비상업적 사용만 허용합니다. 유료 앱의 기업 라이선스는 제조사에 문의하십시오."
          },
          {
            "q": "유료 사본을 다른 컴퓨터로 옮길 수 있습니까?",
            "a": "한 번에 한 대만 허용됩니다. 두 번째 기기에서 키가 어떻게 동작하는지는 설명되어 있지 않습니다."
          },
          {
            "q": "Compass Open에 모델이 포함됩니까?",
            "a": "내장 모델은 없습니다. 직접 내려받고 해당 모델의 라이선스를 따라야 합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Compass는 실행 환경과 모델 파일을 고르지 않고 오프라인 AI를 쓰려는 사람에게 맞으며, Pocket으로 첫 시도는 무료입니다.",
          "다만 소스가 비공개이고 2026년 가을에 출시된 신생 제품이며 버전 기록도 공개되지 않았습니다. 오픈소스가 중요하면 Jan이나 AnythingLLM을 살펴보십시오. PromptQuorum은 앱을 테스트하지 않았습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Compass Pocket](https://indieingenuity.com/pocket/) — 제품 페이지",
          "[Compass](https://indieingenuity.com/compass/) — 제품 페이지",
          "[Compass Access](https://indieingenuity.com/access/) — 제품 페이지",
          "[Compass Open](https://indieingenuity.com/open/) — 제품 페이지",
          "[이용 약관](https://indieingenuity.com/terms-of-service/) — 라이선스, 오프라인 동작, 제한.",
          "[개인정보 처리방침](https://indieingenuity.com/privacy/) — 웹사이트와 제품의 데이터 처리.",
          "[FAQ](https://indieingenuity.com/faq/) — 키, 설치, 컴퓨터 대수.",
          "[Blog](https://indieingenuity.com/blog/) — 출시일.",
          "[compass-12b.gguf](https://indieingenuity.com/get/open/compass-12b.gguf) — 링크된 시작 모델 파일의 크기와 날짜."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 채팅 어시스턴트 비교](/ko/power-local-llm/local-llm-chat-assistants-compared) — 데스크톱, 모바일, 웹 채팅 앱 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
