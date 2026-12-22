// Voicely Review: proprietary dictation app for Mac and Windows. Hybrid: cloud by default, on-device Privacy Mode in Pro.
// Slug: voicely-review
// Facts read 2026-12-21 from voicely.de/en (home, features, privacy-mode, privacy-policy, pricing, terms, imprint, faq, download).
// Version 0.5.0 = installer file names behind the maker's /api/download links; date = file last-modified 2026-11-25. Not hands-on tested.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
  "designSkin": "hub",
  "freshness_tier": "semi_annual",
  "publishDate": "2026-12-21",
  "dateModified": "2026-12-21",
  "next_refresh_due": "2027-06-21",
  "theme": "Voice, Speech & Multimodal",
  "heroImage": "/images/voicely-review-hero-en.webp",
  "title": "Voicely Review: Dictation With a Local Privacy Mode",
  "seoTitle": "Voicely Review: Dictation With a Local Privacy Mode",
  "intro": "Voicely types what you say into any text field on Mac and Windows. It runs in the cloud by default, with an on-device Privacy Mode in the Pro plan. This review covers where your audio goes, what it costs and how it compares.",
  "metaDescription": "Voicely review: dictation for Mac and Windows, cloud by default, on-device Privacy Mode in Pro. Data flow, price, limits and local alternatives.",
  "twitterDescription": "Voicely review: cloud dictation by default, local Privacy Mode in Pro. Sources checked, not hands-on tested.",
  "audience": "Mac and Windows users who want dictation in any app and need to know what runs on their own computer.",
  "readTime": "3 min read",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "voicely review",
  "targetKeywords": [
    "voicely review",
    "voicely",
    "local dictation app",
    "offline voice typing",
    "voicely privacy mode"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [],
  "leadAnswerBlock": "**Voicely is a proprietary dictation app for Mac and Windows that is only partly local.** Cloud Mode is the default; on-device processing needs the paid Pro plan. This review is based on the maker's pages, not on hands-on testing.",
  "quickAnswerTop": {
    "en": {
      "question": "Does Voicely work fully offline?",
      "answer": "Not fully. In Privacy Mode, speech recognition and text cleanup run on your computer, but login, plan checks, update checks and model downloads need the internet.",
      "bullets": [
        "Privacy Mode is part of Pro, not Free.",
        "Mac (Apple Silicon and Intel) and Windows (x64 and ARM64).",
        "The company is registered in Cyprus."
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
      "label": "Get Voicely",
      "anchor": "get-it"
    },
    {
      "label": "At a Glance",
      "anchor": "at-a-glance"
    },
    {
      "label": "What Voicely Does",
      "anchor": "what-is-voicely"
    },
    {
      "label": "What Stays Local and What Does Not",
      "anchor": "local-or-cloud"
    },
    {
      "label": "Voicely vs. Alternatives",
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
      "id": "key-takeaways",
      "title": "TL;DR",
      "isTldr": true,
      "snippetBlocks": [
        {
          "type": "one-sentence",
          "text": "Voicely turns speech into cleaned-up text in whichever app you are typing in."
        },
        {
          "type": "plain-terms",
          "text": "You press a shortcut, talk, and the text appears without the ums and with fixed grammar."
        }
      ],
      "items": [
        "Shortcut dictation: right Option on Mac, Ctrl+Win on Windows.",
        "Removes filler words, corrects grammar and offers several tones.",
        "Includes a personal dictionary and spoken snippets.",
        "The source code is not public."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Get Voicely",
      "content": [
        "**Download the installer for your computer from the maker.** A new account is needed, and local models are a separate download after setup."
      ],
      "columns": [
        "Item",
        "Link"
      ],
      "rows": [
        {
          "Item": "Website",
          "Link": "[voicely.de](https://www.voicely.de/en)"
        },
        {
          "Item": "Privacy policy",
          "Link": "[Privacy policy](https://www.voicely.de/en/privacy-policy)"
        },
        {
          "Item": "macOS",
          "Link": "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
        },
        {
          "Item": "Windows",
          "Link": "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
        },
        {
          "Item": "Pricing",
          "Link": "[Pricing](https://www.voicely.de/en/pricing)"
        }
      ],
      "note": "Installer version 0.5.0, dated November 25, 2026, read from the maker's download links."
    },
    "atAGlance": {
      "id": "at-a-glance",
      "title": "At a Glance",
      "columns": [
        "Attribute",
        "Voicely"
      ],
      "rows": [
        {
          "Attribute": "Version",
          "Voicely": "0.5.0"
        },
        {
          "Attribute": "Last updated",
          "Voicely": "November 25, 2026"
        },
        {
          "Attribute": "Licence",
          "Voicely": "Proprietary, closed source"
        },
        {
          "Attribute": "Platform",
          "Voicely": "macOS, Windows"
        },
        {
          "Attribute": "Processing",
          "Voicely": "Cloud by default; local in Privacy Mode (Pro)"
        },
        {
          "Attribute": "Languages",
          "Voicely": "50+ (maker figure, Pro)"
        },
        {
          "Attribute": "Real-time",
          "Voicely": "Live transcription in Cloud Mode"
        },
        {
          "Attribute": "Free plan",
          "Voicely": "5,000 words in total"
        },
        {
          "Attribute": "Pro",
          "Voicely": "€12 a month, or €9 a month billed yearly, plus VAT"
        },
        {
          "Attribute": "Enterprise",
          "Voicely": "€15 a month, or €12 a month billed yearly, plus VAT"
        }
      ]
    },
    "whatIs": {
      "id": "what-is-voicely",
      "title": "What Voicely Does",
      "content": [
        "**You dictate into email, chat, a browser or a code editor, and Voicely inserts the finished text.** It drops filler words and fixes grammar. Tones can keep your wording, make it formal or casual, or turn it into a prompt for an AI coding tool.",
        "The free allowance is a lifetime total with no monthly reset, according to the terms. Teams can share dictionaries and snippets, and an admin can require Privacy Mode for every member."
      ]
    },
    "details": {
      "id": "local-or-cloud",
      "title": "What Stays Local and What Does Not",
      "content": [
        "**The default Cloud Mode sends your recordings to outside providers.** The privacy policy names ElevenLabs for transcription, Deepgram as a fallback and Nebius for text cleanup, using EU endpoints. It adds that ElevenLabs may in individual cases access data from outside the EU. Cloud dictation text is kept as history in your account. PromptQuorum did not inspect the network traffic."
      ],
      "columns": [
        "Function",
        "Where it runs"
      ],
      "rows": [
        {
          "Function": "Speech recognition, Cloud Mode",
          "Where it runs": "ElevenLabs or Deepgram"
        },
        {
          "Function": "Text cleanup, Cloud Mode",
          "Where it runs": "Nebius"
        },
        {
          "Function": "Speech and cleanup, Privacy Mode",
          "Where it runs": "On your computer"
        },
        {
          "Function": "History, Privacy Mode",
          "Where it runs": "On your computer"
        },
        {
          "Function": "Login and plan checks",
          "Where it runs": "Supabase"
        },
        {
          "Function": "Update checks",
          "Where it runs": "[voicely.de](https://www.voicely.de)"
        },
        {
          "Function": "Model downloads",
          "Where it runs": "Hugging Face or GitHub"
        }
      ],
      "items": [
        "The policy also lists PostHog (usage analytics) and Sentry (error reports), both in the USA, for the app. The pages read do not say that Privacy Mode turns them off.",
        "The maker says Privacy Mode is not an air-gapped system."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "Voicely vs. Alternatives",
      "content": [
        "These dictation apps are also in the directory."
      ],
      "columns": [
        "App",
        "Pick it when",
        "Price"
      ],
      "rows": [
        {
          "App": "Voicely",
          "Pick it when": "You want Mac or Windows dictation with a local mode inside a team plan",
          "Price": "Freemium"
        },
        {
          "App": "[Amical](/power-local-llm/amical-review)",
          "Pick it when": "You want open-source dictation with local Whisper for free",
          "Price": "Freemium"
        },
        {
          "App": "[Sprich](/power-local-llm/sprich-review)",
          "Pick it when": "You want a German-made app with a separate local Mac version",
          "Price": "Freemium"
        },
        {
          "App": "[AquaVoice](/power-local-llm/aquavoice-review)",
          "Pick it when": "You want cloud dictation that also runs on phones",
          "Price": "Freemium"
        }
      ]
    },
    "faq": {
      "id": "faq",
      "title": "Frequently Asked Questions",
      "faqs": [
        {
          "q": "Is Voicely free?",
          "a": "Only to try it: the Free plan ends after 5,000 words and does not include Privacy Mode."
        },
        {
          "q": "Does Voicely store my audio?",
          "a": "The privacy policy says Voicely itself stores no audio recordings. Outside providers process audio in Cloud Mode."
        },
        {
          "q": "Can I set up Privacy Mode without internet?",
          "a": "No. Sign in and download the local models first."
        },
        {
          "q": "Does it run on Linux or on phones?",
          "a": "The pages read for this review list only macOS and Windows."
        },
        {
          "q": "Which law applies to the contract?",
          "a": "The terms name German law, although the provider, RelationFlow Ltd., is based in Paphos, Cyprus."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Verdict",
      "content": [
        "Voicely suits people who like polished cloud dictation and want the option to switch to on-device processing for sensitive text.",
        "If local processing is the reason you are looking, weigh that it is paid, still needs an account and the internet for checks, and that the free plan cannot test it. PromptQuorum has not tested the app."
      ]
    },
    "sources": {
      "id": "sources",
      "title": "Sources",
      "items": [
        "[Website](https://www.voicely.de/en): home page and features.",
        "[Privacy Mode](https://www.voicely.de/en/privacy-mode): what runs locally.",
        "[Privacy policy](https://www.voicely.de/en/privacy-policy): data flow and providers.",
        "[Pricing](https://www.voicely.de/en/pricing): plans and prices.",
        "[Terms](https://www.voicely.de/en/terms): free allowance and licence.",
        "[Imprint](https://www.voicely.de/en/imprint): company details."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Related Reading",
      "items": [
        "[Local Voice and Audio AI Compared](/power-local-llm/local-llm-voice-audio-compared)",
        "[Local AI App Directory](/directory)"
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
  "theme": "Voice, Speech & Multimodal",
  "heroImage": "/images/voicely-review-hero-de.webp",
  "title": "Voicely Test: Diktieren mit lokalem Privacy Mode",
  "seoTitle": "Voicely Test: Diktat-App mit lokalem Privacy Mode",
  "intro": "Voicely schreibt Gesprochenes in jedes Textfeld auf Mac und Windows. Standardmäßig läuft das in der Cloud, im Pro-Tarif gibt es einen Privacy Mode auf dem Gerät. Dieser Test zeigt, wohin Ihr Audio geht, was es kostet und welche Alternativen es gibt.",
  "metaDescription": "Voicely Test: Diktat für Mac und Windows, standardmäßig in der Cloud, lokaler Privacy Mode in Pro. Datenfluss, Preis, Grenzen und lokale Alternativen.",
  "twitterDescription": "Voicely Test: standardmäßig Cloud-Diktat, lokaler Privacy Mode in Pro. Quellen geprüft, nicht selbst getestet.",
  "audience": "Mac- und Windows-Nutzer, die in jeder App diktieren und wissen wollen, was auf dem eigenen Rechner läuft.",
  "readTime": "3 Min. Lesezeit",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "voicely test",
  "targetKeywords": [
    "voicely test",
    "voicely",
    "diktiersoftware lokale ki",
    "offline diktieren",
    "voicely privacy mode"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [],
  "leadAnswerBlock": "**Voicely ist eine proprietäre Diktat-App für Mac und Windows, die nur teilweise lokal arbeitet.** Standard ist der Cloud Mode; die Verarbeitung auf dem Gerät erfordert den kostenpflichtigen Pro-Tarif. Dieser Test beruht auf den Seiten des Anbieters, nicht auf eigener Erprobung.",
  "quickAnswerTop": {
    "de": {
      "question": "Funktioniert Voicely komplett offline?",
      "answer": "Nicht vollständig. Im Privacy Mode laufen Spracherkennung und Textkorrektur auf Ihrem Rechner, doch Anmeldung, Tarifprüfung, Updateprüfung und Modell-Download brauchen Internet.",
      "bullets": [
        "Der Privacy Mode gehört zu Pro, nicht zum Gratistarif.",
        "Mac (Apple Silicon und Intel) und Windows (x64 und ARM64).",
        "Die Firma ist in Zypern registriert."
      ],
      "updatedDate": "2026-12-21"
    }
  },
  "toc": [
    {
      "label": "Kurze Antwort",
      "anchor": "quick-answer"
    },
    {
      "label": "Voicely herunterladen",
      "anchor": "get-it"
    },
    {
      "label": "Auf einen Blick",
      "anchor": "at-a-glance"
    },
    {
      "label": "Was Voicely macht",
      "anchor": "what-is-voicely"
    },
    {
      "label": "Was lokal bleibt und was nicht",
      "anchor": "local-or-cloud"
    },
    {
      "label": "Voicely und Alternativen",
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
          "text": "Voicely macht aus Sprache bereinigten Text in der App, in der Sie gerade schreiben."
        },
        {
          "type": "plain-terms",
          "text": "Sie drücken eine Taste, sprechen, und der Text erscheint ohne Ähs und mit korrigierter Grammatik."
        }
      ],
      "items": [
        "Diktat per Tastenkürzel: rechte Wahltaste am Mac, Strg+Win unter Windows.",
        "Entfernt Füllwörter, korrigiert Grammatik und bietet mehrere Tonlagen.",
        "Mit persönlichem Wörterbuch und gesprochenen Textbausteinen.",
        "Der Quellcode ist nicht öffentlich."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Voicely herunterladen",
      "content": [
        "**Laden Sie das Installationsprogramm für Ihren Rechner beim Anbieter.** Ein Konto ist nötig, lokale Modelle werden nach der Einrichtung separat geladen."
      ],
      "columns": [
        "Eintrag",
        "Link"
      ],
      "rows": [
        {
          "Eintrag": "Website",
          "Link": "[voicely.de](https://www.voicely.de/de)"
        },
        {
          "Eintrag": "Datenschutz",
          "Link": "[Datenschutz](https://www.voicely.de/de/privacy-policy)"
        },
        {
          "Eintrag": "macOS",
          "Link": "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
        },
        {
          "Eintrag": "Windows",
          "Link": "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
        },
        {
          "Eintrag": "Preise",
          "Link": "[Preise](https://www.voicely.de/de/pricing)"
        }
      ],
      "note": "Installer-Version 0.5.0 vom 25. November 2026, aus den Download-Links des Anbieters gelesen."
    },
    "atAGlance": {
      "id": "at-a-glance",
      "title": "Auf einen Blick",
      "columns": [
        "Merkmal",
        "Voicely"
      ],
      "rows": [
        {
          "Merkmal": "Version",
          "Voicely": "0.5.0"
        },
        {
          "Merkmal": "Letzte Aktualisierung",
          "Voicely": "25. November 2026"
        },
        {
          "Merkmal": "Lizenz",
          "Voicely": "Proprietär, Quellcode nicht offen"
        },
        {
          "Merkmal": "Plattform",
          "Voicely": "macOS, Windows"
        },
        {
          "Merkmal": "Verarbeitung",
          "Voicely": "Standard Cloud; lokal im Privacy Mode (Pro)"
        },
        {
          "Merkmal": "Sprachen",
          "Voicely": "50+ (Anbieterangabe, Pro)"
        },
        {
          "Merkmal": "Echtzeit",
          "Voicely": "Live-Transkription im Cloud Mode"
        },
        {
          "Merkmal": "Gratistarif",
          "Voicely": "insgesamt 5.000 Wörter"
        },
        {
          "Merkmal": "Pro",
          "Voicely": "12 € pro Monat oder 9 € bei Jahreszahlung, zzgl. MwSt."
        },
        {
          "Merkmal": "Enterprise",
          "Voicely": "15 € pro Monat oder 12 € bei Jahreszahlung, zzgl. MwSt."
        }
      ]
    },
    "whatIs": {
      "id": "what-is-voicely",
      "title": "Was Voicely macht",
      "content": [
        "**Sie diktieren in E-Mail, Chat, Browser oder Code-Editor, und Voicely fügt den fertigen Text ein.** Füllwörter fallen weg, die Grammatik wird korrigiert. Tonlagen behalten Ihre Formulierung, machen sie förmlich oder locker oder wandeln sie in einen Prompt für KI-Programmierwerkzeuge um.",
        "Das Gratiskontingent gilt laut AGB einmalig und wird nicht monatlich erneuert. Teams können Wörterbücher und Textbausteine teilen, und Admins können den Privacy Mode für alle vorschreiben."
      ]
    },
    "details": {
      "id": "local-or-cloud",
      "title": "Was lokal bleibt und was nicht",
      "content": [
        "**Der voreingestellte Cloud Mode sendet Ihre Aufnahmen an externe Dienste.** Die Datenschutzerklärung nennt ElevenLabs für die Transkription, Deepgram als Ersatz und Nebius für die Textkorrektur, jeweils über EU-Endpunkte. Sie ergänzt, dass ElevenLabs in Einzelfällen von außerhalb der EU auf Daten zugreifen kann. Texte aus Cloud-Diktaten bleiben als Verlauf in Ihrem Konto. PromptQuorum hat den Netzwerkverkehr nicht untersucht."
      ],
      "columns": [
        "Funktion",
        "Wo sie läuft"
      ],
      "rows": [
        {
          "Funktion": "Spracherkennung, Cloud Mode",
          "Wo sie läuft": "ElevenLabs oder Deepgram"
        },
        {
          "Funktion": "Textkorrektur, Cloud Mode",
          "Wo sie läuft": "Nebius"
        },
        {
          "Funktion": "Erkennung und Korrektur, Privacy Mode",
          "Wo sie läuft": "Auf Ihrem Rechner"
        },
        {
          "Funktion": "Verlauf, Privacy Mode",
          "Wo sie läuft": "Auf Ihrem Rechner"
        },
        {
          "Funktion": "Anmeldung und Tarifprüfung",
          "Wo sie läuft": "Supabase"
        },
        {
          "Funktion": "Updateprüfung",
          "Wo sie läuft": "[voicely.de](https://www.voicely.de)"
        },
        {
          "Funktion": "Modell-Download",
          "Wo sie läuft": "Hugging Face oder GitHub"
        }
      ],
      "items": [
        "Die Erklärung nennt für die App auch PostHog (Nutzungsanalyse) und Sentry (Fehlerberichte), beide in den USA. Die gelesenen Seiten sagen nicht, dass der Privacy Mode sie abschaltet.",
        "Laut Anbieter ist der Privacy Mode kein vollständig vom Netz getrenntes System."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "Voicely und Alternativen",
      "content": [
        "Diese Diktat-Apps stehen ebenfalls im Verzeichnis."
      ],
      "columns": [
        "App",
        "Passt, wenn",
        "Preis"
      ],
      "rows": [
        {
          "App": "Voicely",
          "Passt, wenn": "Sie auf Mac oder Windows diktieren und einen lokalen Modus samt Teamtarif wollen",
          "Preis": "Freemium"
        },
        {
          "App": "[Amical](/de/power-local-llm/amical-review)",
          "Passt, wenn": "Sie kostenloses Open-Source-Diktat mit lokalem Whisper wollen",
          "Preis": "Freemium"
        },
        {
          "App": "[Sprich](/de/power-local-llm/sprich-review)",
          "Passt, wenn": "Sie eine deutsche App mit eigener lokaler Mac-Version wollen",
          "Preis": "Freemium"
        },
        {
          "App": "[AquaVoice](/de/power-local-llm/aquavoice-review)",
          "Passt, wenn": "Sie Cloud-Diktat auch auf dem Smartphone wollen",
          "Preis": "Freemium"
        }
      ]
    },
    "faq": {
      "id": "faq",
      "title": "Häufige Fragen",
      "faqs": [
        {
          "q": "Ist Voicely kostenlos?",
          "a": "Nur zum Ausprobieren: Der Gratistarif endet nach 5.000 Wörtern und enthält den Privacy Mode nicht."
        },
        {
          "q": "Speichert Voicely meine Audiodaten?",
          "a": "Laut Datenschutzerklärung speichert Voicely selbst keine Audioaufnahmen. Im Cloud Mode verarbeiten externe Anbieter das Audio."
        },
        {
          "q": "Kann ich den Privacy Mode ohne Internet einrichten?",
          "a": "Nein. Melden Sie sich zuerst an und laden Sie die lokalen Modelle."
        },
        {
          "q": "Läuft es unter Linux oder auf dem Smartphone?",
          "a": "Die für diesen Test gelesenen Seiten nennen nur macOS und Windows."
        },
        {
          "q": "Welches Recht gilt für den Vertrag?",
          "a": "Die AGB nennen deutsches Recht, obwohl der Anbieter RelationFlow Ltd. in Paphos auf Zypern sitzt."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Fazit",
      "content": [
        "Voicely passt zu Menschen, die komfortables Cloud-Diktat mögen und für vertrauliche Texte auf Verarbeitung im Gerät umschalten möchten.",
        "Wenn es Ihnen um lokale Verarbeitung geht: Sie ist kostenpflichtig, braucht weiterhin ein Konto und für Prüfungen Internet, und der Gratistarif lässt sie nicht testen. PromptQuorum hat die App nicht getestet."
      ]
    },
    "sources": {
      "id": "sources",
      "title": "Quellen",
      "items": [
        "[Website](https://www.voicely.de/de): Startseite und Funktionen.",
        "[Privacy Mode](https://www.voicely.de/de/privacy-mode): was lokal läuft.",
        "[Datenschutz](https://www.voicely.de/de/privacy-policy): Datenfluss und Anbieter.",
        "[Preise](https://www.voicely.de/de/pricing): Tarife und Preise.",
        "[AGB](https://www.voicely.de/de/terms): Gratiskontingent und Lizenz.",
        "[Impressum](https://www.voicely.de/de/imprint): Angaben zur Firma."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Weiterlesen",
      "items": [
        "[Lokale Sprach- und Audio-KI im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared)",
        "[Verzeichnis lokaler KI-Apps](/de/directory)"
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
  "theme": "Voice, Speech & Multimodal",
  "heroImage": "/images/voicely-review-hero-es.webp",
  "title": "Reseña de Voicely: dictado con modo de privacidad local",
  "seoTitle": "Voicely: reseña del dictado con modo privado local",
  "intro": "Voicely escribe lo que dices en cualquier campo de texto en Mac y Windows. Por defecto funciona en la nube y el plan Pro añade un modo de privacidad en el dispositivo. Esta reseña explica adónde va tu audio, cuánto cuesta y cómo se compara.",
  "metaDescription": "Reseña de Voicely: dictado para Mac y Windows, en la nube por defecto y con modo privado local en Pro. Flujo de datos, precio, límites y alternativas.",
  "twitterDescription": "Reseña de Voicely: dictado en la nube por defecto y modo privado local en Pro. Fuentes revisadas, sin pruebas propias.",
  "audience": "Usuarios de Mac y Windows que quieren dictar en cualquier app y saber qué se ejecuta en su equipo.",
  "readTime": "3 min de lectura",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "voicely reseña",
  "targetKeywords": [
    "voicely reseña",
    "voicely",
    "dictado ia local",
    "dictado sin conexión",
    "voicely modo privacidad"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [],
  "leadAnswerBlock": "**Voicely es una app de dictado propietaria para Mac y Windows que solo es local en parte.** El modo nube es el predeterminado; procesar en el dispositivo exige el plan Pro de pago. Esta reseña se basa en las páginas del fabricante, no en pruebas propias.",
  "quickAnswerTop": {
    "es": {
      "question": "¿Funciona Voicely totalmente sin conexión?",
      "answer": "No del todo. En el modo de privacidad, el reconocimiento y la corrección se ejecutan en tu equipo, pero el inicio de sesión, la comprobación del plan, las actualizaciones y la descarga de modelos necesitan internet.",
      "bullets": [
        "El modo de privacidad está en Pro, no en el plan gratuito.",
        "Mac (Apple Silicon e Intel) y Windows (x64 y ARM64).",
        "La empresa está registrada en Chipre."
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
      "label": "Descargar Voicely",
      "anchor": "get-it"
    },
    {
      "label": "De un vistazo",
      "anchor": "at-a-glance"
    },
    {
      "label": "Qué hace Voicely",
      "anchor": "what-is-voicely"
    },
    {
      "label": "Qué se queda en local y qué no",
      "anchor": "local-or-cloud"
    },
    {
      "label": "Voicely y alternativas",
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
          "text": "Voicely convierte la voz en texto limpio dentro de la app en la que estés escribiendo."
        },
        {
          "type": "plain-terms",
          "text": "Pulsas un atajo, hablas y el texto aparece sin muletillas y con la gramática corregida."
        }
      ],
      "items": [
        "Dictado con atajo: Opción derecha en Mac, Ctrl+Win en Windows.",
        "Quita muletillas, corrige la gramática y ofrece varios tonos.",
        "Incluye diccionario personal y fragmentos activados por voz.",
        "El código fuente no es público."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Descargar Voicely",
      "content": [
        "**Descarga el instalador para tu equipo desde el fabricante.** Hace falta una cuenta y los modelos locales se descargan aparte tras la configuración."
      ],
      "columns": [
        "Elemento",
        "Enlace"
      ],
      "rows": [
        {
          "Elemento": "Sitio web",
          "Enlace": "[voicely.de](https://www.voicely.de/en)"
        },
        {
          "Elemento": "Política de privacidad",
          "Enlace": "[Política de privacidad](https://www.voicely.de/en/privacy-policy)"
        },
        {
          "Elemento": "macOS",
          "Enlace": "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
        },
        {
          "Elemento": "Windows",
          "Enlace": "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
        },
        {
          "Elemento": "Precios",
          "Enlace": "[Precios](https://www.voicely.de/en/pricing)"
        }
      ],
      "note": "Instalador versión 0.5.0, con fecha del 25 de noviembre de 2026, leído de los enlaces de descarga del fabricante."
    },
    "atAGlance": {
      "id": "at-a-glance",
      "title": "De un vistazo",
      "columns": [
        "Atributo",
        "Voicely"
      ],
      "rows": [
        {
          "Atributo": "Versión",
          "Voicely": "0.5.0"
        },
        {
          "Atributo": "Última actualización",
          "Voicely": "25 de noviembre de 2026"
        },
        {
          "Atributo": "Licencia",
          "Voicely": "Propietaria, código cerrado"
        },
        {
          "Atributo": "Plataforma",
          "Voicely": "macOS, Windows"
        },
        {
          "Atributo": "Procesamiento",
          "Voicely": "Nube por defecto; local en modo privacidad (Pro)"
        },
        {
          "Atributo": "Idiomas",
          "Voicely": "Más de 50 (cifra del fabricante, Pro)"
        },
        {
          "Atributo": "Tiempo real",
          "Voicely": "Transcripción en directo en modo nube"
        },
        {
          "Atributo": "Plan gratuito",
          "Voicely": "5.000 palabras en total"
        },
        {
          "Atributo": "Pro",
          "Voicely": "12 € al mes, o 9 € al mes con pago anual, más IVA"
        },
        {
          "Atributo": "Enterprise",
          "Voicely": "15 € al mes, o 12 € al mes con pago anual, más IVA"
        }
      ]
    },
    "whatIs": {
      "id": "what-is-voicely",
      "title": "Qué hace Voicely",
      "content": [
        "**Dictas en el correo, el chat, el navegador o un editor de código y Voicely inserta el texto terminado.** Elimina muletillas y corrige la gramática. Los tonos pueden respetar tus palabras, hacerlas formales o informales, o convertirlas en un prompt para herramientas de programación con IA.",
        "Según las condiciones, la cuota gratuita es un total de por vida y no se renueva cada mes. Los equipos pueden compartir diccionarios y fragmentos, y un administrador puede exigir el modo de privacidad a todos."
      ]
    },
    "details": {
      "id": "local-or-cloud",
      "title": "Qué se queda en local y qué no",
      "content": [
        "**El modo nube predeterminado envía tus grabaciones a proveedores externos.** La política de privacidad cita a ElevenLabs para transcribir, Deepgram como respaldo y Nebius para corregir el texto, con puntos de acceso en la UE. Añade que ElevenLabs puede, en casos concretos, acceder a datos desde fuera de la UE. El texto dictado en la nube se guarda como historial en tu cuenta. PromptQuorum no inspeccionó el tráfico de red."
      ],
      "columns": [
        "Función",
        "Dónde se ejecuta"
      ],
      "rows": [
        {
          "Función": "Reconocimiento, modo nube",
          "Dónde se ejecuta": "ElevenLabs o Deepgram"
        },
        {
          "Función": "Corrección, modo nube",
          "Dónde se ejecuta": "Nebius"
        },
        {
          "Función": "Voz y corrección, modo privacidad",
          "Dónde se ejecuta": "En tu equipo"
        },
        {
          "Función": "Historial, modo privacidad",
          "Dónde se ejecuta": "En tu equipo"
        },
        {
          "Función": "Sesión y comprobación del plan",
          "Dónde se ejecuta": "Supabase"
        },
        {
          "Función": "Comprobación de actualizaciones",
          "Dónde se ejecuta": "[voicely.de](https://www.voicely.de)"
        },
        {
          "Función": "Descarga de modelos",
          "Dónde se ejecuta": "Hugging Face o GitHub"
        }
      ],
      "items": [
        "La política también incluye para la app PostHog (analítica de uso) y Sentry (informes de errores), ambos en EE. UU. Las páginas leídas no dicen que el modo de privacidad los desactive.",
        "El fabricante indica que el modo de privacidad no es un sistema aislado de la red."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "Voicely y alternativas",
      "content": [
        "Estas apps de dictado también están en el directorio."
      ],
      "columns": [
        "App",
        "Elígela si",
        "Precio"
      ],
      "rows": [
        {
          "App": "Voicely",
          "Elígela si": "Quieres dictar en Mac o Windows con modo local y plan para equipos",
          "Precio": "Freemium"
        },
        {
          "App": "[Amical](/es/power-local-llm/amical-review)",
          "Elígela si": "Quieres dictado de código abierto y gratuito con Whisper local",
          "Precio": "Freemium"
        },
        {
          "App": "[Sprich](/es/power-local-llm/sprich-review)",
          "Elígela si": "Quieres una app alemana con versión local aparte para Mac",
          "Precio": "Freemium"
        },
        {
          "App": "[AquaVoice](/es/power-local-llm/aquavoice-review)",
          "Elígela si": "Quieres dictado en la nube también en el móvil",
          "Precio": "Freemium"
        }
      ]
    },
    "faq": {
      "id": "faq",
      "title": "Preguntas frecuentes",
      "faqs": [
        {
          "q": "¿Voicely es gratis?",
          "a": "Solo para probar: el plan gratuito termina a las 5.000 palabras y no incluye el modo de privacidad."
        },
        {
          "q": "¿Voicely guarda mi audio?",
          "a": "La política de privacidad dice que Voicely no almacena grabaciones. En modo nube, proveedores externos procesan el audio."
        },
        {
          "q": "¿Puedo configurar el modo de privacidad sin internet?",
          "a": "No. Primero inicia sesión y descarga los modelos locales."
        },
        {
          "q": "¿Funciona en Linux o en el móvil?",
          "a": "Las páginas leídas para esta reseña solo mencionan macOS y Windows."
        },
        {
          "q": "¿Qué ley rige el contrato?",
          "a": "Las condiciones indican el derecho alemán, aunque el proveedor, RelationFlow Ltd., tiene sede en Pafos (Chipre)."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Veredicto",
      "content": [
        "Voicely encaja con quien quiere un dictado en la nube cuidado y la opción de procesar en el dispositivo los textos delicados.",
        "Si buscas sobre todo procesamiento local, ten en cuenta que es de pago, sigue pidiendo cuenta e internet para las comprobaciones y el plan gratuito no permite probarlo. PromptQuorum no ha probado la app."
      ]
    },
    "sources": {
      "id": "sources",
      "title": "Fuentes",
      "items": [
        "[Sitio web](https://www.voicely.de/en): portada y funciones.",
        "[Modo de privacidad](https://www.voicely.de/en/privacy-mode): qué se ejecuta en local.",
        "[Política de privacidad](https://www.voicely.de/en/privacy-policy): flujo de datos y proveedores.",
        "[Precios](https://www.voicely.de/en/pricing): planes y precios.",
        "[Condiciones](https://www.voicely.de/en/terms): cuota gratuita y licencia.",
        "[Aviso legal](https://www.voicely.de/en/imprint): datos de la empresa."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Lecturas relacionadas",
      "items": [
        "[Comparativa de IA local de voz y audio](/es/power-local-llm/local-llm-voice-audio-compared)",
        "[Directorio de apps de IA local](/es/directory)"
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
  "theme": "Voice, Speech & Multimodal",
  "heroImage": "/images/voicely-review-hero-fr.webp",
  "title": "Avis Voicely : dictée avec un mode confidentiel local",
  "seoTitle": "Avis Voicely : dictée avec mode confidentiel local",
  "intro": "Voicely saisit ce que vous dites dans n’importe quel champ sur Mac et Windows. Par défaut, tout passe par le cloud ; l’offre Pro ajoute un mode confidentiel sur l’appareil. Cet avis détaille où va votre audio, le prix et les alternatives.",
  "metaDescription": "Avis Voicely : dictée Mac et Windows, cloud par défaut, mode confidentiel local en offre Pro. Flux de données, prix, limites et alternatives locales.",
  "twitterDescription": "Avis Voicely : dictée cloud par défaut, mode confidentiel local en Pro. Sources vérifiées, sans test par nos soins.",
  "audience": "Utilisateurs Mac et Windows qui veulent dicter partout et savoir ce qui s’exécute sur leur ordinateur.",
  "readTime": "3 min de lecture",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "avis voicely",
  "targetKeywords": [
    "avis voicely",
    "voicely",
    "dictée ia locale",
    "dictée hors ligne",
    "voicely mode confidentiel"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [],
  "leadAnswerBlock": "**Voicely est une application de dictée propriétaire pour Mac et Windows qui n’est que partiellement locale.** Le mode cloud est le réglage par défaut ; le traitement sur l’appareil exige l’offre payante Pro. Cet avis repose sur les pages de l’éditeur, sans test par nos soins.",
  "quickAnswerTop": {
    "fr": {
      "question": "Voicely fonctionne-t-il entièrement hors ligne ?",
      "answer": "Pas entièrement. En mode confidentiel, la reconnaissance et la correction tournent sur votre ordinateur, mais la connexion au compte, la vérification de l’offre, les mises à jour et le téléchargement des modèles exigent internet.",
      "bullets": [
        "Le mode confidentiel fait partie de Pro, pas de l’offre gratuite.",
        "Mac (Apple Silicon et Intel) et Windows (x64 et ARM64).",
        "La société est immatriculée à Chypre."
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
      "label": "Télécharger Voicely",
      "anchor": "get-it"
    },
    {
      "label": "En un coup d’œil",
      "anchor": "at-a-glance"
    },
    {
      "label": "Ce que fait Voicely",
      "anchor": "what-is-voicely"
    },
    {
      "label": "Ce qui reste local et ce qui ne l’est pas",
      "anchor": "local-or-cloud"
    },
    {
      "label": "Voicely et ses alternatives",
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
          "text": "Voicely transforme la parole en texte propre dans l’application où vous écrivez."
        },
        {
          "type": "plain-terms",
          "text": "Vous appuyez sur un raccourci, vous parlez, et le texte apparaît sans hésitations et avec la grammaire corrigée."
        }
      ],
      "items": [
        "Dictée par raccourci : Option droite sur Mac, Ctrl+Win sous Windows.",
        "Supprime les mots de remplissage, corrige la grammaire et propose plusieurs tons.",
        "Comprend un dictionnaire personnel et des extraits déclenchés à la voix.",
        "Le code source n’est pas public."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Télécharger Voicely",
      "content": [
        "**Téléchargez l’installateur pour votre ordinateur chez l’éditeur.** Un compte est nécessaire et les modèles locaux se téléchargent à part après la configuration."
      ],
      "columns": [
        "Élément",
        "Lien"
      ],
      "rows": [
        {
          "Élément": "Site web",
          "Lien": "[voicely.de](https://www.voicely.de/en)"
        },
        {
          "Élément": "Politique de confidentialité",
          "Lien": "[Politique de confidentialité](https://www.voicely.de/en/privacy-policy)"
        },
        {
          "Élément": "macOS",
          "Lien": "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
        },
        {
          "Élément": "Windows",
          "Lien": "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
        },
        {
          "Élément": "Tarifs",
          "Lien": "[Tarifs](https://www.voicely.de/en/pricing)"
        }
      ],
      "note": "Installateur version 0.5.0 daté du 25 novembre 2026, relevé via les liens de téléchargement de l’éditeur."
    },
    "atAGlance": {
      "id": "at-a-glance",
      "title": "En un coup d’œil",
      "columns": [
        "Critère",
        "Voicely"
      ],
      "rows": [
        {
          "Critère": "Version",
          "Voicely": "0.5.0"
        },
        {
          "Critère": "Dernière mise à jour",
          "Voicely": "25 novembre 2026"
        },
        {
          "Critère": "Licence",
          "Voicely": "Propriétaire, code fermé"
        },
        {
          "Critère": "Plateforme",
          "Voicely": "macOS, Windows"
        },
        {
          "Critère": "Traitement",
          "Voicely": "Cloud par défaut ; local en mode confidentiel (Pro)"
        },
        {
          "Critère": "Langues",
          "Voicely": "Plus de 50 (chiffre de l’éditeur, Pro)"
        },
        {
          "Critère": "Temps réel",
          "Voicely": "Transcription en direct en mode cloud"
        },
        {
          "Critère": "Offre gratuite",
          "Voicely": "5 000 mots au total"
        },
        {
          "Critère": "Pro",
          "Voicely": "12 € par mois, ou 9 € par mois en annuel, hors TVA"
        },
        {
          "Critère": "Enterprise",
          "Voicely": "15 € par mois, ou 12 € par mois en annuel, hors TVA"
        }
      ]
    },
    "whatIs": {
      "id": "what-is-voicely",
      "title": "Ce que fait Voicely",
      "content": [
        "**Vous dictez dans un e-mail, une messagerie, un navigateur ou un éditeur de code, et Voicely insère le texte fini.** Les hésitations disparaissent et la grammaire est corrigée. Les tons peuvent garder votre formulation, la rendre formelle ou détendue, ou la transformer en prompt pour un outil de code assisté par IA.",
        "Selon les conditions, le quota gratuit est un total à vie, sans remise à zéro mensuelle. Les équipes peuvent partager dictionnaires et extraits, et un administrateur peut imposer le mode confidentiel à tous."
      ]
    },
    "details": {
      "id": "local-or-cloud",
      "title": "Ce qui reste local et ce qui ne l’est pas",
      "content": [
        "**Le mode cloud par défaut envoie vos enregistrements à des prestataires externes.** La politique de confidentialité cite ElevenLabs pour la transcription, Deepgram en secours et Nebius pour la correction, via des points d’accès dans l’UE. Elle précise qu’ElevenLabs peut, dans des cas particuliers, accéder aux données depuis l’extérieur de l’UE. Le texte dicté en mode cloud est conservé en historique dans votre compte. PromptQuorum n’a pas inspecté le trafic réseau."
      ],
      "columns": [
        "Fonction",
        "Lieu d’exécution"
      ],
      "rows": [
        {
          "Fonction": "Reconnaissance, mode cloud",
          "Lieu d’exécution": "ElevenLabs ou Deepgram"
        },
        {
          "Fonction": "Correction, mode cloud",
          "Lieu d’exécution": "Nebius"
        },
        {
          "Fonction": "Voix et correction, mode confidentiel",
          "Lieu d’exécution": "Sur votre ordinateur"
        },
        {
          "Fonction": "Historique, mode confidentiel",
          "Lieu d’exécution": "Sur votre ordinateur"
        },
        {
          "Fonction": "Connexion et vérification de l’offre",
          "Lieu d’exécution": "Supabase"
        },
        {
          "Fonction": "Recherche de mises à jour",
          "Lieu d’exécution": "[voicely.de](https://www.voicely.de)"
        },
        {
          "Fonction": "Téléchargement des modèles",
          "Lieu d’exécution": "Hugging Face ou GitHub"
        }
      ],
      "items": [
        "La politique mentionne aussi pour l’application PostHog (statistiques d’usage) et Sentry (rapports d’erreurs), tous deux aux États-Unis. Les pages consultées n’indiquent pas que le mode confidentiel les désactive.",
        "L’éditeur précise que le mode confidentiel n’est pas un système isolé du réseau."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "Voicely et ses alternatives",
      "content": [
        "Ces applications de dictée figurent aussi dans l’annuaire."
      ],
      "columns": [
        "Application",
        "À choisir si",
        "Prix"
      ],
      "rows": [
        {
          "Application": "Voicely",
          "À choisir si": "Vous voulez dicter sur Mac ou Windows avec un mode local et une offre d’équipe",
          "Prix": "Freemium"
        },
        {
          "Application": "[Amical](/fr/power-local-llm/amical-review)",
          "À choisir si": "Vous voulez une dictée open source gratuite avec Whisper en local",
          "Prix": "Freemium"
        },
        {
          "Application": "[Sprich](/fr/power-local-llm/sprich-review)",
          "À choisir si": "Vous voulez une application allemande avec une version Mac locale distincte",
          "Prix": "Freemium"
        },
        {
          "Application": "[AquaVoice](/fr/power-local-llm/aquavoice-review)",
          "À choisir si": "Vous voulez la dictée cloud aussi sur mobile",
          "Prix": "Freemium"
        }
      ]
    },
    "faq": {
      "id": "faq",
      "title": "Questions fréquentes",
      "faqs": [
        {
          "q": "Voicely est-il gratuit ?",
          "a": "Seulement pour l’essayer : l’offre gratuite s’arrête à 5 000 mots et n’inclut pas le mode confidentiel."
        },
        {
          "q": "Voicely conserve-t-il mon audio ?",
          "a": "La politique de confidentialité indique que Voicely ne stocke aucun enregistrement. En mode cloud, des prestataires traitent l’audio."
        },
        {
          "q": "Peut-on configurer le mode confidentiel sans internet ?",
          "a": "Non. Connectez-vous d’abord et téléchargez les modèles locaux."
        },
        {
          "q": "Fonctionne-t-il sous Linux ou sur mobile ?",
          "a": "Les pages consultées pour cet avis ne citent que macOS et Windows."
        },
        {
          "q": "Quel droit régit le contrat ?",
          "a": "Les conditions désignent le droit allemand, alors que le prestataire, RelationFlow Ltd., est établi à Paphos, à Chypre."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Verdict",
      "content": [
        "Voicely convient à qui apprécie une dictée cloud soignée et veut pouvoir traiter les textes sensibles sur l’appareil.",
        "Si le traitement local est votre motivation, sachez qu’il est payant, qu’il demande toujours un compte et internet pour les vérifications, et que l’offre gratuite ne permet pas de l’essayer. PromptQuorum n’a pas testé l’application."
      ]
    },
    "sources": {
      "id": "sources",
      "title": "Sources",
      "items": [
        "[Site web](https://www.voicely.de/en): accueil et fonctions.",
        "[Mode confidentiel](https://www.voicely.de/en/privacy-mode): ce qui tourne en local.",
        "[Politique de confidentialité](https://www.voicely.de/en/privacy-policy): flux de données et prestataires.",
        "[Tarifs](https://www.voicely.de/en/pricing): offres et prix.",
        "[Conditions](https://www.voicely.de/en/terms): quota gratuit et licence.",
        "[Mentions légales](https://www.voicely.de/en/imprint): informations sur la société."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "À lire aussi",
      "items": [
        "[Comparatif des IA vocales et audio locales](/fr/power-local-llm/local-llm-voice-audio-compared)",
        "[Annuaire des applications d’IA locale](/fr/directory)"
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
  "theme": "Voice, Speech & Multimodal",
  "heroImage": "/images/voicely-review-hero-ja.webp",
  "title": "Voicelyレビュー：ローカル処理モードを備えた音声入力",
  "seoTitle": "Voicelyレビュー：ローカル処理もできる音声入力アプリ",
  "intro": "VoicelyはMacとWindowsのあらゆる入力欄に音声で文字を入力します。標準はクラウド処理で、Proプランには端末内で処理するPrivacy Modeがあります。音声の送信先、料金、代替アプリを解説します。",
  "metaDescription": "Voicelyレビュー：MacとWindows向け音声入力。標準はクラウド処理、ProのPrivacy Modeは端末内処理。データの流れ、料金、制限、代替アプリを解説。",
  "twitterDescription": "Voicelyレビュー：標準はクラウド、Proで端末内処理。公開情報を確認、実機テストはしていません。",
  "audience": "どのアプリでも音声入力したく、自分のPCで何が動くかを知りたいMac・Windowsユーザー。",
  "readTime": "3分で読める",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "voicely レビュー",
  "targetKeywords": [
    "voicely レビュー",
    "voicely",
    "音声入力 ローカルai",
    "オフライン 音声入力",
    "voicely privacy mode"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [],
  "leadAnswerBlock": "**VoicelyはMacとWindows向けの非公開ソースの音声入力アプリで、ローカル処理は一部に限られます。** 標準はCloud Modeで、端末内処理には有料のProプランが必要です。本レビューは開発元の公開ページに基づき、実機テストはしていません。",
  "quickAnswerTop": {
    "ja": {
      "question": "Voicelyは完全にオフラインで使えますか？",
      "answer": "完全ではありません。Privacy Modeでは音声認識と文章の整形は自分のPCで行われますが、ログイン、プラン確認、更新確認、モデルのダウンロードにはインターネットが必要です。",
      "bullets": [
        "Privacy Modeは無料プランではなくProの機能です。",
        "Mac（Apple SiliconとIntel）とWindows（x64とARM64）に対応。",
        "運営会社はキプロスで登記されています。"
      ],
      "updatedDate": "2026-12-21"
    }
  },
  "toc": [
    {
      "label": "簡単な回答",
      "anchor": "quick-answer"
    },
    {
      "label": "Voicelyを入手",
      "anchor": "get-it"
    },
    {
      "label": "概要",
      "anchor": "at-a-glance"
    },
    {
      "label": "Voicelyでできること",
      "anchor": "what-is-voicely"
    },
    {
      "label": "端末内に残るものと送られるもの",
      "anchor": "local-or-cloud"
    },
    {
      "label": "Voicelyと代替アプリ",
      "anchor": "vs-alternatives"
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
          "text": "Voicelyは、入力中のアプリに話した内容を整えた文章として入力します。"
        },
        {
          "type": "plain-terms",
          "text": "ショートカットを押して話すと、言いよどみが除かれ、文法が直された文章が表示されます。"
        }
      ],
      "items": [
        "ショートカットで起動：Macは右Option、WindowsはCtrl+Win。",
        "つなぎ言葉を除き、文法を直し、複数の文体を選べます。",
        "個人辞書と音声で呼び出す定型文があります。",
        "ソースコードは公開されていません。"
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Voicelyを入手",
      "content": [
        "**お使いのPC向けのインストーラーを開発元から入手します。** アカウントが必要で、ローカルモデルは初期設定後に別途ダウンロードします。"
      ],
      "columns": [
        "項目",
        "リンク"
      ],
      "rows": [
        {
          "項目": "公式サイト",
          "リンク": "[voicely.de](https://www.voicely.de/en)"
        },
        {
          "項目": "プライバシーポリシー",
          "リンク": "[プライバシーポリシー](https://www.voicely.de/en/privacy-policy)"
        },
        {
          "項目": "macOS",
          "リンク": "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
        },
        {
          "項目": "Windows",
          "リンク": "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
        },
        {
          "項目": "料金",
          "リンク": "[料金](https://www.voicely.de/en/pricing)"
        }
      ],
      "note": "インストーラーのバージョンは0.5.0、日付は2026年11月25日です（公式ダウンロードリンクで確認）。"
    },
    "atAGlance": {
      "id": "at-a-glance",
      "title": "概要",
      "columns": [
        "項目",
        "Voicely"
      ],
      "rows": [
        {
          "項目": "バージョン",
          "Voicely": "0.5.0"
        },
        {
          "項目": "最終更新",
          "Voicely": "2026年11月25日"
        },
        {
          "項目": "ライセンス",
          "Voicely": "プロプライエタリ（非公開ソース）"
        },
        {
          "項目": "対応環境",
          "Voicely": "macOS、Windows"
        },
        {
          "項目": "処理場所",
          "Voicely": "標準はクラウド、Privacy Mode（Pro）は端末内"
        },
        {
          "項目": "対応言語",
          "Voicely": "50以上（開発元の数値、Pro）"
        },
        {
          "項目": "リアルタイム",
          "Voicely": "Cloud Modeでライブ文字起こし"
        },
        {
          "項目": "無料プラン",
          "Voicely": "合計5,000語まで"
        },
        {
          "項目": "Pro",
          "Voicely": "月12ユーロ、年払いは月9ユーロ（VAT別）"
        },
        {
          "項目": "Enterprise",
          "Voicely": "月15ユーロ、年払いは月12ユーロ（VAT別）"
        }
      ]
    },
    "whatIs": {
      "id": "what-is-voicely",
      "title": "Voicelyでできること",
      "content": [
        "**メール、チャット、ブラウザー、コードエディターで話すと、整った文章が挿入されます。** つなぎ言葉を除き、文法を直します。文体は、言い回しを保つ、丁寧にする、くだけた調子にする、AIコーディングツール向けの指示文にする、などを選べます。",
        "利用規約によると無料枠は通算の上限で、毎月リセットされません。チームでは辞書と定型文を共有でき、管理者は全員にPrivacy Modeを必須にできます。"
      ]
    },
    "details": {
      "id": "local-or-cloud",
      "title": "端末内に残るものと送られるもの",
      "content": [
        "**標準のCloud Modeでは、録音が外部事業者に送られます。** プライバシーポリシーは、文字起こしにElevenLabs、予備にDeepgram、文章の整形にNebiusを挙げ、いずれもEUのエンドポイントを使うとしています。あわせて、ElevenLabsが個別の場合にEU外からデータにアクセスする可能性があると記しています。クラウドで入力した文章はアカウントに履歴として残ります。PromptQuorumは通信内容を調査していません。"
      ],
      "columns": [
        "機能",
        "処理場所"
      ],
      "rows": [
        {
          "機能": "音声認識（Cloud Mode）",
          "処理場所": "ElevenLabsまたはDeepgram"
        },
        {
          "機能": "文章の整形（Cloud Mode）",
          "処理場所": "Nebius"
        },
        {
          "機能": "認識と整形（Privacy Mode）",
          "処理場所": "自分のPC"
        },
        {
          "機能": "履歴（Privacy Mode）",
          "処理場所": "自分のPC"
        },
        {
          "機能": "ログインとプラン確認",
          "処理場所": "Supabase"
        },
        {
          "機能": "更新確認",
          "処理場所": "[voicely.de](https://www.voicely.de)"
        },
        {
          "機能": "モデルのダウンロード",
          "処理場所": "Hugging FaceまたはGitHub"
        }
      ],
      "items": [
        "ポリシーはアプリについてPostHog（利用分析）とSentry（エラー報告）も挙げています（いずれも米国）。確認したページには、Privacy Modeで無効になるという記載はありません。",
        "開発元は、Privacy Modeはネットワークから完全に隔離された仕組みではないとしています。"
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "Voicelyと代替アプリ",
      "content": [
        "次の音声入力アプリもディレクトリに掲載しています。"
      ],
      "columns": [
        "アプリ",
        "向いている人",
        "料金"
      ],
      "rows": [
        {
          "アプリ": "Voicely",
          "向いている人": "MacかWindowsで、ローカルモードとチームプランの両方が欲しい",
          "料金": "フリーミアム"
        },
        {
          "アプリ": "[Amical](/ja/power-local-llm/amical-review)",
          "向いている人": "ローカルのWhisperを使う無料のオープンソースが欲しい",
          "料金": "フリーミアム"
        },
        {
          "アプリ": "[Sprich](/ja/power-local-llm/sprich-review)",
          "向いている人": "Mac用ローカル版が別にあるドイツ製アプリが欲しい",
          "料金": "フリーミアム"
        },
        {
          "アプリ": "[AquaVoice](/ja/power-local-llm/aquavoice-review)",
          "向いている人": "スマートフォンでもクラウド音声入力を使いたい",
          "料金": "フリーミアム"
        }
      ]
    },
    "faq": {
      "id": "faq",
      "title": "よくある質問",
      "faqs": [
        {
          "q": "Voicelyは無料ですか？",
          "a": "お試し用です。無料プランは5,000語で終了し、Privacy Modeは含まれません。"
        },
        {
          "q": "音声は保存されますか？",
          "a": "プライバシーポリシーによると、Voicely自体は録音を保存しません。Cloud Modeでは外部事業者が音声を処理します。"
        },
        {
          "q": "Privacy Modeはインターネットなしで設定できますか？",
          "a": "できません。先にログインし、ローカルモデルをダウンロードしてください。"
        },
        {
          "q": "Linuxやスマートフォンで使えますか？",
          "a": "本レビューで確認したページに記載があるのはmacOSとWindowsだけです。"
        },
        {
          "q": "契約に適用される法律は？",
          "a": "利用規約はドイツ法を指定していますが、提供会社RelationFlow Ltd.の所在地はキプロスのパフォスです。"
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "総評",
      "content": [
        "完成度を重視したクラウド音声入力を使いつつ、機密性の高い文章は端末内処理に切り替えたい人に向いています。",
        "ローカル処理が目的なら、有料であること、確認のためにアカウントとインターネットが必要なこと、無料プランでは試せないことを考慮してください。PromptQuorumはこのアプリをテストしていません。"
      ]
    },
    "sources": {
      "id": "sources",
      "title": "出典",
      "items": [
        "[公式サイト](https://www.voicely.de/en): トップページと機能。",
        "[Privacy Mode](https://www.voicely.de/en/privacy-mode): 端末内で動く処理。",
        "[プライバシーポリシー](https://www.voicely.de/en/privacy-policy): データの流れと事業者。",
        "[料金](https://www.voicely.de/en/pricing): プランと料金。",
        "[利用規約](https://www.voicely.de/en/terms): 無料枠とライセンス。",
        "[事業者情報](https://www.voicely.de/en/imprint): 会社情報。"
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "関連記事",
      "items": [
        "[ローカル音声AIの比較](/ja/power-local-llm/local-llm-voice-audio-compared)",
        "[ローカルAIアプリ ディレクトリ](/ja/directory)"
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
  "theme": "Voice, Speech & Multimodal",
  "heroImage": "/images/voicely-review-hero-zh.webp",
  "title": "Voicely 评测：带本地隐私模式的语音听写",
  "seoTitle": "Voicely 评测：带本地隐私模式的语音听写应用与替代方案",
  "intro": "Voicely 可在 Mac 和 Windows 的任意输入框中把语音打成文字。默认在云端处理，Pro 套餐提供在本机处理的隐私模式。本文说明音频去向、价格和替代应用。",
  "metaDescription": "Voicely 评测：适用于 Mac 和 Windows 的语音听写，默认云端处理，Pro 套餐含本地隐私模式。介绍数据流向、价格、限制和本地替代应用。",
  "twitterDescription": "Voicely 评测：默认云端听写，Pro 提供本地隐私模式。已核对公开资料，未实际测试。",
  "audience": "想在任意应用中听写、并想知道哪些处理在自己电脑上完成的 Mac 和 Windows 用户。",
  "readTime": "阅读约3分钟",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "voicely 评测",
  "targetKeywords": [
    "voicely 评测",
    "voicely",
    "本地ai语音输入",
    "离线听写",
    "voicely 隐私模式"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [],
  "leadAnswerBlock": "**Voicely 是适用于 Mac 和 Windows 的闭源听写应用，只有部分功能在本地运行。** 默认是云端模式，本机处理需要付费的 Pro 套餐。本评测依据开发商公开页面，未实际测试。",
  "quickAnswerTop": {
    "zh": {
      "question": "Voicely 能完全离线使用吗？",
      "answer": "不能完全离线。隐私模式下语音识别和文字润色在电脑上完成，但登录、套餐校验、更新检查和模型下载仍需联网。",
      "bullets": [
        "隐私模式属于 Pro，免费套餐不包含。",
        "支持 Mac（Apple Silicon 和 Intel）与 Windows（x64 和 ARM64）。",
        "运营公司注册于塞浦路斯。"
      ],
      "updatedDate": "2026-12-21"
    }
  },
  "toc": [
    {
      "label": "简要回答",
      "anchor": "quick-answer"
    },
    {
      "label": "获取 Voicely",
      "anchor": "get-it"
    },
    {
      "label": "概览",
      "anchor": "at-a-glance"
    },
    {
      "label": "Voicely 的功能",
      "anchor": "what-is-voicely"
    },
    {
      "label": "哪些留在本地，哪些不是",
      "anchor": "local-or-cloud"
    },
    {
      "label": "Voicely 与替代应用",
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
          "text": "Voicely 把语音整理成通顺文字，直接输入到你正在使用的应用里。"
        },
        {
          "type": "plain-terms",
          "text": "按下快捷键开口说话，文字随即出现，去掉了语气词并修正了语法。"
        }
      ],
      "items": [
        "快捷键听写：Mac 为右 Option 键，Windows 为 Ctrl+Win。",
        "去除口头语、修正语法，并提供多种语气。",
        "带个人词典和语音触发的常用语片段。",
        "源代码不公开。"
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "获取 Voicely",
      "content": [
        "**从开发商处下载适合你电脑的安装程序。** 需要注册账户，本地模型在设置后另行下载。"
      ],
      "columns": [
        "项目",
        "链接"
      ],
      "rows": [
        {
          "项目": "官网",
          "链接": "[voicely.de](https://www.voicely.de/en)"
        },
        {
          "项目": "隐私政策",
          "链接": "[隐私政策](https://www.voicely.de/en/privacy-policy)"
        },
        {
          "项目": "macOS",
          "链接": "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
        },
        {
          "项目": "Windows",
          "链接": "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
        },
        {
          "项目": "价格",
          "链接": "[价格](https://www.voicely.de/en/pricing)"
        }
      ],
      "note": "安装程序版本 0.5.0，日期为 2026 年 11 月 25 日（根据官方下载链接读取）。"
    },
    "atAGlance": {
      "id": "at-a-glance",
      "title": "概览",
      "columns": [
        "项目",
        "Voicely"
      ],
      "rows": [
        {
          "项目": "版本",
          "Voicely": "0.5.0"
        },
        {
          "项目": "最近更新",
          "Voicely": "2026年11月25日"
        },
        {
          "项目": "许可证",
          "Voicely": "专有软件，闭源"
        },
        {
          "项目": "平台",
          "Voicely": "macOS、Windows"
        },
        {
          "项目": "处理方式",
          "Voicely": "默认云端；隐私模式（Pro）下本地处理"
        },
        {
          "项目": "语言",
          "Voicely": "50 种以上（开发商数据，Pro）"
        },
        {
          "项目": "实时",
          "Voicely": "云端模式支持实时转写"
        },
        {
          "项目": "免费套餐",
          "Voicely": "累计 5,000 词"
        },
        {
          "项目": "Pro",
          "Voicely": "每月 12 欧元，按年付每月 9 欧元（不含增值税）"
        },
        {
          "项目": "Enterprise",
          "Voicely": "每月 15 欧元，按年付每月 12 欧元（不含增值税）"
        }
      ]
    },
    "whatIs": {
      "id": "what-is-voicely",
      "title": "Voicely 的功能",
      "content": [
        "**你可以在邮件、聊天、浏览器或代码编辑器中听写，Voicely 会插入整理好的文字。** 它去掉语气词并修正语法。语气选项可以保留原话、改为正式或随意风格，或整理成给 AI 编程工具的提示词。",
        "根据服务条款，免费额度为终身总量，不按月重置。团队可共享词典和片段，管理员可要求全员启用隐私模式。"
      ]
    },
    "details": {
      "id": "local-or-cloud",
      "title": "哪些留在本地，哪些不是",
      "content": [
        "**默认的云端模式会把录音发送给外部服务商。** 隐私政策列出 ElevenLabs 负责转写、Deepgram 作为备用、Nebius 负责文字润色，均使用欧盟端点。政策同时说明，ElevenLabs 在个别情况下可能从欧盟以外访问数据。云端听写的文字会作为历史记录保存在账户中。PromptQuorum 未检查网络流量。"
      ],
      "columns": [
        "功能",
        "运行位置"
      ],
      "rows": [
        {
          "功能": "语音识别（云端模式）",
          "运行位置": "ElevenLabs 或 Deepgram"
        },
        {
          "功能": "文字润色（云端模式）",
          "运行位置": "Nebius"
        },
        {
          "功能": "识别与润色（隐私模式）",
          "运行位置": "你的电脑"
        },
        {
          "功能": "历史记录（隐私模式）",
          "运行位置": "你的电脑"
        },
        {
          "功能": "登录与套餐校验",
          "运行位置": "Supabase"
        },
        {
          "功能": "更新检查",
          "运行位置": "[voicely.de](https://www.voicely.de)"
        },
        {
          "功能": "模型下载",
          "运行位置": "Hugging Face 或 GitHub"
        }
      ],
      "items": [
        "政策还为该应用列出了 PostHog（使用分析）和 Sentry（错误报告），两者均在美国。已阅读的页面没有说明隐私模式会关闭它们。",
        "开发商表示，隐私模式并非与网络完全隔离的系统。"
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "Voicely 与替代应用",
      "content": [
        "以下听写应用同样收录在目录中。"
      ],
      "columns": [
        "应用",
        "适合情况",
        "价格"
      ],
      "rows": [
        {
          "应用": "Voicely",
          "适合情况": "需要在 Mac 或 Windows 上听写，并要本地模式和团队套餐",
          "价格": "免费增值"
        },
        {
          "应用": "[Amical](/zh/power-local-llm/amical-review)",
          "适合情况": "想要使用本地 Whisper 的免费开源听写",
          "价格": "免费增值"
        },
        {
          "应用": "[Sprich](/zh/power-local-llm/sprich-review)",
          "适合情况": "想要另有 Mac 本地版的德国应用",
          "价格": "免费增值"
        },
        {
          "应用": "[AquaVoice](/zh/power-local-llm/aquavoice-review)",
          "适合情况": "希望在手机上也能使用云端听写",
          "价格": "免费增值"
        }
      ]
    },
    "faq": {
      "id": "faq",
      "title": "常见问题",
      "faqs": [
        {
          "q": "Voicely 免费吗？",
          "a": "只适合试用：免费套餐用满 5,000 词即结束，且不含隐私模式。"
        },
        {
          "q": "Voicely 会保存我的音频吗？",
          "a": "隐私政策称 Voicely 自身不保存录音。云端模式下由外部服务商处理音频。"
        },
        {
          "q": "没有网络能设置隐私模式吗？",
          "a": "不能。需先登录并下载本地模型。"
        },
        {
          "q": "能在 Linux 或手机上用吗？",
          "a": "本评测阅读的页面只列出 macOS 和 Windows。"
        },
        {
          "q": "合同适用哪国法律？",
          "a": "条款指定德国法律，而服务提供方 RelationFlow Ltd. 位于塞浦路斯帕福斯。"
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "结论",
      "content": [
        "适合喜欢成熟的云端听写、并希望在处理敏感文字时切换到本机处理的人。",
        "如果你看重本地处理，需考虑它是付费功能、仍需账户和联网校验，而且免费套餐无法试用。PromptQuorum 未测试该应用。"
      ]
    },
    "sources": {
      "id": "sources",
      "title": "来源",
      "items": [
        "[官网](https://www.voicely.de/en): 首页与功能。",
        "[隐私模式](https://www.voicely.de/en/privacy-mode): 本地运行的内容。",
        "[隐私政策](https://www.voicely.de/en/privacy-policy): 数据流向与服务商。",
        "[价格](https://www.voicely.de/en/pricing): 套餐与价格。",
        "[服务条款](https://www.voicely.de/en/terms): 免费额度与许可。",
        "[法律声明](https://www.voicely.de/en/imprint): 公司信息。"
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "相关阅读",
      "items": [
        "[本地语音与音频 AI 对比](/zh/power-local-llm/local-llm-voice-audio-compared)",
        "[本地 AI 应用目录](/zh/directory)"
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
  "theme": "Voice, Speech & Multimodal",
  "heroImage": "/images/voicely-review-hero-pt.webp",
  "title": "Análise do Voicely: ditado com modo de privacidade local",
  "seoTitle": "Voicely: análise do ditado com modo privado local",
  "intro": "O Voicely digita o que você fala em qualquer campo de texto no Mac e no Windows. Por padrão funciona na nuvem, e o plano Pro traz um modo de privacidade no aparelho. Esta análise mostra para onde vai seu áudio, quanto custa e as alternativas.",
  "metaDescription": "Análise do Voicely: ditado para Mac e Windows, na nuvem por padrão e com modo privado local no Pro. Fluxo de dados, preço, limites e alternativas.",
  "twitterDescription": "Análise do Voicely: ditado na nuvem por padrão e modo privado local no Pro. Fontes conferidas, sem teste próprio.",
  "audience": "Usuários de Mac e Windows que querem ditar em qualquer app e saber o que roda no próprio computador.",
  "readTime": "3 min de leitura",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "voicely análise",
  "targetKeywords": [
    "voicely análise",
    "voicely",
    "ditado ia local",
    "ditado offline",
    "voicely modo privacidade"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [],
  "leadAnswerBlock": "**O Voicely é um app de ditado proprietário para Mac e Windows que é apenas parcialmente local.** O modo nuvem é o padrão; processar no aparelho exige o plano pago Pro. Esta análise se baseia nas páginas do fabricante, sem teste próprio.",
  "quickAnswerTop": {
    "pt": {
      "question": "O Voicely funciona totalmente offline?",
      "answer": "Não totalmente. No modo de privacidade, o reconhecimento e a correção rodam no computador, mas login, verificação do plano, atualizações e download de modelos precisam de internet.",
      "bullets": [
        "O modo de privacidade faz parte do Pro, não do plano gratuito.",
        "Mac (Apple Silicon e Intel) e Windows (x64 e ARM64).",
        "A empresa é registrada no Chipre."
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
      "label": "Baixar o Voicely",
      "anchor": "get-it"
    },
    {
      "label": "Visão geral",
      "anchor": "at-a-glance"
    },
    {
      "label": "O que o Voicely faz",
      "anchor": "what-is-voicely"
    },
    {
      "label": "O que fica local e o que não fica",
      "anchor": "local-or-cloud"
    },
    {
      "label": "Voicely e alternativas",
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
      "id": "key-takeaways",
      "title": "Pontos principais",
      "isTldr": true,
      "snippetBlocks": [
        {
          "type": "one-sentence",
          "text": "O Voicely transforma fala em texto limpo no app em que você está escrevendo."
        },
        {
          "type": "plain-terms",
          "text": "Você pressiona um atalho, fala, e o texto aparece sem vícios de linguagem e com a gramática corrigida."
        }
      ],
      "items": [
        "Ditado por atalho: Option direita no Mac, Ctrl+Win no Windows.",
        "Remove palavras de preenchimento, corrige a gramática e oferece vários tons.",
        "Inclui dicionário pessoal e trechos acionados por voz.",
        "O código-fonte não é público."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Baixar o Voicely",
      "content": [
        "**Baixe o instalador para o seu computador no site do fabricante.** É preciso ter conta, e os modelos locais são baixados à parte depois da configuração."
      ],
      "columns": [
        "Item",
        "Link"
      ],
      "rows": [
        {
          "Item": "Site",
          "Link": "[voicely.de](https://www.voicely.de/en)"
        },
        {
          "Item": "Política de privacidade",
          "Link": "[Política de privacidade](https://www.voicely.de/en/privacy-policy)"
        },
        {
          "Item": "macOS",
          "Link": "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
        },
        {
          "Item": "Windows",
          "Link": "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
        },
        {
          "Item": "Preços",
          "Link": "[Preços](https://www.voicely.de/en/pricing)"
        }
      ],
      "note": "Instalador versão 0.5.0, datado de 25 de novembro de 2026, lido nos links de download do fabricante."
    },
    "atAGlance": {
      "id": "at-a-glance",
      "title": "Visão geral",
      "columns": [
        "Atributo",
        "Voicely"
      ],
      "rows": [
        {
          "Atributo": "Versão",
          "Voicely": "0.5.0"
        },
        {
          "Atributo": "Última atualização",
          "Voicely": "25 de novembro de 2026"
        },
        {
          "Atributo": "Licença",
          "Voicely": "Proprietária, código fechado"
        },
        {
          "Atributo": "Plataforma",
          "Voicely": "macOS, Windows"
        },
        {
          "Atributo": "Processamento",
          "Voicely": "Nuvem por padrão; local no modo de privacidade (Pro)"
        },
        {
          "Atributo": "Idiomas",
          "Voicely": "Mais de 50 (número do fabricante, Pro)"
        },
        {
          "Atributo": "Tempo real",
          "Voicely": "Transcrição ao vivo no modo nuvem"
        },
        {
          "Atributo": "Plano gratuito",
          "Voicely": "5.000 palavras no total"
        },
        {
          "Atributo": "Pro",
          "Voicely": "12 € por mês, ou 9 € por mês no anual, mais IVA"
        },
        {
          "Atributo": "Enterprise",
          "Voicely": "15 € por mês, ou 12 € por mês no anual, mais IVA"
        }
      ]
    },
    "whatIs": {
      "id": "what-is-voicely",
      "title": "O que o Voicely faz",
      "content": [
        "**Você dita no e-mail, no chat, no navegador ou num editor de código, e o Voicely insere o texto pronto.** Ele tira vícios de linguagem e corrige a gramática. Os tons podem manter suas palavras, deixá-las formais ou descontraídas, ou virar um prompt para ferramentas de programação com IA.",
        "Segundo os termos, a cota gratuita é um total vitalício, sem renovação mensal. Equipes podem compartilhar dicionários e trechos, e um administrador pode exigir o modo de privacidade de todos."
      ]
    },
    "details": {
      "id": "local-or-cloud",
      "title": "O que fica local e o que não fica",
      "content": [
        "**O modo nuvem padrão envia suas gravações a fornecedores externos.** A política de privacidade cita a ElevenLabs para transcrição, a Deepgram como reserva e a Nebius para correção, com endpoints na UE. Ela acrescenta que a ElevenLabs pode, em casos específicos, acessar dados de fora da UE. O texto ditado na nuvem fica no histórico da sua conta. A PromptQuorum não inspecionou o tráfego de rede."
      ],
      "columns": [
        "Função",
        "Onde roda"
      ],
      "rows": [
        {
          "Função": "Reconhecimento, modo nuvem",
          "Onde roda": "ElevenLabs ou Deepgram"
        },
        {
          "Função": "Correção, modo nuvem",
          "Onde roda": "Nebius"
        },
        {
          "Função": "Voz e correção, modo de privacidade",
          "Onde roda": "No seu computador"
        },
        {
          "Função": "Histórico, modo de privacidade",
          "Onde roda": "No seu computador"
        },
        {
          "Função": "Login e verificação do plano",
          "Onde roda": "Supabase"
        },
        {
          "Função": "Busca de atualizações",
          "Onde roda": "[voicely.de](https://www.voicely.de)"
        },
        {
          "Função": "Download de modelos",
          "Onde roda": "Hugging Face ou GitHub"
        }
      ],
      "items": [
        "A política também lista para o app a PostHog (análise de uso) e a Sentry (relatórios de erro), ambas nos EUA. As páginas lidas não dizem que o modo de privacidade as desativa.",
        "O fabricante diz que o modo de privacidade não é um sistema isolado da rede."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "Voicely e alternativas",
      "content": [
        "Estes apps de ditado também estão no diretório."
      ],
      "columns": [
        "App",
        "Escolha se",
        "Preço"
      ],
      "rows": [
        {
          "App": "Voicely",
          "Escolha se": "Você quer ditar no Mac ou Windows com modo local e plano para equipes",
          "Preço": "Freemium"
        },
        {
          "App": "[Amical](/pt/power-local-llm/amical-review)",
          "Escolha se": "Você quer ditado de código aberto e gratuito com Whisper local",
          "Preço": "Freemium"
        },
        {
          "App": "[Sprich](/pt/power-local-llm/sprich-review)",
          "Escolha se": "Você quer um app alemão com versão local separada para Mac",
          "Preço": "Freemium"
        },
        {
          "App": "[AquaVoice](/pt/power-local-llm/aquavoice-review)",
          "Escolha se": "Você quer ditado na nuvem também no celular",
          "Preço": "Freemium"
        }
      ]
    },
    "faq": {
      "id": "faq",
      "title": "Perguntas frequentes",
      "faqs": [
        {
          "q": "O Voicely é grátis?",
          "a": "Só para experimentar: o plano gratuito acaba em 5.000 palavras e não inclui o modo de privacidade."
        },
        {
          "q": "O Voicely guarda meu áudio?",
          "a": "A política de privacidade diz que o Voicely não armazena gravações. No modo nuvem, fornecedores externos processam o áudio."
        },
        {
          "q": "Dá para configurar o modo de privacidade sem internet?",
          "a": "Não. Primeiro faça login e baixe os modelos locais."
        },
        {
          "q": "Roda no Linux ou no celular?",
          "a": "As páginas lidas para esta análise citam apenas macOS e Windows."
        },
        {
          "q": "Que lei rege o contrato?",
          "a": "Os termos indicam a lei alemã, embora o fornecedor, RelationFlow Ltd., fique em Pafos, no Chipre."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "Veredito",
      "content": [
        "O Voicely combina com quem gosta de um ditado na nuvem bem acabado e quer a opção de processar textos sensíveis no aparelho.",
        "Se o que você procura é processamento local, saiba que ele é pago, ainda exige conta e internet para verificações, e o plano gratuito não permite testá-lo. A PromptQuorum não testou o app."
      ]
    },
    "sources": {
      "id": "sources",
      "title": "Fontes",
      "items": [
        "[Site](https://www.voicely.de/en): página inicial e recursos.",
        "[Modo de privacidade](https://www.voicely.de/en/privacy-mode): o que roda localmente.",
        "[Política de privacidade](https://www.voicely.de/en/privacy-policy): fluxo de dados e fornecedores.",
        "[Preços](https://www.voicely.de/en/pricing): planos e preços.",
        "[Termos](https://www.voicely.de/en/terms): cota gratuita e licença.",
        "[Impressum](https://www.voicely.de/en/imprint): dados da empresa."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "Leituras relacionadas",
      "items": [
        "[Comparativo de IA local de voz e áudio](/pt/power-local-llm/local-llm-voice-audio-compared)",
        "[Diretório de apps de IA local](/pt/directory)"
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
  "theme": "Voice, Speech & Multimodal",
  "heroImage": "/images/voicely-review-hero-ar.webp",
  "title": "مراجعة Voicely: إملاء مع وضع خصوصية محلي",
  "seoTitle": "مراجعة Voicely: إملاء صوتي مع وضع خصوصية محلي وبدائل",
  "intro": "يكتب Voicely ما تقوله في أي حقل نصي على Mac وWindows. يعمل افتراضيًا عبر السحابة، وتضيف خطة Pro وضع خصوصية على الجهاز. توضح هذه المراجعة إلى أين يذهب صوتك وكم يكلف وما البدائل.",
  "metaDescription": "مراجعة Voicely: إملاء لأجهزة Mac وWindows، سحابي افتراضيًا مع وضع خصوصية محلي في خطة Pro. تدفق البيانات والسعر والقيود والبدائل المحلية المتاحة.",
  "twitterDescription": "مراجعة Voicely: إملاء سحابي افتراضيًا ووضع خصوصية محلي في Pro. راجعنا المصادر ولم نختبره بأنفسنا.",
  "audience": "مستخدمو Mac وWindows الذين يريدون الإملاء في أي تطبيق ومعرفة ما يعمل على أجهزتهم.",
  "readTime": "3 دقائق للقراءة",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "مراجعة voicely",
  "targetKeywords": [
    "مراجعة voicely",
    "voicely",
    "إملاء بالذكاء الاصطناعي المحلي",
    "إملاء دون إنترنت",
    "وضع الخصوصية voicely"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [],
  "leadAnswerBlock": "**Voicely تطبيق إملاء مغلق المصدر لأجهزة Mac وWindows ولا يعمل محليًا إلا جزئيًا.** الوضع السحابي هو الافتراضي، والمعالجة على الجهاز تتطلب خطة Pro المدفوعة. تستند هذه المراجعة إلى صفحات المطور دون اختبار عملي.",
  "quickAnswerTop": {
    "ar": {
      "question": "هل يعمل Voicely دون اتصال تمامًا؟",
      "answer": "ليس تمامًا. في وضع الخصوصية يجري التعرف على الكلام وتحسين النص على حاسوبك، لكن تسجيل الدخول والتحقق من الخطة والتحديثات وتنزيل النماذج تحتاج إلى الإنترنت.",
      "bullets": [
        "وضع الخصوصية ضمن خطة Pro وليس في الخطة المجانية.",
        "يدعم Mac (Apple Silicon وIntel) وWindows (x64 وARM64).",
        "الشركة مسجلة في قبرص."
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
      "label": "الحصول على Voicely",
      "anchor": "get-it"
    },
    {
      "label": "نظرة سريعة",
      "anchor": "at-a-glance"
    },
    {
      "label": "ماذا يفعل Voicely",
      "anchor": "what-is-voicely"
    },
    {
      "label": "ما يبقى محليًا وما لا يبقى",
      "anchor": "local-or-cloud"
    },
    {
      "label": "Voicely والبدائل",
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
          "text": "يحوّل Voicely الكلام إلى نص منقّح داخل التطبيق الذي تكتب فيه."
        },
        {
          "type": "plain-terms",
          "text": "تضغط اختصارًا وتتحدث فيظهر النص دون كلمات الحشو وبقواعد مصححة."
        }
      ],
      "items": [
        "إملاء باختصار: مفتاح Option الأيمن على Mac وCtrl+Win على Windows.",
        "يحذف كلمات الحشو ويصحح القواعد ويوفر عدة أساليب.",
        "يتضمن قاموسًا شخصيًا ومقاطع نصية تُستدعى بالصوت.",
        "الشيفرة المصدرية غير منشورة."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "الحصول على Voicely",
      "content": [
        "**نزّل برنامج التثبيت المناسب لحاسوبك من المطور.** يلزم حساب، وتُنزَّل النماذج المحلية بشكل منفصل بعد الإعداد."
      ],
      "columns": [
        "العنصر",
        "الرابط"
      ],
      "rows": [
        {
          "العنصر": "الموقع",
          "الرابط": "[voicely.de](https://www.voicely.de/en)"
        },
        {
          "العنصر": "سياسة الخصوصية",
          "الرابط": "[سياسة الخصوصية](https://www.voicely.de/en/privacy-policy)"
        },
        {
          "العنصر": "macOS",
          "الرابط": "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
        },
        {
          "العنصر": "Windows",
          "الرابط": "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
        },
        {
          "العنصر": "الأسعار",
          "الرابط": "[الأسعار](https://www.voicely.de/en/pricing)"
        }
      ],
      "note": "إصدار المثبت 0.5.0 بتاريخ 25 نوفمبر 2026، كما يظهر من روابط التنزيل لدى المطور."
    },
    "atAGlance": {
      "id": "at-a-glance",
      "title": "نظرة سريعة",
      "columns": [
        "الخاصية",
        "Voicely"
      ],
      "rows": [
        {
          "الخاصية": "الإصدار",
          "Voicely": "0.5.0"
        },
        {
          "الخاصية": "آخر تحديث",
          "Voicely": "25 نوفمبر 2026"
        },
        {
          "الخاصية": "الترخيص",
          "Voicely": "احتكاري مغلق المصدر"
        },
        {
          "الخاصية": "المنصة",
          "Voicely": "macOS وWindows"
        },
        {
          "الخاصية": "المعالجة",
          "Voicely": "سحابية افتراضيًا، ومحلية في وضع الخصوصية (Pro)"
        },
        {
          "الخاصية": "اللغات",
          "Voicely": "أكثر من 50 (حسب المطور، Pro)"
        },
        {
          "الخاصية": "الوقت الفعلي",
          "Voicely": "نسخ مباشر في الوضع السحابي"
        },
        {
          "الخاصية": "الخطة المجانية",
          "Voicely": "5,000 كلمة إجمالًا"
        },
        {
          "الخاصية": "Pro",
          "Voicely": "12 يورو شهريًا، أو 9 يورو شهريًا عند الدفع سنويًا، دون ضريبة القيمة المضافة"
        },
        {
          "الخاصية": "Enterprise",
          "Voicely": "15 يورو شهريًا، أو 12 يورو شهريًا عند الدفع سنويًا، دون ضريبة القيمة المضافة"
        }
      ]
    },
    "whatIs": {
      "id": "what-is-voicely",
      "title": "ماذا يفعل Voicely",
      "content": [
        "**تملي في البريد أو المحادثة أو المتصفح أو محرر الشيفرة، فيدرج Voicely النص جاهزًا.** يحذف كلمات الحشو ويصحح القواعد. ويمكن للأساليب أن تحافظ على صياغتك أو تجعلها رسمية أو عفوية أو تحولها إلى موجّه لأدوات البرمجة بالذكاء الاصطناعي.",
        "وفقًا للشروط، الحصة المجانية مجموع مدى الحياة ولا تتجدد شهريًا. ويمكن للفرق مشاركة القواميس والمقاطع، ويمكن للمسؤول فرض وضع الخصوصية على الجميع."
      ]
    },
    "details": {
      "id": "local-or-cloud",
      "title": "ما يبقى محليًا وما لا يبقى",
      "content": [
        "**يرسل الوضع السحابي الافتراضي تسجيلاتك إلى مزودين خارجيين.** تذكر سياسة الخصوصية ElevenLabs للنسخ وDeepgram احتياطًا وNebius لتحسين النص، عبر نقاط وصول في الاتحاد الأوروبي. وتضيف أن ElevenLabs قد تطّلع في حالات فردية على البيانات من خارج الاتحاد الأوروبي. ويُحفظ نص الإملاء السحابي سجلًا في حسابك. لم تفحص PromptQuorum حركة الشبكة."
      ],
      "columns": [
        "الوظيفة",
        "مكان التنفيذ"
      ],
      "rows": [
        {
          "الوظيفة": "التعرف على الكلام، الوضع السحابي",
          "مكان التنفيذ": "ElevenLabs أو Deepgram"
        },
        {
          "الوظيفة": "تحسين النص، الوضع السحابي",
          "مكان التنفيذ": "Nebius"
        },
        {
          "الوظيفة": "التعرف والتحسين، وضع الخصوصية",
          "مكان التنفيذ": "على حاسوبك"
        },
        {
          "الوظيفة": "السجل، وضع الخصوصية",
          "مكان التنفيذ": "على حاسوبك"
        },
        {
          "الوظيفة": "تسجيل الدخول والتحقق من الخطة",
          "مكان التنفيذ": "Supabase"
        },
        {
          "الوظيفة": "التحقق من التحديثات",
          "مكان التنفيذ": "[voicely.de](https://www.voicely.de)"
        },
        {
          "الوظيفة": "تنزيل النماذج",
          "مكان التنفيذ": "Hugging Face أو GitHub"
        }
      ],
      "items": [
        "تذكر السياسة أيضًا للتطبيق PostHog (تحليلات الاستخدام) وSentry (تقارير الأخطاء)، وكلاهما في الولايات المتحدة. ولا تذكر الصفحات المقروءة أن وضع الخصوصية يوقفهما.",
        "يقول المطور إن وضع الخصوصية ليس نظامًا معزولًا تمامًا عن الشبكة."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "Voicely والبدائل",
      "content": [
        "تطبيقات الإملاء التالية مدرجة أيضًا في الدليل."
      ],
      "columns": [
        "التطبيق",
        "اختره إذا",
        "السعر"
      ],
      "rows": [
        {
          "التطبيق": "Voicely",
          "اختره إذا": "أردت الإملاء على Mac أو Windows مع وضع محلي وخطة للفرق",
          "السعر": "مجاني مع ترقيات"
        },
        {
          "التطبيق": "[Amical](/ar/power-local-llm/amical-review)",
          "اختره إذا": "أردت إملاءً مجانيًا مفتوح المصدر مع Whisper محليًا",
          "السعر": "مجاني مع ترقيات"
        },
        {
          "التطبيق": "[Sprich](/ar/power-local-llm/sprich-review)",
          "اختره إذا": "أردت تطبيقًا ألمانيًا بإصدار محلي مستقل لـ Mac",
          "السعر": "مجاني مع ترقيات"
        },
        {
          "التطبيق": "[AquaVoice](/ar/power-local-llm/aquavoice-review)",
          "اختره إذا": "أردت إملاءً سحابيًا على الهاتف أيضًا",
          "السعر": "مجاني مع ترقيات"
        }
      ]
    },
    "faq": {
      "id": "faq",
      "title": "الأسئلة الشائعة",
      "faqs": [
        {
          "q": "هل Voicely مجاني؟",
          "a": "للتجربة فقط: تنتهي الخطة المجانية عند 5,000 كلمة ولا تشمل وضع الخصوصية."
        },
        {
          "q": "هل يخزّن Voicely صوتي؟",
          "a": "تقول سياسة الخصوصية إن Voicely نفسه لا يخزّن التسجيلات. وفي الوضع السحابي يعالج مزودون خارجيون الصوت."
        },
        {
          "q": "هل يمكن إعداد وضع الخصوصية دون إنترنت؟",
          "a": "لا. سجّل الدخول ونزّل النماذج المحلية أولًا."
        },
        {
          "q": "هل يعمل على Linux أو الهواتف؟",
          "a": "لا تذكر الصفحات المقروءة لهذه المراجعة سوى macOS وWindows."
        },
        {
          "q": "ما القانون المطبق على العقد؟",
          "a": "تنص الشروط على القانون الألماني، مع أن المزود RelationFlow Ltd. مقره بافوس في قبرص."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "الخلاصة",
      "content": [
        "يناسب Voicely من يفضل إملاءً سحابيًا متقنًا مع إمكانية التحول إلى المعالجة على الجهاز للنصوص الحساسة.",
        "إن كانت المعالجة المحلية هي هدفك فاعلم أنها مدفوعة، وما زالت تتطلب حسابًا وإنترنت للتحقق، ولا تتيح الخطة المجانية تجربتها. لم تختبر PromptQuorum التطبيق."
      ]
    },
    "sources": {
      "id": "sources",
      "title": "المصادر",
      "items": [
        "[الموقع](https://www.voicely.de/en): الصفحة الرئيسية والميزات.",
        "[وضع الخصوصية](https://www.voicely.de/en/privacy-mode): ما يعمل محليًا.",
        "[سياسة الخصوصية](https://www.voicely.de/en/privacy-policy): تدفق البيانات والمزودون.",
        "[الأسعار](https://www.voicely.de/en/pricing): الخطط والأسعار.",
        "[الشروط](https://www.voicely.de/en/terms): الحصة المجانية والترخيص.",
        "[البيانات القانونية](https://www.voicely.de/en/imprint): بيانات الشركة."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "قراءات ذات صلة",
      "items": [
        "[مقارنة الذكاء الاصطناعي المحلي للصوت](/ar/power-local-llm/local-llm-voice-audio-compared)",
        "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory)"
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
  "theme": "Voice, Speech & Multimodal",
  "heroImage": "/images/voicely-review-hero-ko.webp",
  "title": "Voicely 리뷰: 로컬 프라이버시 모드를 갖춘 받아쓰기",
  "seoTitle": "Voicely 리뷰: 로컬 모드를 갖춘 음성 받아쓰기",
  "intro": "Voicely는 Mac과 Windows의 모든 입력창에 말한 내용을 입력합니다. 기본은 클라우드 처리이며 Pro 요금제에는 기기에서 처리하는 프라이버시 모드가 있습니다. 음성 전송처, 가격, 대안을 정리합니다.",
  "metaDescription": "Voicely 리뷰: Mac·Windows 받아쓰기 앱. 기본은 클라우드, Pro의 프라이버시 모드는 기기 내 처리. 데이터 흐름, 가격, 한계, 대안을 정리합니다.",
  "twitterDescription": "Voicely 리뷰: 기본은 클라우드, Pro에서 로컬 처리. 공개 자료를 확인했으며 직접 테스트하지 않았습니다.",
  "audience": "모든 앱에서 받아쓰기를 하면서 내 컴퓨터에서 무엇이 실행되는지 알고 싶은 Mac·Windows 사용자.",
  "readTime": "3분 읽기",
  "educationalLevel": "Intermediate",
  "affiliateDisclosure": false,
  "primaryTerm": "voicely 리뷰",
  "targetKeywords": [
    "voicely 리뷰",
    "voicely",
    "로컬 ai 받아쓰기",
    "오프라인 음성 입력",
    "voicely 프라이버시 모드"
  ],
  "current_models_mentioned": [],
  "current_hardware_mentioned": [],
  "leadAnswerBlock": "**Voicely는 Mac과 Windows용 비공개 소스 받아쓰기 앱으로, 일부만 로컬에서 동작합니다.** 기본값은 클라우드 모드이며 기기 내 처리는 유료 Pro 요금제가 필요합니다. 이 리뷰는 개발사 페이지를 바탕으로 하며 직접 테스트하지 않았습니다.",
  "quickAnswerTop": {
    "ko": {
      "question": "Voicely는 완전히 오프라인으로 작동하나요?",
      "answer": "완전히는 아닙니다. 프라이버시 모드에서는 음성 인식과 문장 다듬기가 내 컴퓨터에서 실행되지만 로그인, 요금제 확인, 업데이트 확인, 모델 다운로드에는 인터넷이 필요합니다.",
      "bullets": [
        "프라이버시 모드는 무료가 아닌 Pro 기능입니다.",
        "Mac(Apple Silicon, Intel)과 Windows(x64, ARM64)를 지원합니다.",
        "운영 회사는 키프로스에 등록되어 있습니다."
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
      "label": "Voicely 받기",
      "anchor": "get-it"
    },
    {
      "label": "한눈에 보기",
      "anchor": "at-a-glance"
    },
    {
      "label": "Voicely의 기능",
      "anchor": "what-is-voicely"
    },
    {
      "label": "로컬에 남는 것과 그렇지 않은 것",
      "anchor": "local-or-cloud"
    },
    {
      "label": "Voicely와 대안",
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
          "text": "Voicely는 말한 내용을 다듬어 지금 쓰고 있는 앱에 입력해 줍니다."
        },
        {
          "type": "plain-terms",
          "text": "단축키를 누르고 말하면 군더더기가 빠지고 문법이 고쳐진 글이 나타납니다."
        }
      ],
      "items": [
        "단축키 받아쓰기: Mac은 오른쪽 Option, Windows는 Ctrl+Win.",
        "군말을 없애고 문법을 고치며 여러 말투를 제공합니다.",
        "개인 사전과 음성으로 부르는 상용구를 지원합니다.",
        "소스 코드는 공개되어 있지 않습니다."
      ]
    },
    "getIt": {
      "id": "get-it",
      "title": "Voicely 받기",
      "content": [
        "**개발사에서 내 컴퓨터용 설치 파일을 내려받으십시오.** 계정이 필요하며 로컬 모델은 설정 후 별도로 내려받습니다."
      ],
      "columns": [
        "항목",
        "링크"
      ],
      "rows": [
        {
          "항목": "웹사이트",
          "링크": "[voicely.de](https://www.voicely.de/en)"
        },
        {
          "항목": "개인정보처리방침",
          "링크": "[개인정보처리방침](https://www.voicely.de/en/privacy-policy)"
        },
        {
          "항목": "macOS",
          "링크": "[Apple Silicon](https://www.voicely.de/api/download?os=mac) · [Intel](https://www.voicely.de/api/download?os=mac-intel) (`.dmg`)"
        },
        {
          "항목": "Windows",
          "링크": "[x64](https://www.voicely.de/api/download?os=windows) · [ARM64](https://www.voicely.de/api/download?os=windows-arm64) (`setup.exe`)"
        },
        {
          "항목": "가격",
          "링크": "[가격](https://www.voicely.de/en/pricing)"
        }
      ],
      "note": "설치 파일 버전 0.5.0, 날짜 2026년 11월 25일(공식 다운로드 링크에서 확인)."
    },
    "atAGlance": {
      "id": "at-a-glance",
      "title": "한눈에 보기",
      "columns": [
        "항목",
        "Voicely"
      ],
      "rows": [
        {
          "항목": "버전",
          "Voicely": "0.5.0"
        },
        {
          "항목": "최근 업데이트",
          "Voicely": "2026년 11월 25일"
        },
        {
          "항목": "라이선스",
          "Voicely": "독점, 비공개 소스"
        },
        {
          "항목": "플랫폼",
          "Voicely": "macOS, Windows"
        },
        {
          "항목": "처리 방식",
          "Voicely": "기본 클라우드, 프라이버시 모드(Pro)는 로컬"
        },
        {
          "항목": "언어",
          "Voicely": "50개 이상(개발사 수치, Pro)"
        },
        {
          "항목": "실시간",
          "Voicely": "클라우드 모드에서 실시간 전사"
        },
        {
          "항목": "무료 요금제",
          "Voicely": "총 5,000단어"
        },
        {
          "항목": "Pro",
          "Voicely": "월 12유로, 연간 결제 시 월 9유로(VAT 별도)"
        },
        {
          "항목": "Enterprise",
          "Voicely": "월 15유로, 연간 결제 시 월 12유로(VAT 별도)"
        }
      ]
    },
    "whatIs": {
      "id": "what-is-voicely",
      "title": "Voicely의 기능",
      "content": [
        "**이메일, 채팅, 브라우저, 코드 편집기에서 말하면 완성된 글이 삽입됩니다.** 군말을 없애고 문법을 고칩니다. 말투 설정으로 원래 표현 유지, 격식체, 편한 말투, AI 코딩 도구용 프롬프트를 고를 수 있습니다.",
        "약관에 따르면 무료 분량은 평생 합산 한도로 매달 초기화되지 않습니다. 팀은 사전과 상용구를 공유할 수 있고 관리자는 모든 구성원에게 프라이버시 모드를 의무화할 수 있습니다."
      ]
    },
    "details": {
      "id": "local-or-cloud",
      "title": "로컬에 남는 것과 그렇지 않은 것",
      "content": [
        "**기본 클라우드 모드는 녹음을 외부 업체로 보냅니다.** 개인정보처리방침은 전사에 ElevenLabs, 예비로 Deepgram, 문장 다듬기에 Nebius를 명시하며 모두 EU 엔드포인트를 사용한다고 밝힙니다. 또한 ElevenLabs가 개별적인 경우 EU 밖에서 데이터에 접근할 수 있다고 적고 있습니다. 클라우드로 받아쓴 글은 계정에 기록으로 남습니다. PromptQuorum은 네트워크 트래픽을 검사하지 않았습니다."
      ],
      "columns": [
        "기능",
        "실행 위치"
      ],
      "rows": [
        {
          "기능": "음성 인식(클라우드 모드)",
          "실행 위치": "ElevenLabs 또는 Deepgram"
        },
        {
          "기능": "문장 다듬기(클라우드 모드)",
          "실행 위치": "Nebius"
        },
        {
          "기능": "인식과 다듬기(프라이버시 모드)",
          "실행 위치": "내 컴퓨터"
        },
        {
          "기능": "기록(프라이버시 모드)",
          "실행 위치": "내 컴퓨터"
        },
        {
          "기능": "로그인과 요금제 확인",
          "실행 위치": "Supabase"
        },
        {
          "기능": "업데이트 확인",
          "실행 위치": "[voicely.de](https://www.voicely.de)"
        },
        {
          "기능": "모델 다운로드",
          "실행 위치": "Hugging Face 또는 GitHub"
        }
      ],
      "items": [
        "방침에는 앱과 관련해 PostHog(사용 분석)와 Sentry(오류 보고)도 올라 있으며 둘 다 미국에 있습니다. 확인한 페이지에는 프라이버시 모드에서 이를 끈다는 설명이 없습니다.",
        "개발사는 프라이버시 모드가 네트워크와 완전히 분리된 시스템은 아니라고 밝힙니다."
      ]
    },
    "vsAlternatives": {
      "id": "vs-alternatives",
      "itemHeadings": true,
      "title": "Voicely와 대안",
      "content": [
        "다음 받아쓰기 앱도 디렉터리에 있습니다."
      ],
      "columns": [
        "앱",
        "이럴 때 선택",
        "가격"
      ],
      "rows": [
        {
          "앱": "Voicely",
          "이럴 때 선택": "Mac이나 Windows에서 로컬 모드와 팀 요금제를 함께 원할 때",
          "가격": "부분 유료"
        },
        {
          "앱": "[Amical](/ko/power-local-llm/amical-review)",
          "이럴 때 선택": "로컬 Whisper를 쓰는 무료 오픈소스를 원할 때",
          "가격": "부분 유료"
        },
        {
          "앱": "[Sprich](/ko/power-local-llm/sprich-review)",
          "이럴 때 선택": "별도의 Mac 로컬 버전이 있는 독일 앱을 원할 때",
          "가격": "부분 유료"
        },
        {
          "앱": "[AquaVoice](/ko/power-local-llm/aquavoice-review)",
          "이럴 때 선택": "휴대폰에서도 클라우드 받아쓰기를 원할 때",
          "가격": "부분 유료"
        }
      ]
    },
    "faq": {
      "id": "faq",
      "title": "자주 묻는 질문",
      "faqs": [
        {
          "q": "Voicely는 무료인가요?",
          "a": "체험용입니다. 무료 요금제는 5,000단어에서 끝나며 프라이버시 모드가 없습니다."
        },
        {
          "q": "내 음성을 저장하나요?",
          "a": "개인정보처리방침에 따르면 Voicely 자체는 녹음을 저장하지 않습니다. 클라우드 모드에서는 외부 업체가 음성을 처리합니다."
        },
        {
          "q": "인터넷 없이 프라이버시 모드를 설정할 수 있나요?",
          "a": "아니요. 먼저 로그인하고 로컬 모델을 내려받아야 합니다."
        },
        {
          "q": "Linux나 휴대폰에서 쓸 수 있나요?",
          "a": "이 리뷰에서 확인한 페이지에는 macOS와 Windows만 나옵니다."
        },
        {
          "q": "계약에는 어느 나라 법이 적용되나요?",
          "a": "약관은 독일법을 지정하지만 제공사 RelationFlow Ltd.는 키프로스 파포스에 있습니다."
        }
      ]
    },
    "verdict": {
      "id": "verdict",
      "title": "결론",
      "content": [
        "잘 다듬어진 클라우드 받아쓰기를 쓰되 민감한 글은 기기 내 처리로 바꾸고 싶은 사람에게 맞습니다.",
        "로컬 처리가 목적이라면 유료이고, 확인을 위해 여전히 계정과 인터넷이 필요하며, 무료 요금제로는 시험할 수 없다는 점을 고려하십시오. PromptQuorum은 이 앱을 테스트하지 않았습니다."
      ]
    },
    "sources": {
      "id": "sources",
      "title": "출처",
      "items": [
        "[웹사이트](https://www.voicely.de/en): 홈페이지와 기능.",
        "[프라이버시 모드](https://www.voicely.de/en/privacy-mode): 로컬에서 실행되는 것.",
        "[개인정보처리방침](https://www.voicely.de/en/privacy-policy): 데이터 흐름과 업체.",
        "[가격](https://www.voicely.de/en/pricing): 요금제와 가격.",
        "[이용약관](https://www.voicely.de/en/terms): 무료 분량과 라이선스.",
        "[법적 고지](https://www.voicely.de/en/imprint): 회사 정보."
      ]
    },
    "relatedReading": {
      "id": "related-reading",
      "title": "관련 글",
      "items": [
        "[로컬 음성·오디오 AI 비교](/ko/power-local-llm/local-llm-voice-audio-compared)",
        "[로컬 AI 앱 디렉터리](/ko/directory)"
      ]
    }
  }
},
}
