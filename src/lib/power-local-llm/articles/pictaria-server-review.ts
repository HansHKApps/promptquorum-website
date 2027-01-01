// Pictaria Server Review: self-hosted add-on for the Immich photo library; AI enrichment can use a local model (Ollama, LM Studio, llama.cpp) or a cloud provider
// Slug: pictaria-server-review
// Facts read 2026-12-24 from github.com/pictaria-ai/pictaria-server (README, GitHub API, Releases v1.2.6, SECURITY.md, docs/ENRICH.md, docs/RECOMMENDED-MODELS.md, docs/GETTING-STARTED.md, CHANGELOG) and pictaria.ai (server, privacy, terms, support). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last push and v1.2.6 release both 2026-12-19).
// HQ flag US: the terms (https://pictaria.ai/terms) name AEDR Advisors LLC and a governing-law clause of the State of Wyoming.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/pictaria-server-review-hero-en.webp",
    "title": "Pictaria Server Review: Local AI Photo Tools for Immich",
    "seoTitle": "Pictaria Server Review: Local AI Photo Tools for Immich",
    "intro": "Pictaria Server is an open-source add-on for the Immich photo library that the maker offers free of charge. According to the maker, it runs as one container on your own hardware and offers library statistics, optional AI captions and tags, a review workflow for your best shots and self-updating albums. This review covers what it does, which AI providers it can use, what leaves your network and what to compare it with.",
    "metaDescription": "Add local AI tags, best-shot review and Best-of albums to Immich. Pictaria Server is free, AGPL-3.0, and works with Ollama, LM Studio or llama.cpp.",
    "twitterDescription": "Pictaria Server: local AI tags, best-shot review and Best-of albums for your Immich library.",
    "audience": "Immich users who run their own server and want library statistics, AI tagging, best-shot review and rule-based albums, with the choice of a local or a cloud AI model.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pictaria server review",
    "targetKeywords": [
      "pictaria server review",
      "immich ai tagging",
      "immich smart albums",
      "self hosted photo curation",
      "immich ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pictaria Server adds AI tags and captions to your Immich library with a local model in Ollama, LM Studio or llama.cpp, and builds Best-of albums ranked by your own picks.** According to the maker, it runs as one container on your own hardware; enrichment is optional, and a cloud provider can be chosen instead.",
    "quickAnswerTop": {
      "en": {
        "question": "Does Pictaria Server run its AI locally?",
        "answer": "It can, according to the maker. The maker says Pictaria Server itself runs on your own hardware and is not a cloud service. For AI enrichment you pick the model: according to the maker, Ollama, LM Studio or a llama.cpp server keep photos on infrastructure you operate, while OpenAI, OpenRouter, Venice, Ollama Cloud or Claude receive the images through your own account. The maker says enrichment is off by default.",
        "bullets": [
          "Open source under AGPL-3.0-only and free, according to the maker; one container image for linux/amd64 and linux/arm64, or bare Node.js.",
          "Needs an existing Immich server and API key; releases since 1.3 are tested on Immich 4 and newer.",
          "Built for a trusted home network: one shared password, plain HTTP, and the maker advises against port-forwarding it."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Pictaria Server",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up Pictaria Server",
        "anchor": "setup"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-pictaria-server"
      },
      {
        "label": "AI Providers",
        "anchor": "ai-providers"
      },
      {
        "label": "Hardware Requirements",
        "anchor": "hardware-requirements"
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
            "text": "Pictaria Server is a self-hosted add-on for the Immich photo library with optional AI tagging, offered free by the maker."
          },
          {
            "type": "plain-terms",
            "text": "You run it next to Immich. It reads your library, shows statistics, can ask an AI model to caption and tag photos, helps you pick the best shot of each burst and keeps rule-based albums up to date."
          }
        ],
        "items": [
          "Insights, Enrich, Curate, Smart Albums and a hub for the separate Pictaria Frame app, all in one web dashboard.",
          "AI is optional: the maker says enrichment is off by default and you choose a local or a cloud model.",
          "AGPL-3.0-only licence; the maker says there are no licence keys, feature gates or telemetry.",
          "Version 1.4.0 was released on 31 December 2026.",
          "Access is one shared password; the maker built it as a LAN tool, not for direct internet exposure."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review rests on the repository, documentation and the maker’s website."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Pictaria Server",
        "content": [
          "**Pictaria Server is installed from a Docker Compose file and an .env file holding your Immich address and API key; there is no desktop installer.** The maker pins the release in the image tag; bare Node.js is the alternative."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[pictaria.ai](https://pictaria.ai)"
          },
          {
            "Item": "Quick start",
            "Link": "[Server page](https://pictaria.ai/server)"
          },
          {
            "Item": "Install guide",
            "Link": "[README quick start](https://github.com/pictaria-ai/pictaria-server#quick-start-docker)"
          },
          {
            "Item": "Documentation",
            "Link": "[pictaria.ai/docs](https://pictaria.ai/docs)"
          },
          {
            "Item": "Source code",
            "Link": "[Pictaria Server on GitHub](https://github.com/pictaria-ai/pictaria-server)"
          },
          {
            "Item": "Releases",
            "Link": "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Pictaria privacy policy](https://pictaria.ai/privacy)"
          },
          {
            "Item": "Terms",
            "Link": "[Pictaria terms](https://pictaria.ai/terms)"
          }
        ],
        "note": "Needs a running Immich server and an Immich API key; the docs list 15 permissions to tick for a least-privilege key. Releases ship a container image, not installer files. The terms name AEDR Advisors LLC and a Wyoming governing-law clause. Pictaria Frame, the separate Android photo-frame app, is not covered here."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Pictaria Server",
        "content": [
          "**Docker steps from the [quick start](https://github.com/pictaria-ai/pictaria-server#quick-start-docker) and [first-run checklist](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md).**"
        ],
        "numberedItems": [
          "Create a folder and download docker-compose.yml and .env.example (save it as .env) from the release tag you want.",
          "In .env set IMMICH_BASE_URL, IMMICH_API_KEY and a non-empty APP_PASSWORD.",
          "Run `docker compose pull` and `docker compose up -d`.",
          "Open `http://your-host:4080` and sign in.",
          "In Immich, enable Tags for the account that owns the key.",
          "Optional: choose an AI provider under Settings → AI Providers and start Enrich."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Pictaria Server"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Pictaria Server": "1.4.0"
          },
          {
            "Attribute": "Last updated",
            "Pictaria Server": "31 December 2026"
          },
          {
            "Attribute": "Licence",
            "Pictaria Server": "AGPL-3.0-only"
          },
          {
            "Attribute": "Platform",
            "Pictaria Server": "Docker image (amd64, arm64) or bare Node.js"
          },
          {
            "Attribute": "Runs",
            "Pictaria Server": "Server on your hardware; AI model your choice"
          },
          {
            "Attribute": "AI providers",
            "Pictaria Server": "Ollama, LM Studio, llama.cpp; OpenAI, Claude, others"
          },
          {
            "Attribute": "Hardware",
            "Pictaria Server": "No minimum stated; depends on the AI model"
          },
          {
            "Attribute": "Price",
            "Pictaria Server": "Free, per the maker"
          },
          {
            "Attribute": "Maker",
            "Pictaria Server": "AEDR Advisors LLC, doing business as Pictaria"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pictaria-server",
        "title": "What Pictaria Server Does",
        "content": [
          "**Pictaria Server sits next to Immich, reads its library through an API key and adds five tools in one web dashboard.** Insights shows photos per year, a travel timeline, a people graph and records; Enrich classifies photos with an AI model and can sync AI tags to Immich; Curate groups bursts and near-duplicates into stacks with a suggested keeper; Smart Albums keeps real Immich albums up to date from saved rules.",
          "The same server also drives Pictaria Frame, a separate Android photo-frame app: Frame Remote and Frame Metrics show and control what each frame displays, and Voice handles spoken commands and photo questions for the frame. According to the maker, human decisions always win over AI output.",
          "According to the docs, settings are edited in the web UI without a restart, and all state lives in one data directory with automatic backups. The maker says the project is not affiliated with Immich and that the server only writes the tags, albums and descriptions you switch on."
        ]
      },
      "details": {
        "id": "ai-providers",
        "title": "AI Providers and Setup",
        "content": [
          "**Enrich works with whichever vision model you connect, and the maker documents local and cloud options side by side.** According to the docs, a local server keeps images on infrastructure you operate; a cloud provider receives them under your own account and its terms."
        ],
        "columns": [
          "Provider",
          "Where it runs"
        ],
        "rows": [
          {
            "Provider": "Ollama",
            "Where it runs": "Your machine or server, no key needed"
          },
          {
            "Provider": "LM Studio",
            "Where it runs": "Your own machine"
          },
          {
            "Provider": "llama.cpp / OpenAI-compatible",
            "Where it runs": "A server you choose"
          },
          {
            "Provider": "OpenAI, OpenRouter, Venice",
            "Where it runs": "Cloud, your own API key"
          },
          {
            "Provider": "Ollama Cloud",
            "Where it runs": "Cloud, your own API key"
          },
          {
            "Provider": "Claude (Anthropic)",
            "Where it runs": "Cloud, Console API key with billing"
          }
        ],
        "note": "The maker’s model list names cloud models (Venice, OpenAI) as the starting point on its reference installation and lists LM Studio and Ollama models as local alternatives, without hardware benchmarks."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "columns": [
          "Model",
          "Download",
          "Note"
        ],
        "rows": [
          {
            "Model": "qwen3-vl:8b",
            "Download": "~6 GB",
            "Note": "Tested by the maker"
          },
          {
            "Model": "gemma3:4b",
            "Download": "~3 GB",
            "Note": "Lightest; simpler text"
          },
          {
            "Model": "qwen3-vl:30b",
            "Download": "~19 GB",
            "Note": "48 GB+ unified memory"
          }
        ],
        "note": "The docs state no minimum for the server itself; these are the [Ollama examples](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md#local-ollama-from-zero) for the AI model."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Tag the library overnight.** Run Enrich with a local model; AI tags can sync back to Immich.",
          "**Pick the best burst shot.** Curate groups near-duplicates and suggests a keeper that you confirm.",
          "**A \"Top 50\" album.** A free-text Smart Album in Best of mode ranks hits by your Curate decisions and photo scores ([albums](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ALBUMS.md))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Using 127.0.0.1 for Ollama from Docker.** That is the container itself; the docs give `http://host.docker.internal:11434`.",
          "**Forgetting the Tags switch in Immich.** Key permissions alone are not enough ([checklist](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md)).",
          "**Port-forwarding the server.** It speaks plain HTTP with one password; use a VPN or reverse proxy.",
          "**Upgrading without reading the notes.** Releases move the database schema; check [Upgrading](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/UPGRADING.md)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to the maker, Pictaria Server has no telemetry, analytics or Pictaria-operated cloud service, and it contacts only the services you configure.**"
        ],
        "items": [
          "Your Immich server supplies the photos and, according to the maker, receives only the tags, albums, descriptions or locations you switch on.",
          "Enrich sends the chosen image size to the selected model; with a cloud provider, that provider receives it under your own account.",
          "The spoken Interesting command sends the current photo’s preview, date, location and filename to the voice-answer model you selected, whether or not Enrich is on.",
          "Weather sends a city or US ZIP code to Open-Meteo; optional Geoapify place naming sends coordinates; a text-to-speech provider receives the answer text.",
          "The server speaks plain HTTP with one shared password and no per-user accounts; the maker advises a reverse proxy or VPN instead of port-forwarding.",
          "Running without a password needs an explicit ALLOW_INSECURE_OPEN setting, which the maker calls dangerous; security updates cover the latest release only.",
          "Your library holds photos of other people, and the people features read Immich’s face groups; check your local rules on personal data. This is not legal advice."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pictaria Server vs. Alternatives",
        "content": [
          "These are self-hosted photo tools with local or optional AI."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Pictaria Server",
            "Pick it when": "You already run Immich and want statistics, AI tags, best-shot review and rule-based albums",
            "Price": "Free, per the maker"
          },
          {
            "Tool": "[Immich](/power-local-llm/immich-review)",
            "Pick it when": "You need the photo library itself; Pictaria Server adds to it",
            "Price": "Free"
          },
          {
            "Tool": "[Facet](/power-local-llm/facet-review)",
            "Pick it when": "You want a standalone culling and scoring gallery with on-machine models",
            "Price": "Free"
          },
          {
            "Tool": "[LibrePhotos](/power-local-llm/librephotos-review)",
            "Pick it when": "You want an all-in-one library with built-in on-device AI",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Pictaria Server free?",
            "a": "Yes, according to the maker. The code is AGPL-3.0-only, and the maker says there are no licence keys or feature gates. An optional supporter key adds a badge and is described as a thank-you, not a purchase."
          },
          {
            "q": "Do I need Immich?",
            "a": "Yes. It is a companion for one Immich library. The docs say releases since 1.3 are built and tested for Immich 4 and newer; Immich 2 and 3 still connect but are no longer tested."
          },
          {
            "q": "Does the AI run locally?",
            "a": "Only if you pick a local provider such as Ollama, LM Studio or a llama.cpp server. Cloud providers are supported too, and the maker says AI enrichment is off by default."
          },
          {
            "q": "Can I use it away from home?",
            "a": "The maker built it for a trusted LAN or VPN and advises against port-forwarding. Use an HTTPS reverse proxy or a tunnel such as Tailscale or WireGuard."
          },
          {
            "q": "What hardware does it need?",
            "a": "The documentation states no minimum for the server itself. The requirement depends on the AI model you connect, so a local vision model sets it."
          },
          {
            "q": "Is the Android app included?",
            "a": "No. Pictaria Frame is a separate photo-frame app on Google Play, which the maker describes as a one-time unlock without subscription. This review covers the server only."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Pictaria Server suits Immich users who run their own server and want statistics, best-shot review and rule-based albums, with the freedom to keep AI on a local model or use a cloud one.",
          "The reservations: it needs an existing Immich server, it is a LAN tool with one shared password, local AI has to be set up by you while the maker’s own model list names cloud models as its starting point, and the repository was created in August 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/pictaria-ai/pictaria-server) — features, install steps and the privacy section.",
          "[Server page](https://pictaria.ai/server) — modules and the Docker quick start.",
          "[Pictaria privacy policy](https://pictaria.ai/privacy) — what the server sends where, and who operates it.",
          "[Pictaria terms](https://pictaria.ai/terms) — licence pointer, governing law and the supporter programme.",
          "[docs/ENRICH.md](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md) — providers, local and cloud.",
          "[SECURITY.md](https://github.com/pictaria-ai/pictaria-server/blob/main/SECURITY.md) — threat model and supported versions.",
          "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases) — version 1.4.0 and the container note."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local AI App Directory](/directory) — more local AI tools.",
          "[Image and Video Tools Compared](/power-local-llm/local-llm-images-video-compared) — the category comparison for image and video tools."
        ]
      }
    },
    "nugget": {
      "angle": "local-model AI tags and Best-of albums on top of an Immich library",
      "fact": "Pictaria Server can enrich Immich photos with a local model (Ollama, LM Studio, llama.cpp) and rank Best-of Smart Albums by the user’s Curate decisions and photo scores.",
      "sourceUrl": "https://github.com/pictaria-ai/pictaria-server",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/pictaria-server-review-hero-de.webp",
    "title": "Pictaria Server Review: Lokale KI-Fototools für Immich",
    "seoTitle": "Pictaria Server Review: Lokale KI-Fototools für Immich",
    "intro": "Pictaria Server ist eine Open-Source-Erweiterung für die Fotobibliothek Immich, die der Hersteller kostenlos anbietet. Laut Hersteller läuft sie als ein Container auf Ihrer eigenen Hardware und bietet Bibliotheksstatistiken, optionale KI-Bildbeschreibungen und -Tags, einen Prüfablauf für Ihre besten Aufnahmen und sich selbst aktualisierende Alben. Diese Rezension zeigt, was es kann, welche KI-Anbieter möglich sind, was Ihr Netzwerk verlässt und womit Sie es vergleichen sollten.",
    "metaDescription": "Lokale KI-Tags, Bestfoto-Auswahl und Best-of-Alben für Immich. Pictaria Server ist kostenlos (AGPL-3.0), mit Ollama, LM Studio oder llama.cpp.",
    "twitterDescription": "Pictaria Server: lokale KI-Tags, Bestfoto-Auswahl und Best-of-Alben für Ihre Immich-Bibliothek.",
    "audience": "Immich-Nutzer mit eigenem Server, die Bibliotheksstatistiken, KI-Tagging, Bestbild-Auswahl und regelbasierte Alben wollen und ein lokales oder ein Cloud-KI-Modell wählen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pictaria server review",
    "targetKeywords": [
      "pictaria server test",
      "immich ki tagging",
      "immich smart albums",
      "selbst gehostete foto kuratierung",
      "immich ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pictaria Server ergänzt Ihre Immich-Bibliothek mit einem lokalen Modell in Ollama, LM Studio oder llama.cpp um KI-Tags und Bildbeschreibungen und baut Best-of-Alben nach Ihrer eigenen Auswahl.** Laut Hersteller läuft er als ein Container auf eigener Hardware; die KI-Anreicherung ist optional, ein Cloud-Anbieter ist ebenfalls wählbar.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft die KI von Pictaria Server lokal?",
        "answer": "Das kann sie, laut Hersteller. Laut Hersteller läuft Pictaria Server selbst auf Ihrer eigenen Hardware und ist kein Cloud-Dienst. Das Modell für die KI-Anreicherung wählen Sie selbst: Ollama, LM Studio oder ein llama.cpp-Server halten laut Hersteller die Fotos in einer Infrastruktur, die Sie betreiben, während OpenAI, OpenRouter, Venice, Ollama Cloud oder Claude die Bilder über Ihr eigenes Konto erhalten. Laut Hersteller ist die Anreicherung standardmäßig ausgeschaltet.",
        "bullets": [
          "Quelloffen unter AGPL-3.0-only und laut Hersteller kostenlos; ein Container-Image für linux/amd64 und linux/arm64 oder Node.js direkt.",
          "Braucht einen vorhandenen Immich-Server und API-Schlüssel; Versionen ab 1.3 sind mit Immich 4 und neuer getestet.",
          "Für ein vertrauenswürdiges Heimnetz gebaut: ein gemeinsames Passwort, einfaches HTTP, und der Hersteller rät von Portweiterleitung ab."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Pictaria Server herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Pictaria Server einrichten",
        "anchor": "setup"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was es kann",
        "anchor": "what-is-pictaria-server"
      },
      {
        "label": "KI-Anbieter",
        "anchor": "ai-providers"
      },
      {
        "label": "Hardware-Anforderungen",
        "anchor": "hardware-requirements"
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
        "label": "Weiterführende Artikel",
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
            "text": "Pictaria Server ist eine selbst gehostete Erweiterung für die Fotobibliothek Immich mit optionalem KI-Tagging, die der Hersteller kostenlos anbietet."
          },
          {
            "type": "plain-terms",
            "text": "Sie betreiben es neben Immich. Es liest Ihre Bibliothek, zeigt Statistiken, kann ein KI-Modell Fotos beschreiben und taggen lassen, hilft bei der Wahl der besten Aufnahme jeder Serie und hält regelbasierte Alben aktuell."
          }
        ],
        "items": [
          "Insights, Enrich, Curate, Smart Albums und eine Zentrale für die separate App Pictaria Frame in einem Web-Dashboard.",
          "KI ist optional: Laut Hersteller ist die Anreicherung standardmäßig aus, und Sie wählen ein lokales oder ein Cloud-Modell.",
          "Lizenz AGPL-3.0-only; laut Hersteller gibt es keine Lizenzschlüssel, Funktionssperren oder Telemetrie.",
          "Version 1.4.0 erschien am 31. Dezember 2026.",
          "Der Zugang läuft über ein gemeinsames Passwort; der Hersteller hat es als LAN-Werkzeug gebaut, nicht für direkten Internetzugriff."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst getestet: Diese Rezension stützt sich auf Repository, Dokumentation und Website des Herstellers."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Pictaria Server herunterladen",
        "content": [
          "**Pictaria Server wird mit einer Docker-Compose-Datei und einer .env-Datei mit Ihrer Immich-Adresse und Ihrem API-Schlüssel installiert; einen Desktop-Installer gibt es nicht.** Der Hersteller legt die Version im Image-Tag fest; Node.js direkt ist die Alternative."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[pictaria.ai](https://pictaria.ai)"
          },
          {
            "Eintrag": "Schnellstart",
            "Link": "[Server-Seite](https://pictaria.ai/server)"
          },
          {
            "Eintrag": "Installationsanleitung",
            "Link": "[Schnellstart in der README](https://github.com/pictaria-ai/pictaria-server#quick-start-docker)"
          },
          {
            "Eintrag": "Dokumentation",
            "Link": "[pictaria.ai/docs](https://pictaria.ai/docs)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[Pictaria Server auf GitHub](https://github.com/pictaria-ai/pictaria-server)"
          },
          {
            "Eintrag": "Releases",
            "Link": "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases)"
          },
          {
            "Eintrag": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung von Pictaria](https://pictaria.ai/privacy)"
          },
          {
            "Eintrag": "Nutzungsbedingungen",
            "Link": "[Bedingungen von Pictaria](https://pictaria.ai/terms)"
          }
        ],
        "note": "Braucht einen laufenden Immich-Server und einen Immich-API-Schlüssel; die Doku nennt 15 Berechtigungen für einen Schlüssel mit minimalen Rechten. Die Releases enthalten ein Container-Image, keine Installer-Dateien. Die Bedingungen nennen AEDR Advisors LLC und eine Gerichtsstandklausel nach dem Recht von Wyoming. Pictaria Frame, die separate Android-App für digitale Bilderrahmen, wird hier nicht behandelt."
      },
      "setup": {
        "id": "setup",
        "title": "Pictaria Server einrichten",
        "content": [
          "**Docker-Schritte aus [Schnellstart](https://github.com/pictaria-ai/pictaria-server#quick-start-docker) und [Erststart-Checkliste](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md).**"
        ],
        "numberedItems": [
          "Ordner anlegen und docker-compose.yml sowie .env.example (als .env speichern) vom gewünschten Release-Tag laden.",
          "In .env IMMICH_BASE_URL, IMMICH_API_KEY und ein nicht leeres APP_PASSWORD setzen.",
          "`docker compose pull` und `docker compose up -d` ausführen.",
          "`http://ihr-host:4080` öffnen und anmelden.",
          "In Immich die Tags-Funktion für das Konto des Schlüssels aktivieren.",
          "Optional: unter Settings → AI Providers einen KI-Anbieter wählen und Enrich starten."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Pictaria Server"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Pictaria Server": "1.4.0"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Pictaria Server": "31. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "Pictaria Server": "AGPL-3.0-only"
          },
          {
            "Merkmal": "Plattform",
            "Pictaria Server": "Docker-Image (amd64, arm64) oder Node.js direkt"
          },
          {
            "Merkmal": "Läuft auf",
            "Pictaria Server": "Server auf Ihrer Hardware; KI-Modell nach Wahl"
          },
          {
            "Merkmal": "KI-Anbieter",
            "Pictaria Server": "Ollama, LM Studio, llama.cpp; OpenAI, Claude, weitere"
          },
          {
            "Merkmal": "Hardware",
            "Pictaria Server": "Kein Minimum genannt; hängt vom KI-Modell ab"
          },
          {
            "Merkmal": "Preis",
            "Pictaria Server": "Kostenlos, laut Hersteller"
          },
          {
            "Merkmal": "Hersteller",
            "Pictaria Server": "AEDR Advisors LLC, handelnd als Pictaria"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pictaria-server",
        "title": "Was Pictaria Server kann",
        "content": [
          "**Pictaria Server steht neben Immich, liest dessen Bibliothek über einen API-Schlüssel und ergänzt fünf Werkzeuge in einem Web-Dashboard.** Insights zeigt Fotos pro Jahr, eine Reise-Zeitleiste, einen Personengraphen und Rekorde; Enrich klassifiziert Fotos mit einem KI-Modell und kann KI-Tags nach Immich übertragen; Curate fasst Serienbilder und Beinahe-Duplikate zu Stapeln mit einem Vorschlag für die beste Aufnahme zusammen; Smart Albums hält echte Immich-Alben anhand gespeicherter Regeln aktuell.",
          "Derselbe Server steuert auch Pictaria Frame, eine separate Android-App für Bilderrahmen: Frame Remote und Frame Metrics zeigen und steuern, was jeder Rahmen anzeigt, und Voice verarbeitet gesprochene Befehle und Fragen zu Fotos für den Rahmen. Laut Hersteller haben menschliche Entscheidungen immer Vorrang vor KI-Ergebnissen.",
          "Laut Dokumentation ändern Sie Einstellungen in der Web-Oberfläche ohne Neustart, und der gesamte Zustand liegt in einem Datenverzeichnis mit automatischen Sicherungen. Der Hersteller sagt, das Projekt sei nicht mit Immich verbunden und der Server schreibe nur die Tags, Alben und Beschreibungen, die Sie aktivieren."
        ]
      },
      "details": {
        "id": "ai-providers",
        "title": "KI-Anbieter und Einrichtung",
        "content": [
          "**Enrich funktioniert mit jedem Vision-Modell, das Sie anbinden, und der Hersteller dokumentiert lokale und Cloud-Optionen nebeneinander.** Laut Dokumentation hält ein lokaler Server Bilder in einer Infrastruktur, die Sie betreiben; ein Cloud-Anbieter erhält sie über Ihr eigenes Konto und nach seinen Bedingungen."
        ],
        "columns": [
          "Anbieter",
          "Wo es läuft"
        ],
        "rows": [
          {
            "Anbieter": "Ollama",
            "Wo es läuft": "Ihr Rechner oder Server, kein Schlüssel nötig"
          },
          {
            "Anbieter": "LM Studio",
            "Wo es läuft": "Ihr eigener Rechner"
          },
          {
            "Anbieter": "llama.cpp / OpenAI-kompatibel",
            "Wo es läuft": "Ein Server Ihrer Wahl"
          },
          {
            "Anbieter": "OpenAI, OpenRouter, Venice",
            "Wo es läuft": "Cloud, eigener API-Schlüssel"
          },
          {
            "Anbieter": "Ollama Cloud",
            "Wo es läuft": "Cloud, eigener API-Schlüssel"
          },
          {
            "Anbieter": "Claude (Anthropic)",
            "Wo es läuft": "Cloud, Console-API-Schlüssel mit Abrechnung"
          }
        ],
        "note": "Die Modellliste des Herstellers nennt Cloud-Modelle (Venice, OpenAI) als Ausgangspunkt seiner Referenzinstallation und führt Modelle für LM Studio und Ollama als lokale Alternativen auf, ohne Hardware-Benchmarks."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "columns": [
          "Modell",
          "Download",
          "Hinweis"
        ],
        "rows": [
          {
            "Modell": "qwen3-vl:8b",
            "Download": "~6 GB",
            "Hinweis": "Vom Hersteller getestet"
          },
          {
            "Modell": "gemma3:4b",
            "Download": "~3 GB",
            "Hinweis": "Am leichtesten; einfachere Texte"
          },
          {
            "Modell": "qwen3-vl:30b",
            "Download": "~19 GB",
            "Hinweis": "Ab 48 GB Unified Memory"
          }
        ],
        "note": "Für den Server selbst nennt die Doku kein Minimum; dies sind die [Ollama-Beispiele](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md#local-ollama-from-zero) für das KI-Modell."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Bibliothek über Nacht taggen.** Enrich mit lokalem Modell starten; KI-Tags lassen sich nach Immich synchronisieren.",
          "**Bestes Serienfoto wählen.** Curate gruppiert Beinahe-Duplikate und schlägt ein Foto vor, das Sie bestätigen.",
          "**Ein „Top 50“-Album.** Ein Freitext-Smart-Album im Best-of-Modus ordnet Treffer nach Ihren Curate-Entscheidungen und Fotobewertungen ([Alben](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ALBUMS.md))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Aus Docker 127.0.0.1 für Ollama eintragen.** Das ist der Container selbst; die Doku nennt `http://host.docker.internal:11434`.",
          "**Den Tags-Schalter in Immich vergessen.** Schlüsselrechte allein reichen nicht ([Checkliste](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md)).",
          "**Den Server per Portfreigabe ins Netz stellen.** Er spricht unverschlüsseltes HTTP mit einem Passwort; nutzen Sie VPN oder Reverse Proxy.",
          "**Ohne Blick in die Hinweise aktualisieren.** Releases ändern das Datenbankschema; siehe [Upgrading](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/UPGRADING.md)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Hersteller hat Pictaria Server weder Telemetrie noch Analysefunktionen noch einen von Pictaria betriebenen Cloud-Dienst und kontaktiert nur die Dienste, die Sie einrichten.**"
        ],
        "items": [
          "Ihr Immich-Server liefert die Fotos und erhält laut Hersteller nur die Tags, Alben, Beschreibungen oder Orte, die Sie aktivieren.",
          "Enrich sendet die gewählte Bildgröße an das ausgewählte Modell; bei einem Cloud-Anbieter erhält dieser sie über Ihr eigenes Konto.",
          "Der gesprochene Befehl „Interesting“ sendet Vorschaubild, Datum, Ort und Dateiname des aktuellen Fotos an das gewählte Sprachantwort-Modell, unabhängig davon, ob Enrich an ist.",
          "Das Wetter sendet eine Stadt oder US-Postleitzahl an Open-Meteo; die optionale Ortsbenennung über Geoapify sendet Koordinaten; ein Text-to-Speech-Anbieter erhält den Antworttext.",
          "Der Server spricht einfaches HTTP mit einem gemeinsamen Passwort und ohne Benutzerkonten; der Hersteller rät zu Reverse-Proxy oder VPN statt Portweiterleitung.",
          "Der Betrieb ohne Passwort erfordert die ausdrückliche Einstellung ALLOW_INSECURE_OPEN, die der Hersteller als gefährlich bezeichnet; Sicherheitsupdates gibt es nur für das neueste Release.",
          "Ihre Bibliothek enthält Fotos anderer Personen, und die Personenfunktionen lesen die Gesichtsgruppen von Immich; prüfen Sie die Regeln zu personenbezogenen Daten an Ihrem Wohnort. Das ist keine Rechtsberatung."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pictaria Server im Vergleich zu Alternativen",
        "content": [
          "Das sind selbst gehostete Fototools mit lokaler oder optionaler KI."
        ],
        "columns": [
          "Werkzeug",
          "Wählen Sie es, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Pictaria Server",
            "Wählen Sie es, wenn": "Sie betreiben bereits Immich und wollen Statistiken, KI-Tags, Bestbild-Auswahl und regelbasierte Alben",
            "Preis": "Kostenlos, laut Hersteller"
          },
          {
            "Werkzeug": "[Immich](/de/power-local-llm/immich-review)",
            "Wählen Sie es, wenn": "Sie brauchen die Fotobibliothek selbst; Pictaria Server ergänzt sie",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Facet](/de/power-local-llm/facet-review)",
            "Wählen Sie es, wenn": "Sie wollen eine eigenständige Galerie zum Bewerten und Aussortieren mit Modellen auf dem eigenen Rechner",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[LibrePhotos](/de/power-local-llm/librephotos-review)",
            "Wählen Sie es, wenn": "Sie wollen eine Komplettbibliothek mit eingebauter KI auf dem eigenen Gerät",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufig gestellte Fragen",
        "faqs": [
          {
            "q": "Ist Pictaria Server kostenlos?",
            "a": "Ja, laut Hersteller. Der Code steht unter AGPL-3.0-only, und laut Hersteller gibt es keine Lizenzschlüssel oder Funktionssperren. Ein optionaler Unterstützerschlüssel schaltet ein Abzeichen frei und wird als Dankeschön beschrieben, nicht als Kauf."
          },
          {
            "q": "Brauche ich Immich?",
            "a": "Ja. Er ist ein Begleiter für eine Immich-Bibliothek. Laut Dokumentation sind Versionen ab 1.3 für Immich 4 und neuer gebaut und getestet; Immich 2 und 3 verbinden noch, werden aber nicht mehr getestet."
          },
          {
            "q": "Läuft die KI lokal?",
            "a": "Nur wenn Sie einen lokalen Anbieter wie Ollama, LM Studio oder einen llama.cpp-Server wählen. Cloud-Anbieter werden ebenfalls unterstützt, und laut Hersteller ist die KI-Anreicherung standardmäßig aus."
          },
          {
            "q": "Kann ich es von unterwegs nutzen?",
            "a": "Der Hersteller hat es für ein vertrauenswürdiges LAN oder VPN gebaut und rät von Portweiterleitung ab. Nutzen Sie einen HTTPS-Reverse-Proxy oder einen Tunnel wie Tailscale oder WireGuard."
          },
          {
            "q": "Welche Hardware braucht es?",
            "a": "Die Dokumentation nennt für den Server selbst kein Minimum. Der Bedarf hängt vom angebundenen KI-Modell ab, ein lokales Vision-Modell bestimmt ihn also."
          },
          {
            "q": "Ist die Android-App enthalten?",
            "a": "Nein. Pictaria Frame ist eine separate App für Bilderrahmen bei Google Play, die der Hersteller als einmalige Freischaltung ohne Abo beschreibt. Diese Rezension behandelt nur den Server."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Pictaria Server eignet sich für Immich-Nutzer mit eigenem Server, die Statistiken, Bestbild-Auswahl und regelbasierte Alben wollen und die KI auf einem lokalen Modell halten oder ein Cloud-Modell nutzen können.",
          "Die Vorbehalte: Es braucht einen vorhandenen Immich-Server, es ist ein LAN-Werkzeug mit einem gemeinsamen Passwort, lokale KI müssen Sie selbst einrichten, während die Modellliste des Herstellers Cloud-Modelle als Ausgangspunkt nennt, und das Repository wurde im August 2026 angelegt."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub README](https://github.com/pictaria-ai/pictaria-server) — Funktionen, Installationsschritte und Datenschutzabschnitt.",
          "[Server-Seite](https://pictaria.ai/server) — Module und Docker-Schnellstart.",
          "[Datenschutzerklärung von Pictaria](https://pictaria.ai/privacy) — was der Server wohin sendet und wer ihn betreibt.",
          "[Bedingungen von Pictaria](https://pictaria.ai/terms) — Lizenzhinweis, anwendbares Recht und Unterstützerprogramm.",
          "[docs/ENRICH.md](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md) — Anbieter, lokal und Cloud.",
          "[SECURITY.md](https://github.com/pictaria-ai/pictaria-server/blob/main/SECURITY.md) — Bedrohungsmodell und unterstützte Versionen.",
          "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases) — Version 1.4.0 und Hinweis zum Container."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterführende Artikel",
        "items": [
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge.",
          "[Bild- und Videowerkzeuge im Vergleich](/de/power-local-llm/local-llm-images-video-compared) — der Kategorievergleich für Bild- und Videowerkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/pictaria-server-review-hero-es.webp",
    "title": "Reseña de Pictaria Server: fotos con IA local en Immich",
    "seoTitle": "Reseña de Pictaria Server: fotos con IA local en Immich",
    "intro": "Pictaria Server es un complemento de código abierto para la fototeca Immich que el responsable ofrece gratis. Según el responsable, se ejecuta como un contenedor en tu propio hardware y ofrece estadísticas de la biblioteca, descripciones y etiquetas con IA opcionales, un flujo de revisión para tus mejores fotos y álbumes que se actualizan solos. Este análisis explica qué hace, qué proveedores de IA admite, qué sale de tu red y con qué compararlo.",
    "metaDescription": "Etiquetas con IA local, mejor foto y álbumes Best-of para Immich. Pictaria Server es gratis (AGPL-3.0) y usa Ollama, LM Studio o llama.cpp.",
    "twitterDescription": "Pictaria Server: etiquetas con IA local, revisión de mejores fotos y álbumes Best-of para Immich.",
    "audience": "Usuarios de Immich con servidor propio que quieren estadísticas de la biblioteca, etiquetado con IA, revisión de las mejores fotos y álbumes basados en reglas, con la opción de un modelo de IA local o en la nube.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pictaria server review",
    "targetKeywords": [
      "pictaria server análisis",
      "immich etiquetado ia",
      "immich smart albums",
      "curación de fotos autoalojada",
      "immich ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pictaria Server añade a tu biblioteca Immich etiquetas y descripciones con un modelo local en Ollama, LM Studio o llama.cpp, y crea álbumes Best-of ordenados según tus elecciones.** Según el responsable, funciona en un solo contenedor en tu propio hardware; el enriquecimiento es opcional y también puede elegirse un proveedor en la nube.",
    "quickAnswerTop": {
      "es": {
        "question": "¿La IA de Pictaria Server se ejecuta en local?",
        "answer": "Puede hacerlo, según el responsable. El responsable indica que Pictaria Server en sí se ejecuta en tu propio hardware y no es un servicio en la nube. Para el enriquecimiento con IA eliges el modelo: según el responsable, Ollama, LM Studio o un servidor llama.cpp mantienen las fotos en una infraestructura que gestionas tú, mientras que OpenAI, OpenRouter, Venice, Ollama Cloud o Claude reciben las imágenes a través de tu propia cuenta. El responsable indica que el enriquecimiento viene desactivado por defecto.",
        "bullets": [
          "Código abierto con AGPL-3.0-only y gratis, según el responsable; una imagen de contenedor para linux/amd64 y linux/arm64, o Node.js directamente.",
          "Necesita un servidor Immich y una clave de API; las versiones desde la 1.3 se prueban con Immich 4 o posterior.",
          "Pensado para una red doméstica de confianza: una contraseña compartida, HTTP sin cifrar, y el responsable desaconseja abrir puertos a internet."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Cómo obtener Pictaria Server",
        "anchor": "get-it"
      },
      {
        "label": "Cómo instalar Pictaria Server",
        "anchor": "setup"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-pictaria-server"
      },
      {
        "label": "Proveedores de IA",
        "anchor": "ai-providers"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
        "label": "Privacidad y límites",
        "anchor": "privacy"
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
            "text": "Pictaria Server es un complemento autoalojado para la fototeca Immich con etiquetado con IA opcional, que el responsable ofrece gratis."
          },
          {
            "type": "plain-terms",
            "text": "Lo ejecutas junto a Immich. Lee tu biblioteca, muestra estadísticas, puede pedir a un modelo de IA que describa y etiquete fotos, te ayuda a elegir la mejor foto de cada ráfaga y mantiene al día álbumes basados en reglas."
          }
        ],
        "items": [
          "Insights, Enrich, Curate, Smart Albums y un centro para la app independiente Pictaria Frame, todo en un panel web.",
          "La IA es opcional: según el responsable, el enriquecimiento viene desactivado por defecto y tú eliges un modelo local o en la nube.",
          "Licencia AGPL-3.0-only; el responsable indica que no hay claves de licencia, funciones bloqueadas ni telemetría.",
          "La versión 1.4.0 se publicó el 31 de diciembre de 2026.",
          "El acceso es una contraseña compartida; el responsable lo diseñó como herramienta de red local, no para exponerlo directamente a internet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No probado en la práctica: esta reseña se basa en el repositorio, la documentación y la web del responsable."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtener Pictaria Server",
        "content": [
          "**Pictaria Server se instala con un archivo Docker Compose y un archivo .env con la dirección de tu Immich y tu clave de API; no hay instalador de escritorio.** El responsable fija la versión en la etiqueta de la imagen; Node.js directo es la alternativa."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[pictaria.ai](https://pictaria.ai)"
          },
          {
            "Elemento": "Inicio rápido",
            "Enlace": "[Página del servidor](https://pictaria.ai/server)"
          },
          {
            "Elemento": "Guía de instalación",
            "Enlace": "[Inicio rápido del README](https://github.com/pictaria-ai/pictaria-server#quick-start-docker)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[pictaria.ai/docs](https://pictaria.ai/docs)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Pictaria Server en GitHub](https://github.com/pictaria-ai/pictaria-server)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad de Pictaria](https://pictaria.ai/privacy)"
          },
          {
            "Elemento": "Términos",
            "Enlace": "[Términos de Pictaria](https://pictaria.ai/terms)"
          }
        ],
        "note": "Necesita un servidor Immich en marcha y una clave de API de Immich; la documentación enumera 15 permisos para una clave con privilegios mínimos. Las versiones incluyen una imagen de contenedor, no instaladores. Los términos nombran a AEDR Advisors LLC y una cláusula de ley aplicable de Wyoming. Pictaria Frame, la app de marco de fotos para Android, es independiente y no se cubre aquí."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Pictaria Server",
        "content": [
          "**Pasos con Docker según el [inicio rápido](https://github.com/pictaria-ai/pictaria-server#quick-start-docker) y la [lista de primer arranque](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md).**"
        ],
        "numberedItems": [
          "Crea una carpeta y descarga docker-compose.yml y .env.example (guárdalo como .env) de la etiqueta de versión elegida.",
          "En .env define IMMICH_BASE_URL, IMMICH_API_KEY y un APP_PASSWORD no vacío.",
          "Ejecuta `docker compose pull` y `docker compose up -d`.",
          "Abre `http://tu-host:4080` e inicia sesión.",
          "En Immich, activa las etiquetas en la cuenta dueña de la clave.",
          "Opcional: elige un proveedor de IA en Settings → AI Providers e inicia Enrich."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Característica",
          "Pictaria Server"
        ],
        "rows": [
          {
            "Característica": "Versión",
            "Pictaria Server": "1.4.0"
          },
          {
            "Característica": "Última actualización",
            "Pictaria Server": "31 de diciembre de 2026"
          },
          {
            "Característica": "Licencia",
            "Pictaria Server": "AGPL-3.0-only"
          },
          {
            "Característica": "Plataforma",
            "Pictaria Server": "Imagen Docker (amd64, arm64) o Node.js directo"
          },
          {
            "Característica": "Se ejecuta en",
            "Pictaria Server": "Servidor en tu hardware; modelo de IA a tu elección"
          },
          {
            "Característica": "Proveedores de IA",
            "Pictaria Server": "Ollama, LM Studio, llama.cpp; OpenAI, Claude, otros"
          },
          {
            "Característica": "Hardware",
            "Pictaria Server": "Sin mínimo indicado; depende del modelo de IA"
          },
          {
            "Característica": "Precio",
            "Pictaria Server": "Gratis, según el responsable"
          },
          {
            "Característica": "Responsable",
            "Pictaria Server": "AEDR Advisors LLC, que opera como Pictaria"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pictaria-server",
        "title": "Qué hace Pictaria Server",
        "content": [
          "**Pictaria Server se instala junto a Immich, lee su biblioteca mediante una clave de API y añade cinco herramientas en un panel web.** Insights muestra fotos por año, una cronología de viajes, un grafo de personas y récords; Enrich clasifica fotos con un modelo de IA y puede sincronizar etiquetas de IA con Immich; Curate agrupa ráfagas y casi duplicados en pilas con una foto sugerida; Smart Albums mantiene al día álbumes reales de Immich a partir de reglas guardadas.",
          "El mismo servidor también gestiona Pictaria Frame, una app independiente de marco de fotos para Android: Frame Remote y Frame Metrics muestran y controlan lo que enseña cada marco, y Voice atiende comandos hablados y preguntas sobre fotos del marco. Según el responsable, las decisiones humanas siempre prevalecen sobre el resultado de la IA.",
          "Según la documentación, los ajustes se editan en la interfaz web sin reiniciar, y todo el estado vive en un directorio de datos con copias de seguridad automáticas. El responsable indica que el proyecto no está afiliado a Immich y que el servidor solo escribe las etiquetas, los álbumes y las descripciones que activas."
        ]
      },
      "details": {
        "id": "ai-providers",
        "title": "Proveedores de IA y configuración",
        "content": [
          "**Enrich funciona con el modelo de visión que conectes, y el responsable documenta las opciones locales y en la nube una junto a otra.** Según la documentación, un servidor local mantiene las imágenes en una infraestructura que gestionas tú; un proveedor en la nube las recibe con tu propia cuenta y bajo sus condiciones."
        ],
        "columns": [
          "Proveedor",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Proveedor": "Ollama",
            "Dónde se ejecuta": "Tu equipo o servidor, sin clave"
          },
          {
            "Proveedor": "LM Studio",
            "Dónde se ejecuta": "Tu propio equipo"
          },
          {
            "Proveedor": "llama.cpp / compatible con OpenAI",
            "Dónde se ejecuta": "Un servidor que elijas"
          },
          {
            "Proveedor": "OpenAI, OpenRouter, Venice",
            "Dónde se ejecuta": "Nube, tu propia clave de API"
          },
          {
            "Proveedor": "Ollama Cloud",
            "Dónde se ejecuta": "Nube, tu propia clave de API"
          },
          {
            "Proveedor": "Claude (Anthropic)",
            "Dónde se ejecuta": "Nube, clave de API de Console con facturación"
          }
        ],
        "note": "La lista de modelos del responsable nombra modelos en la nube (Venice, OpenAI) como punto de partida de su instalación de referencia y enumera modelos de LM Studio y Ollama como alternativas locales, sin pruebas de rendimiento de hardware."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "columns": [
          "Modelo",
          "Descarga",
          "Nota"
        ],
        "rows": [
          {
            "Modelo": "qwen3-vl:8b",
            "Descarga": "~6 GB",
            "Nota": "Probado por el responsable"
          },
          {
            "Modelo": "gemma3:4b",
            "Descarga": "~3 GB",
            "Nota": "El más ligero; textos simples"
          },
          {
            "Modelo": "qwen3-vl:30b",
            "Descarga": "~19 GB",
            "Nota": "48 GB o más de memoria unificada"
          }
        ],
        "note": "La documentación no fija un mínimo para el servidor; estos son los [ejemplos con Ollama](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md#local-ollama-from-zero) para el modelo de IA."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Etiquetar la biblioteca de noche.** Ejecuta Enrich con un modelo local; las etiquetas pueden volver a Immich.",
          "**Elegir la mejor de una ráfaga.** Curate agrupa casi duplicados y propone una foto que tú confirmas.",
          "**Un álbum «Top 50».** Un Smart Album de texto libre en modo Best of ordena los resultados según tus decisiones de Curate y las puntuaciones ([álbumes](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ALBUMS.md))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Poner 127.0.0.1 para Ollama desde Docker.** Es el propio contenedor; la documentación indica `http://host.docker.internal:11434`.",
          "**Olvidar activar Tags en Immich.** Los permisos de la clave no bastan ([lista](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md)).",
          "**Abrir un puerto al servidor.** Usa HTTP sin cifrar con una contraseña; usa una VPN o un proxy inverso.",
          "**Actualizar sin leer las notas.** Las versiones cambian el esquema de la base; mira [Upgrading](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/UPGRADING.md)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según el responsable, Pictaria Server no tiene telemetría, analíticas ni un servicio en la nube operado por Pictaria, y solo contacta con los servicios que configuras.**"
        ],
        "items": [
          "Tu servidor Immich aporta las fotos y, según el responsable, solo recibe las etiquetas, los álbumes, las descripciones o las ubicaciones que activas.",
          "Enrich envía el tamaño de imagen elegido al modelo seleccionado; con un proveedor en la nube, este lo recibe a través de tu propia cuenta.",
          "El comando hablado Interesting envía la vista previa, la fecha, la ubicación y el nombre de archivo de la foto actual al modelo de respuesta por voz que elegiste, esté Enrich activado o no.",
          "El tiempo envía una ciudad o un código postal de EE. UU. a Open-Meteo; el nombre de lugar opcional con Geoapify envía coordenadas; un proveedor de texto a voz recibe el texto de la respuesta.",
          "El servidor usa HTTP sin cifrar con una contraseña compartida y sin cuentas de usuario; el responsable aconseja un proxy inverso o una VPN en lugar de abrir puertos.",
          "Funcionar sin contraseña exige el ajuste explícito ALLOW_INSECURE_OPEN, que el responsable califica de peligroso; las actualizaciones de seguridad cubren solo la última versión.",
          "Tu biblioteca contiene fotos de otras personas y las funciones de personas leen los grupos de caras de Immich; consulta las normas de tu país sobre datos personales. Esto no es asesoramiento jurídico."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pictaria Server frente a las alternativas",
        "content": [
          "Son herramientas de fotos autoalojadas con IA local u opcional."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Pictaria Server",
            "Elígela si": "Ya usas Immich y quieres estadísticas, etiquetas con IA, revisión de mejores fotos y álbumes basados en reglas",
            "Precio": "Gratis, según el responsable"
          },
          {
            "Herramienta": "[Immich](/es/power-local-llm/immich-review)",
            "Elígela si": "Necesitas la propia fototeca; Pictaria Server la complementa",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Facet](/es/power-local-llm/facet-review)",
            "Elígela si": "Quieres una galería independiente para puntuar y seleccionar con modelos en tu equipo",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[LibrePhotos](/es/power-local-llm/librephotos-review)",
            "Elígela si": "Quieres una fototeca todo en uno con IA integrada en tu equipo",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Pictaria Server es gratis?",
            "a": "Sí, según el responsable. El código es AGPL-3.0-only y, según el responsable, no hay claves de licencia ni funciones bloqueadas. Una clave de colaborador opcional añade una insignia y se describe como un agradecimiento, no como una compra."
          },
          {
            "q": "¿Necesito Immich?",
            "a": "Sí. Es un complemento de una biblioteca Immich. Según la documentación, las versiones desde la 1.3 se crean y prueban para Immich 4 o posterior; Immich 2 y 3 aún conectan, pero ya no se prueban."
          },
          {
            "q": "¿La IA se ejecuta en local?",
            "a": "Solo si eliges un proveedor local como Ollama, LM Studio o un servidor llama.cpp. También admite proveedores en la nube, y el responsable indica que el enriquecimiento con IA viene desactivado por defecto."
          },
          {
            "q": "¿Puedo usarlo fuera de casa?",
            "a": "El responsable lo diseñó para una red local o VPN de confianza y desaconseja abrir puertos. Usa un proxy inverso HTTPS o un túnel como Tailscale o WireGuard."
          },
          {
            "q": "¿Qué hardware necesita?",
            "a": "La documentación no indica un mínimo para el propio servidor. El requisito depende del modelo de IA que conectes, así que lo marca un modelo de visión local."
          },
          {
            "q": "¿Incluye la app para Android?",
            "a": "No. Pictaria Frame es una app independiente de marco de fotos en Google Play, que el responsable describe como un desbloqueo único sin suscripción. Este análisis cubre solo el servidor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Pictaria Server encaja con usuarios de Immich con servidor propio que quieren estadísticas, revisión de mejores fotos y álbumes basados en reglas, con libertad para mantener la IA en un modelo local o usar uno en la nube.",
          "Las reservas: necesita un servidor Immich existente, es una herramienta de red local con una contraseña compartida, la IA local la configuras tú mientras la lista de modelos del propio responsable cita modelos en la nube como punto de partida y el repositorio se creó en agosto de 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub README](https://github.com/pictaria-ai/pictaria-server) — funciones, pasos de instalación y apartado de privacidad.",
          "[Página del servidor](https://pictaria.ai/server) — módulos e inicio rápido con Docker.",
          "[Política de privacidad de Pictaria](https://pictaria.ai/privacy) — qué envía el servidor y adónde, y quién lo opera.",
          "[Términos de Pictaria](https://pictaria.ai/terms) — referencia a la licencia, ley aplicable y programa de colaboradores.",
          "[docs/ENRICH.md](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md) — proveedores, locales y en la nube.",
          "[SECURITY.md](https://github.com/pictaria-ai/pictaria-server/blob/main/SECURITY.md) — modelo de amenazas y versiones compatibles.",
          "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases) — versión 1.4.0 y nota sobre el contenedor."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local.",
          "[Herramientas de imagen y vídeo comparadas](/es/power-local-llm/local-llm-images-video-compared) — la comparativa de la categoría de herramientas de imagen y vídeo."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/pictaria-server-review-hero-fr.webp",
    "title": "Avis Pictaria Server : IA locale pour les photos Immich",
    "seoTitle": "Avis Pictaria Server : IA locale pour les photos Immich",
    "intro": "Pictaria Server est un module complémentaire open source pour la photothèque Immich que l’éditeur propose gratuitement. Selon l’éditeur, il tourne dans un conteneur sur votre propre matériel et propose des statistiques de bibliothèque, des légendes et étiquettes d’IA en option, un parcours de tri de vos meilleures photos et des albums qui se mettent à jour seuls. Cet avis explique ce qu’il fait, quels fournisseurs d’IA il accepte, ce qui quitte votre réseau et avec quoi le comparer.",
    "metaDescription": "Tags IA en local, tri des meilleures photos et albums Best-of pour Immich. Pictaria Server est gratuit (AGPL-3.0) avec Ollama ou LM Studio.",
    "twitterDescription": "Pictaria Server : tags IA en local, tri des meilleures photos et albums Best-of pour votre bibliothèque Immich.",
    "audience": "Utilisateurs d’Immich avec serveur personnel qui veulent des statistiques de bibliothèque, l’étiquetage par IA, le tri des meilleures photos et des albums à règles, avec le choix d’un modèle d’IA local ou cloud.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pictaria server review",
    "targetKeywords": [
      "test pictaria server",
      "immich étiquetage ia",
      "immich smart albums",
      "tri de photos auto-hébergé",
      "immich ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pictaria Server ajoute à votre bibliothèque Immich des tags et des légendes générés par un modèle local dans Ollama, LM Studio ou llama.cpp, et compose des albums Best-of classés selon vos choix.** Selon l’éditeur, il tourne dans un seul conteneur sur votre matériel ; l’enrichissement est facultatif et un fournisseur cloud peut être choisi.",
    "quickAnswerTop": {
      "fr": {
        "question": "L’IA de Pictaria Server tourne-t-elle en local ?",
        "answer": "Elle le peut, selon l’éditeur. L’éditeur indique que Pictaria Server lui-même tourne sur votre matériel et n’est pas un service cloud. Pour l’enrichissement par IA, vous choisissez le modèle : selon l’éditeur, Ollama, LM Studio ou un serveur llama.cpp gardent les photos sur une infrastructure que vous exploitez, tandis qu’OpenAI, OpenRouter, Venice, Ollama Cloud ou Claude reçoivent les images via votre propre compte. L’éditeur indique que l’enrichissement est désactivé par défaut.",
        "bullets": [
          "Open source sous AGPL-3.0-only et gratuit selon l’éditeur ; une image de conteneur pour linux/amd64 et linux/arm64, ou Node.js directement.",
          "Nécessite un serveur Immich existant et une clé d’API ; les versions depuis la 1.3 sont testées avec Immich 4 et plus.",
          "Conçu pour un réseau domestique de confiance : un mot de passe partagé, HTTP non chiffré, et l’éditeur déconseille la redirection de port."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Pictaria Server",
        "anchor": "get-it"
      },
      {
        "label": "Installer Pictaria Server",
        "anchor": "setup"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce qu’il fait",
        "anchor": "what-is-pictaria-server"
      },
      {
        "label": "Fournisseurs d’IA",
        "anchor": "ai-providers"
      },
      {
        "label": "Configuration matérielle",
        "anchor": "hardware-requirements"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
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
            "text": "Pictaria Server est un module auto-hébergé pour la photothèque Immich, avec étiquetage par IA en option, proposé gratuitement par l’éditeur."
          },
          {
            "type": "plain-terms",
            "text": "Vous le faites tourner à côté d’Immich. Il lit votre bibliothèque, affiche des statistiques, peut demander à un modèle d’IA de légender et d’étiqueter les photos, vous aide à choisir la meilleure photo de chaque rafale et tient à jour des albums à règles."
          }
        ],
        "items": [
          "Insights, Enrich, Curate, Smart Albums et un centre pour l’application distincte Pictaria Frame, dans un seul tableau de bord web.",
          "L’IA est facultative : selon l’éditeur, l’enrichissement est désactivé par défaut et vous choisissez un modèle local ou cloud.",
          "Licence AGPL-3.0-only ; l’éditeur indique qu’il n’y a ni clé de licence, ni fonctions verrouillées, ni télémétrie.",
          "La version 1.4.0 est sortie le 31 décembre 2026.",
          "L’accès repose sur un mot de passe partagé ; l’éditeur l’a conçu comme outil de réseau local, pas pour une exposition directe sur Internet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non testé en conditions réelles : cet avis s’appuie sur le dépôt, la documentation et le site de l’éditeur."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Pictaria Server",
        "content": [
          "**Pictaria Server s’installe avec un fichier Docker Compose et un fichier .env contenant l’adresse de votre Immich et votre clé d’API ; il n’y a pas d’installeur de bureau.** L’éditeur fixe la version dans l’étiquette de l’image ; Node.js direct est l’alternative."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[pictaria.ai](https://pictaria.ai)"
          },
          {
            "Élément": "Démarrage rapide",
            "Lien": "[Page du serveur](https://pictaria.ai/server)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[Démarrage rapide du README](https://github.com/pictaria-ai/pictaria-server#quick-start-docker)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[pictaria.ai/docs](https://pictaria.ai/docs)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Pictaria Server sur GitHub](https://github.com/pictaria-ai/pictaria-server)"
          },
          {
            "Élément": "Versions",
            "Lien": "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité de Pictaria](https://pictaria.ai/privacy)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions de Pictaria](https://pictaria.ai/terms)"
          }
        ],
        "note": "Nécessite un serveur Immich en service et une clé d’API Immich ; la documentation liste 15 autorisations à cocher pour une clé à privilèges minimaux. Les versions fournissent une image de conteneur, pas de fichiers d’installation. Les conditions nomment AEDR Advisors LLC et une clause de droit applicable du Wyoming. Pictaria Frame, l’application Android de cadre photo, est distincte et n’est pas couverte ici."
      },
      "setup": {
        "id": "setup",
        "title": "Installer Pictaria Server",
        "content": [
          "**Étapes Docker tirées du [démarrage rapide](https://github.com/pictaria-ai/pictaria-server#quick-start-docker) et de la [liste de premier lancement](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md).**"
        ],
        "numberedItems": [
          "Créez un dossier et téléchargez docker-compose.yml et .env.example (à enregistrer en .env) depuis le tag de version voulu.",
          "Dans .env, renseignez IMMICH_BASE_URL, IMMICH_API_KEY et un APP_PASSWORD non vide.",
          "Lancez `docker compose pull` puis `docker compose up -d`.",
          "Ouvrez `http://votre-hote:4080` et connectez-vous.",
          "Dans Immich, activez les tags pour le compte propriétaire de la clé.",
          "Facultatif : choisissez un fournisseur d’IA dans Settings → AI Providers et lancez Enrich."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Caractéristique",
          "Pictaria Server"
        ],
        "rows": [
          {
            "Caractéristique": "Version",
            "Pictaria Server": "1.4.0"
          },
          {
            "Caractéristique": "Dernière mise à jour",
            "Pictaria Server": "31 décembre 2026"
          },
          {
            "Caractéristique": "Licence",
            "Pictaria Server": "AGPL-3.0-only"
          },
          {
            "Caractéristique": "Plateforme",
            "Pictaria Server": "Image Docker (amd64, arm64) ou Node.js direct"
          },
          {
            "Caractéristique": "Exécution",
            "Pictaria Server": "Serveur sur votre matériel ; modèle d’IA au choix"
          },
          {
            "Caractéristique": "Fournisseurs d’IA",
            "Pictaria Server": "Ollama, LM Studio, llama.cpp ; OpenAI, Claude, autres"
          },
          {
            "Caractéristique": "Matériel",
            "Pictaria Server": "Aucun minimum indiqué ; dépend du modèle d’IA"
          },
          {
            "Caractéristique": "Prix",
            "Pictaria Server": "Gratuit, selon l’éditeur"
          },
          {
            "Caractéristique": "Éditeur",
            "Pictaria Server": "AEDR Advisors LLC, exerçant sous le nom Pictaria"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pictaria-server",
        "title": "Ce que fait Pictaria Server",
        "content": [
          "**Pictaria Server s’installe à côté d’Immich, lit sa bibliothèque via une clé d’API et ajoute cinq outils dans un tableau de bord web.** Insights affiche les photos par année, une chronologie des voyages, un graphe des personnes et des records ; Enrich classe les photos avec un modèle d’IA et peut synchroniser les étiquettes d’IA vers Immich ; Curate regroupe rafales et quasi-doublons en piles avec une photo suggérée ; Smart Albums tient à jour de vrais albums Immich à partir de règles enregistrées.",
          "Le même serveur pilote aussi Pictaria Frame, une application Android de cadre photo distincte : Frame Remote et Frame Metrics montrent et contrôlent ce qu’affiche chaque cadre, et Voice gère les commandes vocales et les questions sur les photos pour le cadre. Selon l’éditeur, les décisions humaines l’emportent toujours sur les résultats de l’IA.",
          "Selon la documentation, les réglages se modifient dans l’interface web sans redémarrage, et tout l’état se trouve dans un répertoire de données avec des sauvegardes automatiques. L’éditeur indique que le projet n’est pas affilié à Immich et que le serveur n’écrit que les étiquettes, albums et descriptions que vous activez."
        ]
      },
      "details": {
        "id": "ai-providers",
        "title": "Fournisseurs d’IA et installation",
        "content": [
          "**Enrich fonctionne avec le modèle de vision que vous connectez, et l’éditeur documente côte à côte les options locales et cloud.** Selon la documentation, un serveur local garde les images sur une infrastructure que vous exploitez ; un fournisseur cloud les reçoit via votre propre compte et selon ses conditions."
        ],
        "columns": [
          "Fournisseur",
          "Où il s’exécute"
        ],
        "rows": [
          {
            "Fournisseur": "Ollama",
            "Où il s’exécute": "Votre machine ou serveur, sans clé"
          },
          {
            "Fournisseur": "LM Studio",
            "Où il s’exécute": "Votre propre machine"
          },
          {
            "Fournisseur": "llama.cpp / compatible OpenAI",
            "Où il s’exécute": "Un serveur de votre choix"
          },
          {
            "Fournisseur": "OpenAI, OpenRouter, Venice",
            "Où il s’exécute": "Cloud, votre propre clé d’API"
          },
          {
            "Fournisseur": "Ollama Cloud",
            "Où il s’exécute": "Cloud, votre propre clé d’API"
          },
          {
            "Fournisseur": "Claude (Anthropic)",
            "Où il s’exécute": "Cloud, clé d’API Console avec facturation"
          }
        ],
        "note": "La liste de modèles de l’éditeur cite des modèles cloud (Venice, OpenAI) comme point de départ de son installation de référence et des modèles LM Studio et Ollama comme alternatives locales, sans benchmarks matériels."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle",
        "columns": [
          "Modèle",
          "Téléchargement",
          "Remarque"
        ],
        "rows": [
          {
            "Modèle": "qwen3-vl:8b",
            "Téléchargement": "~6 Go",
            "Remarque": "Testé par l’éditeur"
          },
          {
            "Modèle": "gemma3:4b",
            "Téléchargement": "~3 Go",
            "Remarque": "Le plus léger ; textes simples"
          },
          {
            "Modèle": "qwen3-vl:30b",
            "Téléchargement": "~19 Go",
            "Remarque": "48 Go et plus de mémoire unifiée"
          }
        ],
        "note": "La documentation ne fixe aucun minimum pour le serveur ; voici les [exemples Ollama](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md#local-ollama-from-zero) pour le modèle d’IA."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Étiqueter la bibliothèque la nuit.** Lancez Enrich avec un modèle local ; les tags peuvent être renvoyés vers Immich.",
          "**Choisir la meilleure photo d’une rafale.** Curate regroupe les quasi-doublons et propose une photo à confirmer.",
          "**Un album « Top 50 ».** Un Smart Album en texte libre, mode Best of, classe les résultats selon vos décisions Curate et les notes des photos ([albums](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ALBUMS.md))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Saisir 127.0.0.1 pour Ollama depuis Docker.** C’est le conteneur lui-même ; la documentation indique `http://host.docker.internal:11434`.",
          "**Oublier l’option Tags dans Immich.** Les permissions de la clé ne suffisent pas ([liste](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md)).",
          "**Ouvrir un port vers le serveur.** Il parle en HTTP non chiffré avec un mot de passe ; utilisez un VPN ou un reverse proxy.",
          "**Mettre à jour sans lire les notes.** Les versions modifient le schéma de base ; voir [Upgrading](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/UPGRADING.md)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon l’éditeur, Pictaria Server n’a ni télémétrie, ni outil d’analyse, ni service cloud exploité par Pictaria, et il ne contacte que les services que vous configurez.**"
        ],
        "items": [
          "Votre serveur Immich fournit les photos et, selon l’éditeur, ne reçoit que les étiquettes, albums, descriptions ou lieux que vous activez.",
          "Enrich envoie la taille d’image choisie au modèle sélectionné ; avec un fournisseur cloud, celui-ci la reçoit via votre propre compte.",
          "La commande vocale Interesting envoie l’aperçu, la date, le lieu et le nom de fichier de la photo affichée au modèle de réponse vocale choisi, que Enrich soit activé ou non.",
          "La météo envoie une ville ou un code postal américain à Open-Meteo ; le nommage de lieux optionnel via Geoapify envoie des coordonnées ; un fournisseur de synthèse vocale reçoit le texte de la réponse.",
          "Le serveur utilise HTTP non chiffré avec un mot de passe partagé et sans comptes utilisateurs ; l’éditeur conseille un proxy inverse ou un VPN plutôt qu’une redirection de port.",
          "Fonctionner sans mot de passe exige le réglage explicite ALLOW_INSECURE_OPEN, que l’éditeur qualifie de dangereux ; les mises à jour de sécurité ne couvrent que la dernière version.",
          "Votre bibliothèque contient des photos d’autres personnes et les fonctions de personnes lisent les groupes de visages d’Immich ; vérifiez les règles de votre pays sur les données personnelles. Ceci n’est pas un conseil juridique."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pictaria Server face aux alternatives",
        "content": [
          "Ce sont des outils photo auto-hébergés avec IA locale ou facultative."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Pictaria Server",
            "À choisir si": "Vous utilisez déjà Immich et voulez des statistiques, des étiquettes d’IA, le tri des meilleures photos et des albums à règles",
            "Prix": "Gratuit, selon l’éditeur"
          },
          {
            "Outil": "[Immich](/fr/power-local-llm/immich-review)",
            "À choisir si": "Vous avez besoin de la photothèque elle-même ; Pictaria Server la complète",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Facet](/fr/power-local-llm/facet-review)",
            "À choisir si": "Vous voulez une galerie autonome de notation et de tri avec des modèles sur votre machine",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[LibrePhotos](/fr/power-local-llm/librephotos-review)",
            "À choisir si": "Vous voulez une photothèque tout-en-un avec IA intégrée sur votre appareil",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Pictaria Server est-il gratuit ?",
            "a": "Oui, selon l’éditeur. Le code est sous AGPL-3.0-only et, selon l’éditeur, il n’y a ni clé de licence ni fonction verrouillée. Une clé de soutien facultative ajoute un badge et est décrite comme un remerciement, pas comme un achat."
          },
          {
            "q": "Faut-il Immich ?",
            "a": "Oui. C’est un compagnon d’une bibliothèque Immich. Selon la documentation, les versions depuis la 1.3 sont conçues et testées pour Immich 4 et plus ; Immich 2 et 3 se connectent encore mais ne sont plus testés."
          },
          {
            "q": "L’IA tourne-t-elle en local ?",
            "a": "Seulement si vous choisissez un fournisseur local comme Ollama, LM Studio ou un serveur llama.cpp. Les fournisseurs cloud sont aussi pris en charge, et l’éditeur indique que l’enrichissement par IA est désactivé par défaut."
          },
          {
            "q": "Puis-je l’utiliser hors de chez moi ?",
            "a": "L’éditeur l’a conçu pour un réseau local ou un VPN de confiance et déconseille la redirection de port. Utilisez un proxy inverse HTTPS ou un tunnel comme Tailscale ou WireGuard."
          },
          {
            "q": "De quel matériel a-t-il besoin ?",
            "a": "La documentation n’indique aucun minimum pour le serveur lui-même. Le besoin dépend du modèle d’IA connecté : un modèle de vision local le détermine."
          },
          {
            "q": "L’application Android est-elle incluse ?",
            "a": "Non. Pictaria Frame est une application de cadre photo distincte sur Google Play, que l’éditeur décrit comme un déverrouillage unique sans abonnement. Cet avis ne couvre que le serveur."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Pictaria Server convient aux utilisateurs d’Immich avec serveur personnel qui veulent des statistiques, le tri des meilleures photos et des albums à règles, avec la liberté de garder l’IA sur un modèle local ou d’en utiliser un dans le cloud.",
          "Les réserves : il faut un serveur Immich existant, c’est un outil de réseau local à mot de passe partagé, l’IA locale reste à configurer vous-même alors que la liste de modèles de l’éditeur cite des modèles cloud comme point de départ, et le dépôt a été créé en août 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/pictaria-ai/pictaria-server) — fonctions, étapes d’installation et section confidentialité.",
          "[Page du serveur](https://pictaria.ai/server) — modules et démarrage rapide avec Docker.",
          "[Politique de confidentialité de Pictaria](https://pictaria.ai/privacy) — ce que le serveur envoie et où, et qui l’exploite.",
          "[Conditions de Pictaria](https://pictaria.ai/terms) — renvoi à la licence, droit applicable et programme de soutien.",
          "[docs/ENRICH.md](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md) — fournisseurs, locaux et cloud.",
          "[SECURITY.md](https://github.com/pictaria-ai/pictaria-server/blob/main/SECURITY.md) — modèle de menaces et versions prises en charge.",
          "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases) — version 1.4.0 et note sur le conteneur."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale.",
          "[Outils d’image et de vidéo comparés](/fr/power-local-llm/local-llm-images-video-compared) — la comparaison de la catégorie des outils d’image et de vidéo."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/pictaria-server-review-hero-ja.webp",
    "title": "Pictaria Serverレビュー：Immich向けAI",
    "seoTitle": "Pictaria Serverレビュー：Immich向けAI",
    "intro": "Pictaria Serverは、写真ライブラリImmich向けのオープンソース拡張で、開発元は無料で提供しています。開発元によると、自分のハードウェア上で1つのコンテナとして動作し、ライブラリの統計、AIによるキャプションとタグ（任意）、ベストショットの選別、自動で更新されるアルバムを提供します。このレビューでは、できること、使えるAIプロバイダー、ネットワークの外に出るデータ、比較対象を整理します。",
    "metaDescription": "ImmichにローカルAIのタグ付け、ベストショット選び、Best-ofアルバムを追加。Pictaria ServerはAGPL-3.0で無料、OllamaやLM Studioに対応。",
    "twitterDescription": "Pictaria Server：ImmichライブラリにローカルAIタグとBest-ofアルバムを追加。",
    "audience": "自前のサーバーでImmichを運用し、ライブラリ統計、AIタグ付け、ベストショット選別、ルールベースのアルバムを使いたい方向けです。AIモデルはローカルかクラウドかを選べます。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pictaria server review",
    "targetKeywords": [
      "pictaria server レビュー",
      "immich ai タグ付け",
      "immich スマートアルバム",
      "セルフホスト 写真 整理",
      "immich ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pictaria Serverは、Ollama、LM Studio、llama.cppのローカルモデルでImmichの写真にAIタグと説明文を付け、自分の選択を基にしたBest-ofアルバムを作ります。** 開発元によると自分のハードウェア上の1つのコンテナで動き、AI処理は任意で、クラウドの提供元も選べます。",
    "quickAnswerTop": {
      "ja": {
        "question": "Pictaria ServerのAIはローカルで動きますか？",
        "answer": "開発元によると、動かせます。開発元は、Pictaria Server自体は自分のハードウェア上で動作し、クラウドサービスではないと説明しています。AI拡充のモデルは自分で選びます。開発元によると、Ollama、LM Studio、llama.cppサーバーなら写真は自分で運用する環境にとどまり、OpenAI、OpenRouter、Venice、Ollama Cloud、Claudeでは自分のアカウント経由で画像がプロバイダーに送られます。開発元は、拡充は初期状態でオフだと説明しています。",
        "bullets": [
          "AGPL-3.0-onlyのオープンソースで、開発元によると無料です。linux/amd64とlinux/arm64向けコンテナイメージ、またはNode.jsで直接実行します。",
          "既存のImmichサーバーとAPIキーが必要です。1.3以降はImmich 4以上でテストされています。",
          "信頼できる家庭内ネットワーク向けの設計です。共有パスワード1つ、通信は平文HTTPで、開発元はポート開放を勧めていません。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "クイックアンサー",
        "anchor": "quick-answer"
      },
      {
        "label": "Pictaria Serverの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "Pictaria Serverの導入手順",
        "anchor": "setup"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-pictaria-server"
      },
      {
        "label": "AIプロバイダー",
        "anchor": "ai-providers"
      },
      {
        "label": "必要な環境",
        "anchor": "hardware-requirements"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある失敗",
        "anchor": "common-mistakes"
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
        "label": "FAQ",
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
            "text": "Pictaria Serverは、写真ライブラリImmich向けのセルフホスト型拡張で、AIタグ付けは任意です。開発元は無料で提供しています。"
          },
          {
            "type": "plain-terms",
            "text": "Immichの隣で動かします。ライブラリを読み取って統計を表示し、AIモデルにキャプションとタグを付けさせ、連写ごとのベストショット選びを助け、ルールベースのアルバムを最新に保ちます。"
          }
        ],
        "items": [
          "Insights、Enrich、Curate、Smart Albums、別アプリPictaria Frame用のハブを1つのWebダッシュボードにまとめています。",
          "AIは任意です。開発元によると拡充は初期状態でオフで、ローカルかクラウドのモデルを選びます。",
          "ライセンスはAGPL-3.0-only。開発元によると、ライセンスキー、機能制限、テレメトリーはありません。",
          "バージョン1.4.0は2026年12月31日にリリースされました。",
          "アクセスは共有パスワード1つです。開発元はLAN向けツールとして作っており、インターネットへの直接公開は想定していません。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機では試していません。本レビューはリポジトリ、ドキュメント、開発元のサイトに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Pictaria Serverの入手方法",
        "content": [
          "**Pictaria Serverは、ImmichのアドレスとAPIキーを書いた.envファイルとDocker Composeファイルでインストールします。デスクトップ用インストーラーはありません。** 開発元はイメージタグでバージョンを固定しており、代替手段としてNode.jsでの直接実行もあります。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[pictaria.ai](https://pictaria.ai)"
          },
          {
            "項目": "クイックスタート",
            "リンク": "[Serverページ](https://pictaria.ai/server)"
          },
          {
            "項目": "インストール手順",
            "リンク": "[READMEのクイックスタート](https://github.com/pictaria-ai/pictaria-server#quick-start-docker)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[pictaria.ai/docs](https://pictaria.ai/docs)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのPictaria Server](https://github.com/pictaria-ai/pictaria-server)"
          },
          {
            "項目": "リリース",
            "リンク": "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[Pictariaのプライバシーポリシー](https://pictaria.ai/privacy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[Pictariaの利用規約](https://pictaria.ai/terms)"
          }
        ],
        "note": "稼働中のImmichサーバーとImmichのAPIキーが必要です。ドキュメントには最小権限のキーに付ける15の権限が載っています。リリースにはコンテナイメージがあり、インストーラーファイルはありません。利用規約にはAEDR Advisors LLCと、ワイオミング州法を準拠法とする条項が記載されています。別アプリのPictaria Frame（Android用フォトフレームアプリ）はここでは扱いません。"
      },
      "setup": {
        "id": "setup",
        "title": "Pictaria Serverの導入手順",
        "content": [
          "**[クイックスタート](https://github.com/pictaria-ai/pictaria-server#quick-start-docker)と[初回チェックリスト](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md)に基づくDockerの手順です。**"
        ],
        "numberedItems": [
          "フォルダーを作り、使うリリースタグからdocker-compose.ymlと.env.example（.envとして保存）を取得します。",
          ".envにIMMICH_BASE_URL、IMMICH_API_KEY、空でないAPP_PASSWORDを設定します。",
          "`docker compose pull`と`docker compose up -d`を実行します。",
          "`http://ホスト名:4080`を開いてログインします。",
          "Immichで、キーを持つアカウントのタグ機能を有効にします。",
          "任意：Settings → AI ProvidersでAIを選び、Enrichを開始します。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Pictaria Server"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Pictaria Server": "1.4.0"
          },
          {
            "項目": "最終更新",
            "Pictaria Server": "2026年12月31日"
          },
          {
            "項目": "ライセンス",
            "Pictaria Server": "AGPL-3.0-only"
          },
          {
            "項目": "対応環境",
            "Pictaria Server": "Dockerイメージ（amd64・arm64）またはNode.js"
          },
          {
            "項目": "動作場所",
            "Pictaria Server": "サーバーは自分の環境、AIモデルは選択式"
          },
          {
            "項目": "AIプロバイダー",
            "Pictaria Server": "Ollama、LM Studio、llama.cpp、OpenAI、Claudeほか"
          },
          {
            "項目": "ハードウェア",
            "Pictaria Server": "最小要件の記載なし。AIモデルによる"
          },
          {
            "項目": "料金",
            "Pictaria Server": "無料（開発元による）"
          },
          {
            "項目": "提供元",
            "Pictaria Server": "AEDR Advisors LLC（Pictaria名義）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pictaria-server",
        "title": "Pictaria Serverでできること",
        "content": [
          "**Pictaria ServerはImmichの隣で動き、APIキー経由でライブラリを読み取り、1つのWebダッシュボードに5つのツールを追加します。** Insightsは年ごとの写真数、旅行の時系列、人物の関係図、記録を表示します。EnrichはAIモデルで写真を分類し、AIタグをImmichへ同期できます。Curateは連写や近い重複写真をスタックにまとめ、おすすめの1枚を提案します。Smart Albumsは保存したルールからImmichの実際のアルバムを最新に保ちます。",
          "同じサーバーが、別アプリのPictaria Frame（Android用フォトフレームアプリ）も動かします。Frame RemoteとFrame Metricsは各フレームの表示内容を確認・操作でき、Voiceはフレーム向けの音声コマンドと写真への質問を処理します。開発元によると、人間の判断は常にAIの出力より優先されます。",
          "ドキュメントによると、設定はWeb画面から再起動なしで変更でき、状態はすべて1つのデータディレクトリに保存され、自動バックアップもあります。開発元は、Immichとは無関係のプロジェクトであり、サーバーが書き込むのは自分が有効にしたタグ、アルバム、説明だけだと説明しています。"
        ]
      },
      "details": {
        "id": "ai-providers",
        "title": "AIプロバイダーとセットアップ",
        "content": [
          "**Enrichは接続したビジョンモデルで動き、開発元はローカルとクラウドの選択肢を並べて文書化しています。** ドキュメントによると、ローカルのサーバーなら画像は自分で運用する環境にとどまり、クラウドのプロバイダーには自分のアカウント経由で、そのプロバイダーの規約のもとで送られます。"
        ],
        "columns": [
          "プロバイダー",
          "動作場所"
        ],
        "rows": [
          {
            "プロバイダー": "Ollama",
            "動作場所": "自分のマシンまたはサーバー、キー不要"
          },
          {
            "プロバイダー": "LM Studio",
            "動作場所": "自分のマシン"
          },
          {
            "プロバイダー": "llama.cpp／OpenAI互換",
            "動作場所": "自分で選んだサーバー"
          },
          {
            "プロバイダー": "OpenAI、OpenRouter、Venice",
            "動作場所": "クラウド、自分のAPIキー"
          },
          {
            "プロバイダー": "Ollama Cloud",
            "動作場所": "クラウド、自分のAPIキー"
          },
          {
            "プロバイダー": "Claude（Anthropic）",
            "動作場所": "クラウド、課金付きConsole APIキー"
          }
        ],
        "note": "開発元のモデル一覧では、リファレンス環境の出発点としてクラウドモデル（Venice、OpenAI）が挙がり、LM StudioとOllamaのモデルはローカルの代替として紹介されています。ハードウェアのベンチマークはありません。"
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要な環境",
        "columns": [
          "モデル",
          "ダウンロード",
          "備考"
        ],
        "rows": [
          {
            "モデル": "qwen3-vl:8b",
            "ダウンロード": "約6 GB",
            "備考": "開発元がテスト済み"
          },
          {
            "モデル": "gemma3:4b",
            "ダウンロード": "約3 GB",
            "備考": "最軽量。説明は簡潔"
          },
          {
            "モデル": "qwen3-vl:30b",
            "ダウンロード": "約19 GB",
            "備考": "48 GB以上の統合メモリ"
          }
        ],
        "note": "サーバー本体の最低要件はドキュメントにありません。表はAIモデルの[Ollamaの例](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md#local-ollama-from-zero)です。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**夜のうちにタグ付け。** ローカルモデルでEnrichを実行し、タグをImmichへ同期できます。",
          "**連写の一枚を選ぶ。** Curateが似た写真をまとめて候補を示し、自分で確定します。",
          "**「Top 50」アルバム。** Best ofモードの自由テキストSmart Albumは、Curateの判断と写真スコアで順位付けします（[アルバム](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ALBUMS.md)）。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**DockerからOllamaに127.0.0.1を指定する。** それはコンテナ自身です。ドキュメントは`http://host.docker.internal:11434`を示しています。",
          "**ImmichのTagsを有効にし忘れる。** キーの権限だけでは足りません（[チェックリスト](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md)）。",
          "**ポート開放する。** パスワード1つの平文HTTPです。VPNかリバースプロキシを使ってください。",
          "**注意書きを読まずに更新する。** リリースでDBスキーマが変わります。[Upgrading](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/UPGRADING.md)を確認してください。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**開発元によると、Pictaria Serverにはテレメトリー、分析機能、Pictariaが運営するクラウドサービスがなく、自分で設定したサービスにだけ接続します。**"
        ],
        "items": [
          "Immichサーバーが写真を提供し、開発元によると、自分が有効にしたタグ、アルバム、説明、位置情報だけを受け取ります。",
          "Enrichは選んだサイズの画像を選択したモデルに送ります。クラウドのプロバイダーの場合は、自分のアカウント経由でそのプロバイダーが受け取ります。",
          "音声コマンドInterestingは、表示中の写真のプレビュー、日付、場所、ファイル名を選択した音声回答モデルに送ります。Enrichがオンかどうかは関係ありません。",
          "天気は都市名または米国のZIPコードをOpen-Meteoに送ります。任意のGeoapify地名表示は座標を送り、音声合成プロバイダーは回答テキストを受け取ります。",
          "サーバーは平文HTTPと共有パスワード1つで動作し、ユーザーアカウントはありません。開発元はポート開放ではなくリバースプロキシやVPNを勧めています。",
          "パスワードなしで動かすにはALLOW_INSECURE_OPENの明示的な設定が必要で、開発元はこれを危険だとしています。セキュリティ更新は最新リリースのみが対象です。",
          "ライブラリには他人の写真が含まれ、人物機能はImmichの顔グループを読み取ります。お住まいの地域の個人データに関するルールを確認してください。これは法的助言ではありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pictaria Serverと代替候補の比較",
        "content": [
          "いずれもローカルまたは任意のAIを使うセルフホスト型の写真ツールです。"
        ],
        "columns": [
          "ツール",
          "こんな人向け",
          "料金"
        ],
        "rows": [
          {
            "ツール": "Pictaria Server",
            "こんな人向け": "すでにImmichを使っていて、統計、AIタグ、ベストショット選別、ルールベースのアルバムが欲しい",
            "料金": "無料（開発元による）"
          },
          {
            "ツール": "[Immich](/ja/power-local-llm/immich-review)",
            "こんな人向け": "写真ライブラリそのものが必要。Pictaria Serverはその拡張",
            "料金": "無料"
          },
          {
            "ツール": "[Facet](/ja/power-local-llm/facet-review)",
            "こんな人向け": "自分のマシン上のモデルで採点・選別する単体のギャラリーが欲しい",
            "料金": "無料"
          },
          {
            "ツール": "[LibrePhotos](/ja/power-local-llm/librephotos-review)",
            "こんな人向け": "端末上のAIを内蔵したオールインワンのライブラリが欲しい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Pictaria Serverは無料ですか？",
            "a": "はい、開発元によると無料です。コードはAGPL-3.0-onlyで、開発元によるとライセンスキーや機能制限はありません。任意のサポーターキーはバッジが付くもので、購入ではなく感謝の印と説明されています。"
          },
          {
            "q": "Immichは必要ですか？",
            "a": "はい。1つのImmichライブラリ向けの拡張です。ドキュメントによると1.3以降はImmich 4以上向けに作られ検証されています。Immich 2と3も接続できますが、検証対象外です。"
          },
          {
            "q": "AIはローカルで動きますか？",
            "a": "Ollama、LM Studio、llama.cppサーバーなどローカルのプロバイダーを選んだ場合のみです。クラウドのプロバイダーにも対応し、開発元によるとAI拡充は初期状態でオフです。"
          },
          {
            "q": "外出先から使えますか？",
            "a": "開発元は信頼できるLANまたはVPN向けに作っており、ポート開放を勧めていません。HTTPSのリバースプロキシ、またはTailscaleやWireGuardなどのトンネルを使ってください。"
          },
          {
            "q": "どんなハードウェアが必要ですか？",
            "a": "ドキュメントにサーバー自体の最小要件はありません。必要なスペックは接続するAIモデルで決まり、ローカルのビジョンモデルが要件を左右します。"
          },
          {
            "q": "Androidアプリは含まれますか？",
            "a": "いいえ。Pictaria FrameはGoogle Playで提供される別のフォトフレームアプリで、開発元は買い切りのアンロック（サブスクなし）と説明しています。このレビューはサーバーのみを扱います。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Pictaria Serverは、自前のサーバーでImmichを運用し、統計、ベストショット選別、ルールベースのアルバムを使いたい方に向いています。AIはローカルモデルにとどめることも、クラウドモデルを使うことも選べます。",
          "注意点は次のとおりです。既存のImmichサーバーが必要で、共有パスワード1つのLAN向けツールです。ローカルAIは自分で設定する必要があり、開発元のモデル一覧は出発点としてクラウドモデルを挙げています。リポジトリは2026年8月に作成されました。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "情報源",
        "items": [
          "[GitHub README](https://github.com/pictaria-ai/pictaria-server) — 機能、インストール手順、プライバシーの項目。",
          "[Serverページ](https://pictaria.ai/server) — モジュールとDockerクイックスタート。",
          "[Pictariaのプライバシーポリシー](https://pictaria.ai/privacy) — サーバーが何をどこへ送るか、運営者は誰か。",
          "[Pictariaの利用規約](https://pictaria.ai/terms) — ライセンスへの案内、準拠法、サポータープログラム。",
          "[docs/ENRICH.md](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md) — ローカルとクラウドのプロバイダー。",
          "[SECURITY.md](https://github.com/pictaria-ai/pictaria-server/blob/main/SECURITY.md) — 脅威モデルとサポート対象バージョン。",
          "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases) — バージョン1.4.0とコンテナに関する記載。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカルAIアプリのディレクトリ](/ja/directory) — ほかのローカルAIツール。",
          "[画像・動画ツールの比較](/ja/power-local-llm/local-llm-images-video-compared) — 画像・動画ツールのカテゴリー比較。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/pictaria-server-review-hero-zh.webp",
    "title": "Pictaria Server 评测：Immich 本地 AI",
    "seoTitle": "Pictaria Server 评测：Immich 本地 AI",
    "intro": "Pictaria Server 是照片库 Immich 的开源扩展，开发者免费提供。据开发者介绍，它作为一个容器运行在你自己的硬件上，提供照片库统计、可选的 AI 说明与标签、最佳照片筛选流程，以及自动更新的相册。本文说明它的功能、可用的 AI 提供方、哪些数据会离开你的网络，以及可以拿什么来对比。",
    "metaDescription": "为 Immich 添加本地 AI 标签、最佳照片挑选和 Best-of 相册。Pictaria Server 采用 AGPL-3.0 免费提供，支持 Ollama 和 LM Studio。",
    "twitterDescription": "Pictaria Server：为 Immich 照片库添加本地 AI 标签和 Best-of 相册。",
    "audience": "自己运行 Immich 服务器、想要照片库统计、AI 打标签、最佳照片筛选和规则相册的用户，并可选择本地或云端 AI 模型。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pictaria server review",
    "targetKeywords": [
      "pictaria server 评测",
      "immich ai 标签",
      "immich 智能相册",
      "自托管 照片整理",
      "immich ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pictaria Server 通过 Ollama、LM Studio 或 llama.cpp 中的本地模型为你的 Immich 照片添加 AI 标签和说明，并按你自己的挑选生成 Best-of 相册。** 据开发者介绍，它以单个容器运行在你自己的硬件上；AI 处理是可选的，也可改用云端服务。",
    "quickAnswerTop": {
      "zh": {
        "question": "Pictaria Server 的 AI 是在本地运行的吗？",
        "answer": "据开发者介绍，可以。开发者表示 Pictaria Server 本身运行在你自己的硬件上，不是云服务。AI 增强使用的模型由你选择：据开发者介绍，Ollama、LM Studio 或 llama.cpp 服务器会让照片留在你自己运营的环境中，而 OpenAI、OpenRouter、Venice、Ollama Cloud 或 Claude 则通过你自己的账户接收图像。开发者表示，增强功能默认关闭。",
        "bullets": [
          "开源，许可为 AGPL-3.0-only，据开发者介绍免费；提供 linux/amd64 和 linux/arm64 容器镜像，也可直接用 Node.js 运行。",
          "需要已有的 Immich 服务器和 API 密钥；1.3 起的版本在 Immich 4 及以上测试。",
          "为可信的家庭网络设计：一个共享密码、明文 HTTP，开发者不建议做端口转发。"
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 Pictaria Server",
        "anchor": "get-it"
      },
      {
        "label": "如何安装 Pictaria Server",
        "anchor": "setup"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-pictaria-server"
      },
      {
        "label": "AI 提供方",
        "anchor": "ai-providers"
      },
      {
        "label": "硬件要求",
        "anchor": "hardware-requirements"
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
        "label": "隐私与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代品",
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
            "text": "Pictaria Server 是 Immich 照片库的自托管扩展，AI 打标签为可选功能，开发者免费提供。"
          },
          {
            "type": "plain-terms",
            "text": "你把它和 Immich 一起运行。它读取你的照片库、显示统计，可以让 AI 模型为照片写说明和打标签，帮你从每组连拍中挑出最佳照片，并让基于规则的相册保持最新。"
          }
        ],
        "items": [
          "Insights、Enrich、Curate、Smart Albums 以及独立应用 Pictaria Frame 的管理中心，都在一个网页面板里。",
          "AI 是可选的：据开发者介绍，增强功能默认关闭，你可选择本地或云端模型。",
          "许可为 AGPL-3.0-only；据开发者介绍，没有许可密钥、功能限制或遥测。",
          "1.4.0 版于 2026年12月31日发布。",
          "访问只靠一个共享密码；开发者把它设计为局域网工具，而非直接暴露到互联网。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未经实测：本评测依据代码仓库、文档和开发者网站。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Pictaria Server",
        "content": [
          "**Pictaria Server 通过 Docker Compose 文件和一个写有 Immich 地址与 API 密钥的 .env 文件安装，没有桌面安装程序。** 开发者在镜像标签中固定版本；也可以直接用 Node.js 运行。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[pictaria.ai](https://pictaria.ai)"
          },
          {
            "项目": "快速开始",
            "链接": "[Server 页面](https://pictaria.ai/server)"
          },
          {
            "项目": "安装指南",
            "链接": "[README 快速开始](https://github.com/pictaria-ai/pictaria-server#quick-start-docker)"
          },
          {
            "项目": "文档",
            "链接": "[pictaria.ai/docs](https://pictaria.ai/docs)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 Pictaria Server](https://github.com/pictaria-ai/pictaria-server)"
          },
          {
            "项目": "发布版本",
            "链接": "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases)"
          },
          {
            "项目": "隐私政策",
            "链接": "[Pictaria 隐私政策](https://pictaria.ai/privacy)"
          },
          {
            "项目": "使用条款",
            "链接": "[Pictaria 使用条款](https://pictaria.ai/terms)"
          }
        ],
        "note": "需要一台运行中的 Immich 服务器和 Immich API 密钥；文档列出了最小权限密钥需要勾选的 15 项权限。发布版本提供的是容器镜像，没有安装文件。条款中写明 AEDR Advisors LLC 以及适用怀俄明州法律的条款。独立的 Android 相框应用 Pictaria Frame 不在本文范围内。"
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Pictaria Server",
        "content": [
          "**依据[快速开始](https://github.com/pictaria-ai/pictaria-server#quick-start-docker)和[首次运行清单](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md)的 Docker 步骤。**"
        ],
        "numberedItems": [
          "新建文件夹，从所需版本标签下载 docker-compose.yml 和 .env.example（另存为 .env）。",
          "在 .env 中设置 IMMICH_BASE_URL、IMMICH_API_KEY 和非空的 APP_PASSWORD。",
          "运行 `docker compose pull` 和 `docker compose up -d`。",
          "打开 `http://你的主机:4080` 并登录。",
          "在 Immich 中为密钥所属账户启用标签功能。",
          "可选：在 Settings → AI Providers 选择 AI 服务并开始 Enrich。"
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "Pictaria Server"
        ],
        "rows": [
          {
            "属性": "版本",
            "Pictaria Server": "1.4.0"
          },
          {
            "属性": "最近更新",
            "Pictaria Server": "2026年12月31日"
          },
          {
            "属性": "许可",
            "Pictaria Server": "AGPL-3.0-only"
          },
          {
            "属性": "平台",
            "Pictaria Server": "Docker 镜像（amd64、arm64）或直接用 Node.js"
          },
          {
            "属性": "运行位置",
            "Pictaria Server": "服务器在你的硬件上；AI 模型自选"
          },
          {
            "属性": "AI 提供方",
            "Pictaria Server": "Ollama、LM Studio、llama.cpp；OpenAI、Claude 等"
          },
          {
            "属性": "硬件",
            "Pictaria Server": "未注明最低要求；取决于 AI 模型"
          },
          {
            "属性": "价格",
            "Pictaria Server": "免费（据开发者介绍）"
          },
          {
            "属性": "开发方",
            "Pictaria Server": "AEDR Advisors LLC，以 Pictaria 名义运营"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pictaria-server",
        "title": "Pictaria Server 能做什么",
        "content": [
          "**Pictaria Server 与 Immich 并排运行，通过 API 密钥读取其照片库，并在一个网页面板中增加五项工具。** Insights 显示每年的照片数、旅行时间线、人物关系图和各类记录；Enrich 用 AI 模型对照片分类，并可把 AI 标签同步到 Immich；Curate 把连拍和近似重复的照片归为堆叠并建议保留一张；Smart Albums 根据保存的规则让真实的 Immich 相册保持最新。",
          "同一台服务器还驱动 Pictaria Frame，这是一款独立的 Android 相框应用：Frame Remote 和 Frame Metrics 用来查看和控制各相框的显示内容，Voice 处理相框的语音指令和照片问答。据开发者介绍，人工决定始终优先于 AI 输出。",
          "据文档介绍，设置可在网页界面中修改，无需重启，所有状态都保存在一个数据目录中，并带有自动备份。开发者表示，该项目与 Immich 没有隶属关系，服务器只写入你启用的标签、相册和描述。"
        ]
      },
      "details": {
        "id": "ai-providers",
        "title": "AI 提供方与设置",
        "content": [
          "**Enrich 可搭配你接入的任何视觉模型，开发者把本地与云端选项并列写进了文档。** 据文档介绍，本地服务器让图像留在你自己运营的环境中；云端提供方则通过你自己的账户、按其条款接收图像。"
        ],
        "columns": [
          "提供方",
          "运行位置"
        ],
        "rows": [
          {
            "提供方": "Ollama",
            "运行位置": "你的电脑或服务器，无需密钥"
          },
          {
            "提供方": "LM Studio",
            "运行位置": "你自己的电脑"
          },
          {
            "提供方": "llama.cpp / 兼容 OpenAI",
            "运行位置": "你选择的服务器"
          },
          {
            "提供方": "OpenAI、OpenRouter、Venice",
            "运行位置": "云端，你自己的 API 密钥"
          },
          {
            "提供方": "Ollama Cloud",
            "运行位置": "云端，你自己的 API 密钥"
          },
          {
            "提供方": "Claude（Anthropic）",
            "运行位置": "云端，需计费的 Console API 密钥"
          }
        ],
        "note": "开发者的模型列表把云端模型（Venice、OpenAI）作为其参考安装的起点，并把 LM Studio 和 Ollama 模型列为本地备选，没有提供硬件基准测试。"
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "columns": [
          "模型",
          "下载大小",
          "说明"
        ],
        "rows": [
          {
            "模型": "qwen3-vl:8b",
            "下载大小": "约 6 GB",
            "说明": "开发者已测试"
          },
          {
            "模型": "gemma3:4b",
            "下载大小": "约 3 GB",
            "说明": "最轻量，描述较简单"
          },
          {
            "模型": "qwen3-vl:30b",
            "下载大小": "约 19 GB",
            "说明": "需 48 GB 以上统一内存"
          }
        ],
        "note": "文档未给出服务器本身的最低要求；上表是 AI 模型的 [Ollama 示例](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md#local-ollama-from-zero)。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**夜间批量打标签。** 用本地模型运行 Enrich，标签可同步回 Immich。",
          "**从连拍中选最好的一张。** Curate 把相似照片分组并给出建议，由你确认。",
          "**“Top 50”相册。** Best of 模式的自由文本 Smart Album 按你的 Curate 决定和照片评分排序（[相册说明](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ALBUMS.md)）。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**在 Docker 中用 127.0.0.1 连接 Ollama。** 那是容器本身；文档给出 `http://host.docker.internal:11434`。",
          "**忘记在 Immich 中开启 Tags。** 仅有密钥权限不够（[清单](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md)）。",
          "**给服务器做端口转发。** 它使用单一密码的明文 HTTP；请用 VPN 或反向代理。",
          "**不看说明就升级。** 新版本会更改数据库结构；请查看 [Upgrading](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/UPGRADING.md)。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据开发者介绍，Pictaria Server 没有遥测、分析功能，也没有由 Pictaria 运营的云服务，只会联系你自己配置的服务。**"
        ],
        "items": [
          "Immich 服务器提供照片，据开发者介绍，只接收你启用的标签、相册、描述或位置信息。",
          "Enrich 把选定尺寸的图像发送给所选模型；使用云端提供方时，由该提供方通过你自己的账户接收。",
          "语音指令 Interesting 会把当前照片的预览图、日期、位置和文件名发送给你选定的语音回答模型，无论 Enrich 是否开启。",
          "天气功能会把城市或美国 ZIP 码发送给 Open-Meteo；可选的 Geoapify 地名功能会发送坐标；语音合成提供方会收到回答文本。",
          "服务器使用明文 HTTP 和一个共享密码，没有用户账户；开发者建议使用反向代理或 VPN，而不是端口转发。",
          "不设密码运行需要明确设置 ALLOW_INSECURE_OPEN，开发者称其危险；安全更新只覆盖最新版本。",
          "你的照片库包含他人的照片，人物功能会读取 Immich 的人脸分组；请了解所在地关于个人数据的规定。这不构成法律意见。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pictaria Server 与替代品对比",
        "content": [
          "以下都是自托管的照片工具，使用本地或可选的 AI。"
        ],
        "columns": [
          "工具",
          "适合选择的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Pictaria Server",
            "适合选择的情况": "你已在用 Immich，并想要统计、AI 标签、最佳照片筛选和规则相册",
            "价格": "免费（据开发者介绍）"
          },
          {
            "工具": "[Immich](/zh/power-local-llm/immich-review)",
            "适合选择的情况": "你需要的是照片库本身；Pictaria Server 是它的扩展",
            "价格": "免费"
          },
          {
            "工具": "[Facet](/zh/power-local-llm/facet-review)",
            "适合选择的情况": "你想要一个独立的评分与筛选图库，模型运行在自己的电脑上",
            "价格": "免费"
          },
          {
            "工具": "[LibrePhotos](/zh/power-local-llm/librephotos-review)",
            "适合选择的情况": "你想要内置设备端 AI 的一体化照片库",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Pictaria Server 免费吗？",
            "a": "据开发者介绍，是免费的。代码采用 AGPL-3.0-only，据开发者介绍没有许可密钥或功能限制。可选的支持者密钥会带来一枚徽章，被描述为感谢而非购买。"
          },
          {
            "q": "必须有 Immich 吗？",
            "a": "是的。它是一个 Immich 照片库的配套工具。据文档，1.3 起的版本面向 Immich 4 及以上开发和测试；Immich 2 和 3 仍可连接，但不再测试。"
          },
          {
            "q": "AI 是在本地运行吗？",
            "a": "只有当你选择 Ollama、LM Studio 或 llama.cpp 服务器等本地提供方时才是。云端提供方同样受支持，据开发者介绍，AI 增强默认关闭。"
          },
          {
            "q": "可以在外面使用吗？",
            "a": "开发者把它设计为用于可信的局域网或 VPN，不建议端口转发。请使用 HTTPS 反向代理，或 Tailscale、WireGuard 等隧道。"
          },
          {
            "q": "需要什么硬件？",
            "a": "文档没有给出服务器本身的最低要求。需求取决于你接入的 AI 模型，因此由本地视觉模型决定。"
          },
          {
            "q": "包含 Android 应用吗？",
            "a": "不包含。Pictaria Frame 是 Google Play 上独立的相框应用，开发者称其为一次性解锁、无订阅。本文只介绍服务器。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Pictaria Server 适合自己运行 Immich 服务器、想要统计、最佳照片筛选和规则相册的用户，AI 可以留在本地模型上，也可以使用云端模型。",
          "需要注意：它需要已有的 Immich 服务器，是只有一个共享密码的局域网工具；本地 AI 需要你自己配置，而开发者自己的模型列表把云端模型作为起点；代码仓库创建于 2026年8月。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[GitHub README](https://github.com/pictaria-ai/pictaria-server) — 功能、安装步骤和隐私部分。",
          "[Server 页面](https://pictaria.ai/server) — 各模块和 Docker 快速开始。",
          "[Pictaria 隐私政策](https://pictaria.ai/privacy) — 服务器向哪里发送什么，以及由谁运营。",
          "[Pictaria 使用条款](https://pictaria.ai/terms) — 许可说明、适用法律和支持者计划。",
          "[docs/ENRICH.md](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md) — 本地与云端提供方。",
          "[SECURITY.md](https://github.com/pictaria-ai/pictaria-server/blob/main/SECURITY.md) — 威胁模型和受支持的版本。",
          "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases) — 1.4.0 版和容器说明。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。",
          "[图像与视频工具对比](/zh/power-local-llm/local-llm-images-video-compared) — 图像与视频工具的类别对比。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/pictaria-server-review-hero-pt.webp",
    "title": "Análise do Pictaria Server: fotos com IA local no Immich",
    "seoTitle": "Análise do Pictaria Server: fotos com IA local no Immich",
    "intro": "O Pictaria Server é um complemento de código aberto para a biblioteca de fotos Immich que o desenvolvedor oferece gratuitamente. Segundo o desenvolvedor, ele roda como um contêiner no seu próprio hardware e oferece estatísticas da biblioteca, legendas e tags de IA opcionais, um fluxo de revisão das suas melhores fotos e álbuns que se atualizam sozinhos. Esta análise mostra o que ele faz, quais provedores de IA aceita, o que sai da sua rede e com o que compará-lo.",
    "metaDescription": "Tags com IA local, melhor foto e álbuns Best-of para o Immich. O Pictaria Server é grátis (AGPL-3.0) e usa Ollama, LM Studio ou llama.cpp.",
    "twitterDescription": "Pictaria Server: tags com IA local, revisão das melhores fotos e álbuns Best-of para o Immich.",
    "audience": "Usuários do Immich com servidor próprio que querem estatísticas da biblioteca, marcação por IA, revisão das melhores fotos e álbuns baseados em regras, com a escolha de um modelo de IA local ou na nuvem.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pictaria server review",
    "targetKeywords": [
      "pictaria server análise",
      "immich tags ia",
      "immich smart albums",
      "curadoria de fotos auto-hospedada",
      "immich ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O Pictaria Server adiciona à sua biblioteca Immich tags e legendas com um modelo local no Ollama, LM Studio ou llama.cpp, e monta álbuns Best-of ordenados pelas suas escolhas.** Segundo o desenvolvedor, ele roda em um único contêiner no seu hardware; o enriquecimento é opcional e um provedor na nuvem também pode ser escolhido.",
    "quickAnswerTop": {
      "pt": {
        "question": "A IA do Pictaria Server roda localmente?",
        "answer": "Pode rodar, segundo o desenvolvedor. O desenvolvedor afirma que o Pictaria Server em si roda no seu próprio hardware e não é um serviço na nuvem. Para o enriquecimento por IA, você escolhe o modelo: segundo o desenvolvedor, Ollama, LM Studio ou um servidor llama.cpp mantêm as fotos em uma infraestrutura que você opera, enquanto OpenAI, OpenRouter, Venice, Ollama Cloud ou Claude recebem as imagens pela sua própria conta. O desenvolvedor afirma que o enriquecimento vem desativado por padrão.",
        "bullets": [
          "Código aberto sob AGPL-3.0-only e gratuito, segundo o desenvolvedor; uma imagem de contêiner para linux/amd64 e linux/arm64, ou Node.js direto.",
          "Exige um servidor Immich e uma chave de API; versões a partir da 1.3 são testadas com Immich 4 ou mais novo.",
          "Feito para uma rede doméstica confiável: uma senha compartilhada, HTTP sem criptografia, e o desenvolvedor desaconselha redirecionar portas."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Como obter o Pictaria Server",
        "anchor": "get-it"
      },
      {
        "label": "Como instalar o Pictaria Server",
        "anchor": "setup"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que ele faz",
        "anchor": "what-is-pictaria-server"
      },
      {
        "label": "Provedores de IA",
        "anchor": "ai-providers"
      },
      {
        "label": "Requisitos de hardware",
        "anchor": "hardware-requirements"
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
        "label": "Privacidade e limites",
        "anchor": "privacy"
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
            "text": "O Pictaria Server é um complemento auto-hospedado para a biblioteca de fotos Immich, com marcação por IA opcional, oferecido gratuitamente pelo desenvolvedor."
          },
          {
            "type": "plain-terms",
            "text": "Você o executa ao lado do Immich. Ele lê sua biblioteca, mostra estatísticas, pode pedir a um modelo de IA que legende e marque fotos, ajuda a escolher a melhor foto de cada rajada e mantém álbuns baseados em regras atualizados."
          }
        ],
        "items": [
          "Insights, Enrich, Curate, Smart Albums e um centro para o app separado Pictaria Frame, tudo em um painel web.",
          "A IA é opcional: segundo o desenvolvedor, o enriquecimento vem desativado por padrão e você escolhe um modelo local ou na nuvem.",
          "Licença AGPL-3.0-only; o desenvolvedor afirma que não há chaves de licença, recursos bloqueados nem telemetria.",
          "A versão 1.4.0 foi lançada em 31 de dezembro de 2026.",
          "O acesso é uma senha compartilhada; o desenvolvedor o criou como ferramenta de rede local, não para exposição direta à internet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Não testado na prática: esta análise se baseia no repositório, na documentação e no site do desenvolvedor."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Pictaria Server",
        "content": [
          "**O Pictaria Server é instalado com um arquivo Docker Compose e um arquivo .env com o endereço do seu Immich e sua chave de API; não há instalador para desktop.** O desenvolvedor fixa a versão na tag da imagem; Node.js direto é a alternativa."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[pictaria.ai](https://pictaria.ai)"
          },
          {
            "Item": "Início rápido",
            "Link": "[Página do servidor](https://pictaria.ai/server)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[Início rápido do README](https://github.com/pictaria-ai/pictaria-server#quick-start-docker)"
          },
          {
            "Item": "Documentação",
            "Link": "[pictaria.ai/docs](https://pictaria.ai/docs)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Pictaria Server no GitHub](https://github.com/pictaria-ai/pictaria-server)"
          },
          {
            "Item": "Versões",
            "Link": "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade do Pictaria](https://pictaria.ai/privacy)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos do Pictaria](https://pictaria.ai/terms)"
          }
        ],
        "note": "Exige um servidor Immich em funcionamento e uma chave de API do Immich; a documentação lista 15 permissões para uma chave com privilégios mínimos. As versões trazem uma imagem de contêiner, não arquivos de instalação. Os termos citam a AEDR Advisors LLC e uma cláusula de lei aplicável do estado de Wyoming. O Pictaria Frame, app Android de porta-retratos, é separado e não é coberto aqui."
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Pictaria Server",
        "content": [
          "**Passos com Docker segundo o [início rápido](https://github.com/pictaria-ai/pictaria-server#quick-start-docker) e a [lista da primeira execução](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md).**"
        ],
        "numberedItems": [
          "Crie uma pasta e baixe docker-compose.yml e .env.example (salve como .env) da tag de versão escolhida.",
          "No .env, defina IMMICH_BASE_URL, IMMICH_API_KEY e um APP_PASSWORD não vazio.",
          "Rode `docker compose pull` e `docker compose up -d`.",
          "Abra `http://seu-host:4080` e entre.",
          "No Immich, ative as tags na conta dona da chave.",
          "Opcional: escolha um provedor de IA em Settings → AI Providers e inicie o Enrich."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Característica",
          "Pictaria Server"
        ],
        "rows": [
          {
            "Característica": "Versão",
            "Pictaria Server": "1.4.0"
          },
          {
            "Característica": "Última atualização",
            "Pictaria Server": "31 de dezembro de 2026"
          },
          {
            "Característica": "Licença",
            "Pictaria Server": "AGPL-3.0-only"
          },
          {
            "Característica": "Plataforma",
            "Pictaria Server": "Imagem Docker (amd64, arm64) ou Node.js direto"
          },
          {
            "Característica": "Onde roda",
            "Pictaria Server": "Servidor no seu hardware; modelo de IA à sua escolha"
          },
          {
            "Característica": "Provedores de IA",
            "Pictaria Server": "Ollama, LM Studio, llama.cpp; OpenAI, Claude, outros"
          },
          {
            "Característica": "Hardware",
            "Pictaria Server": "Sem mínimo informado; depende do modelo de IA"
          },
          {
            "Característica": "Preço",
            "Pictaria Server": "Grátis, segundo o desenvolvedor"
          },
          {
            "Característica": "Desenvolvedor",
            "Pictaria Server": "AEDR Advisors LLC, operando como Pictaria"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pictaria-server",
        "title": "O que o Pictaria Server faz",
        "content": [
          "**O Pictaria Server roda ao lado do Immich, lê a biblioteca dele por uma chave de API e acrescenta cinco ferramentas em um painel web.** O Insights mostra fotos por ano, uma linha do tempo de viagens, um grafo de pessoas e recordes; o Enrich classifica fotos com um modelo de IA e pode sincronizar tags de IA com o Immich; o Curate agrupa rajadas e quase duplicatas em pilhas com uma foto sugerida; o Smart Albums mantém álbuns reais do Immich atualizados a partir de regras salvas.",
          "O mesmo servidor também controla o Pictaria Frame, um app Android de porta-retratos separado: Frame Remote e Frame Metrics mostram e controlam o que cada moldura exibe, e o Voice cuida de comandos de voz e perguntas sobre fotos para a moldura. Segundo o desenvolvedor, decisões humanas sempre prevalecem sobre a saída da IA.",
          "Segundo a documentação, as configurações são editadas na interface web sem reiniciar, e todo o estado fica em um diretório de dados com backups automáticos. O desenvolvedor afirma que o projeto não é afiliado ao Immich e que o servidor só grava as tags, os álbuns e as descrições que você ativar."
        ]
      },
      "details": {
        "id": "ai-providers",
        "title": "Provedores de IA e configuração",
        "content": [
          "**O Enrich funciona com o modelo de visão que você conectar, e o desenvolvedor documenta lado a lado as opções locais e na nuvem.** Segundo a documentação, um servidor local mantém as imagens em uma infraestrutura que você opera; um provedor na nuvem as recebe pela sua própria conta e sob os termos dele."
        ],
        "columns": [
          "Provedor",
          "Onde roda"
        ],
        "rows": [
          {
            "Provedor": "Ollama",
            "Onde roda": "Seu computador ou servidor, sem chave"
          },
          {
            "Provedor": "LM Studio",
            "Onde roda": "Seu próprio computador"
          },
          {
            "Provedor": "llama.cpp / compatível com OpenAI",
            "Onde roda": "Um servidor à sua escolha"
          },
          {
            "Provedor": "OpenAI, OpenRouter, Venice",
            "Onde roda": "Nuvem, sua própria chave de API"
          },
          {
            "Provedor": "Ollama Cloud",
            "Onde roda": "Nuvem, sua própria chave de API"
          },
          {
            "Provedor": "Claude (Anthropic)",
            "Onde roda": "Nuvem, chave de API do Console com cobrança"
          }
        ],
        "note": "A lista de modelos do desenvolvedor cita modelos na nuvem (Venice, OpenAI) como ponto de partida da instalação de referência e lista modelos do LM Studio e do Ollama como alternativas locais, sem benchmarks de hardware."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "columns": [
          "Modelo",
          "Download",
          "Observação"
        ],
        "rows": [
          {
            "Modelo": "qwen3-vl:8b",
            "Download": "~6 GB",
            "Observação": "Testado pelo desenvolvedor"
          },
          {
            "Modelo": "gemma3:4b",
            "Download": "~3 GB",
            "Observação": "O mais leve; textos simples"
          },
          {
            "Modelo": "qwen3-vl:30b",
            "Download": "~19 GB",
            "Observação": "48 GB+ de memória unificada"
          }
        ],
        "note": "A documentação não define mínimo para o servidor; estes são os [exemplos com Ollama](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md#local-ollama-from-zero) para o modelo de IA."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Marcar a biblioteca durante a noite.** Rode o Enrich com um modelo local; as tags podem voltar para o Immich.",
          "**Escolher a melhor foto de uma sequência.** O Curate agrupa quase duplicatas e sugere uma para você confirmar.",
          "**Um álbum “Top 50”.** Um Smart Album de texto livre no modo Best of ordena os resultados pelas suas decisões no Curate e pelas notas ([álbuns](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ALBUMS.md))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Usar 127.0.0.1 para o Ollama a partir do Docker.** É o próprio contêiner; a documentação indica `http://host.docker.internal:11434`.",
          "**Esquecer de ativar Tags no Immich.** As permissões da chave não bastam ([lista](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md)).",
          "**Abrir uma porta para o servidor.** Ele usa HTTP sem criptografia com uma senha; use VPN ou proxy reverso.",
          "**Atualizar sem ler as notas.** As versões mudam o esquema do banco; veja [Upgrading](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/UPGRADING.md)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo o desenvolvedor, o Pictaria Server não tem telemetria, análises nem serviço na nuvem operado pelo Pictaria, e só contata os serviços que você configurar.**"
        ],
        "items": [
          "Seu servidor Immich fornece as fotos e, segundo o desenvolvedor, recebe apenas as tags, os álbuns, as descrições ou os locais que você ativar.",
          "O Enrich envia o tamanho de imagem escolhido ao modelo selecionado; com um provedor na nuvem, ele a recebe pela sua própria conta.",
          "O comando de voz Interesting envia a prévia, a data, o local e o nome do arquivo da foto atual ao modelo de resposta por voz escolhido, com o Enrich ligado ou não.",
          "A previsão do tempo envia uma cidade ou um CEP dos EUA ao Open-Meteo; a nomeação opcional de lugares via Geoapify envia coordenadas; um provedor de texto para voz recebe o texto da resposta.",
          "O servidor usa HTTP sem criptografia com uma senha compartilhada e sem contas de usuário; o desenvolvedor aconselha proxy reverso ou VPN em vez de redirecionar portas.",
          "Rodar sem senha exige a configuração explícita ALLOW_INSECURE_OPEN, que o desenvolvedor chama de perigosa; as atualizações de segurança cobrem apenas a versão mais recente.",
          "Sua biblioteca contém fotos de outras pessoas, e os recursos de pessoas leem os grupos de rostos do Immich; confira as regras de dados pessoais do seu país. Isto não é aconselhamento jurídico."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pictaria Server versus alternativas",
        "content": [
          "São ferramentas de fotos auto-hospedadas com IA local ou opcional."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Pictaria Server",
            "Escolha se": "Você já usa o Immich e quer estatísticas, tags de IA, revisão das melhores fotos e álbuns baseados em regras",
            "Preço": "Grátis, segundo o desenvolvedor"
          },
          {
            "Ferramenta": "[Immich](/pt/power-local-llm/immich-review)",
            "Escolha se": "Você precisa da própria biblioteca de fotos; o Pictaria Server a complementa",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Facet](/pt/power-local-llm/facet-review)",
            "Escolha se": "Você quer uma galeria independente de pontuação e seleção com modelos no seu computador",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[LibrePhotos](/pt/power-local-llm/librephotos-review)",
            "Escolha se": "Você quer uma biblioteca tudo em um com IA embutida no seu dispositivo",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Pictaria Server é gratuito?",
            "a": "Sim, segundo o desenvolvedor. O código é AGPL-3.0-only e, segundo o desenvolvedor, não há chaves de licença nem recursos bloqueados. Uma chave de apoiador opcional libera um selo e é descrita como agradecimento, não como compra."
          },
          {
            "q": "Preciso do Immich?",
            "a": "Sim. É um complemento de uma biblioteca Immich. Segundo a documentação, as versões a partir da 1.3 são feitas e testadas para Immich 4 ou mais novo; Immich 2 e 3 ainda conectam, mas não são mais testados."
          },
          {
            "q": "A IA roda localmente?",
            "a": "Só se você escolher um provedor local, como Ollama, LM Studio ou um servidor llama.cpp. Provedores na nuvem também são aceitos, e o desenvolvedor afirma que o enriquecimento por IA vem desativado por padrão."
          },
          {
            "q": "Posso usar fora de casa?",
            "a": "O desenvolvedor o criou para uma rede local ou VPN confiável e desaconselha redirecionar portas. Use um proxy reverso HTTPS ou um túnel como Tailscale ou WireGuard."
          },
          {
            "q": "De que hardware ele precisa?",
            "a": "A documentação não informa um mínimo para o servidor em si. A exigência depende do modelo de IA conectado, então um modelo de visão local a define."
          },
          {
            "q": "O app Android está incluído?",
            "a": "Não. O Pictaria Frame é um app de porta-retratos separado no Google Play, que o desenvolvedor descreve como um desbloqueio único, sem assinatura. Esta análise cobre só o servidor."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Pictaria Server serve para usuários do Immich com servidor próprio que querem estatísticas, revisão das melhores fotos e álbuns baseados em regras, com a liberdade de manter a IA em um modelo local ou usar um na nuvem.",
          "As ressalvas: exige um servidor Immich existente, é uma ferramenta de rede local com uma senha compartilhada, a IA local precisa ser configurada por você enquanto a lista de modelos do próprio desenvolvedor cita modelos na nuvem como ponto de partida e o repositório foi criado em agosto de 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub README](https://github.com/pictaria-ai/pictaria-server) — recursos, passos de instalação e seção de privacidade.",
          "[Página do servidor](https://pictaria.ai/server) — módulos e início rápido com Docker.",
          "[Política de privacidade do Pictaria](https://pictaria.ai/privacy) — o que o servidor envia e para onde, e quem o opera.",
          "[Termos do Pictaria](https://pictaria.ai/terms) — referência à licença, lei aplicável e programa de apoiadores.",
          "[docs/ENRICH.md](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md) — provedores, locais e na nuvem.",
          "[SECURITY.md](https://github.com/pictaria-ai/pictaria-server/blob/main/SECURITY.md) — modelo de ameaças e versões com suporte.",
          "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases) — versão 1.4.0 e nota sobre o contêiner."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local.",
          "[Ferramentas de imagem e vídeo comparadas](/pt/power-local-llm/local-llm-images-video-compared) — a comparação da categoria de ferramentas de imagem e vídeo."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/pictaria-server-review-hero-ar.webp",
    "title": "مراجعة Pictaria Server: صور بذكاء محلي لـ Immich",
    "seoTitle": "مراجعة Pictaria Server: صور بذكاء محلي لـ Immich",
    "intro": "Pictaria Server إضافة مفتوحة المصدر لمكتبة الصور Immich تقدّمها الجهة المطوّرة مجانًا. وبحسب الجهة المطوّرة، يعمل كحاوية واحدة على جهازك الخاص ويقدّم إحصاءات للمكتبة، ووصفًا ووسومًا بالذكاء الاصطناعي بشكل اختياري، وسير عمل لمراجعة أفضل لقطاتك، وألبومات تُحدَّث تلقائيًا. تشرح هذه المراجعة ما يفعله، ومزوّدي الذكاء الاصطناعي المدعومين، وما يغادر شبكتك، وما يمكن مقارنته به.",
    "metaDescription": "وسوم بذكاء اصطناعي محلي واختيار أفضل اللقطات وألبومات Best-of لـ Immich. يأتي Pictaria Server مجانيًا برخصة AGPL-3.0 مع Ollama.",
    "twitterDescription": "Pictaria Server: وسوم بذكاء محلي وألبومات Best-of لمكتبة Immich.",
    "audience": "مستخدمو Immich الذين يشغّلون خادمهم الخاص ويريدون إحصاءات المكتبة والوسم بالذكاء الاصطناعي ومراجعة أفضل الصور وألبومات قائمة على القواعد، مع حرية اختيار نموذج محلي أو سحابي.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pictaria server review",
    "targetKeywords": [
      "مراجعة pictaria server",
      "وسم immich بالذكاء الاصطناعي",
      "ألبومات immich الذكية",
      "تنظيم الصور مستضاف ذاتيًا",
      "immich ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**‏يضيف Pictaria Server إلى مكتبة Immich وسومًا ووصفًا بنموذج محلي عبر Ollama أو LM Studio أو llama.cpp، وينشئ ألبومات Best-of مرتبة بحسب اختياراتك.** وبحسب الجهة المطوّرة يعمل في حاوية واحدة على عتادك؛ والإثراء اختياري ويمكن اختيار مزوّد سحابي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل الذكاء الاصطناعي في Pictaria Server محليًا؟",
        "answer": "يمكنه ذلك بحسب الجهة المطوّرة. وتذكر الجهة المطوّرة أن Pictaria Server نفسه يعمل على جهازك الخاص وليس خدمة سحابية. وتختار أنت نموذج الإثراء: بحسب الجهة المطوّرة، يُبقي Ollama أو LM Studio أو خادم llama.cpp الصور في بنية تشغّلها أنت، بينما تتلقى OpenAI وOpenRouter وVenice وOllama Cloud وClaude الصور عبر حسابك الخاص. وتذكر الجهة المطوّرة أن الإثراء متوقف افتراضيًا.",
        "bullets": [
          "مفتوح المصدر بترخيص AGPL-3.0-only ومجاني بحسب الجهة المطوّرة؛ صورة حاوية لـ linux/amd64 وlinux/arm64، أو Node.js مباشرة.",
          "يتطلب خادم Immich ومفتاح API؛ الإصدارات منذ 1.3 مُختبرة على Immich 4 فأحدث.",
          "مصمم لشبكة منزلية موثوقة: كلمة مرور مشتركة واحدة وHTTP غير مشفّر، وتنصح الجهة المطوّرة بعدم فتح المنافذ على الإنترنت."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Pictaria Server",
        "anchor": "get-it"
      },
      {
        "label": "خطوات إعداد Pictaria Server",
        "anchor": "setup"
      },
      {
        "label": "لمحة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله",
        "anchor": "what-is-pictaria-server"
      },
      {
        "label": "مزوّدو الذكاء الاصطناعي",
        "anchor": "ai-providers"
      },
      {
        "label": "متطلبات العتاد",
        "anchor": "hardware-requirements"
      },
      {
        "label": "أمثلة الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "الخصوصية والحدود",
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
            "text": "Pictaria Server إضافة مستضافة ذاتيًا لمكتبة الصور Immich مع وسم اختياري بالذكاء الاصطناعي، وتقدّمها الجهة المطوّرة مجانًا."
          },
          {
            "type": "plain-terms",
            "text": "تشغّله بجانب Immich. يقرأ مكتبتك ويعرض الإحصاءات، ويمكنه أن يطلب من نموذج ذكاء اصطناعي وصف الصور ووسمها، ويساعدك على اختيار أفضل لقطة في كل سلسلة صور، ويُبقي الألبومات القائمة على القواعد محدّثة."
          }
        ],
        "items": [
          "Insights وEnrich وCurate وSmart Albums ومركز لتطبيق Pictaria Frame المستقل، كلها في لوحة ويب واحدة.",
          "الذكاء الاصطناعي اختياري: بحسب الجهة المطوّرة، الإثراء متوقف افتراضيًا وتختار نموذجًا محليًا أو سحابيًا.",
          "ترخيص AGPL-3.0-only؛ وتذكر الجهة المطوّرة أنه لا توجد مفاتيح ترخيص ولا ميزات مقفلة ولا قياس عن بُعد.",
          "صدر الإصدار 1.4.0 في 31 ديسمبر 2026.",
          "الوصول بكلمة مرور مشتركة واحدة؛ وقد صممته الجهة المطوّرة كأداة للشبكة المحلية لا للتعرّض المباشر للإنترنت."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نختبره عمليًا: تستند هذه المراجعة إلى المستودع والتوثيق وموقع المطوّر."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Pictaria Server",
        "content": [
          "**يُثبَّت Pictaria Server بملف Docker Compose وملف .env يحمل عنوان Immich ومفتاح API؛ ولا يوجد مثبّت لسطح المكتب.** تثبّت الجهة المطوّرة الإصدار في وسم الصورة، والبديل هو تشغيل Node.js مباشرة."
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[pictaria.ai](https://pictaria.ai)"
          },
          {
            "العنصر": "البدء السريع",
            "الرابط": "[صفحة الخادم](https://pictaria.ai/server)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[البدء السريع في README](https://github.com/pictaria-ai/pictaria-server#quick-start-docker)"
          },
          {
            "العنصر": "الوثائق",
            "الرابط": "[pictaria.ai/docs](https://pictaria.ai/docs)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[Pictaria Server على GitHub](https://github.com/pictaria-ai/pictaria-server)"
          },
          {
            "العنصر": "الإصدارات",
            "الرابط": "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases)"
          },
          {
            "العنصر": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية Pictaria](https://pictaria.ai/privacy)"
          },
          {
            "العنصر": "الشروط",
            "الرابط": "[شروط Pictaria](https://pictaria.ai/terms)"
          }
        ],
        "note": "يتطلب خادم Immich قيد التشغيل ومفتاح API من Immich؛ وتسرد الوثائق 15 صلاحية لمفتاح بأقل الامتيازات. تتضمن الإصدارات صورة حاوية وليس ملفات تثبيت. تذكر الشروط شركة AEDR Advisors LLC وبند القانون الواجب التطبيق لولاية وايومنغ. أما Pictaria Frame، تطبيق إطار الصور المستقل لنظام Android، فلا تغطيه هذه المراجعة."
      },
      "setup": {
        "id": "setup",
        "title": "خطوات إعداد Pictaria Server",
        "content": [
          "**خطوات Docker من [البدء السريع](https://github.com/pictaria-ai/pictaria-server#quick-start-docker) و[قائمة التشغيل الأول](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md).**"
        ],
        "numberedItems": [
          "أنشئ مجلدًا ونزّل docker-compose.yml و‎.env.example (احفظه باسم ‎.env) من وسم الإصدار المطلوب.",
          "اضبط في ‎.env القيم IMMICH_BASE_URL وIMMICH_API_KEY وAPP_PASSWORD غير فارغة.",
          "شغّل `docker compose pull` ثم `docker compose up -d`.",
          "افتح `http://your-host:4080` وسجّل الدخول.",
          "فعّل الوسوم في Immich للحساب المالك للمفتاح.",
          "اختياري: اختر مزوّد الذكاء الاصطناعي من Settings → AI Providers وابدأ Enrich."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "لمحة سريعة",
        "columns": [
          "الخاصية",
          "Pictaria Server"
        ],
        "rows": [
          {
            "الخاصية": "الإصدار",
            "Pictaria Server": "1.4.0"
          },
          {
            "الخاصية": "آخر تحديث",
            "Pictaria Server": "31 ديسمبر 2026"
          },
          {
            "الخاصية": "الرخصة",
            "Pictaria Server": "AGPL-3.0-only"
          },
          {
            "الخاصية": "المنصة",
            "Pictaria Server": "صورة Docker (amd64 وarm64) أو Node.js مباشرة"
          },
          {
            "الخاصية": "مكان التشغيل",
            "Pictaria Server": "الخادم على جهازك؛ نموذج الذكاء الاصطناعي باختيارك"
          },
          {
            "الخاصية": "مزوّدو الذكاء الاصطناعي",
            "Pictaria Server": "Ollama وLM Studio وllama.cpp؛ OpenAI وClaude وغيرها"
          },
          {
            "الخاصية": "العتاد",
            "Pictaria Server": "لا حد أدنى مذكور؛ يتوقف على النموذج"
          },
          {
            "الخاصية": "السعر",
            "Pictaria Server": "مجاني بحسب الجهة المطوّرة"
          },
          {
            "الخاصية": "الجهة المطوّرة",
            "Pictaria Server": "AEDR Advisors LLC وتعمل باسم Pictaria"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pictaria-server",
        "title": "ما الذي يفعله Pictaria Server",
        "content": [
          "**يعمل Pictaria Server بجانب Immich ويقرأ مكتبته عبر مفتاح API ويضيف خمس أدوات في لوحة ويب واحدة.** يعرض Insights الصور حسب السنة وجدولًا زمنيًا للرحلات ورسمًا لعلاقات الأشخاص وأرقامًا قياسية؛ ويصنّف Enrich الصور بنموذج ذكاء اصطناعي ويمكنه مزامنة وسوم الذكاء الاصطناعي مع Immich؛ ويجمع Curate الصور المتتابعة وشبه المكررة في أكوام مع اقتراح الصورة الأفضل؛ ويُبقي Smart Albums ألبومات Immich الحقيقية محدّثة اعتمادًا على قواعد محفوظة.",
          "ويدير الخادم نفسه أيضًا Pictaria Frame، وهو تطبيق Android مستقل لإطار الصور: يعرض Frame Remote وFrame Metrics ما يظهر على كل إطار ويتحكمان به، ويتولى Voice الأوامر الصوتية والأسئلة عن الصور للإطار. وبحسب الجهة المطوّرة، تتقدم قرارات الإنسان دائمًا على مخرجات الذكاء الاصطناعي.",
          "بحسب الوثائق، تُعدَّل الإعدادات من واجهة الويب دون إعادة تشغيل، وتُحفَظ الحالة كلها في مجلد بيانات واحد مع نسخ احتياطي تلقائي. وتذكر الجهة المطوّرة أن المشروع غير تابع لـ Immich وأن الخادم يكتب فقط الوسوم والألبومات والأوصاف التي تفعّلها."
        ]
      },
      "details": {
        "id": "ai-providers",
        "title": "مزوّدو الذكاء الاصطناعي والإعداد",
        "content": [
          "**يعمل Enrich مع أي نموذج رؤية تربطه، وتوثّق الجهة المطوّرة الخيارات المحلية والسحابية جنبًا إلى جنب.** بحسب الوثائق، يُبقي الخادم المحلي الصور في بنية تشغّلها أنت؛ أما المزوّد السحابي فيتلقاها عبر حسابك الخاص ووفق شروطه."
        ],
        "columns": [
          "المزوّد",
          "مكان التشغيل"
        ],
        "rows": [
          {
            "المزوّد": "Ollama",
            "مكان التشغيل": "جهازك أو خادمك، دون مفتاح"
          },
          {
            "المزوّد": "LM Studio",
            "مكان التشغيل": "جهازك الخاص"
          },
          {
            "المزوّد": "llama.cpp / متوافق مع OpenAI",
            "مكان التشغيل": "خادم تختاره"
          },
          {
            "المزوّد": "OpenAI وOpenRouter وVenice",
            "مكان التشغيل": "سحابي، بمفتاح API خاص بك"
          },
          {
            "المزوّد": "Ollama Cloud",
            "مكان التشغيل": "سحابي، بمفتاح API خاص بك"
          },
          {
            "المزوّد": "Claude (Anthropic)",
            "مكان التشغيل": "سحابي، مفتاح API لـ Console مع فوترة"
          }
        ],
        "note": "تذكر قائمة النماذج لدى الجهة المطوّرة نماذج سحابية (Venice وOpenAI) كنقطة بداية في تثبيتها المرجعي، وتسرد نماذج LM Studio وOllama كبدائل محلية، دون اختبارات أداء للعتاد."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "columns": [
          "النموذج",
          "التنزيل",
          "ملاحظة"
        ],
        "rows": [
          {
            "النموذج": "qwen3-vl:8b",
            "التنزيل": "نحو 6 غيغابايت",
            "ملاحظة": "اختبره المطوّر"
          },
          {
            "النموذج": "gemma3:4b",
            "التنزيل": "نحو 3 غيغابايت",
            "ملاحظة": "الأخف؛ وصف أبسط"
          },
          {
            "النموذج": "qwen3-vl:30b",
            "التنزيل": "نحو 19 غيغابايت",
            "ملاحظة": "ذاكرة موحدة 48 غيغابايت فأكثر"
          }
        ],
        "note": "لا يحدد التوثيق حدًا أدنى للخادم نفسه؛ وهذه [أمثلة Ollama](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md#local-ollama-from-zero) لنموذج الذكاء الاصطناعي."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**وسم المكتبة ليلًا.** شغّل Enrich بنموذج محلي؛ ويمكن مزامنة الوسوم إلى Immich.",
          "**اختيار أفضل لقطة متتالية.** يجمع Curate الصور المتشابهة ويقترح واحدة تؤكدها أنت.",
          "**ألبوم «أفضل 50».** ألبوم ذكي بنص حر في وضع Best of يرتب النتائج حسب قراراتك في Curate وتقييمات الصور ([الألبومات](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ALBUMS.md))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**استخدام 127.0.0.1 لـ Ollama من داخل Docker.** هذا هو الحاوية نفسها؛ يذكر التوثيق `http://host.docker.internal:11434`.",
          "**نسيان تفعيل Tags في Immich.** صلاحيات المفتاح وحدها لا تكفي ([القائمة](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md)).",
          "**فتح منفذ للخادم.** يستخدم HTTP غير مشفّر بكلمة مرور واحدة؛ استخدم VPN أو وكيلًا عكسيًا.",
          "**الترقية دون قراءة الملاحظات.** تغيّر الإصدارات بنية قاعدة البيانات؛ راجع [Upgrading](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/UPGRADING.md)."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**بحسب الجهة المطوّرة، لا يتضمن Pictaria Server قياسًا عن بُعد ولا تحليلات ولا خدمة سحابية تديرها Pictaria، ولا يتصل إلا بالخدمات التي تضبطها أنت.**"
        ],
        "items": [
          "يوفّر خادم Immich الصور، وبحسب الجهة المطوّرة لا يتلقى إلا الوسوم والألبومات والأوصاف أو المواقع التي تفعّلها.",
          "يرسل Enrich حجم الصورة المختار إلى النموذج المحدد؛ ومع مزوّد سحابي يتلقاها المزوّد عبر حسابك الخاص.",
          "يرسل الأمر الصوتي Interesting معاينة الصورة الحالية وتاريخها وموقعها واسم ملفها إلى نموذج الإجابة الصوتية الذي اخترته، سواء كان Enrich مفعّلًا أم لا.",
          "يرسل الطقس اسم مدينة أو رمزًا بريديًا أمريكيًا إلى Open-Meteo؛ ويرسل تسمية الأماكن الاختيارية عبر Geoapify الإحداثيات؛ ويتلقى مزوّد تحويل النص إلى كلام نص الإجابة.",
          "يستخدم الخادم HTTP غير مشفّر مع كلمة مرور مشتركة ودون حسابات مستخدمين؛ وتنصح الجهة المطوّرة بوكيل عكسي أو VPN بدلًا من فتح المنافذ.",
          "يتطلب التشغيل دون كلمة مرور إعدادًا صريحًا هو ALLOW_INSECURE_OPEN، وتصفه الجهة المطوّرة بأنه خطر؛ وتغطي تحديثات الأمان أحدث إصدار فقط.",
          "تحتوي مكتبتك على صور أشخاص آخرين، وتقرأ ميزات الأشخاص مجموعات الوجوه في Immich؛ راجع قواعد البيانات الشخصية في بلدك. هذا ليس استشارة قانونية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pictaria Server مقابل البدائل",
        "content": [
          "هذه أدوات صور مستضافة ذاتيًا بذكاء اصطناعي محلي أو اختياري."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Pictaria Server",
            "اخترها عندما": "تستخدم Immich بالفعل وتريد إحصاءات ووسومًا بالذكاء الاصطناعي ومراجعة أفضل الصور وألبومات قائمة على القواعد",
            "السعر": "مجاني بحسب الجهة المطوّرة"
          },
          {
            "الأداة": "[Immich](/ar/power-local-llm/immich-review)",
            "اخترها عندما": "تحتاج إلى مكتبة الصور نفسها؛ ويضيف Pictaria Server إليها",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Facet](/ar/power-local-llm/facet-review)",
            "اخترها عندما": "تريد معرضًا مستقلًا للتقييم والفرز بنماذج على جهازك",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[LibrePhotos](/ar/power-local-llm/librephotos-review)",
            "اخترها عندما": "تريد مكتبة متكاملة بذكاء اصطناعي مدمج على جهازك",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Pictaria Server مجاني؟",
            "a": "نعم بحسب الجهة المطوّرة. الشيفرة بترخيص AGPL-3.0-only، وبحسب الجهة المطوّرة لا توجد مفاتيح ترخيص ولا ميزات مقفلة. يضيف مفتاح الداعم الاختياري شارة ويوصف بأنه شكر وليس عملية شراء."
          },
          {
            "q": "هل أحتاج إلى Immich؟",
            "a": "نعم. هو مرافق لمكتبة Immich واحدة. وبحسب التوثيق بُنيت الإصدارات منذ 1.3 واختُبرت لإصدار Immich 4 فأحدث؛ ولا يزال Immich 2 و3 يتصلان لكنهما لم يعودا يُختبران."
          },
          {
            "q": "هل يعمل الذكاء الاصطناعي محليًا؟",
            "a": "فقط إذا اخترت مزوّدًا محليًا مثل Ollama أو LM Studio أو خادم llama.cpp. المزوّدون السحابيون مدعومون أيضًا، وتذكر الجهة المطوّرة أن الإثراء بالذكاء الاصطناعي متوقف افتراضيًا."
          },
          {
            "q": "هل أستطيع استخدامه خارج المنزل؟",
            "a": "صممته الجهة المطوّرة لشبكة محلية أو VPN موثوقة وتنصح بعدم فتح المنافذ. استخدم وكيلًا عكسيًا بـ HTTPS أو نفقًا مثل Tailscale أو WireGuard."
          },
          {
            "q": "ما العتاد المطلوب؟",
            "a": "لا تذكر الوثائق حدًا أدنى للخادم نفسه. يتوقف المطلوب على نموذج الذكاء الاصطناعي الذي تربطه، فيحدده نموذج الرؤية المحلي."
          },
          {
            "q": "هل تطبيق Android مضمَّن؟",
            "a": "لا. Pictaria Frame تطبيق إطار صور مستقل على Google Play، وتصفه الجهة المطوّرة بأنه فتح لمرة واحدة دون اشتراك. تغطي هذه المراجعة الخادم فقط."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Pictaria Server مستخدمي Immich الذين يشغّلون خادمهم الخاص ويريدون إحصاءات ومراجعة أفضل الصور وألبومات قائمة على القواعد، مع حرية إبقاء الذكاء الاصطناعي على نموذج محلي أو استخدام نموذج سحابي.",
          "التحفظات: يحتاج إلى خادم Immich قائم، وهو أداة للشبكة المحلية بكلمة مرور مشتركة واحدة، والذكاء الاصطناعي المحلي عليك إعداده بينما تذكر قائمة النماذج لدى الجهة المطوّرة نماذج سحابية كنقطة بداية، وأُنشئ المستودع في أغسطس 2026."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub README](https://github.com/pictaria-ai/pictaria-server) — الميزات وخطوات التثبيت وقسم الخصوصية.",
          "[صفحة الخادم](https://pictaria.ai/server) — الوحدات والبدء السريع عبر Docker.",
          "[سياسة خصوصية Pictaria](https://pictaria.ai/privacy) — ما يرسله الخادم وإلى أين، ومن يشغّله.",
          "[شروط Pictaria](https://pictaria.ai/terms) — الإشارة إلى الترخيص والقانون الواجب التطبيق وبرنامج الداعمين.",
          "[docs/ENRICH.md](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md) — المزوّدون المحليون والسحابيون.",
          "[SECURITY.md](https://github.com/pictaria-ai/pictaria-server/blob/main/SECURITY.md) — نموذج التهديدات والإصدارات المدعومة.",
          "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases) — الإصدار 1.4.0 وملاحظة الحاوية."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي.",
          "[مقارنة أدوات الصور والفيديو](/ar/power-local-llm/local-llm-images-video-compared) — مقارنة فئة أدوات الصور والفيديو."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-24",
    "dateModified": "2026-12-24",
    "next_refresh_due": "2027-06-24",
    "theme": "Overview & Reference",
    "heroImage": "/images/pictaria-server-review-hero-ko.webp",
    "title": "Pictaria Server 리뷰: Immich 로컬 AI 사진",
    "seoTitle": "Pictaria Server 리뷰: Immich 로컬 AI 사진",
    "intro": "Pictaria Server는 사진 라이브러리 Immich를 위한 오픈 소스 확장으로, 개발사가 무료로 제공합니다. 개발사에 따르면 내 하드웨어에서 컨테이너 하나로 실행되며, 라이브러리 통계, 선택형 AI 캡션과 태그, 베스트 샷 선별 과정, 자동으로 갱신되는 앨범을 제공합니다. 이 리뷰에서는 기능, 사용할 수 있는 AI 제공자, 네트워크 밖으로 나가는 데이터, 비교 대상을 다룹니다.",
    "metaDescription": "Immich에 로컬 AI 태그, 베스트 컷 선택, Best-of 앨범을 더하세요. Pictaria Server는 AGPL-3.0 무료이며 Ollama와 LM Studio를 지원합니다.",
    "twitterDescription": "Pictaria Server: Immich 라이브러리에 로컬 AI 태그와 Best-of 앨범을 더합니다.",
    "audience": "자체 서버에서 Immich를 운영하며 라이브러리 통계, AI 태깅, 베스트 샷 선별, 규칙 기반 앨범을 원하는 분을 위한 글입니다. AI 모델은 로컬과 클라우드 중에서 고를 수 있습니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "pictaria server review",
    "targetKeywords": [
      "pictaria server 리뷰",
      "immich ai 태그",
      "immich 스마트 앨범",
      "셀프 호스팅 사진 정리",
      "immich ollama"
    ],
    "current_models_mentioned": [],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**Pictaria Server는 Ollama, LM Studio, llama.cpp의 로컬 모델로 Immich 사진에 AI 태그와 설명을 붙이고, 내가 고른 결과를 반영한 Best-of 앨범을 만듭니다.** 개발사에 따르면 내 하드웨어의 컨테이너 하나로 실행되며, AI 처리는 선택 사항이고 클라우드 제공업체를 고를 수도 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Pictaria Server의 AI는 로컬에서 실행되나요?",
        "answer": "개발사에 따르면 그렇게 할 수 있습니다. 개발사는 Pictaria Server 자체가 내 하드웨어에서 실행되며 클라우드 서비스가 아니라고 밝힙니다. AI 보강에 쓸 모델은 직접 고릅니다. 개발사에 따르면 Ollama, LM Studio, llama.cpp 서버를 쓰면 사진이 내가 운영하는 환경에 머물고, OpenAI, OpenRouter, Venice, Ollama Cloud, Claude를 쓰면 내 계정을 통해 이미지가 제공자에게 전달됩니다. 개발사는 AI 보강이 기본값으로 꺼져 있다고 밝힙니다.",
        "bullets": [
          "AGPL-3.0-only 라이선스의 오픈 소스이며 개발사에 따르면 무료입니다. linux/amd64와 linux/arm64용 컨테이너 이미지 또는 Node.js 직접 실행을 지원합니다.",
          "기존 Immich 서버와 API 키가 필요하며, 1.3 이후 버전은 Immich 4 이상에서 테스트됩니다.",
          "신뢰할 수 있는 가정 내 네트워크용으로 설계되었습니다. 공유 비밀번호 하나, 암호화되지 않은 HTTP를 쓰며 개발사는 포트 포워딩을 권하지 않습니다."
        ],
        "updatedDate": "2026-12-24"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Pictaria Server 받기",
        "anchor": "get-it"
      },
      {
        "label": "Pictaria Server 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-pictaria-server"
      },
      {
        "label": "AI 제공자",
        "anchor": "ai-providers"
      },
      {
        "label": "하드웨어 요구 사항",
        "anchor": "hardware-requirements"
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
            "text": "Pictaria Server는 사진 라이브러리 Immich를 위한 셀프 호스팅 확장으로, AI 태깅은 선택 사항이며 개발사가 무료로 제공합니다."
          },
          {
            "type": "plain-terms",
            "text": "Immich 옆에서 실행합니다. 라이브러리를 읽어 통계를 보여 주고, AI 모델에 사진 캡션과 태그를 맡길 수 있으며, 연사에서 베스트 샷을 고르도록 돕고, 규칙 기반 앨범을 최신 상태로 유지합니다."
          }
        ],
        "items": [
          "Insights, Enrich, Curate, Smart Albums와 별도 앱 Pictaria Frame용 허브를 웹 대시보드 하나에 담았습니다.",
          "AI는 선택 사항입니다. 개발사에 따르면 AI 보강은 기본값으로 꺼져 있으며 로컬 또는 클라우드 모델을 고릅니다.",
          "AGPL-3.0-only 라이선스이며 개발사에 따르면 라이선스 키, 기능 제한, 원격 측정이 없습니다.",
          "버전 1.4.0은 2026년 12월 31일에 릴리스되었습니다.",
          "접근은 공유 비밀번호 하나로 이루어집니다. 개발사는 인터넷에 직접 노출하는 용도가 아니라 LAN용 도구로 만들었습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 테스트하지 않았습니다. 이 리뷰는 저장소, 문서, 개발사 웹사이트를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Pictaria Server 받기",
        "content": [
          "**Pictaria Server는 Immich 주소와 API 키가 담긴 .env 파일과 Docker Compose 파일로 설치하며, 데스크톱용 설치 프로그램은 없습니다.** 개발사는 이미지 태그로 버전을 고정하며, 대안은 Node.js 직접 실행입니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[pictaria.ai](https://pictaria.ai)"
          },
          {
            "항목": "빠른 시작",
            "링크": "[Server 페이지](https://pictaria.ai/server)"
          },
          {
            "항목": "설치 안내",
            "링크": "[README 빠른 시작](https://github.com/pictaria-ai/pictaria-server#quick-start-docker)"
          },
          {
            "항목": "문서",
            "링크": "[pictaria.ai/docs](https://pictaria.ai/docs)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 Pictaria Server](https://github.com/pictaria-ai/pictaria-server)"
          },
          {
            "항목": "릴리스",
            "링크": "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[Pictaria 개인정보 처리방침](https://pictaria.ai/privacy)"
          },
          {
            "항목": "이용 약관",
            "링크": "[Pictaria 이용 약관](https://pictaria.ai/terms)"
          }
        ],
        "note": "실행 중인 Immich 서버와 Immich API 키가 필요하며, 문서에는 최소 권한 키에 체크할 권한 15개가 나와 있습니다. 릴리스는 컨테이너 이미지를 제공하고 설치 파일은 없습니다. 이용 약관에는 AEDR Advisors LLC와 와이오밍주법을 준거법으로 하는 조항이 나옵니다. 별도의 Android 포토 프레임 앱인 Pictaria Frame은 여기서 다루지 않습니다."
      },
      "setup": {
        "id": "setup",
        "title": "Pictaria Server 설치 방법",
        "content": [
          "**[빠른 시작](https://github.com/pictaria-ai/pictaria-server#quick-start-docker)과 [첫 실행 체크리스트](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md) 기준 Docker 단계입니다.**"
        ],
        "numberedItems": [
          "폴더를 만들고 원하는 릴리스 태그에서 docker-compose.yml과 .env.example(.env로 저장)을 받습니다.",
          ".env에 IMMICH_BASE_URL, IMMICH_API_KEY, 비어 있지 않은 APP_PASSWORD를 설정합니다.",
          "`docker compose pull`과 `docker compose up -d`를 실행합니다.",
          "`http://호스트:4080`을 열고 로그인합니다.",
          "Immich에서 키 소유 계정의 태그 기능을 켭니다.",
          "선택: Settings → AI Providers에서 AI를 고르고 Enrich를 시작합니다."
        ]
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Pictaria Server"
        ],
        "rows": [
          {
            "항목": "버전",
            "Pictaria Server": "1.4.0"
          },
          {
            "항목": "최종 업데이트",
            "Pictaria Server": "2026년 12월 31일"
          },
          {
            "항목": "라이선스",
            "Pictaria Server": "AGPL-3.0-only"
          },
          {
            "항목": "플랫폼",
            "Pictaria Server": "Docker 이미지(amd64, arm64) 또는 Node.js"
          },
          {
            "항목": "실행 위치",
            "Pictaria Server": "서버는 내 하드웨어, AI 모델은 선택"
          },
          {
            "항목": "AI 제공자",
            "Pictaria Server": "Ollama, LM Studio, llama.cpp, OpenAI, Claude 등"
          },
          {
            "항목": "하드웨어",
            "Pictaria Server": "최소 사양 미기재, AI 모델에 따라 다름"
          },
          {
            "항목": "가격",
            "Pictaria Server": "무료(개발사 설명)"
          },
          {
            "항목": "개발사",
            "Pictaria Server": "AEDR Advisors LLC(Pictaria 명의)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-pictaria-server",
        "title": "Pictaria Server의 기능",
        "content": [
          "**Pictaria Server는 Immich 옆에서 실행되며 API 키로 라이브러리를 읽고, 웹 대시보드 하나에 다섯 가지 도구를 더합니다.** Insights는 연도별 사진 수, 여행 타임라인, 인물 관계도, 기록을 보여 주고, Enrich는 AI 모델로 사진을 분류하며 AI 태그를 Immich와 동기화할 수 있습니다. Curate는 연사와 거의 같은 사진을 스택으로 묶어 추천 사진을 제안하고, Smart Albums는 저장한 규칙으로 실제 Immich 앨범을 최신 상태로 유지합니다.",
          "같은 서버가 별도의 Android 포토 프레임 앱 Pictaria Frame도 구동합니다. Frame Remote와 Frame Metrics는 각 프레임에 표시되는 내용을 확인하고 제어하며, Voice는 프레임용 음성 명령과 사진 질문을 처리합니다. 개발사에 따르면 사람의 결정이 항상 AI 출력보다 우선합니다.",
          "문서에 따르면 설정은 웹 화면에서 재시작 없이 바꿀 수 있고, 모든 상태는 자동 백업이 있는 데이터 디렉터리 하나에 저장됩니다. 개발사는 이 프로젝트가 Immich와 제휴 관계가 아니며 서버는 사용자가 켠 태그, 앨범, 설명만 기록한다고 밝힙니다."
        ]
      },
      "details": {
        "id": "ai-providers",
        "title": "AI 제공자와 설정",
        "content": [
          "**Enrich는 연결한 비전 모델이면 무엇이든 사용하며, 개발사는 로컬과 클라우드 선택지를 나란히 문서화했습니다.** 문서에 따르면 로컬 서버를 쓰면 이미지가 내가 운영하는 환경에 머물고, 클라우드 제공자는 내 계정을 통해 해당 제공자의 약관에 따라 이미지를 받습니다."
        ],
        "columns": [
          "제공자",
          "실행 위치"
        ],
        "rows": [
          {
            "제공자": "Ollama",
            "실행 위치": "내 컴퓨터 또는 서버, 키 불필요"
          },
          {
            "제공자": "LM Studio",
            "실행 위치": "내 컴퓨터"
          },
          {
            "제공자": "llama.cpp / OpenAI 호환",
            "실행 위치": "직접 고른 서버"
          },
          {
            "제공자": "OpenAI, OpenRouter, Venice",
            "실행 위치": "클라우드, 내 API 키"
          },
          {
            "제공자": "Ollama Cloud",
            "실행 위치": "클라우드, 내 API 키"
          },
          {
            "제공자": "Claude(Anthropic)",
            "실행 위치": "클라우드, 과금되는 Console API 키"
          }
        ],
        "note": "개발사의 모델 목록은 참조 설치의 출발점으로 클라우드 모델(Venice, OpenAI)을 들고, LM Studio와 Ollama 모델은 로컬 대안으로 소개하며 하드웨어 벤치마크는 없습니다."
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "columns": [
          "모델",
          "다운로드",
          "비고"
        ],
        "rows": [
          {
            "모델": "qwen3-vl:8b",
            "다운로드": "약 6 GB",
            "비고": "개발사 테스트"
          },
          {
            "모델": "gemma3:4b",
            "다운로드": "약 3 GB",
            "비고": "가장 가벼움, 설명은 단순"
          },
          {
            "모델": "qwen3-vl:30b",
            "다운로드": "약 19 GB",
            "비고": "통합 메모리 48 GB 이상"
          }
        ],
        "note": "문서는 서버 자체의 최소 사양을 정하지 않습니다. 위 표는 AI 모델용 [Ollama 예시](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md#local-ollama-from-zero)입니다."
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**밤사이 태그 달기.** 로컬 모델로 Enrich를 실행하면 태그를 Immich에 동기화할 수 있습니다.",
          "**연속 촬영에서 한 장 고르기.** Curate가 비슷한 사진을 묶어 추천하면 직접 확정합니다.",
          "**\"Top 50\" 앨범.** Best of 모드의 자유 텍스트 Smart Album은 Curate 결정과 사진 점수로 순위를 매깁니다([앨범](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ALBUMS.md))."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**Docker에서 Ollama에 127.0.0.1 사용.** 컨테이너 자신을 뜻합니다. 문서는 `http://host.docker.internal:11434`를 안내합니다.",
          "**Immich의 Tags 켜기를 잊음.** 키 권한만으로는 부족합니다([체크리스트](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/GETTING-STARTED.md)).",
          "**서버 포트 포워딩.** 비밀번호 하나와 평문 HTTP이므로 VPN이나 리버스 프록시를 쓰십시오.",
          "**안내를 읽지 않고 업데이트.** 릴리스가 DB 스키마를 바꿉니다. [Upgrading](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/UPGRADING.md)을 확인하십시오."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개발사에 따르면 Pictaria Server에는 원격 측정, 분석 기능, Pictaria가 운영하는 클라우드 서비스가 없으며 사용자가 설정한 서비스에만 연결합니다.**"
        ],
        "items": [
          "Immich 서버가 사진을 제공하며, 개발사에 따르면 사용자가 켠 태그, 앨범, 설명, 위치만 받습니다.",
          "Enrich는 선택한 크기의 이미지를 선택한 모델로 보냅니다. 클라우드 제공자를 쓰면 내 계정을 통해 해당 제공자가 받습니다.",
          "음성 명령 Interesting은 현재 사진의 미리보기, 날짜, 위치, 파일 이름을 선택한 음성 답변 모델에 보내며, Enrich가 켜져 있는지와 무관합니다.",
          "날씨 기능은 도시 이름이나 미국 ZIP 코드를 Open-Meteo로 보내고, 선택형 Geoapify 장소 이름 기능은 좌표를 보내며, 음성 합성 제공자는 답변 텍스트를 받습니다.",
          "서버는 암호화되지 않은 HTTP와 공유 비밀번호 하나를 쓰고 사용자 계정이 없습니다. 개발사는 포트 포워딩 대신 리버스 프록시나 VPN을 권합니다.",
          "비밀번호 없이 실행하려면 ALLOW_INSECURE_OPEN을 명시적으로 설정해야 하며 개발사는 이를 위험하다고 설명합니다. 보안 업데이트는 최신 릴리스만 대상입니다.",
          "라이브러리에는 다른 사람의 사진이 있고 인물 기능은 Immich의 얼굴 그룹을 읽습니다. 거주 지역의 개인정보 관련 규정을 확인하세요. 법률 자문이 아닙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Pictaria Server와 대안 비교",
        "content": [
          "모두 로컬 또는 선택형 AI를 쓰는 셀프 호스팅 사진 도구입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Pictaria Server",
            "이럴 때 선택": "이미 Immich를 쓰며 통계, AI 태그, 베스트 샷 선별, 규칙 기반 앨범을 원할 때",
            "가격": "무료(개발사 설명)"
          },
          {
            "도구": "[Immich](/ko/power-local-llm/immich-review)",
            "이럴 때 선택": "사진 라이브러리 자체가 필요할 때. Pictaria Server는 이를 확장함",
            "가격": "무료"
          },
          {
            "도구": "[Facet](/ko/power-local-llm/facet-review)",
            "이럴 때 선택": "내 컴퓨터의 모델로 점수를 매기고 선별하는 독립형 갤러리를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[LibrePhotos](/ko/power-local-llm/librephotos-review)",
            "이럴 때 선택": "기기 내 AI를 내장한 올인원 라이브러리를 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Pictaria Server는 무료인가요?",
            "a": "네, 개발사에 따르면 무료입니다. 코드는 AGPL-3.0-only이며 개발사에 따르면 라이선스 키나 기능 제한이 없습니다. 선택형 후원자 키는 배지를 더해 주며 구매가 아니라 감사의 표시로 설명됩니다."
          },
          {
            "q": "Immich가 필요한가요?",
            "a": "네. Immich 라이브러리 하나를 위한 보조 도구입니다. 문서에 따르면 1.3 이후 버전은 Immich 4 이상용으로 만들어 테스트하며, Immich 2와 3도 연결되지만 더 이상 테스트하지 않습니다."
          },
          {
            "q": "AI가 로컬에서 실행되나요?",
            "a": "Ollama, LM Studio, llama.cpp 서버 같은 로컬 제공자를 고른 경우에만 그렇습니다. 클라우드 제공자도 지원하며 개발사에 따르면 AI 보강은 기본값으로 꺼져 있습니다."
          },
          {
            "q": "집 밖에서도 쓸 수 있나요?",
            "a": "개발사는 신뢰할 수 있는 LAN이나 VPN용으로 만들었고 포트 포워딩을 권하지 않습니다. HTTPS 리버스 프록시나 Tailscale, WireGuard 같은 터널을 쓰세요."
          },
          {
            "q": "어떤 하드웨어가 필요한가요?",
            "a": "문서에는 서버 자체의 최소 사양이 없습니다. 필요한 사양은 연결하는 AI 모델에 달려 있으므로 로컬 비전 모델이 요구 사항을 좌우합니다."
          },
          {
            "q": "Android 앱도 포함되나요?",
            "a": "아니요. Pictaria Frame은 Google Play의 별도 포토 프레임 앱이며 개발사는 구독 없는 1회 잠금 해제로 설명합니다. 이 리뷰는 서버만 다룹니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Pictaria Server는 자체 서버에서 Immich를 운영하며 통계, 베스트 샷 선별, 규칙 기반 앨범을 원하는 분에게 맞고, AI를 로컬 모델에 두거나 클라우드 모델을 쓰는 것을 자유롭게 고를 수 있습니다.",
          "유의할 점은 다음과 같습니다. 기존 Immich 서버가 필요하고 공유 비밀번호 하나로 쓰는 LAN용 도구이며, 로컬 AI는 직접 설정해야 하는데 개발사의 모델 목록은 출발점으로 클라우드 모델을 듭니다. 저장소는 2026년 8월에 만들어졌습니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/pictaria-ai/pictaria-server) — 기능, 설치 단계, 개인정보 항목.",
          "[Server 페이지](https://pictaria.ai/server) — 모듈과 Docker 빠른 시작.",
          "[Pictaria 개인정보 처리방침](https://pictaria.ai/privacy) — 서버가 무엇을 어디로 보내는지, 운영 주체는 누구인지.",
          "[Pictaria 이용 약관](https://pictaria.ai/terms) — 라이선스 안내, 준거법, 후원자 프로그램.",
          "[docs/ENRICH.md](https://github.com/pictaria-ai/pictaria-server/blob/main/docs/ENRICH.md) — 로컬 및 클라우드 제공자.",
          "[SECURITY.md](https://github.com/pictaria-ai/pictaria-server/blob/main/SECURITY.md) — 위협 모델과 지원 버전.",
          "[GitHub Releases](https://github.com/pictaria-ai/pictaria-server/releases) — 버전 1.4.0과 컨테이너 안내."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구.",
          "[이미지·영상 도구 비교](/ko/power-local-llm/local-llm-images-video-compared) — 이미지·영상 도구 카테고리 비교."
        ]
      }
    }
  }
}
