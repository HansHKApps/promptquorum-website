// VideoLingo Review: open-source video translation with local speech recognition (hybrid)
// Slug: videolingo-review
// Facts read 2026-12-20 from the repository (README, docs/pages/docs/start.en-US.md, releases, API) and videolingo.io (home, pricing, privacy, terms). Not hands-on tested, no network capture.
// Stale-project warning is OFF (last push 2026-12-17; latest release v3.2.0 on 2026-11-13).
// The README's affiliate link for a recommended LLM relay is deliberately NOT copied. Local translation server: docs say "a local compatible server" works, no server named, so no Ollama claim.
// Companion to: local-llm-voice-audio-compared, pyvideotrans-review, sablate-review, subtitle-edit-review (same speech-to-text / subtitles-dubbing segment)

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  en: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/videolingo-review-hero-en.webp",
    "title": "VideoLingo Review: Video Translation with Local Speech Recognition",
    "seoTitle": "VideoLingo Review: Video Translation, Local Speech",
    "intro": "VideoLingo is an open-source tool that turns a video into bilingual subtitles and, optionally, a dubbed version. Speech recognition runs on your computer by default; translation and most dubbing voices go through AI services you choose. This review covers setup, which steps stay local, what leaves your machine and what to compare.",
    "metaDescription": "VideoLingo is an Apache-2.0 video translation tool with bilingual subtitles and optional dubbing. Local speech recognition, data flow, setup.",
    "twitterDescription": "VideoLingo review: open-source video translation with local speech recognition and your choice of AI services. Sources checked, not hands-on tested.",
    "audience": "Video creators and translators who want bilingual subtitles or dubbing, and who can run a script-based setup and connect an AI service.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "videolingo review",
    "targetKeywords": [
      "videolingo review",
      "video translation software",
      "bilingual subtitles generator",
      "ai video dubbing open source",
      "local speech recognition video"
    ],
    "current_models_mentioned": [
      "qwen3-asr",
      "qwen3-forcedaligner"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VideoLingo is an open-source pipeline from video to bilingual subtitles and optional dubbing, with speech recognition running locally by default.** It is a hybrid: translation needs an OpenAI-compatible model endpoint you provide, and most dubbing voices are online services. This review is based on the repository, documentation and website, not on hands-on testing.",
    "quickAnswerTop": {
      "en": {
        "question": "Does VideoLingo run fully locally?",
        "answer": "Not by default. Speech recognition is local, but translation needs an OpenAI-compatible endpoint. The documentation says a local compatible server can be used without naming one, and PromptQuorum did not verify a local setup.",
        "bullets": [
          "Apache-2.0 licence, free to run; the AI services you connect bill you directly.",
          "Runs on Windows, macOS and Linux; the interface opens in your browser.",
          "The website also sells a separate hosted version with its own plans."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get VideoLingo",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-videolingo"
      },
      {
        "label": "What Runs Locally",
        "anchor": "local-setup"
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
            "text": "VideoLingo is an open-source tool that translates videos into bilingual subtitles and optional dubbing."
          },
          {
            "type": "plain-terms",
            "text": "You give it a video, it writes out what is said, translates the lines, lays out the subtitles and can add a spoken translation."
          }
        ],
        "items": [
          "The steps are: download or import a video, transcribe, split subtitles, translate, optionally dub.",
          "Speech recognition uses Qwen3-ASR with Qwen3-ForcedAligner on your machine; ElevenLabs and MAI-Transcribe-2 are cloud options.",
          "Dubbing voices: GPT-SoVITS runs locally; OpenAI, Fish Audio, SiliconFlow and Edge TTS are online.",
          "Version 3.2.0 was released on 13 November 2026.",
          "A local HTTP API lets scripts use the same pipeline."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get VideoLingo",
        "content": [
          "**On Windows, download the release's source ZIP, extract it and double-click `OneKeyStart.bat`; on macOS and Linux, clone the repository and run `uv run start.py`.** The first run installs what it needs and opens VideoLingo in your browser, where you enter your translation endpoint, key and model in the sidebar."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[videolingo.io](https://videolingo.io)"
          },
          {
            "Item": "Source code",
            "Link": "[VideoLingo on GitHub](https://github.com/Huanshere/VideoLingo)"
          },
          {
            "Item": "Windows",
            "Link": "[Latest release](https://github.com/Huanshere/VideoLingo/releases/latest), then `OneKeyStart.bat`"
          },
          {
            "Item": "macOS and Linux",
            "Link": "`git clone`, then `uv run start.py`"
          },
          {
            "Item": "Documentation",
            "Link": "[Getting started guide](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md)"
          },
          {
            "Item": "Releases",
            "Link": "[GitHub Releases](https://github.com/Huanshere/VideoLingo/releases)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Website privacy policy](https://videolingo.io/en/privacy)"
          }
        ],
        "note": "There is no signed installer: GitHub Releases attach no files, and the Windows route is a script inside the source ZIP. macOS and Linux need a terminal. The first run needs internet access and downloads several GB of speech models. The privacy policy link is the website's and covers its hosted service."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "VideoLingo"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "VideoLingo": "3.2.0"
          },
          {
            "Attribute": "Last updated",
            "VideoLingo": "17 December 2026"
          },
          {
            "Attribute": "Licence",
            "VideoLingo": "Apache-2.0"
          },
          {
            "Attribute": "Platform",
            "VideoLingo": "Windows, macOS, Linux"
          },
          {
            "Attribute": "Speech recognition",
            "VideoLingo": "Qwen3-ASR, local by default"
          },
          {
            "Attribute": "Translation",
            "VideoLingo": "OpenAI-compatible endpoint you choose"
          },
          {
            "Attribute": "Dubbing",
            "VideoLingo": "Optional; local or online voices"
          },
          {
            "Attribute": "Local HTTP API",
            "VideoLingo": "Yes"
          },
          {
            "Attribute": "Price",
            "VideoLingo": "Free; connected AI services bill you"
          },
          {
            "Attribute": "Maintainer",
            "VideoLingo": "Individual (GitHub user Huanshere)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-videolingo",
        "title": "What VideoLingo Does",
        "content": [
          "**VideoLingo combines speech recognition, subtitle translation, subtitle splitting and dubbing in one browser interface.** It writes subtitle files and can produce a subtitled or dubbed video. It can also fetch a video from YouTube with yt-dlp, or take your own SRT file.",
          "Translation uses a terminology list (yours plus AI-generated), a direct translation pass with optional reflection and rewriting, and subtitle splitting with length limits. You can pause, resume or stop at each step. The README names eight input languages; dubbing languages depend on the voice engine.",
          "The website videolingo.io also offers a hosted version with its own plans. This review covers the open-source program you run yourself."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "What Runs Locally",
        "content": [
          "**Speech recognition is the local part; translation and most voices depend on the services you connect.**",
          "On Windows and Linux an NVIDIA GPU is the documented fast path; Apple Silicon uses MLX on macOS 14 or newer. CPU-only runs work but are slow, and the documentation suggests the smaller 0.6B model. It states no RAM or VRAM figure."
        ],
        "columns": [
          "Step",
          "Where it runs"
        ],
        "rows": [
          {
            "Step": "Speech recognition",
            "Where it runs": "Local (Qwen3-ASR); cloud options exist"
          },
          {
            "Step": "Translation",
            "Where it runs": "Your OpenAI-compatible endpoint"
          },
          {
            "Step": "Local translation model",
            "Where it runs": "Allowed per docs; not verified here"
          },
          {
            "Step": "Dubbing with GPT-SoVITS",
            "Where it runs": "Local; Chinese and English only"
          },
          {
            "Step": "Dubbing, other voices",
            "Where it runs": "Online services (OpenAI, Fish Audio, Edge TTS)"
          },
          {
            "Step": "Video download",
            "Where it runs": "Online, via yt-dlp"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**What leaves your machine depends on the engines you pick.** PromptQuorum did not inspect the traffic."
        ],
        "items": [
          "Local recognition keeps the audio on your computer; the models download from Hugging Face on first use.",
          "Translation sends the subtitle text to the endpoint you set: a local server keeps it on your machine, a cloud provider receives it.",
          "ElevenLabs and MAI-Transcribe-2 receive the audio; the README says this may incur charges.",
          "Dubbing sends the translated lines to the voice service; the documentation says Edge TTS needs network access.",
          "The README lists limits: background noise and mixed-language speech can hurt recognition, dubbing timing is not guaranteed and speakers do not get separate voices.",
          "The website's privacy policy covers the hosted service, not the program you run; it says uploads are deleted after 30 days and names Cloudflare and Together AI as providers."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VideoLingo vs. Alternatives",
        "content": [
          "These also turn spoken video into subtitles or translations."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "VideoLingo",
            "Pick it when": "You want bilingual subtitles and optional dubbing with local recognition",
            "Price": "Free"
          },
          {
            "Tool": "[pyVideoTrans](/power-local-llm/pyvideotrans-review)",
            "Pick it when": "You want one tool with many engine choices",
            "Price": "Free"
          },
          {
            "Tool": "[Sablate](/power-local-llm/sablate-review)",
            "Pick it when": "You want a desktop subtitle tool that burns captions in",
            "Price": "Free tier, paid Pro"
          },
          {
            "Tool": "[Subtitle Edit](/power-local-llm/subtitle-edit-review)",
            "Pick it when": "You want a subtitle editor with optional local transcription",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is VideoLingo free?",
            "a": "The code is free to run. You pay the AI services you connect, and the hosted version on the website has separate plans."
          },
          {
            "q": "Does it need a GPU?",
            "a": "An NVIDIA GPU is the documented fast path on Windows and Linux. CPU-only works but is slow, and the documentation suggests the smaller 0.6B model."
          },
          {
            "q": "Can it use Ollama?",
            "a": "The documentation only says a local OpenAI-compatible server can be used and the key field must not be empty. It names no server and requires structured JSON output, so PromptQuorum cannot confirm that a particular local model works."
          },
          {
            "q": "Can I translate without dubbing?",
            "a": "Yes. Dubbing is optional, and you can import your own SRT file for translation."
          },
          {
            "q": "Does it have a desktop app?",
            "a": "No. It opens a local web interface in your browser; a local HTTP API is available for scripts."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "VideoLingo suits people who want bilingual subtitles, and optionally dubbing, with speech recognition on their own computer and who can supply a translation endpoint.",
          "The reservations: translation and most voices are online unless you set up local servers, the model downloads are large, setup is a script rather than a signed installer, and PromptQuorum has not tested translation or dubbing quality."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[GitHub README](https://github.com/Huanshere/VideoLingo) — features, install steps, limits and licence.",
          "[Getting started guide](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md) — endpoint setup, recognition and hardware.",
          "[Release 3.2.0](https://github.com/Huanshere/VideoLingo/releases/tag/v3.2.0) — version and release notes.",
          "[Website](https://videolingo.io) — hosted service.",
          "[Privacy policy](https://videolingo.io/en/privacy) — data handling of the hosted service.",
          "[Terms of service](https://videolingo.io/en/terms) — governing law."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Local Voice and Speech Tools Compared](/power-local-llm/local-llm-voice-audio-compared) — text-to-speech, speech-to-text and voice agents side by side.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    }
  },
  de: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/videolingo-review-hero-de.webp",
    "title": "VideoLingo Test: Videoübersetzung mit lokaler Spracherkennung",
    "seoTitle": "VideoLingo Test: Videoübersetzung, lokale Sprache",
    "intro": "VideoLingo ist ein Open-Source-Werkzeug, das aus einem Video zweisprachige Untertitel und auf Wunsch eine vertonte Fassung macht. Die Spracherkennung läuft standardmäßig auf Ihrem Rechner; Übersetzung und die meisten Sprecherstimmen laufen über KI-Dienste Ihrer Wahl. Dieser Test behandelt Einrichtung, lokale Schritte, abfließende Daten und Alternativen.",
    "metaDescription": "VideoLingo übersetzt Videos mit zweisprachigen Untertiteln und optionaler Vertonung (Apache-2.0). Lokale Spracherkennung, Datenfluss, Setup, Alternativen.",
    "twitterDescription": "VideoLingo im Test: quelloffene Videoübersetzung mit lokaler Spracherkennung und KI-Diensten Ihrer Wahl. Quellen geprüft, nicht selbst getestet.",
    "audience": "Videoproduzenten und Übersetzer, die zweisprachige Untertitel oder Vertonung wollen und ein skriptbasiertes Setup samt KI-Dienst einrichten können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "videolingo review",
    "targetKeywords": [
      "videolingo test",
      "videoübersetzung software",
      "zweisprachige untertitel generator",
      "ki vertonung open source",
      "lokale spracherkennung video"
    ],
    "current_models_mentioned": [
      "qwen3-asr",
      "qwen3-forcedaligner"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VideoLingo ist eine quelloffene Pipeline vom Video zu zweisprachigen Untertiteln und optionaler Vertonung; die Spracherkennung läuft standardmäßig lokal.** Es ist ein Hybrid: Die Übersetzung braucht einen OpenAI-kompatiblen Modell-Endpunkt, den Sie stellen, und die meisten Stimmen sind Online-Dienste. Dieser Test beruht auf Repository, Dokumentation und Website, nicht auf eigenen Praxistests.",
    "quickAnswerTop": {
      "de": {
        "question": "Läuft VideoLingo vollständig lokal?",
        "answer": "Nicht standardmäßig. Die Spracherkennung ist lokal, die Übersetzung braucht aber einen OpenAI-kompatiblen Endpunkt. Laut Dokumentation geht auch ein lokaler kompatibler Server, ohne einen zu nennen; PromptQuorum hat kein lokales Setup überprüft.",
        "bullets": [
          "Apache-2.0-Lizenz, kostenlos nutzbar; angebundene KI-Dienste rechnen direkt mit Ihnen ab.",
          "Läuft unter Windows, macOS und Linux; die Oberfläche öffnet sich im Browser.",
          "Die Website verkauft zusätzlich eine eigene gehostete Version mit eigenen Tarifen."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "VideoLingo holen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-videolingo"
      },
      {
        "label": "Was lokal läuft",
        "anchor": "local-setup"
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
            "text": "VideoLingo ist ein quelloffenes Werkzeug, das Videos in zweisprachige Untertitel und optionale Vertonung übersetzt."
          },
          {
            "type": "plain-terms",
            "text": "Sie geben ein Video hinein, es schreibt mit, was gesagt wird, übersetzt die Zeilen, setzt die Untertitel und kann eine gesprochene Übersetzung ergänzen."
          }
        ],
        "items": [
          "Die Schritte: Video laden oder importieren, transkribieren, Untertitel teilen, übersetzen, optional vertonen.",
          "Die Spracherkennung nutzt Qwen3-ASR mit Qwen3-ForcedAligner auf Ihrem Rechner; ElevenLabs und MAI-Transcribe-2 sind Cloud-Optionen.",
          "Stimmen für die Vertonung: GPT-SoVITS läuft lokal; OpenAI, Fish Audio, SiliconFlow und Edge TTS sind online.",
          "Version 3.2.0 erschien am 13. November 2026.",
          "Eine lokale HTTP-API lässt Skripte dieselbe Pipeline nutzen."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "VideoLingo holen",
        "content": [
          "**Unter Windows laden Sie das Quell-ZIP der Version herunter, entpacken es und starten `OneKeyStart.bat` per Doppelklick; unter macOS und Linux klonen Sie das Repository und führen `uv run start.py` aus.** Beim ersten Start wird alles Nötige installiert und VideoLingo im Browser geöffnet; dort tragen Sie in der Seitenleiste Endpunkt, Schlüssel und Modell für die Übersetzung ein."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[videolingo.io](https://videolingo.io)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[VideoLingo auf GitHub](https://github.com/Huanshere/VideoLingo)"
          },
          {
            "Angebot": "Windows",
            "Link": "[Neueste Version](https://github.com/Huanshere/VideoLingo/releases/latest), dann `OneKeyStart.bat`"
          },
          {
            "Angebot": "macOS und Linux",
            "Link": "`git clone`, dann `uv run start.py`"
          },
          {
            "Angebot": "Dokumentation",
            "Link": "[Einstiegsanleitung](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md)"
          },
          {
            "Angebot": "Versionen",
            "Link": "[GitHub Releases](https://github.com/Huanshere/VideoLingo/releases)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung der Website](https://videolingo.io/en/privacy)"
          }
        ],
        "note": "Es gibt keinen signierten Installer: Die GitHub Releases enthalten keine Dateien, und der Windows-Weg ist ein Skript im Quell-ZIP. Unter macOS und Linux brauchen Sie ein Terminal. Der erste Start braucht Internet und lädt mehrere GB Sprachmodelle herunter. Die verlinkte Datenschutzerklärung gehört zur Website und gilt für deren gehosteten Dienst."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "VideoLingo"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "VideoLingo": "3.2.0"
          },
          {
            "Merkmal": "Letztes Update",
            "VideoLingo": "17. Dezember 2026"
          },
          {
            "Merkmal": "Lizenz",
            "VideoLingo": "Apache-2.0"
          },
          {
            "Merkmal": "Plattform",
            "VideoLingo": "Windows, macOS, Linux"
          },
          {
            "Merkmal": "Spracherkennung",
            "VideoLingo": "Qwen3-ASR, standardmäßig lokal"
          },
          {
            "Merkmal": "Übersetzung",
            "VideoLingo": "OpenAI-kompatibler Endpunkt Ihrer Wahl"
          },
          {
            "Merkmal": "Vertonung",
            "VideoLingo": "Optional; lokale oder Online-Stimmen"
          },
          {
            "Merkmal": "Lokale HTTP-API",
            "VideoLingo": "Ja"
          },
          {
            "Merkmal": "Preis",
            "VideoLingo": "Kostenlos; angebundene KI-Dienste kosten"
          },
          {
            "Merkmal": "Betreuer",
            "VideoLingo": "Einzelperson (GitHub-Nutzer Huanshere)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-videolingo",
        "title": "Was VideoLingo kann",
        "content": [
          "**VideoLingo vereint Spracherkennung, Untertitelübersetzung, Untertitelteilung und Vertonung in einer Browseroberfläche.** Es schreibt Untertiteldateien und kann ein Video mit Untertiteln oder Vertonung erzeugen. Es kann außerdem ein YouTube-Video per yt-dlp laden oder Ihre eigene SRT-Datei übernehmen.",
          "Die Übersetzung nutzt eine Terminologieliste (eigene plus KI-erzeugte), einen direkten Übersetzungsdurchgang mit optionaler Reflexion und Umformulierung sowie eine Untertitelteilung mit Längenlimits. Sie können jeden Schritt pausieren, fortsetzen oder stoppen. Die README nennt acht Eingabesprachen; die Sprachen der Vertonung hängen von der Stimm-Engine ab.",
          "Die Website videolingo.io bietet außerdem eine gehostete Version mit eigenen Tarifen an. Dieser Test behandelt das Open-Source-Programm, das Sie selbst ausführen."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Was lokal läuft",
        "content": [
          "**Die Spracherkennung ist der lokale Teil; Übersetzung und die meisten Stimmen hängen von den angebundenen Diensten ab.**",
          "Unter Windows und Linux gilt eine NVIDIA-GPU als dokumentierter schneller Weg; Apple Silicon nutzt MLX ab macOS 14. Reiner CPU-Betrieb funktioniert, ist aber langsam, und die Dokumentation empfiehlt das kleinere 0.6B-Modell. Angaben zu RAM oder VRAM macht sie nicht."
        ],
        "columns": [
          "Schritt",
          "Wo er läuft"
        ],
        "rows": [
          {
            "Schritt": "Spracherkennung",
            "Wo er läuft": "Lokal (Qwen3-ASR); Cloud-Optionen vorhanden"
          },
          {
            "Schritt": "Übersetzung",
            "Wo er läuft": "Ihr OpenAI-kompatibler Endpunkt"
          },
          {
            "Schritt": "Lokales Übersetzungsmodell",
            "Wo er läuft": "Laut Doku erlaubt; hier nicht geprüft"
          },
          {
            "Schritt": "Vertonung mit GPT-SoVITS",
            "Wo er läuft": "Lokal; nur Chinesisch und Englisch"
          },
          {
            "Schritt": "Vertonung, andere Stimmen",
            "Wo er läuft": "Online (OpenAI, Fish Audio, Edge TTS)"
          },
          {
            "Schritt": "Video-Download",
            "Wo er läuft": "Online, per yt-dlp"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Was Ihren Rechner verlässt, hängt von den gewählten Engines ab.** PromptQuorum hat den Datenverkehr nicht untersucht."
        ],
        "items": [
          "Die lokale Erkennung belässt das Audio auf Ihrem Rechner; die Modelle werden beim ersten Einsatz von Hugging Face geladen.",
          "Die Übersetzung sendet den Untertiteltext an den eingestellten Endpunkt: Ein lokaler Server behält ihn auf Ihrem Rechner, ein Cloud-Anbieter erhält ihn.",
          "ElevenLabs und MAI-Transcribe-2 erhalten das Audio; laut README können dabei Kosten entstehen.",
          "Die Vertonung sendet die übersetzten Zeilen an den Stimmdienst; laut Dokumentation braucht Edge TTS eine Netzwerkverbindung.",
          "Die README nennt Grenzen: Hintergrundgeräusche und gemischtsprachige Sprache können die Erkennung stören, das Timing der Vertonung ist nicht garantiert, und Sprecher erhalten keine getrennten Stimmen.",
          "Die Datenschutzerklärung der Website betrifft den gehosteten Dienst, nicht das Programm, das Sie ausführen; sie nennt eine Löschung der Uploads nach 30 Tagen sowie Cloudflare und Together AI als Dienstleister."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VideoLingo im Vergleich",
        "content": [
          "Diese Werkzeuge machen ebenfalls aus gesprochenem Video Untertitel oder Übersetzungen."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "VideoLingo",
            "Sinnvoll, wenn": "Sie zweisprachige Untertitel und optionale Vertonung mit lokaler Erkennung wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[pyVideoTrans](/de/power-local-llm/pyvideotrans-review)",
            "Sinnvoll, wenn": "Sie ein Werkzeug mit vielen Engine-Optionen wollen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Sablate](/de/power-local-llm/sablate-review)",
            "Sinnvoll, wenn": "Sie ein Desktop-Werkzeug wollen, das Untertitel ins Bild einbrennt",
            "Preis": "Gratisstufe, Pro kostenpflichtig"
          },
          {
            "Werkzeug": "[Subtitle Edit](/de/power-local-llm/subtitle-edit-review)",
            "Sinnvoll, wenn": "Sie einen Untertitel-Editor mit optionaler lokaler Transkription wollen",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist VideoLingo kostenlos?",
            "a": "Der Code ist kostenlos nutzbar. Sie bezahlen die angebundenen KI-Dienste, und die gehostete Version der Website hat eigene Tarife."
          },
          {
            "q": "Braucht es eine GPU?",
            "a": "Unter Windows und Linux gilt eine NVIDIA-GPU als dokumentierter schneller Weg. Reiner CPU-Betrieb funktioniert, ist aber langsam, und die Dokumentation empfiehlt das kleinere 0.6B-Modell."
          },
          {
            "q": "Geht es mit Ollama?",
            "a": "Die Dokumentation sagt nur, dass ein lokaler OpenAI-kompatibler Server möglich ist und das Schlüsselfeld nicht leer sein darf. Sie nennt keinen Server und verlangt strukturierte JSON-Ausgabe; PromptQuorum kann daher nicht bestätigen, dass ein bestimmtes lokales Modell funktioniert."
          },
          {
            "q": "Kann ich ohne Vertonung übersetzen?",
            "a": "Ja. Die Vertonung ist optional, und Sie können eine eigene SRT-Datei zur Übersetzung importieren."
          },
          {
            "q": "Gibt es eine Desktop-App?",
            "a": "Nein. Es öffnet eine lokale Weboberfläche im Browser; für Skripte gibt es eine lokale HTTP-API."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "VideoLingo passt zu Menschen, die zweisprachige Untertitel und optional eine Vertonung mit Spracherkennung auf dem eigenen Rechner wollen und einen Übersetzungs-Endpunkt bereitstellen können.",
          "Die Vorbehalte: Übersetzung und die meisten Stimmen laufen online, solange Sie keine lokalen Server einrichten, die Modell-Downloads sind groß, das Setup ist ein Skript statt eines signierten Installers, und PromptQuorum hat die Qualität von Übersetzung und Vertonung nicht getestet."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[GitHub README](https://github.com/Huanshere/VideoLingo) — Funktionen, Installation, Grenzen und Lizenz.",
          "[Einstiegsanleitung](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md) — Endpunkt-Einrichtung, Erkennung und Hardware.",
          "[Version 3.2.0](https://github.com/Huanshere/VideoLingo/releases/tag/v3.2.0) — Version und Release-Notes.",
          "[Website](https://videolingo.io) — gehosteter Dienst.",
          "[Datenschutzerklärung](https://videolingo.io/en/privacy) — Datenverarbeitung des gehosteten Dienstes.",
          "[Nutzungsbedingungen](https://videolingo.io/en/terms) — anwendbares Recht."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Lokale Sprach- und Audio-Tools im Vergleich](/de/power-local-llm/local-llm-voice-audio-compared) — Text-to-Speech, Speech-to-Text und Sprach-Agenten nebeneinander.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere lokale KI-Werkzeuge."
        ]
      }
    }
  },
  es: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/videolingo-review-hero-es.webp",
    "title": "Análisis de VideoLingo: traducción de vídeo con reconocimiento de voz local",
    "seoTitle": "VideoLingo: traducción de vídeo con voz en local, análisis",
    "intro": "VideoLingo es una herramienta de código abierto que convierte un vídeo en subtítulos bilingües y, si quieres, en una versión doblada. El reconocimiento de voz se ejecuta por defecto en tu ordenador; la traducción y la mayoría de las voces de doblaje pasan por servicios de IA que eliges tú. Este análisis cubre la instalación, qué pasos son locales, qué sale de tu equipo y qué comparar.",
    "metaDescription": "VideoLingo traduce vídeos con subtítulos bilingües y doblaje opcional (Apache-2.0). Reconocimiento de voz local, flujo de datos, instalación, alternativas.",
    "twitterDescription": "Análisis de VideoLingo: traducción de vídeo de código abierto con reconocimiento de voz local y servicios de IA a tu elección. Fuentes revisadas, sin prueba práctica.",
    "audience": "Creadores de vídeo y traductores que quieren subtítulos bilingües o doblaje y pueden hacer una instalación basada en scripts y conectar un servicio de IA.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "videolingo review",
    "targetKeywords": [
      "análisis videolingo",
      "software de traducción de vídeo",
      "generador de subtítulos bilingües",
      "doblaje con ia código abierto",
      "reconocimiento de voz local vídeo"
    ],
    "current_models_mentioned": [
      "qwen3-asr",
      "qwen3-forcedaligner"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VideoLingo es una cadena de código abierto que va del vídeo a subtítulos bilingües y doblaje opcional, con reconocimiento de voz local por defecto.** Es un híbrido: la traducción necesita un punto de acceso compatible con OpenAI que pones tú, y la mayoría de las voces son servicios en línea. Este análisis se basa en el repositorio, la documentación y la web, no en pruebas prácticas.",
    "quickAnswerTop": {
      "es": {
        "question": "¿VideoLingo funciona del todo en local?",
        "answer": "No por defecto. El reconocimiento de voz es local, pero la traducción necesita un punto de acceso compatible con OpenAI. La documentación dice que sirve un servidor compatible local, sin nombrar ninguno; PromptQuorum no verificó una configuración local.",
        "bullets": [
          "Licencia Apache-2.0, uso gratuito; los servicios de IA que conectes te facturan directamente.",
          "Funciona en Windows, macOS y Linux; la interfaz se abre en el navegador.",
          "La web también vende una versión alojada aparte, con sus propios planes."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtener VideoLingo",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-videolingo"
      },
      {
        "label": "Qué se ejecuta en local",
        "anchor": "local-setup"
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
            "text": "VideoLingo es una herramienta de código abierto que traduce vídeos a subtítulos bilingües y doblaje opcional."
          },
          {
            "type": "plain-terms",
            "text": "Le das un vídeo, transcribe lo que se dice, traduce las líneas, maqueta los subtítulos y puede añadir una traducción hablada."
          }
        ],
        "items": [
          "Los pasos: descargar o importar un vídeo, transcribir, dividir subtítulos, traducir y, si quieres, doblar.",
          "El reconocimiento de voz usa Qwen3-ASR con Qwen3-ForcedAligner en tu equipo; ElevenLabs y MAI-Transcribe-2 son opciones en la nube.",
          "Voces de doblaje: GPT-SoVITS se ejecuta en local; OpenAI, Fish Audio, SiliconFlow y Edge TTS son en línea.",
          "La versión 3.2.0 salió el 13 de noviembre de 2026.",
          "Una API HTTP local permite que los scripts usen la misma cadena."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtener VideoLingo",
        "content": [
          "**En Windows, descarga el ZIP de código fuente de la versión, extráelo y haz doble clic en `OneKeyStart.bat`; en macOS y Linux, clona el repositorio y ejecuta `uv run start.py`.** La primera ejecución instala lo necesario y abre VideoLingo en el navegador, donde introduces en la barra lateral el punto de acceso, la clave y el modelo de traducción."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[videolingo.io](https://videolingo.io)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[VideoLingo en GitHub](https://github.com/Huanshere/VideoLingo)"
          },
          {
            "Elemento": "Windows",
            "Enlace": "[Última versión](https://github.com/Huanshere/VideoLingo/releases/latest), luego `OneKeyStart.bat`"
          },
          {
            "Elemento": "macOS y Linux",
            "Enlace": "`git clone`, luego `uv run start.py`"
          },
          {
            "Elemento": "Documentación",
            "Enlace": "[Guía de inicio](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[GitHub Releases](https://github.com/Huanshere/VideoLingo/releases)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad del sitio](https://videolingo.io/en/privacy)"
          }
        ],
        "note": "No hay instalador firmado: las versiones de GitHub no adjuntan archivos y la vía de Windows es un script dentro del ZIP de código fuente. macOS y Linux requieren una terminal. La primera ejecución necesita internet y descarga varios GB de modelos de voz. El enlace de privacidad es el del sitio y cubre su servicio alojado."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "VideoLingo"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "VideoLingo": "3.2.0"
          },
          {
            "Atributo": "Última actualización",
            "VideoLingo": "17 de diciembre de 2026"
          },
          {
            "Atributo": "Licencia",
            "VideoLingo": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "VideoLingo": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Reconocimiento de voz",
            "VideoLingo": "Qwen3-ASR, local por defecto"
          },
          {
            "Atributo": "Traducción",
            "VideoLingo": "Punto de acceso compatible con OpenAI a tu elección"
          },
          {
            "Atributo": "Doblaje",
            "VideoLingo": "Opcional; voces locales o en línea"
          },
          {
            "Atributo": "API HTTP local",
            "VideoLingo": "Sí"
          },
          {
            "Atributo": "Precio",
            "VideoLingo": "Gratis; los servicios de IA conectados cobran"
          },
          {
            "Atributo": "Responsable",
            "VideoLingo": "Persona individual (usuario de GitHub Huanshere)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-videolingo",
        "title": "Qué hace VideoLingo",
        "content": [
          "**VideoLingo reúne reconocimiento de voz, traducción de subtítulos, división de subtítulos y doblaje en una sola interfaz de navegador.** Genera archivos de subtítulos y puede producir un vídeo subtitulado o doblado. También puede descargar un vídeo de YouTube con yt-dlp o usar tu propio archivo SRT.",
          "La traducción usa una lista de terminología (la tuya más la generada por IA), una pasada de traducción directa con reflexión y reescritura opcionales, y una división de subtítulos con límites de longitud. Puedes pausar, reanudar o detener en cada paso. El README nombra ocho idiomas de entrada; los idiomas de doblaje dependen del motor de voz.",
          "La web videolingo.io también ofrece una versión alojada con sus propios planes. Este análisis trata el programa de código abierto que ejecutas tú mismo."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Qué se ejecuta en local",
        "content": [
          "**El reconocimiento de voz es la parte local; la traducción y la mayoría de las voces dependen de los servicios que conectes.**",
          "En Windows y Linux una GPU NVIDIA es la vía rápida documentada; Apple Silicon usa MLX desde macOS 14. Solo con CPU funciona, pero es lento, y la documentación sugiere el modelo 0.6B, más pequeño. No indica cifras de RAM ni de VRAM."
        ],
        "columns": [
          "Paso",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Paso": "Reconocimiento de voz",
            "Dónde se ejecuta": "Local (Qwen3-ASR); hay opciones en la nube"
          },
          {
            "Paso": "Traducción",
            "Dónde se ejecuta": "Tu punto de acceso compatible con OpenAI"
          },
          {
            "Paso": "Modelo de traducción local",
            "Dónde se ejecuta": "Permitido según la doc; no verificado aquí"
          },
          {
            "Paso": "Doblaje con GPT-SoVITS",
            "Dónde se ejecuta": "Local; solo chino e inglés"
          },
          {
            "Paso": "Doblaje, otras voces",
            "Dónde se ejecuta": "En línea (OpenAI, Fish Audio, Edge TTS)"
          },
          {
            "Paso": "Descarga del vídeo",
            "Dónde se ejecuta": "En línea, con yt-dlp"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Lo que sale de tu equipo depende de los motores que elijas.** PromptQuorum no inspeccionó el tráfico de red."
        ],
        "items": [
          "El reconocimiento local mantiene el audio en tu ordenador; los modelos se descargan de Hugging Face la primera vez.",
          "La traducción envía el texto de los subtítulos al punto de acceso que configures: un servidor local lo mantiene en tu equipo, un proveedor en la nube lo recibe.",
          "ElevenLabs y MAI-Transcribe-2 reciben el audio; el README indica que puede generar cargos.",
          "El doblaje envía las líneas traducidas al servicio de voz; según la documentación, Edge TTS necesita acceso a la red.",
          "El README enumera límites: el ruido de fondo y el habla con varios idiomas pueden perjudicar el reconocimiento, la sincronía del doblaje no está garantizada y los hablantes no tienen voces separadas.",
          "La política de privacidad de la web cubre el servicio alojado, no el programa que ejecutas; dice que las subidas se borran a los 30 días y nombra a Cloudflare y Together AI como proveedores."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VideoLingo frente a alternativas",
        "content": [
          "Estas herramientas también convierten vídeo hablado en subtítulos o traducciones."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "VideoLingo",
            "Elígela si": "Quieres subtítulos bilingües y doblaje opcional con reconocimiento local",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[pyVideoTrans](/es/power-local-llm/pyvideotrans-review)",
            "Elígela si": "Quieres una herramienta con muchos motores a elegir",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Sablate](/es/power-local-llm/sablate-review)",
            "Elígela si": "Quieres una herramienta de escritorio que incruste los subtítulos",
            "Precio": "Plan gratis, Pro de pago"
          },
          {
            "Herramienta": "[Subtitle Edit](/es/power-local-llm/subtitle-edit-review)",
            "Elígela si": "Quieres un editor de subtítulos con transcripción local opcional",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿VideoLingo es gratis?",
            "a": "El código se usa gratis. Pagas los servicios de IA que conectes, y la versión alojada de la web tiene planes aparte."
          },
          {
            "q": "¿Necesita una GPU?",
            "a": "Una GPU NVIDIA es la vía rápida documentada en Windows y Linux. Solo con CPU funciona, pero es lento, y la documentación sugiere el modelo 0.6B, más pequeño."
          },
          {
            "q": "¿Puede usar Ollama?",
            "a": "La documentación solo dice que se puede usar un servidor local compatible con OpenAI y que el campo de clave no puede estar vacío. No nombra ningún servidor y exige salida JSON estructurada; por eso PromptQuorum no puede confirmar que un modelo local concreto funcione."
          },
          {
            "q": "¿Puedo traducir sin doblaje?",
            "a": "Sí. El doblaje es opcional y puedes importar tu propio archivo SRT para traducirlo."
          },
          {
            "q": "¿Tiene aplicación de escritorio?",
            "a": "No. Abre una interfaz web local en el navegador; hay una API HTTP local para scripts."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "VideoLingo encaja con quien quiere subtítulos bilingües, y opcionalmente doblaje, con reconocimiento de voz en su propio ordenador y puede aportar un punto de acceso de traducción.",
          "Las reservas: la traducción y la mayoría de las voces son en línea salvo que montes servidores locales, las descargas de modelos son grandes, la instalación es un script y no un instalador firmado, y PromptQuorum no ha probado la calidad de la traducción ni del doblaje."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README de GitHub](https://github.com/Huanshere/VideoLingo) — funciones, instalación, límites y licencia.",
          "[Guía de inicio](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md) — configuración del punto de acceso, reconocimiento y hardware.",
          "[Versión 3.2.0](https://github.com/Huanshere/VideoLingo/releases/tag/v3.2.0) — versión y notas de la publicación.",
          "[Sitio web](https://videolingo.io) — servicio alojado.",
          "[Política de privacidad](https://videolingo.io/en/privacy) — tratamiento de datos del servicio alojado.",
          "[Términos del servicio](https://videolingo.io/en/terms) — ley aplicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Herramientas locales de voz y audio comparadas](/es/power-local-llm/local-llm-voice-audio-compared) — síntesis de voz, reconocimiento de voz y agentes de voz lado a lado.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  fr: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/videolingo-review-hero-fr.webp",
    "title": "Test de VideoLingo : traduction vidéo avec reconnaissance vocale locale",
    "seoTitle": "VideoLingo : traduction vidéo, reconnaissance locale",
    "intro": "VideoLingo est un outil libre qui transforme une vidéo en sous-titres bilingues et, en option, en version doublée. La reconnaissance vocale tourne par défaut sur votre ordinateur ; la traduction et la plupart des voix de doublage passent par des services d’IA que vous choisissez. Ce test couvre l’installation, les étapes locales, ce qui quitte votre machine et les alternatives.",
    "metaDescription": "VideoLingo traduit des vidéos avec sous-titres bilingues et doublage optionnel (Apache-2.0). Voix locale, flux de données, installation, alternatives.",
    "twitterDescription": "Test de VideoLingo : traduction vidéo libre avec reconnaissance vocale locale et services d’IA au choix. Sources vérifiées, non testé en pratique.",
    "audience": "Créateurs de vidéos et traducteurs qui veulent des sous-titres bilingues ou un doublage et savent mettre en place une installation par script et connecter un service d’IA.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "videolingo review",
    "targetKeywords": [
      "test videolingo",
      "logiciel de traduction vidéo",
      "générateur de sous-titres bilingues",
      "doublage ia open source",
      "reconnaissance vocale locale vidéo"
    ],
    "current_models_mentioned": [
      "qwen3-asr",
      "qwen3-forcedaligner"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VideoLingo est une chaîne libre qui mène d’une vidéo à des sous-titres bilingues et à un doublage optionnel, avec une reconnaissance vocale locale par défaut.** C’est un outil hybride : la traduction demande un point d’accès compatible OpenAI que vous fournissez, et la plupart des voix de doublage sont des services en ligne. Ce test repose sur le dépôt, la documentation et le site, pas sur un essai pratique.",
    "quickAnswerTop": {
      "fr": {
        "question": "VideoLingo fonctionne-t-il entièrement en local ?",
        "answer": "Pas par défaut. La reconnaissance vocale est locale, mais la traduction demande un point d’accès compatible OpenAI. La documentation indique qu’un serveur compatible local peut servir, sans en citer un ; PromptQuorum n’a pas vérifié de configuration locale.",
        "bullets": [
          "Licence Apache-2.0, utilisation gratuite ; les services d’IA connectés vous facturent directement.",
          "Fonctionne sous Windows, macOS et Linux ; l’interface s’ouvre dans le navigateur.",
          "Le site vend aussi une version hébergée distincte, avec ses propres formules."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Obtenir VideoLingo",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-videolingo"
      },
      {
        "label": "Ce qui reste local",
        "anchor": "local-setup"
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
            "text": "VideoLingo est un outil libre qui traduit des vidéos en sous-titres bilingues et en doublage optionnel."
          },
          {
            "type": "plain-terms",
            "text": "Vous lui donnez une vidéo, il transcrit ce qui est dit, traduit les lignes, met en forme les sous-titres et peut ajouter une traduction parlée."
          }
        ],
        "items": [
          "Les étapes : télécharger ou importer une vidéo, transcrire, découper les sous-titres, traduire, doubler en option.",
          "La reconnaissance vocale utilise Qwen3-ASR avec Qwen3-ForcedAligner sur votre machine ; ElevenLabs et MAI-Transcribe-2 sont des options cloud.",
          "Voix de doublage : GPT-SoVITS tourne en local ; OpenAI, Fish Audio, SiliconFlow et Edge TTS sont en ligne.",
          "La version 3.2.0 est sortie le 13 novembre 2026.",
          "Une API HTTP locale permet aux scripts d’utiliser la même chaîne."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir VideoLingo",
        "content": [
          "**Sous Windows, téléchargez le ZIP du code source de la version, extrayez-le et double-cliquez sur `OneKeyStart.bat` ; sous macOS et Linux, clonez le dépôt et lancez `uv run start.py`.** Le premier lancement installe le nécessaire et ouvre VideoLingo dans le navigateur, où vous saisissez dans la barre latérale le point d’accès, la clé et le modèle de traduction."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[videolingo.io](https://videolingo.io)"
          },
          {
            "Élément": "Code source",
            "Lien": "[VideoLingo sur GitHub](https://github.com/Huanshere/VideoLingo)"
          },
          {
            "Élément": "Windows",
            "Lien": "[Dernière version](https://github.com/Huanshere/VideoLingo/releases/latest), puis `OneKeyStart.bat`"
          },
          {
            "Élément": "macOS et Linux",
            "Lien": "`git clone`, puis `uv run start.py`"
          },
          {
            "Élément": "Documentation",
            "Lien": "[Guide de démarrage](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md)"
          },
          {
            "Élément": "Versions",
            "Lien": "[GitHub Releases](https://github.com/Huanshere/VideoLingo/releases)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité du site](https://videolingo.io/en/privacy)"
          }
        ],
        "note": "Il n’y a pas d’installateur signé : les versions GitHub n’ont aucun fichier joint, et la voie Windows est un script dans le ZIP du code source. macOS et Linux demandent un terminal. Le premier lancement exige un accès à Internet et télécharge plusieurs Go de modèles vocaux. Le lien de confidentialité est celui du site et concerne son service hébergé."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "VideoLingo"
        ],
        "rows": [
          {
            "Critère": "Version",
            "VideoLingo": "3.2.0"
          },
          {
            "Critère": "Dernière mise à jour",
            "VideoLingo": "17 décembre 2026"
          },
          {
            "Critère": "Licence",
            "VideoLingo": "Apache-2.0"
          },
          {
            "Critère": "Plateforme",
            "VideoLingo": "Windows, macOS, Linux"
          },
          {
            "Critère": "Reconnaissance vocale",
            "VideoLingo": "Qwen3-ASR, locale par défaut"
          },
          {
            "Critère": "Traduction",
            "VideoLingo": "Point d’accès compatible OpenAI au choix"
          },
          {
            "Critère": "Doublage",
            "VideoLingo": "En option ; voix locales ou en ligne"
          },
          {
            "Critère": "API HTTP locale",
            "VideoLingo": "Oui"
          },
          {
            "Critère": "Prix",
            "VideoLingo": "Gratuit ; les services d’IA connectés sont payants"
          },
          {
            "Critère": "Responsable",
            "VideoLingo": "Particulier (utilisateur GitHub Huanshere)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-videolingo",
        "title": "Ce que fait VideoLingo",
        "content": [
          "**VideoLingo réunit reconnaissance vocale, traduction des sous-titres, découpage des sous-titres et doublage dans une seule interface de navigateur.** Il produit des fichiers de sous-titres et peut générer une vidéo sous-titrée ou doublée. Il peut aussi récupérer une vidéo YouTube avec yt-dlp ou reprendre votre propre fichier SRT.",
          "La traduction s’appuie sur une liste de terminologie (la vôtre plus celle générée par l’IA), une passe de traduction directe avec réflexion et reformulation en option, et un découpage des sous-titres avec limites de longueur. Vous pouvez mettre en pause, reprendre ou arrêter à chaque étape. Le README cite huit langues d’entrée ; les langues de doublage dépendent du moteur de voix.",
          "Le site videolingo.io propose aussi une version hébergée avec ses propres formules. Ce test porte sur le programme libre que vous exécutez vous-même."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "Ce qui reste local",
        "content": [
          "**La reconnaissance vocale est la partie locale ; la traduction et la plupart des voix dépendent des services que vous connectez.**",
          "Sous Windows et Linux, un GPU NVIDIA est la voie rapide documentée ; Apple Silicon utilise MLX à partir de macOS 14. Le mode processeur seul fonctionne mais reste lent, et la documentation suggère le modèle 0.6B plus léger. Elle ne donne aucun chiffre de RAM ou de VRAM."
        ],
        "columns": [
          "Étape",
          "Où elle s’exécute"
        ],
        "rows": [
          {
            "Étape": "Reconnaissance vocale",
            "Où elle s’exécute": "Locale (Qwen3-ASR) ; options cloud"
          },
          {
            "Étape": "Traduction",
            "Où elle s’exécute": "Votre point d’accès compatible OpenAI"
          },
          {
            "Étape": "Modèle de traduction local",
            "Où elle s’exécute": "Permis selon la doc ; non vérifié ici"
          },
          {
            "Étape": "Doublage avec GPT-SoVITS",
            "Où elle s’exécute": "Local ; chinois et anglais seulement"
          },
          {
            "Étape": "Doublage, autres voix",
            "Où elle s’exécute": "En ligne (OpenAI, Fish Audio, Edge TTS)"
          },
          {
            "Étape": "Téléchargement de la vidéo",
            "Où elle s’exécute": "En ligne, via yt-dlp"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Ce qui quitte votre machine dépend des moteurs choisis.** PromptQuorum n’a pas inspecté le trafic réseau."
        ],
        "items": [
          "La reconnaissance locale garde l’audio sur votre ordinateur ; les modèles se téléchargent depuis Hugging Face à la première utilisation.",
          "La traduction envoie le texte des sous-titres au point d’accès configuré : un serveur local le garde chez vous, un fournisseur cloud le reçoit.",
          "ElevenLabs et MAI-Transcribe-2 reçoivent l’audio ; le README précise que des frais peuvent s’appliquer.",
          "Le doublage envoie les lignes traduites au service de voix ; selon la documentation, Edge TTS exige un accès réseau.",
          "Le README énumère des limites : bruit de fond et parole multilingue peuvent nuire à la reconnaissance, le calage du doublage n’est pas garanti et les locuteurs n’ont pas de voix séparées.",
          "La politique de confidentialité du site concerne le service hébergé, pas le programme que vous exécutez ; elle indique que les envois sont supprimés après 30 jours et cite Cloudflare et Together AI comme prestataires."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VideoLingo face aux alternatives",
        "content": [
          "Ces outils transforment aussi une vidéo parlée en sous-titres ou en traductions."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "VideoLingo",
            "À choisir si": "Vous voulez des sous-titres bilingues et un doublage optionnel avec reconnaissance locale",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[pyVideoTrans](/fr/power-local-llm/pyvideotrans-review)",
            "À choisir si": "Vous voulez un seul outil avec de nombreux moteurs au choix",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Sablate](/fr/power-local-llm/sablate-review)",
            "À choisir si": "Vous voulez un outil de bureau qui incruste les sous-titres",
            "Prix": "Offre gratuite, Pro payant"
          },
          {
            "Outil": "[Subtitle Edit](/fr/power-local-llm/subtitle-edit-review)",
            "À choisir si": "Vous voulez un éditeur de sous-titres avec transcription locale en option",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "VideoLingo est-il gratuit ?",
            "a": "Le code s’utilise gratuitement. Vous payez les services d’IA connectés, et la version hébergée du site a ses propres formules."
          },
          {
            "q": "Faut-il un GPU ?",
            "a": "Un GPU NVIDIA est la voie rapide documentée sous Windows et Linux. Le mode processeur seul fonctionne mais reste lent, et la documentation suggère le modèle 0.6B plus léger."
          },
          {
            "q": "Peut-il utiliser Ollama ?",
            "a": "La documentation dit seulement qu’un serveur local compatible OpenAI peut servir et que le champ de clé ne doit pas être vide. Elle ne cite aucun serveur et exige une sortie JSON structurée ; PromptQuorum ne peut donc pas confirmer qu’un modèle local donné fonctionne."
          },
          {
            "q": "Peut-on traduire sans doublage ?",
            "a": "Oui. Le doublage est optionnel, et vous pouvez importer votre propre fichier SRT pour la traduction."
          },
          {
            "q": "Existe-t-il une application de bureau ?",
            "a": "Non. Il ouvre une interface web locale dans le navigateur ; une API HTTP locale existe pour les scripts."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "VideoLingo convient à ceux qui veulent des sous-titres bilingues, et en option un doublage, avec une reconnaissance vocale sur leur propre ordinateur et qui peuvent fournir un point d’accès de traduction.",
          "Les réserves : la traduction et la plupart des voix passent par Internet sauf si vous installez des serveurs locaux, les modèles à télécharger sont volumineux, l’installation passe par un script et non par un installateur signé, et PromptQuorum n’a pas testé la qualité de la traduction ni du doublage."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README GitHub](https://github.com/Huanshere/VideoLingo) — fonctions, installation, limites et licence.",
          "[Guide de démarrage](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md) — configuration du point d’accès, reconnaissance et matériel.",
          "[Version 3.2.0](https://github.com/Huanshere/VideoLingo/releases/tag/v3.2.0) — version et notes de publication.",
          "[Site web](https://videolingo.io) — service hébergé.",
          "[Politique de confidentialité](https://videolingo.io/en/privacy) — traitement des données du service hébergé.",
          "[Conditions d’utilisation](https://videolingo.io/en/terms) — droit applicable."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Outils vocaux et audio locaux comparés](/fr/power-local-llm/local-llm-voice-audio-compared) — synthèse vocale, reconnaissance vocale et agents vocaux côte à côte.",
          "[Annuaire des apps d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  ja: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/videolingo-review-hero-ja.webp",
    "title": "VideoLingoレビュー：ローカル音声認識で動画翻訳",
    "seoTitle": "VideoLingoレビュー：ローカル音声認識の動画翻訳ツール",
    "intro": "VideoLingoは、動画から二か国語字幕を作り、希望すれば吹き替え版も作れるオープンソースのツールです。音声認識は標準でお使いのパソコン上で動き、翻訳と多くの吹き替え音声は自分で選ぶAIサービスを通ります。このレビューでは、セットアップ、ローカルで動く工程、外部に出るデータ、比較対象をまとめます。",
    "metaDescription": "VideoLingoはApache-2.0の動画翻訳ツール。二か国語字幕とオプションの吹き替えに対応します。ローカル音声認識、データの流れ、導入手順、代替ツールを解説。",
    "twitterDescription": "VideoLingoレビュー：ローカル音声認識と好みのAIサービスで動くオープンソースの動画翻訳。情報源を確認済みで、実機テストは未実施です。",
    "audience": "二か国語字幕や吹き替えを作りたい動画制作者や翻訳者で、スクリプトによる導入とAIサービスの接続ができる方。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "videolingo review",
    "targetKeywords": [
      "videolingo レビュー",
      "動画翻訳 ソフト",
      "二か国語字幕 作成",
      "ai 吹き替え オープンソース",
      "ローカル 音声認識 動画"
    ],
    "current_models_mentioned": [
      "qwen3-asr",
      "qwen3-forcedaligner"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VideoLingoは、動画から二か国語字幕とオプションの吹き替えまでを一続きで処理するオープンソースのパイプラインで、音声認識は標準でローカルです。** ハイブリッド型で、翻訳にはご自身で用意するOpenAI互換のエンドポイントが必要で、吹き替え音声の多くはオンラインのサービスです。このレビューはリポジトリ、ドキュメント、公式サイトに基づいており、実機テストは行っていません。",
    "quickAnswerTop": {
      "ja": {
        "question": "VideoLingoは完全にローカルで動きますか？",
        "answer": "標準ではそうではありません。音声認識はローカルですが、翻訳にはOpenAI互換のエンドポイントが必要です。ドキュメントはローカルの互換サーバーも使えると述べるだけで具体名はなく、PromptQuorumはローカル構成を確認していません。",
        "bullets": [
          "ライセンスはApache-2.0で無料。接続するAIサービスの料金は各社から直接請求されます。",
          "Windows、macOS、Linuxで動作し、画面はブラウザで開きます。",
          "公式サイトには、別途ホスト版（独自プラン）もあります。"
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "VideoLingoの入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "できること",
        "anchor": "what-is-videolingo"
      },
      {
        "label": "ローカルで動く部分",
        "anchor": "local-setup"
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
            "text": "VideoLingoは、動画を二か国語字幕とオプションの吹き替えに翻訳するオープンソースのツールです。"
          },
          {
            "type": "plain-terms",
            "text": "動画を渡すと、話している内容を書き起こし、翻訳し、字幕を整え、希望すれば音声の翻訳も付けられます。"
          }
        ],
        "items": [
          "工程は、動画の取得または取り込み、書き起こし、字幕分割、翻訳、任意の吹き替えです。",
          "音声認識はお使いのパソコン上でQwen3-ASRとQwen3-ForcedAlignerを使い、ElevenLabsとMAI-Transcribe-2はクラウドの選択肢です。",
          "吹き替え音声は、GPT-SoVITSがローカル、OpenAI、Fish Audio、SiliconFlow、Edge TTSがオンラインです。",
          "バージョン3.2.0は2026年11月13日に公開されました。",
          "ローカルHTTP APIにより、スクリプトから同じ処理を使えます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "VideoLingoの入手",
        "content": [
          "**Windowsでは、リリースのソースコードZIPをダウンロードして展開し、`OneKeyStart.bat`をダブルクリックします。macOSとLinuxでは、リポジトリをクローンして`uv run start.py`を実行します。** 初回起動で必要なものがインストールされ、ブラウザでVideoLingoが開きます。サイドバーに翻訳用のエンドポイント、キー、モデルを入力します。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[videolingo.io](https://videolingo.io)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[GitHubのVideoLingo](https://github.com/Huanshere/VideoLingo)"
          },
          {
            "項目": "Windows",
            "リンク": "[最新リリース](https://github.com/Huanshere/VideoLingo/releases/latest)、次に`OneKeyStart.bat`"
          },
          {
            "項目": "macOS・Linux",
            "リンク": "`git clone`、次に`uv run start.py`"
          },
          {
            "項目": "ドキュメント",
            "リンク": "[スタートガイド](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md)"
          },
          {
            "項目": "リリース",
            "リンク": "[GitHub Releases](https://github.com/Huanshere/VideoLingo/releases)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[公式サイトのプライバシーポリシー](https://videolingo.io/en/privacy)"
          }
        ],
        "note": "署名付きのインストーラーはありません。GitHub Releasesにはファイルが添付されておらず、Windowsの手順はソースZIP内のスクリプトです。macOSとLinuxではターミナルが必要です。初回はインターネット接続が必要で、数GBの音声モデルをダウンロードします。プライバシーポリシーのリンクは公式サイトのもので、ホスト版サービスが対象です。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "VideoLingo"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "VideoLingo": "3.2.0"
          },
          {
            "項目": "最終更新",
            "VideoLingo": "2026年12月17日"
          },
          {
            "項目": "ライセンス",
            "VideoLingo": "Apache-2.0"
          },
          {
            "項目": "対応環境",
            "VideoLingo": "Windows、macOS、Linux"
          },
          {
            "項目": "音声認識",
            "VideoLingo": "Qwen3-ASR、標準でローカル"
          },
          {
            "項目": "翻訳",
            "VideoLingo": "自分で選ぶOpenAI互換エンドポイント"
          },
          {
            "項目": "吹き替え",
            "VideoLingo": "任意。ローカルまたはオンラインの音声"
          },
          {
            "項目": "ローカルHTTP API",
            "VideoLingo": "あり"
          },
          {
            "項目": "料金",
            "VideoLingo": "無料。接続するAIサービスは有料"
          },
          {
            "項目": "メンテナー",
            "VideoLingo": "個人（GitHubユーザー Huanshere）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-videolingo",
        "title": "VideoLingoでできること",
        "content": [
          "**VideoLingoは、音声認識、字幕翻訳、字幕の分割、吹き替えを、ブラウザの1つの画面にまとめています。** 字幕ファイルを出力し、字幕付きまたは吹き替え付きの動画も作れます。yt-dlpでYouTube動画を取得することも、手元のSRTファイルを読み込むこともできます。",
          "翻訳では、用語リスト（自作とAI生成）、任意の振り返りと書き換えを伴う直接翻訳、長さ制限付きの字幕分割を使います。各工程で一時停止、再開、停止ができます。READMEは入力言語として8言語を挙げており、吹き替えの言語は音声エンジンによって決まります。",
          "公式サイトvideolingo.ioには、独自プランのホスト版もあります。このレビューは、自分で動かすオープンソース版を対象にしています。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ローカルで動く部分",
        "content": [
          "**ローカルで動くのは音声認識で、翻訳と多くの音声は接続するサービス次第です。**",
          "WindowsとLinuxではNVIDIA GPUが文書化された高速な方法で、Apple SiliconはmacOS 14以降でMLXを使います。CPUのみでも動きますが遅く、ドキュメントは小さめの0.6Bモデルを勧めています。RAMやVRAMの数値は示されていません。"
        ],
        "columns": [
          "工程",
          "動く場所"
        ],
        "rows": [
          {
            "工程": "音声認識",
            "動く場所": "ローカル（Qwen3-ASR）。クラウドも選択可"
          },
          {
            "工程": "翻訳",
            "動く場所": "自分のOpenAI互換エンドポイント"
          },
          {
            "工程": "ローカル翻訳モデル",
            "動く場所": "ドキュメント上は可。ここでは未確認"
          },
          {
            "工程": "GPT-SoVITSの吹き替え",
            "動く場所": "ローカル。中国語と英語のみ"
          },
          {
            "工程": "その他の吹き替え音声",
            "動く場所": "オンライン（OpenAI、Fish Audio、Edge TTS）"
          },
          {
            "工程": "動画のダウンロード",
            "動く場所": "オンライン（yt-dlp経由）"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**外部に出るデータは、選ぶエンジンによって変わります。** PromptQuorumは通信内容を調べていません。"
        ],
        "items": [
          "ローカル認識では音声はパソコン内にとどまり、モデルは初回にHugging Faceからダウンロードされます。",
          "翻訳では字幕テキストが設定したエンドポイントに送られます。ローカルサーバーなら手元にとどまり、クラウド事業者なら先方に渡ります。",
          "ElevenLabsとMAI-Transcribe-2には音声が送られ、READMEは料金がかかる場合があると述べています。",
          "吹き替えでは翻訳した文が音声サービスに送られ、ドキュメントによるとEdge TTSはネットワーク接続が必要です。",
          "READMEは制限として、背景ノイズや多言語が混ざる音声が認識に影響すること、吹き替えのタイミングは保証されないこと、話者ごとに別の声は割り当てられないことを挙げています。",
          "公式サイトのプライバシーポリシーはホスト版サービスが対象で、自分で動かすプログラムは対象外です。アップロードは30日後に削除され、事業者としてCloudflareとTogether AIの名が挙げられています。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VideoLingoと代替ツールの比較",
        "content": [
          "話し言葉の動画を字幕や翻訳にするツールを比べます。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "VideoLingo",
            "向いている場合": "ローカル認識で二か国語字幕とオプションの吹き替えを作りたい",
            "料金": "無料"
          },
          {
            "ツール": "[pyVideoTrans](/ja/power-local-llm/pyvideotrans-review)",
            "向いている場合": "エンジンを幅広く選べる1本のツールがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Sablate](/ja/power-local-llm/sablate-review)",
            "向いている場合": "字幕を焼き込むデスクトップツールがほしい",
            "料金": "無料枠あり、Proは有料"
          },
          {
            "ツール": "[Subtitle Edit](/ja/power-local-llm/subtitle-edit-review)",
            "向いている場合": "ローカル文字起こし対応の字幕エディタがほしい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "VideoLingoは無料ですか？",
            "a": "コードは無料で使えます。接続するAIサービスの料金は別で、公式サイトのホスト版には独自のプランがあります。"
          },
          {
            "q": "GPUは必要ですか？",
            "a": "WindowsとLinuxではNVIDIA GPUが文書化された高速な方法です。CPUのみでも動きますが遅く、ドキュメントは小さめの0.6Bモデルを勧めています。"
          },
          {
            "q": "Ollamaは使えますか？",
            "a": "ドキュメントは、ローカルのOpenAI互換サーバーが使えることと、キー欄を空にできないことだけを述べています。具体的なサーバー名はなく、構造化JSON出力も必要なため、特定のローカルモデルが動くかはPromptQuorumでは確認できません。"
          },
          {
            "q": "吹き替えなしで翻訳できますか？",
            "a": "はい。吹き替えは任意で、手元のSRTファイルを読み込んで翻訳することもできます。"
          },
          {
            "q": "デスクトップアプリはありますか？",
            "a": "ありません。ブラウザでローカルのWeb画面が開きます。スクリプト向けにローカルHTTP APIもあります。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "VideoLingoは、自分のパソコンで音声認識を行い、二か国語字幕と、必要なら吹き替えを作りたい人で、翻訳用のエンドポイントを用意できる人に向いています。",
          "留意点は、ローカルサーバーを自分で用意しない限り翻訳と多くの音声がオンラインであること、モデルのダウンロードが大きいこと、導入が署名付きインストーラーではなくスクリプトであること、翻訳と吹き替えの品質をPromptQuorumが試していないことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[GitHub README](https://github.com/Huanshere/VideoLingo) — 機能、導入手順、制限、ライセンス。",
          "[スタートガイド](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md) — エンドポイント設定、認識、ハードウェア。",
          "[リリース3.2.0](https://github.com/Huanshere/VideoLingo/releases/tag/v3.2.0) — バージョンとリリースノート。",
          "[公式サイト](https://videolingo.io) — ホスト版サービス。",
          "[プライバシーポリシー](https://videolingo.io/en/privacy) — ホスト版のデータ取り扱い。",
          "[利用規約](https://videolingo.io/en/terms) — 準拠法。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[ローカル音声・オーディオツール比較](/ja/power-local-llm/local-llm-voice-audio-compared) — 音声合成、音声認識、音声エージェントを並べて比較。",
          "[ローカルAIアプリ一覧](/ja/directory) — その他のローカルAIツール。"
        ]
      }
    }
  },
  zh: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/videolingo-review-hero-zh.webp",
    "title": "VideoLingo 评测：本地语音识别的视频翻译工具",
    "seoTitle": "VideoLingo 评测：本地语音识别的开源视频翻译工具",
    "intro": "VideoLingo 是一款开源工具，可把视频做成双语字幕，也可以选择生成配音版本。语音识别默认在你的电脑上运行，翻译和大多数配音声音则通过你自己选择的 AI 服务完成。本文介绍安装方式、哪些步骤在本地、哪些数据会离开你的电脑，以及可比较的同类工具。",
    "metaDescription": "VideoLingo 是 Apache-2.0 协议的视频翻译工具，支持双语字幕和可选配音。本文介绍本地语音识别、数据流向、安装方式和同类工具对比。",
    "twitterDescription": "VideoLingo 评测：开源视频翻译，本地语音识别，AI 服务自选。已核对来源，未做实际测试。",
    "audience": "想制作双语字幕或配音的视频创作者和译者，并且能够用脚本方式安装、自行接入 AI 服务。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "videolingo review",
    "targetKeywords": [
      "videolingo 评测",
      "视频翻译软件",
      "双语字幕生成",
      "ai 配音 开源",
      "本地语音识别 视频"
    ],
    "current_models_mentioned": [
      "qwen3-asr",
      "qwen3-forcedaligner"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VideoLingo 是一条开源流程，从视频一路生成双语字幕和可选配音，语音识别默认在本地运行。** 它属于混合方案：翻译需要你自备兼容 OpenAI 的模型接口，大多数配音声音是在线服务。本文依据代码仓库、文档和官网撰写，没有做实际测试。",
    "quickAnswerTop": {
      "zh": {
        "question": "VideoLingo 能完全在本地运行吗？",
        "answer": "默认不能。语音识别在本地，但翻译需要兼容 OpenAI 的接口。文档称也可以使用本地兼容服务器，但没有指明具体是哪一种；PromptQuorum 未验证本地方案。",
        "bullets": [
          "Apache-2.0 许可证，可免费使用；接入的 AI 服务由对方直接向你收费。",
          "支持 Windows、macOS 和 Linux，界面在浏览器中打开。",
          "官网另有独立的托管版本，有自己的套餐。"
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 VideoLingo",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "功能",
        "anchor": "what-is-videolingo"
      },
      {
        "label": "本地运行的部分",
        "anchor": "local-setup"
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
            "text": "VideoLingo 是一款开源工具，可把视频翻译成双语字幕和可选配音。"
          },
          {
            "type": "plain-terms",
            "text": "你给它一段视频，它会转写说话内容、翻译、排好字幕，还能加上语音版译文。"
          }
        ],
        "items": [
          "流程为：下载或导入视频、转写、拆分字幕、翻译，以及可选的配音。",
          "语音识别在你的电脑上使用 Qwen3-ASR 和 Qwen3-ForcedAligner；ElevenLabs 和 MAI-Transcribe-2 是云端选项。",
          "配音声音：GPT-SoVITS 在本地运行；OpenAI、Fish Audio、SiliconFlow 和 Edge TTS 为在线服务。",
          "3.2.0 版本发布于 2026年11月13日。",
          "本地 HTTP API 可让脚本使用同一套流程。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 VideoLingo",
        "content": [
          "**在 Windows 上，下载发布版的源码 ZIP，解压后双击 `OneKeyStart.bat`；在 macOS 和 Linux 上，克隆仓库并运行 `uv run start.py`。** 首次运行会安装所需组件，并在浏览器中打开 VideoLingo，你在侧边栏填写翻译接口地址、密钥和模型。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[videolingo.io](https://videolingo.io)"
          },
          {
            "项目": "源代码",
            "链接": "[GitHub 上的 VideoLingo](https://github.com/Huanshere/VideoLingo)"
          },
          {
            "项目": "Windows",
            "链接": "[最新发布](https://github.com/Huanshere/VideoLingo/releases/latest)，然后运行 `OneKeyStart.bat`"
          },
          {
            "项目": "macOS 和 Linux",
            "链接": "`git clone`，然后 `uv run start.py`"
          },
          {
            "项目": "文档",
            "链接": "[入门指南](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md)"
          },
          {
            "项目": "发布页",
            "链接": "[GitHub Releases](https://github.com/Huanshere/VideoLingo/releases)"
          },
          {
            "项目": "隐私政策",
            "链接": "[官网隐私政策](https://videolingo.io/en/privacy)"
          }
        ],
        "note": "没有带签名的安装程序：GitHub Releases 没有附带文件，Windows 的方式是源码 ZIP 里的脚本。macOS 和 Linux 需要使用终端。首次运行需要联网，并会下载数 GB 的语音模型。隐私政策链接属于官网，针对的是它的托管服务。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "VideoLingo"
        ],
        "rows": [
          {
            "项目": "版本",
            "VideoLingo": "3.2.0"
          },
          {
            "项目": "最后更新",
            "VideoLingo": "2026年12月17日"
          },
          {
            "项目": "许可证",
            "VideoLingo": "Apache-2.0"
          },
          {
            "项目": "平台",
            "VideoLingo": "Windows、macOS、Linux"
          },
          {
            "项目": "语音识别",
            "VideoLingo": "Qwen3-ASR，默认本地"
          },
          {
            "项目": "翻译",
            "VideoLingo": "你自选的兼容 OpenAI 的接口"
          },
          {
            "项目": "配音",
            "VideoLingo": "可选；本地或在线声音"
          },
          {
            "项目": "本地 HTTP API",
            "VideoLingo": "有"
          },
          {
            "项目": "价格",
            "VideoLingo": "免费；接入的 AI 服务另行收费"
          },
          {
            "项目": "维护者",
            "VideoLingo": "个人（GitHub 用户 Huanshere）"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-videolingo",
        "title": "VideoLingo 能做什么",
        "content": [
          "**VideoLingo 把语音识别、字幕翻译、字幕拆分和配音整合在一个浏览器界面里。** 它会输出字幕文件，也能生成带字幕或带配音的视频。它还可以用 yt-dlp 获取 YouTube 视频，或导入你自己的 SRT 文件。",
          "翻译使用术语表（自定义加 AI 生成）、可选反思与改写的直译环节，以及带长度限制的字幕拆分。每个步骤都可以暂停、继续或停止。README 列出八种输入语言；配音语言取决于所选的语音引擎。",
          "官网 videolingo.io 另外提供有自己套餐的托管版本。本文介绍的是你自己运行的开源程序。"
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "本地运行的部分",
        "content": [
          "**语音识别是在本地运行的部分；翻译和大多数声音取决于你接入的服务。**",
          "在 Windows 和 Linux 上，NVIDIA GPU 是文档中的快速方案；Apple Silicon 在 macOS 14 或更高版本上使用 MLX。仅用 CPU 也能运行但很慢，文档建议改用更小的 0.6B 模型。文档没有给出内存或显存数值。"
        ],
        "columns": [
          "步骤",
          "运行位置"
        ],
        "rows": [
          {
            "步骤": "语音识别",
            "运行位置": "本地（Qwen3-ASR）；也有云端选项"
          },
          {
            "步骤": "翻译",
            "运行位置": "你的兼容 OpenAI 的接口"
          },
          {
            "步骤": "本地翻译模型",
            "运行位置": "文档允许；此处未验证"
          },
          {
            "步骤": "GPT-SoVITS 配音",
            "运行位置": "本地；仅中文和英文"
          },
          {
            "步骤": "其他配音声音",
            "运行位置": "在线（OpenAI、Fish Audio、Edge TTS）"
          },
          {
            "步骤": "视频下载",
            "运行位置": "在线，通过 yt-dlp"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**哪些数据会离开你的电脑，取决于你选择的引擎。** PromptQuorum 没有检查网络流量。"
        ],
        "items": [
          "本地识别让音频留在你的电脑上；模型会在首次使用时从 Hugging Face 下载。",
          "翻译会把字幕文本发给你设置的接口：本地服务器让文本留在你的电脑上，云端服务商则会收到文本。",
          "ElevenLabs 和 MAI-Transcribe-2 会收到音频；README 表示可能产生费用。",
          "配音会把译文发给语音服务；文档称 Edge TTS 需要网络连接。",
          "README 列出的限制包括：背景噪声和多语言混杂的语音会影响识别，配音时间对齐不作保证，不同说话人不会分配不同声音。",
          "官网隐私政策针对的是托管服务，而非你自己运行的程序；其中称上传内容在 30 天后删除，并列出 Cloudflare 和 Together AI 为服务提供商。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VideoLingo 与同类工具对比",
        "content": [
          "这些工具同样可以把口语视频变成字幕或译文。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "VideoLingo",
            "适合场景": "想要本地识别、双语字幕和可选配音",
            "价格": "免费"
          },
          {
            "工具": "[pyVideoTrans](/zh/power-local-llm/pyvideotrans-review)",
            "适合场景": "想要一个可选引擎很多的工具",
            "价格": "免费"
          },
          {
            "工具": "[Sablate](/zh/power-local-llm/sablate-review)",
            "适合场景": "想要能把字幕烧录进视频的桌面工具",
            "价格": "有免费档，Pro 付费"
          },
          {
            "工具": "[Subtitle Edit](/zh/power-local-llm/subtitle-edit-review)",
            "适合场景": "想要可选本地转写的字幕编辑器",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "VideoLingo 免费吗？",
            "a": "代码可以免费使用。你需要向接入的 AI 服务付费，官网的托管版本有单独的套餐。"
          },
          {
            "q": "需要 GPU 吗？",
            "a": "在 Windows 和 Linux 上，NVIDIA GPU 是文档中的快速方案。仅用 CPU 也能运行但很慢，文档建议改用更小的 0.6B 模型。"
          },
          {
            "q": "能用 Ollama 吗？",
            "a": "文档只说可以使用本地兼容 OpenAI 的服务器，且密钥栏不能为空。它没有点名任何服务器，并要求结构化 JSON 输出，所以 PromptQuorum 无法确认某个本地模型是否可用。"
          },
          {
            "q": "可以只翻译不配音吗？",
            "a": "可以。配音是可选的，你也可以导入自己的 SRT 文件来翻译。"
          },
          {
            "q": "有桌面应用吗？",
            "a": "没有。它会在浏览器中打开本地网页界面；另有本地 HTTP API 供脚本使用。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "VideoLingo 适合想在自己电脑上做语音识别、生成双语字幕并可选配音，同时能提供翻译接口的人。",
          "需要留意：除非自己搭建本地服务器，翻译和大多数声音都走在线服务；模型下载体积大；安装靠脚本而不是带签名的安装程序；PromptQuorum 没有测试过翻译和配音的质量。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[GitHub README](https://github.com/Huanshere/VideoLingo) — 功能、安装步骤、限制和许可证。",
          "[入门指南](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md) — 接口配置、识别和硬件。",
          "[3.2.0 版本](https://github.com/Huanshere/VideoLingo/releases/tag/v3.2.0) — 版本与发布说明。",
          "[官网](https://videolingo.io) — 托管服务。",
          "[隐私政策](https://videolingo.io/en/privacy) — 托管服务的数据处理。",
          "[服务条款](https://videolingo.io/en/terms) — 适用法律。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[本地语音与音频工具对比](/zh/power-local-llm/local-llm-voice-audio-compared) — 语音合成、语音识别和语音智能体并排对比。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  pt: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/videolingo-review-hero-pt.webp",
    "title": "Análise do VideoLingo: tradução de vídeo com reconhecimento de fala local",
    "seoTitle": "VideoLingo: tradução de vídeo com fala local, análise",
    "intro": "O VideoLingo é uma ferramenta de código aberto que transforma um vídeo em legendas bilíngues e, se você quiser, em uma versão dublada. O reconhecimento de fala roda por padrão no seu computador; a tradução e a maioria das vozes de dublagem passam por serviços de IA que você escolhe. Esta análise cobre a instalação, quais etapas são locais, o que sai da sua máquina e o que comparar.",
    "metaDescription": "O VideoLingo traduz vídeos com legendas bilíngues e dublagem opcional (Apache-2.0). Fala local, fluxo de dados, instalação e alternativas na análise.",
    "twitterDescription": "Análise do VideoLingo: tradução de vídeo de código aberto com reconhecimento de fala local e serviços de IA à sua escolha. Fontes conferidas, sem teste prático.",
    "audience": "Criadores de vídeo e tradutores que querem legendas bilíngues ou dublagem e conseguem fazer uma instalação por script e conectar um serviço de IA.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "videolingo review",
    "targetKeywords": [
      "análise videolingo",
      "software de tradução de vídeo",
      "gerador de legendas bilíngues",
      "dublagem com ia código aberto",
      "reconhecimento de fala local vídeo"
    ],
    "current_models_mentioned": [
      "qwen3-asr",
      "qwen3-forcedaligner"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O VideoLingo é um fluxo de código aberto que vai do vídeo a legendas bilíngues e dublagem opcional, com reconhecimento de fala local por padrão.** É um híbrido: a tradução precisa de um endpoint compatível com a OpenAI que você fornece, e a maioria das vozes são serviços online. Esta análise se baseia no repositório, na documentação e no site, não em testes práticos.",
    "quickAnswerTop": {
      "pt": {
        "question": "O VideoLingo roda totalmente local?",
        "answer": "Não por padrão. O reconhecimento de fala é local, mas a tradução precisa de um endpoint compatível com a OpenAI. A documentação diz que um servidor compatível local também serve, sem citar nenhum; a PromptQuorum não verificou uma configuração local.",
        "bullets": [
          "Licença Apache-2.0, uso gratuito; os serviços de IA que você conecta cobram direto de você.",
          "Roda no Windows, macOS e Linux; a interface abre no navegador.",
          "O site também vende uma versão hospedada separada, com planos próprios."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Obter o VideoLingo",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-videolingo"
      },
      {
        "label": "O que roda localmente",
        "anchor": "local-setup"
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
            "text": "O VideoLingo é uma ferramenta de código aberto que traduz vídeos em legendas bilíngues e dublagem opcional."
          },
          {
            "type": "plain-terms",
            "text": "Você entrega um vídeo, ele transcreve o que foi dito, traduz as linhas, organiza as legendas e pode acrescentar uma tradução falada."
          }
        ],
        "items": [
          "As etapas: baixar ou importar um vídeo, transcrever, dividir legendas, traduzir e, se quiser, dublar.",
          "O reconhecimento de fala usa Qwen3-ASR com Qwen3-ForcedAligner na sua máquina; ElevenLabs e MAI-Transcribe-2 são opções na nuvem.",
          "Vozes de dublagem: o GPT-SoVITS roda localmente; OpenAI, Fish Audio, SiliconFlow e Edge TTS são online.",
          "A versão 3.2.0 foi lançada em 13 de novembro de 2026.",
          "Uma API HTTP local permite que scripts usem o mesmo fluxo."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obter o VideoLingo",
        "content": [
          "**No Windows, baixe o ZIP do código-fonte da versão, extraia e dê dois cliques em `OneKeyStart.bat`; no macOS e no Linux, clone o repositório e execute `uv run start.py`.** A primeira execução instala o necessário e abre o VideoLingo no navegador, onde você informa na barra lateral o endpoint, a chave e o modelo de tradução."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[videolingo.io](https://videolingo.io)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[VideoLingo no GitHub](https://github.com/Huanshere/VideoLingo)"
          },
          {
            "Item": "Windows",
            "Link": "[Última versão](https://github.com/Huanshere/VideoLingo/releases/latest), depois `OneKeyStart.bat`"
          },
          {
            "Item": "macOS e Linux",
            "Link": "`git clone`, depois `uv run start.py`"
          },
          {
            "Item": "Documentação",
            "Link": "[Guia de início](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md)"
          },
          {
            "Item": "Versões",
            "Link": "[GitHub Releases](https://github.com/Huanshere/VideoLingo/releases)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade do site](https://videolingo.io/en/privacy)"
          }
        ],
        "note": "Não há instalador assinado: as versões do GitHub não trazem arquivos anexados, e o caminho do Windows é um script dentro do ZIP do código-fonte. macOS e Linux exigem um terminal. A primeira execução precisa de internet e baixa vários GB de modelos de fala. O link de privacidade é o do site e cobre o serviço hospedado dele."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "VideoLingo"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "VideoLingo": "3.2.0"
          },
          {
            "Atributo": "Última atualização",
            "VideoLingo": "17 de dezembro de 2026"
          },
          {
            "Atributo": "Licença",
            "VideoLingo": "Apache-2.0"
          },
          {
            "Atributo": "Plataforma",
            "VideoLingo": "Windows, macOS, Linux"
          },
          {
            "Atributo": "Reconhecimento de fala",
            "VideoLingo": "Qwen3-ASR, local por padrão"
          },
          {
            "Atributo": "Tradução",
            "VideoLingo": "Endpoint compatível com a OpenAI à sua escolha"
          },
          {
            "Atributo": "Dublagem",
            "VideoLingo": "Opcional; vozes locais ou online"
          },
          {
            "Atributo": "API HTTP local",
            "VideoLingo": "Sim"
          },
          {
            "Atributo": "Preço",
            "VideoLingo": "Grátis; os serviços de IA conectados cobram"
          },
          {
            "Atributo": "Mantenedor",
            "VideoLingo": "Pessoa física (usuário do GitHub Huanshere)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-videolingo",
        "title": "O que o VideoLingo faz",
        "content": [
          "**O VideoLingo reúne reconhecimento de fala, tradução de legendas, divisão de legendas e dublagem em uma única interface de navegador.** Ele gera arquivos de legenda e pode produzir um vídeo legendado ou dublado. Também pode baixar um vídeo do YouTube com o yt-dlp ou usar o seu próprio arquivo SRT.",
          "A tradução usa uma lista de terminologia (a sua mais a gerada por IA), uma passagem de tradução direta com reflexão e reescrita opcionais, e uma divisão de legendas com limites de tamanho. Você pode pausar, retomar ou parar em cada etapa. O README cita oito idiomas de entrada; os idiomas da dublagem dependem do mecanismo de voz.",
          "O site videolingo.io também oferece uma versão hospedada com planos próprios. Esta análise trata do programa de código aberto que você mesmo executa."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "O que roda localmente",
        "content": [
          "**O reconhecimento de fala é a parte local; a tradução e a maioria das vozes dependem dos serviços que você conectar.**",
          "No Windows e no Linux, uma GPU NVIDIA é o caminho rápido documentado; o Apple Silicon usa MLX a partir do macOS 14. Só com CPU funciona, mas é lento, e a documentação sugere o modelo 0.6B, menor. Ela não informa valores de RAM nem de VRAM."
        ],
        "columns": [
          "Etapa",
          "Onde roda"
        ],
        "rows": [
          {
            "Etapa": "Reconhecimento de fala",
            "Onde roda": "Local (Qwen3-ASR); há opções na nuvem"
          },
          {
            "Etapa": "Tradução",
            "Onde roda": "Seu endpoint compatível com a OpenAI"
          },
          {
            "Etapa": "Modelo de tradução local",
            "Onde roda": "Permitido pela doc; não verificado aqui"
          },
          {
            "Etapa": "Dublagem com GPT-SoVITS",
            "Onde roda": "Local; só chinês e inglês"
          },
          {
            "Etapa": "Dublagem, outras vozes",
            "Onde roda": "Online (OpenAI, Fish Audio, Edge TTS)"
          },
          {
            "Etapa": "Download do vídeo",
            "Onde roda": "Online, via yt-dlp"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**O que sai da sua máquina depende dos mecanismos que você escolher.** A PromptQuorum não inspecionou o tráfego de rede."
        ],
        "items": [
          "O reconhecimento local mantém o áudio no seu computador; os modelos são baixados do Hugging Face no primeiro uso.",
          "A tradução envia o texto das legendas ao endpoint configurado: um servidor local o mantém na sua máquina, um provedor na nuvem o recebe.",
          "ElevenLabs e MAI-Transcribe-2 recebem o áudio; o README diz que isso pode gerar cobranças.",
          "A dublagem envia as linhas traduzidas ao serviço de voz; segundo a documentação, o Edge TTS precisa de acesso à rede.",
          "O README lista limites: ruído de fundo e fala com vários idiomas podem prejudicar o reconhecimento, o tempo da dublagem não é garantido e os falantes não recebem vozes separadas.",
          "A política de privacidade do site cobre o serviço hospedado, não o programa que você executa; ela diz que os envios são apagados após 30 dias e cita Cloudflare e Together AI como provedores."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VideoLingo e alternativas",
        "content": [
          "Estas ferramentas também transformam vídeo falado em legendas ou traduções."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "VideoLingo",
            "Escolha se": "Você quer legendas bilíngues e dublagem opcional com reconhecimento local",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[pyVideoTrans](/pt/power-local-llm/pyvideotrans-review)",
            "Escolha se": "Você quer uma ferramenta com muitos mecanismos à escolha",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Sablate](/pt/power-local-llm/sablate-review)",
            "Escolha se": "Você quer um app de desktop que grave as legendas no vídeo",
            "Preço": "Plano grátis, Pro pago"
          },
          {
            "Ferramenta": "[Subtitle Edit](/pt/power-local-llm/subtitle-edit-review)",
            "Escolha se": "Você quer um editor de legendas com transcrição local opcional",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O VideoLingo é gratuito?",
            "a": "O código é de uso gratuito. Você paga os serviços de IA que conectar, e a versão hospedada do site tem planos separados."
          },
          {
            "q": "Precisa de GPU?",
            "a": "Uma GPU NVIDIA é o caminho rápido documentado no Windows e no Linux. Só com CPU funciona, mas é lento, e a documentação sugere o modelo 0.6B, menor."
          },
          {
            "q": "Funciona com o Ollama?",
            "a": "A documentação diz apenas que um servidor local compatível com a OpenAI pode ser usado e que o campo da chave não pode ficar vazio. Ela não cita nenhum servidor e exige saída JSON estruturada; por isso a PromptQuorum não consegue confirmar que um modelo local específico funcione."
          },
          {
            "q": "Posso traduzir sem dublagem?",
            "a": "Sim. A dublagem é opcional, e você pode importar o seu próprio arquivo SRT para traduzir."
          },
          {
            "q": "Tem aplicativo de desktop?",
            "a": "Não. Ele abre uma interface web local no navegador; há uma API HTTP local para scripts."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O VideoLingo serve a quem quer legendas bilíngues, e opcionalmente dublagem, com reconhecimento de fala no próprio computador e consegue fornecer um endpoint de tradução.",
          "As ressalvas: a tradução e a maioria das vozes são online, a menos que você monte servidores locais, os downloads de modelos são grandes, a instalação é um script e não um instalador assinado, e a PromptQuorum não testou a qualidade da tradução nem da dublagem."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README do GitHub](https://github.com/Huanshere/VideoLingo) — recursos, instalação, limites e licença.",
          "[Guia de início](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md) — configuração do endpoint, reconhecimento e hardware.",
          "[Versão 3.2.0](https://github.com/Huanshere/VideoLingo/releases/tag/v3.2.0) — versão e notas da publicação.",
          "[Site](https://videolingo.io) — serviço hospedado.",
          "[Política de privacidade](https://videolingo.io/en/privacy) — tratamento de dados do serviço hospedado.",
          "[Termos de serviço](https://videolingo.io/en/terms) — lei aplicável."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Ferramentas locais de voz e áudio comparadas](/pt/power-local-llm/local-llm-voice-audio-compared) — síntese de voz, reconhecimento de fala e agentes de voz lado a lado.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  ar: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/videolingo-review-hero-ar.webp",
    "title": "مراجعة VideoLingo: ترجمة الفيديو بتعرّف محلي على الكلام",
    "seoTitle": "مراجعة VideoLingo: ترجمة فيديو بتعرّف محلي على الكلام",
    "intro": "VideoLingo أداة مفتوحة المصدر تحوّل الفيديو إلى ترجمات نصية ثنائية اللغة، ويمكنها اختياريًا إنتاج نسخة مدبلجة. يعمل التعرف على الكلام افتراضيًا على جهازك، أما الترجمة ومعظم أصوات الدبلجة فتمرّ عبر خدمات ذكاء اصطناعي تختارها أنت. تتناول هذه المراجعة الإعداد، والخطوات التي تبقى محلية، والبيانات التي تغادر جهازك، وما يمكن مقارنته.",
    "metaDescription": "VideoLingo أداة ترجمة فيديو بترخيص Apache-2.0 مع ترجمات ثنائية اللغة ودبلجة اختيارية. تعرّف محلي على الكلام، تدفق البيانات، الإعداد، والبدائل.",
    "twitterDescription": "مراجعة VideoLingo: ترجمة فيديو مفتوحة المصدر بتعرّف محلي على الكلام وخدمات ذكاء اصطناعي من اختيارك. المصادر مراجعة، دون اختبار عملي.",
    "audience": "صنّاع الفيديو والمترجمون الذين يريدون ترجمات ثنائية اللغة أو دبلجة، ويستطيعون إعدادًا قائمًا على السكربت وربط خدمة ذكاء اصطناعي.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "videolingo review",
    "targetKeywords": [
      "مراجعة videolingo",
      "برنامج ترجمة الفيديو",
      "مولّد ترجمات ثنائية اللغة",
      "دبلجة بالذكاء الاصطناعي مفتوحة المصدر",
      "تعرف محلي على الكلام فيديو"
    ],
    "current_models_mentioned": [
      "qwen3-asr",
      "qwen3-forcedaligner"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VideoLingo مسار مفتوح المصدر يبدأ من الفيديو وينتهي بترجمات ثنائية اللغة ودبلجة اختيارية، ويعمل التعرف على الكلام فيه محليًا افتراضيًا.** هو حل هجين: تحتاج الترجمة إلى نقطة وصول متوافقة مع OpenAI توفّرها أنت، ومعظم الأصوات خدمات عبر الإنترنت. تستند هذه المراجعة إلى المستودع والوثائق والموقع، لا إلى اختبار عملي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يعمل VideoLingo محليًا بالكامل؟",
        "answer": "ليس افتراضيًا. التعرف على الكلام محلي، لكن الترجمة تحتاج إلى نقطة وصول متوافقة مع OpenAI. تذكر الوثائق أنه يمكن استخدام خادم محلي متوافق دون تسمية خادم بعينه، ولم تتحقق PromptQuorum من إعداد محلي.",
        "bullets": [
          "ترخيص Apache-2.0 والاستخدام مجاني؛ تحاسبك خدمات الذكاء الاصطناعي المرتبطة مباشرة.",
          "يعمل على Windows وmacOS وLinux، وتُفتح الواجهة في المتصفح.",
          "يبيع الموقع أيضًا نسخة مستضافة منفصلة بباقات خاصة بها."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على VideoLingo",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-videolingo"
      },
      {
        "label": "ما يعمل محليًا",
        "anchor": "local-setup"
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
            "text": "VideoLingo أداة مفتوحة المصدر تترجم الفيديو إلى ترجمات ثنائية اللغة ودبلجة اختيارية."
          },
          {
            "type": "plain-terms",
            "text": "تعطيه فيديو فيكتب ما قيل، ويترجم الأسطر، وينسّق الترجمات النصية، ويمكنه إضافة ترجمة منطوقة."
          }
        ],
        "items": [
          "الخطوات: تنزيل الفيديو أو استيراده، التفريغ النصي، تقسيم الترجمات، الترجمة، ثم الدبلجة اختياريًا.",
          "يستخدم التعرف على الكلام Qwen3-ASR مع Qwen3-ForcedAligner على جهازك؛ وخياران سحابيان هما ElevenLabs وMAI-Transcribe-2.",
          "أصوات الدبلجة: يعمل GPT-SoVITS محليًا، بينما OpenAI وFish Audio وSiliconFlow وEdge TTS عبر الإنترنت.",
          "صدر الإصدار 3.2.0 في 13 نوفمبر 2026.",
          "تتيح واجهة HTTP محلية للسكربتات استخدام المسار نفسه."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على VideoLingo",
        "content": [
          "**على Windows نزّل أرشيف ZIP للشيفرة المصدرية من الإصدار، وفك ضغطه، ثم انقر نقرًا مزدوجًا على `OneKeyStart.bat`؛ وعلى macOS وLinux استنسخ المستودع ونفّذ `uv run start.py`.** يثبّت التشغيل الأول ما يلزم ويفتح VideoLingo في المتصفح، حيث تُدخل في الشريط الجانبي نقطة وصول الترجمة والمفتاح والنموذج."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[videolingo.io](https://videolingo.io)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[VideoLingo على GitHub](https://github.com/Huanshere/VideoLingo)"
          },
          {
            "البند": "Windows",
            "الرابط": "[أحدث إصدار](https://github.com/Huanshere/VideoLingo/releases/latest) ثم `OneKeyStart.bat`"
          },
          {
            "البند": "macOS وLinux",
            "الرابط": "`git clone` ثم `uv run start.py`"
          },
          {
            "البند": "الوثائق",
            "الرابط": "[دليل البدء](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[GitHub Releases](https://github.com/Huanshere/VideoLingo/releases)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة خصوصية الموقع](https://videolingo.io/en/privacy)"
          }
        ],
        "note": "لا يوجد مثبّت موقّع: لا تُرفق إصدارات GitHub أي ملفات، وطريق Windows سكربت داخل أرشيف الشيفرة المصدرية. يحتاج macOS وLinux إلى الطرفية. يتطلب التشغيل الأول اتصالًا بالإنترنت وينزّل عدة جيجابايت من نماذج الكلام. رابط الخصوصية يخص الموقع ويغطي خدمته المستضافة."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "VideoLingo"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "VideoLingo": "3.2.0"
          },
          {
            "البند": "آخر تحديث",
            "VideoLingo": "17 ديسمبر 2026"
          },
          {
            "البند": "الترخيص",
            "VideoLingo": "Apache-2.0"
          },
          {
            "البند": "المنصة",
            "VideoLingo": "Windows وmacOS وLinux"
          },
          {
            "البند": "التعرف على الكلام",
            "VideoLingo": "Qwen3-ASR، محلي افتراضيًا"
          },
          {
            "البند": "الترجمة",
            "VideoLingo": "نقطة وصول متوافقة مع OpenAI من اختيارك"
          },
          {
            "البند": "الدبلجة",
            "VideoLingo": "اختيارية؛ أصوات محلية أو عبر الإنترنت"
          },
          {
            "البند": "واجهة HTTP محلية",
            "VideoLingo": "نعم"
          },
          {
            "البند": "السعر",
            "VideoLingo": "مجاني؛ الخدمات المرتبطة بمقابل"
          },
          {
            "البند": "المشرف",
            "VideoLingo": "فرد (مستخدم GitHub باسم Huanshere)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-videolingo",
        "title": "ماذا يفعل VideoLingo",
        "content": [
          "**يجمع VideoLingo التعرف على الكلام وترجمة الترجمات النصية وتقسيمها والدبلجة في واجهة متصفح واحدة.** يكتب ملفات الترجمة ويمكنه إنتاج فيديو مترجم أو مدبلج. ويمكنه أيضًا جلب فيديو من YouTube عبر yt-dlp أو أخذ ملف SRT الخاص بك.",
          "تستخدم الترجمة قائمة مصطلحات (قائمتك مع ما يولّده الذكاء الاصطناعي)، ومرحلة ترجمة مباشرة مع مراجعة وإعادة صياغة اختياريتين، وتقسيمًا للترجمات بحدود طول. يمكنك الإيقاف المؤقت أو الاستئناف أو التوقف في كل خطوة. يذكر الملف التمهيدي ثماني لغات إدخال؛ أما لغات الدبلجة فتعتمد على محرك الصوت.",
          "يقدّم الموقع videolingo.io أيضًا نسخة مستضافة بباقات خاصة بها. تتناول هذه المراجعة البرنامج المفتوح المصدر الذي تشغّله بنفسك."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "ما يعمل محليًا",
        "content": [
          "**التعرف على الكلام هو الجزء المحلي؛ أما الترجمة ومعظم الأصوات فتعتمد على الخدمات التي تربطها.**",
          "على Windows وLinux تُعد بطاقة NVIDIA الطريق السريع الموثّق؛ ويستخدم Apple Silicon مكتبة MLX على macOS 14 أو أحدث. يعمل المعالج وحده لكن ببطء، وتقترح الوثائق النموذج الأصغر 0.6B. ولا تذكر أرقامًا للذاكرة أو VRAM."
        ],
        "columns": [
          "الخطوة",
          "مكان التشغيل"
        ],
        "rows": [
          {
            "الخطوة": "التعرف على الكلام",
            "مكان التشغيل": "محلي (Qwen3-ASR)؛ توجد خيارات سحابية"
          },
          {
            "الخطوة": "الترجمة",
            "مكان التشغيل": "نقطة الوصول المتوافقة مع OpenAI لديك"
          },
          {
            "الخطوة": "نموذج ترجمة محلي",
            "مكان التشغيل": "مسموح حسب الوثائق؛ لم نتحقق منه"
          },
          {
            "الخطوة": "دبلجة GPT-SoVITS",
            "مكان التشغيل": "محلية؛ الصينية والإنجليزية فقط"
          },
          {
            "الخطوة": "دبلجة بأصوات أخرى",
            "مكان التشغيل": "عبر الإنترنت (OpenAI وFish Audio وEdge TTS)"
          },
          {
            "الخطوة": "تنزيل الفيديو",
            "مكان التشغيل": "عبر الإنترنت باستخدام yt-dlp"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**ما يغادر جهازك يعتمد على المحركات التي تختارها.** لم تفحص PromptQuorum حركة الشبكة."
        ],
        "items": [
          "يُبقي التعرف المحلي الصوت على جهازك؛ وتُنزَّل النماذج من Hugging Face عند أول استخدام.",
          "ترسل الترجمة نص الترجمات إلى نقطة الوصول التي تضبطها: الخادم المحلي يُبقيه على جهازك، ومزوّد السحابة يستلمه.",
          "يستلم ElevenLabs وMAI-Transcribe-2 الصوت؛ ويذكر الملف التمهيدي أن ذلك قد يترتب عليه رسوم.",
          "ترسل الدبلجة الأسطر المترجمة إلى خدمة الصوت؛ وتذكر الوثائق أن Edge TTS يحتاج إلى اتصال بالشبكة.",
          "يسرد الملف التمهيدي قيودًا: الضجيج الخلفي والكلام متعدد اللغات قد يضرّان بالتعرف، وتوقيت الدبلجة غير مضمون، ولا يُعطى كل متحدث صوتًا منفصلًا.",
          "تغطي سياسة خصوصية الموقع الخدمة المستضافة لا البرنامج الذي تشغّله؛ وتذكر أن المحتوى المرفوع يُحذف بعد 30 يومًا وتسمّي Cloudflare وTogether AI مزوّدين للخدمة."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VideoLingo مقابل البدائل",
        "content": [
          "تحوّل هذه الأدوات أيضًا الفيديو المنطوق إلى ترجمات نصية أو ترجمات لغوية."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "VideoLingo",
            "اخترها إذا": "تريد ترجمات ثنائية اللغة ودبلجة اختيارية بتعرّف محلي",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[pyVideoTrans](/ar/power-local-llm/pyvideotrans-review)",
            "اخترها إذا": "تريد أداة واحدة بخيارات محركات كثيرة",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Sablate](/ar/power-local-llm/sablate-review)",
            "اخترها إذا": "تريد أداة سطح مكتب تدمج الترجمات في الفيديو",
            "السعر": "باقة مجانية وPro مدفوعة"
          },
          {
            "الأداة": "[Subtitle Edit](/ar/power-local-llm/subtitle-edit-review)",
            "اخترها إذا": "تريد محرر ترجمات مع تفريغ محلي اختياري",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل VideoLingo مجاني؟",
            "a": "الشيفرة مجانية الاستخدام. تدفع للخدمات التي تربطها، ولنسخة الموقع المستضافة باقات منفصلة."
          },
          {
            "q": "هل يحتاج إلى بطاقة رسوميات؟",
            "a": "بطاقة NVIDIA هي الطريق السريع الموثّق على Windows وLinux. يعمل المعالج وحده لكن ببطء، وتقترح الوثائق النموذج الأصغر 0.6B."
          },
          {
            "q": "هل يعمل مع Ollama؟",
            "a": "تقول الوثائق فقط إنه يمكن استخدام خادم محلي متوافق مع OpenAI وإن حقل المفتاح لا يجوز أن يكون فارغًا. لا تسمّي خادمًا بعينه وتشترط مخرجات JSON منظّمة، لذلك لا تستطيع PromptQuorum تأكيد عمل نموذج محلي محدد."
          },
          {
            "q": "هل أستطيع الترجمة دون دبلجة؟",
            "a": "نعم. الدبلجة اختيارية، ويمكنك استيراد ملف SRT الخاص بك للترجمة."
          },
          {
            "q": "هل له تطبيق سطح مكتب؟",
            "a": "لا. يفتح واجهة ويب محلية في المتصفح؛ وتتوفر واجهة HTTP محلية للسكربتات."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب VideoLingo من يريد ترجمات ثنائية اللغة، ودبلجة اختيارية، مع تعرّف على الكلام على جهازه، ويستطيع توفير نقطة وصول للترجمة.",
          "التحفظات: الترجمة ومعظم الأصوات عبر الإنترنت ما لم تُعدّ خوادم محلية، وتنزيلات النماذج كبيرة، والإعداد سكربت لا مثبّتًا موقّعًا، ولم تختبر PromptQuorum جودة الترجمة ولا الدبلجة."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[ملف README على GitHub](https://github.com/Huanshere/VideoLingo) — الميزات وخطوات التثبيت والقيود والترخيص.",
          "[دليل البدء](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md) — إعداد نقطة الوصول والتعرف والعتاد.",
          "[الإصدار 3.2.0](https://github.com/Huanshere/VideoLingo/releases/tag/v3.2.0) — الإصدار وملاحظاته.",
          "[الموقع](https://videolingo.io) — الخدمة المستضافة.",
          "[سياسة الخصوصية](https://videolingo.io/en/privacy) — معالجة بيانات الخدمة المستضافة.",
          "[شروط الخدمة](https://videolingo.io/en/terms) — القانون المطبّق."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[أدوات الصوت والكلام المحلية: مقارنة](/ar/power-local-llm/local-llm-voice-audio-compared) — تحويل النص إلى كلام والتعرف على الكلام ووكلاء الصوت جنبًا إلى جنب.",
          "[دليل تطبيقات الذكاء المحلي](/ar/directory) — المزيد من أدوات الذكاء المحلي."
        ]
      }
    }
  },
  ko: {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-20",
    "dateModified": "2026-12-20",
    "next_refresh_due": "2027-06-20",
    "theme": "Voice, Speech & Multimodal",
    "heroImage": "/images/videolingo-review-hero-ko.webp",
    "title": "VideoLingo 리뷰: 로컬 음성 인식 기반 영상 번역",
    "seoTitle": "VideoLingo 리뷰: 로컬 음성 인식 영상 번역",
    "intro": "VideoLingo는 영상을 이중 언어 자막으로 만들고, 원하면 더빙 버전까지 만들어 주는 오픈소스 도구입니다. 음성 인식은 기본적으로 내 컴퓨터에서 실행되고, 번역과 대부분의 더빙 음성은 직접 고른 AI 서비스를 거칩니다. 이 리뷰는 설치, 로컬로 도는 단계, 외부로 나가는 데이터, 비교 대상을 다룹니다.",
    "metaDescription": "VideoLingo는 이중 언어 자막과 선택형 더빙을 지원하는 Apache-2.0 영상 번역 도구입니다. 로컬 음성 인식, 데이터 흐름, 설치, 대안을 정리했습니다.",
    "twitterDescription": "VideoLingo 리뷰: 로컬 음성 인식과 직접 고른 AI 서비스를 쓰는 오픈소스 영상 번역. 출처 확인 완료, 직접 테스트는 하지 않았습니다.",
    "audience": "이중 언어 자막이나 더빙을 만들고 싶고, 스크립트 방식 설치와 AI 서비스 연결이 가능한 영상 제작자와 번역가.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "videolingo review",
    "targetKeywords": [
      "videolingo 리뷰",
      "영상 번역 소프트웨어",
      "이중 언어 자막 생성",
      "ai 더빙 오픈소스",
      "로컬 음성 인식 영상"
    ],
    "current_models_mentioned": [
      "qwen3-asr",
      "qwen3-forcedaligner"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**VideoLingo는 영상에서 이중 언어 자막과 선택형 더빙까지 이어지는 오픈소스 파이프라인이며, 음성 인식은 기본적으로 로컬에서 실행됩니다.** 하이브리드 방식으로, 번역에는 직접 준비하는 OpenAI 호환 엔드포인트가 필요하고 대부분의 더빙 음성은 온라인 서비스입니다. 이 리뷰는 저장소, 문서, 웹사이트를 바탕으로 했으며 직접 테스트하지 않았습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "VideoLingo는 완전히 로컬에서 실행됩니까?",
        "answer": "기본 설정에서는 그렇지 않습니다. 음성 인식은 로컬이지만 번역에는 OpenAI 호환 엔드포인트가 필요합니다. 문서는 로컬 호환 서버도 쓸 수 있다고만 하며 구체적인 서버는 밝히지 않았고, PromptQuorum은 로컬 구성을 확인하지 않았습니다.",
        "bullets": [
          "Apache-2.0 라이선스로 무료입니다. 연결한 AI 서비스는 해당 업체가 직접 요금을 청구합니다.",
          "Windows, macOS, Linux에서 실행되며 화면은 브라우저에서 열립니다.",
          "웹사이트에는 별도의 호스팅 버전(자체 요금제)도 있습니다."
        ],
        "updatedDate": "2026-12-20"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "VideoLingo 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-videolingo"
      },
      {
        "label": "로컬로 실행되는 부분",
        "anchor": "local-setup"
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
            "text": "VideoLingo는 영상을 이중 언어 자막과 선택형 더빙으로 번역하는 오픈소스 도구입니다."
          },
          {
            "type": "plain-terms",
            "text": "영상을 넣으면 말한 내용을 받아 적고, 번역하고, 자막을 정리하며, 원하면 음성 번역도 덧붙입니다."
          }
        ],
        "items": [
          "단계는 영상 다운로드 또는 가져오기, 받아쓰기, 자막 분할, 번역, 선택형 더빙입니다.",
          "음성 인식은 내 컴퓨터에서 Qwen3-ASR과 Qwen3-ForcedAligner를 쓰며, ElevenLabs와 MAI-Transcribe-2는 클라우드 옵션입니다.",
          "더빙 음성은 GPT-SoVITS가 로컬이고, OpenAI, Fish Audio, SiliconFlow, Edge TTS는 온라인입니다.",
          "버전 3.2.0은 2026년 11월 13일에 공개되었습니다.",
          "로컬 HTTP API로 스크립트에서 같은 파이프라인을 쓸 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "VideoLingo 받기",
        "content": [
          "**Windows에서는 릴리스의 소스 코드 ZIP을 내려받아 압축을 풀고 `OneKeyStart.bat`을 더블클릭합니다. macOS와 Linux에서는 저장소를 클론한 뒤 `uv run start.py`를 실행합니다.** 첫 실행 때 필요한 구성 요소를 설치하고 브라우저에서 VideoLingo가 열리며, 사이드바에 번역용 엔드포인트, 키, 모델을 입력합니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[videolingo.io](https://videolingo.io)"
          },
          {
            "항목": "소스 코드",
            "링크": "[GitHub의 VideoLingo](https://github.com/Huanshere/VideoLingo)"
          },
          {
            "항목": "Windows",
            "링크": "[최신 릴리스](https://github.com/Huanshere/VideoLingo/releases/latest) 후 `OneKeyStart.bat`"
          },
          {
            "항목": "macOS·Linux",
            "링크": "`git clone` 후 `uv run start.py`"
          },
          {
            "항목": "문서",
            "링크": "[시작 가이드](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md)"
          },
          {
            "항목": "릴리스",
            "링크": "[GitHub Releases](https://github.com/Huanshere/VideoLingo/releases)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[웹사이트 개인정보 처리방침](https://videolingo.io/en/privacy)"
          }
        ],
        "note": "서명된 설치 프로그램은 없습니다. GitHub Releases에는 첨부 파일이 없고, Windows 방법은 소스 ZIP 안의 스크립트입니다. macOS와 Linux에서는 터미널이 필요합니다. 첫 실행에는 인터넷 연결이 필요하며 수 GB의 음성 모델을 내려받습니다. 개인정보 처리방침 링크는 웹사이트의 것으로, 호스팅 서비스에 적용됩니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "VideoLingo"
        ],
        "rows": [
          {
            "항목": "버전",
            "VideoLingo": "3.2.0"
          },
          {
            "항목": "최근 업데이트",
            "VideoLingo": "2026년 12월 17일"
          },
          {
            "항목": "라이선스",
            "VideoLingo": "Apache-2.0"
          },
          {
            "항목": "플랫폼",
            "VideoLingo": "Windows, macOS, Linux"
          },
          {
            "항목": "음성 인식",
            "VideoLingo": "Qwen3-ASR, 기본 로컬"
          },
          {
            "항목": "번역",
            "VideoLingo": "직접 고른 OpenAI 호환 엔드포인트"
          },
          {
            "항목": "더빙",
            "VideoLingo": "선택 사항, 로컬 또는 온라인 음성"
          },
          {
            "항목": "로컬 HTTP API",
            "VideoLingo": "있음"
          },
          {
            "항목": "가격",
            "VideoLingo": "무료, 연결한 AI 서비스는 유료"
          },
          {
            "항목": "메인테이너",
            "VideoLingo": "개인(GitHub 사용자 Huanshere)"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-videolingo",
        "title": "VideoLingo의 기능",
        "content": [
          "**VideoLingo는 음성 인식, 자막 번역, 자막 분할, 더빙을 브라우저 화면 하나에 묶었습니다.** 자막 파일을 만들고 자막이 들어간 영상이나 더빙된 영상도 만들 수 있습니다. yt-dlp로 YouTube 영상을 가져오거나 내 SRT 파일을 불러올 수도 있습니다.",
          "번역은 용어 목록(직접 만든 것과 AI가 만든 것), 선택형 검토와 다듬기를 곁들인 직접 번역, 길이 제한이 있는 자막 분할을 사용합니다. 각 단계에서 일시 정지, 재개, 중지가 가능합니다. README는 입력 언어 8개를 꼽으며, 더빙 언어는 음성 엔진에 따라 달라집니다.",
          "웹사이트 videolingo.io에는 자체 요금제가 있는 호스팅 버전도 있습니다. 이 리뷰는 직접 실행하는 오픈소스 프로그램을 다룹니다."
        ]
      },
      "details": {
        "id": "local-setup",
        "title": "로컬로 실행되는 부분",
        "content": [
          "**로컬로 도는 것은 음성 인식이며, 번역과 대부분의 음성은 연결한 서비스에 달려 있습니다.**",
          "Windows와 Linux에서는 NVIDIA GPU가 문서화된 빠른 방법이고, Apple Silicon은 macOS 14 이상에서 MLX를 사용합니다. CPU만으로도 실행되지만 느리며, 문서는 더 작은 0.6B 모델을 권합니다. RAM이나 VRAM 수치는 밝히지 않았습니다."
        ],
        "columns": [
          "단계",
          "실행 위치"
        ],
        "rows": [
          {
            "단계": "음성 인식",
            "실행 위치": "로컬(Qwen3-ASR), 클라우드 옵션 있음"
          },
          {
            "단계": "번역",
            "실행 위치": "내 OpenAI 호환 엔드포인트"
          },
          {
            "단계": "로컬 번역 모델",
            "실행 위치": "문서상 가능, 여기서는 미확인"
          },
          {
            "단계": "GPT-SoVITS 더빙",
            "실행 위치": "로컬, 중국어와 영어만"
          },
          {
            "단계": "그 외 더빙 음성",
            "실행 위치": "온라인(OpenAI, Fish Audio, Edge TTS)"
          },
          {
            "단계": "영상 다운로드",
            "실행 위치": "온라인, yt-dlp 사용"
          }
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**내 컴퓨터 밖으로 나가는 데이터는 선택한 엔진에 따라 달라집니다.** PromptQuorum은 네트워크 트래픽을 살펴보지 않았습니다."
        ],
        "items": [
          "로컬 인식은 오디오를 내 컴퓨터에 두며, 모델은 처음 사용할 때 Hugging Face에서 내려받습니다.",
          "번역은 자막 텍스트를 설정한 엔드포인트로 보냅니다. 로컬 서버라면 내 컴퓨터에 머물고, 클라우드 업체라면 그쪽이 받습니다.",
          "ElevenLabs와 MAI-Transcribe-2는 오디오를 받으며, README는 요금이 발생할 수 있다고 밝힙니다.",
          "더빙은 번역한 문장을 음성 서비스로 보내며, 문서에 따르면 Edge TTS는 네트워크 연결이 필요합니다.",
          "README가 밝힌 한계는 배경 소음과 여러 언어가 섞인 음성이 인식에 영향을 줄 수 있다는 점, 더빙 타이밍이 보장되지 않는다는 점, 화자마다 다른 목소리가 배정되지 않는다는 점입니다.",
          "웹사이트의 개인정보 처리방침은 호스팅 서비스에 적용되며 직접 실행하는 프로그램에는 적용되지 않습니다. 업로드는 30일 후 삭제되며 Cloudflare와 Together AI를 서비스 제공업체로 든다고 밝힙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "VideoLingo와 대안 비교",
        "content": [
          "이 도구들도 말이 담긴 영상을 자막이나 번역으로 바꿔 줍니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "VideoLingo",
            "이럴 때 선택": "로컬 인식으로 이중 언어 자막과 선택형 더빙을 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[pyVideoTrans](/ko/power-local-llm/pyvideotrans-review)",
            "이럴 때 선택": "엔진 선택지가 많은 도구 하나를 원할 때",
            "가격": "무료"
          },
          {
            "도구": "[Sablate](/ko/power-local-llm/sablate-review)",
            "이럴 때 선택": "자막을 영상에 입히는 데스크톱 도구를 원할 때",
            "가격": "무료 플랜, Pro는 유료"
          },
          {
            "도구": "[Subtitle Edit](/ko/power-local-llm/subtitle-edit-review)",
            "이럴 때 선택": "로컬 받아쓰기를 선택할 수 있는 자막 편집기를 원할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "VideoLingo는 무료입니까?",
            "a": "코드는 무료로 쓸 수 있습니다. 연결한 AI 서비스 요금은 따로 내야 하며, 웹사이트의 호스팅 버전에는 별도 요금제가 있습니다."
          },
          {
            "q": "GPU가 필요합니까?",
            "a": "Windows와 Linux에서는 NVIDIA GPU가 문서화된 빠른 방법입니다. CPU만으로도 실행되지만 느리며, 문서는 더 작은 0.6B 모델을 권합니다."
          },
          {
            "q": "Ollama를 쓸 수 있습니까?",
            "a": "문서는 로컬 OpenAI 호환 서버를 쓸 수 있고 키 입력란을 비워 둘 수 없다고만 말합니다. 구체적인 서버를 밝히지 않았고 구조화된 JSON 출력이 필요하므로, 특정 로컬 모델이 동작하는지는 PromptQuorum이 확인할 수 없습니다."
          },
          {
            "q": "더빙 없이 번역만 할 수 있습니까?",
            "a": "가능합니다. 더빙은 선택 사항이며, 내 SRT 파일을 불러와 번역할 수도 있습니다."
          },
          {
            "q": "데스크톱 앱이 있습니까?",
            "a": "없습니다. 브라우저에서 로컬 웹 화면이 열리며, 스크립트용 로컬 HTTP API도 있습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "VideoLingo는 내 컴퓨터에서 음성 인식을 하고, 이중 언어 자막과 필요하면 더빙까지 만들고 싶으며, 번역용 엔드포인트를 준비할 수 있는 사람에게 맞습니다.",
          "유의할 점은 로컬 서버를 직접 구축하지 않으면 번역과 대부분의 음성이 온라인이라는 것, 모델 다운로드 용량이 크다는 것, 설치가 서명된 설치 프로그램이 아닌 스크립트 방식이라는 것, 번역과 더빙 품질을 PromptQuorum이 테스트하지 않았다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[GitHub README](https://github.com/Huanshere/VideoLingo) — 기능, 설치 방법, 한계, 라이선스.",
          "[시작 가이드](https://github.com/Huanshere/VideoLingo/blob/main/docs/pages/docs/start.en-US.md) — 엔드포인트 설정, 인식, 하드웨어.",
          "[릴리스 3.2.0](https://github.com/Huanshere/VideoLingo/releases/tag/v3.2.0) — 버전과 릴리스 노트.",
          "[웹사이트](https://videolingo.io) — 호스팅 서비스.",
          "[개인정보 처리방침](https://videolingo.io/en/privacy) — 호스팅 서비스의 데이터 처리.",
          "[이용약관](https://videolingo.io/en/terms) — 준거법."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[로컬 음성·오디오 도구 비교](/ko/power-local-llm/local-llm-voice-audio-compared) — 음성 합성, 음성 인식, 음성 에이전트를 나란히 비교.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  },
}
