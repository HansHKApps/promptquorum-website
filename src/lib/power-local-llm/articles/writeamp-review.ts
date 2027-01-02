// WriteAmp Review
// Slug: writeamp-review
// Facts read 2027-01-02 from writeamp.site (/, /privacy, /terms, /pricing, /press) and the v1.19.0 GitHub release. Not hands-on tested.
// The terms call the source MIT-licensed, but no public source repository was found, so the page does not call it open source. Stale warning OFF (release 2026-12-26). HQ IN (datadab.com/terms).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "originalSource": "https://writeamp.site/",
    "nugget": {
      "angle": "Apple Intelligence mode stays free after the trial",
      "fact": "The homepage says the Apple Intelligence mode on macOS 26 and later stays free after the 30-day trial.",
      "sourceUrl": "https://writeamp.site/",
      "readDate": "2027-01-02"
    },
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeamp-review-hero-en.webp",
    "title": "WriteAmp Review: Tab Autocomplete for Mac That Runs on Your Own Computer",
    "seoTitle": "WriteAmp Review: On-Device Tab Autocomplete for Mac",
    "intro": "WriteAmp is a paid Mac autocomplete app that suggests the next words while you type and inserts them when you press Tab. This review covers price, installation, where your text is handled, permissions and the other options.",
    "metaDescription": "WriteAmp suggests your next words on a Mac and Tab accepts them. $29 once, 30-day trial, local models or Apple Intelligence, which stays free after trial.",
    "twitterDescription": "WriteAmp review: Mac autocomplete with on-device models, $29 once. Not hands-on tested.",
    "audience": "Mac users who want next-word suggestions in mail, browsers and editors without sending their text to a web service.",
    "readTime": "4 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "writeamp review",
    "targetKeywords": [
      "writeamp review",
      "writeamp",
      "mac autocomplete app",
      "local ai autocomplete mac",
      "tab autocomplete mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**WriteAmp is a Mac menu bar app that predicts your next few words and adds them when you press Tab.** The maker says suggestions are generated on the Mac. This review rests on the maker’s website and release notes; we did not test the app.",
    "quickAnswerTop": {
      "en": {
        "question": "Does WriteAmp work without a cloud service?",
        "answer": "According to the maker, yes: suggestions come from a local model or from Apple Intelligence on the Mac. The network is used for model downloads, update checks and licence checks.",
        "bullets": [
          "$29 once for up to three Macs.",
          "Needs an Apple silicon Mac with macOS 14 or later.",
          "30-day trial without a card."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "Before You Install",
        "anchor": "before-you-install"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-it-does"
      },
      {
        "label": "Data and Permissions",
        "anchor": "data-and-limits"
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
            "text": "WriteAmp is a paid autocomplete app for Apple silicon Macs; its maker says suggestions are generated on the device."
          },
          {
            "type": "plain-terms",
            "text": "You type, a grey suggestion appears, and Tab inserts it. Anything else you type ignores it."
          }
        ],
        "items": [
          "Three local model tiers, or Apple Intelligence on macOS 26 and later.",
          "The maker lists eight languages, with Arabic marked experimental.",
          "The maker says it keeps an encrypted history of typing samples that you can view, pause or wipe.",
          "Release 1.19.0 appeared on 26 December 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get WriteAmp",
        "content": [
          "**Download the disk image from the maker’s site and drag the app to Applications.** Then allow the requested permissions and pick a model tier."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://writeamp.site/)"
          },
          {
            "Item": "Release notes and download",
            "Link": "[Release notes and download](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://writeamp.site/privacy/)"
          },
          {
            "Item": "Terms and refunds",
            "Link": "[Terms and refunds](https://writeamp.site/terms/)"
          }
        ],
        "note": "Payment is handled by Lemon Squeezy. The terms offer a full refund within 30 days of purchase."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install",
        "items": [
          "**Paid after the trial:** the app is fully usable for 30 days plus a 7-day grace period. After that, local-model suggestions pause until you buy a key; Apple Intelligence mode stays free on macOS 26 and later.",
          "**Broad access:** an app that completes text in other apps needs the Accessibility permission and related input access, so read each prompt.",
          "**Screen context is on by default:** WriteAmp can read a short piece of on-screen text as context. Turn it off in Settings if you do not want that.",
          "**Source code:** the terms describe the source as MIT-licensed. We found no public source repository, so we do not list WriteAmp as open source."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "WriteAmp"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "WriteAmp": "1.19.0"
          },
          {
            "Attribute": "Last updated",
            "WriteAmp": "26 December 2026 (release)"
          },
          {
            "Attribute": "Licence",
            "WriteAmp": "Paid licence key"
          },
          {
            "Attribute": "Platforms",
            "WriteAmp": "macOS 14 or later, Apple silicon"
          },
          {
            "Attribute": "AI models",
            "WriteAmp": "Local tiers mini, midi, max; Apple Intelligence"
          },
          {
            "Attribute": "Price",
            "WriteAmp": "$29 once, up to three Macs"
          },
          {
            "Attribute": "Interface",
            "WriteAmp": "Menu bar app"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "What WriteAmp Does",
        "content": [
          "**Suggestions appear at the cursor in apps such as Mail, Notes, Safari, Chrome, VS Code and Xcode.** In native apps they show as light grey text, in web fields as a small blue capsule.",
          "The local tiers trade speed against phrasing quality; the maker says the largest one also handles the non-English languages. Custom GGUF model import is listed in the 1.19.0 release notes.",
          "The maker also describes typo hints, a pause shortcut and per-app switches for learning."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Data and Permissions",
        "content": [
          "**According to the privacy policy, your writing is never uploaded and data is handled as listed below.** PromptQuorum did not inspect the network traffic."
        ],
        "items": [
          "Typing samples are stored in an encrypted database on the Mac, with the key in the Keychain.",
          "Recently copied text may be used as context for up to 60 seconds and is held in memory only.",
          "Update checks report the app version, macOS version and locale; the licence key is checked at activation and again from time to time.",
          "The developer is DataDab LLP in Bengaluru, India."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "WriteAmp vs. Alternatives",
        "content": [
          "These Mac tools cover similar writing jobs."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "WriteAmp",
            "Pick it when": "You want a paid autocomplete app with a choice of local tiers",
            "Price": "$29 once"
          },
          {
            "Tool": "[Cotabby](/power-local-llm/cotabby-review)",
            "Pick it when": "You want free, open-source autocomplete",
            "Price": "Free"
          },
          {
            "Tool": "[Pretype](/power-local-llm/pretype-review)",
            "Pick it when": "You want free autocomplete and run macOS 26",
            "Price": "Free"
          },
          {
            "Tool": "[Kerlig](/power-local-llm/kerlig-review)",
            "Pick it when": "You want to rewrite selected text with a hotkey",
            "Price": "Paid, one-time"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is WriteAmp a subscription?",
            "a": "No. The maker sells a one-time licence for version 1.x updates."
          },
          {
            "q": "Which languages are supported?",
            "a": "English, Spanish, French, German, Brazilian Portuguese, Japanese, Korean and Hindi. The maker marks Arabic experimental and Simplified Chinese as coming soon."
          },
          {
            "q": "Can I stop it learning from my typing?",
            "a": "Yes. The maker says learning can be turned off, limited per app or wiped, and suggestions keep working."
          },
          {
            "q": "Does it run on an Intel Mac?",
            "a": "No. The terms require Apple silicon."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "WriteAmp suits Mac users who want Tab completion in many apps and prefer to pay once.",
          "Try the trial first and check the permissions and the screen context setting. If free and open source matter more, start with one of the alternatives above."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[WriteAmp website](https://writeamp.site/) — features and languages",
          "[WriteAmp: privacy policy](https://writeamp.site/privacy/) — data and network use",
          "[WriteAmp: terms](https://writeamp.site/terms/) — price, trial, refunds",
          "[WriteAmp 1.19.0 release](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0) — version and date",
          "[DataDab LLP](https://datadab.com/terms/) — Bengaluru, India"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Best Local AI Writing Apps for Mac](/power-local-llm/best-local-ai-writing-apps-for-mac) — Mac picks by job",
          "[Best Local AI Writing Apps](/power-local-llm/best-local-ai-writing-apps) — all platforms",
          "[Local AI App Directory](/directory) — more local AI tools"
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeamp-review-hero-de.webp",
    "title": "WriteAmp Test: Tab-Autovervollständigung für den Mac auf dem eigenen Rechner",
    "seoTitle": "WriteAmp Test: Tab-Autovervollständigung für den Mac",
    "intro": "WriteAmp ist eine kostenpflichtige Mac-App, die beim Tippen die nächsten Wörter vorschlägt und sie mit der Tab-Taste einfügt. Dieser Beitrag behandelt Preis, Installation, Datenverarbeitung, Berechtigungen und Alternativen.",
    "metaDescription": "WriteAmp schlägt am Mac die nächsten Wörter vor, Tab übernimmt sie. Einmalig 29 USD, 30 Tage Test, lokale Modelle oder dauerhaft freie Apple Intelligence.",
    "twitterDescription": "WriteAmp im Überblick: Mac-Autovervollständigung mit lokalen Modellen, einmalig 29 USD. Ohne Praxistest.",
    "audience": "Für Mac-Nutzer, die Wortvorschläge in Mail, Browser und Editoren möchten, ohne ihren Text an einen Webdienst zu schicken.",
    "readTime": "4 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "writeamp test",
    "targetKeywords": [
      "writeamp test",
      "writeamp",
      "mac autovervollständigung app",
      "lokale ki autovervollständigung mac",
      "tab vervollständigung mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**WriteAmp ist eine Menüleisten-App für den Mac, die die nächsten Wörter vorhersagt und sie beim Drücken von Tab einfügt.** Laut Hersteller entstehen die Vorschläge auf dem Mac. Grundlage sind Website und Versionshinweise; getestet haben wir die App nicht.",
    "quickAnswerTop": {
      "de": {
        "question": "Funktioniert WriteAmp ohne Cloud-Dienst?",
        "answer": "Laut Hersteller ja: Die Vorschläge kommen von einem lokalen Modell oder von Apple Intelligence auf dem Mac. Das Netz wird für Modell-Downloads, Update- und Lizenzprüfungen genutzt.",
        "bullets": [
          "Einmalig 29 USD für bis zu drei Macs.",
          "Benötigt einen Mac mit Apple-Chip und macOS 14 oder neuer.",
          "30 Tage Testzeit ohne Kreditkarte."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Vor der Installation",
        "anchor": "before-you-install"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was die App macht",
        "anchor": "what-it-does"
      },
      {
        "label": "Daten und Berechtigungen",
        "anchor": "data-and-limits"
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
            "text": "WriteAmp ist eine kostenpflichtige Autovervollständigung für Macs mit Apple-Chip, die laut Hersteller auf dem Gerät arbeitet."
          },
          {
            "type": "plain-terms",
            "text": "Sie tippen, ein grauer Vorschlag erscheint, und Tab fügt ihn ein. Wenn Sie weitertippen, verschwindet er."
          }
        ],
        "items": [
          "Drei lokale Modellstufen oder Apple Intelligence ab macOS 26.",
          "Der Hersteller nennt acht Sprachen, Arabisch ist als experimentell markiert.",
          "Laut Hersteller führt die App einen verschlüsselten Verlauf Ihrer Schreibproben, den Sie ansehen, pausieren oder löschen können.",
          "Version 1.19.0 erschien am 26. Dezember 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "WriteAmp herunterladen",
        "content": [
          "**Laden Sie das Disk-Image von der Herstellerseite und ziehen Sie die App in den Ordner „Programme“.** Erteilen Sie dann die angefragten Berechtigungen und wählen Sie eine Modellstufe."
        ],
        "columns": [
          "Angabe",
          "Link"
        ],
        "rows": [
          {
            "Angabe": "Website",
            "Link": "[Website](https://writeamp.site/)"
          },
          {
            "Angabe": "Versionshinweise und Download",
            "Link": "[Versionshinweise und Download](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0)"
          },
          {
            "Angabe": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://writeamp.site/privacy/)"
          },
          {
            "Angabe": "Bedingungen und Erstattung",
            "Link": "[Bedingungen und Erstattung](https://writeamp.site/terms/)"
          }
        ],
        "note": "Die Zahlung läuft über Lemon Squeezy. Die Bedingungen sagen eine volle Erstattung innerhalb von 30 Tagen nach dem Kauf zu."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Vor der Installation",
        "items": [
          "**Nach der Testzeit kostenpflichtig:** Die App ist 30 Tage plus 7 Tage Kulanzfrist voll nutzbar. Danach pausieren die Vorschläge der lokalen Modelle bis zum Kauf; der Apple-Intelligence-Modus bleibt ab macOS 26 kostenlos.",
          "**Weitreichender Zugriff:** Eine App, die in anderen Apps Text vervollständigt, braucht die Bedienungshilfen-Berechtigung und entsprechenden Eingabezugriff. Lesen Sie jede Abfrage.",
          "**Bildschirmkontext ist ab Werk aktiv:** WriteAmp kann ein kurzes Textstück vom Bildschirm als Kontext lesen. In den Einstellungen lässt sich das abschalten.",
          "**Quellcode:** Die Bedingungen nennen den Quellcode MIT-lizenziert. Ein öffentliches Repository haben wir nicht gefunden, daher führen wir WriteAmp nicht als Open Source."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "WriteAmp"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "WriteAmp": "1.19.0"
          },
          {
            "Merkmal": "Letztes Update",
            "WriteAmp": "26. Dezember 2026 (Release)"
          },
          {
            "Merkmal": "Lizenz",
            "WriteAmp": "Kostenpflichtiger Lizenzschlüssel"
          },
          {
            "Merkmal": "Plattformen",
            "WriteAmp": "macOS 14 oder neuer, Apple-Chip"
          },
          {
            "Merkmal": "KI-Modelle",
            "WriteAmp": "Lokale Stufen mini, midi, max; Apple Intelligence"
          },
          {
            "Merkmal": "Preis",
            "WriteAmp": "Einmalig 29 USD, bis zu drei Macs"
          },
          {
            "Merkmal": "Oberfläche",
            "WriteAmp": "Menüleisten-App"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Was WriteAmp macht",
        "content": [
          "**Vorschläge erscheinen an der Schreibmarke in Apps wie Mail, Notizen, Safari, Chrome, VS Code und Xcode.** In nativen Apps als hellgrauer Text, in Web-Feldern als kleine blaue Kapsel.",
          "Die lokalen Stufen wägen Tempo gegen Formulierungsqualität ab; laut Hersteller übernimmt die größte auch die nicht englischen Sprachen. Die Versionshinweise zu 1.19.0 nennen den Import eigener GGUF-Modelle.",
          "Außerdem beschreibt der Hersteller Tippfehler-Hinweise, ein Tastenkürzel zum Pausieren und Lern-Schalter pro App."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Daten und Berechtigungen",
        "content": [
          "**Laut Datenschutzerklärung wird Ihr Text nie hochgeladen, und die Daten werden wie folgt verarbeitet.** PromptQuorum hat den Netzwerkverkehr nicht geprüft."
        ],
        "items": [
          "Schreibproben liegen in einer verschlüsselten Datenbank auf dem Mac, der Schlüssel im Schlüsselbund.",
          "Kürzlich kopierter Text kann bis zu 60 Sekunden als Kontext dienen und bleibt nur im Arbeitsspeicher.",
          "Update-Prüfungen melden App-Version, macOS-Version und Sprache; der Lizenzschlüssel wird bei der Aktivierung und danach regelmäßig geprüft.",
          "Entwickler ist DataDab LLP in Bengaluru, Indien."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "WriteAmp im Vergleich zu Alternativen",
        "content": [
          "Diese Mac-Werkzeuge erledigen ähnliche Schreibaufgaben."
        ],
        "columns": [
          "Werkzeug",
          "Passt, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "WriteAmp",
            "Passt, wenn": "Sie eine kostenpflichtige Autovervollständigung mit wählbaren lokalen Stufen möchten",
            "Preis": "Einmalig 29 USD"
          },
          {
            "Werkzeug": "[Cotabby](/de/power-local-llm/cotabby-review)",
            "Passt, wenn": "Sie eine kostenlose Open-Source-Autovervollständigung möchten",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Pretype](/de/power-local-llm/pretype-review)",
            "Passt, wenn": "Sie kostenlose Vorschläge möchten und macOS 26 nutzen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Kerlig](/de/power-local-llm/kerlig-review)",
            "Passt, wenn": "Sie markierten Text per Tastenkürzel umschreiben wollen",
            "Preis": "Kostenpflichtig, einmalig"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist WriteAmp ein Abonnement?",
            "a": "Nein. Verkauft wird eine Einmal-Lizenz für Updates der Version 1.x."
          },
          {
            "q": "Welche Sprachen werden unterstützt?",
            "a": "Englisch, Spanisch, Französisch, Deutsch, brasilianisches Portugiesisch, Japanisch, Koreanisch und Hindi. Arabisch gilt als experimentell, vereinfachtes Chinesisch soll folgen."
          },
          {
            "q": "Kann ich das Lernen abschalten?",
            "a": "Ja. Laut Hersteller lässt es sich abschalten, je App begrenzen oder löschen, und die Vorschläge funktionieren weiter."
          },
          {
            "q": "Läuft die App auf Intel-Macs?",
            "a": "Nein. Die Bedingungen verlangen einen Apple-Chip."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "WriteAmp passt zu Mac-Nutzern, die Tab-Vervollständigung in vielen Apps wollen und lieber einmal zahlen.",
          "Nutzen Sie zuerst die Testzeit und prüfen Sie Berechtigungen und Bildschirmkontext. Wenn kostenlos und quelloffen wichtiger sind, beginnen Sie mit einer der Alternativen oben."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[WriteAmp Website](https://writeamp.site/) — Funktionen und Sprachen",
          "[WriteAmp: Datenschutz](https://writeamp.site/privacy/) — Daten und Netzwerknutzung",
          "[WriteAmp: Bedingungen](https://writeamp.site/terms/) — Preis, Test, Erstattung",
          "[WriteAmp 1.19.0 Release](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0) — Version und Datum",
          "[DataDab LLP](https://datadab.com/terms/) — Bengaluru, India"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Beste lokale KI-Schreib-Apps für den Mac](/de/power-local-llm/best-local-ai-writing-apps-for-mac) — Mac-Empfehlungen nach Aufgabe",
          "[Beste lokale KI-Schreib-Apps](/de/power-local-llm/best-local-ai-writing-apps) — alle Plattformen",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge"
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeamp-review-hero-es.webp",
    "title": "Reseña de WriteAmp: autocompletado con Tab para Mac en tu propio equipo",
    "seoTitle": "WriteAmp: autocompletado con Tab para Mac sin nube",
    "intro": "WriteAmp es una app de pago para Mac que sugiere las siguientes palabras mientras escribes y las inserta al pulsar Tab. Esta reseña cubre precio, instalación, tratamiento del texto, permisos y alternativas.",
    "metaDescription": "WriteAmp sugiere tus próximas palabras en Mac y Tab las acepta. Pago único de 29 USD, prueba de 30 días, modelos locales o Apple Intelligence gratis.",
    "twitterDescription": "Reseña de WriteAmp: autocompletado para Mac con modelos en el equipo, 29 USD una vez. Sin pruebas propias.",
    "audience": "Usuarios de Mac que quieren sugerencias de texto en el correo, el navegador y los editores sin enviar lo que escriben a un servicio web.",
    "readTime": "4 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "writeamp reseña",
    "targetKeywords": [
      "writeamp reseña",
      "writeamp",
      "autocompletado para mac",
      "autocompletado ia local mac",
      "completar texto con tab mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**WriteAmp es una app de la barra de menús de Mac que predice tus siguientes palabras y las añade cuando pulsas Tab.** Según el desarrollador, las sugerencias se generan en el Mac. Esta reseña se basa en su web y notas de versión; no hemos probado la app.",
    "quickAnswerTop": {
      "es": {
        "question": "¿WriteAmp funciona sin un servicio en la nube?",
        "answer": "Según el desarrollador, sí: las sugerencias salen de un modelo local o de Apple Intelligence en el Mac. La red se usa para descargar modelos y comprobar actualizaciones y licencia.",
        "bullets": [
          "29 USD una sola vez para hasta tres Mac.",
          "Requiere un Mac con chip de Apple y macOS 14 o posterior.",
          "Prueba de 30 días sin tarjeta."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descarga",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-it-does"
      },
      {
        "label": "Datos y permisos",
        "anchor": "data-and-limits"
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
            "text": "WriteAmp es un autocompletado de pago para Mac con chip de Apple que, según el desarrollador, funciona en el propio equipo."
          },
          {
            "type": "plain-terms",
            "text": "Escribes, aparece una sugerencia gris y Tab la inserta. Si sigues escribiendo, desaparece."
          }
        ],
        "items": [
          "Tres niveles de modelos locales, o Apple Intelligence desde macOS 26.",
          "El desarrollador enumera ocho idiomas; el árabe figura como experimental.",
          "Según el desarrollador, guarda un historial cifrado de muestras de escritura que puedes ver, pausar o borrar.",
          "La versión 1.19.0 salió el 26 de diciembre de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar WriteAmp",
        "content": [
          "**Descarga la imagen de disco desde la web del desarrollador y arrastra la app a Aplicaciones.** Después concede los permisos solicitados y elige un nivel de modelo."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://writeamp.site/)"
          },
          {
            "Elemento": "Notas de versión y descarga",
            "Enlace": "[Notas de versión y descarga](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://writeamp.site/privacy/)"
          },
          {
            "Elemento": "Condiciones y reembolsos",
            "Enlace": "[Condiciones y reembolsos](https://writeamp.site/terms/)"
          }
        ],
        "note": "El pago lo gestiona Lemon Squeezy. Las condiciones ofrecen el reembolso completo dentro de los 30 días siguientes a la compra."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**De pago tras la prueba:** la app se puede usar completa durante 30 días más 7 de margen. Después se pausan las sugerencias de los modelos locales hasta comprar la clave; el modo Apple Intelligence sigue gratis desde macOS 26.",
          "**Acceso amplio:** una app que completa texto en otras apps necesita el permiso de Accesibilidad y acceso a la entrada, así que lee cada aviso.",
          "**El contexto de pantalla viene activado:** WriteAmp puede leer un fragmento corto de texto en pantalla como contexto. Puedes desactivarlo en Ajustes.",
          "**Código fuente:** las condiciones describen el código como licenciado bajo MIT. No encontramos un repositorio público, así que no lo catalogamos como código abierto."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "WriteAmp"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "WriteAmp": "1.19.0"
          },
          {
            "Atributo": "Última actualización",
            "WriteAmp": "26 de diciembre de 2026 (versión)"
          },
          {
            "Atributo": "Licencia",
            "WriteAmp": "Clave de licencia de pago"
          },
          {
            "Atributo": "Plataformas",
            "WriteAmp": "macOS 14 o posterior, chip de Apple"
          },
          {
            "Atributo": "Modelos de IA",
            "WriteAmp": "Niveles locales mini, midi, max; Apple Intelligence"
          },
          {
            "Atributo": "Precio",
            "WriteAmp": "29 USD una vez, hasta tres Mac"
          },
          {
            "Atributo": "Interfaz",
            "WriteAmp": "App de barra de menús"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Qué hace WriteAmp",
        "content": [
          "**Las sugerencias aparecen junto al cursor en apps como Mail, Notas, Safari, Chrome, VS Code y Xcode.** En apps nativas se ven como texto gris claro; en campos web, como una pequeña cápsula azul.",
          "Los niveles locales equilibran velocidad y calidad de redacción; según el desarrollador, el mayor también cubre los idiomas distintos del inglés. Las notas de la 1.19.0 mencionan la importación de modelos GGUF propios.",
          "El desarrollador describe además avisos de erratas, un atajo de pausa y controles de aprendizaje por app."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Datos y permisos",
        "content": [
          "**Según la política de privacidad, tu texto nunca se sube y los datos se tratan así.** PromptQuorum no ha inspeccionado el tráfico de red."
        ],
        "items": [
          "Las muestras de escritura se guardan en una base de datos cifrada en el Mac, con la clave en el Llavero.",
          "El texto copiado hace poco puede usarse como contexto hasta 60 segundos y solo se mantiene en memoria.",
          "La búsqueda de actualizaciones informa de la versión de la app, la de macOS y la región; la licencia se verifica al activar y periódicamente.",
          "El desarrollador es DataDab LLP, en Bengaluru (India)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "WriteAmp frente a las alternativas",
        "content": [
          "Estas herramientas para Mac cubren tareas de escritura parecidas."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "WriteAmp",
            "Elígela si": "Quieres un autocompletado de pago con varios niveles locales",
            "Precio": "29 USD una vez"
          },
          {
            "Herramienta": "[Cotabby](/es/power-local-llm/cotabby-review)",
            "Elígela si": "Quieres autocompletado gratuito y de código abierto",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Pretype](/es/power-local-llm/pretype-review)",
            "Elígela si": "Quieres autocompletado gratuito y usas macOS 26",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Kerlig](/es/power-local-llm/kerlig-review)",
            "Elígela si": "Quieres reescribir texto seleccionado con un atajo",
            "Precio": "De pago, una vez"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿WriteAmp es una suscripción?",
            "a": "No. Se vende una licencia de pago único para las actualizaciones de la versión 1.x."
          },
          {
            "q": "¿Qué idiomas admite?",
            "a": "Inglés, español, francés, alemán, portugués de Brasil, japonés, coreano e hindi. El árabe figura como experimental y el chino simplificado como próximamente."
          },
          {
            "q": "¿Puedo impedir que aprenda de lo que escribo?",
            "a": "Sí. Según el desarrollador, el aprendizaje se puede desactivar, limitar por app o borrar, y las sugerencias siguen funcionando."
          },
          {
            "q": "¿Funciona en un Mac con Intel?",
            "a": "No. Las condiciones exigen chip de Apple."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "WriteAmp encaja con usuarios de Mac que quieren completar con Tab en muchas apps y prefieren pagar una sola vez.",
          "Usa primero la prueba y revisa los permisos y el contexto de pantalla. Si pesan más lo gratuito y el código abierto, empieza por una de las alternativas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[WriteAmp web](https://writeamp.site/) — funciones e idiomas",
          "[WriteAmp: privacidad](https://writeamp.site/privacy/) — datos y uso de red",
          "[WriteAmp: condiciones](https://writeamp.site/terms/) — precio, prueba y reembolsos",
          "[WriteAmp 1.19.0 versión](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0) — número y fecha",
          "[DataDab LLP](https://datadab.com/terms/) — Bengaluru, India"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Las mejores apps de escritura con IA local para Mac](/es/power-local-llm/best-local-ai-writing-apps-for-mac) — opciones para Mac según la tarea",
          "[Las mejores apps de escritura con IA local](/es/power-local-llm/best-local-ai-writing-apps) — todas las plataformas",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local"
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeamp-review-hero-fr.webp",
    "title": "WriteAmp : la saisie prédictive avec Tab sur Mac, sur votre propre machine",
    "seoTitle": "WriteAmp : saisie prédictive avec Tab sur Mac en local",
    "intro": "WriteAmp est une application Mac payante qui propose les mots suivants pendant la frappe et les insère avec la touche Tab. Cet article couvre le prix, l’installation, le traitement du texte, les autorisations et les alternatives.",
    "metaDescription": "WriteAmp propose vos prochains mots sur Mac et Tab les valide. 29 USD une fois, essai de 30 jours, modèles locaux ou Apple Intelligence gratuite ensuite.",
    "twitterDescription": "WriteAmp : saisie prédictive sur Mac avec modèles locaux, 29 USD une fois. Non testé par nos soins.",
    "audience": "Les utilisateurs de Mac qui veulent des suggestions dans le courrier, le navigateur et les éditeurs sans envoyer leur texte à un service web.",
    "readTime": "4 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "writeamp avis",
    "targetKeywords": [
      "writeamp avis",
      "writeamp",
      "saisie prédictive mac",
      "autocomplétion ia locale mac",
      "compléter avec tab mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**WriteAmp est une application de la barre des menus qui prédit vos prochains mots et les ajoute quand vous appuyez sur Tab.** Selon l’éditeur, les suggestions sont produites sur le Mac. Cet article repose sur son site et ses notes de version ; nous n’avons pas testé l’application.",
    "quickAnswerTop": {
      "fr": {
        "question": "WriteAmp fonctionne-t-il sans service cloud ?",
        "answer": "Selon l’éditeur, oui : les suggestions viennent d’un modèle local ou d’Apple Intelligence sur le Mac. Le réseau sert au téléchargement des modèles et aux vérifications de mise à jour et de licence.",
        "bullets": [
          "29 USD une seule fois pour trois Mac au maximum.",
          "Nécessite un Mac à puce Apple sous macOS 14 ou plus récent.",
          "Essai de 30 jours sans carte bancaire."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Téléchargement",
        "anchor": "get-it"
      },
      {
        "label": "Avant d’installer",
        "anchor": "before-you-install"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait l’application",
        "anchor": "what-it-does"
      },
      {
        "label": "Données et autorisations",
        "anchor": "data-and-limits"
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
            "text": "WriteAmp est une saisie prédictive payante pour Mac à puce Apple qui, selon l’éditeur, fonctionne sur la machine."
          },
          {
            "type": "plain-terms",
            "text": "Vous tapez, une suggestion grise apparaît et Tab l’insère. Si vous continuez à taper, elle disparaît."
          }
        ],
        "items": [
          "Trois niveaux de modèles locaux, ou Apple Intelligence à partir de macOS 26.",
          "L’éditeur cite huit langues ; l’arabe est indiqué comme expérimental.",
          "Selon l’éditeur, l’application conserve un historique chiffré d’échantillons de frappe, consultable, suspendable et effaçable.",
          "La version 1.19.0 est parue le 26 décembre 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger WriteAmp",
        "content": [
          "**Téléchargez l’image disque sur le site de l’éditeur et glissez l’application dans Applications.** Accordez ensuite les autorisations demandées et choisissez un niveau de modèle."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site officiel",
            "Lien": "[Site officiel](https://writeamp.site/)"
          },
          {
            "Élément": "Notes de version et téléchargement",
            "Lien": "[Notes de version et téléchargement](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://writeamp.site/privacy/)"
          },
          {
            "Élément": "Conditions et remboursement",
            "Lien": "[Conditions et remboursement](https://writeamp.site/terms/)"
          }
        ],
        "note": "Le paiement passe par Lemon Squeezy. Les conditions prévoient un remboursement intégral dans les 30 jours suivant l’achat."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer",
        "items": [
          "**Payant après l’essai :** l’application est complète pendant 30 jours, plus 7 jours de délai. Ensuite, les suggestions des modèles locaux s’arrêtent jusqu’à l’achat ; le mode Apple Intelligence reste gratuit à partir de macOS 26.",
          "**Accès étendu :** une application qui complète le texte ailleurs a besoin de l’autorisation d’accessibilité et d’un accès à la saisie ; lisez chaque demande.",
          "**Le contexte d’écran est activé par défaut :** WriteAmp peut lire un court extrait de texte affiché comme contexte. Vous pouvez le désactiver dans les réglages.",
          "**Code source :** les conditions présentent le code comme sous licence MIT. Nous n’avons trouvé aucun dépôt public, nous ne le classons donc pas en open source."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Caractéristique",
          "WriteAmp"
        ],
        "rows": [
          {
            "Caractéristique": "Version",
            "WriteAmp": "1.19.0"
          },
          {
            "Caractéristique": "Dernière mise à jour",
            "WriteAmp": "26 décembre 2026 (version)"
          },
          {
            "Caractéristique": "Licence",
            "WriteAmp": "Clé de licence payante"
          },
          {
            "Caractéristique": "Plateformes",
            "WriteAmp": "macOS 14 ou plus récent, puce Apple"
          },
          {
            "Caractéristique": "Modèles d’IA",
            "WriteAmp": "Niveaux locaux mini, midi, max ; Apple Intelligence"
          },
          {
            "Caractéristique": "Prix",
            "WriteAmp": "29 USD une fois, trois Mac au plus"
          },
          {
            "Caractéristique": "Interface",
            "WriteAmp": "Application de la barre des menus"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "Ce que fait WriteAmp",
        "content": [
          "**Les suggestions apparaissent au curseur dans des applications comme Mail, Notes, Safari, Chrome, VS Code et Xcode.** En gris clair dans les applications natives, dans une petite capsule bleue dans les champs web.",
          "Les niveaux locaux arbitrent entre vitesse et qualité de formulation ; selon l’éditeur, le plus grand gère aussi les langues autres que l’anglais. Les notes de la 1.19.0 mentionnent l’import de modèles GGUF personnalisés.",
          "L’éditeur décrit aussi des signalements de fautes de frappe, un raccourci de pause et un réglage d’apprentissage par application."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Données et autorisations",
        "content": [
          "**Selon la politique de confidentialité, vos écrits ne sont jamais envoyés et les données sont traitées comme suit.** PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "Les échantillons sont stockés dans une base chiffrée sur le Mac, la clé restant dans le trousseau.",
          "Un texte copié récemment peut servir de contexte pendant 60 secondes au plus et reste en mémoire vive.",
          "La recherche de mises à jour transmet la version de l’application, celle de macOS et la langue ; la clé de licence est vérifiée à l’activation puis périodiquement.",
          "L’éditeur est DataDab LLP, à Bengaluru (Inde)."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "WriteAmp face aux alternatives",
        "content": [
          "Ces outils Mac couvrent des besoins d’écriture proches."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "WriteAmp",
            "À choisir si": "Vous voulez une saisie prédictive payante avec plusieurs niveaux locaux",
            "Prix": "29 USD une fois"
          },
          {
            "Outil": "[Cotabby](/fr/power-local-llm/cotabby-review)",
            "À choisir si": "Vous voulez une saisie prédictive gratuite et open source",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Pretype](/fr/power-local-llm/pretype-review)",
            "À choisir si": "Vous voulez des suggestions gratuites et utilisez macOS 26",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Kerlig](/fr/power-local-llm/kerlig-review)",
            "À choisir si": "Vous voulez réécrire un texte sélectionné avec un raccourci",
            "Prix": "Payant, achat unique"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "WriteAmp est-il un abonnement ?",
            "a": "Non. L’éditeur vend une licence à paiement unique couvrant les mises à jour de la version 1.x."
          },
          {
            "q": "Quelles langues sont prises en charge ?",
            "a": "Anglais, espagnol, français, allemand, portugais du Brésil, japonais, coréen et hindi. L’arabe est expérimental et le chinois simplifié annoncé."
          },
          {
            "q": "Puis-je empêcher l’apprentissage de ma frappe ?",
            "a": "Oui. Selon l’éditeur, il peut être désactivé, limité par application ou effacé, et les suggestions continuent."
          },
          {
            "q": "L’application tourne-t-elle sur un Mac Intel ?",
            "a": "Non. Les conditions exigent une puce Apple."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "WriteAmp convient aux utilisateurs de Mac qui veulent compléter avec Tab dans de nombreuses applications et préfèrent payer une fois.",
          "Commencez par l’essai et vérifiez les autorisations et le contexte d’écran. Si la gratuité et l’open source comptent davantage, partez d’une des alternatives ci-dessus."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[WriteAmp site](https://writeamp.site/) — fonctions et langues",
          "[WriteAmp: confidentialité](https://writeamp.site/privacy/) — données et usage du réseau",
          "[WriteAmp: conditions](https://writeamp.site/terms/) — prix, essai, remboursement",
          "[WriteAmp 1.19.0 version](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0) — numéro et date",
          "[DataDab LLP](https://datadab.com/terms/) — Bengaluru, India"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Les meilleures applis d’écriture avec IA locale pour Mac](/fr/power-local-llm/best-local-ai-writing-apps-for-mac) — choix Mac selon la tâche",
          "[Les meilleures applis d’écriture avec IA locale](/fr/power-local-llm/best-local-ai-writing-apps) — toutes les plateformes",
          "[Annuaire des applis d’IA locale](/fr/directory) — d’autres outils d’IA locale"
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeamp-review-hero-ja.webp",
    "title": "WriteAmpレビュー：Macで動くTabキー入力補完アプリ",
    "seoTitle": "WriteAmpレビュー：Macで動くTabキー入力補完",
    "intro": "WriteAmpは、入力中に次の言葉を提案し、Tabキーで挿入する有料のMacアプリです。価格、インストール、文章の扱い、必要な権限、ほかの選択肢を紹介します。",
    "metaDescription": "WriteAmpはMacで次の言葉を提案し、Tabキーで確定する入力補完アプリ。買い切り29米ドル、30日間の試用あり。ローカルモデルかApple Intelligenceを選べます。",
    "twitterDescription": "WriteAmpレビュー：端末内モデルで動くMacの入力補完、買い切り29米ドル。実機テストはしていません。",
    "audience": "文章をWebサービスに送らずに、メール、ブラウザ、エディタで入力候補を使いたいMacユーザー向け。",
    "readTime": "約4分で読めます",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "writeamp レビュー",
    "targetKeywords": [
      "writeamp レビュー",
      "writeamp",
      "mac 入力補完アプリ",
      "ローカルai 入力補完 mac",
      "tab補完 mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**WriteAmpは、次に入力する言葉を予測し、Tabキーで追加するMacのメニューバーアプリです。** 開発元によると候補はMac内で生成されます。公式サイトとリリースノートに基づく記事で、アプリは試用していません。",
    "quickAnswerTop": {
      "ja": {
        "question": "WriteAmpはクラウドなしで使えますか？",
        "answer": "開発元によれば使えます。候補はローカルモデルまたはMac上のApple Intelligenceが作ります。ネットワークはモデルの取得、更新確認、ライセンス確認に使われます。",
        "bullets": [
          "買い切り29米ドルで最大3台のMacに対応。",
          "Appleシリコン搭載MacとmacOS 14以降が必要。",
          "カード登録なしで30日間試せます。"
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "結論",
        "anchor": "quick-answer"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "インストール前に",
        "anchor": "before-you-install"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-it-does"
      },
      {
        "label": "データと権限",
        "anchor": "data-and-limits"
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
        "id": "key-takeaways",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "WriteAmpは、Appleシリコン搭載Mac向けの有料入力補完アプリで、開発元によると端末内で動作します。"
          },
          {
            "type": "plain-terms",
            "text": "入力すると灰色の候補が現れ、Tabキーで確定します。そのまま打ち続ければ消えます。"
          }
        ],
        "items": [
          "3段階のローカルモデル、またはmacOS 26以降のApple Intelligenceを選べます。",
          "開発元は8言語を挙げ、アラビア語は実験的としています。",
          "開発元によると、入力サンプルの暗号化された履歴を保持し、確認、一時停止、消去ができます。",
          "バージョン1.19.0は2026年12月26日に公開されました。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "WriteAmpの入手",
        "content": [
          "**開発元サイトからディスクイメージを取得し、アプリを「アプリケーション」へ移します。** 続いて求められる権限を許可し、モデルの段階を選びます。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://writeamp.site/)"
          },
          {
            "項目": "リリースノートとダウンロード",
            "リンク": "[リリースノートとダウンロード](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://writeamp.site/privacy/)"
          },
          {
            "項目": "利用規約と返金",
            "リンク": "[利用規約と返金](https://writeamp.site/terms/)"
          }
        ],
        "note": "決済はLemon Squeezyが扱います。利用規約では購入後30日以内の全額返金が案内されています。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "インストール前に",
        "items": [
          "**試用後は有料：** 30日間と7日間の猶予期間はすべての機能を使えます。その後、ローカルモデルの候補は購入まで停止し、Apple IntelligenceモードはmacOS 26以降で無料のまま使えます。",
          "**広い権限：** 他のアプリで文章を補完するため、アクセシビリティと入力に関する許可が必要です。表示される内容を確認してください。",
          "**画面の文脈は初期状態でオン：** 画面上の短い文章を文脈として読み取ることがあります。不要なら設定でオフにできます。",
          "**ソースコード：** 規約ではMITライセンスとされていますが、公開リポジトリは確認できなかったため、オープンソースとは扱いません。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "WriteAmp"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "WriteAmp": "1.19.0"
          },
          {
            "項目": "最終更新",
            "WriteAmp": "2026年12月26日（リリース）"
          },
          {
            "項目": "ライセンス",
            "WriteAmp": "有料ライセンスキー"
          },
          {
            "項目": "対応環境",
            "WriteAmp": "macOS 14以降、Appleシリコン"
          },
          {
            "項目": "AIモデル",
            "WriteAmp": "ローカルのmini・midi・max、Apple Intelligence"
          },
          {
            "項目": "価格",
            "WriteAmp": "買い切り29米ドル（最大3台）"
          },
          {
            "項目": "形式",
            "WriteAmp": "メニューバーアプリ"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "WriteAmpでできること",
        "content": [
          "**メール、メモ、Safari、Chrome、VS Code、Xcodeなどで、カーソル位置に候補が表示されます。** ネイティブアプリでは薄い灰色の文字、Webの入力欄では小さな青い枠で示されます。",
          "ローカルの各段階は速度と表現の質のバランスが異なり、開発元によると最大の段階が日本語など英語以外の言語も担当します。1.19.0のリリースノートには独自のGGUFモデルの読み込みも記載されています。",
          "開発元は、誤字の指摘、一時停止のショートカット、アプリごとの学習設定も説明しています。"
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "データと権限",
        "content": [
          "**プライバシーポリシーによると、入力した文章はアップロードされず、データは次のように扱われます。** PromptQuorumは通信内容を確認していません。"
        ],
        "items": [
          "入力サンプルはMac内の暗号化データベースに保存され、鍵はキーチェーンに保管されます。",
          "直近にコピーした文章は最長60秒、文脈として使われることがあり、メモリ上にのみ保持されます。",
          "更新確認ではアプリのバージョン、macOSのバージョン、地域設定が送られ、ライセンスキーは有効化時と定期的に確認されます。",
          "開発元はインド・ベンガルールのDataDab LLPです。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "WriteAmpと代替アプリ",
        "content": [
          "次のMac向けツールも近い用途に対応します。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "WriteAmp",
            "向いている場合": "ローカルの段階を選べる有料の入力補完がほしい",
            "価格": "買い切り29米ドル"
          },
          {
            "ツール": "[Cotabby](/ja/power-local-llm/cotabby-review)",
            "向いている場合": "無料でオープンソースの入力補完がほしい",
            "価格": "無料"
          },
          {
            "ツール": "[Pretype](/ja/power-local-llm/pretype-review)",
            "向いている場合": "macOS 26で無料の入力補完を使いたい",
            "価格": "無料"
          },
          {
            "ツール": "[Kerlig](/ja/power-local-llm/kerlig-review)",
            "向いている場合": "選択した文章をショートカットで書き直したい",
            "価格": "有料（買い切り）"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "サブスクリプションですか？",
            "a": "いいえ。1.x系の更新を含む買い切りライセンスです。"
          },
          {
            "q": "日本語に対応していますか？",
            "a": "開発元の対応言語一覧に日本語があり、英語以外は最大の多言語モデルが使われると説明されています。ほかに英語、スペイン語、フランス語、ドイツ語、ポルトガル語（ブラジル）、韓国語、ヒンディー語に対応します。"
          },
          {
            "q": "入力内容の学習は止められますか？",
            "a": "はい。開発元によると、オフ、アプリ単位の制限、消去ができ、候補の表示は続きます。"
          },
          {
            "q": "Intel Macで動きますか？",
            "a": "いいえ。規約ではAppleシリコンが必要です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "まとめ",
        "content": [
          "WriteAmpは、多くのアプリでTabキー補完を使いたく、一度の支払いを好むMacユーザーに向いています。",
          "まず試用し、権限と画面の文脈の設定を確認してください。無料やオープンソースを重視するなら、上の代替アプリから始めましょう。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[WriteAmp 公式サイト](https://writeamp.site/) — 機能と対応言語",
          "[WriteAmp: プライバシー](https://writeamp.site/privacy/) — データと通信",
          "[WriteAmp: 利用規約](https://writeamp.site/terms/) — 価格・試用・返金",
          "[WriteAmp 1.19.0 リリース](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0) — バージョンと日付",
          "[DataDab LLP](https://datadab.com/terms/) — Bengaluru, India"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Mac向けローカルAI文章作成アプリのおすすめ](/ja/power-local-llm/best-local-ai-writing-apps-for-mac) — 用途別のMac向け候補",
          "[ローカルAI文章作成アプリのおすすめ](/ja/power-local-llm/best-local-ai-writing-apps) — 全プラットフォーム",
          "[ローカルAIアプリ一覧](/ja/directory) — ほかのローカルAIツール"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeamp-review-hero-pt.webp",
    "title": "Análise do WriteAmp: autocompletar com Tab no Mac, no seu próprio computador",
    "seoTitle": "WriteAmp: autocompletar com Tab no Mac sem nuvem",
    "intro": "O WriteAmp é um app pago para Mac que sugere as próximas palavras enquanto você digita e as insere com a tecla Tab. Esta análise aborda preço, instalação, tratamento do texto, permissões e alternativas.",
    "metaDescription": "O WriteAmp sugere suas próximas palavras no Mac e o Tab aceita. US$ 29 uma vez, teste de 30 dias, modelos locais ou Apple Intelligence grátis depois.",
    "twitterDescription": "Análise do WriteAmp: autocompletar no Mac com modelos no aparelho, US$ 29 uma vez. Sem teste próprio.",
    "audience": "Usuários de Mac que querem sugestões no e-mail, no navegador e em editores sem enviar o texto a um serviço web.",
    "readTime": "4 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "writeamp análise",
    "targetKeywords": [
      "writeamp análise",
      "writeamp",
      "autocompletar no mac",
      "autocompletar ia local mac",
      "completar texto com tab mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O WriteAmp é um app da barra de menus do Mac que prevê suas próximas palavras e as adiciona quando você aperta Tab.** Segundo o desenvolvedor, as sugestões são geradas no Mac. A análise se baseia no site e nas notas de versão; não testamos o app.",
    "quickAnswerTop": {
      "pt": {
        "question": "O WriteAmp funciona sem serviço em nuvem?",
        "answer": "Segundo o desenvolvedor, sim: as sugestões vêm de um modelo local ou do Apple Intelligence no Mac. A rede é usada para baixar modelos e verificar atualizações e licença.",
        "bullets": [
          "US$ 29 uma única vez para até três Macs.",
          "Exige Mac com chip Apple e macOS 14 ou superior.",
          "Teste de 30 dias sem cartão."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Download",
        "anchor": "get-it"
      },
      {
        "label": "Antes de instalar",
        "anchor": "before-you-install"
      },
      {
        "label": "Em resumo",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-it-does"
      },
      {
        "label": "Dados e permissões",
        "anchor": "data-and-limits"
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
            "text": "O WriteAmp é um autocompletar pago para Mac com chip Apple que, segundo o desenvolvedor, roda no próprio computador."
          },
          {
            "type": "plain-terms",
            "text": "Você digita, aparece uma sugestão cinza e o Tab a insere. Se continuar digitando, ela some."
          }
        ],
        "items": [
          "Três níveis de modelos locais, ou Apple Intelligence a partir do macOS 26.",
          "O desenvolvedor lista oito idiomas; o árabe aparece como experimental.",
          "Segundo o desenvolvedor, ele mantém um histórico criptografado de amostras de digitação que você pode ver, pausar ou apagar.",
          "A versão 1.19.0 saiu em 26 de dezembro de 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o WriteAmp",
        "content": [
          "**Baixe a imagem de disco no site do desenvolvedor e arraste o app para Aplicativos.** Depois conceda as permissões pedidas e escolha um nível de modelo."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site oficial",
            "Link": "[Site oficial](https://writeamp.site/)"
          },
          {
            "Item": "Notas de versão e download",
            "Link": "[Notas de versão e download](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://writeamp.site/privacy/)"
          },
          {
            "Item": "Termos e reembolso",
            "Link": "[Termos e reembolso](https://writeamp.site/terms/)"
          }
        ],
        "note": "O pagamento é processado pela Lemon Squeezy. Os termos oferecem reembolso integral em até 30 dias após a compra."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar",
        "items": [
          "**Pago depois do teste:** o app funciona por completo por 30 dias mais 7 de tolerância. Depois, as sugestões dos modelos locais param até a compra; o modo Apple Intelligence continua grátis no macOS 26 ou superior.",
          "**Acesso amplo:** um app que completa texto em outros apps precisa da permissão de Acessibilidade e de acesso à digitação, então leia cada aviso.",
          "**O contexto de tela vem ligado:** o WriteAmp pode ler um pequeno trecho de texto da tela como contexto. É possível desligar nos Ajustes.",
          "**Código-fonte:** os termos descrevem o código como licenciado sob MIT. Não encontramos repositório público, por isso não o listamos como código aberto."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Em resumo",
        "columns": [
          "Atributo",
          "WriteAmp"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "WriteAmp": "1.19.0"
          },
          {
            "Atributo": "Última atualização",
            "WriteAmp": "26 de dezembro de 2026 (versão)"
          },
          {
            "Atributo": "Licença",
            "WriteAmp": "Chave de licença paga"
          },
          {
            "Atributo": "Plataformas",
            "WriteAmp": "macOS 14 ou superior, chip Apple"
          },
          {
            "Atributo": "Modelos de IA",
            "WriteAmp": "Níveis locais mini, midi, max; Apple Intelligence"
          },
          {
            "Atributo": "Preço",
            "WriteAmp": "US$ 29 uma vez, até três Macs"
          },
          {
            "Atributo": "Interface",
            "WriteAmp": "App da barra de menus"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "O que o WriteAmp faz",
        "content": [
          "**As sugestões aparecem no cursor em apps como Mail, Notas, Safari, Chrome, VS Code e Xcode.** Em apps nativos surgem em cinza claro; em campos da web, numa pequena cápsula azul.",
          "Os níveis locais equilibram velocidade e qualidade do texto; segundo o desenvolvedor, o maior também atende os idiomas além do inglês. As notas da 1.19.0 citam a importação de modelos GGUF próprios.",
          "O desenvolvedor descreve ainda avisos de erro de digitação, um atalho de pausa e controles de aprendizado por app."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "Dados e permissões",
        "content": [
          "**Segundo a política de privacidade, seu texto nunca é enviado e os dados são tratados assim.** O PromptQuorum não inspecionou o tráfego de rede."
        ],
        "items": [
          "As amostras ficam num banco de dados criptografado no Mac, com a chave no Porta-Chaves.",
          "Texto copiado recentemente pode servir de contexto por até 60 segundos e fica só na memória.",
          "A verificação de atualização informa a versão do app, a do macOS e a localidade; a licença é checada na ativação e periodicamente.",
          "O desenvolvedor é a DataDab LLP, em Bengaluru, Índia."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "WriteAmp e as alternativas",
        "content": [
          "Estas ferramentas para Mac atendem tarefas de escrita parecidas."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "WriteAmp",
            "Escolha se": "Você quer um autocompletar pago com vários níveis locais",
            "Preço": "US$ 29 uma vez"
          },
          {
            "Ferramenta": "[Cotabby](/pt/power-local-llm/cotabby-review)",
            "Escolha se": "Você quer autocompletar grátis e de código aberto",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Pretype](/pt/power-local-llm/pretype-review)",
            "Escolha se": "Você quer sugestões grátis e usa macOS 26",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Kerlig](/pt/power-local-llm/kerlig-review)",
            "Escolha se": "Você quer reescrever texto selecionado com um atalho",
            "Preço": "Pago, uma vez"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O WriteAmp é uma assinatura?",
            "a": "Não. É vendida uma licença de pagamento único com as atualizações da versão 1.x."
          },
          {
            "q": "Quais idiomas são aceitos?",
            "a": "Inglês, espanhol, francês, alemão, português do Brasil, japonês, coreano e híndi. O árabe é experimental e o chinês simplificado está previsto."
          },
          {
            "q": "Posso impedir que ele aprenda com o que digito?",
            "a": "Sim. Segundo o desenvolvedor, o aprendizado pode ser desligado, limitado por app ou apagado, e as sugestões continuam."
          },
          {
            "q": "Funciona em Mac com Intel?",
            "a": "Não. Os termos exigem chip Apple."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O WriteAmp serve a usuários de Mac que querem completar com Tab em muitos apps e preferem pagar uma vez.",
          "Use o teste primeiro e confira as permissões e o contexto de tela. Se gratuidade e código aberto pesam mais, comece por uma das alternativas."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[WriteAmp site](https://writeamp.site/) — recursos e idiomas",
          "[WriteAmp: privacidade](https://writeamp.site/privacy/) — dados e uso de rede",
          "[WriteAmp: termos](https://writeamp.site/terms/) — preço, teste e reembolso",
          "[WriteAmp 1.19.0 versão](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0) — número e data",
          "[DataDab LLP](https://datadab.com/terms/) — Bengaluru, India"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[Melhores apps de escrita com IA local para Mac](/pt/power-local-llm/best-local-ai-writing-apps-for-mac) — opções para Mac por tarefa",
          "[Melhores apps de escrita com IA local](/pt/power-local-llm/best-local-ai-writing-apps) — todas as plataformas",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local"
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeamp-review-hero-ar.webp",
    "title": "مراجعة WriteAmp: إكمال الكتابة بمفتاح Tab على Mac وعلى جهازك نفسه",
    "seoTitle": "مراجعة WriteAmp: إكمال الكتابة بمفتاح Tab على Mac",
    "intro": "WriteAmp تطبيق مدفوع لنظام Mac يقترح الكلمات التالية أثناء الكتابة ويدرجها عند الضغط على Tab. تغطي هذه المراجعة السعر والتثبيت ومعالجة النص والأذونات والبدائل.",
    "metaDescription": "يقترح WriteAmp كلماتك التالية على Mac ويقبلها مفتاح Tab. دفعة 29 دولارًا وتجربة 30 يومًا، بنماذج محلية أو Apple Intelligence المجانية بعد التجربة.",
    "twitterDescription": "مراجعة WriteAmp: إكمال كتابة على Mac بنماذج داخل الجهاز مقابل 29 دولارًا مرة واحدة. دون تجربة عملية منا.",
    "audience": "لمستخدمي Mac الذين يريدون اقتراحات في البريد والمتصفح والمحررات دون إرسال نصوصهم إلى خدمة على الويب.",
    "readTime": "4 دقائق قراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة writeamp",
    "targetKeywords": [
      "مراجعة writeamp",
      "writeamp",
      "تطبيق إكمال تلقائي لماك",
      "إكمال تلقائي بالذكاء الاصطناعي المحلي",
      "الإكمال بمفتاح tab على mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**WriteAmp تطبيق في شريط قوائم Mac يتوقع كلماتك التالية ويضيفها عند الضغط على Tab.** يقول المطور إن الاقتراحات تُنشأ على الجهاز. تستند المراجعة إلى موقعه وملاحظات الإصدار، ولم نجرّب التطبيق.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل WriteAmp دون خدمة سحابية؟",
        "answer": "نعم بحسب المطور: تأتي الاقتراحات من نموذج محلي أو من Apple Intelligence على الجهاز. وتُستخدم الشبكة لتنزيل النماذج وفحص التحديثات والترخيص.",
        "bullets": [
          "29 دولارًا مرة واحدة حتى ثلاثة أجهزة Mac.",
          "يتطلب Mac بمعالج Apple ونظام macOS 14 أو أحدث.",
          "تجربة 30 يومًا دون بطاقة."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "التنزيل",
        "anchor": "get-it"
      },
      {
        "label": "قبل التثبيت",
        "anchor": "before-you-install"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-it-does"
      },
      {
        "label": "البيانات والأذونات",
        "anchor": "data-and-limits"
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
        "label": "اقرأ أيضًا",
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
            "text": "WriteAmp أداة إكمال كتابة مدفوعة لأجهزة Mac بمعالج Apple، ويقول المطور إنها تعمل داخل الجهاز."
          },
          {
            "type": "plain-terms",
            "text": "تكتب فيظهر اقتراح رمادي ويدرجه مفتاح Tab. وإن واصلت الكتابة اختفى."
          }
        ],
        "items": [
          "ثلاثة مستويات من النماذج المحلية، أو Apple Intelligence بدءًا من macOS 26.",
          "يذكر المطور ثماني لغات، والعربية مصنفة تجريبية.",
          "بحسب المطور يحتفظ بسجل مشفر لعينات الكتابة يمكنك عرضه أو إيقافه أو مسحه.",
          "صدر الإصدار 1.19.0 في 26 ديسمبر 2026."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "تنزيل WriteAmp",
        "content": [
          "**نزّل صورة القرص من موقع المطور واسحب التطبيق إلى مجلد التطبيقات.** ثم امنح الأذونات المطلوبة واختر مستوى النموذج."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع الرسمي",
            "الرابط": "[الموقع الرسمي](https://writeamp.site/)"
          },
          {
            "العنصر": "ملاحظات الإصدار والتنزيل",
            "الرابط": "[ملاحظات الإصدار والتنزيل](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://writeamp.site/privacy/)"
          },
          {
            "العنصر": "الشروط واسترداد المبلغ",
            "الرابط": "[الشروط واسترداد المبلغ](https://writeamp.site/terms/)"
          }
        ],
        "note": "تتولى Lemon Squeezy الدفع. وتنص الشروط على استرداد كامل خلال 30 يومًا من الشراء."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل التثبيت",
        "items": [
          "**مدفوع بعد التجربة:** يعمل التطبيق كاملًا 30 يومًا مع مهلة 7 أيام. بعدها تتوقف اقتراحات النماذج المحلية حتى الشراء، ويبقى وضع Apple Intelligence مجانيًا على macOS 26 وما بعده.",
          "**وصول واسع:** التطبيق الذي يكمل النص داخل تطبيقات أخرى يحتاج إذن إمكانية الوصول وما يتصل بالإدخال، فاقرأ كل طلب.",
          "**سياق الشاشة مفعّل افتراضيًا:** قد يقرأ WriteAmp جزءًا قصيرًا من النص الظاهر على الشاشة كسياق. يمكنك إيقافه من الإعدادات.",
          "**الشيفرة المصدرية:** تصف الشروط الشيفرة بأنها برخصة MIT، لكننا لم نجد مستودعًا عامًا، لذلك لا نصنفه مفتوح المصدر."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "الخاصية",
          "WriteAmp"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "WriteAmp": "1.19.0"
          },
          {
            "الخاصية": "آخر تحديث",
            "WriteAmp": "26 ديسمبر 2026 (إصدار)"
          },
          {
            "الخاصية": "الترخيص",
            "WriteAmp": "مفتاح ترخيص مدفوع"
          },
          {
            "الخاصية": "المنصات",
            "WriteAmp": "macOS 14 أو أحدث بمعالج Apple"
          },
          {
            "الخاصية": "نماذج الذكاء الاصطناعي",
            "WriteAmp": "مستويات محلية mini وmidi وmax، وApple Intelligence"
          },
          {
            "الخاصية": "السعر",
            "WriteAmp": "29 دولارًا مرة واحدة حتى ثلاثة أجهزة"
          },
          {
            "الخاصية": "الواجهة",
            "WriteAmp": "تطبيق في شريط القوائم"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "ماذا يفعل WriteAmp",
        "content": [
          "**تظهر الاقتراحات عند المؤشر في تطبيقات مثل Mail وNotes وSafari وChrome وVS Code وXcode.** في التطبيقات الأصلية كنص رمادي فاتح، وفي حقول الويب داخل كبسولة زرقاء صغيرة.",
          "توازن المستويات المحلية بين السرعة وجودة الصياغة، ويقول المطور إن أكبرها يتولى أيضًا اللغات غير الإنجليزية. وتذكر ملاحظات 1.19.0 استيراد نماذج GGUF خاصة.",
          "ويصف المطور أيضًا تنبيهات الأخطاء المطبعية واختصارًا للإيقاف المؤقت وإعدادات تعلّم لكل تطبيق."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "البيانات والأذونات",
        "content": [
          "**بحسب سياسة الخصوصية لا تُرفع كتاباتك أبدًا وتُعالج البيانات كما يلي.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "تُخزن عينات الكتابة في قاعدة بيانات مشفرة على الجهاز، ويُحفظ المفتاح في سلسلة المفاتيح.",
          "قد يُستخدم النص المنسوخ حديثًا كسياق لمدة لا تتجاوز 60 ثانية ويبقى في الذاكرة فقط.",
          "يرسل فحص التحديثات إصدار التطبيق وإصدار macOS والإعدادات المحلية، ويُتحقق من الترخيص عند التفعيل ثم دوريًا.",
          "المطور هو DataDab LLP في بنغالورو بالهند."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "WriteAmp مقارنة بالبدائل",
        "content": [
          "تغطي هذه الأدوات على Mac مهام كتابة متقاربة."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "WriteAmp",
            "اخترها إذا": "أردت إكمالًا مدفوعًا مع اختيار بين مستويات محلية",
            "السعر": "29 دولارًا مرة واحدة"
          },
          {
            "الأداة": "[Cotabby](/ar/power-local-llm/cotabby-review)",
            "اخترها إذا": "أردت إكمالًا مجانيًا مفتوح المصدر",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Pretype](/ar/power-local-llm/pretype-review)",
            "اخترها إذا": "أردت اقتراحات مجانية وتستخدم macOS 26",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Kerlig](/ar/power-local-llm/kerlig-review)",
            "اخترها إذا": "أردت إعادة صياغة نص محدد باختصار",
            "السعر": "مدفوع مرة واحدة"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل WriteAmp اشتراك؟",
            "a": "لا. يُباع بترخيص لمرة واحدة يشمل تحديثات الإصدار 1.x."
          },
          {
            "q": "ما اللغات المدعومة؟",
            "a": "الإنجليزية والإسبانية والفرنسية والألمانية والبرتغالية البرازيلية واليابانية والكورية والهندية. العربية تجريبية، والصينية المبسطة قيد الإعداد."
          },
          {
            "q": "هل يمكنني منعه من التعلم من كتابتي؟",
            "a": "نعم. يقول المطور إنه يمكن إيقاف التعلم أو تقييده لكل تطبيق أو مسحه، وتبقى الاقتراحات تعمل."
          },
          {
            "q": "هل يعمل على Mac بمعالج Intel؟",
            "a": "لا. تشترط الشروط معالج Apple."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب WriteAmp مستخدمي Mac الذين يريدون الإكمال بمفتاح Tab في تطبيقات كثيرة ويفضلون الدفع مرة واحدة.",
          "ابدأ بالتجربة وراجع الأذونات وإعداد سياق الشاشة. وإن كانت المجانية وفتح المصدر أهم لك فابدأ بأحد البدائل أعلاه."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[WriteAmp الموقع](https://writeamp.site/) — الميزات واللغات",
          "[WriteAmp: الخصوصية](https://writeamp.site/privacy/) — البيانات واستخدام الشبكة",
          "[WriteAmp: الشروط](https://writeamp.site/terms/) — السعر والتجربة والاسترداد",
          "[WriteAmp 1.19.0 الإصدار](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0) — الرقم والتاريخ",
          "[DataDab LLP](https://datadab.com/terms/) — Bengaluru, India"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "اقرأ أيضًا",
        "items": [
          "[أفضل تطبيقات الكتابة بالذكاء الاصطناعي المحلي لنظام Mac](/ar/power-local-llm/best-local-ai-writing-apps-for-mac) — خيارات Mac بحسب المهمة",
          "[أفضل تطبيقات الكتابة بالذكاء الاصطناعي المحلي](/ar/power-local-llm/best-local-ai-writing-apps) — كل المنصات",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات محلية أخرى"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeamp-review-hero-zh.webp",
    "title": "WriteAmp 评测：在本机运行的 Mac Tab 键自动补全",
    "seoTitle": "WriteAmp 评测：本机运行的 Mac Tab 键补全",
    "intro": "WriteAmp 是一款付费 Mac 应用，打字时提示接下来的词语，按 Tab 键插入。本文介绍价格、安装、文字处理方式、所需权限和替代方案。",
    "metaDescription": "WriteAmp 在 Mac 上预测接下来的词语，按 Tab 即可采用。一次性 29 美元，30 天试用；可用本地模型或 Apple Intelligence，后者试用结束后仍免费。",
    "twitterDescription": "WriteAmp 评测：用本机模型的 Mac 自动补全，一次性 29 美元。未经我们实测。",
    "audience": "希望在邮件、浏览器和编辑器中获得补全提示、又不想把文字发给网络服务的 Mac 用户。",
    "readTime": "阅读约4分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "writeamp 评测",
    "targetKeywords": [
      "writeamp 评测",
      "writeamp",
      "mac 自动补全软件",
      "本地ai自动补全 mac",
      "tab补全 mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**WriteAmp 是 Mac 菜单栏应用，预测你接下来要写的词语，按 Tab 即可加入。** 开发者称提示在本机生成。本文依据其官网和版本说明，我们没有试用该应用。",
    "quickAnswerTop": {
      "zh": {
        "question": "WriteAmp 不用云服务也能用吗？",
        "answer": "据开发者介绍可以：提示来自本地模型或 Mac 上的 Apple Intelligence。网络用于下载模型、检查更新和验证许可证。",
        "bullets": [
          "一次性 29 美元，最多三台 Mac。",
          "需要 Apple 芯片 Mac 和 macOS 14 或更高版本。",
          "30 天试用，无需绑卡。"
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "下载",
        "anchor": "get-it"
      },
      {
        "label": "安装前须知",
        "anchor": "before-you-install"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-it-does"
      },
      {
        "label": "数据与权限",
        "anchor": "data-and-limits"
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
            "text": "WriteAmp 是面向 Apple 芯片 Mac 的付费自动补全应用，开发者称其在本机运行。"
          },
          {
            "type": "plain-terms",
            "text": "打字时出现灰色提示，按 Tab 插入；继续打字提示就消失。"
          }
        ],
        "items": [
          "三档本地模型，或在 macOS 26 及以上使用 Apple Intelligence。",
          "开发者列出八种语言，阿拉伯语标为实验性。",
          "开发者称应用保存一份加密的打字样本记录，可查看、暂停或清除。",
          "1.19.0 版发布于2026年12月26日。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 WriteAmp",
        "content": [
          "**从开发者网站下载磁盘映像，把应用拖入“应用程序”。** 然后授予所需权限并选择模型档位。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官方网站",
            "链接": "[官方网站](https://writeamp.site/)"
          },
          {
            "项目": "版本说明与下载",
            "链接": "[版本说明与下载](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://writeamp.site/privacy/)"
          },
          {
            "项目": "条款与退款",
            "链接": "[条款与退款](https://writeamp.site/terms/)"
          }
        ],
        "note": "付款由 Lemon Squeezy 处理。条款承诺购买后30天内可全额退款。"
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装前须知",
        "items": [
          "**试用后需付费：** 30 天加 7 天宽限期内功能完整。之后本地模型的提示会暂停，购买后恢复；Apple Intelligence 模式在 macOS 26 及以上仍免费。",
          "**权限较广：** 要在其他应用中补全文字，需要辅助功能及输入相关权限，请仔细阅读每个提示。",
          "**屏幕上下文默认开启：** 应用可能读取屏幕上的一小段文字作为上下文，可在设置中关闭。",
          "**源代码：** 条款称源代码采用 MIT 许可，但我们未找到公开仓库，因此不将其列为开源。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "属性",
          "WriteAmp"
        ],
        "rows": [
          {
            "属性": "版本",
            "WriteAmp": "1.19.0"
          },
          {
            "属性": "最近更新",
            "WriteAmp": "2026年12月26日（发布）"
          },
          {
            "属性": "许可",
            "WriteAmp": "付费许可证密钥"
          },
          {
            "属性": "支持平台",
            "WriteAmp": "macOS 14 及以上，Apple 芯片"
          },
          {
            "属性": "AI 模型",
            "WriteAmp": "本地 mini、midi、max 档；Apple Intelligence"
          },
          {
            "属性": "价格",
            "WriteAmp": "一次性 29 美元，最多三台"
          },
          {
            "属性": "界面",
            "WriteAmp": "菜单栏应用"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "WriteAmp 能做什么",
        "content": [
          "**在邮件、备忘录、Safari、Chrome、VS Code、Xcode 等应用中，提示出现在光标处。** 原生应用里是浅灰色文字，网页输入框里是蓝色小气泡。",
          "各本地档位在速度与措辞质量之间取舍；开发者称最大档还负责英语以外的语言。1.19.0 版本说明提到可导入自定义 GGUF 模型。",
          "开发者还介绍了错别字提示、暂停快捷键和按应用设置学习。"
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "数据与权限",
        "content": [
          "**隐私政策称你的文字从不上传，数据按以下方式处理。** PromptQuorum 未检查网络流量。"
        ],
        "items": [
          "打字样本存放在 Mac 上的加密数据库中，密钥保存在钥匙串里。",
          "最近复制的文字最多有60秒可能用作上下文，且只保留在内存中。",
          "检查更新时会上报应用版本、macOS 版本和区域设置；许可证在激活时及之后定期验证。",
          "开发者是位于印度班加罗尔的 DataDab LLP。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "WriteAmp 与替代方案",
        "content": [
          "以下 Mac 工具覆盖相近的写作需求。"
        ],
        "columns": [
          "工具",
          "适合情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "WriteAmp",
            "适合情况": "想要可选本地档位的付费补全工具",
            "价格": "一次性 29 美元"
          },
          {
            "工具": "[Cotabby](/zh/power-local-llm/cotabby-review)",
            "适合情况": "想要免费开源的自动补全",
            "价格": "免费"
          },
          {
            "工具": "[Pretype](/zh/power-local-llm/pretype-review)",
            "适合情况": "使用 macOS 26 且想要免费提示",
            "价格": "免费"
          },
          {
            "工具": "[Kerlig](/zh/power-local-llm/kerlig-review)",
            "适合情况": "想用快捷键改写选中的文字",
            "价格": "付费，一次性"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "WriteAmp 是订阅制吗？",
            "a": "不是。它出售一次性许可证，包含 1.x 版本的更新。"
          },
          {
            "q": "支持哪些语言？",
            "a": "英语、西班牙语、法语、德语、巴西葡萄牙语、日语、韩语和印地语。阿拉伯语为实验性，简体中文标注为即将推出。"
          },
          {
            "q": "能阻止它学习我的输入吗？",
            "a": "可以。开发者称学习功能可关闭、按应用限制或清除，提示仍可使用。"
          },
          {
            "q": "Intel Mac 能用吗？",
            "a": "不能。条款要求 Apple 芯片。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "WriteAmp 适合想在多种应用中用 Tab 补全、并倾向一次付费的 Mac 用户。目前简体中文尚未支持，中文写作者请注意。",
          "建议先试用，并检查权限和屏幕上下文设置。如果更看重免费和开源，可从上面的替代方案入手。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[WriteAmp 官网](https://writeamp.site/) — 功能与语言",
          "[WriteAmp: 隐私政策](https://writeamp.site/privacy/) — 数据与网络使用",
          "[WriteAmp: 条款](https://writeamp.site/terms/) — 价格、试用与退款",
          "[WriteAmp 1.19.0 发布页](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0) — 版本与日期",
          "[DataDab LLP](https://datadab.com/terms/) — Bengaluru, India"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Mac 本地 AI 写作应用推荐](/zh/power-local-llm/best-local-ai-writing-apps-for-mac) — 按任务选择 Mac 应用",
          "[本地 AI 写作应用推荐](/zh/power-local-llm/best-local-ai-writing-apps) — 全部平台",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2027-01-02",
    "dateModified": "2027-01-02",
    "next_refresh_due": "2027-07-02",
    "theme": "Overview & Reference",
    "heroImage": "/images/writeamp-review-hero-ko.webp",
    "title": "WriteAmp 리뷰: 내 Mac에서 돌아가는 Tab 자동 완성",
    "seoTitle": "WriteAmp 리뷰: 내 Mac에서 도는 Tab 자동 완성",
    "intro": "WriteAmp는 입력하는 동안 다음 단어를 제안하고 Tab 키로 넣어 주는 유료 Mac 앱입니다. 가격, 설치, 글 처리 방식, 권한, 대안을 정리했습니다.",
    "metaDescription": "WriteAmp는 Mac에서 다음 단어를 제안하고 Tab으로 받아들이는 앱입니다. 1회 결제 29달러, 30일 체험. 로컬 모델 또는 체험 후에도 무료인 Apple Intelligence.",
    "twitterDescription": "WriteAmp 리뷰: 기기 내 모델로 동작하는 Mac 자동 완성, 1회 29달러. 직접 테스트하지 않았습니다.",
    "audience": "글을 웹 서비스에 보내지 않고 메일, 브라우저, 편집기에서 단어 제안을 쓰고 싶은 Mac 사용자.",
    "readTime": "약 4분",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "writeamp 리뷰",
    "targetKeywords": [
      "writeamp 리뷰",
      "writeamp",
      "mac 자동 완성 앱",
      "로컬 ai 자동 완성 mac",
      "tab 자동 완성 mac"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**WriteAmp는 다음 단어를 예측해 Tab을 누르면 추가하는 Mac 메뉴 막대 앱입니다.** 개발사에 따르면 제안은 Mac에서 생성됩니다. 공식 사이트와 릴리스 노트를 바탕으로 했으며 앱을 직접 써 보지는 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "WriteAmp는 클라우드 없이 작동하나요?",
        "answer": "개발사에 따르면 그렇습니다. 제안은 로컬 모델이나 Mac의 Apple Intelligence에서 나옵니다. 네트워크는 모델 다운로드, 업데이트 확인, 라이선스 확인에 쓰입니다.",
        "bullets": [
          "1회 29달러로 Mac 최대 3대.",
          "Apple 실리콘 Mac과 macOS 14 이상 필요.",
          "카드 없이 30일 체험."
        ],
        "updatedDate": "2027-01-02"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "받기",
        "anchor": "get-it"
      },
      {
        "label": "설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-it-does"
      },
      {
        "label": "데이터와 권한",
        "anchor": "data-and-limits"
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
            "text": "WriteAmp는 Apple 실리콘 Mac용 유료 자동 완성 앱이며, 개발사에 따르면 기기에서 동작합니다."
          },
          {
            "type": "plain-terms",
            "text": "입력하면 회색 제안이 나타나고 Tab으로 넣습니다. 계속 입력하면 사라집니다."
          }
        ],
        "items": [
          "로컬 모델 3단계 또는 macOS 26 이상의 Apple Intelligence.",
          "개발사는 8개 언어를 안내하며 아랍어는 실험 단계입니다.",
          "개발사에 따르면 암호화된 입력 샘플 기록을 보관하며 보기, 일시 중지, 삭제가 가능합니다.",
          "1.19.0 버전은 2026년 12월 26일에 나왔습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "WriteAmp 받기",
        "content": [
          "**개발사 사이트에서 디스크 이미지를 받아 앱을 응용 프로그램 폴더로 옮깁니다.** 그다음 요청되는 권한을 허용하고 모델 단계를 고릅니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "공식 사이트",
            "링크": "[공식 사이트](https://writeamp.site/)"
          },
          {
            "항목": "릴리스 노트와 다운로드",
            "링크": "[릴리스 노트와 다운로드](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://writeamp.site/privacy/)"
          },
          {
            "항목": "약관과 환불",
            "링크": "[약관과 환불](https://writeamp.site/terms/)"
          }
        ],
        "note": "결제는 Lemon Squeezy가 처리합니다. 약관은 구매 후 30일 이내 전액 환불을 안내합니다."
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "설치 전에",
        "items": [
          "**체험 후 유료:** 30일과 유예 7일 동안 모든 기능을 씁니다. 이후 로컬 모델 제안은 구매할 때까지 멈추고, Apple Intelligence 모드는 macOS 26 이상에서 계속 무료입니다.",
          "**넓은 접근 권한:** 다른 앱에서 글을 완성하려면 손쉬운 사용과 입력 관련 권한이 필요하니 안내 창을 확인하세요.",
          "**화면 문맥은 기본으로 켜짐:** 화면의 짧은 텍스트를 문맥으로 읽을 수 있습니다. 설정에서 끌 수 있습니다.",
          "**소스 코드:** 약관은 MIT 라이선스라고 설명하지만 공개 저장소를 찾지 못해 오픈소스로 분류하지 않습니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "WriteAmp"
        ],
        "rows": [
          {
            "항목": "버전",
            "WriteAmp": "1.19.0"
          },
          {
            "항목": "최근 업데이트",
            "WriteAmp": "2026년 12월 26일(릴리스)"
          },
          {
            "항목": "라이선스",
            "WriteAmp": "유료 라이선스 키"
          },
          {
            "항목": "플랫폼",
            "WriteAmp": "macOS 14 이상, Apple 실리콘"
          },
          {
            "항목": "AI 모델",
            "WriteAmp": "로컬 mini, midi, max 단계; Apple Intelligence"
          },
          {
            "항목": "가격",
            "WriteAmp": "1회 29달러, 최대 3대"
          },
          {
            "항목": "형태",
            "WriteAmp": "메뉴 막대 앱"
          }
        ]
      },
      "whatIs": {
        "id": "what-it-does",
        "title": "WriteAmp의 기능",
        "content": [
          "**메일, 메모, Safari, Chrome, VS Code, Xcode 같은 앱에서 커서 위치에 제안이 뜹니다.** 네이티브 앱에서는 옅은 회색 글자로, 웹 입력란에서는 작은 파란 캡슐로 보입니다.",
          "로컬 단계는 속도와 표현 품질이 다르며, 개발사에 따르면 가장 큰 단계가 한국어를 비롯한 영어 외 언어도 담당합니다. 1.19.0 릴리스 노트에는 사용자 GGUF 모델 가져오기도 나옵니다.",
          "개발사는 오타 알림, 일시 중지 단축키, 앱별 학습 설정도 소개합니다."
        ]
      },
      "privacy": {
        "id": "data-and-limits",
        "title": "데이터와 권한",
        "content": [
          "**개인정보 처리방침에 따르면 작성한 글은 업로드되지 않으며 데이터는 다음과 같이 처리됩니다.** PromptQuorum은 네트워크 트래픽을 확인하지 않았습니다."
        ],
        "items": [
          "입력 샘플은 Mac의 암호화 데이터베이스에 저장되고 키는 키체인에 보관됩니다.",
          "최근 복사한 텍스트는 최대 60초 동안 문맥으로 쓰일 수 있으며 메모리에만 남습니다.",
          "업데이트 확인 시 앱 버전, macOS 버전, 지역 설정이 전송되고 라이선스는 활성화 때와 이후 주기적으로 확인됩니다.",
          "개발사는 인도 벵갈루루의 DataDab LLP입니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "WriteAmp와 대안",
        "content": [
          "다음 Mac 도구도 비슷한 글쓰기 작업을 다룹니다."
        ],
        "columns": [
          "도구",
          "이럴 때",
          "가격"
        ],
        "rows": [
          {
            "도구": "WriteAmp",
            "이럴 때": "로컬 단계를 고를 수 있는 유료 자동 완성을 원할 때",
            "가격": "1회 29달러"
          },
          {
            "도구": "[Cotabby](/ko/power-local-llm/cotabby-review)",
            "이럴 때": "무료 오픈소스 자동 완성을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Pretype](/ko/power-local-llm/pretype-review)",
            "이럴 때": "macOS 26에서 무료 제안을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Kerlig](/ko/power-local-llm/kerlig-review)",
            "이럴 때": "선택한 글을 단축키로 고쳐 쓰고 싶을 때",
            "가격": "유료, 1회 결제"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "WriteAmp는 구독인가요?",
            "a": "아닙니다. 1.x 업데이트를 포함한 1회 구매 라이선스입니다."
          },
          {
            "q": "한국어를 지원하나요?",
            "a": "개발사의 지원 언어 목록에 한국어가 있으며 영어 외 언어는 가장 큰 다국어 모델이 담당한다고 설명합니다. 그 밖에 영어, 스페인어, 프랑스어, 독일어, 브라질 포르투갈어, 일본어, 힌디어를 지원합니다."
          },
          {
            "q": "내 입력을 학습하지 않게 할 수 있나요?",
            "a": "네. 개발사에 따르면 끄거나 앱별로 제한하거나 삭제할 수 있고 제안은 계속 동작합니다."
          },
          {
            "q": "Intel Mac에서 되나요?",
            "a": "아닙니다. 약관은 Apple 실리콘을 요구합니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "WriteAmp는 여러 앱에서 Tab 자동 완성을 쓰고 싶고 한 번만 결제하길 원하는 Mac 사용자에게 맞습니다.",
          "먼저 체험판으로 권한과 화면 문맥 설정을 확인하세요. 무료와 오픈소스가 더 중요하면 위의 대안부터 살펴보세요."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[WriteAmp 공식 사이트](https://writeamp.site/) — 기능과 언어",
          "[WriteAmp: 개인정보 처리방침](https://writeamp.site/privacy/) — 데이터와 네트워크 사용",
          "[WriteAmp: 약관](https://writeamp.site/terms/) — 가격, 체험, 환불",
          "[WriteAmp 1.19.0 릴리스](https://github.com/amitashwinibhagat/writeamp-releases/releases/tag/v1.19.0) — 버전과 날짜",
          "[DataDab LLP](https://datadab.com/terms/) — Bengaluru, India"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Mac용 로컬 AI 글쓰기 앱 추천](/ko/power-local-llm/best-local-ai-writing-apps-for-mac) — 작업별 Mac 추천",
          "[로컬 AI 글쓰기 앱 추천](/ko/power-local-llm/best-local-ai-writing-apps) — 모든 플랫폼",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 다른 로컬 AI 도구"
        ]
      }
    }
  },
}
