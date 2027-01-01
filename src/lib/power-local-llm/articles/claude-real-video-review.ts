// claude-real-video Review: frames and transcripts of video for AI agents (LeoAIdo)
// Slug: claude-real-video-review
// Companion to: openchatcut-review, openshorts-review, minutes-review
// Sources (read 2026-12-25, no hands-on testing): GitHub README, CHANGELOG, LICENSE, releases, issues of HUANGCHIHHUNGLeo/claude-real-video;
// leoaido.com/crv-pro, /crv-pro/terms/, /operator, /privacy. Latest release v2.1.3 (2026-12-13).
import type { Language } from '@/lib/blog/blogContent'
import type { LLMArticle } from '@/lib/local-llms/types'
import { authorPerson } from '@/lib/author'

export const article: Partial<Record<Language, LLMArticle>> = {
  "en": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "originalSource": "https://github.com/HUANGCHIHHUNGLeo/claude-real-video",
    "nugget": {
      "angle": "the agent can rewind the video to check a detail",
      "fact": "Per the README, read_video pulls fresh frames and listen_audio returns the original sound for any stretch of the video, after a scene-aware first pass processed on your machine.",
      "sourceUrl": "https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free",
      "readDate": "2027-01-01"
    },
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/claude-real-video-review-hero-en.webp",
    "title": "claude-real-video Review: Let Your Agent Rewind a Video",
    "seoTitle": "claude-real-video Review: Let Your Agent Rewind Video",
    "intro": "claude-real-video (short command `crv`) is a free, MIT-licensed tool from [LeoAIdo](https://github.com/HUANGCHIHHUNGLeo/claude-real-video) that turns a video into keyframes and a timestamped transcript an AI agent can read. This review is based on the README, changelog, releases and the maker’s sales and terms pages.",
    "metaDescription": "claude-real-video gives an AI agent frames and a transcript, then lets it jump back to any moment. Free, MIT, processed on your machine.",
    "twitterDescription": "Give your AI agent video it can rewind: scene-aware frames, a local transcript and replay of any moment. Free and MIT-licensed.",
    "audience": "People who want Claude or another AI agent to work with video and want to know what stays on their computer, what installing takes and what the paid Pro edition changes.",
    "readTime": "5 min read",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "claude-real-video review",
    "targetKeywords": [
      "claude-real-video review",
      "claude real video",
      "crv video tool",
      "let claude watch a video",
      "video analysis mcp server",
      "crv pro",
      "local video to transcript for llm"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac mini"
    ],
    "leadAnswerBlock": "**claude-real-video lets your AI agent rewind a video to check a detail: after a first pass of scene-based frames and a transcript, it can pull fresh frames or the original sound from any stretch.** The maker says the video is processed on your own computer, and the tool is free under the MIT licence.",
    "quickAnswerTop": {
      "en": {
        "question": "Can my AI agent go back to a moment in a video with claude-real-video?",
        "answer": "Yes, per the [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free): the agent can request fresh frames or the original audio from any stretch. The video is processed on your machine; an MCP client may send what it returns to its model provider.",
        "bullets": [
          "Free and MIT-licensed; no API key or account needed for the tool itself.",
          "Needs Python 3.10 or newer, plus ffmpeg installed separately.",
          "A paid Pro edition adds camera, pacing and sound analysis."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Quick Answer",
        "anchor": "quick-answer"
      },
      {
        "label": "Before You Install claude-real-video",
        "anchor": "before-you-install"
      },
      {
        "label": "What Is claude-real-video?",
        "anchor": "what-is-claude-real-video"
      },
      {
        "label": "Get It",
        "anchor": "get-it"
      },
      {
        "label": "How to Set Up claude-real-video",
        "anchor": "setup"
      },
      {
        "label": "Requirements",
        "anchor": "requirements"
      },
      {
        "label": "Local Model Support",
        "anchor": "local-models"
      },
      {
        "label": "What the Sources Confirm",
        "anchor": "key-features"
      },
      {
        "label": "Usage Examples",
        "anchor": "usage-examples"
      },
      {
        "label": "Data Flow and Privacy",
        "anchor": "privacy"
      },
      {
        "label": "Who Should Use It",
        "anchor": "who-should-use"
      },
      {
        "label": "Limits and Open Points",
        "anchor": "limits"
      },
      {
        "label": "Common Mistakes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Competitors and Alternatives",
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
        "id": "tldr",
        "title": "TL;DR",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "claude-real-video is a command-line tool, agent skill and MCP server that converts a video into deduplicated keyframes and a timestamped transcript."
          },
          {
            "type": "plain-terms",
            "text": "The maker says Claude cannot take in video files directly, so this tool cuts it into pictures and text they can read and lets them go back to any moment."
          }
        ],
        "items": [
          "Current release: 2.1.3, published 31 December 2026 ([releases](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases)).",
          "Input: a local file or a video link, fetched with yt-dlp.",
          "Transcription runs through Whisper on your machine once the matching extra is installed.",
          "Works on macOS, Windows and Linux.",
          "Maker: LeoAIdo, run by a registered business in Chiayi, Taiwan."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Based on project documents only. PromptQuorum ran no video through it, so frame selection and transcript quality are not assessed."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Before You Install claude-real-video",
        "content": "**Two things surprise people: the one-line install is not the whole setup, and local processing ends where your agent’s model begins.**",
        "items": [
          "Not said up front: a plain `pip install claude-real-video` has no speech-to-text, and ffmpeg is a separate install ([README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install)).",
          "Be careful: with a video link the tool downloads the video; the maker says to download only content you have the right to, and login cookies are optional.",
          "Also: every analysis is indexed in `~/.crv/memory.db` unless you set `CRV_NO_MEMORY=1`.",
          "Security history: before version 0.10.8 other websites could send requests to the local web page `crv-web` ([changelog](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md)), so use a current release.",
          "Alternatives: see the comparison below if you want to edit or cut video instead of having it read."
        ]
      },
      "overview": {
        "id": "what-is-claude-real-video",
        "title": "What Is claude-real-video?",
        "content": [
          "**It is a preprocessing step between a video and a language model.** It picks frames where the picture changes, drops near-duplicates and lines them up with a transcript, so the model reads fewer images than with one frame per second.",
          "The code is on [GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video). It can be used as a `crv` command, as a skill for coding agents, as a Claude Code plugin, as an MCP server or through a local web page."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Get It",
        "content": [
          "**You need a terminal: install it from PyPI and add ffmpeg; there is no graphical installer.**"
        ],
        "columns": [
          "Option",
          "How to get it"
        ],
        "rows": [
          {
            "Option": "Package",
            "How to get it": "`pip install \"claude-real-video[whisper]\"` ([README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install))"
          },
          {
            "Option": "Agent skill",
            "How to get it": "`npx skills add HUANGCHIHHUNGLeo/claude-real-video`"
          },
          {
            "Option": "ffmpeg",
            "How to get it": "`brew`, `apt` or `winget`, as listed in the README"
          },
          {
            "Option": "Website",
            "How to get it": "[leoaido.com/crv-pro](https://leoaido.com/crv-pro/)"
          },
          {
            "Option": "Privacy policy",
            "How to get it": "[leoaido.com/privacy](https://leoaido.com/privacy) (covers the website)"
          },
          {
            "Option": "Source code",
            "How to get it": "[GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video)"
          }
        ],
        "note": "The free tool costs nothing. crv Pro is a one-time purchase that the maker prices at NT$890 (about US$28) by card, or US$29 through Capafy ([sales page](https://leoaido.com/crv-pro/))."
      },
      "setup": {
        "id": "setup",
        "title": "How to Set Up claude-real-video",
        "content": [
          "**The order follows the [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme).**"
        ],
        "numberedItems": [
          "Install ffmpeg with `brew`, `apt` or `winget`.",
          "Install the tool with speech-to-text: `pip install \"claude-real-video[whisper]\"`.",
          "Add the agent skill: `npx skills add HUANGCHIHHUNGLeo/claude-real-video`.",
          "Paste a video link or file path into your agent and ask about it.",
          "Optional, for MCP clients: `pip install 'claude-real-video[mcp]'`, then in Claude Code `claude mcp add crv -- crv-mcp`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requirements",
        "content": [
          "**The free tool needs a terminal, Python and ffmpeg.**"
        ],
        "columns": [
          "Item",
          "What the sources say"
        ],
        "rows": [
          {
            "Item": "Python",
            "What the sources say": "3.10 or newer"
          },
          {
            "Item": "Video tools",
            "What the sources say": "ffmpeg and ffprobe on the PATH"
          },
          {
            "Item": "Graphics card",
            "What the sources say": "Not required, per the maker"
          },
          {
            "Item": "Apple Silicon",
            "What the sources say": "Optional GPU transcription with the mlx extra"
          },
          {
            "Item": "Extra downloads",
            "What the sources say": "Whisper model on first use; about 1.6 GB for the turbo model"
          }
        ],
        "note": "The maker reports 170 frames and about 52,000 image tokens for a 3-minute 640x360 clip on a Mac mini M4 with transcription off. That is the maker’s own measurement."
      },
      "localModels": {
        "id": "local-models",
        "title": "Local Model Support",
        "items": [
          "**Runs on your machine:** frame selection and Whisper transcription.",
          "**Reading model:** your choice; the README names Claude, GPT, Gemini or a local model. A local model needs image input to see the frames."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "What the Sources Confirm",
        "content": [
          "**Each item comes from the README or changelog.**"
        ],
        "items": [
          "**Scene-aware frames** with timestamps and duplicate removal.",
          "**Transcript** from existing subtitles first, otherwise from Whisper.",
          "**Going back:** `read_video` and `listen_audio` return fresh frames or a sound clip from any stretch.",
          "**Time windows** with `--from` and `--to` to analyze part of a long video.",
          "**Search** across everything already analyzed with `crv-ask`.",
          "**Speaker labels** with an optional local diarization model."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Usage Examples",
        "items": [
          "**Ask about a talk.** Paste the link into your agent and ask what is on a given slide.",
          "**Check a brief moment.** `crv read demo.mp4 --from 1:12 --to 1:15 --fps 4 --audio -o detail` returns frames and audio for three seconds.",
          "**Label speakers.** Add `--speakers` for interviews; it needs the `speakers` extra.",
          "**Keep notes.** `--kb ~/notes` saves the result as a dated note."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Data Flow and Privacy",
        "content": [
          "**Frames, audio and transcript are produced on your computer, and the source video is not uploaded by the tool.** Downloading a video link contacts the site that hosts it.",
          "What happens next depends on the model you use. The [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free) states that an MCP client may send the returned images, audio and text to its model provider, so for confidential footage check which model your agent calls."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Who Should Use It",
        "items": [
          "**Coding-agent users** who want an agent to check a screen recording or talk.",
          "**Creators and editors** who want timestamped evidence from a clip.",
          "**People comfortable in a terminal**; others can try the local web page after installing."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Limits and Open Points",
        "items": [
          "**Frame choice** is automatic; brief details can be missed, which is why the tool offers to re-read a range.",
          "**Pro environment:** the [sales page](https://leoaido.com/crv-pro/) says Python 3.10+, while the [purchase terms](https://leoaido.com/crv-pro/terms/) name 3.10 to 3.13 as the supported environment.",
          "**Pro purchase:** the terms say the statutory withdrawal period does not apply to this digital product; a refund is given if a core function fails and cannot be fixed."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Common Mistakes",
        "items": [
          "**Installing without `[whisper]`.** There is then no speech-to-text unless the video ships its own subtitles.",
          "**Reusing an output folder.** A non-empty one is refused; pass `--overwrite` or choose a new folder.",
          "**`crv` not found on Windows.** Run `python -m claude_real_video` instead.",
          "**Unreadable small text.** Raise the frame size with `--frame-width 1600`."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competitors and Alternatives",
        "columns": [
          "App",
          "Platforms",
          "Price / license",
          "Key difference"
        ],
        "rows": [
          {
            "App": "[OpenChatCut](/power-local-llm/openchatcut-review)",
            "Platforms": "Windows, Mac, Linux",
            "Price / license": "Free open-source edition, paid Pro / AGPL-3.0 and proprietary",
            "Key difference": "Edits video on a timeline by chat or MCP"
          },
          {
            "App": "[OpenShorts](/power-local-llm/openshorts-review)",
            "Platforms": "Web, Docker",
            "Price / license": "Free self-hosted, paid hosted / MIT core",
            "Key difference": "Cuts long videos into captioned shorts"
          },
          {
            "App": "[Minutes](/power-local-llm/minutes-review)",
            "Platforms": "Mac, Windows, Linux (CLI)",
            "Price / license": "Free / MIT",
            "Key difference": "Records and transcribes meetings for agents"
          }
        ],
        "note": "These tools solve neighbouring jobs."
      },
      "faq": {
        "id": "faq",
        "title": "Frequently Asked Questions",
        "faqs": [
          {
            "q": "Can Claude watch a video on its own?",
            "a": "The maker says Claude does not accept video files directly; this tool supplies frames and a transcript instead."
          },
          {
            "q": "Can I use it with a local model?",
            "a": "The output is ordinary images and text, so a vision-capable local model should be able to read the folder. The maker names local models as an option."
          },
          {
            "q": "What does Pro add?",
            "a": "Camera and pacing labels, sound and emotion analysis, on-screen text reading, an interactive viewer and reports that use your own API key."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "claude-real-video is a small, actively updated way to let an agent look at video without uploading the file to a video service. Weigh the two catches: the setup needs a terminal and ffmpeg, and the frames can still reach your model provider. For private footage, pair it with a model you run yourself and test the output on your own material first."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme) — features, install, data flow and measurements, read 25 December 2026.",
          "[Changelog](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md) and [releases](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases) — version 2.1.3 and the security fix.",
          "[crv Pro page](https://leoaido.com/crv-pro/) — price and Pro features.",
          "[crv Pro purchase terms](https://leoaido.com/crv-pro/terms/) — supported environment, licence and refunds.",
          "[Operator information](https://leoaido.com/operator) — business behind the site."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Related Reading",
        "items": [
          "[OpenChatCut](/power-local-llm/openchatcut-review) — editing a video by talking to an agent.",
          "[OpenShorts](/power-local-llm/openshorts-review) — turning long videos into short clips.",
          "[Minutes](/power-local-llm/minutes-review) — local meeting transcription an agent can search.",
          "[Local LLM Software Directory](/directory) — the full catalogue of local AI tools."
        ]
      }
    },
    "schema": {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      "headline": "claude-real-video Review: Let Your Agent Rewind a Video",
      "description": "claude-real-video gives an AI agent frames and a transcript, then lets it jump back to any moment. Free, MIT, processed on your machine.",
      "url": "https://www.promptquorum.com/power-local-llm/claude-real-video-review",
      "inLanguage": "en",
      "datePublished": "2026-12-25",
      "dateModified": "2026-12-25",
      "author": {
        "@type": "Person",
        "@id": "https://www.promptquorum.com/author/hans-kuepper",
        "name": "Hans Kuepper",
        "alternateName": "Hans Küpper",
        "url": "https://www.promptquorum.com/author/hans-kuepper",
        "jobTitle": "Founder & Developer",
        "description": "Independent developer building privacy-first tools for the AI era. Founder of PromptQuorum.",
        "image": "https://www.promptquorum.com/images/hans-kuepper.jpg",
        "worksFor": {
          "@id": "https://www.promptquorum.com/#organization"
        },
        "homeLocation": {
          "@type": "Place",
          "name": "Baden-Württemberg, Germany"
        },
        "sameAs": [
          "https://www.linkedin.com/in/hanskuepper/",
          "https://x.com/HansKuepperAPPs",
          "https://github.com/HansHKApps",
          "https://substack.com/@promptquorum"
        ]
      },
      "publisher": {
        "@type": "Organization",
        "name": "PromptQuorum",
        "url": "https://www.promptquorum.com"
      },
      "educationalLevel": "Beginner",
      "proficiencyLevel": "Beginner",
      "audience": {
        "@type": "Audience",
        "audienceType": "People who want an AI agent to analyze videos"
      },
      "about": [
        {
          "@type": "Thing",
          "name": "claude-real-video"
        },
        {
          "@type": "Thing",
          "name": "Video analysis"
        },
        {
          "@type": "Thing",
          "name": "Model Context Protocol"
        },
        {
          "@type": "Thing",
          "name": "Local AI"
        }
      ],
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.promptquorum.com/power-local-llm/claude-real-video-review"
      }
    },
    "breadcrumbSchema": {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.promptquorum.com"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Power Local LLM",
          "item": "https://www.promptquorum.com/power-local-llm"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "claude-real-video Review",
          "item": "https://www.promptquorum.com/power-local-llm/claude-real-video-review"
        }
      ]
    }
  },
  "de": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/claude-real-video-review-hero-de.webp",
    "title": "claude-real-video Review: Ihr Agent spult Videos zurück",
    "seoTitle": "claude-real-video Review: Agenten spulen Videos zurück",
    "intro": "claude-real-video (Kurzbefehl `crv`) ist ein kostenloses Werkzeug unter MIT-Lizenz von [LeoAIdo](https://github.com/HUANGCHIHHUNGLeo/claude-real-video). Es macht aus einem Video Schlüsselbilder und ein Transkript mit Zeitstempeln, die ein KI-Agent lesen kann. Grundlage sind README, Changelog, Releases sowie Verkaufs- und Bedingungsseiten des Anbieters.",
    "metaDescription": "claude-real-video liefert einem KI-Agenten Bilder und Transkript und lässt ihn an jede Stelle zurückspringen. Kostenlos, MIT, lokal verarbeitet.",
    "twitterDescription": "Videos, die Ihr KI-Agent zurückspulen kann: szenenbasierte Bilder, lokales Transkript, jede Stelle erneut ansehen. Kostenlos unter MIT.",
    "audience": "Alle, die Claude oder einen anderen KI-Agenten mit Videos arbeiten lassen wollen und wissen möchten, was auf dem Rechner bleibt, was die Installation verlangt und was die kostenpflichtige Pro-Version ändert.",
    "readTime": "5 Min. Lesezeit",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "claude-real-video Erfahrungen",
    "targetKeywords": [
      "claude-real-video",
      "claude video ansehen",
      "crv video tool",
      "video analyse mcp server",
      "crv pro",
      "video transkript für llm lokal"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac mini"
    ],
    "leadAnswerBlock": "**Mit claude-real-video kann Ihr KI-Agent in einem Video zurückspulen, um ein Detail zu prüfen: Nach einem ersten Durchgang mit szenenbasierten Bildern und Transkript holt er neue Bilder oder den Originalton aus jedem Abschnitt.** Laut Anbieter wird das Video auf Ihrem eigenen Rechner verarbeitet, und das Werkzeug ist unter MIT-Lizenz kostenlos.",
    "quickAnswerTop": {
      "de": {
        "question": "Kann mein KI-Agent mit claude-real-video zu einer Stelle im Video zurückgehen?",
        "answer": "Ja, laut [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free): Der Agent kann neue Bilder oder den Originalton aus jedem Abschnitt anfordern. Verarbeitet wird auf Ihrem Rechner; ein MCP-Client kann die Rückgaben an seinen Modellanbieter senden.",
        "bullets": [
          "Kostenlos unter MIT-Lizenz; das Werkzeug selbst braucht weder API-Schlüssel noch Konto.",
          "Benötigt Python 3.10 oder neuer und separat installiertes ffmpeg.",
          "Eine kostenpflichtige Pro-Version ergänzt Analyse von Kamera, Schnitttempo und Ton."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Kurze Antwort",
        "anchor": "quick-answer"
      },
      {
        "label": "Bevor Sie claude-real-video installieren",
        "anchor": "before-you-install"
      },
      {
        "label": "Was ist claude-real-video?",
        "anchor": "what-is-claude-real-video"
      },
      {
        "label": "Download und Installation",
        "anchor": "get-it"
      },
      {
        "label": "claude-real-video einrichten",
        "anchor": "setup"
      },
      {
        "label": "Voraussetzungen",
        "anchor": "requirements"
      },
      {
        "label": "Unterstützung lokaler Modelle",
        "anchor": "local-models"
      },
      {
        "label": "Was die Quellen belegen",
        "anchor": "key-features"
      },
      {
        "label": "Anwendungsbeispiele",
        "anchor": "usage-examples"
      },
      {
        "label": "Datenfluss und Datenschutz",
        "anchor": "privacy"
      },
      {
        "label": "Für wen es geeignet ist",
        "anchor": "who-should-use"
      },
      {
        "label": "Grenzen und offene Punkte",
        "anchor": "limits"
      },
      {
        "label": "Häufige Fehler",
        "anchor": "common-mistakes"
      },
      {
        "label": "Wettbewerber und Alternativen",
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
        "id": "tldr",
        "title": "Zusammenfassung",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "claude-real-video ist ein Kommandozeilenwerkzeug, Agenten-Skill und MCP-Server, der ein Video in bereinigte Schlüsselbilder und ein Transkript mit Zeitstempeln umwandelt."
          },
          {
            "type": "plain-terms",
            "text": "Laut Anbieter kann Claude Videodateien nicht direkt verarbeiten. Das Werkzeug zerlegt sie in Bilder und Text und lässt den Agenten zu jeder Stelle zurückspringen."
          }
        ],
        "items": [
          "Aktuelle Version: 2.1.3, veröffentlicht am 31. Dezember 2026 ([Releases](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases)).",
          "Eingabe: lokale Datei oder Videolink, geladen mit yt-dlp.",
          "Die Transkription läuft mit Whisper auf Ihrem Rechner, sobald das passende Extra installiert ist.",
          "Läuft unter macOS, Windows und Linux.",
          "Anbieter: LeoAIdo, betrieben von einem eingetragenen Unternehmen in Chiayi, Taiwan."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Nur nach Projektunterlagen. PromptQuorum hat kein Video verarbeitet; Bildauswahl und Transkriptqualität sind nicht bewertet."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Bevor Sie claude-real-video installieren",
        "content": "**Zwei Dinge überraschen: Die Installation in einer Zeile ist nicht alles, und die lokale Verarbeitung endet dort, wo das Modell Ihres Agenten beginnt.**",
        "items": [
          "Nicht sofort ersichtlich: Ein einfaches `pip install claude-real-video` bringt keine Spracherkennung mit, und ffmpeg wird separat installiert ([README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install)).",
          "Vorsicht: Bei einem Videolink lädt das Werkzeug das Video herunter. Laut Anbieter nur Inhalte laden, an denen Sie die Rechte haben; Login-Cookies sind optional.",
          "Außerdem wird jede Analyse in `~/.crv/memory.db` indexiert, sofern Sie nicht `CRV_NO_MEMORY=1` setzen.",
          "Sicherheitshistorie: Vor Version 0.10.8 konnten fremde Webseiten Anfragen an die lokale Weboberfläche `crv-web` senden ([Changelog](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md)). Nutzen Sie eine aktuelle Version.",
          "Alternativen: Wenn Sie Videos schneiden statt auslesen wollen, siehe den Vergleich unten."
        ]
      },
      "overview": {
        "id": "what-is-claude-real-video",
        "title": "Was ist claude-real-video?",
        "content": [
          "**Es ist ein Vorverarbeitungsschritt zwischen Video und Sprachmodell.** Es wählt Bilder dort, wo sich das Bild ändert, entfernt Beinahe-Duplikate und ordnet sie dem Transkript zu. So liest das Modell weniger Bilder als bei einem Bild pro Sekunde.",
          "Der Code liegt auf [GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video). Nutzbar als Befehl `crv`, als Skill für Coding-Agenten, als Claude-Code-Plugin, als MCP-Server oder über eine lokale Webseite."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Download und Installation",
        "content": [
          "**Sie brauchen ein Terminal: Installiert wird über PyPI plus ffmpeg; ein grafisches Installationsprogramm gibt es nicht.**"
        ],
        "columns": [
          "Option",
          "So bekommen Sie es"
        ],
        "rows": [
          {
            "Option": "Paket",
            "So bekommen Sie es": "`pip install \"claude-real-video[whisper]\"` ([README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install))"
          },
          {
            "Option": "Agenten-Skill",
            "So bekommen Sie es": "`npx skills add HUANGCHIHHUNGLeo/claude-real-video`"
          },
          {
            "Option": "ffmpeg",
            "So bekommen Sie es": "`brew`, `apt` oder `winget`, wie in der README"
          },
          {
            "Option": "Website",
            "So bekommen Sie es": "[leoaido.com/crv-pro](https://leoaido.com/crv-pro/)"
          },
          {
            "Option": "Datenschutz",
            "So bekommen Sie es": "[leoaido.com/privacy](https://leoaido.com/privacy) (gilt für die Website)"
          },
          {
            "Option": "Quellcode",
            "So bekommen Sie es": "[GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video)"
          }
        ],
        "note": "Das freie Werkzeug kostet nichts. crv Pro ist ein Einmalkauf, den der Anbieter mit NT$890 (etwa US$28) per Karte oder US$29 über Capafy angibt ([Verkaufsseite](https://leoaido.com/crv-pro/)). Preise in US-Dollar; die Preise in Deutschland können abweichen."
      },
      "setup": {
        "id": "setup",
        "title": "claude-real-video einrichten",
        "content": [
          "**Die Reihenfolge folgt der [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme).**"
        ],
        "numberedItems": [
          "ffmpeg mit `brew`, `apt` oder `winget` installieren.",
          "Das Werkzeug mit Spracherkennung installieren: `pip install \"claude-real-video[whisper]\"`.",
          "Den Agenten-Skill hinzufügen: `npx skills add HUANGCHIHHUNGLeo/claude-real-video`.",
          "Videolink oder Dateipfad in den Agenten einfügen und Fragen stellen.",
          "Optional für MCP-Clients: `pip install 'claude-real-video[mcp]'`, dann in Claude Code `claude mcp add crv -- crv-mcp`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Voraussetzungen",
        "content": [
          "**Für die freie Version brauchen Sie ein Terminal, Python und ffmpeg.**"
        ],
        "columns": [
          "Punkt",
          "Laut Quellen"
        ],
        "rows": [
          {
            "Punkt": "Python",
            "Laut Quellen": "3.10 oder neuer"
          },
          {
            "Punkt": "Videowerkzeuge",
            "Laut Quellen": "ffmpeg und ffprobe im PATH"
          },
          {
            "Punkt": "Grafikkarte",
            "Laut Quellen": "Laut Anbieter nicht nötig"
          },
          {
            "Punkt": "Apple Silicon",
            "Laut Quellen": "Optionale GPU-Transkription mit dem mlx-Extra"
          },
          {
            "Punkt": "Zusätzliche Downloads",
            "Laut Quellen": "Whisper-Modell beim ersten Lauf; turbo etwa 1,6 GB"
          }
        ],
        "note": "Der Anbieter nennt 170 Bilder und rund 52.000 Bild-Tokens für einen 3-Minuten-Clip in 640x360 auf einem Mac mini M4 ohne Transkription. Das ist seine eigene Messung."
      },
      "localModels": {
        "id": "local-models",
        "title": "Unterstützung lokaler Modelle",
        "items": [
          "**Läuft auf Ihrem Rechner:** Bildauswahl und Whisper-Transkription.",
          "**Lesendes Modell:** frei wählbar; die README nennt Claude, GPT, Gemini oder ein lokales Modell. Ein lokales Modell braucht Bildeingabe, um die Frames zu sehen."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Was die Quellen belegen",
        "content": [
          "**Alle Punkte stammen aus README oder Changelog.**"
        ],
        "items": [
          "**Szenenbasierte Bilder** mit Zeitstempel und Duplikatentfernung.",
          "**Transkript** zuerst aus vorhandenen Untertiteln, sonst von Whisper.",
          "**Zurückspringen:** `read_video` und `listen_audio` liefern neue Bilder oder einen Tonausschnitt aus jedem Abschnitt.",
          "**Zeitfenster** mit `--from` und `--to` für Teile langer Videos.",
          "**Suche** über alle bereits analysierten Videos mit `crv-ask`.",
          "**Sprecherkennzeichnung** mit optionalem lokalem Diarisierungsmodell."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Anwendungsbeispiele",
        "items": [
          "**Nach einem Vortrag fragen.** Link in den Agenten einfügen und fragen, was auf einer Folie steht.",
          "**Einen kurzen Moment prüfen.** `crv read demo.mp4 --from 1:12 --to 1:15 --fps 4 --audio -o detail` liefert Bilder und Ton von drei Sekunden.",
          "**Sprecher kennzeichnen.** `--speakers` für Interviews; nötig ist das Extra `speakers`.",
          "**Notizen behalten.** `--kb ~/notes` speichert das Ergebnis als datierte Notiz."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Datenfluss und Datenschutz",
        "content": [
          "**Bilder, Ton und Transkript entstehen auf Ihrem Rechner; das Werkzeug lädt das Quellvideo nicht hoch.** Beim Laden eines Videolinks wird die hostende Seite kontaktiert.",
          "Was danach geschieht, hängt vom genutzten Modell ab. Laut [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free) kann ein MCP-Client die Bilder, Töne und Texte an seinen Modellanbieter senden. Prüfen Sie bei vertraulichem Material, welches Modell Ihr Agent aufruft."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Für wen es geeignet ist",
        "items": [
          "**Nutzer von Coding-Agenten**, die Bildschirmaufnahmen oder Vorträge prüfen lassen wollen.",
          "**Kreative und Cutter**, die Belege mit Zeitstempel aus einem Clip brauchen.",
          "**Terminal-erfahrene Nutzer**; andere können nach der Installation die lokale Weboberfläche probieren."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Grenzen und offene Punkte",
        "items": [
          "**Bildauswahl** erfolgt automatisch; kurze Details können fehlen, deshalb lässt sich ein Abschnitt neu auslesen.",
          "**Pro-Umgebung:** Die [Verkaufsseite](https://leoaido.com/crv-pro/) nennt Python 3.10+, die [Kaufbedingungen](https://leoaido.com/crv-pro/terms/) nennen 3.10 bis 3.13 als unterstützte Umgebung.",
          "**Pro-Kauf:** Laut Bedingungen gilt für dieses digitale Produkt kein gesetzliches Widerrufsrecht; Erstattung gibt es, wenn eine Kernfunktion versagt und nicht behoben werden kann."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Häufige Fehler",
        "items": [
          "**Installation ohne `[whisper]`.** Dann gibt es keine Spracherkennung, außer das Video bringt eigene Untertitel mit.",
          "**Ausgabeordner wiederverwenden.** Ein nicht leerer wird abgelehnt; `--overwrite` setzen oder neuen Ordner wählen.",
          "**`crv` unter Windows nicht gefunden.** Stattdessen `python -m claude_real_video` ausführen.",
          "**Kleine Schrift unlesbar.** Bildbreite mit `--frame-width 1600` erhöhen."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Wettbewerber und Alternativen",
        "columns": [
          "App",
          "Plattformen",
          "Preis / Lizenz",
          "Wichtigster Unterschied"
        ],
        "rows": [
          {
            "App": "[OpenChatCut](/de/power-local-llm/openchatcut-review)",
            "Plattformen": "Windows, Mac, Linux",
            "Preis / Lizenz": "Freie Open-Source-Ausgabe, Pro kostenpflichtig / AGPL-3.0 und proprietär",
            "Wichtigster Unterschied": "Schneidet Videos auf einer Timeline per Chat oder MCP"
          },
          {
            "App": "[OpenShorts](/de/power-local-llm/openshorts-review)",
            "Plattformen": "Web, Docker",
            "Preis / Lizenz": "Selbst gehostet gratis, gehostet kostenpflichtig / MIT-Kern",
            "Wichtigster Unterschied": "Macht aus langen Videos untertitelte Shorts"
          },
          {
            "App": "[Minutes](/de/power-local-llm/minutes-review)",
            "Plattformen": "Mac, Windows, Linux (CLI)",
            "Preis / Lizenz": "Kostenlos / MIT",
            "Wichtigster Unterschied": "Nimmt Meetings auf und transkribiert sie für Agenten"
          }
        ],
        "note": "Die Werkzeuge lösen benachbarte Aufgaben."
      },
      "faq": {
        "id": "faq",
        "title": "Häufige Fragen",
        "faqs": [
          {
            "q": "Kann Claude Videos selbst ansehen?",
            "a": "Laut Anbieter nimmt Claude keine Videodateien direkt an; das Werkzeug liefert stattdessen Bilder und Transkript."
          },
          {
            "q": "Geht es mit einem lokalen Modell?",
            "a": "Die Ausgabe sind normale Bilder und Text, ein bildfähiges lokales Modell sollte den Ordner also lesen können. Der Anbieter nennt lokale Modelle als Option."
          },
          {
            "q": "Was ergänzt Pro?",
            "a": "Kamera- und Tempo-Labels, Analyse von Ton und Emotion, Erkennen von Text im Bild, einen interaktiven Viewer und Berichte mit eigenem API-Schlüssel."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Fazit",
        "content": "claude-real-video ist ein schlanker, aktiv gepflegter Weg, einen Agenten auf Videos schauen zu lassen, ohne die Datei an einen Videodienst zu schicken. Zwei Haken: Die Einrichtung verlangt Terminal und ffmpeg, und die Bilder können dennoch beim Modellanbieter ankommen. Für privates Material kombinieren Sie es mit einem selbst betriebenen Modell und prüfen die Ergebnisse zuerst an eigenen Dateien."
      },
      "sources": {
        "id": "sources",
        "title": "Quellen",
        "items": [
          "[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme) — Funktionen, Installation, Datenfluss und Messwerte, gelesen am 25. Dezember 2026.",
          "[Changelog](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md) und [Releases](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases) — Version 2.1.3 und Sicherheitskorrektur.",
          "[Seite zu crv Pro](https://leoaido.com/crv-pro/) — Preis und Pro-Funktionen.",
          "[Kaufbedingungen zu crv Pro](https://leoaido.com/crv-pro/terms/) — unterstützte Umgebung, Lizenz und Erstattung.",
          "[Betreiberangaben](https://leoaido.com/operator) — Unternehmen hinter der Seite."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Weiterlesen",
        "items": [
          "[OpenChatCut](/de/power-local-llm/openchatcut-review) — Videos per Gespräch mit einem Agenten schneiden.",
          "[OpenShorts](/de/power-local-llm/openshorts-review) — lange Videos in kurze Clips verwandeln.",
          "[Minutes](/de/power-local-llm/minutes-review) — lokale Meeting-Transkripte, die ein Agent durchsuchen kann.",
          "[Verzeichnis lokaler LLM-Software](/de/directory) — der Katalog der Werkzeuge für lokale KI."
        ]
      }
    }
  },
  "es": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/claude-real-video-review-hero-es.webp",
    "title": "Reseña de claude-real-video: tu agente rebobina videos",
    "seoTitle": "Reseña claude-real-video: tu agente rebobina videos",
    "intro": "claude-real-video (comando corto `crv`) es una herramienta gratuita con licencia MIT de [LeoAIdo](https://github.com/HUANGCHIHHUNGLeo/claude-real-video) que convierte un video en fotogramas clave y una transcripción con marcas de tiempo que un agente de IA puede leer. Nos basamos en el README, el registro de cambios, las versiones y las páginas de venta y condiciones del autor.",
    "metaDescription": "claude-real-video da a un agente de IA fotogramas y transcripción y le deja volver a cualquier momento. Gratis, MIT, procesado en tu equipo.",
    "twitterDescription": "Video que tu agente de IA puede rebobinar: fotogramas por escenas, transcripción local y vuelta a cualquier tramo. Gratis con licencia MIT.",
    "audience": "Para quien quiera que Claude u otro agente de IA trabaje con video y necesite saber qué se queda en su equipo, qué exige la instalación y qué cambia la edición Pro de pago.",
    "readTime": "5 min de lectura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "claude-real-video reseña",
    "targetKeywords": [
      "claude-real-video",
      "que claude vea un video",
      "crv herramienta video",
      "servidor mcp análisis de video",
      "crv pro",
      "transcripción de video local para llm"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac mini"
    ],
    "leadAnswerBlock": "**claude-real-video permite que tu agente de IA rebobine un video para revisar un detalle: tras una primera pasada con fotogramas por escenas y transcripción, puede extraer fotogramas nuevos o el audio original de cualquier tramo.** Según el autor, el video se procesa en tu propio equipo, y la herramienta es gratuita con licencia MIT.",
    "quickAnswerTop": {
      "es": {
        "question": "¿Puede mi agente de IA volver a un momento de un video con claude-real-video?",
        "answer": "Sí, según el [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free): el agente puede pedir fotogramas nuevos o el audio original de cualquier tramo. El video se procesa en tu equipo; un cliente MCP puede enviar lo devuelto a su proveedor de modelos.",
        "bullets": [
          "Gratis y con licencia MIT; la herramienta no pide clave de API ni cuenta.",
          "Requiere Python 3.10 o superior y ffmpeg instalado aparte.",
          "Una edición Pro de pago añade análisis de cámara, ritmo y sonido."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Respuesta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar claude-real-video",
        "anchor": "before-you-install"
      },
      {
        "label": "¿Qué es claude-real-video?",
        "anchor": "what-is-claude-real-video"
      },
      {
        "label": "Cómo conseguirlo",
        "anchor": "get-it"
      },
      {
        "label": "Cómo configurar claude-real-video",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Compatibilidad con modelos locales",
        "anchor": "local-models"
      },
      {
        "label": "Lo que confirman las fuentes",
        "anchor": "key-features"
      },
      {
        "label": "Ejemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Flujo de datos y privacidad",
        "anchor": "privacy"
      },
      {
        "label": "Para quién es",
        "anchor": "who-should-use"
      },
      {
        "label": "Límites y puntos abiertos",
        "anchor": "limits"
      },
      {
        "label": "Errores comunes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Competidores y alternativas",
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
        "id": "tldr",
        "title": "Puntos clave",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "claude-real-video es una herramienta de línea de comandos, skill para agentes y servidor MCP que convierte un video en fotogramas sin duplicados y una transcripción con marcas de tiempo."
          },
          {
            "type": "plain-terms",
            "text": "Según el autor, Claude no puede recibir archivos de video directamente; esta herramienta lo divide en imágenes y texto y les permite volver a cualquier momento."
          }
        ],
        "items": [
          "Versión actual: 2.1.3, publicada el 31 de diciembre de 2026 ([versiones](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases)).",
          "Entrada: un archivo local o un enlace, descargado con yt-dlp.",
          "La transcripción usa Whisper en tu equipo cuando instalas el extra correspondiente.",
          "Funciona en macOS, Windows y Linux.",
          "Autor: LeoAIdo, gestionado por una empresa registrada en Chiayi, Taiwán."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Basado solo en documentos del proyecto. PromptQuorum no procesó ningún video, así que no valora la selección de fotogramas ni la transcripción."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar claude-real-video",
        "content": "**Dos cosas sorprenden: la instalación de una línea no es todo, y el procesamiento local termina donde empieza el modelo de tu agente.**",
        "items": [
          "No se ve a primera vista: un simple `pip install claude-real-video` no incluye voz a texto, y ffmpeg se instala aparte ([README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install)).",
          "Cuidado: con un enlace, la herramienta descarga el video; el autor pide descargar solo contenido sobre el que tengas derechos, y las cookies de inicio de sesión son opcionales.",
          "Además, cada análisis se indexa en `~/.crv/memory.db` salvo que definas `CRV_NO_MEMORY=1`.",
          "Historial de seguridad: antes de la versión 0.10.8, otras webs podían enviar solicitudes a la página local `crv-web` ([cambios](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md)); usa una versión actual.",
          "Alternativas: si quieres editar o recortar video en lugar de leerlo, mira la comparación."
        ]
      },
      "overview": {
        "id": "what-is-claude-real-video",
        "title": "¿Qué es claude-real-video?",
        "content": [
          "**Es un paso previo entre el video y el modelo de lenguaje.** Elige fotogramas cuando cambia la imagen, descarta casi duplicados y los alinea con la transcripción, de modo que el modelo lee menos imágenes que con un fotograma por segundo.",
          "El código está en [GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video). Se usa como comando `crv`, skill para agentes de programación, plugin de Claude Code, servidor MCP o desde una página web local."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Cómo conseguirlo",
        "content": [
          "**Necesitas una terminal: se instala desde PyPI más ffmpeg; no hay instalador gráfico.**"
        ],
        "columns": [
          "Opción",
          "Cómo obtenerlo"
        ],
        "rows": [
          {
            "Opción": "Paquete",
            "Cómo obtenerlo": "`pip install \"claude-real-video[whisper]\"` ([README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install))"
          },
          {
            "Opción": "Skill para agentes",
            "Cómo obtenerlo": "`npx skills add HUANGCHIHHUNGLeo/claude-real-video`"
          },
          {
            "Opción": "ffmpeg",
            "Cómo obtenerlo": "`brew`, `apt` o `winget`, según el README"
          },
          {
            "Opción": "Sitio web",
            "Cómo obtenerlo": "[leoaido.com/crv-pro](https://leoaido.com/crv-pro/)"
          },
          {
            "Opción": "Privacidad",
            "Cómo obtenerlo": "[leoaido.com/privacy](https://leoaido.com/privacy) (cubre el sitio web)"
          },
          {
            "Opción": "Código fuente",
            "Cómo obtenerlo": "[GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video)"
          }
        ],
        "note": "La herramienta libre no cuesta nada. crv Pro es un pago único que el autor fija en NT$890 (unos US$28) con tarjeta, o US$29 en Capafy ([página de venta](https://leoaido.com/crv-pro/)). Los precios en tu país pueden variar según impuestos locales."
      },
      "setup": {
        "id": "setup",
        "title": "Cómo configurar claude-real-video",
        "content": [
          "**El orden sigue el [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme).**"
        ],
        "numberedItems": [
          "Instala ffmpeg con `brew`, `apt` o `winget`.",
          "Instala la herramienta con reconocimiento de voz: `pip install \"claude-real-video[whisper]\"`.",
          "Añade la skill para agentes: `npx skills add HUANGCHIHHUNGLeo/claude-real-video`.",
          "Pega un enlace o una ruta de archivo en tu agente y pregunta.",
          "Opcional, para clientes MCP: `pip install 'claude-real-video[mcp]'` y, en Claude Code, `claude mcp add crv -- crv-mcp`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**La versión libre necesita terminal, Python y ffmpeg.**"
        ],
        "columns": [
          "Elemento",
          "Qué dicen las fuentes"
        ],
        "rows": [
          {
            "Elemento": "Python",
            "Qué dicen las fuentes": "3.10 o superior"
          },
          {
            "Elemento": "Herramientas de video",
            "Qué dicen las fuentes": "ffmpeg y ffprobe en el PATH"
          },
          {
            "Elemento": "Tarjeta gráfica",
            "Qué dicen las fuentes": "No hace falta, según el autor"
          },
          {
            "Elemento": "Apple Silicon",
            "Qué dicen las fuentes": "Transcripción en GPU opcional con el extra mlx"
          },
          {
            "Elemento": "Descargas extra",
            "Qué dicen las fuentes": "Modelo Whisper al primer uso; turbo unos 1.6 GB"
          }
        ],
        "note": "El autor informa de 170 fotogramas y unos 52.000 tokens de imagen en un clip de 3 minutos a 640x360 en un Mac mini M4 sin transcripción. Es su propia medición."
      },
      "localModels": {
        "id": "local-models",
        "title": "Compatibilidad con modelos locales",
        "items": [
          "**En tu equipo:** selección de fotogramas y transcripción con Whisper.",
          "**Modelo lector:** el que elijas; el README menciona Claude, GPT, Gemini o un modelo local. Un modelo local necesita admitir imágenes para ver los fotogramas."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Lo que confirman las fuentes",
        "content": [
          "**Todo lo siguiente sale del README o del registro de cambios.**"
        ],
        "items": [
          "**Fotogramas por escenas** con marcas de tiempo y sin duplicados.",
          "**Transcripción** primero desde subtítulos existentes; si no, con Whisper.",
          "**Volver atrás:** `read_video` y `listen_audio` devuelven fotogramas o audio de cualquier tramo.",
          "**Ventanas de tiempo** con `--from` y `--to` para analizar parte de un video largo.",
          "**Búsqueda** en todo lo analizado con `crv-ask`.",
          "**Etiquetas de hablante** con un modelo local opcional."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Ejemplos de uso",
        "items": [
          "**Preguntar por una charla.** Pega el enlace y pregunta qué muestra una diapositiva.",
          "**Revisar un instante.** `crv read demo.mp4 --from 1:12 --to 1:15 --fps 4 --audio -o detail` devuelve fotogramas y audio de tres segundos.",
          "**Identificar hablantes.** Añade `--speakers` en entrevistas; requiere el extra `speakers`.",
          "**Guardar notas.** `--kb ~/notes` guarda el resultado como nota fechada."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flujo de datos y privacidad",
        "content": [
          "**Los fotogramas, el audio y la transcripción se generan en tu equipo; la herramienta no sube el video original.** Descargar un enlace sí contacta con el sitio que lo aloja.",
          "Lo que pasa después depende del modelo que uses. El [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free) indica que un cliente MCP puede enviar imágenes, audio y texto a su proveedor; con material confidencial, comprueba qué modelo usa tu agente."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quién es",
        "items": [
          "**Usuarios de agentes de programación** que quieran revisar grabaciones de pantalla o charlas.",
          "**Creadores y editores** que necesiten pruebas con marca de tiempo de un clip.",
          "**Personas cómodas con la terminal**; las demás pueden probar la página local tras instalarlo."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Límites y puntos abiertos",
        "items": [
          "**La selección de fotogramas** es automática; se pueden escapar detalles breves, por eso permite releer un tramo.",
          "**Entorno Pro:** la [página de venta](https://leoaido.com/crv-pro/) dice Python 3.10+, pero las [condiciones de compra](https://leoaido.com/crv-pro/terms/) citan 3.10 a 3.13 como entorno admitido.",
          "**Compra Pro:** según las condiciones, no hay plazo legal de desistimiento para este producto digital; se reembolsa si una función principal falla y no puede arreglarse."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Errores comunes",
        "items": [
          "**Instalar sin `[whisper]`.** No habrá reconocimiento de voz salvo que el video traiga subtítulos.",
          "**Reutilizar la carpeta de salida.** Una carpeta con contenido se rechaza; usa `--overwrite` u otra carpeta.",
          "**`crv` no aparece en Windows.** Ejecuta `python -m claude_real_video`.",
          "**Texto pequeño ilegible.** Aumenta el tamaño con `--frame-width 1600`."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Competidores y alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Precio / licencia",
          "Diferencia principal"
        ],
        "rows": [
          {
            "App": "[OpenChatCut](/es/power-local-llm/openchatcut-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Precio / licencia": "Edición libre gratis, Pro de pago / AGPL-3.0 y propietaria",
            "Diferencia principal": "Edita video en una línea de tiempo por chat o MCP"
          },
          {
            "App": "[OpenShorts](/es/power-local-llm/openshorts-review)",
            "Plataformas": "Web, Docker",
            "Precio / licencia": "Autoalojado gratis, alojado de pago / núcleo MIT",
            "Diferencia principal": "Recorta videos largos en shorts subtitulados"
          },
          {
            "App": "[Minutes](/es/power-local-llm/minutes-review)",
            "Plataformas": "Mac, Windows, Linux (CLI)",
            "Precio / licencia": "Gratis / MIT",
            "Diferencia principal": "Graba y transcribe reuniones para agentes"
          }
        ],
        "note": "Resuelven tareas vecinas."
      },
      "faq": {
        "id": "faq",
        "title": "Preguntas frecuentes",
        "faqs": [
          {
            "q": "¿Puede Claude ver un video por sí mismo?",
            "a": "Según el autor, Claude no acepta archivos de video directamente; la herramienta le da fotogramas y transcripción."
          },
          {
            "q": "¿Sirve con un modelo local?",
            "a": "La salida son imágenes y texto corrientes, así que un modelo local con visión debería poder leer la carpeta. El autor menciona los modelos locales como opción."
          },
          {
            "q": "¿Qué añade Pro?",
            "a": "Etiquetas de cámara y ritmo, análisis de sonido y emoción, lectura de texto en pantalla, un visor interactivo e informes con tu propia clave de API."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredicto",
        "content": "claude-real-video es una forma ligera y mantenida de que un agente mire videos sin subir el archivo a un servicio de video. Hay dos pegas: la instalación pide terminal y ffmpeg, y los fotogramas pueden llegar a tu proveedor de modelos. Con material privado, combínalo con un modelo que ejecutes tú y comprueba antes el resultado con tus archivos."
      },
      "sources": {
        "id": "sources",
        "title": "Fuentes",
        "items": [
          "[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme) — funciones, instalación, flujo de datos y mediciones, leído el 25 de diciembre de 2026.",
          "[Cambios](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md) y [versiones](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases) — versión 2.1.3 y corrección de seguridad.",
          "[Página de crv Pro](https://leoaido.com/crv-pro/) — precio y funciones Pro.",
          "[Condiciones de compra de crv Pro](https://leoaido.com/crv-pro/terms/) — entorno admitido, licencia y reembolsos.",
          "[Datos del operador](https://leoaido.com/operator) — empresa detrás del sitio."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Lecturas relacionadas",
        "items": [
          "[OpenChatCut](/es/power-local-llm/openchatcut-review) — editar un video conversando con un agente.",
          "[OpenShorts](/es/power-local-llm/openshorts-review) — convertir videos largos en clips cortos.",
          "[Minutes](/es/power-local-llm/minutes-review) — transcripciones locales de reuniones que un agente puede buscar.",
          "[Directorio de software para LLM locales](/es/directory) — el catálogo de herramientas de IA local."
        ]
      }
    }
  },
  "fr": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/claude-real-video-review-hero-fr.webp",
    "title": "Avis claude-real-video : votre agent rembobine la vidéo",
    "seoTitle": "Avis claude-real-video : l’agent rembobine la vidéo",
    "intro": "claude-real-video (commande courte `crv`) est un outil gratuit sous licence MIT de [LeoAIdo](https://github.com/HUANGCHIHHUNGLeo/claude-real-video) qui transforme une vidéo en images clés et en transcription horodatée lisibles par un agent IA. Cet avis s’appuie sur le README, le journal des modifications, les versions et les pages de vente et de conditions de l’auteur.",
    "metaDescription": "claude-real-video donne à un agent IA des images et une transcription, puis le laisse revenir à tout moment. Gratuit, MIT, traité en local.",
    "twitterDescription": "Une vidéo que votre agent IA peut rembobiner : images par scène, transcription locale, retour à tout passage. Gratuit sous licence MIT.",
    "audience": "Pour ceux qui veulent que Claude ou un autre agent IA travaille sur des vidéos et veulent savoir ce qui reste sur leur machine, ce que demande l’installation et ce que change la version Pro payante.",
    "readTime": "5 min de lecture",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "claude-real-video avis",
    "targetKeywords": [
      "claude-real-video",
      "faire regarder une vidéo à claude",
      "outil crv vidéo",
      "serveur mcp analyse vidéo",
      "crv pro",
      "transcription vidéo locale pour llm"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac mini"
    ],
    "leadAnswerBlock": "**claude-real-video permet à votre agent IA de rembobiner une vidéo pour vérifier un détail : après un premier passage avec images par scène et transcription, il peut extraire de nouvelles images ou le son d’origine de n’importe quel passage.** L’auteur indique que la vidéo est traitée sur votre ordinateur, et l’outil est gratuit sous licence MIT.",
    "quickAnswerTop": {
      "fr": {
        "question": "Mon agent IA peut-il revenir à un moment d’une vidéo avec claude-real-video ?",
        "answer": "Oui, selon le [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free) : l’agent peut demander de nouvelles images ou le son d’origine de tout passage. Le traitement se fait sur votre machine ; un client MCP peut envoyer les résultats à son fournisseur de modèle.",
        "bullets": [
          "Gratuit, licence MIT ; l’outil lui-même ne demande ni clé d’API ni compte.",
          "Nécessite Python 3.10 ou plus récent et ffmpeg installé à part.",
          "Une version Pro payante ajoute l’analyse de caméra, de rythme et du son."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Réponse rapide",
        "anchor": "quick-answer"
      },
      {
        "label": "Avant d’installer claude-real-video",
        "anchor": "before-you-install"
      },
      {
        "label": "Qu’est-ce que claude-real-video ?",
        "anchor": "what-is-claude-real-video"
      },
      {
        "label": "Obtenir l’outil",
        "anchor": "get-it"
      },
      {
        "label": "Installer claude-real-video",
        "anchor": "setup"
      },
      {
        "label": "Configuration requise",
        "anchor": "requirements"
      },
      {
        "label": "Prise en charge des modèles locaux",
        "anchor": "local-models"
      },
      {
        "label": "Ce que confirment les sources",
        "anchor": "key-features"
      },
      {
        "label": "Exemples d’utilisation",
        "anchor": "usage-examples"
      },
      {
        "label": "Flux de données et confidentialité",
        "anchor": "privacy"
      },
      {
        "label": "À qui il convient",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites et points ouverts",
        "anchor": "limits"
      },
      {
        "label": "Erreurs fréquentes",
        "anchor": "common-mistakes"
      },
      {
        "label": "Concurrents et alternatives",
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
        "id": "tldr",
        "title": "Points clés",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "claude-real-video est un outil en ligne de commande, une compétence d’agent et un serveur MCP qui convertit une vidéo en images clés dédoublonnées et en transcription horodatée."
          },
          {
            "type": "plain-terms",
            "text": "Selon l’auteur, Claude ne peut pas recevoir directement des fichiers vidéo ; l’outil la découpe en images et en texte et leur permet de revenir à n’importe quel moment."
          }
        ],
        "items": [
          "Version actuelle : 2.1.3, publiée le 31 décembre 2026 ([versions](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases)).",
          "Entrée : un fichier local ou un lien, téléchargé avec yt-dlp.",
          "La transcription passe par Whisper sur votre machine une fois l’extra installé.",
          "Fonctionne sous macOS, Windows et Linux.",
          "Éditeur : LeoAIdo, exploité par une entreprise immatriculée à Chiayi, Taïwan."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "D’après les seuls documents du projet. PromptQuorum n’a traité aucune vidéo : le choix des images et la transcription ne sont pas évalués."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Avant d’installer claude-real-video",
        "content": "**Deux surprises : l’installation en une ligne n’est pas tout, et le traitement local s’arrête là où commence le modèle de votre agent.**",
        "items": [
          "Peu visible : un simple `pip install claude-real-video` n’inclut pas la reconnaissance vocale, et ffmpeg s’installe à part ([README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install)).",
          "Prudence : avec un lien, l’outil télécharge la vidéo ; l’auteur demande de ne télécharger que des contenus dont vous avez les droits, les cookies de connexion étant facultatifs.",
          "De plus, chaque analyse est indexée dans `~/.crv/memory.db` sauf si vous définissez `CRV_NO_MEMORY=1`.",
          "Historique de sécurité : avant la version 0.10.8, d’autres sites pouvaient envoyer des requêtes à la page locale `crv-web` ([modifications](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md)) ; utilisez une version récente.",
          "Alternatives : pour monter ou découper une vidéo plutôt que la faire lire, voyez la comparaison."
        ]
      },
      "overview": {
        "id": "what-is-claude-real-video",
        "title": "Qu’est-ce que claude-real-video ?",
        "content": [
          "**C’est une étape de préparation entre la vidéo et le modèle de langage.** Il retient des images quand l’image change, élimine les quasi-doublons et les aligne sur la transcription, si bien que le modèle en lit moins qu’avec une image par seconde.",
          "Le code est sur [GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video). Il s’utilise comme commande `crv`, compétence pour agents de code, plugin Claude Code, serveur MCP ou via une page web locale."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Obtenir l’outil",
        "content": [
          "**Un terminal est nécessaire : installation depuis PyPI plus ffmpeg ; il n’y a pas d’installateur graphique.**"
        ],
        "columns": [
          "Option",
          "Comment l’obtenir"
        ],
        "rows": [
          {
            "Option": "Paquet",
            "Comment l’obtenir": "`pip install \"claude-real-video[whisper]\"` ([README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install))"
          },
          {
            "Option": "Compétence agent",
            "Comment l’obtenir": "`npx skills add HUANGCHIHHUNGLeo/claude-real-video`"
          },
          {
            "Option": "ffmpeg",
            "Comment l’obtenir": "`brew`, `apt` ou `winget`, selon le README"
          },
          {
            "Option": "Site web",
            "Comment l’obtenir": "[leoaido.com/crv-pro](https://leoaido.com/crv-pro/)"
          },
          {
            "Option": "Confidentialité",
            "Comment l’obtenir": "[leoaido.com/privacy](https://leoaido.com/privacy) (concerne le site)"
          },
          {
            "Option": "Code source",
            "Comment l’obtenir": "[GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video)"
          }
        ],
        "note": "L’outil libre est gratuit. crv Pro est un achat unique que l’auteur affiche à NT$890 (environ US$28) par carte, ou US$29 via Capafy ([page de vente](https://leoaido.com/crv-pro/)). Prix en dollars US ; les prix en France peuvent varier."
      },
      "setup": {
        "id": "setup",
        "title": "Installer claude-real-video",
        "content": [
          "**L’ordre suit le [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme).**"
        ],
        "numberedItems": [
          "Installez ffmpeg avec `brew`, `apt` ou `winget`.",
          "Installez l’outil avec la reconnaissance vocale : `pip install \"claude-real-video[whisper]\"`.",
          "Ajoutez la compétence d’agent : `npx skills add HUANGCHIHHUNGLeo/claude-real-video`.",
          "Collez un lien ou un chemin de fichier dans votre agent et posez vos questions.",
          "Facultatif, pour les clients MCP : `pip install 'claude-real-video[mcp]'`, puis dans Claude Code `claude mcp add crv -- crv-mcp`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Configuration requise",
        "content": [
          "**La version libre demande un terminal, Python et ffmpeg.**"
        ],
        "columns": [
          "Élément",
          "Ce que disent les sources"
        ],
        "rows": [
          {
            "Élément": "Python",
            "Ce que disent les sources": "3.10 ou plus récent"
          },
          {
            "Élément": "Outils vidéo",
            "Ce que disent les sources": "ffmpeg et ffprobe dans le PATH"
          },
          {
            "Élément": "Carte graphique",
            "Ce que disent les sources": "Non requise, selon l’auteur"
          },
          {
            "Élément": "Apple Silicon",
            "Ce que disent les sources": "Transcription sur GPU en option avec l’extra mlx"
          },
          {
            "Élément": "Téléchargements",
            "Ce que disent les sources": "Modèle Whisper au premier usage ; turbo environ 1.6 GB"
          }
        ],
        "note": "L’auteur annonce 170 images et environ 52 000 jetons d’image pour un clip de 3 minutes en 640x360 sur un Mac mini M4 sans transcription. C’est sa propre mesure."
      },
      "localModels": {
        "id": "local-models",
        "title": "Prise en charge des modèles locaux",
        "items": [
          "**Sur votre machine :** sélection des images et transcription Whisper.",
          "**Modèle lecteur :** au choix ; le README cite Claude, GPT, Gemini ou un modèle local. Un modèle local doit accepter les images pour voir les trames."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "Ce que confirment les sources",
        "content": [
          "**Chaque point vient du README ou du journal des modifications.**"
        ],
        "items": [
          "**Images par scène** horodatées et dédoublonnées.",
          "**Transcription** depuis les sous-titres existants, sinon avec Whisper.",
          "**Retour en arrière :** `read_video` et `listen_audio` renvoient des images ou un extrait audio d’un passage.",
          "**Fenêtres temporelles** avec `--from` et `--to` pour une partie d’une longue vidéo.",
          "**Recherche** dans tout ce qui a été analysé avec `crv-ask`.",
          "**Étiquettes de locuteurs** avec un modèle local facultatif."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemples d’utilisation",
        "items": [
          "**Interroger une conférence.** Collez le lien et demandez ce que montre une diapositive.",
          "**Vérifier un court instant.** `crv read demo.mp4 --from 1:12 --to 1:15 --fps 4 --audio -o detail` renvoie images et son de trois secondes.",
          "**Identifier les intervenants.** Ajoutez `--speakers` aux entretiens ; l’extra `speakers` est requis.",
          "**Garder des notes.** `--kb ~/notes` enregistre le résultat dans une note datée."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Flux de données et confidentialité",
        "content": [
          "**Les images, l’audio et la transcription sont produits sur votre ordinateur ; l’outil ne téléverse pas la vidéo source.** Télécharger un lien contacte en revanche le site hébergeur.",
          "La suite dépend du modèle utilisé. Selon le [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free), un client MCP peut envoyer images, audio et texte à son fournisseur ; pour des images confidentielles, vérifiez quel modèle votre agent appelle."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "À qui il convient",
        "items": [
          "**Utilisateurs d’agents de code** qui veulent faire vérifier des captures d’écran vidéo ou des conférences.",
          "**Créateurs et monteurs** qui cherchent des éléments horodatés dans un clip.",
          "**Personnes à l’aise au terminal** ; les autres peuvent essayer la page locale après installation."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Limites et points ouverts",
        "items": [
          "**Le choix des images** est automatique ; un détail bref peut échapper, d’où la relecture d’un passage.",
          "**Environnement Pro :** la [page de vente](https://leoaido.com/crv-pro/) indique Python 3.10+, les [conditions d’achat](https://leoaido.com/crv-pro/terms/) citent 3.10 à 3.13 comme environnement pris en charge.",
          "**Achat Pro :** selon les conditions, le droit de rétractation légal ne s’applique pas à ce produit numérique ; remboursement si une fonction essentielle échoue sans solution."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erreurs fréquentes",
        "items": [
          "**Installer sans `[whisper]`.** Aucune reconnaissance vocale, sauf si la vidéo a ses propres sous-titres.",
          "**Réutiliser un dossier de sortie.** Un dossier non vide est refusé ; ajoutez `--overwrite` ou changez de dossier.",
          "**`crv` introuvable sous Windows.** Lancez `python -m claude_real_video`.",
          "**Petit texte illisible.** Augmentez la taille avec `--frame-width 1600`."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concurrents et alternatives",
        "columns": [
          "Application",
          "Plateformes",
          "Prix / licence",
          "Différence principale"
        ],
        "rows": [
          {
            "Application": "[OpenChatCut](/fr/power-local-llm/openchatcut-review)",
            "Plateformes": "Windows, Mac, Linux",
            "Prix / licence": "Édition libre gratuite, Pro payante / AGPL-3.0 et propriétaire",
            "Différence principale": "Monte la vidéo sur une timeline par chat ou MCP"
          },
          {
            "Application": "[OpenShorts](/fr/power-local-llm/openshorts-review)",
            "Plateformes": "Web, Docker",
            "Prix / licence": "Auto-hébergé gratuit, hébergé payant / cœur MIT",
            "Différence principale": "Découpe de longues vidéos en shorts sous-titrés"
          },
          {
            "Application": "[Minutes](/fr/power-local-llm/minutes-review)",
            "Plateformes": "Mac, Windows, Linux (CLI)",
            "Prix / licence": "Gratuit / MIT",
            "Différence principale": "Enregistre et transcrit des réunions pour les agents"
          }
        ],
        "note": "Ces outils couvrent des besoins voisins."
      },
      "faq": {
        "id": "faq",
        "title": "Questions fréquentes",
        "faqs": [
          {
            "q": "Claude peut-il regarder une vidéo seul ?",
            "a": "Selon l’auteur, Claude n’accepte pas les fichiers vidéo directement ; l’outil lui fournit images et transcription."
          },
          {
            "q": "Fonctionne-t-il avec un modèle local ?",
            "a": "La sortie se compose d’images et de texte ordinaires ; un modèle local avec vision devrait pouvoir lire le dossier. L’auteur cite les modèles locaux comme option."
          },
          {
            "q": "Qu’ajoute Pro ?",
            "a": "Étiquettes de caméra et de rythme, analyse du son et des émotions, lecture du texte à l’écran, visionneuse interactive et rapports avec votre propre clé d’API."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Verdict",
        "content": "claude-real-video est un moyen léger et entretenu de laisser un agent regarder des vidéos sans envoyer le fichier à un service vidéo. Deux réserves : l’installation exige un terminal et ffmpeg, et les images peuvent quand même atteindre votre fournisseur de modèles. Pour des contenus privés, associez-le à un modèle que vous faites tourner vous-même et vérifiez d’abord le résultat sur vos fichiers."
      },
      "sources": {
        "id": "sources",
        "title": "Sources",
        "items": [
          "[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme) — fonctions, installation, flux de données et mesures, lu le 25 décembre 2026.",
          "[Modifications](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md) et [versions](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases) — version 2.1.3 et correctif de sécurité.",
          "[Page crv Pro](https://leoaido.com/crv-pro/) — prix et fonctions Pro.",
          "[Conditions d’achat crv Pro](https://leoaido.com/crv-pro/terms/) — environnement, licence et remboursements.",
          "[Informations sur l’exploitant](https://leoaido.com/operator) — entreprise derrière le site."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "À lire aussi",
        "items": [
          "[OpenChatCut](/fr/power-local-llm/openchatcut-review) — monter une vidéo en discutant avec un agent.",
          "[OpenShorts](/fr/power-local-llm/openshorts-review) — transformer de longues vidéos en extraits.",
          "[Minutes](/fr/power-local-llm/minutes-review) — transcriptions de réunions locales qu’un agent peut fouiller.",
          "[Annuaire des logiciels LLM locaux](/fr/directory) — le catalogue des outils d’IA locale."
        ]
      }
    }
  },
  "ja": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/claude-real-video-review-hero-ja.webp",
    "title": "claude-real-videoレビュー：AIが動画を巻き戻して確認",
    "seoTitle": "claude-real-videoレビュー：AIが動画を巻き戻す",
    "intro": "claude-real-video（短縮コマンド `crv`）は、[LeoAIdo](https://github.com/HUANGCHIHHUNGLeo/claude-real-video)が公開するMITライセンスの無料ツールです。動画をキーフレームと時刻付きの文字起こしに変換し、AIエージェントが読めるようにします。本記事はREADME、変更履歴、リリース、開発元の販売ページと利用条件に基づきます。",
    "metaDescription": "claude-real-videoはAIエージェントに画像と文字起こしを渡し、任意の場面に戻って確認できます。無料、MITライセンス、手元で処理。",
    "twitterDescription": "AIエージェントが巻き戻せる動画。場面ごとの画像、ローカル文字起こし、任意区間の再確認。無料のMITライセンス。",
    "audience": "Claudeなどのエージェントに動画を扱わせたい人で、手元に残るもの、導入に必要な作業、有料のPro版の違いを知りたい人向けです。",
    "readTime": "5分で読める",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "claude-real-video 使い方",
    "targetKeywords": [
      "claude-real-video",
      "claude 動画 読み込み",
      "crv 動画ツール",
      "動画解析 mcpサーバー",
      "crv pro",
      "動画 文字起こし ローカル llm"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac mini"
    ],
    "leadAnswerBlock": "**claude-real-videoを使うと、AIエージェントは動画を巻き戻して細部を確認できます。場面ごとの画像と文字起こしで全体を把握した後、任意の区間から画像や元の音声を取り直せます。** 開発元によると動画は手元のパソコンで処理され、ツールはMITライセンスで無料です。",
    "quickAnswerTop": {
      "ja": {
        "question": "claude-real-videoでAIエージェントは動画の特定の場面に戻れますか？",
        "answer": "はい。[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free)によると、任意の区間の画像や元の音声を改めて取得できます。処理は手元で行われますが、MCPクライアントは取得内容をモデル事業者に送る場合があります。",
        "bullets": [
          "MITライセンスで無料。ツール自体にAPIキーやアカウントは不要です。",
          "Python 3.10以降と、別途インストールするffmpegが必要です。",
          "有料のPro版はカメラ、テンポ、音の分析を追加します。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "簡単な回答",
        "anchor": "quick-answer"
      },
      {
        "label": "claude-real-videoを入れる前に",
        "anchor": "before-you-install"
      },
      {
        "label": "claude-real-videoとは",
        "anchor": "what-is-claude-real-video"
      },
      {
        "label": "入手方法",
        "anchor": "get-it"
      },
      {
        "label": "claude-real-videoの導入手順",
        "anchor": "setup"
      },
      {
        "label": "動作要件",
        "anchor": "requirements"
      },
      {
        "label": "ローカルモデル対応",
        "anchor": "local-models"
      },
      {
        "label": "情報源で確認できる機能",
        "anchor": "key-features"
      },
      {
        "label": "使用例",
        "anchor": "usage-examples"
      },
      {
        "label": "データの流れとプライバシー",
        "anchor": "privacy"
      },
      {
        "label": "向いている人",
        "anchor": "who-should-use"
      },
      {
        "label": "制限と未確認事項",
        "anchor": "limits"
      },
      {
        "label": "よくある間違い",
        "anchor": "common-mistakes"
      },
      {
        "label": "競合と代替ツール",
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
        "id": "tldr",
        "title": "重要ポイント",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "claude-real-videoは、動画を重複を除いたキーフレームと時刻付き文字起こしに変換するコマンドラインツール兼エージェントスキル兼MCPサーバーです。"
          },
          {
            "type": "plain-terms",
            "text": "作者によるとClaudeは動画ファイルを直接読み込めないため、このツールが画像と文字に分け、任意の場面を見直せるようにします。"
          }
        ],
        "items": [
          "最新版は2.1.3で、2026年12月31日公開です（[リリース](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases)）。",
          "入力は手元のファイルか動画リンク（yt-dlpで取得）です。",
          "文字起こしは、該当の追加機能を入れるとWhisperが手元で実行します。",
          "macOS、Windows、Linuxで動作します。",
          "開発元はLeoAIdoで、台湾の嘉義市に登記された事業者が運営しています。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "プロジェクトの資料のみに基づきます。動画は処理しておらず、画像の選び方や文字起こしの品質は評価していません。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "claude-real-videoを入れる前に",
        "content": "**意外な点は二つあります。一行の導入だけでは足りないこと、そしてローカル処理はエージェントのモデルの手前で終わることです。**",
        "items": [
          "目立たない点：単なる `pip install claude-real-video` には音声認識が含まれず、ffmpegも別途必要です（[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install)）。",
          "注意：動画リンクを指定すると動画がダウンロードされます。作者は権利のあるコンテンツだけを取得するよう求めています。ログイン用Cookieは任意です。",
          "解析結果は `CRV_NO_MEMORY=1` を設定しない限り `~/.crv/memory.db` に索引されます。",
          "セキュリティ履歴：0.10.8より前は、他のサイトがローカルページ `crv-web` にリクエストを送れました（[変更履歴](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md)）。最新版を使ってください。",
          "代替：読み取りではなく編集や切り抜きが目的なら、下の比較をご覧ください。"
        ]
      },
      "overview": {
        "id": "what-is-claude-real-video",
        "title": "claude-real-videoとは",
        "content": [
          "**動画と言語モデルの間の前処理です。** 画面が変わる箇所のフレームを選び、ほぼ同じ画像を省いて文字起こしと対応させるため、1秒1枚の抽出より少ない画像で済みます。",
          "コードは[GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video)にあります。`crv` コマンド、コーディングエージェント用スキル、Claude Codeプラグイン、MCPサーバー、ローカルのウェブページとして使えます。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "入手方法",
        "content": [
          "**ターミナルが必要です。PyPIから入れ、ffmpegを追加します。画面操作型のインストーラーはありません。**"
        ],
        "columns": [
          "項目",
          "入手先"
        ],
        "rows": [
          {
            "項目": "パッケージ",
            "入手先": "`pip install \"claude-real-video[whisper]\"`（[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install)）"
          },
          {
            "項目": "エージェントスキル",
            "入手先": "`npx skills add HUANGCHIHHUNGLeo/claude-real-video`"
          },
          {
            "項目": "ffmpeg",
            "入手先": "READMEにある `brew`、`apt`、`winget`"
          },
          {
            "項目": "公式サイト",
            "入手先": "[leoaido.com/crv-pro](https://leoaido.com/crv-pro/)"
          },
          {
            "項目": "プライバシー",
            "入手先": "[leoaido.com/privacy](https://leoaido.com/privacy)（サイトが対象）"
          },
          {
            "項目": "ソースコード",
            "入手先": "[GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video)"
          }
        ],
        "note": "無料版は費用がかかりません。crv Proは買い切りで、作者はカード払いでNT$890（約US$28）、Capafyで US$29 としています（[販売ページ](https://leoaido.com/crv-pro/)）。価格は米ドル表記です。日本での価格は地域や販売店によって異なります。"
      },
      "setup": {
        "id": "setup",
        "title": "claude-real-videoの導入手順",
        "content": [
          "**順序は[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme)に沿っています。**"
        ],
        "numberedItems": [
          "`brew`、`apt`、`winget`のいずれかでffmpegを入れます。",
          "音声認識付きで本体を入れます：`pip install \"claude-real-video[whisper]\"`。",
          "エージェント用スキルを追加します：`npx skills add HUANGCHIHHUNGLeo/claude-real-video`。",
          "動画のリンクかファイルの場所をエージェントに貼り、質問します。",
          "MCPクライアントを使う場合は`pip install 'claude-real-video[mcp]'`の後、Claude Codeで`claude mcp add crv -- crv-mcp`を実行します。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "動作要件",
        "content": [
          "**無料版の利用にはターミナル、Python、ffmpegが必要です。**"
        ],
        "columns": [
          "項目",
          "情報源の記載"
        ],
        "rows": [
          {
            "項目": "Python",
            "情報源の記載": "3.10以降"
          },
          {
            "項目": "動画ツール",
            "情報源の記載": "PATHに通したffmpegとffprobe"
          },
          {
            "項目": "グラフィックボード",
            "情報源の記載": "作者によれば不要"
          },
          {
            "項目": "Apple Silicon",
            "情報源の記載": "mlx追加機能でGPU文字起こし（任意）"
          },
          {
            "項目": "追加ダウンロード",
            "情報源の記載": "初回にWhisperモデル。turboは約1.6 GB"
          }
        ],
        "note": "作者は、Mac mini M4で文字起こしなし、640x360の3分の動画から170枚、約52,000画像トークンだったと報告しています。作者自身の計測値です。"
      },
      "localModels": {
        "id": "local-models",
        "title": "ローカルモデル対応",
        "items": [
          "**手元で実行：**画像の選択とWhisperによる文字起こし。",
          "**読むモデル：**自由に選べます。READMEはClaude、GPT、Gemini、ローカルモデルを挙げています。ローカルモデルは画像入力への対応が必要です。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "情報源で確認できる機能",
        "content": [
          "**以下はREADMEと変更履歴の記載です。**"
        ],
        "items": [
          "**場面に応じたフレーム抽出**（時刻付き、重複除去）。",
          "**文字起こし**は既存の字幕を優先し、なければWhisper。",
          "**見直し**：`read_video` と `listen_audio` で任意区間の画像や音声を取得。",
          "**区間指定**：`--from` と `--to` で長い動画の一部を解析。",
          "**横断検索**：解析済みの内容を `crv-ask` で検索。",
          "**話者ラベル**：任意のローカル話者分離モデル。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用例",
        "items": [
          "**講演について尋ねる。**リンクを貼り、特定のスライドの内容を聞きます。",
          "**一瞬を確認する。**`crv read demo.mp4 --from 1:12 --to 1:15 --fps 4 --audio -o detail`で3秒分の画像と音声を取り出します。",
          "**話者を区別する。**対談には`--speakers`を付けます（追加機能`speakers`が必要）。",
          "**メモを残す。**`--kb ~/notes`で日付付きノートに保存します。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "データの流れとプライバシー",
        "content": [
          "**画像、音声、文字起こしは手元で作られ、ツールが元の動画をアップロードすることはありません。** リンクの取得時は配信サイトに接続します。",
          "その後は使うモデル次第です。[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free)には、MCPクライアントが画像・音声・テキストをモデル事業者に送る場合があるとあります。機密の映像では、エージェントがどのモデルを呼ぶか確認してください。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "向いている人",
        "items": [
          "**コーディングエージェントの利用者**で、画面録画や講演の確認を任せたい人。",
          "**制作者や編集者**で、時刻付きの根拠がほしい人。",
          "**ターミナルに慣れた人**。不慣れな人は導入後にローカルページを試せます。"
        ]
      },
      "limits": {
        "id": "limits",
        "title": "制限と未確認事項",
        "items": [
          "**フレーム選択は自動**で、短い細部を逃すことがあります。そのため区間の再読み込みがあります。",
          "**Proの環境**：[販売ページ](https://leoaido.com/crv-pro/)はPython 3.10以降、[購入条件](https://leoaido.com/crv-pro/terms/)は対応環境を3.10〜3.13としています。",
          "**Pro購入**：条件では、このデジタル商品に法定のクーリングオフは適用されません。主要機能が動かず解決できない場合は返金されます。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "よくある間違い",
        "items": [
          "**`[whisper]`なしで入れる。**動画に字幕がなければ文字起こしができません。",
          "**出力先を使い回す。**中身のあるフォルダは拒否されます。`--overwrite`を付けるか別の場所にします。",
          "**Windowsで`crv`が見つからない。**`python -m claude_real_video`を実行します。",
          "**小さな文字が読めない。**`--frame-width 1600`で画像を大きくします。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "競合と代替ツール",
        "columns": [
          "アプリ",
          "対応OS",
          "価格／ライセンス",
          "主な違い"
        ],
        "rows": [
          {
            "アプリ": "[OpenChatCut](/ja/power-local-llm/openchatcut-review)",
            "対応OS": "Windows, Mac, Linux",
            "価格／ライセンス": "オープンソース版は無料、Proは有料／AGPL-3.0と独自",
            "主な違い": "チャットやMCPでタイムライン編集"
          },
          {
            "アプリ": "[OpenShorts](/ja/power-local-llm/openshorts-review)",
            "対応OS": "Web, Docker",
            "価格／ライセンス": "自己ホストは無料、ホスト版は有料／MIT中核",
            "主な違い": "長尺動画を字幕付きショートに分割"
          },
          {
            "アプリ": "[Minutes](/ja/power-local-llm/minutes-review)",
            "対応OS": "Mac, Windows, Linux (CLI)",
            "価格／ライセンス": "無料／MIT",
            "主な違い": "会議を録音・文字起こししてエージェントに提供"
          }
        ],
        "note": "いずれも近い用途のツールです。"
      },
      "faq": {
        "id": "faq",
        "title": "よくある質問",
        "faqs": [
          {
            "q": "日本語の動画でも使えますか？",
            "a": "作者は、Pro版の画面内テキスト読み取りが中国語・日本語・韓国語で特に強いと説明しています（[販売ページ](https://leoaido.com/crv-pro/)）。PromptQuorumでは確認していません。"
          },
          {
            "q": "ローカルモデルでも使えますか？",
            "a": "出力は通常の画像とテキストなので、画像対応のローカルモデルでも読めるはずです。作者はローカルモデルも選択肢に挙げています。"
          },
          {
            "q": "Pro版は何が増えますか？",
            "a": "カメラとテンポの分類、音と感情の分析、画面内テキストの読み取り、対話型ビューア、自分のAPIキーを使うレポートです。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "結論",
        "content": "claude-real-videoは、動画ファイルを動画サービスに送らずにエージェントに見せられる、軽く継続的に更新されている手段です。ただし、導入にはターミナルとffmpegが必要で、抽出画像はモデル事業者に届くことがあります。非公開の映像は自分で動かすモデルと組み合わせ、まず手元の素材で出力を確認してください。"
      },
      "sources": {
        "id": "sources",
        "title": "出典",
        "items": [
          "[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme) — 機能、導入、データの流れ、計測値（2026年12月25日閲覧）。",
          "[変更履歴](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md)と[リリース](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases) — 2.1.3とセキュリティ修正。",
          "[crv Proのページ](https://leoaido.com/crv-pro/) — 価格とPro機能。",
          "[crv Pro購入条件](https://leoaido.com/crv-pro/terms/) — 対応環境、ライセンス、返金。",
          "[運営者情報](https://leoaido.com/operator) — サイトの運営事業者。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "関連記事",
        "items": [
          "[OpenChatCut](/ja/power-local-llm/openchatcut-review) — エージェントと会話して動画を編集する。",
          "[OpenShorts](/ja/power-local-llm/openshorts-review) — 長い動画を短いクリップにする。",
          "[Minutes](/ja/power-local-llm/minutes-review) — エージェントが検索できるローカルの会議文字起こし。",
          "[ローカルLLMソフトウェア一覧](/ja/directory) — ローカルAIツールの総合カタログ."
        ]
      }
    }
  },
  "pt": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/claude-real-video-review-hero-pt.webp",
    "title": "Análise do claude-real-video: seu agente rebobina vídeos",
    "seoTitle": "Análise claude-real-video: seu agente rebobina vídeos",
    "intro": "claude-real-video (comando curto `crv`) é uma ferramenta gratuita com licença MIT da [LeoAIdo](https://github.com/HUANGCHIHHUNGLeo/claude-real-video) que transforma um vídeo em quadros-chave e uma transcrição com marcações de tempo que um agente de IA consegue ler. Esta análise usa o README, o registro de mudanças, as versões e as páginas de venda e de condições do autor.",
    "metaDescription": "O claude-real-video dá a um agente de IA quadros e transcrição e deixa voltar a qualquer momento. Grátis, MIT, processado na sua máquina.",
    "twitterDescription": "Vídeo que seu agente de IA pode rebobinar: quadros por cena, transcrição local e volta a qualquer trecho. Grátis com licença MIT.",
    "audience": "Para quem quer que o Claude ou outro agente de IA trabalhe com vídeo e precisa saber o que fica no computador, o que a instalação exige e o que muda na edição Pro paga.",
    "readTime": "5 min de leitura",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "claude-real-video análise",
    "targetKeywords": [
      "claude-real-video",
      "fazer o claude assistir vídeo",
      "ferramenta crv vídeo",
      "servidor mcp análise de vídeo",
      "crv pro",
      "transcrição de vídeo local para llm"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac mini"
    ],
    "leadAnswerBlock": "**O claude-real-video permite que seu agente de IA rebobine um vídeo para conferir um detalhe: depois de uma primeira passagem com quadros por cena e transcrição, ele pode extrair novos quadros ou o áudio original de qualquer trecho.** Segundo o autor, o vídeo é processado no seu próprio computador, e a ferramenta é gratuita sob licença MIT.",
    "quickAnswerTop": {
      "pt": {
        "question": "Meu agente de IA consegue voltar a um momento do vídeo com o claude-real-video?",
        "answer": "Sim, segundo o [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free): o agente pode pedir novos quadros ou o áudio original de qualquer trecho. O vídeo é processado na sua máquina; um cliente MCP pode enviar o retorno ao provedor do modelo dele.",
        "bullets": [
          "Gratuito e com licença MIT; a ferramenta não pede chave de API nem conta.",
          "Precisa de Python 3.10 ou superior e do ffmpeg instalado à parte.",
          "Uma edição Pro paga acrescenta análise de câmera, ritmo e som."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "Resposta rápida",
        "anchor": "quick-answer"
      },
      {
        "label": "Antes de instalar o claude-real-video",
        "anchor": "before-you-install"
      },
      {
        "label": "O que é o claude-real-video?",
        "anchor": "what-is-claude-real-video"
      },
      {
        "label": "Como obter",
        "anchor": "get-it"
      },
      {
        "label": "Como configurar o claude-real-video",
        "anchor": "setup"
      },
      {
        "label": "Requisitos",
        "anchor": "requirements"
      },
      {
        "label": "Suporte a modelos locais",
        "anchor": "local-models"
      },
      {
        "label": "O que as fontes confirmam",
        "anchor": "key-features"
      },
      {
        "label": "Exemplos de uso",
        "anchor": "usage-examples"
      },
      {
        "label": "Fluxo de dados e privacidade",
        "anchor": "privacy"
      },
      {
        "label": "Para quem serve",
        "anchor": "who-should-use"
      },
      {
        "label": "Limites e pontos em aberto",
        "anchor": "limits"
      },
      {
        "label": "Erros comuns",
        "anchor": "common-mistakes"
      },
      {
        "label": "Concorrentes e alternativas",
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
        "id": "tldr",
        "title": "Pontos principais",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "O claude-real-video é uma ferramenta de linha de comando, skill de agente e servidor MCP que converte um vídeo em quadros sem duplicatas e transcrição com marcações de tempo."
          },
          {
            "type": "plain-terms",
            "text": "Segundo o autor, o Claude não recebe arquivos de vídeo diretamente; a ferramenta o divide em imagens e texto e permite voltar a qualquer momento."
          }
        ],
        "items": [
          "Versão atual: 2.1.3, publicada em 31 de dezembro de 2026 ([versões](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases)).",
          "Entrada: arquivo local ou link, baixado com yt-dlp.",
          "A transcrição usa o Whisper na sua máquina depois de instalado o extra correspondente.",
          "Funciona em macOS, Windows e Linux.",
          "Autor: LeoAIdo, operada por uma empresa registrada em Chiayi, Taiwan."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "Baseado apenas em documentos do projeto. A PromptQuorum não processou nenhum vídeo; a escolha de quadros e a transcrição não foram avaliadas."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "Antes de instalar o claude-real-video",
        "content": "**Duas surpresas: a instalação em uma linha não é tudo, e o processamento local termina onde começa o modelo do seu agente.**",
        "items": [
          "Pouco visível: um simples `pip install claude-real-video` não traz reconhecimento de fala, e o ffmpeg é instalado à parte ([README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install)).",
          "Cuidado: com um link, a ferramenta baixa o vídeo; o autor pede que você baixe só conteúdo sobre o qual tenha direitos, e cookies de login são opcionais.",
          "Além disso, cada análise é indexada em `~/.crv/memory.db`, a menos que você defina `CRV_NO_MEMORY=1`.",
          "Histórico de segurança: antes da versão 0.10.8, outros sites podiam enviar requisições à página local `crv-web` ([mudanças](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md)); use uma versão atual.",
          "Alternativas: se quer editar ou cortar vídeo em vez de lê-lo, veja a comparação."
        ]
      },
      "overview": {
        "id": "what-is-claude-real-video",
        "title": "O que é o claude-real-video?",
        "content": [
          "**É uma etapa de preparo entre o vídeo e o modelo de linguagem.** Ele escolhe quadros quando a imagem muda, descarta quase duplicados e os alinha à transcrição, então o modelo lê menos imagens do que com um quadro por segundo.",
          "O código está no [GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video). Pode ser usado como comando `crv`, skill para agentes de código, plugin do Claude Code, servidor MCP ou por uma página local."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "Como obter",
        "content": [
          "**É preciso um terminal: instala-se pelo PyPI, mais o ffmpeg; não há instalador gráfico.**"
        ],
        "columns": [
          "Opção",
          "Como obter"
        ],
        "rows": [
          {
            "Opção": "Pacote",
            "Como obter": "`pip install \"claude-real-video[whisper]\"` ([README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install))"
          },
          {
            "Opção": "Skill de agente",
            "Como obter": "`npx skills add HUANGCHIHHUNGLeo/claude-real-video`"
          },
          {
            "Opção": "ffmpeg",
            "Como obter": "`brew`, `apt` ou `winget`, conforme o README"
          },
          {
            "Opção": "Site",
            "Como obter": "[leoaido.com/crv-pro](https://leoaido.com/crv-pro/)"
          },
          {
            "Opção": "Privacidade",
            "Como obter": "[leoaido.com/privacy](https://leoaido.com/privacy) (cobre o site)"
          },
          {
            "Opção": "Código-fonte",
            "Como obter": "[GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video)"
          }
        ],
        "note": "A ferramenta livre não custa nada. O crv Pro é uma compra única que o autor anuncia por NT$890 (cerca de US$28) no cartão, ou US$29 pela Capafy ([página de venda](https://leoaido.com/crv-pro/)). Os preços no Brasil podem variar bastante devido a impostos de importação."
      },
      "setup": {
        "id": "setup",
        "title": "Como configurar o claude-real-video",
        "content": [
          "**A ordem segue o [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme).**"
        ],
        "numberedItems": [
          "Instale o ffmpeg com `brew`, `apt` ou `winget`.",
          "Instale a ferramenta com reconhecimento de fala: `pip install \"claude-real-video[whisper]\"`.",
          "Adicione a skill para agentes: `npx skills add HUANGCHIHHUNGLeo/claude-real-video`.",
          "Cole um link ou caminho de arquivo no seu agente e pergunte.",
          "Opcional, para clientes MCP: `pip install 'claude-real-video[mcp]'` e, no Claude Code, `claude mcp add crv -- crv-mcp`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "Requisitos",
        "content": [
          "**A versão livre exige terminal, Python e ffmpeg.**"
        ],
        "columns": [
          "Item",
          "O que dizem as fontes"
        ],
        "rows": [
          {
            "Item": "Python",
            "O que dizem as fontes": "3.10 ou superior"
          },
          {
            "Item": "Ferramentas de vídeo",
            "O que dizem as fontes": "ffmpeg e ffprobe no PATH"
          },
          {
            "Item": "Placa de vídeo",
            "O que dizem as fontes": "Não é necessária, segundo o autor"
          },
          {
            "Item": "Apple Silicon",
            "O que dizem as fontes": "Transcrição na GPU opcional com o extra mlx"
          },
          {
            "Item": "Downloads extras",
            "O que dizem as fontes": "Modelo Whisper no primeiro uso; turbo cerca de 1.6 GB"
          }
        ],
        "note": "O autor relata 170 quadros e cerca de 52 mil tokens de imagem em um clipe de 3 minutos em 640x360 num Mac mini M4 sem transcrição. É medição dele."
      },
      "localModels": {
        "id": "local-models",
        "title": "Suporte a modelos locais",
        "items": [
          "**Na sua máquina:** seleção de quadros e transcrição com Whisper.",
          "**Modelo leitor:** à sua escolha; o README cita Claude, GPT, Gemini ou um modelo local. Um modelo local precisa aceitar imagens para ver os quadros."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "O que as fontes confirmam",
        "content": [
          "**Cada item vem do README ou do registro de mudanças.**"
        ],
        "items": [
          "**Quadros por cena** com marcação de tempo e sem duplicatas.",
          "**Transcrição** primeiro das legendas existentes; senão, do Whisper.",
          "**Voltar ao trecho:** `read_video` e `listen_audio` devolvem quadros ou áudio de qualquer parte.",
          "**Janelas de tempo** com `--from` e `--to` para parte de um vídeo longo.",
          "**Busca** em tudo que já foi analisado com `crv-ask`.",
          "**Rótulos de falante** com um modelo local opcional."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "Exemplos de uso",
        "items": [
          "**Perguntar sobre uma palestra.** Cole o link e pergunte o que aparece em um slide.",
          "**Conferir um instante.** `crv read demo.mp4 --from 1:12 --to 1:15 --fps 4 --audio -o detail` devolve quadros e áudio de três segundos.",
          "**Identificar falantes.** Use `--speakers` em entrevistas; exige o extra `speakers`.",
          "**Guardar notas.** `--kb ~/notes` salva o resultado como nota datada."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "Fluxo de dados e privacidade",
        "content": [
          "**Quadros, áudio e transcrição são gerados no seu computador; a ferramenta não envia o vídeo original.** Baixar um link contata o site que o hospeda.",
          "O que acontece depois depende do modelo usado. O [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free) diz que um cliente MCP pode enviar imagens, áudio e texto ao provedor; com material sigiloso, veja qual modelo seu agente chama."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "Para quem serve",
        "items": [
          "**Usuários de agentes de código** que querem revisar gravações de tela ou palestras.",
          "**Criadores e editores** que precisam de evidências com marcação de tempo.",
          "**Quem se sente bem no terminal**; os demais podem testar a página local depois de instalar."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "Limites e pontos em aberto",
        "items": [
          "**A escolha de quadros** é automática; detalhes breves podem escapar, por isso dá para reler um trecho.",
          "**Ambiente Pro:** a [página de venda](https://leoaido.com/crv-pro/) diz Python 3.10+, já as [condições de compra](https://leoaido.com/crv-pro/terms/) citam 3.10 a 3.13 como ambiente suportado.",
          "**Compra Pro:** pelas condições, não há prazo legal de arrependimento para este produto digital; há reembolso se uma função principal falhar sem solução."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "Erros comuns",
        "items": [
          "**Instalar sem `[whisper]`.** Não há reconhecimento de fala, a não ser que o vídeo traga legendas.",
          "**Reaproveitar a pasta de saída.** Pasta não vazia é recusada; use `--overwrite` ou outra pasta.",
          "**`crv` não encontrado no Windows.** Rode `python -m claude_real_video`.",
          "**Texto pequeno ilegível.** Aumente o quadro com `--frame-width 1600`."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "Concorrentes e alternativas",
        "columns": [
          "App",
          "Plataformas",
          "Preço / licença",
          "Principal diferença"
        ],
        "rows": [
          {
            "App": "[OpenChatCut](/pt/power-local-llm/openchatcut-review)",
            "Plataformas": "Windows, Mac, Linux",
            "Preço / licença": "Edição livre grátis, Pro paga / AGPL-3.0 e proprietária",
            "Principal diferença": "Edita vídeo numa linha do tempo por chat ou MCP"
          },
          {
            "App": "[OpenShorts](/pt/power-local-llm/openshorts-review)",
            "Plataformas": "Web, Docker",
            "Preço / licença": "Auto-hospedado grátis, hospedado pago / núcleo MIT",
            "Principal diferença": "Corta vídeos longos em shorts legendados"
          },
          {
            "App": "[Minutes](/pt/power-local-llm/minutes-review)",
            "Plataformas": "Mac, Windows, Linux (CLI)",
            "Preço / licença": "Grátis / MIT",
            "Principal diferença": "Grava e transcreve reuniões para agentes"
          }
        ],
        "note": "Resolvem tarefas vizinhas."
      },
      "faq": {
        "id": "faq",
        "title": "Perguntas frequentes",
        "faqs": [
          {
            "q": "O Claude consegue assistir a um vídeo sozinho?",
            "a": "Segundo o autor, o Claude não aceita arquivos de vídeo diretamente; a ferramenta fornece quadros e transcrição."
          },
          {
            "q": "Funciona com modelo local?",
            "a": "A saída são imagens e texto comuns, então um modelo local com visão deve conseguir ler a pasta. O autor cita modelos locais como opção."
          },
          {
            "q": "O que o Pro acrescenta?",
            "a": "Rótulos de câmera e ritmo, análise de som e emoção, leitura de texto na tela, um visualizador interativo e relatórios com sua própria chave de API."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "Veredito",
        "content": "O claude-real-video é um jeito leve e mantido de deixar um agente olhar vídeos sem enviar o arquivo a um serviço de vídeo. Há duas ressalvas: a instalação pede terminal e ffmpeg, e os quadros ainda podem chegar ao provedor do modelo. Com material privado, combine com um modelo que você mesmo roda e confira antes o resultado nos seus arquivos."
      },
      "sources": {
        "id": "sources",
        "title": "Fontes",
        "items": [
          "[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme) — recursos, instalação, fluxo de dados e medições, lido em 25 de dezembro de 2026.",
          "[Mudanças](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md) e [versões](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases) — versão 2.1.3 e correção de segurança.",
          "[Página do crv Pro](https://leoaido.com/crv-pro/) — preço e recursos Pro.",
          "[Condições de compra do crv Pro](https://leoaido.com/crv-pro/terms/) — ambiente, licença e reembolsos.",
          "[Dados do operador](https://leoaido.com/operator) — empresa por trás do site."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "Leia também",
        "items": [
          "[OpenChatCut](/pt/power-local-llm/openchatcut-review) — editar vídeo conversando com um agente.",
          "[OpenShorts](/pt/power-local-llm/openshorts-review) — transformar vídeos longos em cortes curtos.",
          "[Minutes](/pt/power-local-llm/minutes-review) — transcrições locais de reuniões que um agente pode pesquisar.",
          "[Diretório de software para LLM local](/pt/directory) — o catálogo de ferramentas de IA local."
        ]
      }
    }
  },
  "ar": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/claude-real-video-review-hero-ar.webp",
    "title": "مراجعة claude-real-video: وكيلك يعيد مشاهد الفيديو",
    "seoTitle": "مراجعة claude-real-video: وكيلك يعيد المشاهد",
    "intro": "claude-real-video (الأمر المختصر `crv`) أداة مجانية بترخيص MIT من [LeoAIdo](https://github.com/HUANGCHIHHUNGLeo/claude-real-video) تحوّل الفيديو إلى إطارات رئيسية ونص مفرّغ بطوابع زمنية يستطيع وكيل الذكاء الاصطناعي قراءته. تستند هذه المراجعة إلى ملف README وسجل التغييرات والإصدارات وصفحتي البيع والشروط لدى المطوّر.",
    "metaDescription": "تمنح claude-real-video وكيل الذكاء الاصطناعي إطارات ونصاً مفرّغاً وتتيح له العودة إلى أي لحظة. مجانية بترخيص MIT وتعالج على جهازك.",
    "twitterDescription": "فيديو يستطيع وكيلك الرجوع فيه: إطارات حسب المشاهد، تفريغ محلي، وإعادة فحص أي مقطع. مجانية بترخيص MIT.",
    "audience": "لمن يريد أن يعمل Claude أو وكيل آخر على الفيديو ويريد معرفة ما يبقى على جهازه، وما يتطلبه التثبيت، وما تغيّره نسخة Pro المدفوعة.",
    "readTime": "5 دقائق للقراءة",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "مراجعة claude-real-video",
    "targetKeywords": [
      "claude-real-video",
      "جعل claude يشاهد الفيديو",
      "أداة crv للفيديو",
      "خادم mcp لتحليل الفيديو",
      "crv pro",
      "تفريغ الفيديو محلياً للنماذج"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac mini"
    ],
    "leadAnswerBlock": "**تتيح claude-real-video لوكيل الذكاء الاصطناعي الرجوع في الفيديو للتحقق من تفصيل: بعد مرور أول بإطارات حسب المشاهد ونص مفرّغ، يستطيع استخراج إطارات جديدة أو الصوت الأصلي من أي مقطع.** يقول المطوّر إن الفيديو يُعالج على جهازك، والأداة مجانية بترخيص MIT.",
    "quickAnswerTop": {
      "ar": {
        "question": "هل يستطيع وكيلي العودة إلى لحظة في الفيديو باستخدام claude-real-video؟",
        "answer": "نعم، وفق ملف [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free): يمكن للوكيل طلب إطارات جديدة أو الصوت الأصلي من أي مقطع. تتم المعالجة على جهازك، وقد يرسل عميل MCP النتائج إلى مزود نموذجه.",
        "bullets": [
          "مجانية بترخيص MIT، ولا تتطلب الأداة نفسها مفتاح API أو حساباً.",
          "تحتاج إلى Python 3.10 أو أحدث وإلى تثبيت ffmpeg بشكل منفصل.",
          "تضيف نسخة Pro المدفوعة تحليل الكاميرا والإيقاع والصوت."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "إجابة سريعة",
        "anchor": "quick-answer"
      },
      {
        "label": "قبل تثبيت claude-real-video",
        "anchor": "before-you-install"
      },
      {
        "label": "ما هي claude-real-video؟",
        "anchor": "what-is-claude-real-video"
      },
      {
        "label": "طريقة الحصول عليه",
        "anchor": "get-it"
      },
      {
        "label": "إعداد claude-real-video",
        "anchor": "setup"
      },
      {
        "label": "المتطلبات",
        "anchor": "requirements"
      },
      {
        "label": "دعم النماذج المحلية",
        "anchor": "local-models"
      },
      {
        "label": "ما تؤكده المصادر",
        "anchor": "key-features"
      },
      {
        "label": "أمثلة استخدام",
        "anchor": "usage-examples"
      },
      {
        "label": "تدفق البيانات والخصوصية",
        "anchor": "privacy"
      },
      {
        "label": "لمن يناسب",
        "anchor": "who-should-use"
      },
      {
        "label": "القيود والنقاط المفتوحة",
        "anchor": "limits"
      },
      {
        "label": "أخطاء شائعة",
        "anchor": "common-mistakes"
      },
      {
        "label": "المنافسون والبدائل",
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
        "id": "tldr",
        "title": "النقاط الرئيسية",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "claude-real-video أداة سطر أوامر ومهارة للوكلاء وخادم MCP تحوّل الفيديو إلى إطارات دون تكرار ونص بطوابع زمنية."
          },
          {
            "type": "plain-terms",
            "text": "يقول المطوّر إن Claude لا يستقبل ملفات الفيديو مباشرة، لذا تقسمها الأداة إلى صور ونص وتتيح العودة إلى أي لحظة."
          }
        ],
        "items": [
          "الإصدار الحالي 2.1.3، نُشر في 31 ديسمبر 2026 ([الإصدارات](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases)).",
          "المدخل ملف محلي أو رابط فيديو يُنزّل بواسطة yt-dlp.",
          "يعمل التفريغ النصي بـ Whisper على جهازك بعد تثبيت الإضافة المناسبة.",
          "تعمل على macOS وWindows وLinux.",
          "المطوّر LeoAIdo، وتشغّل الموقع منشأة مسجلة في مدينة Chiayi بتايوان."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "استناداً إلى وثائق المشروع فقط. لم نعالج أي فيديو، لذا لم نقيّم اختيار الإطارات ولا دقة النص."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "قبل تثبيت claude-real-video",
        "content": "**أمران قد يفاجئانك: التثبيت بسطر واحد ليس كل الإعداد، والمعالجة المحلية تنتهي عند نموذج وكيلك.**",
        "items": [
          "غير ظاهر للوهلة الأولى: الأمر `pip install claude-real-video` وحده لا يتضمن تحويل الكلام إلى نص، ويُثبَّت ffmpeg منفصلاً ([README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install)).",
          "انتبه: عند إعطاء رابط تنزّل الأداة الفيديو، ويطلب المطوّر ألا تنزّل إلا محتوى تملك حقوقه، وملفات ارتباط تسجيل الدخول اختيارية.",
          "كذلك يُفهرس كل تحليل في `~/.crv/memory.db` ما لم تضبط `CRV_NO_MEMORY=1`.",
          "سجل أمني: قبل الإصدار 0.10.8 كان بإمكان مواقع أخرى إرسال طلبات إلى الصفحة المحلية `crv-web` ([سجل التغييرات](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md))، لذا استخدم إصداراً حديثاً.",
          "البدائل: إن أردت تحرير الفيديو أو قصه بدلاً من قراءته، انظر المقارنة أدناه."
        ]
      },
      "overview": {
        "id": "what-is-claude-real-video",
        "title": "ما هي claude-real-video؟",
        "content": [
          "**هي خطوة تجهيز بين الفيديو والنموذج اللغوي.** تختار الإطارات عند تغير الصورة وتحذف شبه المكرر وتقرنها بالنص، فيقرأ النموذج صوراً أقل مما لو أُخذ إطار كل ثانية.",
          "الشيفرة على [GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video). تُستخدم عبر الأمر `crv` أو مهارة لوكلاء البرمجة أو إضافة Claude Code أو خادم MCP أو صفحة محلية."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "طريقة الحصول عليه",
        "content": [
          "**تحتاج إلى الطرفية: التثبيت من PyPI مع ffmpeg؛ ولا يوجد مثبّت رسومي.**"
        ],
        "columns": [
          "الخيار",
          "طريقة الحصول"
        ],
        "rows": [
          {
            "الخيار": "الحزمة",
            "طريقة الحصول": "`pip install \"claude-real-video[whisper]\"` ([README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install))"
          },
          {
            "الخيار": "مهارة الوكيل",
            "طريقة الحصول": "`npx skills add HUANGCHIHHUNGLeo/claude-real-video`"
          },
          {
            "الخيار": "ffmpeg",
            "طريقة الحصول": "`brew` أو `apt` أو `winget` كما في README"
          },
          {
            "الخيار": "الموقع",
            "طريقة الحصول": "[leoaido.com/crv-pro](https://leoaido.com/crv-pro/)"
          },
          {
            "الخيار": "الخصوصية",
            "طريقة الحصول": "[leoaido.com/privacy](https://leoaido.com/privacy) (تخص الموقع)"
          },
          {
            "الخيار": "الشيفرة المصدرية",
            "طريقة الحصول": "[GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video)"
          }
        ],
        "note": "الأداة المفتوحة بلا تكلفة. أما crv Pro فشراء لمرة واحدة يحدده المطوّر بـ NT$890 (نحو US$28) بالبطاقة، أو US$29 عبر Capafy ([صفحة البيع](https://leoaido.com/crv-pro/))."
      },
      "setup": {
        "id": "setup",
        "title": "إعداد claude-real-video",
        "content": [
          "**الترتيب حسب ملف [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme).**"
        ],
        "numberedItems": [
          "ثبّت ffmpeg عبر `brew` أو `apt` أو `winget`.",
          "ثبّت الأداة مع التعرف على الكلام: `pip install \"claude-real-video[whisper]\"`.",
          "أضف مهارة الوكيل: `npx skills add HUANGCHIHHUNGLeo/claude-real-video`.",
          "الصق رابط فيديو أو مسار ملف في وكيلك واسأل عنه.",
          "اختياري لعملاء MCP: `pip install 'claude-real-video[mcp]'` ثم في Claude Code `claude mcp add crv -- crv-mcp`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "المتطلبات",
        "content": [
          "**تتطلب النسخة المجانية طرفية وPython وffmpeg.**"
        ],
        "columns": [
          "العنصر",
          "ما تقوله المصادر"
        ],
        "rows": [
          {
            "العنصر": "Python",
            "ما تقوله المصادر": "3.10 أو أحدث"
          },
          {
            "العنصر": "أدوات الفيديو",
            "ما تقوله المصادر": "ffmpeg وffprobe ضمن PATH"
          },
          {
            "العنصر": "بطاقة الرسوميات",
            "ما تقوله المصادر": "غير مطلوبة بحسب المطوّر"
          },
          {
            "العنصر": "Apple Silicon",
            "ما تقوله المصادر": "تفريغ على GPU اختياري بإضافة mlx"
          },
          {
            "العنصر": "تنزيلات إضافية",
            "ما تقوله المصادر": "نموذج Whisper عند أول استخدام؛ turbo نحو 1.6 GB"
          }
        ],
        "note": "يذكر المطوّر 170 إطاراً ونحو 52 ألف رمز صور لمقطع مدته 3 دقائق بدقة 640x360 على Mac mini M4 دون تفريغ نصي. هذا قياسه هو."
      },
      "localModels": {
        "id": "local-models",
        "title": "دعم النماذج المحلية",
        "items": [
          "**على جهازك:** اختيار الإطارات وتفريغ Whisper.",
          "**النموذج القارئ:** من اختيارك؛ يذكر README نماذج Claude وGPT وGemini أو نموذجاً محلياً. يحتاج النموذج المحلي إلى دعم الصور ليرى الإطارات."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "ما تؤكده المصادر",
        "content": [
          "**كل ما يلي من README أو سجل التغييرات.**"
        ],
        "items": [
          "**إطارات حسب المشاهد** بطوابع زمنية ودون تكرار.",
          "**النص** من الترجمات الموجودة أولاً وإلا من Whisper.",
          "**العودة إلى لحظة:** يعيد `read_video` و`listen_audio` إطارات أو صوتاً من أي مقطع.",
          "**نطاقات زمنية** عبر `--from` و`--to` لجزء من فيديو طويل.",
          "**البحث** في كل ما سبق تحليله عبر `crv-ask`.",
          "**تمييز المتحدثين** بنموذج محلي اختياري."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "أمثلة استخدام",
        "items": [
          "**السؤال عن محاضرة.** الصق الرابط واسأل عما تعرضه شريحة معينة.",
          "**فحص لحظة قصيرة.** يعيد `crv read demo.mp4 --from 1:12 --to 1:15 --fps 4 --audio -o detail` إطارات وصوت ثلاث ثوانٍ.",
          "**تمييز المتحدثين.** أضف `--speakers` للمقابلات، ويتطلب إضافة `speakers`.",
          "**حفظ الملاحظات.** يحفظ `--kb ~/notes` النتيجة في ملاحظة مؤرخة."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "تدفق البيانات والخصوصية",
        "content": [
          "**تُنتج الإطارات والصوت والنص على جهازك، ولا ترفع الأداة الفيديو الأصلي.** أما تنزيل رابط فيتصل بالموقع المستضيف.",
          "ما يحدث بعد ذلك يعتمد على النموذج. يذكر [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free) أن عميل MCP قد يرسل الصور والصوت والنص إلى مزود النموذج، فللمواد السرية تحقق من النموذج الذي يستدعيه وكيلك."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "لمن يناسب",
        "items": [
          "**مستخدمو وكلاء البرمجة** الراغبون في فحص تسجيلات الشاشة أو المحاضرات.",
          "**صنّاع المحتوى والمحررون** الذين يحتاجون أدلة موقّتة من مقطع.",
          "**من يرتاح للطرفية**، ويمكن لغيرهم تجربة الصفحة المحلية بعد التثبيت."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "القيود والنقاط المفتوحة",
        "items": [
          "**اختيار الإطارات** آلي وقد تفوته تفاصيل قصيرة، ولذلك يمكن إعادة قراءة مقطع.",
          "**بيئة Pro:** تذكر [صفحة البيع](https://leoaido.com/crv-pro/) Python 3.10+ بينما تحدد [شروط الشراء](https://leoaido.com/crv-pro/terms/) البيئة المدعومة من 3.10 إلى 3.13.",
          "**شراء Pro:** تقول الشروط إن حق العدول القانوني لا ينطبق على هذا المنتج الرقمي، ويُرد المبلغ إن فشلت وظيفة أساسية ولم تُصلح."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "أخطاء شائعة",
        "items": [
          "**التثبيت دون `[whisper]`.** لن يوجد تعرف على الكلام ما لم يحمل الفيديو ترجمته.",
          "**إعادة استخدام مجلد الإخراج.** يُرفض المجلد غير الفارغ؛ أضف `--overwrite` أو اختر مجلداً جديداً.",
          "**عدم العثور على `crv` في Windows.** شغّل `python -m claude_real_video`.",
          "**نص صغير غير مقروء.** كبّر الإطار عبر `--frame-width 1600`."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "المنافسون والبدائل",
        "columns": [
          "التطبيق",
          "المنصات",
          "السعر / الترخيص",
          "الفرق الأساسي"
        ],
        "rows": [
          {
            "التطبيق": "[OpenChatCut](/ar/power-local-llm/openchatcut-review)",
            "المنصات": "Windows, Mac, Linux",
            "السعر / الترخيص": "نسخة مفتوحة مجانية وPro مدفوعة / AGPL-3.0 وملكية",
            "الفرق الأساسي": "يحرر الفيديو على خط زمني بالمحادثة أو MCP"
          },
          {
            "التطبيق": "[OpenShorts](/ar/power-local-llm/openshorts-review)",
            "المنصات": "Web, Docker",
            "السعر / الترخيص": "مجاني ذاتي الاستضافة ومدفوع مستضاف / نواة MIT",
            "الفرق الأساسي": "يقص الفيديو الطويل إلى مقاطع قصيرة مترجمة"
          },
          {
            "التطبيق": "[Minutes](/ar/power-local-llm/minutes-review)",
            "المنصات": "Mac, Windows, Linux (CLI)",
            "السعر / الترخيص": "مجاني / MIT",
            "الفرق الأساسي": "يسجل الاجتماعات ويفرّغها للوكلاء"
          }
        ],
        "note": "تؤدي هذه الأدوات مهام مجاورة."
      },
      "faq": {
        "id": "faq",
        "title": "الأسئلة الشائعة",
        "faqs": [
          {
            "q": "هل يستطيع Claude مشاهدة الفيديو وحده؟",
            "a": "يقول المطوّر إن Claude لا يقبل ملفات الفيديو مباشرة، فتوفر الأداة الإطارات والنص."
          },
          {
            "q": "هل تعمل مع نموذج محلي؟",
            "a": "المخرجات صور ونص عاديان، فمن المفترض أن يستطيع نموذج محلي يدعم الرؤية قراءة المجلد. يذكر المطوّر النماذج المحلية خياراً."
          },
          {
            "q": "ماذا تضيف نسخة Pro؟",
            "a": "وسوم الكاميرا والإيقاع، وتحليل الصوت والمشاعر، وقراءة النص الظاهر على الشاشة، وعارضاً تفاعلياً، وتقارير بمفتاح API خاص بك."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "الخلاصة",
        "content": "claude-real-video وسيلة خفيفة ومستمرة التحديث ليطّلع الوكيل على الفيديو دون رفع الملف إلى خدمة فيديو. لكن هناك أمرين: الإعداد يحتاج طرفية وffmpeg، والإطارات قد تصل إلى مزود النموذج. للمواد الخاصة اربطها بنموذج تشغّله بنفسك وتحقق من النتيجة على ملفاتك أولاً."
      },
      "sources": {
        "id": "sources",
        "title": "المصادر",
        "items": [
          "[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme) — الميزات والتثبيت وتدفق البيانات والقياسات، قُرئ في 25 ديسمبر 2026.",
          "[سجل التغييرات](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md) و[الإصدارات](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases) — الإصدار 2.1.3 والإصلاح الأمني.",
          "[صفحة crv Pro](https://leoaido.com/crv-pro/) — السعر وميزات Pro.",
          "[شروط شراء crv Pro](https://leoaido.com/crv-pro/terms/) — البيئة المدعومة والترخيص والاسترداد.",
          "[بيانات المشغّل](https://leoaido.com/operator) — المنشأة وراء الموقع."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "قراءات ذات صلة",
        "items": [
          "[OpenChatCut](/ar/power-local-llm/openchatcut-review) — تحرير الفيديو بمحادثة وكيل.",
          "[OpenShorts](/ar/power-local-llm/openshorts-review) — تحويل الفيديوهات الطويلة إلى مقاطع قصيرة.",
          "[Minutes](/ar/power-local-llm/minutes-review) — تفريغ محلي للاجتماعات يبحث فيه الوكيل.",
          "[دليل برامج LLM المحلية](/ar/directory) — الفهرس الكامل لأدوات الذكاء الاصطناعي المحلي."
        ]
      }
    }
  },
  "zh": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/claude-real-video-review-hero-zh.webp",
    "title": "claude-real-video 评测：让智能体回看视频细节",
    "seoTitle": "claude-real-video 评测：智能体可回看视频",
    "intro": "claude-real-video（简写命令 `crv`）是 [LeoAIdo](https://github.com/HUANGCHIHHUNGLeo/claude-real-video) 发布的 MIT 许可免费工具，把视频变成关键帧和带时间戳的文字稿，让 AI 智能体可以读取。本文依据 README、更新日志、发布页以及开发方的销售与条款页面。",
    "metaDescription": "claude-real-video 为 AI 智能体提供画面和文字稿，并可跳回任意片段复查。免费、MIT 许可、在本机处理。",
    "twitterDescription": "让 AI 智能体能回看的视频：按场景截帧、本地转写、任意片段重看。免费，MIT 许可。",
    "audience": "适合想让 Claude 等智能体处理视频，并想知道哪些内容留在本机、安装要做什么、付费 Pro 版有何不同的用户。",
    "readTime": "阅读约5分钟",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "claude-real-video 评测",
    "targetKeywords": [
      "claude-real-video",
      "让 claude 看视频",
      "crv 视频工具",
      "视频分析 mcp 服务器",
      "crv pro",
      "本地视频转文字给大模型"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac mini"
    ],
    "leadAnswerBlock": "**claude-real-video 让你的 AI 智能体可以回看视频、核对细节：先通过按场景截取的画面和文字稿了解全片，再从任意片段重新提取画面或原声。** 开发方称视频在你自己的电脑上处理，工具以 MIT 许可免费提供。",
    "quickAnswerTop": {
      "zh": {
        "question": "用 claude-real-video，AI 智能体能回到视频中的某一刻吗？",
        "answer": "可以。据 [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free)，智能体可以重新请求任意片段的画面或原声。视频在本机处理；MCP 客户端可能把返回内容发送给其模型服务商。",
        "bullets": [
          "免费、MIT 许可，工具本身不需要 API 密钥或账户。",
          "需要 Python 3.10 及以上，并单独安装 ffmpeg。",
          "付费 Pro 版增加镜头、节奏与声音分析。"
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "快速回答",
        "anchor": "quick-answer"
      },
      {
        "label": "安装 claude-real-video 之前",
        "anchor": "before-you-install"
      },
      {
        "label": "什么是 claude-real-video？",
        "anchor": "what-is-claude-real-video"
      },
      {
        "label": "获取方式",
        "anchor": "get-it"
      },
      {
        "label": "claude-real-video 设置步骤",
        "anchor": "setup"
      },
      {
        "label": "系统要求",
        "anchor": "requirements"
      },
      {
        "label": "本地模型支持",
        "anchor": "local-models"
      },
      {
        "label": "资料中可确认的功能",
        "anchor": "key-features"
      },
      {
        "label": "使用示例",
        "anchor": "usage-examples"
      },
      {
        "label": "数据流向与隐私",
        "anchor": "privacy"
      },
      {
        "label": "适合谁用",
        "anchor": "who-should-use"
      },
      {
        "label": "局限与未确认事项",
        "anchor": "limits"
      },
      {
        "label": "常见错误",
        "anchor": "common-mistakes"
      },
      {
        "label": "同类工具与替代方案",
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
        "id": "tldr",
        "title": "核心要点",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "claude-real-video 是命令行工具、智能体技能和 MCP 服务器，把视频转换为去重关键帧和带时间戳的文字稿。"
          },
          {
            "type": "plain-terms",
            "text": "作者称 Claude 无法直接接收视频文件，该工具把视频拆成图片和文字，并可随时回看任意片段。"
          }
        ],
        "items": [
          "当前版本 2.1.3，发布于 2026年12月31日（[发布页](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases)）。",
          "输入可以是本地文件或视频链接（用 yt-dlp 下载）。",
          "安装相应扩展后，由本机的 Whisper 完成转写。",
          "支持 macOS、Windows 和 Linux。",
          "开发方为 LeoAIdo，网站由台湾嘉义市的一家登记商号运营。"
        ],
        "callouts": [
          {
            "type": "note",
            "text": "仅依据项目文档。我们没有处理任何视频，因此不评价选帧和转写质量。"
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "安装 claude-real-video 之前",
        "content": "**有两点容易忽略：一行安装命令并不是全部设置；本地处理到智能体的模型为止。**",
        "items": [
          "不显眼的一点：直接 `pip install claude-real-video` 不含语音转文字，ffmpeg 也需单独安装（[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install)）。",
          "注意：给出链接时工具会下载视频；作者要求只下载你有权使用的内容，登录 Cookie 为可选项。",
          "此外，除非设置 `CRV_NO_MEMORY=1`，每次分析都会索引到 `~/.crv/memory.db`。",
          "安全记录：0.10.8 之前，其他网站可以向本地页面 `crv-web` 发送请求（[更新日志](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md)），请使用最新版本。",
          "替代方案：如果目的是剪辑而不是读取视频，请看下方对比。"
        ]
      },
      "overview": {
        "id": "what-is-claude-real-video",
        "title": "什么是 claude-real-video？",
        "content": [
          "**它是视频与语言模型之间的预处理步骤。** 在画面发生变化处取帧，去掉近似重复，并与文字稿对齐，因此模型读取的图片比每秒一帧更少。",
          "代码在 [GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video)。可作为 `crv` 命令、编程智能体技能、Claude Code 插件、MCP 服务器或本地网页使用。"
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "获取方式",
        "content": [
          "**需要使用终端：从 PyPI 安装并加装 ffmpeg，没有图形化安装程序。**"
        ],
        "columns": [
          "选项",
          "获取途径"
        ],
        "rows": [
          {
            "选项": "软件包",
            "获取途径": "`pip install \"claude-real-video[whisper]\"`（[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install)）"
          },
          {
            "选项": "智能体技能",
            "获取途径": "`npx skills add HUANGCHIHHUNGLeo/claude-real-video`"
          },
          {
            "选项": "ffmpeg",
            "获取途径": "按 README 使用 `brew`、`apt` 或 `winget`"
          },
          {
            "选项": "官网",
            "获取途径": "[leoaido.com/crv-pro](https://leoaido.com/crv-pro/zh/)"
          },
          {
            "选项": "隐私政策",
            "获取途径": "[leoaido.com/privacy](https://leoaido.com/privacy)（针对网站）"
          },
          {
            "选项": "源代码",
            "获取途径": "[GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video)"
          }
        ],
        "note": "开源版免费。crv Pro 为一次性购买，作者标价为刷卡 NT$890（约 US$28），Capafy 上为 US$29（[销售页](https://leoaido.com/crv-pro/zh/)）。"
      },
      "setup": {
        "id": "setup",
        "title": "claude-real-video 设置步骤",
        "content": [
          "**步骤顺序依据 [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme)。**"
        ],
        "numberedItems": [
          "用 `brew`、`apt` 或 `winget` 安装 ffmpeg。",
          "安装带语音识别的版本：`pip install \"claude-real-video[whisper]\"`。",
          "添加智能体技能：`npx skills add HUANGCHIHHUNGLeo/claude-real-video`。",
          "把视频链接或文件路径粘贴给智能体并提问。",
          "可选（MCP 客户端）：先运行 `pip install 'claude-real-video[mcp]'`，再在 Claude Code 中运行 `claude mcp add crv -- crv-mcp`。"
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "系统要求",
        "content": [
          "**免费版需要终端、Python 和 ffmpeg。**"
        ],
        "columns": [
          "项目",
          "资料中的说法"
        ],
        "rows": [
          {
            "项目": "Python",
            "资料中的说法": "3.10 及以上"
          },
          {
            "项目": "视频工具",
            "资料中的说法": "PATH 中的 ffmpeg 和 ffprobe"
          },
          {
            "项目": "显卡",
            "资料中的说法": "作者称不需要"
          },
          {
            "项目": "Apple Silicon",
            "资料中的说法": "可选 mlx 扩展用 GPU 转写"
          },
          {
            "项目": "额外下载",
            "资料中的说法": "首次使用下载 Whisper 模型；turbo 约 1.6 GB"
          }
        ],
        "note": "作者称在 Mac mini M4 上关闭转写时，3分钟 640x360 视频得到 170 帧、约 5.2 万图像 token。这是作者自己的测量。"
      },
      "localModels": {
        "id": "local-models",
        "title": "本地模型支持",
        "items": [
          "**在本机运行：**选帧和 Whisper 转写。",
          "**阅读模型：**自行选择；README 提到 Claude、GPT、Gemini 或本地模型。本地模型需支持图像输入才能看到画面。"
        ]
      },
      "features": {
        "id": "key-features",
        "title": "资料中可确认的功能",
        "content": [
          "**以下内容来自 README 和更新日志。**"
        ],
        "items": [
          "**按场景取帧**，带时间戳并去重。",
          "**文字稿**优先使用已有字幕，否则用 Whisper。",
          "**回看**：`read_video` 和 `listen_audio` 返回任意片段的画面或音频。",
          "**时间窗口**：用 `--from` 和 `--to` 只分析长视频的一部分。",
          "**检索**：用 `crv-ask` 搜索已分析过的内容。",
          "**说话人标注**：可选的本地说话人分离模型。"
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "使用示例",
        "items": [
          "**询问一场演讲。**粘贴链接，问某张幻灯片上有什么。",
          "**复查短暂瞬间。**`crv read demo.mp4 --from 1:12 --to 1:15 --fps 4 --audio -o detail` 返回三秒内的画面和声音。",
          "**区分说话人。**访谈类内容加 `--speakers`，需安装 `speakers` 扩展。",
          "**保存笔记。**`--kb ~/notes` 把结果存为带日期的笔记。"
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "数据流向与隐私",
        "content": [
          "**画面、音频和文字稿都在本机生成，工具不会上传原视频。** 下载链接时会连接到视频所在网站。",
          "之后的流向取决于你用的模型。[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free) 写明，MCP 客户端可能把图片、音频和文字发给模型服务商；处理保密素材时，请确认智能体调用的是哪个模型。"
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "适合谁用",
        "items": [
          "**编程智能体用户**，希望让它检查录屏或演讲。",
          "**创作者和剪辑师**，需要带时间戳的依据。",
          "**熟悉终端的人**；其他人可在安装后试用本地网页。"
        ]
      },
      "limits": {
        "id": "limits",
        "title": "局限与未确认事项",
        "items": [
          "**选帧**是自动的，短暂细节可能遗漏，所以提供回看功能。",
          "**Pro 环境**：[销售页](https://leoaido.com/crv-pro/zh/) 写 Python 3.10+，[购买条款](https://leoaido.com/crv-pro/terms/) 则把支持环境列为 3.10 至 3.13。",
          "**Pro 购买**：条款称该数字商品不适用法定解除权；核心功能无法运行且无法修复时退款。"
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "常见错误",
        "items": [
          "**安装时漏掉 `[whisper]`。**除非视频自带字幕，否则没有语音识别。",
          "**重复使用输出目录。**非空目录会被拒绝；加 `--overwrite` 或换新目录。",
          "**Windows 上找不到 `crv`。**改用 `python -m claude_real_video`。",
          "**小字看不清。**用 `--frame-width 1600` 提高画面宽度。"
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "同类工具与替代方案",
        "columns": [
          "应用",
          "支持平台",
          "价格／许可证",
          "主要区别"
        ],
        "rows": [
          {
            "应用": "[OpenChatCut](/zh/power-local-llm/openchatcut-review)",
            "支持平台": "Windows, Mac, Linux",
            "价格／许可证": "开源版免费、Pro 付费／AGPL-3.0 与专有",
            "主要区别": "通过对话或 MCP 在时间线上剪辑"
          },
          {
            "应用": "[OpenShorts](/zh/power-local-llm/openshorts-review)",
            "支持平台": "Web, Docker",
            "价格／许可证": "自托管免费、托管付费／核心 MIT",
            "主要区别": "把长视频切成带字幕的短视频"
          },
          {
            "应用": "[Minutes](/zh/power-local-llm/minutes-review)",
            "支持平台": "Mac, Windows, Linux (CLI)",
            "价格／许可证": "免费／MIT",
            "主要区别": "录制并转写会议供智能体使用"
          }
        ],
        "note": "这些工具解决相近问题。"
      },
      "faq": {
        "id": "faq",
        "title": "常见问题",
        "faqs": [
          {
            "q": "Claude 能自己看视频吗？",
            "a": "作者称 Claude 不能直接接收视频文件，该工具改为提供画面和文字稿。"
          },
          {
            "q": "可以配合本地模型吗？",
            "a": "输出是普通图片和文字，支持视觉的本地模型应当可以读取该文件夹。作者把本地模型列为选项之一。"
          },
          {
            "q": "Pro 版多了什么？",
            "a": "镜头与节奏标注、声音和情绪分析、画面文字识别、交互式查看器，以及用你自己的 API 密钥生成的报告。"
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "结论",
        "content": "claude-real-video 是一个轻量且持续更新的办法，让智能体看视频而不必把文件上传到视频服务。要注意两点：安装需要终端和 ffmpeg，画面仍可能到达模型服务商。处理私密素材时，请搭配自己运行的模型，并先用自己的文件核对结果。"
      },
      "sources": {
        "id": "sources",
        "title": "资料来源",
        "items": [
          "[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme) — 功能、安装、数据流向和测量值，2026年12月25日阅读。",
          "[更新日志](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md) 和 [发布页](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases) — 2.1.3 版本与安全修复。",
          "[crv Pro 页面](https://leoaido.com/crv-pro/zh/) — 价格与 Pro 功能。",
          "[crv Pro 购买条款](https://leoaido.com/crv-pro/terms/) — 支持环境、许可与退款。",
          "[经营者信息](https://leoaido.com/operator) — 网站背后的商号。"
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "相关阅读",
        "items": [
          "[OpenChatCut](/zh/power-local-llm/openchatcut-review) — 通过对话让智能体剪辑视频。",
          "[OpenShorts](/zh/power-local-llm/openshorts-review) — 把长视频变成短片段。",
          "[Minutes](/zh/power-local-llm/minutes-review) — 智能体可搜索的本地会议转写。",
          "[本地 LLM 软件目录](/zh/directory) — 本地 AI 工具总目录."
        ]
      }
    }
  },
  "ko": {
    "designSkin": "hub",
    "freshness_tier": "semi_annual",
    "publishDate": "2026-12-25",
    "dateModified": "2026-12-25",
    "next_refresh_due": "2027-06-25",
    "theme": "Local AI Agents & Tool Use",
    "heroImage": "/images/claude-real-video-review-hero-ko.webp",
    "title": "claude-real-video 리뷰: 에이전트가 영상을 되감습니다",
    "seoTitle": "claude-real-video 리뷰: 에이전트가 영상 되감기",
    "intro": "claude-real-video(짧은 명령어 `crv`)는 [LeoAIdo](https://github.com/HUANGCHIHHUNGLeo/claude-real-video)가 공개한 MIT 라이선스 무료 도구입니다. 영상을 키프레임과 타임스탬프가 붙은 자막으로 바꾸어 AI 에이전트가 읽게 합니다. 이 글은 README, 변경 기록, 릴리스, 개발사의 판매 및 약관 페이지를 바탕으로 합니다.",
    "metaDescription": "claude-real-video는 AI 에이전트에게 화면과 자막을 주고 원하는 장면으로 되돌아가게 합니다. 무료 MIT, 내 컴퓨터에서 처리.",
    "twitterDescription": "AI 에이전트가 되감을 수 있는 영상: 장면별 화면, 로컬 자막, 원하는 구간 다시 보기. 무료 MIT 라이선스.",
    "audience": "Claude 같은 에이전트에게 영상을 다루게 하려는 분 가운데, 컴퓨터에 남는 것과 설치에 필요한 작업, 유료 Pro의 차이를 알고 싶은 분을 위한 글입니다.",
    "readTime": "5분 읽기",
    "educationalLevel": "Beginner",
    "affiliateDisclosure": false,
    "primaryTerm": "claude-real-video 리뷰",
    "targetKeywords": [
      "claude-real-video",
      "claude 영상 분석",
      "crv 영상 도구",
      "영상 분석 mcp 서버",
      "crv pro",
      "로컬 영상 자막 llm"
    ],
    "current_models_mentioned": [
      "Whisper",
      "Claude"
    ],
    "current_hardware_mentioned": [
      "Apple Silicon",
      "Mac mini"
    ],
    "leadAnswerBlock": "**claude-real-video를 쓰면 AI 에이전트가 영상을 되감아 세부 내용을 확인할 수 있습니다. 장면별 화면과 자막으로 먼저 훑은 뒤, 원하는 구간의 화면이나 원본 소리를 다시 가져옵니다.** 개발자에 따르면 영상은 내 컴퓨터에서 처리되며, 도구는 MIT 라이선스로 무료입니다.",
    "quickAnswerTop": {
      "ko": {
        "question": "claude-real-video를 쓰면 AI 에이전트가 영상의 특정 순간으로 돌아갈 수 있습니까?",
        "answer": "가능합니다. [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free)에 따르면 에이전트는 원하는 구간의 새 화면이나 원본 소리를 요청할 수 있습니다. 영상은 내 컴퓨터에서 처리되며, MCP 클라이언트는 반환된 내용을 모델 업체에 보낼 수 있습니다.",
        "bullets": [
          "MIT 라이선스 무료이며 도구 자체에는 API 키나 계정이 필요 없습니다.",
          "Python 3.10 이상과 별도로 설치하는 ffmpeg가 필요합니다.",
          "유료 Pro는 카메라, 템포, 소리 분석을 더합니다."
        ],
        "updatedDate": "2026-12"
      }
    },
    "toc": [
      {
        "label": "빠른 답변",
        "anchor": "quick-answer"
      },
      {
        "label": "claude-real-video를 설치하기 전에",
        "anchor": "before-you-install"
      },
      {
        "label": "claude-real-video란 무엇입니까?",
        "anchor": "what-is-claude-real-video"
      },
      {
        "label": "설치 방법",
        "anchor": "get-it"
      },
      {
        "label": "claude-real-video 설정 방법",
        "anchor": "setup"
      },
      {
        "label": "요구 사항",
        "anchor": "requirements"
      },
      {
        "label": "로컬 모델 지원",
        "anchor": "local-models"
      },
      {
        "label": "자료로 확인되는 기능",
        "anchor": "key-features"
      },
      {
        "label": "사용 예",
        "anchor": "usage-examples"
      },
      {
        "label": "데이터 흐름과 개인정보",
        "anchor": "privacy"
      },
      {
        "label": "적합한 사용자",
        "anchor": "who-should-use"
      },
      {
        "label": "한계와 미확인 사항",
        "anchor": "limits"
      },
      {
        "label": "자주 하는 실수",
        "anchor": "common-mistakes"
      },
      {
        "label": "경쟁 도구와 대안",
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
        "label": "함께 읽기",
        "anchor": "related-reading"
      }
    ],
    "sections": {
      "tldr": {
        "id": "tldr",
        "title": "핵심 내용",
        "isTldr": true,
        "snippetBlocks": [
          {
            "type": "one-sentence",
            "text": "claude-real-video는 영상을 중복 없는 키프레임과 타임스탬프 자막으로 바꾸는 명령줄 도구이자 에이전트 스킬, MCP 서버입니다."
          },
          {
            "type": "plain-terms",
            "text": "개발자에 따르면 Claude는 영상 파일을 직접 받을 수 없어서, 이 도구가 이미지와 글자로 나누고 원하는 구간을 다시 볼 수 있게 합니다."
          }
        ],
        "items": [
          "현재 버전은 2.1.3이며 2026년 12월 31일에 공개되었습니다([릴리스](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases)).",
          "입력은 로컬 파일 또는 영상 링크(yt-dlp로 내려받음)입니다.",
          "해당 확장을 설치하면 Whisper가 내 컴퓨터에서 자막을 만듭니다.",
          "macOS, Windows, Linux에서 동작합니다.",
          "개발사는 LeoAIdo이며 대만 자이시에 등록된 사업체가 운영합니다."
        ],
        "callouts": [
          {
            "type": "note",
            "text": "프로젝트 문서만 근거로 합니다. 영상을 직접 처리하지 않았으므로 화면 선택과 자막 품질은 평가하지 않았습니다."
          }
        ]
      },
      "beforeYouInstall": {
        "id": "before-you-install",
        "title": "claude-real-video를 설치하기 전에",
        "content": "**두 가지를 놓치기 쉽습니다. 한 줄 설치가 전부가 아니며, 로컬 처리는 에이전트의 모델 앞에서 끝납니다.**",
        "items": [
          "눈에 잘 띄지 않는 점: `pip install claude-real-video`만으로는 음성 인식이 없고 ffmpeg도 따로 설치해야 합니다([README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install)).",
          "주의: 링크를 주면 영상을 내려받습니다. 개발자는 권리가 있는 콘텐츠만 받으라고 안내하며 로그인 쿠키는 선택입니다.",
          "또한 `CRV_NO_MEMORY=1`을 설정하지 않으면 모든 분석이 `~/.crv/memory.db`에 색인됩니다.",
          "보안 이력: 0.10.8 이전에는 다른 웹사이트가 로컬 페이지 `crv-web`에 요청을 보낼 수 있었습니다([변경 기록](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md)). 최신 버전을 쓰십시오.",
          "대안: 읽기가 아니라 편집이나 자르기가 목적이라면 아래 비교를 보십시오."
        ]
      },
      "overview": {
        "id": "what-is-claude-real-video",
        "title": "claude-real-video란 무엇입니까?",
        "content": [
          "**영상과 언어 모델 사이의 전처리 단계입니다.** 화면이 바뀌는 지점의 프레임을 고르고 거의 같은 것은 버린 뒤 자막과 맞추므로, 초당 한 장보다 적은 이미지를 읽게 됩니다.",
          "코드는 [GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video)에 있습니다. `crv` 명령, 코딩 에이전트 스킬, Claude Code 플러그인, MCP 서버, 로컬 웹 페이지로 쓸 수 있습니다."
        ]
      },
      "getIt": {
        "id": "get-it",
        "title": "설치 방법",
        "content": [
          "**터미널이 필요합니다. PyPI에서 설치하고 ffmpeg를 추가합니다. 그래픽 설치 프로그램은 없습니다.**"
        ],
        "columns": [
          "항목",
          "받는 방법"
        ],
        "rows": [
          {
            "항목": "패키지",
            "받는 방법": "`pip install \"claude-real-video[whisper]\"` ([README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#install))"
          },
          {
            "항목": "에이전트 스킬",
            "받는 방법": "`npx skills add HUANGCHIHHUNGLeo/claude-real-video`"
          },
          {
            "항목": "ffmpeg",
            "받는 방법": "README의 `brew`, `apt`, `winget`"
          },
          {
            "항목": "웹사이트",
            "받는 방법": "[leoaido.com/crv-pro](https://leoaido.com/crv-pro/)"
          },
          {
            "항목": "개인정보 처리방침",
            "받는 방법": "[leoaido.com/privacy](https://leoaido.com/privacy) (웹사이트 대상)"
          },
          {
            "항목": "소스 코드",
            "받는 방법": "[GitHub](https://github.com/HUANGCHIHHUNGLeo/claude-real-video)"
          }
        ],
        "note": "무료 도구는 비용이 없습니다. crv Pro는 일회성 구매이며 개발자는 카드 결제 NT$890(약 US$28), Capafy US$29로 안내합니다([판매 페이지](https://leoaido.com/crv-pro/)). 가격은 미국 달러 기준이며, 한국에서의 가격은 판매처와 세금에 따라 다를 수 있습니다."
      },
      "setup": {
        "id": "setup",
        "title": "claude-real-video 설정 방법",
        "content": [
          "**순서는 [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme)를 따릅니다.**"
        ],
        "numberedItems": [
          "`brew`, `apt` 또는 `winget`으로 ffmpeg를 설치합니다.",
          "음성 인식을 포함해 설치합니다: `pip install \"claude-real-video[whisper]\"`.",
          "에이전트 스킬을 추가합니다: `npx skills add HUANGCHIHHUNGLeo/claude-real-video`.",
          "영상 링크나 파일 경로를 에이전트에 붙여 넣고 질문합니다.",
          "선택 사항(MCP 클라이언트): `pip install 'claude-real-video[mcp]'` 실행 후 Claude Code에서 `claude mcp add crv -- crv-mcp`."
        ]
      },
      "requirements": {
        "id": "requirements",
        "itemHeadings": true,
        "title": "요구 사항",
        "content": [
          "**무료판에는 터미널, Python, ffmpeg가 필요합니다.**"
        ],
        "columns": [
          "항목",
          "자료의 설명"
        ],
        "rows": [
          {
            "항목": "Python",
            "자료의 설명": "3.10 이상"
          },
          {
            "항목": "영상 도구",
            "자료의 설명": "PATH에 있는 ffmpeg와 ffprobe"
          },
          {
            "항목": "그래픽 카드",
            "자료의 설명": "개발자에 따르면 불필요"
          },
          {
            "항목": "Apple Silicon",
            "자료의 설명": "mlx 확장으로 GPU 자막 생성(선택)"
          },
          {
            "항목": "추가 다운로드",
            "자료의 설명": "첫 실행 때 Whisper 모델, turbo는 약 1.6 GB"
          }
        ],
        "note": "개발자는 Mac mini M4에서 자막 없이 640x360 3분 영상으로 170프레임, 약 5만 2천 이미지 토큰이 나왔다고 밝혔습니다. 개발자 자체 측정입니다."
      },
      "localModels": {
        "id": "local-models",
        "title": "로컬 모델 지원",
        "items": [
          "**내 컴퓨터에서 실행:** 화면 선택과 Whisper 자막 생성.",
          "**읽는 모델:** 직접 선택합니다. README는 Claude, GPT, Gemini 또는 로컬 모델을 언급합니다. 로컬 모델은 이미지 입력을 지원해야 화면을 볼 수 있습니다."
        ]
      },
      "features": {
        "id": "key-features",
        "title": "자료로 확인되는 기능",
        "content": [
          "**아래 항목은 README와 변경 기록에 있는 내용입니다.**"
        ],
        "items": [
          "**장면 기반 프레임**: 타임스탬프와 중복 제거.",
          "**자막**: 기존 자막을 먼저 쓰고 없으면 Whisper.",
          "**되돌아보기**: `read_video`와 `listen_audio`가 임의 구간의 화면이나 소리를 반환.",
          "**구간 지정**: `--from`, `--to`로 긴 영상의 일부만 분석.",
          "**검색**: `crv-ask`로 지금까지 분석한 내용 검색.",
          "**화자 표시**: 선택 사항인 로컬 화자 분리 모델."
        ]
      },
      "usage": {
        "id": "usage-examples",
        "title": "사용 예",
        "items": [
          "**강연 질문하기.** 링크를 붙여 넣고 특정 슬라이드 내용을 묻습니다.",
          "**짧은 순간 확인하기.** `crv read demo.mp4 --from 1:12 --to 1:15 --fps 4 --audio -o detail` 명령은 3초 분량의 화면과 소리를 돌려줍니다.",
          "**화자 구분하기.** 인터뷰에는 `--speakers`를 붙입니다(`speakers` 확장 필요).",
          "**노트 남기기.** `--kb ~/notes`는 결과를 날짜가 붙은 노트로 저장합니다."
        ]
      },
      "privacy": {
        "id": "privacy",
        "title": "데이터 흐름과 개인정보",
        "content": [
          "**화면, 음성, 자막은 내 컴퓨터에서 만들어지며 도구가 원본 영상을 업로드하지 않습니다.** 링크를 내려받을 때는 해당 사이트에 접속합니다.",
          "그 다음은 사용하는 모델에 달려 있습니다. [README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#what-your-agent-gets-free)에는 MCP 클라이언트가 이미지, 음성, 텍스트를 모델 업체에 보낼 수 있다고 적혀 있습니다. 기밀 영상이라면 에이전트가 어떤 모델을 호출하는지 확인하십시오."
        ]
      },
      "whoShouldUse": {
        "id": "who-should-use",
        "title": "적합한 사용자",
        "items": [
          "화면 녹화나 강연을 확인시키려는 **코딩 에이전트 사용자**.",
          "타임스탬프가 있는 근거가 필요한 **제작자와 편집자**.",
          "**터미널에 익숙한 분**. 그렇지 않다면 설치 후 로컬 페이지를 써 볼 수 있습니다."
        ]
      },
      "limits": {
        "id": "limits",
        "title": "한계와 미확인 사항",
        "items": [
          "**프레임 선택**은 자동이라 짧은 장면을 놓칠 수 있어 구간 다시 읽기가 있습니다.",
          "**Pro 환경**: [판매 페이지](https://leoaido.com/crv-pro/)는 Python 3.10+라고 하고 [구매 약관](https://leoaido.com/crv-pro/terms/)은 지원 환경을 3.10~3.13으로 적습니다.",
          "**Pro 구매**: 약관에 따르면 이 디지털 상품에는 법정 청약 철회 기간이 적용되지 않으며, 핵심 기능이 실패하고 해결되지 않으면 환불합니다."
        ]
      },
      "commonMistakes": {
        "id": "common-mistakes",
        "title": "자주 하는 실수",
        "items": [
          "**`[whisper]` 없이 설치.** 영상에 자막이 없으면 음성 인식이 되지 않습니다.",
          "**출력 폴더 재사용.** 비어 있지 않으면 거부됩니다. `--overwrite`를 쓰거나 새 폴더를 지정합니다.",
          "**Windows에서 `crv`를 찾지 못함.** `python -m claude_real_video`를 실행합니다.",
          "**작은 글자가 안 보임.** `--frame-width 1600`으로 화면 너비를 키웁니다."
        ]
      },
      "vsAlternatives": {
        "id": "vs-alternatives",
        "itemHeadings": true,
        "title": "경쟁 도구와 대안",
        "columns": [
          "앱",
          "플랫폼",
          "가격 / 라이선스",
          "핵심 차이"
        ],
        "rows": [
          {
            "앱": "[OpenChatCut](/ko/power-local-llm/openchatcut-review)",
            "플랫폼": "Windows, Mac, Linux",
            "가격 / 라이선스": "오픈소스판 무료, Pro 유료 / AGPL-3.0 및 독점",
            "핵심 차이": "채팅이나 MCP로 타임라인 편집"
          },
          {
            "앱": "[OpenShorts](/ko/power-local-llm/openshorts-review)",
            "플랫폼": "Web, Docker",
            "가격 / 라이선스": "자체 호스팅 무료, 호스팅 유료 / MIT 핵심",
            "핵심 차이": "긴 영상을 자막 붙은 쇼츠로 분할"
          },
          {
            "앱": "[Minutes](/ko/power-local-llm/minutes-review)",
            "플랫폼": "Mac, Windows, Linux (CLI)",
            "가격 / 라이선스": "무료 / MIT",
            "핵심 차이": "회의를 녹음·전사해 에이전트에 제공"
          }
        ],
        "note": "비슷한 영역의 도구입니다."
      },
      "faq": {
        "id": "faq",
        "title": "자주 묻는 질문",
        "faqs": [
          {
            "q": "한국어 영상에도 쓸 수 있습니까?",
            "a": "개발자는 Pro의 화면 텍스트 인식이 중국어, 일본어, 한국어에서 특히 강하다고 설명합니다([판매 페이지](https://leoaido.com/crv-pro/)). PromptQuorum은 확인하지 않았습니다."
          },
          {
            "q": "로컬 모델과 함께 쓸 수 있습니까?",
            "a": "결과물은 일반 이미지와 텍스트이므로 비전 지원 로컬 모델도 폴더를 읽을 수 있을 것입니다. 개발자는 로컬 모델도 선택지로 언급합니다."
          },
          {
            "q": "Pro에는 무엇이 더 있습니까?",
            "a": "카메라와 템포 표시, 소리와 감정 분석, 화면 글자 인식, 대화형 뷰어, 본인 API 키로 만드는 보고서입니다."
          }
        ]
      },
      "verdict": {
        "id": "verdict",
        "title": "총평",
        "content": "claude-real-video는 영상 파일을 영상 서비스에 올리지 않고 에이전트에게 보여 주는 가볍고 꾸준히 업데이트되는 방법입니다. 다만 설치에 터미널과 ffmpeg가 필요하고, 추출 화면은 모델 업체에 닿을 수 있습니다. 비공개 영상은 직접 운영하는 모델과 함께 쓰고 먼저 본인 파일로 결과를 확인하십시오."
      },
      "sources": {
        "id": "sources",
        "title": "출처",
        "items": [
          "[README](https://github.com/HUANGCHIHHUNGLeo/claude-real-video#readme) — 기능, 설치, 데이터 흐름, 측정값(2026년 12월 25일 확인).",
          "[변경 기록](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/blob/master/CHANGELOG.md)과 [릴리스](https://github.com/HUANGCHIHHUNGLeo/claude-real-video/releases) — 2.1.3 버전과 보안 수정.",
          "[crv Pro 페이지](https://leoaido.com/crv-pro/) — 가격과 Pro 기능.",
          "[crv Pro 구매 약관](https://leoaido.com/crv-pro/terms/) — 지원 환경, 라이선스, 환불.",
          "[운영자 정보](https://leoaido.com/operator) — 사이트를 운영하는 사업체."
        ]
      },
      "relatedReading": {
        "id": "related-reading",
        "title": "함께 읽기",
        "items": [
          "[OpenChatCut](/ko/power-local-llm/openchatcut-review) — 에이전트와 대화하며 영상 편집.",
          "[OpenShorts](/ko/power-local-llm/openshorts-review) — 긴 영상을 짧은 클립으로.",
          "[Minutes](/ko/power-local-llm/minutes-review) — 에이전트가 검색할 수 있는 로컬 회의 전사.",
          "[로컬 LLM 소프트웨어 디렉터리](/ko/directory) — 로컬 AI 도구 전체 목록."
        ]
      }
    }
  }
}
