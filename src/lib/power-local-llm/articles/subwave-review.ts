// SUB/WAVE Review: self-hosted personal internet radio station with an AI DJ (your music library, one shared Icecast stream, swappable language model and voice, local or cloud)
// Slug: subwave-review
// Facts read 2026-12-23 from getsubwave.com (home, download, privacy, terms, setup, manual), github.com/perminder-klair/subwave (README, releases), getsubwave/subwave-desktop and getsubwave/app releases, and the GitHub API.
// Not hands-on tested, no network capture. HQ not stated in the privacy policy or terms (no company, address or governing country named) -> no HQ flag.
// Stale-project warning is OFF (server release v1.39.0 and last commit on 2026-12-22; desktop v0.17.1 on 2026-12-22).
// The maker's music-licensing disclaimer (README, terms) is stated in the review; the review makes no licensing claim of its own.

import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/subwave-review-hero-en.webp",
    "title": "SUB/WAVE Review: Personal Radio With an AI DJ",
    "seoTitle": "SUB/WAVE Review: Self-Hosted Radio Station With an AI DJ",
    "intro": "SUB/WAVE is open-source software for a personal internet radio station: one shared stream built from your own music library, with an AI DJ that picks the next track and talks between songs. You choose the language model and the voice, local or cloud. This review covers setup, the local route, privacy, the music-licensing duty and what to compare.",
    "metaDescription": "SUB/WAVE is an MIT-licensed personal radio station: your music library, one shared stream and an AI DJ with a language model and voice you choose.",
    "twitterDescription": "SUB/WAVE review: self-hosted personal radio with an AI DJ, local or cloud models and voices, and apps for desktop and phones.",
    "audience": "Self-hosters with a music library on Navidrome, Jellyfin or Plex who want a shared radio-style stream with an AI DJ, and who can run Docker or use the desktop app.",
    "readTime": "5 min read",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "subwave review",
    "targetKeywords": [
      "subwave review",
      "ai dj radio station",
      "self hosted internet radio",
      "ollama ai dj",
      "navidrome jellyfin radio"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Piper",
      "Kokoro"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SUB/WAVE turns your own music library into one shared internet radio stream with an AI DJ that can run on local models.** The DJ picks tracks, writes short intros and speaks them with a voice you choose; the language model can run through Ollama on your own hardware or at a cloud provider.",
    "quickAnswerTop": {
      "en": {
        "question": "Can SUB/WAVE run its AI DJ locally?",
        "answer": "Yes, according to the project: the language model can be Ollama or any OpenAI-compatible server, and the Piper and Kokoro speech engines run inside the station. Cloud models and voices are optional choices.",
        "bullets": [
          "MIT licence; the station software is free, the desktop Studio is free for 7 days and then takes a one-time licence, and paid DJ Brain and Hosted plans are optional.",
          "Server v1.41.0 and desktop app v0.20.0 were both released on 29 December 2026; iPhone and Android listener apps are in the stores.",
          "The software grants no music rights; streaming beyond private use is the operator’s licensing duty, per the README."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Get SUB/WAVE",
        "anchor": "get-it"
      },
      {
        "label": "At a Glance",
        "anchor": "at-a-glance"
      },
      {
        "label": "What It Does",
        "anchor": "what-is-subwave"
      },
      {
        "label": "How to Set Up SUB/WAVE",
        "anchor": "setup"
      },
      {
        "label": "Models, Voices and Hardware",
        "anchor": "models-and-voices"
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
            "text": "SUB/WAVE is open-source software that runs a personal internet radio station from your own music library, with an AI DJ that picks tracks and talks between them."
          },
          {
            "type": "plain-terms",
            "text": "You connect your music library and a language model, the DJ writes and speaks the intros, and everyone who tunes in hears the same stream at the same time."
          }
        ],
        "items": [
          "One Icecast stream that all listeners hear at once, with no skip button and no per-listener shuffle.",
          "The DJ picks from your Navidrome, Jellyfin or Plex library and speaks intros, station idents, the time and the weather.",
          "The language model (Ollama, Anthropic, OpenAI, Google, DeepSeek, OpenRouter or an OpenAI-compatible server) and the voice (Piper, Kokoro, Chatterbox, PocketTTS, OpenAI, ElevenLabs) can be switched in the admin console.",
          "Players for macOS, Windows, Linux, iPhone, Android and the browser, plus an MCP server that other agents can call.",
          "The software grants no music rights; public streaming needs licences that the operator must clear."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Not hands-on tested: this review rests on the project’s website, documentation and repository."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get SUB/WAVE",
        "content": [
          "**Install the desktop app from getsubwave.com to listen or start a station on a Mac, or run `curl -fsSL https://cli.getsubwave.com | sh` and `subwave setup` on a Linux host.** The iPhone and Android apps are listener players for any station."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Website",
            "Link": "[getsubwave.com](https://www.getsubwave.com/)"
          },
          {
            "Item": "Source code",
            "Link": "[SUB/WAVE on GitHub](https://github.com/perminder-klair/subwave)"
          },
          {
            "Item": "Download",
            "Link": "[Desktop app downloads](https://www.getsubwave.com/download)"
          },
          {
            "Item": "App Store",
            "Link": "[SUB/WAVE on the App Store](https://apps.apple.com/app/sub-wave/id6778786696)"
          },
          {
            "Item": "Google Play",
            "Link": "[SUB/WAVE on Google Play](https://play.google.com/store/apps/details?id=com.getsubwave.app)"
          },
          {
            "Item": "Setup guide",
            "Link": "[Setup walkthrough](https://www.getsubwave.com/setup)"
          },
          {
            "Item": "Operator manual",
            "Link": "[Operator manual](https://www.getsubwave.com/manual)"
          },
          {
            "Item": "Releases",
            "Link": "[GitHub Releases](https://github.com/perminder-klair/subwave/releases)"
          },
          {
            "Item": "Privacy policy",
            "Link": "[Privacy policy](https://www.getsubwave.com/privacy)"
          },
          {
            "Item": "Terms",
            "Link": "[Terms of use](https://www.getsubwave.com/terms)"
          }
        ],
        "note": "The download page says the desktop app can install a whole station on the computer: on a Mac it brings what it needs, on Linux it uses Docker. The Studio is free for 7 days, then takes a one-time licence. Checked on 1 January 2027."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "At a Glance",
        "columns": [
          "Attribute",
          "SUB/WAVE"
        ],
        "rows": [
          {
            "Attribute": "Version",
            "SUB/WAVE": "1.41.0 (station software), released 29 December 2026"
          },
          {
            "Attribute": "Last updated",
            "SUB/WAVE": "29 December 2026 (latest release)"
          },
          {
            "Attribute": "License",
            "SUB/WAVE": "MIT"
          },
          {
            "Attribute": "Platform",
            "SUB/WAVE": "Station: Docker on Linux, or the desktop app on a Mac; players: macOS, Windows, Linux, iOS, Android, browser"
          },
          {
            "Attribute": "Hardware",
            "SUB/WAVE": "No minimum stated; the optional heavy speech sidecar adds about 5 to 6 GB"
          },
          {
            "Attribute": "Mobile apps",
            "SUB/WAVE": "Listener apps for iPhone and Android"
          },
          {
            "Attribute": "Price",
            "SUB/WAVE": "Free station software; paid desktop Studio licence, DJ Brain and Hosted are optional"
          },
          {
            "Attribute": "Maker",
            "SUB/WAVE": "Perminder Singh Klair; no company named"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-subwave",
        "title": "What SUB/WAVE Does",
        "content": [
          "**SUB/WAVE turns your music library into a radio station with an AI DJ.** A station is one Icecast stream: the DJ persona picks the next track, writes a short intro and says it over the fade, and listeners can ask for music in plain language.",
          "Up to 24 personas can share a roster, a weekly schedule gives each slot its own persona and mood, and skills add segments such as weather and news that you can rewrite in the admin console. Playlists can be described in plain language and topped up as new music arrives.",
          "Around the station sit eight player skins, a Library Observatory map of analysed tracks, a private station mode with a password, multi-station profiles, scrobbling to Last.fm and ListenBrainz, Home Assistant recipes and an MCP server."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up SUB/WAVE",
        "content": [
          "**These steps follow the [README](https://github.com/perminder-klair/subwave) for a Linux host.**"
        ],
        "numberedItems": [
          "Prepare a Linux host with Docker Compose and a music library; the README recommends Navidrome 0.62 or newer.",
          "Run `curl -fsSL https://cli.getsubwave.com | sh`, then `subwave setup`.",
          "Alternatively use `docker-compose.yml` with an `.env` file that sets `ADMIN_USER`, `ADMIN_PASS` and `SITE_URL`, then run `docker compose up -d`.",
          "Open `/onboarding` and choose the music source, language model and voice.",
          "Optional: add voice cloning and PocketTTS with `docker compose --profile tts-heavy up -d`."
        ]
      },
      "details": {
        "id": "models-and-voices",
        "title": "Models, Voices and Hardware",
        "content": [
          "**The AI DJ needs two choices from you: a language model and a voice.** The README lists Ollama, Anthropic, OpenAI, Google, DeepSeek, OpenRouter and any OpenAI-compatible server for the model, and six speech engines for the voice; both can be changed in the admin console without redeploying.",
          "Piper and Kokoro run inside the station for fast local speech. The optional heavy sidecar adds Chatterbox voice cloning and PocketTTS and, per the README, about 5 to 6 GB of PyTorch. A daily token budget can cap hosted-model spend, after which the music continues without chatter."
        ],
        "columns": [
          "Part",
          "Options",
          "Where it runs"
        ],
        "rows": [
          {
            "Part": "Language model",
            "Options": "Ollama or an OpenAI-compatible server",
            "Where it runs": "Your own server or network"
          },
          {
            "Part": "Language model",
            "Options": "Anthropic, OpenAI, Google, DeepSeek, OpenRouter",
            "Where it runs": "The provider you pick"
          },
          {
            "Part": "Speech",
            "Options": "Piper and Kokoro inside the station",
            "Where it runs": "Your own server"
          },
          {
            "Part": "Speech",
            "Options": "Chatterbox and PocketTTS sidecar",
            "Where it runs": "Your own server"
          },
          {
            "Part": "Speech",
            "Options": "OpenAI or ElevenLabs",
            "Where it runs": "The provider you pick"
          },
          {
            "Part": "Music",
            "Options": "Navidrome, Jellyfin, Plex or a source plugin",
            "Where it runs": "Your own library"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware Requirements",
        "items": [
          "**Host:** one Linux machine with Docker Compose, or the desktop app on a Mac or Linux computer.",
          "**GPU:** optional; an NVIDIA GPU can be used through CUDA.",
          "**Downloads:** the README gives about 1.1 GB for the analyzer image and 1.9 GB for the heavy image, plus about 5 to 6 GB of PyTorch for the heavy speech sidecar.",
          "**Memory:** no fixed minimum is stated."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Ask in plain language:** listeners request music and the DJ picks from your library.",
          "**Plan a week:** give each time slot its own persona and mood.",
          "**Add segments:** weather and news skills can be rewritten in the admin console.",
          "**Keep it private:** private station mode puts the player behind a password."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Changing the admin login without recreating the container.** The [update notes](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md) say the values come from the root `.env` file.",
          "**Repeated wrong passwords.** The same notes say ten failed attempts lock the login for 15 minutes.",
          "**Silent stream while containers look healthy.** The notes point to Liquidsoap: check the broadcast logs and `state/logs/radio.log`, then restart the broadcast service.",
          "**Rolling back without a backup.** The library database only migrates forward, so back it up before upgrading."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacy and Limits",
        "content": [
          "**According to its privacy policy, the SUB/WAVE apps have no account, analytics, ads or third-party trackers, and the station server is run by whoever operates the station.**"
        ],
        "items": [
          "The policy, updated on 30 October 2026, says the station list stays on your device and a playback log of the last 300 lines stays in memory and leaves the phone only if you share it. It names no operating company, address or governing country.",
          "Tuning in connects the app directly to the station server, which can see standard request details such as your IP address; song-request text and an optional name go to that same station.",
          "If you choose a cloud language model or voice, the DJ prompts and the speech text go to that provider; the optional DJ Brain and Hosted plans run on the maker’s servers.",
          "Private station mode can hide the web player behind a password and require authentication on every stream mount, per the README.",
          "The software grants no rights to music. The README and terms say streaming to anyone but yourself counts as public performance, that the operator must clear the licences, and that a private station or cleared content avoids that duty. This is general information, not legal advice."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SUB/WAVE vs. Alternatives",
        "content": [
          "None of these is a radio station with an AI DJ; they cover neighbouring jobs in music and speech."
        ],
        "columns": [
          "Tool",
          "Pick it when",
          "Price"
        ],
        "rows": [
          {
            "Tool": "SUB/WAVE",
            "Pick it when": "You want your own radio station with one shared stream and an AI DJ",
            "Price": "Free; paid extras optional"
          },
          {
            "Tool": "[Murmur](/power-local-llm/murmur-review)",
            "Pick it when": "You want an iPhone app that composes new instrumental music on the device",
            "Price": "Free with in-app purchase"
          },
          {
            "Tool": "[YoVoice](/power-local-llm/yovoice-review)",
            "Pick it when": "You want a desktop studio for speech, voice cloning and songs with local models",
            "Price": "Free"
          },
          {
            "Tool": "[Audiosmith](/power-local-llm/audiosmith-review)",
            "Pick it when": "You want a Mac studio for speech, dubbing and transcription",
            "Price": "Free"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Is SUB/WAVE free?",
            "a": "The station software is MIT-licensed and free. The desktop Studio is free for 7 days from the first sign-in and then takes a one-time licence with a year of updates, per the download page, and the README describes paid DJ Brain and Hosted options. Cloud models and voices bill separately."
          },
          {
            "q": "Do I have to run a language model myself?",
            "a": "No. You can use a cloud provider or the project’s paid DJ Brain, and a local model through Ollama is optional. The model and voice can be changed in the admin console without redeploying."
          },
          {
            "q": "Does it generate music?",
            "a": "No. The README says the AI is the DJ, not the catalogue: the music comes from your own library, and the model picks what is next and talks between tracks."
          },
          {
            "q": "Do I need licences to broadcast?",
            "a": "Possibly. The README and terms say the software grants no music rights and that streaming to others usually needs licences for the compositions and the recordings; a private station or cleared content avoids that. This is general information, not legal advice."
          },
          {
            "q": "Is it maintained?",
            "a": "By the dates, yes: station software v1.41.0 and the desktop app v0.20.0 were both released on 29 December 2026, and listener apps for iPhone and Android are in the stores. The repository was created in May 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "SUB/WAVE suits self-hosters with a music library on Navidrome, Jellyfin or Plex who want a shared, radio-style stream with an AI DJ whose model and voice they choose.",
          "The reservations: the DJ needs a language model and a speech engine, and cloud ones send text to a provider; broadcasting beyond private use puts music licensing on you; no company or governing country is named; and the project is young and fast-moving."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[SUB/WAVE website](https://www.getsubwave.com/) — product pages and the AI DJ overview.",
          "[GitHub repository](https://github.com/perminder-klair/subwave) — README, licence and releases.",
          "[Desktop app downloads](https://www.getsubwave.com/download) — builds, Studio licence and station install.",
          "[Setup walkthrough](https://www.getsubwave.com/setup) — installation and onboarding.",
          "[Privacy policy](https://www.getsubwave.com/privacy) — what the apps collect.",
          "[Terms of use](https://www.getsubwave.com/terms) — operator responsibility for music.",
          "[Release v1.41.0](https://github.com/perminder-klair/subwave/releases/tag/v1.41.0) — current version and release date.",
          "[Update and troubleshooting notes](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md) — upgrade and repair steps."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[Murmur Review](/power-local-llm/murmur-review) — on-device AI music for iPhone.",
          "[YoVoice Review](/power-local-llm/yovoice-review) — a desktop studio for speech and songs.",
          "[Local AI App Directory](/directory) — more local AI tools."
        ]
      }
    },
    "originalSource": "https://www.getsubwave.com/",
    "nugget": {
      "angle": "AI DJ with a local model option",
      "fact": "The AI DJ can use a local language model through Ollama or an OpenAI-compatible server, and the Piper and Kokoro speech engines run inside the station.",
      "sourceUrl": "https://github.com/perminder-klair/subwave",
      "readDate": "2027-01-01"
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/subwave-review-hero-de.webp",
    "title": "SUB/WAVE Review: Persönliches Radio mit KI-DJ",
    "seoTitle": "SUB/WAVE Review: Selbst gehostetes Radio mit KI-DJ",
    "intro": "SUB/WAVE ist quelloffene Software für einen persönlichen Internetradiosender: ein gemeinsamer Stream aus Ihrer eigenen Musikbibliothek, mit einem KI-DJ, der den nächsten Titel wählt und zwischen den Liedern spricht. Sprachmodell und Stimme wählen Sie selbst, lokal oder in der Cloud. Diese Rezension behandelt Einrichtung, den lokalen Weg, Datenschutz, die Pflicht zur Musiklizenzierung und Alternativen.",
    "metaDescription": "SUB/WAVE ist ein persönlicher Radiosender unter MIT-Lizenz: Ihre Musikbibliothek, ein gemeinsamer Stream und ein KI-DJ mit wählbarem Modell und Stimme.",
    "twitterDescription": "SUB/WAVE: selbst gehostetes persönliches Radio mit KI-DJ, lokalen oder Cloud-Modellen und -Stimmen sowie Apps für Desktop und Smartphone.",
    "audience": "Selbsthoster mit einer Musikbibliothek in Navidrome, Jellyfin oder Plex, die einen gemeinsamen Radio-Stream mit KI-DJ wollen und Docker betreiben oder die Desktop-App nutzen können.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "subwave review",
    "targetKeywords": [
      "subwave test",
      "ki-dj radiosender",
      "selbst gehostetes internetradio",
      "ollama ki-dj",
      "navidrome jellyfin radio"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Piper",
      "Kokoro"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SUB/WAVE verwandelt Ihre eigene Musikbibliothek in einen gemeinsamen Internetradio-Stream mit KI-DJ, der mit lokalen Modellen laufen kann.** Der DJ wählt Titel, schreibt kurze Anmoderationen und spricht sie mit einer Stimme Ihrer Wahl; das Sprachmodell läuft über Ollama auf eigener Hardware oder bei einem Cloud-Anbieter.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann SUB/WAVE den KI-DJ lokal betreiben?",
        "answer": "Ja, laut Projekt: Das Sprachmodell kann Ollama oder ein beliebiger OpenAI-kompatibler Server sein, und die Sprach-Engines Piper und Kokoro laufen im Sender selbst. Cloud-Modelle und -Stimmen sind optionale Alternativen.",
        "bullets": [
          "MIT-Lizenz; die Sender-Software ist kostenlos, das Desktop-Studio ist 7 Tage kostenlos und braucht danach eine Einmallizenz, und kostenpflichtige DJ-Brain- und Hosted-Tarife sind optional.",
          "Server v1.41.0 und Desktop-App v0.20.0 erschienen beide am 29. Dezember 2026; Hörer-Apps für iPhone und Android sind in den Stores.",
          "Die Software gewährt keine Musikrechte; Streaming über den privaten Gebrauch hinaus ist laut README Lizenzpflicht des Betreibers."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Kurzantwort",
        "anchor": "quick-answer"
      },
      {
        "label": "SUB/WAVE herunterladen",
        "anchor": "get-it"
      },
      {
        "label": "Auf einen Blick",
        "anchor": "at-a-glance"
      },
      {
        "label": "Funktionen",
        "anchor": "what-is-subwave"
      },
      {
        "label": "SUB/WAVE einrichten",
        "anchor": "setup"
      },
      {
        "label": "Modelle, Stimmen und Hardware",
        "anchor": "models-and-voices"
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
            "text": "SUB/WAVE ist quelloffene Software, die aus Ihrer eigenen Musikbibliothek einen persönlichen Internetradiosender mit KI-DJ macht, der Titel wählt und dazwischen spricht."
          },
          {
            "type": "plain-terms",
            "text": "Sie verbinden Ihre Musikbibliothek und ein Sprachmodell, der DJ schreibt und spricht die Anmoderationen, und alle, die einschalten, hören denselben Stream zur selben Zeit."
          }
        ],
        "items": [
          "Ein Icecast-Stream, den alle Hörer gleichzeitig hören, ohne Überspringen und ohne individuelle Zufallswiedergabe.",
          "Der DJ wählt aus Ihrer Navidrome-, Jellyfin- oder Plex-Bibliothek und spricht Anmoderationen, Sender-Kennungen, Uhrzeit und Wetter.",
          "Sprachmodell (Ollama, Anthropic, OpenAI, Google, DeepSeek, OpenRouter oder ein OpenAI-kompatibler Server) und Stimme (Piper, Kokoro, Chatterbox, PocketTTS, OpenAI, ElevenLabs) lassen sich in der Admin-Konsole wechseln.",
          "Player für macOS, Windows, Linux, iPhone, Android und den Browser sowie ein MCP-Server, den andere Agenten aufrufen können.",
          "Die Software gewährt keine Musikrechte; öffentliches Streaming braucht Lizenzen, die der Betreiber einholen muss."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nicht selbst getestet: Diese Rezension beruht auf Website, Dokumentation und Repository des Projekts."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SUB/WAVE herunterladen",
        "content": [
          "**Installieren Sie die Desktop-App von getsubwave.com, um zu hören oder auf einem Mac einen Sender zu starten, oder führen Sie auf einem Linux-Host `curl -fsSL https://cli.getsubwave.com | sh` und `subwave setup` aus.** Die Apps für iPhone und Android sind Hörer-Player für jeden Sender."
        ],
        "columns": [
          "Angebot",
          "Link"
        ],
        "rows": [
          {
            "Angebot": "Website",
            "Link": "[getsubwave.com](https://www.getsubwave.com/)"
          },
          {
            "Angebot": "Quellcode",
            "Link": "[SUB/WAVE auf GitHub](https://github.com/perminder-klair/subwave)"
          },
          {
            "Angebot": "Download",
            "Link": "[Desktop-App-Downloads](https://www.getsubwave.com/download)"
          },
          {
            "Angebot": "App Store",
            "Link": "[SUB/WAVE im App Store](https://apps.apple.com/app/sub-wave/id6778786696)"
          },
          {
            "Angebot": "Google Play",
            "Link": "[SUB/WAVE bei Google Play](https://play.google.com/store/apps/details?id=com.getsubwave.app)"
          },
          {
            "Angebot": "Einrichtungsanleitung",
            "Link": "[Einrichtungsanleitung](https://www.getsubwave.com/setup)"
          },
          {
            "Angebot": "Betreiberhandbuch",
            "Link": "[Betreiberhandbuch](https://www.getsubwave.com/manual)"
          },
          {
            "Angebot": "Releases",
            "Link": "[GitHub Releases](https://github.com/perminder-klair/subwave/releases)"
          },
          {
            "Angebot": "Datenschutzerklärung",
            "Link": "[Datenschutzerklärung](https://www.getsubwave.com/privacy)"
          },
          {
            "Angebot": "Nutzungsbedingungen",
            "Link": "[Nutzungsbedingungen](https://www.getsubwave.com/terms)"
          }
        ],
        "note": "Laut Download-Seite kann die Desktop-App einen ganzen Sender auf dem Rechner einrichten: Auf dem Mac bringt sie mit, was sie braucht, unter Linux nutzt sie Docker. Das Studio ist 7 Tage kostenlos und braucht danach eine Einmallizenz. Geprüft am 1. Januar 2027."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Auf einen Blick",
        "columns": [
          "Merkmal",
          "SUB/WAVE"
        ],
        "rows": [
          {
            "Merkmal": "Version",
            "SUB/WAVE": "1.41.0 (Sender-Software), veröffentlicht am 29. Dezember 2026"
          },
          {
            "Merkmal": "Letztes Update",
            "SUB/WAVE": "29. Dezember 2026 (letztes Release)"
          },
          {
            "Merkmal": "Lizenz",
            "SUB/WAVE": "MIT"
          },
          {
            "Merkmal": "Plattform",
            "SUB/WAVE": "Sender: Docker unter Linux oder Desktop-App auf dem Mac; Player: macOS, Windows, Linux, iOS, Android, Browser"
          },
          {
            "Merkmal": "Hardware",
            "SUB/WAVE": "Kein Minimum genannt; das optionale schwere Sprach-Sidecar braucht etwa 5 bis 6 GB zusätzlich"
          },
          {
            "Merkmal": "Mobile Apps",
            "SUB/WAVE": "Hörer-Apps für iPhone und Android"
          },
          {
            "Merkmal": "Preis",
            "SUB/WAVE": "Sender-Software kostenlos; kostenpflichtige Studio-Lizenz, DJ Brain und Hosted optional"
          },
          {
            "Merkmal": "Hersteller",
            "SUB/WAVE": "Perminder Singh Klair; keine Firma genannt"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-subwave",
        "title": "Was SUB/WAVE macht",
        "content": [
          "**SUB/WAVE macht aus Ihrer Musikbibliothek einen Radiosender mit KI-DJ.** Ein Sender ist ein Icecast-Stream: Die DJ-Persona wählt den nächsten Titel, schreibt eine kurze Anmoderation und spricht sie über die Blende, und Hörer können Musik in normaler Sprache wünschen.",
          "Bis zu 24 Personas teilen sich eine Besetzung, ein Wochenplan gibt jedem Slot eigene Persona und Stimmung, und Skills ergänzen Beiträge wie Wetter und Nachrichten, die Sie in der Admin-Konsole umschreiben können. Playlists lassen sich in normaler Sprache beschreiben und mit neuer Musik auffüllen.",
          "Dazu kommen acht Player-Skins, eine Library-Observatory-Karte der analysierten Titel, ein privater Sendermodus mit Passwort, Mehrsender-Profile, Scrobbling zu Last.fm und ListenBrainz, Home-Assistant-Rezepte und ein MCP-Server."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "SUB/WAVE einrichten",
        "content": [
          "**Die Schritte folgen der [README](https://github.com/perminder-klair/subwave) für einen Linux-Rechner.**"
        ],
        "numberedItems": [
          "Linux-Rechner mit Docker Compose und Musikbibliothek vorbereiten; die README empfiehlt Navidrome 0.62 oder neuer.",
          "`curl -fsSL https://cli.getsubwave.com | sh` ausführen, danach `subwave setup`.",
          "Alternativ `docker-compose.yml` mit einer `.env`-Datei nutzen, die `ADMIN_USER`, `ADMIN_PASS` und `SITE_URL` setzt, dann `docker compose up -d` ausführen.",
          "`/onboarding` öffnen und Musikquelle, Sprachmodell und Stimme wählen.",
          "Optional: Stimmklonen und PocketTTS mit `docker compose --profile tts-heavy up -d` ergänzen."
        ]
      },
      "details": {
        "id": "models-and-voices",
        "title": "Modelle, Stimmen und Hardware",
        "content": [
          "**Der KI-DJ braucht zwei Entscheidungen von Ihnen: ein Sprachmodell und eine Stimme.** Das README nennt für das Modell Ollama, Anthropic, OpenAI, Google, DeepSeek, OpenRouter und jeden OpenAI-kompatiblen Server, für die Stimme sechs Sprach-Engines; beides lässt sich in der Admin-Konsole ohne neues Deployment ändern.",
          "Piper und Kokoro laufen im Sender selbst und liefern schnelle lokale Sprache. Das optionale schwere Sidecar ergänzt Chatterbox-Stimmklonen und PocketTTS und braucht laut README etwa 5 bis 6 GB PyTorch. Ein tägliches Token-Budget kann die Kosten gehosteter Modelle begrenzen; danach läuft die Musik ohne Moderation weiter."
        ],
        "columns": [
          "Teil",
          "Optionen",
          "Wo es läuft"
        ],
        "rows": [
          {
            "Teil": "Sprachmodell",
            "Optionen": "Ollama oder OpenAI-kompatibler Server",
            "Wo es läuft": "Ihr eigener Server oder Ihr Netz"
          },
          {
            "Teil": "Sprachmodell",
            "Optionen": "Anthropic, OpenAI, Google, DeepSeek, OpenRouter",
            "Wo es läuft": "Beim gewählten Anbieter"
          },
          {
            "Teil": "Sprache",
            "Optionen": "Piper und Kokoro im Sender",
            "Wo es läuft": "Ihr eigener Server"
          },
          {
            "Teil": "Sprache",
            "Optionen": "Sidecar mit Chatterbox und PocketTTS",
            "Wo es läuft": "Ihr eigener Server"
          },
          {
            "Teil": "Sprache",
            "Optionen": "OpenAI oder ElevenLabs",
            "Wo es läuft": "Beim gewählten Anbieter"
          },
          {
            "Teil": "Musik",
            "Optionen": "Navidrome, Jellyfin, Plex oder Quell-Plugin",
            "Wo es läuft": "Ihre eigene Bibliothek"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Hardware-Anforderungen",
        "items": [
          "**Rechner:** eine Linux-Maschine mit Docker Compose oder die Desktop-App auf Mac oder Linux.",
          "**GPU:** optional; eine NVIDIA-GPU lässt sich über CUDA nutzen.",
          "**Downloads:** Laut README rund 1,1 GB für das Analyzer-Image und 1,9 GB für das Heavy-Image, dazu etwa 5 bis 6 GB PyTorch für den Heavy-Sprachdienst.",
          "**Arbeitsspeicher:** Ein festes Minimum ist nicht genannt."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**In normaler Sprache wünschen:** Hörer fragen nach Musik, der DJ wählt aus Ihrer Bibliothek.",
          "**Die Woche planen:** jedem Zeitfenster eine eigene Persona und Stimmung geben.",
          "**Beiträge ergänzen:** Wetter- und Nachrichten-Skills lassen sich in der Admin-Konsole umschreiben.",
          "**Privat halten:** Der private Sendermodus schützt den Player mit Passwort."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Admin-Zugang ändern, ohne den Container neu zu erstellen.** Laut den [Update-Hinweisen](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md) stammen die Werte aus der `.env`-Datei im Hauptordner.",
          "**Mehrfach falsches Passwort.** Laut denselben Hinweisen sperren zehn Fehlversuche die Anmeldung für 15 Minuten.",
          "**Stiller Stream bei scheinbar gesunden Containern.** Die Hinweise verweisen auf Liquidsoap: Broadcast-Logs und `state/logs/radio.log` prüfen, dann den Broadcast-Dienst neu starten.",
          "**Zurückrollen ohne Backup.** Die Bibliotheksdatenbank migriert nur vorwärts; vor dem Upgrade sichern."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenschutz und Grenzen",
        "content": [
          "**Laut Datenschutzerklärung haben die SUB/WAVE-Apps kein Konto, keine Analyse, keine Werbung und keine Tracker von Dritten, und der Sender-Server wird von demjenigen betrieben, der den Sender betreibt.**"
        ],
        "items": [
          "Die am 30. Oktober 2026 aktualisierte Erklärung sagt, dass die Senderliste auf Ihrem Gerät bleibt und ein Wiedergabeprotokoll der letzten 300 Zeilen nur im Speicher liegt und das Handy nur verlässt, wenn Sie es teilen. Sie nennt keine Betreiberfirma, Adresse oder Rechtsordnung.",
          "Beim Einschalten verbindet sich die App direkt mit dem Sender-Server, der übliche Anfragedaten wie Ihre IP-Adresse sehen kann; der Text von Musikwünschen und ein optionaler Name gehen an denselben Sender.",
          "Wenn Sie ein Cloud-Sprachmodell oder eine Cloud-Stimme wählen, gehen die DJ-Prompts und der Sprechtext an diesen Anbieter; die optionalen Tarife DJ Brain und Hosted laufen auf den Servern des Herstellers.",
          "Laut README kann der private Sendermodus den Web-Player hinter ein Passwort stellen und für jeden Stream-Mount eine Anmeldung verlangen.",
          "Die Software gewährt keine Musikrechte. README und Bedingungen sagen, dass Streaming an andere als an Sie selbst eine öffentliche Aufführung ist, der Betreiber die Lizenzen einholen muss und ein privater Sender oder freigegebene Inhalte diese Pflicht vermeiden. Das ist allgemeine Information, keine Rechtsberatung."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SUB/WAVE im Vergleich mit Alternativen",
        "content": [
          "Keines davon ist ein Radiosender mit KI-DJ; sie decken benachbarte Aufgaben rund um Musik und Sprache ab."
        ],
        "columns": [
          "Werkzeug",
          "Sinnvoll, wenn",
          "Preis"
        ],
        "rows": [
          {
            "Werkzeug": "SUB/WAVE",
            "Sinnvoll, wenn": "Sie wollen einen eigenen Radiosender mit gemeinsamem Stream und KI-DJ",
            "Preis": "Kostenlos; Extras optional kostenpflichtig"
          },
          {
            "Werkzeug": "[Murmur](/de/power-local-llm/murmur-review)",
            "Sinnvoll, wenn": "Sie wollen eine iPhone-App, die neue Instrumentalmusik auf dem Gerät komponiert",
            "Preis": "Kostenlos mit In-App-Kauf"
          },
          {
            "Werkzeug": "[YoVoice](/de/power-local-llm/yovoice-review)",
            "Sinnvoll, wenn": "Sie wollen ein Desktop-Studio für Sprache, Stimmklonen und Songs mit lokalen Modellen",
            "Preis": "Kostenlos"
          },
          {
            "Werkzeug": "[Audiosmith](/de/power-local-llm/audiosmith-review)",
            "Sinnvoll, wenn": "Sie wollen ein Mac-Studio für Sprache, Synchronisation und Transkription",
            "Preis": "Kostenlos"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Ist SUB/WAVE kostenlos?",
            "a": "Die Sender-Software steht unter MIT-Lizenz und ist kostenlos. Das Desktop-Studio ist ab der ersten Anmeldung 7 Tage kostenlos und braucht danach laut Download-Seite eine Einmallizenz mit einem Jahr Updates; das README beschreibt kostenpflichtige DJ-Brain- und Hosted-Optionen. Cloud-Modelle und -Stimmen werden separat abgerechnet."
          },
          {
            "q": "Muss ich selbst ein Sprachmodell betreiben?",
            "a": "Nein. Sie können einen Cloud-Anbieter oder das kostenpflichtige DJ Brain des Projekts nutzen, ein lokales Modell über Ollama ist optional. Modell und Stimme lassen sich in der Admin-Konsole ohne neues Deployment ändern."
          },
          {
            "q": "Erzeugt es Musik?",
            "a": "Nein. Laut README ist die KI der DJ, nicht der Katalog: Die Musik stammt aus Ihrer eigenen Bibliothek, und das Modell wählt, was als Nächstes kommt, und spricht zwischen den Titeln."
          },
          {
            "q": "Brauche ich Lizenzen zum Senden?",
            "a": "Möglicherweise. README und Bedingungen sagen, dass die Software keine Musikrechte gewährt und Streaming für andere meist Lizenzen für Komposition und Aufnahme erfordert; ein privater Sender oder freigegebene Inhalte vermeiden das. Das ist allgemeine Information, keine Rechtsberatung."
          },
          {
            "q": "Wird es gepflegt?",
            "a": "Nach den Daten ja: Sender-Software v1.41.0 und Desktop-App v0.20.0 erschienen beide am 29. Dezember 2026, und Hörer-Apps für iPhone und Android sind in den Stores. Das Repository wurde im Mai 2026 angelegt."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": [
          "SUB/WAVE eignet sich für Selbsthoster mit einer Musikbibliothek in Navidrome, Jellyfin oder Plex, die einen gemeinsamen, radioartigen Stream mit KI-DJ wollen, dessen Modell und Stimme sie selbst wählen.",
          "Die Vorbehalte: Der DJ braucht ein Sprachmodell und eine Sprach-Engine, und Cloud-Varianten senden Text an einen Anbieter; Senden über den privaten Gebrauch hinaus legt die Musiklizenzierung in Ihre Hand; keine Firma und keine Rechtsordnung sind genannt; und das Projekt ist jung und entwickelt sich schnell."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[SUB/WAVE-Website](https://www.getsubwave.com/) — Produktseiten und Überblick zum KI-DJ.",
          "[GitHub-Repository](https://github.com/perminder-klair/subwave) — README, Lizenz und Releases.",
          "[Desktop-App-Downloads](https://www.getsubwave.com/download) — Builds, Studio-Lizenz und Sender-Installation.",
          "[Einrichtungsanleitung](https://www.getsubwave.com/setup) — Installation und Onboarding.",
          "[Datenschutzerklärung](https://www.getsubwave.com/privacy) — was die Apps erfassen.",
          "[Nutzungsbedingungen](https://www.getsubwave.com/terms) — Verantwortung des Betreibers für die Musik.",
          "[Release v1.41.0](https://github.com/perminder-klair/subwave/releases/tag/v1.41.0) — aktuelle Version und Veröffentlichungsdatum.",
          "[Hinweise zu Updates und Fehlersuche](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md) — Schritte für Upgrade und Reparatur."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[Murmur Review](/de/power-local-llm/murmur-review) — KI-Musik auf dem Gerät für das iPhone.",
          "[YoVoice Review](/de/power-local-llm/yovoice-review) — Desktop-Studio für Sprache und Songs.",
          "[Verzeichnis lokaler KI-Apps](/de/directory) — weitere Tools für lokale KI."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/subwave-review-hero-es.webp",
    "title": "SUB/WAVE, análisis: radio personal con DJ de IA",
    "seoTitle": "SUB/WAVE: radio autoalojada con DJ de IA, análisis",
    "intro": "SUB/WAVE es un software de código abierto para una emisora de radio por internet personal: una emisión compartida a partir de tu propia biblioteca musical, con un DJ de IA que elige la siguiente canción y habla entre temas. Tú eliges el modelo de lenguaje y la voz, locales o en la nube. Este análisis cubre la instalación, la vía local, la privacidad, la obligación de licencias musicales y alternativas.",
    "metaDescription": "SUB/WAVE es una emisora personal con licencia MIT: tu biblioteca musical, una emisión compartida y un DJ de IA con el modelo y la voz que elijas.",
    "twitterDescription": "SUB/WAVE: radio personal autoalojada con DJ de IA, modelos y voces locales o en la nube, y apps para escritorio y móvil.",
    "audience": "Autoalojadores con una biblioteca musical en Navidrome, Jellyfin o Plex que quieren una emisión compartida estilo radio con DJ de IA y pueden ejecutar Docker o usar la app de escritorio.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "subwave review",
    "targetKeywords": [
      "análisis subwave",
      "emisora de radio con dj de ia",
      "radio por internet autoalojada",
      "dj de ia con ollama",
      "navidrome jellyfin radio"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Piper",
      "Kokoro"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SUB/WAVE convierte tu biblioteca musical en una emisión de radio por internet compartida con un DJ de IA que puede funcionar con modelos locales.** El DJ elige canciones, escribe presentaciones breves y las dice con la voz que elijas; el modelo de lenguaje funciona con Ollama en tu equipo o en un proveedor en la nube.",
    "quickAnswerTop": {
      "es": {
        "question": "¿SUB/WAVE puede ejecutar su DJ de IA en local?",
        "answer": "Sí, según el proyecto: el modelo de lenguaje puede ser Ollama o cualquier servidor compatible con OpenAI, y los motores de voz Piper y Kokoro funcionan dentro de la emisora. Los modelos y voces en la nube son opciones.",
        "bullets": [
          "Licencia MIT; el software de la emisora es gratuito, el Studio de escritorio es gratis 7 días y luego pide una licencia única, y los planes de pago DJ Brain y Hosted son opcionales.",
          "El servidor v1.41.0 y la app de escritorio v0.20.0 se publicaron el 29 de diciembre de 2026; hay apps de oyente para iPhone y Android en las tiendas.",
          "El software no concede derechos sobre la música; emitir más allá del uso privado es una obligación de licencias del operador, según el README."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Descargar SUB/WAVE",
        "anchor": "get-it"
      },
      {
        "label": "De un vistazo",
        "anchor": "at-a-glance"
      },
      {
        "label": "Qué hace",
        "anchor": "what-is-subwave"
      },
      {
        "label": "Cómo instalar SUB/WAVE",
        "anchor": "setup"
      },
      {
        "label": "Modelos, voces y hardware",
        "anchor": "models-and-voices"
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
            "text": "SUB/WAVE es un software de código abierto que gestiona una emisora de radio por internet personal con tu biblioteca musical, con un DJ de IA que elige canciones y habla entre ellas."
          },
          {
            "type": "plain-terms",
            "text": "Conectas tu biblioteca musical y un modelo de lenguaje, el DJ escribe y dice las presentaciones, y todos los que sintonizan oyen la misma emisión al mismo tiempo."
          }
        ],
        "items": [
          "Una sola emisión Icecast que todos los oyentes escuchan a la vez, sin botón de saltar y sin orden aleatorio por oyente.",
          "El DJ elige de tu biblioteca de Navidrome, Jellyfin o Plex y dice presentaciones, cortinillas de la emisora, la hora y el tiempo.",
          "El modelo de lenguaje (Ollama, Anthropic, OpenAI, Google, DeepSeek, OpenRouter o un servidor compatible con OpenAI) y la voz (Piper, Kokoro, Chatterbox, PocketTTS, OpenAI, ElevenLabs) se cambian desde la consola de administración.",
          "Reproductores para macOS, Windows, Linux, iPhone, Android y el navegador, además de un servidor MCP al que pueden llamar otros agentes.",
          "El software no concede derechos sobre la música; emitir en público exige licencias que debe gestionar el operador."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "No probado de forma práctica: esta reseña se basa en el sitio web, la documentación y el repositorio del proyecto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Descargar SUB/WAVE",
        "content": [
          "**Instala la app de escritorio desde getsubwave.com para escuchar o poner en marcha una emisora en un Mac, o ejecuta `curl -fsSL https://cli.getsubwave.com | sh` y `subwave setup` en un host Linux.** Las apps de iPhone y Android son reproductores de oyente para cualquier emisora."
        ],
        "columns": [
          "Elemento",
          "Enlace"
        ],
        "rows": [
          {
            "Elemento": "Sitio web",
            "Enlace": "[getsubwave.com](https://www.getsubwave.com/)"
          },
          {
            "Elemento": "Código fuente",
            "Enlace": "[SUB/WAVE en GitHub](https://github.com/perminder-klair/subwave)"
          },
          {
            "Elemento": "Descarga",
            "Enlace": "[Descargas de la app de escritorio](https://www.getsubwave.com/download)"
          },
          {
            "Elemento": "App Store",
            "Enlace": "[SUB/WAVE en el App Store](https://apps.apple.com/app/sub-wave/id6778786696)"
          },
          {
            "Elemento": "Google Play",
            "Enlace": "[SUB/WAVE en Google Play](https://play.google.com/store/apps/details?id=com.getsubwave.app)"
          },
          {
            "Elemento": "Guía de configuración",
            "Enlace": "[Guía de puesta en marcha](https://www.getsubwave.com/setup)"
          },
          {
            "Elemento": "Manual del operador",
            "Enlace": "[Manual del operador](https://www.getsubwave.com/manual)"
          },
          {
            "Elemento": "Versiones",
            "Enlace": "[GitHub Releases](https://github.com/perminder-klair/subwave/releases)"
          },
          {
            "Elemento": "Política de privacidad",
            "Enlace": "[Política de privacidad](https://www.getsubwave.com/privacy)"
          },
          {
            "Elemento": "Términos",
            "Enlace": "[Términos de uso](https://www.getsubwave.com/terms)"
          }
        ],
        "note": "Según la página de descargas, la app de escritorio puede instalar una emisora completa en el ordenador: en Mac trae lo que necesita, en Linux usa Docker. El Studio es gratis 7 días y luego pide una licencia única. Comprobado el 1 de enero de 2027."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "De un vistazo",
        "columns": [
          "Atributo",
          "SUB/WAVE"
        ],
        "rows": [
          {
            "Atributo": "Versión",
            "SUB/WAVE": "1.41.0 (software de la emisora), publicada el 29 de diciembre de 2026"
          },
          {
            "Atributo": "Última actualización",
            "SUB/WAVE": "29 de diciembre de 2026 (última versión)"
          },
          {
            "Atributo": "Licencia",
            "SUB/WAVE": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "SUB/WAVE": "Emisora: Docker en Linux o app de escritorio en Mac; reproductores: macOS, Windows, Linux, iOS, Android, navegador"
          },
          {
            "Atributo": "Hardware",
            "SUB/WAVE": "Sin mínimo indicado; el sidecar de voz pesado opcional añade unos 5 a 6 GB"
          },
          {
            "Atributo": "Apps móviles",
            "SUB/WAVE": "Apps de oyente para iPhone y Android"
          },
          {
            "Atributo": "Precio",
            "SUB/WAVE": "Software de la emisora gratis; licencia de pago del Studio, DJ Brain y Hosted opcionales"
          },
          {
            "Atributo": "Desarrollador",
            "SUB/WAVE": "Perminder Singh Klair; no se nombra ninguna empresa"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-subwave",
        "title": "Qué hace SUB/WAVE",
        "content": [
          "**SUB/WAVE convierte tu biblioteca musical en una emisora de radio con un DJ de IA.** Una emisora es una emisión Icecast: la persona DJ elige la siguiente canción, escribe una presentación breve y la dice sobre el fundido, y los oyentes pueden pedir música en lenguaje natural.",
          "Hasta 24 personas comparten un reparto, una parrilla semanal da a cada franja su persona y su ambiente, y las skills añaden secciones como el tiempo y las noticias, que puedes reescribir en la consola de administración. Las listas se pueden describir en lenguaje natural y rellenarse con la música nueva.",
          "Alrededor de la emisora hay ocho skins de reproductor, un mapa Library Observatory de las canciones analizadas, un modo de emisora privada con contraseña, perfiles de varias emisoras, scrobbling a Last.fm y ListenBrainz, recetas de Home Assistant y un servidor MCP."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Cómo instalar SUB/WAVE",
        "content": [
          "**Los pasos siguen el [README](https://github.com/perminder-klair/subwave) para un equipo Linux.**"
        ],
        "numberedItems": [
          "Prepara un equipo Linux con Docker Compose y una biblioteca musical; el README recomienda Navidrome 0.62 o posterior.",
          "Ejecuta `curl -fsSL https://cli.getsubwave.com | sh` y después `subwave setup`.",
          "Como alternativa, usa `docker-compose.yml` con un archivo `.env` que defina `ADMIN_USER`, `ADMIN_PASS` y `SITE_URL`, y ejecuta `docker compose up -d`.",
          "Abre `/onboarding` y elige la fuente de música, el modelo de lenguaje y la voz.",
          "Opcional: añade clonación de voz y PocketTTS con `docker compose --profile tts-heavy up -d`."
        ]
      },
      "details": {
        "id": "models-and-voices",
        "title": "Modelos, voces y hardware",
        "content": [
          "**El DJ de IA necesita dos decisiones tuyas: un modelo de lenguaje y una voz.** El README enumera Ollama, Anthropic, OpenAI, Google, DeepSeek, OpenRouter y cualquier servidor compatible con OpenAI para el modelo, y seis motores de voz; ambos se cambian en la consola de administración sin volver a desplegar.",
          "Piper y Kokoro funcionan dentro de la emisora para una voz local rápida. El sidecar pesado opcional añade la clonación de voz de Chatterbox y PocketTTS y, según el README, unos 5 a 6 GB de PyTorch. Un presupuesto diario de tokens puede limitar el gasto en modelos alojados; después la música sigue sin charla."
        ],
        "columns": [
          "Parte",
          "Opciones",
          "Dónde se ejecuta"
        ],
        "rows": [
          {
            "Parte": "Modelo de lenguaje",
            "Opciones": "Ollama o servidor compatible con OpenAI",
            "Dónde se ejecuta": "Tu servidor o tu red"
          },
          {
            "Parte": "Modelo de lenguaje",
            "Opciones": "Anthropic, OpenAI, Google, DeepSeek, OpenRouter",
            "Dónde se ejecuta": "El proveedor que elijas"
          },
          {
            "Parte": "Voz",
            "Opciones": "Piper y Kokoro dentro de la emisora",
            "Dónde se ejecuta": "Tu propio servidor"
          },
          {
            "Parte": "Voz",
            "Opciones": "Sidecar con Chatterbox y PocketTTS",
            "Dónde se ejecuta": "Tu propio servidor"
          },
          {
            "Parte": "Voz",
            "Opciones": "OpenAI o ElevenLabs",
            "Dónde se ejecuta": "El proveedor que elijas"
          },
          {
            "Parte": "Música",
            "Opciones": "Navidrome, Jellyfin, Plex o plugin de origen",
            "Dónde se ejecuta": "Tu propia biblioteca"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Equipo:** una máquina Linux con Docker Compose, o la app de escritorio en Mac o Linux.",
          "**GPU:** opcional; se puede usar una NVIDIA mediante CUDA.",
          "**Descargas:** el README indica unos 1,1 GB para la imagen de análisis y 1,9 GB para la imagen pesada, más unos 5 a 6 GB de PyTorch para el servicio de voz pesado.",
          "**Memoria:** no se indica un mínimo."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Pide con lenguaje normal:** los oyentes piden música y el DJ elige en tu biblioteca.",
          "**Planifica la semana:** da a cada franja su personaje y su ambiente.",
          "**Añade secciones:** las habilidades de tiempo y noticias se pueden reescribir en la consola.",
          "**Mantenlo privado:** el modo privado protege el reproductor con contraseña."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Cambiar el acceso de administrador sin recrear el contenedor.** Según las [notas de actualización](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md), los valores salen del archivo `.env` de la raíz.",
          "**Contraseñas erróneas repetidas.** Según las mismas notas, diez fallos bloquean el acceso 15 minutos.",
          "**Emisión muda con contenedores aparentemente sanos.** Las notas apuntan a Liquidsoap: revisa los registros de emisión y `state/logs/radio.log`, y reinicia el servicio.",
          "**Volver atrás sin copia.** La base de datos de la biblioteca solo migra hacia delante; haz copia antes de actualizar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidad y límites",
        "content": [
          "**Según su política de privacidad, las apps de SUB/WAVE no tienen cuenta, analítica, publicidad ni rastreadores de terceros, y el servidor de la emisora lo gestiona quien opera la emisora.**"
        ],
        "items": [
          "La política, actualizada el 30 de octubre de 2026, dice que la lista de emisoras se queda en tu dispositivo y que un registro de reproducción de las últimas 300 líneas está solo en memoria y sale del teléfono únicamente si lo compartes. No nombra empresa operadora, dirección ni país de la ley aplicable.",
          "Al sintonizar, la app se conecta directamente al servidor de la emisora, que puede ver datos habituales de la petición como tu dirección IP; el texto de las peticiones de canciones y un nombre opcional van a esa misma emisora.",
          "Si eliges un modelo de lenguaje o una voz en la nube, los prompts del DJ y el texto hablado van a ese proveedor; los planes opcionales DJ Brain y Hosted se ejecutan en los servidores del fabricante.",
          "Según el README, el modo de emisora privada puede ocultar el reproductor web tras una contraseña y exigir autenticación en cada punto de montaje del stream.",
          "El software no concede derechos sobre la música. El README y los términos dicen que emitir para otras personas además de ti cuenta como comunicación pública, que el operador debe gestionar las licencias y que una emisora privada o contenido autorizado evita esa obligación. Es información general, no asesoramiento legal."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SUB/WAVE frente a las alternativas",
        "content": [
          "Ninguna de estas es una emisora de radio con DJ de IA; cubren tareas vecinas de música y voz."
        ],
        "columns": [
          "Herramienta",
          "Elígela si",
          "Precio"
        ],
        "rows": [
          {
            "Herramienta": "SUB/WAVE",
            "Elígela si": "Quieres tu propia emisora con una emisión compartida y un DJ de IA",
            "Precio": "Gratis; extras de pago opcionales"
          },
          {
            "Herramienta": "[Murmur](/es/power-local-llm/murmur-review)",
            "Elígela si": "Quieres una app de iPhone que componga música instrumental nueva en el dispositivo",
            "Precio": "Gratis con compra integrada"
          },
          {
            "Herramienta": "[YoVoice](/es/power-local-llm/yovoice-review)",
            "Elígela si": "Quieres un estudio de escritorio para voz, clonación de voz y canciones con modelos locales",
            "Precio": "Gratis"
          },
          {
            "Herramienta": "[Audiosmith](/es/power-local-llm/audiosmith-review)",
            "Elígela si": "Quieres un estudio para Mac de voz, doblaje y transcripción",
            "Precio": "Gratis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿SUB/WAVE es gratis?",
            "a": "El software de la emisora tiene licencia MIT y es gratuito. El Studio de escritorio es gratis 7 días desde el primer inicio de sesión y luego pide una licencia única con un año de actualizaciones, según la página de descargas, y el README describe opciones de pago DJ Brain y Hosted. Los modelos y voces en la nube se facturan aparte."
          },
          {
            "q": "¿Tengo que ejecutar yo un modelo de lenguaje?",
            "a": "No. Puedes usar un proveedor en la nube o el DJ Brain de pago del proyecto, y un modelo local con Ollama es opcional. El modelo y la voz se cambian en la consola de administración sin volver a desplegar."
          },
          {
            "q": "¿Genera música?",
            "a": "No. El README dice que la IA es el DJ, no el catálogo: la música sale de tu propia biblioteca, y el modelo elige qué viene después y habla entre canciones."
          },
          {
            "q": "¿Necesito licencias para emitir?",
            "a": "Posiblemente. El README y los términos dicen que el software no concede derechos sobre la música y que emitir para otros suele requerir licencias para la composición y la grabación; una emisora privada o contenido autorizado lo evita. Es información general, no asesoramiento legal."
          },
          {
            "q": "¿Se mantiene?",
            "a": "Por las fechas, sí: el software de la emisora v1.41.0 y la app de escritorio v0.20.0 se publicaron el 29 de diciembre de 2026, y hay apps de oyente para iPhone y Android en las tiendas. El repositorio se creó en mayo de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": [
          "SUB/WAVE encaja con autoalojadores que tienen una biblioteca musical en Navidrome, Jellyfin o Plex y quieren una emisión compartida estilo radio con un DJ de IA cuyo modelo y voz eligen ellos.",
          "Las reservas: el DJ necesita un modelo de lenguaje y un motor de voz, y los de la nube envían texto a un proveedor; emitir más allá del uso privado te deja las licencias musicales a ti; no se nombra empresa ni país de ley aplicable; y el proyecto es joven y cambia deprisa."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[Sitio web de SUB/WAVE](https://www.getsubwave.com/) — páginas de producto y resumen del DJ de IA.",
          "[Repositorio de GitHub](https://github.com/perminder-klair/subwave) — README, licencia y versiones.",
          "[Descargas de la app de escritorio](https://www.getsubwave.com/download) — builds, licencia del Studio e instalación de la emisora.",
          "[Guía de puesta en marcha](https://www.getsubwave.com/setup) — instalación y configuración inicial.",
          "[Política de privacidad](https://www.getsubwave.com/privacy) — qué recogen las apps.",
          "[Términos de uso](https://www.getsubwave.com/terms) — responsabilidad del operador sobre la música.",
          "[Versión v1.41.0](https://github.com/perminder-klair/subwave/releases/tag/v1.41.0) — versión actual y fecha de publicación.",
          "[Notas de actualización y solución de problemas](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md) — pasos para actualizar y reparar."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[Análisis de Murmur](/es/power-local-llm/murmur-review) — música de IA en el dispositivo para iPhone.",
          "[Análisis de YoVoice](/es/power-local-llm/yovoice-review) — estudio de escritorio para voz y canciones.",
          "[Directorio de apps de IA local](/es/directory) — más herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/subwave-review-hero-fr.webp",
    "title": "SUB/WAVE Review : radio perso avec DJ IA",
    "seoTitle": "SUB/WAVE Review : radio auto-hébergée avec DJ IA",
    "intro": "SUB/WAVE est un logiciel open source pour une station de radio internet personnelle : un flux partagé construit à partir de votre propre bibliothèque musicale, avec un DJ IA qui choisit le prochain morceau et parle entre les titres. Vous choisissez le modèle de langage et la voix, en local ou dans le cloud. Cet article couvre l’installation, la voie locale, la confidentialité, l’obligation de licences musicales et les alternatives.",
    "metaDescription": "SUB/WAVE est une station personnelle sous licence MIT : votre bibliothèque musicale, un flux partagé et un DJ IA avec le modèle et la voix de votre choix.",
    "twitterDescription": "SUB/WAVE : radio personnelle auto-hébergée avec DJ IA, modèles et voix locaux ou cloud, et applications pour ordinateur et téléphone.",
    "audience": "Auto-hébergeurs avec une bibliothèque musicale dans Navidrome, Jellyfin ou Plex qui veulent un flux partagé façon radio avec DJ IA et peuvent faire tourner Docker ou utiliser l’application de bureau.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "subwave review",
    "targetKeywords": [
      "test subwave",
      "station de radio avec dj ia",
      "radio internet auto-hébergée",
      "dj ia ollama",
      "navidrome jellyfin radio"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Piper",
      "Kokoro"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SUB/WAVE transforme votre bibliothèque musicale en un flux de radio internet partagé avec un DJ IA qui peut tourner sur des modèles locaux.** Le DJ choisit les titres, écrit de courtes présentations et les dit avec la voix de votre choix ; le modèle de langage tourne via Ollama sur votre matériel ou chez un fournisseur cloud.",
    "quickAnswerTop": {
      "fr": {
        "question": "SUB/WAVE peut-il faire tourner son DJ IA en local ?",
        "answer": "Oui, selon le projet : le modèle de langage peut être Ollama ou n’importe quel serveur compatible OpenAI, et les moteurs vocaux Piper et Kokoro tournent dans la station. Les modèles et voix cloud sont facultatifs.",
        "bullets": [
          "Licence MIT ; le logiciel de la station est gratuit, le Studio de bureau est gratuit 7 jours puis demande une licence unique, et les offres payantes DJ Brain et Hosted sont facultatives.",
          "Le serveur v1.41.0 et l’application de bureau v0.20.0 sont sortis le 29 décembre 2026 ; des applications d’auditeur pour iPhone et Android sont dans les boutiques.",
          "Le logiciel n’accorde aucun droit sur la musique ; diffuser au-delà d’un usage privé relève de l’obligation de licences de l’exploitant, selon le README."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Télécharger SUB/WAVE",
        "anchor": "get-it"
      },
      {
        "label": "En bref",
        "anchor": "at-a-glance"
      },
      {
        "label": "Fonctions",
        "anchor": "what-is-subwave"
      },
      {
        "label": "Comment installer SUB/WAVE",
        "anchor": "setup"
      },
      {
        "label": "Modèles, voix et matériel",
        "anchor": "models-and-voices"
      },
      {
        "label": "Configuration matérielle requise",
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
            "text": "SUB/WAVE est un logiciel open source qui fait tourner une station de radio internet personnelle à partir de votre bibliothèque musicale, avec un DJ IA qui choisit les titres et parle entre eux."
          },
          {
            "type": "plain-terms",
            "text": "Vous connectez votre bibliothèque musicale et un modèle de langage, le DJ écrit et dit les présentations, et tous ceux qui se branchent entendent le même flux en même temps."
          }
        ],
        "items": [
          "Un seul flux Icecast que tous les auditeurs entendent en même temps, sans bouton pour passer et sans lecture aléatoire par auditeur.",
          "Le DJ pioche dans votre bibliothèque Navidrome, Jellyfin ou Plex et dit présentations, jingles de station, l’heure et la météo.",
          "Le modèle de langage (Ollama, Anthropic, OpenAI, Google, DeepSeek, OpenRouter ou serveur compatible OpenAI) et la voix (Piper, Kokoro, Chatterbox, PocketTTS, OpenAI, ElevenLabs) se changent dans la console d’administration.",
          "Lecteurs pour macOS, Windows, Linux, iPhone, Android et navigateur, plus un serveur MCP que d’autres agents peuvent appeler.",
          "Le logiciel n’accorde aucun droit sur la musique ; la diffusion publique exige des licences que l’exploitant doit obtenir."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Non testé en pratique : cet avis repose sur le site, la documentation et le dépôt du projet."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Télécharger SUB/WAVE",
        "content": [
          "**Installez l’application de bureau depuis getsubwave.com pour écouter ou lancer une station sur un Mac, ou exécutez `curl -fsSL https://cli.getsubwave.com | sh` puis `subwave setup` sur un hôte Linux.** Les applications iPhone et Android sont des lecteurs d’auditeur pour n’importe quelle station."
        ],
        "columns": [
          "Élément",
          "Lien"
        ],
        "rows": [
          {
            "Élément": "Site web",
            "Lien": "[getsubwave.com](https://www.getsubwave.com/)"
          },
          {
            "Élément": "Code source",
            "Lien": "[SUB/WAVE sur GitHub](https://github.com/perminder-klair/subwave)"
          },
          {
            "Élément": "Téléchargement",
            "Lien": "[Téléchargements de l’application de bureau](https://www.getsubwave.com/download)"
          },
          {
            "Élément": "App Store",
            "Lien": "[SUB/WAVE sur l’App Store](https://apps.apple.com/app/sub-wave/id6778786696)"
          },
          {
            "Élément": "Google Play",
            "Lien": "[SUB/WAVE sur Google Play](https://play.google.com/store/apps/details?id=com.getsubwave.app)"
          },
          {
            "Élément": "Guide d’installation",
            "Lien": "[Guide de mise en route](https://www.getsubwave.com/setup)"
          },
          {
            "Élément": "Manuel de l’opérateur",
            "Lien": "[Manuel de l’exploitant](https://www.getsubwave.com/manual)"
          },
          {
            "Élément": "Versions publiées",
            "Lien": "[GitHub Releases](https://github.com/perminder-klair/subwave/releases)"
          },
          {
            "Élément": "Politique de confidentialité",
            "Lien": "[Politique de confidentialité](https://www.getsubwave.com/privacy)"
          },
          {
            "Élément": "Conditions d’utilisation",
            "Lien": "[Conditions d’utilisation](https://www.getsubwave.com/terms)"
          }
        ],
        "note": "Selon la page de téléchargement, l’application de bureau peut installer une station entière sur l’ordinateur : sur Mac elle apporte ce qu’il faut, sous Linux elle utilise Docker. Le Studio est gratuit 7 jours puis demande une licence unique. Vérifié le 1er janvier 2027."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "En bref",
        "columns": [
          "Critère",
          "SUB/WAVE"
        ],
        "rows": [
          {
            "Critère": "Version",
            "SUB/WAVE": "1.41.0 (logiciel de la station), publiée le 29 décembre 2026"
          },
          {
            "Critère": "Dernière mise à jour",
            "SUB/WAVE": "29 décembre 2026 (dernière version)"
          },
          {
            "Critère": "Licence",
            "SUB/WAVE": "MIT"
          },
          {
            "Critère": "Plateforme",
            "SUB/WAVE": "Station : Docker sous Linux ou application de bureau sur Mac ; lecteurs : macOS, Windows, Linux, iOS, Android, navigateur"
          },
          {
            "Critère": "Matériel",
            "SUB/WAVE": "Aucun minimum indiqué ; le sidecar vocal lourd facultatif ajoute environ 5 à 6 Go"
          },
          {
            "Critère": "Applications mobiles",
            "SUB/WAVE": "Applications d’auditeur pour iPhone et Android"
          },
          {
            "Critère": "Prix",
            "SUB/WAVE": "Logiciel de la station gratuit ; licence payante du Studio, DJ Brain et Hosted facultatifs"
          },
          {
            "Critère": "Éditeur",
            "SUB/WAVE": "Perminder Singh Klair ; aucune société nommée"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-subwave",
        "title": "Ce que fait SUB/WAVE",
        "content": [
          "**SUB/WAVE transforme votre bibliothèque musicale en station de radio avec un DJ IA.** Une station est un flux Icecast : le personnage DJ choisit le morceau suivant, écrit une courte présentation et la dit sur le fondu, et les auditeurs peuvent demander de la musique en langage courant.",
          "Jusqu’à 24 personnages partagent une distribution, une grille hebdomadaire donne à chaque créneau son personnage et son ambiance, et les skills ajoutent des rubriques comme la météo et l’actualité, que vous pouvez réécrire dans la console d’administration. Les playlists se décrivent en langage courant et se complètent avec la nouvelle musique.",
          "Autour de la station : huit skins de lecteur, une carte Library Observatory des morceaux analysés, un mode de station privée protégé par mot de passe, des profils multi-stations, le scrobbling vers Last.fm et ListenBrainz, des recettes Home Assistant et un serveur MCP."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Comment installer SUB/WAVE",
        "content": [
          "**Ces étapes suivent le [README](https://github.com/perminder-klair/subwave) pour un hôte Linux.**"
        ],
        "numberedItems": [
          "Préparez un hôte Linux avec Docker Compose et une bibliothèque musicale ; le README recommande Navidrome 0.62 ou plus récent.",
          "Lancez `curl -fsSL https://cli.getsubwave.com | sh`, puis `subwave setup`.",
          "Sinon, utilisez `docker-compose.yml` avec un fichier `.env` qui définit `ADMIN_USER`, `ADMIN_PASS` et `SITE_URL`, puis `docker compose up -d`.",
          "Ouvrez `/onboarding` et choisissez la source musicale, le modèle de langage et la voix.",
          "Option : ajoutez le clonage de voix et PocketTTS avec `docker compose --profile tts-heavy up -d`."
        ]
      },
      "details": {
        "id": "models-and-voices",
        "title": "Modèles, voix et matériel",
        "content": [
          "**Le DJ IA exige deux choix de votre part : un modèle de langage et une voix.** Le README cite Ollama, Anthropic, OpenAI, Google, DeepSeek, OpenRouter et tout serveur compatible OpenAI pour le modèle, et six moteurs vocaux ; les deux se changent dans la console d’administration sans redéploiement.",
          "Piper et Kokoro tournent dans la station pour une voix locale rapide. Le sidecar lourd facultatif ajoute le clonage de voix Chatterbox et PocketTTS et, selon le README, environ 5 à 6 Go de PyTorch. Un budget quotidien de tokens peut plafonner les dépenses en modèles hébergés ; ensuite la musique continue sans bavardage."
        ],
        "columns": [
          "Élément",
          "Options",
          "Où cela tourne"
        ],
        "rows": [
          {
            "Élément": "Modèle de langage",
            "Options": "Ollama ou serveur compatible OpenAI",
            "Où cela tourne": "Votre serveur ou votre réseau"
          },
          {
            "Élément": "Modèle de langage",
            "Options": "Anthropic, OpenAI, Google, DeepSeek, OpenRouter",
            "Où cela tourne": "Le fournisseur choisi"
          },
          {
            "Élément": "Voix",
            "Options": "Piper et Kokoro dans la station",
            "Où cela tourne": "Votre propre serveur"
          },
          {
            "Élément": "Voix",
            "Options": "Sidecar Chatterbox et PocketTTS",
            "Où cela tourne": "Votre propre serveur"
          },
          {
            "Élément": "Voix",
            "Options": "OpenAI ou ElevenLabs",
            "Où cela tourne": "Le fournisseur choisi"
          },
          {
            "Élément": "Musique",
            "Options": "Navidrome, Jellyfin, Plex ou plugin de source",
            "Où cela tourne": "Votre propre bibliothèque"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Configuration matérielle requise",
        "items": [
          "**Hôte :** une machine Linux avec Docker Compose, ou l’application de bureau sur Mac ou Linux.",
          "**GPU :** facultatif ; une carte NVIDIA peut être utilisée via CUDA.",
          "**Téléchargements :** le README indique environ 1,1 Go pour l’image d’analyse et 1,9 Go pour l’image lourde, plus environ 5 à 6 Go de PyTorch pour le service vocal lourd.",
          "**Mémoire :** aucun minimum n’est indiqué."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Demander en langage courant :** les auditeurs demandent une musique et le DJ puise dans votre bibliothèque.",
          "**Planifier la semaine :** donnez à chaque créneau sa personnalité et son ambiance.",
          "**Ajouter des rubriques :** les compétences météo et actualités se réécrivent dans la console d’administration.",
          "**Rester privé :** le mode privé protège le lecteur par mot de passe."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Changer l’identifiant admin sans recréer le conteneur.** Selon les [notes de mise à jour](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md), les valeurs viennent du fichier `.env` à la racine.",
          "**Mots de passe erronés répétés.** Selon les mêmes notes, dix échecs bloquent la connexion pendant 15 minutes.",
          "**Flux muet avec des conteneurs apparemment sains.** Les notes désignent Liquidsoap : vérifiez les journaux de diffusion et `state/logs/radio.log`, puis redémarrez le service.",
          "**Revenir en arrière sans sauvegarde.** La base de la bibliothèque ne migre que vers l’avant ; sauvegardez avant de mettre à niveau."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Confidentialité et limites",
        "content": [
          "**Selon sa politique de confidentialité, les applications SUB/WAVE n’ont ni compte, ni analytique, ni publicité, ni traceur tiers, et le serveur de la station est exploité par celui qui exploite la station.**"
        ],
        "items": [
          "La politique, mise à jour le 30 octobre 2026, dit que la liste des stations reste sur votre appareil et qu’un journal de lecture des 300 dernières lignes reste en mémoire et ne quitte le téléphone que si vous le partagez. Elle ne nomme ni société exploitante, ni adresse, ni pays de droit applicable.",
          "En vous branchant, l’application se connecte directement au serveur de la station, qui peut voir des informations de requête usuelles comme votre adresse IP ; le texte des demandes de morceaux et un nom facultatif vont à cette même station.",
          "Si vous choisissez un modèle de langage ou une voix cloud, les prompts du DJ et le texte parlé vont à ce fournisseur ; les offres facultatives DJ Brain et Hosted tournent sur les serveurs de l’éditeur.",
          "Selon le README, le mode station privée peut masquer le lecteur web derrière un mot de passe et exiger une authentification sur chaque point de montage du flux.",
          "Le logiciel n’accorde aucun droit sur la musique. Le README et les conditions disent que diffuser à d’autres que vous revient à une exécution publique, que l’exploitant doit obtenir les licences et qu’une station privée ou des contenus autorisés évitent cette obligation. Il s’agit d’une information générale, non d’un conseil juridique."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SUB/WAVE face aux alternatives",
        "content": [
          "Aucun de ces outils n’est une station de radio avec DJ IA ; ils couvrent des tâches voisines en musique et en voix."
        ],
        "columns": [
          "Outil",
          "À choisir si",
          "Prix"
        ],
        "rows": [
          {
            "Outil": "SUB/WAVE",
            "À choisir si": "Vous voulez votre propre station avec un flux partagé et un DJ IA",
            "Prix": "Gratuit ; extras payants facultatifs"
          },
          {
            "Outil": "[Murmur](/fr/power-local-llm/murmur-review)",
            "À choisir si": "Vous voulez une application iPhone qui compose de la musique instrumentale neuve sur l’appareil",
            "Prix": "Gratuit avec achat intégré"
          },
          {
            "Outil": "[YoVoice](/fr/power-local-llm/yovoice-review)",
            "À choisir si": "Vous voulez un studio de bureau pour la voix, le clonage vocal et les chansons avec des modèles locaux",
            "Prix": "Gratuit"
          },
          {
            "Outil": "[Audiosmith](/fr/power-local-llm/audiosmith-review)",
            "À choisir si": "Vous voulez un studio Mac pour la voix, le doublage et la transcription",
            "Prix": "Gratuit"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "SUB/WAVE est-il gratuit ?",
            "a": "Le logiciel de la station est sous licence MIT et gratuit. Le Studio de bureau est gratuit 7 jours à partir de la première connexion puis demande une licence unique avec un an de mises à jour, selon la page de téléchargement, et le README décrit des options payantes DJ Brain et Hosted. Les modèles et voix cloud sont facturés à part."
          },
          {
            "q": "Dois-je faire tourner moi-même un modèle de langage ?",
            "a": "Non. Vous pouvez utiliser un fournisseur cloud ou le DJ Brain payant du projet, et un modèle local via Ollama est facultatif. Le modèle et la voix se changent dans la console d’administration sans redéploiement."
          },
          {
            "q": "Génère-t-il de la musique ?",
            "a": "Non. Le README dit que l’IA est le DJ, pas le catalogue : la musique vient de votre propre bibliothèque, et le modèle choisit la suite et parle entre les titres."
          },
          {
            "q": "Faut-il des licences pour diffuser ?",
            "a": "Possiblement. Le README et les conditions disent que le logiciel n’accorde aucun droit sur la musique et que diffuser à des tiers exige en général des licences pour la composition et l’enregistrement ; une station privée ou des contenus autorisés l’évitent. Il s’agit d’une information générale, non d’un conseil juridique."
          },
          {
            "q": "Est-il maintenu ?",
            "a": "D’après les dates, oui : le logiciel de la station v1.41.0 et l’application de bureau v0.20.0 sont sortis le 29 décembre 2026, et des applications d’auditeur pour iPhone et Android sont dans les boutiques. Le dépôt a été créé en mai 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": [
          "SUB/WAVE convient aux auto-hébergeurs dont la bibliothèque musicale est dans Navidrome, Jellyfin ou Plex et qui veulent un flux partagé façon radio avec un DJ IA dont ils choisissent le modèle et la voix.",
          "Les réserves : le DJ exige un modèle de langage et un moteur vocal, et ceux du cloud envoient du texte à un fournisseur ; diffuser au-delà d’un usage privé met les licences musicales à votre charge ; aucune société ni aucun pays de droit applicable n’est nommé ; et le projet est jeune et évolue vite."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[Site de SUB/WAVE](https://www.getsubwave.com/) — pages produit et présentation du DJ IA.",
          "[Dépôt GitHub](https://github.com/perminder-klair/subwave) — README, licence et versions.",
          "[Téléchargements de l’application de bureau](https://www.getsubwave.com/download) — builds, licence du Studio et installation de la station.",
          "[Guide de mise en route](https://www.getsubwave.com/setup) — installation et configuration initiale.",
          "[Politique de confidentialité](https://www.getsubwave.com/privacy) — ce que collectent les applications.",
          "[Conditions d’utilisation](https://www.getsubwave.com/terms) — responsabilité de l’exploitant pour la musique.",
          "[Version v1.41.0](https://github.com/perminder-klair/subwave/releases/tag/v1.41.0) — version actuelle et date de sortie.",
          "[Notes de mise à jour et dépannage](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md) — étapes de mise à niveau et de réparation."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lectures associées",
        "items": [
          "[Avis Murmur](/fr/power-local-llm/murmur-review) — musique IA sur l’appareil pour iPhone.",
          "[Avis YoVoice](/fr/power-local-llm/yovoice-review) — studio de bureau pour la voix et les chansons.",
          "[Annuaire des applications d’IA locale](/fr/directory) — d’autres outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/subwave-review-hero-ja.webp",
    "title": "SUB/WAVEレビュー：AI DJ付き個人ラジオ",
    "seoTitle": "SUB/WAVEレビュー：AI DJ付きセルフホスト型ラジオ",
    "intro": "SUB/WAVEは、個人用のインターネットラジオ局を動かすオープンソースのソフトです。自分の音楽ライブラリから1本の共有ストリームを作り、AI DJが次の曲を選び、曲の合間に話します。言語モデルと音声はローカルでもクラウドでも自分で選べます。このレビューでは導入、ローカルでの使い方、プライバシー、音楽ライセンスの義務、比較候補を扱います。",
    "metaDescription": "SUB/WAVEはMITライセンスの個人ラジオ局です。自分の音楽ライブラリ、1本の共有ストリーム、言語モデルと音声を選べるAI DJを備えます。",
    "twitterDescription": "SUB/WAVEレビュー：AI DJ付きのセルフホスト型個人ラジオ。ローカルまたはクラウドのモデルと音声、デスクトップとスマホのアプリに対応。",
    "audience": "Navidrome、Jellyfin、PlexにあるライブラリでAI DJ付きのラジオ風ストリームを流したい人で、Dockerを動かせるか、デスクトップアプリを使えるセルフホスト派。",
    "readTime": "読了5分",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "subwave review",
    "targetKeywords": [
      "SUB/WAVE レビュー",
      "AI DJ ラジオ局",
      "セルフホスト インターネットラジオ",
      "Ollama AI DJ",
      "Navidrome Jellyfin ラジオ"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Piper",
      "Kokoro"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SUB/WAVEは、自分の音楽ライブラリを、ローカルモデルでも動くAI DJ付きの共有インターネットラジオに変えます。** DJは曲を選び、短い紹介文を書いて、選んだ音声で話します。言語モデルは自分のハードウェア上のOllamaでも、クラウドのプロバイダーでも使えます。",
    "quickAnswerTop": {
      "ja": {
        "question": "SUB/WAVEのAI DJはローカルで動かせますか？",
        "answer": "プロジェクトによると動かせます。言語モデルにはOllamaやOpenAI互換のサーバーが使え、音声エンジンのPiperとKokoroは放送局の内部で動きます。クラウドのモデルや音声は任意の選択肢です。",
        "bullets": [
          "MITライセンス。放送局のソフトは無料で、デスクトップのStudioは7日間無料、その後は買い切りライセンス。有料のDJ BrainとHostedは任意です。",
          "サーバーv1.41.0とデスクトップアプリv0.20.0はどちらも2026年12月29日に公開され、iPhoneとAndroidのリスナー向けアプリがストアにあります。",
          "このソフトは音楽の権利を付与せず、私的利用を超える配信は運営者のライセンス義務だとREADMEは述べています。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "すぐ分かる答え",
        "anchor": "quick-answer"
      },
      {
        "label": "SUB/WAVEを入手",
        "anchor": "get-it"
      },
      {
        "label": "概要表",
        "anchor": "at-a-glance"
      },
      {
        "label": "主な機能",
        "anchor": "what-is-subwave"
      },
      {
        "label": "SUB/WAVEの導入手順",
        "anchor": "setup"
      },
      {
        "label": "モデル・音声・ハードウェア",
        "anchor": "models-and-voices"
      },
      {
        "label": "必要なハードウェア",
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
            "text": "SUB/WAVEは、自分の音楽ライブラリから個人用のインターネットラジオ局を動かし、曲を選んで合間に話すAI DJを備えたオープンソースのソフトです。"
          },
          {
            "type": "plain-terms",
            "text": "音楽ライブラリと言語モデルをつなぐと、DJが紹介文を書いて話し、聴く人全員が同じストリームを同じ時間に聴きます。"
          }
        ],
        "items": [
          "全リスナーが同時に聴く1本のIcecastストリーム。スキップボタンも、リスナーごとのシャッフルもありません。",
          "DJはNavidrome、Jellyfin、Plexのライブラリから曲を選び、紹介、局のID、時刻、天気を話します。",
          "言語モデル（Ollama、Anthropic、OpenAI、Google、DeepSeek、OpenRouter、OpenAI互換サーバー）と音声（Piper、Kokoro、Chatterbox、PocketTTS、OpenAI、ElevenLabs）は管理コンソールで切り替えられます。",
          "macOS、Windows、Linux、iPhone、Android、ブラウザー用のプレーヤーに加え、他のエージェントが呼び出せるMCPサーバーがあります。",
          "このソフトは音楽の権利を付与せず、公開配信には運営者が取得すべきライセンスが必要です。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "実機テストはしていません。本レビューはプロジェクトの公式サイト、ドキュメント、リポジトリに基づきます。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SUB/WAVEを入手する",
        "content": [
          "**getsubwave.comからデスクトップアプリを入れて聴くか、Macで放送局を始めます。Linuxホストでは`curl -fsSL https://cli.getsubwave.com | sh`と`subwave setup`を実行します。** iPhoneとAndroidのアプリは、どの放送局でも聴けるリスナー用プレーヤーです。"
        ],
        "columns": [
          "項目",
          "リンク"
        ],
        "rows": [
          {
            "項目": "公式サイト",
            "リンク": "[getsubwave.com](https://www.getsubwave.com/)"
          },
          {
            "項目": "ソースコード",
            "リンク": "[SUB/WAVE （GitHub）](https://github.com/perminder-klair/subwave)"
          },
          {
            "項目": "ダウンロード",
            "リンク": "[デスクトップアプリのダウンロード](https://www.getsubwave.com/download)"
          },
          {
            "項目": "App Store",
            "リンク": "[App StoreのSUB/WAVE](https://apps.apple.com/app/sub-wave/id6778786696)"
          },
          {
            "項目": "Google Play",
            "リンク": "[Google PlayのSUB/WAVE](https://play.google.com/store/apps/details?id=com.getsubwave.app)"
          },
          {
            "項目": "セットアップガイド",
            "リンク": "[セットアップの手順](https://www.getsubwave.com/setup)"
          },
          {
            "項目": "運用マニュアル",
            "リンク": "[運用マニュアル](https://www.getsubwave.com/manual)"
          },
          {
            "項目": "リリース",
            "リンク": "[GitHubのリリース](https://github.com/perminder-klair/subwave/releases)"
          },
          {
            "項目": "プライバシーポリシー",
            "リンク": "[プライバシーポリシー](https://www.getsubwave.com/privacy)"
          },
          {
            "項目": "利用規約",
            "リンク": "[利用規約](https://www.getsubwave.com/terms)"
          }
        ],
        "note": "ダウンロードページによると、デスクトップアプリは放送局一式をそのコンピューターに導入できます。Macでは必要なものを同梱し、LinuxではDockerを使います。Studioは7日間無料で、その後は買い切りライセンスです。2027年1月1日に確認しました。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概要表",
        "columns": [
          "項目",
          "SUB/WAVE"
        ],
        "rows": [
          {
            "項目": "バージョン",
            "SUB/WAVE": "1.41.0（放送局ソフト、2026年12月29日公開）"
          },
          {
            "項目": "最終更新",
            "SUB/WAVE": "2026年12月29日（最新リリース）"
          },
          {
            "項目": "ライセンス",
            "SUB/WAVE": "MIT"
          },
          {
            "項目": "対応環境",
            "SUB/WAVE": "放送局：LinuxのDockerまたはMacのデスクトップアプリ。プレーヤー：macOS、Windows、Linux、iOS、Android、ブラウザー"
          },
          {
            "項目": "必要環境",
            "SUB/WAVE": "最低要件の記載なし。任意の重い音声サイドカーで約5〜6GB増える"
          },
          {
            "項目": "モバイルアプリ",
            "SUB/WAVE": "iPhoneとAndroid向けのリスナーアプリ"
          },
          {
            "項目": "料金",
            "SUB/WAVE": "放送局ソフトは無料。Studioの有料ライセンス、DJ Brain、Hostedは任意"
          },
          {
            "項目": "開発元",
            "SUB/WAVE": "Perminder Singh Klair。会社名の記載なし"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-subwave",
        "title": "SUB/WAVEでできること",
        "content": [
          "**SUB/WAVEは、自分の音楽ライブラリをAI DJ付きのラジオ局に変えます。** 放送局は1本のIcecastストリームで、DJのペルソナが次の曲を選び、短い紹介文を書いてフェードにかぶせて話し、リスナーは普通の言葉で選曲をリクエストできます。",
          "最大24のペルソナを名簿に登録でき、週間スケジュールでは枠ごとにペルソナとムードを割り当てられます。天気やニュースなどのコーナーはスキルとして追加でき、管理コンソールで書き換えられます。プレイリストは普通の言葉で説明でき、新しい音楽が入ると補充されます。",
          "放送局の周りには、8種類のプレーヤースキン、解析済みの曲を地図にしたLibrary Observatory、パスワードで守る非公開局モード、複数局のプロファイル、Last.fmとListenBrainzへのスクロブル、Home Assistantのレシピ、MCPサーバーがあります。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "SUB/WAVEの導入手順",
        "content": [
          "**以下の手順はLinuxホスト向けの[README](https://github.com/perminder-klair/subwave)に沿っています。**"
        ],
        "numberedItems": [
          "Docker Composeを入れたLinuxホストと音楽ライブラリを用意します。READMEはNavidrome 0.62以降を推奨しています。",
          "`curl -fsSL https://cli.getsubwave.com | sh` を実行し、続けて `subwave setup` を実行します。",
          "別の方法として、`ADMIN_USER`、`ADMIN_PASS`、`SITE_URL`を設定した`.env`と`docker-compose.yml`を使い、`docker compose up -d`を実行します。",
          "`/onboarding`を開き、音楽ソース、言語モデル、音声を選びます。",
          "任意：`docker compose --profile tts-heavy up -d`で音声クローンとPocketTTSを追加します。"
        ]
      },
      "details": {
        "id": "models-and-voices",
        "title": "モデル・音声・ハードウェア",
        "content": [
          "**AI DJには、言語モデルと音声という2つの選択が必要です。** READMEには、モデルとしてOllama、Anthropic、OpenAI、Google、DeepSeek、OpenRouter、OpenAI互換サーバーが、音声として6つのエンジンが挙がっており、どちらも再デプロイなしで管理コンソールから変えられます。",
          "PiperとKokoroは放送局の内部で動き、高速なローカル音声になります。任意の重いサイドカーでChatterboxの音声クローンとPocketTTSが加わり、READMEによるとPyTorchで約5〜6GB増えます。1日のトークン予算でホスト型モデルの費用に上限を付けられ、超えるとトークなしで音楽だけが続きます。"
        ],
        "columns": [
          "項目",
          "選択肢",
          "動作する場所"
        ],
        "rows": [
          {
            "項目": "言語モデル",
            "選択肢": "OllamaまたはOpenAI互換サーバー",
            "動作する場所": "自分のサーバーやネットワーク"
          },
          {
            "項目": "言語モデル",
            "選択肢": "Anthropic、OpenAI、Google、DeepSeek、OpenRouter",
            "動作する場所": "選んだプロバイダー"
          },
          {
            "項目": "音声",
            "選択肢": "放送局内のPiperとKokoro",
            "動作する場所": "自分のサーバー"
          },
          {
            "項目": "音声",
            "選択肢": "ChatterboxとPocketTTSのサイドカー",
            "動作する場所": "自分のサーバー"
          },
          {
            "項目": "音声",
            "選択肢": "OpenAIまたはElevenLabs",
            "動作する場所": "選んだプロバイダー"
          },
          {
            "項目": "音楽",
            "選択肢": "Navidrome、Jellyfin、Plex、ソースプラグイン",
            "動作する場所": "自分のライブラリ"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "必要なハードウェア",
        "items": [
          "**ホスト：**Docker Composeを入れたLinuxマシン1台、またはMacやLinuxのデスクトップアプリ。",
          "**GPU：**任意です。NVIDIA GPUをCUDAで使えます。",
          "**ダウンロード：**READMEによると解析イメージは約1.1GB、heavyイメージは約1.9GBで、heavy音声サービスのPyTorchが約5〜6GB加わります。",
          "**メモリ：**固定の最小値は示されていません。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**ふつうの言葉でリクエスト：**リスナーが曲を頼むと、DJがライブラリから選びます。",
          "**週の編成：**時間帯ごとにペルソナと雰囲気を設定します。",
          "**コーナー追加：**天気やニュースのスキルは管理画面で書き換えられます。",
          "**非公開で運用：**プライベート局モードはプレーヤーをパスワードで保護します。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある失敗",
        "items": [
          "**コンテナを作り直さずに管理者ログインを変える。**[更新メモ](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md)によると、値はルートの`.env`から読み込まれます。",
          "**パスワードを何度も間違える。**同じメモによると、10回失敗するとログインが15分ロックされます。",
          "**コンテナは正常に見えるのに無音。**メモはLiquidsoapを挙げています。配信ログと`state/logs/radio.log`を確認し、配信サービスを再起動します。",
          "**バックアップなしで旧版に戻す。**ライブラリDBは前方向にしか移行しないため、更新前にバックアップします。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "プライバシーと制限",
        "content": [
          "**プライバシーポリシーによると、SUB/WAVEのアプリにはアカウント、分析、広告、第三者のトラッカーがなく、放送局のサーバーは放送局を運営する人が運用します。**"
        ],
        "items": [
          "2026年10月30日更新のポリシーでは、局の一覧は端末内に残り、直近300行の再生ログはメモリ上のみで、共有しない限り端末から出ないとされています。運営会社、住所、準拠法の国は書かれていません。",
          "再生を始めると、アプリは放送局のサーバーに直接接続し、サーバーはIPアドレスなどの通常のリクエスト情報を見られます。曲リクエストの文面と任意の名前も、その同じ局に送られます。",
          "クラウドの言語モデルや音声を選ぶと、DJのプロンプトと読み上げテキストがそのプロバイダーに送られます。任意のDJ BrainとHostedは制作元のサーバーで動きます。",
          "READMEによると、非公開局モードではウェブプレーヤーをパスワードで隠し、すべてのストリームマウントで認証を求められます。",
          "このソフトは音楽の権利を付与しません。READMEと規約は、自分以外に配信すると公衆への演奏にあたり、運営者がライセンスを取得する必要があること、非公開の局や許諾済みコンテンツならその義務を避けられることを述べています。これは一般的な情報で、法的助言ではありません。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SUB/WAVEと代替候補の比較",
        "content": [
          "これらはどれもAI DJ付きのラジオ局ではなく、音楽や音声に関する近い作業を担うツールです。"
        ],
        "columns": [
          "ツール",
          "向いている場合",
          "料金"
        ],
        "rows": [
          {
            "ツール": "SUB/WAVE",
            "向いている場合": "共有ストリームとAI DJを備えた自分のラジオ局がほしい",
            "料金": "無料。有料の追加は任意"
          },
          {
            "ツール": "[Murmur](/ja/power-local-llm/murmur-review)",
            "向いている場合": "端末上で新しいインストゥルメンタル曲を作るiPhoneアプリがほしい",
            "料金": "無料（アプリ内課金あり）"
          },
          {
            "ツール": "[YoVoice](/ja/power-local-llm/yovoice-review)",
            "向いている場合": "ローカルモデルで音声、音声クローン、楽曲を扱うデスクトップスタジオがほしい",
            "料金": "無料"
          },
          {
            "ツール": "[Audiosmith](/ja/power-local-llm/audiosmith-review)",
            "向いている場合": "音声、吹き替え、文字起こし用のMacスタジオがほしい",
            "料金": "無料"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "SUB/WAVEは無料ですか？",
            "a": "放送局のソフトはMITライセンスで無料です。デスクトップのStudioはダウンロードページによると初回サインインから7日間無料で、その後は1年分の更新付きの買い切りライセンスです。READMEには有料のDJ BrainとHostedも載っています。クラウドのモデルや音声は別に課金されます。"
          },
          {
            "q": "自分で言語モデルを動かす必要がありますか？",
            "a": "いいえ。クラウドのプロバイダーやプロジェクトの有料DJ Brainも使え、Ollamaでのローカルモデルは任意です。モデルと音声は再デプロイなしで管理コンソールから変えられます。"
          },
          {
            "q": "音楽を生成しますか？",
            "a": "いいえ。READMEによると、AIはカタログではなくDJです。音楽は自分のライブラリから来て、モデルは次の曲を選び、曲の合間に話します。"
          },
          {
            "q": "配信にライセンスは必要ですか？",
            "a": "必要になる可能性があります。READMEと規約は、ソフトが音楽の権利を付与しないこと、他人への配信には通常、作曲と録音の両方のライセンスが要ることを述べており、非公開の局や許諾済みコンテンツなら避けられます。これは一般的な情報で、法的助言ではありません。"
          },
          {
            "q": "メンテナンスされていますか？",
            "a": "日付を見る限りされています。放送局ソフトv1.41.0とデスクトップアプリv0.20.0はどちらも2026年12月29日に公開され、iPhoneとAndroidのリスナー向けアプリがストアにあります。リポジトリは2026年5月に作られています。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": [
          "SUB/WAVEは、Navidrome、Jellyfin、Plexに音楽ライブラリがあり、モデルと音声を自分で選べるAI DJ付きの、ラジオ風の共有ストリームを流したいセルフホスト派に向いています。",
          "留意点は次のとおりです。DJには言語モデルと音声エンジンが必要で、クラウド版はテキストをプロバイダーに送ること、私的利用を超える配信では音楽ライセンスが自己責任になること、会社名も準拠法の国も書かれていないこと、そしてプロジェクトが新しく変化が速いことです。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[SUB/WAVE公式サイト](https://www.getsubwave.com/) — 製品ページとAI DJの概要。",
          "[GitHubリポジトリ](https://github.com/perminder-klair/subwave) — README、ライセンス、リリース。",
          "[デスクトップアプリのダウンロード](https://www.getsubwave.com/download) — ビルド、Studioライセンス、放送局のインストール。",
          "[セットアップの手順](https://www.getsubwave.com/setup) — インストールと初期設定。",
          "[プライバシーポリシー](https://www.getsubwave.com/privacy) — アプリが収集する情報。",
          "[利用規約](https://www.getsubwave.com/terms) — 音楽に対する運営者の責任。",
          "[リリースv1.41.0](https://github.com/perminder-klair/subwave/releases/tag/v1.41.0) — 現行バージョンと公開日。",
          "[更新とトラブル対処のメモ](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md) — 更新と復旧の手順。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[Murmurレビュー](/ja/power-local-llm/murmur-review) — iPhone向けの端末内AI音楽。",
          "[YoVoiceレビュー](/ja/power-local-llm/yovoice-review) — 音声と楽曲のデスクトップスタジオ。",
          "[ローカルAIアプリ一覧](/ja/directory) — そのほかのローカルAIツール。"
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/subwave-review-hero-zh.webp",
    "title": "SUB/WAVE 评测：带 AI DJ 的个人电台",
    "seoTitle": "SUB/WAVE 评测：自托管 AI DJ 个人网络电台",
    "intro": "SUB/WAVE 是用来搭建个人网络电台的开源软件：用你自己的音乐库生成一条共享流，由 AI DJ 选下一首歌，并在曲间说话。语言模型和声音由你自己选，可以本地也可以云端。本评测涵盖安装、本地用法、隐私、音乐授权责任和同类工具。",
    "metaDescription": "SUB/WAVE 是 MIT 许可的个人网络电台：用你自己的音乐库生成共享流，由可自选语言模型和声音的 AI DJ 主持，来源已核对，未做实际测试。",
    "twitterDescription": "SUB/WAVE 评测：带 AI DJ 的自托管个人电台，模型和声音可本地或云端，并有桌面和手机应用。",
    "audience": "音乐库在 Navidrome、Jellyfin 或 Plex 上、想要带 AI DJ 的共享电台式音频流，并且能运行 Docker 或使用桌面应用的自托管用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "subwave review",
    "targetKeywords": [
      "SUB/WAVE 评测",
      "AI DJ 电台",
      "自托管网络电台",
      "Ollama AI DJ",
      "Navidrome Jellyfin 电台"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Piper",
      "Kokoro"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SUB/WAVE 把你自己的音乐库变成一条共享网络电台流，配有可用本地模型运行的 AI DJ。** DJ 负责选歌、写简短串词，并用你选的声音念出来；语言模型可以通过 Ollama 在自己的硬件上运行，也可以用云端服务商。",
    "quickAnswerTop": {
      "zh": {
        "question": "SUB/WAVE 的 AI DJ 能在本地运行吗？",
        "answer": "据项目介绍可以：语言模型可以是 Ollama 或任何兼容 OpenAI 的服务器，Piper 和 Kokoro 语音引擎在电台内部运行。云端模型和声音是可选项。",
        "bullets": [
          "MIT 许可；电台软件免费，桌面 Studio 免费试用 7 天，之后需买断许可，付费的 DJ Brain 和 Hosted 为可选。",
          "服务端 v1.41.0 和桌面应用 v0.20.0 都发布于 2026 年 12 月 29 日；iPhone 和 Android 听众应用已上架。",
          "该软件不授予任何音乐权利；据 README，超出私人使用的播放属于运营者的授权义务。"
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "获取 SUB/WAVE",
        "anchor": "get-it"
      },
      {
        "label": "概览",
        "anchor": "at-a-glance"
      },
      {
        "label": "主要功能",
        "anchor": "what-is-subwave"
      },
      {
        "label": "如何安装 SUB/WAVE",
        "anchor": "setup"
      },
      {
        "label": "模型、声音与硬件",
        "anchor": "models-and-voices"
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
            "text": "SUB/WAVE 是一款开源软件，用你自己的音乐库运行个人网络电台，由 AI DJ 选歌并在曲间说话。"
          },
          {
            "type": "plain-terms",
            "text": "你接入音乐库和语言模型，DJ 负责写串词并念出来，所有收听的人在同一时间听到同一条流。"
          }
        ],
        "items": [
          "只有一条 Icecast 流，所有听众同时收听，没有跳过按钮，也没有按听众区分的随机播放。",
          "DJ 从你的 Navidrome、Jellyfin 或 Plex 音乐库里选歌，并播报串词、电台标识、时间和天气。",
          "语言模型（Ollama、Anthropic、OpenAI、Google、DeepSeek、OpenRouter 或兼容 OpenAI 的服务器）和声音（Piper、Kokoro、Chatterbox、PocketTTS、OpenAI、ElevenLabs）都可在管理控制台里切换。",
          "提供 macOS、Windows、Linux、iPhone、Android 和浏览器播放器，另有可供其他 Agent 调用的 MCP 服务器。",
          "该软件不授予音乐权利，公开播放需要运营者自行取得授权。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "未做实际测试：本评测依据项目官网、文档和代码仓库。"
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取 SUB/WAVE",
        "content": [
          "**从 getsubwave.com 安装桌面应用，即可收听或在 Mac 上启动电台；在 Linux 主机上则运行 `curl -fsSL https://cli.getsubwave.com | sh` 和 `subwave setup`。** iPhone 和 Android 应用是可收听任意电台的听众播放器。"
        ],
        "columns": [
          "项目",
          "链接"
        ],
        "rows": [
          {
            "项目": "官网",
            "链接": "[getsubwave.com](https://www.getsubwave.com/)"
          },
          {
            "项目": "源代码",
            "链接": "[SUB/WAVE （GitHub）](https://github.com/perminder-klair/subwave)"
          },
          {
            "项目": "下载",
            "链接": "[桌面应用下载](https://www.getsubwave.com/download)"
          },
          {
            "项目": "App Store",
            "链接": "[App Store 上的 SUB/WAVE](https://apps.apple.com/app/sub-wave/id6778786696)"
          },
          {
            "项目": "Google Play",
            "链接": "[Google Play 上的 SUB/WAVE](https://play.google.com/store/apps/details?id=com.getsubwave.app)"
          },
          {
            "项目": "安装指南",
            "链接": "[安装向导](https://www.getsubwave.com/setup)"
          },
          {
            "项目": "运营手册",
            "链接": "[运营手册](https://www.getsubwave.com/manual)"
          },
          {
            "项目": "发布版本",
            "链接": "[GitHub 发布页](https://github.com/perminder-klair/subwave/releases)"
          },
          {
            "项目": "隐私政策",
            "链接": "[隐私政策](https://www.getsubwave.com/privacy)"
          },
          {
            "项目": "服务条款",
            "链接": "[使用条款](https://www.getsubwave.com/terms)"
          }
        ],
        "note": "据下载页面，桌面应用可在电脑上安装整套电台：在 Mac 上自带所需组件，在 Linux 上使用 Docker。Studio 免费 7 天，之后需买断许可。核对于 2027 年 1 月 1 日。"
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "概览",
        "columns": [
          "项目",
          "SUB/WAVE"
        ],
        "rows": [
          {
            "项目": "版本",
            "SUB/WAVE": "1.41.0（电台软件），发布于 2026 年 12 月 29 日"
          },
          {
            "项目": "最后更新",
            "SUB/WAVE": "2026 年 12 月 29 日（最新发布）"
          },
          {
            "项目": "许可证",
            "SUB/WAVE": "MIT"
          },
          {
            "项目": "平台",
            "SUB/WAVE": "电台：Linux 上的 Docker 或 Mac 上的桌面应用；播放器：macOS、Windows、Linux、iOS、Android、浏览器"
          },
          {
            "项目": "硬件",
            "SUB/WAVE": "未写明最低要求；可选的重型语音附属服务会增加约 5 到 6 GB"
          },
          {
            "项目": "手机应用",
            "SUB/WAVE": "iPhone 和 Android 听众应用"
          },
          {
            "项目": "价格",
            "SUB/WAVE": "电台软件免费；Studio 付费许可、DJ Brain 和 Hosted 为可选"
          },
          {
            "项目": "开发者",
            "SUB/WAVE": "Perminder Singh Klair；未提及公司"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-subwave",
        "title": "SUB/WAVE 能做什么",
        "content": [
          "**SUB/WAVE 把你的音乐库变成带 AI DJ 的电台。** 一个电台就是一条 Icecast 流：DJ 角色选下一首歌，写一段简短的串词并压在淡出上念出来，听众可以用日常语言点歌。",
          "最多 24 个角色可组成名册，每周节目表给每个时段指定角色和情绪，天气、新闻等环节以技能形式加入，可在管理控制台里改写。歌单可用日常语言描述，并在有新音乐时自动补充。",
          "电台周边还有八种播放器皮肤、展示已分析曲目的 Library Observatory 地图、带密码的私人电台模式、多电台配置、向 Last.fm 和 ListenBrainz 的听歌记录同步、Home Assistant 方案，以及 MCP 服务器。"
        ]
      },
      "setup": {
        "id": "setup",
        "title": "如何安装 SUB/WAVE",
        "content": [
          "**以下步骤按照面向 Linux 主机的 [README](https://github.com/perminder-klair/subwave)。**"
        ],
        "numberedItems": [
          "准备装有 Docker Compose 的 Linux 主机和音乐库；README 建议使用 Navidrome 0.62 或更高版本。",
          "运行 `curl -fsSL https://cli.getsubwave.com | sh`，然后运行 `subwave setup`。",
          "也可以使用 `docker-compose.yml` 和设置了 `ADMIN_USER`、`ADMIN_PASS`、`SITE_URL` 的 `.env` 文件，再运行 `docker compose up -d`。",
          "打开 `/onboarding`，选择音乐来源、语言模型和声音。",
          "可选：用 `docker compose --profile tts-heavy up -d` 添加声音克隆和 PocketTTS。"
        ]
      },
      "details": {
        "id": "models-and-voices",
        "title": "模型、声音与硬件",
        "content": [
          "**AI DJ 需要你做两个选择：语言模型和声音。** README 列出的模型有 Ollama、Anthropic、OpenAI、Google、DeepSeek、OpenRouter 和任何兼容 OpenAI 的服务器，声音有六种语音引擎；两者都可在管理控制台中更换，无需重新部署。",
          "Piper 和 Kokoro 在电台内部运行，提供快速的本地语音。可选的重型附属服务增加了 Chatterbox 声音克隆和 PocketTTS，据 README 会多占用约 5 到 6 GB 的 PyTorch。每日 token 预算可以限制托管模型的花费，超出后音乐继续播放但不再说话。"
        ],
        "columns": [
          "部分",
          "选项",
          "运行位置"
        ],
        "rows": [
          {
            "部分": "语言模型",
            "选项": "Ollama 或兼容 OpenAI 的服务器",
            "运行位置": "你自己的服务器或网络"
          },
          {
            "部分": "语言模型",
            "选项": "Anthropic、OpenAI、Google、DeepSeek、OpenRouter",
            "运行位置": "你选的服务商"
          },
          {
            "部分": "语音",
            "选项": "电台内的 Piper 和 Kokoro",
            "运行位置": "你自己的服务器"
          },
          {
            "部分": "语音",
            "选项": "Chatterbox 和 PocketTTS 附属服务",
            "运行位置": "你自己的服务器"
          },
          {
            "部分": "语音",
            "选项": "OpenAI 或 ElevenLabs",
            "运行位置": "你选的服务商"
          },
          {
            "部分": "音乐",
            "选项": "Navidrome、Jellyfin、Plex 或来源插件",
            "运行位置": "你自己的音乐库"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "硬件要求",
        "items": [
          "**主机：**一台装有 Docker Compose 的 Linux 机器，或在 Mac、Linux 上使用桌面应用。",
          "**GPU：**可选；可通过 CUDA 使用 NVIDIA 显卡。",
          "**下载量：**README 称分析镜像约 1.1 GB，heavy 镜像约 1.9 GB，heavy 语音服务的 PyTorch 另需约 5 至 6 GB。",
          "**内存：**未给出固定的最低要求。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**用日常语言点歌：**听众提出要求，DJ 从你的音乐库中挑选。",
          "**安排一周节目：**为每个时段设置不同的主持人设和氛围。",
          "**添加栏目：**天气和新闻技能可在管理后台改写。",
          "**保持私密：**私人电台模式用密码保护播放器。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**改了管理员账号却没有重建容器。**据[更新说明](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md)，这些值来自根目录的 `.env` 文件。",
          "**反复输错密码。**同一说明指出，失败十次会锁定登录 15 分钟。",
          "**容器看似正常却没有声音。**说明指向 Liquidsoap：查看广播日志和 `state/logs/radio.log`，然后重启广播服务。",
          "**未备份就回退版本。**音乐库数据库只向前迁移，升级前请先备份。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "隐私与限制",
        "content": [
          "**据其隐私政策，SUB/WAVE 应用没有账户、分析、广告和第三方追踪器，电台服务器由运营该电台的人运行。**"
        ],
        "items": [
          "该政策更新于 2026 年 10 月 30 日，称电台列表保留在你的设备上，最近 300 行的播放日志只存在内存中，只有你主动分享时才会离开手机。其中没有写明运营公司、地址或适用法律所属国家。",
          "收听时应用直接连接电台服务器，服务器可以看到你的 IP 地址等常规请求信息；点歌文字和可选的姓名也发送到同一个电台。",
          "如果你选择云端语言模型或声音，DJ 的提示词和朗读文本会发送给该服务商；可选的 DJ Brain 和 Hosted 运行在开发者的服务器上。",
          "据 README，私人电台模式可以用密码隐藏网页播放器，并要求每个流挂载点都进行认证。",
          "该软件不授予音乐权利。README 和条款称，向自己以外的人播放属于公开表演，运营者必须取得授权，而私人电台或已获许可的内容可以避免这项义务。以上是一般性信息，不构成法律建议。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SUB/WAVE 与同类工具对比",
        "content": [
          "这些工具都不是带 AI DJ 的电台，它们负责的是音乐和语音方面相邻的工作。"
        ],
        "columns": [
          "工具",
          "适合场景",
          "价格"
        ],
        "rows": [
          {
            "工具": "SUB/WAVE",
            "适合场景": "想要自己的电台，有一条共享流和 AI DJ",
            "价格": "免费；付费附加项可选"
          },
          {
            "工具": "[Murmur](/zh/power-local-llm/murmur-review)",
            "适合场景": "想要一款在设备上创作全新器乐的 iPhone 应用",
            "价格": "免费，含应用内购买"
          },
          {
            "工具": "[YoVoice](/zh/power-local-llm/yovoice-review)",
            "适合场景": "想要用本地模型处理语音、声音克隆和歌曲的桌面工作室",
            "价格": "免费"
          },
          {
            "工具": "[Audiosmith](/zh/power-local-llm/audiosmith-review)",
            "适合场景": "想要处理语音、配音和转写的 Mac 工作室",
            "价格": "免费"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "SUB/WAVE 免费吗？",
            "a": "电台软件采用 MIT 许可，免费。据下载页面，桌面 Studio 从首次登录起免费 7 天，之后需买断许可，含一年更新；README 还介绍了付费的 DJ Brain 和 Hosted 选项。云端模型和声音另行计费。"
          },
          {
            "q": "我必须自己运行语言模型吗？",
            "a": "不必。你可以使用云端服务商或项目的付费 DJ Brain，通过 Ollama 使用本地模型是可选的。模型和声音可在管理控制台中更换，无需重新部署。"
          },
          {
            "q": "它会生成音乐吗？",
            "a": "不会。README 说 AI 是 DJ 而不是曲库：音乐来自你自己的音乐库，模型负责挑选下一首并在曲间说话。"
          },
          {
            "q": "广播需要授权吗？",
            "a": "可能需要。README 和条款称软件不授予音乐权利，向他人播放通常需要作曲和录音两类授权；私人电台或已获许可的内容可以避免。以上是一般性信息，不构成法律建议。"
          },
          {
            "q": "还在维护吗？",
            "a": "从日期看是的：电台软件 v1.41.0 和桌面应用 v0.20.0 都发布于 2026 年 12 月 29 日，iPhone 和 Android 听众应用已上架。仓库创建于 2026 年 5 月。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": [
          "SUB/WAVE 适合音乐库在 Navidrome、Jellyfin 或 Plex 上、想要带 AI DJ 的电台式共享流，并且希望自己选择模型和声音的自托管用户。",
          "需要留意的是：DJ 需要语言模型和语音引擎，云端方案会把文本发给服务商；超出私人使用的播放会让音乐授权成为你的责任；没有写明公司或适用法律所属国家；项目较新，变化很快。"
        ]
      },
      "sources": {
        "id": "sources",
        "title": "来源",
        "items": [
          "[SUB/WAVE 官网](https://www.getsubwave.com/) — 产品页面和 AI DJ 概览。",
          "[GitHub 仓库](https://github.com/perminder-klair/subwave) — README、许可证和发布版本。",
          "[桌面应用下载](https://www.getsubwave.com/download) — 构建版本、Studio 许可和电台安装。",
          "[安装向导](https://www.getsubwave.com/setup) — 安装和初始设置。",
          "[隐私政策](https://www.getsubwave.com/privacy) — 应用收集的信息。",
          "[使用条款](https://www.getsubwave.com/terms) — 运营者对音乐的责任。",
          "[v1.41.0 版本发布](https://github.com/perminder-klair/subwave/releases/tag/v1.41.0) — 当前版本和发布日期。",
          "[更新与排错说明](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md) — 升级和修复步骤。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[Murmur 评测](/zh/power-local-llm/murmur-review) — iPhone 上的设备端 AI 音乐。",
          "[YoVoice 评测](/zh/power-local-llm/yovoice-review) — 语音和歌曲的桌面工作室。",
          "[本地 AI 应用目录](/zh/directory) — 更多本地 AI 工具。"
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/subwave-review-hero-pt.webp",
    "title": "SUB/WAVE, análise: rádio pessoal com DJ de IA",
    "seoTitle": "SUB/WAVE: rádio auto-hospedada com DJ de IA, análise",
    "intro": "O SUB/WAVE é um software de código aberto para uma emissora de rádio pessoal na internet: uma transmissão compartilhada feita da sua própria biblioteca de músicas, com um DJ de IA que escolhe a próxima faixa e fala entre as músicas. Você escolhe o modelo de linguagem e a voz, locais ou na nuvem. Esta análise cobre instalação, o caminho local, privacidade, a obrigação de licenças musicais e alternativas.",
    "metaDescription": "O SUB/WAVE é uma emissora pessoal com licença MIT: sua biblioteca de músicas, uma transmissão compartilhada e um DJ de IA com modelo e voz à sua escolha.",
    "twitterDescription": "SUB/WAVE: rádio pessoal auto-hospedada com DJ de IA, modelos e vozes locais ou na nuvem, e apps para computador e celular.",
    "audience": "Auto-hospedadores com biblioteca de músicas no Navidrome, Jellyfin ou Plex que querem uma transmissão compartilhada estilo rádio com DJ de IA e conseguem rodar Docker ou usar o app de desktop.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "subwave review",
    "targetKeywords": [
      "análise subwave",
      "emissora de rádio com dj de ia",
      "rádio na internet auto-hospedada",
      "dj de ia com ollama",
      "navidrome jellyfin rádio"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Piper",
      "Kokoro"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**O SUB/WAVE transforma sua biblioteca de músicas em uma rádio compartilhada na internet com um DJ de IA que pode rodar em modelos locais.** O DJ escolhe faixas, escreve introduções curtas e as fala com a voz que você escolher; o modelo de linguagem roda via Ollama no seu hardware ou em um provedor na nuvem.",
    "quickAnswerTop": {
      "pt": {
        "question": "O SUB/WAVE consegue rodar o DJ de IA localmente?",
        "answer": "Sim, segundo o projeto: o modelo de linguagem pode ser o Ollama ou qualquer servidor compatível com a OpenAI, e os motores de voz Piper e Kokoro rodam dentro da emissora. Modelos e vozes na nuvem são opções.",
        "bullets": [
          "Licença MIT; o software da emissora é gratuito, o Studio de desktop é grátis por 7 dias e depois pede uma licença única, e os planos pagos DJ Brain e Hosted são opcionais.",
          "O servidor v1.41.0 e o app de desktop v0.20.0 foram lançados em 29 de dezembro de 2026; apps de ouvinte para iPhone e Android estão nas lojas.",
          "O software não concede direitos sobre a música; transmitir além do uso privado é obrigação de licenciamento do operador, segundo o README."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Baixar o SUB/WAVE",
        "anchor": "get-it"
      },
      {
        "label": "Visão geral",
        "anchor": "at-a-glance"
      },
      {
        "label": "O que faz",
        "anchor": "what-is-subwave"
      },
      {
        "label": "Como instalar o SUB/WAVE",
        "anchor": "setup"
      },
      {
        "label": "Modelos, vozes e hardware",
        "anchor": "models-and-voices"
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
            "text": "O SUB/WAVE é um software de código aberto que opera uma emissora de rádio pessoal na internet com a sua biblioteca de músicas, com um DJ de IA que escolhe faixas e fala entre elas."
          },
          {
            "type": "plain-terms",
            "text": "Você conecta sua biblioteca de músicas e um modelo de linguagem, o DJ escreve e fala as introduções, e todos que sintonizam ouvem a mesma transmissão ao mesmo tempo."
          }
        ],
        "items": [
          "Uma única transmissão Icecast que todos os ouvintes escutam ao mesmo tempo, sem botão de pular e sem ordem aleatória por ouvinte.",
          "O DJ escolhe da sua biblioteca do Navidrome, Jellyfin ou Plex e fala introduções, vinhetas da emissora, a hora e o tempo.",
          "O modelo de linguagem (Ollama, Anthropic, OpenAI, Google, DeepSeek, OpenRouter ou servidor compatível com a OpenAI) e a voz (Piper, Kokoro, Chatterbox, PocketTTS, OpenAI, ElevenLabs) são trocados no console de administração.",
          "Players para macOS, Windows, Linux, iPhone, Android e navegador, além de um servidor MCP que outros agentes podem chamar.",
          "O software não concede direitos sobre a música; a transmissão pública exige licenças que o operador deve providenciar."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Sem teste prático: esta análise se baseia no site, na documentação e no repositório do projeto."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Baixar o SUB/WAVE",
        "content": [
          "**Instale o app de desktop em getsubwave.com para ouvir ou iniciar uma emissora em um Mac, ou execute `curl -fsSL https://cli.getsubwave.com | sh` e `subwave setup` em um host Linux.** Os apps de iPhone e Android são players de ouvinte para qualquer emissora."
        ],
        "columns": [
          "Item",
          "Link"
        ],
        "rows": [
          {
            "Item": "Site",
            "Link": "[getsubwave.com](https://www.getsubwave.com/)"
          },
          {
            "Item": "Código-fonte",
            "Link": "[SUB/WAVE no GitHub](https://github.com/perminder-klair/subwave)"
          },
          {
            "Item": "Download",
            "Link": "[Downloads do app de desktop](https://www.getsubwave.com/download)"
          },
          {
            "Item": "App Store",
            "Link": "[SUB/WAVE na App Store](https://apps.apple.com/app/sub-wave/id6778786696)"
          },
          {
            "Item": "Google Play",
            "Link": "[SUB/WAVE no Google Play](https://play.google.com/store/apps/details?id=com.getsubwave.app)"
          },
          {
            "Item": "Guia de instalação",
            "Link": "[Guia de configuração](https://www.getsubwave.com/setup)"
          },
          {
            "Item": "Manual do operador",
            "Link": "[Manual do operador](https://www.getsubwave.com/manual)"
          },
          {
            "Item": "Versões",
            "Link": "[GitHub Releases](https://github.com/perminder-klair/subwave/releases)"
          },
          {
            "Item": "Política de privacidade",
            "Link": "[Política de privacidade](https://www.getsubwave.com/privacy)"
          },
          {
            "Item": "Termos",
            "Link": "[Termos de uso](https://www.getsubwave.com/terms)"
          }
        ],
        "note": "Segundo a página de downloads, o app de desktop pode instalar uma emissora inteira no computador: no Mac ele traz o que precisa, no Linux usa o Docker. O Studio é grátis por 7 dias e depois pede uma licença única. Verificado em 1º de janeiro de 2027."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "Visão geral",
        "columns": [
          "Atributo",
          "SUB/WAVE"
        ],
        "rows": [
          {
            "Atributo": "Versão",
            "SUB/WAVE": "1.41.0 (software da emissora), publicada em 29 de dezembro de 2026"
          },
          {
            "Atributo": "Última atualização",
            "SUB/WAVE": "29 de dezembro de 2026 (versão mais recente)"
          },
          {
            "Atributo": "Licença",
            "SUB/WAVE": "MIT"
          },
          {
            "Atributo": "Plataforma",
            "SUB/WAVE": "Emissora: Docker no Linux ou app de desktop no Mac; players: macOS, Windows, Linux, iOS, Android, navegador"
          },
          {
            "Atributo": "Hardware",
            "SUB/WAVE": "Sem mínimo indicado; o sidecar de voz pesado opcional acrescenta cerca de 5 a 6 GB"
          },
          {
            "Atributo": "Apps móveis",
            "SUB/WAVE": "Apps de ouvinte para iPhone e Android"
          },
          {
            "Atributo": "Preço",
            "SUB/WAVE": "Software da emissora grátis; licença paga do Studio, DJ Brain e Hosted opcionais"
          },
          {
            "Atributo": "Desenvolvedor",
            "SUB/WAVE": "Perminder Singh Klair; nenhuma empresa citada"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-subwave",
        "title": "O que o SUB/WAVE faz",
        "content": [
          "**O SUB/WAVE transforma sua biblioteca de músicas em uma emissora de rádio com um DJ de IA.** Uma emissora é uma transmissão Icecast: a persona de DJ escolhe a próxima faixa, escreve uma introdução curta e a fala sobre o fade, e os ouvintes podem pedir música em linguagem natural.",
          "Até 24 personas dividem um elenco, uma grade semanal dá a cada faixa horária sua persona e seu clima, e as skills acrescentam quadros como tempo e notícias, que você pode reescrever no console de administração. As playlists podem ser descritas em linguagem natural e completadas com músicas novas.",
          "Em volta da emissora há oito skins de player, um mapa Library Observatory das faixas analisadas, um modo de emissora privada com senha, perfis de várias emissoras, scrobbling para Last.fm e ListenBrainz, receitas do Home Assistant e um servidor MCP."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "Como instalar o SUB/WAVE",
        "content": [
          "**Os passos seguem o [README](https://github.com/perminder-klair/subwave) para um host Linux.**"
        ],
        "numberedItems": [
          "Prepare um host Linux com Docker Compose e uma biblioteca de músicas; o README recomenda o Navidrome 0.62 ou mais recente.",
          "Rode `curl -fsSL https://cli.getsubwave.com | sh` e depois `subwave setup`.",
          "Como alternativa, use `docker-compose.yml` com um arquivo `.env` que defina `ADMIN_USER`, `ADMIN_PASS` e `SITE_URL` e rode `docker compose up -d`.",
          "Abra `/onboarding` e escolha a fonte de música, o modelo de linguagem e a voz.",
          "Opcional: adicione clonagem de voz e PocketTTS com `docker compose --profile tts-heavy up -d`."
        ]
      },
      "details": {
        "id": "models-and-voices",
        "title": "Modelos, vozes e hardware",
        "content": [
          "**O DJ de IA precisa de duas escolhas suas: um modelo de linguagem e uma voz.** O README lista Ollama, Anthropic, OpenAI, Google, DeepSeek, OpenRouter e qualquer servidor compatível com a OpenAI para o modelo, e seis motores de voz; ambos podem ser trocados no console de administração sem nova implantação.",
          "Piper e Kokoro rodam dentro da emissora para uma voz local rápida. O sidecar pesado opcional acrescenta a clonagem de voz do Chatterbox e o PocketTTS e, segundo o README, cerca de 5 a 6 GB de PyTorch. Um orçamento diário de tokens pode limitar o gasto com modelos hospedados; depois disso a música segue sem conversa."
        ],
        "columns": [
          "Parte",
          "Opções",
          "Onde roda"
        ],
        "rows": [
          {
            "Parte": "Modelo de linguagem",
            "Opções": "Ollama ou servidor compatível com a OpenAI",
            "Onde roda": "Seu servidor ou sua rede"
          },
          {
            "Parte": "Modelo de linguagem",
            "Opções": "Anthropic, OpenAI, Google, DeepSeek, OpenRouter",
            "Onde roda": "O provedor escolhido"
          },
          {
            "Parte": "Voz",
            "Opções": "Piper e Kokoro dentro da emissora",
            "Onde roda": "Seu próprio servidor"
          },
          {
            "Parte": "Voz",
            "Opções": "Sidecar com Chatterbox e PocketTTS",
            "Onde roda": "Seu próprio servidor"
          },
          {
            "Parte": "Voz",
            "Opções": "OpenAI ou ElevenLabs",
            "Onde roda": "O provedor escolhido"
          },
          {
            "Parte": "Música",
            "Opções": "Navidrome, Jellyfin, Plex ou plugin de origem",
            "Onde roda": "Sua própria biblioteca"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "Requisitos de hardware",
        "items": [
          "**Host:** uma máquina Linux com Docker Compose ou o app de desktop em Mac ou Linux.",
          "**GPU:** opcional; uma NVIDIA pode ser usada via CUDA.",
          "**Downloads:** o README indica cerca de 1,1 GB para a imagem de análise e 1,9 GB para a imagem pesada, além de cerca de 5 a 6 GB de PyTorch para o serviço de voz pesado.",
          "**Memória:** nenhum mínimo é informado."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Peça em linguagem comum:** os ouvintes pedem músicas e o DJ escolhe na sua biblioteca.",
          "**Planeje a semana:** dê a cada horário sua persona e seu clima.",
          "**Adicione quadros:** as habilidades de tempo e notícias podem ser reescritas no console.",
          "**Mantenha privado:** o modo privado protege o player com senha."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Mudar o login de administrador sem recriar o contêiner.** Segundo as [notas de atualização](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md), os valores vêm do arquivo `.env` na raiz.",
          "**Senhas erradas repetidas.** Segundo as mesmas notas, dez falhas bloqueiam o login por 15 minutos.",
          "**Stream mudo com contêineres aparentemente saudáveis.** As notas apontam o Liquidsoap: confira os logs de transmissão e `state/logs/radio.log` e reinicie o serviço.",
          "**Voltar de versão sem backup.** O banco da biblioteca só migra para frente; faça backup antes de atualizar."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Privacidade e limites",
        "content": [
          "**Segundo a política de privacidade, os apps do SUB/WAVE não têm conta, análise, anúncios nem rastreadores de terceiros, e o servidor da emissora é operado por quem opera a emissora.**"
        ],
        "items": [
          "A política, atualizada em 30 de outubro de 2026, diz que a lista de emissoras fica no seu dispositivo e que um registro de reprodução das últimas 300 linhas fica só na memória e só sai do celular se você o compartilhar. Ela não cita empresa operadora, endereço nem país da lei aplicável.",
          "Ao sintonizar, o app se conecta diretamente ao servidor da emissora, que pode ver dados comuns da requisição, como seu endereço IP; o texto dos pedidos de música e um nome opcional vão para essa mesma emissora.",
          "Se você escolher um modelo de linguagem ou uma voz na nuvem, os prompts do DJ e o texto falado vão para esse provedor; os planos opcionais DJ Brain e Hosted rodam nos servidores do fabricante.",
          "Segundo o README, o modo de emissora privada pode esconder o player web atrás de uma senha e exigir autenticação em cada ponto de montagem do stream.",
          "O software não concede direitos sobre a música. O README e os termos dizem que transmitir para outras pessoas além de você é execução pública, que o operador deve obter as licenças e que uma emissora privada ou conteúdo liberado evita essa obrigação. É informação geral, não aconselhamento jurídico."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SUB/WAVE e as alternativas",
        "content": [
          "Nenhuma destas é uma emissora de rádio com DJ de IA; elas cobrem tarefas vizinhas de música e voz."
        ],
        "columns": [
          "Ferramenta",
          "Escolha se",
          "Preço"
        ],
        "rows": [
          {
            "Ferramenta": "SUB/WAVE",
            "Escolha se": "Você quer sua própria emissora com uma transmissão compartilhada e um DJ de IA",
            "Preço": "Grátis; extras pagos opcionais"
          },
          {
            "Ferramenta": "[Murmur](/pt/power-local-llm/murmur-review)",
            "Escolha se": "Você quer um app de iPhone que compõe música instrumental nova no aparelho",
            "Preço": "Grátis com compra no app"
          },
          {
            "Ferramenta": "[YoVoice](/pt/power-local-llm/yovoice-review)",
            "Escolha se": "Você quer um estúdio de desktop para voz, clonagem de voz e músicas com modelos locais",
            "Preço": "Grátis"
          },
          {
            "Ferramenta": "[Audiosmith](/pt/power-local-llm/audiosmith-review)",
            "Escolha se": "Você quer um estúdio para Mac de voz, dublagem e transcrição",
            "Preço": "Grátis"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O SUB/WAVE é gratuito?",
            "a": "O software da emissora tem licença MIT e é gratuito. O Studio de desktop é grátis por 7 dias desde o primeiro login e depois pede uma licença única com um ano de atualizações, segundo a página de downloads, e o README descreve opções pagas DJ Brain e Hosted. Modelos e vozes na nuvem são cobrados à parte."
          },
          {
            "q": "Preciso rodar um modelo de linguagem por conta própria?",
            "a": "Não. Você pode usar um provedor na nuvem ou o DJ Brain pago do projeto, e um modelo local via Ollama é opcional. O modelo e a voz podem ser trocados no console de administração sem nova implantação."
          },
          {
            "q": "Ele gera música?",
            "a": "Não. O README diz que a IA é o DJ, não o catálogo: a música vem da sua própria biblioteca, e o modelo escolhe o que toca em seguida e fala entre as faixas."
          },
          {
            "q": "Preciso de licenças para transmitir?",
            "a": "Possivelmente. O README e os termos dizem que o software não concede direitos sobre a música e que transmitir para outras pessoas costuma exigir licenças para a composição e para a gravação; uma emissora privada ou conteúdo liberado evita isso. É informação geral, não aconselhamento jurídico."
          },
          {
            "q": "Ele é mantido?",
            "a": "Pelas datas, sim: o software da emissora v1.41.0 e o app de desktop v0.20.0 foram lançados em 29 de dezembro de 2026, e há apps de ouvinte para iPhone e Android nas lojas. O repositório foi criado em maio de 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": [
          "O SUB/WAVE serve a auto-hospedadores com biblioteca de músicas no Navidrome, Jellyfin ou Plex que querem uma transmissão compartilhada estilo rádio com um DJ de IA cujo modelo e voz eles escolhem.",
          "As ressalvas: o DJ precisa de um modelo de linguagem e de um motor de voz, e os da nuvem enviam texto a um provedor; transmitir além do uso privado deixa o licenciamento musical por sua conta; nenhuma empresa nem país da lei aplicável é citado; e o projeto é jovem e muda rápido."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[Site do SUB/WAVE](https://www.getsubwave.com/) — páginas do produto e visão geral do DJ de IA.",
          "[Repositório no GitHub](https://github.com/perminder-klair/subwave) — README, licença e versões.",
          "[Downloads do app de desktop](https://www.getsubwave.com/download) — builds, licença do Studio e instalação da emissora.",
          "[Guia de configuração](https://www.getsubwave.com/setup) — instalação e configuração inicial.",
          "[Política de privacidade](https://www.getsubwave.com/privacy) — o que os apps coletam.",
          "[Termos de uso](https://www.getsubwave.com/terms) — responsabilidade do operador pela música.",
          "[Versão v1.41.0](https://github.com/perminder-klair/subwave/releases/tag/v1.41.0) — versão atual e data de lançamento.",
          "[Notas de atualização e solução de problemas](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md) — passos para atualizar e reparar."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leituras relacionadas",
        "items": [
          "[Análise do Murmur](/pt/power-local-llm/murmur-review) — música de IA no aparelho para iPhone.",
          "[Análise do YoVoice](/pt/power-local-llm/yovoice-review) — estúdio de desktop para voz e músicas.",
          "[Diretório de apps de IA local](/pt/directory) — mais ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/subwave-review-hero-ar.webp",
    "title": "مراجعة SUB/WAVE: راديو شخصي بـ DJ ذكي",
    "seoTitle": "مراجعة SUB/WAVE: راديو شخصي مستضاف ذاتيًا مع DJ ذكي",
    "intro": "SUB/WAVE برنامج مفتوح المصدر لمحطة راديو إنترنت شخصية: بث مشترك واحد من مكتبتك الموسيقية، مع DJ بالذكاء الاصطناعي يختار المقطع التالي ويتحدث بين الأغاني. تختار أنت نموذج اللغة والصوت، محليين أو سحابيين. تشمل المراجعة الإعداد والطريق المحلي والخصوصية واجب ترخيص الموسيقى والبدائل.",
    "metaDescription": "SUB/WAVE محطة راديو شخصية بترخيص MIT: مكتبتك الموسيقية وبث مشترك واحد وDJ بالذكاء الاصطناعي بنموذج لغة وصوت تختارهما، ويُثبَّت على خادمك أو حاسوبك.",
    "twitterDescription": "مراجعة SUB/WAVE: راديو شخصي مستضاف ذاتيًا مع DJ ذكي ونماذج وأصوات محلية أو سحابية وتطبيقات للحاسوب والهاتف.",
    "audience": "مستضيفون ذاتيون لديهم مكتبة موسيقى على Navidrome أو Jellyfin أو Plex ويريدون بثًا مشتركًا بأسلوب الراديو مع DJ ذكي، ويستطيعون تشغيل Docker أو استخدام تطبيق سطح المكتب.",
    "readTime": "قراءة 5 دقائق",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "subwave review",
    "targetKeywords": [
      "مراجعة SUB/WAVE",
      "محطة راديو DJ ذكي",
      "راديو إنترنت مستضاف ذاتيًا",
      "DJ ذكي Ollama",
      "راديو Navidrome Jellyfin"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Piper",
      "Kokoro"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**يحوّل SUB/WAVE مكتبتك الموسيقية إلى بث راديو إنترنت مشترك مع DJ بالذكاء الاصطناعي يمكنه العمل بنماذج محلية.** يختار الـ DJ المقاطع ويكتب مقدمات قصيرة وينطقها بصوت تختاره؛ ويعمل نموذج اللغة عبر Ollama على جهازك أو لدى مزوّد سحابي.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع SUB/WAVE تشغيل الـ DJ الذكي محليًا؟",
        "answer": "نعم بحسب المشروع: يمكن أن يكون نموذج اللغة Ollama أو أي خادم متوافق مع OpenAI، ويعمل محركا الصوت Piper وKokoro داخل المحطة. النماذج والأصوات السحابية خيارات إضافية.",
        "bullets": [
          "ترخيص MIT؛ برنامج المحطة مجاني، وStudio لسطح المكتب مجاني 7 أيام ثم يتطلب ترخيصًا لمرة واحدة، وخطط DJ Brain وHosted المدفوعة اختيارية.",
          "صدر الخادم v1.41.0 وتطبيق سطح المكتب v0.20.0 في 29 ديسمبر 2026؛ وتطبيقات المستمع لـ iPhone وAndroid في المتجرين.",
          "لا يمنح البرنامج أي حقوق موسيقية؛ والبث خارج الاستخدام الخاص واجب ترخيص على المشغّل بحسب README."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "الحصول على SUB/WAVE",
        "anchor": "get-it"
      },
      {
        "label": "نظرة سريعة",
        "anchor": "at-a-glance"
      },
      {
        "label": "ماذا يفعل",
        "anchor": "what-is-subwave"
      },
      {
        "label": "كيفية تثبيت SUB/WAVE",
        "anchor": "setup"
      },
      {
        "label": "النماذج والأصوات والعتاد",
        "anchor": "models-and-voices"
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
            "text": "SUB/WAVE برنامج مفتوح المصدر يشغّل محطة راديو إنترنت شخصية من مكتبتك الموسيقية، مع DJ بالذكاء الاصطناعي يختار المقاطع ويتحدث بينها."
          },
          {
            "type": "plain-terms",
            "text": "تربط مكتبتك الموسيقية ونموذج لغة، فيكتب الـ DJ المقدمات وينطقها، ويسمع كل من يضبط المحطة البث نفسه في الوقت نفسه."
          }
        ],
        "items": [
          "بث Icecast واحد يسمعه كل المستمعين معًا، بلا زر تخطٍّ وبلا تشغيل عشوائي لكل مستمع.",
          "يختار الـ DJ من مكتبة Navidrome أو Jellyfin أو Plex ويقدّم مقدمات وفواصل المحطة والوقت والطقس.",
          "يمكن تبديل نموذج اللغة (Ollama وAnthropic وOpenAI وGoogle وDeepSeek وOpenRouter أو خادم متوافق مع OpenAI) والصوت (Piper وKokoro وChatterbox وPocketTTS وOpenAI وElevenLabs) من لوحة الإدارة.",
          "مشغّلات لأنظمة macOS وWindows وLinux وiPhone وAndroid والمتصفح، إضافة إلى خادم MCP يمكن لوكلاء آخرين استدعاؤه.",
          "لا يمنح البرنامج حقوقًا موسيقية؛ والبث العام يحتاج تراخيص على المشغّل تدبيرها."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "لم يُجرَّب عمليًا: تعتمد هذه المراجعة على موقع المشروع ووثائقه ومستودعه."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "الحصول على SUB/WAVE",
        "content": [
          "**ثبّت تطبيق سطح المكتب من getsubwave.com للاستماع أو لبدء محطة على جهاز Mac، أو شغّل `curl -fsSL https://cli.getsubwave.com | sh` ثم `subwave setup` على مضيف Linux.** تطبيقا iPhone وAndroid مشغّلان للمستمع يعملان مع أي محطة."
        ],
        "columns": [
          "البند",
          "الرابط"
        ],
        "rows": [
          {
            "البند": "الموقع",
            "الرابط": "[getsubwave.com](https://www.getsubwave.com/)"
          },
          {
            "البند": "الشيفرة المصدرية",
            "الرابط": "[SUB/WAVE على GitHub](https://github.com/perminder-klair/subwave)"
          },
          {
            "البند": "التنزيل",
            "الرابط": "[تنزيلات تطبيق سطح المكتب](https://www.getsubwave.com/download)"
          },
          {
            "البند": "App Store",
            "الرابط": "[SUB/WAVE على App Store](https://apps.apple.com/app/sub-wave/id6778786696)"
          },
          {
            "البند": "Google Play",
            "الرابط": "[SUB/WAVE على Google Play](https://play.google.com/store/apps/details?id=com.getsubwave.app)"
          },
          {
            "البند": "دليل الإعداد",
            "الرابط": "[دليل الإعداد](https://www.getsubwave.com/setup)"
          },
          {
            "البند": "دليل المشغّل",
            "الرابط": "[دليل المشغّل](https://www.getsubwave.com/manual)"
          },
          {
            "البند": "الإصدارات",
            "الرابط": "[إصدارات GitHub](https://github.com/perminder-klair/subwave/releases)"
          },
          {
            "البند": "سياسة الخصوصية",
            "الرابط": "[سياسة الخصوصية](https://www.getsubwave.com/privacy)"
          },
          {
            "البند": "الشروط",
            "الرابط": "[شروط الاستخدام](https://www.getsubwave.com/terms)"
          }
        ],
        "note": "بحسب صفحة التنزيل، يستطيع تطبيق سطح المكتب تثبيت محطة كاملة على الحاسوب: على Mac يجلب ما يحتاجه، وعلى Linux يستخدم Docker. وStudio مجاني 7 أيام ثم يتطلب ترخيصًا لمرة واحدة. جرى الفحص في 1 يناير 2027."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "نظرة سريعة",
        "columns": [
          "البند",
          "SUB/WAVE"
        ],
        "rows": [
          {
            "البند": "الإصدار",
            "SUB/WAVE": "1.41.0 (برنامج المحطة)، صدر في 29 ديسمبر 2026"
          },
          {
            "البند": "آخر تحديث",
            "SUB/WAVE": "29 ديسمبر 2026 (أحدث إصدار)"
          },
          {
            "البند": "الرخصة",
            "SUB/WAVE": "MIT"
          },
          {
            "البند": "المنصة",
            "SUB/WAVE": "المحطة: Docker على Linux أو تطبيق سطح المكتب على Mac؛ المشغّلات: macOS وWindows وLinux وiOS وAndroid والمتصفح"
          },
          {
            "البند": "العتاد",
            "SUB/WAVE": "لا حد أدنى مذكورًا؛ ويضيف ملحق الصوت الثقيل الاختياري نحو 5 إلى 6 جيجابايت"
          },
          {
            "البند": "تطبيقات الهاتف",
            "SUB/WAVE": "تطبيقات مستمع لـ iPhone وAndroid"
          },
          {
            "البند": "السعر",
            "SUB/WAVE": "برنامج المحطة مجاني؛ ترخيص Studio المدفوع وDJ Brain وHosted اختيارية"
          },
          {
            "البند": "المطوّر",
            "SUB/WAVE": "Perminder Singh Klair؛ دون ذكر شركة"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-subwave",
        "title": "ماذا يفعل SUB/WAVE",
        "content": [
          "**يحوّل SUB/WAVE مكتبتك الموسيقية إلى محطة راديو مع DJ بالذكاء الاصطناعي.** المحطة بث Icecast واحد: تختار شخصية الـ DJ المقطع التالي وتكتب مقدمة قصيرة وتنطقها فوق التلاشي، ويمكن للمستمعين طلب الموسيقى بلغة عادية.",
          "يمكن لما يصل إلى 24 شخصية أن تشترك في قائمة، وجدول أسبوعي يمنح كل فترة شخصيتها ومزاجها، وتضيف المهارات فقرات مثل الطقس والأخبار يمكنك إعادة كتابتها في لوحة الإدارة. ويمكن وصف قوائم التشغيل بلغة عادية وإكمالها بالموسيقى الجديدة.",
          "حول المحطة ثمانية أغلفة للمشغّل، وخريطة Library Observatory للمقاطع المحلَّلة، ووضع محطة خاصة بكلمة مرور، وملفات لعدة محطات، وإرسال سجل الاستماع إلى Last.fm وListenBrainz، ووصفات Home Assistant، وخادم MCP."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "كيفية تثبيت SUB/WAVE",
        "content": [
          "**تتبع هذه الخطوات ملف [README](https://github.com/perminder-klair/subwave) لمضيف Linux.**"
        ],
        "numberedItems": [
          "جهّز مضيف Linux مع Docker Compose ومكتبة موسيقية؛ ويوصي README بإصدار Navidrome 0.62 أو أحدث.",
          "شغّل `curl -fsSL https://cli.getsubwave.com | sh` ثم `subwave setup`.",
          "أو استخدم `docker-compose.yml` مع ملف `.env` يحدد `ADMIN_USER` و`ADMIN_PASS` و`SITE_URL` ثم شغّل `docker compose up -d`.",
          "افتح `/onboarding` واختر مصدر الموسيقى ونموذج اللغة والصوت.",
          "اختياري: أضف استنساخ الصوت وPocketTTS عبر `docker compose --profile tts-heavy up -d`."
        ]
      },
      "details": {
        "id": "models-and-voices",
        "title": "النماذج والأصوات والعتاد",
        "content": [
          "**يحتاج الـ DJ الذكي إلى خيارين منك: نموذج لغة وصوتًا.** يذكر README للنموذج كلًّا من Ollama وAnthropic وOpenAI وGoogle وDeepSeek وOpenRouter وأي خادم متوافق مع OpenAI، وللصوت ستة محركات؛ ويمكن تغيير الاثنين من لوحة الإدارة دون إعادة نشر.",
          "يعمل Piper وKokoro داخل المحطة لصوت محلي سريع. ويضيف الملحق الثقيل الاختياري استنساخ الصوت في Chatterbox وPocketTTS ونحو 5 إلى 6 جيجابايت من PyTorch بحسب README. وتستطيع ميزانية رموز يومية تحديد إنفاق النماذج المستضافة، وبعدها تستمر الموسيقى بلا كلام."
        ],
        "columns": [
          "الجزء",
          "الخيارات",
          "مكان التشغيل"
        ],
        "rows": [
          {
            "الجزء": "نموذج اللغة",
            "الخيارات": "Ollama أو خادم متوافق مع OpenAI",
            "مكان التشغيل": "خادمك أو شبكتك"
          },
          {
            "الجزء": "نموذج اللغة",
            "الخيارات": "Anthropic وOpenAI وGoogle وDeepSeek وOpenRouter",
            "مكان التشغيل": "المزوّد الذي تختاره"
          },
          {
            "الجزء": "الصوت",
            "الخيارات": "Piper وKokoro داخل المحطة",
            "مكان التشغيل": "خادمك الخاص"
          },
          {
            "الجزء": "الصوت",
            "الخيارات": "ملحق Chatterbox وPocketTTS",
            "مكان التشغيل": "خادمك الخاص"
          },
          {
            "الجزء": "الصوت",
            "الخيارات": "OpenAI أو ElevenLabs",
            "مكان التشغيل": "المزوّد الذي تختاره"
          },
          {
            "الجزء": "الموسيقى",
            "الخيارات": "Navidrome أو Jellyfin أو Plex أو إضافة مصدر",
            "مكان التشغيل": "مكتبتك الخاصة"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "متطلبات العتاد",
        "items": [
          "**المضيف:** جهاز Linux واحد مع Docker Compose، أو تطبيق سطح المكتب على Mac أو Linux.",
          "**GPU:** اختياري؛ يمكن استخدام بطاقة NVIDIA عبر CUDA.",
          "**التنزيلات:** يذكر README نحو 1.1 غيغابايت لصورة التحليل و1.9 غيغابايت للصورة الثقيلة، إضافة إلى نحو 5 إلى 6 غيغابايت من PyTorch لخدمة الصوت الثقيلة.",
          "**الذاكرة:** لا يُذكر حد أدنى ثابت."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة الاستخدام",
        "items": [
          "**اطلب بلغة عادية:** يطلب المستمعون الموسيقى ويختار الـ DJ من مكتبتك.",
          "**خطّط لأسبوع:** امنح كل فترة شخصيتها وأجواءها.",
          "**أضف فقرات:** يمكن إعادة كتابة مهارات الطقس والأخبار من لوحة الإدارة.",
          "**ابقَ خاصًا:** يحمي وضع المحطة الخاصة المشغّل بكلمة مرور."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**تغيير دخول المدير دون إعادة إنشاء الحاوية.** بحسب [ملاحظات التحديث](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md) تأتي القيم من ملف `.env` في المجلد الرئيسي.",
          "**تكرار كلمة مرور خاطئة.** بحسب الملاحظات نفسها تقفل عشر محاولات فاشلة الدخول 15 دقيقة.",
          "**بث صامت مع حاويات تبدو سليمة.** تشير الملاحظات إلى Liquidsoap: افحص سجلات البث و`state/logs/radio.log` ثم أعد تشغيل خدمة البث.",
          "**الرجوع لإصدار أقدم دون نسخة احتياطية.** قاعدة بيانات المكتبة تُرحَّل للأمام فقط، فانسخها قبل الترقية."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "الخصوصية والقيود",
        "content": [
          "**بحسب سياسة الخصوصية، لا تتضمن تطبيقات SUB/WAVE حسابًا ولا تحليلات ولا إعلانات ولا متتبعات من أطراف ثالثة، ويشغّل خادم المحطة من يدير المحطة.**"
        ],
        "items": [
          "تقول السياسة المحدّثة في 30 أكتوبر 2026 إن قائمة المحطات تبقى على جهازك وإن سجل التشغيل لآخر 300 سطر يبقى في الذاكرة فقط ولا يغادر الهاتف إلا إذا شاركته. ولا تذكر شركة مشغّلة ولا عنوانًا ولا بلد القانون المطبق.",
          "عند الضبط يتصل التطبيق مباشرة بخادم المحطة، الذي يمكنه رؤية بيانات الطلب المعتادة مثل عنوان IP؛ ويذهب نص طلبات الأغاني واسم اختياري إلى المحطة نفسها.",
          "إذا اخترت نموذج لغة أو صوتًا سحابيًا، تذهب مطالبات الـ DJ ونص الكلام إلى ذلك المزوّد؛ أما خطتا DJ Brain وHosted الاختياريتان فتعملان على خوادم المطوّر.",
          "بحسب README، يمكن لوضع المحطة الخاصة إخفاء مشغّل الويب خلف كلمة مرور وطلب مصادقة على كل نقطة تركيب للبث.",
          "لا يمنح البرنامج حقوقًا موسيقية. يقول README والشروط إن البث لغيرك يُعد أداءً علنيًا وإن على المشغّل تدبير التراخيص وإن المحطة الخاصة أو المحتوى المرخّص يتفادى هذا الواجب. هذه معلومات عامة وليست استشارة قانونية."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SUB/WAVE مقابل البدائل",
        "content": [
          "ليس أي منها محطة راديو بـ DJ ذكي؛ فهي تغطي مهام مجاورة في الموسيقى والصوت."
        ],
        "columns": [
          "الأداة",
          "اخترها إذا",
          "السعر"
        ],
        "rows": [
          {
            "الأداة": "SUB/WAVE",
            "اخترها إذا": "تريد محطتك الخاصة ببث مشترك وDJ ذكي",
            "السعر": "مجاني؛ الإضافات المدفوعة اختيارية"
          },
          {
            "الأداة": "[Murmur](/ar/power-local-llm/murmur-review)",
            "اخترها إذا": "تريد تطبيق iPhone يؤلف موسيقى آلية جديدة على الجهاز",
            "السعر": "مجاني مع شراء داخل التطبيق"
          },
          {
            "الأداة": "[YoVoice](/ar/power-local-llm/yovoice-review)",
            "اخترها إذا": "تريد استوديو سطح مكتب للصوت واستنساخه والأغاني بنماذج محلية",
            "السعر": "مجاني"
          },
          {
            "الأداة": "[Audiosmith](/ar/power-local-llm/audiosmith-review)",
            "اخترها إذا": "تريد استوديو Mac للصوت والدبلجة والتفريغ",
            "السعر": "مجاني"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل SUB/WAVE مجاني؟",
            "a": "برنامج المحطة بترخيص MIT ومجاني. وStudio لسطح المكتب مجاني 7 أيام من أول تسجيل دخول ثم يتطلب ترخيصًا لمرة واحدة مع سنة من التحديثات بحسب صفحة التنزيل، ويصف README خياري DJ Brain وHosted المدفوعين. وتُحاسَب النماذج والأصوات السحابية على حدة."
          },
          {
            "q": "هل عليّ تشغيل نموذج لغة بنفسي؟",
            "a": "لا. يمكنك استخدام مزوّد سحابي أو DJ Brain المدفوع من المشروع، وتشغيل نموذج محلي عبر Ollama اختياري. ويمكن تغيير النموذج والصوت من لوحة الإدارة دون إعادة نشر."
          },
          {
            "q": "هل يولّد موسيقى؟",
            "a": "لا. يقول README إن الذكاء الاصطناعي هو الـ DJ لا الكتالوج: الموسيقى من مكتبتك، والنموذج يختار التالي ويتحدث بين المقاطع."
          },
          {
            "q": "هل أحتاج تراخيص للبث؟",
            "a": "ربما. يقول README والشروط إن البرنامج لا يمنح حقوقًا موسيقية وإن البث للآخرين يتطلب عادةً تراخيص للتأليف وللتسجيل؛ والمحطة الخاصة أو المحتوى المرخّص يتفادى ذلك. هذه معلومات عامة وليست استشارة قانونية."
          },
          {
            "q": "هل هو مُصان؟",
            "a": "بحسب التواريخ نعم: صدر برنامج المحطة v1.41.0 وتطبيق سطح المكتب v0.20.0 في 29 ديسمبر 2026، وتطبيقات المستمع لـ iPhone وAndroid متوفرة في المتجرين. أُنشئ المستودع في مايو 2026."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": [
          "يناسب SUB/WAVE المستضيفين الذاتيين الذين لديهم مكتبة موسيقى على Navidrome أو Jellyfin أو Plex ويريدون بثًا مشتركًا بأسلوب الراديو مع DJ ذكي يختارون نموذجه وصوته.",
          "التحفظات: يحتاج الـ DJ إلى نموذج لغة ومحرك صوت، وتُرسل الخيارات السحابية نصًا إلى مزوّد؛ والبث خارج الاستخدام الخاص يضع ترخيص الموسيقى عليك؛ ولا شركة ولا بلد قانون مطبق مذكورين؛ والمشروع حديث وسريع التغيّر."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[موقع SUB/WAVE](https://www.getsubwave.com/) — صفحات المنتج ونظرة عامة على الـ DJ الذكي.",
          "[مستودع GitHub](https://github.com/perminder-klair/subwave) — README والترخيص والإصدارات.",
          "[تنزيلات تطبيق سطح المكتب](https://www.getsubwave.com/download) — الإصدارات وترخيص Studio وتثبيت المحطة.",
          "[دليل الإعداد](https://www.getsubwave.com/setup) — التثبيت والإعداد الأولي.",
          "[سياسة الخصوصية](https://www.getsubwave.com/privacy) — ما تجمعه التطبيقات.",
          "[شروط الاستخدام](https://www.getsubwave.com/terms) — مسؤولية المشغّل عن الموسيقى.",
          "[الإصدار v1.41.0](https://github.com/perminder-klair/subwave/releases/tag/v1.41.0) — الإصدار الحالي وتاريخ صدوره.",
          "[ملاحظات التحديث وحل المشكلات](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md) — خطوات الترقية والإصلاح."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[مراجعة Murmur](/ar/power-local-llm/murmur-review) — موسيقى بالذكاء الاصطناعي على جهاز iPhone.",
          "[مراجعة YoVoice](/ar/power-local-llm/yovoice-review) — استوديو سطح مكتب للصوت والأغاني.",
          "[دليل تطبيقات الذكاء الاصطناعي المحلي](/ar/directory) — مزيد من أدوات الذكاء المحلي."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-23",
    "dateModified": "2026-12-23",
    "next_refresh_due": "2027-06-23",
    "theme": "Overview & Reference",
    "heroImage": "/images/subwave-review-hero-ko.webp",
    "title": "SUB/WAVE 리뷰: AI DJ가 있는 개인 라디오",
    "seoTitle": "SUB/WAVE 리뷰: AI DJ가 있는 셀프 호스팅 라디오",
    "intro": "SUB/WAVE는 개인 인터넷 라디오 방송국을 운영하는 오픈소스 소프트웨어입니다. 내 음악 라이브러리로 하나의 공유 스트림을 만들고, AI DJ가 다음 곡을 고르고 곡 사이에 말합니다. 언어 모델과 음성은 로컬이든 클라우드든 직접 고릅니다. 이 리뷰는 설치, 로컬 사용법, 개인정보, 음악 라이선스 의무, 비교 대상을 다룹니다.",
    "metaDescription": "SUB/WAVE는 MIT 라이선스 개인 라디오 방송국으로, 내 음악 라이브러리, 하나의 공유 스트림, 언어 모델과 음성을 고를 수 있는 AI DJ를 갖췄습니다.",
    "twitterDescription": "SUB/WAVE 리뷰: AI DJ가 있는 셀프 호스팅 개인 라디오. 로컬 또는 클라우드 모델과 음성, 데스크톱·휴대폰 앱 지원.",
    "audience": "Navidrome, Jellyfin, Plex에 음악 라이브러리가 있고, AI DJ가 있는 라디오식 공유 스트림을 원하며, Docker를 돌리거나 데스크톱 앱을 쓸 수 있는 셀프 호스팅 사용자.",
    "readTime": "5분 읽기",
    "educationalLevel": "Intermediate",
    "affiliateDisclosure": false,
    "primaryTerm": "subwave review",
    "targetKeywords": [
      "SUB/WAVE 리뷰",
      "AI DJ 라디오 방송국",
      "셀프 호스팅 인터넷 라디오",
      "Ollama AI DJ",
      "Navidrome Jellyfin 라디오"
    ],
    "current_models_mentioned": [
      "Ollama",
      "Piper",
      "Kokoro"
    ],
    "current_hardware_mentioned": [],
    "leadAnswerBlock": "**SUB/WAVE는 내 음악 라이브러리를 로컬 모델로도 움직이는 AI DJ가 있는 공유 인터넷 라디오로 바꿉니다.** DJ는 곡을 고르고 짧은 소개 멘트를 써서 고른 음성으로 말하며, 언어 모델은 내 하드웨어의 Ollama나 클라우드 제공업체에서 실행할 수 있습니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "SUB/WAVE의 AI DJ를 로컬에서 돌릴 수 있나요?",
        "answer": "프로젝트에 따르면 가능합니다. 언어 모델은 Ollama나 OpenAI 호환 서버를 쓸 수 있고, Piper와 Kokoro 음성 엔진은 방송국 안에서 실행됩니다. 클라우드 모델과 음성은 선택 사항입니다.",
        "bullets": [
          "MIT 라이선스. 방송국 소프트웨어는 무료이고, 데스크톱 Studio는 7일간 무료 후 1회 구매 라이선스가 필요하며, 유료 DJ Brain과 Hosted는 선택입니다.",
          "서버 v1.41.0과 데스크톱 앱 v0.20.0이 모두 2026년 12월 29일에 공개되었고, iPhone과 Android 청취자 앱이 스토어에 있습니다.",
          "이 소프트웨어는 음악 권리를 주지 않으며, README에 따르면 사적 이용을 넘는 송출은 운영자의 라이선스 의무입니다."
        ],
        "updatedDate": "2026-12-23"
      }
    },
    "toc": [
      {
        "label": "빠른 답",
        "anchor": "quick-answer"
      },
      {
        "label": "SUB/WAVE 받기",
        "anchor": "get-it"
      },
      {
        "label": "한눈에 보기",
        "anchor": "at-a-glance"
      },
      {
        "label": "주요 기능",
        "anchor": "what-is-subwave"
      },
      {
        "label": "SUB/WAVE 설치 방법",
        "anchor": "setup"
      },
      {
        "label": "모델, 음성, 하드웨어",
        "anchor": "models-and-voices"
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
        "label": "흔한 실수",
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
            "text": "SUB/WAVE는 내 음악 라이브러리로 개인 인터넷 라디오 방송국을 운영하며, 곡을 고르고 곡 사이에 말하는 AI DJ가 있는 오픈소스 소프트웨어입니다."
          },
          {
            "type": "plain-terms",
            "text": "음악 라이브러리와 언어 모델을 연결하면 DJ가 소개 멘트를 쓰고 말하며, 접속한 모든 사람이 같은 시간에 같은 스트림을 듣습니다."
          }
        ],
        "items": [
          "모든 청취자가 동시에 듣는 하나의 Icecast 스트림으로, 건너뛰기 버튼도 청취자별 셔플도 없습니다.",
          "DJ는 Navidrome, Jellyfin, Plex 라이브러리에서 곡을 고르고 소개, 방송국 ID, 시간, 날씨를 말합니다.",
          "언어 모델(Ollama, Anthropic, OpenAI, Google, DeepSeek, OpenRouter, OpenAI 호환 서버)과 음성(Piper, Kokoro, Chatterbox, PocketTTS, OpenAI, ElevenLabs)은 관리 콘솔에서 바꿀 수 있습니다.",
          "macOS, Windows, Linux, iPhone, Android, 브라우저용 플레이어와 다른 에이전트가 호출할 수 있는 MCP 서버가 있습니다.",
          "이 소프트웨어는 음악 권리를 주지 않으며, 공개 송출에는 운영자가 직접 해결해야 하는 라이선스가 필요합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "직접 테스트하지 않았습니다. 이 리뷰는 프로젝트 사이트, 문서, 저장소를 바탕으로 합니다."
          }
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "SUB/WAVE 받기",
        "content": [
          "**getsubwave.com에서 데스크톱 앱을 설치해 듣거나 Mac에서 방송국을 시작하고, Linux 호스트에서는 `curl -fsSL https://cli.getsubwave.com | sh`와 `subwave setup`을 실행합니다.** iPhone과 Android 앱은 어느 방송국이든 들을 수 있는 청취자용 플레이어입니다."
        ],
        "columns": [
          "항목",
          "링크"
        ],
        "rows": [
          {
            "항목": "웹사이트",
            "링크": "[getsubwave.com](https://www.getsubwave.com/)"
          },
          {
            "항목": "소스 코드",
            "링크": "[SUB/WAVE (GitHub)](https://github.com/perminder-klair/subwave)"
          },
          {
            "항목": "다운로드",
            "링크": "[데스크톱 앱 다운로드](https://www.getsubwave.com/download)"
          },
          {
            "항목": "App Store",
            "링크": "[App Store의 SUB/WAVE](https://apps.apple.com/app/sub-wave/id6778786696)"
          },
          {
            "항목": "Google Play",
            "링크": "[Google Play의 SUB/WAVE](https://play.google.com/store/apps/details?id=com.getsubwave.app)"
          },
          {
            "항목": "설치 가이드",
            "링크": "[설정 안내](https://www.getsubwave.com/setup)"
          },
          {
            "항목": "운영자 매뉴얼",
            "링크": "[운영자 매뉴얼](https://www.getsubwave.com/manual)"
          },
          {
            "항목": "릴리스",
            "링크": "[GitHub 릴리스](https://github.com/perminder-klair/subwave/releases)"
          },
          {
            "항목": "개인정보 처리방침",
            "링크": "[개인정보 처리방침](https://www.getsubwave.com/privacy)"
          },
          {
            "항목": "이용약관",
            "링크": "[이용약관](https://www.getsubwave.com/terms)"
          }
        ],
        "note": "다운로드 페이지에 따르면 데스크톱 앱은 방송국 전체를 컴퓨터에 설치할 수 있습니다. Mac에서는 필요한 것을 함께 가져오고, Linux에서는 Docker를 씁니다. Studio는 7일간 무료이며 이후 1회 구매 라이선스가 필요합니다. 2027년 1월 1일에 확인했습니다."
      },
      "atAGlance": {
        "id": "at-a-glance",
        "title": "한눈에 보기",
        "columns": [
          "항목",
          "SUB/WAVE"
        ],
        "rows": [
          {
            "항목": "버전",
            "SUB/WAVE": "1.41.0(방송국 소프트웨어), 2026년 12월 29일 공개"
          },
          {
            "항목": "최근 업데이트",
            "SUB/WAVE": "2026년 12월 29일(최신 릴리스)"
          },
          {
            "항목": "라이선스",
            "SUB/WAVE": "MIT"
          },
          {
            "항목": "플랫폼",
            "SUB/WAVE": "방송국: Linux의 Docker 또는 Mac의 데스크톱 앱, 플레이어: macOS, Windows, Linux, iOS, Android, 브라우저"
          },
          {
            "항목": "하드웨어",
            "SUB/WAVE": "최소 사양 표시 없음, 선택 사항인 무거운 음성 사이드카는 약 5~6GB 추가"
          },
          {
            "항목": "모바일 앱",
            "SUB/WAVE": "iPhone과 Android 청취자 앱"
          },
          {
            "항목": "가격",
            "SUB/WAVE": "방송국 소프트웨어는 무료, Studio 유료 라이선스, DJ Brain, Hosted는 선택"
          },
          {
            "항목": "개발자",
            "SUB/WAVE": "Perminder Singh Klair, 회사 이름 없음"
          }
        ]
      },
      "whatIs": {
        "id": "what-is-subwave",
        "title": "SUB/WAVE가 하는 일",
        "content": [
          "**SUB/WAVE는 내 음악 라이브러리를 AI DJ가 있는 라디오 방송국으로 바꿉니다.** 방송국은 하나의 Icecast 스트림이며, DJ 페르소나가 다음 곡을 고르고 짧은 소개 멘트를 써서 페이드 위에 얹어 말하고, 청취자는 평소 말투로 음악을 신청할 수 있습니다.",
          "최대 24개의 페르소나가 명단을 이루고, 주간 편성표는 시간대마다 페르소나와 분위기를 정하며, 날씨나 뉴스 같은 코너는 스킬로 추가되어 관리 콘솔에서 고쳐 쓸 수 있습니다. 플레이리스트는 평소 말투로 설명하면 새 음악이 들어올 때 채워집니다.",
          "방송국 주변에는 플레이어 스킨 8종, 분석된 곡을 지도로 보여 주는 Library Observatory, 비밀번호로 보호하는 비공개 방송국 모드, 다중 방송국 프로필, Last.fm과 ListenBrainz 스크로블, Home Assistant 레시피, MCP 서버가 있습니다."
        ]
      },
      "setup": {
        "id": "setup",
        "title": "SUB/WAVE 설치 방법",
        "content": [
          "**다음 단계는 Linux 호스트용 [README](https://github.com/perminder-klair/subwave)를 따릅니다.**"
        ],
        "numberedItems": [
          "Docker Compose가 있는 Linux 호스트와 음악 라이브러리를 준비합니다. README는 Navidrome 0.62 이상을 권장합니다.",
          "`curl -fsSL https://cli.getsubwave.com | sh` 를 실행한 뒤 `subwave setup`을 실행합니다.",
          "또는 `ADMIN_USER`, `ADMIN_PASS`, `SITE_URL`을 설정한 `.env`와 `docker-compose.yml`을 사용해 `docker compose up -d`를 실행합니다.",
          "`/onboarding`을 열고 음악 소스, 언어 모델, 음성을 고릅니다.",
          "선택: `docker compose --profile tts-heavy up -d`로 음성 복제와 PocketTTS를 추가합니다."
        ]
      },
      "details": {
        "id": "models-and-voices",
        "title": "모델, 음성, 하드웨어",
        "content": [
          "**AI DJ에는 언어 모델과 음성, 두 가지 선택이 필요합니다.** README는 모델로 Ollama, Anthropic, OpenAI, Google, DeepSeek, OpenRouter, OpenAI 호환 서버를, 음성으로 6개 엔진을 들며, 둘 다 재배포 없이 관리 콘솔에서 바꿀 수 있습니다.",
          "Piper와 Kokoro는 방송국 안에서 실행되어 빠른 로컬 음성을 냅니다. 선택 사항인 무거운 사이드카는 Chatterbox 음성 복제와 PocketTTS를 더하며 README에 따르면 PyTorch로 약 5~6GB가 늘어납니다. 일일 토큰 예산으로 호스팅 모델 비용에 상한을 둘 수 있고, 넘으면 멘트 없이 음악만 이어집니다."
        ],
        "columns": [
          "구성",
          "선택지",
          "실행 위치"
        ],
        "rows": [
          {
            "구성": "언어 모델",
            "선택지": "Ollama 또는 OpenAI 호환 서버",
            "실행 위치": "내 서버 또는 내 네트워크"
          },
          {
            "구성": "언어 모델",
            "선택지": "Anthropic, OpenAI, Google, DeepSeek, OpenRouter",
            "실행 위치": "내가 고른 제공업체"
          },
          {
            "구성": "음성",
            "선택지": "방송국 안의 Piper와 Kokoro",
            "실행 위치": "내 서버"
          },
          {
            "구성": "음성",
            "선택지": "Chatterbox와 PocketTTS 사이드카",
            "실행 위치": "내 서버"
          },
          {
            "구성": "음성",
            "선택지": "OpenAI 또는 ElevenLabs",
            "실행 위치": "내가 고른 제공업체"
          },
          {
            "구성": "음악",
            "선택지": "Navidrome, Jellyfin, Plex 또는 소스 플러그인",
            "실행 위치": "내 라이브러리"
          }
        ]
      },
      "hardware": {
        "id": "hardware-requirements",
        "title": "하드웨어 요구 사항",
        "items": [
          "**호스트:** Docker Compose가 있는 Linux 컴퓨터 한 대, 또는 Mac·Linux의 데스크톱 앱.",
          "**GPU:** 선택 사항이며 NVIDIA GPU를 CUDA로 쓸 수 있습니다.",
          "**다운로드:** README 기준 분석 이미지 약 1.1GB, heavy 이미지 약 1.9GB, heavy 음성 서비스용 PyTorch 약 5~6GB가 추가됩니다.",
          "**메모리:** 고정된 최소값은 제시되어 있지 않습니다."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예시",
        "items": [
          "**평소 말로 신청:** 청취자가 곡을 요청하면 DJ가 라이브러리에서 고릅니다.",
          "**한 주 편성:** 시간대마다 페르소나와 분위기를 정합니다.",
          "**코너 추가:** 날씨와 뉴스 스킬은 관리 콘솔에서 고쳐 쓸 수 있습니다.",
          "**비공개 운영:** 비공개 방송국 모드는 플레이어를 비밀번호로 보호합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "흔한 실수",
        "items": [
          "**컨테이너를 다시 만들지 않고 관리자 로그인을 바꾸기.** [업데이트 안내](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md)에 따르면 값은 루트 `.env` 파일에서 읽습니다.",
          "**비밀번호를 반복해서 틀리기.** 같은 안내에 따르면 열 번 실패하면 15분간 로그인이 잠깁니다.",
          "**컨테이너는 정상인데 소리가 안 남.** 안내는 Liquidsoap을 지목합니다. 방송 로그와 `state/logs/radio.log`를 확인한 뒤 방송 서비스를 다시 시작합니다.",
          "**백업 없이 이전 버전으로 되돌리기.** 라이브러리 데이터베이스는 앞으로만 마이그레이션되므로 업그레이드 전에 백업합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "개인정보와 한계",
        "content": [
          "**개인정보 처리방침에 따르면 SUB/WAVE 앱에는 계정, 분석, 광고, 제3자 추적기가 없으며, 방송국 서버는 그 방송국을 운영하는 사람이 운영합니다.**"
        ],
        "items": [
          "2026년 10월 30일에 갱신된 방침은 방송국 목록이 내 기기에 남고, 최근 300줄의 재생 로그는 메모리에만 있으며 공유할 때만 휴대폰을 떠난다고 말합니다. 운영 회사, 주소, 준거법 국가는 적혀 있지 않습니다.",
          "재생하면 앱이 방송국 서버에 직접 연결하며, 서버는 IP 주소 같은 일반적인 요청 정보를 볼 수 있습니다. 곡 신청 문구와 선택 입력한 이름도 같은 방송국으로 갑니다.",
          "클라우드 언어 모델이나 음성을 고르면 DJ 프롬프트와 읽을 텍스트가 해당 제공업체로 가며, 선택 사항인 DJ Brain과 Hosted는 제작자의 서버에서 실행됩니다.",
          "README에 따르면 비공개 방송국 모드는 웹 플레이어를 비밀번호 뒤에 숨기고 모든 스트림 마운트에 인증을 요구할 수 있습니다.",
          "이 소프트웨어는 음악 권리를 주지 않습니다. README와 약관은 자신 외의 사람에게 송출하면 공개 공연에 해당하고, 운영자가 라이선스를 확보해야 하며, 비공개 방송국이나 허락된 콘텐츠는 그 의무를 피한다고 말합니다. 이는 일반 정보이며 법률 자문이 아닙니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "SUB/WAVE와 대안 비교",
        "content": [
          "이 중 AI DJ가 있는 라디오 방송국은 없으며, 음악과 음성에서 가까운 다른 작업을 맡는 도구들입니다."
        ],
        "columns": [
          "도구",
          "이럴 때 선택",
          "가격"
        ],
        "rows": [
          {
            "도구": "SUB/WAVE",
            "이럴 때 선택": "공유 스트림과 AI DJ가 있는 나만의 방송국을 원할 때",
            "가격": "무료, 유료 추가 기능은 선택"
          },
          {
            "도구": "[Murmur](/ko/power-local-llm/murmur-review)",
            "이럴 때 선택": "기기에서 새 연주곡을 작곡하는 iPhone 앱이 필요할 때",
            "가격": "무료(앱 내 구매 포함)"
          },
          {
            "도구": "[YoVoice](/ko/power-local-llm/yovoice-review)",
            "이럴 때 선택": "로컬 모델로 음성, 음성 복제, 노래를 다루는 데스크톱 스튜디오가 필요할 때",
            "가격": "무료"
          },
          {
            "도구": "[Audiosmith](/ko/power-local-llm/audiosmith-review)",
            "이럴 때 선택": "음성, 더빙, 받아쓰기용 Mac 스튜디오가 필요할 때",
            "가격": "무료"
          }
        ]
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "SUB/WAVE는 무료인가요?",
            "a": "방송국 소프트웨어는 MIT 라이선스로 무료입니다. 데스크톱 Studio는 다운로드 페이지에 따르면 첫 로그인부터 7일간 무료이고 이후 1년 업데이트가 포함된 1회 구매 라이선스가 필요하며, README에는 유료 DJ Brain과 Hosted 옵션이 나옵니다. 클라우드 모델과 음성은 따로 청구됩니다."
          },
          {
            "q": "언어 모델을 직접 돌려야 하나요?",
            "a": "아닙니다. 클라우드 제공업체나 프로젝트의 유료 DJ Brain을 쓸 수 있고, Ollama로 로컬 모델을 쓰는 것은 선택입니다. 모델과 음성은 재배포 없이 관리 콘솔에서 바꿀 수 있습니다."
          },
          {
            "q": "음악을 생성하나요?",
            "a": "아닙니다. README는 AI가 카탈로그가 아니라 DJ라고 말합니다. 음악은 내 라이브러리에서 오고, 모델은 다음 곡을 고르고 곡 사이에 말합니다."
          },
          {
            "q": "송출에 라이선스가 필요한가요?",
            "a": "필요할 수 있습니다. README와 약관은 소프트웨어가 음악 권리를 주지 않으며, 다른 사람에게 송출하려면 보통 작곡과 녹음 두 가지 라이선스가 필요하다고 하고, 비공개 방송국이나 허락된 콘텐츠는 이를 피한다고 말합니다. 이는 일반 정보이며 법률 자문이 아닙니다."
          },
          {
            "q": "유지보수되고 있나요?",
            "a": "날짜상 그렇습니다. 방송국 소프트웨어 v1.41.0과 데스크톱 앱 v0.20.0이 모두 2026년 12월 29일에 공개되었고, iPhone과 Android 청취자 앱이 스토어에 있습니다. 저장소는 2026년 5월에 만들어졌습니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "결론",
        "content": [
          "SUB/WAVE는 Navidrome, Jellyfin, Plex에 음악 라이브러리가 있고, 모델과 음성을 직접 고를 수 있는 AI DJ와 라디오식 공유 스트림을 원하는 셀프 호스팅 사용자에게 맞습니다.",
          "유의할 점은 DJ에 언어 모델과 음성 엔진이 필요하고 클라우드 쪽은 텍스트를 제공업체에 보낸다는 것, 사적 이용을 넘는 송출은 음악 라이선스가 운영자 책임이라는 것, 회사나 준거법 국가가 적혀 있지 않다는 것, 그리고 프로젝트가 신생이라 변화가 빠르다는 것입니다."
        ]
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[SUB/WAVE 공식 사이트](https://www.getsubwave.com/) — 제품 페이지와 AI DJ 개요.",
          "[GitHub 저장소](https://github.com/perminder-klair/subwave) — README, 라이선스, 릴리스.",
          "[데스크톱 앱 다운로드](https://www.getsubwave.com/download) — 빌드, Studio 라이선스, 방송국 설치.",
          "[설정 안내](https://www.getsubwave.com/setup) — 설치와 초기 설정.",
          "[개인정보 처리방침](https://www.getsubwave.com/privacy) — 앱이 수집하는 정보.",
          "[이용약관](https://www.getsubwave.com/terms) — 음악에 대한 운영자의 책임.",
          "[릴리스 v1.41.0](https://github.com/perminder-klair/subwave/releases/tag/v1.41.0) — 현재 버전과 공개일.",
          "[업데이트 및 문제 해결 안내](https://github.com/perminder-klair/subwave/blob/main/docs/updating.md) — 업그레이드와 복구 절차."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "관련 글",
        "items": [
          "[Murmur 리뷰](/ko/power-local-llm/murmur-review) — iPhone용 기기 내 AI 음악.",
          "[YoVoice 리뷰](/ko/power-local-llm/yovoice-review) — 음성과 노래용 데스크톱 스튜디오.",
          "[로컬 AI 앱 디렉터리](/ko/directory) — 더 많은 로컬 AI 도구."
        ]
      }
    }
  }
}
