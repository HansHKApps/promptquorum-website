// Reelsaw Review: open-source video clipper (osbytes), self-hosted with Docker or hosted at app.reelsaw.com
// Slug: reelsaw-review
// Facts read 2026-12-25: reelsaw.com (home, pricing, privacy, terms, releases), github.com/osbytes/reelsaw (README, docs/MODELS.md, docs/INSTALL.md, docs/CONFIG.md, docs/TROUBLESHOOTING.md, LICENSING.md, releases, commits). Not hands-on tested. No pictures (owner rule 2026-12-25).
// Hosted prices are vendor-billed USD (SaaS): de/fr/es/ja/pt/ko carry the canonical fallback note in the models table.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "originalSource": "https://reelsaw.com/",
    "nugget": {
      "angle": "a local run takes about as long as the video",
      "fact": "The project's models page says a vendor stack finishes a video in about a fifth of its length and a local CPU stack takes about as long as the video, and that small local models still pick weak moments.",
      "sourceUrl": "https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md",
      "readDate": "2026-12-25"
    },
    "title": "Reelsaw Review: Docs Say a Local Run Takes a Video's Length",
    "seoTitle": "Reelsaw Review: Docs Say Local Runs Take Video Length",
    "intro": "[Reelsaw](https://reelsaw.com) is an AGPL-3.0 open-source tool that turns a long video into short vertical clips with captions, according to its maker, osbytes. You can self-host it with Docker and run it on local models, or use the maker's hosted service. The project's own documentation says a fully local run takes about as long as the video, while a cloud setup takes about a fifth of its length. This review rests on the website, repository and documentation; PromptQuorum has not installed or tested Reelsaw.",
    "metaDescription": "Reelsaw is an AGPL-3.0 video clipper you self-host with Docker. Per its docs a local run takes about as long as the video; update check is on by default.",
    "twitterDescription": "Reelsaw review: open-source video clipper for local AI. A local run takes about as long as the video, per its docs. Sources read, not tested.",
    "audience": "Creators and developers comfortable with Docker who want to know what a local Reelsaw setup costs in time, disk and model quality before installing it.",
    "readTime": "6 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reelsaw review",
    "targetKeywords": [
      "reelsaw review",
      "reelsaw self hosted",
      "reelsaw ollama",
      "open source video clipper",
      "long video to shorts local"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Reelsaw is an open-source video clipper that you run with Docker on your own machine or use as the maker's hosted service.** **Its documentation says model choice decides speed and clip quality, so read the local-mode limits before you install.**",
    "quickAnswerTop": {
      "en": {
        "question": "Can Reelsaw run fully on local models?",
        "answer": "Yes, according to its website and documentation: the installer can set up Ollama for the language model and a local Whisper model for transcription, so no API key is needed. Small local models can pick weaker moments, the documentation says.",
        "bullets": [
          "AGPL-3.0; self-hosted with Docker on macOS, Linux and Windows, or hosted at app.reelsaw.com.",
          "Latest release read: v0.60.9, published on 24 December 2026.",
          "Self-hosted use is free; the hosted service has a free plan and paid plans from $12 per month."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install Reelsaw",
        "anchor": "before-you-install"
      },
      {
        "label": "Get Reelsaw",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What Reelsaw Does",
        "anchor": "what-is"
      },
      {
        "label": "Models and Local Use",
        "anchor": "models-and-local-use"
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
            "text": "Reelsaw is a self-hostable app that turns a long video into short vertical clips with captions."
          },
          {
            "type": "plain-terms",
            "text": "You paste a video link or upload a file, and it transcribes the video, picks moments, reframes them to vertical and adds captions, according to its README."
          }
        ],
        "items": [
          "Self-hosted use is free under AGPL-3.0; the hosted service has paid plans.",
          "Local mode uses Ollama and Speaches; cloud mode uses the model vendors you choose.",
          "It needs Docker; the website names about 10 GB of disk.",
          "Built by osbytes; the hosted service runs at app.reelsaw.com."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install Reelsaw",
        "content": "**Plan for speed, model quality and Docker before you choose local mode.**",
        "items": [
          "Speed: the [models page](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md) says a vendor stack finishes a video in about a fifth of its length and a local CPU stack takes about as long as the video; its measured example is a 20-minute podcast that took 20 minutes on an Apple-silicon laptop.",
          "Model quality: the same page says small local models still pick weak moments and write bland hooks, and names larger ones as noticeably better; the [installer](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) defaults to qwen2.5:14b, about 9 GB, with 24 GB of RAM or a 12 GB GPU.",
          "Mac graphics: the docs say Docker on macOS has no CUDA and advise running Ollama natively to use Metal, while transcription stays on the CPU.",
          "Update check: the [configuration reference](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md) says the app asks GitHub for the latest release every 6 hours, sending no ids or usage, until you set UPDATE_CHECK to false.",
          "Hosted service: the [privacy policy](https://reelsaw.com/privacy) still shows a storage-region placeholder and the [terms](https://reelsaw.com/terms) a governing-law placeholder, so no country or legal entity for osbytes could be read."
        ],
        "note": "Read on 25 December 2026. Pages and release status can change."
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Reelsaw",
        "content": [
          "**Run the one-line installer in a terminal, or open the hosted app; there is no desktop installer.** The installer needs Docker, with Docker Desktop on macOS and Windows."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[Website](https://reelsaw.com)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://github.com/osbytes/reelsaw#install)"
          },
          {
            "Item": "Hosted app",
            "Link": "[Hosted app](https://app.reelsaw.com)"
          },
          {
            "Item": "Documentation",
            "Link": "[Documentation](https://github.com/osbytes/reelsaw/tree/main/docs)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://reelsaw.com/privacy)"
          },
          {
            "Item": "Terms",
            "Link": "[Terms](https://reelsaw.com/terms)"
          },
          {
            "Item": "Source code",
            "Link": "[Source code](https://github.com/osbytes/reelsaw)"
          },
          {
            "Item": "Release notes",
            "Link": "[Release notes](https://reelsaw.com/releases)"
          },
          {
            "Item": "Licence",
            "Link": "[Licence](https://github.com/osbytes/reelsaw/blob/main/LICENSE)"
          }
        ],
        "note": "The README gives a bash command for macOS, Linux and WSL2 and a PowerShell command for Windows. The first account you create becomes the admin. The website names Docker with Compose and about 10 GB of disk."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Reelsaw"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Reelsaw": "v0.60.9"
          },
          {
            "Attribute": "Last updated",
            "Reelsaw": "24 December 2026 (release v0.60.9)"
          },
          {
            "Attribute": "Licence",
            "Reelsaw": "AGPL-3.0; hosted billing code under a separate licence"
          },
          {
            "Attribute": "Platforms",
            "Reelsaw": "macOS, Linux and Windows through Docker"
          },
          {
            "Attribute": "Price",
            "Reelsaw": "Self-hosted free; hosted from $12 per month"
          },
          {
            "Attribute": "Agent access",
            "Reelsaw": "MCP server at /api/mcp"
          },
          {
            "Attribute": "Maker",
            "Reelsaw": "osbytes"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "What Reelsaw Does",
        "content": [
          "**Reelsaw finds standalone moments in a long video and renders them as vertical 9:16 clips with captions.** The README lists face tracking, active-speaker detection, split-screen layouts, transcript clean-up and checkpointed jobs that resume after a crash.",
          "The README says every feature is also an MCP tool, so agents such as Claude Code, Cursor or n8n can drive it, and that the hosted app runs the same code. The billing additions are licensed separately."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Models and Local Use",
        "content": [
          "**Reelsaw is hybrid: you pick the language and transcription models, local or cloud.**"
        ],
        "columns": [
          "Item",
          "What the project says"
        ],
        "rows": [
          {
            "Item": "Local language model",
            "What the project says": "Ollama, for example qwen2.5:14b"
          },
          {
            "Item": "Local transcription",
            "What the project says": "Speaches (faster-whisper), a compose profile"
          },
          {
            "Item": "Cloud models",
            "What the project says": "OpenAI, Anthropic, Google, Groq and compatible APIs"
          },
          {
            "Item": "GPU",
            "What the project says": "Optional NVIDIA GPU for transcription and Ollama"
          },
          {
            "Item": "Hosted Free plan",
            "What the project says": "20 source minutes per month, with watermark"
          },
          {
            "Item": "Hosted Starter plan",
            "What the project says": "$12 per month, 100 source minutes"
          },
          {
            "Item": "Higher hosted plans",
            "What the project says": "Creator $29 and Pro $59 per month"
          }
        ],
        "note": "Hosted plan prices were read from the pricing page on 25 December 2026 and can change."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**On a self-hosted copy with local models, the website says nothing leaves the machine and no key is needed.** We did not inspect network traffic to check this, and the update check described above still contacts GitHub by default."
        ],
        "items": [
          "The [privacy policy](https://reelsaw.com/privacy) covers only the hosted service: it keeps source videos for 30 days and rendered clips for 90 days, and names Deepgram and Anthropic, through Vercel's AI Gateway, as processors.",
          "The [installation guide](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) says the installed app listens on 127.0.0.1 and holds later sign-ups for admin approval.",
          "Link sources are fetched with yt-dlp; the [troubleshooting guide](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md) describes optional cookie files and proxy pools for YouTube's bot checks and age limits, and warns that YouTube can flag accounts used that way. Check the source site's terms before you download.",
          "The website footer says Reelsaw is not affiliated with YouTube, TikTok or Meta."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reelsaw vs. Alternatives",
        "content": [
          "These long-video-to-short-clip tools are also in the directory."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Reelsaw",
            "Pick it when": "You want a self-hosted clipper with local model options",
            "Price": "Free self-hosted; hosted from $12/month"
          },
          {
            "Tool": "[OpenShorts](/power-local-llm/openshorts-review)",
            "Pick it when": "You want a hosted option plus self-hosting",
            "Price": "Free self-hosted; hosted from $12/month"
          },
          {
            "Tool": "[AutoClip](/power-local-llm/autoclip-review)",
            "Pick it when": "You prefer a desktop app",
            "Price": "Free; MIT"
          },
          {
            "Tool": "[Short Video Factory](/power-local-llm/short-video-factory-review)",
            "Pick it when": "You want videos built from your own material",
            "Price": "Free; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Reelsaw free?",
            "a": "Self-hosted use is free under AGPL-3.0. The hosted service has a free plan with a watermark and paid plans, according to its pricing page."
          },
          {
            "q": "Does Reelsaw need an API key?",
            "a": "Not for a fully local setup, according to the website. Cloud model vendors need their own keys."
          },
          {
            "q": "Does Reelsaw run on Windows?",
            "a": "Yes, through Docker Desktop and a PowerShell installer, according to the README; macOS and Linux use a bash installer."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Reelsaw suits people who are comfortable with Docker and want to cut clips from long recordings on their own machine, and who accept slower and plainer results from small local models.",
          "Speed, clip quality and the maker's local-processing statements were not tested here. If you need quick results, the documentation points to cloud providers or the hosted service, which send your video content to third parties."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Reelsaw website](https://reelsaw.com) — product description and install paths.",
          "[GitHub repository](https://github.com/osbytes/reelsaw) — README, licence and releases.",
          "[Models page](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md) — local setup and processing times.",
          "[Installation guide](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) — installer behaviour.",
          "[Configuration reference](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md) — update check.",
          "[Licensing file](https://github.com/osbytes/reelsaw/blob/main/LICENSING.md) — AGPL and enterprise folders.",
          "[Pricing page](https://reelsaw.com/pricing) — hosted plans.",
          "[Privacy policy](https://reelsaw.com/privacy) and [terms](https://reelsaw.com/terms) — hosted service.",
          "[Troubleshooting guide](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md) — downloads and cookies."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenShorts review](/power-local-llm/openshorts-review) — clip maker with hosted and self-hosted options.",
          "[AutoClip review](/power-local-llm/autoclip-review) — open-source desktop clipper.",
          "[Ollama review](/power-local-llm/ollama-review) — the runtime Reelsaw uses for local models.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Reelsaw Review: Laut Doku dauert lokal so lang wie das Video",
    "seoTitle": "Reelsaw Review: Laut Doku lokal so lang wie das Video",
    "intro": "[Reelsaw](https://reelsaw.com) ist ein Open-Source-Werkzeug unter AGPL-3.0, das laut seinem Hersteller osbytes ein langes Video in kurze Hochformat-Clips mit Untertiteln verwandelt. Sie können es mit Docker selbst betreiben und mit lokalen Modellen nutzen oder den gehosteten Dienst des Herstellers verwenden. Laut eigener Dokumentation dauert ein rein lokaler Lauf etwa so lang wie das Video, ein Cloud-Setup etwa ein Fünftel davon. Grundlage sind Website, Repository und Dokumentation; PromptQuorum hat Reelsaw nicht installiert oder getestet.",
    "metaDescription": "Reelsaw ist ein AGPL-3.0-Videoclipper für Docker. Ein rein lokaler Lauf dauert laut Doku so lang wie das Video; die Update-Prüfung ist standardmäßig an.",
    "twitterDescription": "Reelsaw Review: Open-Source-Videoclipper für lokale KI. Ein lokaler Lauf dauert laut Doku so lang wie das Video. Quellen gelesen, nicht getestet.",
    "audience": "Creator und Entwickler, die mit Docker vertraut sind und vor der Installation wissen wollen, was ein lokales Reelsaw an Zeit, Speicherplatz und Modellqualität kostet.",
    "readTime": "6 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reelsaw review",
    "targetKeywords": [
      "reelsaw review",
      "reelsaw selbst hosten",
      "reelsaw ollama",
      "open source videoclipper",
      "langes video zu shorts lokal"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Reelsaw ist ein Open-Source-Videoclipper, den Sie mit Docker auf dem eigenen Rechner betreiben oder als gehosteten Dienst des Herstellers nutzen.** **Laut Dokumentation entscheidet die Modellwahl über Tempo und Clip-Qualität; lesen Sie die Grenzen des lokalen Modus vor der Installation.**",
    "quickAnswerTop": {
      "de": {
        "question": "Kann Reelsaw vollständig mit lokalen Modellen laufen?",
        "answer": "Ja, laut Website und Dokumentation: Der Installer kann Ollama für das Sprachmodell und ein lokales Whisper-Modell für die Transkription einrichten, ein API-Schlüssel ist dafür nicht nötig. Kleine lokale Modelle wählen laut Dokumentation teils schwächere Momente.",
        "bullets": [
          "AGPL-3.0; selbst gehostet mit Docker unter macOS, Linux und Windows oder gehostet auf app.reelsaw.com.",
          "Zuletzt gelesene Version: v0.60.9 vom 24. Dezember 2026.",
          "Selbst gehostet kostenlos; der gehostete Dienst hat einen Gratistarif und Bezahltarife ab 12 $ pro Monat."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie Reelsaw installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Reelsaw bekommen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Was Reelsaw macht",
        "anchor": "what-is"
      },
      {
        "label": "Modelle und lokale Nutzung",
        "anchor": "models-and-local-use"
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
            "text": "Reelsaw ist eine selbst hostbare App, die ein langes Video in kurze Hochformat-Clips mit Untertiteln verwandelt."
          },
          {
            "type": "plain-terms",
            "text": "Sie fügen einen Videolink ein oder laden eine Datei hoch; laut README transkribiert Reelsaw das Video, wählt Momente, schneidet sie ins Hochformat und blendet Untertitel ein."
          }
        ],
        "items": [
          "Selbst gehostet kostenlos unter AGPL-3.0; der gehostete Dienst hat Bezahltarife.",
          "Der lokale Modus nutzt Ollama und Speaches; der Cloud-Modus die Modellanbieter Ihrer Wahl.",
          "Benötigt Docker; die Website nennt etwa 10 GB Speicherplatz.",
          "Entwickelt von osbytes; der gehostete Dienst läuft auf app.reelsaw.com."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie Reelsaw installieren",
        "content": "**Planen Sie Tempo, Modellqualität und Docker ein, bevor Sie den lokalen Modus wählen.**",
        "items": [
          "Tempo: Laut [Modellseite](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md) braucht ein Cloud-Setup etwa ein Fünftel der Videolänge, ein lokales CPU-Setup etwa so lang wie das Video; das gemessene Beispiel ist ein 20-Minuten-Podcast, der auf einem Apple-Silicon-Laptop 20 Minuten dauerte.",
          "Modellqualität: Dieselbe Seite sagt, kleine lokale Modelle wählten weiterhin schwache Momente und schrieben fade Aufhänger; größere seien spürbar besser. Der [Installer](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) wählt qwen2.5:14b (etwa 9 GB) bei 24 GB RAM oder 12 GB GPU-Speicher.",
          "Mac-Grafik: Laut Doku hat Docker unter macOS kein CUDA; empfohlen wird, Ollama nativ für Metal zu betreiben, während die Transkription auf der CPU bleibt.",
          "Update-Prüfung: Laut [Konfigurationsreferenz](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md) fragt die App alle 6 Stunden bei GitHub nach der neuesten Version, ohne IDs oder Nutzungsdaten, bis Sie UPDATE_CHECK auf false setzen.",
          "Gehosteter Dienst: Die [Datenschutzerklärung](https://reelsaw.com/privacy) zeigt noch einen Platzhalter für die Speicherregion und die [Nutzungsbedingungen](https://reelsaw.com/terms) einen Platzhalter für das anwendbare Recht; ein Land oder eine juristische Person für osbytes ließ sich nicht erkennen."
        ],
        "note": "Gelesen am 25. Dezember 2026. Seiten und Versionsstand können sich ändern."
      },
      "getIt": {
        "id": "get-it",
        "title": "Reelsaw bekommen",
        "content": [
          "**Führen Sie den Einzeiler-Installer im Terminal aus oder öffnen Sie die gehostete App; einen Desktop-Installer gibt es nicht.** Der Installer braucht Docker, unter macOS und Windows Docker Desktop."
        ],
        "columns": [
          "Eintrag",
          "Link"
        ],
        "rows": [
          {
            "Eintrag": "Website",
            "Link": "[Website](https://reelsaw.com)"
          },
          {
            "Eintrag": "Download",
            "Link": "[Download](https://github.com/osbytes/reelsaw#install)"
          },
          {
            "Eintrag": "Gehostete App",
            "Link": "[Gehostete App](https://app.reelsaw.com)"
          },
          {
            "Eintrag": "Dokumentation",
            "Link": "[Dokumentation](https://github.com/osbytes/reelsaw/tree/main/docs)"
          },
          {
            "Eintrag": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://reelsaw.com/privacy)"
          },
          {
            "Eintrag": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen](https://reelsaw.com/terms)"
          },
          {
            "Eintrag": "Quellcode",
            "Link": "[Quellcode](https://github.com/osbytes/reelsaw)"
          },
          {
            "Eintrag": "Versionshinweise",
            "Link": "[Versionshinweise](https://reelsaw.com/releases)"
          },
          {
            "Eintrag": "Lizenz",
            "Link": "[Lizenz](https://github.com/osbytes/reelsaw/blob/main/LICENSE)"
          }
        ],
        "note": "Laut README gibt es einen Bash-Befehl für macOS, Linux und WSL2 und einen PowerShell-Befehl für Windows. Das erste angelegte Konto wird zum Admin. Die Website nennt Docker mit Compose und etwa 10 GB Speicherplatz."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Reelsaw"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Reelsaw": "v0.60.9"
          },
          {
            "Merkmal": "Zuletzt aktualisiert",
            "Reelsaw": "24. Dezember 2026 (Release v0.60.9)"
          },
          {
            "Merkmal": "Lizenz",
            "Reelsaw": "AGPL-3.0; Abrechnungscode des Hosting-Dienstes unter eigener Lizenz"
          },
          {
            "Merkmal": "Plattformen",
            "Reelsaw": "macOS, Linux und Windows über Docker"
          },
          {
            "Merkmal": "Preis",
            "Reelsaw": "Selbst gehostet kostenlos; gehostet ab 12 $ pro Monat"
          },
          {
            "Merkmal": "Agentenzugriff",
            "Reelsaw": "MCP-Server unter /api/mcp"
          },
          {
            "Merkmal": "Hersteller",
            "Reelsaw": "osbytes"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Was Reelsaw macht",
        "content": [
          "**Reelsaw findet in einem langen Video eigenständige Momente und rendert sie als vertikale 9:16-Clips mit Untertiteln.** Laut README gehören Gesichtsverfolgung, Erkennung des aktiven Sprechers, Split-Screen-Layouts, Transkript-Bereinigung und Aufgaben mit Zwischenständen dazu, die nach einem Absturz weiterlaufen.",
          "Laut README ist jede Funktion auch ein MCP-Werkzeug, sodass Agenten wie Claude Code, Cursor oder n8n es steuern können, und die gehostete App führt denselben Code aus. Die Abrechnungsbausteine sind separat lizenziert."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelle und lokale Nutzung",
        "content": [
          "**Reelsaw ist hybrid: Sie wählen Sprach- und Transkriptionsmodell, lokal oder in der Cloud.**"
        ],
        "columns": [
          "Eintrag",
          "Laut Projekt"
        ],
        "rows": [
          {
            "Eintrag": "Lokales Sprachmodell",
            "Laut Projekt": "Ollama, zum Beispiel qwen2.5:14b"
          },
          {
            "Eintrag": "Lokale Transkription",
            "Laut Projekt": "Speaches (faster-whisper), ein Compose-Profil"
          },
          {
            "Eintrag": "Cloud-Modelle",
            "Laut Projekt": "OpenAI, Anthropic, Google, Groq und kompatible APIs"
          },
          {
            "Eintrag": "GPU",
            "Laut Projekt": "Optionale NVIDIA-GPU für Transkription und Ollama"
          },
          {
            "Eintrag": "Gehosteter Gratistarif",
            "Laut Projekt": "20 Quellminuten pro Monat, mit Wasserzeichen"
          },
          {
            "Eintrag": "Gehosteter Starter-Tarif",
            "Laut Projekt": "12 $ pro Monat, 100 Quellminuten"
          },
          {
            "Eintrag": "Höhere gehostete Tarife",
            "Laut Projekt": "Creator 29 $ und Pro 59 $ pro Monat"
          }
        ],
        "note": "Preise der gehosteten Tarife am 25. Dezember 2026 auf der Preisseite gelesen; sie können sich ändern. Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Bei einer selbst gehosteten Kopie mit lokalen Modellen verlässt laut Website nichts den Rechner, und es ist kein Schlüssel nötig.** Den Netzwerkverkehr haben wir nicht geprüft, und die oben beschriebene Update-Prüfung fragt standardmäßig weiterhin bei GitHub an."
        ],
        "items": [
          "Die [Datenschutzerklärung](https://reelsaw.com/privacy) gilt nur für den gehosteten Dienst: Quellvideos werden 30 Tage und gerenderte Clips 90 Tage gespeichert; als Auftragsverarbeiter genannt werden Deepgram und Anthropic über das AI Gateway von Vercel.",
          "Laut [Installationsanleitung](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) lauscht die installierte App auf 127.0.0.1 und hält weitere Anmeldungen zur Freigabe durch den Admin zurück.",
          "Link-Quellen werden mit yt-dlp geladen; die [Fehlerbehebungsanleitung](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md) beschreibt optionale Cookie-Dateien und Proxy-Pools für die Bot-Prüfungen und Altersgrenzen von YouTube und warnt, dass YouTube so genutzte Konten markieren kann. Prüfen Sie vor dem Download die Bedingungen der Quellseite.",
          "Laut Fußzeile der Website ist Reelsaw nicht mit YouTube, TikTok oder Meta verbunden."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reelsaw im Vergleich",
        "content": [
          "Diese Werkzeuge für Clips aus langen Videos stehen ebenfalls im Verzeichnis."
        ],
        "columns": [
          "Werkzeug",
          "Besser, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Reelsaw",
            "Besser, wenn": "Sie einen selbst gehosteten Clipper mit lokalen Modellen wollen",
            "Preis": "Selbst gehostet kostenlos; gehostet ab 12 $/Monat"
          },
          {
            "Werkzeug": "[OpenShorts](/de/power-local-llm/openshorts-review)",
            "Besser, wenn": "Sie eine gehostete Option plus Selbsthosting wollen",
            "Preis": "Selbst gehostet kostenlos; gehostet ab 12 $/Monat"
          },
          {
            "Werkzeug": "[AutoClip](/de/power-local-llm/autoclip-review)",
            "Besser, wenn": "Sie eine Desktop-App bevorzugen",
            "Preis": "Kostenlos; MIT"
          },
          {
            "Werkzeug": "[Short Video Factory](/de/power-local-llm/short-video-factory-review)",
            "Besser, wenn": "Sie Videos aus eigenem Material bauen wollen",
            "Preis": "Kostenlos; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Reelsaw kostenlos?",
            "a": "Selbst gehostet ist die Nutzung unter AGPL-3.0 kostenlos. Laut Preisseite hat der gehostete Dienst einen Gratistarif mit Wasserzeichen und Bezahltarife."
          },
          {
            "q": "Braucht Reelsaw einen API-Schlüssel?",
            "a": "Laut Website nicht bei einem rein lokalen Setup. Cloud-Modellanbieter verlangen eigene Schlüssel."
          },
          {
            "q": "Läuft Reelsaw unter Windows?",
            "a": "Ja, laut README über Docker Desktop und einen PowerShell-Installer; macOS und Linux nutzen einen Bash-Installer."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Reelsaw eignet sich für Menschen, die mit Docker vertraut sind, Clips aus langen Aufnahmen auf dem eigenen Rechner schneiden wollen und von kleinen lokalen Modellen langsamere und schlichtere Ergebnisse in Kauf nehmen.",
          "Tempo, Clip-Qualität und die Aussagen des Herstellers zur lokalen Verarbeitung wurden hier nicht getestet. Wer schnelle Ergebnisse braucht, wird laut Dokumentation auf Cloud-Anbieter oder den gehosteten Dienst verwiesen, die Ihre Videoinhalte an Dritte senden."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[Reelsaw-Website](https://reelsaw.com) — Produktbeschreibung und Installationswege.",
          "[GitHub-Repository](https://github.com/osbytes/reelsaw) — README, Lizenz und Releases.",
          "[Modellseite](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md) — lokales Setup und Verarbeitungszeiten.",
          "[Installationsanleitung](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) — Verhalten des Installers.",
          "[Konfigurationsreferenz](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md) — Update-Prüfung.",
          "[Lizenzdatei](https://github.com/osbytes/reelsaw/blob/main/LICENSING.md) — AGPL und Enterprise-Ordner.",
          "[Preisseite](https://reelsaw.com/pricing) — gehostete Tarife.",
          "[Datenschutzerklärung](https://reelsaw.com/privacy) und [Bedingungen](https://reelsaw.com/terms) — gehosteter Dienst.",
          "[Fehlerbehebung](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md) — Downloads und Cookies."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[OpenShorts im Überblick](/de/power-local-llm/openshorts-review) — Clip-Maker mit gehosteter und selbst gehosteter Option.",
          "[AutoClip im Überblick](/de/power-local-llm/autoclip-review) — Open-Source-Clipper für den Desktop.",
          "[Ollama im Überblick](/de/power-local-llm/ollama-review) — die Laufzeit, die Reelsaw für lokale Modelle nutzt.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Werkzeuge für lokale KI."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Reelsaw: según su doc, en local tarda lo que el vídeo",
    "seoTitle": "Reelsaw: según su doc, local tarda como el vídeo",
    "intro": "[Reelsaw](https://reelsaw.com) es una herramienta de código abierto con licencia AGPL-3.0 que, según su desarrollador osbytes, convierte un vídeo largo en clips verticales cortos con subtítulos. Puedes alojarla tú mismo con Docker y usarla con modelos locales, o emplear el servicio alojado del desarrollador. Según la documentación del proyecto, una ejecución totalmente local tarda más o menos lo que dura el vídeo, y una configuración en la nube, alrededor de una quinta parte. Esta reseña se basa en el sitio web, el repositorio y la documentación; PromptQuorum no ha instalado ni probado Reelsaw.",
    "metaDescription": "Reelsaw es un creador de clips AGPL-3.0 para alojar con Docker. Según su doc, en local tarda lo que el vídeo; busca actualizaciones por defecto.",
    "twitterDescription": "Reseña de Reelsaw: creador de clips de código abierto para IA local. En local tarda lo que dura el vídeo, según su doc. Fuentes leídas, sin probar.",
    "audience": "Creadores y desarrolladores que manejan Docker y quieren saber cuánto cuesta en tiempo, disco y calidad de modelo un Reelsaw local antes de instalarlo.",
    "readTime": "6 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reelsaw review",
    "targetKeywords": [
      "reseña reelsaw",
      "reelsaw autoalojado",
      "reelsaw ollama",
      "creador de clips de código abierto",
      "vídeo largo a shorts en local"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Reelsaw es un creador de clips de código abierto que ejecutas con Docker en tu propio equipo o usas como servicio alojado del desarrollador.** **Su documentación dice que el modelo elegido determina la velocidad y la calidad de los clips; lee los límites del modo local antes de instalar.**",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede Reelsaw funcionar solo con modelos locales?",
        "answer": "Sí, según su sitio web y su documentación: el instalador puede configurar Ollama para el modelo de lenguaje y un modelo Whisper local para la transcripción, sin clave de API. Los modelos locales pequeños pueden elegir momentos más flojos, indica la documentación.",
        "bullets": [
          "AGPL-3.0; autoalojado con Docker en macOS, Linux y Windows, o alojado en app.reelsaw.com.",
          "Última versión leída: v0.60.9, publicada el 24 de diciembre de 2026.",
          "Gratis autoalojado; el servicio alojado tiene un plan gratuito y planes de pago desde 12 $ al mes."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar Reelsaw",
        "anchor": "before-you-install"
      },
      {
        "label": "Cómo obtener Reelsaw",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace Reelsaw",
        "anchor": "what-is"
      },
      {
        "label": "Modelos y uso local",
        "anchor": "models-and-local-use"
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
            "text": "Reelsaw es una aplicación autoalojable que convierte un vídeo largo en clips verticales cortos con subtítulos."
          },
          {
            "type": "plain-terms",
            "text": "Pegas un enlace de vídeo o subes un archivo; según su README, Reelsaw transcribe el vídeo, elige momentos, los recorta en vertical y añade subtítulos."
          }
        ],
        "items": [
          "Gratis autoalojado con AGPL-3.0; el servicio alojado tiene planes de pago.",
          "El modo local usa Ollama y Speaches; el modo nube, los proveedores de modelos que elijas.",
          "Requiere Docker; el sitio web menciona unos 10 GB de disco.",
          "Desarrollado por osbytes; el servicio alojado funciona en app.reelsaw.com."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar Reelsaw",
        "content": "**Calcula la velocidad, la calidad del modelo y Docker antes de elegir el modo local.**",
        "items": [
          "Velocidad: según la [página de modelos](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md), una pila en la nube termina un vídeo en alrededor de una quinta parte de su duración y una pila local en CPU tarda más o menos lo que dura el vídeo; el ejemplo medido es un pódcast de 20 minutos que tardó 20 minutos en un portátil con Apple Silicon.",
          "Calidad del modelo: la misma página dice que los modelos locales pequeños siguen eligiendo momentos flojos y escribiendo ganchos insulsos, y que los más grandes son claramente mejores; el [instalador](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) usa por defecto qwen2.5:14b (unos 9 GB) con 24 GB de RAM o una GPU de 12 GB.",
          "Gráficos en Mac: según la doc, Docker en macOS no tiene CUDA; aconseja ejecutar Ollama de forma nativa para usar Metal, mientras la transcripción sigue en la CPU.",
          "Comprobación de actualizaciones: según la [referencia de configuración](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md), la aplicación consulta a GitHub cada 6 horas sin enviar identificadores ni datos de uso, hasta que pongas UPDATE_CHECK en false.",
          "Servicio alojado: la [política de privacidad](https://reelsaw.com/privacy) aún muestra un marcador de posición para la región de almacenamiento y las [condiciones](https://reelsaw.com/terms) otro para la ley aplicable; no se pudo leer ningún país ni entidad jurídica de osbytes."
        ],
        "note": "Leído el 25 de diciembre de 2026. Las páginas y la versión pueden cambiar."
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo obtener Reelsaw",
        "content": [
          "**Ejecuta el instalador de una línea en una terminal o abre la aplicación alojada; no hay instalador de escritorio.** El instalador necesita Docker, con Docker Desktop en macOS y Windows."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[Sitio web](https://reelsaw.com)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Descarga](https://github.com/osbytes/reelsaw#install)"
          },
          {
            "Elemento": "Aplicación alojada",
            "Enlace": "[Aplicación alojada](https://app.reelsaw.com)"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Documentación](https://github.com/osbytes/reelsaw/tree/main/docs)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://reelsaw.com/privacy)"
          },
          {
            "Elemento": "Condiciones",
            "Enlace": "[Condiciones](https://reelsaw.com/terms)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[Código fuente](https://github.com/osbytes/reelsaw)"
          },
          {
            "Elemento": "Notas de versión",
            "Enlace": "[Notas de versión](https://reelsaw.com/releases)"
          },
          {
            "Elemento": "Licencia",
            "Enlace": "[Licencia](https://github.com/osbytes/reelsaw/blob/main/LICENSE)"
          }
        ],
        "note": "El README da un comando de bash para macOS, Linux y WSL2 y uno de PowerShell para Windows. La primera cuenta que crees pasa a ser la de administrador. El sitio web menciona Docker con Compose y unos 10 GB de disco."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Reelsaw"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Reelsaw": "v0.60.9"
          },
          {
            "Atributo": "Última actualización",
            "Reelsaw": "24 de diciembre de 2026 (versión v0.60.9)"
          },
          {
            "Atributo": "Licencia",
            "Reelsaw": "AGPL-3.0; el código de facturación del servicio alojado tiene otra licencia"
          },
          {
            "Atributo": "Plataformas",
            "Reelsaw": "macOS, Linux y Windows mediante Docker"
          },
          {
            "Atributo": "Precio",
            "Reelsaw": "Gratis autoalojado; alojado desde 12 $ al mes"
          },
          {
            "Atributo": "Acceso para agentes",
            "Reelsaw": "Servidor MCP en /api/mcp"
          },
          {
            "Atributo": "Desarrollador",
            "Reelsaw": "osbytes"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Qué hace Reelsaw",
        "content": [
          "**Reelsaw localiza momentos independientes en un vídeo largo y los genera como clips verticales 9:16 con subtítulos.** El README menciona seguimiento de caras, detección del hablante activo, diseños de pantalla dividida, limpieza de la transcripción y tareas con puntos de control que continúan tras una caída.",
          "El README dice que cada función es también una herramienta MCP, de modo que agentes como Claude Code, Cursor o n8n pueden manejarla, y que la aplicación alojada ejecuta el mismo código. Los añadidos de facturación tienen otra licencia."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos y uso local",
        "content": [
          "**Reelsaw es híbrido: tú eliges el modelo de lenguaje y el de transcripción, locales o en la nube.**"
        ],
        "columns": [
          "Elemento",
          "Según el proyecto"
        ],
        "rows": [
          {
            "Elemento": "Modelo de lenguaje local",
            "Según el proyecto": "Ollama, por ejemplo qwen2.5:14b"
          },
          {
            "Elemento": "Transcripción local",
            "Según el proyecto": "Speaches (faster-whisper), un perfil de Compose"
          },
          {
            "Elemento": "Modelos en la nube",
            "Según el proyecto": "OpenAI, Anthropic, Google, Groq y API compatibles"
          },
          {
            "Elemento": "GPU",
            "Según el proyecto": "GPU NVIDIA opcional para transcripción y Ollama"
          },
          {
            "Elemento": "Plan alojado gratuito",
            "Según el proyecto": "20 minutos de origen al mes, con marca de agua"
          },
          {
            "Elemento": "Plan alojado Starter",
            "Según el proyecto": "12 $ al mes, 100 minutos de origen"
          },
          {
            "Elemento": "Planes alojados superiores",
            "Según el proyecto": "Creator 29 $ y Pro 59 $ al mes"
          }
        ],
        "note": "Precios de los planes alojados leídos en la página de precios el 25 de diciembre de 2026; pueden cambiar. Los precios en tu país pueden variar según impuestos locales."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**En una copia autoalojada con modelos locales, el sitio web afirma que nada sale del equipo y que no hace falta clave.** No hemos inspeccionado el tráfico de red, y la comprobación de actualizaciones descrita arriba sigue consultando a GitHub por defecto."
        ],
        "items": [
          "La [política de privacidad](https://reelsaw.com/privacy) cubre solo el servicio alojado: guarda los vídeos de origen 30 días y los clips generados 90 días, y nombra a Deepgram y Anthropic, mediante el AI Gateway de Vercel, como encargados del tratamiento.",
          "Según la [guía de instalación](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md), la aplicación instalada escucha en 127.0.0.1 y deja los registros posteriores pendientes de aprobación del administrador.",
          "Los enlaces se descargan con yt-dlp; la [guía de solución de problemas](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md) describe archivos de cookies y grupos de proxis opcionales para los controles antibot y los límites de edad de YouTube, y avisa de que YouTube puede marcar las cuentas usadas así. Revisa las condiciones del sitio de origen antes de descargar.",
          "Según el pie de página del sitio, Reelsaw no está afiliado a YouTube, TikTok ni Meta."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reelsaw frente a alternativas",
        "content": [
          "Estas herramientas para sacar clips de vídeos largos también están en el directorio."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Reelsaw",
            "Elígela si": "Quieres un creador de clips autoalojado con modelos locales",
            "Precio": "Gratis autoalojado; alojado desde 12 $/mes"
          },
          {
            "Herramienta": "[OpenShorts](/es/power-local-llm/openshorts-review)",
            "Elígela si": "Quieres una opción alojada y también autoalojar",
            "Precio": "Gratis autoalojado; alojado desde 12 $/mes"
          },
          {
            "Herramienta": "[AutoClip](/es/power-local-llm/autoclip-review)",
            "Elígela si": "Prefieres una aplicación de escritorio",
            "Precio": "Gratis; MIT"
          },
          {
            "Herramienta": "[Short Video Factory](/es/power-local-llm/short-video-factory-review)",
            "Elígela si": "Quieres crear vídeos con tu propio material",
            "Precio": "Gratis; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Reelsaw es gratis?",
            "a": "Autoalojado, su uso es gratis con AGPL-3.0. Según su página de precios, el servicio alojado tiene un plan gratuito con marca de agua y planes de pago."
          },
          {
            "q": "¿Reelsaw necesita una clave de API?",
            "a": "No en una configuración totalmente local, según el sitio web. Los proveedores de modelos en la nube piden sus propias claves."
          },
          {
            "q": "¿Reelsaw funciona en Windows?",
            "a": "Sí, mediante Docker Desktop y un instalador de PowerShell, según el README; macOS y Linux usan un instalador de bash."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Reelsaw encaja con quien maneja Docker, quiere sacar clips de grabaciones largas en su propio equipo y acepta resultados más lentos y sencillos con modelos locales pequeños.",
          "La velocidad, la calidad de los clips y las afirmaciones del desarrollador sobre el procesamiento local no se probaron aquí. Para resultados rápidos, la documentación remite a proveedores en la nube o al servicio alojado, que envían el contenido de tus vídeos a terceros."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de Reelsaw](https://reelsaw.com) — descripción del producto y vías de instalación.",
          "[Repositorio de GitHub](https://github.com/osbytes/reelsaw) — README, licencia y versiones.",
          "[Página de modelos](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md) — configuración local y tiempos de procesamiento.",
          "[Guía de instalación](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) — comportamiento del instalador.",
          "[Referencia de configuración](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md) — comprobación de actualizaciones.",
          "[Archivo de licencias](https://github.com/osbytes/reelsaw/blob/main/LICENSING.md) — AGPL y carpetas enterprise.",
          "[Página de precios](https://reelsaw.com/pricing) — planes alojados.",
          "[Política de privacidad](https://reelsaw.com/privacy) y [condiciones](https://reelsaw.com/terms) — servicio alojado.",
          "[Guía de solución de problemas](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md) — descargas y cookies."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Reseña de OpenShorts](/es/power-local-llm/openshorts-review) — creador de clips con opción alojada y autoalojada.",
          "[Reseña de AutoClip](/es/power-local-llm/autoclip-review) — creador de clips de código abierto para escritorio.",
          "[Reseña de Ollama](/es/power-local-llm/ollama-review) — el motor que Reelsaw usa para modelos locales.",
          "[Directorio de aplicaciones de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Reelsaw : selon sa doc, en local autant que la vidéo",
    "seoTitle": "Reelsaw : selon sa doc, local = durée de la vidéo",
    "intro": "[Reelsaw](https://reelsaw.com) est un outil open source sous licence AGPL-3.0 qui, selon son éditeur osbytes, transforme une longue vidéo en courts clips verticaux sous-titrés. Vous pouvez l'héberger vous-même avec Docker et l'utiliser avec des modèles locaux, ou passer par le service hébergé de l'éditeur. Selon la documentation du projet, un traitement entièrement local dure à peu près autant que la vidéo, contre environ un cinquième avec une configuration cloud. Cet avis repose sur le site, le dépôt et la documentation ; PromptQuorum n'a ni installé ni testé Reelsaw.",
    "metaDescription": "Reelsaw est un outil de clips AGPL-3.0 à héberger avec Docker. Selon sa doc, le local dure autant que la vidéo ; mise à jour vérifiée par défaut.",
    "twitterDescription": "Avis Reelsaw : outil open source de clips vidéo pour l'IA locale. Un traitement local dure autant que la vidéo, selon sa doc. Sources lues, non testé.",
    "audience": "Créateurs et développeurs à l'aise avec Docker qui veulent savoir ce qu'une installation locale de Reelsaw coûte en temps, en disque et en qualité de modèle avant de l'installer.",
    "readTime": "6 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reelsaw review",
    "targetKeywords": [
      "avis reelsaw",
      "reelsaw auto-hébergé",
      "reelsaw ollama",
      "outil de clips vidéo open source",
      "longue vidéo en shorts en local"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Reelsaw est un outil open source de clips vidéo que vous exécutez avec Docker sur votre machine ou utilisez via le service hébergé de l'éditeur.** **Selon sa documentation, le choix du modèle détermine la vitesse et la qualité des clips ; lisez les limites du mode local avant d'installer.**",
    "quickAnswerTop": {
      "fr": {
        "question": "Reelsaw peut-il fonctionner entièrement avec des modèles locaux ?",
        "answer": "Oui, selon son site et sa documentation : l'installateur peut configurer Ollama pour le modèle de langage et un modèle Whisper local pour la transcription, sans clé API. Les petits modèles locaux peuvent choisir des moments plus faibles, indique la documentation.",
        "bullets": [
          "AGPL-3.0 ; auto-hébergé avec Docker sous macOS, Linux et Windows, ou hébergé sur app.reelsaw.com.",
          "Dernière version lue : v0.60.9, publiée le 24 décembre 2026.",
          "Gratuit en auto-hébergement ; le service hébergé a un forfait gratuit et des forfaits payants dès 12 $ par mois."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer Reelsaw",
        "anchor": "before-you-install"
      },
      {
        "label": "Obtenir Reelsaw",
        "anchor": "get-it"
      },
      {
        "label": "En un coup d’œil",
        "anchor": "at-a-glance"
      },
      {
        "label": "Ce que fait Reelsaw",
        "anchor": "what-is"
      },
      {
        "label": "Modèles et usage local",
        "anchor": "models-and-local-use"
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
            "text": "Reelsaw est une application auto-hébergeable qui transforme une longue vidéo en courts clips verticaux sous-titrés."
          },
          {
            "type": "plain-terms",
            "text": "Vous collez un lien vidéo ou envoyez un fichier ; selon son README, Reelsaw transcrit la vidéo, choisit des moments, les recadre à la verticale et ajoute les sous-titres."
          }
        ],
        "items": [
          "Gratuit en auto-hébergement sous AGPL-3.0 ; le service hébergé a des forfaits payants.",
          "Le mode local utilise Ollama et Speaches ; le mode cloud, les fournisseurs de modèles de votre choix.",
          "Docker est requis ; le site indique environ 10 Go de disque.",
          "Développé par osbytes ; le service hébergé tourne sur app.reelsaw.com."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer Reelsaw",
        "content": "**Anticipez la vitesse, la qualité du modèle et Docker avant de choisir le mode local.**",
        "items": [
          "Vitesse : selon la [page des modèles](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md), une pile cloud traite une vidéo en environ un cinquième de sa durée et une pile locale sur CPU prend à peu près autant que la vidéo ; l'exemple mesuré est un podcast de 20 minutes traité en 20 minutes sur un portable Apple Silicon.",
          "Qualité du modèle : la même page indique que les petits modèles locaux choisissent encore des moments faibles et écrivent des accroches fades, et juge les plus gros nettement meilleurs ; l'[installateur](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) propose par défaut qwen2.5:14b (environ 9 Go) avec 24 Go de RAM ou un GPU de 12 Go.",
          "Graphique sur Mac : selon la doc, Docker sous macOS n’a pas CUDA ; elle conseille d’exécuter Ollama nativement pour utiliser Metal, la transcription restant sur le CPU.",
          "Vérification de mise à jour : selon la [référence de configuration](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md), l'application interroge GitHub toutes les 6 heures sans envoyer d'identifiant ni de données d'usage, tant que UPDATE_CHECK n'est pas sur false.",
          "Service hébergé : la [politique de confidentialité](https://reelsaw.com/privacy) contient encore un espace réservé pour la région de stockage et les [conditions](https://reelsaw.com/terms) un espace réservé pour le droit applicable ; aucun pays ni entité juridique d'osbytes n'a pu être lu."
        ],
        "note": "Lu le 25 décembre 2026. Les pages et la version peuvent changer."
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Reelsaw",
        "content": [
          "**Lancez l'installateur en une ligne dans un terminal ou ouvrez l'application hébergée ; il n'existe pas d'installateur de bureau.** L'installateur exige Docker, avec Docker Desktop sous macOS et Windows."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[Site web](https://reelsaw.com)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Téléchargement](https://github.com/osbytes/reelsaw#install)"
          },
          {
            "Élément": "Application hébergée",
            "Lien": "[Application hébergée](https://app.reelsaw.com)"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Documentation](https://github.com/osbytes/reelsaw/tree/main/docs)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://reelsaw.com/privacy)"
          },
          {
            "Élément": "Conditions",
            "Lien": "[Conditions](https://reelsaw.com/terms)"
          },
          {
            "Élément": "Code source",
            "Lien": "[Code source](https://github.com/osbytes/reelsaw)"
          },
          {
            "Élément": "Notes de version",
            "Lien": "[Notes de version](https://reelsaw.com/releases)"
          },
          {
            "Élément": "Licence",
            "Lien": "[Licence](https://github.com/osbytes/reelsaw/blob/main/LICENSE)"
          }
        ],
        "note": "Le README donne une commande bash pour macOS, Linux et WSL2 et une commande PowerShell pour Windows. Le premier compte créé devient administrateur. Le site mentionne Docker avec Compose et environ 10 Go de disque."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En un coup d’œil",
        "columns": [
          "Attribut",
          "Reelsaw"
        ],
        "rows": [
          {
            "Attribut": "Version",
            "Reelsaw": "v0.60.9"
          },
          {
            "Attribut": "Dernière mise à jour",
            "Reelsaw": "24 décembre 2026 (version v0.60.9)"
          },
          {
            "Attribut": "Licence",
            "Reelsaw": "AGPL-3.0 ; code de facturation du service hébergé sous une autre licence"
          },
          {
            "Attribut": "Plateformes",
            "Reelsaw": "macOS, Linux et Windows via Docker"
          },
          {
            "Attribut": "Prix",
            "Reelsaw": "Gratuit en auto-hébergement ; hébergé dès 12 $ par mois"
          },
          {
            "Attribut": "Accès pour agents",
            "Reelsaw": "Serveur MCP sur /api/mcp"
          },
          {
            "Attribut": "Éditeur",
            "Reelsaw": "osbytes"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Ce que fait Reelsaw",
        "content": [
          "**Reelsaw repère des moments autonomes dans une longue vidéo et les génère en clips verticaux 9:16 sous-titrés.** Le README cite le suivi des visages, la détection du locuteur actif, des mises en page en écran partagé, le nettoyage de la transcription et des tâches à points de reprise qui continuent après un plantage.",
          "Le README indique que chaque fonction est aussi un outil MCP, que des agents comme Claude Code, Cursor ou n8n peuvent donc piloter, et que l'application hébergée exécute le même code. Les ajouts de facturation sont sous une licence distincte."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modèles et usage local",
        "content": [
          "**Reelsaw est hybride : vous choisissez le modèle de langage et celui de transcription, en local ou dans le cloud.**"
        ],
        "columns": [
          "Élément",
          "Selon le projet"
        ],
        "rows": [
          {
            "Élément": "Modèle de langage local",
            "Selon le projet": "Ollama, par exemple qwen2.5:14b"
          },
          {
            "Élément": "Transcription locale",
            "Selon le projet": "Speaches (faster-whisper), un profil Compose"
          },
          {
            "Élément": "Modèles cloud",
            "Selon le projet": "OpenAI, Anthropic, Google, Groq et API compatibles"
          },
          {
            "Élément": "GPU",
            "Selon le projet": "GPU NVIDIA facultatif pour transcription et Ollama"
          },
          {
            "Élément": "Forfait hébergé gratuit",
            "Selon le projet": "20 minutes source par mois, avec filigrane"
          },
          {
            "Élément": "Forfait hébergé Starter",
            "Selon le projet": "12 $ par mois, 100 minutes source"
          },
          {
            "Élément": "Forfaits hébergés supérieurs",
            "Selon le projet": "Creator 29 $ et Pro 59 $ par mois"
          }
        ],
        "note": "Prix des forfaits hébergés lus sur la page des tarifs le 25 décembre 2026 ; ils peuvent changer. Prix en dollars US ; les prix en France peuvent varier."
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Sur une copie auto-hébergée avec des modèles locaux, le site affirme que rien ne quitte la machine et qu'aucune clé n'est nécessaire.** Nous n'avons pas inspecté le trafic réseau, et la vérification de mise à jour décrite plus haut interroge toujours GitHub par défaut."
        ],
        "items": [
          "La [politique de confidentialité](https://reelsaw.com/privacy) ne couvre que le service hébergé : vidéos sources conservées 30 jours, clips générés 90 jours ; elle nomme Deepgram et Anthropic, via l'AI Gateway de Vercel, comme sous-traitants.",
          "Selon le [guide d'installation](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md), l'application installée écoute sur 127.0.0.1 et soumet les inscriptions suivantes à l'approbation de l'administrateur.",
          "Les liens sont téléchargés avec yt-dlp ; le [guide de dépannage](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md) décrit des fichiers de cookies et des pools de proxys facultatifs pour les contrôles anti-bot et les limites d'âge de YouTube, et avertit que YouTube peut signaler les comptes ainsi utilisés. Vérifiez les conditions du site source avant de télécharger.",
          "Selon le pied de page du site, Reelsaw n'est affilié ni à YouTube, ni à TikTok, ni à Meta."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reelsaw face aux alternatives",
        "content": [
          "Ces outils de clips à partir de longues vidéos figurent aussi dans l'annuaire."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Reelsaw",
            "À choisir si": "Vous voulez un outil auto-hébergé avec modèles locaux",
            "Prix": "Gratuit en auto-hébergement ; hébergé dès 12 $/mois"
          },
          {
            "Outil": "[OpenShorts](/fr/power-local-llm/openshorts-review)",
            "À choisir si": "Vous voulez une option hébergée et l’auto-hébergement",
            "Prix": "Gratuit en auto-hébergement ; hébergé dès 12 $/mois"
          },
          {
            "Outil": "[AutoClip](/fr/power-local-llm/autoclip-review)",
            "À choisir si": "Vous préférez une application de bureau",
            "Prix": "Gratuit ; MIT"
          },
          {
            "Outil": "[Short Video Factory](/fr/power-local-llm/short-video-factory-review)",
            "À choisir si": "Vous voulez des vidéos à partir de vos propres médias",
            "Prix": "Gratuit ; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Reelsaw est-il gratuit ?",
            "a": "En auto-hébergement, l'usage est gratuit sous AGPL-3.0. Selon sa page de tarifs, le service hébergé propose un forfait gratuit avec filigrane et des forfaits payants."
          },
          {
            "q": "Reelsaw demande-t-il une clé API ?",
            "a": "Pas pour une configuration entièrement locale, selon le site. Les fournisseurs de modèles cloud exigent leurs propres clés."
          },
          {
            "q": "Reelsaw fonctionne-t-il sous Windows ?",
            "a": "Oui, via Docker Desktop et un installateur PowerShell, selon le README ; macOS et Linux utilisent un installateur bash."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Reelsaw convient aux personnes à l'aise avec Docker qui veulent découper des clips dans de longs enregistrements sur leur machine et acceptent des résultats plus lents et plus simples avec de petits modèles locaux.",
          "La vitesse, la qualité des clips et les déclarations de l'éditeur sur le traitement local n'ont pas été testées ici. Pour des résultats rapides, la documentation renvoie vers des fournisseurs cloud ou le service hébergé, qui transmettent le contenu de vos vidéos à des tiers."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de Reelsaw](https://reelsaw.com) — description du produit et modes d'installation.",
          "[Dépôt GitHub](https://github.com/osbytes/reelsaw) — README, licence et versions.",
          "[Page des modèles](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md) — configuration locale et durées de traitement.",
          "[Guide d'installation](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) — comportement de l'installateur.",
          "[Référence de configuration](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md) — vérification de mise à jour.",
          "[Fichier de licences](https://github.com/osbytes/reelsaw/blob/main/LICENSING.md) — AGPL et dossiers entreprise.",
          "[Page des tarifs](https://reelsaw.com/pricing) — forfaits hébergés.",
          "[Politique de confidentialité](https://reelsaw.com/privacy) et [conditions](https://reelsaw.com/terms) — service hébergé.",
          "[Guide de dépannage](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md) — téléchargements et cookies."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[Avis OpenShorts](/fr/power-local-llm/openshorts-review) — générateur de clips avec options hébergée et auto-hébergée.",
          "[Avis AutoClip](/fr/power-local-llm/autoclip-review) — outil de clips open source pour le bureau.",
          "[Avis Ollama](/fr/power-local-llm/ollama-review) — le moteur que Reelsaw utilise pour les modèles locaux.",
          "[Annuaire des applications d'IA locale](/fr/directory) — d'autres outils d'IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Reelsawレビュー：ドキュメントではローカル実行は動画の長さほど",
    "seoTitle": "Reelsaw：文書ではローカル実行は動画の長さほど",
    "intro": "[Reelsaw](https://reelsaw.com)は、開発元のosbytesによると、長い動画を字幕付きの縦型ショートクリップに変えるAGPL-3.0のオープンソースツールです。Dockerで自分のマシンに構築してローカルモデルで動かすことも、開発元のホスト版を使うこともできます。プロジェクト自身のドキュメントによれば、完全ローカルの実行は動画とほぼ同じ長さの時間がかかり、クラウド構成なら長さの約5分の1です。このレビューはWebサイト、リポジトリ、ドキュメントに基づいており、PromptQuorumはReelsawをインストールもテストもしていません。",
    "metaDescription": "ReelsawはDockerで自前運用できるAGPL-3.0の動画クリップ作成ツールです。ドキュメントによると完全ローカルは動画の長さほどかかり、更新確認は初期設定でオンです。",
    "twitterDescription": "Reelsawレビュー：ローカルAI向けのオープンソース動画クリップ作成ツール。ローカル実行は動画の長さほどかかるとドキュメントは説明。出典を確認、未テスト。",
    "audience": "Dockerを使え、導入前にローカル版Reelsawの時間・ディスク・モデル品質のコストを知りたいクリエイターや開発者向けです。",
    "readTime": "6分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reelsaw review",
    "targetKeywords": [
      "reelsaw レビュー",
      "reelsaw セルフホスト",
      "reelsaw ollama",
      "オープンソース 動画クリップ",
      "長尺動画 ショート ローカル"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Reelsawは、Dockerで自分のマシンに構築するか、開発元のホスト版として使うオープンソースの動画クリップ作成ツールです。** **ドキュメントによれば、速度とクリップの質はモデル選びで決まるため、ローカルモードの制約を導入前に確認してください。**",
    "quickAnswerTop": {
      "ja": {
        "question": "Reelsawは完全にローカルモデルだけで動きますか？",
        "answer": "はい、Webサイトとドキュメントによれば、インストーラーが言語モデル用のOllamaと文字起こし用のローカルWhisperモデルを設定でき、APIキーは不要です。小さなローカルモデルは選ぶ場面が弱くなることがあるとドキュメントは述べています。",
        "bullets": [
          "AGPL-3.0。macOS・Linux・WindowsのDockerで自前運用するか、app.reelsaw.comのホスト版を利用。",
          "確認した最新リリース：v0.60.9（2026年12月24日公開）。",
          "セルフホストは無料。ホスト版は無料プランと月額12ドルからの有料プランがあります。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "Reelsawを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "Reelsawの入手方法",
        "anchor": "get-it"
      },
      {
        "label": "概要",
        "anchor": "at-a-glance"
      },
      {
        "label": "Reelsawでできること",
        "anchor": "what-is"
      },
      {
        "label": "モデルとローカル利用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "プライバシーと制約",
        "anchor": "privacy"
      },
      {
        "label": "代替ツール",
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
            "text": "Reelsawは、長い動画を字幕付きの縦型ショートクリップに変える、自前運用できるアプリです。"
          },
          {
            "type": "plain-terms",
            "text": "READMEによれば、動画のリンクを貼るかファイルをアップロードすると、文字起こしをして見どころを選び、縦型に切り出して字幕を付けます。"
          }
        ],
        "items": [
          "セルフホストはAGPL-3.0で無料。ホスト版には有料プランがあります。",
          "ローカルモードはOllamaとSpeaches、クラウドモードは選んだモデル提供元を使います。",
          "Dockerが必要で、サイトはディスク約10GBと記載しています。",
          "開発元はosbytes。ホスト版はapp.reelsaw.comで稼働しています。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Reelsawを入れる前に",
        "content": "**ローカルモードを選ぶ前に、速度・モデル品質・Dockerを見込んでおいてください。**",
        "items": [
          "速度：[モデルのページ](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md)によれば、クラウド構成は動画の長さの約5分の1、CPUのローカル構成は動画とほぼ同じ時間で処理します。実測例はApple Siliconのノートで20分のポッドキャストが計20分でした。",
          "モデル品質：同ページは、小さなローカルモデルは弱い場面を選び平凡なフックを書きがちで、大きなモデルのほうが明らかに良いと述べています。[インストーラー](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md)の既定は、RAM 24GBまたはGPU 12GBでqwen2.5:14b（約9GB）です。",
          "Macのグラフィックス：ドキュメントによれば、macOSのDockerにはCUDAがなく、Metalを使うにはOllamaをネイティブで動かすよう勧め、文字起こしはCPUのままです。",
          "更新確認：[設定リファレンス](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md)によれば、アプリはIDや利用状況を送らずに6時間ごとにGitHubへ最新リリースを問い合わせます。UPDATE_CHECKをfalseにすると止まります。",
          "ホスト版：[プライバシーポリシー](https://reelsaw.com/privacy)には保存リージョンの、[利用規約](https://reelsaw.com/terms)には準拠法の空欄（プレースホルダー）が残っており、osbytesの国や法人は確認できませんでした。"
        ],
        "note": "2026年12月25日に確認。ページやリリース状況は変わることがあります。"
      },
      "getIt": {
        "id": "get-it",
        "title": "Reelsawの入手方法",
        "content": [
          "**ターミナルでワンライナーのインストーラーを実行するか、ホスト版アプリを開きます。デスクトップ用インストーラーはありません。** インストーラーにはDockerが必要で、macOSとWindowsではDocker Desktopを使います。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[公式サイト](https://reelsaw.com)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[ダウンロード](https://github.com/osbytes/reelsaw#install)"
          },
          {
            "項目": "ホスト版アプリ",
            "リンク": "[ホスト版アプリ](https://app.reelsaw.com)"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[ドキュメント](https://github.com/osbytes/reelsaw/tree/main/docs)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://reelsaw.com/privacy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://reelsaw.com/terms)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[ソースコード](https://github.com/osbytes/reelsaw)"
          },
          {
            "項目": "リリースノート",
            "リンク": "[リリースノート](https://reelsaw.com/releases)"
          },
          {
            "項目": "ライセンス",
            "リンク": "[ライセンス](https://github.com/osbytes/reelsaw/blob/main/LICENSE)"
          }
        ],
        "note": "READMEにはmacOS・Linux・WSL2用のbashコマンドとWindows用のPowerShellコマンドが載っています。最初に作ったアカウントが管理者になります。サイトはComposeを含むDockerと約10GBのディスクを挙げています。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要",
        "columns": [
          "項目",
          "Reelsaw"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Reelsaw": "v0.60.9"
          },
          {
            "項目": "最終更新",
            "Reelsaw": "2026年12月24日（リリースv0.60.9）"
          },
          {
            "項目": "ライセンス",
            "Reelsaw": "AGPL-3.0。ホスト版の課金コードは別ライセンス"
          },
          {
            "項目": "対応OS",
            "Reelsaw": "macOS・Linux・Windows（Docker経由）"
          },
          {
            "項目": "価格",
            "Reelsaw": "セルフホストは無料、ホスト版は月額12ドルから"
          },
          {
            "項目": "エージェント連携",
            "Reelsaw": "/api/mcpのMCPサーバー"
          },
          {
            "項目": "開発元",
            "Reelsaw": "osbytes"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Reelsawでできること",
        "content": [
          "**Reelsawは長い動画から独立した見どころを見つけ、字幕付きの縦型9:16クリップとして書き出します。** READMEは、顔の追跡、アクティブスピーカー検出、分割画面レイアウト、文字起こしの整理、クラッシュ後も再開できるチェックポイント付きジョブを挙げています。",
          "READMEによれば、すべての機能はMCPツールでもあり、Claude Code、Cursor、n8nなどのエージェントから操作でき、ホスト版も同じコードで動きます。課金部分は別ライセンスです。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "モデルとローカル利用",
        "content": [
          "**Reelsawはハイブリッドです。言語モデルと文字起こしモデルを、ローカルかクラウドかで選びます。**"
        ],
        "columns": [
          "項目",
          "プロジェクトの説明"
        ],
        "rows": [
          {
            "項目": "ローカル言語モデル",
            "プロジェクトの説明": "Ollama（例：qwen2.5:14b）"
          },
          {
            "項目": "ローカル文字起こし",
            "プロジェクトの説明": "Speaches（faster-whisper）、Composeプロファイル"
          },
          {
            "項目": "クラウドモデル",
            "プロジェクトの説明": "OpenAI、Anthropic、Google、Groq、互換API"
          },
          {
            "項目": "GPU",
            "プロジェクトの説明": "文字起こしとOllama向けにNVIDIA GPUを任意で利用"
          },
          {
            "項目": "ホスト版 無料プラン",
            "プロジェクトの説明": "月20分の素材、ウォーターマーク付き"
          },
          {
            "項目": "ホスト版 Starterプラン",
            "プロジェクトの説明": "月額12ドル、素材100分"
          },
          {
            "項目": "上位のホスト版プラン",
            "プロジェクトの説明": "Creatorは月額29ドル、Proは月額59ドル"
          }
        ],
        "note": "ホスト版の料金は2026年12月25日に料金ページで確認したもので、変更されることがあります。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制約",
        "content": [
          "**ローカルモデルを使うセルフホスト版では、Webサイトによれば何もマシンの外に出ず、キーも不要です。** ネットワーク通信は確認しておらず、前述の更新確認は初期設定ではGitHubに問い合わせます。"
        ],
        "items": [
          "[プライバシーポリシー](https://reelsaw.com/privacy)の対象はホスト版のみです。元動画は30日、書き出したクリップは90日保管し、処理委託先としてDeepgramとAnthropic（VercelのAI Gateway経由）を挙げています。",
          "[インストールガイド](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md)によれば、導入したアプリは127.0.0.1で待ち受け、2人目以降のサインアップは管理者の承認待ちになります。",
          "リンク先の動画はyt-dlpで取得します。[トラブルシューティング](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md)は、YouTubeのボット対策や年齢制限に対するCookieファイルやプロキシプールの任意設定を説明し、そうした使い方をしたアカウントはYouTubeに目を付けられる可能性があると警告しています。ダウンロード前に元サイトの規約を確認してください。",
          "サイトのフッターによれば、ReelsawはYouTube・TikTok・Metaとは無関係です。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reelsawと代替ツール",
        "content": [
          "長尺動画からクリップを作る次のツールもディレクトリに掲載しています。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Reelsaw",
            "向いている場合": "ローカルモデルを使える自前運用のクリップ作成",
            "価格": "セルフホスト無料、ホスト版は月額12ドルから"
          },
          {
            "ツール": "[OpenShorts](/ja/power-local-llm/openshorts-review)",
            "向いている場合": "ホスト版もセルフホストも選びたい",
            "価格": "セルフホスト無料、ホスト版は月額12ドルから"
          },
          {
            "ツール": "[AutoClip](/ja/power-local-llm/autoclip-review)",
            "向いている場合": "デスクトップアプリがよい",
            "価格": "無料、MIT"
          },
          {
            "ツール": "[Short Video Factory](/ja/power-local-llm/short-video-factory-review)",
            "向いている場合": "手持ちの素材から動画を作りたい",
            "価格": "無料、AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Reelsawは無料ですか？",
            "a": "セルフホストならAGPL-3.0で無料です。料金ページによれば、ホスト版にはウォーターマーク付きの無料プランと有料プランがあります。"
          },
          {
            "q": "ReelsawにはAPIキーが必要ですか？",
            "a": "Webサイトによれば、完全ローカル構成なら不要です。クラウドのモデル提供元には各社のキーが必要です。"
          },
          {
            "q": "ReelsawはWindowsで動きますか？",
            "a": "READMEによれば、Docker DesktopとPowerShellのインストーラーで動きます。macOSとLinuxはbashのインストーラーを使います。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "総評",
        "content": [
          "Dockerに慣れていて、長い録画から自分のマシンでクリップを切り出したく、小さなローカルモデルによる遅さや素朴な結果を許容できる人に向いています。",
          "速度、クリップの質、開発元のローカル処理に関する説明は、ここでは検証していません。結果を早く得たい場合、ドキュメントはクラウド提供元やホスト版を挙げていますが、これらは動画の内容を第三者に送ります。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[Reelsaw公式サイト](https://reelsaw.com) — 製品説明と導入方法。",
          "[GitHubリポジトリ](https://github.com/osbytes/reelsaw) — README、ライセンス、リリース。",
          "[モデルのページ](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md) — ローカル構成と処理時間。",
          "[インストールガイド](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) — インストーラーの動作。",
          "[設定リファレンス](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md) — 更新確認。",
          "[ライセンスファイル](https://github.com/osbytes/reelsaw/blob/main/LICENSING.md) — AGPLとエンタープライズ用フォルダー。",
          "[料金ページ](https://reelsaw.com/pricing) — ホスト版プラン。",
          "[プライバシーポリシー](https://reelsaw.com/privacy)と[利用規約](https://reelsaw.com/terms) — ホスト版。",
          "[トラブルシューティング](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md) — ダウンロードとCookie。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenShortsレビュー](/ja/power-local-llm/openshorts-review) — ホスト版とセルフホストの両方があるクリップ作成ツール。",
          "[AutoClipレビュー](/ja/power-local-llm/autoclip-review) — オープンソースのデスクトップ向けクリップ作成ツール。",
          "[Ollamaレビュー](/ja/power-local-llm/ollama-review) — Reelsawがローカルモデルに使う実行基盤。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Reelsaw: segundo a doc, no modo local leva o tempo do vídeo",
    "seoTitle": "Reelsaw: segundo a doc, local leva o tempo do vídeo",
    "intro": "[Reelsaw](https://reelsaw.com) é uma ferramenta de código aberto sob licença AGPL-3.0 que, segundo a desenvolvedora osbytes, transforma um vídeo longo em clipes verticais curtos com legendas. Você pode hospedá-la por conta própria com Docker e usar modelos locais, ou usar o serviço hospedado da desenvolvedora. Segundo a documentação do projeto, uma execução totalmente local leva cerca do tempo do vídeo, e uma configuração na nuvem, cerca de um quinto dele. Esta análise se baseia no site, no repositório e na documentação; o PromptQuorum não instalou nem testou o Reelsaw.",
    "metaDescription": "Reelsaw é um gerador de clipes AGPL-3.0 para hospedar com Docker. Segundo a doc, no modo local leva o tempo do vídeo; verifica atualizações por padrão.",
    "twitterDescription": "Análise do Reelsaw: gerador de clipes de código aberto para IA local. O modo local leva o tempo do vídeo, diz a doc. Fontes lidas, sem teste.",
    "audience": "Criadores e desenvolvedores que usam Docker e querem saber quanto um Reelsaw local custa em tempo, disco e qualidade de modelo antes de instalar.",
    "readTime": "6 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reelsaw review",
    "targetKeywords": [
      "análise reelsaw",
      "reelsaw auto-hospedado",
      "reelsaw ollama",
      "gerador de clipes de código aberto",
      "vídeo longo para shorts local"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Reelsaw é um gerador de clipes de código aberto que você executa com Docker no seu computador ou usa como serviço hospedado da desenvolvedora.** **A documentação diz que o modelo escolhido define a velocidade e a qualidade dos clipes; leia os limites do modo local antes de instalar.**",
    "quickAnswerTop": {
      "pt": {
        "question": "O Reelsaw consegue rodar só com modelos locais?",
        "answer": "Sim, segundo o site e a documentação: o instalador pode configurar o Ollama para o modelo de linguagem e um modelo Whisper local para a transcrição, sem chave de API. Modelos locais pequenos podem escolher momentos mais fracos, diz a documentação.",
        "bullets": [
          "AGPL-3.0; auto-hospedado com Docker no macOS, Linux e Windows, ou hospedado em app.reelsaw.com.",
          "Última versão lida: v0.60.9, publicada em 24 de dezembro de 2026.",
          "Grátis auto-hospedado; o serviço hospedado tem plano gratuito e planos pagos a partir de US$ 12 por mês."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o Reelsaw",
        "anchor": "before-you-install"
      },
      {
        "label": "Como obter o Reelsaw",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que o Reelsaw faz",
        "anchor": "what-is"
      },
      {
        "label": "Modelos e uso local",
        "anchor": "models-and-local-use"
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
            "text": "O Reelsaw é um aplicativo que você pode hospedar e que transforma um vídeo longo em clipes verticais curtos com legendas."
          },
          {
            "type": "plain-terms",
            "text": "Você cola um link de vídeo ou envia um arquivo; segundo o README, o Reelsaw transcreve o vídeo, escolhe momentos, enquadra na vertical e adiciona legendas."
          }
        ],
        "items": [
          "Grátis auto-hospedado sob AGPL-3.0; o serviço hospedado tem planos pagos.",
          "O modo local usa Ollama e Speaches; o modo nuvem, os provedores de modelos que você escolher.",
          "Exige Docker; o site cita cerca de 10 GB de disco.",
          "Desenvolvido pela osbytes; o serviço hospedado roda em app.reelsaw.com."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o Reelsaw",
        "content": "**Considere velocidade, qualidade do modelo e Docker antes de escolher o modo local.**",
        "items": [
          "Velocidade: segundo a [página de modelos](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md), uma pilha na nuvem conclui um vídeo em cerca de um quinto da duração e uma pilha local em CPU leva cerca do tempo do vídeo; o exemplo medido é um podcast de 20 minutos que levou 20 minutos em um notebook com Apple Silicon.",
          "Qualidade do modelo: a mesma página diz que modelos locais pequenos ainda escolhem momentos fracos e escrevem ganchos sem graça, e que os maiores são nitidamente melhores; o [instalador](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) usa por padrão o qwen2.5:14b (cerca de 9 GB) com 24 GB de RAM ou uma GPU de 12 GB.",
          "Gráficos no Mac: segundo a doc, o Docker no macOS não tem CUDA; ela recomenda rodar o Ollama de forma nativa para usar o Metal, enquanto a transcrição fica na CPU.",
          "Verificação de atualização: segundo a [referência de configuração](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md), o aplicativo consulta o GitHub a cada 6 horas, sem enviar identificadores nem dados de uso, até você definir UPDATE_CHECK como false.",
          "Serviço hospedado: a [política de privacidade](https://reelsaw.com/privacy) ainda mostra um marcador para a região de armazenamento e os [termos](https://reelsaw.com/terms) outro para a lei aplicável; não foi possível ler nenhum país nem entidade jurídica da osbytes."
        ],
        "note": "Lido em 25 de dezembro de 2026. Páginas e versão podem mudar."
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter o Reelsaw",
        "content": [
          "**Execute o instalador de uma linha em um terminal ou abra o aplicativo hospedado; não há instalador para desktop.** O instalador exige Docker, com Docker Desktop no macOS e no Windows."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[Site](https://reelsaw.com)"
          },
          {
            "Item": "Download",
            "Link": "[Download](https://github.com/osbytes/reelsaw#install)"
          },
          {
            "Item": "Aplicativo hospedado",
            "Link": "[Aplicativo hospedado](https://app.reelsaw.com)"
          },
          {
            "Item": "Documentação",
            "Link": "[Documentação](https://github.com/osbytes/reelsaw/tree/main/docs)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://reelsaw.com/privacy)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos](https://reelsaw.com/terms)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[Código-fonte](https://github.com/osbytes/reelsaw)"
          },
          {
            "Item": "Notas de versão",
            "Link": "[Notas de versão](https://reelsaw.com/releases)"
          },
          {
            "Item": "Licença",
            "Link": "[Licença](https://github.com/osbytes/reelsaw/blob/main/LICENSE)"
          }
        ],
        "note": "O README traz um comando bash para macOS, Linux e WSL2 e um comando PowerShell para Windows. A primeira conta criada vira a de administrador. O site cita Docker com Compose e cerca de 10 GB de disco."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Reelsaw"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Reelsaw": "v0.60.9"
          },
          {
            "Atributo": "Última atualização",
            "Reelsaw": "24 de dezembro de 2026 (versão v0.60.9)"
          },
          {
            "Atributo": "Licença",
            "Reelsaw": "AGPL-3.0; o código de cobrança do serviço hospedado tem outra licença"
          },
          {
            "Atributo": "Plataformas",
            "Reelsaw": "macOS, Linux e Windows via Docker"
          },
          {
            "Atributo": "Preço",
            "Reelsaw": "Grátis auto-hospedado; hospedado a partir de US$ 12 por mês"
          },
          {
            "Atributo": "Acesso para agentes",
            "Reelsaw": "Servidor MCP em /api/mcp"
          },
          {
            "Atributo": "Desenvolvedora",
            "Reelsaw": "osbytes"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "O que o Reelsaw faz",
        "content": [
          "**O Reelsaw encontra momentos independentes em um vídeo longo e os gera como clipes verticais 9:16 com legendas.** O README cita rastreamento de rostos, detecção do falante ativo, layouts de tela dividida, limpeza da transcrição e tarefas com pontos de controle que continuam após uma falha.",
          "O README diz que cada recurso também é uma ferramenta MCP, de modo que agentes como Claude Code, Cursor ou n8n podem controlá-lo, e que o aplicativo hospedado executa o mesmo código. Os acréscimos de cobrança têm outra licença."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "Modelos e uso local",
        "content": [
          "**O Reelsaw é híbrido: você escolhe o modelo de linguagem e o de transcrição, locais ou na nuvem.**"
        ],
        "columns": [
          "Item",
          "Segundo o projeto"
        ],
        "rows": [
          {
            "Item": "Modelo de linguagem local",
            "Segundo o projeto": "Ollama, por exemplo qwen2.5:14b"
          },
          {
            "Item": "Transcrição local",
            "Segundo o projeto": "Speaches (faster-whisper), um perfil do Compose"
          },
          {
            "Item": "Modelos na nuvem",
            "Segundo o projeto": "OpenAI, Anthropic, Google, Groq e APIs compatíveis"
          },
          {
            "Item": "GPU",
            "Segundo o projeto": "GPU NVIDIA opcional para transcrição e Ollama"
          },
          {
            "Item": "Plano hospedado gratuito",
            "Segundo o projeto": "20 minutos de origem por mês, com marca d’água"
          },
          {
            "Item": "Plano hospedado Starter",
            "Segundo o projeto": "US$ 12 por mês, 100 minutos de origem"
          },
          {
            "Item": "Planos hospedados maiores",
            "Segundo o projeto": "Creator US$ 29 e Pro US$ 59 por mês"
          }
        ],
        "note": "Preços dos planos hospedados lidos na página de preços em 25 de dezembro de 2026; podem mudar. Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Em uma cópia auto-hospedada com modelos locais, o site afirma que nada sai da máquina e que não é preciso chave.** Não inspecionamos o tráfego de rede, e a verificação de atualização descrita acima ainda consulta o GitHub por padrão."
        ],
        "items": [
          "A [política de privacidade](https://reelsaw.com/privacy) cobre apenas o serviço hospedado: guarda vídeos de origem por 30 dias e clipes gerados por 90 dias, e cita Deepgram e Anthropic, pelo AI Gateway da Vercel, como operadores.",
          "Segundo o [guia de instalação](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md), o aplicativo instalado escuta em 127.0.0.1 e deixa os cadastros seguintes aguardando aprovação do administrador.",
          "Links de origem são baixados com yt-dlp; o [guia de solução de problemas](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md) descreve arquivos de cookies e pools de proxies opcionais para as verificações antibot e os limites de idade do YouTube, e avisa que o YouTube pode sinalizar contas usadas assim. Confira os termos do site de origem antes de baixar.",
          "Segundo o rodapé do site, o Reelsaw não é afiliado ao YouTube, ao TikTok nem à Meta."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reelsaw e alternativas",
        "content": [
          "Estas ferramentas de clipes a partir de vídeos longos também estão no diretório."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Reelsaw",
            "Escolha se": "Você quer um gerador auto-hospedado com modelos locais",
            "Preço": "Grátis auto-hospedado; hospedado a partir de US$ 12/mês"
          },
          {
            "Ferramenta": "[OpenShorts](/pt/power-local-llm/openshorts-review)",
            "Escolha se": "Você quer uma opção hospedada e também auto-hospedar",
            "Preço": "Grátis auto-hospedado; hospedado a partir de US$ 12/mês"
          },
          {
            "Ferramenta": "[AutoClip](/pt/power-local-llm/autoclip-review)",
            "Escolha se": "Você prefere um aplicativo para desktop",
            "Preço": "Grátis; MIT"
          },
          {
            "Ferramenta": "[Short Video Factory](/pt/power-local-llm/short-video-factory-review)",
            "Escolha se": "Você quer vídeos feitos com material próprio",
            "Preço": "Grátis; AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Reelsaw é grátis?",
            "a": "Auto-hospedado, o uso é grátis sob AGPL-3.0. Segundo a página de preços, o serviço hospedado tem plano gratuito com marca d’água e planos pagos."
          },
          {
            "q": "O Reelsaw precisa de chave de API?",
            "a": "Não em uma configuração totalmente local, segundo o site. Provedores de modelos na nuvem exigem chaves próprias."
          },
          {
            "q": "O Reelsaw roda no Windows?",
            "a": "Sim, via Docker Desktop e um instalador PowerShell, segundo o README; macOS e Linux usam um instalador bash."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Reelsaw serve a quem usa Docker, quer tirar clipes de gravações longas no próprio computador e aceita resultados mais lentos e simples com modelos locais pequenos.",
          "Velocidade, qualidade dos clipes e as afirmações da desenvolvedora sobre processamento local não foram testadas aqui. Para resultados rápidos, a documentação indica provedores na nuvem ou o serviço hospedado, que enviam o conteúdo dos seus vídeos a terceiros."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do Reelsaw](https://reelsaw.com) — descrição do produto e formas de instalação.",
          "[Repositório no GitHub](https://github.com/osbytes/reelsaw) — README, licença e versões.",
          "[Página de modelos](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md) — configuração local e tempos de processamento.",
          "[Guia de instalação](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) — comportamento do instalador.",
          "[Referência de configuração](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md) — verificação de atualização.",
          "[Arquivo de licenças](https://github.com/osbytes/reelsaw/blob/main/LICENSING.md) — AGPL e pastas enterprise.",
          "[Página de preços](https://reelsaw.com/pricing) — planos hospedados.",
          "[Política de privacidade](https://reelsaw.com/privacy) e [termos](https://reelsaw.com/terms) — serviço hospedado.",
          "[Guia de solução de problemas](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md) — downloads e cookies."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[Análise do OpenShorts](/pt/power-local-llm/openshorts-review) — gerador de clipes com opção hospedada e auto-hospedada.",
          "[Análise do AutoClip](/pt/power-local-llm/autoclip-review) — gerador de clipes de código aberto para desktop.",
          "[Análise do Ollama](/pt/power-local-llm/ollama-review) — o motor que o Reelsaw usa para modelos locais.",
          "[Diretório de aplicativos de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "مراجعة Reelsaw: الوثائق تقول إن التشغيل المحلي بمدة الفيديو",
    "seoTitle": "مراجعة Reelsaw: الوثائق: المحلي بمدة الفيديو نفسها",
    "intro": "يُعدّ [Reelsaw](https://reelsaw.com) أداة مفتوحة المصدر بترخيص AGPL-3.0 تحوّل، بحسب مطوّرته osbytes، فيديو طويلاً إلى مقاطع قصيرة عمودية مع ترجمة نصية. يمكنك استضافتها بنفسك عبر Docker وتشغيلها بنماذج محلية، أو استخدام الخدمة المستضافة لدى المطوّر. وتقول وثائق المشروع إن التشغيل المحلي بالكامل يستغرق قرابة مدة الفيديو نفسها، بينما يستغرق إعداد السحابة قرابة خُمسها. تستند هذه المراجعة إلى الموقع والمستودع والوثائق؛ ولم تثبّت PromptQuorum أداة Reelsaw ولم تختبرها.",
    "metaDescription": "Reelsaw أداة مقاطع بترخيص AGPL-3.0 تستضيفها عبر Docker. بحسب وثائقها يستغرق التشغيل المحلي قرابة مدة الفيديو، والتحديثات تُفحص افتراضياً.",
    "twitterDescription": "مراجعة Reelsaw: أداة مفتوحة المصدر لمقاطع الفيديو بالذكاء الاصطناعي المحلي. التشغيل المحلي يستغرق قرابة مدة الفيديو بحسب وثائقها. المصادر مقروءة دون اختبار.",
    "audience": "صنّاع المحتوى والمطوّرون المرتاحون مع Docker الذين يريدون معرفة كلفة Reelsaw المحلي من حيث الوقت والمساحة وجودة النموذج قبل التثبيت.",
    "readTime": "6 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reelsaw review",
    "targetKeywords": [
      "مراجعة reelsaw",
      "reelsaw استضافة ذاتية",
      "reelsaw ollama",
      "أداة مقاطع فيديو مفتوحة المصدر",
      "فيديو طويل إلى مقاطع قصيرة محلياً"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Reelsaw أداة مفتوحة المصدر لقص مقاطع الفيديو، تشغّلها عبر Docker على جهازك أو تستخدمها كخدمة مستضافة لدى المطوّر.** **تقول وثائقها إن اختيار النموذج يحدد السرعة وجودة المقاطع، فاقرأ حدود الوضع المحلي قبل التثبيت.**",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل Reelsaw بالكامل بنماذج محلية؟",
        "answer": "نعم، بحسب موقعه ووثائقه: يمكن للمثبّت إعداد Ollama لنموذج اللغة ونموذج Whisper محلي للنسخ النصي دون مفتاح API. وتشير الوثائق إلى أن النماذج المحلية الصغيرة قد تختار لحظات أضعف.",
        "bullets": [
          "AGPL-3.0؛ استضافة ذاتية عبر Docker على macOS وLinux وWindows، أو نسخة مستضافة على app.reelsaw.com.",
          "آخر إصدار قُرئ: v0.60.9 المنشور في 24 ديسمبر 2026.",
          "مجاني عند الاستضافة الذاتية؛ وللخدمة المستضافة خطة مجانية وخطط مدفوعة تبدأ من 12 دولاراً شهرياً."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت Reelsaw",
        "anchor": "before-you-install"
      },
      {
        "label": "الحصول على Reelsaw",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ما الذي يفعله Reelsaw",
        "anchor": "what-is"
      },
      {
        "label": "النماذج والاستخدام المحلي",
        "anchor": "models-and-local-use"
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
            "text": "Reelsaw تطبيق يمكن استضافته ذاتياً يحوّل فيديو طويلاً إلى مقاطع قصيرة عمودية مع ترجمة نصية."
          },
          {
            "type": "plain-terms",
            "text": "بحسب ملف README، تلصق رابط فيديو أو ترفع ملفاً، فيفرّغه نصاً ويختار اللحظات ويحوّلها إلى الوضع العمودي ويضيف الترجمة النصية."
          }
        ],
        "items": [
          "مجاني عند الاستضافة الذاتية بترخيص AGPL-3.0؛ وللخدمة المستضافة خطط مدفوعة.",
          "الوضع المحلي يستخدم Ollama وSpeaches؛ ووضع السحابة يستخدم مزوّدي النماذج الذين تختارهم.",
          "يتطلب Docker؛ ويذكر الموقع نحو 10 جيجابايت من مساحة القرص.",
          "من تطوير osbytes؛ والخدمة المستضافة تعمل على app.reelsaw.com."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت Reelsaw",
        "content": "**احسب السرعة وجودة النموذج وDocker قبل اختيار الوضع المحلي.**",
        "items": [
          "السرعة: بحسب [صفحة النماذج](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md) ينهي إعداد السحابة الفيديو في نحو خُمس مدته، ويستغرق إعداد المعالج المحلي قرابة مدة الفيديو نفسها؛ والمثال المقيس بودكاست مدته 20 دقيقة استغرق 20 دقيقة على حاسوب محمول بشريحة Apple Silicon.",
          "جودة النموذج: تقول الصفحة نفسها إن النماذج المحلية الصغيرة ما زالت تختار لحظات ضعيفة وتكتب عناوين جذب باهتة، وإن الأكبر منها أفضل بوضوح؛ ويختار [المثبّت](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) افتراضياً qwen2.5:14b (نحو 9 جيجابايت) مع 24 جيجابايت من الذاكرة أو بطاقة رسومية بسعة 12 جيجابايت.",
          "رسوميات Mac: بحسب الوثائق لا يوفر Docker على macOS تقنية CUDA، وتنصح بتشغيل Ollama بصورة أصلية للاستفادة من Metal بينما يبقى النسخ النصي على المعالج.",
          "فحص التحديثات: بحسب [مرجع الإعدادات](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md) يسأل التطبيق GitHub عن أحدث إصدار كل 6 ساعات دون إرسال معرّفات أو بيانات استخدام، إلى أن تضبط UPDATE_CHECK على false.",
          "الخدمة المستضافة: ما زالت [سياسة الخصوصية](https://reelsaw.com/privacy) تحتوي عنصراً نائباً لمنطقة التخزين، وتحتوي [الشروط](https://reelsaw.com/terms) عنصراً نائباً للقانون الواجب التطبيق، فلم يمكن قراءة دولة أو كيان قانوني لدى osbytes."
        ],
        "note": "قُرئ في 25 ديسمبر 2026. قد تتغير الصفحات وحالة الإصدار."
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Reelsaw",
        "content": [
          "**شغّل المثبّت ذا السطر الواحد في الطرفية أو افتح التطبيق المستضاف؛ لا يوجد مثبّت لسطح المكتب.** يحتاج المثبّت إلى Docker، مع Docker Desktop على macOS وWindows."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[الموقع](https://reelsaw.com)"
          },
          {
            "البند": "التنزيل",
            "الرابط": "[التنزيل](https://github.com/osbytes/reelsaw#install)"
          },
          {
            "البند": "التطبيق المستضاف",
            "الرابط": "[التطبيق المستضاف](https://app.reelsaw.com)"
          },
          {
            "البند": "الوثائق",
            "الرابط": "[الوثائق](https://github.com/osbytes/reelsaw/tree/main/docs)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://reelsaw.com/privacy)"
          },
          {
            "البند": "الشروط",
            "الرابط": "[الشروط](https://reelsaw.com/terms)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[الشيفرة المصدرية](https://github.com/osbytes/reelsaw)"
          },
          {
            "البند": "ملاحظات الإصدار",
            "الرابط": "[ملاحظات الإصدار](https://reelsaw.com/releases)"
          },
          {
            "البند": "الترخيص",
            "الرابط": "[الترخيص](https://github.com/osbytes/reelsaw/blob/main/LICENSE)"
          }
        ],
        "note": "يقدّم ملف README أمر bash لأنظمة macOS وLinux وWSL2 وأمر PowerShell لنظام Windows. أول حساب تنشئه يصبح حساب المدير. ويذكر الموقع Docker مع Compose ونحو 10 جيجابايت من القرص."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "Reelsaw"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Reelsaw": "v0.60.9"
          },
          {
            "السمة": "آخر تحديث",
            "Reelsaw": "24 ديسمبر 2026 (الإصدار v0.60.9)"
          },
          {
            "السمة": "الترخيص",
            "Reelsaw": "AGPL-3.0؛ وشيفرة الفوترة للخدمة المستضافة بترخيص مستقل"
          },
          {
            "السمة": "المنصات",
            "Reelsaw": "macOS وLinux وWindows عبر Docker"
          },
          {
            "السمة": "السعر",
            "Reelsaw": "مجاني عند الاستضافة الذاتية؛ والمستضاف من 12 دولاراً شهرياً"
          },
          {
            "السمة": "وصول الوكلاء",
            "Reelsaw": "خادم MCP على /api/mcp"
          },
          {
            "السمة": "المطوّر",
            "Reelsaw": "osbytes"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "ما الذي يفعله Reelsaw",
        "content": [
          "**يجد Reelsaw لحظات مستقلة في فيديو طويل ويُخرجها مقاطع عمودية بنسبة 9:16 مع ترجمة نصية.** يذكر ملف README تتبّع الوجوه وكشف المتحدث النشط وتخطيطات الشاشة المقسّمة وتنظيف النص المفرَّغ ومهاماً بنقاط حفظ تستأنف بعد التعطل.",
          "يقول ملف README إن كل ميزة هي أيضاً أداة MCP، فيمكن لوكلاء مثل Claude Code وCursor وn8n تشغيلها، وإن التطبيق المستضاف ينفّذ الشيفرة نفسها. وإضافات الفوترة بترخيص مستقل."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "النماذج والاستخدام المحلي",
        "content": [
          "**Reelsaw هجين: تختار نموذج اللغة ونموذج النسخ النصي، محلياً أو في السحابة.**"
        ],
        "columns": [
          "البند",
          "ما يقوله المشروع"
        ],
        "rows": [
          {
            "البند": "نموذج اللغة المحلي",
            "ما يقوله المشروع": "Ollama، مثل qwen2.5:14b"
          },
          {
            "البند": "النسخ النصي المحلي",
            "ما يقوله المشروع": "Speaches (faster-whisper)، ملف تعريف Compose"
          },
          {
            "البند": "نماذج السحابة",
            "ما يقوله المشروع": "OpenAI وAnthropic وGoogle وGroq وواجهات متوافقة"
          },
          {
            "البند": "وحدة الرسوميات",
            "ما يقوله المشروع": "بطاقة NVIDIA اختيارية للنسخ النصي وOllama"
          },
          {
            "البند": "الخطة المستضافة المجانية",
            "ما يقوله المشروع": "20 دقيقة مصدر شهرياً مع علامة مائية"
          },
          {
            "البند": "خطة Starter المستضافة",
            "ما يقوله المشروع": "12 دولاراً شهرياً، 100 دقيقة مصدر"
          },
          {
            "البند": "الخطط المستضافة الأعلى",
            "ما يقوله المشروع": "Creator بـ 29 دولاراً وPro بـ 59 دولاراً شهرياً"
          }
        ],
        "note": "قُرئت أسعار الخطط المستضافة من صفحة الأسعار في 25 ديسمبر 2026 وقد تتغير."
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والحدود",
        "content": [
          "**على نسخة مستضافة ذاتياً بنماذج محلية، يقول الموقع إن شيئاً لا يغادر الجهاز ولا حاجة إلى مفتاح.** لم نفحص حركة الشبكة، وفحص التحديثات الموصوف أعلاه ما زال يتصل بـ GitHub افتراضياً."
        ],
        "items": [
          "تغطي [سياسة الخصوصية](https://reelsaw.com/privacy) الخدمة المستضافة فقط: تحتفظ بمقاطع المصدر 30 يوماً وبالمقاطع المُخرَجة 90 يوماً، وتذكر Deepgram وAnthropic، عبر AI Gateway من Vercel، جهتين معالِجتين.",
          "بحسب [دليل التثبيت](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) يستمع التطبيق المثبّت على 127.0.0.1 ويُبقي التسجيلات اللاحقة بانتظار موافقة المدير.",
          "تُنزَّل روابط المصدر عبر yt-dlp؛ ويصف [دليل استكشاف الأخطاء](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md) ملفات كوكيز ومجموعات وكلاء اختيارية لفحوص الروبوتات وحدود العمر في YouTube، ويحذّر من أن YouTube قد يضع علامة على الحسابات المستخدمة بهذه الطريقة. راجع شروط موقع المصدر قبل التنزيل.",
          "بحسب تذييل الموقع، Reelsaw غير تابع لـ YouTube أو TikTok أو Meta."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reelsaw والبدائل",
        "content": [
          "أدوات المقاطع القصيرة من فيديو طويل التالية موجودة أيضاً في الدليل."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Reelsaw",
            "اخترها عندما": "تريد أداة مستضافة ذاتياً بخيارات نماذج محلية",
            "السعر": "مجاني ذاتياً؛ مستضاف من 12 دولاراً/شهر"
          },
          {
            "الأداة": "[OpenShorts](/ar/power-local-llm/openshorts-review)",
            "اخترها عندما": "تريد خياراً مستضافاً مع استضافة ذاتية",
            "السعر": "مجاني ذاتياً؛ مستضاف من 12 دولاراً/شهر"
          },
          {
            "الأداة": "[AutoClip](/ar/power-local-llm/autoclip-review)",
            "اخترها عندما": "تفضّل تطبيق سطح مكتب",
            "السعر": "مجاني؛ MIT"
          },
          {
            "الأداة": "[Short Video Factory](/ar/power-local-llm/short-video-factory-review)",
            "اخترها عندما": "تريد صنع فيديوهات من مادتك الخاصة",
            "السعر": "مجاني؛ AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Reelsaw مجاني؟",
            "a": "الاستخدام بالاستضافة الذاتية مجاني بترخيص AGPL-3.0. وبحسب صفحة الأسعار، للخدمة المستضافة خطة مجانية بعلامة مائية وخطط مدفوعة."
          },
          {
            "q": "هل يحتاج Reelsaw إلى مفتاح API؟",
            "a": "ليس في إعداد محلي بالكامل، بحسب الموقع. أما مزوّدو نماذج السحابة فيطلبون مفاتيحهم الخاصة."
          },
          {
            "q": "هل يعمل Reelsaw على Windows؟",
            "a": "نعم، عبر Docker Desktop ومثبّت PowerShell بحسب README؛ أما macOS وLinux فيستخدمان مثبّت bash."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب Reelsaw من يرتاحون مع Docker ويريدون قص مقاطع من تسجيلات طويلة على جهازهم، ويقبلون نتائج أبطأ وأبسط من النماذج المحلية الصغيرة.",
          "لم تُختبر هنا السرعة ولا جودة المقاطع ولا أقوال المطوّر عن المعالجة المحلية. ولمن يحتاج نتائج سريعة تشير الوثائق إلى مزوّدي السحابة أو الخدمة المستضافة، وهي ترسل محتوى فيديوهاتك إلى أطراف ثالثة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع Reelsaw](https://reelsaw.com) — وصف المنتج وطرق التثبيت.",
          "[مستودع GitHub](https://github.com/osbytes/reelsaw) — README والترخيص والإصدارات.",
          "[صفحة النماذج](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md) — الإعداد المحلي وأزمنة المعالجة.",
          "[دليل التثبيت](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) — سلوك المثبّت.",
          "[مرجع الإعدادات](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md) — فحص التحديثات.",
          "[ملف التراخيص](https://github.com/osbytes/reelsaw/blob/main/LICENSING.md) — AGPL ومجلدات النسخة المؤسسية.",
          "[صفحة الأسعار](https://reelsaw.com/pricing) — الخطط المستضافة.",
          "[سياسة الخصوصية](https://reelsaw.com/privacy) و[الشروط](https://reelsaw.com/terms) — الخدمة المستضافة.",
          "[دليل استكشاف الأخطاء](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md) — التنزيلات وملفات الكوكيز."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة OpenShorts](/ar/power-local-llm/openshorts-review) — أداة مقاطع بخيار مستضاف وآخر مستضاف ذاتياً.",
          "[مراجعة AutoClip](/ar/power-local-llm/autoclip-review) — أداة مقاطع مفتوحة المصدر لسطح المكتب.",
          "[مراجعة Ollama](/ar/power-local-llm/ollama-review) — بيئة التشغيل التي يستخدمها Reelsaw للنماذج المحلية.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — أدوات أخرى للذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Reelsaw 评测：文档称本地运行耗时约等于视频时长",
    "seoTitle": "Reelsaw 评测：文档称本地运行约等于视频时长",
    "intro": "[Reelsaw](https://reelsaw.com) 是一款 AGPL-3.0 开源工具，据其开发方 osbytes 介绍，可把长视频剪成带字幕的竖屏短片段。你可以用 Docker 自行部署并搭配本地模型，也可以使用开发方的托管服务。项目自己的文档称，完全本地运行的耗时约等于视频本身的时长，而云端方案约为时长的五分之一。本评测依据官网、代码仓库和文档；PromptQuorum 未安装或测试过 Reelsaw。",
    "metaDescription": "Reelsaw 是可用 Docker 自托管的 AGPL-3.0 视频切片工具。据文档，完全本地运行耗时约等于视频时长，更新检查默认开启。已读来源，未实测。",
    "twitterDescription": "Reelsaw 评测：面向本地 AI 的开源视频切片工具。据文档，本地运行耗时约等于视频时长。已读来源，未实测。",
    "audience": "熟悉 Docker、想在安装前了解本地版 Reelsaw 在时间、磁盘和模型质量上代价的创作者与开发者。",
    "readTime": "阅读约6分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reelsaw review",
    "targetKeywords": [
      "reelsaw 评测",
      "reelsaw 自托管",
      "reelsaw ollama",
      "开源视频切片工具",
      "长视频转短视频 本地"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Reelsaw 是一款开源视频切片工具，可用 Docker 在自己的电脑上运行，也可使用开发方的托管服务。** **其文档称，模型选择决定速度和片段质量，安装前请先了解本地模式的限制。**",
    "quickAnswerTop": {
      "zh": {
        "question": "Reelsaw 能完全用本地模型运行吗？",
        "answer": "可以，据官网和文档：安装程序可为语言模型配置 Ollama，为转写配置本地 Whisper 模型，无需 API 密钥。文档提到，较小的本地模型可能选出较弱的片段。",
        "bullets": [
          "AGPL-3.0；可在 macOS、Linux、Windows 上用 Docker 自托管，或使用 app.reelsaw.com 托管版。",
          "已读最新版本：v0.60.9，发布于 2026 年 12 月 24 日。",
          "自托管免费；托管服务有免费方案和每月 12 美元起的付费方案。"
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 Reelsaw 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "获取 Reelsaw",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "Reelsaw 的功能",
        "anchor": "what-is"
      },
      {
        "label": "模型与本地使用",
        "anchor": "models-and-local-use"
      },
      {
        "label": "隐私与限制",
        "anchor": "privacy"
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
            "text": "Reelsaw 是一款可自托管的应用，能把长视频剪成带字幕的竖屏短片段。"
          },
          {
            "type": "plain-terms",
            "text": "据其 README，你粘贴视频链接或上传文件后，它会转写视频、挑选精彩片段、转为竖屏并加上字幕。"
          }
        ],
        "items": [
          "自托管在 AGPL-3.0 下免费；托管服务有付费方案。",
          "本地模式使用 Ollama 和 Speaches；云端模式使用你选择的模型供应商。",
          "需要 Docker；官网提到约 10 GB 磁盘空间。",
          "开发方为 osbytes；托管服务运行于 app.reelsaw.com。"
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 Reelsaw 之前",
        "content": "**选择本地模式前，请先考虑速度、模型质量和 Docker。**",
        "items": [
          "速度：据[模型页面](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md)，云端方案约用视频时长的五分之一，本地 CPU 方案耗时约等于视频本身；其实测例子是在 Apple Silicon 笔记本上处理一期 20 分钟的播客，共用 20 分钟。",
          "模型质量：同一页面称，小型本地模型仍会挑出较弱的片段、写出平淡的开头句，较大的模型明显更好；[安装程序](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md)在 24 GB 内存或 12 GB 显存时默认选用 qwen2.5:14b（约 9 GB）。",
          "Mac 图形加速：文档称 macOS 上的 Docker 没有 CUDA，建议原生运行 Ollama 以使用 Metal，转写仍在 CPU 上进行。",
          "更新检查：据[配置参考](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md)，应用每 6 小时向 GitHub 查询最新版本，不发送标识符或使用数据；将 UPDATE_CHECK 设为 false 即可关闭。",
          "托管服务：[隐私政策](https://reelsaw.com/privacy)仍留有存储区域的占位符，[服务条款](https://reelsaw.com/terms)也留有适用法律的占位符，因此无法读出 osbytes 所在国家或法律主体。"
        ],
        "note": "阅读于 2026 年 12 月 25 日。页面和版本状态可能变化。"
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 Reelsaw",
        "content": [
          "**在终端运行一行命令的安装程序，或直接打开托管版应用；没有桌面安装包。** 安装程序需要 Docker，macOS 和 Windows 上使用 Docker Desktop。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[官网](https://reelsaw.com)"
          },
          {
            "项目": "下载",
            "链接": "[下载](https://github.com/osbytes/reelsaw#install)"
          },
          {
            "项目": "托管版应用",
            "链接": "[托管版应用](https://app.reelsaw.com)"
          },
          {
            "项目": "文档",
            "链接": "[文档](https://github.com/osbytes/reelsaw/tree/main/docs)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://reelsaw.com/privacy)"
          },
          {
            "项目": "服务条款",
            "链接": "[服务条款](https://reelsaw.com/terms)"
          },
          {
            "项目": "源代码",
            "链接": "[源代码](https://github.com/osbytes/reelsaw)"
          },
          {
            "项目": "发布说明",
            "链接": "[发布说明](https://reelsaw.com/releases)"
          },
          {
            "项目": "许可证",
            "链接": "[许可证](https://github.com/osbytes/reelsaw/blob/main/LICENSE)"
          }
        ],
        "note": "README 给出了适用于 macOS、Linux 和 WSL2 的 bash 命令，以及适用于 Windows 的 PowerShell 命令。创建的第一个账户即为管理员。官网提到需要带 Compose 的 Docker 和约 10 GB 磁盘。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "属性",
          "Reelsaw"
        ],
        "rows": [
          {
            "属性": "版本",
            "Reelsaw": "v0.60.9"
          },
          {
            "属性": "最后更新",
            "Reelsaw": "2026 年 12 月 24 日（发布 v0.60.9）"
          },
          {
            "属性": "许可证",
            "Reelsaw": "AGPL-3.0；托管服务的计费代码另有许可证"
          },
          {
            "属性": "平台",
            "Reelsaw": "通过 Docker 支持 macOS、Linux 和 Windows"
          },
          {
            "属性": "价格",
            "Reelsaw": "自托管免费；托管版每月 12 美元起"
          },
          {
            "属性": "智能体接入",
            "Reelsaw": "位于 /api/mcp 的 MCP 服务器"
          },
          {
            "属性": "开发方",
            "Reelsaw": "osbytes"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Reelsaw 的功能",
        "content": [
          "**Reelsaw 会在长视频中找出独立的精彩片段，并渲染成带字幕的竖屏 9:16 片段。** README 列出人脸跟踪、活跃说话人检测、分屏布局、转写文本清理，以及崩溃后可从检查点继续的任务。",
          "README 称每项功能同时也是 MCP 工具，因此 Claude Code、Cursor 或 n8n 等智能体可以调用，托管版运行的是同一套代码。计费部分另有许可证。"
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "模型与本地使用",
        "content": [
          "**Reelsaw 是混合式的：语言模型和转写模型由你选择，本地或云端均可。**"
        ],
        "columns": [
          "项目",
          "项目方说明"
        ],
        "rows": [
          {
            "项目": "本地语言模型",
            "项目方说明": "Ollama，例如 qwen2.5:14b"
          },
          {
            "项目": "本地转写",
            "项目方说明": "Speaches（faster-whisper），Compose 配置档"
          },
          {
            "项目": "云端模型",
            "项目方说明": "OpenAI、Anthropic、Google、Groq 及兼容 API"
          },
          {
            "项目": "GPU",
            "项目方说明": "转写和 Ollama 可选用 NVIDIA GPU"
          },
          {
            "项目": "托管版免费方案",
            "项目方说明": "每月 20 分钟源视频，带水印"
          },
          {
            "项目": "托管版 Starter 方案",
            "项目方说明": "每月 $12，100 分钟源视频"
          },
          {
            "项目": "更高档托管方案",
            "项目方说明": "Creator 每月 $29，Pro 每月 $59"
          }
        ],
        "note": "托管方案价格读取自 2026 年 12 月 25 日的定价页面，可能变动。"
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据官网，在使用本地模型的自托管副本上，没有任何内容离开本机，也无需密钥。** 我们没有检查网络流量，且前述更新检查默认仍会联系 GitHub。"
        ],
        "items": [
          "[隐私政策](https://reelsaw.com/privacy)只适用于托管服务：源视频保存 30 天，渲染后的片段保存 90 天，并列出 Deepgram 和 Anthropic（经 Vercel 的 AI Gateway）为处理方。",
          "据[安装指南](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md)，安装后的应用监听 127.0.0.1，后续注册需管理员批准。",
          "链接来源通过 yt-dlp 下载；[故障排查指南](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md)介绍了应对 YouTube 机器人检查和年龄限制的可选 Cookie 文件与代理池，并警告 YouTube 可能标记以此方式使用的账户。下载前请查看来源网站的条款。",
          "据官网页脚，Reelsaw 与 YouTube、TikTok 或 Meta 无关联。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reelsaw 与替代方案",
        "content": [
          "以下由长视频生成短片段的工具也收录在目录中。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "Reelsaw",
            "适合场景": "想要可搭配本地模型的自托管切片工具",
            "价格": "自托管免费；托管版每月 $12 起"
          },
          {
            "工具": "[OpenShorts](/zh/power-local-llm/openshorts-review)",
            "适合场景": "想要托管版并可自托管",
            "价格": "自托管免费；托管版每月 $12 起"
          },
          {
            "工具": "[AutoClip](/zh/power-local-llm/autoclip-review)",
            "适合场景": "更喜欢桌面应用",
            "价格": "免费；MIT"
          },
          {
            "工具": "[Short Video Factory](/zh/power-local-llm/short-video-factory-review)",
            "适合场景": "想用自己的素材生成视频",
            "价格": "免费；AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Reelsaw 免费吗？",
            "a": "自托管在 AGPL-3.0 下免费。据定价页面，托管服务有带水印的免费方案和付费方案。"
          },
          {
            "q": "Reelsaw 需要 API 密钥吗？",
            "a": "据官网，完全本地的配置不需要。云端模型供应商需要各自的密钥。"
          },
          {
            "q": "Reelsaw 能在 Windows 上运行吗？",
            "a": "可以，据 README，通过 Docker Desktop 和 PowerShell 安装程序；macOS 和 Linux 使用 bash 安装程序。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "Reelsaw 适合熟悉 Docker、想在自己电脑上从长录像中切出片段，并能接受小型本地模型带来的较慢、较朴素结果的人。",
          "速度、片段质量以及开发方关于本地处理的说法，本文均未测试。若需要快速出结果，文档指向云端供应商或托管服务，它们会把你的视频内容发送给第三方。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[Reelsaw 官网](https://reelsaw.com) — 产品介绍与安装方式。",
          "[GitHub 仓库](https://github.com/osbytes/reelsaw) — README、许可证和发布版本。",
          "[模型页面](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md) — 本地配置与处理耗时。",
          "[安装指南](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) — 安装程序行为。",
          "[配置参考](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md) — 更新检查。",
          "[许可说明文件](https://github.com/osbytes/reelsaw/blob/main/LICENSING.md) — AGPL 与企业版目录。",
          "[定价页面](https://reelsaw.com/pricing) — 托管方案。",
          "[隐私政策](https://reelsaw.com/privacy)与[服务条款](https://reelsaw.com/terms) — 托管服务。",
          "[故障排查指南](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md) — 下载与 Cookie。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[OpenShorts 评测](/zh/power-local-llm/openshorts-review) — 同时提供托管版和自托管的切片工具。",
          "[AutoClip 评测](/zh/power-local-llm/autoclip-review) — 开源桌面切片工具。",
          "[Ollama 评测](/zh/power-local-llm/ollama-review) — Reelsaw 本地模型所用的运行环境。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Overview & Reference",
    "title": "Reelsaw 리뷰: 문서상 로컬 실행은 영상 길이만큼 걸립니다",
    "seoTitle": "Reelsaw: 문서상 로컬 실행은 영상 길이만큼",
    "intro": "[Reelsaw](https://reelsaw.com)는 개발사 osbytes에 따르면 긴 영상을 자막이 들어간 세로형 짧은 클립으로 바꿔 주는 AGPL-3.0 오픈소스 도구입니다. Docker로 직접 호스팅해 로컬 모델로 쓰거나 개발사의 호스팅 서비스를 쓸 수 있습니다. 프로젝트 자체 문서에 따르면 완전한 로컬 실행은 영상 길이와 비슷한 시간이 걸리고, 클라우드 구성은 길이의 약 5분의 1이 걸립니다. 이 리뷰는 웹사이트, 저장소, 문서를 바탕으로 하며 PromptQuorum은 Reelsaw를 설치하거나 테스트하지 않았습니다.",
    "metaDescription": "Reelsaw는 Docker로 직접 호스팅하는 AGPL-3.0 영상 클립 도구입니다. 문서에 따르면 완전 로컬 실행은 영상 길이만큼 걸리고, 업데이트 확인은 기본으로 켜져 있습니다.",
    "twitterDescription": "Reelsaw 리뷰: 로컬 AI용 오픈소스 영상 클립 도구. 문서에 따르면 로컬 실행은 영상 길이만큼 걸립니다. 출처 확인, 미테스트.",
    "audience": "Docker에 익숙하고 설치 전에 로컬 Reelsaw의 시간, 디스크, 모델 품질 비용을 알고 싶은 크리에이터와 개발자를 위한 글입니다.",
    "readTime": "6분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "reelsaw review",
    "targetKeywords": [
      "reelsaw 리뷰",
      "reelsaw 셀프호스팅",
      "reelsaw ollama",
      "오픈소스 영상 클립 도구",
      "긴 영상 숏츠 로컬"
    ],
    "current_models_mentioned": [
      "Qwen",
      "Gemma",
      "Whisper"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "NVIDIA GPU"
    ],
    "leadAnswerBlock": "**Reelsaw는 Docker로 내 컴퓨터에서 실행하거나 개발사의 호스팅 서비스로 쓰는 오픈소스 영상 클립 도구입니다.** **문서에 따르면 모델 선택이 속도와 클립 품질을 좌우하므로, 설치 전에 로컬 모드의 한계를 읽어 보세요.**",
    "quickAnswerTop": {
      "ko": {
        "question": "Reelsaw는 로컬 모델만으로 실행할 수 있나요?",
        "answer": "네, 웹사이트와 문서에 따르면 설치 프로그램이 언어 모델용 Ollama와 전사용 로컬 Whisper 모델을 설정할 수 있어 API 키가 필요 없습니다. 작은 로컬 모델은 장면을 덜 잘 고를 수 있다고 문서는 설명합니다.",
        "bullets": [
          "AGPL-3.0. macOS, Linux, Windows에서 Docker로 직접 호스팅하거나 app.reelsaw.com 호스팅 버전을 사용합니다.",
          "확인한 최신 릴리스: v0.60.9(2026년 12월 24일 공개).",
          "셀프호스팅은 무료이며, 호스팅 서비스에는 무료 요금제와 월 12달러부터의 유료 요금제가 있습니다."
        ],
        "updatedDate": "2026-12-25"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Reelsaw 설치 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "Reelsaw 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "Reelsaw가 하는 일",
        "anchor": "what-is"
      },
      {
        "label": "모델과 로컬 사용",
        "anchor": "models-and-local-use"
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
            "text": "Reelsaw는 긴 영상을 자막이 들어간 세로형 짧은 클립으로 바꿔 주는, 직접 호스팅할 수 있는 앱입니다."
          },
          {
            "type": "plain-terms",
            "text": "README에 따르면 영상 링크를 붙여 넣거나 파일을 올리면 영상을 전사하고, 하이라이트를 고른 뒤 세로로 맞추고 자막을 넣습니다."
          }
        ],
        "items": [
          "셀프호스팅은 AGPL-3.0으로 무료이며, 호스팅 서비스에는 유료 요금제가 있습니다.",
          "로컬 모드는 Ollama와 Speaches를, 클라우드 모드는 직접 고른 모델 제공업체를 사용합니다.",
          "Docker가 필요하며, 웹사이트는 디스크 약 10GB를 안내합니다.",
          "개발사는 osbytes이고 호스팅 서비스는 app.reelsaw.com에서 운영됩니다."
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Reelsaw 설치 전에",
        "content": "**로컬 모드를 고르기 전에 속도, 모델 품질, Docker를 미리 따져 보세요.**",
        "items": [
          "속도: [모델 페이지](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md)에 따르면 클라우드 구성은 영상 길이의 약 5분의 1, 로컬 CPU 구성은 영상 길이와 비슷한 시간이 걸립니다. 측정 예시는 Apple Silicon 노트북에서 20분짜리 팟캐스트를 총 20분에 처리한 경우입니다.",
          "모델 품질: 같은 페이지는 작은 로컬 모델이 여전히 약한 장면을 고르고 평범한 도입 문구를 쓰며, 더 큰 모델이 확연히 낫다고 설명합니다. [설치 프로그램](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md)은 RAM 24GB 또는 GPU 12GB에서 기본으로 qwen2.5:14b(약 9GB)를 고릅니다.",
          "Mac 그래픽: 문서에 따르면 macOS의 Docker에는 CUDA가 없어 Metal을 쓰려면 Ollama를 네이티브로 실행하라고 권하며, 전사는 CPU에서 처리됩니다.",
          "업데이트 확인: [설정 레퍼런스](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md)에 따르면 앱은 식별자나 사용 데이터를 보내지 않고 6시간마다 GitHub에 최신 릴리스를 묻습니다. UPDATE_CHECK를 false로 설정하면 멈춥니다.",
          "호스팅 서비스: [개인정보 처리방침](https://reelsaw.com/privacy)에는 저장 지역 자리표시자가, [이용약관](https://reelsaw.com/terms)에는 준거법 자리표시자가 남아 있어 osbytes의 국가나 법인은 확인할 수 없었습니다."
        ],
        "note": "2026년 12월 25일에 확인했습니다. 페이지와 릴리스 상태는 바뀔 수 있습니다."
      },
      "getIt": {
        "id": "get-it",
        "title": "Reelsaw 받기",
        "content": [
          "**터미널에서 한 줄 설치 명령을 실행하거나 호스팅 앱을 여세요. 데스크톱용 설치 파일은 없습니다.** 설치에는 Docker가 필요하며 macOS와 Windows에서는 Docker Desktop을 씁니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[웹사이트](https://reelsaw.com)"
          },
          {
            "항목": "다운로드",
            "링크": "[다운로드](https://github.com/osbytes/reelsaw#install)"
          },
          {
            "항목": "호스팅 앱",
            "링크": "[호스팅 앱](https://app.reelsaw.com)"
          },
          {
            "항목": "문서",
            "링크": "[문서](https://github.com/osbytes/reelsaw/tree/main/docs)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://reelsaw.com/privacy)"
          },
          {
            "항목": "이용약관",
            "링크": "[이용약관](https://reelsaw.com/terms)"
          },
          {
            "항목": "소스 코드",
            "링크": "[소스 코드](https://github.com/osbytes/reelsaw)"
          },
          {
            "항목": "릴리스 노트",
            "링크": "[릴리스 노트](https://reelsaw.com/releases)"
          },
          {
            "항목": "라이선스",
            "링크": "[라이선스](https://github.com/osbytes/reelsaw/blob/main/LICENSE)"
          }
        ],
        "note": "README는 macOS, Linux, WSL2용 bash 명령과 Windows용 PowerShell 명령을 안내합니다. 처음 만든 계정이 관리자가 됩니다. 웹사이트는 Compose가 포함된 Docker와 디스크 약 10GB를 안내합니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Reelsaw"
        ],
        "rows": [
          {
            "항목": "버전",
            "Reelsaw": "v0.60.9"
          },
          {
            "항목": "마지막 업데이트",
            "Reelsaw": "2026년 12월 24일(릴리스 v0.60.9)"
          },
          {
            "항목": "라이선스",
            "Reelsaw": "AGPL-3.0, 호스팅 서비스의 결제 코드는 별도 라이선스"
          },
          {
            "항목": "플랫폼",
            "Reelsaw": "Docker 기반 macOS, Linux, Windows"
          },
          {
            "항목": "가격",
            "Reelsaw": "셀프호스팅 무료, 호스팅은 월 12달러부터"
          },
          {
            "항목": "에이전트 연동",
            "Reelsaw": "/api/mcp의 MCP 서버"
          },
          {
            "항목": "개발사",
            "Reelsaw": "osbytes"
          }
        ]
      },
      "whatIs": {
        "id": "what-is",
        "title": "Reelsaw가 하는 일",
        "content": [
          "**Reelsaw는 긴 영상에서 독립적인 장면을 찾아 자막이 들어간 세로형 9:16 클립으로 렌더링합니다.** README는 얼굴 추적, 발화자 감지, 분할 화면 레이아웃, 전사본 정리, 충돌 후에도 이어서 진행되는 체크포인트 작업을 언급합니다.",
          "README에 따르면 모든 기능은 MCP 도구이기도 해서 Claude Code, Cursor, n8n 같은 에이전트가 제어할 수 있고, 호스팅 앱도 같은 코드로 동작합니다. 결제 관련 추가 코드는 별도 라이선스입니다."
        ]
      },
      "details": {
        "id": "models-and-local-use",
        "title": "모델과 로컬 사용",
        "content": [
          "**Reelsaw는 하이브리드입니다. 언어 모델과 전사 모델을 로컬 또는 클라우드 중에서 직접 고릅니다.**"
        ],
        "columns": [
          "항목",
          "프로젝트 설명"
        ],
        "rows": [
          {
            "항목": "로컬 언어 모델",
            "프로젝트 설명": "Ollama(예: qwen2.5:14b)"
          },
          {
            "항목": "로컬 전사",
            "프로젝트 설명": "Speaches(faster-whisper), Compose 프로필"
          },
          {
            "항목": "클라우드 모델",
            "프로젝트 설명": "OpenAI, Anthropic, Google, Groq 및 호환 API"
          },
          {
            "항목": "GPU",
            "프로젝트 설명": "전사와 Ollama용 NVIDIA GPU는 선택 사항"
          },
          {
            "항목": "호스팅 무료 요금제",
            "프로젝트 설명": "월 20분 원본, 워터마크 포함"
          },
          {
            "항목": "호스팅 Starter 요금제",
            "프로젝트 설명": "월 12달러, 원본 100분"
          },
          {
            "항목": "상위 호스팅 요금제",
            "프로젝트 설명": "Creator 월 29달러, Pro 월 59달러"
          }
        ],
        "note": "호스팅 요금제 가격은 2026년 12월 25일에 요금 페이지에서 확인했으며 바뀔 수 있습니다. 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**로컬 모델을 쓰는 셀프호스팅 환경에서는 웹사이트에 따르면 아무것도 기기 밖으로 나가지 않고 키도 필요 없습니다.** 네트워크 트래픽은 확인하지 않았고, 앞서 설명한 업데이트 확인은 기본으로 GitHub에 접속합니다."
        ],
        "items": [
          "[개인정보 처리방침](https://reelsaw.com/privacy)은 호스팅 서비스에만 적용됩니다. 원본 영상은 30일, 렌더링된 클립은 90일 보관하며, 처리 업체로 Deepgram과 Anthropic(Vercel의 AI Gateway 경유)을 밝힙니다.",
          "[설치 가이드](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md)에 따르면 설치된 앱은 127.0.0.1에서 대기하며, 이후 가입은 관리자 승인을 기다립니다.",
          "링크 원본은 yt-dlp로 내려받습니다. [문제 해결 가이드](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md)는 YouTube의 봇 확인과 연령 제한을 위한 선택적 쿠키 파일과 프록시 풀을 설명하고, 그렇게 쓴 계정이 YouTube에 표시될 수 있다고 경고합니다. 내려받기 전에 원본 사이트의 약관을 확인하세요.",
          "웹사이트 하단 안내에 따르면 Reelsaw는 YouTube, TikTok, Meta와 제휴 관계가 없습니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Reelsaw와 대안",
        "content": [
          "긴 영상에서 클립을 만드는 다음 도구도 디렉터리에 있습니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Reelsaw",
            "이럴 때 선택": "로컬 모델을 쓸 수 있는 직접 호스팅 클립 도구",
            "가격": "셀프호스팅 무료, 호스팅 월 12달러부터"
          },
          {
            "도구": "[OpenShorts](/ko/power-local-llm/openshorts-review)",
            "이럴 때 선택": "호스팅 옵션과 셀프호스팅을 모두 원할 때",
            "가격": "셀프호스팅 무료, 호스팅 월 12달러부터"
          },
          {
            "도구": "[AutoClip](/ko/power-local-llm/autoclip-review)",
            "이럴 때 선택": "데스크톱 앱을 선호할 때",
            "가격": "무료, MIT"
          },
          {
            "도구": "[Short Video Factory](/ko/power-local-llm/short-video-factory-review)",
            "이럴 때 선택": "가진 소재로 영상을 만들고 싶을 때",
            "가격": "무료, AGPL-3.0"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Reelsaw는 무료인가요?",
            "a": "셀프호스팅은 AGPL-3.0으로 무료입니다. 요금 페이지에 따르면 호스팅 서비스에는 워터마크가 붙는 무료 요금제와 유료 요금제가 있습니다."
          },
          {
            "q": "Reelsaw에 API 키가 필요한가요?",
            "a": "웹사이트에 따르면 완전한 로컬 구성에서는 필요 없습니다. 클라우드 모델 제공업체는 각자의 키가 필요합니다."
          },
          {
            "q": "Reelsaw는 Windows에서 실행되나요?",
            "a": "네, README에 따르면 Docker Desktop과 PowerShell 설치 프로그램으로 실행됩니다. macOS와 Linux는 bash 설치 프로그램을 씁니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": [
          "Docker에 익숙하고 긴 녹화물에서 내 컴퓨터로 클립을 뽑고 싶으며, 작은 로컬 모델의 느리고 단순한 결과를 감수할 수 있는 사람에게 맞습니다.",
          "속도, 클립 품질, 개발사의 로컬 처리 설명은 여기서 테스트하지 않았습니다. 빠른 결과가 필요하면 문서는 클라우드 제공업체나 호스팅 서비스를 안내하는데, 이들은 영상 내용을 제3자에게 보냅니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[Reelsaw 웹사이트](https://reelsaw.com) — 제품 설명과 설치 방법.",
          "[GitHub 저장소](https://github.com/osbytes/reelsaw) — README, 라이선스, 릴리스.",
          "[모델 페이지](https://github.com/osbytes/reelsaw/blob/main/docs/MODELS.md) — 로컬 구성과 처리 시간.",
          "[설치 가이드](https://github.com/osbytes/reelsaw/blob/main/docs/INSTALL.md) — 설치 프로그램 동작.",
          "[설정 레퍼런스](https://github.com/osbytes/reelsaw/blob/main/docs/CONFIG.md) — 업데이트 확인.",
          "[라이선스 파일](https://github.com/osbytes/reelsaw/blob/main/LICENSING.md) — AGPL과 엔터프라이즈 폴더.",
          "[요금 페이지](https://reelsaw.com/pricing) — 호스팅 요금제.",
          "[개인정보 처리방침](https://reelsaw.com/privacy)과 [이용약관](https://reelsaw.com/terms) — 호스팅 서비스.",
          "[문제 해결 가이드](https://github.com/osbytes/reelsaw/blob/main/docs/TROUBLESHOOTING.md) — 다운로드와 쿠키."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[OpenShorts 리뷰](/ko/power-local-llm/openshorts-review) — 호스팅과 셀프호스팅을 모두 제공하는 클립 도구.",
          "[AutoClip 리뷰](/ko/power-local-llm/autoclip-review) — 오픈소스 데스크톱 클립 도구.",
          "[Ollama 리뷰](/ko/power-local-llm/ollama-review) — Reelsaw가 로컬 모델에 쓰는 실행 환경.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
