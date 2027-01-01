// Fish Speech Review: local text-to-speech and voice cloning
// Slug: fish-speech-review
// Facts read 2026-12-18 from the repository, licences, install guide, terms and plan page. Not hands-on tested, no network capture.
// Stale-project warning is OFF (last main-branch commit 2026-10-29, read 2027-01-01; recheck after 2027-01-29).

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/fish-speech-review-hero-en.webp",
    "title": "Fish Speech Review: Fish Audio Voice Cloning on Your GPU",
    "seoTitle": "Fish Speech Review: Fish Audio Voice Cloning on Your GPU",
    "intro": "Fish Speech is a text-to-speech project with voice cloning whose models you can run on your own GPU. This review covers the hardware it needs, what its licence allows, how it differs from the hosted Fish Audio service and what to use instead.",
    "metaDescription": "Fish Speech clones a voice from 10–30 seconds of audio on your own GPU, says Fish Audio. VRAM needs, setup steps, licence terms and alternatives.",
    "twitterDescription": "Fish Speech review: per Fish Audio, 10–30 seconds of reference audio is enough to clone a voice on your own GPU. Hardware, setup and licence terms.",
    "audience": "Developers and hobbyists with an NVIDIA GPU who want speech generation on their own hardware.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fish speech review",
    "targetKeywords": [
      "fish speech review",
      "fish speech local",
      "local voice cloning",
      "fish audio s2 pro vram",
      "fish speech license"
    ],
    "current_models_mentioned": [
      "Fish Audio Drama 3",
      "Fish Audio S2-Pro"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU 24 GB",
      "NVIDIA GPU 48 GB"
    ],
    "leadAnswerBlock": "**Fish Speech can clone a voice on your own GPU from 10–30 seconds of reference audio with its S2-Pro model, according to developer Fish Audio.** It is a text-to-speech project with downloadable models; the fish.audio website is a separate cloud service.",
    "quickAnswerTop": {
      "en": {
        "question": "Can you use Fish Speech at home and for business?",
        "answer": "Yes: according to the developer, 10–30 seconds of reference audio is enough for S2-Pro to reproduce a voice on your own GPU. At home you need a large card; for business, read the licence first, because the two current models have different terms.",
        "bullets": [
          "S2-Pro needs at least 24 GB of GPU memory, Drama 3 at least 48 GB.",
          "No desktop installer was found; setup is Python or Docker.",
          "Cloning someone’s voice needs their consent."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get Fish Speech",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-fish-speech"
      },
      {
        "label": "Models and Licences",
        "anchor": "models"
      },
      {
        "label": "How to Set Up Fish Speech",
        "anchor": "setup"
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
        "label": "Data and Limits",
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
            "text": "Fish Speech is a text-to-speech and voice-cloning project that can run on your own hardware."
          },
          {
            "type": "plain-terms",
            "text": "You give it text and a short voice sample, and your computer reads the text in a similar voice."
          }
        ],
        "items": [
          "Runs locally on Linux or WSL, with a web interface and an API server.",
          "The developer says 10–30 seconds of audio is enough to reproduce a timbre with S2-Pro.",
          "Licence terms differ between Drama 3 and S2-Pro.",
          "The fish.audio website is a separate, paid cloud service.",
          "The newest release, Drama 3, is marked as a pre-release."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review is based on the repository, licences and documentation."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get Fish Speech",
        "content": [
          "**You install Fish Speech from the command line or with Docker.**"
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[fish.audio](https://fish.audio)"
          },
          {
            "Item": "Source code",
            "Link": "[fish-speech on GitHub](https://github.com/fishaudio/fish-speech)"
          },
          {
            "Item": "Install guide",
            "Link": "[speech.fish.audio](https://speech.fish.audio/install/)"
          },
          {
            "Item": "Model weights",
            "Link": "[Fish Audio on Hugging Face](https://huggingface.co/fishaudio)"
          },
          {
            "Item": "Privacy policy (cloud service)",
            "Link": "[Fish Audio privacy policy](https://fish.audio/privacy)"
          }
        ],
        "note": "The install guide lists Linux and WSL. Weights are downloaded once from Hugging Face."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "Fish Speech"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "Fish Speech": "v3.0.0-beta (pre-release, 13 October 2026)"
          },
          {
            "Attribute": "Last updated",
            "Fish Speech": "29 October 2026"
          },
          {
            "Attribute": "Type",
            "Fish Speech": "Text-to-speech and voice cloning"
          },
          {
            "Attribute": "Platform",
            "Fish Speech": "Linux or WSL"
          },
          {
            "Attribute": "GPU memory",
            "Fish Speech": "24 GB (S2-Pro) or 48 GB (Drama 3)"
          },
          {
            "Attribute": "Price",
            "Fish Speech": "Free to self-host, with licence limits"
          },
          {
            "Attribute": "Company based in",
            "Fish Speech": "United States"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fish-speech",
        "title": "What Fish Speech Does",
        "content": [
          "**Fish Speech turns text into speech and can imitate a voice from a reference recording.** It supports several speakers in one text and control through natural-language instructions.",
          "The developer lists about a hundred languages for S2-Pro and about 80 languages and dialects for Drama 3.",
          "Drama 3 is the newer model and is published as a beta. The last release marked stable is the much older V1.5.1."
        ]
      },
      "details": {
        "id": "models",
        "title": "Models and Licences",
        "content": [
          "**Which model you pick decides both the hardware and what you may do with it.**"
        ],
        "columns": [
          "Point",
          "Drama 3",
          "S2-Pro"
        ],
        "rows": [
          {
            "Point": "GPU memory",
            "Drama 3": "48 GB or more",
            "S2-Pro": "24 GB or more"
          },
          {
            "Point": "Runs on",
            "Drama 3": "NVIDIA only",
            "S2-Pro": "NVIDIA, AMD ROCm or CPU"
          },
          {
            "Point": "Licence",
            "Drama 3": "Community License",
            "S2-Pro": "Research License"
          },
          {
            "Point": "Personal and research use",
            "Drama 3": "Free",
            "S2-Pro": "Free"
          },
          {
            "Point": "Commercial use",
            "Drama 3": "Under USD 500,000 revenue",
            "S2-Pro": "Needs a written licence"
          },
          {
            "Point": "Offering it as a service",
            "Drama 3": "Needs a written licence",
            "S2-Pro": "Needs a written licence"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up Fish Speech",
        "content": [
          "**The steps follow the developer's install guide for Linux or WSL with an NVIDIA GPU and S2-Pro.**"
        ],
        "numberedItems": [
          "Install the system packages: `apt install portaudio19-dev libsox-dev ffmpeg`.",
          "Clone the repository with `git clone https://github.com/fishaudio/fish-speech` and open the folder.",
          "Create an environment: `conda create -n fish-speech python=3.12`, then `conda activate fish-speech`.",
          "Install the GPU build: `pip install --extra-index-url https://download.pytorch.org/whl/cu129 -e \".[cu129]\"`.",
          "Install the Hugging Face CLI with `pip install -U \"huggingface_hub[cli]\"` and download the weights: `hf download fishaudio/s2-pro --local-dir checkpoints/s2-pro`.",
          "Start the API server on your own machine only: `python tools/api_server.py --listen 127.0.0.1:8080 --llama-checkpoint-path checkpoints/s2-pro --decoder-checkpoint-path checkpoints/s2-pro/codec.pth --decoder-config-name modded_dac_vq`."
        ],
        "note": "Source: [install guide](https://speech.fish.audio/install/) and [inference guide](https://speech.fish.audio/inference/). The developer's example listens on 0.0.0.0; 127.0.0.1 keeps the server on this computer. Docker images with a web interface are also documented."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Save a voice once.** Upload a short recording and its transcript to `/v1/references/add`, then call it by name with `--reference_id`.",
          "**Direct the delivery.** With S2-Pro, inline tags such as `[pause]`, `[excited]` or `[whisper]` change how a passage is read.",
          "**Dialogue.** Drama 3 takes speaker tags `<|speaker:0|>` to `<|speaker:15|>` for several voices in one text.",
          "**Build it into a script.** The API server answers on `/v1/tts` and can return WAV, PCM, MP3 or Opus."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Drama 3 on the wrong hardware.** It runs on NVIDIA GPUs only, not on CPU, Apple MPS or AMD ROCm.",
          "**Reference audio without a transcript.** Cloning needs the text of the recording as well.",
          "**Using `--compile` where it is not supported.** It does not work with Drama 3, and the guide lists it as unsupported on Windows and macOS.",
          "**Old GPU without bfloat16.** For S2-Pro, try the `--half` option.",
          "**An open server.** If other computers need access, set `--api-key` before listening on 0.0.0.0."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data and Limits",
        "content": [
          "**Self-hosting keeps generation on your machine; the fish.audio website does not.**"
        ],
        "items": [
          "Text and audio used on fish.audio are processed by the company’s cloud service under its own terms. Its paid Plus plan was listed at $11 a month on 18 December 2026.",
          "We found no statement from the developer that the self-hosted software works fully offline.",
          "Both licences require you to follow the law when using outputs. Do not clone a real person’s voice without their consent.",
          "Distributing the software or a product built on it carries attribution duties, including “Built with Fish Audio”.",
          "The licence names 39 AI, INC., while the website terms name Hanabi AI Inc., registered in Delaware."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fish Speech vs. Alternatives",
        "content": [
          "All four can generate speech on your own hardware."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "Fish Speech",
            "Pick it when": "You have a large GPU and want cloning",
            "Price": "Free, licence limits"
          },
          {
            "Tool": "[XTTS v2](/power-local-llm/xtts-v2-review)",
            "Pick it when": "You want a smaller cloning model",
            "Price": "Free, licence limits"
          },
          {
            "Tool": "[Voicebox](/power-local-llm/voicebox-review)",
            "Pick it when": "You want a desktop app for voice work",
            "Price": "Free"
          },
          {
            "Tool": "[Piper](/power-local-llm/piper-tts-review)",
            "Pick it when": "You need fast speech on small hardware",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is Fish Speech open source?",
            "a": "The code and weights are public, but the licences restrict commercial use, so it is not open source in the usual sense."
          },
          {
            "q": "Does it run on a Mac?",
            "a": "The install guide lists Linux and WSL. A CPU mode exists for S2-Pro, but macOS is not listed as a supported system."
          },
          {
            "q": "Is there a Windows installer?",
            "a": "No desktop installer was found. On Windows the documented route is WSL."
          },
          {
            "q": "Is fish.audio the same thing?",
            "a": "It is the company’s hosted service, billed by plan and credits, separate from running the models yourself."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Fish Speech is an option for people who already own a large NVIDIA card and want voice generation under their own control.",
          "The reservations: heavy hardware needs, a command-line setup, a beta newest model and licence terms that a business has to read before use."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/fishaudio/fish-speech) — features and models.",
          "[LICENSE](https://github.com/fishaudio/fish-speech/blob/main/LICENSE) — terms for code and Drama 3.",
          "[S2-Pro licence](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md) — terms for the S2-Pro weights.",
          "[speech.fish.audio](https://speech.fish.audio/install/) — installation and GPU memory.",
          "[Releases](https://github.com/fishaudio/fish-speech/releases) — versions.",
          "[Terms](https://fish.audio/terms) — company and governing law.",
          "[Plans](https://fish.audio/plan/) — hosted pricing."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Best Local TTS on NVIDIA GPUs](/power-local-llm/best-local-tts-nvidia-gpu) — which speech model fits your card.",
          "[Local Voice and Audio Apps Compared](/power-local-llm/local-llm-voice-audio-compared) — features side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://github.com/fishaudio/fish-speech",
    "nugget": {
      "angle": "Voice cloning on your own GPU from a very short recording",
      "fact": "The developer's README says 10–30 seconds of reference audio is enough to reproduce a timbre (S2-Pro).",
      "sourceUrl": "https://github.com/fishaudio/fish-speech",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/fish-speech-review-hero-de.webp",
    "title": "Fish Speech Review: Fish-Audio-Stimmklon auf eigener GPU",
    "seoTitle": "Fish Speech Review: Fish-Audio-Stimmklon auf eigener GPU",
    "intro": "Fish Speech ist ein Text-to-Speech-Projekt mit Voice Cloning, dessen Modelle auf Ihrer eigenen GPU laufen können. Diese Rezension behandelt Hardwarebedarf, Lizenzgrenzen, den Unterschied zum gehosteten Dienst Fish Audio und Alternativen.",
    "metaDescription": "Fish Speech klont laut Fish Audio eine Stimme aus 10–30 Sekunden Audio auf Ihrer eigenen GPU. VRAM-Bedarf, Einrichtung, Lizenz und Alternativen.",
    "twitterDescription": "Fish Speech Review: Laut Fish Audio reichen 10–30 Sekunden Audio, um eine Stimme auf der eigenen GPU zu klonen. Hardware, Einrichtung und Lizenz.",
    "audience": "Entwickler und Hobbyanwender mit NVIDIA-GPU, die Sprache auf eigener Hardware erzeugen möchten.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fish speech review",
    "targetKeywords": [
      "fish speech test",
      "fish speech lokal",
      "lokales voice cloning",
      "fish audio s2 pro vram",
      "fish speech lizenz"
    ],
    "current_models_mentioned": [
      "Fish Audio Drama 3",
      "Fish Audio S2-Pro"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU 24 GB",
      "NVIDIA GPU 48 GB"
    ],
    "leadAnswerBlock": "**Fish Speech klont laut Entwickler Fish Audio eine Stimme auf Ihrer eigenen GPU mit dem Modell S2-Pro aus 10–30 Sekunden Referenzaudio.** Es ist ein Text-to-Speech-Projekt mit herunterladbaren Modellen; die Website fish.audio ist ein separater Cloud-Dienst.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann man Fish Speech privat und geschäftlich nutzen?",
        "answer": "Ja: Laut Entwickler reichen S2-Pro 10–30 Sekunden Referenzaudio, um eine Stimme auf Ihrer eigenen GPU nachzubilden. Privat brauchen Sie eine große Karte; für Unternehmen gilt: erst die Lizenz lesen, denn die beiden aktuellen Modelle haben verschiedene Bedingungen.",
        "bullets": [
          "S2-Pro braucht mindestens 24 GB GPU-Speicher, Drama 3 mindestens 48 GB.",
          "Ein Desktop-Installer war nicht zu finden; die Einrichtung läuft über Python oder Docker.",
          "Für das Klonen einer Stimme braucht es die Einwilligung der Person."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Fish Speech holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-fish-speech"
      },
      {
        "label": "Modelle und Lizenzen",
        "anchor": "models"
      },
      {
        "label": "Fish Speech einrichten",
        "anchor": "setup"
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
        "label": "Daten und Grenzen",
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
            "text": "Fish Speech ist ein Projekt für Text-to-Speech und Voice Cloning, das auf eigener Hardware laufen kann."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben Text und eine kurze Stimmprobe ein, und Ihr Rechner liest den Text in ähnlicher Stimme vor."
          }
        ],
        "items": [
          "Läuft lokal unter Linux oder WSL, mit Weboberfläche und API-Server.",
          "Laut Entwickler reichen bei S2-Pro 10–30 Sekunden Audio, um eine Klangfarbe nachzubilden.",
          "Drama 3 und S2-Pro haben unterschiedliche Lizenzbedingungen.",
          "Die Website fish.audio ist ein separater, kostenpflichtiger Cloud-Dienst.",
          "Die neueste Version, Drama 3, ist als Vorabversion gekennzeichnet."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst getestet: Diese Rezension stützt sich auf Repository, Lizenzen und Dokumentation."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Fish Speech herunterladen",
        "content": [
          "**Fish Speech installieren Sie über die Kommandozeile oder mit Docker.**"
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[fish.audio](https://fish.audio)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[fish-speech auf GitHub](https://github.com/fishaudio/fish-speech)"
          },
          {
            "Angebot": "Installationsanleitung",
            "Link": "[speech.fish.audio](https://speech.fish.audio/install/)"
          },
          {
            "Angebot": "Modellgewichte",
            "Link": "[Fish Audio auf Hugging Face](https://huggingface.co/fishaudio)"
          },
          {
            "Angebot": "Datenschutzerklärung (Cloud-Dienst)",
            "Link": "[Datenschutzerklärung von Fish Audio](https://fish.audio/privacy)"
          }
        ],
        "note": "Die Anleitung nennt Linux und WSL. Die Gewichte werden einmalig von Hugging Face geladen."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "Fish Speech"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "Fish Speech": "v3.0.0-beta (Vorabversion, 13. Oktober 2026)"
          },
          {
            "Merkmal": "Letztes Update",
            "Fish Speech": "29. Oktober 2026"
          },
          {
            "Merkmal": "Art",
            "Fish Speech": "Text-to-Speech und Voice Cloning"
          },
          {
            "Merkmal": "Plattform",
            "Fish Speech": "Linux oder WSL"
          },
          {
            "Merkmal": "GPU-Speicher",
            "Fish Speech": "24 GB (S2-Pro) oder 48 GB (Drama 3)"
          },
          {
            "Merkmal": "Preis",
            "Fish Speech": "Selbst hosten kostenlos, mit Lizenzgrenzen"
          },
          {
            "Merkmal": "Firmensitz",
            "Fish Speech": "USA"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fish-speech",
        "title": "Was Fish Speech macht",
        "content": [
          "**Fish Speech wandelt Text in Sprache um und kann eine Stimme anhand einer Referenzaufnahme nachahmen.** Es unterstützt mehrere Sprecher in einem Text und Steuerung über Anweisungen in natürlicher Sprache.",
          "Der Entwickler nennt für S2-Pro rund hundert Sprachen und für Drama 3 rund 80 Sprachen und Dialekte.",
          "Drama 3 ist das neuere Modell und als Beta veröffentlicht. Die letzte als stabil markierte Version ist die deutlich ältere V1.5.1."
        ]
      },
      "details": {
        "id": "models",
        "title": "Modelle und Lizenzen",
        "content": [
          "**Die Modellwahl entscheidet über Hardware und erlaubte Nutzung.**"
        ],
        "columns": [
          "Punkt",
          "Drama 3",
          "S2-Pro"
        ],
        "rows": [
          {
            "Punkt": "GPU-Speicher",
            "Drama 3": "ab 48 GB",
            "S2-Pro": "ab 24 GB"
          },
          {
            "Punkt": "Läuft auf",
            "Drama 3": "nur NVIDIA",
            "S2-Pro": "NVIDIA, AMD ROCm oder CPU"
          },
          {
            "Punkt": "Lizenz",
            "Drama 3": "Community License",
            "S2-Pro": "Research License"
          },
          {
            "Punkt": "Privat und Forschung",
            "Drama 3": "Kostenlos",
            "S2-Pro": "Kostenlos"
          },
          {
            "Punkt": "Kommerzielle Nutzung",
            "Drama 3": "Bei Umsatz unter 500.000 USD",
            "S2-Pro": "Schriftliche Lizenz nötig"
          },
          {
            "Punkt": "Als Dienst anbieten",
            "Drama 3": "Schriftliche Lizenz nötig",
            "S2-Pro": "Schriftliche Lizenz nötig"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Fish Speech einrichten",
        "content": [
          "**Die Schritte folgen der Installationsanleitung des Entwicklers für Linux oder WSL mit NVIDIA-GPU und S2-Pro.**"
        ],
        "numberedItems": [
          "Systempakete installieren: `apt install portaudio19-dev libsox-dev ffmpeg`.",
          "Das Repository mit `git clone https://github.com/fishaudio/fish-speech` klonen und den Ordner öffnen.",
          "Umgebung anlegen: `conda create -n fish-speech python=3.12`, dann `conda activate fish-speech`.",
          "GPU-Variante installieren: `pip install --extra-index-url https://download.pytorch.org/whl/cu129 -e \".[cu129]\"`.",
          "Die Hugging-Face-CLI mit `pip install -U \"huggingface_hub[cli]\"` installieren und die Gewichte laden: `hf download fishaudio/s2-pro --local-dir checkpoints/s2-pro`.",
          "Den API-Server nur auf dem eigenen Rechner starten: `python tools/api_server.py --listen 127.0.0.1:8080 --llama-checkpoint-path checkpoints/s2-pro --decoder-checkpoint-path checkpoints/s2-pro/codec.pth --decoder-config-name modded_dac_vq`."
        ],
        "note": "Quelle: [Installationsanleitung](https://speech.fish.audio/install/) und [Inferenz-Anleitung](https://speech.fish.audio/inference/). Das Beispiel des Entwicklers lauscht auf 0.0.0.0; 127.0.0.1 hält den Server auf diesem Rechner. Docker-Images mit Weboberfläche sind ebenfalls dokumentiert."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Stimme einmal speichern.** Eine kurze Aufnahme samt Transkript an `/v1/references/add` senden und dann mit `--reference_id` aufrufen.",
          "**Vortrag steuern.** Bei S2-Pro ändern Tags wie `[pause]`, `[excited]` oder `[whisper]` im Text die Sprechweise.",
          "**Dialoge.** Drama 3 nimmt die Sprecher-Tags `<|speaker:0|>` bis `<|speaker:15|>` für mehrere Stimmen in einem Text.",
          "**In Skripte einbauen.** Der API-Server antwortet auf `/v1/tts` und liefert WAV, PCM, MP3 oder Opus."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Drama 3 auf falscher Hardware.** Es läuft nur auf NVIDIA-GPUs, nicht auf CPU, Apple MPS oder AMD ROCm.",
          "**Referenzaudio ohne Transkript.** Zum Klonen wird auch der Text der Aufnahme gebraucht.",
          "**`--compile`, wo es nicht unterstützt wird.** Mit Drama 3 geht es nicht, und unter Windows und macOS nennt die Anleitung es als nicht unterstützt.",
          "**Ältere GPU ohne bfloat16.** Bei S2-Pro die Option `--half` probieren.",
          "**Offener Server.** Brauchen andere Rechner Zugriff, vor dem Lauschen auf 0.0.0.0 `--api-key` setzen."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Daten und Grenzen",
        "content": [
          "**Beim Selbsthosting entsteht die Sprache auf Ihrem Rechner, auf der Website fish.audio nicht.**"
        ],
        "items": [
          "Texte und Audio auf fish.audio verarbeitet der Cloud-Dienst des Unternehmens nach eigenen Bedingungen. Der Plus-Tarif stand am 18. Dezember 2026 mit 11 USD pro Monat auf der Seite.",
          "Eine Angabe des Entwicklers, dass die selbst gehostete Software vollständig offline arbeitet, fanden wir nicht.",
          "Beide Lizenzen verlangen die Einhaltung des Rechts bei der Nutzung der Ergebnisse. Klonen Sie keine Stimme einer echten Person ohne deren Einwilligung.",
          "Wer die Software oder ein darauf aufbauendes Produkt weitergibt, hat Namensnennungspflichten, darunter „Built with Fish Audio“.",
          "Die Lizenz nennt 39 AI, INC., die Nutzungsbedingungen der Website Hanabi AI Inc. mit Registrierung in Delaware."
        ],
        "note": "Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fish Speech im Vergleich mit Alternativen",
        "content": [
          "Alle vier erzeugen Sprache auf eigener Hardware."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "Fish Speech",
            "Sinnvoll, wenn": "Sie eine große GPU haben und klonen wollen",
            "Preis": "Kostenlos, Lizenzgrenzen"
          },
          {
            "Werkzeug": "[XTTS v2](/de/power-local-llm/xtts-v2-review)",
            "Sinnvoll, wenn": "Sie ein kleineres Klonmodell wollen",
            "Preis": "Kostenlos, Lizenzgrenzen"
          },
          {
            "Werkzeug": "[Voicebox](/de/power-local-llm/voicebox-review)",
            "Sinnvoll, wenn": "Sie eine Desktop-App für Stimmen wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Piper](/de/power-local-llm/piper-tts-review)",
            "Sinnvoll, wenn": "Sie schnelle Sprache auf kleiner Hardware brauchen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist Fish Speech Open Source?",
            "a": "Code und Gewichte sind öffentlich, die Lizenzen beschränken aber die kommerzielle Nutzung, also kein Open Source im üblichen Sinn."
          },
          {
            "q": "Läuft es auf dem Mac?",
            "a": "Die Anleitung nennt Linux und WSL. Für S2-Pro gibt es einen CPU-Modus, macOS ist aber nicht als unterstütztes System aufgeführt."
          },
          {
            "q": "Gibt es einen Windows-Installer?",
            "a": "Ein Desktop-Installer war nicht zu finden. Unter Windows ist WSL der dokumentierte Weg."
          },
          {
            "q": "Ist fish.audio dasselbe?",
            "a": "Das ist der gehostete Dienst des Unternehmens mit Tarifen und Guthaben, getrennt vom eigenen Betrieb der Modelle."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "Fish Speech ist eine Möglichkeit für alle, die bereits eine große NVIDIA-Karte besitzen und Sprachausgabe selbst kontrollieren wollen.",
          "Die Vorbehalte: hoher Hardwarebedarf, Einrichtung per Kommandozeile, das neueste Modell ist eine Beta, und Unternehmen müssen vorab die Lizenz prüfen."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub README](https://github.com/fishaudio/fish-speech) — Funktionen und Modelle.",
          "[LICENSE](https://github.com/fishaudio/fish-speech/blob/main/LICENSE) — Bedingungen für Code und Drama 3.",
          "[S2-Pro licence](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md) — Bedingungen für die S2-Pro-Gewichte.",
          "[speech.fish.audio](https://speech.fish.audio/install/) — Installation und GPU-Speicher.",
          "[Releases](https://github.com/fishaudio/fish-speech/releases) — Versionen.",
          "[Terms](https://fish.audio/terms) — Firma und anwendbares Recht.",
          "[Plans](https://fish.audio/plan/) — Preise des Dienstes."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokales TTS auf NVIDIA-GPUs](/de/power-local-llm/best-local-tts-nvidia-gpu) — welches Sprachmodell zu Ihrer Karte passt.",
          "[Lokale Sprach- und Audio-Apps im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Funktionen nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/fish-speech-review-hero-es.webp",
    "title": "Fish Speech: clonación de voz y texto a voz en local",
    "seoTitle": "Fish Speech: texto a voz y clonación de voz en local",
    "intro": "Fish Speech es un proyecto de texto a voz con clonación cuyos modelos puedes ejecutar en tu propia GPU. Aquí ves el hardware que pide, qué permite su licencia, en qué se diferencia del servicio alojado Fish Audio y qué alternativas hay.",
    "metaDescription": "Fish Speech clona una voz con 10–30 segundos de audio en tu propia GPU, según Fish Audio. VRAM necesaria, instalación, licencia y alternativas.",
    "twitterDescription": "Fish Speech: según Fish Audio, bastan 10–30 segundos de audio para clonar una voz en tu propia GPU. Hardware, instalación y condiciones de licencia.",
    "audience": "Desarrolladores y aficionados con GPU NVIDIA que quieren generar voz en su propio hardware.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fish speech review",
    "targetKeywords": [
      "fish speech análisis",
      "fish speech local",
      "clonar voz en local",
      "fish audio s2 pro vram",
      "licencia fish speech"
    ],
    "current_models_mentioned": [
      "Fish Audio Drama 3",
      "Fish Audio S2-Pro"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU 24 GB",
      "NVIDIA GPU 48 GB"
    ],
    "leadAnswerBlock": "**Fish Speech puede clonar una voz en tu propia GPU con 10–30 segundos de audio de referencia con su modelo S2-Pro, según su desarrollador, Fish Audio.** Es un proyecto de texto a voz con modelos descargables; la web fish.audio es un servicio en la nube aparte.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Se puede usar Fish Speech en casa y en una empresa?",
        "answer": "Sí: según el desarrollador, con S2-Pro bastan 10–30 segundos de audio de referencia para reproducir una voz en tu propia GPU. En casa necesitas una tarjeta grande; para una empresa, lee antes la licencia, porque los dos modelos actuales tienen condiciones distintas.",
        "bullets": [
          "S2-Pro pide al menos 24 GB de memoria de GPU y Drama 3 al menos 48 GB.",
          "No se encontró instalador de escritorio; se instala con Python o Docker.",
          "Clonar la voz de alguien requiere su consentimiento."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descargar Fish Speech",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-fish-speech"
      },
      {
        "label": "Modelos y licencias",
        "anchor": "models"
      },
      {
        "label": "Cómo instalar Fish Speech",
        "anchor": "setup"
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
        "label": "Datos y límites",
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
            "text": "Fish Speech es un proyecto de texto a voz y clonación que puede ejecutarse en tu propio hardware."
          },
          {
            "type": "plain-terms",
            "text": "Le das un texto y una muestra corta de voz, y tu equipo lee el texto con una voz parecida."
          }
        ],
        "items": [
          "Se ejecuta en local en Linux o WSL, con interfaz web y servidor API.",
          "El desarrollador dice que con S2-Pro bastan 10–30 segundos de audio para reproducir un timbre.",
          "Drama 3 y S2-Pro tienen licencias distintas.",
          "La web fish.audio es un servicio en la nube aparte y de pago.",
          "La versión más nueva, Drama 3, figura como versión preliminar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sin pruebas propias: esta reseña se basa en el repositorio, las licencias y la documentación."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar Fish Speech",
        "content": [
          "**Fish Speech se instala desde la línea de comandos o con Docker.**"
        ],
        "columns": [
          "Recurso",
          "Enlace"
        ],
        "rows": [
          {
            "Recurso": "Sitio web",
            "Enlace": "[fish.audio](https://fish.audio)"
          },
          {
            "Recurso": "Código fuente",
            "Enlace": "[fish-speech en GitHub](https://github.com/fishaudio/fish-speech)"
          },
          {
            "Recurso": "Guía de instalación",
            "Enlace": "[speech.fish.audio](https://speech.fish.audio/install/)"
          },
          {
            "Recurso": "Pesos de los modelos",
            "Enlace": "[Fish Audio en Hugging Face](https://huggingface.co/fishaudio)"
          },
          {
            "Recurso": "Política de privacidad (nube)",
            "Enlace": "[Política de privacidad de Fish Audio](https://fish.audio/privacy)"
          }
        ],
        "note": "La guía indica Linux y WSL. Los pesos se descargan una vez desde Hugging Face."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "Fish Speech"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "Fish Speech": "v3.0.0-beta (preliminar, 13 de octubre de 2026)"
          },
          {
            "Atributo": "Última actualización",
            "Fish Speech": "29 de octubre de 2026"
          },
          {
            "Atributo": "Tipo",
            "Fish Speech": "Texto a voz y clonación"
          },
          {
            "Atributo": "Plataforma",
            "Fish Speech": "Linux o WSL"
          },
          {
            "Atributo": "Memoria de GPU",
            "Fish Speech": "24 GB (S2-Pro) o 48 GB (Drama 3)"
          },
          {
            "Atributo": "Precio",
            "Fish Speech": "Alojarlo es gratis, con límites de licencia"
          },
          {
            "Atributo": "Sede de la empresa",
            "Fish Speech": "Estados Unidos"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fish-speech",
        "title": "Qué hace Fish Speech",
        "content": [
          "**Fish Speech convierte texto en voz y puede imitar una voz a partir de una grabación de referencia.** Admite varios hablantes en un texto y control mediante instrucciones en lenguaje natural.",
          "El desarrollador indica unos cien idiomas para S2-Pro y unos 80 idiomas y dialectos para Drama 3.",
          "Drama 3 es el modelo más nuevo y se publica como beta. La última versión marcada como estable es la V1.5.1, mucho más antigua."
        ]
      },
      "details": {
        "id": "models",
        "title": "Modelos y licencias",
        "content": [
          "**El modelo que elijas decide el hardware y lo que puedes hacer con él.**"
        ],
        "columns": [
          "Aspecto",
          "Drama 3",
          "S2-Pro"
        ],
        "rows": [
          {
            "Aspecto": "Memoria de GPU",
            "Drama 3": "48 GB o más",
            "S2-Pro": "24 GB o más"
          },
          {
            "Aspecto": "Funciona en",
            "Drama 3": "Solo NVIDIA",
            "S2-Pro": "NVIDIA, AMD ROCm o CPU"
          },
          {
            "Aspecto": "Licencia",
            "Drama 3": "Community License",
            "S2-Pro": "Research License"
          },
          {
            "Aspecto": "Uso personal e investigación",
            "Drama 3": "Gratis",
            "S2-Pro": "Gratis"
          },
          {
            "Aspecto": "Uso comercial",
            "Drama 3": "Ingresos bajo 500.000 USD",
            "S2-Pro": "Requiere licencia escrita"
          },
          {
            "Aspecto": "Ofrecerlo como servicio",
            "Drama 3": "Requiere licencia escrita",
            "S2-Pro": "Requiere licencia escrita"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar Fish Speech",
        "content": [
          "**Los pasos siguen la guía de instalación del desarrollador para Linux o WSL con GPU NVIDIA y S2-Pro.**"
        ],
        "numberedItems": [
          "Instala los paquetes del sistema: `apt install portaudio19-dev libsox-dev ffmpeg`.",
          "Clona el repositorio con `git clone https://github.com/fishaudio/fish-speech` y abre la carpeta.",
          "Crea un entorno: `conda create -n fish-speech python=3.12` y después `conda activate fish-speech`.",
          "Instala la versión para GPU: `pip install --extra-index-url https://download.pytorch.org/whl/cu129 -e \".[cu129]\"`.",
          "Instala la CLI de Hugging Face con `pip install -U \"huggingface_hub[cli]\"` y descarga los pesos: `hf download fishaudio/s2-pro --local-dir checkpoints/s2-pro`.",
          "Inicia el servidor API solo en tu equipo: `python tools/api_server.py --listen 127.0.0.1:8080 --llama-checkpoint-path checkpoints/s2-pro --decoder-checkpoint-path checkpoints/s2-pro/codec.pth --decoder-config-name modded_dac_vq`."
        ],
        "note": "Fuente: [guía de instalación](https://speech.fish.audio/install/) y [guía de inferencia](https://speech.fish.audio/inference/). El ejemplo del desarrollador escucha en 0.0.0.0; con 127.0.0.1 el servidor queda en este equipo. También hay imágenes Docker documentadas con interfaz web."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Guarda una voz una vez.** Envía una grabación corta y su transcripción a `/v1/references/add` y llámala con `--reference_id`.",
          "**Dirige la interpretación.** Con S2-Pro, etiquetas como `[pause]`, `[excited]` o `[whisper]` cambian la lectura de un pasaje.",
          "**Diálogos.** Drama 3 admite etiquetas de hablante de `<|speaker:0|>` a `<|speaker:15|>` para varias voces en un texto.",
          "**Intégralo en un script.** El servidor API responde en `/v1/tts` y devuelve WAV, PCM, MP3 u Opus."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Drama 3 en hardware equivocado.** Solo funciona en GPU NVIDIA, no en CPU, Apple MPS ni AMD ROCm.",
          "**Audio de referencia sin transcripción.** Para clonar también hace falta el texto de la grabación.",
          "**Usar `--compile` donde no se admite.** No funciona con Drama 3 y la guía lo indica como no compatible con Windows y macOS.",
          "**GPU antigua sin bfloat16.** Con S2-Pro, prueba la opción `--half`.",
          "**Servidor abierto.** Si otros equipos necesitan acceso, define `--api-key` antes de escuchar en 0.0.0.0."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datos y límites",
        "content": [
          "**Si lo alojas tú, la voz se genera en tu equipo; en fish.audio no.**"
        ],
        "items": [
          "El texto y el audio usados en fish.audio los procesa el servicio en la nube de la empresa según sus condiciones. El plan Plus figuraba a 11 USD al mes el 18 de diciembre de 2026.",
          "El desarrollador no afirma que el software autoalojado funcione totalmente sin conexión.",
          "Ambas licencias exigen cumplir la ley al usar los resultados. No clones la voz de una persona real sin su consentimiento.",
          "Distribuir el software o un producto basado en él conlleva obligaciones de atribución, como «Built with Fish Audio».",
          "La licencia nombra a 39 AI, INC. y las condiciones de la web a Hanabi AI Inc., registrada en Delaware."
        ],
        "note": "Los precios en tu país pueden variar según impuestos locales."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fish Speech frente a las alternativas",
        "content": [
          "Las cuatro generan voz en tu propio hardware."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "Fish Speech",
            "Elígela si": "Tienes una GPU grande y quieres clonar",
            "Precio": "Gratis, con límites"
          },
          {
            "Herramienta": "[XTTS v2](/es/power-local-llm/xtts-v2-review)",
            "Elígela si": "Quieres un modelo de clonación más pequeño",
            "Precio": "Gratis, con límites"
          },
          {
            "Herramienta": "[Voicebox](/es/power-local-llm/voicebox-review)",
            "Elígela si": "Quieres una app de escritorio para voces",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Piper](/es/power-local-llm/piper-tts-review)",
            "Elígela si": "Necesitas voz rápida en equipos modestos",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Fish Speech es de código abierto?",
            "a": "El código y los pesos son públicos, pero las licencias limitan el uso comercial, así que no lo es en el sentido habitual."
          },
          {
            "q": "¿Funciona en Mac?",
            "a": "La guía indica Linux y WSL. S2-Pro tiene modo CPU, pero macOS no figura como sistema compatible."
          },
          {
            "q": "¿Hay instalador para Windows?",
            "a": "No se encontró instalador de escritorio. En Windows la vía documentada es WSL."
          },
          {
            "q": "¿fish.audio es lo mismo?",
            "a": "Es el servicio alojado de la empresa, con planes y créditos, distinto de ejecutar tú los modelos."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "Fish Speech es una opción para quien ya tiene una tarjeta NVIDIA grande y quiere controlar la generación de voz.",
          "Las reservas: hardware exigente, instalación por línea de comandos, el modelo más nuevo es una beta y las empresas deben leer la licencia antes."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[GitHub README](https://github.com/fishaudio/fish-speech) — funciones y modelos.",
          "[LICENSE](https://github.com/fishaudio/fish-speech/blob/main/LICENSE) — condiciones del código y Drama 3.",
          "[S2-Pro licence](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md) — condiciones de los pesos de S2-Pro.",
          "[speech.fish.audio](https://speech.fish.audio/install/) — instalación y memoria de GPU.",
          "[Releases](https://github.com/fishaudio/fish-speech/releases) — versiones.",
          "[Terms](https://fish.audio/terms) — empresa y ley aplicable.",
          "[Plans](https://fish.audio/plan/) — precios del servicio."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[TTS local en GPU NVIDIA](/es/power-local-llm/best-local-tts-nvidia-gpu) — qué modelo de voz encaja con tu tarjeta.",
          "[Apps locales de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — funciones lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/fish-speech-review-hero-fr.webp",
    "title": "Fish Speech Review : clonage vocal Fish Audio sur GPU",
    "seoTitle": "Fish Speech Review : clonage vocal Fish Audio sur GPU",
    "intro": "Fish Speech est un projet de synthèse vocale avec clonage dont les modèles peuvent tourner sur votre propre GPU. Voici le matériel requis, ce que permet la licence, la différence avec le service hébergé Fish Audio et les alternatives.",
    "metaDescription": "Selon Fish Audio, Fish Speech clone une voix à partir de 10 à 30 s d’audio sur votre GPU. VRAM requise, installation, licence et alternatives.",
    "twitterDescription": "Fish Speech Review : selon Fish Audio, 10 à 30 secondes d’audio suffisent pour cloner une voix sur votre GPU. Matériel, installation et licence.",
    "audience": "Développeurs et amateurs disposant d’un GPU NVIDIA qui veulent générer de la parole sur leur matériel.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fish speech review",
    "targetKeywords": [
      "fish speech avis",
      "fish speech local",
      "clonage vocal local",
      "fish audio s2 pro vram",
      "licence fish speech"
    ],
    "current_models_mentioned": [
      "Fish Audio Drama 3",
      "Fish Audio S2-Pro"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU 24 GB",
      "NVIDIA GPU 48 GB"
    ],
    "leadAnswerBlock": "**Fish Speech peut cloner une voix sur votre propre GPU à partir de 10 à 30 secondes d’audio de référence avec son modèle S2-Pro, selon son développeur Fish Audio.** C’est un projet de synthèse vocale aux modèles téléchargeables ; le site fish.audio est un service cloud distinct.",
    "quickAnswerTop": {
      "fr": {
        "question": "Peut-on utiliser Fish Speech chez soi et en entreprise ?",
        "answer": "Oui : selon le développeur, 10 à 30 secondes d’audio de référence suffisent à S2-Pro pour reproduire une voix sur votre GPU. Chez vous, il faut une grosse carte ; pour une entreprise, lisez d’abord la licence, car les deux modèles actuels ont des conditions différentes.",
        "bullets": [
          "S2-Pro demande au moins 24 Go de mémoire GPU, Drama 3 au moins 48 Go.",
          "Aucun installateur de bureau trouvé ; installation par Python ou Docker.",
          "Cloner la voix de quelqu’un exige son consentement."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir Fish Speech",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctionnement",
        "anchor": "what-is-fish-speech"
      },
      {
        "label": "Modèles et licences",
        "anchor": "models"
      },
      {
        "label": "Comment installer Fish Speech",
        "anchor": "setup"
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
        "label": "Données et limites",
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
            "text": "Fish Speech est un projet de synthèse et de clonage vocal qui peut tourner sur votre matériel."
          },
          {
            "type": "plain-terms",
            "text": "Vous fournissez un texte et un court échantillon de voix, et votre ordinateur lit le texte avec une voix proche."
          }
        ],
        "items": [
          "Tourne en local sous Linux ou WSL, avec interface web et serveur API.",
          "Selon le développeur, 10 à 30 secondes d’audio suffisent à S2-Pro pour reproduire un timbre.",
          "Drama 3 et S2-Pro ont des licences différentes.",
          "Le site fish.audio est un service cloud distinct et payant.",
          "La version la plus récente, Drama 3, est une préversion."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non testé par nos soins : cet article s’appuie sur le dépôt, les licences et la documentation."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir Fish Speech",
        "content": [
          "**Fish Speech s’installe en ligne de commande ou avec Docker.**"
        ],
        "columns": [
          "Ressource",
          "Lien"
        ],
        "rows": [
          {
            "Ressource": "Site web",
            "Lien": "[fish.audio](https://fish.audio)"
          },
          {
            "Ressource": "Code source",
            "Lien": "[fish-speech sur GitHub](https://github.com/fishaudio/fish-speech)"
          },
          {
            "Ressource": "Guide d’installation",
            "Lien": "[speech.fish.audio](https://speech.fish.audio/install/)"
          },
          {
            "Ressource": "Poids des modèles",
            "Lien": "[Fish Audio sur Hugging Face](https://huggingface.co/fishaudio)"
          },
          {
            "Ressource": "Politique de confidentialité (cloud)",
            "Lien": "[Politique de confidentialité de Fish Audio](https://fish.audio/privacy)"
          }
        ],
        "note": "Le guide indique Linux et WSL. Les poids sont téléchargés une fois depuis Hugging Face."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "Fish Speech"
        ],
        "rows": [
          {
            "Critère": "Version",
            "Fish Speech": "v3.0.0-beta (préversion, 13 octobre 2026)"
          },
          {
            "Critère": "Dernière mise à jour",
            "Fish Speech": "29 octobre 2026"
          },
          {
            "Critère": "Type",
            "Fish Speech": "Synthèse et clonage vocal"
          },
          {
            "Critère": "Plateforme",
            "Fish Speech": "Linux ou WSL"
          },
          {
            "Critère": "Mémoire GPU",
            "Fish Speech": "24 Go (S2-Pro) ou 48 Go (Drama 3)"
          },
          {
            "Critère": "Prix",
            "Fish Speech": "Auto-hébergement gratuit, licence limitée"
          },
          {
            "Critère": "Siège de l’entreprise",
            "Fish Speech": "États-Unis"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fish-speech",
        "title": "Ce que fait Fish Speech",
        "content": [
          "**Fish Speech transforme du texte en parole et peut imiter une voix à partir d’un enregistrement de référence.** Il gère plusieurs locuteurs dans un texte et un pilotage par instructions en langage naturel.",
          "Le développeur annonce une centaine de langues pour S2-Pro et environ 80 langues et dialectes pour Drama 3.",
          "Drama 3 est le modèle le plus récent, publié en bêta. La dernière version marquée stable est la V1.5.1, bien plus ancienne."
        ]
      },
      "details": {
        "id": "models",
        "title": "Modèles et licences",
        "content": [
          "**Le modèle choisi détermine le matériel et les usages autorisés.**"
        ],
        "columns": [
          "Point",
          "Drama 3",
          "S2-Pro"
        ],
        "rows": [
          {
            "Point": "Mémoire GPU",
            "Drama 3": "48 Go ou plus",
            "S2-Pro": "24 Go ou plus"
          },
          {
            "Point": "Fonctionne sur",
            "Drama 3": "NVIDIA uniquement",
            "S2-Pro": "NVIDIA, AMD ROCm ou CPU"
          },
          {
            "Point": "Licence",
            "Drama 3": "Community License",
            "S2-Pro": "Research License"
          },
          {
            "Point": "Usage personnel et recherche",
            "Drama 3": "Gratuit",
            "S2-Pro": "Gratuit"
          },
          {
            "Point": "Usage commercial",
            "Drama 3": "Revenu sous 500 000 USD",
            "S2-Pro": "Licence écrite requise"
          },
          {
            "Point": "Proposer en service",
            "Drama 3": "Licence écrite requise",
            "S2-Pro": "Licence écrite requise"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Comment installer Fish Speech",
        "content": [
          "**Les étapes suivent le guide d’installation du développeur pour Linux ou WSL avec un GPU NVIDIA et S2-Pro.**"
        ],
        "numberedItems": [
          "Installez les paquets système : `apt install portaudio19-dev libsox-dev ffmpeg`.",
          "Clonez le dépôt avec `git clone https://github.com/fishaudio/fish-speech` et ouvrez le dossier.",
          "Créez un environnement : `conda create -n fish-speech python=3.12`, puis `conda activate fish-speech`.",
          "Installez la version GPU : `pip install --extra-index-url https://download.pytorch.org/whl/cu129 -e \".[cu129]\"`.",
          "Installez la CLI Hugging Face avec `pip install -U \"huggingface_hub[cli]\"` et téléchargez les poids : `hf download fishaudio/s2-pro --local-dir checkpoints/s2-pro`.",
          "Démarrez le serveur API sur votre machine uniquement : `python tools/api_server.py --listen 127.0.0.1:8080 --llama-checkpoint-path checkpoints/s2-pro --decoder-checkpoint-path checkpoints/s2-pro/codec.pth --decoder-config-name modded_dac_vq`."
        ],
        "note": "Source : [guide d’installation](https://speech.fish.audio/install/) et [guide d’inférence](https://speech.fish.audio/inference/). L’exemple du développeur écoute sur 0.0.0.0 ; 127.0.0.1 garde le serveur sur cet ordinateur. Des images Docker avec interface web sont aussi documentées."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Enregistrez une voix une fois.** Envoyez un court enregistrement et sa transcription à `/v1/references/add`, puis appelez-la avec `--reference_id`.",
          "**Dirigez l’interprétation.** Avec S2-Pro, des balises comme `[pause]`, `[excited]` ou `[whisper]` changent la lecture d’un passage.",
          "**Dialogues.** Drama 3 accepte les balises de locuteur `<|speaker:0|>` à `<|speaker:15|>` pour plusieurs voix dans un texte.",
          "**Intégrez-le à un script.** Le serveur API répond sur `/v1/tts` et renvoie du WAV, PCM, MP3 ou Opus."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Drama 3 sur le mauvais matériel.** Il ne tourne que sur GPU NVIDIA, pas sur CPU, Apple MPS ni AMD ROCm.",
          "**Audio de référence sans transcription.** Le clonage demande aussi le texte de l’enregistrement.",
          "**Utiliser `--compile` là où il n’est pas pris en charge.** Il ne fonctionne pas avec Drama 3, et le guide l’indique comme non pris en charge sous Windows et macOS.",
          "**GPU ancien sans bfloat16.** Avec S2-Pro, essayez l’option `--half`.",
          "**Serveur ouvert.** Si d’autres machines doivent y accéder, définissez `--api-key` avant d’écouter sur 0.0.0.0."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Données et limites",
        "content": [
          "**En auto-hébergement, la parole est produite sur votre machine ; pas sur le site fish.audio.**"
        ],
        "items": [
          "Les textes et audios utilisés sur fish.audio sont traités par le service cloud de l’entreprise selon ses conditions. L’offre Plus était affichée à 11 USD par mois le 18 décembre 2026.",
          "Le développeur n’indique pas que le logiciel auto-hébergé fonctionne entièrement hors ligne.",
          "Les deux licences imposent de respecter la loi dans l’usage des résultats. Ne clonez pas la voix d’une personne réelle sans son consentement.",
          "Diffuser le logiciel ou un produit qui l’utilise impose des mentions, dont « Built with Fish Audio ».",
          "La licence cite 39 AI, INC., les conditions du site Hanabi AI Inc., enregistrée au Delaware."
        ],
        "note": "Prix en dollars US ; les prix en France peuvent varier."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fish Speech face aux alternatives",
        "content": [
          "Les quatre génèrent de la parole sur votre matériel."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "Fish Speech",
            "À choisir si": "Vous avez un gros GPU et voulez cloner",
            "Prix": "Gratuit, licence limitée"
          },
          {
            "Outil": "[XTTS v2](/fr/power-local-llm/xtts-v2-review)",
            "À choisir si": "Vous voulez un modèle de clonage plus léger",
            "Prix": "Gratuit, licence limitée"
          },
          {
            "Outil": "[Voicebox](/fr/power-local-llm/voicebox-review)",
            "À choisir si": "Vous voulez une application de bureau",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Piper](/fr/power-local-llm/piper-tts-review)",
            "À choisir si": "Il vous faut de la parole rapide sur petit matériel",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Fish Speech est-il open source ?",
            "a": "Le code et les poids sont publics, mais les licences limitent l’usage commercial : ce n’est pas de l’open source au sens habituel."
          },
          {
            "q": "Fonctionne-t-il sur Mac ?",
            "a": "Le guide cite Linux et WSL. S2-Pro a un mode CPU, mais macOS n’est pas listé comme système pris en charge."
          },
          {
            "q": "Existe-t-il un installateur Windows ?",
            "a": "Aucun installateur de bureau trouvé. Sous Windows, la voie documentée est WSL."
          },
          {
            "q": "fish.audio est-il la même chose ?",
            "a": "C’est le service hébergé de l’entreprise, avec offres et crédits, distinct de l’exécution des modèles chez vous."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "Fish Speech est une option pour qui possède déjà une grosse carte NVIDIA et veut maîtriser la génération de voix.",
          "Les réserves : matériel exigeant, installation en ligne de commande, modèle le plus récent en bêta et licence à lire avant tout usage professionnel."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/fishaudio/fish-speech) — fonctions et modèles.",
          "[LICENSE](https://github.com/fishaudio/fish-speech/blob/main/LICENSE) — conditions du code et de Drama 3.",
          "[S2-Pro licence](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md) — conditions des poids S2-Pro.",
          "[speech.fish.audio](https://speech.fish.audio/install/) — installation et mémoire GPU.",
          "[Releases](https://github.com/fishaudio/fish-speech/releases) — versions.",
          "[Terms](https://fish.audio/terms) — société et droit applicable.",
          "[Plans](https://fish.audio/plan/) — tarifs du service."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[TTS local sur GPU NVIDIA](/fr/power-local-llm/best-local-tts-nvidia-gpu) — quel modèle vocal convient à votre carte.",
          "[Comparatif des apps locales voix et audio](/fr/power-local-llm/local-llm-voice-audio-compared) — les fonctions côte à côte.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/fish-speech-review-hero-ja.webp",
    "title": "Fish Speechレビュー：ローカル音声合成と音声クローン",
    "seoTitle": "Fish Speechレビュー：ローカル音声合成とクローン",
    "intro": "Fish Speechは音声クローンに対応した音声合成プロジェクトで、モデルは自分のGPUで実行できます。必要なハードウェア、ライセンスの範囲、クラウド版Fish Audioとの違い、代替ツールを説明します。",
    "metaDescription": "Fish Audioによると、Fish Speechは10〜30秒の音声から自分のGPUで声を複製できます。必要VRAM、導入手順、ライセンス、代替を解説。",
    "twitterDescription": "Fish Speechレビュー：開発元によると10〜30秒の参照音声で自分のGPU上に声を再現できます。必要環境、導入手順、ライセンス条件を解説。",
    "audience": "NVIDIA GPUを持ち、手元の環境で音声を生成したい開発者や愛好者。",
    "readTime": "5分で読める",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fish speech review",
    "targetKeywords": [
      "fish speech レビュー",
      "fish speech ローカル",
      "音声クローン ローカル",
      "fish audio s2 pro vram",
      "fish speech ライセンス"
    ],
    "current_models_mentioned": [
      "Fish Audio Drama 3",
      "Fish Audio S2-Pro"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU 24 GB",
      "NVIDIA GPU 48 GB"
    ],
    "leadAnswerBlock": "**開発元のFish Audioによると、Fish SpeechはS2-Proモデルで10〜30秒の参照音声から自分のGPUで声を複製できます。**モデルをダウンロードして使う音声合成プロジェクトで、Webサイトfish.audioは別のクラウドサービスです。",
    "quickAnswerTop": {
      "ja": {
        "question": "Fish Speechは個人でも仕事でも使えますか？",
        "answer": "使えます。開発元によると、S2-Proは10〜30秒の参照音声で自分のGPU上に声を再現できます。自宅では大容量のGPUが必要です。業務利用では先にライセンスを確認してください。現行の2モデルは条件が異なります。",
        "bullets": [
          "S2-Proは24GB以上、Drama 3は48GB以上のGPUメモリが必要です。",
          "デスクトップ用インストーラーは見つからず、PythonまたはDockerで導入します。",
          "他人の声をクローンするには本人の同意が必要です。"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "簡単な答え",
        "anchor": "quick-answer"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "一覧",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-fish-speech"
      },
      {
        "label": "モデルとライセンス",
        "anchor": "models"
      },
      {
        "label": "Fish Speechの導入手順",
        "anchor": "setup"
      },
      {
        "label": "使い方の例",
        "anchor": "usage-examples"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "データと制限",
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
            "text": "Fish Speechは、自分のハードウェアで動かせる音声合成・音声クローンのプロジェクトです。"
          },
          {
            "type": "plain-terms",
            "text": "文章と短い声の見本を渡すと、お使いのコンピューターが似た声で読み上げます。"
          }
        ],
        "items": [
          "LinuxまたはWSLでローカル実行でき、Web画面とAPIサーバーがあります。",
          "開発者によると、S2-Proは10〜30秒の音声で声色を再現できます。",
          "Drama 3とS2-Proはライセンス条件が異なります。",
          "fish.audioのサイトは別の有料クラウドサービスです。",
          "最新のDrama 3はプレリリース扱いです。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機テストはしていません。本記事はリポジトリ、ライセンス、ドキュメントに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Fish Speechの入手",
        "content": [
          "**Fish SpeechはコマンドラインまたはDockerで導入します。**"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[fish.audio](https://fish.audio)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのfish-speech](https://github.com/fishaudio/fish-speech)"
          },
          {
            "項目": "導入ガイド",
            "リンク": "[speech.fish.audio](https://speech.fish.audio/install/)"
          },
          {
            "項目": "モデルの重み",
            "リンク": "[Hugging FaceのFish Audio](https://huggingface.co/fishaudio)"
          },
          {
            "項目": "プライバシーポリシー（クラウド版）",
            "リンク": "[Fish Audioのプライバシーポリシー](https://fish.audio/privacy)"
          }
        ],
        "note": "導入ガイドの対応はLinuxとWSLです。重みはHugging Faceから一度ダウンロードします。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一覧",
        "columns": [
          "項目",
          "Fish Speech"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "Fish Speech": "v3.0.0-beta（プレリリース、2026年10月13日）"
          },
          {
            "項目": "最終更新",
            "Fish Speech": "2026年10月29日"
          },
          {
            "項目": "種類",
            "Fish Speech": "音声合成と音声クローン"
          },
          {
            "項目": "対応環境",
            "Fish Speech": "LinuxまたはWSL"
          },
          {
            "項目": "GPUメモリ",
            "Fish Speech": "24GB（S2-Pro）または48GB（Drama 3）"
          },
          {
            "項目": "価格",
            "Fish Speech": "自己ホストは無料（ライセンス制限あり）"
          },
          {
            "項目": "会社の所在地",
            "Fish Speech": "米国"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fish-speech",
        "title": "Fish Speechでできること",
        "content": [
          "**Fish Speechは文章を音声に変換し、参照録音をもとに声を模倣できます。** 1つの文章内の複数話者と、自然言語の指示による制御に対応します。",
          "開発者はS2-Proで約100言語、Drama 3で約80の言語・方言を挙げています。",
          "Drama 3は新しいモデルで、ベータとして公開されています。安定版とされる最後のリリースは、かなり古いV1.5.1です。"
        ]
      },
      "details": {
        "id": "models",
        "title": "モデルとライセンス",
        "content": [
          "**選ぶモデルによって、必要な機材と許される使い方が決まります。**"
        ],
        "columns": [
          "項目",
          "Drama 3",
          "S2-Pro"
        ],
        "rows": [
          {
            "項目": "GPUメモリ",
            "Drama 3": "48GB以上",
            "S2-Pro": "24GB以上"
          },
          {
            "項目": "動作環境",
            "Drama 3": "NVIDIAのみ",
            "S2-Pro": "NVIDIA、AMD ROCm、CPU"
          },
          {
            "項目": "ライセンス",
            "Drama 3": "Community License",
            "S2-Pro": "Research License"
          },
          {
            "項目": "個人・研究利用",
            "Drama 3": "無料",
            "S2-Pro": "無料"
          },
          {
            "項目": "商用利用",
            "Drama 3": "年商50万ドル未満なら可",
            "S2-Pro": "書面ライセンスが必要"
          },
          {
            "項目": "サービスとして提供",
            "Drama 3": "書面ライセンスが必要",
            "S2-Pro": "書面ライセンスが必要"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Fish Speechの導入手順",
        "content": [
          "**手順は開発元のインストールガイドに沿っています（LinuxまたはWSL、NVIDIA GPU、S2-Pro）。**"
        ],
        "numberedItems": [
          "システムパッケージを入れます：`apt install portaudio19-dev libsox-dev ffmpeg`。",
          "`git clone https://github.com/fishaudio/fish-speech` でリポジトリを取得し、そのフォルダを開きます。",
          "環境を作成します：`conda create -n fish-speech python=3.12`、続けて `conda activate fish-speech`。",
          "GPU版をインストールします：`pip install --extra-index-url https://download.pytorch.org/whl/cu129 -e \".[cu129]\"`。",
          "`pip install -U \"huggingface_hub[cli]\"` でHugging Face CLIを入れ、重みを取得します：`hf download fishaudio/s2-pro --local-dir checkpoints/s2-pro`。",
          "APIサーバーを自分のPC内だけで起動します：`python tools/api_server.py --listen 127.0.0.1:8080 --llama-checkpoint-path checkpoints/s2-pro --decoder-checkpoint-path checkpoints/s2-pro/codec.pth --decoder-config-name modded_dac_vq`。"
        ],
        "note": "出典：[インストールガイド](https://speech.fish.audio/install/)と[推論ガイド](https://speech.fish.audio/inference/)。開発元の例は0.0.0.0で待ち受けます。127.0.0.1ならサーバーはこのPC内にとどまります。Web UI付きのDockerイメージも案内されています。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使い方の例",
        "items": [
          "**声を一度登録する。** 短い録音とその書き起こしを `/v1/references/add` に送り、`--reference_id` で呼び出します。",
          "**読み方を指定する。** S2-Proでは `[pause]`、`[excited]`、`[whisper]` などのタグで読み方が変わります。",
          "**会話を作る。** Drama 3は `<|speaker:0|>` から `<|speaker:15|>` の話者タグで、1つの文章に複数の声を使えます。",
          "**スクリプトに組み込む。** APIサーバーは `/v1/tts` で応答し、WAV、PCM、MP3、Opusを返せます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**Drama 3を非対応の環境で使う。** 動くのはNVIDIA GPUのみで、CPU、Apple MPS、AMD ROCmは非対応です。",
          "**参照音声の書き起こしがない。** 複製には録音内容のテキストも必要です。",
          "**非対応の環境で `--compile` を使う。** Drama 3では使えず、WindowsとmacOSも非対応と記載されています。",
          "**bfloat16のない古いGPU。** S2-Proでは `--half` を試してください。",
          "**サーバーを公開したままにする。** 他のPCから使うなら、0.0.0.0で待ち受ける前に `--api-key` を設定してください。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データと制限",
        "content": [
          "**自己ホストなら音声は手元の機器で生成されますが、fish.audioではそうではありません。**"
        ],
        "items": [
          "fish.audioで使う文章と音声は、同社のクラウドで独自の規約に基づき処理されます。2026年12月18日時点のPlusプランは月額11米ドルでした。",
          "自己ホスト版が完全にオフラインで動くとは開発者は述べていません。",
          "両ライセンスは出力の利用で法令順守を求めます。実在の人の声を同意なくクローンしないでください。",
          "ソフトや派生製品を配布する場合は「Built with Fish Audio」などの表示義務があります。",
          "ライセンスは39 AI, INC.を、サイトの規約はデラウェア州登記のHanabi AI Inc.を名指ししています。"
        ],
        "note": "価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fish Speechと代替ツールの比較",
        "content": [
          "4つとも手元のハードウェアで音声を生成できます。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "価格"
        ],
        "rows": [
          {
            "ツール": "Fish Speech",
            "向いている場合": "大容量GPUがあり声をクローンしたい",
            "価格": "無料（制限あり）"
          },
          {
            "ツール": "[XTTS v2](/ja/power-local-llm/xtts-v2-review)",
            "向いている場合": "より小さいクローンモデルがよい",
            "価格": "無料（制限あり）"
          },
          {
            "ツール": "[Voicebox](/ja/power-local-llm/voicebox-review)",
            "向いている場合": "デスクトップアプリで使いたい",
            "価格": "無料"
          },
          {
            "ツール": "[Piper](/ja/power-local-llm/piper-tts-review)",
            "向いている場合": "小型機で高速な読み上げが必要",
            "価格": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "Fish Speechはオープンソースですか？",
            "a": "コードと重みは公開されていますが、商用利用に制限があるため、一般的な意味のオープンソースではありません。"
          },
          {
            "q": "Macで動きますか？",
            "a": "ガイドの対応はLinuxとWSLです。S2-ProにはCPUモードがありますが、macOSは対応環境に含まれていません。"
          },
          {
            "q": "Windows用インストーラーはありますか？",
            "a": "見つかりませんでした。Windowsでの手順はWSLです。"
          },
          {
            "q": "fish.audioは同じものですか？",
            "a": "同社のクラウドサービスで、プランとクレジット制です。自分でモデルを動かすのとは別です。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "Fish Speechは、大容量のNVIDIAカードをすでに持ち、音声生成を自分で管理したい人向けの選択肢です。",
          "留意点は、重い必要環境、コマンドラインでの導入、最新モデルがベータであること、業務利用前にライセンス確認が必要なことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub README](https://github.com/fishaudio/fish-speech) — 機能とモデル.",
          "[LICENSE](https://github.com/fishaudio/fish-speech/blob/main/LICENSE) — コードとDrama 3の条件.",
          "[S2-Pro licence](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md) — S2-Proの重みの条件.",
          "[speech.fish.audio](https://speech.fish.audio/install/) — 導入とGPUメモリ.",
          "[Releases](https://github.com/fishaudio/fish-speech/releases) — バージョン.",
          "[Terms](https://fish.audio/terms) — 会社と準拠法.",
          "[Plans](https://fish.audio/plan/) — クラウド版の料金."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[NVIDIA GPU向けローカルTTS](/ja/power-local-llm/best-local-tts-nvidia-gpu) — お使いのカードに合う音声モデル.",
          "[ローカル音声アプリの比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 機能を並べて確認.",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/fish-speech-review-hero-zh.webp",
    "title": "Fish Speech评测：Fish Audio 本地语音克隆",
    "seoTitle": "Fish Speech评测：Fish Audio 本地语音克隆",
    "intro": "Fish Speech是支持语音克隆的文字转语音项目，模型可以在你自己的GPU上运行。本文介绍硬件需求、许可证范围、与托管服务Fish Audio的区别以及替代工具。",
    "metaDescription": "据开发商 Fish Audio 介绍，Fish Speech 用10至30秒音频即可在自有GPU上克隆声音。本文说明显存需求、安装步骤、许可证与替代工具。",
    "twitterDescription": "Fish Speech评测：开发商称10至30秒参考音频即可在自有GPU上克隆声音。介绍硬件需求、安装步骤与许可证条款。",
    "audience": "拥有NVIDIA显卡、想在自己硬件上生成语音的开发者和爱好者。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fish speech review",
    "targetKeywords": [
      "fish speech评测",
      "fish speech本地部署",
      "本地语音克隆",
      "fish audio s2 pro 显存",
      "fish speech许可证"
    ],
    "current_models_mentioned": [
      "Fish Audio Drama 3",
      "Fish Audio S2-Pro"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU 24 GB",
      "NVIDIA GPU 48 GB"
    ],
    "leadAnswerBlock": "**据开发商 Fish Audio 介绍，Fish Speech 的 S2-Pro 模型只需10至30秒参考音频，就能在你自己的GPU上克隆声音。**它是可下载模型的文字转语音项目；fish.audio 网站是另一项云服务。",
    "quickAnswerTop": {
      "zh": {
        "question": "Fish Speech能在家用和商用吗？",
        "answer": "可以。开发商称，S2-Pro 用10至30秒参考音频就能在你自己的GPU上复现音色。家用需要大显存显卡；商用请先阅读许可证，因为两款现行模型的条款不同。",
        "bullets": [
          "S2-Pro至少需要24GB显存，Drama 3至少需要48GB。",
          "未找到桌面安装包，需用Python或Docker部署。",
          "克隆他人声音须征得本人同意。"
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取Fish Speech",
        "anchor": "get-it"
      },
      {
        "label": "一览",
        "anchor": "at-a-glance"
      },
      {
        "label": "主要功能",
        "anchor": "what-is-fish-speech"
      },
      {
        "label": "模型与许可证",
        "anchor": "models"
      },
      {
        "label": "如何安装 Fish Speech",
        "anchor": "setup"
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
        "label": "数据与限制",
        "anchor": "privacy"
      },
      {
        "label": "替代工具",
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
            "text": "Fish Speech是可在自有硬件上运行的文字转语音和语音克隆项目。"
          },
          {
            "type": "plain-terms",
            "text": "给它一段文字和一小段声音样本，你的电脑就用相近的声音朗读。"
          }
        ],
        "items": [
          "在Linux或WSL上本地运行，提供网页界面和API服务器。",
          "开发者称S2-Pro只需10至30秒音频即可复现音色。",
          "Drama 3与S2-Pro的许可条款不同。",
          "fish.audio网站是单独的付费云服务。",
          "最新的Drama 3标记为预发布版。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未亲自实测：本文依据代码仓库、许可证和文档撰写。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取Fish Speech",
        "content": [
          "**Fish Speech通过命令行或Docker安装。**"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官方网站",
            "链接": "[fish.audio](https://fish.audio)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub上的fish-speech](https://github.com/fishaudio/fish-speech)"
          },
          {
            "项目": "安装指南",
            "链接": "[speech.fish.audio](https://speech.fish.audio/install/)"
          },
          {
            "项目": "模型权重",
            "链接": "[Hugging Face上的Fish Audio](https://huggingface.co/fishaudio)"
          },
          {
            "项目": "隐私政策（云服务）",
            "链接": "[Fish Audio隐私政策](https://fish.audio/privacy)"
          }
        ],
        "note": "安装指南列出的系统为Linux和WSL。权重从Hugging Face下载一次即可。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "一览",
        "columns": [
          "项目",
          "Fish Speech"
        ],
        "rows": [
          {
            "项目": "版本",
            "Fish Speech": "v3.0.0-beta（预发布，2026年10月13日）"
          },
          {
            "项目": "最近更新",
            "Fish Speech": "2026年10月29日"
          },
          {
            "项目": "类型",
            "Fish Speech": "文字转语音与语音克隆"
          },
          {
            "项目": "平台",
            "Fish Speech": "Linux或WSL"
          },
          {
            "项目": "显存",
            "Fish Speech": "24GB（S2-Pro）或48GB（Drama 3）"
          },
          {
            "项目": "价格",
            "Fish Speech": "自行部署免费，但有许可限制"
          },
          {
            "项目": "公司所在地",
            "Fish Speech": "美国"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fish-speech",
        "title": "Fish Speech能做什么",
        "content": [
          "**Fish Speech把文字转成语音，并可依据参考录音模仿声音。** 支持一段文本中的多位说话人，以及用自然语言指令进行控制。",
          "开发者称S2-Pro支持约一百种语言，Drama 3支持约80种语言和方言。",
          "Drama 3是较新的模型，以测试版发布。最后一个标记为稳定的版本是年代早得多的V1.5.1。"
        ]
      },
      "details": {
        "id": "models",
        "title": "模型与许可证",
        "content": [
          "**选哪个模型，决定了硬件要求和可做的用途。**"
        ],
        "columns": [
          "项目",
          "Drama 3",
          "S2-Pro"
        ],
        "rows": [
          {
            "项目": "显存",
            "Drama 3": "48GB以上",
            "S2-Pro": "24GB以上"
          },
          {
            "项目": "运行环境",
            "Drama 3": "仅NVIDIA",
            "S2-Pro": "NVIDIA、AMD ROCm或CPU"
          },
          {
            "项目": "许可证",
            "Drama 3": "Community License",
            "S2-Pro": "Research License"
          },
          {
            "项目": "个人与研究用途",
            "Drama 3": "免费",
            "S2-Pro": "免费"
          },
          {
            "项目": "商业用途",
            "Drama 3": "年收入低于50万美元",
            "S2-Pro": "需书面授权"
          },
          {
            "项目": "作为服务对外提供",
            "Drama 3": "需书面授权",
            "S2-Pro": "需书面授权"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 Fish Speech",
        "content": [
          "**以下步骤依据开发商的安装指南（Linux 或 WSL、NVIDIA GPU、S2-Pro）。**"
        ],
        "numberedItems": [
          "安装系统依赖：`apt install portaudio19-dev libsox-dev ffmpeg`。",
          "用 `git clone https://github.com/fishaudio/fish-speech` 克隆仓库并进入该目录。",
          "创建环境：`conda create -n fish-speech python=3.12`，然后 `conda activate fish-speech`。",
          "安装GPU版本：`pip install --extra-index-url https://download.pytorch.org/whl/cu129 -e \".[cu129]\"`。",
          "用 `pip install -U \"huggingface_hub[cli]\"` 安装 Hugging Face CLI，并下载权重：`hf download fishaudio/s2-pro --local-dir checkpoints/s2-pro`。",
          "仅在本机启动API服务器：`python tools/api_server.py --listen 127.0.0.1:8080 --llama-checkpoint-path checkpoints/s2-pro --decoder-checkpoint-path checkpoints/s2-pro/codec.pth --decoder-config-name modded_dac_vq`。"
        ],
        "note": "来源：[安装指南](https://speech.fish.audio/install/)和[推理指南](https://speech.fish.audio/inference/)。开发商示例监听 0.0.0.0；使用 127.0.0.1 则服务器只对本机开放。官方也提供带网页界面的 Docker 镜像。"
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**声音保存一次。** 将一段短录音及其文字稿发送到 `/v1/references/add`，之后用 `--reference_id` 调用。",
          "**控制语气。** 在 S2-Pro 中用 `[pause]`、`[excited]`、`[whisper]` 等标签改变朗读方式。",
          "**制作对话。** Drama 3 支持 `<|speaker:0|>` 至 `<|speaker:15|>` 说话人标签，一段文本可用多个声音。",
          "**接入脚本。** API服务器在 `/v1/tts` 响应请求，可返回 WAV、PCM、MP3 或 Opus。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**在不支持的硬件上运行 Drama 3。** 它仅支持 NVIDIA GPU，不支持 CPU、Apple MPS 和 AMD ROCm。",
          "**参考音频没有文字稿。** 克隆还需要录音对应的文本。",
          "**在不支持的环境使用 `--compile`。** Drama 3 不支持，指南也注明 Windows 和 macOS 不支持。",
          "**老显卡没有 bfloat16。** S2-Pro 可尝试 `--half` 选项。",
          "**服务器对外开放。** 如需其他电脑访问，监听 0.0.0.0 前请先设置 `--api-key`。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据与限制",
        "content": [
          "**自行部署时语音在你的机器上生成，使用fish.audio网站则不是。**"
        ],
        "items": [
          "在fish.audio上使用的文本和音频由该公司的云服务按其条款处理。2026年12月18日页面显示Plus套餐为每月11美元。",
          "开发者并未声明自部署软件可完全离线运行。",
          "两份许可证都要求在使用生成结果时遵守法律。未经同意，请勿克隆真实人物的声音。",
          "分发该软件或基于它的产品需履行署名义务，包括标注“Built with Fish Audio”。",
          "许可证署名为39 AI, INC.，而网站条款写的是在特拉华州注册的Hanabi AI Inc.。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fish Speech与替代工具对比",
        "content": [
          "这四款都能在自有硬件上生成语音。"
        ],
        "columns": [
          "工具",
          "适合的情况",
          "价格"
        ],
        "rows": [
          {
            "工具": "Fish Speech",
            "适合的情况": "有大显存显卡并想克隆声音",
            "价格": "免费，有限制"
          },
          {
            "工具": "[XTTS v2](/zh/power-local-llm/xtts-v2-review)",
            "适合的情况": "想要更小的克隆模型",
            "价格": "免费，有限制"
          },
          {
            "工具": "[Voicebox](/zh/power-local-llm/voicebox-review)",
            "适合的情况": "想要做语音的桌面应用",
            "价格": "免费"
          },
          {
            "工具": "[Piper](/zh/power-local-llm/piper-tts-review)",
            "适合的情况": "需要在小型硬件上快速合成",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Fish Speech是开源的吗？",
            "a": "代码和权重公开，但许可证限制商业使用，因此并非通常意义上的开源。"
          },
          {
            "q": "能在Mac上运行吗？",
            "a": "指南列出Linux和WSL。S2-Pro有CPU模式，但macOS不在支持系统之列。"
          },
          {
            "q": "有Windows安装包吗？",
            "a": "未找到桌面安装包。Windows上的官方做法是WSL。"
          },
          {
            "q": "fish.audio是同一个东西吗？",
            "a": "它是该公司的托管服务，按套餐和积分计费，与自行运行模型是两回事。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "对已经拥有大显存NVIDIA显卡、希望自己掌控语音生成的人，Fish Speech是一个选择。",
          "保留意见：硬件要求高、需用命令行部署、最新模型仍是测试版，企业使用前必须先读许可证。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/fishaudio/fish-speech) — 功能与模型.",
          "[LICENSE](https://github.com/fishaudio/fish-speech/blob/main/LICENSE) — 代码与Drama 3的条款.",
          "[S2-Pro licence](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md) — S2-Pro权重的条款.",
          "[speech.fish.audio](https://speech.fish.audio/install/) — 安装与显存.",
          "[Releases](https://github.com/fishaudio/fish-speech/releases) — 版本.",
          "[Terms](https://fish.audio/terms) — 公司与适用法律.",
          "[Plans](https://fish.audio/plan/) — 托管服务价格."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "延伸阅读",
        "items": [
          "[NVIDIA显卡上的本地TTS](/zh/power-local-llm/best-local-tts-nvidia-gpu) — 哪种语音模型适合你的显卡.",
          "[本地语音与音频应用对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 功能并排比较.",
          "[本地AI应用目录](/zh/directory) — 更多本地AI工具."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/fish-speech-review-hero-pt.webp",
    "title": "Análise do Fish Speech: voz clonada na sua própria GPU",
    "seoTitle": "Análise do Fish Speech: voz clonada na sua própria GPU",
    "intro": "O Fish Speech é um projeto de texto para fala com clonagem de voz cujos modelos podem rodar na sua própria GPU. Veja o hardware exigido, o que a licença permite, a diferença para o serviço hospedado Fish Audio e as alternativas.",
    "metaDescription": "Segundo a Fish Audio, o Fish Speech clona uma voz com 10–30 segundos de áudio na sua GPU. VRAM necessária, instalação, licença e alternativas.",
    "twitterDescription": "Análise do Fish Speech: segundo a Fish Audio, 10–30 segundos de áudio bastam para clonar uma voz na sua GPU. Hardware, instalação e licença.",
    "audience": "Desenvolvedores e entusiastas com placa NVIDIA que querem gerar fala no próprio hardware.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fish speech review",
    "targetKeywords": [
      "fish speech análise",
      "fish speech local",
      "clonar voz localmente",
      "fish audio s2 pro vram",
      "licença fish speech"
    ],
    "current_models_mentioned": [
      "Fish Audio Drama 3",
      "Fish Audio S2-Pro"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU 24 GB",
      "NVIDIA GPU 48 GB"
    ],
    "leadAnswerBlock": "**O Fish Speech consegue clonar uma voz na sua própria GPU com 10–30 segundos de áudio de referência com o modelo S2-Pro, segundo a desenvolvedora Fish Audio.** É um projeto de texto para voz com modelos para download; o site fish.audio é um serviço em nuvem separado.",
    "quickAnswerTop": {
      "pt": {
        "question": "Dá para usar o Fish Speech em casa e na empresa?",
        "answer": "Sim: segundo a desenvolvedora, 10–30 segundos de áudio de referência bastam para o S2-Pro reproduzir uma voz na sua GPU. Em casa, você precisa de uma placa grande; para empresas, leia antes a licença, porque os dois modelos atuais têm termos diferentes.",
        "bullets": [
          "O S2-Pro exige ao menos 24 GB de memória de GPU; o Drama 3, ao menos 48 GB.",
          "Não foi encontrado instalador de desktop; a instalação é via Python ou Docker.",
          "Clonar a voz de alguém exige o consentimento da pessoa."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar o Fish Speech",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-fish-speech"
      },
      {
        "label": "Modelos e licenças",
        "anchor": "models"
      },
      {
        "label": "Como instalar o Fish Speech",
        "anchor": "setup"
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
        "label": "Dados e limites",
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
            "text": "O Fish Speech é um projeto de texto para fala e clonagem de voz que pode rodar no seu hardware."
          },
          {
            "type": "plain-terms",
            "text": "Você informa um texto e uma amostra curta de voz, e o computador lê o texto com uma voz parecida."
          }
        ],
        "items": [
          "Roda localmente no Linux ou no WSL, com interface web e servidor de API.",
          "Segundo o desenvolvedor, o S2-Pro reproduz um timbre com 10 a 30 segundos de áudio.",
          "Drama 3 e S2-Pro têm licenças diferentes.",
          "O site fish.audio é um serviço de nuvem separado e pago.",
          "A versão mais nova, Drama 3, é uma pré-versão."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sem teste próprio: esta análise se baseia no repositório, nas licenças e na documentação."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o Fish Speech",
        "content": [
          "**O Fish Speech é instalado pela linha de comando ou com Docker.**"
        ],
        "columns": [
          "Recurso",
          "Link"
        ],
        "rows": [
          {
            "Recurso": "Site",
            "Link": "[fish.audio](https://fish.audio)"
          },
          {
            "Recurso": "Código-fonte",
            "Link": "[fish-speech no GitHub](https://github.com/fishaudio/fish-speech)"
          },
          {
            "Recurso": "Guia de instalação",
            "Link": "[speech.fish.audio](https://speech.fish.audio/install/)"
          },
          {
            "Recurso": "Pesos dos modelos",
            "Link": "[Fish Audio no Hugging Face](https://huggingface.co/fishaudio)"
          },
          {
            "Recurso": "Política de privacidade (nuvem)",
            "Link": "[Política de privacidade da Fish Audio](https://fish.audio/privacy)"
          }
        ],
        "note": "O guia lista Linux e WSL. Os pesos são baixados uma vez do Hugging Face."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "Fish Speech"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "Fish Speech": "v3.0.0-beta (pré-versão, 13 de outubro de 2026)"
          },
          {
            "Atributo": "Última atualização",
            "Fish Speech": "29 de outubro de 2026"
          },
          {
            "Atributo": "Tipo",
            "Fish Speech": "Texto para fala e clonagem"
          },
          {
            "Atributo": "Plataforma",
            "Fish Speech": "Linux ou WSL"
          },
          {
            "Atributo": "Memória de GPU",
            "Fish Speech": "24 GB (S2-Pro) ou 48 GB (Drama 3)"
          },
          {
            "Atributo": "Preço",
            "Fish Speech": "Hospedagem própria grátis, com limites"
          },
          {
            "Atributo": "Sede da empresa",
            "Fish Speech": "Estados Unidos"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fish-speech",
        "title": "O que o Fish Speech faz",
        "content": [
          "**O Fish Speech transforma texto em fala e pode imitar uma voz a partir de uma gravação de referência.** Aceita vários locutores em um texto e controle por instruções em linguagem natural.",
          "O desenvolvedor cita cerca de cem idiomas para o S2-Pro e cerca de 80 idiomas e dialetos para o Drama 3.",
          "O Drama 3 é o modelo mais novo e saiu como beta. A última versão marcada como estável é a V1.5.1, bem mais antiga."
        ]
      },
      "details": {
        "id": "models",
        "title": "Modelos e licenças",
        "content": [
          "**O modelo escolhido define o hardware e o que você pode fazer com ele.**"
        ],
        "columns": [
          "Item",
          "Drama 3",
          "S2-Pro"
        ],
        "rows": [
          {
            "Item": "Memória de GPU",
            "Drama 3": "48 GB ou mais",
            "S2-Pro": "24 GB ou mais"
          },
          {
            "Item": "Roda em",
            "Drama 3": "Só NVIDIA",
            "S2-Pro": "NVIDIA, AMD ROCm ou CPU"
          },
          {
            "Item": "Licença",
            "Drama 3": "Community License",
            "S2-Pro": "Research License"
          },
          {
            "Item": "Uso pessoal e pesquisa",
            "Drama 3": "Grátis",
            "S2-Pro": "Grátis"
          },
          {
            "Item": "Uso comercial",
            "Drama 3": "Receita abaixo de US$ 500 mil",
            "S2-Pro": "Exige licença por escrito"
          },
          {
            "Item": "Oferecer como serviço",
            "Drama 3": "Exige licença por escrito",
            "S2-Pro": "Exige licença por escrito"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o Fish Speech",
        "content": [
          "**Os passos seguem o guia de instalação da desenvolvedora para Linux ou WSL com GPU NVIDIA e S2-Pro.**"
        ],
        "numberedItems": [
          "Instale os pacotes do sistema: `apt install portaudio19-dev libsox-dev ffmpeg`.",
          "Clone o repositório com `git clone https://github.com/fishaudio/fish-speech` e abra a pasta.",
          "Crie um ambiente: `conda create -n fish-speech python=3.12` e depois `conda activate fish-speech`.",
          "Instale a versão para GPU: `pip install --extra-index-url https://download.pytorch.org/whl/cu129 -e \".[cu129]\"`.",
          "Instale a CLI do Hugging Face com `pip install -U \"huggingface_hub[cli]\"` e baixe os pesos: `hf download fishaudio/s2-pro --local-dir checkpoints/s2-pro`.",
          "Inicie o servidor de API apenas no seu computador: `python tools/api_server.py --listen 127.0.0.1:8080 --llama-checkpoint-path checkpoints/s2-pro --decoder-checkpoint-path checkpoints/s2-pro/codec.pth --decoder-config-name modded_dac_vq`."
        ],
        "note": "Fonte: [guia de instalação](https://speech.fish.audio/install/) e [guia de inferência](https://speech.fish.audio/inference/). O exemplo da desenvolvedora escuta em 0.0.0.0; com 127.0.0.1 o servidor fica neste computador. Também há imagens Docker documentadas com interface web."
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Salve uma voz uma vez.** Envie uma gravação curta e a transcrição para `/v1/references/add` e chame-a com `--reference_id`.",
          "**Dirija a interpretação.** No S2-Pro, marcações como `[pause]`, `[excited]` ou `[whisper]` mudam a leitura de um trecho.",
          "**Diálogos.** O Drama 3 aceita marcações de falante de `<|speaker:0|>` a `<|speaker:15|>` para várias vozes em um texto.",
          "**Use em um script.** O servidor de API responde em `/v1/tts` e devolve WAV, PCM, MP3 ou Opus."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Drama 3 no hardware errado.** Ele só roda em GPU NVIDIA, não em CPU, Apple MPS ou AMD ROCm.",
          "**Áudio de referência sem transcrição.** A clonagem também precisa do texto da gravação.",
          "**Usar `--compile` onde não há suporte.** Não funciona com o Drama 3, e o guia indica que não há suporte no Windows e no macOS.",
          "**GPU antiga sem bfloat16.** No S2-Pro, tente a opção `--half`.",
          "**Servidor aberto.** Se outros computadores precisarem de acesso, defina `--api-key` antes de escutar em 0.0.0.0."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Dados e limites",
        "content": [
          "**Ao hospedar por conta própria, a fala é gerada na sua máquina; no site fish.audio, não.**"
        ],
        "items": [
          "Textos e áudios usados no fish.audio são processados pelo serviço de nuvem da empresa conforme os termos dela. O plano Plus aparecia a US$ 11 por mês em 18 de dezembro de 2026.",
          "O desenvolvedor não afirma que o software auto-hospedado funcione totalmente offline.",
          "As duas licenças exigem cumprir a lei ao usar os resultados. Não clone a voz de uma pessoa real sem consentimento.",
          "Distribuir o software ou um produto baseado nele traz obrigações de crédito, como “Built with Fish Audio”.",
          "A licença cita a 39 AI, INC., e os termos do site citam a Hanabi AI Inc., registrada em Delaware."
        ],
        "note": "Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fish Speech e as alternativas",
        "content": [
          "As quatro geram fala no seu próprio hardware."
        ],
        "columns": [
          "Ferramenta",
          "Escolha quando",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "Fish Speech",
            "Escolha quando": "Você tem uma GPU grande e quer clonar",
            "Preço": "Grátis, com limites"
          },
          {
            "Ferramenta": "[XTTS v2](/pt/power-local-llm/xtts-v2-review)",
            "Escolha quando": "Você quer um modelo de clonagem menor",
            "Preço": "Grátis, com limites"
          },
          {
            "Ferramenta": "[Voicebox](/pt/power-local-llm/voicebox-review)",
            "Escolha quando": "Você quer um app de desktop para vozes",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Piper](/pt/power-local-llm/piper-tts-review)",
            "Escolha quando": "Você precisa de fala rápida em hardware modesto",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Fish Speech é de código aberto?",
            "a": "Código e pesos são públicos, mas as licenças restringem o uso comercial, então não é código aberto no sentido usual."
          },
          {
            "q": "Roda no Mac?",
            "a": "O guia lista Linux e WSL. O S2-Pro tem modo CPU, mas o macOS não aparece como sistema compatível."
          },
          {
            "q": "Existe instalador para Windows?",
            "a": "Não foi encontrado instalador de desktop. No Windows, o caminho documentado é o WSL."
          },
          {
            "q": "O fish.audio é a mesma coisa?",
            "a": "É o serviço hospedado da empresa, com planos e créditos, separado de rodar os modelos por conta própria."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O Fish Speech é uma opção para quem já tem uma placa NVIDIA grande e quer controlar a geração de voz.",
          "As ressalvas: hardware pesado, instalação por linha de comando, o modelo mais novo é beta e empresas precisam ler a licença antes."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[GitHub README](https://github.com/fishaudio/fish-speech) — recursos e modelos.",
          "[LICENSE](https://github.com/fishaudio/fish-speech/blob/main/LICENSE) — termos do código e do Drama 3.",
          "[S2-Pro licence](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md) — termos dos pesos do S2-Pro.",
          "[speech.fish.audio](https://speech.fish.audio/install/) — instalação e memória de GPU.",
          "[Releases](https://github.com/fishaudio/fish-speech/releases) — versões.",
          "[Terms](https://fish.audio/terms) — empresa e lei aplicável.",
          "[Plans](https://fish.audio/plan/) — preços do serviço."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leitura relacionada",
        "items": [
          "[TTS local em GPUs NVIDIA](/pt/power-local-llm/best-local-tts-nvidia-gpu) — qual modelo de voz cabe na sua placa.",
          "[Apps locais de voz e áudio comparados](/pt/power-local-llm/local-llm-voice-audio-compared) — recursos lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/fish-speech-review-hero-ar.webp",
    "title": "مراجعة Fish Speech: استنساخ صوت Fish Audio على GPU",
    "seoTitle": "مراجعة Fish Speech: استنساخ صوت Fish Audio على GPU",
    "intro": "Fish Speech مشروع لتحويل النص إلى كلام مع استنساخ الصوت، ويمكن تشغيل نماذجه على معالج رسوميات خاص بك. تشرح المراجعة العتاد المطلوب وحدود الترخيص والفرق عن خدمة Fish Audio السحابية والبدائل.",
    "metaDescription": "بحسب Fish Audio، يستنسخ Fish Speech صوتًا من 10 إلى 30 ثانية من التسجيل على بطاقتك الرسومية. الذاكرة المطلوبة والتثبيت والترخيص والبدائل.",
    "twitterDescription": "مراجعة Fish Speech: بحسب Fish Audio تكفي 10 إلى 30 ثانية من الصوت المرجعي لاستنساخ صوت على بطاقتك. العتاد والتثبيت وشروط الترخيص.",
    "audience": "المطورون والهواة أصحاب بطاقات NVIDIA الذين يريدون توليد الكلام على أجهزتهم.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fish speech review",
    "targetKeywords": [
      "مراجعة fish speech",
      "fish speech محلي",
      "استنساخ الصوت محليًا",
      "fish audio s2 pro vram",
      "ترخيص fish speech"
    ],
    "current_models_mentioned": [
      "Fish Audio Drama 3",
      "Fish Audio S2-Pro"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU 24 GB",
      "NVIDIA GPU 48 GB"
    ],
    "leadAnswerBlock": "**بحسب المطوّر Fish Audio، يستطيع Fish Speech بنموذج S2-Pro استنساخ صوت على بطاقتك الرسومية من 10 إلى 30 ثانية من الصوت المرجعي.** وهو مشروع لتحويل النص إلى كلام بنماذج قابلة للتنزيل، أما موقع fish.audio فخدمة سحابية منفصلة.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يمكن استخدام Fish Speech في المنزل وفي العمل؟",
        "answer": "نعم: بحسب المطوّر تكفي 10 إلى 30 ثانية من الصوت المرجعي ليعيد S2-Pro إنتاج صوت على بطاقتك الرسومية. في المنزل تحتاج إلى بطاقة كبيرة، وللأعمال اقرأ الترخيص أولًا لأن شروط النموذجين الحاليين مختلفة.",
        "bullets": [
          "يحتاج S2-Pro إلى 24 GB على الأقل من ذاكرة GPU، ويحتاج Drama 3 إلى 48 GB.",
          "لم نعثر على مثبّت لسطح المكتب، والإعداد يتم عبر Python أو Docker.",
          "استنساخ صوت شخص ما يتطلب موافقته."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على Fish Speech",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-fish-speech"
      },
      {
        "label": "النماذج والتراخيص",
        "anchor": "models"
      },
      {
        "label": "كيفية تثبيت Fish Speech",
        "anchor": "setup"
      },
      {
        "label": "أمثلة على الاستخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "البيانات والقيود",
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
            "text": "Fish Speech مشروع لتحويل النص إلى كلام واستنساخ الصوت يمكن تشغيله على عتادك."
          },
          {
            "type": "plain-terms",
            "text": "تعطيه نصًا وعينة صوتية قصيرة، فيقرأ حاسوبك النص بصوت مشابه."
          }
        ],
        "items": [
          "يعمل محليًا على Linux أو WSL، مع واجهة ويب وخادم API.",
          "يقول المطوّر إن 10–30 ثانية من الصوت تكفي S2-Pro لإعادة إنتاج نبرة الصوت.",
          "تختلف شروط الترخيص بين Drama 3 و S2-Pro.",
          "موقع fish.audio خدمة سحابية منفصلة ومدفوعة.",
          "أحدث إصدار، Drama 3، مصنّف كإصدار تمهيدي."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم نختبره عمليًا: تستند هذه المراجعة إلى المستودع والتراخيص والوثائق."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على Fish Speech",
        "content": [
          "**يُثبَّت Fish Speech من سطر الأوامر أو باستخدام Docker.**"
        ],
        "columns": [
          "العنصر",
          "الرابط"
        ],
        "rows": [
          {
            "العنصر": "الموقع",
            "الرابط": "[fish.audio](https://fish.audio)"
          },
          {
            "العنصر": "الشيفرة المصدرية",
            "الرابط": "[fish-speech على GitHub](https://github.com/fishaudio/fish-speech)"
          },
          {
            "العنصر": "دليل التثبيت",
            "الرابط": "[speech.fish.audio](https://speech.fish.audio/install/)"
          },
          {
            "العنصر": "أوزان النماذج",
            "الرابط": "[Fish Audio على Hugging Face](https://huggingface.co/fishaudio)"
          },
          {
            "العنصر": "سياسة الخصوصية (الخدمة السحابية)",
            "الرابط": "[سياسة خصوصية Fish Audio](https://fish.audio/privacy)"
          }
        ],
        "note": "يذكر الدليل نظامي Linux و WSL. تُنزَّل الأوزان مرة واحدة من Hugging Face."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "السمة",
          "Fish Speech"
        ],
        "rows": [
          {
            "السمة": "الإصدار",
            "Fish Speech": "v3.0.0-beta (تمهيدي، 13 أكتوبر 2026)"
          },
          {
            "السمة": "آخر تحديث",
            "Fish Speech": "29 أكتوبر 2026"
          },
          {
            "السمة": "النوع",
            "Fish Speech": "تحويل النص إلى كلام واستنساخ الصوت"
          },
          {
            "السمة": "المنصة",
            "Fish Speech": "Linux أو WSL"
          },
          {
            "السمة": "ذاكرة GPU",
            "Fish Speech": "24 GB (S2-Pro) أو 48 GB (Drama 3)"
          },
          {
            "السمة": "السعر",
            "Fish Speech": "استضافة ذاتية مجانية مع قيود"
          },
          {
            "السمة": "مقر الشركة",
            "Fish Speech": "الولايات المتحدة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fish-speech",
        "title": "ماذا يفعل Fish Speech",
        "content": [
          "**يحوّل Fish Speech النص إلى كلام ويمكنه محاكاة صوت اعتمادًا على تسجيل مرجعي.** يدعم عدة متحدثين في النص الواحد والتحكم بتعليمات بلغة طبيعية.",
          "يذكر المطوّر نحو مئة لغة لنموذج S2-Pro ونحو 80 لغة ولهجة لنموذج Drama 3.",
          "Drama 3 هو النموذج الأحدث ومنشور بوصفه نسخة تجريبية. أما آخر إصدار مصنّف مستقرًا فهو V1.5.1 الأقدم بكثير."
        ]
      },
      "details": {
        "id": "models",
        "title": "النماذج والتراخيص",
        "content": [
          "**اختيار النموذج يحدد العتاد المطلوب وما يُسمح لك به.**"
        ],
        "columns": [
          "البند",
          "Drama 3",
          "S2-Pro"
        ],
        "rows": [
          {
            "البند": "ذاكرة GPU",
            "Drama 3": "48 GB أو أكثر",
            "S2-Pro": "24 GB أو أكثر"
          },
          {
            "البند": "يعمل على",
            "Drama 3": "NVIDIA فقط",
            "S2-Pro": "NVIDIA أو AMD ROCm أو CPU"
          },
          {
            "البند": "الترخيص",
            "Drama 3": "Community License",
            "S2-Pro": "Research License"
          },
          {
            "البند": "الاستخدام الشخصي والبحثي",
            "Drama 3": "مجاني",
            "S2-Pro": "مجاني"
          },
          {
            "البند": "الاستخدام التجاري",
            "Drama 3": "بإيرادات أقل من 500,000 دولار",
            "S2-Pro": "يتطلب ترخيصًا خطيًا"
          },
          {
            "البند": "تقديمه كخدمة",
            "Drama 3": "يتطلب ترخيصًا خطيًا",
            "S2-Pro": "يتطلب ترخيصًا خطيًا"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت Fish Speech",
        "content": [
          "**تتبع الخطوات دليل التثبيت من المطوّر لنظام Linux أو WSL مع بطاقة NVIDIA ونموذج S2-Pro.**"
        ],
        "numberedItems": [
          "ثبّت حزم النظام: `apt install portaudio19-dev libsox-dev ffmpeg`.",
          "انسخ المستودع بالأمر `git clone https://github.com/fishaudio/fish-speech` وافتح المجلد.",
          "أنشئ بيئة: `conda create -n fish-speech python=3.12` ثم `conda activate fish-speech`.",
          "ثبّت نسخة GPU: `pip install --extra-index-url https://download.pytorch.org/whl/cu129 -e \".[cu129]\"`.",
          "ثبّت أداة Hugging Face بالأمر `pip install -U \"huggingface_hub[cli]\"` ونزّل الأوزان: `hf download fishaudio/s2-pro --local-dir checkpoints/s2-pro`.",
          "شغّل خادم API على جهازك فقط: `python tools/api_server.py --listen 127.0.0.1:8080 --llama-checkpoint-path checkpoints/s2-pro --decoder-checkpoint-path checkpoints/s2-pro/codec.pth --decoder-config-name modded_dac_vq`."
        ],
        "note": "المصدر: [دليل التثبيت](https://speech.fish.audio/install/) و[دليل الاستدلال](https://speech.fish.audio/inference/). مثال المطوّر يستمع على 0.0.0.0، أما 127.0.0.1 فيبقي الخادم على هذا الجهاز. وتتوفر أيضًا صور Docker موثقة بواجهة ويب."
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة على الاستخدام",
        "items": [
          "**احفظ الصوت مرة واحدة.** أرسل تسجيلًا قصيرًا ونصه إلى `/v1/references/add` ثم استدعه بالخيار `--reference_id`.",
          "**وجّه الأداء.** في S2-Pro تغيّر وسوم مثل `[pause]` و`[excited]` و`[whisper]` طريقة قراءة المقطع.",
          "**الحوارات.** يقبل Drama 3 وسوم المتحدثين من `<|speaker:0|>` إلى `<|speaker:15|>` لعدة أصوات في نص واحد.",
          "**أدمجه في برنامج نصي.** يستجيب خادم API على `/v1/tts` ويعيد WAV أو PCM أو MP3 أو Opus."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**تشغيل Drama 3 على عتاد غير مدعوم.** يعمل على بطاقات NVIDIA فقط، وليس على CPU أو Apple MPS أو AMD ROCm.",
          "**صوت مرجعي بلا نص.** يحتاج الاستنساخ إلى نص التسجيل أيضًا.",
          "**استخدام `--compile` حيث لا يُدعم.** لا يعمل مع Drama 3، ويذكر الدليل أنه غير مدعوم على Windows وmacOS.",
          "**بطاقة قديمة بلا bfloat16.** مع S2-Pro جرّب الخيار `--half`.",
          "**خادم مفتوح.** إذا احتاجت أجهزة أخرى إلى الوصول، فاضبط `--api-key` قبل الاستماع على 0.0.0.0."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "البيانات والقيود",
        "content": [
          "**عند الاستضافة الذاتية يُولَّد الكلام على جهازك، وليس الأمر كذلك على موقع fish.audio.**"
        ],
        "items": [
          "النصوص والملفات الصوتية على fish.audio تعالجها خدمة الشركة السحابية وفق شروطها. ظهرت خطة Plus بسعر 11 دولارًا شهريًا في 18 ديسمبر 2026.",
          "لا يذكر المطوّر أن البرنامج المستضاف ذاتيًا يعمل دون اتصال تمامًا.",
          "يشترط الترخيصان الالتزام بالقانون عند استخدام المخرجات. لا تستنسخ صوت شخص حقيقي دون موافقته.",
          "توزيع البرنامج أو منتج مبني عليه يفرض التزامات نسبة، منها عبارة \"Built with Fish Audio\".",
          "يسمّي الترخيص 39 AI, INC.، بينما تسمّي شروط الموقع Hanabi AI Inc. المسجلة في Delaware."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fish Speech مقارنة بالبدائل",
        "content": [
          "تولّد الأدوات الأربع الكلام على عتادك الخاص."
        ],
        "columns": [
          "الأداة",
          "اخترها عندما",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "Fish Speech",
            "اخترها عندما": "لديك بطاقة كبيرة وتريد الاستنساخ",
            "السعر": "مجاني مع قيود"
          },
          {
            "الأداة": "[XTTS v2](/ar/power-local-llm/xtts-v2-review)",
            "اخترها عندما": "تريد نموذج استنساخ أصغر",
            "السعر": "مجاني مع قيود"
          },
          {
            "الأداة": "[Voicebox](/ar/power-local-llm/voicebox-review)",
            "اخترها عندما": "تريد تطبيق سطح مكتب للأصوات",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Piper](/ar/power-local-llm/piper-tts-review)",
            "اخترها عندما": "تحتاج إلى نطق سريع على عتاد متواضع",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل Fish Speech مفتوح المصدر؟",
            "a": "الشيفرة والأوزان متاحة، لكن التراخيص تقيّد الاستخدام التجاري، فليس مفتوح المصدر بالمعنى المعتاد."
          },
          {
            "q": "هل يعمل على Mac؟",
            "a": "يذكر الدليل Linux و WSL. لنموذج S2-Pro وضع CPU، لكن macOS غير مدرج ضمن الأنظمة المدعومة."
          },
          {
            "q": "هل يوجد مثبّت لنظام Windows؟",
            "a": "لم نعثر على مثبّت لسطح المكتب. الطريقة الموثقة على Windows هي WSL."
          },
          {
            "q": "هل fish.audio هو الشيء نفسه؟",
            "a": "هو خدمة الشركة المستضافة بخطط وأرصدة، وتختلف عن تشغيل النماذج بنفسك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الحكم",
        "content": [
          "Fish Speech خيار لمن يملك بالفعل بطاقة NVIDIA كبيرة ويريد التحكم في توليد الصوت.",
          "التحفظات: متطلبات عتاد ثقيلة، وإعداد من سطر الأوامر، وأحدث نموذج تجريبي، وعلى الشركات قراءة الترخيص قبل الاستخدام."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[GitHub README](https://github.com/fishaudio/fish-speech) — الميزات والنماذج.",
          "[LICENSE](https://github.com/fishaudio/fish-speech/blob/main/LICENSE) — شروط الشيفرة و Drama 3.",
          "[S2-Pro licence](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md) — شروط أوزان S2-Pro.",
          "[speech.fish.audio](https://speech.fish.audio/install/) — التثبيت وذاكرة GPU.",
          "[Releases](https://github.com/fishaudio/fish-speech/releases) — الإصدارات.",
          "[Terms](https://fish.audio/terms) — الشركة والقانون الحاكم.",
          "[Plans](https://fish.audio/plan/) — أسعار الخدمة."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[تحويل النص محليًا على بطاقات NVIDIA](/ar/power-local-llm/best-local-tts-nvidia-gpu) — أي نموذج صوت يناسب بطاقتك.",
          "[مقارنة تطبيقات الصوت المحلية](/ar/power-local-llm/local-llm-voice-audio-compared) — الميزات جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-18",
    "dateModified": "2026-12-18",
    "next_refresh_due": "2027-06-18",
    "theme": "Overview & Reference",
    "heroImage": "/images/fish-speech-review-hero-ko.webp",
    "title": "Fish Speech 리뷰: GPU의 Fish Audio 음성 복제",
    "seoTitle": "Fish Speech 리뷰: GPU의 Fish Audio 음성 복제",
    "intro": "Fish Speech는 음성 복제를 지원하는 텍스트 음성 변환 프로젝트로, 모델을 자신의 GPU에서 실행할 수 있습니다. 필요한 하드웨어, 라이선스 범위, 호스팅 서비스 Fish Audio와의 차이, 대안을 설명합니다.",
    "metaDescription": "Fish Audio에 따르면 Fish Speech는 10~30초 음성으로 내 GPU에서 목소리를 복제합니다. 필요 VRAM, 설치 단계, 라이선스와 대안을 정리했습니다.",
    "twitterDescription": "Fish Speech 리뷰: 개발사에 따르면 10~30초의 참조 음성이면 내 GPU에서 목소리를 복제할 수 있습니다. 하드웨어, 설치, 라이선스 조건.",
    "audience": "NVIDIA GPU를 갖고 자체 하드웨어에서 음성을 생성하려는 개발자와 취미 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "fish speech review",
    "targetKeywords": [
      "fish speech 리뷰",
      "fish speech 로컬",
      "로컬 음성 복제",
      "fish audio s2 pro vram",
      "fish speech 라이선스"
    ],
    "current_models_mentioned": [
      "Fish Audio Drama 3",
      "Fish Audio S2-Pro"
    ],
    "current_hardware_mentioned": [
      "NVIDIA GPU 24 GB",
      "NVIDIA GPU 48 GB"
    ],
    "leadAnswerBlock": "**개발사 Fish Audio에 따르면 Fish Speech는 S2-Pro 모델로 10~30초의 참조 음성으로 내 GPU에서 목소리를 복제할 수 있습니다.** 모델을 내려받아 쓰는 텍스트 음성 변환 프로젝트이며, fish.audio 웹사이트는 별도의 클라우드 서비스입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "Fish Speech를 가정과 업무에서 쓸 수 있습니까?",
        "answer": "가능합니다. 개발사에 따르면 S2-Pro는 10~30초의 참조 음성만으로 내 GPU에서 목소리를 재현합니다. 가정에서는 메모리가 큰 GPU가 필요하고, 업무에 쓰려면 먼저 라이선스를 확인하세요. 현행 두 모델의 조건이 다릅니다.",
        "bullets": [
          "S2-Pro는 24GB 이상, Drama 3는 48GB 이상의 GPU 메모리가 필요합니다.",
          "데스크톱 설치 프로그램은 찾지 못했으며 Python 또는 Docker로 설치합니다.",
          "다른 사람의 목소리를 복제하려면 본인의 동의가 필요합니다."
        ],
        "updatedDate": "2026-12-18"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "Fish Speech 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-fish-speech"
      },
      {
        "label": "모델과 라이선스",
        "anchor": "models"
      },
      {
        "label": "Fish Speech 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "활용 예시",
        "anchor": "usage-examples"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "데이터와 제한",
        "anchor": "privacy"
      },
      {
        "label": "대체 도구",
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
            "text": "Fish Speech는 자체 하드웨어에서 실행할 수 있는 음성 합성 및 음성 복제 프로젝트입니다."
          },
          {
            "type": "plain-terms",
            "text": "글과 짧은 목소리 견본을 주면 컴퓨터가 비슷한 목소리로 읽어 줍니다."
          }
        ],
        "items": [
          "Linux 또는 WSL에서 로컬로 실행하며 웹 화면과 API 서버를 제공합니다.",
          "개발자에 따르면 S2-Pro는 10~30초 음성으로 음색을 재현합니다.",
          "Drama 3와 S2-Pro는 라이선스 조건이 다릅니다.",
          "fish.audio 웹사이트는 별도의 유료 클라우드 서비스입니다.",
          "최신 Drama 3는 사전 릴리스로 표시되어 있습니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 테스트하지 않았습니다. 이 리뷰는 저장소, 라이선스, 문서를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Fish Speech 받기",
        "content": [
          "**Fish Speech는 명령줄 또는 Docker로 설치합니다.**"
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[fish.audio](https://fish.audio)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 fish-speech](https://github.com/fishaudio/fish-speech)"
          },
          {
            "항목": "설치 안내",
            "링크": "[speech.fish.audio](https://speech.fish.audio/install/)"
          },
          {
            "항목": "모델 가중치",
            "링크": "[Hugging Face의 Fish Audio](https://huggingface.co/fishaudio)"
          },
          {
            "항목": "개인정보 처리방침(클라우드)",
            "링크": "[Fish Audio 개인정보 처리방침](https://fish.audio/privacy)"
          }
        ],
        "note": "설치 안내에는 Linux와 WSL이 명시되어 있습니다. 가중치는 Hugging Face에서 한 번 내려받습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "Fish Speech"
        ],
        "rows": [
          {
            "항목": "버전",
            "Fish Speech": "v3.0.0-beta(사전 릴리스, 2026년 10월 13일)"
          },
          {
            "항목": "최종 업데이트",
            "Fish Speech": "2026년 10월 29일"
          },
          {
            "항목": "유형",
            "Fish Speech": "음성 합성과 음성 복제"
          },
          {
            "항목": "플랫폼",
            "Fish Speech": "Linux 또는 WSL"
          },
          {
            "항목": "GPU 메모리",
            "Fish Speech": "24GB(S2-Pro) 또는 48GB(Drama 3)"
          },
          {
            "항목": "가격",
            "Fish Speech": "자체 호스팅 무료, 라이선스 제한 있음"
          },
          {
            "항목": "회사 소재지",
            "Fish Speech": "미국"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-fish-speech",
        "title": "Fish Speech가 하는 일",
        "content": [
          "**Fish Speech는 글을 음성으로 바꾸고 참조 녹음을 바탕으로 목소리를 흉내 냅니다.** 한 글 안의 여러 화자와 자연어 지시를 통한 제어를 지원합니다.",
          "개발자는 S2-Pro에 약 100개 언어, Drama 3에 약 80개 언어와 방언을 명시합니다.",
          "Drama 3는 더 새로운 모델이며 베타로 공개되었습니다. 안정 버전으로 표시된 마지막 릴리스는 훨씬 오래된 V1.5.1입니다."
        ]
      },
      "details": {
        "id": "models",
        "title": "모델과 라이선스",
        "content": [
          "**어떤 모델을 고르느냐에 따라 하드웨어와 허용 용도가 정해집니다.**"
        ],
        "columns": [
          "구분",
          "Drama 3",
          "S2-Pro"
        ],
        "rows": [
          {
            "구분": "GPU 메모리",
            "Drama 3": "48GB 이상",
            "S2-Pro": "24GB 이상"
          },
          {
            "구분": "실행 환경",
            "Drama 3": "NVIDIA 전용",
            "S2-Pro": "NVIDIA, AMD ROCm 또는 CPU"
          },
          {
            "구분": "라이선스",
            "Drama 3": "Community License",
            "S2-Pro": "Research License"
          },
          {
            "구분": "개인·연구 용도",
            "Drama 3": "무료",
            "S2-Pro": "무료"
          },
          {
            "구분": "상업적 이용",
            "Drama 3": "연 매출 50만 달러 미만",
            "S2-Pro": "서면 라이선스 필요"
          },
          {
            "구분": "서비스로 제공",
            "Drama 3": "서면 라이선스 필요",
            "S2-Pro": "서면 라이선스 필요"
          }
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Fish Speech 설치 방법",
        "content": [
          "**아래 단계는 개발사의 설치 안내를 따릅니다(Linux 또는 WSL, NVIDIA GPU, S2-Pro).**"
        ],
        "numberedItems": [
          "시스템 패키지를 설치합니다: `apt install portaudio19-dev libsox-dev ffmpeg`.",
          "`git clone https://github.com/fishaudio/fish-speech` 로 저장소를 받고 해당 폴더를 엽니다.",
          "환경을 만듭니다: `conda create -n fish-speech python=3.12`, 이어서 `conda activate fish-speech`.",
          "GPU 버전을 설치합니다: `pip install --extra-index-url https://download.pytorch.org/whl/cu129 -e \".[cu129]\"`.",
          "`pip install -U \"huggingface_hub[cli]\"` 로 Hugging Face CLI를 설치하고 가중치를 받습니다: `hf download fishaudio/s2-pro --local-dir checkpoints/s2-pro`.",
          "API 서버를 내 컴퓨터에서만 실행합니다: `python tools/api_server.py --listen 127.0.0.1:8080 --llama-checkpoint-path checkpoints/s2-pro --decoder-checkpoint-path checkpoints/s2-pro/codec.pth --decoder-config-name modded_dac_vq`."
        ],
        "note": "출처: [설치 안내](https://speech.fish.audio/install/), [추론 안내](https://speech.fish.audio/inference/). 개발사 예시는 0.0.0.0에서 수신합니다. 127.0.0.1을 쓰면 서버가 이 컴퓨터 안에 머뭅니다. 웹 UI가 포함된 Docker 이미지도 안내되어 있습니다."
      },
      "usage": {
        "id": "usage-examples",
        "title": "활용 예시",
        "items": [
          "**목소리를 한 번 저장하기.** 짧은 녹음과 받아쓴 글을 `/v1/references/add` 로 보내고 `--reference_id` 로 불러옵니다.",
          "**말투 지정하기.** S2-Pro에서는 `[pause]`, `[excited]`, `[whisper]` 같은 태그로 읽는 방식이 바뀝니다.",
          "**대화 만들기.** Drama 3는 `<|speaker:0|>` 부터 `<|speaker:15|>` 까지의 화자 태그로 한 글에 여러 목소리를 씁니다.",
          "**스크립트에 연결하기.** API 서버는 `/v1/tts` 로 응답하며 WAV, PCM, MP3, Opus를 반환합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**지원하지 않는 하드웨어에서 Drama 3 실행.** NVIDIA GPU에서만 동작하며 CPU, Apple MPS, AMD ROCm은 지원하지 않습니다.",
          "**받아쓴 글 없는 참조 음성.** 복제에는 녹음의 텍스트도 필요합니다.",
          "**지원하지 않는 환경에서 `--compile` 사용.** Drama 3에서는 쓸 수 없고, Windows와 macOS도 미지원으로 안내됩니다.",
          "**bfloat16이 없는 구형 GPU.** S2-Pro에서는 `--half` 옵션을 써 보세요.",
          "**열린 서버.** 다른 컴퓨터의 접속이 필요하면 0.0.0.0으로 수신하기 전에 `--api-key` 를 설정하세요."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터와 제한",
        "content": [
          "**자체 호스팅하면 음성이 내 컴퓨터에서 생성되지만 fish.audio 웹사이트는 그렇지 않습니다.**"
        ],
        "items": [
          "fish.audio에서 사용하는 글과 음성은 회사의 클라우드에서 자체 약관에 따라 처리됩니다. 2026년 12월 18일 기준 Plus 요금제는 월 11달러였습니다.",
          "개발자는 자체 호스팅 소프트웨어가 완전히 오프라인으로 작동한다고 밝히지 않았습니다.",
          "두 라이선스 모두 결과물 이용 시 법률 준수를 요구합니다. 동의 없이 실존 인물의 목소리를 복제하지 마십시오.",
          "소프트웨어나 이를 기반으로 한 제품을 배포하면 \"Built with Fish Audio\" 표시 등의 의무가 있습니다.",
          "라이선스에는 39 AI, INC.가, 웹사이트 약관에는 델라웨어에 등록된 Hanabi AI Inc.가 명시되어 있습니다."
        ],
        "note": "가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Fish Speech와 대체 도구",
        "content": [
          "네 가지 모두 자체 하드웨어에서 음성을 생성합니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "Fish Speech",
            "이럴 때 선택": "대용량 GPU가 있고 복제를 원할 때",
            "가격": "무료, 제한 있음"
          },
          {
            "도구": "[XTTS v2](/ko/power-local-llm/xtts-v2-review)",
            "이럴 때 선택": "더 작은 복제 모델을 원할 때",
            "가격": "무료, 제한 있음"
          },
          {
            "도구": "[Voicebox](/ko/power-local-llm/voicebox-review)",
            "이럴 때 선택": "음성 작업용 데스크톱 앱을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Piper](/ko/power-local-llm/piper-tts-review)",
            "이럴 때 선택": "작은 하드웨어에서 빠른 음성이 필요할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "Fish Speech는 오픈소스입니까?",
            "a": "코드와 가중치는 공개되어 있지만 라이선스가 상업적 이용을 제한하므로 일반적인 의미의 오픈소스는 아닙니다."
          },
          {
            "q": "Mac에서 실행됩니까?",
            "a": "안내에는 Linux와 WSL이 있습니다. S2-Pro에는 CPU 모드가 있지만 macOS는 지원 시스템에 없습니다."
          },
          {
            "q": "Windows 설치 프로그램이 있습니까?",
            "a": "데스크톱 설치 프로그램을 찾지 못했습니다. Windows에서는 WSL이 문서화된 방법입니다."
          },
          {
            "q": "fish.audio도 같은 것입니까?",
            "a": "회사의 호스팅 서비스로 요금제와 크레딧 방식이며, 모델을 직접 실행하는 것과는 별개입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "Fish Speech는 이미 대용량 NVIDIA 카드를 갖고 음성 생성을 직접 관리하려는 사람을 위한 선택지입니다.",
          "유의할 점은 높은 하드웨어 요구, 명령줄 설치, 최신 모델이 베타라는 점, 업무 사용 전 라이선스 확인이 필요하다는 점입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/fishaudio/fish-speech) — 기능과 모델.",
          "[LICENSE](https://github.com/fishaudio/fish-speech/blob/main/LICENSE) — 코드와 Drama 3의 조건.",
          "[S2-Pro licence](https://huggingface.co/fishaudio/s2-pro/blob/main/LICENSE.md) — S2-Pro 가중치의 조건.",
          "[speech.fish.audio](https://speech.fish.audio/install/) — 설치와 GPU 메모리.",
          "[Releases](https://github.com/fishaudio/fish-speech/releases) — 버전.",
          "[Terms](https://fish.audio/terms) — 회사와 준거법.",
          "[Plans](https://fish.audio/plan/) — 호스팅 요금."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[NVIDIA GPU용 로컬 TTS](/ko/power-local-llm/best-local-tts-nvidia-gpu) — 내 카드에 맞는 음성 모델.",
          "[로컬 음성·오디오 앱 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 기능 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
